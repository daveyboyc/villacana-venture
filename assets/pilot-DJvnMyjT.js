const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-_TYL_cLe.js","./materials-NfnKT7jL.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-BhcEukyK.js","./play-notes-store-DY8UXOK0.js","./geom-nXPzhRTs.js","./materials-Bg2NOnbp.js","./slice-buildings-wBbdGuSB.js","./main-pool-lawn-UNDk5_iD.js","./silvia-paving-CVYpQ9lq.js","./catalog-DVmJY8gT.js","./modulepreload-polyfill-B5Qt9EMX.js","./notes-tool-Brm-W7Bf.js","./notes-tool-9mmj261b.css","./site-links-BFOZq_-j.js","./index-DRshiFSP.js","./index-FPPK_rXq.js","./smooth-path-BviA46Vq.js","./dali_car_park_details-LHddpQ_I.js"])))=>i.map(i=>d[i]);
var pi=Object.defineProperty;var mi=(e,o,t)=>o in e?pi(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var Xt=(e,o,t)=>mi(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{M as dr,N as ne,O as ho,P as s1,Q as ur,s as vi,R as _s,I as Sn,S as gi,T as sn,m as vn,U as ss,V as xc,n as Ze,W as pr,X as Xe,Y as On,Z as wi,$ as zo,a0 as je,a1 as nc,a2 as va,a3 as n1,a4 as bc,a5 as js,a6 as xi,a7 as Fa,a8 as Ce,a9 as U1,aa as rs,ab as yc,q as bi,L as yi,_ as ga}from"./play-notes-store-DY8UXOK0.js";import{V as lo,C as z0,a as Q,D as Mi,R as ac,H as ca,B as Ro,F as we,O as zi,S as cc,M as U0,b as rc,W as mr,L as h1,c as De,d as Ve,U as Ba,e as Si,f as ki,N as Pi,g as Ai,P as Ii,h as Ti,i as Ei,j as ee,I as jo,k as Ci,l as qi,m as Di,n as _i,o as v1,p as vr,q as gr,r as Gi,s as Ri,t as Wo,G as fo,u as ra,v as Mc,w as ic,x as g1,Q as Gs,y as Is,z as Wi,A as Li,E as lc,J as So,K as Hs,T as wr,X as ji,Y as j1,Z as Ho,_ as Qo,$ as Fi,a0 as Bi,a1 as f1,a2 as Zs,a3 as xr,a4 as Ni,a5 as zc,a6 as Vi,a7 as Ui,a8 as Hi,a9 as $i,aa as Oi,ab as Yi}from"./materials-NfnKT7jL.js";import{c as no,d as fs,a as mo,b as ia,e as kn,p as Xi,f as wa,g as Es,l as Sc,h as F1,m as Zi}from"./notes-tool-Brm-W7Bf.js";import{a as Ki}from"./asset-DmZE65Zp.js";import{m as Ji,r as Qi,b as kc,a as t2}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";function Io(e){let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length];o+=n[0]*s[1]-s[0]*n[1]}return o/2}function Fe(e,o,t){let n=!1;for(let s=0,a=t.length-1;s<t.length;a=s++){const c=t[s][0],h=t[s][1],u=t[a][0],l=t[a][1];h>o!=l>o&&e<(u-c)*(o-h)/(l-h)+c&&(n=!n)}return n}function hc(e,o,t,n,s,a){const c=s-t,h=a-n,u=c*c+h*h;let l=u>0?((e-t)*c+(o-n)*h)/u:0;return l=Math.max(0,Math.min(1,l)),Math.hypot(e-(t+l*c),o-(n+l*h))}function Go(e,o,t){let n=1/0;for(let s=0;s+1<t.length;s++)n=Math.min(n,hc(e,o,t[s][0],t[s][1],t[s+1][0],t[s+1][1]));return n}function fc(e){let o=1/0,t=1/0,n=-1/0,s=-1/0;for(const a of e)o=Math.min(o,a[0]),t=Math.min(t,a[1]),n=Math.max(n,a[0]),s=Math.max(s,a[1]);return[o,t,n,s]}function nn(e){let o=0,t=0;for(const n of e)o+=n[0],t+=n[1];return[o/e.length,t/e.length]}function Q0(e,o){const t=Math.hypot(o[0],o[1]),n=o[0]/t,s=o[1]/t;return{ox:e[0],oz:e[1],ax:n,az:s,cx:-s,cz:n}}function x0(e,o,t){const n=o-e.ox,s=t-e.oz;return[n*e.ax+s*e.az,n*e.cx+s*e.cz]}function et(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const Oe=(e,o,t)=>Math.max(o,Math.min(t,e)),ht=(e,o,t)=>e+(o-e)*t,is=(e,o,t)=>{const n=Oe((t-e)/(o-e),0,1);return n*n*(3-2*n)},wo={axis:dr.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},re={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:ne.end,stoneFrom:ne.across[0]}},Pc={along:8*re.ramp.pitch-re.gate,across:2*re.ramp.pitch-(re.ramp.crossPhase+1.5*re.ramp.pitch)},o0=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:Ac,apron:xa,lane:ba}=wo,br=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Ac.along.map(o0)}));
  vec2 d = p - vec2(${Ac.origin.map(o0)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${o0(wo.crossing)};
  pitch = apron ? ${o0(xa.pitch)} : ${o0(ba.pitch)};
  edge = (apron ? ${o0(xa.edge)} : ${o0(ba.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${o0(wo.slot)} : ${o0(wo.crossing)}),
              w.y + (apron ? ${o0(xa.crossPhase)} : ${o0(ba.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${o0(wo.slot)}) < ${o0(wo.slotHalfBand)}
      || abs(w.x-${o0(wo.crossing)}) < ${o0(wo.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Ic,ramp:e2,porch:Tc}=re,o2=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${o0(Ic.phase)},0.);
  vec2 landing = (p + vec2(${o0(Pc.along)},${o0(Pc.across)}))
                  * (${o0(Ic.pitch)}/${o0(e2.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${o0(Tc.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${o0(Tc.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,yr=`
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
`,Ks=Q0(wo.axis.origin,wo.axis.along),Co=(e,o)=>x0(Ks,e,o),be=(e,o)=>et(Ks,e,o),Mr=30,s2=Q0(no.foot,[no.toward[0]-no.foot[0],no.toward[1]-no.foot[1]]),dc=e=>et(s2,Mr,-e),la=Co(...dc(0))[0],Pn=[[2,.85],[6.4,.95],[wo.slot,.57],[wo.crossing,.57],[la,.6]];function gn(e){for(let o=1;o<Pn.length;o++){const[t,n]=Pn[o-1],[s,a]=Pn[o];if(e<=s)return n+(a-n)*Math.max(0,(e-t)/(s-t))}return .6}function n2(e,o){const[t,n]=Co(e,o);return t>=2&&t<la&&Math.abs(n)<1.15?gn(t):void 0}function a2(e,o){const[t,n]=Co(e,o);return t>=2.2&&t<la+.35&&Math.abs(n)<(t<=11.45?.78:.69)}function Na(e,o){const[t,n]=Co(e,o);return t<25.6&&Math.abs(n)<2.3}function c2(e,o){const[t,n]=Co(e,o);return t>14&&t<25.7&&n>0&&n<2.25}function r2(e,o){const[t,n]=Co(e,o);return n>0&&n<1.25&&(Math.abs(t-17.48)<.93&&n>.67||Math.abs(t-22.83)<.86&&n>.54)}function Uo(e){const o=e.map(t=>t.length);return()=>e.forEach((t,n)=>{t.length=o[n]})}const Cs={x:-170.47,z:63.99,turn:-45,soil:.6},zr=-.54,Po=e=>e+zr,eo={x0:-125,x1:36,z0:-86,z1:103},i2={x0:-124,x1:34,z0:-84,z1:102},[H1,a1]=ho.wall.points,Sr=Math.hypot(a1[0]-H1[0],a1[1]-H1[1]),us=Q0(a1,[a1[0]-H1[0],a1[1]-H1[1]]);function $e(e,o){return et(us,e,-o)}function uc(e,o){const[t,n]=x0(us,e,o);return[t,-n]}const ya=s1.frame.origin,Ec=s1.frame.toward,Ls=Q0(ya,[Ec[0]-ya[0],Ec[1]-ya[1]]);function ps(e,o){return et(Ls,e,o)}function l2(e,o){return x0(Ls,e,o)}const ha=e=>{const o=ur.streets.find(t=>t.id===e);if(!o)throw new Error("Missing street in street_layout.json: "+e);return o.points},An=ur.mainParkingRing,$1=ha("picasso"),d1=ha("picasso-beach-lane"),Rs=ha("picasso-access"),O1=ha("bolivia"),c1=d1[0],Y1=d1[d1.length-1],wn=Math.hypot(Y1[0]-c1[0],Y1[1]-c1[1]),xn=Q0(c1,[Y1[0]-c1[0],Y1[1]-c1[1]]);function xs(e,o){return et(xn,e,-o)}function kr(e,o){const[t,n]=x0(xn,e,o);return[t,-n]}const In=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],es=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],X1=ho.island.centre,Pr=ho.island.radius,Cc=Math.atan2(-Ls.cz,-Ls.cx),qc=Math.atan2(-us.az,-us.ax),[Ma,Dc]=ho.centreRow.points,Va=Q0(Ma,[Dc[0]-Ma[0],Dc[1]-Ma[1]]),h2=Math.atan2(Va.az,Va.ax),[za,_c]=ho.southRow.points,f2=Q0(za,[_c[0]-za[0],_c[1]-za[1]]),Ar=[...[8,16,26,36,48,58,68].map((e,o)=>{const[t,n]=ps(e,.35);return{id:`west-n-${o}`,x:t,z:n,angle:Cc,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((e,o)=>{const[t,n]=ps(e,.35);return{id:`west-s-${o}`,x:t,z:n,angle:Cc,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((e,o)=>{const t=o%2===0,[n,s]=et(Va,e,t?-2.4:2.4);return{id:`centre-${o}`,x:n,z:s,angle:h2+(t?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:qc,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:qc,length:3.9,width:1.72,height:1.46,seed:.78}],u1=fs.centreRowPalms.items.map(e=>e.at),d2=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],u2=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],p2=mo.parterre.corners,Ua=_s.mouth.bollard;function it(e,o){let t=vi(e,o)+zr;const[n,s]=Co(e,o);if(n>=122&&n<=130&&Math.abs(s)<=4){const a=Oe((128-n)/5,0,1);t=t+(-.27-t)*a*Oe((4-Math.abs(s))/1.5,0,1)}return t}function m2(e,o){const[t,n]=Co(e,o);return!!(t>=123&&t<=143&&Math.abs(n)<=5.5||e>=eo.x0&&e<=eo.x1&&o>=eo.z0&&o<=eo.z1&&(Fe(e,o,An)||Fe(e,o,In)||Fe(e,o,es)||Go(e,o,Rs)<=5.5||Go(e,o,$1)<=7.5||Go(e,o,d1)<=6.5||Go(e,o,O1)<=6))}function v2(e,o){if(!m2(e,o))return;let t=it(e,o);const[n,s]=uc(e,o);if(n>=-.8&&n<=27){const h=n>=2&&n<=10.2?-2.4:0,u=n>=14?2.6:1.65;s>=h&&s<=u&&(t+=.12*Oe((27-n)/2.2,0,1))}const[a,c]=kr(e,o);if(a>=0&&a<=wn&&c>=-2.95&&c<=-1.65&&(t+=.12),Fe(e,o,es)){const[,h]=x0(f2,e,o);if(h>=1.95&&h<=3.25)t+=.28*Oe((h-1.95)/1.3,0,1);else if(h>3.25){const u=Oe((h-3.25)/2.4,0,1);t+=.28*(1-u)+.02*u}}return t}function g2(e,o,t=.28){for(const n of Ar){const s=e-n.x,a=o-n.z,c=Math.cos(n.angle),h=Math.sin(n.angle),u=s*c+a*h,l=-s*h+a*c;if(Math.abs(u)<n.length*.5+t&&Math.abs(l)<n.width*.5+t)return!0}return!1}function w2(e,o){if(e<eo.x0||e>eo.x1||o<eo.z0||o>eo.z1)return!1;let t=!1;const[n,s]=Co(e,o);n>=122.3&&n<=141.5&&Math.abs(s)<(n<134?.68:1.55)&&(t=!0),!t&&Go(e,o,Rs)<=.85&&(t=!0),!t&&(Fe(e,o,An)||Fe(e,o,In))&&(t=!0),!t&&Fe(e,o,es)&&(t=!0),!t&&(Go(e,o,O1)<=2.3||Go(e,o,$1)<=2.75)&&(t=!0);const[a,c]=kr(e,o);if(!t&&a>=-1.5&&a<=wn+1.2&&c>=-2.7&&c<=1.45&&(t=!0),!t)return!1;const[h,u]=uc(e,o);if(h>=-Sr-.25&&h<=.35&&Math.abs(u)<.45)return!1;const[l,p]=l2(e,o);if(!(l>=74.7&&l<=78.3)&&l>=.5&&l<=105.5&&Math.abs(p-3.2)<.42||Math.hypot(e-X1[0],o-X1[1])<Pr+.35)return!1;for(const[f,r]of u1)if(Math.hypot(e-f,o-r)<.85)return!1;return!(Fe(e,o,d2)||Fe(e,o,u2)||Fe(e,o,p2)||g2(e,o)||Math.hypot(e-Ua[0],o-Ua[1])<.48)}const r1=93.6,Yn=r1-ia.end,oe=-.27,Xn=-ia.across[0],$s=ia.risers.map(e=>r1-e),bn=71.7,Tn=123;function un(e,o){return o<Xn?oe*$s.filter(t=>e>t).length/$s.length:oe*Oe((e-Yn)/ia.end,0,1)}function x2(e,o){const[t,n]=Co(e,o);return t>=bn&&t<=Tn&&Math.abs(n)<=.95?un(t,n):t>=94.6&&t<=96.6&&n>=-2&&n<-.95?oe:v2(e,o)}function b2(e,o){const[t,n]=Co(e,o);return t>=64&&t<=Tn+.25&&Math.abs(n)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&n>-1.76&&n<0||w2(e,o)}function Sa(e,o){const[t,n]=be(e,o);return{x:t,z:n}}const y2=[[26,-.45,1.5],[29.7,-.45,1.5]],ks=Q0(Sn.center,Sn.forward),ms=(e,o)=>et(ks,e,o),Ir=(e,o)=>x0(ks,e,o),{beds:M2,openings:z2,doorway:ka,paving:Ha}=gi,$a=[...Ha.sections,...y2],En=$a.slice(1).flatMap(([e,o,t],n)=>{const[s,a,c]=$a[n];return s<e?[{a:s,b:e,l:a,r:o,t:c,s:t}]:[]});function Gc(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,n]=Ir(e,o),s=.23;if(t<-7.6||t>$a.at(-1)[0]-s)return!1;if(t<.35)return Math.abs(n)<Sn.opening/2-s;const a=En.find(h=>t<=h.b),c=(t-a.a)/(a.b-a.a);return n>a.l+(a.r-a.l)*c+s&&n<a.t+(a.s-a.t)*c-s}const Tr=z2.map(e=>{const[o,t]=e.facade,n=t[0]-o[0],s=t[1]-o[1],a=Q0(o,[n,s]);return{...e,frame:a,mid:Math.hypot(n,s)*e.at}}),Be=Q0([...re.origin],[...re.along]),Ge=re.end,Zn=[0,10,18,20.78,22.212226,23.61,29.5,Ge],Mo=e=>-.88552083*Math.max(0,(e-29.5)/(Ge-29.5)),ns=(e,o=0)=>et(Be,e,o+Mo(e)),Pa=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(re.gate-re.ramp.end)/13.2];function pe(e){const o=Math.max(1,Zn.findIndex(t=>t>=e));return Pa[o-1]+(Pa[o]-Pa[o-1])*(e-Zn[o-1])/(Zn[o]-Zn[o-1])}function fa(e,o){const[t,n]=x0(Be,e,o);return[t,n-Mo(t)]}function S2(e,o){const[t,n]=fa(e,o);if(Math.abs(t-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(t>=-1e-7&&t<=Ge&&Math.abs(n)<=1)return pe(t)}function k2(e,o){const[t,n]=fa(e,o);if(!(t<-.5||t>Ge||Math.abs(n)>1.5))return Math.abs(t-22.212226)<.77&&n<-.74?!0:t>=-1e-7&&Math.abs(n)<(t>Ge-.45?.61:.77)}const P2=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,n])=>[[e,t],[o,t],[o,n],[e,n]].map(([s,a])=>et(Be,s,a)));function A2(e,o){const[t,n]=x0(Be,e,o);return t>11&&t<34.6&&n>-4.2&&n<5.4}const I2=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,n,s])=>{const[a,c]=ns(Number(o));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:a,z:c,yaw:Number(t),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),T2=[{s:11.45,c:-2.34,y:2.29,nx:-Be.ax,nz:-Be.az},{s:26.68,c:1.04,y:2.03,nx:-Be.cx,nz:-Be.cz}].map(({s:e,c:o,y:t,nx:n,nz:s})=>{const[a,c]=et(Be,e,o);return{x:a,y:t,z:c,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),Kn={x0:-186,x1:-117,z0:10,z1:126},E2={x0:-250,x1:-100,z0:-20,z1:140},C2=36.4552,q2=-5.05,[D2,_2]=ms(-1.45,0),[G2,R2]=ms(12,.14),pc=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...I2,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Sa(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Sa(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Sa(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:D2,z:_2,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:G2,z:R2,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function W2(e){if(!e)return null;const o=e.toUpperCase();return pc.find(t=>t.id===o)??null}const Ts={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},y1={grain:.019,halo:.032,fringe:0,distort:.103},Rc={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function L2(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),n=s=>{const a=e.get(s);return a?Number(a):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in Ts?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:n("w"),h:n("h"),debug:e.get("debug")}}const jn=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function M1(){const e=new Mi(new Uint16Array(4),1,1,1);return e.format=ac,e.type=ca,e.needsUpdate=!0,e}const F0={uTime:{value:0},uSunDir:{value:new Q(0,1,0)},uSunColor:{value:new z0(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new z0(.8,.6,.4)},uSkyZenith:{value:new z0(.1,.2,.4)},uSkyMid:{value:new z0(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new z0(1,.5,.2)},uSkyGround:{value:new z0(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:M1()},uProbeB:{value:M1()},uProbeC:{value:M1()},uProbeD:{value:M1()},uProbeOrigin:{value:new Q(0,0,0)},uProbeSize:{value:new Q(1,1,1)},uProbeOn:{value:0},uPcss:{value:new lo(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new lo(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new lo(0,0,-100,1))},uGroundBounce:{value:new z0(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new lo(0,0,0,0))},uSkyWarm:{value:0}},mc=new Ro;mc.setAttribute("position",new we([-1,-1,0,3,-1,0,-1,3,0],3));mc.setAttribute("uv",new we([0,0,2,0,0,2],2));const j2="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",w1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,F2=new zi(-1,1,1,-1,0,1),Er=new cc,vc=new U0(mc,void 0);vc.frustumCulled=!1;Er.add(vc);function Yo(e,o,t={}){return new rc({vertexShader:j2,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Xo(e,o,t){vc.material=o,e.setRenderTarget(t),e.render(Er,F2)}function as(e,o,t={}){return new mr(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:ca,format:ac,minFilter:h1,magFilter:h1,depthBuffer:!1,generateMipmaps:!1,...t})}const B2=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${w1}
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
}`,N2=`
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
}`;class V2{constructor(o,t){Xt(this,"rt");Xt(this,"tmp");Xt(this,"gtao");Xt(this,"blur");Xt(this,"frame",0);this.rt=as(o,t,{type:Ba}),this.tmp=as(o,t,{type:Ba}),this.gtao=Yo(B2,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Ve},uProj:{value:new Ve},uRes:{value:new De(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Yo(N2,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new De(1/o,1/t)},uProjInv:{value:new Ve}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,n,s){const a=this.gtao.uniforms;a.tDepth.value=n,a.tG.value=s,a.uProjInv.value.copy(t.projectionMatrixInverse),a.uProj.value.copy(t.projectionMatrix),a.uFrame.value=this.frame++%16,Xo(o,this.gtao,this.tmp);const c=this.blur.uniforms;c.tAO.value=this.tmp.texture,c.tDepth.value=n,c.uProjInv.value.copy(t.projectionMatrixInverse),Xo(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const U2=`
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
}`,H2=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class $2{constructor(o,t){Xt(this,"down",[]);Xt(this,"up",[]);Xt(this,"downMat");Xt(this,"upMat");Xt(this,"levels",5);this.downMat=Yo(U2,{tSrc:{value:null},uTexel:{value:new De},uClamp:{value:40}}),this.upMat=Yo(H2,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new De},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(as(o/s,t/s)),this.up.push(as(o/s,t/s))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,n,s){let a=t,c=n,h=s;for(let g=0;g<this.levels;g++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/c,1/h),Xo(o,this.downMat,this.down[g]),a=this.down[g].texture,c=this.down[g].width,h=this.down[g].height;let u=this.down[this.levels-1].texture,l=this.down[this.levels-1].width,p=this.down[this.levels-1].height;for(let g=this.levels-1;g>=0;g--)this.upMat.uniforms.tLow.value=u,this.upMat.uniforms.tHigh.value=this.down[g].texture,this.upMat.uniforms.uTexel.value.set(1/l,1/p),this.upMat.uniforms.uMix.value=g===this.levels-1?0:.85,Xo(o,this.upMat,this.up[g]),u=this.up[g].texture,l=this.up[g].width,p=this.up[g].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const O2=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${w1}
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
}`,Y2=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${w1}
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
}`,X2=`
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
}`;class Z2{constructor(o,t){Xt(this,"merged");Xt(this,"ldr");Xt(this,"fxaa");Xt(this,"merge");Xt(this,"comp");this.merged=as(o,t,{generateMipmaps:!0,minFilter:Si}),this.ldr=as(o,t,{type:Ba}),this.fxaa=Yo(X2,{tSrc:{value:null},uRes:{value:new De(o,t)}}),this.merge=Yo(O2,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new De(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new lo(0,0,0,0)},uGRes:{value:new De(o,t)}}),this.comp=Yo(Y2,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new De(o,t)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:y1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:y1.halo},uFringe:{value:y1.fringe},uDistort:{value:y1.distort},uAutoExp:{value:1},uSunUV:{value:new Q},uSunCol:{value:new z0},uFlare:{value:1},uGlare:{value:new Q},uWarm:F0.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,n,s){this.merge.uniforms.uHazeCol.value.set(o,t,n,s)}mergeInputs(o,t,n,s,a,c,h,u,l){const p=this.merge.uniforms;p.tDepth.value=h??null,u&&(p.uNear.value=u.near,p.uFar.value=u.far),l&&p.uShaftRes.value.copy(l),p.tColor.value=t,p.tG.value=n,p.tAO.value=s,p.tShaft.value=a,p.tSSR.value=c,p.uAO.value=s?1:0,p.uShaft.value=a?1:0,p.uSSR.value=c?1:0,Xo(o,this.merge,this.merged)}finish(o,t,n,s,a){const c=this.comp.uniforms;c.uSunUV.value.copy(a.sunUV),c.uSunCol.value.copy(a.sunCol),c.uFlare.value=a.flare,a.glare?c.uGlare.value.copy(a.glare):c.uGlare.value.set(0,0,0),c.tHdr.value=t,c.tBloom.value=n,c.tExp.value=s,c.tG.value=a.gbuf,c.uCourt.value=a.court,c.uEV.value=a.ev,c.uBodycam.value=a.bodycam,c.uSharp.value=a.sharp,c.uGrain.value=a.grain,c.uTime.value=a.time,c.uTone.value=a.tone,c.uAutoExp.value=a.auto?1:0,Xo(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Xo(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const K2=`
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
}`;class J2{constructor(){Xt(this,"a",as(1,1));Xt(this,"b",as(1,1));Xt(this,"mat");Xt(this,"first",1);this.mat=Yo(K2,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new De(1,1)}})}get texture(){return this.a.texture}render(o,t,n,s,a,c){const h=this.mat.uniforms;h.tColor.value=t,h.tG.value=c,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(a,.1),h.uFirst.value=this.first,h.uSize.value.set(n,s),this.first=0,Xo(o,this.mat,this.b);const u=this.a;this.a=this.b,this.b=u}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Ae={segments:24,rectangles:8,mats:4,air:4};function Cn(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function cn(e){return{value:Array.from({length:e},()=>new lo(0,0,0,0))}}function z1(e,o){const t=new Map;for(const n of e){if(!n.id||t.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);t.set(n.id,n)}return t}function Q2(e){const o=z1(e,"section"),t=new Map;let n=0,s=0,a=0;for(const x of o.values()){t.set(x.id,z1(x.lanes,x.id+" lane")),z1(x.rectangles,x.id+" rectangle"),z1(x.mats,x.id+" mat");for(const v of x.lanes){if(v.pts.length<2)throw Error(`Empty lane ${x.id}/${v.id}`);n+=v.pts.length-1}s+=x.rectangles.length,a+=x.mats.length}Cn("lane segments",n,Ae.segments),Cn("rectangles",s,Ae.rectangles),Cn("mats",a,Ae.mats);const c=cn(Ae.segments),h=cn(Ae.segments),u=cn(Ae.rectangles),l=cn(Ae.rectangles),p=cn(Ae.rectangles),g=cn(Ae.mats),f={value:new lo(0,0,0,0)};let r=0,i=0,d=0;for(const x of o.values()){const v=t.get(x.id);for(const m of[...v.keys()].sort()){const y=v.get(m);let k=0;for(let M=1;M<y.pts.length;M++){const[z,b]=y.pts[M-1],[S,E]=y.pts[M],q=Math.hypot(S-z,E-b);if(!(q>0&&Number.isFinite(q)&&y.hw>0))throw Error(`Invalid segment ${x.id}/${m}/${M-1}`);c.value[r].set(z,b,S,E),h.value[r++].set(y.hw,y.front,k,y.kind),k+=q}}for(const m of x.rectangles)u.value[i].set(m.f.ox,m.f.oz,m.f.ax,m.f.az),l.value[i].set(m.a0,m.a1,m.c0,m.c1),p.value[i++].set(m.kind,m.y,0,0);for(const m of x.mats)g.value[d].set(m.x,m.z,m.along,m.angle),f.value.setComponent(d++,m.across)}function w(x,v,m){var k,M;const y=(M=(k=t.get(x))==null?void 0:k.get(v))==null?void 0:M.pts;if(!(y!=null&&y[m])||!y[m+1])throw Error(`Missing paving axis ${x}/${v}/${m}`);return{value:new lo(...y[m],...y[m+1])}}return{segment:w,uniforms:{uLaneA:c,uLaneB:h,uRectA:u,uRectB:l,uRectC:p,uMatA:g,uMatAcross:f}}}const tl=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${Ae.air}]; uniform vec4 uAirB[${Ae.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${w1}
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
}`;class el{constructor(o,t,n,s){Xt(this,"rt");Xt(this,"mat");Xt(this,"frame",0);Xt(this,"invVP",new Ve);Cn("shaft air boxes",s.length,Ae.air),this.rt=as(o,t);const a=Array.from({length:Ae.air},()=>new lo),c=Array.from({length:Ae.air},()=>new lo);s.forEach((h,u)=>{a[u].set(h.cx,h.cz,h.halfLen,h.halfWidth),c[u].set(h.ax,h.az,h.density,h.height)}),this.mat=Yo(tl,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Ve},uCam:{value:new Q},uSunDir:{value:new Q},uSunColor:{value:new z0},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:c}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,a,c){const h=s.shadow.map;if(!h)return!1;const u=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),u.tDepth.value=n,u.tShadow.value=h.texture,u.uShadowMat.value.copy(s.shadow.matrix),u.uCam.value.copy(t.position),u.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),u.uSunColor.value.copy(a),u.uFrame.value=this.frame++%32,u.uTime.value=performance.now()/1e3,u.uNear.value=t.near,u.uFar.value=t.far,u.uGain.value=c,u.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,Xo(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const ol=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${w1}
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
}`;class sl{constructor(o,t,n){Xt(this,"rt");Xt(this,"mat");Xt(this,"frame",0);this.rt=as(o,t),this.mat=Yo(ol,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Ve},uProjInv:{value:new Ve},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,a){const c=this.mat.uniforms;c.tColor.value=n,c.tDepth.value=s,c.tG.value=a,c.uProj.value.copy(t.projectionMatrix),c.uProjInv.value.copy(t.projectionMatrixInverse),c.uFrame.value=this.frame++%16,Xo(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const nl=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class al{constructor(o,t){Xt(this,"renderer");Xt(this,"sceneRT");Xt(this,"width",2);Xt(this,"height",2);Xt(this,"preset",Ts.balanced);Xt(this,"caps");Xt(this,"ao",null);Xt(this,"shafts",null);Xt(this,"ssr",null);Xt(this,"bloom");Xt(this,"exposure",new J2);Xt(this,"comp");Xt(this,"debugMat",Yo(nl,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Xt(this,"airs",[]);Xt(this,"sun",null);Xt(this,"sunColor",new z0(1,1,1));Xt(this,"shaftGain",1);Xt(this,"flare",1);Xt(this,"glareWorld",null);Xt(this,"glareAmt",0);Xt(this,"glareV",new Q);Xt(this,"hazeDensity",.03);Xt(this,"hazeScale",1.1);Xt(this,"preRender",[]);Xt(this,"debug",null);Xt(this,"fixedExposure",null);Xt(this,"viewEV",0);Xt(this,"sunUV",new Q);Xt(this,"sunTmp",new Q);Xt(this,"camera",null);Xt(this,"shaftResV",new De(1,1));this.settings=t;const n=new ki({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=Pi,n.outputColorSpace=Ai,n.shadowMap.enabled=!0,n.shadowMap.type=Ii,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),a=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=F0.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,n,s=1){let a=o*n,c=t*n;const h=this.preset.maxPixels,u=Math.min(1,Math.sqrt(h/(a*c)))*s;a=Math.max(2,Math.round(a*u)),c=Math.max(2,Math.round(c*u)),!(a===this.width&&c===this.height&&this.sceneRT)&&(this.width=a,this.height=c,this.renderer.setPixelRatio(1),this.renderer.setSize(a,c,!1),this.build())}build(){var l,p,g,f;const o=this.width,t=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(l=this.sceneRT)==null||l.dispose();const a=new Ti(o,t);a.type=Ei,this.sceneRT=new mr(o,t,{type:ca,format:ac,count:2,samples:s,minFilter:h1,magFilter:h1,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const c=r=>[Math.max(2,Math.round(o*r)),Math.max(2,Math.round(t*r))];if((p=this.ao)==null||p.dispose(),this.ao=null,n.gtao!=="off"){const[r,i]=c(n.gtao==="half"?.5:1);this.ao=new V2(r,i)}(g=this.shafts)==null||g.dispose();const[h,u]=c(n.rayScale);if(this.shafts=new el(h,u,n.steps,this.airs),(f=this.ssr)==null||f.dispose(),this.ssr=null,n.ssr!=="off"){const[r,i]=c(n.ssr==="half"?.5:1);this.ssr=new sl(r,i,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new $2(o,t),this.comp?this.comp.resize(o,t):this.comp=new Z2(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,n){const s=this.renderer,a=this.settings();for(const f of this.preRender)f(s,o,t);this.camera=t,F0.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const c=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let l=null;this.ao&&a.ao&&(this.ao.render(s,t,c,u),l=this.ao.rt.texture);let p=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(s,t,c,this.sun,this.sunColor,this.shaftGain)&&(p=this.shafts.rt.texture);let g=null;this.ssr&&a.reflections&&(this.ssr.render(s,t,h,c,u),g=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,h,u,l,p,g,c,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,n,a),s.setRenderTarget(null)}finishFrom(o,t,n){var h;const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const u=this.debugMat.uniforms;let l=o;u.uMode.value=0,this.debug==="ao"&&this.ao?(l=this.ao.rt.texture,u.uMode.value=0):this.debug==="shafts"&&this.shafts?(l=this.shafts.rt.texture,u.uMode.value=2,u.uScale.value=1):this.debug==="g"?(l=this.sceneRT.textures[1],u.uMode.value=2,u.uScale.value=1):this.debug==="depth"?(l=this.sceneRT.depthTexture,u.uMode.value=1):this.debug==="ssr"&&this.ssr?(l=this.ssr.rt.texture,u.uMode.value=2):this.debug==="bloom"?(l=this.bloom.output,u.uMode.value=2,u.uScale.value=1):this.debug==="hdr"&&(l=this.sceneRT.textures[0],u.uMode.value=2,u.uScale.value=.3),u.tSrc.value=l,Xo(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const u=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),l=u.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new Q(0,0,-1).applyQuaternion(this.camera.quaternion).dot(u)>0&&Math.abs(l.x)<.98&&Math.abs(l.y)<.98&&this.sunUV.set(l.x*.5+.5,l.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const u=this.glareWorld.clone().project(this.camera),l=this.glareWorld.clone().sub(this.camera.position),p=new Q(0,0,-1).applyQuaternion(this.camera.quaternion);l.dot(p)>0&&Math.abs(u.x)<.95&&Math.abs(u.y)<.95&&this.glareV.set(u.x*.5+.5,u.y*.5+.5,this.glareAmt)}const a=(h=this.camera)==null?void 0:h.position,c=a&&n.time==="midday"&&n.tone==="filmic"&&this.fixedExposure===null?1-ee.smoothstep(Math.hypot(a.x+151.8,a.z-58.4),3.1,7):0;this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{court:c,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:t.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const n=this.renderer,s=this.settings();for(const g of this.preRender)g(n,o,t);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const a=this.sceneRT.depthTexture,c=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let u=null;this.ao&&s.ao&&(this.ao.render(n,t,a,h),u=this.ao.rt.texture);let l=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,t,a,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let p=null;return this.ssr&&s.reflections&&(this.ssr.render(n,t,c,a,h),p=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,c,h,u,l,p,a,t,this.shaftRes()),this.comp.merged.texture}}const os=Math.PI/180;function cl(e,o,t){const s=e.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*s)%360,c=(357.528+.9856003*s)%360*os,h=(a+1.915*Math.sin(c)+.02*Math.sin(2*c))*os,u=(23.439-4e-7*s)*os,l=Math.asin(Math.sin(u)*Math.sin(h)),p=Math.atan2(Math.cos(u)*Math.sin(h),Math.cos(h)),f=((280.46061837+360.98564736629*s)%360+t)*os-p,r=o*os,i=Math.sin(r)*Math.sin(l)+Math.cos(r)*Math.cos(l)*Math.cos(f),d=Math.asin(i),w=Math.atan2(Math.sin(f),Math.cos(f)*Math.sin(r)-Math.tan(l)*Math.cos(r))+Math.PI;return{elevation:d/os,azimuth:(w/os%360+360)%360}}function rl(e){const o=e.elevation*os,t=e.azimuth*os;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function il(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*os)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(c=>Math.exp(-c*t)),a=Math.max(...s);return[s[0]/a,s[1]/a,s[2]/a]}const ll={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},yn={el:NaN,az:NaN},qs={el:NaN,az:NaN};function Wc(e){const o=ll[e],t=cl(new Date(o.when),C2,q2);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(qs.el)&&Number.isFinite(qs.az)&&(t.elevation=qs.el,t.azimuth=qs.az),Number.isFinite(yn.el)&&(t.elevation=yn.el),Number.isFinite(yn.az)&&(t.azimuth=yn.az);const n=rl(t),s=new Q(n[0],n[1],n[2]).normalize(),a=il(e==="golden"?Math.min(t.elevation,F0.uSkyWarm.value>0?5.5:8.5):t.elevation),c=new z0(a[0],a[1],a[2]);return F0.uSunDir.value.copy(s),F0.uSunColor.value.copy(c),F0.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),F0.uSkyHorizon.value.setRGB(...o.horizon),F0.uSkyMid.value.setRGB(...o.mid),F0.uSkyZenith.value.setRGB(...o.zenith),F0.uSkyGlow.value.setRGB(...o.glow),F0.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:s,colour:c}}const hl=`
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
}`,fl=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Lc=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${hl}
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
}`;function jc(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const n=e?Lc:Lc.replace("layout(location = 1) out highp vec4 gNormal;","");return new rc({vertexShader:fl,fragmentShader:n,defines:t,uniforms:{uSunDir:F0.uSunDir,uSunColor:F0.uSunColor,uSkyHorizon:F0.uSkyHorizon,uSkyMid:F0.uSkyMid,uSkyGain:e?F0.uSkyGain:{value:1},uExpTex:F0.uExpTex,uSkyZenith:F0.uSkyZenith,uSkyGlow:F0.uSkyGlow,uSkyGround:F0.uSkyGround,uSkyWarm:F0.uSkyWarm,uDisc:{value:60}},side:_i,depthWrite:!1,depthTest:!1,toneMapped:!1})}class dl{constructor(o){Xt(this,"dome");Xt(this,"cubeRT");Xt(this,"cubeCam");Xt(this,"capScene",new cc);Xt(this,"pmrem");Xt(this,"envRT",null);this.renderer=o;const t=new jo(1,3);this.dome=new U0(t,jc(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new U0(t,jc(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new Ci(128,{type:ca,generateMipmaps:!1}),this.cubeCam=new qi(.1,10,this.cubeRT),this.pmrem=new Di(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class L0{constructor(){Xt(this,"pos",[]);Xt(this,"nor",[]);Xt(this,"uv",[]);Xt(this,"idx",[]);Xt(this,"seeds",[]);Xt(this,"seed",0);Xt(this,"extra",{});Xt(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,n,s,a){const c=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const u=this.extraSize[h],l=a&&a[h]?a[h]:new Array(u).fill(0);for(let p=0;p<u;p++)this.extra[h].push(l[p])}return c}tri(o,t,n){this.idx.push(o,t,n)}quad(o,t,n,s,a=0,c=0,h){const u=Dn(o,t,s),l=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),p=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),g=this.vertex(o,u,a,c,h),f=this.vertex(t,u,a+l,c,h),r=this.vertex(n,u,a+l,c+p,h),i=this.vertex(s,u,a,c+p,h);this.tri(g,f,r),this.tri(g,r,i)}quadUV(o,t,n,s,a,c,h,u){const l=Dn(o,t,s),p=this.vertex(o,l,a[0],a[1]),g=this.vertex(t,l,c[0],c[1]),f=this.vertex(n,l,h[0],h[1]),r=this.vertex(s,l,u[0],u[1]);this.tri(p,g,f),this.tri(p,f,r)}box(o,t,n,s,a,c){this.quad([o,t,c],[s,t,c],[s,a,c],[o,a,c],o,t),this.quad([s,t,n],[o,t,n],[o,a,n],[s,a,n],-s,t),this.quad([s,t,c],[s,t,n],[s,a,n],[s,a,c],c,t),this.quad([o,t,n],[o,t,c],[o,a,c],[o,a,n],-n,t),this.quad([o,a,c],[s,a,c],[s,a,n],[o,a,n],o,-c),this.quad([o,t,n],[s,t,n],[s,t,c],[o,t,c],o,n)}obox(o,t,n,s,a,c,h,u){const l=-s,p=n,g=a/2,f=c/2,r=(m,y)=>[o+n*m+l*y,t+s*m+p*y],i=r(-g,-f),d=r(g,-f),w=r(g,f),x=r(-g,f),v=(m,y)=>this.quad([m[0],h,m[1]],[y[0],h,y[1]],[y[0],u,y[1]],[m[0],u,m[1]],0,h);v(d,i),v(w,d),v(x,w),v(i,x),this.quad([i[0],u,i[1]],[x[0],u,x[1]],[w[0],u,w[1]],[d[0],u,d[1]],0,0)}horizontal(o,t,n=!0,s,a=[]){const c=[...o];for(const f of a)c.push(...f);const h=o.map(f=>new De(f[0],f[1])),u=a.map(f=>f.map(r=>new De(r[0],r[1]))),l=v1.triangulateShape(h,u),p=n?[0,1,0]:[0,-1,0],g=this.vertexCount;for(const f of c){const r=s?s(f[0],f[1]):[f[0],f[1]];this.vertex([f[0],t,f[1]],p,r[0],r[1])}for(const f of l){const r=c[f[0]],i=c[f[1]],d=c[f[2]];(i[0]-r[0])*(d[1]-r[1])-(i[1]-r[1])*(d[0]-r[0])<0===n?this.tri(g+f[0],g+f[1],g+f[2]):this.tri(g+f[0],g+f[2],g+f[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+t)}build(){const o=new Ro;o.setAttribute("position",new we(this.pos,3)),o.setAttribute("normal",new we(this.nor,3)),o.setAttribute("uv",new we(this.uv,2)),o.setAttribute("aSeed",new we(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new we(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new vr(this.idx,1):new gr(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function Dn(e,o,t){const n=o[0]-e[0],s=o[1]-e[1],a=o[2]-e[2],c=t[0]-e[0],h=t[1]-e[1],u=t[2]-e[2];let l=s*u-a*h,p=a*c-n*u,g=n*h-s*c;const f=Math.hypot(l,p,g)||1;return l/=f,p/=f,g/=f,[l,p,g]}const ul=`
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
`,pl=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,ml=`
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
    vec2 footPos = vec2(${no.foot.join(",")});
    vec2 climb = normalize(vec2(${no.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${no.foot.join(",")});
      vec2 up = normalize(vec2(${no.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${sn.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${sn.axis.along.join(",")}));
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
`;function T0(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new Gi({...o,clearcoat:1}):new Ri(o);return t.shadowSide=Wo,t.onBeforeCompile=n=>{if(n.uniforms.uTime=F0.uTime,n.uniforms.uWind=F0.uWind,n.uniforms.uSunDir=F0.uSunDir,n.uniforms.uSunColor=F0.uSunColor,n.uniforms.uBounce=F0.uBounce,n.uniforms.uProbeOn=F0.uProbeOn,n.uniforms.uProbeA=F0.uProbeA,n.uniforms.uProbeB=F0.uProbeB,n.uniforms.uProbeC=F0.uProbeC,n.uniforms.uProbeD=F0.uProbeD,n.uniforms.uProbeOrigin=F0.uProbeOrigin,n.uniforms.uProbeSize=F0.uProbeSize,n.uniforms.uPcss=F0.uPcss,n.uniforms.uFlash=F0.uFlash,n.uniforms.uCoverA=F0.uCoverA,n.uniforms.uCoverB=F0.uCoverB,n.uniforms.uGroundBounce=F0.uGroundBounce,n.uniforms.uSkyWarm=F0.uSkyWarm,e.uniforms)for(const l of Object.keys(e.uniforms))n.uniforms[l]=e.uniforms[l];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${pl}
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
${ul}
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
      #endif`);const c=e.key==="stucco"||e.key==="stuccoWarm"?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",u=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+ml;s=s.replace("#include <lights_fragment_maps>",c?`#define ${c}
`+u:u),s=s.replace("#include <opaque_fragment>",`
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=s},t.customProgramCacheKey=()=>e.key,t}function a0(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Bs(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function P(e,o,t){return o+(t-o)*e()}function D0(e,o,t){const[n,s]=be(e,o);return new Q(n,t,s)}const ge=e=>[e.x,e.y,e.z];function zt(e,o,t,n,s=n,a=6){const c=t.clone().sub(o).normalize(),h=c.clone().cross(Math.abs(c.y)>.9?new Q(1,0,0):new Q(0,1,0)).normalize(),u=c.clone().cross(h),l=p=>h.clone().multiplyScalar(Math.cos(p*2*Math.PI/a)).addScaledVector(u,Math.sin(p*2*Math.PI/a));for(let p=0;p<a;p++){const g=l(p),f=l(p+1);if(a>=6&&n>=.01)for(const[r,i,d]of[[o,n,-1],[t,s,1]]){const w=ge(c.clone().multiplyScalar(d)),x=e.vertex(ge(r),w,0,0),v=m=>e.vertex(ge(r.clone().addScaledVector(m,i)),w,m.dot(h)*i,m.dot(u)*i);e.tri(x,v(d>0?g:f),v(d>0?f:g))}e.quad(ge(o.clone().addScaledVector(g,n)),ge(o.clone().addScaledVector(f,n)),ge(t.clone().addScaledVector(f,s)),ge(t.clone().addScaledVector(g,s)))}}const bs=(e,o,t)=>new Q(o*Math.cos(e),t,o*Math.sin(e));function da(e,o,t,n){function s(u,l,p){t(u,l,.005,.0015,3);const g=e()*.5;for(let f=0;f<11;f++){const r=f*2.4+l.x*.9,i=f%2===0||o>=.75,d=.06+e()*.085,w=.023+e()*.025,x=.035+e()*.086,v=.045+e()*.075,m=g+.18*e();i&&n(u.clone().lerp(l,f/10),r,d,w,x,v,m)}if(p&&e()<.34)for(let f=0;f<6;f++)n(l,f*1.047,.044,.03,.055+e()*.029,.025,p)}function a(u,l,p,g,f=0){for(let r=0;r<8;r++){const i=r*2.4+l,d=u.clone().add(bs(i,g*.58,p*(.34+e()*.31)));t(u,d,.017,.006,5);for(let w=0;w<5;w++){const x=i+w*.91-1.82,v=d.clone().add(bs(x,g*(.34+e()*.45),p*(.08+e()*.35)));s(d,v,f)}}}function c(u,l,p,g){t(u,l,.026,.017),t(l,p,.018,.009);for(let f=0;f<8;f++){const r=p.clone().lerp(l,e()**2),i=r.clone().add(bs(2.4*f,.19+e()*.24,e()*.45-.12));t(r,i,.009,.004,4);for(let d=0;d<4;d++)s(i,i.clone().add(bs(d*1.57,.12+e()*.15,e()*.43-.22)),g)}}function h(u,l,p){t(u,l,.133,.085,9);for(const g of p)t(l,g,.078,.051,9);for(let g=0;g<13;g++){const f=p[g%p.length],r=f.clone().add(bs(g*2.4,.23+e()*.23,.04+e()*.2)),i=r.clone().add(bs(g*2.4+.38,.39+e()*.64,.11+e()*.84));t(f,r,.042,.03),t(r,i,.03,.013);for(let d=0;d<12;d++){const w=i.clone().add(bs(d*2.4,.52,e()*.83-.31));t(i,w,.014,.004,4);for(let x=0;x<6;x++)s(w,w.clone().add(bs(x,.28,e()*.55-.26)),0)}}}return{climber:c,shrub:a,tree:h}}const Fc=new Q(0,1,0),S1=(e,o,t)=>new Q(o*Math.cos(e),t,o*Math.sin(e));function vl(e,o){const t=new fo;t.name="W1-planting";let n=a0(3090);const s=new L0,a=new L0,c=new L0;function h(w,x,v,m,y,k,M,z=2){const b=S1(x+Math.PI/2,1,0),S=S1(x,v,y);s.seed=M;const E=b.clone().multiplyScalar(8e-4);let q=[w.clone().sub(E),w,w.clone().add(E)];for(let C=1;C<=z;C++){const T=C/z,A=w.clone().addScaledVector(S,T).addScaledVector(Fc,-k*T*T),I=m*(.035+.965*Math.sin(T*Math.PI)**.64),G=A.clone().addScaledVector(Fc,-.24*I),L=[G.clone().addScaledVector(b,-I),A,G.clone().addScaledVector(b,I)];for(let D=0;D<2;D++)s.quadUV(ge(q[D]),ge(L[D]),ge(L[D+1]),ge(q[D+1]),[D/2,(C-1)/z],[D/2,T],[(D+1)/2,T],[(D+1)/2,(C-1)/z]);q=L}}const{climber:u,shrub:l,tree:p}=da(()=>n(),o,(w,x,v,m,y)=>{if(zt(a,w,x,Math.max(v,.007),Math.max(m,.0035),y),y===5&&w.y<.69)for(let k=1;k<=6;k++)h(w.clone().lerp(x,k/7),k*2.4+x.z,.118,.052,.095,.064,.29)},(w,x,v,m,y,k,M)=>{const z=M>.7?.93:w.y>1.55?1.57:1.17;h(w,x,v*z,m*z,y,k*z,M)});for(let w=11.82;w<25.6;w+=.245+n()*.1)l(D0(w,-1.31,.678),w,.59+.19*n(),.22);n=a0(4094428816);for(const[w,x,v]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const m=D0(w,-1.76,.67);for(let y=-2;y<=2;y++){const k=m.clone().lerp(D0(w+y*.38,-1.68,.69+x),.62),M=D0(w+y*.43,-1.73+n()*.14,.67+x+n()*.37);u(m,k,M,v)}}n=a0(3092);for(let w=-3;w<=3;w++)u(D0(28.25,-1.76,.68),D0(28.25+w*.18,-1.8,1.46),D0(28.25+w*.41,-1.69,1.87+.17*n()),.91);n=a0(3685289768);for(const w of[19.13,23.93,24.33]){const x=D0(w,-1.4,1.43+n()*.35);zt(a,D0(w+.09,-1.39,.67),x,.038,.023);for(let v=0;v<23;v++)h(x,v*2.4,.3+n()*.25,.078,.26+n()*.48,.14+v*.04,.735,8)}n=a0(687629809);const g=D0(7.5,-2.03,2.36);zt(c,D0(7.26,-1.85,1.37),g,.165,.121,9);for(let w=0;w<17;w++){const x=w*2.4,v=g.clone().add(S1(x,.48,.71-w*.056));zt(a,g,v,.026,.015);for(let m=-8;m<=8;m++)h(v,x+m*.123,.69-.003*m*m,.047,.75-w*.044,.25+n()*.31,.33+n()*.29,4)}n=a0(2770714907);for(let w=6.57;w<8.82;w+=.31)l(D0(w,-1.3,1.38),w,.19,.24,.81);n=a0(724199201);const f=D0(11.84,-1.65,1.31);zt(c,D0(11.82,-1.54,.684),f,.14,.109,9);for(let w=0;w<19;w++){const x=w*2.4,v=.63+.15*n(),m=.95-.032*w;let y=f;for(let k=1;k<=20;k++){const M=k/20,z=f.clone().add(S1(x,v*M,m*M-.38*M*M));if(zt(a,y,z,.009,.007,3),k>=3)for(const b of[-1,1])h(z,x+b*1.12,.176*Math.sin(M*2.99),.011,.088,.045,.24);y=z}}n=a0(1164211280);for(const w of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])l(D0(w,-1.53,.68),w,(w<14?1.51:.91)+.39*n(),.35,w<13?.81:.91);n=a0(3090);for(const w of[12.03,12.57,13.07,13.62,14.07])l(D0(w,-1.43,.68),w,1.39+n()*.38,.29);n=a0(1925033327);const r=D0(13.43,2.26,2.57);p(D0(13.75,2.33,0),r,[D0(13.04,2.37,3.15),D0(13.79,2.13,2.96),D0(13.39,1.76,3.34)]);const i=T0({key:"W1-garden",translucency:!0,surface:`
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
}`});i.side=Wo;const d=new U0(s.build(),i);d.name="W1-garden",d.castShadow=d.receiveShadow=!0,t.add(d);for(const[w,x,v]of[["W1-bark",a,e.bark],["W1-palmBark",c,e.palmBark]]){const m=new U0(x.build(),v);m.name=w,m.castShadow=m.receiveShadow=!0,t.add(m)}return t.userData.dispose=()=>{t.removeFromParent();for(const w of t.children)w instanceof U0&&w.geometry.dispose();i.dispose()},t}const Z1=Q0(be(0,0),[22.77,45.73]),Js=(e,o=0)=>et(Z1,e,-o);function Ps(e,o){const[t,n]=x0(Z1,e,o);return[t,-n]}const As=e=>.85-.04*Oe((e-2)/42,0,1),ws=[1.35,2.8],_n=ws[0]-.38,K1=e=>{const o=Oe((1.56-e)/.56,0,1);return ws[0]-(ws[0]-_n)*o*o},Cr=(e,o)=>pe(e)-.39*Oe((o-1)/4.3,0,1);function gl(e,o){const[t,n]=Ps(e,o);if(!(t<-2||t>53||n<-2.4||n>10.5)){if(t>44){const[s,a]=fa(e,o);if(s>=K1(a)&&s<=ws[1]&&a>=1&&a<=5.3)return Cr(s,a);if(s<=0&&Math.abs(a)<=1)return As(t)}if(n<=1.85||Co(e,o)[0]<=2&&t<2)return As(t)}}function wl(e,o){const[t,n]=Ps(e,o);if(t<-1.45||t>53||n<-1.83||n>10.5)return!1;if(t<47.75&&n<1.72)return!0;if(t<2){const[c,h]=Co(e,o);return c<2.35&&Math.abs(h)<.77}if(t<44)return!1;const[s,a]=fa(e,o);return s<=.05&&Math.abs(a)<.76||s>K1(a)+.2&&s<ws[1]-.2&&a>.65&&a<5.05}const ds=.5,Ns=6.19;function xl(e,o){const t=[],n=([I,G],L)=>[I,L,G],s=(I,G,L)=>n(et(e,I,G),L),a=(I,G,L)=>n(et(o,I,G),L),c=ss.steps.width/2,h=ss.steps.risers[0],u=ss.steps.end,l=vn.planter.ring,p=l.reduce((I,G,L)=>G[1]>l[I][1]?L:I,0),g=l.slice(p+1).map(I=>n(I,0)),f=g[0],r=g[g.length-1],i=s(h,-c,0),d=s(u,-c,ds),w=s(Ns,-c,ds),x=s(Ns,c,ds),v=a(ne.end,ne.across[1],ds),m=a(ne.end,1.05,ds),y=[-139.4,ds,99.8],k=[-141.1,0,99.8],M=s(Ns+1.6,-c,0),z=(I,G,L,D)=>t.push([I,G,L],[I,L,D]);z(i,d,y,r);for(let I=1;I<g.length;I++)t.push([g[I],y,g[I-1]]);t.push([f,y,m]),z(d,w,k,y),t.push([w,M,k],[k,m,y]);const b=n(ns(Ge,-1),pe(Ge)),S=34.18,E=n(ns(S,-1),pe(S)),q=n(ns(S,-1.45),0);t.push([k,b,m],[k,q,b],[b,q,E]),z(f,m,v,a(.62,ne.across[1],0));const C=s(u,c,ds),T=s(Ns,1.6,0);z(d,C,x,w),z(w,x,s(Ns+1.6,c,0),M),z(C,x,T,s(h,c,0)),t.push([x,T,s(Ns+1.6,c,0)]);const A=t.map(([I,G,L])=>{const D=G[0]-I[0],_=G[2]-I[2],F=L[0]-I[0],j=L[2]-I[2],B=D*j-_*F,U=G[1]-I[1],ot=L[1]-I[1],$=(_*ot-U*j)/B,K=(U*F-D*ot)/B,rt=Math.hypot($,1,K),yt=[$/rt,1/rt,K/rt];return{a:I,b:G,c:L,dx:D,dz:_,ex:F,ez:j,det:B,normal:yt}});return{height(I,G){if(!(I<-146||I>-135||G<87||G>102))for(const{a:L,b:D,c:_,dx:F,dz:j,ex:B,ez:U,det:ot}of A){const $=((I-L[0])*U-(G-L[2])*B)/ot,K=((G-L[2])*F-(I-L[0])*j)/ot;if($>=-1e-8&&K>=-1e-8&&$+K<=1+1e-8)return(1-$-K)*L[1]+$*D[1]+K*_[1]}},draw(I){for(const{a:G,b:L,c:D,det:_,normal:F}of A){const j=B=>I.vertex(B,F,B[0],B[2]);I.tri(j(G),j(_<0?L:D),j(_<0?D:L))}}}}const B1=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],bl=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],yl=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Ml=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],qr=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],zl=bl;function Bc(e){const[o,t,n,s]=fc(e);return(a,c,h=0)=>{if(a<o-h||a>n+h||c<t-h||c>s+h)return!1;if(Fe(a,c,e))return!0;if(h>0){for(let u=0,l=e.length-1;u<e.length;l=u++)if(hc(a,c,...e[l],...e[u])<h)return!0}return!1}}function Dr(e){const o=e.water,t=v1.area(o.map(([s,a])=>new De(s,a)));if(!Number.isFinite(t)||!t||o.some(([s,a],c)=>{const[h,u]=o[(c+1)%o.length],[l,p]=o[(c+2)%o.length];return h===s&&u===a||l===s&&p===a}))throw Error("Invalid water outline: "+e.id);const n=t<0?[...o].reverse():o;return{...e,water:n,wet:Bc(n),apron:Bc(e.deck)}}const ua=Dr({id:"north",centre:[-176.66,20.09],water:zl,deck:yl,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),pa=Dr({id:"middle",centre:[-128.57,91.95],water:Ml,deck:qr,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),Sl=ua.wet,kl=pa.wet;function Oa(e,o){return ua.apron(e,o)||pa.apron(e,o)}function _r(e){function o(n,s){e.beginPath();for(const[a,c]of n)e.lineTo(a,c);e.closePath(),e.fillStyle=s,e.fill()}function t(n,s){e.strokeStyle=s,e.lineWidth=n,e.stroke()}return{draw:o,edge:t}}function Pl(e,{deck:o,water:t}){e.save();const{draw:n,edge:s}=_r(e);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(t,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let a=0;a<8;a++)s(.72+a*.03,"#00000e");e.restore()}let Aa;const Gr=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function Rr(){if(Aa)return Aa;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:n,edge:s}=_r(o);for(const[c,h,u,l]of[[0,-189,8,ua],[1024,-141,80,pa]]){if(o.save(),o.beginPath(),o.rect(c,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,c-h*t,-u*t),o.lineJoin="round",!c){const p=xc.surfaces.find(g=>g.id==="north-pool-lawn");n(p.outline,"#004000");for(const g of xc.surfaces)if(g.finish==="crazy-paving"&&g.id!=="north-pool-patio-front-paving"){g.outline&&n(g.outline,"#400000");for(const f of g.lines??[]){o.beginPath();for(const[r,i]of f)o.lineTo(r,i);s(g.width,"#400000")}}}Pl(o,l),o.restore()}const a=new ra(e);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=h1,Aa=a,a}const[Ia,Nc]=Ze.gateway.points,Jn=Q0(Ze.lane.from,[Ze.lane.to[0]-Ze.lane.from[0],Ze.lane.to[1]-Ze.lane.from[1]]),i1=Q0(Ia,[Nc[0]-Ia[0],Nc[1]-Ia[1]]),Wr=-x0(i1,Jn.ox,Jn.oz)[1]/(i1.cx*Jn.ax+i1.cz*Jn.az),Le=Q0(et(Jn,Wr,0),[i1.cx,i1.cz]),B0=Q0(no.foot,[no.toward[0]-no.foot[0],no.toward[1]-no.foot[1]]),J0=.6,oo=no.end,io=no.risers,{foot:Ta,toward:Vc}=ss.steps,x1=Q0(Ta,[Vc[0]-Ta[0],Vc[1]-Ta[1]]),We=Q0(sn.axis.origin,sn.axis.along),J1={id:"elena-south",name:"Calle Elena (south)",pts:pr.find(e=>e.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},To=Q0(ne.foot,[ne.toward[0]-ne.foot[0],ne.toward[1]-ne.foot[1]]),Lr=xl(x1,To),gc=15.8,qn=[-154.45,99.4],Q1=et(To,gc,0),ze=Q0(qn,[Q1[0]-qn[0],Q1[1]-qn[1]]),xo=Math.hypot(Q1[0]-qn[0],Q1[1]-qn[1]),jr={id:"eva-west",name:"Calle Eva",pts:[J1.pts[J1.pts.length-1],ne.foot,et(To,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Fr={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],qn],hw:.85,front:2.3,walk:[0,99],kind:2},_o=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[Ze.lane.from,Ze.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},J1,Fr,jr],f0=Q0(Xe.frame.origin,Xe.frame.along),go=Xe.frame.length,q0=Xe.frame.halfWidth,h0=Xe.level.rise,vs=h0+2.65,$o=.087,p1=.94,an=.94,Gn=Xe.doors.map(e=>{const o=Math.max(e.along,Xe.level.rampLength+an+.26+e.width/2),t=e.width/2+.26+an/2;return{...e,along:o,bays:[o-t,o+t]}});function Ya(e,o,t=0){return Math.abs(o)<=q0+p1-t&&Gn.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-e)<an/2-t))}const k1=On.points.map(([e,o])=>x0(f0,e,o)),Se={a0:go,a1:(k1[0][0]+k1[1][0])/2,hw:Math.abs(k1[0][1]-k1[1][1])/2},Al={a0:-1.6},Ne={a0:Se.a1,a1:Se.a1+5,hw:1.7,path:.95},qe=Q0([-170.75,68.45],[.3,.954]),Do=1.15,ro=7.4,ue=1.45,Fo=J0+2.85,Xa=[-176.66,20.09],Za=[-128.57,91.95],Il=-.16,O0={x0:-185,x1:-168.3,z0:10.6,z1:29.4},ao=[{id:"walk-apron",f:f0,a0:Al.a0,a1:.02,c0:-q0,c1:q0,kind:1,y:0},{id:"walkway",f:f0,a0:0,a1:go,c0:-q0,c1:q0,kind:2,y:h0},{id:"walk-court",f:f0,a0:Se.a0,a1:Se.a1,c0:-Se.hw,c1:Se.hw,kind:2,y:h0},{id:"miguel",f:qe,a0:0,a1:ro,c0:-ue,c1:ue,kind:2,y:J0},{id:"junction",f:Q0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:f0,a0:Ne.a0,a1:Ne.a1-.5,c0:-.95,c1:Ne.path,kind:1,y:h0},{id:"miguel-return",f:ze,a0:-.25,a1:xo,c0:-1.27,c1:1.27,kind:2,y:J0}];function Tl(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:n,risers:s}=Xe.level;return o>t[0]?Math.min(1,e/n)*h0:h0*s.filter(a=>e>=a).length/s.length}function El(e,o){return e<0?0:e>=ne.end?.5+(J0-.5)*Math.min(1,(e-ne.end)/(gc-ne.end)):o>=ne.across[0]&&o<=ne.across[1]?.5*ne.risers.filter(t=>e>=t).length/ne.risers.length:.5*e/ne.end}function Br(e,o){const t=x2(e,o);if(t!==void 0)return t;const n=n2(e,o);if(n!==void 0)return n;const s=S2(e,o);if(s!==void 0)return s;const a=gl(e,o);if(a!==void 0)return a;const[c,h]=x0(f0,e,o);if(c>=0&&c<=go&&Math.abs(h)<=q0)return Tl(c,h);if(Ya(c,h))return h0+$o;if(c>go&&c<=Se.a1&&Math.abs(h)<=Se.hw||c>Se.a1&&c<=Ne.a1+.3&&Math.abs(h)<=Ne.hw+.3)return h0;const[u,l]=x0(x1,e,o);if(u>=0&&u<=ss.steps.end&&Math.abs(l)<=ss.steps.width/2)return ds*ss.steps.risers.filter(m=>u>=m).length/ss.steps.count;const p=Lr.height(e,o);if(p!==void 0)return p;const[g,f]=x0(B0,e,o);if(g>0&&Math.abs(f)<2.2)return g>=oo?J0:f>=no.across[0]?J0*io.filter(m=>g>=m).length/io.length:J0*g/oo;const[r,i]=x0(To,e,o);if(r>=0&&r<gc+1.1&&Math.abs(i)<1.1)return El(r,i);const[d,w]=x0(ze,e,o);if(d>-.5&&d<=xo&&Math.abs(w)<1.4)return J0;const[x,v]=x0(qe,e,o);return x>-1&&x<ro+1&&Math.abs(v)<2||Ws(Fr,e,o).d<2?J0:0}function Ws(e,o,t){let n={d:1/0,s:0,side:0},s=0;for(let a=0;a+1<e.pts.length;a++){const c=e.pts[a],h=e.pts[a+1],u=h[0]-c[0],l=h[1]-c[1],p=Math.hypot(u,l);let g=((o-c[0])*u+(t-c[1])*l)/(p*p);g=Math.max(0,Math.min(1,g));const f=c[0]+u*g,r=c[1]+l*g,i=Math.hypot(o-f,t-r);i<n.d&&(n={d:i,s:s+g*p,side:Math.sign(u*(t-c[1])-l*(o-c[0]))}),s+=p}return n}function vo(e,o,t,n=0){const[s,a]=x0(e.f,o,t);return s>=e.a0-n&&s<=e.a1+n&&a>=e.c0-n&&a<=e.c1+n}function ve(e,o,t,n,s){return[et(e,o,n),et(e,t,n),et(e,t,s),et(e,o,s)]}function Cl(e,o){const t=[];for(let n=0;n+1<e.pts.length;n++){const s=e.pts[n],a=e.pts[n+1],c=a[0]-s[0],h=a[1]-s[1],u=Math.hypot(c,h),l=c/u,p=h/u,g=-p*o,f=l*o,r=.02;if(t.push([[s[0]-l*r+g,s[1]-p*r+f],[a[0]+l*r+g,a[1]+p*r+f],[a[0]+l*r-g,a[1]+p*r-f],[s[0]-l*r-g,s[1]-p*r-f]]),n>0){const i=[];for(let d=0;d<16;d++){const w=d/16*Math.PI*2;i.push([s[0]+Math.cos(w)*o,s[1]+Math.sin(w)*o])}t.push(i)}}return t}function Ke(e,o,t,n){const s=o.map(([a,c,h])=>[a,n??c-t,h]);if(s.some((a,c)=>!(a[1]<o[c][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(s[3],s[2],s[1],s[0]);for(let a=0;a<4;a++){const c=(a+1)%4;e.quad(s[a],s[c],o[c],o[a])}}function Rn(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let g=1;g<=t;g++){const f=o[g-1],r=o[g];for(let i=0;i<4;i++){const d=(i+1)%4;e.quad(f[i],f[d],r[d],r[i])}}const[n,s,a,c]=o[0];e.quad(c,a,s,n);const[h,u,l,p]=o[t];e.quad(h,u,l,p)}function Wn(e,o){Rn(e,o.map(({left:t,right:n,base:s,top:a})=>{if(!(a>s)||t[0]===n[0]&&t[1]===n[1])throw Error("Wall needs positive height and width");return[[t[0],s,t[1]],[t[0],a,t[1]],[n[0],a,n[1]],[n[0],s,n[1]]]}))}function Ka(e,o,t,n,s,a=[]){if(!(n>t))throw Error("Wall needs positive thickness");const c=[s,...a].map((g,f)=>{const r=g[0],i=g.at(-1);i&&r[0]===i[0]&&r[1]===i[1]&&(g=g.slice(0,-1));const d=Io(g);if(!d)throw Error("Empty wall contour");return d>0==(f===0)?g:[...g].reverse()}),h=([g,f],r)=>{const[i,d]=et(o,g,r);return[i,f,d]},u=c.map(g=>g.map(([f,r])=>new De(f,r))),l=v1.triangulateShape(u[0],u.slice(1)),p=c.flat();for(const g of[-1,1]){const f=e.vertexCount,r=[o.cx*g,0,o.cz*g];for(const i of p)e.vertex(h(i,g<0?t:n),r,...i);for(const[i,d,w]of l)g>0?e.tri(f+i,f+d,f+w):e.tri(f+i,f+w,f+d)}for(const g of c)g.forEach((f,r)=>{const i=g[(r+1)%g.length];e.quad(h(f,t),h(i,t),h(i,n),h(f,n))})}const ql=()=>T0({key:"eva-mat",surface:`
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
}`}),Dl=()=>T0({key:"eva-cover",surface:`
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
}`});function Nr(e,o,t){const n=a0(2708),s=e(T0({key:"eva-leaf",params:{side:Wo},translucency:!0,surface:`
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
}`})),a=e(o.bark),c=new Q(0,1,0),h=b=>b.toArray();function u(b,S,E,q=E*.65){q=Math.max(q,.0035);const C=S.clone().sub(b).normalize(),T=C.clone().cross(Math.abs(C.y)>.96?new Q(1,0,0):c).normalize(),A=C.clone().cross(T),I=E>.036?8:3;let G=b.clone().addScaledVector(T,E),L=S.clone().addScaledVector(T,q);for(let D=1;D<=I;D++){const _=Math.PI*2*D/I,F=T.clone().multiplyScalar(Math.cos(_)).addScaledVector(A,Math.sin(_)),j=b.clone().addScaledVector(F,E),B=S.clone().addScaledVector(F,q);a.quad(h(G),h(j),h(B),h(L)),E>.024&&(a.quad(h(b),h(j),h(j),h(G)),a.quad(h(S),h(L),h(L),h(B))),G=j,L=B}}function l(b,S,E,q,C,T=0,A=n,I=1){if(E<.001)return;const G=Math.cos(S),L=Math.sin(S),D=b.clone().add(new Q(G*E,q,L*E*I)),_=b.clone().lerp(D,.49);_.y+=E*.21,s.seed=T+A();for(const F of[-1,1]){const j=_.clone().add(new Q(L*C*F,-C*.38,-G*C*F*I)),B=b.clone().lerp(D,.81).add(new Q(L*C*F*.66,E*.08,-G*C*F*I*.66));s.quadUV(h(b),h(j),h(B),h(D),[.5,0],[.5+F*.5,.48],[.5+F*.33,.81],[.5,1])}}function p(b,S,E,q=0,C=1){const T=n()*6;for(let A=0;A<E;A++){const I=S*(.51+.6*n());l(b,T+A*2.4,I,I*(n()*1.9-.96),I*(q?.43:.24),q,n,C)}}function g(b,S,E,q,C=0){const T=a.idx.length,A=s.idx.length;for(let I=0;I<q*(.55+t*.45);I++){const G=I*2.4,L=E*Math.sqrt(n()),D=b.clone().add(new Q(Math.cos(G)*L,S*(.5+n()*.51),Math.sin(G)*L));u(b,D,.009,.003);for(let _=1;_<=3;_++)p(b.clone().lerp(D,_/3),.089+E*.13,6);C&&n()<.23&&p(D,.048,7,C)}b.x>_n-E-.12&&b.x<ws[1]+E+.12&&b.z>1&&(a.idx.length=T,s.idx.length=A)}for(const[b,S]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let E=b;E<S;E+=.14)g(new Q(E,pe(E)+.05,1.31),.35+n()*.059,.137,9);for(let E=b+.51;E<S;E+=1.26+n()*.75)g(new Q(E,pe(E)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[b,S]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let E=b;E<S;E+=.26)g(new Q(E,b>32?.66:pe(b)+.26,b>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function f(b,S,E,q,C){const T=b.clone().add(new Q(Math.cos(S)*E,E*(.31+n()),Math.sin(S)*E));if(b.x<22?(q===3&&(T.y+=.76*E),T.z=Math.max(-1.24,Math.min(T.y<2.98?-.99:.72,T.z))):T.z=Math.max(-3.19,Math.min(-2.28,T.z)),C>.035){const A=b.clone().lerp(T,.43);A.y-=.09*E,A.x+=.11*E*Math.sin(S),u(b,A,C,C*.83),u(A,T,C*.83,C*.64)}else u(b,T,C,C*.64);if(q)for(let A=0;A<3;A++)f(T,S+A*2.1+n(),E*.66,q-1,C*.56);else{const A=b.x<22?.315:.263;for(let I=0;I<4;I++)p(b.clone().lerp(T,.25*(I+1)),A,9)}}const r=new Q(31.47,.82,-3.05),i=e(o.pot);for(let b=0;b<20;b++){const S=(E,q,C)=>[r.x+Math.cos(E*Math.PI/10)*q,C,r.z+Math.sin(E*Math.PI/10)*q];i.quad(S(b,.18,.82),S(b,.265,1.24),S(b+1,.265,1.24),S(b+1,.18,.82)),i.quad(S(b,.27,1.19),S(b,.27,1.26),S(b+1,.27,1.26),S(b+1,.27,1.19)),e(o.soil).quad(S(b,0,1.24),S(b+1,.27,1.24),S(b+1,.27,1.24),S(b,.27,1.24))}const d=new Q(31.31,2.14,-2.91);u(r,d,.042);for(let b=0;b<8;b++)f(d,b*2.4,.23+.03*b,1,.018);g(new Q(31.47,1.21,-3.05),.32,.21,14);const w=new Q(17.34,.87,-1.31),x=new Q(17.04,2.73,-1.03),v=new Q(17.37,1.63,-1.26),m=[[w,.135],[w.clone().lerp(v,.68),.111],[v,.11],[v.clone().lerp(x,.22),.099],[x,.078]];for(let b=0;b<12;b++){let S=function(E,q){const[C,T]=m[E],A=q*Math.PI/6;return h(C.clone().add(new Q(Math.cos(A)*T,0,Math.sin(A)*T)))};for(let E=1;E<m.length;E++)a.quad(S(E-1,b),S(E,b),S(E,b+1),S(E-1,b+1));a.quad(h(x),S(4,b+1),S(4,b+1),S(4,b))}for(const b of[-1,1]){const S=v.clone().lerp(x,b<0?.39:.68),E=S.clone().add(new Q(b*.24,.32,.055)),q=E.clone().add(new Q(b*.46,.43,.19));u(S,E,.069,.054),u(E,q,.057,.039),f(q,b<0?2.7:.31,.58,2,.039)}for(let b=0;b<12;b++)f(x,b*2.4,.32+n()*.2,2,.028);for(let b=0;b<6;b++)f(x,b*1.04,.73+n()*.36,3,.081);for(let b=0;b<5;b++){const S=new Q(8.97+n()*.77,.83,-2.98+n()*.5),E=S.clone().add(new Q(n()*.48-.24,1.1+n(),n()*.54-.27));u(S,E,.094,.063);for(let q=0;q<9;q++){const C=.5+b*.82+q*Math.PI+.24*n(),T=E.clone().add(new Q(Math.cos(C)*n()*.83,.32+n()*.76,Math.sin(C)*n()*.87));u(E,T,.03,.015);const A=.29+n()*.73,I=.53+n()*.91,G=.213+n()*.14;s.seed=.18+n()*.77;const L=Math.cos(C),D=Math.sin(C);for(const _ of[-1,1]){let F=T,j=T.clone().add(new Q(D*.005*_,0,-L*.005*_));for(let B=1;B<=9;B++){const U=B/9,ot=G*Math.pow(Math.sin(Math.PI*U),.56),$=.24*Math.sin(U*Math.PI),K=T.clone().add(new Q(L*A*U,I*U+$,D*A*U)),rt=K.clone().add(new Q(D*ot*_,-ot*(.35+.27*Math.sin(U*11+b)),-L*ot*_)),yt=(B-1)/9;if(B===1||B===9||(q+3*b+B*2+_)%13!==0)s.quadUV(h(F),h(K),h(rt),h(j),[.5,yt],[.5,U],[.5+.5*_,U],[.5+.5*_,yt]);else{const vt=j.clone().lerp(rt,.8);s.quadUV(h(F),h(K),h(vt),h(j),[.5,yt],[.5,U],[.5+.5*_,U],[.5+.5*_,yt])}F=K,j=rt}}}}const y=a0(2706);function k(b){let S=b;const E=3+Math.floor(y()*5);for(let q=0;q<E;q++){const C=S.clone().add(new Q(y()*.13-.065,-.108,-.027));u(S,C,.008,.006);for(let T=0;T<6;T++){const A=.086+y()*.105;l(C,T*2.4+q,A,A*(y()-.72),A*.32,0,y)}S=C}}function M(b,S,E,q,C=1){const T=(I,G,L,D=0)=>p(I,G,L,D,C),A=b.clone().lerp(S,.68);b.x>33&&A.set(34.25,2.98,-2.12),A.x-=.16,u(b,A,.032),u(A,S,.024);for(let I=0;I<6;I++){const G=.28+.12*I,L=b.clone().lerp(A,G),D=I%2?1:-1,_=L.clone().add(new Q((.09+n()*.21)*D,.21+n()*.19,(b.z>0?-.06:.06)*C));for(let F=1;F<=3;F++){const j=L.clone().lerp(_,F/4),B=j.clone().add(new Q(D*(.06+.17*n()),n()*.29-.095,(b.z>0?-1:1)*.085*C));u(j,B,.005,.002),T(B,.165,6),q&&I>2&&n()<.42&&T(B,.065,6,q)}u(L,_,.009),T(_,.177,9),T(L,.126,6)}for(const I of[-1,1]){let G=S;for(let L=1;L<=12;L++){const D=S.clone().addScaledVector(E,L*I/12);D.y+=.13*Math.sin(L*.75)+.16*Math.sin(L*.49+b.x)-.095*n(),u(G,D,.014),D.z>3&&D.x>7.45&&D.x<14.2&&L%2===0&&k(D);for(let _=0;_<6;_++){const F=D.clone().add(new Q(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*C));u(D,F,.004),T(F,.194,8),T(D.clone().lerp(F,.49),.154,5),q&&n()<.71&&T(F,.099,9,q)}G=D}}}for(const[b,S,E]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])M(new Q(b,pe(b),S),new Q(b,pe(b)+2.06,S-.04),new Q(b===16.63?1.34:b===22?1.02:1.81,0,0),E);M(new Q(27.6,.94,.94),new Q(27.6,2.78,.935),new Q(.78,0,0),1,.165),M(new Q(28.87,.86,-1.22),new Q(28.68,3.68,-1.19),new Q(1.49,0,0),1),M(new Q(33.73,.66,-2.05),new Q(34.33,3.38,-.89),new Q(0,0,1.32),1),M(new Q(11.27,.77,-5.43),new Q(11.24,2.67,-4.58),new Q(0,0,1.68),1),M(new Q(24.05,.63,1.69),new Q(24.09,2.74,2.16),new Q(0,0,.94),1);for(let b=32.2;b<34.1;b+=.13){const S=new Q(b,.68,-2.03);for(let E=0;E<13;E++)l(S,E*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let b=16.58;b<20.63;b+=.3){const S=new Q(b,pe(16.3)+.295,-1.13);for(let E=0;E<9;E++)l(S,E*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const b of[18.52,20.86]){const S=new Q(b,.65,4.1);u(S,S.clone().addScaledVector(c,2.54),.048);for(let E=0;E<10;E++)g(S.clone().addScaledVector(c,.236*E),.36,E>7?.12:.23,13)}const z=new Q(17.86,3.17,3.82);u(new Q(18,.65,3.82),z,.103,.082);for(let b=0;b<14;b++){const S=b*2.4,E=Math.cos(S),q=Math.sin(S);let C=z;for(let T=1;T<=17;T++){const A=T/17,I=z.clone().add(new Q(E*A*1.43,2.37*A-(1.1+b*.128)*A*A,q*A*1.43));u(C,I,.013*(1-A*.8));for(const G of[-1,1])l(I,S+G*1.24,.38*Math.sin(Math.PI*A)+.04,-.215*A,.032);C=I}}for(const b of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])g(new Q(b,pe(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const b of[5.81,7.19,18.76,20.64])for(let S=0;S<5;S++)g(new Q(b,pe(b)+.05,1.47+S*.125),.25+n()*.13,.092,7)}const _l=`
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
`,[Gl,P1]=En,Rl=`
  vec2 offsetMP=wp.xz-vec2(${o0(ks.ox)},${o0(ks.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${o0(ks.ax)},${o0(ks.az)})),
               dot(offsetMP,vec2(${o0(ks.cx)},${o0(ks.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${o0(Sn.paving.along[0])} && mp.x<${o0(En[0].a)} &&
       mp.y>=${o0(Sn.paving.across[0])} && mp.y<=${o0(Sn.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${En.map(({a:e,b:o,l:t,r:n,t:s,s:a})=>`
    if(mp.x>=${o0(e)} && mp.x<${o0(o)}) bounds=mix(vec2(${o0(t)},${o0(s)}),vec2(${o0(n)},${o0(a)}),(mp.x-${o0(e)})/${o0(o-e)});`).join("")}
    bool apron=mp.x>=${o0(ka.along[0])} && mp.x<${o0(ka.along[1])} && mp.y<${o0(ka.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${o0(Ha.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${o0(P1.a)} && mp.x<${o0(P1.b)})
        right=mix(${o0(Gl.s)},right,smoothstep(${o0(P1.a)},${o0(P1.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${o0(Ha.columns)}*pitch/(right-bounds.x),mp.x-${o0(En[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,Wl=new lo(f0.ox,f0.oz,f0.ax,f0.az),Vr=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Uc(e=new z0(1,1,1),o="stucco"){return T0({key:o,uniforms:{uTint:{value:e},uWalkF:{value:Wl},uStains:F0.uStains},surface:Vr+`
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
}`})}const Ur=`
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
`;function Ll(){const{risers:e,stepAcross:o}=Xe.level;return T0({key:"painted",surface:Vr+Ur+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${o0(B0.ax)},${o0(B0.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${o0(B0.ox)},${o0(B0.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${o0(io[0])} : (course < 1.5 ? ${o0(io[1])} : ${o0(io[2])});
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
  vec2 axis = vec2(${o0(f0.ax)},${o0(f0.az)});
  vec2 rel = wp.xz - vec2(${o0(f0.ox)},${o0(f0.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${o0(e[1]-e[0])};
  float rise = ${o0(h0/e.length)};
  float indexStep = floor((along - ${o0(e[0])}) / pitch + .5);
  float lip = along - (${o0(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${o0(e.length)}
      && across > ${o0(o[0])} && across < ${o0(o[1])}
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
}`})}const Hr=`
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
`;function jl(e){return T0({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:Rr()}},surface:Hr+br+yr+`
uniform vec4 uLaneA[${Ae.segments}]; uniform vec4 uLaneB[${Ae.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${Ae.rectangles}]; uniform vec4 uRectB[${Ae.rectangles}]; uniform vec4 uRectC[${Ae.rectangles}];
uniform vec4 uMatA[${Ae.mats}];
${Gr}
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${o0(f0.ox)},${o0(f0.oz)})) < 0.01;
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
    kind=eva.x<${o0(re.ramp.end)} && eva.y>=${o0(re.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${o0(re.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${o0(wo.miguelInset)};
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
    float pitch = upperEva ? ${o0(re.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${o0(wo.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${o0(wo.aggregate)} : 0.115;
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
  ${_l}
  ${Rl}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Fl(e="terracotta"){return T0({key:e,surface:Hr+`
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
}`})}function Bl(){return T0({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Nl(){return T0({key:"roof",surface:`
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
}`})}function A1(e=new z0(.28,.14,.07),o="timber"){return T0({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${o0(h0+$o)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function Ja(e,o){return T0({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function Vl(){return T0({key:"glass",physical:!0,surface:`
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
}`})}function Ul(){const e=T0({key:"awning",surface:`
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
}`});return e.side=Wo,e}function Ea(e="leaves",o=.55){const t=T0({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=Wo,t}function ta(e=new z0(.2,.15,.11),o="bark"){return T0({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function Hl(){return T0({key:"pot",surface:`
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
}`})}function ea(e=null,o=new z0(.78,.78,.74),t="ceramic"){return T0({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function $l(){return T0({key:"coping",surface:`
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
}`})}function Ol(){return T0({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Yl(){return T0({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function Xl(){return T0({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Zl({centre:e,depths:o,steps:t}){return T0({key:"water",uniforms:{uBasin:{value:new lo(...e,...o)},uFlight:{value:t?new lo(...t.start,...t.forward):new lo},uBend:{value:new Q(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function Kl(){return T0({key:"pooltile",physical:!0,surface:`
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
}`})}function Hc(e=6){return T0({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Jl(){const e=T0({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=Wo,e}function rn(e,o){return T0({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Ql(){return T0({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${o0(f0.ox)},${o0(f0.oz)});
  vec2 axis = vec2(${o0(f0.ax)},${o0(f0.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${o0(Gn.find(e=>e.side>0).bays[1])}
                          : ${o0(Gn.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${o0(q0+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${o0(h0+$o+.019)}) < .002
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
}`})}function t3(){return T0({key:"soilmound",surface:`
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
}`})}function e3(e,o,t){const n=e.painted,s=e.ironBlack,a=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(s,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),Rn(o(n),Array.from({length:25},(p,g)=>{const f=-5.22+g*.052,r=2.98-.4*(f+4.6)**2;return[[11.72,2.69,f],[11.72,r,f],[11.36,r,f],[11.36,2.69,f]]}));for(let p=0;p<12;p++){const g=-5.074+p*.079;t(a,11.51,11.55,g,g+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const p of[-5.66,-3.39]){t(n,11.65,11.78,p-.63,p+.63,4,5.92),t(a,11.63,11.66,p-.5,p+.5,4.1,5.72);for(let g=0;g<24;g++)t(a,11.592,11.633,p-.48,p+.48,4.11+g*.066,4.161+g*.066);t(n,11.55,11.79,p-.66,p+.66,5.73,5.85)}function c(p,g,f,r,i,d,w){const x=p-f/2,v=p+f/2,m=(M,z,b,S,E,q,C)=>t(M,z,b,g+(d>0?S:-E),g+(d>0?E:-S),r+q,r+C),y=w==="gate";y||m(e.glass,x,v,0,.035,0,i);for(const M of[x-.06,v])m(n,M,M+.06,-.012,y?.11:.122,-.04,i+.065);if(m(n,x-.09,v+.09,0,.11,i,i+.085),m(e.terracotta,x-.08,v+.08,0,.14,-.04,0),w==="grille"){for(let M=x;M<=v;M+=.106)m(s,M,M+.016,.118,.134,0,i);for(const M of[0,.19,i*.53,i-.18,i-.025])m(s,x,v,.104,.126,M,M+.024);for(const M of[x,v-.032])m(s,M,M+.032,.035,.14,0,i);m(a,p-.024,p+.024,.034,.06,0,i);return}const k=Math.ceil(f/.088);for(let M=0;M<k;M++){const z=x+M*f/k;m(M%5===1?e.timberBench:a,z,z+f/k-.003,.034,.063,.01,i)}for(const M of[x,p-.024,v-.048])m(a,M,M+.048,.06,.081,0,i);if(y){for(const M of[.01,i-.13])m(a,x,v,.064,.085,M,M+.112);m(e.brass,v-.14,v-.084,.064,.108,.89,1.04),m(e.steel,v-.22,v-.085,.106,.135,.96,.985)}else for(let M=.07;M<i-.06;M+=.06)m(a,x+.04,v-.04,.061,.09,M,M+.039)}c(12.43,-1.96,.89,.78,2.1,1,"gate"),c(6.5,3.58,.94,.77,1.92,-1,"gate"),c(19.7,4.54,1.54,.65,2,-1,"gate"),c(25.515,1.14,1,.57,2.1,-1,"gate"),c(29.245,1.92,1.05,.87,2.09,-1,"gate"),c(32.49,.61,.83,.57,2.1,-1,"gate");for(const[p,g,f]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])c(p,g,f,1.58,1.55,1,"grille");for(const[p,g,f]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])c(p,g,f,4.19,1.56,1,"shutter");for(const[p,g]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])c(p,g,1.38,4.05,1.63,-1,"shutter");for(const[p,g,f]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(n,p,g,f-.22,f+.108,6.18,6.36),t(n,p,g,f-.16,f+.045,6.36,6.47);t(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const p of[11.87,12.91])t(a,p,p+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const p of[29.55,31.97]){const g=p<31;t(n,g?p-.03:32,g?29.68:32.18,-1.9,-1.635,.32,1.15),t(n,g?p:32,g?29.68:p+.17,-1.86,-1.67,1.15,3.2),t(n,p-.03,p+.2,-1.9,-1.64,1.57,1.606)}Rn(o(n),Array.from({length:43},(p,g)=>{const f=Math.cos(Math.PI*(1-g/42)),r=30.845+1.155*f,i=3.12-.63*(1-Math.sqrt(1-f*f));return[[r,i,-2.08],[r,3.15,-2.08],[r,3.15,-1.765],[r,i,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(n,27.19,28,.832,.875,.42,.998);for(const p of[27.19,27.94])t(n,p,p+.06,.875,1.035,.42,.998);for(const[p,g]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(n,p,g,.947,1.08,.41,.91),t(n,p,g,.932,1.08,.91,.938);t(n,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(s,31.95,32.02,-1.88,-1.21,2.95,3.006),t(s,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const p of[31.86,32.056])for(const g of[-1.44,-1.226])t(s,p,p+.02,g,g+.02,2.58,2.89);const h=Ja(new z0(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const u=Dl();u.name="cast-lid";const l=o(u);for(let p=0;p<48;p++){let g=function(i,d){const w=29.99+Math.cos(i)*.192;return[w,pe(w)+d,-.63+Math.sin(i)*.192]};const f=p*Math.PI/24,r=(p+1)*Math.PI/24;for(const i of[1,-1]){const d=i>0?.004:-.01,w=[0,i,0],x=l.vertex([29.99,pe(29.99)+d,-.63],w,0,0),v=m=>l.vertex(g(m,d),w,.192*Math.cos(m),.192*Math.sin(m));l.tri(x,v(i>0?r:f),v(i>0?f:r))}l.quad(g(f,-.01),g(f,.004),g(r,.004),g(r,-.01))}for(const[p,g,f]of[[0,9.79,-1.06],[0,_n,1.06],[ws[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let r=p;r<g;r+=.54){const i=Math.min(g,r+.54);t(n,r,i,f-.06,f+.06,.21,pe(r)+.114),t(n,r,i,f-.049,f+.049,pe(r)+.112,pe(r)+.124)}for(const p of[.45,26.08]){const g=pe(p);for(let f=0;f<57;f++)t(h,p-.055,p+.055,-1+f*.035,-.982+f*.035,g-.004,g+.007);for(const f of[p-.066,p+.055])t(h,f,f+.011,-1,1,g-.008,g+.008)}for(const[p,g,f]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const r=pe(p)+(p<4?.075:.007);t(h,p-f/2,p+f/2,g-f*.42,g+f*.42,r-.03,r),t(h,p-f*.46,p+f*.46,g-f*.38,g+f*.38,r,r+.004);for(let i=-5;i<=5;i++){const d=p+i*f*.075;t(h,d-.004,d+.004,g-f*.34,g+f*.34,r+.004,r+.006)}}for(const[p,g]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const f=pe(p),r=p===1.8?2.83:.61;if(t(e.ironGreen,p-.065,p+.065,g-.065,g+.065,f,f+r),t(e.lanternPane,p-.11,p+.11,g-.11,g+.11,f+r-.16,f+r+.042),t(s,p-.133,p+.133,g-.133,g+.133,f+r+.04,f+r+.086),r>1){for(let i=0;i<9;i++){const d=.18-.017*i;t(s,p-d,p+d,g-d,g+d,f+r+.086+i*.02,f+r+.106+i*.02)}t(e.steel,p-.16,p+.16,g-.02,g+.086,f+2.28,f+2.39)}}}const $r=()=>T0({key:"eva-pressed-clay",surface:o2+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${o0(re.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${o0(re.face.porch)};
  bool tread=face==${o0(re.face.tread)};
  float approach=smoothstep(${o0(re.blendStart)},${o0(re.end)},uv.x);
  float pitch=(porch||tread)?${o0(re.porch.pitch)}:${o0(re.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${o0(re.porch.halfJoint)}:mix(${o0(re.clay.halfJoint)},${o0(re.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${o0(re.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Or=()=>T0({key:"eva-lime",surface:`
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
}`}),Yr=()=>T0({key:"eva-earth",surface:`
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
}`});function o3(e,o=1,t=!0){const n=new fo;n.name="W2",n.position.set(Be.ox,0,Be.oz),n.rotation.y=Math.atan2(-Be.az,Be.ax);const s=$r(),a=Or(),c=Yr(),h=new Map;function u(z){return h.has(z)||h.set(z,new L0),h.get(z)}function l(z,b,S,E,q,C,T){u(z).box(b,C,E,S,T,q)}function p(z,b,S,E,q,C=0,T=!1){const A=[b,...Zn.filter(G=>G>b&&G<S),S];function I(G,L){return[G,pe(G)+C,L+(T?Mo(G):0)]}for(let G=1;G<A.length;G++){const L=A[G-1],D=A[G];u(z).quadUV(I(L,E),I(L,q),I(D,q),I(D,E),[L,E],[L,q],[D,q],[D,E])}}let g=0;for(const z of re.drains)p(s,g,z-re.drainHalfWidth,-1,1),p(e.ironBlack,z-re.drainHalfWidth,z+re.drainHalfWidth,-1,1),g=z+re.drainHalfWidth;p(s,g,Ge,-1,1,0,!0);const f=z=>{const[b,S]=x0(Be,...et(To,re.ramp.end,-z));return[b,.5,S]};u(s).quadUV([Ge,pe(Ge),Mo(Ge)-1],[Ge,pe(Ge),Mo(Ge)+1],f(1.05),f(-1.05),[Ge,-1],[Ge,1],[Ge+re.gate-re.ramp.end,1.05],[Ge+re.gate-re.ramp.end,-1.05]),p(e.lawn,0,9.9,-6,-1,.07);for(const[z,b,S]of[[0,_n,3.6],[ws[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])p(c,z,b,1,S,.06);for(const[z,b,S]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){p(s,z,b,1,S);for(const E of[z-.11,b])l(a,E,E+.11,1.1,S,.25,pe(E)+.115)}p(s,20.78,23.61,-1.5,-1),p(s,11.45,16.3,-1.82,-1),p(s,9.9,11.45,-5.15,-1),l(a,9.79,9.9,-6,-1,.26,pe(9.9)+.12),p(c,9.9,11.45,-6,-5.15,.06),l(a,9.9,11.45,-5.25,-5.15,.26,.918),p(s,24.24,29.5,1,1.24),l(a,24.32,28.55,1.21,3.24,.3,.67);function r(z,b,S,E,q=2){l(a,z,b,S,E,0,pe((z+b)/2)+q)}r(2.9,3.12,3.6,10.1);for(const z of[6.5,10.84,15.19])r(z,z+.19,3.71,10.4,1.86);r(2.9,6.025,3.49,3.71),r(6.975,15.19,3.49,3.71),r(15.19,15.41,3.6,4.72),r(15.19,18.9,4.51,4.73),r(20.5,24.25,4.51,4.73),l(e.timber,6.025,6.975,3.58,3.67,.73,2.69),l(e.timber,18.9,20.5,4.54,4.65,.6,2.68),r(11.66,11.86,-6.35,-1.801,5.7),r(11.45,11.69,-6.2,-5.075),r(11.45,11.69,-4.125,-1.78),l(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),r(11.69,11.92,-3.52,-1.8,5.68),r(12.94,16.3,-3.52,-1.8,5.68),l(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),l(a,11.92,12.94,-3.52,-1.8,2.91,6.45),l(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),r(16.3,20.78,-3.51,-1.5,5.65),r(23.61,29.54,-3.51,-1.49,5.72),l(a,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[z,b]of[[16.3,20.78],[23.61,29.54]]){l(e.painted,z,b,-1.5,-1,0,pe(z)+.29);const E=pe(z)+.29;l(c,z+.066,b-.066,-1.5+.01,-1.078,E,E+.022),l(a,z,b,-1.078,-.992,E,E+.067);for(const q of[z,b-.066])l(a,q,q+.066,-1.5,-1.078,E,E+.067)}r(29.54,29.68,-3.51,-1.8,5.77),r(32,34.2,-3.51,-2.27,5.77),l(a,29.68,32,-3.51,-1.8,3.13,6.31);function i(z,b,S,E,q,C,T=re.face.tread){const A=u(e.terracotta),I=[[z,C,S],[z,C,E],[b,C,E],[b,C,S]],G=I.map(([D,,_])=>[D,q,_]);A.quad(G[3],G[2],G[1],G[0]);for(let D=0;D<4;D++){const _=(D+1)%4;A.quad(G[D],G[_],I[_],I[D])}const L=u(s);L.seed=T,L.quadUV([z,C,S],[z,C,E],[b,C,E],[b,C,S],[z,S],[z,E],[b,E],[b,S]),L.seed=re.face.lane}i(29.68,32,-3.51,-1.8,.3,.82,re.face.porch),l(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),l(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),i(29.68,30.82,-1.57,-1.235,.68,.696),i(29.68,30.82,-1.8,-1.56,.804,.82);const d=(z,b)=>[z,pe(z)+b,Mo(z)-1],w=(z,b)=>[[30.82,b,-1.8],d(30.82,z),d(32,z),[32,b,-1.8]];Ke(u(e.painted),w(0,.805),0,.32);const x=ql();x.name="porch-mat",Ke(u(x),w(.015,.82),.015);for(const[z,b,S]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const E=(C,T)=>[C,pe(C),T],q=C=>Mo(C)-1;u(s).quadUV(E(z,S),E(z,q(z)),E(b,q(b)),E(b,S),[z,S-Mo(z)],[z,-1],[b,-1],[b,S-Mo(b)])}function v(z,b,S,E,q,C){const T=(A,I)=>[A,pe(A)+q,I];Ke(u(C),[T(z,E),T(z,Mo(z)-1-S),T(b,Mo(b)-1-S),T(b,E)],0,.25)}const m=34.18,y=(z,b)=>[z,pe(z)+.19,b];v(32.08,m-.08,0,-2.27,.17,a),Ke(u(c),[y(32.08,-2.27),y(32.08,Mo(32.08)-1.081),y(m-.08,Mo(m-.08)-1.081),y(m-.08,-2.27)],.02);for(const z of[32,m-.08])v(z,z+.08,0,-2.27,.24,a);const k=(z,b)=>[z,pe(z)+.24,Mo(z)-1-b];Ke(u(a),[k(32.08,.081),k(32.08,0),k(m-.08,0),k(m-.08,.081)],.07),v(m,Ge,0,-1.96,.17,a),r(34.18,Ge,-2.32,-1.91,2.27);const M=Ge-32.94;u(a).obox(32.94+M/2,.85,.985,-.1724,M*1.024,1,0,2.78),p(s,29.5,Ge,1,1.5,0,!0),r(24.24,25.01,1.04,1.23,2.08),r(26.02,28.65,1.04,1.23,2.08),r(24.24,24.44,1.23,3.43,2.08),r(24.24,28.65,3.14,3.43,5.68),l(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Rn(u(e.painted),Array.from({length:31},(z,b)=>{const S=24.82+b*.047,E=2.91-.31*(S-25.5)**2;return[[S,2.66,.98],[S,E,.98],[S,E,1.32],[S,2.66,1.32]]}));for(const z of[24.9,26.02])l(a,z,z+.11,.986,1.31,.32,2.69);for(const[z,b]of[[24.24,24.9],[26.13,28.42]])l(a,z,b,1.006,1.262,2.61,2.716);l(a,24.207,24.47,1.262,3.19,2.61,2.716),r(29.84,32.04,.99,3.43,5.68),l(a,28.65,29.84,1.04,3.42,3.01,6.26),l(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),l(e.painted,28.65,29.84,.93,1.96,.45,.71),l(e.painted,28.65,29.84,1.22,1.96,.71,.87),l(a,28.42,28.65,1.04,3.43,.42,6.26),l(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),l(a,32.04,32.94,.46,3.42,2.7,6.26),l(e.terracotta,32.04,32.94,.43,.66,.4,.57),l(a,31.91,32.04,.46,1.02,.31,6.26),l(a,32.94,33.05,.44,1.03,.31,6.26),i(28.65,29.84,.918,1.23,.71,.725),i(28.65,29.84,1.216,1.96,.87,.885),e3(e,u,l),t&&Nr(u,e,o);for(const[z,b]of h){const S=new U0(b.build(),z);S.name=z===s?"W2-clay":z===a?"W2-lime":z===c?"W2-earth":"W2-"+(Object.keys(e).find(E=>e[E]===z)??(z.name||"leaves")),S.castShadow=S.receiveShadow=!0,n.add(S)}return n}function s3(e,o){const t=new fo;t.name="W2-planting",t.position.set(Be.ox,0,Be.oz),t.rotation.y=Math.atan2(-Be.az,Be.ax);const n=new Map;Nr(c=>(n.has(c)||n.set(c,new L0),n.get(c)),e,o);const s=new Set(Object.values(e)),a=Array.from(n,([c,h])=>{const u=new U0(h.build(),c);return u.name="W2-"+(Object.keys(e).find(l=>e[l]===c)??"leaves"),u.castShadow=u.receiveShadow=!0,t.add(u),u});return n.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const c of a)c.geometry.dispose(),s.has(c.material)||c.material.dispose()},t}function Ca(e,o,t,n,s,a=s*.86){const[c,h]=et(o,t,n);return{id:e,x:c,z:h,angle:Math.atan2(o.az,o.ax),along:s,across:a}}const{along:I1,across:T1}=Xe.pebbleMat,Xr={id:"B0",lanes:_o,rectangles:ao,mats:[Ca("walkway",f0,(I1[0]+I1[1])/2,(T1[0]+T1[1])/2,(I1[1]-I1[0])/2,(T1[1]-T1[0])/2),Ca("inner",ze,4.85,0,.76),Ca("miguel",qe,4.9,0,.8)]};function qa(e){return{value:new lo(e.ox,e.oz,e.ax,e.az)}}function n3(e){const o=Q2(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:qa(To),uSouth:qa(We),uGateway:qa(Le),uDeck:{value:new lo(O0.x0,O0.x1,O0.z0,O0.z1)}}}function Os(e,o){const t=e.map(s=>s[0]),n=e.map(s=>s[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function Zr(e){return Os(e.flatMap(({x0:o,x1:t,z0:n,z1:s})=>[[o,n],[t,s]]),0)}const Ms={cervantes:dc(0),west:be(2,0),eva:ns(0),east:ns(Ge),south:ms(0,0),alberto:be(bn,0)},Qs=[{id:"B0",bounds:Kn,joins:["cervantes","east","south","alberto"],surface:Xr},{id:"E1",bounds:Os([Ms.alberto,be(Tn,0)],6),joins:["alberto"]},{id:"W1",bounds:Os([Ms.west,Ms.cervantes,be(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:Os([Js(-2,-2),Js(-2,10.5),Js(53,-2),Js(53,10.5),Ms.west,Ms.eva],3),joins:["west","eva"]},{id:"W2",bounds:Os([Ms.eva,Ms.east],4),joins:["eva","east"]},{id:"MP2",bounds:Os(En.flatMap(({a:e,b:o,l:t,r:n,t:s,s:a})=>[ms(e,t),ms(e,s),ms(o,n),ms(o,a)]),4),joins:["south"]}],Qn=Zr(Qs.map(e=>e.bounds)),a3={x0:-245,x1:-75,z0:-35,z1:135},Kr=Zr([a3,E2,Os([[Qn.x0,Qn.z0],[Qn.x1,Qn.z1]],12)]),c3=Qs.flatMap(e=>e.surface?[e.surface]:[]);function r3(e,o,t){const n=[{id:"W1",build:()=>vl(o,t)},{id:"W2",build:()=>s3(o,t)}],s=new Set(Qs.map(c=>c.id));if(s.size!==Qs.length)throw Error("Duplicate section ID");for(const[c,[h,u]]of Object.entries(Ms)){const l=Qs.filter(p=>p.joins.includes(c));if(l.length!==2||l.some(({bounds:p})=>h<p.x0||h>p.x1||u<p.z0||u>p.z1))throw Error("Unpaired or uncovered join "+c)}const a=n.map(({id:c,build:h})=>{if(!s.delete(c))throw Error("Unknown or duplicate garden "+c);const u=Qs.find(f=>f.id===c).bounds;let l;function p(){l==null||l.userData.dispose(),l=void 0}function g(f,r,i){const d=Math.hypot(Math.max(0,u.x0-f,f-u.x1),Math.max(0,u.z0-r,r-u.z1));if(!l&&d<=26)l=h(),e.add(l),l.updateWorldMatrix(!0,!0);else if(l&&d>(i?26:32))p();else return!1;return!0}return{update:g,release:p}});return{update(c,h,u=!1){let l=!1;for(const p of a)p.update(c,h,u)&&(l=!0);return l},dispose(){for(const c of a)c.release()}}}function i3(){const e=Mc.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
	}`,t)+3;Mc.shadowmap_pars_fragment=e.slice(0,t)+o+e.slice(t+16,n)+`
#endif
`+e.slice(n)}function l3(e,o,t,n){const s=n??Qn,a=n??Kr,c=new Q((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(c),e.target.updateMatrixWorld();const h=c.clone().addScaledVector(o,200);e.position.copy(h),e.updateMatrixWorld();const u=e.shadow.camera;u.position.copy(h),u.lookAt(c),u.updateMatrixWorld(!0);const l=u.matrixWorldInverse.copy(u.matrixWorld).invert(),p=n?[n]:Qs.map(S=>S.bounds);let g=1/0,f=-1/0,r=1/0,i=-1/0;const d=new Q;for(const S of p)for(const E of[S.x0-3,S.x1+3])for(const q of[S.z0-3,S.z1+3])for(const C of[n?-4:-.5,8])d.set(E,C,q).applyMatrix4(l),g=Math.min(g,d.x),f=Math.max(f,d.x),r=Math.min(r,d.y),i=Math.max(i,d.y);let w=1/0,x=-1/0;for(const S of[a.x0,a.x1])for(const E of[a.z0,a.z1])for(const q of[n?-4:-1,14])d.set(S,q,E).applyMatrix4(l),w=Math.min(w,-d.z),x=Math.max(x,-d.z);u.left=g,u.right=f,u.bottom=r,u.top=i,u.near=Math.max(.5,w-5),u.far=x+5,u.updateProjectionMatrix();const v=f-g,m=i-r,y=t/Math.max(v,m),k=Math.min(t,Math.max(256,Math.ceil(v*y/64)*64)),M=Math.min(t,Math.max(256,Math.ceil(m*y/64)*64));e.shadow.mapSize.set(k,M),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const z=u.far-u.near,b=Math.max(v,m)/t;return e.shadow.bias=-.05/z,e.shadow.normalBias=b*2.6,e.shadow.radius=1,F0.uPcss.value.set(z,b,2*Math.tan(.265*Math.PI/180),14),{range:z,texelM:b}}const $c="villacana-pilot-settings-v2";class Oc{constructor(o={}){Xt(this,"value");Xt(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem($c)??"{}")}catch{}this.value={...Rc,...t,...o},this.value.quality in Ts||(this.value.quality=Rc.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem($c,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function h3(){const{scene:e}=await new wi().loadAsync(Ki("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(Cs.x,Cs.soil-.012,Cs.z),e.rotation.y=Cs.turn*Math.PI/180,e.traverse(o=>{var s;if(!(o instanceof U0))return;const t=o.material,n=t.name==="banana-leaf";o.material=T0({key:t.name,params:{side:Wo,map:t.map,alphaTest:t.alphaTest},translucency:n,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(s=t.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=t.emissiveMap)==null?void 0:a.dispose()}),t.dispose()}),e}const t1=29.04,on=Q0(Ze.lane.to,[Ze.lane.to[0]-Ze.lane.from[0],Ze.lane.to[1]-Ze.lane.from[1]]),Jr=.0101,Vo=.742,f3=(e,o)=>et(on,-e+Jr*o,o);function d3(e,o){if(Math.abs(e-on.ox)>2.1||Math.abs(o-on.oz)>2.1)return!1;const[t,n]=x0(on,e,o),s=-t+Jr*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function u3(e){const o=(t,n,s,a)=>{const c=a.map(([h,u])=>f3(h,n*u));n<0&&c.reverse(),t.horizontal(c,s);for(let h=0;h<c.length;h++){const[u,l]=c[h],[p,g]=c[(h+1)%c.length];t.quad([u,-.012,l],[p,-.012,g],[p,s,g],[u,s,l])}};for(const t of[1,-1]){const n=t>0,s=n?5.91:1.67,a=n?7.34:1.81,c=Vo,h=.886,u=h-.006;o(e.painted,t,n?.5:.208,[[c,c],[s,c],[s,h],[h,h],[h,a],[c,a]]),n?o(e.coir,t,.385,[[u,u],[s,u],[s,2.09],[1.93,2.09],[1.93,a],[u,a]]):o(e.coir,t,.138,[[u,u],[s,u],[s,a],[u,a]])}}function p3(e){const[,o,t]=_o.find(h=>h.id==="cervantes").pts,n=Q0(o,[t[0]-o[0],t[1]-o[1]]),s=(h,u,l,p,g,f,r)=>{const[i,d,w,x]=ve(n,u,l,-g,-p),v=([m,y],k)=>[m,k,y];h.quad(v(x,f),v(w,f),v(w,r),v(x,r)),h.quad(v(d,f),v(i,f),v(i,r),v(d,r)),h.horizontal([i,d,w,x],r)};s(e.stucco,.9,6,1.9,2.16,-.02,1.85),s(e.painted,.91,5.99,1.87,2.19,1.85,1.91),qo(e.painted,n,1.85,.91,5.99,-1.9,-1.87),qo(e.painted,n,1.85,.91,5.99,-2.19,-2.16),s(e.painted,.9,6,1.93,2.13,1.91,1.97),s(e.painted,1.8,5.1,.75,.87,0,.2);const[a,c]=et(n,3.45,-1.385);e.coir.obox(a,c,n.ax,n.az,4.55,1.045,-.01,.138)}function m3(e){const o=new L0,t=(a,c,h,u,l,p)=>{const[g,f]=et(on,-(a+c)/2,(h+u)/2);o.obox(g,f,on.ax,on.az,c-a,u-h,l,p)};o.seed=-1,t(.768,1.205,-Vo,Vo,-.006,.0015),o.seed=0,t(.9,1.06,-Vo,Vo,.0015,.003),o.seed=1,t(.9,.914,-Vo,Vo,.003,.006),t(1.046,1.06,-Vo,Vo,.003,.006);for(let a=0;a<=49;a++){const c=(a-24.5)*.03;t(.914,1.046,Math.max(-Vo,c-.008),Math.min(Vo,c+.008),.003,.006)}const n=T0({key:"elena-corner-drain",surface:`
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
}`}),s=new U0(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,e.add(s)}function qo(e,o,t,n,s,a,c){e.horizontal(ve(o,n,s,a,c),t,!1)}function v3(e){const{from:o,to:t}=Ze.lane,n=Q0(o,[t[0]-o[0],t[1]-o[1]]),s=(M,z,b,S,E,q,C)=>{const[T,A]=et(n,(z+b)/2,(S+E)/2);M.obox(T,A,n.ax,n.az,b-z,E-S,q,C)},a=(M,z,b,[S,E,q,C],[T,A,I,G])=>{s(M,S,E,q,C,z,b),S<T&&qo(M,n,z,S,T,q,C),A<E&&qo(M,n,z,A,E,q,C),q<I&&qo(M,n,z,T,A,q,I),G<C&&qo(M,n,z,T,A,G,C)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),a(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:c,height:h,width:u}=Ze.gardenWindow,l=-1.5-u/2,p=-1.5+u/2,g=c+h;s(e.timberDark,19.675,19.715,l,p,c,g);for(let M=0;M<24;M++){const z=c+M*h/24;s(e.timberDark,19.713,19.73,l+.025,p-.025,z,z+h/24-.007),M>0&&qo(e.timberDark,n,z,19.715,19.73,l+.025,p-.025)}s(e.painted,19.66,19.84,l-.045,p+.045,c-.075,c-.021),qo(e.painted,n,c-.075,19.68,19.84,l-.045,p+.045),a(e.terra,c-.021,c+.005,[19.66,19.855,l-.053,p+.053],[19.66,19.84,l-.045,p+.045]);for(let M=0;M<=6;M++){const z=l+.02+M*(u-.04)/6;s(e.ironG,19.782,19.802,z-.009,z+.009,c,g)}for(const M of[c+.05,g-.055]){s(e.ironG,19.798,19.822,l,p,M,M+.023);for(const z of[l+.02,p-.02])s(e.ironG,19.672,19.8,z-.012,z+.012,M,M+.023)}const f=et(n,18.55,1.16),r=et(n,19.55,.819),i=r[0]-f[0],d=r[1]-f[1],w=Math.hypot(i,d);e.painted.obox((f[0]+r[0])/2,(f[1]+r[1])/2,i/w,d/w,w,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),qo(e.painted,n,1.679,19.95,20.431,1.043,1.43),s(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const x=(M,z,b,S,E)=>s(M,19.78-z,19.78+z,.954-S,.954+S,b,E);x(e.ironB,.081,2.04,.081,2.066),x(e.ironB,.129,2.292,.129,2.316),x(e.ironB,.032,2.36,.032,2.431);const v=(M,z,b,S,E,q)=>{const C=(T,A,I,G=0)=>{const L=T%4<2?1:-1,D=(T+1)%4<2?1:-1,[_,F]=et(n,19.78+L*A-D*G,.954+D*A+L*G);return[_,I,F]};for(let T=0;T<4;T++)if(M.quad(C(T,b,z),C(T+1,b,z),C(T+1,E,S),C(T,E,S)),q)for(const A of[T,T+1]){const I=A===T?q:-q,G=C(A,b+.002,z),L=C(A,b+.002,z,I),D=C(A,E+.002,S,I),_=C(A,E+.002,S);I>0?e.ironB.quad(G,L,D,_):e.ironB.quad(L,G,_,D)}};v(e.ceramic,2.065,.072,2.294,.112,.012),v(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((f[0]+r[0])/2+.15*n.cx,(f[1]+r[1])/2+.15*n.cz,i/w,d/w,w,.18,0,.174),s(e.coir,19.51,19.994,.864,1.34,0,.175),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),a(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const m=t1,y=(M,z,b,S,E,q,C)=>s(M,m+z,m+b,S,E,q,C);y(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),y(e.painted,-.565,.565,1.925,2.04,.34,1.82),y(e.painted,-.63,.63,1.57,2.02,.055,.37),qo(e.painted,n,.055,m-.63,m+.63,1.57,2.02),a(e.terra,.37,.405,[m-.657,m+.657,1.546,2.02],[m-.63,m+.63,1.57,2.02]),y(e.terra,-.475,.475,1.805,1.95,1.365,1.404),qo(e.terra,n,1.365,m-.475,m+.475,1.805,1.925),qo(e.stucco,n,1.81,m-.565,m+.565,2.04,2.415),a(e.painted,2.485,2.585,[m-.6,m+.6,1.79,2.41],[m-.565,m+.565,1.925,2.41]);for(const M of[.46,1.14,1.98,2.39]){y(e.ironG,-.557,.557,1.606,1.629,M,M+.018);for(const z of[-.548,.548])y(e.ironG,z-.01,z+.01,1.615,1.932,M,M+.018)}const k=(M,z,b)=>{const[S,E]=et(n,m+M,z);return[S,b,E]};for(let M=0;M<11;M++){const z=(M-5)*.109,b=M%2===1,S=(q,C)=>{const T=b?20:1,A=(I,G)=>{const L=Math.PI*(4*I/T+G/2+.25);return k(z+.013*Math.cos(L),1.608+.013*Math.sin(L),q+(C-q)*I/T)};for(let I=0;I<T;I++)for(let G=0;G<4;G++)e.ironG.quad(A(I,G),A(I+1,G),A(I+1,G+1),A(I,G+1))};if(!b){S(.4,2.409);continue}S(.4,1.526),S(1.654,2.409);const E=(q,C,T)=>{const A=Math.PI*q/8;return k(z+(.045+C)*Math.cos(A),T,1.59+(.069+C)*Math.sin(A))};for(let q=0;q<16;q++){for(const C of[1.598,1.618]){const T=C===1.618?q:q+1,A=2*q+1-T;e.ironG.quad(E(T,.008,C),E(A,.008,C),E(A,-.008,C),E(T,-.008,C))}for(const C of[-.008,.008]){const T=C<0?q:q+1,A=2*q+1-T;e.ironG.quad(E(T,C,1.618),E(A,C,1.618),E(A,C,1.598),E(T,C,1.598))}}}u3(e),p3(e),s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function g3(e,o){const t=new L0,n=(c,h,u,l,p,g)=>{const[f,r]=et(o,t1+c,(u+l)/2);t.obox(f,r,o.ax,o.az,h,l-u,p,g)};t.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const c of[-.22,.22]){t.seed=0;for(const h of[c-.194,c+.194])n(h,.044,1.853,1.904,1.403,2.43);for(const h of[1.403,1.889,2.377]){n(c,.35,1.852,1.905,h,h+.052);const u=t1+c;h>1.404&&qo(t,o,h,u-.172,u+.172,1.852,1.896)}for(let h=0;h<22;h++){t.seed=1+h+(c>0?22:0);const u=1.456+.039*h+(h>=11?.052:0),l=(g,f,r)=>{const[i,d]=et(o,t1+c+g*.174,1.852+f);return[i,u+r,d]},p=(g,f,r,i)=>t.quad(l(1,g,f),l(-1,g,f),l(-1,r,i),l(1,r,i));p(0,0,0,.007),p(0,.007,.003,.0115),p(.003,.0115,.048,.034),p(.048,.024,0,0)}}const s=T0({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${t1};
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
}`}),a=new U0(t.build(),s);a.name="elena-grille-shutter",a.castShadow=a.receiveShadow=!0,e.add(a)}function w3(e,o){const{from:t,to:n}=Ze.lane,s=Q0(t,[n[0]-t[0],n[1]-t[1]]);g3(e,s),m3(e);const a=(y,k,M)=>{const[z,b]=et(s,y,k);return new Q(z,M,b)},c=a0(2461),h=new L0,u=[],l=[],p=new Q(0,1,0),g=(y,k,M,z)=>{const b=k.clone().sub(y).normalize(),S=new Q(-s.cx,0,-s.cz).cross(b).normalize(),E=b.clone().cross(S),q=(A,I,G)=>{const L=G*Math.PI/3;return A.clone().addScaledVector(S,I*Math.cos(L)).addScaledVector(E,I*Math.sin(L)).toArray()},C=y.clone().addScaledVector(b,-M*.55),T=k.clone().addScaledVector(b,z*.55);for(let A=0;A<6;A++)h.quad(q(C,M,A),q(C,M,A+1),q(T,z,A+1),q(T,z,A))},f=(y,k)=>{g(y,k,.007,.002);for(let M=0;M<9;M++){const z=y.clone().lerp(k,.2+.1*M),b=M*2.4+c()*.5,S=new Q(Math.cos(b),c()-.53,Math.sin(b)).normalize(),E=new Gs().setFromUnitVectors(p,S);E.multiply(new Gs().setFromAxisAngle(p,c()*Math.PI));const q=.061+.047*c();u.push(new Ve().compose(z,E,new Q(q,q,q))),l.push(new z0(.066,.147,.031).multiplyScalar(.58+c()*.83))}},r=(y,k,M)=>{const z=new g1(y),b=6*(y.length-1),S=z.getPoints(b),E=new Q(-s.cx,0,-s.cz),q=S.map((C,T)=>{const A=z.getTangent(T/b),I=E.clone().cross(A).normalize(),G=A.clone().cross(I),L=ee.lerp(k,M,T/b)*(1+.06*Math.cos(1.2*T));return Array.from({length:10},(D,_)=>{const F=_*Math.PI/5+.016*T,j=L*(1+.09*Math.cos(3*F+.13*T));return C.clone().addScaledVector(I,j*Math.cos(F)).addScaledVector(G,j*Math.sin(F)).toArray()})});for(let C=1;C<q.length;C++){const T=q[C-1],A=q[C];for(let I=0;I<10;I++)h.quad(T[I],T[(I+1)%10],A[(I+1)%10],A[I])}return S},i=a(28.33,1.875,1.015),d=r([a(28.28,1.83,0),a(28.29,1.87,.48),a(28.31,1.89,.82),i,a(28.43,1.84,1.19),a(28.47,1.79,1.36),a(28.46,1.81,1.58),a(28.41,1.84,1.74),a(28.34,1.87,1.88)],.064,.026),w=[r([i,a(28.27,1.89,1.14),a(28.2,1.87,1.23),a(28.03,1.85,1.26),a(27.79,1.82,1.39)],.044,.019),r([d[24],a(28.49,1.77,1.24),a(28.53,1.73,1.37)],.022,.006),r([d[48],a(28.23,1.86,1.93),a(28.06,1.85,2.04),a(27.94,1.82,2.18),a(27.81,1.81,2.42)],.029,.012),r([d[43],a(28.43,1.78,1.96),a(28.39,1.76,2.11),a(28.32,1.79,2.32)],.019,.005),r([d[17],a(28.33,1.78,.99),a(28.24,1.77,1.15)],.015,.005)];for(const y of w)for(let k=0;k<7;k++){const M=y[Math.round((y.length-1)*(.13+.14*k))],z=new Q((c()-.5)*.27,c()*.22-.075,(c()-.5)*.27);f(M,M.clone().add(z).addScaledVector(new Q(s.cx,0,s.cz),-.105))}for(let y=0;y<13;y++){const k=18.65+.1*y,M=Math.max(1.04,1.32-.341*(k-18.55)),z=a(k,M,.15),b=a(k,M,.35+c()*.09);g(z,b,.016,.011);for(let S=0;S<11;S++){const E=S*2.4+c()*.3,q=a(k+.105*Math.cos(E),M+.15*Math.sin(E),.43+c()*.21);f(z.clone().lerp(b,.35+.065*S),q)}}const x=new Ro;x.setAttribute("position",new we([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),x.setAttribute("uv",new we([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),x.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),x.computeVertexNormals();const v=new ic(x,o.leaves,u.length);u.forEach((y,k)=>{v.setMatrixAt(k,y),v.setColorAt(k,l[k])});const m=new U0(h.build(),o.bark);m.name="elena-grille-cane",v.name="elena-grille-leaves";for(const y of[m,v])y.castShadow=y.receiveShadow=!0,e.add(y)}const x3=new Set(B1.map(e=>e.id)),b3=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),w0=(e,o,t)=>[e,o,t],Y0=(e,o,t)=>new Q(e,o,t);function Zo(e){const o=[];for(const t of e){const n=o[o.length-1];(!n||Math.hypot(t[0]-n[0],t[1]-n[1])>.02)&&o.push([t[0],t[1]])}for(;o.length>1;){const t=o[0],n=o[o.length-1];if(Math.hypot(t[0]-n[0],t[1]-n[1])<=.02)o.pop();else break}return o}function cs(e,o){return Io(e)>0===o?e:[...e].reverse()}function y3(e){if(e.length<3||e.length>10)return!1;let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length],a=e[(t+2)%e.length],c=(s[0]-n[0])*(a[1]-s[1])-(s[1]-n[1])*(a[0]-s[0]);if(Math.abs(c)<1e-4)continue;const h=c>0?1:-1;if(o===0)o=h;else if(o!==h)return!1}return o!==0}function Oo(e){let o=1/0;for(const[t,n]of e)o=Math.min(o,it(t,n));return Number.isFinite(o)?o:-1}function Et(e,o,t,n,s,a,c,h,u,l=h){if(a<=1e-4||c<=1e-4||u<=h)return;const p=-s,g=n,f=a*.5,r=c*.5,i=(k,M)=>[o+n*k+p*M,t+s*k+g*M],d=i(-f,-r),w=i(f,-r),x=i(f,r),v=i(-f,r),m=h-l,y=(k,M)=>e.quad(w0(k[0],h,k[1]),w0(M[0],h,M[1]),w0(M[0],u,M[1]),w0(k[0],u,k[1]),0,m);y(w,d),y(x,w),y(v,x),y(d,v),e.quad(w0(d[0],u,d[1]),w0(v[0],u,v[1]),w0(x[0],u,x[1]),w0(w[0],u,w[1])),e.quad(w0(w[0],h,w[1]),w0(x[0],h,x[1]),w0(v[0],h,v[1]),w0(d[0],h,d[1]))}function ae(e,o,t,n,s,a,c=s,h=a,u=Math.min(s,c),l=e,p=e){const g=t[0]-o[0],f=t[1]-o[1],r=Math.hypot(g,f);if(r<.01||a<=s||h<=c)return;const i=g/r,w=-(f/r)*n*.5,x=i*n*.5,v=[o[0]-w,o[1]-x],m=[o[0]+w,o[1]+x],y=[t[0]-w,t[1]-x],k=[t[0]+w,t[1]+x],M=s-u,z=c-u;l.quadUV(w0(y[0],c,y[1]),w0(v[0],s,v[1]),w0(v[0],a,v[1]),w0(y[0],h,y[1]),[0,z],[r,M],[r,a-u],[0,h-u]),p.quadUV(w0(m[0],s,m[1]),w0(k[0],c,k[1]),w0(k[0],h,k[1]),w0(m[0],a,m[1]),[0,M],[r,z],[r,h-u],[0,a-u]),e.quadUV(w0(v[0],s,v[1]),w0(m[0],s,m[1]),w0(m[0],a,m[1]),w0(v[0],a,v[1]),[0,M],[n,M],[n,a-u],[0,a-u]),e.quadUV(w0(k[0],c,k[1]),w0(y[0],c,y[1]),w0(y[0],h,y[1]),w0(k[0],h,k[1]),[0,z],[n,z],[n,h-u],[0,h-u]),e.quad(w0(v[0],a,v[1]),w0(m[0],a,m[1]),w0(k[0],h,k[1]),w0(y[0],h,y[1])),e.quad(w0(y[0],c,y[1]),w0(k[0],c,k[1]),w0(m[0],s,m[1]),w0(v[0],s,v[1]))}function Ie(e,o,t,n,s,a=s,c=.08){const h=t[0]-o[0],u=t[1]-o[1],l=Math.hypot(h,u);if(l<.01)return;const p=h/l,g=u/l,f=-g,r=p,i=.02,d=[o[0]-p*i,o[1]-g*i],w=[t[0]+p*i,t[1]+g*i],x=n*.5,v=n*.34,m=c*.42;Rn(e,[[w0(d[0]-f*x,s,d[1]-r*x),w0(d[0]-f*x,s+m,d[1]-r*x),w0(d[0]+f*x,s+m,d[1]+r*x),w0(d[0]+f*x,s,d[1]+r*x)],[w0(w[0]-f*x,a,w[1]-r*x),w0(w[0]-f*x,a+m,w[1]-r*x),w0(w[0]+f*x,a+m,w[1]+r*x),w0(w[0]+f*x,a,w[1]+r*x)]]),Rn(e,[[w0(d[0]-f*x,s+m,d[1]-r*x),w0(d[0]-f*v,s+c,d[1]-r*v),w0(d[0]+f*v,s+c,d[1]+r*v),w0(d[0]+f*x,s+m,d[1]+r*x)],[w0(w[0]-f*x,a+m,w[1]-r*x),w0(w[0]-f*v,a+c,w[1]-r*v),w0(w[0]+f*v,a+c,w[1]+r*v),w0(w[0]+f*x,a+m,w[1]+r*x)]])}function Eo(e,o,t,n,s,a=[],c=n){const h=Zo(t),u=Io(h);if(h.length<3||Math.abs(u)<.1||s<=n)return;const l=u>0?h:[...h].reverse(),p=a.map(Zo).filter(r=>r.length>=3&&Math.abs(Io(r))>.05).map(r=>Io(r)<0?r:[...r].reverse());o.horizontal(l,s,!0,void 0,p),e.horizontal(l,n,!1,void 0,p);const g=n-c,f=(r,i)=>{const w=Io(r)>0===i?r:[...r].reverse();for(let x=0;x<w.length;x++){const v=w[x],m=w[(x+1)%w.length];Math.hypot(m[0]-v[0],m[1]-v[1])<1e-4||e.quad(w0(m[0],n,m[1]),w0(v[0],n,v[1]),w0(v[0],s,v[1]),w0(m[0],s,m[1]),0,g)}};f(l,!0);for(const r of p)f(r,!1)}function M3(e,o,t,n,s=[]){const a=Zo(t);if(a.length<3||Math.abs(Io(a))<.25)return;const c=cs(a,!0),h=s.map(Zo).filter(u=>u.length>=3&&Math.abs(Io(u))>.1).map(u=>cs(u,!1));for(let u=0;u<c.length;u++){const l=c[u],p=c[(u+1)%c.length],g=p[0]-l[0],f=p[1]-l[1],r=Math.hypot(g,f);if(r<.1)continue;const i=f/r,d=-g/r,w=(l[0]+p[0])*.5+i*.06,x=(l[1]+p[1])*.5+d*.06;Et(o,w,x,g/r,f/r,r+.16,.24,n-.06,n+.14)}if(h.length===0&&y3(c)){const[u,l]=nn(c),p=n+.12,g=n+.72,f=c.map(([i,d])=>[ht(i,u,.34),ht(d,l,.34)]),r=c.map(([i,d])=>{const w=i-u,x=d-l,v=Math.hypot(w,x)||1;return[i+w/v*.14,d+x/v*.14]});for(let i=0;i<c.length;i++){const d=(i+1)%c.length;e.quad(w0(r[d][0],p,r[d][1]),w0(r[i][0],p,r[i][1]),w0(f[i][0],g,f[i][1]),w0(f[d][0],g,f[d][1]))}e.horizontal(f,g,!0)}else Eo(e,e,c,n+.02,n+.24,h)}function Yc(e,o,t,n,s,a,c,h,u,l,p,g=!0){const f=o(e.base.glass),r=o(e.base.timberDark),i=o(e.plaster);Et(f,t+c*.02,n+h*.02,s,a,l,.04,u+.04,u+p-.04),Et(r,t+c*.032,n+h*.032,s,a,l+.06,.05,u,u+.05),Et(r,t+c*.032,n+h*.032,s,a,l+.06,.05,u+p-.05,u+p);for(const d of[-.5,0,.5])Et(r,t+s*(d*l)+c*.035,n+a*(d*l)+h*.035,s,a,.045,.05,u+.04,u+p-.04);if(Et(i,t+c*.055,n+h*.055,s,a,l+.14,.11,u-.05,u+.01),g){const d=l*.44;for(const w of[-1,1]){const x=w*(l*.5+d*.5+.03);Et(r,t+s*x+c*.04,n+a*x+h*.04,s,a,d,.04,u+.02,u+p-.02)}}}function Ao(e,o,t,n,s,a,c,h,u,l,p,g,f=.035){Et(t(e),n+h*(f*.5),s+u*(f*.5),a,c,p+.05,f,l-g*.5-.025,l+g*.5+.025),Et(t(o),n+h*(f+.012),s+u*(f+.012),a,c,p,.024,l-g*.5,l+g*.5)}function z3(e,o,t,n,s,a,c,h,u,l,p){const g=o(e.plaster),f=o(e.base.glass),r=o(e.base.timberDark),i=o(e.base.ironGreen),d=l*.5,w=u+p-d,x=10;for(let m=0;m<x;m++){const y=-d+l*m/x,k=-d+l*(m+1)/x,M=(y+k)*.5,z=Math.sqrt(Math.max(0,d*d-M*M)),b=k-y+.004;Et(f,t+s*M+c*.02,n+a*M+h*.02,s,a,b,.04,u+.03,w+z);const S=d+.07,E=Math.sqrt(Math.max(0,S*S-M*M));Et(g,t+s*M+c*.04,n+a*M+h*.04,s,a,b+.01,.06,w+z,w+E)}Et(g,t+c*.06,n+h*.06,s,a,l+.2,.12,u-.07,u+.02);for(const m of[-1,1])Et(r,t+s*(m*(d+.02))+c*.03,n+a*(m*(d+.02))+h*.03,s,a,.05,.05,u,w);const v=.065;for(const m of[-.72,-.36,0,.36,.72]){const y=m*d,k=w+Math.sqrt(Math.max(0,d*d-y*y))-.02;zt(i,Y0(t+s*y+c*v,u+.01,n+a*y+h*v),Y0(t+s*y+c*v,k,n+a*y+h*v),.012,.012,6)}for(const m of[u+.35,w])zt(i,Y0(t-s*d+c*v,m,n-a*d+h*v),Y0(t+s*d+c*v,m,n+a*d+h*v),.012,.012,6)}function pn(e,o,t,n,s,a,c,h,u,l,p,g=.22){const f=o(e.plaster),r=o(e.base.glass),i=o(e.base.ironBlack),d=o(e.base.timberDark),w=l*.5,x=Math.min(w,p*g),v=u+p-x,m=10;for(let y=0;y<m;y++){const k=-w+l*y/m,M=-w+l*(y+1)/m,z=(k+M)*.5,b=M-k+.004,S=z/w,E=v+x*Math.sqrt(Math.max(0,1-S*S));Et(i,t+s*z+c*.018,n+a*z+h*.018,s,a,b,.036,u+.02,E),Et(r,t+s*z+c*.032,n+a*z+h*.032,s,a,b,.022,u+.05,E-.03);const q=w+.08,C=z/q,T=v+(x+.08)*Math.sqrt(Math.max(0,1-C*C));Et(f,t+s*z+c*.048,n+a*z+h*.048,s,a,b+.012,.08,E,T)}for(const y of[-1,1])Et(f,t+s*(y*(w+.045))+c*.042,n+a*(y*(w+.045))+h*.042,s,a,.09,.075,u,v+.02),Et(d,t+s*(y*(w-.02))+c*.038,n+a*(y*(w-.02))+h*.038,s,a,.036,.035,u+.03,v);Et(d,t+c*.04,n+h*.04,s,a,.036,.035,u+.03,u+p-.04),Et(f,t+c*.06,n+h*.06,s,a,l+.2,.12,u-.055,u+.015),Et(i,t+c*.04,n+h*.04,s,a,l+.14,.04,u-.075,u-.055)}function S3(e,o){const t=o(e.plaster),n=o(e.base.ironBlack),s=o(e.base.steel),[a,c]=ho.wall.points,h=Po(ho.wall.top),u=.26,l=Math.max(1,Math.round(Sr/12));for(let i=0;i<l;i++){const d=i/l,w=(i+1)/l,x=[ht(a[0],c[0],d),ht(a[1],c[1],d)],v=[ht(a[0],c[0],w),ht(a[1],c[1],w)],m=it(x[0],x[1]),y=it(v[0],v[1]),k=Math.min(m,y);ae(t,x,v,u,m-.3,h,y-.3,h,k),ae(n,x,v,u+.025,h-.028,h+.004),Ie(t,x,v,u+.08,h,h,.09)}const p=us.ax,g=us.az,f=-us.cx,r=-us.cz;for(const i of[-2.5,-3.25,-4,-4.75,-5.5]){const[d,w]=$e(i,u*.5),v=it(d,w)+.16,m=.24;Et(t,d+f*.01,w+r*.01,p,g,m+.07,.03,v-.035,v+m+.035),Et(n,d+f*.022,w+r*.022,p,g,m,.024,v,v+m);for(const y of[.33,.67])Et(s,d+f*.034,w+r*.034,p,g,m-.02,.014,v+m*y-.01,v+m*y+.01)}}function k3(e,o){const t=o(e.plaster),n=o(e.base.terracotta),s=ho.gatehouse.ring,[a,c]=nn(s),h=it(a,c),u=Oo(s),l=h+ho.gatehouse.height;Eo(t,t,s,u-.3,l,[],h);const p=cs(Zo(s),!0);for(let g=0;g<p.length;g++){const f=p[g],r=p[(g+1)%p.length],i=r[0]-f[0],d=r[1]-f[1],w=Math.hypot(i,d),x=d/w,v=-i/w;Et(n,(f[0]+r[0])*.5+x*.05,(f[1]+r[1])*.5+v*.05,i/w,d/w,w+.16,.16,l-.14,l-.03),Ie(t,f,r,.3,l,l,.1)}for(const g of zo.windows){const f=s[g.face[0]],r=s[g.face[1]],i=r[0]-f[0],d=r[1]-f[1],w=Math.hypot(i,d),x=i/w,v=d/w;let m=d/w,y=-i/w;const k=ht(f[0],r[0],g.along),M=ht(f[1],r[1],g.along);(k-a)*m+(M-c)*y<0&&(m=-m,y=-y),z3(e,o,k,M,x,v,m,y,h+g.sill,g.width,g.height)}{const g=zo.plaque,f=s[g.face[0]],r=s[g.face[1]],i=r[0]-f[0],d=r[1]-f[1],w=Math.hypot(i,d),x=i/w,v=d/w;let m=d/w,y=-i/w;const k=ht(f[0],r[0],g.along),M=ht(f[1],r[1],g.along);(k-a)*m+(M-c)*y<0&&(m=-m,y=-y),Ao(e.base.ceramicWhite,e.base.ceramicBlue,o,k,M,x,v,m,y,h+g.y,g.width,g.height)}for(const g of zo.wings){const f=g.from,r=g.to,i=it(f[0],f[1]),d=it(r[0],r[1]);ae(t,f,r,g.thickness,i-.3,i+g.heights[0],d-.3,d+g.heights[1],Math.min(i,d)),Ie(t,f,r,g.thickness+.06,i+g.heights[0],d+g.heights[1],.07)}{const[g,f]=zo.plinth.at,[r,i]=zo.plinth.face,d=Math.hypot(r,i)||1,w=r/d,x=i/d,v=-x,m=w,y=it(g,f),k=zo.plinth.width,M=zo.plinth.height,z=zo.plinth.depth;Et(t,g,f,v,m,k,z,y-.3,y+M,y),Et(t,g,f,v,m,k+.08,z+.08,y+M,y+M+.06,y),Ao(e.base.ironBlack,e.base.ceramicWhite,o,g+w*(z*.5),f+x*(z*.5),v,m,w,x,y+M-.22,1.1,.22,.025)}{const g=zo.pillar,[f,r]=[-111.8,-64.1],[i,d]=g.face,w=Math.hypot(i,d)||1,x=i/w,v=d/w,m=-v,y=x,k=it(f,r)+.22,M=.38,z=1.55;Et(t,f,r,m,y,M,M,k-.5,k+z,k),Et(t,f,r,m,y,M+.07,M+.07,k+z,k+z+.055,k);const b=f+x*(M*.5),S=r+v*(M*.5);Ao(e.base.ironBlack,e.base.ceramicWhite,o,b,S,m,y,x,v,k+z*.68,M*.72,.22,.018),Ao(e.base.ceramicWhite,e.disabledBlue,o,b,S,m,y,x,v,k+z*.48,M*.66,.13,.018)}{const g=o(e.base.ironBlack),f=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let C=0;C+1<f.length;C++){const T=f[C],A=f[C+1],I=it(T[0],T[1]),G=it(A[0],A[1]),L=I+2.05,D=G+2.05;ae(t,T,A,.26,I-.35,L,G-.35,D,Math.min(I,G)),ae(g,T,A,.28,L-.025,L+.004,D-.025,D+.004),Ie(t,T,A,.32,L,D,.07)}const r=zo.juanGrisMouth,[i,d]=r.plaque.face,w=-d,x=i,[v,m]=r.plaque.at,y=it(v,m);Ao(e.base.ironBlack,e.base.ceramicWhite,o,v+i*.13,m+d*.13,w,x,i,d,y+r.plaque.y,r.plaque.width,r.plaque.height,.025);const[k,M]=r.planter.at,z=it(k,M);Et(t,k,M,w,x,r.planter.width,r.planter.depth,z-.25,z+r.planter.height,z),Et(o(e.base.soil),k,M,w,x,r.planter.width-.14,r.planter.depth-.14,z+r.planter.height-.04,z+r.planter.height+.02);const[b,S]=r.cctv.at,E=it(b,S),q=o(e.base.steel);zt(q,Y0(b,E-.2,S),Y0(b,E+r.cctv.poleHeight+.6,S),.025,.022,8),Et(o(e.base.painted),b+i*.1,S+d*.1,w,x,.14,.16,E+r.cctv.poleHeight+.48,E+r.cctv.poleHeight+.6)}{const g=o(e.base.ironBlack),f=o(e.base.glass),r=[-108.34,-73.47],i=.918,d=-.397,w=-.397,x=-.918,v=-w,m=-x,y=($,K)=>[r[0]+i*$+w*K,r[1]+d*$+x*K],k=y(4,4.4),M=y(30.5,4.4),z=it(k[0],k[1]),b=it(M[0],M[1]);ae(t,k,M,.26,z-.4,z+1.25,b-.4,b+1.25,Math.min(z,b)),ae(g,k,M,.28,z+1.22,z+1.255,b+1.22,b+1.255),Ie(t,k,M,.32,z+1.25,b+1.25,.06);const S=y(17.5,11.05),E=it(S[0],S[1]),q=24,C=8.5,T=7.4;Et(t,S[0],S[1],i,d,q,C,E-.5,E+T,E);const A=y(17.5-q*.5,6.8),I=y(17.5+q*.5,6.8),G=y(17.5-q*.5,15.3),L=y(17.5+q*.5,15.3),D=E+T+.42;for(const[$,K]of[[A,I],[I,L],[L,G],[G,A]])ae(t,$,K,.3,E+T-.05,D),ae(g,$,K,.32,D-.03,D+.004),Ie(t,$,K,.38,D,D,.07);const _=y(25.2,11.4),F=T+1.35;Et(t,_[0],_[1],i,d,7.2,7.6,E+T-.2,E+F,E),Et(g,_[0],_[1],i,d,7.32,7.72,E+F-.04,E+F),Et(t,_[0],_[1],i,d,7.46,7.86,E+F,E+F+.08,E);const j=y(22.6,6.8),B=it(j[0],j[1]);Et(g,j[0]+v*.03,j[1]+m*.03,i,d,2.35,.08,B-.05,B+2.55),Et(t,j[0]+v*.08,j[1]+m*.08,i,d,2.65,.14,B+2.55,B+2.75),Et(g,j[0]+v*.03,j[1]+m*.03,i,d,1.85,.08,B+3.45,B+5.75),Et(f,j[0]+v*.05,j[1]+m*.05,i,d,1.68,.04,B+3.5,B+5.68),Et(t,j[0]+v*.34,j[1]+m*.34,i,d,2.25,.68,B+3.28,B+3.45);const U=[j[0]-i*1.05+v*.62,j[1]-d*1.05+m*.62],ot=[j[0]+i*1.05+v*.62,j[1]+d*1.05+m*.62];zt(g,Y0(U[0],B+4.42,U[1]),Y0(ot[0],B+4.42,ot[1]),.022,.022,6);for(let $=0;$<=6;$++){const K=$/6,rt=ht(U[0],ot[0],K),yt=ht(U[1],ot[1],K);zt(g,Y0(rt,B+3.45,yt),Y0(rt,B+4.42,yt),.012,.012,5)}for(const $ of[10.5,16.5]){const K=y($,6.8);pn(e,o,K[0],K[1],i,d,v,m,E+4.15,1.25,1.35,.16)}}}function P3(e,o){const t=o(e.plaster),n=o(e.binDado),s=o(e.concrete),a=o(e.base.timberGreen),c=o(e.base.ironGreen),h=o(e.base.ironBlack),u=o(e.base.steel),l=o(e.base.lifeRing),p=o(e.base.glass),g=o(e.base.painted),f=je.binYard,r=f.front[0],i=f.front[1],d=f.northEnd[1],w=f.southEnd[1],x=f.roadFace[0],v=f.roadFace[1],m=it((r[0]+i[0])*.5,(r[1]+i[1])*.5),y=m+2.65,k=f.thickness;Eo(s,s,[r,i,d,x,v],m-.3,m+.02,[],m);{const[b,S]=$e(-11,-1.6),[E,q]=$e(-3,-1.6);ae(h,[b,S],[E,q],.12,m-.02,m+.03)}const z=(b,S,E)=>{const q=Math.hypot(S[0]-b[0],S[1]-b[1])||1;return[b[0]+(S[0]-b[0])*E/q,b[1]+(S[1]-b[1])*E/q]};{const b=Math.hypot(i[0]-r[0],i[1]-r[1]),S=(i[0]-r[0])/b,E=(i[1]-r[1])/b,q=E,C=-S,T=f.doorway.at-f.doorway.width*.5,A=f.doorway.at+f.doorway.width*.5,I=m+f.doorway.height,G=z(r,i,T),L=z(r,i,A);ae(t,r,G,k,m-.3,y,m-.3,y,m,t,n),ae(t,L,i,k,m-.3,y,m-.3,y,m,t,n),ae(t,G,L,k,I,y,I,y,m,t,n),Ie(t,r,i,k+.06,y,y,.07);const D=z(r,i,f.doorway.at);Et(h,D[0],D[1],S,E,f.doorway.width,.08,m-.05,I);for(const F of[-1,1]){const j=F*(f.doorway.width*.25);Et(a,D[0]+S*j+q*.03,D[1]+E*j+C*.03,S,E,f.doorway.width*.48,.05,m+.02,I-.02),Et(u,D[0]+S*(F*.08)+q*.065,D[1]+E*(F*.08)+C*.065,S,E,.025,.035,m+.95,m+1.15)}const _=(F,j)=>{const[B,U]=z(r,i,F);return[B+q*(k*.5),U+C*(k*.5),m+j]};{const[F,j,B]=_(5.5,1.93);Ao(e.base.ironBlack,e.base.ceramicWhite,o,F,j,S,E,q,C,B,.71,.95)}{const[F,j,B]=_(7.6,1.69);Ao(e.disabledBlue,e.base.ceramicWhite,o,F,j,S,E,q,C,B,.48,.48)}{const[F,j,B]=_(8.9,1.28);Et(l,F+q*.09,j+C*.09,S,E,.37,.18,B-.38,B+.38),Et(p,F+q*.185,j+C*.185,S,E,.16,.02,B+.04,B+.24);const[U,ot,$]=_(8.95,2.06);Ao(e.base.ceramicWhite,e.base.lifeRing,o,U,ot,S,E,q,C,$,.24,.32)}{const[F,j,B]=_(3.24,1.97);Et(g,F+q*.06,j+C*.06,S,E,.3,.12,B-.23,B+.23),Et(l,F+q*.115,j+C*.115,S,E,.2,.02,B-.15,B+.15)}{const[F,j]=z(r,i,9.1);Et(t,F+q*(k*.5+.25),j+C*(k*.5+.25),S,E,1,.5,m-.25,m+.45,m),Et(o(e.base.soil),F+q*(k*.5+.25),j+C*(k*.5+.25),S,E,.86,.36,m+.41,m+.46)}}{const b=Math.min(it(i[0],i[1]),it(d[0],d[1]));ae(t,i,d,k,b-.3,y,b-.3,y,m,t,n),Ie(t,i,d,k+.06,y,y,.07)}{const b=it(r[0],r[1]),S=it(w[0],w[1]);ae(t,r,w,k,b-.3,y,S-.3,y,m,n,t),Ie(t,r,w,k+.06,y,y,.07)}{const b=x[0]-d[0],S=x[1]-d[1],E=Math.hypot(b,S),q=b/E,C=S/E,T=-C,A=q,I=[d[0]+T*.16,d[1]+A*.16],G=[x[0]+T*.16,x[1]+A*.16];ae(n,I,G,.06,m-.05,Math.min(y,Po(ho.wall.top)),m-.05,Math.min(y,Po(ho.wall.top)),m,n,n);const[L,D]=$e(-.75,-.2);Ao(e.base.ironBlack,e.base.ceramicWhite,o,L,D,q,C,T,A,m+1.45,.7,.68)}{const b=Math.hypot(v[0]-x[0],v[1]-x[1]),S=(v[0]-x[0])/b,E=(v[1]-x[1])/b,q=E,C=-S,T=Math.min(it(x[0],x[1]),it(v[0],v[1])),A=f.streetDoor,I=Math.max(.02,A.at-A.width*.5),G=Math.min(b-.02,A.at+A.width*.5),L=z(x,v,I),D=z(x,v,G),_=T+A.height;I>.05&&ae(t,x,L,k,T-.3,y,T-.3,y,m,t,n),b-G>.05&&ae(t,D,v,k,T-.3,y,T-.3,y,m,t,n),ae(t,L,D,k,_,y,_,y,m,t,n),Ie(t,x,v,k+.06,y,y,.07);const F=z(x,v,A.at);Et(h,F[0],F[1],S,E,A.width,.08,T-.05,_),Et(a,F[0]+q*(k*.5+.04),F[1]+C*(k*.5+.04),S,E,A.width+.1,.06,T+.02,_+.02);for(let ot=-3;ot<=3;ot++){const $=ot*(A.width/7);Et(c,F[0]+S*$+q*(k*.5+.075),F[1]+E*$+C*(k*.5+.075),S,E,.03,.018,T+.04,_)}const j=[x[0]-S*1.65+q*(k*.5+.09),x[1]-E*1.65+C*(k*.5+.09)],B=[v[0]-S*.35+q*(k*.5+.09),v[1]-E*.35+C*(k*.5+.09)];ae(h,j,B,.14,_+.02,_+.14);for(const ot of[-.52,.52])Et(u,F[0]+S*ot+q*(k*.5+.08),F[1]+E*ot+C*(k*.5+.08),S,E,.09,.08,_-.04,_+.09);const U=z(x,v,1.9);Et(g,U[0]+q*(k*.5+.04),U[1]+C*(k*.5+.04),S,E,.14,.08,T+1.15,T+1.38),Et(h,U[0]+q*(k*.5+.07),U[1]+C*(k*.5+.07),S,E,.16,.14,T+2.38,T+2.52)}{const b=r,S=[-41.6,30.35],E=it(b[0],b[1]),q=it(S[0],S[1]),C=2.05,T=1.55;ae(t,b,S,.24,E-.3,E+C,q-.3,q+T,Math.min(E,q)),Ie(t,b,S,.3,E+C,q+T,.07);const A=S[0]-b[0],I=S[1]-b[1],G=Math.hypot(A,I),L=A/G,D=I/G,_=-D,F=L,j=o(e.base.pot),B=o(e.base.soil),U=o(e.leaf);U.seed=.65;for(let ot=0;ot<5;ot++){const $=.14+ot*.18,K=ht(b[0],S[0],$)+_*.2,rt=ht(b[1],S[1],$)+F*.2,vt=it(K,rt)+1.05+ot%2*.26;Et(j,K,rt,L,D,.2,.16,vt-.16,vt-.04),Et(j,K,rt,L,D,.26,.2,vt-.04,vt+.06),Et(B,K,rt,L,D,.21,.15,vt+.04,vt+.08),Et(U,K+_*.02,rt+F*.02,L,D,.24,.18,vt+.07,vt+.24)}}}function A3(e,o){const t=o(e.plaster),n=o(e.base.roof),s=o(e.maroonMetal),a=o(e.base.ironBlack),c=o(e.base.ironGreen),h=o(e.greyBin),u=o(e.base.steel),l=o(e.base.timberDark),p=o(e.base.timberBench),g=o(e.base.painted),f=je.recess.points,r=Po(je.recess.top);for(let i=0;i+1<f.length;i++){const d=f[i],w=f[i+1],x=it(d[0],d[1]),v=it(w[0],w[1]);ae(t,d,w,je.recess.thickness,x-.3,r,v-.3,r,Math.min(x,v)),Ie(t,d,w,je.recess.thickness+.06,r,r,.07)}{const i=f[0],d=f[1],w=d[0]-i[0],x=d[1]-i[1],v=Math.hypot(w,x),m=w/v,y=x/v,k=y,M=-m,z=[i[0]+m*.65+k*.34,i[1]+y*.65+M*.34],b=[d[0]-m*.75+k*.34,d[1]-y*.75+M*.34],S=it(z[0],z[1])+.12,E=it(b[0],b[1])+.12,q=.44;ae(t,z,b,.42,S-.3,S+q,E-.3,E+q,Math.min(S,E)),Ie(t,z,b,.5,S+q,E+q,.07);for(const C of[.16,.22]){const T=i[0]+m*.155+k*C,A=i[1]+y*.155+M*C;zt(g,Y0(T,S-.1,A),Y0(T,r-.04,A),.02,.02,8)}}{const i=je.buildings[0],d=i.ring,w=Po(i.top),x=Oo(d),[v,m]=nn(d),y=it(v,m)+.12;Eo(t,t,d,x-.3,w,[],y);const k=cs(Zo(d),!0),M=k.map(([$,K])=>{const rt=$-v,yt=K-m,vt=Math.hypot(rt,yt)||1;return[$+rt/vt*.18,K+yt/vt*.18]}),z=k.map(([$,K])=>[ht($,v,.32),ht(K,m,.32)]);Eo(n,n,M,w-.06,w+.05);for(let $=0;$<M.length;$++){const K=($+1)%M.length;n.quad(w0(M[K][0],w+.05,M[K][1]),w0(M[$][0],w+.05,M[$][1]),w0(z[$][0],w+.24,z[$][1]),w0(z[K][0],w+.24,z[K][1]))}n.horizontal(z,w+.24,!0);const b=d[3],S=d[2],E=S[0]-b[0],q=S[1]-b[1],C=Math.hypot(E,q),T=E/C,A=q/C,I=A,G=-T,L=Math.min(it(b[0],b[1]),it(S[0],S[1]))+.12,D=($,K,rt,yt)=>{const vt=b[0]+T*$,t0=b[1]+A*$,Jt=Math.min(L+rt,w-.16);Et(a,vt+I*.02,t0+G*.02,T,A,K+.08,.05,L,Jt+.04,L),Et(s,vt+I*.036,t0+G*.036,T,A,K,.04,L+.02,Jt,L),yt&&Et(a,vt+I*.058,t0+G*.058,T,A,.03,.02,L+.02,Jt),Ao(e.base.ironBlack,e.yellowBin,o,vt+T*(K*.26)+I*.055,t0+A*(K*.26)+G*.055,T,A,I,G,(L+Jt)*.56,.18,.22,.018)};D(1.42,1.78,2.04,!0),D(3.38,.94,1.88,!1);const _=d[0],F=d[1],j=1.15,B=8,U=[.06,.35,.65,.94],ot=[];for(const $ of U){const K=[ht(b[0],S[0],$),ht(b[1],S[1],$)],rt=[ht(_[0],F[0],$),ht(_[1],F[1],$)],yt=[];for(let vt=0;vt<=B;vt++){const t0=vt/B,Jt=w+.1+Math.sin(t0*Math.PI)*j;yt.push(Y0(ht(K[0],rt[0],t0),Jt,ht(K[1],rt[1],t0)))}ot.push(yt);for(let vt=0;vt<B;vt++)zt(c,yt[vt],yt[vt+1],.018,.018,6)}for(let $=1;$<B;$++)for(let K=0;K+1<ot.length;K++)zt(c,ot[K][$],ot[K+1][$],.01,.01,5)}{const[i,d]=je.serviceGate.points,w=Math.min(it(i[0],i[1]),it(d[0],d[1]))+.12,x=w+je.serviceGate.height,v=d[0]-i[0],m=d[1]-i[1],y=Math.hypot(v,m),k=v/y,M=m/y,z=M,b=-k,S=(i[0]+d[0])*.5,E=(i[1]+d[1])*.5;Et(h,S,E,k,M,y,.08,w-.2,x),Et(a,S+z*.045,E+b*.045,k,M,.035,.025,w,x),Et(u,S+z*.045,E+b*.045,k,M,y+.06,.03,x-.05,x+.02)}{const i=je.buildings[1],d=i.ring,w=Po(i.top),x=Oo(d),[v,m]=nn(d),y=it(v,m)+.12;Eo(t,t,d,x-.3,w,[],y);const k=cs(Zo(d),!0);for(let L=0;L<k.length;L++)Ie(t,k[L],k[(L+1)%k.length],.24,w,w,.06);const M=d[3],z=d[2],b=z[0]-M[0],S=z[1]-M[1],E=Math.hypot(b,S),q=b/E,C=S/E,T=C,A=-q,I=(M[0]+z[0])*.5,G=(M[1]+z[1])*.5;Et(a,I+T*.02,G+A*.02,q,C,.86,.04,y+.4,w-.25),Et(h,I+T*.036,G+A*.036,q,C,.78,.03,y+.44,w-.29)}{const[i,d]=je.slattedGate.points,w=it(i[0],i[1]),x=it(d[0],d[1]),v=je.slattedGate.height,m=d[0]-i[0],y=d[1]-i[1],k=Math.hypot(m,y),M=m/k,z=y/k,b=z,S=-M;ae(l,i,d,.08,w-.3,w+v,x-.3,x+v);const E=4;for(let C=0;C<=E;C++){const T=C/E,A=ht(i[0],d[0],T),I=ht(i[1],d[1],T),G=ht(w,x,T);Et(a,A,I,M,z,.09,.14,G-.3,G+v+.04)}const q=15;for(let C=0;C<q;C++){const T=.12+C/q*(v-.2),A=[i[0]+b*.055,i[1]+S*.055],I=[d[0]+b*.055,d[1]+S*.055];ae(p,A,I,.03,w+T,w+T+.09,x+T,x+T+.09)}}}function I3(e,o){const t=o(e.plaster),n=o(e.base.roof),s=o(e.base.terracotta),a=o(e.sandstone),c=o(e.concrete),h=o(e.base.ironBlack),u=o(e.base.steel),l=o(e.base.glass),p=o(e.base.timberDark),g=nc.buildings,f=v=>g.find(m=>m.id===v),r=je.hotelWing.ring,i=Po(je.hotelWing.top),d=Oo(r);Eo(t,n,r,d-.35,i,[],d);{const v=r[2],m=r[1],y=m[0]-v[0],k=m[1]-v[1],M=Math.hypot(y,k),z=y/M,b=k/M,S=-b,E=z;Et(s,(v[0]+m[0])*.5+S*.08,(v[1]+m[1])*.5+E*.08,z,b,M+.2,.24,i-.14,i+.08),Et(h,(v[0]+m[0])*.5+S*.05,(v[1]+m[1])*.5+E*.05,z,b,M+.12,.08,i-.18,i-.14);{const C=[v[0]+z*6+S*.14,v[1]+b*6+E*.14],T=[v[0]+z*27+S*.14,v[1]+b*27+E*.14],A=it(C[0],C[1]),I=it(T[0],T[1]);ae(a,C,T,.26,A-.3,A+.72,I-.3,I+.72,Math.min(A,I)),Ie(c,C,T,.32,A+.72,I+.72,.05)}const q=va.features.find(C=>C.id==="picasso-stone-plinth");if(q){const[C,T]=q.points,A=it(C[0],C[1]),I=it(T[0],T[1]);ae(a,C,T,.24,A-.3,A+q.height,I-.3,I+q.height,Math.min(A,I)),Ie(c,C,T,.3,A+q.height,I+q.height,.05)}{const C=va.ramp.ring,T=Oo(C),A=T+va.ramp.rise,I=C[0],G=C[1],L=C[3],D=4;for(let j=0;j<D;j++){const B=j/D,U=(j+1)/D,ot=ht(T+.16,A,U),$=[ht(I[0],G[0],B),ht(I[1],G[1],B)],K=[ht(I[0],G[0],U),ht(I[1],G[1],U)],rt=[ht(L[0],C[2][0],U),ht(L[1],C[2][1],U)],yt=[ht(L[0],C[2][0],B),ht(L[1],C[2][1],B)];Ke(c,[w0($[0],ot,$[1]),w0(yt[0],ot,yt[1]),w0(rt[0],ot,rt[1]),w0(K[0],ot,K[1])],0,T-.25)}const _=Y0(I[0],T+.96,I[1]),F=Y0(G[0],A+.96,G[1]);zt(h,_,F,.02,.02,8),zt(h,Y0(I[0],T+.52,I[1]),Y0(G[0],A+.52,G[1]),.014,.014,6);for(let j=0;j<=3;j++){const B=j/3,U=ht(I[0],G[0],B),ot=ht(I[1],G[1],B),$=ht(T,A,B);zt(h,Y0(U,$-.1,ot),Y0(U,$+.96,ot),.018,.018,6)}}for(const C of[9.5,13.5,17.5,21.5,25.5]){const T=v[0]+z*C,A=v[1]+b*C,I=i-1.18,G=1.24,L=1.18;Et(h,T+S*.025,A+E*.025,z,b,G,.05,I-L*.5,I+L*.5);for(let D=0;D<=4;D++){const _=ht(-G*.5,G*.5,D/4);Et(t,T+z*_+S*.055,A+b*_+E*.055,z,b,.075,.07,I-L*.5-.04,I+L*.5+.04);const F=ht(-L*.5,L*.5,D/4);Et(t,T+S*.055,A+E*.055,z,b,G+.08,.07,I+F-.038,I+F+.038)}}}const w=f("6465301UF1366N_part2");if(w){const v=w.ring,m=Oo(v),y=Po(3.15);Eo(t,t,v,m-.35,y,[],m);const k=cs(Zo(v),!0),[M,z]=nn(k),b=k.map(([q,C])=>{const T=q-M,A=C-z,I=Math.hypot(T,A)||1;return[q+T/I*.34,C+A/I*.34]});Eo(t,c,b,y-.18,y+.06);const S=v[7],E=v[0];zt(u,Y0(S[0],y+.95,S[1]),Y0(E[0],y+.95,E[1]),.02,.02,6);for(let q=0;q<=5;q++){const C=q/5,T=ht(S[0],E[0],C),A=ht(S[1],E[1],C);zt(u,Y0(T,y,A),Y0(T,y+.95,A),.016,.016,6)}}const x=f("6465301UF1366N_part4");if(x){const v=x.ring,m=Oo(v),y=Po(12.8);Eo(t,c,v,m-.4,y,[],m);const k=cs(Zo(v),!0);for(let _=0;_<k.length;_++){const F=k[_],j=k[(_+1)%k.length];ae(t,F,j,.32,y-.05,y+.55),ae(h,F,j,.35,y+.51,y+.555),Ie(s,F,j,.4,y+.55,y+.55,.08)}const M=[-20.86,10.89],z=[11.55,48.76],b=z[0]-M[0],S=z[1]-M[1],E=Math.hypot(b,S),q=b/E,C=S/E,T=-C,A=q,I=[Po(4.1),Po(6.95),Po(9.8)],G=1.45,L=11,D=(E-2)/L;for(const _ of I){const F=(M[0]+z[0])*.5+T*(G*.5),j=(M[1]+z[1])*.5+A*(G*.5);Et(t,F,j,q,C,E-.4,G,_-.22,_),Et(h,(M[0]+z[0])*.5+T*(G-.06),(M[1]+z[1])*.5+A*(G-.06),q,C,E-.45,.09,_-.255,_-.22);const B=_+.08,U=_+1.02,ot=M[0]+q*.35+T*(G-.06),$=M[1]+C*.35+A*(G-.06),K=z[0]-q*.35+T*(G-.06),rt=z[1]-C*.35+A*(G-.06);zt(h,Y0(ot,U,$),Y0(K,U,rt),.024,.024,6),zt(h,Y0(ot,B,$),Y0(K,B,rt),.018,.018,6);const yt=Math.floor((E-.7)/.36);for(let vt=0;vt<=yt;vt++){const t0=vt/yt,Jt=ht(ot,K,t0),b0=ht($,rt,t0),A0=vt%11===0?.022:.011;zt(h,Y0(Jt,_,b0),Y0(Jt,U,b0),A0,A0,4)}for(let vt=0;vt<=L;vt++){const t0=1+vt*D,Jt=M[0]+q*t0+T*(G*.48),b0=M[1]+C*t0+A*(G*.48);if(Et(t,Jt,b0,q,C,.18,G*.92,_,_+2.65),vt<L){const A0=1+(vt+.5)*D,Rt=M[0]+q*A0,ft=M[1]+C*A0,jt=D*.68;Et(h,Rt+T*.025,ft+A*.025,q,C,jt+.06,.05,_+.01,_+2.26),Et(l,Rt+T*.052,ft+A*.052,q,C,jt-.02,.035,_+.04,_+2.21),Et(t,Rt+T*.09,ft+A*.09,q,C,jt+.24,.14,_+2.26,_+2.38);for(const Zt of[-1,1])Et(t,Rt+q*(Zt*(jt*.5+.065))+T*.085,ft+C*(Zt*(jt*.5+.065))+A*.085,q,C,.11,.13,_,_+2.28);Et(p,Rt+T*.072,ft+A*.072,q,C,jt+.06,.055,_+2.2,_+2.26),Et(p,Rt+T*.072,ft+A*.072,q,C,jt+.06,.055,_,_+.05);for(const Zt of[-.5,0,.5])Et(p,Rt+q*(Zt*jt)+T*.074,ft+C*(Zt*jt)+A*.074,q,C,.058,.055,_+.04,_+2.22)}}}Et(t,(M[0]+z[0])*.5+T*(G*.52),(M[1]+z[1])*.5+A*(G*.52),q,C,E-.2,G+.1,y-.24,y),Et(h,(M[0]+z[0])*.5+T*(G+.01),(M[1]+z[1])*.5+A*(G+.01),q,C,E-.24,.09,y-.275,y-.24)}}function T3(e,o){const t=o(e.plaster),n=o(e.base.terracotta),s=o(e.base.ironBlack),a=o(e.base.steel),c=o(e.base.painted),h=o(e.base.timberDark),u=o(e.base.awning);{const[l,p]=_s.tower.centre,g=_s.tower.turn*Math.PI/180,f=Math.cos(g),r=Math.sin(g),i=Po(_s.tower.top),d=it(l,p),w=d-.35,x=2.7*.5,v=2.15*.5,m=(A,I,G)=>[l+A*f-I*r,G,p+A*r+I*f],y=[[-1,-1],[1,-1],[1,1],[-1,1]],k=y.map(([A,I])=>m(A*x,I*x,w)),M=y.map(([A,I])=>m(A*v,I*v,i));for(let A=0;A<4;A++){const I=(A+1)%4;t.quadUV(k[I],k[A],M[A],M[I],[0,w-d],[2.7,w-d],[2.42,i-d],[.28,i-d])}t.quad(M[0],M[3],M[2],M[1]),t.quad(k[0],k[1],k[2],k[3]),Et(s,l,p,f,r,2.22,2.22,i-.195,i-.16),Et(t,l,p,f,r,2.3,2.3,i-.16,i+.06);const z=i-1.56,b=i-.34,S=((z+b)*.5-w)/(i-w),E=ht(x,v,S),q=[{nx:r,nz:-f,tx:f,tz:r},{nx:f,nz:r,tx:-r,tz:f},{nx:-r,nz:f,tx:-f,tz:-r},{nx:-f,nz:-r,tx:r,tz:-f}];for(const A of q)for(const I of[-.36,0,.36]){const G=l+A.nx*(E+.012)+A.tx*I,L=p+A.nz*(E+.012)+A.tz*I;Et(s,G+A.nx*.008,L+A.nz*.008,A.tx,A.tz,.13,.036,z,b);for(const D of[-1,1])Et(t,G+A.tx*(D*.088)+A.nx*.032,L+A.tz*(D*.088)+A.nz*.032,A.tx,A.tz,.048,.075,z-.04,b+.04);Et(t,G+A.nx*.034,L+A.nz*.034,A.tx,A.tz,.224,.078,b,b+.05),Et(t,G+A.nx*.034,L+A.nz*.034,A.tx,A.tz,.224,.078,z-.05,z)}const C=i+2.85;Et(a,l,p,f,r,.24,.24,i+.04,i+.12),zt(a,Y0(l,i+.06,p),Y0(l,C,p),.032,.018,8);const T=(A,I,G,L,D)=>{const _=-G,F=I;zt(a,Y0(l-I*L*.4,A,p-G*L*.4),Y0(l+I*L*.6,A,p+G*L*.6),.014,.012,6);for(let j=0;j<D;j++){const B=j/(D-1),U=l+I*ht(-L*.38,L*.56,B),ot=p+G*ht(-L*.38,L*.56,B),$=ht(.44,.19,B);zt(a,Y0(U-_*$,A,ot-F*$),Y0(U+_*$,A,ot+F*$),.009,.009,5)}};T(i+1.88,f,r,1.35,6),T(i+2.58,-r,f,1.05,5)}{const l=n1.ninetyMiles,p=l.ring,g=Po(l.top),f=Oo(p);Eo(t,t,p,f-.35,g,[],f);const r=cs(Zo(p),!0);for(let A=0;A<r.length;A++){const I=r[A],G=r[(A+1)%r.length];Ie(t,I,G,.28,g,g,.08)}const i=p[0],d=p[1],w=d[0]-i[0],x=d[1]-i[1],v=Math.hypot(w,x),m=w/v,y=x/v,[k,M]=nn(p);let z=x/v,b=-w/v;((i[0]+d[0])*.5-k)*z+((i[1]+d[1])*.5-M)*b<0&&(z=-z,b=-b);const S=n1.sign,E=i[0]+m*S.along,q=i[1]+y*S.along;Ao(e.base.painted,e.base.ironBlack,o,E,q,m,y,z,b,g-S.below-S.height*.5,S.width,S.height,.04);const C=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],T=[2.45,2.2,2];for(let A=0;A+1<C.length;A++){const I=C[A],G=C[A+1],L=it(I[0],I[1]),D=it(G[0],G[1]),_=T[A];ae(t,I,G,.26,L-.3,L+_,D-.3,D+_,Math.min(L,D)),Ie(t,I,G,.32,L+_,D+_,.07);const F=G[0]-I[0],j=G[1]-I[1],B=Math.hypot(F,j),U=F/B,ot=j/B,$=ot,K=-U,rt=(I[0]+G[0])*.5,yt=(I[1]+G[1])*.5,vt=(L+D)*.5;if(A===0){Et(s,rt+$*.13,yt+K*.13,U,ot,1.35,.05,vt,vt+2.05),Et(c,rt+$*.15,yt+K*.15,U,ot,1.25,.04,vt+.02,vt+2);const t0=[rt-U*1.4+$*.14,yt-ot*1.4+K*.14],Jt=[rt+U*1.4+$*.14,yt+ot*1.4+K*.14],b0=[Jt[0]+$*.95,Jt[1]+K*.95],A0=[t0[0]+$*.95,t0[1]+K*.95];Ke(u,[w0(t0[0],vt+2.35,t0[1]),w0(Jt[0],vt+2.35,Jt[1]),w0(b0[0],vt+2,b0[1]),w0(A0[0],vt+2,A0[1])],.06)}else A===1&&(Et(s,rt+$*.13,yt+K*.13,U,ot,1.05,.05,vt,vt+1.9),Et(h,rt+$*.15,yt+K*.15,U,ot,.96,.04,vt+.02,vt+1.86))}}{const l=n1.gardenWall,p=l.points;for(let g=0;g+1<p.length;g++){const f=p[g],r=p[g+1],i=it(f[0],f[1]),d=it(r[0],r[1]);ae(t,f,r,l.thickness,i-.3,i+l.height,d-.3,d+l.height,Math.min(i,d)),Ie(t,f,r,l.thickness+.06,i+l.height,d+l.height,.07)}for(const g of[p[0],p[p.length-1]]){const f=it(g[0],g[1]);Et(t,g[0],g[1],1,0,.34,.34,f-.3,f+l.height+.12,f),Et(n,g[0],g[1],1,0,.4,.4,f+l.height+.12,f+l.height+.18)}}}function E3(e,o){const t=o(e.plaster),n=o(e.base.terracotta),s=o(e.concrete),a=o(e.sandstone),c=o(e.base.ironGreen),h=o(e.base.ironBlack),u=o(e.base.painted);{const l=_s.eastTerrace,p=l.ring,g=[p[2],p[1],p[0]];for(let G=0;G+1<g.length;G++){const L=g[G],D=g[G+1],_=Math.hypot(D[0]-L[0],D[1]-L[1]),F=Math.max(1,Math.round(_/5));for(let j=0;j<F;j++){const B=[ht(L[0],D[0],j/F),ht(L[1],D[1],j/F)],U=[ht(L[0],D[0],(j+1)/F),ht(L[1],D[1],(j+1)/F)],ot=it(B[0],B[1]),$=it(U[0],U[1]);ae(t,B,U,l.wallThickness,ot-.3,ot+l.wallHeight,$-.3,$+l.wallHeight,Math.min(ot,$)),Ie(n,B,U,l.wallThickness+.08,ot+l.wallHeight,$+l.wallHeight,.07)}}const f=Oo(p);Eo(s,s,p,f-.3,f+.14);const r=nc.buildings.find(G=>G.id==="6465801UF1366N_part3"),i=p[3],d=p[4],x=(it(i[0],i[1])+it(d[0],d[1]))*.5+3.6;if(r){const G=Oo(r.ring);Eo(t,t,r.ring,G-.35,x,[],G)}const v=d[0]-i[0],m=d[1]-i[1],y=Math.hypot(v,m),k=v/y,M=m/y,z=-M,b=k,S=1.8,E=.2,q=[i[0]-k*.2,i[1]-M*.2],C=[d[0]+k*.2,d[1]+M*.2],T=[C[0]+z*S,C[1]+b*S],A=[q[0]+z*S,q[1]+b*S];Ke(t,[w0(q[0],x,q[1]),w0(A[0],x,A[1]),w0(T[0],x,T[1]),w0(C[0],x,C[1])],E);const I=x-E;for(let G=.9;G<=y-.5;G+=2.6){const L=[i[0]+k*G-z*.08,i[1]+M*G-b*.08],D=[i[0]+k*G+z*(S-.14),i[1]+M*G+b*(S-.14)];ae(t,L,D,.22,I-.34,I+.02,I-.22,I+.02)}}{const l=bc.points,p=1.95,g=bc.thickness;for(let f=0;f+1<l.length;f++){const r=l[f],i=l[f+1],d=i[0]-r[0],w=i[1]-r[1],x=Math.hypot(d,w),v=d/x,m=w/x,y=m,k=-v,M=Math.max(2,Math.round(x/4.4));for(let z=0;z<M;z++){const b=[ht(r[0],i[0],z/M),ht(r[1],i[1],z/M)],S=[ht(r[0],i[0],(z+1)/M),ht(r[1],i[1],(z+1)/M)],q=it((b[0]+S[0])*.5,(b[1]+S[1])*.5)+p,C=Math.min(it(b[0],b[1]),it(S[0],S[1]));ae(t,b,S,g,C-.3,q,C-.3,q,C),Ie(t,b,S,g+.06,q,q,.07);const T=it(b[0],b[1]);Et(t,b[0]+y*.1,b[1]+k*.1,v,m,.38,g+.22,T-.3,q+.08,T),Et(t,b[0]+y*.1,b[1]+k*.1,v,m,.44,g+.28,q+.08,q+.14)}if(f===l.length-2){const z=it(i[0],i[1]);Et(t,i[0]+y*.08,i[1]+k*.08,v,m,.4,g+.2,z-.3,z+p+.1,z)}if(f===1){const z=[ht(r[0],i[0],.42),ht(r[1],i[1],.42)],b=it(z[0],z[1])+.12,S=1.48,E=1.76;Et(h,z[0]+y*(g*.5+.01),z[1]+k*(g*.5+.01),v,m,S+.08,.04,b-.04,b+E+.04);for(const q of[-1,1]){Et(u,z[0]+v*(q*S*.25)+y*(g*.5+.025),z[1]+m*(q*S*.25)+k*(g*.5+.025),v,m,S*.47,.04,b,b+E);for(const C of[.35,1.4])Et(h,z[0]+v*(q*S*.4)+y*(g*.5+.05),z[1]+m*(q*S*.4)+k*(g*.5+.05),v,m,.22,.016,b+C,b+C+.035)}}}}{const l=[[25.6,97.35],[24.5,96.17],[18.5,99.6],[11.5,102]],p=.9,g=1.42;for(let f=0;f+1<l.length;f++){const r=l[f],i=l[f+1],d=it(r[0],r[1]),w=it(i[0],i[1]),x=Math.min(d,w);ae(a,r,i,.32,d-.35,d+p,w-.35,w+p,x),Ie(s,r,i,.38,d+p,w+p,.06);const v=Math.hypot(i[0]-r[0],i[1]-r[1]),m=d+p+.06+g,y=w+p+.06+g,k=d+p+.14,M=w+p+.14;zt(c,Y0(r[0],m,r[1]),Y0(i[0],y,i[1]),.022,.022,6),zt(c,Y0(r[0],k,r[1]),Y0(i[0],M,i[1]),.018,.018,6);const z=Math.max(1,Math.round(v/2.2));for(let S=0;S<=z;S++){const E=S/z,q=ht(r[0],i[0],E),C=ht(r[1],i[1],E),T=ht(d+p+.04,w+p+.04,E),A=ht(m+.04,y+.04,E);Et(c,q,C,1,0,.055,.055,T,A)}const b=Math.max(2,Math.floor(v/.15));for(let S=1;S<b;S++){const E=S/b,q=ht(r[0],i[0],E),C=ht(r[1],i[1],E),T=ht(k,M,E),A=ht(m,y,E);zt(c,Y0(q,T,C),Y0(q,A,C),.01,.01,4)}}}}function C3(e,o){const t=o(e.plaster),n=o(e.base.roof),s=o(e.base.terracotta),a=o(e.concrete),c=o(e.base.glass),h=o(e.base.timberDark),u=o(e.base.timber),l=o(e.azulejo),p=o(e.base.ironBlack),g=o(e.base.steel),f=nc.buildings;for(const r of f){if(!r.floors||r.floors<=0||!r.ring||r.ring.length<3||x3.has(r.id)||b3.has(r.id))continue;const i=Zo(r.ring);if(i.length<3||Math.abs(Io(i))<1)continue;const[d,w,x,v]=fc(i),[m,y]=nn(i),k=m>=-118&&x>=-118,M=m>=-136&&y<=-25;if(!k&&!M||d>44||v<-85||w>106)continue;const z=Oo(i),b=it(m,y),S=r.floors>=5,E=r.id==="6364501UF1366S_part5",q=r.id==="6365201UF1366N_part2",C=r.id==="6265501UF1366N_part4",T=r.id==="6265501UF1366N_part5",A=S?Oe(r.floors,5,11)*3.05:C?3.45:r.floors===1?3.25:6.15,I=b+A,G=E||C||T;if(Eo(t,S?a:G?t:n,i,z-.45,I,r.holes??[],z),S){const L=cs(i,!0);for(let D=0;D<L.length;D++){const _=L[D],F=L[(D+1)%L.length];ae(t,_,F,.34,I-.05,I+.7),ae(p,_,F,.36,I+.66,I+.705),Ie(t,_,F,.4,I+.7,I+.7,.07);const j=F[0]-_[0],B=F[1]-_[1],U=Math.hypot(j,B);if(U<4)continue;const ot=j/U,$=B/U,K=B/U,rt=-j/U,yt=Math.min(r.floors,10);for(let vt=1;vt<yt;vt++){const t0=b+vt*3.05;Et(t,(_[0]+F[0])*.5+K*.25,(_[1]+F[1])*.5+rt*.25,ot,$,U-.8,.5,t0-.14,t0+.08),Et(p,(_[0]+F[0])*.5+K*.44,(_[1]+F[1])*.5+rt*.44,ot,$,U-.85,.08,t0-.175,t0-.14);for(let Jt=2;Jt<U-1.8;Jt+=3.8)Et(p,_[0]+ot*Jt+K*.02,_[1]+$*Jt+rt*.02,ot,$,2.2,.04,t0+.12,t0+2.18),Et(c,_[0]+ot*Jt+K*.04,_[1]+$*Jt+rt*.04,ot,$,2.06,.03,t0+.16,t0+2.14)}}}else{const L=cs(i,!0);if(G)for(let D=0;D<L.length;D++){const _=L[D],F=L[(D+1)%L.length];ae(t,_,F,.28,I-.05,I+.34),ae(p,_,F,.3,I+.31,I+.345),Ie(t,_,F,.34,I+.34,I+.34,.07)}else M3(n,s,i,I,r.holes??[]);for(let D=0;D<L.length;D++){if(E&&(D===4||D===8||D===19)||q&&(D===0||D===6)||C||T)continue;const _=L[D],F=L[(D+1)%L.length],j=F[0]-_[0],B=F[1]-_[1],U=Math.hypot(j,B);if(U<3.6)continue;const ot=(_[0]+F[0])*.5,$=(_[1]+F[1])*.5;if(ot<-122||ot>34||$<-75||$>92)continue;const K=j/U,rt=B/U,yt=B/U,vt=-j/U,t0=it(ot,$),Jt=Math.min(3,Math.max(1,Math.floor((U-1.2)/3.4)));for(let b0=0;b0<Jt;b0++){const A0=(b0+.5)/Jt,Rt=ht(_[0],F[0],A0),ft=ht(_[1],F[1],A0),jt=it(Rt,ft);Yc(e,o,Rt,ft,K,rt,yt,vt,jt+1.05,1.05,1.2,!0),r.floors>=2&&Yc(e,o,Rt,ft,K,rt,yt,vt,jt+3.95,1.05,1.2,!0)}U>5&&D===0&&Ao(e.base.timberDark,e.base.ceramicWhite,o,_[0]+K*.75,_[1]+rt*.75,K,rt,yt,vt,t0+1.55,.24,.18,.025)}if(C){const D=L[0],_=L[1],F=_[0]-D[0],j=_[1]-D[1],B=Math.hypot(F,j)||1,U=F/B,ot=j/B,$=j/B,K=-F/B;{const rt=ht(D[0],_[0],.84),yt=ht(D[1],_[1],.84),vt=it(rt,yt),t0=1.02,Jt=2.08;Et(p,rt+$*.02,yt+K*.02,U,ot,t0+.08,.04,vt-.05,vt+Jt+.04),Et(u,rt+$*.036,yt+K*.036,U,ot,t0,.04,vt,vt+Jt);for(const b0 of[-.46,0,.46])Et(h,rt+U*(b0*t0)+$*.056,yt+ot*(b0*t0)+K*.056,U,ot,.045,.018,vt+.02,vt+Jt-.02);Et(g,rt-U*.36+$*.068,yt-ot*.36+K*.068,U,ot,.03,.035,vt+.98,vt+1.12),Ao(e.base.ironBlack,e.base.ceramicWhite,o,rt-U*.72,yt-ot*.72,U,ot,$,K,vt+1.56,.22,.16,.02),Et(p,rt-U*.72+$*.08,yt-ot*.72+K*.08,U,ot,.14,.14,vt+1.78,vt+2.04)}{const rt=ht(D[0],_[0],.48),yt=ht(D[1],_[1],.48);pn(e,o,rt,yt,U,ot,$,K,it(rt,yt)+1.02,1.56,1.16,.16);const vt=ht(D[0],_[0],.16),t0=ht(D[1],_[1],.16);pn(e,o,vt,t0,U,ot,$,K,it(vt,t0)+1.04,.9,1.08,.24)}{const rt=ht(D[0],_[0],.52)-$*1.4,yt=ht(D[1],_[1],.52)-K*1.4,vt=2.45;Et(t,rt,yt,U,ot,3.6,3.2,I-.1,I+vt,b),Et(p,rt,yt,U,ot,3.66,3.26,I+vt-.035,I+vt),Et(t,rt,yt,U,ot,3.74,3.34,I+vt,I+vt+.07,b),pn(e,o,rt+$*1.6,yt+K*1.6,U,ot,$,K,I+.72,.78,1.02,.32)}if(L.length>=8){const rt=L[7],yt=L[0],vt=yt[0]-rt[0],t0=yt[1]-rt[1],Jt=Math.hypot(vt,t0)||1,b0=vt/Jt,A0=t0/Jt,Rt=t0/Jt,ft=-vt/Jt,jt=(rt[0]+yt[0])*.5,Zt=(rt[1]+yt[1])*.5;pn(e,o,jt,Zt,b0,A0,Rt,ft,it(jt,Zt)+1.05,1.15,1.12,.22)}}if(T)for(let D=0;D<L.length;D++){const _=L[D],F=L[(D+1)%L.length],j=F[0]-_[0],B=F[1]-_[1],U=Math.hypot(j,B);if(U<3)continue;const ot=j/U,$=B/U,K=B/U,rt=-j/U;if(K<.25&&rt>-.25)continue;const yt=(_[0]+F[0])*.5,vt=(_[1]+F[1])*.5,t0=it(yt,vt);pn(e,o,yt,vt,ot,$,K,rt,t0+3.85,1.05,1.18,.24)}if(q){const D=kn.southGableWall,[_,F]=D.wallStart,[j,B]=D.wallEnd,U=j-_,ot=B-F,$=Math.hypot(U,ot)||1,K=U/$,rt=ot/$,yt=ot/$,vt=-U/$,t0=o(e.base.ironBlack),Jt=o(e.base.painted),b0=o(e.base.steel),A0=D.window,Rt=ht(_,j,A0.t),ft=ht(F,B,A0.t),jt=it(Rt,ft),Zt=A0.width*.5,g0=jt+A0.sillHeight,p0=jt+A0.springHeight,G0=A0.archTopHeight-A0.springHeight,R0=10;for(let lt=0;lt<R0;lt++){const N=-Zt+A0.width*lt/R0,Y=-Zt+A0.width*(lt+1)/R0,at=(N+Y)*.5,dt=Y-N+.004,St=at/Zt,bt=p0+G0*Math.sqrt(Math.max(0,1-St*St));Et(c,Rt+K*at+yt*.015,ft+rt*at+vt*.015,K,rt,dt,.03,g0+.01,bt);const At=Zt+.07,Wt=at/At,Gt=p0+(G0+.08)*Math.sqrt(Math.max(0,1-Wt*Wt));Et(t,Rt+K*at+yt*.025,ft+rt*at+vt*.025,K,rt,dt+.012,.05,bt,Gt)}Et(t,Rt+yt*.045,ft+vt*.045,K,rt,A0.width+.14,.09,g0-.05,g0+.01);const r0=A0.grilleDepth,Nt=p0+.04;for(let lt=0;lt<A0.verticalBars;lt++){const N=ht(-Zt,Zt,lt/(A0.verticalBars-1)),Y=Rt+K*N+yt*r0,at=ft+rt*N+vt*r0;zt(t0,Y0(Y,g0+.01,at),Y0(Y,Nt,at),.01,.01,6)}for(let lt=0;lt<A0.horizontalBars;lt++){const N=ht(g0+.06,Nt-.06,lt/(A0.horizontalBars-1));zt(t0,Y0(Rt-K*(Zt+.015)+yt*r0,N,ft-rt*(Zt+.015)+vt*r0),Y0(Rt+K*(Zt+.015)+yt*r0,N,ft+rt*(Zt+.015)+vt*r0),.011,.011,6)}for(const lt of[-1,1])for(const N of[g0+.12,Nt-.1]){const Y=Rt+K*(lt*Zt),at=ft+rt*(lt*Zt);zt(t0,Y0(Y,N,at),Y0(Y+yt*r0,N,at+vt*r0),.009,.009,5)}{const lt=ht(_,j,.91),N=ht(F,B,.91),Y=it(lt,N),at=Y+.44,dt=Y+1.04;Et(Jt,lt+yt*.011,N+vt*.011,K,rt,.44,.022,at-.01,dt+.01),Et(t0,lt+yt*.014,N+vt*.014,K,rt,.38,.024,at+.025,dt-.025),Et(Jt,lt+yt*.018,N+vt*.018,K,rt,.35,.028,at+.038,dt-.038),Et(b0,lt-K*.12+yt*.033,N-rt*.12+vt*.033,K,rt,.03,.01,(at+dt)*.5-.028,(at+dt)*.5+.028)}{const lt=D.downpipe,N=ht(_,j,lt.t)+yt*lt.offsetFromWall,Y=ht(F,B,lt.t)+vt*lt.offsetFromWall,at=it(N,Y);zt(Jt,Y0(N,at+lt.bottomHeight,Y),Y0(N,at+lt.topHeight,Y),lt.radius,lt.radius,10),zt(Jt,Y0(N,at+lt.topHeight-.1,Y),Y0(N,at+lt.topHeight+.02,Y),lt.radius*1.15,lt.radius*1.55,10);for(const dt of[.14,.52,.88]){const St=at+ht(lt.bottomHeight,lt.topHeight,dt);zt(Jt,Y0(N,St-.015,Y),Y0(N,St+.015,Y),lt.radius*1.18,lt.radius*1.18,10)}}}}}{const r=[-62.95,53.61],i=[-49.77,45.71],d=i[0]-r[0],w=i[1]-r[1],x=Math.hypot(d,w),v=d/x,m=w/x,y=m,k=-v,M=ht(r[0],i[0],.74),z=ht(r[1],i[1],.74),b=it(M,z),S=2.6,E=.65,q=b+2.05,C=1;for(const A of[-1,1]){const I=M+v*(A*(C+.24))+y*(E*.5),G=z+m*(A*(C+.24))+k*(E*.5);Et(t,I,G,v,m,.48,E,b-.3,b+3.15,b)}const T=10;for(let A=0;A<T;A++){const I=ht(-C,C,A/T),G=ht(-C,C,(A+1)/T),L=(I+G)*.5,D=q+Math.sqrt(Math.max(0,C*C-L*L));Et(t,M+v*L+y*(E*.5),z+m*L+k*(E*.5),v,m,G-I+.02,E,D,b+3.15,b)}{const A=[M-v*(S*.58)-y*.05,z-m*(S*.58)-k*.05],I=[M+v*(S*.58)-y*.05,z+m*(S*.58)-k*.05],G=[I[0]+y*(E+.28),I[1]+k*(E+.28)],L=[A[0]+y*(E+.28),A[1]+k*(E+.28)];Ke(n,[w0(A[0],b+3.38,A[1]),w0(I[0],b+3.38,I[1]),w0(G[0],b+3.06,G[1]),w0(L[0],b+3.06,L[1])],.1)}Et(c,M+y*.06,z+k*.06,v,m,1.72,.05,b+.04,b+2.38),Et(h,M+y*.09,z+k*.09,v,m,.07,.06,b+.04,b+2.38),Et(h,M+y*.09,z+k*.09,v,m,1.8,.06,b+2.36,b+2.44);for(const A of[-1,1])Et(h,M+v*(A*.88)+y*.09,z+m*(A*.88)+k*.09,v,m,.07,.06,b+.04,b+2.38);Ao(e.base.timberDark,e.base.ceramicWhite,o,M+y*E,z+k*E,v,m,y,k,b+2.95,1.95,.32,.035)}{const r=js.frame.origin,i=js.frame.toward,d=Q0(r,[i[0]-r[0],i[1]-r[1]]),w=(S,E)=>et(d,S,-E),x=d.ax,v=d.az,m=.62,y=1.05,k=js.wall.thickness,M=js.wall.pierWidth,z=(S,E)=>{const[q,C]=w(S,E),T=it(q,C);Et(t,q,C,x,v,M,M,T-.28,T+y,T),Et(t,q,C,x,v,M+.06,M+.06,T+y,T+y+.05)},b=(S,E,q,C,T,A)=>{const I=w(S,E),G=w(q,C);if(Math.hypot(G[0]-I[0],G[1]-I[1])<.15)return;const L=it(I[0],I[1]),D=it(G[0],G[1]);ae(t,I,G,A,L-.28,L+T,D-.28,D+T,Math.min(L,D)),Ie(t,I,G,A+.05,L+T,D+T,.05)};for(const S of js.patios){const E=S.kind==="verge",q=E?js.wall.vergeHeight:m,C=E?js.wall.vergeThickness:k,T="gate"in S&&Array.isArray(S.gate)?S.gate:null;if(T){const[A,I]=T;A-S.s0>.35&&b(S.s0,S.oFront,A-M*.4,S.oFront,q,C),S.s1-I>.35&&b(I+M*.4,S.oFront,S.s1,S.oFront,q,C),z(A,S.oFront),z(I,S.oFront);const G=w(A+M*.45,S.oFront),L=w(I-M*.45,S.oFront),D=Math.min(it(G[0],G[1]),it(L[0],L[1]));if(Math.hypot(L[0]-G[0],L[1]-G[1])>.3){ae(h,G,L,.045,D+.22,D+.29),ae(h,G,L,.045,D+.78,D+.85);const F=7;for(let j=0;j<F;j++){const B=(j+.5)/F,U=ht(G[0],L[0],B),ot=ht(G[1],L[1],B);Et(u,U,ot,x,v,.065,.032,D+.06,D+.96)}}}else b(S.s0,S.oFront,S.s1,S.oFront,q,C);if(E||(z(S.s0,S.oFront),z(S.s1,S.oFront)),S.northWall&&b(S.s0,S.oFront,S.s0,S.oBack,m+.25,k),S.southWall&&b(S.s1,S.oFront,S.s1,S.oBack,m+.25,k),S.bench&&T){const A=T[0]>(S.s0+S.s1)*.5?S.s0+1.35:S.s1-1.35,[I,G]=w(A,S.oFront-.55),L=it(I,G);Et(t,I,G,x,v,1.15,.42,L-.22,L+.46,L),Et(l,I,G,x,v,1.18,.44,L+.46,L+.5)}}}}function q3(e,o){S3(e,o),k3(e,o),P3(e,o),A3(e,o),I3(e,o),T3(e,o),E3(e,o),C3(e,o)}const Qr=()=>T0({key:"e1-clay",surface:br+`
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
}`});function Fn(e,o,t,n,s){(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2])>=0?e.quad(o,t,n,s):e.quad(o,s,n,t)}function ti(e,o,t,n,s,a,c,h,u){(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2])>=0?e.quadUV(o,t,n,s,a,c,h,u):e.quadUV(o,s,n,t,a,u,h,c)}function tn(e,o,t,n,s,a,c,h,u,l){const p=Dn(o,t,s);p[0]*l[0]+p[1]*l[1]+p[2]*l[2]>=0?e.quadUV(o,t,n,s,a,c,h,u):e.quadUV(o,s,n,t,a,u,h,c)}function Pe(e,o,t,n){const[s,a,c,h]=o,l=(a[2]-s[2])*(h[0]-s[0])-(a[0]-s[0])*(h[2]-s[2])>=0?[s,a,c,h]:[s,h,c,a],p=Math.min(l[0][1],l[1][1],l[2][1],l[3][1]),g=n!==void 0?Math.min(n,p-.02):void 0;Ke(e,l,Math.max(.02,t),g)}function ei(e,o,t,n,s,a,c){const h=(t[2]-o[2])*(n[0]-o[0])-(t[0]-o[0])*(n[2]-o[2]);if(Math.abs(h)<1e-8)return;const[u,l,p,g,f,r]=h>0?[o,t,n,s,a,c]:[o,n,t,s,c,a],i=Dn(u,l,p),d=e.vertex(u,i,g[0],g[1]),w=e.vertex(l,i,f[0],f[1]),x=e.vertex(p,i,r[0],r[1]);e.tri(d,w,x)}function E1(e,o,t,n){if(e.length<3)return[];const s=[],a=c=>n?c[o]>=t-1e-9:c[o]<=t+1e-9;for(let c=0;c<e.length;c++){const h=e[c],u=e[(c+e.length-1)%e.length],l=a(h),p=a(u);if(l!==p){const g=h[o]-u[o],f=Math.abs(g)>1e-12?(t-u[o])/g:0,r=o===0?1:0,i=[0,0];i[o]=t,i[r]=u[r]+f*(h[r]-u[r]),s.push(i)}l&&s.push(h)}return s}function Qe(e,o,t,n,s=[],a=(c,h)=>[c,h]){const c=d=>d.length>1&&d[0][0]===d[d.length-1][0]&&d[0][1]===d[d.length-1][1]?d.slice(0,-1):[...d],h=c(o);if(h.length<3)return;const u=s.map(c).filter(d=>d.length>=3),l=[...h,...u.flat()],p=v1.triangulateShape(h.map(([d,w])=>new De(d,w)),u.map(d=>d.map(([w,x])=>new De(w,x)))),[g,f]=fc(h),r=Math.floor(g/t)*t,i=Math.floor(f/t)*t;for(const[d,w,x]of p){const v=[l[d],l[w],l[x]],m=Math.min(v[0][0],v[1][0],v[2][0]),y=Math.max(v[0][0],v[1][0],v[2][0]),k=Math.min(v[0][1],v[1][1],v[2][1]),M=Math.max(v[0][1],v[1][1],v[2][1]),z=Math.floor((m-r)/t),b=Math.floor((y-r)/t),S=Math.floor((k-i)/t),E=Math.floor((M-i)/t);for(let q=z;q<=b;q++){const C=r+q*t,T=C+t;let A=E1(v,0,C,!0);if(A=E1(A,0,T,!1),!(A.length<3))for(let I=S;I<=E;I++){const G=i+I*t,L=G+t;let D=E1(A,1,G,!0);if(D=E1(D,1,L,!1),D.length<3)continue;const _=[D[0][0],n(D[0][0],D[0][1]),D[0][1]],F=a(D[0][0],D[0][1]);for(let j=1;j+1<D.length;j++){const B=D[j],U=D[j+1],ot=[B[0],n(B[0],B[1]),B[1]],$=[U[0],n(U[0],U[1]),U[1]];ei(e,_,ot,$,F,a(B[0],B[1]),a(U[0],U[1]))}}}}}function _e(e,o,t,n,s,a,c,h,u,l){const p=Math.max(1,Math.ceil(Math.abs(n-t)/c)),g=Math.max(1,Math.ceil(Math.abs(a-s)/h));for(let f=0;f<p;f++){const r=ht(t,n,f/p),i=ht(t,n,(f+1)/p);for(let d=0;d<g;d++){const w=ht(s,a,d/g),x=ht(s,a,(d+1)/g),[v,m]=et(o,r,w),[y,k]=et(o,r,x),[M,z]=et(o,i,x),[b,S]=et(o,i,w),E=[v,u(v,m),m],q=[y,u(y,k),k],C=[M,u(M,z),z],T=[b,u(b,S),S],A=l?l(r,w,v,m):[r,w],I=l?l(r,x,y,k):[r,x],G=l?l(i,x,M,z):[i,x],L=l?l(i,w,b,S):[i,w];ti(e,E,q,C,T,A,I,G,L)}}}function m1(e,o,t=!1){const n=[],s=t?e.length:e.length-1;let a=0;for(let c=0;c<s;c++){const h=e[c],u=e[(c+1)%e.length],l=Math.hypot(u[0]-h[0],u[1]-h[1]);if(l<1e-5)continue;const p=Math.max(1,Math.ceil(l/o));for(let g=0;g<p;g++){const f=g/p;n.push({p:[ht(h[0],u[0],f),ht(h[1],u[1],f)],s:a+l*f})}a+=l}return!t&&e.length>0&&n.push({p:e[e.length-1],s:a}),n}function ma(e,o){const t=e.length,n=[];for(let s=0;s<t;s++){const a=e[o?(s-1+t)%t:Math.max(0,s-1)],c=e[s],h=e[o?(s+1)%t:Math.min(t-1,s+1)];let u=c[0]-a[0],l=c[1]-a[1];const p=Math.hypot(u,l);p>1e-6&&(u/=p,l/=p);let g=h[0]-c[0],f=h[1]-c[1];const r=Math.hypot(g,f);r>1e-6&&(g/=r,f/=r);let i=p>1e-6&&r>1e-6?u+g:r>1e-6?g:u,d=p>1e-6&&r>1e-6?l+f:r>1e-6?f:l;const w=Math.hypot(i,d)||1;i/=w,d/=w;const x=-d,v=i;let m=1;if(p>1e-6&&r>1e-6){const y=-l,k=u,M=x*y+v*k;m=M>.35?Oe(1/M,1,1.4):1.4}n.push({nx:x,nz:v,scale:m})}return n}function Xc(e,o,t,n,s,a,c,h=0,u){const l=m1(o,s,!1);if(l.length<2)return;const p=ma(l.map(r=>r.p),!1),g=[];for(let r=0;r<=a;r++)g.push(ht(-t,n,r/a));const f=l.map((r,i)=>{const d=p[i];return g.map(w=>{const x=r.p[0]+d.nx*w*d.scale,v=r.p[1]+d.nz*w*d.scale;return[x,c(x,v),v]})});for(let r=0;r+1<f.length;r++){const i=l[r].s,d=l[r+1].s;for(let w=0;w<a;w++){const x=g[w],v=g[w+1];ti(e,f[r][w],f[r][w+1],f[r+1][w+1],f[r+1][w],[i,x],[i,v],[d,v],[d,x])}if(h>0){const w=u??e,x=f[r][0],v=f[r+1][0],m=p[r],y=[-m.nx,0,-m.nz];tn(w,[x[0],x[1]-h,x[2]],[v[0],v[1]-h,v[2]],v,x,[i,0],[d,0],[d,h],[i,h],y);const k=f[r][a],M=f[r+1][a],z=[m.nx,0,m.nz];tn(w,[k[0],k[1]-h,k[2]],[M[0],M[1]-h,M[2]],M,k,[i,0],[d,0],[d,h],[i,h],z)}}}function oi(e,o){const t=o.length;if(t<3)return;const n=o.map(({left:s,right:a,base:c,top:h})=>{const u=Math.max(h,c+.04);return[[s[0],c,s[1]],[s[0],u,s[1]],[a[0],u,a[1]],[a[0],c,a[1]]]});for(let s=0;s<t;s++){const a=n[s],c=n[(s+1)%t];for(let h=0;h<4;h++){const u=(h+1)%4;e.quad(a[h],a[u],c[u],c[h])}}}function No(e,o,t,n,s,a,c,h=.85){const u=m1(o,h,c);if(u.length<(c?3:2))return;const l=u.map(r=>r.p),p=ma(l,c),g=t*.5,f=l.map((r,i)=>{const d=p[i],w=d.nx*g*d.scale,x=d.nz*g*d.scale,v=[r[0]-w,r[1]-x],m=[r[0]+w,r[1]+x],y=a(v[0],v[1]),k=a(m[0],m[1]),M=Math.min(y,k)-s,z=Math.max(Math.max(y,k)+n,M+.04);return{left:v,right:m,base:M,top:z}});c?oi(e,f):Wn(e,f)}function Zc(e,o,t,n,s,a){for(let c=0;c<a;c++){const h=c/a*Math.PI*2,u=(c+1)/a*Math.PI*2,l=Math.cos(h),p=Math.sin(h),g=Math.cos(u),f=Math.sin(u);for(let r=0;r+1<s.length;r++){const[i,d]=s[r],[w,x]=s[r+1];if(Math.hypot(w-i,x-d)<1e-5)continue;const v=[o+i*l,t+d,n+i*p],m=[o+w*l,t+x,n+w*p],y=[o+w*g,t+x,n+w*f],k=[o+i*g,t+d,n+i*f];if(i<1e-5&&w>1e-5){const M=Dn(v,y,m),z=e.vertex(v,M,0,d),b=e.vertex(y,M,u*w,x),S=e.vertex(m,M,h*w,x);e.tri(z,b,S)}else if(w<1e-5&&i>1e-5){const M=Dn(v,m,k),z=e.vertex(v,M,h*i,d),b=e.vertex(m,M,0,x),S=e.vertex(k,M,u*i,d);e.tri(z,b,S)}else e.quadUV(v,m,y,k,[h*i,d],[h*w,x],[u*w,x],[u*i,d])}}}function Kc(e,o,t,n,s,a){const c=[0,1,0],h=e.vertex([o,t,n],c,o,n),u=e.vertexCount;for(let l=0;l<a;l++){const p=l/a*Math.PI*2,g=o+Math.cos(p)*s,f=n+Math.sin(p)*s;e.vertex([g,t,f],c,g,f)}for(let l=0;l<a;l++){const p=(l+1)%a;e.tri(h,u+p,u+l)}}function to(e){const o=xi.surfaces.find(t=>t.id===e);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+e);return o.outline}function Da(e,o){const t=Io(e)<0,n=ma(e,!0),s=t?-1:1;return e.map((a,c)=>[a[0]+n[c].nx*o*s*n[c].scale,a[1]+n[c].nz*o*s*n[c].scale])}function ts(e,o,t,n,s){const a=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(a.length<3)return;const c=Io(a)<0,h=m1(a,t,!0),u=h.length;for(let l=0;l<u;l++){const p=h[l].p,g=h[(l+1)%u].p,f=g[0]-p[0],r=g[1]-p[1],i=Math.hypot(f,r);if(i<1e-5)continue;const d=c?1:-1,w=[-r/i*d,0,f/i*d],x=n(p[0],p[1]),v=n(g[0],g[1]),m=h[l].s,y=l+1<u?h[l+1].s:m+i;tn(e,[p[0],x-s,p[1]],[g[0],v-s,g[1]],[g[0],v,g[1]],[p[0],x,p[1]],[m,0],[y,0],[y,s],[m,s],w)}}function D3(e,o,t){if(Fe(e,o,t))return 0;let n=1/0;const s=t.length;for(let a=0;a<s;a++){const c=t[a],h=t[(a+1)%s];n=Math.min(n,hc(e,o,c[0],c[1],h[0],h[1]))}return n}function _3(e){const[o,t]=ps(e,0),n=Ls.cx,s=Ls.cz;for(let a=0;a+1<Rs.length;a++){const[c,h]=Rs[a],[u,l]=Rs[a+1],p=u-c,g=l-h,f=n*g-s*p;if(Math.abs(f)<1e-9)continue;const r=((c-o)*g-(h-t)*p)/f,i=((c-o)*s-(h-t)*n)/f;if(i>=-1e-4&&i<=1+1e-4)return r}return 8}function G3(e,o,t){const n=Qr(),s=u1.every(([a,c])=>Number.isFinite(a)&&Number.isFinite(c))?u1:fs.centreRowPalms.items.map(a=>a.at);{const a=o(n),c=o(e.base.junctionStone),h=o(e.base.ironBlack),u=o(e.concrete),l=o(e.base.lawn),p=m=>m<=134.58?-.95:m<=135.8?ht(-.95,-2.18,is(134.58,135.8,m)):m<=140.1?-2.18:ht(-2.18,-2.02,is(140.1,140.5,m)),g=m=>m<=134?.95:m<=135.8?ht(.95,2.02,is(134,135.8,m)):m<=140.1?2.02:ht(2.02,1.9,is(140.1,140.5,m)),f=m=>ht(0,.006,is(123,124.2,m)),r=(m,y,k=0)=>{const[M,z]=be(m,y);return[M,it(M,z)+k,z]},i=[],d=(m,y,k)=>{const M=Math.max(1,Math.ceil((y-m)/k));for(let z=0;z<M;z++)i.push(ht(m,y,z/M))};d(123,134,.5),d(134,134.58,.3),d(134.58,135.8,.3),d(135.8,140.1,.45),d(140.1,140.5,.25),i.push(140.5);for(let m=0;m+1<i.length;m++){const y=i[m],k=i[m+1],M=p(y),z=g(y),b=p(k),S=g(k),E=f(y),q=f(k),C=[M,M*.5,0,z*.5,z],T=[b,b*.5,0,S*.5,S];for(let D=0;D<4;D++)Fn(a,r(y,C[D],E),r(y,C[D+1],E),r(k,T[D+1],q),r(k,T[D],q));const A=r(y,M,E),I=r(k,b,q),G=r(y,z,E),L=r(k,S,q);a.quad([I[0],I[1]-.45,I[2]],[A[0],A[1]-.45,A[2]],A,I),a.quad([G[0],G[1]-.45,G[2]],[L[0],L[1]-.45,L[2]],L,G)}{const y=f(140.5),k=r(140.5,p(140.5),y),M=r(140.5,g(140.5),y);a.quad([M[0],M[1]-.45,M[2]],[k[0],k[1]-.45,k[2]],k,M)}const w=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-7.2,o1:-.75,segs:8}];for(const m of w)for(let y=0;y<m.segs;y++){const k=ht(m.o0,m.o1,y/m.segs),M=ht(m.o0,m.o1,(y+1)/m.segs);Pe(c,[r(m.s0,k,.011),r(m.s0,M,.011),r(m.s1,M,.011),r(m.s1,k,.011)],.04)}const x=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const m of x){const y=m.ls*.5,k=m.lo*.5;Pe(h,[r(m.s-y,m.o-k,.012),r(m.s-y,m.o+k,.012),r(m.s+y,m.o+k,.012),r(m.s+y,m.o-k,.012)],.03);const M=y-.035,z=k-.035,b=m.kind==="concrete"?u:h,S=m.kind==="concrete"?.015:.014;Pe(b,[r(m.s-M,m.o-z,S),r(m.s-M,m.o+z,S),r(m.s+M,m.o+z,S),r(m.s+M,m.o-z,S)],.025)}const v=(m,y,k,M,z,b)=>{for(let S=0;S<z;S++){const E=ht(m,y,S/z),q=ht(m,y,(S+1)/z);for(let C=0;C<b;C++){const T=ht(k,M,C/b),A=ht(k,M,(C+1)/b);Fn(l,r(E,T,.004),r(E,A,.004),r(q,A,.004),r(q,T,.004))}}};v(123,125.95,-4.85,-.95,4,4),v(125.95,134.58,-11.45,-.95,10,10)}{const a=o(n),c=o(e.base.painted),h=o(e.base.junctionStone),u=o(e.base.lawn),l=o(e.plaster);Xc(a,Rs,.95,.95,1,2,(v,m)=>it(v,m)+.003,.45,l);for(const v of Xi.flights){const m=v.foot,y=v.toward,k=Q0(m,[y[0]-m[0],y[1]-m[1]]),M=v.id==="picasso-path-cervantes-steps",z=M?-.65:0,b=M?[-.55,.45,1.45]:v.risers,[S,E]=et(k,z,0),[q,C]=et(k,v.end,0),T=it(S,E),A=it(q,C),I=Math.max(.05,A-T),G=Math.min(T,A)-.25,L=-.95,D=v.across[1],_=($,K,rt)=>{const[yt,vt]=et(k,$,K);return[yt,rt,vt]};if(b[0]>z+.02){const $=T+.006;Pe(a,[_(z,L,$),_(z,D,$),_(b[0],D,$),_(b[0],L,$)],.032,$-.032),Pe(c,[_(z,L,$-.032),_(z,D,$-.032),_(b[0],D,$-.032),_(b[0],L,$-.032)],.1,G)}b.forEach(($,K)=>{const rt=K+1<b.length?b[K+1]:v.end,[yt,vt]=et(k,rt,(L+D)*.5),t0=T+I*(K+1)/b.length+.008,Jt=K+1===b.length?A+.008:Math.max(t0,it(yt,vt)+.008),b0=Jt-.032;Pe(c,[_($,L,b0),_($,D,b0),_(rt,D,b0),_(rt,L,b0)],.1,G);const A0=Math.min($+.085,rt);Pe(h,[_($,L,Jt),_($,D,Jt),_(A0,D,Jt),_(A0,L,Jt)],.032,b0),rt>A0+.005&&Pe(a,[_(A0,L,Jt),_(A0,D,Jt),_(rt,D,Jt),_(rt,L,Jt)],.032,b0)});const F=D,j=.95,B=8,U=Math.max(.1,v.end-z),ot=$=>{const K=Oe(($-z)/U,0,1),[rt,yt]=et(k,$,(F+j)*.5),vt=ht(T,A,K);return K<=.001||K>=.999?vt+.006:Math.max(vt,it(rt,yt))+.008};for(let $=0;$<B;$++){const K=ht(z,v.end,$/B),rt=ht(z,v.end,($+1)/B),yt=ot(K),vt=ot(rt);Pe(a,[_(K,F,yt),_(K,j,yt),_(rt,j,vt),_(rt,F,vt)],.038),Pe(c,[_(K,F,yt-.038),_(K,j,yt-.038),_(rt,j,vt-.038),_(rt,F,vt-.038)],.1,G);for(const[t0,Jt]of[[-1.03,-.95],[.95,1.03]])Pe(l,[_(K,t0,yt+.03),_(K,Jt,yt+.03),_(rt,Jt,vt+.03),_(rt,t0,vt+.03)],.12,G)}}const{offset:p,thickness:g,coping:f,below:r}=s1.wall,i=s1.lawnBelowPath;for(const[v,m]of s1.spans){const y=Math.max(2,Math.ceil((m-v)/1)),k=Array.from({length:y+1},(M,z)=>{const b=ht(v,m,z/y),S=_3(b),E=ps(b,S),q=ps(b,p),C=ps(b,p+g),T=ps(b,Math.max(p+g+.3,S-.95)),A=it(E[0],E[1])-i,I=it(q[0],q[1]),G=Math.min(I,A)-r,L=Math.max(A,I+.08)+f;return{outer:q,inner:C,edge:T,lawnY:A,footY:G,wallTopY:L}});Wn(l,k.map(M=>({left:M.outer,right:M.inner,base:M.footY,top:M.wallTopY})));for(let M=0;M+1<k.length;M++){const z=k[M],b=k[M+1],S=[(z.inner[0]+z.edge[0])*.5,(z.inner[1]+z.edge[1])*.5],E=[(b.inner[0]+b.edge[0])*.5,(b.inner[1]+b.edge[1])*.5];Fn(u,[z.inner[0],z.lawnY,z.inner[1]],[S[0],z.lawnY,S[1]],[E[0],b.lawnY,E[1]],[b.inner[0],b.lawnY,b.inner[1]]),Fn(u,[S[0],z.lawnY,S[1]],[z.edge[0],z.lawnY,z.edge[1]],[b.edge[0],b.lawnY,b.edge[1]],[E[0],b.lawnY,E[1]])}for(const M of[k[0],k[k.length-1]]){const z=m1([M.inner,M.edge],1,!1).map(S=>S.p),b=ma(z,!1);Wn(l,z.map((S,E)=>{const q=b[E].nx*.09,C=b[E].nz*.09,T=Math.min(it(S[0],S[1]),M.lawnY)-r;return{left:[S[0]-q,S[1]-C],right:[S[0]+q,S[1]+C],base:T,top:Math.max(M.lawnY+f,T+.08)}}))}}const d=to("picasso-west-lawn-strip");Qe(u,d,1.5,(v,m)=>it(v,m)+.04),No(l,d,.12,.06,.45,it,!0,1);const w=to("picasso-west-brick-path"),x=o(e.base.terracotta);Qe(x,w,1.5,(v,m)=>it(v,m)+.012),ts(x,w,1.5,(v,m)=>it(v,m)+.012,.45)}{const a=o(e.asphalt),c=o(e.asphaltStripe),h=o(e.disabledBlue),u=o(e.concrete),l=o(e.plaster),p=o(e.base.soil),g=o(e.base.lawn),f=o(e.base.terracotta);Qe(a,An,2,(q,C)=>it(q,C)),ts(a,An,2,(q,C)=>it(q,C),.45),Qe(a,In,2,(q,C)=>it(q,C)-.002),ts(a,In,2,(q,C)=>it(q,C)-.002,.45);const r=(q,C)=>it(q,C)+.016,i=.11;for(const[q,C]of[[2,74],[79,97.5]]){_e(c,Ls,q,C,2.95-i*.5,2.95+i*.5,1.2,.2,r);const T=Math.round((C-q)/2.5);for(let A=0;A<=T;A++){const I=A===T?C:q+A*2.5;_e(c,Ls,I-i*.5,I+i*.5,2.95-4.8,2.95,.2,1.2,r)}}const[d,w]=ho.centreRow.points,x=Math.hypot(w[0]-d[0],w[1]-d[1]),v=Q0(d,[w[0]-d[0],w[1]-d[1]]),m=s.map(([q,C])=>x0(v,q,C)[0]),y=(q,C)=>m.some(T=>Math.abs(q-T)<C),k=Math.ceil(x/1);for(let q=0;q<k;q++){const C=ht(0,x,q/k),T=ht(0,x,(q+1)/k);y((C+T)*.5,.65)||_e(c,v,C,T,-.06,.06,1,.2,r)}const M=Math.floor(x/2.5);for(let q=0;q<=M;q++){const C=Math.min(x,q*2.5);y(C,.85)||(_e(c,v,C-i*.5,C+i*.5,-4.8,0,.2,1.2,r),_e(c,v,C-i*.5,C+i*.5,0,4.8,.2,1.2,r))}const[z,b]=ho.southRow.points,S=Q0(z,[b[0]-z[0],b[1]-z[1]]),E=[0,3.2,6.4,8.9,11.4,14];_e(c,S,0,14,2.2-i*.5,2.2+i*.5,1,.2,r);for(const q of E)_e(c,S,q-i*.5,q+i*.5,-2.5,2.2,.2,1.2,r);for(const[q,C]of[[0,3.2],[3.2,6.4]]){const T=(q+C)*.5,A=-.25,I=.68;_e(h,S,T-I,T+I,A-I,A+I,I,I,r);const G=(D,_)=>it(D,_)+.02,L=.09;_e(c,S,T-I-L,T+I+L,A-I-L,A-I,I,.1,G),_e(c,S,T-I-L,T+I+L,A+I,A+I+L,I,.1,G),_e(c,S,T-I-L,T-I,A-I,A+I,.1,I,G),_e(c,S,T+I,T+I+L,A-I,A+I,.1,I,G),_e(c,S,T-.14,T-.06,A-.34,A+.12,.1,.25,G),_e(c,S,T-.14,T+.26,A+.04,A+.12,.25,.1,G),_e(c,S,T+.18,T+.26,A+.04,A+.32,.1,.2,G),_e(c,S,T-.3,T+.04,A+.22,A+.3,.2,.1,G),_e(c,S,T-.3,T-.22,A-.02,A+.3,.1,.2,G)}{const I=B=>-.32*Math.sin(Oe((B-1.5)/7,0,1)*Math.PI),G=B=>{const[U,ot]=et(S,B,1.95),$=it(U,ot)+.008,K=2.38+I(B),rt=Math.max(K+.92,3.28),[yt,vt]=et(S,B,K),[t0,Jt]=et(S,B,rt),b0=Math.max(it(yt,vt)+.28,it(t0,Jt)+.16);return{yFoot:$,yTop:b0}},L=G(2.452),D=G(3.948),_=Math.min(L.yFoot,D.yFoot)-.14,F=(B,U,ot,$)=>{const[K,rt]=et(S,B,U);return[K,ht($.yFoot,$.yTop,ot),rt]},j=4;for(let B=0;B<j;B++){const U=B/j,ot=(B+1)/j,$=ht(1.95,3.25,U),K=ht(1.95,3.25,ot);Pe(u,[F(2.452,$,U,L),F(2.452,K,ot,L),F(3.948,K,ot,D),F(3.948,$,U,D)],.14,_)}}{const[q,C]=je.binYard.front,T=Q0(q,[C[0]-q[0],C[1]-q[1]]);_e(c,T,5.2,7.3,-2.35,-2.25,1,.1,r),_e(c,T,7.25,7.35,-2.75,-1.9,.1,.5,r)}{const C=Pr,A=C-.24,[I,G]=X1,L=Array.from({length:36},(j,B)=>{const U=B/36*Math.PI*2,ot=Math.cos(U),$=Math.sin(U),K=[I+ot*C,G+$*C],rt=[I+ot*A,G+$*A],yt=it(K[0],K[1]),vt=it(rt[0],rt[1]);return{left:K,right:rt,base:Math.min(yt,vt)-.12,top:Math.max(yt,vt)+.18}});oi(l,L);const D=3,_=(j,B)=>{const U=B/36*Math.PI*2,ot=I+Math.cos(U)*j,$=G+Math.sin(U)*j;return[ot,it(ot,$)+.14,$]},F=[I,it(I,G)+.14,G];for(let j=0;j<36;j++){const B=(j+1)%36,U=(A+.02)/D,ot=_(U,j),$=_(U,B);ei(p,F,$,ot,[I,G],[$[0],$[2]],[ot[0],ot[2]]);for(let K=1;K<D;K++){const rt=(A+.02)*K/D,yt=(A+.02)*(K+1)/D;Fn(p,_(rt,j),_(yt,j),_(yt,B),_(rt,B))}}}for(const[q,C]of s){const T={ox:q,oz:C,ax:v.ax,az:v.az,cx:v.cx,cz:v.cz},A=.44,I=[et(T,-A,-A),et(T,A,-A),et(T,A,A),et(T,-A,A)];No(l,I,.12,.16,.1,it,!0,.5);const G=.4,L=it(q,C)+.13,D=(_,F)=>{const[j,B]=et(T,_,F);return[j,L,B]};Pe(p,[D(-G,-G),D(-G,G),D(G,G),D(G,-G)],.14)}{const q=to("picasso-gatehouse-island"),C=to("picasso-gatehouse-lawn");Qe(f,q,1.5,(A,I)=>it(A,I)+.15),No(l,q,.18,.165,.12,it,!0,.8),Qe(g,C,1.2,(A,I)=>it(A,I)+.195),No(l,C,.14,.215,.08,it,!0,.8);const T=to("picasso-entry-planter");Qe(p,T,1,(A,I)=>it(A,I)+.22),No(l,T,.18,.25,.12,it,!0,.7)}}{const a=o(e.azulejo),c=o(e.base.terracotta),h=o(e.plaster),u=o(e.base.soil),l=o(e.gravel),p=o(e.base.coping),g=o(e.base.poolTile),[f,r]=ho.southRow.points,i=Q0(f,[r[0]-f[0],r[1]-f[1]]),d=[-i.cx,0,-i.cz],w=-1.2,x=2.45,v=3.95,m=13.4,y=I=>{const G=Oe((I-1.5)/7,0,1);return-.32*Math.sin(G*Math.PI)},k=I=>{const G=2.38+y(I),L=G+.44,D=Math.max(L+.48,3.28),[_,F]=et(i,I,G),[j,B]=et(i,I,L),[U,ot]=et(i,I,D),$=it(_,F),K=Math.max($+.28,it(U,ot)+.16),rt=($+K)*.5;return{c1:G,c2:L,c3:D,x1:_,z1:F,x2:j,z2:B,x3:U,z3:ot,y0:$,y1:rt,y2:K}},M=[[w,x,8],[v,m,20]];for(const[I,G,L]of M){for(let D=0;D<L;D++){const _=ht(I,G,D/L),F=ht(I,G,(D+1)/L),j=k(_),B=k(F);tn(a,[j.x1,j.y0-.02,j.z1],[B.x1,B.y0-.02,B.z1],[B.x1,B.y1-.025,B.z1],[j.x1,j.y1-.025,j.z1],[_,0],[F,0],[F,.154],[_,.154],d);const[U,ot]=et(i,_,j.c1-.02),[$,K]=et(i,F,B.c1-.02);Pe(c,[[U,j.y1,ot],[j.x2,j.y1,j.z2],[B.x2,B.y1,B.z2],[$,B.y1,K]],.032),tn(a,[j.x2,j.y1,j.z2],[B.x2,B.y1,B.z2],[B.x2,B.y2-.025,B.z2],[j.x2,j.y2-.025,j.z2],[_,0],[F,0],[F,.154],[_,.154],d);const[rt,yt]=et(i,_,j.c2-.02),[vt,t0]=et(i,F,B.c2-.02);Pe(c,[[rt,j.y2,yt],[j.x3,j.y2,j.z3],[B.x3,B.y2,B.z3],[vt,B.y2,t0]],.035)}for(const[D,_]of[[I,I+.06],[G-.06,G]]){const F=k(D),j=k(_),B=Math.min(F.y0,j.y0)-.14,U=(ot,$,K)=>{const[rt,yt]=et(i,ot,$);return[rt,K,yt]};Pe(h,[U(D,F.c1+.004,F.y1-.025),U(D,F.c2+.004,F.y1-.025),U(_,j.c2+.004,j.y1-.025),U(_,j.c1+.004,j.y1-.025)],.12,B),Pe(h,[U(D,F.c2+.004,F.y2-.025),U(D,F.c3,F.y2-.025),U(_,j.c3,j.y2-.025),U(_,j.c2+.004,j.y2-.025)],.14,B)}}const z=mo.parterre.corners,b=to("picasso-formal-garden-courtyard"),[S]=x0(i,es[0][0],es[0][1]),[E]=x0(i,es[1][0],es[1][1]),q=[et(i,S,3.25),et(i,E,3.25),b[1],b[0],b[10],b[9],es[3],es[4]],C=(I,G)=>{const[L,D]=x0(i,I,G),_=it(I,G);if(L>=w-.5&&L<=m+.5&&D<5.65){const F=k(Oe(L,w,m)),j=Math.max(.02,F.y2-it(F.x3,F.z3));return _+ht(j,.02,is(3.25,5.65,D))}return _+.02};Qe(c,q,1.8,C),ts(c,q,1.8,C,.45),Qe(c,b,1.8,(I,G)=>it(I,G)+.02,[z]),ts(c,b,1.8,(I,G)=>it(I,G)+.02,.45);const T=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];No(h,T,.2,.24,.12,it,!0,.7),Qe(u,Da(T,.08),1,(I,G)=>it(I,G)+.18);const A=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];No(h,A,.2,.24,.12,it,!0,.7),Qe(u,Da(A,.08),1,(I,G)=>it(I,G)+.18),No(h,z,mo.parterre.kerb.width,mo.parterre.kerb.height,.14,it,!0,.9),Qe(l,Da(z,mo.parterre.kerb.width*.45),1.5,(I,G)=>it(I,G)+.04);{const{centre:I,outerRadius:G,rimHeight:L,tierHeight:D}=mo.parterre.fountain,[_,F]=I,j=it(_,F)+.04,B=G-.2,U=[[G+.04,-.1],[G,L-.06],[G+.05,L-.05],[G+.05,L],[B-.02,L],[B-.02,L-.06],[B,L-.06],[B,.08]];Zc(p,_,j,F,U,32),Kc(g,_,j+L-.08,F,B-.01,32),Zc(p,_,j,F,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,D],[0,D]],24),Kc(g,_,j+.92,F,.56,24)}}{const a=o(e.asphalt),c=o(e.concrete),h=o(e.laneConcrete),u=o(e.base.junctionStone),l=o(e.base.ironBlack),p=o(e.base.terracotta),g=[O1[0],...$1];Xc(a,g,3.2,3.2,1.5,4,it,.45),_e(a,us,0,24,-12,-3,2,2.25,(v,m)=>it(v,m)-.005,(v,m,y,k)=>[y,k]);const f=to("picasso-hotel-apron");Qe(a,f,2,(v,m)=>it(v,m)-.004),ts(a,f,2,(v,m)=>it(v,m)-.004,.45);const r=to("picasso-beach-road-forecourt");Qe(a,r,2,(v,m)=>it(v,m)-.004),ts(a,r,2,(v,m)=>it(v,m)-.004,.45);const i=to("picasso-service-pavement");Qe(c,i,1.2,(v,m)=>it(v,m)+.12),ts(c,i,1.2,(v,m)=>it(v,m)+.12,.48);const d=[i[0],i[14],i[13],i[12]];No(u,d,.14,.125,.45,it,!1,.8);{const v=(m,y,k)=>{const[M,z]=$e(m,y);return[M,it(M,z)+k,z]};Pe(c,[v(24.2,-1.5,.12),v(24.2,3.6,.12),v(27,3.8,.02),v(27,-1.2,.02)],.48),No(u,[$e(24.2,3.6),$e(27,3.8)],.14,.08,.45,it,!1,.8)}{const v=je.binStoreDetails.street.ramp,m=.13,y=m+v.width,k=4,M=(z,b,S)=>{const[E,q]=$e(z,b);return[E,it(E,q)+S,q]};for(let z=0;z<k;z++){const b=ht(v.to,v.from,z/k),S=ht(v.to,v.from,(z+1)/k),E=ht(.01,v.rise,z/k),q=ht(.01,v.rise,(z+1)/k);Pe(c,[M(b,y,E),M(b,m,E),M(S,m,q),M(S,y,q)],.14)}Pe(c,[M(0,y,v.rise),M(0,m,v.rise),M(1.55,m,v.rise),M(1.55,y,v.rise)],.14)}const w=to("picasso-beach-lane-concrete");Qe(c,w,1.6,(v,m)=>it(v,m)-.008),ts(c,w,1.6,(v,m)=>it(v,m)-.008,.45),_e(h,xn,0,wn,-1.7,1.7,1,.85,(v,m)=>it(v,m)+.004,(v,m)=>[v,-m]);{const v=wn-.8,m=Math.ceil(v/1),y=(k,M,z)=>{const[b,S]=xs(k,M);return[b,it(b,S)+z,S]};for(let k=0;k<m;k++){const M=ht(0,v,k/m),z=ht(0,v,(k+1)/m);Pe(c,[y(M,-1.65,.12),y(M,-2.95,.12),y(z,-2.95,.12),y(z,-1.65,.12)],.48)}No(u,[xs(0,-1.65),xs(v,-1.65)],.14,.125,.45,it,!1,1)}const x=(v,m,y,k,M)=>{const z=y*.5,b=k*.5,S=m-z,E=m+z,q=v-b,C=v+b,T=(G,L,D)=>{const[_,F]=xs(G,L);return[_,it(_,F)+D,F]},A=.04;Pe(l,[T(q,E,.012),T(q,S,.012),T(q+A,S,.012),T(q+A,E,.012)],.04),Pe(l,[T(C-A,E,.012),T(C-A,S,.012),T(C,S,.012),T(C,E,.012)],.04),Pe(l,[T(q,S+A,.012),T(q,S,.012),T(C,S,.012),T(C,S+A,.012)],.04),Pe(l,[T(q,E,.012),T(q,E-A,.012),T(C,E-A,.012),T(C,E,.012)],.04);const I=.018;for(let G=0;G<M;G++){const L=ht(S+A+.04,E-A-.04,(G+.5)/M);Pe(l,[T(q+A,L+I,.016),T(q+A,L-I,.016),T(C-A,L-I,.016),T(C-A,L+I,.016)],.035)}};x(16,0,3.3,.38,16);{const[v,m]=_s.mouth.grate.centre,[y,k]=x0(xn,v,m);x(y,-k,_s.mouth.grate.length,_s.mouth.grate.width,20)}_e(p,xn,34.5,wn,-5.5,6.5,.65,1.5,(v,m)=>it(v,m)-.002,(v,m,y,k)=>[y,k]),_e(p,xn,wn,40,-5.5,6.5,1,1.5,(v,m)=>it(v,m)+.004,(v,m,y,k)=>[y,k]),ts(p,[xs(34.5,5.5),xs(34.5,-6.5),xs(40,-6.5),xs(40,5.5)],1.5,(v,m)=>it(v,m)-.002,.45)}{const a=o(t),c=[O1[0],...$1],h=[be(123,0),be(140.5,0)],u=to("picasso-service-pavement"),l=[An,In,es,to("picasso-formal-garden-courtyard"),u,to("picasso-hotel-apron"),to("picasso-beach-road-forecourt"),to("picasso-beach-lane-concrete"),to("picasso-west-lawn-strip"),to("picasso-west-brick-path")],p=(y,k)=>{let M=Math.min(Math.max(0,Go(y,k,c)-3.2),Math.max(0,Go(y,k,Rs)-1),Math.max(0,Go(y,k,d1)-3),Math.max(0,Go(y,k,h)-2.2));if(M>0){for(const E of l)if(M=Math.min(M,D3(y,k,E)),M===0)break}const z=is(-112,-118,y)*is(-32,-38,k),b=ht(.1,.12,z),S=M<=4?.35:ht(.35,b,is(4,8,M));return it(y,k)-S},g=be(123,-6),f=be(123,3),r=Math.max(-75,be(123,0)[0]+18),i=[g,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,eo.z0],[eo.x1,eo.z0],[eo.x1,eo.z1],[-84,eo.z1],[-84,34],f];Qe(a,i,2,p,[u]);const d=(y,k,M)=>{const z=m1(y,k,!1),b=(S,E,q,C,T,A,I,G,L)=>{const D=Math.max(T,I),_=Math.max(A,G),F=Math.min(T,I)-.04,j=Math.min(A,G)-.04,U=T+A>=I+G?L:[-L[0],0,-L[2]];tn(a,[S[0],F,S[1]],[E[0],j,E[1]],[E[0],_,E[1]],[S[0],D,S[1]],[q,F],[C,j],[C,_],[q,D],U)};for(let S=0;S+1<z.length;S++){const E=z[S].p,q=z[S+1].p,C=z[S].s,T=z[S+1].s,A=q[0]-E[0],I=q[1]-E[1],G=Math.hypot(A,I);if(G<1e-5)continue;const L=[-I/G,0,A/G],D=p(E[0],E[1]),_=p(q[0],q[1]),F=M(E[0],E[1]),j=M(q[0],q[1]),B=D-F,U=_-j;if(B*U<-1e-6){const ot=-B/(U-B),$=[ht(E[0],q[0],ot),ht(E[1],q[1],ot)],K=ht(C,T,ot),rt=ht(D,_,ot);b(E,$,C,K,D,rt,F,rt,L),b($,q,K,T,rt,_,rt,j,L)}else b(E,q,C,T,D,_,F,j,L)}};d([[-145,-35],[-118,-35],g],1,()=>0),d([f,[-84,34],[-84,eo.z1],[r,eo.z1]],1,()=>0);const w=-.27-.014,x=[-6,-5,-4,-3,-2,-1,0,1,2,3],v=x.map(y=>be(123,y)),m=y=>y<=-5?ht(0,w,Oe(y+6,0,1)):y>=2?ht(w,0,Oe(y-2,0,1)):w;for(let y=0;y+1<x.length;y++){const k=x[y],M=x[y+1],z=v[y],b=v[y+1],S=b[0]-z[0],E=b[1]-z[1],q=Math.hypot(S,E);if(q<1e-5)continue;const C=[-E/q,0,S/q],T=p(z[0],z[1]),A=p(b[0],b[1]),I=m(k),G=m(M),L=T-I,D=A-G,_=(F,j,B,U,ot,$,K,rt)=>{const yt=Math.max(ot,K),vt=Math.max($,rt),t0=Math.min(ot,K)-.04,Jt=Math.min($,rt)-.04,b0=ot+$>=K+rt?C:[-C[0],0,-C[2]];tn(a,[F[0],t0,F[1]],[j[0],Jt,j[1]],[j[0],vt,j[1]],[F[0],yt,F[1]],[B,t0],[U,Jt],[U,vt],[B,yt],b0)};if(L*D<-1e-6){const F=-L/(D-L),j=[ht(z[0],b[0],F),ht(z[1],b[1],F)],B=ht(k,M,F),U=ht(T,A,F);_(z,j,k,B,T,U,I,U),_(j,b,B,M,U,A,U,G)}else _(z,b,k,M,T,A,I,G)}}}const He=`
vec3 x3Bounce(vec3 albedo, vec3 wn, float strength) {
  float up = clamp(wn.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 skyCol = mix(vec3(0.085, 0.115, 0.165), vec3(0.145, 0.115, 0.085), uSkyWarm);
  vec3 gndCol = mix(vec3(0.105, 0.092, 0.075), vec3(0.155, 0.110, 0.068), uSkyWarm);
  float sunScale = clamp(uSunDir.y * 1.35 + 0.35, 0.45, 1.15);
  return albedo * mix(gndCol, skyCol, up) * (strength * sunScale);
}
`;function R3(e){const o=T0({key:"x3-asphalt",surface:He+`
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
}`}),t=T0({key:"x3-stripe",surface:He+`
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
}`}),n=T0({key:"x3-blue-paint",surface:He+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.12, 0.30, 0.54), vec3(0.20, 0.44, 0.72), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.55);
  s.rough = 0.80;
  s.height = 0.0012 * grit;
  return s;
}`}),s=T0({key:"x3-concrete",surface:He+`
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
}`}),a=T0({key:"x3-lane-concrete",surface:He+`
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
}`}),c=T0({key:"x3-azulejo",surface:He+`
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
}`}),h=T0({key:"x3-gravel",surface:He+`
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
}`}),u=T0({key:"x3-bin-dado",surface:He+`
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
}`}),l=T0({key:"x3-plaster",surface:He+`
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
}`}),p=T0({key:"x3-sandstone",surface:He+`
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
}`}),g=T0({key:"x3-red-stripe",surface:He+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float band = step(0.5, fract(uv.x * 1.4 + uv.y * 1.4));
  s.albedo = mix(vec3(0.76, 0.09, 0.06), vec3(0.90, 0.89, 0.86), band);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.34;
  s.clear = 0.28;
  return s;
}`}),f=T0({key:"x3-blue-bollard",surface:He+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float y = fract(uv.y * 2.2);
  float whiteBand = step(0.45, y) * step(y, 0.76);
  s.albedo = mix(vec3(0.05, 0.32, 0.68), vec3(0.88, 0.89, 0.90), whiteBand);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.36;
  s.clear = 0.28;
  return s;
}`}),r=T0({key:"x3-car-paint",surface:He+`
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
}`}),i=T0({key:"x3-car-glass",surface:He+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.05, 0.08, 0.11);
  s.emissive = x3Bounce(vec3(0.24, 0.32, 0.42), wn, 0.45);
  s.rough = 0.07;
  s.metal = 0.15;
  s.clear = 0.92;
  s.ccRough = 0.04;
  return s;
}`}),d=T0({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),w=T0({key:"x3-yellow-bin",surface:He+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.50;
  return s;
}`}),x=T0({key:"x3-green-igloo",surface:He+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.60);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),v=T0({key:"x3-grey-bin",surface:He+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.28, 0.30, 0.32) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.60);
  s.rough = 0.60;
  return s;
}`}),m=T0({key:"x3-maroon-metal",surface:He+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.30, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.60);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),y=T0({key:"x3-foliage",params:{side:Wo},translucency:!0,surface:He+`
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
}`});return{base:e,asphalt:o,asphaltStripe:t,disabledBlue:n,concrete:s,laneConcrete:a,azulejo:c,gravel:h,binDado:u,plaster:l,sandstone:p,redStripe:g,blueBollard:f,carPaint:r,carGlass:i,tyre:d,yellowBin:w,greenIgloo:x,greyBin:v,maroonMetal:m,leaf:y}}const nt=(e,o,t)=>new Q(e,o,t);function W3(e,o,t){let n=t[0],s=1/0;for(let a=0;a+1<t.length;a++){const[c,h]=t[a],[u,l]=t[a+1],p=u-c,g=l-h,f=p*p+g*g,r=f>1e-9?Math.max(0,Math.min(1,((e-c)*p+(o-h)*g)/f)):0,i=c+p*r,d=h+g*r,w=(e-i)*(e-i)+(o-d)*(o-d);w<s&&(s=w,n=[i,d])}return n}function Jc(e,o){const[t,n]=W3(e,o,Rs);return it(t,n)-.03}function ce(e,o,t,n,s,a,c,h,u,l,p){const g=-s,f=n,r=(i,d,w)=>[o+n*i+g*w,d,t+s*i+f*w];e.quad(r(a,l,u),r(c,l,u),r(c,p,u),r(a,p,u)),e.quad(r(c,l,h),r(a,l,h),r(a,p,h),r(c,p,h)),e.quad(r(c,l,u),r(c,l,h),r(c,p,h),r(c,p,u)),e.quad(r(a,l,h),r(a,l,u),r(a,p,u),r(a,p,h)),e.quad(r(a,p,u),r(c,p,u),r(c,p,h),r(a,p,h)),e.quad(r(a,l,h),r(c,l,h),r(c,l,u),r(a,l,u))}function co(e,o,t){const[n,s,a,c]=o,[h,u,l,p]=t;e.quad(c,a,l,p),e.quad(s,n,h,u),e.quad(a,s,u,l),e.quad(n,c,p,h),e.quad(p,l,u,h),e.quad(n,s,a,c)}function b1(e,o,t,n,s,a,c,h){const u=new Q(-Math.sin(t),0,Math.cos(t)).multiplyScalar(s*.5),l=o.clone().add(new Q(Math.cos(t)*n,a-c,Math.sin(t)*n)),p=o.clone().lerp(l,.48);p.y+=c*.28,e.seed=h,e.quad(ge(o),ge(p.clone().add(u)),ge(l),ge(p.sub(u)))}function so(e,o,t,n,s,a,c,h){const u=t.clone().normalize(),l=Math.abs(u.y)>.92?nt(1,0,0):nt(0,1,0),p=u.clone().cross(l).normalize(),g=p.clone().cross(u).normalize(),f=Math.cos(a),r=Math.sin(a),i=p.clone().multiplyScalar(f).addScaledVector(g,r).multiplyScalar(s*.5),d=g.clone().multiplyScalar(f).addScaledVector(p,-r),w=o.clone().addScaledVector(u,n),x=o.clone().addScaledVector(u,n*.48).addScaledVector(d,c);e.seed=h,e.quad(ge(o),ge(x.clone().add(i)),ge(w),ge(x.clone().sub(i)))}function oa(e,o,t,n,s,a,c,h,u,l,p){const g=n.clone().addScaledVector(s,a);zt(e,n,g,.011,.004,4);for(let f=0;f<u;f++){const r=.25+.75*f/Math.max(1,u-1),i=n.clone().lerp(g,r),d=f*2.39996+t()*.55,w=c*P(t,.78,1.22),x=h*P(t,.8,1.2),v=w*P(t,.22,.65),m=w*P(t,.16,.44);b1(o,i,d,w,x,v,m,P(t,l,p))}}function ls(e,o,t,n,s,a,c,h=18,u){const l=u??it(s,a),p=n()*Math.PI*2,g=P(n,.18,.52),f=11;let r=nt(s,l-.18,a);for(let w=1;w<=f;w++){const x=w/f,v=Math.sin(x*Math.PI*.78)*g,m=nt(s+Math.cos(p)*v,l-.18+(c+.18)*x,a+Math.sin(p)*v),y=ht(.29,.145,(w-1)/f)*(w===1?1.12:1),k=ht(.29,.145,x)*(1+.05*(w%2*2-1));zt(e,r,m,y,k,7),r=m}const i=r.clone().add(nt(0,.34,0));zt(e,r.clone().add(nt(0,-.18,0)),i,.21,.16,7);for(let w=0;w<6;w++){const x=w/6*Math.PI*2+n()*.3,v=r.clone().add(nt(Math.cos(x)*.14,-.08,Math.sin(x)*.14)),m=r.clone().add(nt(Math.cos(x)*.44,-.68-n()*.28,Math.sin(x)*.44));zt(e,v,m,.036,.012,4)}const d=r.clone().add(nt(0,.18,0));for(let w=0;w<h;w++){const x=w<5?0:w<12?1:2,v=w*2.39996+n()*.28,m=Math.cos(v),y=Math.sin(v),k=-y,M=m,z=(x===0?1.85:x===1?2.55:2.35)*P(n,.88,1.14),b=x===0?1.35:x===1?.72:.12,S=x===0?-.15:x===1?-.85:-1.55,E=5;let q=d.clone();for(let C=1;C<=E;C++){const T=C/E,A=Math.sin(T*Math.PI*.85)*b+T*T*S,I=d.clone().add(nt(m*z*T,A,y*z*T));zt(o,q,I,ht(.028,.008,(C-1)/E),ht(.028,.005,T),4);const G=C===1?1:2;for(let L=0;L<G;L++){const D=(L+.5)/G,_=(C-1+D)/E;if(_<.16)continue;const F=q.clone().lerp(I,D),j=Math.sin(Math.min(1,(_-.12)/.88)*Math.PI),B=(.36+.44*j)*P(n,.88,1.12),U=.055+.03*j,ot=P(n,.55,.88);for(const $ of[-1,1]){const K=nt(k*$*.76+m*.48,.24-.55*_,M*$*.76+y*.48).normalize(),rt=F.clone().addScaledVector(K,B*.52);rt.y+=.05;const yt=F.clone().addScaledVector(K,B);yt.y-=B*.36;const vt=nt(m*U*.5,.02,y*U*.5);t.seed=ot,t.quad(ge(F),ge(rt.clone().add(vt)),ge(yt),ge(rt.clone().sub(vt)))}}q=I}}}function C1(e,o,t,n,s,a,c,h=0){const u=it(s,a)+h,l=1.05*c,p=nt(s,u-.16-h,a),g=nt(s+P(n,-.06,.06),u+l,a+P(n,-.06,.06));zt(e,p,g,.19*c,.15*c,7);const f=13;for(let r=0;r<f;r++){const i=r*2.39996+n()*.25,d=r<4?.88:r<9?.52:.16,w=(.72+n()*.28)*c,x=Math.cos(i),v=Math.sin(i),m=g.clone().add(nt(x*w*Math.cos(d),Math.sin(d)*w,v*w*Math.cos(d)));zt(o,g,m,.022*c,.014*c,4);const y=(.62+n()*.16)*c;for(let k=-3;k<=3;k++){const M=i+k*.26,z=y*(1-Math.abs(k)*.07),b=(.24-Math.abs(k)*.04)*c,S=(.28+Math.abs(k)*.05)*c;b1(t,m,M,z,.095*c,b,S,P(n,.42,.78))}}}function L3(e,o,t,n,s,a,c=.16){const h=it(n,s),u=h+c,l=nt(n,u+.68,s);zt(e,nt(n,h-.15,s),l,.19,.135,8);const p=nt(n,u+a,s);zt(o,l.clone().add(nt(0,-.06,0)),p,.115,.062,6);for(let g=0;g<18;g++){const f=g*2.39996+P(t,-.18,.18),r=g/18,i=nt(n+Math.cos(f)*.05,u+.56+r*.55,s+Math.sin(f)*.05),d=.28+P(t,.14,.62),w=n+Math.cos(f)*d,x=s+Math.sin(f)*d,v=nt(w,i.y+P(t,.16,.34),x),m=u+a*P(t,.62,.98),y=nt(w+Math.cos(f)*.05,m,x+Math.sin(f)*.05);if(zt(o,i,v,.088,.072,6),zt(o,v,y,.074,.042,6),g%2===0){const k=v.clone().lerp(y,.38),M=k.x+Math.cos(f+.35)*.22,z=k.z+Math.sin(f+.35)*.22,b=nt(M,k.y+.16,z),S=nt(M,m-P(t,.12,.36),z);zt(o,k,b,.058,.048,6),zt(o,b,S,.05,.03,6)}}}function q1(e,o,t,n,s,a,c=0){const h=it(n,s),u=nt(n,h+c+.42*a,s);zt(e,nt(n,h-.14,s),u,.085*a,.065*a,6);for(let l=0;l<20;l++){const p=l/20,g=l*2.39996+t()*.2,f=(.58+.26*(1-Math.abs(p-.5)))*a,r=(.58*p-.06)*a,i=.07*a,d=u.clone().add(nt(0,(p-.5)*.14*a,0));b1(o,d,g,f,.075*a,r,i,P(t,.32,.65))}}function _a(e,o,t,n,s,a,c=0){const h=it(n,s)+c,u=nt(n,h-.14,s),l=13;for(let p=0;p<l;p++){const g=p/l*Math.PI*2+P(t,-.18,.18),f=P(t,.25,.78)*a,r=P(t,.85,1.48)*a,i=nt(n+Math.cos(g)*f,h+r,s+Math.sin(g)*f);zt(e,u,i,.022*a,.012*a,4),b1(o,i,g,.56*a*P(t,.85,1.15),.22*a*P(t,.85,1.15),.22*a,.34*a,P(t,.42,.72))}}function Bn(e,o,t,n,s,a,c,h,u=0,l=.14,p=.38,g=it){const f=h?s.length:s.length-1,r=a*.76,i=c*.9;for(let d=0;d<f;d++){const w=s[d],x=s[(d+1)%s.length],v=x[0]-w[0],m=x[1]-w[1],y=Math.hypot(v,m);if(y<.05)continue;const k=v/y,z=-(m/y),b=k,S=Math.max(1,Math.ceil(y/1.2));for(let C=0;C<S;C++){const T=C/S,A=(C+1)/S,I=w[0]+v*T,G=w[1]+m*T,L=w[0]+v*A,D=w[1]+m*A,_=g(I,G),F=g(L,D),j=r*.5,B=[[I-z*j,_-.12,G-b*j],[L-z*j,F-.12,D-b*j],[L+z*j,F-.12,D+b*j],[I+z*j,_-.12,G+b*j]],U=[[I-z*j*.94,_+u+i,G-b*j*.94],[L-z*j*.94,F+u+i,D-b*j*.94],[L+z*j*.94,F+u+i,D+b*j*.94],[I+z*j*.94,_+u+i,G+b*j*.94]];co(e,B,U)}const q=Math.max(1,Math.round(y/.42));for(let C=0;C<q;C++){const T=(C+.5)/q,A=w[0]+v*T+(n()-.5)*.06,I=w[1]+m*T+(n()-.5)*.06,G=g(A,I),L=G+u,D=nt(A,G-.12,I),_=nt(A,L+c*P(n,.78,.88),I);zt(o,D,_,.018,.008,4),oa(o,t,n,_.clone(),nt((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,l,p);for(const F of[-1,1]){const j=L+c*P(n,.36,.72),B=nt(A,j,I),U=nt(z*F,P(n,.08,.45),b*F).normalize();oa(o,t,n,B,U,a*.44,.21,.11,4,l,p)}}}}function Qc(e,o,t,n,s,a,c,h,u=36,l=0,p=.14,g=.4){const r=c*.84*.5,i=h*.94,d=Math.min(.11,i*.18),w=Math.min(.085,r*.24),x=[],v=[],m=[];for(let T=0;T<u;T++){const A=T/u*Math.PI*2,I=Math.cos(A),G=Math.sin(A);x.push(I),v.push(G),m.push(it(n+I*a,s+G*a))}const y=(T,A,I)=>[n+x[T]*A,I,s+v[T]*A],k=a+r,M=a+r*.98,z=a+r-w,b=Math.max(.2,a-r),S=Math.max(.2,a-r*.98),E=Math.max(.2,a-r+w);for(let T=0;T<u;T++){const A=(T+1)%u,I=m[T]-.12,G=m[A]-.12,L=m[T]+l+i,D=m[A]+l+i,_=L-d,F=D-d;e.quad(y(A,k,G),y(T,k,I),y(T,M,_),y(A,M,F)),e.quad(y(A,M,F),y(T,M,_),y(T,z,L),y(A,z,D)),e.quad(y(T,b,I),y(A,b,G),y(A,S,F),y(T,S,_)),e.quad(y(T,S,_),y(A,S,F),y(A,E,D),y(T,E,L)),e.quad(y(T,E,L),y(A,E,D),y(A,z,D),y(T,z,L)),e.quad(y(A,b,G),y(T,b,I),y(T,k,I),y(A,k,G))}const q=2*Math.PI*a,C=Math.max(u*2,Math.round(q/.21));for(let T=0;T<C;T++){const A=(T+P(t,-.25,.25))/C*Math.PI*2,I=Math.cos(A),G=Math.sin(A),L=-G,D=I,_=it(n+I*a,s+G*a)+l;for(let F=0;F<3;F++){const j=(F+.5+P(t,-.18,.18))/3,B=_+h*(.14+.78*j),U=a+r*(F===2?.88:.96),ot=nt(n+I*U,B,s+G*U);for(let $=0;$<2;$++){const K=P(t,-.85,.85),rt=nt(I*P(t,.45,.95)+L*K,P(t,-.25,.65),G*P(t,.45,.95)+D*K);so(o,ot,rt,P(t,.16,.24),P(t,.11,.16),P(t,-1.1,1.1),P(t,.015,.035),P(t,p,g))}}for(let F=0;F<2;F++){const j=_+h*(.34+.42*F+P(t,-.06,.06)),B=Math.max(.2,a-r*.94),U=nt(n+I*B,j,s+G*B),ot=P(t,-.75,.75),$=nt(-I*P(t,.45,.9)+L*ot,P(t,-.15,.55),-G*P(t,.45,.9)+D*ot);so(o,U,$,P(t,.16,.23),P(t,.11,.16),P(t,-1,1),.025,P(t,p,g))}for(const F of[-r*.62,0,r*.62]){const j=a+F+P(t,-.05,.05),B=nt(n+I*j,_+h*P(t,.88,.96),s+G*j),U=nt(I*P(t,-.65,.65)+L*P(t,-.75,.75),P(t,.28,.78),G*P(t,-.65,.65)+D*P(t,-.75,.75));so(o,B,U,P(t,.17,.25),P(t,.12,.17),P(t,-1.2,1.2),.025,P(t,p,g))}}}function ys(e,o,t,n,s,a,c,h,u,l=.24,p=5,g){const f=g??it(n,s),r=a*P(t,.34,.42),i=nt(n,f-.18,s),d=nt(n+P(t,-.14,.14),f+r*.55,s+P(t,-.14,.14)),w=nt(n+P(t,-.22,.22),f+r,s+P(t,-.22,.22));zt(e,i,d,l*1.15,l*.92,8),zt(e,d,w,l*.92,l*.74,8);for(let x=0;x<p;x++){const v=x/p*Math.PI*2+P(t,-.35,.35),m=c*P(t,.35,.56),y=(a-r)*P(t,.44,.65),k=w.clone().add(nt(Math.cos(v)*m,y,Math.sin(v)*m));zt(e,w,k,l*.52,l*.32,7);for(let M=0;M<3;M++){const z=v+(M-1)*.65+P(t,-.22,.22),b=c*P(t,.32,.55),S=(a-r)*P(t,.18,.46),E=k.clone().add(nt(Math.cos(z)*b,S,Math.sin(z)*b));zt(e,k,E,l*.28,l*.11,5);for(let q=0;q<4;q++){const C=z+(q-1.5)*.85+t()*.3,T=nt(Math.cos(C),P(t,-.15,.58),Math.sin(C)).normalize(),A=k.clone().lerp(E,.55+.45*(q/3));oa(e,o,t,A,T,P(t,.65,1.15),P(t,.42,.68),P(t,.24,.38),7,h,u)}}}}function j3(e,o,t,n,s,a,c,h=.34){const u=it(n,s),l=a*P(t,.33,.39),p=nt(n,u-.22,s),g=nt(n+P(t,-.12,.12),u+l*.54,s+P(t,-.12,.12)),f=nt(n+P(t,-.18,.18),u+l,s+P(t,-.18,.18));zt(e,p,g,h*1.18,h*.94,8),zt(e,g,f,h*.94,h*.78,8);const r=(w,x,v)=>{for(let m=0;m<v;m++){const y=m*2.39996+t()*.65,k=P(t,-.45,.72),M=x*P(t,.08,.68),z=Math.cos(k),b=nt(Math.cos(y)*z,Math.sin(k),Math.sin(y)*z),S=w.clone().addScaledVector(b,M),E=b.clone().add(nt(P(t,-.35,.35),P(t,-.25,.42),P(t,-.35,.35))),q=P(t,.45,.75),C=q*P(t,.68,.86);so(o,S,E,q,C,P(t,-1.25,1.25),q*P(t,.08,.18),P(t,1.55,1.98))}},i=7;for(let w=0;w<i;w++){const x=w/i*Math.PI*2+P(t,-.24,.24),v=w%3===0,m=c*P(t,v?.3:.42,v?.5:.64),y=(a-l)*P(t,v?.48:.28,v?.68:.52),k=f.clone().add(nt(Math.cos(x)*m,y,Math.sin(x)*m));zt(e,f,k,h*.54,h*.32,7);for(let M=0;M<4;M++){const z=x+(M-1.5)*.54+P(t,-.18,.18),b=c*P(t,.32,.56),S=(a-l)*P(t,v?.16:.04,v?.44:.34),E=k.clone().add(nt(Math.cos(z)*b,S,Math.sin(z)*b));E.y=Math.max(u+4.35,E.y),zt(e,k,E,h*.28,h*.11,5);const q=k.clone().lerp(E,.58);r(q,.95,10);for(let C=0;C<3;C++){const T=z+(C-1)*.72+P(t,-.22,.22),A=P(t,.85,1.45),I=P(t,-.18,.78),G=k.clone().lerp(E,.7+.3*(C/2)),L=G.clone().add(nt(Math.cos(T)*A,I,Math.sin(T)*A));L.y=Math.max(u+4.15,L.y),zt(e,G,L,.036,.012,4),r(L,1.05,14)}}}const d=u+a*.76;for(let w=0;w<18;w++){const x=w*2.39996+t()*.4,v=c*P(t,.14,.72),m=d+(1-v/(c*.85)*.55)*a*.19+P(t,-.4,.45);r(nt(n+Math.cos(x)*v,m,s+Math.sin(x)*v),1.15,10)}}function ln(e,o,t,n){for(let s=0;s+1<o.length;s++)zt(e,o[s],o[s+1],t[s],t[s+1],n)}function Nn(e,o,t,n,s,a,c){const h=n.clone().normalize(),u=t.clone(),l=t.clone().addScaledVector(h,.11),p=t.clone().addScaledVector(h,.24),g=t.clone().addScaledVector(h,.34),f=t.clone().addScaledVector(h,.4);zt(e,u,l,s,a*.94,10),zt(e,l,p,a*.94,a*1.06,10),zt(e,p,g,a*1.06,a*.82,10),zt(e,g,f,a*.82,a*.36,10);for(let r=0;r<4;r++){const i=r/4*Math.PI*2+P(o,-.3,.3),d=p.clone().add(nt(Math.cos(i)*a*.35,-.02,Math.sin(i)*a*.35)),w=d.clone().add(nt(Math.cos(i)*a*.58,P(o,.02,.08),Math.sin(i)*a*.58)),x=w.clone().add(nt(Math.cos(i)*a*.22,.04,Math.sin(i)*a*.22));zt(e,d,w,a*.46,a*.42,8),zt(e,w,x,a*.42,a*.18,8)}for(let r=0;r<c;r++){const i=r/c*Math.PI*2+P(o,-.35,.35),d=a*P(o,.28,.65),w=g.clone().add(nt(Math.cos(i)*d,P(o,-.04,.03),Math.sin(i)*d)),x=P(o,.2,.36),v=P(o,.06,.15),m=w.clone().add(nt(Math.cos(i)*v*.72,x*.52,Math.sin(i)*v*.72)),y=m.clone().add(nt(Math.cos(i)*v*.28,x*.48,Math.sin(i)*v*.28)),k=P(o,.026,.036);zt(e,w,m,k,k*.66,8),zt(e,m,y,k*.66,k*.34,6)}}function F3(e,o,t,n){const s=it(t,n),a=(i,d,w)=>nt(t+i,s+d,n+w),c=[a(0,-.18,0),a(.015,.18,-.01),a(.045,.68,-.028),a(.055,1.24,-.018),a(.018,1.76,.016),a(-.022,2.16,.028)];ln(e,c,[.295,.232,.204,.196,.208,.236],12);for(let i=0;i<5;i++){const d=i/5*Math.PI*2+P(o,-.22,.22),w=a(Math.cos(d)*.24,-.16,Math.sin(d)*.24),x=a(Math.cos(d)*.17,.12,Math.sin(d)*.17),v=a(Math.cos(d)*.09,.44,Math.sin(d)*.09);zt(e,w,x,.105,.082,8),zt(e,x,v,.082,.036,8)}const u=c[c.length-1];zt(e,u.clone().add(nt(0,-.14,0)),u.clone().add(nt(0,.16,0)),.228,.21,12),zt(e,a(-.1,1.88,.06),a(-.24,1.98,.11),.078,.054,8),zt(e,a(-.24,1.98,.11),a(-.28,2.02,.12),.054,.026,8);const l=[u.clone().add(nt(.04,-.02,-.02)),a(.22,2.66,-.14),a(.39,3.18,-.26),a(.46,3.66,-.33),a(.45,4.02,-.34)];ln(e,l,[.155,.138,.122,.114,.122],10),Nn(e,o,l[4],nt(.06,1,-.05),.122,.175,5);const p=[u.clone().add(nt(-.04,-.02,.02)),a(-.24,2.62,.14),a(-.38,3.16,.25),a(-.44,3.64,.3),a(-.41,3.96,.29)];ln(e,p,[.15,.132,.118,.11,.118],10),Nn(e,o,p[4],nt(-.08,1,.06),.118,.17,5);const g=[p[1].clone(),a(-.56,2.78,.34),a(-.79,3.06,.47),a(-.84,3.44,.49)];ln(e,g,[.115,.098,.09,.096],10),Nn(e,o,g[3],nt(-.18,.98,.12),.096,.145,4);const f=[l[2].clone(),a(.62,3.36,-.18),a(.77,3.64,-.1)];ln(e,f,[.108,.092,.098],10),Nn(e,o,f[2],nt(.28,.95,.14),.098,.148,4);const r=[u.clone().add(nt(-.02,.02,-.04)),a(-.08,2.74,-.34),a(-.14,3.28,-.56),a(-.12,3.7,-.62)];ln(e,r,[.128,.11,.098,.104],10),Nn(e,o,r[3],nt(-.04,.98,-.18),.104,.15,4)}function B3(e,o,t,n,s,a){const c=it(n,s),h=14;let u=nt(n,c-.18,s);for(let g=1;g<=h;g++){const f=g/h,r=nt(n,c-.18+(a+.18)*f,s);zt(e,u,r,ht(.3,.032,(g-1)/h),ht(.3,.032,f),8),u=r}const l=14;for(let g=0;g<l;g++){const f=g/(l-1),r=c+ht(2.5,a-.18,f),i=ht(3.4,.42,Math.pow(f,.88)),d=g<6?8:g<11?7:6,w=g*.72;for(let x=0;x<5;x++){const v=w+x/5*Math.PI*2+P(t,-.2,.2),m=nt(n+Math.cos(v)*.16,r-.05,s+Math.sin(v)*.16),y=nt(Math.cos(v)*.82,.56,Math.sin(v)*.82);so(o,m,y,ht(.62,.3,f),ht(.28,.16,f),P(t,-.5,.5),.04,P(t,.04,.18))}for(let x=0;x<d;x++){const v=w+x/d*Math.PI*2+P(t,-.09,.09),m=Math.cos(v),y=Math.sin(v),k=-y,M=m,z=nt(n,r,s),b=nt(n+m*i*.58,r-i*.08,s+y*i*.58),S=nt(n+m*i,r+i*.17,s+y*i);zt(e,z,b,ht(.058,.022,f),ht(.036,.014,f),5),zt(e,b,S,ht(.036,.014,f),.008,4);const E=Math.max(4,Math.round(i*3.1));for(let q=1;q<=E;q++){const C=q/E,T=C<.58?z.clone().lerp(b,C/.58):b.clone().lerp(S,(C-.58)/.42),A=ht(1,.68,C*.65)*ht(1,.54,f);for(const I of[-1,1]){const G=nt(m*.58+k*I*.72,P(t,.42,.84),y*.58+M*I*.72);so(o,T,G,P(t,.34,.52)*A,P(t,.16,.24)*A,P(t,-.65,.65),.035,P(t,.04,.22));const L=nt(m*.34+k*I*.48,P(t,.78,1.15),y*.34+M*I*.48);so(o,T.clone().add(nt(0,.04,0)),L,P(t,.28,.44)*A,P(t,.14,.21)*A,P(t,-.8,.8),.03,P(t,.05,.24))}}for(let q=0;q<3;q++){const C=nt(m*.78+k*(q-1)*.42,P(t,.62,1.05),y*.78+M*(q-1)*.42);so(o,S,C,ht(.42,.22,f),ht(.18,.11,f),P(t,-.5,.5),.03,P(t,.05,.23))}}}const p=nt(n,c+a-.18,s);for(let g=0;g<8;g++){const f=g*2.39996+t()*.25,r=p.clone().add(nt(Math.cos(f)*.06,g*.055,Math.sin(f)*.06)),i=nt(Math.cos(f)*.34,1,Math.sin(f)*.34);so(o,r,i,P(t,.32,.46),P(t,.13,.18),P(t,-.5,.5),.025,P(t,.04,.2))}}function N3(e,o,t,n,s,a,c,h,u){const l=it(n,s),p=P(t,-.09,.09),g=P(t,-.09,.09),f=t()*Math.PI*2,r=8,i=[0,.14,.34,.54,.72,.85,.93],d=[.88,.96,.92,.8,.62,.38,.18],w=[];for(let z=0;z<i.length;z++){const b=i[z],S=z===0?l-.2:l+a*b,E=n+p*b,q=s+g*b,C=c*d[z],T=[];for(let A=0;A<r;A++){const I=A/r*Math.PI*2+f*.25,G=1+.09*Math.sin(I*2+f+b*3.1)+.06*Math.cos(I*3-f*1.4+b*4.5),L=C*G;T.push([E+Math.cos(I)*L,S,q+Math.sin(I)*L])}w.push(T)}for(let z=0;z+1<w.length;z++){const b=w[z],S=w[z+1];for(let E=0;E<r;E++){const q=(E+1)%r;e.quad(b[q],b[E],S[E],S[q])}}const x=[n+p*.97,l+a*.97,s+g*.97],v=w[w.length-1],m=[0,1,0],y=e.vertex(x,m,0,0);for(let z=0;z<r;z++){const b=(z+1)%r,S=e.vertex(v[b],m,0,0),E=e.vertex(v[z],m,0,0);e.tri(y,S,E)}const k=10;for(let z=0;z<k;z++){const b=.06+z/(k-1)*.88,S=l+a*b,E=n+p*b,q=s+g*b,C=b<.34?ht(.92,.96,b/.34):ht(.96,.22,Math.pow((b-.34)/.66,1.25)),T=c*C,A=8;for(let I=0;I<A;I++){const G=f+z*.48+I/A*Math.PI*2+P(t,-.18,.18),L=Math.cos(G),D=Math.sin(G),F=L*h+D*u>-.15?3:1,j=nt(E+L*T*.86,S,q+D*T*.86),B=-D,U=L;for(let ot=0;ot<F;ot++){const $=j.clone().add(nt(B*P(t,-.18,.18)+L*P(t,-.06,.08),P(t,-.22,.24),U*P(t,-.18,.18)+D*P(t,-.06,.08))),K=nt(L*P(t,.45,.82)+B*P(t,-.36,.36),P(t,.58,1.05),D*P(t,.45,.82)+U*P(t,-.36,.36)),rt=ht(.68,.42,b)*P(t,.84,1.18),yt=rt*P(t,.52,.68);so(o,$,K,rt,yt,P(t,-.75,.75),rt*.1,P(t,.12,.48))}}}const M=nt(n+p*.94,l+a*.92,s+g*.94);for(let z=0;z<10;z++){const b=z*2.39996+t()*.35,S=c*P(t,.08,.26),E=M.clone().add(nt(Math.cos(b)*S,P(t,-.14,.18),Math.sin(b)*S)),q=nt(Math.cos(b)*P(t,.32,.62),P(t,.72,1),Math.sin(b)*P(t,.32,.62)),C=P(t,.42,.6);so(o,E,q,C,C*P(t,.56,.72),P(t,-.8,.8),C*.1,P(t,.14,.46))}}function tr(e,o,t,n,s,a=0){const c=o(e.base.ironGreen),h=o(e.base.steel),u=o(e.base.ceramicWhite),l=it(t,n)+a;zt(c,nt(t,l-.18-a,n),nt(t,l+.04,n),.075,.075,8),ce(c,t,n,1,0,-.14,.14,-.14,.14,l-.02,l+.035);for(const i of[-.1,.1])for(const d of[-.1,.1])zt(h,nt(t+i,l+.03,n+d),nt(t+i,l+.055,n+d),.012,.012,6);const p=l+s-.56;zt(c,nt(t,l+.035,n),nt(t,l+.52,n),.095,.068,10),zt(c,nt(t,l+.52,n),nt(t,p,n),.056,.038,10),zt(c,nt(t,l+.49,n),nt(t,l+.55,n),.088,.078,10);const g=p+.09,f=g+.28,r=f+.19;zt(c,nt(t,p,n),nt(t,g,n),.065,.14,6),zt(u,nt(t,g,n),nt(t,f,n),.135,.195,6);for(let i=0;i<6;i++){const d=i/6*Math.PI*2;zt(c,nt(t+Math.cos(d)*.142,g,n+Math.sin(d)*.142),nt(t+Math.cos(d)*.202,f,n+Math.sin(d)*.202),.011,.011,4)}zt(c,nt(t,f,n),nt(t,r,n),.25,.025,6),zt(c,nt(t,r,n),nt(t,r+.08,n),.024,.008,6)}function er(e,o,t,n,s=.87){const a=o(e.redStripe),c=o(e.base.lifeRing),h=o(e.base.ironBlack),u=it(t,n);zt(h,nt(t,u-.14,n),nt(t,u+.04,n),.092,.085,10),zt(a,nt(t,u+.02,n),nt(t,u+s-.04,n),.075,.075,10),zt(c,nt(t,u+s-.04,n),nt(t,u+s,n),.075,.042,10)}function or(e,o,t,n,s=0){const a=o(e.base.painted),c=o(e.base.lifeRing),h=o(e.redStripe),u=o(e.base.ironBlack),l=o(e.base.steel),p=n[0]-t[0],g=n[1]-t[1],f=Math.hypot(p,g)||1,r=p/f,i=g/f,d=it(t[0],t[1]),w=it(n[0],n[1]);ce(u,t[0],t[1],r,i,-.21,.21,-.19,.19,d-.12,d+.08),ce(a,t[0],t[1],r,i,-.19,.19,-.17,.17,d+.08,d+1.04),ce(c,t[0],t[1],r,i,-.2,.2,-.18,.18,d+1.04,d+1.12),zt(l,nt(t[0]-i*.17,d+.95,t[1]+r*.17),nt(t[0]-i*.25,d+.95,t[1]+r*.25),.075,.068,8);const x=-i,v=r,m=.21,y=nt(t[0]+x*m+r*.05,d+.95,t[1]+v*m+i*.05),k=nt(n[0]+x*m-r*.02,w+.95,n[1]+v*m-i*.02),M=y.distanceTo(k);if(s>0){const E=t[0]+x*m,q=d+.95,C=t[1]+v*m,T=s*Math.PI/180,A=Math.cos(T),I=Math.sin(T),G=(L,D,_)=>[E+r*(L*A-D*I)+x*_,q+L*I+D*A,C+i*(L*A-D*I)+v*_];co(h,[G(-.04,-.045,-.024),G(M,-.045,-.024),G(M,-.045,.024),G(-.04,-.045,.024)],[G(-.04,.045,-.024),G(M,.045,-.024),G(M,.045,.024),G(-.04,.045,.024)])}else{const E=(y.x+k.x)*.5,q=(y.z+k.z)*.5,C=(y.y+k.y)*.5;ce(h,E,q,r,i,-M*.5,M*.5,-.024,.024,C-.045,C+.045)}const z=n[0]+x*m,b=n[1]+v*m,S=it(z,b);ce(l,z,b,r,i,-.11,.11,-.11,.11,S-.1,S+.025),ce(c,z,b,r,i,-.04,.04,-.04,.04,S+.025,S+.91),zt(c,nt(z,S+.9,b),nt(z+x*.075,S+1.03,b+v*.075),.018,.014,6),zt(c,nt(z,S+.9,b),nt(z-x*.075,S+1.03,b-v*.075),.018,.014,6),ce(u,z,b,r,i,-.09,-.04,-.04,.04,S+.52,S+.64)}function V3(e,o,t){const n=o(e.carPaint),s=o(e.carGlass),a=o(e.tyre),c=o(e.base.steel),h=o(e.base.ironBlack),u=o(e.base.ceramicWhite),l=o(e.base.lifeRing),p=t.length,g=t.width,f=t.height,r=Math.cos(t.angle),i=Math.sin(t.angle),d=-i,w=r,x=p*.31,v=it(t.x-r*x,t.z-i*x),m=it(t.x+r*x,t.z+i*x),y=Rt=>ht(v,m,Rt/(2*x)+.5),k=(Rt,ft,jt)=>[t.x+r*Rt+d*jt,y(Rt)+ft,t.z+i*Rt+w*jt],M=(Rt,ft,jt,Zt,g0)=>[k(Rt,g0,jt),k(ft,g0,jt),k(ft,g0,Zt),k(Rt,g0,Zt)],z=(Rt,ft)=>{const jt=ft[0].length;for(let g0=0;g0+1<ft.length;g0++){const p0=ft[g0],G0=ft[g0+1];for(let R0=0;R0<jt;R0++){const r0=(R0+1)%jt;Rt.quad(G0[R0],p0[R0],p0[r0],G0[r0])}}const Zt=(g0,p0)=>{let G0=0,R0=0,r0=0;for(const Y of g0)G0+=Y[0],R0+=Y[1],r0+=Y[2];const Nt=[G0/jt,R0/jt,r0/jt],lt=p0?[r,0,i]:[-r,0,-i],N=Rt.vertex(Nt,lt,0,0);for(let Y=0;Y<jt;Y++){const at=(Y+1)%jt,dt=Rt.vertex(g0[Y],lt,0,0),St=Rt.vertex(g0[at],lt,0,0);p0?Rt.tri(N,dt,St):Rt.tri(N,St,dt)}};Zt(ft[0],!1),Zt(ft[ft.length-1],!0)},b=(Rt,ft,jt,Zt,g0,p0,G0,R0,r0,Nt,lt)=>[k(Rt,ft,-jt),k(Rt,Zt,-g0),k(Rt,p0,-G0),k(Rt,R0,-r0),k(Rt,Nt,-lt),k(Rt,Nt,lt),k(Rt,R0,r0),k(Rt,p0,G0),k(Rt,Zt,g0),k(Rt,ft,jt)],S=f>1.53,E=f<=1.47,q=S?.325:.295,C=.195,T=g*.5,A=p*.5,I=S?.24:.21,G=S?.92:.82,L=S?.85:.75,D=S?.67:.58,_=S?.91:E?.84:.79;for(const Rt of[-1,1]){const ft=Rt*x,jt=y(ft)+q;for(const Zt of[-1,1]){const g0=Zt*(T-.022),p0=g0-Zt*C,G0=nt(t.x+r*ft+d*p0,jt,t.z+i*ft+w*p0),R0=nt(t.x+r*ft+d*g0,jt,t.z+i*ft+w*g0);zt(a,G0,R0,q,q,14);const r0=g0+Zt*.012,Nt=p0-Zt*.03;zt(h,nt(t.x+r*ft+d*Nt,jt+.02,t.z+i*ft+w*Nt),nt(t.x+r*ft+d*r0,jt+.02,t.z+i*ft+w*r0),q*1.12,q*1.07,10);const lt=nt(t.x+r*ft+d*(g0-Zt*.008),jt,t.z+i*ft+w*(g0-Zt*.008)),N=nt(t.x+r*ft+d*(g0+Zt*.014),jt,t.z+i*ft+w*(g0+Zt*.014));zt(c,lt,N,q*.66,q*.58,12);const Y=nt(t.x+r*ft+d*(g0+Zt*.02),jt,t.z+i*ft+w*(g0+Zt*.02));zt(h,N,Y,q*.22,q*.17,8)}}co(h,M(-A+.14,A-.14,-T+.16,T-.16,I-.04),M(-A+.1,A-.1,-T+.11,T-.11,I+.09)),n.seed=t.seed;const F=A*.44,j=E||S?-A+.24:-A*.66,B=ht(F,A-.18,.52),U=[b(-A,I+.08,T*.68,I+.14,T*.78,.55,T*.82,_-.08,T*.76,_-.04,T*.58),b(-A+.14,I+.02,T*.84,I+.08,T*.94,.57,T*.97,_-.02,T*.9,_,T*.74),b(j,I,T*.9,I+.06,T*.98,.58,T,G-.03,T*.93,G+.01,T*.78),b(ht(j,F,.5),I,T*.91,I+.06,T*.98,.57,T,G-.03,T*.93,G+.01,T*.78),b(F,I,T*.9,I+.06,T*.98,.56,T,L,T*.92,L+.045,T*.68),b(B,I+.01,T*.88,I+.07,T*.96,.52,T*.98,ht(L,D,.44),T*.88,ht(L,D,.4)+.035,T*.64),b(A-.16,I+.03,T*.8,I+.09,T*.9,.47,T*.92,D+.02,T*.82,D+.045,T*.58),b(A,I+.07,T*.62,I+.12,T*.72,.42,T*.76,D-.04,T*.68,D-.02,T*.48)];z(n,U);const ot=A*.1,$=S?-A+.3:E?-A+.36:-A*.48,K=ht($,ot,.52),rt=S?-A+.1:E?-A+.14:-A*.66,yt=F-.02,vt=T*.89,t0=T*.71,Jt=T*.54,b0=f-.05;co(s,M(rt,yt,-vt,vt,G-.02),M($,ot,-t0,t0,b0));const A0=(Rt,ft,jt,Zt,g0)=>[k(Rt,ft-.015,-Zt),k(Rt,ft,-Zt*.96),k(Rt,jt,-g0),k(Rt,jt,g0),k(Rt,ft,Zt*.96),k(Rt,ft-.015,Zt)];z(n,[A0($-.03,b0-.01,f-.032,t0+.01,Jt),A0($+.16,b0+.005,f-.006,t0+.015,Jt+.02),A0(K,b0+.01,f+.004,t0+.015,Jt+.02),A0(ot-.14,b0+.004,f-.01,t0+.012,Jt+.01),A0(ot+.03,b0-.014,f-.038,t0+.006,Jt*.95)]);for(const Rt of[-1,1]){const ft=Rt*(vt+.006),jt=Rt*(t0+.006);zt(n,nt(...k(yt,G-.01,ft)),nt(...k(ot,b0,jt)),.034,.028,6);const Zt=ht($,ot,.5);zt(h,nt(...k(Zt,G-.01,ft)),nt(...k(Zt,b0,jt)),.032,.028,6),zt(n,nt(...k(rt+.04,G-.01,ft)),nt(...k($+.03,b0,jt)),.052,.042,6);const g0=F-.16,p0=nt(...k(g0,G+.01,Rt*(T*.92))),G0=nt(...k(g0-.03,G+.045,Rt*(T+.1)));zt(h,p0,G0,.016,.014,5),co(n,M(g0-.08,g0+.02,Rt*(T+.03),Rt*(T+.14),G+.015),M(g0-.06,g0+.01,Rt*(T+.045),Rt*(T+.125),G+.095))}co(h,M(A-.08,A-.002,-.44,.44,I+.07),M(A-.09,A+.004,-.4,.4,I+.17)),co(h,M(A-.08,A+.005,-.34,.34,D-.15),M(A-.1,A-.008,-.31,.31,D-.06));for(const Rt of[-1,1]){const ft=Rt*.34,jt=Rt*(T*.79),Zt=Rt*(T*.965),g0=Math.min(ft,jt),p0=Math.max(ft,jt),G0=D-.135,R0=D-.05;co(h,M(A-.1,A+.002,g0,p0,G0-.012),M(A-.12,A-.012,g0,p0,R0+.012));const r0=Rt>0?[k(A+.01,G0,ft),k(A-.04,G0+.01,jt)]:[k(A-.04,G0+.01,jt),k(A+.01,G0,ft)],Nt=Rt>0?[k(A-.01,R0,ft),k(A-.065,R0+.015,jt)]:[k(A-.065,R0+.015,jt),k(A-.01,R0,ft)];u.quad(r0[1],r0[0],Nt[0],Nt[1]);const lt=k(A-.04,G0+.01,jt),N=k(A-.22,G0+.04,Zt),Y=k(A-.065,R0+.015,jt),at=k(A-.25,R0+.045,Zt);Rt>0?u.quad(N,lt,Y,at):u.quad(lt,N,at,Y);const dt=Rt*(T*.84),St=Rt*(T*.985),bt=_-.19,At=_-.095,Wt=k(-A-.008,bt,ft),Gt=k(-A+.045,bt+.01,dt),It=k(-A+.012,At,ft),Ht=k(-A+.065,At+.01,dt);Rt>0?l.quad(Wt,Gt,Ht,It):l.quad(Gt,Wt,It,Ht);const d0=k(-A+.23,bt+.025,St),Ut=k(-A+.24,At+.025,St);Rt>0?l.quad(Gt,d0,Ut,Ht):l.quad(d0,Gt,Ht,Ut)}co(h,M(-A-.002,-A+.09,-T*.62,T*.62,I+.07),M(-A+.008,-A+.1,-T*.66,T*.66,I+.16)),co(u,M(A-.025,A+.01,-.23,.23,I+.15),M(A-.03,A+.008,-.23,.23,I+.245)),co(u,M(-A-.01,-A+.025,-.23,.23,I+.19),M(-A-.008,-A+.03,-.23,.23,I+.285))}function D1(e,o,t,n,s,a,c,h,u,l,p){const g=t(e),f=t(o.base.ironBlack),r=t(o.tyre),i=-c,d=a,w=p??it(n,s),x=h*.5,v=u*.5;for(const y of[-1,1])for(const k of[-1,1]){const M=n+a*y*(x-.16)+i*k*(v-.16),z=s+c*y*(x-.16)+d*k*(v-.16);zt(r,nt(M-a*.03,w+.1,z-c*.03),nt(M+a*.03,w+.1,z+c*.03),.1,.1,8)}const m=(y,k,M)=>[n+a*y+i*M,w+k,s+c*y+d*M];co(g,[m(-x+.07,.18,-v+.07),m(x-.07,.18,-v+.07),m(x-.07,.18,v-.07),m(-x+.07,.18,v-.07)],[m(-x+.02,l-.16,-v+.02),m(x-.02,l-.16,-v+.02),m(x-.02,l-.16,v-.02),m(-x+.02,l-.16,v-.02)]),ce(g,n,s,a,c,-x-.02,x+.02,-v-.02,v+.02,w+l-.16,w+l-.08),co(g,[m(-x,l-.08,-v),m(x,l-.08,-v),m(x,l-.08,v),m(-x,l-.08,v)],[m(-x+.1,l,-v+.08),m(x-.1,l,-v+.08),m(x-.1,l,v-.08),m(-x+.1,l,v-.08)]);for(const y of[-1,1])zt(f,nt(n+a*y*(x-.02),w+l*.56,s+c*y*(x-.02)),nt(n+a*y*(x+.07),w+l*.56,s+c*y*(x+.07)),.032,.028,6);ce(f,n,s,a,c,-x*.6,x*.6,v+.01,v+.05,w+l-.14,w+l-.1)}function U3(e,o,t,n,s,a){const c=o(e.greenIgloo),h=o(e.base.ironBlack),u=o(e.base.steel),l=it(t,n);zt(h,nt(t,l-.08,n),nt(t,l+.1,n),.74,.72,12);const p=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let i=0;i+1<p.length;i++)zt(c,nt(t,l+p[i][0],n),nt(t,l+p[i+1][0],n),p[i][1],p[i+1][1],12);zt(u,nt(t,l+1.63,n),nt(t,l+1.78,n),.06,.04,8);const g=Math.hypot(s,a)||1,f=s/g,r=a/g;zt(h,nt(t+f*.56,l+1.16,n+r*.56),nt(t+f*.69,l+1.2,n+r*.69),.14,.13,10)}function H3(e,o,t,n,s,a){const c=o(e.base.timberBench),h=o(e.base.ironBlack),u=it(t,n),l=Math.hypot(s,a)||1,p=s/l,f=a/l,r=-p,i=1.55;for(let d=0;d<4;d++){const w=-.15+d*.105;ce(c,t,n,f,r,-i*.5,i*.5,w-.044,w+.044,u+.425,u+.458)}for(let d=0;d<3;d++){const w=-.22-d*.025,x=u+.54+d*.115;ce(c,t,n,f,r,-i*.5,i*.5,w-.016,w+.016,x,x+.088)}for(const d of[-i*.5+.14,i*.5-.14])ce(h,t,n,f,r,d-.024,d+.024,.15,.2,u-.08,u+.44),ce(h,t,n,f,r,d-.024,d+.024,-.25,-.2,u-.08,u+.86),ce(h,t,n,f,r,d-.02,d+.02,-.22,.19,u+.39,u+.43),ce(h,t,n,f,r,d-.022,d+.022,-.22,.18,u+.61,u+.645),ce(h,t,n,f,r,d-.018,d+.018,.14,.18,u+.43,u+.62)}function $3(e,o,t,n,s,a){const c=o(e.base.steel),h=o(e.base.ceramicWhite),u=o(e.base.ironBlack),l=o(e.carGlass),p=it(t,n),g=Math.hypot(s,a)||1,f=s/g,r=a/g,i=r,d=-f,w=3.25;zt(c,nt(t,p-.15,n),nt(t,p+w,n),.042,.036,10);const x=p+.84,v=p+2.28;ce(c,t,n,i,d,-.37,.37,.04,.072,x-.02,v+.02),ce(h,t,n,i,d,-.34,.34,.072,.08,x,v),ce(h,t,n,i,d,-.34,.34,.032,.04,x,v),ce(u,t,n,i,d,-.055,.055,.02,.14,p+2.7,p+2.79);const m=p+w;zt(u,nt(t,m-.02,n),nt(t+f*.42,m+.13,n+r*.42),.034,.028,6);const y=t+f*.44,k=n+r*.44,M=m+.14,z=(b,S,E)=>[y+i*b+f*E,M+S+E*.3,k+d*b+r*E];co(u,[z(-.14,-.025,-.34),z(.14,-.025,-.34),z(.14,-.025,.34),z(-.14,-.025,.34)],[z(-.14,.025,-.34),z(.14,.025,-.34),z(.14,.025,.34),z(-.14,.025,.34)]),co(l,[z(-.12,.025,-.31),z(.12,.025,-.31),z(.12,.025,.31),z(-.12,.025,.31)],[z(-.12,.034,-.31),z(.12,.034,-.31),z(.12,.034,.31),z(-.12,.034,.31)]),co(h,[z(-.1,-.034,.02),z(.1,-.034,.02),z(.1,-.034,.3),z(-.1,-.034,.3)],[z(-.1,-.024,.02),z(.1,-.024,.02),z(.1,-.024,.3),z(-.1,-.024,.3)])}function O3(e,o,t,n,s,a){const c=o(e.base.steel),h=o(e.disabledBlue),u=o(e.base.ceramicWhite),l=it(t,n),p=Math.hypot(s,a)||1,g=s/p,r=a/p,i=-g,d=2.15;zt(c,nt(t,l-.14,n),nt(t,l+d,n),.032,.03,8);const w=l+d-.48,x=l+d;ce(c,t,n,r,i,-.24,.24,.025,.042,w,x),ce(h,t,n,r,i,-.23,.23,.042,.05,w+.01,x-.01);const v=.05,m=.055;ce(u,t,n,r,i,-.215,.215,v,m,x-.036,x-.018),ce(u,t,n,r,i,-.215,.215,v,m,w+.018,w+.036),ce(u,t,n,r,i,-.215,-.197,v,m,w+.036,x-.036),ce(u,t,n,r,i,.197,.215,v,m,w+.036,x-.036);const y=(w+x)*.5;ce(u,t,n,r,i,-.045,.005,v,m,y+.095,y+.145),ce(u,t,n,r,i,-.035,0,v,m,y-.015,y+.085),ce(u,t,n,r,i,-.035,.08,v,m,y-.025,y+.008),ce(u,t,n,r,i,.06,.095,v,m,y-.115,y-.015),ce(u,t,n,r,i,-.115,.035,v,m,y-.13,y-.105),ce(u,t,n,r,i,-.12,-.095,v,m,y-.11,y-.02)}function Y3(e,o){var l;const t=a0(39601),n=o(e.base.bark),s=o(e.base.palmBark),a=o(e.base.timberGreen),c=o(e.base.foliageCore),h=o(e.leaf),u=da(t,.55,(p,g,f,r,i)=>zt(n,p,g,f,r,i),(p,g,f,r,i,d,w)=>b1(h,p,g,f,r,i,d,w));{const[p,g]=X1,f=.16;Qc(c,h,t,p,g,4.45,.85,.78,36,f,.14,.4);const r=fs.island.tallPalm;ls(s,a,h,t,r.x,r.z,r.height,18);const i=fs.island.euphorbia;L3(n,a,t,i.x,i.z,i.height,f);for(const d of fs.island.plants){const[w,x]=d.at;C1(s,a,h,t,w,x,d.scale,f)}for(const[d,w,x]of[[p+1.55,g-1.25,.95],[p-1.35,g+1.85,.85],[p+2,g+.15,.8]])q1(n,h,t,d,w,x,f)}{const p=fs.centreRowPalms.items,g=[9.6,10.6,9.1,11,8.6,10.1];for(let k=0;k<u1.length;k++){const[M,z]=u1[k],b=(l=p[k])==null?void 0:l.at,S=Number.isFinite(M)?M:b?b[0]:-80,E=Number.isFinite(z)?z:b?b[1]:-30;ls(s,a,h,t,S,E,g[k%g.length],16)}const f=kn.junctionLawn,[r,i]=be(f.pollardedTree.s,f.pollardedTree.o);F3(n,t,r,i);const[d,w]=be(f.featheryTree.s,f.featheryTree.o);ys(n,h,t,d,w,6.4,2.8,.34,.72,.2,5);const[x,v]=be(f.birdOfParadise.s,f.birdOfParadise.o);_a(a,h,t,x,v,.85);const[m,y]=kn.junctionLantern.at;tr(e,o,m,y,kn.junctionLantern.height,.1);for(const k of fs.westStripTrees.items){const[M,z]=k.at,b=Jc(M,z);k.kind==="palm"?ls(s,a,h,t,M,z,9.4*k.scale,16,b):ys(n,h,t,M,z,5.8*k.scale,2.5*k.scale,.26,.64,.19,4,b)}for(const[k,M]of[[10,24],[32,46],[54,68],[82,95]])Bn(c,n,h,t,[ps(k,3.65),ps(M,3.65)],.55,.65,!1,0,.16,.38,Jc)}{const p=o(e.plaster),g=o(e.base.timberDark),f=o(e.base.ironBlack),r=-42.75,i=-41.25,d=6.95,[w,x]=$e(0,0),[v,m]=$e(0,-1),y=Math.hypot(v-w,m-x)||1,k=(v-w)/y,M=(m-x)/y,z=(I,G)=>{const L=Math.abs(G-I),_=Math.max(2,Math.round(L/1.32)+1);for(let F=0;F<_;F++){const j=_>1?F/(_-1):.5,B=ht(I,G,j),U=F===0||F===_-1,ot=U?0:P(t,-.16,.22),[$,K]=$e(B,d+ot),rt=5.05+.58*Math.sin(B*.14+.5)+.34*Math.cos(B*.33)+P(t,-.32,.38),yt=Math.max(4.2,Math.min(6.2,rt)),vt=U?P(t,.85,.92):P(t,.88,1.15);N3(c,h,t,$,K,yt,vt,k,M)}};z(-98,r-1.05),z(i+1.05,-6);{const I=$e(r,d),G=$e(i,d),L=G[0]-I[0],D=G[1]-I[1],_=Math.hypot(L,D)||1,F=L/_,j=D/_,B=$e((r+i)*.5,d),U=it(B[0],B[1]);for(const $ of[r-.18,i+.18]){const[K,rt]=$e($,d-.1),yt=it(K,rt);ce(p,K,rt,F,j,-.18,.18,-.2,.2,yt-.16,yt+2.28),ce(p,K,rt,F,j,-.22,.22,-.24,.24,yt+2.28,yt+2.36)}const ot=9;for(let $=0;$<ot;$++){const K=ht(-_*.48,_*.48,$/ot),rt=ht(-_*.48,_*.48,($+.86)/ot);ce(g,B[0],B[1],F,j,K,rt,-.028,.028,U+.05,U+2.02)}ce(g,B[0],B[1],F,j,-_*.49,_*.49,-.045,.045,U+.35,U+.47),ce(g,B[0],B[1],F,j,-_*.49,_*.49,-.045,.045,U+1.56,U+1.68),ce(f,B[0],B[1],F,j,_*.34,_*.46,-.06,.06,U+1.02,U+1.12)}const b=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[I,G,L,D]of b)j3(n,h,t,I,G,L,D,.34);for(const I of fs.eastRoadTrees.items.slice(0,4)){const[G,L]=I.at;ys(n,h,t,G,L,9.2*I.scale,3.1*I.scale,.22,.52,.24,5)}const[S,E]=[-100.4,-70.6];ls(s,a,h,t,S,E,11.2,18,it(S,E)+.195);const[q,C]=$e(2.6,-5.6),[T,A]=$e(8.2,-4.4);ls(s,a,h,t,q,C,11.8,18),ls(s,a,h,t,T,A,10.6,16)}{const p=mo.parterre.corners,[g,f,r,i]=p,d=(g[0]+f[0]+r[0]+i[0])/4,w=(g[1]+f[1]+r[1]+i[1])/4,x=f[0]-g[0],v=f[1]-g[1],m=Math.hypot(x,v)||1,y=x/m,k=v/m,M=i[0]-g[0],z=i[1]-g[1],b=Math.hypot(M,z)||1,S=M/b,E=z/b,q=m*.5,C=b*.5,T=(Nt,lt)=>[d+y*Nt+S*lt,w+k*Nt+E*lt],A=mo.parterre.hedge.inset,I=q-A,G=C-A;Bn(c,n,h,t,[T(-I,-G),T(I,-G),T(I,G),T(-I,G)],.55,.65,!0,.04,.14,.36);const[L,D]=mo.parterre.fountain.centre;Qc(c,h,t,L,D,mo.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const Nt of[-1,1])for(const lt of[-1,1]){const N=[T(Nt*(I-1.15),lt*(G-1.25)),T(Nt*.9,lt*(G-1.25)),T(Nt*.9,lt*3.8),T(Nt*(I-1.15),lt*1.6)];Bn(c,n,h,t,N,.32,.44,!0,.04,.14,.38);const[Y,at]=T(Nt*(I-2),lt*(G-2.3));u.shrub(nt(Y,it(Y,at)-.1,at),Nt*2+lt,.52,.55,1.68)}const[_,F]=mo.parterre.nwCorner.topiaryAt,j=it(_,F);zt(n,nt(_,j-.14,F),nt(_,j+.55,F),.13,.1,8),zt(c,nt(_,j+.42,F),nt(_,j+1.38,F),.56,.54,12);for(let Nt=0;Nt<18;Nt++){const lt=Nt/18*Math.PI*2,N=j+.48+Nt%3*.32;oa(n,h,t,nt(_,N,F),nt(Math.cos(lt),.25,Math.sin(lt)).normalize(),.52,.22,.12,4,.12,.34)}const[B,U]=mo.parterre.nwCorner.yuccaAt;q1(n,h,t,B,U,.72);const ot=.18;Bn(c,n,h,t,[[-59.2,31.6],[-56,33.1],[-51.4,33.6],[-47,31.4]],.58,.64,!1,ot,.14,.38);for(const Nt of fs.southEnd.plants){const[lt,N]=Nt.at;Nt.kind==="norfolk_pine"?B3(n,h,t,lt,N,13.5):Nt.kind==="fan_palm"?C1(s,a,h,t,lt,N,Nt.scale,ot):Nt.kind==="bird_of_paradise"?_a(a,h,t,lt,N,Nt.scale,ot):ls(s,a,h,t,lt,N,9.2*Nt.scale,16,it(lt,N)+ot)}q1(n,h,t,-52.6,34.8,.85,.08),q1(n,h,t,-47.2,32.4,.78,ot);const $=mo.courtyard;ys(n,h,t,$.shadeTree.at[0],$.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),ls(s,a,h,t,$.officePalm.at[0],$.officePalm.at[1],10.6,16);for(const Nt of $.southPalms)C1(s,a,h,t,Nt.at[0],Nt.at[1],Nt.scale);const[K,rt]=je.binYard.front,yt=rt[0]-K[0],vt=rt[1]-K[1],t0=Math.hypot(yt,vt)||1,Jt=yt/t0,b0=vt/t0,A0=-.8547,Rt=.5191,ft=(Nt,lt)=>[K[0]+Jt*Nt+A0*lt,K[1]+b0*Nt+Rt*lt],jt=it((K[0]+rt[0])*.5,(K[1]+rt[1])*.5),Zt=jt+2.72;for(const[Nt,lt]of[[3.75,.34],[10.4,-.32]]){const[N,Y]=ft(Nt,lt),[at,dt]=ft(Nt+.15,lt*.6),[St,bt]=ft(Nt+.3,.02),At=nt(N,it(N,Y)-.16,Y),Wt=nt(at,jt+1.35,dt),Gt=nt(St,Zt+.12,bt);zt(n,At,Wt,.09,.068,7),zt(n,Wt,Gt,.068,.052,6)}{const[lt,N]=ft(.25,.04);let Y=nt(lt,Zt+.12,N);for(let at=1;at<=12;at++){const dt=ht(.25,13.85,at/12),[St,bt]=ft(dt,.05+.08*Math.sin(dt*1.1)),At=nt(St,Zt+.12+.07*Math.cos(dt*1.4),bt);zt(n,Y,At,.044,.036,5),Y=At}}const g0=34;for(let Nt=0;Nt<g0;Nt++){const lt=Nt/(g0-1),N=ht(.28,13.82,lt),[Y,at]=ft(N,.1+.08*Math.sin(N*1.35)),dt=Math.exp(-Math.pow((N-4.8)/2.6,2))*.14,St=.82+.16*Math.sin(N*.85+.3)+.11*Math.cos(N*1.95-.6)+dt+P(t,-.06,.06),bt=Math.max(.65,Math.min(1.15,St)),At=P(t,.48,.68),Wt=nt(Y,Zt+bt*.44,at);for(let It=0;It<8;It++){const Ht=It*2.39996+t()*.5,d0=P(t,-.25,.8),Ut=Math.cos(d0),m0=nt(Math.cos(Ht)*Ut,Math.sin(d0),Math.sin(Ht)*Ut),i0=Wt.clone().add(nt(Jt*P(t,-.24,.24)+A0*P(t,-.22,.28),P(t,-bt*.28,bt*.28),b0*P(t,-.24,.24)+Rt*P(t,-.22,.28))),Vt=P(t,.32,.42);so(h,i0,m0,Vt,Vt*P(t,.72,.9),P(t,-1.2,1.2),Vt*.12,P(t,.25,.5))}for(let It=0;It<18;It++){const Ht=It*2.39996+t()*.45,d0=P(t,-.1,.95),Ut=Math.cos(d0),m0=nt(Math.cos(Ht)*Ut,Math.sin(d0),Math.sin(Ht)*Ut),i0=Jt*Math.cos(Ht)*.34,Vt=b0*Math.cos(Ht)*.34,c0=P(t,-.34,At*.78),S0=P(t,.04,bt*.88),_0=nt(Y+i0+A0*c0,Zt+S0,at+Vt+Rt*c0),$0=It%4===0,P0=P(t,.28,.42);so(h,_0,m0,P0,P0*P(t,.68,.88),P(t,-1.3,1.3),P0*.14,$0?P(t,1.05,1.45):P(t,.25,.65))}const Gt=.44+.08*Math.sin(N*1.4+.9)+P(t,-.05,.06);for(let It=0;It<8;It++){const Ht=(It+P(t,.05,.95))/8,d0=-Ht*Gt,Ut=ht(.38,.16,Ht)+P(t,-.06,.08),m0=P(t,-.26,.26),i0=nt(Y+Jt*m0+A0*Ut,Zt+.12+d0,at+b0*m0+Rt*Ut),Vt=nt(A0*P(t,.32,.78)+Jt*P(t,-.42,.42),P(t,-.95,-.25),Rt*P(t,.32,.78)+b0*P(t,-.42,.42)),c0=It%4===1,S0=P(t,.28,.4);so(h,i0,Vt,S0,S0*P(t,.64,.84),P(t,-1.1,1.1),S0*.14,c0?P(t,1.05,1.45):P(t,.25,.62))}for(let It=0;It<4;It++){const Ht=(It+.5)/4,d0=nt(Y-A0*P(t,.18,.36)+Jt*P(t,-.22,.22),Zt+.14-Ht*.36,at-Rt*P(t,.18,.36)+b0*P(t,-.22,.22)),Ut=nt(-A0*.55+Jt*P(t,-.35,.35),P(t,-.75,.15),-Rt*.55+b0*P(t,-.35,.35)),m0=It===0,i0=P(t,.28,.38);so(h,d0,Ut,i0,i0*.72,P(t,-1,1),i0*.12,m0?P(t,1.08,1.42):P(t,.25,.58))}}const p0=je.binStoreDetails.front.shrub;Bn(c,n,h,t,[ft(p0.from,.48),ft(p0.to,.48)],p0.depth,p0.height,!1,0,.12,.34);const G0=je.binStoreDetails.front.planter,[R0,r0]=ft(G0.t,.375);u.shrub(nt(R0,jt+.42,r0),9.1,G0.plantHeight,.42,1.24)}{const[p,g]=ho.barriers;or(e,o,p.pivot,p.restPost,0),p.bollard&&er(e,o,p.bollard[0],p.bollard[1],.87),or(e,o,g.pivot,g.restPost,68);const[f,r]=zo.lantern.at;tr(e,o,f,r,3.55,.05);{const r0=zo.juanGrisMouth.planter,[Nt,lt]=r0.at,N=it(Nt,lt);u.climber(nt(Nt,N+r0.height-.12,lt),nt(Nt-.15,N+1.05,lt-.1),nt(Nt-.42,N+1.78,lt-.2),1.26);for(let Y=0;Y<14;Y++){const at=Y/14,dt=nt(Nt-at*.45+P(t,-.18,.18),N+r0.height+.18+at*1.15,lt-at*.2+P(t,-.12,.18)),St=nt(P(t,-.6,.6),P(t,-.35,.75),P(t,.2,.9)),bt=Y%3===0,At=P(t,.24,.36);so(h,dt,St,At,At*.72,P(t,-1.1,1.1),.04,bt?P(t,1.06,1.44):P(t,.26,.6))}}{ys(n,h,t,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const r0=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[Nt,lt]=zo.juanGrisMouth.plaque.face;for(let Y=0;Y+1<r0.length;Y++){const at=r0[Y],dt=r0[Y+1],St=4;for(let bt=0;bt<St;bt++){const At=(bt+.5)/St,Wt=ht(at[0],dt[0],At)-Nt*.14,Gt=ht(at[1],dt[1],At)-lt*.14,It=it(Wt,Gt)+1.94;for(let Ht=0;Ht<10;Ht++){const d0=Ht%3===0,Ut=nt(Wt+P(t,-.35,.35)+Nt*P(t,-.25,.28),It+P(t,-.22,.52),Gt+P(t,-.35,.35)+lt*P(t,-.25,.28)),m0=nt(Nt*P(t,-.2,.85)+P(t,-.4,.4),P(t,-.45,.85),lt*P(t,-.2,.85)+P(t,-.4,.4)),i0=P(t,.28,.42);so(h,Ut,m0,i0,i0*.74,P(t,-1.2,1.2),i0*.12,d0?P(t,1.05,1.45):P(t,.24,.62))}}}const N=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[Y,at,dt]of N)ls(s,a,h,t,Y,at,dt,16);ys(n,h,t,-118.2,-66,4.9,2.2,.22,.56,.18,5),ys(n,h,t,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const i=.195,d=.22;for(const r0 of zo.planting){const[Nt,lt]=r0.at;r0.kind==="bird_of_paradise"?_a(a,h,t,Nt,lt,r0.scale,i):r0.kind==="cycad"?C1(s,a,h,t,Nt,lt,r0.scale*.65,i):r0.kind==="feathery_tree"?ys(n,h,t,Nt,lt,5.4*r0.scale,2.3*r0.scale,.32,.68,.17,4,it(Nt,lt)+i):r0.kind==="bougainvillea"&&u.shrub(nt(Nt,it(Nt,lt)+d-.04,lt),Nt,1.2*r0.scale,.85*r0.scale,1.28)}for(const r0 of Ar)V3(e,o,r0);const[w,x]=ho.southRow.points,v=Q0(w,[x[0]-w[0],x[1]-w[1]]),[m,y]=et(v,6.35,2.05);O3(e,o,m,y,-v.cx,-v.cz);const[k,M]=et(v,1.45,2.05);er(e,o,k,M,.87);const[z,b]=mo.parterre.nwCorner.benchAt;H3(e,o,z,b,-.85,.52);const[S,E]=mo.parterre.nwCorner.signAt;$3(e,o,S,E,-.52,-.85);const[q,C]=je.binYard.front,T=C[0]-q[0],A=C[1]-q[1],I=Math.hypot(T,A)||1,G=T/I,L=A/I,D=je.frame.east,_=it((q[0]+C[0])*.5,(q[1]+C[1])*.5)+.02,F=je.binStoreDetails.containers,[j,B,U]=F.size;for(let r0=0;r0<F.count;r0++){const Nt=ht(F.from,F.to,r0/Math.max(1,F.count-1)),lt=q[0]+G*Nt+D[0]*F.inward,N=q[1]+L*Nt+D[1]*F.inward;D1(e.yellowBin,e,o,lt,N,G,L,j,B,U,_)}{const r0=o(e.base.ironBlack),Nt=o(e.base.ceramicWhite),lt=je.binStoreDetails.inside.lantern,N=-11.5+lt.fromNorthWall,[Y,at]=$e(N,-.14),[dt,St]=$e(N,-.14-lt.out),bt=Math.min(_+lt.y,_+2.35);ce(r0,Y,at,G,L,-.05,.05,-.02,.02,bt-.34,bt+.08),zt(r0,nt(Y,bt,at),nt(dt,bt,St),.018,.016,6),zt(r0,nt(Y,bt-.3,at),nt(ht(Y,dt,.72),bt,ht(at,St,.72)),.013,.012,5),zt(r0,nt(dt,bt,St),nt(dt,bt+.08,St),.04,.1,6),zt(Nt,nt(dt,bt+.08,St),nt(dt,bt+.32,St),.1,.15,6),zt(r0,nt(dt,bt+.32,St),nt(dt,bt+.48,St),.19,.02,6)}const ot=[-34.24,9.81],$=[-5.33,43.75],K=Math.hypot($[0]-ot[0],$[1]-ot[1])||1,rt=($[0]-ot[0])/K,yt=($[1]-ot[1])/K,vt=-yt,t0=rt,Jt=(r0,Nt)=>[ot[0]+rt*r0+vt*Nt,ot[1]+yt*r0+t0*Nt];for(const r0 of[17.4,19.3]){const[Nt,lt]=Jt(r0,1.05);U3(e,o,Nt,lt,vt,t0)}const[b0,A0]=Jt(21.4,1);D1(e.disabledBlue,e,o,b0,A0,rt,yt,1.32,1.04,1.44);const[Rt,ft]=Jt(23.1,1);D1(e.yellowBin,e,o,Rt,ft,rt,yt,1.32,1.04,1.44);const[jt,Zt,g0]=n1.containers.size,p0=Math.atan2(49.6-48.9,-6.6- -8),G0=Math.cos(p0),R0=Math.sin(p0);for(const[r0,Nt]of n1.containers.centres)D1(e.greyBin,e,o,r0,Nt,G0,R0,jt,Zt,g0);{const[r0,Nt]=Ua,lt=it(r0,Nt),N=o(e.blueBollard),Y=o(e.base.ironBlack);zt(Y,nt(r0,lt-.14,Nt),nt(r0,lt+.04,Nt),.155,.148,14),zt(N,nt(r0,lt+.02,Nt),nt(r0,lt+.72,Nt),.14,.14,14),zt(N,nt(r0,lt+.72,Nt),nt(r0,lt+.78,Nt),.14,.095,14)}}}function X3(e,o){const t=new fo;t.name="X3";const n=R3(e),s=new Map;function a(c){let h=s.get(c);return h||(h=new L0,s.set(c,h)),h}G3(n,a,o),q3(n,a),Y3(n,a);for(const[c,h]of s){if(h.vertexCount===0)continue;const u=new U0(h.build(),c);u.receiveShadow=!0,u.castShadow=c!==o&&c!==n.asphalt&&c!==n.asphaltStripe&&c!==n.disabledBlue&&c!==n.laneConcrete&&c!==n.gravel,u.name="X3-"+(c.name||"mesh"),t.add(u)}return t}function Z3(e,o){const t=a0(2446),n=o(e.bark),s=o(T0({key:"e1-garden",params:{side:Wo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),a=da(t,.65,(f,r,i,d,w)=>zt(n,f,r,i,d,w),(f,r,i,d,w,x,v)=>{const m=new Q(-Math.sin(r),0,Math.cos(r)).multiplyScalar(d*.5),y=f.clone().add(new Q(Math.cos(r)*i,w-x,Math.sin(r)*i)),k=f.clone().lerp(y,.48);k.y+=x*.26,s.seed=v,s.quad(ge(f),ge(k.clone().add(m)),ge(y),ge(k.sub(m)))}),{pollardedTree:c,floweringShrub:h,lantern:u}=kn.furtherNorthLawn,l=D0(c.s,c.o,oe+1.78);zt(n,D0(c.s,c.o,oe),l,.21,.16,9);for(let f=0;f<7;f++){const r=D0(c.s+.48*Math.cos(f*2.4),c.o+.46*Math.sin(f*2.4),oe+2.25+t()*.44);zt(n,l,r,.11,.064,8),a.shrub(r,f,.42,.21)}a.shrub(D0(h.s,h.o,oe),h.s,h.height,h.radius,1.2);for(const f of[-1,1])a.climber(D0(104.2+f*.83,-4.35,oe),D0(104.2+f*.76,-4.38,1.43),D0(104.2+f*1.63,-4.39,1.83),1.25);const p=o(e.ironGreen);zt(p,D0(u.s,u.o,oe),D0(u.s,u.o,u.height+oe),.048,.033,10),zt(p,D0(u.s,u.o,u.height+oe),D0(u.s,u.o,u.height+oe+.08),.09,.2,8),zt(o(e.ceramicWhite),D0(u.s,u.o,u.height+oe+.08),D0(u.s,u.o,u.height+oe+.35),.15,.21,8),zt(p,D0(u.s,u.o,u.height+oe+.35),D0(u.s,u.o,u.height+oe+.55),.26,.017,8);const g=o(e.timberGreen);for(const f of kn.candelabraCacti.items){const r=D0(f.s,f.o,.88);zt(n,D0(f.s,f.o,-.36),r,f.trunkRadius,f.trunkRadius*.68,9);for(let i=0;i<22;i++){const d=i*2.4,w=(.12+.32*t())*f.spread,x=f.s+Math.cos(d)*w,v=f.o+Math.sin(d)*w*.68,m=D0(x,v,1.5+t()*.61),y=D0(x,v,f.height-.9*t());zt(g,r,m,.105,.086,6),zt(g,m,y,.091,.045,6);const k=D0(x+.19*Math.cos(d),v+.19*Math.sin(d),m.y+.35);zt(g,m,k,.071,.056,6),zt(g,k,D0(x+.19*Math.cos(d),v+.19*Math.sin(d),y.y-.26),.055,.027,6)}}return a}function K3(e,o){const t=new fo;t.name="E1";const n=new Map;function s(i){return n.has(i)||n.set(i,new L0),n.get(i)}function a(i,d,w){const[x,v]=be(i,d);return[x,w,v]}function c(i,d,w,x,v,m,y,k=y){Ke(s(i),[a(d,x,y),a(d,v,y),a(w,v,k),a(w,x,k)],0,m)}const h=s(o),u=[[bn,0],[bn+.5,-.012],[90.8,-.012],[93.1,oe-.014],[Tn,oe-.014]];for(let i=1;i<u.length;i++){const[d,w]=u[i-1],[x,v]=u[i];h.quad(a(d,-6,0),a(d,-5,w),a(x,-5,v),a(x,-6,0)),h.quad(a(d,-5,w),a(d,2,w),a(x,2,v),a(x,-5,v)),h.quad(a(d,2,w),a(d,3,0),a(x,3,0),a(x,2,v))}c(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const l=Qr();c(l,bn,Yn,-.95,.95,-.4,0),c(l,Yn,r1,Xn,.95,-.4,0,oe);for(const[i,d]of[Yn,$s[1],$s[0]].entries()){const w=[$s[1],$s[0],r1][i],x=un((d+w)/2,-.4);c(e.stucco,d,w,-.95,Xn,-.4,x-.032);const v=i===2?w:w-.085;c(l,d,v,-.95,Xn,x-.032,x),v<w&&c(e.junctionStone,v,w,-.95,Xn,x-.032,x)}c(l,r1,96.6,-.95,.95,-.4,oe),c(l,94.6,96.6,-2,-.95,-.4,oe),c(l,96.6,Tn,-.95,.95,-.4,oe),c(e.lawn,96.6,110.75,-4.8,-.95,-.4,oe);const p=wa.gardenWall;c(e.stucco,...hn(p.s),-4.76,-4.54,-.4,oe+p.heightStart,oe+p.heightEnd),c(e.stucco,...hn(p.s),-4.23,-4.07,-.4,oe+.15,oe+.38),c(e.stucco,bn,78.2,1.25,1.45,-.4,1.85),c(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+un(93,.6));for(const i of[83.5,90]){c(e.timberDark,i-.47,i+.47,1.2,1.26,0,1.89);for(let d=0;d<8;d++)c(e.timber,i-.45+d*.114,i-.344+d*.114,1.18,1.21,.02,1.86)}for(let i=0;i<24;i++){const d=p.door.s-.575+i*.048,w=x=>Math.sqrt(Math.max(0,x*x-(d+.024-p.door.s)**2));c(e.painted,d,d+.048,-4.55,-4.46,oe,oe+1.58+w(.58)),Math.abs(d+.024-p.door.s)<.46&&c(e.timberDark,d,d+.047,-4.47,-4.44,oe,oe+1.49+w(.46))}const g=Z3(e,s);for(const i of dr.planters){const[d,w]=i.s;if(d<71||w>Tn)continue;const[x,v]=[...i.o].sort((k,M)=>k-M),m=k=>Math.max(un(k,x),un(k,v),un(k,.5))+i.height,y=[d,Yn,...$s.slice().reverse(),w].filter(k=>k>=d&&k<=w);for(let k=1;k<y.length;k++){const M=y[k-1],z=y[k];c(e.painted,M,z,x,v,-.4,m(M),m(z));const b=Math.min(.055,(v-x)*.2);c(e.soil,M+.025,z-.025,x+b,v-b,-.38,m(M)+.006,m(z)+.006);const S=i.height>.3||i.id==="cervantes-alberto-corner-bed";S&&i.coping!=="brick"&&c(e.foliageCore,M+.008,z-.008,x+.074,v-.074,Math.min(m(M),m(z)),m(M)+.89,m(z)+.89);const E=Math.ceil((z-M)/.5);for(let q=0;q<E;q++){const C=(q+.5)/E,T=M+(z-M)*C,A=D0(T,(x+v)/2,m(M)*(1-C)+m(z)*C);g.shrub(A,T,i.coping==="brick"?.36:S?1.16:.44,Math.min(.315,(v-x)*.4),S?0:1.25)}}i.coping==="brick"&&c(e.terracotta,d,w,x-.015,x+.135,m(d),m(d)+.038)}const f=wa.seatPillar;c(e.stucco,...hn(f.s),-1.8,-.95,-.4,oe+f.seatHeight),c(e.stucco,...hn(f.s),-1.8,-1.37,oe+f.seatHeight,oe+f.pillarHeight),c(e.stucco,118.56,119.29,-1.8,-1.37,oe+f.pillarHeight,oe+f.crestHeight),c(e.painted,119.4,119.426,-1.753,-1.412,oe+.54,oe+1.28),c(e.coping,119.426,119.431,-1.723,-1.442,oe+.57,oe+1.25),c(e.ceramicBlue,118.82,119.03,-1.37,-1.346,oe+1.15,oe+1.36);const r=wa.brickSteps;for(let i=0;i<r.risers;i++){const d=-.95-i*.28,w=oe+r.totalRise*(i+1)/r.risers;c(e.painted,...hn(r.s),d-.28,d,-.4,w-.036);for(let x=0;x<6;x++){const v=r.s[0]+x*.126;c(e.terracotta,v,v+.124,d-.28,d+.015,w-.036,w)}}c(e.terracotta,...hn(r.s),-2.18,-1.79,-.4,oe+r.totalRise);for(const[i,d]of n){const w=new U0(d.build(),i);w.receiveShadow=!0,w.castShadow=i!==o,w.name="E1-"+i.name,t.add(w)}return t.add(X3(e,o)),t}function hn(e){return[e[0],e[1]]}function J3({x0:e,x1:o,z0:t,z1:n}){const[s,a]=be(71.7,-6),[c,h]=be(123,-6),[u,l]=be(123,3),[p,g]=be(71.7,3),f=Math.min(n,eo.z1),r=new Is([[e,-n],[e,-t],[-118,-t],[c,-h],[s,-a],[p,-g],[u,-l],[-84,-34],[-84,-f],[o,-f],[o,-n]].map(([i,d])=>new De(i,d)));return new Wi(r).rotateX(-Math.PI/2)}function Q3(e){const o=new fo;o.name="D2";const t=T0({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function s(v){return n.has(v)||n.set(v,new L0),n.get(v)}function a(v,m,y=As(v)){const[k,M]=Js(v,m);return[k,y,M]}const c=[[-70,2],[-2,2],[...Ps(...be(2,-1.03))],[...Ps(...be(2,1.03))],[2,6.49],[44,6.49],[...Ps(...ns(0,-1))],[...Ps(...ns(0,1))],[...Ps(...ns(0,3.6))],[51,2],[105,2]];for(let v=1;v<c.length;v++){const[m,y]=c[v-1],[k,M]=c[v];s(t).quadUV(a(m,-2.4),a(k,-2.4),a(k,M),a(m,y),[m,-2.4],[k,-2.4],[k,M],[m,y]),s(e.stucco).quad(a(m,y),a(k,M),a(k,M,0),a(m,y,0))}function h(v,m,y,k,M,z,b){const[S,E]=Js((m+y)/2,(k+M)/2);s(v).obox(S,E,Z1.ax,Z1.az,y-m,M-k,z,b)}for(let v=-70;v<105;v++){const m=As(v);h(e.painted,v,v+1,-2.46,-2.19,0,m+.12),h(e.stucco,v,v+1,-2.65,-2.4,m+.1,m+.42),h(e.foliageCore,v,v+1,-3.8,-2.36+.035*Math.sin(v*2),m+.4,m+1.96+.05*Math.sin(v))}const u=a0(2269),l=new ic(new jo(1,1),e.foliageCore,352),p=new Li;for(let v=0;v<16;v++){const m=-64+v*11+u()*3,y=6+u()*5;h(e.bark,m-.17,m+.17,-5.78,-5.44,0,y);for(let k=0;k<22;k++){const M=k*2.4,[z,b]=Js(m+Math.min(2.4,k*.23)*Math.sin(M),-5.6+Math.min(2.4,k*.23)*Math.cos(M));p.position.set(z,y-1.6+u()*3.6,b),p.scale.set(1.1+u(),1.35+u()*1.7,1.1+u()),p.rotation.set(.22*u(),M,.33*u()),p.updateMatrix(),l.setMatrixAt(v*22+k,p.matrix)}}l.name="D2-west-screen",l.castShadow=l.receiveShadow=!0,o.add(l);for(const[v,m]of[[-160,-24],[50,180]])s(e.lawn).quad(a(v,-35,-.12),a(m,-35,-.12),a(m,48,-.12),a(v,48,-.12));for(const[v,m]of[[-70,-2],[51,105]])s(e.lawn).quad(a(v,2),a(m,2),a(m,6.5),a(v,6.5));for(const v of[-69,103])h(e.lawn,v-1,v+1,2,14,0,.78),h(e.foliageCore,v-1,v+1,2,14,.79,2.55);for(let v=2;v<44;v++){const m=As(v);if(h(e.painted,v,v+1,6.46,6.58,0,m+.1),v>=3&&v<40){const y=k=>As(k)-.23*Oe((35.5-k)/16,0,1);Ke(s(e.lawn),[a(v,6.58,m+.04),a(v+1,6.58,As(v+1)+.04),a(v+1,9.1,y(v+1)),a(v,9.1,y(v))],0,0)}}for(const[v,m]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[y]=Ps(v,m),k=6.78,M=As(y);h(e.stucco,y-.14,y+.14,k-.14,k+.14,M-.04,M+.052);const z=(b,S,E,q)=>h(b,y-S,y+S,k-S,k+S,M+E,M+q);z(e.ironBlack,.1,0,.29),z(e.ironBlack,.049,.27,2.65),z(e.ironBlack,.17,2.65,2.72),z(e.lanternPane,.135,2.72,3.09);for(const b of[-.14,.14])for(const S of[-.14,.14])h(e.ironBlack,y+b-.013,y+b+.013,k+S-.013,k+S+.013,M+2.72,M+3.09);z(e.ironBlack,.2,3.09,3.15),z(e.ironBlack,.13,3.15,3.2)}for(const v of[-1,1]){const m=(S,E,q)=>{const[C,T]=be(S,E*v);return[C,q,T]},y=v<0?-2:2,k=m(2,1.08,.87),M=m(6.4,1.1,.94),z=a(y,6.49,.89),b=a(y,2,.87);if(v>0){const S=m(6.4,2.22,.938);Ke(s(e.lawn),[k,z,S,M],0,0)}else Ke(s(e.lawn),[b,k,M,z],0,0)}const[g,f]=ws,r=s($r());function i(v,m,y=Cr(v,m)){const[k,M]=ns(v,m);return[k,y,M]}const d=s(e.painted),w=s(Yr()),x=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let v=1;v<x.length;v++){const m=x[v-1],y=x[v],k=K1(m),M=K1(y);if(r.quadUV(i(k,m),i(M,y),i(f,y),i(f,m),[k,m],[M,y],[f,y],[f,m]),y<=3.6){const z=(b,S)=>i(b,S,.88-.001*b);w.quad(z(_n,m),z(_n,y),z(M,y),v===1?z(M,y):z(k,m))}for(const[z,b]of[[k-.1,M-.1],[f,f]]){const S=(E,q)=>i(E,q,.93);d.quad(S(z,m),S(b,y),S(b+.1,y),S(z+.1,m)),d.quad(i(z,m,0),i(b,y,0),S(b,y),S(z,m)),d.quad(S(z+.1,m),S(b+.1,y),i(b+.1,y,0),i(z+.1,m,0)),v===1&&d.quad(i(z,m,0),S(z,m),S(z+.1,m),i(z+.1,m,0)),v===x.length-1&&d.quad(S(b,y),i(b,y,0),i(b+.1,y,0),S(b+.1,y))}}Ke(s(e.lawn),[i(0,5.3,.41),i(0,10,.41),i(2.9,10,.41),i(2.9,5.3,.41)],0,0),Ke(s(e.lawn),[i(0,3.6,.83),i(0,5.3,.83),i(g-.1,5.3,.83),i(g-.1,3.6,.83)],0,0),s(e.stucco).quad(i(g,5.3),i(g,5.3,0),i(f,5.3,0),i(f,5.3)),w.quad(i(0,3.6,.88),i(0,3.6,0),i(g-.1,3.6,0),i(g-.1,3.6,.88)),w.quad(i(0,1,0),i(0,3.6,0),i(0,3.6,.88),i(0,1,.88));for(const[v,m]of n){const y=new U0(m.build(),v);y.name="D2-"+v.name,y.receiveShadow=!0,y.castShadow=v!==t&&m!==r,o.add(y)}return o}function t5(e,o,t,n){const s=e.outline,a=s.length;function c(v,m){return s.map(([y,k],M)=>{const z=s[(M+a-1)%a],b=s[(M+1)%a],[S,E]=ms(y-v*Math.sign(b[1]-z[1]),k+v*Math.sign(b[0]-z[0]));return[S,m,E]})}const h=e.height,u=e.wall,l=h-.052,p=c(.012,0),g=c(.012,h-.04),f=c(0,h-.04),r=c(0,h),i=c(u,h),d=c(u,l);function w(v,m,y){for(let k=0;k<a;k++){const M=(k+1)%a;v.quad(m[k],y[k],y[M],m[M])}}w(o,p,g),w(t,g,f),w(t,f,r),w(t,r,i),w(o,i,d);function x(v,m,y){const k=m.map(M=>v.vertex(M,[0,y,0],M[0],M[2]));for(const[M,z,b]of v1.triangulateShape(m.map(([S,,E])=>new De(S,E)),[]))v.tri(k[M],k[y>0?b:z],k[y>0?z:b])}return x(n,d,1),x(o,p,-1),l}function e5(e,o,t,n){const{width:s,bottom:a,height:c,projection:h,bars:u,mid:l,frame:p}=e;function g(d,w,x,v,m,y,k){const M=(z,b)=>{const[S,E]=et(p,l+z,-b);return[S,k,E]};Ke(d,[M(w,m),M(w,v),M(x,v),M(x,m)],k-y)}const f=s/2,r=h,i=a+c;g(n,-f-.07,f+.07,0,r+.035,a-.055,a),g(o,-f,f,0,.038,a,i);for(const d of[-f,0,f])g(o,d-.025,d+.025,.038,.073,a,i);for(let d=a+.045;d<i-.05;d+=.088)for(const w of[-1,1]){const x=w*f/2;g(o,x-f/2+.028,x+f/2-.028,.038,.06,d,d+.078)}for(let d=0;d<u;d++){const w=-f+d*s/(u-1);g(t,w-.012,w+.012,r-.012,r+.012,a,i)}for(const d of[-1,1]){const w=d*f;g(t,w-.012,w+.012,r/2-.012,r/2+.012,a,i);for(const x of[a+.04,a+.48,i-.1])g(t,w-.016,w+.016,.065,r-.012,x,x+.03)}for(const d of[a+.04,a+.48,i-.1])g(t,-f-.025,f+.025,r+.012,r+.04,d,d+.03)}function o5(e,o){const t=new fo;t.name="MP2";const n=new Map;function s(p){return n.has(p)||n.set(p,new L0),n.get(p)}const a=new L0,c=s("bark");function h(p,g,f,r,i,d,w){const x=new Q(Math.cos(g),0,Math.sin(g)),v=new Q(-x.z,0,x.x);a.seed=w;const m=(y,k)=>ge(p.clone().addScaledVector(x,f*y).addScaledVector(v,r*k).add(new Q(0,i*y-d*y*y-.26*r*Math.abs(k),0)));for(const y of[-1,1])a.quad(m(0,0),m(.48,0),m(.48,y),m(0,y*.03)),a.quad(m(.48,0),m(1,0),m(1,y*.035),m(.48,y))}for(const p of M2){const g=t5(p,s("stucco"),s("coping"),s("soilMound")),f=p.planting;for(let r=0,i=f.along[0];i<=f.along[1]+1e-6;i+=f.spacing,r++){const d=a0(Bs(p.id+"-"+r)),[w,x]=ms(i,f.across),v=new Q(w,g-.009,x);if(f.kind==="mixed"&&r%2)for(let m=0;m<30;m++)h(v,m*2.4,.09+.16*d(),.012+.015*d(),.34+.37*d(),.075+.22*d(),.35+.35*d());else{const m=da(d,o,(k,M,z,b,S)=>zt(c,k,M,z,b,S),h),y=f.scale*(p.id==="south-lane-right-far-bed"&&r===0?.42:.68);m.shrub(v,d()*6.28,f.scale*f.heightScale*(.93+.16*d()),y)}}}for(const p of Tr)e5(p,s("timberDark"),s("ironBlack"),s("terracotta"));const u=T0({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});u.side=Wo;function l(p,g,f){const r=new U0(g.build(),f);r.name="MP2-"+p,r.castShadow=r.receiveShadow=!0,t.add(r)}l("leaves",a,u);for(const[p,g]of n)l(p,g,e[p]);return t.userData.dispose=()=>{t.removeFromParent();for(const p of t.children)p instanceof U0&&p.geometry.dispose();u.dispose()},t}const Ln={path:{points:[[-138,85.3],[-134.6,84.9],[-132,84.4],[-129,83.85],[-126.4,83.5],[-123.5,83.75],[-120.6,84.3],[-118.3,84.85]],width:1.6},sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[{paving:"terracotta",ring:[[.9,-.2],[12.3,-.2],[12.3,3],[.9,3]]}],lawns:[[[.9,3],[12.3,3],[12.6,.4],[17.2,5.8],[17.6,11.6],[11,7.3],[1.6,3.25]]],walls:[{points:[[1.4,4.33],[4,5.5],[7,6.85],[10.5,8.42]],height:.5,thickness:.18}],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[11.8,-.8],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"inferred",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["/map/ground.jpg"],trust:"Seen only on the aerial (Esri World Imagery): pale paving against the houses and green in front, behind the photographed hedge. Its paving and edges are inferred, so no furniture is drawn.",level:.02,patios:[{paving:"terracotta",ring:[[.6,-.2],[8.3,-.2],[8.3,2.8],[.6,2.8]]}],lawns:[[[.6,2.8],[6.5,2.8],[6.5,6.4],[5.7,7],[.4,4.5]]],walls:[],hedges:[],trees:[],furniture:[]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front gardens of the south row",confidence:"inferred",front:[[-116.64,101.87],[-124.08,106.29]],evidence:["/map/ground.jpg"],trust:"Seen only on the aerial, mostly in shade: green between the photographed hedge and the houses, with a narrow paved strip assumed at the doors.",level:.02,patios:[{paving:"terracotta",ring:[[.4,-.2],[7.8,-.2],[7.8,1.7],[.4,1.7]]}],lawns:[[[-1.6,1.8],[7.8,1.8],[7.4,6],[-1.7,6.5]]],walls:[],hedges:[],trees:[],furniture:[]}]};function wc(e){const[[o,t],[n,s]]=e.front,a=Math.hypot(n-o,s-t),c=(n-o)/a,h=(s-t)/a;return([u,l])=>[o+c*u-h*l,t+h*u+c*l]}const s5=Ln.sides.flatMap(e=>{const o=wc(e);return e.hedges.map(t=>({from:o(t.from),to:o(t.to),height:t.height+e.level,depth:t.depth}))}),n5=Ln.sides.flatMap(e=>{const o=wc(e);return e.trees.map(t=>({...t,at:o(t.at)}))}),e1=Ln.path.points,a5=(e,o)=>Go(e,o,e1)<Ln.path.width/2-.12;function c5(e){const o=new fo;o.name="MP1-patios";const t=new L0,n=new L0,s=new L0,a=new L0,c=new L0,h=new L0,u=new L0,l=i=>e1.map(([d,w],x)=>{const[v,m]=e1[Math.max(0,x-1)],[y,k]=e1[Math.min(e1.length-1,x+1)],M=Math.hypot(y-v,k-m);return[d-(k-m)/M*i,w+(y-v)/M*i]});n.horizontal([...l(Ln.path.width/2),...l(-1.6/2).reverse()],.014);for(const i of Ln.sides){const d=wc(i),w=i.level;for(const x of i.patios){const v=x.ring.map(d);(x.paving==="stone"?n:t).horizontal(v,w),w>.1&&v.forEach(([m,y],k)=>{const[M,z]=v[(k+1)%v.length];a.quad([m,0,y],[m,w,y],[M,w,z],[M,0,z]),a.quad([M,0,z],[M,w,z],[m,w,y],[m,0,y])})}for(const x of i.lawns)s.horizontal(x.map(d),w-.008);for(const x of i.walls){const v=x.points.map(d),m=x.thickness/2;Wn(a,v.map(([y,k],M)=>{const[z,b]=v[Math.max(0,M-1)],[S,E]=v[Math.min(v.length-1,M+1)],q=Math.hypot(S-z,E-b),C=-(E-b)/q*m,T=(S-z)/q*m;return{left:[y-C,k-T],right:[y+C,k+T],base:0,top:x.height}}))}for(const x of i.furniture){const[v,m]=d(x.at),[y,k]=d([x.at[0]+1,x.at[1]]);p(x,v,w,m,Math.atan2(k-m,y-v)+(x.turn??0))}}function p(i,d,w,x,v){const m=Math.cos(v),y=Math.sin(v),k=(b,S)=>[d+m*b-y*S,x+y*b+m*S],M=(b,S,E)=>{const[q,C]=k(b,S);return new Q(q,w+E,C)},z=(b,S,E,q,C,T,A,I=0)=>b.obox(...k(S,E),Math.cos(v+I),Math.sin(v+I),q,C,w+T,w+A);if(i.kind==="table"){z(u,0,0,1.3,.8,.71,.745);for(const S of[-.57,.57])for(const E of[-.33,.33])z(h,S,E,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,i.chairs).forEach(([S,E,q])=>{const C=Math.cos(q);z(u,S,E,.45,.42,.42,.45);for(const T of[-.21,.21])z(h,S+T,E+.19*C,.035,.035,0,.42),z(h,S+T,E-.2*C,.035,.035,0,.88),z(h,S+T,E,.045,.42,.62,.65);for(const T of[.58,.7,.8])z(u,S,E-.2*C,.4,.022,T,T+.075)})}else if(i.kind==="recliner"){c.seed=.3;const b=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let S=1;S<b.length;S++){const[E,q]=b[S-1],[C,T]=b[S],A=[M(E,-.24,q),M(E,.24,q),M(C,.24,T),M(C,-.24,T)].map(I=>[I.x,I.y,I.z]);c.quad(A[0],A[1],A[2],A[3]),c.quad(A[3],A[2],A[1],A[0]);for(const I of[-.26,.26])zt(h,M(E,I,q),M(C,I,T),.014)}for(const S of[-.28,.28])zt(h,M(-.42,S,.01),M(.3,S,.62),.014),zt(h,M(.4,S,.01),M(-.4,S,.62),.014),zt(h,M(-.42,S,.63),M(.32,S,.63),.02)}else if(i.kind==="parasol"){c.seed=i.color==="dark"?0:i.color==="cream"?.7:1;const b=8,S=2.62;z(h,0,0,.42,.42,0,.07),zt(u,M(0,0,.05),M(0,0,S+.06),.021);const E=(C,T)=>Array.from({length:b+1},(A,I)=>{const G=M(Math.cos(I*2*Math.PI/b)*C,Math.sin(I*2*Math.PI/b)*C,T);return[G.x,G.y,G.z]}),q=i.closed?[E(.03,S),E(.1,2.2),E(.14,1.45),E(.07,1.3)]:[E(.03,S),E(1.4,2.12),E(1.4,1.98)];for(let C=1;C<q.length;C++)for(let T=0;T<b;T++){const[A,I,G,L]=[q[C-1][T],q[C-1][T+1],q[C][T+1],q[C][T]];c.quad(A,I,G,L),c.quad(L,G,I,A)}if(!i.closed)for(let C=0;C<b;C++){const[T,A,I]=q[1][C];zt(u,M(0,0,1.95),new Q(T,A-.02,I).lerp(M(0,0,S-.04),.45),.009)}}}const g=T0({key:"patio-stone",surface:`${yr}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),f=T0({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed); s.rough=.9;
  return s;
}`}),r=(i,d,w,x=!0)=>{if(!d.idx.length)return;const v=new U0(d.build(),w);v.name="MP1-patio-"+i,v.castShadow=x,v.receiveShadow=!0,o.add(v)};return r("tiles",t,e.terracotta,!1),r("stone",n,g,!1),r("lawns",s,e.lawn,!1),r("walls",a,e.painted),r("cloth",c,f),r("frames",h,e.lounger),r("wood",u,e.timber),o}const Qa=.026,si=46,Ds=si*Qa/2;function r5(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const n=t.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new ra(t);s.colorSpace=lc;const a=ea(s,new z0(.95,.94,.89),"W1-letters"),c=[],h=[],u=[];let l=13.21,p=0;for(const r of"CALLE DE MIGUEL"){if(r===" "){l-=.09;continue}n.fillText(r,(p+.5)*116,149,88),o("ironBlack",l-.04,l+.04,.97,.991,1.976,2.15);for(const[d,w]of[[0,1],[1,1],[0,0],[1,0]])c.push(...ge(D0(l+(.5-d)*.079,.968,2.063+(w-.5)*.167))),h.push((p+d)*116/1536,w);const i=p*4;u.push(i,i+2,i+1,i+2,i+3,i+1),l-=.085,p++}const g=new Ro;g.setAttribute("position",new we(c,3)),g.setAttribute("uv",new we(h,2)),g.setAttribute("aSeed",new we(new Array(c.length/3).fill(0),1)),g.setIndex(u),g.computeVertexNormals(),a.side=Wo;const f=new U0(g,a);f.name="W1-sign",f.receiveShadow=!0,e.add(f)}function i5(e,o,t,n){const s=t("ironBlack"),a=t("ironGreen");function c(l,p,g,f){const r=f/2;o("lanternPane",l-r*.82,l+r*.82,p-r*.82,p+r*.82,g,g+f*1.32);for(const d of[-1,1])for(const w of[-1,1]){const x=D0(l+d*r*.78,p+w*r*.78,g),v=D0(l+d*r,p+w*r,g+f*1.35);zt(s,x,v,.01),zt(s,v,D0(l,p,g+f*1.87),.018)}o("ironBlack",l-r*.86,l+r*.86,p-r*.86,p+r*.86,g-.014,g+.014),o("ironBlack",l-r*1.15,l+r*1.15,p-r*1.15,p+r*1.15,g+f*1.31,g+f*1.36);const i=(d,w,x)=>ge(D0(l+(d===0||d===3?-w:w),p+(d<2?-w:w),g+f*x));for(let d=0;d<4;d++){const w=(d+1)%4;s.quad(i(w,r*1.15,1.36),i(d,r*1.15,1.36),i(d,.018,1.86),i(w,.018,1.86))}zt(s,D0(l,p,g+f*1.72),D0(l,p,g+f*2.07),.035,.012)}function h(l,p,g,f,r){const i=l-g/2,d=l+g/2;o("painted",i-.055,d+.055,p-.19,p+.08,f-.19,f),o("terracotta",i-.05,d+.05,p-.205,p+.12,f,f+.032),o("painted",i-.07,d+.07,p-.18,p+.08,r,r+.085),o("painted",i-.105,d+.105,p-.21,p+.04,r+.085,r+.14);const w=Math.round(g/.109);for(let x=0;x<=w;x++){const v=i+x*g/w;o("ironGreen",v-.009,v+.009,p-.169,p-.15,f+.03,r)}for(const x of[f+.08,f+.48,f+.56,r-.55,r-.47,r-.04]){o("ironGreen",i-.012,d+.012,p-.178,p-.153,x,x+.021);for(const v of[i,d])o("ironGreen",v-.011,v+.011,p-.16,p+.06,x,x+.021)}}n.forEach(({s:l,face:p,width:g,sill:f,head:r},i)=>{if(i)for(const w of[-1,1]){const x=l+w*g*.25;o("timberBench",x-g*.245,x+g*.245,p+.077,p+.122,f,r);for(const v of[-1,1]){const m=x+v*(g*.25-.032);o("timberDark",m-.029,m+.029,p+.047,p+.079,f,r)}for(let v=f+.09;v<r-.05;v+=.055)o("timberDark",x-g*.25+.061,x+g*.25-.061,p+.064,p+.08,v,v+.043)}if(!i){o("timberBench",l-.405,l+.405,p+.092,p+.122,f,r),o("timber",l-.322,l+.322,p+.07,p+.092,f+.092,r-.1),o("timberBench",l-.295,l+.295,p+.062,p+.07,f+.123,r-.128);for(const x of[-1,1]){const v=l+x*.37;o("timberDark",v-.036,v+.036,p+.035,p+.1,f,r)}for(let x=0;x<48;x++){const v=l-.48+x*.02;o("painted",v,v+.02,p-.064,p+.014,f-.15-.045*Math.sin(Math.PI*(x%12)/12),f)}o("terracotta",l-.5,l+.5,p-.052,p+.119,f-.044,f+.011);for(const x of[-1,1]){const v=l+x*(g/2+.055);o("painted",v-.055,v+.055,p-.047,p+.02,f-.14,r+.043)}const w=[[l-Ds,r]];for(let x=0;x<si;x++){const v=x*Qa-Ds,m=l+((x+1)*Qa-Ds),y=2.59+.122*Math.cos(5.1*v);w.push([l+v,y],[m,y]),o("painted",l+v,m,.804,1.32,y-.006,y+.065),o("coping",l+v,m,.846,.99,y-.043,y-.005)}w.push([l+Ds,r]),Ka(t("stucco"),Ks,.985,1.26,w);return}o("stucco",l-g/2,l+g/2,p,p+.047,f,f+.49),o("stucco",l-g/2,l+g/2,p,p+.047,r-.23,r),o("terracotta",l-g/2,l+g/2,p-.02,p+.06,f+.49,f+.515),o("stucco",l-g/2-.035,l+g/2+.035,p-.148,p+.005,0,f-.19),o("painted",l-g/2-.05,l+g/2+.05,p-.175,p-.14,0,.756),h(l,p,g,f,r),o("timberDark",l-.48,l+.48,p-.011,p+.025,4.18,5.54),h(l,p,.96,4.18,5.54);const d=l+.99;o("ironBlack",d-.05,d+.05,p-.045,p+.02,2.42,2.86),zt(s,D0(d,p,2.56),D0(d,p-.45,2.56),.017);for(let w=0;w<22;w++){const x=v=>D0(d,p-.22+.17*Math.cos(v),2.44+.12*Math.sin(v));zt(s,x(w*.237),x((w+1)*.237),.008)}for(const w of[.093,.303]){const x=v=>D0(d,p-w+.072*Math.cos(v)*(1-v/10),2.485+.067*Math.sin(v)*(1-v/10));for(let v=0;v<20;v++)zt(s,x(.3*v),x(.3*(v+1)),.006)}c(d,p-.44,2.565,.225)}),r5(e,o);for(const[l,p,g]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",l,p,g-.032,g,3.52,3.6),o("stucco",l,p,g-.12,1.93,6.23,6.36),o("coping",l,p,g-.19,g-.12,6.29,6.36);const f=Math.ceil((p-l)/.166);for(let r=0;r<f;r++){const i=l+(r+.5)*(p-l)/f;zt(t("roof"),D0(i,g-.2,6.39),D0(i,1.95,6.54),.083,.071,10)}}zt(t("painted"),D0(19.63,1.046,.59),D0(19.63,1.046,6.28),.044);for(const l of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,l,l+.029),zt(a,D0(19.63,1.046,l),D0(19.63,1.046,l+.029),.05,.05,10);for(let l=0;l<30;l++){const p=-1.93+l*.031,g=2.02+.14*Math.sin(l*Math.PI/30);o("stucco",8.84,9.16,p,p+.031,1.97,g),o("painted",8.8,9.2,p,p+.031,g-.01,g+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),zt(a,D0(9.58,-1.88,1.05),D0(9.58,-1.88,3.58),.057,.034,10),zt(a,D0(9.58,-1.88,1.05),D0(9.58,-1.88,1.37),.14,.07,10),c(9.58,-1.88,3.57,.29);for(let l=0;l<=30;l++){const p=-.905+l*.0314;o("steel",10.046,10.152,p,p+.006,.577,.581)}for(let l=0;l<3;l++)for(let p=0;p<2;p++)o("ironBlack",10.11+l*.06,10.14+l*.06,-1.26+.11*p,-1.17+.11*p,.578,.581);function u(l,p,g,f,r,i){const d=(v,m)=>ge(D0(v,m,gn(v)+i)),w=[d(p,f),d(p,r),d(g,r),d(g,f)];t(l).quad(w[0],w[1],w[2],w[3]);const x=i<=.005?i+.001:i-.0049;for(let v=0;v<4;v++){const m=w[v],y=w[(v+1)%4];t(l).quad([m[0],m[1]-x,m[2]],[y[0],y[1]-x,y[2]],y,m)}}u("ironBlack",8.51,8.89,-.514,-.124,.003),u("pot",8.52,8.88,-.503,-.137,.005);for(let l=0;l<19;l++)u("terracotta",8.535+.018*l,8.539+.018*l,-.49,-.15,.006);u("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[l,p,g,f]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const r=p-f/2,i=p+f/2,d=l-g/2,w=l+g/2;if(u("ironBlack",d,w,r,i,.003),u(l<15?"coping":"ironGreen",d+.012,w-.012,r+.012,i-.012,.005),l>15){for(let x=r+.025;x<i-.018;x+=.016)u("ironBlack",d+.018,w-.018,x,x+.005,.0065);if(l<29)for(let x=d+.025;x<w-.018;x+=.022)u("ironBlack",x,x+.004,r+.018,i-.018,.0075);for(const x of[-.019,.019])u("ironBlack",l-.01,l+.01,p+x-.015,p+x+.015,.009)}else u("ironBlack",l-.013,l+.013,p-.011,p+.011,.007)}}const sr=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function l5(e,o){const t=new fo;t.name="W1";const n=new Map;function s(i){return n.has(i)||n.set(i,new L0),n.get(i)}const a=(i,d,w)=>{const[x,v]=i===la?dc(d):be(i,d);return[x,w,v]},c=(i,d,w,x,v,m,y)=>{if(i==="coping"){Ke(s(i),[a(d,x,y),a(d,v,y),a(w,v,y),a(w,x,y)],y-m);return}const[k,M]=be((d+w)/2,(x+v)/2);m>0&&s(i).quad(a(d,x,m),a(w,x,m),a(w,v,m),a(d,v,m)),s(i).obox(k,M,Ks.ax,Ks.az,w-d,v-x,m,y)};function h(i,d,w,x=!0){const v=new U0(d.build(),w);v.name=i,v.receiveShadow=!0,v.castShadow=x,t.add(v)}const u=new L0;for(let i=1;i<Pn.length;i++){const[d,w]=Pn[i-1],[x,v]=Pn[i],m=i===4?1.12:1.03;u.quad(a(d,-m,w),a(d,m,w),a(x,m,v),a(x,-m,v));for(const y of[-1,1]){if(y<0&&d===10.1)continue;const k=m*y,M=[a(d,k,0),a(x,k,0),a(x,k,v),a(d,k,w)];y<0&&M.reverse(),s("stucco").quad(M[0],M[1],M[2],M[3])}}const l=s("stucco");u.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),l.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function p(i,d,w,x){l.quad(a(i,d,0),a(i,w,0),a(i,w,x),a(i,d,x))}p(2,-1.03,1.03,.85),p(11.5,-1.12,-1.5,.57),p(11.5,1.03,1.12,.57),h("W1-paving",u,o,!1),c("stucco",6.4,10.09,1,1.1,0,.98),c("lawn",6.4,9.99,1.1,2.22,0,.938),c("painted",9.99,10.09,1.1,2.22,0,.98),c("stucco",6.4,9.12,-2.38,-1.01,0,1.05),c("stucco",9.12,10.1,-1.11,-1.01,0,1.055),c("stucco",10,10.1,-2.38,-1.11,0,1.055),c("lawn",9.12,10,-2.38,-1.11,0,1.018),c("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),c("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),c("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),c("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),c("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const i of[-1,1]){const d=i<0?-1.08:.99,w=d+.09,x=s("painted"),v=gn(2)+.023,m=gn(6.4)+.023;x.quad(a(2,d,v),a(2,w,v),a(6.4,w,m),a(6.4,d,m));for(const[y,k,M]of[[2,6.4,w],[6.4,2,d]])x.quad(a(y,M,0),a(k,M,0),a(k,M,gn(k)+.023),a(y,M,gn(y)+.023));x.quad(a(2,d,0),a(2,w,0),a(2,w,v),a(2,d,v)),x.quad(a(6.4,w,0),a(6.4,d,0),a(6.4,d,m),a(6.4,w,m))}c("ironBlack",10.045,10.155,-.91,.045,.565,.578),c("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),c("stucco",11.5,13.5,-2.11,-1.89,0,2.3),c("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const g=(i,d,w,x)=>({left:be(i,d),right:be(i,w),base:0,top:x});Wn(s("painted"),[g(11.5,-.99,-.91,.707),g(24.95,-.99,-.91,.707),g(25.78,-.878,-.758,.8)]),Wn(s("soil"),[g(11.5,-1.9,-.94,.69),g(24.95,-1.9,-.94,.69),g(25.78,-1.9,-.82,.69),g(29.65,-1.9,-.82,.69)]),c("painted",11.49,11.6,-1.89,-.99,0,.707),c("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),c("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),c("coping",11.49,11.75,.96,3.31,2.49,2.535),c("coping",11.75,13.652,.96,1.29,2.49,2.535),c("coping",14.848,15.42,.96,1.29,2.49,2.535);function f(i,d,w,x){const{s:v,face:m,width:y,sill:k,head:M}=sr[i],z=v-y/2,b=v+y/2,S=i===0?1.26:1.91;i===0?Ka(s("stucco"),Ks,m,S,[[d,0],[w,0],[w,x],[v+Ds,x],[v+Ds,M],[b,M],[b,k],[z,k],[z,M],[v-Ds,M],[v-Ds,x],[d,x]]):Ka(s("stucco"),Ks,m,S,[[d,0],[w,0],[w,x],[d,x]],[[[z,k],[b,k],[b,M],[z,M]]]),c("timberDark",z,b,m+.12,m+.18,k,M),i&&c("painted",d,w,m-.05,m,0,.81)}f(0,11.52,15.42,2.49),f(1,15.42,19.72,6.26),f(2,19.72,25.65,6.26),c("stucco",11.52,11.72,1.26,3.28,0,2.49);const r=new U0(new So(.48,1.05,Cs.soil,20),e.soilMound);r.name="W1-Musa-bed",r.position.set(Cs.x,Cs.soil/2,Cs.z),r.receiveShadow=!0,t.add(r),i5(t,c,s,sr),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(i=>{var d;i instanceof U0&&(i.geometry.dispose(),(i.name.startsWith("banana-")||i.name==="W1-sign")&&((d=i.material.map)==null||d.dispose(),i.material.dispose()))})};for(const[i,d]of n)h("W1-"+i,d,e[i]);return t}const Vs=.051;function h5(e){const o=new fo;o.name="Eva-steps",o.position.set(To.ox,0,To.oz),o.rotation.y=Math.atan2(-To.az,To.ax);const t=new L0,n=new L0,[s,a]=ne.across;ne.risers.forEach((u,l)=>{const p=ne.risers[l+1]??ne.end,g=.5*(l+1)/ne.risers.length,f=g-Vs;t.box(u,0,s,p,f,a),n.box(u,f,s,u+Vs,g,a),n.quad([u+Vs,f,s],[u+Vs,g,s],[p,g,s],[p,f,s]),n.quad([p,f,a],[p,g,a],[u+Vs,g,a],[u+Vs,f,a]),n.quad([p,f,s],[p,g,s],[p,g,a],[p,f,a])});function c(u,l,p){const g=(d,w)=>t.vertex([d,w,u],[0,0,p],d,w),f=g(0,0),r=g(l,0),i=g(l,.5*l/ne.end);t.tri(f,p>0?r:i,p>0?i:r)}c(-.64,ne.end,-1),c(s,ne.risers[0],1);for(const[u,l]of[[-1.05,-.64],[a,1.05]])t.quad([ne.end,0,u],[ne.end,0,l],[ne.end,.5,l],[ne.end,.5,u]);const h=T0({key:"eva-stone",surface:`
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
}`});for(const u of[new U0(t.build(),e.painted),new U0(n.build(),h)])u.name=u.material===h?"Eva-stone":"Eva-risers",u.castShadow=u.receiveShadow=!0,o.add(u);return o}const sa=Fa.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),f5="elena-south-lawn-west-wall",Us=(e,o)=>Q0(e,[o[0]-e[0],o[1]-e[1]]),N1=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function zs(e){return(o,t,n,s,a,c,h)=>{const[u,l]=et(e,(t+n)/2,(s+a)/2);o.obox(u,l,e.ax,e.az,Math.abs(n-t),Math.abs(a-s),c,h)}}function Ga(e,o,t,n){for(let s=1;s<o.length;s++){const a=o[s-1],c=o[s];zs(Us(a,c))(e,-.012,N1(a,c)+.012,-t/2,t/2,0,n)}}function Ra(e,o,t,n,s=!1,a=!1,c){const h=t/2,u=Math.min(.02,h*.68),l=o.map(([r,i])=>new De(r,i)),p=[],g=(r,i,d=0)=>{const w=[];c!==void 0&&(d=Math.max(d,c-n));const x=(v,m,y,k)=>w.push(e.vertex([r.x-i.y*v,m>0?m+d:0,r.y+i.x*v],[-i.y*y,k,i.x*y],v,m));x(-h,0,-1,0);for(const v of[-1,1])for(let m=0;m<=5;m++){const y=(v<0?m:5-m)*Math.PI/10;x(v*(h-u+u*Math.cos(y)),n-u+u*Math.sin(y),v*Math.cos(y),Math.sin(y))}x(h,0,1,0),p.push(w)},f=l.length;l.forEach((r,i)=>{const d=r.clone().sub(l[(i+f-1)%f]).normalize(),w=l[(i+1)%f].clone().sub(r).normalize();if(!s&&(i===0||i===f-1)){if(g(r,i===0?w:d,a&&i===0?J0:0),a&&i===0){const k=x0(B0,r.x,r.y)[0],M=w.x*B0.ax+w.y*B0.az;g(r.clone().addScaledVector(w,(oo-k)/M),w,J0)}return}const x=Math.atan2(d.cross(w),d.dot(w));if(Math.abs(x)<.001){g(r,w);return}const v=h+.006,m=r.clone().addScaledVector(d,-v*Math.tan(Math.abs(x)/2)),y=m.clone().addScaledVector(new De(-d.y,d.x),Math.sign(x)*v);for(let k=0;k<=10;k++){const M=x*k/10,z=m.clone().rotateAround(y,M),b=a&&i===1?J0*x0(B0,z.x,z.y)[0]/oo:0;g(z,new De(Math.cos(d.angle()+M),Math.sin(d.angle()+M)),b)}}),s&&p.push(p[0]);for(let r=1;r<p.length;r++){const i=p[r-1],d=p[r];for(let w=1;w<i.length;w++)e.tri(i[w-1],i[w],d[w]),e.tri(i[w-1],d[w],d[w-1])}if(!s)for(const r of[p[0].slice().reverse(),p[p.length-1]]){const i=r.map(x=>e.pos.slice(x*3,x*3+3)),d=new Q().subVectors(new Q(...i[1]),new Q(...i[0])).cross(new Q().subVectors(new Q(...i[i.length-1]),new Q(...i[0]))).normalize(),w=i.map(x=>e.vertex(x,[d.x,d.y,d.z],0,x[1]));for(let x=2;x<w.length;x++)e.tri(w[0],w[x-1],w[x])}}function d5(e){const{s:o,o:t}=Es.lamp,n=(a,c)=>et(We,o+a,t+c),s=(a,c,h=16,u=[0,0])=>{const l=c.map(([g,f])=>Array.from({length:h},(r,i)=>{const d=.081+(g-2.802)*.045/.333,w=(i+.5)*2*Math.PI/h,x=h===4?Math.SQRT2:1,[v,m]=n(f*x*Math.cos(w)+u[0]*d,f*x*Math.sin(w)+u[1]*d);return[v,g,m]})),p=(g,f)=>a.horizontal(l[g].map(([r,,i])=>[r,i]),c[g][0],f);p(0,!1);for(let g=1;g<l.length;g++)for(let f=0;f<h;f++){const r=(f+1)%h;a.quad(l[g-1][f],l[g][f],l[g][r],l[g-1][r])}p(l.length-1,!0)};s(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(e.glass,[[2.802,.081],[3.135,.126]],4);for(const a of[-1,1])for(const c of[-1,1])s(e.ironB,[[2.797,.008],[3.14,.009]],4,[a,c]);s(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function u5(e,o,t,n,s){const a=new L0;for(const ft of sa)a.horizontal(ft,.098);const c=new U0(a.build(),o.lawn);c.name="elena-junction-lawns",c.receiveShadow=!0,t.add(c);const h=new L0;for(const ft of Fa.borders){const jt=ft.id==="cervantes-elena-lawn-1-curb",Zt=jt?[sa[0][3],...ft.points]:ft.points;Ra(h,Zt,.106,.145,!1,jt)}const u=Fa.regions.find(ft=>ft.id==="cervantes-lawn-door-path");e.terra.horizontal(u.ring,.006);for(const ft of sn.planters)Ra(h,ft.ring,ft.wall,ft.height,!0);const l=Q0(Ce.origin,Ce.along),p=Ce.steps[0],[g,f]=x0(B0,...et(l,p.width/2+.07,p.back)),r=.235,i=(Ce.bed.height-r)*oo/J0;Ra(h,[[5.02,.85],[i,.85],[g,.85],[g,f]].map(([ft,jt])=>et(B0,ft,jt)),.14,r,!1,!0,Ce.bed.height);const w=new U0(h.build(),o.lawnLime);w.name="elena-lawn-lime",w.receiveShadow=w.castShadow=!0,t.add(w);const x=(ft,jt,Zt,g0,p0)=>{const G0=zs(ft),R0=jt-Zt/2,r0=jt+Zt/2,Nt=Math.sign(p0);for(let lt=0;lt<10;lt++){const N=R0+Zt*lt/10;G0(e.timberDark,N,N+Zt/10-.004,p0,p0+Nt*.033,.07,g0)}for(const lt of[R0-.09,r0])G0(e.painted,lt,lt+.09,p0,p0+Nt*.085,0,g0+.12);G0(e.painted,R0-.1,r0+.1,p0,p0+Nt*.12,g0,g0+.12),G0(e.terra,R0-.04,r0+.04,p0,p0+Nt*.2,0,.1),G0(e.ironB,r0-.17,r0-.08,p0+Nt*.03,p0+Nt*.094,1,1.046)};for(const ft of U1.walls.filter(jt=>jt.id.startsWith("elena-south-")))for(let jt=1;jt<ft.points.length;jt++){const Zt=ft.points[jt-1],g0=ft.points[jt],p0=Us(Zt,g0),G0=N1(Zt,g0),R0=ft.thickness/2,r0=zs(p0),Nt=ft.id==="elena-south-mouth-patio-wall"&&jt===1,lt=Nt?.765:0,N=Nt?.142:0;if(Nt&&r0(e.painted,0,G0,-R0,R0,0,N),r0(e.painted,lt,G0,-R0,R0,N,ft.height),r0(e.painted,lt-.025,G0+.025,-R0-.03,R0+.03,ft.height,ft.height+.065),Nt){const Y=R0+.03;e.painted.horizontal([et(p0,lt-.025,-Y),et(p0,G0+.025,-Y),et(p0,G0+.025,Y),et(p0,lt-.025,Y)],ft.height,!1)}for(const Y of ft.doors){const[at]=x0(p0,Y.at[0],Y.at[1]);at>0&&at<G0&&x(p0,at,Y.width,Y.height,-R0)}for(const Y of Es.climbers.filter(at=>at.wall===ft.id&&at.segment===jt-1)){const at=Y.side==="west"?1:-1;s.push({p:et(p0,Y.from,at*R0),q:et(p0,Y.to,at*R0),n:[at*p0.cx,at*p0.cz],top:Y.height+.24,base:Y.height*.46})}if(ft.id===f5&&jt===1){const Y=Es.sign;[...Y.plaques].reverse().forEach((at,dt)=>{const[St,bt]=et(p0,Y.from+Y.plaqueWidth/2+dt*(Y.plaqueWidth+Y.gap),-R0);n.push({x:St,z:bt,y:Y.y,nx:-p0.cx,nz:-p0.cz,text:at,w:Y.plaqueWidth,h:Y.plaqueHeight,darkTiles:!0})})}}for(const ft of Es.facade){const jt=zs(Us(ft.face[0],ft.face[1]));for(const Zt of ft.boxes)jt(e.painted,Zt.along[0],Zt.along[1],-Zt.out[1],-Zt.out[0],Zt.y[0],Zt.y[1])}const v=sn.planters.find(ft=>ft.id==="elena-south-east-bed-mouth");e.coir.horizontal(v.ring,.108),d5(e);const{wall:m,pergola:y,steps:k}=ss,[M,z]=m.points,b=Us(M,z);Ga(e.painted,m.points,m.thickness,m.height),Ga(e.painted,m.points,m.thickness+.05,.14),x(b,m.door.along,m.door.width,m.door.height,m.thickness/2);const[S,E]=y.points,q=Us(S,E),C=N1(S,E),T=zs(q),A=y.depth/2,I=y.width/2;for(const ft of[0,C])T(e.ironG,ft-I/2,ft+I/2,-.05,.05,0,y.height),T(e.ironG,ft-I,ft+I,-.08,.08,0,.18),T(e.painted,ft-I,ft+I,-A,A,y.height-.1,y.height+.04);const G=new Is;G.moveTo(-.1,0),G.quadraticCurveTo(C/2,.36,C+.1,0),G.lineTo(C+.1,.13),G.quadraticCurveTo(C/2,.49,-.1,.13),G.closePath();const L=new Hs(G,{depth:.094,bevelEnabled:!1,curveSegments:24});L.rotateY(-Math.atan2(q.az,q.ax));for(const ft of[-A,0,A-.094]){const jt=new U0(L,o.painted),[Zt,g0]=et(q,0,ft);jt.position.set(Zt,y.height,g0),jt.castShadow=jt.receiveShadow=!0,t.add(jt)}for(let ft=0;ft<=12;ft++){const jt=ft/12,Zt=y.height+.105+.18*(1-(2*jt-1)**2);T(e.timberDark,jt*C-.022,jt*C+.022,-A-.06,A+.06,Zt,Zt+.05)}const D=vn.planter,_=tc;Ga(e.painted,[..._,_[0]],D.wall,D.height),e.coir.horizontal(_,D.height-.025);const F=zs(x1);F(e.painted,0,k.risers[0],-.41,.41,-.04,.005),k.risers.forEach((ft,jt)=>{const Zt=k.risers[jt+1]??k.end,g0=ds*(jt+1)/k.count;F(e.painted,ft,Zt,-.41,.41,0,g0),F(e.terra,ft+.065,Zt,-.39,.39,g0,g0+.004)});const j=zs(To),B=rs.gatewayAlong,U=rs.opening/2,ot=.51+rs.height;for(const ft of[-1,1]){j(e.painted,B-.15,B+.15,ft*U,ft*(U+rs.pierWidth),0,ot);for(let jt=0;jt<=9;jt++){const Zt=B-.95+jt*.09;j(e.ironG,Zt-.01,Zt+.01,ft*.816,ft*.842,.54,ot-.08)}for(const jt of[.54,.73,1.52,ot-.3,ot-.1])j(e.ironG,B-.97,B-.12,ft*.807,ft*.85,jt,jt+.03)}j(e.painted,B-.15,B+.15,-U-rs.pierWidth,U+rs.pierWidth,ot,ot+rs.headHeight),j(e.painted,B-.2,B+.2,-U-.33,U+.33,ot+rs.headHeight,ot+rs.headHeight+.07);const $=vn.gateway,[K,rt]=$.points,yt=Us(K,rt),vt=zs(yt),t0=Us(vn.lane.from,vn.lane.to),Jt=-x0(t0,...K)[1]/(yt.ax*t0.cx+yt.az*t0.cz),[b0,A0]=$.opening.map(ft=>Jt+ft),Rt=$.pier;vt(e.painted,0,b0,-.125,.125,0,$.height),vt(e.painted,A0,N1(K,rt),-.125,.125,0,$.height);for(const ft of[b0-Rt.width,A0])vt(e.painted,ft,ft+Rt.width,-.37/2,Rt.depth/2,0,Rt.height);vt(e.painted,b0,A0,-.125,.125,$.height,Rt.height),vt(e.painted,b0-.46,A0+.46,-.23,.23,Rt.height,Rt.height+.1);for(let ft=0;ft<14;ft++)vt(e.ironB,A0-.042,A0,.11+ft*.106,.126+ft*.106,.05,1.95);for(const ft of[.05,.88,1.92])vt(e.ironB,A0-.046,A0,.11,1.51,ft,ft+.04)}const tc=[...vn.planter.ring,...ss.cap.ring.slice(1,-1).reverse()];function p5(e){const o=q0+.3,t=q0+p1+.12,n=an/2+.04;for(const{side:s,bays:a}of Gn){const c=(h,u,l,p,g,f,r)=>{const[i,d]=et(f0,(u+l)/2,s*(p+g)/2);h.obox(i,d,f0.ax,f0.az,l-u,g-p,f,r),f>0&&h.horizontal(ve(f0,u,l,s*p,s*g),f,!1)};for(const h of a)c(e.stucco,h-n-.005,h+n+.005,o-.005,t+.005,vs-.005,5.8),c(e.stucco,h-n-.005,h+n+.005,t-.06,t+.005,0,vs);c(e.stucco,.003,1.02,o-.005,q0+1.005,vs-.005,5.76),c(e.painted,-.32,.035,q0-.115,o+.018,0,.74),c(e.painted,-.33,.048,q0-.126,o+.028,.74,.776)}}class yo{constructor(o,t,n=!0){Xt(this,"mats",[]);Xt(this,"cols",[]);this.geo=o,this.mat=t,this.cast=n}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new ic(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)t.setMatrixAt(n,this.mats[n]),t.setColorAt(n,this.cols[n]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function _1(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],n=[],s=[];for(const[h,u]of o)t.push(h,u,-Math.abs(h)*.35),n.push(h/e+.5,u),s.push(0,0,1);const a=[];for(let h=1;h<o.length-1;h++)a.push(0,h,h+1);const c=new Ro;return c.setAttribute("position",new we(t,3)),c.setAttribute("normal",new we(s,3)),c.setAttribute("uv",new we(n,2)),c.setIndex(a),c.computeVertexNormals(),c}function Wa(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],n=[],s=[];for(const[h,u]of t)n.push(h,u,-Math.abs(h)*o-u*u*.12),s.push(h/e+.5,u);const a=[];for(let h=1;h<t.length-1;h++)a.push(0,h,h+1);const c=new Ro;return c.setAttribute("position",new we(n,3)),c.setAttribute("uv",new we(s,2)),c.setIndex(a),c.computeVertexNormals(),c}function La(e=3){const o=[],t=[],n=[];for(let a=0;a<e;a++){const c=a/e*Math.PI*2,h=o.length/3,u=[[0,0,0]];for(let l=0;l<=6;l++){const p=(l/6-.5)*1.6,g=1-Math.abs(p)*.3,f=c+p*.55;u.push([Math.cos(f)*g,Math.sin(f)*g,.25+Math.abs(p)*.1])}for(const l of u)o.push(l[0],l[2],l[1]),t.push(.5+l[0]*.5,.5+l[1]*.5);for(let l=1;l<u.length-1;l++)n.push(h,h+l,h+l+1)}const s=new Ro;return s.setAttribute("position",new we(o,3)),s.setAttribute("uv",new we(t,2)),s.setIndex(n),s.computeVertexNormals(),s}function m5(e=22,o=.75){const t=[],n=[],s=[],c=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(c,c+1,c+2,c,c+2,c+3);for(let u=0;u<e;u++){const l=(u/(e-1)-.5)*Math.PI*1.25,p=Math.sin(l),g=Math.cos(l),f=o*(.94+.06*Math.cos(8.4*u)),r=t.length/3,i=w=>-w*w*(.14+.04*Math.sin(4*u))*(.6+Math.abs(l)),d=4;for(let w=0;w<=d;w++){const x=w/d,v=x*f,m=[.003,.021,.018,.014,.004][w],y=p*v,k=.55+g*v,M=i(x)+Math.abs(p)*.05*x;t.push(y-g*m,k+p*m,M,y,k,M+m*.52,y+g*m,k-p*m,M-m*.15),n.push(0,x,.5,x,1,x)}for(let w=0;w<d;w++)for(let x=0;x<2;x++){const v=r+w*3+x;s.push(v,v+1,v+4,v,v+4,v+3)}}const h=new Ro;return h.setAttribute("position",new we(t,3)),h.setAttribute("uv",new we(n,2)),h.setIndex(s),h.computeVertexNormals(),h}function v5(e=2.6,o=34){const t=[],n=[],s=[],a=l=>new Q(0,e*(.42*Math.sin(l*Math.PI*.62)-.3*l*l),-l*e),c=l=>a(Math.min(1,l+.01)).sub(a(Math.max(0,l-.01))).normalize();{const p=t.length/3;for(let g=0;g<=14;g++){const f=g/14,r=a(f),i=.035*(1-f*.8);t.push(r.x-i,r.y+.01,r.z,r.x+i,r.y+.01,r.z),n.push(.45,f,.55,f)}for(let g=0;g<14;g++){const f=p+g*2;s.push(f,f+1,f+3,f,f+3,f+2)}}const h=new Q(0,1,0);for(let l=0;l<o;l++){const p=.1+l/o*.88,g=a(p),f=c(p);for(const r of[-1,1]){const i=(.7*Math.sin(Math.min(1,p*1.05+.08)*Math.PI)+.14)*(.9+.2*((l*7+(r>0?3:0))%5)/5),d=new Q(r*.78,.3-p*.35,0).addScaledVector(f,.5).normalize(),w=t.length/3,x=3;for(let v=0;v<=x;v++){const m=v/x,y=g.clone().addScaledVector(d,i*m).addScaledVector(h,-.22*i*m*m),k=.042*(1-m*.75);t.push(y.x-f.x*k,y.y-f.y*k,y.z-f.z*k,y.x+f.x*k,y.y+f.y*k+.004,y.z+f.z*k),n.push(0,m,1,m)}for(let v=0;v<x;v++){const m=w+v*2;s.push(m,m+1,m+3,m,m+3,m+2)}}}const u=new Ro;return u.setAttribute("position",new we(t,3)),u.setAttribute("uv",new we(n,2)),u.setIndex(s),u.computeVertexNormals(),u}function g5(){const e=[],o=[],t=[],n=c=>new Q(.03*Math.sin(c*5),.1*c-.3*c*c,-.5*c),s=new Q(0,1,0);for(let c=0;c<6;c++){const h=c===5?.12:c%2?1:-1,u=n(.12+c*.176),l=new Q(h*.85,.12,c===5?-1:-.55).normalize(),p=.3-.012*c,g=new Q().crossVectors(l,s).normalize();for(let f=0;f<6;f++){const r=(f+1)/6,i=u.clone().addScaledVector(l,p*r).addScaledVector(s,-.17*r*r),d=.098*(1-.45*Math.abs(r-.45));for(const w of[-1,1]){const x=g.clone().multiplyScalar(w).addScaledVector(l,.35).addScaledVector(s,-.22).normalize(),v=l.clone().multiplyScalar(d*.24),m=e.length/3,y=i.clone().addScaledVector(x,d*.5),k=i.clone().addScaledVector(x,d);for(const M of[i,y.clone().add(v),k,y.clone().sub(v)])e.push(M.x,M.y,M.z);o.push(.5,0,1,.5,.5,1,0,.5),t.push(m,m+1,m+2,m,m+2,m+3)}}}const a=new Ro;return a.setAttribute("position",new we(e,3)),a.setAttribute("uv",new we(o,2)),a.setIndex(t),a.computeVertexNormals(),a}const Ys=new Ve,Mn=new Gs,zn=new Fi,l1=new Q,Xs=new Q;function E0(e,o,t,n,s,a,c,h,u){zn.set(s,a,c,"YXZ"),Mn.setFromEuler(zn),l1.set(o,t,n),Xs.set(h,h,h),Ys.compose(l1,Mn,Xs),e.add(Ys,u)}function V0(e,o=0){return o===1?new z0(P(e,.04,.075),P(e,.12,.2),P(e,.03,.055)):o===2?new z0(P(e,.09,.15),P(e,.18,.27),P(e,.045,.08)):new z0(P(e,.05,.11),P(e,.15,.27),P(e,.03,.065))}function hs(e){return new z0(P(e,.55,.78),P(e,.015,.05),P(e,.2,.36))}function w5(e,o,t,n,s=[]){const a=new fo;a.name="foliage";const c=a0(20261212),h=new yo(_1(),e.leaves),u=new yo(_1(.55),e.leaves),l=new yo(_1(.7),e.leaves),p=new yo(La(3),e.bracts),g=new yo(La(5),e.bracts,!1),f=new yo(m5(),e.fronds),r=new yo(v5(),e.fronds),i=new yo(Wa(.16),e.fronds),d=new yo(g5(),e.leaves),w=new yo(Wa(.05,.2),e.leaves,!1),x=[],v=[],m=new yo(La(3),e.bracts,!1),y=new yo(_1(.5),e.bark,!1),k=new yo(Wa(.035,.15),e.leaves,!0),M=a0(4242),z=new L0,b=[],S=[],E=[],q=[],C=[],T=[],A=Math.max(.3,t),I=(R,W,H,O,V,J,Z,tt,gt=b)=>{const st=Math.hypot(O-R,V-W,J-H),Mt=new So(tt,Z,st,7,1,!0);Mt.translate(0,st/2,0);const Lt=new Q(O-R,V-W,J-H).normalize();Mt.applyQuaternion(new Gs().setFromUnitVectors(new Q(0,1,0),Lt)),Mt.translate(R,W,H),gt.push(Mt)},G=(R,W)=>.055*Math.sin(18*R.x+13*R.y+22*R.z+W),L=(R,W,H,O,V)=>{const J=new jo(O,O>.3?2:1),Z=J.getAttribute("position");for(let tt=0;tt<Z.count;tt++){const gt=new Q().fromBufferAttribute(Z,tt),st=1+G(gt,R);Z.setXYZ(tt,gt.x*st,gt.y*st*V,gt.z*st)}J.translate(R,W,H),x.push(J)},D=(R,W,H,O,V,J,Z=h,tt=.09,gt,st=c)=>{L(R,W,H,O*.94,.85);const Mt=Math.round(V*A);for(let Lt=0;Lt<Mt;Lt++){const Ct=st()*2-1,ut=st()*Math.PI*2,ct=O*(.79+.14*Math.cbrt(st())),pt=Math.sqrt(1-Ct*Ct)*Math.cos(ut),kt=Math.sqrt(1-Ct*Ct)*Math.sin(ut),wt=R+pt*ct,mt=W+Ct*ct*.85,Pt=H+kt*ct;if(!(mt<.02))if(gt&&st()<gt.frac)E0(gt.sc,wt,mt,Pt,st()*6,st()*6,st()*6,gt.size*P(st,.7,1.3),gt.col());else{const _t=Math.atan2(pt,kt);E0(Z,wt,mt,Pt,Math.acos(Math.max(-1,Math.min(1,Ct)))+P(st,-.5,.5),_t+P(st,-.6,.6),P(st,-.6,.6),tt*P(st,.75,1.25),V0(st,J))}}};for(const R of s){const W=R.hall?Uo([h.mats,h.cols,x]):void 0;D(R.x,R.y,R.z,R.r,Math.round(R.n*1.6),1,h,.092,R.flower==="red"?{col:()=>new z0(.72,P(c,.01,.05),.03),frac:.14,sc:g,size:.032}:void 0),W==null||W()}const _=a0(2520),F=(R,W,H,O,V,J,Z,tt)=>{const gt=h0+(O+H)/2,[st,Mt]=et(f0,R,W),Lt=h0+H+.04;I(st,h0+(R===8.25?.43:.28),Mt,st,Lt,Mt,.029,.019);for(const wt of[-1,1]){const[mt,Pt]=et(f0,R+V*wt*.45,W+J*wt*.4);I(st,Lt,Mt,mt,gt,Pt,.017,.007)}const Ct=new jo(1,4),ut=Ct.getAttribute("position"),ct=wt=>Math.sign(wt)*Math.pow(Math.abs(wt),R===8.25?.72:.51);for(let wt=0;wt<ut.count;wt++){const mt=ut.getX(wt),Pt=ut.getY(wt),_t=ut.getZ(wt),e0=Math.sin(mt*7+Pt*6+_t*5+R*W),Bt=R===8.25?1+.095*e0+.075*Math.cos(10*_t-5*mt+W)+.08*Pt:1+.047*e0,[Qt,qt]=et(f0,R+ct(mt)*V*Bt,W+Z*Pt+ct(_t)*J*Bt*(.94+.1*Pt));ut.setXYZ(wt,Qt,gt+(ct(Pt)*Bt+Z*_t*2)*(O-H)/2,qt)}Ct.computeVertexNormals(),x.push(Ct);const pt=new Q,kt=new Q;for(let wt=0;wt<tt*A;wt++){const mt=Math.floor(_()*ut.count/3)*3;pt.fromBufferAttribute(ut,mt).lerp(kt.fromBufferAttribute(ut,mt+1),_()),pt.lerp(kt.fromBufferAttribute(ut,mt+2),_()**2);const Pt=Math.atan2(pt.x-st,pt.z-Mt)+P(_,-.85,.85),_t=Math.PI/2-(pt.y-gt)*1.8+P(_,-.7,.7),e0=ee.smoothstep((pt.y-gt)/(O-H),.11,.46),Bt=V0(_,1).multiplyScalar(P(_,.55,1.22)+(pt.y-gt)*.45);R===8.25&&Bt.multiplyScalar(.57+.23*e0),Bt.multiply(new z0(.71+1.85*e0,.77+1.21*e0,.78+.24*e0)),E0(h,pt.x,pt.y,pt.z,_t,Pt,_()*6.28,P(_,.055,wt%9===0?.19:.12),Bt)}};F(8.25,-1,.49,1.36,.41,.42,-.065,1450),F(8.25,1,.47,1.16,.42,.47,.087,1450),F(9.55,-.91,.34,1.22,.72,.31,-.02,1300),F(10.08,.92,.35,1.37,.73,.37,.02,1550),F(11.15,-.93,.35,1.36,.73,.3,.015,1300),F(11.55,.94,.35,1.48,.68,.36,-.03,1500);const j=a0(2202),[B,U]=et(f0,9.66,-.94),ot=h0+1.99,[$,K]=et(f0,9.636,-.93);I($,h0+.28,K,B,ot,U,.055,.034);const rt=new wr(1,1,1,9),yt=rt.getAttribute("position");for(let R=0;R<yt.count;R++){const W=Math.floor(R/2)/9;yt.setXYZ(R,yt.getX(R)*.043*(1-W**3),.26*W-1.06*W*W,.45*(1-(1-W)**2))}rt.computeVertexNormals();const vt=new yo(rt,e.fronds),t0=a0(2519);for(let R=0;R<86;R++){const W=R%5===0,H=W?P(t0,-1.65,-1.16):P(t0,-.41,.18),O=R*2.4,V=P(t0,-.42,.42),J=W?P(t0,.39,.69):P(t0,.7,1.14),tt=-(f0.cx*Math.sin(O)+f0.cz*Math.cos(O))*(.45*Math.cos(H)-.8*Math.sin(H)),gt=(Se.hw-.97)/Math.max(.01,tt);E0(vt,B,ot,U,H,O,V,Math.min(J,gt),V0(t0,2).multiplyScalar(P(t0,.32,1.02)))}for(let R=0;R<290;R++)j();for(const R of[-1,1]){const[W,H]=et(f0,R<0?11.15:11.55,R*.94),O=h0+2.44;I(W,h0+.25,H,W,O,H,.046,.025);for(let V=0;V<8;V++){const J=V===0,Z=P(j,10,12.8),tt=R*P(j,.23,1),gt=P(j,3.24,3.61),[st,Mt]=J?et(f0,R<0?10.48:11.06,R<0?-.17:.09):et(f0,Z,tt),Lt=J?R<0?3.5:3.38:gt;I(W,O,H,st,Lt,Mt,.021,.006),D(st,Lt,Mt,P(j,.24,.43),240,2,h,.12,{col:()=>hs(j),frac:.027,sc:p,size:.054},j)}}const Jt=a0(2521);for(const R of[-1,1]){const[W,H]=et(f0,R<0?11.15:11.55,R*.94),[O,V]=et(f0,R<0?10.35:10.83,R*.17),J=h0+2.75;I(W,h0+2.44,H,O,J,V,.018,.009);for(let Z=0;Z<7;Z++){const tt=.22+.13*Z,gt=[W+(O-W)*tt,J-.31*(1-tt),H+(V-H)*tt],st=R<0?10.5:11,[Mt,Lt]=et(f0,st+P(Jt,-.32,.32),R*(.64-.79*tt+P(Jt,-.14,.14))),Ct=P(Jt,2.82,3.13);I(...gt,Mt,Ct,Lt,.008,.002);for(let ut=0;ut<56*A;ut++){const ct=P(Jt,.18,1);E0(h,gt[0]+ct*(Mt-gt[0]),gt[1]+ct*(Ct-gt[1]),gt[2]+ct*(Lt-gt[2]),P(Jt,.3,2.95),ut*2.4,Jt()*6.28,P(Jt,.068,.145),V0(Jt,2).multiplyScalar(P(Jt,.7,1.65)))}}}for(const R of[-1,1]){const W=Ne.a0+(R<0?1.7:1.1),[H,O]=et(f0,W,R*(Ne.path+.14)),V=h0+.49;I(H,h0,O,H,V,O,.032,.019);for(let J=0;J<5;J++){const[Z,tt]=et(f0,W+P(j,-.35,.35),R*P(j,.5,1.02)),gt=V+P(j,.08,R<0?.86:.49);I(H,V,O,Z,gt,tt,.014,.005),D(Z,gt,tt,P(j,.18,.32),118,2,h,.115,void 0,j)}}const b0=a0(3164),{from:A0,to:Rt}=Ze.lane,ft=Q0(Rt,[Rt[0]-A0[0],Rt[1]-A0[1]]),jt=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],Zt=[];for(const[R,[W,H,O,V]]of jt.entries()){const[J,Z]=et(ft,-W,H),tt=O+P(b0,-.04,.04);I(J,0,Z,J,tt,Z,.078,.055);const gt=R===1||R===3;if(gt){Zt.push(new Q(J,tt,Z));const st=new ji(.055,7,-Math.PI/2);b.push(st.rotateX(-Math.PI/2).translate(J,tt,Z))}for(let st=0;st<19;st++){const Mt=(st<6?.15:.66)+b0()*.61,Lt=V*P(b0,.64,1.04),Ct=V0(b0,2);gt&&Ct.multiplyScalar(st<6?.71:.52),E0(f,J,tt,Z,-Mt,2.4*st+R,.19*Math.sin(3*R+st),Lt,Ct)}}const g0=a0(28002967);for(const{x:R,y:W,z:H}of Zt){const O=g0()*Math.PI*2;for(let V=0;V<24;V++){const J=V/23,Z=1.07+1.43*J+P(g0,-.18,.18),tt=O+2.4*V+P(g0,-.24,.24),gt=P(g0,-.5,.5),st=P(g0,.33,.435),Mt=V0(g0,2).multiplyScalar(P(g0,.37,.65));Mt.r*=1+.37*J,E0(f,R,W,H,-Z,tt,gt,st,Mt)}}for(const R of[-1,1])for(const W of[1.3,2.2,4.7,5.6,6.5,7.4]){const[H,O]=et(Le,W,R*.97);for(const V of[-.23,0,.23])for(let J=0;J<32;J++)E0(i,H+V*Le.ax,.313,O+V*Le.az,-P(b0,.18,1.35),2.4*J,0,P(b0,.25,.49),V0(b0,2).multiplyScalar(J%4?1:2.4))}const p0=Sc.trees[0],[G0,R0]=p0.point,r0=Uo([h.mats,h.cols,x]);D(G0,1.65,R0,.65,820,1,h,.08),r0(),C.push({x:G0,z:R0,r:.14});const Nt=(R=!1)=>Uo([...[h,u,l,p,g,f,r,i,w,m,y,k].flatMap(W=>[W.mats,W.cols]),...R?[]:[C,T],x,v,b,E,q,z.idx]),lt=Q0(Ce.origin,Ce.along),N=o.beds;let Y=!1,at=!1;for(let R=0;R<N.length;R++){const W=N[R];if(W.width<.3)continue;const[H,O]=x0(We,W.x,W.z),V=H>.7&&H<2.2&&O<0&&O>-1.55,[J,Z]=x0(f0,W.x,W.z),tt=W.lane==="elena-north"&&Math.abs(J+2.86)<.12&&Math.abs(Z)<2.42,[gt,st]=x0(lt,W.x,W.z),Mt=W.lane==="cervantes"&&Math.abs(gt-.72)<.1&&Math.abs(st+.6)<.1,Lt=W.lane==="cervantes"&&Math.abs(gt+1.08)<.1&&Math.abs(st+.6)<.1,Ct=Math.abs(O+1.643)<.04,ut=W.lane==="cervantes"&&Math.abs(H-1.44)<.04&&(Ct||Math.abs(O+2.243)<.04),[ct,pt]=x0(B0,W.x,W.z),kt=W.lane==="cervantes"&&ct>-6.71&&ct<-4.59&&Math.abs(pt-1.397)<.01;kt&&(Y=!0);const wt=W.lane==="cervantes"&&ct>-7.31&&ct<-3.98&&Math.abs(pt+1.403)<.01;wt&&(at=!0);const mt=kt||wt?Uo([x,h.mats,h.cols,l.mats,l.cols,g.mats,g.cols,i.mats,i.cols]):ut?Uo([x,h.mats,h.cols,g.mats,g.cols]):Mt||Lt?Uo([x,v,h.mats,h.cols,g.mats,g.cols]):tt?Nt(!0):W.lane==="cervantes"&&(V||Na(W.x,W.z))?Nt():void 0,_t=W.lane==="cervantes"&&Math.abs(st+.6)<.1&&gt>-1.8&&gt<-1.4?Uo([x,v,h.mats,h.cols,g.mats,g.cols]):void 0,e0=N[R-1];e0&&e0.lane===W.lane&&Math.hypot(e0.x-W.x,e0.z-W.z)<.9;const Bt=Math.floor(W.s/6.5)+(W.nx>0?100:0),Qt=a0(Bt*7919+W.lane.length*31)(),qt=W.width;{const Dt=Math.min(.42,qt*.55),$t=[new z0(.85,.8,.72),new z0(.75,.22,.42),new z0(.45,.3,.75),new z0(.9,.55,.08)][Math.floor(a0(Bt*31+7)()*4)];qt>.8&&R%3===1&&D(W.x,.45,W.z,Math.min(.5,qt*.4),180,0,h,.08),D(W.x,.18,W.z,Dt,150,0,h,.07,{col:()=>$t.clone().multiplyScalar(P(c,.8,1.1)),frac:.16,sc:g,size:.026})}{const Dt=W.lane==="garden"?h0:0,$t=-W.nz,u0=W.nx;if(R%2===0&&qt>.35){const W0=new j1(1,12,6,0,Math.PI*2,0,Math.PI/2);W0.scale(Math.min(.6,qt*.6),.2+.06*M(),.45),W0.rotateY(Math.atan2(W.nx,W.nz)),W0.translate(W.x,Dt+.08,W.z),v.push(W0);const y0=a0(R*977+Bt)();if(y0<.5){const N0=Math.min(.62,qt*.5)*P(M,.85,1.15);if(D(W.x,Dt+.14+N0*.75,W.z,N0,560,0,h,.095,M()<.35?{col:()=>new z0(.9,.86,.8),frac:.06,sc:g,size:.02}:void 0,M),W.lane==="elena-north"&&W.nx<0&&Math.abs(W.s-29.25)<.1){const I0=a0(2461),H0=new Q(0,1,0);for(let te=0;te<Math.round(560*Math.sqrt(A));te++){const X0=P(I0,-.63,1),se=I0()*Math.PI*2,ie=Math.sqrt(1-X0*X0),de=new Q(ie*Math.cos(se),X0,ie*Math.sin(se)),le=de.clone().multiplyScalar(.94*N0);le.multiplyScalar(.94+G(le,W.x));const me=new Q(W.x+le.x,Dt+.14+N0*.75+.85*le.y,W.z+le.z);for(let Je=0;Je<4;Je++){const bo=se+2.4*Je,Jo=de.clone().add(new Q(.71*Math.cos(bo),P(I0,-.28,.68),.71*Math.sin(bo))).normalize();Mn.setFromUnitVectors(H0,Jo).multiply(new Gs().setFromAxisAngle(H0,I0()*Math.PI)),Xs.setScalar(P(I0,.082,.132)),u.add(Ys.compose(me,Mn,Xs),V0(I0,1).multiplyScalar(P(I0,.72,1.62)))}}}}else if(y0<.72){const N0=y0>.56,I0=Math.round(120*A);for(let H0=0;H0<I0;H0++){const te=M()*Math.PI*2,X0=Math.sqrt(M())*Math.min(.32,qt*.4),se=W.x+Math.cos(te)*X0,ie=W.z+Math.sin(te)*X0,de=P(M,.5,.9)*(1-X0*.8),le=new z0(P(M,.12,.2),P(M,.2,.28),P(M,.12,.18));E0(k,se,Dt+.1,ie,P(M,-.35,.35)+(X0>.2?.2:0),M()*6.3,P(M,-.3,.3),de,le),N0&&M()<.45&&E0(g,se+P(M,-.03,.03),Dt+.1+de*.95,ie+P(M,-.03,.03),M()*6,M()*6,M()*6,.022,new z0(P(M,.32,.42),P(M,.2,.26),P(M,.62,.78)))}}else{for(let I0=0;I0<16;I0++){const H0=I0/16*Math.PI*2+M()*.3,te=I0<5?P(M,.15,.4):P(M,.6,1.15),X0=new z0(P(M,.17,.22),P(M,.26,.32),P(M,.22,.27));E0(i,W.x,Dt+.16,W.z,-te,H0,0,P(M,.75,1),X0)}C.push({x:W.x,z:W.z,r:.3})}}const M0=Math.round(P(M,2,6)*A);for(let W0=0;W0<M0;W0++){const y0=qt/2+.16+Math.pow(M(),2)*.4,N0=P(M,-.35,.35),I0=W.x-W.nx*y0+$t*N0,H0=W.z-W.nz*y0+u0*N0;M()<.7?E0(m,I0,Dt+.004,H0,-Math.PI/2+P(M,-.2,.2),M()*6.3,0,P(M,.025,.04),hs(M)):E0(y,I0,Dt+.006,H0,-Math.PI/2+P(M,-.25,.25),M()*6.3,0,P(M,.05,.08),new z0(P(M,.45,.6),P(M,.3,.4),P(M,.12,.18)))}}if(Qt<.2){const Dt=.75+.35*a0(Bt*13)(),$t=new Ho(.62,Dt,Math.min(qt,.95)*.9);$t.lookAt(new Q(W.nx,0,W.nz)),$t.translate(W.x,Dt/2,W.z),x.push($t);const u0=340;for(let M0=0;M0<u0*A;M0++){const W0=c(),y0=P(c,-.3,.3),N0=Math.min(qt,.95)*.45,I0=W0<.35?P(c,-N0,N0):(W0<.7?-1:1)*(N0-.002),H0=W.x-W.nz*y0+W.nx*I0,te=W.z+W.nx*y0+W.nz*I0,X0=W0<.35?Dt-.002:P(c,.05,Dt);E0(u,H0,X0,te,P(c,-1.5,1.5),c()*6.3,P(c,-1,1),.065*P(c,.8,1.2),V0(c,1))}}else if(Qt<.62){if(R%2===0){const Dt=Math.min(.55,qt*.55),$t=Qt<.52;D(W.x,Dt*.95,W.z,Dt,160,0,h,.07,$t?{col:()=>new z0(P(c,.3,.4),P(c,.45,.55),P(c,.75,.9)),frac:.22,sc:g,size:.018}:{col:()=>new z0(.75,P(c,.02,.06),.04),frac:.08,sc:g,size:.025})}}else if(Qt<.8){if(R%2===0){const Dt=Math.round(16*A);for(let $t=0;$t<Dt;$t++){const u0=c()*Math.PI*2,M0=P(c,.3,1.1);E0(l,W.x+P(c,-.2,.2),P(c,.05,.3),W.z+P(c,-.2,.2),-M0,u0,0,P(c,.22,.38),V0(c,0))}}}else if(Qt<.88&&R%6===0&&qt>.6){for(let Dt=0;Dt<3;Dt++){const $t=Dt/3*Math.PI*2+c(),u0=P(c,.38,.5);D(W.x+Math.cos($t)*.22,u0*.95+P(c,0,.25),W.z+Math.sin($t)*.22,u0,200,0,h,.075,{col:()=>new z0(.9,.86,.78),frac:.05,sc:g,size:.02})}C.push({x:W.x,z:W.z,r:.35})}else D(W.x,.18,W.z,.3,90,0,h,.07);if(_t){_t();const Dt=a0(25392463),$t=a0(24632539),u0=(X0,se,ie)=>{const[de,le]=et(lt,X0,se);return new Q(de,ie,le)},M0=new Ho(2,2,2,12,9,6).toNonIndexed(),W0=M0.getAttribute("position"),y0=new Q,N0=new Q;for(let X0=0;X0<W0.count;X0++){y0.fromBufferAttribute(W0,X0),N0.copy(y0).clampScalar(-.73,.73),y0.sub(N0).setLength(.27).add(N0);const{x:se,y:ie,z:de}=y0,me=.356+(1.125-.071*se+.029*Math.sin(6*se+2*de)+.015*Math.sin(13*se-4*de)-.356)*(.5+.5*ie),Je=ee.smoothstep(me,.51,.67),bo=-.872+.153*de+Je*(.061*de-.055+.013*Math.sin(8*se+5*ie)),Jo=u0(-2.074+.49*se+.008*Math.sin(5*ie+3*de),bo,me);W0.setXYZ(X0,Jo.x,Jo.y,Jo.z)}M0.computeVertexNormals(),x.push(M0);const I0=new Qo,H0=new Q,te=new Q;for(let X0=0;X0<W0.count;X0+=3){I0.setFromAttributeAndIndices(W0,X0,X0+1,X0+2).getNormal(H0);const ie=-(H0.x*lt.cx+H0.z*lt.cz)<-.65?530:2450,de=Math.floor(I0.getArea()*ie*Math.sqrt(A)+Dt());for(let le=0;le<de;le++){if(te.lerpVectors(I0.a,I0.b,Dt()).lerp(I0.c,1-Math.sqrt(Dt())),te.y<.54)continue;const me=V0(Dt,1).multiplyScalar(P(Dt,.78,1.52)+.43*H0.y);me.r*=1.45,me.b*=.78;const Je=P(Dt,.038,.067)*ee.smoothstep(te.y,.53,.613);E0(u,te.x,te.y,te.z,P(Dt,.25,2.7),Dt()*6.28,Dt()*6.28,Je,me)}}for(const X0 of[-1.76,-1.974,-2.21,-2.406]){const se=u0(X0,-.473,.369),ie=u0(X0-.03,-.527,.908);I(se.x,se.y,se.z,ie.x,ie.y,ie.z,.014,.008);for(let de=0;de<5;de++){const le=u0(X0+P($t,-.114,.106),P($t,-.639,-.412),P($t,1.102,1.316));I(ie.x,ie.y,ie.z,le.x,le.y,le.z,.006,.002);for(let me=0;me<40*A;me++)te.lerpVectors(ie,le,Math.sqrt($t())),E0(h,te.x,te.y,te.z,P($t,.18,2.4),me*2.4,$t()*6.28,P($t,.045,.083),V0($t,2).multiplyScalar(P($t,.73,1.37)));if(de%2===0)for(let me=0;me<5;me++)te.lerpVectors(ie,le,P($t,.91,1)),E0(g,te.x,te.y,te.z,$t()*3,me*2.4,$t()*6.28,P($t,.016,.026),new z0(.39,.51,.92))}}}if(mt==null||mt(),ut){const Dt=a0(Ct?22652539:25392265),$t=new jo(1,3),u0=$t.getAttribute("position"),M0=se=>Math.sign(se)*Math.pow(Math.abs(se),.69);for(let se=0;se<u0.count;se++){const ie=M0(u0.getX(se)),de=M0(u0.getY(se)),le=M0(u0.getZ(se)),me=.013*Math.sin(10*le+4*ie)+.009*Math.cos(9*ie-3*le),Je=(Ct?.248-.094*le:.435-.047*le)+me,bo=Ct?-.122+le*.198:le*.368,Jo=Ct?-.012:.096,[di,ui]=et(We,H+ie*((Ct?.327:.389)+me),O+bo);u0.setXYZ(se,di,Jo+(.5+.5*de)*(Je-Jo),ui)}$t.computeVertexNormals(),x.push($t);const W0=new Qo,y0=new Q,N0=new Q,I0=new Q,H0=new Q,te=new Q,X0=new Ve;for(let se=0;se<u0.count;se+=3){W0.setFromAttributeAndIndices(u0,se,se+1,se+2).getNormal(y0);const ie=-y0.x*We.ax-y0.z*We.az,de=Math.floor(2350*Math.sqrt(A)*W0.getArea()*Math.max(.12,ie,.88*y0.y)+Dt());for(let le=0;le<de;le++){if(N0.lerpVectors(W0.a,W0.b,Dt()).lerp(W0.c,1-Math.sqrt(Dt())),N0.y<(Ct?.124:.185))continue;I0.set(0,1,0),Math.abs(y0.y)>.94&&I0.set(1,0,0),I0.cross(y0).normalize().applyAxisAngle(y0,Dt()*6.28).addScaledVector(y0,P(Dt,.31,1.03)).normalize(),H0.crossVectors(I0,y0).normalize().applyAxisAngle(I0,P(Dt,-.68,.68)),X0.makeBasis(H0,I0,te.crossVectors(H0,I0));const me=V0(Dt,2).multiplyScalar(P(Dt,1.05,1.93)+.55*Math.max(0,y0.y));me.r*=1.38,me.b*=.71;const[,Je]=x0(We,N0.x,N0.z),bo=Math.min(P(Dt,.048,.076),.82*(-1.53-Je));u.add(X0.scale(te.set(1.18*bo,bo,bo)).setPosition(N0),me)}}}}if(Y){const R=a0(24632539),W=new Ho(2,2,2,22,8,6).toNonIndexed(),H=W.getAttribute("position"),O=new Q,V=new Q;for(let st=0;st<H.count;st++){O.fromBufferAttribute(H,st),V.copy(O).clampScalar(-.73,.73),O.sub(V).setLength(.27).add(V);const{x:Mt,y:Lt,z:Ct}=O,ct=.36+(1.22-.032*Mt+.047*Math.sin(6*Mt+1.8*Ct)+.026*Math.sin(14*Mt-3*Ct)-.36)*(.5+.5*Lt),pt=ee.smoothstep(ct,.515,.695),kt=1.172+.202*Ct+pt*(.043*Ct-.036+.018*Math.sin(9*Mt+4*Lt)),[wt,mt]=et(B0,-5.55+1.285*Mt,kt);H.setXYZ(st,wt,ct,mt)}W.computeVertexNormals(),x.push(W);const J=new Qo,Z=new Q;for(let st=0;st<H.count;st+=3){J.setFromAttributeAndIndices(H,st,st+1,st+2).getNormal(Z);const Lt=-Z.x*B0.cx-Z.z*B0.cz<-.6?320:1900,Ct=Math.floor(Lt*J.getArea()*Math.sqrt(A)+R());for(let ut=0;ut<Ct;ut++){if(O.lerpVectors(J.a,J.b,R()).lerp(J.c,1-Math.sqrt(R())),O.y<.528)continue;const ct=V0(R,2).multiplyScalar(P(R,.63,1.31)+.26*Z.y);ct.b*=.76;const pt=P(R,.042,.074)*ee.smoothstep(O.y,.52,.61);E0(u,O.x,O.y,O.z,P(R,.24,2.58),R()*6.28,R()*6.28,pt,ct)}}const tt=a0(28002463),gt=a0(24552463);for(const st of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[Mt,Lt]=et(B0,st,1.56),[Ct,ut]=et(B0,st+.026,1.48);I(Mt,.364,Lt,Ct,1.018,ut,.016,.009);for(let ct=0;ct<5;ct++){const[pt,kt]=et(B0,st+P(tt,-.145,.114),P(tt,1.34,1.56)),wt=P(tt,1.23,1.446);I(Ct,1.018,ut,pt,wt,kt,.006,.002);for(let mt=0;mt<Math.round(31*A);mt++){const Pt=Math.sqrt(gt());E0(h,Ct+Pt*(pt-Ct),1.018+Pt*(wt-1.018),ut+Pt*(kt-ut),P(gt,.2,2.41),mt*2.4,gt()*6,P(gt,.041,.079),V0(gt,2))}if(ct===1||ct===4)for(let mt=0;mt<4;mt++)E0(g,pt,wt,kt,tt()*6,mt*2.4,tt()*6,P(tt,.014,.024),new z0(.37,.49,.85))}}}if(at){const R=a0(24642265),W=a0(25392464),H=new Ho(2,2,2,30,7,6).toNonIndexed(),O=H.getAttribute("position"),V=new Q,J=new Q,Z=ct=>.438+.43*Math.exp(-(((ct+6.07)/.684)**2))+.391*Math.exp(-(((ct+4.61)/.505)**2))+.078*Math.sin(5*ct-1.58);for(let ct=0;ct<O.count;ct++){V.fromBufferAttribute(O,ct),J.copy(V).clampScalar(-.62,.62),V.sub(J).setLength(.38).add(J);const{x:pt,y:kt,z:wt}=V,mt=-5.635+1.96*pt,Pt=Z(mt)+.041*Math.sin(8*mt+3*wt)+.019*Math.cos(13*mt-7*wt),_t=-.013+(.5+.5*kt)*(Pt+.013),e0=-1.363+.294*wt+.048*Math.sin(4*mt+kt)+.023*Math.sin(10*mt+4*kt)-.04*kt*kt,[Bt,Qt]=et(B0,mt,e0);O.setXYZ(ct,Bt,_t,Qt)}H.computeVertexNormals(),x.push(H);const tt=new Qo,gt=new Q,st=new Q,Mt=new Q,Lt=new Q,Ct=new Ve;for(let ct=0;ct<O.count;ct+=3){tt.setFromAttributeAndIndices(O,ct,ct+1,ct+2).getNormal(gt);const pt=gt.x*B0.cx+gt.z*B0.cz,kt=1730*Math.max(.125,pt,.86*gt.y),wt=Math.floor(tt.getArea()*kt*Math.sqrt(A)+W());for(let mt=0;mt<wt;mt++){if(V.lerpVectors(tt.a,tt.b,W()).lerp(tt.c,1-Math.sqrt(W())),V.y<.128)continue;st.set(0,1,0),Math.abs(gt.y)>.94&&st.set(1,0,0),st.cross(gt).normalize().applyAxisAngle(gt,W()*6.28).addScaledVector(gt,P(W,.29,1.19)).normalize(),Mt.crossVectors(st,gt).normalize().applyAxisAngle(st,P(W,-.68,.68)),Ct.makeBasis(Mt,st,Lt.crossVectors(Mt,st));const Pt=P(W,.056,.092),_t=V0(W,2).multiplyScalar(P(W,.85,1.57)+.43*gt.y);_t.b*=.81,u.add(Ct.scale(Lt.set(1.18*Pt,Pt,Pt)).setPosition(V),_t)}}const ut=a0(22652464);for(const ct of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[pt,kt]=et(B0,ct,-1.402),[wt,mt]=et(B0,ct+.023,-1.264),Pt=.67*Z(ct);I(pt,-.012,kt,wt,Pt,mt,.014,.008);for(let _t=0;_t<5;_t++){const e0=ct+P(R,-.17,.16),[Bt,Qt]=et(B0,e0,P(R,-1.325,-1.018)),qt=Z(e0)+P(R,.02,.168);I(wt,Pt,mt,Bt,qt,Qt,.006,.002);for(let Dt=0;Dt<Math.round(24*A);Dt++){const $t=Math.sqrt(ut());E0(h,wt+$t*(Bt-wt),Pt+$t*(qt-Pt),mt+$t*(Qt-mt),P(ut,.18,2.24),Dt*2.4,ut()*6,P(ut,.046,.085),V0(ut,2).multiplyScalar(P(ut,.91,1.57)))}if(_t===1||_t===4)for(let Dt=0;Dt<5;Dt++)E0(g,Bt,qt,Qt,R()*6,Dt*2.4,R()*6,P(R,.014,.025),new z0(.75,P(R,.059,.153),.034))}}}const dt=(R,W=S)=>{const H=new g1(R.map(([Mt,Lt,Ct])=>{const[ut,ct]=et(f0,Mt,Lt);return new Q(ut,Ct,ct)})),O=H.getLength(),V=R.length*3,J=10,Z=new f1(H,V,1,J),tt=Z.getAttribute("position"),gt=Z.getAttribute("normal"),st=new Q;for(let Mt=0;Mt<=V;Mt++){const Lt=Mt/V;H.getPointAt(Lt,st);const Ct=H.getUtoTmapping(Lt,Lt*O)*(R.length-1),ut=Math.min(R.length-2,Math.floor(Ct)),ct=ee.lerp(R[ut][3],R[ut+1][3],Ct-ut);for(let pt=0;pt<=J;pt++){const kt=Mt*(J+1)+pt,wt=ct*(1+.075*Math.sin(6*Math.PI*pt/J+3*Lt));tt.setXYZ(kt,st.x+wt*gt.getX(kt),st.y+wt*gt.getY(kt),st.z+wt*gt.getZ(kt))}}return W.push(Z),H},St=[],bt=R=>dt(R.map(([W,H,O,V])=>{const[J,Z]=x0(f0,G0+W,R0+H);return[J,Z,O,V]}),St);bt([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const At=[],Wt=(R,W,H,O)=>{const V=new jo(1,1),J=V.getAttribute("position");for(let Z=0;Z<J.count;Z++){const tt=J.getX(Z),gt=J.getZ(Z),st=J.getY(Z),Mt=O*(1+.08*Math.sin(5*tt+3*gt+12*R)+.06*Math.cos(6*gt-4*st));J.setXYZ(Z,G0+R+tt*Mt,H+st*Mt*1.25,R0+W+gt*Mt)}At.push(V),x.push(V)};Wt(.013,.014,1.83,.175);const Gt=a0(23422540);for(let R=0;R<7;R++){const W=R*2.4,H=Math.sin(W),O=Math.cos(W);R<3&&bt([[0,.006,.228,.028],[H*.075,O*.075,.119,.026],[H*.125,O*.125,.067,.009]]);const V=P(Gt,1.42,1.68);bt([[.014,.01,1.01+R*.018,.033],[H*.148,O*.148,1.18+R*.024,.021],[H*.32,O*.32,V,.008]]),Wt(H*.302,O*.302,V+.106,.127+.01*Math.cos(3*W))}const It=new jo(1,5).getAttribute("position");for(let R=0;R<It.count;R++){const W=It.getX(R),H=It.getY(R),O=It.getZ(R),V=.475+.024*Math.sin(10*W+4*O)+.017*Math.cos(13*O-7*H)+.03*H;It.setXYZ(R,G0+W*V,1.71+H*V*.91,R0+O*V)}const Ht=new Qo,d0=new Q,Ut=new Q,m0=Math.min(1,Math.sqrt(.5/A)),i0=new Q,Vt=new Q;for(let R=0;R<Math.round(650*A);R++){const W=3*Math.floor(Gt()*It.count/3);i0.fromBufferAttribute(It,W).lerp(Vt.fromBufferAttribute(It,W+1),Gt()),i0.lerp(Vt.fromBufferAttribute(It,W+2),1-Math.sqrt(Gt()));const H=Math.atan2(i0.x-G0,i0.z-R0),O=Math.acos(ee.clamp((i0.y-1.71)/.48,-1,1)),V=i0.clone().add(new Q(i0.x-G0,i0.y-1.71,i0.z-R0).normalize().multiplyScalar(P(Gt,.044,.103)));let J=1/0;for(const Z of At){const tt=Z.getAttribute("position");for(let gt=0;gt<tt.count;gt+=3){Ht.setFromAttributeAndIndices(tt,gt,gt+1,gt+2).closestPointToPoint(V,d0);const st=d0.distanceToSquared(V);st<J&&(J=st,Ut.copy(d0))}}V.sub(Ut).clampLength(0,.142).add(Ut),I(Ut.x,Ut.y,Ut.z,V.x,V.y,V.z,.0035,.0016,St);for(let Z=0;Z<4;Z++){Vt.lerpVectors(Ut,V,(Z+1)/4);const tt=V0(Gt,2).multiplyScalar(P(Gt,.61,1.44));tt.r*=1.38,E0(h,Vt.x,Vt.y,Vt.z,O*.4+P(Gt,-1.02,1.02),H+P(Gt,-1.1,1.1),Gt()*6.28,P(Gt,.056,.091)*m0,tt)}}const c0=a0(2538);for(let R=0;R<22;R++){const W=2.45-R*.228,[H,O]=et(f0,-2.49+.01*W,W),V=P(c0,.275,.33);I(H,0,O,H,V,O,.022,.012,S),D(H,V,O,.166,91,1,u,.061,void 0,c0);const[J,Z]=et(f0,-3.18+.01*W,W);I(J,0,Z,J,.145,Z,.014,.007,S),D(J,P(c0,.135,.235),Z,.17,48,1,h,.081,void 0,c0)}const S0=a0(22032),[_0,$0]=et(f0,-2.96,.36);for(let R=0;R<8;R++){const W=P(S0,-3.05,-2.82),H=.045+R*.084,[O,V]=et(f0,W,H),J=P(S0,.68,.85)-.28*Math.abs(H-.38);I(_0,0,$0,O,J,V,.017,.006,S);for(let Z=0;Z<3;Z++){const tt=.33+Z*.23,[gt,st]=et(f0,W+P(S0,-.055,.078),H+P(S0,-.045,.045)),Mt=J*tt+.105;I(_0+(O-_0)*tt,J*tt,$0+(V-$0)*tt,gt,Mt,st,.006,.002,S),D(gt,Mt,st,P(S0,.112,.156),52,Z===2?2:1,h,.084,void 0,c0)}}{((O,V,J,Z,tt)=>{for(let gt=0;gt<tt*A;gt++){const st=M()*V,Lt=(M()<.5?-1:1)*(J-.03-Math.pow(M(),3)*.4),Ct=O.ox+O.ax*st+O.cx*Lt,ut=O.oz+O.az*st+O.cz*Lt;M()<.62?E0(m,Ct,Z+.006,ut,-Math.PI/2+P(M,-.45,.45),M()*6.3,P(M,-.3,.3),P(M,.04,.065),hs(M).multiplyScalar(P(M,.85,1.25))):E0(y,Ct,Z+.012,ut,-Math.PI/2+P(M,-.6,.6),M()*6.3,P(M,-.6,.6),P(M,.07,.11),new z0(P(M,.42,.58),P(M,.28,.38),P(M,.1,.16)))}})(qe,ro,ue,J0,64);const W=a0(60613);((O,V,J,Z,tt,gt)=>{for(let st=0;st<gt;st++){const Mt=P(W,V,J),Ct=(st%2===0?-1:1)*(Z-P(W,.28,.8)),ut=Math.round(P(W,7,15));for(let ct=0;ct<ut;ct++){const pt=Math.pow(W(),.7)*P(W,.16,.32),kt=W()*Math.PI*2,wt=Mt+Math.cos(kt)*pt*1.6,mt=Math.max(-Z+.22,Math.min(Z-.22,Ct+Math.sin(kt)*pt)),Pt=O.ox+O.ax*wt+O.cx*mt,_t=O.oz+O.az*wt+O.cz*mt;if(W()<.72)E0(m,Pt,tt+.006+ct*4e-4,_t,-Math.PI/2+P(W,-.3,.3),W()*6.3,P(W,-.25,.25),P(W,.075,.11),hs(W).multiplyScalar(P(W,1,1.3)));else{const Bt=W()<.5?new z0(P(W,.5,.62),P(W,.33,.42),P(W,.1,.15)):new z0(P(W,.32,.42),P(W,.2,.26),P(W,.08,.12));E0(y,Pt,tt+.02,_t,-Math.PI/2+P(W,-.7,.7),W()*6.3,P(W,-.9,.9),P(W,.11,.16),Bt)}}}})(qe,1,ro-.3,ue,J0,3)}for(const R of o.climbers){const W=R.q[0]-R.p[0],H=R.q[1]-R.p[1],O=Math.hypot(W,H);if(O<1)continue;const V=W/O,J=H/O,[Z,tt]=Co(...R.p),gt=Z>29&&Z<29.6&&tt<-1.7&&tt>-2.1,st=Z>8&&Z<26.1&&Math.abs(tt)<2.3||gt?Nt():void 0,[Mt,Lt]=x0(f0,...R.p),Ct=Math.hypot(Mt+3.384,Lt-2.459)<.05&&Math.abs(O-17.1)<.05&&Math.abs(R.top-1.95)<.01,[ut,ct]=x0(We,...R.p),pt=Math.abs(ut-1.205)<.02&&Math.abs(ct+1.261)<.02,kt=Math.max(1,Math.floor(O/3.2));for(let wt=0;wt<kt;wt++){if(c()>.8&&R.base===void 0)continue;const mt=(wt+.5)*(O/kt)+(R.base===void 0?P(c,-.6,.6):0),Pt=R.base===void 0?P(c,1.4,2.6):O,_t=R.p[0]+V*(R.stemAt??mt)+R.n[0]*.12,e0=R.p[1]+J*(R.stemAt??mt)+R.n[1]*.12;if(n(_t,e0,.05))continue;const Bt=Ct&&wt===0?Nt():void 0,Qt=0;I(_t-R.n[0]*.06,Qt,e0-R.n[1]*.06,_t-R.n[0]*.04,R.top*.7,e0-R.n[1]*.04,.045,.028);for(let Dt=0;Dt<2;Dt++){const $t=P(c,-.5,.5);c(),I(_t-R.n[0]*.04,R.top*.45,e0-R.n[1]*.04,_t+V*$t-R.n[0]*.03,R.top-P(c,.3,.6),e0+J*$t-R.n[1]*.03,.018,.01)}const qt=Math.round(Pt*62*A);for(let Dt=0;Dt<qt;Dt++){const $t=P(c,-.5,.5)*Pt,u0=Math.pow(c(),.7),M0=R.top+.2-u0*(R.base===void 0?Math.min(2.4,R.top*.85):R.top-R.base)*(.55+.45*Math.cos($t*1.4));if(M0<.25)continue;const W0=.08+P(c,0,.3)*(1-u0*.6)+(M0>R.top-.25?P(c,-.35,.05):0),y0=P(c,.14,.26),N0=c(),I0=Math.round(P(c,14,26)),H0=hs(c);N0<.25&&H0.setRGB(P(c,.42,.55),P(c,.01,.03),P(c,.08,.14));for(let te=0;te<I0+14;te++){const X0=P(c,-1,1)*y0,se=P(c,-1,.6)*y0,ie=P(c,-.4,1)*y0,de=R.p[0]+V*(mt+$t+X0)+R.n[0]*(W0+ie),le=M0+se,me=R.p[1]+J*(mt+$t+X0)+R.n[1]*(W0+ie);if(le<.15||n(de,me,-.05)&&le<2)continue;const Je=pt&&x0(We,de,me)[0]<1.99?Uo([h.mats,h.cols,p.mats,p.cols]):void 0;if(te<I0){const bo=H0.clone().multiplyScalar(P(c,.8,1.15));E0(p,de,le,me,c()*6,c()*6,c()*6,P(c,.045,.07),bo)}else E0(h,de,le,me,c()*6,c()*6,c()*6,P(c,.08,.12),V0(c,1));Je==null||Je()}}for(const Dt of[1.2,2,2.8]){if(R.base!==void 0||Dt>R.top-.15||Dt<Qt+.3)continue;const $t=R.p[0]+V*mt+R.n[0]*.035,u0=R.p[1]+J*mt+R.n[1]*.035;z.obox($t,u0,V,J,Pt+.4,.008,Dt-.004,Dt+.004)}Bt==null||Bt(),T.push({x:_t,z:e0,kind:"cicada"})}if(Ct){const wt=a0(2203),mt=a0(22033),Pt=(_t,e0,Bt=!1)=>{const Qt=dt(_t.map(([qt,Dt],$t)=>{const[u0,M0]=x0(f0,R.p[0]+V*qt+R.n[0]*.094,R.p[1]+J*qt+R.n[1]*.094);return[u0,M0,Dt,e0*.77**$t]}));for(let qt=1;qt<_t.length;qt++)if(!(_t[qt][1]<.9))for(let Dt=0;Dt<4;Dt++){const $t=Qt.getPoint((qt-1+(Dt+.85)/4)/(_t.length-1)),u0=(Dt%2?-1:1)*P(mt,.065,.19),M0=P(mt,.032,.125),W0=$t.clone().add(new Q(V*u0+R.n[0]*M0,P(mt,-.14,.09),J*u0+R.n[1]*M0));I($t.x,$t.y,$t.z,W0.x,W0.y,W0.z,.004,.0015,S);for(let y0=0;y0<Math.round(17*A);y0++){const{x:N0,y:I0,z:H0}=$t.clone().lerp(W0,wt());Bt&&y0%5===0&&E0(p,N0,I0,H0,wt()*6,wt()*6,wt()*6,.063,hs(wt)),E0(h,N0,I0,H0,P(wt,.2,2.9),wt()*6.28,wt()*6.28,P(wt,.082,.153),V0(wt,1).multiplyScalar(P(wt,.4,.95)))}}};Pt([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),Pt([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),Pt([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),Pt([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),Pt([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),Pt([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),Pt([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),Pt([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),Pt([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),Pt([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),Pt([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}st==null||st()}const P0=(R,W,H,O,V)=>{if(n(R,W,.3))return;const J=a0(Math.round(R*1009+W*1709)),Z=a0(Math.round(W*1777+R*379)),tt=new Q(R+P(J,-.14,.14),H*.49,W+P(J,-.14,.14));I(R,0,W,tt.x,tt.y,tt.z,.16,.11);const gt=V?6:5;for(let st=0;st<=gt;st++){const Mt=st*2*Math.PI/gt+P(J,-.25,.25),Lt=st===gt?0:O*P(J,.36,.52),Ct=new Q(R+Math.cos(Mt)*Lt,H*(st===gt?.87:P(J,.65,.78)),W+Math.sin(Mt)*Lt);I(tt.x,tt.y,tt.z,Ct.x,Ct.y,Ct.z,.084,.043);for(let ut=0;ut<6;ut++){const ct=Mt+ut*2.4,pt=O*P(J,.11,.27),kt=Ct.clone().add(new Q(pt*Math.cos(ct),O*P(J,-.025,.21),pt*Math.sin(ct)));I(Ct.x,Ct.y,Ct.z,kt.x,kt.y,kt.z,.034,.012);const wt=O*P(J,.14,.21);L(kt.x,kt.y,kt.z,wt*.82,.84);for(let mt=0;mt<18;mt++){const Pt=mt*2.4+ct,_t=(mt+.5)/9-1,e0=Math.sqrt(1-_t*_t),Bt=new Q(Math.cos(Pt)*e0,_t*.84,Math.sin(Pt)*e0).multiplyScalar(wt),Qt=kt.clone().addScaledVector(Bt,.53),qt=kt.clone().add(Bt);I(kt.x,kt.y,kt.z,qt.x,qt.y,qt.z,.011,.004);for(let Dt=0;Dt<Math.ceil(6+6*A);Dt++){const $t=qt.clone().lerp(Qt,Z()*.42);E0(h,$t.x,$t.y,$t.z,P(Z,.55,2.25),Math.PI/2-Pt+P(Z,-1.35,1.35),P(Z,-.75,.75),P(Z,.1,.18),V0(Z,ut%3===0?2:0))}}}}C.push({x:R,z:W,r:.3}),T.push({x:R,z:W,kind:"cicada"})},Ft=(R,W,H,O,V)=>{const J=a0(Math.round(R*1009+W*1709)),Z=a0(Math.round(W*1777+R*379)),tt=(ut,ct,pt,kt)=>I(ut.x,ut.y,ut.z,ct.x,ct.y,ct.z,pt,kt,S),gt=new Q(R,0,W),st=new Q(R+V[0],H*.4,W+V[1]),Mt=gt.clone().lerp(st,.5).add(new Q(-V[0]*.12,0,-V[1]*.12));tt(gt,Mt,.17,.145),tt(Mt,st,.145,.125);const Lt=(ut,ct,pt,kt,wt)=>{const mt=V0(Z,wt?0:2).multiplyScalar(1.4);E0(d,ut.x,ut.y,ut.z,pt,ct,P(Z,-.45,.45),kt*P(Z,.85,1.25),mt)},Ct=7;for(let ut=0;ut<Ct;ut++){const ct=ut===Ct-1,pt=ut*2*Math.PI/(Ct-1)+P(J,-.25,.25),kt=(Pt,_t,e0=pt)=>new Q(st.x+Math.cos(e0)*Pt*O,_t*H,st.z+Math.sin(e0)*Pt*O),wt=kt(ct?.05:.2,P(J,.56,.61)),mt=kt(ct?.1:P(J,.42,.5),P(J,.72,.8));tt(st,wt,.082,.056),tt(wt,mt,.056,.032);for(let Pt=0;Pt<7;Pt++){const _t=pt+(ct?Pt*.9:(Pt-3)*.23)+P(J,-.1,.1),e0=ct?P(J,.12,.4):Pt%2?P(J,.52,.72):P(J,.74,.93),Bt=kt(e0,.97-.4*e0*e0+P(J,-.07,.06),_t),Qt=wt.clone().lerp(mt,P(J,.45,1)),qt=Qt.clone().lerp(Bt,.55).add(new Q(0,.05*H,0));tt(Qt,qt,.024,.015),tt(qt,Bt,.015,.006);const Dt=Math.ceil(10+8*A);for(let $t=0;$t<Dt;$t++){const u0=Math.sqrt(($t+.5)/Dt),M0=u0<.5?Qt.clone().lerp(qt,u0*2):qt.clone().lerp(Bt,u0*2-1);Lt(M0,-Math.PI/2-_t+P(Z,-1.5,1.5)*(1.25-.6*u0),P(Z,-.55,.3)-.4*u0,1.55,$t%3===0)}}}C.push({x:R,z:W,r:.3}),T.push({x:R,z:W,kind:"cicada"})},Kt=(R,W,H)=>{const O=R+P(c,-.4,.4),V=W+P(c,-.4,.4);I(R,0,W,O,H,V,.26,.2,E),I(O,H-.6,V,O,H+.15,V,.3,.34,E);const J=26;for(let Z=0;Z<J;Z++){const tt=Z%3===0,gt=tt?P(c,.35,.75):P(c,-.45,.1),st=Z*2.399+c()*.25;E0(r,O,H+(tt?.12:0),V,gt,st,P(c,-.15,.15),(tt?.75:1)*P(c,.9,1.15),V0(c,2))}C.push({x:R,z:W,r:.35})},l0=(R,W,H)=>{I(R,0,W,R,H*.3,W,.12,.1);const O=new So(.06,.5,H-.7,10,6),V=O.getAttribute("position");for(let Z=0;Z<V.count;Z++){const tt=V.getY(Z)/(H-.7)+.5,gt=Math.sin(Math.min(1,(1-tt)*1.25)*Math.PI*.5)*.5+.04,st=Math.atan2(V.getZ(Z),V.getX(Z)),Mt=gt*(.9+.15*Math.sin(st*5+tt*9));V.setXYZ(Z,Math.cos(st)*Mt,V.getY(Z),Math.sin(st)*Mt)}O.computeVertexNormals(),O.translate(R,.7+(H-.7)/2,W),x.push(O);const J=Math.round(1700*A);for(let Z=0;Z<J;Z++){const tt=c(),gt=.6+tt*(H-.6),st=.55*Math.sin(Math.min(1,(1-tt)*1.25)*Math.PI*.5)*(.85+.25*c())+.05,Mt=c()*Math.PI*2;E0(u,R+Math.cos(Mt)*st,gt,W+Math.sin(Mt)*st,P(c,-1.2,0),Mt+Math.PI/2,P(c,-.5,.5),P(c,.13,.18),V0(c,1))}},[n0,s0]=et(f0,-2.93,-.24);if(!n(n0,s0,.3)){const R=a0(22031);dt([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),dt([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const W=a0(22034);for(const H of[-1,1]){const O=H<0?-.88:.36,V=H<0?2.24:2.56;for(let J=0;J<5;J++){const Z=P(R,-3.05,-2.42),tt=H*(.32+J*.29),gt=P(R,2.71,3.16),st=dt([[-2.86,O,V,.033],[(Z-2.86)/2,O*.45+tt*.55,V+(gt-V)*.37,.021],[Z,tt,gt,.008]]),[Mt,Lt]=et(f0,Z,tt);D(Mt,gt,Lt,P(R,.26,.41),162,1,h,.155,void 0,W);const Ct=st.getPoint(.64),[ut,ct]=et(f0,Z+.115,tt+H*.09),pt=Math.max(2.45,gt-.28);I(Ct.x,Ct.y,Ct.z,ut,pt,ct,.014,.003,S),D(ut,pt,ct,P(R,.124,.195),59,1,h,.14,void 0,W)}}}P0(-149.3,37,4.6,2.6,!0),P0(-147.2,42.8,4.2,2.4,!0),P0(-168.46,11.7,6,3.4,!1),P0(-163,15.9,5.2,3,!1),P0(-175.35,7,4.4,3,!0),P0(-158.37,62.56,4,2.2,!0),P0(-139,47,5,3,!1),P0(-166.5,79.7,4.2,2.4,!0);const X=Nt();Kt(-188.4,75.6,9),X();for(const[R,W,H]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])Kt(R,W,H);for(const[R,W,H]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])l0(R,W,H);const xt=(R,W,H)=>{for(let V=0;V<34;V++){const J=V/34,Z=.15+J*1.15,tt=new z0(P(c,.1,.14),P(c,.2,.25),P(c,.15,.19));E0(i,R,.04,W,-Z,V*2.399+c()*.2,0,H*(1.05-J*.45)*P(c,.9,1.1),tt)}C.push({x:R,z:W,r:.35*H+.2})},Tt=(R,W,H=1)=>{for(let O=0;O<12;O++){const V=c()*6.3,J=P(c,.1,.6);I(R,0,W,R+Math.sin(V)*Math.sin(J)*.5*H,Math.cos(J)*.5*H,W+Math.cos(V)*Math.sin(J)*.5*H,.012*H,.01*H),E0(i,R+Math.sin(V)*Math.sin(J)*.5*H,Math.cos(J)*.5*H,W+Math.cos(V)*Math.sin(J)*.5*H,-J-.2,V,P(c,-.3,.3),P(c,.5,.75)*H,V0(c,0))}for(let O=0;O<4;O++){const V=R+P(c,-.25,.25),J=P(c,.85,1.1)*H,Z=W+P(c,-.25,.25);I(R,0,W,V,J,Z,.009*H,.005*H),E0(g,V,J,Z,0,c()*6,1.4,.06,new z0(.8,.28,.03))}C.push({x:R,z:W,r:.4})};Kt(-169.9,11.6,5.4),Kt(-169.7,28.4,4.3),Tt(-178.87,26.5,2.4),Tt(-178.15,26.19,2.1),Tt(-172.2,28.4),xt(-178,28.1,.75),xt(-183.1,12.5,.9),xt(-169.4,12.2,.7);const Ot=(R,W,H,O,V,J,Z=0,tt=0)=>{const gt=Math.hypot(H-R,O-W),st=(H-R)/gt,Mt=(O-W)/gt,Lt=new Ho(gt-Z,V-.08,J-.1);if(tt>0){const ut=Lt.getAttribute("position");for(let ct=0;ct<ut.count;ct++)ut.getX(ct)<0&&ut.setX(ct,ut.getX(ct)+tt)}Lt.rotateY(-Math.atan2(Mt,st)),Lt.translate((R+H-Z*st)/2,(V-.08)/2,(W+O-Z*Mt)/2),x.push(Lt);const Ct=Math.round(gt*J*260*A);for(let ut=0;ut<Ct;ut++){const ct=P(c,0,gt-Z),pt=c();let kt=P(c,-.5,.5)*J,wt=P(c,.05,V);pt<.4?wt=V+P(c,-.04,.02):kt=(pt<.7?-.5:.5)*J+P(c,-.03,.03);const mt=ct<tt?Uo([u.mats,u.cols]):void 0;E0(u,R+st*ct-Mt*kt,wt,W+Mt*ct+st*kt,P(c,-1.5,1.5),c()*6.3,P(c,-1,1),.07*P(c,.8,1.2),V0(c,1)),mt==null||mt()}for(let ut=.3;ut<gt-Z;ut+=.6)C.push({x:R+st*ut,z:W+Mt*ut,r:J*.5+.05})};for(const[R,W,H]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const O=R<=.2?Nt(!0):void 0,V=R===3.1?4.75-R:0;Ot(...et(B0,R,1.23),...et(B0,W,1.23),H,.59,0,V);for(let J=R+.28;J<W;J+=.47){const[Z,tt]=et(B0,J,1.11),gt=J<R+V?Nt(!0):void 0;D(Z,H-.1,tt,.24,95,0,h,.072,{col:()=>new z0(.36,.45,.84),frac:.24,sc:g,size:.043}),gt==null||gt()}O==null||O()}{const R=a0(22862540),W=new Ho(2,2,2,27,9,6).toNonIndexed(),H=W.getAttribute("position");for(let _t=0;_t<H.count;_t++){const e0=H.getX(_t),Bt=H.getY(_t),Qt=H.getZ(_t),qt=ee.smoothstep(Bt,.35,1),Dt=1-ee.smoothstep(e0,-1,-.74),$t=1.63+1.49*e0+Dt*(.093*Qt*Qt+.06*qt),u0=ee.smoothstep($t,2.02,3.1),M0=1.29-.15*Dt+.044*Math.sin($t*5+Qt)+.024*Math.cos(13*$t-Qt)-.047*Qt*Qt,W0=ee.lerp(M0,1.46,u0),y0=Bt===-1?-.01:.24+(W0-.24)*(.5+.5*Bt),N0=ee.clamp(.235+.2*$t,.425,.835),I0=1-ee.smoothstep(y0-N0,.03,.35),H0=1.284+Qt*(.235-.042*qt-.046*Dt)+.013*Math.sin(9*$t+Bt),te=ee.lerp(H0,1.23+.245*Qt,u0),X0=ee.lerp(te,.984+.009*Math.sin(13*$t),I0*Math.max(0,-Qt)),[se,ie]=et(B0,$t,X0);H.setXYZ(_t,se,y0,ie)}W.computeVertexNormals(),x.push(W);const O=new Q,V=new Q,J=new Q,Z=new Q,tt=new Q,gt=new Q,st=new Q,Mt=new Ve,Lt=new Q,Ct=new Q,ut=a0(25402286),ct=a0(22862541),pt=new Qo(O,V,J);for(let _t=0;_t<H.count;_t+=3){O.fromBufferAttribute(H,_t),V.fromBufferAttribute(H,_t+1),J.fromBufferAttribute(H,_t+2),pt.getNormal(Z);const e0=-Z.x*B0.cx-Z.z*B0.cz,Bt=-Z.x*B0.ax-Z.z*B0.az,Qt=Math.max(.08,e0,Bt*1.52,Z.y*.55),qt=Math.floor(685*Math.sqrt(A)*pt.getArea()*Qt+R());for(let Dt=0;Dt<qt;Dt++){st.lerpVectors(O,V,R()).lerp(J,1-Math.sqrt(R()));const[$t,u0]=x0(B0,st.x,st.z);if(st.y<Math.min(.87,Math.max(.45,.26+.2*$t)))continue;gt.set(0,1,0),Math.abs(Z.y)>.94&&gt.set(1,0,0),gt.cross(Z).normalize().applyAxisAngle(Z,ut()*Math.PI);const M0=ee.smoothstep(st.y,.58,1.37),W0=ee.smoothstep($t,2.16,3.1),y0=ee.smoothstep($t,.31,2.95)*(.36+.64*M0),N0=V0(ut,ut()<.26+.55*y0?2:1).multiplyScalar((P(ut,.86,1.51)+.28*M0)*(1+.19*y0));N0.r*=1+.28*M0+.21*y0,N0.b*=1-.14*M0-.17*y0;for(const I0 of[-1,1]){tt.copy(gt).multiplyScalar(I0).addScaledVector(Z,P(ut,.27,.83)),tt.y+=P(ut,-.21,.16)+.25*M0,tt.normalize(),Lt.crossVectors(tt,Z).normalize().applyAxisAngle(tt,P(ut,-.62,.62)),Mt.makeBasis(Lt,tt,Ct.crossVectors(Lt,tt));const H0=.89*(u0-.921);Mt.scale(Ct.setScalar(Math.min(H0,P(ut,.049-.01*W0,.09-.025*W0)))).setPosition(st),u.add(Mt,N0.clone().multiplyScalar(P(ut,.79,1.18)))}if(st.y>1.01&&u0<1.26&&ct()<.031){const I0=new z0(.35,.48,.91).multiplyScalar(P(ct,.81,1.13));for(let H0=0;H0<4;H0++)E0(g,st.x,st.y,st.z,ct()*6,H0*2.4,ct()*6,P(ct,.024,.043),I0)}}}const kt=new Ho(2,2,2,20,9,5).toNonIndexed(),wt=kt.getAttribute("position");for(let _t=0;_t<wt.count;_t++){const e0=wt.getX(_t),Bt=wt.getY(_t),Qt=wt.getZ(_t),qt=4.033+.941*e0,Dt=ee.smoothstep(qt,3.1,3.44),$t=ee.smoothstep(qt,3.77,4.38),u0=$t*Math.sin(Math.PI*ee.clamp((qt-3.77)/1.31,0,1)),M0=Qt*Qt*ee.smoothstep(Bt,.48,1),y0=.588+(1.46+Dt*(.029+.019*Math.sin(qt*9+Qt)-.043*M0)+u0*(.21-.109*M0+.016*Math.cos(21*qt))-.588)*(.5+.5*Bt),N0=ee.smoothstep(y0,.845,1.22),H0=1.23+(.245+Dt*(.009*Math.sin(qt*11+Bt)-.046*M0)+u0*(.02-.08*Bt*Bt))*Qt+Dt*(.042-.018*$t)*(1-N0),[te,X0]=et(B0,qt,H0);wt.setXYZ(_t,te,y0,X0)}kt.computeVertexNormals(),x.push(kt);const mt=a0(22862544),Pt=a0(22862555);for(let _t=0;_t<wt.count;_t+=3){pt.setFromAttributeAndIndices(wt,_t,_t+1,_t+2),pt.getNormal(Z);const e0=-Z.x*B0.cx-Z.z*B0.cz,Bt=Math.max(0,e0,Z.y*.36),Qt=Math.floor(1990*Math.sqrt(A)*pt.getArea()*Bt+mt());for(let qt=0;qt<Qt;qt++){st.lerpVectors(O,V,mt()).lerp(J,1-Math.sqrt(mt()));const[Dt,$t]=x0(B0,st.x,st.z);if(st.y<.865)continue;const u0=ee.smoothstep(Dt,3.82,4.49),M0=P(mt,.042,.067)+u0*P(mt,.009,.032),W0=Math.min(M0,.88*(5.02-Dt),.88*($t-.922));if(W0<.029)continue;gt.set(0,1,0),Math.abs(Z.y)>.94&&gt.set(1,0,0),gt.cross(Z).normalize().applyAxisAngle(Z,mt()*6.28),tt.copy(gt).addScaledVector(Z,P(mt,.36,1.12)),tt.y+=P(mt,-.17,.56),tt.normalize(),Lt.crossVectors(tt,Z).normalize().applyAxisAngle(tt,P(mt,-.58,.58)),Mt.makeBasis(Lt,tt,Ct.crossVectors(Lt,tt)),Mt.scale(Ct.setScalar(W0)).setPosition(st);const y0=ee.smoothstep(st.y,.86,1.45),N0=ee.smoothstep(Dt+.055*Math.sin(18*st.y),4.13,4.97),I0=V0(mt,mt()<.81-.19*u0?2:0);I0.r*=1.31+.19*y0-.09*u0,I0.b*=.78-.09*y0+.12*u0,I0.multiplyScalar((P(mt,.94,1.82)+y0*.42)*(.8+.2*y0)*(1-.35*N0)),u.add(Mt,I0),e0>.55&&Pt()<u0*(.13+.32*N0)*y0&&(tt.applyAxisAngle(Z,P(Pt,1.45,3.17)),Lt.crossVectors(tt,Z).normalize(),Mt.makeBasis(Lt,tt,Ct.crossVectors(Lt,tt)),Mt.scale(Ct.setScalar(W0*P(Pt,.72,.98))).setPosition(st),u.add(Mt,I0.multiplyScalar(P(Pt,1.15,1.45))))}}}for(const R of[-1,1]){const W=et(Le,-.3,R*1.6),H=et(Le,-3.7,R*1.6);Ot(...W,...H,R>0?1.1:.74,.68)}Ot(O0.x0+.6,O0.z1-.55,O0.x1-2.2,O0.z1-.55,.85,.7),Ot(O0.x0+.5,O0.z0+.8,O0.x0+.5,O0.z1-2.6,.95,.7),Ot(O0.x0+1.2,O0.z0+.5,O0.x1-3,O0.z0+.5,.8,.6);{const R=Math.round(9e3*A);for(let W=0;W<R;W++){const H=P(c,O0.x0+.9,O0.x1-.3),O=P(c,O0.z0+.9,O0.z1-1);if(Oa(H,O))continue;const V=new z0(P(c,.05,.1),P(c,.12,.2),P(c,.025,.045));E0(w,H,0,O,P(c,-.35,.35),c()*6.3,P(c,-.3,.3),P(c,.06,.11),V)}}for(const R of Sc.trees.slice(1)){const[W,H]=R.point;I(W,0,H,W,R.trunk+.54,H,.065,.04),D(W,R.trunk+R.crownHeight/2,H,R.crown/2,960,1,h,.076),C.push({x:W,z:H,r:.15})}for(const R of Es.cypresses)l0(R.at[0],R.at[1],R.height);for(const R of sn.planters){const W=R.id===Es.lamp.bed?Nt(!0):void 0,H=(R.o[0]+R.o[1])/2;Ot(...et(We,R.s[0],H),...et(We,R.s[1],H),R.planting.height,.34);for(let O=R.s[0]+.2;O<R.s[1];O+=.37){const[V,J]=et(We,O,H),Z=R.id==="elena-south-east-bed-mouth"&&O<1.8,tt=P(b0,1.14,1.38);D(V,Z?tt-.075:tt,J,Z?.159:.245,126,0,h,.068,{col:()=>new z0(.85,.15,.025),frac:.12,sc:g,size:.044})}W==null||W()}{const R=a0(23302358),W=a0(23302367),H=new Ho(2,2,2,32,10,4).toNonIndexed(),O=H.getAttribute("position");for(let qt=0;qt<O.count;qt++){const Dt=O.getX(qt),$t=O.getY(qt),u0=O.getZ(qt),M0=1-ee.smoothstep(Dt,-1,-.72),W0=ee.smoothstep($t,.38,1),y0=3.51+1.64*Dt+M0*.07*u0*u0-.035*(1-M0)*W0,I0=.097+(1.28-.94*M0+.042*Math.cos(6*y0+u0)+.026*Math.sin(15*y0)-.042*u0*u0-.097)*(.5+.5*$t),H0=ee.smoothstep(I0,.16,.39),te=.012*Math.sin(11*y0+5*$t),X0=-1.125+.072*u0+H0*(.041-.014*W0+te+u0*(.047-.021*W0-.021*M0)),[se,ie]=et(We,y0,X0);O.setXYZ(qt,se,I0,ie)}H.computeVertexNormals(),x.push(H);const V=new Qo,J=new Q,Z=new Q;for(let qt=0;qt<O.count;qt+=3){V.setFromAttributeAndIndices(O,qt,qt+1,qt+2),V.getNormal(J);const Dt=J.x*We.cx+J.z*We.cz,$t=Math.max(Dt,Math.abs(J.x*We.ax+J.z*We.az),J.y,0),u0=Math.floor(V.getArea()*$t*2130*Math.sqrt(A)+R());for(let M0=0;M0<u0;M0++){Z.lerpVectors(V.a,V.b,R()).lerp(V.c,1-Math.sqrt(R()));const[,W0]=x0(We,Z.x,Z.z),y0=Math.min(P(R,.052,.085),.87*(W0+1.222),.87*(Z.y-.153));if(y0<.036)continue;const N0=V0(R,R()<.24?2:0).multiplyScalar(P(R,.86,1.53)+.32*Z.y);if(E0(u,Z.x,Z.y,Z.z,P(R,.34,2.57),R()*6.28,R()*6.28,y0,N0),Z.y>1.13&&Dt>.2&&W()<.012)for(let I0=0;I0<4;I0++)E0(g,Z.x,Z.y,Z.z,W()*6,I0*2.4,W()*6,.036,new z0(.87,.081,.018))}}const tt=a0(23302196),gt=Es.lamp,st=i.geo.getAttribute("position");for(const[qt,Dt,$t]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let u0=0;u0<46;u0++){const[M0,W0]=et(We,qt+P(tt,-.036,.036),Dt+P(tt,-.018,.018)),y0=P(tt,.54,1.18)*$t;zn.set(-P(tt,.16,1.08),2.4*u0,P(tt,-.3,.3),"YXZ"),Ys.compose(l1.set(M0,.104,W0),Mn.setFromEuler(zn),Xs.setScalar(y0));let N0=!0;for(let I0=0;I0<st.count;I0++){Z.fromBufferAttribute(st,I0).applyMatrix4(Ys);const[H0,te]=x0(We,Z.x,Z.z),X0=.094*y0*Math.abs(st.getY(I0));if(te-X0<-1.239||te+X0>-.856||Math.hypot(H0-gt.s,te-gt.o)<.096+X0||Z.y-X0<.168&&(H0-X0<.982||te-X0<-1.218||te+X0>-1.032)){N0=!1;break}}N0&&i.add(Ys,V0(tt,2).multiplyScalar(P(tt,.71,1.85)))}const Mt=a0(2265067);for(let qt=0;qt<24;qt++){const[Dt,$t]=et(We,1.143+P(Mt,-.012,.012),-1.541+P(Mt,-.012,.012)),u0=P(Mt,.19,1.03);E0(i,Dt,-.001,$t,-u0,.55+P(Mt,-.23,.305),P(Mt,-.09,.09),P(Mt,.073,.114)+.033*u0,V0(Mt,2).multiplyScalar(P(Mt,.82,1.68)))}const Lt=(qt,Dt,$t)=>{const[u0,M0]=et(We,qt,Dt);return new Q(u0,$t,M0)},Ct=a0(22872330),ut=new Q,ct=(qt,Dt,$t,u0)=>I(qt.x,qt.y,qt.z,Dt.x,Dt.y,Dt.z,$t,u0),pt=[1.848,-1.073,1.288];let kt=Lt(1.88,-1.146,.096);for(const[qt,Dt,$t,u0]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...pt,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const M0=Lt(qt,Dt,$t);ct(kt,M0,.015,.011),kt=M0;for(let W0=0;W0<4;W0++){const y0=qt-u0*(1-.45*W0),N0=W0===0?-.963:P(Ct,-1.09,-.976),I0=Lt(y0,N0,$t+P(Ct,-.075,.156));ct(M0,I0,.007,.003);for(let H0=0;H0<Math.round(48*A);H0++)ut.lerpVectors(M0,I0,Ct()),E0(h,ut.x,ut.y,ut.z,Ct()*3,2.4*H0,Ct()*6,P(Ct,.038,.081),V0(Ct).multiplyScalar(P(Ct,.92,1.64)));if(W0===0&&($t<.4||$t>1.2))for(let H0=0;H0<9;H0++)ut.lerpVectors(M0,I0,P(Ct,.7,1)),E0(g,ut.x,ut.y,ut.z,2.4*H0,Ct()*6,Ct()*6,P(Ct,.023,.043),new z0(.92,P(Ct,.035,.14),.012))}}const wt=a0(22872358),mt=(qt,Dt,$t,u0=1)=>{const M0=new Q,W0=new Q,y0=new Q,N0=new Q,I0=new Q,H0=new Ve;let te=wt()*Math.PI;for(const[X0,se,ie]of Dt){const de=Lt(X0,se,ie);ct(qt,de,$t,.76*$t),$t*=.76,M0.subVectors(de,qt).normalize();const le=.011/(A*qt.distanceTo(de));for(let me=le*wt();me<1;me+=le*P(wt,.49,1.69)){ut.lerpVectors(qt,de,me),te+=P(wt,.88,2.18),W0.set(0,1,0),Math.abs(M0.y)>.93&&W0.set(1,0,0),W0.cross(M0).normalize().applyAxisAngle(M0,te);const Je=u0*P(wt,.039,.067)*(.83+Math.min(.25,55*$t));for(const bo of[-1,1]){y0.copy(W0).multiplyScalar(bo).applyAxisAngle(M0,P(wt,-.35,.35)),y0.addScaledVector(M0,P(wt,.16,.85)),y0.y+=P(wt,-.24,.42),y0.normalize(),N0.crossVectors(y0,M0).normalize().applyAxisAngle(y0,P(wt,-.89,.89)),H0.makeBasis(N0,y0,I0.crossVectors(N0,y0)),H0.scale(I0.setScalar(Je*P(wt,.72,1.07))).setPosition(ut);const Jo=V0(wt,wt()<.3?2:0).multiplyScalar(P(wt,.79,1.53));h.add(H0,Jo)}}qt=de}return qt},Pt=mt(Lt(...pt),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),_t=mt(Pt,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),e0=mt(Pt,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);mt(_t,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),mt(_t,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const Bt=mt(Lt(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),Qt=mt(Bt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);mt(Bt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),mt(Bt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),mt(Qt,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),mt(Qt,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),mt(Qt,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),mt(e0,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),mt(e0,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const R of sa){const[W,H,O,V]=R;for(let J=0;J<3800*A;J++){const Z=c(),tt=c(),gt=pt=>(1-tt)*(W[pt]+(H[pt]-W[pt])*Z)+tt*(V[pt]+(O[pt]-V[pt])*Z),st=gt(0),Mt=gt(1),Lt=P(c,-.38,.38),Ct=c()*6.28,ut=P(c,.035,.076),ct=V0(c,2);Math.hypot(st+154.68,Mt-61.42)<.445||E0(w,st,.098,Mt,Lt,Ct,0,ut,ct)}}{const R=a0(23422539);for(let W=0;W<3;W++){const H=W*2.4;for(let O=0;O<5;O++){const V=H+P(R,-.35,.39),J=.094+.016*O+P(R,-.007,.007),Z=new jo(1,0);Z.scale(P(R,.013,.027),P(R,.007,.014),P(R,.021,.043)),Z.rotateY(V+P(R,-.82,.82)),Z.translate(G0+J*Math.sin(V),.095,R0+J*Math.cos(V)),v.push(Z)}}for(let W=0;W<37;W++){const H=R()*Math.PI*2,O=P(R,.137,.257),V=G0+O*Math.sin(H),J=R0+O*Math.cos(H),Z=R()<.39,tt=Math.floor(P(R,3,8));for(let gt=0;gt<tt;gt++){const st=Z?new z0(.29,.19,.058):V0(R,2),Mt=P(R,.022,.047);zn.set(P(R,.43,1.26),H+gt*2.4,P(R,-.21,.21),"YXZ"),l1.set(V+P(R,-.009,.009),.097,J+P(R,-.009,.009)),Xs.set(Mt*P(R,1.55,2.65),Mt,Mt),w.add(Ys.compose(l1,Mn.setFromEuler(zn),Xs),st.multiplyScalar(P(R,.61,1.32)))}}}for(const R of[-1,1]){const[W,H]=et(ze,-1.55,R*1.34);for(let J=0;J<24;J++)E0(l,W,J0+.08,H,-P(b0,.14,.83),J*2.4,0,P(b0,.65,1.42),V0(b0,0));const[O,V]=et(ze,xo-1.65,R*.83);z.obox(O,V,1,0,.013,.013,2.82,3.46),D(O,2.78,V,.36,325,1,h,.075);for(let J=0;J<6;J++){const Z=J*2.39;for(let tt=0;tt<11;tt++)E0(h,O+Math.cos(Z)*.22,2.73-tt*.05,V+Math.sin(Z)*.22,2.1,Z+tt,0,.135,V0(b0,0))}}Kt(-122.57,81.95,7.1),P0(-138.07,82.45,4.3,2.2,!0),P0(-142.07,86.45,5.7,3.4,!1),P0(-139.07,98.45,5.5,2.6,!1);for(const[R,W]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])Tt(R,W,2.6);Ot(-137.88,92.2,-134.84,98.71,1.44,.8);for(let R=0;R<32;R++){const W=R/32,H=-138.39+W*3.68,O=90.36+W*8.22;D(H,P(b0,1.27,1.48),O,P(b0,.21,.32),90,1,h,.085,{col:()=>new z0(.71,.024,.04),frac:.085,sc:g,size:.057})}Ot(-134.96,98.59,-136.61,99.59,1.42,.66);for(let R=0;R<9;R++)D(-134.95-R*.2,1.37,98.66+R*.12,.235,80,1,h,.08,{col:()=>new z0(.71,.024,.04),frac:.09,sc:g,size:.055});Ot(-135.95,83.3,-125,82.1,1.15,.65),Ot(-124.9,82.1,-118.3,83.5,1.14,.69),Ot(-118.2,86.22,-117.1,93.57,1.04,.85),Ot(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[R,W]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])Tt(R,W,2.38);P0(-112.4,84.9,5.7,3.3,!1),Kt(-111.8,89.3,8.7),l0(-115.2,86.8,5.4);const Yt=a0(23612202);for(const R of[-1,1]){const W=(Z,tt,gt)=>{const[st,Mt]=et(f0,Ne.a0+Z,R*tt);return[st,h0+gt,Mt]},H=W(.58,1.18,0),O=W(.26,1.09,1.19),V=W(.205,.99,2.28);I(...H,...O,.031,.019),I(...O,...V,.019,.013);const J=R>0?6:3;for(let Z=0;Z<J;Z++){const tt=.24+.77*Z/(J-1),gt=R>0&&(Z===2||Z===4||Z===5),st=W(.095,tt+.08,2.47+Yt()*.055),Mt=W(-.21,tt,gt?2.74+Yt()*.26:2.45+Yt()*.12);I(...V,...st,.01,.007),I(...st,...Mt,.007,.004);const Lt=W(-.25,tt-.08,Mt[1]-h0-.16);I(...Mt,...Lt,.004,.002);for(const[Ct,ut]of[[st,Mt],[Mt,Lt]])for(let ct=0;ct<29*A;ct++){const pt=Yt(),kt=Ct[0]+pt*(ut[0]-Ct[0]),wt=Ct[1]+pt*(ut[1]-Ct[1]),mt=Ct[2]+pt*(ut[2]-Ct[2]);E0(h,kt,wt,mt,Yt()*3,ct*2.4,Yt()*6,P(Yt,.064,.125),V0(Yt,1).multiplyScalar(P(Yt,.78,1.68))),gt&&ct%4===0&&E0(p,kt,wt,mt,Yt()*6,Yt()*6,Yt()*6,.078,hs(Yt))}}}const v0=a0(2361),k0=(R,W,H=.065)=>{const[O,V]=et(f0,Ne.a1-H,R);return[O,h0+W,V]},Z0=k0(-.74,.65),Te=k0(-.49,1.06);I(...k0(-1.09,0,.2),...Z0,.026,.018),I(...Z0,...Te,.018,.012);for(const R of[-.96,-.69,-.38,-.16,.31,.72,.94]){const W=k0(R*.78-.13,P(v0,1.43,1.89)),H=k0(R,P(v0,1.94,2.24),.1);I(...Te,...W,.008,.005),I(...W,...H,.005,.002);for(let O=0;O<42*A;O++){const V=v0(),J=W[0]+V*(H[0]-W[0]),Z=W[1]+V*(H[1]-W[1]),tt=W[2]+V*(H[2]-W[2]);E0(h,J,Z,tt,v0()*3,O*2.4,v0()*6,P(v0,.055,.098),V0(v0,1))}}const ke=(R,W,H,O,V,J,Z)=>{const tt=W<0||R<0,gt=tt?.138:.385,st=a0(Z),Mt=new jo(1,3),Lt=Mt.getAttribute("position"),Ct=kt=>Math.sign(kt)*Math.pow(Math.abs(kt),tt?.47:.86),ut=gt+V*.42;for(let kt=0;kt<Lt.count;kt++){const wt=Lt.getX(kt),mt=Lt.getY(kt),Pt=Lt.getZ(kt),_t=Math.sin(8*wt+4*mt+12*Pt+Z),e0=W+O*Ct(Pt),[Bt,Qt]=et(ft,-R+H*Ct(wt)+.0101*e0,e0);Lt.setXYZ(kt,Bt,ut+V*Ct(mt)*(.58+.045*_t),Qt)}Mt.computeVertexNormals(),x.push(Mt);const ct=new Q,pt=new Q;for(let kt=0;kt<J*A;kt++){const wt=3*Math.floor(st()*Lt.count/3);if(ct.fromBufferAttribute(Lt,wt).lerp(pt.fromBufferAttribute(Lt,wt+1),st()),ct.lerp(pt.fromBufferAttribute(Lt,wt+2),1-Math.sqrt(st())),ct.y<(tt?.198:gt+.004))continue;const mt=ee.smoothstep(ct.y,ut,gt+V),Pt=V0(st,1).multiplyScalar(P(st,.65,1.28)+.46*mt);tt||Pt.multiplyScalar(.68),Pt.r*=1.18+.3*mt,E0(u,ct.x,ct.y,ct.z,P(st,.25,1.82),kt*2.4,st()*6.28,P(st,.036,tt?.063:.074),Pt)}};ke(1.128,-1.347,.162,.382,.235,2950,28001),ke(1.38,-1.128,.205,.161,.224,1820,28002),ke(1.17,1.27,.16,.22,.13,400,29671),ke(1.46,1.55,.21,.18,.16,460,29672),ke(1.23,1.91,.19,.22,.19,510,29673);for(const[R,[W,H,O,V]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())ke(-1.15,W,O,H,V,610,21970+R);const xe=a0(2197),C0=a0(2799),K0=[],he=(R,W,H)=>{const[O,V]=et(ft,R+.0101*W,W);return new Q(O,H,V)},ye=(R,W,H)=>{I(R.x,R.y,R.z,W.x,W.y,W.z,H?.005:.009,.002,H?b:K0);const O=new Q,V=Math.round((H?16:24)*A);for(let J=0;J<V;J++){O.lerpVectors(R,W,.09+.91*(J+1)/V);const Z=H?P(C0,.22,1.44):P(C0,1.32,2.68),tt=H?P(C0,.031,.068):P(C0,.075,.148),gt=V0(C0,1).multiplyScalar(P(C0,.54,1.26));H?gt.multiply(new z0(1.74,1.11,1.44)):gt.multiply(new z0(1.48,1.23,1.06)),E0(H?u:h,O.x,O.y,O.z,Z,2.4*J,C0()*6.28,tt,gt)}};for(let R=0;R<28;R++){const W=-1.53+R*.112,H=he(1.15,W,.115),O=he(P(xe,1.1,1.19),W,P(xe,.19,.28));I(H.x,H.y,H.z,O.x,O.y,O.z,.014,.009);for(let V=0;V<6;V++){const J=he(P(xe,1.01,1.3),W+P(xe,-.096,.096),P(xe,.34,.43)+.027*Math.cos(R*.45));ye(O,J,!0)}}const Ee=R=>dt(R.map(([W,H,O,V])=>{const J=he(W,H,O),[Z,tt]=x0(f0,J.x,J.z);return[Z,tt,O,V]}),K0),Ue=[Ee([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Ee([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Ee([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Ee([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Ee([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Ee([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const Me=a0(21972799);for(const[R,W]of Ue.entries()){const H=R===0?11:31;for(let O=0;O<H;O++){const V=W.getPointAt((R===0?.59:.38)+(R===0?.41:.62)*O/(H-1)),[J,Z]=x0(ft,V.x,V.z),tt=he(P(xe,1.38,1.66),Z+P(xe,-.13,.13),V.y+P(xe,-.33,.26));ye(V,tt,!1);const gt=V.clone().lerp(tt,.64);ye(gt,he(J-.0101*Z-.12,Z+P(xe,-.16,.16),tt.y+.14),!1);const st=2+Math.floor(4*Me());for(let Mt=0;Mt<st;Mt++){const Lt=V.clone().lerp(tt,P(Me,.22,.98)),Ct=he(P(Me,1.26,1.62),Z+P(Me,-.12,.12),Lt.y+P(Me,-.23,.09));ye(Lt,Ct,!1)}}}{const R=U1.walls.find(ut=>ut.id===Es.sign.wall),[W,H]=R.points,O=Q0(W,[H[0]-W[0],H[1]-W[1]]),V=(ut,ct,pt)=>{const[kt,wt]=et(O,ut,-R.thickness/2-pt);return new Q(kt,ct,wt)},J=a0(23422286),Z=a0(22862342),tt=(ut,ct,pt,kt,wt)=>{I(ut.x,ut.y,ut.z,ct.x,ct.y,ct.z,pt,kt);const mt=new Q;for(let Pt=0;Pt<Math.round(wt*A);Pt++){mt.lerpVectors(ut,ct,J());const _t=V0(J,1).multiplyScalar(P(J,.85,1.72));E0(h,mt.x,mt.y,mt.z,P(J,.44,2.62),Pt*2.4,P(J,-.8,.8),P(J,.041,.083),_t)}},gt=V(1.76,.064,.29),st=V(1.65,.52,.139),Mt=V(1.71,.93,.115),Lt=V(1.44,1.34,.136);tt(gt,st,.026,.019,8),tt(st,Mt,.019,.014,16),tt(Mt,Lt,.014,.009,25);const Ct=[[Lt,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[Lt,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[Mt,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[st,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[ut,ct]of Ct){let pt=ut;for(const[kt,[wt,mt]]of ct.entries()){const Pt=V(wt,mt,P(J,.11,.195));tt(pt,Pt,.009-.0014*kt,.006-.001*kt,kt===0?19:10);const _t=V(wt+.04,mt+P(J,-.07,.054),P(J,.2,.26));tt(Pt,_t,.003,.001,12);const e0=mt>1?5:3;for(let Bt=0;Bt<e0;Bt++){const Qt=pt.clone().lerp(Pt,(Bt+.5)/e0),[qt]=x0(O,Qt.x,Qt.z),Dt=V(qt+P(Z,-.035,.075),Math.min(1.51,Qt.y+P(Z,-.108,.072)),P(Z,.206,.312));tt(Qt,Dt,.003,.001,29)}pt=Pt}}for(let ut=0;ut<52;ut++){const ct=V(P(J,1.42,1.95),.07,P(J,.255,.36)),pt=V(P(J,1.16,2.17),P(J,.24,.56),P(J,.15,.56));tt(ct,pt,.007,.002,23)}}{const R=a0(228719),W=a0(228759),H=new jo(1,2),O=H.getAttribute("position"),V=ut=>Math.sign(ut)*Math.pow(Math.abs(ut),.65);for(let ut=0;ut<O.count;ut++){const ct=V(O.getX(ut)),pt=V(O.getY(ut)),kt=V(O.getZ(ut)),[wt,mt]=et(lt,-1.014+.29*ct,-.952+.052*kt),Pt=.348-.045*ct+.014*Math.sin(7*ct+3*kt);O.setXYZ(ut,wt,.052+(.5+.5*pt)*(Pt-.052),mt)}H.computeVertexNormals(),x.push(H);for(const[ut,ct]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let pt=0;pt<9;pt++){const[kt,wt]=et(lt,ut+P(R,-.021,.021),P(R,-.974,-.935)),mt=pt%3-1,[Pt,_t]=et(lt,ut+P(R,-.038,.043),-.948+mt*.047+P(R,-.013,.013)),e0=ct+P(R,-.032,.023)-.022*Math.abs(mt);I(kt,0,wt,Pt,e0,_t,.003,.001);for(let Bt=0;Bt<3;Bt++)E0(h,Pt,e0,_t,P(R,.46,1.37),pt*1.84+Bt*2.14,P(R,-.49,.49),P(R,.029,.048),V0(R,2))}const J=new Qo,Z=new Q,tt=new Q,gt=new Q,st=new Q,Mt=new Q,Lt=new Ve,Ct=a0(228764);for(let ut=0;ut<O.count;ut+=3){J.setFromAttributeAndIndices(O,ut,ut+1,ut+2).getNormal(tt);const ct=-tt.x*lt.cx-tt.z*lt.cz,pt=tt.x*lt.ax+tt.z*lt.az,kt=Math.max(.09,ct,-pt,.87*tt.y),wt=Math.floor(5400*Math.sqrt(A)*J.getArea()*kt+W());for(let mt=0;mt<wt;mt++){Z.lerpVectors(J.a,J.b,W()).lerp(J.c,1-Math.sqrt(W()));const Pt=Z.y<.177;if(Pt&&(Z.y<.074||ct<.15))continue;const _t=Pt?Ct:W;gt.set(0,1,0),Math.abs(tt.y)>.95&&gt.set(1,0,0),gt.cross(tt).normalize().applyAxisAngle(tt,_t()*6.28).addScaledVector(tt,P(_t,.29,.96)).normalize(),st.crossVectors(gt,tt).normalize().applyAxisAngle(gt,P(_t,-.64,.64)),Lt.makeBasis(st,gt,Mt.crossVectors(st,gt));const[e0,Bt]=x0(lt,Z.x,Z.z),Qt=Math.min(P(_t,.037,.059),.88*(e0+1.356),.88*(-.818-Bt)),qt=V0(_t,2).multiplyScalar(P(_t,.65,1.31)+.48*ee.smoothstep(Z.y,.21,.39));qt.r*=1.23,qt.b*=.63,h.add(Lt.scale(Mt.setScalar(Qt)).setPosition(Z),qt)}}}{const R=a0(23582367),W=a0(21962245),H=(ct,pt,kt)=>{const[wt,mt]=et(lt,ct,pt);return new Q(wt,kt,mt)},O=ct=>{dt(ct.map(([mt,Pt,_t,e0])=>{const[Bt,Qt]=x0(f0,...et(lt,mt,Pt));return[Bt,Qt,_t,e0]}),K0);const[pt,kt,wt]=ct[ct.length-1];return H(pt,kt,wt)},V=(ct,pt,kt,wt)=>I(ct.x,ct.y,ct.z,pt.x,pt.y,pt.z,kt,wt,K0);O([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const J=O([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),Z=O([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),tt=O([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),gt=[[J,-.862,.51,2.72],[J,-.96,.73,2.98],[J,-1.18,.64,3.18],[J,-1.29,.91,2.92],[J,-1.33,.37,3.14],[tt,-1.13,1.09,3.22],[tt,-1.39,.82,3.435],[tt,-1.63,.51,3.43],[tt,-1.71,1.1,3.16],[tt,-1.89,.81,3.448],[Z,-1.66,.56,2.81],[Z,-1.93,.42,3.15],[Z,-2.18,.59,3.01],[Z,-2.12,.88,3.31],[Z,-2.02,1.09,2.94],[Z,-1.99,.56,2.76],[J,-1.21,.65,2.635],[tt,-1.66,.69,3.2],[Z,-1.99,.59,3.3]],st=new Q;for(const[ct,pt,kt,wt]of gt){const mt=H(pt,kt,wt);V(ct,mt,P(R,.009,.015),.006);for(let Pt=0;Pt<12;Pt++){const _t=Pt*2.4+P(R,-.44,.44),e0=P(R,.072,.213),Bt=ct.clone().lerp(mt,P(R,.26,.98)),Qt=wt+P(R,-.12,.186),qt=Math.max(Math.min(Qt,Bt.y)<2.98?.444:.22,kt+e0*Math.cos(_t)),Dt=H(pt+e0*Math.sin(_t),qt,Qt);V(Bt,Dt,.004,.002);const $t=ee.smoothstep(Qt,2.68,3.49),u0=Math.round(42*A);for(let M0=0;M0<u0;M0++){const W0=Math.sqrt((M0+W())/u0);st.lerpVectors(Bt,Dt,W0);const y0=$t*W0,N0=V0(W,W()<.39+.61*y0?2:1).multiplyScalar(P(W,.73,1.48)+y0*1.17);N0.r*=1.05+.51*y0,E0(h,st.x,st.y,st.z,P(W,.38,2.65)-.29*y0,_t+2.4*M0,W()*6.28,P(W,.05,.091),N0)}}}const Mt=H(-1.64,.36,3.124),Lt=H(-1.48,-.05,3.018),Ct=H(-1.454,-.247,2.862);V(tt,Mt,.014,.011),V(Mt,Lt,.011,.009),V(Lt,Ct,.009,.008);const ut=a0(21962248);for(const[ct,pt,kt,wt]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const mt=H(ct,pt,kt);V(Ct,mt,.007,.004);for(let Pt=0;Pt<7;Pt++){const _t=2.4*Pt,e0=Ct.clone().lerp(mt,P(ut,.31,.98)),Bt=H(ct+wt*Math.cos(_t),pt+.038*Math.sin(_t),kt+P(ut,-.107,.073));V(e0,Bt,.003,.0015);const Qt=Math.round(34*A);for(let qt=0;qt<Qt;qt++){st.lerpVectors(e0,Bt,Math.sqrt((qt+ut())/Qt));const Dt=V0(ut,ut()<.39?2:1).multiplyScalar(P(ut,.73,1.48));E0(h,st.x,st.y,st.z,P(ut,.87,2.73),_t+qt*2.4,ut()*6.28,P(ut,.043,.079),Dt)}}}}{const R=a0(21962287),W=a0(22872197),H=(Ct,ut,ct)=>{const[pt,kt]=et(lt,Ct,-ct);return new Q(pt,ut,kt)},O=(Ct,ut,ct,pt)=>I(Ct.x,Ct.y,Ct.z,ut.x,ut.y,ut.z,ct,pt),V=H(1.13,.31,.34),J=H(1.19,1.39,.27),Z=H(1.04,1.67,.236),tt=H(.82,2.08,.268);O(V,J,.032,.022),O(J,Z,.022,.016),O(Z,tt,.016,.011);const gt=[[tt,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[tt,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[Z,[[.81,1.92],[.69,1.86],[.65,1.61]]],[J,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[tt,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[tt,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[Z,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[Ct,ut]of gt){let ct=Ct;for(const[pt,[kt,wt]]of ut.entries()){const mt=H(kt,wt,P(R,.295,.359));O(ct,mt,.011-.0015*pt,.009-.0014*pt);const Pt=wt>2.3?10:4;for(let _t=0;_t<Pt;_t++){const e0=ct.clone().lerp(mt,(_t+.5)/Pt),Bt=H(kt+P(R,-.018,.098),wt+P(R,Math.abs(kt)<.46?-.01:-.075,.132),P(R,.326,.459));O(e0,Bt,.004,.0018);const Qt=new Q;for(let Dt=0;Dt<Math.round(9*A);Dt++)Qt.lerpVectors(e0,Bt,W()),E0(h,Qt.x,Qt.y,Qt.z,P(W,.42,2.41),Dt*2.4,W()*6.28,P(W,.048,.103),V0(W,1));if(_t%4===0)continue;const qt=hs(W);for(let Dt=0;Dt<Math.round(13*A);Dt++)Qt.lerpVectors(e0,Bt,P(W,.42,1)),E0(p,Qt.x,Qt.y,Qt.z,W()*6,W()*6,W()*6,P(W,.027,.059),qt.clone().multiplyScalar(P(W,.65,1.34)))}ct=mt}}const st=a0(228741),Mt=a0(219641),Lt=[[tt,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[tt,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[Z,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[Z,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[tt,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[tt,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[tt,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[Ct,ut]of Lt){let ct=Ct;for(const[pt,kt]of ut){const wt=H(pt,kt,P(st,.355,.452));O(ct,wt,ct===Ct?.016:.01,.007);for(let mt=0;mt<8;mt++){const Pt=ct.clone().lerp(wt,(mt+.5)/8),[_t]=x0(lt,Pt.x,Pt.z),e0=P(st,-.132,.205),Bt=H(_t+P(st,-.094,.094),Math.max(Math.abs(_t)<.6?2.56:0,Pt.y+e0),P(st,.367,.592));O(Pt,Bt,.004,.0015);const Qt=new Q;for(let qt=0;qt<Math.round(24*A);qt++)Qt.lerpVectors(Pt,Bt,Mt()),E0(h,Qt.x,Qt.y,Qt.z,P(Mt,.32,2.7),qt*2.4,Mt()*6,P(Mt,.046,.091),V0(Mt).multiplyScalar(P(Mt,.86,1.72)));if(st()<.17)for(let qt=0;qt<6;qt++)Qt.lerpVectors(Pt,Bt,P(Mt,.7,1)),E0(p,Qt.x,Qt.y,Qt.z,Mt()*6,Mt()*6,Mt()*6,P(Mt,.026,.051),hs(Mt))}ct=wt}}}{const R=a0(22872196),W=new jo(1,7),H=W.getAttribute("position"),O=ct=>Math.sign(ct)*Math.pow(Math.abs(ct),.58);for(let ct=0;ct<H.count;ct++){const pt=H.getX(ct),kt=H.getY(ct),wt=H.getZ(ct),mt=.014*Math.sin(13*pt+9*wt+8*kt),Pt=O(kt),_t=.068*Math.sin(5*pt+1.7*wt)+.044*Math.cos(8*wt-3*pt),e0=.86+.545*Pt+(.5+.5*Pt)*_t,Bt=ee.smoothstep(Pt,-.96,-.08),Qt=ee.smoothstep(e0,.427,.62),qt=Qt*ee.smoothstep(pt,-.14,.75),Dt=1.145+.125*Bt+O(pt)*(.47+.111*Bt+mt-.055*Pt*Pt)+qt*(.269-.062*Pt+.026*Math.cos(8*wt+4*kt)),$t=-.56-.04*Bt+O(wt)*(.291+.024*Bt+mt-.052*Pt*Pt)-Qt*(.042+.029*Math.max(0,-wt))-.026*qt,[u0,M0]=et(lt,Dt,$t);H.setXYZ(ct,u0,e0,M0)}W.computeVertexNormals(),x.push(W);const V=new Q,J=new Q,Z=ct=>{const pt=3*Math.floor(ct()*H.count/3);V.fromBufferAttribute(H,pt).lerp(J.fromBufferAttribute(H,pt+1),ct()),V.lerp(J.fromBufferAttribute(H,pt+2),1-Math.sqrt(ct()))};for(let ct=0;ct<Math.round(4900*A);ct++){if(Z(R),V.y<.522)continue;const pt=ee.smoothstep(V.y,.34,1.4),kt=V0(R,2).multiplyScalar(P(R,.75,1.46)+pt*.69);E0(h,V.x,V.y,V.z,P(R,.12,2.36),ct*2.4,R()*6.28,P(R,.052,.082),kt)}const tt=a0(22872143);for(let ct=0;ct<38;ct++){const pt=.783+.835*(ct+tt())/38,kt=.303*ee.smoothstep(pt,1.4,1.61),[wt,mt]=et(lt,pt,P(tt,-.909,-.849)),[Pt,_t]=et(lt,pt+kt+P(tt,-.07,.117),P(tt,-.995,-.944)),e0=P(tt,.524,.736),Bt=.471;I(wt,.349,mt,wt,Bt,mt,.006,.004),I(wt,Bt,mt,Pt,e0,_t,.004,.002);for(let Qt=0;Qt<Math.round(37*A);Qt++){const qt=tt(),Dt=V0(tt,tt()<.44?2:0).multiplyScalar(P(tt,.82,1.51));E0(u,wt+qt*(Pt-wt),Bt+qt*(e0-Bt),mt+qt*(_t-mt),P(tt,.31,2.24),Qt*2.4,tt()*6,Math.min(.82*(Bt+qt*(e0-Bt)-.425),P(tt,.043,.079)),Dt)}}const gt=a0(25402196),st=a0(21962286);for(let ct=0;ct<340;ct++){Z(st);const[pt,kt]=x0(lt,V.x,V.z);if(V.y<.76||pt>.89||kt>-.51)continue;const[wt,mt]=et(lt,Math.max(.592,pt-P(st,.08,.175)),kt-.066),Pt=V.y+P(st,-.018,.131);I(V.x,V.y,V.z,wt,Pt,mt,.005,.002);for(let _t=0;_t<Math.round(15*A);_t++){const e0=st();E0(u,V.x+(wt-V.x)*e0,V.y+(Pt-V.y)*e0,V.z+(mt-V.z)*e0,P(st,.27,2.1),_t*2.4,st()*6,P(st,.045,.073),V0(st,2))}if(ct%2)for(let _t=0;_t<5;_t++)E0(u,wt,Pt,mt,st()*6,_t*2.4,st()*6,P(st,.023,.045),V0(gt,2))}const Mt=a0(21962327);for(let ct=0;ct<192;ct++){Z(Mt);const[pt,kt]=x0(lt,V.x,V.z);if(V.y<.55||kt>-.77&&V.y<1.25)continue;const[wt,mt]=et(lt,pt+P(Mt,-.024,.024),Math.max(-1.023,kt-(kt<-.77?.044:.016))),Pt=V.y+P(Mt,.012,.061);I(V.x,V.y,V.z,wt,Pt,mt,.004,.002);const _t=3+Math.floor(Mt()*4),e0=kt<-.83&&pt>.89&&Pt>.77&&Pt<1.24&&(pt>1.58||ct%2===0),Bt=Math.abs(pt-.85)<.035&&Pt>1.3&&Pt<1.4&&kt>-.86&&kt<-.68||Math.abs(pt-1.71)<.08&&Pt>1.37&&kt>-.8&&kt<-.71;for(let Qt=0;Qt<_t;Qt++){const qt=P(Mt,.68,1.25),Dt=e0?new z0(.49*qt,.63*qt,.99*qt):V0(gt,2).multiplyScalar(qt);Bt&&Dt.setRGB(.42*qt,.56*qt,.95*qt),E0(e0?g:u,wt,Pt,mt,P(Mt,.15,2.45),Qt*2.4+ct,Mt()*6.28,P(Mt,.021,.044),Dt)}}const Lt=a0(22872146),Ct=new Bi,ut=new Qo;Ct.direction.set(lt.cx,0,lt.cz);for(const[ct,pt]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[kt,wt]=et(lt,ct+P(Lt,-.036,.051),-1.12);Ct.origin.set(kt,pt-.052,wt);let mt=1/0;for(let Bt=0;Bt<H.count;Bt+=3)ut.setFromAttributeAndIndices(H,Bt,Bt+1,Bt+2),Ct.intersectTriangle(ut.a,ut.b,ut.c,!1,J)&&(mt=Math.min(mt,J.distanceTo(Ct.origin)));if(!Number.isFinite(mt))continue;Ct.at(mt,V);const[Pt,_t]=et(lt,ct,P(Lt,-1.026,-1.011));I(V.x,V.y,V.z,Pt,pt,_t,.0038,.002);for(let Bt=0;Bt<8;Bt++){const Qt=(Bt+Lt())*.096,qt=V0(Lt,2).multiplyScalar(P(Lt,.83,1.38));E0(u,V.x+Qt*(Pt-V.x),V.y+Qt*(pt-V.y),V.z+Qt*(_t-V.z),P(Lt,.33,2.18),Bt*2.4,Lt()*6,P(Lt,.029,.046),qt)}const e0=4+Math.floor(4*Lt());for(let Bt=0;Bt<e0;Bt++){const Qt=2.4*Bt,qt=.025*Math.sqrt(Bt/e0),[Dt,$t]=et(lt,ct+qt*Math.cos(Qt),-1.036),u0=pt+qt*Math.sin(Qt);I(Pt,pt,_t,Dt,u0,$t,.0016,.001);const M0=P(Lt,.89,1.38);E0(g,Dt,u0,$t,P(Lt,.69,1.84),P(Lt,-.43,1.44),Qt,P(Lt,.016,.027),new z0(.46*M0,.61*M0,1.04*M0))}}}{const R=lt,W=a0(21962287),H=a0(2287591),O=new jo(1,4),V=O.getAttribute("position"),J=pt=>Math.sign(pt)*Math.pow(Math.abs(pt),.66);for(let pt=0;pt<V.count;pt++){const kt=V.getX(pt),wt=V.getY(pt),mt=V.getZ(pt),Pt=.018*Math.sin(7*kt+9*mt+5*wt),_t=1-.24*ee.smoothstep(wt,-.36,.91),[e0,Bt]=et(R,-1-.035*wt+J(kt)*(.251+Pt)*_t,-.43+J(mt)*(.134+Pt)*_t);V.setXYZ(pt,e0,.815+J(wt)*(.462+Pt)-.044*kt+.028*mt,Bt)}O.computeVertexNormals(),x.push(O);const Z=O.getAttribute("normal"),tt=new Q,gt=new Q,st=new Q,Mt=new Q,Lt=new Q,Ct=new Q,ut=new Ve,ct=new Qo;for(let pt=0;pt<V.count;pt+=3){ct.setFromAttributeAndIndices(V,pt,pt+1,pt+2),st.fromBufferAttribute(Z,pt);const kt=-st.x*R.cx-st.z*R.cz,wt=.18+.82*ee.smoothstep(kt,-.45,.68),mt=Math.floor(ct.getArea()*wt*2950*Math.sqrt(A)+W());for(let Pt=0;Pt<mt;Pt++){if(tt.lerpVectors(ct.a,ct.b,W()).lerp(ct.c,1-Math.sqrt(W())),tt.y<.458)continue;Mt.set(0,1,0),Math.abs(st.y)>.94&&Mt.set(1,0,0),Mt.cross(st).normalize().applyAxisAngle(st,W()*Math.PI);const _t=ee.smoothstep(tt.y+P(W,-.108,.108),.68,1.32),e0=ee.smoothstep(.55*st.y+.36*kt+P(H,-.42,.42),-.25,.93),Bt=V0(W,2).multiplyScalar(P(W,.58,1.12)+.72*e0+.19*_t);Bt.r*=1.08+.34*e0,Bt.b*=.61,tt.y>1.17&&W()<.1&&Bt.setRGB(.37,.13,.036);for(const Qt of[-1,1]){Lt.copy(Mt).multiplyScalar(Qt).applyAxisAngle(st,P(H,-.51,.51)).addScaledVector(st,P(W,.26,1.08)),Lt.y+=P(W,-.27,.31)+.54*_t,Lt.normalize(),Ct.crossVectors(Lt,st).normalize().applyAxisAngle(Lt,P(W,-.78,.78)),ut.makeBasis(Ct,Lt,gt.crossVectors(Ct,Lt));const qt=P(W,.03,.051+.007*_t)*(.93+.18*e0)*ee.smoothstep(tt.y,.39,.49);ut.scale(gt.set(qt*P(H,.68,1.05),qt,qt)).setPosition(tt),u.add(ut,Bt.clone().multiplyScalar(P(W,.64,1.26)))}}}}Ot(-138.08,90.62,-137.92,92.25,1.44,.8);for(const R of s5)Ot(...R.from,...R.to,R.height,R.depth);for(const R of n5)Ft(...R.at,R.height,R.crown,R.lean);const uo=[h.build("leaves"),u.build("hedge-leaves"),l.build("big-leaves"),p.build("bougainvillea"),g.build("flowers"),f.build("fan-palms"),r.build("feather-palms"),d.build("feathery-trees"),i.build("blades"),w.build("lawn-tufts"),m.build("fallen-petals"),y.build("dry-leaves"),k.build("herbs"),vt.build("elena-straps")];if(z.vertexCount){const R=new U0(z.build(),e.ironBlack);R.castShadow=!0,R.receiveShadow=!0,a.add(R)}for(const R of uo)R&&a.add(R);const Re=(R,W,H)=>{if(!R.length)return;const O=en(R),V=new U0(O,W);V.castShadow=!0,V.receiveShadow=!0,V.name=H,a.add(V)};return Re(b,e.bark,"trunks"),S.length&&Re(S,ta(new z0(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),K0.push(...St),Re(K0,ta(new z0(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Re(E,e.palmBark,"palm-trunks"),Re(q,e.foliageCore,"hedge-cores"),Re(x,e.foliageCore,"foliage-cores"),Re(v,e.soilMound,"soil-mounds"),{group:a,obstacles:C,emitters:T}}function en(e){const o=[],t=[],n=[],s=[];for(const c of e){const h=(c.index,c),u=o.length/3,l=h.getAttribute("position"),p=h.getAttribute("normal"),g=h.getAttribute("uv");for(let f=0;f<l.count;f++)o.push(l.getX(f),l.getY(f),l.getZ(f)),p?t.push(p.getX(f),p.getY(f),p.getZ(f)):t.push(0,1,0),g?n.push(g.getX(f),g.getY(f)):n.push(0,0);if(h.index)for(let f=0;f<h.index.count;f++)s.push(h.index.getX(f)+u);else for(let f=0;f<l.count;f++)s.push(u+f);c.dispose()}const a=new Ro;return a.setAttribute("position",new we(o,3)),a.setAttribute("normal",new we(t,3)),a.setAttribute("uv",new we(n,2)),a.setIndex(o.length/3>65535?new vr(s,1):new gr(s,1)),a.computeBoundingSphere(),a}let Ye=[],mn=[];function Bo(e,o,t,n,s=28){const a=new xr(e.map(([c,h])=>new De(c,h)),s);return a.translate(o,t,n),a}function ec(e,o,t=0){for(const n of _o)if(Ws(n,e,o).d<=n.hw+t)return!0;for(const n of ao)if(vo(n,e,o,t))return!0;return e>O0.x0-t&&e<O0.x1+t&&o>O0.z0-t&&o<O0.z1+t}function x5(){const e=[];for(const t of _o)for(const n of Cl(t,t.front))e.push([po(n)]);e.push([po(ve(f0,-2.6,go+.01,-q0-.3,q0+.3))]);for(const{side:t,bays:n}of Gn)for(const s of n)e.push([po(ve(f0,s-an/2-.04,s+an/2+.04,t*(q0+.25),t*(q0+p1+.12)))]);e.push([po(ve(f0,Se.a0,Se.a1,-Se.hw,Se.hw))]),e.push([po(ve(f0,Ne.a0-.01,Ne.a1+.3,-1.7-.32,Ne.hw+.32))]),e.push([po(ve(qe,-1,ro+1.05,-ue-.3,ue+.3))]),e.push([po([[O0.x0,O0.z0],[O0.x1,O0.z0],[O0.x1,O0.z1],[O0.x0,O0.z1]])]);for(const t of sa)e.push([po(t)]);e.push([po(qr)]),e.push([po(ve(x1,-.4,4.55,-.6,.6))]),e.push([po(ve(ze,-1.2,xo+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([po(o)]),e}function po(e){const o=e.map(s=>[s[0],s[1]]),t=o[0],n=o[o.length-1];return(t[0]!==n[0]||t[1]!==n[1])&&o.push([t[0],t[1]]),o}function nr(e,o,t){for(const n of e){if(!Fe(o,t,n[0]))continue;let s=!1;for(let a=1;a<n.length;a++)Fe(o,t,n[a])&&(s=!0);if(!s)return!0}return!1}function Ko(e){return(o,t,n,s,a,c,h)=>{const u=(t+n)/2,l=(s+a)/2,p=e.p[0]+e.d[0]*u+e.n[0]*l,g=e.p[1]+e.d[1]*u+e.n[1]*l;o.obox(p,g,e.d[0],e.d[1],Math.abs(n-t),Math.abs(a-s),c,h)}}function b5(e,o,t,n,s,a){const c=(r,i)=>[o.p[0]+o.d[0]*r+o.n[0]*i,o.p[1]+o.d[1]*r+o.n[1]*i],h=c(t,.02),u=c(n,.02),l=c(n,a),p=c(t,a),g=s-a*.38;e.awning.quad([h[0],s,h[1]],[p[0],g,p[1]],[l[0],g,l[1]],[u[0],s,u[1]]),e.awning.quad([p[0],g,p[1]],[p[0],g-.2,p[1]],[l[0],g-.2,l[1]],[l[0],g,l[1]]);const f=Ko(o);for(const r of[t+.05,n-.05])f(e.ironB,r-.01,r+.01,0,a,g-.02,g)}function y5(e,o,t,n,s){const a=Ko(o),c=s/2;gs(e,a,t,.85,n+.1,n+2.15),a(e.timberDark,t-c,t+c,0,.95,n-.12,n);for(const i of[t-c+.1,t,t+c-.1])a(e.timberDark,i-.05,i+.05,0,.85,n-.3,n-.12);a(e.timber,t-c,t+c,.88,.95,n+.95,n+1);for(let i=t-c+.04;i<=t+c-.03;i+=.12)a(e.ironB,i-.009,i+.009,.9,.92,n,n+.95);for(const i of[-1,1]){a(e.timber,t+i*c-.035,t+i*c+.035,0,.95,n+.95,n+1);for(let d=.08;d<.9;d+=.12)a(e.ironB,t+i*c-.009,t+i*c+.009,d-.009,d+.009,n,n+.95)}const h=(i,d)=>[o.p[0]+o.d[0]*i+o.n[0]*d,o.p[1]+o.d[1]*i+o.n[1]*d],u=n+2.55,l=h(t-c-.15,0),p=h(t+c+.15,0),g=h(t+c+.15,1.15),f=h(t-c-.15,1.15),r=Math.hypot(1.15,.42);e.roof.quadUV([f[0],u-.42,f[1]],[g[0],u-.42,g[1]],[p[0],u,p[1]],[l[0],u,l[1]],[0,0],[s+.3,0],[s+.3,r],[0,r]),e.soffit.quad([l[0],u-.05,l[1]],[p[0],u-.05,p[1]],[g[0],u-.46,g[1]],[f[0],u-.46,f[1]]),a(e.terra,t-c-.15,t+c+.15,1.08,1.15,u-.5,u-.42);for(const i of[-1,1])a(e.timberDark,t+i*(c+.05)-.05,t+i*(c+.05)+.05,0,1.05,u-.5,u-.42),a(e.timberDark,t+i*(c+.05)-.04,t+i*(c+.05)+.04,0,.08,u-1.1,u-.42)}function M5(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const t=new ra(e);return t.colorSpace=lc,t.anisotropy=4,T0({key:"elena-lion",physical:!0,params:{map:t},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function ja(e,o,t,n,s=e.pane){const a=n-.51,[c,h]=et(o,t,0);for(const u of[-.077,.077])for(const l of[-.077,.077])j0(e.ironB,o,t+u-.006,t+u+.006,l-.006,l+.006,a,a+.245);if(o===f0){Ye.push(Bo([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],c,a+.202,h));for(const[g,f]of[[.252,.132],[.28,.084],[.345,.019]])Ye.push(new Zs(f,.004,6,24).rotateX(Math.PI/2).translate(c,a+g,h));const u=ve(o,t-.074,t+.074,-.074,.074);for(let g=0;g<u.length;g++){const[f,r]=u[g],[i,d]=u[(g+1)%u.length];s.quad([f,a,r],[i,a,d],[i,a+.244,d],[f,a+.244,r])}e.ironB.horizontal(ve(o,t-.083,t+.083,-.083,.083),a+.244,!1);let l=ve(o,t-.09,t+.09,-.09,.09),p=a-.012;for(const[g,f]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const r=ve(o,t-g,t+g,-g,g);for(let i=0;i<4;++i){const d=(i+1)%4;e.ironB.quad([l[i][0],p,l[i][1]],[l[d][0],p,l[d][1]],[r[d][0],a-f,r[d][1]],[r[i][0],a-f,r[i][1]])}l=r,p=a-f}e.ironB.horizontal(l,p,!1)}else j0(e.pane,o,t-.074,t+.074,-.074,.074,a,a+.245);j0(e.ironB,o,t-.09,t+.09,-.09,.09,a-.012,a+.01),Ye.push(Bo([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],c,a+.245,h)),o===f0?Ye.push(Bo([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],c,a-.07,h)):Ye.push(Bo([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],c,a-.07,h))}function ar(e,o,t,n,s,a,c,h){const u=[o.d[0]*Math.cos(c)*h+o.n[0]*Math.sin(c),o.d[1]*Math.cos(c)*h+o.n[1]*Math.sin(c)],l=o.p[0]+o.d[0]*t+o.n[0]*.03,p=o.p[1]+o.d[1]*t+o.n[1]*.03,g=l+u[0]*(n/2),f=p+u[1]*(n/2),r=[u[0]*h,u[1]*h];e.timber.obox(g,f,r[0],r[1],n,.035,s,s+.06),e.timber.obox(g,f,r[0],r[1],n,.035,a-.06,a);for(const i of[-1,1])e.timber.obox(g+u[0]*i*(n/2-.025),f+u[1]*i*(n/2-.025),r[0],r[1],.05,.035,s,a);for(let i=s+.08;i<a-.08;i+=.055)e.timber.obox(g,f,r[0],r[1],n-.08,.026,i,i+.035)}function ko(e,o,t,n,s,a,c,h=e.timber){o(h,t,t+.05,c,c+.035,s,a),o(h,n-.05,n,c,c+.035,s,a),o(h,t,n,c,c+.035,s,s+.06),o(h,t,n,c,c+.035,a-.06,a);for(let l=s+.08;l<a-.08;l+=.055)o(h,t+.04,n-.04,c+.005,c+.035-.004,l,l+.035)}function na(e,o,t,n,s,a,c,h=!1){const u=n/2+.06,l=.016,p=h?-.005:.01;for(let g=t-u+.05;g<=t+u-.04;g+=.105)o(e.ironG,g-l/2,g+l/2,c-l,c,s-.02,a+.02);for(const g of[s+.05,(s+a)/2,a-.05])o(e.ironG,t-u,t+u,c-l*1.4,c+.004,g-.012,g+.012),o(e.ironG,t-u-.01,t-u+.01,p,c,g-.01,g+.01),o(e.ironG,t+u-.01,t+u+.01,p,c,g-.01,g+.01);if(h)for(const g of[t-u,t+u])o(e.ironG,g-.008,g+.008,c-l,c,s-.02,a+.02);else for(let g=s+.2;g<a-.1;g+=.3)o(e.ironG,t-u-.008,t-u+.008,.02,c,g-.008,g+.008),o(e.ironG,t+u-.008,t+u+.008,.02,c,g-.008,g+.008);o(e.painted,t-u-.08,t+u+.08,0,c+.07,a+.03,a+.1),o(e.painted,t-u-.04,t+u+.04,0,c+.04,a+.1,a+.15),o(e.terra,t-u-.05,t+u+.05,0,c+.05,s-.1,s-.03)}let V1=[];function ni(e,o,t,n){e({obox:(a,c,h,u,l,p,g)=>V1.push([a,c,g,n])},o-.01,o+.01,0,.002,t,t+.01)}function gs(e,o,t,n,s,a){const c=n/2;ni(o,t,s-.11,c+.08);const h=.17;o(e.glass,t-c,t+c,-.02,.006,s,a),o(e.painted,t-c-.12,t-c,0,h,s-.02,a+.12),o(e.painted,t+c,t+c+.12,0,h,s-.02,a+.12),o(e.painted,t-c-.12,t+c+.12,0,h,a,a+.12),o(e.painted,t-c-.17,t+c+.17,0,h-.03,a+.12,a+.17),o(e.timberDark,t-.02,t+.02,0,.02,s,a),o(e.timberDark,t-c,t+c,0,.02,s+(a-s)*.62,s+(a-s)*.62+.04),o(e.terra,t-c-.14,t+c+.14,0,h+.07,s-.06,s),o(e.painted,t-c-.1,t+c+.1,0,h-.02,s-.11,s-.06)}function z5(e,o,t,n,s){const a=n/2,c=2.12,h=s()<.7?e.timber:e.timberDark;o(h,t-a,t+a,-.04,0,0,c);const u=n>1.15?2:1,l=n/u;for(let p=0;p<u;p++){const g=t-a+p*l;for(let f=0;f<3;f++){const r=.18+f*.64;o(h,g+.09,g+l-.09,0,.022,r,r+.52)}o(e.ironB,g+l*(p===0?.85:.15)-.015,g+l*(p===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-a-.09,t-a,-.04,.1,0,c+.09),o(e.timberDark,t+a,t+a+.09,-.04,.1,0,c+.09),o(e.timberDark,t-a-.09,t+a+.09,-.04,.1,c,c+.09),o(e.painted,t-a-.24,t-a-.09,0,.2,0,c+.24),o(e.painted,t+a+.09,t+a+.24,0,.2,0,c+.24),o(e.painted,t-a-.24,t+a+.24,0,.2,c+.09,c+.24),o(e.terra,t-a-.05,t+a+.05,0,.34,0,.11),o(e.ceramic,t+a+.32,t+a+.54,0,.015,1.55,1.72),o(e.coir,t-a+.08,t+a-.08,.36,.86,0,.018),o(e.timberDark,t-a+.06,t+a-.06,.34,.36,0,.02),o(e.painted,t-a-.4,t-a-.32,0,.025,1.18,1.28),o(e.painted,t-a-.385,t-a-.335,0,.012,1.28,2.2),s()<.55&&(o(e.ironG,t+a+.3,t+a+.58,0,.1,1,1.32),ni(o,t+a+.44,1,.13),o(e.ironB,t+a+.34,t+a+.54,.1,.106,1.24,1.26))}function ai(e,o,t,n){o(e.painted,t-.13,t+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(e.ironB,t-.1,t+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function oc(e,o,t,n){o(e.painted,t-.045,t+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(e.ironB,t-.06,t+.06,0,.05,s,s+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,n-.22,n-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function ci(e,o){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function S5(e,o,t){const n=Ko(o),s=(r,i,d=0)=>[o.p[0]+r*o.d[0]+d*o.n[0],i,o.p[1]+r*o.d[1]+d*o.n[1]],a=t?3.01:3.45,c=t?5.035:4.62,h=.1,u=-.17,l=t?.84:.76,p=t?.11:.98,g=p+l+(t?.3:.18),f=(r,i,d,w=d,x=o.H)=>{e.stucco.quadUV(s(i,w),s(r,d),s(r,x),s(i,x),[o.len-i,w],[o.len-r,d],[o.len-r,x],[o.len-i,x])};f(0,o.len,-.02,-.02,a),f(0,p,a),f(p+l,g,a),f(g+l,o.len,a);for(const r of[p,g]){const i=r+l;e.stucco.quad(s(r,a,u),s(r,a),s(r,c),s(r,c,u)),e.stucco.quad(s(i,a),s(i,a,u),s(i,c,u),s(i,c)),n(e.painted,r,i,u,.018,a-.036,a),e.painted.quad(s(r,a-.036),s(r,a-.036,.018),s(i,a-.036,.018),s(i,a-.036));const d=m=>c+4*h*m*(1-m);for(let m=0;m<12;m++){const y=r+l*m/12,k=r+l*(m+1)/12,M=d(m/12),z=d((m+1)/12);f(y,k,M,z),e.stucco.quad(s(y,M,u),s(y,M),s(k,z),s(k,z,u)),e.timberDark.quad(s(k,c-.04,u),s(y,c-.04,u),s(y,M,u),s(k,z,u))}e.glass.quad(s(i,a,u),s(r,a,u),s(r,c-.04,u),s(i,c-.04,u)),n(e.timberDark,r,i,u,-.08,c-.055,c-.024),e.timberDark.quad(s(r,c-.055,u),s(r,c-.055,-.08),s(i,c-.055,-.08),s(i,c-.055,u));for(const m of[r,i-.032])n(e.timberDark,m,m+.032,u,-.08,a,c-.055);const w=t?.385:.345,x=a+.014,v=c-.059;for(const m of[!1,!0]){const y=!t&&m&&r===p?80*Math.PI/180:0,k=Math.cos(y),M=Math.sin(y),z=m?i-.033-w*k:r+.033,b=-.073+w*M,S=(D,_,F)=>s(z+D*k+F*M,_,b-D*M+F*k),[E,,q]=S(0,0,0),C=Ko({p:[E,q],d:[o.d[0]*k-o.n[0]*M,o.d[1]*k-o.n[1]*M],n:[o.n[0]*k+o.d[0]*M,o.n[1]*k+o.d[1]*M]}),T=m?i-.033:r+.033;for(const D of[x+.12,v-.17])n(e.ironB,T-.011,T+.011,-.092,-.052,D,D+.05);const A=.036,I=(D,_,F,j)=>{C(e.timber,D,_,-.019,.019,F,j),e.timber.quad(S(D,F,-.019),S(D,F,.019),S(_,F,.019),S(_,F,-.019))};I(0,A,x,v),I(w-A,w,x,v);const G=(x+v)/2,L=t?21:11;for(const[D,_]of[[x,x+.05],[G-.03,G+.03],[v-.05,v]])I(A,w-A,D,_);for(const D of[x+.05,G+.03])for(let _=0;_<L;_++){const F=D+.003+_*(t?.0425:.041),j=A,B=w-A;e.timber.quad(S(B,F,.015),S(j,F,.015),S(j,F+.032,-.014),S(B,F+.032,-.014)),e.timberDark.quad(S(j,F,.015),S(B,F,.015),S(B,F+.026,-.014),S(j,F+.026,-.014)),e.timberDark.quad(S(j,F+.026,-.014),S(B,F+.026,-.014),S(B,F+.032,-.014),S(j,F+.032,-.014))}}}}function k5(e,o){const t=Ko(o),n=(v,m,y)=>[o.p[0]+v*o.d[0]+y*o.n[0],m,o.p[1]+v*o.d[1]+y*o.n[1]],s=(v,m,y,k,M,z,b)=>{t(v,m,y,k,M,z,b),v.quad(n(m,z,k),n(m,z,M),n(y,z,M),n(y,z,k))},a=2.96,c=5.16,h=o.len-.095,u=v=>o.len-.126*v,l=(v,m,y)=>{const k=A=>[n(0,A,0),n(o.len,A,0),n(u(.945),A,.945),n(0,A,.945)],[M,z,b,S]=k(m),[E,q,C,T]=k(y);v.quad(M,S,b,z),v.quad(E,q,C,T),v.quad(b,S,T,C),v.quad(S,M,E,T),v.quad(z,b,C,q)};l(e.painted,a-.17,a-.025),l(e.terra,a-.025,a),s(e.timberDark,0,h,.77,.895,c,c+.105),s(e.painted,0,h,.79,.946,c+.105,c+.21),s(e.painted,0,h,.93,.967,c+.116,c+.139);const p=[.19,1.31,2.52,h-.19];for(const v of p){s(e.timber,v-.05,v+.05,.78,.88,a,c-.068);for(const[m,y]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(e.timberDark,v-y,v+y,.763,.895,c+m,c+Math.min(0,m+.025))}const g=(v,m)=>{s(e.timber,v,m,.803,.863,a+.845,a+.89),s(e.timber,v,m,.807,.859,a+.055,a+.09);const y=Math.ceil((m-v)/.115);for(let k=1;k<y;k++){const M=v+(m-v)*k/y;t(e.timberDark,M-.012,M+.012,.818,.848,a+.09,a+.845)}};let f=0;for(const v of p)g(f,v-.05),f=v+.05;g(f,h);const r=.99,i=o.H-.09,d=c+.21,w=v=>n(v*o.len/u(r),i-.085,0),x=v=>n(v,d-.085,r);e.soffit.quad(w(0),x(0),x(u(r)),w(u(r)));for(let v=0;v<17;v++){const m=u(r)/17,y=k=>.038*(1-Math.cos(k*Math.PI/3));for(let k=0;k<6;k++){const M=(v+k/6)*m,z=(v+(k+1)/6)*m,b=y(k),S=y(k+1),E=n(M*o.len/u(r),i+b,0),q=n(z*o.len/u(r),i+S,0),C=n(z,d+S,r),T=n(M,d+b,r);e.eaveClay.quad(E,q,C,T);const A=n(M,d+b-.032,r),I=n(z,d+S-.032,r);e.eaveClay.quad(I,A,T,C),e.painted.quad(x(z),x(M),A,I),!v&&!k&&e.painted.quad(x(M),w(M),E,T),v===16&&k===5&&e.painted.quad(w(z),x(z),C,q)}}}function P5(e,o,t){const n=Ko(o),s=o.len;if(s<2.4)return;const a=Math.max(1,Math.floor((s-.6)/2.7)),c=s/a,h=Tr.some(({facade:l})=>[o.p,o.q].every(([p,g])=>l.some(([f,r])=>Math.hypot(p-f,g-r)<.001))),u=o.H>4.5;for(let l=0;l<a;l++){const p=c*(l+.5),g=t(),f=g<.62&&t()<.55;if(!h&&g<.62?(gs(e,n,p,.8,1,2),f?(ko(e,n,p-.41,p-.01,1.01,1.99,.03,e.shutterG),ko(e,n,p+.01,p+.41,1.01,1.99,.03,e.shutterG)):(ko(e,n,p-.98,p-.56,1.01,1.99,0,e.shutterG),ko(e,n,p+.56,p+.98,1.01,1.99,0,e.shutterG))):!h&&g<.8&&(gs(e,n,p,.5,1.45,1.95),na(e,n,p,.5,1.45,1.95,.1)),u&&t()<.85){const r=t()<.5;ci(o.p,o.q)||(gs(e,n,p,.8,3.55,4.75),r?(ko(e,n,p-.98,p-.56,3.56,4.74,0,e.shutterG),ko(e,n,p+.56,p+.98,3.56,4.74,0,e.shutterG)):(ko(e,n,p-.41,p-.01,3.56,4.74,.03,e.timber),ko(e,n,p+.01,p+.41,3.56,4.74,.03,e.timber)))}t()<.3&&ai(e,n,p+.9,.3)}s>3&&t()<.6&&oc(e,n,s-.25,o.H)}function A5(e,o,t,n,s){e.stucco.obox(o,t,1,0,.6,.48,n,n+s),e.painted.obox(o,t,1,0,.7,.58,n+s,n+s+.06);for(const a of[-1,1])e.painted.obox(o+a*.24,t,1,0,.1,.4,n+s+.06,n+s+.3);e.terra.obox(o,t,1,0,.8,.66,n+s+.3,n+s+.36),e.roof.obox(o,t,1,0,.74,.6,n+s+.36,n+s+.44)}function I5(e,o,t,n){gs(e,o,t,.85,n+.1,n+2.15),o(e.painted,t-.85,t+.85,0,.55,n-.1,n),o(e.ironB,t-.85,t+.85,.5,.54,n+.92,n+.96);for(let s=t-.82;s<=t+.83;s+=.11)o(e.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(e.ironB,t-.86,t-.84,0,.54,n+.92,n+.96),o(e.ironB,t+.84,t+.86,0,.54,n+.92,n+.96)}function T5(e,o,t,n,s,a){o(e.ironB,t-.015,t+.015,0,.26,n+.33,n+.36),o(e.ironB,t-.04,t+.04,0,.02,n+.2,n+.42),o(e.lantern,t-.07,t+.07,.17,.31,n,n+.28),o(e.ironB,t-.095,t+.095,.145,.335,n+.28,n+.33),o(e.ironB,t-.05,t+.05,.19,.29,n+.33,n+.38),o(e.ironB,t-.08,t+.08,.16,.32,n-.04,n);const c=a.p[0]+a.d[0]*t+a.n[0]*.24,h=a.p[1]+a.d[1]*t+a.n[1]*.24;s.push({x:c,y:n+.14,z:h,hanging:!1})}function E5(e,o,t,n,s,a){const{at:c,y:h}=F1.lamp,u=h-.12,l=h+.27,p=Ko(o),g=(z,b,S)=>[o.p[0]+o.d[0]*(c+z)+o.n[0]*b,S,o.p[1]+o.d[1]*(c+z)+o.n[1]*b],[f,,r]=g(0,a,u);p(e.ironB,c-.05,c+.05,0,.025,u-.32,u-.035),p(e.ironB,c-.014,c+.014,.022,a+.012,u-.109,u-.085);const i=[[.018,-.29],[a-.16,-.2],[a-.04,-.13],[a,-.16],[a-.025,-.22],[a-.076,-.2],[a-.056,-.17]].map(([z,b])=>new Q(...g(0,z,u+b)));Ye.push(new f1(new g1(i),24,.011,6,!1)),Ye.push(Bo([[.016,0],[.025,.015],[.025,.057],[.044,.079]],f,u-.104,r));const d=new L0,w=(z,b)=>[g(-z,a-z,b),g(z,a-z,b),g(z,a+z,b),g(-z,a+z,b)],x=w(.079,u),v=w(.142,l),m=w(.167,l+.03),y=w(.063,l+.164);for(let z=0;z<4;z++){const b=(z+1)%4;d.quad(x[z],x[b],v[b],v[z]),e.ironB.quad(m[z],m[b],y[b],y[z]);const S=new Ni(new Q(...x[z]),new Q(...v[z]));Ye.push(new f1(S,1,.012,6,!1))}for(const[z,b,S]of[[.092,u-.026,u],[.17,l,l+.03],[.066,l+.164,l+.195]])p(e.ironB,c-z,c+z,a-z,a+z,b,S);Ye.push(Bo([[.035,0],[.034,.01],[.013,.026],[0,.04]],f,l+.195,r));const k=new U0(d.build(),T0({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:Wo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));k.name="elena-corner-frost",k.receiveShadow=!0;const M=new U0(Bo([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],f,u,r,12),n.ceramicWhite);M.name="elena-corner-unlit-globe",t.add(k,M),s.push({x:f,y:u+.11,z:r,hanging:!1})}function C5(e,o,t,n){const s=Ko(o),a=o.len;if(a<1.4)return;const c=Math.max(1,Math.floor((a-.6)/2.5)),h=a/c,u=o.H>4.5;for(let l=0;l<c;l++){const p=h*(l+.5),g=t();if(g<.42?(gs(e,s,p,.95,.85,1.95),t()<.6&&(ko(e,s,p-.46,p-.01,.86,1.94,.008),ko(e,s,p+.01,p+.46,.86,1.94,.008)),na(e,s,p,.95,.85,1.95,.26),t()<.5&&ai(e,s,p+.85,.32)):g<.62?z5(e,s,p,t()<.5?1:1.4,t):g<.78&&(gs(e,s,p,.6,1.25,1.85),na(e,s,p,.6,1.25,1.85,.12)),o.kind==="pool"&&g<.78&&t()<.6&&b5(e,o,p-Math.min(1,h*.42),p+Math.min(1,h*.42),2.45,1.15),u&&o.kind==="pool"&&t()<.5)y5(e,o,p,3.3,Math.min(1.9,h*.8));else if(u){const f=t();if(f<.55){gs(e,s,p,.9,3.55,4.85);const r=cr(t)*1.3+.15,i=cr(t)*1.3+.15;ar(e,o,p-.58,.46,3.55,4.85,Math.PI-r,1),ar(e,o,p+.58,.46,3.55,4.85,i,1)}else f<.75?I5(e,s,p,3.3):f<.85&&(gs(e,s,p,.9,3.55,4.85),ko(e,s,p-.46,p-.01,3.56,4.84,.06),ko(e,s,p+.01,p+.46,3.56,4.84,.06))}l%3===1&&t()<.7&&T5(e,s,Math.min(a-.3,p+h*.5),2.25,n,o)}a>3&&t()<.75&&oc(e,s,.25,o.H),a>7&&t()<.5&&oc(e,s,a-.25,o.H)}function cr(e){return e()}function q5(e,o){const t=Ko(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function Vn(e,o,t=1){const s=Math.max(.7,Math.min(2.2,t)),a=(.55+s)*.4,c=o.H-.06,h=(i,d)=>[o.p[0]+o.d[0]*i+o.n[0]*d,o.p[1]+o.d[1]*i+o.n[1]*d],u=h(-.05,.55),l=h(o.len+.05,.55),p=h(o.len+.05,-s),g=h(-.05,-s),f=Math.hypot(.55+s,a);e.roof.quadUV([u[0],c,u[1]],[l[0],c,l[1]],[p[0],c+a,p[1]],[g[0],c+a,g[1]],[0,0],[o.len+.1,0],[o.len+.1,f],[0,f]),e.soffit.quad([l[0],c-.05,l[1]],[u[0],c-.05,u[1]],[g[0],c+a-.05,g[1]],[p[0],c+a-.05,p[1]]),e.soffit.quad([u[0],c-.05,u[1]],[l[0],c-.05,l[1]],[p[0],c+a-.05,p[1]],[g[0],c+a-.05,g[1]]);const r=Ko(o);for(let i=.18;i<o.len-.1;i+=.5)r(e.timberDark,i-.04,i+.04,0,.55-.12,c-.13,c-.05);r(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,c-.12,c-.02),r(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,c-.025,c+.06);{const[i,d]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let w=.1;w<0;w+=.21){const x=new So(.036,.04,.05,12,1,!1);x.rotateX(Math.PI/2),x.rotateY(Math.atan2(o.n[0],o.n[1])),x.translate(i+o.d[0]*w-o.n[0]*.028,c+.018,d+o.d[1]*w-o.n[1]*.028),mn.push(x)}}r(e.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,c+a),r(e.terra,-.06,o.len+.06,-s-.12,-s+.1,c+a-.02,c+a+.07),r(e.terra,-.06,o.len+.06,-s-.08,-s+.06,c+a+.07,c+a+.12);for(const i of[-.05,o.len+.05]){const d=h(i,.55),w=h(i,-s);e.stucco.quad([d[0],c-.05,d[1]],[w[0],c-.05,w[1]],[w[0],c+a-.03,w[1]],[d[0],c-.03,d[1]]),e.stucco.quad([d[0],c-.03,d[1]],[w[0],c+a-.03,w[1]],[w[0],c-.05,w[1]],[d[0],c-.05,d[1]])}}function Fs(e,o,t,n,s,a,c,h){const u=new Is;u.moveTo(-t,n),u.lineTo(-a,n),u.lineTo(-a,c),u.absarc(0,c,a,Math.PI,0,!0),u.lineTo(a,n),u.lineTo(t,n),u.lineTo(t,s),u.lineTo(-t,s),u.lineTo(-t,n);const l=new Hs(u,{depth:h,bevelEnabled:!1,curveSegments:28}),[p,g]=et(e,o,0),f=new Ve().makeBasis(new Q(e.az,0,-e.ax),new Q(0,1,0),new Q(e.ax,0,e.az));return f.setPosition(p,0,g),l.applyMatrix4(f),l}function j0(e,o,t,n,s,a,c,h){const[u,l]=et(o,(t+n)/2,(s+a)/2);e.obox(u,l,o.ax,o.az,n-t,a-s,c,h)}function D5(e){const o=new L0,t=new fo;t.name="architecture";const n=new L0,s={stucco:new L0,painted:new L0,glass:new L0,timber:new L0,timberDark:new L0,ironG:new L0,ironB:new L0,terra:new L0,eaveClay:new L0,roof:new L0,lantern:new L0,ceramic:new L0,rubber:new L0,soffit:new L0,pane:new L0,awning:new L0,shutterG:new L0,coir:new L0,hose:new L0},a=[],c=[],h=[],u=[],l=Q0(Ce.origin,Ce.along),p=[];Ye=[],mn=[],V1=[];const g=x5();for(const N of P2)g.push([po(N)]);const f=B1.filter(N=>!N.passage||N.passage==="Calle Elena covered walkway").map(N=>[po(N.ring),...N.holes.map(po)]);let r=[];try{r=yc.difference(yc.union(f[0],...f.slice(1)),...g)}catch(N){console.warn("pilot: clipping failed",N),r=f.map(Y=>Y)}const i=(N,Y)=>{for(const at of B1)if(Fe(N,Y,at.ring)){const dt=Bs(at.id)/4294967296;return at.floors>=2?5.75+dt*.5:at.floors===1?3.15+dt*.3:2.6}return 5.9};for(const N of r){const Y=N[0];if(Math.abs(Io(Y))<1.5)continue;let at=0,dt=0;for(const Wt of Y)at+=Wt[0],dt+=Wt[1];at/=Y.length,dt/=Y.length;let St=i(at,dt);if(!Fe(at,dt,Y)){const Wt=Y[0],Gt=Y[1];St=i((Wt[0]+Gt[0])/2+.01,(Wt[1]+Gt[1])/2+.01)}s.stucco.seed=Bs(String(at.toFixed(1)))%997/997;const bt=a0(Bs(at.toFixed(1)+"/"+dt.toFixed(1)))()<.62,At=N.map((Wt,Gt)=>{const It=Wt.slice(0,-1),Ht=Io(It);return(Gt===0?Ht>0:Ht<0)?It:It.slice().reverse()});for(const Wt of At)for(let Gt=0;Gt<Wt.length;Gt++){const It=Wt[Gt],Ht=Wt[(Gt+1)%Wt.length],d0=Ht[0]-It[0],Ut=Ht[1]-It[1],m0=Math.hypot(d0,Ut);if(m0<.05)continue;const i0=[d0/m0,Ut/m0],Vt=[i0[1],-i0[0]],[c0,S0]=x0(Be,(It[0]+Ht[0])/2,(It[1]+Ht[1])/2),_0=c0>-2&&c0<32&&Math.abs(S0)<12?n:s.stucco,$0=ci(It,Ht);$0?S5(s,{p:It,d:i0,n:Vt,len:m0,H:St},$0==="loggia"):_0.quad([Ht[0],-.02,Ht[1]],[It[0],-.02,It[1]],[It[0],St,It[1]],[Ht[0],St,Ht[1]],0,-.02);const P0=(It[0]+Ht[0])/2+Vt[0]*.5,Ft=(It[1]+Ht[1])/2+Vt[1]*.5;if(A2(P0,Ft))continue;let Kt="back";for(const Tt of _o)Ws(Tt,P0,Ft).d<Tt.front+.6&&(Kt="lane");P0>O0.x0&&P0<O0.x1&&Ft>O0.z0&&Ft<O0.z1&&(Kt="pool");{const Tt=Ft>68?Za:Xa,Ot=Tt[0]-P0,Yt=Tt[1]-Ft,v0=Math.hypot(Ot,Yt);Kt==="back"&&v0<30&&(Ot*Vt[0]+Yt*Vt[1])/v0>.55&&m0>2.5&&(Kt="pool")}const l0=vo(ao[0],P0,Ft,.6)||vo(ao[1],P0,Ft,.8)||vo(ao[3],P0,Ft,.8);l0&&(Kt="back");const s0=c2(P0,Ft)?Uo([...Object.values(s).map(Tt=>Tt.idx),Ye,mn,c,V1]):void 0,X={p:It,q:Ht,d:i0,n:Vt,len:m0,H:St,kind:Kt};let xt=.2;{const Tt=(It[0]+Ht[0])/2,Ot=(It[1]+Ht[1])/2;for(;xt<8&&Fe(Tt-Vt[0]*xt,Ot-Vt[1]*xt,Y);)xt+=.2}if(Kt==="back"&&!l0&&Wt===At[0]&&m0>2.4){const Tt=(It[0]+Ht[0])/2+Vt[0]*1.6,Ot=(It[1]+Ht[1])/2+Vt[1]*1.6;let v0=Tt>Kn.x0-12&&Tt<Kn.x1+12&&Ot>Kn.z0-12&&Ot<Kn.z1+12&&!nr(r,Tt,Ot);for(const k0 of ao)vo(k0,Tt,Ot,.6)&&(v0=!1);v0&&P5(s,X,a0(Bs("b"+It[0].toFixed(2)+","+It[1].toFixed(2))))}if(Kt==="lane"||Kt==="pool"){const Tt=a0(Bs(It[0].toFixed(2)+","+It[1].toFixed(2)));C5(s,X,Tt,c),Tt()<.35&&m0>2&&h.push({p:It,q:Ht,n:Vt,top:Math.min(St,3.2)})}Gt<0||Wt!==At[0]||(bt||Kt==="lane"||Kt==="pool"?m0>.8&&Vn(s,X,xt/2-.05):$0==="loggia"?k5(s,X):m0>.3&&q5(s,X)),s0==null||s0()}if(bt&&Math.abs(Io(Y))>28&&Fe(at,dt,Y)){const Wt=a0(Bs("ch"+at.toFixed(1))),Gt=at+(Wt()-.5)*1.5,It=dt+(Wt()-.5)*1.5;Fe(Gt,It,Y)&&A5(s,Gt,It,St-.1,1.7+Wt()*.5)}try{s.painted.horizontal(At[0],St,!0,void 0,At.slice(1))}catch{}}const d=f0,w=6.15,x=go;s.painted.horizontal(ve(d,0,x,-q0-.26,q0+.26),vs,!1),j0(s.stucco,d,0,x,-q0-.3,q0+.3,vs,w);const{risers:v,rampLength:m,rampAcross:y}=Xe.level,k=(N,Y,at,dt)=>{const St=ve(d,N,Y,at,dt);for(let bt=0;bt<4;bt++){const[At,Wt]=St[bt],[Gt,It]=St[(bt+1)%4];s.terra.quad([At,0,Wt],[At,h0,Wt],[Gt,h0,It],[Gt,0,It])}s.terra.horizontal(St,0,!1)};k(v[2]+.04,x,-q0,y[0]),k(Xe.level.rampLength,x,y[0],q0),k(Se.a0,Se.a1,-Se.hw,Se.hw);const M=h0/v.length;for(let N=0;N<2;N++){const Y=v[N];j0(s.painted,d,Y,v[N+1],-q0,y[0],0,(N+1)*M-.03),j0(s.terra,d,Y+.04,v[N+1],-q0,y[0],(N+1)*M-.03,(N+1)*M),j0(s.painted,d,Y,Y+.04,-q0,y[0],(N+1)*M-.03,(N+1)*M+.004)}j0(s.painted,d,v[2],v[2]+.04,-q0,y[0],0,h0+.004);{const N=y[0],Y=q0,at=et(d,0,N),dt=et(d,0,Y),St=et(d,m,N),bt=et(d,m,Y);s.rubber.quad([at[0],.005,at[1]],[dt[0],.005,dt[1]],[bt[0],h0,bt[1]],[St[0],h0,St[1]]),s.painted.quad([at[0],0,at[1]],[St[0],0,St[1]],[St[0],h0,St[1]],[at[0],.005,at[1]])}const z=[];z.push(Fs(d,-.3,q0+.3,0,w,q0-.05,1.72,.3)),z.push(Fs(d,x-.3,q0+.3,h0-.01,w,1.15,h0+1.42,.32));for(const[N,Y]of[[x-.36,x-.3],[x+.02,x+.08]])for(const at of[-1,1]){const dt=at<0?-q0:1.15,St=at<0?-1.15:q0;j0(s.painted,d,N,Y,dt,St,h0+1.37,h0+1.45),s.painted.horizontal(ve(d,N,Y,dt,St),h0+1.37,!1)}for(const N of[-1,1])j0(s.painted,d,x-.36,x+.08,N*1.15-.04,N*1.15+.04,h0+1.37,h0+1.45);for(const N of[-1,1])j0(s.painted,d,-.36,-.28,N*(q0-.05),N*(q0+.3),1.67,1.75);const b=Se;j0(s.stucco,d,b.a0,b.a1+.3,-b.hw-.3,-b.hw,0,3.4);const S=(N,Y,at,dt,St,bt,At)=>{const Wt=St>0?Math.min(at,b.a1-.205):at;j0(N,d,Y,Wt,b.hw-St,b.hw-dt,bt,At),bt>0&&N.horizontal(ve(d,Y,Wt,b.hw-St,b.hw-dt),bt,!1)},E=.165;S(s.stucco,b.a0,b.a1+.3,-.3,-E,0,3.4);let q=b.a0;for(const[N,Y,at,dt]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const St=N-Y,bt=N+Y;S(s.stucco,q,St,-E,0,0,3.4),S(s.terra,St,bt,-E,0,0,h0+.04);const At=new Is;At.moveTo(-Y,at),At.quadraticCurveTo(0,at+2*dt,Y,at),At.lineTo(Y,3.4),At.lineTo(-Y,3.4),At.closePath();const Wt=new Hs(At,{depth:E,bevelEnabled:!1,curveSegments:16}),[Gt,It]=et(d,N,b.hw);Wt.applyMatrix4(new Ve().makeBasis(new Q(d.ax,0,d.az),new Q(0,1,0),new Q(d.cx,0,d.cz)).setPosition(Gt,0,It)),z.push(Wt);for(let Ht=0;Ht<8;Ht++){const d0=1.38+.084*Ht;S(s.ceramic,N-.04,N+.04,-E,-E+.012,d0,d0+.081)}q=bt}S(s.painted,11.4,12.16,0,.07,2.52,2.63),S(s.painted,11.36,12.17,0,.1,2.63,2.68),S(s.stucco,q,12.33,-E,0,0,3.4),S(s.stucco,12.71,b.a1+.3,-E,0,0,3.4),S(s.stucco,12.33,12.71,-E,0,0,.82),S(s.stucco,12.33,12.71,-E,0,2.46,3.4),S(s.timberDark,12.33,12.71,-E,-.12,.82,2.46),na(s,S,12.52,.38,.85,2.43,.095,!0);const C=On.opening/2+On.pierWidth/2,T=.075,A=C-On.pierWidth/2,I=(A+T)/2,G=h0+2,L=G-h0-.06,D=L/2,_=b.a1;for(const N of[-C,0,C]){const Y=N===0?T:On.pierWidth/2;j0(s.painted,d,_-.13,_+.13,N-Y,N+Y,h0,G),j0(s.painted,d,_-.17,_+.17,N-Y-.04,N+Y+.04,G-.055,G)}const F=(N,Y,at,dt,St,bt)=>{const At=Wt=>{const Gt=Math.abs(Wt),It=Gt<dt?Gt/dt:1+(Gt-dt)/(at-dt);return St+bt*(.74-.26*Math.cos(It*Math.PI))};for(const Wt of[!1,!0]){const Gt=new Is,It=Wt?.36:.28;Gt.moveTo(-at,Wt?At(-at)-.044:St);for(let m0=1;m0<=24;m0++){const i0=at*(m0/12-1);Gt.lineTo(i0,Wt?At(i0)-.044:St)}for(let m0=24;m0>=0;m0--){const i0=at*(m0/12-1);Gt.lineTo(i0,At(i0)-(Wt?0:.044))}Gt.closePath();const Ht=new Hs(Gt,{depth:It,bevelEnabled:!1}),[d0,Ut]=et(d,N-It/2,Y);Ht.applyMatrix4(new Ve().makeBasis(new Q(-d.cx,0,-d.cz),new Q(0,1,0),new Q(d.ax,0,d.az)).setPosition(d0,0,Ut)),z.push(Ht)}};F(_,0,b.hw,I,G,.16);for(const N of[-1,1]){const Y=N*I,at=(A-T)/2,dt=Y-.0425,St=Y+.0425,bt=G+.014;j0(s.ironB,d,_-.151,_-.138,dt,St,bt,bt+.08),s.ironB.horizontal(ve(d,_-.151,_-.138,dt,St),bt,!1);const At=(It,Ht,d0,Ut)=>j0(s.ironB,d,_-Ht,_+Ht,Y+It-Ht,Y+It+Ht,h0+d0,h0+Ut);for(const It of[-1,1]){At(It*(at-.02),.019,.05,L);const Ht=It*(at-.02)*.63;At(Ht,.011,.05,D-.042),At(Ht,.011,D+.042,L);const[d0,Ut]=et(d,_,Y+Ht),m0=new Zs(.045,.01,6,16);m0.rotateY(Math.atan2(-d.cz,d.cx)).translate(d0,h0+D,Ut),Ye.push(m0),At(It*(at-.02)*.31,.009,.05,L);for(const i0 of[-1,1]){const Vt=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([c0,S0])=>{const[_0,$0]=et(d,_,Y+It*c0);return new Q(_0,h0+D+i0*S0,$0)});Ye.push(new f1(new g1(Vt),14,.007,5,!1))}}At(0,.01,.05,L);const Wt=Y+N*(at-.02),Gt=Y-N*(at-.055);j0(s.ironB,d,_-.041,_+.029,Gt-.05,Gt+.05,h0+D-.15,h0+D+.025);for(const It of[.17,L-.405]){j0(s.ironB,d,_-.031,_+.031,Wt-.049,Wt+.049,h0+It,h0+It+.045);const[Ht,d0]=et(d,_-.028,Wt);Ye.push(Bo([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],Ht,h0+It-.02,d0,10))}for(const It of[.05,L-.045])j0(s.ironB,d,_-.034,_+.034,Y-at,Y+at,h0+It,h0+It+.045)}const j=Ne,B=h0+2.25;for(const N of[-1,1]){const Y=(St,bt,At,Wt,Gt,It,Ht)=>j0(St,d,bt,At,N>0?Wt:-Gt,N>0?Gt:-Wt,It,Ht);Y(s.stucco,j.a0,j.a1+.3,j.hw,j.hw+.3,0,B),Y(s.painted,j.a0,j.a1+.3,j.hw-.04,j.hw+.34,B,B+.07),Y(s.painted,j.a0+.3,j.a1-.3,j.path,j.path+.1,h0,h0+.16);const at=et(d,N>0?j.a0+.4:j.a1-.4,N*j.hw),dt=et(d,N>0?j.a1-.4:j.a0+.4,N*j.hw);h.push({p:at,q:dt,n:[-d.cx*N,-d.cz*N],top:B+.05});for(let St=j.a0+.6;St<j.a1-.4;St+=.6){const[bt,At]=et(d,St,N*(j.path+j.hw)/2+N*.05);u.push({x:bt,z:At,nx:d.cx*N,nz:d.cz*N,width:j.hw-j.path-.12,lane:"garden",s:St})}}for(const N of[-1,1]){const Y=(St,bt,At,Wt,Gt,It,Ht)=>j0(St,d,bt,At,N>0?Wt:-Gt,N>0?Gt:-Wt,It,Ht);Y(s.stucco,b.a0,b.a1+.3,b.hw,b.hw+.3,3.4,6.14),Y(s.painted,b.a0,b.a1+.32,b.hw-.025,b.hw+.32,6.14,6.22),Y(s.stucco,b.a1+.1,b.a1+.3,b.hw+.3,j.hw,0,6.14),Y(s.painted,b.a1+.08,b.a1+.32,b.hw+.32,j.hw,6.14,6.22),Y(s.stucco,j.a0,j.a1+.3,j.hw,j.hw+.3,B+.07,6.14),Y(s.painted,j.a0,j.a1+.3,j.hw-.025,j.hw+.32,6.14,6.22);const at=b.a1-(N>0?.98:1.38),dt=N>0?3.63:3.82;Y(s.timberDark,at-.44,at+.44,b.hw-.055,b.hw,dt,5.25);for(let St=0;St<2;St++){const bt=at-.395+.405*St;Y(s.shutterG,bt,bt+.385,b.hw-.071,b.hw-.055,dt+.04,5.21)}Y(s.terra,at-.5,at+.5,b.hw-.2,b.hw,dt-.065,dt),s.painted.horizontal(ve(d,at-.5,at+.5,N*b.hw,N*(b.hw-.2)),dt-.065,!1);for(let St=-4;St<=4;St++)Y(s.ironB,at+St*.11-.009,at+St*.11+.009,b.hw-.168,b.hw-.15,dt,dt+.88);Y(s.ironB,at-.46,at+.46,b.hw-.18,b.hw-.14,dt+.88,dt+.915);for(const St of[at-.46,at+.44])Y(s.ironB,St,St+.02,b.hw-.14,b.hw,dt+.88,dt+.915)}{const at=(dt,St,bt,At,Wt,Gt)=>j0(dt,d,27.85-At,27.85+At,-.52+St,-.52+bt,Wt,Gt);for(const dt of[-1,1]){const St=dt*.575;at(s.painted,Math.min(.99*dt,1.54*dt),Math.max(.99*dt,1.54*dt),.14,0,2.56);for(let bt=-3;bt<=3;bt++){const At=St+bt*.135;at(s.ironB,At-.013,At+.013,.017,.04,2.3)}for(const bt of[.04,2.26])at(s.ironB,St-.415,St+.415,.021,bt,bt+.04);if(dt<0)for(let bt=0;bt<6;bt++){const At=St-.405+bt*.135;j0(s.timber,d,27.85+.028,27.85+.075,-.52+At,-.52+At+.133,0,2.3)}}at(s.painted,-.16,.16,.14,0,2.3),at(s.painted,-.99,.99,.14,2.3,2.56),F(27.85,-.52,1.27,.575,2.56,.16),j0(s.painted,d,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),j0(s.stucco,d,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const U=B1.find(N=>N.id==="6265201UF1366N_part2");if(U){const[N,Y]=[...U.ring].sort((i0,Vt)=>x0(d,...i0)[0]-x0(d,...Vt)[0]).slice(0,2).sort((i0,Vt)=>x0(d,...i0)[1]-x0(d,...Vt)[1]),at=Y[0]-N[0],dt=Y[1]-N[1],St=Math.hypot(at,dt),bt=St/2,At=Q0([(N[0]+Y[0])/2,(N[1]+Y[1])/2],[dt,-at]),Wt=(i0,Vt,c0,S0,_0,$0,P0)=>j0(i0,At,Vt,c0,S0,_0,$0,P0),Gt=2.17,It=1.08,Ht=4.22,d0=5.7,Ut=6.06,m0=2.2;z.push(Fs(At,0,bt,0,Ht,It,Gt,.32)),Wt(s.stucco,.32,m0,-bt,bt,Gt+It,Ut),s.soffit.horizontal(ve(At,.32,m0,-It,It),Gt+It,!1),Wt(s.painted,0,.32,-bt,bt,d0,Ut),Wt(s.painted,-.035,.32,-.083,.083,Ht,d0),Wt(s.painted,-.055,0,-bt,bt,d0,d0+.07),Wt(s.painted,-.052,0,-bt,bt,Ht-.1,Ht),Wt(s.ironB,-.065,0,-.054,.054,3.55,3.92),Wt(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),Wt(s.pane,-.342,-.158,-.092,.092,3.51,3.83),Wt(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),Wt(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const i0 of[-.092,.092])Wt(s.ironB,-.353,-.329,i0-.012,i0+.012,3.51,3.83);for(const i0 of[-1,1]){const Vt=(c0,S0,_0,$0,P0,Ft,Kt)=>Wt(c0,S0,_0,i0>0?$0:-P0,i0>0?P0:-$0,Ft,Kt);Vt(s.stucco,.32,m0,It,bt,0,Gt+It),Vt(s.painted,0,.32,bt-.16,bt,Ht,d0),Vt(s.timberDark,.12,.32,.083,bt-.16,Ht,d0);for(let c0=0;c0<3;c0++){const S0=(bt-.3)/3,_0=.12+c0*S0;if(c0===2){Vt(s.timberDark,.065,.12,_0,_0+S0-.035,Ht+.06,d0-.065);for(let $0=0;$0<18;$0++){const P0=Ht+.092+.074*$0;Vt(s.timber,.043,.065,_0+.023,_0+S0-.058,P0,P0+.042)}}else Vt(s.glass,.1,.12,_0,_0+S0-.035,Ht+.06,d0-.065);c0<2&&Vt(s.timberDark,.085,.1,_0,_0+S0-.035,Ht+.67,Ht+.703)}}for(const i0 of[-1,1]){const Vt=i0<0?-bt+.16:.083,c0=i0<0?-.083:bt-.16;Wt(s.painted,-.075,.12,Vt,c0,Ht,Ht+.045),s.painted.horizontal(ve(At,-.075,0,Vt,c0),Ht,!1)}for(let i0=0;i0<16;i0++){const[Vt,c0]=et(At,-.589,(i0-7.5)*St/16),S0=new Zs(.074,.012,5,9,Math.PI);S0.rotateY(Math.atan2(-At.cz,At.cx)).translate(Vt,Ut-.081,c0),mn.push(S0)}Vn(s,{p:Y,d:[-At.cx,-At.cz],n:[-At.ax,-At.az],len:St,H:Ut},1.7)}j0(s.painted,d,j.a1-.032,j.a1+.232,-1.7,j.hw,B,B+.055),k(j.a0,j.a1+.3,-1.7,j.hw),j0(s.painted,d,j.a1,j.a1+.2,-1.7,j.hw,h0,B),h.push({p:et(d,b.a0+.2,b.hw),q:et(d,b.a1-.2,b.hw),n:[-d.cx,-d.cz],top:3.4}),h.push({p:et(d,b.a1-.2,-b.hw),q:et(d,b.a0+.2,-b.hw),n:[d.cx,d.cz],top:3.4});const ot=[],$=[],K=new L0,rt=new L0,yt=(N,Y,at,dt)=>{const[St,bt]=et(d,N,Y),At=new Q(-Math.sign(Y)*d.cx,0,-Math.sign(Y)*d.cz),Wt=new Gs().setFromUnitVectors(new Q(0,1,0),At),Gt=Bo([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);ot.push(Gt.applyQuaternion(Wt).translate(St,h0+at,bt)),ot.push(new j1(dt,14,10).translate(St+.045*At.x,h0+at,bt+.045*At.z))};for(const{side:N,along:Y,width:at,height:dt,bays:St}of Gn){const bt=(Ut,m0,i0,Vt,c0,S0,_0)=>j0(Ut,d,m0,i0,N*q0-Math.max(N*Vt,N*c0),N*q0-Math.min(N*Vt,N*c0),h0+S0,h0+_0),At=Y-at/2,Wt=Y+at/2,Gt=6.55,It=an/2,Ht=St[0]-It,d0=St[1]+It;for(const[Ut,m0]of[[0,Ht],[St[0]+It,At-.1],[Wt+.1,St[1]-It],[d0,Gt-.44],[Gt+.44,x]])bt(s.painted,Ut,m0,-p1-.06,0,-h0,2.65);bt(K,Ht,d0,-.025,.016,-.04,$o),bt(s.painted,At-.1,Wt+.1,-.3,0,dt+.08,2.65),s.painted.horizontal(ve(d,At-.1,Wt+.1,N*q0,N*(q0+.27)),h0+dt+.08,!1),bt(s.terra,At-.1,Wt+.1,-.26,-.025,0,$o);for(const Ut of St){const m0=Ut-It,i0=Ut+It,Vt=p1,c0=$o;bt(s.terra,m0,i0,-Vt-.04,-.025,0,c0);const S0=new Is;S0.moveTo(-It,2.1),S0.quadraticCurveTo(0,2.32,It,2.1),S0.lineTo(It,2.65),S0.lineTo(-It,2.65),S0.closePath();const _0=new Hs(S0,{depth:Vt+.05,bevelEnabled:!1,curveSegments:18}),[$0,P0]=et(d,Ut,N*q0+Math.min(N,0)*(Vt+.05));_0.applyMatrix4(new Ve().makeBasis(new Q(d.ax,0,d.az),new Q(0,1,0),new Q(d.cx,0,d.cz)).setPosition($0,h0,P0));const Ft=new U0(_0,e.painted);Ft.castShadow=Ft.receiveShadow=!0,t.add(Ft);const Kt=N>0&&Ut===St[1],l0=Kt?s.timberDark:s.timber,n0=(s0,X,xt,Tt,Ot,Yt,v0)=>bt(s0,Ut+X,Ut+xt,Tt-Vt,Ot-Vt,c0+Yt,c0+v0);n0(s.timberDark,-It,It,-.07,-.015,0,2.14),n0(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const s0 of[-1,1])n0(s.timberDark,s0*.438-.023,s0*.438+.023,-.016,.036,0,2.045),n0(l0,s0*.373-.036,s0*.373+.036,.007,.026,.02,1.98);for(const s0 of[.02,.82,1.9])n0(l0,-.34,.34,.007,.026,s0,s0+.08);for(let s0=0;s0<6;s0++){const X=-.33+s0*.11,xt=l0.seed;for(const[Tt,Ot]of[[.1,.82],[.9,1.9]])Kt&&(l0.seed=-(Ot-Tt)),n0(l0,X,X+.106,.008,.017,Tt,Ot);l0.seed=xt}n0(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const s0 of[-.11,0,.11]){const[X,xt]=et(d,Ut+s0,N*(q0+Vt-.034));$.push(new So(.011,.011,.36,10).translate(X,h0+c0+1.36,xt));for(const v0 of[1.19,1.53]){const[k0,Z0]=et(d,Ut+s0,N*(q0+Vt-.023));Ye.push(new j1(.017,10,6).translate(k0,h0+c0+v0,Z0))}const[Tt,Ot]=et(d,Ut,N*(q0+Vt-.051)),Yt=new Gs().setFromUnitVectors(new Q(0,1,0),new Q(d.ax,0,d.az));$.push(new So(.01,.01,.36,10).applyQuaternion(Yt).translate(Tt,h0+c0+1.36+s0,Ot))}if(yt(Ut-.32,N*(q0+Vt-.025),c0+.86,.03),Kt)bt(s.terra,Ut-.307,Ut+.307,-.82,-.203,c0,c0+.004);else{bt(s.painted,Ut-.37,Ut+.37,-.82,-.14,c0,c0+.004);const s0=(X,xt)=>{const Tt=N*(q0+xt);rt.horizontal(ve(d,X-.035,X+.035,Tt-.035,Tt+.035),h0+c0+.006,!0,(Ot,Yt)=>{const[v0,k0]=x0(d,Ot,Yt);return[.5-N*(v0-X)/.07,.5+N*(k0-Tt)/.07]})};for(let X=0;X<10;X++)s0(Ut+(X-4.5)*.073,.18);for(const X of[-1,1])for(let xt=1;xt<=8;xt++)s0(Ut+X*.3285,.18+xt*.073)}bt(s.coir,Ut-.29,Ut+.29,-.81,-.22,c0+.004,c0+.019),bt(s.painted,m0,m0+.022,-.46,-.38,1.16,1.25)}bt(s.timberDark,At-.1,Wt+.1,-.25,-.19,$o,dt+.08);for(const Ut of[At-.1,Wt])bt(s.timberDark,Ut,Ut+.1,-.19,-.135,$o,dt),bt(s.timber,Ut+.016,Ut+.084,-.135,-.128,$o,dt);bt(s.timberDark,At-.1,Wt+.1,-.19,-.135,dt,dt+.08),bt(s.timber,At-.084,Wt+.084,-.135,-.128,dt,dt+.064);for(const Ut of[At,Y]){const m0=Ut+at/2;bt(s.timberDark,Ut+.004,m0-.004,-.19,-.16,$o+.004,dt);for(const[i0,Vt]of[[.12,.79],[.9,dt-.1]]){const c0=(_0,$0)=>{const P0=Ut+.06+_0,Ft=m0-.06-_0,Kt=i0+_0,l0=Vt-_0,n0=(X,xt)=>{const[Tt,Ot]=et(d,X,N*(q0+$0));return[Tt,h0+xt,Ot]},s0=[n0(P0,Kt),n0(Ft,Kt),n0(Ft,l0),n0(P0,l0)];return N===1?s0.reverse():s0};let S0=c0(0,.16);for(const[_0,$0]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const P0=c0(_0,$0);for(let Ft=0;Ft<4;++Ft){const Kt=(Ft+1)%4;(_0===.028||_0===.037?s.timber:s.timberDark).quad(S0[Ft],S0[Kt],P0[Kt],P0[Ft])}S0=P0}s.timber.quad(S0[0],S0[1],S0[2],S0[3],Ut,i0)}}for(const Ut of[-.042,.042])for(const m0 of[.24,.85,1.81]){const[i0,Vt]=et(d,Y+Ut,N*(q0+.154));ot.push(Bo([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],i0,h0+m0-.03,Vt,10))}yt(Y+N*(at/2-.042),N*(q0+.16),.85,.021),bt(s.painted,Gt-.44,Gt+.44,-.3,0,0,.97),bt(s.painted,Gt-.44,Gt+.44,-.3,0,2.08,2.65),s.painted.horizontal(ve(d,Gt-.44,Gt+.44,N*q0,N*(q0+.17)),h0+2.08,!1),bt(s.terra,Gt-.46,Gt+.46,-.25,.065,.96,1),s.terra.horizontal(ve(d,Gt-.46,Gt+.46,N*q0,N*(q0-.065)),h0+.96,!1),bt(s.timberDark,Gt-.44,Gt+.44,-.25,-.17,1,2.08),ko(s,bt,Gt-.44,Gt,1,2.08,-.16,s.timberDark),ko(s,bt,Gt,Gt+.44,1,2.08,-.16,s.timberDark),bt(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const Ut of[5.575,5.876])bt(s.painted,Ut,Ut+.029,0,.019,.17,.45);for(const Ut of[.17,.422])bt(s.painted,5.604,5.876,0,.019,Ut,Ut+.028);for(let Ut=0;Ut<10;Ut++){const m0=.198+.0224*Ut;bt(s.painted,5.604,5.876,.004,.014,m0,m0+.019)}}const vt=new U0(en($),e.ironGreen);vt.name="elena-door-grilles",vt.castShadow=vt.receiveShadow=!0,t.add(vt);const t0=new U0(en(ot),e.brass);t0.name="elena-brass-knobs",t.add(t0);const Jt=Xe.signs[0],[b0,A0]=et(d,Math.min(Jt.along,m-Jt.width/2-.05),q0);p.push({x:b0,z:A0,y:h0+Jt.up,nx:-d.cx,nz:-d.cz,text:Jt.text.join(" "),w:Jt.width});const Rt=Xe.hatch;j0(s.painted,d,Rt.along-Rt.width/2,Rt.along+Rt.width/2,q0-.025,q0,Rt.up-Rt.height/2,Rt.up+Rt.height/2);const ft=new L0;ja(s,d,Xe.lantern.along,vs,ft);const[jt,Zt]=et(d,Xe.lantern.along,0),g0=new U0(Bo([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],jt,vs-.386,Zt,16),e.ceramicWhite);g0.name="elena-unlit-globe",t.add(g0);{const N=et(d,-.3,q0+.3),Y=et(d,-.3,-q0-.3),at=Y[0]-N[0],dt=Y[1]-N[1],St=Math.hypot(at,dt),bt=[at/St,dt/St];Vn(s,{p:N,d:bt,n:[bt[1],-bt[0]],len:St,H:w})}{const N=Ze.gateway,Y=N.opening[1],at=N.thickness/2,dt=new Is;dt.moveTo(-Y-.16,0),dt.lineTo(-Y,0),dt.lineTo(-Y,N.archSpring),dt.absellipse(0,N.archSpring,Y,N.archCrown-N.archSpring,Math.PI,0,!0,0),dt.lineTo(Y,0),dt.lineTo(Y+.16,0),dt.lineTo(Y+.16,N.top-.13),dt.quadraticCurveTo(0,N.top+.13,-Y-.16,N.top-.13);const St=new Hs(dt,{depth:N.thickness,bevelEnabled:!1,curveSegments:24});St.rotateY(Math.atan2(Le.ax,Le.az));const[bt,At]=et(Le,-at,0);St.translate(bt,0,At),z.push(St);const Wt=new Is,Gt=N.top-.13;Wt.moveTo(-.98,Gt-.02),Wt.quadraticCurveTo(0,Gt+.27,.98,Gt-.02),Wt.lineTo(.98,Gt+.065),Wt.quadraticCurveTo(0,Gt+.355,-.98,Gt+.065);const It=new Hs(Wt,{depth:.42,bevelEnabled:!1,curveSegments:24}),[Ht,d0]=et(Le,-.21,0);It.rotateY(Math.atan2(Le.ax,Le.az)).translate(Ht,0,d0),z.push(It);for(const[Ft,Kt,l0]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const n0=l0/2;j0(s.ironB,Le,Ft-n0,Ft+n0,Kt-n0,Kt+n0,0,.004),j0(s.rubber,Le,Ft-n0+.011,Ft+n0-.011,Kt-n0+.011,Kt+n0-.011,.004,.007),j0(s.ironB,Le,Ft-.016,Ft+.016,Kt-.04,Kt+.04,.007,.009)}for(const Ft of N.points){const Kt=x0(Le,Ft[0],Ft[1])[1],l0=Math.sign(Kt),n0=(k0,Z0,Te,ke,xe,C0,K0)=>j0(k0,Le,Z0,Te,Math.min(ke*l0,xe*l0),Math.max(ke*l0,xe*l0),C0,K0);n0(s.stucco,-at,at,Y+.15,Math.abs(Kt),0,N.height),n0(s.painted,-at-.025,at+.025,Y+.14,Math.abs(Kt),1.99,2.06);for(let k0=0;k0<=8;k0++){const Z0=-.9+.091*k0,Te=k0===0||k0===8?.018:.009;n0(s.ironG,Z0-Te,Z0+Te,Y-.044,Y-.016,.045,1.99)}for(const k0 of[.045,.26,1.01,1.78,1.96])n0(s.ironG,-.92,-.15,Y-.05,Y,k0,k0+.032);for(const k0 of[.23,1.54])n0(s.ironB,-.22,-.1,Y-.06,Y+.04,k0,k0+.07);const s0=l0>0?1.36:1.15;n0(s.painted,.13,8.75,s0,s0+.18,0,l0>0?2.78:1.88),n0(s.painted,.13,8.75,s0-.025,s0+.205,1.87,1.94);const X=l0>0?2.55:1.02,xt=l0>0?1.62:1.07;n0(s.timberDark,X,X+xt,s0-.03,s0,.62,2.02);for(let k0=0;k0<28;k0++)n0(s.timber,X,X+xt,s0-.045,s0-.03,.63+k0*.049,.67+k0*.049);n0(s.painted,X-.065,X+xt+.065,s0-.22,s0,.51,.6),n0(s.terra,X-.08,X+xt+.08,s0-.24,s0,.6,.635);for(let k0=0;k0<=12;k0++){const Z0=X+xt*k0/12;n0(s.ironG,Z0-.011,Z0+.011,s0-.212,s0-.19,.63,2.07)}for(const k0 of[.7,1.46,2.04]){n0(s.ironG,X,X+xt,s0-.22,s0-.18,k0,k0+.028);for(const Z0 of[X,X+xt])n0(s.ironG,Z0-.012,Z0+.012,s0-.2,s0,k0,k0+.028)}for(const k0 of[1.3,2.2,4.7,5.6,6.5,7.4])n0(s.painted,k0-.4,k0+.4,.79,s0,0,.31),n0(s.coir,k0-.36,k0+.36,.84,s0-.05,.31,.32);const[Tt,Ot]=et(Le,.16,l0*1.01),[Yt,v0]=et(Le,.16,l0*2.38);h.push({p:[Tt,Ot],q:[Yt,v0],n:[-Le.ax,-Le.az],top:2.42,base:1.65})}const Ut=U1.walls.find(Ft=>Ft.id==="elena-north-corner-patio-wall");for(let Ft=0;Ft<2;Ft++){const Kt=Ut.points[Ft],l0=Ut.points[Ft+1],n0=Math.hypot(l0[0]-Kt[0],l0[1]-Kt[1]),s0=[(l0[0]-Kt[0])/n0,(l0[1]-Kt[1])/n0],X=[s0[1],-s0[0]],xt={p:Kt,d:s0,n:X,H:Ut.height},Tt=Ko(xt);Tt(s.stucco,Ft===1?.012:-.12,n0,-Ut.thickness,0,0,Ut.height),Tt(s.painted,-.14,n0+.14,-Ut.thickness-.03,.04,Ut.height,Ut.height+.065);const Ot=(Yt,v0=0)=>[Kt[0]+Yt*s0[0]+v0*X[0],Kt[1]+Yt*s0[1]+v0*X[1]];if(Ft)E5(s,xt,t,e,c,F1.lamp.out+Ut.thickness/2);else{const{centre:Yt,y:v0,tileW:k0,words:Z0,gap:Te}=F1.sign,[ke,xe]=Ot(Yt-.04);p.push({x:ke,z:xe,y:v0,nx:X[0],nz:X[1],text:Z0.join(" "),w:Z0.join("").length*k0+2*Te});const C0=Ut.doors[0],K0=Math.hypot(C0.at[0]-Kt[0],C0.at[1]-Kt[1]);for(let he=0;he<10;he++){const ye=K0+C0.width*(he/10-.5);Tt(s.timberDark,ye,ye+C0.width/10-.003,0,.046,0,C0.height)}Tt(s.ironB,K0-.07,K0-.035,.04,.1,1.07,1.14)}for(const Yt of F1.climbers.filter(v0=>v0.segment===Ft))h.push({p:Ot(Yt.from),q:Ot(Yt.to),n:X,top:Yt.base+Yt.height-.17,base:Yt.base,stemAt:Ft===0?.36:void 0})}const m0=Ce.doorWidth/2;j0(s.painted,l,-2.5/2,Ce.wallWidth/2,-.09,.09,0,Ce.wallHeight+Ce.rise);const i0=s.painted.seed,Vt=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const Ft of Ce.steps){j0(s.painted,l,-Ft.width/2,Ft.width/2,Ft.front,Ft.back,0,Ft.top-.02),j0(s.painted,l,-Ft.width/2+.001,Ft.width/2-.001,Ft.front+.002,Ft.back-.001,Ft.top-.02,Ft.top-.003);for(let Kt=0;Kt<6;Kt++){const l0=Ft.width*(Kt/6-.5);j0(s.terra,l,l0,l0+Ft.width/6-.004,Ft.front,Ft.back-.004,Ft.top-.02,Ft.top)}}s.painted.seed=i0,s.terra.seed=Vt;{const{height:Ft,ring:Kt}=Ce.bed,[l0,n0]=Ce.steps,[s0,X]=x0(l,Kt[0][0],Kt[0][1]),[xt,Tt]=x0(l,...et(B0,0,.92)),Ot=n0.width/2,Yt=l0.width/2+.14,v0=-.18/2,k0=(C0,K0)=>et(l,C0,K0),Z0=[k0(Ot,v0),k0(Ot,n0.back),k0(Ot,l0.back),k0(Yt-.003,l0.back),k0(Yt-.003,Tt-.003),k0(xt,Tt-.003),k0(xt,v0)],Te=(C0,K0,he)=>s.painted.quad([K0[0],he,K0[1]],[C0[0],he,C0[1]],[C0[0],Ft,C0[1]],[K0[0],Ft,K0[1]]);Te(Z0[1],Z0[2],n0.top-.02);for(let C0=2;C0<Z0.length-1;C0++)Te(Z0[C0],Z0[C0+1],C0===2?l0.top-.02:-.012);const ke=Ft-.06,xe=[k0(Yt+.035,X+.105),k0(Yt+.035,l0.back+.035),k0(s0+.014,l0.back+.035),k0(s0+.014,v0-.11),k0(xt-.06,v0-.11),k0(xt-.06,X+.105)];s.painted.horizontal(Z0,Ft,!0,void 0,[xe]);for(let C0=0;C0<xe.length;C0++)Te(xe[C0],xe[(C0+1)%xe.length],ke);s.coir.horizontal(xe,ke)}{const{ring:Ft,height:Kt}=Ce.eastPlanter,[,,[l0],[,n0],[s0]]=Ft.map(([C0,K0])=>x0(l,C0,K0)),[X,xt,Tt]=Ce.steps,Ot=-xt.width/2,Yt=-.18/2,v0=(C0,K0)=>et(l,C0,K0),k0=s0+.12,Z0=[v0(Ot,Yt),v0(Ot,Tt.front),v0(Ot,xt.back-.004),v0(Ot,X.back),v0(-X.width/2,X.back),v0(l0,X.back),v0(l0,n0+.03),v0(l0-.009,n0+.009),v0(l0-.03,n0),v0(k0,n0),v0(k0,-1.119),v0(s0-.018,-1.119),v0(s0-.018,Yt),v0(-2.5/2,Yt)],Te=(C0,K0,he)=>{for(let ye=0;ye<he;ye++){const[Ee,Ue]=C0[ye],[Me,uo]=C0[(ye+1)%C0.length],Re=K0[ye]??-.012;Re>=Kt||s.painted.quad([Ee,Re,Ue],[Me,Re,uo],[Me,Kt,uo],[Ee,Kt,Ue])}};Te(Z0,[Tt.top,xt.top-.02,xt.top,X.top-.02],Z0.length-1);const ke=[v0(s0+.1,n0+.12),v0(l0,n0+.12),v0(l0,Yt-.09),v0(s0+.1,Yt-.09)];s.painted.horizontal(Z0,Kt,!0,void 0,[ke]);const xe=Kt-.065;Te(ke,ke.map(()=>xe),ke.length),s.coir.horizontal(ke,xe)}{const Ft=Ce.rise,Kt=Ft+Ce.doorHeight,l0=m0-.054,n0=l0-.077,s0=s.timberDark,X=s0.seed,xt=(C0,K0,he)=>{const[ye,Ee]=et(l,C0,K0);return[ye,he,Ee]},Tt=[[Ft+.009,Ft+.124],[Ft+.67,Ft+.819],[Kt-.168,Kt-.079]];j0(s0,l,-m0,m0,-.098,-.086,Ft,Kt);for(const[C0,K0]of[[Tt[0][1],Tt[1][0]],[Tt[1][1],Tt[2][0]]]){const he=K0-C0,ye=h0+$o+.1;s0.seed=-he;for(let Ee=0;Ee<4;Ee++){const Ue=n0*(Ee*.5-1),Me=Ue+n0*.5,uo=(R,W)=>[Ee%2?.106-R:R,ye+(Ee<2?W:he-W)],Re=(R,W,H,O,V,J)=>s0.quadUV(xt(R,W,C0),xt(R,W,K0),xt(O,V,K0),xt(O,V,C0),uo(H,0),uo(H,he),uo(J,he),uo(J,0));Re(Ue,-.098,0,Ue+.005,-.108,.003),Re(Ue+.005,-.108,.003,Me-.005,-.108,.103),Re(Me-.005,-.108,.103,Me,-.098,.106)}}s0.seed=X;for(const C0 of[-1,1]){const K0=(he,ye,Ee,Ue)=>j0(s0,l,C0>0?he:-ye,C0>0?ye:-he,Ee,-.097,Ft,Ue);K0(n0,l0,-.13,Kt-.079),K0(l0+.009,m0,-.125,Kt-.046),K0(l0+.017,l0+.032,-.142,Kt-.061)}j0(s0,l,-m0,m0,-.125,-.097,Kt-.046,Kt),j0(s0,l,-l0-.032,l0+.032,-.142,-.097,Kt-.061,Kt-.046),s0.horizontal(ve(l,-l0-.032,l0+.032,-.142,-.098),Kt-.061,!1);for(const[C0,K0]of Tt){const he=(ye,Ee,Ue,Me)=>s0.quadUV(xt(-n0,Ee,ye),xt(-n0,Me,Ue),xt(n0,Me,Ue),xt(n0,Ee,ye),[ye,0],[Ue,0],[Ue,2*n0],[ye,2*n0]);he(C0,-.098,C0,-.124),he(C0,-.124,C0+.007,-.13),he(C0+.007,-.13,K0-.007,-.13),he(K0-.007,-.13,K0,-.124),he(K0,-.124,K0,-.098)}const Ot=-l0+.041,Yt=Ft+.81;j0(s.ironB,l,Ot-.017,Ot+.017,-.141,-.128,Yt-.126,Yt+.058),j0(s.ironB,l,Ot-.009,Ot+.009,-.18,-.139,Yt-.009,Yt+.009),j0(s.ironB,l,Ot-.012,Ot+.079,-.184,-.17,Yt-.009,Yt+.009);const[v0,k0]=et(l,Ot+.049,-.129),Z0=new Q(-l.cx,0,-l.cz),Te=new Gs().setFromUnitVectors(new Q(0,1,0),Z0),ke=Bo([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Ye.push(ke.applyQuaternion(Te).translate(v0,Yt-.091,k0));for(const C0 of[-m0-Ce.frame.width,m0])j0(s.painted,l,C0,C0+Ce.frame.width,-.15,.1,0,2.36);j0(s.painted,l,-m0,m0,-.15,.1,Kt,2.36),s.painted.horizontal(ve(l,-m0,m0,-.15,-.125),Kt,!1);const xe=(C0,K0,he,ye,Ee)=>{const Ue=uo=>{const Re=C0*(uo/8-1),R=.0275*(1+Math.cos(Math.PI*Re/C0)),W=(H,O)=>{const[V,J]=et(l,Re,H);return[V,O+R,J]};return[W(K0-.06,ye),W(-K0,ye),W(-K0,he),W(K0-.06,he)]};let Me=Ue(0);s.painted.quad(Me[0],Me[1],Me[2],Me[3]);for(let uo=1;uo<=16;uo++){const Re=Ue(uo);for(let R=Ee?0:1;R<4;R++){const W=(R+1)%4;s.painted.quad(Me[R],Re[R],Re[W],Me[W])}Me=Re}s.painted.quad(Me[3],Me[2],Me[1],Me[0])};xe(Ce.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),xe(Ce.frame.copingHalfWidth,.205,2.34,2.395,!0)}const c0=U1.walls.find(Ft=>Ft.id==="cervantes-north-garden-wall-west"),[S0,_0]=c0.points,$0=Q0(_0,[S0[0]-_0[0],S0[1]-_0[1]]),P0=Math.hypot(S0[0]-_0[0],S0[1]-_0[1]);j0(s.painted,$0,0,P0,-.11,.11,0,c0.height+J0),j0(s.painted,$0,0,P0,-.14,.14,c0.height+J0,c0.height+J0+.065);for(const Ft of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])h.push({p:et($0,Ft,-.13),q:et($0,Ft+2.12,-.13),n:[-$0.cx,-$0.cz],top:2.75,base:1.25});for(const Ft of[-.535,-.175])j0(s.ironB,B0,-1.015,-.665,Ft-.175,Ft+.175,0,.004),j0(o,B0,-1.004,-.676,Ft-.164,Ft+.164,.004,.006);io.forEach((Ft,Kt)=>{const l0=J0*(Kt+1)/io.length,[n0,s0,X,xt]=ve(B0,Ft,io[Kt+1]??oo,.02,.78),Tt=(Ot,Yt,v0=0)=>s.painted.quad([Ot[0],v0,Ot[1]],[Yt[0],v0,Yt[1]],[Yt[0],l0,Yt[1]],[Ot[0],l0,Ot[1]],0,v0);Tt(s0,n0),Tt(xt,X),Tt(n0,xt,J0*Kt/io.length),Kt===io.length-1&&Tt(X,s0),j0(o,B0,Ft-.016,Ft+.095,.01,.78,l0-.043,l0+.004)})}u5(s,e,t,p,h);const p0=qe,G0=6.05;j0(s.stucco,p0,Do,ro,-ue-.3,-ue,0,G0),j0(s.stucco,p0,Do,ro,ue,ue+.3,0,G0),j0(s.painted,p0,Do,ro,-ue,ue,Fo,Fo+.25),j0(s.stucco,p0,Do,ro,-ue-.3,ue+.3,G0-.2,G0),s.soffit.horizontal(ve(p0,Do,ro,-ue,ue),Fo,!1),z.push(Fs(p0,Do-.3,ue+.3,0,G0,ue-.1,J0+1.48,.3)),z.push(Fs(p0,ro-.3,ue+.3,0,G0,1.1,J0+1.73,.3));{const[N,Y]=et(p0,3.4,0);ja(s,p0,3.4,Fo),a.push({x:N,y:Fo-.39,z:Y}),c.push({x:N,y:Fo-.39,z:Y,hanging:!0});const at=et(p0,Do-.3,-ue-.3),dt=et(p0,Do-.3,ue+.3),St=dt[0]-at[0],bt=dt[1]-at[1],At=Math.hypot(St,bt),Wt=[St/At,bt/At];Vn(s,{p:at,d:Wt,n:[-p0.ax,-p0.az],len:At,H:G0});const Gt=et(p0,1.68,ue-.01);p.push({x:Gt[0],y:J0+1.74,z:Gt[1],nx:-p0.cx,nz:-p0.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const It of[-1,1]){const Ht=(d0,Ut,m0,i0,Vt,c0,S0)=>j0(d0,p0,Ut,m0,It*ue-Math.max(It*i0,It*Vt),It*ue-Math.min(It*i0,It*Vt),J0+c0,J0+S0);Ht(s.painted,Do,7.1,0,.045,0,.14),Ht(s.timberDark,2.24,3.96,0,.084,0,2.3),Ht(s.painted,2.18,4.02,0,.26,0,.095),Ht(s.terra,2.23,3.97,.08,.24,.095,.11);for(const d0 of[2.33,3.11]){Ht(s.timber,d0,d0+.76,.084,.11,.11,2.22);for(const[Ut,m0]of[[.2,.86],[.97,2.13]])Ht(s.timberDark,d0+.08,d0+.68,.11,.132,Ut,m0),Ht(s.timber,d0+.11,d0+.65,.132,.145,Ut+.035,m0-.035)}for(const d0 of[3.02,3.16])Ht(s.ironB,d0,d0+.034,.11,.19,.92,.98);Ht(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let d0=0;d0<18;d0++)Ht(s.timber,5.16,5.88,.035,.056,1.04+.055*d0,1.08+.055*d0);Ht(s.terra,5.08,5.96,0,.13,.96,1)}}{const N=_o.find(d0=>d0.id==="miguel-inner"),Y=N.pts[N.pts.length-2],at=N.pts[N.pts.length-1],dt=Q0(Y,[at[0]-Y[0],at[1]-Y[1]]),St=Math.hypot(at[0]-Y[0],at[1]-Y[1]);z.push(Fs(dt,St-.6,2.6,0,3.6,.85,J0+2,.35));for(const d0 of[-1,1]){const Ut=(Vt,c0,S0,_0,$0,P0,Ft)=>j0(Vt,ze,c0,S0,d0>0?_0:-$0,d0>0?$0:-_0,J0+P0,J0+Ft);Ut(s.painted,-.36,xo-.94,1.27,1.55,0,3.4),Ut(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Vt of[1.14,1.85]){for(const[c0,S0]of[[.12,.84],[.95,2.15]])Ut(s.timber,Vt,Vt+.65,1.18,1.2,c0,S0);Ut(s.ironB,Vt+.53,Vt+.58,1.13,1.19,.89,.95)}Ut(s.painted,1.03,2.63,1.03,1.265,0,.08);const m0=et(ze,xo-1,d0*.54),i0=et(ze,xo-1,d0*1.7);h.push({p:m0,q:i0,n:[-ze.ax,-ze.az],top:3.28,base:2.48})}s.soffit.horizontal(ve(ze,-.35,xo,-1.27,1.27),Fo,!1),j0(s.painted,ze,-.35,xo,-1.4,1.4,Fo,Fo+.24);for(const d0 of[2.55,7.35])ja(s,ze,d0,Fo);for(const d0 of[-1,1]){const Ut=1.27*d0,m0=Math.min(Ut,Ut-d0*.05),i0=Math.max(Ut,Ut-d0*.05);j0(s.timberDark,ze,6.35,7.26,m0,i0,J0,J0+2.14);for(let Vt=0;Vt<3;Vt++)j0(s.timber,ze,6.43,7.18,m0-.02,i0+.02,J0+.16+Vt*.63,J0+.71+Vt*.63)}z.push(Fs(ze,xo-1.18,1.55,0,4,1.05,J0+1.68,.24));const bt=et(dt,St-.6,2.6),At=et(dt,St-.6,-2.6),Wt=At[0]-bt[0],Gt=At[1]-bt[1],It=Math.hypot(Wt,Gt),Ht=[Wt/It,Gt/It];Vn(s,{p:bt,d:Ht,n:[Ht[1],-Ht[0]],len:It,H:3.6})}const R0=(N,Y)=>{const[at,dt]=x0(B0,N,Y);return at>-.95&&at<4.3&&dt<0},r0=(N,Y)=>nr(r,N,Y),Nt=(N,Y)=>vo(ao[1],N,Y,.35)||vo(ao[2],N,Y,.35)||vo(ao[3],N,Y,.35)||vo(ao[0],N,Y,.1);for(const N of _o){let Y=0;for(let at=0;at+1<N.pts.length;at++){const dt=N.pts[at],St=N.pts[at+1],bt=Math.hypot(St[0]-dt[0],St[1]-dt[1]),At=[(St[0]-dt[0])/bt,(St[1]-dt[1])/bt];for(const Wt of[-1,1]){const Gt=[-At[1]*Wt,At[0]*Wt],It=.3;let Ht=null,d0=null;const Ut=i0=>{if(Ht===null)return;const Vt=Ht,c0=i0,S0=dt[0]+At[0]*((Vt+c0)/2)+Gt[0]*(N.hw+.06),_0=dt[1]+At[1]*((Vt+c0)/2)+Gt[1]*(N.hw+.06),$0=Br(S0,_0);if(N.id==="cervantes"&&Wt>0&&(at===2||at===1&&Vt>bt-1.3)){Ht=null;return}if(N.id==="cervantes"&&at===1&&Wt<0&&Math.abs(c0-12.6)<.01&&Vt<11.28){const P0=(Yt,v0,k0)=>[dt[0]+At[0]*Yt+Gt[0]*v0,k0,dt[1]+At[1]*Yt+Gt[1]*v0],Ft=[[Vt,.75,.87,$0+.2],[11.28,.75,.87,$0+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([Yt,v0,k0,Z0])=>[P0(Yt,v0,0),P0(Yt,k0,0),P0(Yt,v0,Z0),P0(Yt,k0,Z0)]),[Kt,l0,n0,s0]=Ft[0];s.painted.quad(l0,Kt,n0,s0);for(let Yt=1;Yt<Ft.length;Yt++){const[v0,k0,Z0,Te]=Ft[Yt-1],[ke,xe,C0,K0]=Ft[Yt];s.painted.quad(v0,ke,C0,Z0),s.painted.quad(xe,k0,Te,K0),s.painted.quad(Te,Z0,C0,K0)}const[X,xt,Tt,Ot]=Ft[Ft.length-1];s.painted.quad(X,xt,Ot,Tt),Ht=null;return}if(N.id==="cervantes"&&at===2){const P0=(Kt,l0,n0)=>[dt[0]+At[0]*Kt+Gt[0]*l0,n0,dt[1]+At[1]*Kt+Gt[1]*l0],Ft=[Vt,...Vt<oo&&c0>oo?[oo]:[],c0];for(let Kt=1;Kt<Ft.length;Kt++){const l0=Ft[Kt-1],n0=Ft[Kt],s0=.18+J0*Math.min(1,l0/oo),X=.18+J0*Math.min(1,n0/oo),xt=Wt>0?.75:.87,Tt=1.62-xt;s.painted.quad(P0(l0,xt,s0),P0(l0,Tt,s0),P0(n0,Tt,X),P0(n0,xt,X)),s.painted.quad(P0(l0,xt,0),P0(l0,xt,s0),P0(n0,xt,X),P0(n0,xt,0)),s.painted.quad(P0(n0,Tt,0),P0(n0,Tt,X),P0(l0,Tt,s0),P0(l0,Tt,0))}Ht=null;return}s.painted.obox(S0,_0,At[0],At[1],c0-Vt,.12,0,$0+.2),Ht=null},m0=i0=>{if(d0===null)return;const Vt=d0,c0=i0;if(c0-Vt>.5){const S0=N.front+.13,_0=dt[0]+At[0]*((Vt+c0)/2)+Gt[0]*S0,$0=dt[1]+At[1]*((Vt+c0)/2)+Gt[1]*S0,P0=at===2&&Wt<0&&Math.abs(Vt-4.2)<.01&&c0===bt,Ft=N.id==="cervantes"&&(P0||Na(_0,$0))?Uo([s.stucco.idx,s.painted.idx]):void 0,Kt=1.85;s.stucco.obox(_0,$0,At[0],At[1],c0-Vt,.26,-.02,Kt),s.painted.obox(_0,$0,At[0],At[1],c0-Vt+.02,.32,Kt,Kt+.06),s.painted.obox(_0,$0,At[0],At[1],c0-Vt,.2,Kt+.06,Kt+.12),Ft==null||Ft();const l0=[dt[0]+At[0]*Vt+Gt[0]*N.front,dt[1]+At[1]*Vt+Gt[1]*N.front],n0=[dt[0]+At[0]*c0+Gt[0]*N.front,dt[1]+At[1]*c0+Gt[1]*N.front];h.push({p:l0,q:n0,n:[-Gt[0],-Gt[1]],top:Kt+.1})}d0=null};for(let i0=0;i0<bt;i0+=It){const Vt=i0+It/2,c0=dt[0]+At[0]*Vt+Gt[0]*(N.hw+.06),S0=dt[1]+At[1]*Vt+Gt[1]*(N.hw+.06);let _0=!r0(c0,S0)&&!Nt(c0,S0);for(const Z0 of _o)Z0!==N&&Ws(Z0,c0,S0).d<Z0.hw+.1&&(_0=!1);for(const Z0 of ao)vo(Z0,c0,S0,.05)&&(_0=!1);c0>O0.x0&&c0<O0.x1&&S0>O0.z0&&S0<O0.z1&&(_0=!1);const $0=N.id==="pool-link"||N.id==="elena-north"&&Vt<Wr+8.8,P0=N.id==="cervantes"&&Wt>0&&Math.abs(x0(l,c0,S0)[0])<.72,Ft=N===jr||N===J1&&(Y+Vt>27.4||Y+Vt<(Wt>0?18.6:10)),Kt=N.id==="cervantes"&&Wt<0&&R0(c0,S0);(P0||$0||Ft||Kt)&&(_0=!1);const l0=N.id==="cervantes"&&Na(c0,S0);_0&&!l0&&Ht===null&&(Ht=i0),(!_0||l0)&&Ut(i0);const n0=dt[0]+At[0]*Vt+Gt[0]*(N.front+.15),s0=dt[1]+At[1]*Vt+Gt[1]*(N.front+.15);let X=!r0(n0,s0)&&!Nt(n0,s0)&&!ec(n0,s0,.3);for(const Z0 of _o)Z0!==N&&Ws(Z0,n0,s0).d<Z0.front+.05&&(X=!1);Math.hypot(n0+145.08,s0-52.69)<3.3&&(X=!1),(Ft||Kt||$0||N.id==="elena-north"&&Wt>0&&Vt>33||N.id==="cervantes"&&Wt>0&&Y+Vt>12.5)&&(X=!1),X&&d0===null&&(d0=i0),X||m0(i0);const xt=(N.hw+.15+N.front)/2,Tt=dt[0]+At[0]*Vt+Gt[0]*xt,Ot=dt[1]+At[1]*Vt+Gt[1]*xt,[Yt,v0]=x0(B0,Tt,Ot);!(Yt>-.8&&Yt<4.2&&v0<-.7&&v0>-3)&&_0&&!r0(Tt,Ot)&&!ec(Tt,Ot,.1)&&Math.round(Vt/It)%2===0&&u.push({x:Tt,z:Ot,nx:Gt[0],nz:Gt[1],width:N.front-N.hw-.2,lane:N.id,s:Y+Vt})}Ut(bt),m0(bt)}Y+=bt}}s.painted.obox((O0.x0+O0.x1)/2,O0.z1+.1,1,0,O0.x1-O0.x0,.2,0,.5),p5(s),v3(s),w3(t,e);const lt=(N,Y,at=!0,dt="")=>{if(!N.vertexCount)return;const St=new U0(N.build(),Y);St.castShadow=at,St.receiveShadow=!0,St.name=dt,t.add(St)};lt(K,T0({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),lt(ft,T0({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:Wo},surface:`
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
  vec2 centre = axis*(${Xe.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),lt(n,Or(),!0,"eva-whitewash"),lt(s.stucco,e.stucco,!0,"stucco"),lt(s.painted,e.painted,!0,"painted"),lt(s.glass,e.glass,!1,"glass"),lt(s.timber,e.timber,!0,"timber"),lt(s.timberDark,e.timberDark,!0,"timberDark"),lt(s.ironG,e.ironGreen,!0,"ironG"),lt(s.ironB,e.ironBlack,!0,"ironB"),lt(s.terra,e.terracotta,!0,"terra"),lt(s.eaveClay,e.pot,!0,"eave-course"),lt(s.roof,e.roof,!0,"roof"),lt(s.soffit,e.painted,!1,"soffit"),lt(s.lantern,e.lanternPane,!1,"lantern"),lt(s.pane,e.lanternPane,!1,"lantern-panes");{const N=new j1(.032,12,8);for(const Y of a){const at=new U0(N,e.bulb);at.position.set(Y.x,Y.y,Y.z),at.scale.set(1,1.35,1),t.add(at)}}if(Ye.length){const N=new U0(en(Ye),e.ironBlack);N.castShadow=!0,N.receiveShadow=!0,N.name="lantern-iron",t.add(N)}if(mn.length){const N=new U0(en(mn),e.terracotta);N.castShadow=!0,N.receiveShadow=!0,N.name="tile-mouths",t.add(N)}lt(o,e.junctionStone,!0,"elena-inserts"),lt(rt,M5(),!1,"elena-lion-border"),lt(s.ceramic,e.ceramicBlue,!1,"ceramic"),lt(s.awning,e.awning,!0,"awnings"),lt(s.shutterG,e.timberGreen,!0,"shutters-green"),lt(s.coir,e.coir,!1,"doormats"),lt(s.hose,e.hose,!0,"hose"),lt(s.rubber,e.rubber,!1,"rubber");for(const[N,Y]of z.entries()){const at=new U0(Y,N<2?e.painted:e.stucco);at.castShadow=!0,at.receiveShadow=!0,t.add(at)}{const[N,Y]=et(f0,go/2,0),[at,dt]=et(qe,ro/2,0),St=At=>Math.min(Math.hypot(At[0]-N,At[1]-Y),Math.hypot(At[0]-at,At[1]-dt)),bt=V1.slice().sort((At,Wt)=>St(At)-St(Wt)).slice(0,24);F0.uStains.value.forEach((At,Wt)=>bt[Wt]?At.set(bt[Wt][0],bt[Wt][1],bt[Wt][2],bt[Wt][3]):At.set(0,0,0,0))}return{group:t,masses:r,lanterns:c,climbers:h,beds:u,signs:p,bulbs:a}}function _5(){return{stucco:Uc(),stuccoWarm:Uc(new z0(1,.97,.92),"stuccoWarm"),painted:Ll(),glass:Vl(),timber:A1(new z0(.3,.15,.07),"timber"),timberDark:A1(new z0(.16,.085,.045),"timberDark"),timberBench:A1(new z0(.11,.07,.045),"timberBench"),ironGreen:Ja(new z0(.035,.085,.055),"ironGreen"),ironBlack:Ja(new z0(.018,.018,.02),"ironBlack"),terracotta:Fl(),rubber:Bl(),roof:Nl(),leaves:Ea("leaves",.72),bracts:Ea("bracts",.6),fronds:Ea("fronds",.5),bark:ta(),palmBark:ta(new z0(.24,.19,.13),"palmbark"),pot:Hl(),ceramicBlue:ea(null,new z0(.55,.62,.78),"ceramicBlue"),ceramicWhite:ea(null,new z0(.8,.8,.76),"ceramicWhite"),coping:$l(),steel:Xl(),poolTile:Kl(),awning:Ul(),lantern:Hc(7),lanternPane:Jl(),bulb:Hc(55),foliageCore:Yl(),brass:Ol(),lawnLime:T0({key:"elena-rim",surface:`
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
}`}),junctionStone:T0({key:"elena-aggregate",surface:Ur+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${B0.ox},${B0.oz});
  vec2 axis = vec2(${B0.ax},${B0.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${io[0]} : (course < 2.5 ? ${io[1]} : ${io[2]});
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
}`}),lawn:T0({key:"elena-turf",uniforms:{uPoolPlan:{value:Rr()}},surface:`
${Gr}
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
}`}),cushion:rn(new z0(.72,.68,.6),"cushion"),lounger:rn(new z0(.75,.74,.72),"loungerframe"),lifeRing:rn(new z0(.75,.12,.06),"lifering"),lifeRingWhite:rn(new z0(.8,.8,.78),"liferingw"),soil:rn(new z0(.12,.08,.05),"soil"),timberGreen:A1(new z0(.035,.11,.06),"timberGreen"),coir:Ql(),hose:rn(new z0(.03,.22,.06),"hose"),soilMound:t3()}}function G5(e,o,t){const{water:n,id:s}=o,a=new L0,c=new L0,h=new L0;h.horizontal(n,Il);const u=n.map(([p,g],f)=>{const[r,i]=n[(f+n.length-1)%n.length],[d,w]=n[(f+1)%n.length],x=Math.hypot(w-i,d-r);return(v,m)=>[p+(w-i)*v/x,m,g-(d-r)*v/x]});let l=0;for(let p=0;p<n.length;p++){const g=(p+1)%n.length,f=u[p],r=u[g],i=l+Math.hypot(n[p][0]-n[g][0],n[p][1]-n[g][1]);c.quadUV(f(0,-.4),r(0,-.4),r(0,0),f(0,0),[l,-.4],[i,-.4],[i,0],[l,0]);const d=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let w=1;w<d.length;w++){const x=d[w-1],v=d[w];a.quadUV(f(...x),r(...x),r(...v),f(...v),[l,0],[i,0],[i,.03],[l,.03])}l=i}for(const[p,g,f]of[[c,t.poolTile,"mosaic"],[a,t.coping,"coping"],[h,Zl(o),"water"]]){const r=new U0(p.build(),g);r.name=s+"-"+f,r.receiveShadow=!0,r.castShadow=f==="coping",e.add(r)}}function R5(e,o){const t=new fo;t.name="pool-gardens";const n=[];for(const f of o)G5(t,f,e);const s=[],a=(f,r=.022)=>{const i=new g1(f.map(d=>new Q(...d)));s.push(new f1(i,f.length*7,r,10,!1))},c=(f,r)=>{s.push(new So(.055,.07,.028,16).translate(f,.014,r))};function h(f,r,i){const[d,w]=i,x=r[0]-f[0],v=r[1]-f[1],m=Math.hypot(x,v);for(const y of[-1,1]){const[k,M]=y<0?f:r,z=d+x*y/2,b=w+v*y/2;c(k,M),a([[k,0,M],[k,.59,M],[(k+z)/2,.79,(M+b)/2],[z,.56,b],[z,-.96,b]]),n.push({x:k,z:M,r:.09})}for(const y of[-.12,-.44,-.76])s.push(new Ho(m,.028,.1).rotateY(-Math.atan2(v,x)).translate(d,y,w))}for(const f of o)for(const r of f.ladders??[])h(...r);for(const{steps:f}of o){if(!f)continue;const{start:[r,i],forward:[d,w]}=f;for(const x of[-.35,.35]){const v=(y,k)=>[r+y*d-x*w,k,i+y*w+x*d],m=v(-.35,0);c(m[0],m[2]),a([m,v(-.35,.68),v(-.21,.86),v(.12,.8),v(.95,.39),v(1.11,.21),v(1.11,-.74)]),n.push({x:m[0],z:m[2],r:.08})}}for(const[f,r]of o.flatMap(i=>i.showers??[]))c(f,r),a([[f,0,r],[f,1.8,r],[f-.03,1.99,r],[f-.19,2.13,r],[f-.33,2.13,r],[f-.36,2.09,r]],.024),s.push(new So(.031,.068,.046,20).translate(f-.36,2.07,r)),s.push(new So(.027,.03,.07,16).rotateZ(Math.PI/2).translate(f-.041,1.04,r)),n.push({x:f,z:r,r:.07});const u=[],l=[];for(const[f,r]of o.flatMap(i=>i.covers??[]))u.push(new So(.14,.14,.008,48).translate(f,.004,r)),l.push(new So(.012,.012,.003,12).translate(f+.08,.009,r));for(const[f,r]of o.flatMap(i=>i.drains??[])){const i=new L0;i.box(f-.19,0,r-.19,f+.19,.006,r+.19),u.push(i.build()),l.push(new So(.15,.15,.006,48).translate(f,.009,r));for(const d of[.054,.079,.104,.129])s.push(new Zs(d,.004,6,48).rotateX(Math.PI/2).translate(f,.013,r));for(let d=0;d<4;d++)s.push(new Ho(.27,.005,.008).rotateY(d*Math.PI/4).translate(f,.014,r));s.push(new So(.042,.042,.01,24).translate(f,.015,r))}for(const[f,r]of[[u,e.coping],[l,e.ironBlack]]){if(!f.length)continue;const i=new U0(en(f),r);i.receiveShadow=!0,t.add(i)}const p=[],g=[];for(const{centre:f,rings:r}of o)for(const[i,d]of r??[]){const w=Math.atan2(f[0]-i,f[1]-d);c(i,d),s.push(new So(.025,.031,1.23,12).translate(i,.615,d));const x=v=>v.translate(0,0,.104).rotateY(w).translate(i,.92,d);s.push(new Ho(.042,.04,.21).rotateY(w).translate(i+.08*Math.sin(w),1.135,d+.08*Math.cos(w))),p.push(x(new Zs(.287,.064,14,56)));for(let v=0;v<4;v++)g.push(x(new Zs(.287,.066,14,6,.32).rotateZ(v*Math.PI/2-.16))),g.push(x(new Zs(.351,.006,6,16,Math.PI/2).rotateZ(v*Math.PI/2)));n.push({x:i,z:d,r:.13})}for(const[f,r]of[[s,e.steel],[p,e.lifeRing],[g,e.lifeRingWhite]]){if(!f.length)continue;const i=new U0(en(f),r);i.castShadow=i.receiveShadow=!0,t.add(i)}return{group:t,obstacles:n}}function W5(e){const{group:o,obstacles:t}=R5(e,[ua,pa]),n=new L0,s=new L0;n.box(-.55,0,-.45,.55,.51,.45),n.box(-.575,.51,-.475,.575,.57,.475);for(const a of[-1,1]){const c=a*.265;s.box(c-.235,.048,.45,c+.235,.477,.454);for(let h=0;h<10;h++)n.box(c-.228,.062+.04*h,.454,c+.228,.09+.04*h,.472);s.box(c-.02,.38,.471,c+.02,.42,.485)}for(const[a,c]of[[n,e.painted],[s,e.ironBlack]]){const h=new U0(a.build(),c);h.position.set(-171.28,0,19.6),h.rotation.y=40.1*Math.PI/180,h.castShadow=h.receiveShadow=!0,o.add(h)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function L5(e,o,t=!1){const s=Math.max(96,Math.round(512/o*.22)),a=document.createElement("canvas");a.width=512,a.height=s;const c=a.getContext("2d");c.fillStyle="#e9e6dc",c.fillRect(0,0,512,s);const h=Math.max(1,Math.round(o/.15));c.strokeStyle="rgba(120,120,110,0.55)",c.lineWidth=2;for(let l=1;l<h;l++)c.beginPath(),c.moveTo(l/h*512,0),c.lineTo(l/h*512,s),c.stroke();if(c.strokeStyle="#1d3f8f",c.lineWidth=s*.06,c.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),c.fillStyle="#1d3f8f",c.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",c.textAlign="center",c.textBaseline="middle",c.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){c.clearRect(0,0,512,s);let l=0;for(const p of e.split(" ")){const g=p.length*34;c.fillStyle="#14181e",c.fillRect(l,15,g,66),c.fillStyle="#faf9ed",c.font="bold 44px Georgia, serif",c.fillText(p,l+g/2,50,g-6),l+=g+12}}if(t||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const l=512/e.length;c.clearRect(0,0,512,s),c.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((p,g)=>{p!==" "&&(c.fillStyle="#181923",c.fillRect(g*l+1,0,l-2,s),c.fillStyle="#fffced",c.fillText(p,(g+.5)*l,s*.54,l-5))})}const u=new ra(a);return u.colorSpace=lc,u.anisotropy=4,u}function Un(e,o=18){return new xr(e.map(([t,n])=>new De(t,n)),o)}function j5(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new L0,t=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),s=o.vertex([0,.009,0],[0,1,0],0,0);let a=[];for(const[u,l,p]of e){const g=p*Math.PI/180,f=Array.from({length:t},(r,i)=>{const d=2*Math.PI*i/t,w=Math.cos(d),x=Math.sin(d),v=w*u/1e3,m=x*u/1e3;return o.vertex([v,l/1e3,m],[w*Math.sin(g),Math.cos(g),x*Math.sin(g)],v,m)});for(let r=0;r<t;r++){const i=(r+1)%t;a.length?(o.tri(a[r],f[r],f[i]),o.tri(a[r],f[i],a[i])):o.tri(n,f[r],f[i])}a=f}for(let u=0;u<t;u++)o.tri(s,a[(u+1)%t],a[u]);const c=T0({key:"elena-lawn-cover",surface:`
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
}`}),h=new U0(o.build(),c);return h.name="elena-lawn-cover",h.position.set(-154.68,.098,61.42),h.receiveShadow=!0,h}function F5(e,o){const t=new fo;t.name="props";const n=[],s=[];for(const m of o.signs){const y=m.h??(m.text.length<=3?.18:.22),k=new wr(m.w,y),M=ea(L5(m.text,m.w,m.darkTiles),new z0(.8,.8,.76),"sign-"+m.text.replace(/\s/g,"")),z=new U0(k,M);z.position.set(m.x+m.nx*.012,m.y,m.z+m.nz*.012),z.lookAt(m.x+m.nx,m.y,m.z+m.nz),t.add(z)}const a=Un([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),c=Un([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=Un([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),u=Un([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),l=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],p=Un(l,32),g=p.getIndex().array,f=(l.length-1)*6,r=[],i=[];for(let m=0;m<g.length;m+=f){const y=m+f;r.push(...g.subarray(m,y-6)),i.push(...g.subarray(y-6,y))}p.setIndex(r.concat(i)),p.clearGroups(),p.addGroup(0,r.length,0),p.addGroup(r.length,i.length,1);const d=T0({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${h0.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${f0.ox},${f0.oz}), vec2(${f0.cx},${f0.cz})));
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
    }`}),w=(m,y,k,M,z="none",b=!1,S=0)=>{const E=S?new U0(p,[d,e.soil]):new U0(b?h:M?a:c,b?e.ceramicBlue:e.pot);S&&!M&&E.scale.set(.66,.64,.66),E.position.set(m,y+(S?.012*(M?1:.7):.03),k);const q=new U0(u,S?d:e.pot);q.position.set(m,y,k),q.scale.setScalar(M?1:.7),q.receiveShadow=!0,t.add(q),E.rotation.y=m*3.1,E.castShadow=!0,E.receiveShadow=!0,t.add(E);const C=M?.5:b?.55:.31;n.push({x:m,y:y+C+(S&&M?.47-S*.055:M?.45:.26),z:k,r:S&&M?.46:M?.48:.28,n:M?520:180,flower:z,hall:!!S}),s.push({x:m,z:k,r:M?.38:.25})};for(const m of[-1,1]){const[y,k]=et(f0,8.25,m);w(y,h0,k,!0,"none",!1,m)}const x=new L0,v=new L0;for(const[m,y]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[k,M]=et(f0,m,y),z=(b,S,E,q,C,T,A)=>{const[I,G]=et(f0,m+S,y+E);b.obox(I,G,f0.ax,f0.az,q,C,h0+T,h0+A)};z(x,0,0,.677,.395,0,.255),z(v,0,0,.636,.357,.255,.292);for(const b of[-1,1])z(x,b*.33,0,.04,.42,.255,.314),z(x,0,b*.19,.62,.04,.255,.314);s.push({x:k,z:M,r:.25}),n.push({x:k,y:h0+.57,z:M,r:.28,n:180,flower:"none",hall:!0});for(let b=0;b<3;b++){const[S,E]=et(f0,m+.24*b,y);n.push({x:S,y:h0+.81+b*.23+(y>0?.12:0),z:E,r:.34+.03*b,n:235,hall:!0})}}for(const m of[new U0(x.build(),e.painted),new U0(v.build(),e.soil)])m.castShadow=m.receiveShadow=!0,m.name="elena-hedge-bed",t.add(m);for(const[m,y,k]of[[1.78,-ue+.35,!0],[1.68,ue-.35,!0],[5.6,-ue+.3,!1]]){const[M,z]=et(qe,m,y);w(M,J0,z,k,"none",!k)}for(const m of[-1,1]){const[y,k]=et(ze,xo-1.72,m*.86);w(y,J0,k,!1,"red")}for(const[m,y]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])w(m,0,y,!1,"red");{const m=new L0,[y,k]=et(qe,5.75,ue-.28),M=qe.ax,z=qe.az;for(let S=-2;S<=2;S++)m.obox(y+qe.cx*S*.082,k+qe.cz*S*.082,M,z,1.5,.074,.42,.46);for(const S of[.55,.67,.79])m.obox(y+qe.cx*.17,k+qe.cz*.17,M,z,1.5,.045,S,S+.105);for(const S of[-.65,.65])m.obox(y+M*S,k+z*S,M,z,.06,.4,0,.42),m.obox(y+M*S+qe.cx*.17,k+z*S+qe.cz*.17,M,z,.05,.05,.42,.9);const b=new U0(m.build().translate(0,J0,0),e.timberBench);b.castShadow=!0,b.receiveShadow=!0,t.add(b),s.push({x:y+M*.5,z:k+z*.5,r:.35},{x:y-M*.5,z:k-z*.5,r:.35})}return t.add(j5()),{group:t,balls:n,obstacles:s}}const B5=`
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
}`,N5=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function V5(e){const o=new fo;o.name="motes";const t=[];for(const s of e){const a=new Float32Array(s.n*3),c=new Float32Array(s.n*4);for(let i=0;i<s.n;i++)c[i*4]=Math.random(),c[i*4+1]=Math.random(),c[i*4+2]=Math.random(),c[i*4+3]=Math.random();const h=new Ro;h.setAttribute("position",new zc(a,3)),h.setAttribute("aSeed",new zc(c,4));const u=s.a1-s.a0,l=s.c1-s.c0,p=new rc({vertexShader:B5,fragmentShader:N5,uniforms:{uTime:F0.uTime,uSunColor:F0.uSunColor,tShadow:{value:null},uShadowMat:{value:new Ve},uBoxMin:{value:new Q(0,s.y0,0)},uBoxSize:{value:new Q(u,s.y1-s.y0,l)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Vi,depthWrite:!1,transparent:!0}),g=new Ui(h,p);g.frustumCulled=!1;const[f,r]=et(s.f,s.a0,s.c0);g.matrixAutoUpdate=!1,g.matrix.makeBasis(new Q(s.f.ax,0,s.f.az),new Q(0,1,0),new Q(s.f.cx,0,s.f.cz)),g.matrix.setPosition(f,0,r),g.renderOrder=20,o.add(g),t.push(p)}return{group:o,bind:(s,a)=>{const c=s.shadow.map;for(const h of t)h.uniforms.tShadow.value=c?c.texture:null,h.uniforms.uShadowMat.value.copy(s.shadow.matrix),h.uniforms.uPx.value=a,h.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,h.visible=!!c}}}async function U5(e,o,t){const n=new fo;n.name="world";const s=_5(),a=()=>new Promise(D=>setTimeout(D,0));o(.05,"Laying the terracotta");const c=jl(n3(c3)),h=new U0(J3(Kr),c);h.receiveShadow=!0,h.name="ground",n.add(h);{const D=new Ro,_=[[1,go,-q0,.12],[Xe.level.rampLength,go,.12,q0],[go,Se.a1,-Se.hw,Se.hw],[Ne.a0,Ne.a1+.3,-1.7,Ne.hw]],F=[],j=[];for(const[ot,$,K,rt]of _){const yt=F.length/3;for(const[vt,t0]of[[ot,K],[$,K],[$,rt],[ot,rt]]){const[Jt,b0]=et(f0,vt,t0);F.push(Jt,h0,b0)}j.push(yt,yt+2,yt+1,yt,yt+3,yt+2)}if(D.setAttribute("position",new we(F,3)),D.setAttribute("normal",new we(F.map((ot,$)=>$%3===1?1:0),3)),D.setAttribute("uv",new we(new Array(F.length/3*2).fill(0),2)),D.setIndex(j),D.computeVertexNormals(),D.getAttribute("normal").getY(0)<0){for(let ot=0;ot<j.length;ot+=3)[j[ot+1],j[ot+2]]=[j[ot+2],j[ot+1]];D.setIndex(j),D.computeVertexNormals()}const U=new U0(D,c);U.receiveShadow=!0,n.add(U)}await a();const u=new L0,l=(D,_,F,j,B,U,ot=U)=>{const $=(K,rt,yt)=>{const[vt,t0]=et(D,K,rt);return[vt,yt,t0]};u.quad($(_,j,U),$(_,B,U),$(F,B,ot),$(F,j,ot))},p=-1.075;l(B0,0,oo,p,.02,0,J0);const[g,f]=et(B0,0,p),[r,i]=et(B0,oo,p),d=[-B0.cx,0,-B0.cz];u.tri(u.vertex([g,0,f],d,0,0),u.vertex([r,J0,i],d,oo,J0),u.vertex([r,0,i],d,oo,0)),io.forEach((D,_)=>l(B0,D,io[_+1]??oo,.02,.78,J0*(_+1)/io.length)),n.add(l5(s,c)),n.add(Q3(s)),n.add(K3(s,c)),n.add(o5(s,t.foliageDensity)),n.add(c5(s)),l(B0,oo,Mr,-1.12,1.12,J0);const w=(D,_=!1)=>{const F=ot=>x0(B0,...et(qe,ot,D))[1],j=_?ro:(-1.12-F(0))/(F(1)-F(0)),[B,U]=et(qe,j,D);return[B,J0+(_?.001:0),U]};u.quad(w(-ue),w(ue),w(ue,!0),w(-ue,!0)),l(To,0,ne.end,-.64,ne.across[0],0,.5),ne.risers.forEach((D,_)=>l(To,D+Vs,ne.risers[_+1]??ne.end,ne.across[0],ne.across[1],.5*(_+1)/ne.risers.length)),n.add(h5(s));const x=_o.find(D=>D.id==="miguel-inner");for(let D=1;D<x.pts.length;D++){const[_,F]=x.pts[D-1],[j,B]=x.pts[D],U=Q0([_,F],[j-_,B-F]);l(U,-.07,Math.hypot(j-_,B-F)+.07,-1.15,1.15,J0+5e-4*D)}const v=(D,_)=>{const[F,j]=et(ze,-.35,D);if(_)return[F,J0+.002,j];const U=(-1.5-x0(Be,F,j)[1])/(ze.ax*Be.cx+ze.az*Be.cz);return[F+ze.ax*U,J0,j+ze.az*U]};u.quad(v(-1.27,!0),v(1.27,!0),v(1.27,!1),v(-1.27,!1)),Lr.draw(u);const m=new U0(u.build(),c);m.receiveShadow=!0,m.name="cervantes-upper-lane",n.add(m),o(.2,"Raising the walls");const y=D5(s);y.signs.push(...T2),n.add(y.group),n.add(o3(s,t.foliageDensity,!1)),await a(),o(.45,"Filling the pools");const k=W5(s);n.add(k.group);const M=F5(s,y);n.add(M.group),await a();const z=[...k.obstacles,...M.obstacles],b=(D,_)=>{if(d3(D,_))return!1;const[F,j]=x0(f0,D,_);if(F>=Se.a1-.34&&F<=Ne.a1&&Math.abs(j)<Ne.hw)return!1;const B=F>go-.55?1.15:q0;let U=F>=-1.38&&F<Se.a1-.34&&Math.abs(j)<B-.22;if(Ya(F,j,.22)&&(U=!0),F>=0&&F<Se.a1&&Math.abs(j)<q0&&!U)return!1;for(const Rt of _o){const ft=Ws(Rt,D,_);ft.d<=Rt.hw-.05&&ft.s>=Rt.walk[0]&&ft.s<=Rt.walk[1]&&(U=!0)}if(!U)for(const Rt of ao)vo(Rt,D,_,-.22)&&(U=!0);!U&&D>O0.x0+.25&&D<O0.x1&&_>O0.z0+.25&&_<O0.z1-.25&&(U=!0),!U&&D>-137.65&&D<-119.7&&_>85.8&&_<99.3&&(U=Oa(D,_)||D>-137.58+Math.max(0,_-89.43)*.45&&D<-121&&_>86.3&&_<98),a5(D,_)&&(U=!0);const[ot,$]=x0(x1,D,_);ot>=-.56&&ot<Ns-.22&&Math.abs($)<.31&&(U=!0);const[K,rt]=x0(To,D,_);if(K>=0&&K<ne.end&&(rt<-.6||rt>ne.across[1])&&Math.abs(rt)<1.4||K>2.4&&K<3.7&&Math.abs(rt)>.61&&Math.abs(rt)<1.4||(U=b2(D,_)||wl(D,_)||Gc(D,_)||(k2(D,_)??U),r2(D,_)||!U&&!a2(D,_))||_>89&&_<101&&D<-134&&D>-140&&(Fe(D,_,tc)||Go(D,_,tc)<.22))return!1;const[yt,vt]=x0(ze,D,_);if(yt>xo-1.39&&yt<xo-.78&&Math.abs(vt)>.8&&Math.abs(vt)<1.8||yt>-.78&&yt<.1&&Math.abs(vt)>.63&&Math.abs(vt)<1.9)return!1;const[t0,Jt]=x0(Le,D,_);if(t0>-1&&t0<.4&&Math.abs(Jt)>.51&&Math.abs(Jt)<3.9)return!1;const[b0,A0]=x0(qe,D,_);if(Math.abs(b0-ro+.15)<.36&&Math.abs(A0)>.9&&Math.abs(A0)<ue+.3||b0>Do-.48&&b0<Do+.15&&Math.abs(A0)>1.14&&Math.abs(A0)<1.94||kl(D,_,.38)||Sl(D,_,.38))return!1;for(const Rt of z)if(Math.hypot(D-Rt.x,_-Rt.z)<Rt.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const S=w5(s,y,t.foliageDensity,(D,_,F)=>ec(D,_,F),M.balls);n.add(S.group);const E=r3(S.group,s,t.foliageDensity);for(const D of S.obstacles)z.push(D);await a();const q=[];for(const D of y.lanterns.filter(_=>_.hanging)){const _=new Hi(16761993,1.3,6.5,2);_.position.set(D.x,D.y-.9,D.z),_.castShadow=!1,n.add(_),q.push(_)}const C=[];{const[D,_]=et(f0,go/2,0);C.push([D,_,f0.ax,f0.az,go/2,q0,vs,2.4]);const[F,j]=et(qe,(ro+Do)/2,0),[B,U]=et(ze,xo/2,0);C.push([B,U,ze.ax,ze.az,xo/2,1.27,Fo,1.5]),C.push([F,j,qe.ax,qe.az,(ro-Do)/2,ue,Fo,2.2])}Cn("covered passages",C.length,F0.uCoverA.value.length),C.forEach((D,_)=>{F0.uCoverA.value[_].set(D[0],D[1],D[2],D[3]),F0.uCoverB.value[_].set(D[4],D[5],D[6],D[7])});const T=C.map(D=>({cx:D[0],cz:D[1],ax:D[2],az:D[3],halfLen:D[4]+1.2,halfWidth:D[5]+.2,height:D[6]+.2,density:.2}));{const D=Se.a0,_=Ne.a1,[F,j]=et(f0,(D+_)/2,0);T.push({cx:F,cz:j,ax:f0.ax,az:f0.az,halfLen:(_-D)/2,halfWidth:Se.hw+.2,height:3.6,density:.18})}Cn("shaft air boxes",T.length,Ae.air);const A=(D,_)=>{for(const F of C){const j=D-F[0],B=_-F[1],U=j*F[2]+B*F[3],ot=-j*F[3]+B*F[2];if(Math.abs(U)<F[4]&&Math.abs(ot)<F[5]+.1)return Math.min(1,(F[4]-Math.abs(U))/2)}return 0},I=(D,_)=>{for(const B of Xr.mats){const U=D-B.x,ot=_-B.z,$=Math.cos(B.angle),K=Math.sin(B.angle);if(Math.abs($*U+K*ot)<B.along&&Math.abs(-K*U+$*ot)<B.across)return"pebble"}const[F,j]=x0(f0,D,_);if(Ya(F,j)&&Math.abs(j)>q0)return"tile";if(F>0&&F<1.65&&j>.12&&j<q0)return"rubber";for(const B of ao)if(vo(B,D,_)&&B.kind===2)return"glaze";if(Gc(D,_)&&Ir(D,_)[0]>=.15)return"tile";if(Oa(D,_)||_>85&&D>-139)return"deck";for(const B of _o)if(Ws(B,D,_).d<B.hw&&B.kind===2)return"glaze";return"tile"},G=V5([{f:f0,a0:.2,a1:go,c0:-q0+.05,c1:q0-.05,y0:h0+.1,y1:vs-.1,n:1400},{f:f0,a0:go,a1:Ne.a1,c0:-1.7,c1:Ne.hw,y0:h0+.1,y1:3.3,n:1600}]);n.add(G.group),e.add(n),o(1,"Ready");const L=[...S.emitters,{x:Za[0],z:Za[1],kind:"pool"},{x:Xa[0],z:Xa[1],kind:"pool"}];return{group:n,sections:E,mats:s,arch:y,walkable:b,groundY:Br,surfaceAt:I,coverAt:A,airs:T,lights:q,emitters:L,motes:G}}const H5=2.1,rr=3.8,$5=.75;class O5{constructor(o){Xt(this,"x",0);Xt(this,"z",0);Xt(this,"yaw",0);Xt(this,"pitch",0);Xt(this,"eye",1.62);Xt(this,"y",0);Xt(this,"vx",0);Xt(this,"vz",0);Xt(this,"phase",0);Xt(this,"crouchT",0);Xt(this,"yawVel",0);Xt(this,"dip",0);Xt(this,"lastGround",0);Xt(this,"onStep",null);Xt(this,"speed",0);this.env=o}teleport(o,t,n,s,a){this.x=o,this.z=t,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,t,n){var M;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const s=t.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const a=t.crouch?$5:t.run?rr:H5,c=Math.sin(this.yaw),h=-Math.cos(this.yaw),u=Math.cos(this.yaw),l=Math.sin(this.yaw);let p=c*t.move.y+u*t.move.x,g=h*t.move.y+l*t.move.x;const f=Math.hypot(p,g);f>1&&(p/=f,g/=f);const r=p*a,i=g*a,d=f>.01?7:9;this.vx+=(r-this.vx)*Math.min(1,o*d),this.vz+=(i-this.vz)*Math.min(1,o*d);const w=this.x,x=this.z,v=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let z=0;z<v;z++){const b=this.vx*o/v,S=this.vz*o/v,E=this.x+b,q=this.z+S;this.env.walkable(E,q)?(this.x=E,this.z=q):this.env.walkable(E,this.z)?(this.x=E,this.vz*=.5):this.env.walkable(this.x,q)?(this.z=q,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const m=Math.hypot(this.x-w,this.z-x);this.speed=o>0?m/o:0;const y=this.env.groundY(this.x,this.z);Math.abs(y-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=y,this.y+=(y-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const k=this.phase;this.phase+=m*(t.run?2.15:2.6),Math.floor(k/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((M=this.onStep)==null||M.call(this,this.speed))}apply(o,t,n){const s=this.eye-(this.eye-1.05)*this.crouchT,a=t,c=Math.min(1,this.speed/rr),h=Math.abs(Math.sin(this.phase))*(.022+.03*c)*a*Math.min(1,this.speed/.6),u=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),l=Math.sin(n*1.6)*.004*a,p=Math.cos(this.yaw),g=Math.sin(this.yaw);o.position.set(this.x+p*u,this.y+s+h+l-this.dip*a,this.z+g*u),o.rotation.order="YXZ";const f=ee.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*c;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*a,-this.yaw,f)}}function ir(e,o,t=!1){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){const c=s.getChannelData(a);let h=0,u=0,l=0;for(let p=0;p<n;p++){const g=Math.random()*2-1;t?(h=.99765*h+g*.099,u=.963*u+g*.2965,l=.57*l+g*1.0526,c[p]=(h+u+l+g*.1848)*.18):c[p]=g}}return s}function lr(e,o,t){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){const c=s.getChannelData(a);for(let h=0;h<n;h++){const u=h/e.sampleRate;c[h]=(Math.random()*2-1)*Math.pow(1-u/o,3)*.5}for(const h of t){const u=Math.floor((h+a*.0031)*e.sampleRate);u<n&&(c[u]+=.6*(1-h/o))}}return s}class Y5{constructor(o){Xt(this,"ctx",null);Xt(this,"master");Xt(this,"dry");Xt(this,"wetIn");Xt(this,"wetOut");Xt(this,"passageSend");Xt(this,"courtSend");Xt(this,"noise");Xt(this,"pink");Xt(this,"cicadas",[]);Xt(this,"pools");Xt(this,"poolGain");Xt(this,"poolPanner");Xt(this,"outside");Xt(this,"nextSong",0);Xt(this,"nextVoice",0);Xt(this,"birds");Xt(this,"whistle");Xt(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=ir(t,3),this.pink=ir(t,6,!0);const n=t.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=t.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(n).connect(s).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=t.createConvolver();a.buffer=lr(t,.75,[.009,.018,.027,.041,.055]);const c=t.createConvolver();c.buffer=lr(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(c).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=t,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,t,n,s=3,a=1.2){const c=this.ctx.createPanner();return c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=s,c.rolloffFactor=a,c.positionX.value=o,c.positionY.value=t,c.positionZ.value=n,c}beds(){const o=this.ctx;{const t=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const s=o.createGain();s.gain.value=.016;const a=o.createOscillator();a.frequency.value=.07;const c=o.createGain();c.gain.value=.009,a.connect(c).connect(s.gain),a.start(),t.connect(n).connect(s).connect(this.outside)}for(const[t,n,s]of[[-214,8.3,.67],[-75,11.8,.84]]){const a=o.createBiquadFilter();a.type="lowpass",a.frequency.value=750,a.Q.value=-3;const c=o.createGain();c.gain.value=.037;const h=o.createOscillator();h.frequency.value=1/n;const u=o.createGain();u.gain.value=.022,h.connect(u).connect(c.gain);const l=o.createGain();l.gain.value=420,h.connect(l).connect(a.frequency),h.start(),this.loop(this.pink,s).connect(a).connect(c).connect(this.panner(t,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const t=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const s=o.createOscillator();s.frequency.value=.6;const a=o.createGain();a.gain.value=300,s.connect(a).connect(n.frequency),s.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),t.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const t=this.ctx,n=[];for(const s of o)n.every(a=>Math.hypot(a.x-s.x,a.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const a=this.loop(this.noise,1),c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=4200+Math.random()*2500,c.Q.value=6;const h=t.createGain();h.gain.value=0;const u=t.createOscillator();u.type="square",u.frequency.value=55+Math.random()*60;const l=t.createGain();l.gain.value=.5,u.connect(l).connect(h.gain),u.start();const p=t.createGain();p.gain.value=0;const g=this.panner(s.x,3.5,s.z,2.5,1.4);a.connect(c).connect(h).connect(p).connect(g),g.connect(this.dry),g.connect(this.wetIn),this.cicadas.push({g:p,p:g,x:s.x,z:s.z})}}add(o){const t=o.filter(n=>n.kind==="cicada");this.birds.push(...t),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(t)}song(o,t){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const a=this.birds.filter(g=>{const f=Math.hypot(o-g.x,t-g.z);return f>5&&f<17}),c=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!c){this.nextSong=1/0;return}const h=this.panner(c.x,4.4,c.z,8,.65);h.connect(this.outside);const u=.91+Math.random()*.18;let l=n.currentTime+.04;const p=(g,f,r,i,d)=>{const w=n.createOscillator();w.setPeriodicWave(this.whistle);const x=g*(.9+Math.random()*.2);w.frequency.setValueAtTime(f*u,l),w.frequency.exponentialRampToValueAtTime(r*u,l+x*.32),w.frequency.exponentialRampToValueAtTime(i*u,l+x*.86),w.frequency.exponentialRampToValueAtTime(i*u*.92,l+x);const v=n.createGain();v.gain.setValueAtTime(0,l);const m=d*(2+Math.random()*.5);v.gain.linearRampToValueAtTime(m,l+.012),v.gain.exponentialRampToValueAtTime(m*.65,l+x*.62),v.gain.linearRampToValueAtTime(0,l+x),w.connect(v).connect(h),w.start(l),w.stop(l+x),l+=x+.008+Math.random()*.014};if(!s)p(.19,1740,2310,2100,.021),p(.1,2040,1790,1590,.016),l+=.08+Math.random()*.12,p(.13,1470,1690,2590,.019),Math.random()<.7&&p(.15,2610,2490,1780,.014);else{p(.095,2980,3550,2460,.012),l+=.1;const g=3+Math.floor(Math.random()*4);for(let f=0;f<g;f++){const r=3420-f*95;p(.062,r,r*1.15,r*.75,.012-f*.001)}}this.nextSong=l+2.2+Math.random()*4.8}step(o,t,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,a=s.currentTime,c=s.createBufferSource();c.buffer=this.noise;const h=s.createBiquadFilter(),u=s.createBiquadFilter(),l=s.createGain(),p=(n?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let g=.06;switch(o){case"glaze":h.type="bandpass",h.frequency.value=3200,h.Q.value=1.5,g=.09;break;case"pebble":h.type="bandpass",h.frequency.value=2200,h.Q.value=.6,g=.12;break;case"rubber":h.type="lowpass",h.frequency.value=320,h.Q.value=.7,g=.08;break;case"deck":h.type="bandpass",h.frequency.value=1500,h.Q.value=1,g=.05;break;default:h.type="bandpass",h.frequency.value=2400,h.Q.value=1.1,g=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(.32*p,a+.004),l.gain.exponentialRampToValueAtTime(.001,a+g),c.playbackRate.value=.94+Math.random()*.12,c.connect(h).connect(u).connect(l),l.connect(this.dry),l.connect(this.wetIn),c.start(a,Math.random()*2,g+.02),o==="pebble")for(let f=1;f<3;f++){const r=s.createBufferSource();r.buffer=this.noise;const i=s.createGain();i.gain.setValueAtTime(0,a+f*.025),i.gain.linearRampToValueAtTime(.12*p,a+f*.025+.003),i.gain.exponentialRampToValueAtTime(.001,a+f*.025+.04),r.connect(h),r.connect(i).connect(this.dry),r.start(a+f*.025,Math.random()*2,.05)}}update(o,t,n,s,a,c){if(!this.ctx)return;const h=this.ctx,u=h.listener,l=h.currentTime;u.positionX&&(u.positionX.setTargetAtTime(o,l,.05),u.positionY.setTargetAtTime(t,l,.05),u.positionZ.setTargetAtTime(n,l,.05),u.forwardX.setTargetAtTime(Math.sin(s),l,.05),u.forwardY.value=0,u.forwardZ.setTargetAtTime(-Math.cos(s),l,.05),u.upX.value=0,u.upY.value=1,u.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,l,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),l,.3),this.cicadas.forEach((f,r)=>{const i=Math.max(0,Math.sin(c*(.09+r*.013)+r*2.1));f.g.gain.setTargetAtTime(.019*i*i*(1-.6*a),l,.5)});let p=1/0,g;for(const f of this.pools){const r=Math.hypot(o-f.x,n-f.z);r<p&&(p=r,g=f)}g&&(this.poolPanner.positionX.value=g.x,this.poolPanner.positionZ.value=g.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-p/14),l,.4),this.outside.gain.setTargetAtTime(1-a*.59,l,.32),this.enabled&&l>=this.nextSong&&this.song(o,n)}}const ri=Q0([-100.46,74.56],[45.08,-26.42]),Ss=(e,o)=>et(ri,e,o),gh=(e,o)=>x0(ri,e,o),X5={x0:-125,x1:-46,z0:38,z1:154};function fn(e,o,t,n,s,a,c){const[h,u]=Ss(n,s);return{id:e,label:o,photo:"IMG_"+t,x:h,z:u,yaw:a,pitch:c,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const ii=[fn("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),fn("E2A","Eva · pool gate",2504,.045,0,239.6,-12),fn("E2B","Eva · bench",2727,38.4,0,235,-20),fn("E2C","Teodoro · inland",2493,0,40,329.6,-15),fn("E2D","Eva · paving",2732,18.8,0,218,-45),fn("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[G1,hr]=pr.find(e=>e.id==="jorge").points,Z5=Q0([G1[0],G1[1]],[hr[0]-G1[0],hr[1]-G1[1]]),o1=(e,o)=>et(Z5,e,o),K5={x0:-140,x1:-15,z0:100,z1:198};function dn(e,o,t,n,s,a,c,h){const[u,l]=o1(n,s);return{id:e,label:o,photo:"IMG_"+t,x:u,z:l,yaw:a,pitch:c,fov:62,note:h}}const li=[dn("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),dn("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),dn("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),dn("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),dn("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),dn("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],J5=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),Q5=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],th={x0:-130,x1:49,z0:90,z1:245},hi=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...Q5,...J5],aa=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-33.5,z:17,yaw:328,pitch:-6,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.4,z:98.5,yaw:318,pitch:-10,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:it(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function eh(e){if(!e)return null;const o=e.toUpperCase();return o==="X3"?aa[0]:aa.find(t=>t.id===o)??null}function Hn(e,o,t,n,s,a,c=a+.3){const h=Q0(o,[n[0]-o[0],n[1]-o[1]]);return{a:e,b:t,frame:h,strip:a,mouth:c,length:x0(h,...n)[0],cross:x0(h,...s)[0]}}const fi=[Hn("elena",Ss(-24.5,0),"eva",Ss(-13,0),Ss(-16.9,0),.5),Hn("elena",Ss(56,0),"eva",Ss(47,0),Ss(51.4,0),.36),Hn("eva",Ss(0,76),"jorge",o1(93.415,-2),[-60.1,142.8],.34),Hn("jorge",o1(39,0),"coast",o1(39,6),o1(39,2.4),4),Hn("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],fr=.7,oh=.4;function sh(e,o,t){return fi.some(n=>{if(e!==n.a&&e!==n.b)return!1;const[s,a]=x0(n.frame,o,t);return Math.abs(a)>n.strip?!1:e===n.a?s>=0&&s<=n.cross+fr:s>=n.cross-fr&&s<=n.length})}function nh(e,o,t){for(const n of fi){if(e!==n.a&&e!==n.b)continue;const[s,a]=x0(n.frame,o,t);if(s<0||s>n.length||Math.abs(a)>n.mouth)continue;const c=e===n.a?1:-1;if((s-n.cross)*c<oh)continue;const h=Math.max(-n.strip+.05,Math.min(n.strip-.05,a));return{to:c>0?n.b:n.a,spot:et(n.frame,s,h),back:et(n.frame,n.cross-c*.8,h)}}return null}const[R1,W1]=bi.points,L1=Q0([(R1[0]+W1[0])/2,(R1[1]+W1[1])/2],[W1[1]-R1[1],R1[0]-W1[0]]);function ah(e,o,t,n){if(e!=="coast")return null;const[s,a]=x0(L1,o,t),c=Math.sin(n)*L1.ax-Math.cos(n)*L1.az;return Math.abs(s)>.75||Math.abs(a)>.6||c*-Math.sign(s)<.6?null:et(L1,-Math.sign(s)*1.1,0)}const fe=e=>document.getElementById(e);function $n(e,o){fe("loader-bar").style.width=Math.round(e*100)+"%",fe("loader-text").textContent=o}function sc(e){const o=fe("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",fe("loader").hidden=!0}const ch=()=>new Promise(e=>requestAnimationFrame(()=>e()));function rh(e,o){if(vo(ao[1],e,o)||vo(ao[2],e,o))return"Calle Elena · covered walkway";if(vo(ao[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>O0.x0&&e<O0.x1&&o>O0.z0&&o<O0.z1)return"North pool";if(e>2&&o>68)return"Picasso beach lane · provisional";if(Fe(e,o,An)||Fe(e,o,In))return"Main car park · provisional";if(e>-92&&uc(e,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(e>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let t="",n=9;for(const s of _o){const a=Ws(s,e,o).d;a<n&&(n=a,t=s.name)}return t}const Lo={elena:{views:[...pc,...aa],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:ii,bounds:X5,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:li,bounds:K5,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:hi,bounds:th,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function ih(){var s0;yi(),Ji();const e=L2(),o=(s0=e.cam)==null?void 0:s0.toUpperCase();let t=["eva","jorge","coast"].find(X=>Lo[X].views.some(xt=>xt.id===o))??"elena";const n=()=>Lo[t].views[0];i3();{const X=new URLSearchParams(location.search);X.get("el")&&(yn.el=Number(X.get("el"))),X.get("az")&&(yn.az=Number(X.get("az")))}jn&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const s=fe("view"),a=new Oc(e.time?{time:e.time}:{});e.quality?a.value.quality=e.quality:jn&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=Oc.defaultQuality(!0)),(e.cam||!e.hud)&&(a.value.flashlight=!1);let c;try{c=new al(s,()=>a.value)}catch(X){sc("WebGL 2 is required. "+X.message);return}if(!c.caps.webgl2||!c.caps.halfFloat){sc("This browser lacks WebGL 2 with half-float render targets.");return}c.debug=e.debug;const h=c.renderer,u=new cc,l=new $i(62,16/9,.05,400);u.add(l),$n(.05,"Lighting the sky");const p=new dl(h);u.add(p.dome);const g=new Oi(16777215,1);g.castShadow=!0,u.add(g,g.target),c.sun=g;const f=new Yi(16773596,0,22,.42,.55,1.6);f.position.set(.12,-.18,0),f.target.position.set(0,-.3,-4),l.add(f,f.target);let r=n().shafts??1,i=!1;c.viewEV=n().ev??0;let d=Wc(a.value.time);const w=()=>Lo[t].bounds??(i?i2:void 0),x=()=>{l3(g,d.dir,Ts[a.value.quality].shadowSize,w()),h.shadowMap.needsUpdate=!0},v=()=>{d=Wc(a.value.time),g.color.copy(d.colour),g.intensity=F0.uSunIntensity.value,c.sunColor.copy(d.colour).multiplyScalar(F0.uSunIntensity.value/7),c.shaftGain=(a.value.time==="golden"?3.45:1)*r,c.flare=a.value.time==="midday"?.5:1,x(),p.refreshEnvironment(u);const X=Math.max(.1,Math.sin(d.sun.elevation*Math.PI/180)),xt=F0.uSunIntensity.value*Math.pow(X,.6)*.42*(1+.9*F0.uSkyWarm.value);F0.uGroundBounce.value.setRGB(d.colour.r*.4*xt,d.colour.g*.26*xt,d.colour.b*.17*xt)},m=Ts[a.value.quality];c.setQuality(m);const y=()=>Math.min(window.devicePixelRatio||1,2),k=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],M=()=>{const[X,xt]=k();c.fit(X,xt,e.w?1:y()),l.aspect=X/xt,l.fov=X<xt?78:62,l.updateProjectionMatrix()};M(),v(),$n(.15,"Building "+Lo[t].name),await ch();const b={elena:async()=>{var Ot;const X=h3().catch(Yt=>(console.warn("Miguel banana unavailable",Yt),null)),xt=await U5(u,(Yt,v0)=>$n(.15+.7*Yt,v0),Ts[a.value.quality]),Tt=await X;return Tt&&((Ot=xt.group.getObjectByName("W1"))==null||Ot.add(Tt)),xt},eva:async()=>(await ga(async()=>{const{buildEva:X}=await import("./index-_TYL_cLe.js");return{buildEva:X}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]),import.meta.url)).buildEva(u),jorge:async()=>(await ga(async()=>{const{buildJorge:X}=await import("./index-DRshiFSP.js");return{buildJorge:X}},__vite__mapDeps([15,1,2,4,5,8,9,6,7,10,11,12,13,14]),import.meta.url)).buildJorge(u),coast:async()=>(await ga(async()=>{const{buildCoast:X}=await import("./index-FPPK_rXq.js");return{buildCoast:X}},__vite__mapDeps([16,1,2,8,4,5,9,17,7,10,18,6,11,12,13,14]),import.meta.url)).buildCoast(u)},S={},E=async X=>{const xt=S[X];if(xt)return xt;const Tt=await b[X](),Ot=Tt.walkable;return Tt.walkable=(Yt,v0)=>Ot(Yt,v0)||sh(X,Yt,v0),S[X]=Tt};let q=await E(t);c.setAirBoxes(q.airs),h.shadowMap.needsUpdate=!0;const C=new O5({walkable:(X,xt)=>q.walkable(X,xt),groundY:(X,xt)=>q.groundY(X,xt)});function T(X=!1){var Tt;const xt=t==="elena"&&(i?C.x>-103||C.z<-15:C.x>-95||C.z<-25);xt!==i&&(i=xt,x()),(Tt=q.sections)!=null&&Tt.update(C.x,C.z,X)&&(h.shadowMap.needsUpdate=!0)}const A=new Y5(q.emitters);A.setEnabled(a.value.sound);let I=Lo[t].bounds?Lo[t].views.find(X=>X.id===o):W2(e.cam)??eh(e.cam)??null;const G=(X,xt=!0)=>{C.teleport(X.x,X.z,X.yaw,X.pitch,X.y),T(!0);const Tt=X.time??"golden";xt&&(c.viewEV=X.ev??0);const Ot=X.sunEl??NaN,Yt=X.sunAz??NaN,v0=xt?X.warm??0:F0.uSkyWarm.value,k0=!(Object.is(qs.el,Ot)&&Object.is(qs.az,Yt))||v0!==F0.uSkyWarm.value;if(F0.uSkyWarm.value=v0,xt&&(r=X.shafts??1,c.shaftGain=(a.value.time==="golden"?3.45:1)*r,qs.el=Ot,qs.az=Yt),xt&&(!e.time&&a.value.time!==Tt||k0)){e.time||(a.value.time=Tt),v();const Te=document.getElementById("s-time");Te&&(Te.value=Tt)}if(c.glareWorld=null,c.glareAmt=0,xt&&X.glare){C.apply(l,0,0),l.updateMatrixWorld();const ke=new Q(X.glare[0]*2-1,X.glare[1]*2-1,.5).unproject(l).sub(l.position).normalize();c.glareWorld=l.position.clone().addScaledVector(ke,11),c.glareAmt=X.glare[2]}const Z0=fe("compare");Z0.src="photos-ref/"+X.photo+".jpg"};G(I??n(),!!I);const L=Qi(location.search),D=!!L&&q.walkable(L[0],L[1]);D&&(C.teleport(...L),c.glareWorld=null,c.glareAmt=0,T(!0));for(const X of document.querySelectorAll(".to-base")){const xt=()=>{X.href=kc(C,(I==null?void 0:I.id)??null)};for(const Tt of["pointerdown","contextmenu","focus","click"])X.addEventListener(Tt,xt)}C.apply(l,0,0),$n(.92,"Compiling shaders"),await h.compileAsync(u,l),$n(1,"Ready"),fe("loader").hidden=!0;let _=e.autostart||!e.hud?"play":"title",j=!!I&&(!e.hud||e.autostart)&&!e.hud;const B=new Set,U={move:new De,run:!1,crouch:!1,lookDX:0,lookDY:0};let ot=!1,$=!1;const K={id:-1,x:0,y:0,cx:0,cy:0},rt={id:-1,x:0,y:0};let yt=!1,vt=0,t0=0;const Jt=.0022,b0=fe("hud"),A0=fe("panel"),Rt=fe("title"),ft=X=>{const xt=fe("toast");xt.textContent=X,xt.classList.add("show"),clearTimeout(ft.h),ft.h=window.setTimeout(()=>xt.classList.remove("show"),1800)};let jt;const Zt=X=>{_=X,jt==null||jt.setEnabled(X==="play"&&e.hud),Rt.hidden=X!=="title",b0.hidden=X==="title"||!e.hud,A0.hidden=X!=="pause",X!=="play"&&document.pointerLockElement&&document.exitPointerLock()};Zt(_),L&&!D&&ft("You can't stand at that spot in Afterlight yet");const g0=()=>{_==="play"&&a.value.sound&&A.start()};window.addEventListener("click",g0),window.addEventListener("pointerdown",g0),window.addEventListener("touchend",g0,{passive:!0});const p0=()=>{if(!(jn||!e.hud))try{const X=s.requestPointerLock();X&&typeof X.catch=="function"&&X.catch(()=>{})}catch{}};fe("explore").addEventListener("click",()=>{j=!1,Zt("play"),p0()});const G0=()=>Zt("pause");fe("title-gear").addEventListener("click",G0),fe("btn-pause").addEventListener("click",G0),fe("panel-close").addEventListener("click",()=>Zt(Rt.hidden||_!=="title"?"play":"title")),fe("btn-resume").addEventListener("click",()=>{Zt("play"),p0()}),fe("btn-restart").addEventListener("click",()=>{G(n()),Zt("play"),p0(),ft(Lo[t].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&_==="play"&&!jn&&!(jt!=null&&jt.isBusy())&&Zt("pause")}),s.addEventListener("click",()=>{_==="play"&&!document.pointerLockElement&&p0()}),window.addEventListener("keydown",X=>{var xt,Tt;jt!=null&&jt.isBusy()||(X.repeat||g0(),B.add(X.code),X.code==="Escape"&&(_==="pause"?(Zt("play"),p0()):_==="play"&&Zt("pause")),_==="play"&&(X.code==="KeyF"&&!X.shiftKey&&(a.set("flashlight",!a.value.flashlight),ft(a.value.flashlight?"Torch on":"Torch off")),X.code==="KeyF"&&X.shiftKey&&((Tt=(xt=document.documentElement).requestFullscreen)==null||Tt.call(xt)),X.code==="KeyG"&&(a.set("bounce",!a.value.bounce),ft(a.value.bounce?"Bounced light on":"Bounced light off")),X.code==="KeyC"&&(ot=!ot),X.code==="KeyP"&&Wt()))}),window.addEventListener("keyup",X=>B.delete(X.code)),window.addEventListener("blur",()=>B.clear()),document.addEventListener("mousemove",X=>{_==="play"&&(document.pointerLockElement===s?(U.lookDX+=X.movementX*Jt,U.lookDY+=X.movementY*Jt):yt&&(U.lookDX+=(X.clientX-vt)*Jt*1.4,U.lookDY+=(X.clientY-t0)*Jt*1.4,vt=X.clientX,t0=X.clientY))}),s.addEventListener("mousedown",X=>{yt=!0,vt=X.clientX,t0=X.clientY}),window.addEventListener("mouseup",()=>yt=!1);const R0=fe("stick"),r0=R0.querySelector("i");R0.addEventListener("touchstart",X=>{const xt=X.changedTouches[0],Tt=R0.getBoundingClientRect();K.id=xt.identifier,K.cx=Tt.left+Tt.width/2,K.cy=Tt.top+Tt.height/2,K.x=(xt.clientX-K.cx)/(Tt.width/2),K.y=(xt.clientY-K.cy)/(Tt.height/2),X.preventDefault()},{passive:!1});const Nt=X=>{for(const xt of Array.from(X.changedTouches))if(xt.identifier===K.id){const Tt=R0.getBoundingClientRect();let Ot=(xt.clientX-K.cx)/(Tt.width/2),Yt=(xt.clientY-K.cy)/(Tt.height/2);const v0=Math.hypot(Ot,Yt);v0>1&&(Ot/=v0,Yt/=v0),K.x=Ot,K.y=Yt,r0.style.transform="translate("+Ot*34+"px,"+Yt*34+"px)"}else xt.identifier===rt.id&&(U.lookDX+=(xt.clientX-rt.x)*.0048,U.lookDY+=(xt.clientY-rt.y)*.0048,rt.x=xt.clientX,rt.y=xt.clientY);X.preventDefault()},lt=X=>{for(const xt of Array.from(X.changedTouches))xt.identifier===K.id&&(K.id=-1,K.x=K.y=0,r0.style.transform=""),xt.identifier===rt.id&&(rt.id=-1)};s.addEventListener("touchstart",X=>{if(_!=="play")return;const xt=X.changedTouches[0];rt.id<0&&(rt.id=xt.identifier,rt.x=xt.clientX,rt.y=xt.clientY),X.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Nt,{passive:!1}),window.addEventListener("touchend",lt),window.addEventListener("touchcancel",lt),fe("btn-crouch").addEventListener("click",()=>ot=!ot),fe("btn-run").addEventListener("click",()=>{$=!$,fe("btn-run").classList.toggle("on",$)}),fe("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const N=[["exposure",X=>(X>=0?"+":"")+X.toFixed(1)+" EV"],["bodycam",X=>Math.round(X*100)+"%"],["motion",X=>Math.round(X*100)+"%"],["sharpness",X=>Math.round(X*100)+"%"]];for(const[X,xt]of N){const Tt=fe("s-"+X),Ot=fe("o-"+X);Tt.value=String(a.value[X]),Ot.textContent=xt(Number(Tt.value)),Tt.addEventListener("input",()=>{a.set(X,Number(Tt.value)),Ot.textContent=xt(Number(Tt.value))})}const Y=fe("s-quality"),at=()=>Y.querySelectorAll("button").forEach(X=>X.classList.toggle("on",X.dataset.q===a.value.quality));at(),Y.querySelectorAll("button").forEach(X=>X.addEventListener("click",()=>{const xt=X.dataset.q;a.set("quality",xt),c.setQuality(Ts[xt]),M(),v(),at(),ft(Ts[xt].label)}));const dt=fe("s-time");dt.value=a.value.time,dt.addEventListener("change",()=>{a.set("time",dt.value),v()});const St=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[X,xt]of St){const Tt=fe(X);Tt.checked=!!a.value[xt],Tt.addEventListener("change",()=>a.set(xt,Tt.checked))}a.on((X,xt)=>{for(const[Tt,Ot]of St)Ot===xt&&(fe(Tt).checked=!!X[Ot]);xt==="sound"&&(A.setEnabled(X.sound),X.sound&&A.start())});const bt=fe("photo-views");for(const X of[...pc,...aa,...hi,...li,...ii]){const xt=document.createElement("button");xt.innerHTML="<b>"+X.id+"</b>"+X.label,xt.title=X.note+" ("+X.photo+")",xt.addEventListener("click",()=>{Zt("play"),p0();const Tt=Object.keys(Lo).find(Ot=>Lo[Ot].views.includes(X));Tt===t?G(X):m0(Tt,()=>G(X))}),bt.appendChild(xt)}const At=fe("t-compare");At.addEventListener("change",()=>fe("compare").hidden=!At.checked);const Wt=()=>{c.render(u,l,{time:performance.now()/1e3,dt:1/60});const X=s.toDataURL("image/jpeg",.92),xt=document.createElement("a"),Tt=new Date,Ot=Yt=>String(Yt).padStart(2,"0");xt.download="villacana-"+Tt.getFullYear()+"-"+Ot(Tt.getMonth()+1)+"-"+Ot(Tt.getDate())+"T"+Ot(Tt.getHours())+"-"+Ot(Tt.getMinutes())+"-"+Ot(Tt.getSeconds())+".jpg",xt.href=X,xt.click(),ft("Still saved")};fe("btn-save").addEventListener("click",Wt),e.hud&&(jt=Zi({source:"afterlight",scene:u,camera:l,canvas:s,ignoreObject:p.dome,standing:()=>({position:[C.x,C.y,C.z],view:"first"}),links:()=>({openUrl:new URL(t2(C,(I==null?void 0:I.id)??null),location.href).href,inspectUrl:new URL(kc(C,(I==null?void 0:I.id)??null),location.href).href}),resetInput:()=>{B.clear(),yt=!1,K.id=rt.id=-1,K.x=K.y=0},draw:()=>c.render(u,l,{time:performance.now()/1e3,dt:1/60}),onBusyChange:X=>{X&&document.pointerLockElement&&document.exitPointerLock()}}),jt.setEnabled(_==="play")),window.addEventListener("resize",M);const Gt=fe("veil");let It=!1,Ht=0;const d0=X=>new Promise(xt=>setTimeout(xt,X)),Ut=async(X,xt)=>{if(!It){It=!0,Ht=performance.now(),Gt.textContent=X,Gt.classList.add("on");try{await d0(200),await xt()}finally{It=!1,Gt.classList.remove("on")}}},m0=(X,xt,Tt)=>Ut(S[X]?"":"Opening "+Lo[X].name,async()=>{let Ot;try{const Yt=!S[X];Ot=await E(X),Yt&&A.add(Ot.emitters)}catch(Yt){console.warn("Could not open "+X,Yt),Tt==null||Tt(),ft("Could not open "+Lo[X].name+". Check your connection");return}u.remove(q.group),u.add(Ot.group),q=Ot,t=X,I=n(),i=!1,c.glareWorld=null,c.glareAmt=0,c.setAirBoxes(q.airs),x(),xt(),T(!0),C.apply(l,0,0),await h.compileAsync(u,l),h.shadowMap.needsUpdate=!0}),i0=(X,xt)=>C.teleport(X,xt,C.yaw*180/Math.PI,C.pitch*180/Math.PI),Vt=()=>{if(It)return;const X=nh(t,C.x,C.z);if(X){m0(X.to,()=>i0(...X.spot),()=>i0(...X.back));return}const xt=ah(t,C.x,C.z,C.yaw);xt&&Ut("",()=>i0(...xt))};let c0=performance.now(),S0=0,_0=0,$0=0,P0=0,Ft="",Kt=0;const l0={camera:l,pipeline:c,scene:u,store:a,player:C,frames:0,fps:0,openPanel:G0,goHero:G,get world(){return q},get region(){return t},get moving(){return It},builds:()=>S};window.__pilot=l0;const n0=X=>{const xt=Math.min(.1,(X-c0)/1e3);if(c0=X,It&&Gt.classList.contains("on")&&X-Ht>200){requestAnimationFrame(n0);return}const Tt=X/1e3;F0.uTime.value=Tt;const Ot=a.value;if(F0.uBounce.value+=((Ot.bounce?1:0)-F0.uBounce.value)*Math.min(1,xt*6),f.intensity=Ot.flashlight?14:0,It)C.speed=0;else if(_==="play"&&!j){const Yt=v0=>B.has(v0)?1:0;U.move.set(Yt("KeyD")-Yt("KeyA")+K.x,Yt("KeyW")+Yt("ArrowUp")-Yt("KeyS")-Yt("ArrowDown")-K.y),U.lookDX+=(Yt("ArrowRight")-Yt("ArrowLeft"))*xt*1.8,U.run=B.has("ShiftLeft")||B.has("ShiftRight")||$||Math.hypot(K.x,K.y)>.95,U.crouch=ot,C.update(xt,U,Ot.motion),Vt()}else _==="title"&&(U.lookDX=Math.sin(Tt*.15)*6e-4,U.lookDY=0,U.move.set(0,0),C.update(xt,U,Ot.motion));if(U.lookDX=0,U.lookDY=0,C.apply(l,j?0:Ot.motion,Tt),T(),p.follow(l),A.update(l.position.x,l.position.y,l.position.z,C.yaw,q.coverAt(C.x,C.z),Tt),_==="play"&&e.hud){const Yt=Lo[t].place??rh(C.x,C.z);Yt!==Ft&&(Ft=Yt,Kt=Tt,fe("place").textContent=Yt),fe("place").style.opacity=Tt-Kt<3.5?"1":"0"}q.motes.group.visible=Ot.shafts,q.motes.bind(g,c.height/(2*Math.tan(l.fov*Math.PI/360))),c.render(u,l,{time:Tt,dt:xt}),S0++,P0++,$0+=xt,$0>1&&(_0=P0/$0,P0=0,$0=0),l0.frames=S0,l0.fps=Math.round(_0),requestAnimationFrame(n0)};C.onStep=X=>A.step(q.surfaceAt(C.x,C.z),X,U.crouch),requestAnimationFrame(n0)}ih().catch(e=>sc(String(e&&e.message?e.message:e)));export{L0 as M,ri as a,V5 as b,Z5 as c,o1 as d,Dr as e,R5 as f,_5 as g,Fe as h,Go as i,gh as l,a0 as m,da as p,zt as r,x0 as t,ge as x};
