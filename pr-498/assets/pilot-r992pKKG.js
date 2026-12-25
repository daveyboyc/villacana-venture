const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-CrhT2gW7.js","./materials-NfnKT7jL.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-BhcEukyK.js","./play-notes-store-DkdTPT-6.js","./geom-nXPzhRTs.js","./materials-InPDIGyU.js","./slice-buildings-C1JOesh1.js","./main-pool-lawn-hpuPpIwq.js","./silvia-paving-Ce_SUxl7.js","./catalog-BoZwf1YI.js","./modulepreload-polyfill-B5Qt9EMX.js","./notes-tool-DFq40EvQ.js","./notes-tool-9mmj261b.css","./site-links-BFOZq_-j.js","./index-xAH-ijgn.js","./index-vTe-kJtx.js","./smooth-path-CXoWLKuv.js","./dali_car_park_details-Bue_kywS.js"])))=>i.map(i=>d[i]);
var ri=Object.defineProperty;var ii=(e,o,t)=>o in e?ri(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var O0=(e,o,t)=>ii(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{I as rr,J as ne,K as lo,L as Jn,M as ir,s as li,N as Ds,E as Mn,O as fi,P as Rs,m as pn,Q as Ho,R as pc,n as Xe,S as Ye,T as Vn,U as hi,V as bo,W as Le,X as Qa,Y as ha,Z as Qn,$ as mc,a0 as Ls,a1 as di,a2 as Ga,a3 as Ie,a4 as F1,a5 as as,a6 as vc,a7 as ui,q as pi,H as mi,_ as da}from"./play-notes-store-DkdTPT-6.js";import{V as io,C as yt,a as o0,D as vi,R as tc,H as ea,B as jo,F as ye,O as gi,S as ec,M as $t,b as oc,W as lr,L as a1,c as De,d as Ne,U as Ra,e as wi,f as xi,N as bi,g as yi,P as Mi,h as zi,i as Si,j as ee,I as Go,k as ki,l as Pi,m as Ai,n as Ti,o as d1,p as fr,q as hr,r as Ei,s as Ii,t as qo,G as go,u as oa,v as gc,w as sc,x as u1,Q as qs,y as Ps,z as Ci,A as Di,E as nc,J as yo,K as Us,T as dr,X as qi,Y as G1,Z as Vo,_ as Jo,$ as _i,a0 as Gi,a1 as c1,a2 as Xs,a3 as ur,a4 as Ri,a5 as wc,a6 as Wi,a7 as Li,a8 as ji,a9 as Fi,aa as Bi,ab as Ni}from"./materials-NfnKT7jL.js";import{c as so,d as ls,a as ho,b as sa,e as zn,p as Vi,f as ua,g as Ts,l as xc,h as R1,m as Ui}from"./notes-tool-DFq40EvQ.js";import{a as Hi}from"./asset-DmZE65Zp.js";import{m as $i,r as Oi,b as bc,a as Yi}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";function ko(e){let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length];o+=n[0]*s[1]-s[0]*n[1]}return o/2}function je(e,o,t){let n=!1;for(let s=0,a=t.length-1;s<t.length;a=s++){const c=t[s][0],f=t[s][1],d=t[a][0],l=t[a][1];f>o!=l>o&&e<(d-c)*(o-f)/(l-f)+c&&(n=!n)}return n}function ac(e,o,t,n,s,a){const c=s-t,f=a-n,d=c*c+f*f;let l=d>0?((e-t)*c+(o-n)*f)/d:0;return l=Math.max(0,Math.min(1,l)),Math.hypot(e-(t+l*c),o-(n+l*f))}function Lo(e,o,t){let n=1/0;for(let s=0;s+1<t.length;s++)n=Math.min(n,ac(e,o,t[s][0],t[s][1],t[s+1][0],t[s+1][1]));return n}function cc(e){let o=1/0,t=1/0,n=-1/0,s=-1/0;for(const a of e)o=Math.min(o,a[0]),t=Math.min(t,a[1]),n=Math.max(n,a[0]),s=Math.max(s,a[1]);return[o,t,n,s]}function on(e){let o=0,t=0;for(const n of e)o+=n[0],t+=n[1];return[o/e.length,t/e.length]}function Qt(e,o){const t=Math.hypot(o[0],o[1]),n=o[0]/t,s=o[1]/t;return{ox:e[0],oz:e[1],ax:n,az:s,cx:-s,cz:n}}function vt(e,o,t){const n=o-e.ox,s=t-e.oz;return[n*e.ax+s*e.az,n*e.cx+s*e.cz]}function Q(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const $e=(e,o,t)=>Math.max(o,Math.min(t,e)),l0=(e,o,t)=>e+(o-e)*t,cs=(e,o,t)=>{const n=$e((t-e)/(o-e),0,1);return n*n*(3-2*n)},mo={axis:rr.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},re={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:ne.end,stoneFrom:ne.across[0]}},yc={along:8*re.ramp.pitch-re.gate,across:2*re.ramp.pitch-(re.ramp.crossPhase+1.5*re.ramp.pitch)},ot=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:Mc,apron:pa,lane:ma}=mo,pr=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Mc.along.map(ot)}));
  vec2 d = p - vec2(${Mc.origin.map(ot)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${ot(mo.crossing)};
  pitch = apron ? ${ot(pa.pitch)} : ${ot(ma.pitch)};
  edge = (apron ? ${ot(pa.edge)} : ${ot(ma.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${ot(mo.slot)} : ${ot(mo.crossing)}),
              w.y + (apron ? ${ot(pa.crossPhase)} : ${ot(ma.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${ot(mo.slot)}) < ${ot(mo.slotHalfBand)}
      || abs(w.x-${ot(mo.crossing)}) < ${ot(mo.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:zc,ramp:Xi,porch:Sc}=re,Zi=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${ot(zc.phase)},0.);
  vec2 landing = (p + vec2(${ot(yc.along)},${ot(yc.across)}))
                  * (${ot(zc.pitch)}/${ot(Xi.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${ot(Sc.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${ot(Sc.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Ki=`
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
`,Zs=Qt(mo.axis.origin,mo.axis.along),To=(e,o)=>vt(Zs,e,o),be=(e,o)=>Q(Zs,e,o),mr=30,Ji=Qt(so.foot,[so.toward[0]-so.foot[0],so.toward[1]-so.foot[1]]),rc=e=>Q(Ji,mr,-e),na=To(...rc(0))[0],Sn=[[2,.85],[6.4,.95],[mo.slot,.57],[mo.crossing,.57],[na,.6]];function mn(e){for(let o=1;o<Sn.length;o++){const[t,n]=Sn[o-1],[s,a]=Sn[o];if(e<=s)return n+(a-n)*Math.max(0,(e-t)/(s-t))}return .6}function Qi(e,o){const[t,n]=To(e,o);return t>=2&&t<na&&Math.abs(n)<1.15?mn(t):void 0}function t2(e,o){const[t,n]=To(e,o);return t>=2.2&&t<na+.35&&Math.abs(n)<(t<=11.45?.78:.69)}function Wa(e,o){const[t,n]=To(e,o);return t<25.6&&Math.abs(n)<2.3}function e2(e,o){const[t,n]=To(e,o);return t>14&&t<25.7&&n>0&&n<2.25}function o2(e,o){const[t,n]=To(e,o);return n>0&&n<1.25&&(Math.abs(t-17.48)<.93&&n>.67||Math.abs(t-22.83)<.86&&n>.54)}function No(e){const o=e.map(t=>t.length);return()=>e.forEach((t,n)=>{t.length=o[n]})}const Es={x:-170.47,z:63.99,turn:-45,soil:.6},vr=-.54,zo=e=>e+vr,to={x0:-125,x1:36,z0:-86,z1:103},s2={x0:-124,x1:34,z0:-84,z1:102},[B1,t1]=lo.wall.points,gr=Math.hypot(t1[0]-B1[0],t1[1]-B1[1]),hs=Qt(t1,[t1[0]-B1[0],t1[1]-B1[1]]);function He(e,o){return Q(hs,e,-o)}function ic(e,o){const[t,n]=vt(hs,e,o);return[t,-n]}const va=Jn.frame.origin,kc=Jn.frame.toward,Ws=Qt(va,[kc[0]-va[0],kc[1]-va[1]]);function ds(e,o){return Q(Ws,e,o)}function n2(e,o){return vt(Ws,e,o)}const aa=e=>{const o=ir.streets.find(t=>t.id===e);if(!o)throw new Error("Missing street in street_layout.json: "+e);return o.points},kn=ir.mainParkingRing,N1=aa("picasso"),r1=aa("picasso-beach-lane"),_s=aa("picasso-access"),V1=aa("bolivia"),e1=r1[0],U1=r1[r1.length-1],vn=Math.hypot(U1[0]-e1[0],U1[1]-e1[1]),gn=Qt(e1,[U1[0]-e1[0],U1[1]-e1[1]]);function gs(e,o){return Q(gn,e,-o)}function wr(e,o){const[t,n]=vt(gn,e,o);return[t,-n]}const Pn=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],ts=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],H1=lo.island.centre,xr=lo.island.radius,Pc=Math.atan2(-Ws.cz,-Ws.cx),Ac=Math.atan2(-hs.az,-hs.ax),[ga,Tc]=lo.centreRow.points,La=Qt(ga,[Tc[0]-ga[0],Tc[1]-ga[1]]),a2=Math.atan2(La.az,La.ax),[wa,Ec]=lo.southRow.points,c2=Qt(wa,[Ec[0]-wa[0],Ec[1]-wa[1]]),br=[...[8,16,26,36,48,58,68].map((e,o)=>{const[t,n]=ds(e,.35);return{id:`west-n-${o}`,x:t,z:n,angle:Pc,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((e,o)=>{const[t,n]=ds(e,.35);return{id:`west-s-${o}`,x:t,z:n,angle:Pc,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((e,o)=>{const t=o%2===0,[n,s]=Q(La,e,t?-2.4:2.4);return{id:`centre-${o}`,x:n,z:s,angle:a2+(t?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Ac,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Ac,length:3.9,width:1.72,height:1.46,seed:.78}],i1=ls.centreRowPalms.items.map(e=>e.at),r2=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],i2=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],l2=ho.parterre.corners,ja=Ds.mouth.bollard;function r0(e,o){let t=li(e,o)+vr;const[n,s]=To(e,o);if(n>=122&&n<=130&&Math.abs(s)<=4){const a=$e((128-n)/5,0,1);t=t+(-.27-t)*a*$e((4-Math.abs(s))/1.5,0,1)}return t}function f2(e,o){const[t,n]=To(e,o);return!!(t>=123&&t<=143&&Math.abs(n)<=5.5||e>=to.x0&&e<=to.x1&&o>=to.z0&&o<=to.z1&&(je(e,o,kn)||je(e,o,Pn)||je(e,o,ts)||Lo(e,o,_s)<=5.5||Lo(e,o,N1)<=7.5||Lo(e,o,r1)<=6.5||Lo(e,o,V1)<=6))}function h2(e,o){if(!f2(e,o))return;let t=r0(e,o);const[n,s]=ic(e,o);if(n>=-.8&&n<=27){const f=n>=2&&n<=10.2?-2.4:0,d=n>=14?2.6:1.65;s>=f&&s<=d&&(t+=.12*$e((27-n)/2.2,0,1))}const[a,c]=wr(e,o);if(a>=0&&a<=vn&&c>=-2.95&&c<=-1.65&&(t+=.12),je(e,o,ts)){const[,f]=vt(c2,e,o);if(f>=1.95&&f<=3.25)t+=.28*$e((f-1.95)/1.3,0,1);else if(f>3.25){const d=$e((f-3.25)/2.4,0,1);t+=.28*(1-d)+.02*d}}return t}function d2(e,o,t=.28){for(const n of br){const s=e-n.x,a=o-n.z,c=Math.cos(n.angle),f=Math.sin(n.angle),d=s*c+a*f,l=-s*f+a*c;if(Math.abs(d)<n.length*.5+t&&Math.abs(l)<n.width*.5+t)return!0}return!1}function u2(e,o){if(e<to.x0||e>to.x1||o<to.z0||o>to.z1)return!1;let t=!1;const[n,s]=To(e,o);n>=122.3&&n<=141.5&&Math.abs(s)<(n<134?.68:1.55)&&(t=!0),!t&&Lo(e,o,_s)<=.85&&(t=!0),!t&&(je(e,o,kn)||je(e,o,Pn))&&(t=!0),!t&&je(e,o,ts)&&(t=!0),!t&&(Lo(e,o,V1)<=2.3||Lo(e,o,N1)<=2.75)&&(t=!0);const[a,c]=wr(e,o);if(!t&&a>=-1.5&&a<=vn+1.2&&c>=-2.7&&c<=1.45&&(t=!0),!t)return!1;const[f,d]=ic(e,o);if(f>=-gr-.25&&f<=.35&&Math.abs(d)<.45)return!1;const[l,p]=n2(e,o);if(!(l>=74.7&&l<=78.3)&&l>=.5&&l<=105.5&&Math.abs(p-3.2)<.42||Math.hypot(e-H1[0],o-H1[1])<xr+.35)return!1;for(const[h,r]of i1)if(Math.hypot(e-h,o-r)<.85)return!1;return!(je(e,o,r2)||je(e,o,i2)||je(e,o,l2)||d2(e,o)||Math.hypot(e-ja[0],o-ja[1])<.48)}const o1=93.6,Un=o1-sa.end,oe=-.27,Hn=-sa.across[0],Hs=sa.risers.map(e=>o1-e),wn=71.7,An=123;function hn(e,o){return o<Hn?oe*Hs.filter(t=>e>t).length/Hs.length:oe*$e((e-Un)/sa.end,0,1)}function p2(e,o){const[t,n]=To(e,o);return t>=wn&&t<=An&&Math.abs(n)<=.95?hn(t,n):t>=94.6&&t<=96.6&&n>=-2&&n<-.95?oe:h2(e,o)}function m2(e,o){const[t,n]=To(e,o);return t>=64&&t<=An+.25&&Math.abs(n)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&n>-1.76&&n<0||u2(e,o)}function xa(e,o){const[t,n]=be(e,o);return{x:t,z:n}}const v2=[[26,-.45,1.5],[29.7,-.45,1.5]],zs=Qt(Mn.center,Mn.forward),us=(e,o)=>Q(zs,e,o),yr=(e,o)=>vt(zs,e,o),{beds:g2,openings:w2,doorway:ba,paving:Fa}=fi,Ba=[...Fa.sections,...v2],Tn=Ba.slice(1).flatMap(([e,o,t],n)=>{const[s,a,c]=Ba[n];return s<e?[{a:s,b:e,l:a,r:o,t:c,s:t}]:[]});function Ic(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,n]=yr(e,o),s=.23;if(t<-7.6||t>Ba.at(-1)[0]-s)return!1;if(t<.35)return Math.abs(n)<Mn.opening/2-s;const a=Tn.find(f=>t<=f.b),c=(t-a.a)/(a.b-a.a);return n>a.l+(a.r-a.l)*c+s&&n<a.t+(a.s-a.t)*c-s}const Mr=w2.map(e=>{const[o,t]=e.facade,n=t[0]-o[0],s=t[1]-o[1],a=Qt(o,[n,s]);return{...e,frame:a,mid:Math.hypot(n,s)*e.at}}),Fe=Qt([...re.origin],[...re.along]),Ge=re.end,$n=[0,10,18,20.78,22.212226,23.61,29.5,Ge],xo=e=>-.88552083*Math.max(0,(e-29.5)/(Ge-29.5)),os=(e,o=0)=>Q(Fe,e,o+xo(e)),ya=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(re.gate-re.ramp.end)/13.2];function pe(e){const o=Math.max(1,$n.findIndex(t=>t>=e));return ya[o-1]+(ya[o]-ya[o-1])*(e-$n[o-1])/($n[o]-$n[o-1])}function ca(e,o){const[t,n]=vt(Fe,e,o);return[t,n-xo(t)]}function x2(e,o){const[t,n]=ca(e,o);if(Math.abs(t-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(t>=-1e-7&&t<=Ge&&Math.abs(n)<=1)return pe(t)}function b2(e,o){const[t,n]=ca(e,o);if(!(t<-.5||t>Ge||Math.abs(n)>1.5))return Math.abs(t-22.212226)<.77&&n<-.74?!0:t>=-1e-7&&Math.abs(n)<(t>Ge-.45?.61:.77)}const y2=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,n])=>[[e,t],[o,t],[o,n],[e,n]].map(([s,a])=>Q(Fe,s,a)));function M2(e,o){const[t,n]=vt(Fe,e,o);return t>11&&t<34.6&&n>-4.2&&n<5.4}const z2=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,n,s])=>{const[a,c]=os(Number(o));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:a,z:c,yaw:Number(t),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),S2=[{s:11.45,c:-2.34,y:2.29,nx:-Fe.ax,nz:-Fe.az},{s:26.68,c:1.04,y:2.03,nx:-Fe.cx,nz:-Fe.cz}].map(({s:e,c:o,y:t,nx:n,nz:s})=>{const[a,c]=Q(Fe,e,o);return{x:a,y:t,z:c,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),On={x0:-186,x1:-117,z0:10,z1:126},k2={x0:-250,x1:-100,z0:-20,z1:140},P2=36.4552,A2=-5.05,[T2,E2]=us(-1.45,0),[I2,C2]=us(12,.14),lc=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...z2,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...xa(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...xa(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...xa(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:T2,z:E2,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:I2,z:C2,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function D2(e){if(!e)return null;const o=e.toUpperCase();return lc.find(t=>t.id===o)??null}const As={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},g1={grain:.019,halo:.032,fringe:0,distort:.103},Cc={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function q2(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),n=s=>{const a=e.get(s);return a?Number(a):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in As?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:n("w"),h:n("h"),debug:e.get("debug")}}const Gn=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function w1(){const e=new vi(new Uint16Array(4),1,1,1);return e.format=tc,e.type=ea,e.needsUpdate=!0,e}const jt={uTime:{value:0},uSunDir:{value:new o0(0,1,0)},uSunColor:{value:new yt(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new yt(.8,.6,.4)},uSkyZenith:{value:new yt(.1,.2,.4)},uSkyMid:{value:new yt(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new yt(1,.5,.2)},uSkyGround:{value:new yt(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:w1()},uProbeB:{value:w1()},uProbeC:{value:w1()},uProbeD:{value:w1()},uProbeOrigin:{value:new o0(0,0,0)},uProbeSize:{value:new o0(1,1,1)},uProbeOn:{value:0},uPcss:{value:new io(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new io(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new io(0,0,-100,1))},uGroundBounce:{value:new yt(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new io(0,0,0,0))},uSkyWarm:{value:0}},fc=new jo;fc.setAttribute("position",new ye([-1,-1,0,3,-1,0,-1,3,0],3));fc.setAttribute("uv",new ye([0,0,2,0,0,2],2));const _2="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",p1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,G2=new gi(-1,1,1,-1,0,1),zr=new ec,hc=new $t(fc,void 0);hc.frustumCulled=!1;zr.add(hc);function Oo(e,o,t={}){return new oc({vertexShader:_2,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Yo(e,o,t){hc.material=o,e.setRenderTarget(t),e.render(zr,G2)}function ss(e,o,t={}){return new lr(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:ea,format:tc,minFilter:a1,magFilter:a1,depthBuffer:!1,generateMipmaps:!1,...t})}const R2=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${p1}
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
}`,W2=`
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
}`;class L2{constructor(o,t){O0(this,"rt");O0(this,"tmp");O0(this,"gtao");O0(this,"blur");O0(this,"frame",0);this.rt=ss(o,t,{type:Ra}),this.tmp=ss(o,t,{type:Ra}),this.gtao=Oo(R2,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Ne},uProj:{value:new Ne},uRes:{value:new De(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Oo(W2,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new De(1/o,1/t)},uProjInv:{value:new Ne}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,n,s){const a=this.gtao.uniforms;a.tDepth.value=n,a.tG.value=s,a.uProjInv.value.copy(t.projectionMatrixInverse),a.uProj.value.copy(t.projectionMatrix),a.uFrame.value=this.frame++%16,Yo(o,this.gtao,this.tmp);const c=this.blur.uniforms;c.tAO.value=this.tmp.texture,c.tDepth.value=n,c.uProjInv.value.copy(t.projectionMatrixInverse),Yo(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const j2=`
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
}`,F2=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class B2{constructor(o,t){O0(this,"down",[]);O0(this,"up",[]);O0(this,"downMat");O0(this,"upMat");O0(this,"levels",5);this.downMat=Oo(j2,{tSrc:{value:null},uTexel:{value:new De},uClamp:{value:40}}),this.upMat=Oo(F2,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new De},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(ss(o/s,t/s)),this.up.push(ss(o/s,t/s))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,n,s){let a=t,c=n,f=s;for(let m=0;m<this.levels;m++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/c,1/f),Yo(o,this.downMat,this.down[m]),a=this.down[m].texture,c=this.down[m].width,f=this.down[m].height;let d=this.down[this.levels-1].texture,l=this.down[this.levels-1].width,p=this.down[this.levels-1].height;for(let m=this.levels-1;m>=0;m--)this.upMat.uniforms.tLow.value=d,this.upMat.uniforms.tHigh.value=this.down[m].texture,this.upMat.uniforms.uTexel.value.set(1/l,1/p),this.upMat.uniforms.uMix.value=m===this.levels-1?0:.85,Yo(o,this.upMat,this.up[m]),d=this.up[m].texture,l=this.up[m].width,p=this.up[m].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const N2=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${p1}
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
}`,V2=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${p1}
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
}`,U2=`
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
}`;class H2{constructor(o,t){O0(this,"merged");O0(this,"ldr");O0(this,"fxaa");O0(this,"merge");O0(this,"comp");this.merged=ss(o,t,{generateMipmaps:!0,minFilter:wi}),this.ldr=ss(o,t,{type:Ra}),this.fxaa=Oo(U2,{tSrc:{value:null},uRes:{value:new De(o,t)}}),this.merge=Oo(N2,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new De(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new io(0,0,0,0)},uGRes:{value:new De(o,t)}}),this.comp=Oo(V2,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new De(o,t)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:g1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:g1.halo},uFringe:{value:g1.fringe},uDistort:{value:g1.distort},uAutoExp:{value:1},uSunUV:{value:new o0},uSunCol:{value:new yt},uFlare:{value:1},uGlare:{value:new o0},uWarm:jt.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,n,s){this.merge.uniforms.uHazeCol.value.set(o,t,n,s)}mergeInputs(o,t,n,s,a,c,f,d,l){const p=this.merge.uniforms;p.tDepth.value=f??null,d&&(p.uNear.value=d.near,p.uFar.value=d.far),l&&p.uShaftRes.value.copy(l),p.tColor.value=t,p.tG.value=n,p.tAO.value=s,p.tShaft.value=a,p.tSSR.value=c,p.uAO.value=s?1:0,p.uShaft.value=a?1:0,p.uSSR.value=c?1:0,Yo(o,this.merge,this.merged)}finish(o,t,n,s,a){const c=this.comp.uniforms;c.uSunUV.value.copy(a.sunUV),c.uSunCol.value.copy(a.sunCol),c.uFlare.value=a.flare,a.glare?c.uGlare.value.copy(a.glare):c.uGlare.value.set(0,0,0),c.tHdr.value=t,c.tBloom.value=n,c.tExp.value=s,c.tG.value=a.gbuf,c.uCourt.value=a.court,c.uEV.value=a.ev,c.uBodycam.value=a.bodycam,c.uSharp.value=a.sharp,c.uGrain.value=a.grain,c.uTime.value=a.time,c.uTone.value=a.tone,c.uAutoExp.value=a.auto?1:0,Yo(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Yo(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const $2=`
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
}`;class O2{constructor(){O0(this,"a",ss(1,1));O0(this,"b",ss(1,1));O0(this,"mat");O0(this,"first",1);this.mat=Oo($2,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new De(1,1)}})}get texture(){return this.a.texture}render(o,t,n,s,a,c){const f=this.mat.uniforms;f.tColor.value=t,f.tG.value=c,f.tPrev.value=this.a.texture,f.uDt.value=Math.min(a,.1),f.uFirst.value=this.first,f.uSize.value.set(n,s),this.first=0,Yo(o,this.mat,this.b);const d=this.a;this.a=this.b,this.b=d}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Ae={segments:24,rectangles:8,mats:4,air:4};function En(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function nn(e){return{value:Array.from({length:e},()=>new io(0,0,0,0))}}function x1(e,o){const t=new Map;for(const n of e){if(!n.id||t.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);t.set(n.id,n)}return t}function Y2(e){const o=x1(e,"section"),t=new Map;let n=0,s=0,a=0;for(const x of o.values()){t.set(x.id,x1(x.lanes,x.id+" lane")),x1(x.rectangles,x.id+" rectangle"),x1(x.mats,x.id+" mat");for(const g of x.lanes){if(g.pts.length<2)throw Error(`Empty lane ${x.id}/${g.id}`);n+=g.pts.length-1}s+=x.rectangles.length,a+=x.mats.length}En("lane segments",n,Ae.segments),En("rectangles",s,Ae.rectangles),En("mats",a,Ae.mats);const c=nn(Ae.segments),f=nn(Ae.segments),d=nn(Ae.rectangles),l=nn(Ae.rectangles),p=nn(Ae.rectangles),m=nn(Ae.mats),h={value:new io(0,0,0,0)};let r=0,i=0,u=0;for(const x of o.values()){const g=t.get(x.id);for(const v of[...g.keys()].sort()){const y=g.get(v);let M=0;for(let P=1;P<y.pts.length;P++){const[z,b]=y.pts[P-1],[S,E]=y.pts[P],D=Math.hypot(S-z,E-b);if(!(D>0&&Number.isFinite(D)&&y.hw>0))throw Error(`Invalid segment ${x.id}/${v}/${P-1}`);c.value[r].set(z,b,S,E),f.value[r++].set(y.hw,y.front,M,y.kind),M+=D}}for(const v of x.rectangles)d.value[i].set(v.f.ox,v.f.oz,v.f.ax,v.f.az),l.value[i].set(v.a0,v.a1,v.c0,v.c1),p.value[i++].set(v.kind,v.y,0,0);for(const v of x.mats)m.value[u].set(v.x,v.z,v.along,v.angle),h.value.setComponent(u++,v.across)}function w(x,g,v){var M,P;const y=(P=(M=t.get(x))==null?void 0:M.get(g))==null?void 0:P.pts;if(!(y!=null&&y[v])||!y[v+1])throw Error(`Missing paving axis ${x}/${g}/${v}`);return{value:new io(...y[v],...y[v+1])}}return{segment:w,uniforms:{uLaneA:c,uLaneB:f,uRectA:d,uRectB:l,uRectC:p,uMatA:m,uMatAcross:h}}}const X2=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${Ae.air}]; uniform vec4 uAirB[${Ae.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${p1}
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
  for (int i = 0; i < ${Ae.air}; i++) {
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
  for (int i = 0; i < ${Ae.air}; i++) {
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
}`;class Z2{constructor(o,t,n,s){O0(this,"rt");O0(this,"mat");O0(this,"frame",0);O0(this,"invVP",new Ne);En("shaft air boxes",s.length,Ae.air),this.rt=ss(o,t);const a=Array.from({length:Ae.air},()=>new io),c=Array.from({length:Ae.air},()=>new io);s.forEach((f,d)=>{a[d].set(f.cx,f.cz,f.halfLen,f.halfWidth),c[d].set(f.ax,f.az,f.density,f.height)}),this.mat=Oo(X2,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Ne},uCam:{value:new o0},uSunDir:{value:new o0},uSunColor:{value:new yt},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:c}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,a,c){const f=s.shadow.map;if(!f)return!1;const d=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),d.tDepth.value=n,d.tShadow.value=f.texture,d.uShadowMat.value.copy(s.shadow.matrix),d.uCam.value.copy(t.position),d.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),d.uSunColor.value.copy(a),d.uFrame.value=this.frame++%32,d.uTime.value=performance.now()/1e3,d.uNear.value=t.near,d.uFar.value=t.far,d.uGain.value=c,d.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,Yo(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const K2=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${p1}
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
}`;class J2{constructor(o,t,n){O0(this,"rt");O0(this,"mat");O0(this,"frame",0);this.rt=ss(o,t),this.mat=Oo(K2,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Ne},uProjInv:{value:new Ne},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,a){const c=this.mat.uniforms;c.tColor.value=n,c.tDepth.value=s,c.tG.value=a,c.uProj.value.copy(t.projectionMatrix),c.uProjInv.value.copy(t.projectionMatrixInverse),c.uFrame.value=this.frame++%16,Yo(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Q2=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class tl{constructor(o,t){O0(this,"renderer");O0(this,"sceneRT");O0(this,"width",2);O0(this,"height",2);O0(this,"preset",As.balanced);O0(this,"caps");O0(this,"ao",null);O0(this,"shafts",null);O0(this,"ssr",null);O0(this,"bloom");O0(this,"exposure",new O2);O0(this,"comp");O0(this,"debugMat",Oo(Q2,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));O0(this,"airs",[]);O0(this,"sun",null);O0(this,"sunColor",new yt(1,1,1));O0(this,"shaftGain",1);O0(this,"flare",1);O0(this,"glareWorld",null);O0(this,"glareAmt",0);O0(this,"glareV",new o0);O0(this,"hazeDensity",.03);O0(this,"hazeScale",1.1);O0(this,"preRender",[]);O0(this,"debug",null);O0(this,"fixedExposure",null);O0(this,"viewEV",0);O0(this,"sunUV",new o0);O0(this,"sunTmp",new o0);O0(this,"camera",null);O0(this,"shaftResV",new De(1,1));this.settings=t;const n=new xi({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=bi,n.outputColorSpace=yi,n.shadowMap.enabled=!0,n.shadowMap.type=Mi,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),a=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=jt.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,n,s=1){let a=o*n,c=t*n;const f=this.preset.maxPixels,d=Math.min(1,Math.sqrt(f/(a*c)))*s;a=Math.max(2,Math.round(a*d)),c=Math.max(2,Math.round(c*d)),!(a===this.width&&c===this.height&&this.sceneRT)&&(this.width=a,this.height=c,this.renderer.setPixelRatio(1),this.renderer.setSize(a,c,!1),this.build())}build(){var l,p,m,h;const o=this.width,t=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(l=this.sceneRT)==null||l.dispose();const a=new zi(o,t);a.type=Si,this.sceneRT=new lr(o,t,{type:ea,format:tc,count:2,samples:s,minFilter:a1,magFilter:a1,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const c=r=>[Math.max(2,Math.round(o*r)),Math.max(2,Math.round(t*r))];if((p=this.ao)==null||p.dispose(),this.ao=null,n.gtao!=="off"){const[r,i]=c(n.gtao==="half"?.5:1);this.ao=new L2(r,i)}(m=this.shafts)==null||m.dispose();const[f,d]=c(n.rayScale);if(this.shafts=new Z2(f,d,n.steps,this.airs),(h=this.ssr)==null||h.dispose(),this.ssr=null,n.ssr!=="off"){const[r,i]=c(n.ssr==="half"?.5:1);this.ssr=new J2(r,i,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new B2(o,t),this.comp?this.comp.resize(o,t):this.comp=new H2(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,n){const s=this.renderer,a=this.settings();for(const h of this.preRender)h(s,o,t);this.camera=t,jt.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const c=this.sceneRT.depthTexture,f=this.sceneRT.textures[0],d=this.sceneRT.textures[1];let l=null;this.ao&&a.ao&&(this.ao.render(s,t,c,d),l=this.ao.rt.texture);let p=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(s,t,c,this.sun,this.sunColor,this.shaftGain)&&(p=this.shafts.rt.texture);let m=null;this.ssr&&a.reflections&&(this.ssr.render(s,t,f,c,d),m=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,f,d,l,p,m,c,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,n,a),s.setRenderTarget(null)}finishFrom(o,t,n){var f;const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const d=this.debugMat.uniforms;let l=o;d.uMode.value=0,this.debug==="ao"&&this.ao?(l=this.ao.rt.texture,d.uMode.value=0):this.debug==="shafts"&&this.shafts?(l=this.shafts.rt.texture,d.uMode.value=2,d.uScale.value=1):this.debug==="g"?(l=this.sceneRT.textures[1],d.uMode.value=2,d.uScale.value=1):this.debug==="depth"?(l=this.sceneRT.depthTexture,d.uMode.value=1):this.debug==="ssr"&&this.ssr?(l=this.ssr.rt.texture,d.uMode.value=2):this.debug==="bloom"?(l=this.bloom.output,d.uMode.value=2,d.uScale.value=1):this.debug==="hdr"&&(l=this.sceneRT.textures[0],d.uMode.value=2,d.uScale.value=.3),d.tSrc.value=l,Yo(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const d=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),l=d.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new o0(0,0,-1).applyQuaternion(this.camera.quaternion).dot(d)>0&&Math.abs(l.x)<.98&&Math.abs(l.y)<.98&&this.sunUV.set(l.x*.5+.5,l.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const d=this.glareWorld.clone().project(this.camera),l=this.glareWorld.clone().sub(this.camera.position),p=new o0(0,0,-1).applyQuaternion(this.camera.quaternion);l.dot(p)>0&&Math.abs(d.x)<.95&&Math.abs(d.y)<.95&&this.glareV.set(d.x*.5+.5,d.y*.5+.5,this.glareAmt)}const a=(f=this.camera)==null?void 0:f.position,c=a&&n.time==="midday"&&n.tone==="filmic"&&this.fixedExposure===null?1-ee.smoothstep(Math.hypot(a.x+151.8,a.z-58.4),3.1,7):0;this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{court:c,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:t.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const n=this.renderer,s=this.settings();for(const m of this.preRender)m(n,o,t);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const a=this.sceneRT.depthTexture,c=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let d=null;this.ao&&s.ao&&(this.ao.render(n,t,a,f),d=this.ao.rt.texture);let l=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,t,a,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let p=null;return this.ssr&&s.reflections&&(this.ssr.render(n,t,c,a,f),p=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,c,f,d,l,p,a,t,this.shaftRes()),this.comp.merged.texture}}const es=Math.PI/180;function el(e,o,t){const s=e.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*s)%360,c=(357.528+.9856003*s)%360*es,f=(a+1.915*Math.sin(c)+.02*Math.sin(2*c))*es,d=(23.439-4e-7*s)*es,l=Math.asin(Math.sin(d)*Math.sin(f)),p=Math.atan2(Math.cos(d)*Math.sin(f),Math.cos(f)),h=((280.46061837+360.98564736629*s)%360+t)*es-p,r=o*es,i=Math.sin(r)*Math.sin(l)+Math.cos(r)*Math.cos(l)*Math.cos(h),u=Math.asin(i),w=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(r)-Math.tan(l)*Math.cos(r))+Math.PI;return{elevation:u/es,azimuth:(w/es%360+360)%360}}function ol(e){const o=e.elevation*es,t=e.azimuth*es;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function sl(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*es)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(c=>Math.exp(-c*t)),a=Math.max(...s);return[s[0]/a,s[1]/a,s[2]/a]}const nl={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},xn={el:NaN,az:NaN},Is={el:NaN,az:NaN};function Dc(e){const o=nl[e],t=el(new Date(o.when),P2,A2);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(Is.el)&&Number.isFinite(Is.az)&&(t.elevation=Is.el,t.azimuth=Is.az),Number.isFinite(xn.el)&&(t.elevation=xn.el),Number.isFinite(xn.az)&&(t.azimuth=xn.az);const n=ol(t),s=new o0(n[0],n[1],n[2]).normalize(),a=sl(e==="golden"?Math.min(t.elevation,jt.uSkyWarm.value>0?5.5:8.5):t.elevation),c=new yt(a[0],a[1],a[2]);return jt.uSunDir.value.copy(s),jt.uSunColor.value.copy(c),jt.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),jt.uSkyHorizon.value.setRGB(...o.horizon),jt.uSkyMid.value.setRGB(...o.mid),jt.uSkyZenith.value.setRGB(...o.zenith),jt.uSkyGlow.value.setRGB(...o.glow),jt.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:s,colour:c}}const al=`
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
}`,cl=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,qc=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${al}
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
}`;function _c(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const n=e?qc:qc.replace("layout(location = 1) out highp vec4 gNormal;","");return new oc({vertexShader:cl,fragmentShader:n,defines:t,uniforms:{uSunDir:jt.uSunDir,uSunColor:jt.uSunColor,uSkyHorizon:jt.uSkyHorizon,uSkyMid:jt.uSkyMid,uSkyGain:e?jt.uSkyGain:{value:1},uExpTex:jt.uExpTex,uSkyZenith:jt.uSkyZenith,uSkyGlow:jt.uSkyGlow,uSkyGround:jt.uSkyGround,uSkyWarm:jt.uSkyWarm,uDisc:{value:60}},side:Ti,depthWrite:!1,depthTest:!1,toneMapped:!1})}class rl{constructor(o){O0(this,"dome");O0(this,"cubeRT");O0(this,"cubeCam");O0(this,"capScene",new ec);O0(this,"pmrem");O0(this,"envRT",null);this.renderer=o;const t=new Go(1,3);this.dome=new $t(t,_c(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new $t(t,_c(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new ki(128,{type:ea,generateMipmaps:!1}),this.cubeCam=new Pi(.1,10,this.cubeRT),this.pmrem=new Ai(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Bt{constructor(){O0(this,"pos",[]);O0(this,"nor",[]);O0(this,"uv",[]);O0(this,"idx",[]);O0(this,"seeds",[]);O0(this,"seed",0);O0(this,"extra",{});O0(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,n,s,a){const c=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const f of Object.keys(this.extra)){const d=this.extraSize[f],l=a&&a[f]?a[f]:new Array(d).fill(0);for(let p=0;p<d;p++)this.extra[f].push(l[p])}return c}tri(o,t,n){this.idx.push(o,t,n)}quad(o,t,n,s,a=0,c=0,f){const d=Cn(o,t,s),l=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),p=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),m=this.vertex(o,d,a,c,f),h=this.vertex(t,d,a+l,c,f),r=this.vertex(n,d,a+l,c+p,f),i=this.vertex(s,d,a,c+p,f);this.tri(m,h,r),this.tri(m,r,i)}quadUV(o,t,n,s,a,c,f,d){const l=Cn(o,t,s),p=this.vertex(o,l,a[0],a[1]),m=this.vertex(t,l,c[0],c[1]),h=this.vertex(n,l,f[0],f[1]),r=this.vertex(s,l,d[0],d[1]);this.tri(p,m,h),this.tri(p,h,r)}box(o,t,n,s,a,c){this.quad([o,t,c],[s,t,c],[s,a,c],[o,a,c],o,t),this.quad([s,t,n],[o,t,n],[o,a,n],[s,a,n],-s,t),this.quad([s,t,c],[s,t,n],[s,a,n],[s,a,c],c,t),this.quad([o,t,n],[o,t,c],[o,a,c],[o,a,n],-n,t),this.quad([o,a,c],[s,a,c],[s,a,n],[o,a,n],o,-c),this.quad([o,t,n],[s,t,n],[s,t,c],[o,t,c],o,n)}obox(o,t,n,s,a,c,f,d){const l=-s,p=n,m=a/2,h=c/2,r=(v,y)=>[o+n*v+l*y,t+s*v+p*y],i=r(-m,-h),u=r(m,-h),w=r(m,h),x=r(-m,h),g=(v,y)=>this.quad([v[0],f,v[1]],[y[0],f,y[1]],[y[0],d,y[1]],[v[0],d,v[1]],0,f);g(u,i),g(w,u),g(x,w),g(i,x),this.quad([i[0],d,i[1]],[x[0],d,x[1]],[w[0],d,w[1]],[u[0],d,u[1]],0,0)}horizontal(o,t,n=!0,s,a=[]){const c=[...o];for(const h of a)c.push(...h);const f=o.map(h=>new De(h[0],h[1])),d=a.map(h=>h.map(r=>new De(r[0],r[1]))),l=d1.triangulateShape(f,d),p=n?[0,1,0]:[0,-1,0],m=this.vertexCount;for(const h of c){const r=s?s(h[0],h[1]):[h[0],h[1]];this.vertex([h[0],t,h[1]],p,r[0],r[1])}for(const h of l){const r=c[h[0]],i=c[h[1]],u=c[h[2]];(i[0]-r[0])*(u[1]-r[1])-(i[1]-r[1])*(u[0]-r[0])<0===n?this.tri(m+h[0],m+h[1],m+h[2]):this.tri(m+h[0],m+h[2],m+h[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+t)}build(){const o=new jo;o.setAttribute("position",new ye(this.pos,3)),o.setAttribute("normal",new ye(this.nor,3)),o.setAttribute("uv",new ye(this.uv,2)),o.setAttribute("aSeed",new ye(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new ye(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new fr(this.idx,1):new hr(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function Cn(e,o,t){const n=o[0]-e[0],s=o[1]-e[1],a=o[2]-e[2],c=t[0]-e[0],f=t[1]-e[1],d=t[2]-e[2];let l=s*d-a*f,p=a*c-n*d,m=n*f-s*c;const h=Math.hypot(l,p,m)||1;return l/=h,p/=h,m/=h,[l,p,m]}const il=`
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
`,ll=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,fl=`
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
      vec2 origin = vec2(${Rs.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${Rs.axis.along.join(",")}));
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
`;function Tt(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new Ei({...o,clearcoat:1}):new Ii(o);return t.shadowSide=qo,t.onBeforeCompile=n=>{if(n.uniforms.uTime=jt.uTime,n.uniforms.uWind=jt.uWind,n.uniforms.uSunDir=jt.uSunDir,n.uniforms.uSunColor=jt.uSunColor,n.uniforms.uBounce=jt.uBounce,n.uniforms.uProbeOn=jt.uProbeOn,n.uniforms.uProbeA=jt.uProbeA,n.uniforms.uProbeB=jt.uProbeB,n.uniforms.uProbeC=jt.uProbeC,n.uniforms.uProbeD=jt.uProbeD,n.uniforms.uProbeOrigin=jt.uProbeOrigin,n.uniforms.uProbeSize=jt.uProbeSize,n.uniforms.uPcss=jt.uPcss,n.uniforms.uFlash=jt.uFlash,n.uniforms.uCoverA=jt.uCoverA,n.uniforms.uCoverB=jt.uCoverB,n.uniforms.uGroundBounce=jt.uGroundBounce,n.uniforms.uSkyWarm=jt.uSkyWarm,e.uniforms)for(const l of Object.keys(e.uniforms))n.uniforms[l]=e.uniforms[l];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${ll}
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
${il}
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
      #endif`);const c=e.key==="stucco"||e.key==="stuccoWarm"?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",d=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+fl;s=s.replace("#include <lights_fragment_maps>",c?`#define ${c}
`+d:d),s=s.replace("#include <opaque_fragment>",`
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=s},t.customProgramCacheKey=()=>e.key,t}function lt(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Fs(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function k(e,o,t){return o+(t-o)*e()}function qt(e,o,t){const[n,s]=be(e,o);return new o0(n,t,s)}const we=e=>[e.x,e.y,e.z];function S0(e,o,t,n,s=n,a=6){const c=t.clone().sub(o).normalize(),f=c.clone().cross(Math.abs(c.y)>.9?new o0(1,0,0):new o0(0,1,0)).normalize(),d=c.clone().cross(f),l=p=>f.clone().multiplyScalar(Math.cos(p*2*Math.PI/a)).addScaledVector(d,Math.sin(p*2*Math.PI/a));for(let p=0;p<a;p++){const m=l(p),h=l(p+1);if(a>=6&&n>=.01)for(const[r,i,u]of[[o,n,-1],[t,s,1]]){const w=we(c.clone().multiplyScalar(u)),x=e.vertex(we(r),w,0,0),g=v=>e.vertex(we(r.clone().addScaledVector(v,i)),w,v.dot(f)*i,v.dot(d)*i);e.tri(x,g(u>0?m:h),g(u>0?h:m))}e.quad(we(o.clone().addScaledVector(m,n)),we(o.clone().addScaledVector(h,n)),we(t.clone().addScaledVector(h,s)),we(t.clone().addScaledVector(m,s)))}}const ws=(e,o,t)=>new o0(o*Math.cos(e),t,o*Math.sin(e));function ra(e,o,t,n){function s(d,l,p){t(d,l,.005,.0015,3);const m=e()*.5;for(let h=0;h<11;h++){const r=h*2.4+l.x*.9,i=h%2===0||o>=.75,u=.06+e()*.085,w=.023+e()*.025,x=.035+e()*.086,g=.045+e()*.075,v=m+.18*e();i&&n(d.clone().lerp(l,h/10),r,u,w,x,g,v)}if(p&&e()<.34)for(let h=0;h<6;h++)n(l,h*1.047,.044,.03,.055+e()*.029,.025,p)}function a(d,l,p,m,h=0){for(let r=0;r<8;r++){const i=r*2.4+l,u=d.clone().add(ws(i,m*.58,p*(.34+e()*.31)));t(d,u,.017,.006,5);for(let w=0;w<5;w++){const x=i+w*.91-1.82,g=u.clone().add(ws(x,m*(.34+e()*.45),p*(.08+e()*.35)));s(u,g,h)}}}function c(d,l,p,m){t(d,l,.026,.017),t(l,p,.018,.009);for(let h=0;h<8;h++){const r=p.clone().lerp(l,e()**2),i=r.clone().add(ws(2.4*h,.19+e()*.24,e()*.45-.12));t(r,i,.009,.004,4);for(let u=0;u<4;u++)s(i,i.clone().add(ws(u*1.57,.12+e()*.15,e()*.43-.22)),m)}}function f(d,l,p){t(d,l,.133,.085,9);for(const m of p)t(l,m,.078,.051,9);for(let m=0;m<13;m++){const h=p[m%p.length],r=h.clone().add(ws(m*2.4,.23+e()*.23,.04+e()*.2)),i=r.clone().add(ws(m*2.4+.38,.39+e()*.64,.11+e()*.84));t(h,r,.042,.03),t(r,i,.03,.013);for(let u=0;u<12;u++){const w=i.clone().add(ws(u*2.4,.52,e()*.83-.31));t(i,w,.014,.004,4);for(let x=0;x<6;x++)s(w,w.clone().add(ws(x,.28,e()*.55-.26)),0)}}}return{climber:c,shrub:a,tree:f}}const Gc=new o0(0,1,0),b1=(e,o,t)=>new o0(o*Math.cos(e),t,o*Math.sin(e));function hl(e,o){const t=new go;t.name="W1-planting";let n=lt(3090);const s=new Bt,a=new Bt,c=new Bt;function f(w,x,g,v,y,M,P,z=2){const b=b1(x+Math.PI/2,1,0),S=b1(x,g,y);s.seed=P;const E=b.clone().multiplyScalar(8e-4);let D=[w.clone().sub(E),w,w.clone().add(E)];for(let I=1;I<=z;I++){const T=I/z,A=w.clone().addScaledVector(S,T).addScaledVector(Gc,-M*T*T),C=v*(.035+.965*Math.sin(T*Math.PI)**.64),G=A.clone().addScaledVector(Gc,-.24*C),W=[G.clone().addScaledVector(b,-C),A,G.clone().addScaledVector(b,C)];for(let q=0;q<2;q++)s.quadUV(we(D[q]),we(W[q]),we(W[q+1]),we(D[q+1]),[q/2,(I-1)/z],[q/2,T],[(q+1)/2,T],[(q+1)/2,(I-1)/z]);D=W}}const{climber:d,shrub:l,tree:p}=ra(()=>n(),o,(w,x,g,v,y)=>{if(S0(a,w,x,Math.max(g,.007),Math.max(v,.0035),y),y===5&&w.y<.69)for(let M=1;M<=6;M++)f(w.clone().lerp(x,M/7),M*2.4+x.z,.118,.052,.095,.064,.29)},(w,x,g,v,y,M,P)=>{const z=P>.7?.93:w.y>1.55?1.57:1.17;f(w,x,g*z,v*z,y,M*z,P)});for(let w=11.82;w<25.6;w+=.245+n()*.1)l(qt(w,-1.31,.678),w,.59+.19*n(),.22);n=lt(4094428816);for(const[w,x,g]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const v=qt(w,-1.76,.67);for(let y=-2;y<=2;y++){const M=v.clone().lerp(qt(w+y*.38,-1.68,.69+x),.62),P=qt(w+y*.43,-1.73+n()*.14,.67+x+n()*.37);d(v,M,P,g)}}n=lt(3092);for(let w=-3;w<=3;w++)d(qt(28.25,-1.76,.68),qt(28.25+w*.18,-1.8,1.46),qt(28.25+w*.41,-1.69,1.87+.17*n()),.91);n=lt(3685289768);for(const w of[19.13,23.93,24.33]){const x=qt(w,-1.4,1.43+n()*.35);S0(a,qt(w+.09,-1.39,.67),x,.038,.023);for(let g=0;g<23;g++)f(x,g*2.4,.3+n()*.25,.078,.26+n()*.48,.14+g*.04,.735,8)}n=lt(687629809);const m=qt(7.5,-2.03,2.36);S0(c,qt(7.26,-1.85,1.37),m,.165,.121,9);for(let w=0;w<17;w++){const x=w*2.4,g=m.clone().add(b1(x,.48,.71-w*.056));S0(a,m,g,.026,.015);for(let v=-8;v<=8;v++)f(g,x+v*.123,.69-.003*v*v,.047,.75-w*.044,.25+n()*.31,.33+n()*.29,4)}n=lt(2770714907);for(let w=6.57;w<8.82;w+=.31)l(qt(w,-1.3,1.38),w,.19,.24,.81);n=lt(724199201);const h=qt(11.84,-1.65,1.31);S0(c,qt(11.82,-1.54,.684),h,.14,.109,9);for(let w=0;w<19;w++){const x=w*2.4,g=.63+.15*n(),v=.95-.032*w;let y=h;for(let M=1;M<=20;M++){const P=M/20,z=h.clone().add(b1(x,g*P,v*P-.38*P*P));if(S0(a,y,z,.009,.007,3),M>=3)for(const b of[-1,1])f(z,x+b*1.12,.176*Math.sin(P*2.99),.011,.088,.045,.24);y=z}}n=lt(1164211280);for(const w of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])l(qt(w,-1.53,.68),w,(w<14?1.51:.91)+.39*n(),.35,w<13?.81:.91);n=lt(3090);for(const w of[12.03,12.57,13.07,13.62,14.07])l(qt(w,-1.43,.68),w,1.39+n()*.38,.29);n=lt(1925033327);const r=qt(13.43,2.26,2.57);p(qt(13.75,2.33,0),r,[qt(13.04,2.37,3.15),qt(13.79,2.13,2.96),qt(13.39,1.76,3.34)]);const i=Tt({key:"W1-garden",translucency:!0,surface:`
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
}`});i.side=qo;const u=new $t(s.build(),i);u.name="W1-garden",u.castShadow=u.receiveShadow=!0,t.add(u);for(const[w,x,g]of[["W1-bark",a,e.bark],["W1-palmBark",c,e.palmBark]]){const v=new $t(x.build(),g);v.name=w,v.castShadow=v.receiveShadow=!0,t.add(v)}return t.userData.dispose=()=>{t.removeFromParent();for(const w of t.children)w instanceof $t&&w.geometry.dispose();i.dispose()},t}const $1=Qt(be(0,0),[22.77,45.73]),Ks=(e,o=0)=>Q($1,e,-o);function Ss(e,o){const[t,n]=vt($1,e,o);return[t,-n]}const ks=e=>.85-.04*$e((e-2)/42,0,1),vs=[1.35,2.8],Dn=vs[0]-.38,O1=e=>{const o=$e((1.56-e)/.56,0,1);return vs[0]-(vs[0]-Dn)*o*o},Sr=(e,o)=>pe(e)-.39*$e((o-1)/4.3,0,1);function dl(e,o){const[t,n]=Ss(e,o);if(!(t<-2||t>53||n<-2.4||n>10.5)){if(t>44){const[s,a]=ca(e,o);if(s>=O1(a)&&s<=vs[1]&&a>=1&&a<=5.3)return Sr(s,a);if(s<=0&&Math.abs(a)<=1)return ks(t)}if(n<=1.85||To(e,o)[0]<=2&&t<2)return ks(t)}}function ul(e,o){const[t,n]=Ss(e,o);if(t<-1.45||t>53||n<-1.83||n>10.5)return!1;if(t<47.75&&n<1.72)return!0;if(t<2){const[c,f]=To(e,o);return c<2.35&&Math.abs(f)<.77}if(t<44)return!1;const[s,a]=ca(e,o);return s<=.05&&Math.abs(a)<.76||s>O1(a)+.2&&s<vs[1]-.2&&a>.65&&a<5.05}const fs=.5,Bs=Ho.steps.end+.65;function pl(e,o){const t=[],n=([A,C],G)=>[A,G,C],s=(A,C,G)=>n(Q(e,A,C),G),a=(A,C,G)=>n(Q(o,A,C),G),c=Ho.steps.width/2,f=Ho.steps.risers[0],d=Ho.steps.end,l=pn.planter.ring,p=n(l[5],0),m=n(l[4],0),h=n(l[3],0),r=s(f,-c,0),i=s(d,-c,fs),u=s(Bs,-c,fs),w=s(Bs,c,fs),x=a(ne.end,ne.across[1],fs),g=a(ne.end,1.05,fs),v=[-139.4,fs,99.8],y=[-141.1,0,99.8],M=s(Bs+1.6,-c,0),P=(A,C,G,W)=>t.push([A,C,G],[A,G,W]);P(r,i,v,p),t.push([p,v,m],[m,v,h]),t.push([h,v,g]),P(i,u,y,v),t.push([u,M,y],[y,g,v]);const z=n(os(Ge,-1),pe(Ge)),b=34.18,S=n(os(b,-1),pe(b)),E=n(os(b,-1.45),0);t.push([y,z,g],[y,E,z],[z,E,S]),P(h,g,x,a(.62,ne.across[1],0));const D=s(d,c,fs),I=s(Bs,1.6,0);P(i,D,w,u),P(u,w,s(Bs+1.6,c,0),M),P(D,w,I,s(f,c,0)),t.push([w,I,s(Bs+1.6,c,0)]);const T=t.map(([A,C,G])=>{const W=C[0]-A[0],q=C[2]-A[2],_=G[0]-A[0],j=G[2]-A[2],F=W*j-q*_,B=C[1]-A[1],U=G[1]-A[1],t0=(q*U-B*j)/F,O=(B*_-W*U)/F,K=Math.hypot(t0,1,O),c0=[t0/K,1/K,O/K];return{a:A,b:C,c:G,dx:W,dz:q,ex:_,ez:j,det:F,normal:c0}});return{height(A,C){if(!(A<-146||A>-135||C<87||C>102))for(const{a:G,b:W,c:q,dx:_,dz:j,ex:F,ez:B,det:U}of T){const t0=((A-G[0])*B-(C-G[2])*F)/U,O=((C-G[2])*_-(A-G[0])*j)/U;if(t0>=-1e-8&&O>=-1e-8&&t0+O<=1+1e-8)return(1-t0-O)*G[1]+t0*W[1]+O*q[1]}},draw(A){for(const{a:C,b:G,c:W,det:q,normal:_}of T){const j=F=>A.vertex(F,_,F[0],F[2]);A.tri(j(C),j(q<0?G:W),j(q<0?W:G))}}}}const W1=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],ml=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],vl=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],gl=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],kr=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],wl=ml;function Rc(e){const[o,t,n,s]=cc(e);return(a,c,f=0)=>{if(a<o-f||a>n+f||c<t-f||c>s+f)return!1;if(je(a,c,e))return!0;if(f>0){for(let d=0,l=e.length-1;d<e.length;l=d++)if(ac(a,c,...e[l],...e[d])<f)return!0}return!1}}function Pr(e){const o=e.water,t=d1.area(o.map(([s,a])=>new De(s,a)));if(!Number.isFinite(t)||!t||o.some(([s,a],c)=>{const[f,d]=o[(c+1)%o.length],[l,p]=o[(c+2)%o.length];return f===s&&d===a||l===s&&p===a}))throw Error("Invalid water outline: "+e.id);const n=t<0?[...o].reverse():o;return{...e,water:n,wet:Rc(n),apron:Rc(e.deck)}}const ia=Pr({id:"north",centre:[-176.66,20.09],water:wl,deck:vl,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),la=Pr({id:"middle",centre:[-128.57,91.95],water:gl,deck:kr,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),xl=ia.wet,bl=la.wet;function Na(e,o){return ia.apron(e,o)||la.apron(e,o)}function Ar(e){function o(n,s){e.beginPath();for(const[a,c]of n)e.lineTo(a,c);e.closePath(),e.fillStyle=s,e.fill()}function t(n,s){e.strokeStyle=s,e.lineWidth=n,e.stroke()}return{draw:o,edge:t}}function yl(e,{deck:o,water:t}){e.save();const{draw:n,edge:s}=Ar(e);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(t,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let a=0;a<8;a++)s(.72+a*.03,"#00000e");e.restore()}let Ma;const Tr=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function Er(){if(Ma)return Ma;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:n,edge:s}=Ar(o);for(const[c,f,d,l]of[[0,-189,8,ia],[1024,-141,80,la]]){if(o.save(),o.beginPath(),o.rect(c,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,c-f*t,-d*t),o.lineJoin="round",!c){const p=pc.surfaces.find(m=>m.id==="north-pool-lawn");n(p.outline,"#004000");for(const m of pc.surfaces)if(m.finish==="crazy-paving"){m.outline&&n(m.outline,"#400000");for(const h of m.lines??[]){o.beginPath();for(const[r,i]of h)o.lineTo(r,i);s(m.width,"#400000")}}}yl(o,l),o.restore()}const a=new oa(e);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=a1,Ma=a,a}const[za,Wc]=Xe.gateway.points,Yn=Qt(Xe.lane.from,[Xe.lane.to[0]-Xe.lane.from[0],Xe.lane.to[1]-Xe.lane.from[1]]),s1=Qt(za,[Wc[0]-za[0],Wc[1]-za[1]]),Ir=-vt(s1,Yn.ox,Yn.oz)[1]/(s1.cx*Yn.ax+s1.cz*Yn.az),We=Qt(Q(Yn,Ir,0),[s1.cx,s1.cz]),Ft=Qt(so.foot,[so.toward[0]-so.foot[0],so.toward[1]-so.foot[1]]),Kt=.6,eo=so.end,ro=so.risers,{foot:Sa,toward:Lc}=Ho.steps,m1=Qt(Sa,[Lc[0]-Sa[0],Lc[1]-Sa[1]]),Re=Qt(Rs.axis.origin,Rs.axis.along),dc={id:"elena-south",name:"Calle Elena (south)",pts:[Rs.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Po=Qt(ne.foot,[ne.toward[0]-ne.foot[0],ne.toward[1]-ne.foot[1]]),Cr=pl(m1,Po),uc=15.8,In=[-154.45,99.4],Y1=Q(Po,uc,0),ze=Qt(In,[Y1[0]-In[0],Y1[1]-In[1]]),vo=Math.hypot(Y1[0]-In[0],Y1[1]-In[1]),Dr={id:"eva-west",name:"Calle Eva",pts:[dc.pts[3],ne.foot,Q(Po,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},qr={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],In],hw:.85,front:2.3,walk:[0,99],kind:2},Do=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[Xe.lane.from,Xe.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},dc,qr,Dr],pt=Qt(Ye.frame.origin,Ye.frame.along),po=Ye.frame.length,Dt=Ye.frame.halfWidth,ut=Ye.level.rise,ps=ut+2.65,Uo=.087,l1=.94,sn=.94,qn=Ye.doors.map(e=>{const o=Math.max(e.along,Ye.level.rampLength+sn+.26+e.width/2),t=e.width/2+.26+sn/2;return{...e,along:o,bays:[o-t,o+t]}});function Va(e,o,t=0){return Math.abs(o)<=Dt+l1-t&&qn.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-e)<sn/2-t))}const y1=Vn.points.map(([e,o])=>vt(pt,e,o)),Se={a0:po,a1:(y1[0][0]+y1[1][0])/2,hw:Math.abs(y1[0][1]-y1[1][1])/2},Ml={a0:-1.6},Be={a0:Se.a1,a1:Se.a1+5,hw:1.7,path:.95},Ce=Qt([-170.75,68.45],[.3,.954]),Co=1.15,co=7.4,ue=1.45,Ro=Kt+2.85,Ua=[-176.66,20.09],Ha=[-128.57,91.95],zl=-.16,Yt={x0:-185,x1:-168.3,z0:10.6,z1:29.4},no=[{id:"walk-apron",f:pt,a0:Ml.a0,a1:.02,c0:-Dt,c1:Dt,kind:1,y:0},{id:"walkway",f:pt,a0:0,a1:po,c0:-Dt,c1:Dt,kind:2,y:ut},{id:"walk-court",f:pt,a0:Se.a0,a1:Se.a1,c0:-Se.hw,c1:Se.hw,kind:2,y:ut},{id:"miguel",f:Ce,a0:0,a1:co,c0:-ue,c1:ue,kind:2,y:Kt},{id:"junction",f:Qt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:pt,a0:Be.a0,a1:Be.a1-.5,c0:-.95,c1:Be.path,kind:1,y:ut},{id:"miguel-return",f:ze,a0:-.25,a1:vo,c0:-1.27,c1:1.27,kind:2,y:Kt}];function Sl(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:n,risers:s}=Ye.level;return o>t[0]?Math.min(1,e/n)*ut:ut*s.filter(a=>e>=a).length/s.length}function kl(e,o){return e<0?0:e>=ne.end?.5+(Kt-.5)*Math.min(1,(e-ne.end)/(uc-ne.end)):o>=ne.across[0]&&o<=ne.across[1]?.5*ne.risers.filter(t=>e>=t).length/ne.risers.length:.5*e/ne.end}function _r(e,o){const t=p2(e,o);if(t!==void 0)return t;const n=Qi(e,o);if(n!==void 0)return n;const s=x2(e,o);if(s!==void 0)return s;const a=dl(e,o);if(a!==void 0)return a;const[c,f]=vt(pt,e,o);if(c>=0&&c<=po&&Math.abs(f)<=Dt)return Sl(c,f);if(Va(c,f))return ut+Uo;if(c>po&&c<=Se.a1&&Math.abs(f)<=Se.hw||c>Se.a1&&c<=Be.a1+.3&&Math.abs(f)<=Be.hw+.3)return ut;const[d,l]=vt(m1,e,o);if(d>=0&&d<=Ho.steps.end&&Math.abs(l)<=Ho.steps.width/2)return fs*Ho.steps.risers.filter(v=>d>=v).length/Ho.steps.count;const p=Cr.height(e,o);if(p!==void 0)return p;const[m,h]=vt(Ft,e,o);if(m>0&&Math.abs(h)<2.2)return m>=eo?Kt:h>=so.across[0]?Kt*ro.filter(v=>m>=v).length/ro.length:Kt*m/eo;const[r,i]=vt(Po,e,o);if(r>=0&&r<uc+1.1&&Math.abs(i)<1.1)return kl(r,i);const[u,w]=vt(ze,e,o);if(u>-.5&&u<=vo&&Math.abs(w)<1.4)return Kt;const[x,g]=vt(Ce,e,o);return x>-1&&x<co+1&&Math.abs(g)<2||Gs(qr,e,o).d<2?Kt:0}function Gs(e,o,t){let n={d:1/0,s:0,side:0},s=0;for(let a=0;a+1<e.pts.length;a++){const c=e.pts[a],f=e.pts[a+1],d=f[0]-c[0],l=f[1]-c[1],p=Math.hypot(d,l);let m=((o-c[0])*d+(t-c[1])*l)/(p*p);m=Math.max(0,Math.min(1,m));const h=c[0]+d*m,r=c[1]+l*m,i=Math.hypot(o-h,t-r);i<n.d&&(n={d:i,s:s+m*p,side:Math.sign(d*(t-c[1])-l*(o-c[0]))}),s+=p}return n}function uo(e,o,t,n=0){const[s,a]=vt(e.f,o,t);return s>=e.a0-n&&s<=e.a1+n&&a>=e.c0-n&&a<=e.c1+n}function ge(e,o,t,n,s){return[Q(e,o,n),Q(e,t,n),Q(e,t,s),Q(e,o,s)]}function Pl(e,o){const t=[];for(let n=0;n+1<e.pts.length;n++){const s=e.pts[n],a=e.pts[n+1],c=a[0]-s[0],f=a[1]-s[1],d=Math.hypot(c,f),l=c/d,p=f/d,m=-p*o,h=l*o,r=.02;if(t.push([[s[0]-l*r+m,s[1]-p*r+h],[a[0]+l*r+m,a[1]+p*r+h],[a[0]+l*r-m,a[1]+p*r-h],[s[0]-l*r-m,s[1]-p*r-h]]),n>0){const i=[];for(let u=0;u<16;u++){const w=u/16*Math.PI*2;i.push([s[0]+Math.cos(w)*o,s[1]+Math.sin(w)*o])}t.push(i)}}return t}function Ze(e,o,t,n){const s=o.map(([a,c,f])=>[a,n??c-t,f]);if(s.some((a,c)=>!(a[1]<o[c][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(s[3],s[2],s[1],s[0]);for(let a=0;a<4;a++){const c=(a+1)%4;e.quad(s[a],s[c],o[c],o[a])}}function _n(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let m=1;m<=t;m++){const h=o[m-1],r=o[m];for(let i=0;i<4;i++){const u=(i+1)%4;e.quad(h[i],h[u],r[u],r[i])}}const[n,s,a,c]=o[0];e.quad(c,a,s,n);const[f,d,l,p]=o[t];e.quad(f,d,l,p)}function f1(e,o){_n(e,o.map(({left:t,right:n,base:s,top:a})=>{if(!(a>s)||t[0]===n[0]&&t[1]===n[1])throw Error("Wall needs positive height and width");return[[t[0],s,t[1]],[t[0],a,t[1]],[n[0],a,n[1]],[n[0],s,n[1]]]}))}function $a(e,o,t,n,s,a=[]){if(!(n>t))throw Error("Wall needs positive thickness");const c=[s,...a].map((m,h)=>{const r=m[0],i=m.at(-1);i&&r[0]===i[0]&&r[1]===i[1]&&(m=m.slice(0,-1));const u=ko(m);if(!u)throw Error("Empty wall contour");return u>0==(h===0)?m:[...m].reverse()}),f=([m,h],r)=>{const[i,u]=Q(o,m,r);return[i,h,u]},d=c.map(m=>m.map(([h,r])=>new De(h,r))),l=d1.triangulateShape(d[0],d.slice(1)),p=c.flat();for(const m of[-1,1]){const h=e.vertexCount,r=[o.cx*m,0,o.cz*m];for(const i of p)e.vertex(f(i,m<0?t:n),r,...i);for(const[i,u,w]of l)m>0?e.tri(h+i,h+u,h+w):e.tri(h+i,h+w,h+u)}for(const m of c)m.forEach((h,r)=>{const i=m[(r+1)%m.length];e.quad(f(h,t),f(i,t),f(i,n),f(h,n))})}const Al=()=>Tt({key:"eva-mat",surface:`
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
}`}),Tl=()=>Tt({key:"eva-cover",surface:`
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
}`});function Gr(e,o,t){const n=lt(2708),s=e(Tt({key:"eva-leaf",params:{side:qo},translucency:!0,surface:`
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
}`})),a=e(o.bark),c=new o0(0,1,0),f=b=>b.toArray();function d(b,S,E,D=E*.65){D=Math.max(D,.0035);const I=S.clone().sub(b).normalize(),T=I.clone().cross(Math.abs(I.y)>.96?new o0(1,0,0):c).normalize(),A=I.clone().cross(T),C=E>.036?8:3;let G=b.clone().addScaledVector(T,E),W=S.clone().addScaledVector(T,D);for(let q=1;q<=C;q++){const _=Math.PI*2*q/C,j=T.clone().multiplyScalar(Math.cos(_)).addScaledVector(A,Math.sin(_)),F=b.clone().addScaledVector(j,E),B=S.clone().addScaledVector(j,D);a.quad(f(G),f(F),f(B),f(W)),E>.024&&(a.quad(f(b),f(F),f(F),f(G)),a.quad(f(S),f(W),f(W),f(B))),G=F,W=B}}function l(b,S,E,D,I,T=0,A=n,C=1){if(E<.001)return;const G=Math.cos(S),W=Math.sin(S),q=b.clone().add(new o0(G*E,D,W*E*C)),_=b.clone().lerp(q,.49);_.y+=E*.21,s.seed=T+A();for(const j of[-1,1]){const F=_.clone().add(new o0(W*I*j,-I*.38,-G*I*j*C)),B=b.clone().lerp(q,.81).add(new o0(W*I*j*.66,E*.08,-G*I*j*C*.66));s.quadUV(f(b),f(F),f(B),f(q),[.5,0],[.5+j*.5,.48],[.5+j*.33,.81],[.5,1])}}function p(b,S,E,D=0,I=1){const T=n()*6;for(let A=0;A<E;A++){const C=S*(.51+.6*n());l(b,T+A*2.4,C,C*(n()*1.9-.96),C*(D?.43:.24),D,n,I)}}function m(b,S,E,D,I=0){const T=a.idx.length,A=s.idx.length;for(let C=0;C<D*(.55+t*.45);C++){const G=C*2.4,W=E*Math.sqrt(n()),q=b.clone().add(new o0(Math.cos(G)*W,S*(.5+n()*.51),Math.sin(G)*W));d(b,q,.009,.003);for(let _=1;_<=3;_++)p(b.clone().lerp(q,_/3),.089+E*.13,6);I&&n()<.23&&p(q,.048,7,I)}b.x>Dn-E-.12&&b.x<vs[1]+E+.12&&b.z>1&&(a.idx.length=T,s.idx.length=A)}for(const[b,S]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let E=b;E<S;E+=.14)m(new o0(E,pe(E)+.05,1.31),.35+n()*.059,.137,9);for(let E=b+.51;E<S;E+=1.26+n()*.75)m(new o0(E,pe(E)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[b,S]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let E=b;E<S;E+=.26)m(new o0(E,b>32?.66:pe(b)+.26,b>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function h(b,S,E,D,I){const T=b.clone().add(new o0(Math.cos(S)*E,E*(.31+n()),Math.sin(S)*E));if(b.x<22?(D===3&&(T.y+=.76*E),T.z=Math.max(-1.24,Math.min(T.y<2.98?-.99:.72,T.z))):T.z=Math.max(-3.19,Math.min(-2.28,T.z)),I>.035){const A=b.clone().lerp(T,.43);A.y-=.09*E,A.x+=.11*E*Math.sin(S),d(b,A,I,I*.83),d(A,T,I*.83,I*.64)}else d(b,T,I,I*.64);if(D)for(let A=0;A<3;A++)h(T,S+A*2.1+n(),E*.66,D-1,I*.56);else{const A=b.x<22?.315:.263;for(let C=0;C<4;C++)p(b.clone().lerp(T,.25*(C+1)),A,9)}}const r=new o0(31.47,.82,-3.05),i=e(o.pot);for(let b=0;b<20;b++){const S=(E,D,I)=>[r.x+Math.cos(E*Math.PI/10)*D,I,r.z+Math.sin(E*Math.PI/10)*D];i.quad(S(b,.18,.82),S(b,.265,1.24),S(b+1,.265,1.24),S(b+1,.18,.82)),i.quad(S(b,.27,1.19),S(b,.27,1.26),S(b+1,.27,1.26),S(b+1,.27,1.19)),e(o.soil).quad(S(b,0,1.24),S(b+1,.27,1.24),S(b+1,.27,1.24),S(b,.27,1.24))}const u=new o0(31.31,2.14,-2.91);d(r,u,.042);for(let b=0;b<8;b++)h(u,b*2.4,.23+.03*b,1,.018);m(new o0(31.47,1.21,-3.05),.32,.21,14);const w=new o0(17.34,.87,-1.31),x=new o0(17.04,2.73,-1.03),g=new o0(17.37,1.63,-1.26),v=[[w,.135],[w.clone().lerp(g,.68),.111],[g,.11],[g.clone().lerp(x,.22),.099],[x,.078]];for(let b=0;b<12;b++){let S=function(E,D){const[I,T]=v[E],A=D*Math.PI/6;return f(I.clone().add(new o0(Math.cos(A)*T,0,Math.sin(A)*T)))};for(let E=1;E<v.length;E++)a.quad(S(E-1,b),S(E,b),S(E,b+1),S(E-1,b+1));a.quad(f(x),S(4,b+1),S(4,b+1),S(4,b))}for(const b of[-1,1]){const S=g.clone().lerp(x,b<0?.39:.68),E=S.clone().add(new o0(b*.24,.32,.055)),D=E.clone().add(new o0(b*.46,.43,.19));d(S,E,.069,.054),d(E,D,.057,.039),h(D,b<0?2.7:.31,.58,2,.039)}for(let b=0;b<12;b++)h(x,b*2.4,.32+n()*.2,2,.028);for(let b=0;b<6;b++)h(x,b*1.04,.73+n()*.36,3,.081);for(let b=0;b<5;b++){const S=new o0(8.97+n()*.77,.83,-2.98+n()*.5),E=S.clone().add(new o0(n()*.48-.24,1.1+n(),n()*.54-.27));d(S,E,.094,.063);for(let D=0;D<9;D++){const I=.5+b*.82+D*Math.PI+.24*n(),T=E.clone().add(new o0(Math.cos(I)*n()*.83,.32+n()*.76,Math.sin(I)*n()*.87));d(E,T,.03,.015);const A=.29+n()*.73,C=.53+n()*.91,G=.213+n()*.14;s.seed=.18+n()*.77;const W=Math.cos(I),q=Math.sin(I);for(const _ of[-1,1]){let j=T,F=T.clone().add(new o0(q*.005*_,0,-W*.005*_));for(let B=1;B<=9;B++){const U=B/9,t0=G*Math.pow(Math.sin(Math.PI*U),.56),O=.24*Math.sin(U*Math.PI),K=T.clone().add(new o0(W*A*U,C*U+O,q*A*U)),c0=K.clone().add(new o0(q*t0*_,-t0*(.35+.27*Math.sin(U*11+b)),-W*t0*_)),y0=(B-1)/9;if(B===1||B===9||(D+3*b+B*2+_)%13!==0)s.quadUV(f(j),f(K),f(c0),f(F),[.5,y0],[.5,U],[.5+.5*_,U],[.5+.5*_,y0]);else{const d0=F.clone().lerp(c0,.8);s.quadUV(f(j),f(K),f(d0),f(F),[.5,y0],[.5,U],[.5+.5*_,U],[.5+.5*_,y0])}j=K,F=c0}}}}const y=lt(2706);function M(b){let S=b;const E=3+Math.floor(y()*5);for(let D=0;D<E;D++){const I=S.clone().add(new o0(y()*.13-.065,-.108,-.027));d(S,I,.008,.006);for(let T=0;T<6;T++){const A=.086+y()*.105;l(I,T*2.4+D,A,A*(y()-.72),A*.32,0,y)}S=I}}function P(b,S,E,D,I=1){const T=(C,G,W,q=0)=>p(C,G,W,q,I),A=b.clone().lerp(S,.68);b.x>33&&A.set(34.25,2.98,-2.12),A.x-=.16,d(b,A,.032),d(A,S,.024);for(let C=0;C<6;C++){const G=.28+.12*C,W=b.clone().lerp(A,G),q=C%2?1:-1,_=W.clone().add(new o0((.09+n()*.21)*q,.21+n()*.19,(b.z>0?-.06:.06)*I));for(let j=1;j<=3;j++){const F=W.clone().lerp(_,j/4),B=F.clone().add(new o0(q*(.06+.17*n()),n()*.29-.095,(b.z>0?-1:1)*.085*I));d(F,B,.005,.002),T(B,.165,6),D&&C>2&&n()<.42&&T(B,.065,6,D)}d(W,_,.009),T(_,.177,9),T(W,.126,6)}for(const C of[-1,1]){let G=S;for(let W=1;W<=12;W++){const q=S.clone().addScaledVector(E,W*C/12);q.y+=.13*Math.sin(W*.75)+.16*Math.sin(W*.49+b.x)-.095*n(),d(G,q,.014),q.z>3&&q.x>7.45&&q.x<14.2&&W%2===0&&M(q);for(let _=0;_<6;_++){const j=q.clone().add(new o0(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*I));d(q,j,.004),T(j,.194,8),T(q.clone().lerp(j,.49),.154,5),D&&n()<.71&&T(j,.099,9,D)}G=q}}}for(const[b,S,E]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])P(new o0(b,pe(b),S),new o0(b,pe(b)+2.06,S-.04),new o0(b===16.63?1.34:b===22?1.02:1.81,0,0),E);P(new o0(27.6,.94,.94),new o0(27.6,2.78,.935),new o0(.78,0,0),1,.165),P(new o0(28.87,.86,-1.22),new o0(28.68,3.68,-1.19),new o0(1.49,0,0),1),P(new o0(33.73,.66,-2.05),new o0(34.33,3.38,-.89),new o0(0,0,1.32),1),P(new o0(11.27,.77,-5.43),new o0(11.24,2.67,-4.58),new o0(0,0,1.68),1),P(new o0(24.05,.63,1.69),new o0(24.09,2.74,2.16),new o0(0,0,.94),1);for(let b=32.2;b<34.1;b+=.13){const S=new o0(b,.68,-2.03);for(let E=0;E<13;E++)l(S,E*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let b=16.58;b<20.63;b+=.3){const S=new o0(b,pe(16.3)+.295,-1.13);for(let E=0;E<9;E++)l(S,E*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const b of[18.52,20.86]){const S=new o0(b,.65,4.1);d(S,S.clone().addScaledVector(c,2.54),.048);for(let E=0;E<10;E++)m(S.clone().addScaledVector(c,.236*E),.36,E>7?.12:.23,13)}const z=new o0(17.86,3.17,3.82);d(new o0(18,.65,3.82),z,.103,.082);for(let b=0;b<14;b++){const S=b*2.4,E=Math.cos(S),D=Math.sin(S);let I=z;for(let T=1;T<=17;T++){const A=T/17,C=z.clone().add(new o0(E*A*1.43,2.37*A-(1.1+b*.128)*A*A,D*A*1.43));d(I,C,.013*(1-A*.8));for(const G of[-1,1])l(C,S+G*1.24,.38*Math.sin(Math.PI*A)+.04,-.215*A,.032);I=C}}for(const b of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])m(new o0(b,pe(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const b of[5.81,7.19,18.76,20.64])for(let S=0;S<5;S++)m(new o0(b,pe(b)+.05,1.47+S*.125),.25+n()*.13,.092,7)}const El=`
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
`,[Il,M1]=Tn,Cl=`
  vec2 offsetMP=wp.xz-vec2(${ot(zs.ox)},${ot(zs.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${ot(zs.ax)},${ot(zs.az)})),
               dot(offsetMP,vec2(${ot(zs.cx)},${ot(zs.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${ot(Mn.paving.along[0])} && mp.x<${ot(Tn[0].a)} &&
       mp.y>=${ot(Mn.paving.across[0])} && mp.y<=${ot(Mn.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Tn.map(({a:e,b:o,l:t,r:n,t:s,s:a})=>`
    if(mp.x>=${ot(e)} && mp.x<${ot(o)}) bounds=mix(vec2(${ot(t)},${ot(s)}),vec2(${ot(n)},${ot(a)}),(mp.x-${ot(e)})/${ot(o-e)});`).join("")}
    bool apron=mp.x>=${ot(ba.along[0])} && mp.x<${ot(ba.along[1])} && mp.y<${ot(ba.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${ot(Fa.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${ot(M1.a)} && mp.x<${ot(M1.b)})
        right=mix(${ot(Il.s)},right,smoothstep(${ot(M1.a)},${ot(M1.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${ot(Fa.columns)}*pitch/(right-bounds.x),mp.x-${ot(Tn[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,Dl=new io(pt.ox,pt.oz,pt.ax,pt.az),Rr=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function jc(e=new yt(1,1,1),o="stucco"){return Tt({key:o,uniforms:{uTint:{value:e},uWalkF:{value:Dl},uStains:jt.uStains},surface:Rr+`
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
}`})}const Wr=`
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
`;function ql(){const{risers:e,stepAcross:o}=Ye.level;return Tt({key:"painted",surface:Rr+Wr+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${ot(Ft.ax)},${ot(Ft.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${ot(Ft.ox)},${ot(Ft.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${ot(ro[0])} : (course < 1.5 ? ${ot(ro[1])} : ${ot(ro[2])});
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
  vec2 axis = vec2(${ot(pt.ax)},${ot(pt.az)});
  vec2 rel = wp.xz - vec2(${ot(pt.ox)},${ot(pt.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${ot(e[1]-e[0])};
  float rise = ${ot(ut/e.length)};
  float indexStep = floor((along - ${ot(e[0])}) / pitch + .5);
  float lip = along - (${ot(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${ot(e.length)}
      && across > ${ot(o[0])} && across < ${ot(o[1])}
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
}`})}const Lr=`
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
`;function _l(e){return Tt({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:Er()}},surface:Lr+pr+Ki+`
uniform vec4 uLaneA[${Ae.segments}]; uniform vec4 uLaneB[${Ae.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${Ae.rectangles}]; uniform vec4 uRectB[${Ae.rectangles}]; uniform vec4 uRectC[${Ae.rectangles}];
uniform vec4 uMatA[${Ae.mats}];
${Tr}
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
  for (int i = 0; i < ${Ae.segments}; i++) {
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
  for (int i = 0; i < ${Ae.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${ot(pt.ox)},${ot(pt.oz)})) < 0.01;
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
    kind=eva.x<${ot(re.ramp.end)} && eva.y>=${ot(re.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${ot(re.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${ot(mo.miguelInset)};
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
    float pitch = upperEva ? ${ot(re.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${ot(mo.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${ot(mo.aggregate)} : 0.115;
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
  for (int i = 0; i < ${Ae.mats}; i++) {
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
  ${El}
  ${Cl}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Gl(e="terracotta"){return Tt({key:e,surface:Lr+`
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
}`})}function Rl(){return Tt({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Wl(){return Tt({key:"roof",surface:`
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
}`})}function z1(e=new yt(.28,.14,.07),o="timber"){return Tt({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${ot(ut+Uo)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function Oa(e,o){return Tt({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function Ll(){return Tt({key:"glass",physical:!0,surface:`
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
}`})}function jl(){const e=Tt({key:"awning",surface:`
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
}`});return e.side=qo,e}function ka(e="leaves",o=.55){const t=Tt({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=qo,t}function X1(e=new yt(.2,.15,.11),o="bark"){return Tt({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function Fl(){return Tt({key:"pot",surface:`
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
}`})}function Z1(e=null,o=new yt(.78,.78,.74),t="ceramic"){return Tt({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Bl(){return Tt({key:"coping",surface:`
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
}`})}function Nl(){return Tt({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Vl(){return Tt({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function Ul(){return Tt({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Hl({centre:e,depths:o,steps:t}){return Tt({key:"water",uniforms:{uBasin:{value:new io(...e,...o)},uFlight:{value:t?new io(...t.start,...t.forward):new io},uBend:{value:new o0(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function $l(){return Tt({key:"pooltile",physical:!0,surface:`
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
}`})}function Fc(e=6){return Tt({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Ol(){const e=Tt({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=qo,e}function an(e,o){return Tt({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Yl(){return Tt({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${ot(pt.ox)},${ot(pt.oz)});
  vec2 axis = vec2(${ot(pt.ax)},${ot(pt.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${ot(qn.find(e=>e.side>0).bays[1])}
                          : ${ot(qn.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${ot(Dt+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${ot(ut+Uo+.019)}) < .002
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
}`})}function Xl(){return Tt({key:"soilmound",surface:`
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
}`})}function Zl(e,o,t){const n=e.painted,s=e.ironBlack,a=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(s,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),_n(o(n),Array.from({length:25},(p,m)=>{const h=-5.22+m*.052,r=2.98-.4*(h+4.6)**2;return[[11.72,2.69,h],[11.72,r,h],[11.36,r,h],[11.36,2.69,h]]}));for(let p=0;p<12;p++){const m=-5.074+p*.079;t(a,11.51,11.55,m,m+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const p of[-5.66,-3.39]){t(n,11.65,11.78,p-.63,p+.63,4,5.92),t(a,11.63,11.66,p-.5,p+.5,4.1,5.72);for(let m=0;m<24;m++)t(a,11.592,11.633,p-.48,p+.48,4.11+m*.066,4.161+m*.066);t(n,11.55,11.79,p-.66,p+.66,5.73,5.85)}function c(p,m,h,r,i,u,w){const x=p-h/2,g=p+h/2,v=(P,z,b,S,E,D,I)=>t(P,z,b,m+(u>0?S:-E),m+(u>0?E:-S),r+D,r+I),y=w==="gate";y||v(e.glass,x,g,0,.035,0,i);for(const P of[x-.06,g])v(n,P,P+.06,-.012,y?.11:.122,-.04,i+.065);if(v(n,x-.09,g+.09,0,.11,i,i+.085),v(e.terracotta,x-.08,g+.08,0,.14,-.04,0),w==="grille"){for(let P=x;P<=g;P+=.106)v(s,P,P+.016,.118,.134,0,i);for(const P of[0,.19,i*.53,i-.18,i-.025])v(s,x,g,.104,.126,P,P+.024);for(const P of[x,g-.032])v(s,P,P+.032,.035,.14,0,i);v(a,p-.024,p+.024,.034,.06,0,i);return}const M=Math.ceil(h/.088);for(let P=0;P<M;P++){const z=x+P*h/M;v(P%5===1?e.timberBench:a,z,z+h/M-.003,.034,.063,.01,i)}for(const P of[x,p-.024,g-.048])v(a,P,P+.048,.06,.081,0,i);if(y){for(const P of[.01,i-.13])v(a,x,g,.064,.085,P,P+.112);v(e.brass,g-.14,g-.084,.064,.108,.89,1.04),v(e.steel,g-.22,g-.085,.106,.135,.96,.985)}else for(let P=.07;P<i-.06;P+=.06)v(a,x+.04,g-.04,.061,.09,P,P+.039)}c(12.43,-1.96,.89,.78,2.1,1,"gate"),c(6.5,3.58,.94,.77,1.92,-1,"gate"),c(19.7,4.54,1.54,.65,2,-1,"gate"),c(25.515,1.14,1,.57,2.1,-1,"gate"),c(29.245,1.92,1.05,.87,2.09,-1,"gate"),c(32.49,.61,.83,.57,2.1,-1,"gate");for(const[p,m,h]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])c(p,m,h,1.58,1.55,1,"grille");for(const[p,m,h]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])c(p,m,h,4.19,1.56,1,"shutter");for(const[p,m]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])c(p,m,1.38,4.05,1.63,-1,"shutter");for(const[p,m,h]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(n,p,m,h-.22,h+.108,6.18,6.36),t(n,p,m,h-.16,h+.045,6.36,6.47);t(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const p of[11.87,12.91])t(a,p,p+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const p of[29.55,31.97]){const m=p<31;t(n,m?p-.03:32,m?29.68:32.18,-1.9,-1.635,.32,1.15),t(n,m?p:32,m?29.68:p+.17,-1.86,-1.67,1.15,3.2),t(n,p-.03,p+.2,-1.9,-1.64,1.57,1.606)}_n(o(n),Array.from({length:43},(p,m)=>{const h=Math.cos(Math.PI*(1-m/42)),r=30.845+1.155*h,i=3.12-.63*(1-Math.sqrt(1-h*h));return[[r,i,-2.08],[r,3.15,-2.08],[r,3.15,-1.765],[r,i,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(n,27.19,28,.832,.875,.42,.998);for(const p of[27.19,27.94])t(n,p,p+.06,.875,1.035,.42,.998);for(const[p,m]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(n,p,m,.947,1.08,.41,.91),t(n,p,m,.932,1.08,.91,.938);t(n,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(s,31.95,32.02,-1.88,-1.21,2.95,3.006),t(s,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const p of[31.86,32.056])for(const m of[-1.44,-1.226])t(s,p,p+.02,m,m+.02,2.58,2.89);const f=Oa(new yt(.19,.082,.054),"eva-oxide");f.name="oxidised-iron";const d=Tl();d.name="cast-lid";const l=o(d);for(let p=0;p<48;p++){let m=function(i,u){const w=29.99+Math.cos(i)*.192;return[w,pe(w)+u,-.63+Math.sin(i)*.192]};const h=p*Math.PI/24,r=(p+1)*Math.PI/24;for(const i of[1,-1]){const u=i>0?.004:-.01,w=[0,i,0],x=l.vertex([29.99,pe(29.99)+u,-.63],w,0,0),g=v=>l.vertex(m(v,u),w,.192*Math.cos(v),.192*Math.sin(v));l.tri(x,g(i>0?r:h),g(i>0?h:r))}l.quad(m(h,-.01),m(h,.004),m(r,.004),m(r,-.01))}for(const[p,m,h]of[[0,9.79,-1.06],[0,Dn,1.06],[vs[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let r=p;r<m;r+=.54){const i=Math.min(m,r+.54);t(n,r,i,h-.06,h+.06,.21,pe(r)+.114),t(n,r,i,h-.049,h+.049,pe(r)+.112,pe(r)+.124)}for(const p of[.45,26.08]){const m=pe(p);for(let h=0;h<57;h++)t(f,p-.055,p+.055,-1+h*.035,-.982+h*.035,m-.004,m+.007);for(const h of[p-.066,p+.055])t(f,h,h+.011,-1,1,m-.008,m+.008)}for(const[p,m,h]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const r=pe(p)+(p<4?.075:.007);t(f,p-h/2,p+h/2,m-h*.42,m+h*.42,r-.03,r),t(f,p-h*.46,p+h*.46,m-h*.38,m+h*.38,r,r+.004);for(let i=-5;i<=5;i++){const u=p+i*h*.075;t(f,u-.004,u+.004,m-h*.34,m+h*.34,r+.004,r+.006)}}for(const[p,m]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const h=pe(p),r=p===1.8?2.83:.61;if(t(e.ironGreen,p-.065,p+.065,m-.065,m+.065,h,h+r),t(e.lanternPane,p-.11,p+.11,m-.11,m+.11,h+r-.16,h+r+.042),t(s,p-.133,p+.133,m-.133,m+.133,h+r+.04,h+r+.086),r>1){for(let i=0;i<9;i++){const u=.18-.017*i;t(s,p-u,p+u,m-u,m+u,h+r+.086+i*.02,h+r+.106+i*.02)}t(e.steel,p-.16,p+.16,m-.02,m+.086,h+2.28,h+2.39)}}}const jr=()=>Tt({key:"eva-pressed-clay",surface:Zi+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${ot(re.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${ot(re.face.porch)};
  bool tread=face==${ot(re.face.tread)};
  float approach=smoothstep(${ot(re.blendStart)},${ot(re.end)},uv.x);
  float pitch=(porch||tread)?${ot(re.porch.pitch)}:${ot(re.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${ot(re.porch.halfJoint)}:mix(${ot(re.clay.halfJoint)},${ot(re.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${ot(re.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Fr=()=>Tt({key:"eva-lime",surface:`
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
}`}),Br=()=>Tt({key:"eva-earth",surface:`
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
}`});function Kl(e,o=1,t=!0){const n=new go;n.name="W2",n.position.set(Fe.ox,0,Fe.oz),n.rotation.y=Math.atan2(-Fe.az,Fe.ax);const s=jr(),a=Fr(),c=Br(),f=new Map;function d(z){return f.has(z)||f.set(z,new Bt),f.get(z)}function l(z,b,S,E,D,I,T){d(z).box(b,I,E,S,T,D)}function p(z,b,S,E,D,I=0,T=!1){const A=[b,...$n.filter(G=>G>b&&G<S),S];function C(G,W){return[G,pe(G)+I,W+(T?xo(G):0)]}for(let G=1;G<A.length;G++){const W=A[G-1],q=A[G];d(z).quadUV(C(W,E),C(W,D),C(q,D),C(q,E),[W,E],[W,D],[q,D],[q,E])}}let m=0;for(const z of re.drains)p(s,m,z-re.drainHalfWidth,-1,1),p(e.ironBlack,z-re.drainHalfWidth,z+re.drainHalfWidth,-1,1),m=z+re.drainHalfWidth;p(s,m,Ge,-1,1,0,!0);const h=z=>{const[b,S]=vt(Fe,...Q(Po,re.ramp.end,-z));return[b,.5,S]};d(s).quadUV([Ge,pe(Ge),xo(Ge)-1],[Ge,pe(Ge),xo(Ge)+1],h(1.05),h(-1.05),[Ge,-1],[Ge,1],[Ge+re.gate-re.ramp.end,1.05],[Ge+re.gate-re.ramp.end,-1.05]),p(e.lawn,0,9.9,-6,-1,.07);for(const[z,b,S]of[[0,Dn,3.6],[vs[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])p(c,z,b,1,S,.06);for(const[z,b,S]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){p(s,z,b,1,S);for(const E of[z-.11,b])l(a,E,E+.11,1.1,S,.25,pe(E)+.115)}p(s,20.78,23.61,-1.5,-1),p(s,11.45,16.3,-1.82,-1),p(s,9.9,11.45,-5.15,-1),l(a,9.79,9.9,-6,-1,.26,pe(9.9)+.12),p(c,9.9,11.45,-6,-5.15,.06),l(a,9.9,11.45,-5.25,-5.15,.26,.918),p(s,24.24,29.5,1,1.24),l(a,24.32,28.55,1.21,3.24,.3,.67);function r(z,b,S,E,D=2){l(a,z,b,S,E,0,pe((z+b)/2)+D)}r(2.9,3.12,3.6,10.1);for(const z of[6.5,10.84,15.19])r(z,z+.19,3.71,10.4,1.86);r(2.9,6.025,3.49,3.71),r(6.975,15.19,3.49,3.71),r(15.19,15.41,3.6,4.72),r(15.19,18.9,4.51,4.73),r(20.5,24.25,4.51,4.73),l(e.timber,6.025,6.975,3.58,3.67,.73,2.69),l(e.timber,18.9,20.5,4.54,4.65,.6,2.68),r(11.66,11.86,-6.35,-1.801,5.7),r(11.45,11.69,-6.2,-5.075),r(11.45,11.69,-4.125,-1.78),l(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),r(11.69,11.92,-3.52,-1.8,5.68),r(12.94,16.3,-3.52,-1.8,5.68),l(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),l(a,11.92,12.94,-3.52,-1.8,2.91,6.45),l(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),r(16.3,20.78,-3.51,-1.5,5.65),r(23.61,29.54,-3.51,-1.49,5.72),l(a,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[z,b]of[[16.3,20.78],[23.61,29.54]]){l(e.painted,z,b,-1.5,-1,0,pe(z)+.29);const E=pe(z)+.29;l(c,z+.066,b-.066,-1.5+.01,-1.078,E,E+.022),l(a,z,b,-1.078,-.992,E,E+.067);for(const D of[z,b-.066])l(a,D,D+.066,-1.5,-1.078,E,E+.067)}r(29.54,29.68,-3.51,-1.8,5.77),r(32,34.2,-3.51,-2.27,5.77),l(a,29.68,32,-3.51,-1.8,3.13,6.31);function i(z,b,S,E,D,I,T=re.face.tread){const A=d(e.terracotta),C=[[z,I,S],[z,I,E],[b,I,E],[b,I,S]],G=C.map(([q,,_])=>[q,D,_]);A.quad(G[3],G[2],G[1],G[0]);for(let q=0;q<4;q++){const _=(q+1)%4;A.quad(G[q],G[_],C[_],C[q])}const W=d(s);W.seed=T,W.quadUV([z,I,S],[z,I,E],[b,I,E],[b,I,S],[z,S],[z,E],[b,E],[b,S]),W.seed=re.face.lane}i(29.68,32,-3.51,-1.8,.3,.82,re.face.porch),l(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),l(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),i(29.68,30.82,-1.57,-1.235,.68,.696),i(29.68,30.82,-1.8,-1.56,.804,.82);const u=(z,b)=>[z,pe(z)+b,xo(z)-1],w=(z,b)=>[[30.82,b,-1.8],u(30.82,z),u(32,z),[32,b,-1.8]];Ze(d(e.painted),w(0,.805),0,.32);const x=Al();x.name="porch-mat",Ze(d(x),w(.015,.82),.015);for(const[z,b,S]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const E=(I,T)=>[I,pe(I),T],D=I=>xo(I)-1;d(s).quadUV(E(z,S),E(z,D(z)),E(b,D(b)),E(b,S),[z,S-xo(z)],[z,-1],[b,-1],[b,S-xo(b)])}function g(z,b,S,E,D,I){const T=(A,C)=>[A,pe(A)+D,C];Ze(d(I),[T(z,E),T(z,xo(z)-1-S),T(b,xo(b)-1-S),T(b,E)],0,.25)}const v=34.18,y=(z,b)=>[z,pe(z)+.19,b];g(32.08,v-.08,0,-2.27,.17,a),Ze(d(c),[y(32.08,-2.27),y(32.08,xo(32.08)-1.081),y(v-.08,xo(v-.08)-1.081),y(v-.08,-2.27)],.02);for(const z of[32,v-.08])g(z,z+.08,0,-2.27,.24,a);const M=(z,b)=>[z,pe(z)+.24,xo(z)-1-b];Ze(d(a),[M(32.08,.081),M(32.08,0),M(v-.08,0),M(v-.08,.081)],.07),g(v,Ge,0,-1.96,.17,a),r(34.18,Ge,-2.32,-1.91,2.27);const P=Ge-32.94;d(a).obox(32.94+P/2,.85,.985,-.1724,P*1.024,1,0,2.78),p(s,29.5,Ge,1,1.5,0,!0),r(24.24,25.01,1.04,1.23,2.08),r(26.02,28.65,1.04,1.23,2.08),r(24.24,24.44,1.23,3.43,2.08),r(24.24,28.65,3.14,3.43,5.68),l(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),_n(d(e.painted),Array.from({length:31},(z,b)=>{const S=24.82+b*.047,E=2.91-.31*(S-25.5)**2;return[[S,2.66,.98],[S,E,.98],[S,E,1.32],[S,2.66,1.32]]}));for(const z of[24.9,26.02])l(a,z,z+.11,.986,1.31,.32,2.69);for(const[z,b]of[[24.24,24.9],[26.13,28.42]])l(a,z,b,1.006,1.262,2.61,2.716);l(a,24.207,24.47,1.262,3.19,2.61,2.716),r(29.84,32.04,.99,3.43,5.68),l(a,28.65,29.84,1.04,3.42,3.01,6.26),l(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),l(e.painted,28.65,29.84,.93,1.96,.45,.71),l(e.painted,28.65,29.84,1.22,1.96,.71,.87),l(a,28.42,28.65,1.04,3.43,.42,6.26),l(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),l(a,32.04,32.94,.46,3.42,2.7,6.26),l(e.terracotta,32.04,32.94,.43,.66,.4,.57),l(a,31.91,32.04,.46,1.02,.31,6.26),l(a,32.94,33.05,.44,1.03,.31,6.26),i(28.65,29.84,.918,1.23,.71,.725),i(28.65,29.84,1.216,1.96,.87,.885),Zl(e,d,l),t&&Gr(d,e,o);for(const[z,b]of f){const S=new $t(b.build(),z);S.name=z===s?"W2-clay":z===a?"W2-lime":z===c?"W2-earth":"W2-"+(Object.keys(e).find(E=>e[E]===z)??(z.name||"leaves")),S.castShadow=S.receiveShadow=!0,n.add(S)}return n}function Jl(e,o){const t=new go;t.name="W2-planting",t.position.set(Fe.ox,0,Fe.oz),t.rotation.y=Math.atan2(-Fe.az,Fe.ax);const n=new Map;Gr(c=>(n.has(c)||n.set(c,new Bt),n.get(c)),e,o);const s=new Set(Object.values(e)),a=Array.from(n,([c,f])=>{const d=new $t(f.build(),c);return d.name="W2-"+(Object.keys(e).find(l=>e[l]===c)??"leaves"),d.castShadow=d.receiveShadow=!0,t.add(d),d});return n.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const c of a)c.geometry.dispose(),s.has(c.material)||c.material.dispose()},t}function Pa(e,o,t,n,s,a=s*.86){const[c,f]=Q(o,t,n);return{id:e,x:c,z:f,angle:Math.atan2(o.az,o.ax),along:s,across:a}}const{along:S1,across:k1}=Ye.pebbleMat,Nr={id:"B0",lanes:Do,rectangles:no,mats:[Pa("walkway",pt,(S1[0]+S1[1])/2,(k1[0]+k1[1])/2,(S1[1]-S1[0])/2,(k1[1]-k1[0])/2),Pa("inner",ze,4.85,0,.76),Pa("miguel",Ce,4.9,0,.8)]};function Aa(e){return{value:new io(e.ox,e.oz,e.ax,e.az)}}function Ql(e){const o=Y2(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Aa(Po),uSouth:Aa(Re),uGateway:Aa(We),uDeck:{value:new io(Yt.x0,Yt.x1,Yt.z0,Yt.z1)}}}function $s(e,o){const t=e.map(s=>s[0]),n=e.map(s=>s[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function Vr(e){return $s(e.flatMap(({x0:o,x1:t,z0:n,z1:s})=>[[o,n],[t,s]]),0)}const bs={cervantes:rc(0),west:be(2,0),eva:os(0),east:os(Ge),south:us(0,0),alberto:be(wn,0)},Js=[{id:"B0",bounds:On,joins:["cervantes","east","south","alberto"],surface:Nr},{id:"E1",bounds:$s([bs.alberto,be(An,0)],6),joins:["alberto"]},{id:"W1",bounds:$s([bs.west,bs.cervantes,be(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:$s([Ks(-2,-2),Ks(-2,10.5),Ks(53,-2),Ks(53,10.5),bs.west,bs.eva],3),joins:["west","eva"]},{id:"W2",bounds:$s([bs.eva,bs.east],4),joins:["eva","east"]},{id:"MP2",bounds:$s(Tn.flatMap(({a:e,b:o,l:t,r:n,t:s,s:a})=>[us(e,t),us(e,s),us(o,n),us(o,a)]),4),joins:["south"]}],Xn=Vr(Js.map(e=>e.bounds)),t3={x0:-245,x1:-75,z0:-35,z1:135},Ur=Vr([t3,k2,$s([[Xn.x0,Xn.z0],[Xn.x1,Xn.z1]],12)]),e3=Js.flatMap(e=>e.surface?[e.surface]:[]);function o3(e,o,t){const n=[{id:"W1",build:()=>hl(o,t)},{id:"W2",build:()=>Jl(o,t)}],s=new Set(Js.map(c=>c.id));if(s.size!==Js.length)throw Error("Duplicate section ID");for(const[c,[f,d]]of Object.entries(bs)){const l=Js.filter(p=>p.joins.includes(c));if(l.length!==2||l.some(({bounds:p})=>f<p.x0||f>p.x1||d<p.z0||d>p.z1))throw Error("Unpaired or uncovered join "+c)}const a=n.map(({id:c,build:f})=>{if(!s.delete(c))throw Error("Unknown or duplicate garden "+c);const d=Js.find(h=>h.id===c).bounds;let l;function p(){l==null||l.userData.dispose(),l=void 0}function m(h,r,i){const u=Math.hypot(Math.max(0,d.x0-h,h-d.x1),Math.max(0,d.z0-r,r-d.z1));if(!l&&u<=26)l=f(),e.add(l),l.updateWorldMatrix(!0,!0);else if(l&&u>(i?26:32))p();else return!1;return!0}return{update:m,release:p}});return{update(c,f,d=!1){let l=!1;for(const p of a)p.update(c,f,d)&&(l=!0);return l},dispose(){for(const c of a)c.release()}}}function s3(){const e=gc.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
	}`,t)+3;gc.shadowmap_pars_fragment=e.slice(0,t)+o+e.slice(t+16,n)+`
#endif
`+e.slice(n)}function n3(e,o,t,n){const s=n??Xn,a=n??Ur,c=new o0((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(c),e.target.updateMatrixWorld();const f=c.clone().addScaledVector(o,200);e.position.copy(f),e.updateMatrixWorld();const d=e.shadow.camera;d.position.copy(f),d.lookAt(c),d.updateMatrixWorld(!0);const l=d.matrixWorldInverse.copy(d.matrixWorld).invert(),p=n?[n]:Js.map(S=>S.bounds);let m=1/0,h=-1/0,r=1/0,i=-1/0;const u=new o0;for(const S of p)for(const E of[S.x0-3,S.x1+3])for(const D of[S.z0-3,S.z1+3])for(const I of[n?-4:-.5,8])u.set(E,I,D).applyMatrix4(l),m=Math.min(m,u.x),h=Math.max(h,u.x),r=Math.min(r,u.y),i=Math.max(i,u.y);let w=1/0,x=-1/0;for(const S of[a.x0,a.x1])for(const E of[a.z0,a.z1])for(const D of[n?-4:-1,14])u.set(S,D,E).applyMatrix4(l),w=Math.min(w,-u.z),x=Math.max(x,-u.z);d.left=m,d.right=h,d.bottom=r,d.top=i,d.near=Math.max(.5,w-5),d.far=x+5,d.updateProjectionMatrix();const g=h-m,v=i-r,y=t/Math.max(g,v),M=Math.min(t,Math.max(256,Math.ceil(g*y/64)*64)),P=Math.min(t,Math.max(256,Math.ceil(v*y/64)*64));e.shadow.mapSize.set(M,P),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const z=d.far-d.near,b=Math.max(g,v)/t;return e.shadow.bias=-.05/z,e.shadow.normalBias=b*2.6,e.shadow.radius=1,jt.uPcss.value.set(z,b,2*Math.tan(.265*Math.PI/180),14),{range:z,texelM:b}}const Bc="villacana-pilot-settings-v2";class Nc{constructor(o={}){O0(this,"value");O0(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(Bc)??"{}")}catch{}this.value={...Cc,...t,...o},this.value.quality in As||(this.value.quality=Cc.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(Bc,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function a3(){const{scene:e}=await new hi().loadAsync(Hi("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(Es.x,Es.soil-.012,Es.z),e.rotation.y=Es.turn*Math.PI/180,e.traverse(o=>{var s;if(!(o instanceof $t))return;const t=o.material,n=t.name==="banana-leaf";o.material=Tt({key:t.name,params:{side:qo,map:t.map,alphaTest:t.alphaTest},translucency:n,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(s=t.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=t.emissiveMap)==null?void 0:a.dispose()}),t.dispose()}),e}const Zn=29.04,en=Qt(Xe.lane.to,[Xe.lane.to[0]-Xe.lane.from[0],Xe.lane.to[1]-Xe.lane.from[1]]),Hr=.0101,Bo=.742,c3=(e,o)=>Q(en,-e+Hr*o,o);function r3(e,o){if(Math.abs(e-en.ox)>2.1||Math.abs(o-en.oz)>2.1)return!1;const[t,n]=vt(en,e,o),s=-t+Hr*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function i3(e){const o=(t,n,s,a)=>{const c=a.map(([f,d])=>c3(f,n*d));n<0&&c.reverse(),t.horizontal(c,s);for(let f=0;f<c.length;f++){const[d,l]=c[f],[p,m]=c[(f+1)%c.length];t.quad([d,-.012,l],[p,-.012,m],[p,s,m],[d,s,l])}};for(const t of[1,-1]){const n=t>0,s=n?5.91:1.67,a=n?7.34:1.81,c=Bo,f=.886,d=f-.006;o(e.painted,t,n?.5:.208,[[c,c],[s,c],[s,f],[f,f],[f,a],[c,a]]),n?o(e.coir,t,.385,[[d,d],[s,d],[s,2.09],[1.93,2.09],[1.93,a],[d,a]]):o(e.coir,t,.138,[[d,d],[s,d],[s,a],[d,a]])}}function l3(e){const[,o,t]=Do.find(f=>f.id==="cervantes").pts,n=Qt(o,[t[0]-o[0],t[1]-o[1]]),s=(f,d,l,p,m,h,r)=>{const[i,u,w,x]=ge(n,d,l,-m,-p),g=([v,y],M)=>[v,M,y];f.quad(g(x,h),g(w,h),g(w,r),g(x,r)),f.quad(g(u,h),g(i,h),g(i,r),g(u,r)),f.horizontal([i,u,w,x],r)};s(e.stucco,.9,6,1.9,2.16,-.02,1.85),s(e.painted,.91,5.99,1.87,2.19,1.85,1.91),Io(e.painted,n,1.85,.91,5.99,-1.9,-1.87),Io(e.painted,n,1.85,.91,5.99,-2.19,-2.16),s(e.painted,.9,6,1.93,2.13,1.91,1.97),s(e.painted,1.8,5.1,.75,.87,0,.2);const[a,c]=Q(n,3.45,-1.385);e.coir.obox(a,c,n.ax,n.az,4.55,1.045,-.01,.138)}function f3(e){const o=new Bt,t=(a,c,f,d,l,p)=>{const[m,h]=Q(en,-(a+c)/2,(f+d)/2);o.obox(m,h,en.ax,en.az,c-a,d-f,l,p)};o.seed=-1,t(.768,1.205,-Bo,Bo,-.006,.0015),o.seed=0,t(.9,1.06,-Bo,Bo,.0015,.003),o.seed=1,t(.9,.914,-Bo,Bo,.003,.006),t(1.046,1.06,-Bo,Bo,.003,.006);for(let a=0;a<=49;a++){const c=(a-24.5)*.03;t(.914,1.046,Math.max(-Bo,c-.008),Math.min(Bo,c+.008),.003,.006)}const n=Tt({key:"elena-corner-drain",surface:`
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
}`}),s=new $t(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,e.add(s)}function Io(e,o,t,n,s,a,c){e.horizontal(ge(o,n,s,a,c),t,!1)}function h3(e){const{from:o,to:t}=Xe.lane,n=Qt(o,[t[0]-o[0],t[1]-o[1]]),s=(P,z,b,S,E,D,I)=>{const[T,A]=Q(n,(z+b)/2,(S+E)/2);P.obox(T,A,n.ax,n.az,b-z,E-S,D,I)},a=(P,z,b,[S,E,D,I],[T,A,C,G])=>{s(P,S,E,D,I,z,b),S<T&&Io(P,n,z,S,T,D,I),A<E&&Io(P,n,z,A,E,D,I),D<C&&Io(P,n,z,T,A,D,C),G<I&&Io(P,n,z,T,A,G,I)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),a(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:c,height:f,width:d}=Xe.gardenWindow,l=-1.5-d/2,p=-1.5+d/2,m=c+f;s(e.timberDark,19.675,19.715,l,p,c,m);for(let P=0;P<24;P++){const z=c+P*f/24;s(e.timberDark,19.713,19.73,l+.025,p-.025,z,z+f/24-.007),P>0&&Io(e.timberDark,n,z,19.715,19.73,l+.025,p-.025)}s(e.painted,19.66,19.84,l-.045,p+.045,c-.075,c-.021),Io(e.painted,n,c-.075,19.68,19.84,l-.045,p+.045),a(e.terra,c-.021,c+.005,[19.66,19.855,l-.053,p+.053],[19.66,19.84,l-.045,p+.045]);for(let P=0;P<=6;P++){const z=l+.02+P*(d-.04)/6;s(e.ironG,19.782,19.802,z-.009,z+.009,c,m)}for(const P of[c+.05,m-.055]){s(e.ironG,19.798,19.822,l,p,P,P+.023);for(const z of[l+.02,p-.02])s(e.ironG,19.672,19.8,z-.012,z+.012,P,P+.023)}const h=Q(n,18.55,1.16),r=Q(n,19.55,.819),i=r[0]-h[0],u=r[1]-h[1],w=Math.hypot(i,u);e.painted.obox((h[0]+r[0])/2,(h[1]+r[1])/2,i/w,u/w,w,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),Io(e.painted,n,1.679,19.95,20.431,1.043,1.43),s(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const x=(P,z,b,S,E)=>s(P,19.78-z,19.78+z,.954-S,.954+S,b,E);x(e.ironB,.081,2.04,.081,2.066),x(e.ironB,.129,2.292,.129,2.316),x(e.ironB,.032,2.36,.032,2.431);const g=(P,z,b,S,E,D)=>{const I=(T,A,C,G=0)=>{const W=T%4<2?1:-1,q=(T+1)%4<2?1:-1,[_,j]=Q(n,19.78+W*A-q*G,.954+q*A+W*G);return[_,C,j]};for(let T=0;T<4;T++)if(P.quad(I(T,b,z),I(T+1,b,z),I(T+1,E,S),I(T,E,S)),D)for(const A of[T,T+1]){const C=A===T?D:-D,G=I(A,b+.002,z),W=I(A,b+.002,z,C),q=I(A,E+.002,S,C),_=I(A,E+.002,S);C>0?e.ironB.quad(G,W,q,_):e.ironB.quad(W,G,_,q)}};g(e.ceramic,2.065,.072,2.294,.112,.012),g(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((h[0]+r[0])/2+.15*n.cx,(h[1]+r[1])/2+.15*n.cz,i/w,u/w,w,.18,0,.174),s(e.coir,19.51,19.994,.864,1.34,0,.175),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),a(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const v=Zn,y=(P,z,b,S,E,D,I)=>s(P,v+z,v+b,S,E,D,I);y(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),y(e.painted,-.565,.565,1.925,2.04,.34,1.82),y(e.painted,-.63,.63,1.57,2.02,.055,.37),Io(e.painted,n,.055,v-.63,v+.63,1.57,2.02),a(e.terra,.37,.405,[v-.657,v+.657,1.546,2.02],[v-.63,v+.63,1.57,2.02]),y(e.terra,-.475,.475,1.805,1.95,1.365,1.404),Io(e.terra,n,1.365,v-.475,v+.475,1.805,1.925),Io(e.stucco,n,1.81,v-.565,v+.565,2.04,2.415),a(e.painted,2.485,2.585,[v-.6,v+.6,1.79,2.41],[v-.565,v+.565,1.925,2.41]);for(const P of[.46,1.14,1.98,2.39]){y(e.ironG,-.557,.557,1.606,1.629,P,P+.018);for(const z of[-.548,.548])y(e.ironG,z-.01,z+.01,1.615,1.932,P,P+.018)}const M=(P,z,b)=>{const[S,E]=Q(n,v+P,z);return[S,b,E]};for(let P=0;P<11;P++){const z=(P-5)*.109,b=P%2===1,S=(D,I)=>{const T=b?20:1,A=(C,G)=>{const W=Math.PI*(4*C/T+G/2+.25);return M(z+.013*Math.cos(W),1.608+.013*Math.sin(W),D+(I-D)*C/T)};for(let C=0;C<T;C++)for(let G=0;G<4;G++)e.ironG.quad(A(C,G),A(C+1,G),A(C+1,G+1),A(C,G+1))};if(!b){S(.4,2.409);continue}S(.4,1.526),S(1.654,2.409);const E=(D,I,T)=>{const A=Math.PI*D/8;return M(z+(.045+I)*Math.cos(A),T,1.59+(.069+I)*Math.sin(A))};for(let D=0;D<16;D++){for(const I of[1.598,1.618]){const T=I===1.618?D:D+1,A=2*D+1-T;e.ironG.quad(E(T,.008,I),E(A,.008,I),E(A,-.008,I),E(T,-.008,I))}for(const I of[-.008,.008]){const T=I<0?D:D+1,A=2*D+1-T;e.ironG.quad(E(T,I,1.618),E(A,I,1.618),E(A,I,1.598),E(T,I,1.598))}}}i3(e),l3(e),s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function d3(e,o){const t=new Bt,n=(c,f,d,l,p,m)=>{const[h,r]=Q(o,Zn+c,(d+l)/2);t.obox(h,r,o.ax,o.az,f,l-d,p,m)};t.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const c of[-.22,.22]){t.seed=0;for(const f of[c-.194,c+.194])n(f,.044,1.853,1.904,1.403,2.43);for(const f of[1.403,1.889,2.377]){n(c,.35,1.852,1.905,f,f+.052);const d=Zn+c;f>1.404&&Io(t,o,f,d-.172,d+.172,1.852,1.896)}for(let f=0;f<22;f++){t.seed=1+f+(c>0?22:0);const d=1.456+.039*f+(f>=11?.052:0),l=(m,h,r)=>{const[i,u]=Q(o,Zn+c+m*.174,1.852+h);return[i,d+r,u]},p=(m,h,r,i)=>t.quad(l(1,m,h),l(-1,m,h),l(-1,r,i),l(1,r,i));p(0,0,0,.007),p(0,.007,.003,.0115),p(.003,.0115,.048,.034),p(.048,.024,0,0)}}const s=Tt({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${Zn};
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
}`}),a=new $t(t.build(),s);a.name="elena-grille-shutter",a.castShadow=a.receiveShadow=!0,e.add(a)}function u3(e,o){const{from:t,to:n}=Xe.lane,s=Qt(t,[n[0]-t[0],n[1]-t[1]]);d3(e,s),f3(e);const a=(y,M,P)=>{const[z,b]=Q(s,y,M);return new o0(z,P,b)},c=lt(2461),f=new Bt,d=[],l=[],p=new o0(0,1,0),m=(y,M,P,z)=>{const b=M.clone().sub(y).normalize(),S=new o0(-s.cx,0,-s.cz).cross(b).normalize(),E=b.clone().cross(S),D=(A,C,G)=>{const W=G*Math.PI/3;return A.clone().addScaledVector(S,C*Math.cos(W)).addScaledVector(E,C*Math.sin(W)).toArray()},I=y.clone().addScaledVector(b,-P*.55),T=M.clone().addScaledVector(b,z*.55);for(let A=0;A<6;A++)f.quad(D(I,P,A),D(I,P,A+1),D(T,z,A+1),D(T,z,A))},h=(y,M)=>{m(y,M,.007,.002);for(let P=0;P<9;P++){const z=y.clone().lerp(M,.2+.1*P),b=P*2.4+c()*.5,S=new o0(Math.cos(b),c()-.53,Math.sin(b)).normalize(),E=new qs().setFromUnitVectors(p,S);E.multiply(new qs().setFromAxisAngle(p,c()*Math.PI));const D=.061+.047*c();d.push(new Ne().compose(z,E,new o0(D,D,D))),l.push(new yt(.066,.147,.031).multiplyScalar(.58+c()*.83))}},r=(y,M,P)=>{const z=new u1(y),b=6*(y.length-1),S=z.getPoints(b),E=new o0(-s.cx,0,-s.cz),D=S.map((I,T)=>{const A=z.getTangent(T/b),C=E.clone().cross(A).normalize(),G=A.clone().cross(C),W=ee.lerp(M,P,T/b)*(1+.06*Math.cos(1.2*T));return Array.from({length:10},(q,_)=>{const j=_*Math.PI/5+.016*T,F=W*(1+.09*Math.cos(3*j+.13*T));return I.clone().addScaledVector(C,F*Math.cos(j)).addScaledVector(G,F*Math.sin(j)).toArray()})});for(let I=1;I<D.length;I++){const T=D[I-1],A=D[I];for(let C=0;C<10;C++)f.quad(T[C],T[(C+1)%10],A[(C+1)%10],A[C])}return S},i=a(28.33,1.875,1.015),u=r([a(28.28,1.83,0),a(28.29,1.87,.48),a(28.31,1.89,.82),i,a(28.43,1.84,1.19),a(28.47,1.79,1.36),a(28.46,1.81,1.58),a(28.41,1.84,1.74),a(28.34,1.87,1.88)],.064,.026),w=[r([i,a(28.27,1.89,1.14),a(28.2,1.87,1.23),a(28.03,1.85,1.26),a(27.79,1.82,1.39)],.044,.019),r([u[24],a(28.49,1.77,1.24),a(28.53,1.73,1.37)],.022,.006),r([u[48],a(28.23,1.86,1.93),a(28.06,1.85,2.04),a(27.94,1.82,2.18),a(27.81,1.81,2.42)],.029,.012),r([u[43],a(28.43,1.78,1.96),a(28.39,1.76,2.11),a(28.32,1.79,2.32)],.019,.005),r([u[17],a(28.33,1.78,.99),a(28.24,1.77,1.15)],.015,.005)];for(const y of w)for(let M=0;M<7;M++){const P=y[Math.round((y.length-1)*(.13+.14*M))],z=new o0((c()-.5)*.27,c()*.22-.075,(c()-.5)*.27);h(P,P.clone().add(z).addScaledVector(new o0(s.cx,0,s.cz),-.105))}for(let y=0;y<13;y++){const M=18.65+.1*y,P=Math.max(1.04,1.32-.341*(M-18.55)),z=a(M,P,.15),b=a(M,P,.35+c()*.09);m(z,b,.016,.011);for(let S=0;S<11;S++){const E=S*2.4+c()*.3,D=a(M+.105*Math.cos(E),P+.15*Math.sin(E),.43+c()*.21);h(z.clone().lerp(b,.35+.065*S),D)}}const x=new jo;x.setAttribute("position",new ye([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),x.setAttribute("uv",new ye([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),x.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),x.computeVertexNormals();const g=new sc(x,o.leaves,d.length);d.forEach((y,M)=>{g.setMatrixAt(M,y),g.setColorAt(M,l[M])});const v=new $t(f.build(),o.bark);v.name="elena-grille-cane",g.name="elena-grille-leaves";for(const y of[v,g])y.castShadow=y.receiveShadow=!0,e.add(y)}const p3=new Set(W1.map(e=>e.id)),m3=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),mt=(e,o,t)=>[e,o,t],Xt=(e,o,t)=>new o0(e,o,t);function Xo(e){const o=[];for(const t of e){const n=o[o.length-1];(!n||Math.hypot(t[0]-n[0],t[1]-n[1])>.02)&&o.push([t[0],t[1]])}for(;o.length>1;){const t=o[0],n=o[o.length-1];if(Math.hypot(t[0]-n[0],t[1]-n[1])<=.02)o.pop();else break}return o}function ns(e,o){return ko(e)>0===o?e:[...e].reverse()}function v3(e){if(e.length<3||e.length>10)return!1;let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length],a=e[(t+2)%e.length],c=(s[0]-n[0])*(a[1]-s[1])-(s[1]-n[1])*(a[0]-s[0]);if(Math.abs(c)<1e-4)continue;const f=c>0?1:-1;if(o===0)o=f;else if(o!==f)return!1}return o!==0}function $o(e){let o=1/0;for(const[t,n]of e)o=Math.min(o,r0(t,n));return Number.isFinite(o)?o:-1}function I0(e,o,t,n,s,a,c,f,d,l=f){if(a<=1e-4||c<=1e-4||d<=f)return;const p=-s,m=n,h=a*.5,r=c*.5,i=(M,P)=>[o+n*M+p*P,t+s*M+m*P],u=i(-h,-r),w=i(h,-r),x=i(h,r),g=i(-h,r),v=f-l,y=(M,P)=>e.quad(mt(M[0],f,M[1]),mt(P[0],f,P[1]),mt(P[0],d,P[1]),mt(M[0],d,M[1]),0,v);y(w,u),y(x,w),y(g,x),y(u,g),e.quad(mt(u[0],d,u[1]),mt(g[0],d,g[1]),mt(x[0],d,x[1]),mt(w[0],d,w[1])),e.quad(mt(w[0],f,w[1]),mt(x[0],f,x[1]),mt(g[0],f,g[1]),mt(u[0],f,u[1]))}function ae(e,o,t,n,s,a,c=s,f=a,d=Math.min(s,c),l=e,p=e){const m=t[0]-o[0],h=t[1]-o[1],r=Math.hypot(m,h);if(r<.01||a<=s||f<=c)return;const i=m/r,w=-(h/r)*n*.5,x=i*n*.5,g=[o[0]-w,o[1]-x],v=[o[0]+w,o[1]+x],y=[t[0]-w,t[1]-x],M=[t[0]+w,t[1]+x],P=s-d,z=c-d;l.quadUV(mt(y[0],c,y[1]),mt(g[0],s,g[1]),mt(g[0],a,g[1]),mt(y[0],f,y[1]),[0,z],[r,P],[r,a-d],[0,f-d]),p.quadUV(mt(v[0],s,v[1]),mt(M[0],c,M[1]),mt(M[0],f,M[1]),mt(v[0],a,v[1]),[0,P],[r,z],[r,f-d],[0,a-d]),e.quadUV(mt(g[0],s,g[1]),mt(v[0],s,v[1]),mt(v[0],a,v[1]),mt(g[0],a,g[1]),[0,P],[n,P],[n,a-d],[0,a-d]),e.quadUV(mt(M[0],c,M[1]),mt(y[0],c,y[1]),mt(y[0],f,y[1]),mt(M[0],f,M[1]),[0,z],[n,z],[n,f-d],[0,f-d]),e.quad(mt(g[0],a,g[1]),mt(v[0],a,v[1]),mt(M[0],f,M[1]),mt(y[0],f,y[1])),e.quad(mt(y[0],c,y[1]),mt(M[0],c,M[1]),mt(v[0],s,v[1]),mt(g[0],s,g[1]))}function Te(e,o,t,n,s,a=s,c=.08){const f=t[0]-o[0],d=t[1]-o[1],l=Math.hypot(f,d);if(l<.01)return;const p=f/l,m=d/l,h=-m,r=p,i=.02,u=[o[0]-p*i,o[1]-m*i],w=[t[0]+p*i,t[1]+m*i],x=n*.5,g=n*.34,v=c*.42;_n(e,[[mt(u[0]-h*x,s,u[1]-r*x),mt(u[0]-h*x,s+v,u[1]-r*x),mt(u[0]+h*x,s+v,u[1]+r*x),mt(u[0]+h*x,s,u[1]+r*x)],[mt(w[0]-h*x,a,w[1]-r*x),mt(w[0]-h*x,a+v,w[1]-r*x),mt(w[0]+h*x,a+v,w[1]+r*x),mt(w[0]+h*x,a,w[1]+r*x)]]),_n(e,[[mt(u[0]-h*x,s+v,u[1]-r*x),mt(u[0]-h*g,s+c,u[1]-r*g),mt(u[0]+h*g,s+c,u[1]+r*g),mt(u[0]+h*x,s+v,u[1]+r*x)],[mt(w[0]-h*x,a+v,w[1]-r*x),mt(w[0]-h*g,a+c,w[1]-r*g),mt(w[0]+h*g,a+c,w[1]+r*g),mt(w[0]+h*x,a+v,w[1]+r*x)]])}function Ao(e,o,t,n,s,a=[],c=n){const f=Xo(t),d=ko(f);if(f.length<3||Math.abs(d)<.1||s<=n)return;const l=d>0?f:[...f].reverse(),p=a.map(Xo).filter(r=>r.length>=3&&Math.abs(ko(r))>.05).map(r=>ko(r)<0?r:[...r].reverse());o.horizontal(l,s,!0,void 0,p),e.horizontal(l,n,!1,void 0,p);const m=n-c,h=(r,i)=>{const w=ko(r)>0===i?r:[...r].reverse();for(let x=0;x<w.length;x++){const g=w[x],v=w[(x+1)%w.length];Math.hypot(v[0]-g[0],v[1]-g[1])<1e-4||e.quad(mt(v[0],n,v[1]),mt(g[0],n,g[1]),mt(g[0],s,g[1]),mt(v[0],s,v[1]),0,m)}};h(l,!0);for(const r of p)h(r,!1)}function g3(e,o,t,n,s=[]){const a=Xo(t);if(a.length<3||Math.abs(ko(a))<.25)return;const c=ns(a,!0),f=s.map(Xo).filter(d=>d.length>=3&&Math.abs(ko(d))>.1).map(d=>ns(d,!1));for(let d=0;d<c.length;d++){const l=c[d],p=c[(d+1)%c.length],m=p[0]-l[0],h=p[1]-l[1],r=Math.hypot(m,h);if(r<.1)continue;const i=h/r,u=-m/r,w=(l[0]+p[0])*.5+i*.06,x=(l[1]+p[1])*.5+u*.06;I0(o,w,x,m/r,h/r,r+.16,.24,n-.06,n+.14)}if(f.length===0&&v3(c)){const[d,l]=on(c),p=n+.12,m=n+.72,h=c.map(([i,u])=>[l0(i,d,.34),l0(u,l,.34)]),r=c.map(([i,u])=>{const w=i-d,x=u-l,g=Math.hypot(w,x)||1;return[i+w/g*.14,u+x/g*.14]});for(let i=0;i<c.length;i++){const u=(i+1)%c.length;e.quad(mt(r[u][0],p,r[u][1]),mt(r[i][0],p,r[i][1]),mt(h[i][0],m,h[i][1]),mt(h[u][0],m,h[u][1]))}e.horizontal(h,m,!0)}else Ao(e,e,c,n+.02,n+.24,f)}function Vc(e,o,t,n,s,a,c,f,d,l,p,m=!0){const h=o(e.base.glass),r=o(e.base.timberDark),i=o(e.plaster);I0(h,t+c*.02,n+f*.02,s,a,l,.04,d+.04,d+p-.04),I0(r,t+c*.032,n+f*.032,s,a,l+.06,.05,d,d+.05),I0(r,t+c*.032,n+f*.032,s,a,l+.06,.05,d+p-.05,d+p);for(const u of[-.5,0,.5])I0(r,t+s*(u*l)+c*.035,n+a*(u*l)+f*.035,s,a,.045,.05,d+.04,d+p-.04);if(I0(i,t+c*.055,n+f*.055,s,a,l+.14,.11,d-.05,d+.01),m){const u=l*.44;for(const w of[-1,1]){const x=w*(l*.5+u*.5+.03);I0(r,t+s*x+c*.04,n+a*x+f*.04,s,a,u,.04,d+.02,d+p-.02)}}}function So(e,o,t,n,s,a,c,f,d,l,p,m,h=.035){I0(t(e),n+f*(h*.5),s+d*(h*.5),a,c,p+.05,h,l-m*.5-.025,l+m*.5+.025),I0(t(o),n+f*(h+.012),s+d*(h+.012),a,c,p,.024,l-m*.5,l+m*.5)}function w3(e,o,t,n,s,a,c,f,d,l,p){const m=o(e.plaster),h=o(e.base.glass),r=o(e.base.timberDark),i=o(e.base.ironGreen),u=l*.5,w=d+p-u,x=10;for(let v=0;v<x;v++){const y=-u+l*v/x,M=-u+l*(v+1)/x,P=(y+M)*.5,z=Math.sqrt(Math.max(0,u*u-P*P)),b=M-y+.004;I0(h,t+s*P+c*.02,n+a*P+f*.02,s,a,b,.04,d+.03,w+z);const S=u+.07,E=Math.sqrt(Math.max(0,S*S-P*P));I0(m,t+s*P+c*.04,n+a*P+f*.04,s,a,b+.01,.06,w+z,w+E)}I0(m,t+c*.06,n+f*.06,s,a,l+.2,.12,d-.07,d+.02);for(const v of[-1,1])I0(r,t+s*(v*(u+.02))+c*.03,n+a*(v*(u+.02))+f*.03,s,a,.05,.05,d,w);const g=.065;for(const v of[-.72,-.36,0,.36,.72]){const y=v*u,M=w+Math.sqrt(Math.max(0,u*u-y*y))-.02;S0(i,Xt(t+s*y+c*g,d+.01,n+a*y+f*g),Xt(t+s*y+c*g,M,n+a*y+f*g),.012,.012,6)}for(const v of[d+.35,w])S0(i,Xt(t-s*u+c*g,v,n-a*u+f*g),Xt(t+s*u+c*g,v,n+a*u+f*g),.012,.012,6)}function dn(e,o,t,n,s,a,c,f,d,l,p,m=.22){const h=o(e.plaster),r=o(e.base.glass),i=o(e.base.ironBlack),u=o(e.base.timberDark),w=l*.5,x=Math.min(w,p*m),g=d+p-x,v=10;for(let y=0;y<v;y++){const M=-w+l*y/v,P=-w+l*(y+1)/v,z=(M+P)*.5,b=P-M+.004,S=z/w,E=g+x*Math.sqrt(Math.max(0,1-S*S));I0(i,t+s*z+c*.018,n+a*z+f*.018,s,a,b,.036,d+.02,E),I0(r,t+s*z+c*.032,n+a*z+f*.032,s,a,b,.022,d+.05,E-.03);const D=w+.08,I=z/D,T=g+(x+.08)*Math.sqrt(Math.max(0,1-I*I));I0(h,t+s*z+c*.048,n+a*z+f*.048,s,a,b+.012,.08,E,T)}for(const y of[-1,1])I0(h,t+s*(y*(w+.045))+c*.042,n+a*(y*(w+.045))+f*.042,s,a,.09,.075,d,g+.02),I0(u,t+s*(y*(w-.02))+c*.038,n+a*(y*(w-.02))+f*.038,s,a,.036,.035,d+.03,g);I0(u,t+c*.04,n+f*.04,s,a,.036,.035,d+.03,d+p-.04),I0(h,t+c*.06,n+f*.06,s,a,l+.2,.12,d-.055,d+.015),I0(i,t+c*.04,n+f*.04,s,a,l+.14,.04,d-.075,d-.055)}function x3(e,o){const t=o(e.plaster),n=o(e.base.ironBlack),s=o(e.base.steel),[a,c]=lo.wall.points,f=zo(lo.wall.top),d=.26,l=Math.max(1,Math.round(gr/12));for(let i=0;i<l;i++){const u=i/l,w=(i+1)/l,x=[l0(a[0],c[0],u),l0(a[1],c[1],u)],g=[l0(a[0],c[0],w),l0(a[1],c[1],w)],v=r0(x[0],x[1]),y=r0(g[0],g[1]),M=Math.min(v,y);ae(t,x,g,d,v-.3,f,y-.3,f,M),ae(n,x,g,d+.025,f-.028,f+.004),Te(t,x,g,d+.08,f,f,.09)}const p=hs.ax,m=hs.az,h=-hs.cx,r=-hs.cz;for(const i of[-2.5,-3.25,-4,-4.75,-5.5]){const[u,w]=He(i,d*.5),g=r0(u,w)+.16,v=.24;I0(t,u+h*.01,w+r*.01,p,m,v+.07,.03,g-.035,g+v+.035),I0(n,u+h*.022,w+r*.022,p,m,v,.024,g,g+v);for(const y of[.33,.67])I0(s,u+h*.034,w+r*.034,p,m,v-.02,.014,g+v*y-.01,g+v*y+.01)}}function b3(e,o){const t=o(e.plaster),n=o(e.base.terracotta),s=lo.gatehouse.ring,[a,c]=on(s),f=r0(a,c),d=$o(s),l=f+lo.gatehouse.height;Ao(t,t,s,d-.3,l,[],f);const p=ns(Xo(s),!0);for(let m=0;m<p.length;m++){const h=p[m],r=p[(m+1)%p.length],i=r[0]-h[0],u=r[1]-h[1],w=Math.hypot(i,u),x=u/w,g=-i/w;I0(n,(h[0]+r[0])*.5+x*.05,(h[1]+r[1])*.5+g*.05,i/w,u/w,w+.16,.16,l-.14,l-.03),Te(t,h,r,.3,l,l,.1)}for(const m of bo.windows){const h=s[m.face[0]],r=s[m.face[1]],i=r[0]-h[0],u=r[1]-h[1],w=Math.hypot(i,u),x=i/w,g=u/w;let v=u/w,y=-i/w;const M=l0(h[0],r[0],m.along),P=l0(h[1],r[1],m.along);(M-a)*v+(P-c)*y<0&&(v=-v,y=-y),w3(e,o,M,P,x,g,v,y,f+m.sill,m.width,m.height)}{const m=bo.plaque,h=s[m.face[0]],r=s[m.face[1]],i=r[0]-h[0],u=r[1]-h[1],w=Math.hypot(i,u),x=i/w,g=u/w;let v=u/w,y=-i/w;const M=l0(h[0],r[0],m.along),P=l0(h[1],r[1],m.along);(M-a)*v+(P-c)*y<0&&(v=-v,y=-y),So(e.base.ceramicWhite,e.base.ceramicBlue,o,M,P,x,g,v,y,f+m.y,m.width,m.height)}for(const m of bo.wings){const h=m.from,r=m.to,i=r0(h[0],h[1]),u=r0(r[0],r[1]);ae(t,h,r,m.thickness,i-.3,i+m.heights[0],u-.3,u+m.heights[1],Math.min(i,u)),Te(t,h,r,m.thickness+.06,i+m.heights[0],u+m.heights[1],.07)}{const[m,h]=bo.plinth.at,[r,i]=bo.plinth.face,u=Math.hypot(r,i)||1,w=r/u,x=i/u,g=-x,v=w,y=r0(m,h),M=bo.plinth.width,P=bo.plinth.height,z=bo.plinth.depth;I0(t,m,h,g,v,M,z,y-.3,y+P,y),I0(t,m,h,g,v,M+.08,z+.08,y+P,y+P+.06,y),So(e.base.ironBlack,e.base.ceramicWhite,o,m+w*(z*.5),h+x*(z*.5),g,v,w,x,y+P-.22,1.1,.22,.025)}{const m=bo.pillar,[h,r]=[-111.8,-64.1],[i,u]=m.face,w=Math.hypot(i,u)||1,x=i/w,g=u/w,v=-g,y=x,M=r0(h,r)+.22,P=.38,z=1.55;I0(t,h,r,v,y,P,P,M-.5,M+z,M),I0(t,h,r,v,y,P+.07,P+.07,M+z,M+z+.055,M);const b=h+x*(P*.5),S=r+g*(P*.5);So(e.base.ironBlack,e.base.ceramicWhite,o,b,S,v,y,x,g,M+z*.68,P*.72,.22,.018),So(e.base.ceramicWhite,e.disabledBlue,o,b,S,v,y,x,g,M+z*.48,P*.66,.13,.018)}{const m=o(e.base.ironBlack),h=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let I=0;I+1<h.length;I++){const T=h[I],A=h[I+1],C=r0(T[0],T[1]),G=r0(A[0],A[1]),W=C+2.05,q=G+2.05;ae(t,T,A,.26,C-.35,W,G-.35,q,Math.min(C,G)),ae(m,T,A,.28,W-.025,W+.004,q-.025,q+.004),Te(t,T,A,.32,W,q,.07)}const r=bo.juanGrisMouth,[i,u]=r.plaque.face,w=-u,x=i,[g,v]=r.plaque.at,y=r0(g,v);So(e.base.ironBlack,e.base.ceramicWhite,o,g+i*.13,v+u*.13,w,x,i,u,y+r.plaque.y,r.plaque.width,r.plaque.height,.025);const[M,P]=r.planter.at,z=r0(M,P);I0(t,M,P,w,x,r.planter.width,r.planter.depth,z-.25,z+r.planter.height,z),I0(o(e.base.soil),M,P,w,x,r.planter.width-.14,r.planter.depth-.14,z+r.planter.height-.04,z+r.planter.height+.02);const[b,S]=r.cctv.at,E=r0(b,S),D=o(e.base.steel);S0(D,Xt(b,E-.2,S),Xt(b,E+r.cctv.poleHeight+.6,S),.025,.022,8),I0(o(e.base.painted),b+i*.1,S+u*.1,w,x,.14,.16,E+r.cctv.poleHeight+.48,E+r.cctv.poleHeight+.6)}{const m=o(e.base.ironBlack),h=o(e.base.glass),r=[-108.34,-73.47],i=.918,u=-.397,w=-.397,x=-.918,g=-w,v=-x,y=(O,K)=>[r[0]+i*O+w*K,r[1]+u*O+x*K],M=y(4,4.4),P=y(30.5,4.4),z=r0(M[0],M[1]),b=r0(P[0],P[1]);ae(t,M,P,.26,z-.4,z+1.25,b-.4,b+1.25,Math.min(z,b)),ae(m,M,P,.28,z+1.22,z+1.255,b+1.22,b+1.255),Te(t,M,P,.32,z+1.25,b+1.25,.06);const S=y(17.5,11.05),E=r0(S[0],S[1]),D=24,I=8.5,T=7.4;I0(t,S[0],S[1],i,u,D,I,E-.5,E+T,E);const A=y(17.5-D*.5,6.8),C=y(17.5+D*.5,6.8),G=y(17.5-D*.5,15.3),W=y(17.5+D*.5,15.3),q=E+T+.42;for(const[O,K]of[[A,C],[C,W],[W,G],[G,A]])ae(t,O,K,.3,E+T-.05,q),ae(m,O,K,.32,q-.03,q+.004),Te(t,O,K,.38,q,q,.07);const _=y(25.2,11.4),j=T+1.35;I0(t,_[0],_[1],i,u,7.2,7.6,E+T-.2,E+j,E),I0(m,_[0],_[1],i,u,7.32,7.72,E+j-.04,E+j),I0(t,_[0],_[1],i,u,7.46,7.86,E+j,E+j+.08,E);const F=y(22.6,6.8),B=r0(F[0],F[1]);I0(m,F[0]+g*.03,F[1]+v*.03,i,u,2.35,.08,B-.05,B+2.55),I0(t,F[0]+g*.08,F[1]+v*.08,i,u,2.65,.14,B+2.55,B+2.75),I0(m,F[0]+g*.03,F[1]+v*.03,i,u,1.85,.08,B+3.45,B+5.75),I0(h,F[0]+g*.05,F[1]+v*.05,i,u,1.68,.04,B+3.5,B+5.68),I0(t,F[0]+g*.34,F[1]+v*.34,i,u,2.25,.68,B+3.28,B+3.45);const U=[F[0]-i*1.05+g*.62,F[1]-u*1.05+v*.62],t0=[F[0]+i*1.05+g*.62,F[1]+u*1.05+v*.62];S0(m,Xt(U[0],B+4.42,U[1]),Xt(t0[0],B+4.42,t0[1]),.022,.022,6);for(let O=0;O<=6;O++){const K=O/6,c0=l0(U[0],t0[0],K),y0=l0(U[1],t0[1],K);S0(m,Xt(c0,B+3.45,y0),Xt(c0,B+4.42,y0),.012,.012,5)}for(const O of[10.5,16.5]){const K=y(O,6.8);dn(e,o,K[0],K[1],i,u,g,v,E+4.15,1.25,1.35,.16)}}}function y3(e,o){const t=o(e.plaster),n=o(e.binDado),s=o(e.concrete),a=o(e.base.timberGreen),c=o(e.base.ironGreen),f=o(e.base.ironBlack),d=o(e.base.steel),l=o(e.base.lifeRing),p=o(e.base.glass),m=o(e.base.painted),h=Le.binYard,r=h.front[0],i=h.front[1],u=h.northEnd[1],w=h.southEnd[1],x=h.roadFace[0],g=h.roadFace[1],v=r0((r[0]+i[0])*.5,(r[1]+i[1])*.5),y=v+2.65,M=h.thickness;Ao(s,s,[r,i,u,x,g],v-.3,v+.02,[],v);{const[b,S]=He(-11,-1.6),[E,D]=He(-3,-1.6);ae(f,[b,S],[E,D],.12,v-.02,v+.03)}const z=(b,S,E)=>{const D=Math.hypot(S[0]-b[0],S[1]-b[1])||1;return[b[0]+(S[0]-b[0])*E/D,b[1]+(S[1]-b[1])*E/D]};{const b=Math.hypot(i[0]-r[0],i[1]-r[1]),S=(i[0]-r[0])/b,E=(i[1]-r[1])/b,D=E,I=-S,T=h.doorway.at-h.doorway.width*.5,A=h.doorway.at+h.doorway.width*.5,C=v+h.doorway.height,G=z(r,i,T),W=z(r,i,A);ae(t,r,G,M,v-.3,y,v-.3,y,v,t,n),ae(t,W,i,M,v-.3,y,v-.3,y,v,t,n),ae(t,G,W,M,C,y,C,y,v,t,n),Te(t,r,i,M+.06,y,y,.07);const q=z(r,i,h.doorway.at);I0(f,q[0],q[1],S,E,h.doorway.width,.08,v-.05,C);for(const j of[-1,1]){const F=j*(h.doorway.width*.25);I0(a,q[0]+S*F+D*.03,q[1]+E*F+I*.03,S,E,h.doorway.width*.48,.05,v+.02,C-.02),I0(d,q[0]+S*(j*.08)+D*.065,q[1]+E*(j*.08)+I*.065,S,E,.025,.035,v+.95,v+1.15)}const _=(j,F)=>{const[B,U]=z(r,i,j);return[B+D*(M*.5),U+I*(M*.5),v+F]};{const[j,F,B]=_(5.5,1.93);So(e.base.ironBlack,e.base.ceramicWhite,o,j,F,S,E,D,I,B,.71,.95)}{const[j,F,B]=_(7.6,1.69);So(e.disabledBlue,e.base.ceramicWhite,o,j,F,S,E,D,I,B,.48,.48)}{const[j,F,B]=_(8.9,1.28);I0(l,j+D*.09,F+I*.09,S,E,.37,.18,B-.38,B+.38),I0(p,j+D*.185,F+I*.185,S,E,.16,.02,B+.04,B+.24);const[U,t0,O]=_(8.95,2.06);So(e.base.ceramicWhite,e.base.lifeRing,o,U,t0,S,E,D,I,O,.24,.32)}{const[j,F,B]=_(3.24,1.97);I0(m,j+D*.06,F+I*.06,S,E,.3,.12,B-.23,B+.23),I0(l,j+D*.115,F+I*.115,S,E,.2,.02,B-.15,B+.15)}{const[j,F]=z(r,i,9.1);I0(t,j+D*(M*.5+.25),F+I*(M*.5+.25),S,E,1,.5,v-.25,v+.45,v),I0(o(e.base.soil),j+D*(M*.5+.25),F+I*(M*.5+.25),S,E,.86,.36,v+.41,v+.46)}}{const b=Math.min(r0(i[0],i[1]),r0(u[0],u[1]));ae(t,i,u,M,b-.3,y,b-.3,y,v,t,n),Te(t,i,u,M+.06,y,y,.07)}{const b=r0(r[0],r[1]),S=r0(w[0],w[1]);ae(t,r,w,M,b-.3,y,S-.3,y,v,n,t),Te(t,r,w,M+.06,y,y,.07)}{const b=x[0]-u[0],S=x[1]-u[1],E=Math.hypot(b,S),D=b/E,I=S/E,T=-I,A=D,C=[u[0]+T*.16,u[1]+A*.16],G=[x[0]+T*.16,x[1]+A*.16];ae(n,C,G,.06,v-.05,Math.min(y,zo(lo.wall.top)),v-.05,Math.min(y,zo(lo.wall.top)),v,n,n);const[W,q]=He(-.75,-.2);So(e.base.ironBlack,e.base.ceramicWhite,o,W,q,D,I,T,A,v+1.45,.7,.68)}{const b=Math.hypot(g[0]-x[0],g[1]-x[1]),S=(g[0]-x[0])/b,E=(g[1]-x[1])/b,D=E,I=-S,T=Math.min(r0(x[0],x[1]),r0(g[0],g[1])),A=h.streetDoor,C=Math.max(.02,A.at-A.width*.5),G=Math.min(b-.02,A.at+A.width*.5),W=z(x,g,C),q=z(x,g,G),_=T+A.height;C>.05&&ae(t,x,W,M,T-.3,y,T-.3,y,v,t,n),b-G>.05&&ae(t,q,g,M,T-.3,y,T-.3,y,v,t,n),ae(t,W,q,M,_,y,_,y,v,t,n),Te(t,x,g,M+.06,y,y,.07);const j=z(x,g,A.at);I0(f,j[0],j[1],S,E,A.width,.08,T-.05,_),I0(a,j[0]+D*(M*.5+.04),j[1]+I*(M*.5+.04),S,E,A.width+.1,.06,T+.02,_+.02);for(let t0=-3;t0<=3;t0++){const O=t0*(A.width/7);I0(c,j[0]+S*O+D*(M*.5+.075),j[1]+E*O+I*(M*.5+.075),S,E,.03,.018,T+.04,_)}const F=[x[0]-S*1.65+D*(M*.5+.09),x[1]-E*1.65+I*(M*.5+.09)],B=[g[0]-S*.35+D*(M*.5+.09),g[1]-E*.35+I*(M*.5+.09)];ae(f,F,B,.14,_+.02,_+.14);for(const t0 of[-.52,.52])I0(d,j[0]+S*t0+D*(M*.5+.08),j[1]+E*t0+I*(M*.5+.08),S,E,.09,.08,_-.04,_+.09);const U=z(x,g,1.9);I0(m,U[0]+D*(M*.5+.04),U[1]+I*(M*.5+.04),S,E,.14,.08,T+1.15,T+1.38),I0(f,U[0]+D*(M*.5+.07),U[1]+I*(M*.5+.07),S,E,.16,.14,T+2.38,T+2.52)}{const b=r,S=[-41.6,30.35],E=r0(b[0],b[1]),D=r0(S[0],S[1]),I=2.05,T=1.55;ae(t,b,S,.24,E-.3,E+I,D-.3,D+T,Math.min(E,D)),Te(t,b,S,.3,E+I,D+T,.07);const A=S[0]-b[0],C=S[1]-b[1],G=Math.hypot(A,C),W=A/G,q=C/G,_=-q,j=W,F=o(e.base.pot),B=o(e.base.soil),U=o(e.leaf);U.seed=.65;for(let t0=0;t0<5;t0++){const O=.14+t0*.18,K=l0(b[0],S[0],O)+_*.2,c0=l0(b[1],S[1],O)+j*.2,d0=r0(K,c0)+1.05+t0%2*.26;I0(F,K,c0,W,q,.2,.16,d0-.16,d0-.04),I0(F,K,c0,W,q,.26,.2,d0-.04,d0+.06),I0(B,K,c0,W,q,.21,.15,d0+.04,d0+.08),I0(U,K+_*.02,c0+j*.02,W,q,.24,.18,d0+.07,d0+.24)}}}function M3(e,o){const t=o(e.plaster),n=o(e.base.roof),s=o(e.maroonMetal),a=o(e.base.ironBlack),c=o(e.base.ironGreen),f=o(e.greyBin),d=o(e.base.steel),l=o(e.base.timberDark),p=o(e.base.timberBench),m=o(e.base.painted),h=Le.recess.points,r=zo(Le.recess.top);for(let i=0;i+1<h.length;i++){const u=h[i],w=h[i+1],x=r0(u[0],u[1]),g=r0(w[0],w[1]);ae(t,u,w,Le.recess.thickness,x-.3,r,g-.3,r,Math.min(x,g)),Te(t,u,w,Le.recess.thickness+.06,r,r,.07)}{const i=h[0],u=h[1],w=u[0]-i[0],x=u[1]-i[1],g=Math.hypot(w,x),v=w/g,y=x/g,M=y,P=-v,z=[i[0]+v*.65+M*.34,i[1]+y*.65+P*.34],b=[u[0]-v*.75+M*.34,u[1]-y*.75+P*.34],S=r0(z[0],z[1])+.12,E=r0(b[0],b[1])+.12,D=.44;ae(t,z,b,.42,S-.3,S+D,E-.3,E+D,Math.min(S,E)),Te(t,z,b,.5,S+D,E+D,.07);for(const I of[.16,.22]){const T=i[0]+v*.155+M*I,A=i[1]+y*.155+P*I;S0(m,Xt(T,S-.1,A),Xt(T,r-.04,A),.02,.02,8)}}{const i=Le.buildings[0],u=i.ring,w=zo(i.top),x=$o(u),[g,v]=on(u),y=r0(g,v)+.12;Ao(t,t,u,x-.3,w,[],y);const M=ns(Xo(u),!0),P=M.map(([O,K])=>{const c0=O-g,y0=K-v,d0=Math.hypot(c0,y0)||1;return[O+c0/d0*.18,K+y0/d0*.18]}),z=M.map(([O,K])=>[l0(O,g,.32),l0(K,v,.32)]);Ao(n,n,P,w-.06,w+.05);for(let O=0;O<P.length;O++){const K=(O+1)%P.length;n.quad(mt(P[K][0],w+.05,P[K][1]),mt(P[O][0],w+.05,P[O][1]),mt(z[O][0],w+.24,z[O][1]),mt(z[K][0],w+.24,z[K][1]))}n.horizontal(z,w+.24,!0);const b=u[3],S=u[2],E=S[0]-b[0],D=S[1]-b[1],I=Math.hypot(E,D),T=E/I,A=D/I,C=A,G=-T,W=Math.min(r0(b[0],b[1]),r0(S[0],S[1]))+.12,q=(O,K,c0,y0)=>{const d0=b[0]+T*O,Z0=b[1]+A*O,$0=Math.min(W+c0,w-.16);I0(a,d0+C*.02,Z0+G*.02,T,A,K+.08,.05,W,$0+.04,W),I0(s,d0+C*.036,Z0+G*.036,T,A,K,.04,W+.02,$0,W),y0&&I0(a,d0+C*.058,Z0+G*.058,T,A,.03,.02,W+.02,$0),So(e.base.ironBlack,e.yellowBin,o,d0+T*(K*.26)+C*.055,Z0+A*(K*.26)+G*.055,T,A,C,G,(W+$0)*.56,.18,.22,.018)};q(1.42,1.78,2.04,!0),q(3.38,.94,1.88,!1);const _=u[0],j=u[1],F=1.15,B=8,U=[.06,.35,.65,.94],t0=[];for(const O of U){const K=[l0(b[0],S[0],O),l0(b[1],S[1],O)],c0=[l0(_[0],j[0],O),l0(_[1],j[1],O)],y0=[];for(let d0=0;d0<=B;d0++){const Z0=d0/B,$0=w+.1+Math.sin(Z0*Math.PI)*F;y0.push(Xt(l0(K[0],c0[0],Z0),$0,l0(K[1],c0[1],Z0)))}t0.push(y0);for(let d0=0;d0<B;d0++)S0(c,y0[d0],y0[d0+1],.018,.018,6)}for(let O=1;O<B;O++)for(let K=0;K+1<t0.length;K++)S0(c,t0[K][O],t0[K+1][O],.01,.01,5)}{const[i,u]=Le.serviceGate.points,w=Math.min(r0(i[0],i[1]),r0(u[0],u[1]))+.12,x=w+Le.serviceGate.height,g=u[0]-i[0],v=u[1]-i[1],y=Math.hypot(g,v),M=g/y,P=v/y,z=P,b=-M,S=(i[0]+u[0])*.5,E=(i[1]+u[1])*.5;I0(f,S,E,M,P,y,.08,w-.2,x),I0(a,S+z*.045,E+b*.045,M,P,.035,.025,w,x),I0(d,S+z*.045,E+b*.045,M,P,y+.06,.03,x-.05,x+.02)}{const i=Le.buildings[1],u=i.ring,w=zo(i.top),x=$o(u),[g,v]=on(u),y=r0(g,v)+.12;Ao(t,t,u,x-.3,w,[],y);const M=ns(Xo(u),!0);for(let W=0;W<M.length;W++)Te(t,M[W],M[(W+1)%M.length],.24,w,w,.06);const P=u[3],z=u[2],b=z[0]-P[0],S=z[1]-P[1],E=Math.hypot(b,S),D=b/E,I=S/E,T=I,A=-D,C=(P[0]+z[0])*.5,G=(P[1]+z[1])*.5;I0(a,C+T*.02,G+A*.02,D,I,.86,.04,y+.4,w-.25),I0(f,C+T*.036,G+A*.036,D,I,.78,.03,y+.44,w-.29)}{const[i,u]=Le.slattedGate.points,w=r0(i[0],i[1]),x=r0(u[0],u[1]),g=Le.slattedGate.height,v=u[0]-i[0],y=u[1]-i[1],M=Math.hypot(v,y),P=v/M,z=y/M,b=z,S=-P;ae(l,i,u,.08,w-.3,w+g,x-.3,x+g);const E=4;for(let I=0;I<=E;I++){const T=I/E,A=l0(i[0],u[0],T),C=l0(i[1],u[1],T),G=l0(w,x,T);I0(a,A,C,P,z,.09,.14,G-.3,G+g+.04)}const D=15;for(let I=0;I<D;I++){const T=.12+I/D*(g-.2),A=[i[0]+b*.055,i[1]+S*.055],C=[u[0]+b*.055,u[1]+S*.055];ae(p,A,C,.03,w+T,w+T+.09,x+T,x+T+.09)}}}function z3(e,o){const t=o(e.plaster),n=o(e.base.roof),s=o(e.base.terracotta),a=o(e.sandstone),c=o(e.concrete),f=o(e.base.ironBlack),d=o(e.base.steel),l=o(e.base.glass),p=o(e.base.timberDark),m=Qa.buildings,h=g=>m.find(v=>v.id===g),r=Le.hotelWing.ring,i=zo(Le.hotelWing.top),u=$o(r);Ao(t,n,r,u-.35,i,[],u);{const g=r[2],v=r[1],y=v[0]-g[0],M=v[1]-g[1],P=Math.hypot(y,M),z=y/P,b=M/P,S=-b,E=z;I0(s,(g[0]+v[0])*.5+S*.08,(g[1]+v[1])*.5+E*.08,z,b,P+.2,.24,i-.14,i+.08),I0(f,(g[0]+v[0])*.5+S*.05,(g[1]+v[1])*.5+E*.05,z,b,P+.12,.08,i-.18,i-.14);{const I=[g[0]+z*6+S*.14,g[1]+b*6+E*.14],T=[g[0]+z*27+S*.14,g[1]+b*27+E*.14],A=r0(I[0],I[1]),C=r0(T[0],T[1]);ae(a,I,T,.26,A-.3,A+.72,C-.3,C+.72,Math.min(A,C)),Te(c,I,T,.32,A+.72,C+.72,.05)}const D=ha.features.find(I=>I.id==="picasso-stone-plinth");if(D){const[I,T]=D.points,A=r0(I[0],I[1]),C=r0(T[0],T[1]);ae(a,I,T,.24,A-.3,A+D.height,C-.3,C+D.height,Math.min(A,C)),Te(c,I,T,.3,A+D.height,C+D.height,.05)}{const I=ha.ramp.ring,T=$o(I),A=T+ha.ramp.rise,C=I[0],G=I[1],W=I[3],q=4;for(let F=0;F<q;F++){const B=F/q,U=(F+1)/q,t0=l0(T+.16,A,U),O=[l0(C[0],G[0],B),l0(C[1],G[1],B)],K=[l0(C[0],G[0],U),l0(C[1],G[1],U)],c0=[l0(W[0],I[2][0],U),l0(W[1],I[2][1],U)],y0=[l0(W[0],I[2][0],B),l0(W[1],I[2][1],B)];Ze(c,[mt(O[0],t0,O[1]),mt(y0[0],t0,y0[1]),mt(c0[0],t0,c0[1]),mt(K[0],t0,K[1])],0,T-.25)}const _=Xt(C[0],T+.96,C[1]),j=Xt(G[0],A+.96,G[1]);S0(f,_,j,.02,.02,8),S0(f,Xt(C[0],T+.52,C[1]),Xt(G[0],A+.52,G[1]),.014,.014,6);for(let F=0;F<=3;F++){const B=F/3,U=l0(C[0],G[0],B),t0=l0(C[1],G[1],B),O=l0(T,A,B);S0(f,Xt(U,O-.1,t0),Xt(U,O+.96,t0),.018,.018,6)}}for(const I of[9.5,13.5,17.5,21.5,25.5]){const T=g[0]+z*I,A=g[1]+b*I,C=i-1.18,G=1.24,W=1.18;I0(f,T+S*.025,A+E*.025,z,b,G,.05,C-W*.5,C+W*.5);for(let q=0;q<=4;q++){const _=l0(-G*.5,G*.5,q/4);I0(t,T+z*_+S*.055,A+b*_+E*.055,z,b,.075,.07,C-W*.5-.04,C+W*.5+.04);const j=l0(-W*.5,W*.5,q/4);I0(t,T+S*.055,A+E*.055,z,b,G+.08,.07,C+j-.038,C+j+.038)}}}const w=h("6465301UF1366N_part2");if(w){const g=w.ring,v=$o(g),y=zo(3.15);Ao(t,t,g,v-.35,y,[],v);const M=ns(Xo(g),!0),[P,z]=on(M),b=M.map(([D,I])=>{const T=D-P,A=I-z,C=Math.hypot(T,A)||1;return[D+T/C*.34,I+A/C*.34]});Ao(t,c,b,y-.18,y+.06);const S=g[7],E=g[0];S0(d,Xt(S[0],y+.95,S[1]),Xt(E[0],y+.95,E[1]),.02,.02,6);for(let D=0;D<=5;D++){const I=D/5,T=l0(S[0],E[0],I),A=l0(S[1],E[1],I);S0(d,Xt(T,y,A),Xt(T,y+.95,A),.016,.016,6)}}const x=h("6465301UF1366N_part4");if(x){const g=x.ring,v=$o(g),y=zo(12.8);Ao(t,c,g,v-.4,y,[],v);const M=ns(Xo(g),!0);for(let _=0;_<M.length;_++){const j=M[_],F=M[(_+1)%M.length];ae(t,j,F,.32,y-.05,y+.55),ae(f,j,F,.35,y+.51,y+.555),Te(s,j,F,.4,y+.55,y+.55,.08)}const P=[-20.86,10.89],z=[11.55,48.76],b=z[0]-P[0],S=z[1]-P[1],E=Math.hypot(b,S),D=b/E,I=S/E,T=-I,A=D,C=[zo(4.1),zo(6.95),zo(9.8)],G=1.45,W=11,q=(E-2)/W;for(const _ of C){const j=(P[0]+z[0])*.5+T*(G*.5),F=(P[1]+z[1])*.5+A*(G*.5);I0(t,j,F,D,I,E-.4,G,_-.22,_),I0(f,(P[0]+z[0])*.5+T*(G-.06),(P[1]+z[1])*.5+A*(G-.06),D,I,E-.45,.09,_-.255,_-.22);const B=_+.08,U=_+1.02,t0=P[0]+D*.35+T*(G-.06),O=P[1]+I*.35+A*(G-.06),K=z[0]-D*.35+T*(G-.06),c0=z[1]-I*.35+A*(G-.06);S0(f,Xt(t0,U,O),Xt(K,U,c0),.024,.024,6),S0(f,Xt(t0,B,O),Xt(K,B,c0),.018,.018,6);const y0=Math.floor((E-.7)/.36);for(let d0=0;d0<=y0;d0++){const Z0=d0/y0,$0=l0(t0,K,Z0),It=l0(O,c0,Z0),zt=d0%11===0?.022:.011;S0(f,Xt($0,_,It),Xt($0,U,It),zt,zt,4)}for(let d0=0;d0<=W;d0++){const Z0=1+d0*q,$0=P[0]+D*Z0+T*(G*.48),It=P[1]+I*Z0+A*(G*.48);if(I0(t,$0,It,D,I,.18,G*.92,_,_+2.65),d0<W){const zt=1+(d0+.5)*q,L0=P[0]+D*zt,h0=P[1]+I*zt,j0=q*.68;I0(f,L0+T*.025,h0+A*.025,D,I,j0+.06,.05,_+.01,_+2.26),I0(l,L0+T*.052,h0+A*.052,D,I,j0-.02,.035,_+.04,_+2.21),I0(t,L0+T*.09,h0+A*.09,D,I,j0+.24,.14,_+2.26,_+2.38);for(const H0 of[-1,1])I0(t,L0+D*(H0*(j0*.5+.065))+T*.085,h0+I*(H0*(j0*.5+.065))+A*.085,D,I,.11,.13,_,_+2.28);I0(p,L0+T*.072,h0+A*.072,D,I,j0+.06,.055,_+2.2,_+2.26),I0(p,L0+T*.072,h0+A*.072,D,I,j0+.06,.055,_,_+.05);for(const H0 of[-.5,0,.5])I0(p,L0+D*(H0*j0)+T*.074,h0+I*(H0*j0)+A*.074,D,I,.058,.055,_+.04,_+2.22)}}}I0(t,(P[0]+z[0])*.5+T*(G*.52),(P[1]+z[1])*.5+A*(G*.52),D,I,E-.2,G+.1,y-.24,y),I0(f,(P[0]+z[0])*.5+T*(G+.01),(P[1]+z[1])*.5+A*(G+.01),D,I,E-.24,.09,y-.275,y-.24)}}function S3(e,o){const t=o(e.plaster),n=o(e.base.terracotta),s=o(e.base.ironBlack),a=o(e.base.steel),c=o(e.base.painted),f=o(e.base.timberDark),d=o(e.base.awning);{const[l,p]=Ds.tower.centre,m=Ds.tower.turn*Math.PI/180,h=Math.cos(m),r=Math.sin(m),i=zo(Ds.tower.top),u=r0(l,p),w=u-.35,x=2.7*.5,g=2.15*.5,v=(A,C,G)=>[l+A*h-C*r,G,p+A*r+C*h],y=[[-1,-1],[1,-1],[1,1],[-1,1]],M=y.map(([A,C])=>v(A*x,C*x,w)),P=y.map(([A,C])=>v(A*g,C*g,i));for(let A=0;A<4;A++){const C=(A+1)%4;t.quadUV(M[C],M[A],P[A],P[C],[0,w-u],[2.7,w-u],[2.42,i-u],[.28,i-u])}t.quad(P[0],P[3],P[2],P[1]),t.quad(M[0],M[1],M[2],M[3]),I0(s,l,p,h,r,2.22,2.22,i-.195,i-.16),I0(t,l,p,h,r,2.3,2.3,i-.16,i+.06);const z=i-1.56,b=i-.34,S=((z+b)*.5-w)/(i-w),E=l0(x,g,S),D=[{nx:r,nz:-h,tx:h,tz:r},{nx:h,nz:r,tx:-r,tz:h},{nx:-r,nz:h,tx:-h,tz:-r},{nx:-h,nz:-r,tx:r,tz:-h}];for(const A of D)for(const C of[-.36,0,.36]){const G=l+A.nx*(E+.012)+A.tx*C,W=p+A.nz*(E+.012)+A.tz*C;I0(s,G+A.nx*.008,W+A.nz*.008,A.tx,A.tz,.13,.036,z,b);for(const q of[-1,1])I0(t,G+A.tx*(q*.088)+A.nx*.032,W+A.tz*(q*.088)+A.nz*.032,A.tx,A.tz,.048,.075,z-.04,b+.04);I0(t,G+A.nx*.034,W+A.nz*.034,A.tx,A.tz,.224,.078,b,b+.05),I0(t,G+A.nx*.034,W+A.nz*.034,A.tx,A.tz,.224,.078,z-.05,z)}const I=i+2.85;I0(a,l,p,h,r,.24,.24,i+.04,i+.12),S0(a,Xt(l,i+.06,p),Xt(l,I,p),.032,.018,8);const T=(A,C,G,W,q)=>{const _=-G,j=C;S0(a,Xt(l-C*W*.4,A,p-G*W*.4),Xt(l+C*W*.6,A,p+G*W*.6),.014,.012,6);for(let F=0;F<q;F++){const B=F/(q-1),U=l+C*l0(-W*.38,W*.56,B),t0=p+G*l0(-W*.38,W*.56,B),O=l0(.44,.19,B);S0(a,Xt(U-_*O,A,t0-j*O),Xt(U+_*O,A,t0+j*O),.009,.009,5)}};T(i+1.88,h,r,1.35,6),T(i+2.58,-r,h,1.05,5)}{const l=Qn.ninetyMiles,p=l.ring,m=zo(l.top),h=$o(p);Ao(t,t,p,h-.35,m,[],h);const r=ns(Xo(p),!0);for(let A=0;A<r.length;A++){const C=r[A],G=r[(A+1)%r.length];Te(t,C,G,.28,m,m,.08)}const i=p[0],u=p[1],w=u[0]-i[0],x=u[1]-i[1],g=Math.hypot(w,x),v=w/g,y=x/g,[M,P]=on(p);let z=x/g,b=-w/g;((i[0]+u[0])*.5-M)*z+((i[1]+u[1])*.5-P)*b<0&&(z=-z,b=-b);const S=Qn.sign,E=i[0]+v*S.along,D=i[1]+y*S.along;So(e.base.painted,e.base.ironBlack,o,E,D,v,y,z,b,m-S.below-S.height*.5,S.width,S.height,.04);const I=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],T=[2.45,2.2,2];for(let A=0;A+1<I.length;A++){const C=I[A],G=I[A+1],W=r0(C[0],C[1]),q=r0(G[0],G[1]),_=T[A];ae(t,C,G,.26,W-.3,W+_,q-.3,q+_,Math.min(W,q)),Te(t,C,G,.32,W+_,q+_,.07);const j=G[0]-C[0],F=G[1]-C[1],B=Math.hypot(j,F),U=j/B,t0=F/B,O=t0,K=-U,c0=(C[0]+G[0])*.5,y0=(C[1]+G[1])*.5,d0=(W+q)*.5;if(A===0){I0(s,c0+O*.13,y0+K*.13,U,t0,1.35,.05,d0,d0+2.05),I0(c,c0+O*.15,y0+K*.15,U,t0,1.25,.04,d0+.02,d0+2);const Z0=[c0-U*1.4+O*.14,y0-t0*1.4+K*.14],$0=[c0+U*1.4+O*.14,y0+t0*1.4+K*.14],It=[$0[0]+O*.95,$0[1]+K*.95],zt=[Z0[0]+O*.95,Z0[1]+K*.95];Ze(d,[mt(Z0[0],d0+2.35,Z0[1]),mt($0[0],d0+2.35,$0[1]),mt(It[0],d0+2,It[1]),mt(zt[0],d0+2,zt[1])],.06)}else A===1&&(I0(s,c0+O*.13,y0+K*.13,U,t0,1.05,.05,d0,d0+1.9),I0(f,c0+O*.15,y0+K*.15,U,t0,.96,.04,d0+.02,d0+1.86))}}{const l=Qn.gardenWall,p=l.points;for(let m=0;m+1<p.length;m++){const h=p[m],r=p[m+1],i=r0(h[0],h[1]),u=r0(r[0],r[1]);ae(t,h,r,l.thickness,i-.3,i+l.height,u-.3,u+l.height,Math.min(i,u)),Te(t,h,r,l.thickness+.06,i+l.height,u+l.height,.07)}for(const m of[p[0],p[p.length-1]]){const h=r0(m[0],m[1]);I0(t,m[0],m[1],1,0,.34,.34,h-.3,h+l.height+.12,h),I0(n,m[0],m[1],1,0,.4,.4,h+l.height+.12,h+l.height+.18)}}}function k3(e,o){const t=o(e.plaster),n=o(e.base.terracotta),s=o(e.concrete),a=o(e.sandstone),c=o(e.base.ironGreen),f=o(e.base.ironBlack),d=o(e.base.painted);{const l=Ds.eastTerrace,p=l.ring,m=[p[2],p[1],p[0]];for(let G=0;G+1<m.length;G++){const W=m[G],q=m[G+1],_=Math.hypot(q[0]-W[0],q[1]-W[1]),j=Math.max(1,Math.round(_/5));for(let F=0;F<j;F++){const B=[l0(W[0],q[0],F/j),l0(W[1],q[1],F/j)],U=[l0(W[0],q[0],(F+1)/j),l0(W[1],q[1],(F+1)/j)],t0=r0(B[0],B[1]),O=r0(U[0],U[1]);ae(t,B,U,l.wallThickness,t0-.3,t0+l.wallHeight,O-.3,O+l.wallHeight,Math.min(t0,O)),Te(n,B,U,l.wallThickness+.08,t0+l.wallHeight,O+l.wallHeight,.07)}}const h=$o(p);Ao(s,s,p,h-.3,h+.14);const r=Qa.buildings.find(G=>G.id==="6465801UF1366N_part3"),i=p[3],u=p[4],x=(r0(i[0],i[1])+r0(u[0],u[1]))*.5+3.6;if(r){const G=$o(r.ring);Ao(t,t,r.ring,G-.35,x,[],G)}const g=u[0]-i[0],v=u[1]-i[1],y=Math.hypot(g,v),M=g/y,P=v/y,z=-P,b=M,S=1.8,E=.2,D=[i[0]-M*.2,i[1]-P*.2],I=[u[0]+M*.2,u[1]+P*.2],T=[I[0]+z*S,I[1]+b*S],A=[D[0]+z*S,D[1]+b*S];Ze(t,[mt(D[0],x,D[1]),mt(A[0],x,A[1]),mt(T[0],x,T[1]),mt(I[0],x,I[1])],E);const C=x-E;for(let G=.9;G<=y-.5;G+=2.6){const W=[i[0]+M*G-z*.08,i[1]+P*G-b*.08],q=[i[0]+M*G+z*(S-.14),i[1]+P*G+b*(S-.14)];ae(t,W,q,.22,C-.34,C+.02,C-.22,C+.02)}}{const l=mc.points,p=1.95,m=mc.thickness;for(let h=0;h+1<l.length;h++){const r=l[h],i=l[h+1],u=i[0]-r[0],w=i[1]-r[1],x=Math.hypot(u,w),g=u/x,v=w/x,y=v,M=-g,P=Math.max(2,Math.round(x/4.4));for(let z=0;z<P;z++){const b=[l0(r[0],i[0],z/P),l0(r[1],i[1],z/P)],S=[l0(r[0],i[0],(z+1)/P),l0(r[1],i[1],(z+1)/P)],D=r0((b[0]+S[0])*.5,(b[1]+S[1])*.5)+p,I=Math.min(r0(b[0],b[1]),r0(S[0],S[1]));ae(t,b,S,m,I-.3,D,I-.3,D,I),Te(t,b,S,m+.06,D,D,.07);const T=r0(b[0],b[1]);I0(t,b[0]+y*.1,b[1]+M*.1,g,v,.38,m+.22,T-.3,D+.08,T),I0(t,b[0]+y*.1,b[1]+M*.1,g,v,.44,m+.28,D+.08,D+.14)}if(h===l.length-2){const z=r0(i[0],i[1]);I0(t,i[0]+y*.08,i[1]+M*.08,g,v,.4,m+.2,z-.3,z+p+.1,z)}if(h===1){const z=[l0(r[0],i[0],.42),l0(r[1],i[1],.42)],b=r0(z[0],z[1])+.12,S=1.48,E=1.76;I0(f,z[0]+y*(m*.5+.01),z[1]+M*(m*.5+.01),g,v,S+.08,.04,b-.04,b+E+.04);for(const D of[-1,1]){I0(d,z[0]+g*(D*S*.25)+y*(m*.5+.025),z[1]+v*(D*S*.25)+M*(m*.5+.025),g,v,S*.47,.04,b,b+E);for(const I of[.35,1.4])I0(f,z[0]+g*(D*S*.4)+y*(m*.5+.05),z[1]+v*(D*S*.4)+M*(m*.5+.05),g,v,.22,.016,b+I,b+I+.035)}}}}{const l=[[25.6,97.35],[24.5,96.17],[18.5,99.6],[11.5,102]],p=.9,m=1.42;for(let h=0;h+1<l.length;h++){const r=l[h],i=l[h+1],u=r0(r[0],r[1]),w=r0(i[0],i[1]),x=Math.min(u,w);ae(a,r,i,.32,u-.35,u+p,w-.35,w+p,x),Te(s,r,i,.38,u+p,w+p,.06);const g=Math.hypot(i[0]-r[0],i[1]-r[1]),v=u+p+.06+m,y=w+p+.06+m,M=u+p+.14,P=w+p+.14;S0(c,Xt(r[0],v,r[1]),Xt(i[0],y,i[1]),.022,.022,6),S0(c,Xt(r[0],M,r[1]),Xt(i[0],P,i[1]),.018,.018,6);const z=Math.max(1,Math.round(g/2.2));for(let S=0;S<=z;S++){const E=S/z,D=l0(r[0],i[0],E),I=l0(r[1],i[1],E),T=l0(u+p+.04,w+p+.04,E),A=l0(v+.04,y+.04,E);I0(c,D,I,1,0,.055,.055,T,A)}const b=Math.max(2,Math.floor(g/.15));for(let S=1;S<b;S++){const E=S/b,D=l0(r[0],i[0],E),I=l0(r[1],i[1],E),T=l0(M,P,E),A=l0(v,y,E);S0(c,Xt(D,T,I),Xt(D,A,I),.01,.01,4)}}}}function P3(e,o){const t=o(e.plaster),n=o(e.base.roof),s=o(e.base.terracotta),a=o(e.concrete),c=o(e.base.glass),f=o(e.base.timberDark),d=o(e.base.timber),l=o(e.azulejo),p=o(e.base.ironBlack),m=o(e.base.steel),h=Qa.buildings;for(const r of h){if(!r.floors||r.floors<=0||!r.ring||r.ring.length<3||p3.has(r.id)||m3.has(r.id))continue;const i=Xo(r.ring);if(i.length<3||Math.abs(ko(i))<1)continue;const[u,w,x,g]=cc(i),[v,y]=on(i),M=v>=-118&&x>=-118,P=v>=-136&&y<=-25;if(!M&&!P||u>44||g<-85||w>106)continue;const z=$o(i),b=r0(v,y),S=r.floors>=5,E=r.id==="6364501UF1366S_part5",D=r.id==="6365201UF1366N_part2",I=r.id==="6265501UF1366N_part4",T=r.id==="6265501UF1366N_part5",A=S?$e(r.floors,5,11)*3.05:I?3.45:r.floors===1?3.25:6.15,C=b+A,G=E||I||T;if(Ao(t,S?a:G?t:n,i,z-.45,C,r.holes??[],z),S){const W=ns(i,!0);for(let q=0;q<W.length;q++){const _=W[q],j=W[(q+1)%W.length];ae(t,_,j,.34,C-.05,C+.7),ae(p,_,j,.36,C+.66,C+.705),Te(t,_,j,.4,C+.7,C+.7,.07);const F=j[0]-_[0],B=j[1]-_[1],U=Math.hypot(F,B);if(U<4)continue;const t0=F/U,O=B/U,K=B/U,c0=-F/U,y0=Math.min(r.floors,10);for(let d0=1;d0<y0;d0++){const Z0=b+d0*3.05;I0(t,(_[0]+j[0])*.5+K*.25,(_[1]+j[1])*.5+c0*.25,t0,O,U-.8,.5,Z0-.14,Z0+.08),I0(p,(_[0]+j[0])*.5+K*.44,(_[1]+j[1])*.5+c0*.44,t0,O,U-.85,.08,Z0-.175,Z0-.14);for(let $0=2;$0<U-1.8;$0+=3.8)I0(p,_[0]+t0*$0+K*.02,_[1]+O*$0+c0*.02,t0,O,2.2,.04,Z0+.12,Z0+2.18),I0(c,_[0]+t0*$0+K*.04,_[1]+O*$0+c0*.04,t0,O,2.06,.03,Z0+.16,Z0+2.14)}}}else{const W=ns(i,!0);if(G)for(let q=0;q<W.length;q++){const _=W[q],j=W[(q+1)%W.length];ae(t,_,j,.28,C-.05,C+.34),ae(p,_,j,.3,C+.31,C+.345),Te(t,_,j,.34,C+.34,C+.34,.07)}else g3(n,s,i,C,r.holes??[]);for(let q=0;q<W.length;q++){if(E&&(q===4||q===8||q===19)||D&&(q===0||q===6)||I||T)continue;const _=W[q],j=W[(q+1)%W.length],F=j[0]-_[0],B=j[1]-_[1],U=Math.hypot(F,B);if(U<3.6)continue;const t0=(_[0]+j[0])*.5,O=(_[1]+j[1])*.5;if(t0<-122||t0>34||O<-75||O>92)continue;const K=F/U,c0=B/U,y0=B/U,d0=-F/U,Z0=r0(t0,O),$0=Math.min(3,Math.max(1,Math.floor((U-1.2)/3.4)));for(let It=0;It<$0;It++){const zt=(It+.5)/$0,L0=l0(_[0],j[0],zt),h0=l0(_[1],j[1],zt),j0=r0(L0,h0);Vc(e,o,L0,h0,K,c0,y0,d0,j0+1.05,1.05,1.2,!0),r.floors>=2&&Vc(e,o,L0,h0,K,c0,y0,d0,j0+3.95,1.05,1.2,!0)}U>5&&q===0&&So(e.base.timberDark,e.base.ceramicWhite,o,_[0]+K*.75,_[1]+c0*.75,K,c0,y0,d0,Z0+1.55,.24,.18,.025)}if(I){const q=W[0],_=W[1],j=_[0]-q[0],F=_[1]-q[1],B=Math.hypot(j,F)||1,U=j/B,t0=F/B,O=F/B,K=-j/B;{const c0=l0(q[0],_[0],.84),y0=l0(q[1],_[1],.84),d0=r0(c0,y0),Z0=1.02,$0=2.08;I0(p,c0+O*.02,y0+K*.02,U,t0,Z0+.08,.04,d0-.05,d0+$0+.04),I0(d,c0+O*.036,y0+K*.036,U,t0,Z0,.04,d0,d0+$0);for(const It of[-.46,0,.46])I0(f,c0+U*(It*Z0)+O*.056,y0+t0*(It*Z0)+K*.056,U,t0,.045,.018,d0+.02,d0+$0-.02);I0(m,c0-U*.36+O*.068,y0-t0*.36+K*.068,U,t0,.03,.035,d0+.98,d0+1.12),So(e.base.ironBlack,e.base.ceramicWhite,o,c0-U*.72,y0-t0*.72,U,t0,O,K,d0+1.56,.22,.16,.02),I0(p,c0-U*.72+O*.08,y0-t0*.72+K*.08,U,t0,.14,.14,d0+1.78,d0+2.04)}{const c0=l0(q[0],_[0],.48),y0=l0(q[1],_[1],.48);dn(e,o,c0,y0,U,t0,O,K,r0(c0,y0)+1.02,1.56,1.16,.16);const d0=l0(q[0],_[0],.16),Z0=l0(q[1],_[1],.16);dn(e,o,d0,Z0,U,t0,O,K,r0(d0,Z0)+1.04,.9,1.08,.24)}{const c0=l0(q[0],_[0],.52)-O*1.4,y0=l0(q[1],_[1],.52)-K*1.4,d0=2.45;I0(t,c0,y0,U,t0,3.6,3.2,C-.1,C+d0,b),I0(p,c0,y0,U,t0,3.66,3.26,C+d0-.035,C+d0),I0(t,c0,y0,U,t0,3.74,3.34,C+d0,C+d0+.07,b),dn(e,o,c0+O*1.6,y0+K*1.6,U,t0,O,K,C+.72,.78,1.02,.32)}if(W.length>=8){const c0=W[7],y0=W[0],d0=y0[0]-c0[0],Z0=y0[1]-c0[1],$0=Math.hypot(d0,Z0)||1,It=d0/$0,zt=Z0/$0,L0=Z0/$0,h0=-d0/$0,j0=(c0[0]+y0[0])*.5,H0=(c0[1]+y0[1])*.5;dn(e,o,j0,H0,It,zt,L0,h0,r0(j0,H0)+1.05,1.15,1.12,.22)}}if(T)for(let q=0;q<W.length;q++){const _=W[q],j=W[(q+1)%W.length],F=j[0]-_[0],B=j[1]-_[1],U=Math.hypot(F,B);if(U<3)continue;const t0=F/U,O=B/U,K=B/U,c0=-F/U;if(K<.25&&c0>-.25)continue;const y0=(_[0]+j[0])*.5,d0=(_[1]+j[1])*.5,Z0=r0(y0,d0);dn(e,o,y0,d0,t0,O,K,c0,Z0+3.85,1.05,1.18,.24)}if(D){const q=zn.southGableWall,[_,j]=q.wallStart,[F,B]=q.wallEnd,U=F-_,t0=B-j,O=Math.hypot(U,t0)||1,K=U/O,c0=t0/O,y0=t0/O,d0=-U/O,Z0=o(e.base.ironBlack),$0=o(e.base.painted),It=o(e.base.steel),zt=q.window,L0=l0(_,F,zt.t),h0=l0(j,B,zt.t),j0=r0(L0,h0),H0=zt.width*.5,bt=j0+zt.sillHeight,ct=j0+zt.springHeight,Gt=zt.archTopHeight-zt.springHeight,Nt=10;for(let b0=0;b0<Nt;b0++){const N=-H0+zt.width*b0/Nt,X=-H0+zt.width*(b0+1)/Nt,s0=(N+X)*.5,u0=X-N+.004,z0=s0/H0,v0=ct+Gt*Math.sqrt(Math.max(0,1-z0*z0));I0(c,L0+K*s0+y0*.015,h0+c0*s0+d0*.015,K,c0,u0,.03,bt+.01,v0);const P0=H0+.07,D0=s0/P0,G0=ct+(Gt+.08)*Math.sqrt(Math.max(0,1-D0*D0));I0(t,L0+K*s0+y0*.025,h0+c0*s0+d0*.025,K,c0,u0+.012,.05,v0,G0)}I0(t,L0+y0*.045,h0+d0*.045,K,c0,zt.width+.14,.09,bt-.05,bt+.01);const et=zt.grilleDepth,T0=ct+.04;for(let b0=0;b0<zt.verticalBars;b0++){const N=l0(-H0,H0,b0/(zt.verticalBars-1)),X=L0+K*N+y0*et,s0=h0+c0*N+d0*et;S0(Z0,Xt(X,bt+.01,s0),Xt(X,T0,s0),.01,.01,6)}for(let b0=0;b0<zt.horizontalBars;b0++){const N=l0(bt+.06,T0-.06,b0/(zt.horizontalBars-1));S0(Z0,Xt(L0-K*(H0+.015)+y0*et,N,h0-c0*(H0+.015)+d0*et),Xt(L0+K*(H0+.015)+y0*et,N,h0+c0*(H0+.015)+d0*et),.011,.011,6)}for(const b0 of[-1,1])for(const N of[bt+.12,T0-.1]){const X=L0+K*(b0*H0),s0=h0+c0*(b0*H0);S0(Z0,Xt(X,N,s0),Xt(X+y0*et,N,s0+d0*et),.009,.009,5)}{const b0=l0(_,F,.91),N=l0(j,B,.91),X=r0(b0,N),s0=X+.44,u0=X+1.04;I0($0,b0+y0*.011,N+d0*.011,K,c0,.44,.022,s0-.01,u0+.01),I0(Z0,b0+y0*.014,N+d0*.014,K,c0,.38,.024,s0+.025,u0-.025),I0($0,b0+y0*.018,N+d0*.018,K,c0,.35,.028,s0+.038,u0-.038),I0(It,b0-K*.12+y0*.033,N-c0*.12+d0*.033,K,c0,.03,.01,(s0+u0)*.5-.028,(s0+u0)*.5+.028)}{const b0=q.downpipe,N=l0(_,F,b0.t)+y0*b0.offsetFromWall,X=l0(j,B,b0.t)+d0*b0.offsetFromWall,s0=r0(N,X);S0($0,Xt(N,s0+b0.bottomHeight,X),Xt(N,s0+b0.topHeight,X),b0.radius,b0.radius,10),S0($0,Xt(N,s0+b0.topHeight-.1,X),Xt(N,s0+b0.topHeight+.02,X),b0.radius*1.15,b0.radius*1.55,10);for(const u0 of[.14,.52,.88]){const z0=s0+l0(b0.bottomHeight,b0.topHeight,u0);S0($0,Xt(N,z0-.015,X),Xt(N,z0+.015,X),b0.radius*1.18,b0.radius*1.18,10)}}}}}{const r=[-62.95,53.61],i=[-49.77,45.71],u=i[0]-r[0],w=i[1]-r[1],x=Math.hypot(u,w),g=u/x,v=w/x,y=v,M=-g,P=l0(r[0],i[0],.74),z=l0(r[1],i[1],.74),b=r0(P,z),S=2.6,E=.65,D=b+2.05,I=1;for(const A of[-1,1]){const C=P+g*(A*(I+.24))+y*(E*.5),G=z+v*(A*(I+.24))+M*(E*.5);I0(t,C,G,g,v,.48,E,b-.3,b+3.15,b)}const T=10;for(let A=0;A<T;A++){const C=l0(-I,I,A/T),G=l0(-I,I,(A+1)/T),W=(C+G)*.5,q=D+Math.sqrt(Math.max(0,I*I-W*W));I0(t,P+g*W+y*(E*.5),z+v*W+M*(E*.5),g,v,G-C+.02,E,q,b+3.15,b)}{const A=[P-g*(S*.58)-y*.05,z-v*(S*.58)-M*.05],C=[P+g*(S*.58)-y*.05,z+v*(S*.58)-M*.05],G=[C[0]+y*(E+.28),C[1]+M*(E+.28)],W=[A[0]+y*(E+.28),A[1]+M*(E+.28)];Ze(n,[mt(A[0],b+3.38,A[1]),mt(C[0],b+3.38,C[1]),mt(G[0],b+3.06,G[1]),mt(W[0],b+3.06,W[1])],.1)}I0(c,P+y*.06,z+M*.06,g,v,1.72,.05,b+.04,b+2.38),I0(f,P+y*.09,z+M*.09,g,v,.07,.06,b+.04,b+2.38),I0(f,P+y*.09,z+M*.09,g,v,1.8,.06,b+2.36,b+2.44);for(const A of[-1,1])I0(f,P+g*(A*.88)+y*.09,z+v*(A*.88)+M*.09,g,v,.07,.06,b+.04,b+2.38);So(e.base.timberDark,e.base.ceramicWhite,o,P+y*E,z+M*E,g,v,y,M,b+2.95,1.95,.32,.035)}{const r=Ls.frame.origin,i=Ls.frame.toward,u=Qt(r,[i[0]-r[0],i[1]-r[1]]),w=(S,E)=>Q(u,S,-E),x=u.ax,g=u.az,v=.62,y=1.05,M=Ls.wall.thickness,P=Ls.wall.pierWidth,z=(S,E)=>{const[D,I]=w(S,E),T=r0(D,I);I0(t,D,I,x,g,P,P,T-.28,T+y,T),I0(t,D,I,x,g,P+.06,P+.06,T+y,T+y+.05)},b=(S,E,D,I,T,A)=>{const C=w(S,E),G=w(D,I);if(Math.hypot(G[0]-C[0],G[1]-C[1])<.15)return;const W=r0(C[0],C[1]),q=r0(G[0],G[1]);ae(t,C,G,A,W-.28,W+T,q-.28,q+T,Math.min(W,q)),Te(t,C,G,A+.05,W+T,q+T,.05)};for(const S of Ls.patios){const E=S.kind==="verge",D=E?Ls.wall.vergeHeight:v,I=E?Ls.wall.vergeThickness:M,T="gate"in S&&Array.isArray(S.gate)?S.gate:null;if(T){const[A,C]=T;A-S.s0>.35&&b(S.s0,S.oFront,A-P*.4,S.oFront,D,I),S.s1-C>.35&&b(C+P*.4,S.oFront,S.s1,S.oFront,D,I),z(A,S.oFront),z(C,S.oFront);const G=w(A+P*.45,S.oFront),W=w(C-P*.45,S.oFront),q=Math.min(r0(G[0],G[1]),r0(W[0],W[1]));if(Math.hypot(W[0]-G[0],W[1]-G[1])>.3){ae(f,G,W,.045,q+.22,q+.29),ae(f,G,W,.045,q+.78,q+.85);const j=7;for(let F=0;F<j;F++){const B=(F+.5)/j,U=l0(G[0],W[0],B),t0=l0(G[1],W[1],B);I0(d,U,t0,x,g,.065,.032,q+.06,q+.96)}}}else b(S.s0,S.oFront,S.s1,S.oFront,D,I);if(E||(z(S.s0,S.oFront),z(S.s1,S.oFront)),S.northWall&&b(S.s0,S.oFront,S.s0,S.oBack,v+.25,M),S.southWall&&b(S.s1,S.oFront,S.s1,S.oBack,v+.25,M),S.bench&&T){const A=T[0]>(S.s0+S.s1)*.5?S.s0+1.35:S.s1-1.35,[C,G]=w(A,S.oFront-.55),W=r0(C,G);I0(t,C,G,x,g,1.15,.42,W-.22,W+.46,W),I0(l,C,G,x,g,1.18,.44,W+.46,W+.5)}}}}function A3(e,o){x3(e,o),b3(e,o),y3(e,o),M3(e,o),z3(e,o),S3(e,o),k3(e,o),P3(e,o)}const $r=()=>Tt({key:"e1-clay",surface:pr+`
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
}`});function Rn(e,o,t,n,s){(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2])>=0?e.quad(o,t,n,s):e.quad(o,s,n,t)}function Or(e,o,t,n,s,a,c,f,d){(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2])>=0?e.quadUV(o,t,n,s,a,c,f,d):e.quadUV(o,s,n,t,a,d,f,c)}function Qs(e,o,t,n,s,a,c,f,d,l){const p=Cn(o,t,s);p[0]*l[0]+p[1]*l[1]+p[2]*l[2]>=0?e.quadUV(o,t,n,s,a,c,f,d):e.quadUV(o,s,n,t,a,d,f,c)}function Pe(e,o,t,n){const[s,a,c,f]=o,l=(a[2]-s[2])*(f[0]-s[0])-(a[0]-s[0])*(f[2]-s[2])>=0?[s,a,c,f]:[s,f,c,a],p=Math.min(l[0][1],l[1][1],l[2][1],l[3][1]),m=n!==void 0?Math.min(n,p-.02):void 0;Ze(e,l,Math.max(.02,t),m)}function Yr(e,o,t,n,s,a,c){const f=(t[2]-o[2])*(n[0]-o[0])-(t[0]-o[0])*(n[2]-o[2]);if(Math.abs(f)<1e-8)return;const[d,l,p,m,h,r]=f>0?[o,t,n,s,a,c]:[o,n,t,s,c,a],i=Cn(d,l,p),u=e.vertex(d,i,m[0],m[1]),w=e.vertex(l,i,h[0],h[1]),x=e.vertex(p,i,r[0],r[1]);e.tri(u,w,x)}function P1(e,o,t,n){if(e.length<3)return[];const s=[],a=c=>n?c[o]>=t-1e-9:c[o]<=t+1e-9;for(let c=0;c<e.length;c++){const f=e[c],d=e[(c+e.length-1)%e.length],l=a(f),p=a(d);if(l!==p){const m=f[o]-d[o],h=Math.abs(m)>1e-12?(t-d[o])/m:0,r=o===0?1:0,i=[0,0];i[o]=t,i[r]=d[r]+h*(f[r]-d[r]),s.push(i)}l&&s.push(f)}return s}function Je(e,o,t,n,s=[],a=(c,f)=>[c,f]){const c=u=>u.length>1&&u[0][0]===u[u.length-1][0]&&u[0][1]===u[u.length-1][1]?u.slice(0,-1):[...u],f=c(o);if(f.length<3)return;const d=s.map(c).filter(u=>u.length>=3),l=[...f,...d.flat()],p=d1.triangulateShape(f.map(([u,w])=>new De(u,w)),d.map(u=>u.map(([w,x])=>new De(w,x)))),[m,h]=cc(f),r=Math.floor(m/t)*t,i=Math.floor(h/t)*t;for(const[u,w,x]of p){const g=[l[u],l[w],l[x]],v=Math.min(g[0][0],g[1][0],g[2][0]),y=Math.max(g[0][0],g[1][0],g[2][0]),M=Math.min(g[0][1],g[1][1],g[2][1]),P=Math.max(g[0][1],g[1][1],g[2][1]),z=Math.floor((v-r)/t),b=Math.floor((y-r)/t),S=Math.floor((M-i)/t),E=Math.floor((P-i)/t);for(let D=z;D<=b;D++){const I=r+D*t,T=I+t;let A=P1(g,0,I,!0);if(A=P1(A,0,T,!1),!(A.length<3))for(let C=S;C<=E;C++){const G=i+C*t,W=G+t;let q=P1(A,1,G,!0);if(q=P1(q,1,W,!1),q.length<3)continue;const _=[q[0][0],n(q[0][0],q[0][1]),q[0][1]],j=a(q[0][0],q[0][1]);for(let F=1;F+1<q.length;F++){const B=q[F],U=q[F+1],t0=[B[0],n(B[0],B[1]),B[1]],O=[U[0],n(U[0],U[1]),U[1]];Yr(e,_,t0,O,j,a(B[0],B[1]),a(U[0],U[1]))}}}}}function _e(e,o,t,n,s,a,c,f,d,l){const p=Math.max(1,Math.ceil(Math.abs(n-t)/c)),m=Math.max(1,Math.ceil(Math.abs(a-s)/f));for(let h=0;h<p;h++){const r=l0(t,n,h/p),i=l0(t,n,(h+1)/p);for(let u=0;u<m;u++){const w=l0(s,a,u/m),x=l0(s,a,(u+1)/m),[g,v]=Q(o,r,w),[y,M]=Q(o,r,x),[P,z]=Q(o,i,x),[b,S]=Q(o,i,w),E=[g,d(g,v),v],D=[y,d(y,M),M],I=[P,d(P,z),z],T=[b,d(b,S),S],A=l?l(r,w,g,v):[r,w],C=l?l(r,x,y,M):[r,x],G=l?l(i,x,P,z):[i,x],W=l?l(i,w,b,S):[i,w];Or(e,E,D,I,T,A,C,G,W)}}}function h1(e,o,t=!1){const n=[],s=t?e.length:e.length-1;let a=0;for(let c=0;c<s;c++){const f=e[c],d=e[(c+1)%e.length],l=Math.hypot(d[0]-f[0],d[1]-f[1]);if(l<1e-5)continue;const p=Math.max(1,Math.ceil(l/o));for(let m=0;m<p;m++){const h=m/p;n.push({p:[l0(f[0],d[0],h),l0(f[1],d[1],h)],s:a+l*h})}a+=l}return!t&&e.length>0&&n.push({p:e[e.length-1],s:a}),n}function fa(e,o){const t=e.length,n=[];for(let s=0;s<t;s++){const a=e[o?(s-1+t)%t:Math.max(0,s-1)],c=e[s],f=e[o?(s+1)%t:Math.min(t-1,s+1)];let d=c[0]-a[0],l=c[1]-a[1];const p=Math.hypot(d,l);p>1e-6&&(d/=p,l/=p);let m=f[0]-c[0],h=f[1]-c[1];const r=Math.hypot(m,h);r>1e-6&&(m/=r,h/=r);let i=p>1e-6&&r>1e-6?d+m:r>1e-6?m:d,u=p>1e-6&&r>1e-6?l+h:r>1e-6?h:l;const w=Math.hypot(i,u)||1;i/=w,u/=w;const x=-u,g=i;let v=1;if(p>1e-6&&r>1e-6){const y=-l,M=d,P=x*y+g*M;v=P>.35?$e(1/P,1,1.4):1.4}n.push({nx:x,nz:g,scale:v})}return n}function Uc(e,o,t,n,s,a,c,f=0,d){const l=h1(o,s,!1);if(l.length<2)return;const p=fa(l.map(r=>r.p),!1),m=[];for(let r=0;r<=a;r++)m.push(l0(-t,n,r/a));const h=l.map((r,i)=>{const u=p[i];return m.map(w=>{const x=r.p[0]+u.nx*w*u.scale,g=r.p[1]+u.nz*w*u.scale;return[x,c(x,g),g]})});for(let r=0;r+1<h.length;r++){const i=l[r].s,u=l[r+1].s;for(let w=0;w<a;w++){const x=m[w],g=m[w+1];Or(e,h[r][w],h[r][w+1],h[r+1][w+1],h[r+1][w],[i,x],[i,g],[u,g],[u,x])}if(f>0){const w=d??e,x=h[r][0],g=h[r+1][0],v=p[r],y=[-v.nx,0,-v.nz];Qs(w,[x[0],x[1]-f,x[2]],[g[0],g[1]-f,g[2]],g,x,[i,0],[u,0],[u,f],[i,f],y);const M=h[r][a],P=h[r+1][a],z=[v.nx,0,v.nz];Qs(w,[M[0],M[1]-f,M[2]],[P[0],P[1]-f,P[2]],P,M,[i,0],[u,0],[u,f],[i,f],z)}}}function Xr(e,o){const t=o.length;if(t<3)return;const n=o.map(({left:s,right:a,base:c,top:f})=>{const d=Math.max(f,c+.04);return[[s[0],c,s[1]],[s[0],d,s[1]],[a[0],d,a[1]],[a[0],c,a[1]]]});for(let s=0;s<t;s++){const a=n[s],c=n[(s+1)%t];for(let f=0;f<4;f++){const d=(f+1)%4;e.quad(a[f],a[d],c[d],c[f])}}}function Fo(e,o,t,n,s,a,c,f=.85){const d=h1(o,f,c);if(d.length<(c?3:2))return;const l=d.map(r=>r.p),p=fa(l,c),m=t*.5,h=l.map((r,i)=>{const u=p[i],w=u.nx*m*u.scale,x=u.nz*m*u.scale,g=[r[0]-w,r[1]-x],v=[r[0]+w,r[1]+x],y=a(g[0],g[1]),M=a(v[0],v[1]),P=Math.min(y,M)-s,z=Math.max(Math.max(y,M)+n,P+.04);return{left:g,right:v,base:P,top:z}});c?Xr(e,h):f1(e,h)}function Hc(e,o,t,n,s,a){for(let c=0;c<a;c++){const f=c/a*Math.PI*2,d=(c+1)/a*Math.PI*2,l=Math.cos(f),p=Math.sin(f),m=Math.cos(d),h=Math.sin(d);for(let r=0;r+1<s.length;r++){const[i,u]=s[r],[w,x]=s[r+1];if(Math.hypot(w-i,x-u)<1e-5)continue;const g=[o+i*l,t+u,n+i*p],v=[o+w*l,t+x,n+w*p],y=[o+w*m,t+x,n+w*h],M=[o+i*m,t+u,n+i*h];if(i<1e-5&&w>1e-5){const P=Cn(g,y,v),z=e.vertex(g,P,0,u),b=e.vertex(y,P,d*w,x),S=e.vertex(v,P,f*w,x);e.tri(z,b,S)}else if(w<1e-5&&i>1e-5){const P=Cn(g,v,M),z=e.vertex(g,P,f*i,u),b=e.vertex(v,P,0,x),S=e.vertex(M,P,d*i,u);e.tri(z,b,S)}else e.quadUV(g,v,y,M,[f*i,u],[f*w,x],[d*w,x],[d*i,u])}}}function $c(e,o,t,n,s,a){const c=[0,1,0],f=e.vertex([o,t,n],c,o,n),d=e.vertexCount;for(let l=0;l<a;l++){const p=l/a*Math.PI*2,m=o+Math.cos(p)*s,h=n+Math.sin(p)*s;e.vertex([m,t,h],c,m,h)}for(let l=0;l<a;l++){const p=(l+1)%a;e.tri(f,d+p,d+l)}}function Qe(e){const o=di.surfaces.find(t=>t.id===e);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+e);return o.outline}function Ta(e,o){const t=ko(e)<0,n=fa(e,!0),s=t?-1:1;return e.map((a,c)=>[a[0]+n[c].nx*o*s*n[c].scale,a[1]+n[c].nz*o*s*n[c].scale])}function Qo(e,o,t,n,s){const a=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(a.length<3)return;const c=ko(a)<0,f=h1(a,t,!0),d=f.length;for(let l=0;l<d;l++){const p=f[l].p,m=f[(l+1)%d].p,h=m[0]-p[0],r=m[1]-p[1],i=Math.hypot(h,r);if(i<1e-5)continue;const u=c?1:-1,w=[-r/i*u,0,h/i*u],x=n(p[0],p[1]),g=n(m[0],m[1]),v=f[l].s,y=l+1<d?f[l+1].s:v+i;Qs(e,[p[0],x-s,p[1]],[m[0],g-s,m[1]],[m[0],g,m[1]],[p[0],x,p[1]],[v,0],[y,0],[y,s],[v,s],w)}}function T3(e,o,t){if(je(e,o,t))return 0;let n=1/0;const s=t.length;for(let a=0;a<s;a++){const c=t[a],f=t[(a+1)%s];n=Math.min(n,ac(e,o,c[0],c[1],f[0],f[1]))}return n}function E3(e){const[o,t]=ds(e,0),n=Ws.cx,s=Ws.cz;for(let a=0;a+1<_s.length;a++){const[c,f]=_s[a],[d,l]=_s[a+1],p=d-c,m=l-f,h=n*m-s*p;if(Math.abs(h)<1e-9)continue;const r=((c-o)*m-(f-t)*p)/h,i=((c-o)*s-(f-t)*n)/h;if(i>=-1e-4&&i<=1+1e-4)return r}return 8}function I3(e,o,t){const n=$r(),s=i1.every(([a,c])=>Number.isFinite(a)&&Number.isFinite(c))?i1:ls.centreRowPalms.items.map(a=>a.at);{const a=o(n),c=o(e.base.junctionStone),f=o(e.base.ironBlack),d=o(e.concrete),l=o(e.base.lawn),p=v=>v<=134.58?-.95:v<=135.8?l0(-.95,-2.18,cs(134.58,135.8,v)):v<=140.1?-2.18:l0(-2.18,-2.02,cs(140.1,140.5,v)),m=v=>v<=134?.95:v<=135.8?l0(.95,2.02,cs(134,135.8,v)):v<=140.1?2.02:l0(2.02,1.9,cs(140.1,140.5,v)),h=v=>l0(0,.006,cs(123,124.2,v)),r=(v,y,M=0)=>{const[P,z]=be(v,y);return[P,r0(P,z)+M,z]},i=[],u=(v,y,M)=>{const P=Math.max(1,Math.ceil((y-v)/M));for(let z=0;z<P;z++)i.push(l0(v,y,z/P))};u(123,134,.5),u(134,134.58,.3),u(134.58,135.8,.3),u(135.8,140.1,.45),u(140.1,140.5,.25),i.push(140.5);for(let v=0;v+1<i.length;v++){const y=i[v],M=i[v+1],P=p(y),z=m(y),b=p(M),S=m(M),E=h(y),D=h(M),I=[P,P*.5,0,z*.5,z],T=[b,b*.5,0,S*.5,S];for(let q=0;q<4;q++)Rn(a,r(y,I[q],E),r(y,I[q+1],E),r(M,T[q+1],D),r(M,T[q],D));const A=r(y,P,E),C=r(M,b,D),G=r(y,z,E),W=r(M,S,D);a.quad([C[0],C[1]-.45,C[2]],[A[0],A[1]-.45,A[2]],A,C),a.quad([G[0],G[1]-.45,G[2]],[W[0],W[1]-.45,W[2]],W,G)}{const y=h(140.5),M=r(140.5,p(140.5),y),P=r(140.5,m(140.5),y);a.quad([P[0],P[1]-.45,P[2]],[M[0],M[1]-.45,M[2]],M,P)}const w=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-7.2,o1:-.75,segs:8}];for(const v of w)for(let y=0;y<v.segs;y++){const M=l0(v.o0,v.o1,y/v.segs),P=l0(v.o0,v.o1,(y+1)/v.segs);Pe(c,[r(v.s0,M,.011),r(v.s0,P,.011),r(v.s1,P,.011),r(v.s1,M,.011)],.04)}const x=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const v of x){const y=v.ls*.5,M=v.lo*.5;Pe(f,[r(v.s-y,v.o-M,.012),r(v.s-y,v.o+M,.012),r(v.s+y,v.o+M,.012),r(v.s+y,v.o-M,.012)],.03);const P=y-.035,z=M-.035,b=v.kind==="concrete"?d:f,S=v.kind==="concrete"?.015:.014;Pe(b,[r(v.s-P,v.o-z,S),r(v.s-P,v.o+z,S),r(v.s+P,v.o+z,S),r(v.s+P,v.o-z,S)],.025)}const g=(v,y,M,P,z,b)=>{for(let S=0;S<z;S++){const E=l0(v,y,S/z),D=l0(v,y,(S+1)/z);for(let I=0;I<b;I++){const T=l0(M,P,I/b),A=l0(M,P,(I+1)/b);Rn(l,r(E,T,.004),r(E,A,.004),r(D,A,.004),r(D,T,.004))}}};g(123,125.95,-4.85,-.95,4,4),g(125.95,134.58,-11.45,-.95,10,10)}{const a=o(n),c=o(e.base.painted),f=o(e.base.junctionStone),d=o(e.base.lawn),l=o(e.plaster);Uc(a,_s,.95,.95,1,2,(g,v)=>r0(g,v)+.003,.45,l);for(const g of Vi.flights){const v=g.foot,y=g.toward,M=Qt(v,[y[0]-v[0],y[1]-v[1]]),P=g.id==="picasso-path-cervantes-steps",z=P?-.65:0,b=P?[-.55,.45,1.45]:g.risers,[S,E]=Q(M,z,0),[D,I]=Q(M,g.end,0),T=r0(S,E),A=r0(D,I),C=Math.max(.05,A-T),G=Math.min(T,A)-.25,W=-.95,q=g.across[1],_=(O,K,c0)=>{const[y0,d0]=Q(M,O,K);return[y0,c0,d0]};if(b[0]>z+.02){const O=T+.006;Pe(a,[_(z,W,O),_(z,q,O),_(b[0],q,O),_(b[0],W,O)],.032,O-.032),Pe(c,[_(z,W,O-.032),_(z,q,O-.032),_(b[0],q,O-.032),_(b[0],W,O-.032)],.1,G)}b.forEach((O,K)=>{const c0=K+1<b.length?b[K+1]:g.end,[y0,d0]=Q(M,c0,(W+q)*.5),Z0=T+C*(K+1)/b.length+.008,$0=K+1===b.length?A+.008:Math.max(Z0,r0(y0,d0)+.008),It=$0-.032;Pe(c,[_(O,W,It),_(O,q,It),_(c0,q,It),_(c0,W,It)],.1,G);const zt=Math.min(O+.085,c0);Pe(f,[_(O,W,$0),_(O,q,$0),_(zt,q,$0),_(zt,W,$0)],.032,It),c0>zt+.005&&Pe(a,[_(zt,W,$0),_(zt,q,$0),_(c0,q,$0),_(c0,W,$0)],.032,It)});const j=q,F=.95,B=8,U=Math.max(.1,g.end-z),t0=O=>{const K=$e((O-z)/U,0,1),[c0,y0]=Q(M,O,(j+F)*.5),d0=l0(T,A,K);return K<=.001||K>=.999?d0+.006:Math.max(d0,r0(c0,y0))+.008};for(let O=0;O<B;O++){const K=l0(z,g.end,O/B),c0=l0(z,g.end,(O+1)/B),y0=t0(K),d0=t0(c0);Pe(a,[_(K,j,y0),_(K,F,y0),_(c0,F,d0),_(c0,j,d0)],.038),Pe(c,[_(K,j,y0-.038),_(K,F,y0-.038),_(c0,F,d0-.038),_(c0,j,d0-.038)],.1,G);for(const[Z0,$0]of[[-1.03,-.95],[.95,1.03]])Pe(l,[_(K,Z0,y0+.03),_(K,$0,y0+.03),_(c0,$0,d0+.03),_(c0,Z0,d0+.03)],.12,G)}}const{offset:p,thickness:m,coping:h,below:r}=Jn.wall,i=Jn.lawnBelowPath;for(const[g,v]of Jn.spans){const y=Math.max(2,Math.ceil((v-g)/1)),M=Array.from({length:y+1},(P,z)=>{const b=l0(g,v,z/y),S=E3(b),E=ds(b,S),D=ds(b,p),I=ds(b,p+m),T=ds(b,Math.max(p+m+.3,S-.95)),A=r0(E[0],E[1])-i,C=r0(D[0],D[1]),G=Math.min(C,A)-r,W=Math.max(A,C+.08)+h;return{outer:D,inner:I,edge:T,lawnY:A,footY:G,wallTopY:W}});f1(l,M.map(P=>({left:P.outer,right:P.inner,base:P.footY,top:P.wallTopY})));for(let P=0;P+1<M.length;P++){const z=M[P],b=M[P+1],S=[(z.inner[0]+z.edge[0])*.5,(z.inner[1]+z.edge[1])*.5],E=[(b.inner[0]+b.edge[0])*.5,(b.inner[1]+b.edge[1])*.5];Rn(d,[z.inner[0],z.lawnY,z.inner[1]],[S[0],z.lawnY,S[1]],[E[0],b.lawnY,E[1]],[b.inner[0],b.lawnY,b.inner[1]]),Rn(d,[S[0],z.lawnY,S[1]],[z.edge[0],z.lawnY,z.edge[1]],[b.edge[0],b.lawnY,b.edge[1]],[E[0],b.lawnY,E[1]])}for(const P of[M[0],M[M.length-1]]){const z=h1([P.inner,P.edge],1,!1).map(S=>S.p),b=fa(z,!1);f1(l,z.map((S,E)=>{const D=b[E].nx*.09,I=b[E].nz*.09,T=Math.min(r0(S[0],S[1]),P.lawnY)-r;return{left:[S[0]-D,S[1]-I],right:[S[0]+D,S[1]+I],base:T,top:Math.max(P.lawnY+h,T+.08)}}))}}const u=Qe("picasso-west-lawn-strip");Je(d,u,1.5,(g,v)=>r0(g,v)+.04),Fo(l,u,.12,.06,.45,r0,!0,1);const w=Qe("picasso-west-brick-path"),x=o(e.base.terracotta);Je(x,w,1.5,(g,v)=>r0(g,v)+.012),Qo(x,w,1.5,(g,v)=>r0(g,v)+.012,.45)}{const a=o(e.asphalt),c=o(e.asphaltStripe),f=o(e.disabledBlue),d=o(e.concrete),l=o(e.plaster),p=o(e.base.soil),m=o(e.base.lawn),h=o(e.base.terracotta);Je(a,kn,2,(D,I)=>r0(D,I)),Qo(a,kn,2,(D,I)=>r0(D,I),.45),Je(a,Pn,2,(D,I)=>r0(D,I)-.002),Qo(a,Pn,2,(D,I)=>r0(D,I)-.002,.45);const r=(D,I)=>r0(D,I)+.016,i=.11;for(const[D,I]of[[2,74],[79,97.5]]){_e(c,Ws,D,I,2.95-i*.5,2.95+i*.5,1.2,.2,r);const T=Math.round((I-D)/2.5);for(let A=0;A<=T;A++){const C=A===T?I:D+A*2.5;_e(c,Ws,C-i*.5,C+i*.5,2.95-4.8,2.95,.2,1.2,r)}}const[u,w]=lo.centreRow.points,x=Math.hypot(w[0]-u[0],w[1]-u[1]),g=Qt(u,[w[0]-u[0],w[1]-u[1]]),v=s.map(([D,I])=>vt(g,D,I)[0]),y=(D,I)=>v.some(T=>Math.abs(D-T)<I),M=Math.ceil(x/1);for(let D=0;D<M;D++){const I=l0(0,x,D/M),T=l0(0,x,(D+1)/M);y((I+T)*.5,.65)||_e(c,g,I,T,-.06,.06,1,.2,r)}const P=Math.floor(x/2.5);for(let D=0;D<=P;D++){const I=Math.min(x,D*2.5);y(I,.85)||(_e(c,g,I-i*.5,I+i*.5,-4.8,0,.2,1.2,r),_e(c,g,I-i*.5,I+i*.5,0,4.8,.2,1.2,r))}const[z,b]=lo.southRow.points,S=Qt(z,[b[0]-z[0],b[1]-z[1]]),E=[0,3.2,6.4,8.9,11.4,14];_e(c,S,0,14,2.2-i*.5,2.2+i*.5,1,.2,r);for(const D of E)_e(c,S,D-i*.5,D+i*.5,-2.5,2.2,.2,1.2,r);for(const[D,I]of[[0,3.2],[3.2,6.4]]){const T=(D+I)*.5,A=-.25,C=.68;_e(f,S,T-C,T+C,A-C,A+C,C,C,r);const G=(q,_)=>r0(q,_)+.02,W=.09;_e(c,S,T-C-W,T+C+W,A-C-W,A-C,C,.1,G),_e(c,S,T-C-W,T+C+W,A+C,A+C+W,C,.1,G),_e(c,S,T-C-W,T-C,A-C,A+C,.1,C,G),_e(c,S,T+C,T+C+W,A-C,A+C,.1,C,G),_e(c,S,T-.14,T-.06,A-.34,A+.12,.1,.25,G),_e(c,S,T-.14,T+.26,A+.04,A+.12,.25,.1,G),_e(c,S,T+.18,T+.26,A+.04,A+.32,.1,.2,G),_e(c,S,T-.3,T+.04,A+.22,A+.3,.2,.1,G),_e(c,S,T-.3,T-.22,A-.02,A+.3,.1,.2,G)}{const C=B=>-.32*Math.sin($e((B-1.5)/7,0,1)*Math.PI),G=B=>{const[U,t0]=Q(S,B,1.95),O=r0(U,t0)+.008,K=2.38+C(B),c0=Math.max(K+.92,3.28),[y0,d0]=Q(S,B,K),[Z0,$0]=Q(S,B,c0),It=Math.max(r0(y0,d0)+.28,r0(Z0,$0)+.16);return{yFoot:O,yTop:It}},W=G(2.452),q=G(3.948),_=Math.min(W.yFoot,q.yFoot)-.14,j=(B,U,t0,O)=>{const[K,c0]=Q(S,B,U);return[K,l0(O.yFoot,O.yTop,t0),c0]},F=4;for(let B=0;B<F;B++){const U=B/F,t0=(B+1)/F,O=l0(1.95,3.25,U),K=l0(1.95,3.25,t0);Pe(d,[j(2.452,O,U,W),j(2.452,K,t0,W),j(3.948,K,t0,q),j(3.948,O,U,q)],.14,_)}}{const[D,I]=Le.binYard.front,T=Qt(D,[I[0]-D[0],I[1]-D[1]]);_e(c,T,5.2,7.3,-2.35,-2.25,1,.1,r),_e(c,T,7.25,7.35,-2.75,-1.9,.1,.5,r)}{const I=xr,A=I-.24,[C,G]=H1,W=Array.from({length:36},(F,B)=>{const U=B/36*Math.PI*2,t0=Math.cos(U),O=Math.sin(U),K=[C+t0*I,G+O*I],c0=[C+t0*A,G+O*A],y0=r0(K[0],K[1]),d0=r0(c0[0],c0[1]);return{left:K,right:c0,base:Math.min(y0,d0)-.12,top:Math.max(y0,d0)+.18}});Xr(l,W);const q=3,_=(F,B)=>{const U=B/36*Math.PI*2,t0=C+Math.cos(U)*F,O=G+Math.sin(U)*F;return[t0,r0(t0,O)+.14,O]},j=[C,r0(C,G)+.14,G];for(let F=0;F<36;F++){const B=(F+1)%36,U=(A+.02)/q,t0=_(U,F),O=_(U,B);Yr(p,j,O,t0,[C,G],[O[0],O[2]],[t0[0],t0[2]]);for(let K=1;K<q;K++){const c0=(A+.02)*K/q,y0=(A+.02)*(K+1)/q;Rn(p,_(c0,F),_(y0,F),_(y0,B),_(c0,B))}}}for(const[D,I]of s){const T={ox:D,oz:I,ax:g.ax,az:g.az,cx:g.cx,cz:g.cz},A=.44,C=[Q(T,-A,-A),Q(T,A,-A),Q(T,A,A),Q(T,-A,A)];Fo(l,C,.12,.16,.1,r0,!0,.5);const G=.4,W=r0(D,I)+.13,q=(_,j)=>{const[F,B]=Q(T,_,j);return[F,W,B]};Pe(p,[q(-G,-G),q(-G,G),q(G,G),q(G,-G)],.14)}{const D=Qe("picasso-gatehouse-island"),I=Qe("picasso-gatehouse-lawn");Je(h,D,1.5,(A,C)=>r0(A,C)+.15),Fo(l,D,.18,.165,.12,r0,!0,.8),Je(m,I,1.2,(A,C)=>r0(A,C)+.195),Fo(l,I,.14,.215,.08,r0,!0,.8);const T=Qe("picasso-entry-planter");Je(p,T,1,(A,C)=>r0(A,C)+.22),Fo(l,T,.18,.25,.12,r0,!0,.7)}}{const a=o(e.azulejo),c=o(e.base.terracotta),f=o(e.plaster),d=o(e.base.soil),l=o(e.gravel),p=o(e.base.coping),m=o(e.base.poolTile),[h,r]=lo.southRow.points,i=Qt(h,[r[0]-h[0],r[1]-h[1]]),u=[-i.cx,0,-i.cz],w=-1.2,x=2.45,g=3.95,v=13.4,y=C=>{const G=$e((C-1.5)/7,0,1);return-.32*Math.sin(G*Math.PI)},M=C=>{const G=2.38+y(C),W=G+.44,q=Math.max(W+.48,3.28),[_,j]=Q(i,C,G),[F,B]=Q(i,C,W),[U,t0]=Q(i,C,q),O=r0(_,j),K=Math.max(O+.28,r0(U,t0)+.16),c0=(O+K)*.5;return{c1:G,c2:W,c3:q,x1:_,z1:j,x2:F,z2:B,x3:U,z3:t0,y0:O,y1:c0,y2:K}},P=[[w,x,8],[g,v,20]];for(const[C,G,W]of P){for(let q=0;q<W;q++){const _=l0(C,G,q/W),j=l0(C,G,(q+1)/W),F=M(_),B=M(j);Qs(a,[F.x1,F.y0-.02,F.z1],[B.x1,B.y0-.02,B.z1],[B.x1,B.y1-.025,B.z1],[F.x1,F.y1-.025,F.z1],[_,0],[j,0],[j,.154],[_,.154],u);const[U,t0]=Q(i,_,F.c1-.02),[O,K]=Q(i,j,B.c1-.02);Pe(c,[[U,F.y1,t0],[F.x2,F.y1,F.z2],[B.x2,B.y1,B.z2],[O,B.y1,K]],.032),Qs(a,[F.x2,F.y1,F.z2],[B.x2,B.y1,B.z2],[B.x2,B.y2-.025,B.z2],[F.x2,F.y2-.025,F.z2],[_,0],[j,0],[j,.154],[_,.154],u);const[c0,y0]=Q(i,_,F.c2-.02),[d0,Z0]=Q(i,j,B.c2-.02);Pe(c,[[c0,F.y2,y0],[F.x3,F.y2,F.z3],[B.x3,B.y2,B.z3],[d0,B.y2,Z0]],.035)}for(const[q,_]of[[C,C+.06],[G-.06,G]]){const j=M(q),F=M(_),B=Math.min(j.y0,F.y0)-.14,U=(t0,O,K)=>{const[c0,y0]=Q(i,t0,O);return[c0,K,y0]};Pe(f,[U(q,j.c1+.004,j.y1-.025),U(q,j.c2+.004,j.y1-.025),U(_,F.c2+.004,F.y1-.025),U(_,F.c1+.004,F.y1-.025)],.12,B),Pe(f,[U(q,j.c2+.004,j.y2-.025),U(q,j.c3,j.y2-.025),U(_,F.c3,F.y2-.025),U(_,F.c2+.004,F.y2-.025)],.14,B)}}const z=ho.parterre.corners,b=Qe("picasso-formal-garden-courtyard"),[S]=vt(i,ts[0][0],ts[0][1]),[E]=vt(i,ts[1][0],ts[1][1]),D=[Q(i,S,3.25),Q(i,E,3.25),b[1],b[0],b[10],b[9],ts[3],ts[4]],I=(C,G)=>{const[W,q]=vt(i,C,G),_=r0(C,G);if(W>=w-.5&&W<=v+.5&&q<5.65){const j=M($e(W,w,v)),F=Math.max(.02,j.y2-r0(j.x3,j.z3));return _+l0(F,.02,cs(3.25,5.65,q))}return _+.02};Je(c,D,1.8,I),Qo(c,D,1.8,I,.45),Je(c,b,1.8,(C,G)=>r0(C,G)+.02,[z]),Qo(c,b,1.8,(C,G)=>r0(C,G)+.02,.45);const T=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Fo(f,T,.2,.24,.12,r0,!0,.7),Je(d,Ta(T,.08),1,(C,G)=>r0(C,G)+.18);const A=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Fo(f,A,.2,.24,.12,r0,!0,.7),Je(d,Ta(A,.08),1,(C,G)=>r0(C,G)+.18),Fo(f,z,ho.parterre.kerb.width,ho.parterre.kerb.height,.14,r0,!0,.9),Je(l,Ta(z,ho.parterre.kerb.width*.45),1.5,(C,G)=>r0(C,G)+.04);{const{centre:C,outerRadius:G,rimHeight:W,tierHeight:q}=ho.parterre.fountain,[_,j]=C,F=r0(_,j)+.04,B=G-.2,U=[[G+.04,-.1],[G,W-.06],[G+.05,W-.05],[G+.05,W],[B-.02,W],[B-.02,W-.06],[B,W-.06],[B,.08]];Hc(p,_,F,j,U,32),$c(m,_,F+W-.08,j,B-.01,32),Hc(p,_,F,j,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,q],[0,q]],24),$c(m,_,F+.92,j,.56,24)}}{const a=o(e.asphalt),c=o(e.concrete),f=o(e.laneConcrete),d=o(e.base.junctionStone),l=o(e.base.ironBlack),p=o(e.base.terracotta),m=[V1[0],...N1];Uc(a,m,3.2,3.2,1.5,4,r0,.45),_e(a,hs,0,24,-12,-3,2,2.25,(g,v)=>r0(g,v)-.005,(g,v,y,M)=>[y,M]);const h=Qe("picasso-hotel-apron");Je(a,h,2,(g,v)=>r0(g,v)-.004),Qo(a,h,2,(g,v)=>r0(g,v)-.004,.45);const r=Qe("picasso-beach-road-forecourt");Je(a,r,2,(g,v)=>r0(g,v)-.004),Qo(a,r,2,(g,v)=>r0(g,v)-.004,.45);const i=Qe("picasso-service-pavement");Je(c,i,1.2,(g,v)=>r0(g,v)+.12),Qo(c,i,1.2,(g,v)=>r0(g,v)+.12,.48);const u=[i[0],i[14],i[13],i[12]];Fo(d,u,.14,.125,.45,r0,!1,.8);{const g=(v,y,M)=>{const[P,z]=He(v,y);return[P,r0(P,z)+M,z]};Pe(c,[g(24.2,-1.5,.12),g(24.2,3.6,.12),g(27,3.8,.02),g(27,-1.2,.02)],.48),Fo(d,[He(24.2,3.6),He(27,3.8)],.14,.08,.45,r0,!1,.8)}{const g=Le.binStoreDetails.street.ramp,v=.13,y=v+g.width,M=4,P=(z,b,S)=>{const[E,D]=He(z,b);return[E,r0(E,D)+S,D]};for(let z=0;z<M;z++){const b=l0(g.to,g.from,z/M),S=l0(g.to,g.from,(z+1)/M),E=l0(.01,g.rise,z/M),D=l0(.01,g.rise,(z+1)/M);Pe(c,[P(b,y,E),P(b,v,E),P(S,v,D),P(S,y,D)],.14)}Pe(c,[P(0,y,g.rise),P(0,v,g.rise),P(1.55,v,g.rise),P(1.55,y,g.rise)],.14)}const w=Qe("picasso-beach-lane-concrete");Je(c,w,1.6,(g,v)=>r0(g,v)-.008),Qo(c,w,1.6,(g,v)=>r0(g,v)-.008,.45),_e(f,gn,0,vn,-1.7,1.7,1,.85,(g,v)=>r0(g,v)+.004,(g,v)=>[g,-v]);{const g=vn-.8,v=Math.ceil(g/1),y=(M,P,z)=>{const[b,S]=gs(M,P);return[b,r0(b,S)+z,S]};for(let M=0;M<v;M++){const P=l0(0,g,M/v),z=l0(0,g,(M+1)/v);Pe(c,[y(P,-1.65,.12),y(P,-2.95,.12),y(z,-2.95,.12),y(z,-1.65,.12)],.48)}Fo(d,[gs(0,-1.65),gs(g,-1.65)],.14,.125,.45,r0,!1,1)}const x=(g,v,y,M,P)=>{const z=y*.5,b=M*.5,S=v-z,E=v+z,D=g-b,I=g+b,T=(G,W,q)=>{const[_,j]=gs(G,W);return[_,r0(_,j)+q,j]},A=.04;Pe(l,[T(D,E,.012),T(D,S,.012),T(D+A,S,.012),T(D+A,E,.012)],.04),Pe(l,[T(I-A,E,.012),T(I-A,S,.012),T(I,S,.012),T(I,E,.012)],.04),Pe(l,[T(D,S+A,.012),T(D,S,.012),T(I,S,.012),T(I,S+A,.012)],.04),Pe(l,[T(D,E,.012),T(D,E-A,.012),T(I,E-A,.012),T(I,E,.012)],.04);const C=.018;for(let G=0;G<P;G++){const W=l0(S+A+.04,E-A-.04,(G+.5)/P);Pe(l,[T(D+A,W+C,.016),T(D+A,W-C,.016),T(I-A,W-C,.016),T(I-A,W+C,.016)],.035)}};x(16,0,3.3,.38,16);{const[g,v]=Ds.mouth.grate.centre,[y,M]=vt(gn,g,v);x(y,-M,Ds.mouth.grate.length,Ds.mouth.grate.width,20)}_e(p,gn,34.5,vn,-5.5,6.5,.65,1.5,(g,v)=>r0(g,v)-.002,(g,v,y,M)=>[y,M]),_e(p,gn,vn,40,-5.5,6.5,1,1.5,(g,v)=>r0(g,v)+.004,(g,v,y,M)=>[y,M]),Qo(p,[gs(34.5,5.5),gs(34.5,-6.5),gs(40,-6.5),gs(40,5.5)],1.5,(g,v)=>r0(g,v)-.002,.45)}{const a=o(t),c=[V1[0],...N1],f=[be(123,0),be(140.5,0)],d=Qe("picasso-service-pavement"),l=[kn,Pn,ts,Qe("picasso-formal-garden-courtyard"),d,Qe("picasso-hotel-apron"),Qe("picasso-beach-road-forecourt"),Qe("picasso-beach-lane-concrete"),Qe("picasso-west-lawn-strip"),Qe("picasso-west-brick-path")],p=(y,M)=>{let P=Math.min(Math.max(0,Lo(y,M,c)-3.2),Math.max(0,Lo(y,M,_s)-1),Math.max(0,Lo(y,M,r1)-3),Math.max(0,Lo(y,M,f)-2.2));if(P>0){for(const E of l)if(P=Math.min(P,T3(y,M,E)),P===0)break}const z=cs(-112,-118,y)*cs(-32,-38,M),b=l0(.1,.12,z),S=P<=4?.35:l0(.35,b,cs(4,8,P));return r0(y,M)-S},m=be(123,-6),h=be(123,3),r=Math.max(-75,be(123,0)[0]+18),i=[m,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,to.z0],[to.x1,to.z0],[to.x1,to.z1],[-84,to.z1],[-84,34],h];Je(a,i,2,p,[d]);const u=(y,M,P)=>{const z=h1(y,M,!1),b=(S,E,D,I,T,A,C,G,W)=>{const q=Math.max(T,C),_=Math.max(A,G),j=Math.min(T,C)-.04,F=Math.min(A,G)-.04,U=T+A>=C+G?W:[-W[0],0,-W[2]];Qs(a,[S[0],j,S[1]],[E[0],F,E[1]],[E[0],_,E[1]],[S[0],q,S[1]],[D,j],[I,F],[I,_],[D,q],U)};for(let S=0;S+1<z.length;S++){const E=z[S].p,D=z[S+1].p,I=z[S].s,T=z[S+1].s,A=D[0]-E[0],C=D[1]-E[1],G=Math.hypot(A,C);if(G<1e-5)continue;const W=[-C/G,0,A/G],q=p(E[0],E[1]),_=p(D[0],D[1]),j=P(E[0],E[1]),F=P(D[0],D[1]),B=q-j,U=_-F;if(B*U<-1e-6){const t0=-B/(U-B),O=[l0(E[0],D[0],t0),l0(E[1],D[1],t0)],K=l0(I,T,t0),c0=l0(q,_,t0);b(E,O,I,K,q,c0,j,c0,W),b(O,D,K,T,c0,_,c0,F,W)}else b(E,D,I,T,q,_,j,F,W)}};u([[-145,-35],[-118,-35],m],1,()=>0),u([h,[-84,34],[-84,to.z1],[r,to.z1]],1,()=>0);const w=-.27-.014,x=[-6,-5,-4,-3,-2,-1,0,1,2,3],g=x.map(y=>be(123,y)),v=y=>y<=-5?l0(0,w,$e(y+6,0,1)):y>=2?l0(w,0,$e(y-2,0,1)):w;for(let y=0;y+1<x.length;y++){const M=x[y],P=x[y+1],z=g[y],b=g[y+1],S=b[0]-z[0],E=b[1]-z[1],D=Math.hypot(S,E);if(D<1e-5)continue;const I=[-E/D,0,S/D],T=p(z[0],z[1]),A=p(b[0],b[1]),C=v(M),G=v(P),W=T-C,q=A-G,_=(j,F,B,U,t0,O,K,c0)=>{const y0=Math.max(t0,K),d0=Math.max(O,c0),Z0=Math.min(t0,K)-.04,$0=Math.min(O,c0)-.04,It=t0+O>=K+c0?I:[-I[0],0,-I[2]];Qs(a,[j[0],Z0,j[1]],[F[0],$0,F[1]],[F[0],d0,F[1]],[j[0],y0,j[1]],[B,Z0],[U,$0],[U,d0],[B,y0],It)};if(W*q<-1e-6){const j=-W/(q-W),F=[l0(z[0],b[0],j),l0(z[1],b[1],j)],B=l0(M,P,j),U=l0(T,A,j);_(z,F,M,B,T,U,C,U),_(F,b,B,P,U,A,U,G)}else _(z,b,M,P,T,A,C,G)}}}const Ue=`
vec3 x3Bounce(vec3 albedo, vec3 wn, float strength) {
  float up = clamp(wn.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 skyCol = mix(vec3(0.085, 0.115, 0.165), vec3(0.145, 0.115, 0.085), uSkyWarm);
  vec3 gndCol = mix(vec3(0.105, 0.092, 0.075), vec3(0.155, 0.110, 0.068), uSkyWarm);
  float sunScale = clamp(uSunDir.y * 1.35 + 0.35, 0.45, 1.15);
  return albedo * mix(gndCol, skyCol, up) * (strength * sunScale);
}
`;function C3(e){const o=Tt({key:"x3-asphalt",surface:Ue+`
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
}`}),t=Tt({key:"x3-stripe",surface:Ue+`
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
}`}),n=Tt({key:"x3-blue-paint",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.12, 0.30, 0.54), vec3(0.20, 0.44, 0.72), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.55);
  s.rough = 0.80;
  s.height = 0.0012 * grit;
  return s;
}`}),s=Tt({key:"x3-concrete",surface:Ue+`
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
}`}),a=Tt({key:"x3-lane-concrete",surface:Ue+`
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
}`}),c=Tt({key:"x3-azulejo",surface:Ue+`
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
}`}),f=Tt({key:"x3-gravel",surface:Ue+`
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
}`}),d=Tt({key:"x3-bin-dado",surface:Ue+`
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
}`}),l=Tt({key:"x3-plaster",surface:Ue+`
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
}`}),p=Tt({key:"x3-sandstone",surface:Ue+`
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
}`}),m=Tt({key:"x3-red-stripe",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float band = step(0.5, fract(uv.x * 1.4 + uv.y * 1.4));
  s.albedo = mix(vec3(0.76, 0.09, 0.06), vec3(0.90, 0.89, 0.86), band);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.34;
  s.clear = 0.28;
  return s;
}`}),h=Tt({key:"x3-blue-bollard",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float y = fract(uv.y * 2.2);
  float whiteBand = step(0.45, y) * step(y, 0.76);
  s.albedo = mix(vec3(0.05, 0.32, 0.68), vec3(0.88, 0.89, 0.90), whiteBand);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.36;
  s.clear = 0.28;
  return s;
}`}),r=Tt({key:"x3-car-paint",surface:Ue+`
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
}`}),i=Tt({key:"x3-car-glass",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.05, 0.08, 0.11);
  s.emissive = x3Bounce(vec3(0.24, 0.32, 0.42), wn, 0.45);
  s.rough = 0.07;
  s.metal = 0.15;
  s.clear = 0.92;
  s.ccRough = 0.04;
  return s;
}`}),u=Tt({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),w=Tt({key:"x3-yellow-bin",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.50;
  return s;
}`}),x=Tt({key:"x3-green-igloo",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.60);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),g=Tt({key:"x3-grey-bin",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.28, 0.30, 0.32) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.60);
  s.rough = 0.60;
  return s;
}`}),v=Tt({key:"x3-maroon-metal",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.30, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.60);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),y=Tt({key:"x3-foliage",params:{side:qo},translucency:!0,surface:Ue+`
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
}`});return{base:e,asphalt:o,asphaltStripe:t,disabledBlue:n,concrete:s,laneConcrete:a,azulejo:c,gravel:f,binDado:d,plaster:l,sandstone:p,redStripe:m,blueBollard:h,carPaint:r,carGlass:i,tyre:u,yellowBin:w,greenIgloo:x,greyBin:g,maroonMetal:v,leaf:y}}const a0=(e,o,t)=>new o0(e,o,t);function D3(e,o,t){let n=t[0],s=1/0;for(let a=0;a+1<t.length;a++){const[c,f]=t[a],[d,l]=t[a+1],p=d-c,m=l-f,h=p*p+m*m,r=h>1e-9?Math.max(0,Math.min(1,((e-c)*p+(o-f)*m)/h)):0,i=c+p*r,u=f+m*r,w=(e-i)*(e-i)+(o-u)*(o-u);w<s&&(s=w,n=[i,u])}return n}function Oc(e,o){const[t,n]=D3(e,o,_s);return r0(t,n)-.03}function ce(e,o,t,n,s,a,c,f,d,l,p){const m=-s,h=n,r=(i,u,w)=>[o+n*i+m*w,u,t+s*i+h*w];e.quad(r(a,l,d),r(c,l,d),r(c,p,d),r(a,p,d)),e.quad(r(c,l,f),r(a,l,f),r(a,p,f),r(c,p,f)),e.quad(r(c,l,d),r(c,l,f),r(c,p,f),r(c,p,d)),e.quad(r(a,l,f),r(a,l,d),r(a,p,d),r(a,p,f)),e.quad(r(a,p,d),r(c,p,d),r(c,p,f),r(a,p,f)),e.quad(r(a,l,f),r(c,l,f),r(c,l,d),r(a,l,d))}function ao(e,o,t){const[n,s,a,c]=o,[f,d,l,p]=t;e.quad(c,a,l,p),e.quad(s,n,f,d),e.quad(a,s,d,l),e.quad(n,c,p,f),e.quad(p,l,d,f),e.quad(n,s,a,c)}function v1(e,o,t,n,s,a,c,f){const d=new o0(-Math.sin(t),0,Math.cos(t)).multiplyScalar(s*.5),l=o.clone().add(new o0(Math.cos(t)*n,a-c,Math.sin(t)*n)),p=o.clone().lerp(l,.48);p.y+=c*.28,e.seed=f,e.quad(we(o),we(p.clone().add(d)),we(l),we(p.sub(d)))}function oo(e,o,t,n,s,a,c,f){const d=t.clone().normalize(),l=Math.abs(d.y)>.92?a0(1,0,0):a0(0,1,0),p=d.clone().cross(l).normalize(),m=p.clone().cross(d).normalize(),h=Math.cos(a),r=Math.sin(a),i=p.clone().multiplyScalar(h).addScaledVector(m,r).multiplyScalar(s*.5),u=m.clone().multiplyScalar(h).addScaledVector(p,-r),w=o.clone().addScaledVector(d,n),x=o.clone().addScaledVector(d,n*.48).addScaledVector(u,c);e.seed=f,e.quad(we(o),we(x.clone().add(i)),we(w),we(x.clone().sub(i)))}function K1(e,o,t,n,s,a,c,f,d,l,p){const m=n.clone().addScaledVector(s,a);S0(e,n,m,.011,.004,4);for(let h=0;h<d;h++){const r=.25+.75*h/Math.max(1,d-1),i=n.clone().lerp(m,r),u=h*2.39996+t()*.55,w=c*k(t,.78,1.22),x=f*k(t,.8,1.2),g=w*k(t,.22,.65),v=w*k(t,.16,.44);v1(o,i,u,w,x,g,v,k(t,l,p))}}function rs(e,o,t,n,s,a,c,f=18,d){const l=d??r0(s,a),p=n()*Math.PI*2,m=k(n,.18,.52),h=11;let r=a0(s,l-.18,a);for(let w=1;w<=h;w++){const x=w/h,g=Math.sin(x*Math.PI*.78)*m,v=a0(s+Math.cos(p)*g,l-.18+(c+.18)*x,a+Math.sin(p)*g),y=l0(.29,.145,(w-1)/h)*(w===1?1.12:1),M=l0(.29,.145,x)*(1+.05*(w%2*2-1));S0(e,r,v,y,M,7),r=v}const i=r.clone().add(a0(0,.34,0));S0(e,r.clone().add(a0(0,-.18,0)),i,.21,.16,7);for(let w=0;w<6;w++){const x=w/6*Math.PI*2+n()*.3,g=r.clone().add(a0(Math.cos(x)*.14,-.08,Math.sin(x)*.14)),v=r.clone().add(a0(Math.cos(x)*.44,-.68-n()*.28,Math.sin(x)*.44));S0(e,g,v,.036,.012,4)}const u=r.clone().add(a0(0,.18,0));for(let w=0;w<f;w++){const x=w<5?0:w<12?1:2,g=w*2.39996+n()*.28,v=Math.cos(g),y=Math.sin(g),M=-y,P=v,z=(x===0?1.85:x===1?2.55:2.35)*k(n,.88,1.14),b=x===0?1.35:x===1?.72:.12,S=x===0?-.15:x===1?-.85:-1.55,E=5;let D=u.clone();for(let I=1;I<=E;I++){const T=I/E,A=Math.sin(T*Math.PI*.85)*b+T*T*S,C=u.clone().add(a0(v*z*T,A,y*z*T));S0(o,D,C,l0(.028,.008,(I-1)/E),l0(.028,.005,T),4);const G=I===1?1:2;for(let W=0;W<G;W++){const q=(W+.5)/G,_=(I-1+q)/E;if(_<.16)continue;const j=D.clone().lerp(C,q),F=Math.sin(Math.min(1,(_-.12)/.88)*Math.PI),B=(.36+.44*F)*k(n,.88,1.12),U=.055+.03*F,t0=k(n,.55,.88);for(const O of[-1,1]){const K=a0(M*O*.76+v*.48,.24-.55*_,P*O*.76+y*.48).normalize(),c0=j.clone().addScaledVector(K,B*.52);c0.y+=.05;const y0=j.clone().addScaledVector(K,B);y0.y-=B*.36;const d0=a0(v*U*.5,.02,y*U*.5);t.seed=t0,t.quad(we(j),we(c0.clone().add(d0)),we(y0),we(c0.clone().sub(d0)))}}D=C}}}function A1(e,o,t,n,s,a,c,f=0){const d=r0(s,a)+f,l=1.05*c,p=a0(s,d-.16-f,a),m=a0(s+k(n,-.06,.06),d+l,a+k(n,-.06,.06));S0(e,p,m,.19*c,.15*c,7);const h=13;for(let r=0;r<h;r++){const i=r*2.39996+n()*.25,u=r<4?.88:r<9?.52:.16,w=(.72+n()*.28)*c,x=Math.cos(i),g=Math.sin(i),v=m.clone().add(a0(x*w*Math.cos(u),Math.sin(u)*w,g*w*Math.cos(u)));S0(o,m,v,.022*c,.014*c,4);const y=(.62+n()*.16)*c;for(let M=-3;M<=3;M++){const P=i+M*.26,z=y*(1-Math.abs(M)*.07),b=(.24-Math.abs(M)*.04)*c,S=(.28+Math.abs(M)*.05)*c;v1(t,v,P,z,.095*c,b,S,k(n,.42,.78))}}}function q3(e,o,t,n,s,a,c=.16){const f=r0(n,s),d=f+c,l=a0(n,d+.68,s);S0(e,a0(n,f-.15,s),l,.19,.135,8);const p=a0(n,d+a,s);S0(o,l.clone().add(a0(0,-.06,0)),p,.115,.062,6);for(let m=0;m<18;m++){const h=m*2.39996+k(t,-.18,.18),r=m/18,i=a0(n+Math.cos(h)*.05,d+.56+r*.55,s+Math.sin(h)*.05),u=.28+k(t,.14,.62),w=n+Math.cos(h)*u,x=s+Math.sin(h)*u,g=a0(w,i.y+k(t,.16,.34),x),v=d+a*k(t,.62,.98),y=a0(w+Math.cos(h)*.05,v,x+Math.sin(h)*.05);if(S0(o,i,g,.088,.072,6),S0(o,g,y,.074,.042,6),m%2===0){const M=g.clone().lerp(y,.38),P=M.x+Math.cos(h+.35)*.22,z=M.z+Math.sin(h+.35)*.22,b=a0(P,M.y+.16,z),S=a0(P,v-k(t,.12,.36),z);S0(o,M,b,.058,.048,6),S0(o,b,S,.05,.03,6)}}}function T1(e,o,t,n,s,a,c=0){const f=r0(n,s),d=a0(n,f+c+.42*a,s);S0(e,a0(n,f-.14,s),d,.085*a,.065*a,6);for(let l=0;l<20;l++){const p=l/20,m=l*2.39996+t()*.2,h=(.58+.26*(1-Math.abs(p-.5)))*a,r=(.58*p-.06)*a,i=.07*a,u=d.clone().add(a0(0,(p-.5)*.14*a,0));v1(o,u,m,h,.075*a,r,i,k(t,.32,.65))}}function Ea(e,o,t,n,s,a,c=0){const f=r0(n,s)+c,d=a0(n,f-.14,s),l=13;for(let p=0;p<l;p++){const m=p/l*Math.PI*2+k(t,-.18,.18),h=k(t,.25,.78)*a,r=k(t,.85,1.48)*a,i=a0(n+Math.cos(m)*h,f+r,s+Math.sin(m)*h);S0(e,d,i,.022*a,.012*a,4),v1(o,i,m,.56*a*k(t,.85,1.15),.22*a*k(t,.85,1.15),.22*a,.34*a,k(t,.42,.72))}}function Wn(e,o,t,n,s,a,c,f,d=0,l=.14,p=.38,m=r0){const h=f?s.length:s.length-1,r=a*.76,i=c*.9;for(let u=0;u<h;u++){const w=s[u],x=s[(u+1)%s.length],g=x[0]-w[0],v=x[1]-w[1],y=Math.hypot(g,v);if(y<.05)continue;const M=g/y,z=-(v/y),b=M,S=Math.max(1,Math.ceil(y/1.2));for(let I=0;I<S;I++){const T=I/S,A=(I+1)/S,C=w[0]+g*T,G=w[1]+v*T,W=w[0]+g*A,q=w[1]+v*A,_=m(C,G),j=m(W,q),F=r*.5,B=[[C-z*F,_-.12,G-b*F],[W-z*F,j-.12,q-b*F],[W+z*F,j-.12,q+b*F],[C+z*F,_-.12,G+b*F]],U=[[C-z*F*.94,_+d+i,G-b*F*.94],[W-z*F*.94,j+d+i,q-b*F*.94],[W+z*F*.94,j+d+i,q+b*F*.94],[C+z*F*.94,_+d+i,G+b*F*.94]];ao(e,B,U)}const D=Math.max(1,Math.round(y/.42));for(let I=0;I<D;I++){const T=(I+.5)/D,A=w[0]+g*T+(n()-.5)*.06,C=w[1]+v*T+(n()-.5)*.06,G=m(A,C),W=G+d,q=a0(A,G-.12,C),_=a0(A,W+c*k(n,.78,.88),C);S0(o,q,_,.018,.008,4),K1(o,t,n,_.clone(),a0((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,l,p);for(const j of[-1,1]){const F=W+c*k(n,.36,.72),B=a0(A,F,C),U=a0(z*j,k(n,.08,.45),b*j).normalize();K1(o,t,n,B,U,a*.44,.21,.11,4,l,p)}}}}function Yc(e,o,t,n,s,a,c,f,d=36,l=0,p=.14,m=.4){const r=c*.84*.5,i=f*.94,u=Math.min(.11,i*.18),w=Math.min(.085,r*.24),x=[],g=[],v=[];for(let T=0;T<d;T++){const A=T/d*Math.PI*2,C=Math.cos(A),G=Math.sin(A);x.push(C),g.push(G),v.push(r0(n+C*a,s+G*a))}const y=(T,A,C)=>[n+x[T]*A,C,s+g[T]*A],M=a+r,P=a+r*.98,z=a+r-w,b=Math.max(.2,a-r),S=Math.max(.2,a-r*.98),E=Math.max(.2,a-r+w);for(let T=0;T<d;T++){const A=(T+1)%d,C=v[T]-.12,G=v[A]-.12,W=v[T]+l+i,q=v[A]+l+i,_=W-u,j=q-u;e.quad(y(A,M,G),y(T,M,C),y(T,P,_),y(A,P,j)),e.quad(y(A,P,j),y(T,P,_),y(T,z,W),y(A,z,q)),e.quad(y(T,b,C),y(A,b,G),y(A,S,j),y(T,S,_)),e.quad(y(T,S,_),y(A,S,j),y(A,E,q),y(T,E,W)),e.quad(y(T,E,W),y(A,E,q),y(A,z,q),y(T,z,W)),e.quad(y(A,b,G),y(T,b,C),y(T,M,C),y(A,M,G))}const D=2*Math.PI*a,I=Math.max(d*2,Math.round(D/.21));for(let T=0;T<I;T++){const A=(T+k(t,-.25,.25))/I*Math.PI*2,C=Math.cos(A),G=Math.sin(A),W=-G,q=C,_=r0(n+C*a,s+G*a)+l;for(let j=0;j<3;j++){const F=(j+.5+k(t,-.18,.18))/3,B=_+f*(.14+.78*F),U=a+r*(j===2?.88:.96),t0=a0(n+C*U,B,s+G*U);for(let O=0;O<2;O++){const K=k(t,-.85,.85),c0=a0(C*k(t,.45,.95)+W*K,k(t,-.25,.65),G*k(t,.45,.95)+q*K);oo(o,t0,c0,k(t,.16,.24),k(t,.11,.16),k(t,-1.1,1.1),k(t,.015,.035),k(t,p,m))}}for(let j=0;j<2;j++){const F=_+f*(.34+.42*j+k(t,-.06,.06)),B=Math.max(.2,a-r*.94),U=a0(n+C*B,F,s+G*B),t0=k(t,-.75,.75),O=a0(-C*k(t,.45,.9)+W*t0,k(t,-.15,.55),-G*k(t,.45,.9)+q*t0);oo(o,U,O,k(t,.16,.23),k(t,.11,.16),k(t,-1,1),.025,k(t,p,m))}for(const j of[-r*.62,0,r*.62]){const F=a+j+k(t,-.05,.05),B=a0(n+C*F,_+f*k(t,.88,.96),s+G*F),U=a0(C*k(t,-.65,.65)+W*k(t,-.75,.75),k(t,.28,.78),G*k(t,-.65,.65)+q*k(t,-.75,.75));oo(o,B,U,k(t,.17,.25),k(t,.12,.17),k(t,-1.2,1.2),.025,k(t,p,m))}}}function xs(e,o,t,n,s,a,c,f,d,l=.24,p=5,m){const h=m??r0(n,s),r=a*k(t,.34,.42),i=a0(n,h-.18,s),u=a0(n+k(t,-.14,.14),h+r*.55,s+k(t,-.14,.14)),w=a0(n+k(t,-.22,.22),h+r,s+k(t,-.22,.22));S0(e,i,u,l*1.15,l*.92,8),S0(e,u,w,l*.92,l*.74,8);for(let x=0;x<p;x++){const g=x/p*Math.PI*2+k(t,-.35,.35),v=c*k(t,.35,.56),y=(a-r)*k(t,.44,.65),M=w.clone().add(a0(Math.cos(g)*v,y,Math.sin(g)*v));S0(e,w,M,l*.52,l*.32,7);for(let P=0;P<3;P++){const z=g+(P-1)*.65+k(t,-.22,.22),b=c*k(t,.32,.55),S=(a-r)*k(t,.18,.46),E=M.clone().add(a0(Math.cos(z)*b,S,Math.sin(z)*b));S0(e,M,E,l*.28,l*.11,5);for(let D=0;D<4;D++){const I=z+(D-1.5)*.85+t()*.3,T=a0(Math.cos(I),k(t,-.15,.58),Math.sin(I)).normalize(),A=M.clone().lerp(E,.55+.45*(D/3));K1(e,o,t,A,T,k(t,.65,1.15),k(t,.42,.68),k(t,.24,.38),7,f,d)}}}}function _3(e,o,t,n,s,a,c,f=.34){const d=r0(n,s),l=a*k(t,.33,.39),p=a0(n,d-.22,s),m=a0(n+k(t,-.12,.12),d+l*.54,s+k(t,-.12,.12)),h=a0(n+k(t,-.18,.18),d+l,s+k(t,-.18,.18));S0(e,p,m,f*1.18,f*.94,8),S0(e,m,h,f*.94,f*.78,8);const r=(w,x,g)=>{for(let v=0;v<g;v++){const y=v*2.39996+t()*.65,M=k(t,-.45,.72),P=x*k(t,.08,.68),z=Math.cos(M),b=a0(Math.cos(y)*z,Math.sin(M),Math.sin(y)*z),S=w.clone().addScaledVector(b,P),E=b.clone().add(a0(k(t,-.35,.35),k(t,-.25,.42),k(t,-.35,.35))),D=k(t,.45,.75),I=D*k(t,.68,.86);oo(o,S,E,D,I,k(t,-1.25,1.25),D*k(t,.08,.18),k(t,1.55,1.98))}},i=7;for(let w=0;w<i;w++){const x=w/i*Math.PI*2+k(t,-.24,.24),g=w%3===0,v=c*k(t,g?.3:.42,g?.5:.64),y=(a-l)*k(t,g?.48:.28,g?.68:.52),M=h.clone().add(a0(Math.cos(x)*v,y,Math.sin(x)*v));S0(e,h,M,f*.54,f*.32,7);for(let P=0;P<4;P++){const z=x+(P-1.5)*.54+k(t,-.18,.18),b=c*k(t,.32,.56),S=(a-l)*k(t,g?.16:.04,g?.44:.34),E=M.clone().add(a0(Math.cos(z)*b,S,Math.sin(z)*b));E.y=Math.max(d+4.35,E.y),S0(e,M,E,f*.28,f*.11,5);const D=M.clone().lerp(E,.58);r(D,.95,10);for(let I=0;I<3;I++){const T=z+(I-1)*.72+k(t,-.22,.22),A=k(t,.85,1.45),C=k(t,-.18,.78),G=M.clone().lerp(E,.7+.3*(I/2)),W=G.clone().add(a0(Math.cos(T)*A,C,Math.sin(T)*A));W.y=Math.max(d+4.15,W.y),S0(e,G,W,.036,.012,4),r(W,1.05,14)}}}const u=d+a*.76;for(let w=0;w<18;w++){const x=w*2.39996+t()*.4,g=c*k(t,.14,.72),v=u+(1-g/(c*.85)*.55)*a*.19+k(t,-.4,.45);r(a0(n+Math.cos(x)*g,v,s+Math.sin(x)*g),1.15,10)}}function cn(e,o,t,n){for(let s=0;s+1<o.length;s++)S0(e,o[s],o[s+1],t[s],t[s+1],n)}function Ln(e,o,t,n,s,a,c){const f=n.clone().normalize(),d=t.clone(),l=t.clone().addScaledVector(f,.11),p=t.clone().addScaledVector(f,.24),m=t.clone().addScaledVector(f,.34),h=t.clone().addScaledVector(f,.4);S0(e,d,l,s,a*.94,10),S0(e,l,p,a*.94,a*1.06,10),S0(e,p,m,a*1.06,a*.82,10),S0(e,m,h,a*.82,a*.36,10);for(let r=0;r<4;r++){const i=r/4*Math.PI*2+k(o,-.3,.3),u=p.clone().add(a0(Math.cos(i)*a*.35,-.02,Math.sin(i)*a*.35)),w=u.clone().add(a0(Math.cos(i)*a*.58,k(o,.02,.08),Math.sin(i)*a*.58)),x=w.clone().add(a0(Math.cos(i)*a*.22,.04,Math.sin(i)*a*.22));S0(e,u,w,a*.46,a*.42,8),S0(e,w,x,a*.42,a*.18,8)}for(let r=0;r<c;r++){const i=r/c*Math.PI*2+k(o,-.35,.35),u=a*k(o,.28,.65),w=m.clone().add(a0(Math.cos(i)*u,k(o,-.04,.03),Math.sin(i)*u)),x=k(o,.2,.36),g=k(o,.06,.15),v=w.clone().add(a0(Math.cos(i)*g*.72,x*.52,Math.sin(i)*g*.72)),y=v.clone().add(a0(Math.cos(i)*g*.28,x*.48,Math.sin(i)*g*.28)),M=k(o,.026,.036);S0(e,w,v,M,M*.66,8),S0(e,v,y,M*.66,M*.34,6)}}function G3(e,o,t,n){const s=r0(t,n),a=(i,u,w)=>a0(t+i,s+u,n+w),c=[a(0,-.18,0),a(.015,.18,-.01),a(.045,.68,-.028),a(.055,1.24,-.018),a(.018,1.76,.016),a(-.022,2.16,.028)];cn(e,c,[.295,.232,.204,.196,.208,.236],12);for(let i=0;i<5;i++){const u=i/5*Math.PI*2+k(o,-.22,.22),w=a(Math.cos(u)*.24,-.16,Math.sin(u)*.24),x=a(Math.cos(u)*.17,.12,Math.sin(u)*.17),g=a(Math.cos(u)*.09,.44,Math.sin(u)*.09);S0(e,w,x,.105,.082,8),S0(e,x,g,.082,.036,8)}const d=c[c.length-1];S0(e,d.clone().add(a0(0,-.14,0)),d.clone().add(a0(0,.16,0)),.228,.21,12),S0(e,a(-.1,1.88,.06),a(-.24,1.98,.11),.078,.054,8),S0(e,a(-.24,1.98,.11),a(-.28,2.02,.12),.054,.026,8);const l=[d.clone().add(a0(.04,-.02,-.02)),a(.22,2.66,-.14),a(.39,3.18,-.26),a(.46,3.66,-.33),a(.45,4.02,-.34)];cn(e,l,[.155,.138,.122,.114,.122],10),Ln(e,o,l[4],a0(.06,1,-.05),.122,.175,5);const p=[d.clone().add(a0(-.04,-.02,.02)),a(-.24,2.62,.14),a(-.38,3.16,.25),a(-.44,3.64,.3),a(-.41,3.96,.29)];cn(e,p,[.15,.132,.118,.11,.118],10),Ln(e,o,p[4],a0(-.08,1,.06),.118,.17,5);const m=[p[1].clone(),a(-.56,2.78,.34),a(-.79,3.06,.47),a(-.84,3.44,.49)];cn(e,m,[.115,.098,.09,.096],10),Ln(e,o,m[3],a0(-.18,.98,.12),.096,.145,4);const h=[l[2].clone(),a(.62,3.36,-.18),a(.77,3.64,-.1)];cn(e,h,[.108,.092,.098],10),Ln(e,o,h[2],a0(.28,.95,.14),.098,.148,4);const r=[d.clone().add(a0(-.02,.02,-.04)),a(-.08,2.74,-.34),a(-.14,3.28,-.56),a(-.12,3.7,-.62)];cn(e,r,[.128,.11,.098,.104],10),Ln(e,o,r[3],a0(-.04,.98,-.18),.104,.15,4)}function R3(e,o,t,n,s,a){const c=r0(n,s),f=14;let d=a0(n,c-.18,s);for(let m=1;m<=f;m++){const h=m/f,r=a0(n,c-.18+(a+.18)*h,s);S0(e,d,r,l0(.3,.032,(m-1)/f),l0(.3,.032,h),8),d=r}const l=14;for(let m=0;m<l;m++){const h=m/(l-1),r=c+l0(2.5,a-.18,h),i=l0(3.4,.42,Math.pow(h,.88)),u=m<6?8:m<11?7:6,w=m*.72;for(let x=0;x<5;x++){const g=w+x/5*Math.PI*2+k(t,-.2,.2),v=a0(n+Math.cos(g)*.16,r-.05,s+Math.sin(g)*.16),y=a0(Math.cos(g)*.82,.56,Math.sin(g)*.82);oo(o,v,y,l0(.62,.3,h),l0(.28,.16,h),k(t,-.5,.5),.04,k(t,.04,.18))}for(let x=0;x<u;x++){const g=w+x/u*Math.PI*2+k(t,-.09,.09),v=Math.cos(g),y=Math.sin(g),M=-y,P=v,z=a0(n,r,s),b=a0(n+v*i*.58,r-i*.08,s+y*i*.58),S=a0(n+v*i,r+i*.17,s+y*i);S0(e,z,b,l0(.058,.022,h),l0(.036,.014,h),5),S0(e,b,S,l0(.036,.014,h),.008,4);const E=Math.max(4,Math.round(i*3.1));for(let D=1;D<=E;D++){const I=D/E,T=I<.58?z.clone().lerp(b,I/.58):b.clone().lerp(S,(I-.58)/.42),A=l0(1,.68,I*.65)*l0(1,.54,h);for(const C of[-1,1]){const G=a0(v*.58+M*C*.72,k(t,.42,.84),y*.58+P*C*.72);oo(o,T,G,k(t,.34,.52)*A,k(t,.16,.24)*A,k(t,-.65,.65),.035,k(t,.04,.22));const W=a0(v*.34+M*C*.48,k(t,.78,1.15),y*.34+P*C*.48);oo(o,T.clone().add(a0(0,.04,0)),W,k(t,.28,.44)*A,k(t,.14,.21)*A,k(t,-.8,.8),.03,k(t,.05,.24))}}for(let D=0;D<3;D++){const I=a0(v*.78+M*(D-1)*.42,k(t,.62,1.05),y*.78+P*(D-1)*.42);oo(o,S,I,l0(.42,.22,h),l0(.18,.11,h),k(t,-.5,.5),.03,k(t,.05,.23))}}}const p=a0(n,c+a-.18,s);for(let m=0;m<8;m++){const h=m*2.39996+t()*.25,r=p.clone().add(a0(Math.cos(h)*.06,m*.055,Math.sin(h)*.06)),i=a0(Math.cos(h)*.34,1,Math.sin(h)*.34);oo(o,r,i,k(t,.32,.46),k(t,.13,.18),k(t,-.5,.5),.025,k(t,.04,.2))}}function W3(e,o,t,n,s,a,c,f,d){const l=r0(n,s),p=k(t,-.09,.09),m=k(t,-.09,.09),h=t()*Math.PI*2,r=8,i=[0,.14,.34,.54,.72,.85,.93],u=[.88,.96,.92,.8,.62,.38,.18],w=[];for(let z=0;z<i.length;z++){const b=i[z],S=z===0?l-.2:l+a*b,E=n+p*b,D=s+m*b,I=c*u[z],T=[];for(let A=0;A<r;A++){const C=A/r*Math.PI*2+h*.25,G=1+.09*Math.sin(C*2+h+b*3.1)+.06*Math.cos(C*3-h*1.4+b*4.5),W=I*G;T.push([E+Math.cos(C)*W,S,D+Math.sin(C)*W])}w.push(T)}for(let z=0;z+1<w.length;z++){const b=w[z],S=w[z+1];for(let E=0;E<r;E++){const D=(E+1)%r;e.quad(b[D],b[E],S[E],S[D])}}const x=[n+p*.97,l+a*.97,s+m*.97],g=w[w.length-1],v=[0,1,0],y=e.vertex(x,v,0,0);for(let z=0;z<r;z++){const b=(z+1)%r,S=e.vertex(g[b],v,0,0),E=e.vertex(g[z],v,0,0);e.tri(y,S,E)}const M=10;for(let z=0;z<M;z++){const b=.06+z/(M-1)*.88,S=l+a*b,E=n+p*b,D=s+m*b,I=b<.34?l0(.92,.96,b/.34):l0(.96,.22,Math.pow((b-.34)/.66,1.25)),T=c*I,A=8;for(let C=0;C<A;C++){const G=h+z*.48+C/A*Math.PI*2+k(t,-.18,.18),W=Math.cos(G),q=Math.sin(G),j=W*f+q*d>-.15?3:1,F=a0(E+W*T*.86,S,D+q*T*.86),B=-q,U=W;for(let t0=0;t0<j;t0++){const O=F.clone().add(a0(B*k(t,-.18,.18)+W*k(t,-.06,.08),k(t,-.22,.24),U*k(t,-.18,.18)+q*k(t,-.06,.08))),K=a0(W*k(t,.45,.82)+B*k(t,-.36,.36),k(t,.58,1.05),q*k(t,.45,.82)+U*k(t,-.36,.36)),c0=l0(.68,.42,b)*k(t,.84,1.18),y0=c0*k(t,.52,.68);oo(o,O,K,c0,y0,k(t,-.75,.75),c0*.1,k(t,.12,.48))}}}const P=a0(n+p*.94,l+a*.92,s+m*.94);for(let z=0;z<10;z++){const b=z*2.39996+t()*.35,S=c*k(t,.08,.26),E=P.clone().add(a0(Math.cos(b)*S,k(t,-.14,.18),Math.sin(b)*S)),D=a0(Math.cos(b)*k(t,.32,.62),k(t,.72,1),Math.sin(b)*k(t,.32,.62)),I=k(t,.42,.6);oo(o,E,D,I,I*k(t,.56,.72),k(t,-.8,.8),I*.1,k(t,.14,.46))}}function Xc(e,o,t,n,s,a=0){const c=o(e.base.ironGreen),f=o(e.base.steel),d=o(e.base.ceramicWhite),l=r0(t,n)+a;S0(c,a0(t,l-.18-a,n),a0(t,l+.04,n),.075,.075,8),ce(c,t,n,1,0,-.14,.14,-.14,.14,l-.02,l+.035);for(const i of[-.1,.1])for(const u of[-.1,.1])S0(f,a0(t+i,l+.03,n+u),a0(t+i,l+.055,n+u),.012,.012,6);const p=l+s-.56;S0(c,a0(t,l+.035,n),a0(t,l+.52,n),.095,.068,10),S0(c,a0(t,l+.52,n),a0(t,p,n),.056,.038,10),S0(c,a0(t,l+.49,n),a0(t,l+.55,n),.088,.078,10);const m=p+.09,h=m+.28,r=h+.19;S0(c,a0(t,p,n),a0(t,m,n),.065,.14,6),S0(d,a0(t,m,n),a0(t,h,n),.135,.195,6);for(let i=0;i<6;i++){const u=i/6*Math.PI*2;S0(c,a0(t+Math.cos(u)*.142,m,n+Math.sin(u)*.142),a0(t+Math.cos(u)*.202,h,n+Math.sin(u)*.202),.011,.011,4)}S0(c,a0(t,h,n),a0(t,r,n),.25,.025,6),S0(c,a0(t,r,n),a0(t,r+.08,n),.024,.008,6)}function Zc(e,o,t,n,s=.87){const a=o(e.redStripe),c=o(e.base.lifeRing),f=o(e.base.ironBlack),d=r0(t,n);S0(f,a0(t,d-.14,n),a0(t,d+.04,n),.092,.085,10),S0(a,a0(t,d+.02,n),a0(t,d+s-.04,n),.075,.075,10),S0(c,a0(t,d+s-.04,n),a0(t,d+s,n),.075,.042,10)}function Kc(e,o,t,n,s=0){const a=o(e.base.painted),c=o(e.base.lifeRing),f=o(e.redStripe),d=o(e.base.ironBlack),l=o(e.base.steel),p=n[0]-t[0],m=n[1]-t[1],h=Math.hypot(p,m)||1,r=p/h,i=m/h,u=r0(t[0],t[1]),w=r0(n[0],n[1]);ce(d,t[0],t[1],r,i,-.21,.21,-.19,.19,u-.12,u+.08),ce(a,t[0],t[1],r,i,-.19,.19,-.17,.17,u+.08,u+1.04),ce(c,t[0],t[1],r,i,-.2,.2,-.18,.18,u+1.04,u+1.12),S0(l,a0(t[0]-i*.17,u+.95,t[1]+r*.17),a0(t[0]-i*.25,u+.95,t[1]+r*.25),.075,.068,8);const x=-i,g=r,v=.21,y=a0(t[0]+x*v+r*.05,u+.95,t[1]+g*v+i*.05),M=a0(n[0]+x*v-r*.02,w+.95,n[1]+g*v-i*.02),P=y.distanceTo(M);if(s>0){const E=t[0]+x*v,D=u+.95,I=t[1]+g*v,T=s*Math.PI/180,A=Math.cos(T),C=Math.sin(T),G=(W,q,_)=>[E+r*(W*A-q*C)+x*_,D+W*C+q*A,I+i*(W*A-q*C)+g*_];ao(f,[G(-.04,-.045,-.024),G(P,-.045,-.024),G(P,-.045,.024),G(-.04,-.045,.024)],[G(-.04,.045,-.024),G(P,.045,-.024),G(P,.045,.024),G(-.04,.045,.024)])}else{const E=(y.x+M.x)*.5,D=(y.z+M.z)*.5,I=(y.y+M.y)*.5;ce(f,E,D,r,i,-P*.5,P*.5,-.024,.024,I-.045,I+.045)}const z=n[0]+x*v,b=n[1]+g*v,S=r0(z,b);ce(l,z,b,r,i,-.11,.11,-.11,.11,S-.1,S+.025),ce(c,z,b,r,i,-.04,.04,-.04,.04,S+.025,S+.91),S0(c,a0(z,S+.9,b),a0(z+x*.075,S+1.03,b+g*.075),.018,.014,6),S0(c,a0(z,S+.9,b),a0(z-x*.075,S+1.03,b-g*.075),.018,.014,6),ce(d,z,b,r,i,-.09,-.04,-.04,.04,S+.52,S+.64)}function L3(e,o,t){const n=o(e.carPaint),s=o(e.carGlass),a=o(e.tyre),c=o(e.base.steel),f=o(e.base.ironBlack),d=o(e.base.ceramicWhite),l=o(e.base.lifeRing),p=t.length,m=t.width,h=t.height,r=Math.cos(t.angle),i=Math.sin(t.angle),u=-i,w=r,x=p*.31,g=r0(t.x-r*x,t.z-i*x),v=r0(t.x+r*x,t.z+i*x),y=L0=>l0(g,v,L0/(2*x)+.5),M=(L0,h0,j0)=>[t.x+r*L0+u*j0,y(L0)+h0,t.z+i*L0+w*j0],P=(L0,h0,j0,H0,bt)=>[M(L0,bt,j0),M(h0,bt,j0),M(h0,bt,H0),M(L0,bt,H0)],z=(L0,h0)=>{const j0=h0[0].length;for(let bt=0;bt+1<h0.length;bt++){const ct=h0[bt],Gt=h0[bt+1];for(let Nt=0;Nt<j0;Nt++){const et=(Nt+1)%j0;L0.quad(Gt[Nt],ct[Nt],ct[et],Gt[et])}}const H0=(bt,ct)=>{let Gt=0,Nt=0,et=0;for(const X of bt)Gt+=X[0],Nt+=X[1],et+=X[2];const T0=[Gt/j0,Nt/j0,et/j0],b0=ct?[r,0,i]:[-r,0,-i],N=L0.vertex(T0,b0,0,0);for(let X=0;X<j0;X++){const s0=(X+1)%j0,u0=L0.vertex(bt[X],b0,0,0),z0=L0.vertex(bt[s0],b0,0,0);ct?L0.tri(N,u0,z0):L0.tri(N,z0,u0)}};H0(h0[0],!1),H0(h0[h0.length-1],!0)},b=(L0,h0,j0,H0,bt,ct,Gt,Nt,et,T0,b0)=>[M(L0,h0,-j0),M(L0,H0,-bt),M(L0,ct,-Gt),M(L0,Nt,-et),M(L0,T0,-b0),M(L0,T0,b0),M(L0,Nt,et),M(L0,ct,Gt),M(L0,H0,bt),M(L0,h0,j0)],S=h>1.53,E=h<=1.47,D=S?.325:.295,I=.195,T=m*.5,A=p*.5,C=S?.24:.21,G=S?.92:.82,W=S?.85:.75,q=S?.67:.58,_=S?.91:E?.84:.79;for(const L0 of[-1,1]){const h0=L0*x,j0=y(h0)+D;for(const H0 of[-1,1]){const bt=H0*(T-.022),ct=bt-H0*I,Gt=a0(t.x+r*h0+u*ct,j0,t.z+i*h0+w*ct),Nt=a0(t.x+r*h0+u*bt,j0,t.z+i*h0+w*bt);S0(a,Gt,Nt,D,D,14);const et=bt+H0*.012,T0=ct-H0*.03;S0(f,a0(t.x+r*h0+u*T0,j0+.02,t.z+i*h0+w*T0),a0(t.x+r*h0+u*et,j0+.02,t.z+i*h0+w*et),D*1.12,D*1.07,10);const b0=a0(t.x+r*h0+u*(bt-H0*.008),j0,t.z+i*h0+w*(bt-H0*.008)),N=a0(t.x+r*h0+u*(bt+H0*.014),j0,t.z+i*h0+w*(bt+H0*.014));S0(c,b0,N,D*.66,D*.58,12);const X=a0(t.x+r*h0+u*(bt+H0*.02),j0,t.z+i*h0+w*(bt+H0*.02));S0(f,N,X,D*.22,D*.17,8)}}ao(f,P(-A+.14,A-.14,-T+.16,T-.16,C-.04),P(-A+.1,A-.1,-T+.11,T-.11,C+.09)),n.seed=t.seed;const j=A*.44,F=E||S?-A+.24:-A*.66,B=l0(j,A-.18,.52),U=[b(-A,C+.08,T*.68,C+.14,T*.78,.55,T*.82,_-.08,T*.76,_-.04,T*.58),b(-A+.14,C+.02,T*.84,C+.08,T*.94,.57,T*.97,_-.02,T*.9,_,T*.74),b(F,C,T*.9,C+.06,T*.98,.58,T,G-.03,T*.93,G+.01,T*.78),b(l0(F,j,.5),C,T*.91,C+.06,T*.98,.57,T,G-.03,T*.93,G+.01,T*.78),b(j,C,T*.9,C+.06,T*.98,.56,T,W,T*.92,W+.045,T*.68),b(B,C+.01,T*.88,C+.07,T*.96,.52,T*.98,l0(W,q,.44),T*.88,l0(W,q,.4)+.035,T*.64),b(A-.16,C+.03,T*.8,C+.09,T*.9,.47,T*.92,q+.02,T*.82,q+.045,T*.58),b(A,C+.07,T*.62,C+.12,T*.72,.42,T*.76,q-.04,T*.68,q-.02,T*.48)];z(n,U);const t0=A*.1,O=S?-A+.3:E?-A+.36:-A*.48,K=l0(O,t0,.52),c0=S?-A+.1:E?-A+.14:-A*.66,y0=j-.02,d0=T*.89,Z0=T*.71,$0=T*.54,It=h-.05;ao(s,P(c0,y0,-d0,d0,G-.02),P(O,t0,-Z0,Z0,It));const zt=(L0,h0,j0,H0,bt)=>[M(L0,h0-.015,-H0),M(L0,h0,-H0*.96),M(L0,j0,-bt),M(L0,j0,bt),M(L0,h0,H0*.96),M(L0,h0-.015,H0)];z(n,[zt(O-.03,It-.01,h-.032,Z0+.01,$0),zt(O+.16,It+.005,h-.006,Z0+.015,$0+.02),zt(K,It+.01,h+.004,Z0+.015,$0+.02),zt(t0-.14,It+.004,h-.01,Z0+.012,$0+.01),zt(t0+.03,It-.014,h-.038,Z0+.006,$0*.95)]);for(const L0 of[-1,1]){const h0=L0*(d0+.006),j0=L0*(Z0+.006);S0(n,a0(...M(y0,G-.01,h0)),a0(...M(t0,It,j0)),.034,.028,6);const H0=l0(O,t0,.5);S0(f,a0(...M(H0,G-.01,h0)),a0(...M(H0,It,j0)),.032,.028,6),S0(n,a0(...M(c0+.04,G-.01,h0)),a0(...M(O+.03,It,j0)),.052,.042,6);const bt=j-.16,ct=a0(...M(bt,G+.01,L0*(T*.92))),Gt=a0(...M(bt-.03,G+.045,L0*(T+.1)));S0(f,ct,Gt,.016,.014,5),ao(n,P(bt-.08,bt+.02,L0*(T+.03),L0*(T+.14),G+.015),P(bt-.06,bt+.01,L0*(T+.045),L0*(T+.125),G+.095))}ao(f,P(A-.08,A-.002,-.44,.44,C+.07),P(A-.09,A+.004,-.4,.4,C+.17)),ao(f,P(A-.08,A+.005,-.34,.34,q-.15),P(A-.1,A-.008,-.31,.31,q-.06));for(const L0 of[-1,1]){const h0=L0*.34,j0=L0*(T*.79),H0=L0*(T*.965),bt=Math.min(h0,j0),ct=Math.max(h0,j0),Gt=q-.135,Nt=q-.05;ao(f,P(A-.1,A+.002,bt,ct,Gt-.012),P(A-.12,A-.012,bt,ct,Nt+.012));const et=L0>0?[M(A+.01,Gt,h0),M(A-.04,Gt+.01,j0)]:[M(A-.04,Gt+.01,j0),M(A+.01,Gt,h0)],T0=L0>0?[M(A-.01,Nt,h0),M(A-.065,Nt+.015,j0)]:[M(A-.065,Nt+.015,j0),M(A-.01,Nt,h0)];d.quad(et[1],et[0],T0[0],T0[1]);const b0=M(A-.04,Gt+.01,j0),N=M(A-.22,Gt+.04,H0),X=M(A-.065,Nt+.015,j0),s0=M(A-.25,Nt+.045,H0);L0>0?d.quad(N,b0,X,s0):d.quad(b0,N,s0,X);const u0=L0*(T*.84),z0=L0*(T*.985),v0=_-.19,P0=_-.095,D0=M(-A-.008,v0,h0),G0=M(-A+.045,v0+.01,u0),q0=M(-A+.012,P0,h0),N0=M(-A+.065,P0+.01,u0);L0>0?l.quad(D0,G0,N0,q0):l.quad(G0,D0,q0,N0);const ft=M(-A+.23,v0+.025,z0),Y0=M(-A+.24,P0+.025,z0);L0>0?l.quad(G0,ft,Y0,N0):l.quad(ft,G0,N0,Y0)}ao(f,P(-A-.002,-A+.09,-T*.62,T*.62,C+.07),P(-A+.008,-A+.1,-T*.66,T*.66,C+.16)),ao(d,P(A-.025,A+.01,-.23,.23,C+.15),P(A-.03,A+.008,-.23,.23,C+.245)),ao(d,P(-A-.01,-A+.025,-.23,.23,C+.19),P(-A-.008,-A+.03,-.23,.23,C+.285))}function E1(e,o,t,n,s,a,c,f,d,l,p){const m=t(e),h=t(o.base.ironBlack),r=t(o.tyre),i=-c,u=a,w=p??r0(n,s),x=f*.5,g=d*.5;for(const y of[-1,1])for(const M of[-1,1]){const P=n+a*y*(x-.16)+i*M*(g-.16),z=s+c*y*(x-.16)+u*M*(g-.16);S0(r,a0(P-a*.03,w+.1,z-c*.03),a0(P+a*.03,w+.1,z+c*.03),.1,.1,8)}const v=(y,M,P)=>[n+a*y+i*P,w+M,s+c*y+u*P];ao(m,[v(-x+.07,.18,-g+.07),v(x-.07,.18,-g+.07),v(x-.07,.18,g-.07),v(-x+.07,.18,g-.07)],[v(-x+.02,l-.16,-g+.02),v(x-.02,l-.16,-g+.02),v(x-.02,l-.16,g-.02),v(-x+.02,l-.16,g-.02)]),ce(m,n,s,a,c,-x-.02,x+.02,-g-.02,g+.02,w+l-.16,w+l-.08),ao(m,[v(-x,l-.08,-g),v(x,l-.08,-g),v(x,l-.08,g),v(-x,l-.08,g)],[v(-x+.1,l,-g+.08),v(x-.1,l,-g+.08),v(x-.1,l,g-.08),v(-x+.1,l,g-.08)]);for(const y of[-1,1])S0(h,a0(n+a*y*(x-.02),w+l*.56,s+c*y*(x-.02)),a0(n+a*y*(x+.07),w+l*.56,s+c*y*(x+.07)),.032,.028,6);ce(h,n,s,a,c,-x*.6,x*.6,g+.01,g+.05,w+l-.14,w+l-.1)}function j3(e,o,t,n,s,a){const c=o(e.greenIgloo),f=o(e.base.ironBlack),d=o(e.base.steel),l=r0(t,n);S0(f,a0(t,l-.08,n),a0(t,l+.1,n),.74,.72,12);const p=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let i=0;i+1<p.length;i++)S0(c,a0(t,l+p[i][0],n),a0(t,l+p[i+1][0],n),p[i][1],p[i+1][1],12);S0(d,a0(t,l+1.63,n),a0(t,l+1.78,n),.06,.04,8);const m=Math.hypot(s,a)||1,h=s/m,r=a/m;S0(f,a0(t+h*.56,l+1.16,n+r*.56),a0(t+h*.69,l+1.2,n+r*.69),.14,.13,10)}function F3(e,o,t,n,s,a){const c=o(e.base.timberBench),f=o(e.base.ironBlack),d=r0(t,n),l=Math.hypot(s,a)||1,p=s/l,h=a/l,r=-p,i=1.55;for(let u=0;u<4;u++){const w=-.15+u*.105;ce(c,t,n,h,r,-i*.5,i*.5,w-.044,w+.044,d+.425,d+.458)}for(let u=0;u<3;u++){const w=-.22-u*.025,x=d+.54+u*.115;ce(c,t,n,h,r,-i*.5,i*.5,w-.016,w+.016,x,x+.088)}for(const u of[-i*.5+.14,i*.5-.14])ce(f,t,n,h,r,u-.024,u+.024,.15,.2,d-.08,d+.44),ce(f,t,n,h,r,u-.024,u+.024,-.25,-.2,d-.08,d+.86),ce(f,t,n,h,r,u-.02,u+.02,-.22,.19,d+.39,d+.43),ce(f,t,n,h,r,u-.022,u+.022,-.22,.18,d+.61,d+.645),ce(f,t,n,h,r,u-.018,u+.018,.14,.18,d+.43,d+.62)}function B3(e,o,t,n,s,a){const c=o(e.base.steel),f=o(e.base.ceramicWhite),d=o(e.base.ironBlack),l=o(e.carGlass),p=r0(t,n),m=Math.hypot(s,a)||1,h=s/m,r=a/m,i=r,u=-h,w=3.25;S0(c,a0(t,p-.15,n),a0(t,p+w,n),.042,.036,10);const x=p+.84,g=p+2.28;ce(c,t,n,i,u,-.37,.37,.04,.072,x-.02,g+.02),ce(f,t,n,i,u,-.34,.34,.072,.08,x,g),ce(f,t,n,i,u,-.34,.34,.032,.04,x,g),ce(d,t,n,i,u,-.055,.055,.02,.14,p+2.7,p+2.79);const v=p+w;S0(d,a0(t,v-.02,n),a0(t+h*.42,v+.13,n+r*.42),.034,.028,6);const y=t+h*.44,M=n+r*.44,P=v+.14,z=(b,S,E)=>[y+i*b+h*E,P+S+E*.3,M+u*b+r*E];ao(d,[z(-.14,-.025,-.34),z(.14,-.025,-.34),z(.14,-.025,.34),z(-.14,-.025,.34)],[z(-.14,.025,-.34),z(.14,.025,-.34),z(.14,.025,.34),z(-.14,.025,.34)]),ao(l,[z(-.12,.025,-.31),z(.12,.025,-.31),z(.12,.025,.31),z(-.12,.025,.31)],[z(-.12,.034,-.31),z(.12,.034,-.31),z(.12,.034,.31),z(-.12,.034,.31)]),ao(f,[z(-.1,-.034,.02),z(.1,-.034,.02),z(.1,-.034,.3),z(-.1,-.034,.3)],[z(-.1,-.024,.02),z(.1,-.024,.02),z(.1,-.024,.3),z(-.1,-.024,.3)])}function N3(e,o,t,n,s,a){const c=o(e.base.steel),f=o(e.disabledBlue),d=o(e.base.ceramicWhite),l=r0(t,n),p=Math.hypot(s,a)||1,m=s/p,r=a/p,i=-m,u=2.15;S0(c,a0(t,l-.14,n),a0(t,l+u,n),.032,.03,8);const w=l+u-.48,x=l+u;ce(c,t,n,r,i,-.24,.24,.025,.042,w,x),ce(f,t,n,r,i,-.23,.23,.042,.05,w+.01,x-.01);const g=.05,v=.055;ce(d,t,n,r,i,-.215,.215,g,v,x-.036,x-.018),ce(d,t,n,r,i,-.215,.215,g,v,w+.018,w+.036),ce(d,t,n,r,i,-.215,-.197,g,v,w+.036,x-.036),ce(d,t,n,r,i,.197,.215,g,v,w+.036,x-.036);const y=(w+x)*.5;ce(d,t,n,r,i,-.045,.005,g,v,y+.095,y+.145),ce(d,t,n,r,i,-.035,0,g,v,y-.015,y+.085),ce(d,t,n,r,i,-.035,.08,g,v,y-.025,y+.008),ce(d,t,n,r,i,.06,.095,g,v,y-.115,y-.015),ce(d,t,n,r,i,-.115,.035,g,v,y-.13,y-.105),ce(d,t,n,r,i,-.12,-.095,g,v,y-.11,y-.02)}function V3(e,o){var l;const t=lt(39601),n=o(e.base.bark),s=o(e.base.palmBark),a=o(e.base.timberGreen),c=o(e.base.foliageCore),f=o(e.leaf),d=ra(t,.55,(p,m,h,r,i)=>S0(n,p,m,h,r,i),(p,m,h,r,i,u,w)=>v1(f,p,m,h,r,i,u,w));{const[p,m]=H1,h=.16;Yc(c,f,t,p,m,4.45,.85,.78,36,h,.14,.4);const r=ls.island.tallPalm;rs(s,a,f,t,r.x,r.z,r.height,18);const i=ls.island.euphorbia;q3(n,a,t,i.x,i.z,i.height,h);for(const u of ls.island.plants){const[w,x]=u.at;A1(s,a,f,t,w,x,u.scale,h)}for(const[u,w,x]of[[p+1.55,m-1.25,.95],[p-1.35,m+1.85,.85],[p+2,m+.15,.8]])T1(n,f,t,u,w,x,h)}{const p=ls.centreRowPalms.items,m=[9.6,10.6,9.1,11,8.6,10.1];for(let M=0;M<i1.length;M++){const[P,z]=i1[M],b=(l=p[M])==null?void 0:l.at,S=Number.isFinite(P)?P:b?b[0]:-80,E=Number.isFinite(z)?z:b?b[1]:-30;rs(s,a,f,t,S,E,m[M%m.length],16)}const h=zn.junctionLawn,[r,i]=be(h.pollardedTree.s,h.pollardedTree.o);G3(n,t,r,i);const[u,w]=be(h.featheryTree.s,h.featheryTree.o);xs(n,f,t,u,w,6.4,2.8,.34,.72,.2,5);const[x,g]=be(h.birdOfParadise.s,h.birdOfParadise.o);Ea(a,f,t,x,g,.85);const[v,y]=zn.junctionLantern.at;Xc(e,o,v,y,zn.junctionLantern.height,.1);for(const M of ls.westStripTrees.items){const[P,z]=M.at,b=Oc(P,z);M.kind==="palm"?rs(s,a,f,t,P,z,9.4*M.scale,16,b):xs(n,f,t,P,z,5.8*M.scale,2.5*M.scale,.26,.64,.19,4,b)}for(const[M,P]of[[10,24],[32,46],[54,68],[82,95]])Wn(c,n,f,t,[ds(M,3.65),ds(P,3.65)],.55,.65,!1,0,.16,.38,Oc)}{const p=o(e.plaster),m=o(e.base.timberDark),h=o(e.base.ironBlack),r=-42.75,i=-41.25,u=6.95,[w,x]=He(0,0),[g,v]=He(0,-1),y=Math.hypot(g-w,v-x)||1,M=(g-w)/y,P=(v-x)/y,z=(C,G)=>{const W=Math.abs(G-C),_=Math.max(2,Math.round(W/1.32)+1);for(let j=0;j<_;j++){const F=_>1?j/(_-1):.5,B=l0(C,G,F),U=j===0||j===_-1,t0=U?0:k(t,-.16,.22),[O,K]=He(B,u+t0),c0=5.05+.58*Math.sin(B*.14+.5)+.34*Math.cos(B*.33)+k(t,-.32,.38),y0=Math.max(4.2,Math.min(6.2,c0)),d0=U?k(t,.85,.92):k(t,.88,1.15);W3(c,f,t,O,K,y0,d0,M,P)}};z(-98,r-1.05),z(i+1.05,-6);{const C=He(r,u),G=He(i,u),W=G[0]-C[0],q=G[1]-C[1],_=Math.hypot(W,q)||1,j=W/_,F=q/_,B=He((r+i)*.5,u),U=r0(B[0],B[1]);for(const O of[r-.18,i+.18]){const[K,c0]=He(O,u-.1),y0=r0(K,c0);ce(p,K,c0,j,F,-.18,.18,-.2,.2,y0-.16,y0+2.28),ce(p,K,c0,j,F,-.22,.22,-.24,.24,y0+2.28,y0+2.36)}const t0=9;for(let O=0;O<t0;O++){const K=l0(-_*.48,_*.48,O/t0),c0=l0(-_*.48,_*.48,(O+.86)/t0);ce(m,B[0],B[1],j,F,K,c0,-.028,.028,U+.05,U+2.02)}ce(m,B[0],B[1],j,F,-_*.49,_*.49,-.045,.045,U+.35,U+.47),ce(m,B[0],B[1],j,F,-_*.49,_*.49,-.045,.045,U+1.56,U+1.68),ce(h,B[0],B[1],j,F,_*.34,_*.46,-.06,.06,U+1.02,U+1.12)}const b=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[C,G,W,q]of b)_3(n,f,t,C,G,W,q,.34);for(const C of ls.eastRoadTrees.items.slice(0,4)){const[G,W]=C.at;xs(n,f,t,G,W,9.2*C.scale,3.1*C.scale,.22,.52,.24,5)}const[S,E]=[-100.4,-70.6];rs(s,a,f,t,S,E,11.2,18,r0(S,E)+.195);const[D,I]=He(2.6,-5.6),[T,A]=He(8.2,-4.4);rs(s,a,f,t,D,I,11.8,18),rs(s,a,f,t,T,A,10.6,16)}{const p=ho.parterre.corners,[m,h,r,i]=p,u=(m[0]+h[0]+r[0]+i[0])/4,w=(m[1]+h[1]+r[1]+i[1])/4,x=h[0]-m[0],g=h[1]-m[1],v=Math.hypot(x,g)||1,y=x/v,M=g/v,P=i[0]-m[0],z=i[1]-m[1],b=Math.hypot(P,z)||1,S=P/b,E=z/b,D=v*.5,I=b*.5,T=(T0,b0)=>[u+y*T0+S*b0,w+M*T0+E*b0],A=ho.parterre.hedge.inset,C=D-A,G=I-A;Wn(c,n,f,t,[T(-C,-G),T(C,-G),T(C,G),T(-C,G)],.55,.65,!0,.04,.14,.36);const[W,q]=ho.parterre.fountain.centre;Yc(c,f,t,W,q,ho.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const T0 of[-1,1])for(const b0 of[-1,1]){const N=[T(T0*(C-1.15),b0*(G-1.25)),T(T0*.9,b0*(G-1.25)),T(T0*.9,b0*3.8),T(T0*(C-1.15),b0*1.6)];Wn(c,n,f,t,N,.32,.44,!0,.04,.14,.38);const[X,s0]=T(T0*(C-2),b0*(G-2.3));d.shrub(a0(X,r0(X,s0)-.1,s0),T0*2+b0,.52,.55,1.68)}const[_,j]=ho.parterre.nwCorner.topiaryAt,F=r0(_,j);S0(n,a0(_,F-.14,j),a0(_,F+.55,j),.13,.1,8),S0(c,a0(_,F+.42,j),a0(_,F+1.38,j),.56,.54,12);for(let T0=0;T0<18;T0++){const b0=T0/18*Math.PI*2,N=F+.48+T0%3*.32;K1(n,f,t,a0(_,N,j),a0(Math.cos(b0),.25,Math.sin(b0)).normalize(),.52,.22,.12,4,.12,.34)}const[B,U]=ho.parterre.nwCorner.yuccaAt;T1(n,f,t,B,U,.72);const t0=.18;Wn(c,n,f,t,[[-59.2,31.6],[-56,33.1],[-51.4,33.6],[-47,31.4]],.58,.64,!1,t0,.14,.38);for(const T0 of ls.southEnd.plants){const[b0,N]=T0.at;T0.kind==="norfolk_pine"?R3(n,f,t,b0,N,13.5):T0.kind==="fan_palm"?A1(s,a,f,t,b0,N,T0.scale,t0):T0.kind==="bird_of_paradise"?Ea(a,f,t,b0,N,T0.scale,t0):rs(s,a,f,t,b0,N,9.2*T0.scale,16,r0(b0,N)+t0)}T1(n,f,t,-52.6,34.8,.85,.08),T1(n,f,t,-47.2,32.4,.78,t0);const O=ho.courtyard;xs(n,f,t,O.shadeTree.at[0],O.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),rs(s,a,f,t,O.officePalm.at[0],O.officePalm.at[1],10.6,16);for(const T0 of O.southPalms)A1(s,a,f,t,T0.at[0],T0.at[1],T0.scale);const[K,c0]=Le.binYard.front,y0=c0[0]-K[0],d0=c0[1]-K[1],Z0=Math.hypot(y0,d0)||1,$0=y0/Z0,It=d0/Z0,zt=-.8547,L0=.5191,h0=(T0,b0)=>[K[0]+$0*T0+zt*b0,K[1]+It*T0+L0*b0],j0=r0((K[0]+c0[0])*.5,(K[1]+c0[1])*.5),H0=j0+2.72;for(const[T0,b0]of[[3.75,.34],[10.4,-.32]]){const[N,X]=h0(T0,b0),[s0,u0]=h0(T0+.15,b0*.6),[z0,v0]=h0(T0+.3,.02),P0=a0(N,r0(N,X)-.16,X),D0=a0(s0,j0+1.35,u0),G0=a0(z0,H0+.12,v0);S0(n,P0,D0,.09,.068,7),S0(n,D0,G0,.068,.052,6)}{const[b0,N]=h0(.25,.04);let X=a0(b0,H0+.12,N);for(let s0=1;s0<=12;s0++){const u0=l0(.25,13.85,s0/12),[z0,v0]=h0(u0,.05+.08*Math.sin(u0*1.1)),P0=a0(z0,H0+.12+.07*Math.cos(u0*1.4),v0);S0(n,X,P0,.044,.036,5),X=P0}}const bt=34;for(let T0=0;T0<bt;T0++){const b0=T0/(bt-1),N=l0(.28,13.82,b0),[X,s0]=h0(N,.1+.08*Math.sin(N*1.35)),u0=Math.exp(-Math.pow((N-4.8)/2.6,2))*.14,z0=.82+.16*Math.sin(N*.85+.3)+.11*Math.cos(N*1.95-.6)+u0+k(t,-.06,.06),v0=Math.max(.65,Math.min(1.15,z0)),P0=k(t,.48,.68),D0=a0(X,H0+v0*.44,s0);for(let q0=0;q0<8;q0++){const N0=q0*2.39996+t()*.5,ft=k(t,-.25,.8),Y0=Math.cos(ft),rt=a0(Math.cos(N0)*Y0,Math.sin(ft),Math.sin(N0)*Y0),dt=D0.clone().add(a0($0*k(t,-.24,.24)+zt*k(t,-.22,.28),k(t,-v0*.28,v0*.28),It*k(t,-.24,.24)+L0*k(t,-.22,.28))),V0=k(t,.32,.42);oo(f,dt,rt,V0,V0*k(t,.72,.9),k(t,-1.2,1.2),V0*.12,k(t,.25,.5))}for(let q0=0;q0<18;q0++){const N0=q0*2.39996+t()*.45,ft=k(t,-.1,.95),Y0=Math.cos(ft),rt=a0(Math.cos(N0)*Y0,Math.sin(ft),Math.sin(N0)*Y0),dt=$0*Math.cos(N0)*.34,V0=It*Math.cos(N0)*.34,at=k(t,-.34,P0*.78),St=k(t,.04,v0*.88),_t=a0(X+dt+zt*at,H0+St,s0+V0+L0*at),Wt=q0%4===0,Et=k(t,.28,.42);oo(f,_t,rt,Et,Et*k(t,.68,.88),k(t,-1.3,1.3),Et*.14,Wt?k(t,1.05,1.45):k(t,.25,.65))}const G0=.44+.08*Math.sin(N*1.4+.9)+k(t,-.05,.06);for(let q0=0;q0<8;q0++){const N0=(q0+k(t,.05,.95))/8,ft=-N0*G0,Y0=l0(.38,.16,N0)+k(t,-.06,.08),rt=k(t,-.26,.26),dt=a0(X+$0*rt+zt*Y0,H0+.12+ft,s0+It*rt+L0*Y0),V0=a0(zt*k(t,.32,.78)+$0*k(t,-.42,.42),k(t,-.95,-.25),L0*k(t,.32,.78)+It*k(t,-.42,.42)),at=q0%4===1,St=k(t,.28,.4);oo(f,dt,V0,St,St*k(t,.64,.84),k(t,-1.1,1.1),St*.14,at?k(t,1.05,1.45):k(t,.25,.62))}for(let q0=0;q0<4;q0++){const N0=(q0+.5)/4,ft=a0(X-zt*k(t,.18,.36)+$0*k(t,-.22,.22),H0+.14-N0*.36,s0-L0*k(t,.18,.36)+It*k(t,-.22,.22)),Y0=a0(-zt*.55+$0*k(t,-.35,.35),k(t,-.75,.15),-L0*.55+It*k(t,-.35,.35)),rt=q0===0,dt=k(t,.28,.38);oo(f,ft,Y0,dt,dt*.72,k(t,-1,1),dt*.12,rt?k(t,1.08,1.42):k(t,.25,.58))}}const ct=Le.binStoreDetails.front.shrub;Wn(c,n,f,t,[h0(ct.from,.48),h0(ct.to,.48)],ct.depth,ct.height,!1,0,.12,.34);const Gt=Le.binStoreDetails.front.planter,[Nt,et]=h0(Gt.t,.375);d.shrub(a0(Nt,j0+.42,et),9.1,Gt.plantHeight,.42,1.24)}{const[p,m]=lo.barriers;Kc(e,o,p.pivot,p.restPost,0),p.bollard&&Zc(e,o,p.bollard[0],p.bollard[1],.87),Kc(e,o,m.pivot,m.restPost,68);const[h,r]=bo.lantern.at;Xc(e,o,h,r,3.55,.05);{const et=bo.juanGrisMouth.planter,[T0,b0]=et.at,N=r0(T0,b0);d.climber(a0(T0,N+et.height-.12,b0),a0(T0-.15,N+1.05,b0-.1),a0(T0-.42,N+1.78,b0-.2),1.26);for(let X=0;X<14;X++){const s0=X/14,u0=a0(T0-s0*.45+k(t,-.18,.18),N+et.height+.18+s0*1.15,b0-s0*.2+k(t,-.12,.18)),z0=a0(k(t,-.6,.6),k(t,-.35,.75),k(t,.2,.9)),v0=X%3===0,P0=k(t,.24,.36);oo(f,u0,z0,P0,P0*.72,k(t,-1.1,1.1),.04,v0?k(t,1.06,1.44):k(t,.26,.6))}}{xs(n,f,t,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const et=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[T0,b0]=bo.juanGrisMouth.plaque.face;for(let X=0;X+1<et.length;X++){const s0=et[X],u0=et[X+1],z0=4;for(let v0=0;v0<z0;v0++){const P0=(v0+.5)/z0,D0=l0(s0[0],u0[0],P0)-T0*.14,G0=l0(s0[1],u0[1],P0)-b0*.14,q0=r0(D0,G0)+1.94;for(let N0=0;N0<10;N0++){const ft=N0%3===0,Y0=a0(D0+k(t,-.35,.35)+T0*k(t,-.25,.28),q0+k(t,-.22,.52),G0+k(t,-.35,.35)+b0*k(t,-.25,.28)),rt=a0(T0*k(t,-.2,.85)+k(t,-.4,.4),k(t,-.45,.85),b0*k(t,-.2,.85)+k(t,-.4,.4)),dt=k(t,.28,.42);oo(f,Y0,rt,dt,dt*.74,k(t,-1.2,1.2),dt*.12,ft?k(t,1.05,1.45):k(t,.24,.62))}}}const N=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[X,s0,u0]of N)rs(s,a,f,t,X,s0,u0,16);xs(n,f,t,-118.2,-66,4.9,2.2,.22,.56,.18,5),xs(n,f,t,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const i=.195,u=.22;for(const et of bo.planting){const[T0,b0]=et.at;et.kind==="bird_of_paradise"?Ea(a,f,t,T0,b0,et.scale,i):et.kind==="cycad"?A1(s,a,f,t,T0,b0,et.scale*.65,i):et.kind==="feathery_tree"?xs(n,f,t,T0,b0,5.4*et.scale,2.3*et.scale,.32,.68,.17,4,r0(T0,b0)+i):et.kind==="bougainvillea"&&d.shrub(a0(T0,r0(T0,b0)+u-.04,b0),T0,1.2*et.scale,.85*et.scale,1.28)}for(const et of br)L3(e,o,et);const[w,x]=lo.southRow.points,g=Qt(w,[x[0]-w[0],x[1]-w[1]]),[v,y]=Q(g,6.35,2.05);N3(e,o,v,y,-g.cx,-g.cz);const[M,P]=Q(g,1.45,2.05);Zc(e,o,M,P,.87);const[z,b]=ho.parterre.nwCorner.benchAt;F3(e,o,z,b,-.85,.52);const[S,E]=ho.parterre.nwCorner.signAt;B3(e,o,S,E,-.52,-.85);const[D,I]=Le.binYard.front,T=I[0]-D[0],A=I[1]-D[1],C=Math.hypot(T,A)||1,G=T/C,W=A/C,q=Le.frame.east,_=r0((D[0]+I[0])*.5,(D[1]+I[1])*.5)+.02,j=Le.binStoreDetails.containers,[F,B,U]=j.size;for(let et=0;et<j.count;et++){const T0=l0(j.from,j.to,et/Math.max(1,j.count-1)),b0=D[0]+G*T0+q[0]*j.inward,N=D[1]+W*T0+q[1]*j.inward;E1(e.yellowBin,e,o,b0,N,G,W,F,B,U,_)}{const et=o(e.base.ironBlack),T0=o(e.base.ceramicWhite),b0=Le.binStoreDetails.inside.lantern,N=-11.5+b0.fromNorthWall,[X,s0]=He(N,-.14),[u0,z0]=He(N,-.14-b0.out),v0=Math.min(_+b0.y,_+2.35);ce(et,X,s0,G,W,-.05,.05,-.02,.02,v0-.34,v0+.08),S0(et,a0(X,v0,s0),a0(u0,v0,z0),.018,.016,6),S0(et,a0(X,v0-.3,s0),a0(l0(X,u0,.72),v0,l0(s0,z0,.72)),.013,.012,5),S0(et,a0(u0,v0,z0),a0(u0,v0+.08,z0),.04,.1,6),S0(T0,a0(u0,v0+.08,z0),a0(u0,v0+.32,z0),.1,.15,6),S0(et,a0(u0,v0+.32,z0),a0(u0,v0+.48,z0),.19,.02,6)}const t0=[-34.24,9.81],O=[-5.33,43.75],K=Math.hypot(O[0]-t0[0],O[1]-t0[1])||1,c0=(O[0]-t0[0])/K,y0=(O[1]-t0[1])/K,d0=-y0,Z0=c0,$0=(et,T0)=>[t0[0]+c0*et+d0*T0,t0[1]+y0*et+Z0*T0];for(const et of[17.4,19.3]){const[T0,b0]=$0(et,1.05);j3(e,o,T0,b0,d0,Z0)}const[It,zt]=$0(21.4,1);E1(e.disabledBlue,e,o,It,zt,c0,y0,1.32,1.04,1.44);const[L0,h0]=$0(23.1,1);E1(e.yellowBin,e,o,L0,h0,c0,y0,1.32,1.04,1.44);const[j0,H0,bt]=Qn.containers.size,ct=Math.atan2(49.6-48.9,-6.6- -8),Gt=Math.cos(ct),Nt=Math.sin(ct);for(const[et,T0]of Qn.containers.centres)E1(e.greyBin,e,o,et,T0,Gt,Nt,j0,H0,bt);{const[et,T0]=ja,b0=r0(et,T0),N=o(e.blueBollard),X=o(e.base.ironBlack);S0(X,a0(et,b0-.14,T0),a0(et,b0+.04,T0),.155,.148,14),S0(N,a0(et,b0+.02,T0),a0(et,b0+.72,T0),.14,.14,14),S0(N,a0(et,b0+.72,T0),a0(et,b0+.78,T0),.14,.095,14)}}}function U3(e,o){const t=new go;t.name="X3";const n=C3(e),s=new Map;function a(c){let f=s.get(c);return f||(f=new Bt,s.set(c,f)),f}I3(n,a,o),A3(n,a),V3(n,a);for(const[c,f]of s){if(f.vertexCount===0)continue;const d=new $t(f.build(),c);d.receiveShadow=!0,d.castShadow=c!==o&&c!==n.asphalt&&c!==n.asphaltStripe&&c!==n.disabledBlue&&c!==n.laneConcrete&&c!==n.gravel,d.name="X3-"+(c.name||"mesh"),t.add(d)}return t}function H3(e,o){const t=lt(2446),n=o(e.bark),s=o(Tt({key:"e1-garden",params:{side:qo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),a=ra(t,.65,(h,r,i,u,w)=>S0(n,h,r,i,u,w),(h,r,i,u,w,x,g)=>{const v=new o0(-Math.sin(r),0,Math.cos(r)).multiplyScalar(u*.5),y=h.clone().add(new o0(Math.cos(r)*i,w-x,Math.sin(r)*i)),M=h.clone().lerp(y,.48);M.y+=x*.26,s.seed=g,s.quad(we(h),we(M.clone().add(v)),we(y),we(M.sub(v)))}),{pollardedTree:c,floweringShrub:f,lantern:d}=zn.furtherNorthLawn,l=qt(c.s,c.o,oe+1.78);S0(n,qt(c.s,c.o,oe),l,.21,.16,9);for(let h=0;h<7;h++){const r=qt(c.s+.48*Math.cos(h*2.4),c.o+.46*Math.sin(h*2.4),oe+2.25+t()*.44);S0(n,l,r,.11,.064,8),a.shrub(r,h,.42,.21)}a.shrub(qt(f.s,f.o,oe),f.s,f.height,f.radius,1.2);for(const h of[-1,1])a.climber(qt(104.2+h*.83,-4.35,oe),qt(104.2+h*.76,-4.38,1.43),qt(104.2+h*1.63,-4.39,1.83),1.25);const p=o(e.ironGreen);S0(p,qt(d.s,d.o,oe),qt(d.s,d.o,d.height+oe),.048,.033,10),S0(p,qt(d.s,d.o,d.height+oe),qt(d.s,d.o,d.height+oe+.08),.09,.2,8),S0(o(e.ceramicWhite),qt(d.s,d.o,d.height+oe+.08),qt(d.s,d.o,d.height+oe+.35),.15,.21,8),S0(p,qt(d.s,d.o,d.height+oe+.35),qt(d.s,d.o,d.height+oe+.55),.26,.017,8);const m=o(e.timberGreen);for(const h of zn.candelabraCacti.items){const r=qt(h.s,h.o,.88);S0(n,qt(h.s,h.o,-.36),r,h.trunkRadius,h.trunkRadius*.68,9);for(let i=0;i<22;i++){const u=i*2.4,w=(.12+.32*t())*h.spread,x=h.s+Math.cos(u)*w,g=h.o+Math.sin(u)*w*.68,v=qt(x,g,1.5+t()*.61),y=qt(x,g,h.height-.9*t());S0(m,r,v,.105,.086,6),S0(m,v,y,.091,.045,6);const M=qt(x+.19*Math.cos(u),g+.19*Math.sin(u),v.y+.35);S0(m,v,M,.071,.056,6),S0(m,M,qt(x+.19*Math.cos(u),g+.19*Math.sin(u),y.y-.26),.055,.027,6)}}return a}function $3(e,o){const t=new go;t.name="E1";const n=new Map;function s(i){return n.has(i)||n.set(i,new Bt),n.get(i)}function a(i,u,w){const[x,g]=be(i,u);return[x,w,g]}function c(i,u,w,x,g,v,y,M=y){Ze(s(i),[a(u,x,y),a(u,g,y),a(w,g,M),a(w,x,M)],0,v)}const f=s(o),d=[[wn,0],[wn+.5,-.012],[90.8,-.012],[93.1,oe-.014],[An,oe-.014]];for(let i=1;i<d.length;i++){const[u,w]=d[i-1],[x,g]=d[i];f.quad(a(u,-6,0),a(u,-5,w),a(x,-5,g),a(x,-6,0)),f.quad(a(u,-5,w),a(u,2,w),a(x,2,g),a(x,-5,g)),f.quad(a(u,2,w),a(u,3,0),a(x,3,0),a(x,2,g))}c(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const l=$r();c(l,wn,Un,-.95,.95,-.4,0),c(l,Un,o1,Hn,.95,-.4,0,oe);for(const[i,u]of[Un,Hs[1],Hs[0]].entries()){const w=[Hs[1],Hs[0],o1][i],x=hn((u+w)/2,-.4);c(e.stucco,u,w,-.95,Hn,-.4,x-.032);const g=i===2?w:w-.085;c(l,u,g,-.95,Hn,x-.032,x),g<w&&c(e.junctionStone,g,w,-.95,Hn,x-.032,x)}c(l,o1,96.6,-.95,.95,-.4,oe),c(l,94.6,96.6,-2,-.95,-.4,oe),c(l,96.6,An,-.95,.95,-.4,oe),c(e.lawn,96.6,110.75,-4.8,-.95,-.4,oe);const p=ua.gardenWall;c(e.stucco,...rn(p.s),-4.76,-4.54,-.4,oe+p.heightStart,oe+p.heightEnd),c(e.stucco,...rn(p.s),-4.23,-4.07,-.4,oe+.15,oe+.38),c(e.stucco,wn,78.2,1.25,1.45,-.4,1.85),c(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+hn(93,.6));for(const i of[83.5,90]){c(e.timberDark,i-.47,i+.47,1.2,1.26,0,1.89);for(let u=0;u<8;u++)c(e.timber,i-.45+u*.114,i-.344+u*.114,1.18,1.21,.02,1.86)}for(let i=0;i<24;i++){const u=p.door.s-.575+i*.048,w=x=>Math.sqrt(Math.max(0,x*x-(u+.024-p.door.s)**2));c(e.painted,u,u+.048,-4.55,-4.46,oe,oe+1.58+w(.58)),Math.abs(u+.024-p.door.s)<.46&&c(e.timberDark,u,u+.047,-4.47,-4.44,oe,oe+1.49+w(.46))}const m=H3(e,s);for(const i of rr.planters){const[u,w]=i.s;if(u<71||w>An)continue;const[x,g]=[...i.o].sort((M,P)=>M-P),v=M=>Math.max(hn(M,x),hn(M,g),hn(M,.5))+i.height,y=[u,Un,...Hs.slice().reverse(),w].filter(M=>M>=u&&M<=w);for(let M=1;M<y.length;M++){const P=y[M-1],z=y[M];c(e.painted,P,z,x,g,-.4,v(P),v(z));const b=Math.min(.055,(g-x)*.2);c(e.soil,P+.025,z-.025,x+b,g-b,-.38,v(P)+.006,v(z)+.006);const S=i.height>.3||i.id==="cervantes-alberto-corner-bed";S&&i.coping!=="brick"&&c(e.foliageCore,P+.008,z-.008,x+.074,g-.074,Math.min(v(P),v(z)),v(P)+.89,v(z)+.89);const E=Math.ceil((z-P)/.5);for(let D=0;D<E;D++){const I=(D+.5)/E,T=P+(z-P)*I,A=qt(T,(x+g)/2,v(P)*(1-I)+v(z)*I);m.shrub(A,T,i.coping==="brick"?.36:S?1.16:.44,Math.min(.315,(g-x)*.4),S?0:1.25)}}i.coping==="brick"&&c(e.terracotta,u,w,x-.015,x+.135,v(u),v(u)+.038)}const h=ua.seatPillar;c(e.stucco,...rn(h.s),-1.8,-.95,-.4,oe+h.seatHeight),c(e.stucco,...rn(h.s),-1.8,-1.37,oe+h.seatHeight,oe+h.pillarHeight),c(e.stucco,118.56,119.29,-1.8,-1.37,oe+h.pillarHeight,oe+h.crestHeight),c(e.painted,119.4,119.426,-1.753,-1.412,oe+.54,oe+1.28),c(e.coping,119.426,119.431,-1.723,-1.442,oe+.57,oe+1.25),c(e.ceramicBlue,118.82,119.03,-1.37,-1.346,oe+1.15,oe+1.36);const r=ua.brickSteps;for(let i=0;i<r.risers;i++){const u=-.95-i*.28,w=oe+r.totalRise*(i+1)/r.risers;c(e.painted,...rn(r.s),u-.28,u,-.4,w-.036);for(let x=0;x<6;x++){const g=r.s[0]+x*.126;c(e.terracotta,g,g+.124,u-.28,u+.015,w-.036,w)}}c(e.terracotta,...rn(r.s),-2.18,-1.79,-.4,oe+r.totalRise);for(const[i,u]of n){const w=new $t(u.build(),i);w.receiveShadow=!0,w.castShadow=i!==o,w.name="E1-"+i.name,t.add(w)}return t.add(U3(e,o)),t}function rn(e){return[e[0],e[1]]}function O3({x0:e,x1:o,z0:t,z1:n}){const[s,a]=be(71.7,-6),[c,f]=be(123,-6),[d,l]=be(123,3),[p,m]=be(71.7,3),h=Math.min(n,to.z1),r=new Ps([[e,-n],[e,-t],[-118,-t],[c,-f],[s,-a],[p,-m],[d,-l],[-84,-34],[-84,-h],[o,-h],[o,-n]].map(([i,u])=>new De(i,u)));return new Ci(r).rotateX(-Math.PI/2)}function Y3(e){const o=new go;o.name="D2";const t=Tt({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function s(g){return n.has(g)||n.set(g,new Bt),n.get(g)}function a(g,v,y=ks(g)){const[M,P]=Ks(g,v);return[M,y,P]}const c=[[-70,2],[-2,2],[...Ss(...be(2,-1.03))],[...Ss(...be(2,1.03))],[2,6.49],[44,6.49],[...Ss(...os(0,-1))],[...Ss(...os(0,1))],[...Ss(...os(0,3.6))],[51,2],[105,2]];for(let g=1;g<c.length;g++){const[v,y]=c[g-1],[M,P]=c[g];s(t).quadUV(a(v,-2.4),a(M,-2.4),a(M,P),a(v,y),[v,-2.4],[M,-2.4],[M,P],[v,y]),s(e.stucco).quad(a(v,y),a(M,P),a(M,P,0),a(v,y,0))}function f(g,v,y,M,P,z,b){const[S,E]=Ks((v+y)/2,(M+P)/2);s(g).obox(S,E,$1.ax,$1.az,y-v,P-M,z,b)}for(let g=-70;g<105;g++){const v=ks(g);f(e.painted,g,g+1,-2.46,-2.19,0,v+.12),f(e.stucco,g,g+1,-2.65,-2.4,v+.1,v+.42),f(e.foliageCore,g,g+1,-3.8,-2.36+.035*Math.sin(g*2),v+.4,v+1.96+.05*Math.sin(g))}const d=lt(2269),l=new sc(new Go(1,1),e.foliageCore,352),p=new Di;for(let g=0;g<16;g++){const v=-64+g*11+d()*3,y=6+d()*5;f(e.bark,v-.17,v+.17,-5.78,-5.44,0,y);for(let M=0;M<22;M++){const P=M*2.4,[z,b]=Ks(v+Math.min(2.4,M*.23)*Math.sin(P),-5.6+Math.min(2.4,M*.23)*Math.cos(P));p.position.set(z,y-1.6+d()*3.6,b),p.scale.set(1.1+d(),1.35+d()*1.7,1.1+d()),p.rotation.set(.22*d(),P,.33*d()),p.updateMatrix(),l.setMatrixAt(g*22+M,p.matrix)}}l.name="D2-west-screen",l.castShadow=l.receiveShadow=!0,o.add(l);for(const[g,v]of[[-160,-24],[50,180]])s(e.lawn).quad(a(g,-35,-.12),a(v,-35,-.12),a(v,48,-.12),a(g,48,-.12));for(const[g,v]of[[-70,-2],[51,105]])s(e.lawn).quad(a(g,2),a(v,2),a(v,6.5),a(g,6.5));for(const g of[-69,103])f(e.lawn,g-1,g+1,2,14,0,.78),f(e.foliageCore,g-1,g+1,2,14,.79,2.55);for(let g=2;g<44;g++){const v=ks(g);if(f(e.painted,g,g+1,6.46,6.58,0,v+.1),g>=3&&g<40){const y=M=>ks(M)-.23*$e((35.5-M)/16,0,1);Ze(s(e.lawn),[a(g,6.58,v+.04),a(g+1,6.58,ks(g+1)+.04),a(g+1,9.1,y(g+1)),a(g,9.1,y(g))],0,0)}}for(const[g,v]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[y]=Ss(g,v),M=6.78,P=ks(y);f(e.stucco,y-.14,y+.14,M-.14,M+.14,P-.04,P+.052);const z=(b,S,E,D)=>f(b,y-S,y+S,M-S,M+S,P+E,P+D);z(e.ironBlack,.1,0,.29),z(e.ironBlack,.049,.27,2.65),z(e.ironBlack,.17,2.65,2.72),z(e.lanternPane,.135,2.72,3.09);for(const b of[-.14,.14])for(const S of[-.14,.14])f(e.ironBlack,y+b-.013,y+b+.013,M+S-.013,M+S+.013,P+2.72,P+3.09);z(e.ironBlack,.2,3.09,3.15),z(e.ironBlack,.13,3.15,3.2)}for(const g of[-1,1]){const v=(S,E,D)=>{const[I,T]=be(S,E*g);return[I,D,T]},y=g<0?-2:2,M=v(2,1.08,.87),P=v(6.4,1.1,.94),z=a(y,6.49,.89),b=a(y,2,.87);if(g>0){const S=v(6.4,2.22,.938);Ze(s(e.lawn),[M,z,S,P],0,0)}else Ze(s(e.lawn),[b,M,P,z],0,0)}const[m,h]=vs,r=s(jr());function i(g,v,y=Sr(g,v)){const[M,P]=os(g,v);return[M,y,P]}const u=s(e.painted),w=s(Br()),x=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let g=1;g<x.length;g++){const v=x[g-1],y=x[g],M=O1(v),P=O1(y);if(r.quadUV(i(M,v),i(P,y),i(h,y),i(h,v),[M,v],[P,y],[h,y],[h,v]),y<=3.6){const z=(b,S)=>i(b,S,.88-.001*b);w.quad(z(Dn,v),z(Dn,y),z(P,y),g===1?z(P,y):z(M,v))}for(const[z,b]of[[M-.1,P-.1],[h,h]]){const S=(E,D)=>i(E,D,.93);u.quad(S(z,v),S(b,y),S(b+.1,y),S(z+.1,v)),u.quad(i(z,v,0),i(b,y,0),S(b,y),S(z,v)),u.quad(S(z+.1,v),S(b+.1,y),i(b+.1,y,0),i(z+.1,v,0)),g===1&&u.quad(i(z,v,0),S(z,v),S(z+.1,v),i(z+.1,v,0)),g===x.length-1&&u.quad(S(b,y),i(b,y,0),i(b+.1,y,0),S(b+.1,y))}}Ze(s(e.lawn),[i(0,5.3,.41),i(0,10,.41),i(2.9,10,.41),i(2.9,5.3,.41)],0,0),Ze(s(e.lawn),[i(0,3.6,.83),i(0,5.3,.83),i(m-.1,5.3,.83),i(m-.1,3.6,.83)],0,0),s(e.stucco).quad(i(m,5.3),i(m,5.3,0),i(h,5.3,0),i(h,5.3)),w.quad(i(0,3.6,.88),i(0,3.6,0),i(m-.1,3.6,0),i(m-.1,3.6,.88)),w.quad(i(0,1,0),i(0,3.6,0),i(0,3.6,.88),i(0,1,.88));for(const[g,v]of n){const y=new $t(v.build(),g);y.name="D2-"+g.name,y.receiveShadow=!0,y.castShadow=g!==t&&v!==r,o.add(y)}return o}function X3(e,o,t,n){const s=e.outline,a=s.length;function c(g,v){return s.map(([y,M],P)=>{const z=s[(P+a-1)%a],b=s[(P+1)%a],[S,E]=us(y-g*Math.sign(b[1]-z[1]),M+g*Math.sign(b[0]-z[0]));return[S,v,E]})}const f=e.height,d=e.wall,l=f-.052,p=c(.012,0),m=c(.012,f-.04),h=c(0,f-.04),r=c(0,f),i=c(d,f),u=c(d,l);function w(g,v,y){for(let M=0;M<a;M++){const P=(M+1)%a;g.quad(v[M],y[M],y[P],v[P])}}w(o,p,m),w(t,m,h),w(t,h,r),w(t,r,i),w(o,i,u);function x(g,v,y){const M=v.map(P=>g.vertex(P,[0,y,0],P[0],P[2]));for(const[P,z,b]of d1.triangulateShape(v.map(([S,,E])=>new De(S,E)),[]))g.tri(M[P],M[y>0?b:z],M[y>0?z:b])}return x(n,u,1),x(o,p,-1),l}function Z3(e,o,t,n){const{width:s,bottom:a,height:c,projection:f,bars:d,mid:l,frame:p}=e;function m(u,w,x,g,v,y,M){const P=(z,b)=>{const[S,E]=Q(p,l+z,-b);return[S,M,E]};Ze(u,[P(w,v),P(w,g),P(x,g),P(x,v)],M-y)}const h=s/2,r=f,i=a+c;m(n,-h-.07,h+.07,0,r+.035,a-.055,a),m(o,-h,h,0,.038,a,i);for(const u of[-h,0,h])m(o,u-.025,u+.025,.038,.073,a,i);for(let u=a+.045;u<i-.05;u+=.088)for(const w of[-1,1]){const x=w*h/2;m(o,x-h/2+.028,x+h/2-.028,.038,.06,u,u+.078)}for(let u=0;u<d;u++){const w=-h+u*s/(d-1);m(t,w-.012,w+.012,r-.012,r+.012,a,i)}for(const u of[-1,1]){const w=u*h;m(t,w-.012,w+.012,r/2-.012,r/2+.012,a,i);for(const x of[a+.04,a+.48,i-.1])m(t,w-.016,w+.016,.065,r-.012,x,x+.03)}for(const u of[a+.04,a+.48,i-.1])m(t,-h-.025,h+.025,r+.012,r+.04,u,u+.03)}function K3(e,o){const t=new go;t.name="MP2";const n=new Map;function s(p){return n.has(p)||n.set(p,new Bt),n.get(p)}const a=new Bt,c=s("bark");function f(p,m,h,r,i,u,w){const x=new o0(Math.cos(m),0,Math.sin(m)),g=new o0(-x.z,0,x.x);a.seed=w;const v=(y,M)=>we(p.clone().addScaledVector(x,h*y).addScaledVector(g,r*M).add(new o0(0,i*y-u*y*y-.26*r*Math.abs(M),0)));for(const y of[-1,1])a.quad(v(0,0),v(.48,0),v(.48,y),v(0,y*.03)),a.quad(v(.48,0),v(1,0),v(1,y*.035),v(.48,y))}for(const p of g2){const m=X3(p,s("stucco"),s("coping"),s("soilMound")),h=p.planting;for(let r=0,i=h.along[0];i<=h.along[1]+1e-6;i+=h.spacing,r++){const u=lt(Fs(p.id+"-"+r)),[w,x]=us(i,h.across),g=new o0(w,m-.009,x);if(h.kind==="mixed"&&r%2)for(let v=0;v<30;v++)f(g,v*2.4,.09+.16*u(),.012+.015*u(),.34+.37*u(),.075+.22*u(),.35+.35*u());else{const v=ra(u,o,(M,P,z,b,S)=>S0(c,M,P,z,b,S),f),y=h.scale*(p.id==="south-lane-right-far-bed"&&r===0?.42:.68);v.shrub(g,u()*6.28,h.scale*h.heightScale*(.93+.16*u()),y)}}}for(const p of Mr)Z3(p,s("timberDark"),s("ironBlack"),s("terracotta"));const d=Tt({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});d.side=qo;function l(p,m,h){const r=new $t(m.build(),h);r.name="MP2-"+p,r.castShadow=r.receiveShadow=!0,t.add(r)}l("leaves",a,d);for(const[p,m]of n)l(p,m,e[p]);return t.userData.dispose=()=>{t.removeFromParent();for(const p of t.children)p instanceof $t&&p.geometry.dispose();d.dispose()},t}const Ya=.026,Zr=46,Cs=Zr*Ya/2;function J3(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const n=t.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new oa(t);s.colorSpace=nc;const a=Z1(s,new yt(.95,.94,.89),"W1-letters"),c=[],f=[],d=[];let l=13.21,p=0;for(const r of"CALLE DE MIGUEL"){if(r===" "){l-=.09;continue}n.fillText(r,(p+.5)*116,149,88),o("ironBlack",l-.04,l+.04,.97,.991,1.976,2.15);for(const[u,w]of[[0,1],[1,1],[0,0],[1,0]])c.push(...we(qt(l+(.5-u)*.079,.968,2.063+(w-.5)*.167))),f.push((p+u)*116/1536,w);const i=p*4;d.push(i,i+2,i+1,i+2,i+3,i+1),l-=.085,p++}const m=new jo;m.setAttribute("position",new ye(c,3)),m.setAttribute("uv",new ye(f,2)),m.setAttribute("aSeed",new ye(new Array(c.length/3).fill(0),1)),m.setIndex(d),m.computeVertexNormals(),a.side=qo;const h=new $t(m,a);h.name="W1-sign",h.receiveShadow=!0,e.add(h)}function Q3(e,o,t,n){const s=t("ironBlack"),a=t("ironGreen");function c(l,p,m,h){const r=h/2;o("lanternPane",l-r*.82,l+r*.82,p-r*.82,p+r*.82,m,m+h*1.32);for(const u of[-1,1])for(const w of[-1,1]){const x=qt(l+u*r*.78,p+w*r*.78,m),g=qt(l+u*r,p+w*r,m+h*1.35);S0(s,x,g,.01),S0(s,g,qt(l,p,m+h*1.87),.018)}o("ironBlack",l-r*.86,l+r*.86,p-r*.86,p+r*.86,m-.014,m+.014),o("ironBlack",l-r*1.15,l+r*1.15,p-r*1.15,p+r*1.15,m+h*1.31,m+h*1.36);const i=(u,w,x)=>we(qt(l+(u===0||u===3?-w:w),p+(u<2?-w:w),m+h*x));for(let u=0;u<4;u++){const w=(u+1)%4;s.quad(i(w,r*1.15,1.36),i(u,r*1.15,1.36),i(u,.018,1.86),i(w,.018,1.86))}S0(s,qt(l,p,m+h*1.72),qt(l,p,m+h*2.07),.035,.012)}function f(l,p,m,h,r){const i=l-m/2,u=l+m/2;o("painted",i-.055,u+.055,p-.19,p+.08,h-.19,h),o("terracotta",i-.05,u+.05,p-.205,p+.12,h,h+.032),o("painted",i-.07,u+.07,p-.18,p+.08,r,r+.085),o("painted",i-.105,u+.105,p-.21,p+.04,r+.085,r+.14);const w=Math.round(m/.109);for(let x=0;x<=w;x++){const g=i+x*m/w;o("ironGreen",g-.009,g+.009,p-.169,p-.15,h+.03,r)}for(const x of[h+.08,h+.48,h+.56,r-.55,r-.47,r-.04]){o("ironGreen",i-.012,u+.012,p-.178,p-.153,x,x+.021);for(const g of[i,u])o("ironGreen",g-.011,g+.011,p-.16,p+.06,x,x+.021)}}n.forEach(({s:l,face:p,width:m,sill:h,head:r},i)=>{if(i)for(const w of[-1,1]){const x=l+w*m*.25;o("timberBench",x-m*.245,x+m*.245,p+.077,p+.122,h,r);for(const g of[-1,1]){const v=x+g*(m*.25-.032);o("timberDark",v-.029,v+.029,p+.047,p+.079,h,r)}for(let g=h+.09;g<r-.05;g+=.055)o("timberDark",x-m*.25+.061,x+m*.25-.061,p+.064,p+.08,g,g+.043)}if(!i){o("timberBench",l-.405,l+.405,p+.092,p+.122,h,r),o("timber",l-.322,l+.322,p+.07,p+.092,h+.092,r-.1),o("timberBench",l-.295,l+.295,p+.062,p+.07,h+.123,r-.128);for(const x of[-1,1]){const g=l+x*.37;o("timberDark",g-.036,g+.036,p+.035,p+.1,h,r)}for(let x=0;x<48;x++){const g=l-.48+x*.02;o("painted",g,g+.02,p-.064,p+.014,h-.15-.045*Math.sin(Math.PI*(x%12)/12),h)}o("terracotta",l-.5,l+.5,p-.052,p+.119,h-.044,h+.011);for(const x of[-1,1]){const g=l+x*(m/2+.055);o("painted",g-.055,g+.055,p-.047,p+.02,h-.14,r+.043)}const w=[[l-Cs,r]];for(let x=0;x<Zr;x++){const g=x*Ya-Cs,v=l+((x+1)*Ya-Cs),y=2.59+.122*Math.cos(5.1*g);w.push([l+g,y],[v,y]),o("painted",l+g,v,.804,1.32,y-.006,y+.065),o("coping",l+g,v,.846,.99,y-.043,y-.005)}w.push([l+Cs,r]),$a(t("stucco"),Zs,.985,1.26,w);return}o("stucco",l-m/2,l+m/2,p,p+.047,h,h+.49),o("stucco",l-m/2,l+m/2,p,p+.047,r-.23,r),o("terracotta",l-m/2,l+m/2,p-.02,p+.06,h+.49,h+.515),o("stucco",l-m/2-.035,l+m/2+.035,p-.148,p+.005,0,h-.19),o("painted",l-m/2-.05,l+m/2+.05,p-.175,p-.14,0,.756),f(l,p,m,h,r),o("timberDark",l-.48,l+.48,p-.011,p+.025,4.18,5.54),f(l,p,.96,4.18,5.54);const u=l+.99;o("ironBlack",u-.05,u+.05,p-.045,p+.02,2.42,2.86),S0(s,qt(u,p,2.56),qt(u,p-.45,2.56),.017);for(let w=0;w<22;w++){const x=g=>qt(u,p-.22+.17*Math.cos(g),2.44+.12*Math.sin(g));S0(s,x(w*.237),x((w+1)*.237),.008)}for(const w of[.093,.303]){const x=g=>qt(u,p-w+.072*Math.cos(g)*(1-g/10),2.485+.067*Math.sin(g)*(1-g/10));for(let g=0;g<20;g++)S0(s,x(.3*g),x(.3*(g+1)),.006)}c(u,p-.44,2.565,.225)}),J3(e,o);for(const[l,p,m]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",l,p,m-.032,m,3.52,3.6),o("stucco",l,p,m-.12,1.93,6.23,6.36),o("coping",l,p,m-.19,m-.12,6.29,6.36);const h=Math.ceil((p-l)/.166);for(let r=0;r<h;r++){const i=l+(r+.5)*(p-l)/h;S0(t("roof"),qt(i,m-.2,6.39),qt(i,1.95,6.54),.083,.071,10)}}S0(t("painted"),qt(19.63,1.046,.59),qt(19.63,1.046,6.28),.044);for(const l of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,l,l+.029),S0(a,qt(19.63,1.046,l),qt(19.63,1.046,l+.029),.05,.05,10);for(let l=0;l<30;l++){const p=-1.93+l*.031,m=2.02+.14*Math.sin(l*Math.PI/30);o("stucco",8.84,9.16,p,p+.031,1.97,m),o("painted",8.8,9.2,p,p+.031,m-.01,m+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),S0(a,qt(9.58,-1.88,1.05),qt(9.58,-1.88,3.58),.057,.034,10),S0(a,qt(9.58,-1.88,1.05),qt(9.58,-1.88,1.37),.14,.07,10),c(9.58,-1.88,3.57,.29);for(let l=0;l<=30;l++){const p=-.905+l*.0314;o("steel",10.046,10.152,p,p+.006,.577,.581)}for(let l=0;l<3;l++)for(let p=0;p<2;p++)o("ironBlack",10.11+l*.06,10.14+l*.06,-1.26+.11*p,-1.17+.11*p,.578,.581);function d(l,p,m,h,r,i){const u=(g,v)=>we(qt(g,v,mn(g)+i)),w=[u(p,h),u(p,r),u(m,r),u(m,h)];t(l).quad(w[0],w[1],w[2],w[3]);const x=i<=.005?i+.001:i-.0049;for(let g=0;g<4;g++){const v=w[g],y=w[(g+1)%4];t(l).quad([v[0],v[1]-x,v[2]],[y[0],y[1]-x,y[2]],y,v)}}d("ironBlack",8.51,8.89,-.514,-.124,.003),d("pot",8.52,8.88,-.503,-.137,.005);for(let l=0;l<19;l++)d("terracotta",8.535+.018*l,8.539+.018*l,-.49,-.15,.006);d("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[l,p,m,h]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const r=p-h/2,i=p+h/2,u=l-m/2,w=l+m/2;if(d("ironBlack",u,w,r,i,.003),d(l<15?"coping":"ironGreen",u+.012,w-.012,r+.012,i-.012,.005),l>15){for(let x=r+.025;x<i-.018;x+=.016)d("ironBlack",u+.018,w-.018,x,x+.005,.0065);if(l<29)for(let x=u+.025;x<w-.018;x+=.022)d("ironBlack",x,x+.004,r+.018,i-.018,.0075);for(const x of[-.019,.019])d("ironBlack",l-.01,l+.01,p+x-.015,p+x+.015,.009)}else d("ironBlack",l-.013,l+.013,p-.011,p+.011,.007)}}const Jc=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function t5(e,o){const t=new go;t.name="W1";const n=new Map;function s(i){return n.has(i)||n.set(i,new Bt),n.get(i)}const a=(i,u,w)=>{const[x,g]=i===na?rc(u):be(i,u);return[x,w,g]},c=(i,u,w,x,g,v,y)=>{if(i==="coping"){Ze(s(i),[a(u,x,y),a(u,g,y),a(w,g,y),a(w,x,y)],y-v);return}const[M,P]=be((u+w)/2,(x+g)/2);v>0&&s(i).quad(a(u,x,v),a(w,x,v),a(w,g,v),a(u,g,v)),s(i).obox(M,P,Zs.ax,Zs.az,w-u,g-x,v,y)};function f(i,u,w,x=!0){const g=new $t(u.build(),w);g.name=i,g.receiveShadow=!0,g.castShadow=x,t.add(g)}const d=new Bt;for(let i=1;i<Sn.length;i++){const[u,w]=Sn[i-1],[x,g]=Sn[i],v=i===4?1.12:1.03;d.quad(a(u,-v,w),a(u,v,w),a(x,v,g),a(x,-v,g));for(const y of[-1,1]){if(y<0&&u===10.1)continue;const M=v*y,P=[a(u,M,0),a(x,M,0),a(x,M,g),a(u,M,w)];y<0&&P.reverse(),s("stucco").quad(P[0],P[1],P[2],P[3])}}const l=s("stucco");d.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),l.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function p(i,u,w,x){l.quad(a(i,u,0),a(i,w,0),a(i,w,x),a(i,u,x))}p(2,-1.03,1.03,.85),p(11.5,-1.12,-1.5,.57),p(11.5,1.03,1.12,.57),f("W1-paving",d,o,!1),c("stucco",6.4,10.09,1,1.1,0,.98),c("lawn",6.4,9.99,1.1,2.22,0,.938),c("painted",9.99,10.09,1.1,2.22,0,.98),c("stucco",6.4,9.12,-2.38,-1.01,0,1.05),c("stucco",9.12,10.1,-1.11,-1.01,0,1.055),c("stucco",10,10.1,-2.38,-1.11,0,1.055),c("lawn",9.12,10,-2.38,-1.11,0,1.018),c("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),c("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),c("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),c("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),c("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const i of[-1,1]){const u=i<0?-1.08:.99,w=u+.09,x=s("painted"),g=mn(2)+.023,v=mn(6.4)+.023;x.quad(a(2,u,g),a(2,w,g),a(6.4,w,v),a(6.4,u,v));for(const[y,M,P]of[[2,6.4,w],[6.4,2,u]])x.quad(a(y,P,0),a(M,P,0),a(M,P,mn(M)+.023),a(y,P,mn(y)+.023));x.quad(a(2,u,0),a(2,w,0),a(2,w,g),a(2,u,g)),x.quad(a(6.4,w,0),a(6.4,u,0),a(6.4,u,v),a(6.4,w,v))}c("ironBlack",10.045,10.155,-.91,.045,.565,.578),c("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),c("stucco",11.5,13.5,-2.11,-1.89,0,2.3),c("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const m=(i,u,w,x)=>({left:be(i,u),right:be(i,w),base:0,top:x});f1(s("painted"),[m(11.5,-.99,-.91,.707),m(24.95,-.99,-.91,.707),m(25.78,-.878,-.758,.8)]),f1(s("soil"),[m(11.5,-1.9,-.94,.69),m(24.95,-1.9,-.94,.69),m(25.78,-1.9,-.82,.69),m(29.65,-1.9,-.82,.69)]),c("painted",11.49,11.6,-1.89,-.99,0,.707),c("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),c("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),c("coping",11.49,11.75,.96,3.31,2.49,2.535),c("coping",11.75,13.652,.96,1.29,2.49,2.535),c("coping",14.848,15.42,.96,1.29,2.49,2.535);function h(i,u,w,x){const{s:g,face:v,width:y,sill:M,head:P}=Jc[i],z=g-y/2,b=g+y/2,S=i===0?1.26:1.91;i===0?$a(s("stucco"),Zs,v,S,[[u,0],[w,0],[w,x],[g+Cs,x],[g+Cs,P],[b,P],[b,M],[z,M],[z,P],[g-Cs,P],[g-Cs,x],[u,x]]):$a(s("stucco"),Zs,v,S,[[u,0],[w,0],[w,x],[u,x]],[[[z,M],[b,M],[b,P],[z,P]]]),c("timberDark",z,b,v+.12,v+.18,M,P),i&&c("painted",u,w,v-.05,v,0,.81)}h(0,11.52,15.42,2.49),h(1,15.42,19.72,6.26),h(2,19.72,25.65,6.26),c("stucco",11.52,11.72,1.26,3.28,0,2.49);const r=new $t(new yo(.48,1.05,Es.soil,20),e.soilMound);r.name="W1-Musa-bed",r.position.set(Es.x,Es.soil/2,Es.z),r.receiveShadow=!0,t.add(r),Q3(t,c,s,Jc),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(i=>{var u;i instanceof $t&&(i.geometry.dispose(),(i.name.startsWith("banana-")||i.name==="W1-sign")&&((u=i.material.map)==null||u.dispose(),i.material.dispose()))})};for(const[i,u]of n)f("W1-"+i,u,e[i]);return t}const Ns=.051;function e5(e){const o=new go;o.name="Eva-steps",o.position.set(Po.ox,0,Po.oz),o.rotation.y=Math.atan2(-Po.az,Po.ax);const t=new Bt,n=new Bt,[s,a]=ne.across;ne.risers.forEach((d,l)=>{const p=ne.risers[l+1]??ne.end,m=.5*(l+1)/ne.risers.length,h=m-Ns;t.box(d,0,s,p,h,a),n.box(d,h,s,d+Ns,m,a),n.quad([d+Ns,h,s],[d+Ns,m,s],[p,m,s],[p,h,s]),n.quad([p,h,a],[p,m,a],[d+Ns,m,a],[d+Ns,h,a]),n.quad([p,h,s],[p,m,s],[p,m,a],[p,h,a])});function c(d,l,p){const m=(u,w)=>t.vertex([u,w,d],[0,0,p],u,w),h=m(0,0),r=m(l,0),i=m(l,.5*l/ne.end);t.tri(h,p>0?r:i,p>0?i:r)}c(-.64,ne.end,-1),c(s,ne.risers[0],1);for(const[d,l]of[[-1.05,-.64],[a,1.05]])t.quad([ne.end,0,d],[ne.end,0,l],[ne.end,.5,l],[ne.end,.5,d]);const f=Tt({key:"eva-stone",surface:`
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
}`});for(const d of[new $t(t.build(),e.painted),new $t(n.build(),f)])d.name=d.material===f?"Eva-stone":"Eva-risers",d.castShadow=d.receiveShadow=!0,o.add(d);return o}const J1=Ga.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),o5="elena-south-lawn-west-wall",Vs=(e,o)=>Qt(e,[o[0]-e[0],o[1]-e[1]]),L1=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function ys(e){return(o,t,n,s,a,c,f)=>{const[d,l]=Q(e,(t+n)/2,(s+a)/2);o.obox(d,l,e.ax,e.az,Math.abs(n-t),Math.abs(a-s),c,f)}}function Ia(e,o,t,n){for(let s=1;s<o.length;s++){const a=o[s-1],c=o[s];ys(Vs(a,c))(e,-.012,L1(a,c)+.012,-t/2,t/2,0,n)}}function Ca(e,o,t,n,s=!1,a=!1,c){const f=t/2,d=Math.min(.02,f*.68),l=o.map(([r,i])=>new De(r,i)),p=[],m=(r,i,u=0)=>{const w=[];c!==void 0&&(u=Math.max(u,c-n));const x=(g,v,y,M)=>w.push(e.vertex([r.x-i.y*g,v>0?v+u:0,r.y+i.x*g],[-i.y*y,M,i.x*y],g,v));x(-f,0,-1,0);for(const g of[-1,1])for(let v=0;v<=5;v++){const y=(g<0?v:5-v)*Math.PI/10;x(g*(f-d+d*Math.cos(y)),n-d+d*Math.sin(y),g*Math.cos(y),Math.sin(y))}x(f,0,1,0),p.push(w)},h=l.length;l.forEach((r,i)=>{const u=r.clone().sub(l[(i+h-1)%h]).normalize(),w=l[(i+1)%h].clone().sub(r).normalize();if(!s&&(i===0||i===h-1)){if(m(r,i===0?w:u,a&&i===0?Kt:0),a&&i===0){const M=vt(Ft,r.x,r.y)[0],P=w.x*Ft.ax+w.y*Ft.az;m(r.clone().addScaledVector(w,(eo-M)/P),w,Kt)}return}const x=Math.atan2(u.cross(w),u.dot(w));if(Math.abs(x)<.001){m(r,w);return}const g=f+.006,v=r.clone().addScaledVector(u,-g*Math.tan(Math.abs(x)/2)),y=v.clone().addScaledVector(new De(-u.y,u.x),Math.sign(x)*g);for(let M=0;M<=10;M++){const P=x*M/10,z=v.clone().rotateAround(y,P),b=a&&i===1?Kt*vt(Ft,z.x,z.y)[0]/eo:0;m(z,new De(Math.cos(u.angle()+P),Math.sin(u.angle()+P)),b)}}),s&&p.push(p[0]);for(let r=1;r<p.length;r++){const i=p[r-1],u=p[r];for(let w=1;w<i.length;w++)e.tri(i[w-1],i[w],u[w]),e.tri(i[w-1],u[w],u[w-1])}if(!s)for(const r of[p[0].slice().reverse(),p[p.length-1]]){const i=r.map(x=>e.pos.slice(x*3,x*3+3)),u=new o0().subVectors(new o0(...i[1]),new o0(...i[0])).cross(new o0().subVectors(new o0(...i[i.length-1]),new o0(...i[0]))).normalize(),w=i.map(x=>e.vertex(x,[u.x,u.y,u.z],0,x[1]));for(let x=2;x<w.length;x++)e.tri(w[0],w[x-1],w[x])}}function s5(e){const{s:o,o:t}=Ts.lamp,n=(a,c)=>Q(Re,o+a,t+c),s=(a,c,f=16,d=[0,0])=>{const l=c.map(([m,h])=>Array.from({length:f},(r,i)=>{const u=.081+(m-2.802)*.045/.333,w=(i+.5)*2*Math.PI/f,x=f===4?Math.SQRT2:1,[g,v]=n(h*x*Math.cos(w)+d[0]*u,h*x*Math.sin(w)+d[1]*u);return[g,m,v]})),p=(m,h)=>a.horizontal(l[m].map(([r,,i])=>[r,i]),c[m][0],h);p(0,!1);for(let m=1;m<l.length;m++)for(let h=0;h<f;h++){const r=(h+1)%f;a.quad(l[m-1][h],l[m][h],l[m][r],l[m-1][r])}p(l.length-1,!0)};s(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(e.glass,[[2.802,.081],[3.135,.126]],4);for(const a of[-1,1])for(const c of[-1,1])s(e.ironB,[[2.797,.008],[3.14,.009]],4,[a,c]);s(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function n5(e,o,t,n,s){const a=new Bt;for(const h0 of J1)a.horizontal(h0,.098);const c=new $t(a.build(),o.lawn);c.name="elena-junction-lawns",c.receiveShadow=!0,t.add(c);const f=new Bt;for(const h0 of Ga.borders){const j0=h0.id==="cervantes-elena-lawn-1-curb",H0=j0?[J1[0][3],...h0.points]:h0.points;Ca(f,H0,.106,.145,!1,j0)}const d=Ga.regions.find(h0=>h0.id==="cervantes-lawn-door-path");e.terra.horizontal(d.ring,.006);for(const h0 of Rs.planters)Ca(f,h0.ring,h0.wall,h0.height,!0);const l=Qt(Ie.origin,Ie.along),p=Ie.steps[0],[m,h]=vt(Ft,...Q(l,p.width/2+.07,p.back)),r=.235,i=(Ie.bed.height-r)*eo/Kt;Ca(f,[[5.02,.85],[i,.85],[m,.85],[m,h]].map(([h0,j0])=>Q(Ft,h0,j0)),.14,r,!1,!0,Ie.bed.height);const w=new $t(f.build(),o.lawnLime);w.name="elena-lawn-lime",w.receiveShadow=w.castShadow=!0,t.add(w);const x=(h0,j0,H0,bt,ct)=>{const Gt=ys(h0),Nt=j0-H0/2,et=j0+H0/2,T0=Math.sign(ct);for(let b0=0;b0<10;b0++){const N=Nt+H0*b0/10;Gt(e.timberDark,N,N+H0/10-.004,ct,ct+T0*.033,.07,bt)}for(const b0 of[Nt-.09,et])Gt(e.painted,b0,b0+.09,ct,ct+T0*.085,0,bt+.12);Gt(e.painted,Nt-.1,et+.1,ct,ct+T0*.12,bt,bt+.12),Gt(e.terra,Nt-.04,et+.04,ct,ct+T0*.2,0,.1),Gt(e.ironB,et-.17,et-.08,ct+T0*.03,ct+T0*.094,1,1.046)};for(const h0 of F1.walls.filter(j0=>j0.id.startsWith("elena-south-")))for(let j0=1;j0<h0.points.length;j0++){const H0=h0.points[j0-1],bt=h0.points[j0],ct=Vs(H0,bt),Gt=L1(H0,bt),Nt=h0.thickness/2,et=ys(ct),T0=h0.id==="elena-south-mouth-patio-wall"&&j0===1,b0=T0?.765:0,N=T0?.142:0;if(T0&&et(e.painted,0,Gt,-Nt,Nt,0,N),et(e.painted,b0,Gt,-Nt,Nt,N,h0.height),et(e.painted,b0-.025,Gt+.025,-Nt-.03,Nt+.03,h0.height,h0.height+.065),T0){const X=Nt+.03;e.painted.horizontal([Q(ct,b0-.025,-X),Q(ct,Gt+.025,-X),Q(ct,Gt+.025,X),Q(ct,b0-.025,X)],h0.height,!1)}for(const X of h0.doors){const[s0]=vt(ct,X.at[0],X.at[1]);s0>0&&s0<Gt&&x(ct,s0,X.width,X.height,-Nt)}for(const X of Ts.climbers.filter(s0=>s0.wall===h0.id&&s0.segment===j0-1)){const s0=X.side==="west"?1:-1;s.push({p:Q(ct,X.from,s0*Nt),q:Q(ct,X.to,s0*Nt),n:[s0*ct.cx,s0*ct.cz],top:X.height+.24,base:X.height*.46})}if(h0.id===o5&&j0===1){const X=Ts.sign;[...X.plaques].reverse().forEach((s0,u0)=>{const[z0,v0]=Q(ct,X.from+X.plaqueWidth/2+u0*(X.plaqueWidth+X.gap),-Nt);n.push({x:z0,z:v0,y:X.y,nx:-ct.cx,nz:-ct.cz,text:s0,w:X.plaqueWidth,h:X.plaqueHeight,darkTiles:!0})})}}for(const h0 of Ts.facade){const j0=ys(Vs(h0.face[0],h0.face[1]));for(const H0 of h0.boxes)j0(e.painted,H0.along[0],H0.along[1],-H0.out[1],-H0.out[0],H0.y[0],H0.y[1])}const g=Rs.planters.find(h0=>h0.id==="elena-south-east-bed-mouth");e.coir.horizontal(g.ring,.108),s5(e);const{wall:v,pergola:y,steps:M}=Ho,[P,z]=v.points,b=Vs(P,z);Ia(e.painted,v.points,v.thickness,v.height),Ia(e.painted,v.points,v.thickness+.05,.14),x(b,v.door.along,v.door.width,v.door.height,v.thickness/2);const[S,E]=y.points,D=Vs(S,E),I=L1(S,E),T=ys(D),A=y.depth/2,C=y.width/2;for(const h0 of[0,I])T(e.ironG,h0-C/2,h0+C/2,-.05,.05,0,y.height),T(e.ironG,h0-C,h0+C,-.08,.08,0,.18),T(e.painted,h0-C,h0+C,-A,A,y.height-.1,y.height+.04);const G=new Ps;G.moveTo(-.1,0),G.quadraticCurveTo(I/2,.36,I+.1,0),G.lineTo(I+.1,.13),G.quadraticCurveTo(I/2,.49,-.1,.13),G.closePath();const W=new Us(G,{depth:.094,bevelEnabled:!1,curveSegments:24});W.rotateY(-Math.atan2(D.az,D.ax));for(const h0 of[-A,0,A-.094]){const j0=new $t(W,o.painted),[H0,bt]=Q(D,0,h0);j0.position.set(H0,y.height,bt),j0.castShadow=j0.receiveShadow=!0,t.add(j0)}for(let h0=0;h0<=12;h0++){const j0=h0/12,H0=y.height+.105+.18*(1-(2*j0-1)**2);T(e.timberDark,j0*I-.022,j0*I+.022,-A-.06,A+.06,H0,H0+.05)}const q=pn.planter,_=Xa;Ia(e.painted,[..._,_[0]],q.wall,q.height),e.coir.horizontal(_,q.height-.025);const j=ys(m1);j(e.painted,0,M.risers[0],-.41,.41,-.04,.005),M.risers.forEach((h0,j0)=>{const H0=M.risers[j0+1]??M.end,bt=fs*(j0+1)/M.count;j(e.painted,h0,H0,-.41,.41,0,bt),j(e.terra,h0+.065,H0,-.39,.39,bt,bt+.004)});const F=ys(Po),B=as.gatewayAlong,U=as.opening/2,t0=.51+as.height;for(const h0 of[-1,1]){F(e.painted,B-.15,B+.15,h0*U,h0*(U+as.pierWidth),0,t0);for(let j0=0;j0<=9;j0++){const H0=B-.95+j0*.09;F(e.ironG,H0-.01,H0+.01,h0*.816,h0*.842,.54,t0-.08)}for(const j0 of[.54,.73,1.52,t0-.3,t0-.1])F(e.ironG,B-.97,B-.12,h0*.807,h0*.85,j0,j0+.03)}F(e.painted,B-.15,B+.15,-U-as.pierWidth,U+as.pierWidth,t0,t0+as.headHeight),F(e.painted,B-.2,B+.2,-U-.33,U+.33,t0+as.headHeight,t0+as.headHeight+.07);const O=pn.gateway,[K,c0]=O.points,y0=Vs(K,c0),d0=ys(y0),Z0=Vs(pn.lane.from,pn.lane.to),$0=-vt(Z0,...K)[1]/(y0.ax*Z0.cx+y0.az*Z0.cz),[It,zt]=O.opening.map(h0=>$0+h0),L0=O.pier;d0(e.painted,0,It,-.125,.125,0,O.height),d0(e.painted,zt,L1(K,c0),-.125,.125,0,O.height);for(const h0 of[It-L0.width,zt])d0(e.painted,h0,h0+L0.width,-.37/2,L0.depth/2,0,L0.height);d0(e.painted,It,zt,-.125,.125,O.height,L0.height),d0(e.painted,It-.46,zt+.46,-.23,.23,L0.height,L0.height+.1);for(let h0=0;h0<14;h0++)d0(e.ironB,zt-.042,zt,.11+h0*.106,.126+h0*.106,.05,1.95);for(const h0 of[.05,.88,1.92])d0(e.ironB,zt-.046,zt,.11,1.51,h0,h0+.04)}const Xa=[...pn.planter.ring,...Ho.cap.ring.slice(1,-1).reverse()];function a5(e){const o=Dt+.3,t=Dt+l1+.12,n=sn/2+.04;for(const{side:s,bays:a}of qn){const c=(f,d,l,p,m,h,r)=>{const[i,u]=Q(pt,(d+l)/2,s*(p+m)/2);f.obox(i,u,pt.ax,pt.az,l-d,m-p,h,r),h>0&&f.horizontal(ge(pt,d,l,s*p,s*m),h,!1)};for(const f of a)c(e.stucco,f-n-.005,f+n+.005,o-.005,t+.005,ps-.005,5.8),c(e.stucco,f-n-.005,f+n+.005,t-.06,t+.005,0,ps);c(e.stucco,.003,1.02,o-.005,Dt+1.005,ps-.005,5.76),c(e.painted,-.32,.035,Dt-.115,o+.018,0,.74),c(e.painted,-.33,.048,Dt-.126,o+.028,.74,.776)}}class Eo{constructor(o,t,n=!0){O0(this,"mats",[]);O0(this,"cols",[]);this.geo=o,this.mat=t,this.cast=n}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new sc(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)t.setMatrixAt(n,this.mats[n]),t.setColorAt(n,this.cols[n]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function I1(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],n=[],s=[];for(const[f,d]of o)t.push(f,d,-Math.abs(f)*.35),n.push(f/e+.5,d),s.push(0,0,1);const a=[];for(let f=1;f<o.length-1;f++)a.push(0,f,f+1);const c=new jo;return c.setAttribute("position",new ye(t,3)),c.setAttribute("normal",new ye(s,3)),c.setAttribute("uv",new ye(n,2)),c.setIndex(a),c.computeVertexNormals(),c}function Da(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],n=[],s=[];for(const[f,d]of t)n.push(f,d,-Math.abs(f)*o-d*d*.12),s.push(f/e+.5,d);const a=[];for(let f=1;f<t.length-1;f++)a.push(0,f,f+1);const c=new jo;return c.setAttribute("position",new ye(n,3)),c.setAttribute("uv",new ye(s,2)),c.setIndex(a),c.computeVertexNormals(),c}function qa(e=3){const o=[],t=[],n=[];for(let a=0;a<e;a++){const c=a/e*Math.PI*2,f=o.length/3,d=[[0,0,0]];for(let l=0;l<=6;l++){const p=(l/6-.5)*1.6,m=1-Math.abs(p)*.3,h=c+p*.55;d.push([Math.cos(h)*m,Math.sin(h)*m,.25+Math.abs(p)*.1])}for(const l of d)o.push(l[0],l[2],l[1]),t.push(.5+l[0]*.5,.5+l[1]*.5);for(let l=1;l<d.length-1;l++)n.push(f,f+l,f+l+1)}const s=new jo;return s.setAttribute("position",new ye(o,3)),s.setAttribute("uv",new ye(t,2)),s.setIndex(n),s.computeVertexNormals(),s}function c5(e=22,o=.75){const t=[],n=[],s=[],c=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(c,c+1,c+2,c,c+2,c+3);for(let d=0;d<e;d++){const l=(d/(e-1)-.5)*Math.PI*1.25,p=Math.sin(l),m=Math.cos(l),h=o*(.94+.06*Math.cos(8.4*d)),r=t.length/3,i=w=>-w*w*(.14+.04*Math.sin(4*d))*(.6+Math.abs(l)),u=4;for(let w=0;w<=u;w++){const x=w/u,g=x*h,v=[.003,.021,.018,.014,.004][w],y=p*g,M=.55+m*g,P=i(x)+Math.abs(p)*.05*x;t.push(y-m*v,M+p*v,P,y,M,P+v*.52,y+m*v,M-p*v,P-v*.15),n.push(0,x,.5,x,1,x)}for(let w=0;w<u;w++)for(let x=0;x<2;x++){const g=r+w*3+x;s.push(g,g+1,g+4,g,g+4,g+3)}}const f=new jo;return f.setAttribute("position",new ye(t,3)),f.setAttribute("uv",new ye(n,2)),f.setIndex(s),f.computeVertexNormals(),f}function r5(e=2.6,o=34){const t=[],n=[],s=[],a=l=>new o0(0,e*(.42*Math.sin(l*Math.PI*.62)-.3*l*l),-l*e),c=l=>a(Math.min(1,l+.01)).sub(a(Math.max(0,l-.01))).normalize();{const p=t.length/3;for(let m=0;m<=14;m++){const h=m/14,r=a(h),i=.035*(1-h*.8);t.push(r.x-i,r.y+.01,r.z,r.x+i,r.y+.01,r.z),n.push(.45,h,.55,h)}for(let m=0;m<14;m++){const h=p+m*2;s.push(h,h+1,h+3,h,h+3,h+2)}}const f=new o0(0,1,0);for(let l=0;l<o;l++){const p=.1+l/o*.88,m=a(p),h=c(p);for(const r of[-1,1]){const i=(.7*Math.sin(Math.min(1,p*1.05+.08)*Math.PI)+.14)*(.9+.2*((l*7+(r>0?3:0))%5)/5),u=new o0(r*.78,.3-p*.35,0).addScaledVector(h,.5).normalize(),w=t.length/3,x=3;for(let g=0;g<=x;g++){const v=g/x,y=m.clone().addScaledVector(u,i*v).addScaledVector(f,-.22*i*v*v),M=.042*(1-v*.75);t.push(y.x-h.x*M,y.y-h.y*M,y.z-h.z*M,y.x+h.x*M,y.y+h.y*M+.004,y.z+h.z*M),n.push(0,v,1,v)}for(let g=0;g<x;g++){const v=w+g*2;s.push(v,v+1,v+3,v,v+3,v+2)}}}const d=new jo;return d.setAttribute("position",new ye(t,3)),d.setAttribute("uv",new ye(n,2)),d.setIndex(s),d.computeVertexNormals(),d}const Os=new Ne,bn=new qs,yn=new _i,n1=new o0,Ys=new o0;function At(e,o,t,n,s,a,c,f,d){yn.set(s,a,c,"YXZ"),bn.setFromEuler(yn),n1.set(o,t,n),Ys.set(f,f,f),Os.compose(n1,bn,Ys),e.add(Os,d)}function Ht(e,o=0){return o===1?new yt(k(e,.04,.075),k(e,.12,.2),k(e,.03,.055)):o===2?new yt(k(e,.09,.15),k(e,.18,.27),k(e,.045,.08)):new yt(k(e,.05,.11),k(e,.15,.27),k(e,.03,.065))}function is(e){return new yt(k(e,.55,.78),k(e,.015,.05),k(e,.2,.36))}function i5(e,o,t,n,s=[]){const a=new go;a.name="foliage";const c=lt(20261212),f=new Eo(I1(),e.leaves),d=new Eo(I1(.55),e.leaves),l=new Eo(I1(.7),e.leaves),p=new Eo(qa(3),e.bracts),m=new Eo(qa(5),e.bracts,!1),h=new Eo(c5(),e.fronds),r=new Eo(r5(),e.fronds),i=new Eo(Da(.16),e.fronds),u=new Eo(Da(.05,.2),e.leaves,!1),w=[],x=[],g=new Eo(qa(3),e.bracts,!1),v=new Eo(I1(.5),e.bark,!1),y=new Eo(Da(.035,.15),e.leaves,!0),M=lt(4242),P=new Bt,z=[],b=[],S=[],E=[],D=[],I=[],T=Math.max(.3,t),A=(R,L,H,$,V,e0,Z,J,p0=z)=>{const n0=Math.hypot($-R,V-L,e0-H),M0=new yo(J,Z,n0,7,1,!0);M0.translate(0,n0/2,0);const B0=new o0($-R,V-L,e0-H).normalize();M0.applyQuaternion(new qs().setFromUnitVectors(new o0(0,1,0),B0)),M0.translate(R,L,H),p0.push(M0)},C=(R,L)=>.055*Math.sin(18*R.x+13*R.y+22*R.z+L),G=(R,L,H,$,V)=>{const e0=new Go($,$>.3?2:1),Z=e0.getAttribute("position");for(let J=0;J<Z.count;J++){const p0=new o0().fromBufferAttribute(Z,J),n0=1+C(p0,R);Z.setXYZ(J,p0.x*n0,p0.y*n0*V,p0.z*n0)}e0.translate(R,L,H),w.push(e0)},W=(R,L,H,$,V,e0,Z=f,J=.09,p0,n0=c)=>{G(R,L,H,$*.94,.85);const M0=Math.round(V*T);for(let B0=0;B0<M0;B0++){const _0=n0()*2-1,x0=n0()*Math.PI*2,i0=$*(.79+.14*Math.cbrt(n0())),g0=Math.sqrt(1-_0*_0)*Math.cos(x0),A0=Math.sqrt(1-_0*_0)*Math.sin(x0),w0=R+g0*i0,m0=L+_0*i0*.85,E0=H+A0*i0;if(!(m0<.02))if(p0&&n0()<p0.frac)At(p0.sc,w0,m0,E0,n0()*6,n0()*6,n0()*6,p0.size*k(n0,.7,1.3),p0.col());else{const W0=Math.atan2(g0,A0);At(Z,w0,m0,E0,Math.acos(Math.max(-1,Math.min(1,_0)))+k(n0,-.5,.5),W0+k(n0,-.6,.6),k(n0,-.6,.6),J*k(n0,.75,1.25),Ht(n0,e0))}}};for(const R of s){const L=R.hall?No([f.mats,f.cols,w]):void 0;W(R.x,R.y,R.z,R.r,Math.round(R.n*1.6),1,f,.092,R.flower==="red"?{col:()=>new yt(.72,k(c,.01,.05),.03),frac:.14,sc:m,size:.032}:void 0),L==null||L()}const q=lt(2520),_=(R,L,H,$,V,e0,Z,J)=>{const p0=ut+($+H)/2,[n0,M0]=Q(pt,R,L),B0=ut+H+.04;A(n0,ut+(R===8.25?.43:.28),M0,n0,B0,M0,.029,.019);for(const w0 of[-1,1]){const[m0,E0]=Q(pt,R+V*w0*.45,L+e0*w0*.4);A(n0,B0,M0,m0,p0,E0,.017,.007)}const _0=new Go(1,4),x0=_0.getAttribute("position"),i0=w0=>Math.sign(w0)*Math.pow(Math.abs(w0),R===8.25?.72:.51);for(let w0=0;w0<x0.count;w0++){const m0=x0.getX(w0),E0=x0.getY(w0),W0=x0.getZ(w0),it=Math.sin(m0*7+E0*6+W0*5+R*L),U0=R===8.25?1+.095*it+.075*Math.cos(10*W0-5*m0+L)+.08*E0:1+.047*it,[tt,R0]=Q(pt,R+i0(m0)*V*U0,L+Z*E0+i0(W0)*e0*U0*(.94+.1*E0));x0.setXYZ(w0,tt,p0+(i0(E0)*U0+Z*W0*2)*($-H)/2,R0)}_0.computeVertexNormals(),w.push(_0);const g0=new o0,A0=new o0;for(let w0=0;w0<J*T;w0++){const m0=Math.floor(q()*x0.count/3)*3;g0.fromBufferAttribute(x0,m0).lerp(A0.fromBufferAttribute(x0,m0+1),q()),g0.lerp(A0.fromBufferAttribute(x0,m0+2),q()**2);const E0=Math.atan2(g0.x-n0,g0.z-M0)+k(q,-.85,.85),W0=Math.PI/2-(g0.y-p0)*1.8+k(q,-.7,.7),it=ee.smoothstep((g0.y-p0)/($-H),.11,.46),U0=Ht(q,1).multiplyScalar(k(q,.55,1.22)+(g0.y-p0)*.45);R===8.25&&U0.multiplyScalar(.57+.23*it),U0.multiply(new yt(.71+1.85*it,.77+1.21*it,.78+.24*it)),At(f,g0.x,g0.y,g0.z,W0,E0,q()*6.28,k(q,.055,w0%9===0?.19:.12),U0)}};_(8.25,-1,.49,1.36,.41,.42,-.065,1450),_(8.25,1,.47,1.16,.42,.47,.087,1450),_(9.55,-.91,.34,1.22,.72,.31,-.02,1300),_(10.08,.92,.35,1.37,.73,.37,.02,1550),_(11.15,-.93,.35,1.36,.73,.3,.015,1300),_(11.55,.94,.35,1.48,.68,.36,-.03,1500);const j=lt(2202),[F,B]=Q(pt,9.66,-.94),U=ut+1.99,[t0,O]=Q(pt,9.636,-.93);A(t0,ut+.28,O,F,U,B,.055,.034);const K=new dr(1,1,1,9),c0=K.getAttribute("position");for(let R=0;R<c0.count;R++){const L=Math.floor(R/2)/9;c0.setXYZ(R,c0.getX(R)*.043*(1-L**3),.26*L-1.06*L*L,.45*(1-(1-L)**2))}K.computeVertexNormals();const y0=new Eo(K,e.fronds),d0=lt(2519);for(let R=0;R<86;R++){const L=R%5===0,H=L?k(d0,-1.65,-1.16):k(d0,-.41,.18),$=R*2.4,V=k(d0,-.42,.42),e0=L?k(d0,.39,.69):k(d0,.7,1.14),J=-(pt.cx*Math.sin($)+pt.cz*Math.cos($))*(.45*Math.cos(H)-.8*Math.sin(H)),p0=(Se.hw-.97)/Math.max(.01,J);At(y0,F,U,B,H,$,V,Math.min(e0,p0),Ht(d0,2).multiplyScalar(k(d0,.32,1.02)))}for(let R=0;R<290;R++)j();for(const R of[-1,1]){const[L,H]=Q(pt,R<0?11.15:11.55,R*.94),$=ut+2.44;A(L,ut+.25,H,L,$,H,.046,.025);for(let V=0;V<8;V++){const e0=V===0,Z=k(j,10,12.8),J=R*k(j,.23,1),p0=k(j,3.24,3.61),[n0,M0]=e0?Q(pt,R<0?10.48:11.06,R<0?-.17:.09):Q(pt,Z,J),B0=e0?R<0?3.5:3.38:p0;A(L,$,H,n0,B0,M0,.021,.006),W(n0,B0,M0,k(j,.24,.43),240,2,f,.12,{col:()=>is(j),frac:.027,sc:p,size:.054},j)}}const Z0=lt(2521);for(const R of[-1,1]){const[L,H]=Q(pt,R<0?11.15:11.55,R*.94),[$,V]=Q(pt,R<0?10.35:10.83,R*.17),e0=ut+2.75;A(L,ut+2.44,H,$,e0,V,.018,.009);for(let Z=0;Z<7;Z++){const J=.22+.13*Z,p0=[L+($-L)*J,e0-.31*(1-J),H+(V-H)*J],n0=R<0?10.5:11,[M0,B0]=Q(pt,n0+k(Z0,-.32,.32),R*(.64-.79*J+k(Z0,-.14,.14))),_0=k(Z0,2.82,3.13);A(...p0,M0,_0,B0,.008,.002);for(let x0=0;x0<56*T;x0++){const i0=k(Z0,.18,1);At(f,p0[0]+i0*(M0-p0[0]),p0[1]+i0*(_0-p0[1]),p0[2]+i0*(B0-p0[2]),k(Z0,.3,2.95),x0*2.4,Z0()*6.28,k(Z0,.068,.145),Ht(Z0,2).multiplyScalar(k(Z0,.7,1.65)))}}}for(const R of[-1,1]){const L=Be.a0+(R<0?1.7:1.1),[H,$]=Q(pt,L,R*(Be.path+.14)),V=ut+.49;A(H,ut,$,H,V,$,.032,.019);for(let e0=0;e0<5;e0++){const[Z,J]=Q(pt,L+k(j,-.35,.35),R*k(j,.5,1.02)),p0=V+k(j,.08,R<0?.86:.49);A(H,V,$,Z,p0,J,.014,.005),W(Z,p0,J,k(j,.18,.32),118,2,f,.115,void 0,j)}}const $0=lt(3164),{from:It,to:zt}=Xe.lane,L0=Qt(zt,[zt[0]-It[0],zt[1]-It[1]]),h0=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],j0=[];for(const[R,[L,H,$,V]]of h0.entries()){const[e0,Z]=Q(L0,-L,H),J=$+k($0,-.04,.04);A(e0,0,Z,e0,J,Z,.078,.055);const p0=R===1||R===3;if(p0){j0.push(new o0(e0,J,Z));const n0=new qi(.055,7,-Math.PI/2);z.push(n0.rotateX(-Math.PI/2).translate(e0,J,Z))}for(let n0=0;n0<19;n0++){const M0=(n0<6?.15:.66)+$0()*.61,B0=V*k($0,.64,1.04),_0=Ht($0,2);p0&&_0.multiplyScalar(n0<6?.71:.52),At(h,e0,J,Z,-M0,2.4*n0+R,.19*Math.sin(3*R+n0),B0,_0)}}const H0=lt(28002967);for(const{x:R,y:L,z:H}of j0){const $=H0()*Math.PI*2;for(let V=0;V<24;V++){const e0=V/23,Z=1.07+1.43*e0+k(H0,-.18,.18),J=$+2.4*V+k(H0,-.24,.24),p0=k(H0,-.5,.5),n0=k(H0,.33,.435),M0=Ht(H0,2).multiplyScalar(k(H0,.37,.65));M0.r*=1+.37*e0,At(h,R,L,H,-Z,J,p0,n0,M0)}}for(const R of[-1,1])for(const L of[1.3,2.2,4.7,5.6,6.5,7.4]){const[H,$]=Q(We,L,R*.97);for(const V of[-.23,0,.23])for(let e0=0;e0<32;e0++)At(i,H+V*We.ax,.313,$+V*We.az,-k($0,.18,1.35),2.4*e0,0,k($0,.25,.49),Ht($0,2).multiplyScalar(e0%4?1:2.4))}const bt=xc.trees[0],[ct,Gt]=bt.point,Nt=No([f.mats,f.cols,w]);W(ct,1.65,Gt,.65,820,1,f,.08),Nt(),D.push({x:ct,z:Gt,r:.14});const et=(R=!1)=>No([...[f,d,l,p,m,h,r,i,u,g,v,y].flatMap(L=>[L.mats,L.cols]),...R?[]:[D,I],w,x,z,S,E,P.idx]),T0=Qt(Ie.origin,Ie.along),b0=o.beds;let N=!1,X=!1;for(let R=0;R<b0.length;R++){const L=b0[R];if(L.width<.3)continue;const[H,$]=vt(Re,L.x,L.z),V=H>.7&&H<2.2&&$<0&&$>-1.55,[e0,Z]=vt(pt,L.x,L.z),J=L.lane==="elena-north"&&Math.abs(e0+2.86)<.12&&Math.abs(Z)<2.42,[p0,n0]=vt(T0,L.x,L.z),M0=L.lane==="cervantes"&&Math.abs(p0-.72)<.1&&Math.abs(n0+.6)<.1,B0=L.lane==="cervantes"&&Math.abs(p0+1.08)<.1&&Math.abs(n0+.6)<.1,_0=Math.abs($+1.643)<.04,x0=L.lane==="cervantes"&&Math.abs(H-1.44)<.04&&(_0||Math.abs($+2.243)<.04),[i0,g0]=vt(Ft,L.x,L.z),A0=L.lane==="cervantes"&&i0>-6.71&&i0<-4.59&&Math.abs(g0-1.397)<.01;A0&&(N=!0);const w0=L.lane==="cervantes"&&i0>-7.31&&i0<-3.98&&Math.abs(g0+1.403)<.01;w0&&(X=!0);const m0=A0||w0?No([w,f.mats,f.cols,l.mats,l.cols,m.mats,m.cols,i.mats,i.cols]):x0?No([w,f.mats,f.cols,m.mats,m.cols]):M0||B0?No([w,x,f.mats,f.cols,m.mats,m.cols]):J?et(!0):L.lane==="cervantes"&&(V||Wa(L.x,L.z))?et():void 0,W0=L.lane==="cervantes"&&Math.abs(n0+.6)<.1&&p0>-1.8&&p0<-1.4?No([w,x,f.mats,f.cols,m.mats,m.cols]):void 0,it=b0[R-1];it&&it.lane===L.lane&&Math.hypot(it.x-L.x,it.z-L.z)<.9;const U0=Math.floor(L.s/6.5)+(L.nx>0?100:0),tt=lt(U0*7919+L.lane.length*31)(),R0=L.width;{const C0=Math.min(.42,R0*.55),X0=[new yt(.85,.8,.72),new yt(.75,.22,.42),new yt(.45,.3,.75),new yt(.9,.55,.08)][Math.floor(lt(U0*31+7)()*4)];R0>.8&&R%3===1&&W(L.x,.45,L.z,Math.min(.5,R0*.4),180,0,f,.08),W(L.x,.18,L.z,C0,150,0,f,.07,{col:()=>X0.clone().multiplyScalar(k(c,.8,1.1)),frac:.16,sc:m,size:.026})}{const C0=L.lane==="garden"?ut:0,X0=-L.nz,gt=L.nx;if(R%2===0&&R0>.35){const Rt=new G1(1,12,6,0,Math.PI*2,0,Math.PI/2);Rt.scale(Math.min(.6,R0*.6),.2+.06*M(),.45),Rt.rotateY(Math.atan2(L.nx,L.nz)),Rt.translate(L.x,C0+.08,L.z),x.push(Rt);const xt=lt(R*977+U0)();if(xt<.5){const Vt=Math.min(.62,R0*.5)*k(M,.85,1.15);if(W(L.x,C0+.14+Vt*.75,L.z,Vt,560,0,f,.095,M()<.35?{col:()=>new yt(.9,.86,.8),frac:.06,sc:m,size:.02}:void 0,M),L.lane==="elena-north"&&L.nx<0&&Math.abs(L.s-29.25)<.1){const Pt=lt(2461),Ut=new o0(0,1,0);for(let te=0;te<Math.round(560*Math.sqrt(T));te++){const Zt=k(Pt,-.63,1),se=Pt()*Math.PI*2,ie=Math.sqrt(1-Zt*Zt),de=new o0(ie*Math.cos(se),Zt,ie*Math.sin(se)),le=de.clone().multiplyScalar(.94*Vt);le.multiplyScalar(.94+C(le,L.x));const ve=new o0(L.x+le.x,C0+.14+Vt*.75+.85*le.y,L.z+le.z);for(let Ke=0;Ke<4;Ke++){const wo=se+2.4*Ke,Ko=de.clone().add(new o0(.71*Math.cos(wo),k(Pt,-.28,.68),.71*Math.sin(wo))).normalize();bn.setFromUnitVectors(Ut,Ko).multiply(new qs().setFromAxisAngle(Ut,Pt()*Math.PI)),Ys.setScalar(k(Pt,.082,.132)),d.add(Os.compose(ve,bn,Ys),Ht(Pt,1).multiplyScalar(k(Pt,.72,1.62)))}}}}else if(xt<.72){const Vt=xt>.56,Pt=Math.round(120*T);for(let Ut=0;Ut<Pt;Ut++){const te=M()*Math.PI*2,Zt=Math.sqrt(M())*Math.min(.32,R0*.4),se=L.x+Math.cos(te)*Zt,ie=L.z+Math.sin(te)*Zt,de=k(M,.5,.9)*(1-Zt*.8),le=new yt(k(M,.12,.2),k(M,.2,.28),k(M,.12,.18));At(y,se,C0+.1,ie,k(M,-.35,.35)+(Zt>.2?.2:0),M()*6.3,k(M,-.3,.3),de,le),Vt&&M()<.45&&At(m,se+k(M,-.03,.03),C0+.1+de*.95,ie+k(M,-.03,.03),M()*6,M()*6,M()*6,.022,new yt(k(M,.32,.42),k(M,.2,.26),k(M,.62,.78)))}}else{for(let Pt=0;Pt<16;Pt++){const Ut=Pt/16*Math.PI*2+M()*.3,te=Pt<5?k(M,.15,.4):k(M,.6,1.15),Zt=new yt(k(M,.17,.22),k(M,.26,.32),k(M,.22,.27));At(i,L.x,C0+.16,L.z,-te,Ut,0,k(M,.75,1),Zt)}D.push({x:L.x,z:L.z,r:.3})}}const Mt=Math.round(k(M,2,6)*T);for(let Rt=0;Rt<Mt;Rt++){const xt=R0/2+.16+Math.pow(M(),2)*.4,Vt=k(M,-.35,.35),Pt=L.x-L.nx*xt+X0*Vt,Ut=L.z-L.nz*xt+gt*Vt;M()<.7?At(g,Pt,C0+.004,Ut,-Math.PI/2+k(M,-.2,.2),M()*6.3,0,k(M,.025,.04),is(M)):At(v,Pt,C0+.006,Ut,-Math.PI/2+k(M,-.25,.25),M()*6.3,0,k(M,.05,.08),new yt(k(M,.45,.6),k(M,.3,.4),k(M,.12,.18)))}}if(tt<.2){const C0=.75+.35*lt(U0*13)(),X0=new Vo(.62,C0,Math.min(R0,.95)*.9);X0.lookAt(new o0(L.nx,0,L.nz)),X0.translate(L.x,C0/2,L.z),w.push(X0);const gt=340;for(let Mt=0;Mt<gt*T;Mt++){const Rt=c(),xt=k(c,-.3,.3),Vt=Math.min(R0,.95)*.45,Pt=Rt<.35?k(c,-Vt,Vt):(Rt<.7?-1:1)*(Vt-.002),Ut=L.x-L.nz*xt+L.nx*Pt,te=L.z+L.nx*xt+L.nz*Pt,Zt=Rt<.35?C0-.002:k(c,.05,C0);At(d,Ut,Zt,te,k(c,-1.5,1.5),c()*6.3,k(c,-1,1),.065*k(c,.8,1.2),Ht(c,1))}}else if(tt<.62){if(R%2===0){const C0=Math.min(.55,R0*.55),X0=tt<.52;W(L.x,C0*.95,L.z,C0,160,0,f,.07,X0?{col:()=>new yt(k(c,.3,.4),k(c,.45,.55),k(c,.75,.9)),frac:.22,sc:m,size:.018}:{col:()=>new yt(.75,k(c,.02,.06),.04),frac:.08,sc:m,size:.025})}}else if(tt<.8){if(R%2===0){const C0=Math.round(16*T);for(let X0=0;X0<C0;X0++){const gt=c()*Math.PI*2,Mt=k(c,.3,1.1);At(l,L.x+k(c,-.2,.2),k(c,.05,.3),L.z+k(c,-.2,.2),-Mt,gt,0,k(c,.22,.38),Ht(c,0))}}}else if(tt<.88&&R%6===0&&R0>.6){for(let C0=0;C0<3;C0++){const X0=C0/3*Math.PI*2+c(),gt=k(c,.38,.5);W(L.x+Math.cos(X0)*.22,gt*.95+k(c,0,.25),L.z+Math.sin(X0)*.22,gt,200,0,f,.075,{col:()=>new yt(.9,.86,.78),frac:.05,sc:m,size:.02})}D.push({x:L.x,z:L.z,r:.35})}else W(L.x,.18,L.z,.3,90,0,f,.07);if(W0){W0();const C0=lt(25392463),X0=lt(24632539),gt=(Zt,se,ie)=>{const[de,le]=Q(T0,Zt,se);return new o0(de,ie,le)},Mt=new Vo(2,2,2,12,9,6).toNonIndexed(),Rt=Mt.getAttribute("position"),xt=new o0,Vt=new o0;for(let Zt=0;Zt<Rt.count;Zt++){xt.fromBufferAttribute(Rt,Zt),Vt.copy(xt).clampScalar(-.73,.73),xt.sub(Vt).setLength(.27).add(Vt);const{x:se,y:ie,z:de}=xt,ve=.356+(1.125-.071*se+.029*Math.sin(6*se+2*de)+.015*Math.sin(13*se-4*de)-.356)*(.5+.5*ie),Ke=ee.smoothstep(ve,.51,.67),wo=-.872+.153*de+Ke*(.061*de-.055+.013*Math.sin(8*se+5*ie)),Ko=gt(-2.074+.49*se+.008*Math.sin(5*ie+3*de),wo,ve);Rt.setXYZ(Zt,Ko.x,Ko.y,Ko.z)}Mt.computeVertexNormals(),w.push(Mt);const Pt=new Jo,Ut=new o0,te=new o0;for(let Zt=0;Zt<Rt.count;Zt+=3){Pt.setFromAttributeAndIndices(Rt,Zt,Zt+1,Zt+2).getNormal(Ut);const ie=-(Ut.x*T0.cx+Ut.z*T0.cz)<-.65?530:2450,de=Math.floor(Pt.getArea()*ie*Math.sqrt(T)+C0());for(let le=0;le<de;le++){if(te.lerpVectors(Pt.a,Pt.b,C0()).lerp(Pt.c,1-Math.sqrt(C0())),te.y<.54)continue;const ve=Ht(C0,1).multiplyScalar(k(C0,.78,1.52)+.43*Ut.y);ve.r*=1.45,ve.b*=.78;const Ke=k(C0,.038,.067)*ee.smoothstep(te.y,.53,.613);At(d,te.x,te.y,te.z,k(C0,.25,2.7),C0()*6.28,C0()*6.28,Ke,ve)}}for(const Zt of[-1.76,-1.974,-2.21,-2.406]){const se=gt(Zt,-.473,.369),ie=gt(Zt-.03,-.527,.908);A(se.x,se.y,se.z,ie.x,ie.y,ie.z,.014,.008);for(let de=0;de<5;de++){const le=gt(Zt+k(X0,-.114,.106),k(X0,-.639,-.412),k(X0,1.102,1.316));A(ie.x,ie.y,ie.z,le.x,le.y,le.z,.006,.002);for(let ve=0;ve<40*T;ve++)te.lerpVectors(ie,le,Math.sqrt(X0())),At(f,te.x,te.y,te.z,k(X0,.18,2.4),ve*2.4,X0()*6.28,k(X0,.045,.083),Ht(X0,2).multiplyScalar(k(X0,.73,1.37)));if(de%2===0)for(let ve=0;ve<5;ve++)te.lerpVectors(ie,le,k(X0,.91,1)),At(m,te.x,te.y,te.z,X0()*3,ve*2.4,X0()*6.28,k(X0,.016,.026),new yt(.39,.51,.92))}}}if(m0==null||m0(),x0){const C0=lt(_0?22652539:25392265),X0=new Go(1,3),gt=X0.getAttribute("position"),Mt=se=>Math.sign(se)*Math.pow(Math.abs(se),.69);for(let se=0;se<gt.count;se++){const ie=Mt(gt.getX(se)),de=Mt(gt.getY(se)),le=Mt(gt.getZ(se)),ve=.013*Math.sin(10*le+4*ie)+.009*Math.cos(9*ie-3*le),Ke=(_0?.248-.094*le:.435-.047*le)+ve,wo=_0?-.122+le*.198:le*.368,Ko=_0?-.012:.096,[ai,ci]=Q(Re,H+ie*((_0?.327:.389)+ve),$+wo);gt.setXYZ(se,ai,Ko+(.5+.5*de)*(Ke-Ko),ci)}X0.computeVertexNormals(),w.push(X0);const Rt=new Jo,xt=new o0,Vt=new o0,Pt=new o0,Ut=new o0,te=new o0,Zt=new Ne;for(let se=0;se<gt.count;se+=3){Rt.setFromAttributeAndIndices(gt,se,se+1,se+2).getNormal(xt);const ie=-xt.x*Re.ax-xt.z*Re.az,de=Math.floor(2350*Math.sqrt(T)*Rt.getArea()*Math.max(.12,ie,.88*xt.y)+C0());for(let le=0;le<de;le++){if(Vt.lerpVectors(Rt.a,Rt.b,C0()).lerp(Rt.c,1-Math.sqrt(C0())),Vt.y<(_0?.124:.185))continue;Pt.set(0,1,0),Math.abs(xt.y)>.94&&Pt.set(1,0,0),Pt.cross(xt).normalize().applyAxisAngle(xt,C0()*6.28).addScaledVector(xt,k(C0,.31,1.03)).normalize(),Ut.crossVectors(Pt,xt).normalize().applyAxisAngle(Pt,k(C0,-.68,.68)),Zt.makeBasis(Ut,Pt,te.crossVectors(Ut,Pt));const ve=Ht(C0,2).multiplyScalar(k(C0,1.05,1.93)+.55*Math.max(0,xt.y));ve.r*=1.38,ve.b*=.71;const[,Ke]=vt(Re,Vt.x,Vt.z),wo=Math.min(k(C0,.048,.076),.82*(-1.53-Ke));d.add(Zt.scale(te.set(1.18*wo,wo,wo)).setPosition(Vt),ve)}}}}if(N){const R=lt(24632539),L=new Vo(2,2,2,22,8,6).toNonIndexed(),H=L.getAttribute("position"),$=new o0,V=new o0;for(let n0=0;n0<H.count;n0++){$.fromBufferAttribute(H,n0),V.copy($).clampScalar(-.73,.73),$.sub(V).setLength(.27).add(V);const{x:M0,y:B0,z:_0}=$,i0=.36+(1.22-.032*M0+.047*Math.sin(6*M0+1.8*_0)+.026*Math.sin(14*M0-3*_0)-.36)*(.5+.5*B0),g0=ee.smoothstep(i0,.515,.695),A0=1.172+.202*_0+g0*(.043*_0-.036+.018*Math.sin(9*M0+4*B0)),[w0,m0]=Q(Ft,-5.55+1.285*M0,A0);H.setXYZ(n0,w0,i0,m0)}L.computeVertexNormals(),w.push(L);const e0=new Jo,Z=new o0;for(let n0=0;n0<H.count;n0+=3){e0.setFromAttributeAndIndices(H,n0,n0+1,n0+2).getNormal(Z);const B0=-Z.x*Ft.cx-Z.z*Ft.cz<-.6?320:1900,_0=Math.floor(B0*e0.getArea()*Math.sqrt(T)+R());for(let x0=0;x0<_0;x0++){if($.lerpVectors(e0.a,e0.b,R()).lerp(e0.c,1-Math.sqrt(R())),$.y<.528)continue;const i0=Ht(R,2).multiplyScalar(k(R,.63,1.31)+.26*Z.y);i0.b*=.76;const g0=k(R,.042,.074)*ee.smoothstep($.y,.52,.61);At(d,$.x,$.y,$.z,k(R,.24,2.58),R()*6.28,R()*6.28,g0,i0)}}const J=lt(28002463),p0=lt(24552463);for(const n0 of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[M0,B0]=Q(Ft,n0,1.56),[_0,x0]=Q(Ft,n0+.026,1.48);A(M0,.364,B0,_0,1.018,x0,.016,.009);for(let i0=0;i0<5;i0++){const[g0,A0]=Q(Ft,n0+k(J,-.145,.114),k(J,1.34,1.56)),w0=k(J,1.23,1.446);A(_0,1.018,x0,g0,w0,A0,.006,.002);for(let m0=0;m0<Math.round(31*T);m0++){const E0=Math.sqrt(p0());At(f,_0+E0*(g0-_0),1.018+E0*(w0-1.018),x0+E0*(A0-x0),k(p0,.2,2.41),m0*2.4,p0()*6,k(p0,.041,.079),Ht(p0,2))}if(i0===1||i0===4)for(let m0=0;m0<4;m0++)At(m,g0,w0,A0,J()*6,m0*2.4,J()*6,k(J,.014,.024),new yt(.37,.49,.85))}}}if(X){const R=lt(24642265),L=lt(25392464),H=new Vo(2,2,2,30,7,6).toNonIndexed(),$=H.getAttribute("position"),V=new o0,e0=new o0,Z=i0=>.438+.43*Math.exp(-(((i0+6.07)/.684)**2))+.391*Math.exp(-(((i0+4.61)/.505)**2))+.078*Math.sin(5*i0-1.58);for(let i0=0;i0<$.count;i0++){V.fromBufferAttribute($,i0),e0.copy(V).clampScalar(-.62,.62),V.sub(e0).setLength(.38).add(e0);const{x:g0,y:A0,z:w0}=V,m0=-5.635+1.96*g0,E0=Z(m0)+.041*Math.sin(8*m0+3*w0)+.019*Math.cos(13*m0-7*w0),W0=-.013+(.5+.5*A0)*(E0+.013),it=-1.363+.294*w0+.048*Math.sin(4*m0+A0)+.023*Math.sin(10*m0+4*A0)-.04*A0*A0,[U0,tt]=Q(Ft,m0,it);$.setXYZ(i0,U0,W0,tt)}H.computeVertexNormals(),w.push(H);const J=new Jo,p0=new o0,n0=new o0,M0=new o0,B0=new o0,_0=new Ne;for(let i0=0;i0<$.count;i0+=3){J.setFromAttributeAndIndices($,i0,i0+1,i0+2).getNormal(p0);const g0=p0.x*Ft.cx+p0.z*Ft.cz,A0=1730*Math.max(.125,g0,.86*p0.y),w0=Math.floor(J.getArea()*A0*Math.sqrt(T)+L());for(let m0=0;m0<w0;m0++){if(V.lerpVectors(J.a,J.b,L()).lerp(J.c,1-Math.sqrt(L())),V.y<.128)continue;n0.set(0,1,0),Math.abs(p0.y)>.94&&n0.set(1,0,0),n0.cross(p0).normalize().applyAxisAngle(p0,L()*6.28).addScaledVector(p0,k(L,.29,1.19)).normalize(),M0.crossVectors(n0,p0).normalize().applyAxisAngle(n0,k(L,-.68,.68)),_0.makeBasis(M0,n0,B0.crossVectors(M0,n0));const E0=k(L,.056,.092),W0=Ht(L,2).multiplyScalar(k(L,.85,1.57)+.43*p0.y);W0.b*=.81,d.add(_0.scale(B0.set(1.18*E0,E0,E0)).setPosition(V),W0)}}const x0=lt(22652464);for(const i0 of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[g0,A0]=Q(Ft,i0,-1.402),[w0,m0]=Q(Ft,i0+.023,-1.264),E0=.67*Z(i0);A(g0,-.012,A0,w0,E0,m0,.014,.008);for(let W0=0;W0<5;W0++){const it=i0+k(R,-.17,.16),[U0,tt]=Q(Ft,it,k(R,-1.325,-1.018)),R0=Z(it)+k(R,.02,.168);A(w0,E0,m0,U0,R0,tt,.006,.002);for(let C0=0;C0<Math.round(24*T);C0++){const X0=Math.sqrt(x0());At(f,w0+X0*(U0-w0),E0+X0*(R0-E0),m0+X0*(tt-m0),k(x0,.18,2.24),C0*2.4,x0()*6,k(x0,.046,.085),Ht(x0,2).multiplyScalar(k(x0,.91,1.57)))}if(W0===1||W0===4)for(let C0=0;C0<5;C0++)At(m,U0,R0,tt,R()*6,C0*2.4,R()*6,k(R,.014,.025),new yt(.75,k(R,.059,.153),.034))}}}const s0=(R,L=b)=>{const H=new u1(R.map(([M0,B0,_0])=>{const[x0,i0]=Q(pt,M0,B0);return new o0(x0,_0,i0)})),$=H.getLength(),V=R.length*3,e0=10,Z=new c1(H,V,1,e0),J=Z.getAttribute("position"),p0=Z.getAttribute("normal"),n0=new o0;for(let M0=0;M0<=V;M0++){const B0=M0/V;H.getPointAt(B0,n0);const _0=H.getUtoTmapping(B0,B0*$)*(R.length-1),x0=Math.min(R.length-2,Math.floor(_0)),i0=ee.lerp(R[x0][3],R[x0+1][3],_0-x0);for(let g0=0;g0<=e0;g0++){const A0=M0*(e0+1)+g0,w0=i0*(1+.075*Math.sin(6*Math.PI*g0/e0+3*B0));J.setXYZ(A0,n0.x+w0*p0.getX(A0),n0.y+w0*p0.getY(A0),n0.z+w0*p0.getZ(A0))}}return L.push(Z),H},u0=[],z0=R=>s0(R.map(([L,H,$,V])=>{const[e0,Z]=vt(pt,ct+L,Gt+H);return[e0,Z,$,V]}),u0);z0([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const v0=[],P0=(R,L,H,$)=>{const V=new Go(1,1),e0=V.getAttribute("position");for(let Z=0;Z<e0.count;Z++){const J=e0.getX(Z),p0=e0.getZ(Z),n0=e0.getY(Z),M0=$*(1+.08*Math.sin(5*J+3*p0+12*R)+.06*Math.cos(6*p0-4*n0));e0.setXYZ(Z,ct+R+J*M0,H+n0*M0*1.25,Gt+L+p0*M0)}v0.push(V),w.push(V)};P0(.013,.014,1.83,.175);const D0=lt(23422540);for(let R=0;R<7;R++){const L=R*2.4,H=Math.sin(L),$=Math.cos(L);R<3&&z0([[0,.006,.228,.028],[H*.075,$*.075,.119,.026],[H*.125,$*.125,.067,.009]]);const V=k(D0,1.42,1.68);z0([[.014,.01,1.01+R*.018,.033],[H*.148,$*.148,1.18+R*.024,.021],[H*.32,$*.32,V,.008]]),P0(H*.302,$*.302,V+.106,.127+.01*Math.cos(3*L))}const G0=new Go(1,5).getAttribute("position");for(let R=0;R<G0.count;R++){const L=G0.getX(R),H=G0.getY(R),$=G0.getZ(R),V=.475+.024*Math.sin(10*L+4*$)+.017*Math.cos(13*$-7*H)+.03*H;G0.setXYZ(R,ct+L*V,1.71+H*V*.91,Gt+$*V)}const q0=new Jo,N0=new o0,ft=new o0,Y0=Math.min(1,Math.sqrt(.5/T)),rt=new o0,dt=new o0;for(let R=0;R<Math.round(650*T);R++){const L=3*Math.floor(D0()*G0.count/3);rt.fromBufferAttribute(G0,L).lerp(dt.fromBufferAttribute(G0,L+1),D0()),rt.lerp(dt.fromBufferAttribute(G0,L+2),1-Math.sqrt(D0()));const H=Math.atan2(rt.x-ct,rt.z-Gt),$=Math.acos(ee.clamp((rt.y-1.71)/.48,-1,1)),V=rt.clone().add(new o0(rt.x-ct,rt.y-1.71,rt.z-Gt).normalize().multiplyScalar(k(D0,.044,.103)));let e0=1/0;for(const Z of v0){const J=Z.getAttribute("position");for(let p0=0;p0<J.count;p0+=3){q0.setFromAttributeAndIndices(J,p0,p0+1,p0+2).closestPointToPoint(V,N0);const n0=N0.distanceToSquared(V);n0<e0&&(e0=n0,ft.copy(N0))}}V.sub(ft).clampLength(0,.142).add(ft),A(ft.x,ft.y,ft.z,V.x,V.y,V.z,.0035,.0016,u0);for(let Z=0;Z<4;Z++){dt.lerpVectors(ft,V,(Z+1)/4);const J=Ht(D0,2).multiplyScalar(k(D0,.61,1.44));J.r*=1.38,At(f,dt.x,dt.y,dt.z,$*.4+k(D0,-1.02,1.02),H+k(D0,-1.1,1.1),D0()*6.28,k(D0,.056,.091)*Y0,J)}}const V0=lt(2538);for(let R=0;R<22;R++){const L=2.45-R*.228,[H,$]=Q(pt,-2.49+.01*L,L),V=k(V0,.275,.33);A(H,0,$,H,V,$,.022,.012,b),W(H,V,$,.166,91,1,d,.061,void 0,V0);const[e0,Z]=Q(pt,-3.18+.01*L,L);A(e0,0,Z,e0,.145,Z,.014,.007,b),W(e0,k(V0,.135,.235),Z,.17,48,1,f,.081,void 0,V0)}const at=lt(22032),[St,_t]=Q(pt,-2.96,.36);for(let R=0;R<8;R++){const L=k(at,-3.05,-2.82),H=.045+R*.084,[$,V]=Q(pt,L,H),e0=k(at,.68,.85)-.28*Math.abs(H-.38);A(St,0,_t,$,e0,V,.017,.006,b);for(let Z=0;Z<3;Z++){const J=.33+Z*.23,[p0,n0]=Q(pt,L+k(at,-.055,.078),H+k(at,-.045,.045)),M0=e0*J+.105;A(St+($-St)*J,e0*J,_t+(V-_t)*J,p0,M0,n0,.006,.002,b),W(p0,M0,n0,k(at,.112,.156),52,Z===2?2:1,f,.084,void 0,V0)}}{(($,V,e0,Z,J)=>{for(let p0=0;p0<J*T;p0++){const n0=M()*V,B0=(M()<.5?-1:1)*(e0-.03-Math.pow(M(),3)*.4),_0=$.ox+$.ax*n0+$.cx*B0,x0=$.oz+$.az*n0+$.cz*B0;M()<.62?At(g,_0,Z+.006,x0,-Math.PI/2+k(M,-.45,.45),M()*6.3,k(M,-.3,.3),k(M,.04,.065),is(M).multiplyScalar(k(M,.85,1.25))):At(v,_0,Z+.012,x0,-Math.PI/2+k(M,-.6,.6),M()*6.3,k(M,-.6,.6),k(M,.07,.11),new yt(k(M,.42,.58),k(M,.28,.38),k(M,.1,.16)))}})(Ce,co,ue,Kt,64);const L=lt(60613);(($,V,e0,Z,J,p0)=>{for(let n0=0;n0<p0;n0++){const M0=k(L,V,e0),_0=(n0%2===0?-1:1)*(Z-k(L,.28,.8)),x0=Math.round(k(L,7,15));for(let i0=0;i0<x0;i0++){const g0=Math.pow(L(),.7)*k(L,.16,.32),A0=L()*Math.PI*2,w0=M0+Math.cos(A0)*g0*1.6,m0=Math.max(-Z+.22,Math.min(Z-.22,_0+Math.sin(A0)*g0)),E0=$.ox+$.ax*w0+$.cx*m0,W0=$.oz+$.az*w0+$.cz*m0;if(L()<.72)At(g,E0,J+.006+i0*4e-4,W0,-Math.PI/2+k(L,-.3,.3),L()*6.3,k(L,-.25,.25),k(L,.075,.11),is(L).multiplyScalar(k(L,1,1.3)));else{const U0=L()<.5?new yt(k(L,.5,.62),k(L,.33,.42),k(L,.1,.15)):new yt(k(L,.32,.42),k(L,.2,.26),k(L,.08,.12));At(v,E0,J+.02,W0,-Math.PI/2+k(L,-.7,.7),L()*6.3,k(L,-.9,.9),k(L,.11,.16),U0)}}}})(Ce,1,co-.3,ue,Kt,3)}for(const R of o.climbers){const L=R.q[0]-R.p[0],H=R.q[1]-R.p[1],$=Math.hypot(L,H);if($<1)continue;const V=L/$,e0=H/$,[Z,J]=To(...R.p),p0=Z>29&&Z<29.6&&J<-1.7&&J>-2.1,n0=Z>8&&Z<26.1&&Math.abs(J)<2.3||p0?et():void 0,[M0,B0]=vt(pt,...R.p),_0=Math.hypot(M0+3.384,B0-2.459)<.05&&Math.abs($-17.1)<.05&&Math.abs(R.top-1.95)<.01,[x0,i0]=vt(Re,...R.p),g0=Math.abs(x0-1.205)<.02&&Math.abs(i0+1.261)<.02,A0=Math.max(1,Math.floor($/3.2));for(let w0=0;w0<A0;w0++){if(c()>.8&&R.base===void 0)continue;const m0=(w0+.5)*($/A0)+(R.base===void 0?k(c,-.6,.6):0),E0=R.base===void 0?k(c,1.4,2.6):$,W0=R.p[0]+V*(R.stemAt??m0)+R.n[0]*.12,it=R.p[1]+e0*(R.stemAt??m0)+R.n[1]*.12;if(n(W0,it,.05))continue;const U0=_0&&w0===0?et():void 0,tt=0;A(W0-R.n[0]*.06,tt,it-R.n[1]*.06,W0-R.n[0]*.04,R.top*.7,it-R.n[1]*.04,.045,.028);for(let C0=0;C0<2;C0++){const X0=k(c,-.5,.5);c(),A(W0-R.n[0]*.04,R.top*.45,it-R.n[1]*.04,W0+V*X0-R.n[0]*.03,R.top-k(c,.3,.6),it+e0*X0-R.n[1]*.03,.018,.01)}const R0=Math.round(E0*62*T);for(let C0=0;C0<R0;C0++){const X0=k(c,-.5,.5)*E0,gt=Math.pow(c(),.7),Mt=R.top+.2-gt*(R.base===void 0?Math.min(2.4,R.top*.85):R.top-R.base)*(.55+.45*Math.cos(X0*1.4));if(Mt<.25)continue;const Rt=.08+k(c,0,.3)*(1-gt*.6)+(Mt>R.top-.25?k(c,-.35,.05):0),xt=k(c,.14,.26),Vt=c(),Pt=Math.round(k(c,14,26)),Ut=is(c);Vt<.25&&Ut.setRGB(k(c,.42,.55),k(c,.01,.03),k(c,.08,.14));for(let te=0;te<Pt+14;te++){const Zt=k(c,-1,1)*xt,se=k(c,-1,.6)*xt,ie=k(c,-.4,1)*xt,de=R.p[0]+V*(m0+X0+Zt)+R.n[0]*(Rt+ie),le=Mt+se,ve=R.p[1]+e0*(m0+X0+Zt)+R.n[1]*(Rt+ie);if(le<.15||n(de,ve,-.05)&&le<2)continue;const Ke=g0&&vt(Re,de,ve)[0]<1.99?No([f.mats,f.cols,p.mats,p.cols]):void 0;if(te<Pt){const wo=Ut.clone().multiplyScalar(k(c,.8,1.15));At(p,de,le,ve,c()*6,c()*6,c()*6,k(c,.045,.07),wo)}else At(f,de,le,ve,c()*6,c()*6,c()*6,k(c,.08,.12),Ht(c,1));Ke==null||Ke()}}for(const C0 of[1.2,2,2.8]){if(R.base!==void 0||C0>R.top-.15||C0<tt+.3)continue;const X0=R.p[0]+V*m0+R.n[0]*.035,gt=R.p[1]+e0*m0+R.n[1]*.035;P.obox(X0,gt,V,e0,E0+.4,.008,C0-.004,C0+.004)}U0==null||U0(),I.push({x:W0,z:it,kind:"cicada"})}if(_0){const w0=lt(2203),m0=lt(22033),E0=(W0,it,U0=!1)=>{const tt=s0(W0.map(([R0,C0],X0)=>{const[gt,Mt]=vt(pt,R.p[0]+V*R0+R.n[0]*.094,R.p[1]+e0*R0+R.n[1]*.094);return[gt,Mt,C0,it*.77**X0]}));for(let R0=1;R0<W0.length;R0++)if(!(W0[R0][1]<.9))for(let C0=0;C0<4;C0++){const X0=tt.getPoint((R0-1+(C0+.85)/4)/(W0.length-1)),gt=(C0%2?-1:1)*k(m0,.065,.19),Mt=k(m0,.032,.125),Rt=X0.clone().add(new o0(V*gt+R.n[0]*Mt,k(m0,-.14,.09),e0*gt+R.n[1]*Mt));A(X0.x,X0.y,X0.z,Rt.x,Rt.y,Rt.z,.004,.0015,b);for(let xt=0;xt<Math.round(17*T);xt++){const{x:Vt,y:Pt,z:Ut}=X0.clone().lerp(Rt,w0());U0&&xt%5===0&&At(p,Vt,Pt,Ut,w0()*6,w0()*6,w0()*6,.063,is(w0)),At(f,Vt,Pt,Ut,k(w0,.2,2.9),w0()*6.28,w0()*6.28,k(w0,.082,.153),Ht(w0,1).multiplyScalar(k(w0,.4,.95)))}}};E0([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),E0([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),E0([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),E0([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),E0([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),E0([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),E0([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),E0([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),E0([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),E0([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),E0([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}n0==null||n0()}const Wt=(R,L,H,$,V)=>{if(n(R,L,.3))return;const e0=lt(Math.round(R*1009+L*1709)),Z=lt(Math.round(L*1777+R*379)),J=new o0(R+k(e0,-.14,.14),H*.49,L+k(e0,-.14,.14));A(R,0,L,J.x,J.y,J.z,.16,.11);const p0=V?6:5;for(let n0=0;n0<=p0;n0++){const M0=n0*2*Math.PI/p0+k(e0,-.25,.25),B0=n0===p0?0:$*k(e0,.36,.52),_0=new o0(R+Math.cos(M0)*B0,H*(n0===p0?.87:k(e0,.65,.78)),L+Math.sin(M0)*B0);A(J.x,J.y,J.z,_0.x,_0.y,_0.z,.084,.043);for(let x0=0;x0<6;x0++){const i0=M0+x0*2.4,g0=$*k(e0,.11,.27),A0=_0.clone().add(new o0(g0*Math.cos(i0),$*k(e0,-.025,.21),g0*Math.sin(i0)));A(_0.x,_0.y,_0.z,A0.x,A0.y,A0.z,.034,.012);const w0=$*k(e0,.14,.21);G(A0.x,A0.y,A0.z,w0*.82,.84);for(let m0=0;m0<18;m0++){const E0=m0*2.4+i0,W0=(m0+.5)/9-1,it=Math.sqrt(1-W0*W0),U0=new o0(Math.cos(E0)*it,W0*.84,Math.sin(E0)*it).multiplyScalar(w0),tt=A0.clone().addScaledVector(U0,.53),R0=A0.clone().add(U0);A(A0.x,A0.y,A0.z,R0.x,R0.y,R0.z,.011,.004);for(let C0=0;C0<Math.ceil(6+6*T);C0++){const X0=R0.clone().lerp(tt,Z()*.42);At(f,X0.x,X0.y,X0.z,k(Z,.55,2.25),Math.PI/2-E0+k(Z,-1.35,1.35),k(Z,-.75,.75),k(Z,.1,.18),Ht(Z,x0%3===0?2:0))}}}}D.push({x:R,z:L,r:.3}),I.push({x:R,z:L,kind:"cicada"})},Et=(R,L,H)=>{const $=R+k(c,-.4,.4),V=L+k(c,-.4,.4);A(R,0,L,$,H,V,.26,.2,S),A($,H-.6,V,$,H+.15,V,.3,.34,S);const e0=26;for(let Z=0;Z<e0;Z++){const J=Z%3===0,p0=J?k(c,.35,.75):k(c,-.45,.1),n0=Z*2.399+c()*.25;At(r,$,H+(J?.12:0),V,p0,n0,k(c,-.15,.15),(J?.75:1)*k(c,.9,1.15),Ht(c,2))}D.push({x:R,z:L,r:.35})},F0=(R,L,H)=>{A(R,0,L,R,H*.3,L,.12,.1);const $=new yo(.06,.5,H-.7,10,6),V=$.getAttribute("position");for(let Z=0;Z<V.count;Z++){const J=V.getY(Z)/(H-.7)+.5,p0=Math.sin(Math.min(1,(1-J)*1.25)*Math.PI*.5)*.5+.04,n0=Math.atan2(V.getZ(Z),V.getX(Z)),M0=p0*(.9+.15*Math.sin(n0*5+J*9));V.setXYZ(Z,Math.cos(n0)*M0,V.getY(Z),Math.sin(n0)*M0)}$.computeVertexNormals(),$.translate(R,.7+(H-.7)/2,L),w.push($);const e0=Math.round(1700*T);for(let Z=0;Z<e0;Z++){const J=c(),p0=.6+J*(H-.6),n0=.55*Math.sin(Math.min(1,(1-J)*1.25)*Math.PI*.5)*(.85+.25*c())+.05,M0=c()*Math.PI*2;At(d,R+Math.cos(M0)*n0,p0,L+Math.sin(M0)*n0,k(c,-1.2,0),M0+Math.PI/2,k(c,-.5,.5),k(c,.13,.18),Ht(c,1))}},[Q0,ht]=Q(pt,-2.93,-.24);if(!n(Q0,ht,.3)){const R=lt(22031);s0([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),s0([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const L=lt(22034);for(const H of[-1,1]){const $=H<0?-.88:.36,V=H<0?2.24:2.56;for(let e0=0;e0<5;e0++){const Z=k(R,-3.05,-2.42),J=H*(.32+e0*.29),p0=k(R,2.71,3.16),n0=s0([[-2.86,$,V,.033],[(Z-2.86)/2,$*.45+J*.55,V+(p0-V)*.37,.021],[Z,J,p0,.008]]),[M0,B0]=Q(pt,Z,J);W(M0,p0,B0,k(R,.26,.41),162,1,f,.155,void 0,L);const _0=n0.getPoint(.64),[x0,i0]=Q(pt,Z+.115,J+H*.09),g0=Math.max(2.45,p0-.28);A(_0.x,_0.y,_0.z,x0,g0,i0,.014,.003,b),W(x0,g0,i0,k(R,.124,.195),59,1,f,.14,void 0,L)}}}Wt(-149.3,37,4.6,2.6,!0),Wt(-147.2,42.8,4.2,2.4,!0),Wt(-168.46,11.7,6,3.4,!1),Wt(-163,15.9,5.2,3,!1),Wt(-175.35,7,4.4,3,!0),Wt(-158.37,62.56,4,2.2,!0),Wt(-139,47,5,3,!1),Wt(-166.5,79.7,4.2,2.4,!0);const nt=et();Et(-188.4,75.6,9),nt();for(const[R,L,H]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])Et(R,L,H);for(const[R,L,H]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])F0(R,L,H);const st=(R,L,H)=>{for(let V=0;V<34;V++){const e0=V/34,Z=.15+e0*1.15,J=new yt(k(c,.1,.14),k(c,.2,.25),k(c,.15,.19));At(i,R,.04,L,-Z,V*2.399+c()*.2,0,H*(1.05-e0*.45)*k(c,.9,1.1),J)}D.push({x:R,z:L,r:.35*H+.2})},Y=(R,L,H=1)=>{for(let $=0;$<12;$++){const V=c()*6.3,e0=k(c,.1,.6);A(R,0,L,R+Math.sin(V)*Math.sin(e0)*.5*H,Math.cos(e0)*.5*H,L+Math.cos(V)*Math.sin(e0)*.5*H,.012*H,.01*H),At(i,R+Math.sin(V)*Math.sin(e0)*.5*H,Math.cos(e0)*.5*H,L+Math.cos(V)*Math.sin(e0)*.5*H,-e0-.2,V,k(c,-.3,.3),k(c,.5,.75)*H,Ht(c,0))}for(let $=0;$<4;$++){const V=R+k(c,-.25,.25),e0=k(c,.85,1.1)*H,Z=L+k(c,-.25,.25);A(R,0,L,V,e0,Z,.009*H,.005*H),At(m,V,e0,Z,0,c()*6,1.4,.06,new yt(.8,.28,.03))}D.push({x:R,z:L,r:.4})};Et(-169.9,11.6,5.4),Et(-169.7,28.4,4.3),Y(-178.87,26.5,2.4),Y(-178.15,26.19,2.1),Y(-172.2,28.4),st(-178,28.1,.75),st(-183.1,12.5,.9),st(-169.4,12.2,.7);const f0=(R,L,H,$,V,e0,Z=0,J=0)=>{const p0=Math.hypot(H-R,$-L),n0=(H-R)/p0,M0=($-L)/p0,B0=new Vo(p0-Z,V-.08,e0-.1);if(J>0){const x0=B0.getAttribute("position");for(let i0=0;i0<x0.count;i0++)x0.getX(i0)<0&&x0.setX(i0,x0.getX(i0)+J)}B0.rotateY(-Math.atan2(M0,n0)),B0.translate((R+H-Z*n0)/2,(V-.08)/2,(L+$-Z*M0)/2),w.push(B0);const _0=Math.round(p0*e0*260*T);for(let x0=0;x0<_0;x0++){const i0=k(c,0,p0-Z),g0=c();let A0=k(c,-.5,.5)*e0,w0=k(c,.05,V);g0<.4?w0=V+k(c,-.04,.02):A0=(g0<.7?-.5:.5)*e0+k(c,-.03,.03);const m0=i0<J?No([d.mats,d.cols]):void 0;At(d,R+n0*i0-M0*A0,w0,L+M0*i0+n0*A0,k(c,-1.5,1.5),c()*6.3,k(c,-1,1),.07*k(c,.8,1.2),Ht(c,1)),m0==null||m0()}for(let x0=.3;x0<p0-Z;x0+=.6)D.push({x:R+n0*x0,z:L+M0*x0,r:e0*.5+.05})};for(const[R,L,H]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const $=R<=.2?et(!0):void 0,V=R===3.1?4.75-R:0;f0(...Q(Ft,R,1.23),...Q(Ft,L,1.23),H,.59,0,V);for(let e0=R+.28;e0<L;e0+=.47){const[Z,J]=Q(Ft,e0,1.11),p0=e0<R+V?et(!0):void 0;W(Z,H-.1,J,.24,95,0,f,.072,{col:()=>new yt(.36,.45,.84),frac:.24,sc:m,size:.043}),p0==null||p0()}$==null||$()}{const R=lt(22862540),L=new Vo(2,2,2,27,9,6).toNonIndexed(),H=L.getAttribute("position");for(let W0=0;W0<H.count;W0++){const it=H.getX(W0),U0=H.getY(W0),tt=H.getZ(W0),R0=ee.smoothstep(U0,.35,1),C0=1-ee.smoothstep(it,-1,-.74),X0=1.63+1.49*it+C0*(.093*tt*tt+.06*R0),gt=ee.smoothstep(X0,2.02,3.1),Mt=1.29-.15*C0+.044*Math.sin(X0*5+tt)+.024*Math.cos(13*X0-tt)-.047*tt*tt,Rt=ee.lerp(Mt,1.46,gt),xt=U0===-1?-.01:.24+(Rt-.24)*(.5+.5*U0),Vt=ee.clamp(.235+.2*X0,.425,.835),Pt=1-ee.smoothstep(xt-Vt,.03,.35),Ut=1.284+tt*(.235-.042*R0-.046*C0)+.013*Math.sin(9*X0+U0),te=ee.lerp(Ut,1.23+.245*tt,gt),Zt=ee.lerp(te,.984+.009*Math.sin(13*X0),Pt*Math.max(0,-tt)),[se,ie]=Q(Ft,X0,Zt);H.setXYZ(W0,se,xt,ie)}L.computeVertexNormals(),w.push(L);const $=new o0,V=new o0,e0=new o0,Z=new o0,J=new o0,p0=new o0,n0=new o0,M0=new Ne,B0=new o0,_0=new o0,x0=lt(25402286),i0=lt(22862541),g0=new Jo($,V,e0);for(let W0=0;W0<H.count;W0+=3){$.fromBufferAttribute(H,W0),V.fromBufferAttribute(H,W0+1),e0.fromBufferAttribute(H,W0+2),g0.getNormal(Z);const it=-Z.x*Ft.cx-Z.z*Ft.cz,U0=-Z.x*Ft.ax-Z.z*Ft.az,tt=Math.max(.08,it,U0*1.52,Z.y*.55),R0=Math.floor(685*Math.sqrt(T)*g0.getArea()*tt+R());for(let C0=0;C0<R0;C0++){n0.lerpVectors($,V,R()).lerp(e0,1-Math.sqrt(R()));const[X0,gt]=vt(Ft,n0.x,n0.z);if(n0.y<Math.min(.87,Math.max(.45,.26+.2*X0)))continue;p0.set(0,1,0),Math.abs(Z.y)>.94&&p0.set(1,0,0),p0.cross(Z).normalize().applyAxisAngle(Z,x0()*Math.PI);const Mt=ee.smoothstep(n0.y,.58,1.37),Rt=ee.smoothstep(X0,2.16,3.1),xt=ee.smoothstep(X0,.31,2.95)*(.36+.64*Mt),Vt=Ht(x0,x0()<.26+.55*xt?2:1).multiplyScalar((k(x0,.86,1.51)+.28*Mt)*(1+.19*xt));Vt.r*=1+.28*Mt+.21*xt,Vt.b*=1-.14*Mt-.17*xt;for(const Pt of[-1,1]){J.copy(p0).multiplyScalar(Pt).addScaledVector(Z,k(x0,.27,.83)),J.y+=k(x0,-.21,.16)+.25*Mt,J.normalize(),B0.crossVectors(J,Z).normalize().applyAxisAngle(J,k(x0,-.62,.62)),M0.makeBasis(B0,J,_0.crossVectors(B0,J));const Ut=.89*(gt-.921);M0.scale(_0.setScalar(Math.min(Ut,k(x0,.049-.01*Rt,.09-.025*Rt)))).setPosition(n0),d.add(M0,Vt.clone().multiplyScalar(k(x0,.79,1.18)))}if(n0.y>1.01&&gt<1.26&&i0()<.031){const Pt=new yt(.35,.48,.91).multiplyScalar(k(i0,.81,1.13));for(let Ut=0;Ut<4;Ut++)At(m,n0.x,n0.y,n0.z,i0()*6,Ut*2.4,i0()*6,k(i0,.024,.043),Pt)}}}const A0=new Vo(2,2,2,20,9,5).toNonIndexed(),w0=A0.getAttribute("position");for(let W0=0;W0<w0.count;W0++){const it=w0.getX(W0),U0=w0.getY(W0),tt=w0.getZ(W0),R0=4.033+.941*it,C0=ee.smoothstep(R0,3.1,3.44),X0=ee.smoothstep(R0,3.77,4.38),gt=X0*Math.sin(Math.PI*ee.clamp((R0-3.77)/1.31,0,1)),Mt=tt*tt*ee.smoothstep(U0,.48,1),xt=.588+(1.46+C0*(.029+.019*Math.sin(R0*9+tt)-.043*Mt)+gt*(.21-.109*Mt+.016*Math.cos(21*R0))-.588)*(.5+.5*U0),Vt=ee.smoothstep(xt,.845,1.22),Ut=1.23+(.245+C0*(.009*Math.sin(R0*11+U0)-.046*Mt)+gt*(.02-.08*U0*U0))*tt+C0*(.042-.018*X0)*(1-Vt),[te,Zt]=Q(Ft,R0,Ut);w0.setXYZ(W0,te,xt,Zt)}A0.computeVertexNormals(),w.push(A0);const m0=lt(22862544),E0=lt(22862555);for(let W0=0;W0<w0.count;W0+=3){g0.setFromAttributeAndIndices(w0,W0,W0+1,W0+2),g0.getNormal(Z);const it=-Z.x*Ft.cx-Z.z*Ft.cz,U0=Math.max(0,it,Z.y*.36),tt=Math.floor(1990*Math.sqrt(T)*g0.getArea()*U0+m0());for(let R0=0;R0<tt;R0++){n0.lerpVectors($,V,m0()).lerp(e0,1-Math.sqrt(m0()));const[C0,X0]=vt(Ft,n0.x,n0.z);if(n0.y<.865)continue;const gt=ee.smoothstep(C0,3.82,4.49),Mt=k(m0,.042,.067)+gt*k(m0,.009,.032),Rt=Math.min(Mt,.88*(5.02-C0),.88*(X0-.922));if(Rt<.029)continue;p0.set(0,1,0),Math.abs(Z.y)>.94&&p0.set(1,0,0),p0.cross(Z).normalize().applyAxisAngle(Z,m0()*6.28),J.copy(p0).addScaledVector(Z,k(m0,.36,1.12)),J.y+=k(m0,-.17,.56),J.normalize(),B0.crossVectors(J,Z).normalize().applyAxisAngle(J,k(m0,-.58,.58)),M0.makeBasis(B0,J,_0.crossVectors(B0,J)),M0.scale(_0.setScalar(Rt)).setPosition(n0);const xt=ee.smoothstep(n0.y,.86,1.45),Vt=ee.smoothstep(C0+.055*Math.sin(18*n0.y),4.13,4.97),Pt=Ht(m0,m0()<.81-.19*gt?2:0);Pt.r*=1.31+.19*xt-.09*gt,Pt.b*=.78-.09*xt+.12*gt,Pt.multiplyScalar((k(m0,.94,1.82)+xt*.42)*(.8+.2*xt)*(1-.35*Vt)),d.add(M0,Pt),it>.55&&E0()<gt*(.13+.32*Vt)*xt&&(J.applyAxisAngle(Z,k(E0,1.45,3.17)),B0.crossVectors(J,Z).normalize(),M0.makeBasis(B0,J,_0.crossVectors(B0,J)),M0.scale(_0.setScalar(Rt*k(E0,.72,.98))).setPosition(n0),d.add(M0,Pt.multiplyScalar(k(E0,1.15,1.45))))}}}for(const R of[-1,1]){const L=Q(We,-.3,R*1.6),H=Q(We,-3.7,R*1.6);f0(...L,...H,R>0?1.1:.74,.68)}f0(Yt.x0+.6,Yt.z1-.55,Yt.x1-2.2,Yt.z1-.55,.85,.7),f0(Yt.x0+.5,Yt.z0+.8,Yt.x0+.5,Yt.z1-2.6,.95,.7),f0(Yt.x0+1.2,Yt.z0+.5,Yt.x1-3,Yt.z0+.5,.8,.6);{const R=Math.round(9e3*T);for(let L=0;L<R;L++){const H=k(c,Yt.x0+.9,Yt.x1-.3),$=k(c,Yt.z0+.9,Yt.z1-1);if(Na(H,$))continue;const V=new yt(k(c,.05,.1),k(c,.12,.2),k(c,.025,.045));At(u,H,0,$,k(c,-.35,.35),c()*6.3,k(c,-.3,.3),k(c,.06,.11),V)}}for(const R of xc.trees.slice(1)){const[L,H]=R.point;A(L,0,H,L,R.trunk+.54,H,.065,.04),W(L,R.trunk+R.crownHeight/2,H,R.crown/2,960,1,f,.076),D.push({x:L,z:H,r:.15})}for(const R of Ts.cypresses)F0(R.at[0],R.at[1],R.height);for(const R of Rs.planters){const L=R.id===Ts.lamp.bed?et(!0):void 0,H=(R.o[0]+R.o[1])/2;f0(...Q(Re,R.s[0],H),...Q(Re,R.s[1],H),R.planting.height,.34);for(let $=R.s[0]+.2;$<R.s[1];$+=.37){const[V,e0]=Q(Re,$,H),Z=R.id==="elena-south-east-bed-mouth"&&$<1.8,J=k($0,1.14,1.38);W(V,Z?J-.075:J,e0,Z?.159:.245,126,0,f,.068,{col:()=>new yt(.85,.15,.025),frac:.12,sc:m,size:.044})}L==null||L()}{const R=lt(23302358),L=lt(23302367),H=new Vo(2,2,2,32,10,4).toNonIndexed(),$=H.getAttribute("position");for(let R0=0;R0<$.count;R0++){const C0=$.getX(R0),X0=$.getY(R0),gt=$.getZ(R0),Mt=1-ee.smoothstep(C0,-1,-.72),Rt=ee.smoothstep(X0,.38,1),xt=3.51+1.64*C0+Mt*.07*gt*gt-.035*(1-Mt)*Rt,Pt=.097+(1.28-.94*Mt+.042*Math.cos(6*xt+gt)+.026*Math.sin(15*xt)-.042*gt*gt-.097)*(.5+.5*X0),Ut=ee.smoothstep(Pt,.16,.39),te=.012*Math.sin(11*xt+5*X0),Zt=-1.125+.072*gt+Ut*(.041-.014*Rt+te+gt*(.047-.021*Rt-.021*Mt)),[se,ie]=Q(Re,xt,Zt);$.setXYZ(R0,se,Pt,ie)}H.computeVertexNormals(),w.push(H);const V=new Jo,e0=new o0,Z=new o0;for(let R0=0;R0<$.count;R0+=3){V.setFromAttributeAndIndices($,R0,R0+1,R0+2),V.getNormal(e0);const C0=e0.x*Re.cx+e0.z*Re.cz,X0=Math.max(C0,Math.abs(e0.x*Re.ax+e0.z*Re.az),e0.y,0),gt=Math.floor(V.getArea()*X0*2130*Math.sqrt(T)+R());for(let Mt=0;Mt<gt;Mt++){Z.lerpVectors(V.a,V.b,R()).lerp(V.c,1-Math.sqrt(R()));const[,Rt]=vt(Re,Z.x,Z.z),xt=Math.min(k(R,.052,.085),.87*(Rt+1.222),.87*(Z.y-.153));if(xt<.036)continue;const Vt=Ht(R,R()<.24?2:0).multiplyScalar(k(R,.86,1.53)+.32*Z.y);if(At(d,Z.x,Z.y,Z.z,k(R,.34,2.57),R()*6.28,R()*6.28,xt,Vt),Z.y>1.13&&C0>.2&&L()<.012)for(let Pt=0;Pt<4;Pt++)At(m,Z.x,Z.y,Z.z,L()*6,Pt*2.4,L()*6,.036,new yt(.87,.081,.018))}}const J=lt(23302196),p0=Ts.lamp,n0=i.geo.getAttribute("position");for(const[R0,C0,X0]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let gt=0;gt<46;gt++){const[Mt,Rt]=Q(Re,R0+k(J,-.036,.036),C0+k(J,-.018,.018)),xt=k(J,.54,1.18)*X0;yn.set(-k(J,.16,1.08),2.4*gt,k(J,-.3,.3),"YXZ"),Os.compose(n1.set(Mt,.104,Rt),bn.setFromEuler(yn),Ys.setScalar(xt));let Vt=!0;for(let Pt=0;Pt<n0.count;Pt++){Z.fromBufferAttribute(n0,Pt).applyMatrix4(Os);const[Ut,te]=vt(Re,Z.x,Z.z),Zt=.094*xt*Math.abs(n0.getY(Pt));if(te-Zt<-1.239||te+Zt>-.856||Math.hypot(Ut-p0.s,te-p0.o)<.096+Zt||Z.y-Zt<.168&&(Ut-Zt<.982||te-Zt<-1.218||te+Zt>-1.032)){Vt=!1;break}}Vt&&i.add(Os,Ht(J,2).multiplyScalar(k(J,.71,1.85)))}const M0=lt(2265067);for(let R0=0;R0<24;R0++){const[C0,X0]=Q(Re,1.143+k(M0,-.012,.012),-1.541+k(M0,-.012,.012)),gt=k(M0,.19,1.03);At(i,C0,-.001,X0,-gt,.55+k(M0,-.23,.305),k(M0,-.09,.09),k(M0,.073,.114)+.033*gt,Ht(M0,2).multiplyScalar(k(M0,.82,1.68)))}const B0=(R0,C0,X0)=>{const[gt,Mt]=Q(Re,R0,C0);return new o0(gt,X0,Mt)},_0=lt(22872330),x0=new o0,i0=(R0,C0,X0,gt)=>A(R0.x,R0.y,R0.z,C0.x,C0.y,C0.z,X0,gt),g0=[1.848,-1.073,1.288];let A0=B0(1.88,-1.146,.096);for(const[R0,C0,X0,gt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...g0,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Mt=B0(R0,C0,X0);i0(A0,Mt,.015,.011),A0=Mt;for(let Rt=0;Rt<4;Rt++){const xt=R0-gt*(1-.45*Rt),Vt=Rt===0?-.963:k(_0,-1.09,-.976),Pt=B0(xt,Vt,X0+k(_0,-.075,.156));i0(Mt,Pt,.007,.003);for(let Ut=0;Ut<Math.round(48*T);Ut++)x0.lerpVectors(Mt,Pt,_0()),At(f,x0.x,x0.y,x0.z,_0()*3,2.4*Ut,_0()*6,k(_0,.038,.081),Ht(_0).multiplyScalar(k(_0,.92,1.64)));if(Rt===0&&(X0<.4||X0>1.2))for(let Ut=0;Ut<9;Ut++)x0.lerpVectors(Mt,Pt,k(_0,.7,1)),At(m,x0.x,x0.y,x0.z,2.4*Ut,_0()*6,_0()*6,k(_0,.023,.043),new yt(.92,k(_0,.035,.14),.012))}}const w0=lt(22872358),m0=(R0,C0,X0,gt=1)=>{const Mt=new o0,Rt=new o0,xt=new o0,Vt=new o0,Pt=new o0,Ut=new Ne;let te=w0()*Math.PI;for(const[Zt,se,ie]of C0){const de=B0(Zt,se,ie);i0(R0,de,X0,.76*X0),X0*=.76,Mt.subVectors(de,R0).normalize();const le=.011/(T*R0.distanceTo(de));for(let ve=le*w0();ve<1;ve+=le*k(w0,.49,1.69)){x0.lerpVectors(R0,de,ve),te+=k(w0,.88,2.18),Rt.set(0,1,0),Math.abs(Mt.y)>.93&&Rt.set(1,0,0),Rt.cross(Mt).normalize().applyAxisAngle(Mt,te);const Ke=gt*k(w0,.039,.067)*(.83+Math.min(.25,55*X0));for(const wo of[-1,1]){xt.copy(Rt).multiplyScalar(wo).applyAxisAngle(Mt,k(w0,-.35,.35)),xt.addScaledVector(Mt,k(w0,.16,.85)),xt.y+=k(w0,-.24,.42),xt.normalize(),Vt.crossVectors(xt,Mt).normalize().applyAxisAngle(xt,k(w0,-.89,.89)),Ut.makeBasis(Vt,xt,Pt.crossVectors(Vt,xt)),Ut.scale(Pt.setScalar(Ke*k(w0,.72,1.07))).setPosition(x0);const Ko=Ht(w0,w0()<.3?2:0).multiplyScalar(k(w0,.79,1.53));f.add(Ut,Ko)}}R0=de}return R0},E0=m0(B0(...g0),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),W0=m0(E0,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),it=m0(E0,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);m0(W0,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),m0(W0,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const U0=m0(B0(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),tt=m0(U0,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);m0(U0,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),m0(U0,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),m0(tt,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),m0(tt,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),m0(tt,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),m0(it,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),m0(it,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const R of J1){const[L,H,$,V]=R;for(let e0=0;e0<3800*T;e0++){const Z=c(),J=c(),p0=g0=>(1-J)*(L[g0]+(H[g0]-L[g0])*Z)+J*(V[g0]+($[g0]-V[g0])*Z),n0=p0(0),M0=p0(1),B0=k(c,-.38,.38),_0=c()*6.28,x0=k(c,.035,.076),i0=Ht(c,2);Math.hypot(n0+154.68,M0-61.42)<.445||At(u,n0,.098,M0,B0,_0,0,x0,i0)}}{const R=lt(23422539);for(let L=0;L<3;L++){const H=L*2.4;for(let $=0;$<5;$++){const V=H+k(R,-.35,.39),e0=.094+.016*$+k(R,-.007,.007),Z=new Go(1,0);Z.scale(k(R,.013,.027),k(R,.007,.014),k(R,.021,.043)),Z.rotateY(V+k(R,-.82,.82)),Z.translate(ct+e0*Math.sin(V),.095,Gt+e0*Math.cos(V)),x.push(Z)}}for(let L=0;L<37;L++){const H=R()*Math.PI*2,$=k(R,.137,.257),V=ct+$*Math.sin(H),e0=Gt+$*Math.cos(H),Z=R()<.39,J=Math.floor(k(R,3,8));for(let p0=0;p0<J;p0++){const n0=Z?new yt(.29,.19,.058):Ht(R,2),M0=k(R,.022,.047);yn.set(k(R,.43,1.26),H+p0*2.4,k(R,-.21,.21),"YXZ"),n1.set(V+k(R,-.009,.009),.097,e0+k(R,-.009,.009)),Ys.set(M0*k(R,1.55,2.65),M0,M0),u.add(Os.compose(n1,bn.setFromEuler(yn),Ys),n0.multiplyScalar(k(R,.61,1.32)))}}}for(const R of[-1,1]){const[L,H]=Q(ze,-1.55,R*1.34);for(let e0=0;e0<24;e0++)At(l,L,Kt+.08,H,-k($0,.14,.83),e0*2.4,0,k($0,.65,1.42),Ht($0,0));const[$,V]=Q(ze,vo-1.65,R*.83);P.obox($,V,1,0,.013,.013,2.82,3.46),W($,2.78,V,.36,325,1,f,.075);for(let e0=0;e0<6;e0++){const Z=e0*2.39;for(let J=0;J<11;J++)At(f,$+Math.cos(Z)*.22,2.73-J*.05,V+Math.sin(Z)*.22,2.1,Z+J,0,.135,Ht($0,0))}}Et(-122.57,81.95,7.1),Wt(-138.07,82.45,4.3,2.2,!0),Wt(-142.07,86.45,5.7,3.4,!1),Wt(-139.07,98.45,5.5,2.6,!1);for(const[R,L]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])Y(R,L,2.6);f0(-138.64,90.42,-134.84,98.71,1.44,.8);for(let R=0;R<32;R++){const L=R/32,H=-138.39+L*3.68,$=90.36+L*8.22;W(H,k($0,1.27,1.48),$,k($0,.21,.32),90,1,f,.085,{col:()=>new yt(.71,.024,.04),frac:.085,sc:m,size:.057})}f0(-134.96,98.59,-136.61,99.59,1.42,.66);for(let R=0;R<9;R++)W(-134.95-R*.2,1.37,98.66+R*.12,.235,80,1,f,.08,{col:()=>new yt(.71,.024,.04),frac:.09,sc:m,size:.055});f0(-135.95,83.3,-125,82.1,1.15,.65),f0(-124.9,82.1,-118.3,83.5,1.14,.69),f0(-118.2,86.22,-117.1,93.57,1.04,.85),f0(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[R,L]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])Y(R,L,2.38);Wt(-112.4,84.9,5.7,3.3,!1),Et(-111.8,89.3,8.7),F0(-115.2,86.8,5.4);const k0=lt(23612202);for(const R of[-1,1]){const L=(Z,J,p0)=>{const[n0,M0]=Q(pt,Be.a0+Z,R*J);return[n0,ut+p0,M0]},H=L(.58,1.18,0),$=L(.26,1.09,1.19),V=L(.205,.99,2.28);A(...H,...$,.031,.019),A(...$,...V,.019,.013);const e0=R>0?6:3;for(let Z=0;Z<e0;Z++){const J=.24+.77*Z/(e0-1),p0=R>0&&(Z===2||Z===4||Z===5),n0=L(.095,J+.08,2.47+k0()*.055),M0=L(-.21,J,p0?2.74+k0()*.26:2.45+k0()*.12);A(...V,...n0,.01,.007),A(...n0,...M0,.007,.004);const B0=L(-.25,J-.08,M0[1]-ut-.16);A(...M0,...B0,.004,.002);for(const[_0,x0]of[[n0,M0],[M0,B0]])for(let i0=0;i0<29*T;i0++){const g0=k0(),A0=_0[0]+g0*(x0[0]-_0[0]),w0=_0[1]+g0*(x0[1]-_0[1]),m0=_0[2]+g0*(x0[2]-_0[2]);At(f,A0,w0,m0,k0()*3,i0*2.4,k0()*6,k(k0,.064,.125),Ht(k0,1).multiplyScalar(k(k0,.78,1.68))),p0&&i0%4===0&&At(p,A0,w0,m0,k0()*6,k0()*6,k0()*6,.078,is(k0))}}}const K0=lt(2361),J0=(R,L,H=.065)=>{const[$,V]=Q(pt,Be.a1-H,R);return[$,ut+L,V]},wt=J0(-.74,.65),kt=J0(-.49,1.06);A(...J0(-1.09,0,.2),...wt,.026,.018),A(...wt,...kt,.018,.012);for(const R of[-.96,-.69,-.38,-.16,.31,.72,.94]){const L=J0(R*.78-.13,k(K0,1.43,1.89)),H=J0(R,k(K0,1.94,2.24),.1);A(...kt,...L,.008,.005),A(...L,...H,.005,.002);for(let $=0;$<42*T;$++){const V=K0(),e0=L[0]+V*(H[0]-L[0]),Z=L[1]+V*(H[1]-L[1]),J=L[2]+V*(H[2]-L[2]);At(f,e0,Z,J,K0()*3,$*2.4,K0()*6,k(K0,.055,.098),Ht(K0,1))}}const Ot=(R,L,H,$,V,e0,Z)=>{const J=L<0||R<0,p0=J?.138:.385,n0=lt(Z),M0=new Go(1,3),B0=M0.getAttribute("position"),_0=A0=>Math.sign(A0)*Math.pow(Math.abs(A0),J?.47:.86),x0=p0+V*.42;for(let A0=0;A0<B0.count;A0++){const w0=B0.getX(A0),m0=B0.getY(A0),E0=B0.getZ(A0),W0=Math.sin(8*w0+4*m0+12*E0+Z),it=L+$*_0(E0),[U0,tt]=Q(L0,-R+H*_0(w0)+.0101*it,it);B0.setXYZ(A0,U0,x0+V*_0(m0)*(.58+.045*W0),tt)}M0.computeVertexNormals(),w.push(M0);const i0=new o0,g0=new o0;for(let A0=0;A0<e0*T;A0++){const w0=3*Math.floor(n0()*B0.count/3);if(i0.fromBufferAttribute(B0,w0).lerp(g0.fromBufferAttribute(B0,w0+1),n0()),i0.lerp(g0.fromBufferAttribute(B0,w0+2),1-Math.sqrt(n0())),i0.y<(J?.198:p0+.004))continue;const m0=ee.smoothstep(i0.y,x0,p0+V),E0=Ht(n0,1).multiplyScalar(k(n0,.65,1.28)+.46*m0);J||E0.multiplyScalar(.68),E0.r*=1.18+.3*m0,At(d,i0.x,i0.y,i0.z,k(n0,.25,1.82),A0*2.4,n0()*6.28,k(n0,.036,J?.063:.074),E0)}};Ot(1.128,-1.347,.162,.382,.235,2950,28001),Ot(1.38,-1.128,.205,.161,.224,1820,28002),Ot(1.17,1.27,.16,.22,.13,400,29671),Ot(1.46,1.55,.21,.18,.16,460,29672),Ot(1.23,1.91,.19,.22,.19,510,29673);for(const[R,[L,H,$,V]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Ot(-1.15,L,$,H,V,610,21970+R);const me=lt(2197),Me=lt(2799),ke=[],Ct=(R,L,H)=>{const[$,V]=Q(L0,R+.0101*L,L);return new o0($,H,V)},Jt=(R,L,H)=>{A(R.x,R.y,R.z,L.x,L.y,L.z,H?.005:.009,.002,H?z:ke);const $=new o0,V=Math.round((H?16:24)*T);for(let e0=0;e0<V;e0++){$.lerpVectors(R,L,.09+.91*(e0+1)/V);const Z=H?k(Me,.22,1.44):k(Me,1.32,2.68),J=H?k(Me,.031,.068):k(Me,.075,.148),p0=Ht(Me,1).multiplyScalar(k(Me,.54,1.26));H?p0.multiply(new yt(1.74,1.11,1.44)):p0.multiply(new yt(1.48,1.23,1.06)),At(H?d:f,$.x,$.y,$.z,Z,2.4*e0,Me()*6.28,J,p0)}};for(let R=0;R<28;R++){const L=-1.53+R*.112,H=Ct(1.15,L,.115),$=Ct(k(me,1.1,1.19),L,k(me,.19,.28));A(H.x,H.y,H.z,$.x,$.y,$.z,.014,.009);for(let V=0;V<6;V++){const e0=Ct(k(me,1.01,1.3),L+k(me,-.096,.096),k(me,.34,.43)+.027*Math.cos(R*.45));Jt($,e0,!0)}}const he=R=>s0(R.map(([L,H,$,V])=>{const e0=Ct(L,H,$),[Z,J]=vt(pt,e0.x,e0.z);return[Z,J,$,V]}),ke),Ee=[he([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),he([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];he([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),he([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),he([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),he([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const qe=lt(21972799);for(const[R,L]of Ee.entries()){const H=R===0?11:31;for(let $=0;$<H;$++){const V=L.getPointAt((R===0?.59:.38)+(R===0?.41:.62)*$/(H-1)),[e0,Z]=vt(L0,V.x,V.z),J=Ct(k(me,1.38,1.66),Z+k(me,-.13,.13),V.y+k(me,-.33,.26));Jt(V,J,!1);const p0=V.clone().lerp(J,.64);Jt(p0,Ct(e0-.0101*Z-.12,Z+k(me,-.16,.16),J.y+.14),!1);const n0=2+Math.floor(4*qe());for(let M0=0;M0<n0;M0++){const B0=V.clone().lerp(J,k(qe,.22,.98)),_0=Ct(k(qe,1.26,1.62),Z+k(qe,-.12,.12),B0.y+k(qe,-.23,.09));Jt(B0,_0,!1)}}}{const R=F1.walls.find(x0=>x0.id===Ts.sign.wall),[L,H]=R.points,$=Qt(L,[H[0]-L[0],H[1]-L[1]]),V=(x0,i0,g0)=>{const[A0,w0]=Q($,x0,-R.thickness/2-g0);return new o0(A0,i0,w0)},e0=lt(23422286),Z=lt(22862342),J=(x0,i0,g0,A0,w0)=>{A(x0.x,x0.y,x0.z,i0.x,i0.y,i0.z,g0,A0);const m0=new o0;for(let E0=0;E0<Math.round(w0*T);E0++){m0.lerpVectors(x0,i0,e0());const W0=Ht(e0,1).multiplyScalar(k(e0,.85,1.72));At(f,m0.x,m0.y,m0.z,k(e0,.44,2.62),E0*2.4,k(e0,-.8,.8),k(e0,.041,.083),W0)}},p0=V(1.76,.064,.29),n0=V(1.65,.52,.139),M0=V(1.71,.93,.115),B0=V(1.44,1.34,.136);J(p0,n0,.026,.019,8),J(n0,M0,.019,.014,16),J(M0,B0,.014,.009,25);const _0=[[B0,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[B0,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[M0,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[n0,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[x0,i0]of _0){let g0=x0;for(const[A0,[w0,m0]]of i0.entries()){const E0=V(w0,m0,k(e0,.11,.195));J(g0,E0,.009-.0014*A0,.006-.001*A0,A0===0?19:10);const W0=V(w0+.04,m0+k(e0,-.07,.054),k(e0,.2,.26));J(E0,W0,.003,.001,12);const it=m0>1?5:3;for(let U0=0;U0<it;U0++){const tt=g0.clone().lerp(E0,(U0+.5)/it),[R0]=vt($,tt.x,tt.z),C0=V(R0+k(Z,-.035,.075),Math.min(1.51,tt.y+k(Z,-.108,.072)),k(Z,.206,.312));J(tt,C0,.003,.001,29)}g0=E0}}for(let x0=0;x0<52;x0++){const i0=V(k(e0,1.42,1.95),.07,k(e0,.255,.36)),g0=V(k(e0,1.16,2.17),k(e0,.24,.56),k(e0,.15,.56));J(i0,g0,.007,.002,23)}}{const R=lt(228719),L=lt(228759),H=new Go(1,2),$=H.getAttribute("position"),V=x0=>Math.sign(x0)*Math.pow(Math.abs(x0),.65);for(let x0=0;x0<$.count;x0++){const i0=V($.getX(x0)),g0=V($.getY(x0)),A0=V($.getZ(x0)),[w0,m0]=Q(T0,-1.014+.29*i0,-.952+.052*A0),E0=.348-.045*i0+.014*Math.sin(7*i0+3*A0);$.setXYZ(x0,w0,.052+(.5+.5*g0)*(E0-.052),m0)}H.computeVertexNormals(),w.push(H);for(const[x0,i0]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let g0=0;g0<9;g0++){const[A0,w0]=Q(T0,x0+k(R,-.021,.021),k(R,-.974,-.935)),m0=g0%3-1,[E0,W0]=Q(T0,x0+k(R,-.038,.043),-.948+m0*.047+k(R,-.013,.013)),it=i0+k(R,-.032,.023)-.022*Math.abs(m0);A(A0,0,w0,E0,it,W0,.003,.001);for(let U0=0;U0<3;U0++)At(f,E0,it,W0,k(R,.46,1.37),g0*1.84+U0*2.14,k(R,-.49,.49),k(R,.029,.048),Ht(R,2))}const e0=new Jo,Z=new o0,J=new o0,p0=new o0,n0=new o0,M0=new o0,B0=new Ne,_0=lt(228764);for(let x0=0;x0<$.count;x0+=3){e0.setFromAttributeAndIndices($,x0,x0+1,x0+2).getNormal(J);const i0=-J.x*T0.cx-J.z*T0.cz,g0=J.x*T0.ax+J.z*T0.az,A0=Math.max(.09,i0,-g0,.87*J.y),w0=Math.floor(5400*Math.sqrt(T)*e0.getArea()*A0+L());for(let m0=0;m0<w0;m0++){Z.lerpVectors(e0.a,e0.b,L()).lerp(e0.c,1-Math.sqrt(L()));const E0=Z.y<.177;if(E0&&(Z.y<.074||i0<.15))continue;const W0=E0?_0:L;p0.set(0,1,0),Math.abs(J.y)>.95&&p0.set(1,0,0),p0.cross(J).normalize().applyAxisAngle(J,W0()*6.28).addScaledVector(J,k(W0,.29,.96)).normalize(),n0.crossVectors(p0,J).normalize().applyAxisAngle(p0,k(W0,-.64,.64)),B0.makeBasis(n0,p0,M0.crossVectors(n0,p0));const[it,U0]=vt(T0,Z.x,Z.z),tt=Math.min(k(W0,.037,.059),.88*(it+1.356),.88*(-.818-U0)),R0=Ht(W0,2).multiplyScalar(k(W0,.65,1.31)+.48*ee.smoothstep(Z.y,.21,.39));R0.r*=1.23,R0.b*=.63,f.add(B0.scale(M0.setScalar(tt)).setPosition(Z),R0)}}}{const R=lt(23582367),L=lt(21962245),H=(i0,g0,A0)=>{const[w0,m0]=Q(T0,i0,g0);return new o0(w0,A0,m0)},$=i0=>{s0(i0.map(([m0,E0,W0,it])=>{const[U0,tt]=vt(pt,...Q(T0,m0,E0));return[U0,tt,W0,it]}),ke);const[g0,A0,w0]=i0[i0.length-1];return H(g0,A0,w0)},V=(i0,g0,A0,w0)=>A(i0.x,i0.y,i0.z,g0.x,g0.y,g0.z,A0,w0,ke);$([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const e0=$([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),Z=$([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),J=$([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),p0=[[e0,-.862,.51,2.72],[e0,-.96,.73,2.98],[e0,-1.18,.64,3.18],[e0,-1.29,.91,2.92],[e0,-1.33,.37,3.14],[J,-1.13,1.09,3.22],[J,-1.39,.82,3.435],[J,-1.63,.51,3.43],[J,-1.71,1.1,3.16],[J,-1.89,.81,3.448],[Z,-1.66,.56,2.81],[Z,-1.93,.42,3.15],[Z,-2.18,.59,3.01],[Z,-2.12,.88,3.31],[Z,-2.02,1.09,2.94],[Z,-1.99,.56,2.76],[e0,-1.21,.65,2.635],[J,-1.66,.69,3.2],[Z,-1.99,.59,3.3]],n0=new o0;for(const[i0,g0,A0,w0]of p0){const m0=H(g0,A0,w0);V(i0,m0,k(R,.009,.015),.006);for(let E0=0;E0<12;E0++){const W0=E0*2.4+k(R,-.44,.44),it=k(R,.072,.213),U0=i0.clone().lerp(m0,k(R,.26,.98)),tt=w0+k(R,-.12,.186),R0=Math.max(Math.min(tt,U0.y)<2.98?.444:.22,A0+it*Math.cos(W0)),C0=H(g0+it*Math.sin(W0),R0,tt);V(U0,C0,.004,.002);const X0=ee.smoothstep(tt,2.68,3.49),gt=Math.round(42*T);for(let Mt=0;Mt<gt;Mt++){const Rt=Math.sqrt((Mt+L())/gt);n0.lerpVectors(U0,C0,Rt);const xt=X0*Rt,Vt=Ht(L,L()<.39+.61*xt?2:1).multiplyScalar(k(L,.73,1.48)+xt*1.17);Vt.r*=1.05+.51*xt,At(f,n0.x,n0.y,n0.z,k(L,.38,2.65)-.29*xt,W0+2.4*Mt,L()*6.28,k(L,.05,.091),Vt)}}}const M0=H(-1.64,.36,3.124),B0=H(-1.48,-.05,3.018),_0=H(-1.454,-.247,2.862);V(J,M0,.014,.011),V(M0,B0,.011,.009),V(B0,_0,.009,.008);const x0=lt(21962248);for(const[i0,g0,A0,w0]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const m0=H(i0,g0,A0);V(_0,m0,.007,.004);for(let E0=0;E0<7;E0++){const W0=2.4*E0,it=_0.clone().lerp(m0,k(x0,.31,.98)),U0=H(i0+w0*Math.cos(W0),g0+.038*Math.sin(W0),A0+k(x0,-.107,.073));V(it,U0,.003,.0015);const tt=Math.round(34*T);for(let R0=0;R0<tt;R0++){n0.lerpVectors(it,U0,Math.sqrt((R0+x0())/tt));const C0=Ht(x0,x0()<.39?2:1).multiplyScalar(k(x0,.73,1.48));At(f,n0.x,n0.y,n0.z,k(x0,.87,2.73),W0+R0*2.4,x0()*6.28,k(x0,.043,.079),C0)}}}}{const R=lt(21962287),L=lt(22872197),H=(_0,x0,i0)=>{const[g0,A0]=Q(T0,_0,-i0);return new o0(g0,x0,A0)},$=(_0,x0,i0,g0)=>A(_0.x,_0.y,_0.z,x0.x,x0.y,x0.z,i0,g0),V=H(1.13,.31,.34),e0=H(1.19,1.39,.27),Z=H(1.04,1.67,.236),J=H(.82,2.08,.268);$(V,e0,.032,.022),$(e0,Z,.022,.016),$(Z,J,.016,.011);const p0=[[J,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[J,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[Z,[[.81,1.92],[.69,1.86],[.65,1.61]]],[e0,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[J,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[J,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[Z,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[_0,x0]of p0){let i0=_0;for(const[g0,[A0,w0]]of x0.entries()){const m0=H(A0,w0,k(R,.295,.359));$(i0,m0,.011-.0015*g0,.009-.0014*g0);const E0=w0>2.3?10:4;for(let W0=0;W0<E0;W0++){const it=i0.clone().lerp(m0,(W0+.5)/E0),U0=H(A0+k(R,-.018,.098),w0+k(R,Math.abs(A0)<.46?-.01:-.075,.132),k(R,.326,.459));$(it,U0,.004,.0018);const tt=new o0;for(let C0=0;C0<Math.round(9*T);C0++)tt.lerpVectors(it,U0,L()),At(f,tt.x,tt.y,tt.z,k(L,.42,2.41),C0*2.4,L()*6.28,k(L,.048,.103),Ht(L,1));if(W0%4===0)continue;const R0=is(L);for(let C0=0;C0<Math.round(13*T);C0++)tt.lerpVectors(it,U0,k(L,.42,1)),At(p,tt.x,tt.y,tt.z,L()*6,L()*6,L()*6,k(L,.027,.059),R0.clone().multiplyScalar(k(L,.65,1.34)))}i0=m0}}const n0=lt(228741),M0=lt(219641),B0=[[J,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[J,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[Z,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[Z,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[J,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[J,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[J,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[_0,x0]of B0){let i0=_0;for(const[g0,A0]of x0){const w0=H(g0,A0,k(n0,.355,.452));$(i0,w0,i0===_0?.016:.01,.007);for(let m0=0;m0<8;m0++){const E0=i0.clone().lerp(w0,(m0+.5)/8),[W0]=vt(T0,E0.x,E0.z),it=k(n0,-.132,.205),U0=H(W0+k(n0,-.094,.094),Math.max(Math.abs(W0)<.6?2.56:0,E0.y+it),k(n0,.367,.592));$(E0,U0,.004,.0015);const tt=new o0;for(let R0=0;R0<Math.round(24*T);R0++)tt.lerpVectors(E0,U0,M0()),At(f,tt.x,tt.y,tt.z,k(M0,.32,2.7),R0*2.4,M0()*6,k(M0,.046,.091),Ht(M0).multiplyScalar(k(M0,.86,1.72)));if(n0()<.17)for(let R0=0;R0<6;R0++)tt.lerpVectors(E0,U0,k(M0,.7,1)),At(p,tt.x,tt.y,tt.z,M0()*6,M0()*6,M0()*6,k(M0,.026,.051),is(M0))}i0=w0}}}{const R=lt(22872196),L=new Go(1,7),H=L.getAttribute("position"),$=i0=>Math.sign(i0)*Math.pow(Math.abs(i0),.58);for(let i0=0;i0<H.count;i0++){const g0=H.getX(i0),A0=H.getY(i0),w0=H.getZ(i0),m0=.014*Math.sin(13*g0+9*w0+8*A0),E0=$(A0),W0=.068*Math.sin(5*g0+1.7*w0)+.044*Math.cos(8*w0-3*g0),it=.86+.545*E0+(.5+.5*E0)*W0,U0=ee.smoothstep(E0,-.96,-.08),tt=ee.smoothstep(it,.427,.62),R0=tt*ee.smoothstep(g0,-.14,.75),C0=1.145+.125*U0+$(g0)*(.47+.111*U0+m0-.055*E0*E0)+R0*(.269-.062*E0+.026*Math.cos(8*w0+4*A0)),X0=-.56-.04*U0+$(w0)*(.291+.024*U0+m0-.052*E0*E0)-tt*(.042+.029*Math.max(0,-w0))-.026*R0,[gt,Mt]=Q(T0,C0,X0);H.setXYZ(i0,gt,it,Mt)}L.computeVertexNormals(),w.push(L);const V=new o0,e0=new o0,Z=i0=>{const g0=3*Math.floor(i0()*H.count/3);V.fromBufferAttribute(H,g0).lerp(e0.fromBufferAttribute(H,g0+1),i0()),V.lerp(e0.fromBufferAttribute(H,g0+2),1-Math.sqrt(i0()))};for(let i0=0;i0<Math.round(4900*T);i0++){if(Z(R),V.y<.522)continue;const g0=ee.smoothstep(V.y,.34,1.4),A0=Ht(R,2).multiplyScalar(k(R,.75,1.46)+g0*.69);At(f,V.x,V.y,V.z,k(R,.12,2.36),i0*2.4,R()*6.28,k(R,.052,.082),A0)}const J=lt(22872143);for(let i0=0;i0<38;i0++){const g0=.783+.835*(i0+J())/38,A0=.303*ee.smoothstep(g0,1.4,1.61),[w0,m0]=Q(T0,g0,k(J,-.909,-.849)),[E0,W0]=Q(T0,g0+A0+k(J,-.07,.117),k(J,-.995,-.944)),it=k(J,.524,.736),U0=.471;A(w0,.349,m0,w0,U0,m0,.006,.004),A(w0,U0,m0,E0,it,W0,.004,.002);for(let tt=0;tt<Math.round(37*T);tt++){const R0=J(),C0=Ht(J,J()<.44?2:0).multiplyScalar(k(J,.82,1.51));At(d,w0+R0*(E0-w0),U0+R0*(it-U0),m0+R0*(W0-m0),k(J,.31,2.24),tt*2.4,J()*6,Math.min(.82*(U0+R0*(it-U0)-.425),k(J,.043,.079)),C0)}}const p0=lt(25402196),n0=lt(21962286);for(let i0=0;i0<340;i0++){Z(n0);const[g0,A0]=vt(T0,V.x,V.z);if(V.y<.76||g0>.89||A0>-.51)continue;const[w0,m0]=Q(T0,Math.max(.592,g0-k(n0,.08,.175)),A0-.066),E0=V.y+k(n0,-.018,.131);A(V.x,V.y,V.z,w0,E0,m0,.005,.002);for(let W0=0;W0<Math.round(15*T);W0++){const it=n0();At(d,V.x+(w0-V.x)*it,V.y+(E0-V.y)*it,V.z+(m0-V.z)*it,k(n0,.27,2.1),W0*2.4,n0()*6,k(n0,.045,.073),Ht(n0,2))}if(i0%2)for(let W0=0;W0<5;W0++)At(d,w0,E0,m0,n0()*6,W0*2.4,n0()*6,k(n0,.023,.045),Ht(p0,2))}const M0=lt(21962327);for(let i0=0;i0<192;i0++){Z(M0);const[g0,A0]=vt(T0,V.x,V.z);if(V.y<.55||A0>-.77&&V.y<1.25)continue;const[w0,m0]=Q(T0,g0+k(M0,-.024,.024),Math.max(-1.023,A0-(A0<-.77?.044:.016))),E0=V.y+k(M0,.012,.061);A(V.x,V.y,V.z,w0,E0,m0,.004,.002);const W0=3+Math.floor(M0()*4),it=A0<-.83&&g0>.89&&E0>.77&&E0<1.24&&(g0>1.58||i0%2===0),U0=Math.abs(g0-.85)<.035&&E0>1.3&&E0<1.4&&A0>-.86&&A0<-.68||Math.abs(g0-1.71)<.08&&E0>1.37&&A0>-.8&&A0<-.71;for(let tt=0;tt<W0;tt++){const R0=k(M0,.68,1.25),C0=it?new yt(.49*R0,.63*R0,.99*R0):Ht(p0,2).multiplyScalar(R0);U0&&C0.setRGB(.42*R0,.56*R0,.95*R0),At(it?m:d,w0,E0,m0,k(M0,.15,2.45),tt*2.4+i0,M0()*6.28,k(M0,.021,.044),C0)}}const B0=lt(22872146),_0=new Gi,x0=new Jo;_0.direction.set(T0.cx,0,T0.cz);for(const[i0,g0]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[A0,w0]=Q(T0,i0+k(B0,-.036,.051),-1.12);_0.origin.set(A0,g0-.052,w0);let m0=1/0;for(let U0=0;U0<H.count;U0+=3)x0.setFromAttributeAndIndices(H,U0,U0+1,U0+2),_0.intersectTriangle(x0.a,x0.b,x0.c,!1,e0)&&(m0=Math.min(m0,e0.distanceTo(_0.origin)));if(!Number.isFinite(m0))continue;_0.at(m0,V);const[E0,W0]=Q(T0,i0,k(B0,-1.026,-1.011));A(V.x,V.y,V.z,E0,g0,W0,.0038,.002);for(let U0=0;U0<8;U0++){const tt=(U0+B0())*.096,R0=Ht(B0,2).multiplyScalar(k(B0,.83,1.38));At(d,V.x+tt*(E0-V.x),V.y+tt*(g0-V.y),V.z+tt*(W0-V.z),k(B0,.33,2.18),U0*2.4,B0()*6,k(B0,.029,.046),R0)}const it=4+Math.floor(4*B0());for(let U0=0;U0<it;U0++){const tt=2.4*U0,R0=.025*Math.sqrt(U0/it),[C0,X0]=Q(T0,i0+R0*Math.cos(tt),-1.036),gt=g0+R0*Math.sin(tt);A(E0,g0,W0,C0,gt,X0,.0016,.001);const Mt=k(B0,.89,1.38);At(m,C0,gt,X0,k(B0,.69,1.84),k(B0,-.43,1.44),tt,k(B0,.016,.027),new yt(.46*Mt,.61*Mt,1.04*Mt))}}}{const R=T0,L=lt(21962287),H=lt(2287591),$=new Go(1,4),V=$.getAttribute("position"),e0=g0=>Math.sign(g0)*Math.pow(Math.abs(g0),.66);for(let g0=0;g0<V.count;g0++){const A0=V.getX(g0),w0=V.getY(g0),m0=V.getZ(g0),E0=.018*Math.sin(7*A0+9*m0+5*w0),W0=1-.24*ee.smoothstep(w0,-.36,.91),[it,U0]=Q(R,-1-.035*w0+e0(A0)*(.251+E0)*W0,-.43+e0(m0)*(.134+E0)*W0);V.setXYZ(g0,it,.815+e0(w0)*(.462+E0)-.044*A0+.028*m0,U0)}$.computeVertexNormals(),w.push($);const Z=$.getAttribute("normal"),J=new o0,p0=new o0,n0=new o0,M0=new o0,B0=new o0,_0=new o0,x0=new Ne,i0=new Jo;for(let g0=0;g0<V.count;g0+=3){i0.setFromAttributeAndIndices(V,g0,g0+1,g0+2),n0.fromBufferAttribute(Z,g0);const A0=-n0.x*R.cx-n0.z*R.cz,w0=.18+.82*ee.smoothstep(A0,-.45,.68),m0=Math.floor(i0.getArea()*w0*2950*Math.sqrt(T)+L());for(let E0=0;E0<m0;E0++){if(J.lerpVectors(i0.a,i0.b,L()).lerp(i0.c,1-Math.sqrt(L())),J.y<.458)continue;M0.set(0,1,0),Math.abs(n0.y)>.94&&M0.set(1,0,0),M0.cross(n0).normalize().applyAxisAngle(n0,L()*Math.PI);const W0=ee.smoothstep(J.y+k(L,-.108,.108),.68,1.32),it=ee.smoothstep(.55*n0.y+.36*A0+k(H,-.42,.42),-.25,.93),U0=Ht(L,2).multiplyScalar(k(L,.58,1.12)+.72*it+.19*W0);U0.r*=1.08+.34*it,U0.b*=.61,J.y>1.17&&L()<.1&&U0.setRGB(.37,.13,.036);for(const tt of[-1,1]){B0.copy(M0).multiplyScalar(tt).applyAxisAngle(n0,k(H,-.51,.51)).addScaledVector(n0,k(L,.26,1.08)),B0.y+=k(L,-.27,.31)+.54*W0,B0.normalize(),_0.crossVectors(B0,n0).normalize().applyAxisAngle(B0,k(L,-.78,.78)),x0.makeBasis(_0,B0,p0.crossVectors(_0,B0));const R0=k(L,.03,.051+.007*W0)*(.93+.18*it)*ee.smoothstep(J.y,.39,.49);x0.scale(p0.set(R0*k(H,.68,1.05),R0,R0)).setPosition(J),d.add(x0,U0.clone().multiplyScalar(k(L,.64,1.26)))}}}}const Ve=[f.build("leaves"),d.build("hedge-leaves"),l.build("big-leaves"),p.build("bougainvillea"),m.build("flowers"),h.build("fan-palms"),r.build("feather-palms"),i.build("blades"),u.build("lawn-tufts"),g.build("fallen-petals"),v.build("dry-leaves"),y.build("herbs"),y0.build("elena-straps")];if(P.vertexCount){const R=new $t(P.build(),e.ironBlack);R.castShadow=!0,R.receiveShadow=!0,a.add(R)}for(const R of Ve)R&&a.add(R);const xe=(R,L,H)=>{if(!R.length)return;const $=tn(R),V=new $t($,L);V.castShadow=!0,V.receiveShadow=!0,V.name=H,a.add(V)};return xe(z,e.bark,"trunks"),b.length&&xe(b,X1(new yt(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),ke.push(...u0),xe(ke,X1(new yt(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),xe(S,e.palmBark,"palm-trunks"),xe(E,e.foliageCore,"hedge-cores"),xe(w,e.foliageCore,"foliage-cores"),xe(x,e.soilMound,"soil-mounds"),{group:a,obstacles:D,emitters:I}}function tn(e){const o=[],t=[],n=[],s=[];for(const c of e){const f=(c.index,c),d=o.length/3,l=f.getAttribute("position"),p=f.getAttribute("normal"),m=f.getAttribute("uv");for(let h=0;h<l.count;h++)o.push(l.getX(h),l.getY(h),l.getZ(h)),p?t.push(p.getX(h),p.getY(h),p.getZ(h)):t.push(0,1,0),m?n.push(m.getX(h),m.getY(h)):n.push(0,0);if(f.index)for(let h=0;h<f.index.count;h++)s.push(f.index.getX(h)+d);else for(let h=0;h<l.count;h++)s.push(d+h);c.dispose()}const a=new jo;return a.setAttribute("position",new ye(o,3)),a.setAttribute("normal",new ye(t,3)),a.setAttribute("uv",new ye(n,2)),a.setIndex(o.length/3>65535?new fr(s,1):new hr(s,1)),a.computeBoundingSphere(),a}let Oe=[],un=[];function Wo(e,o,t,n,s=28){const a=new ur(e.map(([c,f])=>new De(c,f)),s);return a.translate(o,t,n),a}function Za(e,o,t=0){for(const n of Do)if(Gs(n,e,o).d<=n.hw+t)return!0;for(const n of no)if(uo(n,e,o,t))return!0;return e>Yt.x0-t&&e<Yt.x1+t&&o>Yt.z0-t&&o<Yt.z1+t}function l5(){const e=[];for(const t of Do)for(const n of Pl(t,t.front))e.push([fo(n)]);e.push([fo(ge(pt,-2.6,po+.01,-Dt-.3,Dt+.3))]);for(const{side:t,bays:n}of qn)for(const s of n)e.push([fo(ge(pt,s-sn/2-.04,s+sn/2+.04,t*(Dt+.25),t*(Dt+l1+.12)))]);e.push([fo(ge(pt,Se.a0,Se.a1,-Se.hw,Se.hw))]),e.push([fo(ge(pt,Be.a0-.01,Be.a1+.3,-1.7-.32,Be.hw+.32))]),e.push([fo(ge(Ce,-1,co+1.05,-ue-.3,ue+.3))]),e.push([fo([[Yt.x0,Yt.z0],[Yt.x1,Yt.z0],[Yt.x1,Yt.z1],[Yt.x0,Yt.z1]])]);for(const t of J1)e.push([fo(t)]);e.push([fo(kr)]),e.push([fo(ge(m1,-.4,4.55,-.6,.6))]),e.push([fo(ge(ze,-1.2,vo+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([fo(o)]),e}function fo(e){const o=e.map(s=>[s[0],s[1]]),t=o[0],n=o[o.length-1];return(t[0]!==n[0]||t[1]!==n[1])&&o.push([t[0],t[1]]),o}function Qc(e,o,t){for(const n of e){if(!je(o,t,n[0]))continue;let s=!1;for(let a=1;a<n.length;a++)je(o,t,n[a])&&(s=!0);if(!s)return!0}return!1}function Zo(e){return(o,t,n,s,a,c,f)=>{const d=(t+n)/2,l=(s+a)/2,p=e.p[0]+e.d[0]*d+e.n[0]*l,m=e.p[1]+e.d[1]*d+e.n[1]*l;o.obox(p,m,e.d[0],e.d[1],Math.abs(n-t),Math.abs(a-s),c,f)}}function f5(e,o,t,n,s,a){const c=(r,i)=>[o.p[0]+o.d[0]*r+o.n[0]*i,o.p[1]+o.d[1]*r+o.n[1]*i],f=c(t,.02),d=c(n,.02),l=c(n,a),p=c(t,a),m=s-a*.38;e.awning.quad([f[0],s,f[1]],[p[0],m,p[1]],[l[0],m,l[1]],[d[0],s,d[1]]),e.awning.quad([p[0],m,p[1]],[p[0],m-.2,p[1]],[l[0],m-.2,l[1]],[l[0],m,l[1]]);const h=Zo(o);for(const r of[t+.05,n-.05])h(e.ironB,r-.01,r+.01,0,a,m-.02,m)}function h5(e,o,t,n,s){const a=Zo(o),c=s/2;ms(e,a,t,.85,n+.1,n+2.15),a(e.timberDark,t-c,t+c,0,.95,n-.12,n);for(const i of[t-c+.1,t,t+c-.1])a(e.timberDark,i-.05,i+.05,0,.85,n-.3,n-.12);a(e.timber,t-c,t+c,.88,.95,n+.95,n+1);for(let i=t-c+.04;i<=t+c-.03;i+=.12)a(e.ironB,i-.009,i+.009,.9,.92,n,n+.95);for(const i of[-1,1]){a(e.timber,t+i*c-.035,t+i*c+.035,0,.95,n+.95,n+1);for(let u=.08;u<.9;u+=.12)a(e.ironB,t+i*c-.009,t+i*c+.009,u-.009,u+.009,n,n+.95)}const f=(i,u)=>[o.p[0]+o.d[0]*i+o.n[0]*u,o.p[1]+o.d[1]*i+o.n[1]*u],d=n+2.55,l=f(t-c-.15,0),p=f(t+c+.15,0),m=f(t+c+.15,1.15),h=f(t-c-.15,1.15),r=Math.hypot(1.15,.42);e.roof.quadUV([h[0],d-.42,h[1]],[m[0],d-.42,m[1]],[p[0],d,p[1]],[l[0],d,l[1]],[0,0],[s+.3,0],[s+.3,r],[0,r]),e.soffit.quad([l[0],d-.05,l[1]],[p[0],d-.05,p[1]],[m[0],d-.46,m[1]],[h[0],d-.46,h[1]]),a(e.terra,t-c-.15,t+c+.15,1.08,1.15,d-.5,d-.42);for(const i of[-1,1])a(e.timberDark,t+i*(c+.05)-.05,t+i*(c+.05)+.05,0,1.05,d-.5,d-.42),a(e.timberDark,t+i*(c+.05)-.04,t+i*(c+.05)+.04,0,.08,d-1.1,d-.42)}function d5(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const t=new oa(e);return t.colorSpace=nc,t.anisotropy=4,Tt({key:"elena-lion",physical:!0,params:{map:t},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function _a(e,o,t,n,s=e.pane){const a=n-.51,[c,f]=Q(o,t,0);for(const d of[-.077,.077])for(const l of[-.077,.077])Lt(e.ironB,o,t+d-.006,t+d+.006,l-.006,l+.006,a,a+.245);if(o===pt){Oe.push(Wo([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],c,a+.202,f));for(const[m,h]of[[.252,.132],[.28,.084],[.345,.019]])Oe.push(new Xs(h,.004,6,24).rotateX(Math.PI/2).translate(c,a+m,f));const d=ge(o,t-.074,t+.074,-.074,.074);for(let m=0;m<d.length;m++){const[h,r]=d[m],[i,u]=d[(m+1)%d.length];s.quad([h,a,r],[i,a,u],[i,a+.244,u],[h,a+.244,r])}e.ironB.horizontal(ge(o,t-.083,t+.083,-.083,.083),a+.244,!1);let l=ge(o,t-.09,t+.09,-.09,.09),p=a-.012;for(const[m,h]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const r=ge(o,t-m,t+m,-m,m);for(let i=0;i<4;++i){const u=(i+1)%4;e.ironB.quad([l[i][0],p,l[i][1]],[l[u][0],p,l[u][1]],[r[u][0],a-h,r[u][1]],[r[i][0],a-h,r[i][1]])}l=r,p=a-h}e.ironB.horizontal(l,p,!1)}else Lt(e.pane,o,t-.074,t+.074,-.074,.074,a,a+.245);Lt(e.ironB,o,t-.09,t+.09,-.09,.09,a-.012,a+.01),Oe.push(Wo([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],c,a+.245,f)),o===pt?Oe.push(Wo([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],c,a-.07,f)):Oe.push(Wo([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],c,a-.07,f))}function tr(e,o,t,n,s,a,c,f){const d=[o.d[0]*Math.cos(c)*f+o.n[0]*Math.sin(c),o.d[1]*Math.cos(c)*f+o.n[1]*Math.sin(c)],l=o.p[0]+o.d[0]*t+o.n[0]*.03,p=o.p[1]+o.d[1]*t+o.n[1]*.03,m=l+d[0]*(n/2),h=p+d[1]*(n/2),r=[d[0]*f,d[1]*f];e.timber.obox(m,h,r[0],r[1],n,.035,s,s+.06),e.timber.obox(m,h,r[0],r[1],n,.035,a-.06,a);for(const i of[-1,1])e.timber.obox(m+d[0]*i*(n/2-.025),h+d[1]*i*(n/2-.025),r[0],r[1],.05,.035,s,a);for(let i=s+.08;i<a-.08;i+=.055)e.timber.obox(m,h,r[0],r[1],n-.08,.026,i,i+.035)}function Mo(e,o,t,n,s,a,c,f=e.timber){o(f,t,t+.05,c,c+.035,s,a),o(f,n-.05,n,c,c+.035,s,a),o(f,t,n,c,c+.035,s,s+.06),o(f,t,n,c,c+.035,a-.06,a);for(let l=s+.08;l<a-.08;l+=.055)o(f,t+.04,n-.04,c+.005,c+.035-.004,l,l+.035)}function Q1(e,o,t,n,s,a,c,f=!1){const d=n/2+.06,l=.016,p=f?-.005:.01;for(let m=t-d+.05;m<=t+d-.04;m+=.105)o(e.ironG,m-l/2,m+l/2,c-l,c,s-.02,a+.02);for(const m of[s+.05,(s+a)/2,a-.05])o(e.ironG,t-d,t+d,c-l*1.4,c+.004,m-.012,m+.012),o(e.ironG,t-d-.01,t-d+.01,p,c,m-.01,m+.01),o(e.ironG,t+d-.01,t+d+.01,p,c,m-.01,m+.01);if(f)for(const m of[t-d,t+d])o(e.ironG,m-.008,m+.008,c-l,c,s-.02,a+.02);else for(let m=s+.2;m<a-.1;m+=.3)o(e.ironG,t-d-.008,t-d+.008,.02,c,m-.008,m+.008),o(e.ironG,t+d-.008,t+d+.008,.02,c,m-.008,m+.008);o(e.painted,t-d-.08,t+d+.08,0,c+.07,a+.03,a+.1),o(e.painted,t-d-.04,t+d+.04,0,c+.04,a+.1,a+.15),o(e.terra,t-d-.05,t+d+.05,0,c+.05,s-.1,s-.03)}let j1=[];function Kr(e,o,t,n){e({obox:(a,c,f,d,l,p,m)=>j1.push([a,c,m,n])},o-.01,o+.01,0,.002,t,t+.01)}function ms(e,o,t,n,s,a){const c=n/2;Kr(o,t,s-.11,c+.08);const f=.17;o(e.glass,t-c,t+c,-.02,.006,s,a),o(e.painted,t-c-.12,t-c,0,f,s-.02,a+.12),o(e.painted,t+c,t+c+.12,0,f,s-.02,a+.12),o(e.painted,t-c-.12,t+c+.12,0,f,a,a+.12),o(e.painted,t-c-.17,t+c+.17,0,f-.03,a+.12,a+.17),o(e.timberDark,t-.02,t+.02,0,.02,s,a),o(e.timberDark,t-c,t+c,0,.02,s+(a-s)*.62,s+(a-s)*.62+.04),o(e.terra,t-c-.14,t+c+.14,0,f+.07,s-.06,s),o(e.painted,t-c-.1,t+c+.1,0,f-.02,s-.11,s-.06)}function u5(e,o,t,n,s){const a=n/2,c=2.12,f=s()<.7?e.timber:e.timberDark;o(f,t-a,t+a,-.04,0,0,c);const d=n>1.15?2:1,l=n/d;for(let p=0;p<d;p++){const m=t-a+p*l;for(let h=0;h<3;h++){const r=.18+h*.64;o(f,m+.09,m+l-.09,0,.022,r,r+.52)}o(e.ironB,m+l*(p===0?.85:.15)-.015,m+l*(p===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-a-.09,t-a,-.04,.1,0,c+.09),o(e.timberDark,t+a,t+a+.09,-.04,.1,0,c+.09),o(e.timberDark,t-a-.09,t+a+.09,-.04,.1,c,c+.09),o(e.painted,t-a-.24,t-a-.09,0,.2,0,c+.24),o(e.painted,t+a+.09,t+a+.24,0,.2,0,c+.24),o(e.painted,t-a-.24,t+a+.24,0,.2,c+.09,c+.24),o(e.terra,t-a-.05,t+a+.05,0,.34,0,.11),o(e.ceramic,t+a+.32,t+a+.54,0,.015,1.55,1.72),o(e.coir,t-a+.08,t+a-.08,.36,.86,0,.018),o(e.timberDark,t-a+.06,t+a-.06,.34,.36,0,.02),o(e.painted,t-a-.4,t-a-.32,0,.025,1.18,1.28),o(e.painted,t-a-.385,t-a-.335,0,.012,1.28,2.2),s()<.55&&(o(e.ironG,t+a+.3,t+a+.58,0,.1,1,1.32),Kr(o,t+a+.44,1,.13),o(e.ironB,t+a+.34,t+a+.54,.1,.106,1.24,1.26))}function Jr(e,o,t,n){o(e.painted,t-.13,t+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(e.ironB,t-.1,t+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function Ka(e,o,t,n){o(e.painted,t-.045,t+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(e.ironB,t-.06,t+.06,0,.05,s,s+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,n-.22,n-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function Qr(e,o){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function p5(e,o,t){const n=Zo(o),s=(r,i,u=0)=>[o.p[0]+r*o.d[0]+u*o.n[0],i,o.p[1]+r*o.d[1]+u*o.n[1]],a=t?3.01:3.45,c=t?5.035:4.62,f=.1,d=-.17,l=t?.84:.76,p=t?.11:.98,m=p+l+(t?.3:.18),h=(r,i,u,w=u,x=o.H)=>{e.stucco.quadUV(s(i,w),s(r,u),s(r,x),s(i,x),[o.len-i,w],[o.len-r,u],[o.len-r,x],[o.len-i,x])};h(0,o.len,-.02,-.02,a),h(0,p,a),h(p+l,m,a),h(m+l,o.len,a);for(const r of[p,m]){const i=r+l;e.stucco.quad(s(r,a,d),s(r,a),s(r,c),s(r,c,d)),e.stucco.quad(s(i,a),s(i,a,d),s(i,c,d),s(i,c)),n(e.painted,r,i,d,.018,a-.036,a),e.painted.quad(s(r,a-.036),s(r,a-.036,.018),s(i,a-.036,.018),s(i,a-.036));const u=v=>c+4*f*v*(1-v);for(let v=0;v<12;v++){const y=r+l*v/12,M=r+l*(v+1)/12,P=u(v/12),z=u((v+1)/12);h(y,M,P,z),e.stucco.quad(s(y,P,d),s(y,P),s(M,z),s(M,z,d)),e.timberDark.quad(s(M,c-.04,d),s(y,c-.04,d),s(y,P,d),s(M,z,d))}e.glass.quad(s(i,a,d),s(r,a,d),s(r,c-.04,d),s(i,c-.04,d)),n(e.timberDark,r,i,d,-.08,c-.055,c-.024),e.timberDark.quad(s(r,c-.055,d),s(r,c-.055,-.08),s(i,c-.055,-.08),s(i,c-.055,d));for(const v of[r,i-.032])n(e.timberDark,v,v+.032,d,-.08,a,c-.055);const w=t?.385:.345,x=a+.014,g=c-.059;for(const v of[!1,!0]){const y=!t&&v&&r===p?80*Math.PI/180:0,M=Math.cos(y),P=Math.sin(y),z=v?i-.033-w*M:r+.033,b=-.073+w*P,S=(q,_,j)=>s(z+q*M+j*P,_,b-q*P+j*M),[E,,D]=S(0,0,0),I=Zo({p:[E,D],d:[o.d[0]*M-o.n[0]*P,o.d[1]*M-o.n[1]*P],n:[o.n[0]*M+o.d[0]*P,o.n[1]*M+o.d[1]*P]}),T=v?i-.033:r+.033;for(const q of[x+.12,g-.17])n(e.ironB,T-.011,T+.011,-.092,-.052,q,q+.05);const A=.036,C=(q,_,j,F)=>{I(e.timber,q,_,-.019,.019,j,F),e.timber.quad(S(q,j,-.019),S(q,j,.019),S(_,j,.019),S(_,j,-.019))};C(0,A,x,g),C(w-A,w,x,g);const G=(x+g)/2,W=t?21:11;for(const[q,_]of[[x,x+.05],[G-.03,G+.03],[g-.05,g]])C(A,w-A,q,_);for(const q of[x+.05,G+.03])for(let _=0;_<W;_++){const j=q+.003+_*(t?.0425:.041),F=A,B=w-A;e.timber.quad(S(B,j,.015),S(F,j,.015),S(F,j+.032,-.014),S(B,j+.032,-.014)),e.timberDark.quad(S(F,j,.015),S(B,j,.015),S(B,j+.026,-.014),S(F,j+.026,-.014)),e.timberDark.quad(S(F,j+.026,-.014),S(B,j+.026,-.014),S(B,j+.032,-.014),S(F,j+.032,-.014))}}}}function m5(e,o){const t=Zo(o),n=(g,v,y)=>[o.p[0]+g*o.d[0]+y*o.n[0],v,o.p[1]+g*o.d[1]+y*o.n[1]],s=(g,v,y,M,P,z,b)=>{t(g,v,y,M,P,z,b),g.quad(n(v,z,M),n(v,z,P),n(y,z,P),n(y,z,M))},a=2.96,c=5.16,f=o.len-.095,d=g=>o.len-.126*g,l=(g,v,y)=>{const M=A=>[n(0,A,0),n(o.len,A,0),n(d(.945),A,.945),n(0,A,.945)],[P,z,b,S]=M(v),[E,D,I,T]=M(y);g.quad(P,S,b,z),g.quad(E,D,I,T),g.quad(b,S,T,I),g.quad(S,P,E,T),g.quad(z,b,I,D)};l(e.painted,a-.17,a-.025),l(e.terra,a-.025,a),s(e.timberDark,0,f,.77,.895,c,c+.105),s(e.painted,0,f,.79,.946,c+.105,c+.21),s(e.painted,0,f,.93,.967,c+.116,c+.139);const p=[.19,1.31,2.52,f-.19];for(const g of p){s(e.timber,g-.05,g+.05,.78,.88,a,c-.068);for(const[v,y]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(e.timberDark,g-y,g+y,.763,.895,c+v,c+Math.min(0,v+.025))}const m=(g,v)=>{s(e.timber,g,v,.803,.863,a+.845,a+.89),s(e.timber,g,v,.807,.859,a+.055,a+.09);const y=Math.ceil((v-g)/.115);for(let M=1;M<y;M++){const P=g+(v-g)*M/y;t(e.timberDark,P-.012,P+.012,.818,.848,a+.09,a+.845)}};let h=0;for(const g of p)m(h,g-.05),h=g+.05;m(h,f);const r=.99,i=o.H-.09,u=c+.21,w=g=>n(g*o.len/d(r),i-.085,0),x=g=>n(g,u-.085,r);e.soffit.quad(w(0),x(0),x(d(r)),w(d(r)));for(let g=0;g<17;g++){const v=d(r)/17,y=M=>.038*(1-Math.cos(M*Math.PI/3));for(let M=0;M<6;M++){const P=(g+M/6)*v,z=(g+(M+1)/6)*v,b=y(M),S=y(M+1),E=n(P*o.len/d(r),i+b,0),D=n(z*o.len/d(r),i+S,0),I=n(z,u+S,r),T=n(P,u+b,r);e.eaveClay.quad(E,D,I,T);const A=n(P,u+b-.032,r),C=n(z,u+S-.032,r);e.eaveClay.quad(C,A,T,I),e.painted.quad(x(z),x(P),A,C),!g&&!M&&e.painted.quad(x(P),w(P),E,T),g===16&&M===5&&e.painted.quad(w(z),x(z),I,D)}}}function v5(e,o,t){const n=Zo(o),s=o.len;if(s<2.4)return;const a=Math.max(1,Math.floor((s-.6)/2.7)),c=s/a,f=Mr.some(({facade:l})=>[o.p,o.q].every(([p,m])=>l.some(([h,r])=>Math.hypot(p-h,m-r)<.001))),d=o.H>4.5;for(let l=0;l<a;l++){const p=c*(l+.5),m=t(),h=m<.62&&t()<.55;if(!f&&m<.62?(ms(e,n,p,.8,1,2),h?(Mo(e,n,p-.41,p-.01,1.01,1.99,.03,e.shutterG),Mo(e,n,p+.01,p+.41,1.01,1.99,.03,e.shutterG)):(Mo(e,n,p-.98,p-.56,1.01,1.99,0,e.shutterG),Mo(e,n,p+.56,p+.98,1.01,1.99,0,e.shutterG))):!f&&m<.8&&(ms(e,n,p,.5,1.45,1.95),Q1(e,n,p,.5,1.45,1.95,.1)),d&&t()<.85){const r=t()<.5;Qr(o.p,o.q)||(ms(e,n,p,.8,3.55,4.75),r?(Mo(e,n,p-.98,p-.56,3.56,4.74,0,e.shutterG),Mo(e,n,p+.56,p+.98,3.56,4.74,0,e.shutterG)):(Mo(e,n,p-.41,p-.01,3.56,4.74,.03,e.timber),Mo(e,n,p+.01,p+.41,3.56,4.74,.03,e.timber)))}t()<.3&&Jr(e,n,p+.9,.3)}s>3&&t()<.6&&Ka(e,n,s-.25,o.H)}function g5(e,o,t,n,s){e.stucco.obox(o,t,1,0,.6,.48,n,n+s),e.painted.obox(o,t,1,0,.7,.58,n+s,n+s+.06);for(const a of[-1,1])e.painted.obox(o+a*.24,t,1,0,.1,.4,n+s+.06,n+s+.3);e.terra.obox(o,t,1,0,.8,.66,n+s+.3,n+s+.36),e.roof.obox(o,t,1,0,.74,.6,n+s+.36,n+s+.44)}function w5(e,o,t,n){ms(e,o,t,.85,n+.1,n+2.15),o(e.painted,t-.85,t+.85,0,.55,n-.1,n),o(e.ironB,t-.85,t+.85,.5,.54,n+.92,n+.96);for(let s=t-.82;s<=t+.83;s+=.11)o(e.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(e.ironB,t-.86,t-.84,0,.54,n+.92,n+.96),o(e.ironB,t+.84,t+.86,0,.54,n+.92,n+.96)}function x5(e,o,t,n,s,a){o(e.ironB,t-.015,t+.015,0,.26,n+.33,n+.36),o(e.ironB,t-.04,t+.04,0,.02,n+.2,n+.42),o(e.lantern,t-.07,t+.07,.17,.31,n,n+.28),o(e.ironB,t-.095,t+.095,.145,.335,n+.28,n+.33),o(e.ironB,t-.05,t+.05,.19,.29,n+.33,n+.38),o(e.ironB,t-.08,t+.08,.16,.32,n-.04,n);const c=a.p[0]+a.d[0]*t+a.n[0]*.24,f=a.p[1]+a.d[1]*t+a.n[1]*.24;s.push({x:c,y:n+.14,z:f,hanging:!1})}function b5(e,o,t,n,s,a){const{at:c,y:f}=R1.lamp,d=f-.12,l=f+.27,p=Zo(o),m=(z,b,S)=>[o.p[0]+o.d[0]*(c+z)+o.n[0]*b,S,o.p[1]+o.d[1]*(c+z)+o.n[1]*b],[h,,r]=m(0,a,d);p(e.ironB,c-.05,c+.05,0,.025,d-.32,d-.035),p(e.ironB,c-.014,c+.014,.022,a+.012,d-.109,d-.085);const i=[[.018,-.29],[a-.16,-.2],[a-.04,-.13],[a,-.16],[a-.025,-.22],[a-.076,-.2],[a-.056,-.17]].map(([z,b])=>new o0(...m(0,z,d+b)));Oe.push(new c1(new u1(i),24,.011,6,!1)),Oe.push(Wo([[.016,0],[.025,.015],[.025,.057],[.044,.079]],h,d-.104,r));const u=new Bt,w=(z,b)=>[m(-z,a-z,b),m(z,a-z,b),m(z,a+z,b),m(-z,a+z,b)],x=w(.079,d),g=w(.142,l),v=w(.167,l+.03),y=w(.063,l+.164);for(let z=0;z<4;z++){const b=(z+1)%4;u.quad(x[z],x[b],g[b],g[z]),e.ironB.quad(v[z],v[b],y[b],y[z]);const S=new Ri(new o0(...x[z]),new o0(...g[z]));Oe.push(new c1(S,1,.012,6,!1))}for(const[z,b,S]of[[.092,d-.026,d],[.17,l,l+.03],[.066,l+.164,l+.195]])p(e.ironB,c-z,c+z,a-z,a+z,b,S);Oe.push(Wo([[.035,0],[.034,.01],[.013,.026],[0,.04]],h,l+.195,r));const M=new $t(u.build(),Tt({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:qo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));M.name="elena-corner-frost",M.receiveShadow=!0;const P=new $t(Wo([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],h,d,r,12),n.ceramicWhite);P.name="elena-corner-unlit-globe",t.add(M,P),s.push({x:h,y:d+.11,z:r,hanging:!1})}function y5(e,o,t,n){const s=Zo(o),a=o.len;if(a<1.4)return;const c=Math.max(1,Math.floor((a-.6)/2.5)),f=a/c,d=o.H>4.5;for(let l=0;l<c;l++){const p=f*(l+.5),m=t();if(m<.42?(ms(e,s,p,.95,.85,1.95),t()<.6&&(Mo(e,s,p-.46,p-.01,.86,1.94,.008),Mo(e,s,p+.01,p+.46,.86,1.94,.008)),Q1(e,s,p,.95,.85,1.95,.26),t()<.5&&Jr(e,s,p+.85,.32)):m<.62?u5(e,s,p,t()<.5?1:1.4,t):m<.78&&(ms(e,s,p,.6,1.25,1.85),Q1(e,s,p,.6,1.25,1.85,.12)),o.kind==="pool"&&m<.78&&t()<.6&&f5(e,o,p-Math.min(1,f*.42),p+Math.min(1,f*.42),2.45,1.15),d&&o.kind==="pool"&&t()<.5)h5(e,o,p,3.3,Math.min(1.9,f*.8));else if(d){const h=t();if(h<.55){ms(e,s,p,.9,3.55,4.85);const r=er(t)*1.3+.15,i=er(t)*1.3+.15;tr(e,o,p-.58,.46,3.55,4.85,Math.PI-r,1),tr(e,o,p+.58,.46,3.55,4.85,i,1)}else h<.75?w5(e,s,p,3.3):h<.85&&(ms(e,s,p,.9,3.55,4.85),Mo(e,s,p-.46,p-.01,3.56,4.84,.06),Mo(e,s,p+.01,p+.46,3.56,4.84,.06))}l%3===1&&t()<.7&&x5(e,s,Math.min(a-.3,p+f*.5),2.25,n,o)}a>3&&t()<.75&&Ka(e,s,.25,o.H),a>7&&t()<.5&&Ka(e,s,a-.25,o.H)}function er(e){return e()}function M5(e,o){const t=Zo(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function jn(e,o,t=1){const s=Math.max(.7,Math.min(2.2,t)),a=(.55+s)*.4,c=o.H-.06,f=(i,u)=>[o.p[0]+o.d[0]*i+o.n[0]*u,o.p[1]+o.d[1]*i+o.n[1]*u],d=f(-.05,.55),l=f(o.len+.05,.55),p=f(o.len+.05,-s),m=f(-.05,-s),h=Math.hypot(.55+s,a);e.roof.quadUV([d[0],c,d[1]],[l[0],c,l[1]],[p[0],c+a,p[1]],[m[0],c+a,m[1]],[0,0],[o.len+.1,0],[o.len+.1,h],[0,h]),e.soffit.quad([l[0],c-.05,l[1]],[d[0],c-.05,d[1]],[m[0],c+a-.05,m[1]],[p[0],c+a-.05,p[1]]),e.soffit.quad([d[0],c-.05,d[1]],[l[0],c-.05,l[1]],[p[0],c+a-.05,p[1]],[m[0],c+a-.05,m[1]]);const r=Zo(o);for(let i=.18;i<o.len-.1;i+=.5)r(e.timberDark,i-.04,i+.04,0,.55-.12,c-.13,c-.05);r(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,c-.12,c-.02),r(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,c-.025,c+.06);{const[i,u]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let w=.1;w<0;w+=.21){const x=new yo(.036,.04,.05,12,1,!1);x.rotateX(Math.PI/2),x.rotateY(Math.atan2(o.n[0],o.n[1])),x.translate(i+o.d[0]*w-o.n[0]*.028,c+.018,u+o.d[1]*w-o.n[1]*.028),un.push(x)}}r(e.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,c+a),r(e.terra,-.06,o.len+.06,-s-.12,-s+.1,c+a-.02,c+a+.07),r(e.terra,-.06,o.len+.06,-s-.08,-s+.06,c+a+.07,c+a+.12);for(const i of[-.05,o.len+.05]){const u=f(i,.55),w=f(i,-s);e.stucco.quad([u[0],c-.05,u[1]],[w[0],c-.05,w[1]],[w[0],c+a-.03,w[1]],[u[0],c-.03,u[1]]),e.stucco.quad([u[0],c-.03,u[1]],[w[0],c+a-.03,w[1]],[w[0],c-.05,w[1]],[u[0],c-.05,u[1]])}}function js(e,o,t,n,s,a,c,f){const d=new Ps;d.moveTo(-t,n),d.lineTo(-a,n),d.lineTo(-a,c),d.absarc(0,c,a,Math.PI,0,!0),d.lineTo(a,n),d.lineTo(t,n),d.lineTo(t,s),d.lineTo(-t,s),d.lineTo(-t,n);const l=new Us(d,{depth:f,bevelEnabled:!1,curveSegments:28}),[p,m]=Q(e,o,0),h=new Ne().makeBasis(new o0(e.az,0,-e.ax),new o0(0,1,0),new o0(e.ax,0,e.az));return h.setPosition(p,0,m),l.applyMatrix4(h),l}function Lt(e,o,t,n,s,a,c,f){const[d,l]=Q(o,(t+n)/2,(s+a)/2);e.obox(d,l,o.ax,o.az,n-t,a-s,c,f)}function z5(e){const o=new Bt,t=new go;t.name="architecture";const n=new Bt,s={stucco:new Bt,painted:new Bt,glass:new Bt,timber:new Bt,timberDark:new Bt,ironG:new Bt,ironB:new Bt,terra:new Bt,eaveClay:new Bt,roof:new Bt,lantern:new Bt,ceramic:new Bt,rubber:new Bt,soffit:new Bt,pane:new Bt,awning:new Bt,shutterG:new Bt,coir:new Bt,hose:new Bt},a=[],c=[],f=[],d=[],l=Qt(Ie.origin,Ie.along),p=[];Oe=[],un=[],j1=[];const m=l5();for(const N of y2)m.push([fo(N)]);const h=W1.filter(N=>!N.passage||N.passage==="Calle Elena covered walkway").map(N=>[fo(N.ring),...N.holes.map(fo)]);let r=[];try{r=vc.difference(vc.union(h[0],...h.slice(1)),...m)}catch(N){console.warn("pilot: clipping failed",N),r=h.map(X=>X)}const i=(N,X)=>{for(const s0 of W1)if(je(N,X,s0.ring)){const u0=Fs(s0.id)/4294967296;return s0.floors>=2?5.75+u0*.5:s0.floors===1?3.15+u0*.3:2.6}return 5.9};for(const N of r){const X=N[0];if(Math.abs(ko(X))<1.5)continue;let s0=0,u0=0;for(const D0 of X)s0+=D0[0],u0+=D0[1];s0/=X.length,u0/=X.length;let z0=i(s0,u0);if(!je(s0,u0,X)){const D0=X[0],G0=X[1];z0=i((D0[0]+G0[0])/2+.01,(D0[1]+G0[1])/2+.01)}s.stucco.seed=Fs(String(s0.toFixed(1)))%997/997;const v0=lt(Fs(s0.toFixed(1)+"/"+u0.toFixed(1)))()<.62,P0=N.map((D0,G0)=>{const q0=D0.slice(0,-1),N0=ko(q0);return(G0===0?N0>0:N0<0)?q0:q0.slice().reverse()});for(const D0 of P0)for(let G0=0;G0<D0.length;G0++){const q0=D0[G0],N0=D0[(G0+1)%D0.length],ft=N0[0]-q0[0],Y0=N0[1]-q0[1],rt=Math.hypot(ft,Y0);if(rt<.05)continue;const dt=[ft/rt,Y0/rt],V0=[dt[1],-dt[0]],[at,St]=vt(Fe,(q0[0]+N0[0])/2,(q0[1]+N0[1])/2),_t=at>-2&&at<32&&Math.abs(St)<12?n:s.stucco,Wt=Qr(q0,N0);Wt?p5(s,{p:q0,d:dt,n:V0,len:rt,H:z0},Wt==="loggia"):_t.quad([N0[0],-.02,N0[1]],[q0[0],-.02,q0[1]],[q0[0],z0,q0[1]],[N0[0],z0,N0[1]],0,-.02);const Et=(q0[0]+N0[0])/2+V0[0]*.5,F0=(q0[1]+N0[1])/2+V0[1]*.5;if(M2(Et,F0))continue;let Q0="back";for(const k0 of Do)Gs(k0,Et,F0).d<k0.front+.6&&(Q0="lane");Et>Yt.x0&&Et<Yt.x1&&F0>Yt.z0&&F0<Yt.z1&&(Q0="pool");{const k0=F0>68?Ha:Ua,K0=k0[0]-Et,J0=k0[1]-F0,wt=Math.hypot(K0,J0);Q0==="back"&&wt<30&&(K0*V0[0]+J0*V0[1])/wt>.55&&rt>2.5&&(Q0="pool")}const ht=uo(no[0],Et,F0,.6)||uo(no[1],Et,F0,.8)||uo(no[3],Et,F0,.8);ht&&(Q0="back");const st=e2(Et,F0)?No([...Object.values(s).map(k0=>k0.idx),Oe,un,c,j1]):void 0,Y={p:q0,q:N0,d:dt,n:V0,len:rt,H:z0,kind:Q0};let f0=.2;{const k0=(q0[0]+N0[0])/2,K0=(q0[1]+N0[1])/2;for(;f0<8&&je(k0-V0[0]*f0,K0-V0[1]*f0,X);)f0+=.2}if(Q0==="back"&&!ht&&D0===P0[0]&&rt>2.4){const k0=(q0[0]+N0[0])/2+V0[0]*1.6,K0=(q0[1]+N0[1])/2+V0[1]*1.6;let wt=k0>On.x0-12&&k0<On.x1+12&&K0>On.z0-12&&K0<On.z1+12&&!Qc(r,k0,K0);for(const kt of no)uo(kt,k0,K0,.6)&&(wt=!1);wt&&v5(s,Y,lt(Fs("b"+q0[0].toFixed(2)+","+q0[1].toFixed(2))))}if(Q0==="lane"||Q0==="pool"){const k0=lt(Fs(q0[0].toFixed(2)+","+q0[1].toFixed(2)));y5(s,Y,k0,c),k0()<.35&&rt>2&&f.push({p:q0,q:N0,n:V0,top:Math.min(z0,3.2)})}G0<0||D0!==P0[0]||(v0||Q0==="lane"||Q0==="pool"?rt>.8&&jn(s,Y,f0/2-.05):Wt==="loggia"?m5(s,Y):rt>.3&&M5(s,Y)),st==null||st()}if(v0&&Math.abs(ko(X))>28&&je(s0,u0,X)){const D0=lt(Fs("ch"+s0.toFixed(1))),G0=s0+(D0()-.5)*1.5,q0=u0+(D0()-.5)*1.5;je(G0,q0,X)&&g5(s,G0,q0,z0-.1,1.7+D0()*.5)}try{s.painted.horizontal(P0[0],z0,!0,void 0,P0.slice(1))}catch{}}const u=pt,w=6.15,x=po;s.painted.horizontal(ge(u,0,x,-Dt-.26,Dt+.26),ps,!1),Lt(s.stucco,u,0,x,-Dt-.3,Dt+.3,ps,w);const{risers:g,rampLength:v,rampAcross:y}=Ye.level,M=(N,X,s0,u0)=>{const z0=ge(u,N,X,s0,u0);for(let v0=0;v0<4;v0++){const[P0,D0]=z0[v0],[G0,q0]=z0[(v0+1)%4];s.terra.quad([P0,0,D0],[P0,ut,D0],[G0,ut,q0],[G0,0,q0])}s.terra.horizontal(z0,0,!1)};M(g[2]+.04,x,-Dt,y[0]),M(Ye.level.rampLength,x,y[0],Dt),M(Se.a0,Se.a1,-Se.hw,Se.hw);const P=ut/g.length;for(let N=0;N<2;N++){const X=g[N];Lt(s.painted,u,X,g[N+1],-Dt,y[0],0,(N+1)*P-.03),Lt(s.terra,u,X+.04,g[N+1],-Dt,y[0],(N+1)*P-.03,(N+1)*P),Lt(s.painted,u,X,X+.04,-Dt,y[0],(N+1)*P-.03,(N+1)*P+.004)}Lt(s.painted,u,g[2],g[2]+.04,-Dt,y[0],0,ut+.004);{const N=y[0],X=Dt,s0=Q(u,0,N),u0=Q(u,0,X),z0=Q(u,v,N),v0=Q(u,v,X);s.rubber.quad([s0[0],.005,s0[1]],[u0[0],.005,u0[1]],[v0[0],ut,v0[1]],[z0[0],ut,z0[1]]),s.painted.quad([s0[0],0,s0[1]],[z0[0],0,z0[1]],[z0[0],ut,z0[1]],[s0[0],.005,s0[1]])}const z=[];z.push(js(u,-.3,Dt+.3,0,w,Dt-.05,1.72,.3)),z.push(js(u,x-.3,Dt+.3,ut-.01,w,1.15,ut+1.42,.32));for(const[N,X]of[[x-.36,x-.3],[x+.02,x+.08]])for(const s0 of[-1,1]){const u0=s0<0?-Dt:1.15,z0=s0<0?-1.15:Dt;Lt(s.painted,u,N,X,u0,z0,ut+1.37,ut+1.45),s.painted.horizontal(ge(u,N,X,u0,z0),ut+1.37,!1)}for(const N of[-1,1])Lt(s.painted,u,x-.36,x+.08,N*1.15-.04,N*1.15+.04,ut+1.37,ut+1.45);for(const N of[-1,1])Lt(s.painted,u,-.36,-.28,N*(Dt-.05),N*(Dt+.3),1.67,1.75);const b=Se;Lt(s.stucco,u,b.a0,b.a1+.3,-b.hw-.3,-b.hw,0,3.4);const S=(N,X,s0,u0,z0,v0,P0)=>{const D0=z0>0?Math.min(s0,b.a1-.205):s0;Lt(N,u,X,D0,b.hw-z0,b.hw-u0,v0,P0),v0>0&&N.horizontal(ge(u,X,D0,b.hw-z0,b.hw-u0),v0,!1)},E=.165;S(s.stucco,b.a0,b.a1+.3,-.3,-E,0,3.4);let D=b.a0;for(const[N,X,s0,u0]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const z0=N-X,v0=N+X;S(s.stucco,D,z0,-E,0,0,3.4),S(s.terra,z0,v0,-E,0,0,ut+.04);const P0=new Ps;P0.moveTo(-X,s0),P0.quadraticCurveTo(0,s0+2*u0,X,s0),P0.lineTo(X,3.4),P0.lineTo(-X,3.4),P0.closePath();const D0=new Us(P0,{depth:E,bevelEnabled:!1,curveSegments:16}),[G0,q0]=Q(u,N,b.hw);D0.applyMatrix4(new Ne().makeBasis(new o0(u.ax,0,u.az),new o0(0,1,0),new o0(u.cx,0,u.cz)).setPosition(G0,0,q0)),z.push(D0);for(let N0=0;N0<8;N0++){const ft=1.38+.084*N0;S(s.ceramic,N-.04,N+.04,-E,-E+.012,ft,ft+.081)}D=v0}S(s.painted,11.4,12.16,0,.07,2.52,2.63),S(s.painted,11.36,12.17,0,.1,2.63,2.68),S(s.stucco,D,12.33,-E,0,0,3.4),S(s.stucco,12.71,b.a1+.3,-E,0,0,3.4),S(s.stucco,12.33,12.71,-E,0,0,.82),S(s.stucco,12.33,12.71,-E,0,2.46,3.4),S(s.timberDark,12.33,12.71,-E,-.12,.82,2.46),Q1(s,S,12.52,.38,.85,2.43,.095,!0);const I=Vn.opening/2+Vn.pierWidth/2,T=.075,A=I-Vn.pierWidth/2,C=(A+T)/2,G=ut+2,W=G-ut-.06,q=W/2,_=b.a1;for(const N of[-I,0,I]){const X=N===0?T:Vn.pierWidth/2;Lt(s.painted,u,_-.13,_+.13,N-X,N+X,ut,G),Lt(s.painted,u,_-.17,_+.17,N-X-.04,N+X+.04,G-.055,G)}const j=(N,X,s0,u0,z0,v0)=>{const P0=D0=>{const G0=Math.abs(D0),q0=G0<u0?G0/u0:1+(G0-u0)/(s0-u0);return z0+v0*(.74-.26*Math.cos(q0*Math.PI))};for(const D0 of[!1,!0]){const G0=new Ps,q0=D0?.36:.28;G0.moveTo(-s0,D0?P0(-s0)-.044:z0);for(let rt=1;rt<=24;rt++){const dt=s0*(rt/12-1);G0.lineTo(dt,D0?P0(dt)-.044:z0)}for(let rt=24;rt>=0;rt--){const dt=s0*(rt/12-1);G0.lineTo(dt,P0(dt)-(D0?0:.044))}G0.closePath();const N0=new Us(G0,{depth:q0,bevelEnabled:!1}),[ft,Y0]=Q(u,N-q0/2,X);N0.applyMatrix4(new Ne().makeBasis(new o0(-u.cx,0,-u.cz),new o0(0,1,0),new o0(u.ax,0,u.az)).setPosition(ft,0,Y0)),z.push(N0)}};j(_,0,b.hw,C,G,.16);for(const N of[-1,1]){const X=N*C,s0=(A-T)/2,u0=X-.0425,z0=X+.0425,v0=G+.014;Lt(s.ironB,u,_-.151,_-.138,u0,z0,v0,v0+.08),s.ironB.horizontal(ge(u,_-.151,_-.138,u0,z0),v0,!1);const P0=(q0,N0,ft,Y0)=>Lt(s.ironB,u,_-N0,_+N0,X+q0-N0,X+q0+N0,ut+ft,ut+Y0);for(const q0 of[-1,1]){P0(q0*(s0-.02),.019,.05,W);const N0=q0*(s0-.02)*.63;P0(N0,.011,.05,q-.042),P0(N0,.011,q+.042,W);const[ft,Y0]=Q(u,_,X+N0),rt=new Xs(.045,.01,6,16);rt.rotateY(Math.atan2(-u.cz,u.cx)).translate(ft,ut+q,Y0),Oe.push(rt),P0(q0*(s0-.02)*.31,.009,.05,W);for(const dt of[-1,1]){const V0=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([at,St])=>{const[_t,Wt]=Q(u,_,X+q0*at);return new o0(_t,ut+q+dt*St,Wt)});Oe.push(new c1(new u1(V0),14,.007,5,!1))}}P0(0,.01,.05,W);const D0=X+N*(s0-.02),G0=X-N*(s0-.055);Lt(s.ironB,u,_-.041,_+.029,G0-.05,G0+.05,ut+q-.15,ut+q+.025);for(const q0 of[.17,W-.405]){Lt(s.ironB,u,_-.031,_+.031,D0-.049,D0+.049,ut+q0,ut+q0+.045);const[N0,ft]=Q(u,_-.028,D0);Oe.push(Wo([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],N0,ut+q0-.02,ft,10))}for(const q0 of[.05,W-.045])Lt(s.ironB,u,_-.034,_+.034,X-s0,X+s0,ut+q0,ut+q0+.045)}const F=Be,B=ut+2.25;for(const N of[-1,1]){const X=(z0,v0,P0,D0,G0,q0,N0)=>Lt(z0,u,v0,P0,N>0?D0:-G0,N>0?G0:-D0,q0,N0);X(s.stucco,F.a0,F.a1+.3,F.hw,F.hw+.3,0,B),X(s.painted,F.a0,F.a1+.3,F.hw-.04,F.hw+.34,B,B+.07),X(s.painted,F.a0+.3,F.a1-.3,F.path,F.path+.1,ut,ut+.16);const s0=Q(u,N>0?F.a0+.4:F.a1-.4,N*F.hw),u0=Q(u,N>0?F.a1-.4:F.a0+.4,N*F.hw);f.push({p:s0,q:u0,n:[-u.cx*N,-u.cz*N],top:B+.05});for(let z0=F.a0+.6;z0<F.a1-.4;z0+=.6){const[v0,P0]=Q(u,z0,N*(F.path+F.hw)/2+N*.05);d.push({x:v0,z:P0,nx:u.cx*N,nz:u.cz*N,width:F.hw-F.path-.12,lane:"garden",s:z0})}}for(const N of[-1,1]){const X=(z0,v0,P0,D0,G0,q0,N0)=>Lt(z0,u,v0,P0,N>0?D0:-G0,N>0?G0:-D0,q0,N0);X(s.stucco,b.a0,b.a1+.3,b.hw,b.hw+.3,3.4,6.14),X(s.painted,b.a0,b.a1+.32,b.hw-.025,b.hw+.32,6.14,6.22),X(s.stucco,b.a1+.1,b.a1+.3,b.hw+.3,F.hw,0,6.14),X(s.painted,b.a1+.08,b.a1+.32,b.hw+.32,F.hw,6.14,6.22),X(s.stucco,F.a0,F.a1+.3,F.hw,F.hw+.3,B+.07,6.14),X(s.painted,F.a0,F.a1+.3,F.hw-.025,F.hw+.32,6.14,6.22);const s0=b.a1-(N>0?.98:1.38),u0=N>0?3.63:3.82;X(s.timberDark,s0-.44,s0+.44,b.hw-.055,b.hw,u0,5.25);for(let z0=0;z0<2;z0++){const v0=s0-.395+.405*z0;X(s.shutterG,v0,v0+.385,b.hw-.071,b.hw-.055,u0+.04,5.21)}X(s.terra,s0-.5,s0+.5,b.hw-.2,b.hw,u0-.065,u0),s.painted.horizontal(ge(u,s0-.5,s0+.5,N*b.hw,N*(b.hw-.2)),u0-.065,!1);for(let z0=-4;z0<=4;z0++)X(s.ironB,s0+z0*.11-.009,s0+z0*.11+.009,b.hw-.168,b.hw-.15,u0,u0+.88);X(s.ironB,s0-.46,s0+.46,b.hw-.18,b.hw-.14,u0+.88,u0+.915);for(const z0 of[s0-.46,s0+.44])X(s.ironB,z0,z0+.02,b.hw-.14,b.hw,u0+.88,u0+.915)}{const s0=(u0,z0,v0,P0,D0,G0)=>Lt(u0,u,27.85-P0,27.85+P0,-.52+z0,-.52+v0,D0,G0);for(const u0 of[-1,1]){const z0=u0*.575;s0(s.painted,Math.min(.99*u0,1.54*u0),Math.max(.99*u0,1.54*u0),.14,0,2.56);for(let v0=-3;v0<=3;v0++){const P0=z0+v0*.135;s0(s.ironB,P0-.013,P0+.013,.017,.04,2.3)}for(const v0 of[.04,2.26])s0(s.ironB,z0-.415,z0+.415,.021,v0,v0+.04);if(u0<0)for(let v0=0;v0<6;v0++){const P0=z0-.405+v0*.135;Lt(s.timber,u,27.85+.028,27.85+.075,-.52+P0,-.52+P0+.133,0,2.3)}}s0(s.painted,-.16,.16,.14,0,2.3),s0(s.painted,-.99,.99,.14,2.3,2.56),j(27.85,-.52,1.27,.575,2.56,.16),Lt(s.painted,u,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Lt(s.stucco,u,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const U=W1.find(N=>N.id==="6265201UF1366N_part2");if(U){const[N,X]=[...U.ring].sort((dt,V0)=>vt(u,...dt)[0]-vt(u,...V0)[0]).slice(0,2).sort((dt,V0)=>vt(u,...dt)[1]-vt(u,...V0)[1]),s0=X[0]-N[0],u0=X[1]-N[1],z0=Math.hypot(s0,u0),v0=z0/2,P0=Qt([(N[0]+X[0])/2,(N[1]+X[1])/2],[u0,-s0]),D0=(dt,V0,at,St,_t,Wt,Et)=>Lt(dt,P0,V0,at,St,_t,Wt,Et),G0=2.17,q0=1.08,N0=4.22,ft=5.7,Y0=6.06,rt=2.2;z.push(js(P0,0,v0,0,N0,q0,G0,.32)),D0(s.stucco,.32,rt,-v0,v0,G0+q0,Y0),s.soffit.horizontal(ge(P0,.32,rt,-q0,q0),G0+q0,!1),D0(s.painted,0,.32,-v0,v0,ft,Y0),D0(s.painted,-.035,.32,-.083,.083,N0,ft),D0(s.painted,-.055,0,-v0,v0,ft,ft+.07),D0(s.painted,-.052,0,-v0,v0,N0-.1,N0),D0(s.ironB,-.065,0,-.054,.054,3.55,3.92),D0(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),D0(s.pane,-.342,-.158,-.092,.092,3.51,3.83),D0(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),D0(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const dt of[-.092,.092])D0(s.ironB,-.353,-.329,dt-.012,dt+.012,3.51,3.83);for(const dt of[-1,1]){const V0=(at,St,_t,Wt,Et,F0,Q0)=>D0(at,St,_t,dt>0?Wt:-Et,dt>0?Et:-Wt,F0,Q0);V0(s.stucco,.32,rt,q0,v0,0,G0+q0),V0(s.painted,0,.32,v0-.16,v0,N0,ft),V0(s.timberDark,.12,.32,.083,v0-.16,N0,ft);for(let at=0;at<3;at++){const St=(v0-.3)/3,_t=.12+at*St;if(at===2){V0(s.timberDark,.065,.12,_t,_t+St-.035,N0+.06,ft-.065);for(let Wt=0;Wt<18;Wt++){const Et=N0+.092+.074*Wt;V0(s.timber,.043,.065,_t+.023,_t+St-.058,Et,Et+.042)}}else V0(s.glass,.1,.12,_t,_t+St-.035,N0+.06,ft-.065);at<2&&V0(s.timberDark,.085,.1,_t,_t+St-.035,N0+.67,N0+.703)}}for(const dt of[-1,1]){const V0=dt<0?-v0+.16:.083,at=dt<0?-.083:v0-.16;D0(s.painted,-.075,.12,V0,at,N0,N0+.045),s.painted.horizontal(ge(P0,-.075,0,V0,at),N0,!1)}for(let dt=0;dt<16;dt++){const[V0,at]=Q(P0,-.589,(dt-7.5)*z0/16),St=new Xs(.074,.012,5,9,Math.PI);St.rotateY(Math.atan2(-P0.cz,P0.cx)).translate(V0,Y0-.081,at),un.push(St)}jn(s,{p:X,d:[-P0.cx,-P0.cz],n:[-P0.ax,-P0.az],len:z0,H:Y0},1.7)}Lt(s.painted,u,F.a1-.032,F.a1+.232,-1.7,F.hw,B,B+.055),M(F.a0,F.a1+.3,-1.7,F.hw),Lt(s.painted,u,F.a1,F.a1+.2,-1.7,F.hw,ut,B),f.push({p:Q(u,b.a0+.2,b.hw),q:Q(u,b.a1-.2,b.hw),n:[-u.cx,-u.cz],top:3.4}),f.push({p:Q(u,b.a1-.2,-b.hw),q:Q(u,b.a0+.2,-b.hw),n:[u.cx,u.cz],top:3.4});const t0=[],O=[],K=new Bt,c0=new Bt,y0=(N,X,s0,u0)=>{const[z0,v0]=Q(u,N,X),P0=new o0(-Math.sign(X)*u.cx,0,-Math.sign(X)*u.cz),D0=new qs().setFromUnitVectors(new o0(0,1,0),P0),G0=Wo([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);t0.push(G0.applyQuaternion(D0).translate(z0,ut+s0,v0)),t0.push(new G1(u0,14,10).translate(z0+.045*P0.x,ut+s0,v0+.045*P0.z))};for(const{side:N,along:X,width:s0,height:u0,bays:z0}of qn){const v0=(Y0,rt,dt,V0,at,St,_t)=>Lt(Y0,u,rt,dt,N*Dt-Math.max(N*V0,N*at),N*Dt-Math.min(N*V0,N*at),ut+St,ut+_t),P0=X-s0/2,D0=X+s0/2,G0=6.55,q0=sn/2,N0=z0[0]-q0,ft=z0[1]+q0;for(const[Y0,rt]of[[0,N0],[z0[0]+q0,P0-.1],[D0+.1,z0[1]-q0],[ft,G0-.44],[G0+.44,x]])v0(s.painted,Y0,rt,-l1-.06,0,-ut,2.65);v0(K,N0,ft,-.025,.016,-.04,Uo),v0(s.painted,P0-.1,D0+.1,-.3,0,u0+.08,2.65),s.painted.horizontal(ge(u,P0-.1,D0+.1,N*Dt,N*(Dt+.27)),ut+u0+.08,!1),v0(s.terra,P0-.1,D0+.1,-.26,-.025,0,Uo);for(const Y0 of z0){const rt=Y0-q0,dt=Y0+q0,V0=l1,at=Uo;v0(s.terra,rt,dt,-V0-.04,-.025,0,at);const St=new Ps;St.moveTo(-q0,2.1),St.quadraticCurveTo(0,2.32,q0,2.1),St.lineTo(q0,2.65),St.lineTo(-q0,2.65),St.closePath();const _t=new Us(St,{depth:V0+.05,bevelEnabled:!1,curveSegments:18}),[Wt,Et]=Q(u,Y0,N*Dt+Math.min(N,0)*(V0+.05));_t.applyMatrix4(new Ne().makeBasis(new o0(u.ax,0,u.az),new o0(0,1,0),new o0(u.cx,0,u.cz)).setPosition(Wt,ut,Et));const F0=new $t(_t,e.painted);F0.castShadow=F0.receiveShadow=!0,t.add(F0);const Q0=N>0&&Y0===z0[1],ht=Q0?s.timberDark:s.timber,nt=(st,Y,f0,k0,K0,J0,wt)=>v0(st,Y0+Y,Y0+f0,k0-V0,K0-V0,at+J0,at+wt);nt(s.timberDark,-q0,q0,-.07,-.015,0,2.14),nt(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const st of[-1,1])nt(s.timberDark,st*.438-.023,st*.438+.023,-.016,.036,0,2.045),nt(ht,st*.373-.036,st*.373+.036,.007,.026,.02,1.98);for(const st of[.02,.82,1.9])nt(ht,-.34,.34,.007,.026,st,st+.08);for(let st=0;st<6;st++){const Y=-.33+st*.11,f0=ht.seed;for(const[k0,K0]of[[.1,.82],[.9,1.9]])Q0&&(ht.seed=-(K0-k0)),nt(ht,Y,Y+.106,.008,.017,k0,K0);ht.seed=f0}nt(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const st of[-.11,0,.11]){const[Y,f0]=Q(u,Y0+st,N*(Dt+V0-.034));O.push(new yo(.011,.011,.36,10).translate(Y,ut+at+1.36,f0));for(const wt of[1.19,1.53]){const[kt,Ot]=Q(u,Y0+st,N*(Dt+V0-.023));Oe.push(new G1(.017,10,6).translate(kt,ut+at+wt,Ot))}const[k0,K0]=Q(u,Y0,N*(Dt+V0-.051)),J0=new qs().setFromUnitVectors(new o0(0,1,0),new o0(u.ax,0,u.az));O.push(new yo(.01,.01,.36,10).applyQuaternion(J0).translate(k0,ut+at+1.36+st,K0))}if(y0(Y0-.32,N*(Dt+V0-.025),at+.86,.03),Q0)v0(s.terra,Y0-.307,Y0+.307,-.82,-.203,at,at+.004);else{v0(s.painted,Y0-.37,Y0+.37,-.82,-.14,at,at+.004);const st=(Y,f0)=>{const k0=N*(Dt+f0);c0.horizontal(ge(u,Y-.035,Y+.035,k0-.035,k0+.035),ut+at+.006,!0,(K0,J0)=>{const[wt,kt]=vt(u,K0,J0);return[.5-N*(wt-Y)/.07,.5+N*(kt-k0)/.07]})};for(let Y=0;Y<10;Y++)st(Y0+(Y-4.5)*.073,.18);for(const Y of[-1,1])for(let f0=1;f0<=8;f0++)st(Y0+Y*.3285,.18+f0*.073)}v0(s.coir,Y0-.29,Y0+.29,-.81,-.22,at+.004,at+.019),v0(s.painted,rt,rt+.022,-.46,-.38,1.16,1.25)}v0(s.timberDark,P0-.1,D0+.1,-.25,-.19,Uo,u0+.08);for(const Y0 of[P0-.1,D0])v0(s.timberDark,Y0,Y0+.1,-.19,-.135,Uo,u0),v0(s.timber,Y0+.016,Y0+.084,-.135,-.128,Uo,u0);v0(s.timberDark,P0-.1,D0+.1,-.19,-.135,u0,u0+.08),v0(s.timber,P0-.084,D0+.084,-.135,-.128,u0,u0+.064);for(const Y0 of[P0,X]){const rt=Y0+s0/2;v0(s.timberDark,Y0+.004,rt-.004,-.19,-.16,Uo+.004,u0);for(const[dt,V0]of[[.12,.79],[.9,u0-.1]]){const at=(_t,Wt)=>{const Et=Y0+.06+_t,F0=rt-.06-_t,Q0=dt+_t,ht=V0-_t,nt=(Y,f0)=>{const[k0,K0]=Q(u,Y,N*(Dt+Wt));return[k0,ut+f0,K0]},st=[nt(Et,Q0),nt(F0,Q0),nt(F0,ht),nt(Et,ht)];return N===1?st.reverse():st};let St=at(0,.16);for(const[_t,Wt]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const Et=at(_t,Wt);for(let F0=0;F0<4;++F0){const Q0=(F0+1)%4;(_t===.028||_t===.037?s.timber:s.timberDark).quad(St[F0],St[Q0],Et[Q0],Et[F0])}St=Et}s.timber.quad(St[0],St[1],St[2],St[3],Y0,dt)}}for(const Y0 of[-.042,.042])for(const rt of[.24,.85,1.81]){const[dt,V0]=Q(u,X+Y0,N*(Dt+.154));t0.push(Wo([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],dt,ut+rt-.03,V0,10))}y0(X+N*(s0/2-.042),N*(Dt+.16),.85,.021),v0(s.painted,G0-.44,G0+.44,-.3,0,0,.97),v0(s.painted,G0-.44,G0+.44,-.3,0,2.08,2.65),s.painted.horizontal(ge(u,G0-.44,G0+.44,N*Dt,N*(Dt+.17)),ut+2.08,!1),v0(s.terra,G0-.46,G0+.46,-.25,.065,.96,1),s.terra.horizontal(ge(u,G0-.46,G0+.46,N*Dt,N*(Dt-.065)),ut+.96,!1),v0(s.timberDark,G0-.44,G0+.44,-.25,-.17,1,2.08),Mo(s,v0,G0-.44,G0,1,2.08,-.16,s.timberDark),Mo(s,v0,G0,G0+.44,1,2.08,-.16,s.timberDark),v0(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const Y0 of[5.575,5.876])v0(s.painted,Y0,Y0+.029,0,.019,.17,.45);for(const Y0 of[.17,.422])v0(s.painted,5.604,5.876,0,.019,Y0,Y0+.028);for(let Y0=0;Y0<10;Y0++){const rt=.198+.0224*Y0;v0(s.painted,5.604,5.876,.004,.014,rt,rt+.019)}}const d0=new $t(tn(O),e.ironGreen);d0.name="elena-door-grilles",d0.castShadow=d0.receiveShadow=!0,t.add(d0);const Z0=new $t(tn(t0),e.brass);Z0.name="elena-brass-knobs",t.add(Z0);const $0=Ye.signs[0],[It,zt]=Q(u,Math.min($0.along,v-$0.width/2-.05),Dt);p.push({x:It,z:zt,y:ut+$0.up,nx:-u.cx,nz:-u.cz,text:$0.text.join(" "),w:$0.width});const L0=Ye.hatch;Lt(s.painted,u,L0.along-L0.width/2,L0.along+L0.width/2,Dt-.025,Dt,L0.up-L0.height/2,L0.up+L0.height/2);const h0=new Bt;_a(s,u,Ye.lantern.along,ps,h0);const[j0,H0]=Q(u,Ye.lantern.along,0),bt=new $t(Wo([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],j0,ps-.386,H0,16),e.ceramicWhite);bt.name="elena-unlit-globe",t.add(bt);{const N=Q(u,-.3,Dt+.3),X=Q(u,-.3,-Dt-.3),s0=X[0]-N[0],u0=X[1]-N[1],z0=Math.hypot(s0,u0),v0=[s0/z0,u0/z0];jn(s,{p:N,d:v0,n:[v0[1],-v0[0]],len:z0,H:w})}{const N=Xe.gateway,X=N.opening[1],s0=N.thickness/2,u0=new Ps;u0.moveTo(-X-.16,0),u0.lineTo(-X,0),u0.lineTo(-X,N.archSpring),u0.absellipse(0,N.archSpring,X,N.archCrown-N.archSpring,Math.PI,0,!0,0),u0.lineTo(X,0),u0.lineTo(X+.16,0),u0.lineTo(X+.16,N.top-.13),u0.quadraticCurveTo(0,N.top+.13,-X-.16,N.top-.13);const z0=new Us(u0,{depth:N.thickness,bevelEnabled:!1,curveSegments:24});z0.rotateY(Math.atan2(We.ax,We.az));const[v0,P0]=Q(We,-s0,0);z0.translate(v0,0,P0),z.push(z0);const D0=new Ps,G0=N.top-.13;D0.moveTo(-.98,G0-.02),D0.quadraticCurveTo(0,G0+.27,.98,G0-.02),D0.lineTo(.98,G0+.065),D0.quadraticCurveTo(0,G0+.355,-.98,G0+.065);const q0=new Us(D0,{depth:.42,bevelEnabled:!1,curveSegments:24}),[N0,ft]=Q(We,-.21,0);q0.rotateY(Math.atan2(We.ax,We.az)).translate(N0,0,ft),z.push(q0);for(const[F0,Q0,ht]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const nt=ht/2;Lt(s.ironB,We,F0-nt,F0+nt,Q0-nt,Q0+nt,0,.004),Lt(s.rubber,We,F0-nt+.011,F0+nt-.011,Q0-nt+.011,Q0+nt-.011,.004,.007),Lt(s.ironB,We,F0-.016,F0+.016,Q0-.04,Q0+.04,.007,.009)}for(const F0 of N.points){const Q0=vt(We,F0[0],F0[1])[1],ht=Math.sign(Q0),nt=(kt,Ot,me,Me,ke,Ct,Jt)=>Lt(kt,We,Ot,me,Math.min(Me*ht,ke*ht),Math.max(Me*ht,ke*ht),Ct,Jt);nt(s.stucco,-s0,s0,X+.15,Math.abs(Q0),0,N.height),nt(s.painted,-s0-.025,s0+.025,X+.14,Math.abs(Q0),1.99,2.06);for(let kt=0;kt<=8;kt++){const Ot=-.9+.091*kt,me=kt===0||kt===8?.018:.009;nt(s.ironG,Ot-me,Ot+me,X-.044,X-.016,.045,1.99)}for(const kt of[.045,.26,1.01,1.78,1.96])nt(s.ironG,-.92,-.15,X-.05,X,kt,kt+.032);for(const kt of[.23,1.54])nt(s.ironB,-.22,-.1,X-.06,X+.04,kt,kt+.07);const st=ht>0?1.36:1.15;nt(s.painted,.13,8.75,st,st+.18,0,ht>0?2.78:1.88),nt(s.painted,.13,8.75,st-.025,st+.205,1.87,1.94);const Y=ht>0?2.55:1.02,f0=ht>0?1.62:1.07;nt(s.timberDark,Y,Y+f0,st-.03,st,.62,2.02);for(let kt=0;kt<28;kt++)nt(s.timber,Y,Y+f0,st-.045,st-.03,.63+kt*.049,.67+kt*.049);nt(s.painted,Y-.065,Y+f0+.065,st-.22,st,.51,.6),nt(s.terra,Y-.08,Y+f0+.08,st-.24,st,.6,.635);for(let kt=0;kt<=12;kt++){const Ot=Y+f0*kt/12;nt(s.ironG,Ot-.011,Ot+.011,st-.212,st-.19,.63,2.07)}for(const kt of[.7,1.46,2.04]){nt(s.ironG,Y,Y+f0,st-.22,st-.18,kt,kt+.028);for(const Ot of[Y,Y+f0])nt(s.ironG,Ot-.012,Ot+.012,st-.2,st,kt,kt+.028)}for(const kt of[1.3,2.2,4.7,5.6,6.5,7.4])nt(s.painted,kt-.4,kt+.4,.79,st,0,.31),nt(s.coir,kt-.36,kt+.36,.84,st-.05,.31,.32);const[k0,K0]=Q(We,.16,ht*1.01),[J0,wt]=Q(We,.16,ht*2.38);f.push({p:[k0,K0],q:[J0,wt],n:[-We.ax,-We.az],top:2.42,base:1.65})}const Y0=F1.walls.find(F0=>F0.id==="elena-north-corner-patio-wall");for(let F0=0;F0<2;F0++){const Q0=Y0.points[F0],ht=Y0.points[F0+1],nt=Math.hypot(ht[0]-Q0[0],ht[1]-Q0[1]),st=[(ht[0]-Q0[0])/nt,(ht[1]-Q0[1])/nt],Y=[st[1],-st[0]],f0={p:Q0,d:st,n:Y,H:Y0.height},k0=Zo(f0);k0(s.stucco,F0===1?.012:-.12,nt,-Y0.thickness,0,0,Y0.height),k0(s.painted,-.14,nt+.14,-Y0.thickness-.03,.04,Y0.height,Y0.height+.065);const K0=(J0,wt=0)=>[Q0[0]+J0*st[0]+wt*Y[0],Q0[1]+J0*st[1]+wt*Y[1]];if(F0)b5(s,f0,t,e,c,R1.lamp.out+Y0.thickness/2);else{const{centre:J0,y:wt,tileW:kt,words:Ot,gap:me}=R1.sign,[Me,ke]=K0(J0-.04);p.push({x:Me,z:ke,y:wt,nx:Y[0],nz:Y[1],text:Ot.join(" "),w:Ot.join("").length*kt+2*me});const Ct=Y0.doors[0],Jt=Math.hypot(Ct.at[0]-Q0[0],Ct.at[1]-Q0[1]);for(let he=0;he<10;he++){const Ee=Jt+Ct.width*(he/10-.5);k0(s.timberDark,Ee,Ee+Ct.width/10-.003,0,.046,0,Ct.height)}k0(s.ironB,Jt-.07,Jt-.035,.04,.1,1.07,1.14)}for(const J0 of R1.climbers.filter(wt=>wt.segment===F0))f.push({p:K0(J0.from),q:K0(J0.to),n:Y,top:J0.base+J0.height-.17,base:J0.base,stemAt:F0===0?.36:void 0})}const rt=Ie.doorWidth/2;Lt(s.painted,l,-2.5/2,Ie.wallWidth/2,-.09,.09,0,Ie.wallHeight+Ie.rise);const dt=s.painted.seed,V0=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const F0 of Ie.steps){Lt(s.painted,l,-F0.width/2,F0.width/2,F0.front,F0.back,0,F0.top-.02),Lt(s.painted,l,-F0.width/2+.001,F0.width/2-.001,F0.front+.002,F0.back-.001,F0.top-.02,F0.top-.003);for(let Q0=0;Q0<6;Q0++){const ht=F0.width*(Q0/6-.5);Lt(s.terra,l,ht,ht+F0.width/6-.004,F0.front,F0.back-.004,F0.top-.02,F0.top)}}s.painted.seed=dt,s.terra.seed=V0;{const{height:F0,ring:Q0}=Ie.bed,[ht,nt]=Ie.steps,[st,Y]=vt(l,Q0[0][0],Q0[0][1]),[f0,k0]=vt(l,...Q(Ft,0,.92)),K0=nt.width/2,J0=ht.width/2+.14,wt=-.18/2,kt=(Ct,Jt)=>Q(l,Ct,Jt),Ot=[kt(K0,wt),kt(K0,nt.back),kt(K0,ht.back),kt(J0-.003,ht.back),kt(J0-.003,k0-.003),kt(f0,k0-.003),kt(f0,wt)],me=(Ct,Jt,he)=>s.painted.quad([Jt[0],he,Jt[1]],[Ct[0],he,Ct[1]],[Ct[0],F0,Ct[1]],[Jt[0],F0,Jt[1]]);me(Ot[1],Ot[2],nt.top-.02);for(let Ct=2;Ct<Ot.length-1;Ct++)me(Ot[Ct],Ot[Ct+1],Ct===2?ht.top-.02:-.012);const Me=F0-.06,ke=[kt(J0+.035,Y+.105),kt(J0+.035,ht.back+.035),kt(st+.014,ht.back+.035),kt(st+.014,wt-.11),kt(f0-.06,wt-.11),kt(f0-.06,Y+.105)];s.painted.horizontal(Ot,F0,!0,void 0,[ke]);for(let Ct=0;Ct<ke.length;Ct++)me(ke[Ct],ke[(Ct+1)%ke.length],Me);s.coir.horizontal(ke,Me)}{const{ring:F0,height:Q0}=Ie.eastPlanter,[,,[ht],[,nt],[st]]=F0.map(([Ct,Jt])=>vt(l,Ct,Jt)),[Y,f0,k0]=Ie.steps,K0=-f0.width/2,J0=-.18/2,wt=(Ct,Jt)=>Q(l,Ct,Jt),kt=st+.12,Ot=[wt(K0,J0),wt(K0,k0.front),wt(K0,f0.back-.004),wt(K0,Y.back),wt(-Y.width/2,Y.back),wt(ht,Y.back),wt(ht,nt+.03),wt(ht-.009,nt+.009),wt(ht-.03,nt),wt(kt,nt),wt(kt,-1.119),wt(st-.018,-1.119),wt(st-.018,J0),wt(-2.5/2,J0)],me=(Ct,Jt,he)=>{for(let Ee=0;Ee<he;Ee++){const[qe,Ve]=Ct[Ee],[xe,R]=Ct[(Ee+1)%Ct.length],L=Jt[Ee]??-.012;L>=Q0||s.painted.quad([qe,L,Ve],[xe,L,R],[xe,Q0,R],[qe,Q0,Ve])}};me(Ot,[k0.top,f0.top-.02,f0.top,Y.top-.02],Ot.length-1);const Me=[wt(st+.1,nt+.12),wt(ht,nt+.12),wt(ht,J0-.09),wt(st+.1,J0-.09)];s.painted.horizontal(Ot,Q0,!0,void 0,[Me]);const ke=Q0-.065;me(Me,Me.map(()=>ke),Me.length),s.coir.horizontal(Me,ke)}{const F0=Ie.rise,Q0=F0+Ie.doorHeight,ht=rt-.054,nt=ht-.077,st=s.timberDark,Y=st.seed,f0=(Ct,Jt,he)=>{const[Ee,qe]=Q(l,Ct,Jt);return[Ee,he,qe]},k0=[[F0+.009,F0+.124],[F0+.67,F0+.819],[Q0-.168,Q0-.079]];Lt(st,l,-rt,rt,-.098,-.086,F0,Q0);for(const[Ct,Jt]of[[k0[0][1],k0[1][0]],[k0[1][1],k0[2][0]]]){const he=Jt-Ct,Ee=ut+Uo+.1;st.seed=-he;for(let qe=0;qe<4;qe++){const Ve=nt*(qe*.5-1),xe=Ve+nt*.5,R=(H,$)=>[qe%2?.106-H:H,Ee+(qe<2?$:he-$)],L=(H,$,V,e0,Z,J)=>st.quadUV(f0(H,$,Ct),f0(H,$,Jt),f0(e0,Z,Jt),f0(e0,Z,Ct),R(V,0),R(V,he),R(J,he),R(J,0));L(Ve,-.098,0,Ve+.005,-.108,.003),L(Ve+.005,-.108,.003,xe-.005,-.108,.103),L(xe-.005,-.108,.103,xe,-.098,.106)}}st.seed=Y;for(const Ct of[-1,1]){const Jt=(he,Ee,qe,Ve)=>Lt(st,l,Ct>0?he:-Ee,Ct>0?Ee:-he,qe,-.097,F0,Ve);Jt(nt,ht,-.13,Q0-.079),Jt(ht+.009,rt,-.125,Q0-.046),Jt(ht+.017,ht+.032,-.142,Q0-.061)}Lt(st,l,-rt,rt,-.125,-.097,Q0-.046,Q0),Lt(st,l,-ht-.032,ht+.032,-.142,-.097,Q0-.061,Q0-.046),st.horizontal(ge(l,-ht-.032,ht+.032,-.142,-.098),Q0-.061,!1);for(const[Ct,Jt]of k0){const he=(Ee,qe,Ve,xe)=>st.quadUV(f0(-nt,qe,Ee),f0(-nt,xe,Ve),f0(nt,xe,Ve),f0(nt,qe,Ee),[Ee,0],[Ve,0],[Ve,2*nt],[Ee,2*nt]);he(Ct,-.098,Ct,-.124),he(Ct,-.124,Ct+.007,-.13),he(Ct+.007,-.13,Jt-.007,-.13),he(Jt-.007,-.13,Jt,-.124),he(Jt,-.124,Jt,-.098)}const K0=-ht+.041,J0=F0+.81;Lt(s.ironB,l,K0-.017,K0+.017,-.141,-.128,J0-.126,J0+.058),Lt(s.ironB,l,K0-.009,K0+.009,-.18,-.139,J0-.009,J0+.009),Lt(s.ironB,l,K0-.012,K0+.079,-.184,-.17,J0-.009,J0+.009);const[wt,kt]=Q(l,K0+.049,-.129),Ot=new o0(-l.cx,0,-l.cz),me=new qs().setFromUnitVectors(new o0(0,1,0),Ot),Me=Wo([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Oe.push(Me.applyQuaternion(me).translate(wt,J0-.091,kt));for(const Ct of[-rt-Ie.frame.width,rt])Lt(s.painted,l,Ct,Ct+Ie.frame.width,-.15,.1,0,2.36);Lt(s.painted,l,-rt,rt,-.15,.1,Q0,2.36),s.painted.horizontal(ge(l,-rt,rt,-.15,-.125),Q0,!1);const ke=(Ct,Jt,he,Ee,qe)=>{const Ve=R=>{const L=Ct*(R/8-1),H=.0275*(1+Math.cos(Math.PI*L/Ct)),$=(V,e0)=>{const[Z,J]=Q(l,L,V);return[Z,e0+H,J]};return[$(Jt-.06,Ee),$(-Jt,Ee),$(-Jt,he),$(Jt-.06,he)]};let xe=Ve(0);s.painted.quad(xe[0],xe[1],xe[2],xe[3]);for(let R=1;R<=16;R++){const L=Ve(R);for(let H=qe?0:1;H<4;H++){const $=(H+1)%4;s.painted.quad(xe[H],L[H],L[$],xe[$])}xe=L}s.painted.quad(xe[3],xe[2],xe[1],xe[0])};ke(Ie.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),ke(Ie.frame.copingHalfWidth,.205,2.34,2.395,!0)}const at=F1.walls.find(F0=>F0.id==="cervantes-north-garden-wall-west"),[St,_t]=at.points,Wt=Qt(_t,[St[0]-_t[0],St[1]-_t[1]]),Et=Math.hypot(St[0]-_t[0],St[1]-_t[1]);Lt(s.painted,Wt,0,Et,-.11,.11,0,at.height+Kt),Lt(s.painted,Wt,0,Et,-.14,.14,at.height+Kt,at.height+Kt+.065);for(const F0 of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])f.push({p:Q(Wt,F0,-.13),q:Q(Wt,F0+2.12,-.13),n:[-Wt.cx,-Wt.cz],top:2.75,base:1.25});for(const F0 of[-.535,-.175])Lt(s.ironB,Ft,-1.015,-.665,F0-.175,F0+.175,0,.004),Lt(o,Ft,-1.004,-.676,F0-.164,F0+.164,.004,.006);ro.forEach((F0,Q0)=>{const ht=Kt*(Q0+1)/ro.length,[nt,st,Y,f0]=ge(Ft,F0,ro[Q0+1]??eo,.02,.78),k0=(K0,J0,wt=0)=>s.painted.quad([K0[0],wt,K0[1]],[J0[0],wt,J0[1]],[J0[0],ht,J0[1]],[K0[0],ht,K0[1]],0,wt);k0(st,nt),k0(f0,Y),k0(nt,f0,Kt*Q0/ro.length),Q0===ro.length-1&&k0(Y,st),Lt(o,Ft,F0-.016,F0+.095,.01,.78,ht-.043,ht+.004)})}n5(s,e,t,p,f);const ct=Ce,Gt=6.05;Lt(s.stucco,ct,Co,co,-ue-.3,-ue,0,Gt),Lt(s.stucco,ct,Co,co,ue,ue+.3,0,Gt),Lt(s.painted,ct,Co,co,-ue,ue,Ro,Ro+.25),Lt(s.stucco,ct,Co,co,-ue-.3,ue+.3,Gt-.2,Gt),s.soffit.horizontal(ge(ct,Co,co,-ue,ue),Ro,!1),z.push(js(ct,Co-.3,ue+.3,0,Gt,ue-.1,Kt+1.48,.3)),z.push(js(ct,co-.3,ue+.3,0,Gt,1.1,Kt+1.73,.3));{const[N,X]=Q(ct,3.4,0);_a(s,ct,3.4,Ro),a.push({x:N,y:Ro-.39,z:X}),c.push({x:N,y:Ro-.39,z:X,hanging:!0});const s0=Q(ct,Co-.3,-ue-.3),u0=Q(ct,Co-.3,ue+.3),z0=u0[0]-s0[0],v0=u0[1]-s0[1],P0=Math.hypot(z0,v0),D0=[z0/P0,v0/P0];jn(s,{p:s0,d:D0,n:[-ct.ax,-ct.az],len:P0,H:Gt});const G0=Q(ct,1.68,ue-.01);p.push({x:G0[0],y:Kt+1.74,z:G0[1],nx:-ct.cx,nz:-ct.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const q0 of[-1,1]){const N0=(ft,Y0,rt,dt,V0,at,St)=>Lt(ft,ct,Y0,rt,q0*ue-Math.max(q0*dt,q0*V0),q0*ue-Math.min(q0*dt,q0*V0),Kt+at,Kt+St);N0(s.painted,Co,7.1,0,.045,0,.14),N0(s.timberDark,2.24,3.96,0,.084,0,2.3),N0(s.painted,2.18,4.02,0,.26,0,.095),N0(s.terra,2.23,3.97,.08,.24,.095,.11);for(const ft of[2.33,3.11]){N0(s.timber,ft,ft+.76,.084,.11,.11,2.22);for(const[Y0,rt]of[[.2,.86],[.97,2.13]])N0(s.timberDark,ft+.08,ft+.68,.11,.132,Y0,rt),N0(s.timber,ft+.11,ft+.65,.132,.145,Y0+.035,rt-.035)}for(const ft of[3.02,3.16])N0(s.ironB,ft,ft+.034,.11,.19,.92,.98);N0(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let ft=0;ft<18;ft++)N0(s.timber,5.16,5.88,.035,.056,1.04+.055*ft,1.08+.055*ft);N0(s.terra,5.08,5.96,0,.13,.96,1)}}{const N=Do.find(ft=>ft.id==="miguel-inner"),X=N.pts[N.pts.length-2],s0=N.pts[N.pts.length-1],u0=Qt(X,[s0[0]-X[0],s0[1]-X[1]]),z0=Math.hypot(s0[0]-X[0],s0[1]-X[1]);z.push(js(u0,z0-.6,2.6,0,3.6,.85,Kt+2,.35));for(const ft of[-1,1]){const Y0=(V0,at,St,_t,Wt,Et,F0)=>Lt(V0,ze,at,St,ft>0?_t:-Wt,ft>0?Wt:-_t,Kt+Et,Kt+F0);Y0(s.painted,-.36,vo-.94,1.27,1.55,0,3.4),Y0(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const V0 of[1.14,1.85]){for(const[at,St]of[[.12,.84],[.95,2.15]])Y0(s.timber,V0,V0+.65,1.18,1.2,at,St);Y0(s.ironB,V0+.53,V0+.58,1.13,1.19,.89,.95)}Y0(s.painted,1.03,2.63,1.03,1.265,0,.08);const rt=Q(ze,vo-1,ft*.54),dt=Q(ze,vo-1,ft*1.7);f.push({p:rt,q:dt,n:[-ze.ax,-ze.az],top:3.28,base:2.48})}s.soffit.horizontal(ge(ze,-.35,vo,-1.27,1.27),Ro,!1),Lt(s.painted,ze,-.35,vo,-1.4,1.4,Ro,Ro+.24);for(const ft of[2.55,7.35])_a(s,ze,ft,Ro);for(const ft of[-1,1]){const Y0=1.27*ft,rt=Math.min(Y0,Y0-ft*.05),dt=Math.max(Y0,Y0-ft*.05);Lt(s.timberDark,ze,6.35,7.26,rt,dt,Kt,Kt+2.14);for(let V0=0;V0<3;V0++)Lt(s.timber,ze,6.43,7.18,rt-.02,dt+.02,Kt+.16+V0*.63,Kt+.71+V0*.63)}z.push(js(ze,vo-1.18,1.55,0,4,1.05,Kt+1.68,.24));const v0=Q(u0,z0-.6,2.6),P0=Q(u0,z0-.6,-2.6),D0=P0[0]-v0[0],G0=P0[1]-v0[1],q0=Math.hypot(D0,G0),N0=[D0/q0,G0/q0];jn(s,{p:v0,d:N0,n:[N0[1],-N0[0]],len:q0,H:3.6})}const Nt=(N,X)=>{const[s0,u0]=vt(Ft,N,X);return s0>-.95&&s0<4.3&&u0<0},et=(N,X)=>Qc(r,N,X),T0=(N,X)=>uo(no[1],N,X,.35)||uo(no[2],N,X,.35)||uo(no[3],N,X,.35)||uo(no[0],N,X,.1);for(const N of Do){let X=0;for(let s0=0;s0+1<N.pts.length;s0++){const u0=N.pts[s0],z0=N.pts[s0+1],v0=Math.hypot(z0[0]-u0[0],z0[1]-u0[1]),P0=[(z0[0]-u0[0])/v0,(z0[1]-u0[1])/v0];for(const D0 of[-1,1]){const G0=[-P0[1]*D0,P0[0]*D0],q0=.3;let N0=null,ft=null;const Y0=dt=>{if(N0===null)return;const V0=N0,at=dt,St=u0[0]+P0[0]*((V0+at)/2)+G0[0]*(N.hw+.06),_t=u0[1]+P0[1]*((V0+at)/2)+G0[1]*(N.hw+.06),Wt=_r(St,_t);if(N.id==="cervantes"&&D0>0&&(s0===2||s0===1&&V0>v0-1.3)){N0=null;return}if(N.id==="cervantes"&&s0===1&&D0<0&&Math.abs(at-12.6)<.01&&V0<11.28){const Et=(J0,wt,kt)=>[u0[0]+P0[0]*J0+G0[0]*wt,kt,u0[1]+P0[1]*J0+G0[1]*wt],F0=[[V0,.75,.87,Wt+.2],[11.28,.75,.87,Wt+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([J0,wt,kt,Ot])=>[Et(J0,wt,0),Et(J0,kt,0),Et(J0,wt,Ot),Et(J0,kt,Ot)]),[Q0,ht,nt,st]=F0[0];s.painted.quad(ht,Q0,nt,st);for(let J0=1;J0<F0.length;J0++){const[wt,kt,Ot,me]=F0[J0-1],[Me,ke,Ct,Jt]=F0[J0];s.painted.quad(wt,Me,Ct,Ot),s.painted.quad(ke,kt,me,Jt),s.painted.quad(me,Ot,Ct,Jt)}const[Y,f0,k0,K0]=F0[F0.length-1];s.painted.quad(Y,f0,K0,k0),N0=null;return}if(N.id==="cervantes"&&s0===2){const Et=(Q0,ht,nt)=>[u0[0]+P0[0]*Q0+G0[0]*ht,nt,u0[1]+P0[1]*Q0+G0[1]*ht],F0=[V0,...V0<eo&&at>eo?[eo]:[],at];for(let Q0=1;Q0<F0.length;Q0++){const ht=F0[Q0-1],nt=F0[Q0],st=.18+Kt*Math.min(1,ht/eo),Y=.18+Kt*Math.min(1,nt/eo),f0=D0>0?.75:.87,k0=1.62-f0;s.painted.quad(Et(ht,f0,st),Et(ht,k0,st),Et(nt,k0,Y),Et(nt,f0,Y)),s.painted.quad(Et(ht,f0,0),Et(ht,f0,st),Et(nt,f0,Y),Et(nt,f0,0)),s.painted.quad(Et(nt,k0,0),Et(nt,k0,Y),Et(ht,k0,st),Et(ht,k0,0))}N0=null;return}s.painted.obox(St,_t,P0[0],P0[1],at-V0,.12,0,Wt+.2),N0=null},rt=dt=>{if(ft===null)return;const V0=ft,at=dt;if(at-V0>.5){const St=N.front+.13,_t=u0[0]+P0[0]*((V0+at)/2)+G0[0]*St,Wt=u0[1]+P0[1]*((V0+at)/2)+G0[1]*St,Et=s0===2&&D0<0&&Math.abs(V0-4.2)<.01&&at===v0,F0=N.id==="cervantes"&&(Et||Wa(_t,Wt))?No([s.stucco.idx,s.painted.idx]):void 0,Q0=1.85;s.stucco.obox(_t,Wt,P0[0],P0[1],at-V0,.26,-.02,Q0),s.painted.obox(_t,Wt,P0[0],P0[1],at-V0+.02,.32,Q0,Q0+.06),s.painted.obox(_t,Wt,P0[0],P0[1],at-V0,.2,Q0+.06,Q0+.12),F0==null||F0();const ht=[u0[0]+P0[0]*V0+G0[0]*N.front,u0[1]+P0[1]*V0+G0[1]*N.front],nt=[u0[0]+P0[0]*at+G0[0]*N.front,u0[1]+P0[1]*at+G0[1]*N.front];f.push({p:ht,q:nt,n:[-G0[0],-G0[1]],top:Q0+.1})}ft=null};for(let dt=0;dt<v0;dt+=q0){const V0=dt+q0/2,at=u0[0]+P0[0]*V0+G0[0]*(N.hw+.06),St=u0[1]+P0[1]*V0+G0[1]*(N.hw+.06);let _t=!et(at,St)&&!T0(at,St);for(const Ot of Do)Ot!==N&&Gs(Ot,at,St).d<Ot.hw+.1&&(_t=!1);for(const Ot of no)uo(Ot,at,St,.05)&&(_t=!1);at>Yt.x0&&at<Yt.x1&&St>Yt.z0&&St<Yt.z1&&(_t=!1);const Wt=N.id==="pool-link"||N.id==="elena-north"&&V0<Ir+8.8,Et=N.id==="cervantes"&&D0>0&&Math.abs(vt(l,at,St)[0])<.72,F0=N===Dr||N===dc&&(s0>0||V0>29.6||V0<(D0>0?18.6:10)),Q0=N.id==="cervantes"&&D0<0&&Nt(at,St);(Et||Wt||F0||Q0)&&(_t=!1);const ht=N.id==="cervantes"&&Wa(at,St);_t&&!ht&&N0===null&&(N0=dt),(!_t||ht)&&Y0(dt);const nt=u0[0]+P0[0]*V0+G0[0]*(N.front+.15),st=u0[1]+P0[1]*V0+G0[1]*(N.front+.15);let Y=!et(nt,st)&&!T0(nt,st)&&!Za(nt,st,.3);for(const Ot of Do)Ot!==N&&Gs(Ot,nt,st).d<Ot.front+.05&&(Y=!1);Math.hypot(nt+145.08,st-52.69)<3.3&&(Y=!1),(F0||Q0||Wt||N.id==="elena-north"&&D0>0&&V0>33||N.id==="cervantes"&&D0>0&&X+V0>12.5)&&(Y=!1),Y&&ft===null&&(ft=dt),Y||rt(dt);const f0=(N.hw+.15+N.front)/2,k0=u0[0]+P0[0]*V0+G0[0]*f0,K0=u0[1]+P0[1]*V0+G0[1]*f0,[J0,wt]=vt(Ft,k0,K0);!(J0>-.8&&J0<4.2&&wt<-.7&&wt>-3)&&_t&&!et(k0,K0)&&!Za(k0,K0,.1)&&Math.round(V0/q0)%2===0&&d.push({x:k0,z:K0,nx:G0[0],nz:G0[1],width:N.front-N.hw-.2,lane:N.id,s:X+V0})}Y0(v0),rt(v0)}X+=v0}}s.painted.obox((Yt.x0+Yt.x1)/2,Yt.z1+.1,1,0,Yt.x1-Yt.x0,.2,0,.5),a5(s),h3(s),u3(t,e);const b0=(N,X,s0=!0,u0="")=>{if(!N.vertexCount)return;const z0=new $t(N.build(),X);z0.castShadow=s0,z0.receiveShadow=!0,z0.name=u0,t.add(z0)};b0(K,Tt({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),b0(h0,Tt({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:qo},surface:`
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
}`}),!1,"elena-pendant-glass"),b0(n,Fr(),!0,"eva-whitewash"),b0(s.stucco,e.stucco,!0,"stucco"),b0(s.painted,e.painted,!0,"painted"),b0(s.glass,e.glass,!1,"glass"),b0(s.timber,e.timber,!0,"timber"),b0(s.timberDark,e.timberDark,!0,"timberDark"),b0(s.ironG,e.ironGreen,!0,"ironG"),b0(s.ironB,e.ironBlack,!0,"ironB"),b0(s.terra,e.terracotta,!0,"terra"),b0(s.eaveClay,e.pot,!0,"eave-course"),b0(s.roof,e.roof,!0,"roof"),b0(s.soffit,e.painted,!1,"soffit"),b0(s.lantern,e.lanternPane,!1,"lantern"),b0(s.pane,e.lanternPane,!1,"lantern-panes");{const N=new G1(.032,12,8);for(const X of a){const s0=new $t(N,e.bulb);s0.position.set(X.x,X.y,X.z),s0.scale.set(1,1.35,1),t.add(s0)}}if(Oe.length){const N=new $t(tn(Oe),e.ironBlack);N.castShadow=!0,N.receiveShadow=!0,N.name="lantern-iron",t.add(N)}if(un.length){const N=new $t(tn(un),e.terracotta);N.castShadow=!0,N.receiveShadow=!0,N.name="tile-mouths",t.add(N)}b0(o,e.junctionStone,!0,"elena-inserts"),b0(c0,d5(),!1,"elena-lion-border"),b0(s.ceramic,e.ceramicBlue,!1,"ceramic"),b0(s.awning,e.awning,!0,"awnings"),b0(s.shutterG,e.timberGreen,!0,"shutters-green"),b0(s.coir,e.coir,!1,"doormats"),b0(s.hose,e.hose,!0,"hose"),b0(s.rubber,e.rubber,!1,"rubber");for(const[N,X]of z.entries()){const s0=new $t(X,N<2?e.painted:e.stucco);s0.castShadow=!0,s0.receiveShadow=!0,t.add(s0)}{const[N,X]=Q(pt,po/2,0),[s0,u0]=Q(Ce,co/2,0),z0=P0=>Math.min(Math.hypot(P0[0]-N,P0[1]-X),Math.hypot(P0[0]-s0,P0[1]-u0)),v0=j1.slice().sort((P0,D0)=>z0(P0)-z0(D0)).slice(0,24);jt.uStains.value.forEach((P0,D0)=>v0[D0]?P0.set(v0[D0][0],v0[D0][1],v0[D0][2],v0[D0][3]):P0.set(0,0,0,0))}return{group:t,masses:r,lanterns:c,climbers:f,beds:d,signs:p,bulbs:a}}function S5(){return{stucco:jc(),stuccoWarm:jc(new yt(1,.97,.92),"stuccoWarm"),painted:ql(),glass:Ll(),timber:z1(new yt(.3,.15,.07),"timber"),timberDark:z1(new yt(.16,.085,.045),"timberDark"),timberBench:z1(new yt(.11,.07,.045),"timberBench"),ironGreen:Oa(new yt(.035,.085,.055),"ironGreen"),ironBlack:Oa(new yt(.018,.018,.02),"ironBlack"),terracotta:Gl(),rubber:Rl(),roof:Wl(),leaves:ka("leaves",.72),bracts:ka("bracts",.6),fronds:ka("fronds",.5),bark:X1(),palmBark:X1(new yt(.24,.19,.13),"palmbark"),pot:Fl(),ceramicBlue:Z1(null,new yt(.55,.62,.78),"ceramicBlue"),ceramicWhite:Z1(null,new yt(.8,.8,.76),"ceramicWhite"),coping:Bl(),steel:Ul(),poolTile:$l(),awning:jl(),lantern:Fc(7),lanternPane:Ol(),bulb:Fc(55),foliageCore:Vl(),brass:Nl(),lawnLime:Tt({key:"elena-rim",surface:`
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
}`}),junctionStone:Tt({key:"elena-aggregate",surface:Wr+`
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
}`}),lawn:Tt({key:"elena-turf",uniforms:{uPoolPlan:{value:Er()}},surface:`
${Tr}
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
}`}),cushion:an(new yt(.72,.68,.6),"cushion"),lounger:an(new yt(.75,.74,.72),"loungerframe"),lifeRing:an(new yt(.75,.12,.06),"lifering"),lifeRingWhite:an(new yt(.8,.8,.78),"liferingw"),soil:an(new yt(.12,.08,.05),"soil"),timberGreen:z1(new yt(.035,.11,.06),"timberGreen"),coir:Yl(),hose:an(new yt(.03,.22,.06),"hose"),soilMound:Xl()}}function k5(e,o,t){const{water:n,id:s}=o,a=new Bt,c=new Bt,f=new Bt;f.horizontal(n,zl);const d=n.map(([p,m],h)=>{const[r,i]=n[(h+n.length-1)%n.length],[u,w]=n[(h+1)%n.length],x=Math.hypot(w-i,u-r);return(g,v)=>[p+(w-i)*g/x,v,m-(u-r)*g/x]});let l=0;for(let p=0;p<n.length;p++){const m=(p+1)%n.length,h=d[p],r=d[m],i=l+Math.hypot(n[p][0]-n[m][0],n[p][1]-n[m][1]);c.quadUV(h(0,-.4),r(0,-.4),r(0,0),h(0,0),[l,-.4],[i,-.4],[i,0],[l,0]);const u=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let w=1;w<u.length;w++){const x=u[w-1],g=u[w];a.quadUV(h(...x),r(...x),r(...g),h(...g),[l,0],[i,0],[i,.03],[l,.03])}l=i}for(const[p,m,h]of[[c,t.poolTile,"mosaic"],[a,t.coping,"coping"],[f,Hl(o),"water"]]){const r=new $t(p.build(),m);r.name=s+"-"+h,r.receiveShadow=!0,r.castShadow=h==="coping",e.add(r)}}function P5(e,o){const t=new go;t.name="pool-gardens";const n=[];for(const h of o)k5(t,h,e);const s=[],a=(h,r=.022)=>{const i=new u1(h.map(u=>new o0(...u)));s.push(new c1(i,h.length*7,r,10,!1))},c=(h,r)=>{s.push(new yo(.055,.07,.028,16).translate(h,.014,r))};function f(h,r,i){const[u,w]=i,x=r[0]-h[0],g=r[1]-h[1],v=Math.hypot(x,g);for(const y of[-1,1]){const[M,P]=y<0?h:r,z=u+x*y/2,b=w+g*y/2;c(M,P),a([[M,0,P],[M,.59,P],[(M+z)/2,.79,(P+b)/2],[z,.56,b],[z,-.96,b]]),n.push({x:M,z:P,r:.09})}for(const y of[-.12,-.44,-.76])s.push(new Vo(v,.028,.1).rotateY(-Math.atan2(g,x)).translate(u,y,w))}for(const h of o)for(const r of h.ladders??[])f(...r);for(const{steps:h}of o){if(!h)continue;const{start:[r,i],forward:[u,w]}=h;for(const x of[-.35,.35]){const g=(y,M)=>[r+y*u-x*w,M,i+y*w+x*u],v=g(-.35,0);c(v[0],v[2]),a([v,g(-.35,.68),g(-.21,.86),g(.12,.8),g(.95,.39),g(1.11,.21),g(1.11,-.74)]),n.push({x:v[0],z:v[2],r:.08})}}for(const[h,r]of o.flatMap(i=>i.showers??[]))c(h,r),a([[h,0,r],[h,1.8,r],[h-.03,1.99,r],[h-.19,2.13,r],[h-.33,2.13,r],[h-.36,2.09,r]],.024),s.push(new yo(.031,.068,.046,20).translate(h-.36,2.07,r)),s.push(new yo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(h-.041,1.04,r)),n.push({x:h,z:r,r:.07});const d=[],l=[];for(const[h,r]of o.flatMap(i=>i.covers??[]))d.push(new yo(.14,.14,.008,48).translate(h,.004,r)),l.push(new yo(.012,.012,.003,12).translate(h+.08,.009,r));for(const[h,r]of o.flatMap(i=>i.drains??[])){const i=new Bt;i.box(h-.19,0,r-.19,h+.19,.006,r+.19),d.push(i.build()),l.push(new yo(.15,.15,.006,48).translate(h,.009,r));for(const u of[.054,.079,.104,.129])s.push(new Xs(u,.004,6,48).rotateX(Math.PI/2).translate(h,.013,r));for(let u=0;u<4;u++)s.push(new Vo(.27,.005,.008).rotateY(u*Math.PI/4).translate(h,.014,r));s.push(new yo(.042,.042,.01,24).translate(h,.015,r))}for(const[h,r]of[[d,e.coping],[l,e.ironBlack]]){if(!h.length)continue;const i=new $t(tn(h),r);i.receiveShadow=!0,t.add(i)}const p=[],m=[];for(const{centre:h,rings:r}of o)for(const[i,u]of r??[]){const w=Math.atan2(h[0]-i,h[1]-u);c(i,u),s.push(new yo(.025,.031,1.23,12).translate(i,.615,u));const x=g=>g.translate(0,0,.104).rotateY(w).translate(i,.92,u);s.push(new Vo(.042,.04,.21).rotateY(w).translate(i+.08*Math.sin(w),1.135,u+.08*Math.cos(w))),p.push(x(new Xs(.287,.064,14,56)));for(let g=0;g<4;g++)m.push(x(new Xs(.287,.066,14,6,.32).rotateZ(g*Math.PI/2-.16))),m.push(x(new Xs(.351,.006,6,16,Math.PI/2).rotateZ(g*Math.PI/2)));n.push({x:i,z:u,r:.13})}for(const[h,r]of[[s,e.steel],[p,e.lifeRing],[m,e.lifeRingWhite]]){if(!h.length)continue;const i=new $t(tn(h),r);i.castShadow=i.receiveShadow=!0,t.add(i)}return{group:t,obstacles:n}}function A5(e){const{group:o,obstacles:t}=P5(e,[ia,la]),n=new Bt,s=new Bt;n.box(-.55,0,-.45,.55,.51,.45),n.box(-.575,.51,-.475,.575,.57,.475);for(const a of[-1,1]){const c=a*.265;s.box(c-.235,.048,.45,c+.235,.477,.454);for(let f=0;f<10;f++)n.box(c-.228,.062+.04*f,.454,c+.228,.09+.04*f,.472);s.box(c-.02,.38,.471,c+.02,.42,.485)}for(const[a,c]of[[n,e.painted],[s,e.ironBlack]]){const f=new $t(a.build(),c);f.position.set(-171.28,0,19.6),f.rotation.y=40.1*Math.PI/180,f.castShadow=f.receiveShadow=!0,o.add(f)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function T5(e,o,t=!1){const s=Math.max(96,Math.round(512/o*.22)),a=document.createElement("canvas");a.width=512,a.height=s;const c=a.getContext("2d");c.fillStyle="#e9e6dc",c.fillRect(0,0,512,s);const f=Math.max(1,Math.round(o/.15));c.strokeStyle="rgba(120,120,110,0.55)",c.lineWidth=2;for(let l=1;l<f;l++)c.beginPath(),c.moveTo(l/f*512,0),c.lineTo(l/f*512,s),c.stroke();if(c.strokeStyle="#1d3f8f",c.lineWidth=s*.06,c.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),c.fillStyle="#1d3f8f",c.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",c.textAlign="center",c.textBaseline="middle",c.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){c.clearRect(0,0,512,s);let l=0;for(const p of e.split(" ")){const m=p.length*34;c.fillStyle="#14181e",c.fillRect(l,15,m,66),c.fillStyle="#faf9ed",c.font="bold 44px Georgia, serif",c.fillText(p,l+m/2,50,m-6),l+=m+12}}if(t||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const l=512/e.length;c.clearRect(0,0,512,s),c.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((p,m)=>{p!==" "&&(c.fillStyle="#181923",c.fillRect(m*l+1,0,l-2,s),c.fillStyle="#fffced",c.fillText(p,(m+.5)*l,s*.54,l-5))})}const d=new oa(a);return d.colorSpace=nc,d.anisotropy=4,d}function Fn(e,o=18){return new ur(e.map(([t,n])=>new De(t,n)),o)}function E5(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Bt,t=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),s=o.vertex([0,.009,0],[0,1,0],0,0);let a=[];for(const[d,l,p]of e){const m=p*Math.PI/180,h=Array.from({length:t},(r,i)=>{const u=2*Math.PI*i/t,w=Math.cos(u),x=Math.sin(u),g=w*d/1e3,v=x*d/1e3;return o.vertex([g,l/1e3,v],[w*Math.sin(m),Math.cos(m),x*Math.sin(m)],g,v)});for(let r=0;r<t;r++){const i=(r+1)%t;a.length?(o.tri(a[r],h[r],h[i]),o.tri(a[r],h[i],a[i])):o.tri(n,h[r],h[i])}a=h}for(let d=0;d<t;d++)o.tri(s,a[(d+1)%t],a[d]);const c=Tt({key:"elena-lawn-cover",surface:`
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
}`}),f=new $t(o.build(),c);return f.name="elena-lawn-cover",f.position.set(-154.68,.098,61.42),f.receiveShadow=!0,f}function I5(e,o){const t=new go;t.name="props";const n=[],s=[];for(const v of o.signs){const y=v.h??(v.text.length<=3?.18:.22),M=new dr(v.w,y),P=Z1(T5(v.text,v.w,v.darkTiles),new yt(.8,.8,.76),"sign-"+v.text.replace(/\s/g,"")),z=new $t(M,P);z.position.set(v.x+v.nx*.012,v.y,v.z+v.nz*.012),z.lookAt(v.x+v.nx,v.y,v.z+v.nz),t.add(z)}const a=Fn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),c=Fn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),f=Fn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),d=Fn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),l=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],p=Fn(l,32),m=p.getIndex().array,h=(l.length-1)*6,r=[],i=[];for(let v=0;v<m.length;v+=h){const y=v+h;r.push(...m.subarray(v,y-6)),i.push(...m.subarray(y-6,y))}p.setIndex(r.concat(i)),p.clearGroups(),p.addGroup(0,r.length,0),p.addGroup(r.length,i.length,1);const u=Tt({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${ut.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${pt.ox},${pt.oz}), vec2(${pt.cx},${pt.cz})));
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
    }`}),w=(v,y,M,P,z="none",b=!1,S=0)=>{const E=S?new $t(p,[u,e.soil]):new $t(b?f:P?a:c,b?e.ceramicBlue:e.pot);S&&!P&&E.scale.set(.66,.64,.66),E.position.set(v,y+(S?.012*(P?1:.7):.03),M);const D=new $t(d,S?u:e.pot);D.position.set(v,y,M),D.scale.setScalar(P?1:.7),D.receiveShadow=!0,t.add(D),E.rotation.y=v*3.1,E.castShadow=!0,E.receiveShadow=!0,t.add(E);const I=P?.5:b?.55:.31;n.push({x:v,y:y+I+(S&&P?.47-S*.055:P?.45:.26),z:M,r:S&&P?.46:P?.48:.28,n:P?520:180,flower:z,hall:!!S}),s.push({x:v,z:M,r:P?.38:.25})};for(const v of[-1,1]){const[y,M]=Q(pt,8.25,v);w(y,ut,M,!0,"none",!1,v)}const x=new Bt,g=new Bt;for(const[v,y]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[M,P]=Q(pt,v,y),z=(b,S,E,D,I,T,A)=>{const[C,G]=Q(pt,v+S,y+E);b.obox(C,G,pt.ax,pt.az,D,I,ut+T,ut+A)};z(x,0,0,.677,.395,0,.255),z(g,0,0,.636,.357,.255,.292);for(const b of[-1,1])z(x,b*.33,0,.04,.42,.255,.314),z(x,0,b*.19,.62,.04,.255,.314);s.push({x:M,z:P,r:.25}),n.push({x:M,y:ut+.57,z:P,r:.28,n:180,flower:"none",hall:!0});for(let b=0;b<3;b++){const[S,E]=Q(pt,v+.24*b,y);n.push({x:S,y:ut+.81+b*.23+(y>0?.12:0),z:E,r:.34+.03*b,n:235,hall:!0})}}for(const v of[new $t(x.build(),e.painted),new $t(g.build(),e.soil)])v.castShadow=v.receiveShadow=!0,v.name="elena-hedge-bed",t.add(v);for(const[v,y,M]of[[1.78,-ue+.35,!0],[1.68,ue-.35,!0],[5.6,-ue+.3,!1]]){const[P,z]=Q(Ce,v,y);w(P,Kt,z,M,"none",!M)}for(const v of[-1,1]){const[y,M]=Q(ze,vo-1.72,v*.86);w(y,Kt,M,!1,"red")}for(const[v,y]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])w(v,0,y,!1,"red");{const v=new Bt,[y,M]=Q(Ce,5.75,ue-.28),P=Ce.ax,z=Ce.az;for(let S=-2;S<=2;S++)v.obox(y+Ce.cx*S*.082,M+Ce.cz*S*.082,P,z,1.5,.074,.42,.46);for(const S of[.55,.67,.79])v.obox(y+Ce.cx*.17,M+Ce.cz*.17,P,z,1.5,.045,S,S+.105);for(const S of[-.65,.65])v.obox(y+P*S,M+z*S,P,z,.06,.4,0,.42),v.obox(y+P*S+Ce.cx*.17,M+z*S+Ce.cz*.17,P,z,.05,.05,.42,.9);const b=new $t(v.build().translate(0,Kt,0),e.timberBench);b.castShadow=!0,b.receiveShadow=!0,t.add(b),s.push({x:y+P*.5,z:M+z*.5,r:.35},{x:y-P*.5,z:M-z*.5,r:.35})}return t.add(E5()),{group:t,balls:n,obstacles:s}}const C5=`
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
}`,D5=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function q5(e){const o=new go;o.name="motes";const t=[];for(const s of e){const a=new Float32Array(s.n*3),c=new Float32Array(s.n*4);for(let i=0;i<s.n;i++)c[i*4]=Math.random(),c[i*4+1]=Math.random(),c[i*4+2]=Math.random(),c[i*4+3]=Math.random();const f=new jo;f.setAttribute("position",new wc(a,3)),f.setAttribute("aSeed",new wc(c,4));const d=s.a1-s.a0,l=s.c1-s.c0,p=new oc({vertexShader:C5,fragmentShader:D5,uniforms:{uTime:jt.uTime,uSunColor:jt.uSunColor,tShadow:{value:null},uShadowMat:{value:new Ne},uBoxMin:{value:new o0(0,s.y0,0)},uBoxSize:{value:new o0(d,s.y1-s.y0,l)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Wi,depthWrite:!1,transparent:!0}),m=new Li(f,p);m.frustumCulled=!1;const[h,r]=Q(s.f,s.a0,s.c0);m.matrixAutoUpdate=!1,m.matrix.makeBasis(new o0(s.f.ax,0,s.f.az),new o0(0,1,0),new o0(s.f.cx,0,s.f.cz)),m.matrix.setPosition(h,0,r),m.renderOrder=20,o.add(m),t.push(p)}return{group:o,bind:(s,a)=>{const c=s.shadow.map;for(const f of t)f.uniforms.tShadow.value=c?c.texture:null,f.uniforms.uShadowMat.value.copy(s.shadow.matrix),f.uniforms.uPx.value=a,f.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,f.visible=!!c}}}async function _5(e,o,t){const n=new go;n.name="world";const s=S5(),a=()=>new Promise(q=>setTimeout(q,0));o(.05,"Laying the terracotta");const c=_l(Ql(e3)),f=new $t(O3(Ur),c);f.receiveShadow=!0,f.name="ground",n.add(f);{const q=new jo,_=[[1,po,-Dt,.12],[Ye.level.rampLength,po,.12,Dt],[po,Se.a1,-Se.hw,Se.hw],[Be.a0,Be.a1+.3,-1.7,Be.hw]],j=[],F=[];for(const[t0,O,K,c0]of _){const y0=j.length/3;for(const[d0,Z0]of[[t0,K],[O,K],[O,c0],[t0,c0]]){const[$0,It]=Q(pt,d0,Z0);j.push($0,ut,It)}F.push(y0,y0+2,y0+1,y0,y0+3,y0+2)}if(q.setAttribute("position",new ye(j,3)),q.setAttribute("normal",new ye(j.map((t0,O)=>O%3===1?1:0),3)),q.setAttribute("uv",new ye(new Array(j.length/3*2).fill(0),2)),q.setIndex(F),q.computeVertexNormals(),q.getAttribute("normal").getY(0)<0){for(let t0=0;t0<F.length;t0+=3)[F[t0+1],F[t0+2]]=[F[t0+2],F[t0+1]];q.setIndex(F),q.computeVertexNormals()}const U=new $t(q,c);U.receiveShadow=!0,n.add(U)}await a();const d=new Bt,l=(q,_,j,F,B,U,t0=U)=>{const O=(K,c0,y0)=>{const[d0,Z0]=Q(q,K,c0);return[d0,y0,Z0]};d.quad(O(_,F,U),O(_,B,U),O(j,B,t0),O(j,F,t0))},p=-1.075;l(Ft,0,eo,p,.02,0,Kt);const[m,h]=Q(Ft,0,p),[r,i]=Q(Ft,eo,p),u=[-Ft.cx,0,-Ft.cz];d.tri(d.vertex([m,0,h],u,0,0),d.vertex([r,Kt,i],u,eo,Kt),d.vertex([r,0,i],u,eo,0)),ro.forEach((q,_)=>l(Ft,q,ro[_+1]??eo,.02,.78,Kt*(_+1)/ro.length)),n.add(t5(s,c)),n.add(Y3(s)),n.add($3(s,c)),n.add(K3(s,t.foliageDensity)),l(Ft,eo,mr,-1.12,1.12,Kt);const w=(q,_=!1)=>{const j=t0=>vt(Ft,...Q(Ce,t0,q))[1],F=_?co:(-1.12-j(0))/(j(1)-j(0)),[B,U]=Q(Ce,F,q);return[B,Kt+(_?.001:0),U]};d.quad(w(-ue),w(ue),w(ue,!0),w(-ue,!0)),l(Po,0,ne.end,-.64,ne.across[0],0,.5),ne.risers.forEach((q,_)=>l(Po,q+Ns,ne.risers[_+1]??ne.end,ne.across[0],ne.across[1],.5*(_+1)/ne.risers.length)),n.add(e5(s));const x=Do.find(q=>q.id==="miguel-inner");for(let q=1;q<x.pts.length;q++){const[_,j]=x.pts[q-1],[F,B]=x.pts[q],U=Qt([_,j],[F-_,B-j]);l(U,-.07,Math.hypot(F-_,B-j)+.07,-1.15,1.15,Kt+5e-4*q)}const g=(q,_)=>{const[j,F]=Q(ze,-.35,q);if(_)return[j,Kt+.002,F];const U=(-1.5-vt(Fe,j,F)[1])/(ze.ax*Fe.cx+ze.az*Fe.cz);return[j+ze.ax*U,Kt,F+ze.az*U]};d.quad(g(-1.27,!0),g(1.27,!0),g(1.27,!1),g(-1.27,!1)),Cr.draw(d);const v=new $t(d.build(),c);v.receiveShadow=!0,v.name="cervantes-upper-lane",n.add(v),o(.2,"Raising the walls");const y=z5(s);y.signs.push(...S2),n.add(y.group),n.add(Kl(s,t.foliageDensity,!1)),await a(),o(.45,"Filling the pools");const M=A5(s);n.add(M.group);const P=I5(s,y);n.add(P.group),await a();const z=[...M.obstacles,...P.obstacles],b=(q,_)=>{if(r3(q,_))return!1;const[j,F]=vt(pt,q,_);if(j>=Se.a1-.34&&j<=Be.a1&&Math.abs(F)<Be.hw)return!1;const B=j>po-.55?1.15:Dt;let U=j>=-1.38&&j<Se.a1-.34&&Math.abs(F)<B-.22;if(Va(j,F,.22)&&(U=!0),j>=0&&j<Se.a1&&Math.abs(F)<Dt&&!U)return!1;for(const L0 of Do){const h0=Gs(L0,q,_);h0.d<=L0.hw-.05&&h0.s>=L0.walk[0]&&h0.s<=L0.walk[1]&&(U=!0)}if(!U)for(const L0 of no)uo(L0,q,_,-.22)&&(U=!0);!U&&q>Yt.x0+.25&&q<Yt.x1&&_>Yt.z0+.25&&_<Yt.z1-.25&&(U=!0),!U&&q>-137.65&&q<-119.7&&_>85.8&&_<99.3&&(U=Na(q,_)||q>-137.58+Math.max(0,_-89.43)*.45&&q<-121&&_>86.3&&_<98);const[t0,O]=vt(m1,q,_);t0>=-.56&&t0<Bs-.22&&Math.abs(O)<.31&&(U=!0);const[K,c0]=vt(Po,q,_);if(K>=0&&K<ne.end&&(c0<-.6||c0>ne.across[1])&&Math.abs(c0)<1.4||K>2.4&&K<3.7&&Math.abs(c0)>.61&&Math.abs(c0)<1.4||(U=m2(q,_)||ul(q,_)||Ic(q,_)||(b2(q,_)??U),o2(q,_)||!U&&!t2(q,_))||_>89&&_<101&&q<-134&&q>-140&&(je(q,_,Xa)||Lo(q,_,Xa)<.22))return!1;const[y0,d0]=vt(ze,q,_);if(y0>vo-1.39&&y0<vo-.78&&Math.abs(d0)>.8&&Math.abs(d0)<1.8||y0>-.78&&y0<.1&&Math.abs(d0)>.63&&Math.abs(d0)<1.9)return!1;const[Z0,$0]=vt(We,q,_);if(Z0>-1&&Z0<.4&&Math.abs($0)>.51&&Math.abs($0)<3.9)return!1;const[It,zt]=vt(Ce,q,_);if(Math.abs(It-co+.15)<.36&&Math.abs(zt)>.9&&Math.abs(zt)<ue+.3||It>Co-.48&&It<Co+.15&&Math.abs(zt)>1.14&&Math.abs(zt)<1.94||bl(q,_,.38)||xl(q,_,.38))return!1;for(const L0 of z)if(Math.hypot(q-L0.x,_-L0.z)<L0.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const S=i5(s,y,t.foliageDensity,(q,_,j)=>Za(q,_,j),P.balls);n.add(S.group);const E=o3(S.group,s,t.foliageDensity);for(const q of S.obstacles)z.push(q);await a();const D=[];for(const q of y.lanterns.filter(_=>_.hanging)){const _=new ji(16761993,1.3,6.5,2);_.position.set(q.x,q.y-.9,q.z),_.castShadow=!1,n.add(_),D.push(_)}const I=[];{const[q,_]=Q(pt,po/2,0);I.push([q,_,pt.ax,pt.az,po/2,Dt,ps,2.4]);const[j,F]=Q(Ce,(co+Co)/2,0),[B,U]=Q(ze,vo/2,0);I.push([B,U,ze.ax,ze.az,vo/2,1.27,Ro,1.5]),I.push([j,F,Ce.ax,Ce.az,(co-Co)/2,ue,Ro,2.2])}En("covered passages",I.length,jt.uCoverA.value.length),I.forEach((q,_)=>{jt.uCoverA.value[_].set(q[0],q[1],q[2],q[3]),jt.uCoverB.value[_].set(q[4],q[5],q[6],q[7])});const T=I.map(q=>({cx:q[0],cz:q[1],ax:q[2],az:q[3],halfLen:q[4]+1.2,halfWidth:q[5]+.2,height:q[6]+.2,density:.2}));{const q=Se.a0,_=Be.a1,[j,F]=Q(pt,(q+_)/2,0);T.push({cx:j,cz:F,ax:pt.ax,az:pt.az,halfLen:(_-q)/2,halfWidth:Se.hw+.2,height:3.6,density:.18})}En("shaft air boxes",T.length,Ae.air);const A=(q,_)=>{for(const j of I){const F=q-j[0],B=_-j[1],U=F*j[2]+B*j[3],t0=-F*j[3]+B*j[2];if(Math.abs(U)<j[4]&&Math.abs(t0)<j[5]+.1)return Math.min(1,(j[4]-Math.abs(U))/2)}return 0},C=(q,_)=>{for(const B of Nr.mats){const U=q-B.x,t0=_-B.z,O=Math.cos(B.angle),K=Math.sin(B.angle);if(Math.abs(O*U+K*t0)<B.along&&Math.abs(-K*U+O*t0)<B.across)return"pebble"}const[j,F]=vt(pt,q,_);if(Va(j,F)&&Math.abs(F)>Dt)return"tile";if(j>0&&j<1.65&&F>.12&&F<Dt)return"rubber";for(const B of no)if(uo(B,q,_)&&B.kind===2)return"glaze";if(Ic(q,_)&&yr(q,_)[0]>=.15)return"tile";if(Na(q,_)||_>85&&q>-139)return"deck";for(const B of Do)if(Gs(B,q,_).d<B.hw&&B.kind===2)return"glaze";return"tile"},G=q5([{f:pt,a0:.2,a1:po,c0:-Dt+.05,c1:Dt-.05,y0:ut+.1,y1:ps-.1,n:1400},{f:pt,a0:po,a1:Be.a1,c0:-1.7,c1:Be.hw,y0:ut+.1,y1:3.3,n:1600}]);n.add(G.group),e.add(n),o(1,"Ready");const W=[...S.emitters,{x:Ha[0],z:Ha[1],kind:"pool"},{x:Ua[0],z:Ua[1],kind:"pool"}];return{group:n,sections:E,mats:s,arch:y,walkable:b,groundY:_r,surfaceAt:C,coverAt:A,airs:T,lights:D,emitters:W,motes:G}}const G5=2.1,or=3.8,R5=.75;class W5{constructor(o){O0(this,"x",0);O0(this,"z",0);O0(this,"yaw",0);O0(this,"pitch",0);O0(this,"eye",1.62);O0(this,"y",0);O0(this,"vx",0);O0(this,"vz",0);O0(this,"phase",0);O0(this,"crouchT",0);O0(this,"yawVel",0);O0(this,"dip",0);O0(this,"lastGround",0);O0(this,"onStep",null);O0(this,"speed",0);this.env=o}teleport(o,t,n,s,a){this.x=o,this.z=t,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,t,n){var P;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const s=t.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const a=t.crouch?R5:t.run?or:G5,c=Math.sin(this.yaw),f=-Math.cos(this.yaw),d=Math.cos(this.yaw),l=Math.sin(this.yaw);let p=c*t.move.y+d*t.move.x,m=f*t.move.y+l*t.move.x;const h=Math.hypot(p,m);h>1&&(p/=h,m/=h);const r=p*a,i=m*a,u=h>.01?7:9;this.vx+=(r-this.vx)*Math.min(1,o*u),this.vz+=(i-this.vz)*Math.min(1,o*u);const w=this.x,x=this.z,g=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let z=0;z<g;z++){const b=this.vx*o/g,S=this.vz*o/g,E=this.x+b,D=this.z+S;this.env.walkable(E,D)?(this.x=E,this.z=D):this.env.walkable(E,this.z)?(this.x=E,this.vz*=.5):this.env.walkable(this.x,D)?(this.z=D,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const v=Math.hypot(this.x-w,this.z-x);this.speed=o>0?v/o:0;const y=this.env.groundY(this.x,this.z);Math.abs(y-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=y,this.y+=(y-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const M=this.phase;this.phase+=v*(t.run?2.15:2.6),Math.floor(M/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((P=this.onStep)==null||P.call(this,this.speed))}apply(o,t,n){const s=this.eye-(this.eye-1.05)*this.crouchT,a=t,c=Math.min(1,this.speed/or),f=Math.abs(Math.sin(this.phase))*(.022+.03*c)*a*Math.min(1,this.speed/.6),d=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),l=Math.sin(n*1.6)*.004*a,p=Math.cos(this.yaw),m=Math.sin(this.yaw);o.position.set(this.x+p*d,this.y+s+f+l-this.dip*a,this.z+m*d),o.rotation.order="YXZ";const h=ee.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*c;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*a,-this.yaw,h)}}function sr(e,o,t=!1){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){const c=s.getChannelData(a);let f=0,d=0,l=0;for(let p=0;p<n;p++){const m=Math.random()*2-1;t?(f=.99765*f+m*.099,d=.963*d+m*.2965,l=.57*l+m*1.0526,c[p]=(f+d+l+m*.1848)*.18):c[p]=m}}return s}function nr(e,o,t){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){const c=s.getChannelData(a);for(let f=0;f<n;f++){const d=f/e.sampleRate;c[f]=(Math.random()*2-1)*Math.pow(1-d/o,3)*.5}for(const f of t){const d=Math.floor((f+a*.0031)*e.sampleRate);d<n&&(c[d]+=.6*(1-f/o))}}return s}class L5{constructor(o){O0(this,"ctx",null);O0(this,"master");O0(this,"dry");O0(this,"wetIn");O0(this,"wetOut");O0(this,"passageSend");O0(this,"courtSend");O0(this,"noise");O0(this,"pink");O0(this,"cicadas",[]);O0(this,"pools");O0(this,"poolGain");O0(this,"poolPanner");O0(this,"outside");O0(this,"nextSong",0);O0(this,"nextVoice",0);O0(this,"birds");O0(this,"whistle");O0(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=sr(t,3),this.pink=sr(t,6,!0);const n=t.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=t.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(n).connect(s).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=t.createConvolver();a.buffer=nr(t,.75,[.009,.018,.027,.041,.055]);const c=t.createConvolver();c.buffer=nr(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(c).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=t,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,t,n,s=3,a=1.2){const c=this.ctx.createPanner();return c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=s,c.rolloffFactor=a,c.positionX.value=o,c.positionY.value=t,c.positionZ.value=n,c}beds(){const o=this.ctx;{const t=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const s=o.createGain();s.gain.value=.016;const a=o.createOscillator();a.frequency.value=.07;const c=o.createGain();c.gain.value=.009,a.connect(c).connect(s.gain),a.start(),t.connect(n).connect(s).connect(this.outside)}for(const[t,n,s]of[[-214,8.3,.67],[-75,11.8,.84]]){const a=o.createBiquadFilter();a.type="lowpass",a.frequency.value=750,a.Q.value=-3;const c=o.createGain();c.gain.value=.037;const f=o.createOscillator();f.frequency.value=1/n;const d=o.createGain();d.gain.value=.022,f.connect(d).connect(c.gain);const l=o.createGain();l.gain.value=420,f.connect(l).connect(a.frequency),f.start(),this.loop(this.pink,s).connect(a).connect(c).connect(this.panner(t,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const t=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const s=o.createOscillator();s.frequency.value=.6;const a=o.createGain();a.gain.value=300,s.connect(a).connect(n.frequency),s.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),t.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const t=this.ctx,n=[];for(const s of o)n.every(a=>Math.hypot(a.x-s.x,a.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const a=this.loop(this.noise,1),c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=4200+Math.random()*2500,c.Q.value=6;const f=t.createGain();f.gain.value=0;const d=t.createOscillator();d.type="square",d.frequency.value=55+Math.random()*60;const l=t.createGain();l.gain.value=.5,d.connect(l).connect(f.gain),d.start();const p=t.createGain();p.gain.value=0;const m=this.panner(s.x,3.5,s.z,2.5,1.4);a.connect(c).connect(f).connect(p).connect(m),m.connect(this.dry),m.connect(this.wetIn),this.cicadas.push({g:p,p:m,x:s.x,z:s.z})}}add(o){const t=o.filter(n=>n.kind==="cicada");this.birds.push(...t),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(t)}song(o,t){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const a=this.birds.filter(m=>{const h=Math.hypot(o-m.x,t-m.z);return h>5&&h<17}),c=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!c){this.nextSong=1/0;return}const f=this.panner(c.x,4.4,c.z,8,.65);f.connect(this.outside);const d=.91+Math.random()*.18;let l=n.currentTime+.04;const p=(m,h,r,i,u)=>{const w=n.createOscillator();w.setPeriodicWave(this.whistle);const x=m*(.9+Math.random()*.2);w.frequency.setValueAtTime(h*d,l),w.frequency.exponentialRampToValueAtTime(r*d,l+x*.32),w.frequency.exponentialRampToValueAtTime(i*d,l+x*.86),w.frequency.exponentialRampToValueAtTime(i*d*.92,l+x);const g=n.createGain();g.gain.setValueAtTime(0,l);const v=u*(2+Math.random()*.5);g.gain.linearRampToValueAtTime(v,l+.012),g.gain.exponentialRampToValueAtTime(v*.65,l+x*.62),g.gain.linearRampToValueAtTime(0,l+x),w.connect(g).connect(f),w.start(l),w.stop(l+x),l+=x+.008+Math.random()*.014};if(!s)p(.19,1740,2310,2100,.021),p(.1,2040,1790,1590,.016),l+=.08+Math.random()*.12,p(.13,1470,1690,2590,.019),Math.random()<.7&&p(.15,2610,2490,1780,.014);else{p(.095,2980,3550,2460,.012),l+=.1;const m=3+Math.floor(Math.random()*4);for(let h=0;h<m;h++){const r=3420-h*95;p(.062,r,r*1.15,r*.75,.012-h*.001)}}this.nextSong=l+2.2+Math.random()*4.8}step(o,t,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,a=s.currentTime,c=s.createBufferSource();c.buffer=this.noise;const f=s.createBiquadFilter(),d=s.createBiquadFilter(),l=s.createGain(),p=(n?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let m=.06;switch(o){case"glaze":f.type="bandpass",f.frequency.value=3200,f.Q.value=1.5,m=.09;break;case"pebble":f.type="bandpass",f.frequency.value=2200,f.Q.value=.6,m=.12;break;case"rubber":f.type="lowpass",f.frequency.value=320,f.Q.value=.7,m=.08;break;case"deck":f.type="bandpass",f.frequency.value=1500,f.Q.value=1,m=.05;break;default:f.type="bandpass",f.frequency.value=2400,f.Q.value=1.1,m=.06}if(d.type="peaking",d.frequency.value=350,d.gain.value=8,l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(.32*p,a+.004),l.gain.exponentialRampToValueAtTime(.001,a+m),c.playbackRate.value=.94+Math.random()*.12,c.connect(f).connect(d).connect(l),l.connect(this.dry),l.connect(this.wetIn),c.start(a,Math.random()*2,m+.02),o==="pebble")for(let h=1;h<3;h++){const r=s.createBufferSource();r.buffer=this.noise;const i=s.createGain();i.gain.setValueAtTime(0,a+h*.025),i.gain.linearRampToValueAtTime(.12*p,a+h*.025+.003),i.gain.exponentialRampToValueAtTime(.001,a+h*.025+.04),r.connect(f),r.connect(i).connect(this.dry),r.start(a+h*.025,Math.random()*2,.05)}}update(o,t,n,s,a,c){if(!this.ctx)return;const f=this.ctx,d=f.listener,l=f.currentTime;d.positionX&&(d.positionX.setTargetAtTime(o,l,.05),d.positionY.setTargetAtTime(t,l,.05),d.positionZ.setTargetAtTime(n,l,.05),d.forwardX.setTargetAtTime(Math.sin(s),l,.05),d.forwardY.value=0,d.forwardZ.setTargetAtTime(-Math.cos(s),l,.05),d.upX.value=0,d.upY.value=1,d.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,l,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),l,.3),this.cicadas.forEach((h,r)=>{const i=Math.max(0,Math.sin(c*(.09+r*.013)+r*2.1));h.g.gain.setTargetAtTime(.019*i*i*(1-.6*a),l,.5)});let p=1/0,m;for(const h of this.pools){const r=Math.hypot(o-h.x,n-h.z);r<p&&(p=r,m=h)}m&&(this.poolPanner.positionX.value=m.x,this.poolPanner.positionZ.value=m.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-p/14),l,.4),this.outside.gain.setTargetAtTime(1-a*.59,l,.32),this.enabled&&l>=this.nextSong&&this.song(o,n)}}const ti=Qt([-100.46,74.56],[45.08,-26.42]),Ms=(e,o)=>Q(ti,e,o),rf=(e,o)=>vt(ti,e,o),j5={x0:-125,x1:-46,z0:38,z1:154};function ln(e,o,t,n,s,a,c){const[f,d]=Ms(n,s);return{id:e,label:o,photo:"IMG_"+t,x:f,z:d,yaw:a,pitch:c,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const ei=[ln("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),ln("E2A","Eva · pool gate",2504,.045,0,239.6,-12),ln("E2B","Eva · bench",2727,38.4,0,235,-20),ln("E2C","Teodoro · inland",2493,0,40,329.6,-15),ln("E2D","Eva · paving",2732,18.8,0,218,-45),ln("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[C1,ar]=ui.find(e=>e.id==="jorge").points,F5=Qt([C1[0],C1[1]],[ar[0]-C1[0],ar[1]-C1[1]]),Kn=(e,o)=>Q(F5,e,o),B5={x0:-140,x1:-15,z0:100,z1:198};function fn(e,o,t,n,s,a,c,f){const[d,l]=Kn(n,s);return{id:e,label:o,photo:"IMG_"+t,x:d,z:l,yaw:a,pitch:c,fov:62,note:f}}const oi=[fn("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),fn("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),fn("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),fn("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),fn("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),fn("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],N5=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),V5=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],U5={x0:-130,x1:49,z0:90,z1:245},si=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...V5,...N5],ta=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-33.5,z:17,yaw:328,pitch:-6,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.4,z:98.5,yaw:318,pitch:-10,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:r0(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function H5(e){if(!e)return null;const o=e.toUpperCase();return o==="X3"?ta[0]:ta.find(t=>t.id===o)??null}function Bn(e,o,t,n,s,a,c=a+.3){const f=Qt(o,[n[0]-o[0],n[1]-o[1]]);return{a:e,b:t,frame:f,strip:a,mouth:c,length:vt(f,...n)[0],cross:vt(f,...s)[0]}}const ni=[Bn("elena",Ms(-24.5,0),"eva",Ms(-13,0),Ms(-16.9,0),.5),Bn("elena",Ms(56,0),"eva",Ms(47,0),Ms(51.4,0),.36),Bn("eva",Ms(0,76),"jorge",Kn(93.415,-2),[-60.1,142.8],.34),Bn("jorge",Kn(39,0),"coast",Kn(39,6),Kn(39,2.4),4),Bn("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],cr=.7,$5=.4;function O5(e,o,t){return ni.some(n=>{if(e!==n.a&&e!==n.b)return!1;const[s,a]=vt(n.frame,o,t);return Math.abs(a)>n.strip?!1:e===n.a?s>=0&&s<=n.cross+cr:s>=n.cross-cr&&s<=n.length})}function Y5(e,o,t){for(const n of ni){if(e!==n.a&&e!==n.b)continue;const[s,a]=vt(n.frame,o,t);if(s<0||s>n.length||Math.abs(a)>n.mouth)continue;const c=e===n.a?1:-1;if((s-n.cross)*c<$5)continue;const f=Math.max(-n.strip+.05,Math.min(n.strip-.05,a));return{to:c>0?n.b:n.a,spot:Q(n.frame,s,f),back:Q(n.frame,n.cross-c*.8,f)}}return null}const[D1,q1]=pi.points,_1=Qt([(D1[0]+q1[0])/2,(D1[1]+q1[1])/2],[q1[1]-D1[1],D1[0]-q1[0]]);function X5(e,o,t,n){if(e!=="coast")return null;const[s,a]=vt(_1,o,t),c=Math.sin(n)*_1.ax-Math.cos(n)*_1.az;return Math.abs(s)>.75||Math.abs(a)>.6||c*-Math.sign(s)<.6?null:Q(_1,-Math.sign(s)*1.1,0)}const fe=e=>document.getElementById(e);function Nn(e,o){fe("loader-bar").style.width=Math.round(e*100)+"%",fe("loader-text").textContent=o}function Ja(e){const o=fe("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",fe("loader").hidden=!0}const Z5=()=>new Promise(e=>requestAnimationFrame(()=>e()));function K5(e,o){if(uo(no[1],e,o)||uo(no[2],e,o))return"Calle Elena · covered walkway";if(uo(no[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Yt.x0&&e<Yt.x1&&o>Yt.z0&&o<Yt.z1)return"North pool";if(e>2&&o>68)return"Picasso beach lane · provisional";if(je(e,o,kn)||je(e,o,Pn))return"Main car park · provisional";if(e>-92&&ic(e,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(e>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let t="",n=9;for(const s of Do){const a=Gs(s,e,o).d;a<n&&(n=a,t=s.name)}return t}const _o={elena:{views:[...lc,...ta],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:ei,bounds:j5,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:oi,bounds:B5,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:si,bounds:U5,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function J5(){var st;mi(),$i();const e=q2(),o=(st=e.cam)==null?void 0:st.toUpperCase();let t=["eva","jorge","coast"].find(Y=>_o[Y].views.some(f0=>f0.id===o))??"elena";const n=()=>_o[t].views[0];s3();{const Y=new URLSearchParams(location.search);Y.get("el")&&(xn.el=Number(Y.get("el"))),Y.get("az")&&(xn.az=Number(Y.get("az")))}Gn&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const s=fe("view"),a=new Nc(e.time?{time:e.time}:{});e.quality?a.value.quality=e.quality:Gn&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=Nc.defaultQuality(!0)),(e.cam||!e.hud)&&(a.value.flashlight=!1);let c;try{c=new tl(s,()=>a.value)}catch(Y){Ja("WebGL 2 is required. "+Y.message);return}if(!c.caps.webgl2||!c.caps.halfFloat){Ja("This browser lacks WebGL 2 with half-float render targets.");return}c.debug=e.debug;const f=c.renderer,d=new ec,l=new Fi(62,16/9,.05,400);d.add(l),Nn(.05,"Lighting the sky");const p=new rl(f);d.add(p.dome);const m=new Bi(16777215,1);m.castShadow=!0,d.add(m,m.target),c.sun=m;const h=new Ni(16773596,0,22,.42,.55,1.6);h.position.set(.12,-.18,0),h.target.position.set(0,-.3,-4),l.add(h,h.target);let r=n().shafts??1,i=!1;c.viewEV=n().ev??0;let u=Dc(a.value.time);const w=()=>_o[t].bounds??(i?s2:void 0),x=()=>{n3(m,u.dir,As[a.value.quality].shadowSize,w()),f.shadowMap.needsUpdate=!0},g=()=>{u=Dc(a.value.time),m.color.copy(u.colour),m.intensity=jt.uSunIntensity.value,c.sunColor.copy(u.colour).multiplyScalar(jt.uSunIntensity.value/7),c.shaftGain=(a.value.time==="golden"?3.45:1)*r,c.flare=a.value.time==="midday"?.5:1,x(),p.refreshEnvironment(d);const Y=Math.max(.1,Math.sin(u.sun.elevation*Math.PI/180)),f0=jt.uSunIntensity.value*Math.pow(Y,.6)*.42*(1+.9*jt.uSkyWarm.value);jt.uGroundBounce.value.setRGB(u.colour.r*.4*f0,u.colour.g*.26*f0,u.colour.b*.17*f0)},v=As[a.value.quality];c.setQuality(v);const y=()=>Math.min(window.devicePixelRatio||1,2),M=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],P=()=>{const[Y,f0]=M();c.fit(Y,f0,e.w?1:y()),l.aspect=Y/f0,l.fov=Y<f0?78:62,l.updateProjectionMatrix()};P(),g(),Nn(.15,"Building "+_o[t].name),await Z5();const b={elena:async()=>{var K0;const Y=a3().catch(J0=>(console.warn("Miguel banana unavailable",J0),null)),f0=await _5(d,(J0,wt)=>Nn(.15+.7*J0,wt),As[a.value.quality]),k0=await Y;return k0&&((K0=f0.group.getObjectByName("W1"))==null||K0.add(k0)),f0},eva:async()=>(await da(async()=>{const{buildEva:Y}=await import("./index-CrhT2gW7.js");return{buildEva:Y}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]),import.meta.url)).buildEva(d),jorge:async()=>(await da(async()=>{const{buildJorge:Y}=await import("./index-xAH-ijgn.js");return{buildJorge:Y}},__vite__mapDeps([15,1,2,4,5,8,9,6,7,10,11,12,13,14]),import.meta.url)).buildJorge(d),coast:async()=>(await da(async()=>{const{buildCoast:Y}=await import("./index-vTe-kJtx.js");return{buildCoast:Y}},__vite__mapDeps([16,1,2,8,5,4,9,17,7,10,18,6,11,12,13,14]),import.meta.url)).buildCoast(d)},S={},E=async Y=>{const f0=S[Y];if(f0)return f0;const k0=await b[Y](),K0=k0.walkable;return k0.walkable=(J0,wt)=>K0(J0,wt)||O5(Y,J0,wt),S[Y]=k0};let D=await E(t);c.setAirBoxes(D.airs),f.shadowMap.needsUpdate=!0;const I=new W5({walkable:(Y,f0)=>D.walkable(Y,f0),groundY:(Y,f0)=>D.groundY(Y,f0)});function T(Y=!1){var k0;const f0=t==="elena"&&(i?I.x>-103||I.z<-15:I.x>-95||I.z<-25);f0!==i&&(i=f0,x()),(k0=D.sections)!=null&&k0.update(I.x,I.z,Y)&&(f.shadowMap.needsUpdate=!0)}const A=new L5(D.emitters);A.setEnabled(a.value.sound);let C=_o[t].bounds?_o[t].views.find(Y=>Y.id===o):D2(e.cam)??H5(e.cam)??null;const G=(Y,f0=!0)=>{I.teleport(Y.x,Y.z,Y.yaw,Y.pitch,Y.y),T(!0);const k0=Y.time??"golden";f0&&(c.viewEV=Y.ev??0);const K0=Y.sunEl??NaN,J0=Y.sunAz??NaN,wt=f0?Y.warm??0:jt.uSkyWarm.value,kt=!(Object.is(Is.el,K0)&&Object.is(Is.az,J0))||wt!==jt.uSkyWarm.value;if(jt.uSkyWarm.value=wt,f0&&(r=Y.shafts??1,c.shaftGain=(a.value.time==="golden"?3.45:1)*r,Is.el=K0,Is.az=J0),f0&&(!e.time&&a.value.time!==k0||kt)){e.time||(a.value.time=k0),g();const me=document.getElementById("s-time");me&&(me.value=k0)}if(c.glareWorld=null,c.glareAmt=0,f0&&Y.glare){I.apply(l,0,0),l.updateMatrixWorld();const Me=new o0(Y.glare[0]*2-1,Y.glare[1]*2-1,.5).unproject(l).sub(l.position).normalize();c.glareWorld=l.position.clone().addScaledVector(Me,11),c.glareAmt=Y.glare[2]}const Ot=fe("compare");Ot.src="photos-ref/"+Y.photo+".jpg"};G(C??n(),!!C);const W=Oi(location.search),q=!!W&&D.walkable(W[0],W[1]);q&&(I.teleport(...W),c.glareWorld=null,c.glareAmt=0,T(!0));for(const Y of document.querySelectorAll(".to-base")){const f0=()=>{Y.href=bc(I,(C==null?void 0:C.id)??null)};for(const k0 of["pointerdown","contextmenu","focus","click"])Y.addEventListener(k0,f0)}I.apply(l,0,0),Nn(.92,"Compiling shaders"),await f.compileAsync(d,l),Nn(1,"Ready"),fe("loader").hidden=!0;let _=e.autostart||!e.hud?"play":"title",F=!!C&&(!e.hud||e.autostart)&&!e.hud;const B=new Set,U={move:new De,run:!1,crouch:!1,lookDX:0,lookDY:0};let t0=!1,O=!1;const K={id:-1,x:0,y:0,cx:0,cy:0},c0={id:-1,x:0,y:0};let y0=!1,d0=0,Z0=0;const $0=.0022,It=fe("hud"),zt=fe("panel"),L0=fe("title"),h0=Y=>{const f0=fe("toast");f0.textContent=Y,f0.classList.add("show"),clearTimeout(h0.h),h0.h=window.setTimeout(()=>f0.classList.remove("show"),1800)};let j0;const H0=Y=>{_=Y,j0==null||j0.setEnabled(Y==="play"&&e.hud),L0.hidden=Y!=="title",It.hidden=Y==="title"||!e.hud,zt.hidden=Y!=="pause",Y!=="play"&&document.pointerLockElement&&document.exitPointerLock()};H0(_),W&&!q&&h0("You can't stand at that spot in Afterlight yet");const bt=()=>{_==="play"&&a.value.sound&&A.start()};window.addEventListener("click",bt),window.addEventListener("pointerdown",bt),window.addEventListener("touchend",bt,{passive:!0});const ct=()=>{if(!(Gn||!e.hud))try{const Y=s.requestPointerLock();Y&&typeof Y.catch=="function"&&Y.catch(()=>{})}catch{}};fe("explore").addEventListener("click",()=>{F=!1,H0("play"),ct()});const Gt=()=>H0("pause");fe("title-gear").addEventListener("click",Gt),fe("btn-pause").addEventListener("click",Gt),fe("panel-close").addEventListener("click",()=>H0(L0.hidden||_!=="title"?"play":"title")),fe("btn-resume").addEventListener("click",()=>{H0("play"),ct()}),fe("btn-restart").addEventListener("click",()=>{G(n()),H0("play"),ct(),h0(_o[t].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&_==="play"&&!Gn&&!(j0!=null&&j0.isBusy())&&H0("pause")}),s.addEventListener("click",()=>{_==="play"&&!document.pointerLockElement&&ct()}),window.addEventListener("keydown",Y=>{var f0,k0;j0!=null&&j0.isBusy()||(Y.repeat||bt(),B.add(Y.code),Y.code==="Escape"&&(_==="pause"?(H0("play"),ct()):_==="play"&&H0("pause")),_==="play"&&(Y.code==="KeyF"&&!Y.shiftKey&&(a.set("flashlight",!a.value.flashlight),h0(a.value.flashlight?"Torch on":"Torch off")),Y.code==="KeyF"&&Y.shiftKey&&((k0=(f0=document.documentElement).requestFullscreen)==null||k0.call(f0)),Y.code==="KeyG"&&(a.set("bounce",!a.value.bounce),h0(a.value.bounce?"Bounced light on":"Bounced light off")),Y.code==="KeyC"&&(t0=!t0),Y.code==="KeyP"&&D0()))}),window.addEventListener("keyup",Y=>B.delete(Y.code)),window.addEventListener("blur",()=>B.clear()),document.addEventListener("mousemove",Y=>{_==="play"&&(document.pointerLockElement===s?(U.lookDX+=Y.movementX*$0,U.lookDY+=Y.movementY*$0):y0&&(U.lookDX+=(Y.clientX-d0)*$0*1.4,U.lookDY+=(Y.clientY-Z0)*$0*1.4,d0=Y.clientX,Z0=Y.clientY))}),s.addEventListener("mousedown",Y=>{y0=!0,d0=Y.clientX,Z0=Y.clientY}),window.addEventListener("mouseup",()=>y0=!1);const Nt=fe("stick"),et=Nt.querySelector("i");Nt.addEventListener("touchstart",Y=>{const f0=Y.changedTouches[0],k0=Nt.getBoundingClientRect();K.id=f0.identifier,K.cx=k0.left+k0.width/2,K.cy=k0.top+k0.height/2,K.x=(f0.clientX-K.cx)/(k0.width/2),K.y=(f0.clientY-K.cy)/(k0.height/2),Y.preventDefault()},{passive:!1});const T0=Y=>{for(const f0 of Array.from(Y.changedTouches))if(f0.identifier===K.id){const k0=Nt.getBoundingClientRect();let K0=(f0.clientX-K.cx)/(k0.width/2),J0=(f0.clientY-K.cy)/(k0.height/2);const wt=Math.hypot(K0,J0);wt>1&&(K0/=wt,J0/=wt),K.x=K0,K.y=J0,et.style.transform="translate("+K0*34+"px,"+J0*34+"px)"}else f0.identifier===c0.id&&(U.lookDX+=(f0.clientX-c0.x)*.0048,U.lookDY+=(f0.clientY-c0.y)*.0048,c0.x=f0.clientX,c0.y=f0.clientY);Y.preventDefault()},b0=Y=>{for(const f0 of Array.from(Y.changedTouches))f0.identifier===K.id&&(K.id=-1,K.x=K.y=0,et.style.transform=""),f0.identifier===c0.id&&(c0.id=-1)};s.addEventListener("touchstart",Y=>{if(_!=="play")return;const f0=Y.changedTouches[0];c0.id<0&&(c0.id=f0.identifier,c0.x=f0.clientX,c0.y=f0.clientY),Y.preventDefault()},{passive:!1}),window.addEventListener("touchmove",T0,{passive:!1}),window.addEventListener("touchend",b0),window.addEventListener("touchcancel",b0),fe("btn-crouch").addEventListener("click",()=>t0=!t0),fe("btn-run").addEventListener("click",()=>{O=!O,fe("btn-run").classList.toggle("on",O)}),fe("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const N=[["exposure",Y=>(Y>=0?"+":"")+Y.toFixed(1)+" EV"],["bodycam",Y=>Math.round(Y*100)+"%"],["motion",Y=>Math.round(Y*100)+"%"],["sharpness",Y=>Math.round(Y*100)+"%"]];for(const[Y,f0]of N){const k0=fe("s-"+Y),K0=fe("o-"+Y);k0.value=String(a.value[Y]),K0.textContent=f0(Number(k0.value)),k0.addEventListener("input",()=>{a.set(Y,Number(k0.value)),K0.textContent=f0(Number(k0.value))})}const X=fe("s-quality"),s0=()=>X.querySelectorAll("button").forEach(Y=>Y.classList.toggle("on",Y.dataset.q===a.value.quality));s0(),X.querySelectorAll("button").forEach(Y=>Y.addEventListener("click",()=>{const f0=Y.dataset.q;a.set("quality",f0),c.setQuality(As[f0]),P(),g(),s0(),h0(As[f0].label)}));const u0=fe("s-time");u0.value=a.value.time,u0.addEventListener("change",()=>{a.set("time",u0.value),g()});const z0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[Y,f0]of z0){const k0=fe(Y);k0.checked=!!a.value[f0],k0.addEventListener("change",()=>a.set(f0,k0.checked))}a.on((Y,f0)=>{for(const[k0,K0]of z0)K0===f0&&(fe(k0).checked=!!Y[K0]);f0==="sound"&&(A.setEnabled(Y.sound),Y.sound&&A.start())});const v0=fe("photo-views");for(const Y of[...lc,...ta,...si,...oi,...ei]){const f0=document.createElement("button");f0.innerHTML="<b>"+Y.id+"</b>"+Y.label,f0.title=Y.note+" ("+Y.photo+")",f0.addEventListener("click",()=>{H0("play"),ct();const k0=Object.keys(_o).find(K0=>_o[K0].views.includes(Y));k0===t?G(Y):rt(k0,()=>G(Y))}),v0.appendChild(f0)}const P0=fe("t-compare");P0.addEventListener("change",()=>fe("compare").hidden=!P0.checked);const D0=()=>{c.render(d,l,{time:performance.now()/1e3,dt:1/60});const Y=s.toDataURL("image/jpeg",.92),f0=document.createElement("a"),k0=new Date,K0=J0=>String(J0).padStart(2,"0");f0.download="villacana-"+k0.getFullYear()+"-"+K0(k0.getMonth()+1)+"-"+K0(k0.getDate())+"T"+K0(k0.getHours())+"-"+K0(k0.getMinutes())+"-"+K0(k0.getSeconds())+".jpg",f0.href=Y,f0.click(),h0("Still saved")};fe("btn-save").addEventListener("click",D0),e.hud&&(j0=Ui({source:"afterlight",scene:d,camera:l,canvas:s,ignoreObject:p.dome,standing:()=>({position:[I.x,I.y,I.z],view:"first"}),links:()=>({openUrl:new URL(Yi(I,(C==null?void 0:C.id)??null),location.href).href,inspectUrl:new URL(bc(I,(C==null?void 0:C.id)??null),location.href).href}),resetInput:()=>{B.clear(),y0=!1,K.id=c0.id=-1,K.x=K.y=0},draw:()=>c.render(d,l,{time:performance.now()/1e3,dt:1/60}),onBusyChange:Y=>{Y&&document.pointerLockElement&&document.exitPointerLock()}}),j0.setEnabled(_==="play")),window.addEventListener("resize",P);const G0=fe("veil");let q0=!1,N0=0;const ft=Y=>new Promise(f0=>setTimeout(f0,Y)),Y0=async(Y,f0)=>{if(!q0){q0=!0,N0=performance.now(),G0.textContent=Y,G0.classList.add("on");try{await ft(200),await f0()}finally{q0=!1,G0.classList.remove("on")}}},rt=(Y,f0,k0)=>Y0(S[Y]?"":"Opening "+_o[Y].name,async()=>{let K0;try{const J0=!S[Y];K0=await E(Y),J0&&A.add(K0.emitters)}catch(J0){console.warn("Could not open "+Y,J0),k0==null||k0(),h0("Could not open "+_o[Y].name+". Check your connection");return}d.remove(D.group),d.add(K0.group),D=K0,t=Y,C=n(),i=!1,c.glareWorld=null,c.glareAmt=0,c.setAirBoxes(D.airs),x(),f0(),T(!0),I.apply(l,0,0),await f.compileAsync(d,l),f.shadowMap.needsUpdate=!0}),dt=(Y,f0)=>I.teleport(Y,f0,I.yaw*180/Math.PI,I.pitch*180/Math.PI),V0=()=>{if(q0)return;const Y=Y5(t,I.x,I.z);if(Y){rt(Y.to,()=>dt(...Y.spot),()=>dt(...Y.back));return}const f0=X5(t,I.x,I.z,I.yaw);f0&&Y0("",()=>dt(...f0))};let at=performance.now(),St=0,_t=0,Wt=0,Et=0,F0="",Q0=0;const ht={camera:l,pipeline:c,scene:d,store:a,player:I,frames:0,fps:0,openPanel:Gt,goHero:G,get world(){return D},get region(){return t},get moving(){return q0},builds:()=>S};window.__pilot=ht;const nt=Y=>{const f0=Math.min(.1,(Y-at)/1e3);if(at=Y,q0&&G0.classList.contains("on")&&Y-N0>200){requestAnimationFrame(nt);return}const k0=Y/1e3;jt.uTime.value=k0;const K0=a.value;if(jt.uBounce.value+=((K0.bounce?1:0)-jt.uBounce.value)*Math.min(1,f0*6),h.intensity=K0.flashlight?14:0,q0)I.speed=0;else if(_==="play"&&!F){const J0=wt=>B.has(wt)?1:0;U.move.set(J0("KeyD")-J0("KeyA")+K.x,J0("KeyW")+J0("ArrowUp")-J0("KeyS")-J0("ArrowDown")-K.y),U.lookDX+=(J0("ArrowRight")-J0("ArrowLeft"))*f0*1.8,U.run=B.has("ShiftLeft")||B.has("ShiftRight")||O||Math.hypot(K.x,K.y)>.95,U.crouch=t0,I.update(f0,U,K0.motion),V0()}else _==="title"&&(U.lookDX=Math.sin(k0*.15)*6e-4,U.lookDY=0,U.move.set(0,0),I.update(f0,U,K0.motion));if(U.lookDX=0,U.lookDY=0,I.apply(l,F?0:K0.motion,k0),T(),p.follow(l),A.update(l.position.x,l.position.y,l.position.z,I.yaw,D.coverAt(I.x,I.z),k0),_==="play"&&e.hud){const J0=_o[t].place??K5(I.x,I.z);J0!==F0&&(F0=J0,Q0=k0,fe("place").textContent=J0),fe("place").style.opacity=k0-Q0<3.5?"1":"0"}D.motes.group.visible=K0.shafts,D.motes.bind(m,c.height/(2*Math.tan(l.fov*Math.PI/360))),c.render(d,l,{time:k0,dt:f0}),St++,Et++,Wt+=f0,Wt>1&&(_t=Et/Wt,Et=0,Wt=0),ht.frames=St,ht.fps=Math.round(_t),requestAnimationFrame(nt)};I.onStep=Y=>A.step(D.surfaceAt(I.x,I.z),Y,U.crouch),requestAnimationFrame(nt)}J5().catch(e=>Ja(String(e&&e.message?e.message:e)));export{Bt as M,ti as a,q5 as b,F5 as c,Kn as d,Pr as e,P5 as f,S5 as g,je as h,Lo as i,rf as l,lt as m,ra as p,S0 as r,vt as t,we as x};
