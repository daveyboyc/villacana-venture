const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-BVOEUnJv.js","./materials-Dvzf4dmY.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-DoGbLRsT.js","./play-notes-store-BClIF_vD.js","./geom-nXPzhRTs.js","./materials-rov5JKaa.js","./slice-buildings-B5EAYFLk.js","./main-pool-lawn-CXLtFKkB.js","./silvia-paving-kmdPpt0Q.js","./catalog-BdftEfh7.js","./modulepreload-polyfill-B5Qt9EMX.js","./notes-tool-BPQDfxDI.js","./notes-tool-9mmj261b.css","./site-links-BFOZq_-j.js","./index-BE10DpIQ.js","./index-DAabW-7v.js","./ground_plan_main_pool-D2qokH9L.js","./dali_car_park_details-CTjmgdHY.js"])))=>i.map(i=>d[i]);
var t2=Object.defineProperty;var e2=(e,o,t)=>o in e?t2(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var l0=(e,o,t)=>e2(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{M as Rc,N as ce,O as go,P as Ma,Q as Jr,s as o2,R as _n,I as $s,S as n2,T as ys,m as Ls,U as un,V as or,n as eo,W as Qr,X as to,Y as da,Z as s2,$ as Ao,a0 as Ue,a1 as Wc,a2 as F1,a3 as ka,a4 as fc,a5 as bn,a6 as ti,a7 as ei,a8 as a2,a9 as oi,aa as uc,ab as c2,ac as r2,ad as i2,ae as i1,af as pc,ag as Re,ah as l1,ai as vn,aj as l2,q as h2,L as d2,_ as N1}from"./play-notes-store-BClIF_vD.js";import{C as P0,V as Po,a as at,D as f2,R as Cc,H as _1,B as Vo,F as Me,O as u2,S as Lc,M as B0,b as Fc,W as ni,L as Ea,c as je,d as Ye,U as mc,e as p2,f as m2,N as v2,g as g2,P as w2,h as x2,i as b2,j as ee,I as Ho,k as y2,l as M2,m as k2,n as z2,o as Ss,p as si,q as ai,r as S2,s as P2,t as qo,G as oo,u as La,v as nr,w as Nc,x as ea,Q as On,y as Fn,z as I2,A as _2,E as Bc,J as Go,K as as,T as vc,X as ci,Y as A2,Z as za,_ as tn,$ as rn,a0 as ri,a1 as G2,a2 as Da,a3 as hs,a4 as T2,a5 as sr,a6 as E2,a7 as D2,a8 as j2,a9 as q2,aa as R2,ab as W2}from"./materials-Dvzf4dmY.js";import{c as io,d as yn,a as xo,b as A1,e as vs,p as C2,f as B1,g as Bn,l as ar,h as c1,m as L2}from"./notes-tool-BPQDfxDI.js";import{a as F2}from"./asset-DmZE65Zp.js";import{m as N2,r as B2,b as cr,a as V2}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";function mo(e){let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length];o+=n[0]*s[1]-s[0]*n[1]}return o/2}function We(e,o,t){let n=!1;for(let s=0,a=t.length-1;s<t.length;a=s++){const c=t[s][0],i=t[s][1],l=t[a][0],h=t[a][1];i>o!=h>o&&e<(l-c)*(o-i)/(h-i)+c&&(n=!n)}return n}function Vc(e,o,t,n,s,a){const c=s-t,i=a-n,l=c*c+i*i;let h=l>0?((e-t)*c+(o-n)*i)/l:0;return h=Math.max(0,Math.min(1,h)),Math.hypot(e-(t+h*c),o-(n+h*i))}function No(e,o,t){let n=1/0;for(let s=0;s+1<t.length;s++)n=Math.min(n,Vc(e,o,t[s][0],t[s][1],t[s+1][0],t[s+1][1]));return n}function Uc(e){let o=1/0,t=1/0,n=-1/0,s=-1/0;for(const a of e)o=Math.min(o,a[0]),t=Math.min(t,a[1]),n=Math.max(n,a[0]),s=Math.max(s,a[1]);return[o,t,n,s]}function Ms(e){let o=0,t=0;for(const n of e)o+=n[0],t+=n[1];return[o/e.length,t/e.length]}function J0(e,o){const t=Math.hypot(o[0],o[1]),n=o[0]/t,s=o[1]/t;return{ox:e[0],oz:e[1],ax:n,az:s,cx:-s,cz:n}}function S0(e,o,t){const n=o-e.ox,s=t-e.oz;return[n*e.ax+s*e.az,n*e.cx+s*e.cz]}function rt(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const Fe=(e,o,t)=>Math.max(o,Math.min(t,e)),nt=(e,o,t)=>e+(o-e)*t,gn=(e,o,t)=>{const n=Fe((t-e)/(o-e),0,1);return n*n*(3-2*n)},Mo={axis:Rc.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},ie={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:ce.end,stoneFrom:ce.across[0]}},rr={along:8*ie.ramp.pitch-ie.gate,across:2*ie.ramp.pitch-(ie.ramp.crossPhase+1.5*ie.ramp.pitch)},v0=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:ir,apron:V1,lane:U1}=Mo,ii=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${ir.along.map(v0)}));
  vec2 d = p - vec2(${ir.origin.map(v0)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${v0(Mo.crossing)};
  pitch = apron ? ${v0(V1.pitch)} : ${v0(U1.pitch)};
  edge = (apron ? ${v0(V1.edge)} : ${v0(U1.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${v0(Mo.slot)} : ${v0(Mo.crossing)}),
              w.y + (apron ? ${v0(V1.crossPhase)} : ${v0(U1.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${v0(Mo.slot)}) < ${v0(Mo.slotHalfBand)}
      || abs(w.x-${v0(Mo.crossing)}) < ${v0(Mo.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:lr,ramp:U2,porch:hr}=ie,H2=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${v0(lr.phase)},0.);
  vec2 landing = (p + vec2(${v0(rr.along)},${v0(rr.across)}))
                  * (${v0(lr.pitch)}/${v0(U2.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${v0(hr.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${v0(hr.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,li=`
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
`,ds=J0(Mo.axis.origin,Mo.axis.along),Ro=(e,o)=>S0(ds,e,o),ae=(e,o)=>rt(ds,e,o),hi=30,O2=J0(io.foot,[io.toward[0]-io.foot[0],io.toward[1]-io.foot[1]]),Hc=e=>rt(O2,hi,-e),G1=Ro(...Hc(0))[0],Ys=[[2,.85],[6.4,.95],[Mo.slot,.57],[Mo.crossing,.57],[G1,.6]];function Fs(e){for(let o=1;o<Ys.length;o++){const[t,n]=Ys[o-1],[s,a]=Ys[o];if(e<=s)return n+(a-n)*Math.max(0,(e-t)/(s-t))}return .6}function $2(e,o){const[t,n]=Ro(e,o);return t>=2&&t<G1&&Math.abs(n)<1.15?Fs(t):void 0}function Y2(e,o){const[t,n]=Ro(e,o);return t>=2.2&&t<G1+.35&&Math.abs(n)<(t<=11.45?.78:.69)}function gc(e,o){const[t,n]=Ro(e,o);return t<25.6&&Math.abs(n)<2.3}function X2(e,o){const[t,n]=Ro(e,o);return t>14&&t<25.7&&n>0&&n<2.25}function Z2(e,o){const[t,n]=Ro(e,o);return n>0&&n<1.25&&(Math.abs(t-17.48)<.93&&n>.67||Math.abs(t-22.83)<.86&&n>.54)}function Yo(e){const o=e.map(t=>t.length);return()=>e.forEach((t,n)=>{t.length=o[n]})}const Vn={x:-170.47,z:63.99,turn:-45,soil:.6},di=-.54,Do=e=>e+di,ao={x0:-125,x1:36,z0:-86,z1:103},K2={x0:-124,x1:-14,z0:-84,z1:52},J2={x0:-56,x1:36,z0:4,z1:104},[h1,Sa]=go.wall.points,fa=Math.hypot(Sa[0]-h1[0],Sa[1]-h1[1]),So=J0(Sa,[Sa[0]-h1[0],Sa[1]-h1[1]]);function qe(e,o){return rt(So,e,-o)}function ja(e,o){const[t,n]=S0(So,e,o);return[t,-n]}const H1=Ma.frame.origin,dr=Ma.frame.toward,Zn=J0(H1,[dr[0]-H1[0],dr[1]-H1[1]]);function zn(e,o){return rt(Zn,e,o)}function Q2(e,o){return S0(Zn,e,o)}const T1=e=>{const o=Jr.streets.find(t=>t.id===e);if(!o)throw new Error("Missing street in street_layout.json: "+e);return o.points},Xs=Jr.mainParkingRing,d1=T1("picasso"),qa=T1("picasso-beach-lane"),$n=T1("picasso-access"),f1=T1("bolivia"),Pa=qa[0],u1=qa[qa.length-1],Ns=Math.hypot(u1[0]-Pa[0],u1[1]-Pa[1]),Bs=J0(Pa,[u1[0]-Pa[0],u1[1]-Pa[1]]);function Qo(e,o){return rt(Bs,e,-o)}function fi(e,o){const[t,n]=S0(Bs,e,o);return[t,-n]}const Zs=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],hn=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],p1=go.island.centre,ui=go.island.radius,fr=Math.atan2(-Zn.cz,-Zn.cx),ur=Math.atan2(-So.az,-So.ax),[O1,pr]=go.centreRow.points,wc=J0(O1,[pr[0]-O1[0],pr[1]-O1[1]]),tl=Math.atan2(wc.az,wc.ax),[$1,mr]=go.southRow.points,el=J0($1,[mr[0]-$1[0],mr[1]-$1[1]]),pi=[...[8,16,26,36,48,58,68].map((e,o)=>{const[t,n]=zn(e,.35);return{id:`west-n-${o}`,x:t,z:n,angle:fr,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((e,o)=>{const[t,n]=zn(e,.35);return{id:`west-s-${o}`,x:t,z:n,angle:fr,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((e,o)=>{const t=o%2===0,[n,s]=rt(wc,e,t?-2.4:2.4);return{id:`centre-${o}`,x:n,z:s,angle:tl+(t?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:ur,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:ur,length:3.9,width:1.72,height:1.46,seed:.78}],Ra=yn.centreRowPalms.items.map(e=>e.at),ol=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],nl=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],sl=xo.parterre.corners,xc=_n.mouth.bollard;function ht(e,o){let t=o2(e,o)+di;const[n,s]=Ro(e,o);if(n>=122&&n<=130&&Math.abs(s)<=4){const a=Fe((128-n)/5,0,1);t=t+(-.27-t)*a*Fe((4-Math.abs(s))/1.5,0,1)}return t}function al(e,o){const[t,n]=Ro(e,o);return!!(t>=123&&t<=143&&Math.abs(n)<=5.5||e>=ao.x0&&e<=ao.x1&&o>=ao.z0&&o<=ao.z1&&(We(e,o,Xs)||We(e,o,Zs)||We(e,o,hn)||No(e,o,$n)<=5.5||No(e,o,d1)<=7.5||No(e,o,qa)<=6.5||No(e,o,f1)<=6))}function cl(e,o){if(!al(e,o))return;let t=ht(e,o);const[n,s]=ja(e,o);if(n>=-.8&&n<=27){const i=n>=2&&n<=10.2?-2.4:0,l=n>=14?2.6:1.65;s>=i&&s<=l&&(t+=.12*Fe((27-n)/2.2,0,1))}const[a,c]=fi(e,o);if(a>=0&&a<=Ns&&c>=-2.95&&c<=-1.65&&(t+=.12),We(e,o,hn)){const[,i]=S0(el,e,o);if(i>=1.95&&i<=3.25)t+=.28*Fe((i-1.95)/1.3,0,1);else if(i>3.25){const l=Fe((i-3.25)/2.4,0,1);t+=.28*(1-l)+.02*l}}return t}function rl(e,o,t=.28){for(const n of pi){const s=e-n.x,a=o-n.z,c=Math.cos(n.angle),i=Math.sin(n.angle),l=s*c+a*i,h=-s*i+a*c;if(Math.abs(l)<n.length*.5+t&&Math.abs(h)<n.width*.5+t)return!0}return!1}function il(e,o){if(e<ao.x0||e>ao.x1||o<ao.z0||o>ao.z1)return!1;let t=!1;const[n,s]=Ro(e,o);n>=122.3&&n<=141.5&&Math.abs(s)<(n<134?.68:1.55)&&(t=!0),!t&&No(e,o,$n)<=.85&&(t=!0),!t&&(We(e,o,Xs)||We(e,o,Zs))&&(t=!0),!t&&We(e,o,hn)&&(t=!0),!t&&(No(e,o,f1)<=2.3||No(e,o,d1)<=2.75)&&(t=!0);const[a,c]=fi(e,o);if(!t&&a>=-1.5&&a<=Ns+2.5&&c>=-2.7&&c<=1.65&&(t=!0),!t)return!1;const[i,l]=ja(e,o);if(i>=-fa-.25&&i<=.35&&Math.abs(l)<.45)return!1;const[h,u]=Q2(e,o);if(!(h>=74.7&&h<=78.3)&&h>=.5&&h<=105.5&&Math.abs(u-3.2)<.42||Math.hypot(e-p1[0],o-p1[1])<ui+.35)return!1;for(const[d,r]of Ra)if(Math.hypot(e-d,o-r)<.85)return!1;if(We(e,o,ol)||We(e,o,nl)||We(e,o,sl)||rl(e,o))return!1;for(const[d,r]of[[-10.1,49.2],[-9.1,50.6]]){const m=e-d,f=o-r,x=m*So.ax+f*So.az,y=-m*So.az+f*So.ax;if(Math.abs(x)<.78+.28&&Math.abs(y)<.56+.28)return!1}return!(Math.hypot(e-xc[0],o-xc[1])<.48)}const Ia=93.6,ua=Ia-A1.end,oe=-.27,pa=-A1.across[0],cs=A1.risers.map(e=>Ia-e),Vs=71.7,Ks=123;function Rs(e,o){return o<pa?oe*cs.filter(t=>e>t).length/cs.length:oe*Fe((e-ua)/A1.end,0,1)}function ll(e,o){const[t,n]=Ro(e,o);return t>=Vs&&t<=Ks&&Math.abs(n)<=.95?Rs(t,n):t>=94.6&&t<=96.6&&n>=-2&&n<-.95?oe:cl(e,o)}function hl(e,o){const[t,n]=Ro(e,o);return t>=64&&t<=Ks+.25&&Math.abs(n)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&n>-1.76&&n<0||il(e,o)}function Y1(e,o){const[t,n]=ae(e,o);return{x:t,z:n}}const dl=[[26,-.45,1.5],[29.7,-.45,1.5]],Wn=J0($s.center,$s.forward),Sn=(e,o)=>rt(Wn,e,o),mi=(e,o)=>S0(Wn,e,o),{beds:fl,openings:ul,doorway:X1,paving:bc}=n2,yc=[...bc.sections,...dl],Js=yc.slice(1).flatMap(([e,o,t],n)=>{const[s,a,c]=yc[n];return s<e?[{a:s,b:e,l:a,r:o,t:c,s:t}]:[]});function vr(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,n]=mi(e,o),s=.23;if(t<-7.6||t>yc.at(-1)[0]-s)return!1;if(t<.35)return Math.abs(n)<$s.opening/2-s;const a=Js.find(i=>t<=i.b),c=(t-a.a)/(a.b-a.a);return n>a.l+(a.r-a.l)*c+s&&n<a.t+(a.s-a.t)*c-s}const vi=ul.map(e=>{const[o,t]=e.facade,n=t[0]-o[0],s=t[1]-o[1],a=J0(o,[n,s]);return{...e,frame:a,mid:Math.hypot(n,s)*e.at}}),He=J0([...ie.origin],[...ie.along]),Ce=ie.end,ma=[0,10,18,20.78,22.212226,23.61,29.5,Ce],_o=e=>-.88552083*Math.max(0,(e-29.5)/(Ce-29.5)),pn=(e,o=0)=>rt(He,e,o+_o(e)),Z1=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(ie.gate-ie.ramp.end)/13.2];function we(e){const o=Math.max(1,ma.findIndex(t=>t>=e));return Z1[o-1]+(Z1[o]-Z1[o-1])*(e-ma[o-1])/(ma[o]-ma[o-1])}function E1(e,o){const[t,n]=S0(He,e,o);return[t,n-_o(t)]}function pl(e,o){const[t,n]=E1(e,o);if(Math.abs(t-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(t>=-1e-7&&t<=Ce&&Math.abs(n)<=1)return we(t)}function ml(e,o){const[t,n]=E1(e,o);if(!(t<-.5||t>Ce||Math.abs(n)>1.5))return Math.abs(t-22.212226)<.77&&n<-.74?!0:t>=-1e-7&&Math.abs(n)<(t>Ce-.45?.61:.77)}const vl=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,n])=>[[e,t],[o,t],[o,n],[e,n]].map(([s,a])=>rt(He,s,a)));function gl(e,o){const[t,n]=S0(He,e,o);return t>11&&t<34.6&&n>-4.2&&n<5.4}const wl=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,n,s])=>{const[a,c]=pn(Number(o));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:a,z:c,yaw:Number(t),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),xl=[{s:11.45,c:-2.34,y:2.29,nx:-He.ax,nz:-He.az},{s:26.68,c:1.04,y:2.03,nx:-He.cx,nz:-He.cz}].map(({s:e,c:o,y:t,nx:n,nz:s})=>{const[a,c]=rt(He,e,o);return{x:a,y:t,z:c,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),va={x0:-186,x1:-117,z0:10,z1:126},bl={x0:-250,x1:-100,z0:-20,z1:140},yl=36.4552,Ml=-5.05,[kl,zl]=Sn(-1.45,0),[Sl,Pl]=Sn(12,.14),Oc=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...wl,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Y1(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Y1(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Y1(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:kl,z:zl,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:Sl,z:Pl,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function Il(e){if(!e)return null;const o=e.toUpperCase();return Oc.find(t=>t.id===o)??null}const Nn={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},Ba={grain:.019,halo:.032,fringe:0,distort:.103},gr={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function _l(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),n=s=>{const a=e.get(s);return a?Number(a):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in Nn?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:n("w"),h:n("h"),debug:e.get("debug")}}const ca=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function Va(){const e=new f2(new Uint16Array(4),1,1,1);return e.format=Cc,e.type=_1,e.needsUpdate=!0,e}const U0={uTime:{value:0},uSunDir:{value:new at(0,1,0)},uSunColor:{value:new P0(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new P0(.8,.6,.4)},uSkyZenith:{value:new P0(.1,.2,.4)},uSkyMid:{value:new P0(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new P0(1,.5,.2)},uSkyGround:{value:new P0(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:Va()},uProbeB:{value:Va()},uProbeC:{value:Va()},uProbeD:{value:Va()},uProbeOrigin:{value:new at(0,0,0)},uProbeSize:{value:new at(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Po(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Po(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Po(0,0,-100,1))},uGroundBounce:{value:new P0(.25,.14,.08)},uSkyWarm:{value:0}},$c=new Vo;$c.setAttribute("position",new Me([-1,-1,0,3,-1,0,-1,3,0],3));$c.setAttribute("uv",new Me([0,0,2,0,0,2],2));const Al="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Fa=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Gl=new u2(-1,1,1,-1,0,1),gi=new Lc,Yc=new B0($c,void 0);Yc.frustumCulled=!1;gi.add(Yc);function nn(e,o,t={}){return new Fc({vertexShader:Al,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function sn(e,o,t){Yc.material=o,e.setRenderTarget(t),e.render(gi,Gl)}function mn(e,o,t={}){return new ni(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:_1,format:Cc,minFilter:Ea,magFilter:Ea,depthBuffer:!1,generateMipmaps:!1,...t})}const Tl=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Fa}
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
}`,El=`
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
}`;class Dl{constructor(o,t){l0(this,"rt");l0(this,"tmp");l0(this,"gtao");l0(this,"blur");l0(this,"frame",0);this.rt=mn(o,t,{type:mc}),this.tmp=mn(o,t,{type:mc}),this.gtao=nn(Tl,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Ye},uProj:{value:new Ye},uRes:{value:new je(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=nn(El,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new je(1/o,1/t)},uProjInv:{value:new Ye}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,n,s){const a=this.gtao.uniforms;a.tDepth.value=n,a.tG.value=s,a.uProjInv.value.copy(t.projectionMatrixInverse),a.uProj.value.copy(t.projectionMatrix),a.uFrame.value=this.frame++%16,sn(o,this.gtao,this.tmp);const c=this.blur.uniforms;c.tAO.value=this.tmp.texture,c.tDepth.value=n,c.uProjInv.value.copy(t.projectionMatrixInverse),sn(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const jl=`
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
}`,ql=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Rl{constructor(o,t){l0(this,"down",[]);l0(this,"up",[]);l0(this,"downMat");l0(this,"upMat");l0(this,"levels",5);this.downMat=nn(jl,{tSrc:{value:null},uTexel:{value:new je},uClamp:{value:40}}),this.upMat=nn(ql,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new je},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(mn(o/s,t/s)),this.up.push(mn(o/s,t/s))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,n,s){let a=t,c=n,i=s;for(let v=0;v<this.levels;v++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/c,1/i),sn(o,this.downMat,this.down[v]),a=this.down[v].texture,c=this.down[v].width,i=this.down[v].height;let l=this.down[this.levels-1].texture,h=this.down[this.levels-1].width,u=this.down[this.levels-1].height;for(let v=this.levels-1;v>=0;v--)this.upMat.uniforms.tLow.value=l,this.upMat.uniforms.tHigh.value=this.down[v].texture,this.upMat.uniforms.uTexel.value.set(1/h,1/u),this.upMat.uniforms.uMix.value=v===this.levels-1?0:.85,sn(o,this.upMat,this.up[v]),l=this.up[v].texture,h=this.up[v].width,u=this.up[v].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const Wl=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Fa}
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
}`,Cl=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${Fa}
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
}`,Ll=`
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
}`;class Fl{constructor(o,t){l0(this,"merged");l0(this,"ldr");l0(this,"fxaa");l0(this,"merge");l0(this,"comp");this.merged=mn(o,t,{generateMipmaps:!0,minFilter:p2}),this.ldr=mn(o,t,{type:mc}),this.fxaa=nn(Ll,{tSrc:{value:null},uRes:{value:new je(o,t)}}),this.merge=nn(Wl,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new je(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new Po(0,0,0,0)},uGRes:{value:new je(o,t)}}),this.comp=nn(Cl,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new je(o,t)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:Ba.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:Ba.halo},uFringe:{value:Ba.fringe},uDistort:{value:Ba.distort},uAutoExp:{value:1},uSunUV:{value:new at},uSunCol:{value:new P0},uFlare:{value:1},uGlare:{value:new at},uWarm:U0.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,n,s){this.merge.uniforms.uHazeCol.value.set(o,t,n,s)}mergeInputs(o,t,n,s,a,c,i,l,h){const u=this.merge.uniforms;u.tDepth.value=i??null,l&&(u.uNear.value=l.near,u.uFar.value=l.far),h&&u.uShaftRes.value.copy(h),u.tColor.value=t,u.tG.value=n,u.tAO.value=s,u.tShaft.value=a,u.tSSR.value=c,u.uAO.value=s?1:0,u.uShaft.value=a?1:0,u.uSSR.value=c?1:0,sn(o,this.merge,this.merged)}finish(o,t,n,s,a){const c=this.comp.uniforms;c.uSunUV.value.copy(a.sunUV),c.uSunCol.value.copy(a.sunCol),c.uFlare.value=a.flare,a.glare?c.uGlare.value.copy(a.glare):c.uGlare.value.set(0,0,0),c.tHdr.value=t,c.tBloom.value=n,c.tExp.value=s,c.tG.value=a.gbuf,c.uCourt.value=a.court,c.uEV.value=a.ev,c.uBodycam.value=a.bodycam,c.uSharp.value=a.sharp,c.uGrain.value=a.grain,c.uTime.value=a.time,c.uTone.value=a.tone,c.uAutoExp.value=a.auto?1:0,sn(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,sn(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Nl=`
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
}`;class Bl{constructor(){l0(this,"a",mn(1,1));l0(this,"b",mn(1,1));l0(this,"mat");l0(this,"first",1);this.mat=nn(Nl,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new je(1,1)}})}get texture(){return this.a.texture}render(o,t,n,s,a,c){const i=this.mat.uniforms;i.tColor.value=t,i.tG.value=c,i.tPrev.value=this.a.texture,i.uDt.value=Math.min(a,.1),i.uFirst.value=this.first,i.uSize.value.set(n,s),this.first=0,sn(o,this.mat,this.b);const l=this.a;this.a=this.b,this.b=l}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const De={segments:24,rectangles:8,mats:4,air:4};function Qs(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function Is(e){return{value:Array.from({length:e},()=>new Po(0,0,0,0))}}function Ua(e,o){const t=new Map;for(const n of e){if(!n.id||t.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);t.set(n.id,n)}return t}function Vl(e){const o=Ua(e,"section"),t=new Map;let n=0,s=0,a=0;for(const y of o.values()){t.set(y.id,Ua(y.lanes,y.id+" lane")),Ua(y.rectangles,y.id+" rectangle"),Ua(y.mats,y.id+" mat");for(const w of y.lanes){if(w.pts.length<2)throw Error(`Empty lane ${y.id}/${w.id}`);n+=w.pts.length-1}s+=y.rectangles.length,a+=y.mats.length}Qs("lane segments",n,De.segments),Qs("rectangles",s,De.rectangles),Qs("mats",a,De.mats);const c=Is(De.segments),i=Is(De.segments),l=Is(De.rectangles),h=Is(De.rectangles),u=Is(De.rectangles),v=Is(De.mats),d={value:new Po(0,0,0,0)};let r=0,m=0,f=0;for(const y of o.values()){const w=t.get(y.id);for(const g of[...w.keys()].sort()){const z=w.get(g);let k=0;for(let M=1;M<z.pts.length;M++){const[p,b]=z.pts[M-1],[S,A]=z.pts[M],E=Math.hypot(S-p,A-b);if(!(E>0&&Number.isFinite(E)&&z.hw>0))throw Error(`Invalid segment ${y.id}/${g}/${M-1}`);c.value[r].set(p,b,S,A),i.value[r++].set(z.hw,z.front,k,z.kind),k+=E}}for(const g of y.rectangles)l.value[m].set(g.f.ox,g.f.oz,g.f.ax,g.f.az),h.value[m].set(g.a0,g.a1,g.c0,g.c1),u.value[m++].set(g.kind,g.y,0,0);for(const g of y.mats)v.value[f].set(g.x,g.z,g.along,g.angle),d.value.setComponent(f++,g.across)}function x(y,w,g){var k,M;const z=(M=(k=t.get(y))==null?void 0:k.get(w))==null?void 0:M.pts;if(!(z!=null&&z[g])||!z[g+1])throw Error(`Missing paving axis ${y}/${w}/${g}`);return{value:new Po(...z[g],...z[g+1])}}return{segment:x,uniforms:{uLaneA:c,uLaneB:i,uRectA:l,uRectB:h,uRectC:u,uMatA:v,uMatAcross:d}}}const Ul=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${De.air}]; uniform vec4 uAirB[${De.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Fa}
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
  for (int i = 0; i < ${De.air}; i++) {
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
  for (int i = 0; i < ${De.air}; i++) {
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
}`;class Hl{constructor(o,t,n,s){l0(this,"rt");l0(this,"mat");l0(this,"frame",0);l0(this,"invVP",new Ye);Qs("shaft air boxes",s.length,De.air),this.rt=mn(o,t);const a=Array.from({length:De.air},()=>new Po),c=Array.from({length:De.air},()=>new Po);s.forEach((i,l)=>{a[l].set(i.cx,i.cz,i.halfLen,i.halfWidth),c[l].set(i.ax,i.az,i.density,i.height)}),this.mat=nn(Ul,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Ye},uCam:{value:new at},uSunDir:{value:new at},uSunColor:{value:new P0},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:c}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,a,c){const i=s.shadow.map;if(!i)return!1;const l=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),l.tDepth.value=n,l.tShadow.value=i.texture,l.uShadowMat.value.copy(s.shadow.matrix),l.uCam.value.copy(t.position),l.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),l.uSunColor.value.copy(a),l.uFrame.value=this.frame++%32,l.uTime.value=performance.now()/1e3,l.uNear.value=t.near,l.uFar.value=t.far,l.uGain.value=c,l.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,sn(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Ol=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Fa}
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
}`;class $l{constructor(o,t,n){l0(this,"rt");l0(this,"mat");l0(this,"frame",0);this.rt=mn(o,t),this.mat=nn(Ol,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Ye},uProjInv:{value:new Ye},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,a){const c=this.mat.uniforms;c.tColor.value=n,c.tDepth.value=s,c.tG.value=a,c.uProj.value.copy(t.projectionMatrix),c.uProjInv.value.copy(t.projectionMatrixInverse),c.uFrame.value=this.frame++%16,sn(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Yl=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Xl{constructor(o,t){l0(this,"renderer");l0(this,"sceneRT");l0(this,"width",2);l0(this,"height",2);l0(this,"preset",Nn.balanced);l0(this,"caps");l0(this,"ao",null);l0(this,"shafts",null);l0(this,"ssr",null);l0(this,"bloom");l0(this,"exposure",new Bl);l0(this,"comp");l0(this,"debugMat",nn(Yl,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));l0(this,"airs",[]);l0(this,"sun",null);l0(this,"sunColor",new P0(1,1,1));l0(this,"shaftGain",1);l0(this,"flare",1);l0(this,"glareWorld",null);l0(this,"glareAmt",0);l0(this,"glareV",new at);l0(this,"hazeDensity",.03);l0(this,"hazeScale",1.1);l0(this,"preRender",[]);l0(this,"debug",null);l0(this,"fixedExposure",null);l0(this,"viewEV",0);l0(this,"sunUV",new at);l0(this,"sunTmp",new at);l0(this,"camera",null);l0(this,"shaftResV",new je(1,1));this.settings=t;const n=new m2({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=v2,n.outputColorSpace=g2,n.shadowMap.enabled=!0,n.shadowMap.type=w2,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),a=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=U0.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,n,s=1){let a=o*n,c=t*n;const i=this.preset.maxPixels,l=Math.min(1,Math.sqrt(i/(a*c)))*s;a=Math.max(2,Math.round(a*l)),c=Math.max(2,Math.round(c*l)),!(a===this.width&&c===this.height&&this.sceneRT)&&(this.width=a,this.height=c,this.renderer.setPixelRatio(1),this.renderer.setSize(a,c,!1),this.build())}build(){var h,u,v,d;const o=this.width,t=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(h=this.sceneRT)==null||h.dispose();const a=new x2(o,t);a.type=b2,this.sceneRT=new ni(o,t,{type:_1,format:Cc,count:2,samples:s,minFilter:Ea,magFilter:Ea,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const c=r=>[Math.max(2,Math.round(o*r)),Math.max(2,Math.round(t*r))];if((u=this.ao)==null||u.dispose(),this.ao=null,n.gtao!=="off"){const[r,m]=c(n.gtao==="half"?.5:1);this.ao=new Dl(r,m)}(v=this.shafts)==null||v.dispose();const[i,l]=c(n.rayScale);if(this.shafts=new Hl(i,l,n.steps,this.airs),(d=this.ssr)==null||d.dispose(),this.ssr=null,n.ssr!=="off"){const[r,m]=c(n.ssr==="half"?.5:1);this.ssr=new $l(r,m,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new Rl(o,t),this.comp?this.comp.resize(o,t):this.comp=new Fl(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,n){const s=this.renderer,a=this.settings();for(const d of this.preRender)d(s,o,t);this.camera=t,U0.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const c=this.sceneRT.depthTexture,i=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let h=null;this.ao&&a.ao&&(this.ao.render(s,t,c,l),h=this.ao.rt.texture);let u=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(s,t,c,this.sun,this.sunColor,this.shaftGain)&&(u=this.shafts.rt.texture);let v=null;this.ssr&&a.reflections&&(this.ssr.render(s,t,i,c,l),v=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,i,l,h,u,v,c,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,n,a),s.setRenderTarget(null)}finishFrom(o,t,n){var i;const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const l=this.debugMat.uniforms;let h=o;l.uMode.value=0,this.debug==="ao"&&this.ao?(h=this.ao.rt.texture,l.uMode.value=0):this.debug==="shafts"&&this.shafts?(h=this.shafts.rt.texture,l.uMode.value=2,l.uScale.value=1):this.debug==="g"?(h=this.sceneRT.textures[1],l.uMode.value=2,l.uScale.value=1):this.debug==="depth"?(h=this.sceneRT.depthTexture,l.uMode.value=1):this.debug==="ssr"&&this.ssr?(h=this.ssr.rt.texture,l.uMode.value=2):this.debug==="bloom"?(h=this.bloom.output,l.uMode.value=2,l.uScale.value=1):this.debug==="hdr"&&(h=this.sceneRT.textures[0],l.uMode.value=2,l.uScale.value=.3),l.tSrc.value=h,sn(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const l=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),h=l.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new at(0,0,-1).applyQuaternion(this.camera.quaternion).dot(l)>0&&Math.abs(h.x)<.98&&Math.abs(h.y)<.98&&this.sunUV.set(h.x*.5+.5,h.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const l=this.glareWorld.clone().project(this.camera),h=this.glareWorld.clone().sub(this.camera.position),u=new at(0,0,-1).applyQuaternion(this.camera.quaternion);h.dot(u)>0&&Math.abs(l.x)<.95&&Math.abs(l.y)<.95&&this.glareV.set(l.x*.5+.5,l.y*.5+.5,this.glareAmt)}const a=(i=this.camera)==null?void 0:i.position,c=a&&n.time==="midday"&&n.tone==="filmic"&&this.fixedExposure===null?1-ee.smoothstep(Math.hypot(a.x+151.8,a.z-58.4),3.1,7):0;this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{court:c,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:t.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const n=this.renderer,s=this.settings();for(const v of this.preRender)v(n,o,t);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const a=this.sceneRT.depthTexture,c=this.sceneRT.textures[0],i=this.sceneRT.textures[1];let l=null;this.ao&&s.ao&&(this.ao.render(n,t,a,i),l=this.ao.rt.texture);let h=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,t,a,this.sun,this.sunColor,this.shaftGain)&&(h=this.shafts.rt.texture);let u=null;return this.ssr&&s.reflections&&(this.ssr.render(n,t,c,a,i),u=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,c,i,l,h,u,a,t,this.shaftRes()),this.comp.merged.texture}}const dn=Math.PI/180;function Zl(e,o,t){const s=e.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*s)%360,c=(357.528+.9856003*s)%360*dn,i=(a+1.915*Math.sin(c)+.02*Math.sin(2*c))*dn,l=(23.439-4e-7*s)*dn,h=Math.asin(Math.sin(l)*Math.sin(i)),u=Math.atan2(Math.cos(l)*Math.sin(i),Math.cos(i)),d=((280.46061837+360.98564736629*s)%360+t)*dn-u,r=o*dn,m=Math.sin(r)*Math.sin(h)+Math.cos(r)*Math.cos(h)*Math.cos(d),f=Math.asin(m),x=Math.atan2(Math.sin(d),Math.cos(d)*Math.sin(r)-Math.tan(h)*Math.cos(r))+Math.PI;return{elevation:f/dn,azimuth:(x/dn%360+360)%360}}function Kl(e){const o=e.elevation*dn,t=e.azimuth*dn;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function Jl(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*dn)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(c=>Math.exp(-c*t)),a=Math.max(...s);return[s[0]/a,s[1]/a,s[2]/a]}const Ql={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Us={el:NaN,az:NaN},Un={el:NaN,az:NaN};function wr(e){const o=Ql[e],t=Zl(new Date(o.when),yl,Ml);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(Un.el)&&Number.isFinite(Un.az)&&(t.elevation=Un.el,t.azimuth=Un.az),Number.isFinite(Us.el)&&(t.elevation=Us.el),Number.isFinite(Us.az)&&(t.azimuth=Us.az);const n=Kl(t),s=new at(n[0],n[1],n[2]).normalize(),a=Jl(e==="golden"?Math.min(t.elevation,U0.uSkyWarm.value>0?5.5:8.5):t.elevation),c=new P0(a[0],a[1],a[2]);return U0.uSunDir.value.copy(s),U0.uSunColor.value.copy(c),U0.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),U0.uSkyHorizon.value.setRGB(...o.horizon),U0.uSkyMid.value.setRGB(...o.mid),U0.uSkyZenith.value.setRGB(...o.zenith),U0.uSkyGlow.value.setRGB(...o.glow),U0.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:s,colour:c}}const t5=`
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
}`,e5=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,xr=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${t5}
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
}`;function br(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const n=e?xr:xr.replace("layout(location = 1) out highp vec4 gNormal;","");return new Fc({vertexShader:e5,fragmentShader:n,defines:t,uniforms:{uSunDir:U0.uSunDir,uSunColor:U0.uSunColor,uSkyHorizon:U0.uSkyHorizon,uSkyMid:U0.uSkyMid,uSkyGain:e?U0.uSkyGain:{value:1},uExpTex:U0.uExpTex,uSkyZenith:U0.uSkyZenith,uSkyGlow:U0.uSkyGlow,uSkyGround:U0.uSkyGround,uSkyWarm:U0.uSkyWarm,uDisc:{value:60}},side:z2,depthWrite:!1,depthTest:!1,toneMapped:!1})}class o5{constructor(o){l0(this,"dome");l0(this,"cubeRT");l0(this,"cubeCam");l0(this,"capScene",new Lc);l0(this,"pmrem");l0(this,"envRT",null);this.renderer=o;const t=new Ho(1,3);this.dome=new B0(t,br(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new B0(t,br(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new y2(128,{type:_1,generateMipmaps:!1}),this.cubeCam=new M2(.1,10,this.cubeRT),this.pmrem=new k2(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class j0{constructor(){l0(this,"pos",[]);l0(this,"nor",[]);l0(this,"uv",[]);l0(this,"idx",[]);l0(this,"seeds",[]);l0(this,"seed",0);l0(this,"extra",{});l0(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,n,s,a){const c=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const i of Object.keys(this.extra)){const l=this.extraSize[i],h=a&&a[i]?a[i]:new Array(l).fill(0);for(let u=0;u<l;u++)this.extra[i].push(h[u])}return c}tri(o,t,n){this.idx.push(o,t,n)}quad(o,t,n,s,a=0,c=0,i){const l=oa(o,t,s),h=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),u=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),v=this.vertex(o,l,a,c,i),d=this.vertex(t,l,a+h,c,i),r=this.vertex(n,l,a+h,c+u,i),m=this.vertex(s,l,a,c+u,i);this.tri(v,d,r),this.tri(v,r,m)}quadUV(o,t,n,s,a,c,i,l){const h=oa(o,t,s),u=this.vertex(o,h,a[0],a[1]),v=this.vertex(t,h,c[0],c[1]),d=this.vertex(n,h,i[0],i[1]),r=this.vertex(s,h,l[0],l[1]);this.tri(u,v,d),this.tri(u,d,r)}box(o,t,n,s,a,c){this.quad([o,t,c],[s,t,c],[s,a,c],[o,a,c],o,t),this.quad([s,t,n],[o,t,n],[o,a,n],[s,a,n],-s,t),this.quad([s,t,c],[s,t,n],[s,a,n],[s,a,c],c,t),this.quad([o,t,n],[o,t,c],[o,a,c],[o,a,n],-n,t),this.quad([o,a,c],[s,a,c],[s,a,n],[o,a,n],o,-c),this.quad([o,t,n],[s,t,n],[s,t,c],[o,t,c],o,n)}obox(o,t,n,s,a,c,i,l){const h=-s,u=n,v=a/2,d=c/2,r=(g,z)=>[o+n*g+h*z,t+s*g+u*z],m=r(-v,-d),f=r(v,-d),x=r(v,d),y=r(-v,d),w=(g,z)=>this.quad([g[0],i,g[1]],[z[0],i,z[1]],[z[0],l,z[1]],[g[0],l,g[1]],0,i);w(f,m),w(x,f),w(y,x),w(m,y),this.quad([m[0],l,m[1]],[y[0],l,y[1]],[x[0],l,x[1]],[f[0],l,f[1]],0,0)}horizontal(o,t,n=!0,s,a=[]){const c=[...o];for(const d of a)c.push(...d);const i=o.map(d=>new je(d[0],d[1])),l=a.map(d=>d.map(r=>new je(r[0],r[1]))),h=Ss.triangulateShape(i,l),u=n?[0,1,0]:[0,-1,0],v=this.vertexCount;for(const d of c){const r=s?s(d[0],d[1]):[d[0],d[1]];this.vertex([d[0],t,d[1]],u,r[0],r[1])}for(const d of h){const r=c[d[0]],m=c[d[1]],f=c[d[2]];(m[0]-r[0])*(f[1]-r[1])-(m[1]-r[1])*(f[0]-r[0])<0===n?this.tri(v+d[0],v+d[1],v+d[2]):this.tri(v+d[0],v+d[2],v+d[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+t)}build(){const o=new Vo;o.setAttribute("position",new Me(this.pos,3)),o.setAttribute("normal",new Me(this.nor,3)),o.setAttribute("uv",new Me(this.uv,2)),o.setAttribute("aSeed",new Me(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new Me(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new si(this.idx,1):new ai(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function oa(e,o,t){const n=o[0]-e[0],s=o[1]-e[1],a=o[2]-e[2],c=t[0]-e[0],i=t[1]-e[1],l=t[2]-e[2];let h=s*l-a*i,u=a*c-n*l,v=n*i-s*c;const d=Math.hypot(h,u,v)||1;return h/=d,u/=d,v/=d,[h,u,v]}const n5=`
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
`,s5=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,a5=`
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
    vec2 footPos = vec2(${io.foot.join(",")});
    vec2 climb = normalize(vec2(${io.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${io.foot.join(",")});
      vec2 up = normalize(vec2(${io.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${ys.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${ys.axis.along.join(",")}));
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
`;function _0(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new S2({...o,clearcoat:1}):new P2(o);return t.shadowSide=qo,t.onBeforeCompile=n=>{if(n.uniforms.uTime=U0.uTime,n.uniforms.uWind=U0.uWind,n.uniforms.uSunDir=U0.uSunDir,n.uniforms.uSunColor=U0.uSunColor,n.uniforms.uBounce=U0.uBounce,n.uniforms.uProbeOn=U0.uProbeOn,n.uniforms.uProbeA=U0.uProbeA,n.uniforms.uProbeB=U0.uProbeB,n.uniforms.uProbeC=U0.uProbeC,n.uniforms.uProbeD=U0.uProbeD,n.uniforms.uProbeOrigin=U0.uProbeOrigin,n.uniforms.uProbeSize=U0.uProbeSize,n.uniforms.uPcss=U0.uPcss,n.uniforms.uFlash=U0.uFlash,n.uniforms.uCoverA=U0.uCoverA,n.uniforms.uCoverB=U0.uCoverB,n.uniforms.uGroundBounce=U0.uGroundBounce,n.uniforms.uSkyWarm=U0.uSkyWarm,e.uniforms)for(const h of Object.keys(e.uniforms))n.uniforms[h]=e.uniforms[h];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${s5}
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
${n5}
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
      #endif`);const c=e.key==="stucco"||e.key==="stuccoWarm"?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",l=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+a5;s=s.replace("#include <lights_fragment_maps>",c?`#define ${c}
`+l:l),s=s.replace("#include <opaque_fragment>",`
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=s},t.customProgramCacheKey=()=>e.key,t}function g0(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function ts(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function I(e,o,t){return o+(t-o)*e()}function L0(e,o,t){const[n,s]=ae(e,o);return new at(n,t,s)}const me=e=>[e.x,e.y,e.z];function jt(e,o,t,n,s=n,a=6){const c=t.clone().sub(o).normalize(),i=c.clone().cross(Math.abs(c.y)>.9?new at(1,0,0):new at(0,1,0)).normalize(),l=c.clone().cross(i),h=u=>i.clone().multiplyScalar(Math.cos(u*2*Math.PI/a)).addScaledVector(l,Math.sin(u*2*Math.PI/a));for(let u=0;u<a;u++){const v=h(u),d=h(u+1);if(a>=6&&n>=.01)for(const[r,m,f]of[[o,n,-1],[t,s,1]]){const x=me(c.clone().multiplyScalar(f)),y=e.vertex(me(r),x,0,0),w=g=>e.vertex(me(r.clone().addScaledVector(g,m)),x,g.dot(i)*m,g.dot(l)*m);e.tri(y,w(f>0?v:d),w(f>0?d:v))}e.quad(me(o.clone().addScaledVector(v,n)),me(o.clone().addScaledVector(d,n)),me(t.clone().addScaledVector(d,s)),me(t.clone().addScaledVector(v,s)))}}const En=(e,o,t)=>new at(o*Math.cos(e),t,o*Math.sin(e));function D1(e,o,t,n){function s(l,h,u){t(l,h,.005,.0015,3);const v=e()*.5;for(let d=0;d<11;d++){const r=d*2.4+h.x*.9,m=d%2===0||o>=.75,f=.06+e()*.085,x=.023+e()*.025,y=.035+e()*.086,w=.045+e()*.075,g=v+.18*e();m&&n(l.clone().lerp(h,d/10),r,f,x,y,w,g)}if(u&&e()<.34)for(let d=0;d<6;d++)n(h,d*1.047,.044,.03,.055+e()*.029,.025,u)}function a(l,h,u,v,d=0){for(let r=0;r<8;r++){const m=r*2.4+h,f=l.clone().add(En(m,v*.58,u*(.34+e()*.31)));t(l,f,.017,.006,5);for(let x=0;x<5;x++){const y=m+x*.91-1.82,w=f.clone().add(En(y,v*(.34+e()*.45),u*(.08+e()*.35)));s(f,w,d)}}}function c(l,h,u,v){t(l,h,.026,.017),t(h,u,.018,.009);for(let d=0;d<8;d++){const r=u.clone().lerp(h,e()**2),m=r.clone().add(En(2.4*d,.19+e()*.24,e()*.45-.12));t(r,m,.009,.004,4);for(let f=0;f<4;f++)s(m,m.clone().add(En(f*1.57,.12+e()*.15,e()*.43-.22)),v)}}function i(l,h,u){t(l,h,.133,.085,9);for(const v of u)t(h,v,.078,.051,9);for(let v=0;v<13;v++){const d=u[v%u.length],r=d.clone().add(En(v*2.4,.23+e()*.23,.04+e()*.2)),m=r.clone().add(En(v*2.4+.38,.39+e()*.64,.11+e()*.84));t(d,r,.042,.03),t(r,m,.03,.013);for(let f=0;f<12;f++){const x=m.clone().add(En(f*2.4,.52,e()*.83-.31));t(m,x,.014,.004,4);for(let y=0;y<6;y++)s(x,x.clone().add(En(y,.28,e()*.55-.26)),0)}}}return{climber:c,shrub:a,tree:i}}const yr=new at(0,1,0),Ha=(e,o,t)=>new at(o*Math.cos(e),t,o*Math.sin(e));function c5(e,o){const t=new oo;t.name="W1-planting";let n=g0(3090);const s=new j0,a=new j0,c=new j0;function i(x,y,w,g,z,k,M,p=2){const b=Ha(y+Math.PI/2,1,0),S=Ha(y,w,z);s.seed=M;const A=b.clone().multiplyScalar(8e-4);let E=[x.clone().sub(A),x,x.clone().add(A)];for(let D=1;D<=p;D++){const P=D/p,_=x.clone().addScaledVector(S,P).addScaledVector(yr,-k*P*P),G=g*(.035+.965*Math.sin(P*Math.PI)**.64),j=_.clone().addScaledVector(yr,-.24*G),R=[j.clone().addScaledVector(b,-G),_,j.clone().addScaledVector(b,G)];for(let T=0;T<2;T++)s.quadUV(me(E[T]),me(R[T]),me(R[T+1]),me(E[T+1]),[T/2,(D-1)/p],[T/2,P],[(T+1)/2,P],[(T+1)/2,(D-1)/p]);E=R}}const{climber:l,shrub:h,tree:u}=D1(()=>n(),o,(x,y,w,g,z)=>{if(jt(a,x,y,Math.max(w,.007),Math.max(g,.0035),z),z===5&&x.y<.69)for(let k=1;k<=6;k++)i(x.clone().lerp(y,k/7),k*2.4+y.z,.118,.052,.095,.064,.29)},(x,y,w,g,z,k,M)=>{const p=M>.7?.93:x.y>1.55?1.57:1.17;i(x,y,w*p,g*p,z,k*p,M)});for(let x=11.82;x<25.6;x+=.245+n()*.1)h(L0(x,-1.31,.678),x,.59+.19*n(),.22);n=g0(4094428816);for(const[x,y,w]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const g=L0(x,-1.76,.67);for(let z=-2;z<=2;z++){const k=g.clone().lerp(L0(x+z*.38,-1.68,.69+y),.62),M=L0(x+z*.43,-1.73+n()*.14,.67+y+n()*.37);l(g,k,M,w)}}n=g0(3092);for(let x=-3;x<=3;x++)l(L0(28.25,-1.76,.68),L0(28.25+x*.18,-1.8,1.46),L0(28.25+x*.41,-1.69,1.87+.17*n()),.91);n=g0(3685289768);for(const x of[19.13,23.93,24.33]){const y=L0(x,-1.4,1.43+n()*.35);jt(a,L0(x+.09,-1.39,.67),y,.038,.023);for(let w=0;w<23;w++)i(y,w*2.4,.3+n()*.25,.078,.26+n()*.48,.14+w*.04,.735,8)}n=g0(687629809);const v=L0(7.5,-2.03,2.36);jt(c,L0(7.26,-1.85,1.37),v,.165,.121,9);for(let x=0;x<17;x++){const y=x*2.4,w=v.clone().add(Ha(y,.48,.71-x*.056));jt(a,v,w,.026,.015);for(let g=-8;g<=8;g++)i(w,y+g*.123,.69-.003*g*g,.047,.75-x*.044,.25+n()*.31,.33+n()*.29,4)}n=g0(2770714907);for(let x=6.57;x<8.82;x+=.31)h(L0(x,-1.3,1.38),x,.19,.24,.81);n=g0(724199201);const d=L0(11.84,-1.65,1.31);jt(c,L0(11.82,-1.54,.684),d,.14,.109,9);for(let x=0;x<19;x++){const y=x*2.4,w=.63+.15*n(),g=.95-.032*x;let z=d;for(let k=1;k<=20;k++){const M=k/20,p=d.clone().add(Ha(y,w*M,g*M-.38*M*M));if(jt(a,z,p,.009,.007,3),k>=3)for(const b of[-1,1])i(p,y+b*1.12,.176*Math.sin(M*2.99),.011,.088,.045,.24);z=p}}n=g0(1164211280);for(const x of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])h(L0(x,-1.53,.68),x,(x<14?1.51:.91)+.39*n(),.35,x<13?.81:.91);n=g0(3090);for(const x of[12.03,12.57,13.07,13.62,14.07])h(L0(x,-1.43,.68),x,1.39+n()*.38,.29);n=g0(1925033327);const r=L0(13.43,2.26,2.57);u(L0(13.75,2.33,0),r,[L0(13.04,2.37,3.15),L0(13.79,2.13,2.96),L0(13.39,1.76,3.34)]);const m=_0({key:"W1-garden",translucency:!0,surface:`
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
}`});m.side=qo;const f=new B0(s.build(),m);f.name="W1-garden",f.castShadow=f.receiveShadow=!0,t.add(f);for(const[x,y,w]of[["W1-bark",a,e.bark],["W1-palmBark",c,e.palmBark]]){const g=new B0(y.build(),w);g.name=x,g.castShadow=g.receiveShadow=!0,t.add(g)}return t.userData.dispose=()=>{t.removeFromParent();for(const x of t.children)x instanceof B0&&x.geometry.dispose();m.dispose()},t}const m1=J0(ae(0,0),[22.77,45.73]),fs=(e,o=0)=>rt(m1,e,-o);function Cn(e,o){const[t,n]=S0(m1,e,o);return[t,-n]}const Ln=e=>.85-.04*Fe((e-2)/42,0,1),An=[1.35,2.8],na=An[0]-.38,v1=e=>{const o=Fe((1.56-e)/.56,0,1);return An[0]-(An[0]-na)*o*o},wi=(e,o)=>we(e)-.39*Fe((o-1)/4.3,0,1);function r5(e,o){const[t,n]=Cn(e,o);if(!(t<-2||t>53||n<-2.4||n>10.5)){if(t>44){const[s,a]=E1(e,o);if(s>=v1(a)&&s<=An[1]&&a>=1&&a<=5.3)return wi(s,a);if(s<=0&&Math.abs(a)<=1)return Ln(t)}if(n<=1.85||Ro(e,o)[0]<=2&&t<2)return Ln(t)}}function i5(e,o){const[t,n]=Cn(e,o);if(t<-1.45||t>53||n<-1.83||n>10.5)return!1;if(t<47.75&&n<1.72)return!0;if(t<2){const[c,i]=Ro(e,o);return c<2.35&&Math.abs(i)<.77}if(t<44)return!1;const[s,a]=E1(e,o);return s<=.05&&Math.abs(a)<.76||s>v1(a)+.2&&s<An[1]-.2&&a>.65&&a<5.05}const Mn=.5,es=6.19;function l5(e,o){const t=[],n=([G,j],R)=>[G,R,j],s=(G,j,R)=>n(rt(e,G,j),R),a=(G,j,R)=>n(rt(o,G,j),R),c=un.steps.width/2,i=un.steps.risers[0],l=un.steps.end,h=Ls.planter.ring,u=h.reduce((G,j,R)=>j[1]>h[G][1]?R:G,0),v=h.slice(u+1).map(G=>n(G,0)),d=v[0],r=v[v.length-1],m=s(i,-c,0),f=s(l,-c,Mn),x=s(es,-c,Mn),y=s(es,c,Mn),w=a(ce.end,ce.across[1],Mn),g=a(ce.end,1.05,Mn),z=[-139.4,Mn,99.8],k=[-141.1,0,99.8],M=s(es+1.6,-c,0),p=(G,j,R,T)=>t.push([G,j,R],[G,R,T]);p(m,f,z,r);for(let G=1;G<v.length;G++)t.push([v[G],z,v[G-1]]);t.push([d,z,g]),p(f,x,k,z),t.push([x,M,k],[k,g,z]);const b=n(pn(Ce,-1),we(Ce)),S=34.18,A=n(pn(S,-1),we(S)),E=n(pn(S,-1.45),0);t.push([k,b,g],[k,E,b],[b,E,A]),p(d,g,w,a(.62,ce.across[1],0));const D=s(l,c,Mn),P=s(es,1.6,0);p(f,D,y,x),p(x,y,s(es+1.6,c,0),M),p(D,y,P,s(i,c,0)),t.push([y,P,s(es+1.6,c,0)]);const _=t.map(([G,j,R])=>{const T=j[0]-G[0],q=j[2]-G[2],C=R[0]-G[0],W=R[2]-G[2],B=T*W-q*C,H=j[1]-G[1],N=R[1]-G[1],V=(q*N-H*W)/B,U=(H*C-T*N)/B,Q=Math.hypot(V,1,U),ct=[V/Q,1/Q,U/Q];return{a:G,b:j,c:R,dx:T,dz:q,ex:C,ez:W,det:B,normal:ct}});return{height(G,j){if(!(G<-146||G>-135||j<87||j>102))for(const{a:R,b:T,c:q,dx:C,dz:W,ex:B,ez:H,det:N}of _){const V=((G-R[0])*H-(j-R[2])*B)/N,U=((j-R[2])*C-(G-R[0])*W)/N;if(V>=-1e-8&&U>=-1e-8&&V+U<=1+1e-8)return(1-V-U)*R[1]+V*T[1]+U*q[1]}},draw(G){for(const{a:j,b:R,c:T,det:q,normal:C}of _){const W=B=>G.vertex(B,C,B[0],B[2]);G.tri(W(j),W(q<0?R:T),W(q<0?T:R))}}}}const _a=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],h5=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],d5=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],f5=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Xc=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],u5=h5;function Mr(e){const[o,t,n,s]=Uc(e);return(a,c,i=0)=>{if(a<o-i||a>n+i||c<t-i||c>s+i)return!1;if(We(a,c,e))return!0;if(i>0){for(let l=0,h=e.length-1;l<e.length;h=l++)if(Vc(a,c,...e[h],...e[l])<i)return!0}return!1}}function xi(e){const o=e.water,t=Ss.area(o.map(([s,a])=>new je(s,a)));if(!Number.isFinite(t)||!t||o.some(([s,a],c)=>{const[i,l]=o[(c+1)%o.length],[h,u]=o[(c+2)%o.length];return i===s&&l===a||h===s&&u===a}))throw Error("Invalid water outline: "+e.id);const n=t<0?[...o].reverse():o;return{...e,water:n,wet:Mr(n),apron:Mr(e.deck)}}const gs=xi({id:"north",centre:[-176.66,20.09],water:u5,deck:d5,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),j1=xi({id:"middle",centre:[-128.57,91.95],water:f5,deck:Xc,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),p5=gs.wet,m5=j1.wet;function Mc(e,o){return gs.apron(e,o)||j1.apron(e,o)}function bi(e){function o(n,s){e.beginPath();for(const[a,c]of n)e.lineTo(a,c);e.closePath(),e.fillStyle=s,e.fill()}function t(n,s){e.strokeStyle=s,e.lineWidth=n,e.stroke()}return{draw:o,edge:t}}function v5(e,{deck:o,water:t}){e.save();const{draw:n,edge:s}=bi(e);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(t,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let a=0;a<8;a++)s(.72+a*.03,"#00000e");e.restore()}let K1;const yi=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function Mi(){if(K1)return K1;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:n,edge:s}=bi(o);for(const[c,i,l,h]of[[0,-189,8,gs],[1024,-141,80,j1]]){if(o.save(),o.beginPath(),o.rect(c,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,c-i*t,-l*t),o.lineJoin="round",!c){const u=or.surfaces.find(v=>v.id==="north-pool-lawn");n(u.outline,"#004000");for(const v of or.surfaces)if(v.finish==="crazy-paving"&&v.id!=="north-pool-patio-front-paving"){v.outline&&n(v.outline,"#400000");for(const d of v.lines??[]){o.beginPath();for(const[r,m]of d)o.lineTo(r,m);s(v.width,"#400000")}}}v5(o,h),o.restore()}const a=new La(e);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=Ea,K1=a,a}const[J1,kr]=eo.gateway.points,ga=J0(eo.lane.from,[eo.lane.to[0]-eo.lane.from[0],eo.lane.to[1]-eo.lane.from[1]]),Aa=J0(J1,[kr[0]-J1[0],kr[1]-J1[1]]),ki=-S0(Aa,ga.ox,ga.oz)[1]/(Aa.cx*ga.ax+Aa.cz*ga.az),Ve=J0(rt(ga,ki,0),[Aa.cx,Aa.cz]),$0=J0(io.foot,[io.toward[0]-io.foot[0],io.toward[1]-io.foot[1]]),Q0=.6,ro=io.end,po=io.risers,{foot:Q1,toward:zr}=un.steps,Na=J0(Q1,[zr[0]-Q1[0],zr[1]-Q1[1]]),Be=J0(ys.axis.origin,ys.axis.along),g1={id:"elena-south",name:"Calle Elena (south)",pts:Qr.find(e=>e.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},jo=J0(ce.foot,[ce.toward[0]-ce.foot[0],ce.toward[1]-ce.foot[1]]),zi=l5(Na,jo),Zc=15.8,ta=[-154.45,99.4],w1=rt(jo,Zc,0),Ge=J0(ta,[w1[0]-ta[0],w1[1]-ta[1]]),ko=Math.hypot(w1[0]-ta[0],w1[1]-ta[1]),Si={id:"eva-west",name:"Calle Eva",pts:[g1.pts[g1.pts.length-1],ce.foot,rt(jo,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Pi={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],ta],hw:.85,front:2.3,walk:[0,99],kind:2},Fo=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[eo.lane.from,eo.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},g1,Pi,Si],k0=J0(to.frame.origin,to.frame.along),To=to.frame.length,C0=to.frame.halfWidth,M0=to.level.rise,Pn=M0+2.65,en=.087,Wa=.94,ks=.94,sa=to.doors.map(e=>{const o=Math.max(e.along,to.level.rampLength+ks+.26+e.width/2),t=e.width/2+.26+ks/2;return{...e,along:o,bays:[o-t,o+t]}});function kc(e,o,t=0){return Math.abs(o)<=C0+Wa-t&&sa.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-e)<ks/2-t))}const Oa=da.points.map(([e,o])=>S0(k0,e,o)),Te={a0:To,a1:(Oa[0][0]+Oa[1][0])/2,hw:Math.abs(Oa[0][1]-Oa[1][1])/2},g5={a0:-1.6},$e={a0:Te.a1,a1:Te.a1+5,hw:1.7,path:.95},Le=J0([-170.75,68.45],[.3,.954]),Lo=1.15,zo=7.4,ge=1.45,Oo=Q0+2.85,zc=[-176.66,20.09],Sc=[-128.57,91.95],w5=-.16,Z0={x0:-185,x1:-168.3,z0:10.6,z1:29.4},uo=[{id:"walk-apron",f:k0,a0:g5.a0,a1:.02,c0:-C0,c1:C0,kind:1,y:0},{id:"walkway",f:k0,a0:0,a1:To,c0:-C0,c1:C0,kind:2,y:M0},{id:"walk-court",f:k0,a0:Te.a0,a1:Te.a1,c0:-Te.hw,c1:Te.hw,kind:2,y:M0},{id:"miguel",f:Le,a0:0,a1:zo,c0:-ge,c1:ge,kind:2,y:Q0},{id:"junction",f:J0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:k0,a0:$e.a0,a1:$e.a1-.5,c0:-.95,c1:$e.path,kind:1,y:M0},{id:"miguel-return",f:Ge,a0:-.25,a1:ko,c0:-1.27,c1:1.27,kind:2,y:Q0}];function x5(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:n,risers:s}=to.level;return o>t[0]?Math.min(1,e/n)*M0:M0*s.filter(a=>e>=a).length/s.length}function b5(e,o){return e<0?0:e>=ce.end?.5+(Q0-.5)*Math.min(1,(e-ce.end)/(Zc-ce.end)):o>=ce.across[0]&&o<=ce.across[1]?.5*ce.risers.filter(t=>e>=t).length/ce.risers.length:.5*e/ce.end}function Kc(e,o){const t=ll(e,o);if(t!==void 0)return t;const n=$2(e,o);if(n!==void 0)return n;const s=pl(e,o);if(s!==void 0)return s;const a=r5(e,o);if(a!==void 0)return a;const[c,i]=S0(k0,e,o);if(c>=0&&c<=To&&Math.abs(i)<=C0)return x5(c,i);if(kc(c,i))return M0+en;if(c>To&&c<=Te.a1&&Math.abs(i)<=Te.hw||c>Te.a1&&c<=$e.a1+.3&&Math.abs(i)<=$e.hw+.3)return M0;const[l,h]=S0(Na,e,o);if(l>=0&&l<=un.steps.end&&Math.abs(h)<=un.steps.width/2)return Mn*un.steps.risers.filter(g=>l>=g).length/un.steps.count;const u=zi.height(e,o);if(u!==void 0)return u;const[v,d]=S0($0,e,o);if(v>0&&Math.abs(d)<2.2)return v>=ro?Q0:d>=io.across[0]?Q0*po.filter(g=>v>=g).length/po.length:Q0*v/ro;const[r,m]=S0(jo,e,o);if(r>=0&&r<Zc+1.1&&Math.abs(m)<1.1)return b5(r,m);const[f,x]=S0(Ge,e,o);if(f>-.5&&f<=ko&&Math.abs(x)<1.4)return Q0;const[y,w]=S0(Le,e,o);return y>-1&&y<zo+1&&Math.abs(w)<2||Yn(Pi,e,o).d<2?Q0:0}function Yn(e,o,t){let n={d:1/0,s:0,side:0},s=0;for(let a=0;a+1<e.pts.length;a++){const c=e.pts[a],i=e.pts[a+1],l=i[0]-c[0],h=i[1]-c[1],u=Math.hypot(l,h);let v=((o-c[0])*l+(t-c[1])*h)/(u*u);v=Math.max(0,Math.min(1,v));const d=c[0]+l*v,r=c[1]+h*v,m=Math.hypot(o-d,t-r);m<n.d&&(n={d:m,s:s+v*u,side:Math.sign(l*(t-c[1])-h*(o-c[0]))}),s+=u}return n}function bo(e,o,t,n=0){const[s,a]=S0(e.f,o,t);return s>=e.a0-n&&s<=e.a1+n&&a>=e.c0-n&&a<=e.c1+n}function ye(e,o,t,n,s){return[rt(e,o,n),rt(e,t,n),rt(e,t,s),rt(e,o,s)]}function y5(e,o){const t=[];for(let n=0;n+1<e.pts.length;n++){const s=e.pts[n],a=e.pts[n+1],c=a[0]-s[0],i=a[1]-s[1],l=Math.hypot(c,i),h=c/l,u=i/l,v=-u*o,d=h*o,r=.02;if(t.push([[s[0]-h*r+v,s[1]-u*r+d],[a[0]+h*r+v,a[1]+u*r+d],[a[0]+h*r-v,a[1]+u*r-d],[s[0]-h*r-v,s[1]-u*r-d]]),n>0){const m=[];for(let f=0;f<16;f++){const x=f/16*Math.PI*2;m.push([s[0]+Math.cos(x)*o,s[1]+Math.sin(x)*o])}t.push(m)}}return t}function lo(e,o,t,n){const s=o.map(([a,c,i])=>[a,n??c-t,i]);if(s.some((a,c)=>!(a[1]<o[c][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(s[3],s[2],s[1],s[0]);for(let a=0;a<4;a++){const c=(a+1)%4;e.quad(s[a],s[c],o[c],o[a])}}function aa(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let v=1;v<=t;v++){const d=o[v-1],r=o[v];for(let m=0;m<4;m++){const f=(m+1)%4;e.quad(d[m],d[f],r[f],r[m])}}const[n,s,a,c]=o[0];e.quad(c,a,s,n);const[i,l,h,u]=o[t];e.quad(i,l,h,u)}function zs(e,o){aa(e,o.map(({left:t,right:n,base:s,top:a})=>{if(!(a>s)||t[0]===n[0]&&t[1]===n[1])throw Error("Wall needs positive height and width");return[[t[0],s,t[1]],[t[0],a,t[1]],[n[0],a,n[1]],[n[0],s,n[1]]]}))}function Pc(e,o,t,n,s,a=[]){if(!(n>t))throw Error("Wall needs positive thickness");const c=[s,...a].map((v,d)=>{const r=v[0],m=v.at(-1);m&&r[0]===m[0]&&r[1]===m[1]&&(v=v.slice(0,-1));const f=mo(v);if(!f)throw Error("Empty wall contour");return f>0==(d===0)?v:[...v].reverse()}),i=([v,d],r)=>{const[m,f]=rt(o,v,r);return[m,d,f]},l=c.map(v=>v.map(([d,r])=>new je(d,r))),h=Ss.triangulateShape(l[0],l.slice(1)),u=c.flat();for(const v of[-1,1]){const d=e.vertexCount,r=[o.cx*v,0,o.cz*v];for(const m of u)e.vertex(i(m,v<0?t:n),r,...m);for(const[m,f,x]of h)v>0?e.tri(d+m,d+f,d+x):e.tri(d+m,d+x,d+f)}for(const v of c)v.forEach((d,r)=>{const m=v[(r+1)%v.length];e.quad(i(d,t),i(m,t),i(m,n),i(d,n))})}const M5=()=>_0({key:"eva-mat",surface:`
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
}`}),k5=()=>_0({key:"eva-cover",surface:`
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
}`});function Ii(e,o,t){const n=g0(2708),s=e(_0({key:"eva-leaf",params:{side:qo},translucency:!0,surface:`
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
}`})),a=e(o.bark),c=new at(0,1,0),i=b=>b.toArray();function l(b,S,A,E=A*.65){E=Math.max(E,.0035);const D=S.clone().sub(b).normalize(),P=D.clone().cross(Math.abs(D.y)>.96?new at(1,0,0):c).normalize(),_=D.clone().cross(P),G=A>.036?8:3;let j=b.clone().addScaledVector(P,A),R=S.clone().addScaledVector(P,E);for(let T=1;T<=G;T++){const q=Math.PI*2*T/G,C=P.clone().multiplyScalar(Math.cos(q)).addScaledVector(_,Math.sin(q)),W=b.clone().addScaledVector(C,A),B=S.clone().addScaledVector(C,E);a.quad(i(j),i(W),i(B),i(R)),A>.024&&(a.quad(i(b),i(W),i(W),i(j)),a.quad(i(S),i(R),i(R),i(B))),j=W,R=B}}function h(b,S,A,E,D,P=0,_=n,G=1){if(A<.001)return;const j=Math.cos(S),R=Math.sin(S),T=b.clone().add(new at(j*A,E,R*A*G)),q=b.clone().lerp(T,.49);q.y+=A*.21,s.seed=P+_();for(const C of[-1,1]){const W=q.clone().add(new at(R*D*C,-D*.38,-j*D*C*G)),B=b.clone().lerp(T,.81).add(new at(R*D*C*.66,A*.08,-j*D*C*G*.66));s.quadUV(i(b),i(W),i(B),i(T),[.5,0],[.5+C*.5,.48],[.5+C*.33,.81],[.5,1])}}function u(b,S,A,E=0,D=1){const P=n()*6;for(let _=0;_<A;_++){const G=S*(.51+.6*n());h(b,P+_*2.4,G,G*(n()*1.9-.96),G*(E?.43:.24),E,n,D)}}function v(b,S,A,E,D=0){const P=a.idx.length,_=s.idx.length;for(let G=0;G<E*(.55+t*.45);G++){const j=G*2.4,R=A*Math.sqrt(n()),T=b.clone().add(new at(Math.cos(j)*R,S*(.5+n()*.51),Math.sin(j)*R));l(b,T,.009,.003);for(let q=1;q<=3;q++)u(b.clone().lerp(T,q/3),.089+A*.13,6);D&&n()<.23&&u(T,.048,7,D)}b.x>na-A-.12&&b.x<An[1]+A+.12&&b.z>1&&(a.idx.length=P,s.idx.length=_)}for(const[b,S]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let A=b;A<S;A+=.14)v(new at(A,we(A)+.05,1.31),.35+n()*.059,.137,9);for(let A=b+.51;A<S;A+=1.26+n()*.75)v(new at(A,we(A)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[b,S]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let A=b;A<S;A+=.26)v(new at(A,b>32?.66:we(b)+.26,b>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function d(b,S,A,E,D){const P=b.clone().add(new at(Math.cos(S)*A,A*(.31+n()),Math.sin(S)*A));if(b.x<22?(E===3&&(P.y+=.76*A),P.z=Math.max(-1.24,Math.min(P.y<2.98?-.99:.72,P.z))):P.z=Math.max(-3.19,Math.min(-2.28,P.z)),D>.035){const _=b.clone().lerp(P,.43);_.y-=.09*A,_.x+=.11*A*Math.sin(S),l(b,_,D,D*.83),l(_,P,D*.83,D*.64)}else l(b,P,D,D*.64);if(E)for(let _=0;_<3;_++)d(P,S+_*2.1+n(),A*.66,E-1,D*.56);else{const _=b.x<22?.315:.263;for(let G=0;G<4;G++)u(b.clone().lerp(P,.25*(G+1)),_,9)}}const r=new at(31.47,.82,-3.05),m=e(o.pot);for(let b=0;b<20;b++){const S=(A,E,D)=>[r.x+Math.cos(A*Math.PI/10)*E,D,r.z+Math.sin(A*Math.PI/10)*E];m.quad(S(b,.18,.82),S(b,.265,1.24),S(b+1,.265,1.24),S(b+1,.18,.82)),m.quad(S(b,.27,1.19),S(b,.27,1.26),S(b+1,.27,1.26),S(b+1,.27,1.19)),e(o.soil).quad(S(b,0,1.24),S(b+1,.27,1.24),S(b+1,.27,1.24),S(b,.27,1.24))}const f=new at(31.31,2.14,-2.91);l(r,f,.042);for(let b=0;b<8;b++)d(f,b*2.4,.23+.03*b,1,.018);v(new at(31.47,1.21,-3.05),.32,.21,14);const x=new at(17.34,.87,-1.31),y=new at(17.04,2.73,-1.03),w=new at(17.37,1.63,-1.26),g=[[x,.135],[x.clone().lerp(w,.68),.111],[w,.11],[w.clone().lerp(y,.22),.099],[y,.078]];for(let b=0;b<12;b++){let S=function(A,E){const[D,P]=g[A],_=E*Math.PI/6;return i(D.clone().add(new at(Math.cos(_)*P,0,Math.sin(_)*P)))};for(let A=1;A<g.length;A++)a.quad(S(A-1,b),S(A,b),S(A,b+1),S(A-1,b+1));a.quad(i(y),S(4,b+1),S(4,b+1),S(4,b))}for(const b of[-1,1]){const S=w.clone().lerp(y,b<0?.39:.68),A=S.clone().add(new at(b*.24,.32,.055)),E=A.clone().add(new at(b*.46,.43,.19));l(S,A,.069,.054),l(A,E,.057,.039),d(E,b<0?2.7:.31,.58,2,.039)}for(let b=0;b<12;b++)d(y,b*2.4,.32+n()*.2,2,.028);for(let b=0;b<6;b++)d(y,b*1.04,.73+n()*.36,3,.081);for(let b=0;b<5;b++){const S=new at(8.97+n()*.77,.83,-2.98+n()*.5),A=S.clone().add(new at(n()*.48-.24,1.1+n(),n()*.54-.27));l(S,A,.094,.063);for(let E=0;E<9;E++){const D=.5+b*.82+E*Math.PI+.24*n(),P=A.clone().add(new at(Math.cos(D)*n()*.83,.32+n()*.76,Math.sin(D)*n()*.87));l(A,P,.03,.015);const _=.29+n()*.73,G=.53+n()*.91,j=.213+n()*.14;s.seed=.18+n()*.77;const R=Math.cos(D),T=Math.sin(D);for(const q of[-1,1]){let C=P,W=P.clone().add(new at(T*.005*q,0,-R*.005*q));for(let B=1;B<=9;B++){const H=B/9,N=j*Math.pow(Math.sin(Math.PI*H),.56),V=.24*Math.sin(H*Math.PI),U=P.clone().add(new at(R*_*H,G*H+V,T*_*H)),Q=U.clone().add(new at(T*N*q,-N*(.35+.27*Math.sin(H*11+b)),-R*N*q)),ct=(B-1)/9;if(B===1||B===9||(E+3*b+B*2+q)%13!==0)s.quadUV(i(C),i(U),i(Q),i(W),[.5,ct],[.5,H],[.5+.5*q,H],[.5+.5*q,ct]);else{const wt=W.clone().lerp(Q,.8);s.quadUV(i(C),i(U),i(wt),i(W),[.5,ct],[.5,H],[.5+.5*q,H],[.5+.5*q,ct])}C=U,W=Q}}}}const z=g0(2706);function k(b){let S=b;const A=3+Math.floor(z()*5);for(let E=0;E<A;E++){const D=S.clone().add(new at(z()*.13-.065,-.108,-.027));l(S,D,.008,.006);for(let P=0;P<6;P++){const _=.086+z()*.105;h(D,P*2.4+E,_,_*(z()-.72),_*.32,0,z)}S=D}}function M(b,S,A,E,D=1){const P=(G,j,R,T=0)=>u(G,j,R,T,D),_=b.clone().lerp(S,.68);b.x>33&&_.set(34.25,2.98,-2.12),_.x-=.16,l(b,_,.032),l(_,S,.024);for(let G=0;G<6;G++){const j=.28+.12*G,R=b.clone().lerp(_,j),T=G%2?1:-1,q=R.clone().add(new at((.09+n()*.21)*T,.21+n()*.19,(b.z>0?-.06:.06)*D));for(let C=1;C<=3;C++){const W=R.clone().lerp(q,C/4),B=W.clone().add(new at(T*(.06+.17*n()),n()*.29-.095,(b.z>0?-1:1)*.085*D));l(W,B,.005,.002),P(B,.165,6),E&&G>2&&n()<.42&&P(B,.065,6,E)}l(R,q,.009),P(q,.177,9),P(R,.126,6)}for(const G of[-1,1]){let j=S;for(let R=1;R<=12;R++){const T=S.clone().addScaledVector(A,R*G/12);T.y+=.13*Math.sin(R*.75)+.16*Math.sin(R*.49+b.x)-.095*n(),l(j,T,.014),T.z>3&&T.x>7.45&&T.x<14.2&&R%2===0&&k(T);for(let q=0;q<6;q++){const C=T.clone().add(new at(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*D));l(T,C,.004),P(C,.194,8),P(T.clone().lerp(C,.49),.154,5),E&&n()<.71&&P(C,.099,9,E)}j=T}}}for(const[b,S,A]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])M(new at(b,we(b),S),new at(b,we(b)+2.06,S-.04),new at(b===16.63?1.34:b===22?1.02:1.81,0,0),A);M(new at(27.6,.94,.94),new at(27.6,2.78,.935),new at(.78,0,0),1,.165),M(new at(28.87,.86,-1.22),new at(28.68,3.68,-1.19),new at(1.49,0,0),1),M(new at(33.73,.66,-2.05),new at(34.33,3.38,-.89),new at(0,0,1.32),1),M(new at(11.27,.77,-5.43),new at(11.24,2.67,-4.58),new at(0,0,1.68),1),M(new at(24.05,.63,1.69),new at(24.09,2.74,2.16),new at(0,0,.94),1);for(let b=32.2;b<34.1;b+=.13){const S=new at(b,.68,-2.03);for(let A=0;A<13;A++)h(S,A*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let b=16.58;b<20.63;b+=.3){const S=new at(b,we(16.3)+.295,-1.13);for(let A=0;A<9;A++)h(S,A*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const b of[18.52,20.86]){const S=new at(b,.65,4.1);l(S,S.clone().addScaledVector(c,2.54),.048);for(let A=0;A<10;A++)v(S.clone().addScaledVector(c,.236*A),.36,A>7?.12:.23,13)}const p=new at(17.86,3.17,3.82);l(new at(18,.65,3.82),p,.103,.082);for(let b=0;b<14;b++){const S=b*2.4,A=Math.cos(S),E=Math.sin(S);let D=p;for(let P=1;P<=17;P++){const _=P/17,G=p.clone().add(new at(A*_*1.43,2.37*_-(1.1+b*.128)*_*_,E*_*1.43));l(D,G,.013*(1-_*.8));for(const j of[-1,1])h(G,S+j*1.24,.38*Math.sin(Math.PI*_)+.04,-.215*_,.032);D=G}}for(const b of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])v(new at(b,we(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const b of[5.81,7.19,18.76,20.64])for(let S=0;S<5;S++)v(new at(b,we(b)+.05,1.47+S*.125),.25+n()*.13,.092,7)}const z5=`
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
`,[S5,$a]=Js,P5=`
  vec2 offsetMP=wp.xz-vec2(${v0(Wn.ox)},${v0(Wn.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${v0(Wn.ax)},${v0(Wn.az)})),
               dot(offsetMP,vec2(${v0(Wn.cx)},${v0(Wn.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${v0($s.paving.along[0])} && mp.x<${v0(Js[0].a)} &&
       mp.y>=${v0($s.paving.across[0])} && mp.y<=${v0($s.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Js.map(({a:e,b:o,l:t,r:n,t:s,s:a})=>`
    if(mp.x>=${v0(e)} && mp.x<${v0(o)}) bounds=mix(vec2(${v0(t)},${v0(s)}),vec2(${v0(n)},${v0(a)}),(mp.x-${v0(e)})/${v0(o-e)});`).join("")}
    bool apron=mp.x>=${v0(X1.along[0])} && mp.x<${v0(X1.along[1])} && mp.y<${v0(X1.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${v0(bc.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${v0($a.a)} && mp.x<${v0($a.b)})
        right=mix(${v0(S5.s)},right,smoothstep(${v0($a.a)},${v0($a.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${v0(bc.columns)}*pitch/(right-bounds.x),mp.x-${v0(Js[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,I5=new Po(k0.ox,k0.oz,k0.ax,k0.az),_i=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Sr(e=new P0(1,1,1),o="stucco"){return _0({key:o,uniforms:{uTint:{value:e},uWalkF:{value:I5}},surface:_i+`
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
}`})}const Ai=`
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
`;function _5(){const{risers:e,stepAcross:o}=to.level;return _0({key:"painted",surface:_i+Ai+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${v0($0.ax)},${v0($0.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${v0($0.ox)},${v0($0.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${v0(po[0])} : (course < 1.5 ? ${v0(po[1])} : ${v0(po[2])});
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
  vec2 axis = vec2(${v0(k0.ax)},${v0(k0.az)});
  vec2 rel = wp.xz - vec2(${v0(k0.ox)},${v0(k0.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${v0(e[1]-e[0])};
  float rise = ${v0(M0/e.length)};
  float indexStep = floor((along - ${v0(e[0])}) / pitch + .5);
  float lip = along - (${v0(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${v0(e.length)}
      && across > ${v0(o[0])} && across < ${v0(o[1])}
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
}`})}const Gi=`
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
`;function A5(e){return _0({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:Mi()}},surface:Gi+ii+li+`
uniform vec4 uLaneA[${De.segments}]; uniform vec4 uLaneB[${De.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${De.rectangles}]; uniform vec4 uRectB[${De.rectangles}]; uniform vec4 uRectC[${De.rectangles}];
uniform vec4 uMatA[${De.mats}];
${yi}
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
  for (int i = 0; i < ${De.segments}; i++) {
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
  for (int i = 0; i < ${De.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${v0(k0.ox)},${v0(k0.oz)})) < 0.01;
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
    kind=eva.x<${v0(ie.ramp.end)} && eva.y>=${v0(ie.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${v0(ie.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${v0(Mo.miguelInset)};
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
    float pitch = upperEva ? ${v0(ie.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${v0(Mo.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${v0(Mo.aggregate)} : 0.115;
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
  for (int i = 0; i < ${De.mats}; i++) {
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
  ${z5}
  ${P5}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function G5(e="terracotta"){return _0({key:e,surface:Gi+`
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
}`})}function T5(){return _0({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function E5(){return _0({key:"roof",surface:`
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
}`})}function Ya(e=new P0(.28,.14,.07),o="timber"){return _0({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${v0(M0+en)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function Ic(e,o){return _0({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function D5(){return _0({key:"glass",physical:!0,surface:`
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
}`})}function j5(){const e=_0({key:"awning",surface:`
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
}`});return e.side=qo,e}function tc(e="leaves",o=.55){const t=_0({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=qo,t}function x1(e=new P0(.2,.15,.11),o="bark"){return _0({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function q5(){return _0({key:"pot",surface:`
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
}`})}function b1(e=null,o=new P0(.78,.78,.74),t="ceramic"){return _0({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function R5(){return _0({key:"coping",surface:`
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
}`})}function W5(){return _0({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function C5(){return _0({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function L5(){return _0({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function F5({centre:e,depths:o,steps:t}){return _0({key:"water",uniforms:{uBasin:{value:new Po(...e,...o)},uFlight:{value:t?new Po(...t.start,...t.forward):new Po},uBend:{value:new at(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function N5(){return _0({key:"pooltile",physical:!0,surface:`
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
}`})}function Pr(e=6){return _0({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function B5(){const e=_0({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=qo,e}function _s(e,o){return _0({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function V5(){return _0({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${v0(k0.ox)},${v0(k0.oz)});
  vec2 axis = vec2(${v0(k0.ax)},${v0(k0.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${v0(sa.find(e=>e.side>0).bays[1])}
                          : ${v0(sa.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${v0(C0+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${v0(M0+en+.019)}) < .002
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
}`})}function U5(){return _0({key:"soilmound",surface:`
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
}`})}function H5(e,o,t){const n=e.painted,s=e.ironBlack,a=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(s,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),aa(o(n),Array.from({length:25},(u,v)=>{const d=-5.22+v*.052,r=2.98-.4*(d+4.6)**2;return[[11.72,2.69,d],[11.72,r,d],[11.36,r,d],[11.36,2.69,d]]}));for(let u=0;u<12;u++){const v=-5.074+u*.079;t(a,11.51,11.55,v,v+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const u of[-5.66,-3.39]){t(n,11.65,11.78,u-.63,u+.63,4,5.92),t(a,11.63,11.66,u-.5,u+.5,4.1,5.72);for(let v=0;v<24;v++)t(a,11.592,11.633,u-.48,u+.48,4.11+v*.066,4.161+v*.066);t(n,11.55,11.79,u-.66,u+.66,5.73,5.85)}function c(u,v,d,r,m,f,x){const y=u-d/2,w=u+d/2,g=(M,p,b,S,A,E,D)=>t(M,p,b,v+(f>0?S:-A),v+(f>0?A:-S),r+E,r+D),z=x==="gate";z||g(e.glass,y,w,0,.035,0,m);for(const M of[y-.06,w])g(n,M,M+.06,-.012,z?.11:.122,-.04,m+.065);if(g(n,y-.09,w+.09,0,.11,m,m+.085),g(e.terracotta,y-.08,w+.08,0,.14,-.04,0),x==="grille"){for(let M=y;M<=w;M+=.106)g(s,M,M+.016,.118,.134,0,m);for(const M of[0,.19,m*.53,m-.18,m-.025])g(s,y,w,.104,.126,M,M+.024);for(const M of[y,w-.032])g(s,M,M+.032,.035,.14,0,m);g(a,u-.024,u+.024,.034,.06,0,m);return}const k=Math.ceil(d/.088);for(let M=0;M<k;M++){const p=y+M*d/k;g(M%5===1?e.timberBench:a,p,p+d/k-.003,.034,.063,.01,m)}for(const M of[y,u-.024,w-.048])g(a,M,M+.048,.06,.081,0,m);if(z){for(const M of[.01,m-.13])g(a,y,w,.064,.085,M,M+.112);g(e.brass,w-.14,w-.084,.064,.108,.89,1.04),g(e.steel,w-.22,w-.085,.106,.135,.96,.985)}else for(let M=.07;M<m-.06;M+=.06)g(a,y+.04,w-.04,.061,.09,M,M+.039)}c(12.43,-1.96,.89,.78,2.1,1,"gate"),c(6.5,3.58,.94,.77,1.92,-1,"gate"),c(19.7,4.54,1.54,.65,2,-1,"gate"),c(25.515,1.14,1,.57,2.1,-1,"gate"),c(29.245,1.92,1.05,.87,2.09,-1,"gate"),c(32.49,.61,.83,.57,2.1,-1,"gate");for(const[u,v,d]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])c(u,v,d,1.58,1.55,1,"grille");for(const[u,v,d]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])c(u,v,d,4.19,1.56,1,"shutter");for(const[u,v]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])c(u,v,1.38,4.05,1.63,-1,"shutter");for(const[u,v,d]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(n,u,v,d-.22,d+.108,6.18,6.36),t(n,u,v,d-.16,d+.045,6.36,6.47);t(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const u of[11.87,12.91])t(a,u,u+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const u of[29.55,31.97]){const v=u<31;t(n,v?u-.03:32,v?29.68:32.18,-1.9,-1.635,.32,1.15),t(n,v?u:32,v?29.68:u+.17,-1.86,-1.67,1.15,3.2),t(n,u-.03,u+.2,-1.9,-1.64,1.57,1.606)}aa(o(n),Array.from({length:43},(u,v)=>{const d=Math.cos(Math.PI*(1-v/42)),r=30.845+1.155*d,m=3.12-.63*(1-Math.sqrt(1-d*d));return[[r,m,-2.08],[r,3.15,-2.08],[r,3.15,-1.765],[r,m,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(n,27.19,28,.832,.875,.42,.998);for(const u of[27.19,27.94])t(n,u,u+.06,.875,1.035,.42,.998);for(const[u,v]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(n,u,v,.947,1.08,.41,.91),t(n,u,v,.932,1.08,.91,.938);t(n,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(s,31.95,32.02,-1.88,-1.21,2.95,3.006),t(s,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const u of[31.86,32.056])for(const v of[-1.44,-1.226])t(s,u,u+.02,v,v+.02,2.58,2.89);const i=Ic(new P0(.19,.082,.054),"eva-oxide");i.name="oxidised-iron";const l=k5();l.name="cast-lid";const h=o(l);for(let u=0;u<48;u++){let v=function(m,f){const x=29.99+Math.cos(m)*.192;return[x,we(x)+f,-.63+Math.sin(m)*.192]};const d=u*Math.PI/24,r=(u+1)*Math.PI/24;for(const m of[1,-1]){const f=m>0?.004:-.01,x=[0,m,0],y=h.vertex([29.99,we(29.99)+f,-.63],x,0,0),w=g=>h.vertex(v(g,f),x,.192*Math.cos(g),.192*Math.sin(g));h.tri(y,w(m>0?r:d),w(m>0?d:r))}h.quad(v(d,-.01),v(d,.004),v(r,.004),v(r,-.01))}for(const[u,v,d]of[[0,9.79,-1.06],[0,na,1.06],[An[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let r=u;r<v;r+=.54){const m=Math.min(v,r+.54);t(n,r,m,d-.06,d+.06,.21,we(r)+.114),t(n,r,m,d-.049,d+.049,we(r)+.112,we(r)+.124)}for(const u of[.45,26.08]){const v=we(u);for(let d=0;d<57;d++)t(i,u-.055,u+.055,-1+d*.035,-.982+d*.035,v-.004,v+.007);for(const d of[u-.066,u+.055])t(i,d,d+.011,-1,1,v-.008,v+.008)}for(const[u,v,d]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const r=we(u)+(u<4?.075:.007);t(i,u-d/2,u+d/2,v-d*.42,v+d*.42,r-.03,r),t(i,u-d*.46,u+d*.46,v-d*.38,v+d*.38,r,r+.004);for(let m=-5;m<=5;m++){const f=u+m*d*.075;t(i,f-.004,f+.004,v-d*.34,v+d*.34,r+.004,r+.006)}}for(const[u,v]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const d=we(u),r=u===1.8?2.83:.61;if(t(e.ironGreen,u-.065,u+.065,v-.065,v+.065,d,d+r),t(e.lanternPane,u-.11,u+.11,v-.11,v+.11,d+r-.16,d+r+.042),t(s,u-.133,u+.133,v-.133,v+.133,d+r+.04,d+r+.086),r>1){for(let m=0;m<9;m++){const f=.18-.017*m;t(s,u-f,u+f,v-f,v+f,d+r+.086+m*.02,d+r+.106+m*.02)}t(e.steel,u-.16,u+.16,v-.02,v+.086,d+2.28,d+2.39)}}}const Ti=()=>_0({key:"eva-pressed-clay",surface:H2+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${v0(ie.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${v0(ie.face.porch)};
  bool tread=face==${v0(ie.face.tread)};
  float approach=smoothstep(${v0(ie.blendStart)},${v0(ie.end)},uv.x);
  float pitch=(porch||tread)?${v0(ie.porch.pitch)}:${v0(ie.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${v0(ie.porch.halfJoint)}:mix(${v0(ie.clay.halfJoint)},${v0(ie.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${v0(ie.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Ei=()=>_0({key:"eva-lime",surface:`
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
}`}),Jc=()=>_0({key:"eva-earth",surface:`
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
}`});function O5(e,o=1,t=!0){const n=new oo;n.name="W2",n.position.set(He.ox,0,He.oz),n.rotation.y=Math.atan2(-He.az,He.ax);const s=Ti(),a=Ei(),c=Jc(),i=new Map;function l(p){return i.has(p)||i.set(p,new j0),i.get(p)}function h(p,b,S,A,E,D,P){l(p).box(b,D,A,S,P,E)}function u(p,b,S,A,E,D=0,P=!1){const _=[b,...ma.filter(j=>j>b&&j<S),S];function G(j,R){return[j,we(j)+D,R+(P?_o(j):0)]}for(let j=1;j<_.length;j++){const R=_[j-1],T=_[j];l(p).quadUV(G(R,A),G(R,E),G(T,E),G(T,A),[R,A],[R,E],[T,E],[T,A])}}let v=0;for(const p of ie.drains)u(s,v,p-ie.drainHalfWidth,-1,1),u(e.ironBlack,p-ie.drainHalfWidth,p+ie.drainHalfWidth,-1,1),v=p+ie.drainHalfWidth;u(s,v,Ce,-1,1,0,!0);const d=p=>{const[b,S]=S0(He,...rt(jo,ie.ramp.end,-p));return[b,.5,S]};l(s).quadUV([Ce,we(Ce),_o(Ce)-1],[Ce,we(Ce),_o(Ce)+1],d(1.05),d(-1.05),[Ce,-1],[Ce,1],[Ce+ie.gate-ie.ramp.end,1.05],[Ce+ie.gate-ie.ramp.end,-1.05]),u(e.lawn,0,9.9,-6,-1,.07);for(const[p,b,S]of[[0,na,3.6],[An[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])u(c,p,b,1,S,.06);for(const[p,b,S]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){u(s,p,b,1,S);for(const A of[p-.11,b])h(a,A,A+.11,1.1,S,.25,we(A)+.115)}u(s,20.78,23.61,-1.5,-1),u(s,11.45,16.3,-1.82,-1),u(s,9.9,11.45,-5.15,-1),h(a,9.79,9.9,-6,-1,.26,we(9.9)+.12),u(c,9.9,11.45,-6,-5.15,.06),h(a,9.9,11.45,-5.25,-5.15,.26,.918),u(s,24.24,29.5,1,1.24),h(a,24.32,28.55,1.21,3.24,.3,.67);function r(p,b,S,A,E=2){h(a,p,b,S,A,0,we((p+b)/2)+E)}r(2.9,3.12,3.6,10.1);for(const p of[6.5,10.84,15.19])r(p,p+.19,3.71,10.4,1.86);r(2.9,6.025,3.49,3.71),r(6.975,15.19,3.49,3.71),r(15.19,15.41,3.6,4.72),r(15.19,18.9,4.51,4.73),r(20.5,24.25,4.51,4.73),h(e.timber,6.025,6.975,3.58,3.67,.73,2.69),h(e.timber,18.9,20.5,4.54,4.65,.6,2.68),r(11.66,11.86,-6.35,-1.801,5.7),r(11.45,11.69,-6.2,-5.075),r(11.45,11.69,-4.125,-1.78),h(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),r(11.69,11.92,-3.52,-1.8,5.68),r(12.94,16.3,-3.52,-1.8,5.68),h(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),h(a,11.92,12.94,-3.52,-1.8,2.91,6.45),h(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),r(16.3,20.78,-3.51,-1.5,5.65),r(23.61,29.54,-3.51,-1.49,5.72),h(a,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[p,b]of[[16.3,20.78],[23.61,29.54]]){h(e.painted,p,b,-1.5,-1,0,we(p)+.29);const A=we(p)+.29;h(c,p+.066,b-.066,-1.5+.01,-1.078,A,A+.022),h(a,p,b,-1.078,-.992,A,A+.067);for(const E of[p,b-.066])h(a,E,E+.066,-1.5,-1.078,A,A+.067)}r(29.54,29.68,-3.51,-1.8,5.77),r(32,34.2,-3.51,-2.27,5.77),h(a,29.68,32,-3.51,-1.8,3.13,6.31);function m(p,b,S,A,E,D,P=ie.face.tread){const _=l(e.terracotta),G=[[p,D,S],[p,D,A],[b,D,A],[b,D,S]],j=G.map(([T,,q])=>[T,E,q]);_.quad(j[3],j[2],j[1],j[0]);for(let T=0;T<4;T++){const q=(T+1)%4;_.quad(j[T],j[q],G[q],G[T])}const R=l(s);R.seed=P,R.quadUV([p,D,S],[p,D,A],[b,D,A],[b,D,S],[p,S],[p,A],[b,A],[b,S]),R.seed=ie.face.lane}m(29.68,32,-3.51,-1.8,.3,.82,ie.face.porch),h(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),h(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),m(29.68,30.82,-1.57,-1.235,.68,.696),m(29.68,30.82,-1.8,-1.56,.804,.82);const f=(p,b)=>[p,we(p)+b,_o(p)-1],x=(p,b)=>[[30.82,b,-1.8],f(30.82,p),f(32,p),[32,b,-1.8]];lo(l(e.painted),x(0,.805),0,.32);const y=M5();y.name="porch-mat",lo(l(y),x(.015,.82),.015);for(const[p,b,S]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const A=(D,P)=>[D,we(D),P],E=D=>_o(D)-1;l(s).quadUV(A(p,S),A(p,E(p)),A(b,E(b)),A(b,S),[p,S-_o(p)],[p,-1],[b,-1],[b,S-_o(b)])}function w(p,b,S,A,E,D){const P=(_,G)=>[_,we(_)+E,G];lo(l(D),[P(p,A),P(p,_o(p)-1-S),P(b,_o(b)-1-S),P(b,A)],0,.25)}const g=34.18,z=(p,b)=>[p,we(p)+.19,b];w(32.08,g-.08,0,-2.27,.17,a),lo(l(c),[z(32.08,-2.27),z(32.08,_o(32.08)-1.081),z(g-.08,_o(g-.08)-1.081),z(g-.08,-2.27)],.02);for(const p of[32,g-.08])w(p,p+.08,0,-2.27,.24,a);const k=(p,b)=>[p,we(p)+.24,_o(p)-1-b];lo(l(a),[k(32.08,.081),k(32.08,0),k(g-.08,0),k(g-.08,.081)],.07),w(g,Ce,0,-1.96,.17,a),r(34.18,Ce,-2.32,-1.91,2.27);const M=Ce-32.94;l(a).obox(32.94+M/2,.85,.985,-.1724,M*1.024,1,0,2.78),u(s,29.5,Ce,1,1.5,0,!0),r(24.24,25.01,1.04,1.23,2.08),r(26.02,28.65,1.04,1.23,2.08),r(24.24,24.44,1.23,3.43,2.08),r(24.24,28.65,3.14,3.43,5.68),h(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),aa(l(e.painted),Array.from({length:31},(p,b)=>{const S=24.82+b*.047,A=2.91-.31*(S-25.5)**2;return[[S,2.66,.98],[S,A,.98],[S,A,1.32],[S,2.66,1.32]]}));for(const p of[24.9,26.02])h(a,p,p+.11,.986,1.31,.32,2.69);for(const[p,b]of[[24.24,24.9],[26.13,28.42]])h(a,p,b,1.006,1.262,2.61,2.716);h(a,24.207,24.47,1.262,3.19,2.61,2.716),r(29.84,32.04,.99,3.43,5.68),h(a,28.65,29.84,1.04,3.42,3.01,6.26),h(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),h(e.painted,28.65,29.84,.93,1.96,.45,.71),h(e.painted,28.65,29.84,1.22,1.96,.71,.87),h(a,28.42,28.65,1.04,3.43,.42,6.26),h(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),h(a,32.04,32.94,.46,3.42,2.7,6.26),h(e.terracotta,32.04,32.94,.43,.66,.4,.57),h(a,31.91,32.04,.46,1.02,.31,6.26),h(a,32.94,33.05,.44,1.03,.31,6.26),m(28.65,29.84,.918,1.23,.71,.725),m(28.65,29.84,1.216,1.96,.87,.885),H5(e,l,h),t&&Ii(l,e,o);for(const[p,b]of i){const S=new B0(b.build(),p);S.name=p===s?"W2-clay":p===a?"W2-lime":p===c?"W2-earth":"W2-"+(Object.keys(e).find(A=>e[A]===p)??(p.name||"leaves")),S.castShadow=S.receiveShadow=!0,n.add(S)}return n}function $5(e,o){const t=new oo;t.name="W2-planting",t.position.set(He.ox,0,He.oz),t.rotation.y=Math.atan2(-He.az,He.ax);const n=new Map;Ii(c=>(n.has(c)||n.set(c,new j0),n.get(c)),e,o);const s=new Set(Object.values(e)),a=Array.from(n,([c,i])=>{const l=new B0(i.build(),c);return l.name="W2-"+(Object.keys(e).find(h=>e[h]===c)??"leaves"),l.castShadow=l.receiveShadow=!0,t.add(l),l});return n.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const c of a)c.geometry.dispose(),s.has(c.material)||c.material.dispose()},t}function ec(e,o,t,n,s,a=s*.86){const[c,i]=rt(o,t,n);return{id:e,x:c,z:i,angle:Math.atan2(o.az,o.ax),along:s,across:a}}const{along:Xa,across:Za}=to.pebbleMat,Di={id:"B0",lanes:Fo,rectangles:uo,mats:[ec("walkway",k0,(Xa[0]+Xa[1])/2,(Za[0]+Za[1])/2,(Xa[1]-Xa[0])/2,(Za[1]-Za[0])/2),ec("inner",Ge,4.85,0,.76),ec("miguel",Le,4.9,0,.8)]};function oc(e){return{value:new Po(e.ox,e.oz,e.ax,e.az)}}function Y5(e){const o=Vl(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:oc(jo),uSouth:oc(Be),uGateway:oc(Ve),uDeck:{value:new Po(Z0.x0,Z0.x1,Z0.z0,Z0.z1)}}}function rs(e,o){const t=e.map(s=>s[0]),n=e.map(s=>s[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function ji(e){return rs(e.flatMap(({x0:o,x1:t,z0:n,z1:s})=>[[o,n],[t,s]]),0)}const jn={cervantes:Hc(0),west:ae(2,0),eva:pn(0),east:pn(Ce),south:Sn(0,0),alberto:ae(Vs,0)},us=[{id:"B0",bounds:va,joins:["cervantes","east","south","alberto"],surface:Di},{id:"E1",bounds:rs([jn.alberto,ae(Ks,0)],6),joins:["alberto"]},{id:"W1",bounds:rs([jn.west,jn.cervantes,ae(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:rs([fs(-2,-2),fs(-2,10.5),fs(53,-2),fs(53,10.5),jn.west,jn.eva],3),joins:["west","eva"]},{id:"W2",bounds:rs([jn.eva,jn.east],4),joins:["eva","east"]},{id:"MP2",bounds:rs(Js.flatMap(({a:e,b:o,l:t,r:n,t:s,s:a})=>[Sn(e,t),Sn(e,s),Sn(o,n),Sn(o,a)]),4),joins:["south"]}],wa=ji(us.map(e=>e.bounds)),X5={x0:-245,x1:-75,z0:-35,z1:135},qi=ji([X5,bl,rs([[wa.x0,wa.z0],[wa.x1,wa.z1]],12)]),Z5=us.flatMap(e=>e.surface?[e.surface]:[]);function K5(e,o,t){const n=[{id:"W1",build:()=>c5(o,t)},{id:"W2",build:()=>$5(o,t)}],s=new Set(us.map(c=>c.id));if(s.size!==us.length)throw Error("Duplicate section ID");for(const[c,[i,l]]of Object.entries(jn)){const h=us.filter(u=>u.joins.includes(c));if(h.length!==2||h.some(({bounds:u})=>i<u.x0||i>u.x1||l<u.z0||l>u.z1))throw Error("Unpaired or uncovered join "+c)}const a=n.map(({id:c,build:i})=>{if(!s.delete(c))throw Error("Unknown or duplicate garden "+c);const l=us.find(d=>d.id===c).bounds;let h;function u(){h==null||h.userData.dispose(),h=void 0}function v(d,r,m){const f=Math.hypot(Math.max(0,l.x0-d,d-l.x1),Math.max(0,l.z0-r,r-l.z1));if(!h&&f<=26)h=i(),e.add(h),h.updateWorldMatrix(!0,!0);else if(h&&f>(m?26:32))u();else return!1;return!0}return{update:v,release:u}});return{update(c,i,l=!1){let h=!1;for(const u of a)u.update(c,i,l)&&(h=!0);return h},dispose(){for(const c of a)c.release()}}}function J5(){const e=nr.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
	}`,t)+3;nr.shadowmap_pars_fragment=e.slice(0,t)+o+e.slice(t+16,n)+`
#endif
`+e.slice(n)}function Q5(e,o,t,n){const s=n??wa,a=n??qi,c=new at((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(c),e.target.updateMatrixWorld();const i=c.clone().addScaledVector(o,200);e.position.copy(i),e.updateMatrixWorld();const l=e.shadow.camera;l.position.copy(i),l.lookAt(c),l.updateMatrixWorld(!0);const h=l.matrixWorldInverse.copy(l.matrixWorld).invert(),u=n?[n]:us.map(S=>S.bounds);let v=1/0,d=-1/0,r=1/0,m=-1/0;const f=new at;for(const S of u)for(const A of[S.x0-3,S.x1+3])for(const E of[S.z0-3,S.z1+3])for(const D of[n?-4:-.5,8])f.set(A,D,E).applyMatrix4(h),v=Math.min(v,f.x),d=Math.max(d,f.x),r=Math.min(r,f.y),m=Math.max(m,f.y);let x=1/0,y=-1/0;for(const S of[a.x0,a.x1])for(const A of[a.z0,a.z1])for(const E of[n?-4:-1,14])f.set(S,E,A).applyMatrix4(h),x=Math.min(x,-f.z),y=Math.max(y,-f.z);l.left=v,l.right=d,l.bottom=r,l.top=m,l.near=Math.max(.5,x-5),l.far=y+5,l.updateProjectionMatrix();const w=d-v,g=m-r,z=t/Math.max(w,g),k=Math.min(t,Math.max(256,Math.ceil(w*z/64)*64)),M=Math.min(t,Math.max(256,Math.ceil(g*z/64)*64));e.shadow.mapSize.set(k,M),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const p=l.far-l.near,b=Math.max(w,g)/t;return e.shadow.bias=-.05/p,e.shadow.normalBias=b*2.6,e.shadow.radius=1,U0.uPcss.value.set(p,b,2*Math.tan(.265*Math.PI/180),14),{range:p,texelM:b}}const Ir="villacana-pilot-settings-v2";class _r{constructor(o={}){l0(this,"value");l0(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(Ir)??"{}")}catch{}this.value={...gr,...t,...o},this.value.quality in Nn||(this.value.quality=gr.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(Ir,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function t3(){const{scene:e}=await new s2().loadAsync(F2("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(Vn.x,Vn.soil-.012,Vn.z),e.rotation.y=Vn.turn*Math.PI/180,e.traverse(o=>{var s;if(!(o instanceof B0))return;const t=o.material,n=t.name==="banana-leaf";o.material=_0({key:t.name,params:{side:qo,map:t.map,alphaTest:t.alphaTest},translucency:n,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(s=t.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=t.emissiveMap)==null?void 0:a.dispose()}),t.dispose()}),e}const xa=29.04,ws=J0(eo.lane.to,[eo.lane.to[0]-eo.lane.from[0],eo.lane.to[1]-eo.lane.from[1]]),Ri=.0101,Jo=.742,e3=(e,o)=>rt(ws,-e+Ri*o,o);function o3(e,o){if(Math.abs(e-ws.ox)>2.1||Math.abs(o-ws.oz)>2.1)return!1;const[t,n]=S0(ws,e,o),s=-t+Ri*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function n3(e){const o=(t,n,s,a)=>{const c=a.map(([i,l])=>e3(i,n*l));n<0&&c.reverse(),t.horizontal(c,s);for(let i=0;i<c.length;i++){const[l,h]=c[i],[u,v]=c[(i+1)%c.length];t.quad([l,-.012,h],[u,-.012,v],[u,s,v],[l,s,h])}};for(const t of[1,-1]){const n=t>0,s=n?5.91:1.67,a=n?7.34:1.81,c=Jo,i=.886,l=i-.006;o(e.painted,t,n?.5:.208,[[c,c],[s,c],[s,i],[i,i],[i,a],[c,a]]),n?o(e.coir,t,.385,[[l,l],[s,l],[s,2.09],[1.93,2.09],[1.93,a],[l,a]]):o(e.coir,t,.138,[[l,l],[s,l],[s,a],[l,a]])}}function s3(e){const[,o,t]=Fo.find(i=>i.id==="cervantes").pts,n=J0(o,[t[0]-o[0],t[1]-o[1]]),s=(i,l,h,u,v,d,r)=>{const[m,f,x,y]=ye(n,l,h,-v,-u),w=([g,z],k)=>[g,k,z];i.quad(w(y,d),w(x,d),w(x,r),w(y,r)),i.quad(w(f,d),w(m,d),w(m,r),w(f,r)),i.horizontal([m,f,x,y],r)};s(e.stucco,.9,6,1.9,2.16,-.02,1.85),s(e.painted,.91,5.99,1.87,2.19,1.85,1.91),Co(e.painted,n,1.85,.91,5.99,-1.9,-1.87),Co(e.painted,n,1.85,.91,5.99,-2.19,-2.16),s(e.painted,.9,6,1.93,2.13,1.91,1.97),s(e.painted,1.8,5.1,.75,.87,0,.2);const[a,c]=rt(n,3.45,-1.385);e.coir.obox(a,c,n.ax,n.az,4.55,1.045,-.01,.138)}function a3(e){const o=new j0,t=(a,c,i,l,h,u)=>{const[v,d]=rt(ws,-(a+c)/2,(i+l)/2);o.obox(v,d,ws.ax,ws.az,c-a,l-i,h,u)};o.seed=-1,t(.768,1.205,-Jo,Jo,-.006,.0015),o.seed=0,t(.9,1.06,-Jo,Jo,.0015,.003),o.seed=1,t(.9,.914,-Jo,Jo,.003,.006),t(1.046,1.06,-Jo,Jo,.003,.006);for(let a=0;a<=49;a++){const c=(a-24.5)*.03;t(.914,1.046,Math.max(-Jo,c-.008),Math.min(Jo,c+.008),.003,.006)}const n=_0({key:"elena-corner-drain",surface:`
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
}`}),s=new B0(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,e.add(s)}function Co(e,o,t,n,s,a,c){e.horizontal(ye(o,n,s,a,c),t,!1)}function c3(e){const{from:o,to:t}=eo.lane,n=J0(o,[t[0]-o[0],t[1]-o[1]]),s=(M,p,b,S,A,E,D)=>{const[P,_]=rt(n,(p+b)/2,(S+A)/2);M.obox(P,_,n.ax,n.az,b-p,A-S,E,D)},a=(M,p,b,[S,A,E,D],[P,_,G,j])=>{s(M,S,A,E,D,p,b),S<P&&Co(M,n,p,S,P,E,D),_<A&&Co(M,n,p,_,A,E,D),E<G&&Co(M,n,p,P,_,E,G),j<D&&Co(M,n,p,P,_,j,D)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),a(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:c,height:i,width:l}=eo.gardenWindow,h=-1.5-l/2,u=-1.5+l/2,v=c+i;s(e.timberDark,19.675,19.715,h,u,c,v);for(let M=0;M<24;M++){const p=c+M*i/24;s(e.timberDark,19.713,19.73,h+.025,u-.025,p,p+i/24-.007),M>0&&Co(e.timberDark,n,p,19.715,19.73,h+.025,u-.025)}s(e.painted,19.66,19.84,h-.045,u+.045,c-.075,c-.021),Co(e.painted,n,c-.075,19.68,19.84,h-.045,u+.045),a(e.terra,c-.021,c+.005,[19.66,19.855,h-.053,u+.053],[19.66,19.84,h-.045,u+.045]);for(let M=0;M<=6;M++){const p=h+.02+M*(l-.04)/6;s(e.ironG,19.782,19.802,p-.009,p+.009,c,v)}for(const M of[c+.05,v-.055]){s(e.ironG,19.798,19.822,h,u,M,M+.023);for(const p of[h+.02,u-.02])s(e.ironG,19.672,19.8,p-.012,p+.012,M,M+.023)}const d=rt(n,18.55,1.16),r=rt(n,19.55,.819),m=r[0]-d[0],f=r[1]-d[1],x=Math.hypot(m,f);e.painted.obox((d[0]+r[0])/2,(d[1]+r[1])/2,m/x,f/x,x,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),Co(e.painted,n,1.679,19.95,20.431,1.043,1.43),s(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const y=(M,p,b,S,A)=>s(M,19.78-p,19.78+p,.954-S,.954+S,b,A);y(e.ironB,.081,2.04,.081,2.066),y(e.ironB,.129,2.292,.129,2.316),y(e.ironB,.032,2.36,.032,2.431);const w=(M,p,b,S,A,E)=>{const D=(P,_,G,j=0)=>{const R=P%4<2?1:-1,T=(P+1)%4<2?1:-1,[q,C]=rt(n,19.78+R*_-T*j,.954+T*_+R*j);return[q,G,C]};for(let P=0;P<4;P++)if(M.quad(D(P,b,p),D(P+1,b,p),D(P+1,A,S),D(P,A,S)),E)for(const _ of[P,P+1]){const G=_===P?E:-E,j=D(_,b+.002,p),R=D(_,b+.002,p,G),T=D(_,A+.002,S,G),q=D(_,A+.002,S);G>0?e.ironB.quad(j,R,T,q):e.ironB.quad(R,j,q,T)}};w(e.ceramic,2.065,.072,2.294,.112,.012),w(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((d[0]+r[0])/2+.15*n.cx,(d[1]+r[1])/2+.15*n.cz,m/x,f/x,x,.18,0,.174),s(e.coir,19.51,19.994,.864,1.34,0,.175),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),a(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const g=xa,z=(M,p,b,S,A,E,D)=>s(M,g+p,g+b,S,A,E,D);z(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),z(e.painted,-.565,.565,1.925,2.04,.34,1.82),z(e.painted,-.63,.63,1.57,2.02,.055,.37),Co(e.painted,n,.055,g-.63,g+.63,1.57,2.02),a(e.terra,.37,.405,[g-.657,g+.657,1.546,2.02],[g-.63,g+.63,1.57,2.02]),z(e.terra,-.475,.475,1.805,1.95,1.365,1.404),Co(e.terra,n,1.365,g-.475,g+.475,1.805,1.925),Co(e.stucco,n,1.81,g-.565,g+.565,2.04,2.415),a(e.painted,2.485,2.585,[g-.6,g+.6,1.79,2.41],[g-.565,g+.565,1.925,2.41]);for(const M of[.46,1.14,1.98,2.39]){z(e.ironG,-.557,.557,1.606,1.629,M,M+.018);for(const p of[-.548,.548])z(e.ironG,p-.01,p+.01,1.615,1.932,M,M+.018)}const k=(M,p,b)=>{const[S,A]=rt(n,g+M,p);return[S,b,A]};for(let M=0;M<11;M++){const p=(M-5)*.109,b=M%2===1,S=(E,D)=>{const P=b?20:1,_=(G,j)=>{const R=Math.PI*(4*G/P+j/2+.25);return k(p+.013*Math.cos(R),1.608+.013*Math.sin(R),E+(D-E)*G/P)};for(let G=0;G<P;G++)for(let j=0;j<4;j++)e.ironG.quad(_(G,j),_(G+1,j),_(G+1,j+1),_(G,j+1))};if(!b){S(.4,2.409);continue}S(.4,1.526),S(1.654,2.409);const A=(E,D,P)=>{const _=Math.PI*E/8;return k(p+(.045+D)*Math.cos(_),P,1.59+(.069+D)*Math.sin(_))};for(let E=0;E<16;E++){for(const D of[1.598,1.618]){const P=D===1.618?E:E+1,_=2*E+1-P;e.ironG.quad(A(P,.008,D),A(_,.008,D),A(_,-.008,D),A(P,-.008,D))}for(const D of[-.008,.008]){const P=D<0?E:E+1,_=2*E+1-P;e.ironG.quad(A(P,D,1.618),A(_,D,1.618),A(_,D,1.598),A(P,D,1.598))}}}n3(e),s3(e),s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function r3(e,o){const t=new j0,n=(c,i,l,h,u,v)=>{const[d,r]=rt(o,xa+c,(l+h)/2);t.obox(d,r,o.ax,o.az,i,h-l,u,v)};t.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const c of[-.22,.22]){t.seed=0;for(const i of[c-.194,c+.194])n(i,.044,1.853,1.904,1.403,2.43);for(const i of[1.403,1.889,2.377]){n(c,.35,1.852,1.905,i,i+.052);const l=xa+c;i>1.404&&Co(t,o,i,l-.172,l+.172,1.852,1.896)}for(let i=0;i<22;i++){t.seed=1+i+(c>0?22:0);const l=1.456+.039*i+(i>=11?.052:0),h=(v,d,r)=>{const[m,f]=rt(o,xa+c+v*.174,1.852+d);return[m,l+r,f]},u=(v,d,r,m)=>t.quad(h(1,v,d),h(-1,v,d),h(-1,r,m),h(1,r,m));u(0,0,0,.007),u(0,.007,.003,.0115),u(.003,.0115,.048,.034),u(.048,.024,0,0)}}const s=_0({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${xa};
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
}`}),a=new B0(t.build(),s);a.name="elena-grille-shutter",a.castShadow=a.receiveShadow=!0,e.add(a)}function i3(e,o){const{from:t,to:n}=eo.lane,s=J0(t,[n[0]-t[0],n[1]-t[1]]);r3(e,s),a3(e);const a=(z,k,M)=>{const[p,b]=rt(s,z,k);return new at(p,M,b)},c=g0(2461),i=new j0,l=[],h=[],u=new at(0,1,0),v=(z,k,M,p)=>{const b=k.clone().sub(z).normalize(),S=new at(-s.cx,0,-s.cz).cross(b).normalize(),A=b.clone().cross(S),E=(_,G,j)=>{const R=j*Math.PI/3;return _.clone().addScaledVector(S,G*Math.cos(R)).addScaledVector(A,G*Math.sin(R)).toArray()},D=z.clone().addScaledVector(b,-M*.55),P=k.clone().addScaledVector(b,p*.55);for(let _=0;_<6;_++)i.quad(E(D,M,_),E(D,M,_+1),E(P,p,_+1),E(P,p,_))},d=(z,k)=>{v(z,k,.007,.002);for(let M=0;M<9;M++){const p=z.clone().lerp(k,.2+.1*M),b=M*2.4+c()*.5,S=new at(Math.cos(b),c()-.53,Math.sin(b)).normalize(),A=new On().setFromUnitVectors(u,S);A.multiply(new On().setFromAxisAngle(u,c()*Math.PI));const E=.061+.047*c();l.push(new Ye().compose(p,A,new at(E,E,E))),h.push(new P0(.066,.147,.031).multiplyScalar(.58+c()*.83))}},r=(z,k,M)=>{const p=new ea(z),b=6*(z.length-1),S=p.getPoints(b),A=new at(-s.cx,0,-s.cz),E=S.map((D,P)=>{const _=p.getTangent(P/b),G=A.clone().cross(_).normalize(),j=_.clone().cross(G),R=ee.lerp(k,M,P/b)*(1+.06*Math.cos(1.2*P));return Array.from({length:10},(T,q)=>{const C=q*Math.PI/5+.016*P,W=R*(1+.09*Math.cos(3*C+.13*P));return D.clone().addScaledVector(G,W*Math.cos(C)).addScaledVector(j,W*Math.sin(C)).toArray()})});for(let D=1;D<E.length;D++){const P=E[D-1],_=E[D];for(let G=0;G<10;G++)i.quad(P[G],P[(G+1)%10],_[(G+1)%10],_[G])}return S},m=a(28.33,1.875,1.015),f=r([a(28.28,1.83,0),a(28.29,1.87,.48),a(28.31,1.89,.82),m,a(28.43,1.84,1.19),a(28.47,1.79,1.36),a(28.46,1.81,1.58),a(28.41,1.84,1.74),a(28.34,1.87,1.88)],.064,.026),x=[r([m,a(28.27,1.89,1.14),a(28.2,1.87,1.23),a(28.03,1.85,1.26),a(27.79,1.82,1.39)],.044,.019),r([f[24],a(28.49,1.77,1.24),a(28.53,1.73,1.37)],.022,.006),r([f[48],a(28.23,1.86,1.93),a(28.06,1.85,2.04),a(27.94,1.82,2.18),a(27.81,1.81,2.42)],.029,.012),r([f[43],a(28.43,1.78,1.96),a(28.39,1.76,2.11),a(28.32,1.79,2.32)],.019,.005),r([f[17],a(28.33,1.78,.99),a(28.24,1.77,1.15)],.015,.005)];for(const z of x)for(let k=0;k<7;k++){const M=z[Math.round((z.length-1)*(.13+.14*k))],p=new at((c()-.5)*.27,c()*.22-.075,(c()-.5)*.27);d(M,M.clone().add(p).addScaledVector(new at(s.cx,0,s.cz),-.105))}for(let z=0;z<13;z++){const k=18.65+.1*z,M=Math.max(1.04,1.32-.341*(k-18.55)),p=a(k,M,.15),b=a(k,M,.35+c()*.09);v(p,b,.016,.011);for(let S=0;S<11;S++){const A=S*2.4+c()*.3,E=a(k+.105*Math.cos(A),M+.15*Math.sin(A),.43+c()*.21);d(p.clone().lerp(b,.35+.065*S),E)}}const y=new Vo;y.setAttribute("position",new Me([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),y.setAttribute("uv",new Me([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),y.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),y.computeVertexNormals();const w=new Nc(y,o.leaves,l.length);l.forEach((z,k)=>{w.setMatrixAt(k,z),w.setColorAt(k,h[k])});const g=new B0(i.build(),o.bark);g.name="elena-grille-cane",w.name="elena-grille-leaves";for(const z of[g,w])z.castShadow=z.receiveShadow=!0,e.add(z)}const l3=new Set(_a.map(e=>e.id)),h3=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),b0=(e,o,t)=>[e,o,t],I0=(e,o,t)=>new at(e,o,t);function d3(){const e=_0({key:"x3-plaster-clean",surface:`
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
}`});return e.name="x3-plaster-clean",e}function Bo(e){const o=[];for(const t of e){const n=o[o.length-1];(!n||Math.hypot(t[0]-n[0],t[1]-n[1])>.02)&&o.push([t[0],t[1]])}for(;o.length>1;){const t=o[0],n=o[o.length-1];if(Math.hypot(t[0]-n[0],t[1]-n[1])<=.02)o.pop();else break}return o}function Zo(e,o){return mo(e)>0===o?e:[...e].reverse()}function f3(e){if(e.length<3||e.length>10)return!1;let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length],a=e[(t+2)%e.length],c=(s[0]-n[0])*(a[1]-s[1])-(s[1]-n[1])*(a[0]-s[0]);if(Math.abs(c)<1e-4)continue;const i=c>0?1:-1;if(o===0)o=i;else if(o!==i)return!1}return o!==0}function on(e){let o=1/0;for(const[t,n]of e)o=Math.min(o,ht(t,n));return Number.isFinite(o)?o:-1}function gt(e,o,t,n,s,a,c,i,l,h=i){if(a<=1e-4||c<=1e-4||l<=i)return;const u=-s,v=n,d=a*.5,r=c*.5,m=(k,M)=>[o+n*k+u*M,t+s*k+v*M],f=m(-d,-r),x=m(d,-r),y=m(d,r),w=m(-d,r),g=i-h,z=(k,M)=>e.quad(b0(k[0],i,k[1]),b0(M[0],i,M[1]),b0(M[0],l,M[1]),b0(k[0],l,k[1]),0,g);z(x,f),z(y,x),z(w,y),z(f,w),e.quad(b0(f[0],l,f[1]),b0(w[0],l,w[1]),b0(y[0],l,y[1]),b0(x[0],l,x[1])),e.quad(b0(x[0],i,x[1]),b0(y[0],i,y[1]),b0(w[0],i,w[1]),b0(f[0],i,f[1]))}function re(e,o,t,n,s,a,c=s,i=a,l=Math.min(s,c),h=e,u=e){const v=t[0]-o[0],d=t[1]-o[1],r=Math.hypot(v,d);if(r<.01||a<=s||i<=c)return;const m=v/r,x=-(d/r)*n*.5,y=m*n*.5,w=[o[0]-x,o[1]-y],g=[o[0]+x,o[1]+y],z=[t[0]-x,t[1]-y],k=[t[0]+x,t[1]+y],M=s-l,p=c-l;h.quadUV(b0(z[0],c,z[1]),b0(w[0],s,w[1]),b0(w[0],a,w[1]),b0(z[0],i,z[1]),[0,p],[r,M],[r,a-l],[0,i-l]),u.quadUV(b0(g[0],s,g[1]),b0(k[0],c,k[1]),b0(k[0],i,k[1]),b0(g[0],a,g[1]),[0,M],[r,p],[r,i-l],[0,a-l]),e.quadUV(b0(w[0],s,w[1]),b0(g[0],s,g[1]),b0(g[0],a,g[1]),b0(w[0],a,w[1]),[0,M],[n,M],[n,a-l],[0,a-l]),e.quadUV(b0(k[0],c,k[1]),b0(z[0],c,z[1]),b0(z[0],i,z[1]),b0(k[0],i,k[1]),[0,p],[n,p],[n,i-l],[0,i-l]),e.quad(b0(w[0],a,w[1]),b0(g[0],a,g[1]),b0(k[0],i,k[1]),b0(z[0],i,z[1])),e.quad(b0(z[0],c,z[1]),b0(k[0],c,k[1]),b0(g[0],s,g[1]),b0(w[0],s,w[1]))}function ze(e,o,t,n,s,a=s,c=.08){const i=t[0]-o[0],l=t[1]-o[1],h=Math.hypot(i,l);if(h<.01)return;const u=i/h,v=l/h,d=-v,r=u,m=.02,f=[o[0]-u*m,o[1]-v*m],x=[t[0]+u*m,t[1]+v*m],y=n*.5,w=n*.34,g=c*.42;aa(e,[[b0(f[0]-d*y,s,f[1]-r*y),b0(f[0]-d*y,s+g,f[1]-r*y),b0(f[0]+d*y,s+g,f[1]+r*y),b0(f[0]+d*y,s,f[1]+r*y)],[b0(x[0]-d*y,a,x[1]-r*y),b0(x[0]-d*y,a+g,x[1]-r*y),b0(x[0]+d*y,a+g,x[1]+r*y),b0(x[0]+d*y,a,x[1]+r*y)]]),aa(e,[[b0(f[0]-d*y,s+g,f[1]-r*y),b0(f[0]-d*w,s+c,f[1]-r*w),b0(f[0]+d*w,s+c,f[1]+r*w),b0(f[0]+d*y,s+g,f[1]+r*y)],[b0(x[0]-d*y,a+g,x[1]-r*y),b0(x[0]-d*w,a+c,x[1]-r*w),b0(x[0]+d*w,a+c,x[1]+r*w),b0(x[0]+d*y,a+g,x[1]+r*y)]])}function vo(e,o,t,n,s,a=[],c=n){const i=Bo(t),l=mo(i);if(i.length<3||Math.abs(l)<.1||s<=n)return;const h=l>0?i:[...i].reverse(),u=a.map(Bo).filter(r=>r.length>=3&&Math.abs(mo(r))>.05).map(r=>mo(r)<0?r:[...r].reverse());o.horizontal(h,s,!0,void 0,u),e.horizontal(h,n,!1,void 0,u);const v=n-c,d=(r,m)=>{const x=mo(r)>0===m?r:[...r].reverse();for(let y=0;y<x.length;y++){const w=x[y],g=x[(y+1)%x.length];Math.hypot(g[0]-w[0],g[1]-w[1])<1e-4||e.quad(b0(g[0],n,g[1]),b0(w[0],n,w[1]),b0(w[0],s,w[1]),b0(g[0],s,g[1]),0,v)}};d(h,!0);for(const r of u)d(r,!1)}function u3(e,o,t,n,s=[]){const a=Bo(t);if(a.length<3||Math.abs(mo(a))<.25)return;const c=Zo(a,!0),i=s.map(Bo).filter(l=>l.length>=3&&Math.abs(mo(l))>.1).map(l=>Zo(l,!1));for(let l=0;l<c.length;l++){const h=c[l],u=c[(l+1)%c.length],v=u[0]-h[0],d=u[1]-h[1],r=Math.hypot(v,d);if(r<.1)continue;const m=d/r,f=-v/r,x=(h[0]+u[0])*.5+m*.06,y=(h[1]+u[1])*.5+f*.06;gt(o,x,y,v/r,d/r,r+.16,.24,n-.06,n+.14)}if(i.length===0&&f3(c)){const[l,h]=Ms(c),u=n+.12,v=n+.72,d=c.map(([m,f])=>[nt(m,l,.34),nt(f,h,.34)]),r=c.map(([m,f])=>{const x=m-l,y=f-h,w=Math.hypot(x,y)||1;return[m+x/w*.14,f+y/w*.14]});for(let m=0;m<c.length;m++){const f=(m+1)%c.length;e.quad(b0(r[f][0],u,r[f][1]),b0(r[m][0],u,r[m][1]),b0(d[m][0],v,d[m][1]),b0(d[f][0],v,d[f][1]))}e.horizontal(d,v,!0)}else vo(e,e,c,n+.02,n+.24,i)}function Ar(e,o,t,n,s,a,c,i,l,h,u,v=!0){const d=o(e.base.glass),r=o(e.base.timberDark),m=o(e.plaster);gt(d,t+c*.02,n+i*.02,s,a,h,.04,l+.04,l+u-.04),gt(r,t+c*.032,n+i*.032,s,a,h+.06,.05,l,l+.05),gt(r,t+c*.032,n+i*.032,s,a,h+.06,.05,l+u-.05,l+u);for(const f of[-.5,0,.5])gt(r,t+s*(f*h)+c*.035,n+a*(f*h)+i*.035,s,a,.045,.05,l+.04,l+u-.04);if(gt(m,t+c*.055,n+i*.055,s,a,h+.14,.11,l-.05,l+.01),v){const f=h*.44;for(const x of[-1,1]){const y=x*(h*.5+f*.5+.03);gt(r,t+s*y+c*.04,n+a*y+i*.04,s,a,f,.04,l+.02,l+u-.02)}}}function xs(e,o,t,n,s,a,c,i,l,h,u,v,d=.035){gt(t(e),n+i*(d*.5),s+l*(d*.5),a,c,u+.05,d,h-v*.5-.025,h+v*.5+.025),gt(t(o),n+i*(d+.012),s+l*(d+.012),a,c,u,.024,h-v*.5,h+v*.5)}function Oe(e,o,t,n,s,a,c=s,i=a){const l=t[0]-o[0],h=t[1]-o[1],u=Math.hypot(l,h);if(u<.16)return;const v=a-.08,d=i-.08;if(v<=s+.05||d<=c+.05)return;const r=Math.min(.06,u*.15),m=l/u,f=h/u,x=[o[0]+m*r,o[1]+f*r],y=[t[0]-m*r,t[1]-f*r],w=Math.max(.02,n-.22);re(e,x,y,w,s,v,c,d)}function Gr(e,o){const t=Bo(e),n=Math.abs(mo(t));if(t.length<3||n<1)return null;const s=Zo(t,!0),a=s.length,c=[];for(let l=0;l<a;l++){const h=s[(l-1+a)%a],u=s[l],v=s[(l+1)%a],d=u[0]-h[0],r=u[1]-h[1],m=Math.hypot(d,r),f=v[0]-u[0],x=v[1]-u[1],y=Math.hypot(f,x);if(m<1e-4||y<1e-4)return null;const w=-r/m,g=d/m,z=-x/y,k=f/y,M=w+z,p=g+k,b=Math.hypot(M,p);if(b<.001)c.push([u[0]+w*o,u[1]+g*o]);else{const S=M/b,A=p/b,E=S*w+A*g,D=Fe(o/Math.max(.35,E),o*.5,o*2.4);c.push([u[0]+S*D,u[1]+A*D])}}if(mo(c)<Math.max(.25,n*.2))return null;for(const l of c)if(!We(l[0],l[1],s))return null;return c}function bs(e,o,t,n,s=.14){const a=n-.08;if(a<=t+.1)return;const c=Gr(o,s)??Gr(o,s*.65);if(c){vo(e,e,c,t,a);return}const i=Zo(Bo(o),!0);for(let l=0;l<i.length;l++){const h=i[l],u=i[(l+1)%i.length],v=u[0]-h[0],d=u[1]-h[1],r=Math.hypot(v,d);if(r<.6)continue;const m=-d/r,f=v/r,x=v/r,y=d/r,w=[h[0]+x*.2+m*s,h[1]+y*.2+f*s],g=[u[0]-x*.2+m*s,u[1]-y*.2+f*s];We((w[0]+g[0])*.5,(w[1]+g[1])*.5,i)&&re(e,w,g,.04,t,a)}}function p3(e,o,t,n,s,a,c,i){const l=Math.hypot(n,s)||1,h=n/l,v=s/l,d=-h,r=c*.5,m=i*.5,f=b0(o-v*r,a-m,t-d*r),x=b0(o+v*r,a-m,t+d*r),y=b0(o+v*r,a+m,t+d*r),w=b0(o-v*r,a+m,t-d*r);e.quadUV(f,x,y,w,[0,0],[1,0],[1,1],[0,1])}function Xn(e,o,t,n,s,a,c,i,l,h,u=.024,v,d=.025){const r=Math.hypot(a,c)||1,m=a/r,f=c/r,x=f,y=-m;if(v){const w=Math.max(.014,u-.004);gt(o(v),n+m*(w*.5+.002),s+f*(w*.5+.002),x,y,l+d*2,w,i-h*.5-d,i+h*.5+d)}p3(o(e.sign(t)),n+m*u,s+f*u,m,f,i,l,h)}function m3(e,o,t,n,s,a,c){const i=Math.hypot(s,a)||1,l=s/i,h=a/i,u=-h,v=l,d=o(e.base.ironBlack),r=o(e.base.timberDark),m=1.65;for(const f of[-.72,.72]){const x=t+u*f,y=n+v*f;gt(d,x+l*.2,y+h*.2,u,v,.055,.06,c-.06,c+.44),gt(d,x-l*.22,y-h*.22,u,v,.055,.06,c-.06,c+.44),gt(d,x-l*.01,y-h*.01,u,v,.05,.48,c+.41,c+.46),gt(d,x+l*.02,y+h*.02,u,v,.045,.42,c+.61,c+.65),gt(d,x+l*.2,y+h*.2,u,v,.045,.045,c+.44,c+.63),jt(d,I0(x-l*.22,c+.42,y-h*.22),I0(x-l*.31,c+.86,y-h*.31),.022,.018,6)}gt(d,t,n,u,v,m-.16,.04,c+.38,c+.42);for(const f of[.18,.06,-.06,-.18])gt(r,t+l*f,n+h*f,u,v,m,.085,c+.44,c+.475);for(const[f,x]of[[-.24,.56],[-.27,.69],[-.3,.82]])gt(r,t+l*f,n+h*f,u,v,m,.045,c+x-.04,c+x+.04)}function Tr(e,o,t,n,s,a,c=1.36,i=1.02,l=1.32){const h=o(e.greyBin),u=o(e.base.ironBlack),v=o(e.base.steel),d=ht(t,n),r=-a,m=s,f=.1;for(const w of[-c*.38,c*.38])for(const g of[-i*.36,i*.36]){const z=t+s*w+r*g,k=n+a*w+m*g;gt(u,z,k,s,a,.18,.08,d-.01,d+f*2)}const x=d+f*1.8,y=d+l-.14;gt(h,t,n,s,a,c,i,x,y,d),gt(h,t,n,s,a,c+.08,i+.08,y-.08,y+.02,d);for(const w of[-c*.28,0,c*.28])gt(h,t+s*w,n+a*w,s,a,.06,i+.05,x+.08,y-.08,d);gt(u,t,n,s,a,c+.04,i+.04,y+.02,y+.12),gt(u,t,n,s,a,c-.08,i-.14,y+.12,d+l);for(const w of[-1,1])gt(v,t+s*(w*(c*.5+.05)),n+a*(w*(c*.5+.05)),s,a,.08,.08,y-.24,y-.16)}function v3(e,o,t,n,s,a,c,i,l,h,u){const v=o(e.plaster),d=o(e.base.glass),r=o(e.base.timberDark),m=o(e.base.ironGreen),f=h*.5,x=l+u-f,y=10;for(let g=0;g<y;g++){const z=-f+h*g/y,k=-f+h*(g+1)/y,M=(z+k)*.5,p=Math.sqrt(Math.max(0,f*f-M*M)),b=k-z+.004;gt(d,t+s*M+c*.02,n+a*M+i*.02,s,a,b,.04,l+.03,x+p);const S=f+.07,A=Math.sqrt(Math.max(0,S*S-M*M));gt(v,t+s*M+c*.04,n+a*M+i*.04,s,a,b+.01,.06,x+p,x+A)}gt(v,t+c*.06,n+i*.06,s,a,h+.2,.12,l-.07,l+.02);for(const g of[-1,1])gt(r,t+s*(g*(f+.02))+c*.03,n+a*(g*(f+.02))+i*.03,s,a,.05,.05,l,x);const w=.065;for(const g of[-.72,-.36,0,.36,.72]){const z=g*f,k=x+Math.sqrt(Math.max(0,f*f-z*z))-.02;jt(m,I0(t+s*z+c*w,l+.01,n+a*z+i*w),I0(t+s*z+c*w,k,n+a*z+i*w),.012,.012,6)}for(const g of[l+.35,x])jt(m,I0(t-s*f+c*w,g,n-a*f+i*w),I0(t+s*f+c*w,g,n+a*f+i*w),.012,.012,6)}function Ws(e,o,t,n,s,a,c,i,l,h,u,v=.22){const d=o(e.plaster),r=o(e.base.glass),m=o(e.base.ironBlack),f=o(e.base.timberDark),x=h*.5,y=Math.min(x,u*v),w=l+u-y,g=10;for(let z=0;z<g;z++){const k=-x+h*z/g,M=-x+h*(z+1)/g,p=(k+M)*.5,b=M-k+.004,S=p/x,A=w+y*Math.sqrt(Math.max(0,1-S*S));gt(m,t+s*p+c*.018,n+a*p+i*.018,s,a,b,.036,l+.02,A),gt(r,t+s*p+c*.032,n+a*p+i*.032,s,a,b,.022,l+.05,A-.03);const E=x+.08,D=p/E,P=w+(y+.08)*Math.sqrt(Math.max(0,1-D*D));gt(d,t+s*p+c*.048,n+a*p+i*.048,s,a,b+.012,.08,A,P)}for(const z of[-1,1])gt(d,t+s*(z*(x+.045))+c*.042,n+a*(z*(x+.045))+i*.042,s,a,.09,.075,l,w+.02),gt(f,t+s*(z*(x-.02))+c*.038,n+a*(z*(x-.02))+i*.038,s,a,.036,.035,l+.03,w);gt(f,t+c*.04,n+i*.04,s,a,.036,.035,l+.03,l+u-.04),gt(d,t+c*.06,n+i*.06,s,a,h+.2,.12,l-.055,l+.015),gt(m,t+c*.04,n+i*.04,s,a,h+.14,.04,l-.075,l-.055)}function g3(e,o){const t=Rc.planters.find(d=>d.id==="cervantes-east-north-thuja-planter");if(!t)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");const n=o(e.plaster),s=o(e.base.soil),[a,c]=t.s,i=t.wall*.5,l=t.o[0]-i,h=t.o[1]+i,u=(l+h)*.5,v=(d,r,m,f,x)=>{const y=ae(d[0],d[1]),w=ae(r[0],r[1]),g=ht(y[0],y[1]),z=ht(w[0],w[1]);re(m,y,w,f,g-.3,g+x,z-.3,z+x)};v([a,l],[c,l],n,t.wall,t.height),v([a,h],[c,h],n,t.wall,t.height),v([a+i,l-i],[a+i,h+i],n,t.wall,t.height),v([c-i,l-i],[c-i,h+i],n,t.wall,t.height),v([a+i,u],[c-i,u],s,Math.abs(l-h)-t.wall,t.height-.06)}function w3(e,o,t){const n=o(e.base.ironBlack),s=o(e.base.steel),[a,c]=go.wall.points,i=Do(go.wall.top),l=.26,h=Math.max(1,Math.round(fa/12)),u=(c[0]-a[0])/fa,v=(c[1]-a[1])/fa,d=Array.from({length:h+1},(k,M)=>{const p=M/h,b=nt(a[0],c[0],p),S=nt(a[1],c[1],p),A=l*.5;return{u:p*fa,g:ht(b,S),left:[b+v*A,S-u*A],right:[b-v*A,S+u*A]}}),r=(k,M,p,b,S,A)=>t.quadUV(b0(k[0],M-.3,k[1]),b0(b[0],S-.3,b[1]),b0(b[0],i,b[1]),b0(k[0],i,k[1]),[p,-.3],[A,-.3],[A,i-S],[p,i-M]);for(let k=0;k<h;k++){const M=d[k],p=d[k+1];r(p.left,p.g,p.u,M.left,M.g,M.u),r(M.right,M.g,M.u,p.right,p.g,p.u)}const m=d[0],f=d[h];r(m.left,m.g,0,m.right,m.g,l),r(f.right,f.g,0,f.left,f.g,l),ze(t,a,c,l+.08,i,i,.09);const x=Math.min(...d.map(k=>k.g))-.3;Oe(o(e.plaster),a,c,l,x,i);const y=So.ax,w=So.az,g=-So.cx,z=-So.cz;for(const k of[-2.5,-3.25,-4,-4.75,-5.5]){const[M,p]=qe(k,l*.5),S=ht(M,p)+.16,A=.24;gt(t,M+g*.01,p+z*.01,y,w,A+.07,.03,S-.035,S+A+.035),gt(n,M+g*.022,p+z*.022,y,w,A,.024,S,S+A);for(const E of[.33,.67])gt(s,M+g*.034,p+z*.034,y,w,A-.02,.014,S+A*E-.01,S+A*E+.01)}}function x3(e,o,t){const n=o(e.plaster),s=o(e.base.terracotta),a=go.gatehouse.ring,[c,i]=Ms(a),l=ht(c,i),h=on(a),u=l+go.gatehouse.height;vo(t,t,a,h-.3,u,[],l),bs(n,a,h-.3,u,.14);const v=Zo(Bo(a),!0);for(let d=0;d<v.length;d++){const r=v[d],m=v[(d+1)%v.length],f=m[0]-r[0],x=m[1]-r[1],y=Math.hypot(f,x),w=x/y,g=-f/y;gt(s,(r[0]+m[0])*.5+w*.05,(r[1]+m[1])*.5+g*.05,f/y,x/y,y+.16,.16,u-.14,u-.03),ze(t,r,m,.3,u,u,.1)}for(const d of Ao.windows){const r=a[d.face[0]],m=a[d.face[1]],f=m[0]-r[0],x=m[1]-r[1],y=Math.hypot(f,x),w=f/y,g=x/y;let z=x/y,k=-f/y;const M=nt(r[0],m[0],d.along),p=nt(r[1],m[1],d.along);(M-c)*z+(p-i)*k<0&&(z=-z,k=-k),v3(e,o,M,p,w,g,z,k,l+d.sill,d.width,d.height)}{const d=Ao.plaque,r=a[d.face[0]],m=a[d.face[1]],f=m[0]-r[0],x=m[1]-r[1],y=Math.hypot(f,x),w=f/y,g=x/y;let z=x/y,k=-f/y;const M=nt(r[0],m[0],d.along),p=nt(r[1],m[1],d.along);(M-c)*z+(p-i)*k<0&&(z=-z,k=-k),xs(e.base.ceramicWhite,e.base.ceramicBlue,o,M,p,w,g,z,k,l+d.y,d.width,d.height)}for(const d of Ao.wings){const r=d.from,m=d.to,f=ht(r[0],r[1]),x=ht(m[0],m[1]);re(t,r,m,d.thickness,f-.3,f+d.heights[0],x-.3,x+d.heights[1],Math.min(f,x)),ze(t,r,m,d.thickness+.06,f+d.heights[0],x+d.heights[1],.07),Oe(n,r,m,d.thickness,f-.3,f+d.heights[0],x-.3,x+d.heights[1])}{const[d,r]=Ao.plinth.at,[m,f]=Ao.plinth.face,x=Math.hypot(m,f)||1,y=m/x,w=f/x,g=-w,z=y,k=ht(d,r),M=Ao.plinth.width,p=Ao.plinth.height,b=Ao.plinth.depth;gt(t,d,r,g,z,M,b,k-.3,k+p,k),gt(n,d,r,g,z,M-.16,b-.16,k-.3,k+p-.06,k),gt(t,d,r,g,z,M+.08,b+.08,k+p,k+p+.06,k),Xn(e,o,"picasso",d+y*(b*.5),r+w*(b*.5),y,w,k+p-.21,1.14,.24,.02,e.base.ceramicWhite,.012)}{const d=Ao.pillar,[r,m]=[-111.8,-64.1],[f,x]=d.face,y=Math.hypot(f,x)||1,w=f/y,g=x/y,z=-g,k=w,M=ht(r,m)+.22,p=.38,b=1.55;gt(n,r,m,z,k,p,p,M-.5,M+b,M),gt(n,r,m,z,k,p+.07,p+.07,M+b,M+b+.055,M);const S=r+w*(p*.5),A=m+g*(p*.5);xs(e.base.ironBlack,e.base.ceramicWhite,o,S,A,z,k,w,g,M+b*.68,p*.72,.22,.018),xs(e.base.ceramicWhite,e.disabledBlue,o,S,A,z,k,w,g,M+b*.48,p*.66,.13,.018)}{const d=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let D=0;D+1<d.length;D++){const P=d[D],_=d[D+1],G=ht(P[0],P[1]),j=ht(_[0],_[1]),R=G+2.05,T=j+2.05;re(t,P,_,.26,G-.35,R,j-.35,T,Math.min(G,j)),ze(t,P,_,.32,R,T,.07),Oe(n,P,_,.26,G-.35,R,j-.35,T)}const r=Ao.juanGrisMouth,[m,f]=r.plaque.face,x=-f,y=m,[w,g]=r.plaque.at,z=ht(w,g);Xn(e,o,"juangris",w+m*.13,g+f*.13,m,f,z+r.plaque.y+.14,r.plaque.width,r.plaque.height,.025,e.base.ceramicWhite,.012);const[k,M]=r.planter.at,p=ht(k,M);gt(t,k,M,x,y,r.planter.width,r.planter.depth,p-.25,p+r.planter.height,p),gt(o(e.base.soil),k,M,x,y,r.planter.width-.14,r.planter.depth-.14,p+r.planter.height-.04,p+r.planter.height+.02);const[b,S]=r.cctv.at,A=ht(b,S),E=o(e.base.steel);jt(E,I0(b,A-.2,S),I0(b,A+r.cctv.poleHeight+.6,S),.025,.022,8),gt(o(e.base.painted),b+m*.1,S+f*.1,x,y,.14,.16,A+r.cctv.poleHeight+.48,A+r.cctv.poleHeight+.6)}{const d=o(e.base.ironBlack),r=o(e.base.glass),m=[-108.34,-73.47],f=.918,x=-.397,y=-.397,w=-.918,g=-y,z=-w,k=(U,Q)=>[m[0]+f*U+y*Q,m[1]+x*U+w*Q],M=k(4,4.4),p=k(30.5,4.4),b=ht(M[0],M[1]),S=ht(p[0],p[1]);re(t,M,p,.26,b-.7,b+1.25,S-.7,S+1.25,Math.min(b,S)),ze(t,M,p,.32,b+1.25,S+1.25,.06),Oe(n,M,p,.26,b-.7,b+1.25,S-.7,S+1.25);const A=k(17.5,11.05),E=ht(A[0],A[1]),D=24,P=8.5,_=7.4;gt(t,A[0],A[1],f,x,D,P,E-1,E+_,E),gt(n,A[0],A[1],f,x,D-.32,P-.32,E-1,E+_-.1,E);const G=k(17.5-D*.5,6.8),j=k(17.5+D*.5,6.8),R=k(17.5-D*.5,15.3),T=k(17.5+D*.5,15.3),q=E+_+.42;for(const[U,Q]of[[G,j],[j,T],[T,R],[R,G]])re(t,U,Q,.3,E+_-.05,q),ze(t,U,Q,.38,q,q,.07);const C=k(25.2,11.4),W=_+1.35;gt(t,C[0],C[1],f,x,7.2,7.6,E+_-.2,E+W,E),gt(t,C[0],C[1],f,x,7.46,7.86,E+W,E+W+.08,E);const B=k(22.6,6.8),H=ht(B[0],B[1]);gt(d,B[0]+g*.03,B[1]+z*.03,f,x,2.35,.08,H-.05,H+2.55),gt(t,B[0]+g*.08,B[1]+z*.08,f,x,2.65,.14,H+2.55,H+2.75),gt(d,B[0]+g*.03,B[1]+z*.03,f,x,1.85,.08,H+3.45,H+5.75),gt(r,B[0]+g*.05,B[1]+z*.05,f,x,1.68,.04,H+3.5,H+5.68),gt(t,B[0]+g*.34,B[1]+z*.34,f,x,2.25,.68,H+3.28,H+3.45);const N=[B[0]-f*1.05+g*.62,B[1]-x*1.05+z*.62],V=[B[0]+f*1.05+g*.62,B[1]+x*1.05+z*.62];jt(d,I0(N[0],H+4.42,N[1]),I0(V[0],H+4.42,V[1]),.022,.022,6);for(let U=0;U<=6;U++){const Q=U/6,ct=nt(N[0],V[0],Q),wt=nt(N[1],V[1],Q);jt(d,I0(ct,H+3.45,wt),I0(ct,H+4.42,wt),.012,.012,5)}for(const U of[10.5,16.5]){const Q=k(U,6.8);Ws(e,o,Q[0],Q[1],f,x,g,z,E+4.15,1.25,1.35,.16)}}}function b3(e,o,t){const n=o(e.plaster),s=o(e.binDado),a=o(e.concrete),c=o(e.base.timberGreen),i=o(e.base.ironGreen),l=o(e.base.ironBlack),h=o(e.base.steel),u=o(e.base.lifeRing),v=o(e.base.glass),d=o(e.base.painted),r=Ue.binYard,m=r.front[0],f=r.front[1],x=r.northEnd[1],y=r.southEnd[1],w=r.roadFace[0],g=r.roadFace[1],z=ht((m[0]+f[0])*.5,(m[1]+f[1])*.5),k=z+2.65,M=r.thickness;vo(a,a,[m,f,x,w,g],z-.3,z+.02,[],z);{const[S,A]=qe(-11,-1.6),[E,D]=qe(-3,-1.6);re(l,[S,A],[E,D],.12,z-.02,z+.03)}const b=(S,A,E)=>{const D=Math.hypot(A[0]-S[0],A[1]-S[1])||1;return[S[0]+(A[0]-S[0])*E/D,S[1]+(A[1]-S[1])*E/D]};{const S=Math.hypot(f[0]-m[0],f[1]-m[1]),A=(f[0]-m[0])/S,E=(f[1]-m[1])/S,D=E,P=-A,_=r.doorway.at-r.doorway.width*.5,G=r.doorway.at+r.doorway.width*.5,j=z+r.doorway.height,R=b(m,f,_),T=b(m,f,G);re(t,m,R,M,z-.3,k,z-.3,k,z,t,s),re(t,T,f,M,z-.3,k,z-.3,k,z,t,s),re(t,R,T,M,j,k,j,k,z,t,s),ze(t,m,f,M+.06,k,k,.07),Oe(n,m,R,M,z-.3,k),Oe(n,T,f,M,z-.3,k),Oe(n,R,T,M,j,k);const q=b(m,f,r.doorway.at);gt(l,q[0],q[1],A,E,r.doorway.width,.08,z-.05,j);for(const W of[-1,1]){const B=W*(r.doorway.width*.25);gt(c,q[0]+A*B+D*.03,q[1]+E*B+P*.03,A,E,r.doorway.width*.48,.05,z+.02,j-.02),gt(h,q[0]+A*(W*.08)+D*.065,q[1]+E*(W*.08)+P*.065,A,E,.025,.035,z+.95,z+1.15)}const C=(W,B)=>{const[H,N]=b(m,f,W);return[H+D*(M*.5),N+P*(M*.5),z+B]};{const[W,B,H]=C(5.5,1.93);Xn(e,o,"rubbish",W,B,D,P,H,.72,.92,.026,e.base.steel,.018)}{const[W,B,H]=C(7.6,1.69);Xn(e,o,"moto-p",W,B,D,P,H,.54,.54,.022,e.base.ceramicWhite,.008)}{const[W,B,H]=C(8.9,1.28);gt(u,W+D*.09,B+P*.09,A,E,.37,.18,H-.38,H+.38),gt(v,W+D*.185,B+P*.185,A,E,.16,.02,H+.04,H+.24);const[N,V,U]=C(8.95,2.06);Xn(e,o,"extintor",N,V,D,P,U,.26,.34,.022,e.base.ceramicWhite,.008)}for(const W of[6.3,7.35,8.4]){const[B,H]=b(m,f,W),N=ht(B,H),V=.76,U=.16,Q=B+D*(M*.5),ct=H+P*(M*.5);gt(l,Q+D*.009,ct+P*.009,A,E,V,.02,N+.005,N+U),gt(t,Q+D*.02,ct+P*.02,A,E,V+.16,.032,N+U,N+U+.04);for(const wt of[-1,1])gt(t,Q+A*(wt*(V*.5+.045))+D*.02,ct+E*(wt*(V*.5+.045))+P*.02,A,E,.09,.032,N-.02,N+U+.04)}{const[W,B,H]=C(3.24,1.97);gt(d,W+D*.06,B+P*.06,A,E,.3,.12,H-.23,H+.23),gt(u,W+D*.115,B+P*.115,A,E,.2,.02,H-.15,H+.15)}{const[W,B]=b(m,f,9.1);gt(t,W+D*(M*.5+.25),B+P*(M*.5+.25),A,E,1,.5,z-.25,z+.45,z),gt(o(e.base.soil),W+D*(M*.5+.25),B+P*(M*.5+.25),A,E,.86,.36,z+.41,z+.46)}}{const S=Math.min(ht(f[0],f[1]),ht(x[0],x[1]));re(t,f,x,M,S-.3,k,S-.3,k,z,t,s),ze(t,f,x,M+.06,k,k,.07),Oe(n,f,x,M,S-.3,k)}{const S=ht(m[0],m[1]),A=ht(y[0],y[1]);re(t,m,y,M,S-.3,k,A-.3,k,z,s,t),ze(t,m,y,M+.06,k,k,.07),Oe(n,m,y,M,S-.3,k,A-.3,k)}{const S=w[0]-x[0],A=w[1]-x[1],E=Math.hypot(S,A),D=S/E,P=A/E,_=-P,G=D,j=[x[0]+_*.16,x[1]+G*.16],R=[w[0]+_*.16,w[1]+G*.16];re(s,j,R,.06,z-.05,Math.min(k,Do(go.wall.top)),z-.05,Math.min(k,Do(go.wall.top)),z,s,s);const[T,q]=qe(-.75,-.2);xs(e.base.ironBlack,e.base.ceramicWhite,o,T,q,D,P,_,G,z+1.45,.7,.68)}{const S=Math.hypot(g[0]-w[0],g[1]-w[1]),A=(g[0]-w[0])/S,E=(g[1]-w[1])/S,D=E,P=-A,_=Math.min(ht(w[0],w[1]),ht(g[0],g[1])),G=r.streetDoor,j=Math.max(.02,G.at-G.width*.5),R=Math.min(S-.02,G.at+G.width*.5),T=b(w,g,j),q=b(w,g,R),C=_+G.height;j>.05&&(re(t,w,T,M,_-.3,k,_-.3,k,z,t,s),Oe(n,w,T,M,_-.3,k)),S-R>.05&&(re(t,q,g,M,_-.3,k,_-.3,k,z,t,s),Oe(n,q,g,M,_-.3,k)),re(t,T,q,M,C,k,C,k,z,t,s),ze(t,w,g,M+.06,k,k,.07),Oe(n,T,q,M,C,k);const W=b(w,g,G.at);gt(l,W[0],W[1],A,E,G.width,.08,_-.05,C),gt(c,W[0]+D*(M*.5+.04),W[1]+P*(M*.5+.04),A,E,G.width+.1,.06,_+.02,C+.02);for(let V=-3;V<=3;V++){const U=V*(G.width/7);gt(i,W[0]+A*U+D*(M*.5+.075),W[1]+E*U+P*(M*.5+.075),A,E,.03,.018,_+.04,C)}const B=[w[0]-A*1.65+D*(M*.5+.09),w[1]-E*1.65+P*(M*.5+.09)],H=[g[0]-A*.35+D*(M*.5+.09),g[1]-E*.35+P*(M*.5+.09)];re(l,B,H,.14,C+.02,C+.14);for(const V of[-.52,.52])gt(h,W[0]+A*V+D*(M*.5+.08),W[1]+E*V+P*(M*.5+.08),A,E,.09,.08,C-.04,C+.09);const N=b(w,g,1.9);gt(d,N[0]+D*(M*.5+.04),N[1]+P*(M*.5+.04),A,E,.14,.08,_+1.15,_+1.38),gt(l,N[0]+D*(M*.5+.07),N[1]+P*(M*.5+.07),A,E,.16,.14,_+2.38,_+2.52)}{const S=m,A=[-41.6,30.35],E=ht(S[0],S[1]),D=ht(A[0],A[1]),P=2.05,_=1.55;re(t,S,A,.24,E-.3,E+P,D-.3,D+_,Math.min(E,D)),ze(t,S,A,.3,E+P,D+_,.07),Oe(n,S,A,.24,E-.3,E+P,D-.3,D+_);const G=A[0]-S[0],j=A[1]-S[1],R=Math.hypot(G,j),T=G/R,q=j/R,C=-q,W=T,B=o(e.base.pot),H=o(e.base.soil),N=o(e.leaf);N.seed=.65;for(let V=0;V<5;V++){const U=.14+V*.18,Q=nt(S[0],A[0],U)+C*.2,ct=nt(S[1],A[1],U)+W*.2,pt=ht(Q,ct)+1.05+V%2*.26;gt(B,Q,ct,T,q,.2,.16,pt-.16,pt-.04),gt(B,Q,ct,T,q,.26,.2,pt-.04,pt+.06),gt(H,Q,ct,T,q,.21,.15,pt+.04,pt+.08),gt(N,Q+C*.02,ct+W*.02,T,q,.24,.18,pt+.07,pt+.24)}}}function y3(e,o,t){const n=o(e.plaster),s=o(e.base.roof),a=o(e.maroonMetal),c=o(e.base.ironBlack),i=o(e.base.ironGreen),l=o(e.greyBin),h=o(e.base.steel),u=o(e.base.timberDark),v=o(e.base.timberBench),d=o(e.base.painted),r=Ue.recess.points,m=Do(Ue.recess.top);for(let f=0;f+1<r.length;f++){const x=r[f],y=r[f+1],w=ht(x[0],x[1]),g=ht(y[0],y[1]);re(t,x,y,Ue.recess.thickness,w-.3,m,g-.3,m,Math.min(w,g)),ze(t,x,y,Ue.recess.thickness+.06,m,m,.07)}{const f=r[0],x=r[1],y=x[0]-f[0],w=x[1]-f[1],g=Math.hypot(y,w),z=y/g,k=w/g,M=k,p=-z,b=[f[0]+z*.65+M*.34,f[1]+k*.65+p*.34],S=[x[0]-z*.75+M*.34,x[1]-k*.75+p*.34],A=ht(b[0],b[1])+.12,E=ht(S[0],S[1])+.12,D=.44;re(t,b,S,.42,A-.3,A+D,E-.3,E+D,Math.min(A,E)),ze(t,b,S,.5,A+D,E+D,.07),Oe(n,b,S,.42,A-.3,A+D,E-.3,E+D);for(const P of[.16,.22]){const _=f[0]+z*.155+M*P,G=f[1]+k*.155+p*P;jt(d,I0(_,A-.1,G),I0(_,m-.04,G),.02,.02,8)}}{const f=Ue.buildings[0],x=f.ring,y=Do(f.top),w=on(x),[g,z]=Ms(x),k=ht(g,z)+.12;vo(n,n,x,w-.3,y,[],k);const M=Zo(Bo(x),!0),p=M.map(([U,Q])=>{const ct=U-g,wt=Q-z,pt=Math.hypot(ct,wt)||1;return[U+ct/pt*.18,Q+wt/pt*.18]}),b=M.map(([U,Q])=>[nt(U,g,.32),nt(Q,z,.32)]);vo(s,s,p,y-.06,y+.05);for(let U=0;U<p.length;U++){const Q=(U+1)%p.length;s.quad(b0(p[Q][0],y+.05,p[Q][1]),b0(p[U][0],y+.05,p[U][1]),b0(b[U][0],y+.24,b[U][1]),b0(b[Q][0],y+.24,b[Q][1]))}s.horizontal(b,y+.24,!0);const S=x[3],A=x[2],E=A[0]-S[0],D=A[1]-S[1],P=Math.hypot(E,D),_=E/P,G=D/P,j=G,R=-_,T=Math.min(ht(S[0],S[1]),ht(A[0],A[1]))+.12,q=(U,Q,ct,wt)=>{const pt=S[0]+_*U,qt=S[1]+G*U,Nt=Math.min(T+ct,y-.16);gt(c,pt+j*.02,qt+R*.02,_,G,Q+.08,.05,T,Nt+.04,T),gt(a,pt+j*.036,qt+R*.036,_,G,Q,.04,T+.02,Nt,T),wt&&gt(c,pt+j*.058,qt+R*.058,_,G,.03,.02,T+.02,Nt),xs(e.base.ironBlack,e.yellowBin,o,pt+_*(Q*.26)+j*.055,qt+G*(Q*.26)+R*.055,_,G,j,R,(T+Nt)*.56,.18,.22,.018)};q(1.42,1.78,2.04,!0),q(3.38,.94,1.88,!1);const C=x[0],W=x[1],B=1.15,H=8,N=[.06,.35,.65,.94],V=[];for(const U of N){const Q=[nt(S[0],A[0],U),nt(S[1],A[1],U)],ct=[nt(C[0],W[0],U),nt(C[1],W[1],U)],wt=[];for(let pt=0;pt<=H;pt++){const qt=pt/H,Nt=y+.1+Math.sin(qt*Math.PI)*B;wt.push(I0(nt(Q[0],ct[0],qt),Nt,nt(Q[1],ct[1],qt)))}V.push(wt);for(let pt=0;pt<H;pt++)jt(i,wt[pt],wt[pt+1],.018,.018,6)}for(let U=1;U<H;U++)for(let Q=0;Q+1<V.length;Q++)jt(i,V[Q][U],V[Q+1][U],.01,.01,5)}{const[f,x]=Ue.serviceGate.points,y=Math.min(ht(f[0],f[1]),ht(x[0],x[1]))+.12,w=y+Ue.serviceGate.height,g=x[0]-f[0],z=x[1]-f[1],k=Math.hypot(g,z),M=g/k,p=z/k,b=p,S=-M,A=(f[0]+x[0])*.5,E=(f[1]+x[1])*.5;gt(l,A,E,M,p,k,.08,y-.2,w),gt(c,A+b*.045,E+S*.045,M,p,.035,.025,y,w),gt(h,A+b*.045,E+S*.045,M,p,k+.06,.03,w-.05,w+.02)}{const f=Ue.buildings[1],x=f.ring,y=Do(f.top),w=on(x),[g,z]=Ms(x),k=ht(g,z)+.12;vo(n,n,x,w-.3,y,[],k);const M=Zo(Bo(x),!0);for(let T=0;T<M.length;T++)ze(n,M[T],M[(T+1)%M.length],.24,y,y,.06);const p=x[3],b=x[2],S=b[0]-p[0],A=b[1]-p[1],E=Math.hypot(S,A),D=S/E,P=A/E,_=P,G=-D,j=(p[0]+b[0])*.5,R=(p[1]+b[1])*.5;gt(c,j+_*.02,R+G*.02,D,P,.86,.04,k+.4,y-.25),gt(l,j+_*.036,R+G*.036,D,P,.78,.03,k+.44,y-.29)}{const[f,x]=Ue.slattedGate.points,y=ht(f[0],f[1]),w=ht(x[0],x[1]),g=Ue.slattedGate.height,z=x[0]-f[0],k=x[1]-f[1],M=Math.hypot(z,k),p=z/M,b=k/M,S=b,A=-p;re(u,f,x,.08,y-.3,y+g,w-.3,w+g);const E=4;for(let P=0;P<=E;P++){const _=P/E,G=nt(f[0],x[0],_),j=nt(f[1],x[1],_),R=nt(y,w,_);gt(c,G,j,p,b,.09,.14,R-.3,R+g+.04)}const D=15;for(let P=0;P<D;P++){const _=.12+P/D*(g-.2),G=[f[0]+S*.055,f[1]+A*.055],j=[x[0]+S*.055,x[1]+A*.055];re(v,G,j,.03,y+_,y+_+.09,w+_,w+_+.09)}}}function M3(e,o,t){const n=o(e.plaster),s=o(e.base.roof),a=o(e.base.terracotta),c=o(e.sandstone),i=o(e.concrete),l=o(e.base.ironBlack),h=o(e.base.ironGreen),u=o(e.base.steel),v=o(e.base.glass),d=o(e.base.timberDark),r=o(e.breezeBlock),m=Wc.buildings,f=k=>m.find(M=>M.id===k),x=Ue.hotelWing.ring,y=Do(Ue.hotelWing.top),w=on(x);vo(t,s,x,w-.35,y,[],w),bs(n,x,w-.35,y,.14);{const k=x[2],M=x[1],p=M[0]-k[0],b=M[1]-k[1],S=Math.hypot(p,b),A=p/S,E=b/S,D=-E,P=A;gt(a,(k[0]+M[0])*.5+D*.08,(k[1]+M[1])*.5+P*.08,A,E,S+.2,.24,y-.14,y+.08);{const R=[k[0]+A*6+D*.14,k[1]+E*6+P*.14],T=[k[0]+A*27+D*.14,k[1]+E*27+P*.14],q=ht(R[0],R[1]),C=ht(T[0],T[1]);re(c,R,T,.26,q-.3,q+.72,C-.3,C+.72,Math.min(q,C)),ze(i,R,T,.32,q+.72,C+.72,.05)}const _=F1.features.find(R=>R.id==="picasso-stone-plinth");if(_){const[R,T]=_.points,q=ht(R[0],R[1]),C=ht(T[0],T[1]);re(c,R,T,.24,q-.3,q+_.height,C-.3,C+_.height,Math.min(q,C)),ze(i,R,T,.3,q+_.height,C+_.height,.05)}{const R=F1.ramp.ring,T=on(R),q=T+F1.ramp.rise,C=R[0],W=R[1],B=R[3],H=4;for(let U=0;U<H;U++){const Q=U/H,ct=(U+1)/H,wt=nt(T+.16,q,ct),pt=[nt(C[0],W[0],Q),nt(C[1],W[1],Q)],qt=[nt(C[0],W[0],ct),nt(C[1],W[1],ct)],Nt=[nt(B[0],R[2][0],ct),nt(B[1],R[2][1],ct)],$t=[nt(B[0],R[2][0],Q),nt(B[1],R[2][1],Q)];lo(i,[b0(pt[0],wt,pt[1]),b0($t[0],wt,$t[1]),b0(Nt[0],wt,Nt[1]),b0(qt[0],wt,qt[1])],0,T-.25)}const N=I0(C[0],T+.96,C[1]),V=I0(W[0],q+.96,W[1]);jt(l,N,V,.02,.02,8),jt(l,I0(C[0],T+.52,C[1]),I0(W[0],q+.52,W[1]),.014,.014,6);for(let U=0;U<=3;U++){const Q=U/3,ct=nt(C[0],W[0],Q),wt=nt(C[1],W[1],Q),pt=nt(T,q,Q);jt(l,I0(ct,pt-.1,wt),I0(ct,pt+.96,wt),.018,.018,6)}}const G=P,j=-D;for(const R of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const T=k[0]+A*R,q=k[1]+E*R,C=y-1.06,W=1.65,B=1.1,H=W*.5,N=B*.5;gt(t,T+D*.032,q+P*.032,A,E,W+.14,.06,C+N,C+N+.055),gt(t,T+D*.032,q+P*.032,A,E,W+.14,.06,C-N-.055,C-N);for(const Q of[-1,1])gt(t,T+A*(Q*(H+.035))+D*.032,q+E*(Q*(H+.035))+P*.032,A,E,.07,.06,C-N,C+N);const V=T+D*.024,U=q+P*.024;r.quadUV(b0(V-G*H,C-N,U-j*H),b0(V+G*H,C-N,U+j*H),b0(V+G*H,C+N,U+j*H),b0(V-G*H,C+N,U-j*H),[0,0],[W,0],[W,B],[0,B])}{const q=ht(-18.6,36.2),C=5.25;gt(i,-18.6,36.2,A,E,.34,.34,q-.2,q+.18),jt(h,I0(-18.6,q+.14,36.2),I0(-18.6,q+1.4,36.2),.07,.056,8),jt(u,I0(-18.6,q+1.38,36.2),I0(-18.6,q+C,36.2),.054,.038,8);const W=I0(-18.6+D*.85,q+C+.24,36.2+P*.85);jt(u,I0(-18.6,q+C-.06,36.2),W,.024,.018,6),gt(l,W.x+D*.14,W.z+P*.14,A,E,.22,.36,W.y-.04,W.y+.06),gt(o(e.base.ceramicWhite),W.x+D*.14,W.z+P*.14,A,E,.16,.26,W.y-.06,W.y-.035)}}const g=f("6465301UF1366N_part2");if(g){const k=g.ring,M=on(k),p=Do(3.15);vo(t,t,k,M-.35,p,[],M),bs(n,k,M-.35,p,.14);const b=Zo(Bo(k),!0),[S,A]=Ms(b),E=b.map(([_,G])=>{const j=_-S,R=G-A,T=Math.hypot(j,R)||1;return[_+j/T*.34,G+R/T*.34]});vo(t,i,E,p-.18,p+.06);const D=k[7],P=k[0];jt(u,I0(D[0],p+.95,D[1]),I0(P[0],p+.95,P[1]),.02,.02,6);for(let _=0;_<=5;_++){const G=_/5,j=nt(D[0],P[0],G),R=nt(D[1],P[1],G);jt(u,I0(j,p,R),I0(j,p+.95,R),.016,.016,6)}if(b.length>=4){const _=b[2],G=b[3],j=G[0]-_[0],R=G[1]-_[1],T=Math.hypot(j,R)||1,q=j/T,C=R/T,W=R/T,B=-j/T;{const H=nt(_[0],G[0],.35),N=nt(_[1],G[1],.35),V=ht(H,N),U=1.56,Q=2.08;gt(l,H+W*.018,N+B*.018,q,C,U+.08,.036,V-.05,V+Q+.04),gt(u,H+W*.032,N+B*.032,q,C,U,.032,V+.01,V+Q-.01);const ct=11;for(let wt=0;wt<ct;wt++){const pt=nt(-U*.46,U*.46,wt/(ct-1));gt(wt%2===0?o(e.base.painted):u,H+q*pt+W*.052,N+C*pt+B*.052,q,C,.045,.016,V+.03,V+Q-.03)}gt(l,H+W*.058,N+B*.058,q,C,.024,.016,V+.02,V+Q-.02),gt(l,H+q*.08+W*.068,N+C*.08+B*.068,q,C,.035,.03,V+.96,V+1.12)}{const H=nt(_[0],G[0],.78),N=nt(_[1],G[1],.78),V=ht(H,N),U=.72,Q=.86,ct=V+.52;gt(l,H+W*.018,N+B*.018,q,C,U+.05,.034,ct-.025,ct+Q+.025);for(let wt=0;wt<9;wt++){const pt=nt(ct+.05,ct+Q-.05,wt/8);gt(u,H+W*.038,N+B*.038,q,C,U-.02,.022,pt-.018,pt+.018)}}}{const _=So.ax,G=So.az;Tr(e,o,-10.1,49.2,_,G,1.38,1.04,1.34),Tr(e,o,-9.1,50.6,_,G,1.38,1.04,1.34)}}const z=f("6465301UF1366N_part4");if(z){const k=z.ring,M=on(k),p=Do(12.8);vo(t,i,k,M-.4,p,[],M),bs(n,k,M-.4,p,.16);const b=Zo(Bo(k),!0);for(let j=0;j<b.length;j++){const R=b[j],T=b[(j+1)%b.length];re(t,R,T,.32,p-.05,p+.55),ze(a,R,T,.4,p+.55,p+.55,.08)}const S=(j,R,T,q,C,W)=>{const B=R[0]-j[0],H=R[1]-j[1],N=Math.hypot(B,H),V=B/N,U=H/N,Q=[Do(4.1),Do(6.95),Do(9.8)],ct=(N-1.6)/C;for(const qt of Q){const Nt=(j[0]+R[0])*.5+T*(W*.5),$t=(j[1]+R[1])*.5+q*(W*.5);gt(t,Nt,$t,V,U,N-.25,W,qt-.24,qt),gt(i,Nt,$t,V,U,N-.4,W-.08,qt-.27,qt-.235);const i0=qt+.09,xt=qt+1.04,n0=j[0]+V*.3+T*(W-.06),d0=j[1]+U*.3+q*(W-.06),Et=R[0]-V*.3+T*(W-.06),yt=R[1]-U*.3+q*(W-.06);jt(u,I0(n0,xt,d0),I0(Et,xt,yt),.024,.024,6),jt(u,I0(n0,i0,d0),I0(Et,i0,yt),.016,.016,6);const f0=Math.floor((N-.6)/.28);for(let Zt=0;Zt<=f0;Zt++){const Ct=Zt/f0,Qt=nt(n0,Et,Ct),Ft=nt(d0,yt,Ct),O=Zt%12===0?.02:.01;jt(u,I0(Qt,qt,Ft),I0(Qt,xt,Ft),O,O,4)}for(let Zt=0;Zt<=C;Zt++){const Ct=.8+Zt*ct,Qt=j[0]+V*Ct+T*(W*.48),Ft=j[1]+U*Ct+q*(W*.48);if(gt(t,Qt,Ft,V,U,.2,W*.94,qt,qt+2.68),gt(n,Qt,Ft,V,U,.05,W*.75,qt+.06,qt+2.55),Zt<C){const O=.8+(Zt+.5)*ct,X=j[0]+V*O,K=j[1]+U*O,et=ct*.74;gt(i,X+T*.018,K+q*.018,V,U,ct-.22,.035,qt,qt+2.64),gt(l,X+T*.032,K+q*.032,V,U,et+.04,.04,qt+.01,qt+2.24),gt(v,X+T*.056,K+q*.056,V,U,et-.04,.025,qt+.04,qt+2.19),gt(d,X+T*.072,K+q*.072,V,U,et+.06,.055,qt+2.18,qt+2.25),gt(d,X+T*.072,K+q*.072,V,U,et+.06,.055,qt,qt+.05);for(const mt of[-.5,-.16,.16,.5])gt(d,X+V*(mt*et)+T*.074,K+U*(mt*et)+q*.074,V,U,.052,.055,qt+.04,qt+2.2)}}}const wt=(j[0]+R[0])*.5+T*(W*.52),pt=(j[1]+R[1])*.5+q*(W*.52);gt(t,wt,pt,V,U,N-.15,W+.12,p-.26,p),gt(i,wt,pt,V,U,N-.3,W,p-.29,p-.255)},A=[-20.86,10.89],E=[11.55,48.76],D=Math.hypot(E[0]-A[0],E[1]-A[1]);S(A,E,-37.87/D,(E[0]-A[0])/D,11,1.65);const P=[-20,10.16],_=[-9.34,1.2],G=Math.hypot(_[0]-P[0],_[1]-P[1]);S(P,_,(_[1]-P[1])/G,-10.66/G,3,1.35)}}function k3(e,o,t){const n=o(e.plaster),s=o(e.base.terracotta),a=o(e.base.ironBlack),c=o(e.base.steel),i=o(e.base.painted),l=o(e.base.timberDark),h=o(e.base.awning);{const[u,v]=_n.tower.centre,d=_n.tower.turn*Math.PI/180,r=Math.cos(d),m=Math.sin(d),f=Do(_n.tower.top),x=ht(u,v),y=x-.55,w=2.7*.5,g=2.15*.5,z=(G,j,R)=>[u+G*r-j*m,R,v+G*m+j*r],k=[[-1,-1],[1,-1],[1,1],[-1,1]],M=k.map(([G,j])=>z(G*w,j*w,y)),p=k.map(([G,j])=>z(G*g,j*g,f));for(let G=0;G<4;G++){const j=(G+1)%4;t.quadUV(M[j],M[G],p[G],p[j],[0,y-x],[2.7,y-x],[2.42,f-x],[.28,f-x])}t.quad(p[0],p[3],p[2],p[1]),t.quad(M[0],M[1],M[2],M[3]),gt(n,u,v,r,m,1.85,1.85,y,f-.12,x),gt(t,u,v,r,m,2.3,2.3,f-.16,f+.06);const b=f-1.56,S=f-.34,A=((b+S)*.5-y)/(f-y),E=nt(w,g,A),D=[{nx:m,nz:-r,tx:r,tz:m},{nx:r,nz:m,tx:-m,tz:r},{nx:-m,nz:r,tx:-r,tz:-m},{nx:-r,nz:-m,tx:m,tz:-r}];for(const G of D)for(const j of[-.36,0,.36]){const R=u+G.nx*(E+.012)+G.tx*j,T=v+G.nz*(E+.012)+G.tz*j;gt(a,R+G.nx*.008,T+G.nz*.008,G.tx,G.tz,.13,.036,b,S);for(const q of[-1,1])gt(t,R+G.tx*(q*.088)+G.nx*.032,T+G.tz*(q*.088)+G.nz*.032,G.tx,G.tz,.048,.075,b-.04,S+.04);gt(t,R+G.nx*.034,T+G.nz*.034,G.tx,G.tz,.224,.078,S,S+.05),gt(t,R+G.nx*.034,T+G.nz*.034,G.tx,G.tz,.224,.078,b-.05,b)}const P=f+2.85;gt(c,u,v,r,m,.24,.24,f+.04,f+.12),jt(c,I0(u,f+.06,v),I0(u,P,v),.032,.018,8);const _=(G,j,R,T,q)=>{const C=-R,W=j;jt(c,I0(u-j*T*.4,G,v-R*T*.4),I0(u+j*T*.6,G,v+R*T*.6),.014,.012,6);for(let B=0;B<q;B++){const H=B/(q-1),N=u+j*nt(-T*.38,T*.56,H),V=v+R*nt(-T*.38,T*.56,H),U=nt(.44,.19,H);jt(c,I0(N-C*U,G,V-W*U),I0(N+C*U,G,V+W*U),.009,.009,5)}};_(f+1.88,r,m,1.35,6),_(f+2.58,-m,r,1.05,5)}{const u=ka.ninetyMiles,v=u.ring,d=Do(u.top),r=on(v);vo(t,t,v,r-.55,d,[],r),bs(n,v,r-.55,d,.14);const m=Zo(Bo(v),!0);for(let G=0;G<m.length;G++){const j=m[G],R=m[(G+1)%m.length];ze(t,j,R,.28,d,d,.08)}const f=v[0],x=v[1],y=x[0]-f[0],w=x[1]-f[1],g=Math.hypot(y,w),z=y/g,k=w/g,[M,p]=Ms(v);let b=w/g,S=-y/g;((f[0]+x[0])*.5-M)*b+((f[1]+x[1])*.5-p)*S<0&&(b=-b,S=-S);const A=ka.sign,E=f[0]+z*A.along,D=f[1]+k*A.along;Xn(e,o,"90miles",E,D,b,S,d-A.below-A.height*.5,A.width,A.height,.032,e.base.ironBlack,.02);const P=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],_=[2.45,2.2,2];for(let G=0;G+1<P.length;G++){const j=P[G],R=P[G+1],T=ht(j[0],j[1]),q=ht(R[0],R[1]),C=_[G];re(t,j,R,.26,T-.55,T+C,q-.55,q+C,Math.min(T,q)),ze(t,j,R,.32,T+C,q+C,.07),Oe(n,j,R,.26,T-.55,T+C,q-.55,q+C);const W=R[0]-j[0],B=R[1]-j[1],H=Math.hypot(W,B),N=W/H,V=B/H,U=V,Q=-N,ct=(j[0]+R[0])*.5,wt=(j[1]+R[1])*.5,pt=(T+q)*.5;if(G===0){gt(a,ct+U*.132,wt+Q*.132,N,V,1.42,.045,pt-.08,pt+2.1);for(const d0 of[-1,1])gt(i,ct+N*(d0*.33)+U*.15,wt+V*(d0*.33)+Q*.15,N,V,.62,.036,pt-.02,pt+2.04);gt(t,ct+U*.165,wt+Q*.165,N,V,1.56,.075,pt+2.1,pt+2.2);const qt=1.45,Nt=.98,$t=[ct-N*qt+U*.14,wt-V*qt+Q*.14],i0=[ct+N*qt+U*.14,wt+V*qt+Q*.14],xt=[i0[0]+U*Nt,i0[1]+Q*Nt],n0=[$t[0]+U*Nt,$t[1]+Q*Nt];lo(h,[b0($t[0],pt+2.38,$t[1]),b0(i0[0],pt+2.38,i0[1]),b0(xt[0],pt+2.04,xt[1]),b0(n0[0],pt+2.04,n0[1])],.055),re(h,n0,xt,.035,pt+1.88,pt+2.04),jt(a,I0(n0[0],pt+2,n0[1]),I0(xt[0],pt+2,xt[1]),.018,.018,6);for(const[d0,Et]of[[$t,n0],[i0,xt]])jt(a,I0(d0[0],pt+2.06,d0[1]),I0(Et[0],pt+2,Et[1]),.014,.014,6),jt(a,I0(d0[0],pt+1.72,d0[1]),I0(Et[0],pt+2,Et[1]),.012,.012,6)}else G===1&&(gt(a,ct+U*.132,wt+Q*.132,N,V,1.08,.05,pt-.08,pt+1.92),gt(l,ct+U*.15,wt+Q*.15,N,V,.98,.04,pt-.02,pt+1.88))}}{const u=ka.gardenWall,v=u.points;for(let d=0;d+1<v.length;d++){const r=v[d],m=v[d+1],f=ht(r[0],r[1]),x=ht(m[0],m[1]);re(t,r,m,u.thickness,f-.45,f+u.height,x-.45,x+u.height,Math.min(f,x)),ze(t,r,m,u.thickness+.06,f+u.height,x+u.height,.07),Oe(n,r,m,u.thickness,f-.45,f+u.height,x-.45,x+u.height)}for(const d of[v[0],v[v.length-1]]){const r=ht(d[0],d[1]);gt(t,d[0],d[1],1,0,.34,.34,r-.45,r+u.height+.12,r),gt(s,d[0],d[1],1,0,.4,.4,r+u.height+.12,r+u.height+.18)}}}function z3(e,o,t){const n=o(e.plaster),s=o(e.base.terracotta),a=o(e.concrete),c=o(e.sandstone),i=o(e.base.ironGreen),l=o(e.base.ironBlack),h=o(e.base.painted);{const v=_n.eastTerrace,d=v.ring,r=[d[2],d[1],d[0]];for(let T=0;T+1<r.length;T++){const q=r[T],C=r[T+1],W=Math.hypot(C[0]-q[0],C[1]-q[1]),B=Math.max(1,Math.round(W/5));for(let H=0;H<B;H++){const N=[nt(q[0],C[0],H/B),nt(q[1],C[1],H/B)],V=[nt(q[0],C[0],(H+1)/B),nt(q[1],C[1],(H+1)/B)],U=ht(N[0],N[1]),Q=ht(V[0],V[1]);re(t,N,V,v.wallThickness,U-.35,U+v.wallHeight,Q-.35,Q+v.wallHeight,Math.min(U,Q)),ze(s,N,V,v.wallThickness+.08,U+v.wallHeight,Q+v.wallHeight,.07),Oe(n,N,V,v.wallThickness,U-.35,U+v.wallHeight,Q-.35,Q+v.wallHeight)}}const m=on(d);vo(a,a,d,m-.3,m+.14);const f=Wc.buildings.find(T=>T.id==="6465801UF1366N_part3"),x=d[3],y=d[4],g=(ht(x[0],x[1])+ht(y[0],y[1]))*.5+3.6;if(f){const T=on(f.ring);vo(t,t,f.ring,T-.35,g,[],T),bs(n,f.ring,T-.35,g,.14)}const z=y[0]-x[0],k=y[1]-x[1],M=Math.hypot(z,k),p=z/M,b=k/M,S=-b,A=p,E=1.8,D=.2,P=[x[0]-p*.2,x[1]-b*.2],_=[y[0]+p*.2,y[1]+b*.2],G=[_[0]+S*E,_[1]+A*E],j=[P[0]+S*E,P[1]+A*E];lo(n,[b0(P[0],g,P[1]),b0(j[0],g,j[1]),b0(G[0],g,G[1]),b0(_[0],g,_[1])],D);const R=g-D;for(let T=.9;T<=M-.5;T+=2.6){const q=[x[0]+p*T-S*.08,x[1]+b*T-A*.08],C=[x[0]+p*T+S*(E-.14),x[1]+b*T+A*(E-.14)];re(n,q,C,.22,R-.34,R+.02,R-.22,R+.02)}}const u=Qo(34.65,-2.78);{const v=fc.points,d=[v[0],v[1],u],r=fc.thickness,m=(f,x,y,w,g,z,k)=>{const M=ht(f[0],f[1])+.12,p=f[0]+w*(r*.5),b=f[1]+g*(r*.5);gt(l,p+w*.012,b+g*.012,x,y,z+.08,.03,M-.04,M+k+.04),gt(t,p+w*.04,b+g*.04,x,y,z+.22,.075,M+k+.03,M+k+.13);for(const S of[-1,1]){gt(t,p+x*(S*(z*.5+.065))+w*.038,b+y*(S*(z*.5+.065))+g*.038,x,y,.09,.07,M-.04,M+k+.06);const A=p+x*(S*z*.25)+w*.025,E=b+y*(S*z*.25)+g*.025;gt(h,A,E,x,y,z*.47,.035,M,M+k);for(const[D,P]of[[.14,k*.44],[k*.52,k-.14]])gt(l,A+w*.018,E+g*.018,x,y,z*.34,.012,M+D,M+P),gt(h,A+w*.022,E+g*.022,x,y,z*.3,.014,M+D+.025,M+P-.025)}gt(l,p+w*.044,b+g*.044,x,y,.018,.012,M,M+k)};for(let f=0;f+1<d.length;f++){const x=d[f],y=d[f+1],w=y[0]-x[0],g=y[1]-x[1],z=Math.hypot(w,g),k=w/z,M=g/z,p=M,b=-k,S=Math.max(2,Math.round(z/4.2));for(let A=0;A<S;A++){const E=[nt(x[0],y[0],A/S),nt(x[1],y[1],A/S)],D=[nt(x[0],y[0],(A+1)/S),nt(x[1],y[1],(A+1)/S)],P=ht((E[0]+D[0])*.5,(E[1]+D[1])*.5),_=f===1&&A===S-1?2.38:f===1?2.22:2.12,G=P+_,j=Math.min(ht(E[0],E[1]),ht(D[0],D[1]));re(t,E,D,r,j-.45,G,j-.45,G,j),ze(t,E,D,r+.08,G,G,.08),Oe(n,E,D,r,j-.45,G);const R=ht(E[0],E[1]);gt(t,E[0]+p*.09,E[1]+b*.09,k,M,.38,r+.2,R-.45,G+.1,R),gt(t,E[0]+p*.09,E[1]+b*.09,k,M,.44,r+.26,G+.1,G+.16)}if(f===d.length-2){const A=ht(y[0],y[1]),E=2.46;gt(t,y[0]+p*.08,y[1]+b*.08,k,M,.46,r+.24,A-.45,A+E,A),gt(t,y[0]+p*.08,y[1]+b*.08,k,M,.52,r+.3,A+E,A+E+.08,A);const D=[y[0]-p*4.2,y[1]-b*4.2],P=ht(D[0],D[1]);re(t,y,D,.28,A-.45,A+2.25,P-.45,P+2.25,Math.min(A,P)),ze(t,y,D,.34,A+2.25,P+2.25,.07),Oe(n,y,D,.28,A-.45,A+2.25,P-.45,P+2.25)}f===1&&(m([nt(x[0],y[0],.72),nt(x[1],y[1],.72)],k,M,p,b,1.62,1.98),m([nt(x[0],y[0],.28),nt(x[1],y[1],.28)],k,M,p,b,1.5,1.88))}}{const v=Qo(35.65,-2.92),d=[u,v,[23.2,98.8],[18.5,99.6],[11.5,102]],r=.78,m=1.38;for(let f=0;f+1<d.length;f++){const x=d[f],y=d[f+1],w=ht(x[0],x[1]),g=ht(y[0],y[1]),z=Math.min(w,g);re(c,x,y,.34,w-.4,w+r,g-.4,g+r,z),ze(a,x,y,.4,w+r,g+r,.06);const k=Math.hypot(y[0]-x[0],y[1]-x[1]),M=w+r+.06+m,p=g+r+.06+m,b=w+r+.14,S=g+r+.14;jt(i,I0(x[0],M,x[1]),I0(y[0],p,y[1]),.022,.022,6),jt(i,I0(x[0],b,x[1]),I0(y[0],S,y[1]),.018,.018,6);const A=Math.max(1,Math.round(k/2.2));for(let D=0;D<=A;D++){const P=D/A,_=nt(x[0],y[0],P),G=nt(x[1],y[1],P),j=nt(w+r+.04,g+r+.04,P),R=nt(M+.04,p+.04,P);gt(i,_,G,1,0,.055,.055,j,R)}const E=Math.max(2,Math.floor(k/.15));for(let D=1;D<E;D++){const P=D/E,_=nt(x[0],y[0],P),G=nt(x[1],y[1],P),j=nt(b,S,P),R=nt(M,p,P);jt(i,I0(_,j,G),I0(_,R,G),.01,.01,4)}}}}function S3(e,o,t){const n=o(e.plaster),s=o(e.base.roof),a=o(e.base.terracotta),c=o(e.concrete),i=o(e.greyBin),l=o(e.base.glass),h=o(e.base.timberDark),u=o(e.base.timber),v=o(e.azulejo),d=o(e.base.ironBlack),r=o(e.base.ironGreen),m=o(e.base.steel),f=o(e.base.lawn),x=Wc.buildings;for(const y of x){if(!y.floors||y.floors<=0||!y.ring||y.ring.length<3||l3.has(y.id)||h3.has(y.id))continue;const w=Bo(y.ring);if(w.length<3||Math.abs(mo(w))<1)continue;const[g,z,k,M]=Uc(w),[p,b]=Ms(w),S=p>=-118&&k>=-118,A=p>=-136&&b<=-25;if(!S&&!A||g>44||M<-85||z>106)continue;const E=on(w),D=ht(p,b),P=y.floors>=5,_=y.id==="6364501UF1366S_part5",G=y.id==="6365201UF1366N_part2",j=y.id==="6265501UF1366N_part4",R=y.id==="6265501UF1366N_part5",T=P?Fe(y.floors,5,11)*3.05:j?3.45:y.floors===1?3.25:6.15,q=D+T,C=_||j||R,W=j||R||_||G||P,B=W?t:n;if(vo(B,P?c:C?B:s,w,E-.45,q,y.holes??[],E),W&&bs(n,w,E-.45,q,.14),P){const H=Zo(w,!0);for(let N=0;N<H.length;N++){const V=H[N],U=H[(N+1)%H.length];re(t,V,U,.34,q-.05,q+.7),ze(t,V,U,.4,q+.7,q+.7,.07);const Q=U[0]-V[0],ct=U[1]-V[1],wt=Math.hypot(Q,ct);if(wt<4.5)continue;const pt=Q/wt,qt=ct/wt,Nt=ct/wt,$t=-Q/wt,i0=Math.min(y.floors,10),xt=1.25,n0=Math.max(2,Math.floor((wt-1.2)/3.8)),d0=(wt-1.2)/n0;for(let Et=1;Et<i0;Et++){const yt=D+Et*3.05;gt(t,(V[0]+U[0])*.5+Nt*(xt*.5),(V[1]+U[1])*.5+$t*(xt*.5),pt,qt,wt-.5,xt,yt-.2,yt+.04),gt(c,(V[0]+U[0])*.5+Nt*(xt*.5),(V[1]+U[1])*.5+$t*(xt*.5),pt,qt,wt-.65,xt-.08,yt-.23,yt-.195);const f0=V[0]+pt*.45+Nt*(xt-.06),Zt=V[1]+qt*.45+$t*(xt-.06),Ct=U[0]-pt*.45+Nt*(xt-.06),Qt=U[1]-qt*.45+$t*(xt-.06);jt(m,I0(f0,yt+1.04,Zt),I0(Ct,yt+1.04,Qt),.022,.022,5),jt(m,I0(f0,yt+.12,Zt),I0(Ct,yt+.12,Qt),.015,.015,5);const Ft=Math.max(4,Math.floor((wt-.9)/.55));for(let O=0;O<=Ft;O++){const X=O/Ft,K=nt(f0,Ct,X),et=nt(Zt,Qt,X);jt(m,I0(K,yt+.04,et),I0(K,yt+1.04,et),.011,.011,4)}for(let O=0;O<=n0;O++){const X=.6+O*d0;if(gt(t,V[0]+pt*X+Nt*(xt*.48),V[1]+qt*X+$t*(xt*.48),pt,qt,.18,xt*.92,yt+.04,yt+2.86),O<n0){const K=.6+(O+.5)*d0,et=V[0]+pt*K,mt=V[1]+qt*K,Z=d0*.72;gt(c,et+Nt*.016,mt+$t*.016,pt,qt,d0-.2,.032,yt+.04,yt+2.8),gt(d,et+Nt*.03,mt+$t*.03,pt,qt,Z,.036,yt+.06,yt+2.26),gt(l,et+Nt*.052,mt+$t*.052,pt,qt,Z-.08,.024,yt+.1,yt+2.22),gt(h,et+Nt*.066,mt+$t*.066,pt,qt,Z+.04,.045,yt+2.2,yt+2.27);for(const ut of[-.5,0,.5])gt(h,et+pt*(ut*Z)+Nt*.066,mt+qt*(ut*Z)+$t*.066,pt,qt,.05,.045,yt+.08,yt+2.22)}}}}}else{const H=Zo(w,!0);if(C)for(let N=0;N<H.length;N++){const V=H[N],U=H[(N+1)%H.length];re(t,V,U,.28,q-.05,q+.34),ze(t,V,U,.34,q+.34,q+.34,.07)}else u3(s,a,w,q,y.holes??[]);for(let N=0;N<H.length;N++){if(_&&(N===4||N===8||N===19)||G&&(N===0||N===6)||j||R)continue;const V=H[N],U=H[(N+1)%H.length],Q=U[0]-V[0],ct=U[1]-V[1],wt=Math.hypot(Q,ct);if(wt<3.6)continue;const pt=(V[0]+U[0])*.5,qt=(V[1]+U[1])*.5;if(pt<-122||pt>34||qt<-75||qt>92)continue;const Nt=Q/wt,$t=ct/wt,i0=ct/wt,xt=-Q/wt,n0=ht(pt,qt),d0=Math.min(3,Math.max(1,Math.floor((wt-1.2)/3.4)));for(let Et=0;Et<d0;Et++){const yt=(Et+.5)/d0,f0=nt(V[0],U[0],yt),Zt=nt(V[1],U[1],yt),Ct=ht(f0,Zt);Ar(e,o,f0,Zt,Nt,$t,i0,xt,Ct+1.05,1.05,1.2,!0),y.floors>=2&&Ar(e,o,f0,Zt,Nt,$t,i0,xt,Ct+3.95,1.05,1.2,!0)}wt>5&&N===0&&xs(e.base.timberDark,e.base.ceramicWhite,o,V[0]+Nt*.75,V[1]+$t*.75,Nt,$t,i0,xt,n0+1.55,.24,.18,.025)}if(j){const N=H[0],V=H[1],U=V[0]-N[0],Q=V[1]-N[1],ct=Math.hypot(U,Q)||1,wt=U/ct,pt=Q/ct,qt=Q/ct,Nt=-U/ct;{const $t=nt(N[0],V[0],.84),i0=nt(N[1],V[1],.84),xt=ht($t,i0),n0=1.02,d0=2.08;gt(d,$t+qt*.02,i0+Nt*.02,wt,pt,n0+.08,.04,xt-.05,xt+d0+.04),gt(u,$t+qt*.036,i0+Nt*.036,wt,pt,n0,.04,xt,xt+d0);for(const Et of[-.46,0,.46])gt(h,$t+wt*(Et*n0)+qt*.056,i0+pt*(Et*n0)+Nt*.056,wt,pt,.045,.018,xt+.02,xt+d0-.02);gt(m,$t-wt*.36+qt*.068,i0-pt*.36+Nt*.068,wt,pt,.03,.035,xt+.98,xt+1.12),xs(e.base.ironBlack,e.base.ceramicWhite,o,$t-wt*.72,i0-pt*.72,wt,pt,qt,Nt,xt+1.56,.22,.16,.02),gt(d,$t-wt*.72+qt*.08,i0-pt*.72+Nt*.08,wt,pt,.14,.14,xt+1.78,xt+2.04)}{const $t=nt(N[0],V[0],.48),i0=nt(N[1],V[1],.48);Ws(e,o,$t,i0,wt,pt,qt,Nt,ht($t,i0)+1.02,1.56,1.16,.16);const xt=nt(N[0],V[0],.16),n0=nt(N[1],V[1],.16);Ws(e,o,xt,n0,wt,pt,qt,Nt,ht(xt,n0)+1.04,.9,1.08,.24)}{const $t=nt(N[0],V[0],.52)-qt*1.4,i0=nt(N[1],V[1],.52)-Nt*1.4,xt=2.45;gt(t,$t,i0,wt,pt,3.6,3.2,q-.1,q+xt,D),gt(n,$t,i0,wt,pt,3.3,2.9,q-.1,q+xt-.08,D),gt(t,$t,i0,wt,pt,3.74,3.34,q+xt,q+xt+.07,D),Ws(e,o,$t+qt*1.6,i0+Nt*1.6,wt,pt,qt,Nt,q+.72,.78,1.02,.32)}if(H.length>=8){const $t=H[7],i0=H[0],xt=i0[0]-$t[0],n0=i0[1]-$t[1],d0=Math.hypot(xt,n0)||1,Et=xt/d0,yt=n0/d0,f0=n0/d0,Zt=-xt/d0,Ct=($t[0]+i0[0])*.5,Qt=($t[1]+i0[1])*.5;Ws(e,o,Ct,Qt,Et,yt,f0,Zt,ht(Ct,Qt)+1.05,1.15,1.12,.22)}}if(R)for(let N=0;N<H.length;N++){const V=H[N],U=H[(N+1)%H.length],Q=U[0]-V[0],ct=U[1]-V[1],wt=Math.hypot(Q,ct);if(wt<3)continue;const pt=Q/wt,qt=ct/wt,Nt=ct/wt,$t=-Q/wt;if(Nt<.25&&$t>-.25)continue;const i0=(V[0]+U[0])*.5,xt=(V[1]+U[1])*.5,n0=ht(i0,xt);Ws(e,o,i0,xt,pt,qt,Nt,$t,n0+3.85,1.05,1.18,.24)}if(G){const N=vs.southGableWall,[V,U]=N.wallStart,[Q,ct]=N.wallEnd,wt=Q-V,pt=ct-U,qt=Math.hypot(wt,pt)||1,Nt=wt/qt,$t=pt/qt,i0=pt/qt,xt=-wt/qt,n0=-i0,d0=-xt,Et=o(e.base.painted),yt=N.window,f0=nt(V,Q,yt.t),Zt=nt(U,ct,yt.t),Ct=ht(f0,Zt),Qt=yt.width*.5,Ft=Ct+yt.sillHeight,O=Ct+yt.springHeight,X=yt.archTopHeight-yt.springHeight,K=10;for(let Z=0;Z<K;Z++){const ut=-Qt+yt.width*Z/K,It=-Qt+yt.width*(Z+1)/K,bt=(ut+It)*.5,zt=It-ut+.004,Gt=bt/Qt,Yt=O+X*Math.sqrt(Math.max(0,1-Gt*Gt));gt(l,f0+Nt*bt+i0*.015,Zt+$t*bt+xt*.015,Nt,$t,zt,.03,Ft+.01,Yt);const Lt=Qt+.07,s0=bt/Lt,o0=O+(X+.08)*Math.sqrt(Math.max(0,1-s0*s0));gt(t,f0+Nt*bt+i0*.025,Zt+$t*bt+xt*.025,Nt,$t,zt+.012,.05,Yt,o0)}gt(t,f0+i0*.045,Zt+xt*.045,Nt,$t,yt.width+.14,.09,Ft-.05,Ft+.01);const et=yt.grilleDepth,mt=O+.04;for(let Z=0;Z<yt.verticalBars;Z++){const ut=nt(-Qt,Qt,Z/(yt.verticalBars-1)),It=f0+Nt*ut+i0*et,bt=Zt+$t*ut+xt*et;jt(d,I0(It,Ft+.01,bt),I0(It,mt,bt),.01,.01,6)}for(let Z=0;Z<yt.horizontalBars;Z++){const ut=nt(Ft+.06,mt-.06,Z/(yt.horizontalBars-1));jt(d,I0(f0-Nt*(Qt+.015)+i0*et,ut,Zt-$t*(Qt+.015)+xt*et),I0(f0+Nt*(Qt+.015)+i0*et,ut,Zt+$t*(Qt+.015)+xt*et),.011,.011,6)}for(const Z of[-1,1])for(const ut of[Ft+.12,mt-.1]){const It=f0+Nt*(Z*Qt),bt=Zt+$t*(Z*Qt);jt(d,I0(It,ut,bt),I0(It+i0*et,ut,bt+xt*et),.009,.009,5)}{const Z=nt(V,Q,.91),ut=nt(U,ct,.91),It=ht(Z,ut),bt=It+.44,zt=It+1.04;gt(Et,Z+i0*.011,ut+xt*.011,Nt,$t,.44,.022,bt-.01,zt+.01),gt(d,Z+i0*.014,ut+xt*.014,Nt,$t,.38,.024,bt+.025,zt-.025),gt(Et,Z+i0*.018,ut+xt*.018,Nt,$t,.35,.028,bt+.038,zt-.038),gt(m,Z-Nt*.12+i0*.033,ut-$t*.12+xt*.033,Nt,$t,.03,.01,(bt+zt)*.5-.028,(bt+zt)*.5+.028)}{const Z=N.downpipe,ut=nt(V,Q,Z.t)+i0*Z.offsetFromWall,It=nt(U,ct,Z.t)+xt*Z.offsetFromWall,bt=ht(ut,It);jt(Et,I0(ut,bt+Z.bottomHeight,It),I0(ut,bt+Z.topHeight,It),Z.radius,Z.radius,10),jt(Et,I0(ut,bt+Z.topHeight-.1,It),I0(ut,bt+Z.topHeight+.02,It),Z.radius*1.15,Z.radius*1.55,10);for(const zt of[.14,.52,.88]){const Gt=bt+nt(Z.bottomHeight,Z.topHeight,zt);jt(Et,I0(ut,Gt-.015,It),I0(ut,Gt+.015,It),Z.radius*1.18,Z.radius*1.18,10)}}for(let ut=0;ut<6;ut++){const It=[nt(V,Q,ut/6)+i0*.015,nt(U,ct,ut/6)+xt*.015],bt=[nt(V,Q,(ut+1)/6)+i0*.015,nt(U,ct,(ut+1)/6)+xt*.015],zt=ht(It[0],It[1]),Gt=ht(bt[0],bt[1]);re(i,It,bt,.03,zt-.06,zt+.14,Gt-.06,Gt+.14,Math.min(zt,Gt))}{const Z=[V+n0*.14,U+d0*.14],ut=[Q+n0*.14,ct+d0*.14];ze(t,Z,ut,.34,q+.06,q+.06,.14);const It=Math.floor((qt-.6)/.22);for(let bt=0;bt<=It;bt++){const zt=.04+.92*(bt/Math.max(1,It)),Gt=nt(V,Q,zt),Yt=nt(U,ct,zt);jt(a,I0(Gt+n0*.24,q+.14,Yt+d0*.24),I0(Gt+n0*.95,q+.34,Yt+d0*.95),.085,.08,6)}}{const Z=nt(V,Q,.56)+n0*1.15,ut=nt(U,ct,.56)+d0*1.15,It=q-.05,bt=q+1.08;gt(t,Z,ut,Nt,$t,1.18,.64,It,bt,D),gt(n,Z,ut,Nt,$t,.9,.36,It,bt-.08,D),gt(t,Z,ut,Nt,$t,1.24,.7,bt-.08,bt+.04,D);const zt=bt+.04,Gt=zt+.36,Yt=.44,Lt=.52;gt(d,Z,ut,Nt,$t,Yt*.62,Lt*.78,zt,zt+.22);const s0=6;for(let o0=0;o0<s0;o0++){const Ut=o0/s0,t0=(o0+1)/s0,w0=(Ut+t0)*.5,x0=Yt*(1-w0*.85),V0=nt(zt,Gt,Ut),G0=nt(zt,Gt,t0)+.015;for(const Jt of[-1,1]){const a0=Jt*(x0*.5);gt(a,Z+Nt*a0,ut+$t*a0,Nt,$t,.075,Lt,V0,G0)}}jt(a,I0(Z-n0*(Lt*.52),Gt+.02,ut-d0*(Lt*.52)),I0(Z+n0*(Lt*.52),Gt+.02,ut+d0*(Lt*.52)),.055,.055,6)}{const Z=ae(136.15,-1.9),ut=ae(139.55,-1.9),It=ae(136.15,-4.1),bt=ae(139.55,-4.1),zt=.44,Gt=ht(Z[0],Z[1]),Yt=ht(ut[0],ut[1]),Lt=ht(It[0],It[1]);re(t,Z,ut,.28,Gt-.35,Gt+zt,Yt-.35,Yt+zt,Math.min(Gt,Yt)),ze(t,Z,ut,.34,Gt+zt,Yt+zt,.055),Oe(n,Z,ut,.28,Gt-.35,Gt+zt,Yt-.35,Yt+zt),re(t,Z,It,.28,Gt-.35,Gt+zt,Lt-.35,Lt+zt,Math.min(Gt,Lt)),ze(t,Z,It,.34,Gt+zt,Lt+zt,.055),Oe(n,Z,It,.28,Gt-.35,Gt+zt,Lt-.35,Lt+zt);const s0=Math.min(Gt,Yt,Lt)+zt-.04;vo(f,f,[Z,ut,bt,It],s0-.35,s0);const[o0,Ut]=vs.junctionLantern.at,t0=ht(o0,Ut);gt(t,o0,Ut,Nt,$t,.54,.54,t0-.3,t0+zt+.02,t0),gt(r,o0,Ut,Nt,$t,.28,.28,t0+zt+.01,t0+zt+.06);for(const w0 of[-.1,.1])for(const x0 of[-.1,.1]){const V0=o0+Nt*w0-$t*x0,G0=Ut+$t*w0+Nt*x0;jt(m,I0(V0,t0+zt+.05,G0),I0(V0,t0+zt+.085,G0),.013,.013,6)}}}}}{const y=[-62.95,53.61],w=[-49.77,45.71],g=w[0]-y[0],z=w[1]-y[1],k=Math.hypot(g,z),M=g/k,p=z/k,b=p,S=-M,A=nt(y[0],w[0],.72),E=nt(y[1],w[1],.72),D=ht(A,E),P=2.6,_=.55,G=D+2.05,j=.98;for(const xt of[-1,1]){const n0=A+M*(xt*(j+.24))+b*(_*.5),d0=E+p*(xt*(j+.24))+S*(_*.5);gt(t,n0,d0,M,p,.48,_,D-.3,D+3.2,D)}const R=10;for(let xt=0;xt<R;xt++){const n0=nt(-j,j,xt/R),d0=nt(-j,j,(xt+1)/R),Et=(n0+d0)*.5,yt=G+Math.sqrt(Math.max(0,j*j-Et*Et));gt(t,A+M*Et+b*(_*.5),E+p*Et+S*(_*.5),M,p,d0-n0+.02,_,yt,D+3.2,D)}gt(t,A+b*(_*.52),E+S*(_*.52),M,p,P+.14,_+.1,D+3.18,D+3.3,D),gt(l,A+b*.06,E+S*.06,M,p,1.72,.05,D+.04,D+2.38),gt(h,A+b*.09,E+S*.09,M,p,.07,.06,D+.04,D+2.38),gt(h,A+b*.09,E+S*.09,M,p,1.8,.06,D+2.36,D+2.44);for(const xt of[-1,1])gt(h,A+M*(xt*.88)+b*.09,E+p*(xt*.88)+S*.09,M,p,.07,.06,D+.04,D+2.38);const T=nt(y[0],w[0],.48),q=nt(y[1],w[1],.48),C=ht(T,q);Xn(e,o,"oficinas-board",T,q,b,S,C+2.15,1.35,.92,.032,e.base.timberDark,.035);for(const[xt,n0,d0,Et]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const yt=nt(y[0],w[0],xt),f0=nt(y[1],w[1],xt),Zt=ht(yt,f0);gt(l,yt+b*.03,f0+S*.03,M,p,n0-.14,.04,Zt+d0+.06,Zt+Et-.06),gt(h,yt+b*.05,f0+S*.05,M,p,n0,.06,Zt+Et-.08,Zt+Et),gt(h,yt+b*.05,f0+S*.05,M,p,n0,.06,Zt+d0,Zt+d0+.08);for(const Ct of[-1,1])gt(h,yt+M*(Ct*(n0*.5-.04))+b*.05,f0+p*(Ct*(n0*.5-.04))+S*.05,M,p,.08,.06,Zt+d0,Zt+Et);gt(t,yt+b*.16,f0+S*.16,M,p,n0+.36,.26,Zt+Et+.04,Zt+Et+.16,Zt)}const W=[-49.37,46.04],B=[-45.29,43.53],H=B[0]-W[0],N=B[1]-W[1],V=Math.hypot(H,N),U=H/V,Q=N/V,ct=Q,wt=-U,pt=nt(W[0],B[0],.5),qt=nt(W[1],B[1],.5),Nt=ht(pt,qt);gt(l,pt+ct*.04,qt+wt*.04,U,Q,1.45,.05,Nt+.05,Nt+2.25),gt(h,pt+ct*.06,qt+wt*.06,U,Q,1.55,.06,Nt+2.22,Nt+2.3),gt(h,pt+ct*.06,qt+wt*.06,U,Q,.07,.06,Nt+.05,Nt+2.25),Xn(e,o,"comunidad",pt,qt,ct,wt,Nt+2.86,2.45,.56,.03,e.base.timberDark,.02);const $t=-47.6,i0=35.8;m3(e,o,$t,i0,-.45,-.89,ht($t,i0)+.04)}{const y=bn.frame.origin,w=bn.frame.toward,g=J0(y,[w[0]-y[0],w[1]-y[1]]),z=(P,_)=>rt(g,P,-_),k=g.ax,M=g.az,p=.62,b=1.05,S=bn.wall.thickness,A=bn.wall.pierWidth,E=(P,_)=>{const[G,j]=z(P,_),R=ht(G,j);gt(n,G,j,k,M,A,A,R-.28,R+b,R),gt(n,G,j,k,M,A+.06,A+.06,R+b,R+b+.05)},D=(P,_,G,j,R,T)=>{const q=z(P,_),C=z(G,j);if(Math.hypot(C[0]-q[0],C[1]-q[1])<.15)return;const W=ht(q[0],q[1]),B=ht(C[0],C[1]);re(n,q,C,T,W-.28,W+R,B-.28,B+R,Math.min(W,B)),ze(n,q,C,T+.05,W+R,B+R,.05)};for(const P of bn.patios){const _=P.kind==="verge",G=_?bn.wall.vergeHeight:p,j=_?bn.wall.vergeThickness:S,R="gate"in P&&Array.isArray(P.gate)?P.gate:null;if(R){const[T,q]=R;T-P.s0>.35&&D(P.s0,P.oFront,T-A*.4,P.oFront,G,j),P.s1-q>.35&&D(q+A*.4,P.oFront,P.s1,P.oFront,G,j),E(T,P.oFront),E(q,P.oFront);const C=z(T+A*.45,P.oFront),W=z(q-A*.45,P.oFront),B=Math.min(ht(C[0],C[1]),ht(W[0],W[1]));if(Math.hypot(W[0]-C[0],W[1]-C[1])>.3){re(h,C,W,.045,B+.22,B+.29),re(h,C,W,.045,B+.78,B+.85);const N=7;for(let V=0;V<N;V++){const U=(V+.5)/N,Q=nt(C[0],W[0],U),ct=nt(C[1],W[1],U);gt(u,Q,ct,k,M,.065,.032,B+.06,B+.96)}}}else D(P.s0,P.oFront,P.s1,P.oFront,G,j);if(_||(E(P.s0,P.oFront),E(P.s1,P.oFront)),P.northWall&&D(P.s0,P.oFront,P.s0,P.oBack,p+.25,S),P.southWall&&D(P.s1,P.oFront,P.s1,P.oBack,p+.25,S),P.bench&&R){const T=R[0]>(P.s0+P.s1)*.5?P.s0+1.35:P.s1-1.35,[q,C]=z(T,P.oFront-.55),W=ht(q,C);gt(n,q,C,k,M,1.15,.42,W-.22,W+.46,W),gt(v,q,C,k,M,1.18,.44,W+.46,W+.5)}}}}function P3(e,o){const t=o(d3());w3(e,o,t),g3(e,o),x3(e,o,t),b3(e,o,t),y3(e,o,t),M3(e,o,t),k3(e,o,t),z3(e,o,t),S3(e,o,t)}const Wi=()=>_0({key:"e1-clay",surface:ii+`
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
}`});function Dn(e,o,t,n,s){(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2])>=0?e.quad(o,t,n,s):e.quad(o,s,n,t)}function y1(e,o,t,n,s,a,c,i,l){(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2])>=0?e.quadUV(o,t,n,s,a,c,i,l):e.quadUV(o,s,n,t,a,l,i,c)}function ps(e,o,t,n,s,a,c,i,l,h){const u=oa(o,t,s);u[0]*h[0]+u[1]*h[1]+u[2]*h[2]>=0?e.quadUV(o,t,n,s,a,c,i,l):e.quadUV(o,s,n,t,a,l,i,c)}function Ae(e,o,t,n){const[s,a,c,i]=o,h=(a[2]-s[2])*(i[0]-s[0])-(a[0]-s[0])*(i[2]-s[2])>=0?[s,a,c,i]:[s,i,c,a],u=Math.min(h[0][1],h[1][1],h[2][1],h[3][1]),v=n!==void 0?Math.min(n,u-.02):void 0;lo(e,h,Math.max(.02,t),v)}function _c(e,o,t,n,s,a,c){const i=(t[2]-o[2])*(n[0]-o[0])-(t[0]-o[0])*(n[2]-o[2]);if(Math.abs(i)<1e-8)return;const[l,h,u,v,d,r]=i>0?[o,t,n,s,a,c]:[o,n,t,s,c,a],m=oa(l,h,u),f=e.vertex(l,m,v[0],v[1]),x=e.vertex(h,m,d[0],d[1]),y=e.vertex(u,m,r[0],r[1]);e.tri(f,x,y)}function Ka(e,o,t,n){if(e.length<3)return[];const s=[],a=c=>n?c[o]>=t-1e-9:c[o]<=t+1e-9;for(let c=0;c<e.length;c++){const i=e[c],l=e[(c+e.length-1)%e.length],h=a(i),u=a(l);if(h!==u){const v=i[o]-l[o],d=Math.abs(v)>1e-12?(t-l[o])/v:0,r=o===0?1:0,m=[0,0];m[o]=t,m[r]=l[r]+d*(i[r]-l[r]),s.push(m)}h&&s.push(i)}return s}function Je(e,o,t,n,s=[],a=(c,i)=>[c,i]){const c=f=>f.length>1&&f[0][0]===f[f.length-1][0]&&f[0][1]===f[f.length-1][1]?f.slice(0,-1):[...f],i=c(o);if(i.length<3)return;const l=s.map(c).filter(f=>f.length>=3),h=[...i,...l.flat()],u=Ss.triangulateShape(i.map(([f,x])=>new je(f,x)),l.map(f=>f.map(([x,y])=>new je(x,y)))),[v,d]=Uc(i),r=Math.floor(v/t)*t,m=Math.floor(d/t)*t;for(const[f,x,y]of u){const w=[h[f],h[x],h[y]],g=Math.min(w[0][0],w[1][0],w[2][0]),z=Math.max(w[0][0],w[1][0],w[2][0]),k=Math.min(w[0][1],w[1][1],w[2][1]),M=Math.max(w[0][1],w[1][1],w[2][1]),p=Math.floor((g-r)/t),b=Math.floor((z-r)/t),S=Math.floor((k-m)/t),A=Math.floor((M-m)/t);for(let E=p;E<=b;E++){const D=r+E*t,P=D+t;let _=Ka(w,0,D,!0);if(_=Ka(_,0,P,!1),!(_.length<3))for(let G=S;G<=A;G++){const j=m+G*t,R=j+t;let T=Ka(_,1,j,!0);if(T=Ka(T,1,R,!1),T.length<3)continue;const q=[T[0][0],n(T[0][0],T[0][1]),T[0][1]],C=a(T[0][0],T[0][1]);for(let W=1;W+1<T.length;W++){const B=T[W],H=T[W+1],N=[B[0],n(B[0],B[1]),B[1]],V=[H[0],n(H[0],H[1]),H[1]];_c(e,q,N,V,C,a(B[0],B[1]),a(H[0],H[1]))}}}}}function Qe(e,o,t,n,s,a,c,i,l,h){const u=Math.max(1,Math.ceil(Math.abs(n-t)/c)),v=Math.max(1,Math.ceil(Math.abs(a-s)/i));for(let d=0;d<u;d++){const r=nt(t,n,d/u),m=nt(t,n,(d+1)/u);for(let f=0;f<v;f++){const x=nt(s,a,f/v),y=nt(s,a,(f+1)/v),[w,g]=rt(o,r,x),[z,k]=rt(o,r,y),[M,p]=rt(o,m,y),[b,S]=rt(o,m,x),A=[w,l(w,g),g],E=[z,l(z,k),k],D=[M,l(M,p),p],P=[b,l(b,S),S],_=h?h(r,x,w,g):[r,x],G=h?h(r,y,z,k):[r,y],j=h?h(m,y,M,p):[m,y],R=h?h(m,x,b,S):[m,x];y1(e,A,E,D,P,_,G,j,R)}}}function Ca(e,o,t=!1){const n=[],s=t?e.length:e.length-1;let a=0;for(let c=0;c<s;c++){const i=e[c],l=e[(c+1)%e.length],h=Math.hypot(l[0]-i[0],l[1]-i[1]);if(h<1e-5)continue;const u=Math.max(1,Math.ceil(h/o));for(let v=0;v<u;v++){const d=v/u;n.push({p:[nt(i[0],l[0],d),nt(i[1],l[1],d)],s:a+h*d})}a+=h}return!t&&e.length>0&&n.push({p:e[e.length-1],s:a}),n}function q1(e,o){const t=e.length,n=[];for(let s=0;s<t;s++){const a=e[o?(s-1+t)%t:Math.max(0,s-1)],c=e[s],i=e[o?(s+1)%t:Math.min(t-1,s+1)];let l=c[0]-a[0],h=c[1]-a[1];const u=Math.hypot(l,h);u>1e-6&&(l/=u,h/=u);let v=i[0]-c[0],d=i[1]-c[1];const r=Math.hypot(v,d);r>1e-6&&(v/=r,d/=r);let m=u>1e-6&&r>1e-6?l+v:r>1e-6?v:l,f=u>1e-6&&r>1e-6?h+d:r>1e-6?d:h;const x=Math.hypot(m,f)||1;m/=x,f/=x;const y=-f,w=m;let g=1;if(u>1e-6&&r>1e-6){const z=-h,k=l,M=y*z+w*k;g=M>.35?Fe(1/M,1,1.4):1.4}n.push({nx:y,nz:w,scale:g})}return n}function Er(e,o,t,n,s,a,c,i=0,l){const h=Ca(o,s,!1);if(h.length<2)return;const u=q1(h.map(r=>r.p),!1),v=[];for(let r=0;r<=a;r++)v.push(nt(-t,n,r/a));const d=h.map((r,m)=>{const f=u[m];return v.map(x=>{const y=r.p[0]+f.nx*x*f.scale,w=r.p[1]+f.nz*x*f.scale;return[y,c(y,w),w]})});for(let r=0;r+1<d.length;r++){const m=h[r].s,f=h[r+1].s;for(let x=0;x<a;x++){const y=v[x],w=v[x+1];y1(e,d[r][x],d[r][x+1],d[r+1][x+1],d[r+1][x],[m,y],[m,w],[f,w],[f,y])}if(i>0){const x=l??e,y=d[r][0],w=d[r+1][0],g=u[r],z=[-g.nx,0,-g.nz];ps(x,[y[0],y[1]-i,y[2]],[w[0],w[1]-i,w[2]],w,y,[m,0],[f,0],[f,i],[m,i],z);const k=d[r][a],M=d[r+1][a],p=[g.nx,0,g.nz];ps(x,[k[0],k[1]-i,k[2]],[M[0],M[1]-i,M[2]],M,k,[m,0],[f,0],[f,i],[m,i],p)}}}function Ci(e,o){const t=o.length;if(t<3)return;const n=o.map(({left:s,right:a,base:c,top:i})=>{const l=Math.max(i,c+.04);return[[s[0],c,s[1]],[s[0],l,s[1]],[a[0],l,a[1]],[a[0],c,a[1]]]});for(let s=0;s<t;s++){const a=n[s],c=n[(s+1)%t];for(let i=0;i<4;i++){const l=(i+1)%4;e.quad(a[i],a[l],c[l],c[i])}}}function Wo(e,o,t,n,s,a,c,i=.85){const l=Ca(o,i,c);if(l.length<(c?3:2))return;const h=l.map(r=>r.p),u=q1(h,c),v=t*.5,d=h.map((r,m)=>{const f=u[m],x=f.nx*v*f.scale,y=f.nz*v*f.scale,w=[r[0]-x,r[1]-y],g=[r[0]+x,r[1]+y],z=a(w[0],w[1]),k=a(g[0],g[1]),M=Math.min(z,k)-s,p=Math.max(Math.max(z,k)+n,M+.04);return{left:w,right:g,base:M,top:p}});c?Ci(e,d):zs(e,d)}function Dr(e,o,t,n,s,a){for(let c=0;c<a;c++){const i=c/a*Math.PI*2,l=(c+1)/a*Math.PI*2,h=Math.cos(i),u=Math.sin(i),v=Math.cos(l),d=Math.sin(l);for(let r=0;r+1<s.length;r++){const[m,f]=s[r],[x,y]=s[r+1];if(Math.hypot(x-m,y-f)<1e-5)continue;const w=[o+m*h,t+f,n+m*u],g=[o+x*h,t+y,n+x*u],z=[o+x*v,t+y,n+x*d],k=[o+m*v,t+f,n+m*d];if(m<1e-5&&x>1e-5){const M=oa(w,z,g),p=e.vertex(w,M,0,f),b=e.vertex(z,M,l*x,y),S=e.vertex(g,M,i*x,y);e.tri(p,b,S)}else if(x<1e-5&&m>1e-5){const M=oa(w,g,k),p=e.vertex(w,M,i*m,f),b=e.vertex(g,M,0,y),S=e.vertex(k,M,l*m,f);e.tri(p,b,S)}else e.quadUV(w,g,z,k,[i*m,f],[i*x,y],[l*x,y],[l*m,f])}}}function jr(e,o,t,n,s,a){const c=[0,1,0],i=e.vertex([o,t,n],c,o,n),l=e.vertexCount;for(let h=0;h<a;h++){const u=h/a*Math.PI*2,v=o+Math.cos(u)*s,d=n+Math.sin(u)*s;e.vertex([v,t,d],c,v,d)}for(let h=0;h<a;h++){const u=(h+1)%a;e.tri(i,l+u,l+h)}}function so(e){const o=ti.surfaces.find(t=>t.id===e);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+e);return o.outline}function nc(e,o){const t=mo(e)<0,n=q1(e,!0),s=t?-1:1;return e.map((a,c)=>[a[0]+n[c].nx*o*s*n[c].scale,a[1]+n[c].nz*o*s*n[c].scale])}function Ko(e,o,t,n,s){const a=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(a.length<3)return;const c=mo(a)<0,i=Ca(a,t,!0),l=i.length;for(let h=0;h<l;h++){const u=i[h].p,v=i[(h+1)%l].p,d=v[0]-u[0],r=v[1]-u[1],m=Math.hypot(d,r);if(m<1e-5)continue;const f=c?1:-1,x=[-r/m*f,0,d/m*f],y=n(u[0],u[1]),w=n(v[0],v[1]),g=i[h].s,z=h+1<l?i[h+1].s:g+m;ps(e,[u[0],y-s,u[1]],[v[0],w-s,v[1]],[v[0],w,v[1]],[u[0],y,u[1]],[g,0],[z,0],[z,s],[g,s],x)}}function I3(e,o,t){if(We(e,o,t))return 0;let n=1/0;const s=t.length;for(let a=0;a<s;a++){const c=t[a],i=t[(a+1)%s];n=Math.min(n,Vc(e,o,c[0],c[1],i[0],i[1]))}return n}function _3(e){const[o,t]=zn(e,0),n=Zn.cx,s=Zn.cz;for(let a=0;a+1<$n.length;a++){const[c,i]=$n[a],[l,h]=$n[a+1],u=l-c,v=h-i,d=n*v-s*u;if(Math.abs(d)<1e-9)continue;const r=((c-o)*v-(i-t)*u)/d,m=((c-o)*s-(i-t)*n)/d;if(m>=-1e-4&&m<=1+1e-4)return r}return 8}function A3(e,o,t){const n=Wi(),s=Ra.every(([a,c])=>Number.isFinite(a)&&Number.isFinite(c))?Ra:yn.centreRowPalms.items.map(a=>a.at);{const a=o(n),c=o(e.base.junctionStone),i=o(e.base.ironBlack),l=o(e.concrete),h=o(e.base.lawn),u=g=>g<=134.58?-.95:g<=135.8?nt(-.95,-2.18,gn(134.58,135.8,g)):g<=140.1?-2.18:nt(-2.18,-2.02,gn(140.1,140.5,g)),v=g=>g<=134?.95:g<=135.8?nt(.95,2.02,gn(134,135.8,g)):g<=140.1?2.02:nt(2.02,1.9,gn(140.1,140.5,g)),d=g=>nt(0,.006,gn(123,124.2,g)),r=(g,z,k=0)=>{const[M,p]=ae(g,z);return[M,ht(M,p)+k,p]},m=[],f=(g,z,k)=>{const M=Math.max(1,Math.ceil((z-g)/k));for(let p=0;p<M;p++)m.push(nt(g,z,p/M))};f(123,134,.5),f(134,134.58,.3),f(134.58,135.8,.3),f(135.8,140.1,.45),f(140.1,140.5,.25),m.push(140.5);for(let g=0;g+1<m.length;g++){const z=m[g],k=m[g+1],M=u(z),p=v(z),b=u(k),S=v(k),A=d(z),E=d(k),D=[M,M*.5,0,p*.5,p],P=[b,b*.5,0,S*.5,S];for(let T=0;T<4;T++)Dn(a,r(z,D[T],A),r(z,D[T+1],A),r(k,P[T+1],E),r(k,P[T],E));const _=r(z,M,A),G=r(k,b,E),j=r(z,p,A),R=r(k,S,E);a.quad([G[0],G[1]-.45,G[2]],[_[0],_[1]-.45,_[2]],_,G),a.quad([j[0],j[1]-.45,j[2]],[R[0],R[1]-.45,R[2]],R,j)}{const z=d(140.5),k=r(140.5,u(140.5),z),M=r(140.5,v(140.5),z);a.quad([M[0],M[1]-.45,M[2]],[k[0],k[1]-.45,k[2]],k,M)}const x=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const g of x)for(let z=0;z<g.segs;z++){const k=nt(g.o0,g.o1,z/g.segs),M=nt(g.o0,g.o1,(z+1)/g.segs);Ae(c,[r(g.s0,k,.011),r(g.s0,M,.011),r(g.s1,M,.011),r(g.s1,k,.011)],.04)}const y=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const g of y){const z=g.ls*.5,k=g.lo*.5;Ae(i,[r(g.s-z,g.o-k,.012),r(g.s-z,g.o+k,.012),r(g.s+z,g.o+k,.012),r(g.s+z,g.o-k,.012)],.03);const M=z-.035,p=k-.035,b=g.kind==="concrete"?l:i,S=g.kind==="concrete"?.015:.014;Ae(b,[r(g.s-M,g.o-p,S),r(g.s-M,g.o+p,S),r(g.s+M,g.o+p,S),r(g.s+M,g.o-p,S)],.025)}const w=(g,z,k,M,p,b)=>{for(let S=0;S<p;S++){const A=nt(g,z,S/p),E=nt(g,z,(S+1)/p);for(let D=0;D<b;D++){const P=nt(k,M,D/b),_=nt(k,M,(D+1)/b);Dn(h,r(A,P,.004),r(A,_,.004),r(E,_,.004),r(E,P,.004))}}};w(123,125.95,-4.85,-.95,4,4),w(125.95,134.58,-11.45,-.95,10,10)}{const a=o(n),c=o(e.base.painted),i=o(e.base.junctionStone),l=o(e.base.lawn),h=o(e.plaster);Er(a,$n,.95,.95,1,2,(w,g)=>ht(w,g)+.003,.45,h);for(const w of C2.flights){if(w.id==="picasso-path-cervantes-steps")continue;const g=w.foot,z=w.toward,k=J0(g,[z[0]-g[0],z[1]-g[1]]),M=0,p=w.risers,[b,S]=rt(k,M,0),[A,E]=rt(k,w.end,0),D=ht(b,S),P=ht(A,E),_=Math.max(.05,P-D),G=Math.min(D,P)-.25,j=-.95,R=w.across[1],T=(N,V,U)=>{const[Q,ct]=rt(k,N,V);return[Q,U,ct]};if(p[0]>M+.02){const N=D+.006;Ae(a,[T(M,j,N),T(M,R,N),T(p[0],R,N),T(p[0],j,N)],.032,N-.032),Ae(c,[T(M,j,N-.032),T(M,R,N-.032),T(p[0],R,N-.032),T(p[0],j,N-.032)],.1,G)}p.forEach((N,V)=>{const U=V+1<p.length?p[V+1]:w.end,[Q,ct]=rt(k,U,(j+R)*.5),wt=D+_*(V+1)/p.length+.008,pt=V+1===p.length?P+.008:Math.max(wt,ht(Q,ct)+.008),qt=pt-.032;Ae(c,[T(N,j,qt),T(N,R,qt),T(U,R,qt),T(U,j,qt)],.1,G);const Nt=Math.min(N+.085,U);Ae(i,[T(N,j,pt),T(N,R,pt),T(Nt,R,pt),T(Nt,j,pt)],.032,qt),U>Nt+.005&&Ae(a,[T(Nt,j,pt),T(Nt,R,pt),T(U,R,pt),T(U,j,pt)],.032,qt)});const q=R,C=.95,W=8,B=Math.max(.1,w.end-M),H=N=>{const V=Fe((N-M)/B,0,1),[U,Q]=rt(k,N,(q+C)*.5),ct=nt(D,P,V);return V<=.001||V>=.999?ct+.006:Math.max(ct,ht(U,Q))+.008};for(let N=0;N<W;N++){const V=nt(M,w.end,N/W),U=nt(M,w.end,(N+1)/W),Q=H(V),ct=H(U);Ae(a,[T(V,q,Q),T(V,C,Q),T(U,C,ct),T(U,q,ct)],.038),Ae(c,[T(V,q,Q-.038),T(V,C,Q-.038),T(U,C,ct-.038),T(U,q,ct-.038)],.1,G)}}const{offset:u,thickness:v,coping:d,below:r}=Ma.wall,m=Ma.lawnBelowPath;for(const[w,g]of Ma.spans){const z=Math.max(2,Math.ceil((g-w)/1)),k=Array.from({length:z+1},(M,p)=>{const b=nt(w,g,p/z),S=_3(b),A=zn(b,S),E=zn(b,u),D=zn(b,u+v),P=zn(b,Math.max(u+v+.3,S-.95)),_=ht(A[0],A[1])-m,G=ht(E[0],E[1]),j=Math.min(G,_)-r,R=Math.max(_,G+.08)+d;return{outer:E,inner:D,edge:P,lawnY:_,footY:j,wallTopY:R}});zs(h,k.map(M=>({left:M.outer,right:M.inner,base:M.footY,top:M.wallTopY})));for(let M=0;M+1<k.length;M++){const p=k[M],b=k[M+1],S=[(p.inner[0]+p.edge[0])*.5,(p.inner[1]+p.edge[1])*.5],A=[(b.inner[0]+b.edge[0])*.5,(b.inner[1]+b.edge[1])*.5];Dn(l,[p.inner[0],p.lawnY,p.inner[1]],[S[0],p.lawnY,S[1]],[A[0],b.lawnY,A[1]],[b.inner[0],b.lawnY,b.inner[1]]),Dn(l,[S[0],p.lawnY,S[1]],[p.edge[0],p.lawnY,p.edge[1]],[b.edge[0],b.lawnY,b.edge[1]],[A[0],b.lawnY,A[1]])}for(const M of[k[0],k[k.length-1]]){const p=Ca([M.inner,M.edge],1,!1).map(S=>S.p),b=q1(p,!1);zs(h,p.map((S,A)=>{const E=b[A].nx*.09,D=b[A].nz*.09,P=Math.min(ht(S[0],S[1]),M.lawnY)-r;return{left:[S[0]-E,S[1]-D],right:[S[0]+E,S[1]+D],base:P,top:Math.max(M.lawnY+d,P+.08)}}))}}const f=so("picasso-west-lawn-strip");Je(l,f,1.5,(w,g)=>ht(w,g)+.04),Wo(h,f,.12,.06,.45,ht,!0,1);const x=so("picasso-west-brick-path"),y=o(e.base.terracotta);Je(y,x,1.5,(w,g)=>ht(w,g)+.012),Ko(y,x,1.5,(w,g)=>ht(w,g)+.012,.45);{const w=[x[1],x[2],x[3]],g=o(e.concrete),z=o(e.base.pot);Wo(g,w,.18,.018,.22,ht,!1,.8);const k=.09,M=.11,p=.094;for(let b=0;b+1<w.length;b++){const S=w[b],A=w[b+1],E=Math.hypot(A[0]-S[0],A[1]-S[1]);if(E<.05)continue;const D=J0(S,[A[0]-S[0],A[1]-S[1]]),P=Math.max(1,Math.floor(E/M));for(let _=0;_<P;_++){const G=(_+.5)*(E/P)-p*.5,j=G+p,R=(T,q)=>{const[C,W]=rt(D,T,q);return[C,ht(C,W)+.03,W]};Ae(z,[R(G,-k),R(G,k),R(j,k),R(j,-k)],.06)}}}}{const a=o(e.asphalt),c=o(e.asphaltStripe),i=o(e.disabledBlue),l=o(e.concrete),h=o(e.plaster),u=o(e.base.soil),v=o(e.base.lawn),d=o(e.base.terracotta);Je(a,Xs,2,(E,D)=>ht(E,D)),Ko(a,Xs,2,(E,D)=>ht(E,D),.45),Je(a,Zs,2,(E,D)=>ht(E,D)-.002),Ko(a,Zs,2,(E,D)=>ht(E,D)-.002,.45);const r=(E,D)=>ht(E,D)+.016,m=.11;for(const[E,D]of[[2,74],[79,97.5]]){Qe(c,Zn,E,D,2.95-m*.5,2.95+m*.5,1.2,.2,r);const P=Math.round((D-E)/2.5);for(let _=0;_<=P;_++){const G=_===P?D:E+_*2.5;Qe(c,Zn,G-m*.5,G+m*.5,2.95-4.8,2.95,.2,1.2,r)}}const[f,x]=go.centreRow.points,y=Math.hypot(x[0]-f[0],x[1]-f[1]),w=J0(f,[x[0]-f[0],x[1]-f[1]]),g=s.map(([E,D])=>S0(w,E,D)[0]),z=(E,D)=>g.some(P=>Math.abs(E-P)<D),k=Math.ceil(y/1);for(let E=0;E<k;E++){const D=nt(0,y,E/k),P=nt(0,y,(E+1)/k);z((D+P)*.5,.65)||Qe(c,w,D,P,-.06,.06,1,.2,r)}const M=Math.floor(y/2.5);for(let E=0;E<=M;E++){const D=Math.min(y,E*2.5);z(D,.85)||(Qe(c,w,D-m*.5,D+m*.5,-4.8,0,.2,1.2,r),Qe(c,w,D-m*.5,D+m*.5,0,4.8,.2,1.2,r))}const[p,b]=go.southRow.points,S=J0(p,[b[0]-p[0],b[1]-p[1]]),A=[0,3.2,6.4,8.9,11.4,14];Qe(c,S,0,14,2.2-m*.5,2.2+m*.5,1,.2,r);for(const E of A)Qe(c,S,E-m*.5,E+m*.5,-2.5,2.2,.2,1.2,r);for(const[E,D]of[[0,3.2],[3.2,6.4]]){const P=(E+D)*.5,_=-.25,G=.68;Qe(i,S,P-G,P+G,_-G,_+G,G,G,r);const j=(C,W)=>ht(C,W)+.02,R=.09;Qe(c,S,P-G-R,P+G+R,_-G-R,_-G,G,.1,j),Qe(c,S,P-G-R,P+G+R,_+G,_+G+R,G,.1,j),Qe(c,S,P-G-R,P-G,_-G,_+G,.1,G,j),Qe(c,S,P+G,P+G+R,_-G,_+G,.1,G,j);const T=(C,W)=>{const[B,H]=rt(S,P-C,_+W);return[B,j(B,H),H]},q=(C,W,B,H)=>{Dn(c,T(C,B),T(W,B),T(W,H),T(C,H))};{const N=T(-.1,.34);for(let V=0;V<8;V++){const U=V/8*Math.PI*2,Q=(V+1)/8*Math.PI*2,ct=T(-.1+Math.cos(U)*.075,.34+Math.sin(U)*.075),wt=T(-.1+Math.cos(Q)*.075,.34+Math.sin(Q)*.075);_c(c,N,ct,wt,[N[0],N[2]],[ct[0],ct[2]],[wt[0],wt[2]])}}q(-.14,-.055,-.04,.23),q(-.08,.16,.07,.145),q(-.14,.21,-.06,.02),Dn(c,T(.14,-.02),T(.22,-.02),T(.34,-.34),T(.26,-.34)),q(.26,.4,-.34,-.265);{const N=115*Math.PI/180,V=348*Math.PI/180,U=12;for(let Q=0;Q<U;Q++){const ct=nt(N,V,Q/U),wt=nt(N,V,(Q+1)/U),pt=Math.cos(ct),qt=Math.sin(ct),Nt=Math.cos(wt),$t=Math.sin(wt);Dn(c,T(-.1+pt*.14,-.17+qt*.14),T(-.1+pt*.22,-.17+qt*.22),T(-.1+Nt*.22,-.17+$t*.22),T(-.1+Nt*.14,-.17+$t*.14))}}}{const G=B=>-.32*Math.sin(Fe((B-1.5)/7,0,1)*Math.PI),j=B=>{const[H,N]=rt(S,B,1.95),V=ht(H,N)+.008,U=2.38+G(B),Q=Math.max(U+.92,3.28),[ct,wt]=rt(S,B,U),[pt,qt]=rt(S,B,Q),Nt=Math.max(ht(ct,wt)+.28,ht(pt,qt)+.16);return{yFoot:V,yTop:Nt}},R=j(2.452),T=j(3.948),q=Math.min(R.yFoot,T.yFoot)-.14,C=(B,H,N,V)=>{const[U,Q]=rt(S,B,H);return[U,nt(V.yFoot,V.yTop,N),Q]},W=4;for(let B=0;B<W;B++){const H=B/W,N=(B+1)/W,V=nt(1.95,3.25,H),U=nt(1.95,3.25,N);Ae(l,[C(2.452,V,H,R),C(2.452,U,N,R),C(3.948,U,N,T),C(3.948,V,H,T)],.14,q)}}{const[E,D]=Ue.binYard.front,P=J0(E,[D[0]-E[0],D[1]-E[1]]);Qe(c,P,5.2,7.3,-2.35,-2.25,1,.1,r),Qe(c,P,7.25,7.35,-2.75,-1.9,.1,.5,r)}{const D=ui,_=D-.24,[G,j]=p1,R=Array.from({length:36},(W,B)=>{const H=B/36*Math.PI*2,N=Math.cos(H),V=Math.sin(H),U=[G+N*D,j+V*D],Q=[G+N*_,j+V*_],ct=ht(U[0],U[1]),wt=ht(Q[0],Q[1]);return{left:U,right:Q,base:Math.min(ct,wt)-.12,top:Math.max(ct,wt)+.18}});Ci(h,R);const T=3,q=(W,B)=>{const H=B/36*Math.PI*2,N=G+Math.cos(H)*W,V=j+Math.sin(H)*W;return[N,ht(N,V)+.14,V]},C=[G,ht(G,j)+.14,j];for(let W=0;W<36;W++){const B=(W+1)%36,H=(_+.02)/T,N=q(H,W),V=q(H,B);_c(u,C,V,N,[G,j],[V[0],V[2]],[N[0],N[2]]);for(let U=1;U<T;U++){const Q=(_+.02)*U/T,ct=(_+.02)*(U+1)/T;Dn(u,q(Q,W),q(ct,W),q(ct,B),q(Q,B))}}}for(const[E,D]of s){const P={ox:E,oz:D,ax:w.ax,az:w.az,cx:w.cx,cz:w.cz},_=.44,G=[rt(P,-_,-_),rt(P,_,-_),rt(P,_,_),rt(P,-_,_)];Wo(h,G,.12,.16,.1,ht,!0,.5);const j=.4,R=ht(E,D)+.13,T=(q,C)=>{const[W,B]=rt(P,q,C);return[W,R,B]};Ae(u,[T(-j,-j),T(-j,j),T(j,j),T(j,-j)],.14)}{const E=so("picasso-gatehouse-island"),D=so("picasso-gatehouse-lawn");Je(d,E,1.5,(_,G)=>ht(_,G)+.15),Wo(h,E,.18,.165,.12,ht,!0,.8),Je(v,D,1.2,(_,G)=>ht(_,G)+.195),Wo(h,D,.14,.215,.08,ht,!0,.8);const P=so("picasso-entry-planter");Je(u,P,1,(_,G)=>ht(_,G)+.22),Wo(h,P,.18,.25,.12,ht,!0,.7)}}{const a=o(e.azulejo),c=o(e.base.terracotta),i=o(e.plaster),l=o(e.base.soil),h=o(e.gravel),u=o(e.base.coping),v=o(e.base.poolTile),[d,r]=go.southRow.points,m=J0(d,[r[0]-d[0],r[1]-d[1]]),f=[-m.cx,0,-m.cz],x=-1.2,y=2.45,w=3.95,g=13.4,z=G=>{const j=Fe((G-1.5)/7,0,1);return-.32*Math.sin(j*Math.PI)},k=G=>{const j=2.38+z(G),R=j+.44,T=Math.max(R+.48,3.28),[q,C]=rt(m,G,j),[W,B]=rt(m,G,R),[H,N]=rt(m,G,T),V=ht(q,C),U=Math.max(V+.28,ht(H,N)+.16),Q=(V+U)*.5;return{c1:j,c2:R,c3:T,x1:q,z1:C,x2:W,z2:B,x3:H,z3:N,y0:V,y1:Q,y2:U}},M=[[x,y,8],[w,g,20]];for(const[G,j,R]of M){for(let T=0;T<R;T++){const q=nt(G,j,T/R),C=nt(G,j,(T+1)/R),W=k(q),B=k(C);ps(a,[W.x1,W.y0-.02,W.z1],[B.x1,B.y0-.02,B.z1],[B.x1,B.y1-.025,B.z1],[W.x1,W.y1-.025,W.z1],[q,0],[C,0],[C,.154],[q,.154],f);const[H,N]=rt(m,q,W.c1-.02),[V,U]=rt(m,C,B.c1-.02);Ae(c,[[H,W.y1,N],[W.x2,W.y1,W.z2],[B.x2,B.y1,B.z2],[V,B.y1,U]],.032),ps(a,[W.x2,W.y1,W.z2],[B.x2,B.y1,B.z2],[B.x2,B.y2-.025,B.z2],[W.x2,W.y2-.025,W.z2],[q,0],[C,0],[C,.154],[q,.154],f);const[Q,ct]=rt(m,q,W.c2-.02),[wt,pt]=rt(m,C,B.c2-.02);Ae(c,[[Q,W.y2,ct],[W.x3,W.y2,W.z3],[B.x3,B.y2,B.z3],[wt,B.y2,pt]],.035)}for(const[T,q]of[[G,G+.06],[j-.06,j]]){const C=k(T),W=k(q),B=Math.min(C.y0,W.y0)-.14,H=(N,V,U)=>{const[Q,ct]=rt(m,N,V);return[Q,U,ct]};Ae(i,[H(T,C.c1+.004,C.y1-.025),H(T,C.c2+.004,C.y1-.025),H(q,W.c2+.004,W.y1-.025),H(q,W.c1+.004,W.y1-.025)],.12,B),Ae(i,[H(T,C.c2+.004,C.y2-.025),H(T,C.c3,C.y2-.025),H(q,W.c3,W.y2-.025),H(q,W.c2+.004,W.y2-.025)],.14,B)}}const p=xo.parterre.corners,b=so("picasso-formal-garden-courtyard"),[S]=S0(m,hn[0][0],hn[0][1]),[A]=S0(m,hn[1][0],hn[1][1]),E=[rt(m,S,3.25),rt(m,A,3.25),b[1],b[0],b[10],b[9],hn[3],hn[4]],D=(G,j)=>{const[R,T]=S0(m,G,j),q=ht(G,j);if(R>=x-.5&&R<=g+.5&&T<5.65){const C=k(Fe(R,x,g)),W=Math.max(.02,C.y2-ht(C.x3,C.z3));return q+nt(W,.02,gn(3.25,5.65,T))}return q+.02};Je(c,E,1.8,D),Ko(c,E,1.8,D,.45),Je(c,b,1.8,(G,j)=>ht(G,j)+.02,[p]),Ko(c,b,1.8,(G,j)=>ht(G,j)+.02,.45);const P=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Wo(i,P,.2,.24,.12,ht,!0,.7),Je(l,nc(P,.08),1,(G,j)=>ht(G,j)+.18);const _=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Wo(i,_,.2,.24,.12,ht,!0,.7),Je(l,nc(_,.08),1,(G,j)=>ht(G,j)+.18),Wo(i,p,xo.parterre.kerb.width,xo.parterre.kerb.height,.14,ht,!0,.9),Je(h,nc(p,xo.parterre.kerb.width*.45),1.5,(G,j)=>ht(G,j)+.04);{const{centre:G,outerRadius:j,rimHeight:R,tierHeight:T}=xo.parterre.fountain,[q,C]=G,W=ht(q,C)+.04,B=j-.2,H=[[j+.04,-.1],[j,R-.06],[j+.05,R-.05],[j+.05,R],[B-.02,R],[B-.02,R-.06],[B,R-.06],[B,.08]];Dr(u,q,W,C,H,32),jr(v,q,W+R-.08,C,B-.01,32),Dr(u,q,W,C,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,T],[0,T]],24),jr(v,q,W+.92,C,.56,24)}}{const a=o(e.asphalt),c=o(e.concrete),i=o(e.laneConcrete),l=o(e.base.junctionStone),h=o(e.base.ironBlack),u=o(e.castIronGrate),v=o(e.base.terracotta),d=[f1[0],...d1];Er(a,d,3.2,3.2,1.5,4,ht,.45),Qe(a,So,0,24,-12,-3,2,2.25,(g,z)=>ht(g,z)-.005,(g,z,k,M)=>[k,M]);const r=so("picasso-hotel-apron");Je(a,r,2,(g,z)=>ht(g,z)-.004),Ko(a,r,2,(g,z)=>ht(g,z)-.004,.45);const m=so("picasso-beach-road-forecourt");Je(a,m,2,(g,z)=>ht(g,z)-.004),Ko(a,m,2,(g,z)=>ht(g,z)-.004,.45);{const g=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],z=(k,M)=>{const[p]=ja(k,M),[b,S]=qe(Fe(p,24,68),7.2);return Math.min(ht(k,M),ht(b,S)+.08)-.007};Je(a,g,1.5,z),Ko(a,g,1.5,z,.55)}const f=so("picasso-service-pavement");Je(c,f,1.2,(g,z)=>ht(g,z)+.12),Ko(c,f,1.2,(g,z)=>ht(g,z)+.12,.48);const x=[f[0],f[14],f[13],f[12]];Wo(l,x,.14,.125,.45,ht,!1,.8);{const g=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],z=[];for(let p=0;p+1<g.length;p++){const[b,S,A,E]=g[p],[D,P,_,G]=g[p+1],j=Math.max(2,Math.ceil((D-b)/1.4));for(let R=0;R<j;R++){const T=R/j,q=(R+1)/j,C=nt(b,D,T),W=nt(b,D,q),B=nt(S,P,T),H=nt(S,P,q),N=nt(A,_,T),V=nt(A,_,q),U=ht(...qe(C,B))+nt(E,G,T),Q=ht(...qe(W,H))+nt(E,G,q),[ct,wt]=qe(C,B),[pt,qt]=qe(W,H),[Nt,$t]=qe(C,N),[i0,xt]=qe(W,V);p===0&&R===0&&z.push([ct,wt]),z.push([pt,qt]),Ae(c,[[Nt,U,$t],[ct,U,wt],[pt,Q,qt],[i0,Q,xt]],.52)}}Wo(l,z,.14,.09,.48,ht,!1,.8);const k=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],M=[];for(let p=0;p+1<k.length;p++){const b=k[p],S=k[p+1],A=Math.hypot(S[0]-b[0],S[1]-b[1]);if(A<.05)continue;const E=J0(b,[S[0]-b[0],S[1]-b[1]]),D=Math.max(2,Math.ceil(A/1.4));for(let P=0;P<D;P++){const _=nt(0,A,P/D),G=nt(0,A,(P+1)/D),[j,R]=rt(E,_,-.78),[T,q]=rt(E,G,-.78),[C,W]=rt(E,_,.3),[B,H]=rt(E,G,.3),N=ht(j,R)+.06,V=ht(T,q)+.06;P===0&&M.push([j,R]),M.push([T,q]),Ae(c,[[C,N,W],[j,N,R],[T,V,q],[B,V,H]],.52)}}Wo(l,M,.14,.07,.48,ht,!1,.8)}{const g=Ue.binStoreDetails.street.ramp,z=.13,k=z+g.width,M=4,p=(b,S,A)=>{const[E,D]=qe(b,S);return[E,ht(E,D)+A,D]};for(let b=0;b<M;b++){const S=nt(g.to,g.from,b/M),A=nt(g.to,g.from,(b+1)/M),E=nt(.01,g.rise,b/M),D=nt(.01,g.rise,(b+1)/M);Ae(c,[p(S,k,E),p(S,z,E),p(A,z,D),p(A,k,D)],.14)}Ae(c,[p(0,k,g.rise),p(0,z,g.rise),p(1.55,z,g.rise),p(1.55,k,g.rise)],.14)}const y=so("picasso-beach-lane-concrete");Je(c,y,1.6,(g,z)=>ht(g,z)-.008),Ko(c,y,1.6,(g,z)=>ht(g,z)-.008,.45),Qe(i,Bs,0,Ns,-1.7,1.7,1,.85,(g,z)=>ht(g,z)+.004,(g,z)=>[g,-z]);{const g=Ns-.55,z=Math.ceil(g/1),k=(M,p,b)=>{const[S,A]=Qo(M,p);return[S,ht(S,A)+b,A]};for(let M=0;M<z;M++){const p=nt(0,g,M/z),b=nt(0,g,(M+1)/z);Ae(c,[k(p,-1.65,.12),k(p,-2.95,.12),k(b,-2.95,.12),k(b,-1.65,.12)],.48)}Wo(l,[Qo(0,-1.65),Qo(g,-1.65)],.14,.125,.45,ht,!1,1)}const w=(g,z,k,M)=>{const p=k*.5,b=M*.5,S=z-p,A=z+p,E=g-b,D=g+b,P=(V,U)=>ht(...Qo(V,U)),[_,G,j,R]=[P(E,S),P(E,A),P(D,S),P(D,A)],T=(V,U,Q)=>{const[ct,wt]=Qo(V,U),pt=(U-S)/(A-S);return[ct,nt(nt(_,G,pt),nt(j,R,pt),(V-E)/(D-E))+Q,wt]},q=.035,C=Math.max(4,Math.round(k/.5));Ae(h,[T(E,A,.008),T(E,S,.008),T(D,S,.008),T(D,A,.008)],.045),Ae(h,[T(E,A,.015),T(E,S,.015),T(E+q,S,.015),T(E+q,A,.015)],.04),Ae(h,[T(D-q,A,.015),T(D-q,S,.015),T(D,S,.015),T(D,A,.015)],.04),Ae(h,[T(E,S+q,.015),T(E,S,.015),T(D,S,.015),T(D,S+q,.015)],.04),Ae(h,[T(E,A,.015),T(E,A-q,.015),T(D,A-q,.015),T(D,A,.015)],.04);const W=S+q,B=A-q,H=E+q,N=D-q;for(let V=0;V<C;V++){const U=nt(W,B,V/C),Q=nt(W,B,(V+1)/C),ct=V/C*k,wt=(V+1)/C*k;y1(u,T(H,U,.016),T(H,Q,.016),T(N,Q,.016),T(N,U,.016),[ct,0],[wt,0],[wt,.5],[ct,.5])}};w(16,0,3.3,.38);{const[g,z]=_n.mouth.grate.centre,[k,M]=S0(Bs,g,z);w(k,-M,_n.mouth.grate.length,_n.mouth.grate.width)}Qe(v,Bs,34.95,Ns,-5.5,6.5,.55,.85,(g,z)=>ht(g,z)-.02,(g,z,k,M)=>[k,M]),Qe(v,Bs,Ns,40,-5.5,6.5,.85,.85,(g,z)=>ht(g,z)+.003,(g,z,k,M)=>[k,M]),Ko(v,[Qo(34.95,5.5),Qo(34.95,-6.5),Qo(40,-6.5),Qo(40,5.5)],1.5,(g,z)=>ht(g,z)-.02,.45)}{const a=o(t),c=[f1[0],...d1],i=[ae(123,0),ae(140.5,0)],l=so("picasso-service-pavement"),h=[Xs,Zs,hn,so("picasso-formal-garden-courtyard"),l,so("picasso-hotel-apron"),so("picasso-beach-road-forecourt"),so("picasso-beach-lane-concrete"),so("picasso-west-lawn-strip"),so("picasso-west-brick-path")],u=(z,k)=>{let M=Math.min(Math.max(0,No(z,k,c)-3.2),Math.max(0,No(z,k,$n)-1),Math.max(0,No(z,k,qa)-3),Math.max(0,No(z,k,i)-2.2));if(M>0){for(const j of h)if(M=Math.min(M,I3(z,k,j)),M===0)break}const p=gn(-112,-118,z)*gn(-32,-38,k),b=nt(.1,.12,p);let S=M<=4?.35:nt(.35,b,gn(4,8,M)),A=ht(z,k);const[E,D]=ja(z,k),P=z>=-15&&z<=12&&k>=45&&k<=78,_=E>=20&&E<=78&&D>=-4&&D<=8;if((P||_)&&(S=Math.max(S,.45),_||D<=9.5)){const[j,R]=qe(Fe(E,20,74),7.5);A=Math.min(A,ht(j,R))}let G=A-S;return k>=100&&z>=10?G=Math.min(G,-2.65):k>=102.5&&z>=-60&&(G=Math.min(G,-2.05)),G},v=ae(123,-6),d=ae(123,3),r=Math.max(-75,ae(123,0)[0]+18),m=[v,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,ao.z0],[ao.x1,ao.z0],[ao.x1,ao.z1],[-84,ao.z1],[-84,34],d];Je(a,m,2,u,[l]);const f=(z,k,M)=>{const p=Ca(z,k,!1),b=(S,A,E,D,P,_,G,j,R)=>{const T=Math.max(P,G),q=Math.max(_,j),C=Math.min(P,G)-.04,W=Math.min(_,j)-.04,H=P+_>=G+j?R:[-R[0],0,-R[2]];ps(a,[S[0],C,S[1]],[A[0],W,A[1]],[A[0],q,A[1]],[S[0],T,S[1]],[E,C],[D,W],[D,q],[E,T],H)};for(let S=0;S+1<p.length;S++){const A=p[S].p,E=p[S+1].p,D=p[S].s,P=p[S+1].s,_=E[0]-A[0],G=E[1]-A[1],j=Math.hypot(_,G);if(j<1e-5)continue;const R=[-G/j,0,_/j],T=u(A[0],A[1]),q=u(E[0],E[1]),C=M(A[0],A[1]),W=M(E[0],E[1]),B=T-C,H=q-W;if(B*H<-1e-6){const N=-B/(H-B),V=[nt(A[0],E[0],N),nt(A[1],E[1],N)],U=nt(D,P,N),Q=nt(T,q,N);b(A,V,D,U,T,Q,C,Q,R),b(V,E,U,P,Q,q,Q,W,R)}else b(A,E,D,P,T,q,C,W,R)}};f([[-145,-35],[-118,-35],v],1,()=>0),f([d,[-84,34],[-84,ao.z1],[r,ao.z1]],1,()=>0);const x=-.27-.014,y=[-6,-5,-4,-3,-2,-1,0,1,2,3],w=y.map(z=>ae(123,z)),g=z=>z<=-5?nt(0,x,Fe(z+6,0,1)):z>=2?nt(x,0,Fe(z-2,0,1)):x;for(let z=0;z+1<y.length;z++){const k=y[z],M=y[z+1],p=w[z],b=w[z+1],S=b[0]-p[0],A=b[1]-p[1],E=Math.hypot(S,A);if(E<1e-5)continue;const D=[-A/E,0,S/E],P=u(p[0],p[1]),_=u(b[0],b[1]),G=g(k),j=g(M),R=P-G,T=_-j,q=(C,W,B,H,N,V,U,Q)=>{const ct=Math.max(N,U),wt=Math.max(V,Q),pt=Math.min(N,U)-.04,qt=Math.min(V,Q)-.04,Nt=N+V>=U+Q?D:[-D[0],0,-D[2]];ps(a,[C[0],pt,C[1]],[W[0],qt,W[1]],[W[0],wt,W[1]],[C[0],ct,C[1]],[B,pt],[H,qt],[H,wt],[B,ct],Nt)};if(R*T<-1e-6){const C=-R/(T-R),W=[nt(p[0],b[0],C),nt(p[1],b[1],C)],B=nt(k,M,C),H=nt(P,_,C);q(p,W,k,B,P,H,G,H),q(W,b,B,M,H,_,H,j)}else q(p,b,k,M,P,_,G,j)}}{const a=o(e.sea),c=-120,i=220,l=106,h=330,u=-2.6,v=1.2,d=12,r=8;for(let m=0;m<d;m++){const f=nt(c,i,m/d),x=nt(c,i,(m+1)/d);for(let y=0;y<r;y++){const w=nt(l,h,y/r),g=nt(l,h,(y+1)/r),z=nt(u,v,y/r),k=nt(u,v,(y+1)/r);y1(a,[f,z,w],[x,z,w],[x,k,g],[f,k,g],[f,w],[x,w],[x,g],[f,g])}}}}const Ne=`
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
`;function G3(e){if(typeof document>"u")return _0({key:`x3-sign-${e}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),t=e==="picasso"||e==="juangris"||e==="comunidad"||e==="90miles";o.width=t?512:256,o.height=t?128:256;const n=o.getContext("2d");if(n)if(e==="picasso"||e==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const c=e==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(c,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let i=64;i<o.width;i+=64)n.beginPath(),n.moveTo(i,8),n.lineTo(i,o.height-8),n.stroke()}else e==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):e==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):e==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):e==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):e==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):e==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):e==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const s=new La(o);s.anisotropy=4,s.needsUpdate=!0;const a=_0({key:`x3-sign-${e}`,uniforms:{uSign:{value:s}},surface:Ne+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return a.name=`x3-sign-${e}`,a}function T3(e){const o=new Map,t=A=>{let E=o.get(A);return E||(E=G3(A),o.set(A,E)),E},n=_0({key:"x3-asphalt",surface:Ne+`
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
}`}),s=_0({key:"x3-stripe",surface:Ne+`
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
}`}),a=_0({key:"x3-blue-paint",surface:Ne+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),c=_0({key:"x3-concrete",surface:Ne+`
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
}`}),i=_0({key:"x3-lane-concrete",surface:Ne+`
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
}`}),l=_0({key:"x3-azulejo",surface:Ne+`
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
}`}),h=_0({key:"x3-gravel",surface:Ne+`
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
}`}),u=_0({key:"x3-bin-dado",surface:Ne+`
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
}`}),v=_0({key:"x3-plaster",surface:Ne+`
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
}`}),d=_0({key:"x3-sandstone",surface:Ne+`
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
}`}),r=_0({key:"x3-red-stripe",surface:Ne+`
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
}`}),m=_0({key:"x3-blue-bollard",surface:Ne+`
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
}`}),f=_0({key:"x3-car-paint",surface:Ne+`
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
}`}),x=_0({key:"x3-car-glass",surface:Ne+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),y=_0({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),w=_0({key:"x3-yellow-bin",surface:Ne+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),g=_0({key:"x3-green-igloo",surface:Ne+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),z=_0({key:"x3-grey-bin",surface:Ne+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),k=_0({key:"x3-maroon-metal",surface:Ne+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),M=_0({key:"x3-foliage",params:{side:qo},translucency:!0,surface:Ne+`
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
}`}),p=_0({key:"x3-sea",surface:`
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
}`}),b=_0({key:"x3-breeze-block",surface:Ne+`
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
}`}),S=_0({key:"x3-cast-grate",surface:Ne+`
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
}`});return{base:e,asphalt:n,asphaltStripe:s,disabledBlue:a,concrete:c,laneConcrete:i,azulejo:l,gravel:h,binDado:u,plaster:v,sandstone:d,redStripe:r,blueBollard:m,carPaint:f,carGlass:x,tyre:y,yellowBin:w,greenIgloo:g,greyBin:z,maroonMetal:k,leaf:M,sea:p,breezeBlock:b,castIronGrate:S,sign:t}}const dt=(e,o,t)=>new at(e,o,t);function E3(e,o,t){let n=t[0],s=1/0;for(let a=0;a+1<t.length;a++){const[c,i]=t[a],[l,h]=t[a+1],u=l-c,v=h-i,d=u*u+v*v,r=d>1e-9?Math.max(0,Math.min(1,((e-c)*u+(o-i)*v)/d)):0,m=c+u*r,f=i+v*r,x=(e-m)*(e-m)+(o-f)*(o-f);x<s&&(s=x,n=[m,f])}return n}function sc(e,o){const[t,n]=E3(e,o,$n);return ht(t,n)-.03}function Ie(e,o,t,n,s,a,c,i,l,h,u){const v=-s,d=n,r=(m,f,x)=>[o+n*m+v*x,f,t+s*m+d*x];e.quad(r(a,h,l),r(c,h,l),r(c,u,l),r(a,u,l)),e.quad(r(c,h,i),r(a,h,i),r(a,u,i),r(c,u,i)),e.quad(r(c,h,l),r(c,h,i),r(c,u,i),r(c,u,l)),e.quad(r(a,h,i),r(a,h,l),r(a,u,l),r(a,u,i)),e.quad(r(a,u,l),r(c,u,l),r(c,u,i),r(a,u,i)),e.quad(r(a,h,i),r(c,h,i),r(c,h,l),r(a,h,l))}function yo(e,o,t){const[n,s,a,c]=o,[i,l,h,u]=t;e.quad(c,a,h,u),e.quad(s,n,i,l),e.quad(a,s,l,h),e.quad(n,c,u,i),e.quad(u,h,l,i),e.quad(n,s,a,c)}function R1(e,o,t,n,s,a,c,i){const l=new at(-Math.sin(t),0,Math.cos(t)).multiplyScalar(s*.5),h=o.clone().add(new at(Math.cos(t)*n,a-c,Math.sin(t)*n)),u=o.clone().lerp(h,.48);u.y+=c*.28,e.seed=i,e.quad(me(o),me(u.clone().add(l)),me(h),me(u.sub(l)))}function Ee(e,o,t,n,s,a,c,i){const l=t.clone().normalize(),h=Math.abs(l.y)>.92?dt(1,0,0):dt(0,1,0),u=l.clone().cross(h).normalize(),v=u.clone().cross(l).normalize(),d=Math.cos(a),r=Math.sin(a),m=u.clone().multiplyScalar(d).addScaledVector(v,r).multiplyScalar(s*.5),f=v.clone().multiplyScalar(d).addScaledVector(u,-r),x=o.clone().addScaledVector(l,n),y=o.clone().addScaledVector(l,n*.48).addScaledVector(f,c);e.seed=i,e.quad(me(o),me(y.clone().add(m)),me(x),me(y.clone().sub(m)))}function M1(e,o,t,n,s,a,c,i,l,h,u){const v=n.clone().addScaledVector(s,a);jt(e,n,v,.011,.004,4);for(let d=0;d<l;d++){const r=.25+.75*d/Math.max(1,l-1),m=n.clone().lerp(v,r),f=d*2.39996+t()*.55,x=c*I(t,.78,1.22),y=i*I(t,.8,1.2),w=x*I(t,.22,.65),g=x*I(t,.16,.44);R1(o,m,f,x,y,w,g,I(t,h,u))}}function wn(e,o,t,n,s,a,c,i=18,l){const h=l??ht(s,a),u=n()*Math.PI*2,v=I(n,.18,.52),d=11;let r=dt(s,h-.18,a);for(let x=1;x<=d;x++){const y=x/d,w=Math.sin(y*Math.PI*.78)*v,g=dt(s+Math.cos(u)*w,h-.18+(c+.18)*y,a+Math.sin(u)*w),z=nt(.29,.145,(x-1)/d)*(x===1?1.12:1),k=nt(.29,.145,y)*(1+.05*(x%2*2-1));jt(e,r,g,z,k,7),r=g}const m=r.clone().add(dt(0,.34,0));jt(e,r.clone().add(dt(0,-.18,0)),m,.21,.16,7);for(let x=0;x<6;x++){const y=x/6*Math.PI*2+n()*.3,w=r.clone().add(dt(Math.cos(y)*.14,-.08,Math.sin(y)*.14)),g=r.clone().add(dt(Math.cos(y)*.44,-.68-n()*.28,Math.sin(y)*.44));jt(e,w,g,.036,.012,4)}const f=r.clone().add(dt(0,.18,0));for(let x=0;x<i;x++){const y=x<5?0:x<12?1:2,w=x*2.39996+n()*.28,g=Math.cos(w),z=Math.sin(w),k=-z,M=g,p=(y===0?1.85:y===1?2.55:2.35)*I(n,.88,1.14),b=y===0?1.35:y===1?.72:.12,S=y===0?-.15:y===1?-.85:-1.55,A=5;let E=f.clone();for(let D=1;D<=A;D++){const P=D/A,_=Math.sin(P*Math.PI*.85)*b+P*P*S,G=f.clone().add(dt(g*p*P,_,z*p*P));jt(o,E,G,nt(.028,.008,(D-1)/A),nt(.028,.005,P),4);const j=D===1?1:2;for(let R=0;R<j;R++){const T=(R+.5)/j,q=(D-1+T)/A;if(q<.16)continue;const C=E.clone().lerp(G,T),W=Math.sin(Math.min(1,(q-.12)/.88)*Math.PI),B=(.36+.44*W)*I(n,.88,1.12),H=.055+.03*W,N=I(n,.55,.88);for(const V of[-1,1]){const U=dt(k*V*.76+g*.48,.24-.55*q,M*V*.76+z*.48).normalize(),Q=C.clone().addScaledVector(U,B*.52);Q.y+=.05;const ct=C.clone().addScaledVector(U,B);ct.y-=B*.36;const wt=dt(g*H*.5,.02,z*H*.5);t.seed=N,t.quad(me(C),me(Q.clone().add(wt)),me(ct),me(Q.clone().sub(wt)))}}E=G}}}function As(e,o,t,n,s,a,c,i=0){const l=ht(s,a)+i,h=1.05*c,u=dt(s,l-.16-i,a),v=dt(s+I(n,-.06,.06),l+h,a+I(n,-.06,.06));jt(e,u,v,.19*c,.15*c,7);const d=13;for(let r=0;r<d;r++){const m=r*2.39996+n()*.25,f=r<4?.88:r<9?.52:.16,x=(.72+n()*.28)*c,y=Math.cos(m),w=Math.sin(m),g=v.clone().add(dt(y*x*Math.cos(f),Math.sin(f)*x,w*x*Math.cos(f)));jt(o,v,g,.022*c,.014*c,4);const z=(.62+n()*.16)*c;for(let k=-3;k<=3;k++){const M=m+k*.26,p=z*(1-Math.abs(k)*.07),b=(.24-Math.abs(k)*.04)*c,S=(.28+Math.abs(k)*.05)*c;R1(t,g,M,p,.095*c,b,S,I(n,.42,.78))}}}function D3(e,o,t,n,s,a,c=.16){const i=ht(n,s),l=i+c,h=dt(n,l+.68,s);jt(e,dt(n,i-.15,s),h,.19,.135,8);const u=dt(n,l+a,s);jt(o,h.clone().add(dt(0,-.06,0)),u,.115,.062,6);for(let v=0;v<18;v++){const d=v*2.39996+I(t,-.18,.18),r=v/18,m=dt(n+Math.cos(d)*.05,l+.56+r*.55,s+Math.sin(d)*.05),f=.28+I(t,.14,.62),x=n+Math.cos(d)*f,y=s+Math.sin(d)*f,w=dt(x,m.y+I(t,.16,.34),y),g=l+a*I(t,.62,.98),z=dt(x+Math.cos(d)*.05,g,y+Math.sin(d)*.05);if(jt(o,m,w,.088,.072,6),jt(o,w,z,.074,.042,6),v%2===0){const k=w.clone().lerp(z,.38),M=k.x+Math.cos(d+.35)*.22,p=k.z+Math.sin(d+.35)*.22,b=dt(M,k.y+.16,p),S=dt(M,g-I(t,.12,.36),p);jt(o,k,b,.058,.048,6),jt(o,b,S,.05,.03,6)}}}function ac(e,o,t,n,s,a,c=0){const i=ht(n,s),l=dt(n,i+c+.42*a,s);jt(e,dt(n,i-.14,s),l,.085*a,.065*a,6);for(let h=0;h<20;h++){const u=h/20,v=h*2.39996+t()*.2,d=(.58+.26*(1-Math.abs(u-.5)))*a,r=(.58*u-.06)*a,m=.07*a,f=l.clone().add(dt(0,(u-.5)*.14*a,0));R1(o,f,v,d,.075*a,r,m,I(t,.32,.65))}}function k1(e,o,t,n,s,a=20,c=1,i=1){const l=s.length;if(l<2)return;const h=[];for(let d=0;d<l;d++){const r=s[Math.max(0,d-1)],m=s[Math.min(l-1,d+1)],f=m[0]-r[0],x=m[1]-r[1],y=Math.hypot(f,x)||1;h.push([x/y,-f/y])}const u=a+1,v=e.vertexCount;for(let d=0;d<l;d++){const[r,m]=s[d],[f,x]=h[d],y=i>1e-6?Math.max(0,Math.min(1,m/i)):0;for(let w=0;w<=a;w++){const g=w/a*Math.PI*2,z=Math.cos(g),k=Math.sin(g),M=w/a*c;e.vertex([o+z*r,t+m,n+k*r],r<1e-5?[0,x>=0?1:-1,0]:[z*f,x,k*f],M,y)}}for(let d=0;d+1<l;d++)for(let r=0;r<a;r++){const m=v+d*u+r,f=v+d*u+r+1,x=v+(d+1)*u+r,y=v+(d+1)*u+r+1;e.tri(f,m,x),e.tri(f,x,y)}}function Gs(e,o,t,n,s,a,c,i=10,l=6){const h=i+1,u=e.vertexCount;for(let v=0;v<=l;v++){const d=-Math.PI*.5+v/l*Math.PI,r=Math.cos(d),m=Math.sin(d);for(let f=0;f<=i;f++){const x=f/i*Math.PI*2,y=Math.cos(x),w=Math.sin(x),g=y*r,z=m,k=w*r;e.vertex([o+g*s,t+z*a,n+k*c],[g,z,k],f/i,v/l)}}for(let v=0;v<l;v++)for(let d=0;d<i;d++){const r=u+v*h+d,m=u+v*h+d+1,f=u+(v+1)*h+d,x=u+(v+1)*h+d+1;e.tri(m,r,f),e.tri(m,f,x)}}function j3(e,o,t=2){let n=e.map(s=>[s[0],s[1]]);for(let s=0;s<t&&!(n.length<3);s++){const a=[];o||a.push(n[0]);const c=o?n.length:n.length-1;for(let i=0;i<c;i++){const l=n[i],h=n[(i+1)%n.length];a.push([l[0]*.75+h[0]*.25,l[1]*.75+h[1]*.25]),a.push([l[0]*.25+h[0]*.75,l[1]*.25+h[1]*.75])}o||a.push(n[n.length-1]),n=a}return n}function Ts(e,o,t,n,s,a,c,i=0,l=.12,h=.38,u=2,v=ht){const d=u>0?j3(n,c,u):[...n],r=d.length;if(r<(c?3:2))return;const f=s*.82*.5,x=a*.93,y=Math.min(.1,x*.2),w=Math.min(.075,f*.28),g=[];for(let p=0;p<r;p++){const b=d[c?(p-1+r)%r:Math.max(0,p-1)],S=d[p],A=d[c?(p+1)%r:Math.min(r-1,p+1)];let E=S[0]-b[0],D=S[1]-b[1];const P=Math.hypot(E,D);P>1e-6&&(E/=P,D/=P);let _=A[0]-S[0],G=A[1]-S[1];const j=Math.hypot(_,G);j>1e-6&&(_/=j,G/=j);let R=P>1e-6&&j>1e-6?E+_:j>1e-6?_:E,T=P>1e-6&&j>1e-6?D+G:j>1e-6?G:D;const q=Math.hypot(R,T)||1;R/=q,T/=q;const C=-T,W=R;let B=1;if(P>1e-6&&j>1e-6){const H=C*-D+W*E;B=H>.4?Math.min(1.35,1/H):1.35}g.push({rx:C,rz:W,scale:B})}const z=d.map(([p,b])=>v(p,b)),k=(p,b,S)=>[d[p][0]+g[p].rx*b*g[p].scale,S,d[p][1]+g[p].rz*b*g[p].scale],M=c?r:r-1;for(let p=0;p<M;p++){const b=(p+1)%r,S=z[p]-.14,A=z[b]-.14,E=z[p]+i+x,D=z[b]+i+x,P=E-y,_=D-y;e.quad(k(p,f,S),k(b,f,A),k(b,f*.96,_),k(p,f*.96,P)),e.quad(k(p,f*.96,P),k(b,f*.96,_),k(b,f-w,D),k(p,f-w,E)),e.quad(k(b,-f,A),k(p,-f,S),k(p,-f*.96,P),k(b,-f*.96,_)),e.quad(k(b,-f*.96,_),k(p,-f*.96,P),k(p,-(f-w),E),k(b,-(f-w),D)),e.quad(k(p,-(f-w),E),k(p,f-w,E),k(b,f-w,D),k(b,-(f-w),D)),e.quad(k(p,f,S),k(p,-f,S),k(b,-f,A),k(b,f,A))}if(!c){const p=z[0]-.14,b=z[0]+i+x;e.quad(k(0,-f,p),k(0,f,p),k(0,f-w,b),k(0,-(f-w),b));const S=r-1,A=z[S]-.14,E=z[S]+i+x;e.quad(k(S,f,A),k(S,-f,A),k(S,-(f-w),E),k(S,f-w,E))}for(let p=0;p<M;p++){const b=d[p],S=d[(p+1)%r],A=S[0]-b[0],E=S[1]-b[1],D=Math.hypot(A,E);if(D<.04)continue;const P=A/D,_=E/D,G=-_,j=P,R=Math.max(1,Math.round(D/.19));for(let T=0;T<R;T++){const q=(T+.5+I(t,-.22,.22))/R,C=b[0]+A*q,W=b[1]+E*q,B=v(C,W)+i,H=a>.9?4:3;for(const N of[-1,1])for(let V=0;V<H;V++){const U=(V+.5+I(t,-.2,.2))/H,Q=B+a*(.08+.84*U),ct=N*f*(V===H-1?.88:.98),wt=dt(C+G*ct,Q,W+j*ct),pt=dt(G*N*I(t,.45,.95)+P*I(t,-.75,.75),I(t,-.22,.62),j*N*I(t,.45,.95)+_*I(t,-.75,.75));Ee(o,wt,pt,I(t,.12,.19),I(t,.08,.13),I(t,-1.1,1.1),.02,I(t,l,h))}for(const N of[-.6,0,.6]){const V=N*f+I(t,-.04,.04),U=dt(C+G*V,B+a*I(t,.88,.97),W+j*V),Q=dt(G*I(t,-.65,.65)+P*I(t,-.75,.75),I(t,.28,.8),j*I(t,-.65,.65)+_*I(t,-.75,.75));Ee(o,U,Q,I(t,.13,.2),I(t,.09,.14),I(t,-1.2,1.2),.022,I(t,l,h))}}}}function Es(e,o,t,n,s,a,c=0){const i=ht(n,s)+c,l=dt(n,i-.14,s),h=16;for(let u=0;u<h;u++){const v=u<6?0:u<12?1:2,d=u*2.39996+I(t,-.22,.22),r=(v===0?.22:v===1?.52:.76)*a*I(t,.82,1.18),m=(v===0?1.42:v===1?1.12:.78)*a*I(t,.86,1.14),f=Math.cos(d),x=Math.sin(d),y=dt(n+f*r,i+m,s+x*r);jt(e,l,y,.026*a,.015*a,5);const w=(v===0?.78:v===1?.88:.74)*a*I(t,.88,1.14),g=(.28+.08*(1-v*.2))*a*I(t,.88,1.14),z=dt(f*.82,v===0?.72:v===1?.42:.16,x*.82).normalize(),k=y.clone().addScaledVector(z,w*.54),M=dt(f*.94,v===0?.24:v===1?-.14:-.36,x*.94).normalize(),p=I(t,.44,.82);Ee(o,y,z,w*.62,g,I(t,-.35,.35),.045*a,p),Ee(o,k,M,w*.58,g*.86,I(t,-.45,.45),.035*a,p+.04)}}function Ja(e,o,t,n,s,a,c,i,l=0,h=.14,u=.38,v=ht){const d=i?s.length:s.length-1,r=a*.76,m=c*.9;for(let f=0;f<d;f++){const x=s[f],y=s[(f+1)%s.length],w=y[0]-x[0],g=y[1]-x[1],z=Math.hypot(w,g);if(z<.05)continue;const k=w/z,p=-(g/z),b=k,S=Math.max(1,Math.ceil(z/1.2));for(let D=0;D<S;D++){const P=D/S,_=(D+1)/S,G=x[0]+w*P,j=x[1]+g*P,R=x[0]+w*_,T=x[1]+g*_,q=v(G,j),C=v(R,T),W=r*.5,B=[[G-p*W,q-.12,j-b*W],[R-p*W,C-.12,T-b*W],[R+p*W,C-.12,T+b*W],[G+p*W,q-.12,j+b*W]],H=[[G-p*W*.94,q+l+m,j-b*W*.94],[R-p*W*.94,C+l+m,T-b*W*.94],[R+p*W*.94,C+l+m,T+b*W*.94],[G+p*W*.94,q+l+m,j+b*W*.94]];yo(e,B,H)}const E=Math.max(1,Math.round(z/.42));for(let D=0;D<E;D++){const P=(D+.5)/E,_=x[0]+w*P+(n()-.5)*.06,G=x[1]+g*P+(n()-.5)*.06,j=v(_,G),R=j+l,T=dt(_,j-.12,G),q=dt(_,R+c*I(n,.78,.88),G);jt(o,T,q,.018,.008,4),M1(o,t,n,q.clone(),dt((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,h,u);for(const C of[-1,1]){const W=R+c*I(n,.36,.72),B=dt(_,W,G),H=dt(p*C,I(n,.08,.45),b*C).normalize();M1(o,t,n,B,H,a*.44,.21,.11,4,h,u)}}}}function qr(e,o,t,n,s,a,c,i,l=36,h=0,u=.14,v=.4){const r=c*.84*.5,m=i*.94,f=Math.min(.11,m*.18),x=Math.min(.085,r*.24),y=[],w=[],g=[];for(let P=0;P<l;P++){const _=P/l*Math.PI*2,G=Math.cos(_),j=Math.sin(_);y.push(G),w.push(j),g.push(ht(n+G*a,s+j*a))}const z=(P,_,G)=>[n+y[P]*_,G,s+w[P]*_],k=a+r,M=a+r*.98,p=a+r-x,b=Math.max(.2,a-r),S=Math.max(.2,a-r*.98),A=Math.max(.2,a-r+x);for(let P=0;P<l;P++){const _=(P+1)%l,G=g[P]-.12,j=g[_]-.12,R=g[P]+h+m,T=g[_]+h+m,q=R-f,C=T-f;e.quad(z(_,k,j),z(P,k,G),z(P,M,q),z(_,M,C)),e.quad(z(_,M,C),z(P,M,q),z(P,p,R),z(_,p,T)),e.quad(z(P,b,G),z(_,b,j),z(_,S,C),z(P,S,q)),e.quad(z(P,S,q),z(_,S,C),z(_,A,T),z(P,A,R)),e.quad(z(P,A,R),z(_,A,T),z(_,p,T),z(P,p,R)),e.quad(z(_,b,j),z(P,b,G),z(P,k,G),z(_,k,j))}const E=2*Math.PI*a,D=Math.max(l*2,Math.round(E/.21));for(let P=0;P<D;P++){const _=(P+I(t,-.25,.25))/D*Math.PI*2,G=Math.cos(_),j=Math.sin(_),R=-j,T=G,q=ht(n+G*a,s+j*a)+h;for(let C=0;C<3;C++){const W=(C+.5+I(t,-.18,.18))/3,B=q+i*(.14+.78*W),H=a+r*(C===2?.88:.96),N=dt(n+G*H,B,s+j*H);for(let V=0;V<2;V++){const U=I(t,-.85,.85),Q=dt(G*I(t,.45,.95)+R*U,I(t,-.25,.65),j*I(t,.45,.95)+T*U);Ee(o,N,Q,I(t,.16,.24),I(t,.11,.16),I(t,-1.1,1.1),I(t,.015,.035),I(t,u,v))}}for(let C=0;C<2;C++){const W=q+i*(.34+.42*C+I(t,-.06,.06)),B=Math.max(.2,a-r*.94),H=dt(n+G*B,W,s+j*B),N=I(t,-.75,.75),V=dt(-G*I(t,.45,.9)+R*N,I(t,-.15,.55),-j*I(t,.45,.9)+T*N);Ee(o,H,V,I(t,.16,.23),I(t,.11,.16),I(t,-1,1),.025,I(t,u,v))}for(const C of[-r*.62,0,r*.62]){const W=a+C+I(t,-.05,.05),B=dt(n+G*W,q+i*I(t,.88,.96),s+j*W),H=dt(G*I(t,-.65,.65)+R*I(t,-.75,.75),I(t,.28,.78),j*I(t,-.65,.65)+T*I(t,-.75,.75));Ee(o,B,H,I(t,.17,.25),I(t,.12,.17),I(t,-1.2,1.2),.025,I(t,u,v))}}}function xn(e,o,t,n,s,a,c,i,l,h=.24,u=5,v){const d=v??ht(n,s),r=a*I(t,.34,.42),m=dt(n,d-.18,s),f=dt(n+I(t,-.14,.14),d+r*.55,s+I(t,-.14,.14)),x=dt(n+I(t,-.22,.22),d+r,s+I(t,-.22,.22));jt(e,m,f,h*1.15,h*.92,8),jt(e,f,x,h*.92,h*.74,8);for(let y=0;y<u;y++){const w=y/u*Math.PI*2+I(t,-.35,.35),g=c*I(t,.35,.56),z=(a-r)*I(t,.44,.65),k=x.clone().add(dt(Math.cos(w)*g,z,Math.sin(w)*g));jt(e,x,k,h*.52,h*.32,7);for(let M=0;M<3;M++){const p=w+(M-1)*.65+I(t,-.22,.22),b=c*I(t,.32,.55),S=(a-r)*I(t,.18,.46),A=k.clone().add(dt(Math.cos(p)*b,S,Math.sin(p)*b));jt(e,k,A,h*.28,h*.11,5);for(let E=0;E<4;E++){const D=p+(E-1.5)*.85+t()*.3,P=dt(Math.cos(D),I(t,-.15,.58),Math.sin(D)).normalize(),_=k.clone().lerp(A,.55+.45*(E/3));M1(e,o,t,_,P,I(t,.65,1.15),I(t,.42,.68),I(t,.24,.38),7,i,l)}}}}function q3(e,o,t,n,s,a,c,i=.34){const l=ht(n,s),h=a*I(t,.33,.39),u=dt(n,l-.22,s),v=dt(n+I(t,-.12,.12),l+h*.54,s+I(t,-.12,.12)),d=dt(n+I(t,-.18,.18),l+h,s+I(t,-.18,.18));jt(e,u,v,i*1.18,i*.94,8),jt(e,v,d,i*.94,i*.78,8);const r=(x,y,w)=>{for(let g=0;g<w;g++){const z=g*2.39996+t()*.65,k=I(t,-.45,.72),M=y*I(t,.08,.68),p=Math.cos(k),b=dt(Math.cos(z)*p,Math.sin(k),Math.sin(z)*p),S=x.clone().addScaledVector(b,M),A=b.clone().add(dt(I(t,-.35,.35),I(t,-.25,.42),I(t,-.35,.35))),E=I(t,.45,.75),D=E*I(t,.68,.86);Ee(o,S,A,E,D,I(t,-1.25,1.25),E*I(t,.08,.18),I(t,1.55,1.98))}},m=7;for(let x=0;x<m;x++){const y=x/m*Math.PI*2+I(t,-.24,.24),w=x%3===0,g=c*I(t,w?.3:.42,w?.5:.64),z=(a-h)*I(t,w?.48:.28,w?.68:.52),k=d.clone().add(dt(Math.cos(y)*g,z,Math.sin(y)*g));jt(e,d,k,i*.54,i*.32,7);for(let M=0;M<4;M++){const p=y+(M-1.5)*.54+I(t,-.18,.18),b=c*I(t,.32,.56),S=(a-h)*I(t,w?.16:.04,w?.44:.34),A=k.clone().add(dt(Math.cos(p)*b,S,Math.sin(p)*b));A.y=Math.max(l+4.35,A.y),jt(e,k,A,i*.28,i*.11,5);const E=k.clone().lerp(A,.58);r(E,.95,10);for(let D=0;D<3;D++){const P=p+(D-1)*.72+I(t,-.22,.22),_=I(t,.85,1.45),G=I(t,-.18,.78),j=k.clone().lerp(A,.7+.3*(D/2)),R=j.clone().add(dt(Math.cos(P)*_,G,Math.sin(P)*_));R.y=Math.max(l+4.15,R.y),jt(e,j,R,.036,.012,4),r(R,1.05,14)}}}const f=l+a*.76;for(let x=0;x<18;x++){const y=x*2.39996+t()*.4,w=c*I(t,.14,.72),g=f+(1-w/(c*.85)*.55)*a*.19+I(t,-.4,.45);r(dt(n+Math.cos(y)*w,g,s+Math.sin(y)*w),1.15,10)}}function co(e,o,t,n,s=3,a=0,c=0){if(o.length<2)return;const i=[],l=[],h=o.length;for(let p=0;p+1<h;p++){const b=o[Math.max(0,p-1)],S=o[p],A=o[p+1],E=o[Math.min(h-1,p+2)],D=t[Math.max(0,p-1)],P=t[p],_=t[p+1],G=t[Math.min(h-1,p+2)],j=p===h-2?s+1:s;for(let R=0;R<j;R++){const T=R/s,q=T*T,C=q*T,W=(B,H,N,V)=>.5*(2*H+(-B+N)*T+(2*B-5*H+4*N-V)*q+(-B+3*H-3*N+V)*C);i.push(dt(W(b.x,S.x,A.x,E.x),W(b.y,S.y,A.y,E.y),W(b.z,S.z,A.z,E.z))),l.push(Math.max(.004,W(D,P,_,G)))}}const u=i.length,v=n+1,d=[];for(let p=0;p<u;p++){const b=i[Math.max(0,p-1)],S=i[Math.min(u-1,p+1)];d.push(S.clone().sub(b).normalize())}const r=[],m=[],f=d[0],x=Math.abs(f.y)>.92?dt(1,0,0):dt(0,1,0);let y=f.clone().cross(x).normalize();for(let p=0;p<u;p++){const b=d[p],S=y.clone().addScaledVector(b,-y.dot(b));y=S.lengthSq()>1e-8?S.normalize():b.clone().cross(Math.abs(b.y)>.9?dt(1,0,0):dt(0,1,0)).normalize();const A=b.clone().cross(y).normalize();r.push(y.clone()),m.push(A)}const w=[],g=[],z=[0];for(let p=1;p<u;p++)z.push(z[p-1]+i[p].distanceTo(i[p-1]));for(let p=0;p<u;p++){const b=p/Math.max(1,u-1),S=p===0?l[1]-l[0]:p===u-1?l[u-1]-l[u-2]:(l[p+1]-l[p-1])*.5,A=p===0?Math.max(1e-4,z[1]-z[0]):p===u-1?Math.max(1e-4,z[u-1]-z[u-2]):Math.max(1e-4,(z[p+1]-z[p-1])*.5),E=S/A,D=[],P=[];for(let _=0;_<=n;_++){const G=_/n*Math.PI*2,j=Math.cos(G),R=Math.sin(G),T=r[p].clone().multiplyScalar(j).addScaledVector(m[p],R),q=a>0?1+a*(.62*Math.sin(G*5+c+b*4.2)+.38*Math.cos(G*3-c*1.3+b*6.5)):1,C=l[p]*q,W=i[p].clone().addScaledVector(T,C),B=T.clone().addScaledVector(d[p],-E).normalize();D.push(me(W)),P.push(me(B))}w.push(D),g.push(P)}const k=e.vertexCount;for(let p=0;p<u;p++){const b=z[p];for(let S=0;S<=n;S++)e.vertex(w[p][S],g[p][S],S/n*(2*Math.PI*l[p]),b)}for(let p=0;p+1<u;p++)for(let b=0;b<n;b++){const S=k+p*v+b,A=k+p*v+b+1,E=k+(p+1)*v+b,D=k+(p+1)*v+b+1;e.tri(S,A,D),e.tri(S,D,E)}const M=(p,b)=>{const S=b?d[p]:d[p].clone().negate(),A=me(S),E=i[p].clone().addScaledVector(S,b?l[p]*.25:0),D=e.vertex(me(E),A,0,0),P=e.vertexCount;for(let _=0;_<n;_++)e.vertex(w[p][_],A,0,0);for(let _=0;_<n;_++){const G=(_+1)%n;b?e.tri(D,P+_,P+G):e.tri(D,P+G,P+_)}};M(0,!1),M(u-1,!0)}function ra(e,o,t,n,s,a,c){const i=n.clone().normalize(),l=t.clone(),h=t.clone().addScaledVector(i,.1),u=t.clone().addScaledVector(i,.23),v=t.clone().addScaledVector(i,.34),d=t.clone().addScaledVector(i,.41);co(e,[l,h,u,v,d],[s,a*.96,a*1.12,a*.88,a*.34],14,2,.1,o()*Math.PI*2);for(let r=0;r<5;r++){const m=r/5*Math.PI*2+I(o,-.28,.28),f=u.clone().add(dt(Math.cos(m)*a*.32,-.03,Math.sin(m)*a*.32)),x=f.clone().add(dt(Math.cos(m)*a*.56,I(o,.02,.09),Math.sin(m)*a*.56)),y=x.clone().add(dt(Math.cos(m)*a*.22,.05,Math.sin(m)*a*.22));co(e,[f,x,y],[a*.46,a*.4,a*.14],10,2,.08,r)}for(let r=0;r<c;r++){const m=r/c*Math.PI*2+I(o,-.32,.32),f=a*I(o,.22,.68),x=v.clone().add(dt(Math.cos(m)*f,I(o,-.05,.04),Math.sin(m)*f)),y=I(o,.22,.42),w=I(o,.06,.18),g=x.clone().add(dt(Math.cos(m)*w*.68,y*.52,Math.sin(m)*w*.68)),z=g.clone().add(dt(Math.cos(m+I(o,-.3,.3))*w*.36,y*.48,Math.sin(m+I(o,-.3,.3))*w*.36)),k=I(o,.02,.03);if(co(e,[x,g,z],[k,k*.58,.007],8,2),r%2===0){const M=m+(r%4===0?.65:-.65),p=I(o,.14,.24),b=g.clone().add(dt(Math.cos(M)*p*.55,p*.84,Math.sin(M)*p*.55));co(e,[g,g.clone().lerp(b,.55),b],[k*.55,k*.35,.006],6,1)}}}function R3(e,o,t,n){const s=ht(t,n),a=(m,f,x)=>dt(t+m,s+f,n+x),c=[a(0,-.2,0),a(.014,.16,-.01),a(.044,.66,-.026),a(.056,1.24,-.016),a(.02,1.76,.016),a(-.02,2.18,.028)];co(e,c,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let m=0;m<5;m++){const f=m/5*Math.PI*2+I(o,-.22,.22),x=a(Math.cos(f)*.26,-.18,Math.sin(f)*.26),y=a(Math.cos(f)*.18,.12,Math.sin(f)*.18),w=a(Math.cos(f)*.09,.48,Math.sin(f)*.09);co(e,[x,y,w],[.105,.078,.032],10,2)}const l=c[c.length-1];co(e,[a(-.08,1.84,.05),a(-.22,1.96,.1),a(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const h=[l.clone().add(dt(.04,-.04,-.02)),a(.24,2.66,-.15),a(.42,3.2,-.27),a(.48,3.68,-.34),a(.46,4.04,-.34)];co(e,h,[.158,.136,.122,.114,.124],12,3,.05,.9),ra(e,o,h[4],dt(.06,1,-.05),.124,.182,8);const u=[h[2].clone(),a(.64,3.38,-.18),a(.79,3.68,-.09)];co(e,u,[.106,.092,.1],12,2,.06,2.1),ra(e,o,u[2],dt(.26,.95,.14),.1,.154,7);const v=[l.clone().add(dt(-.04,-.04,.02)),a(-.24,2.62,.14),a(-.38,3.16,.25),a(-.44,3.64,.3),a(-.4,3.98,.29)];co(e,v,[.152,.132,.118,.11,.12],12,3,.05,1.7),ra(e,o,v[4],dt(-.08,1,.06),.12,.176,8);const d=[l.clone().add(dt(-.1,.08,.06)),a(-.46,2.64,.28),a(-.76,3,.45),a(-.84,3.44,.49)];co(e,d,[.122,.102,.092,.1],12,3,.06,2.8),ra(e,o,d[3],dt(-.18,.98,.12),.1,.152,7);const r=[l.clone().add(dt(-.02,0,-.04)),a(-.08,2.74,-.34),a(-.14,3.28,-.56),a(-.12,3.72,-.62)];co(e,r,[.132,.112,.1,.108],12,3,.05,3.6),ra(e,o,r[3],dt(-.04,.98,-.18),.108,.156,7)}function W3(e,o,t,n,s,a,c){const i=ht(s,a),l=[dt(s,i-.2,a),dt(s,i+c*.35,a),dt(s,i+c*.72,a),dt(s,i+c,a)];co(e,l,[.3,.22,.12,.028],12,3);const h=19;for(let v=0;v<h;v++){const d=v/(h-1),r=i+nt(2.4,c-.18,d),m=nt(3.45,.38,Math.pow(d,.9)),f=v<7?8:v<14?7:6,x=v*.68;for(let y=0;y<6;y++){const w=x+y/6*Math.PI*2+I(n,-.18,.18),g=dt(s+Math.cos(w)*.14,r-.04,a+Math.sin(w)*.14),z=dt(Math.cos(w)*.85,.52,Math.sin(w)*.85);Ee(t,g,z,nt(.64,.28,d),nt(.24,.13,d),I(n,-.45,.45),.035,I(n,.08,.24))}for(let y=0;y<f;y++){const w=x+y/f*Math.PI*2+I(n,-.07,.07),g=Math.cos(w),z=Math.sin(w),k=-z,M=g,p=dt(s,r,a),b=dt(s+g*m*.56,r-m*.06,a+z*m*.56),S=dt(s+g*m,r+m*.19,a+z*m);jt(e,p,b,nt(.052,.02,d),nt(.032,.012,d),5),jt(o,p.clone().lerp(b,.18),b.clone().add(dt(0,.03,0)),nt(.14,.06,d),nt(.11,.045,d),6),jt(o,b.clone().add(dt(0,.03,0)),S.clone().add(dt(0,.04,0)),nt(.11,.045,d),nt(.042,.018,d),6);const A=Math.max(5,Math.round(m*4.2));for(let E=1;E<=A;E++){const D=E/A,P=D<.56?p.clone().lerp(b,D/.56):b.clone().lerp(S,(D-.56)/.44),_=nt(1,.58,D*.72)*nt(1,.48,d);for(const G of[-1,1]){const j=dt(g*.64+k*G*.74,I(n,.24,.58),z*.64+M*G*.74);Ee(t,P,j,I(n,.34,.48)*_,I(n,.14,.2)*_,I(n,-.55,.55),.03,I(n,.08,.3));const R=dt(g*.42+k*G*.46,I(n,.72,1.08),z*.42+M*G*.46);Ee(t,P.clone().add(dt(0,.03,0)),R,I(n,.24,.36)*_,I(n,.11,.16)*_,I(n,-.7,.7),.025,I(n,.1,.34))}}for(let E=0;E<4;E++){const D=dt(g*.78+k*(E-1.5)*.36,I(n,.55,.98),z*.78+M*(E-1.5)*.36);Ee(t,S,D,nt(.38,.2,d),nt(.15,.09,d),I(n,-.45,.45),.025,I(n,.1,.32))}}}const u=dt(s,i+c-.22,a);jt(o,u,u.clone().add(dt(0,.65,0)),.075,.014,6);for(let v=0;v<10;v++){const d=v*2.39996+n()*.22,r=u.clone().add(dt(Math.cos(d)*.05,v*.06,Math.sin(d)*.05)),m=dt(Math.cos(d)*.32,1,Math.sin(d)*.32);Ee(t,r,m,I(n,.26,.38),I(n,.1,.15),I(n,-.45,.45),.02,I(n,.08,.28))}}function C3(e,o,t,n,s,a,c,i,l){const h=ht(n,s),u=I(t,-.07,.07),v=I(t,-.07,.07),d=t()*Math.PI*2,r=10,m=[0,.16,.38,.58,.75,.87,.94],f=[.94,.98,.94,.82,.64,.38,.18],x=[];for(let p=0;p<m.length;p++){const b=m[p],S=p===0?h-.22:h+a*b,A=n+u*b,E=s+v*b,D=c*f[p],P=[];for(let _=0;_<r;_++){const G=_/r*Math.PI*2+d*.25,j=1+.08*Math.sin(G*2+d+b*3.1)+.05*Math.cos(G*3-d*1.4+b*4.5),R=D*j;P.push([A+Math.cos(G)*R,S,E+Math.sin(G)*R])}x.push(P)}for(let p=0;p+1<x.length;p++){const b=x[p],S=x[p+1];for(let A=0;A<r;A++){const E=(A+1)%r;e.quad(b[E],b[A],S[A],S[E])}}const y=[n+u*.97,h+a*.97,s+v*.97],w=x[x.length-1],g=[0,1,0],z=e.vertex(y,g,0,0);for(let p=0;p<r;p++){const b=(p+1)%r,S=e.vertex(w[b],g,0,0),A=e.vertex(w[p],g,0,0);e.tri(z,S,A)}const k=12;for(let p=0;p<k;p++){const b=.06+p/(k-1)*.88,S=h+a*b,A=n+u*b,E=s+v*b,D=b<.36?nt(.95,.98,b/.36):nt(.98,.22,Math.pow((b-.36)/.64,1.25)),P=c*D,_=8;for(let G=0;G<_;G++){const j=d+p*.48+G/_*Math.PI*2+I(t,-.18,.18),R=Math.cos(j),T=Math.sin(j),C=R*i+T*l>-.15?4:1,W=dt(A+R*P*.9,S,E+T*P*.9),B=-T,H=R;for(let N=0;N<C;N++){const V=W.clone().add(dt(B*I(t,-.16,.16)+R*I(t,-.04,.05),I(t,-.2,.22),H*I(t,-.16,.16)+T*I(t,-.04,.05))),U=dt(R*I(t,.36,.72)+B*I(t,-.34,.34),I(t,.65,1.08),T*I(t,.36,.72)+H*I(t,-.34,.34)),Q=nt(.37,.23,b)*I(t,.84,1.18),ct=Q*I(t,.44,.58);Ee(o,V,U,Q,ct,I(t,-.75,.75),Q*.09,I(t,.1,.46))}}}const M=dt(n+u*.94,h+a*.92,s+v*.94);for(let p=0;p<12;p++){const b=p*2.39996+t()*.35,S=c*I(t,.06,.24),A=M.clone().add(dt(Math.cos(b)*S,I(t,-.14,.16),Math.sin(b)*S)),E=dt(Math.cos(b)*I(t,.28,.55),I(t,.75,1.05),Math.sin(b)*I(t,.28,.55)),D=I(t,.23,.33);Ee(o,A,E,D,D*I(t,.46,.6),I(t,-.8,.8),D*.09,I(t,.12,.44))}}function Rr(e,o,t,n,s,a=0){const c=o(e.base.ironGreen),i=o(e.base.steel),l=o(e.base.ceramicWhite),h=ht(t,n)+a;jt(c,dt(t,h-.18-a,n),dt(t,h+.04,n),.075,.075,8),Ie(c,t,n,1,0,-.14,.14,-.14,.14,h-.02,h+.035);for(const m of[-.1,.1])for(const f of[-.1,.1])jt(i,dt(t+m,h+.03,n+f),dt(t+m,h+.055,n+f),.012,.012,6);const u=h+s-.56;jt(c,dt(t,h+.035,n),dt(t,h+.52,n),.095,.068,10),jt(c,dt(t,h+.52,n),dt(t,u,n),.056,.038,10),jt(c,dt(t,h+.49,n),dt(t,h+.55,n),.088,.078,10);const v=u+.09,d=v+.28,r=d+.19;jt(c,dt(t,u,n),dt(t,v,n),.065,.14,6),jt(l,dt(t,v,n),dt(t,d,n),.135,.195,6);for(let m=0;m<6;m++){const f=m/6*Math.PI*2;jt(c,dt(t+Math.cos(f)*.142,v,n+Math.sin(f)*.142),dt(t+Math.cos(f)*.202,d,n+Math.sin(f)*.202),.011,.011,4)}jt(c,dt(t,d,n),dt(t,r,n),.25,.025,6),jt(c,dt(t,r,n),dt(t,r+.08,n),.024,.008,6)}function Wr(e,o,t,n,s=.87){const a=o(e.redStripe),c=o(e.base.ironBlack),i=ht(t,n);k1(c,t,i,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const l=.074;k1(a,t,i,n,[[l,.01],[l,s*.34],[l,s*.69],[l,s-.042],[l*.94,s-.022],[l*.72,s-.007],[l*.36,s],[0,s+.004]],20,1,s)}function Cr(e,o,t,n,s=0){const a=o(e.base.painted),c=o(e.base.lifeRing),i=o(e.redStripe),l=o(e.base.ironBlack),h=o(e.base.steel),u=n[0]-t[0],v=n[1]-t[1],d=Math.hypot(u,v)||1,r=u/d,m=v/d,f=ht(t[0],t[1]),x=ht(n[0],n[1]);Ie(l,t[0],t[1],r,m,-.21,.21,-.19,.19,f-.12,f+.08),Ie(a,t[0],t[1],r,m,-.19,.19,-.17,.17,f+.08,f+1.04),Ie(c,t[0],t[1],r,m,-.2,.2,-.18,.18,f+1.04,f+1.12),jt(h,dt(t[0]-m*.17,f+.95,t[1]+r*.17),dt(t[0]-m*.25,f+.95,t[1]+r*.25),.075,.068,12);const y=-m,w=r,g=.21,z=dt(t[0]+y*g+r*.05,f+.95,t[1]+w*g+m*.05),k=dt(n[0]+y*g-r*.02,x+.95,n[1]+w*g-m*.02),M=z.distanceTo(k),p=t[0]+y*g,b=f+.95,S=t[1]+w*g,A=s*Math.PI/180,E=Math.cos(A),D=Math.sin(A),P=s>0?0:(x-f)/Math.max(.1,M),_=(ct,wt,pt)=>[p+r*(ct*E-wt*D)+y*pt,b+ct*D+wt*E+ct*P,S+m*(ct*E-wt*D)+w*pt],G=2,j=2+M+.04,R=_(-.04,-.045,-.024),T=_(M,-.045,-.024),q=_(M,-.045,.024),C=_(-.04,-.045,.024),W=_(-.04,.045,-.024),B=_(M,.045,-.024),H=_(M,.045,.024),N=_(-.04,.045,.024);i.quadUV(C,q,H,N,[G,0],[j,0],[j,.09],[G,.09]),i.quadUV(T,R,W,B,[j,0],[G,0],[G,.09],[j,.09]),i.quadUV(N,H,B,W,[G,0],[j,0],[j,.05],[G,.05]),i.quadUV(R,T,q,C,[G,0],[j,0],[j,.05],[G,.05]),i.quadUV(q,T,B,H,[j,0],[j+.05,0],[j+.05,.09],[j,.09]),i.quadUV(R,C,N,W,[G,0],[G+.05,0],[G+.05,.09],[G,.09]);const V=n[0]+y*g,U=n[1]+w*g,Q=ht(V,U);Ie(h,V,U,r,m,-.11,.11,-.11,.11,Q-.1,Q+.025),Ie(c,V,U,r,m,-.04,.04,-.04,.04,Q+.025,Q+.91),jt(c,dt(V,Q+.9,U),dt(V+y*.075,Q+1.03,U+w*.075),.018,.014,6),jt(c,dt(V,Q+.9,U),dt(V-y*.075,Q+1.03,U-w*.075),.018,.014,6),Ie(l,V,U,r,m,-.09,-.04,-.04,.04,Q+.52,Q+.64)}function L3(e,o,t){const n=o(e.carPaint),s=o(e.carGlass),a=o(e.tyre),c=o(e.base.steel),i=o(e.base.ironBlack),l=o(e.base.ceramicWhite),h=o(e.base.lifeRing),u=t.length,v=t.width,d=t.height,r=Math.cos(t.angle),m=Math.sin(t.angle),f=-m,x=r,y=u*.31,w=ht(t.x-r*y,t.z-m*y),g=ht(t.x+r*y,t.z+m*y),z=Et=>nt(w,g,Et/(2*y)+.5),k=(Et,yt,f0)=>[t.x+r*Et+f*f0,z(Et)+yt,t.z+m*Et+x*f0],M=(Et,yt,f0,Zt,Ct)=>[k(Et,Ct,f0),k(yt,Ct,f0),k(yt,Ct,Zt),k(Et,Ct,Zt)],p=(Et,yt,f0=!0)=>{const Zt=yt.length,Ct=yt[0].length,Qt=Array.from({length:Zt},()=>Array.from({length:Ct},()=>[0,0,0])),Ft=(K,et,mt)=>{const Z=yt[K+1][et],ut=yt[K][et],It=yt[K+1][mt],bt=ut[0]-Z[0],zt=ut[1]-Z[1],Gt=ut[2]-Z[2],Yt=It[0]-Z[0],Lt=It[1]-Z[1],s0=It[2]-Z[2],o0=zt*s0-Gt*Lt,Ut=Gt*Yt-bt*s0,t0=bt*Lt-zt*Yt;for(const[w0,x0]of[[K+1,et],[K,et],[K,mt],[K+1,mt]])Qt[w0][x0][0]+=o0,Qt[w0][x0][1]+=Ut,Qt[w0][x0][2]+=t0};for(let K=0;K+1<Zt;K++)for(let et=0;et+1<Ct;et++)Ft(K,et,et+1);const O=Et.vertexCount;for(let K=0;K<Zt;K++)for(let et=0;et<Ct;et++){const mt=Qt[K][et],Z=Math.hypot(mt[0],mt[1],mt[2])||1;Et.vertex(yt[K][et],[mt[0]/Z,mt[1]/Z,mt[2]/Z],K/Math.max(1,Zt-1),et/Math.max(1,Ct-1))}for(let K=0;K+1<Zt;K++)for(let et=0;et+1<Ct;et++){const mt=O+(K+1)*Ct+et,Z=O+K*Ct+et,ut=O+K*Ct+(et+1),It=O+(K+1)*Ct+(et+1);Et.tri(mt,Z,ut),Et.tri(mt,ut,It)}if(f0)for(let K=0;K+1<Zt;K++)Et.quad(yt[K+1][Ct-1],yt[K][Ct-1],yt[K][0],yt[K+1][0]);const X=(K,et)=>{let mt=0,Z=0,ut=0;for(const Yt of K)mt+=Yt[0],Z+=Yt[1],ut+=Yt[2];const It=[mt/Ct,Z/Ct,ut/Ct],bt=et?[r,0,m]:[-r,0,-m],zt=Et.vertex(It,bt,0,0),Gt=Et.vertexCount;for(let Yt=0;Yt<Ct;Yt++){const Lt=et?Zt-1:0,s0=Qt[Lt][Yt],o0=Math.hypot(s0[0],s0[1],s0[2])||1;let Ut=bt[0]*.65+s0[0]/o0*.35,t0=bt[1]*.65+s0[1]/o0*.35,w0=bt[2]*.65+s0[2]/o0*.35;const x0=Math.hypot(Ut,t0,w0)||1;Et.vertex(K[Yt],[Ut/x0,t0/x0,w0/x0],0,0)}for(let Yt=0;Yt<Ct;Yt++){const Lt=(Yt+1)%Ct;et?Et.tri(zt,Gt+Yt,Gt+Lt):Et.tri(zt,Gt+Lt,Gt+Yt)}};X(yt[0],!1),X(yt[Zt-1],!0)},b=(Et,yt,f0,Zt,Ct,Qt,Ft,O,X,K,et,mt,Z)=>[k(Et,yt,-f0),k(Et,Zt,-Ct),k(Et,Qt,-Ft),k(Et,O,-X),k(Et,K,-et),k(Et,mt,-Z),k(Et,mt,Z),k(Et,K,et),k(Et,O,X),k(Et,Qt,Ft),k(Et,Zt,Ct),k(Et,yt,f0)],S=d>1.53,A=d<=1.47,E=S?.325:.295,D=.2,P=v*.5,_=u*.5,G=S?.24:.2,j=S?.92:.83,R=S?.86:.76,T=S?.66:.57,q=S?.92:A?.86:.81;for(const Et of[-1,1]){const yt=Et*y,f0=z(yt)+E;for(const Zt of[-1,1]){const Ct=Zt*(P-.018),Qt=Ct-Zt*D,Ft=dt(t.x+r*yt+f*Qt,f0,t.z+m*yt+x*Qt),O=dt(t.x+r*yt+f*Ct,f0,t.z+m*yt+x*Ct);jt(a,Ft,O,E,E,18);const X=Ct+Zt*.016,K=Qt-Zt*.035;jt(i,dt(t.x+r*yt+f*K,f0+.022,t.z+m*yt+x*K),dt(t.x+r*yt+f*X,f0+.022,t.z+m*yt+x*X),E*1.13,E*1.09,16);const et=dt(t.x+r*yt+f*(Ct-Zt*.006),f0,t.z+m*yt+x*(Ct-Zt*.006)),mt=dt(t.x+r*yt+f*(Ct+Zt*.015),f0,t.z+m*yt+x*(Ct+Zt*.015));jt(c,et,mt,E*.68,E*.6,16);const Z=dt(t.x+r*yt+f*(Ct+Zt*.022),f0,t.z+m*yt+x*(Ct+Zt*.022));jt(i,mt,Z,E*.22,E*.16,10)}}yo(i,M(-_+.14,_-.14,-P+.16,P-.16,G-.04),M(-_+.1,_-.1,-P+.1,P-.1,G+.08)),n.seed=t.seed;const C=_*.43,W=A||S?-_+.28:-_*.64,B=nt(C,_-.22,.38),H=nt(C,_-.16,.74),N=[b(-_,G+.1,P*.64,G+.17,P*.76,.52,P*.81,q-.16,P*.78,q-.06,P*.7,q-.03,P*.48),b(-_+.13,G+.03,P*.82,G+.09,P*.93,.55,P*.97,q-.09,P*.94,q-.01,P*.86,q+.02,P*.66),b(W,G,P*.89,G+.06,P*.97,.56,P,j-.08,P*.98,j,P*.91,j+.03,P*.72),b(nt(W,C,.34),G,P*.9,G+.06,P*.98,.55,P,j-.08,P*.98,j,P*.91,j+.025,P*.74),b(nt(W,C,.72),G,P*.9,G+.06,P*.98,.55,P,j-.08,P*.97,j-.01,P*.9,j+.02,P*.72),b(C,G,P*.89,G+.06,P*.97,.54,P,R-.06,P*.96,R+.01,P*.88,R+.055,P*.62),b(B,G+.01,P*.88,G+.07,P*.96,.51,P*.98,nt(R,T,.3)-.05,P*.93,nt(R,T,.28),P*.84,nt(R,T,.24)+.048,P*.56),b(H,G+.02,P*.84,G+.08,P*.92,.47,P*.94,nt(R,T,.74)-.04,P*.88,nt(R,T,.74)+.01,P*.78,nt(R,T,.72)+.045,P*.5),b(_-.13,G+.04,P*.76,G+.1,P*.86,.44,P*.89,T-.02,P*.82,T+.025,P*.72,T+.04,P*.44),b(_,G+.09,P*.58,G+.15,P*.69,.41,P*.74,T-.07,P*.68,T-.03,P*.58,T-.015,P*.34)];p(n,N,!0);const V=_*.06,U=S?-_+.34:A?-_+.42:-_*.44,Q=nt(U,V,.52),ct=S?-_+.14:A?-_+.16:-_*.64,wt=C-.01,pt=P*.88,qt=P*.69,Nt=P*.5,$t=d-.06,i0=(Et,yt,f0,Zt,Ct,Qt,Ft)=>[k(Et,yt,-Ct),k(Et,f0,-Qt),k(Et,Zt,-Ft),k(Et,Zt,Ft),k(Et,f0,Qt),k(Et,yt,Ct)],xt=nt(j,$t,.54),n0=nt(pt,qt,.46)+.025;p(s,[i0(ct,j-.02,j+.04,j+.08,pt*.82,pt*.78,pt*.7),i0(nt(ct,U,.65),j-.02,nt(j,$t,.48),nt(j,$t,.82),pt*.94,n0*.94,qt*.96),i0(U+.06,j-.02,xt,$t-.008,pt,n0,qt),i0(Q,j-.02,xt+.01,$t+.006,pt,n0+.01,qt+.008),i0(V-.04,j-.02,xt,$t-.01,pt*.98,n0*.98,qt*.98),i0(nt(V,wt,.58),j-.02,nt(j,$t,.36),nt(j,$t,.56),pt*.94,pt*.86,qt*.95),i0(wt,j-.02,j+.03,j+.06,pt*.84,pt*.78,pt*.68)],!1);const d0=(Et,yt,f0,Zt,Ct)=>[k(Et,yt-.018,-Zt),k(Et,yt,-Zt*.94),k(Et,nt(yt,f0,.68),-nt(Zt,Ct,.55)),k(Et,f0,-Ct),k(Et,f0,Ct),k(Et,nt(yt,f0,.68),nt(Zt,Ct,.55)),k(Et,yt,Zt*.94),k(Et,yt-.018,Zt)];p(n,[d0(U-.04,$t-.018,d-.038,qt*.98,Nt*.92),d0(U+.18,$t+.002,d-.006,qt+.014,Nt+.02),d0(Q,$t+.012,d+.008,qt+.018,Nt+.025),d0(V-.16,$t+.004,d-.008,qt+.012,Nt+.015),d0(V+.04,$t-.02,d-.044,qt*.97,Nt*.9)],!0);for(const Et of[-1,1]){const yt=Et*(pt*.85),f0=Et*(qt*.96),Zt=Et*(pt*.96),Ct=Et*(qt*.98);jt(n,dt(...k(wt,j-.01,yt)),dt(...k(V,$t,f0)),.032,.026,8);const Qt=nt(U,V,.5);jt(i,dt(...k(Qt,j-.01,Zt)),dt(...k(Qt,$t,Ct)),.03,.026,8),jt(n,dt(...k(ct+.05,j-.01,Zt)),dt(...k(U+.04,$t,Ct)),.052,.042,8);const Ft=C-.16,O=dt(...k(Ft,j+.01,Et*(P*.91))),X=dt(...k(Ft-.03,j+.048,Et*(P+.1)));jt(i,O,X,.016,.014,6);const K=Math.min(Et*(P+.03),Et*(P+.14)),et=Math.max(Et*(P+.03),Et*(P+.14)),mt=Math.min(Et*(P+.045),Et*(P+.125)),Z=Math.max(Et*(P+.045),Et*(P+.125));yo(n,M(Ft-.08,Ft+.02,K,et,j+.018),M(Ft-.06,Ft+.01,mt,Z,j+.095))}yo(i,M(_-.09,_-.002,-.44,.44,G+.08),M(_-.1,_+.004,-.4,.4,G+.18)),yo(i,M(_-.09,_+.005,-.33,.33,T-.155),M(_-.11,_-.008,-.3,.3,T-.055));for(const Et of[-1,1]){const yt=Et*.33,f0=Et*(P*.77),Zt=Et*(P*.95),Ct=Math.min(yt,f0),Qt=Math.max(yt,f0),Ft=T-.135,O=T-.048;yo(i,M(_-.11,_+.002,Ct,Qt,Ft-.014),M(_-.13,_-.012,Ct,Qt,O+.014));const X=Et>0?[k(_+.008,Ft,yt),k(_-.045,Ft+.01,f0)]:[k(_-.045,Ft+.01,f0),k(_+.008,Ft,yt)],K=Et>0?[k(_-.012,O,yt),k(_-.07,O+.015,f0)]:[k(_-.07,O+.015,f0),k(_-.012,O,yt)];l.quad(X[1],X[0],K[0],K[1]);const et=k(_-.045,Ft+.01,f0),mt=k(_-.23,Ft+.042,Zt),Z=k(_-.07,O+.015,f0),ut=k(_-.26,O+.048,Zt);Et>0?l.quad(mt,et,Z,ut):l.quad(et,mt,ut,Z);const It=Et*(P*.81),bt=Et*(P*.965),zt=q-.21,Gt=q-.09,Yt=Math.min(yt,It),Lt=Math.max(yt,It);yo(i,M(-_-.006,-_+.08,Yt,Lt,zt-.012),M(-_+.006,-_+.095,Yt,Lt,Gt+.012));const s0=k(-_-.01,zt,yt),o0=k(-_+.042,zt+.01,It),Ut=k(-_+.01,Gt,yt),t0=k(-_+.064,Gt+.01,It);Et>0?h.quad(s0,o0,t0,Ut):h.quad(o0,s0,Ut,t0);const w0=k(-_+.23,zt+.025,bt),x0=k(-_+.24,Gt+.025,bt);Et>0?h.quad(o0,w0,x0,t0):h.quad(w0,o0,t0,x0)}yo(i,M(-_-.002,-_+.09,-P*.6,P*.6,G+.08),M(-_+.008,-_+.1,-P*.64,P*.64,G+.17)),yo(l,M(_-.025,_+.01,-.23,.23,G+.16),M(_-.03,_+.008,-.23,.23,G+.255)),yo(l,M(-_-.01,-_+.025,-.23,.23,G+.2),M(-_-.008,-_+.03,-.23,.23,G+.295))}function Qa(e,o,t,n,s,a,c,i,l,h,u){const v=t(e),d=t(o.base.ironBlack),r=t(o.tyre),m=-c,f=a,x=u??ht(n,s),y=i*.5,w=l*.5;for(const z of[-1,1])for(const k of[-1,1]){const M=n+a*z*(y-.16)+m*k*(w-.16),p=s+c*z*(y-.16)+f*k*(w-.16);jt(r,dt(M-a*.03,x+.1,p-c*.03),dt(M+a*.03,x+.1,p+c*.03),.1,.1,8)}const g=(z,k,M)=>[n+a*z+m*M,x+k,s+c*z+f*M];yo(v,[g(-y+.07,.18,-w+.07),g(y-.07,.18,-w+.07),g(y-.07,.18,w-.07),g(-y+.07,.18,w-.07)],[g(-y+.02,h-.16,-w+.02),g(y-.02,h-.16,-w+.02),g(y-.02,h-.16,w-.02),g(-y+.02,h-.16,w-.02)]),Ie(v,n,s,a,c,-y-.02,y+.02,-w-.02,w+.02,x+h-.16,x+h-.08),yo(v,[g(-y,h-.08,-w),g(y,h-.08,-w),g(y,h-.08,w),g(-y,h-.08,w)],[g(-y+.1,h,-w+.08),g(y-.1,h,-w+.08),g(y-.1,h,w-.08),g(-y+.1,h,w-.08)]);for(const z of[-1,1])jt(d,dt(n+a*z*(y-.02),x+h*.56,s+c*z*(y-.02)),dt(n+a*z*(y+.07),x+h*.56,s+c*z*(y+.07)),.032,.028,6);Ie(d,n,s,a,c,-y*.6,y*.6,w+.01,w+.05,x+h-.14,x+h-.1)}function F3(e,o,t,n,s,a){const c=o(e.greenIgloo),i=o(e.base.ironBlack),l=o(e.base.steel),h=ht(t,n);jt(i,dt(t,h-.08,n),dt(t,h+.1,n),.74,.72,12);const u=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let m=0;m+1<u.length;m++)jt(c,dt(t,h+u[m][0],n),dt(t,h+u[m+1][0],n),u[m][1],u[m+1][1],12);jt(l,dt(t,h+1.63,n),dt(t,h+1.78,n),.06,.04,8);const v=Math.hypot(s,a)||1,d=s/v,r=a/v;jt(i,dt(t+d*.56,h+1.16,n+r*.56),dt(t+d*.69,h+1.2,n+r*.69),.14,.13,10)}function N3(e,o,t,n,s,a){const c=o(e.base.timberBench),i=o(e.base.ironBlack),l=ht(t,n),h=Math.hypot(s,a)||1,u=s/h,d=a/h,r=-u,m=1.55;for(let f=0;f<4;f++){const x=-.15+f*.105;Ie(c,t,n,d,r,-m*.5,m*.5,x-.044,x+.044,l+.425,l+.458)}for(let f=0;f<3;f++){const x=-.22-f*.025,y=l+.54+f*.115;Ie(c,t,n,d,r,-m*.5,m*.5,x-.016,x+.016,y,y+.088)}for(const f of[-m*.5+.14,m*.5-.14])Ie(i,t,n,d,r,f-.024,f+.024,.15,.2,l-.08,l+.44),Ie(i,t,n,d,r,f-.024,f+.024,-.25,-.2,l-.08,l+.86),Ie(i,t,n,d,r,f-.02,f+.02,-.22,.19,l+.39,l+.43),Ie(i,t,n,d,r,f-.022,f+.022,-.22,.18,l+.61,l+.645),Ie(i,t,n,d,r,f-.018,f+.018,.14,.18,l+.43,l+.62)}function B3(e,o,t,n,s,a){const c=o(e.base.steel),i=o(e.base.ceramicWhite),l=o(e.base.ironBlack),h=o(e.carGlass),u=ht(t,n),v=Math.hypot(s,a)||1,d=s/v,r=a/v,m=r,f=-d,x=3.25;jt(c,dt(t,u-.15,n),dt(t,u+x,n),.042,.036,10);const y=u+.84,w=u+2.28;Ie(c,t,n,m,f,-.37,.37,.04,.072,y-.02,w+.02),Ie(i,t,n,m,f,-.34,.34,.072,.08,y,w),Ie(i,t,n,m,f,-.34,.34,.032,.04,y,w),Ie(l,t,n,m,f,-.055,.055,.02,.14,u+2.7,u+2.79);const g=u+x;jt(l,dt(t,g-.02,n),dt(t+d*.42,g+.13,n+r*.42),.034,.028,6);const z=t+d*.44,k=n+r*.44,M=g+.14,p=(b,S,A)=>[z+m*b+d*A,M+S+A*.3,k+f*b+r*A];yo(l,[p(-.14,-.025,-.34),p(.14,-.025,-.34),p(.14,-.025,.34),p(-.14,-.025,.34)],[p(-.14,.025,-.34),p(.14,.025,-.34),p(.14,.025,.34),p(-.14,.025,.34)]),yo(h,[p(-.12,.025,-.31),p(.12,.025,-.31),p(.12,.025,.31),p(-.12,.025,.31)],[p(-.12,.034,-.31),p(.12,.034,-.31),p(.12,.034,.31),p(-.12,.034,.31)]),yo(i,[p(-.1,-.034,.02),p(.1,-.034,.02),p(.1,-.034,.3),p(-.1,-.034,.3)],[p(-.1,-.024,.02),p(.1,-.024,.02),p(.1,-.024,.3),p(-.1,-.024,.3)])}function V3(e,o,t,n,s,a){const c=o(e.base.steel),i=o(e.disabledBlue),l=o(e.sign("wheelchair")),h=ht(t,n),u=Math.hypot(s,a)||1,v=s/u,d=a/u,r=d,m=-v,f=2.15;jt(c,dt(t,h-.14,n),dt(t,h+f,n),.032,.03,12);const x=.25,y=h+f-.5,w=h+f;Ie(c,t,n,r,m,-x,x,.024,.042,y,w),Ie(i,t,n,r,m,-.242,x-.008,.042,.05,y+.008,w-.008);const g=(k,M,p)=>[t+r*k+v*p,M,n+m*k+d*p],z=x-.008;l.quadUV(g(-z,y+.008,.052),g(z,y+.008,.052),g(z,w-.008,.052),g(-z,w-.008,.052),[0,0],[1,0],[1,1],[0,1])}function U3(e,o){var h;const t=g0(39601),n=o(e.base.bark),s=o(e.base.palmBark),a=o(e.base.timberGreen),c=o(e.base.foliageCore),i=o(e.leaf),l=D1(t,.55,(u,v,d,r,m)=>jt(n,u,v,d,r,m),(u,v,d,r,m,f,x)=>R1(i,u,v,d,r,m,f,x));{const[u,v]=p1,d=.16;qr(c,i,t,u,v,4.45,.85,.78,36,d,.14,.4);const r=yn.island.tallPalm;wn(s,a,i,t,r.x,r.z,r.height,18);const m=yn.island.euphorbia;D3(n,a,t,m.x,m.z,m.height,d);for(const f of yn.island.plants){const[x,y]=f.at;As(s,a,i,t,x,y,f.scale,d)}for(const[f,x,y]of[[u+1.55,v-1.25,.95],[u-1.35,v+1.85,.85],[u+2,v+.15,.8]])ac(n,i,t,f,x,y,d)}{const u=yn.centreRowPalms.items,v=[9.6,10.6,9.1,11,8.6,10.1];for(let M=0;M<Ra.length;M++){const[p,b]=Ra[M],S=(h=u[M])==null?void 0:h.at,A=Number.isFinite(p)?p:S?S[0]:-80,E=Number.isFinite(b)?b:S?S[1]:-30;wn(s,a,i,t,A,E,v[M%v.length],16)}Ts(c,i,t,[ae(123,-1.35),ae(126.2,-1.35),ae(129.3,-1.35)],.76,1.24,!1,.56,.16,.44,0),Ts(c,i,t,[ae(129,-1.35),ae(129,-3.1),ae(129,-4.85)],.72,.94,!1,.56,.1,.34,0);const d=vs.junctionLawn,[r,m]=ae(d.pollardedTree.s,d.pollardedTree.o);R3(n,t,r,m);{const[M,p]=ae(129.6,-6.4),b=ht(M,p),S=(_,G,j)=>dt(M+_,b+G,p+j);co(n,[S(0,-.18,0),S(.05,.55,.04),S(.09,1.25,-.02),S(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const A=S(.02,1.85,-.06),E=[.2,1.85,3.45,5.05];for(const _ of E){const G=I(t,.95,1.35),j=A.clone().add(dt(Math.cos(_)*G*.55,I(t,.45,.72),Math.sin(_)*G*.55)),R=A.clone().add(dt(Math.cos(_)*G,I(t,.95,1.32),Math.sin(_)*G));co(n,[A,j,R],[.095,.062,.028],8,2),Gs(c,R.x,R.y+.12,R.z,.55,.36,.55,8,5);for(let T=0;T<18;T++){const q=T*2.39996+t()*.4,C=I(t,-.25,.85),W=Math.cos(C),B=dt(Math.cos(q)*W,Math.sin(C),Math.sin(q)*W),H=R.clone().addScaledVector(B,I(t,.12,.58)),N=I(t,.24,.36);Ee(i,H,B,N,N*.58,I(t,-1,1),.03,I(t,.38,.78))}}Gs(c,M,b+3.2,p,.92,.42,.92,10,6);for(let _=0;_<26;_++){const G=_*2.39996+t()*.35,j=I(t,.15,1.45),R=dt(M+Math.cos(G)*j,b+I(t,2.85,3.68),p+Math.sin(G)*j),T=dt(Math.cos(G)*.75,I(t,.1,.85),Math.sin(G)*.75),q=I(t,.24,.38);Ee(i,R,T,q,q*.56,I(t,-1.1,1.1),.03,I(t,.4,.8))}const[D,P]=ae(129.1,-7.2);Es(a,i,t,D,P,.52)}const[f,x]=ae(d.featheryTree.s,d.featheryTree.o);xn(n,i,t,f,x,4.6,2.1,.34,.74,.18,5);const[y,w]=ae(d.birdOfParadise.s,d.birdOfParadise.o);Es(a,i,t,y,w,.8);const[g,z]=vs.junctionLantern.at,k=Math.max(.14,sc(g,z)+.055-ht(g,z));Rr(e,o,g,z,vs.junctionLantern.height,k);for(const M of yn.westStripTrees.items){const[p,b]=M.at,S=sc(p,b);M.kind==="palm"?wn(s,a,i,t,p,b,9.4*M.scale,16,S):xn(n,i,t,p,b,5.8*M.scale,2.5*M.scale,.26,.64,.19,4,S)}for(const[M,p]of[[10,24],[32,46],[54,68],[82,95]])Ja(c,n,i,t,[zn(M,3.65),zn(p,3.65)],.55,.65,!1,0,.16,.38,sc)}{const u=o(e.plaster),v=o(e.base.timberDark),d=o(e.base.ironBlack),r=-42.75,m=-41.25,f=7.75,[x,y]=qe(0,0),[w,g]=qe(0,-1),z=Math.hypot(w-x,g-y)||1,k=(w-x)/z,M=(g-y)/z,p=(G,j)=>{const R=Math.abs(j-G),T=[],q=Math.max(2,Math.round(R/4));for(let N=0;N<=q;N++)T.push(qe(nt(G,j,N/q),f));Ts(c,i,t,T,1.04,3.65,!1,0,.1,.42,0);const C=G+.4,W=j-.4;if(W<=C)return;const H=Math.max(2,Math.round((W-C)/1.18)+1);for(let N=0;N<H;N++){const V=H>1?N/(H-1):.5,U=nt(C,W,V),Q=N===0||N===H-1,ct=Q?.04:I(t,0,.16),[wt,pt]=qe(U,f+ct),qt=5.1+.55*Math.sin(U*.14+.5)+.32*Math.cos(U*.33)+I(t,-.28,.34),Nt=Math.max(4.35,Math.min(6.1,qt)),$t=Q?.6:I(t,.6,.7);C3(c,i,t,wt,pt,Nt,$t,k,M)}};p(-98,r-.38),p(m+.38,-11.2);{const G=qe(r,f),j=qe(m,f),R=j[0]-G[0],T=j[1]-G[1],q=Math.hypot(R,T)||1,C=R/q,W=T/q,B=qe((r+m)*.5,f),H=ht(B[0],B[1]);for(const V of[r-.18,m+.18]){const[U,Q]=qe(V,f-.1),ct=ht(U,Q);Ie(u,U,Q,C,W,-.18,.18,-.2,.2,ct-.16,ct+2.28),Ie(u,U,Q,C,W,-.22,.22,-.24,.24,ct+2.28,ct+2.36)}const N=9;for(let V=0;V<N;V++){const U=nt(-q*.48,q*.48,V/N),Q=nt(-q*.48,q*.48,(V+.86)/N);Ie(v,B[0],B[1],C,W,U,Q,-.028,.028,H+.05,H+2.02)}Ie(v,B[0],B[1],C,W,-q*.49,q*.49,-.045,.045,H+.35,H+.47),Ie(v,B[0],B[1],C,W,-q*.49,q*.49,-.045,.045,H+1.56,H+1.68),Ie(d,B[0],B[1],C,W,q*.34,q*.46,-.06,.06,H+1.02,H+1.12)}const b=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[G,j,R,T]of b)q3(n,i,t,G,j,R,T,.34);for(const G of yn.eastRoadTrees.items.slice(0,4)){const[j,R]=G.at;xn(n,i,t,j,R,9.2*G.scale,3.1*G.scale,.22,.52,.24,5)}const[S,A]=[-100.4,-70.6];wn(s,a,i,t,S,A,11.2,18,ht(S,A)+.195);const[E,D]=qe(2.6,-5.6),[P,_]=qe(8.2,-4.4);wn(s,a,i,t,E,D,11.8,18),wn(s,a,i,t,P,_,10.6,16)}{const u=xo.parterre.corners,[v,d,r,m]=u,f=(v[0]+d[0]+r[0]+m[0])/4,x=(v[1]+d[1]+r[1]+m[1])/4,y=d[0]-v[0],w=d[1]-v[1],g=Math.hypot(y,w)||1,z=y/g,k=w/g,M=m[0]-v[0],p=m[1]-v[1],b=Math.hypot(M,p)||1,S=M/b,A=p/b,E=g*.5,D=b*.5,P=(O,X)=>[f+z*O+S*X,x+k*O+A*X],_=xo.parterre.hedge.inset,G=E-_,j=D-_;Ja(c,n,i,t,[P(-G,-j),P(G,-j),P(G,j),P(-G,j)],.55,.65,!0,.04,.14,.36);const[R,T]=xo.parterre.fountain.centre;qr(c,i,t,R,T,xo.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const O of[-1,1])for(const X of[-1,1]){const K=[P(O*(G-1.15),X*(j-1.25)),P(O*.9,X*(j-1.25)),P(O*.9,X*3.8),P(O*(G-1.15),X*1.6)];Ja(c,n,i,t,K,.32,.44,!0,.04,.14,.38);const[et,mt]=P(O*(G-2),X*(j-2.3));l.shrub(dt(et,ht(et,mt)-.1,mt),O*2+X,.52,.55,1.68)}const[q,C]=xo.parterre.nwCorner.topiaryAt,W=ht(q,C);jt(n,dt(q,W-.14,C),dt(q,W+.55,C),.13,.1,8),jt(c,dt(q,W+.42,C),dt(q,W+1.38,C),.56,.54,12);for(let O=0;O<18;O++){const X=O/18*Math.PI*2,K=W+.48+O%3*.32;M1(n,i,t,dt(q,K,C),dt(Math.cos(X),.25,Math.sin(X)).normalize(),.52,.22,.12,4,.12,.34)}const[B,H]=xo.parterre.nwCorner.yuccaAt;ac(n,i,t,B,H,.72);const N=.18;Ts(c,i,t,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,N,.12,.38,2),Ts(c,i,t,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,N,.12,.38,2);for(const O of yn.southEnd.plants){const[X,K]=O.at;O.kind==="norfolk_pine"?W3(n,c,i,t,X,K,13.5):O.kind==="fan_palm"?As(s,a,i,t,X,K,O.scale,N):O.kind==="bird_of_paradise"?Es(a,i,t,X,K,O.scale*1.12,N):wn(s,a,i,t,X,K,9.2*O.scale,16,ht(X,K)+N)}Es(a,i,t,-47.4,32.2,1.18,N),Es(a,i,t,-48.6,33.3,1.05,N),As(s,a,i,t,-49.7,33.6,.88,N),As(s,a,i,t,-55.4,34.6,.86,N),ac(n,i,t,-47,32.5,.78,N);const Q=xo.courtyard;xn(n,i,t,Q.shadeTree.at[0],Q.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),wn(s,a,i,t,Q.officePalm.at[0],Q.officePalm.at[1],10.6,16);for(const O of Q.southPalms)As(s,a,i,t,O.at[0],O.at[1],O.scale);const[ct,wt]=Ue.binYard.front,pt=wt[0]-ct[0],qt=wt[1]-ct[1],Nt=Math.hypot(pt,qt)||1,$t=pt/Nt,i0=qt/Nt,xt=-.8547,n0=.5191,d0=(O,X)=>[ct[0]+$t*O+xt*X,ct[1]+i0*O+n0*X],Et=ht((ct[0]+wt[0])*.5,(ct[1]+wt[1])*.5),yt=Et+2.72;for(const[O,X]of[[3.75,.34],[10.4,-.32]]){const[K,et]=d0(O,X),[mt,Z]=d0(O+.15,X*.6),[ut,It]=d0(O+.3,.02),bt=dt(K,ht(K,et)-.16,et),zt=dt(mt,Et+1.35,Z),Gt=dt(ut,yt+.12,It);co(n,[bt,zt,Gt],[.09,.068,.05],10,2)}{const[X,K]=d0(.25,.04);let et=dt(X,yt+.12,K);for(let mt=1;mt<=12;mt++){const Z=nt(.25,13.85,mt/12),[ut,It]=d0(Z,.05+.08*Math.sin(Z*1.1)),bt=dt(ut,yt+.12+.07*Math.cos(Z*1.4),It);jt(n,et,bt,.042,.034,6),et=bt}}const f0=36;for(let O=0;O<f0;O++){const X=O/(f0-1),K=nt(.28,13.82,X),[et,mt]=d0(K,.1+.07*Math.sin(K*1.35)),Z=Math.exp(-Math.pow((K-4.8)/2.6,2))*.14,ut=.8+.15*Math.sin(K*.85+.3)+.1*Math.cos(K*1.95-.6)+Z+I(t,-.05,.05),It=Math.max(.62,Math.min(1.12,ut)),bt=I(t,.44,.62);Gs(c,et+xt*.06,yt+It*.36,mt+n0*.06,.34,It*.42,.34,8,5);for(let Gt=0;Gt<32;Gt++){const Yt=Gt*2.39996+t()*.45,Lt=I(t,-.12,.96),s0=Math.cos(Lt),o0=dt(Math.cos(Yt)*s0,Math.sin(Lt),Math.sin(Yt)*s0),Ut=I(t,-.34,.34),t0=I(t,-.32,bt*.82),w0=I(t,.02,It*.92),x0=dt(et+$t*Ut+xt*t0,yt+w0,mt+i0*Ut+n0*t0),V0=Gt%6===0,G0=V0?I(t,.12,.17):I(t,.14,.2);Ee(i,x0,o0,G0,G0*I(t,.62,.78),I(t,-1.3,1.3),G0*.13,V0?I(t,1.06,1.44):I(t,.22,.62))}const zt=.44+.08*Math.sin(K*1.4+.9)+I(t,-.05,.06);for(let Gt=0;Gt<16;Gt++){const Yt=(Gt+I(t,.05,.95))/16,Lt=-Yt*zt,s0=nt(.4,.16,Yt)+I(t,-.05,.07),o0=I(t,-.26,.26),Ut=dt(et+$t*o0+xt*s0,yt+.14+Lt,mt+i0*o0+n0*s0),t0=dt(xt*I(t,.32,.78)+$t*I(t,-.45,.45),I(t,-.96,-.22),n0*I(t,.32,.78)+i0*I(t,-.45,.45)),w0=Gt%6===1,x0=w0?I(t,.11,.16):I(t,.13,.19);Ee(i,Ut,t0,x0,x0*I(t,.6,.76),I(t,-1.1,1.1),x0*.13,w0?I(t,1.06,1.44):I(t,.22,.6))}for(let Gt=0;Gt<7;Gt++){const Yt=(Gt+.5)/7,Lt=dt(et-xt*I(t,.18,.36)+$t*I(t,-.22,.22),yt+.14-Yt*.36,mt-n0*I(t,.18,.36)+i0*I(t,-.22,.22)),s0=dt(-xt*.55+$t*I(t,-.35,.35),I(t,-.75,.15),-n0*.55+i0*I(t,-.35,.35)),o0=Gt===0,Ut=I(t,.13,.19);Ee(i,Lt,s0,Ut,Ut*.68,I(t,-1,1),Ut*.12,o0?I(t,1.08,1.42):I(t,.24,.56))}}const Zt=Ue.binStoreDetails.front.shrub;Ja(c,n,i,t,[d0(Zt.from,.48),d0(Zt.to,.48)],Zt.depth,Zt.height,!1,0,.12,.34);const Ct=Ue.binStoreDetails.front.planter,[Qt,Ft]=d0(Ct.t,.375);l.shrub(dt(Qt,Et+.42,Ft),9.1,Ct.plantHeight,.42,1.24)}{const[u,v]=go.barriers;Cr(e,o,u.pivot,u.restPost,0),u.bollard&&Wr(e,o,u.bollard[0],u.bollard[1],.87),Cr(e,o,v.pivot,v.restPost,68);const[d,r]=Ao.lantern.at;Rr(e,o,d,r,3.55,.05);{const Ct=bn.frame.origin,Qt=bn.frame.toward,Ft=J0(Ct,[Qt[0]-Ct[0],Qt[1]-Ct[1]]),O=(X,K)=>rt(Ft,X,1.25);Ts(c,i,t,[O(.85),O(3.55),O(6.2)],.54,.72,!1,.58,.14,.38,0)}{const Ct=Ao.juanGrisMouth.planter,[Qt,Ft]=Ct.at,O=ht(Qt,Ft);l.climber(dt(Qt,O+Ct.height-.12,Ft),dt(Qt-.15,O+1.05,Ft-.1),dt(Qt-.42,O+1.78,Ft-.2),1.26);for(let X=0;X<26;X++){const K=X/26,et=dt(Qt-K*.48+I(t,-.18,.18),O+Ct.height+.16+K*1.18,Ft-K*.22+I(t,-.12,.18)),mt=dt(I(t,-.6,.6),I(t,-.35,.75),I(t,.2,.9)),Z=X%4===0,ut=Z?I(t,.11,.16):I(t,.12,.18);Ee(i,et,mt,ut,ut*.68,I(t,-1.1,1.1),.02,Z?I(t,1.06,1.44):I(t,.24,.58))}}{xn(n,i,t,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const Ct=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[Qt,Ft]=Ao.juanGrisMouth.plaque.face;for(let X=0;X+1<Ct.length;X++){const K=Ct[X],et=Ct[X+1],mt=4;for(let Z=0;Z<mt;Z++){const ut=(Z+.5)/mt,It=nt(K[0],et[0],ut)-Qt*.14,bt=nt(K[1],et[1],ut)-Ft*.14,zt=ht(It,bt)+1.96;Gs(c,It,zt+.18,bt,.28,.22,.28,7,4);for(let Gt=0;Gt<19;Gt++){const Yt=Gt%4===0,Lt=dt(It+I(t,-.35,.35)+Qt*I(t,-.22,.28),zt+I(t,-.22,.52),bt+I(t,-.35,.35)+Ft*I(t,-.22,.28)),s0=dt(Qt*I(t,-.2,.85)+I(t,-.4,.4),I(t,-.45,.85),Ft*I(t,-.2,.85)+I(t,-.4,.4)),o0=Yt?I(t,.12,.17):I(t,.13,.2);Ee(i,Lt,s0,o0,o0*.7,I(t,-1.2,1.2),o0*.12,Yt?I(t,1.06,1.44):I(t,.22,.6))}}}const O=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[X,K,et]of O)wn(s,a,i,t,X,K,et,16);xn(n,i,t,-118.2,-66,4.9,2.2,.22,.56,.18,5),xn(n,i,t,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const m=.195,f=.22;for(const Ct of Ao.planting){const[Qt,Ft]=Ct.at;Ct.kind==="bird_of_paradise"?Es(a,i,t,Qt,Ft,Ct.scale,m):Ct.kind==="cycad"?As(s,a,i,t,Qt,Ft,Ct.scale*.65,m):Ct.kind==="feathery_tree"?xn(n,i,t,Qt,Ft,5.4*Ct.scale,2.3*Ct.scale,.32,.68,.17,4,ht(Qt,Ft)+m):Ct.kind==="bougainvillea"&&l.shrub(dt(Qt,ht(Qt,Ft)+f-.04,Ft),Qt,1.2*Ct.scale,.85*Ct.scale,1.28)}{const Ct=ti.surfaces.find(X=>X.id==="picasso-entry-planter"),Qt=(Ct==null?void 0:Ct.outline)??[],Ft=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],O=o(e.base.bark);for(const[X,K,et]of Ft){const mt=ht(X,K)+f;Gs(O,X,mt+.02,K,et*.92,.075,et*.92,8,4),Gs(c,X,mt+et*.32,K,et*.72,et*.42,et*.72,8,5);for(let Z=0;Z<22;Z++){const ut=Z*2.39996+t()*.5,It=et*I(t,.1,.95),bt=mt+I(t,.05,et*.88),zt=dt(X+Math.cos(ut)*It,bt,K+Math.sin(ut)*It),Gt=dt(Math.cos(ut)*I(t,.35,.95),I(t,.25,.95),Math.sin(ut)*I(t,.35,.95)),Yt=Z%5===0,Lt=Yt?I(t,.09,.14):I(t,.11,.18);Ee(i,zt,Gt,Lt,Lt*.72,I(t,-1.1,1.1),.02,Yt?I(t,1.08,1.44):I(t,.16,.56))}}for(const[X,K]of Qt){const et=nt(X,-112,.28),mt=nt(K,-64.3,.28);if(Math.hypot(et- -111.8,mt- -64.1)<.42)continue;const Z=ht(et,mt)+f;for(let ut=0;ut<8;ut++){const It=ut*2.39996+t()*.4,bt=dt(et+Math.cos(It)*.14,Z+I(t,.04,.18),mt+Math.sin(It)*.14),zt=dt(Math.cos(It)*.7,I(t,.3,.9),Math.sin(It)*.7),Gt=I(t,.1,.16);Ee(i,bt,zt,Gt,Gt*.7,I(t,-1,1),.018,ut===0?I(t,1.1,1.42):I(t,.18,.54))}}}for(const Ct of pi)L3(e,o,Ct);const[x,y]=go.southRow.points,w=J0(x,[y[0]-x[0],y[1]-x[1]]),[g,z]=rt(w,6.35,2.05);V3(e,o,g,z,-w.cx,-w.cz);const[k,M]=rt(w,-1.55,1.85);Wr(e,o,k,M,.87);const[p,b]=xo.parterre.nwCorner.benchAt;N3(e,o,p,b,-.85,.52);const[S,A]=xo.parterre.nwCorner.signAt;B3(e,o,S,A,-.52,-.85);const[E,D]=Ue.binYard.front,P=D[0]-E[0],_=D[1]-E[1],G=Math.hypot(P,_)||1,j=P/G,R=_/G,T=Ue.frame.east,q=ht((E[0]+D[0])*.5,(E[1]+D[1])*.5)+.02,C=Ue.binStoreDetails.containers,[W,B,H]=C.size;for(let Ct=0;Ct<C.count;Ct++){const Qt=nt(C.from,C.to,Ct/Math.max(1,C.count-1)),Ft=E[0]+j*Qt+T[0]*C.inward,O=E[1]+R*Qt+T[1]*C.inward;Qa(e.yellowBin,e,o,Ft,O,j,R,W,B,H,q)}{const Ct=o(e.base.ironBlack),Qt=o(e.base.ceramicWhite),Ft=Ue.binStoreDetails.inside.lantern,O=-11.5+Ft.fromNorthWall,[X,K]=qe(O,-.14),[et,mt]=qe(O,-.14-Ft.out),Z=Math.min(q+Ft.y,q+2.35);Ie(Ct,X,K,j,R,-.05,.05,-.02,.02,Z-.34,Z+.08),jt(Ct,dt(X,Z,K),dt(et,Z,mt),.018,.016,6),jt(Ct,dt(X,Z-.3,K),dt(nt(X,et,.72),Z,nt(K,mt,.72)),.013,.012,5),jt(Ct,dt(et,Z,mt),dt(et,Z+.08,mt),.04,.1,6),jt(Qt,dt(et,Z+.08,mt),dt(et,Z+.32,mt),.1,.15,6),jt(Ct,dt(et,Z+.32,mt),dt(et,Z+.48,mt),.19,.02,6)}const N=[-34.24,9.81],V=[-5.33,43.75],U=Math.hypot(V[0]-N[0],V[1]-N[1])||1,Q=(V[0]-N[0])/U,ct=(V[1]-N[1])/U,wt=-ct,pt=Q,qt=(Ct,Qt)=>[N[0]+Q*Ct+wt*Qt,N[1]+ct*Ct+pt*Qt];for(const Ct of[17.4,19.3]){const[Qt,Ft]=qt(Ct,1.05);F3(e,o,Qt,Ft,wt,pt)}const[Nt,$t]=qt(21.4,1);Qa(e.disabledBlue,e,o,Nt,$t,Q,ct,1.32,1.04,1.44);const[i0,xt]=qt(23.1,1);Qa(e.yellowBin,e,o,i0,xt,Q,ct,1.32,1.04,1.44);const[n0,d0,Et]=ka.containers.size,yt=Math.atan2(49.6-48.9,-6.6- -8),f0=Math.cos(yt),Zt=Math.sin(yt);for(const[Ct,Qt]of ka.containers.centres)Qa(e.greyBin,e,o,Ct,Qt,f0,Zt,n0,d0,Et);{const[Ct,Qt]=xc,Ft=ht(Ct,Qt),O=o(e.blueBollard),X=o(e.base.ironBlack);k1(X,Ct,Ft,Qt,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const K=.78,et=.136;k1(O,Ct,Ft,Qt,[[et,.015],[et,K*.36],[et,K*.52],[et,K*.64],[et,K*.8],[et,K-.048],[et*.94,K-.024],[et*.72,K-.008],[et*.36,K],[0,K+.004]],20,1,K);const mt=_n.eastTerrace.ring,Z=mt[3],ut=mt[4],It=ut[0]-Z[0],bt=ut[1]-Z[1],zt=Math.hypot(It,bt)||1,Gt=It/zt,Yt=bt/zt,Lt=-Yt,s0=Gt,o0=(ht(Z[0],Z[1])+ht(ut[0],ut[1]))*.5,Ut=o0+3.6,t0=[.81,.84,.87,.9,.93,.955,.98];for(let st=0;st<t0.length;st++){const _t=t0[st],Wt=Z[0]+It*_t+Lt*1.45,Kt=Z[1]+bt*_t+s0*1.45,e0=dt(Wt,Ut+I(t,.05,.28),Kt),y0=I(t,.85,1.55),de=I(t,.25,.82),xe=I(t,-.4,.4),fe=dt(Wt+Lt*y0*.52+Gt*xe*.5,e0.y-de*.32,Kt+s0*y0*.52+Yt*xe*.5),W0=dt(Wt+Lt*y0+Gt*xe,Math.max(o0+2.65,e0.y-de),Kt+s0*y0+Yt*xe);co(n,[e0,fe,W0],[.016,.01,.005],6,2);for(let O0=0;O0<18;O0++){const ne=.16+.84*(O0/17),ue=ne<.5?e0.clone().lerp(fe,ne*2):fe.clone().lerp(W0,(ne-.5)*2),ke=O0%2===0?1:-1,_e=dt(Lt*I(t,.45,.9)+Gt*ke*I(t,.25,.72),I(t,-.75,.15),s0*I(t,.45,.9)+Yt*ke*I(t,.25,.72)),Se=I(t,.12,.19);Ee(i,ue,_e,Se,Se*I(t,.24,.34),I(t,-.9,.9),.014,I(t,.34,.68))}}{const st=Z[0]+It*.68-Lt*2.8,_t=Z[1]+bt*.68-s0*2.8;xn(n,i,t,st,_t,7.6,2.5,.1,.34,.24,5)}const w0=fc.points,x0=w0[1],V0=w0[2],G0=V0[0]-x0[0],Jt=V0[1]-x0[1],a0=Math.hypot(G0,Jt)||1,p0=G0/a0,h0=Jt/a0,m0=h0,A0=-p0,q0=1.95;for(let st=0;st<12;st++){const _t=nt(.42,.94,st/11),Wt=x0[0]+G0*_t-m0*.48,Kt=x0[1]+Jt*_t-A0*.48,y0=ht(Wt,Kt)+q0,de=I(t,.32,.86),xe=dt(Wt+m0*.26,y0+de*.55,Kt+A0*.26);jt(n,dt(Wt,y0-.5,Kt),xe,.022,.01,5);for(let fe=0;fe<14;fe++){const W0=fe*2.39996+t()*.5,O0=dt(Wt+p0*I(t,-.35,.35)+m0*I(t,-.05,.42),y0+I(t,-.04,de),Kt+h0*I(t,-.35,.35)+A0*I(t,-.05,.42)),ne=dt(m0*I(t,.2,.85)+p0*Math.cos(W0)*.55,I(t,.15,.95),A0*I(t,.2,.85)+h0*Math.cos(W0)*.55),ue=fe===0&&st%2===0,ke=I(t,.11,.18);Ee(i,O0,ne,ke,ke*I(t,.42,.64),I(t,-1,1),.018,ue?I(t,1.08,1.42):I(t,.18,.58))}}}}}function H3(e,o){const t=new oo;t.name="X3";const n=T3(e),s=new Map;function a(c){let i=s.get(c);return i||(i=new j0,s.set(c,i)),i}A3(n,a,o),P3(n,a),U3(n,a);for(const[c,i]of s){if(i.vertexCount===0)continue;const l=new B0(i.build(),c);l.receiveShadow=!0,l.castShadow=c!==o&&c!==n.asphalt&&c!==n.asphaltStripe&&c!==n.disabledBlue&&c!==n.laneConcrete&&c!==n.gravel&&c!==n.sea&&c!==n.castIronGrate&&c.name!=="x3-plaster-clean",l.name="X3-"+(c.name||"mesh"),t.add(l)}return t}function O3(e,o){const t=g0(2446),n=o(e.bark),s=o(_0({key:"e1-garden",params:{side:qo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),a=D1(t,.65,(d,r,m,f,x)=>jt(n,d,r,m,f,x),(d,r,m,f,x,y,w)=>{const g=new at(-Math.sin(r),0,Math.cos(r)).multiplyScalar(f*.5),z=d.clone().add(new at(Math.cos(r)*m,x-y,Math.sin(r)*m)),k=d.clone().lerp(z,.48);k.y+=y*.26,s.seed=w,s.quad(me(d),me(k.clone().add(g)),me(z),me(k.sub(g)))}),{pollardedTree:c,floweringShrub:i,lantern:l}=vs.furtherNorthLawn,h=L0(c.s,c.o,oe+1.78);jt(n,L0(c.s,c.o,oe),h,.21,.16,9);for(let d=0;d<7;d++){const r=L0(c.s+.48*Math.cos(d*2.4),c.o+.46*Math.sin(d*2.4),oe+2.25+t()*.44);jt(n,h,r,.11,.064,8),a.shrub(r,d,.42,.21)}a.shrub(L0(i.s,i.o,oe),i.s,i.height,i.radius,1.2);for(const d of[-1,1])a.climber(L0(104.2+d*.83,-4.35,oe),L0(104.2+d*.76,-4.38,1.43),L0(104.2+d*1.63,-4.39,1.83),1.25);const u=o(e.ironGreen);jt(u,L0(l.s,l.o,oe),L0(l.s,l.o,l.height+oe),.048,.033,10),jt(u,L0(l.s,l.o,l.height+oe),L0(l.s,l.o,l.height+oe+.08),.09,.2,8),jt(o(e.ceramicWhite),L0(l.s,l.o,l.height+oe+.08),L0(l.s,l.o,l.height+oe+.35),.15,.21,8),jt(u,L0(l.s,l.o,l.height+oe+.35),L0(l.s,l.o,l.height+oe+.55),.26,.017,8);const v=o(e.timberGreen);for(const d of vs.candelabraCacti.items){const r=L0(d.s,d.o,.88);jt(n,L0(d.s,d.o,-.36),r,d.trunkRadius,d.trunkRadius*.68,9);for(let m=0;m<22;m++){const f=m*2.4,x=(.12+.32*t())*d.spread,y=d.s+Math.cos(f)*x,w=d.o+Math.sin(f)*x*.68,g=L0(y,w,1.5+t()*.61),z=L0(y,w,d.height-.9*t());jt(v,r,g,.105,.086,6),jt(v,g,z,.091,.045,6);const k=L0(y+.19*Math.cos(f),w+.19*Math.sin(f),g.y+.35);jt(v,g,k,.071,.056,6),jt(v,k,L0(y+.19*Math.cos(f),w+.19*Math.sin(f),z.y-.26),.055,.027,6)}}return a}function $3(e,o){const t=new oo;t.name="E1";const n=new Map;function s(m){return n.has(m)||n.set(m,new j0),n.get(m)}function a(m,f,x){const[y,w]=ae(m,f);return[y,x,w]}function c(m,f,x,y,w,g,z,k=z){lo(s(m),[a(f,y,z),a(f,w,z),a(x,w,k),a(x,y,k)],0,g)}const i=s(o),l=[[Vs,0],[Vs+.5,-.012],[90.8,-.012],[93.1,oe-.014],[Ks,oe-.014]];for(let m=1;m<l.length;m++){const[f,x]=l[m-1],[y,w]=l[m];i.quad(a(f,-6,0),a(f,-5,x),a(y,-5,w),a(y,-6,0)),i.quad(a(f,-5,x),a(f,2,x),a(y,2,w),a(y,-5,w)),i.quad(a(f,2,x),a(f,3,0),a(y,3,0),a(y,2,w))}c(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const h=Wi();c(h,Vs,ua,-.95,.95,-.4,0),c(h,ua,Ia,pa,.95,-.4,0,oe);for(const[m,f]of[ua,cs[1],cs[0]].entries()){const x=[cs[1],cs[0],Ia][m],y=Rs((f+x)/2,-.4);c(e.stucco,f,x,-.95,pa,-.4,y-.032);const w=m===2?x:x-.085;c(h,f,w,-.95,pa,y-.032,y),w<x&&c(e.junctionStone,w,x,-.95,pa,y-.032,y)}c(h,Ia,96.6,-.95,.95,-.4,oe),c(h,94.6,96.6,-2,-.95,-.4,oe),c(h,96.6,Ks,-.95,.95,-.4,oe),c(e.lawn,96.6,110.75,-4.8,-.95,-.4,oe);const u=B1.gardenWall;c(e.stucco,...Ds(u.s),-4.76,-4.54,-.4,oe+u.heightStart,oe+u.heightEnd),c(e.stucco,...Ds(u.s),-4.23,-4.07,-.4,oe+.15,oe+.38),c(e.stucco,Vs,78.2,1.25,1.45,-.4,1.85),c(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Rs(93,.6));for(const m of[83.5,90]){c(e.timberDark,m-.47,m+.47,1.2,1.26,0,1.89);for(let f=0;f<8;f++)c(e.timber,m-.45+f*.114,m-.344+f*.114,1.18,1.21,.02,1.86)}for(let m=0;m<24;m++){const f=u.door.s-.575+m*.048,x=y=>Math.sqrt(Math.max(0,y*y-(f+.024-u.door.s)**2));c(e.painted,f,f+.048,-4.55,-4.46,oe,oe+1.58+x(.58)),Math.abs(f+.024-u.door.s)<.46&&c(e.timberDark,f,f+.047,-4.47,-4.44,oe,oe+1.49+x(.46))}const v=O3(e,s);for(const m of Rc.planters){const[f,x]=m.s;if(f<71||x>Ks)continue;const[y,w]=[...m.o].sort((k,M)=>k-M),g=k=>Math.max(Rs(k,y),Rs(k,w),Rs(k,.5))+m.height,z=[f,ua,...cs.slice().reverse(),x].filter(k=>k>=f&&k<=x);for(let k=1;k<z.length;k++){const M=z[k-1],p=z[k];c(e.painted,M,p,y,w,-.4,g(M),g(p));const b=Math.min(.055,(w-y)*.2);c(e.soil,M+.025,p-.025,y+b,w-b,-.38,g(M)+.006,g(p)+.006);const S=m.height>.3||m.id==="cervantes-alberto-corner-bed";S&&m.coping!=="brick"&&c(e.foliageCore,M+.008,p-.008,y+.074,w-.074,Math.min(g(M),g(p)),g(M)+.89,g(p)+.89);const A=Math.ceil((p-M)/.5);for(let E=0;E<A;E++){const D=(E+.5)/A,P=M+(p-M)*D,_=L0(P,(y+w)/2,g(M)*(1-D)+g(p)*D);v.shrub(_,P,m.coping==="brick"?.36:S?1.16:.44,Math.min(.315,(w-y)*.4),S?0:1.25)}}m.coping==="brick"&&c(e.terracotta,f,x,y-.015,y+.135,g(f),g(f)+.038)}const d=B1.seatPillar;c(e.stucco,...Ds(d.s),-1.8,-.95,-.4,oe+d.seatHeight),c(e.stucco,...Ds(d.s),-1.8,-1.37,oe+d.seatHeight,oe+d.pillarHeight),c(e.stucco,118.56,119.29,-1.8,-1.37,oe+d.pillarHeight,oe+d.crestHeight),c(e.painted,119.4,119.426,-1.753,-1.412,oe+.54,oe+1.28),c(e.coping,119.426,119.431,-1.723,-1.442,oe+.57,oe+1.25),c(e.ceramicBlue,118.82,119.03,-1.37,-1.346,oe+1.15,oe+1.36);const r=B1.brickSteps;for(let m=0;m<r.risers;m++){const f=-.95-m*.28,x=oe+r.totalRise*(m+1)/r.risers;c(e.painted,...Ds(r.s),f-.28,f,-.4,x-.036);for(let y=0;y<6;y++){const w=r.s[0]+y*.126;c(e.terracotta,w,w+.124,f-.28,f+.015,x-.036,x)}}c(e.terracotta,...Ds(r.s),-2.18,-1.79,-.4,oe+r.totalRise);for(const[m,f]of n){const x=new B0(f.build(),m);x.receiveShadow=!0,x.castShadow=m!==o,x.name="E1-"+m.name,t.add(x)}return t.add(H3(e,o)),t}function Ds(e){return[e[0],e[1]]}function Y3({x0:e,x1:o,z0:t,z1:n}){const[s,a]=ae(71.7,-6),[c,i]=ae(123,-6),[l,h]=ae(123,3),[u,v]=ae(71.7,3),d=Math.min(n,ao.z1),r=new Fn([[e,-n],[e,-t],[-118,-t],[c,-i],[s,-a],[u,-v],[l,-h],[-84,-34],[-84,-d],[o,-d],[o,-n]].map(([m,f])=>new je(m,f)));return new I2(r).rotateX(-Math.PI/2)}function X3(e){const o=new oo;o.name="D2";const t=_0({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function s(w){return n.has(w)||n.set(w,new j0),n.get(w)}function a(w,g,z=Ln(w)){const[k,M]=fs(w,g);return[k,z,M]}const c=[[-70,2],[-2,2],[...Cn(...ae(2,-1.03))],[...Cn(...ae(2,1.03))],[2,6.49],[44,6.49],[...Cn(...pn(0,-1))],[...Cn(...pn(0,1))],[...Cn(...pn(0,3.6))],[51,2],[105,2]];for(let w=1;w<c.length;w++){const[g,z]=c[w-1],[k,M]=c[w];s(t).quadUV(a(g,-2.4),a(k,-2.4),a(k,M),a(g,z),[g,-2.4],[k,-2.4],[k,M],[g,z]),s(e.stucco).quad(a(g,z),a(k,M),a(k,M,0),a(g,z,0))}function i(w,g,z,k,M,p,b){const[S,A]=fs((g+z)/2,(k+M)/2);s(w).obox(S,A,m1.ax,m1.az,z-g,M-k,p,b)}for(let w=-70;w<105;w++){const g=Ln(w);i(e.painted,w,w+1,-2.46,-2.19,0,g+.12),i(e.stucco,w,w+1,-2.65,-2.4,g+.1,g+.42),i(e.foliageCore,w,w+1,-3.8,-2.36+.035*Math.sin(w*2),g+.4,g+1.96+.05*Math.sin(w))}const l=g0(2269),h=new Nc(new Ho(1,1),e.foliageCore,352),u=new _2;for(let w=0;w<16;w++){const g=-64+w*11+l()*3,z=6+l()*5;i(e.bark,g-.17,g+.17,-5.78,-5.44,0,z);for(let k=0;k<22;k++){const M=k*2.4,[p,b]=fs(g+Math.min(2.4,k*.23)*Math.sin(M),-5.6+Math.min(2.4,k*.23)*Math.cos(M));u.position.set(p,z-1.6+l()*3.6,b),u.scale.set(1.1+l(),1.35+l()*1.7,1.1+l()),u.rotation.set(.22*l(),M,.33*l()),u.updateMatrix(),h.setMatrixAt(w*22+k,u.matrix)}}h.name="D2-west-screen",h.castShadow=h.receiveShadow=!0,o.add(h);for(const[w,g]of[[-160,-24],[50,180]])s(e.lawn).quad(a(w,-35,-.12),a(g,-35,-.12),a(g,48,-.12),a(w,48,-.12));for(const[w,g]of[[-70,-2],[51,105]])s(e.lawn).quad(a(w,2),a(g,2),a(g,6.5),a(w,6.5));for(const w of[-69,103])i(e.lawn,w-1,w+1,2,14,0,.78),i(e.foliageCore,w-1,w+1,2,14,.79,2.55);for(let w=2;w<44;w++){const g=Ln(w);if(i(e.painted,w,w+1,6.46,6.58,0,g+.1),w>=3&&w<40){const z=k=>Ln(k)-.23*Fe((35.5-k)/16,0,1);lo(s(e.lawn),[a(w,6.58,g+.04),a(w+1,6.58,Ln(w+1)+.04),a(w+1,9.1,z(w+1)),a(w,9.1,z(w))],0,0)}}for(const[w,g]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[z]=Cn(w,g),k=6.78,M=Ln(z);i(e.stucco,z-.14,z+.14,k-.14,k+.14,M-.04,M+.052);const p=(b,S,A,E)=>i(b,z-S,z+S,k-S,k+S,M+A,M+E);p(e.ironBlack,.1,0,.29),p(e.ironBlack,.049,.27,2.65),p(e.ironBlack,.17,2.65,2.72),p(e.lanternPane,.135,2.72,3.09);for(const b of[-.14,.14])for(const S of[-.14,.14])i(e.ironBlack,z+b-.013,z+b+.013,k+S-.013,k+S+.013,M+2.72,M+3.09);p(e.ironBlack,.2,3.09,3.15),p(e.ironBlack,.13,3.15,3.2)}for(const w of[-1,1]){const g=(S,A,E)=>{const[D,P]=ae(S,A*w);return[D,E,P]},z=w<0?-2:2,k=g(2,1.08,.87),M=g(6.4,1.1,.94),p=a(z,6.49,.89),b=a(z,2,.87);if(w>0){const S=g(6.4,2.22,.938);lo(s(e.lawn),[k,p,S,M],0,0)}else lo(s(e.lawn),[b,k,M,p],0,0)}const[v,d]=An,r=s(Ti());function m(w,g,z=wi(w,g)){const[k,M]=pn(w,g);return[k,z,M]}const f=s(e.painted),x=s(Jc()),y=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let w=1;w<y.length;w++){const g=y[w-1],z=y[w],k=v1(g),M=v1(z);if(r.quadUV(m(k,g),m(M,z),m(d,z),m(d,g),[k,g],[M,z],[d,z],[d,g]),z<=3.6){const p=(b,S)=>m(b,S,.88-.001*b);x.quad(p(na,g),p(na,z),p(M,z),w===1?p(M,z):p(k,g))}for(const[p,b]of[[k-.1,M-.1],[d,d]]){const S=(A,E)=>m(A,E,.93);f.quad(S(p,g),S(b,z),S(b+.1,z),S(p+.1,g)),f.quad(m(p,g,0),m(b,z,0),S(b,z),S(p,g)),f.quad(S(p+.1,g),S(b+.1,z),m(b+.1,z,0),m(p+.1,g,0)),w===1&&f.quad(m(p,g,0),S(p,g),S(p+.1,g),m(p+.1,g,0)),w===y.length-1&&f.quad(S(b,z),m(b,z,0),m(b+.1,z,0),S(b+.1,z))}}lo(s(e.lawn),[m(0,5.3,.41),m(0,10,.41),m(2.9,10,.41),m(2.9,5.3,.41)],0,0),lo(s(e.lawn),[m(0,3.6,.83),m(0,5.3,.83),m(v-.1,5.3,.83),m(v-.1,3.6,.83)],0,0),s(e.stucco).quad(m(v,5.3),m(v,5.3,0),m(d,5.3,0),m(d,5.3)),x.quad(m(0,3.6,.88),m(0,3.6,0),m(v-.1,3.6,0),m(v-.1,3.6,.88)),x.quad(m(0,1,0),m(0,3.6,0),m(0,3.6,.88),m(0,1,.88));for(const[w,g]of n){const z=new B0(g.build(),w);z.name="D2-"+w.name,z.receiveShadow=!0,z.castShadow=w!==t&&g!==r,o.add(z)}return o}function Z3(e,o,t,n){const s=e.outline,a=s.length;function c(w,g){return s.map(([z,k],M)=>{const p=s[(M+a-1)%a],b=s[(M+1)%a],[S,A]=Sn(z-w*Math.sign(b[1]-p[1]),k+w*Math.sign(b[0]-p[0]));return[S,g,A]})}const i=e.height,l=e.wall,h=i-.052,u=c(.012,0),v=c(.012,i-.04),d=c(0,i-.04),r=c(0,i),m=c(l,i),f=c(l,h);function x(w,g,z){for(let k=0;k<a;k++){const M=(k+1)%a;w.quad(g[k],z[k],z[M],g[M])}}x(o,u,v),x(t,v,d),x(t,d,r),x(t,r,m),x(o,m,f);function y(w,g,z){const k=g.map(M=>w.vertex(M,[0,z,0],M[0],M[2]));for(const[M,p,b]of Ss.triangulateShape(g.map(([S,,A])=>new je(S,A)),[]))w.tri(k[M],k[z>0?b:p],k[z>0?p:b])}return y(n,f,1),y(o,u,-1),h}function K3(e,o,t,n){const{width:s,bottom:a,height:c,projection:i,bars:l,mid:h,frame:u}=e;function v(f,x,y,w,g,z,k){const M=(p,b)=>{const[S,A]=rt(u,h+p,-b);return[S,k,A]};lo(f,[M(x,g),M(x,w),M(y,w),M(y,g)],k-z)}const d=s/2,r=i,m=a+c;v(n,-d-.07,d+.07,0,r+.035,a-.055,a),v(o,-d,d,0,.038,a,m);for(const f of[-d,0,d])v(o,f-.025,f+.025,.038,.073,a,m);for(let f=a+.045;f<m-.05;f+=.088)for(const x of[-1,1]){const y=x*d/2;v(o,y-d/2+.028,y+d/2-.028,.038,.06,f,f+.078)}for(let f=0;f<l;f++){const x=-d+f*s/(l-1);v(t,x-.012,x+.012,r-.012,r+.012,a,m)}for(const f of[-1,1]){const x=f*d;v(t,x-.012,x+.012,r/2-.012,r/2+.012,a,m);for(const y of[a+.04,a+.48,m-.1])v(t,x-.016,x+.016,.065,r-.012,y,y+.03)}for(const f of[a+.04,a+.48,m-.1])v(t,-d-.025,d+.025,r+.012,r+.04,f,f+.03)}function J3(e,o){const t=new oo;t.name="MP2";const n=new Map;function s(u){return n.has(u)||n.set(u,new j0),n.get(u)}const a=new j0,c=s("bark");function i(u,v,d,r,m,f,x){const y=new at(Math.cos(v),0,Math.sin(v)),w=new at(-y.z,0,y.x);a.seed=x;const g=(z,k)=>me(u.clone().addScaledVector(y,d*z).addScaledVector(w,r*k).add(new at(0,m*z-f*z*z-.26*r*Math.abs(k),0)));for(const z of[-1,1])a.quad(g(0,0),g(.48,0),g(.48,z),g(0,z*.03)),a.quad(g(.48,0),g(1,0),g(1,z*.035),g(.48,z))}for(const u of fl){const v=Z3(u,s("stucco"),s("coping"),s("soilMound")),d=u.planting;for(let r=0,m=d.along[0];m<=d.along[1]+1e-6;m+=d.spacing,r++){const f=g0(ts(u.id+"-"+r)),[x,y]=Sn(m,d.across),w=new at(x,v-.009,y);if(d.kind==="mixed"&&r%2)for(let g=0;g<30;g++)i(w,g*2.4,.09+.16*f(),.012+.015*f(),.34+.37*f(),.075+.22*f(),.35+.35*f());else{const g=D1(f,o,(k,M,p,b,S)=>jt(c,k,M,p,b,S),i),z=d.scale*(u.id==="south-lane-right-far-bed"&&r===0?.42:.68);g.shrub(w,f()*6.28,d.scale*d.heightScale*(.93+.16*f()),z)}}}for(const u of vi)K3(u,s("timberDark"),s("ironBlack"),s("terracotta"));const l=_0({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});l.side=qo;function h(u,v,d){const r=new B0(v.build(),d);r.name="MP2-"+u,r.castShadow=r.receiveShadow=!0,t.add(r)}h("leaves",a,l);for(const[u,v]of n)h(u,v,e[u]);return t.userData.dispose=()=>{t.removeFromParent();for(const u of t.children)u instanceof B0&&u.geometry.dispose();l.dispose()},t}const Li=e=>{const o=r2.surfaces.find(t=>t.id===e);if(!o)throw Error("Missing middle pool surface: "+e);return o},Qc=e=>{const o=Li(e),t=o.outline;return o.hard?t:i2(t,!0,o.corners??.3,o.corners??.3)},Lr=e=>[...e,e[0]],W1=Li("middle-pool-north-path"),tr=W1.lines.map(e=>ei(e)),er=W1.width/2,Q3=a2(tr.map(e=>oi(e,er)),W1.joins,.2),th=uc.difference([Lr(Qc("middle-pool-north-lawn"))],[Lr(Xc)]).map(e=>e.map(o=>o.slice(0,-1))),eh=Qc("middle-pool-north-garden"),oh=Qc("middle-pool-north-front-patio"),nh=(e,o)=>tr.some(t=>No(e,o,t)<er-.12),os=c2.terraces.find(e=>e.id==="middle-pool-north-terrace"),$o={ring:os.outline,level:os.rise,wall:os.outline.slice(0,os.planting.edges.length+1),wallHeight:os.face.height,wallThickness:os.face.thickness};function sh(e,o,t){const n=[];let s=0;return e.forEach((a,c)=>{c&&(s+=Math.hypot(a[0]-e[c-1][0],a[1]-e[c-1][1])),s>=o&&s<=t&&n.push(a)}),n}function Fi(e,o){const t=i1(e,o),n=i1(e,-o);return t[t.length>>1][1]<n[n.length>>1][1]?t:n}const ah=W1.edges.filter(e=>e.kind==="hedge").map(e=>({line:Fi(sh(tr[e.line],e.span[0],e.span[1]),er+e.width/2),height:e.height,depth:e.width})),ch={line:Fi($o.wall,os.planting.inset),height:$o.wallHeight+.45,depth:.8},rh=[...ah,ch].flatMap(({line:e,height:o,depth:t})=>{const n=Math.max(1,Math.round(1/Math.hypot(e[1][0]-e[0][0],e[1][1]-e[0][1]))),s=e.filter((a,c)=>c%n===0||c===e.length-1);return s.slice(1).map((a,c)=>{const i=s[c],l=Math.hypot(a[0]-i[0],a[1]-i[1]),h=(a[0]-i[0])/l*.15,u=(a[1]-i[1])/l*.15,v=c===0?0:1,d=c===s.length-2?0:1;return{from:[i[0]-h*v,i[1]-u*v],to:[a[0]+h*d,a[1]+u*d],height:o,depth:t}})}),C1={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[12.95,-.8],[12.95,0],[17.4,0],[17.4,2.3],[11.8,2.3],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6},{from:[12.2,2.75],to:[17.2,2.75],height:.75,depth:.7}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"estimated",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg","/map/ground.jpg"],trust:"Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, and a white meter box with a tiled top at the end of the hedge. An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Estimated: their exact places (about 1 m; the pollarded tree about 0.5 m, from the December 2020 upstairs view). Inferred: the paving edges and the table under the canopy.",level:.02,patios:[{paving:"terracotta",ring:[[.3,-.4],[8.6,-.4],[8.6,2.9],[.3,2.9]]}],lawns:[[[.3,2.9],[8.6,2.9],[8.6,4.2],[6.5,6.2],[5.7,7],[.4,4.5]]],walls:[],hedges:[{from:[.5,3.2],to:[6.6,3.2],height:1.15,depth:.6}],trees:[{at:[.6,2.35],height:6.4,crown:3.3,lean:[-.55,.1]},{at:[7.1,8.65],height:4.6,crown:2.6,lean:[0,0],pollard:!0}],furniture:[{kind:"table",at:[7.2,1.5],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[7.2,1.5],color:"orange"},{kind:"meter-box",at:[-.9,5.35],turn:.15}]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front patios of the south row",confidence:"photographed",front:[[-124.08,106.29],[-105.42,95.2]],evidence:["reference/photos/02-pool-from-upper-floor-2020-12.png","IMG_2193.jpg","IMG_2194.jpg"],trust:"Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020.",level:.02,mirror:!0,patios:[{paving:"stone",ring:[[1.5,-.2],[3.8,-.2],[3.75,2.5],[2.5,2.75],[1.5,2.3]]},{paving:"terracotta",ring:[[4.8,-.2],[8.6,-.2],[8.5,2.4],[4.8,2.4]]},{paving:"stone",ring:[[9.6,-.2],[13.4,-.2],[13.1,2.4],[12.6,2.9],[10,2.75]]},{paving:"terracotta",ring:[[14.5,-.2],[21.4,-.2],[21.4,3.2],[14.6,3.2]]}],lawns:[[[-.4,-.2],[21.4,-.2],[21.4,4.4],[15.2,4.8],[11,4.55],[6,4.5],[-.4,4.4]],[[-1.4,5.4],[3.4,5.4],[7.5,5.2],[7.5,6.4],[3.6,7.4],[-1.4,7.6]],[[9.5,4.3],[21.4,4.3],[17.6,6.2],[14.8,10],[12.4,8.6],[10.5,5.6]]],path:[[-127.5,102.05],[-125.27,100.65],[-123.6,99.12],[-121.3,97.75],[-119.5,96.9],[-118,95.65],[-117.75,94.3]],pathWidth:1.05,walls:[],hedges:[{from:[.35,3.3],to:[2,3.55],height:1.2,depth:1.4}],shrubs:[{at:[4.3,.75],radius:.52,height:1.75},{at:[9.1,1.2],radius:.5,height:1.6},{at:[11.3,.4],radius:.36,height:1.35},{at:[.7,.55],radius:.42,height:1.7}],trees:[{at:[9.08,2.25],height:3,crown:1.5,lean:[0,0],pollard:!0}],furniture:[{kind:"mat",at:[2.7,.75],turn:.12},{kind:"covered",at:[6.75,1.4],size:[1.15,.8,.95],color:"green"},{kind:"covered",at:[10.35,1.35],size:[1.25,.95,.76],color:"grey"},{kind:"light",at:[3,3.35]},{kind:"light",at:[9.9,3.8]}]}]};function L1(e){const[[o,t],[n,s]]=e.front,a=Math.hypot(n-o,s-t),c=(n-o)/a,i=(s-t)/a,l="mirror"in e&&e.mirror?-1:1;return([h,u])=>[o+c*h-i*u*l,t+i*h+c*u*l]}const ih=[...rh,...C1.sides.flatMap(e=>{const o=L1(e);return e.hedges.map(t=>({from:o(t.from),to:o(t.to),height:t.height+e.level,depth:t.depth}))})],lh=C1.sides.flatMap(e=>{const o=L1(e);return e.trees.map(t=>({...t,at:o(t.at)}))}),hh=C1.sides.flatMap(e=>{const o=L1(e);return"shrubs"in e?e.shrubs.map(t=>({...t,at:o(t.at)})):[]});function dh(e){const o=new oo;o.name="MP1-patios";const t=new j0,n=new j0,s=new j0,a=new j0,c=new j0,i=new j0,l=new j0,h=new j0;for(const[w,...g]of th)s.horizontal(w,.012,!0,void 0,g);s.horizontal(eh,.012),t.horizontal(oh,.022);for(const[w,...g]of Q3)n.horizontal(w,.022,!0,void 0,g);a.horizontal($o.ring,$o.level),$o.ring.forEach(([w,g],z)=>{const[k,M]=$o.ring[(z+1)%$o.ring.length],p=$o.level;c.quad([w,0,g],[w,p,g],[k,p,M],[k,0,M]),c.quad([k,0,M],[k,p,M],[w,p,g],[w,0,g])});const u=$o.wall,v=i1(u,$o.wallThickness),d=i1(u,-$o.wallThickness),r=v[2][1]<d[2][1]?v:d;zs(c,u.map((w,g)=>({left:r===v?r[g]:w,right:r===v?w:r[g],base:0,top:$o.wallHeight})));for(const w of C1.sides){const g=L1(w),z=w.level;for(const k of w.patios){const M=k.ring.map(g);(k.paving==="stone"?n:t).horizontal(M,z),z>.1&&M.forEach(([p,b],S)=>{const[A,E]=M[(S+1)%M.length];c.quad([p,0,b],[p,z,b],[A,z,E],[A,0,E]),c.quad([A,0,E],[A,z,E],[p,z,b],[p,0,b])})}for(const k of w.lawns)s.horizontal(k.map(g),z-.008);"path"in w&&n.horizontal(oi(ei(w.path),w.pathWidth/2),z+.004);for(const k of w.walls){const M=k.points.map(g),p=k.thickness/2;zs(c,M.map(([b,S],A)=>{const[E,D]=M[Math.max(0,A-1)],[P,_]=M[Math.min(M.length-1,A+1)],G=Math.hypot(P-E,_-D),j=-(_-D)/G*p,R=(P-E)/G*p;return{left:[b-j,S-R],right:[b+j,S+R],base:0,top:k.height}}))}for(const k of w.furniture){const[M,p]=g(k.at),[b,S]=g([k.at[0]+1,k.at[1]]);m(k,M,z,p,Math.atan2(S-p,b-M)+(k.turn??0))}}function m(w,g,z,k,M){const p=Math.cos(M),b=Math.sin(M),S=(D,P)=>[g+p*D-b*P,k+b*D+p*P],A=(D,P,_)=>{const[G,j]=S(D,P);return new at(G,z+_,j)},E=(D,P,_,G,j,R,T,q=0)=>D.obox(...S(P,_),Math.cos(M+q),Math.sin(M+q),G,j,z+R,z+T);if(w.kind==="table"){E(h,0,0,1.3,.8,.71,.745);for(const P of[-.57,.57])for(const _ of[-.33,.33])E(l,P,_,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,w.chairs).forEach(([P,_,G])=>{const j=Math.cos(G);E(h,P,_,.45,.42,.42,.45);for(const R of[-.21,.21])E(l,P+R,_+.19*j,.035,.035,0,.42),E(l,P+R,_-.2*j,.035,.035,0,.88),E(l,P+R,_,.045,.42,.62,.65);for(const R of[.58,.7,.8])E(h,P,_-.2*j,.4,.022,R,R+.075)})}else if(w.kind==="recliner"){i.seed=.3;const D=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let P=1;P<D.length;P++){const[_,G]=D[P-1],[j,R]=D[P],T=[A(_,-.24,G),A(_,.24,G),A(j,.24,R),A(j,-.24,R)].map(q=>[q.x,q.y,q.z]);i.quad(T[0],T[1],T[2],T[3]),i.quad(T[3],T[2],T[1],T[0]);for(const q of[-.26,.26])jt(l,A(_,q,G),A(j,q,R),.014)}for(const P of[-.28,.28])jt(l,A(-.42,P,.01),A(.3,P,.62),.014),jt(l,A(.4,P,.01),A(-.4,P,.62),.014),jt(l,A(-.42,P,.63),A(.32,P,.63),.02)}else if(w.kind==="covered"){const[D,P,_]=w.size,G=i;G.seed=w.color==="green"?2:.3;const j=(q,C)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([W,B])=>{const H=A(W*D*q/2,B*P*q/2,C);return[H.x,H.y,H.z]}),R=[j(.97,.02),j(1.03,_*.45),j(1,_-.04),j(.9,_)],T=q=>{G.quad(q[0],q[1],q[2],q[3]),G.quad(q[3],q[2],q[1],q[0])};for(let q=1;q<R.length;q++)for(let C=0;C<4;C++)T([R[q-1][C],R[q-1][(C+1)%4],R[q][(C+1)%4],R[q][C]]);T(R[3])}else if(w.kind==="mat")for(let D=0;D<12;D++)i.seed=D%2?1:0,E(i,-.55+D*.1,0,.1,.85,.004,.016);else if(w.kind==="light")E(l,0,0,.11,.11,0,.3),E(c,0,0,.13,.13,.3,.44),E(l,0,0,.17,.17,.44,.475);else if(w.kind==="meter-box")E(c,0,0,.95,.42,0,.98),E(t,0,0,1.05,.52,.98,1.03),E(l,0,.215,.4,.012,.5,.72);else if(w.kind==="parasol"){i.seed=w.color==="orange"?3:w.color==="dark"?0:w.color==="cream"?.7:1;const D=8,P=2.62;E(l,0,0,.42,.42,0,.07),jt(h,A(0,0,.05),A(0,0,P+.06),.021);const _=(j,R)=>Array.from({length:D+1},(T,q)=>{const C=A(Math.cos(q*2*Math.PI/D)*j,Math.sin(q*2*Math.PI/D)*j,R);return[C.x,C.y,C.z]}),G=w.closed?[_(.03,P),_(.1,2.2),_(.14,1.45),_(.07,1.3)]:[_(.03,P),_(1.4,2.12),_(1.4,1.98)];for(let j=1;j<G.length;j++)for(let R=0;R<D;R++){const[T,q,C,W]=[G[j-1][R],G[j-1][R+1],G[j][R+1],G[j][R]];i.quad(T,q,C,W),i.quad(W,C,q,T)}if(!w.closed)for(let j=0;j<D;j++){const[R,T,q]=G[1][j];jt(h,A(0,0,1.95),new at(R,T-.02,q).lerp(A(0,0,P-.04),.45),.009)}}}const f=_0({key:"patio-stone",surface:`${li}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),x=_0({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  if(vPSeed>1.5) s.albedo=(vPSeed>2.5 ? vec3(.62,.19,.05) : vec3(.05,.13,.08))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed)*(1.-step(1.5,vPSeed)*step(vPSeed,2.5)); s.rough=.9;
  return s;
}`}),y=(w,g,z,k=!0)=>{if(!g.idx.length)return;const M=new B0(g.build(),z);M.name="MP1-patio-"+w,M.castShadow=k,M.receiveShadow=!0,o.add(M)};return y("tiles",t,e.terracotta,!1),y("stone",n,f,!1),y("lawns",s,e.lawn,!1),y("walls",c,e.painted),y("soil",a,Jc(),!1),y("cloth",i,x),y("frames",l,e.lounger),y("wood",h,e.timber),o}const fh="6265801UF1366N_part5",uh=.515,ph=.17,mh=[{id:"south-house",corners:[54,52],from:.35,top:7.5,openings:[{kind:"shutters",opening:[2.02,2.92,4.63,5.72],sag:.12,leaves:2,ajar:!0},{kind:"shutters",opening:[1.55,3.4,.515,2.93],sag:.2,leaves:4,ajar:!0}],panels:[{u:[1.1,3.87],y:[.515,4.52],out:.12,bands:[3.5,4,4.12,4.52]}],windowHood:{u:[1.93,3.03],y:[4.6,6],cornice:6.25,top:6.52},awning:{u:[1.15,3.82],y:3.4,drop:.36,out:.42},lanterns:[[3.63,2.25]]},{id:"twin-windows",corners:[51,50],top:7.15,openings:[{kind:"shutters",opening:[1.1,1.93,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[2.22,3.07,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[1.24,3.02,.515,2.95],sag:.2,leaves:4}],column:{u:2.075,y:[4.58,5.55]},sill:{u:[1.05,3.12],y:4.58},doorHoods:[{u:[.97,3.28],y:3.12,rise:.16}],lanterns:[[3.72,2.35]]},{id:"balcony-house",corners:[49,48],top:6.75,flat:!1,openings:[{kind:"shutters",opening:[.62,1.3,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[1.72,2.4,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[2.85,3.55,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[.72,1.6,.515,2.85],sag:.16,leaves:2},{kind:"shutters",opening:[2.5,3.35,.515,2.85],sag:.16,leaves:2}]},{id:"french-window",corners:[47,46],top:7.15,openings:[{kind:"shutters",opening:[1.66,2.36,3.36,5.38],sag:.14,leaves:2},{kind:"shutters",opening:[1.05,2.72,.515,2.8],sag:.18,leaves:4}],railings:[{u:[1.58,2.52],y:[3.32,4.15],out:.26}],doorHoods:[{u:[.85,2.95],y:2.97,rise:.15}],lanterns:[[.5,2.4]]},{id:"return",corners:[45,46],top:7.12,openings:[{kind:"window",opening:[2.6,2.94,4.76,5.38],sag:.07},{kind:"window",opening:[3.92,4.26,4.68,5.28],sag:.07},{kind:"shutters",opening:[.65,1.4,3.42,5.5],sag:.16,leaves:2}],railings:[{u:[.55,1.5],y:[3.38,4.2],out:.24}],cornice:{u:[0,2.05],y:6.35,out:.12},trust:"The two small windows are measured in IMG_2679. The end part with a cornice and a tall shuttered window is seen only in IMG_2680, partly behind a tree: its sizes are estimated."}],vh=[{corners:[52,51],top:7.5},{corners:[50,49],top:7.15},{corners:[48,47],top:7.15}],gh={u:[.35,1.85],top:7.5,over:{y:6}},wh={corners:[50,47],u:[-.06,3.5],out:.72,deck:[3.18,3.34],rail:4.2,beam:5.5,posts:[0,1.1,2.22,3.38],braces:[.2,1.72,3.25],braceFoot:2.45,roof:{u:[-.38,3.72],eave:[.98,5.68],ridge:6.75}},xh=[{id:"over the twin windows' door",corners:[51,50],path:[[.42,.5],[.5,2.4],[.8,3.7],[1.7,4.15],[2.9,3.62]],leaves:700,spread:.22,pink:.3},{id:"beside the balcony",corners:[51,50],path:[[4.1,.5],[4,1.9],[3.75,2.9],[3.9,3.9]],leaves:1100,spread:.32,pink:0},{id:"bougainvillea by the french window",corners:[47,46],path:[[.86,.5],[.72,1.9],[.3,2.5],[.42,3.6],[.7,4.6]],leaves:2600,spread:.36,pink:0},{id:"its flowering top",corners:[47,46],path:[[.55,4.3],[.4,5.1],[1,5.55]],leaves:900,spread:.32,pink:.75},{id:"climber in the corner",corners:[47,46],path:[[3.5,.5],[3.55,1.6],[3.6,2.7],[3.55,3.75]],leaves:15e3,spread:1.05,pink:.04},{id:"climber along the return",corners:[45,46],path:[[4.7,1],[4.3,2],[3.6,1.7],[2.7,1.9],[1.9,2.5]],leaves:8e3,spread:.6,pink:.05}],fn={building:fh,patio:uh,recess:ph,fronts:mh,steps:vh,corner:gh,balcony:wh,vines:xh},bh=fn.fronts,yh=_a.find(e=>e.id===fn.building).ring,z1=e=>yh[e];function ba([e,o]){const[t,n]=z1(e),[s,a]=z1(o),c=Math.hypot(s-t,a-n),i=(s-t)/c,l=(a-n)/c,h=e<o?1:-1;return{len:c,at:(u,v,d)=>[t+i*u+l*h*d,v,n+l*u-i*h*d]}}const t1=(e,o,t)=>{const[n,s]=z1(o),[a,c]=z1(t),i=(a-n)**2+(c-s)**2,l=((e[0]-n)*(a-n)+(e[1]-s)*(c-s))/i;return l>-.02&&l<1.02&&Math.hypot(e[0]-n-l*(a-n),e[1]-s-l*(c-s))<.06},Mh=[...fn.fronts,...fn.steps].map(e=>e.corners),kh=[[44,45],[53,55]];function Ni(e,o){const t=n=>t1(e,n[0],n[1])&&t1(o,n[0],n[1]);return Mh.some(t)?"traced":kh.some(t)||t1(e,54,52)&&!t1(o,54,52)&&Math.hypot(o[0]-e[0],o[1]-e[1])>3?"flat":void 0}const zh=fn.vines.map(e=>{const o=ba(e.corners),[t,,n]=o.at(0,0,0),[s,,a]=o.at(0,0,1);return{...e,path:e.path.map(([c,i])=>o.at(c,i,.06)),out:[s-t,a-n]}});function Sh([e,o,,t],n,s=0){const c=(e+o)/2,i=(o-e)/2;return Array.from({length:15},(l,h)=>{const u=1-2*h/14;return[c+(i-s)*u,t-s-n*u*u]})}function Ph(e){var M;const o=new oo;o.name="MP1-west-fronts";const t=new j0,n=new j0,s=new j0,a=new j0,c=new j0,i=new j0,l=new j0,h=new j0,u=new j0,v=(p,b,S,A,E,D,P,_)=>{const[G,,j]=b.at((S+A)/2,0,(E+D)/2),[R,,T]=b.at(0,0,0),[q,,C]=b.at(1,0,0);p.obox(G,j,q-R,C-T,A-S,Math.abs(D-E),P,_);const W=[[S,E],[A,E],[A,D],[S,D]].map(([U,Q])=>b.at(U,P,Q)),[B,H,,N]=W;(H[2]-B[2])*(N[0]-B[0])-(H[0]-B[0])*(N[2]-B[2])<0||W.reverse(),p.quad(W[0],W[1],W[2],W[3])},d=(p,b,S,A,E=[])=>{const D=[S,...E].flat(),P=T=>T.map(([q,C])=>new je(q,C)),_=b.at(0,0,0),G=b.at(0,0,1),j=[G[0]-_[0],0,G[2]-_[2]],R=D.map(([T,q])=>p.vertex(b.at(T,q,A),j,T,q));for(const[T,q,C]of Ss.triangulateShape(P(S),E.map(P))){const[W,B,H]=[T,q,C].map(V=>new at(...b.at(D[V][0],D[V][1],A))),N=B.sub(W).cross(H.sub(W)).dot(new at(...j))>0;p.tri(R[T],R[N?q:C],R[N?C:q])}},r=(p,b,S)=>{for(let A=1;A<b.length;A++)p.quad(b[A-1],b[A],S[A],S[A-1]),p.quad(S[A-1],S[A],b[A],b[A-1])},m=p=>{const[b,S,A]=p.opening;return[[b,A],[S,A],...Sh(p.opening,p.sag)]},f=(p,b,S)=>{const[A,E,D,P]=b.opening,_=(A+E)/2,G=(E-A)/2,j=q=>P-b.sag*((q-_)/G)**2;if(d(a,p,m(b),-S+.005),b.kind==="window"){for(const q of[A,E-.045])v(s,p,q,q+.045,-S,-S+.05,D,j(q+.02));v(s,p,A,E,-S,-S+.05,D,D+.05),v(s,p,A,E,-S,-S+.05,P-b.sag-.02,P-.01),v(l,p,A-.03,E+.03,-S,.03,D-.045,D);return}const R=b.leaves??2,T=(E-A)/R;for(let q=0;q<R;q++){if(b.ajar&&q>0&&q<R-1||b.ajar&&R===2&&q===0)continue;const C=A+q*T+.008,W=C+T-.016,B=-S+.02,H=.04,N=Math.min(j(C),j(W));for(const ct of[C,W-.06])v(s,p,ct,ct+.06,B,B+H,D+.01,Math.min(j(ct),j(ct+.06)));const V=Array.from({length:7},(ct,wt)=>C+(W-C)*wt/6);d(s,p,[[C,N-.1],[W,N-.1],...V.slice().reverse().map(ct=>[ct,j(ct)])],B+H);const U=N-D,Q=U>1.6?[.01,U*.42,U-.12]:[.01,U*.5,U-.12];for(const ct of Q)v(s,p,C,W,B,B+H,D+ct,D+ct+.08);for(let ct=D+.12;ct<N-.1;ct+=.055)v(s,p,C+.05,W-.05,B+.004,B+H-.01,ct,ct+.037)}},x=(p,b,S,A)=>{const E=(D,P,_)=>Array.from({length:17},(G,j)=>{const R=2*j/16-1;return p.at((b[0]+b[1])/2+R*((b[1]-b[0])/2+_),S+D+A*(1-R*R),P)});for(const[D,P,_]of[[0,.07,.07],[.07,.13,.13],[.13,.17,.09]])r(n,E(D,_,_),E(P,_,_)),r(n,E(D,0,_),E(D,_,_)),r(n,E(P,0,_),E(P,_,_))},y=(p,b,S,A)=>{const E=(P,_,G)=>new at(...p.at(P,G,_));v(n,p,b[0],b[1],0,A+.03,S[0]-.09,S[0]),v(l,p,b[0]-.01,b[1]+.01,0,A+.04,S[0],S[0]+.02);for(const P of[S[0]+.08,S[1]]){jt(c,E(b[0],A,P),E(b[1],A,P),.011);for(const _ of b)jt(c,E(_,0,P),E(_,A,P),.011)}const D=Math.round((b[1]-b[0])/.1);for(let P=0;P<=D;P++){const _=b[0]+(b[1]-b[0])*P/D;jt(c,E(_,A,S[0]+.02),E(_,A,S[1]),.007)}},w=(p,b,S)=>{v(n,p,b-.055,b+.055,0,.03,S-.05,S+.42),v(u,p,b-.06,b+.06,.06,.18,S+.04,S+.28);for(const A of[-.065,.05])for(const E of[.055,.17])v(n,p,b+A,b+A+.015,E,E+.015,S+.02,S+.3);v(n,p,b-.08,b+.08,.03,.2,S+.28,S+.32),v(n,p,b-.045,b+.045,.07,.165,S+.32,S+.38),v(n,p,b-.075,b+.075,.03,.195,S,S+.035)};for(const p of bh){const b=ba(p.corners),S=p.from??0,A=(M=p.panels)==null?void 0:M[0],E=P=>A&&P.opening[3]<A.y[1]?A.out:0,D=p.openings.filter(P=>!E(P));if(t.seed=.4,d(t,b,[[S,-.02],[b.len,-.02],[b.len,p.top],[S,p.top]],0,D.map(m)),v(t,b,S,b.len,-.28,-.005,Math.max(5.6,...p.openings.map(P=>P.opening[3]+.04)),p.top-.001),A){const P=p.openings.filter(j=>E(j)>0),[_,G]=A.u;d(t,b,[[_,A.y[0]],[G,A.y[0]],[G,A.y[1]],[_,A.y[1]]],A.out,P.map(m)),r(t,[b.at(G,A.y[0],0),b.at(G,A.y[1],0),b.at(_,A.y[1],0),b.at(_,A.y[0],0)],[b.at(G,A.y[0],A.out),b.at(G,A.y[1],A.out),b.at(_,A.y[1],A.out),b.at(_,A.y[0],A.out)]);for(const j of A.bands)v(n,b,_,G+.05,0,A.out+.05,j,j+.05),v(n,b,_,G+.03,0,A.out+.025,j-.035,j)}for(const P of p.openings){const _=E(P),G=fn.recess,j=[...m(P),m(P)[0]],R=_?_-.012:G;r(t,j.map(([T,q])=>b.at(T,q,_)),j.map(([T,q])=>b.at(T,q,_-R))),f({len:b.len,at:(T,q,C)=>b.at(T,q,C+_)},P,R)}if(p.windowHood){const{u:[P,_],y:G,cornice:j,top:R}=p.windowHood,T=p.openings[0].opening;for(const[W,B]of[[P,T[0]-.03],[T[1]+.03,_]])v(n,b,W,B,0,.06,G[0],G[1]);v(n,b,P,_,0,.06,T[3]+.05,G[1]),v(n,b,P-.04,_+.04,0,.1,G[1],G[1]+.05),v(n,b,P-.03,_+.03,0,.05,G[1]+.05,j),v(n,b,P-.17,_+.17,0,.22,j,j+.05);const q=(W,B)=>b.at(W,j+.05,B),C=(W,B)=>b.at(W,R,B);r(n,[q(P-.13,0),q(P-.13,.18),q(_+.13,.18),q(_+.13,0)],[C(P,0),C(P,.05),C(_,.05),C(_,0)]),v(n,b,P-.02,_+.02,0,.08,R,R+.04)}if(p.awning){const{u:[P,_],y:G,drop:j,out:R}=p.awning,T=(A==null?void 0:A.out)??0;v(n,b,P,_,T,T+.12,G-.02,G+.08);const q=(W,B,H)=>b.at(W,H,B);r(h,[q(P,T+.04,G),q(_,T+.04,G)],[q(P,T+R,G-j*.5),q(_,T+R,G-j*.5)]);const C=Array.from({length:57},(W,B)=>P+(_-P)*B/56);r(h,C.map(W=>q(W,T+R,G-j*.5)),C.map((W,B)=>q(W,T+R,G-j*.82-.07*Math.abs(Math.sin(B*Math.PI/8)))))}if(p.column){const{u:P,y:[_,G]}=p.column,j=R=>new at(...b.at(P,R,.02));jt(n,j(_),j(G-.1),.085,.075,14);for(const[R,T]of[[0,.1],[G-_-.16,.095],[G-_-.08,.115]])jt(n,j(_+R),j(_+R+.05),T,T,14)}p.sill&&v(l,b,p.sill.u[0],p.sill.u[1],-.1,.05,p.sill.y-.05,p.sill.y);for(const P of p.doorHoods??[]){x(b,P.u,P.y,P.rise);const _=p.openings[p.openings.length-1].opening;for(const[G,j]of[[P.u[0]+.06,_[0]-.04],[_[1]+.04,P.u[1]-.06]])v(n,b,G,j,0,.045,fn.patio,P.y+.02)}for(const P of p.railings??[])y(b,P.u,P.y,P.out);if(p.cornice){const{u:[P,_],y:G,out:j}=p.cornice;for(const[R,T]of[[0,.06],[.06,.12],[.34,.08],[.4,.15]])v(n,b,P,_,0,j+T-.06,G+R,G+R+.06)}for(const[P,_]of p.lanterns??[])w({len:b.len,at:(G,j,R)=>b.at(G,j,R+((A==null?void 0:A.out)??0))},P,_)}for(const p of fn.steps){const b=ba(p.corners);d(t,b,[[0,-.02],[b.len,-.02],[b.len,p.top],[0,p.top]],0);const S=p.corners[0]===50?[0,2.6]:p.corners[0]===48?[-1.9,b.len]:[0,1.2];v(t,b,S[0],S[1],-.26,-.002,5.6,p.top-.002)}{const{u:[p,b],top:S,over:A}=fn.corner,E=ba([54,52]);v(t,E,p,b,-2.1,-.004,-.02,S-.002),v(t,E,p,b,-4.2,-2.1,A.y,S-.002)}{const p=fn.balcony,b=ba(p.corners),[S,A]=p.u,E=(N,V,U)=>new at(...b.at(N,V,U)),D=-.68;v(n,b,S,A,D,p.out+.06,p.deck[0],p.deck[1]),v(n,b,S-.02,A+.02,.02,p.out+.1,p.deck[1]-.06,p.deck[1]-.005);for(const N of p.posts)v(s,b,N-.05,N+.05,p.out-.1,p.out,p.deck[1],p.beam),v(s,b,N-.18,N+.18,p.out-.095,p.out-.005,p.beam-.09,p.beam),v(s,b,N-.11,N+.11,p.out-.095,p.out-.005,p.beam-.17,p.beam-.09);v(s,b,S-.05,A+.05,p.out-.12,p.out+.02,p.beam,p.beam+.13),v(s,b,S,A,p.out-.09,p.out-.01,p.rail-.06,p.rail),v(s,b,S,A,p.out-.08,p.out-.02,p.deck[1]+.07,p.deck[1]+.12);for(let N=S+.13;N<A-.05;N+=.135)v(s,b,N-.02,N+.02,p.out-.07,p.out-.03,p.deck[1]+.1,p.rail-.04);for(const N of[S+.03,A-.03]){v(s,b,N-.03,N+.03,0,p.out-.05,p.rail-.06,p.rail),v(s,b,N-.05,N+.05,D,p.out,p.beam,p.beam+.13);for(let V=.1;V<p.out-.12;V+=.135)v(s,b,N-.02,N+.02,V,V+.04,p.deck[1],p.rail-.04)}for(const N of p.braces)jt(s,E(N,p.braceFoot,D+.03),E(N,p.deck[0]+.02,.1),.05,.05,6);const P=p.roof,[_,G]=P.u,[j,R]=P.eave,T=D-.02,q=Math.hypot(j-T,P.ridge-R),C=(N,V,U)=>b.at(N,U,V),W=.21,B=Math.round((G-_)/W),H=7;for(let N=0;N<B;N++){const V=_+(N+.5)*(G-_)/B;for(let U=0;U<H;U++){const Q=U/H,ct=(U+1.12)/H,wt=(pt,qt)=>E(V,R+(P.ridge-R)*pt+qt,j+(T-j)*pt);i.seed=(N*7+U*13)%17/17,jt(i,wt(Q,.05),wt(Math.min(1,ct),.02),.088,.07,10)}}i.quadUV(C(_,j,R),C(G,j,R),C(G,T,P.ridge),C(_,T,P.ridge),[0,0],[G-_,0],[G-_,q],[0,q]),i.quadUV(C(G,j,R),C(_,j,R),C(_,T,P.ridge),C(G,T,P.ridge),[0,0],[G-_,0],[G-_,q],[0,q]),r(n,[C(_,j-.04,R-.03),C(G,j-.04,R-.03)],[C(_,D,p.beam+.1),C(G,D,p.beam+.1)]),v(n,b,_,G,j-.08,j-.02,R-.09,R);for(const N of[_,G])r(n,[C(N,j-.02,R-.09),C(N,T,R-.09)],[C(N,j-.02,R),C(N,T,P.ridge)]);jt(i,E(_,P.ridge+.03,T+.04),E(G,P.ridge+.03,T+.04),.1,.1,10)}const g=_0({key:"west-awning",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`});g.side=qo;const z=_0({key:"west-tiles",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float patchy=vnoise(wp*7.), grain=vnoise(wp*60.);
  vec3 clay=mix(vec3(.62,.37,.16),vec3(.52,.23,.10),smoothstep(.35,.75,vPSeed));
  clay=mix(clay,vec3(.70,.50,.27),smoothstep(.8,.95,vPSeed));
  s.albedo=mix(clay,vec3(.27,.20,.13),.55*smoothstep(.55,.85,patchy))*(.88+.2*grain);
  s.rough=.92; s.height=grain*.002;
  return s;
}`}),k=(p,b,S,A=!0)=>{if(!b.idx.length)return;const E=new B0(b.build(),S);E.name="MP1-west-"+p,E.castShadow=A,E.receiveShadow=!0,o.add(E)};return k("walls",t,e.stucco),k("mouldings",n,e.painted),k("shutters",s,e.timber),k("glass",a,e.glass,!1),k("iron",c,e.ironBlack),k("tiles",i,z),k("sills",l,e.terracotta),k("awning",h,g),k("lanterns",u,e.glass,!1),o}const Ac=.026,Bi=46,Hn=Bi*Ac/2;function Ih(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const n=t.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new La(t);s.colorSpace=Bc;const a=b1(s,new P0(.95,.94,.89),"W1-letters"),c=[],i=[],l=[];let h=13.21,u=0;for(const r of"CALLE DE MIGUEL"){if(r===" "){h-=.09;continue}n.fillText(r,(u+.5)*116,149,88),o("ironBlack",h-.04,h+.04,.97,.991,1.976,2.15);for(const[f,x]of[[0,1],[1,1],[0,0],[1,0]])c.push(...me(L0(h+(.5-f)*.079,.968,2.063+(x-.5)*.167))),i.push((u+f)*116/1536,x);const m=u*4;l.push(m,m+2,m+1,m+2,m+3,m+1),h-=.085,u++}const v=new Vo;v.setAttribute("position",new Me(c,3)),v.setAttribute("uv",new Me(i,2)),v.setAttribute("aSeed",new Me(new Array(c.length/3).fill(0),1)),v.setIndex(l),v.computeVertexNormals(),a.side=qo;const d=new B0(v,a);d.name="W1-sign",d.receiveShadow=!0,e.add(d)}function _h(e,o,t,n){const s=t("ironBlack"),a=t("ironGreen");function c(h,u,v,d){const r=d/2;o("lanternPane",h-r*.82,h+r*.82,u-r*.82,u+r*.82,v,v+d*1.32);for(const f of[-1,1])for(const x of[-1,1]){const y=L0(h+f*r*.78,u+x*r*.78,v),w=L0(h+f*r,u+x*r,v+d*1.35);jt(s,y,w,.01),jt(s,w,L0(h,u,v+d*1.87),.018)}o("ironBlack",h-r*.86,h+r*.86,u-r*.86,u+r*.86,v-.014,v+.014),o("ironBlack",h-r*1.15,h+r*1.15,u-r*1.15,u+r*1.15,v+d*1.31,v+d*1.36);const m=(f,x,y)=>me(L0(h+(f===0||f===3?-x:x),u+(f<2?-x:x),v+d*y));for(let f=0;f<4;f++){const x=(f+1)%4;s.quad(m(x,r*1.15,1.36),m(f,r*1.15,1.36),m(f,.018,1.86),m(x,.018,1.86))}jt(s,L0(h,u,v+d*1.72),L0(h,u,v+d*2.07),.035,.012)}function i(h,u,v,d,r){const m=h-v/2,f=h+v/2;o("painted",m-.055,f+.055,u-.19,u+.08,d-.19,d),o("terracotta",m-.05,f+.05,u-.205,u+.12,d,d+.032),o("painted",m-.07,f+.07,u-.18,u+.08,r,r+.085),o("painted",m-.105,f+.105,u-.21,u+.04,r+.085,r+.14);const x=Math.round(v/.109);for(let y=0;y<=x;y++){const w=m+y*v/x;o("ironGreen",w-.009,w+.009,u-.169,u-.15,d+.03,r)}for(const y of[d+.08,d+.48,d+.56,r-.55,r-.47,r-.04]){o("ironGreen",m-.012,f+.012,u-.178,u-.153,y,y+.021);for(const w of[m,f])o("ironGreen",w-.011,w+.011,u-.16,u+.06,y,y+.021)}}n.forEach(({s:h,face:u,width:v,sill:d,head:r},m)=>{if(m)for(const x of[-1,1]){const y=h+x*v*.25;o("timberBench",y-v*.245,y+v*.245,u+.077,u+.122,d,r);for(const w of[-1,1]){const g=y+w*(v*.25-.032);o("timberDark",g-.029,g+.029,u+.047,u+.079,d,r)}for(let w=d+.09;w<r-.05;w+=.055)o("timberDark",y-v*.25+.061,y+v*.25-.061,u+.064,u+.08,w,w+.043)}if(!m){o("timberBench",h-.405,h+.405,u+.092,u+.122,d,r),o("timber",h-.322,h+.322,u+.07,u+.092,d+.092,r-.1),o("timberBench",h-.295,h+.295,u+.062,u+.07,d+.123,r-.128);for(const y of[-1,1]){const w=h+y*.37;o("timberDark",w-.036,w+.036,u+.035,u+.1,d,r)}for(let y=0;y<48;y++){const w=h-.48+y*.02;o("painted",w,w+.02,u-.064,u+.014,d-.15-.045*Math.sin(Math.PI*(y%12)/12),d)}o("terracotta",h-.5,h+.5,u-.052,u+.119,d-.044,d+.011);for(const y of[-1,1]){const w=h+y*(v/2+.055);o("painted",w-.055,w+.055,u-.047,u+.02,d-.14,r+.043)}const x=[[h-Hn,r]];for(let y=0;y<Bi;y++){const w=y*Ac-Hn,g=h+((y+1)*Ac-Hn),z=2.59+.122*Math.cos(5.1*w);x.push([h+w,z],[g,z]),o("painted",h+w,g,.804,1.32,z-.006,z+.065),o("coping",h+w,g,.846,.99,z-.043,z-.005)}x.push([h+Hn,r]),Pc(t("stucco"),ds,.985,1.26,x);return}o("stucco",h-v/2,h+v/2,u,u+.047,d,d+.49),o("stucco",h-v/2,h+v/2,u,u+.047,r-.23,r),o("terracotta",h-v/2,h+v/2,u-.02,u+.06,d+.49,d+.515),o("stucco",h-v/2-.035,h+v/2+.035,u-.148,u+.005,0,d-.19),o("painted",h-v/2-.05,h+v/2+.05,u-.175,u-.14,0,.756),i(h,u,v,d,r),o("timberDark",h-.48,h+.48,u-.011,u+.025,4.18,5.54),i(h,u,.96,4.18,5.54);const f=h+.99;o("ironBlack",f-.05,f+.05,u-.045,u+.02,2.42,2.86),jt(s,L0(f,u,2.56),L0(f,u-.45,2.56),.017);for(let x=0;x<22;x++){const y=w=>L0(f,u-.22+.17*Math.cos(w),2.44+.12*Math.sin(w));jt(s,y(x*.237),y((x+1)*.237),.008)}for(const x of[.093,.303]){const y=w=>L0(f,u-x+.072*Math.cos(w)*(1-w/10),2.485+.067*Math.sin(w)*(1-w/10));for(let w=0;w<20;w++)jt(s,y(.3*w),y(.3*(w+1)),.006)}c(f,u-.44,2.565,.225)}),Ih(e,o);for(const[h,u,v]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",h,u,v-.032,v,3.52,3.6),o("stucco",h,u,v-.12,1.93,6.23,6.36),o("coping",h,u,v-.19,v-.12,6.29,6.36);const d=Math.ceil((u-h)/.166);for(let r=0;r<d;r++){const m=h+(r+.5)*(u-h)/d;jt(t("roof"),L0(m,v-.2,6.39),L0(m,1.95,6.54),.083,.071,10)}}jt(t("painted"),L0(19.63,1.046,.59),L0(19.63,1.046,6.28),.044);for(const h of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,h,h+.029),jt(a,L0(19.63,1.046,h),L0(19.63,1.046,h+.029),.05,.05,10);for(let h=0;h<30;h++){const u=-1.93+h*.031,v=2.02+.14*Math.sin(h*Math.PI/30);o("stucco",8.84,9.16,u,u+.031,1.97,v),o("painted",8.8,9.2,u,u+.031,v-.01,v+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),jt(a,L0(9.58,-1.88,1.05),L0(9.58,-1.88,3.58),.057,.034,10),jt(a,L0(9.58,-1.88,1.05),L0(9.58,-1.88,1.37),.14,.07,10),c(9.58,-1.88,3.57,.29);for(let h=0;h<=30;h++){const u=-.905+h*.0314;o("steel",10.046,10.152,u,u+.006,.577,.581)}for(let h=0;h<3;h++)for(let u=0;u<2;u++)o("ironBlack",10.11+h*.06,10.14+h*.06,-1.26+.11*u,-1.17+.11*u,.578,.581);function l(h,u,v,d,r,m){const f=(w,g)=>me(L0(w,g,Fs(w)+m)),x=[f(u,d),f(u,r),f(v,r),f(v,d)];t(h).quad(x[0],x[1],x[2],x[3]);const y=m<=.005?m+.001:m-.0049;for(let w=0;w<4;w++){const g=x[w],z=x[(w+1)%4];t(h).quad([g[0],g[1]-y,g[2]],[z[0],z[1]-y,z[2]],z,g)}}l("ironBlack",8.51,8.89,-.514,-.124,.003),l("pot",8.52,8.88,-.503,-.137,.005);for(let h=0;h<19;h++)l("terracotta",8.535+.018*h,8.539+.018*h,-.49,-.15,.006);l("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[h,u,v,d]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const r=u-d/2,m=u+d/2,f=h-v/2,x=h+v/2;if(l("ironBlack",f,x,r,m,.003),l(h<15?"coping":"ironGreen",f+.012,x-.012,r+.012,m-.012,.005),h>15){for(let y=r+.025;y<m-.018;y+=.016)l("ironBlack",f+.018,x-.018,y,y+.005,.0065);if(h<29)for(let y=f+.025;y<x-.018;y+=.022)l("ironBlack",y,y+.004,r+.018,m-.018,.0075);for(const y of[-.019,.019])l("ironBlack",h-.01,h+.01,u+y-.015,u+y+.015,.009)}else l("ironBlack",h-.013,h+.013,u-.011,u+.011,.007)}}const Fr=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Ah(e,o){const t=new oo;t.name="W1";const n=new Map;function s(m){return n.has(m)||n.set(m,new j0),n.get(m)}const a=(m,f,x)=>{const[y,w]=m===G1?Hc(f):ae(m,f);return[y,x,w]},c=(m,f,x,y,w,g,z)=>{if(m==="coping"){lo(s(m),[a(f,y,z),a(f,w,z),a(x,w,z),a(x,y,z)],z-g);return}const[k,M]=ae((f+x)/2,(y+w)/2);g>0&&s(m).quad(a(f,y,g),a(x,y,g),a(x,w,g),a(f,w,g)),s(m).obox(k,M,ds.ax,ds.az,x-f,w-y,g,z)};function i(m,f,x,y=!0){const w=new B0(f.build(),x);w.name=m,w.receiveShadow=!0,w.castShadow=y,t.add(w)}const l=new j0;for(let m=1;m<Ys.length;m++){const[f,x]=Ys[m-1],[y,w]=Ys[m],g=m===4?1.12:1.03;l.quad(a(f,-g,x),a(f,g,x),a(y,g,w),a(y,-g,w));for(const z of[-1,1]){if(z<0&&f===10.1)continue;const k=g*z,M=[a(f,k,0),a(y,k,0),a(y,k,w),a(f,k,x)];z<0&&M.reverse(),s("stucco").quad(M[0],M[1],M[2],M[3])}}const h=s("stucco");l.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),h.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function u(m,f,x,y){h.quad(a(m,f,0),a(m,x,0),a(m,x,y),a(m,f,y))}u(2,-1.03,1.03,.85),u(11.5,-1.12,-1.5,.57),u(11.5,1.03,1.12,.57),i("W1-paving",l,o,!1),c("stucco",6.4,10.09,1,1.1,0,.98),c("lawn",6.4,9.99,1.1,2.22,0,.938),c("painted",9.99,10.09,1.1,2.22,0,.98),c("stucco",6.4,9.12,-2.38,-1.01,0,1.05),c("stucco",9.12,10.1,-1.11,-1.01,0,1.055),c("stucco",10,10.1,-2.38,-1.11,0,1.055),c("lawn",9.12,10,-2.38,-1.11,0,1.018),c("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),c("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),c("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),c("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),c("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const m of[-1,1]){const f=m<0?-1.08:.99,x=f+.09,y=s("painted"),w=Fs(2)+.023,g=Fs(6.4)+.023;y.quad(a(2,f,w),a(2,x,w),a(6.4,x,g),a(6.4,f,g));for(const[z,k,M]of[[2,6.4,x],[6.4,2,f]])y.quad(a(z,M,0),a(k,M,0),a(k,M,Fs(k)+.023),a(z,M,Fs(z)+.023));y.quad(a(2,f,0),a(2,x,0),a(2,x,w),a(2,f,w)),y.quad(a(6.4,x,0),a(6.4,f,0),a(6.4,f,g),a(6.4,x,g))}c("ironBlack",10.045,10.155,-.91,.045,.565,.578),c("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),c("stucco",11.5,13.5,-2.11,-1.89,0,2.3),c("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const v=(m,f,x,y)=>({left:ae(m,f),right:ae(m,x),base:0,top:y});zs(s("painted"),[v(11.5,-.99,-.91,.707),v(24.95,-.99,-.91,.707),v(25.78,-.878,-.758,.8)]),zs(s("soil"),[v(11.5,-1.9,-.94,.69),v(24.95,-1.9,-.94,.69),v(25.78,-1.9,-.82,.69),v(29.65,-1.9,-.82,.69)]),c("painted",11.49,11.6,-1.89,-.99,0,.707),c("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),c("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),c("coping",11.49,11.75,.96,3.31,2.49,2.535),c("coping",11.75,13.652,.96,1.29,2.49,2.535),c("coping",14.848,15.42,.96,1.29,2.49,2.535);function d(m,f,x,y){const{s:w,face:g,width:z,sill:k,head:M}=Fr[m],p=w-z/2,b=w+z/2,S=m===0?1.26:1.91;m===0?Pc(s("stucco"),ds,g,S,[[f,0],[x,0],[x,y],[w+Hn,y],[w+Hn,M],[b,M],[b,k],[p,k],[p,M],[w-Hn,M],[w-Hn,y],[f,y]]):Pc(s("stucco"),ds,g,S,[[f,0],[x,0],[x,y],[f,y]],[[[p,k],[b,k],[b,M],[p,M]]]),c("timberDark",p,b,g+.12,g+.18,k,M),m&&c("painted",f,x,g-.05,g,0,.81)}d(0,11.52,15.42,2.49),d(1,15.42,19.72,6.26),d(2,19.72,25.65,6.26),c("stucco",11.52,11.72,1.26,3.28,0,2.49);const r=new B0(new Go(.48,1.05,Vn.soil,20),e.soilMound);r.name="W1-Musa-bed",r.position.set(Vn.x,Vn.soil/2,Vn.z),r.receiveShadow=!0,t.add(r),_h(t,c,s,Fr),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(m=>{var f;m instanceof B0&&(m.geometry.dispose(),(m.name.startsWith("banana-")||m.name==="W1-sign")&&((f=m.material.map)==null||f.dispose(),m.material.dispose()))})};for(const[m,f]of n)i("W1-"+m,f,e[m]);return t}const ns=.051;function Gh(e){const o=new oo;o.name="Eva-steps",o.position.set(jo.ox,0,jo.oz),o.rotation.y=Math.atan2(-jo.az,jo.ax);const t=new j0,n=new j0,[s,a]=ce.across;ce.risers.forEach((l,h)=>{const u=ce.risers[h+1]??ce.end,v=.5*(h+1)/ce.risers.length,d=v-ns;t.box(l,0,s,u,d,a),n.box(l,d,s,l+ns,v,a),n.quad([l+ns,d,s],[l+ns,v,s],[u,v,s],[u,d,s]),n.quad([u,d,a],[u,v,a],[l+ns,v,a],[l+ns,d,a]),n.quad([u,d,s],[u,v,s],[u,v,a],[u,d,a])});function c(l,h,u){const v=(f,x)=>t.vertex([f,x,l],[0,0,u],f,x),d=v(0,0),r=v(h,0),m=v(h,.5*h/ce.end);t.tri(d,u>0?r:m,u>0?m:r)}c(-.64,ce.end,-1),c(s,ce.risers[0],1);for(const[l,h]of[[-1.05,-.64],[a,1.05]])t.quad([ce.end,0,l],[ce.end,0,h],[ce.end,.5,h],[ce.end,.5,l]);const i=_0({key:"eva-stone",surface:`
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
}`});for(const l of[new B0(t.build(),e.painted),new B0(n.build(),i)])l.name=l.material===i?"Eva-stone":"Eva-risers",l.castShadow=l.receiveShadow=!0,o.add(l);return o}const S1=pc.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),Th="elena-south-lawn-west-wall",ss=(e,o)=>J0(e,[o[0]-e[0],o[1]-e[1]]),r1=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function qn(e){return(o,t,n,s,a,c,i)=>{const[l,h]=rt(e,(t+n)/2,(s+a)/2);o.obox(l,h,e.ax,e.az,Math.abs(n-t),Math.abs(a-s),c,i)}}function cc(e,o,t,n){for(let s=1;s<o.length;s++){const a=o[s-1],c=o[s];qn(ss(a,c))(e,-.012,r1(a,c)+.012,-t/2,t/2,0,n)}}function rc(e,o,t,n,s=!1,a=!1,c){const i=t/2,l=Math.min(.02,i*.68),h=o.map(([r,m])=>new je(r,m)),u=[],v=(r,m,f=0)=>{const x=[];c!==void 0&&(f=Math.max(f,c-n));const y=(w,g,z,k)=>x.push(e.vertex([r.x-m.y*w,g>0?g+f:0,r.y+m.x*w],[-m.y*z,k,m.x*z],w,g));y(-i,0,-1,0);for(const w of[-1,1])for(let g=0;g<=5;g++){const z=(w<0?g:5-g)*Math.PI/10;y(w*(i-l+l*Math.cos(z)),n-l+l*Math.sin(z),w*Math.cos(z),Math.sin(z))}y(i,0,1,0),u.push(x)},d=h.length;h.forEach((r,m)=>{const f=r.clone().sub(h[(m+d-1)%d]).normalize(),x=h[(m+1)%d].clone().sub(r).normalize();if(!s&&(m===0||m===d-1)){if(v(r,m===0?x:f,a&&m===0?Q0:0),a&&m===0){const k=S0($0,r.x,r.y)[0],M=x.x*$0.ax+x.y*$0.az;v(r.clone().addScaledVector(x,(ro-k)/M),x,Q0)}return}const y=Math.atan2(f.cross(x),f.dot(x));if(Math.abs(y)<.001){v(r,x);return}const w=i+.006,g=r.clone().addScaledVector(f,-w*Math.tan(Math.abs(y)/2)),z=g.clone().addScaledVector(new je(-f.y,f.x),Math.sign(y)*w);for(let k=0;k<=10;k++){const M=y*k/10,p=g.clone().rotateAround(z,M),b=a&&m===1?Q0*S0($0,p.x,p.y)[0]/ro:0;v(p,new je(Math.cos(f.angle()+M),Math.sin(f.angle()+M)),b)}}),s&&u.push(u[0]);for(let r=1;r<u.length;r++){const m=u[r-1],f=u[r];for(let x=1;x<m.length;x++)e.tri(m[x-1],m[x],f[x]),e.tri(m[x-1],f[x],f[x-1])}if(!s)for(const r of[u[0].slice().reverse(),u[u.length-1]]){const m=r.map(y=>e.pos.slice(y*3,y*3+3)),f=new at().subVectors(new at(...m[1]),new at(...m[0])).cross(new at().subVectors(new at(...m[m.length-1]),new at(...m[0]))).normalize(),x=m.map(y=>e.vertex(y,[f.x,f.y,f.z],0,y[1]));for(let y=2;y<x.length;y++)e.tri(x[0],x[y-1],x[y])}}function Eh(e){const{s:o,o:t}=Bn.lamp,n=(a,c)=>rt(Be,o+a,t+c),s=(a,c,i=16,l=[0,0])=>{const h=c.map(([v,d])=>Array.from({length:i},(r,m)=>{const f=.081+(v-2.802)*.045/.333,x=(m+.5)*2*Math.PI/i,y=i===4?Math.SQRT2:1,[w,g]=n(d*y*Math.cos(x)+l[0]*f,d*y*Math.sin(x)+l[1]*f);return[w,v,g]})),u=(v,d)=>a.horizontal(h[v].map(([r,,m])=>[r,m]),c[v][0],d);u(0,!1);for(let v=1;v<h.length;v++)for(let d=0;d<i;d++){const r=(d+1)%i;a.quad(h[v-1][d],h[v][d],h[v][r],h[v-1][r])}u(h.length-1,!0)};s(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(e.glass,[[2.802,.081],[3.135,.126]],4);for(const a of[-1,1])for(const c of[-1,1])s(e.ironB,[[2.797,.008],[3.14,.009]],4,[a,c]);s(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function Dh(e,o,t,n,s){const a=new j0;for(const xt of S1)a.horizontal(xt,.098);const c=new B0(a.build(),o.lawn);c.name="elena-junction-lawns",c.receiveShadow=!0,t.add(c);const i=new j0;for(const xt of pc.borders){const n0=xt.id==="cervantes-elena-lawn-1-curb",d0=n0?[S1[0][3],...xt.points]:xt.points;rc(i,d0,.106,.145,!1,n0)}const l=pc.regions.find(xt=>xt.id==="cervantes-lawn-door-path");e.terra.horizontal(l.ring,.006);for(const xt of ys.planters)rc(i,xt.ring,xt.wall,xt.height,!0);const h=J0(Re.origin,Re.along),u=Re.steps[0],[v,d]=S0($0,...rt(h,u.width/2+.07,u.back)),r=.235,m=(Re.bed.height-r)*ro/Q0;rc(i,[[5.02,.85],[m,.85],[v,.85],[v,d]].map(([xt,n0])=>rt($0,xt,n0)),.14,r,!1,!0,Re.bed.height);const x=new B0(i.build(),o.lawnLime);x.name="elena-lawn-lime",x.receiveShadow=x.castShadow=!0,t.add(x);const y=(xt,n0,d0,Et,yt)=>{const f0=qn(xt),Zt=n0-d0/2,Ct=n0+d0/2,Qt=Math.sign(yt);for(let Ft=0;Ft<10;Ft++){const O=Zt+d0*Ft/10;f0(e.timberDark,O,O+d0/10-.004,yt,yt+Qt*.033,.07,Et)}for(const Ft of[Zt-.09,Ct])f0(e.painted,Ft,Ft+.09,yt,yt+Qt*.085,0,Et+.12);f0(e.painted,Zt-.1,Ct+.1,yt,yt+Qt*.12,Et,Et+.12),f0(e.terra,Zt-.04,Ct+.04,yt,yt+Qt*.2,0,.1),f0(e.ironB,Ct-.17,Ct-.08,yt+Qt*.03,yt+Qt*.094,1,1.046)};for(const xt of l1.walls.filter(n0=>n0.id.startsWith("elena-south-")))for(let n0=1;n0<xt.points.length;n0++){const d0=xt.points[n0-1],Et=xt.points[n0],yt=ss(d0,Et),f0=r1(d0,Et),Zt=xt.thickness/2,Ct=qn(yt),Qt=xt.id==="elena-south-mouth-patio-wall"&&n0===1,Ft=Qt?.765:0,O=Qt?.142:0;if(Qt&&Ct(e.painted,0,f0,-Zt,Zt,0,O),Ct(e.painted,Ft,f0,-Zt,Zt,O,xt.height),Ct(e.painted,Ft-.025,f0+.025,-Zt-.03,Zt+.03,xt.height,xt.height+.065),Qt){const X=Zt+.03;e.painted.horizontal([rt(yt,Ft-.025,-X),rt(yt,f0+.025,-X),rt(yt,f0+.025,X),rt(yt,Ft-.025,X)],xt.height,!1)}for(const X of xt.doors){const[K]=S0(yt,X.at[0],X.at[1]);K>0&&K<f0&&y(yt,K,X.width,X.height,-Zt)}for(const X of Bn.climbers.filter(K=>K.wall===xt.id&&K.segment===n0-1)){const K=X.side==="west"?1:-1;s.push({p:rt(yt,X.from,K*Zt),q:rt(yt,X.to,K*Zt),n:[K*yt.cx,K*yt.cz],top:X.height+.24,base:X.height*.46})}if(xt.id===Th&&n0===1){const X=Bn.sign;[...X.plaques].reverse().forEach((K,et)=>{const[mt,Z]=rt(yt,X.from+X.plaqueWidth/2+et*(X.plaqueWidth+X.gap),-Zt);n.push({x:mt,z:Z,y:X.y,nx:-yt.cx,nz:-yt.cz,text:K,w:X.plaqueWidth,h:X.plaqueHeight,darkTiles:!0})})}}for(const xt of Bn.facade){const n0=qn(ss(xt.face[0],xt.face[1]));for(const d0 of xt.boxes)n0(e.painted,d0.along[0],d0.along[1],-d0.out[1],-d0.out[0],d0.y[0],d0.y[1])}const w=ys.planters.find(xt=>xt.id==="elena-south-east-bed-mouth");e.coir.horizontal(w.ring,.108),Eh(e);const{wall:g,pergola:z,steps:k}=un,[M,p]=g.points,b=ss(M,p);cc(e.painted,g.points,g.thickness,g.height),cc(e.painted,g.points,g.thickness+.05,.14),y(b,g.door.along,g.door.width,g.door.height,g.thickness/2);const[S,A]=z.points,E=ss(S,A),D=r1(S,A),P=qn(E),_=z.depth/2,G=z.width/2;for(const xt of[0,D])P(e.ironG,xt-G/2,xt+G/2,-.05,.05,0,z.height),P(e.ironG,xt-G,xt+G,-.08,.08,0,.18),P(e.painted,xt-G,xt+G,-_,_,z.height-.1,z.height+.04);const j=new Fn;j.moveTo(-.1,0),j.quadraticCurveTo(D/2,.36,D+.1,0),j.lineTo(D+.1,.13),j.quadraticCurveTo(D/2,.49,-.1,.13),j.closePath();const R=new as(j,{depth:.094,bevelEnabled:!1,curveSegments:24});R.rotateY(-Math.atan2(E.az,E.ax));for(const xt of[-_,0,_-.094]){const n0=new B0(R,o.painted),[d0,Et]=rt(E,0,xt);n0.position.set(d0,z.height,Et),n0.castShadow=n0.receiveShadow=!0,t.add(n0)}for(let xt=0;xt<=12;xt++){const n0=xt/12,d0=z.height+.105+.18*(1-(2*n0-1)**2);P(e.timberDark,n0*D-.022,n0*D+.022,-_-.06,_+.06,d0,d0+.05)}const T=Ls.planter,q=Gc;cc(e.painted,[...q,q[0]],T.wall,T.height),e.coir.horizontal(q,T.height-.025);const C=qn(Na);C(e.painted,0,k.risers[0],-.41,.41,-.04,.005),k.risers.forEach((xt,n0)=>{const d0=k.risers[n0+1]??k.end,Et=Mn*(n0+1)/k.count;C(e.painted,xt,d0,-.41,.41,0,Et),C(e.terra,xt+.065,d0,-.39,.39,Et,Et+.004)});const W=qn(jo),B=vn.gatewayAlong,H=vn.opening/2,N=.51+vn.height;for(const xt of[-1,1]){W(e.painted,B-.15,B+.15,xt*H,xt*(H+vn.pierWidth),0,N);for(let n0=0;n0<=9;n0++){const d0=B-.95+n0*.09;W(e.ironG,d0-.01,d0+.01,xt*.816,xt*.842,.54,N-.08)}for(const n0 of[.54,.73,1.52,N-.3,N-.1])W(e.ironG,B-.97,B-.12,xt*.807,xt*.85,n0,n0+.03)}W(e.painted,B-.15,B+.15,-H-vn.pierWidth,H+vn.pierWidth,N,N+vn.headHeight),W(e.painted,B-.2,B+.2,-H-.33,H+.33,N+vn.headHeight,N+vn.headHeight+.07);const V=Ls.gateway,[U,Q]=V.points,ct=ss(U,Q),wt=qn(ct),pt=ss(Ls.lane.from,Ls.lane.to),qt=-S0(pt,...U)[1]/(ct.ax*pt.cx+ct.az*pt.cz),[Nt,$t]=V.opening.map(xt=>qt+xt),i0=V.pier;wt(e.painted,0,Nt,-.125,.125,0,V.height),wt(e.painted,$t,r1(U,Q),-.125,.125,0,V.height);for(const xt of[Nt-i0.width,$t])wt(e.painted,xt,xt+i0.width,-.37/2,i0.depth/2,0,i0.height);wt(e.painted,Nt,$t,-.125,.125,V.height,i0.height),wt(e.painted,Nt-.46,$t+.46,-.23,.23,i0.height,i0.height+.1);for(let xt=0;xt<14;xt++)wt(e.ironB,$t-.042,$t,.11+xt*.106,.126+xt*.106,.05,1.95);for(const xt of[.05,.88,1.92])wt(e.ironB,$t-.046,$t,.11,1.51,xt,xt+.04)}const Gc=[...Ls.planter.ring,...un.cap.ring.slice(1,-1).reverse()];function jh(e){const o=C0+.3,t=C0+Wa+.12,n=ks/2+.04;for(const{side:s,bays:a}of sa){const c=(i,l,h,u,v,d,r)=>{const[m,f]=rt(k0,(l+h)/2,s*(u+v)/2);i.obox(m,f,k0.ax,k0.az,h-l,v-u,d,r),d>0&&i.horizontal(ye(k0,l,h,s*u,s*v),d,!1)};for(const i of a)c(e.stucco,i-n-.005,i+n+.005,o-.005,t+.005,Pn-.005,5.8),c(e.stucco,i-n-.005,i+n+.005,t-.06,t+.005,0,Pn);c(e.stucco,.003,1.02,o-.005,C0+1.005,Pn-.005,5.76),c(e.painted,-.32,.035,C0-.115,o+.018,0,.74),c(e.painted,-.33,.048,C0-.126,o+.028,.74,.776)}}const Nr=["reference/photos/02-pool-from-upper-floor-2020-12.png"],ic=["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg"],qh=[{id:"middle-pool-south-west-fronts",from:[-124.08,106.29],to:[-112.53,99.32],openings:[{u:2.55,width:1.8,y:.06,top:2.3,kind:"shutters"},{u:2.58,width:.9,y:3.95,top:5.35,kind:"shutters"},{u:6.88,width:1.88,y:.06,top:2.33,kind:"door",hood:!0},{u:6.95,width:.94,y:3.85,top:5.25,kind:"window"},{u:10.4,width:.92,y:.06,top:2.25,kind:"shutters"},{u:12.25,width:.92,y:.06,top:2.25,kind:"shutters"},{u:10.7,width:.95,y:3.02,top:5.2,kind:"shutters"},{u:12.05,width:.95,y:3.02,top:5.2,kind:"shutters"}],lamps:[[5.4,1.85],[8.35,1.85]],bay:{from:1.2,to:4.05,top:3.9},balcony:{from:8.85,to:13.4,floor:3,depth:1.38},confidence:"photographed",evidence:Nr},{id:"middle-pool-south-east-front",from:[-112.53,99.32],to:[-105.42,95.06],openings:[{u:2.7,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:2.2,width:1,y:3.8,top:5.15,kind:"shutters"},{u:6.2,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:6.2,width:1,y:3.8,top:5.15,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:Nr},{id:"middle-pool-east-front-gate-bay",from:[-113.25,84.44],to:[-112.56,85.77],openings:[{u:.72,width:.95,y:.06,top:2.2,kind:"door"}],lamps:[],confidence:"estimated",evidence:ic},{id:"middle-pool-east-front-first-bay",from:[-112.91,86],to:[-111.69,87.91],openings:[{u:1.13,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.13,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.14,1.85],[2.13,1.85]],confidence:"estimated",evidence:ic},{id:"middle-pool-east-front-second-bay",from:[-111.1,89.06],to:[-109.83,91.09],openings:[{u:1.2,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.2,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.16,1.85],[2.24,1.85]],confidence:"inferred",evidence:ic}],Rh=[[-116.64,101.87],[-117.36,100.62],[-113.19,98.2],[-112.53,99.32]];function Wh(e,o){const t=(n,[s,a])=>{const c=n.to[0]-n.from[0],i=n.to[1]-n.from[1],l=Math.hypot(c,i),h=((s-n.from[0])*c+(a-n.from[1])*i)/l;return h>-.05&&h<l+.05&&Math.abs((s-n.from[0])*i-(a-n.from[1])*c)/l<.12};return qh.find(n=>t(n,e)&&t(n,o))}function Ch(e,o,t,n){const s=Math.hypot(t.to[0]-t.from[0],t.to[1]-t.from[1]),a=[(t.to[0]-t.from[0])/s,(t.to[1]-t.from[1])/s],c=a[0]*o.d[0]+a[1]*o.d[1]>0,i=(t.from[0]-o.p[0])*o.d[0]+(t.from[1]-o.p[1])*o.d[1],l=x=>i+(c?x:-x),h=(x,y,w)=>[o.p[0]+o.d[0]*x+o.n[0]*y,w,o.p[1]+o.d[1]*x+o.n[1]*y],u=(x,y,w,g,z,k,M)=>{const[p,,b]=h((y+w)/2,(g+z)/2,0);x.obox(p,b,o.d[0],o.d[1],Math.abs(w-y),Math.abs(z-g),k,M)},v=(x,y,w,g=[])=>{const z=x.vertexCount,k=[y,...g].flat(),M=[o.n[0],0,o.n[1]];for(const[b,S]of k)x.vertex(h(b,w,S),M,b,S);const p=b=>b.map(([S,A])=>new je(S,A));for(const[b,S,A]of Ss.triangulateShape(p(y),g.map(p))){const[E,D,P]=[k[b],k[S],k[A]];(D[0]-E[0])*(P[1]-E[1])-(D[1]-E[1])*(P[0]-E[0])>0?x.tri(z+b,z+A,z+S):x.tri(z+b,z+S,z+A)}},d=x=>Math.min(.24,x*.16),r=(x,y=0)=>{const w=l(x.u),g=x.width/2+y,z=d(x.width),k=[[w-g,x.y],[w+g,x.y]];for(let M=0;M<=14;M++){const p=1-M/7;k.push([w+p*g,x.top+y-z*p*p])}return k},m=x=>l(x)>=0&&l(x)<o.len,f=t.openings.filter(x=>l(x.u)-x.width/2>0&&l(x.u)+x.width/2<o.len);v(e.stucco,[[0,-.02],[o.len,-.02],[o.len,o.H],[0,o.H]],0,f.map(x=>r(x)));for(const x of f){const y=r(x),w=l(x.u),g=x.width/2,z=d(x.width);y.forEach(([p,b],S)=>{const[A,E]=y[(S+1)%y.length],D=[h(p,0,b),h(A,0,E),h(A,-.17,E),h(p,-.17,b)];e.painted.quad(D[0],D[1],D[2],D[3]),e.painted.quad(D[3],D[2],D[1],D[0])}),v(x.kind==="window"?e.glass:e.timberDark,y,-.17+.01);const k=p=>x.top-z*((p-w)/g)**2,M=-.17+.02;if(x.kind==="window"){u(e.timberDark,w-.03,w+.03,M,M+.03,x.y,x.top-.01);for(const p of[.28,.54,.8])u(e.timberDark,w-g,w+g,M,M+.025,x.y+(x.top-x.y)*p,x.y+(x.top-x.y)*p+.03);for(const p of[-1,1])u(e.timberDark,w+p*(g+.02)-.02,w+p*(g+.02)+.02,0,.42,x.y+.02,x.top-z),u(e.timberDark,w+p*(g-.03)-.03,w+p*(g-.03)+.03,M,M+.04,x.y,x.top-z);u(e.timberDark,w-g-.05,w+g+.05,0,.09,x.y-.06,x.y)}else{const p=x.width>1.4?4:2,b=x.width/p;for(let S=0;S<p;S++){const A=w-g+S*b+.012,E=A+b-.024,D=Math.min(k(A),k(E))-.03;for(const[P,_]of[[A,A+.055],[E-.055,E]])u(e.timber,P,_,M,M+.04,x.y+.02,D);for(const P of[x.y+.02,x.y+(D-x.y)*.46,D-.08])u(e.timber,A,E,M,M+.038,P,P+.08);if(x.kind==="door")for(const[P,_]of[[.12,.44],[.55,.94]])u(e.timber,A+.1,E-.1,M,M+.03,x.y+(D-x.y)*P,x.y+(D-x.y)*_);else for(let P=x.y+.13;P<D-.09;P+=.058)u(e.timber,A+.05,E-.05,M+.004,M+.03,P,P+.036)}x.y<.3&&u(e.timberDark,w+.03,w+.06,M+.04,M+.08,1.02,1.12),x.y<.3?u(e.terra,w-g,w+g,-.17,.02,0,x.y+.005):u(e.painted,w-g-.08,w+g+.08,0,.09,x.y-.07,x.y)}if(x.hood){const b=g+.3,S=Array.from({length:17},(A,E)=>{const D=2*E/16-1;return[w+D*b,x.top+.36-z*1.1*D*D]});for(let A=0;A<16;A++)for(const[E,D,P]of[[.06,-.12,-.02],[.11,-.02,.05]]){const[_,G]=S[A],[j,R]=S[A+1],T=q=>{e.painted.quad(q[0],q[1],q[2],q[3]),e.painted.quad(q[3],q[2],q[1],q[0])};T([h(_,E,G+D),h(j,E,R+D),h(j,E,R+P),h(_,E,G+P)]),T([h(_,0,G+P),h(j,0,R+P),h(j,E,R+P),h(_,E,G+P)]),T([h(_,0,G+D),h(j,0,R+D),h(j,E,R+D),h(_,E,G+D)])}}if(x.rail){const p=x.y,b=g+.12;u(e.painted,w-b,w+b,0,.24,p-.09,p),u(e.ironB,w-b,w+b,.2,.23,p+.93,p+.96);for(let S=w-b;S<=w+b+.01;S+=.115)u(e.ironB,S-.007,S+.007,.208,.222,p,p+.93);for(const S of[-1,1])u(e.ironB,w+S*b-.01,w+S*b+.01,0,.23,p+.93,p+.96)}}if(t.bay&&m((t.bay.from+t.bay.to)/2)){const{from:x,to:y,top:w}=t.bay,[g,z]=[l(x),l(y)].sort((b,S)=>b-S),k=t.openings.find(b=>b.y<.3&&b.u>x&&b.u<y),M=[[g,0],[g,w],[z,w],[z,0]],p=r(k,.02).slice(2);v(e.stucco,[...M,[l(k.u)+k.width/2+.02,0],...p,[l(k.u)-k.width/2-.02,0]],.09);for(const b of[g,z])for(const S of[!1,!0]){const A=[h(b,0,0),h(b,.09,0),h(b,.09,w),h(b,0,w)];S&&A.reverse(),e.stucco.quad(A[0],A[1],A[2],A[3])}for(const[b,S,A]of[[.13,-.62,-.56],[.16,-.3,-.2],[.22,-.09,0]])u(e.painted,g-b+.09,z+b-.09,0,b,w+S,w+A)}if(t.balcony&&m((t.balcony.from+t.balcony.to)/2)){const{from:x,to:y,floor:w,depth:g}=t.balcony,[z,k]=[l(x),l(y)].sort((G,j)=>G-j);u(e.timberDark,z,k,0,g,w-.1,w),u(e.painted,z-.04,k+.04,0,g+.05,w-.2,w-.1);const M=o.H-.42;for(const G of[z+.07,k-.07]){u(e.timberDark,G-.055,G+.055,g-.13,g-.02,w,M),jt(e.timberDark,new at(...h(G,.01,w-.95)),new at(...h(G,g*.62,w-.2)),.05),u(e.timberDark,G-.03,G+.03,0,g-.1,w+.88,w+.94);for(let j=.1;j<g-.15;j+=.125)u(e.timberDark,G-.016,G+.016,j,j+.032,w,w+.88)}u(e.timberDark,z,k,g-.11,g-.04,w+.88,w+.94);for(let G=z+.17;G<k-.12;G+=.125)u(e.timberDark,G-.016,G+.016,g-.09,g-.058,w,w+.88);u(e.timberDark,z,k,g-.14,g,M,M+.14);const p=g+.3,b=M+.16,S=o.H+.02,A=Math.hypot(p,S-b),E=k-z+.3,D=[h(z-.15,p,b),h(k+.15,p,b)],P=[h(k+.15,0,S),h(z-.15,0,S)];e.roof.quadUV(D[1],D[0],P[1],P[0],[E,0],[0,0],[0,A],[E,A]),e.roof.quadUV(D[0],D[1],P[0],P[1],[0,0],[E,0],[E,A],[0,A]);const _=G=>[G[0],G[1]-.05,G[2]];e.soffit.quad(_(D[0]),_(D[1]),_(P[0]),_(P[1])),e.soffit.quad(_(P[1]),_(P[0]),_(D[1]),_(D[0])),u(e.eaveClay,z-.15,k+.15,p-.05,p+.03,b-.07,b+.05)}for(const[x,y]of t.lamps){if(!m(x))continue;const w=l(x);u(e.painted,w-.07,w+.07,0,.03,y-.02,y+.34),u(e.lantern,w-.055,w+.055,.04,.15,y+.03,y+.27);for(const k of[-1,1])for(const M of[.035,.145])u(e.painted,w+k*.06-.01,w+k*.06+.01,M,M+.018,y,y+.3);u(e.painted,w-.085,w+.085,.02,.18,y+.29,y+.33),u(e.painted,w-.075,w+.075,.025,.17,y-.02,y+.02);const[g,,z]=h(w,.1,0);n.push({x:g,y:y+.15,z,hanging:!1})}}const Vi=JSON.parse(`[{"id":"o1","kind":"pool_steps","x":-179.26,"z":17.59,"evidence":"photo:reference/03-07 (north pool, sent in chat)"},{"id":"o2","kind":"pool_ladder","x":-177.88,"z":22.53,"evidence":"photo:IMG_2205.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring (data/pool_ring_corrections.json): its rails' deck anchors cast through the solved IMG_2205 camera to (-178.11, 23.3) and (-177.61, 23.28), and it descends over the south-west tongue's north edge into the west lobe; it stood on the old rounded nose."},{"id":"o3","kind":"pool_ladder","x":-172.62,"z":16.88,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring: the east ladder descends into the ladder pocket north of the deck tongue (deck anchors cast through the solved IMG_2205 camera to (-172.45, 17.46) and (-172.0, 17.43)); no ladder stands at the tongue's tip, where it was."},{"id":"o4","kind":"pump_box","x":-171.28,"z":19.6,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","turn":40.1,"note":"Moved 2026-11-15 and refitted after review: the box (model size 1.1 by 0.9 by 0.57 m) fitted jointly to its visible corners in the solved IMG_2205 (base left and front, top left, front and right) and IMG_2204 (top left, front and right) cameras: centre (-171.28, 19.60), turned 40 degrees; corners within 1-10 px, about 0.08 m rms, worst 0.15 m. It stood about 1.4 m west, crowding the corrected deck tongue's coping."},{"id":"o5","kind":"life_ring","x":-181.36,"z":16,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Refitted 2026-12-03 through solved IMG_2204 and IMG_2205 cameras onto the north deck edge left of the steps."},{"id":"o6","kind":"life_ring","x":-170.94,"z":16.86,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-12-03: casts through solved IMG_2204 and IMG_2205 cameras (0.37 m agreement) to the north-east deck edge north of the pump box; it previously stood ~4.8 m too far south."},{"id":"np-life-ring-west","kind":"life_ring","x":-178.35,"z":24.68,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Added 2026-12-03: third life ring on the south-west pool deck beside the Strelitzia clump (0.56 m agreement between IMG_2204 and IMG_2206)."},{"id":"o7","kind":"bird_of_paradise","x":-178.87,"z":26.5,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: tall left Strelitzia stem casts through solved IMG_2204 and IMG_2206 cameras (0.57 m agreement) to the lawn right against the south-west deck coping; it previously stood ~7.5 m too far north-west."},{"id":"o8","kind":"bird_of_paradise","x":-178.15,"z":26.19,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: right Strelitzia clump casts through solved IMG_2204 and IMG_2206 cameras (0.49 m agreement) right beside o7 against the south-west deck coping."},{"id":"o9","kind":"feathery_tree","x":-168.46,"z":11.7,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15 with the north side re-trace: its trunk foot casts through the solved IMG_2205 camera to (-168.46, 11.7), on the lawn just south of the north paving. Its canopy overhangs the Calle Isabel route as photographed (canopyOverhangs, Dave 2026-11-16).","canopyOverhangs":true},{"id":"o10","kind":"feathery_tree","x":-163.66,"z":17.09,"evidence":"photo:reference/03-07 (north pool, sent in chat)","canopyOverhangs":true},{"id":"o12","kind":"gnarled_pollard","x":-175.35,"z":7,"turn":25,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","onTerrace":true,"note":"Moved 2026-11-15: both station cameras put the trunk at x -175.35 (IMG_2205 x 507, IMG_2204 x 1185), standing in the north patio in front of the grey awning; depth from the wall follows the photo (the single station fixes depth near the house fronts only to 1-2 m). Switched 2026-12-03 to gnarled_pollard (public/models/trees/gnarled-pollard.glb) to match the bare forked pollarded trunk photographed in IMG_2204 and IMG_2205."},{"id":"np-nw-terrace-tree","kind":"feathery_tree","x":-193.2,"z":20.6,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","onTerrace":true,"canopyOverhangs":true,"note":"Added 2026-12-03: large spreading feathery tree overhanging the north-west raised terrace dining table (IMG_2204 far left, IMG_2206 centre); trunk base cast onto the 1.93 m terrace floor."},{"id":"o13","kind":"yucca","x":-164.2,"z":22.45,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15: the yucca's trunk base casts through the solved IMG_2205 camera to (-164.2, 22.5), on the lawn at Calle Isabel's edge just behind the white post; it was 6 m away.","canopyOverhangs":true},{"id":"o26","kind":"pool_steps","x":-125.57,"z":89.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","steps":{"form":"curved","length":3.4,"wallAt":[-123.45,87.74]},"note":"IMG_2195 (camera not solved): three treads curving round the inside of the lobe end, with the double handrail o27 on the deck at their west end. Drawn curved along the wall from beside o27 into the north-east lobe end (steps.wallAt, read by eye from IMG_2195); the marker itself is unchanged."},{"id":"o27","kind":"pool_ladder","x":-125.17,"z":87.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","fitting":"step-rail","note":"IMG_2195: a double handrail sloping down into the water at the west end of the curved steps (o26), not a ladder; drawn as the step handrail."},{"id":"o28","kind":"pool_ladder","x":-134.17,"z":92.55,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o29","kind":"life_ring","x":-121.37,"z":89.15,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o30","kind":"life_ring","x":-135.77,"z":95.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o31","kind":"bird_of_paradise","x":-136.77,"z":90.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o32","kind":"bird_of_paradise","x":-137.57,"z":92.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o33","kind":"bird_of_paradise","x":-136.37,"z":93.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o34","kind":"palm","x":-122.57,"z":81.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o35","kind":"pollarded_tree","x":-138.07,"z":82.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o36","kind":"feathery_tree","x":-142.07,"z":86.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o37","kind":"feathery_tree","x":-139.07,"z":98.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o38","kind":"feathery_tree","x":-126.07,"z":103.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o39","kind":"oleander","x":-141.57,"z":94.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o40","kind":"oleander","x":-140.77,"z":95.4,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o41","kind":"oleander","x":-139.97,"z":95.85,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o42","kind":"oleander","x":-139.17,"z":96.3,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o43","kind":"oleander","x":-138.37,"z":96.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o46","kind":"parasol","x":-135.07,"z":80.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o47","kind":"parasol","x":-118.07,"z":85.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"calle-elena-1","kind":"passage","x":-158.8,"z":41.2,"evidence":"photo:IMG_2255.jpg","note":"Covered walkway 'Calle Elena' through the terrace; it is the narrow 3 m x 9 m strip outline running WSW-ENE (axis about 240/060 deg). Round arch at each end, house doors both sides, pendant lantern, pebble mosaic in floor."},{"id":"calle-elena-2","kind":"sign","x":-157,"z":38.4,"evidence":"photo:IMG_2254.jpg","note":"Tile street sign 'CALLE ELENA 18 36' on the north wall of the passage, about 1.5 m in from the east arch, above the 'agua potable' hatch. ('CASA WILKES' house plaque is by the next door west.)"},{"id":"calle-elena-3","kind":"plant_pot","x":-162.58,"z":41.96,"evidence":"photo:IMG_2202.jpg","note":"Large terracotta pot with shrub, inside the passage against the north pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-4","kind":"plant_pot","x":-161.85,"z":43.55,"evidence":"photo:IMG_2202.jpg","note":"Matching terracotta pot with shrub against the south pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-5","kind":"yucca","x":-163.21,"z":44.44,"evidence":"photo:IMG_2202.jpg","note":"Slim dracaena: one trunk, one crown of strap leaves, in the bed on the south (left) side of the small court just west of the passage arch. Drawn by src/elena-walkway.ts.","ownModel":true},{"id":"calle-elena-7","kind":"tree","x":-149.3,"z":37,"evidence":"photo:IMG_2203.jpg","note":"Mature magnolia (round dark crown) in the hedge-edged bed directly opposite the east arch of the passage, about 6 m beyond it, in front of the white patio wall. Also the far tree in IMG_2200."},{"id":"calle-elena-8","kind":"tree","x":-147.2,"z":42.8,"evidence":"photo:IMG_2200.jpg","note":"Second mature magnolia in the same bed, roughly 6 m SSE of the first, same distance from the lane; position along the bed is +/- 3 m."},{"id":"calle-elena-12","kind":"lamp_post","x":-152.5,"z":59.3,"evidence":"photo:IMG_2252.jpg","note":"Tall dark-green lamp post with lantern on the south edge of the E-W lane, at the east side of the mouth of the path that runs SSE, just NW of the corner of the house at the bottom of the patch. Also in IMG_2196 (right foreground) and IMG_2220."},{"id":"calle-elena-14","kind":"bougainvillea","x":-154.6,"z":56.4,"evidence":"photo:IMG_2196.jpg","note":"Magenta bougainvillea over the patio wall on the north side of the E-W lane, left (west) of the brown patio door with two steps; seen from above in IMG_2220."},{"id":"main-pool-1","kind":"palm","x":-29.29,"z":113.31,"evidence":"photo:web-main-pool-2026-10-12","note":"Tall palms beside pool and across seaward lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-6","kind":"bird_of_paradise","x":-4.43,"z":86.72,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-7","kind":"bird_of_paradise","x":-3.58,"z":90.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-8","kind":"bird_of_paradise","x":4.07,"z":85.91,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-12","kind":"life_ring","x":-30.06,"z":100.33,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-13","kind":"life_ring","x":-17.34,"z":102.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed. 2026-11-19 (Dave: wrong place): it stood on the pink path at (-20.74, 108.03). IMG_2765 shows this ring just beyond the palm, on the pool-edge fence; moved to the deck 0.9 m from the water there."},{"id":"main-pool-14","kind":"life_ring","x":1.73,"z":97.07,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-15","kind":"pool_ladder","x":-27.78,"z":95.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-16","kind":"pool_ladder","x":-6.78,"z":97.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-17","kind":"pool_ladder","x":-26.77,"z":84.26,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-18","kind":"blue_sun_lounger","x":-20.4,"z":120.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-26.73, 125.41), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-19","kind":"blue_sun_lounger","x":-16.8,"z":118.4,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-24.98, 129.0), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-20","kind":"blue_sun_lounger","x":-18.65,"z":123.7,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-23.13, 123.66), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-21","kind":"blue_sun_lounger","x":-15.05,"z":121.95,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-21.38, 127.25), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-22","kind":"blue_sun_lounger","x":-19.54,"z":121.9,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-23","kind":"blue_sun_lounger","x":-17.79,"z":125.5,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-24","kind":"blue_sun_lounger","x":-15.94,"z":120.15,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-25","kind":"blue_sun_lounger","x":-14.19,"z":123.74,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-34","kind":"parasol","x":-20.9,"z":121.8,"evidence":"photo:web-main-pool-2026-10-12","note":"Cream parasols among lawn loungers; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-20.46, 124.58), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-37","kind":"bougainvillea","x":-37.18,"z":97.13,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-38","kind":"bougainvillea","x":-3.42,"z":75.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"south-pool-1","kind":"pool_steps","x":-87.2,"z":185.5,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Steps with two long sloping steel handrails going down into the water from the north-east corner of the deck. Placed in the short straight-sided stub on the north-east of the surveyed pool outline, which is the only part of the outline that matches (the aerial shows a dark curved mark in the same stub). Also the rail at the near-left edge of south-pool-02 and the left-hand pair of rails in IMG_2188."},{"id":"south-pool-2","kind":"pool_ladder","x":-92.5,"z":187.7,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Two-hoop steel ladder on the deck tongue that pushes into the pool from the west (the notch in the west side of the surveyed outline), on its south edge about 0.5 m back from the tip. Rays from IMG_2188 (compass 171 deg) and from south-pool-02 both land within 0.5 m of this point; also the far-centre ladder in south-pool-01."},{"id":"south-pool-3","kind":"pool_ladder","x":-88,"z":192.6,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Steel ladder at the south end of the straight edge on the east side of the pointed deck tongue that enters the pool from the south (the V notch in the surveyed outline), i.e. the south-west corner of the south-east lobe. Seen far-left in south-pool-02, near-left in south-pool-01 and left of the pump box in IMG_2188; the three rays agree to about 1 m."},{"id":"south-pool-4","kind":"pump_box","x":-89.9,"z":193.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"White louvred box about 1.5 m long with a blue notice on it, standing on the deck at the base of the pointed south tongue, just behind (south of) the V of the pool edge. Position from rays in south-pool-02, south-pool-01 and IMG_2188, which agree to under 1 m; it is on deck, about 1 m outside the water outline."},{"id":"south-pool-5","kind":"life_ring","x":-86.3,"z":183.5,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the north-east edge of the deck, beside the frosted screen by the steps. Ray from IMG_2188 (left of the frosted panels) crossed with the deck edge read from the aerial; the ray from south-pool-01 (ring at far right) lands about 1 m east of this."},{"id":"south-pool-6","kind":"life_ring","x":-86.1,"z":195.1,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the south-south-east edge of the deck, left of the ladder as seen from the north. Rays from IMG_2188 and south-pool-02 cross the aerial deck edge within 0.5 m of each other here. One of the two tall curved shower posts stands just behind it."},{"id":"south-pool-7","kind":"life_ring","x":-95,"z":188.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Orange life ring on a post at the west edge of the deck, next to frosted glass panels and just beyond the base of the west ladder tongue. Rays from south-pool-02, south-pool-01 and IMG_2188 spread over about 1.5 m; placed on the deck edge read from the aerial."},{"id":"south-pool-9","kind":"palm","x":-109.4,"z":173.3,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Very large palm with a thick trunk and heavy crown (Canary type), standing beyond the north end of the terrace west of the pool, by the cross path. In south-pool-01 it is about 6 deg right of the far end of that terrace; the two ways of fixing the bearing (pool fittings, and the terrace end) give rays that pass either side of the one big dark crown on the aerial, about 5 m across and centred here after adding 1 m to x. The palm-frond shadow across the foreground lawn of south-pool-03 fits a big palm at this spot."},{"id":"south-pool-10","kind":"hedge","x":-92.2,"z":202.6,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 1 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-11","kind":"hedge","x":-92.7,"z":201.7,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 2 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-12","kind":"hedge","x":-93.3,"z":200.8,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 3 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-13","kind":"hedge","x":-93.8,"z":199.9,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 4 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-14","kind":"hedge","x":-94.4,"z":199,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 5 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-15","kind":"hedge","x":-94.9,"z":198.1,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 6 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-16","kind":"hedge","x":-95.5,"z":197.2,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 7 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-17","kind":"hedge","x":-96,"z":196.3,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 8 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-18","kind":"hedge","x":-97.3,"z":194,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 1 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-19","kind":"hedge","x":-97.8,"z":193.2,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 2 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-20","kind":"hedge","x":-98.3,"z":192.3,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 3 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-22","kind":"oleander","x":-89.6,"z":173.2,"evidence":"photo:IMG_2188.jpg","note":"Oleander hedge (narrow leaves, one pink flower) filling the foreground of IMG_2188, along the lawn edge of the patio the photo was taken from. Placed 1.5 m in front of the camera, whose position I fixed at about (-90, 171.5) from the pool fittings and then nudged to the patio edge seen on the aerial; good to about 2.5 m."},{"id":"enrique-steps-1","kind":"yucca","x":-29.42,"z":103.24,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump in the planting bed beside the steps; position approximate"},{"id":"enrique-steps-2","kind":"bird_of_paradise","x":-30.02,"z":101.32,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Broad-leaved clump in the same bed; position approximate"},{"id":"enrique-steps-3","kind":"yucca","x":-31.31,"z":100.05,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump at the top of the bed; position approximate"},{"id":"dali-strelitzia-1","kind":"bird_of_paradise","x":-180.66,"z":89.76,"evidence":"photo:IMG_3083.jpg, IMG_3082.jpg, IMG_3084.jpg","note":"Flowering Strelitzia nicolai clump in the lawn strip about 1 m west of the path kerb, beside the camera of IMG_3082-3084 (IMG_3083 close-up). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-2","kind":"bird_of_paradise","x":-183.71,"z":82.68,"evidence":"photo:IMG_3084.jpg","note":"Two-stem Strelitzia nicolai clump about 8 m north-west along the path, 0.5 m into the lawn from the kerb (IMG_3084). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-3","kind":"bird_of_paradise","x":-175.39,"z":102.21,"evidence":"photo:IMG_3082.jpg","note":"The tall Strelitzia nicolai clump about 13 m south along the path, mid-lawn (IMG_3082; distance from its height, ±3 m). Stands on the lawn strip continued south in data/dali_strip_levels.json. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-4","kind":"bird_of_paradise","x":-171.48,"z":108.08,"evidence":"photo:IMG_3082.jpg","note":"Further Strelitzia nicolai clump about 20 m south, near the kerb (IMG_3082; ±4 m). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-jacaranda-1","kind":"feathery_tree","x":-177.93,"z":99.12,"evidence":"photo:IMG_3082.jpg","note":"Gnarled, leaning jacaranda with fern-like leaves at the west edge of the lawn strip by the parked cars, about 9 m south along the path (IMG_3082); its canopy hangs over the path and the bays. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-loquat-1","kind":"tree","x":-179.02,"z":84.49,"evidence":"photo:IMG_3085.jpg, IMG_3084.jpg","note":"Loquat in the front garden east of the path, overhanging the path above the garden wall (IMG_3085, top right of IMG_3084). Trunk hidden behind the wall: position ±2 m. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"cervantes-apron-fan-palms","kind":"fan_palm","x":-188.4,"z":75.6,"evidence":"photo:IMG_3088.jpg, IMG_3087.jpg","note":"Clump of multi-trunked Mediterranean fan palms in the raised white planter on the north side of the Cervantes apron, at the south tip of the lawn strip (IMG_3087, IMG_3088). They stand in the raised lawn bed, whose apron end is the planter (data/dali_strip_levels.json); src/dali-strip-levels.ts lifts them onto its surface. ±1.5 m.","canopyOverhangs":true},{"id":"dali-north-fan-palms","kind":"fan_palm","x":-197.62,"z":59.46,"evidence":"photo:IMG_3089.jpg, IMG_3086.jpg","note":"Fan palm clump in the parking-side planted bed immediately north of the sloped white wing wall and west of the Dalí footpath (IMG_2477, IMG_2267, IMG_3089, IMG_3086).","canopyOverhangs":true},{"id":"dali-cycad-1","kind":"cycad","x":-185.2,"z":73,"evidence":"photo:IMG_3086.jpg","note":"Sago cycad in the front garden east of the footpath just north of the apron (IMG_3086, right). ±1.5 m."},{"id":"miguel-banana-1","kind":"banana","x":-170.47,"z":63.99,"evidence":"photo:IMG_3092.jpg, IMG_3090.jpg","note":"Banana plant with a fruit bunch and purple bud in a garden north of Calle de Miguel, behind the lane's north garden wall (IMG_3092, IMG_3090). Placed from the lane, not the phone compass: in each photo the lane's vanishing point gives the true heading (the compasses read 3-8 degrees low), and the plant stands 14 degrees left of the lane in IMG_3092 and 9.7 degrees left in IMG_3090. Those two angles put it 20 m along the lane from its Dalí end and 3.3 m north of the lane centre, good to about ±1 m across and ±3 m along. The first estimate (-175.3, 65.6) stood on the lane side of the garden wall in game. turn -45 faces the photographed side of the model (glTF +z) towards the lane to the south-west.","canopyOverhangs":true,"turn":-45}]`);function Lh(e,o,t=!1){const s=Math.max(96,Math.round(512/o*.22)),a=document.createElement("canvas");a.width=512,a.height=s;const c=a.getContext("2d");c.fillStyle="#e9e6dc",c.fillRect(0,0,512,s);const i=Math.max(1,Math.round(o/.15));c.strokeStyle="rgba(120,120,110,0.55)",c.lineWidth=2;for(let h=1;h<i;h++)c.beginPath(),c.moveTo(h/i*512,0),c.lineTo(h/i*512,s),c.stroke();if(c.strokeStyle="#1d3f8f",c.lineWidth=s*.06,c.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),c.fillStyle="#1d3f8f",c.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",c.textAlign="center",c.textBaseline="middle",c.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){c.clearRect(0,0,512,s);let h=0;for(const u of e.split(" ")){const v=u.length*34;c.fillStyle="#14181e",c.fillRect(h,15,v,66),c.fillStyle="#faf9ed",c.font="bold 44px Georgia, serif",c.fillText(u,h+v/2,50,v-6),h+=v+12}}if(t||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const h=512/e.length;c.clearRect(0,0,512,s),c.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((u,v)=>{u!==" "&&(c.fillStyle="#181923",c.fillRect(v*h+1,0,h-2,s),c.fillStyle="#fffced",c.fillText(u,(v+.5)*h,s*.54,h-5))})}const l=new La(a);return l.colorSpace=Bc,l.anisotropy=4,l}function kn(e,o=18){return new ci(e.map(([t,n])=>new je(t,n)),o)}const Tc=[-.57,-.834];function Fh(e,o,t){const n=(d,r,m,f,...x)=>{const y=new oo;y.name=d,y.position.set(r,Kc(r,m),m);for(const w of x)w.castShadow=w.receiveShadow=!0,y.add(w);o.add(y),t.push({x:r,z:m,r:f})},s=l2.bollards.find(d=>d.id==="np-bollard-east"),a=kn([[.12,-.015],[.12,.025],[.115,.033],[.1,.033],[.096,.052],[.09,.06],[.09,.288],[.093,.292],[.093,.31],[.088,.315],[0,.315]],24),c=kn([[.08,.312],[.08,.465],[.077,.49],[.066,.512],[.048,.528],[.026,.537],[0,.54]],24);n(s.id,s.at[0]+.191,s.at[1],.12,new B0(a,e.ironGreen),new B0(c,e.ceramicWhite));const l=Vi.find(d=>d.id==="o13"),h=new j0;for(let d=0;d<27;d++){const r=d*2*Math.PI/27,m=Math.sin(r),f=-Math.cos(r);h.seed=d/27,h.obox(.22*m,.22*f,-f,m,.039,.028,d%9===0?-.015:.16,.747)}const u=kn([[0,.17],[.2,.17],[.207,.18],[.207,.758],[.194,.758],[.194,.198],[0,.198]],36),v=kn([[.203,.745],[.231,.745],[.236,.751],[.236,.773],[.229,.78],[.193,.78],[.188,.775],[.188,.746],[.196,.746]],36);n("o13-bin",l.x+Tc[0],l.z+Tc[1],.24,new B0(h.build(),e.timberBench),new B0(u,e.ironBlack),new B0(v,e.steel))}function Nh(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new j0,t=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),s=o.vertex([0,.009,0],[0,1,0],0,0);let a=[];for(const[l,h,u]of e){const v=u*Math.PI/180,d=Array.from({length:t},(r,m)=>{const f=2*Math.PI*m/t,x=Math.cos(f),y=Math.sin(f),w=x*l/1e3,g=y*l/1e3;return o.vertex([w,h/1e3,g],[x*Math.sin(v),Math.cos(v),y*Math.sin(v)],w,g)});for(let r=0;r<t;r++){const m=(r+1)%t;a.length?(o.tri(a[r],d[r],d[m]),o.tri(a[r],d[m],a[m])):o.tri(n,d[r],d[m])}a=d}for(let l=0;l<t;l++)o.tri(s,a[(l+1)%t],a[l]);const c=_0({key:"elena-lawn-cover",surface:`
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
}`}),i=new B0(o.build(),c);return i.name="elena-lawn-cover",i.position.set(-154.68,.098,61.42),i.receiveShadow=!0,i}function Bh(e,o){const t=new oo;t.name="props";const n=[],s=[];for(const g of o.signs){const z=g.h??(g.text.length<=3?.18:.22),k=new vc(g.w,z),M=b1(Lh(g.text,g.w,g.darkTiles),new P0(.8,.8,.76),"sign-"+g.text.replace(/\s/g,"")),p=new B0(k,M);p.position.set(g.x+g.nx*.012,g.y,g.z+g.nz*.012),p.lookAt(g.x+g.nx,g.y,g.z+g.nz),t.add(p)}const a=kn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),c=kn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),i=kn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),l=kn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),h=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],u=kn(h,32),v=u.getIndex().array,d=(h.length-1)*6,r=[],m=[];for(let g=0;g<v.length;g+=d){const z=g+d;r.push(...v.subarray(g,z-6)),m.push(...v.subarray(z-6,z))}u.setIndex(r.concat(m)),u.clearGroups(),u.addGroup(0,r.length,0),u.addGroup(r.length,m.length,1);const f=_0({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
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
    }`}),x=(g,z,k,M,p="none",b=!1,S=0)=>{const A=S?new B0(u,[f,e.soil]):new B0(b?i:M?a:c,b?e.ceramicBlue:e.pot);S&&!M&&A.scale.set(.66,.64,.66),A.position.set(g,z+(S?.012*(M?1:.7):.03),k);const E=new B0(l,S?f:e.pot);E.position.set(g,z,k),E.scale.setScalar(M?1:.7),E.receiveShadow=!0,t.add(E),A.rotation.y=g*3.1,A.castShadow=!0,A.receiveShadow=!0,t.add(A);const D=M?.5:b?.55:.31;n.push({x:g,y:z+D+(S&&M?.47-S*.055:M?.45:.26),z:k,r:S&&M?.46:M?.48:.28,n:M?520:180,flower:p,hall:!!S}),s.push({x:g,z:k,r:M?.38:.25})};for(const g of[-1,1]){const[z,k]=rt(k0,8.25,g);x(z,M0,k,!0,"none",!1,g)}const y=new j0,w=new j0;for(const[g,z]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[k,M]=rt(k0,g,z),p=(b,S,A,E,D,P,_)=>{const[G,j]=rt(k0,g+S,z+A);b.obox(G,j,k0.ax,k0.az,E,D,M0+P,M0+_)};p(y,0,0,.677,.395,0,.255),p(w,0,0,.636,.357,.255,.292);for(const b of[-1,1])p(y,b*.33,0,.04,.42,.255,.314),p(y,0,b*.19,.62,.04,.255,.314);s.push({x:k,z:M,r:.25}),n.push({x:k,y:M0+.57,z:M,r:.28,n:180,flower:"none",hall:!0});for(let b=0;b<3;b++){const[S,A]=rt(k0,g+.24*b,z);n.push({x:S,y:M0+.81+b*.23+(z>0?.12:0),z:A,r:.34+.03*b,n:235,hall:!0})}}for(const g of[new B0(y.build(),e.painted),new B0(w.build(),e.soil)])g.castShadow=g.receiveShadow=!0,g.name="elena-hedge-bed",t.add(g);for(const[g,z,k]of[[1.78,-ge+.35,!0],[1.68,ge-.35,!0],[5.6,-ge+.3,!1]]){const[M,p]=rt(Le,g,z);x(M,Q0,p,k,"none",!k)}for(const g of[-1,1]){const[z,k]=rt(Ge,ko-1.72,g*.86);x(z,Q0,k,!1,"red")}for(const[g,z]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])x(g,0,z,!1,"red");{const g=new j0,[z,k]=rt(Le,5.75,ge-.28),M=Le.ax,p=Le.az;for(let S=-2;S<=2;S++)g.obox(z+Le.cx*S*.082,k+Le.cz*S*.082,M,p,1.5,.074,.42,.46);for(const S of[.55,.67,.79])g.obox(z+Le.cx*.17,k+Le.cz*.17,M,p,1.5,.045,S,S+.105);for(const S of[-.65,.65])g.obox(z+M*S,k+p*S,M,p,.06,.4,0,.42),g.obox(z+M*S+Le.cx*.17,k+p*S+Le.cz*.17,M,p,.05,.05,.42,.9);const b=new B0(g.build().translate(0,Q0,0),e.timberBench);b.castShadow=!0,b.receiveShadow=!0,t.add(b),s.push({x:z+M*.5,z:k+p*.5,r:.35},{x:z-M*.5,z:k-p*.5,r:.35})}return t.add(Nh()),Fh(e,t,s),{group:t,balls:n,obstacles:s}}class wo{constructor(o,t,n=!0){l0(this,"mats",[]);l0(this,"cols",[]);this.geo=o,this.mat=t,this.cast=n}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new Nc(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)t.setMatrixAt(n,this.mats[n]),t.setColorAt(n,this.cols[n]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function e1(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],n=[],s=[];for(const[i,l]of o)t.push(i,l,-Math.abs(i)*.35),n.push(i/e+.5,l),s.push(0,0,1);const a=[];for(let i=1;i<o.length-1;i++)a.push(0,i,i+1);const c=new Vo;return c.setAttribute("position",new Me(t,3)),c.setAttribute("normal",new Me(s,3)),c.setAttribute("uv",new Me(n,2)),c.setIndex(a),c.computeVertexNormals(),c}function lc(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],n=[],s=[];for(const[i,l]of t)n.push(i,l,-Math.abs(i)*o-l*l*.12),s.push(i/e+.5,l);const a=[];for(let i=1;i<t.length-1;i++)a.push(0,i,i+1);const c=new Vo;return c.setAttribute("position",new Me(n,3)),c.setAttribute("uv",new Me(s,2)),c.setIndex(a),c.computeVertexNormals(),c}function hc(e=3){const o=[],t=[],n=[];for(let a=0;a<e;a++){const c=a/e*Math.PI*2,i=o.length/3,l=[[0,0,0]];for(let h=0;h<=6;h++){const u=(h/6-.5)*1.6,v=1-Math.abs(u)*.3,d=c+u*.55;l.push([Math.cos(d)*v,Math.sin(d)*v,.25+Math.abs(u)*.1])}for(const h of l)o.push(h[0],h[2],h[1]),t.push(.5+h[0]*.5,.5+h[1]*.5);for(let h=1;h<l.length-1;h++)n.push(i,i+h,i+h+1)}const s=new Vo;return s.setAttribute("position",new Me(o,3)),s.setAttribute("uv",new Me(t,2)),s.setIndex(n),s.computeVertexNormals(),s}function Vh(e=22,o=.75){const t=[],n=[],s=[],c=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(c,c+1,c+2,c,c+2,c+3);for(let l=0;l<e;l++){const h=(l/(e-1)-.5)*Math.PI*1.25,u=Math.sin(h),v=Math.cos(h),d=o*(.94+.06*Math.cos(8.4*l)),r=t.length/3,m=x=>-x*x*(.14+.04*Math.sin(4*l))*(.6+Math.abs(h)),f=4;for(let x=0;x<=f;x++){const y=x/f,w=y*d,g=[.003,.021,.018,.014,.004][x],z=u*w,k=.55+v*w,M=m(y)+Math.abs(u)*.05*y;t.push(z-v*g,k+u*g,M,z,k,M+g*.52,z+v*g,k-u*g,M-g*.15),n.push(0,y,.5,y,1,y)}for(let x=0;x<f;x++)for(let y=0;y<2;y++){const w=r+x*3+y;s.push(w,w+1,w+4,w,w+4,w+3)}}const i=new Vo;return i.setAttribute("position",new Me(t,3)),i.setAttribute("uv",new Me(n,2)),i.setIndex(s),i.computeVertexNormals(),i}function Uh(e=2.6,o=34){const t=[],n=[],s=[],a=h=>new at(0,e*(.42*Math.sin(h*Math.PI*.62)-.3*h*h),-h*e),c=h=>a(Math.min(1,h+.01)).sub(a(Math.max(0,h-.01))).normalize();{const u=t.length/3;for(let v=0;v<=14;v++){const d=v/14,r=a(d),m=.035*(1-d*.8);t.push(r.x-m,r.y+.01,r.z,r.x+m,r.y+.01,r.z),n.push(.45,d,.55,d)}for(let v=0;v<14;v++){const d=u+v*2;s.push(d,d+1,d+3,d,d+3,d+2)}}const i=new at(0,1,0);for(let h=0;h<o;h++){const u=.1+h/o*.88,v=a(u),d=c(u);for(const r of[-1,1]){const m=(.7*Math.sin(Math.min(1,u*1.05+.08)*Math.PI)+.14)*(.9+.2*((h*7+(r>0?3:0))%5)/5),f=new at(r*.78,.3-u*.35,0).addScaledVector(d,.5).normalize(),x=t.length/3,y=3;for(let w=0;w<=y;w++){const g=w/y,z=v.clone().addScaledVector(f,m*g).addScaledVector(i,-.22*m*g*g),k=.042*(1-g*.75);t.push(z.x-d.x*k,z.y-d.y*k,z.z-d.z*k,z.x+d.x*k,z.y+d.y*k+.004,z.z+d.z*k),n.push(0,g,1,g)}for(let w=0;w<y;w++){const g=x+w*2;s.push(g,g+1,g+3,g,g+3,g+2)}}}const l=new Vo;return l.setAttribute("position",new Me(t,3)),l.setAttribute("uv",new Me(n,2)),l.setIndex(s),l.computeVertexNormals(),l}function Hh(){const e=[],o=[],t=[],n=c=>new at(.03*Math.sin(c*5),.1*c-.3*c*c,-.5*c),s=new at(0,1,0);for(let c=0;c<6;c++){const i=c===5?.12:c%2?1:-1,l=n(.12+c*.176),h=new at(i*.85,.12,c===5?-1:-.55).normalize(),u=.3-.012*c,v=new at().crossVectors(h,s).normalize();for(let d=0;d<6;d++){const r=(d+1)/6,m=l.clone().addScaledVector(h,u*r).addScaledVector(s,-.17*r*r),f=.098*(1-.45*Math.abs(r-.45));for(const x of[-1,1]){const y=v.clone().multiplyScalar(x).addScaledVector(h,.35).addScaledVector(s,-.22).normalize(),w=h.clone().multiplyScalar(f*.24),g=e.length/3,z=m.clone().addScaledVector(y,f*.5),k=m.clone().addScaledVector(y,f);for(const M of[m,z.clone().add(w),k,z.clone().sub(w)])e.push(M.x,M.y,M.z);o.push(.5,0,1,.5,.5,1,0,.5),t.push(g,g+1,g+2,g,g+2,g+3)}}}const a=new Vo;return a.setAttribute("position",new Me(e,3)),a.setAttribute("uv",new Me(o,2)),a.setIndex(t),a.computeVertexNormals(),a}const is=new Ye,Hs=new On,Os=new ri,Ga=new at,ls=new at;function D0(e,o,t,n,s,a,c,i,l){Os.set(s,a,c,"YXZ"),Hs.setFromEuler(Os),Ga.set(o,t,n),ls.set(i,i,i),is.compose(Ga,Hs,ls),e.add(is,l)}function H0(e,o=0){return o===1?new P0(I(e,.04,.075),I(e,.12,.2),I(e,.03,.055)):o===2?new P0(I(e,.09,.15),I(e,.18,.27),I(e,.045,.08)):new P0(I(e,.05,.11),I(e,.15,.27),I(e,.03,.065))}function ln(e){return new P0(I(e,.55,.78),I(e,.015,.05),I(e,.2,.36))}function Oh(e,o,t,n,s=[]){const a=new oo;a.name="foliage";const c=g0(20261212),i=new wo(e1(),e.leaves),l=new wo(e1(.55),e.leaves),h=new wo(e1(.7),e.leaves),u=new wo(hc(3),e.bracts),v=new wo(hc(5),e.bracts,!1),d=new wo(Vh(),e.fronds),r=new wo(Uh(),e.fronds),m=new wo(lc(.16),e.fronds),f=new wo(Hh(),e.leaves),x=new wo(lc(.05,.2),e.leaves,!1),y=[],w=[],g=new wo(hc(3),e.bracts,!1),z=new wo(e1(.5),e.bark,!1),k=new wo(lc(.035,.15),e.leaves,!0),M=g0(4242),p=new j0,b=[],S=[],A=[],E=[],D=[],P=[],_=Math.max(.3,t),G=(L,F,Y,J,$,ot,tt,it,Mt=b)=>{const lt=Math.hypot(J-L,$-F,ot-Y),St=new Go(it,tt,lt,7,1,!0);St.translate(0,lt/2,0);const Ht=new at(J-L,$-F,ot-Y).normalize();St.applyQuaternion(new On().setFromUnitVectors(new at(0,1,0),Ht)),St.translate(L,F,Y),Mt.push(St)},j=(L,F)=>.055*Math.sin(18*L.x+13*L.y+22*L.z+F),R=(L,F,Y,J,$)=>{const ot=new Ho(J,J>.3?2:1),tt=ot.getAttribute("position");for(let it=0;it<tt.count;it++){const Mt=new at().fromBufferAttribute(tt,it),lt=1+j(Mt,L);tt.setXYZ(it,Mt.x*lt,Mt.y*lt*$,Mt.z*lt)}ot.translate(L,F,Y),y.push(ot)},T=(L,F,Y,J,$,ot,tt=i,it=.09,Mt,lt=c)=>{R(L,F,Y,J*.94,.85);const St=Math.round($*_);for(let Ht=0;Ht<St;Ht++){const Rt=lt()*2-1,vt=lt()*Math.PI*2,ft=J*(.79+.14*Math.cbrt(lt())),kt=Math.sqrt(1-Rt*Rt)*Math.cos(vt),Tt=Math.sqrt(1-Rt*Rt)*Math.sin(vt),At=L+kt*ft,Pt=F+Rt*ft*.85,Dt=Y+Tt*ft;if(!(Pt<.02))if(Mt&&lt()<Mt.frac)D0(Mt.sc,At,Pt,Dt,lt()*6,lt()*6,lt()*6,Mt.size*I(lt,.7,1.3),Mt.col());else{const Bt=Math.atan2(kt,Tt);D0(tt,At,Pt,Dt,Math.acos(Math.max(-1,Math.min(1,Rt)))+I(lt,-.5,.5),Bt+I(lt,-.6,.6),I(lt,-.6,.6),it*I(lt,.75,1.25),H0(lt,ot))}}};for(const L of s){const F=L.hall?Yo([i.mats,i.cols,y]):void 0;T(L.x,L.y,L.z,L.r,Math.round(L.n*1.6),1,i,.092,L.flower==="red"?{col:()=>new P0(.72,I(c,.01,.05),.03),frac:.14,sc:v,size:.032}:void 0),F==null||F()}const q=g0(2520),C=(L,F,Y,J,$,ot,tt,it)=>{const Mt=M0+(J+Y)/2,[lt,St]=rt(k0,L,F),Ht=M0+Y+.04;G(lt,M0+(L===8.25?.43:.28),St,lt,Ht,St,.029,.019);for(const At of[-1,1]){const[Pt,Dt]=rt(k0,L+$*At*.45,F+ot*At*.4);G(lt,Ht,St,Pt,Mt,Dt,.017,.007)}const Rt=new Ho(1,4),vt=Rt.getAttribute("position"),ft=At=>Math.sign(At)*Math.pow(Math.abs(At),L===8.25?.72:.51);for(let At=0;At<vt.count;At++){const Pt=vt.getX(At),Dt=vt.getY(At),Bt=vt.getZ(At),u0=Math.sin(Pt*7+Dt*6+Bt*5+L*F),Xt=L===8.25?1+.095*u0+.075*Math.cos(10*Bt-5*Pt+F)+.08*Dt:1+.047*u0,[c0,Vt]=rt(k0,L+ft(Pt)*$*Xt,F+tt*Dt+ft(Bt)*ot*Xt*(.94+.1*Dt));vt.setXYZ(At,c0,Mt+(ft(Dt)*Xt+tt*Bt*2)*(J-Y)/2,Vt)}Rt.computeVertexNormals(),y.push(Rt);const kt=new at,Tt=new at;for(let At=0;At<it*_;At++){const Pt=Math.floor(q()*vt.count/3)*3;kt.fromBufferAttribute(vt,Pt).lerp(Tt.fromBufferAttribute(vt,Pt+1),q()),kt.lerp(Tt.fromBufferAttribute(vt,Pt+2),q()**2);const Dt=Math.atan2(kt.x-lt,kt.z-St)+I(q,-.85,.85),Bt=Math.PI/2-(kt.y-Mt)*1.8+I(q,-.7,.7),u0=ee.smoothstep((kt.y-Mt)/(J-Y),.11,.46),Xt=H0(q,1).multiplyScalar(I(q,.55,1.22)+(kt.y-Mt)*.45);L===8.25&&Xt.multiplyScalar(.57+.23*u0),Xt.multiply(new P0(.71+1.85*u0,.77+1.21*u0,.78+.24*u0)),D0(i,kt.x,kt.y,kt.z,Bt,Dt,q()*6.28,I(q,.055,At%9===0?.19:.12),Xt)}};C(8.25,-1,.49,1.36,.41,.42,-.065,1450),C(8.25,1,.47,1.16,.42,.47,.087,1450),C(9.55,-.91,.34,1.22,.72,.31,-.02,1300),C(10.08,.92,.35,1.37,.73,.37,.02,1550),C(11.15,-.93,.35,1.36,.73,.3,.015,1300),C(11.55,.94,.35,1.48,.68,.36,-.03,1500);const W=g0(2202),[B,H]=rt(k0,9.66,-.94),N=M0+1.99,[V,U]=rt(k0,9.636,-.93);G(V,M0+.28,U,B,N,H,.055,.034);const Q=new vc(1,1,1,9),ct=Q.getAttribute("position");for(let L=0;L<ct.count;L++){const F=Math.floor(L/2)/9;ct.setXYZ(L,ct.getX(L)*.043*(1-F**3),.26*F-1.06*F*F,.45*(1-(1-F)**2))}Q.computeVertexNormals();const wt=new wo(Q,e.fronds),pt=g0(2519);for(let L=0;L<86;L++){const F=L%5===0,Y=F?I(pt,-1.65,-1.16):I(pt,-.41,.18),J=L*2.4,$=I(pt,-.42,.42),ot=F?I(pt,.39,.69):I(pt,.7,1.14),it=-(k0.cx*Math.sin(J)+k0.cz*Math.cos(J))*(.45*Math.cos(Y)-.8*Math.sin(Y)),Mt=(Te.hw-.97)/Math.max(.01,it);D0(wt,B,N,H,Y,J,$,Math.min(ot,Mt),H0(pt,2).multiplyScalar(I(pt,.32,1.02)))}for(let L=0;L<290;L++)W();for(const L of[-1,1]){const[F,Y]=rt(k0,L<0?11.15:11.55,L*.94),J=M0+2.44;G(F,M0+.25,Y,F,J,Y,.046,.025);for(let $=0;$<8;$++){const ot=$===0,tt=I(W,10,12.8),it=L*I(W,.23,1),Mt=I(W,3.24,3.61),[lt,St]=ot?rt(k0,L<0?10.48:11.06,L<0?-.17:.09):rt(k0,tt,it),Ht=ot?L<0?3.5:3.38:Mt;G(F,J,Y,lt,Ht,St,.021,.006),T(lt,Ht,St,I(W,.24,.43),240,2,i,.12,{col:()=>ln(W),frac:.027,sc:u,size:.054},W)}}const qt=g0(2521);for(const L of[-1,1]){const[F,Y]=rt(k0,L<0?11.15:11.55,L*.94),[J,$]=rt(k0,L<0?10.35:10.83,L*.17),ot=M0+2.75;G(F,M0+2.44,Y,J,ot,$,.018,.009);for(let tt=0;tt<7;tt++){const it=.22+.13*tt,Mt=[F+(J-F)*it,ot-.31*(1-it),Y+($-Y)*it],lt=L<0?10.5:11,[St,Ht]=rt(k0,lt+I(qt,-.32,.32),L*(.64-.79*it+I(qt,-.14,.14))),Rt=I(qt,2.82,3.13);G(...Mt,St,Rt,Ht,.008,.002);for(let vt=0;vt<56*_;vt++){const ft=I(qt,.18,1);D0(i,Mt[0]+ft*(St-Mt[0]),Mt[1]+ft*(Rt-Mt[1]),Mt[2]+ft*(Ht-Mt[2]),I(qt,.3,2.95),vt*2.4,qt()*6.28,I(qt,.068,.145),H0(qt,2).multiplyScalar(I(qt,.7,1.65)))}}}for(const L of[-1,1]){const F=$e.a0+(L<0?1.7:1.1),[Y,J]=rt(k0,F,L*($e.path+.14)),$=M0+.49;G(Y,M0,J,Y,$,J,.032,.019);for(let ot=0;ot<5;ot++){const[tt,it]=rt(k0,F+I(W,-.35,.35),L*I(W,.5,1.02)),Mt=$+I(W,.08,L<0?.86:.49);G(Y,$,J,tt,Mt,it,.014,.005),T(tt,Mt,it,I(W,.18,.32),118,2,i,.115,void 0,W)}}const Nt=g0(3164),{from:$t,to:i0}=eo.lane,xt=J0(i0,[i0[0]-$t[0],i0[1]-$t[1]]),n0=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],d0=[];for(const[L,[F,Y,J,$]]of n0.entries()){const[ot,tt]=rt(xt,-F,Y),it=J+I(Nt,-.04,.04);G(ot,0,tt,ot,it,tt,.078,.055);const Mt=L===1||L===3;if(Mt){d0.push(new at(ot,it,tt));const lt=new A2(.055,7,-Math.PI/2);b.push(lt.rotateX(-Math.PI/2).translate(ot,it,tt))}for(let lt=0;lt<19;lt++){const St=(lt<6?.15:.66)+Nt()*.61,Ht=$*I(Nt,.64,1.04),Rt=H0(Nt,2);Mt&&Rt.multiplyScalar(lt<6?.71:.52),D0(d,ot,it,tt,-St,2.4*lt+L,.19*Math.sin(3*L+lt),Ht,Rt)}}const Et=g0(28002967);for(const{x:L,y:F,z:Y}of d0){const J=Et()*Math.PI*2;for(let $=0;$<24;$++){const ot=$/23,tt=1.07+1.43*ot+I(Et,-.18,.18),it=J+2.4*$+I(Et,-.24,.24),Mt=I(Et,-.5,.5),lt=I(Et,.33,.435),St=H0(Et,2).multiplyScalar(I(Et,.37,.65));St.r*=1+.37*ot,D0(d,L,F,Y,-tt,it,Mt,lt,St)}}for(const L of[-1,1])for(const F of[1.3,2.2,4.7,5.6,6.5,7.4]){const[Y,J]=rt(Ve,F,L*.97);for(const $ of[-.23,0,.23])for(let ot=0;ot<32;ot++)D0(m,Y+$*Ve.ax,.313,J+$*Ve.az,-I(Nt,.18,1.35),2.4*ot,0,I(Nt,.25,.49),H0(Nt,2).multiplyScalar(ot%4?1:2.4))}const yt=ar.trees[0],[f0,Zt]=yt.point,Ct=Yo([i.mats,i.cols,y]);T(f0,1.65,Zt,.65,820,1,i,.08),Ct(),D.push({x:f0,z:Zt,r:.14});const Qt=(L=!1)=>Yo([...[i,l,h,u,v,d,r,m,x,g,z,k].flatMap(F=>[F.mats,F.cols]),...L?[]:[D,P],y,w,b,A,E,p.idx]),Ft=J0(Re.origin,Re.along),O=o.beds;let X=!1,K=!1;for(let L=0;L<O.length;L++){const F=O[L];if(F.width<.3)continue;const[Y,J]=S0(Be,F.x,F.z),$=Y>.7&&Y<2.2&&J<0&&J>-1.55,[ot,tt]=S0(k0,F.x,F.z),it=F.lane==="elena-north"&&Math.abs(ot+2.86)<.12&&Math.abs(tt)<2.42,[Mt,lt]=S0(Ft,F.x,F.z),St=F.lane==="cervantes"&&Math.abs(Mt-.72)<.1&&Math.abs(lt+.6)<.1,Ht=F.lane==="cervantes"&&Math.abs(Mt+1.08)<.1&&Math.abs(lt+.6)<.1,Rt=Math.abs(J+1.643)<.04,vt=F.lane==="cervantes"&&Math.abs(Y-1.44)<.04&&(Rt||Math.abs(J+2.243)<.04),[ft,kt]=S0($0,F.x,F.z),Tt=F.lane==="cervantes"&&ft>-6.71&&ft<-4.59&&Math.abs(kt-1.397)<.01;Tt&&(X=!0);const At=F.lane==="cervantes"&&ft>-7.31&&ft<-3.98&&Math.abs(kt+1.403)<.01;At&&(K=!0);const Pt=Tt||At?Yo([y,i.mats,i.cols,h.mats,h.cols,v.mats,v.cols,m.mats,m.cols]):vt?Yo([y,i.mats,i.cols,v.mats,v.cols]):St||Ht?Yo([y,w,i.mats,i.cols,v.mats,v.cols]):it?Qt(!0):F.lane==="cervantes"&&($||gc(F.x,F.z))?Qt():void 0,Bt=F.lane==="cervantes"&&Math.abs(lt+.6)<.1&&Mt>-1.8&&Mt<-1.4?Yo([y,w,i.mats,i.cols,v.mats,v.cols]):void 0,u0=O[L-1];u0&&u0.lane===F.lane&&Math.hypot(u0.x-F.x,u0.z-F.z)<.9;const Xt=Math.floor(F.s/6.5)+(F.nx>0?100:0),c0=g0(Xt*7919+F.lane.length*31)(),Vt=F.width;{const Ot=Math.min(.42,Vt*.55),r0=[new P0(.85,.8,.72),new P0(.75,.22,.42),new P0(.45,.3,.75),new P0(.9,.55,.08)][Math.floor(g0(Xt*31+7)()*4)];Vt>.8&&L%3===1&&T(F.x,.45,F.z,Math.min(.5,Vt*.4),180,0,i,.08),T(F.x,.18,F.z,Ot,150,0,i,.07,{col:()=>r0.clone().multiplyScalar(I(c,.8,1.1)),frac:.16,sc:v,size:.026})}{const Ot=F.lane==="garden"?M0:0,r0=-F.nz,z0=F.nx;if(L%2===0&&Vt>.35){const F0=new za(1,12,6,0,Math.PI*2,0,Math.PI/2);F0.scale(Math.min(.6,Vt*.6),.2+.06*M(),.45),F0.rotateY(Math.atan2(F.nx,F.nz)),F0.translate(F.x,Ot+.08,F.z),w.push(F0);const T0=g0(L*977+Xt)();if(T0<.5){const Y0=Math.min(.62,Vt*.5)*I(M,.85,1.15);if(T(F.x,Ot+.14+Y0*.75,F.z,Y0,560,0,i,.095,M()<.35?{col:()=>new P0(.9,.86,.8),frac:.06,sc:v,size:.02}:void 0,M),F.lane==="elena-north"&&F.nx<0&&Math.abs(F.s-29.25)<.1){const R0=g0(2461),X0=new at(0,1,0);for(let te=0;te<Math.round(560*Math.sqrt(_));te++){const K0=I(R0,-.63,1),se=R0()*Math.PI*2,le=Math.sqrt(1-K0*K0),ve=new at(le*Math.cos(se),K0,le*Math.sin(se)),he=ve.clone().multiplyScalar(.94*Y0);he.multiplyScalar(.94+j(he,F.x));const be=new at(F.x+he.x,Ot+.14+Y0*.75+.85*he.y,F.z+he.z);for(let no=0;no<4;no++){const Io=se+2.4*no,cn=ve.clone().add(new at(.71*Math.cos(Io),I(R0,-.28,.68),.71*Math.sin(Io))).normalize();Hs.setFromUnitVectors(X0,cn).multiply(new On().setFromAxisAngle(X0,R0()*Math.PI)),ls.setScalar(I(R0,.082,.132)),l.add(is.compose(be,Hs,ls),H0(R0,1).multiplyScalar(I(R0,.72,1.62)))}}}}else if(T0<.72){const Y0=T0>.56,R0=Math.round(120*_);for(let X0=0;X0<R0;X0++){const te=M()*Math.PI*2,K0=Math.sqrt(M())*Math.min(.32,Vt*.4),se=F.x+Math.cos(te)*K0,le=F.z+Math.sin(te)*K0,ve=I(M,.5,.9)*(1-K0*.8),he=new P0(I(M,.12,.2),I(M,.2,.28),I(M,.12,.18));D0(k,se,Ot+.1,le,I(M,-.35,.35)+(K0>.2?.2:0),M()*6.3,I(M,-.3,.3),ve,he),Y0&&M()<.45&&D0(v,se+I(M,-.03,.03),Ot+.1+ve*.95,le+I(M,-.03,.03),M()*6,M()*6,M()*6,.022,new P0(I(M,.32,.42),I(M,.2,.26),I(M,.62,.78)))}}else{for(let R0=0;R0<16;R0++){const X0=R0/16*Math.PI*2+M()*.3,te=R0<5?I(M,.15,.4):I(M,.6,1.15),K0=new P0(I(M,.17,.22),I(M,.26,.32),I(M,.22,.27));D0(m,F.x,Ot+.16,F.z,-te,X0,0,I(M,.75,1),K0)}D.push({x:F.x,z:F.z,r:.3})}}const E0=Math.round(I(M,2,6)*_);for(let F0=0;F0<E0;F0++){const T0=Vt/2+.16+Math.pow(M(),2)*.4,Y0=I(M,-.35,.35),R0=F.x-F.nx*T0+r0*Y0,X0=F.z-F.nz*T0+z0*Y0;M()<.7?D0(g,R0,Ot+.004,X0,-Math.PI/2+I(M,-.2,.2),M()*6.3,0,I(M,.025,.04),ln(M)):D0(z,R0,Ot+.006,X0,-Math.PI/2+I(M,-.25,.25),M()*6.3,0,I(M,.05,.08),new P0(I(M,.45,.6),I(M,.3,.4),I(M,.12,.18)))}}if(c0<.2){const Ot=.75+.35*g0(Xt*13)(),r0=new tn(.62,Ot,Math.min(Vt,.95)*.9);r0.lookAt(new at(F.nx,0,F.nz)),r0.translate(F.x,Ot/2,F.z),y.push(r0);const z0=340;for(let E0=0;E0<z0*_;E0++){const F0=c(),T0=I(c,-.3,.3),Y0=Math.min(Vt,.95)*.45,R0=F0<.35?I(c,-Y0,Y0):(F0<.7?-1:1)*(Y0-.002),X0=F.x-F.nz*T0+F.nx*R0,te=F.z+F.nx*T0+F.nz*R0,K0=F0<.35?Ot-.002:I(c,.05,Ot);D0(l,X0,K0,te,I(c,-1.5,1.5),c()*6.3,I(c,-1,1),.065*I(c,.8,1.2),H0(c,1))}}else if(c0<.62){if(L%2===0){const Ot=Math.min(.55,Vt*.55),r0=c0<.52;T(F.x,Ot*.95,F.z,Ot,160,0,i,.07,r0?{col:()=>new P0(I(c,.3,.4),I(c,.45,.55),I(c,.75,.9)),frac:.22,sc:v,size:.018}:{col:()=>new P0(.75,I(c,.02,.06),.04),frac:.08,sc:v,size:.025})}}else if(c0<.8){if(L%2===0){const Ot=Math.round(16*_);for(let r0=0;r0<Ot;r0++){const z0=c()*Math.PI*2,E0=I(c,.3,1.1);D0(h,F.x+I(c,-.2,.2),I(c,.05,.3),F.z+I(c,-.2,.2),-E0,z0,0,I(c,.22,.38),H0(c,0))}}}else if(c0<.88&&L%6===0&&Vt>.6){for(let Ot=0;Ot<3;Ot++){const r0=Ot/3*Math.PI*2+c(),z0=I(c,.38,.5);T(F.x+Math.cos(r0)*.22,z0*.95+I(c,0,.25),F.z+Math.sin(r0)*.22,z0,200,0,i,.075,{col:()=>new P0(.9,.86,.78),frac:.05,sc:v,size:.02})}D.push({x:F.x,z:F.z,r:.35})}else T(F.x,.18,F.z,.3,90,0,i,.07);if(Bt){Bt();const Ot=g0(25392463),r0=g0(24632539),z0=(K0,se,le)=>{const[ve,he]=rt(Ft,K0,se);return new at(ve,le,he)},E0=new tn(2,2,2,12,9,6).toNonIndexed(),F0=E0.getAttribute("position"),T0=new at,Y0=new at;for(let K0=0;K0<F0.count;K0++){T0.fromBufferAttribute(F0,K0),Y0.copy(T0).clampScalar(-.73,.73),T0.sub(Y0).setLength(.27).add(Y0);const{x:se,y:le,z:ve}=T0,be=.356+(1.125-.071*se+.029*Math.sin(6*se+2*ve)+.015*Math.sin(13*se-4*ve)-.356)*(.5+.5*le),no=ee.smoothstep(be,.51,.67),Io=-.872+.153*ve+no*(.061*ve-.055+.013*Math.sin(8*se+5*le)),cn=z0(-2.074+.49*se+.008*Math.sin(5*le+3*ve),Io,be);F0.setXYZ(K0,cn.x,cn.y,cn.z)}E0.computeVertexNormals(),y.push(E0);const R0=new rn,X0=new at,te=new at;for(let K0=0;K0<F0.count;K0+=3){R0.setFromAttributeAndIndices(F0,K0,K0+1,K0+2).getNormal(X0);const le=-(X0.x*Ft.cx+X0.z*Ft.cz)<-.65?530:2450,ve=Math.floor(R0.getArea()*le*Math.sqrt(_)+Ot());for(let he=0;he<ve;he++){if(te.lerpVectors(R0.a,R0.b,Ot()).lerp(R0.c,1-Math.sqrt(Ot())),te.y<.54)continue;const be=H0(Ot,1).multiplyScalar(I(Ot,.78,1.52)+.43*X0.y);be.r*=1.45,be.b*=.78;const no=I(Ot,.038,.067)*ee.smoothstep(te.y,.53,.613);D0(l,te.x,te.y,te.z,I(Ot,.25,2.7),Ot()*6.28,Ot()*6.28,no,be)}}for(const K0 of[-1.76,-1.974,-2.21,-2.406]){const se=z0(K0,-.473,.369),le=z0(K0-.03,-.527,.908);G(se.x,se.y,se.z,le.x,le.y,le.z,.014,.008);for(let ve=0;ve<5;ve++){const he=z0(K0+I(r0,-.114,.106),I(r0,-.639,-.412),I(r0,1.102,1.316));G(le.x,le.y,le.z,he.x,he.y,he.z,.006,.002);for(let be=0;be<40*_;be++)te.lerpVectors(le,he,Math.sqrt(r0())),D0(i,te.x,te.y,te.z,I(r0,.18,2.4),be*2.4,r0()*6.28,I(r0,.045,.083),H0(r0,2).multiplyScalar(I(r0,.73,1.37)));if(ve%2===0)for(let be=0;be<5;be++)te.lerpVectors(le,he,I(r0,.91,1)),D0(v,te.x,te.y,te.z,r0()*3,be*2.4,r0()*6.28,I(r0,.016,.026),new P0(.39,.51,.92))}}}if(Pt==null||Pt(),vt){const Ot=g0(Rt?22652539:25392265),r0=new Ho(1,3),z0=r0.getAttribute("position"),E0=se=>Math.sign(se)*Math.pow(Math.abs(se),.69);for(let se=0;se<z0.count;se++){const le=E0(z0.getX(se)),ve=E0(z0.getY(se)),he=E0(z0.getZ(se)),be=.013*Math.sin(10*he+4*le)+.009*Math.cos(9*le-3*he),no=(Rt?.248-.094*he:.435-.047*he)+be,Io=Rt?-.122+he*.198:he*.368,cn=Rt?-.012:.096,[Ji,Qi]=rt(Be,Y+le*((Rt?.327:.389)+be),J+Io);z0.setXYZ(se,Ji,cn+(.5+.5*ve)*(no-cn),Qi)}r0.computeVertexNormals(),y.push(r0);const F0=new rn,T0=new at,Y0=new at,R0=new at,X0=new at,te=new at,K0=new Ye;for(let se=0;se<z0.count;se+=3){F0.setFromAttributeAndIndices(z0,se,se+1,se+2).getNormal(T0);const le=-T0.x*Be.ax-T0.z*Be.az,ve=Math.floor(2350*Math.sqrt(_)*F0.getArea()*Math.max(.12,le,.88*T0.y)+Ot());for(let he=0;he<ve;he++){if(Y0.lerpVectors(F0.a,F0.b,Ot()).lerp(F0.c,1-Math.sqrt(Ot())),Y0.y<(Rt?.124:.185))continue;R0.set(0,1,0),Math.abs(T0.y)>.94&&R0.set(1,0,0),R0.cross(T0).normalize().applyAxisAngle(T0,Ot()*6.28).addScaledVector(T0,I(Ot,.31,1.03)).normalize(),X0.crossVectors(R0,T0).normalize().applyAxisAngle(R0,I(Ot,-.68,.68)),K0.makeBasis(X0,R0,te.crossVectors(X0,R0));const be=H0(Ot,2).multiplyScalar(I(Ot,1.05,1.93)+.55*Math.max(0,T0.y));be.r*=1.38,be.b*=.71;const[,no]=S0(Be,Y0.x,Y0.z),Io=Math.min(I(Ot,.048,.076),.82*(-1.53-no));l.add(K0.scale(te.set(1.18*Io,Io,Io)).setPosition(Y0),be)}}}}if(X){const L=g0(24632539),F=new tn(2,2,2,22,8,6).toNonIndexed(),Y=F.getAttribute("position"),J=new at,$=new at;for(let lt=0;lt<Y.count;lt++){J.fromBufferAttribute(Y,lt),$.copy(J).clampScalar(-.73,.73),J.sub($).setLength(.27).add($);const{x:St,y:Ht,z:Rt}=J,ft=.36+(1.22-.032*St+.047*Math.sin(6*St+1.8*Rt)+.026*Math.sin(14*St-3*Rt)-.36)*(.5+.5*Ht),kt=ee.smoothstep(ft,.515,.695),Tt=1.172+.202*Rt+kt*(.043*Rt-.036+.018*Math.sin(9*St+4*Ht)),[At,Pt]=rt($0,-5.55+1.285*St,Tt);Y.setXYZ(lt,At,ft,Pt)}F.computeVertexNormals(),y.push(F);const ot=new rn,tt=new at;for(let lt=0;lt<Y.count;lt+=3){ot.setFromAttributeAndIndices(Y,lt,lt+1,lt+2).getNormal(tt);const Ht=-tt.x*$0.cx-tt.z*$0.cz<-.6?320:1900,Rt=Math.floor(Ht*ot.getArea()*Math.sqrt(_)+L());for(let vt=0;vt<Rt;vt++){if(J.lerpVectors(ot.a,ot.b,L()).lerp(ot.c,1-Math.sqrt(L())),J.y<.528)continue;const ft=H0(L,2).multiplyScalar(I(L,.63,1.31)+.26*tt.y);ft.b*=.76;const kt=I(L,.042,.074)*ee.smoothstep(J.y,.52,.61);D0(l,J.x,J.y,J.z,I(L,.24,2.58),L()*6.28,L()*6.28,kt,ft)}}const it=g0(28002463),Mt=g0(24552463);for(const lt of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[St,Ht]=rt($0,lt,1.56),[Rt,vt]=rt($0,lt+.026,1.48);G(St,.364,Ht,Rt,1.018,vt,.016,.009);for(let ft=0;ft<5;ft++){const[kt,Tt]=rt($0,lt+I(it,-.145,.114),I(it,1.34,1.56)),At=I(it,1.23,1.446);G(Rt,1.018,vt,kt,At,Tt,.006,.002);for(let Pt=0;Pt<Math.round(31*_);Pt++){const Dt=Math.sqrt(Mt());D0(i,Rt+Dt*(kt-Rt),1.018+Dt*(At-1.018),vt+Dt*(Tt-vt),I(Mt,.2,2.41),Pt*2.4,Mt()*6,I(Mt,.041,.079),H0(Mt,2))}if(ft===1||ft===4)for(let Pt=0;Pt<4;Pt++)D0(v,kt,At,Tt,it()*6,Pt*2.4,it()*6,I(it,.014,.024),new P0(.37,.49,.85))}}}if(K){const L=g0(24642265),F=g0(25392464),Y=new tn(2,2,2,30,7,6).toNonIndexed(),J=Y.getAttribute("position"),$=new at,ot=new at,tt=ft=>.438+.43*Math.exp(-(((ft+6.07)/.684)**2))+.391*Math.exp(-(((ft+4.61)/.505)**2))+.078*Math.sin(5*ft-1.58);for(let ft=0;ft<J.count;ft++){$.fromBufferAttribute(J,ft),ot.copy($).clampScalar(-.62,.62),$.sub(ot).setLength(.38).add(ot);const{x:kt,y:Tt,z:At}=$,Pt=-5.635+1.96*kt,Dt=tt(Pt)+.041*Math.sin(8*Pt+3*At)+.019*Math.cos(13*Pt-7*At),Bt=-.013+(.5+.5*Tt)*(Dt+.013),u0=-1.363+.294*At+.048*Math.sin(4*Pt+Tt)+.023*Math.sin(10*Pt+4*Tt)-.04*Tt*Tt,[Xt,c0]=rt($0,Pt,u0);J.setXYZ(ft,Xt,Bt,c0)}Y.computeVertexNormals(),y.push(Y);const it=new rn,Mt=new at,lt=new at,St=new at,Ht=new at,Rt=new Ye;for(let ft=0;ft<J.count;ft+=3){it.setFromAttributeAndIndices(J,ft,ft+1,ft+2).getNormal(Mt);const kt=Mt.x*$0.cx+Mt.z*$0.cz,Tt=1730*Math.max(.125,kt,.86*Mt.y),At=Math.floor(it.getArea()*Tt*Math.sqrt(_)+F());for(let Pt=0;Pt<At;Pt++){if($.lerpVectors(it.a,it.b,F()).lerp(it.c,1-Math.sqrt(F())),$.y<.128)continue;lt.set(0,1,0),Math.abs(Mt.y)>.94&&lt.set(1,0,0),lt.cross(Mt).normalize().applyAxisAngle(Mt,F()*6.28).addScaledVector(Mt,I(F,.29,1.19)).normalize(),St.crossVectors(lt,Mt).normalize().applyAxisAngle(lt,I(F,-.68,.68)),Rt.makeBasis(St,lt,Ht.crossVectors(St,lt));const Dt=I(F,.056,.092),Bt=H0(F,2).multiplyScalar(I(F,.85,1.57)+.43*Mt.y);Bt.b*=.81,l.add(Rt.scale(Ht.set(1.18*Dt,Dt,Dt)).setPosition($),Bt)}}const vt=g0(22652464);for(const ft of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[kt,Tt]=rt($0,ft,-1.402),[At,Pt]=rt($0,ft+.023,-1.264),Dt=.67*tt(ft);G(kt,-.012,Tt,At,Dt,Pt,.014,.008);for(let Bt=0;Bt<5;Bt++){const u0=ft+I(L,-.17,.16),[Xt,c0]=rt($0,u0,I(L,-1.325,-1.018)),Vt=tt(u0)+I(L,.02,.168);G(At,Dt,Pt,Xt,Vt,c0,.006,.002);for(let Ot=0;Ot<Math.round(24*_);Ot++){const r0=Math.sqrt(vt());D0(i,At+r0*(Xt-At),Dt+r0*(Vt-Dt),Pt+r0*(c0-Pt),I(vt,.18,2.24),Ot*2.4,vt()*6,I(vt,.046,.085),H0(vt,2).multiplyScalar(I(vt,.91,1.57)))}if(Bt===1||Bt===4)for(let Ot=0;Ot<5;Ot++)D0(v,Xt,Vt,c0,L()*6,Ot*2.4,L()*6,I(L,.014,.025),new P0(.75,I(L,.059,.153),.034))}}}const et=(L,F=S)=>{const Y=new ea(L.map(([St,Ht,Rt])=>{const[vt,ft]=rt(k0,St,Ht);return new at(vt,Rt,ft)})),J=Y.getLength(),$=L.length*3,ot=10,tt=new Da(Y,$,1,ot),it=tt.getAttribute("position"),Mt=tt.getAttribute("normal"),lt=new at;for(let St=0;St<=$;St++){const Ht=St/$;Y.getPointAt(Ht,lt);const Rt=Y.getUtoTmapping(Ht,Ht*J)*(L.length-1),vt=Math.min(L.length-2,Math.floor(Rt)),ft=ee.lerp(L[vt][3],L[vt+1][3],Rt-vt);for(let kt=0;kt<=ot;kt++){const Tt=St*(ot+1)+kt,At=ft*(1+.075*Math.sin(6*Math.PI*kt/ot+3*Ht));it.setXYZ(Tt,lt.x+At*Mt.getX(Tt),lt.y+At*Mt.getY(Tt),lt.z+At*Mt.getZ(Tt))}}return F.push(tt),Y},mt=[],Z=L=>et(L.map(([F,Y,J,$])=>{const[ot,tt]=S0(k0,f0+F,Zt+Y);return[ot,tt,J,$]}),mt);Z([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const ut=[],It=(L,F,Y,J)=>{const $=new Ho(1,1),ot=$.getAttribute("position");for(let tt=0;tt<ot.count;tt++){const it=ot.getX(tt),Mt=ot.getZ(tt),lt=ot.getY(tt),St=J*(1+.08*Math.sin(5*it+3*Mt+12*L)+.06*Math.cos(6*Mt-4*lt));ot.setXYZ(tt,f0+L+it*St,Y+lt*St*1.25,Zt+F+Mt*St)}ut.push($),y.push($)};It(.013,.014,1.83,.175);const bt=g0(23422540);for(let L=0;L<7;L++){const F=L*2.4,Y=Math.sin(F),J=Math.cos(F);L<3&&Z([[0,.006,.228,.028],[Y*.075,J*.075,.119,.026],[Y*.125,J*.125,.067,.009]]);const $=I(bt,1.42,1.68);Z([[.014,.01,1.01+L*.018,.033],[Y*.148,J*.148,1.18+L*.024,.021],[Y*.32,J*.32,$,.008]]),It(Y*.302,J*.302,$+.106,.127+.01*Math.cos(3*F))}const zt=new Ho(1,5).getAttribute("position");for(let L=0;L<zt.count;L++){const F=zt.getX(L),Y=zt.getY(L),J=zt.getZ(L),$=.475+.024*Math.sin(10*F+4*J)+.017*Math.cos(13*J-7*Y)+.03*Y;zt.setXYZ(L,f0+F*$,1.71+Y*$*.91,Zt+J*$)}const Gt=new rn,Yt=new at,Lt=new at,s0=Math.min(1,Math.sqrt(.5/_)),o0=new at,Ut=new at;for(let L=0;L<Math.round(650*_);L++){const F=3*Math.floor(bt()*zt.count/3);o0.fromBufferAttribute(zt,F).lerp(Ut.fromBufferAttribute(zt,F+1),bt()),o0.lerp(Ut.fromBufferAttribute(zt,F+2),1-Math.sqrt(bt()));const Y=Math.atan2(o0.x-f0,o0.z-Zt),J=Math.acos(ee.clamp((o0.y-1.71)/.48,-1,1)),$=o0.clone().add(new at(o0.x-f0,o0.y-1.71,o0.z-Zt).normalize().multiplyScalar(I(bt,.044,.103)));let ot=1/0;for(const tt of ut){const it=tt.getAttribute("position");for(let Mt=0;Mt<it.count;Mt+=3){Gt.setFromAttributeAndIndices(it,Mt,Mt+1,Mt+2).closestPointToPoint($,Yt);const lt=Yt.distanceToSquared($);lt<ot&&(ot=lt,Lt.copy(Yt))}}$.sub(Lt).clampLength(0,.142).add(Lt),G(Lt.x,Lt.y,Lt.z,$.x,$.y,$.z,.0035,.0016,mt);for(let tt=0;tt<4;tt++){Ut.lerpVectors(Lt,$,(tt+1)/4);const it=H0(bt,2).multiplyScalar(I(bt,.61,1.44));it.r*=1.38,D0(i,Ut.x,Ut.y,Ut.z,J*.4+I(bt,-1.02,1.02),Y+I(bt,-1.1,1.1),bt()*6.28,I(bt,.056,.091)*s0,it)}}const t0=g0(2538);for(let L=0;L<22;L++){const F=2.45-L*.228,[Y,J]=rt(k0,-2.49+.01*F,F),$=I(t0,.275,.33);G(Y,0,J,Y,$,J,.022,.012,S),T(Y,$,J,.166,91,1,l,.061,void 0,t0);const[ot,tt]=rt(k0,-3.18+.01*F,F);G(ot,0,tt,ot,.145,tt,.014,.007,S),T(ot,I(t0,.135,.235),tt,.17,48,1,i,.081,void 0,t0)}const w0=g0(22032),[x0,V0]=rt(k0,-2.96,.36);for(let L=0;L<8;L++){const F=I(w0,-3.05,-2.82),Y=.045+L*.084,[J,$]=rt(k0,F,Y),ot=I(w0,.68,.85)-.28*Math.abs(Y-.38);G(x0,0,V0,J,ot,$,.017,.006,S);for(let tt=0;tt<3;tt++){const it=.33+tt*.23,[Mt,lt]=rt(k0,F+I(w0,-.055,.078),Y+I(w0,-.045,.045)),St=ot*it+.105;G(x0+(J-x0)*it,ot*it,V0+($-V0)*it,Mt,St,lt,.006,.002,S),T(Mt,St,lt,I(w0,.112,.156),52,tt===2?2:1,i,.084,void 0,t0)}}{((J,$,ot,tt,it)=>{for(let Mt=0;Mt<it*_;Mt++){const lt=M()*$,Ht=(M()<.5?-1:1)*(ot-.03-Math.pow(M(),3)*.4),Rt=J.ox+J.ax*lt+J.cx*Ht,vt=J.oz+J.az*lt+J.cz*Ht;M()<.62?D0(g,Rt,tt+.006,vt,-Math.PI/2+I(M,-.45,.45),M()*6.3,I(M,-.3,.3),I(M,.04,.065),ln(M).multiplyScalar(I(M,.85,1.25))):D0(z,Rt,tt+.012,vt,-Math.PI/2+I(M,-.6,.6),M()*6.3,I(M,-.6,.6),I(M,.07,.11),new P0(I(M,.42,.58),I(M,.28,.38),I(M,.1,.16)))}})(Le,zo,ge,Q0,64);const F=g0(60613);((J,$,ot,tt,it,Mt)=>{for(let lt=0;lt<Mt;lt++){const St=I(F,$,ot),Rt=(lt%2===0?-1:1)*(tt-I(F,.28,.8)),vt=Math.round(I(F,7,15));for(let ft=0;ft<vt;ft++){const kt=Math.pow(F(),.7)*I(F,.16,.32),Tt=F()*Math.PI*2,At=St+Math.cos(Tt)*kt*1.6,Pt=Math.max(-tt+.22,Math.min(tt-.22,Rt+Math.sin(Tt)*kt)),Dt=J.ox+J.ax*At+J.cx*Pt,Bt=J.oz+J.az*At+J.cz*Pt;if(F()<.72)D0(g,Dt,it+.006+ft*4e-4,Bt,-Math.PI/2+I(F,-.3,.3),F()*6.3,I(F,-.25,.25),I(F,.075,.11),ln(F).multiplyScalar(I(F,1,1.3)));else{const Xt=F()<.5?new P0(I(F,.5,.62),I(F,.33,.42),I(F,.1,.15)):new P0(I(F,.32,.42),I(F,.2,.26),I(F,.08,.12));D0(z,Dt,it+.02,Bt,-Math.PI/2+I(F,-.7,.7),F()*6.3,I(F,-.9,.9),I(F,.11,.16),Xt)}}}})(Le,1,zo-.3,ge,Q0,3)}for(const L of o.climbers){const F=L.q[0]-L.p[0],Y=L.q[1]-L.p[1],J=Math.hypot(F,Y);if(J<1)continue;const $=F/J,ot=Y/J,[tt,it]=Ro(...L.p),Mt=tt>29&&tt<29.6&&it<-1.7&&it>-2.1,lt=tt>8&&tt<26.1&&Math.abs(it)<2.3||Mt||L.hidden||Ni(L.p,L.q)==="traced"?Qt():void 0,[St,Ht]=S0(k0,...L.p),Rt=Math.hypot(St+3.384,Ht-2.459)<.05&&Math.abs(J-17.1)<.05&&Math.abs(L.top-1.95)<.01,[vt,ft]=S0(Be,...L.p),kt=Math.abs(vt-1.205)<.02&&Math.abs(ft+1.261)<.02,Tt=Math.max(1,Math.floor(J/3.2));for(let At=0;At<Tt;At++){if(c()>.8&&L.base===void 0)continue;const Pt=(At+.5)*(J/Tt)+(L.base===void 0?I(c,-.6,.6):0),Dt=L.base===void 0?I(c,1.4,2.6):J,Bt=L.p[0]+$*(L.stemAt??Pt)+L.n[0]*.12,u0=L.p[1]+ot*(L.stemAt??Pt)+L.n[1]*.12;if(n(Bt,u0,.05))continue;const Xt=Rt&&At===0?Qt():void 0,c0=0;G(Bt-L.n[0]*.06,c0,u0-L.n[1]*.06,Bt-L.n[0]*.04,L.top*.7,u0-L.n[1]*.04,.045,.028);for(let Ot=0;Ot<2;Ot++){const r0=I(c,-.5,.5);c(),G(Bt-L.n[0]*.04,L.top*.45,u0-L.n[1]*.04,Bt+$*r0-L.n[0]*.03,L.top-I(c,.3,.6),u0+ot*r0-L.n[1]*.03,.018,.01)}const Vt=Math.round(Dt*62*_);for(let Ot=0;Ot<Vt;Ot++){const r0=I(c,-.5,.5)*Dt,z0=Math.pow(c(),.7),E0=L.top+.2-z0*(L.base===void 0?Math.min(2.4,L.top*.85):L.top-L.base)*(.55+.45*Math.cos(r0*1.4));if(E0<.25)continue;const F0=.08+I(c,0,.3)*(1-z0*.6)+(E0>L.top-.25?I(c,-.35,.05):0),T0=I(c,.14,.26),Y0=c(),R0=Math.round(I(c,14,26)),X0=ln(c);Y0<.25&&X0.setRGB(I(c,.42,.55),I(c,.01,.03),I(c,.08,.14));for(let te=0;te<R0+14;te++){const K0=I(c,-1,1)*T0,se=I(c,-1,.6)*T0,le=I(c,-.4,1)*T0,ve=L.p[0]+$*(Pt+r0+K0)+L.n[0]*(F0+le),he=E0+se,be=L.p[1]+ot*(Pt+r0+K0)+L.n[1]*(F0+le);if(he<.15||n(ve,be,-.05)&&he<2)continue;const no=kt&&S0(Be,ve,be)[0]<1.99?Yo([i.mats,i.cols,u.mats,u.cols]):void 0;if(te<R0){const Io=X0.clone().multiplyScalar(I(c,.8,1.15));D0(u,ve,he,be,c()*6,c()*6,c()*6,I(c,.045,.07),Io)}else D0(i,ve,he,be,c()*6,c()*6,c()*6,I(c,.08,.12),H0(c,1));no==null||no()}}for(const Ot of[1.2,2,2.8]){if(L.base!==void 0||Ot>L.top-.15||Ot<c0+.3)continue;const r0=L.p[0]+$*Pt+L.n[0]*.035,z0=L.p[1]+ot*Pt+L.n[1]*.035;p.obox(r0,z0,$,ot,Dt+.4,.008,Ot-.004,Ot+.004)}Xt==null||Xt(),P.push({x:Bt,z:u0,kind:"cicada"})}if(Rt){const At=g0(2203),Pt=g0(22033),Dt=(Bt,u0,Xt=!1)=>{const c0=et(Bt.map(([Vt,Ot],r0)=>{const[z0,E0]=S0(k0,L.p[0]+$*Vt+L.n[0]*.094,L.p[1]+ot*Vt+L.n[1]*.094);return[z0,E0,Ot,u0*.77**r0]}));for(let Vt=1;Vt<Bt.length;Vt++)if(!(Bt[Vt][1]<.9))for(let Ot=0;Ot<4;Ot++){const r0=c0.getPoint((Vt-1+(Ot+.85)/4)/(Bt.length-1)),z0=(Ot%2?-1:1)*I(Pt,.065,.19),E0=I(Pt,.032,.125),F0=r0.clone().add(new at($*z0+L.n[0]*E0,I(Pt,-.14,.09),ot*z0+L.n[1]*E0));G(r0.x,r0.y,r0.z,F0.x,F0.y,F0.z,.004,.0015,S);for(let T0=0;T0<Math.round(17*_);T0++){const{x:Y0,y:R0,z:X0}=r0.clone().lerp(F0,At());Xt&&T0%5===0&&D0(u,Y0,R0,X0,At()*6,At()*6,At()*6,.063,ln(At)),D0(i,Y0,R0,X0,I(At,.2,2.9),At()*6.28,At()*6.28,I(At,.082,.153),H0(At,1).multiplyScalar(I(At,.4,.95)))}}};Dt([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),Dt([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),Dt([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),Dt([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),Dt([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),Dt([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),Dt([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),Dt([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),Dt([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),Dt([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),Dt([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}lt==null||lt()}const G0=(L,F,Y,J,$)=>{if(n(L,F,.3))return;const ot=g0(Math.round(L*1009+F*1709)),tt=g0(Math.round(F*1777+L*379)),it=new at(L+I(ot,-.14,.14),Y*.49,F+I(ot,-.14,.14));G(L,0,F,it.x,it.y,it.z,.16,.11);const Mt=$?6:5;for(let lt=0;lt<=Mt;lt++){const St=lt*2*Math.PI/Mt+I(ot,-.25,.25),Ht=lt===Mt?0:J*I(ot,.36,.52),Rt=new at(L+Math.cos(St)*Ht,Y*(lt===Mt?.87:I(ot,.65,.78)),F+Math.sin(St)*Ht);G(it.x,it.y,it.z,Rt.x,Rt.y,Rt.z,.084,.043);for(let vt=0;vt<6;vt++){const ft=St+vt*2.4,kt=J*I(ot,.11,.27),Tt=Rt.clone().add(new at(kt*Math.cos(ft),J*I(ot,-.025,.21),kt*Math.sin(ft)));G(Rt.x,Rt.y,Rt.z,Tt.x,Tt.y,Tt.z,.034,.012);const At=J*I(ot,.14,.21);R(Tt.x,Tt.y,Tt.z,At*.82,.84);for(let Pt=0;Pt<18;Pt++){const Dt=Pt*2.4+ft,Bt=(Pt+.5)/9-1,u0=Math.sqrt(1-Bt*Bt),Xt=new at(Math.cos(Dt)*u0,Bt*.84,Math.sin(Dt)*u0).multiplyScalar(At),c0=Tt.clone().addScaledVector(Xt,.53),Vt=Tt.clone().add(Xt);G(Tt.x,Tt.y,Tt.z,Vt.x,Vt.y,Vt.z,.011,.004);for(let Ot=0;Ot<Math.ceil(6+6*_);Ot++){const r0=Vt.clone().lerp(c0,tt()*.42);D0(i,r0.x,r0.y,r0.z,I(tt,.55,2.25),Math.PI/2-Dt+I(tt,-1.35,1.35),I(tt,-.75,.75),I(tt,.1,.18),H0(tt,vt%3===0?2:0))}}}}D.push({x:L,z:F,r:.3}),P.push({x:L,z:F,kind:"cicada"})},Jt=(L,F,Y,J,$)=>{const ot=g0(Math.round(L*1009+F*1709)),tt=g0(Math.round(F*1777+L*379)),it=(vt,ft,kt,Tt)=>G(vt.x,vt.y,vt.z,ft.x,ft.y,ft.z,kt,Tt,S),Mt=new at(L,0,F),lt=new at(L+$[0],Y*.4,F+$[1]),St=Mt.clone().lerp(lt,.5).add(new at(-$[0]*.12,0,-$[1]*.12));it(Mt,St,.17,.145),it(St,lt,.145,.125);const Ht=(vt,ft,kt,Tt,At)=>{const Pt=H0(tt,At?0:2).multiplyScalar(1.4);D0(f,vt.x,vt.y,vt.z,kt,ft,I(tt,-.45,.45),Tt*I(tt,.85,1.25),Pt)},Rt=7;for(let vt=0;vt<Rt;vt++){const ft=vt===Rt-1,kt=vt*2*Math.PI/(Rt-1)+I(ot,-.25,.25),Tt=(Dt,Bt,u0=kt)=>new at(lt.x+Math.cos(u0)*Dt*J,Bt*Y,lt.z+Math.sin(u0)*Dt*J),At=Tt(ft?.05:.2,I(ot,.56,.61)),Pt=Tt(ft?.1:I(ot,.42,.5),I(ot,.72,.8));it(lt,At,.082,.056),it(At,Pt,.056,.032);for(let Dt=0;Dt<7;Dt++){const Bt=kt+(ft?Dt*.9:(Dt-3)*.23)+I(ot,-.1,.1),u0=ft?I(ot,.12,.4):Dt%2?I(ot,.52,.72):I(ot,.74,.93),Xt=Tt(u0,.97-.4*u0*u0+I(ot,-.07,.06),Bt),c0=At.clone().lerp(Pt,I(ot,.45,1)),Vt=c0.clone().lerp(Xt,.55).add(new at(0,.05*Y,0));it(c0,Vt,.024,.015),it(Vt,Xt,.015,.006);const Ot=Math.ceil(10+8*_);for(let r0=0;r0<Ot;r0++){const z0=Math.sqrt((r0+.5)/Ot),E0=z0<.5?c0.clone().lerp(Vt,z0*2):Vt.clone().lerp(Xt,z0*2-1);Ht(E0,-Math.PI/2-Bt+I(tt,-1.5,1.5)*(1.25-.6*z0),I(tt,-.55,.3)-.4*z0,1.55,r0%3===0)}}}D.push({x:L,z:F,r:.3}),P.push({x:L,z:F,kind:"cicada"})},a0=(L,F,Y)=>{const J=L+I(c,-.4,.4),$=F+I(c,-.4,.4);G(L,0,F,J,Y,$,.26,.2,A),G(J,Y-.6,$,J,Y+.15,$,.3,.34,A);const ot=26;for(let tt=0;tt<ot;tt++){const it=tt%3===0,Mt=it?I(c,.35,.75):I(c,-.45,.1),lt=tt*2.399+c()*.25;D0(r,J,Y+(it?.12:0),$,Mt,lt,I(c,-.15,.15),(it?.75:1)*I(c,.9,1.15),H0(c,2))}D.push({x:L,z:F,r:.35})},p0=(L,F,Y)=>{G(L,0,F,L,Y*.3,F,.12,.1);const J=new Go(.06,.5,Y-.7,10,6),$=J.getAttribute("position");for(let tt=0;tt<$.count;tt++){const it=$.getY(tt)/(Y-.7)+.5,Mt=Math.sin(Math.min(1,(1-it)*1.25)*Math.PI*.5)*.5+.04,lt=Math.atan2($.getZ(tt),$.getX(tt)),St=Mt*(.9+.15*Math.sin(lt*5+it*9));$.setXYZ(tt,Math.cos(lt)*St,$.getY(tt),Math.sin(lt)*St)}J.computeVertexNormals(),J.translate(L,.7+(Y-.7)/2,F),y.push(J);const ot=Math.round(1700*_);for(let tt=0;tt<ot;tt++){const it=c(),Mt=.6+it*(Y-.6),lt=.55*Math.sin(Math.min(1,(1-it)*1.25)*Math.PI*.5)*(.85+.25*c())+.05,St=c()*Math.PI*2;D0(l,L+Math.cos(St)*lt,Mt,F+Math.sin(St)*lt,I(c,-1.2,0),St+Math.PI/2,I(c,-.5,.5),I(c,.13,.18),H0(c,1))}},[h0,m0]=rt(k0,-2.93,-.24);if(!n(h0,m0,.3)){const L=g0(22031);et([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),et([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const F=g0(22034);for(const Y of[-1,1]){const J=Y<0?-.88:.36,$=Y<0?2.24:2.56;for(let ot=0;ot<5;ot++){const tt=I(L,-3.05,-2.42),it=Y*(.32+ot*.29),Mt=I(L,2.71,3.16),lt=et([[-2.86,J,$,.033],[(tt-2.86)/2,J*.45+it*.55,$+(Mt-$)*.37,.021],[tt,it,Mt,.008]]),[St,Ht]=rt(k0,tt,it);T(St,Mt,Ht,I(L,.26,.41),162,1,i,.155,void 0,F);const Rt=lt.getPoint(.64),[vt,ft]=rt(k0,tt+.115,it+Y*.09),kt=Math.max(2.45,Mt-.28);G(Rt.x,Rt.y,Rt.z,vt,kt,ft,.014,.003,S),T(vt,kt,ft,I(L,.124,.195),59,1,i,.14,void 0,F)}}}G0(-149.3,37,4.6,2.6,!0),G0(-147.2,42.8,4.2,2.4,!0),G0(-168.46,11.7,6,3.4,!1),G0(-163,15.9,5.2,3,!1),G0(-175.35,7,4.4,3,!0),G0(-158.37,62.56,4,2.2,!0),G0(-139,47,5,3,!1),G0(-166.5,79.7,4.2,2.4,!0);const A0=Qt();a0(-188.4,75.6,9),A0();for(const[L,F,Y]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])a0(L,F,Y);for(const[L,F,Y]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])p0(L,F,Y);const q0=(L,F,Y)=>{for(let $=0;$<34;$++){const ot=$/34,tt=.15+ot*1.15,it=new P0(I(c,.1,.14),I(c,.2,.25),I(c,.15,.19));D0(m,L,.04,F,-tt,$*2.399+c()*.2,0,Y*(1.05-ot*.45)*I(c,.9,1.1),it)}D.push({x:L,z:F,r:.35*Y+.2})},st=(L,F,Y=1)=>{for(let J=0;J<12;J++){const $=c()*6.3,ot=I(c,.1,.6);G(L,0,F,L+Math.sin($)*Math.sin(ot)*.5*Y,Math.cos(ot)*.5*Y,F+Math.cos($)*Math.sin(ot)*.5*Y,.012*Y,.01*Y),D0(m,L+Math.sin($)*Math.sin(ot)*.5*Y,Math.cos(ot)*.5*Y,F+Math.cos($)*Math.sin(ot)*.5*Y,-ot-.2,$,I(c,-.3,.3),I(c,.5,.75)*Y,H0(c,0))}for(let J=0;J<4;J++){const $=L+I(c,-.25,.25),ot=I(c,.85,1.1)*Y,tt=F+I(c,-.25,.25);G(L,0,F,$,ot,tt,.009*Y,.005*Y),D0(v,$,ot,tt,0,c()*6,1.4,.06,new P0(.8,.28,.03))}D.push({x:L,z:F,r:.4})};a0(-169.9,11.6,5.4),a0(-169.7,28.4,4.3),st(-178.87,26.5,2.4),st(-178.15,26.19,2.1),st(-172.2,28.4),q0(-178,28.1,.75),q0(-183.1,12.5,.9),q0(-169.4,12.2,.7);const _t=(L,F,Y,J,$,ot,tt=0,it=0)=>{const Mt=Math.hypot(Y-L,J-F),lt=(Y-L)/Mt,St=(J-F)/Mt,Ht=new tn(Mt-tt,$-.08,ot-.1);if(it>0){const vt=Ht.getAttribute("position");for(let ft=0;ft<vt.count;ft++)vt.getX(ft)<0&&vt.setX(ft,vt.getX(ft)+it)}Ht.rotateY(-Math.atan2(St,lt)),Ht.translate((L+Y-tt*lt)/2,($-.08)/2,(F+J-tt*St)/2),y.push(Ht);const Rt=Math.round(Mt*ot*260*_);for(let vt=0;vt<Rt;vt++){const ft=I(c,0,Mt-tt),kt=c();let Tt=I(c,-.5,.5)*ot,At=I(c,.05,$);kt<.4?At=$+I(c,-.04,.02):Tt=(kt<.7?-.5:.5)*ot+I(c,-.03,.03);const Pt=ft<it?Yo([l.mats,l.cols]):void 0;D0(l,L+lt*ft-St*Tt,At,F+St*ft+lt*Tt,I(c,-1.5,1.5),c()*6.3,I(c,-1,1),.07*I(c,.8,1.2),H0(c,1)),Pt==null||Pt()}for(let vt=.3;vt<Mt-tt;vt+=.6)D.push({x:L+lt*vt,z:F+St*vt,r:ot*.5+.05})};for(const[L,F,Y]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const J=L<=.2?Qt(!0):void 0,$=L===3.1?4.75-L:0;_t(...rt($0,L,1.23),...rt($0,F,1.23),Y,.59,0,$);for(let ot=L+.28;ot<F;ot+=.47){const[tt,it]=rt($0,ot,1.11),Mt=ot<L+$?Qt(!0):void 0;T(tt,Y-.1,it,.24,95,0,i,.072,{col:()=>new P0(.36,.45,.84),frac:.24,sc:v,size:.043}),Mt==null||Mt()}J==null||J()}{const L=g0(22862540),F=new tn(2,2,2,27,9,6).toNonIndexed(),Y=F.getAttribute("position");for(let Bt=0;Bt<Y.count;Bt++){const u0=Y.getX(Bt),Xt=Y.getY(Bt),c0=Y.getZ(Bt),Vt=ee.smoothstep(Xt,.35,1),Ot=1-ee.smoothstep(u0,-1,-.74),r0=1.63+1.49*u0+Ot*(.093*c0*c0+.06*Vt),z0=ee.smoothstep(r0,2.02,3.1),E0=1.29-.15*Ot+.044*Math.sin(r0*5+c0)+.024*Math.cos(13*r0-c0)-.047*c0*c0,F0=ee.lerp(E0,1.46,z0),T0=Xt===-1?-.01:.24+(F0-.24)*(.5+.5*Xt),Y0=ee.clamp(.235+.2*r0,.425,.835),R0=1-ee.smoothstep(T0-Y0,.03,.35),X0=1.284+c0*(.235-.042*Vt-.046*Ot)+.013*Math.sin(9*r0+Xt),te=ee.lerp(X0,1.23+.245*c0,z0),K0=ee.lerp(te,.984+.009*Math.sin(13*r0),R0*Math.max(0,-c0)),[se,le]=rt($0,r0,K0);Y.setXYZ(Bt,se,T0,le)}F.computeVertexNormals(),y.push(F);const J=new at,$=new at,ot=new at,tt=new at,it=new at,Mt=new at,lt=new at,St=new Ye,Ht=new at,Rt=new at,vt=g0(25402286),ft=g0(22862541),kt=new rn(J,$,ot);for(let Bt=0;Bt<Y.count;Bt+=3){J.fromBufferAttribute(Y,Bt),$.fromBufferAttribute(Y,Bt+1),ot.fromBufferAttribute(Y,Bt+2),kt.getNormal(tt);const u0=-tt.x*$0.cx-tt.z*$0.cz,Xt=-tt.x*$0.ax-tt.z*$0.az,c0=Math.max(.08,u0,Xt*1.52,tt.y*.55),Vt=Math.floor(685*Math.sqrt(_)*kt.getArea()*c0+L());for(let Ot=0;Ot<Vt;Ot++){lt.lerpVectors(J,$,L()).lerp(ot,1-Math.sqrt(L()));const[r0,z0]=S0($0,lt.x,lt.z);if(lt.y<Math.min(.87,Math.max(.45,.26+.2*r0)))continue;Mt.set(0,1,0),Math.abs(tt.y)>.94&&Mt.set(1,0,0),Mt.cross(tt).normalize().applyAxisAngle(tt,vt()*Math.PI);const E0=ee.smoothstep(lt.y,.58,1.37),F0=ee.smoothstep(r0,2.16,3.1),T0=ee.smoothstep(r0,.31,2.95)*(.36+.64*E0),Y0=H0(vt,vt()<.26+.55*T0?2:1).multiplyScalar((I(vt,.86,1.51)+.28*E0)*(1+.19*T0));Y0.r*=1+.28*E0+.21*T0,Y0.b*=1-.14*E0-.17*T0;for(const R0 of[-1,1]){it.copy(Mt).multiplyScalar(R0).addScaledVector(tt,I(vt,.27,.83)),it.y+=I(vt,-.21,.16)+.25*E0,it.normalize(),Ht.crossVectors(it,tt).normalize().applyAxisAngle(it,I(vt,-.62,.62)),St.makeBasis(Ht,it,Rt.crossVectors(Ht,it));const X0=.89*(z0-.921);St.scale(Rt.setScalar(Math.min(X0,I(vt,.049-.01*F0,.09-.025*F0)))).setPosition(lt),l.add(St,Y0.clone().multiplyScalar(I(vt,.79,1.18)))}if(lt.y>1.01&&z0<1.26&&ft()<.031){const R0=new P0(.35,.48,.91).multiplyScalar(I(ft,.81,1.13));for(let X0=0;X0<4;X0++)D0(v,lt.x,lt.y,lt.z,ft()*6,X0*2.4,ft()*6,I(ft,.024,.043),R0)}}}const Tt=new tn(2,2,2,20,9,5).toNonIndexed(),At=Tt.getAttribute("position");for(let Bt=0;Bt<At.count;Bt++){const u0=At.getX(Bt),Xt=At.getY(Bt),c0=At.getZ(Bt),Vt=4.033+.941*u0,Ot=ee.smoothstep(Vt,3.1,3.44),r0=ee.smoothstep(Vt,3.77,4.38),z0=r0*Math.sin(Math.PI*ee.clamp((Vt-3.77)/1.31,0,1)),E0=c0*c0*ee.smoothstep(Xt,.48,1),T0=.588+(1.46+Ot*(.029+.019*Math.sin(Vt*9+c0)-.043*E0)+z0*(.21-.109*E0+.016*Math.cos(21*Vt))-.588)*(.5+.5*Xt),Y0=ee.smoothstep(T0,.845,1.22),X0=1.23+(.245+Ot*(.009*Math.sin(Vt*11+Xt)-.046*E0)+z0*(.02-.08*Xt*Xt))*c0+Ot*(.042-.018*r0)*(1-Y0),[te,K0]=rt($0,Vt,X0);At.setXYZ(Bt,te,T0,K0)}Tt.computeVertexNormals(),y.push(Tt);const Pt=g0(22862544),Dt=g0(22862555);for(let Bt=0;Bt<At.count;Bt+=3){kt.setFromAttributeAndIndices(At,Bt,Bt+1,Bt+2),kt.getNormal(tt);const u0=-tt.x*$0.cx-tt.z*$0.cz,Xt=Math.max(0,u0,tt.y*.36),c0=Math.floor(1990*Math.sqrt(_)*kt.getArea()*Xt+Pt());for(let Vt=0;Vt<c0;Vt++){lt.lerpVectors(J,$,Pt()).lerp(ot,1-Math.sqrt(Pt()));const[Ot,r0]=S0($0,lt.x,lt.z);if(lt.y<.865)continue;const z0=ee.smoothstep(Ot,3.82,4.49),E0=I(Pt,.042,.067)+z0*I(Pt,.009,.032),F0=Math.min(E0,.88*(5.02-Ot),.88*(r0-.922));if(F0<.029)continue;Mt.set(0,1,0),Math.abs(tt.y)>.94&&Mt.set(1,0,0),Mt.cross(tt).normalize().applyAxisAngle(tt,Pt()*6.28),it.copy(Mt).addScaledVector(tt,I(Pt,.36,1.12)),it.y+=I(Pt,-.17,.56),it.normalize(),Ht.crossVectors(it,tt).normalize().applyAxisAngle(it,I(Pt,-.58,.58)),St.makeBasis(Ht,it,Rt.crossVectors(Ht,it)),St.scale(Rt.setScalar(F0)).setPosition(lt);const T0=ee.smoothstep(lt.y,.86,1.45),Y0=ee.smoothstep(Ot+.055*Math.sin(18*lt.y),4.13,4.97),R0=H0(Pt,Pt()<.81-.19*z0?2:0);R0.r*=1.31+.19*T0-.09*z0,R0.b*=.78-.09*T0+.12*z0,R0.multiplyScalar((I(Pt,.94,1.82)+T0*.42)*(.8+.2*T0)*(1-.35*Y0)),l.add(St,R0),u0>.55&&Dt()<z0*(.13+.32*Y0)*T0&&(it.applyAxisAngle(tt,I(Dt,1.45,3.17)),Ht.crossVectors(it,tt).normalize(),St.makeBasis(Ht,it,Rt.crossVectors(Ht,it)),St.scale(Rt.setScalar(F0*I(Dt,.72,.98))).setPosition(lt),l.add(St,R0.multiplyScalar(I(Dt,1.15,1.45))))}}}for(const L of[-1,1]){const F=rt(Ve,-.3,L*1.6),Y=rt(Ve,-3.7,L*1.6);_t(...F,...Y,L>0?1.1:.74,.68)}_t(Z0.x0+.6,Z0.z1-.55,Z0.x1-2.2,Z0.z1-.55,.85,.7),_t(Z0.x0+.5,Z0.z0+.8,Z0.x0+.5,Z0.z1-2.6,.95,.7),_t(Z0.x0+1.2,Z0.z0+.5,Z0.x1-3,Z0.z0+.5,.8,.6);{const L=Math.round(9e3*_);for(let F=0;F<L;F++){const Y=I(c,Z0.x0+.9,Z0.x1-.3),J=I(c,Z0.z0+.9,Z0.z1-1);if(Mc(Y,J))continue;const $=new P0(I(c,.05,.1),I(c,.12,.2),I(c,.025,.045));D0(x,Y,0,J,I(c,-.35,.35),c()*6.3,I(c,-.3,.3),I(c,.06,.11),$)}}for(const L of ar.trees.slice(1)){const[F,Y]=L.point;G(F,0,Y,F,L.trunk+.54,Y,.065,.04),T(F,L.trunk+L.crownHeight/2,Y,L.crown/2,960,1,i,.076),D.push({x:F,z:Y,r:.15})}for(const L of Bn.cypresses)p0(L.at[0],L.at[1],L.height);for(const L of ys.planters){const F=L.id===Bn.lamp.bed?Qt(!0):void 0,Y=(L.o[0]+L.o[1])/2;_t(...rt(Be,L.s[0],Y),...rt(Be,L.s[1],Y),L.planting.height,.34);for(let J=L.s[0]+.2;J<L.s[1];J+=.37){const[$,ot]=rt(Be,J,Y),tt=L.id==="elena-south-east-bed-mouth"&&J<1.8,it=I(Nt,1.14,1.38);T($,tt?it-.075:it,ot,tt?.159:.245,126,0,i,.068,{col:()=>new P0(.85,.15,.025),frac:.12,sc:v,size:.044})}F==null||F()}{const L=g0(23302358),F=g0(23302367),Y=new tn(2,2,2,32,10,4).toNonIndexed(),J=Y.getAttribute("position");for(let Vt=0;Vt<J.count;Vt++){const Ot=J.getX(Vt),r0=J.getY(Vt),z0=J.getZ(Vt),E0=1-ee.smoothstep(Ot,-1,-.72),F0=ee.smoothstep(r0,.38,1),T0=3.51+1.64*Ot+E0*.07*z0*z0-.035*(1-E0)*F0,R0=.097+(1.28-.94*E0+.042*Math.cos(6*T0+z0)+.026*Math.sin(15*T0)-.042*z0*z0-.097)*(.5+.5*r0),X0=ee.smoothstep(R0,.16,.39),te=.012*Math.sin(11*T0+5*r0),K0=-1.125+.072*z0+X0*(.041-.014*F0+te+z0*(.047-.021*F0-.021*E0)),[se,le]=rt(Be,T0,K0);J.setXYZ(Vt,se,R0,le)}Y.computeVertexNormals(),y.push(Y);const $=new rn,ot=new at,tt=new at;for(let Vt=0;Vt<J.count;Vt+=3){$.setFromAttributeAndIndices(J,Vt,Vt+1,Vt+2),$.getNormal(ot);const Ot=ot.x*Be.cx+ot.z*Be.cz,r0=Math.max(Ot,Math.abs(ot.x*Be.ax+ot.z*Be.az),ot.y,0),z0=Math.floor($.getArea()*r0*2130*Math.sqrt(_)+L());for(let E0=0;E0<z0;E0++){tt.lerpVectors($.a,$.b,L()).lerp($.c,1-Math.sqrt(L()));const[,F0]=S0(Be,tt.x,tt.z),T0=Math.min(I(L,.052,.085),.87*(F0+1.222),.87*(tt.y-.153));if(T0<.036)continue;const Y0=H0(L,L()<.24?2:0).multiplyScalar(I(L,.86,1.53)+.32*tt.y);if(D0(l,tt.x,tt.y,tt.z,I(L,.34,2.57),L()*6.28,L()*6.28,T0,Y0),tt.y>1.13&&Ot>.2&&F()<.012)for(let R0=0;R0<4;R0++)D0(v,tt.x,tt.y,tt.z,F()*6,R0*2.4,F()*6,.036,new P0(.87,.081,.018))}}const it=g0(23302196),Mt=Bn.lamp,lt=m.geo.getAttribute("position");for(const[Vt,Ot,r0]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let z0=0;z0<46;z0++){const[E0,F0]=rt(Be,Vt+I(it,-.036,.036),Ot+I(it,-.018,.018)),T0=I(it,.54,1.18)*r0;Os.set(-I(it,.16,1.08),2.4*z0,I(it,-.3,.3),"YXZ"),is.compose(Ga.set(E0,.104,F0),Hs.setFromEuler(Os),ls.setScalar(T0));let Y0=!0;for(let R0=0;R0<lt.count;R0++){tt.fromBufferAttribute(lt,R0).applyMatrix4(is);const[X0,te]=S0(Be,tt.x,tt.z),K0=.094*T0*Math.abs(lt.getY(R0));if(te-K0<-1.239||te+K0>-.856||Math.hypot(X0-Mt.s,te-Mt.o)<.096+K0||tt.y-K0<.168&&(X0-K0<.982||te-K0<-1.218||te+K0>-1.032)){Y0=!1;break}}Y0&&m.add(is,H0(it,2).multiplyScalar(I(it,.71,1.85)))}const St=g0(2265067);for(let Vt=0;Vt<24;Vt++){const[Ot,r0]=rt(Be,1.143+I(St,-.012,.012),-1.541+I(St,-.012,.012)),z0=I(St,.19,1.03);D0(m,Ot,-.001,r0,-z0,.55+I(St,-.23,.305),I(St,-.09,.09),I(St,.073,.114)+.033*z0,H0(St,2).multiplyScalar(I(St,.82,1.68)))}const Ht=(Vt,Ot,r0)=>{const[z0,E0]=rt(Be,Vt,Ot);return new at(z0,r0,E0)},Rt=g0(22872330),vt=new at,ft=(Vt,Ot,r0,z0)=>G(Vt.x,Vt.y,Vt.z,Ot.x,Ot.y,Ot.z,r0,z0),kt=[1.848,-1.073,1.288];let Tt=Ht(1.88,-1.146,.096);for(const[Vt,Ot,r0,z0]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...kt,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const E0=Ht(Vt,Ot,r0);ft(Tt,E0,.015,.011),Tt=E0;for(let F0=0;F0<4;F0++){const T0=Vt-z0*(1-.45*F0),Y0=F0===0?-.963:I(Rt,-1.09,-.976),R0=Ht(T0,Y0,r0+I(Rt,-.075,.156));ft(E0,R0,.007,.003);for(let X0=0;X0<Math.round(48*_);X0++)vt.lerpVectors(E0,R0,Rt()),D0(i,vt.x,vt.y,vt.z,Rt()*3,2.4*X0,Rt()*6,I(Rt,.038,.081),H0(Rt).multiplyScalar(I(Rt,.92,1.64)));if(F0===0&&(r0<.4||r0>1.2))for(let X0=0;X0<9;X0++)vt.lerpVectors(E0,R0,I(Rt,.7,1)),D0(v,vt.x,vt.y,vt.z,2.4*X0,Rt()*6,Rt()*6,I(Rt,.023,.043),new P0(.92,I(Rt,.035,.14),.012))}}const At=g0(22872358),Pt=(Vt,Ot,r0,z0=1)=>{const E0=new at,F0=new at,T0=new at,Y0=new at,R0=new at,X0=new Ye;let te=At()*Math.PI;for(const[K0,se,le]of Ot){const ve=Ht(K0,se,le);ft(Vt,ve,r0,.76*r0),r0*=.76,E0.subVectors(ve,Vt).normalize();const he=.011/(_*Vt.distanceTo(ve));for(let be=he*At();be<1;be+=he*I(At,.49,1.69)){vt.lerpVectors(Vt,ve,be),te+=I(At,.88,2.18),F0.set(0,1,0),Math.abs(E0.y)>.93&&F0.set(1,0,0),F0.cross(E0).normalize().applyAxisAngle(E0,te);const no=z0*I(At,.039,.067)*(.83+Math.min(.25,55*r0));for(const Io of[-1,1]){T0.copy(F0).multiplyScalar(Io).applyAxisAngle(E0,I(At,-.35,.35)),T0.addScaledVector(E0,I(At,.16,.85)),T0.y+=I(At,-.24,.42),T0.normalize(),Y0.crossVectors(T0,E0).normalize().applyAxisAngle(T0,I(At,-.89,.89)),X0.makeBasis(Y0,T0,R0.crossVectors(Y0,T0)),X0.scale(R0.setScalar(no*I(At,.72,1.07))).setPosition(vt);const cn=H0(At,At()<.3?2:0).multiplyScalar(I(At,.79,1.53));i.add(X0,cn)}}Vt=ve}return Vt},Dt=Pt(Ht(...kt),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),Bt=Pt(Dt,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),u0=Pt(Dt,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);Pt(Bt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),Pt(Bt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const Xt=Pt(Ht(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),c0=Pt(Xt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);Pt(Xt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),Pt(Xt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),Pt(c0,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),Pt(c0,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),Pt(c0,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),Pt(u0,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),Pt(u0,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const L of S1){const[F,Y,J,$]=L;for(let ot=0;ot<3800*_;ot++){const tt=c(),it=c(),Mt=kt=>(1-it)*(F[kt]+(Y[kt]-F[kt])*tt)+it*($[kt]+(J[kt]-$[kt])*tt),lt=Mt(0),St=Mt(1),Ht=I(c,-.38,.38),Rt=c()*6.28,vt=I(c,.035,.076),ft=H0(c,2);Math.hypot(lt+154.68,St-61.42)<.445||D0(x,lt,.098,St,Ht,Rt,0,vt,ft)}}{const L=g0(23422539);for(let F=0;F<3;F++){const Y=F*2.4;for(let J=0;J<5;J++){const $=Y+I(L,-.35,.39),ot=.094+.016*J+I(L,-.007,.007),tt=new Ho(1,0);tt.scale(I(L,.013,.027),I(L,.007,.014),I(L,.021,.043)),tt.rotateY($+I(L,-.82,.82)),tt.translate(f0+ot*Math.sin($),.095,Zt+ot*Math.cos($)),w.push(tt)}}for(let F=0;F<37;F++){const Y=L()*Math.PI*2,J=I(L,.137,.257),$=f0+J*Math.sin(Y),ot=Zt+J*Math.cos(Y),tt=L()<.39,it=Math.floor(I(L,3,8));for(let Mt=0;Mt<it;Mt++){const lt=tt?new P0(.29,.19,.058):H0(L,2),St=I(L,.022,.047);Os.set(I(L,.43,1.26),Y+Mt*2.4,I(L,-.21,.21),"YXZ"),Ga.set($+I(L,-.009,.009),.097,ot+I(L,-.009,.009)),ls.set(St*I(L,1.55,2.65),St,St),x.add(is.compose(Ga,Hs.setFromEuler(Os),ls),lt.multiplyScalar(I(L,.61,1.32)))}}}for(const L of[-1,1]){const[F,Y]=rt(Ge,-1.55,L*1.34);for(let ot=0;ot<24;ot++)D0(h,F,Q0+.08,Y,-I(Nt,.14,.83),ot*2.4,0,I(Nt,.65,1.42),H0(Nt,0));const[J,$]=rt(Ge,ko-1.65,L*.83);p.obox(J,$,1,0,.013,.013,2.82,3.46),T(J,2.78,$,.36,325,1,i,.075);for(let ot=0;ot<6;ot++){const tt=ot*2.39;for(let it=0;it<11;it++)D0(i,J+Math.cos(tt)*.22,2.73-it*.05,$+Math.sin(tt)*.22,2.1,tt+it,0,.135,H0(Nt,0))}}a0(-122.57,81.95,7.1),G0(-138.07,82.45,4.3,2.2,!0),G0(-142.07,86.45,5.7,3.4,!1),G0(-139.07,98.45,5.5,2.6,!1);for(const[L,F]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])st(L,F,2.6);_t(-137.88,92.2,-134.84,98.71,1.44,.8);for(let L=0;L<32;L++){const F=L/32,Y=-138.39+F*3.68,J=90.36+F*8.22;T(Y,I(Nt,1.27,1.48),J,I(Nt,.21,.32),90,1,i,.085,{col:()=>new P0(.71,.024,.04),frac:.085,sc:v,size:.057})}_t(-134.96,98.59,-136.61,99.59,1.42,.66);for(let L=0;L<9;L++)T(-134.95-L*.2,1.37,98.66+L*.12,.235,80,1,i,.08,{col:()=>new P0(.71,.024,.04),frac:.09,sc:v,size:.055});const Wt=Qt();_t(-135.95,83.3,-125,82.1,1.15,.65),_t(-124.9,82.1,-118.3,83.5,1.14,.69),Wt(),_t(-118.2,86.22,-117.1,93.57,1.04,.85);const Kt=Qt();_t(-118.6,94.7,-127.7,100.67,.87,.62,.74),Kt();for(const[L,F]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])st(L,F,2.38);const e0=Qt();G0(-112.4,84.9,5.7,3.3,!1),a0(-111.8,89.3,8.7),p0(-115.2,86.8,5.4),e0();const y0=g0(23612202);for(const L of[-1,1]){const F=(tt,it,Mt)=>{const[lt,St]=rt(k0,$e.a0+tt,L*it);return[lt,M0+Mt,St]},Y=F(.58,1.18,0),J=F(.26,1.09,1.19),$=F(.205,.99,2.28);G(...Y,...J,.031,.019),G(...J,...$,.019,.013);const ot=L>0?6:3;for(let tt=0;tt<ot;tt++){const it=.24+.77*tt/(ot-1),Mt=L>0&&(tt===2||tt===4||tt===5),lt=F(.095,it+.08,2.47+y0()*.055),St=F(-.21,it,Mt?2.74+y0()*.26:2.45+y0()*.12);G(...$,...lt,.01,.007),G(...lt,...St,.007,.004);const Ht=F(-.25,it-.08,St[1]-M0-.16);G(...St,...Ht,.004,.002);for(const[Rt,vt]of[[lt,St],[St,Ht]])for(let ft=0;ft<29*_;ft++){const kt=y0(),Tt=Rt[0]+kt*(vt[0]-Rt[0]),At=Rt[1]+kt*(vt[1]-Rt[1]),Pt=Rt[2]+kt*(vt[2]-Rt[2]);D0(i,Tt,At,Pt,y0()*3,ft*2.4,y0()*6,I(y0,.064,.125),H0(y0,1).multiplyScalar(I(y0,.78,1.68))),Mt&&ft%4===0&&D0(u,Tt,At,Pt,y0()*6,y0()*6,y0()*6,.078,ln(y0))}}}const de=g0(2361),xe=(L,F,Y=.065)=>{const[J,$]=rt(k0,$e.a1-Y,L);return[J,M0+F,$]},fe=xe(-.74,.65),W0=xe(-.49,1.06);G(...xe(-1.09,0,.2),...fe,.026,.018),G(...fe,...W0,.018,.012);for(const L of[-.96,-.69,-.38,-.16,.31,.72,.94]){const F=xe(L*.78-.13,I(de,1.43,1.89)),Y=xe(L,I(de,1.94,2.24),.1);G(...W0,...F,.008,.005),G(...F,...Y,.005,.002);for(let J=0;J<42*_;J++){const $=de(),ot=F[0]+$*(Y[0]-F[0]),tt=F[1]+$*(Y[1]-F[1]),it=F[2]+$*(Y[2]-F[2]);D0(i,ot,tt,it,de()*3,J*2.4,de()*6,I(de,.055,.098),H0(de,1))}}const O0=(L,F,Y,J,$,ot,tt)=>{const it=F<0||L<0,Mt=it?.138:.385,lt=g0(tt),St=new Ho(1,3),Ht=St.getAttribute("position"),Rt=Tt=>Math.sign(Tt)*Math.pow(Math.abs(Tt),it?.47:.86),vt=Mt+$*.42;for(let Tt=0;Tt<Ht.count;Tt++){const At=Ht.getX(Tt),Pt=Ht.getY(Tt),Dt=Ht.getZ(Tt),Bt=Math.sin(8*At+4*Pt+12*Dt+tt),u0=F+J*Rt(Dt),[Xt,c0]=rt(xt,-L+Y*Rt(At)+.0101*u0,u0);Ht.setXYZ(Tt,Xt,vt+$*Rt(Pt)*(.58+.045*Bt),c0)}St.computeVertexNormals(),y.push(St);const ft=new at,kt=new at;for(let Tt=0;Tt<ot*_;Tt++){const At=3*Math.floor(lt()*Ht.count/3);if(ft.fromBufferAttribute(Ht,At).lerp(kt.fromBufferAttribute(Ht,At+1),lt()),ft.lerp(kt.fromBufferAttribute(Ht,At+2),1-Math.sqrt(lt())),ft.y<(it?.198:Mt+.004))continue;const Pt=ee.smoothstep(ft.y,vt,Mt+$),Dt=H0(lt,1).multiplyScalar(I(lt,.65,1.28)+.46*Pt);it||Dt.multiplyScalar(.68),Dt.r*=1.18+.3*Pt,D0(l,ft.x,ft.y,ft.z,I(lt,.25,1.82),Tt*2.4,lt()*6.28,I(lt,.036,it?.063:.074),Dt)}};O0(1.128,-1.347,.162,.382,.235,2950,28001),O0(1.38,-1.128,.205,.161,.224,1820,28002),O0(1.17,1.27,.16,.22,.13,400,29671),O0(1.46,1.55,.21,.18,.16,460,29672),O0(1.23,1.91,.19,.22,.19,510,29673);for(const[L,[F,Y,J,$]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())O0(-1.15,F,J,Y,$,610,21970+L);const ne=g0(2197),ue=g0(2799),ke=[],_e=(L,F,Y)=>{const[J,$]=rt(xt,L+.0101*F,F);return new at(J,Y,$)},Se=(L,F,Y)=>{G(L.x,L.y,L.z,F.x,F.y,F.z,Y?.005:.009,.002,Y?b:ke);const J=new at,$=Math.round((Y?16:24)*_);for(let ot=0;ot<$;ot++){J.lerpVectors(L,F,.09+.91*(ot+1)/$);const tt=Y?I(ue,.22,1.44):I(ue,1.32,2.68),it=Y?I(ue,.031,.068):I(ue,.075,.148),Mt=H0(ue,1).multiplyScalar(I(ue,.54,1.26));Y?Mt.multiply(new P0(1.74,1.11,1.44)):Mt.multiply(new P0(1.48,1.23,1.06)),D0(Y?l:i,J.x,J.y,J.z,tt,2.4*ot,ue()*6.28,it,Mt)}};for(let L=0;L<28;L++){const F=-1.53+L*.112,Y=_e(1.15,F,.115),J=_e(I(ne,1.1,1.19),F,I(ne,.19,.28));G(Y.x,Y.y,Y.z,J.x,J.y,J.z,.014,.009);for(let $=0;$<6;$++){const ot=_e(I(ne,1.01,1.3),F+I(ne,-.096,.096),I(ne,.34,.43)+.027*Math.cos(L*.45));Se(J,ot,!0)}}const Xe=L=>et(L.map(([F,Y,J,$])=>{const ot=_e(F,Y,J),[tt,it]=S0(k0,ot.x,ot.z);return[tt,it,J,$]}),ke),ho=[Xe([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Xe([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Xe([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Xe([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Xe([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Xe([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const Ze=g0(21972799);for(const[L,F]of ho.entries()){const Y=L===0?11:31;for(let J=0;J<Y;J++){const $=F.getPointAt((L===0?.59:.38)+(L===0?.41:.62)*J/(Y-1)),[ot,tt]=S0(xt,$.x,$.z),it=_e(I(ne,1.38,1.66),tt+I(ne,-.13,.13),$.y+I(ne,-.33,.26));Se($,it,!1);const Mt=$.clone().lerp(it,.64);Se(Mt,_e(ot-.0101*tt-.12,tt+I(ne,-.16,.16),it.y+.14),!1);const lt=2+Math.floor(4*Ze());for(let St=0;St<lt;St++){const Ht=$.clone().lerp(it,I(Ze,.22,.98)),Rt=_e(I(Ze,1.26,1.62),tt+I(Ze,-.12,.12),Ht.y+I(Ze,-.23,.09));Se(Ht,Rt,!1)}}}{const L=l1.walls.find(vt=>vt.id===Bn.sign.wall),[F,Y]=L.points,J=J0(F,[Y[0]-F[0],Y[1]-F[1]]),$=(vt,ft,kt)=>{const[Tt,At]=rt(J,vt,-L.thickness/2-kt);return new at(Tt,ft,At)},ot=g0(23422286),tt=g0(22862342),it=(vt,ft,kt,Tt,At)=>{G(vt.x,vt.y,vt.z,ft.x,ft.y,ft.z,kt,Tt);const Pt=new at;for(let Dt=0;Dt<Math.round(At*_);Dt++){Pt.lerpVectors(vt,ft,ot());const Bt=H0(ot,1).multiplyScalar(I(ot,.85,1.72));D0(i,Pt.x,Pt.y,Pt.z,I(ot,.44,2.62),Dt*2.4,I(ot,-.8,.8),I(ot,.041,.083),Bt)}},Mt=$(1.76,.064,.29),lt=$(1.65,.52,.139),St=$(1.71,.93,.115),Ht=$(1.44,1.34,.136);it(Mt,lt,.026,.019,8),it(lt,St,.019,.014,16),it(St,Ht,.014,.009,25);const Rt=[[Ht,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[Ht,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[St,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[lt,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[vt,ft]of Rt){let kt=vt;for(const[Tt,[At,Pt]]of ft.entries()){const Dt=$(At,Pt,I(ot,.11,.195));it(kt,Dt,.009-.0014*Tt,.006-.001*Tt,Tt===0?19:10);const Bt=$(At+.04,Pt+I(ot,-.07,.054),I(ot,.2,.26));it(Dt,Bt,.003,.001,12);const u0=Pt>1?5:3;for(let Xt=0;Xt<u0;Xt++){const c0=kt.clone().lerp(Dt,(Xt+.5)/u0),[Vt]=S0(J,c0.x,c0.z),Ot=$(Vt+I(tt,-.035,.075),Math.min(1.51,c0.y+I(tt,-.108,.072)),I(tt,.206,.312));it(c0,Ot,.003,.001,29)}kt=Dt}}for(let vt=0;vt<52;vt++){const ft=$(I(ot,1.42,1.95),.07,I(ot,.255,.36)),kt=$(I(ot,1.16,2.17),I(ot,.24,.56),I(ot,.15,.56));it(ft,kt,.007,.002,23)}}{const L=g0(228719),F=g0(228759),Y=new Ho(1,2),J=Y.getAttribute("position"),$=vt=>Math.sign(vt)*Math.pow(Math.abs(vt),.65);for(let vt=0;vt<J.count;vt++){const ft=$(J.getX(vt)),kt=$(J.getY(vt)),Tt=$(J.getZ(vt)),[At,Pt]=rt(Ft,-1.014+.29*ft,-.952+.052*Tt),Dt=.348-.045*ft+.014*Math.sin(7*ft+3*Tt);J.setXYZ(vt,At,.052+(.5+.5*kt)*(Dt-.052),Pt)}Y.computeVertexNormals(),y.push(Y);for(const[vt,ft]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let kt=0;kt<9;kt++){const[Tt,At]=rt(Ft,vt+I(L,-.021,.021),I(L,-.974,-.935)),Pt=kt%3-1,[Dt,Bt]=rt(Ft,vt+I(L,-.038,.043),-.948+Pt*.047+I(L,-.013,.013)),u0=ft+I(L,-.032,.023)-.022*Math.abs(Pt);G(Tt,0,At,Dt,u0,Bt,.003,.001);for(let Xt=0;Xt<3;Xt++)D0(i,Dt,u0,Bt,I(L,.46,1.37),kt*1.84+Xt*2.14,I(L,-.49,.49),I(L,.029,.048),H0(L,2))}const ot=new rn,tt=new at,it=new at,Mt=new at,lt=new at,St=new at,Ht=new Ye,Rt=g0(228764);for(let vt=0;vt<J.count;vt+=3){ot.setFromAttributeAndIndices(J,vt,vt+1,vt+2).getNormal(it);const ft=-it.x*Ft.cx-it.z*Ft.cz,kt=it.x*Ft.ax+it.z*Ft.az,Tt=Math.max(.09,ft,-kt,.87*it.y),At=Math.floor(5400*Math.sqrt(_)*ot.getArea()*Tt+F());for(let Pt=0;Pt<At;Pt++){tt.lerpVectors(ot.a,ot.b,F()).lerp(ot.c,1-Math.sqrt(F()));const Dt=tt.y<.177;if(Dt&&(tt.y<.074||ft<.15))continue;const Bt=Dt?Rt:F;Mt.set(0,1,0),Math.abs(it.y)>.95&&Mt.set(1,0,0),Mt.cross(it).normalize().applyAxisAngle(it,Bt()*6.28).addScaledVector(it,I(Bt,.29,.96)).normalize(),lt.crossVectors(Mt,it).normalize().applyAxisAngle(Mt,I(Bt,-.64,.64)),Ht.makeBasis(lt,Mt,St.crossVectors(lt,Mt));const[u0,Xt]=S0(Ft,tt.x,tt.z),c0=Math.min(I(Bt,.037,.059),.88*(u0+1.356),.88*(-.818-Xt)),Vt=H0(Bt,2).multiplyScalar(I(Bt,.65,1.31)+.48*ee.smoothstep(tt.y,.21,.39));Vt.r*=1.23,Vt.b*=.63,i.add(Ht.scale(St.setScalar(c0)).setPosition(tt),Vt)}}}{const L=g0(23582367),F=g0(21962245),Y=(ft,kt,Tt)=>{const[At,Pt]=rt(Ft,ft,kt);return new at(At,Tt,Pt)},J=ft=>{et(ft.map(([Pt,Dt,Bt,u0])=>{const[Xt,c0]=S0(k0,...rt(Ft,Pt,Dt));return[Xt,c0,Bt,u0]}),ke);const[kt,Tt,At]=ft[ft.length-1];return Y(kt,Tt,At)},$=(ft,kt,Tt,At)=>G(ft.x,ft.y,ft.z,kt.x,kt.y,kt.z,Tt,At,ke);J([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const ot=J([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),tt=J([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),it=J([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),Mt=[[ot,-.862,.51,2.72],[ot,-.96,.73,2.98],[ot,-1.18,.64,3.18],[ot,-1.29,.91,2.92],[ot,-1.33,.37,3.14],[it,-1.13,1.09,3.22],[it,-1.39,.82,3.435],[it,-1.63,.51,3.43],[it,-1.71,1.1,3.16],[it,-1.89,.81,3.448],[tt,-1.66,.56,2.81],[tt,-1.93,.42,3.15],[tt,-2.18,.59,3.01],[tt,-2.12,.88,3.31],[tt,-2.02,1.09,2.94],[tt,-1.99,.56,2.76],[ot,-1.21,.65,2.635],[it,-1.66,.69,3.2],[tt,-1.99,.59,3.3]],lt=new at;for(const[ft,kt,Tt,At]of Mt){const Pt=Y(kt,Tt,At);$(ft,Pt,I(L,.009,.015),.006);for(let Dt=0;Dt<12;Dt++){const Bt=Dt*2.4+I(L,-.44,.44),u0=I(L,.072,.213),Xt=ft.clone().lerp(Pt,I(L,.26,.98)),c0=At+I(L,-.12,.186),Vt=Math.max(Math.min(c0,Xt.y)<2.98?.444:.22,Tt+u0*Math.cos(Bt)),Ot=Y(kt+u0*Math.sin(Bt),Vt,c0);$(Xt,Ot,.004,.002);const r0=ee.smoothstep(c0,2.68,3.49),z0=Math.round(42*_);for(let E0=0;E0<z0;E0++){const F0=Math.sqrt((E0+F())/z0);lt.lerpVectors(Xt,Ot,F0);const T0=r0*F0,Y0=H0(F,F()<.39+.61*T0?2:1).multiplyScalar(I(F,.73,1.48)+T0*1.17);Y0.r*=1.05+.51*T0,D0(i,lt.x,lt.y,lt.z,I(F,.38,2.65)-.29*T0,Bt+2.4*E0,F()*6.28,I(F,.05,.091),Y0)}}}const St=Y(-1.64,.36,3.124),Ht=Y(-1.48,-.05,3.018),Rt=Y(-1.454,-.247,2.862);$(it,St,.014,.011),$(St,Ht,.011,.009),$(Ht,Rt,.009,.008);const vt=g0(21962248);for(const[ft,kt,Tt,At]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const Pt=Y(ft,kt,Tt);$(Rt,Pt,.007,.004);for(let Dt=0;Dt<7;Dt++){const Bt=2.4*Dt,u0=Rt.clone().lerp(Pt,I(vt,.31,.98)),Xt=Y(ft+At*Math.cos(Bt),kt+.038*Math.sin(Bt),Tt+I(vt,-.107,.073));$(u0,Xt,.003,.0015);const c0=Math.round(34*_);for(let Vt=0;Vt<c0;Vt++){lt.lerpVectors(u0,Xt,Math.sqrt((Vt+vt())/c0));const Ot=H0(vt,vt()<.39?2:1).multiplyScalar(I(vt,.73,1.48));D0(i,lt.x,lt.y,lt.z,I(vt,.87,2.73),Bt+Vt*2.4,vt()*6.28,I(vt,.043,.079),Ot)}}}}{const L=g0(21962287),F=g0(22872197),Y=(Rt,vt,ft)=>{const[kt,Tt]=rt(Ft,Rt,-ft);return new at(kt,vt,Tt)},J=(Rt,vt,ft,kt)=>G(Rt.x,Rt.y,Rt.z,vt.x,vt.y,vt.z,ft,kt),$=Y(1.13,.31,.34),ot=Y(1.19,1.39,.27),tt=Y(1.04,1.67,.236),it=Y(.82,2.08,.268);J($,ot,.032,.022),J(ot,tt,.022,.016),J(tt,it,.016,.011);const Mt=[[it,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[it,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[tt,[[.81,1.92],[.69,1.86],[.65,1.61]]],[ot,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[it,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[it,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[tt,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[Rt,vt]of Mt){let ft=Rt;for(const[kt,[Tt,At]]of vt.entries()){const Pt=Y(Tt,At,I(L,.295,.359));J(ft,Pt,.011-.0015*kt,.009-.0014*kt);const Dt=At>2.3?10:4;for(let Bt=0;Bt<Dt;Bt++){const u0=ft.clone().lerp(Pt,(Bt+.5)/Dt),Xt=Y(Tt+I(L,-.018,.098),At+I(L,Math.abs(Tt)<.46?-.01:-.075,.132),I(L,.326,.459));J(u0,Xt,.004,.0018);const c0=new at;for(let Ot=0;Ot<Math.round(9*_);Ot++)c0.lerpVectors(u0,Xt,F()),D0(i,c0.x,c0.y,c0.z,I(F,.42,2.41),Ot*2.4,F()*6.28,I(F,.048,.103),H0(F,1));if(Bt%4===0)continue;const Vt=ln(F);for(let Ot=0;Ot<Math.round(13*_);Ot++)c0.lerpVectors(u0,Xt,I(F,.42,1)),D0(u,c0.x,c0.y,c0.z,F()*6,F()*6,F()*6,I(F,.027,.059),Vt.clone().multiplyScalar(I(F,.65,1.34)))}ft=Pt}}const lt=g0(228741),St=g0(219641),Ht=[[it,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[it,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[tt,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[tt,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[it,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[it,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[it,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[Rt,vt]of Ht){let ft=Rt;for(const[kt,Tt]of vt){const At=Y(kt,Tt,I(lt,.355,.452));J(ft,At,ft===Rt?.016:.01,.007);for(let Pt=0;Pt<8;Pt++){const Dt=ft.clone().lerp(At,(Pt+.5)/8),[Bt]=S0(Ft,Dt.x,Dt.z),u0=I(lt,-.132,.205),Xt=Y(Bt+I(lt,-.094,.094),Math.max(Math.abs(Bt)<.6?2.56:0,Dt.y+u0),I(lt,.367,.592));J(Dt,Xt,.004,.0015);const c0=new at;for(let Vt=0;Vt<Math.round(24*_);Vt++)c0.lerpVectors(Dt,Xt,St()),D0(i,c0.x,c0.y,c0.z,I(St,.32,2.7),Vt*2.4,St()*6,I(St,.046,.091),H0(St).multiplyScalar(I(St,.86,1.72)));if(lt()<.17)for(let Vt=0;Vt<6;Vt++)c0.lerpVectors(Dt,Xt,I(St,.7,1)),D0(u,c0.x,c0.y,c0.z,St()*6,St()*6,St()*6,I(St,.026,.051),ln(St))}ft=At}}}{const L=g0(22872196),F=new Ho(1,7),Y=F.getAttribute("position"),J=ft=>Math.sign(ft)*Math.pow(Math.abs(ft),.58);for(let ft=0;ft<Y.count;ft++){const kt=Y.getX(ft),Tt=Y.getY(ft),At=Y.getZ(ft),Pt=.014*Math.sin(13*kt+9*At+8*Tt),Dt=J(Tt),Bt=.068*Math.sin(5*kt+1.7*At)+.044*Math.cos(8*At-3*kt),u0=.86+.545*Dt+(.5+.5*Dt)*Bt,Xt=ee.smoothstep(Dt,-.96,-.08),c0=ee.smoothstep(u0,.427,.62),Vt=c0*ee.smoothstep(kt,-.14,.75),Ot=1.145+.125*Xt+J(kt)*(.47+.111*Xt+Pt-.055*Dt*Dt)+Vt*(.269-.062*Dt+.026*Math.cos(8*At+4*Tt)),r0=-.56-.04*Xt+J(At)*(.291+.024*Xt+Pt-.052*Dt*Dt)-c0*(.042+.029*Math.max(0,-At))-.026*Vt,[z0,E0]=rt(Ft,Ot,r0);Y.setXYZ(ft,z0,u0,E0)}F.computeVertexNormals(),y.push(F);const $=new at,ot=new at,tt=ft=>{const kt=3*Math.floor(ft()*Y.count/3);$.fromBufferAttribute(Y,kt).lerp(ot.fromBufferAttribute(Y,kt+1),ft()),$.lerp(ot.fromBufferAttribute(Y,kt+2),1-Math.sqrt(ft()))};for(let ft=0;ft<Math.round(4900*_);ft++){if(tt(L),$.y<.522)continue;const kt=ee.smoothstep($.y,.34,1.4),Tt=H0(L,2).multiplyScalar(I(L,.75,1.46)+kt*.69);D0(i,$.x,$.y,$.z,I(L,.12,2.36),ft*2.4,L()*6.28,I(L,.052,.082),Tt)}const it=g0(22872143);for(let ft=0;ft<38;ft++){const kt=.783+.835*(ft+it())/38,Tt=.303*ee.smoothstep(kt,1.4,1.61),[At,Pt]=rt(Ft,kt,I(it,-.909,-.849)),[Dt,Bt]=rt(Ft,kt+Tt+I(it,-.07,.117),I(it,-.995,-.944)),u0=I(it,.524,.736),Xt=.471;G(At,.349,Pt,At,Xt,Pt,.006,.004),G(At,Xt,Pt,Dt,u0,Bt,.004,.002);for(let c0=0;c0<Math.round(37*_);c0++){const Vt=it(),Ot=H0(it,it()<.44?2:0).multiplyScalar(I(it,.82,1.51));D0(l,At+Vt*(Dt-At),Xt+Vt*(u0-Xt),Pt+Vt*(Bt-Pt),I(it,.31,2.24),c0*2.4,it()*6,Math.min(.82*(Xt+Vt*(u0-Xt)-.425),I(it,.043,.079)),Ot)}}const Mt=g0(25402196),lt=g0(21962286);for(let ft=0;ft<340;ft++){tt(lt);const[kt,Tt]=S0(Ft,$.x,$.z);if($.y<.76||kt>.89||Tt>-.51)continue;const[At,Pt]=rt(Ft,Math.max(.592,kt-I(lt,.08,.175)),Tt-.066),Dt=$.y+I(lt,-.018,.131);G($.x,$.y,$.z,At,Dt,Pt,.005,.002);for(let Bt=0;Bt<Math.round(15*_);Bt++){const u0=lt();D0(l,$.x+(At-$.x)*u0,$.y+(Dt-$.y)*u0,$.z+(Pt-$.z)*u0,I(lt,.27,2.1),Bt*2.4,lt()*6,I(lt,.045,.073),H0(lt,2))}if(ft%2)for(let Bt=0;Bt<5;Bt++)D0(l,At,Dt,Pt,lt()*6,Bt*2.4,lt()*6,I(lt,.023,.045),H0(Mt,2))}const St=g0(21962327);for(let ft=0;ft<192;ft++){tt(St);const[kt,Tt]=S0(Ft,$.x,$.z);if($.y<.55||Tt>-.77&&$.y<1.25)continue;const[At,Pt]=rt(Ft,kt+I(St,-.024,.024),Math.max(-1.023,Tt-(Tt<-.77?.044:.016))),Dt=$.y+I(St,.012,.061);G($.x,$.y,$.z,At,Dt,Pt,.004,.002);const Bt=3+Math.floor(St()*4),u0=Tt<-.83&&kt>.89&&Dt>.77&&Dt<1.24&&(kt>1.58||ft%2===0),Xt=Math.abs(kt-.85)<.035&&Dt>1.3&&Dt<1.4&&Tt>-.86&&Tt<-.68||Math.abs(kt-1.71)<.08&&Dt>1.37&&Tt>-.8&&Tt<-.71;for(let c0=0;c0<Bt;c0++){const Vt=I(St,.68,1.25),Ot=u0?new P0(.49*Vt,.63*Vt,.99*Vt):H0(Mt,2).multiplyScalar(Vt);Xt&&Ot.setRGB(.42*Vt,.56*Vt,.95*Vt),D0(u0?v:l,At,Dt,Pt,I(St,.15,2.45),c0*2.4+ft,St()*6.28,I(St,.021,.044),Ot)}}const Ht=g0(22872146),Rt=new G2,vt=new rn;Rt.direction.set(Ft.cx,0,Ft.cz);for(const[ft,kt]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[Tt,At]=rt(Ft,ft+I(Ht,-.036,.051),-1.12);Rt.origin.set(Tt,kt-.052,At);let Pt=1/0;for(let Xt=0;Xt<Y.count;Xt+=3)vt.setFromAttributeAndIndices(Y,Xt,Xt+1,Xt+2),Rt.intersectTriangle(vt.a,vt.b,vt.c,!1,ot)&&(Pt=Math.min(Pt,ot.distanceTo(Rt.origin)));if(!Number.isFinite(Pt))continue;Rt.at(Pt,$);const[Dt,Bt]=rt(Ft,ft,I(Ht,-1.026,-1.011));G($.x,$.y,$.z,Dt,kt,Bt,.0038,.002);for(let Xt=0;Xt<8;Xt++){const c0=(Xt+Ht())*.096,Vt=H0(Ht,2).multiplyScalar(I(Ht,.83,1.38));D0(l,$.x+c0*(Dt-$.x),$.y+c0*(kt-$.y),$.z+c0*(Bt-$.z),I(Ht,.33,2.18),Xt*2.4,Ht()*6,I(Ht,.029,.046),Vt)}const u0=4+Math.floor(4*Ht());for(let Xt=0;Xt<u0;Xt++){const c0=2.4*Xt,Vt=.025*Math.sqrt(Xt/u0),[Ot,r0]=rt(Ft,ft+Vt*Math.cos(c0),-1.036),z0=kt+Vt*Math.sin(c0);G(Dt,kt,Bt,Ot,z0,r0,.0016,.001);const E0=I(Ht,.89,1.38);D0(v,Ot,z0,r0,I(Ht,.69,1.84),I(Ht,-.43,1.44),c0,I(Ht,.016,.027),new P0(.46*E0,.61*E0,1.04*E0))}}}{const L=Ft,F=g0(21962287),Y=g0(2287591),J=new Ho(1,4),$=J.getAttribute("position"),ot=kt=>Math.sign(kt)*Math.pow(Math.abs(kt),.66);for(let kt=0;kt<$.count;kt++){const Tt=$.getX(kt),At=$.getY(kt),Pt=$.getZ(kt),Dt=.018*Math.sin(7*Tt+9*Pt+5*At),Bt=1-.24*ee.smoothstep(At,-.36,.91),[u0,Xt]=rt(L,-1-.035*At+ot(Tt)*(.251+Dt)*Bt,-.43+ot(Pt)*(.134+Dt)*Bt);$.setXYZ(kt,u0,.815+ot(At)*(.462+Dt)-.044*Tt+.028*Pt,Xt)}J.computeVertexNormals(),y.push(J);const tt=J.getAttribute("normal"),it=new at,Mt=new at,lt=new at,St=new at,Ht=new at,Rt=new at,vt=new Ye,ft=new rn;for(let kt=0;kt<$.count;kt+=3){ft.setFromAttributeAndIndices($,kt,kt+1,kt+2),lt.fromBufferAttribute(tt,kt);const Tt=-lt.x*L.cx-lt.z*L.cz,At=.18+.82*ee.smoothstep(Tt,-.45,.68),Pt=Math.floor(ft.getArea()*At*2950*Math.sqrt(_)+F());for(let Dt=0;Dt<Pt;Dt++){if(it.lerpVectors(ft.a,ft.b,F()).lerp(ft.c,1-Math.sqrt(F())),it.y<.458)continue;St.set(0,1,0),Math.abs(lt.y)>.94&&St.set(1,0,0),St.cross(lt).normalize().applyAxisAngle(lt,F()*Math.PI);const Bt=ee.smoothstep(it.y+I(F,-.108,.108),.68,1.32),u0=ee.smoothstep(.55*lt.y+.36*Tt+I(Y,-.42,.42),-.25,.93),Xt=H0(F,2).multiplyScalar(I(F,.58,1.12)+.72*u0+.19*Bt);Xt.r*=1.08+.34*u0,Xt.b*=.61,it.y>1.17&&F()<.1&&Xt.setRGB(.37,.13,.036);for(const c0 of[-1,1]){Ht.copy(St).multiplyScalar(c0).applyAxisAngle(lt,I(Y,-.51,.51)).addScaledVector(lt,I(F,.26,1.08)),Ht.y+=I(F,-.27,.31)+.54*Bt,Ht.normalize(),Rt.crossVectors(Ht,lt).normalize().applyAxisAngle(Ht,I(F,-.78,.78)),vt.makeBasis(Rt,Ht,Mt.crossVectors(Rt,Ht));const Vt=I(F,.03,.051+.007*Bt)*(.93+.18*u0)*ee.smoothstep(it.y,.39,.49);vt.scale(Mt.set(Vt*I(Y,.68,1.05),Vt,Vt)).setPosition(it),l.add(vt,Xt.clone().multiplyScalar(I(F,.64,1.26)))}}}}_t(-138.08,90.62,-137.92,92.25,1.44,.8);for(const L of ih)_t(...L.from,...L.to,L.height,L.depth);for(const{at:[L,F],radius:Y,height:J}of hh){const $=Math.max(2,Math.round((J-Y)/(Y*.4)));for(let ot=0;ot<$;ot++)T(L,Y*.8+(J-Y*1.65)*ot/($-1),F,Y*(.88+.12*Math.sin(Math.PI*(ot+.6)/$)),230,0,i,.085);D.push({x:L,z:F,r:Y*.8})}for(const L of lh)L.pollard?G0(...L.at,L.height,L.crown,!0):Jt(...L.at,L.height,L.crown,L.lean);const Pe=g0(2680);for(const L of zh){const F=new ea(L.path.map($=>new at(...$)));for(let $=0;$<12;$++){const ot=F.getPoint($/12),tt=F.getPoint(($+1)/12);G(ot.x,ot.y,ot.z,tt.x,tt.y,tt.z,.03-$*.0018,.0282-$*.0018)}const[Y,J]=L.out;for(let $=0;$<L.leaves*_;$++){const ot=Math.pow(Pe(),.75),tt=F.getPoint(ot),it=Pe()*Math.PI*2,Mt=L.spread*Math.sqrt(Pe())*(.65+.35*Math.sin(ot*23)),lt=Math.cos(it)*Mt,St=Pe()*Math.min(.42,L.spread*.7),Ht=tt.x-J*lt+Y*St,Rt=tt.y+Math.sin(it)*Mt,vt=tt.z+Y*lt+J*St;Rt<.55||(Pe()<L.pink?D0(u,Ht,Rt,vt,Pe()*6,Pe()*6,Pe()*6,I(Pe,.05,.08),ln(Pe)):D0(i,Ht,Rt,vt,Pe()*6,Pe()*6,Pe()*6,I(Pe,.1,.16),H0(Pe)))}}const Gn=new vc(1,1,2,6),Tn=Gn.getAttribute("position");for(let L=0;L<Tn.count;L++){const F=Math.floor(L/3)/6,Y=Tn.getX(L)*(.54+.65*Math.sin(Math.PI*F))*(1-.98*F**5);Tn.setXYZ(L,Y,F,-.19*F*F+.018*Math.abs(Y))}Gn.computeVertexNormals();const Kn=new wo(Gn,e.fronds);{const L=Vi.find(Mt=>Mt.id==="o13"),F=J0([L.x,L.z],[xt.ax,xt.az]),Y=g0(31692205),J=g0(3170);D.push({x:L.x,z:L.z,r:.3});const $=(Mt,lt)=>{const St=Mt instanceof at,Ht=!St&&lt<.6,Rt=St?34:Ht?44:198,vt=St?.12*lt:.39*lt/Mt.getLength(),ft=Y()*2*Math.PI;for(let kt=0;kt<Rt;kt++){const Tt=kt/Rt,At=(St?1.83:Ht?1.18:2.85)*Tt+I(Y,-.07,.1),Pt=lt*I(Y,.82,1.1)*(.79+.21*Math.sin(Tt*Math.PI)),Dt=new Ye().makeRotationFromEuler(new ri(-At,ft+2.4*kt+Y()*.15,I(Y,-.19,.19),"YXZ"));Dt.scale(new at(Pt*(St?.34:.091),Pt,Pt));const Bt=St?Mt.clone().setY(Mt.y-Tt*vt):Mt.getPointAt(1-Tt*vt);Dt.setPosition(Bt);const u0=St?new P0(.17,.3,.243):new P0(.111,.195,.047);u0.multiplyScalar(I(Y,.72,1.23)*(1.08-.55*Tt)),Kn.add(Dt,u0)}},ot=(Mt,lt)=>{const St=et(Mt.map(([Ht,Rt,vt,ft])=>{const[kt,Tt]=S0(k0,...rt(F,Ht,Rt));return[kt,Tt,vt,ft]}),b);$(St,lt)};ot([[0,0,-.1,.18],[0,.1,.55,.18],[.05,.01,1.52,.15],[.14,-.51,2.68,.12],[.16,-.74,3.65,.084]],1.07),ot([[0,.05,.2,.17],[.04,.04,1.4,.145],[.21,-.18,2.35,.11],[.49,-.15,4.21,.072]],1.09),ot([[.02,.2,-.12,.25],[-.1,.3,.82,.15],[-.38,.24,2.04,.115],[-.63,.05,3.13,.097],[-.74,.02,4.48,.07]],1.26),ot([[.08,.32,-.13,.28],[.18,.55,.72,.17],[.36,1.01,2.05,.115],[.51,1.35,3.24,.09],[.55,1.41,4.38,.078]],1.16),ot([[.01,.4,.09,.21],[-.09,.72,.92,.14],[-.26,1.2,2.02,.104],[-.42,1.58,3.57,.086]],1.19),ot([[-.27,.33,.05,.18],[-.45,.45,.91,.135],[-.48,.62,1.55,.1]],.44);for(const[Mt,lt,St,Ht]of[[-.91,.89,.4,.56],[-.12,1.8,.33,.48]]){const[Rt,vt]=rt(F,Mt,lt);G(Rt,0,vt,Rt,St,vt,.086,.06),$(new at(Rt,St,vt),Ht)}const[tt,it]=Tc;for(const[Mt,lt,St]of[[-.36,.15,.26],[.07,.28,.37],[.55,.33,.39],[.82,.77,.34],[.65,1.22,.37],[.32,1.59,.32],[-.13,1.56,.36],[-.53,1.44,.39],[-.82,1.21,.32],[-.91,.8,.27],[-.7,.56,.27],[.08,.9,.42]]){const[Ht,Rt]=rt(F,Mt,lt),vt=St*.82;R(Ht,vt,Rt,St,.95),w.push(new za(1,12,6).scale(St,.048,St).translate(Ht,0,Rt));for(let ft=0;ft<4300*St*St*(.6+.4*_);ft++){const kt=I(J,-.82,1),Tt=J()*2*Math.PI,At=St*Math.sqrt(1-kt*kt),Pt=Ht+At*Math.sin(Tt),Dt=Rt+At*Math.cos(Tt),Bt=vt+.94*St*kt;if(Math.hypot(Pt-L.x-tt,Dt-L.z-it)<.36)continue;const u0=Math.acos(kt);if(D0(l,Pt,Bt,Dt,u0+I(J,-.64,.64),Tt,J()*6,I(J,.053,.098),H0(J,1)),kt<-.22||J()>.116)continue;const Xt=new at(Pt,Bt,Dt);Xt.y+=.046,Xt.x+=.045*Math.sin(Tt),Xt.z+=.045*Math.cos(Tt),G(Ht+.87*(Pt-Ht),vt+.87*(Bt-vt),Rt+.87*(Dt-Rt),Xt.x,Xt.y,Xt.z,.0028,.0016);for(let c0=0;c0<7;c0++){const Vt=c0?.017:0,Ot=new P0(.9,I(J,.19,.45),I(J,.61,.85));D0(v,Xt.x+Vt*Math.cos(c0),Xt.y+(c0?0:.007),Xt.z+Vt*Math.sin(c0),u0*.61,Tt,J()*.47,.014,Ot)}}}}const Ps=[i.build("leaves"),l.build("hedge-leaves"),h.build("big-leaves"),u.build("bougainvillea"),v.build("flowers"),d.build("fan-palms"),r.build("feather-palms"),f.build("feathery-trees"),m.build("blades"),x.build("lawn-tufts"),g.build("fallen-petals"),z.build("dry-leaves"),k.build("herbs"),wt.build("elena-straps"),Kn.build("north-garden-yucca")];if(p.vertexCount){const L=new B0(p.build(),e.ironBlack);L.castShadow=!0,L.receiveShadow=!0,a.add(L)}for(const L of Ps)L&&a.add(L);const Jn=(L,F,Y)=>{if(!L.length)return;const J=ms(L),$=new B0(J,F);$.castShadow=!0,$.receiveShadow=!0,$.name=Y,a.add($)};return Jn(b,e.bark,"trunks"),S.length&&Jn(S,x1(new P0(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),ke.push(...mt),Jn(ke,x1(new P0(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Jn(A,e.palmBark,"palm-trunks"),Jn(E,e.foliageCore,"hedge-cores"),Jn(y,e.foliageCore,"foliage-cores"),Jn(w,e.soilMound,"soil-mounds"),{group:a,obstacles:D,emitters:P}}function ms(e){const o=[],t=[],n=[],s=[];for(const c of e){const i=(c.index,c),l=o.length/3,h=i.getAttribute("position"),u=i.getAttribute("normal"),v=i.getAttribute("uv");for(let d=0;d<h.count;d++)o.push(h.getX(d),h.getY(d),h.getZ(d)),u?t.push(u.getX(d),u.getY(d),u.getZ(d)):t.push(0,1,0),v?n.push(v.getX(d),v.getY(d)):n.push(0,0);if(i.index)for(let d=0;d<i.index.count;d++)s.push(i.index.getX(d)+l);else for(let d=0;d<h.count;d++)s.push(l+d);c.dispose()}const a=new Vo;return a.setAttribute("position",new Me(o,3)),a.setAttribute("normal",new Me(t,3)),a.setAttribute("uv",new Me(n,2)),a.setIndex(o.length/3>65535?new si(s,1):new ai(s,1)),a.computeBoundingSphere(),a}let Ke=[],Cs=[];function Xo(e,o,t,n,s=28){const a=new ci(e.map(([c,i])=>new je(c,i)),s);return a.translate(o,t,n),a}function Ec(e,o,t=0){for(const n of Fo)if(Yn(n,e,o).d<=n.hw+t)return!0;for(const n of uo)if(bo(n,e,o,t))return!0;return e>Z0.x0-t&&e<Z0.x1+t&&o>Z0.z0-t&&o<Z0.z1+t}function $h(){const e=[];for(const t of Fo)for(const n of y5(t,t.front))e.push([fo(n)]);e.push([fo(ye(k0,-2.6,To+.01,-C0-.3,C0+.3))]);for(const{side:t,bays:n}of sa)for(const s of n)e.push([fo(ye(k0,s-ks/2-.04,s+ks/2+.04,t*(C0+.25),t*(C0+Wa+.12)))]);e.push([fo(ye(k0,Te.a0,Te.a1,-Te.hw,Te.hw))]),e.push([fo(ye(k0,$e.a0-.01,$e.a1+.3,-1.7-.32,$e.hw+.32))]),e.push([fo(ye(Le,-1,zo+1.05,-ge-.3,ge+.3))]),e.push([fo([[Z0.x0,Z0.z0],[Z0.x1,Z0.z0],[Z0.x1,Z0.z1],[Z0.x0,Z0.z1]])]);for(const t of S1)e.push([fo(t)]);e.push([fo(Xc)]),e.push([fo(ye(Na,-.4,4.55,-.6,.6))]),e.push([fo(ye(Ge,-1.2,ko+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([fo(o)]),e}function fo(e){const o=e.map(s=>[s[0],s[1]]),t=o[0],n=o[o.length-1];return(t[0]!==n[0]||t[1]!==n[1])&&o.push([t[0],t[1]]),o}function Br(e,o,t){for(const n of e){if(!We(o,t,n[0]))continue;let s=!1;for(let a=1;a<n.length;a++)We(o,t,n[a])&&(s=!0);if(!s)return!0}return!1}function an(e){return(o,t,n,s,a,c,i)=>{const l=(t+n)/2,h=(s+a)/2,u=e.p[0]+e.d[0]*l+e.n[0]*h,v=e.p[1]+e.d[1]*l+e.n[1]*h;o.obox(u,v,e.d[0],e.d[1],Math.abs(n-t),Math.abs(a-s),c,i)}}function Yh(e,o,t,n,s,a){const c=(r,m)=>[o.p[0]+o.d[0]*r+o.n[0]*m,o.p[1]+o.d[1]*r+o.n[1]*m],i=c(t,.02),l=c(n,.02),h=c(n,a),u=c(t,a),v=s-a*.38;e.awning.quad([i[0],s,i[1]],[u[0],v,u[1]],[h[0],v,h[1]],[l[0],s,l[1]]),e.awning.quad([u[0],v,u[1]],[u[0],v-.2,u[1]],[h[0],v-.2,h[1]],[h[0],v,h[1]]);const d=an(o);for(const r of[t+.05,n-.05])d(e.ironB,r-.01,r+.01,0,a,v-.02,v)}function Xh(e,o,t,n,s){const a=an(o),c=s/2;In(e,a,t,.85,n+.1,n+2.15),a(e.timberDark,t-c,t+c,0,.95,n-.12,n);for(const m of[t-c+.1,t,t+c-.1])a(e.timberDark,m-.05,m+.05,0,.85,n-.3,n-.12);a(e.timber,t-c,t+c,.88,.95,n+.95,n+1);for(let m=t-c+.04;m<=t+c-.03;m+=.12)a(e.ironB,m-.009,m+.009,.9,.92,n,n+.95);for(const m of[-1,1]){a(e.timber,t+m*c-.035,t+m*c+.035,0,.95,n+.95,n+1);for(let f=.08;f<.9;f+=.12)a(e.ironB,t+m*c-.009,t+m*c+.009,f-.009,f+.009,n,n+.95)}const i=(m,f)=>[o.p[0]+o.d[0]*m+o.n[0]*f,o.p[1]+o.d[1]*m+o.n[1]*f],l=n+2.55,h=i(t-c-.15,0),u=i(t+c+.15,0),v=i(t+c+.15,1.15),d=i(t-c-.15,1.15),r=Math.hypot(1.15,.42);e.roof.quadUV([d[0],l-.42,d[1]],[v[0],l-.42,v[1]],[u[0],l,u[1]],[h[0],l,h[1]],[0,0],[s+.3,0],[s+.3,r],[0,r]),e.soffit.quad([h[0],l-.05,h[1]],[u[0],l-.05,u[1]],[v[0],l-.46,v[1]],[d[0],l-.46,d[1]]),a(e.terra,t-c-.15,t+c+.15,1.08,1.15,l-.5,l-.42);for(const m of[-1,1])a(e.timberDark,t+m*(c+.05)-.05,t+m*(c+.05)+.05,0,1.05,l-.5,l-.42),a(e.timberDark,t+m*(c+.05)-.04,t+m*(c+.05)+.04,0,.08,l-1.1,l-.42)}function Zh(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const t=new La(e);return t.colorSpace=Bc,t.anisotropy=4,_0({key:"elena-lion",physical:!0,params:{map:t},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function dc(e,o,t,n,s=e.pane){const a=n-.51,[c,i]=rt(o,t,0);for(const l of[-.077,.077])for(const h of[-.077,.077])N0(e.ironB,o,t+l-.006,t+l+.006,h-.006,h+.006,a,a+.245);if(o===k0){Ke.push(Xo([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],c,a+.202,i));for(const[v,d]of[[.252,.132],[.28,.084],[.345,.019]])Ke.push(new hs(d,.004,6,24).rotateX(Math.PI/2).translate(c,a+v,i));const l=ye(o,t-.074,t+.074,-.074,.074);for(let v=0;v<l.length;v++){const[d,r]=l[v],[m,f]=l[(v+1)%l.length];s.quad([d,a,r],[m,a,f],[m,a+.244,f],[d,a+.244,r])}e.ironB.horizontal(ye(o,t-.083,t+.083,-.083,.083),a+.244,!1);let h=ye(o,t-.09,t+.09,-.09,.09),u=a-.012;for(const[v,d]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const r=ye(o,t-v,t+v,-v,v);for(let m=0;m<4;++m){const f=(m+1)%4;e.ironB.quad([h[m][0],u,h[m][1]],[h[f][0],u,h[f][1]],[r[f][0],a-d,r[f][1]],[r[m][0],a-d,r[m][1]])}h=r,u=a-d}e.ironB.horizontal(h,u,!1)}else N0(e.pane,o,t-.074,t+.074,-.074,.074,a,a+.245);N0(e.ironB,o,t-.09,t+.09,-.09,.09,a-.012,a+.01),Ke.push(Xo([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],c,a+.245,i)),o===k0?Ke.push(Xo([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],c,a-.07,i)):Ke.push(Xo([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],c,a-.07,i))}function Vr(e,o,t,n,s,a,c,i){const l=[o.d[0]*Math.cos(c)*i+o.n[0]*Math.sin(c),o.d[1]*Math.cos(c)*i+o.n[1]*Math.sin(c)],h=o.p[0]+o.d[0]*t+o.n[0]*.03,u=o.p[1]+o.d[1]*t+o.n[1]*.03,v=h+l[0]*(n/2),d=u+l[1]*(n/2),r=[l[0]*i,l[1]*i];e.timber.obox(v,d,r[0],r[1],n,.035,s,s+.06),e.timber.obox(v,d,r[0],r[1],n,.035,a-.06,a);for(const m of[-1,1])e.timber.obox(v+l[0]*m*(n/2-.025),d+l[1]*m*(n/2-.025),r[0],r[1],.05,.035,s,a);for(let m=s+.08;m<a-.08;m+=.055)e.timber.obox(v,d,r[0],r[1],n-.08,.026,m,m+.035)}function Eo(e,o,t,n,s,a,c,i=e.timber){o(i,t,t+.05,c,c+.035,s,a),o(i,n-.05,n,c,c+.035,s,a),o(i,t,n,c,c+.035,s,s+.06),o(i,t,n,c,c+.035,a-.06,a);for(let h=s+.08;h<a-.08;h+=.055)o(i,t+.04,n-.04,c+.005,c+.035-.004,h,h+.035)}function P1(e,o,t,n,s,a,c,i=!1){const l=n/2+.06,h=.016,u=i?-.005:.01;for(let v=t-l+.05;v<=t+l-.04;v+=.105)o(e.ironG,v-h/2,v+h/2,c-h,c,s-.02,a+.02);for(const v of[s+.05,(s+a)/2,a-.05])o(e.ironG,t-l,t+l,c-h*1.4,c+.004,v-.012,v+.012),o(e.ironG,t-l-.01,t-l+.01,u,c,v-.01,v+.01),o(e.ironG,t+l-.01,t+l+.01,u,c,v-.01,v+.01);if(i)for(const v of[t-l,t+l])o(e.ironG,v-.008,v+.008,c-h,c,s-.02,a+.02);else for(let v=s+.2;v<a-.1;v+=.3)o(e.ironG,t-l-.008,t-l+.008,.02,c,v-.008,v+.008),o(e.ironG,t+l-.008,t+l+.008,.02,c,v-.008,v+.008);o(e.painted,t-l-.08,t+l+.08,0,c+.07,a+.03,a+.1),o(e.painted,t-l-.04,t+l+.04,0,c+.04,a+.1,a+.15),o(e.terra,t-l-.05,t+l+.05,0,c+.05,s-.1,s-.03)}function In(e,o,t,n,s,a){const c=n/2,i=.17;o(e.glass,t-c,t+c,-.02,.006,s,a),o(e.painted,t-c-.12,t-c,0,i,s-.02,a+.12),o(e.painted,t+c,t+c+.12,0,i,s-.02,a+.12),o(e.painted,t-c-.12,t+c+.12,0,i,a,a+.12),o(e.painted,t-c-.17,t+c+.17,0,i-.03,a+.12,a+.17),o(e.timberDark,t-.02,t+.02,0,.02,s,a),o(e.timberDark,t-c,t+c,0,.02,s+(a-s)*.62,s+(a-s)*.62+.04),o(e.terra,t-c-.14,t+c+.14,0,i+.07,s-.06,s),o(e.painted,t-c-.1,t+c+.1,0,i-.02,s-.11,s-.06)}function Kh(e,o,t,n,s){const a=n/2,c=2.12,i=s()<.7?e.timber:e.timberDark;o(i,t-a,t+a,-.04,0,0,c);const l=n>1.15?2:1,h=n/l;for(let u=0;u<l;u++){const v=t-a+u*h;for(let d=0;d<3;d++){const r=.18+d*.64;o(i,v+.09,v+h-.09,0,.022,r,r+.52)}o(e.ironB,v+h*(u===0?.85:.15)-.015,v+h*(u===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-a-.09,t-a,-.04,.1,0,c+.09),o(e.timberDark,t+a,t+a+.09,-.04,.1,0,c+.09),o(e.timberDark,t-a-.09,t+a+.09,-.04,.1,c,c+.09),o(e.painted,t-a-.24,t-a-.09,0,.2,0,c+.24),o(e.painted,t+a+.09,t+a+.24,0,.2,0,c+.24),o(e.painted,t-a-.24,t+a+.24,0,.2,c+.09,c+.24),o(e.terra,t-a-.05,t+a+.05,0,.34,0,.11),o(e.ceramic,t+a+.32,t+a+.54,0,.015,1.55,1.72),o(e.coir,t-a+.08,t+a-.08,.36,.86,0,.018),o(e.timberDark,t-a+.06,t+a-.06,.34,.36,0,.02),o(e.painted,t-a-.4,t-a-.32,0,.025,1.18,1.28),o(e.painted,t-a-.385,t-a-.335,0,.012,1.28,2.2),s()<.55&&(o(e.ironG,t+a+.3,t+a+.58,0,.1,1,1.32),o(e.ironB,t+a+.34,t+a+.54,.1,.106,1.24,1.26))}function Ui(e,o,t,n){o(e.painted,t-.13,t+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(e.ironB,t-.1,t+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function Dc(e,o,t,n){o(e.painted,t-.045,t+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(e.ironB,t-.06,t+.06,0,.05,s,s+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,n-.22,n-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function Hi(e,o){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function Jh(e,o,t){const n=an(o),s=(r,m,f=0)=>[o.p[0]+r*o.d[0]+f*o.n[0],m,o.p[1]+r*o.d[1]+f*o.n[1]],a=t?3.01:3.45,c=t?5.035:4.62,i=.1,l=-.17,h=t?.84:.76,u=t?.11:.98,v=u+h+(t?.3:.18),d=(r,m,f,x=f,y=o.H)=>{e.stucco.quadUV(s(m,x),s(r,f),s(r,y),s(m,y),[o.len-m,x],[o.len-r,f],[o.len-r,y],[o.len-m,y])};d(0,o.len,-.02,-.02,a),d(0,u,a),d(u+h,v,a),d(v+h,o.len,a);for(const r of[u,v]){const m=r+h;e.stucco.quad(s(r,a,l),s(r,a),s(r,c),s(r,c,l)),e.stucco.quad(s(m,a),s(m,a,l),s(m,c,l),s(m,c)),n(e.painted,r,m,l,.018,a-.036,a),e.painted.quad(s(r,a-.036),s(r,a-.036,.018),s(m,a-.036,.018),s(m,a-.036));const f=g=>c+4*i*g*(1-g);for(let g=0;g<12;g++){const z=r+h*g/12,k=r+h*(g+1)/12,M=f(g/12),p=f((g+1)/12);d(z,k,M,p),e.stucco.quad(s(z,M,l),s(z,M),s(k,p),s(k,p,l)),e.timberDark.quad(s(k,c-.04,l),s(z,c-.04,l),s(z,M,l),s(k,p,l))}e.glass.quad(s(m,a,l),s(r,a,l),s(r,c-.04,l),s(m,c-.04,l)),n(e.timberDark,r,m,l,-.08,c-.055,c-.024),e.timberDark.quad(s(r,c-.055,l),s(r,c-.055,-.08),s(m,c-.055,-.08),s(m,c-.055,l));for(const g of[r,m-.032])n(e.timberDark,g,g+.032,l,-.08,a,c-.055);const x=t?.385:.345,y=a+.014,w=c-.059;for(const g of[!1,!0]){const z=!t&&g&&r===u?80*Math.PI/180:0,k=Math.cos(z),M=Math.sin(z),p=g?m-.033-x*k:r+.033,b=-.073+x*M,S=(T,q,C)=>s(p+T*k+C*M,q,b-T*M+C*k),[A,,E]=S(0,0,0),D=an({p:[A,E],d:[o.d[0]*k-o.n[0]*M,o.d[1]*k-o.n[1]*M],n:[o.n[0]*k+o.d[0]*M,o.n[1]*k+o.d[1]*M]}),P=g?m-.033:r+.033;for(const T of[y+.12,w-.17])n(e.ironB,P-.011,P+.011,-.092,-.052,T,T+.05);const _=.036,G=(T,q,C,W)=>{D(e.timber,T,q,-.019,.019,C,W),e.timber.quad(S(T,C,-.019),S(T,C,.019),S(q,C,.019),S(q,C,-.019))};G(0,_,y,w),G(x-_,x,y,w);const j=(y+w)/2,R=t?21:11;for(const[T,q]of[[y,y+.05],[j-.03,j+.03],[w-.05,w]])G(_,x-_,T,q);for(const T of[y+.05,j+.03])for(let q=0;q<R;q++){const C=T+.003+q*(t?.0425:.041),W=_,B=x-_;e.timber.quad(S(B,C,.015),S(W,C,.015),S(W,C+.032,-.014),S(B,C+.032,-.014)),e.timberDark.quad(S(W,C,.015),S(B,C,.015),S(B,C+.026,-.014),S(W,C+.026,-.014)),e.timberDark.quad(S(W,C+.026,-.014),S(B,C+.026,-.014),S(B,C+.032,-.014),S(W,C+.032,-.014))}}}}function Qh(e,o){const t=an(o),n=(w,g,z)=>[o.p[0]+w*o.d[0]+z*o.n[0],g,o.p[1]+w*o.d[1]+z*o.n[1]],s=(w,g,z,k,M,p,b)=>{t(w,g,z,k,M,p,b),w.quad(n(g,p,k),n(g,p,M),n(z,p,M),n(z,p,k))},a=2.96,c=5.16,i=o.len-.095,l=w=>o.len-.126*w,h=(w,g,z)=>{const k=_=>[n(0,_,0),n(o.len,_,0),n(l(.945),_,.945),n(0,_,.945)],[M,p,b,S]=k(g),[A,E,D,P]=k(z);w.quad(M,S,b,p),w.quad(A,E,D,P),w.quad(b,S,P,D),w.quad(S,M,A,P),w.quad(p,b,D,E)};h(e.painted,a-.17,a-.025),h(e.terra,a-.025,a),s(e.timberDark,0,i,.77,.895,c,c+.105),s(e.painted,0,i,.79,.946,c+.105,c+.21),s(e.painted,0,i,.93,.967,c+.116,c+.139);const u=[.19,1.31,2.52,i-.19];for(const w of u){s(e.timber,w-.05,w+.05,.78,.88,a,c-.068);for(const[g,z]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(e.timberDark,w-z,w+z,.763,.895,c+g,c+Math.min(0,g+.025))}const v=(w,g)=>{s(e.timber,w,g,.803,.863,a+.845,a+.89),s(e.timber,w,g,.807,.859,a+.055,a+.09);const z=Math.ceil((g-w)/.115);for(let k=1;k<z;k++){const M=w+(g-w)*k/z;t(e.timberDark,M-.012,M+.012,.818,.848,a+.09,a+.845)}};let d=0;for(const w of u)v(d,w-.05),d=w+.05;v(d,i);const r=.99,m=o.H-.09,f=c+.21,x=w=>n(w*o.len/l(r),m-.085,0),y=w=>n(w,f-.085,r);e.soffit.quad(x(0),y(0),y(l(r)),x(l(r)));for(let w=0;w<17;w++){const g=l(r)/17,z=k=>.038*(1-Math.cos(k*Math.PI/3));for(let k=0;k<6;k++){const M=(w+k/6)*g,p=(w+(k+1)/6)*g,b=z(k),S=z(k+1),A=n(M*o.len/l(r),m+b,0),E=n(p*o.len/l(r),m+S,0),D=n(p,f+S,r),P=n(M,f+b,r);e.eaveClay.quad(A,E,D,P);const _=n(M,f+b-.032,r),G=n(p,f+S-.032,r);e.eaveClay.quad(G,_,P,D),e.painted.quad(y(p),y(M),_,G),!w&&!k&&e.painted.quad(y(M),x(M),A,P),w===16&&k===5&&e.painted.quad(x(p),y(p),D,E)}}}function td(e,o,t){const n=an(o),s=o.len;if(s<2.4)return;const a=Math.max(1,Math.floor((s-.6)/2.7)),c=s/a,i=vi.some(({facade:h})=>[o.p,o.q].every(([u,v])=>h.some(([d,r])=>Math.hypot(u-d,v-r)<.001))),l=o.H>4.5;for(let h=0;h<a;h++){const u=c*(h+.5),v=t(),d=v<.62&&t()<.55;if(!i&&v<.62?(In(e,n,u,.8,1,2),d?(Eo(e,n,u-.41,u-.01,1.01,1.99,.03,e.shutterG),Eo(e,n,u+.01,u+.41,1.01,1.99,.03,e.shutterG)):(Eo(e,n,u-.98,u-.56,1.01,1.99,0,e.shutterG),Eo(e,n,u+.56,u+.98,1.01,1.99,0,e.shutterG))):!i&&v<.8&&(In(e,n,u,.5,1.45,1.95),P1(e,n,u,.5,1.45,1.95,.1)),l&&t()<.85){const r=t()<.5;Hi(o.p,o.q)||(In(e,n,u,.8,3.55,4.75),r?(Eo(e,n,u-.98,u-.56,3.56,4.74,0,e.shutterG),Eo(e,n,u+.56,u+.98,3.56,4.74,0,e.shutterG)):(Eo(e,n,u-.41,u-.01,3.56,4.74,.03,e.timber),Eo(e,n,u+.01,u+.41,3.56,4.74,.03,e.timber)))}t()<.3&&Ui(e,n,u+.9,.3)}s>3&&t()<.6&&Dc(e,n,s-.25,o.H)}function ed(e,o,t,n,s){e.stucco.obox(o,t,1,0,.6,.48,n,n+s),e.painted.obox(o,t,1,0,.7,.58,n+s,n+s+.06);for(const a of[-1,1])e.painted.obox(o+a*.24,t,1,0,.1,.4,n+s+.06,n+s+.3);e.terra.obox(o,t,1,0,.8,.66,n+s+.3,n+s+.36),e.roof.obox(o,t,1,0,.74,.6,n+s+.36,n+s+.44)}function od(e,o,t,n){In(e,o,t,.85,n+.1,n+2.15),o(e.painted,t-.85,t+.85,0,.55,n-.1,n),o(e.ironB,t-.85,t+.85,.5,.54,n+.92,n+.96);for(let s=t-.82;s<=t+.83;s+=.11)o(e.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(e.ironB,t-.86,t-.84,0,.54,n+.92,n+.96),o(e.ironB,t+.84,t+.86,0,.54,n+.92,n+.96)}function nd(e,o,t,n,s,a){o(e.ironB,t-.015,t+.015,0,.26,n+.33,n+.36),o(e.ironB,t-.04,t+.04,0,.02,n+.2,n+.42),o(e.lantern,t-.07,t+.07,.17,.31,n,n+.28),o(e.ironB,t-.095,t+.095,.145,.335,n+.28,n+.33),o(e.ironB,t-.05,t+.05,.19,.29,n+.33,n+.38),o(e.ironB,t-.08,t+.08,.16,.32,n-.04,n);const c=a.p[0]+a.d[0]*t+a.n[0]*.24,i=a.p[1]+a.d[1]*t+a.n[1]*.24;s.push({x:c,y:n+.14,z:i,hanging:!1})}function sd(e,o,t,n,s,a){const{at:c,y:i}=c1.lamp,l=i-.12,h=i+.27,u=an(o),v=(p,b,S)=>[o.p[0]+o.d[0]*(c+p)+o.n[0]*b,S,o.p[1]+o.d[1]*(c+p)+o.n[1]*b],[d,,r]=v(0,a,l);u(e.ironB,c-.05,c+.05,0,.025,l-.32,l-.035),u(e.ironB,c-.014,c+.014,.022,a+.012,l-.109,l-.085);const m=[[.018,-.29],[a-.16,-.2],[a-.04,-.13],[a,-.16],[a-.025,-.22],[a-.076,-.2],[a-.056,-.17]].map(([p,b])=>new at(...v(0,p,l+b)));Ke.push(new Da(new ea(m),24,.011,6,!1)),Ke.push(Xo([[.016,0],[.025,.015],[.025,.057],[.044,.079]],d,l-.104,r));const f=new j0,x=(p,b)=>[v(-p,a-p,b),v(p,a-p,b),v(p,a+p,b),v(-p,a+p,b)],y=x(.079,l),w=x(.142,h),g=x(.167,h+.03),z=x(.063,h+.164);for(let p=0;p<4;p++){const b=(p+1)%4;f.quad(y[p],y[b],w[b],w[p]),e.ironB.quad(g[p],g[b],z[b],z[p]);const S=new T2(new at(...y[p]),new at(...w[p]));Ke.push(new Da(S,1,.012,6,!1))}for(const[p,b,S]of[[.092,l-.026,l],[.17,h,h+.03],[.066,h+.164,h+.195]])u(e.ironB,c-p,c+p,a-p,a+p,b,S);Ke.push(Xo([[.035,0],[.034,.01],[.013,.026],[0,.04]],d,h+.195,r));const k=new B0(f.build(),_0({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:qo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));k.name="elena-corner-frost",k.receiveShadow=!0;const M=new B0(Xo([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],d,l,r,12),n.ceramicWhite);M.name="elena-corner-unlit-globe",t.add(k,M),s.push({x:d,y:l+.11,z:r,hanging:!1})}function ad(e,o,t,n){const s=an(o),a=o.len;if(a<1.4)return;const c=Math.max(1,Math.floor((a-.6)/2.5)),i=a/c,l=o.H>4.5;for(let h=0;h<c;h++){const u=i*(h+.5),v=t();if(v<.42?(In(e,s,u,.95,.85,1.95),t()<.6&&(Eo(e,s,u-.46,u-.01,.86,1.94,.008),Eo(e,s,u+.01,u+.46,.86,1.94,.008)),P1(e,s,u,.95,.85,1.95,.26),t()<.5&&Ui(e,s,u+.85,.32)):v<.62?Kh(e,s,u,t()<.5?1:1.4,t):v<.78&&(In(e,s,u,.6,1.25,1.85),P1(e,s,u,.6,1.25,1.85,.12)),o.kind==="pool"&&v<.78&&t()<.6&&Yh(e,o,u-Math.min(1,i*.42),u+Math.min(1,i*.42),2.45,1.15),l&&o.kind==="pool"&&t()<.5)Xh(e,o,u,3.3,Math.min(1.9,i*.8));else if(l){const d=t();if(d<.55){In(e,s,u,.9,3.55,4.85);const r=Ur(t)*1.3+.15,m=Ur(t)*1.3+.15;Vr(e,o,u-.58,.46,3.55,4.85,Math.PI-r,1),Vr(e,o,u+.58,.46,3.55,4.85,m,1)}else d<.75?od(e,s,u,3.3):d<.85&&(In(e,s,u,.9,3.55,4.85),Eo(e,s,u-.46,u-.01,3.56,4.84,.06),Eo(e,s,u+.01,u+.46,3.56,4.84,.06))}h%3===1&&t()<.7&&nd(e,s,Math.min(a-.3,u+i*.5),2.25,n,o)}a>3&&t()<.75&&Dc(e,s,.25,o.H),a>7&&t()<.5&&Dc(e,s,a-.25,o.H)}function Ur(e){return e()}function Hr(e,o){const t=an(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function ia(e,o,t=1){const s=Math.max(.7,Math.min(2.2,t)),a=(.55+s)*.4,c=o.H-.06,i=(m,f)=>[o.p[0]+o.d[0]*m+o.n[0]*f,o.p[1]+o.d[1]*m+o.n[1]*f],l=i(-.05,.55),h=i(o.len+.05,.55),u=i(o.len+.05,-s),v=i(-.05,-s),d=Math.hypot(.55+s,a);e.roof.quadUV([l[0],c,l[1]],[h[0],c,h[1]],[u[0],c+a,u[1]],[v[0],c+a,v[1]],[0,0],[o.len+.1,0],[o.len+.1,d],[0,d]),e.soffit.quad([h[0],c-.05,h[1]],[l[0],c-.05,l[1]],[v[0],c+a-.05,v[1]],[u[0],c+a-.05,u[1]]),e.soffit.quad([l[0],c-.05,l[1]],[h[0],c-.05,h[1]],[u[0],c+a-.05,u[1]],[v[0],c+a-.05,v[1]]);const r=an(o);for(let m=.18;m<o.len-.1;m+=.5)r(e.timberDark,m-.04,m+.04,0,.55-.12,c-.13,c-.05);r(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,c-.12,c-.02),r(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,c-.025,c+.06);{const[m,f]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let x=.1;x<0;x+=.21){const y=new Go(.036,.04,.05,12,1,!1);y.rotateX(Math.PI/2),y.rotateY(Math.atan2(o.n[0],o.n[1])),y.translate(m+o.d[0]*x-o.n[0]*.028,c+.018,f+o.d[1]*x-o.n[1]*.028),Cs.push(y)}}r(e.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,c+a),r(e.terra,-.06,o.len+.06,-s-.12,-s+.1,c+a-.02,c+a+.07),r(e.terra,-.06,o.len+.06,-s-.08,-s+.06,c+a+.07,c+a+.12);for(const m of[-.05,o.len+.05]){const f=i(m,.55),x=i(m,-s);e.stucco.quad([f[0],c-.05,f[1]],[x[0],c-.05,x[1]],[x[0],c+a-.03,x[1]],[f[0],c-.03,f[1]]),e.stucco.quad([f[0],c-.03,f[1]],[x[0],c+a-.03,x[1]],[x[0],c-.05,x[1]],[f[0],c-.05,f[1]])}}function Qn(e,o,t,n,s,a,c,i){const l=new Fn;l.moveTo(-t,n),l.lineTo(-a,n),l.lineTo(-a,c),l.absarc(0,c,a,Math.PI,0,!0),l.lineTo(a,n),l.lineTo(t,n),l.lineTo(t,s),l.lineTo(-t,s),l.lineTo(-t,n);const h=new as(l,{depth:i,bevelEnabled:!1,curveSegments:28}),[u,v]=rt(e,o,0),d=new Ye().makeBasis(new at(e.az,0,-e.ax),new at(0,1,0),new at(e.ax,0,e.az));return d.setPosition(u,0,v),h.applyMatrix4(d),h}function N0(e,o,t,n,s,a,c,i){const[l,h]=rt(o,(t+n)/2,(s+a)/2);e.obox(l,h,o.ax,o.az,n-t,a-s,c,i)}function cd(e){const o=new j0,t=new oo;t.name="architecture";const n=new j0,s={stucco:new j0,painted:new j0,glass:new j0,timber:new j0,timberDark:new j0,ironG:new j0,ironB:new j0,terra:new j0,eaveClay:new j0,roof:new j0,lantern:new j0,ceramic:new j0,rubber:new j0,soffit:new j0,pane:new j0,awning:new j0,shutterG:new j0,coir:new j0,hose:new j0},a=[],c=[],i=[],l=[],h=J0(Re.origin,Re.along),u=[];Ke=[],Cs=[];const v=$h();for(const O of vl)v.push([fo(O)]);v.push([fo(Rh)]);const d=_a.filter(O=>!O.passage||O.passage==="Calle Elena covered walkway").map(O=>[fo(O.ring),...O.holes.map(fo)]);let r=[];try{r=uc.difference(uc.union(d[0],...d.slice(1)),...v)}catch(O){console.warn("pilot: clipping failed",O),r=d.map(X=>X)}const m=(O,X)=>{for(const K of _a)if(We(O,X,K.ring)){const et=ts(K.id)/4294967296;return K.floors>=2?5.75+et*.5:K.floors===1?3.15+et*.3:2.6}return 5.9};for(const O of r){const X=O[0];if(Math.abs(mo(X))<1.5)continue;let K=0,et=0;for(const It of X)K+=It[0],et+=It[1];K/=X.length,et/=X.length;let mt=m(K,et);if(!We(K,et,X)){const It=X[0],bt=X[1];mt=m((It[0]+bt[0])/2+.01,(It[1]+bt[1])/2+.01)}s.stucco.seed=ts(String(K.toFixed(1)))%997/997;const Z=g0(ts(K.toFixed(1)+"/"+et.toFixed(1)))()<.62,ut=O.map((It,bt)=>{const zt=It.slice(0,-1),Gt=mo(zt);return(bt===0?Gt>0:Gt<0)?zt:zt.slice().reverse()});for(const It of ut)for(let bt=0;bt<It.length;bt++){const zt=It[bt],Gt=It[(bt+1)%It.length],Yt=Gt[0]-zt[0],Lt=Gt[1]-zt[1],s0=Math.hypot(Yt,Lt);if(s0<.05)continue;const o0=[Yt/s0,Lt/s0],Ut=[o0[1],-o0[0]],[t0,w0]=S0(He,(zt[0]+Gt[0])/2,(zt[1]+Gt[1])/2),x0=t0>-2&&t0<32&&Math.abs(w0)<12?n:s.stucco,V0=Hi(zt,Gt),G0=Ni(zt,Gt),Jt=Wh(zt,Gt);Jt?Ch(s,{p:zt,d:o0,n:Ut,len:s0,H:mt},Jt,c):V0?Jh(s,{p:zt,d:o0,n:Ut,len:s0,H:mt},V0==="loggia"):G0!=="traced"&&x0.quad([Gt[0],-.02,Gt[1]],[zt[0],-.02,zt[1]],[zt[0],mt,zt[1]],[Gt[0],mt,Gt[1]],0,-.02);const a0=(zt[0]+Gt[0])/2+Ut[0]*.5,p0=(zt[1]+Gt[1])/2+Ut[1]*.5;if(gl(a0,p0))continue;let h0="back";for(const Wt of Fo)Yn(Wt,a0,p0).d<Wt.front+.6&&(h0="lane");a0>Z0.x0&&a0<Z0.x1&&p0>Z0.z0&&p0<Z0.z1&&(h0="pool");{const Wt=p0>68?Sc:zc,Kt=Wt[0]-a0,e0=Wt[1]-p0,y0=Math.hypot(Kt,e0);h0==="back"&&y0<30&&(Kt*Ut[0]+e0*Ut[1])/y0>.55&&s0>2.5&&(h0="pool")}const m0=bo(uo[0],a0,p0,.6)||bo(uo[1],a0,p0,.8)||bo(uo[3],a0,p0,.8);m0&&(h0="back");const q0=X2(a0,p0)||G0==="traced"?Yo([...Object.values(s).map(Wt=>Wt.idx),Ke,Cs,c]):void 0,st={p:zt,q:Gt,d:o0,n:Ut,len:s0,H:mt,kind:h0};let _t=.2;{const Wt=(zt[0]+Gt[0])/2,Kt=(zt[1]+Gt[1])/2;for(;_t<8&&We(Wt-Ut[0]*_t,Kt-Ut[1]*_t,X);)_t+=.2}if(h0==="back"&&!m0&&It===ut[0]&&s0>2.4){const Wt=(zt[0]+Gt[0])/2+Ut[0]*1.6,Kt=(zt[1]+Gt[1])/2+Ut[1]*1.6;let y0=Wt>va.x0-12&&Wt<va.x1+12&&Kt>va.z0-12&&Kt<va.z1+12&&!Br(r,Wt,Kt);for(const de of uo)bo(de,Wt,Kt,.6)&&(y0=!1);y0&&td(s,st,g0(ts("b"+zt[0].toFixed(2)+","+zt[1].toFixed(2))))}if(h0==="lane"||h0==="pool"){const Wt=g0(ts(zt[0].toFixed(2)+","+zt[1].toFixed(2))),Kt=Jt?Yo([...Object.values(s).map(e0=>e0.idx),Ke,c]):void 0;ad(s,st,Wt,c),Kt==null||Kt(),Wt()<.35&&s0>2&&i.push({p:zt,q:Gt,n:Ut,top:Math.min(mt,3.2),hidden:!!Jt})}bt<0||It!==ut[0]||(G0?Hr(s,st):Z||h0==="lane"||h0==="pool"?s0>.8&&ia(s,st,_t/2-.05):V0==="loggia"?Qh(s,st):s0>.3&&Hr(s,st)),q0==null||q0()}if(Z&&Math.abs(mo(X))>28&&We(K,et,X)){const It=g0(ts("ch"+K.toFixed(1))),bt=K+(It()-.5)*1.5,zt=et+(It()-.5)*1.5;We(bt,zt,X)&&ed(s,bt,zt,mt-.1,1.7+It()*.5)}try{s.painted.horizontal(ut[0],mt,!0,void 0,ut.slice(1))}catch{}}const f=k0,x=6.15,y=To;s.painted.horizontal(ye(f,0,y,-C0-.26,C0+.26),Pn,!1),N0(s.stucco,f,0,y,-C0-.3,C0+.3,Pn,x);const{risers:w,rampLength:g,rampAcross:z}=to.level,k=(O,X,K,et)=>{const mt=ye(f,O,X,K,et);for(let Z=0;Z<4;Z++){const[ut,It]=mt[Z],[bt,zt]=mt[(Z+1)%4];s.terra.quad([ut,0,It],[ut,M0,It],[bt,M0,zt],[bt,0,zt])}s.terra.horizontal(mt,0,!1)};k(w[2]+.04,y,-C0,z[0]),k(to.level.rampLength,y,z[0],C0),k(Te.a0,Te.a1,-Te.hw,Te.hw);const M=M0/w.length;for(let O=0;O<2;O++){const X=w[O];N0(s.painted,f,X,w[O+1],-C0,z[0],0,(O+1)*M-.03),N0(s.terra,f,X+.04,w[O+1],-C0,z[0],(O+1)*M-.03,(O+1)*M),N0(s.painted,f,X,X+.04,-C0,z[0],(O+1)*M-.03,(O+1)*M+.004)}N0(s.painted,f,w[2],w[2]+.04,-C0,z[0],0,M0+.004);{const O=z[0],X=C0,K=rt(f,0,O),et=rt(f,0,X),mt=rt(f,g,O),Z=rt(f,g,X);s.rubber.quad([K[0],.005,K[1]],[et[0],.005,et[1]],[Z[0],M0,Z[1]],[mt[0],M0,mt[1]]),s.painted.quad([K[0],0,K[1]],[mt[0],0,mt[1]],[mt[0],M0,mt[1]],[K[0],.005,K[1]])}const p=[];p.push(Qn(f,-.3,C0+.3,0,x,C0-.05,1.72,.3)),p.push(Qn(f,y-.3,C0+.3,M0-.01,x,1.15,M0+1.42,.32));for(const[O,X]of[[y-.36,y-.3],[y+.02,y+.08]])for(const K of[-1,1]){const et=K<0?-C0:1.15,mt=K<0?-1.15:C0;N0(s.painted,f,O,X,et,mt,M0+1.37,M0+1.45),s.painted.horizontal(ye(f,O,X,et,mt),M0+1.37,!1)}for(const O of[-1,1])N0(s.painted,f,y-.36,y+.08,O*1.15-.04,O*1.15+.04,M0+1.37,M0+1.45);for(const O of[-1,1])N0(s.painted,f,-.36,-.28,O*(C0-.05),O*(C0+.3),1.67,1.75);const b=Te;N0(s.stucco,f,b.a0,b.a1+.3,-b.hw-.3,-b.hw,0,3.4);const S=(O,X,K,et,mt,Z,ut)=>{const It=mt>0?Math.min(K,b.a1-.205):K;N0(O,f,X,It,b.hw-mt,b.hw-et,Z,ut),Z>0&&O.horizontal(ye(f,X,It,b.hw-mt,b.hw-et),Z,!1)},A=.165;S(s.stucco,b.a0,b.a1+.3,-.3,-A,0,3.4);let E=b.a0;for(const[O,X,K,et]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const mt=O-X,Z=O+X;S(s.stucco,E,mt,-A,0,0,3.4),S(s.terra,mt,Z,-A,0,0,M0+.04);const ut=new Fn;ut.moveTo(-X,K),ut.quadraticCurveTo(0,K+2*et,X,K),ut.lineTo(X,3.4),ut.lineTo(-X,3.4),ut.closePath();const It=new as(ut,{depth:A,bevelEnabled:!1,curveSegments:16}),[bt,zt]=rt(f,O,b.hw);It.applyMatrix4(new Ye().makeBasis(new at(f.ax,0,f.az),new at(0,1,0),new at(f.cx,0,f.cz)).setPosition(bt,0,zt)),p.push(It);for(let Gt=0;Gt<8;Gt++){const Yt=1.38+.084*Gt;S(s.ceramic,O-.04,O+.04,-A,-A+.012,Yt,Yt+.081)}E=Z}S(s.painted,11.4,12.16,0,.07,2.52,2.63),S(s.painted,11.36,12.17,0,.1,2.63,2.68),S(s.stucco,E,12.33,-A,0,0,3.4),S(s.stucco,12.71,b.a1+.3,-A,0,0,3.4),S(s.stucco,12.33,12.71,-A,0,0,.82),S(s.stucco,12.33,12.71,-A,0,2.46,3.4),S(s.timberDark,12.33,12.71,-A,-.12,.82,2.46),P1(s,S,12.52,.38,.85,2.43,.095,!0);const D=da.opening/2+da.pierWidth/2,P=.075,_=D-da.pierWidth/2,G=(_+P)/2,j=M0+2,R=j-M0-.06,T=R/2,q=b.a1;for(const O of[-D,0,D]){const X=O===0?P:da.pierWidth/2;N0(s.painted,f,q-.13,q+.13,O-X,O+X,M0,j),N0(s.painted,f,q-.17,q+.17,O-X-.04,O+X+.04,j-.055,j)}const C=(O,X,K,et,mt,Z)=>{const ut=It=>{const bt=Math.abs(It),zt=bt<et?bt/et:1+(bt-et)/(K-et);return mt+Z*(.74-.26*Math.cos(zt*Math.PI))};for(const It of[!1,!0]){const bt=new Fn,zt=It?.36:.28;bt.moveTo(-K,It?ut(-K)-.044:mt);for(let s0=1;s0<=24;s0++){const o0=K*(s0/12-1);bt.lineTo(o0,It?ut(o0)-.044:mt)}for(let s0=24;s0>=0;s0--){const o0=K*(s0/12-1);bt.lineTo(o0,ut(o0)-(It?0:.044))}bt.closePath();const Gt=new as(bt,{depth:zt,bevelEnabled:!1}),[Yt,Lt]=rt(f,O-zt/2,X);Gt.applyMatrix4(new Ye().makeBasis(new at(-f.cx,0,-f.cz),new at(0,1,0),new at(f.ax,0,f.az)).setPosition(Yt,0,Lt)),p.push(Gt)}};C(q,0,b.hw,G,j,.16);for(const O of[-1,1]){const X=O*G,K=(_-P)/2,et=X-.0425,mt=X+.0425,Z=j+.014;N0(s.ironB,f,q-.151,q-.138,et,mt,Z,Z+.08),s.ironB.horizontal(ye(f,q-.151,q-.138,et,mt),Z,!1);const ut=(zt,Gt,Yt,Lt)=>N0(s.ironB,f,q-Gt,q+Gt,X+zt-Gt,X+zt+Gt,M0+Yt,M0+Lt);for(const zt of[-1,1]){ut(zt*(K-.02),.019,.05,R);const Gt=zt*(K-.02)*.63;ut(Gt,.011,.05,T-.042),ut(Gt,.011,T+.042,R);const[Yt,Lt]=rt(f,q,X+Gt),s0=new hs(.045,.01,6,16);s0.rotateY(Math.atan2(-f.cz,f.cx)).translate(Yt,M0+T,Lt),Ke.push(s0),ut(zt*(K-.02)*.31,.009,.05,R);for(const o0 of[-1,1]){const Ut=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([t0,w0])=>{const[x0,V0]=rt(f,q,X+zt*t0);return new at(x0,M0+T+o0*w0,V0)});Ke.push(new Da(new ea(Ut),14,.007,5,!1))}}ut(0,.01,.05,R);const It=X+O*(K-.02),bt=X-O*(K-.055);N0(s.ironB,f,q-.041,q+.029,bt-.05,bt+.05,M0+T-.15,M0+T+.025);for(const zt of[.17,R-.405]){N0(s.ironB,f,q-.031,q+.031,It-.049,It+.049,M0+zt,M0+zt+.045);const[Gt,Yt]=rt(f,q-.028,It);Ke.push(Xo([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],Gt,M0+zt-.02,Yt,10))}for(const zt of[.05,R-.045])N0(s.ironB,f,q-.034,q+.034,X-K,X+K,M0+zt,M0+zt+.045)}const W=$e,B=M0+2.25;for(const O of[-1,1]){const X=(mt,Z,ut,It,bt,zt,Gt)=>N0(mt,f,Z,ut,O>0?It:-bt,O>0?bt:-It,zt,Gt);X(s.stucco,W.a0,W.a1+.3,W.hw,W.hw+.3,0,B),X(s.painted,W.a0,W.a1+.3,W.hw-.04,W.hw+.34,B,B+.07),X(s.painted,W.a0+.3,W.a1-.3,W.path,W.path+.1,M0,M0+.16);const K=rt(f,O>0?W.a0+.4:W.a1-.4,O*W.hw),et=rt(f,O>0?W.a1-.4:W.a0+.4,O*W.hw);i.push({p:K,q:et,n:[-f.cx*O,-f.cz*O],top:B+.05});for(let mt=W.a0+.6;mt<W.a1-.4;mt+=.6){const[Z,ut]=rt(f,mt,O*(W.path+W.hw)/2+O*.05);l.push({x:Z,z:ut,nx:f.cx*O,nz:f.cz*O,width:W.hw-W.path-.12,lane:"garden",s:mt})}}for(const O of[-1,1]){const X=(mt,Z,ut,It,bt,zt,Gt)=>N0(mt,f,Z,ut,O>0?It:-bt,O>0?bt:-It,zt,Gt);X(s.stucco,b.a0,b.a1+.3,b.hw,b.hw+.3,3.4,6.14),X(s.painted,b.a0,b.a1+.32,b.hw-.025,b.hw+.32,6.14,6.22),X(s.stucco,b.a1+.1,b.a1+.3,b.hw+.3,W.hw,0,6.14),X(s.painted,b.a1+.08,b.a1+.32,b.hw+.32,W.hw,6.14,6.22),X(s.stucco,W.a0,W.a1+.3,W.hw,W.hw+.3,B+.07,6.14),X(s.painted,W.a0,W.a1+.3,W.hw-.025,W.hw+.32,6.14,6.22);const K=b.a1-(O>0?.98:1.38),et=O>0?3.63:3.82;X(s.timberDark,K-.44,K+.44,b.hw-.055,b.hw,et,5.25);for(let mt=0;mt<2;mt++){const Z=K-.395+.405*mt;X(s.shutterG,Z,Z+.385,b.hw-.071,b.hw-.055,et+.04,5.21)}X(s.terra,K-.5,K+.5,b.hw-.2,b.hw,et-.065,et),s.painted.horizontal(ye(f,K-.5,K+.5,O*b.hw,O*(b.hw-.2)),et-.065,!1);for(let mt=-4;mt<=4;mt++)X(s.ironB,K+mt*.11-.009,K+mt*.11+.009,b.hw-.168,b.hw-.15,et,et+.88);X(s.ironB,K-.46,K+.46,b.hw-.18,b.hw-.14,et+.88,et+.915);for(const mt of[K-.46,K+.44])X(s.ironB,mt,mt+.02,b.hw-.14,b.hw,et+.88,et+.915)}{const K=(et,mt,Z,ut,It,bt)=>N0(et,f,27.85-ut,27.85+ut,-.52+mt,-.52+Z,It,bt);for(const et of[-1,1]){const mt=et*.575;K(s.painted,Math.min(.99*et,1.54*et),Math.max(.99*et,1.54*et),.14,0,2.56);for(let Z=-3;Z<=3;Z++){const ut=mt+Z*.135;K(s.ironB,ut-.013,ut+.013,.017,.04,2.3)}for(const Z of[.04,2.26])K(s.ironB,mt-.415,mt+.415,.021,Z,Z+.04);if(et<0)for(let Z=0;Z<6;Z++){const ut=mt-.405+Z*.135;N0(s.timber,f,27.85+.028,27.85+.075,-.52+ut,-.52+ut+.133,0,2.3)}}K(s.painted,-.16,.16,.14,0,2.3),K(s.painted,-.99,.99,.14,2.3,2.56),C(27.85,-.52,1.27,.575,2.56,.16),N0(s.painted,f,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),N0(s.stucco,f,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const H=_a.find(O=>O.id==="6265201UF1366N_part2");if(H){const[O,X]=[...H.ring].sort((o0,Ut)=>S0(f,...o0)[0]-S0(f,...Ut)[0]).slice(0,2).sort((o0,Ut)=>S0(f,...o0)[1]-S0(f,...Ut)[1]),K=X[0]-O[0],et=X[1]-O[1],mt=Math.hypot(K,et),Z=mt/2,ut=J0([(O[0]+X[0])/2,(O[1]+X[1])/2],[et,-K]),It=(o0,Ut,t0,w0,x0,V0,G0)=>N0(o0,ut,Ut,t0,w0,x0,V0,G0),bt=2.17,zt=1.08,Gt=4.22,Yt=5.7,Lt=6.06,s0=2.2;p.push(Qn(ut,0,Z,0,Gt,zt,bt,.32)),It(s.stucco,.32,s0,-Z,Z,bt+zt,Lt),s.soffit.horizontal(ye(ut,.32,s0,-zt,zt),bt+zt,!1),It(s.painted,0,.32,-Z,Z,Yt,Lt),It(s.painted,-.035,.32,-.083,.083,Gt,Yt),It(s.painted,-.055,0,-Z,Z,Yt,Yt+.07),It(s.painted,-.052,0,-Z,Z,Gt-.1,Gt),It(s.ironB,-.065,0,-.054,.054,3.55,3.92),It(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),It(s.pane,-.342,-.158,-.092,.092,3.51,3.83),It(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),It(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const o0 of[-.092,.092])It(s.ironB,-.353,-.329,o0-.012,o0+.012,3.51,3.83);for(const o0 of[-1,1]){const Ut=(t0,w0,x0,V0,G0,Jt,a0)=>It(t0,w0,x0,o0>0?V0:-G0,o0>0?G0:-V0,Jt,a0);Ut(s.stucco,.32,s0,zt,Z,0,bt+zt),Ut(s.painted,0,.32,Z-.16,Z,Gt,Yt),Ut(s.timberDark,.12,.32,.083,Z-.16,Gt,Yt);for(let t0=0;t0<3;t0++){const w0=(Z-.3)/3,x0=.12+t0*w0;if(t0===2){Ut(s.timberDark,.065,.12,x0,x0+w0-.035,Gt+.06,Yt-.065);for(let V0=0;V0<18;V0++){const G0=Gt+.092+.074*V0;Ut(s.timber,.043,.065,x0+.023,x0+w0-.058,G0,G0+.042)}}else Ut(s.glass,.1,.12,x0,x0+w0-.035,Gt+.06,Yt-.065);t0<2&&Ut(s.timberDark,.085,.1,x0,x0+w0-.035,Gt+.67,Gt+.703)}}for(const o0 of[-1,1]){const Ut=o0<0?-Z+.16:.083,t0=o0<0?-.083:Z-.16;It(s.painted,-.075,.12,Ut,t0,Gt,Gt+.045),s.painted.horizontal(ye(ut,-.075,0,Ut,t0),Gt,!1)}for(let o0=0;o0<16;o0++){const[Ut,t0]=rt(ut,-.589,(o0-7.5)*mt/16),w0=new hs(.074,.012,5,9,Math.PI);w0.rotateY(Math.atan2(-ut.cz,ut.cx)).translate(Ut,Lt-.081,t0),Cs.push(w0)}ia(s,{p:X,d:[-ut.cx,-ut.cz],n:[-ut.ax,-ut.az],len:mt,H:Lt},1.7)}N0(s.painted,f,W.a1-.032,W.a1+.232,-1.7,W.hw,B,B+.055),k(W.a0,W.a1+.3,-1.7,W.hw),N0(s.painted,f,W.a1,W.a1+.2,-1.7,W.hw,M0,B),i.push({p:rt(f,b.a0+.2,b.hw),q:rt(f,b.a1-.2,b.hw),n:[-f.cx,-f.cz],top:3.4}),i.push({p:rt(f,b.a1-.2,-b.hw),q:rt(f,b.a0+.2,-b.hw),n:[f.cx,f.cz],top:3.4});const N=[],V=[],U=new j0,Q=new j0,ct=(O,X,K,et)=>{const[mt,Z]=rt(f,O,X),ut=new at(-Math.sign(X)*f.cx,0,-Math.sign(X)*f.cz),It=new On().setFromUnitVectors(new at(0,1,0),ut),bt=Xo([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);N.push(bt.applyQuaternion(It).translate(mt,M0+K,Z)),N.push(new za(et,14,10).translate(mt+.045*ut.x,M0+K,Z+.045*ut.z))};for(const{side:O,along:X,width:K,height:et,bays:mt}of sa){const Z=(Lt,s0,o0,Ut,t0,w0,x0)=>N0(Lt,f,s0,o0,O*C0-Math.max(O*Ut,O*t0),O*C0-Math.min(O*Ut,O*t0),M0+w0,M0+x0),ut=X-K/2,It=X+K/2,bt=6.55,zt=ks/2,Gt=mt[0]-zt,Yt=mt[1]+zt;for(const[Lt,s0]of[[0,Gt],[mt[0]+zt,ut-.1],[It+.1,mt[1]-zt],[Yt,bt-.44],[bt+.44,y]])Z(s.painted,Lt,s0,-Wa-.06,0,-M0,2.65);Z(U,Gt,Yt,-.025,.016,-.04,en),Z(s.painted,ut-.1,It+.1,-.3,0,et+.08,2.65),s.painted.horizontal(ye(f,ut-.1,It+.1,O*C0,O*(C0+.27)),M0+et+.08,!1),Z(s.terra,ut-.1,It+.1,-.26,-.025,0,en);for(const Lt of mt){const s0=Lt-zt,o0=Lt+zt,Ut=Wa,t0=en;Z(s.terra,s0,o0,-Ut-.04,-.025,0,t0);const w0=new Fn;w0.moveTo(-zt,2.1),w0.quadraticCurveTo(0,2.32,zt,2.1),w0.lineTo(zt,2.65),w0.lineTo(-zt,2.65),w0.closePath();const x0=new as(w0,{depth:Ut+.05,bevelEnabled:!1,curveSegments:18}),[V0,G0]=rt(f,Lt,O*C0+Math.min(O,0)*(Ut+.05));x0.applyMatrix4(new Ye().makeBasis(new at(f.ax,0,f.az),new at(0,1,0),new at(f.cx,0,f.cz)).setPosition(V0,M0,G0));const Jt=new B0(x0,e.painted);Jt.castShadow=Jt.receiveShadow=!0,t.add(Jt);const a0=O>0&&Lt===mt[1],p0=a0?s.timberDark:s.timber,h0=(m0,A0,q0,st,_t,Wt,Kt)=>Z(m0,Lt+A0,Lt+q0,st-Ut,_t-Ut,t0+Wt,t0+Kt);h0(s.timberDark,-zt,zt,-.07,-.015,0,2.14),h0(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const m0 of[-1,1])h0(s.timberDark,m0*.438-.023,m0*.438+.023,-.016,.036,0,2.045),h0(p0,m0*.373-.036,m0*.373+.036,.007,.026,.02,1.98);for(const m0 of[.02,.82,1.9])h0(p0,-.34,.34,.007,.026,m0,m0+.08);for(let m0=0;m0<6;m0++){const A0=-.33+m0*.11,q0=p0.seed;for(const[st,_t]of[[.1,.82],[.9,1.9]])a0&&(p0.seed=-(_t-st)),h0(p0,A0,A0+.106,.008,.017,st,_t);p0.seed=q0}h0(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const m0 of[-.11,0,.11]){const[A0,q0]=rt(f,Lt+m0,O*(C0+Ut-.034));V.push(new Go(.011,.011,.36,10).translate(A0,M0+t0+1.36,q0));for(const Kt of[1.19,1.53]){const[e0,y0]=rt(f,Lt+m0,O*(C0+Ut-.023));Ke.push(new za(.017,10,6).translate(e0,M0+t0+Kt,y0))}const[st,_t]=rt(f,Lt,O*(C0+Ut-.051)),Wt=new On().setFromUnitVectors(new at(0,1,0),new at(f.ax,0,f.az));V.push(new Go(.01,.01,.36,10).applyQuaternion(Wt).translate(st,M0+t0+1.36+m0,_t))}if(ct(Lt-.32,O*(C0+Ut-.025),t0+.86,.03),a0)Z(s.terra,Lt-.307,Lt+.307,-.82,-.203,t0,t0+.004);else{Z(s.painted,Lt-.37,Lt+.37,-.82,-.14,t0,t0+.004);const m0=(A0,q0)=>{const st=O*(C0+q0);Q.horizontal(ye(f,A0-.035,A0+.035,st-.035,st+.035),M0+t0+.006,!0,(_t,Wt)=>{const[Kt,e0]=S0(f,_t,Wt);return[.5-O*(Kt-A0)/.07,.5+O*(e0-st)/.07]})};for(let A0=0;A0<10;A0++)m0(Lt+(A0-4.5)*.073,.18);for(const A0 of[-1,1])for(let q0=1;q0<=8;q0++)m0(Lt+A0*.3285,.18+q0*.073)}Z(s.coir,Lt-.29,Lt+.29,-.81,-.22,t0+.004,t0+.019),Z(s.painted,s0,s0+.022,-.46,-.38,1.16,1.25)}Z(s.timberDark,ut-.1,It+.1,-.25,-.19,en,et+.08);for(const Lt of[ut-.1,It])Z(s.timberDark,Lt,Lt+.1,-.19,-.135,en,et),Z(s.timber,Lt+.016,Lt+.084,-.135,-.128,en,et);Z(s.timberDark,ut-.1,It+.1,-.19,-.135,et,et+.08),Z(s.timber,ut-.084,It+.084,-.135,-.128,et,et+.064);for(const Lt of[ut,X]){const s0=Lt+K/2;Z(s.timberDark,Lt+.004,s0-.004,-.19,-.16,en+.004,et);for(const[o0,Ut]of[[.12,.79],[.9,et-.1]]){const t0=(x0,V0)=>{const G0=Lt+.06+x0,Jt=s0-.06-x0,a0=o0+x0,p0=Ut-x0,h0=(A0,q0)=>{const[st,_t]=rt(f,A0,O*(C0+V0));return[st,M0+q0,_t]},m0=[h0(G0,a0),h0(Jt,a0),h0(Jt,p0),h0(G0,p0)];return O===1?m0.reverse():m0};let w0=t0(0,.16);for(const[x0,V0]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const G0=t0(x0,V0);for(let Jt=0;Jt<4;++Jt){const a0=(Jt+1)%4;(x0===.028||x0===.037?s.timber:s.timberDark).quad(w0[Jt],w0[a0],G0[a0],G0[Jt])}w0=G0}s.timber.quad(w0[0],w0[1],w0[2],w0[3],Lt,o0)}}for(const Lt of[-.042,.042])for(const s0 of[.24,.85,1.81]){const[o0,Ut]=rt(f,X+Lt,O*(C0+.154));N.push(Xo([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],o0,M0+s0-.03,Ut,10))}ct(X+O*(K/2-.042),O*(C0+.16),.85,.021),Z(s.painted,bt-.44,bt+.44,-.3,0,0,.97),Z(s.painted,bt-.44,bt+.44,-.3,0,2.08,2.65),s.painted.horizontal(ye(f,bt-.44,bt+.44,O*C0,O*(C0+.17)),M0+2.08,!1),Z(s.terra,bt-.46,bt+.46,-.25,.065,.96,1),s.terra.horizontal(ye(f,bt-.46,bt+.46,O*C0,O*(C0-.065)),M0+.96,!1),Z(s.timberDark,bt-.44,bt+.44,-.25,-.17,1,2.08),Eo(s,Z,bt-.44,bt,1,2.08,-.16,s.timberDark),Eo(s,Z,bt,bt+.44,1,2.08,-.16,s.timberDark),Z(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const Lt of[5.575,5.876])Z(s.painted,Lt,Lt+.029,0,.019,.17,.45);for(const Lt of[.17,.422])Z(s.painted,5.604,5.876,0,.019,Lt,Lt+.028);for(let Lt=0;Lt<10;Lt++){const s0=.198+.0224*Lt;Z(s.painted,5.604,5.876,.004,.014,s0,s0+.019)}}const wt=new B0(ms(V),e.ironGreen);wt.name="elena-door-grilles",wt.castShadow=wt.receiveShadow=!0,t.add(wt);const pt=new B0(ms(N),e.brass);pt.name="elena-brass-knobs",t.add(pt);const qt=to.signs[0],[Nt,$t]=rt(f,Math.min(qt.along,g-qt.width/2-.05),C0);u.push({x:Nt,z:$t,y:M0+qt.up,nx:-f.cx,nz:-f.cz,text:qt.text.join(" "),w:qt.width});const i0=to.hatch;N0(s.painted,f,i0.along-i0.width/2,i0.along+i0.width/2,C0-.025,C0,i0.up-i0.height/2,i0.up+i0.height/2);const xt=new j0;dc(s,f,to.lantern.along,Pn,xt);const[n0,d0]=rt(f,to.lantern.along,0),Et=new B0(Xo([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],n0,Pn-.386,d0,16),e.ceramicWhite);Et.name="elena-unlit-globe",t.add(Et);{const O=rt(f,-.3,C0+.3),X=rt(f,-.3,-C0-.3),K=X[0]-O[0],et=X[1]-O[1],mt=Math.hypot(K,et),Z=[K/mt,et/mt];ia(s,{p:O,d:Z,n:[Z[1],-Z[0]],len:mt,H:x})}{const O=eo.gateway,X=O.opening[1],K=O.thickness/2,et=new Fn;et.moveTo(-X-.16,0),et.lineTo(-X,0),et.lineTo(-X,O.archSpring),et.absellipse(0,O.archSpring,X,O.archCrown-O.archSpring,Math.PI,0,!0,0),et.lineTo(X,0),et.lineTo(X+.16,0),et.lineTo(X+.16,O.top-.13),et.quadraticCurveTo(0,O.top+.13,-X-.16,O.top-.13);const mt=new as(et,{depth:O.thickness,bevelEnabled:!1,curveSegments:24});mt.rotateY(Math.atan2(Ve.ax,Ve.az));const[Z,ut]=rt(Ve,-K,0);mt.translate(Z,0,ut),p.push(mt);const It=new Fn,bt=O.top-.13;It.moveTo(-.98,bt-.02),It.quadraticCurveTo(0,bt+.27,.98,bt-.02),It.lineTo(.98,bt+.065),It.quadraticCurveTo(0,bt+.355,-.98,bt+.065);const zt=new as(It,{depth:.42,bevelEnabled:!1,curveSegments:24}),[Gt,Yt]=rt(Ve,-.21,0);zt.rotateY(Math.atan2(Ve.ax,Ve.az)).translate(Gt,0,Yt),p.push(zt);for(const[Jt,a0,p0]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const h0=p0/2;N0(s.ironB,Ve,Jt-h0,Jt+h0,a0-h0,a0+h0,0,.004),N0(s.rubber,Ve,Jt-h0+.011,Jt+h0-.011,a0-h0+.011,a0+h0-.011,.004,.007),N0(s.ironB,Ve,Jt-.016,Jt+.016,a0-.04,a0+.04,.007,.009)}for(const Jt of O.points){const a0=S0(Ve,Jt[0],Jt[1])[1],p0=Math.sign(a0),h0=(e0,y0,de,xe,fe,W0,O0)=>N0(e0,Ve,y0,de,Math.min(xe*p0,fe*p0),Math.max(xe*p0,fe*p0),W0,O0);h0(s.stucco,-K,K,X+.15,Math.abs(a0),0,O.height),h0(s.painted,-K-.025,K+.025,X+.14,Math.abs(a0),1.99,2.06);for(let e0=0;e0<=8;e0++){const y0=-.9+.091*e0,de=e0===0||e0===8?.018:.009;h0(s.ironG,y0-de,y0+de,X-.044,X-.016,.045,1.99)}for(const e0 of[.045,.26,1.01,1.78,1.96])h0(s.ironG,-.92,-.15,X-.05,X,e0,e0+.032);for(const e0 of[.23,1.54])h0(s.ironB,-.22,-.1,X-.06,X+.04,e0,e0+.07);const m0=p0>0?1.36:1.15;h0(s.painted,.13,8.75,m0,m0+.18,0,p0>0?2.78:1.88),h0(s.painted,.13,8.75,m0-.025,m0+.205,1.87,1.94);const A0=p0>0?2.55:1.02,q0=p0>0?1.62:1.07;h0(s.timberDark,A0,A0+q0,m0-.03,m0,.62,2.02);for(let e0=0;e0<28;e0++)h0(s.timber,A0,A0+q0,m0-.045,m0-.03,.63+e0*.049,.67+e0*.049);h0(s.painted,A0-.065,A0+q0+.065,m0-.22,m0,.51,.6),h0(s.terra,A0-.08,A0+q0+.08,m0-.24,m0,.6,.635);for(let e0=0;e0<=12;e0++){const y0=A0+q0*e0/12;h0(s.ironG,y0-.011,y0+.011,m0-.212,m0-.19,.63,2.07)}for(const e0 of[.7,1.46,2.04]){h0(s.ironG,A0,A0+q0,m0-.22,m0-.18,e0,e0+.028);for(const y0 of[A0,A0+q0])h0(s.ironG,y0-.012,y0+.012,m0-.2,m0,e0,e0+.028)}for(const e0 of[1.3,2.2,4.7,5.6,6.5,7.4])h0(s.painted,e0-.4,e0+.4,.79,m0,0,.31),h0(s.coir,e0-.36,e0+.36,.84,m0-.05,.31,.32);const[st,_t]=rt(Ve,.16,p0*1.01),[Wt,Kt]=rt(Ve,.16,p0*2.38);i.push({p:[st,_t],q:[Wt,Kt],n:[-Ve.ax,-Ve.az],top:2.42,base:1.65})}const Lt=l1.walls.find(Jt=>Jt.id==="elena-north-corner-patio-wall");for(let Jt=0;Jt<2;Jt++){const a0=Lt.points[Jt],p0=Lt.points[Jt+1],h0=Math.hypot(p0[0]-a0[0],p0[1]-a0[1]),m0=[(p0[0]-a0[0])/h0,(p0[1]-a0[1])/h0],A0=[m0[1],-m0[0]],q0={p:a0,d:m0,n:A0,H:Lt.height},st=an(q0);st(s.stucco,Jt===1?.012:-.12,h0,-Lt.thickness,0,0,Lt.height),st(s.painted,-.14,h0+.14,-Lt.thickness-.03,.04,Lt.height,Lt.height+.065);const _t=(Wt,Kt=0)=>[a0[0]+Wt*m0[0]+Kt*A0[0],a0[1]+Wt*m0[1]+Kt*A0[1]];if(Jt)sd(s,q0,t,e,c,c1.lamp.out+Lt.thickness/2);else{const{centre:Wt,y:Kt,tileW:e0,words:y0,gap:de}=c1.sign,[xe,fe]=_t(Wt-.04);u.push({x:xe,z:fe,y:Kt,nx:A0[0],nz:A0[1],text:y0.join(" "),w:y0.join("").length*e0+2*de});const W0=Lt.doors[0],O0=Math.hypot(W0.at[0]-a0[0],W0.at[1]-a0[1]);for(let ne=0;ne<10;ne++){const ue=O0+W0.width*(ne/10-.5);st(s.timberDark,ue,ue+W0.width/10-.003,0,.046,0,W0.height)}st(s.ironB,O0-.07,O0-.035,.04,.1,1.07,1.14)}for(const Wt of c1.climbers.filter(Kt=>Kt.segment===Jt))i.push({p:_t(Wt.from),q:_t(Wt.to),n:A0,top:Wt.base+Wt.height-.17,base:Wt.base,stemAt:Jt===0?.36:void 0})}const s0=Re.doorWidth/2;N0(s.painted,h,-2.5/2,Re.wallWidth/2,-.09,.09,0,Re.wallHeight+Re.rise);const o0=s.painted.seed,Ut=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const Jt of Re.steps){N0(s.painted,h,-Jt.width/2,Jt.width/2,Jt.front,Jt.back,0,Jt.top-.02),N0(s.painted,h,-Jt.width/2+.001,Jt.width/2-.001,Jt.front+.002,Jt.back-.001,Jt.top-.02,Jt.top-.003);for(let a0=0;a0<6;a0++){const p0=Jt.width*(a0/6-.5);N0(s.terra,h,p0,p0+Jt.width/6-.004,Jt.front,Jt.back-.004,Jt.top-.02,Jt.top)}}s.painted.seed=o0,s.terra.seed=Ut;{const{height:Jt,ring:a0}=Re.bed,[p0,h0]=Re.steps,[m0,A0]=S0(h,a0[0][0],a0[0][1]),[q0,st]=S0(h,...rt($0,0,.92)),_t=h0.width/2,Wt=p0.width/2+.14,Kt=-.18/2,e0=(W0,O0)=>rt(h,W0,O0),y0=[e0(_t,Kt),e0(_t,h0.back),e0(_t,p0.back),e0(Wt-.003,p0.back),e0(Wt-.003,st-.003),e0(q0,st-.003),e0(q0,Kt)],de=(W0,O0,ne)=>s.painted.quad([O0[0],ne,O0[1]],[W0[0],ne,W0[1]],[W0[0],Jt,W0[1]],[O0[0],Jt,O0[1]]);de(y0[1],y0[2],h0.top-.02);for(let W0=2;W0<y0.length-1;W0++)de(y0[W0],y0[W0+1],W0===2?p0.top-.02:-.012);const xe=Jt-.06,fe=[e0(Wt+.035,A0+.105),e0(Wt+.035,p0.back+.035),e0(m0+.014,p0.back+.035),e0(m0+.014,Kt-.11),e0(q0-.06,Kt-.11),e0(q0-.06,A0+.105)];s.painted.horizontal(y0,Jt,!0,void 0,[fe]);for(let W0=0;W0<fe.length;W0++)de(fe[W0],fe[(W0+1)%fe.length],xe);s.coir.horizontal(fe,xe)}{const{ring:Jt,height:a0}=Re.eastPlanter,[,,[p0],[,h0],[m0]]=Jt.map(([W0,O0])=>S0(h,W0,O0)),[A0,q0,st]=Re.steps,_t=-q0.width/2,Wt=-.18/2,Kt=(W0,O0)=>rt(h,W0,O0),e0=m0+.12,y0=[Kt(_t,Wt),Kt(_t,st.front),Kt(_t,q0.back-.004),Kt(_t,A0.back),Kt(-A0.width/2,A0.back),Kt(p0,A0.back),Kt(p0,h0+.03),Kt(p0-.009,h0+.009),Kt(p0-.03,h0),Kt(e0,h0),Kt(e0,-1.119),Kt(m0-.018,-1.119),Kt(m0-.018,Wt),Kt(-2.5/2,Wt)],de=(W0,O0,ne)=>{for(let ue=0;ue<ne;ue++){const[ke,_e]=W0[ue],[Se,Xe]=W0[(ue+1)%W0.length],ho=O0[ue]??-.012;ho>=a0||s.painted.quad([ke,ho,_e],[Se,ho,Xe],[Se,a0,Xe],[ke,a0,_e])}};de(y0,[st.top,q0.top-.02,q0.top,A0.top-.02],y0.length-1);const xe=[Kt(m0+.1,h0+.12),Kt(p0,h0+.12),Kt(p0,Wt-.09),Kt(m0+.1,Wt-.09)];s.painted.horizontal(y0,a0,!0,void 0,[xe]);const fe=a0-.065;de(xe,xe.map(()=>fe),xe.length),s.coir.horizontal(xe,fe)}{const Jt=Re.rise,a0=Jt+Re.doorHeight,p0=s0-.054,h0=p0-.077,m0=s.timberDark,A0=m0.seed,q0=(W0,O0,ne)=>{const[ue,ke]=rt(h,W0,O0);return[ue,ne,ke]},st=[[Jt+.009,Jt+.124],[Jt+.67,Jt+.819],[a0-.168,a0-.079]];N0(m0,h,-s0,s0,-.098,-.086,Jt,a0);for(const[W0,O0]of[[st[0][1],st[1][0]],[st[1][1],st[2][0]]]){const ne=O0-W0,ue=M0+en+.1;m0.seed=-ne;for(let ke=0;ke<4;ke++){const _e=h0*(ke*.5-1),Se=_e+h0*.5,Xe=(Ze,Pe)=>[ke%2?.106-Ze:Ze,ue+(ke<2?Pe:ne-Pe)],ho=(Ze,Pe,Gn,Tn,Kn,Ps)=>m0.quadUV(q0(Ze,Pe,W0),q0(Ze,Pe,O0),q0(Tn,Kn,O0),q0(Tn,Kn,W0),Xe(Gn,0),Xe(Gn,ne),Xe(Ps,ne),Xe(Ps,0));ho(_e,-.098,0,_e+.005,-.108,.003),ho(_e+.005,-.108,.003,Se-.005,-.108,.103),ho(Se-.005,-.108,.103,Se,-.098,.106)}}m0.seed=A0;for(const W0 of[-1,1]){const O0=(ne,ue,ke,_e)=>N0(m0,h,W0>0?ne:-ue,W0>0?ue:-ne,ke,-.097,Jt,_e);O0(h0,p0,-.13,a0-.079),O0(p0+.009,s0,-.125,a0-.046),O0(p0+.017,p0+.032,-.142,a0-.061)}N0(m0,h,-s0,s0,-.125,-.097,a0-.046,a0),N0(m0,h,-p0-.032,p0+.032,-.142,-.097,a0-.061,a0-.046),m0.horizontal(ye(h,-p0-.032,p0+.032,-.142,-.098),a0-.061,!1);for(const[W0,O0]of st){const ne=(ue,ke,_e,Se)=>m0.quadUV(q0(-h0,ke,ue),q0(-h0,Se,_e),q0(h0,Se,_e),q0(h0,ke,ue),[ue,0],[_e,0],[_e,2*h0],[ue,2*h0]);ne(W0,-.098,W0,-.124),ne(W0,-.124,W0+.007,-.13),ne(W0+.007,-.13,O0-.007,-.13),ne(O0-.007,-.13,O0,-.124),ne(O0,-.124,O0,-.098)}const _t=-p0+.041,Wt=Jt+.81;N0(s.ironB,h,_t-.017,_t+.017,-.141,-.128,Wt-.126,Wt+.058),N0(s.ironB,h,_t-.009,_t+.009,-.18,-.139,Wt-.009,Wt+.009),N0(s.ironB,h,_t-.012,_t+.079,-.184,-.17,Wt-.009,Wt+.009);const[Kt,e0]=rt(h,_t+.049,-.129),y0=new at(-h.cx,0,-h.cz),de=new On().setFromUnitVectors(new at(0,1,0),y0),xe=Xo([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Ke.push(xe.applyQuaternion(de).translate(Kt,Wt-.091,e0));for(const W0 of[-s0-Re.frame.width,s0])N0(s.painted,h,W0,W0+Re.frame.width,-.15,.1,0,2.36);N0(s.painted,h,-s0,s0,-.15,.1,a0,2.36),s.painted.horizontal(ye(h,-s0,s0,-.15,-.125),a0,!1);const fe=(W0,O0,ne,ue,ke)=>{const _e=Xe=>{const ho=W0*(Xe/8-1),Ze=.0275*(1+Math.cos(Math.PI*ho/W0)),Pe=(Gn,Tn)=>{const[Kn,Ps]=rt(h,ho,Gn);return[Kn,Tn+Ze,Ps]};return[Pe(O0-.06,ue),Pe(-O0,ue),Pe(-O0,ne),Pe(O0-.06,ne)]};let Se=_e(0);s.painted.quad(Se[0],Se[1],Se[2],Se[3]);for(let Xe=1;Xe<=16;Xe++){const ho=_e(Xe);for(let Ze=ke?0:1;Ze<4;Ze++){const Pe=(Ze+1)%4;s.painted.quad(Se[Ze],ho[Ze],ho[Pe],Se[Pe])}Se=ho}s.painted.quad(Se[3],Se[2],Se[1],Se[0])};fe(Re.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),fe(Re.frame.copingHalfWidth,.205,2.34,2.395,!0)}const t0=l1.walls.find(Jt=>Jt.id==="cervantes-north-garden-wall-west"),[w0,x0]=t0.points,V0=J0(x0,[w0[0]-x0[0],w0[1]-x0[1]]),G0=Math.hypot(w0[0]-x0[0],w0[1]-x0[1]);N0(s.painted,V0,0,G0,-.11,.11,0,t0.height+Q0),N0(s.painted,V0,0,G0,-.14,.14,t0.height+Q0,t0.height+Q0+.065);for(const Jt of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])i.push({p:rt(V0,Jt,-.13),q:rt(V0,Jt+2.12,-.13),n:[-V0.cx,-V0.cz],top:2.75,base:1.25});for(const Jt of[-.535,-.175])N0(s.ironB,$0,-1.015,-.665,Jt-.175,Jt+.175,0,.004),N0(o,$0,-1.004,-.676,Jt-.164,Jt+.164,.004,.006);po.forEach((Jt,a0)=>{const p0=Q0*(a0+1)/po.length,[h0,m0,A0,q0]=ye($0,Jt,po[a0+1]??ro,.02,.78),st=(_t,Wt,Kt=0)=>s.painted.quad([_t[0],Kt,_t[1]],[Wt[0],Kt,Wt[1]],[Wt[0],p0,Wt[1]],[_t[0],p0,_t[1]],0,Kt);st(m0,h0),st(q0,A0),st(h0,q0,Q0*a0/po.length),a0===po.length-1&&st(A0,m0),N0(o,$0,Jt-.016,Jt+.095,.01,.78,p0-.043,p0+.004)})}Dh(s,e,t,u,i);const yt=Le,f0=6.05;N0(s.stucco,yt,Lo,zo,-ge-.3,-ge,0,f0),N0(s.stucco,yt,Lo,zo,ge,ge+.3,0,f0),N0(s.painted,yt,Lo,zo,-ge,ge,Oo,Oo+.25),N0(s.stucco,yt,Lo,zo,-ge-.3,ge+.3,f0-.2,f0),s.soffit.horizontal(ye(yt,Lo,zo,-ge,ge),Oo,!1),p.push(Qn(yt,Lo-.3,ge+.3,0,f0,ge-.1,Q0+1.48,.3)),p.push(Qn(yt,zo-.3,ge+.3,0,f0,1.1,Q0+1.73,.3));{const[O,X]=rt(yt,3.4,0);dc(s,yt,3.4,Oo),a.push({x:O,y:Oo-.39,z:X}),c.push({x:O,y:Oo-.39,z:X,hanging:!0});const K=rt(yt,Lo-.3,-ge-.3),et=rt(yt,Lo-.3,ge+.3),mt=et[0]-K[0],Z=et[1]-K[1],ut=Math.hypot(mt,Z),It=[mt/ut,Z/ut];ia(s,{p:K,d:It,n:[-yt.ax,-yt.az],len:ut,H:f0});const bt=rt(yt,1.68,ge-.01);u.push({x:bt[0],y:Q0+1.74,z:bt[1],nx:-yt.cx,nz:-yt.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const zt of[-1,1]){const Gt=(Yt,Lt,s0,o0,Ut,t0,w0)=>N0(Yt,yt,Lt,s0,zt*ge-Math.max(zt*o0,zt*Ut),zt*ge-Math.min(zt*o0,zt*Ut),Q0+t0,Q0+w0);Gt(s.painted,Lo,7.1,0,.045,0,.14),Gt(s.timberDark,2.24,3.96,0,.084,0,2.3),Gt(s.painted,2.18,4.02,0,.26,0,.095),Gt(s.terra,2.23,3.97,.08,.24,.095,.11);for(const Yt of[2.33,3.11]){Gt(s.timber,Yt,Yt+.76,.084,.11,.11,2.22);for(const[Lt,s0]of[[.2,.86],[.97,2.13]])Gt(s.timberDark,Yt+.08,Yt+.68,.11,.132,Lt,s0),Gt(s.timber,Yt+.11,Yt+.65,.132,.145,Lt+.035,s0-.035)}for(const Yt of[3.02,3.16])Gt(s.ironB,Yt,Yt+.034,.11,.19,.92,.98);Gt(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let Yt=0;Yt<18;Yt++)Gt(s.timber,5.16,5.88,.035,.056,1.04+.055*Yt,1.08+.055*Yt);Gt(s.terra,5.08,5.96,0,.13,.96,1)}}{const O=Fo.find(Yt=>Yt.id==="miguel-inner"),X=O.pts[O.pts.length-2],K=O.pts[O.pts.length-1],et=J0(X,[K[0]-X[0],K[1]-X[1]]),mt=Math.hypot(K[0]-X[0],K[1]-X[1]);p.push(Qn(et,mt-.6,2.6,0,3.6,.85,Q0+2,.35));for(const Yt of[-1,1]){const Lt=(Ut,t0,w0,x0,V0,G0,Jt)=>N0(Ut,Ge,t0,w0,Yt>0?x0:-V0,Yt>0?V0:-x0,Q0+G0,Q0+Jt);Lt(s.painted,-.36,ko-.94,1.27,1.55,0,3.4),Lt(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Ut of[1.14,1.85]){for(const[t0,w0]of[[.12,.84],[.95,2.15]])Lt(s.timber,Ut,Ut+.65,1.18,1.2,t0,w0);Lt(s.ironB,Ut+.53,Ut+.58,1.13,1.19,.89,.95)}Lt(s.painted,1.03,2.63,1.03,1.265,0,.08);const s0=rt(Ge,ko-1,Yt*.54),o0=rt(Ge,ko-1,Yt*1.7);i.push({p:s0,q:o0,n:[-Ge.ax,-Ge.az],top:3.28,base:2.48})}s.soffit.horizontal(ye(Ge,-.35,ko,-1.27,1.27),Oo,!1),N0(s.painted,Ge,-.35,ko,-1.4,1.4,Oo,Oo+.24);for(const Yt of[2.55,7.35])dc(s,Ge,Yt,Oo);for(const Yt of[-1,1]){const Lt=1.27*Yt,s0=Math.min(Lt,Lt-Yt*.05),o0=Math.max(Lt,Lt-Yt*.05);N0(s.timberDark,Ge,6.35,7.26,s0,o0,Q0,Q0+2.14);for(let Ut=0;Ut<3;Ut++)N0(s.timber,Ge,6.43,7.18,s0-.02,o0+.02,Q0+.16+Ut*.63,Q0+.71+Ut*.63)}p.push(Qn(Ge,ko-1.18,1.55,0,4,1.05,Q0+1.68,.24));const Z=rt(et,mt-.6,2.6),ut=rt(et,mt-.6,-2.6),It=ut[0]-Z[0],bt=ut[1]-Z[1],zt=Math.hypot(It,bt),Gt=[It/zt,bt/zt];ia(s,{p:Z,d:Gt,n:[Gt[1],-Gt[0]],len:zt,H:3.6})}const Zt=(O,X)=>{const[K,et]=S0($0,O,X);return K>-.95&&K<4.3&&et<0},Ct=(O,X)=>Br(r,O,X),Qt=(O,X)=>bo(uo[1],O,X,.35)||bo(uo[2],O,X,.35)||bo(uo[3],O,X,.35)||bo(uo[0],O,X,.1);for(const O of Fo){let X=0;for(let K=0;K+1<O.pts.length;K++){const et=O.pts[K],mt=O.pts[K+1],Z=Math.hypot(mt[0]-et[0],mt[1]-et[1]),ut=[(mt[0]-et[0])/Z,(mt[1]-et[1])/Z];for(const It of[-1,1]){const bt=[-ut[1]*It,ut[0]*It],zt=.3;let Gt=null,Yt=null;const Lt=o0=>{if(Gt===null)return;const Ut=Gt,t0=o0,w0=et[0]+ut[0]*((Ut+t0)/2)+bt[0]*(O.hw+.06),x0=et[1]+ut[1]*((Ut+t0)/2)+bt[1]*(O.hw+.06),V0=Kc(w0,x0);if(O.id==="cervantes"&&It>0&&(K===2||K===1&&Ut>Z-1.3)){Gt=null;return}if(O.id==="cervantes"&&K===1&&It<0&&Math.abs(t0-12.6)<.01&&Ut<11.28){const G0=(Wt,Kt,e0)=>[et[0]+ut[0]*Wt+bt[0]*Kt,e0,et[1]+ut[1]*Wt+bt[1]*Kt],Jt=[[Ut,.75,.87,V0+.2],[11.28,.75,.87,V0+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([Wt,Kt,e0,y0])=>[G0(Wt,Kt,0),G0(Wt,e0,0),G0(Wt,Kt,y0),G0(Wt,e0,y0)]),[a0,p0,h0,m0]=Jt[0];s.painted.quad(p0,a0,h0,m0);for(let Wt=1;Wt<Jt.length;Wt++){const[Kt,e0,y0,de]=Jt[Wt-1],[xe,fe,W0,O0]=Jt[Wt];s.painted.quad(Kt,xe,W0,y0),s.painted.quad(fe,e0,de,O0),s.painted.quad(de,y0,W0,O0)}const[A0,q0,st,_t]=Jt[Jt.length-1];s.painted.quad(A0,q0,_t,st),Gt=null;return}if(O.id==="cervantes"&&K===2){const G0=(a0,p0,h0)=>[et[0]+ut[0]*a0+bt[0]*p0,h0,et[1]+ut[1]*a0+bt[1]*p0],Jt=[Ut,...Ut<ro&&t0>ro?[ro]:[],t0];for(let a0=1;a0<Jt.length;a0++){const p0=Jt[a0-1],h0=Jt[a0],m0=.18+Q0*Math.min(1,p0/ro),A0=.18+Q0*Math.min(1,h0/ro),q0=It>0?.75:.87,st=1.62-q0;s.painted.quad(G0(p0,q0,m0),G0(p0,st,m0),G0(h0,st,A0),G0(h0,q0,A0)),s.painted.quad(G0(p0,q0,0),G0(p0,q0,m0),G0(h0,q0,A0),G0(h0,q0,0)),s.painted.quad(G0(h0,st,0),G0(h0,st,A0),G0(p0,st,m0),G0(p0,st,0))}Gt=null;return}s.painted.obox(w0,x0,ut[0],ut[1],t0-Ut,.12,0,V0+.2),Gt=null},s0=o0=>{if(Yt===null)return;const Ut=Yt,t0=o0;if(t0-Ut>.5){const w0=O.front+.13,x0=et[0]+ut[0]*((Ut+t0)/2)+bt[0]*w0,V0=et[1]+ut[1]*((Ut+t0)/2)+bt[1]*w0,G0=K===2&&It<0&&Math.abs(Ut-4.2)<.01&&t0===Z,Jt=O.id==="cervantes"&&(G0||gc(x0,V0))?Yo([s.stucco.idx,s.painted.idx]):void 0,a0=1.85;s.stucco.obox(x0,V0,ut[0],ut[1],t0-Ut,.26,-.02,a0),s.painted.obox(x0,V0,ut[0],ut[1],t0-Ut+.02,.32,a0,a0+.06),s.painted.obox(x0,V0,ut[0],ut[1],t0-Ut,.2,a0+.06,a0+.12),Jt==null||Jt();const p0=[et[0]+ut[0]*Ut+bt[0]*O.front,et[1]+ut[1]*Ut+bt[1]*O.front],h0=[et[0]+ut[0]*t0+bt[0]*O.front,et[1]+ut[1]*t0+bt[1]*O.front];i.push({p:p0,q:h0,n:[-bt[0],-bt[1]],top:a0+.1})}Yt=null};for(let o0=0;o0<Z;o0+=zt){const Ut=o0+zt/2,t0=et[0]+ut[0]*Ut+bt[0]*(O.hw+.06),w0=et[1]+ut[1]*Ut+bt[1]*(O.hw+.06);let x0=!Ct(t0,w0)&&!Qt(t0,w0);for(const y0 of Fo)y0!==O&&Yn(y0,t0,w0).d<y0.hw+.1&&(x0=!1);for(const y0 of uo)bo(y0,t0,w0,.05)&&(x0=!1);t0>Z0.x0&&t0<Z0.x1&&w0>Z0.z0&&w0<Z0.z1&&(x0=!1);const V0=O.id==="pool-link"||O.id==="elena-north"&&Ut<ki+8.8,G0=O.id==="cervantes"&&It>0&&Math.abs(S0(h,t0,w0)[0])<.72,Jt=O===Si||O===g1&&(X+Ut>27.4||X+Ut<(It>0?18.6:10)),a0=O.id==="cervantes"&&It<0&&Zt(t0,w0);(G0||V0||Jt||a0)&&(x0=!1);const p0=O.id==="cervantes"&&gc(t0,w0);x0&&!p0&&Gt===null&&(Gt=o0),(!x0||p0)&&Lt(o0);const h0=et[0]+ut[0]*Ut+bt[0]*(O.front+.15),m0=et[1]+ut[1]*Ut+bt[1]*(O.front+.15);let A0=!Ct(h0,m0)&&!Qt(h0,m0)&&!Ec(h0,m0,.3);for(const y0 of Fo)y0!==O&&Yn(y0,h0,m0).d<y0.front+.05&&(A0=!1);Math.hypot(h0+145.08,m0-52.69)<3.3&&(A0=!1),(Jt||a0||V0||O.id==="elena-north"&&It>0&&Ut>33||O.id==="cervantes"&&It>0&&X+Ut>12.5)&&(A0=!1),A0&&Yt===null&&(Yt=o0),A0||s0(o0);const q0=(O.hw+.15+O.front)/2,st=et[0]+ut[0]*Ut+bt[0]*q0,_t=et[1]+ut[1]*Ut+bt[1]*q0,[Wt,Kt]=S0($0,st,_t);!(Wt>-.8&&Wt<4.2&&Kt<-.7&&Kt>-3)&&x0&&!Ct(st,_t)&&!Ec(st,_t,.1)&&Math.round(Ut/zt)%2===0&&l.push({x:st,z:_t,nx:bt[0],nz:bt[1],width:O.front-O.hw-.2,lane:O.id,s:X+Ut})}Lt(Z),s0(Z)}X+=Z}}s.painted.obox((Z0.x0+Z0.x1)/2,Z0.z1+.1,1,0,Z0.x1-Z0.x0,.2,0,.5),jh(s),c3(s),i3(t,e);const Ft=(O,X,K=!0,et="")=>{if(!O.vertexCount)return;const mt=new B0(O.build(),X);mt.castShadow=K,mt.receiveShadow=!0,mt.name=et,t.add(mt)};Ft(U,_0({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Ft(xt,_0({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:qo},surface:`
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
}`}),!1,"elena-pendant-glass"),Ft(n,Ei(),!0,"eva-whitewash"),Ft(s.stucco,e.stucco,!0,"stucco"),Ft(s.painted,e.painted,!0,"painted"),Ft(s.glass,e.glass,!1,"glass"),Ft(s.timber,e.timber,!0,"timber"),Ft(s.timberDark,e.timberDark,!0,"timberDark"),Ft(s.ironG,e.ironGreen,!0,"ironG"),Ft(s.ironB,e.ironBlack,!0,"ironB"),Ft(s.terra,e.terracotta,!0,"terra"),Ft(s.eaveClay,e.pot,!0,"eave-course"),Ft(s.roof,e.roof,!0,"roof"),Ft(s.soffit,e.painted,!1,"soffit"),Ft(s.lantern,e.lanternPane,!1,"lantern"),Ft(s.pane,e.lanternPane,!1,"lantern-panes");{const O=new za(.032,12,8);for(const X of a){const K=new B0(O,e.bulb);K.position.set(X.x,X.y,X.z),K.scale.set(1,1.35,1),t.add(K)}}if(Ke.length){const O=new B0(ms(Ke),e.ironBlack);O.castShadow=!0,O.receiveShadow=!0,O.name="lantern-iron",t.add(O)}if(Cs.length){const O=new B0(ms(Cs),e.terracotta);O.castShadow=!0,O.receiveShadow=!0,O.name="tile-mouths",t.add(O)}Ft(o,e.junctionStone,!0,"elena-inserts"),Ft(Q,Zh(),!1,"elena-lion-border"),Ft(s.ceramic,e.ceramicBlue,!1,"ceramic"),Ft(s.awning,e.awning,!0,"awnings"),Ft(s.shutterG,e.timberGreen,!0,"shutters-green"),Ft(s.coir,e.coir,!1,"doormats"),Ft(s.hose,e.hose,!0,"hose"),Ft(s.rubber,e.rubber,!1,"rubber");for(const[O,X]of p.entries()){const K=new B0(X,O<2?e.painted:e.stucco);K.castShadow=!0,K.receiveShadow=!0,t.add(K)}return{group:t,masses:r,lanterns:c,climbers:i,beds:l,signs:u,bulbs:a}}function rd(){return{stucco:Sr(),stuccoWarm:Sr(new P0(1,.97,.92),"stuccoWarm"),painted:_5(),glass:D5(),timber:Ya(new P0(.3,.15,.07),"timber"),timberDark:Ya(new P0(.16,.085,.045),"timberDark"),timberBench:Ya(new P0(.11,.07,.045),"timberBench"),ironGreen:Ic(new P0(.035,.085,.055),"ironGreen"),ironBlack:Ic(new P0(.018,.018,.02),"ironBlack"),terracotta:G5(),rubber:T5(),roof:E5(),leaves:tc("leaves",.72),bracts:tc("bracts",.6),fronds:tc("fronds",.5),bark:x1(),palmBark:x1(new P0(.24,.19,.13),"palmbark"),pot:q5(),ceramicBlue:b1(null,new P0(.55,.62,.78),"ceramicBlue"),ceramicWhite:b1(null,new P0(.8,.8,.76),"ceramicWhite"),coping:R5(),steel:L5(),poolTile:N5(),awning:j5(),lantern:Pr(7),lanternPane:B5(),bulb:Pr(55),foliageCore:C5(),brass:W5(),lawnLime:_0({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:_0({key:"elena-aggregate",surface:Ai+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${$0.ox},${$0.oz});
  vec2 axis = vec2(${$0.ax},${$0.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${po[0]} : (course < 2.5 ? ${po[1]} : ${po[2]});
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
}`}),lawn:_0({key:"elena-turf",uniforms:{uPoolPlan:{value:Mi()}},surface:`
${yi}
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
}`}),cushion:_s(new P0(.72,.68,.6),"cushion"),lounger:_s(new P0(.75,.74,.72),"loungerframe"),lifeRing:_s(new P0(.75,.12,.06),"lifering"),lifeRingWhite:_s(new P0(.8,.8,.78),"liferingw"),soil:_s(new P0(.12,.08,.05),"soil"),timberGreen:Ya(new P0(.035,.11,.06),"timberGreen"),coir:V5(),hose:_s(new P0(.03,.22,.06),"hose"),soilMound:U5()}}const jc=.104,Ta=.287,Oi=.066;function id(e,o,t){const{water:n,id:s}=o,a=new j0,c=new j0,i=new j0;i.horizontal(n,w5);const l=n.map(([u,v],d)=>{const[r,m]=n[(d+n.length-1)%n.length],[f,x]=n[(d+1)%n.length],y=Math.hypot(x-m,f-r);return(w,g)=>[u+(x-m)*w/y,g,v-(f-r)*w/y]});let h=0;for(let u=0;u<n.length;u++){const v=(u+1)%n.length,d=l[u],r=l[v],m=h+Math.hypot(n[u][0]-n[v][0],n[u][1]-n[v][1]);c.quadUV(d(0,-.4),r(0,-.4),r(0,0),d(0,0),[h,-.4],[m,-.4],[m,0],[h,0]);const f=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let x=1;x<f.length;x++){const y=f[x-1],w=f[x];a.quadUV(d(...y),r(...y),r(...w),d(...w),[h,0],[m,0],[m,.03],[h,.03])}h=m}for(const[u,v,d]of[[c,t.poolTile,"mosaic"],[a,t.coping,"coping"],[i,F5(o),"water"]]){const r=new B0(u.build(),v);r.name=s+"-"+d,r.receiveShadow=!0,r.castShadow=d==="coping",e.add(r)}}function ld(e,o){const t=new oo;t.name="pool-gardens";const n=[];for(const d of o)id(t,d,e);const s=[],a=(d,r=.022)=>{const m=new ea(d.map(f=>new at(...f)));s.push(new Da(m,d.length*7,r,10,!1))},c=(d,r)=>{s.push(new Go(.055,.07,.028,16).translate(d,.014,r))};function i(d,r,m){const[f,x]=m,y=r[0]-d[0],w=r[1]-d[1],g=Math.hypot(y,w);for(const z of[-1,1]){const[k,M]=z<0?d:r,p=f+y*z/2,b=x+w*z/2;c(k,M),a([[k,0,M],[k,.59,M],[(k+p)/2,.79,(M+b)/2],[p,.56,b],[p,-.96,b]]),n.push({x:k,z:M,r:.09})}for(const z of[-.12,-.44,-.76])s.push(new tn(g,.028,.1).rotateY(-Math.atan2(w,y)).translate(f,z,x))}for(const d of o)for(const r of d.ladders??[])i(...r);for(const{steps:d}of o){if(!d)continue;const{start:[r,m],forward:[f,x]}=d;for(const y of[-.35,.35]){const w=(z,k)=>[r+z*f-y*x,k,m+z*x+y*f],g=w(-.35,0);c(g[0],g[2]),a([g,w(-.35,.68),w(-.21,.86),w(.12,.8),w(.95,.39),w(1.11,.21),w(1.11,-.74)]),n.push({x:g[0],z:g[2],r:.08})}}for(const[d,r]of o.flatMap(m=>m.showers??[]))c(d,r),a([[d,0,r],[d,1.8,r],[d-.03,1.99,r],[d-.19,2.13,r],[d-.33,2.13,r],[d-.36,2.09,r]],.024),s.push(new Go(.031,.068,.046,20).translate(d-.36,2.07,r)),s.push(new Go(.027,.03,.07,16).rotateZ(Math.PI/2).translate(d-.041,1.04,r)),n.push({x:d,z:r,r:.07});const l=[],h=[];for(const[d,r]of o.flatMap(m=>m.covers??[]))l.push(new Go(.14,.14,.008,48).translate(d,.004,r)),h.push(new Go(.012,.012,.003,12).translate(d+.08,.009,r));for(const[d,r]of o.flatMap(m=>m.drains??[])){const m=new j0;m.box(d-.19,0,r-.19,d+.19,.006,r+.19),l.push(m.build()),h.push(new Go(.15,.15,.006,48).translate(d,.009,r));for(const f of[.054,.079,.104,.129])s.push(new hs(f,.004,6,48).rotateX(Math.PI/2).translate(d,.013,r));for(let f=0;f<4;f++)s.push(new tn(.27,.005,.008).rotateY(f*Math.PI/4).translate(d,.014,r));s.push(new Go(.042,.042,.01,24).translate(d,.015,r))}for(const[d,r]of[[l,e.coping],[h,e.ironBlack]]){if(!d.length)continue;const m=new B0(ms(d),r);m.receiveShadow=!0,t.add(m)}const u=[],v=[];for(const{centre:d,rings:r}of o)for(const[m,f]of r??[]){const x=Math.atan2(d[0]-m,d[1]-f);c(m,f),s.push(new Go(.025,.031,1.23,12).translate(m,.615,f));const y=w=>w.translate(0,0,jc).rotateY(x).translate(m,.92,f);s.push(new tn(.042,.04,.21).rotateY(x).translate(m+.08*Math.sin(x),1.135,f+.08*Math.cos(x))),u.push(y(new hs(Ta,.064,14,56)));for(let w=0;w<4;w++)v.push(y(new hs(Ta,Oi,14,6,.32).rotateZ(w*Math.PI/2-.16))),v.push(y(new hs(.351,.006,6,16,Math.PI/2).rotateZ(w*Math.PI/2)));n.push({x:m,z:f,r:.13})}for(const[d,r]of[[s,e.steel],[u,e.lifeRing],[v,e.lifeRingWhite]]){if(!d.length)continue;const m=new B0(ms(d),r);m.castShadow=m.receiveShadow=!0,t.add(m)}return{group:t,obstacles:n}}const hd=(gs.rings??[]).map(([e,o])=>{const t=Math.atan2(gs.centre[0]-e,gs.centre[1]-o),n=Math.sin(t),s=Math.cos(t);return{x:e+jc*n,z:o+jc*s,ax:s,az:-n}});function Or(e,o){const t=Oi+.2;for(const n of hd){const s=e-n.x,a=o-n.z;if(Math.max(Math.abs(s),Math.abs(a))>=Ta+t)continue;const c=Fe(s*n.ax+a*n.az,-Ta,Ta),i=s-c*n.ax,l=a-c*n.az,h=Math.hypot(i,l);if(h>=t)continue;if(h===0)return[e,o];const u=(t+1e-6)/h-1;return[e+i*u,o+l*u]}}function dd(e){const{group:o,obstacles:t}=ld(e,[gs,j1]),n=new j0,s=new j0;n.box(-.55,0,-.45,.55,.51,.45),n.box(-.575,.51,-.475,.575,.57,.475);for(const a of[-1,1]){const c=a*.265;s.box(c-.235,.048,.45,c+.235,.477,.454);for(let i=0;i<10;i++)n.box(c-.228,.062+.04*i,.454,c+.228,.09+.04*i,.472);s.box(c-.02,.38,.471,c+.02,.42,.485)}for(const[a,c]of[[n,e.painted],[s,e.ironBlack]]){const i=new B0(a.build(),c);i.position.set(-171.28,0,19.6),i.rotation.y=40.1*Math.PI/180,i.castShadow=i.receiveShadow=!0,o.add(i)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}const fd=`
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
}`,ud=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function pd(e){const o=new oo;o.name="motes";const t=[];for(const s of e){const a=new Float32Array(s.n*3),c=new Float32Array(s.n*4);for(let m=0;m<s.n;m++)c[m*4]=Math.random(),c[m*4+1]=Math.random(),c[m*4+2]=Math.random(),c[m*4+3]=Math.random();const i=new Vo;i.setAttribute("position",new sr(a,3)),i.setAttribute("aSeed",new sr(c,4));const l=s.a1-s.a0,h=s.c1-s.c0,u=new Fc({vertexShader:fd,fragmentShader:ud,uniforms:{uTime:U0.uTime,uSunColor:U0.uSunColor,tShadow:{value:null},uShadowMat:{value:new Ye},uBoxMin:{value:new at(0,s.y0,0)},uBoxSize:{value:new at(l,s.y1-s.y0,h)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:E2,depthWrite:!1,transparent:!0}),v=new D2(i,u);v.frustumCulled=!1;const[d,r]=rt(s.f,s.a0,s.c0);v.matrixAutoUpdate=!1,v.matrix.makeBasis(new at(s.f.ax,0,s.f.az),new at(0,1,0),new at(s.f.cx,0,s.f.cz)),v.matrix.setPosition(d,0,r),v.renderOrder=20,o.add(v),t.push(u)}return{group:o,bind:(s,a)=>{const c=s.shadow.map;for(const i of t)i.uniforms.tShadow.value=c?c.texture:null,i.uniforms.uShadowMat.value.copy(s.shadow.matrix),i.uniforms.uPx.value=a,i.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,i.visible=!!c}}}async function md(e,o,t){const n=new oo;n.name="world";const s=rd(),a=()=>new Promise(T=>setTimeout(T,0));o(.05,"Laying the terracotta");const c=A5(Y5(Z5)),i=new B0(Y3(qi),c);i.receiveShadow=!0,i.name="ground",n.add(i);{const T=new Vo,q=[[1,To,-C0,.12],[to.level.rampLength,To,.12,C0],[To,Te.a1,-Te.hw,Te.hw],[$e.a0,$e.a1+.3,-1.7,$e.hw]],C=[],W=[];for(const[N,V,U,Q]of q){const ct=C.length/3;for(const[wt,pt]of[[N,U],[V,U],[V,Q],[N,Q]]){const[qt,Nt]=rt(k0,wt,pt);C.push(qt,M0,Nt)}W.push(ct,ct+2,ct+1,ct,ct+3,ct+2)}if(T.setAttribute("position",new Me(C,3)),T.setAttribute("normal",new Me(C.map((N,V)=>V%3===1?1:0),3)),T.setAttribute("uv",new Me(new Array(C.length/3*2).fill(0),2)),T.setIndex(W),T.computeVertexNormals(),T.getAttribute("normal").getY(0)<0){for(let N=0;N<W.length;N+=3)[W[N+1],W[N+2]]=[W[N+2],W[N+1]];T.setIndex(W),T.computeVertexNormals()}const H=new B0(T,c);H.receiveShadow=!0,n.add(H)}await a();const l=new j0,h=(T,q,C,W,B,H,N=H)=>{const V=(U,Q,ct)=>{const[wt,pt]=rt(T,U,Q);return[wt,ct,pt]};l.quad(V(q,W,H),V(q,B,H),V(C,B,N),V(C,W,N))},u=-1.075;h($0,0,ro,u,.02,0,Q0);const[v,d]=rt($0,0,u),[r,m]=rt($0,ro,u),f=[-$0.cx,0,-$0.cz];l.tri(l.vertex([v,0,d],f,0,0),l.vertex([r,Q0,m],f,ro,Q0),l.vertex([r,0,m],f,ro,0)),po.forEach((T,q)=>h($0,T,po[q+1]??ro,.02,.78,Q0*(q+1)/po.length)),n.add(Ah(s,c)),n.add(X3(s)),n.add($3(s,c)),n.add(J3(s,t.foliageDensity)),n.add(dh(s)),n.add(Ph(s)),h($0,ro,hi,-1.12,1.12,Q0);const x=(T,q=!1)=>{const C=N=>S0($0,...rt(Le,N,T))[1],W=q?zo:(-1.12-C(0))/(C(1)-C(0)),[B,H]=rt(Le,W,T);return[B,Q0+(q?.001:0),H]};l.quad(x(-ge),x(ge),x(ge,!0),x(-ge,!0)),h(jo,0,ce.end,-.64,ce.across[0],0,.5),ce.risers.forEach((T,q)=>h(jo,T+ns,ce.risers[q+1]??ce.end,ce.across[0],ce.across[1],.5*(q+1)/ce.risers.length)),n.add(Gh(s));const y=Fo.find(T=>T.id==="miguel-inner");for(let T=1;T<y.pts.length;T++){const[q,C]=y.pts[T-1],[W,B]=y.pts[T],H=J0([q,C],[W-q,B-C]);h(H,-.07,Math.hypot(W-q,B-C)+.07,-1.15,1.15,Q0+5e-4*T)}const w=(T,q)=>{const[C,W]=rt(Ge,-.35,T);if(q)return[C,Q0+.002,W];const H=(-1.5-S0(He,C,W)[1])/(Ge.ax*He.cx+Ge.az*He.cz);return[C+Ge.ax*H,Q0,W+Ge.az*H]};l.quad(w(-1.27,!0),w(1.27,!0),w(1.27,!1),w(-1.27,!1)),zi.draw(l);const g=new B0(l.build(),c);g.receiveShadow=!0,g.name="cervantes-upper-lane",n.add(g),o(.2,"Raising the walls");const z=cd(s);z.signs.push(...xl),n.add(z.group),n.add(O5(s,t.foliageDensity,!1)),await a(),o(.45,"Filling the pools");const k=dd(s);n.add(k.group);const M=Bh(s,z);n.add(M.group),await a();const p=[...k.obstacles,...M.obstacles],b=(T,q)=>{if(o3(T,q))return!1;const[C,W]=S0(k0,T,q);if(C>=Te.a1-.34&&C<=$e.a1&&Math.abs(W)<$e.hw)return!1;const B=C>To-.55?1.15:C0;let H=C>=-1.38&&C<Te.a1-.34&&Math.abs(W)<B-.22;if(kc(C,W,.22)&&(H=!0),C>=0&&C<Te.a1&&Math.abs(W)<C0&&!H)return!1;for(const i0 of Fo){const xt=Yn(i0,T,q);xt.d<=i0.hw-.05&&xt.s>=i0.walk[0]&&xt.s<=i0.walk[1]&&(H=!0)}if(!H)for(const i0 of uo)bo(i0,T,q,-.22)&&(H=!0);!H&&T>Z0.x0+.25&&T<Z0.x1&&q>Z0.z0+.25&&q<Z0.z1-.25&&(H=!0),!H&&T>-137.65&&T<-119.7&&q>85.8&&q<99.3&&(H=Mc(T,q)||T>-137.58+Math.max(0,q-89.43)*.45&&T<-121&&q>86.3&&q<98),nh(T,q)&&(H=!0);const[N,V]=S0(Na,T,q);N>=-.56&&N<es-.22&&Math.abs(V)<.31&&(H=!0);const[U,Q]=S0(jo,T,q);if(U>=0&&U<ce.end&&(Q<-.6||Q>ce.across[1])&&Math.abs(Q)<1.4||U>2.4&&U<3.7&&Math.abs(Q)>.61&&Math.abs(Q)<1.4||(H=hl(T,q)||i5(T,q)||vr(T,q)||(ml(T,q)??H),Z2(T,q)||!H&&!Y2(T,q))||q>89&&q<101&&T<-134&&T>-140&&(We(T,q,Gc)||No(T,q,Gc)<.22))return!1;const[ct,wt]=S0(Ge,T,q);if(ct>ko-1.39&&ct<ko-.78&&Math.abs(wt)>.8&&Math.abs(wt)<1.8||ct>-.78&&ct<.1&&Math.abs(wt)>.63&&Math.abs(wt)<1.9)return!1;const[pt,qt]=S0(Ve,T,q);if(pt>-1&&pt<.4&&Math.abs(qt)>.51&&Math.abs(qt)<3.9)return!1;const[Nt,$t]=S0(Le,T,q);if(Math.abs(Nt-zo+.15)<.36&&Math.abs($t)>.9&&Math.abs($t)<ge+.3||Nt>Lo-.48&&Nt<Lo+.15&&Math.abs($t)>1.14&&Math.abs($t)<1.94||m5(T,q,.38)||p5(T,q,.38)||Or(T,q))return!1;for(const i0 of p)if(Math.hypot(T-i0.x,q-i0.z)<i0.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const S=Oh(s,z,t.foliageDensity,(T,q,C)=>Ec(T,q,C),M.balls);n.add(S.group);const A=K5(S.group,s,t.foliageDensity);for(const T of S.obstacles)p.push(T);await a();const E=[];for(const T of z.lanterns.filter(q=>q.hanging)){const q=new j2(16761993,1.3,6.5,2);q.position.set(T.x,T.y-.9,T.z),q.castShadow=!1,n.add(q),E.push(q)}const D=[];{const[T,q]=rt(k0,To/2,0);D.push([T,q,k0.ax,k0.az,To/2,C0,Pn,2.4]);const[C,W]=rt(Le,(zo+Lo)/2,0),[B,H]=rt(Ge,ko/2,0);D.push([B,H,Ge.ax,Ge.az,ko/2,1.27,Oo,1.5]),D.push([C,W,Le.ax,Le.az,(zo-Lo)/2,ge,Oo,2.2])}Qs("covered passages",D.length,U0.uCoverA.value.length),D.forEach((T,q)=>{U0.uCoverA.value[q].set(T[0],T[1],T[2],T[3]),U0.uCoverB.value[q].set(T[4],T[5],T[6],T[7])});const P=D.map(T=>({cx:T[0],cz:T[1],ax:T[2],az:T[3],halfLen:T[4]+1.2,halfWidth:T[5]+.2,height:T[6]+.2,density:.2}));{const T=Te.a0,q=$e.a1,[C,W]=rt(k0,(T+q)/2,0);P.push({cx:C,cz:W,ax:k0.ax,az:k0.az,halfLen:(q-T)/2,halfWidth:Te.hw+.2,height:3.6,density:.18})}Qs("shaft air boxes",P.length,De.air);const _=(T,q)=>{for(const C of D){const W=T-C[0],B=q-C[1],H=W*C[2]+B*C[3],N=-W*C[3]+B*C[2];if(Math.abs(H)<C[4]&&Math.abs(N)<C[5]+.1)return Math.min(1,(C[4]-Math.abs(H))/2)}return 0},G=(T,q)=>{for(const B of Di.mats){const H=T-B.x,N=q-B.z,V=Math.cos(B.angle),U=Math.sin(B.angle);if(Math.abs(V*H+U*N)<B.along&&Math.abs(-U*H+V*N)<B.across)return"pebble"}const[C,W]=S0(k0,T,q);if(kc(C,W)&&Math.abs(W)>C0)return"tile";if(C>0&&C<1.65&&W>.12&&W<C0)return"rubber";for(const B of uo)if(bo(B,T,q)&&B.kind===2)return"glaze";if(vr(T,q)&&mi(T,q)[0]>=.15)return"tile";if(Mc(T,q)||q>85&&T>-139)return"deck";for(const B of Fo)if(Yn(B,T,q).d<B.hw&&B.kind===2)return"glaze";return"tile"},j=pd([{f:k0,a0:.2,a1:To,c0:-C0+.05,c1:C0-.05,y0:M0+.1,y1:Pn-.1,n:1400},{f:k0,a0:To,a1:$e.a1,c0:-1.7,c1:$e.hw,y0:M0+.1,y1:3.3,n:1600}]);n.add(j.group),e.add(n),o(1,"Ready");const R=[...S.emitters,{x:Sc[0],z:Sc[1],kind:"pool"},{x:zc[0],z:zc[1],kind:"pool"}];return{group:n,sections:A,mats:s,arch:z,walkable:b,slide:Or,groundY:Kc,surfaceAt:G,coverAt:_,airs:P,lights:E,emitters:R,motes:j}}const vd=2.1,$r=3.8,gd=.75;class wd{constructor(o){l0(this,"x",0);l0(this,"z",0);l0(this,"yaw",0);l0(this,"pitch",0);l0(this,"eye",1.62);l0(this,"y",0);l0(this,"vx",0);l0(this,"vz",0);l0(this,"phase",0);l0(this,"crouchT",0);l0(this,"yawVel",0);l0(this,"dip",0);l0(this,"lastGround",0);l0(this,"onStep",null);l0(this,"speed",0);this.env=o}teleport(o,t,n,s,a){this.x=o,this.z=t,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,t,n){var M,p,b;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const s=t.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const a=t.crouch?gd:t.run?$r:vd,c=Math.sin(this.yaw),i=-Math.cos(this.yaw),l=Math.cos(this.yaw),h=Math.sin(this.yaw);let u=c*t.move.y+l*t.move.x,v=i*t.move.y+h*t.move.x;const d=Math.hypot(u,v);d>1&&(u/=d,v/=d);const r=u*a,m=v*a,f=d>.01?7:9;this.vx+=(r-this.vx)*Math.min(1,o*f),this.vz+=(m-this.vz)*Math.min(1,o*f);const x=this.x,y=this.z,w=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let S=0;S<w;S++){const A=this.vx*o/w,E=this.vz*o/w,D=this.x+A,P=this.z+E;if(this.env.walkable(D,P)){this.x=D,this.z=P;continue}const _=(p=(M=this.env).slide)==null?void 0:p.call(M,D,P);_&&this.env.walkable(..._)?[this.x,this.z]=_:this.env.walkable(D,this.z)?(this.x=D,this.vz*=.5):this.env.walkable(this.x,P)?(this.z=P,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const g=Math.hypot(this.x-x,this.z-y);this.speed=o>0?g/o:0;const z=this.env.groundY(this.x,this.z);Math.abs(z-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=z,this.y+=(z-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const k=this.phase;this.phase+=g*(t.run?2.15:2.6),Math.floor(k/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((b=this.onStep)==null||b.call(this,this.speed))}apply(o,t,n){const s=this.eye-(this.eye-1.05)*this.crouchT,a=t,c=Math.min(1,this.speed/$r),i=Math.abs(Math.sin(this.phase))*(.022+.03*c)*a*Math.min(1,this.speed/.6),l=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),h=Math.sin(n*1.6)*.004*a,u=Math.cos(this.yaw),v=Math.sin(this.yaw);o.position.set(this.x+u*l,this.y+s+i+h-this.dip*a,this.z+v*l),o.rotation.order="YXZ";const d=ee.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*c;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*a,-this.yaw,d)}}function Yr(e,o,t=!1){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){const c=s.getChannelData(a);let i=0,l=0,h=0;for(let u=0;u<n;u++){const v=Math.random()*2-1;t?(i=.99765*i+v*.099,l=.963*l+v*.2965,h=.57*h+v*1.0526,c[u]=(i+l+h+v*.1848)*.18):c[u]=v}}return s}function Xr(e,o,t){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){const c=s.getChannelData(a);for(let i=0;i<n;i++){const l=i/e.sampleRate;c[i]=(Math.random()*2-1)*Math.pow(1-l/o,3)*.5}for(const i of t){const l=Math.floor((i+a*.0031)*e.sampleRate);l<n&&(c[l]+=.6*(1-i/o))}}return s}class xd{constructor(o){l0(this,"ctx",null);l0(this,"master");l0(this,"dry");l0(this,"wetIn");l0(this,"wetOut");l0(this,"passageSend");l0(this,"courtSend");l0(this,"noise");l0(this,"pink");l0(this,"cicadas",[]);l0(this,"pools");l0(this,"poolGain");l0(this,"poolPanner");l0(this,"outside");l0(this,"nextSong",0);l0(this,"nextVoice",0);l0(this,"birds");l0(this,"whistle");l0(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=Yr(t,3),this.pink=Yr(t,6,!0);const n=t.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=t.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(n).connect(s).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=t.createConvolver();a.buffer=Xr(t,.75,[.009,.018,.027,.041,.055]);const c=t.createConvolver();c.buffer=Xr(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(c).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=t,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,t,n,s=3,a=1.2){const c=this.ctx.createPanner();return c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=s,c.rolloffFactor=a,c.positionX.value=o,c.positionY.value=t,c.positionZ.value=n,c}beds(){const o=this.ctx;{const t=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const s=o.createGain();s.gain.value=.016;const a=o.createOscillator();a.frequency.value=.07;const c=o.createGain();c.gain.value=.009,a.connect(c).connect(s.gain),a.start(),t.connect(n).connect(s).connect(this.outside)}for(const[t,n,s]of[[-214,8.3,.67],[-75,11.8,.84]]){const a=o.createBiquadFilter();a.type="lowpass",a.frequency.value=750,a.Q.value=-3;const c=o.createGain();c.gain.value=.037;const i=o.createOscillator();i.frequency.value=1/n;const l=o.createGain();l.gain.value=.022,i.connect(l).connect(c.gain);const h=o.createGain();h.gain.value=420,i.connect(h).connect(a.frequency),i.start(),this.loop(this.pink,s).connect(a).connect(c).connect(this.panner(t,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const t=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const s=o.createOscillator();s.frequency.value=.6;const a=o.createGain();a.gain.value=300,s.connect(a).connect(n.frequency),s.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),t.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const t=this.ctx,n=[];for(const s of o)n.every(a=>Math.hypot(a.x-s.x,a.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const a=this.loop(this.noise,1),c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=4200+Math.random()*2500,c.Q.value=6;const i=t.createGain();i.gain.value=0;const l=t.createOscillator();l.type="square",l.frequency.value=55+Math.random()*60;const h=t.createGain();h.gain.value=.5,l.connect(h).connect(i.gain),l.start();const u=t.createGain();u.gain.value=0;const v=this.panner(s.x,3.5,s.z,2.5,1.4);a.connect(c).connect(i).connect(u).connect(v),v.connect(this.dry),v.connect(this.wetIn),this.cicadas.push({g:u,p:v,x:s.x,z:s.z})}}add(o){const t=o.filter(n=>n.kind==="cicada");this.birds.push(...t),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(t)}song(o,t){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const a=this.birds.filter(v=>{const d=Math.hypot(o-v.x,t-v.z);return d>5&&d<17}),c=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!c){this.nextSong=1/0;return}const i=this.panner(c.x,4.4,c.z,8,.65);i.connect(this.outside);const l=.91+Math.random()*.18;let h=n.currentTime+.04;const u=(v,d,r,m,f)=>{const x=n.createOscillator();x.setPeriodicWave(this.whistle);const y=v*(.9+Math.random()*.2);x.frequency.setValueAtTime(d*l,h),x.frequency.exponentialRampToValueAtTime(r*l,h+y*.32),x.frequency.exponentialRampToValueAtTime(m*l,h+y*.86),x.frequency.exponentialRampToValueAtTime(m*l*.92,h+y);const w=n.createGain();w.gain.setValueAtTime(0,h);const g=f*(2+Math.random()*.5);w.gain.linearRampToValueAtTime(g,h+.012),w.gain.exponentialRampToValueAtTime(g*.65,h+y*.62),w.gain.linearRampToValueAtTime(0,h+y),x.connect(w).connect(i),x.start(h),x.stop(h+y),h+=y+.008+Math.random()*.014};if(!s)u(.19,1740,2310,2100,.021),u(.1,2040,1790,1590,.016),h+=.08+Math.random()*.12,u(.13,1470,1690,2590,.019),Math.random()<.7&&u(.15,2610,2490,1780,.014);else{u(.095,2980,3550,2460,.012),h+=.1;const v=3+Math.floor(Math.random()*4);for(let d=0;d<v;d++){const r=3420-d*95;u(.062,r,r*1.15,r*.75,.012-d*.001)}}this.nextSong=h+2.2+Math.random()*4.8}step(o,t,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,a=s.currentTime,c=s.createBufferSource();c.buffer=this.noise;const i=s.createBiquadFilter(),l=s.createBiquadFilter(),h=s.createGain(),u=(n?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let v=.06;switch(o){case"glaze":i.type="bandpass",i.frequency.value=3200,i.Q.value=1.5,v=.09;break;case"pebble":i.type="bandpass",i.frequency.value=2200,i.Q.value=.6,v=.12;break;case"rubber":i.type="lowpass",i.frequency.value=320,i.Q.value=.7,v=.08;break;case"deck":i.type="bandpass",i.frequency.value=1500,i.Q.value=1,v=.05;break;default:i.type="bandpass",i.frequency.value=2400,i.Q.value=1.1,v=.06}if(l.type="peaking",l.frequency.value=350,l.gain.value=8,h.gain.setValueAtTime(0,a),h.gain.linearRampToValueAtTime(.32*u,a+.004),h.gain.exponentialRampToValueAtTime(.001,a+v),c.playbackRate.value=.94+Math.random()*.12,c.connect(i).connect(l).connect(h),h.connect(this.dry),h.connect(this.wetIn),c.start(a,Math.random()*2,v+.02),o==="pebble")for(let d=1;d<3;d++){const r=s.createBufferSource();r.buffer=this.noise;const m=s.createGain();m.gain.setValueAtTime(0,a+d*.025),m.gain.linearRampToValueAtTime(.12*u,a+d*.025+.003),m.gain.exponentialRampToValueAtTime(.001,a+d*.025+.04),r.connect(i),r.connect(m).connect(this.dry),r.start(a+d*.025,Math.random()*2,.05)}}update(o,t,n,s,a,c){if(!this.ctx)return;const i=this.ctx,l=i.listener,h=i.currentTime;l.positionX&&(l.positionX.setTargetAtTime(o,h,.05),l.positionY.setTargetAtTime(t,h,.05),l.positionZ.setTargetAtTime(n,h,.05),l.forwardX.setTargetAtTime(Math.sin(s),h,.05),l.forwardY.value=0,l.forwardZ.setTargetAtTime(-Math.cos(s),h,.05),l.upX.value=0,l.upY.value=1,l.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,h,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),h,.3),this.cicadas.forEach((d,r)=>{const m=Math.max(0,Math.sin(c*(.09+r*.013)+r*2.1));d.g.gain.setTargetAtTime(.019*m*m*(1-.6*a),h,.5)});let u=1/0,v;for(const d of this.pools){const r=Math.hypot(o-d.x,n-d.z);r<u&&(u=r,v=d)}v&&(this.poolPanner.positionX.value=v.x,this.poolPanner.positionZ.value=v.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-u/14),h,.4),this.outside.gain.setTargetAtTime(1-a*.59,h,.32),this.enabled&&h>=this.nextSong&&this.song(o,n)}}const $i=J0([-100.46,74.56],[45.08,-26.42]),Rn=(e,o)=>rt($i,e,o),Bd=(e,o)=>S0($i,e,o),bd={x0:-125,x1:-46,z0:38,z1:154};function js(e,o,t,n,s,a,c){const[i,l]=Rn(n,s);return{id:e,label:o,photo:"IMG_"+t,x:i,z:l,yaw:a,pitch:c,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const Yi=[js("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),js("E2A","Eva · pool gate",2504,.045,0,239.6,-12),js("E2B","Eva · bench",2727,38.4,0,235,-20),js("E2C","Teodoro · inland",2493,0,40,329.6,-15),js("E2D","Eva · paving",2732,18.8,0,218,-45),js("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[o1,Zr]=Qr.find(e=>e.id==="jorge").points,yd=J0([o1[0],o1[1]],[Zr[0]-o1[0],Zr[1]-o1[1]]),ya=(e,o)=>rt(yd,e,o),Md={x0:-140,x1:-15,z0:100,z1:198};function qs(e,o,t,n,s,a,c,i){const[l,h]=ya(n,s);return{id:e,label:o,photo:"IMG_"+t,x:l,z:h,yaw:a,pitch:c,fov:62,note:i}}const Xi=[qs("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),qs("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),qs("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),qs("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),qs("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),qs("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],kd=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),zd=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],Sd={x0:-130,x1:49,z0:90,z1:245},Zi=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...zd,...kd],I1=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:ht(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function Pd(e){if(!e)return null;const o=e.toUpperCase();return o==="X3"?I1[0]:I1.find(t=>t.id===o)??null}function la(e,o,t,n,s,a,c=a+.3){const i=J0(o,[n[0]-o[0],n[1]-o[1]]);return{a:e,b:t,frame:i,strip:a,mouth:c,length:S0(i,...n)[0],cross:S0(i,...s)[0]}}const Ki=[la("elena",Rn(-24.5,0),"eva",Rn(-13,0),Rn(-16.9,0),.5),la("elena",Rn(56,0),"eva",Rn(47,0),Rn(51.4,0),.36),la("eva",Rn(0,76),"jorge",ya(93.415,-2),[-60.1,142.8],.34),la("jorge",ya(39,0),"coast",ya(39,6),ya(39,2.4),4),la("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],Kr=.7,Id=.4;function _d(e,o,t){return Ki.some(n=>{if(e!==n.a&&e!==n.b)return!1;const[s,a]=S0(n.frame,o,t);return Math.abs(a)>n.strip?!1:e===n.a?s>=0&&s<=n.cross+Kr:s>=n.cross-Kr&&s<=n.length})}function Ad(e,o,t){for(const n of Ki){if(e!==n.a&&e!==n.b)continue;const[s,a]=S0(n.frame,o,t);if(s<0||s>n.length||Math.abs(a)>n.mouth)continue;const c=e===n.a?1:-1;if((s-n.cross)*c<Id)continue;const i=Math.max(-n.strip+.05,Math.min(n.strip-.05,a));return{to:c>0?n.b:n.a,spot:rt(n.frame,s,i),back:rt(n.frame,n.cross-c*.8,i)}}return null}const[n1,s1]=h2.points,a1=J0([(n1[0]+s1[0])/2,(n1[1]+s1[1])/2],[s1[1]-n1[1],n1[0]-s1[0]]);function Gd(e,o,t,n){if(e!=="coast")return null;const[s,a]=S0(a1,o,t),c=Math.sin(n)*a1.ax-Math.cos(n)*a1.az;return Math.abs(s)>.75||Math.abs(a)>.6||c*-Math.sign(s)<.6?null:rt(a1,-Math.sign(s)*1.1,0)}const pe=e=>document.getElementById(e);function ha(e,o){pe("loader-bar").style.width=Math.round(e*100)+"%",pe("loader-text").textContent=o}function qc(e){const o=pe("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",pe("loader").hidden=!0}const Td=()=>new Promise(e=>requestAnimationFrame(()=>e()));function Ed(e,o){if(bo(uo[1],e,o)||bo(uo[2],e,o))return"Calle Elena · covered walkway";if(bo(uo[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Z0.x0&&e<Z0.x1&&o>Z0.z0&&o<Z0.z1)return"North pool";if(e>2&&o>68)return"Picasso beach lane · provisional";if(We(e,o,Xs)||We(e,o,Zs))return"Main car park · provisional";if(e>-92&&ja(e,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(e>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let t="",n=9;for(const s of Fo){const a=Yn(s,e,o).d;a<n&&(n=a,t=s.name)}return t}const Uo={elena:{views:[...Oc,...I1],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:Yi,bounds:bd,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:Xi,bounds:Md,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:Zi,bounds:Sd,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function Dd(){var q0;d2(),N2();const e=_l(),o=(q0=e.cam)==null?void 0:q0.toUpperCase();let t=["eva","jorge","coast"].find(st=>Uo[st].views.some(_t=>_t.id===o))??"elena";const n=()=>Uo[t].views[0];J5();{const st=new URLSearchParams(location.search);st.get("el")&&(Us.el=Number(st.get("el"))),st.get("az")&&(Us.az=Number(st.get("az")))}ca&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const s=pe("view"),a=new _r(e.time?{time:e.time}:{});e.quality?a.value.quality=e.quality:ca&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=_r.defaultQuality(!0)),(e.cam||!e.hud)&&(a.value.flashlight=!1);let c;try{c=new Xl(s,()=>a.value)}catch(st){qc("WebGL 2 is required. "+st.message);return}if(!c.caps.webgl2||!c.caps.halfFloat){qc("This browser lacks WebGL 2 with half-float render targets.");return}c.debug=e.debug;const i=c.renderer,l=new Lc,h=new q2(62,16/9,.05,400);l.add(h),ha(.05,"Lighting the sky");const u=new o5(i);l.add(u.dome);const v=new R2(16777215,1);v.castShadow=!0,l.add(v,v.target),c.sun=v;const d=new W2(16773596,0,22,.42,.55,1.6);d.position.set(.12,-.18,0),d.target.position.set(0,-.3,-4),h.add(d,d.target);let r=n().shafts??1,m=n().warm??0,f=0;c.viewEV=n().ev??0;let x=wr(a.value.time);const y=()=>Uo[t].bounds??[void 0,K2,J2][f],w=()=>{Q5(v,x.dir,Nn[a.value.quality].shadowSize,y()),i.shadowMap.needsUpdate=!0},g=()=>f>0&&a.value.time==="golden"?.85:m,z=()=>{U0.uSkyWarm.value=g(),x=wr(a.value.time),v.color.copy(x.colour),v.intensity=U0.uSunIntensity.value,c.sunColor.copy(x.colour).multiplyScalar(U0.uSunIntensity.value/7),c.shaftGain=(a.value.time==="golden"?3.45:1)*r,c.flare=a.value.time==="midday"?.5:1,w(),u.refreshEnvironment(l);const st=Math.max(.1,Math.sin(x.sun.elevation*Math.PI/180)),_t=U0.uSunIntensity.value*Math.pow(st,.6)*.42*(1+.9*U0.uSkyWarm.value);U0.uGroundBounce.value.setRGB(x.colour.r*.4*_t,x.colour.g*.26*_t,x.colour.b*.17*_t)},k=Nn[a.value.quality];c.setQuality(k);const M=()=>Math.min(window.devicePixelRatio||1,2),p=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],b=()=>{const[st,_t]=p();c.fit(st,_t,e.w?1:M()),h.aspect=st/_t,h.fov=st<_t?78:62,h.updateProjectionMatrix()};b(),z(),ha(.15,"Building "+Uo[t].name),await Td();const A={elena:async()=>{var Kt;const st=t3().catch(e0=>(console.warn("Miguel banana unavailable",e0),null)),_t=await md(l,(e0,y0)=>ha(.15+.7*e0,y0),Nn[a.value.quality]),Wt=await st;return Wt&&((Kt=_t.group.getObjectByName("W1"))==null||Kt.add(Wt)),_t},eva:async()=>(await N1(async()=>{const{buildEva:st}=await import("./index-BVOEUnJv.js");return{buildEva:st}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]),import.meta.url)).buildEva(l),jorge:async()=>(await N1(async()=>{const{buildJorge:st}=await import("./index-BE10DpIQ.js");return{buildJorge:st}},__vite__mapDeps([15,1,2,4,5,8,9,6,7,10,11,12,13,14]),import.meta.url)).buildJorge(l),coast:async()=>(await N1(async()=>{const{buildCoast:st}=await import("./index-DAabW-7v.js");return{buildCoast:st}},__vite__mapDeps([16,1,2,8,4,5,9,17,7,10,18,6,11,12,13,14]),import.meta.url)).buildCoast(l)},E={},D=async st=>{const _t=E[st];if(_t)return _t;const Wt=await A[st](),Kt=Wt.walkable;return Wt.walkable=(e0,y0)=>Kt(e0,y0)||_d(st,e0,y0),E[st]=Wt};let P=await D(t);c.setAirBoxes(P.airs),i.shadowMap.needsUpdate=!0;const _=new wd({walkable:(st,_t)=>P.walkable(st,_t),groundY:(st,_t)=>P.groundY(st,_t),slide:(st,_t)=>{var Wt;return(Wt=P.slide)==null?void 0:Wt.call(P,st,_t)}});function G(st=!1){var e0;const _t=t==="elena"&&(f>0?_.x>-103||_.z<-15:_.x>-95||_.z<-25),Wt=f===2?_.z>22&&_.x>-48:_.z>28&&_.x>-42,Kt=_t?Wt?2:1:0;Kt!==f&&(f=Kt,U0.uSkyWarm.value!==g()?z():w()),(e0=P.sections)!=null&&e0.update(_.x,_.z,st)&&(i.shadowMap.needsUpdate=!0)}const j=new xd(P.emitters);j.setEnabled(a.value.sound);let R=Uo[t].bounds?Uo[t].views.find(st=>st.id===o):Il(e.cam)??Pd(e.cam)??null;const T=(st,_t=!0)=>{_.teleport(st.x,st.z,st.yaw,st.pitch,st.y),G(!0);const Wt=st.time??"golden";_t&&(c.viewEV=st.ev??0);const Kt=st.sunEl??NaN,e0=st.sunAz??NaN;_t&&(m=st.warm??0);const y0=_t?g():U0.uSkyWarm.value,de=!(Object.is(Un.el,Kt)&&Object.is(Un.az,e0))||y0!==U0.uSkyWarm.value;if(U0.uSkyWarm.value=y0,_t&&(r=st.shafts??1,c.shaftGain=(a.value.time==="golden"?3.45:1)*r,Un.el=Kt,Un.az=e0),_t&&(!e.time&&a.value.time!==Wt||de)){e.time||(a.value.time=Wt),z();const fe=document.getElementById("s-time");fe&&(fe.value=Wt)}if(c.glareWorld=null,c.glareAmt=0,_t&&st.glare){_.apply(h,0,0),h.updateMatrixWorld();const W0=new at(st.glare[0]*2-1,st.glare[1]*2-1,.5).unproject(h).sub(h.position).normalize();c.glareWorld=h.position.clone().addScaledVector(W0,11),c.glareAmt=st.glare[2]}const xe=pe("compare");xe.src="photos-ref/"+st.photo+".jpg"};T(R??n(),!!R);const q=B2(location.search),C=!!q&&P.walkable(q[0],q[1]);C&&(_.teleport(...q),c.glareWorld=null,c.glareAmt=0,G(!0));for(const st of document.querySelectorAll(".to-base")){const _t=()=>{st.href=cr(_,(R==null?void 0:R.id)??null)};for(const Wt of["pointerdown","contextmenu","focus","click"])st.addEventListener(Wt,_t)}_.apply(h,0,0),ha(.92,"Compiling shaders"),await i.compileAsync(l,h),ha(1,"Ready"),pe("loader").hidden=!0;let W=e.autostart||!e.hud?"play":"title",H=!!R&&(!e.hud||e.autostart)&&!e.hud;const N=new Set,V={move:new je,run:!1,crouch:!1,lookDX:0,lookDY:0};let U=!1,Q=!1;const ct={id:-1,x:0,y:0,cx:0,cy:0},wt={id:-1,x:0,y:0};let pt=!1,qt=0,Nt=0;const $t=.0022,i0=pe("hud"),xt=pe("panel"),n0=pe("title"),d0=st=>{const _t=pe("toast");_t.textContent=st,_t.classList.add("show"),clearTimeout(d0.h),d0.h=window.setTimeout(()=>_t.classList.remove("show"),1800)};let Et;const yt=st=>{W=st,Et==null||Et.setEnabled(st==="play"&&e.hud),n0.hidden=st!=="title",i0.hidden=st==="title"||!e.hud,xt.hidden=st!=="pause",st!=="play"&&document.pointerLockElement&&document.exitPointerLock()};yt(W),q&&!C&&d0("You can't stand at that spot in Afterlight yet");const f0=()=>{W==="play"&&a.value.sound&&j.start()};window.addEventListener("click",f0),window.addEventListener("pointerdown",f0),window.addEventListener("touchend",f0,{passive:!0});const Zt=()=>{if(!(ca||!e.hud))try{const st=s.requestPointerLock();st&&typeof st.catch=="function"&&st.catch(()=>{})}catch{}};pe("explore").addEventListener("click",()=>{H=!1,yt("play"),Zt()});const Ct=()=>yt("pause");pe("title-gear").addEventListener("click",Ct),pe("btn-pause").addEventListener("click",Ct),pe("panel-close").addEventListener("click",()=>yt(n0.hidden||W!=="title"?"play":"title")),pe("btn-resume").addEventListener("click",()=>{yt("play"),Zt()}),pe("btn-restart").addEventListener("click",()=>{T(n()),yt("play"),Zt(),d0(Uo[t].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&W==="play"&&!ca&&!(Et!=null&&Et.isBusy())&&yt("pause")}),s.addEventListener("click",()=>{W==="play"&&!document.pointerLockElement&&Zt()}),window.addEventListener("keydown",st=>{var _t,Wt;Et!=null&&Et.isBusy()||(st.repeat||f0(),N.add(st.code),st.code==="Escape"&&(W==="pause"?(yt("play"),Zt()):W==="play"&&yt("pause")),W==="play"&&(st.code==="KeyF"&&!st.shiftKey&&(a.set("flashlight",!a.value.flashlight),d0(a.value.flashlight?"Torch on":"Torch off")),st.code==="KeyF"&&st.shiftKey&&((Wt=(_t=document.documentElement).requestFullscreen)==null||Wt.call(_t)),st.code==="KeyG"&&(a.set("bounce",!a.value.bounce),d0(a.value.bounce?"Bounced light on":"Bounced light off")),st.code==="KeyC"&&(U=!U),st.code==="KeyP"&&zt()))}),window.addEventListener("keyup",st=>N.delete(st.code)),window.addEventListener("blur",()=>N.clear()),document.addEventListener("mousemove",st=>{W==="play"&&(document.pointerLockElement===s?(V.lookDX+=st.movementX*$t,V.lookDY+=st.movementY*$t):pt&&(V.lookDX+=(st.clientX-qt)*$t*1.4,V.lookDY+=(st.clientY-Nt)*$t*1.4,qt=st.clientX,Nt=st.clientY))}),s.addEventListener("mousedown",st=>{pt=!0,qt=st.clientX,Nt=st.clientY}),window.addEventListener("mouseup",()=>pt=!1);const Qt=pe("stick"),Ft=Qt.querySelector("i");Qt.addEventListener("touchstart",st=>{const _t=st.changedTouches[0],Wt=Qt.getBoundingClientRect();ct.id=_t.identifier,ct.cx=Wt.left+Wt.width/2,ct.cy=Wt.top+Wt.height/2,ct.x=(_t.clientX-ct.cx)/(Wt.width/2),ct.y=(_t.clientY-ct.cy)/(Wt.height/2),st.preventDefault()},{passive:!1});const O=st=>{for(const _t of Array.from(st.changedTouches))if(_t.identifier===ct.id){const Wt=Qt.getBoundingClientRect();let Kt=(_t.clientX-ct.cx)/(Wt.width/2),e0=(_t.clientY-ct.cy)/(Wt.height/2);const y0=Math.hypot(Kt,e0);y0>1&&(Kt/=y0,e0/=y0),ct.x=Kt,ct.y=e0,Ft.style.transform="translate("+Kt*34+"px,"+e0*34+"px)"}else _t.identifier===wt.id&&(V.lookDX+=(_t.clientX-wt.x)*.0048,V.lookDY+=(_t.clientY-wt.y)*.0048,wt.x=_t.clientX,wt.y=_t.clientY);st.preventDefault()},X=st=>{for(const _t of Array.from(st.changedTouches))_t.identifier===ct.id&&(ct.id=-1,ct.x=ct.y=0,Ft.style.transform=""),_t.identifier===wt.id&&(wt.id=-1)};s.addEventListener("touchstart",st=>{if(W!=="play")return;const _t=st.changedTouches[0];wt.id<0&&(wt.id=_t.identifier,wt.x=_t.clientX,wt.y=_t.clientY),st.preventDefault()},{passive:!1}),window.addEventListener("touchmove",O,{passive:!1}),window.addEventListener("touchend",X),window.addEventListener("touchcancel",X),pe("btn-crouch").addEventListener("click",()=>U=!U),pe("btn-run").addEventListener("click",()=>{Q=!Q,pe("btn-run").classList.toggle("on",Q)}),pe("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const K=[["exposure",st=>(st>=0?"+":"")+st.toFixed(1)+" EV"],["bodycam",st=>Math.round(st*100)+"%"],["motion",st=>Math.round(st*100)+"%"],["sharpness",st=>Math.round(st*100)+"%"]];for(const[st,_t]of K){const Wt=pe("s-"+st),Kt=pe("o-"+st);Wt.value=String(a.value[st]),Kt.textContent=_t(Number(Wt.value)),Wt.addEventListener("input",()=>{a.set(st,Number(Wt.value)),Kt.textContent=_t(Number(Wt.value))})}const et=pe("s-quality"),mt=()=>et.querySelectorAll("button").forEach(st=>st.classList.toggle("on",st.dataset.q===a.value.quality));mt(),et.querySelectorAll("button").forEach(st=>st.addEventListener("click",()=>{const _t=st.dataset.q;a.set("quality",_t),c.setQuality(Nn[_t]),b(),z(),mt(),d0(Nn[_t].label)}));const Z=pe("s-time");Z.value=a.value.time,Z.addEventListener("change",()=>{a.set("time",Z.value),z()});const ut=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[st,_t]of ut){const Wt=pe(st);Wt.checked=!!a.value[_t],Wt.addEventListener("change",()=>a.set(_t,Wt.checked))}a.on((st,_t)=>{for(const[Wt,Kt]of ut)Kt===_t&&(pe(Wt).checked=!!st[Kt]);_t==="sound"&&(j.setEnabled(st.sound),st.sound&&j.start())});const It=pe("photo-views");for(const st of[...Oc,...I1,...Zi,...Xi,...Yi]){const _t=document.createElement("button");_t.innerHTML="<b>"+st.id+"</b>"+st.label,_t.title=st.note+" ("+st.photo+")",_t.addEventListener("click",()=>{yt("play"),Zt();const Wt=Object.keys(Uo).find(Kt=>Uo[Kt].views.includes(st));Wt===t?T(st):Ut(Wt,()=>T(st))}),It.appendChild(_t)}const bt=pe("t-compare");bt.addEventListener("change",()=>pe("compare").hidden=!bt.checked);const zt=()=>{c.render(l,h,{time:performance.now()/1e3,dt:1/60});const st=s.toDataURL("image/jpeg",.92),_t=document.createElement("a"),Wt=new Date,Kt=e0=>String(e0).padStart(2,"0");_t.download="villacana-"+Wt.getFullYear()+"-"+Kt(Wt.getMonth()+1)+"-"+Kt(Wt.getDate())+"T"+Kt(Wt.getHours())+"-"+Kt(Wt.getMinutes())+"-"+Kt(Wt.getSeconds())+".jpg",_t.href=st,_t.click(),d0("Still saved")};pe("btn-save").addEventListener("click",zt),e.hud&&(Et=L2({source:"afterlight",scene:l,camera:h,canvas:s,ignoreObject:u.dome,standing:()=>({position:[_.x,_.y,_.z],view:"first"}),links:()=>({openUrl:new URL(V2(_,(R==null?void 0:R.id)??null),location.href).href,inspectUrl:new URL(cr(_,(R==null?void 0:R.id)??null),location.href).href}),resetInput:()=>{N.clear(),pt=!1,ct.id=wt.id=-1,ct.x=ct.y=0},draw:()=>c.render(l,h,{time:performance.now()/1e3,dt:1/60}),onBusyChange:st=>{st&&document.pointerLockElement&&document.exitPointerLock()}}),Et.setEnabled(W==="play")),window.addEventListener("resize",b);const Gt=pe("veil");let Yt=!1,Lt=0;const s0=st=>new Promise(_t=>setTimeout(_t,st)),o0=async(st,_t)=>{if(!Yt){Yt=!0,Lt=performance.now(),Gt.textContent=st,Gt.classList.add("on");try{await s0(200),await _t()}finally{Yt=!1,Gt.classList.remove("on")}}},Ut=(st,_t,Wt)=>o0(E[st]?"":"Opening "+Uo[st].name,async()=>{let Kt;try{const e0=!E[st];Kt=await D(st),e0&&j.add(Kt.emitters)}catch(e0){console.warn("Could not open "+st,e0),Wt==null||Wt(),d0("Could not open "+Uo[st].name+". Check your connection");return}l.remove(P.group),l.add(Kt.group),P=Kt,t=st,R=n(),f=0,c.glareWorld=null,c.glareAmt=0,c.setAirBoxes(P.airs),z(),_t(),G(!0),_.apply(h,0,0),await i.compileAsync(l,h),i.shadowMap.needsUpdate=!0}),t0=(st,_t)=>_.teleport(st,_t,_.yaw*180/Math.PI,_.pitch*180/Math.PI),w0=()=>{if(Yt)return;const st=Ad(t,_.x,_.z);if(st){Ut(st.to,()=>t0(...st.spot),()=>t0(...st.back));return}const _t=Gd(t,_.x,_.z,_.yaw);_t&&o0("",()=>t0(..._t))};let x0=performance.now(),V0=0,G0=0,Jt=0,a0=0,p0="",h0=0;const m0={camera:h,pipeline:c,scene:l,store:a,player:_,frames:0,fps:0,openPanel:Ct,goHero:T,get world(){return P},get region(){return t},get moving(){return Yt},builds:()=>E};window.__pilot=m0;const A0=st=>{const _t=Math.min(.1,(st-x0)/1e3);if(x0=st,Yt&&Gt.classList.contains("on")&&st-Lt>200){requestAnimationFrame(A0);return}const Wt=st/1e3;U0.uTime.value=Wt;const Kt=a.value;if(U0.uBounce.value+=((Kt.bounce?1:0)-U0.uBounce.value)*Math.min(1,_t*6),d.intensity=Kt.flashlight?14:0,Yt)_.speed=0;else if(W==="play"&&!H){const e0=y0=>N.has(y0)?1:0;V.move.set(e0("KeyD")-e0("KeyA")+ct.x,e0("KeyW")+e0("ArrowUp")-e0("KeyS")-e0("ArrowDown")-ct.y),V.lookDX+=(e0("ArrowRight")-e0("ArrowLeft"))*_t*1.8,V.run=N.has("ShiftLeft")||N.has("ShiftRight")||Q||Math.hypot(ct.x,ct.y)>.95,V.crouch=U,_.update(_t,V,Kt.motion),w0()}else W==="title"&&(V.lookDX=Math.sin(Wt*.15)*6e-4,V.lookDY=0,V.move.set(0,0),_.update(_t,V,Kt.motion));if(V.lookDX=0,V.lookDY=0,_.apply(h,H?0:Kt.motion,Wt),G(),u.follow(h),j.update(h.position.x,h.position.y,h.position.z,_.yaw,P.coverAt(_.x,_.z),Wt),W==="play"&&e.hud){const e0=Uo[t].place??Ed(_.x,_.z);e0!==p0&&(p0=e0,h0=Wt,pe("place").textContent=e0),pe("place").style.opacity=Wt-h0<3.5?"1":"0"}P.motes.group.visible=Kt.shafts,P.motes.bind(v,c.height/(2*Math.tan(h.fov*Math.PI/360))),c.render(l,h,{time:Wt,dt:_t}),V0++,a0++,Jt+=_t,Jt>1&&(G0=a0/Jt,a0=0,Jt=0),m0.frames=V0,m0.fps=Math.round(G0),requestAnimationFrame(A0)};_.onStep=st=>j.step(P.surfaceAt(_.x,_.z),st,V.crouch),requestAnimationFrame(A0)}Dd().catch(e=>qc(String(e&&e.message?e.message:e)));export{j0 as M,$i as a,pd as b,yd as c,ya as d,xi as e,ld as f,rd as g,We as h,No as i,Bd as l,g0 as m,D1 as p,jt as r,S0 as t,me as x};
