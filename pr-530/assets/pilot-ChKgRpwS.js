const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-Lw0JIygo.js","./materials-NfnKT7jL.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-BhcEukyK.js","./play-notes-store-B_MBZSmk.js","./geom-nXPzhRTs.js","./materials-CI6PgTQD.js","./slice-buildings-eAwQ2Lq8.js","./main-pool-lawn-DYHapAow.js","./silvia-paving-CVYpQ9lq.js","./catalog-DVmFNFzY.js","./notes-tool-CjxfG_yw.js","./notes-tool-9mmj261b.css","./modulepreload-polyfill-B5Qt9EMX.js","./site-links-BFOZq_-j.js","./index-Bx6WRXzS.js","./index-CCbhG8pg.js","./ground_plan_main_pool-DOAU3zZ6.js","./dali_car_park_details-Ds4XY8ME.js"])))=>i.map(i=>d[i]);
var W2=Object.defineProperty;var R2=(t,o,e)=>o in t?W2(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var mt=(t,o,e)=>R2(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{M as rr,N as he,O as ko,P as W1,Q as zi,s as j2,R as jn,I as s1,S as C2,T as Ts,U as io,V as K1,m as Zs,W as bn,X as Rc,n as ro,Y as Pi,Z as co,$ as k1,a0 as L2,a1 as Co,a2 as Oe,a3 as ir,a4 as cc,a5 as R1,a6 as jc,a7 as qn,a8 as Ai,a9 as Ii,aa as F2,ab as Ti,ac as Cc,ad as N2,ae as V2,af as ka,ag as Lc,ah as Ce,ai as za,aj as zn,q as U2,L as B2,_ as rc}from"./play-notes-store-B_MBZSmk.js";import{C as Gt,V as Go,a as e0,D as $2,R as lr,H as Ha,B as _o,F as Se,O as H2,S as hr,M as Kt,b as fr,W as qi,L as $1,c as qe,d as to,U as Fc,e as O2,f as Y2,N as X2,g as Z2,P as K2,h as J2,i as Q2,j as te,I as en,k as tl,l as el,m as ol,n as nl,o as Ws,p as Ei,q as Di,r as sl,s as al,t as go,G as lo,u as J1,v as Tr,w as dr,x as qs,Q as os,y as Yn,z as cl,A as rl,E as ur,J as ao,K as ps,T as pr,X as il,Y as j1,Z as Oo,_ as vn,$ as ll,a0 as hl,a1 as Es,a2 as Zn,a3 as mr,a4 as Gi,a5 as qr,a6 as fl,a7 as dl,a8 as ul,a9 as pl,aa as ml,ab as vl}from"./materials-NfnKT7jL.js";import{c as mo,d as En,a as Po,b as Oa,e as ks,p as gl,f as ic,g as Kn,l as Er,h as wl,i as ya,m as xl}from"./notes-tool-CjxfG_yw.js";import{a as bl}from"./asset-DmZE65Zp.js";import{m as yl,r as Ml,b as Dr,a as Sl}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";function Mo(t){let o=0;for(let e=0;e<t.length;e++){const n=t[e],s=t[(e+1)%t.length];o+=n[0]*s[1]-s[0]*n[1]}return o/2}function We(t,o,e){let n=!1;for(let s=0,c=e.length-1;s<e.length;c=s++){const a=e[s][0],f=e[s][1],d=e[c][0],u=e[c][1];f>o!=u>o&&t<(d-a)*(o-f)/(u-f)+a&&(n=!n)}return n}function vr(t,o,e,n,s,c){const a=s-e,f=c-n,d=a*a+f*f;let u=d>0?((t-e)*a+(o-n)*f)/d:0;return u=Math.max(0,Math.min(1,u)),Math.hypot(t-(e+u*a),o-(n+u*f))}function Vo(t,o,e){let n=1/0;for(let s=0;s+1<e.length;s++)n=Math.min(n,vr(t,o,e[s][0],e[s][1],e[s+1][0],e[s+1][1]));return n}function gr(t){let o=1/0,e=1/0,n=-1/0,s=-1/0;for(const c of t)o=Math.min(o,c[0]),e=Math.min(e,c[1]),n=Math.max(n,c[0]),s=Math.max(s,c[1]);return[o,e,n,s]}function Ds(t){let o=0,e=0;for(const n of t)o+=n[0],e+=n[1];return[o/t.length,e/t.length]}function ne(t,o){const e=Math.hypot(o[0],o[1]),n=o[0]/e,s=o[1]/e;return{ox:t[0],oz:t[1],ax:n,az:s,cx:-s,cz:n}}function _t(t,o,e){const n=o-t.ox,s=e-t.oz;return[n*t.ax+s*t.az,n*t.cx+s*t.cz]}function h0(t,o,e){return[t.ox+t.ax*o+t.cx*e,t.oz+t.az*o+t.cz*e]}const Ue=(t,o,e)=>Math.max(o,Math.min(e,t)),c0=(t,o,e)=>t+(o-t)*e,Pn=(t,o,e)=>{const n=Ue((e-t)/(o-t),0,1);return n*n*(3-2*n)},To={axis:rr.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},pe={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:he.end,stoneFrom:he.across[0]}},Gr={along:8*pe.ramp.pitch-pe.gate,across:2*pe.ramp.pitch-(pe.ramp.crossPhase+1.5*pe.ramp.pitch)},lt=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:_r,apron:lc,lane:hc}=To,_i=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${_r.along.map(lt)}));
  vec2 d = p - vec2(${_r.origin.map(lt)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${lt(To.crossing)};
  pitch = apron ? ${lt(lc.pitch)} : ${lt(hc.pitch)};
  edge = (apron ? ${lt(lc.edge)} : ${lt(hc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${lt(To.slot)} : ${lt(To.crossing)}),
              w.y + (apron ? ${lt(lc.crossPhase)} : ${lt(hc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${lt(To.slot)}) < ${lt(To.slotHalfBand)}
      || abs(w.x-${lt(To.crossing)}) < ${lt(To.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Wr,ramp:kl,porch:Rr}=pe,zl=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${lt(Wr.phase)},0.);
  vec2 landing = (p + vec2(${lt(Gr.along)},${lt(Gr.across)}))
                  * (${lt(Wr.pitch)}/${lt(kl.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${lt(Rr.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${lt(Rr.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,wr=`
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
`,xs=ne(To.axis.origin,To.axis.along),Bo=(t,o)=>_t(xs,t,o),ie=(t,o)=>h0(xs,t,o),Wi=30,Pl=ne(mo.foot,[mo.toward[0]-mo.foot[0],mo.toward[1]-mo.foot[1]]),xr=t=>h0(Pl,Wi,-t),Ya=Bo(...xr(0))[0],a1=[[2,.85],[6.4,.95],[To.slot,.57],[To.crossing,.57],[Ya,.6]];function Ks(t){for(let o=1;o<a1.length;o++){const[e,n]=a1[o-1],[s,c]=a1[o];if(t<=s)return n+(c-n)*Math.max(0,(t-e)/(s-e))}return .6}function Al(t,o){const[e,n]=Bo(t,o);return e>=2&&e<Ya&&Math.abs(n)<1.15?Ks(e):void 0}function Il(t,o){const[e,n]=Bo(t,o);return e>=2.2&&e<Ya+.35&&Math.abs(n)<(e<=11.45?.78:.69)}function Nc(t,o){const[e,n]=Bo(t,o);return e<25.6&&Math.abs(n)<2.3}function Tl(t,o){const[e,n]=Bo(t,o);return e>14&&e<25.7&&n>0&&n<2.25}function ql(t,o){const[e,n]=Bo(t,o);return n>0&&n<1.25&&(Math.abs(e-17.48)<.93&&n>.67||Math.abs(e-22.83)<.86&&n>.54)}function Lo(t){const o=t.map(e=>e.length);return()=>t.forEach((e,n)=>{e.length=o[n]})}const Jn={x:-170.47,z:63.99,turn:-45,soil:.6},Ri=-.54,No=t=>t+Ri,fo={x0:-125,x1:36,z0:-86,z1:103},El={x0:-124,x1:-14,z0:-84,z1:52},Dl={x0:-56,x1:36,z0:4,z1:104},[Pa,C1]=ko.wall.points,z1=Math.hypot(C1[0]-Pa[0],C1[1]-Pa[1]),Do=ne(C1,[C1[0]-Pa[0],C1[1]-Pa[1]]);function _e(t,o){return h0(Do,t,-o)}function H1(t,o){const[e,n]=_t(Do,t,o);return[e,-n]}const fc=W1.frame.origin,jr=W1.frame.toward,rs=ne(fc,[jr[0]-fc[0],jr[1]-fc[1]]);function _n(t,o){return h0(rs,t,o)}function Gl(t,o){return _t(rs,t,o)}const Xa=t=>{const o=zi.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},c1=zi.mainParkingRing,Aa=Xa("picasso"),O1=Xa("picasso-beach-lane"),ns=Xa("picasso-access"),Ia=Xa("bolivia"),L1=O1[0],Ta=O1[O1.length-1],Js=Math.hypot(Ta[0]-L1[0],Ta[1]-L1[1]),Qs=ne(L1,[Ta[0]-L1[0],Ta[1]-L1[1]]);function fn(t,o){return h0(Qs,t,-o)}function ji(t,o){const[e,n]=_t(Qs,t,o);return[e,-n]}const r1=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],gn=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],qa=ko.island.centre,Ci=ko.island.radius,Cr=Math.atan2(-rs.cz,-rs.cx),Lr=Math.atan2(-Do.az,-Do.ax),[dc,Fr]=ko.centreRow.points,Vc=ne(dc,[Fr[0]-dc[0],Fr[1]-dc[1]]),_l=Math.atan2(Vc.az,Vc.ax),[uc,Nr]=ko.southRow.points,Wl=ne(uc,[Nr[0]-uc[0],Nr[1]-uc[1]]),Li=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,n]=_n(t,.35);return{id:`west-n-${o}`,x:e,z:n,angle:Cr,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,n]=_n(t,.35);return{id:`west-s-${o}`,x:e,z:n,angle:Cr,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((t,o)=>{const e=o%2===0,[n,s]=h0(Vc,t,e?-2.4:2.4);return{id:`centre-${o}`,x:n,z:s,angle:_l+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Lr,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Lr,length:3.9,width:1.72,height:1.46,seed:.78}],Y1=En.centreRowPalms.items.map(t=>t.at),Rl=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],jl=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],Cl=Po.parterre.corners,Uc=jn.mouth.bollard;function d0(t,o){let e=j2(t,o)+Ri;const[n,s]=Bo(t,o);if(n>=122&&n<=130&&Math.abs(s)<=4){const c=Ue((128-n)/5,0,1);e=e+(-.27-e)*c*Ue((4-Math.abs(s))/1.5,0,1)}return e}function Ll(t,o){const[e,n]=Bo(t,o);return!!(e>=123&&e<=143&&Math.abs(n)<=5.5||t>=fo.x0&&t<=fo.x1&&o>=fo.z0&&o<=fo.z1&&(We(t,o,c1)||We(t,o,r1)||We(t,o,gn)||Vo(t,o,ns)<=5.5||Vo(t,o,Aa)<=7.5||Vo(t,o,O1)<=6.5||Vo(t,o,Ia)<=6))}function Fl(t,o){if(!Ll(t,o))return;let e=d0(t,o);const[n,s]=H1(t,o);if(n>=-.8&&n<=27){const f=n>=2&&n<=10.2?-2.4:0,d=n>=14?2.6:1.65;s>=f&&s<=d&&(e+=.12*Ue((27-n)/2.2,0,1))}const[c,a]=ji(t,o);if(c>=0&&c<=Js&&a>=-2.95&&a<=-1.65&&(e+=.12),We(t,o,gn)){const[,f]=_t(Wl,t,o);if(f>=1.95&&f<=3.25)e+=.28*Ue((f-1.95)/1.3,0,1);else if(f>3.25){const d=Ue((f-3.25)/2.4,0,1);e+=.28*(1-d)+.02*d}}return e}function Nl(t,o,e=.28){for(const n of Li){const s=t-n.x,c=o-n.z,a=Math.cos(n.angle),f=Math.sin(n.angle),d=s*a+c*f,u=-s*f+c*a;if(Math.abs(d)<n.length*.5+e&&Math.abs(u)<n.width*.5+e)return!0}return!1}function Vl(t,o){if(t<fo.x0||t>fo.x1||o<fo.z0||o>fo.z1)return!1;let e=!1;const[n,s]=Bo(t,o);n>=122.3&&n<=141.5&&Math.abs(s)<(n<134?.68:1.55)&&(e=!0),!e&&Vo(t,o,ns)<=.85&&(e=!0),!e&&(We(t,o,c1)||We(t,o,r1))&&(e=!0),!e&&We(t,o,gn)&&(e=!0),!e&&(Vo(t,o,Ia)<=2.3||Vo(t,o,Aa)<=2.75)&&(e=!0);const[c,a]=ji(t,o);if(!e&&c>=-1.5&&c<=Js+2.5&&a>=-2.7&&a<=1.65&&(e=!0),!e)return!1;const[f,d]=H1(t,o);if(f>=-z1-.25&&f<=.35&&Math.abs(d)<.45)return!1;const[u,p]=Gl(t,o);if(!(u>=74.7&&u<=78.3)&&u>=.5&&u<=105.5&&Math.abs(p-3.2)<.42||Math.hypot(t-qa[0],o-qa[1])<Ci+.35)return!1;for(const[h,r]of Y1)if(Math.hypot(t-h,o-r)<.85)return!1;if(We(t,o,Rl)||We(t,o,jl)||We(t,o,Cl)||Nl(t,o))return!1;for(const[h,r]of[[-10.1,49.2],[-9.1,50.6]]){const l=t-h,i=o-r,m=l*Do.ax+i*Do.az,w=-l*Do.az+i*Do.ax;if(Math.abs(m)<.78+.28&&Math.abs(w)<.56+.28)return!1}return!(Math.hypot(t-Uc[0],o-Uc[1])<.48)}const F1=93.6,P1=F1-Oa.end,re=-.27,A1=-Oa.across[0],ms=Oa.risers.map(t=>F1-t),t1=71.7,i1=123;function Os(t,o){return o<A1?re*ms.filter(e=>t>e).length/ms.length:re*Ue((t-P1)/Oa.end,0,1)}function Ul(t,o){const[e,n]=Bo(t,o);return e>=t1&&e<=i1&&Math.abs(n)<=.95?Os(e,n):e>=94.6&&e<=96.6&&n>=-2&&n<-.95?re:Fl(t,o)}function Bl(t,o){const[e,n]=Bo(t,o);return e>=64&&e<=i1+.25&&Math.abs(n)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&n>-1.76&&n<0||Vl(t,o)}function pc(t,o){const[e,n]=ie(t,o);return{x:e,z:n}}const $l=[[26,-.45,1.5],[29.7,-.45,1.5]],$n=ne(s1.center,s1.forward),Wn=(t,o)=>h0($n,t,o),Fi=(t,o)=>_t($n,t,o),{beds:Hl,openings:Ol,doorway:mc,paving:Bc}=C2,$c=[...Bc.sections,...$l],l1=$c.slice(1).flatMap(([t,o,e],n)=>{const[s,c,a]=$c[n];return s<t?[{a:s,b:t,l:c,r:o,t:a,s:e}]:[]});function Vr(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,n]=Fi(t,o),s=.23;if(e<-7.6||e>$c.at(-1)[0]-s)return!1;if(e<.35)return Math.abs(n)<s1.opening/2-s;const c=l1.find(f=>e<=f.b),a=(e-c.a)/(c.b-c.a);return n>c.l+(c.r-c.l)*a+s&&n<c.t+(c.s-c.t)*a-s}const Ni=Ol.map(t=>{const[o,e]=t.facade,n=e[0]-o[0],s=e[1]-o[1],c=ne(o,[n,s]);return{...t,frame:c,mid:Math.hypot(n,s)*t.at}}),Ye=ne([...pe.origin],[...pe.along]),Ne=pe.end,I1=[0,10,18,20.78,22.212226,23.61,29.5,Ne],jo=t=>-.88552083*Math.max(0,(t-29.5)/(Ne-29.5)),yn=(t,o=0)=>h0(Ye,t,o+jo(t)),vc=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(pe.gate-pe.ramp.end)/13.2];function be(t){const o=Math.max(1,I1.findIndex(e=>e>=t));return vc[o-1]+(vc[o]-vc[o-1])*(t-I1[o-1])/(I1[o]-I1[o-1])}function Za(t,o){const[e,n]=_t(Ye,t,o);return[e,n-jo(e)]}function Yl(t,o){const[e,n]=Za(t,o);if(Math.abs(e-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(e>=-1e-7&&e<=Ne&&Math.abs(n)<=1)return be(e)}function Xl(t,o){const[e,n]=Za(t,o);if(!(e<-.5||e>Ne||Math.abs(n)>1.5))return Math.abs(e-22.212226)<.77&&n<-.74?!0:e>=-1e-7&&Math.abs(n)<(e>Ne-.45?.61:.77)}const Zl=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,n])=>[[t,e],[o,e],[o,n],[t,n]].map(([s,c])=>h0(Ye,s,c)));function Kl(t,o){const[e,n]=_t(Ye,t,o);return e>11&&e<34.6&&n>-4.2&&n<5.4}const Jl=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,n,s])=>{const[c,a]=yn(Number(o));return{id:"W2-"+t,label:String(s),photo:"IMG_"+t,x:c,z:a,yaw:Number(e),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),Ql=[{s:11.45,c:-2.34,y:2.29,nx:-Ye.ax,nz:-Ye.az},{s:26.68,c:1.04,y:2.03,nx:-Ye.cx,nz:-Ye.cz}].map(({s:t,c:o,y:e,nx:n,nz:s})=>{const[c,a]=h0(Ye,t,o);return{x:c,y:e,z:a,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),T1={x0:-186,x1:-117,z0:10,z1:126},t5={x0:-250,x1:-100,z0:-20,z1:140},e5=36.4552,o5=-5.05,[n5,s5]=Wn(-1.45,0),[a5,c5]=Wn(12,.14),br=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...Jl,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...pc(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...pc(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...pc(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:n5,z:s5,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:a5,z:c5,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"}];function r5(t){if(!t)return null;const o=t.toUpperCase();return br.find(e=>e.id===o)??null}const Xn={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},oa={grain:.019,halo:.032,fringe:0,distort:.103},Ur={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function i5(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),n=s=>{const c=t.get(s);return c?Number(c):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in Xn?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:n("w"),h:n("h"),debug:t.get("debug")}}const w1=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function na(){const t=new $2(new Uint16Array(4),1,1,1);return t.format=lr,t.type=Ha,t.needsUpdate=!0,t}const Xt={uTime:{value:0},uSunDir:{value:new e0(0,1,0)},uSunColor:{value:new Gt(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new Gt(.8,.6,.4)},uSkyZenith:{value:new Gt(.1,.2,.4)},uSkyMid:{value:new Gt(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new Gt(1,.5,.2)},uSkyGround:{value:new Gt(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:na()},uProbeB:{value:na()},uProbeC:{value:na()},uProbeD:{value:na()},uProbeOrigin:{value:new e0(0,0,0)},uProbeSize:{value:new e0(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Go(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Go(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Go(0,0,-100,1))},uGroundBounce:{value:new Gt(.25,.14,.08)},uSkyWarm:{value:0}},yr=new _o;yr.setAttribute("position",new Se([-1,-1,0,3,-1,0,-1,3,0],3));yr.setAttribute("uv",new Se([0,0,2,0,0,2],2));const l5="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Q1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,h5=new H2(-1,1,1,-1,0,1),Vi=new hr,Mr=new Kt(yr,void 0);Mr.frustumCulled=!1;Vi.add(Mr);function pn(t,o,e={}){return new fr({vertexShader:l5,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function mn(t,o,e){Mr.material=o,t.setRenderTarget(e),t.render(Vi,h5)}function Mn(t,o,e={}){return new qi(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:Ha,format:lr,minFilter:$1,magFilter:$1,depthBuffer:!1,generateMipmaps:!1,...e})}const f5=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Q1}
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
}`,d5=`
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
}`;class u5{constructor(o,e){mt(this,"rt");mt(this,"tmp");mt(this,"gtao");mt(this,"blur");mt(this,"frame",0);this.rt=Mn(o,e,{type:Fc}),this.tmp=Mn(o,e,{type:Fc}),this.gtao=pn(f5,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new to},uProj:{value:new to},uRes:{value:new qe(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=pn(d5,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new qe(1/o,1/e)},uProjInv:{value:new to}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,n,s){const c=this.gtao.uniforms;c.tDepth.value=n,c.tG.value=s,c.uProjInv.value.copy(e.projectionMatrixInverse),c.uProj.value.copy(e.projectionMatrix),c.uFrame.value=this.frame++%16,mn(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(e.projectionMatrixInverse),mn(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const p5=`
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
}`,m5=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class v5{constructor(o,e){mt(this,"down",[]);mt(this,"up",[]);mt(this,"downMat");mt(this,"upMat");mt(this,"levels",5);this.downMat=pn(p5,{tSrc:{value:null},uTexel:{value:new qe},uClamp:{value:40}}),this.upMat=pn(m5,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new qe},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(Mn(o/s,e/s)),this.up.push(Mn(o/s,e/s))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,n,s){let c=e,a=n,f=s;for(let v=0;v<this.levels;v++)this.downMat.uniforms.tSrc.value=c,this.downMat.uniforms.uTexel.value.set(1/a,1/f),mn(o,this.downMat,this.down[v]),c=this.down[v].texture,a=this.down[v].width,f=this.down[v].height;let d=this.down[this.levels-1].texture,u=this.down[this.levels-1].width,p=this.down[this.levels-1].height;for(let v=this.levels-1;v>=0;v--)this.upMat.uniforms.tLow.value=d,this.upMat.uniforms.tHigh.value=this.down[v].texture,this.upMat.uniforms.uTexel.value.set(1/u,1/p),this.upMat.uniforms.uMix.value=v===this.levels-1?0:.85,mn(o,this.upMat,this.up[v]),d=this.up[v].texture,u=this.up[v].width,p=this.up[v].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const g5=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Q1}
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
}`,w5=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${Q1}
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
}`,x5=`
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
}`;class b5{constructor(o,e){mt(this,"merged");mt(this,"ldr");mt(this,"fxaa");mt(this,"merge");mt(this,"comp");this.merged=Mn(o,e,{generateMipmaps:!0,minFilter:O2}),this.ldr=Mn(o,e,{type:Fc}),this.fxaa=pn(x5,{tSrc:{value:null},uRes:{value:new qe(o,e)}}),this.merge=pn(g5,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new qe(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new Go(0,0,0,0)},uGRes:{value:new qe(o,e)}}),this.comp=pn(w5,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new qe(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:oa.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:oa.halo},uFringe:{value:oa.fringe},uDistort:{value:oa.distort},uAutoExp:{value:1},uSunUV:{value:new e0},uSunCol:{value:new Gt},uFlare:{value:1},uGlare:{value:new e0},uWarm:Xt.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,n,s){this.merge.uniforms.uHazeCol.value.set(o,e,n,s)}mergeInputs(o,e,n,s,c,a,f,d,u){const p=this.merge.uniforms;p.tDepth.value=f??null,d&&(p.uNear.value=d.near,p.uFar.value=d.far),u&&p.uShaftRes.value.copy(u),p.tColor.value=e,p.tG.value=n,p.tAO.value=s,p.tShaft.value=c,p.tSSR.value=a,p.uAO.value=s?1:0,p.uShaft.value=c?1:0,p.uSSR.value=a?1:0,mn(o,this.merge,this.merged)}finish(o,e,n,s,c){const a=this.comp.uniforms;a.uSunUV.value.copy(c.sunUV),a.uSunCol.value.copy(c.sunCol),a.uFlare.value=c.flare,c.glare?a.uGlare.value.copy(c.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=n,a.tExp.value=s,a.tG.value=c.gbuf,a.uCourt.value=c.court,a.uEV.value=c.ev,a.uBodycam.value=c.bodycam,a.uSharp.value=c.sharp,a.uGrain.value=c.grain,a.uTime.value=c.time,a.uTone.value=c.tone,a.uAutoExp.value=c.auto?1:0,mn(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,mn(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const y5=`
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
}`;class M5{constructor(){mt(this,"a",Mn(1,1));mt(this,"b",Mn(1,1));mt(this,"mat");mt(this,"first",1);this.mat=pn(y5,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new qe(1,1)}})}get texture(){return this.a.texture}render(o,e,n,s,c,a){const f=this.mat.uniforms;f.tColor.value=e,f.tG.value=a,f.tPrev.value=this.a.texture,f.uDt.value=Math.min(c,.1),f.uFirst.value=this.first,f.uSize.value.set(n,s),this.first=0,mn(o,this.mat,this.b);const d=this.a;this.a=this.b,this.b=d}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const De={segments:24,rectangles:8,mats:4,air:4};function h1(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function Rs(t){return{value:Array.from({length:t},()=>new Go(0,0,0,0))}}function sa(t,o){const e=new Map;for(const n of t){if(!n.id||e.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);e.set(n.id,n)}return e}function S5(t){const o=sa(t,"section"),e=new Map;let n=0,s=0,c=0;for(const w of o.values()){e.set(w.id,sa(w.lanes,w.id+" lane")),sa(w.rectangles,w.id+" rectangle"),sa(w.mats,w.id+" mat");for(const b of w.lanes){if(b.pts.length<2)throw Error(`Empty lane ${w.id}/${b.id}`);n+=b.pts.length-1}s+=w.rectangles.length,c+=w.mats.length}h1("lane segments",n,De.segments),h1("rectangles",s,De.rectangles),h1("mats",c,De.mats);const a=Rs(De.segments),f=Rs(De.segments),d=Rs(De.rectangles),u=Rs(De.rectangles),p=Rs(De.rectangles),v=Rs(De.mats),h={value:new Go(0,0,0,0)};let r=0,l=0,i=0;for(const w of o.values()){const b=e.get(w.id);for(const x of[...b.keys()].sort()){const k=b.get(x);let S=0;for(let M=1;M<k.pts.length;M++){const[g,y]=k.pts[M-1],[A,I]=k.pts[M],E=Math.hypot(A-g,I-y);if(!(E>0&&Number.isFinite(E)&&k.hw>0))throw Error(`Invalid segment ${w.id}/${x}/${M-1}`);a.value[r].set(g,y,A,I),f.value[r++].set(k.hw,k.front,S,k.kind),S+=E}}for(const x of w.rectangles)d.value[l].set(x.f.ox,x.f.oz,x.f.ax,x.f.az),u.value[l].set(x.a0,x.a1,x.c0,x.c1),p.value[l++].set(x.kind,x.y,0,0);for(const x of w.mats)v.value[i].set(x.x,x.z,x.along,x.angle),h.value.setComponent(i++,x.across)}function m(w,b,x){var S,M;const k=(M=(S=e.get(w))==null?void 0:S.get(b))==null?void 0:M.pts;if(!(k!=null&&k[x])||!k[x+1])throw Error(`Missing paving axis ${w}/${b}/${x}`);return{value:new Go(...k[x],...k[x+1])}}return{segment:m,uniforms:{uLaneA:a,uLaneB:f,uRectA:d,uRectB:u,uRectC:p,uMatA:v,uMatAcross:h}}}const k5=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${De.air}]; uniform vec4 uAirB[${De.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Q1}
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
}`;class z5{constructor(o,e,n,s){mt(this,"rt");mt(this,"mat");mt(this,"frame",0);mt(this,"invVP",new to);h1("shaft air boxes",s.length,De.air),this.rt=Mn(o,e);const c=Array.from({length:De.air},()=>new Go),a=Array.from({length:De.air},()=>new Go);s.forEach((f,d)=>{c[d].set(f.cx,f.cz,f.halfLen,f.halfWidth),a[d].set(f.ax,f.az,f.density,f.height)}),this.mat=pn(k5,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new to},uCam:{value:new e0},uSunDir:{value:new e0},uSunColor:{value:new Gt},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:c},uAirB:{value:a}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,s,c,a){const f=s.shadow.map;if(!f)return!1;const d=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),d.tDepth.value=n,d.tShadow.value=f.texture,d.uShadowMat.value.copy(s.shadow.matrix),d.uCam.value.copy(e.position),d.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),d.uSunColor.value.copy(c),d.uFrame.value=this.frame++%32,d.uTime.value=performance.now()/1e3,d.uNear.value=e.near,d.uFar.value=e.far,d.uGain.value=a,d.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,mn(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const P5=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Q1}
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
}`;class A5{constructor(o,e,n){mt(this,"rt");mt(this,"mat");mt(this,"frame",0);this.rt=Mn(o,e),this.mat=pn(P5,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new to},uProjInv:{value:new to},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,s,c){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=s,a.tG.value=c,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,mn(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const I5=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class T5{constructor(o,e){mt(this,"renderer");mt(this,"sceneRT");mt(this,"width",2);mt(this,"height",2);mt(this,"preset",Xn.balanced);mt(this,"caps");mt(this,"ao",null);mt(this,"shafts",null);mt(this,"ssr",null);mt(this,"bloom");mt(this,"exposure",new M5);mt(this,"comp");mt(this,"debugMat",pn(I5,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));mt(this,"airs",[]);mt(this,"sun",null);mt(this,"sunColor",new Gt(1,1,1));mt(this,"shaftGain",1);mt(this,"flare",1);mt(this,"glareWorld",null);mt(this,"glareAmt",0);mt(this,"glareV",new e0);mt(this,"hazeDensity",.03);mt(this,"hazeScale",1.1);mt(this,"preRender",[]);mt(this,"debug",null);mt(this,"fixedExposure",null);mt(this,"viewEV",0);mt(this,"sunUV",new e0);mt(this,"sunTmp",new e0);mt(this,"camera",null);mt(this,"shaftResV",new qe(1,1));this.settings=e;const n=new Y2({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=X2,n.outputColorSpace=Z2,n.shadowMap.enabled=!0,n.shadowMap.type=K2,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),c=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:c,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:c?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=Xt.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,e,n,s=1){let c=o*n,a=e*n;const f=this.preset.maxPixels,d=Math.min(1,Math.sqrt(f/(c*a)))*s;c=Math.max(2,Math.round(c*d)),a=Math.max(2,Math.round(a*d)),!(c===this.width&&a===this.height&&this.sceneRT)&&(this.width=c,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(c,a,!1),this.build())}build(){var u,p,v,h;const o=this.width,e=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(u=this.sceneRT)==null||u.dispose();const c=new J2(o,e);c.type=Q2,this.sceneRT=new qi(o,e,{type:Ha,format:lr,count:2,samples:s,minFilter:$1,magFilter:$1,depthBuffer:!0,depthTexture:c,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=r=>[Math.max(2,Math.round(o*r)),Math.max(2,Math.round(e*r))];if((p=this.ao)==null||p.dispose(),this.ao=null,n.gtao!=="off"){const[r,l]=a(n.gtao==="half"?.5:1);this.ao=new u5(r,l)}(v=this.shafts)==null||v.dispose();const[f,d]=a(n.rayScale);if(this.shafts=new z5(f,d,n.steps,this.airs),(h=this.ssr)==null||h.dispose(),this.ssr=null,n.ssr!=="off"){const[r,l]=a(n.ssr==="half"?.5:1);this.ssr=new A5(r,l,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new v5(o,e),this.comp?this.comp.resize(o,e):this.comp=new b5(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,n){const s=this.renderer,c=this.settings();for(const h of this.preRender)h(s,o,e);this.camera=e,Xt.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,e);const a=this.sceneRT.depthTexture,f=this.sceneRT.textures[0],d=this.sceneRT.textures[1];let u=null;this.ao&&c.ao&&(this.ao.render(s,e,a,d),u=this.ao.rt.texture);let p=null;this.shafts&&c.shafts&&this.sun&&this.shafts.render(s,e,a,this.sun,this.sunColor,this.shaftGain)&&(p=this.shafts.rt.texture);let v=null;this.ssr&&c.reflections&&(this.ssr.render(s,e,f,a,d),v=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,f,d,u,p,v,a,e,this.shaftRes()),this.finishFrom(this.comp.merged.texture,n,c),s.setRenderTarget(null)}finishFrom(o,e,n){var f;const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const d=this.debugMat.uniforms;let u=o;d.uMode.value=0,this.debug==="ao"&&this.ao?(u=this.ao.rt.texture,d.uMode.value=0):this.debug==="shafts"&&this.shafts?(u=this.shafts.rt.texture,d.uMode.value=2,d.uScale.value=1):this.debug==="g"?(u=this.sceneRT.textures[1],d.uMode.value=2,d.uScale.value=1):this.debug==="depth"?(u=this.sceneRT.depthTexture,d.uMode.value=1):this.debug==="ssr"&&this.ssr?(u=this.ssr.rt.texture,d.uMode.value=2):this.debug==="bloom"?(u=this.bloom.output,d.uMode.value=2,d.uScale.value=1):this.debug==="hdr"&&(u=this.sceneRT.textures[0],d.uMode.value=2,d.uScale.value=.3),d.tSrc.value=u,mn(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const d=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),u=d.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new e0(0,0,-1).applyQuaternion(this.camera.quaternion).dot(d)>0&&Math.abs(u.x)<.98&&Math.abs(u.y)<.98&&this.sunUV.set(u.x*.5+.5,u.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const d=this.glareWorld.clone().project(this.camera),u=this.glareWorld.clone().sub(this.camera.position),p=new e0(0,0,-1).applyQuaternion(this.camera.quaternion);u.dot(p)>0&&Math.abs(d.x)<.95&&Math.abs(d.y)<.95&&this.glareV.set(d.x*.5+.5,d.y*.5+.5,this.glareAmt)}const c=(f=this.camera)==null?void 0:f.position,a=c&&n.time==="midday"&&n.tone==="filmic"&&this.fixedExposure===null?1-te.smoothstep(Math.hypot(c.x+151.8,c.z-58.4),3.1,7):0;this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{court:a,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const n=this.renderer,s=this.settings();for(const v of this.preRender)v(n,o,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,e);const c=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let d=null;this.ao&&s.ao&&(this.ao.render(n,e,c,f),d=this.ao.rt.texture);let u=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,e,c,this.sun,this.sunColor,this.shaftGain)&&(u=this.shafts.rt.texture);let p=null;return this.ssr&&s.reflections&&(this.ssr.render(n,e,a,c,f),p=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,f,d,u,p,c,e,this.shaftRes()),this.comp.merged.texture}}const wn=Math.PI/180;function q5(t,o,e){const s=t.getTime()/864e5+24405875e-1-2451545,c=(280.46+.9856474*s)%360,a=(357.528+.9856003*s)%360*wn,f=(c+1.915*Math.sin(a)+.02*Math.sin(2*a))*wn,d=(23.439-4e-7*s)*wn,u=Math.asin(Math.sin(d)*Math.sin(f)),p=Math.atan2(Math.cos(d)*Math.sin(f),Math.cos(f)),h=((280.46061837+360.98564736629*s)%360+e)*wn-p,r=o*wn,l=Math.sin(r)*Math.sin(u)+Math.cos(r)*Math.cos(u)*Math.cos(h),i=Math.asin(l),m=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(r)-Math.tan(u)*Math.cos(r))+Math.PI;return{elevation:i/wn,azimuth:(m/wn%360+360)%360}}function E5(t){const o=t.elevation*wn,e=t.azimuth*wn;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function D5(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*wn)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(a=>Math.exp(-a*e)),c=Math.max(...s);return[s[0]/c,s[1]/c,s[2]/c]}const G5={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},e1={el:NaN,az:NaN},Qn={el:NaN,az:NaN};function Br(t){const o=G5[t],e=q5(new Date(o.when),e5,o5);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(Qn.el)&&Number.isFinite(Qn.az)&&(e.elevation=Qn.el,e.azimuth=Qn.az),Number.isFinite(e1.el)&&(e.elevation=e1.el),Number.isFinite(e1.az)&&(e.azimuth=e1.az);const n=E5(e),s=new e0(n[0],n[1],n[2]).normalize(),c=D5(t==="golden"?Math.min(e.elevation,Xt.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new Gt(c[0],c[1],c[2]);return Xt.uSunDir.value.copy(s),Xt.uSunColor.value.copy(a),Xt.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),Xt.uSkyHorizon.value.setRGB(...o.horizon),Xt.uSkyMid.value.setRGB(...o.mid),Xt.uSkyZenith.value.setRGB(...o.zenith),Xt.uSkyGlow.value.setRGB(...o.glow),Xt.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:s,colour:a}}const _5=`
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
}`,W5=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,$r=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${_5}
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
}`;function Hr(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const n=t?$r:$r.replace("layout(location = 1) out highp vec4 gNormal;","");return new fr({vertexShader:W5,fragmentShader:n,defines:e,uniforms:{uSunDir:Xt.uSunDir,uSunColor:Xt.uSunColor,uSkyHorizon:Xt.uSkyHorizon,uSkyMid:Xt.uSkyMid,uSkyGain:t?Xt.uSkyGain:{value:1},uExpTex:Xt.uExpTex,uSkyZenith:Xt.uSkyZenith,uSkyGlow:Xt.uSkyGlow,uSkyGround:Xt.uSkyGround,uSkyWarm:Xt.uSkyWarm,uDisc:{value:60}},side:nl,depthWrite:!1,depthTest:!1,toneMapped:!1})}class R5{constructor(o){mt(this,"dome");mt(this,"cubeRT");mt(this,"cubeCam");mt(this,"capScene",new hr);mt(this,"pmrem");mt(this,"envRT",null);this.renderer=o;const e=new en(1,3);this.dome=new Kt(e,Hr(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new Kt(e,Hr(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new tl(128,{type:Ha,generateMipmaps:!1}),this.cubeCam=new el(.1,10,this.cubeRT),this.pmrem=new ol(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class jt{constructor(){mt(this,"pos",[]);mt(this,"nor",[]);mt(this,"uv",[]);mt(this,"idx",[]);mt(this,"seeds",[]);mt(this,"seed",0);mt(this,"extra",{});mt(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,n,s,c){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const f of Object.keys(this.extra)){const d=this.extraSize[f],u=c&&c[f]?c[f]:new Array(d).fill(0);for(let p=0;p<d;p++)this.extra[f].push(u[p])}return a}tri(o,e,n){this.idx.push(o,e,n)}quad(o,e,n,s,c=0,a=0,f){const d=d1(o,e,s),u=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),p=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),v=this.vertex(o,d,c,a,f),h=this.vertex(e,d,c+u,a,f),r=this.vertex(n,d,c+u,a+p,f),l=this.vertex(s,d,c,a+p,f);this.tri(v,h,r),this.tri(v,r,l)}quadUV(o,e,n,s,c,a,f,d){const u=d1(o,e,s),p=this.vertex(o,u,c[0],c[1]),v=this.vertex(e,u,a[0],a[1]),h=this.vertex(n,u,f[0],f[1]),r=this.vertex(s,u,d[0],d[1]);this.tri(p,v,h),this.tri(p,h,r)}box(o,e,n,s,c,a){this.quad([o,e,a],[s,e,a],[s,c,a],[o,c,a],o,e),this.quad([s,e,n],[o,e,n],[o,c,n],[s,c,n],-s,e),this.quad([s,e,a],[s,e,n],[s,c,n],[s,c,a],a,e),this.quad([o,e,n],[o,e,a],[o,c,a],[o,c,n],-n,e),this.quad([o,c,a],[s,c,a],[s,c,n],[o,c,n],o,-a),this.quad([o,e,n],[s,e,n],[s,e,a],[o,e,a],o,n)}obox(o,e,n,s,c,a,f,d){const u=-s,p=n,v=c/2,h=a/2,r=(x,k)=>[o+n*x+u*k,e+s*x+p*k],l=r(-v,-h),i=r(v,-h),m=r(v,h),w=r(-v,h),b=(x,k)=>this.quad([x[0],f,x[1]],[k[0],f,k[1]],[k[0],d,k[1]],[x[0],d,x[1]],0,f);b(i,l),b(m,i),b(w,m),b(l,w),this.quad([l[0],d,l[1]],[w[0],d,w[1]],[m[0],d,m[1]],[i[0],d,i[1]],0,0)}horizontal(o,e,n=!0,s,c=[]){const a=[...o];for(const h of c)a.push(...h);const f=o.map(h=>new qe(h[0],h[1])),d=c.map(h=>h.map(r=>new qe(r[0],r[1]))),u=Ws.triangulateShape(f,d),p=n?[0,1,0]:[0,-1,0],v=this.vertexCount;for(const h of a){const r=s?s(h[0],h[1]):[h[0],h[1]];this.vertex([h[0],e,h[1]],p,r[0],r[1])}for(const h of u){const r=a[h[0]],l=a[h[1]],i=a[h[2]];(l[0]-r[0])*(i[1]-r[1])-(l[1]-r[1])*(i[0]-r[0])<0===n?this.tri(v+h[0],v+h[1],v+h[2]):this.tri(v+h[0],v+h[2],v+h[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+e)}build(){const o=new _o;o.setAttribute("position",new Se(this.pos,3)),o.setAttribute("normal",new Se(this.nor,3)),o.setAttribute("uv",new Se(this.uv,2)),o.setAttribute("aSeed",new Se(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new Se(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new Ei(this.idx,1):new Di(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function d1(t,o,e){const n=o[0]-t[0],s=o[1]-t[1],c=o[2]-t[2],a=e[0]-t[0],f=e[1]-t[1],d=e[2]-t[2];let u=s*d-c*f,p=c*a-n*d,v=n*f-s*a;const h=Math.hypot(u,p,v)||1;return u/=h,p/=h,v/=h,[u,p,v]}const j5=`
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
`,C5=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function Ui(t){const o=t?"np-awning-blue-stripes":"np-awning-grey",e=io.awnings.find(h=>h.id===o),n=K1.terraces.find(h=>h.id===(t?"north-pool-west-terrace":"north-pool-north-patios")).rise,[s,c]=t?[...e.wall].reverse():e.wall,a=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(a,f),u=n+e.height+e.drop,p=t?e.depth:Math.min(1.85,e.depth),v=u-e.drop*p/e.depth;return{start:`vec2(${s.map(lt).join(",")})`,along:`vec2(${lt(a/d)},${lt(f/d)})`,width:lt(d),top:lt(u),reach:lt(p),lip:lt(v)}}const js=Ui(!0),Cs=Ui(!1),L5=`
// Project an edge of the canopy onto the unit hemisphere about a
// wall fragment. Local axes are along the wall, up and out to the lawn.
float projectedEdge(vec3 a,vec3 b){
  vec3 axis = cross(a,b);
  float len = length(axis);
  return axis.z * atan(len,dot(a,b)) / max(len,1.0e-7);
}
float patioSkyBlocked(vec3 wp,vec3 wn){
  // IMG_2204 and 2205. The two wall runs are parallel but the blue
  // cassette is recorded right to left. Use its patio-facing normal.
  if(wp.z>12. || wp.z<3. || wp.x< -188. || wp.x> -174. ||
     wp.y<0. || wp.y>3.61) return 0.;
  bool west = wp.x < -182.;
  vec2 start = west ? ${js.start} : ${Cs.start};
  vec2 along = west ? ${js.along} : ${Cs.along};
  vec2 front = vec2(-along.y,along.x);
  vec2 delta = wp.xz-start;
  float x = dot(delta,along), width = west ? ${js.width} : ${Cs.width};
  float offset = dot(delta,front);
  // Include the raised blue jambs. Clip the sheet to the forward
  // hemisphere of the receiver. Keep the neighbouring returns clear.
  // The dining head and sill stand 118 and 135 mm off the grey wall.
  // Include their painted lips only across the screen and its 80 mm ends.
  bool dining = abs(x-.5*width) <= .30*width+.081;
  float limit = west ? .23 : (dining ? .140 : .015);
  if(offset<-.015 || offset>limit || dot(wn.xz,front)<.999) return 0.;
  float top = west ? ${js.top} : ${Cs.top};
  float lip = west ? ${js.lip} : ${Cs.lip};
  float reach = west ? ${js.reach} : ${Cs.reach};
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
`,F5=`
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
      vec2 origin = vec2(${Ts.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${Ts.axis.along.join(",")}));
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
`;function qt(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new sl({...o,clearcoat:1}):new al(o);return e.shadowSide=go,e.onBeforeCompile=n=>{if(n.uniforms.uTime=Xt.uTime,n.uniforms.uWind=Xt.uWind,n.uniforms.uSunDir=Xt.uSunDir,n.uniforms.uSunColor=Xt.uSunColor,n.uniforms.uBounce=Xt.uBounce,n.uniforms.uProbeOn=Xt.uProbeOn,n.uniforms.uProbeA=Xt.uProbeA,n.uniforms.uProbeB=Xt.uProbeB,n.uniforms.uProbeC=Xt.uProbeC,n.uniforms.uProbeD=Xt.uProbeD,n.uniforms.uProbeOrigin=Xt.uProbeOrigin,n.uniforms.uProbeSize=Xt.uProbeSize,n.uniforms.uPcss=Xt.uPcss,n.uniforms.uFlash=Xt.uFlash,n.uniforms.uCoverA=Xt.uCoverA,n.uniforms.uCoverB=Xt.uCoverB,n.uniforms.uGroundBounce=Xt.uGroundBounce,n.uniforms.uSkyWarm=Xt.uSkyWarm,t.uniforms)for(const p of Object.keys(t.uniforms))n.uniforms[p]=t.uniforms[p];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${C5}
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
          }`));const s=t.key==="stucco"||t.key==="stuccoWarm",c=s||t.key==="painted"||t.key==="timberDark"?L5:"";let a=n.fragmentShader;a=a.replace("#include <common>",`#include <common>
${j5}
${c}
${t.surface}`),a=a.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${t.alphaTest?`if (diffuseColor.a < ${t.alphaTest.toFixed(3)}) discard;`:""}`),a=a.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),a=a.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),a=a.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),a=a.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),a=a.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`);const f=s?"ELENA_LIME":t.key==="painted"?"ELENA_JAMB":t.key==="terracotta"?"ELENA_LANDING":t.key==="timberDark"?"ELENA_RAIL":t.key==="leaves"||t.key==="foliagecore"?"ELENA_UNDERPLANT":t.key==="ground"||t.key==="elena-corner-drain"?"ELENA_CROSSING":"",u=(t.key==="painted"||t.key==="ground"||t.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+F5;a=a.replace("#include <lights_fragment_maps>",f?`#define ${f}
`+u:u),a=a.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`),a=a.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${t.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${t.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),a=a.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=a},e.customProgramCacheKey=()=>t.key,e}function dt(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Gn(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function P(t,o,e){return o+(e-o)*t()}function Ht(t,o,e){const[n,s]=ie(t,o);return new e0(n,e,s)}const ge=t=>[t.x,t.y,t.z];function N0(t,o,e,n,s=n,c=6){const a=e.clone().sub(o).normalize(),f=a.clone().cross(Math.abs(a.y)>.9?new e0(1,0,0):new e0(0,1,0)).normalize(),d=a.clone().cross(f),u=p=>f.clone().multiplyScalar(Math.cos(p*2*Math.PI/c)).addScaledVector(d,Math.sin(p*2*Math.PI/c));for(let p=0;p<c;p++){const v=u(p),h=u(p+1);if(c>=6&&n>=.01)for(const[r,l,i]of[[o,n,-1],[e,s,1]]){const m=ge(a.clone().multiplyScalar(i)),w=t.vertex(ge(r),m,0,0),b=x=>t.vertex(ge(r.clone().addScaledVector(x,l)),m,x.dot(f)*l,x.dot(d)*l);t.tri(w,b(i>0?v:h),b(i>0?h:v))}t.quad(ge(o.clone().addScaledVector(v,n)),ge(o.clone().addScaledVector(h,n)),ge(e.clone().addScaledVector(h,s)),ge(e.clone().addScaledVector(v,s)))}}const Fn=(t,o,e)=>new e0(o*Math.cos(t),e,o*Math.sin(t));function Ka(t,o,e,n){function s(d,u,p){e(d,u,.005,.0015,3);const v=t()*.5;for(let h=0;h<11;h++){const r=h*2.4+u.x*.9,l=h%2===0||o>=.75,i=.06+t()*.085,m=.023+t()*.025,w=.035+t()*.086,b=.045+t()*.075,x=v+.18*t();l&&n(d.clone().lerp(u,h/10),r,i,m,w,b,x)}if(p&&t()<.34)for(let h=0;h<6;h++)n(u,h*1.047,.044,.03,.055+t()*.029,.025,p)}function c(d,u,p,v,h=0){for(let r=0;r<8;r++){const l=r*2.4+u,i=d.clone().add(Fn(l,v*.58,p*(.34+t()*.31)));e(d,i,.017,.006,5);for(let m=0;m<5;m++){const w=l+m*.91-1.82,b=i.clone().add(Fn(w,v*(.34+t()*.45),p*(.08+t()*.35)));s(i,b,h)}}}function a(d,u,p,v){e(d,u,.026,.017),e(u,p,.018,.009);for(let h=0;h<8;h++){const r=p.clone().lerp(u,t()**2),l=r.clone().add(Fn(2.4*h,.19+t()*.24,t()*.45-.12));e(r,l,.009,.004,4);for(let i=0;i<4;i++)s(l,l.clone().add(Fn(i*1.57,.12+t()*.15,t()*.43-.22)),v)}}function f(d,u,p){e(d,u,.133,.085,9);for(const v of p)e(u,v,.078,.051,9);for(let v=0;v<13;v++){const h=p[v%p.length],r=h.clone().add(Fn(v*2.4,.23+t()*.23,.04+t()*.2)),l=r.clone().add(Fn(v*2.4+.38,.39+t()*.64,.11+t()*.84));e(h,r,.042,.03),e(r,l,.03,.013);for(let i=0;i<12;i++){const m=l.clone().add(Fn(i*2.4,.52,t()*.83-.31));e(l,m,.014,.004,4);for(let w=0;w<6;w++)s(m,m.clone().add(Fn(w,.28,t()*.55-.26)),0)}}}return{climber:a,shrub:c,tree:f}}const Or=new e0(0,1,0),aa=(t,o,e)=>new e0(o*Math.cos(t),e,o*Math.sin(t));function N5(t,o){const e=new lo;e.name="W1-planting";let n=dt(3090);const s=new jt,c=new jt,a=new jt;function f(m,w,b,x,k,S,M,g=2){const y=aa(w+Math.PI/2,1,0),A=aa(w,b,k);s.seed=M;const I=y.clone().multiplyScalar(8e-4);let E=[m.clone().sub(I),m,m.clone().add(I)];for(let G=1;G<=g;G++){const T=G/g,z=m.clone().addScaledVector(A,T).addScaledVector(Or,-S*T*T),q=x*(.035+.965*Math.sin(T*Math.PI)**.64),_=z.clone().addScaledVector(Or,-.24*q),R=[_.clone().addScaledVector(y,-q),z,_.clone().addScaledVector(y,q)];for(let D=0;D<2;D++)s.quadUV(ge(E[D]),ge(R[D]),ge(R[D+1]),ge(E[D+1]),[D/2,(G-1)/g],[D/2,T],[(D+1)/2,T],[(D+1)/2,(G-1)/g]);E=R}}const{climber:d,shrub:u,tree:p}=Ka(()=>n(),o,(m,w,b,x,k)=>{if(N0(c,m,w,Math.max(b,.007),Math.max(x,.0035),k),k===5&&m.y<.69)for(let S=1;S<=6;S++)f(m.clone().lerp(w,S/7),S*2.4+w.z,.118,.052,.095,.064,.29)},(m,w,b,x,k,S,M)=>{const g=M>.7?.93:m.y>1.55?1.57:1.17;f(m,w,b*g,x*g,k,S*g,M)});for(let m=11.82;m<25.6;m+=.245+n()*.1)u(Ht(m,-1.31,.678),m,.59+.19*n(),.22);n=dt(4094428816);for(const[m,w,b]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const x=Ht(m,-1.76,.67);for(let k=-2;k<=2;k++){const S=x.clone().lerp(Ht(m+k*.38,-1.68,.69+w),.62),M=Ht(m+k*.43,-1.73+n()*.14,.67+w+n()*.37);d(x,S,M,b)}}n=dt(3092);for(let m=-3;m<=3;m++)d(Ht(28.25,-1.76,.68),Ht(28.25+m*.18,-1.8,1.46),Ht(28.25+m*.41,-1.69,1.87+.17*n()),.91);n=dt(3685289768);for(const m of[19.13,23.93,24.33]){const w=Ht(m,-1.4,1.43+n()*.35);N0(c,Ht(m+.09,-1.39,.67),w,.038,.023);for(let b=0;b<23;b++)f(w,b*2.4,.3+n()*.25,.078,.26+n()*.48,.14+b*.04,.735,8)}n=dt(687629809);const v=Ht(7.5,-2.03,2.36);N0(a,Ht(7.26,-1.85,1.37),v,.165,.121,9);for(let m=0;m<17;m++){const w=m*2.4,b=v.clone().add(aa(w,.48,.71-m*.056));N0(c,v,b,.026,.015);for(let x=-8;x<=8;x++)f(b,w+x*.123,.69-.003*x*x,.047,.75-m*.044,.25+n()*.31,.33+n()*.29,4)}n=dt(2770714907);for(let m=6.57;m<8.82;m+=.31)u(Ht(m,-1.3,1.38),m,.19,.24,.81);n=dt(724199201);const h=Ht(11.84,-1.65,1.31);N0(a,Ht(11.82,-1.54,.684),h,.14,.109,9);for(let m=0;m<19;m++){const w=m*2.4,b=.63+.15*n(),x=.95-.032*m;let k=h;for(let S=1;S<=20;S++){const M=S/20,g=h.clone().add(aa(w,b*M,x*M-.38*M*M));if(N0(c,k,g,.009,.007,3),S>=3)for(const y of[-1,1])f(g,w+y*1.12,.176*Math.sin(M*2.99),.011,.088,.045,.24);k=g}}n=dt(1164211280);for(const m of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])u(Ht(m,-1.53,.68),m,(m<14?1.51:.91)+.39*n(),.35,m<13?.81:.91);n=dt(3090);for(const m of[12.03,12.57,13.07,13.62,14.07])u(Ht(m,-1.43,.68),m,1.39+n()*.38,.29);n=dt(1925033327);const r=Ht(13.43,2.26,2.57);p(Ht(13.75,2.33,0),r,[Ht(13.04,2.37,3.15),Ht(13.79,2.13,2.96),Ht(13.39,1.76,3.34)]);const l=qt({key:"W1-garden",translucency:!0,surface:`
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
}`});l.side=go;const i=new Kt(s.build(),l);i.name="W1-garden",i.castShadow=i.receiveShadow=!0,e.add(i);for(const[m,w,b]of[["W1-bark",c,t.bark],["W1-palmBark",a,t.palmBark]]){const x=new Kt(w.build(),b);x.name=m,x.castShadow=x.receiveShadow=!0,e.add(x)}return e.userData.dispose=()=>{e.removeFromParent();for(const m of e.children)m instanceof Kt&&m.geometry.dispose();l.dispose()},e}const Ea=ne(ie(0,0),[22.77,45.73]),bs=(t,o=0)=>h0(Ea,t,-o);function Hn(t,o){const[e,n]=_t(Ea,t,o);return[e,-n]}const On=t=>.85-.04*Ue((t-2)/42,0,1),Cn=[1.35,2.8],u1=Cn[0]-.38,Da=t=>{const o=Ue((1.56-t)/.56,0,1);return Cn[0]-(Cn[0]-u1)*o*o},Bi=(t,o)=>be(t)-.39*Ue((o-1)/4.3,0,1);function V5(t,o){const[e,n]=Hn(t,o);if(!(e<-2||e>53||n<-2.4||n>10.5)){if(e>44){const[s,c]=Za(t,o);if(s>=Da(c)&&s<=Cn[1]&&c>=1&&c<=5.3)return Bi(s,c);if(s<=0&&Math.abs(c)<=1)return On(e)}if(n<=1.85||Bo(t,o)[0]<=2&&e<2)return On(e)}}function U5(t,o){const[e,n]=Hn(t,o);if(e<-1.45||e>53||n<-1.83||n>10.5)return!1;if(e<47.75&&n<1.72)return!0;if(e<2){const[a,f]=Bo(t,o);return a<2.35&&Math.abs(f)<.77}if(e<44)return!1;const[s,c]=Za(t,o);return s<=.05&&Math.abs(c)<.76||s>Da(c)+.2&&s<Cn[1]-.2&&c>.65&&c<5.05}const Dn=.5,hs=6.19;function B5(t,o){const e=[],n=([q,_],R)=>[q,R,_],s=(q,_,R)=>n(h0(t,q,_),R),c=(q,_,R)=>n(h0(o,q,_),R),a=bn.steps.width/2,f=bn.steps.risers[0],d=bn.steps.end,u=Zs.planter.ring,p=u.reduce((q,_,R)=>_[1]>u[q][1]?R:q,0),v=u.slice(p+1).map(q=>n(q,0)),h=v[0],r=v[v.length-1],l=s(f,-a,0),i=s(d,-a,Dn),m=s(hs,-a,Dn),w=s(hs,a,Dn),b=c(he.end,he.across[1],Dn),x=c(he.end,1.05,Dn),k=[-139.4,Dn,99.8],S=[-141.1,0,99.8],M=s(hs+1.6,-a,0),g=(q,_,R,D)=>e.push([q,_,R],[q,R,D]);g(l,i,k,r);for(let q=1;q<v.length;q++)e.push([v[q],k,v[q-1]]);e.push([h,k,x]),g(i,m,S,k),e.push([m,M,S],[S,x,k]);const y=n(yn(Ne,-1),be(Ne)),A=34.18,I=n(yn(A,-1),be(A)),E=n(yn(A,-1.45),0);e.push([S,y,x],[S,E,y],[y,E,I]),g(h,x,b,c(.62,he.across[1],0));const G=s(d,a,Dn),T=s(hs,1.6,0);g(i,G,w,m),g(m,w,s(hs+1.6,a,0),M),g(G,w,T,s(f,a,0)),e.push([w,T,s(hs+1.6,a,0)]);const z=e.map(([q,_,R])=>{const D=_[0]-q[0],W=_[2]-q[2],C=R[0]-q[0],j=R[2]-q[2],N=D*j-W*C,B=_[1]-q[1],V=R[1]-q[1],U=(W*V-B*j)/N,$=(B*C-D*V)/N,Q=Math.hypot(U,1,$),l0=[U/Q,1/Q,$/Q];return{a:q,b:_,c:R,dx:D,dz:W,ex:C,ez:j,det:N,normal:l0}});return{height(q,_){if(!(q<-146||q>-135||_<87||_>102))for(const{a:R,b:D,c:W,dx:C,dz:j,ex:N,ez:B,det:V}of z){const U=((q-R[0])*B-(_-R[2])*N)/V,$=((_-R[2])*C-(q-R[0])*j)/V;if(U>=-1e-8&&$>=-1e-8&&U+$<=1+1e-8)return(1-U-$)*R[1]+U*D[1]+$*W[1]}},draw(q){for(const{a:_,b:R,c:D,det:W,normal:C}of z){const j=N=>q.vertex(N,C,N[0],N[2]);q.tri(j(_),j(W<0?R:D),j(W<0?D:R))}}}}const zs=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],$5=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],H5=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],O5=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Sr=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Y5=$5;function Yr(t){const[o,e,n,s]=gr(t);return(c,a,f=0)=>{if(c<o-f||c>n+f||a<e-f||a>s+f)return!1;if(We(c,a,t))return!0;if(f>0){for(let d=0,u=t.length-1;d<t.length;u=d++)if(vr(c,a,...t[u],...t[d])<f)return!0}return!1}}function $i(t){const o=t.water,e=Ws.area(o.map(([s,c])=>new qe(s,c)));if(!Number.isFinite(e)||!e||o.some(([s,c],a)=>{const[f,d]=o[(a+1)%o.length],[u,p]=o[(a+2)%o.length];return f===s&&d===c||u===s&&p===c}))throw Error("Invalid water outline: "+t.id);const n=e<0?[...o].reverse():o;return{...t,water:n,wet:Yr(n),apron:Yr(t.deck)}}const ss=$i({id:"north",centre:[-176.66,20.09],water:Y5,deck:H5,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Ja=$i({id:"middle",centre:[-128.57,91.95],water:O5,deck:Sr,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),X5=ss.wet,Z5=Ja.wet;function Ga(t,o){return ss.apron(t,o)||Ja.apron(t,o)}function Hi(t){function o(n,s){t.beginPath();for(const[c,a]of n)t.lineTo(c,a);t.closePath(),t.fillStyle=s,t.fill()}function e(n,s){t.strokeStyle=s,t.lineWidth=n,t.stroke()}return{draw:o,edge:e}}function K5(t,{deck:o,water:e}){t.save();const{draw:n,edge:s}=Hi(t);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(e,"#ffff00"),s(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let c=0;c<8;c++)s(.72+c*.03,"#00000e");t.restore()}let gc;const Oi=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function Yi(){if(gc)return gc;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:n,edge:s}=Hi(o);for(const[a,f,d,u]of[[0,-189,8,ss],[1024,-141,80,Ja]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,a-f*e,-d*e),o.lineJoin="round",!a){const p=Rc.surfaces.find(v=>v.id==="north-pool-lawn");n(p.outline,"#004000");for(const v of Rc.surfaces)if(v.finish==="crazy-paving"&&v.id!=="north-pool-patio-front-paving"){v.outline&&n(v.outline,"#400000");for(const h of v.lines??[]){o.beginPath();for(const[r,l]of h)o.lineTo(r,l);s(v.width,"#400000")}}}K5(o,u),o.restore()}const c=new J1(t);return c.flipY=!1,c.generateMipmaps=!1,c.minFilter=$1,gc=c,c}const[wc,Xr]=ro.gateway.points,q1=ne(ro.lane.from,[ro.lane.to[0]-ro.lane.from[0],ro.lane.to[1]-ro.lane.from[1]]),N1=ne(wc,[Xr[0]-wc[0],Xr[1]-wc[1]]),Xi=-_t(N1,q1.ox,q1.oz)[1]/(N1.cx*q1.ax+N1.cz*q1.az),He=ne(h0(q1,Xi,0),[N1.cx,N1.cz]),Qt=ne(mo.foot,[mo.toward[0]-mo.foot[0],mo.toward[1]-mo.foot[1]]),ae=.6,po=mo.end,yo=mo.risers,{foot:xc,toward:Zr}=bn.steps,ta=ne(xc,[Zr[0]-xc[0],Zr[1]-xc[1]]),$e=ne(Ts.axis.origin,Ts.axis.along),_a={id:"elena-south",name:"Calle Elena (south)",pts:Pi.find(t=>t.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},Uo=ne(he.foot,[he.toward[0]-he.foot[0],he.toward[1]-he.foot[1]]),Zi=B5(ta,Uo),kr=15.8,f1=[-154.45,99.4],Wa=h0(Uo,kr,0),Ie=ne(f1,[Wa[0]-f1[0],Wa[1]-f1[1]]),qo=Math.hypot(Wa[0]-f1[0],Wa[1]-f1[1]),Ki={id:"eva-west",name:"Calle Eva",pts:[_a.pts[_a.pts.length-1],he.foot,h0(Uo,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Ji={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],f1],hw:.85,front:2.3,walk:[0,99],kind:2},Zo=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[ro.lane.from,ro.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},_a,Ji,Ki],Et=ne(co.frame.origin,co.frame.along),Fo=co.frame.length,$t=co.frame.halfWidth,Tt=co.level.rise,Rn=Tt+2.65,dn=.087,X1=.94,Gs=.94,p1=co.doors.map(t=>{const o=Math.max(t.along,co.level.rampLength+Gs+.26+t.width/2),e=t.width/2+.26+Gs/2;return{...t,along:o,bays:[o-e,o+e]}});function Hc(t,o,e=0){return Math.abs(o)<=$t+X1-e&&p1.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-t)<Gs/2-e))}const ca=k1.points.map(([t,o])=>_t(Et,t,o)),Te={a0:Fo,a1:(ca[0][0]+ca[1][0])/2,hw:Math.abs(ca[0][1]-ca[1][1])/2},J5={a0:-1.6},Je={a0:Te.a1,a1:Te.a1+5,hw:1.7,path:.95},Ve=ne([-170.75,68.45],[.3,.954]),Xo=1.15,Eo=7.4,xe=1.45,on=ae+2.85,Oc=[-176.66,20.09],Yc=[-128.57,91.95],Q5=-.16,ee={x0:-185,x1:-168.3,z0:10.6,z1:29.4},bo=[{id:"walk-apron",f:Et,a0:J5.a0,a1:.02,c0:-$t,c1:$t,kind:1,y:0},{id:"walkway",f:Et,a0:0,a1:Fo,c0:-$t,c1:$t,kind:2,y:Tt},{id:"walk-court",f:Et,a0:Te.a0,a1:Te.a1,c0:-Te.hw,c1:Te.hw,kind:2,y:Tt},{id:"miguel",f:Ve,a0:0,a1:Eo,c0:-xe,c1:xe,kind:2,y:ae},{id:"junction",f:ne([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Et,a0:Je.a0,a1:Je.a1-.5,c0:-.95,c1:Je.path,kind:1,y:Tt},{id:"miguel-return",f:Ie,a0:-.25,a1:qo,c0:-1.27,c1:1.27,kind:2,y:ae}];function t3(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:n,risers:s}=co.level;return o>e[0]?Math.min(1,t/n)*Tt:Tt*s.filter(c=>t>=c).length/s.length}function e3(t,o){return t<0?0:t>=he.end?.5+(ae-.5)*Math.min(1,(t-he.end)/(kr-he.end)):o>=he.across[0]&&o<=he.across[1]?.5*he.risers.filter(e=>t>=e).length/he.risers.length:.5*t/he.end}function Qi(t,o){const e=Ul(t,o);if(e!==void 0)return e;const n=Al(t,o);if(n!==void 0)return n;const s=Yl(t,o);if(s!==void 0)return s;const c=V5(t,o);if(c!==void 0)return c;const[a,f]=_t(Et,t,o);if(a>=0&&a<=Fo&&Math.abs(f)<=$t)return t3(a,f);if(Hc(a,f))return Tt+dn;if(a>Fo&&a<=Te.a1&&Math.abs(f)<=Te.hw||a>Te.a1&&a<=Je.a1+.3&&Math.abs(f)<=Je.hw+.3)return Tt;const[d,u]=_t(ta,t,o);if(d>=0&&d<=bn.steps.end&&Math.abs(u)<=bn.steps.width/2)return Dn*bn.steps.risers.filter(x=>d>=x).length/bn.steps.count;const p=Zi.height(t,o);if(p!==void 0)return p;const[v,h]=_t(Qt,t,o);if(v>0&&Math.abs(h)<2.2)return v>=po?ae:h>=mo.across[0]?ae*yo.filter(x=>v>=x).length/yo.length:ae*v/po;const[r,l]=_t(Uo,t,o);if(r>=0&&r<kr+1.1&&Math.abs(l)<1.1)return e3(r,l);const[i,m]=_t(Ie,t,o);if(i>-.5&&i<=qo&&Math.abs(m)<1.4)return ae;const[w,b]=_t(Ve,t,o);return w>-1&&w<Eo+1&&Math.abs(b)<2||as(Ji,t,o).d<2?ae:0}function as(t,o,e){let n={d:1/0,s:0,side:0},s=0;for(let c=0;c+1<t.pts.length;c++){const a=t.pts[c],f=t.pts[c+1],d=f[0]-a[0],u=f[1]-a[1],p=Math.hypot(d,u);let v=((o-a[0])*d+(e-a[1])*u)/(p*p);v=Math.max(0,Math.min(1,v));const h=a[0]+d*v,r=a[1]+u*v,l=Math.hypot(o-h,e-r);l<n.d&&(n={d:l,s:s+v*p,side:Math.sign(d*(e-a[1])-u*(o-a[0]))}),s+=p}return n}function Ao(t,o,e,n=0){const[s,c]=_t(t.f,o,e);return s>=t.a0-n&&s<=t.a1+n&&c>=t.c0-n&&c<=t.c1+n}function Me(t,o,e,n,s){return[h0(t,o,n),h0(t,e,n),h0(t,e,s),h0(t,o,s)]}function o3(t,o){const e=[];for(let n=0;n+1<t.pts.length;n++){const s=t.pts[n],c=t.pts[n+1],a=c[0]-s[0],f=c[1]-s[1],d=Math.hypot(a,f),u=a/d,p=f/d,v=-p*o,h=u*o,r=.02;if(e.push([[s[0]-u*r+v,s[1]-p*r+h],[c[0]+u*r+v,c[1]+p*r+h],[c[0]+u*r-v,c[1]+p*r-h],[s[0]-u*r-v,s[1]-p*r-h]]),n>0){const l=[];for(let i=0;i<16;i++){const m=i/16*Math.PI*2;l.push([s[0]+Math.cos(m)*o,s[1]+Math.sin(m)*o])}e.push(l)}}return e}function vo(t,o,e,n){const s=o.map(([c,a,f])=>[c,n??a-e,f]);if(s.some((c,a)=>!(c[1]<o[a][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(s[3],s[2],s[1],s[0]);for(let c=0;c<4;c++){const a=(c+1)%4;t.quad(s[c],s[a],o[a],o[c])}}function m1(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let v=1;v<=e;v++){const h=o[v-1],r=o[v];for(let l=0;l<4;l++){const i=(l+1)%4;t.quad(h[l],h[i],r[i],r[l])}}const[n,s,c,a]=o[0];t.quad(a,c,s,n);const[f,d,u,p]=o[e];t.quad(f,d,u,p)}function _s(t,o){m1(t,o.map(({left:e,right:n,base:s,top:c})=>{if(!(c>s)||e[0]===n[0]&&e[1]===n[1])throw Error("Wall needs positive height and width");return[[e[0],s,e[1]],[e[0],c,e[1]],[n[0],c,n[1]],[n[0],s,n[1]]]}))}function Xc(t,o,e,n,s,c=[]){if(!(n>e))throw Error("Wall needs positive thickness");const a=[s,...c].map((v,h)=>{const r=v[0],l=v.at(-1);l&&r[0]===l[0]&&r[1]===l[1]&&(v=v.slice(0,-1));const i=Mo(v);if(!i)throw Error("Empty wall contour");return i>0==(h===0)?v:[...v].reverse()}),f=([v,h],r)=>{const[l,i]=h0(o,v,r);return[l,h,i]},d=a.map(v=>v.map(([h,r])=>new qe(h,r))),u=Ws.triangulateShape(d[0],d.slice(1)),p=a.flat();for(const v of[-1,1]){const h=t.vertexCount,r=[o.cx*v,0,o.cz*v];for(const l of p)t.vertex(f(l,v<0?e:n),r,...l);for(const[l,i,m]of u)v>0?t.tri(h+l,h+i,h+m):t.tri(h+l,h+m,h+i)}for(const v of a)v.forEach((h,r)=>{const l=v[(r+1)%v.length];t.quad(f(h,e),f(l,e),f(l,n),f(h,n))})}const n3=()=>qt({key:"eva-mat",surface:`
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
}`}),s3=()=>qt({key:"eva-cover",surface:`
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
}`});function t2(t,o,e){const n=dt(2708),s=t(qt({key:"eva-leaf",params:{side:go},translucency:!0,surface:`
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
}`})),c=t(o.bark),a=new e0(0,1,0),f=y=>y.toArray();function d(y,A,I,E=I*.65){E=Math.max(E,.0035);const G=A.clone().sub(y).normalize(),T=G.clone().cross(Math.abs(G.y)>.96?new e0(1,0,0):a).normalize(),z=G.clone().cross(T),q=I>.036?8:3;let _=y.clone().addScaledVector(T,I),R=A.clone().addScaledVector(T,E);for(let D=1;D<=q;D++){const W=Math.PI*2*D/q,C=T.clone().multiplyScalar(Math.cos(W)).addScaledVector(z,Math.sin(W)),j=y.clone().addScaledVector(C,I),N=A.clone().addScaledVector(C,E);c.quad(f(_),f(j),f(N),f(R)),I>.024&&(c.quad(f(y),f(j),f(j),f(_)),c.quad(f(A),f(R),f(R),f(N))),_=j,R=N}}function u(y,A,I,E,G,T=0,z=n,q=1){if(I<.001)return;const _=Math.cos(A),R=Math.sin(A),D=y.clone().add(new e0(_*I,E,R*I*q)),W=y.clone().lerp(D,.49);W.y+=I*.21,s.seed=T+z();for(const C of[-1,1]){const j=W.clone().add(new e0(R*G*C,-G*.38,-_*G*C*q)),N=y.clone().lerp(D,.81).add(new e0(R*G*C*.66,I*.08,-_*G*C*q*.66));s.quadUV(f(y),f(j),f(N),f(D),[.5,0],[.5+C*.5,.48],[.5+C*.33,.81],[.5,1])}}function p(y,A,I,E=0,G=1){const T=n()*6;for(let z=0;z<I;z++){const q=A*(.51+.6*n());u(y,T+z*2.4,q,q*(n()*1.9-.96),q*(E?.43:.24),E,n,G)}}function v(y,A,I,E,G=0){const T=c.idx.length,z=s.idx.length;for(let q=0;q<E*(.55+e*.45);q++){const _=q*2.4,R=I*Math.sqrt(n()),D=y.clone().add(new e0(Math.cos(_)*R,A*(.5+n()*.51),Math.sin(_)*R));d(y,D,.009,.003);for(let W=1;W<=3;W++)p(y.clone().lerp(D,W/3),.089+I*.13,6);G&&n()<.23&&p(D,.048,7,G)}y.x>u1-I-.12&&y.x<Cn[1]+I+.12&&y.z>1&&(c.idx.length=T,s.idx.length=z)}for(const[y,A]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let I=y;I<A;I+=.14)v(new e0(I,be(I)+.05,1.31),.35+n()*.059,.137,9);for(let I=y+.51;I<A;I+=1.26+n()*.75)v(new e0(I,be(I)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[y,A]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let I=y;I<A;I+=.26)v(new e0(I,y>32?.66:be(y)+.26,y>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function h(y,A,I,E,G){const T=y.clone().add(new e0(Math.cos(A)*I,I*(.31+n()),Math.sin(A)*I));if(y.x<22?(E===3&&(T.y+=.76*I),T.z=Math.max(-1.24,Math.min(T.y<2.98?-.99:.72,T.z))):T.z=Math.max(-3.19,Math.min(-2.28,T.z)),G>.035){const z=y.clone().lerp(T,.43);z.y-=.09*I,z.x+=.11*I*Math.sin(A),d(y,z,G,G*.83),d(z,T,G*.83,G*.64)}else d(y,T,G,G*.64);if(E)for(let z=0;z<3;z++)h(T,A+z*2.1+n(),I*.66,E-1,G*.56);else{const z=y.x<22?.315:.263;for(let q=0;q<4;q++)p(y.clone().lerp(T,.25*(q+1)),z,9)}}const r=new e0(31.47,.82,-3.05),l=t(o.pot);for(let y=0;y<20;y++){const A=(I,E,G)=>[r.x+Math.cos(I*Math.PI/10)*E,G,r.z+Math.sin(I*Math.PI/10)*E];l.quad(A(y,.18,.82),A(y,.265,1.24),A(y+1,.265,1.24),A(y+1,.18,.82)),l.quad(A(y,.27,1.19),A(y,.27,1.26),A(y+1,.27,1.26),A(y+1,.27,1.19)),t(o.soil).quad(A(y,0,1.24),A(y+1,.27,1.24),A(y+1,.27,1.24),A(y,.27,1.24))}const i=new e0(31.31,2.14,-2.91);d(r,i,.042);for(let y=0;y<8;y++)h(i,y*2.4,.23+.03*y,1,.018);v(new e0(31.47,1.21,-3.05),.32,.21,14);const m=new e0(17.34,.87,-1.31),w=new e0(17.04,2.73,-1.03),b=new e0(17.37,1.63,-1.26),x=[[m,.135],[m.clone().lerp(b,.68),.111],[b,.11],[b.clone().lerp(w,.22),.099],[w,.078]];for(let y=0;y<12;y++){let A=function(I,E){const[G,T]=x[I],z=E*Math.PI/6;return f(G.clone().add(new e0(Math.cos(z)*T,0,Math.sin(z)*T)))};for(let I=1;I<x.length;I++)c.quad(A(I-1,y),A(I,y),A(I,y+1),A(I-1,y+1));c.quad(f(w),A(4,y+1),A(4,y+1),A(4,y))}for(const y of[-1,1]){const A=b.clone().lerp(w,y<0?.39:.68),I=A.clone().add(new e0(y*.24,.32,.055)),E=I.clone().add(new e0(y*.46,.43,.19));d(A,I,.069,.054),d(I,E,.057,.039),h(E,y<0?2.7:.31,.58,2,.039)}for(let y=0;y<12;y++)h(w,y*2.4,.32+n()*.2,2,.028);for(let y=0;y<6;y++)h(w,y*1.04,.73+n()*.36,3,.081);for(let y=0;y<5;y++){const A=new e0(8.97+n()*.77,.83,-2.98+n()*.5),I=A.clone().add(new e0(n()*.48-.24,1.1+n(),n()*.54-.27));d(A,I,.094,.063);for(let E=0;E<9;E++){const G=.5+y*.82+E*Math.PI+.24*n(),T=I.clone().add(new e0(Math.cos(G)*n()*.83,.32+n()*.76,Math.sin(G)*n()*.87));d(I,T,.03,.015);const z=.29+n()*.73,q=.53+n()*.91,_=.213+n()*.14;s.seed=.18+n()*.77;const R=Math.cos(G),D=Math.sin(G);for(const W of[-1,1]){let C=T,j=T.clone().add(new e0(D*.005*W,0,-R*.005*W));for(let N=1;N<=9;N++){const B=N/9,V=_*Math.pow(Math.sin(Math.PI*B),.56),U=.24*Math.sin(B*Math.PI),$=T.clone().add(new e0(R*z*B,q*B+U,D*z*B)),Q=$.clone().add(new e0(D*V*W,-V*(.35+.27*Math.sin(B*11+y)),-R*V*W)),l0=(N-1)/9;if(N===1||N===9||(E+3*y+N*2+W)%13!==0)s.quadUV(f(C),f($),f(Q),f(j),[.5,l0],[.5,B],[.5+.5*W,B],[.5+.5*W,l0]);else{const S0=j.clone().lerp(Q,.8);s.quadUV(f(C),f($),f(S0),f(j),[.5,l0],[.5,B],[.5+.5*W,B],[.5+.5*W,l0])}C=$,j=Q}}}}const k=dt(2706);function S(y){let A=y;const I=3+Math.floor(k()*5);for(let E=0;E<I;E++){const G=A.clone().add(new e0(k()*.13-.065,-.108,-.027));d(A,G,.008,.006);for(let T=0;T<6;T++){const z=.086+k()*.105;u(G,T*2.4+E,z,z*(k()-.72),z*.32,0,k)}A=G}}function M(y,A,I,E,G=1){const T=(q,_,R,D=0)=>p(q,_,R,D,G),z=y.clone().lerp(A,.68);y.x>33&&z.set(34.25,2.98,-2.12),z.x-=.16,d(y,z,.032),d(z,A,.024);for(let q=0;q<6;q++){const _=.28+.12*q,R=y.clone().lerp(z,_),D=q%2?1:-1,W=R.clone().add(new e0((.09+n()*.21)*D,.21+n()*.19,(y.z>0?-.06:.06)*G));for(let C=1;C<=3;C++){const j=R.clone().lerp(W,C/4),N=j.clone().add(new e0(D*(.06+.17*n()),n()*.29-.095,(y.z>0?-1:1)*.085*G));d(j,N,.005,.002),T(N,.165,6),E&&q>2&&n()<.42&&T(N,.065,6,E)}d(R,W,.009),T(W,.177,9),T(R,.126,6)}for(const q of[-1,1]){let _=A;for(let R=1;R<=12;R++){const D=A.clone().addScaledVector(I,R*q/12);D.y+=.13*Math.sin(R*.75)+.16*Math.sin(R*.49+y.x)-.095*n(),d(_,D,.014),D.z>3&&D.x>7.45&&D.x<14.2&&R%2===0&&S(D);for(let W=0;W<6;W++){const C=D.clone().add(new e0(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*G));d(D,C,.004),T(C,.194,8),T(D.clone().lerp(C,.49),.154,5),E&&n()<.71&&T(C,.099,9,E)}_=D}}}for(const[y,A,I]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])M(new e0(y,be(y),A),new e0(y,be(y)+2.06,A-.04),new e0(y===16.63?1.34:y===22?1.02:1.81,0,0),I);M(new e0(27.6,.94,.94),new e0(27.6,2.78,.935),new e0(.78,0,0),1,.165),M(new e0(28.87,.86,-1.22),new e0(28.68,3.68,-1.19),new e0(1.49,0,0),1),M(new e0(33.73,.66,-2.05),new e0(34.33,3.38,-.89),new e0(0,0,1.32),1),M(new e0(11.27,.77,-5.43),new e0(11.24,2.67,-4.58),new e0(0,0,1.68),1),M(new e0(24.05,.63,1.69),new e0(24.09,2.74,2.16),new e0(0,0,.94),1);for(let y=32.2;y<34.1;y+=.13){const A=new e0(y,.68,-2.03);for(let I=0;I<13;I++)u(A,I*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let y=16.58;y<20.63;y+=.3){const A=new e0(y,be(16.3)+.295,-1.13);for(let I=0;I<9;I++)u(A,I*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const y of[18.52,20.86]){const A=new e0(y,.65,4.1);d(A,A.clone().addScaledVector(a,2.54),.048);for(let I=0;I<10;I++)v(A.clone().addScaledVector(a,.236*I),.36,I>7?.12:.23,13)}const g=new e0(17.86,3.17,3.82);d(new e0(18,.65,3.82),g,.103,.082);for(let y=0;y<14;y++){const A=y*2.4,I=Math.cos(A),E=Math.sin(A);let G=g;for(let T=1;T<=17;T++){const z=T/17,q=g.clone().add(new e0(I*z*1.43,2.37*z-(1.1+y*.128)*z*z,E*z*1.43));d(G,q,.013*(1-z*.8));for(const _ of[-1,1])u(q,A+_*1.24,.38*Math.sin(Math.PI*z)+.04,-.215*z,.032);G=q}}for(const y of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])v(new e0(y,be(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const y of[5.81,7.19,18.76,20.64])for(let A=0;A<5;A++)v(new e0(y,be(y)+.05,1.47+A*.125),.25+n()*.13,.092,7)}const a3=`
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
`,[c3,ra]=l1,r3=`
  vec2 offsetMP=wp.xz-vec2(${lt($n.ox)},${lt($n.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${lt($n.ax)},${lt($n.az)})),
               dot(offsetMP,vec2(${lt($n.cx)},${lt($n.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${lt(s1.paving.along[0])} && mp.x<${lt(l1[0].a)} &&
       mp.y>=${lt(s1.paving.across[0])} && mp.y<=${lt(s1.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${l1.map(({a:t,b:o,l:e,r:n,t:s,s:c})=>`
    if(mp.x>=${lt(t)} && mp.x<${lt(o)}) bounds=mix(vec2(${lt(e)},${lt(s)}),vec2(${lt(n)},${lt(c)}),(mp.x-${lt(t)})/${lt(o-t)});`).join("")}
    bool apron=mp.x>=${lt(mc.along[0])} && mp.x<${lt(mc.along[1])} && mp.y<${lt(mc.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${lt(Bc.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${lt(ra.a)} && mp.x<${lt(ra.b)})
        right=mix(${lt(c3.s)},right,smoothstep(${lt(ra.a)},${lt(ra.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${lt(Bc.columns)}*pitch/(right-bounds.x),mp.x-${lt(l1[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function bc(t){return t.slice(1).reduce((o,[e,n],s)=>{const[c,a]=t[s];return`(${o} + ${lt(+(e-c).toFixed(4))} * westRamp(${lt(a)},${lt(n)},p.y))`},lt(t[0][0]))}const V1=K1.terraces.find(t=>t.id==="north-pool-west-terrace").outline.slice(0,10),e2=Rc.surfaces.find(t=>t.id==="north-pool-lawn-path"),i3=e2.lines[0].slice(7,17),yc=V1.slice(1).map(([t,o],e)=>{const n=t-V1[e][0],s=o-V1[e][1],c=Math.hypot(n,s);return[-s/c,n/c]}),l3=V1.map(([t,o],e)=>{const[n,s]=yc[Math.max(0,e-1)],[c,a]=yc[Math.min(e,yc.length-1)],f=e2.width/(1+n*c+s*a);return[t+f*(n+c),o+f*(s+a)]}),h3=new Go(Et.ox,Et.oz,Et.ax,Et.az),o2=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Kr(t=new Gt(1,1,1),o="stucco"){return qt({key:o,uniforms:{uTint:{value:t},uWalkF:{value:h3}},surface:o2+`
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
}`})}const n2=`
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
`;function f3(){const{risers:t,stepAcross:o}=co.level;return qt({key:"painted",surface:o2+n2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${lt(Qt.ax)},${lt(Qt.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${lt(Qt.ox)},${lt(Qt.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${lt(yo[0])} : (course < 1.5 ? ${lt(yo[1])} : ${lt(yo[2])});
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
  vec2 axis = vec2(${lt(Et.ax)},${lt(Et.az)});
  vec2 rel = wp.xz - vec2(${lt(Et.ox)},${lt(Et.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${lt(t[1]-t[0])};
  float rise = ${lt(Tt/t.length)};
  float indexStep = floor((along - ${lt(t[0])}) / pitch + .5);
  float lip = along - (${lt(t[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${lt(t.length)}
      && across > ${lt(o[0])} && across < ${lt(o[1])}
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
}`})}const s2=`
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
`;function d3(t){const o=io.hatches.find(c=>c.id==="np-east-deck-hatch"),n=ss.ladders.flatMap(([c,a])=>[c,a]).map(c=>`vec2(${c.map(lt).join(",")})`).join(","),s=te.degToRad(o.turn);return qt({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:Yi()}},surface:s2+_i+wr+`
uniform vec4 uLaneA[${De.segments}]; uniform vec4 uLaneB[${De.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${De.rectangles}]; uniform vec4 uRectB[${De.rectangles}]; uniform vec4 uRectC[${De.rectangles}];
uniform vec4 uMatA[${De.mats}];
${Oi}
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${lt(Et.ox)},${lt(Et.oz)})) < 0.01;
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
    float wallX = ${bc(V1)};
    float pathX = ${bc(i3)};
    float vergeX = ${bc(l3)};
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
    kind=eva.x<${lt(pe.ramp.end)} && eva.y>=${lt(pe.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${lt(pe.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${lt(To.miguelInset)};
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
    float pitch = upperEva ? ${lt(pe.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${lt(To.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${lt(To.aggregate)} : 0.115;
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
      vec2 q = p-vec2(${o.at.map(lt).join(",")});
      vec2 cs = vec2(${lt(Math.cos(s))},${lt(Math.sin(s))});
      vec2 d = abs(mat2(cs,vec2(-cs.y,cs.x))*q)-.5*vec2(${o.size.map(lt).join(",")});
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
  ${a3}
  ${r3}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function u3(t="terracotta"){return qt({key:t,surface:s2+`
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
}`})}function p3(){return qt({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function m3(){return qt({key:"roof",surface:`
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
}`})}function ia(t=new Gt(.28,.14,.07),o="timber"){return qt({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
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
    float bottom = ${lt(Tt+dn)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function Zc(t,o){return qt({key:o,uniforms:{uIron:{value:t}},surface:`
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
}`})}function v3(){return qt({key:"glass",physical:!0,surface:`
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
}`})}function g3(){const t=qt({key:"awning",surface:`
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
}`});return t.side=go,t}function Mc(t="leaves",o=.55){const e=qt({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return e.side=go,e}function Ra(t=new Gt(.2,.15,.11),o="bark"){return qt({key:o,uniforms:{uBark:{value:t}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function w3(){return qt({key:"pot",surface:`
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
}`})}function ja(t=null,o=new Gt(.78,.78,.74),e="ceramic"){return qt({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function x3(){return qt({key:"coping",surface:`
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
}`})}function b3(){return qt({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function y3(){return qt({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function M3(){return qt({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function S3({centre:t,depths:o,steps:e}){return qt({key:"water",uniforms:{uBasin:{value:new Go(...t,...o)},uFlight:{value:e?new Go(...e.start,...e.forward):new Go},uBend:{value:new e0(...(e==null?void 0:e.bend)??[0,0],e!=null&&e.bend?2:e?1:0)}},physical:!0,surface:`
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
}`})}function k3(){return qt({key:"pooltile",physical:!0,surface:`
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
}`})}function Jr(t=6){return qt({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function z3(){const t=qt({key:"lanternpane",transparent:!0,surface:`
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
}`});return t.transparent=!0,t.depthWrite=!1,t.side=go,t}function Ls(t,o){return qt({key:o,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function P3(){return qt({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${lt(Et.ox)},${lt(Et.oz)});
  vec2 axis = vec2(${lt(Et.ax)},${lt(Et.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${lt(p1.find(t=>t.side>0).bays[1])}
                          : ${lt(p1.find(t=>t.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${lt($t+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${lt(Tt+dn+.019)}) < .002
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
}`})}function A3(){return qt({key:"soilmound",surface:`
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
}`})}function I3(t,o,e){const n=t.painted,s=t.ironBlack,c=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(s,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),m1(o(n),Array.from({length:25},(p,v)=>{const h=-5.22+v*.052,r=2.98-.4*(h+4.6)**2;return[[11.72,2.69,h],[11.72,r,h],[11.36,r,h],[11.36,2.69,h]]}));for(let p=0;p<12;p++){const v=-5.074+p*.079;e(c,11.51,11.55,v,v+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const p of[-5.66,-3.39]){e(n,11.65,11.78,p-.63,p+.63,4,5.92),e(c,11.63,11.66,p-.5,p+.5,4.1,5.72);for(let v=0;v<24;v++)e(c,11.592,11.633,p-.48,p+.48,4.11+v*.066,4.161+v*.066);e(n,11.55,11.79,p-.66,p+.66,5.73,5.85)}function a(p,v,h,r,l,i,m){const w=p-h/2,b=p+h/2,x=(M,g,y,A,I,E,G)=>e(M,g,y,v+(i>0?A:-I),v+(i>0?I:-A),r+E,r+G),k=m==="gate";k||x(t.glass,w,b,0,.035,0,l);for(const M of[w-.06,b])x(n,M,M+.06,-.012,k?.11:.122,-.04,l+.065);if(x(n,w-.09,b+.09,0,.11,l,l+.085),x(t.terracotta,w-.08,b+.08,0,.14,-.04,0),m==="grille"){for(let M=w;M<=b;M+=.106)x(s,M,M+.016,.118,.134,0,l);for(const M of[0,.19,l*.53,l-.18,l-.025])x(s,w,b,.104,.126,M,M+.024);for(const M of[w,b-.032])x(s,M,M+.032,.035,.14,0,l);x(c,p-.024,p+.024,.034,.06,0,l);return}const S=Math.ceil(h/.088);for(let M=0;M<S;M++){const g=w+M*h/S;x(M%5===1?t.timberBench:c,g,g+h/S-.003,.034,.063,.01,l)}for(const M of[w,p-.024,b-.048])x(c,M,M+.048,.06,.081,0,l);if(k){for(const M of[.01,l-.13])x(c,w,b,.064,.085,M,M+.112);x(t.brass,b-.14,b-.084,.064,.108,.89,1.04),x(t.steel,b-.22,b-.085,.106,.135,.96,.985)}else for(let M=.07;M<l-.06;M+=.06)x(c,w+.04,b-.04,.061,.09,M,M+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[p,v,h]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(p,v,h,1.58,1.55,1,"grille");for(const[p,v,h]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(p,v,h,4.19,1.56,1,"shutter");for(const[p,v]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(p,v,1.38,4.05,1.63,-1,"shutter");for(const[p,v,h]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(n,p,v,h-.22,h+.108,6.18,6.36),e(n,p,v,h-.16,h+.045,6.36,6.47);e(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const p of[11.87,12.91])e(c,p,p+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const p of[29.55,31.97]){const v=p<31;e(n,v?p-.03:32,v?29.68:32.18,-1.9,-1.635,.32,1.15),e(n,v?p:32,v?29.68:p+.17,-1.86,-1.67,1.15,3.2),e(n,p-.03,p+.2,-1.9,-1.64,1.57,1.606)}m1(o(n),Array.from({length:43},(p,v)=>{const h=Math.cos(Math.PI*(1-v/42)),r=30.845+1.155*h,l=3.12-.63*(1-Math.sqrt(1-h*h));return[[r,l,-2.08],[r,3.15,-2.08],[r,3.15,-1.765],[r,l,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(n,27.19,28,.832,.875,.42,.998);for(const p of[27.19,27.94])e(n,p,p+.06,.875,1.035,.42,.998);for(const[p,v]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(n,p,v,.947,1.08,.41,.91),e(n,p,v,.932,1.08,.91,.938);e(n,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(s,31.95,32.02,-1.88,-1.21,2.95,3.006),e(s,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const p of[31.86,32.056])for(const v of[-1.44,-1.226])e(s,p,p+.02,v,v+.02,2.58,2.89);const f=Zc(new Gt(.19,.082,.054),"eva-oxide");f.name="oxidised-iron";const d=s3();d.name="cast-lid";const u=o(d);for(let p=0;p<48;p++){let v=function(l,i){const m=29.99+Math.cos(l)*.192;return[m,be(m)+i,-.63+Math.sin(l)*.192]};const h=p*Math.PI/24,r=(p+1)*Math.PI/24;for(const l of[1,-1]){const i=l>0?.004:-.01,m=[0,l,0],w=u.vertex([29.99,be(29.99)+i,-.63],m,0,0),b=x=>u.vertex(v(x,i),m,.192*Math.cos(x),.192*Math.sin(x));u.tri(w,b(l>0?r:h),b(l>0?h:r))}u.quad(v(h,-.01),v(h,.004),v(r,.004),v(r,-.01))}for(const[p,v,h]of[[0,9.79,-1.06],[0,u1,1.06],[Cn[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let r=p;r<v;r+=.54){const l=Math.min(v,r+.54);e(n,r,l,h-.06,h+.06,.21,be(r)+.114),e(n,r,l,h-.049,h+.049,be(r)+.112,be(r)+.124)}for(const p of[.45,26.08]){const v=be(p);for(let h=0;h<57;h++)e(f,p-.055,p+.055,-1+h*.035,-.982+h*.035,v-.004,v+.007);for(const h of[p-.066,p+.055])e(f,h,h+.011,-1,1,v-.008,v+.008)}for(const[p,v,h]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const r=be(p)+(p<4?.075:.007);e(f,p-h/2,p+h/2,v-h*.42,v+h*.42,r-.03,r),e(f,p-h*.46,p+h*.46,v-h*.38,v+h*.38,r,r+.004);for(let l=-5;l<=5;l++){const i=p+l*h*.075;e(f,i-.004,i+.004,v-h*.34,v+h*.34,r+.004,r+.006)}}for(const[p,v]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const h=be(p),r=p===1.8?2.83:.61;if(e(t.ironGreen,p-.065,p+.065,v-.065,v+.065,h,h+r),e(t.lanternPane,p-.11,p+.11,v-.11,v+.11,h+r-.16,h+r+.042),e(s,p-.133,p+.133,v-.133,v+.133,h+r+.04,h+r+.086),r>1){for(let l=0;l<9;l++){const i=.18-.017*l;e(s,p-i,p+i,v-i,v+i,h+r+.086+l*.02,h+r+.106+l*.02)}e(t.steel,p-.16,p+.16,v-.02,v+.086,h+2.28,h+2.39)}}}const a2=()=>qt({key:"eva-pressed-clay",surface:zl+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${lt(pe.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${lt(pe.face.porch)};
  bool tread=face==${lt(pe.face.tread)};
  float approach=smoothstep(${lt(pe.blendStart)},${lt(pe.end)},uv.x);
  float pitch=(porch||tread)?${lt(pe.porch.pitch)}:${lt(pe.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${lt(pe.porch.halfJoint)}:mix(${lt(pe.clay.halfJoint)},${lt(pe.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${lt(pe.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),c2=()=>qt({key:"eva-lime",surface:`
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
}`}),zr=()=>qt({key:"eva-earth",surface:`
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
}`});function T3(t,o=1,e=!0){const n=new lo;n.name="W2",n.position.set(Ye.ox,0,Ye.oz),n.rotation.y=Math.atan2(-Ye.az,Ye.ax);const s=a2(),c=c2(),a=zr(),f=new Map;function d(g){return f.has(g)||f.set(g,new jt),f.get(g)}function u(g,y,A,I,E,G,T){d(g).box(y,G,I,A,T,E)}function p(g,y,A,I,E,G=0,T=!1){const z=[y,...I1.filter(_=>_>y&&_<A),A];function q(_,R){return[_,be(_)+G,R+(T?jo(_):0)]}for(let _=1;_<z.length;_++){const R=z[_-1],D=z[_];d(g).quadUV(q(R,I),q(R,E),q(D,E),q(D,I),[R,I],[R,E],[D,E],[D,I])}}let v=0;for(const g of pe.drains)p(s,v,g-pe.drainHalfWidth,-1,1),p(t.ironBlack,g-pe.drainHalfWidth,g+pe.drainHalfWidth,-1,1),v=g+pe.drainHalfWidth;p(s,v,Ne,-1,1,0,!0);const h=g=>{const[y,A]=_t(Ye,...h0(Uo,pe.ramp.end,-g));return[y,.5,A]};d(s).quadUV([Ne,be(Ne),jo(Ne)-1],[Ne,be(Ne),jo(Ne)+1],h(1.05),h(-1.05),[Ne,-1],[Ne,1],[Ne+pe.gate-pe.ramp.end,1.05],[Ne+pe.gate-pe.ramp.end,-1.05]),p(t.lawn,0,9.9,-6,-1,.07);for(const[g,y,A]of[[0,u1,3.6],[Cn[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])p(a,g,y,1,A,.06);for(const[g,y,A]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){p(s,g,y,1,A);for(const I of[g-.11,y])u(c,I,I+.11,1.1,A,.25,be(I)+.115)}p(s,20.78,23.61,-1.5,-1),p(s,11.45,16.3,-1.82,-1),p(s,9.9,11.45,-5.15,-1),u(c,9.79,9.9,-6,-1,.26,be(9.9)+.12),p(a,9.9,11.45,-6,-5.15,.06),u(c,9.9,11.45,-5.25,-5.15,.26,.918),p(s,24.24,29.5,1,1.24),u(c,24.32,28.55,1.21,3.24,.3,.67);function r(g,y,A,I,E=2){u(c,g,y,A,I,0,be((g+y)/2)+E)}r(2.9,3.12,3.6,10.1);for(const g of[6.5,10.84,15.19])r(g,g+.19,3.71,10.4,1.86);r(2.9,6.025,3.49,3.71),r(6.975,15.19,3.49,3.71),r(15.19,15.41,3.6,4.72),r(15.19,18.9,4.51,4.73),r(20.5,24.25,4.51,4.73),u(t.timber,6.025,6.975,3.58,3.67,.73,2.69),u(t.timber,18.9,20.5,4.54,4.65,.6,2.68),r(11.66,11.86,-6.35,-1.801,5.7),r(11.45,11.69,-6.2,-5.075),r(11.45,11.69,-4.125,-1.78),u(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),r(11.69,11.92,-3.52,-1.8,5.68),r(12.94,16.3,-3.52,-1.8,5.68),u(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),u(c,11.92,12.94,-3.52,-1.8,2.91,6.45),u(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),r(16.3,20.78,-3.51,-1.5,5.65),r(23.61,29.54,-3.51,-1.49,5.72),u(c,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[g,y]of[[16.3,20.78],[23.61,29.54]]){u(t.painted,g,y,-1.5,-1,0,be(g)+.29);const I=be(g)+.29;u(a,g+.066,y-.066,-1.5+.01,-1.078,I,I+.022),u(c,g,y,-1.078,-.992,I,I+.067);for(const E of[g,y-.066])u(c,E,E+.066,-1.5,-1.078,I,I+.067)}r(29.54,29.68,-3.51,-1.8,5.77),r(32,34.2,-3.51,-2.27,5.77),u(c,29.68,32,-3.51,-1.8,3.13,6.31);function l(g,y,A,I,E,G,T=pe.face.tread){const z=d(t.terracotta),q=[[g,G,A],[g,G,I],[y,G,I],[y,G,A]],_=q.map(([D,,W])=>[D,E,W]);z.quad(_[3],_[2],_[1],_[0]);for(let D=0;D<4;D++){const W=(D+1)%4;z.quad(_[D],_[W],q[W],q[D])}const R=d(s);R.seed=T,R.quadUV([g,G,A],[g,G,I],[y,G,I],[y,G,A],[g,A],[g,I],[y,I],[y,A]),R.seed=pe.face.lane}l(29.68,32,-3.51,-1.8,.3,.82,pe.face.porch),u(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),u(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),l(29.68,30.82,-1.57,-1.235,.68,.696),l(29.68,30.82,-1.8,-1.56,.804,.82);const i=(g,y)=>[g,be(g)+y,jo(g)-1],m=(g,y)=>[[30.82,y,-1.8],i(30.82,g),i(32,g),[32,y,-1.8]];vo(d(t.painted),m(0,.805),0,.32);const w=n3();w.name="porch-mat",vo(d(w),m(.015,.82),.015);for(const[g,y,A]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const I=(G,T)=>[G,be(G),T],E=G=>jo(G)-1;d(s).quadUV(I(g,A),I(g,E(g)),I(y,E(y)),I(y,A),[g,A-jo(g)],[g,-1],[y,-1],[y,A-jo(y)])}function b(g,y,A,I,E,G){const T=(z,q)=>[z,be(z)+E,q];vo(d(G),[T(g,I),T(g,jo(g)-1-A),T(y,jo(y)-1-A),T(y,I)],0,.25)}const x=34.18,k=(g,y)=>[g,be(g)+.19,y];b(32.08,x-.08,0,-2.27,.17,c),vo(d(a),[k(32.08,-2.27),k(32.08,jo(32.08)-1.081),k(x-.08,jo(x-.08)-1.081),k(x-.08,-2.27)],.02);for(const g of[32,x-.08])b(g,g+.08,0,-2.27,.24,c);const S=(g,y)=>[g,be(g)+.24,jo(g)-1-y];vo(d(c),[S(32.08,.081),S(32.08,0),S(x-.08,0),S(x-.08,.081)],.07),b(x,Ne,0,-1.96,.17,c),r(34.18,Ne,-2.32,-1.91,2.27);const M=Ne-32.94;d(c).obox(32.94+M/2,.85,.985,-.1724,M*1.024,1,0,2.78),p(s,29.5,Ne,1,1.5,0,!0),r(24.24,25.01,1.04,1.23,2.08),r(26.02,28.65,1.04,1.23,2.08),r(24.24,24.44,1.23,3.43,2.08),r(24.24,28.65,3.14,3.43,5.68),u(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),m1(d(t.painted),Array.from({length:31},(g,y)=>{const A=24.82+y*.047,I=2.91-.31*(A-25.5)**2;return[[A,2.66,.98],[A,I,.98],[A,I,1.32],[A,2.66,1.32]]}));for(const g of[24.9,26.02])u(c,g,g+.11,.986,1.31,.32,2.69);for(const[g,y]of[[24.24,24.9],[26.13,28.42]])u(c,g,y,1.006,1.262,2.61,2.716);u(c,24.207,24.47,1.262,3.19,2.61,2.716),r(29.84,32.04,.99,3.43,5.68),u(c,28.65,29.84,1.04,3.42,3.01,6.26),u(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),u(t.painted,28.65,29.84,.93,1.96,.45,.71),u(t.painted,28.65,29.84,1.22,1.96,.71,.87),u(c,28.42,28.65,1.04,3.43,.42,6.26),u(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),u(c,32.04,32.94,.46,3.42,2.7,6.26),u(t.terracotta,32.04,32.94,.43,.66,.4,.57),u(c,31.91,32.04,.46,1.02,.31,6.26),u(c,32.94,33.05,.44,1.03,.31,6.26),l(28.65,29.84,.918,1.23,.71,.725),l(28.65,29.84,1.216,1.96,.87,.885),I3(t,d,u),e&&t2(d,t,o);for(const[g,y]of f){const A=new Kt(y.build(),g);A.name=g===s?"W2-clay":g===c?"W2-lime":g===a?"W2-earth":"W2-"+(Object.keys(t).find(I=>t[I]===g)??(g.name||"leaves")),A.castShadow=A.receiveShadow=!0,n.add(A)}return n}function q3(t,o){const e=new lo;e.name="W2-planting",e.position.set(Ye.ox,0,Ye.oz),e.rotation.y=Math.atan2(-Ye.az,Ye.ax);const n=new Map;t2(a=>(n.has(a)||n.set(a,new jt),n.get(a)),t,o);const s=new Set(Object.values(t)),c=Array.from(n,([a,f])=>{const d=new Kt(f.build(),a);return d.name="W2-"+(Object.keys(t).find(u=>t[u]===a)??"leaves"),d.castShadow=d.receiveShadow=!0,e.add(d),d});return n.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const a of c)a.geometry.dispose(),s.has(a.material)||a.material.dispose()},e}function Sc(t,o,e,n,s,c=s*.86){const[a,f]=h0(o,e,n);return{id:t,x:a,z:f,angle:Math.atan2(o.az,o.ax),along:s,across:c}}const{along:la,across:ha}=co.pebbleMat,r2={id:"B0",lanes:Zo,rectangles:bo,mats:[Sc("walkway",Et,(la[0]+la[1])/2,(ha[0]+ha[1])/2,(la[1]-la[0])/2,(ha[1]-ha[0])/2),Sc("inner",Ie,4.85,0,.76),Sc("miguel",Ve,4.9,0,.8)]};function kc(t){return{value:new Go(t.ox,t.oz,t.ax,t.az)}}function E3(t){const o=S5(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:kc(Uo),uSouth:kc($e),uGateway:kc(He),uDeck:{value:new Go(ee.x0,ee.x1,ee.z0,ee.z1)}}}function vs(t,o){const e=t.map(s=>s[0]),n=t.map(s=>s[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function i2(t){return vs(t.flatMap(({x0:o,x1:e,z0:n,z1:s})=>[[o,n],[e,s]]),0)}const Vn={cervantes:xr(0),west:ie(2,0),eva:yn(0),east:yn(Ne),south:Wn(0,0),alberto:ie(t1,0)},ys=[{id:"B0",bounds:T1,joins:["cervantes","east","south","alberto"],surface:r2},{id:"E1",bounds:vs([Vn.alberto,ie(i1,0)],6),joins:["alberto"]},{id:"W1",bounds:vs([Vn.west,Vn.cervantes,ie(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:vs([bs(-2,-2),bs(-2,10.5),bs(53,-2),bs(53,10.5),Vn.west,Vn.eva],3),joins:["west","eva"]},{id:"W2",bounds:vs([Vn.eva,Vn.east],4),joins:["eva","east"]},{id:"MP2",bounds:vs(l1.flatMap(({a:t,b:o,l:e,r:n,t:s,s:c})=>[Wn(t,e),Wn(t,s),Wn(o,n),Wn(o,c)]),4),joins:["south"]}],E1=i2(ys.map(t=>t.bounds)),D3={x0:-245,x1:-75,z0:-35,z1:135},l2=i2([D3,t5,vs([[E1.x0,E1.z0],[E1.x1,E1.z1]],12)]),G3=ys.flatMap(t=>t.surface?[t.surface]:[]);function _3(t,o,e){const n=[{id:"W1",build:()=>N5(o,e)},{id:"W2",build:()=>q3(o,e)}],s=new Set(ys.map(a=>a.id));if(s.size!==ys.length)throw Error("Duplicate section ID");for(const[a,[f,d]]of Object.entries(Vn)){const u=ys.filter(p=>p.joins.includes(a));if(u.length!==2||u.some(({bounds:p})=>f<p.x0||f>p.x1||d<p.z0||d>p.z1))throw Error("Unpaired or uncovered join "+a)}const c=n.map(({id:a,build:f})=>{if(!s.delete(a))throw Error("Unknown or duplicate garden "+a);const d=ys.find(h=>h.id===a).bounds;let u;function p(){u==null||u.userData.dispose(),u=void 0}function v(h,r,l){const i=Math.hypot(Math.max(0,d.x0-h,h-d.x1),Math.max(0,d.z0-r,r-d.z1));if(!u&&i<=26)u=f(),t.add(u),u.updateWorldMatrix(!0,!0);else if(u&&i>(l?26:32))p();else return!1;return!0}return{update:v,release:p}});return{update(a,f,d=!1){let u=!1;for(const p of c)p.update(a,f,d)&&(u=!0);return u},dispose(){for(const a of c)a.release()}}}function W3(){const t=Tr.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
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
	}`,e)+3;Tr.shadowmap_pars_fragment=t.slice(0,e)+o+t.slice(e+16,n)+`
#endif
`+t.slice(n)}function R3(t,o,e,n){const s=n??E1,c=n??l2,a=new e0((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);t.target.position.copy(a),t.target.updateMatrixWorld();const f=a.clone().addScaledVector(o,200);t.position.copy(f),t.updateMatrixWorld();const d=t.shadow.camera;d.position.copy(f),d.lookAt(a),d.updateMatrixWorld(!0);const u=d.matrixWorldInverse.copy(d.matrixWorld).invert(),p=n?[n]:ys.map(A=>A.bounds);let v=1/0,h=-1/0,r=1/0,l=-1/0;const i=new e0;for(const A of p)for(const I of[A.x0-3,A.x1+3])for(const E of[A.z0-3,A.z1+3])for(const G of[n?-4:-.5,8])i.set(I,G,E).applyMatrix4(u),v=Math.min(v,i.x),h=Math.max(h,i.x),r=Math.min(r,i.y),l=Math.max(l,i.y);let m=1/0,w=-1/0;for(const A of[c.x0,c.x1])for(const I of[c.z0,c.z1])for(const E of[n?-4:-1,14])i.set(A,E,I).applyMatrix4(u),m=Math.min(m,-i.z),w=Math.max(w,-i.z);d.left=v,d.right=h,d.bottom=r,d.top=l,d.near=Math.max(.5,m-5),d.far=w+5,d.updateProjectionMatrix();const b=h-v,x=l-r,k=e/Math.max(b,x),S=Math.min(e,Math.max(256,Math.ceil(b*k/64)*64)),M=Math.min(e,Math.max(256,Math.ceil(x*k/64)*64));t.shadow.mapSize.set(S,M),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const g=d.far-d.near,y=Math.max(b,x)/e;return t.shadow.bias=-.05/g,t.shadow.normalBias=y*2.6,t.shadow.radius=1,Xt.uPcss.value.set(g,y,2*Math.tan(.265*Math.PI/180),14),{range:g,texelM:y}}const Qr="villacana-pilot-settings-v2";class ti{constructor(o={}){mt(this,"value");mt(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(Qr)??"{}")}catch{}this.value={...Ur,...e,...o},this.value.quality in Xn||(this.value.quality=Ur.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(Qr,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function j3(){const{scene:t}=await new L2().loadAsync(bl("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(Jn.x,Jn.soil-.012,Jn.z),t.rotation.y=Jn.turn*Math.PI/180,t.traverse(o=>{var s;if(!(o instanceof Kt))return;const e=o.material,n=e.name==="banana-leaf";o.material=qt({key:e.name,params:{side:go,map:e.map,alphaTest:e.alphaTest},translucency:n,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(s=e.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var c;return(c=e.emissiveMap)==null?void 0:c.dispose()}),e.dispose()}),t}const Qa=K1.terraces.find(t=>t.id==="north-pool-north-patios"),ea=K1.terraces.find(t=>t.id==="north-pool-west-terrace"),so=ea.rise,ei=ea.outline,fa=ea.planting,v1=Qa.rise,C3=Qa.planting;function h2({outline:t,openings:o,rise:e,edges:n}){return n.map(({kind:s},c)=>{const a=t[c],f=t[(c+1)%t.length],d=Math.hypot(f[0]-a[0],f[1]-a[1]),u=(f[0]-a[0])/d,p=(f[1]-a[1])/d,v=(l,i=0)=>[a[0]+u*l+p*i,a[1]+p*l-u*i],h=o.find(l=>l.edge===c),r=h?[[0,h.at],[h.at+h.width,d]]:[[0,d]];return{kind:s,point:v,dx:u,dz:p,len:d,solid:r,cut:h,rise:e}})}const f2=h2(Qa),Tn=h2(ea);function L3(t,o){const e=[],{thickness:n,coping:s}=ea.face;for(const{point:c,kind:a,dx:f,dz:d,len:u,cut:p,rise:v}of Tn){const h=(E,G,T,z,q,_,R)=>{const[D,W]=c((G+T)/2,(z+q)/2);E.obox(D,W,f,d,T-G,q-z,_,R)};if(!p){if(e.push(c(0)),a==="house")continue;h(t.stucco,-.04,u+.04,0,n,-.06,v-.005),a==="face"&&h(t.painted,-.04,u+.04,-s.overhang,n,v-.005,v+s.height);continue}const{stair:r,width:l}=p,i=v/r.risers,m=(r.risers-1)*r.tread;e.push(c(0),c(0,m),c(l,m),c(l));for(const E of[-n,l])h(t.stucco,E,E+n,0,m,-.06,v-.005),h(t.painted,E,E+n,0,m,v-.005,v+s.height);const w=(E,G,T)=>{const[z,q]=c(E,G);return[z,T,q]};for(let E=0;E<r.risers;E++){const G=E*r.tread,T=E*i,z=E===r.risers-1;h(t.terra,0,l,G,z?G+.04:m,T,T+i-(z?.004:0));const q=Math.round(l/(i*.8));o.quadUV(w(0,G-.002,T),w(l,G-.002,T),w(l,G-.002,T+i),w(0,G-.002,T+i),[0,0],[q,0],[q,1],[0,1])}const b=l-.08,x=.12,k=m+.35,S=E=>i+.9+(v-i)*(E-x)/(k-x);for(const E of[x,m/2,k]){const G=i*Math.min(r.risers,1+Math.floor(E/r.tread));h(t.ironB,b-.02,b+.02,E-.02,E+.02,G-.004,S(E)),h(t.ironB,b-.049,b+.049,E-.05,E+.05,G-.003,G+.012),h(t.ironB,b-.031,b+.031,E-.031,E+.031,G+.011,G+.037),h(t.ironB,b-.025,b+.025,E-.025,E+.025,S(E)-.067,S(E)-.036)}const M=t.ironB,g=.0225,y=E=>[w(b-g,E,S(E)-g),w(b+g,E,S(E)-g),w(b+g,E,S(E)+g),w(b-g,E,S(E)+g)],A=y(x-g),I=y(k+g);M.quad(...A),M.quad(I[3],I[2],I[1],I[0]);for(let E=0;E<4;E++){const G=(E+1)%4;M.quad(A[E],I[E],I[G],A[G])}}o.horizontal(e,so),V3(t,so,o)}function F3(t){const o=new jt,e=[],{thickness:n,coping:s}=Qa.face,c=v1;for(const{kind:a,point:f,dx:d,dz:u,solid:p,cut:v}of f2){const h=(x,k,S,M,g,y,A)=>{const[I,E]=f((k+S)/2,(M+g)/2);x.obox(I,E,d,u,S-k,g-M,y,A)};if(e.push(f(0)),a==="house")continue;for(const[x,k]of p){const S=x===0?x-.02:x,M=v&&x===0?k:k+.02;h(t.stucco,S,M,0,n,-.06,c-.005),a==="face"&&h(t.painted,S,M,-s.overhang,n,c-.005,c+s.height)}if(!v)continue;const{at:r,width:l,stair:i}=v,m=r+l,w=i.tread,b=c/i.risers;e.push(f(r),f(r,w),f(m,w),f(m)),h(t.stucco,r,m,0,w,-.06,b-.004),h(t.stucco,r,m,w,w+.04,b-.006,c-.004),o.horizontal([f(r),f(r,w),f(m,w),f(m)],b);for(const x of[0,w]){const k=x===0?b:c;h(t.painted,r,m,x-.004,x+.052,k-.018,k+.006)}for(const x of[r-n,m])h(t.stucco,x,x+n,n-.002,w,-.06,c-.005),h(t.painted,x,x+n,n,w,c-.005,c+s.height)}return o.horizontal(e,c),L3(t,o),o}const d2=[0,.2,.7,.7],u2=[.86,.2,1,.9],p2=[0,0,.7,.7];function zc(t,o,e){const{at:n,turn:s=0}=io.furniture.find(r=>r.id===t),c=t==="nw-terrace-bistro"?".2,.205":".205,.2",a=s*Math.PI/180,f=Math.cos(a),d=Math.sin(a),[u,p,v,h]=o;return`{
    vec2 q=mat2(${f},${d},${-d},${f})*(wp.xz-vec2(${n.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${u},${p}),vec2(${v/2-.048},${h/2-.048}),.0205,.755);
      ${e.map(([r,l])=>`contact*=footprint(q-vec2(${r},${l}),vec2(${c}),.015,.455);`).join(`
`)}
    }
  }`}function Pc(t,o){const{at:e,turn:n=0}=io.furniture.find(f=>f.id===t),s=n*Math.PI/180,c=Math.cos(s),a=Math.sin(s);return`{
    vec2 q=mat2(${c},${a},${-a},${c})*(wp.xz-vec2(${e.join(",")}));
    ${o}
  }`}function N3(){return qt({key:"north-patio-stone",surface:wr+`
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
  if(wn.y>.99 && abs(wp.y-${v1.toFixed(3)})<.001) {
    float root=length(wp.xz-vec2(-175.35,7.));
    float contact=.38+.62*smoothstep(.19,.38,root);
    ${Pc("np-patio-parasol",`
      float edge=length(max(abs(q)-.21,vec2(0.)));
      contact*=.40+.60*smoothstep(.0,.084,edge);`)}
    ${Pc("np-patio-armchair",`
      contact*=footprint(q,vec2(.21),.015,.46);`)}
    ${Pc("np-patio-dining-a",`
      if(dot(q,q)<3.24) {
        contact*=footprint(q,vec2(.84,.39),.02,.755);
        // Symmetric rows, three seats per side at 0.55 m centres.
        vec2 seat=abs(q)-vec2(.0,.75);
        contact*=footprint(seat,vec2(.21),.015,.46);
        contact*=footprint(seat-vec2(.55,0.),vec2(.21),.015,.46);
      }`)}
    s.ao*=contact;
  }
  if(wn.y>.99 && abs(wp.y-${so.toFixed(3)})<.001) {
    float contact=1.;
    ${zc("nw-terrace-table",d2,[[0,-.42]])}
    ${zc("nw-terrace-dining",u2,[[.61,-.55],[1.11,-.55],[.61,.95],[1.11,.95]])}
    ${zc("nw-terrace-bistro",p2,[[-.62,0],[.62,0]])}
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
}`})}function V3(t,o,e){const n=t.painted;function s(l){const{at:i,turn:m=0}=io.furniture.find(g=>g.id===l),w=m*Math.PI/180,b=Math.cos(w),x=Math.sin(w);function k(g,y,A,I,E,G){const T=i[0]+b*g+x*y,z=i[1]-x*g+b*y;if(n.obox(T,z,b,-x,A,I,o+E,o+G),E>0){const q=(_,R)=>[T+(_*b*A+R*x*I)/2,o+E,z+(R*b*I-_*x*A)/2];n.quad(q(-1,-1),q(1,-1),q(1,1),q(-1,1))}}function S(g,y,A,I){for(const T of[-1,1]){for(const z of[-1,1])k(g+T*(A/2-.048),y+z*(I/2-.048),.041,.041,0,.728);k(g,y+T*(I/2-.048),A-.112,.032,.667,.725),k(g+T*(A/2-.048),y,.032,I-.112,.667,.725)}const E=8,G=(A-.06)/E;for(const T of[-1,1])k(g+T*(A/2-.015),y,.03,I,.725,.755),k(g,y+T*(I/2-.015),A-.06,.03,.725,.755);for(let T=0;T<E;T++)k(g+(T-3.5)*G,y,G-.004,I-.06,.726,.754)}function M(g,y,A,I=!1){const E=(G,T,z,q,_,R)=>I?k(g+T*A,y+G,q,z,_,R):k(g+G,y+T*A,z,q,_,R);for(const G of[-1,1])E(G*.205,-.2,.03,.03,0,.42),E(G*.205,.2,.03,.03,0,.865);E(0,0,.46,.46,.42,.455);for(let G=0;G<5;G++){const T=.485+G*.08;E(0,.2,.397,.022,T,T+.057)}}return{table:S,chair:M}}const c=s("nw-terrace-table");c.table(...d2),c.chair(0,-.42,-1);const[a,f]=io.furniture.find(l=>l.id==="nw-terrace-folded-parasol").at;n.obox(a,f,1,0,.43,.43,o,o+.075),n.obox(a,f,1,0,.042,.042,o+.075,o+2.54),n.obox(a,f,1,0,.076,.076,o+2.51,o+2.56);const d=(l,i,m)=>{const w=l*Math.PI/8;return[a+m*Math.cos(w),o+i,f+m*Math.sin(w)]},u=l=>d(l,l%2?1.17:1.08,l%2?.117:.169),p=l=>d(l,2.2,l%2?.054:.08),v=l=>d(l,2.52,.032);for(let l=0;l<16;l++)e.quad(u(l),u(l+1),d(l+1,1.26,.02),d(l,1.26,.02)),e.quad(u(l),p(l),p(l+1),u(l+1)),e.quad(p(l),v(l),v(l+1),p(l+1));const h=s("nw-terrace-dining");h.table(...u2);for(const l of[-1,1])for(const i of[-.25,.25])h.chair(.86+i,.2+l*.75,l);const r=s("nw-terrace-bistro");r.table(...p2);for(const l of[-1,1])r.chair(.62*l,0,l,!0)}const D1=29.04,Ps=ne(ro.lane.to,[ro.lane.to[0]-ro.lane.from[0],ro.lane.to[1]-ro.lane.from[1]]),m2=.0101,hn=.742,U3=(t,o)=>h0(Ps,-t+m2*o,o);function B3(t,o){if(Math.abs(t-Ps.ox)>2.1||Math.abs(o-Ps.oz)>2.1)return!1;const[e,n]=_t(Ps,t,o),s=-e+m2*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function $3(t){const o=(e,n,s,c)=>{const a=c.map(([f,d])=>U3(f,n*d));n<0&&a.reverse(),e.horizontal(a,s);for(let f=0;f<a.length;f++){const[d,u]=a[f],[p,v]=a[(f+1)%a.length];e.quad([d,-.012,u],[p,-.012,v],[p,s,v],[d,s,u])}};for(const e of[1,-1]){const n=e>0,s=n?5.91:1.67,c=n?7.34:1.81,a=hn,f=.886,d=f-.006;o(t.painted,e,n?.5:.208,[[a,a],[s,a],[s,f],[f,f],[f,c],[a,c]]),n?o(t.coir,e,.385,[[d,d],[s,d],[s,2.09],[1.93,2.09],[1.93,c],[d,c]]):o(t.coir,e,.138,[[d,d],[s,d],[s,c],[d,c]])}}function H3(t){const[,o,e]=Zo.find(f=>f.id==="cervantes").pts,n=ne(o,[e[0]-o[0],e[1]-o[1]]),s=(f,d,u,p,v,h,r)=>{const[l,i,m,w]=Me(n,d,u,-v,-p),b=([x,k],S)=>[x,S,k];f.quad(b(w,h),b(m,h),b(m,r),b(w,r)),f.quad(b(i,h),b(l,h),b(l,r),b(i,r)),f.horizontal([l,i,m,w],r)};s(t.stucco,.9,6,1.9,2.16,-.02,1.85),s(t.painted,.91,5.99,1.87,2.19,1.85,1.91),Yo(t.painted,n,1.85,.91,5.99,-1.9,-1.87),Yo(t.painted,n,1.85,.91,5.99,-2.19,-2.16),s(t.painted,.9,6,1.93,2.13,1.91,1.97),s(t.painted,1.8,5.1,.75,.87,0,.2);const[c,a]=h0(n,3.45,-1.385);t.coir.obox(c,a,n.ax,n.az,4.55,1.045,-.01,.138)}function O3(t){const o=new jt,e=(c,a,f,d,u,p)=>{const[v,h]=h0(Ps,-(c+a)/2,(f+d)/2);o.obox(v,h,Ps.ax,Ps.az,a-c,d-f,u,p)};o.seed=-1,e(.768,1.205,-hn,hn,-.006,.0015),o.seed=0,e(.9,1.06,-hn,hn,.0015,.003),o.seed=1,e(.9,.914,-hn,hn,.003,.006),e(1.046,1.06,-hn,hn,.003,.006);for(let c=0;c<=49;c++){const a=(c-24.5)*.03;e(.914,1.046,Math.max(-hn,a-.008),Math.min(hn,a+.008),.003,.006)}const n=qt({key:"elena-corner-drain",surface:`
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
}`}),s=new Kt(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,t.add(s)}function Yo(t,o,e,n,s,c,a){t.horizontal(Me(o,n,s,c,a),e,!1)}function Y3(t){const{from:o,to:e}=ro.lane,n=ne(o,[e[0]-o[0],e[1]-o[1]]),s=(M,g,y,A,I,E,G)=>{const[T,z]=h0(n,(g+y)/2,(A+I)/2);M.obox(T,z,n.ax,n.az,y-g,I-A,E,G)},c=(M,g,y,[A,I,E,G],[T,z,q,_])=>{s(M,A,I,E,G,g,y),A<T&&Yo(M,n,g,A,T,E,G),z<I&&Yo(M,n,g,z,I,E,G),E<q&&Yo(M,n,g,T,z,E,q),_<G&&Yo(M,n,g,T,z,_,G)};s(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),c(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:f,width:d}=ro.gardenWindow,u=-1.5-d/2,p=-1.5+d/2,v=a+f;s(t.timberDark,19.675,19.715,u,p,a,v);for(let M=0;M<24;M++){const g=a+M*f/24;s(t.timberDark,19.713,19.73,u+.025,p-.025,g,g+f/24-.007),M>0&&Yo(t.timberDark,n,g,19.715,19.73,u+.025,p-.025)}s(t.painted,19.66,19.84,u-.045,p+.045,a-.075,a-.021),Yo(t.painted,n,a-.075,19.68,19.84,u-.045,p+.045),c(t.terra,a-.021,a+.005,[19.66,19.855,u-.053,p+.053],[19.66,19.84,u-.045,p+.045]);for(let M=0;M<=6;M++){const g=u+.02+M*(d-.04)/6;s(t.ironG,19.782,19.802,g-.009,g+.009,a,v)}for(const M of[a+.05,v-.055]){s(t.ironG,19.798,19.822,u,p,M,M+.023);for(const g of[u+.02,p-.02])s(t.ironG,19.672,19.8,g-.012,g+.012,M,M+.023)}const h=h0(n,18.55,1.16),r=h0(n,19.55,.819),l=r[0]-h[0],i=r[1]-h[1],m=Math.hypot(l,i);t.painted.obox((h[0]+r[0])/2,(h[1]+r[1])/2,l/m,i/m,m,.119,0,.202),s(t.painted,19.985,20.099,.826,1.11,0,.201),s(t.painted,19.95,20.431,1.043,1.43,1.679,1.741),Yo(t.painted,n,1.679,19.95,20.431,1.043,1.43),s(t.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(t.ironB,19.76,19.8,.947,1.377,2.364,2.395);const w=(M,g,y,A,I)=>s(M,19.78-g,19.78+g,.954-A,.954+A,y,I);w(t.ironB,.081,2.04,.081,2.066),w(t.ironB,.129,2.292,.129,2.316),w(t.ironB,.032,2.36,.032,2.431);const b=(M,g,y,A,I,E)=>{const G=(T,z,q,_=0)=>{const R=T%4<2?1:-1,D=(T+1)%4<2?1:-1,[W,C]=h0(n,19.78+R*z-D*_,.954+D*z+R*_);return[W,q,C]};for(let T=0;T<4;T++)if(M.quad(G(T,y,g),G(T+1,y,g),G(T+1,I,A),G(T,I,A)),E)for(const z of[T,T+1]){const q=z===T?E:-E,_=G(z,y+.002,g),R=G(z,y+.002,g,q),D=G(z,I+.002,A,q),W=G(z,I+.002,A);q>0?t.ironB.quad(_,R,D,W):t.ironB.quad(R,_,W,D)}};b(t.ceramic,2.065,.072,2.294,.112,.012),b(t.ironB,2.315,.121,2.369,.03,0),t.coir.obox((h[0]+r[0])/2+.15*n.cx,(h[1]+r[1])/2+.15*n.cz,l/m,i/m,m,.18,0,.174),s(t.coir,19.51,19.994,.864,1.34,0,.175),s(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),c(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const x=D1,k=(M,g,y,A,I,E,G)=>s(M,x+g,x+y,A,I,E,G);k(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),k(t.painted,-.565,.565,1.925,2.04,.34,1.82),k(t.painted,-.63,.63,1.57,2.02,.055,.37),Yo(t.painted,n,.055,x-.63,x+.63,1.57,2.02),c(t.terra,.37,.405,[x-.657,x+.657,1.546,2.02],[x-.63,x+.63,1.57,2.02]),k(t.terra,-.475,.475,1.805,1.95,1.365,1.404),Yo(t.terra,n,1.365,x-.475,x+.475,1.805,1.925),Yo(t.stucco,n,1.81,x-.565,x+.565,2.04,2.415),c(t.painted,2.485,2.585,[x-.6,x+.6,1.79,2.41],[x-.565,x+.565,1.925,2.41]);for(const M of[.46,1.14,1.98,2.39]){k(t.ironG,-.557,.557,1.606,1.629,M,M+.018);for(const g of[-.548,.548])k(t.ironG,g-.01,g+.01,1.615,1.932,M,M+.018)}const S=(M,g,y)=>{const[A,I]=h0(n,x+M,g);return[A,y,I]};for(let M=0;M<11;M++){const g=(M-5)*.109,y=M%2===1,A=(E,G)=>{const T=y?20:1,z=(q,_)=>{const R=Math.PI*(4*q/T+_/2+.25);return S(g+.013*Math.cos(R),1.608+.013*Math.sin(R),E+(G-E)*q/T)};for(let q=0;q<T;q++)for(let _=0;_<4;_++)t.ironG.quad(z(q,_),z(q+1,_),z(q+1,_+1),z(q,_+1))};if(!y){A(.4,2.409);continue}A(.4,1.526),A(1.654,2.409);const I=(E,G,T)=>{const z=Math.PI*E/8;return S(g+(.045+G)*Math.cos(z),T,1.59+(.069+G)*Math.sin(z))};for(let E=0;E<16;E++){for(const G of[1.598,1.618]){const T=G===1.618?E:E+1,z=2*E+1-T;t.ironG.quad(I(T,.008,G),I(z,.008,G),I(z,-.008,G),I(T,-.008,G))}for(const G of[-.008,.008]){const T=G<0?E:E+1,z=2*E+1-T;t.ironG.quad(I(T,G,1.618),I(z,G,1.618),I(z,G,1.598),I(T,G,1.598))}}}$3(t),H3(t),s(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function X3(t,o){const e=new jt,n=(a,f,d,u,p,v)=>{const[h,r]=h0(o,D1+a,(d+u)/2);e.obox(h,r,o.ax,o.az,f,u-d,p,v)};e.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const a of[-.22,.22]){e.seed=0;for(const f of[a-.194,a+.194])n(f,.044,1.853,1.904,1.403,2.43);for(const f of[1.403,1.889,2.377]){n(a,.35,1.852,1.905,f,f+.052);const d=D1+a;f>1.404&&Yo(e,o,f,d-.172,d+.172,1.852,1.896)}for(let f=0;f<22;f++){e.seed=1+f+(a>0?22:0);const d=1.456+.039*f+(f>=11?.052:0),u=(v,h,r)=>{const[l,i]=h0(o,D1+a+v*.174,1.852+h);return[l,d+r,i]},p=(v,h,r,l)=>e.quad(u(1,v,h),u(-1,v,h),u(-1,r,l),u(1,r,l));p(0,0,0,.007),p(0,.007,.003,.0115),p(.003,.0115,.048,.034),p(.048,.024,0,0)}}const s=qt({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${D1};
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
}`}),c=new Kt(e.build(),s);c.name="elena-grille-shutter",c.castShadow=c.receiveShadow=!0,t.add(c)}function Z3(t,o){const{from:e,to:n}=ro.lane,s=ne(e,[n[0]-e[0],n[1]-e[1]]);X3(t,s),O3(t);const c=(k,S,M)=>{const[g,y]=h0(s,k,S);return new e0(g,M,y)},a=dt(2461),f=new jt,d=[],u=[],p=new e0(0,1,0),v=(k,S,M,g)=>{const y=S.clone().sub(k).normalize(),A=new e0(-s.cx,0,-s.cz).cross(y).normalize(),I=y.clone().cross(A),E=(z,q,_)=>{const R=_*Math.PI/3;return z.clone().addScaledVector(A,q*Math.cos(R)).addScaledVector(I,q*Math.sin(R)).toArray()},G=k.clone().addScaledVector(y,-M*.55),T=S.clone().addScaledVector(y,g*.55);for(let z=0;z<6;z++)f.quad(E(G,M,z),E(G,M,z+1),E(T,g,z+1),E(T,g,z))},h=(k,S)=>{v(k,S,.007,.002);for(let M=0;M<9;M++){const g=k.clone().lerp(S,.2+.1*M),y=M*2.4+a()*.5,A=new e0(Math.cos(y),a()-.53,Math.sin(y)).normalize(),I=new os().setFromUnitVectors(p,A);I.multiply(new os().setFromAxisAngle(p,a()*Math.PI));const E=.061+.047*a();d.push(new to().compose(g,I,new e0(E,E,E))),u.push(new Gt(.066,.147,.031).multiplyScalar(.58+a()*.83))}},r=(k,S,M)=>{const g=new qs(k),y=6*(k.length-1),A=g.getPoints(y),I=new e0(-s.cx,0,-s.cz),E=A.map((G,T)=>{const z=g.getTangent(T/y),q=I.clone().cross(z).normalize(),_=z.clone().cross(q),R=te.lerp(S,M,T/y)*(1+.06*Math.cos(1.2*T));return Array.from({length:10},(D,W)=>{const C=W*Math.PI/5+.016*T,j=R*(1+.09*Math.cos(3*C+.13*T));return G.clone().addScaledVector(q,j*Math.cos(C)).addScaledVector(_,j*Math.sin(C)).toArray()})});for(let G=1;G<E.length;G++){const T=E[G-1],z=E[G];for(let q=0;q<10;q++)f.quad(T[q],T[(q+1)%10],z[(q+1)%10],z[q])}return A},l=c(28.33,1.875,1.015),i=r([c(28.28,1.83,0),c(28.29,1.87,.48),c(28.31,1.89,.82),l,c(28.43,1.84,1.19),c(28.47,1.79,1.36),c(28.46,1.81,1.58),c(28.41,1.84,1.74),c(28.34,1.87,1.88)],.064,.026),m=[r([l,c(28.27,1.89,1.14),c(28.2,1.87,1.23),c(28.03,1.85,1.26),c(27.79,1.82,1.39)],.044,.019),r([i[24],c(28.49,1.77,1.24),c(28.53,1.73,1.37)],.022,.006),r([i[48],c(28.23,1.86,1.93),c(28.06,1.85,2.04),c(27.94,1.82,2.18),c(27.81,1.81,2.42)],.029,.012),r([i[43],c(28.43,1.78,1.96),c(28.39,1.76,2.11),c(28.32,1.79,2.32)],.019,.005),r([i[17],c(28.33,1.78,.99),c(28.24,1.77,1.15)],.015,.005)];for(const k of m)for(let S=0;S<7;S++){const M=k[Math.round((k.length-1)*(.13+.14*S))],g=new e0((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);h(M,M.clone().add(g).addScaledVector(new e0(s.cx,0,s.cz),-.105))}for(let k=0;k<13;k++){const S=18.65+.1*k,M=Math.max(1.04,1.32-.341*(S-18.55)),g=c(S,M,.15),y=c(S,M,.35+a()*.09);v(g,y,.016,.011);for(let A=0;A<11;A++){const I=A*2.4+a()*.3,E=c(S+.105*Math.cos(I),M+.15*Math.sin(I),.43+a()*.21);h(g.clone().lerp(y,.35+.065*A),E)}}const w=new _o;w.setAttribute("position",new Se([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),w.setAttribute("uv",new Se([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),w.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),w.computeVertexNormals();const b=new dr(w,o.leaves,d.length);d.forEach((k,S)=>{b.setMatrixAt(S,k),b.setColorAt(S,u[S])});const x=new Kt(f.build(),o.bark);x.name="elena-grille-cane",b.name="elena-grille-leaves";for(const k of[x,b])k.castShadow=k.receiveShadow=!0,t.add(k)}const K3=new Set(zs.map(t=>t.id)),J3=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),At=(t,o,e)=>[t,o,e],Rt=(t,o,e)=>new e0(t,o,e);function Q3(){const t=qt({key:"x3-plaster-clean",surface:`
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
}`});return t.name="x3-plaster-clean",t}function Jo(t){const o=[];for(const e of t){const n=o[o.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],n=o[o.length-1];if(Math.hypot(e[0]-n[0],e[1]-n[1])<=.02)o.pop();else break}return o}function an(t,o){return Mo(t)>0===o?t:[...t].reverse()}function th(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const n=t[e],s=t[(e+1)%t.length],c=t[(e+2)%t.length],a=(s[0]-n[0])*(c[1]-s[1])-(s[1]-n[1])*(c[0]-s[0]);if(Math.abs(a)<1e-4)continue;const f=a>0?1:-1;if(o===0)o=f;else if(o!==f)return!1}return o!==0}function un(t){let o=1/0;for(const[e,n]of t)o=Math.min(o,d0(e,n));return Number.isFinite(o)?o:-1}function k0(t,o,e,n,s,c,a,f,d,u=f){if(c<=1e-4||a<=1e-4||d<=f)return;const p=-s,v=n,h=c*.5,r=a*.5,l=(S,M)=>[o+n*S+p*M,e+s*S+v*M],i=l(-h,-r),m=l(h,-r),w=l(h,r),b=l(-h,r),x=f-u,k=(S,M)=>t.quad(At(S[0],f,S[1]),At(M[0],f,M[1]),At(M[0],d,M[1]),At(S[0],d,S[1]),0,x);k(m,i),k(w,m),k(b,w),k(i,b),t.quad(At(i[0],d,i[1]),At(b[0],d,b[1]),At(w[0],d,w[1]),At(m[0],d,m[1])),t.quad(At(m[0],f,m[1]),At(w[0],f,w[1]),At(b[0],f,b[1]),At(i[0],f,i[1]))}function fe(t,o,e,n,s,c,a=s,f=c,d=Math.min(s,a),u=t,p=t){const v=e[0]-o[0],h=e[1]-o[1],r=Math.hypot(v,h);if(r<.01||c<=s||f<=a)return;const l=v/r,m=-(h/r)*n*.5,w=l*n*.5,b=[o[0]-m,o[1]-w],x=[o[0]+m,o[1]+w],k=[e[0]-m,e[1]-w],S=[e[0]+m,e[1]+w],M=s-d,g=a-d;u.quadUV(At(k[0],a,k[1]),At(b[0],s,b[1]),At(b[0],c,b[1]),At(k[0],f,k[1]),[0,g],[r,M],[r,c-d],[0,f-d]),p.quadUV(At(x[0],s,x[1]),At(S[0],a,S[1]),At(S[0],f,S[1]),At(x[0],c,x[1]),[0,M],[r,g],[r,f-d],[0,c-d]),t.quadUV(At(b[0],s,b[1]),At(x[0],s,x[1]),At(x[0],c,x[1]),At(b[0],c,b[1]),[0,M],[n,M],[n,c-d],[0,c-d]),t.quadUV(At(S[0],a,S[1]),At(k[0],a,k[1]),At(k[0],f,k[1]),At(S[0],f,S[1]),[0,g],[n,g],[n,f-d],[0,f-d]),t.quad(At(b[0],c,b[1]),At(x[0],c,x[1]),At(S[0],f,S[1]),At(k[0],f,k[1])),t.quad(At(k[0],a,k[1]),At(S[0],a,S[1]),At(x[0],s,x[1]),At(b[0],s,b[1]))}function ke(t,o,e,n,s,c=s,a=.08){const f=e[0]-o[0],d=e[1]-o[1],u=Math.hypot(f,d);if(u<.01)return;const p=f/u,v=d/u,h=-v,r=p,l=.02,i=[o[0]-p*l,o[1]-v*l],m=[e[0]+p*l,e[1]+v*l],w=n*.5,b=n*.34,x=a*.42;m1(t,[[At(i[0]-h*w,s,i[1]-r*w),At(i[0]-h*w,s+x,i[1]-r*w),At(i[0]+h*w,s+x,i[1]+r*w),At(i[0]+h*w,s,i[1]+r*w)],[At(m[0]-h*w,c,m[1]-r*w),At(m[0]-h*w,c+x,m[1]-r*w),At(m[0]+h*w,c+x,m[1]+r*w),At(m[0]+h*w,c,m[1]+r*w)]]),m1(t,[[At(i[0]-h*w,s+x,i[1]-r*w),At(i[0]-h*b,s+a,i[1]-r*b),At(i[0]+h*b,s+a,i[1]+r*b),At(i[0]+h*w,s+x,i[1]+r*w)],[At(m[0]-h*w,c+x,m[1]-r*w),At(m[0]-h*b,c+a,m[1]-r*b),At(m[0]+h*b,c+a,m[1]+r*b),At(m[0]+h*w,c+x,m[1]+r*w)]])}function So(t,o,e,n,s,c=[],a=n){const f=Jo(e),d=Mo(f);if(f.length<3||Math.abs(d)<.1||s<=n)return;const u=d>0?f:[...f].reverse(),p=c.map(Jo).filter(r=>r.length>=3&&Math.abs(Mo(r))>.05).map(r=>Mo(r)<0?r:[...r].reverse());o.horizontal(u,s,!0,void 0,p),t.horizontal(u,n,!1,void 0,p);const v=n-a,h=(r,l)=>{const m=Mo(r)>0===l?r:[...r].reverse();for(let w=0;w<m.length;w++){const b=m[w],x=m[(w+1)%m.length];Math.hypot(x[0]-b[0],x[1]-b[1])<1e-4||t.quad(At(x[0],n,x[1]),At(b[0],n,b[1]),At(b[0],s,b[1]),At(x[0],s,x[1]),0,v)}};h(u,!0);for(const r of p)h(r,!1)}function eh(t,o,e,n,s=[]){const c=Jo(e);if(c.length<3||Math.abs(Mo(c))<.25)return;const a=an(c,!0),f=s.map(Jo).filter(d=>d.length>=3&&Math.abs(Mo(d))>.1).map(d=>an(d,!1));for(let d=0;d<a.length;d++){const u=a[d],p=a[(d+1)%a.length],v=p[0]-u[0],h=p[1]-u[1],r=Math.hypot(v,h);if(r<.1)continue;const l=h/r,i=-v/r,m=(u[0]+p[0])*.5+l*.06,w=(u[1]+p[1])*.5+i*.06;k0(o,m,w,v/r,h/r,r+.16,.24,n-.06,n+.14)}if(f.length===0&&th(a)){const[d,u]=Ds(a),p=n+.12,v=n+.72,h=a.map(([l,i])=>[c0(l,d,.34),c0(i,u,.34)]),r=a.map(([l,i])=>{const m=l-d,w=i-u,b=Math.hypot(m,w)||1;return[l+m/b*.14,i+w/b*.14]});for(let l=0;l<a.length;l++){const i=(l+1)%a.length;t.quad(At(r[i][0],p,r[i][1]),At(r[l][0],p,r[l][1]),At(h[l][0],v,h[l][1]),At(h[i][0],v,h[i][1]))}t.horizontal(h,v,!0)}else So(t,t,a,n+.02,n+.24,f)}function oi(t,o,e,n,s,c,a,f,d,u,p,v=!0){const h=o(t.base.glass),r=o(t.base.timberDark),l=o(t.plaster);k0(h,e+a*.02,n+f*.02,s,c,u,.04,d+.04,d+p-.04),k0(r,e+a*.032,n+f*.032,s,c,u+.06,.05,d,d+.05),k0(r,e+a*.032,n+f*.032,s,c,u+.06,.05,d+p-.05,d+p);for(const i of[-.5,0,.5])k0(r,e+s*(i*u)+a*.035,n+c*(i*u)+f*.035,s,c,.045,.05,d+.04,d+p-.04);if(k0(l,e+a*.055,n+f*.055,s,c,u+.14,.11,d-.05,d+.01),v){const i=u*.44;for(const m of[-1,1]){const w=m*(u*.5+i*.5+.03);k0(r,e+s*w+a*.04,n+c*w+f*.04,s,c,i,.04,d+.02,d+p-.02)}}}function As(t,o,e,n,s,c,a,f,d,u,p,v,h=.035){k0(e(t),n+f*(h*.5),s+d*(h*.5),c,a,p+.05,h,u-v*.5-.025,u+v*.5+.025),k0(e(o),n+f*(h+.012),s+d*(h+.012),c,a,p,.024,u-v*.5,u+v*.5)}function Ke(t,o,e,n,s,c,a=s,f=c){const d=e[0]-o[0],u=e[1]-o[1],p=Math.hypot(d,u);if(p<.16)return;const v=c-.08,h=f-.08;if(v<=s+.05||h<=a+.05)return;const r=Math.min(.06,p*.15),l=d/p,i=u/p,m=[o[0]+l*r,o[1]+i*r],w=[e[0]-l*r,e[1]-i*r],b=Math.max(.02,n-.22);fe(t,m,w,b,s,v,a,h)}function ni(t,o){const e=Jo(t),n=Math.abs(Mo(e));if(e.length<3||n<1)return null;const s=an(e,!0),c=s.length,a=[];for(let d=0;d<c;d++){const u=s[(d-1+c)%c],p=s[d],v=s[(d+1)%c],h=p[0]-u[0],r=p[1]-u[1],l=Math.hypot(h,r),i=v[0]-p[0],m=v[1]-p[1],w=Math.hypot(i,m);if(l<1e-4||w<1e-4)return null;const b=-r/l,x=h/l,k=-m/w,S=i/w,M=b+k,g=x+S,y=Math.hypot(M,g);if(y<.001)a.push([p[0]+b*o,p[1]+x*o]);else{const A=M/y,I=g/y,E=A*b+I*x,G=Ue(o/Math.max(.35,E),o*.5,o*2.4);a.push([p[0]+A*G,p[1]+I*G])}}if(Mo(a)<Math.max(.25,n*.2))return null;for(const d of a)if(!We(d[0],d[1],s))return null;return a}function Is(t,o,e,n,s=.14){const c=n-.08;if(c<=e+.1)return;const a=ni(o,s)??ni(o,s*.65);if(a){So(t,t,a,e,c);return}const f=an(Jo(o),!0);for(let d=0;d<f.length;d++){const u=f[d],p=f[(d+1)%f.length],v=p[0]-u[0],h=p[1]-u[1],r=Math.hypot(v,h);if(r<.6)continue;const l=-h/r,i=v/r,m=v/r,w=h/r,b=[u[0]+m*.2+l*s,u[1]+w*.2+i*s],x=[p[0]-m*.2+l*s,p[1]-w*.2+i*s];We((b[0]+x[0])*.5,(b[1]+x[1])*.5,f)&&fe(t,b,x,.04,e,c)}}function oh(t,o,e,n,s,c,a,f){const d=Math.hypot(n,s)||1,u=n/d,v=s/d,h=-u,r=a*.5,l=f*.5,i=At(o-v*r,c-l,e-h*r),m=At(o+v*r,c-l,e+h*r),w=At(o+v*r,c+l,e+h*r),b=At(o-v*r,c+l,e-h*r);t.quadUV(i,m,w,b,[0,0],[1,0],[1,1],[0,1])}function cs(t,o,e,n,s,c,a,f,d,u,p=.024,v,h=.025){const r=Math.hypot(c,a)||1,l=c/r,i=a/r,m=i,w=-l;if(v){const b=Math.max(.014,p-.004);k0(o(v),n+l*(b*.5+.002),s+i*(b*.5+.002),m,w,d+h*2,b,f-u*.5-h,f+u*.5+h)}oh(o(t.sign(e)),n+l*p,s+i*p,l,i,f,d,u)}function nh(t,o,e,n,s,c,a){const f=Math.hypot(s,c)||1,d=s/f,u=c/f,p=-u,v=d,h=o(t.base.ironBlack),r=o(t.base.timberDark),l=1.65;for(const i of[-.72,.72]){const m=e+p*i,w=n+v*i;k0(h,m+d*.2,w+u*.2,p,v,.055,.06,a-.06,a+.44),k0(h,m-d*.22,w-u*.22,p,v,.055,.06,a-.06,a+.44),k0(h,m-d*.01,w-u*.01,p,v,.05,.48,a+.41,a+.46),k0(h,m+d*.02,w+u*.02,p,v,.045,.42,a+.61,a+.65),k0(h,m+d*.2,w+u*.2,p,v,.045,.045,a+.44,a+.63),N0(h,Rt(m-d*.22,a+.42,w-u*.22),Rt(m-d*.31,a+.86,w-u*.31),.022,.018,6)}k0(h,e,n,p,v,l-.16,.04,a+.38,a+.42);for(const i of[.18,.06,-.06,-.18])k0(r,e+d*i,n+u*i,p,v,l,.085,a+.44,a+.475);for(const[i,m]of[[-.24,.56],[-.27,.69],[-.3,.82]])k0(r,e+d*i,n+u*i,p,v,l,.045,a+m-.04,a+m+.04)}function si(t,o,e,n,s,c,a=1.36,f=1.02,d=1.32){const u=o(t.greyBin),p=o(t.base.ironBlack),v=o(t.base.steel),h=d0(e,n),r=-c,l=s,i=.1;for(const b of[-a*.38,a*.38])for(const x of[-f*.36,f*.36]){const k=e+s*b+r*x,S=n+c*b+l*x;k0(p,k,S,s,c,.18,.08,h-.01,h+i*2)}const m=h+i*1.8,w=h+d-.14;k0(u,e,n,s,c,a,f,m,w,h),k0(u,e,n,s,c,a+.08,f+.08,w-.08,w+.02,h);for(const b of[-a*.28,0,a*.28])k0(u,e+s*b,n+c*b,s,c,.06,f+.05,m+.08,w-.08,h);k0(p,e,n,s,c,a+.04,f+.04,w+.02,w+.12),k0(p,e,n,s,c,a-.08,f-.14,w+.12,h+d);for(const b of[-1,1])k0(v,e+s*(b*(a*.5+.05)),n+c*(b*(a*.5+.05)),s,c,.08,.08,w-.24,w-.16)}function sh(t,o,e,n,s,c,a,f,d,u,p){const v=o(t.plaster),h=o(t.base.glass),r=o(t.base.timberDark),l=o(t.base.ironGreen),i=u*.5,m=d+p-i,w=10;for(let x=0;x<w;x++){const k=-i+u*x/w,S=-i+u*(x+1)/w,M=(k+S)*.5,g=Math.sqrt(Math.max(0,i*i-M*M)),y=S-k+.004;k0(h,e+s*M+a*.02,n+c*M+f*.02,s,c,y,.04,d+.03,m+g);const A=i+.07,I=Math.sqrt(Math.max(0,A*A-M*M));k0(v,e+s*M+a*.04,n+c*M+f*.04,s,c,y+.01,.06,m+g,m+I)}k0(v,e+a*.06,n+f*.06,s,c,u+.2,.12,d-.07,d+.02);for(const x of[-1,1])k0(r,e+s*(x*(i+.02))+a*.03,n+c*(x*(i+.02))+f*.03,s,c,.05,.05,d,m);const b=.065;for(const x of[-.72,-.36,0,.36,.72]){const k=x*i,S=m+Math.sqrt(Math.max(0,i*i-k*k))-.02;N0(l,Rt(e+s*k+a*b,d+.01,n+c*k+f*b),Rt(e+s*k+a*b,S,n+c*k+f*b),.012,.012,6)}for(const x of[d+.35,m])N0(l,Rt(e-s*i+a*b,x,n-c*i+f*b),Rt(e+s*i+a*b,x,n+c*i+f*b),.012,.012,6)}function Ys(t,o,e,n,s,c,a,f,d,u,p,v=.22){const h=o(t.plaster),r=o(t.base.glass),l=o(t.base.ironBlack),i=o(t.base.timberDark),m=u*.5,w=Math.min(m,p*v),b=d+p-w,x=10;for(let k=0;k<x;k++){const S=-m+u*k/x,M=-m+u*(k+1)/x,g=(S+M)*.5,y=M-S+.004,A=g/m,I=b+w*Math.sqrt(Math.max(0,1-A*A));k0(l,e+s*g+a*.018,n+c*g+f*.018,s,c,y,.036,d+.02,I),k0(r,e+s*g+a*.032,n+c*g+f*.032,s,c,y,.022,d+.05,I-.03);const E=m+.08,G=g/E,T=b+(w+.08)*Math.sqrt(Math.max(0,1-G*G));k0(h,e+s*g+a*.048,n+c*g+f*.048,s,c,y+.012,.08,I,T)}for(const k of[-1,1])k0(h,e+s*(k*(m+.045))+a*.042,n+c*(k*(m+.045))+f*.042,s,c,.09,.075,d,b+.02),k0(i,e+s*(k*(m-.02))+a*.038,n+c*(k*(m-.02))+f*.038,s,c,.036,.035,d+.03,b);k0(i,e+a*.04,n+f*.04,s,c,.036,.035,d+.03,d+p-.04),k0(h,e+a*.06,n+f*.06,s,c,u+.2,.12,d-.055,d+.015),k0(l,e+a*.04,n+f*.04,s,c,u+.14,.04,d-.075,d-.055)}function ah(t,o){const e=rr.planters.find(h=>h.id==="cervantes-east-north-thuja-planter");if(!e)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");const n=o(t.plaster),s=o(t.base.soil),[c,a]=e.s,f=e.wall*.5,d=e.o[0]-f,u=e.o[1]+f,p=(d+u)*.5,v=(h,r,l,i,m)=>{const w=ie(h[0],h[1]),b=ie(r[0],r[1]),x=d0(w[0],w[1]),k=d0(b[0],b[1]);fe(l,w,b,i,x-.3,x+m,k-.3,k+m)};v([c,d],[a,d],n,e.wall,e.height),v([c,u],[a,u],n,e.wall,e.height),v([c+f,d-f],[c+f,u+f],n,e.wall,e.height),v([a-f,d-f],[a-f,u+f],n,e.wall,e.height),v([c+f,p],[a-f,p],s,Math.abs(d-u)-e.wall,e.height-.06)}function ch(t,o,e){const n=o(t.base.ironBlack),s=o(t.base.steel),[c,a]=ko.wall.points,f=No(ko.wall.top),d=.26,u=Math.max(1,Math.round(z1/12)),p=(a[0]-c[0])/z1,v=(a[1]-c[1])/z1,h=Array.from({length:u+1},(S,M)=>{const g=M/u,y=c0(c[0],a[0],g),A=c0(c[1],a[1],g),I=d*.5;return{u:g*z1,g:d0(y,A),left:[y+v*I,A-p*I],right:[y-v*I,A+p*I]}}),r=(S,M,g,y,A,I)=>e.quadUV(At(S[0],M-.3,S[1]),At(y[0],A-.3,y[1]),At(y[0],f,y[1]),At(S[0],f,S[1]),[g,-.3],[I,-.3],[I,f-A],[g,f-M]);for(let S=0;S<u;S++){const M=h[S],g=h[S+1];r(g.left,g.g,g.u,M.left,M.g,M.u),r(M.right,M.g,M.u,g.right,g.g,g.u)}const l=h[0],i=h[u];r(l.left,l.g,0,l.right,l.g,d),r(i.right,i.g,0,i.left,i.g,d),ke(e,c,a,d+.08,f,f,.09);const m=Math.min(...h.map(S=>S.g))-.3;Ke(o(t.plaster),c,a,d,m,f);const w=Do.ax,b=Do.az,x=-Do.cx,k=-Do.cz;for(const S of[-2.5,-3.25,-4,-4.75,-5.5]){const[M,g]=_e(S,d*.5),A=d0(M,g)+.16,I=.24;k0(e,M+x*.01,g+k*.01,w,b,I+.07,.03,A-.035,A+I+.035),k0(n,M+x*.022,g+k*.022,w,b,I,.024,A,A+I);for(const E of[.33,.67])k0(s,M+x*.034,g+k*.034,w,b,I-.02,.014,A+I*E-.01,A+I*E+.01)}}function rh(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),c=ko.gatehouse.ring,[a,f]=Ds(c),d=d0(a,f),u=un(c),p=d+ko.gatehouse.height;So(e,e,c,u-.3,p,[],d),Is(n,c,u-.3,p,.14);const v=an(Jo(c),!0);for(let h=0;h<v.length;h++){const r=v[h],l=v[(h+1)%v.length],i=l[0]-r[0],m=l[1]-r[1],w=Math.hypot(i,m),b=m/w,x=-i/w;k0(s,(r[0]+l[0])*.5+b*.05,(r[1]+l[1])*.5+x*.05,i/w,m/w,w+.16,.16,p-.14,p-.03),ke(e,r,l,.3,p,p,.1)}for(const h of Co.windows){const r=c[h.face[0]],l=c[h.face[1]],i=l[0]-r[0],m=l[1]-r[1],w=Math.hypot(i,m),b=i/w,x=m/w;let k=m/w,S=-i/w;const M=c0(r[0],l[0],h.along),g=c0(r[1],l[1],h.along);(M-a)*k+(g-f)*S<0&&(k=-k,S=-S),sh(t,o,M,g,b,x,k,S,d+h.sill,h.width,h.height)}{const h=Co.plaque,r=c[h.face[0]],l=c[h.face[1]],i=l[0]-r[0],m=l[1]-r[1],w=Math.hypot(i,m),b=i/w,x=m/w;let k=m/w,S=-i/w;const M=c0(r[0],l[0],h.along),g=c0(r[1],l[1],h.along);(M-a)*k+(g-f)*S<0&&(k=-k,S=-S),As(t.base.ceramicWhite,t.base.ceramicBlue,o,M,g,b,x,k,S,d+h.y,h.width,h.height)}for(const h of Co.wings){const r=h.from,l=h.to,i=d0(r[0],r[1]),m=d0(l[0],l[1]);fe(e,r,l,h.thickness,i-.3,i+h.heights[0],m-.3,m+h.heights[1],Math.min(i,m)),ke(e,r,l,h.thickness+.06,i+h.heights[0],m+h.heights[1],.07),Ke(n,r,l,h.thickness,i-.3,i+h.heights[0],m-.3,m+h.heights[1])}{const[h,r]=Co.plinth.at,[l,i]=Co.plinth.face,m=Math.hypot(l,i)||1,w=l/m,b=i/m,x=-b,k=w,S=d0(h,r),M=Co.plinth.width,g=Co.plinth.height,y=Co.plinth.depth;k0(e,h,r,x,k,M,y,S-.3,S+g,S),k0(n,h,r,x,k,M-.16,y-.16,S-.3,S+g-.06,S),k0(e,h,r,x,k,M+.08,y+.08,S+g,S+g+.06,S),cs(t,o,"picasso",h+w*(y*.5),r+b*(y*.5),w,b,S+g-.21,1.14,.24,.02,t.base.ceramicWhite,.012)}{const h=Co.pillar,[r,l]=[-111.8,-64.1],[i,m]=h.face,w=Math.hypot(i,m)||1,b=i/w,x=m/w,k=-x,S=b,M=d0(r,l)+.22,g=.38,y=1.55;k0(n,r,l,k,S,g,g,M-.5,M+y,M),k0(n,r,l,k,S,g+.07,g+.07,M+y,M+y+.055,M);const A=r+b*(g*.5),I=l+x*(g*.5);As(t.base.ironBlack,t.base.ceramicWhite,o,A,I,k,S,b,x,M+y*.68,g*.72,.22,.018),As(t.base.ceramicWhite,t.disabledBlue,o,A,I,k,S,b,x,M+y*.48,g*.66,.13,.018)}{const h=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let G=0;G+1<h.length;G++){const T=h[G],z=h[G+1],q=d0(T[0],T[1]),_=d0(z[0],z[1]),R=q+2.05,D=_+2.05;fe(e,T,z,.26,q-.35,R,_-.35,D,Math.min(q,_)),ke(e,T,z,.32,R,D,.07),Ke(n,T,z,.26,q-.35,R,_-.35,D)}const r=Co.juanGrisMouth,[l,i]=r.plaque.face,m=-i,w=l,[b,x]=r.plaque.at,k=d0(b,x);cs(t,o,"juangris",b+l*.13,x+i*.13,l,i,k+r.plaque.y+.14,r.plaque.width,r.plaque.height,.025,t.base.ceramicWhite,.012);const[S,M]=r.planter.at,g=d0(S,M);k0(e,S,M,m,w,r.planter.width,r.planter.depth,g-.25,g+r.planter.height,g),k0(o(t.base.soil),S,M,m,w,r.planter.width-.14,r.planter.depth-.14,g+r.planter.height-.04,g+r.planter.height+.02);const[y,A]=r.cctv.at,I=d0(y,A),E=o(t.base.steel);N0(E,Rt(y,I-.2,A),Rt(y,I+r.cctv.poleHeight+.6,A),.025,.022,8),k0(o(t.base.painted),y+l*.1,A+i*.1,m,w,.14,.16,I+r.cctv.poleHeight+.48,I+r.cctv.poleHeight+.6)}{const h=o(t.base.ironBlack),r=o(t.base.glass),l=[-108.34,-73.47],i=.918,m=-.397,w=-.397,b=-.918,x=-w,k=-b,S=($,Q)=>[l[0]+i*$+w*Q,l[1]+m*$+b*Q],M=S(4,4.4),g=S(30.5,4.4),y=d0(M[0],M[1]),A=d0(g[0],g[1]);fe(e,M,g,.26,y-.7,y+1.25,A-.7,A+1.25,Math.min(y,A)),ke(e,M,g,.32,y+1.25,A+1.25,.06),Ke(n,M,g,.26,y-.7,y+1.25,A-.7,A+1.25);const I=S(17.5,11.05),E=d0(I[0],I[1]),G=24,T=8.5,z=7.4;k0(e,I[0],I[1],i,m,G,T,E-1,E+z,E),k0(n,I[0],I[1],i,m,G-.32,T-.32,E-1,E+z-.1,E);const q=S(17.5-G*.5,6.8),_=S(17.5+G*.5,6.8),R=S(17.5-G*.5,15.3),D=S(17.5+G*.5,15.3),W=E+z+.42;for(const[$,Q]of[[q,_],[_,D],[D,R],[R,q]])fe(e,$,Q,.3,E+z-.05,W),ke(e,$,Q,.38,W,W,.07);const C=S(25.2,11.4),j=z+1.35;k0(e,C[0],C[1],i,m,7.2,7.6,E+z-.2,E+j,E),k0(e,C[0],C[1],i,m,7.46,7.86,E+j,E+j+.08,E);const N=S(22.6,6.8),B=d0(N[0],N[1]);k0(h,N[0]+x*.03,N[1]+k*.03,i,m,2.35,.08,B-.05,B+2.55),k0(e,N[0]+x*.08,N[1]+k*.08,i,m,2.65,.14,B+2.55,B+2.75),k0(h,N[0]+x*.03,N[1]+k*.03,i,m,1.85,.08,B+3.45,B+5.75),k0(r,N[0]+x*.05,N[1]+k*.05,i,m,1.68,.04,B+3.5,B+5.68),k0(e,N[0]+x*.34,N[1]+k*.34,i,m,2.25,.68,B+3.28,B+3.45);const V=[N[0]-i*1.05+x*.62,N[1]-m*1.05+k*.62],U=[N[0]+i*1.05+x*.62,N[1]+m*1.05+k*.62];N0(h,Rt(V[0],B+4.42,V[1]),Rt(U[0],B+4.42,U[1]),.022,.022,6);for(let $=0;$<=6;$++){const Q=$/6,l0=c0(V[0],U[0],Q),S0=c0(V[1],U[1],Q);N0(h,Rt(l0,B+3.45,S0),Rt(l0,B+4.42,S0),.012,.012,5)}for(const $ of[10.5,16.5]){const Q=S($,6.8);Ys(t,o,Q[0],Q[1],i,m,x,k,E+4.15,1.25,1.35,.16)}}}function ih(t,o,e){const n=o(t.plaster),s=o(t.binDado),c=o(t.concrete),a=o(t.base.timberGreen),f=o(t.base.ironGreen),d=o(t.base.ironBlack),u=o(t.base.steel),p=o(t.base.lifeRing),v=o(t.base.glass),h=o(t.base.painted),r=Oe.binYard,l=r.front[0],i=r.front[1],m=r.northEnd[1],w=r.southEnd[1],b=r.roadFace[0],x=r.roadFace[1],k=d0((l[0]+i[0])*.5,(l[1]+i[1])*.5),S=k+2.65,M=r.thickness;So(c,c,[l,i,m,b,x],k-.3,k+.02,[],k);{const[A,I]=_e(-11,-1.6),[E,G]=_e(-3,-1.6);fe(d,[A,I],[E,G],.12,k-.02,k+.03)}const y=(A,I,E)=>{const G=Math.hypot(I[0]-A[0],I[1]-A[1])||1;return[A[0]+(I[0]-A[0])*E/G,A[1]+(I[1]-A[1])*E/G]};{const A=Math.hypot(i[0]-l[0],i[1]-l[1]),I=(i[0]-l[0])/A,E=(i[1]-l[1])/A,G=E,T=-I,z=r.doorway.at-r.doorway.width*.5,q=r.doorway.at+r.doorway.width*.5,_=k+r.doorway.height,R=y(l,i,z),D=y(l,i,q);fe(e,l,R,M,k-.3,S,k-.3,S,k,e,s),fe(e,D,i,M,k-.3,S,k-.3,S,k,e,s),fe(e,R,D,M,_,S,_,S,k,e,s),ke(e,l,i,M+.06,S,S,.07),Ke(n,l,R,M,k-.3,S),Ke(n,D,i,M,k-.3,S),Ke(n,R,D,M,_,S);const W=y(l,i,r.doorway.at);k0(d,W[0],W[1],I,E,r.doorway.width,.08,k-.05,_);for(const j of[-1,1]){const N=j*(r.doorway.width*.25);k0(a,W[0]+I*N+G*.03,W[1]+E*N+T*.03,I,E,r.doorway.width*.48,.05,k+.02,_-.02),k0(u,W[0]+I*(j*.08)+G*.065,W[1]+E*(j*.08)+T*.065,I,E,.025,.035,k+.95,k+1.15)}const C=(j,N)=>{const[B,V]=y(l,i,j);return[B+G*(M*.5),V+T*(M*.5),k+N]};{const[j,N,B]=C(5.5,1.93);cs(t,o,"rubbish",j,N,G,T,B,.72,.92,.026,t.base.steel,.018)}{const[j,N,B]=C(7.6,1.69);cs(t,o,"moto-p",j,N,G,T,B,.54,.54,.022,t.base.ceramicWhite,.008)}{const[j,N,B]=C(8.9,1.28);k0(p,j+G*.09,N+T*.09,I,E,.37,.18,B-.38,B+.38),k0(v,j+G*.185,N+T*.185,I,E,.16,.02,B+.04,B+.24);const[V,U,$]=C(8.95,2.06);cs(t,o,"extintor",V,U,G,T,$,.26,.34,.022,t.base.ceramicWhite,.008)}for(const j of[6.3,7.35,8.4]){const[N,B]=y(l,i,j),V=d0(N,B),U=.76,$=.16,Q=N+G*(M*.5),l0=B+T*(M*.5);k0(d,Q+G*.009,l0+T*.009,I,E,U,.02,V+.005,V+$),k0(e,Q+G*.02,l0+T*.02,I,E,U+.16,.032,V+$,V+$+.04);for(const S0 of[-1,1])k0(e,Q+I*(S0*(U*.5+.045))+G*.02,l0+E*(S0*(U*.5+.045))+T*.02,I,E,.09,.032,V-.02,V+$+.04)}{const[j,N,B]=C(3.24,1.97);k0(h,j+G*.06,N+T*.06,I,E,.3,.12,B-.23,B+.23),k0(p,j+G*.115,N+T*.115,I,E,.2,.02,B-.15,B+.15)}{const[j,N]=y(l,i,9.1);k0(e,j+G*(M*.5+.25),N+T*(M*.5+.25),I,E,1,.5,k-.25,k+.45,k),k0(o(t.base.soil),j+G*(M*.5+.25),N+T*(M*.5+.25),I,E,.86,.36,k+.41,k+.46)}}{const A=Math.min(d0(i[0],i[1]),d0(m[0],m[1]));fe(e,i,m,M,A-.3,S,A-.3,S,k,e,s),ke(e,i,m,M+.06,S,S,.07),Ke(n,i,m,M,A-.3,S)}{const A=d0(l[0],l[1]),I=d0(w[0],w[1]);fe(e,l,w,M,A-.3,S,I-.3,S,k,s,e),ke(e,l,w,M+.06,S,S,.07),Ke(n,l,w,M,A-.3,S,I-.3,S)}{const A=b[0]-m[0],I=b[1]-m[1],E=Math.hypot(A,I),G=A/E,T=I/E,z=-T,q=G,_=[m[0]+z*.16,m[1]+q*.16],R=[b[0]+z*.16,b[1]+q*.16];fe(s,_,R,.06,k-.05,Math.min(S,No(ko.wall.top)),k-.05,Math.min(S,No(ko.wall.top)),k,s,s);const[D,W]=_e(-.75,-.2);As(t.base.ironBlack,t.base.ceramicWhite,o,D,W,G,T,z,q,k+1.45,.7,.68)}{const A=Math.hypot(x[0]-b[0],x[1]-b[1]),I=(x[0]-b[0])/A,E=(x[1]-b[1])/A,G=E,T=-I,z=Math.min(d0(b[0],b[1]),d0(x[0],x[1])),q=r.streetDoor,_=Math.max(.02,q.at-q.width*.5),R=Math.min(A-.02,q.at+q.width*.5),D=y(b,x,_),W=y(b,x,R),C=z+q.height;_>.05&&(fe(e,b,D,M,z-.3,S,z-.3,S,k,e,s),Ke(n,b,D,M,z-.3,S)),A-R>.05&&(fe(e,W,x,M,z-.3,S,z-.3,S,k,e,s),Ke(n,W,x,M,z-.3,S)),fe(e,D,W,M,C,S,C,S,k,e,s),ke(e,b,x,M+.06,S,S,.07),Ke(n,D,W,M,C,S);const j=y(b,x,q.at);k0(d,j[0],j[1],I,E,q.width,.08,z-.05,C),k0(a,j[0]+G*(M*.5+.04),j[1]+T*(M*.5+.04),I,E,q.width+.1,.06,z+.02,C+.02);for(let U=-3;U<=3;U++){const $=U*(q.width/7);k0(f,j[0]+I*$+G*(M*.5+.075),j[1]+E*$+T*(M*.5+.075),I,E,.03,.018,z+.04,C)}const N=[b[0]-I*1.65+G*(M*.5+.09),b[1]-E*1.65+T*(M*.5+.09)],B=[x[0]-I*.35+G*(M*.5+.09),x[1]-E*.35+T*(M*.5+.09)];fe(d,N,B,.14,C+.02,C+.14);for(const U of[-.52,.52])k0(u,j[0]+I*U+G*(M*.5+.08),j[1]+E*U+T*(M*.5+.08),I,E,.09,.08,C-.04,C+.09);const V=y(b,x,1.9);k0(h,V[0]+G*(M*.5+.04),V[1]+T*(M*.5+.04),I,E,.14,.08,z+1.15,z+1.38),k0(d,V[0]+G*(M*.5+.07),V[1]+T*(M*.5+.07),I,E,.16,.14,z+2.38,z+2.52)}{const A=l,I=[-41.6,30.35],E=d0(A[0],A[1]),G=d0(I[0],I[1]),T=2.05,z=1.55;fe(e,A,I,.24,E-.3,E+T,G-.3,G+z,Math.min(E,G)),ke(e,A,I,.3,E+T,G+z,.07),Ke(n,A,I,.24,E-.3,E+T,G-.3,G+z);const q=I[0]-A[0],_=I[1]-A[1],R=Math.hypot(q,_),D=q/R,W=_/R,C=-W,j=D,N=o(t.base.pot),B=o(t.base.soil),V=o(t.leaf);V.seed=.65;for(let U=0;U<5;U++){const $=.14+U*.18,Q=c0(A[0],I[0],$)+C*.2,l0=c0(A[1],I[1],$)+j*.2,b0=d0(Q,l0)+1.05+U%2*.26;k0(N,Q,l0,D,W,.2,.16,b0-.16,b0-.04),k0(N,Q,l0,D,W,.26,.2,b0-.04,b0+.06),k0(B,Q,l0,D,W,.21,.15,b0+.04,b0+.08),k0(V,Q+C*.02,l0+j*.02,D,W,.24,.18,b0+.07,b0+.24)}}}function lh(t,o,e){const n=o(t.plaster),s=o(t.base.roof),c=o(t.maroonMetal),a=o(t.base.ironBlack),f=o(t.base.ironGreen),d=o(t.greyBin),u=o(t.base.steel),p=o(t.base.timberDark),v=o(t.base.timberBench),h=o(t.base.painted),r=Oe.recess.points,l=No(Oe.recess.top);for(let i=0;i+1<r.length;i++){const m=r[i],w=r[i+1],b=d0(m[0],m[1]),x=d0(w[0],w[1]);fe(e,m,w,Oe.recess.thickness,b-.3,l,x-.3,l,Math.min(b,x)),ke(e,m,w,Oe.recess.thickness+.06,l,l,.07)}{const i=r[0],m=r[1],w=m[0]-i[0],b=m[1]-i[1],x=Math.hypot(w,b),k=w/x,S=b/x,M=S,g=-k,y=[i[0]+k*.65+M*.34,i[1]+S*.65+g*.34],A=[m[0]-k*.75+M*.34,m[1]-S*.75+g*.34],I=d0(y[0],y[1])+.12,E=d0(A[0],A[1])+.12,G=.44;fe(e,y,A,.42,I-.3,I+G,E-.3,E+G,Math.min(I,E)),ke(e,y,A,.5,I+G,E+G,.07),Ke(n,y,A,.42,I-.3,I+G,E-.3,E+G);for(const T of[.16,.22]){const z=i[0]+k*.155+M*T,q=i[1]+S*.155+g*T;N0(h,Rt(z,I-.1,q),Rt(z,l-.04,q),.02,.02,8)}}{const i=Oe.buildings[0],m=i.ring,w=No(i.top),b=un(m),[x,k]=Ds(m),S=d0(x,k)+.12;So(n,n,m,b-.3,w,[],S);const M=an(Jo(m),!0),g=M.map(([$,Q])=>{const l0=$-x,S0=Q-k,b0=Math.hypot(l0,S0)||1;return[$+l0/b0*.18,Q+S0/b0*.18]}),y=M.map(([$,Q])=>[c0($,x,.32),c0(Q,k,.32)]);So(s,s,g,w-.06,w+.05);for(let $=0;$<g.length;$++){const Q=($+1)%g.length;s.quad(At(g[Q][0],w+.05,g[Q][1]),At(g[$][0],w+.05,g[$][1]),At(y[$][0],w+.24,y[$][1]),At(y[Q][0],w+.24,y[Q][1]))}s.horizontal(y,w+.24,!0);const A=m[3],I=m[2],E=I[0]-A[0],G=I[1]-A[1],T=Math.hypot(E,G),z=E/T,q=G/T,_=q,R=-z,D=Math.min(d0(A[0],A[1]),d0(I[0],I[1]))+.12,W=($,Q,l0,S0)=>{const b0=A[0]+z*$,V0=A[1]+q*$,K0=Math.min(D+l0,w-.16);k0(a,b0+_*.02,V0+R*.02,z,q,Q+.08,.05,D,K0+.04,D),k0(c,b0+_*.036,V0+R*.036,z,q,Q,.04,D+.02,K0,D),S0&&k0(a,b0+_*.058,V0+R*.058,z,q,.03,.02,D+.02,K0),As(t.base.ironBlack,t.yellowBin,o,b0+z*(Q*.26)+_*.055,V0+q*(Q*.26)+R*.055,z,q,_,R,(D+K0)*.56,.18,.22,.018)};W(1.42,1.78,2.04,!0),W(3.38,.94,1.88,!1);const C=m[0],j=m[1],N=1.15,B=8,V=[.06,.35,.65,.94],U=[];for(const $ of V){const Q=[c0(A[0],I[0],$),c0(A[1],I[1],$)],l0=[c0(C[0],j[0],$),c0(C[1],j[1],$)],S0=[];for(let b0=0;b0<=B;b0++){const V0=b0/B,K0=w+.1+Math.sin(V0*Math.PI)*N;S0.push(Rt(c0(Q[0],l0[0],V0),K0,c0(Q[1],l0[1],V0)))}U.push(S0);for(let b0=0;b0<B;b0++)N0(f,S0[b0],S0[b0+1],.018,.018,6)}for(let $=1;$<B;$++)for(let Q=0;Q+1<U.length;Q++)N0(f,U[Q][$],U[Q+1][$],.01,.01,5)}{const[i,m]=Oe.serviceGate.points,w=Math.min(d0(i[0],i[1]),d0(m[0],m[1]))+.12,b=w+Oe.serviceGate.height,x=m[0]-i[0],k=m[1]-i[1],S=Math.hypot(x,k),M=x/S,g=k/S,y=g,A=-M,I=(i[0]+m[0])*.5,E=(i[1]+m[1])*.5;k0(d,I,E,M,g,S,.08,w-.2,b),k0(a,I+y*.045,E+A*.045,M,g,.035,.025,w,b),k0(u,I+y*.045,E+A*.045,M,g,S+.06,.03,b-.05,b+.02)}{const i=Oe.buildings[1],m=i.ring,w=No(i.top),b=un(m),[x,k]=Ds(m),S=d0(x,k)+.12;So(n,n,m,b-.3,w,[],S);const M=an(Jo(m),!0);for(let D=0;D<M.length;D++)ke(n,M[D],M[(D+1)%M.length],.24,w,w,.06);const g=m[3],y=m[2],A=y[0]-g[0],I=y[1]-g[1],E=Math.hypot(A,I),G=A/E,T=I/E,z=T,q=-G,_=(g[0]+y[0])*.5,R=(g[1]+y[1])*.5;k0(a,_+z*.02,R+q*.02,G,T,.86,.04,S+.4,w-.25),k0(d,_+z*.036,R+q*.036,G,T,.78,.03,S+.44,w-.29)}{const[i,m]=Oe.slattedGate.points,w=d0(i[0],i[1]),b=d0(m[0],m[1]),x=Oe.slattedGate.height,k=m[0]-i[0],S=m[1]-i[1],M=Math.hypot(k,S),g=k/M,y=S/M,A=y,I=-g;fe(p,i,m,.08,w-.3,w+x,b-.3,b+x);const E=4;for(let T=0;T<=E;T++){const z=T/E,q=c0(i[0],m[0],z),_=c0(i[1],m[1],z),R=c0(w,b,z);k0(a,q,_,g,y,.09,.14,R-.3,R+x+.04)}const G=15;for(let T=0;T<G;T++){const z=.12+T/G*(x-.2),q=[i[0]+A*.055,i[1]+I*.055],_=[m[0]+A*.055,m[1]+I*.055];fe(v,q,_,.03,w+z,w+z+.09,b+z,b+z+.09)}}}function hh(t,o,e){const n=o(t.plaster),s=o(t.base.roof),c=o(t.base.terracotta),a=o(t.sandstone),f=o(t.concrete),d=o(t.base.ironBlack),u=o(t.base.ironGreen),p=o(t.base.steel),v=o(t.base.glass),h=o(t.base.timberDark),r=o(t.breezeBlock),l=ir.buildings,i=S=>l.find(M=>M.id===S),m=Oe.hotelWing.ring,w=No(Oe.hotelWing.top),b=un(m);So(e,s,m,b-.35,w,[],b),Is(n,m,b-.35,w,.14);{const S=m[2],M=m[1],g=M[0]-S[0],y=M[1]-S[1],A=Math.hypot(g,y),I=g/A,E=y/A,G=-E,T=I;k0(c,(S[0]+M[0])*.5+G*.08,(S[1]+M[1])*.5+T*.08,I,E,A+.2,.24,w-.14,w+.08);{const R=[S[0]+I*6+G*.14,S[1]+E*6+T*.14],D=[S[0]+I*27+G*.14,S[1]+E*27+T*.14],W=d0(R[0],R[1]),C=d0(D[0],D[1]);fe(a,R,D,.26,W-.3,W+.72,C-.3,C+.72,Math.min(W,C)),ke(f,R,D,.32,W+.72,C+.72,.05)}const z=cc.features.find(R=>R.id==="picasso-stone-plinth");if(z){const[R,D]=z.points,W=d0(R[0],R[1]),C=d0(D[0],D[1]);fe(a,R,D,.24,W-.3,W+z.height,C-.3,C+z.height,Math.min(W,C)),ke(f,R,D,.3,W+z.height,C+z.height,.05)}{const R=cc.ramp.ring,D=un(R),W=D+cc.ramp.rise,C=R[0],j=R[1],N=R[3],B=4;for(let $=0;$<B;$++){const Q=$/B,l0=($+1)/B,S0=c0(D+.16,W,l0),b0=[c0(C[0],j[0],Q),c0(C[1],j[1],Q)],V0=[c0(C[0],j[0],l0),c0(C[1],j[1],l0)],K0=[c0(N[0],R[2][0],l0),c0(N[1],R[2][1],l0)],Q0=[c0(N[0],R[2][0],Q),c0(N[1],R[2][1],Q)];vo(f,[At(b0[0],S0,b0[1]),At(Q0[0],S0,Q0[1]),At(K0[0],S0,K0[1]),At(V0[0],S0,V0[1])],0,D-.25)}const V=Rt(C[0],D+.96,C[1]),U=Rt(j[0],W+.96,j[1]);N0(d,V,U,.02,.02,8),N0(d,Rt(C[0],D+.52,C[1]),Rt(j[0],W+.52,j[1]),.014,.014,6);for(let $=0;$<=3;$++){const Q=$/3,l0=c0(C[0],j[0],Q),S0=c0(C[1],j[1],Q),b0=c0(D,W,Q);N0(d,Rt(l0,b0-.1,S0),Rt(l0,b0+.96,S0),.018,.018,6)}}const q=T,_=-G;for(const R of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const D=S[0]+I*R,W=S[1]+E*R,C=w-1.06,j=1.65,N=1.1,B=j*.5,V=N*.5;k0(e,D+G*.032,W+T*.032,I,E,j+.14,.06,C+V,C+V+.055),k0(e,D+G*.032,W+T*.032,I,E,j+.14,.06,C-V-.055,C-V);for(const Q of[-1,1])k0(e,D+I*(Q*(B+.035))+G*.032,W+E*(Q*(B+.035))+T*.032,I,E,.07,.06,C-V,C+V);const U=D+G*.024,$=W+T*.024;r.quadUV(At(U-q*B,C-V,$-_*B),At(U+q*B,C-V,$+_*B),At(U+q*B,C+V,$+_*B),At(U-q*B,C+V,$-_*B),[0,0],[j,0],[j,N],[0,N])}{const W=d0(-18.6,36.2),C=5.25;k0(f,-18.6,36.2,I,E,.34,.34,W-.2,W+.18),N0(u,Rt(-18.6,W+.14,36.2),Rt(-18.6,W+1.4,36.2),.07,.056,8),N0(p,Rt(-18.6,W+1.38,36.2),Rt(-18.6,W+C,36.2),.054,.038,8);const j=Rt(-18.6+G*.85,W+C+.24,36.2+T*.85);N0(p,Rt(-18.6,W+C-.06,36.2),j,.024,.018,6),k0(d,j.x+G*.14,j.z+T*.14,I,E,.22,.36,j.y-.04,j.y+.06),k0(o(t.base.ceramicWhite),j.x+G*.14,j.z+T*.14,I,E,.16,.26,j.y-.06,j.y-.035)}}const x=i("6465301UF1366N_part2");if(x){const S=x.ring,M=un(S),g=No(3.15);So(e,e,S,M-.35,g,[],M),Is(n,S,M-.35,g,.14);const y=an(Jo(S),!0),[A,I]=Ds(y),E=y.map(([z,q])=>{const _=z-A,R=q-I,D=Math.hypot(_,R)||1;return[z+_/D*.34,q+R/D*.34]});So(e,f,E,g-.18,g+.06);const G=S[7],T=S[0];N0(p,Rt(G[0],g+.95,G[1]),Rt(T[0],g+.95,T[1]),.02,.02,6);for(let z=0;z<=5;z++){const q=z/5,_=c0(G[0],T[0],q),R=c0(G[1],T[1],q);N0(p,Rt(_,g,R),Rt(_,g+.95,R),.016,.016,6)}if(y.length>=4){const z=y[2],q=y[3],_=q[0]-z[0],R=q[1]-z[1],D=Math.hypot(_,R)||1,W=_/D,C=R/D,j=R/D,N=-_/D;{const B=c0(z[0],q[0],.35),V=c0(z[1],q[1],.35),U=d0(B,V),$=1.56,Q=2.08;k0(d,B+j*.018,V+N*.018,W,C,$+.08,.036,U-.05,U+Q+.04),k0(p,B+j*.032,V+N*.032,W,C,$,.032,U+.01,U+Q-.01);const l0=11;for(let S0=0;S0<l0;S0++){const b0=c0(-$*.46,$*.46,S0/(l0-1));k0(S0%2===0?o(t.base.painted):p,B+W*b0+j*.052,V+C*b0+N*.052,W,C,.045,.016,U+.03,U+Q-.03)}k0(d,B+j*.058,V+N*.058,W,C,.024,.016,U+.02,U+Q-.02),k0(d,B+W*.08+j*.068,V+C*.08+N*.068,W,C,.035,.03,U+.96,U+1.12)}{const B=c0(z[0],q[0],.78),V=c0(z[1],q[1],.78),U=d0(B,V),$=.72,Q=.86,l0=U+.52;k0(d,B+j*.018,V+N*.018,W,C,$+.05,.034,l0-.025,l0+Q+.025);for(let S0=0;S0<9;S0++){const b0=c0(l0+.05,l0+Q-.05,S0/8);k0(p,B+j*.038,V+N*.038,W,C,$-.02,.022,b0-.018,b0+.018)}}}{const z=Do.ax,q=Do.az;si(t,o,-10.1,49.2,z,q,1.38,1.04,1.34),si(t,o,-9.1,50.6,z,q,1.38,1.04,1.34)}}const k=i("6465301UF1366N_part4");if(k){const S=k.ring,M=un(S),g=No(12.8);So(e,f,S,M-.4,g,[],M),Is(n,S,M-.4,g,.16);const y=an(Jo(S),!0);for(let _=0;_<y.length;_++){const R=y[_],D=y[(_+1)%y.length];fe(e,R,D,.32,g-.05,g+.55),ke(c,R,D,.4,g+.55,g+.55,.08)}const A=(_,R,D,W,C,j)=>{const N=R[0]-_[0],B=R[1]-_[1],V=Math.hypot(N,B),U=N/V,$=B/V,Q=[No(4.1),No(6.95),No(9.8)],l0=(V-1.6)/C;for(const V0 of Q){const K0=(_[0]+R[0])*.5+D*(j*.5),Q0=(_[1]+R[1])*.5+W*(j*.5);k0(e,K0,Q0,U,$,V-.25,j,V0-.24,V0),k0(f,K0,Q0,U,$,V-.4,j-.08,V0-.27,V0-.235);const ut=V0+.09,P0=V0+1.04,ft=_[0]+U*.3+D*(j-.06),gt=_[1]+$*.3+W*(j-.06),L0=R[0]-U*.3+D*(j-.06),A0=R[1]-$*.3+W*(j-.06);N0(p,Rt(ft,P0,gt),Rt(L0,P0,A0),.024,.024,6),N0(p,Rt(ft,ut,gt),Rt(L0,ut,A0),.016,.016,6);const wt=Math.floor((V-.6)/.28);for(let ot=0;ot<=wt;ot++){const Y0=ot/wt,st=c0(ft,L0,Y0),H0=c0(gt,A0,Y0),H=ot%12===0?.02:.01;N0(p,Rt(st,V0,H0),Rt(st,P0,H0),H,H,4)}for(let ot=0;ot<=C;ot++){const Y0=.8+ot*l0,st=_[0]+U*Y0+D*(j*.48),H0=_[1]+$*Y0+W*(j*.48);if(k0(e,st,H0,U,$,.2,j*.94,V0,V0+2.68),k0(n,st,H0,U,$,.05,j*.75,V0+.06,V0+2.55),ot<C){const H=.8+(ot+.5)*l0,J=_[0]+U*H,o0=_[1]+$*H,a0=l0*.74;k0(f,J+D*.018,o0+W*.018,U,$,l0-.22,.035,V0,V0+2.64),k0(d,J+D*.032,o0+W*.032,U,$,a0+.04,.04,V0+.01,V0+2.24),k0(v,J+D*.056,o0+W*.056,U,$,a0-.04,.025,V0+.04,V0+2.19),k0(h,J+D*.072,o0+W*.072,U,$,a0+.06,.055,V0+2.18,V0+2.25),k0(h,J+D*.072,o0+W*.072,U,$,a0+.06,.055,V0,V0+.05);for(const y0 of[-.5,-.16,.16,.5])k0(h,J+U*(y0*a0)+D*.074,o0+$*(y0*a0)+W*.074,U,$,.052,.055,V0+.04,V0+2.2)}}}const S0=(_[0]+R[0])*.5+D*(j*.52),b0=(_[1]+R[1])*.5+W*(j*.52);k0(e,S0,b0,U,$,V-.15,j+.12,g-.26,g),k0(f,S0,b0,U,$,V-.3,j,g-.29,g-.255)},I=[-20.86,10.89],E=[11.55,48.76],G=Math.hypot(E[0]-I[0],E[1]-I[1]);A(I,E,-37.87/G,(E[0]-I[0])/G,11,1.65);const T=[-20,10.16],z=[-9.34,1.2],q=Math.hypot(z[0]-T[0],z[1]-T[1]);A(T,z,(z[1]-T[1])/q,-10.66/q,3,1.35)}}function fh(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),c=o(t.base.ironBlack),a=o(t.base.steel),f=o(t.base.painted),d=o(t.base.timberDark),u=o(t.base.awning);{const[p,v]=jn.tower.centre,h=jn.tower.turn*Math.PI/180,r=Math.cos(h),l=Math.sin(h),i=No(jn.tower.top),m=d0(p,v),w=m-.55,b=2.7*.5,x=2.15*.5,k=(q,_,R)=>[p+q*r-_*l,R,v+q*l+_*r],S=[[-1,-1],[1,-1],[1,1],[-1,1]],M=S.map(([q,_])=>k(q*b,_*b,w)),g=S.map(([q,_])=>k(q*x,_*x,i));for(let q=0;q<4;q++){const _=(q+1)%4;e.quadUV(M[_],M[q],g[q],g[_],[0,w-m],[2.7,w-m],[2.42,i-m],[.28,i-m])}e.quad(g[0],g[3],g[2],g[1]),e.quad(M[0],M[1],M[2],M[3]),k0(n,p,v,r,l,1.85,1.85,w,i-.12,m),k0(e,p,v,r,l,2.3,2.3,i-.16,i+.06);const y=i-1.56,A=i-.34,I=((y+A)*.5-w)/(i-w),E=c0(b,x,I),G=[{nx:l,nz:-r,tx:r,tz:l},{nx:r,nz:l,tx:-l,tz:r},{nx:-l,nz:r,tx:-r,tz:-l},{nx:-r,nz:-l,tx:l,tz:-r}];for(const q of G)for(const _ of[-.36,0,.36]){const R=p+q.nx*(E+.012)+q.tx*_,D=v+q.nz*(E+.012)+q.tz*_;k0(c,R+q.nx*.008,D+q.nz*.008,q.tx,q.tz,.13,.036,y,A);for(const W of[-1,1])k0(e,R+q.tx*(W*.088)+q.nx*.032,D+q.tz*(W*.088)+q.nz*.032,q.tx,q.tz,.048,.075,y-.04,A+.04);k0(e,R+q.nx*.034,D+q.nz*.034,q.tx,q.tz,.224,.078,A,A+.05),k0(e,R+q.nx*.034,D+q.nz*.034,q.tx,q.tz,.224,.078,y-.05,y)}const T=i+2.85;k0(a,p,v,r,l,.24,.24,i+.04,i+.12),N0(a,Rt(p,i+.06,v),Rt(p,T,v),.032,.018,8);const z=(q,_,R,D,W)=>{const C=-R,j=_;N0(a,Rt(p-_*D*.4,q,v-R*D*.4),Rt(p+_*D*.6,q,v+R*D*.6),.014,.012,6);for(let N=0;N<W;N++){const B=N/(W-1),V=p+_*c0(-D*.38,D*.56,B),U=v+R*c0(-D*.38,D*.56,B),$=c0(.44,.19,B);N0(a,Rt(V-C*$,q,U-j*$),Rt(V+C*$,q,U+j*$),.009,.009,5)}};z(i+1.88,r,l,1.35,6),z(i+2.58,-l,r,1.05,5)}{const p=R1.ninetyMiles,v=p.ring,h=No(p.top),r=un(v);So(e,e,v,r-.55,h,[],r),Is(n,v,r-.55,h,.14);const l=an(Jo(v),!0);for(let q=0;q<l.length;q++){const _=l[q],R=l[(q+1)%l.length];ke(e,_,R,.28,h,h,.08)}const i=v[0],m=v[1],w=m[0]-i[0],b=m[1]-i[1],x=Math.hypot(w,b),k=w/x,S=b/x,[M,g]=Ds(v);let y=b/x,A=-w/x;((i[0]+m[0])*.5-M)*y+((i[1]+m[1])*.5-g)*A<0&&(y=-y,A=-A);const I=R1.sign,E=i[0]+k*I.along,G=i[1]+S*I.along;cs(t,o,"90miles",E,G,y,A,h-I.below-I.height*.5,I.width,I.height,.032,t.base.ironBlack,.02);const T=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],z=[2.45,2.2,2];for(let q=0;q+1<T.length;q++){const _=T[q],R=T[q+1],D=d0(_[0],_[1]),W=d0(R[0],R[1]),C=z[q];fe(e,_,R,.26,D-.55,D+C,W-.55,W+C,Math.min(D,W)),ke(e,_,R,.32,D+C,W+C,.07),Ke(n,_,R,.26,D-.55,D+C,W-.55,W+C);const j=R[0]-_[0],N=R[1]-_[1],B=Math.hypot(j,N),V=j/B,U=N/B,$=U,Q=-V,l0=(_[0]+R[0])*.5,S0=(_[1]+R[1])*.5,b0=(D+W)*.5;if(q===0){k0(c,l0+$*.132,S0+Q*.132,V,U,1.42,.045,b0-.08,b0+2.1);for(const gt of[-1,1])k0(f,l0+V*(gt*.33)+$*.15,S0+U*(gt*.33)+Q*.15,V,U,.62,.036,b0-.02,b0+2.04);k0(e,l0+$*.165,S0+Q*.165,V,U,1.56,.075,b0+2.1,b0+2.2);const V0=1.45,K0=.98,Q0=[l0-V*V0+$*.14,S0-U*V0+Q*.14],ut=[l0+V*V0+$*.14,S0+U*V0+Q*.14],P0=[ut[0]+$*K0,ut[1]+Q*K0],ft=[Q0[0]+$*K0,Q0[1]+Q*K0];vo(u,[At(Q0[0],b0+2.38,Q0[1]),At(ut[0],b0+2.38,ut[1]),At(P0[0],b0+2.04,P0[1]),At(ft[0],b0+2.04,ft[1])],.055),fe(u,ft,P0,.035,b0+1.88,b0+2.04),N0(c,Rt(ft[0],b0+2,ft[1]),Rt(P0[0],b0+2,P0[1]),.018,.018,6);for(const[gt,L0]of[[Q0,ft],[ut,P0]])N0(c,Rt(gt[0],b0+2.06,gt[1]),Rt(L0[0],b0+2,L0[1]),.014,.014,6),N0(c,Rt(gt[0],b0+1.72,gt[1]),Rt(L0[0],b0+2,L0[1]),.012,.012,6)}else q===1&&(k0(c,l0+$*.132,S0+Q*.132,V,U,1.08,.05,b0-.08,b0+1.92),k0(d,l0+$*.15,S0+Q*.15,V,U,.98,.04,b0-.02,b0+1.88))}}{const p=R1.gardenWall,v=p.points;for(let h=0;h+1<v.length;h++){const r=v[h],l=v[h+1],i=d0(r[0],r[1]),m=d0(l[0],l[1]);fe(e,r,l,p.thickness,i-.45,i+p.height,m-.45,m+p.height,Math.min(i,m)),ke(e,r,l,p.thickness+.06,i+p.height,m+p.height,.07),Ke(n,r,l,p.thickness,i-.45,i+p.height,m-.45,m+p.height)}for(const h of[v[0],v[v.length-1]]){const r=d0(h[0],h[1]);k0(e,h[0],h[1],1,0,.34,.34,r-.45,r+p.height+.12,r),k0(s,h[0],h[1],1,0,.4,.4,r+p.height+.12,r+p.height+.18)}}}function dh(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),c=o(t.concrete),a=o(t.sandstone),f=o(t.base.ironGreen),d=o(t.base.ironBlack),u=o(t.base.painted);{const v=jn.eastTerrace,h=v.ring,r=[h[2],h[1],h[0]];for(let D=0;D+1<r.length;D++){const W=r[D],C=r[D+1],j=Math.hypot(C[0]-W[0],C[1]-W[1]),N=Math.max(1,Math.round(j/5));for(let B=0;B<N;B++){const V=[c0(W[0],C[0],B/N),c0(W[1],C[1],B/N)],U=[c0(W[0],C[0],(B+1)/N),c0(W[1],C[1],(B+1)/N)],$=d0(V[0],V[1]),Q=d0(U[0],U[1]);fe(e,V,U,v.wallThickness,$-.35,$+v.wallHeight,Q-.35,Q+v.wallHeight,Math.min($,Q)),ke(s,V,U,v.wallThickness+.08,$+v.wallHeight,Q+v.wallHeight,.07),Ke(n,V,U,v.wallThickness,$-.35,$+v.wallHeight,Q-.35,Q+v.wallHeight)}}const l=un(h);So(c,c,h,l-.3,l+.14);const i=ir.buildings.find(D=>D.id==="6465801UF1366N_part3"),m=h[3],w=h[4],x=(d0(m[0],m[1])+d0(w[0],w[1]))*.5+3.6;if(i){const D=un(i.ring);So(e,e,i.ring,D-.35,x,[],D),Is(n,i.ring,D-.35,x,.14)}const k=w[0]-m[0],S=w[1]-m[1],M=Math.hypot(k,S),g=k/M,y=S/M,A=-y,I=g,E=1.8,G=.2,T=[m[0]-g*.2,m[1]-y*.2],z=[w[0]+g*.2,w[1]+y*.2],q=[z[0]+A*E,z[1]+I*E],_=[T[0]+A*E,T[1]+I*E];vo(n,[At(T[0],x,T[1]),At(_[0],x,_[1]),At(q[0],x,q[1]),At(z[0],x,z[1])],G);const R=x-G;for(let D=.9;D<=M-.5;D+=2.6){const W=[m[0]+g*D-A*.08,m[1]+y*D-I*.08],C=[m[0]+g*D+A*(E-.14),m[1]+y*D+I*(E-.14)];fe(n,W,C,.22,R-.34,R+.02,R-.22,R+.02)}}const p=fn(34.65,-2.78);{const v=jc.points,h=[v[0],v[1],p],r=jc.thickness,l=(i,m,w,b,x,k,S)=>{const M=d0(i[0],i[1])+.12,g=i[0]+b*(r*.5),y=i[1]+x*(r*.5);k0(d,g+b*.012,y+x*.012,m,w,k+.08,.03,M-.04,M+S+.04),k0(e,g+b*.04,y+x*.04,m,w,k+.22,.075,M+S+.03,M+S+.13);for(const A of[-1,1]){k0(e,g+m*(A*(k*.5+.065))+b*.038,y+w*(A*(k*.5+.065))+x*.038,m,w,.09,.07,M-.04,M+S+.06);const I=g+m*(A*k*.25)+b*.025,E=y+w*(A*k*.25)+x*.025;k0(u,I,E,m,w,k*.47,.035,M,M+S);for(const[G,T]of[[.14,S*.44],[S*.52,S-.14]])k0(d,I+b*.018,E+x*.018,m,w,k*.34,.012,M+G,M+T),k0(u,I+b*.022,E+x*.022,m,w,k*.3,.014,M+G+.025,M+T-.025)}k0(d,g+b*.044,y+x*.044,m,w,.018,.012,M,M+S)};for(let i=0;i+1<h.length;i++){const m=h[i],w=h[i+1],b=w[0]-m[0],x=w[1]-m[1],k=Math.hypot(b,x),S=b/k,M=x/k,g=M,y=-S,A=Math.max(2,Math.round(k/4.2));for(let I=0;I<A;I++){const E=[c0(m[0],w[0],I/A),c0(m[1],w[1],I/A)],G=[c0(m[0],w[0],(I+1)/A),c0(m[1],w[1],(I+1)/A)],T=d0((E[0]+G[0])*.5,(E[1]+G[1])*.5),z=i===1&&I===A-1?2.38:i===1?2.22:2.12,q=T+z,_=Math.min(d0(E[0],E[1]),d0(G[0],G[1]));fe(e,E,G,r,_-.45,q,_-.45,q,_),ke(e,E,G,r+.08,q,q,.08),Ke(n,E,G,r,_-.45,q);const R=d0(E[0],E[1]);k0(e,E[0]+g*.09,E[1]+y*.09,S,M,.38,r+.2,R-.45,q+.1,R),k0(e,E[0]+g*.09,E[1]+y*.09,S,M,.44,r+.26,q+.1,q+.16)}if(i===h.length-2){const I=d0(w[0],w[1]),E=2.46;k0(e,w[0]+g*.08,w[1]+y*.08,S,M,.46,r+.24,I-.45,I+E,I),k0(e,w[0]+g*.08,w[1]+y*.08,S,M,.52,r+.3,I+E,I+E+.08,I);const G=[w[0]-g*4.2,w[1]-y*4.2],T=d0(G[0],G[1]);fe(e,w,G,.28,I-.45,I+2.25,T-.45,T+2.25,Math.min(I,T)),ke(e,w,G,.34,I+2.25,T+2.25,.07),Ke(n,w,G,.28,I-.45,I+2.25,T-.45,T+2.25)}i===1&&(l([c0(m[0],w[0],.72),c0(m[1],w[1],.72)],S,M,g,y,1.62,1.98),l([c0(m[0],w[0],.28),c0(m[1],w[1],.28)],S,M,g,y,1.5,1.88))}}{const v=fn(35.65,-2.92),h=[p,v,[23.2,98.8],[18.5,99.6],[11.5,102]],r=.78,l=1.38;for(let i=0;i+1<h.length;i++){const m=h[i],w=h[i+1],b=d0(m[0],m[1]),x=d0(w[0],w[1]),k=Math.min(b,x);fe(a,m,w,.34,b-.4,b+r,x-.4,x+r,k),ke(c,m,w,.4,b+r,x+r,.06);const S=Math.hypot(w[0]-m[0],w[1]-m[1]),M=b+r+.06+l,g=x+r+.06+l,y=b+r+.14,A=x+r+.14;N0(f,Rt(m[0],M,m[1]),Rt(w[0],g,w[1]),.022,.022,6),N0(f,Rt(m[0],y,m[1]),Rt(w[0],A,w[1]),.018,.018,6);const I=Math.max(1,Math.round(S/2.2));for(let G=0;G<=I;G++){const T=G/I,z=c0(m[0],w[0],T),q=c0(m[1],w[1],T),_=c0(b+r+.04,x+r+.04,T),R=c0(M+.04,g+.04,T);k0(f,z,q,1,0,.055,.055,_,R)}const E=Math.max(2,Math.floor(S/.15));for(let G=1;G<E;G++){const T=G/E,z=c0(m[0],w[0],T),q=c0(m[1],w[1],T),_=c0(y,A,T),R=c0(M,g,T);N0(f,Rt(z,_,q),Rt(z,R,q),.01,.01,4)}}}}function uh(t,o,e){const n=o(t.plaster),s=o(t.base.roof),c=o(t.base.terracotta),a=o(t.concrete),f=o(t.greyBin),d=o(t.base.glass),u=o(t.base.timberDark),p=o(t.base.timber),v=o(t.azulejo),h=o(t.base.ironBlack),r=o(t.base.ironGreen),l=o(t.base.steel),i=o(t.base.lawn),m=ir.buildings;for(const w of m){if(!w.floors||w.floors<=0||!w.ring||w.ring.length<3||K3.has(w.id)||J3.has(w.id))continue;const b=Jo(w.ring);if(b.length<3||Math.abs(Mo(b))<1)continue;const[x,k,S,M]=gr(b),[g,y]=Ds(b),A=g>=-118&&S>=-118,I=g>=-136&&y<=-25;if(!A&&!I||x>44||M<-85||k>106)continue;const E=un(b),G=d0(g,y),T=w.floors>=5,z=w.id==="6364501UF1366S_part5",q=w.id==="6365201UF1366N_part2",_=w.id==="6265501UF1366N_part4",R=w.id==="6265501UF1366N_part5",D=T?Ue(w.floors,5,11)*3.05:_?3.45:w.floors===1?3.25:6.15,W=G+D,C=z||_||R,j=_||R||z||q||T,N=j?e:n;if(So(N,T?a:C?N:s,b,E-.45,W,w.holes??[],E),j&&Is(n,b,E-.45,W,.14),T){const B=an(b,!0);for(let V=0;V<B.length;V++){const U=B[V],$=B[(V+1)%B.length];fe(e,U,$,.34,W-.05,W+.7),ke(e,U,$,.4,W+.7,W+.7,.07);const Q=$[0]-U[0],l0=$[1]-U[1],S0=Math.hypot(Q,l0);if(S0<4.5)continue;const b0=Q/S0,V0=l0/S0,K0=l0/S0,Q0=-Q/S0,ut=Math.min(w.floors,10),P0=1.25,ft=Math.max(2,Math.floor((S0-1.2)/3.8)),gt=(S0-1.2)/ft;for(let L0=1;L0<ut;L0++){const A0=G+L0*3.05;k0(e,(U[0]+$[0])*.5+K0*(P0*.5),(U[1]+$[1])*.5+Q0*(P0*.5),b0,V0,S0-.5,P0,A0-.2,A0+.04),k0(a,(U[0]+$[0])*.5+K0*(P0*.5),(U[1]+$[1])*.5+Q0*(P0*.5),b0,V0,S0-.65,P0-.08,A0-.23,A0-.195);const wt=U[0]+b0*.45+K0*(P0-.06),ot=U[1]+V0*.45+Q0*(P0-.06),Y0=$[0]-b0*.45+K0*(P0-.06),st=$[1]-V0*.45+Q0*(P0-.06);N0(l,Rt(wt,A0+1.04,ot),Rt(Y0,A0+1.04,st),.022,.022,5),N0(l,Rt(wt,A0+.12,ot),Rt(Y0,A0+.12,st),.015,.015,5);const H0=Math.max(4,Math.floor((S0-.9)/.55));for(let H=0;H<=H0;H++){const J=H/H0,o0=c0(wt,Y0,J),a0=c0(ot,st,J);N0(l,Rt(o0,A0+.04,a0),Rt(o0,A0+1.04,a0),.011,.011,4)}for(let H=0;H<=ft;H++){const J=.6+H*gt;if(k0(e,U[0]+b0*J+K0*(P0*.48),U[1]+V0*J+Q0*(P0*.48),b0,V0,.18,P0*.92,A0+.04,A0+2.86),H<ft){const o0=.6+(H+.5)*gt,a0=U[0]+b0*o0,y0=U[1]+V0*o0,t0=gt*.72;k0(a,a0+K0*.016,y0+Q0*.016,b0,V0,gt-.2,.032,A0+.04,A0+2.8),k0(h,a0+K0*.03,y0+Q0*.03,b0,V0,t0,.036,A0+.06,A0+2.26),k0(d,a0+K0*.052,y0+Q0*.052,b0,V0,t0-.08,.024,A0+.1,A0+2.22),k0(u,a0+K0*.066,y0+Q0*.066,b0,V0,t0+.04,.045,A0+2.2,A0+2.27);for(const x0 of[-.5,0,.5])k0(u,a0+b0*(x0*t0)+K0*.066,y0+V0*(x0*t0)+Q0*.066,b0,V0,.05,.045,A0+.08,A0+2.22)}}}}}else{const B=an(b,!0);if(C)for(let V=0;V<B.length;V++){const U=B[V],$=B[(V+1)%B.length];fe(e,U,$,.28,W-.05,W+.34),ke(e,U,$,.34,W+.34,W+.34,.07)}else eh(s,c,b,W,w.holes??[]);for(let V=0;V<B.length;V++){if(z&&(V===4||V===8||V===19)||q&&(V===0||V===6)||_||R)continue;const U=B[V],$=B[(V+1)%B.length],Q=$[0]-U[0],l0=$[1]-U[1],S0=Math.hypot(Q,l0);if(S0<3.6)continue;const b0=(U[0]+$[0])*.5,V0=(U[1]+$[1])*.5;if(b0<-122||b0>34||V0<-75||V0>92)continue;const K0=Q/S0,Q0=l0/S0,ut=l0/S0,P0=-Q/S0,ft=d0(b0,V0),gt=Math.min(3,Math.max(1,Math.floor((S0-1.2)/3.4)));for(let L0=0;L0<gt;L0++){const A0=(L0+.5)/gt,wt=c0(U[0],$[0],A0),ot=c0(U[1],$[1],A0),Y0=d0(wt,ot);oi(t,o,wt,ot,K0,Q0,ut,P0,Y0+1.05,1.05,1.2,!0),w.floors>=2&&oi(t,o,wt,ot,K0,Q0,ut,P0,Y0+3.95,1.05,1.2,!0)}S0>5&&V===0&&As(t.base.timberDark,t.base.ceramicWhite,o,U[0]+K0*.75,U[1]+Q0*.75,K0,Q0,ut,P0,ft+1.55,.24,.18,.025)}if(_){const V=B[0],U=B[1],$=U[0]-V[0],Q=U[1]-V[1],l0=Math.hypot($,Q)||1,S0=$/l0,b0=Q/l0,V0=Q/l0,K0=-$/l0;{const Q0=c0(V[0],U[0],.84),ut=c0(V[1],U[1],.84),P0=d0(Q0,ut),ft=1.02,gt=2.08;k0(h,Q0+V0*.02,ut+K0*.02,S0,b0,ft+.08,.04,P0-.05,P0+gt+.04),k0(p,Q0+V0*.036,ut+K0*.036,S0,b0,ft,.04,P0,P0+gt);for(const L0 of[-.46,0,.46])k0(u,Q0+S0*(L0*ft)+V0*.056,ut+b0*(L0*ft)+K0*.056,S0,b0,.045,.018,P0+.02,P0+gt-.02);k0(l,Q0-S0*.36+V0*.068,ut-b0*.36+K0*.068,S0,b0,.03,.035,P0+.98,P0+1.12),As(t.base.ironBlack,t.base.ceramicWhite,o,Q0-S0*.72,ut-b0*.72,S0,b0,V0,K0,P0+1.56,.22,.16,.02),k0(h,Q0-S0*.72+V0*.08,ut-b0*.72+K0*.08,S0,b0,.14,.14,P0+1.78,P0+2.04)}{const Q0=c0(V[0],U[0],.48),ut=c0(V[1],U[1],.48);Ys(t,o,Q0,ut,S0,b0,V0,K0,d0(Q0,ut)+1.02,1.56,1.16,.16);const P0=c0(V[0],U[0],.16),ft=c0(V[1],U[1],.16);Ys(t,o,P0,ft,S0,b0,V0,K0,d0(P0,ft)+1.04,.9,1.08,.24)}{const Q0=c0(V[0],U[0],.52)-V0*1.4,ut=c0(V[1],U[1],.52)-K0*1.4,P0=2.45;k0(e,Q0,ut,S0,b0,3.6,3.2,W-.1,W+P0,G),k0(n,Q0,ut,S0,b0,3.3,2.9,W-.1,W+P0-.08,G),k0(e,Q0,ut,S0,b0,3.74,3.34,W+P0,W+P0+.07,G),Ys(t,o,Q0+V0*1.6,ut+K0*1.6,S0,b0,V0,K0,W+.72,.78,1.02,.32)}if(B.length>=8){const Q0=B[7],ut=B[0],P0=ut[0]-Q0[0],ft=ut[1]-Q0[1],gt=Math.hypot(P0,ft)||1,L0=P0/gt,A0=ft/gt,wt=ft/gt,ot=-P0/gt,Y0=(Q0[0]+ut[0])*.5,st=(Q0[1]+ut[1])*.5;Ys(t,o,Y0,st,L0,A0,wt,ot,d0(Y0,st)+1.05,1.15,1.12,.22)}}if(R)for(let V=0;V<B.length;V++){const U=B[V],$=B[(V+1)%B.length],Q=$[0]-U[0],l0=$[1]-U[1],S0=Math.hypot(Q,l0);if(S0<3)continue;const b0=Q/S0,V0=l0/S0,K0=l0/S0,Q0=-Q/S0;if(K0<.25&&Q0>-.25)continue;const ut=(U[0]+$[0])*.5,P0=(U[1]+$[1])*.5,ft=d0(ut,P0);Ys(t,o,ut,P0,b0,V0,K0,Q0,ft+3.85,1.05,1.18,.24)}if(q){const V=ks.southGableWall,[U,$]=V.wallStart,[Q,l0]=V.wallEnd,S0=Q-U,b0=l0-$,V0=Math.hypot(S0,b0)||1,K0=S0/V0,Q0=b0/V0,ut=b0/V0,P0=-S0/V0,ft=-ut,gt=-P0,L0=o(t.base.painted),A0=V.window,wt=c0(U,Q,A0.t),ot=c0($,l0,A0.t),Y0=d0(wt,ot),st=A0.width*.5,H0=Y0+A0.sillHeight,H=Y0+A0.springHeight,J=A0.archTopHeight-A0.springHeight,o0=10;for(let t0=0;t0<o0;t0++){const x0=-st+A0.width*t0/o0,C0=-st+A0.width*(t0+1)/o0,q0=(x0+C0)*.5,U0=C0-x0+.004,D0=q0/st,X0=H+J*Math.sqrt(Math.max(0,1-D0*D0));k0(d,wt+K0*q0+ut*.015,ot+Q0*q0+P0*.015,K0,Q0,U0,.03,H0+.01,X0);const B0=st+.07,xt=q0/B0,tt=H+(J+.08)*Math.sqrt(Math.max(0,1-xt*xt));k0(e,wt+K0*q0+ut*.025,ot+Q0*q0+P0*.025,K0,Q0,U0+.012,.05,X0,tt)}k0(e,wt+ut*.045,ot+P0*.045,K0,Q0,A0.width+.14,.09,H0-.05,H0+.01);const a0=A0.grilleDepth,y0=H+.04;for(let t0=0;t0<A0.verticalBars;t0++){const x0=c0(-st,st,t0/(A0.verticalBars-1)),C0=wt+K0*x0+ut*a0,q0=ot+Q0*x0+P0*a0;N0(h,Rt(C0,H0+.01,q0),Rt(C0,y0,q0),.01,.01,6)}for(let t0=0;t0<A0.horizontalBars;t0++){const x0=c0(H0+.06,y0-.06,t0/(A0.horizontalBars-1));N0(h,Rt(wt-K0*(st+.015)+ut*a0,x0,ot-Q0*(st+.015)+P0*a0),Rt(wt+K0*(st+.015)+ut*a0,x0,ot+Q0*(st+.015)+P0*a0),.011,.011,6)}for(const t0 of[-1,1])for(const x0 of[H0+.12,y0-.1]){const C0=wt+K0*(t0*st),q0=ot+Q0*(t0*st);N0(h,Rt(C0,x0,q0),Rt(C0+ut*a0,x0,q0+P0*a0),.009,.009,5)}{const t0=c0(U,Q,.91),x0=c0($,l0,.91),C0=d0(t0,x0),q0=C0+.44,U0=C0+1.04;k0(L0,t0+ut*.011,x0+P0*.011,K0,Q0,.44,.022,q0-.01,U0+.01),k0(h,t0+ut*.014,x0+P0*.014,K0,Q0,.38,.024,q0+.025,U0-.025),k0(L0,t0+ut*.018,x0+P0*.018,K0,Q0,.35,.028,q0+.038,U0-.038),k0(l,t0-K0*.12+ut*.033,x0-Q0*.12+P0*.033,K0,Q0,.03,.01,(q0+U0)*.5-.028,(q0+U0)*.5+.028)}{const t0=V.downpipe,x0=c0(U,Q,t0.t)+ut*t0.offsetFromWall,C0=c0($,l0,t0.t)+P0*t0.offsetFromWall,q0=d0(x0,C0);N0(L0,Rt(x0,q0+t0.bottomHeight,C0),Rt(x0,q0+t0.topHeight,C0),t0.radius,t0.radius,10),N0(L0,Rt(x0,q0+t0.topHeight-.1,C0),Rt(x0,q0+t0.topHeight+.02,C0),t0.radius*1.15,t0.radius*1.55,10);for(const U0 of[.14,.52,.88]){const D0=q0+c0(t0.bottomHeight,t0.topHeight,U0);N0(L0,Rt(x0,D0-.015,C0),Rt(x0,D0+.015,C0),t0.radius*1.18,t0.radius*1.18,10)}}for(let x0=0;x0<6;x0++){const C0=[c0(U,Q,x0/6)+ut*.015,c0($,l0,x0/6)+P0*.015],q0=[c0(U,Q,(x0+1)/6)+ut*.015,c0($,l0,(x0+1)/6)+P0*.015],U0=d0(C0[0],C0[1]),D0=d0(q0[0],q0[1]);fe(f,C0,q0,.03,U0-.06,U0+.14,D0-.06,D0+.14,Math.min(U0,D0))}{const t0=[U+ft*.14,$+gt*.14],x0=[Q+ft*.14,l0+gt*.14];ke(e,t0,x0,.34,W+.06,W+.06,.14);const C0=Math.floor((V0-.6)/.22);for(let q0=0;q0<=C0;q0++){const U0=.04+.92*(q0/Math.max(1,C0)),D0=c0(U,Q,U0),X0=c0($,l0,U0);N0(c,Rt(D0+ft*.24,W+.14,X0+gt*.24),Rt(D0+ft*.95,W+.34,X0+gt*.95),.085,.08,6)}}{const t0=c0(U,Q,.56)+ft*1.15,x0=c0($,l0,.56)+gt*1.15,C0=W-.05,q0=W+1.08;k0(e,t0,x0,K0,Q0,1.18,.64,C0,q0,G),k0(n,t0,x0,K0,Q0,.9,.36,C0,q0-.08,G),k0(e,t0,x0,K0,Q0,1.24,.7,q0-.08,q0+.04,G);const U0=q0+.04,D0=U0+.36,X0=.44,B0=.52;k0(h,t0,x0,K0,Q0,X0*.62,B0*.78,U0,U0+.22);const xt=6;for(let tt=0;tt<xt;tt++){const Z0=tt/xt,rt=(tt+1)/xt,Pt=(Z0+rt)*.5,Mt=X0*(1-Pt*.85),Ot=c0(U0,D0,Z0),Ct=c0(U0,D0,rt)+.015;for(const et of[-1,1]){const St=et*(Mt*.5);k0(c,t0+K0*St,x0+Q0*St,K0,Q0,.075,B0,Ot,Ct)}}N0(c,Rt(t0-ft*(B0*.52),D0+.02,x0-gt*(B0*.52)),Rt(t0+ft*(B0*.52),D0+.02,x0+gt*(B0*.52)),.055,.055,6)}{const t0=ie(136.15,-1.9),x0=ie(139.55,-1.9),C0=ie(136.15,-4.1),q0=ie(139.55,-4.1),U0=.44,D0=d0(t0[0],t0[1]),X0=d0(x0[0],x0[1]),B0=d0(C0[0],C0[1]);fe(e,t0,x0,.28,D0-.35,D0+U0,X0-.35,X0+U0,Math.min(D0,X0)),ke(e,t0,x0,.34,D0+U0,X0+U0,.055),Ke(n,t0,x0,.28,D0-.35,D0+U0,X0-.35,X0+U0),fe(e,t0,C0,.28,D0-.35,D0+U0,B0-.35,B0+U0,Math.min(D0,B0)),ke(e,t0,C0,.34,D0+U0,B0+U0,.055),Ke(n,t0,C0,.28,D0-.35,D0+U0,B0-.35,B0+U0);const xt=Math.min(D0,X0,B0)+U0-.04;So(i,i,[t0,x0,q0,C0],xt-.35,xt);const[tt,Z0]=ks.junctionLantern.at,rt=d0(tt,Z0);k0(e,tt,Z0,K0,Q0,.54,.54,rt-.3,rt+U0+.02,rt),k0(r,tt,Z0,K0,Q0,.28,.28,rt+U0+.01,rt+U0+.06);for(const Pt of[-.1,.1])for(const Mt of[-.1,.1]){const Ot=tt+K0*Pt-Q0*Mt,Ct=Z0+Q0*Pt+K0*Mt;N0(l,Rt(Ot,rt+U0+.05,Ct),Rt(Ot,rt+U0+.085,Ct),.013,.013,6)}}}}}{const w=[-62.95,53.61],b=[-49.77,45.71],x=b[0]-w[0],k=b[1]-w[1],S=Math.hypot(x,k),M=x/S,g=k/S,y=g,A=-M,I=c0(w[0],b[0],.72),E=c0(w[1],b[1],.72),G=d0(I,E),T=2.6,z=.55,q=G+2.05,_=.98;for(const P0 of[-1,1]){const ft=I+M*(P0*(_+.24))+y*(z*.5),gt=E+g*(P0*(_+.24))+A*(z*.5);k0(e,ft,gt,M,g,.48,z,G-.3,G+3.2,G)}const R=10;for(let P0=0;P0<R;P0++){const ft=c0(-_,_,P0/R),gt=c0(-_,_,(P0+1)/R),L0=(ft+gt)*.5,A0=q+Math.sqrt(Math.max(0,_*_-L0*L0));k0(e,I+M*L0+y*(z*.5),E+g*L0+A*(z*.5),M,g,gt-ft+.02,z,A0,G+3.2,G)}k0(e,I+y*(z*.52),E+A*(z*.52),M,g,T+.14,z+.1,G+3.18,G+3.3,G),k0(d,I+y*.06,E+A*.06,M,g,1.72,.05,G+.04,G+2.38),k0(u,I+y*.09,E+A*.09,M,g,.07,.06,G+.04,G+2.38),k0(u,I+y*.09,E+A*.09,M,g,1.8,.06,G+2.36,G+2.44);for(const P0 of[-1,1])k0(u,I+M*(P0*.88)+y*.09,E+g*(P0*.88)+A*.09,M,g,.07,.06,G+.04,G+2.38);const D=c0(w[0],b[0],.48),W=c0(w[1],b[1],.48),C=d0(D,W);cs(t,o,"oficinas-board",D,W,y,A,C+2.15,1.35,.92,.032,t.base.timberDark,.035);for(const[P0,ft,gt,L0]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const A0=c0(w[0],b[0],P0),wt=c0(w[1],b[1],P0),ot=d0(A0,wt);k0(d,A0+y*.03,wt+A*.03,M,g,ft-.14,.04,ot+gt+.06,ot+L0-.06),k0(u,A0+y*.05,wt+A*.05,M,g,ft,.06,ot+L0-.08,ot+L0),k0(u,A0+y*.05,wt+A*.05,M,g,ft,.06,ot+gt,ot+gt+.08);for(const Y0 of[-1,1])k0(u,A0+M*(Y0*(ft*.5-.04))+y*.05,wt+g*(Y0*(ft*.5-.04))+A*.05,M,g,.08,.06,ot+gt,ot+L0);k0(e,A0+y*.16,wt+A*.16,M,g,ft+.36,.26,ot+L0+.04,ot+L0+.16,ot)}const j=[-49.37,46.04],N=[-45.29,43.53],B=N[0]-j[0],V=N[1]-j[1],U=Math.hypot(B,V),$=B/U,Q=V/U,l0=Q,S0=-$,b0=c0(j[0],N[0],.5),V0=c0(j[1],N[1],.5),K0=d0(b0,V0);k0(d,b0+l0*.04,V0+S0*.04,$,Q,1.45,.05,K0+.05,K0+2.25),k0(u,b0+l0*.06,V0+S0*.06,$,Q,1.55,.06,K0+2.22,K0+2.3),k0(u,b0+l0*.06,V0+S0*.06,$,Q,.07,.06,K0+.05,K0+2.25),cs(t,o,"comunidad",b0,V0,l0,S0,K0+2.86,2.45,.56,.03,t.base.timberDark,.02);const Q0=-47.6,ut=35.8;nh(t,o,Q0,ut,-.45,-.89,d0(Q0,ut)+.04)}{const w=qn.frame.origin,b=qn.frame.toward,x=ne(w,[b[0]-w[0],b[1]-w[1]]),k=(T,z)=>h0(x,T,-z),S=x.ax,M=x.az,g=.62,y=1.05,A=qn.wall.thickness,I=qn.wall.pierWidth,E=(T,z)=>{const[q,_]=k(T,z),R=d0(q,_);k0(n,q,_,S,M,I,I,R-.28,R+y,R),k0(n,q,_,S,M,I+.06,I+.06,R+y,R+y+.05)},G=(T,z,q,_,R,D)=>{const W=k(T,z),C=k(q,_);if(Math.hypot(C[0]-W[0],C[1]-W[1])<.15)return;const j=d0(W[0],W[1]),N=d0(C[0],C[1]);fe(n,W,C,D,j-.28,j+R,N-.28,N+R,Math.min(j,N)),ke(n,W,C,D+.05,j+R,N+R,.05)};for(const T of qn.patios){const z=T.kind==="verge",q=z?qn.wall.vergeHeight:g,_=z?qn.wall.vergeThickness:A,R="gate"in T&&Array.isArray(T.gate)?T.gate:null;if(R){const[D,W]=R;D-T.s0>.35&&G(T.s0,T.oFront,D-I*.4,T.oFront,q,_),T.s1-W>.35&&G(W+I*.4,T.oFront,T.s1,T.oFront,q,_),E(D,T.oFront),E(W,T.oFront);const C=k(D+I*.45,T.oFront),j=k(W-I*.45,T.oFront),N=Math.min(d0(C[0],C[1]),d0(j[0],j[1]));if(Math.hypot(j[0]-C[0],j[1]-C[1])>.3){fe(u,C,j,.045,N+.22,N+.29),fe(u,C,j,.045,N+.78,N+.85);const V=7;for(let U=0;U<V;U++){const $=(U+.5)/V,Q=c0(C[0],j[0],$),l0=c0(C[1],j[1],$);k0(p,Q,l0,S,M,.065,.032,N+.06,N+.96)}}}else G(T.s0,T.oFront,T.s1,T.oFront,q,_);if(z||(E(T.s0,T.oFront),E(T.s1,T.oFront)),T.northWall&&G(T.s0,T.oFront,T.s0,T.oBack,g+.25,A),T.southWall&&G(T.s1,T.oFront,T.s1,T.oBack,g+.25,A),T.bench&&R){const D=R[0]>(T.s0+T.s1)*.5?T.s0+1.35:T.s1-1.35,[W,C]=k(D,T.oFront-.55),j=d0(W,C);k0(n,W,C,S,M,1.15,.42,j-.22,j+.46,j),k0(v,W,C,S,M,1.18,.44,j+.46,j+.5)}}}}function ph(t,o){const e=o(Q3());ch(t,o,e),ah(t,o),rh(t,o,e),ih(t,o,e),lh(t,o,e),hh(t,o,e),fh(t,o,e),dh(t,o,e),uh(t,o,e)}const v2=()=>qt({key:"e1-clay",surface:_i+`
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
}`});function Nn(t,o,e,n,s){(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2])>=0?t.quad(o,e,n,s):t.quad(o,s,n,e)}function Ca(t,o,e,n,s,c,a,f,d){(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2])>=0?t.quadUV(o,e,n,s,c,a,f,d):t.quadUV(o,s,n,e,c,d,f,a)}function Ms(t,o,e,n,s,c,a,f,d,u){const p=d1(o,e,s);p[0]*u[0]+p[1]*u[1]+p[2]*u[2]>=0?t.quadUV(o,e,n,s,c,a,f,d):t.quadUV(o,s,n,e,c,d,f,a)}function Ae(t,o,e,n){const[s,c,a,f]=o,u=(c[2]-s[2])*(f[0]-s[0])-(c[0]-s[0])*(f[2]-s[2])>=0?[s,c,a,f]:[s,f,a,c],p=Math.min(u[0][1],u[1][1],u[2][1],u[3][1]),v=n!==void 0?Math.min(n,p-.02):void 0;vo(t,u,Math.max(.02,e),v)}function Kc(t,o,e,n,s,c,a){const f=(e[2]-o[2])*(n[0]-o[0])-(e[0]-o[0])*(n[2]-o[2]);if(Math.abs(f)<1e-8)return;const[d,u,p,v,h,r]=f>0?[o,e,n,s,c,a]:[o,n,e,s,a,c],l=d1(d,u,p),i=t.vertex(d,l,v[0],v[1]),m=t.vertex(u,l,h[0],h[1]),w=t.vertex(p,l,r[0],r[1]);t.tri(i,m,w)}function da(t,o,e,n){if(t.length<3)return[];const s=[],c=a=>n?a[o]>=e-1e-9:a[o]<=e+1e-9;for(let a=0;a<t.length;a++){const f=t[a],d=t[(a+t.length-1)%t.length],u=c(f),p=c(d);if(u!==p){const v=f[o]-d[o],h=Math.abs(v)>1e-12?(e-d[o])/v:0,r=o===0?1:0,l=[0,0];l[o]=e,l[r]=d[r]+h*(f[r]-d[r]),s.push(l)}u&&s.push(f)}return s}function oo(t,o,e,n,s=[],c=(a,f)=>[a,f]){const a=i=>i.length>1&&i[0][0]===i[i.length-1][0]&&i[0][1]===i[i.length-1][1]?i.slice(0,-1):[...i],f=a(o);if(f.length<3)return;const d=s.map(a).filter(i=>i.length>=3),u=[...f,...d.flat()],p=Ws.triangulateShape(f.map(([i,m])=>new qe(i,m)),d.map(i=>i.map(([m,w])=>new qe(m,w)))),[v,h]=gr(f),r=Math.floor(v/e)*e,l=Math.floor(h/e)*e;for(const[i,m,w]of p){const b=[u[i],u[m],u[w]],x=Math.min(b[0][0],b[1][0],b[2][0]),k=Math.max(b[0][0],b[1][0],b[2][0]),S=Math.min(b[0][1],b[1][1],b[2][1]),M=Math.max(b[0][1],b[1][1],b[2][1]),g=Math.floor((x-r)/e),y=Math.floor((k-r)/e),A=Math.floor((S-l)/e),I=Math.floor((M-l)/e);for(let E=g;E<=y;E++){const G=r+E*e,T=G+e;let z=da(b,0,G,!0);if(z=da(z,0,T,!1),!(z.length<3))for(let q=A;q<=I;q++){const _=l+q*e,R=_+e;let D=da(z,1,_,!0);if(D=da(D,1,R,!1),D.length<3)continue;const W=[D[0][0],n(D[0][0],D[0][1]),D[0][1]],C=c(D[0][0],D[0][1]);for(let j=1;j+1<D.length;j++){const N=D[j],B=D[j+1],V=[N[0],n(N[0],N[1]),N[1]],U=[B[0],n(B[0],B[1]),B[1]];Kc(t,W,V,U,C,c(N[0],N[1]),c(B[0],B[1]))}}}}}function no(t,o,e,n,s,c,a,f,d,u){const p=Math.max(1,Math.ceil(Math.abs(n-e)/a)),v=Math.max(1,Math.ceil(Math.abs(c-s)/f));for(let h=0;h<p;h++){const r=c0(e,n,h/p),l=c0(e,n,(h+1)/p);for(let i=0;i<v;i++){const m=c0(s,c,i/v),w=c0(s,c,(i+1)/v),[b,x]=h0(o,r,m),[k,S]=h0(o,r,w),[M,g]=h0(o,l,w),[y,A]=h0(o,l,m),I=[b,d(b,x),x],E=[k,d(k,S),S],G=[M,d(M,g),g],T=[y,d(y,A),A],z=u?u(r,m,b,x):[r,m],q=u?u(r,w,k,S):[r,w],_=u?u(l,w,M,g):[l,w],R=u?u(l,m,y,A):[l,m];Ca(t,I,E,G,T,z,q,_,R)}}}function Z1(t,o,e=!1){const n=[],s=e?t.length:t.length-1;let c=0;for(let a=0;a<s;a++){const f=t[a],d=t[(a+1)%t.length],u=Math.hypot(d[0]-f[0],d[1]-f[1]);if(u<1e-5)continue;const p=Math.max(1,Math.ceil(u/o));for(let v=0;v<p;v++){const h=v/p;n.push({p:[c0(f[0],d[0],h),c0(f[1],d[1],h)],s:c+u*h})}c+=u}return!e&&t.length>0&&n.push({p:t[t.length-1],s:c}),n}function tc(t,o){const e=t.length,n=[];for(let s=0;s<e;s++){const c=t[o?(s-1+e)%e:Math.max(0,s-1)],a=t[s],f=t[o?(s+1)%e:Math.min(e-1,s+1)];let d=a[0]-c[0],u=a[1]-c[1];const p=Math.hypot(d,u);p>1e-6&&(d/=p,u/=p);let v=f[0]-a[0],h=f[1]-a[1];const r=Math.hypot(v,h);r>1e-6&&(v/=r,h/=r);let l=p>1e-6&&r>1e-6?d+v:r>1e-6?v:d,i=p>1e-6&&r>1e-6?u+h:r>1e-6?h:u;const m=Math.hypot(l,i)||1;l/=m,i/=m;const w=-i,b=l;let x=1;if(p>1e-6&&r>1e-6){const k=-u,S=d,M=w*k+b*S;x=M>.35?Ue(1/M,1,1.4):1.4}n.push({nx:w,nz:b,scale:x})}return n}function ai(t,o,e,n,s,c,a,f=0,d){const u=Z1(o,s,!1);if(u.length<2)return;const p=tc(u.map(r=>r.p),!1),v=[];for(let r=0;r<=c;r++)v.push(c0(-e,n,r/c));const h=u.map((r,l)=>{const i=p[l];return v.map(m=>{const w=r.p[0]+i.nx*m*i.scale,b=r.p[1]+i.nz*m*i.scale;return[w,a(w,b),b]})});for(let r=0;r+1<h.length;r++){const l=u[r].s,i=u[r+1].s;for(let m=0;m<c;m++){const w=v[m],b=v[m+1];Ca(t,h[r][m],h[r][m+1],h[r+1][m+1],h[r+1][m],[l,w],[l,b],[i,b],[i,w])}if(f>0){const m=d??t,w=h[r][0],b=h[r+1][0],x=p[r],k=[-x.nx,0,-x.nz];Ms(m,[w[0],w[1]-f,w[2]],[b[0],b[1]-f,b[2]],b,w,[l,0],[i,0],[i,f],[l,f],k);const S=h[r][c],M=h[r+1][c],g=[x.nx,0,x.nz];Ms(m,[S[0],S[1]-f,S[2]],[M[0],M[1]-f,M[2]],M,S,[l,0],[i,0],[i,f],[l,f],g)}}}function g2(t,o){const e=o.length;if(e<3)return;const n=o.map(({left:s,right:c,base:a,top:f})=>{const d=Math.max(f,a+.04);return[[s[0],a,s[1]],[s[0],d,s[1]],[c[0],d,c[1]],[c[0],a,c[1]]]});for(let s=0;s<e;s++){const c=n[s],a=n[(s+1)%e];for(let f=0;f<4;f++){const d=(f+1)%4;t.quad(c[f],c[d],a[d],a[f])}}}function $o(t,o,e,n,s,c,a,f=.85){const d=Z1(o,f,a);if(d.length<(a?3:2))return;const u=d.map(r=>r.p),p=tc(u,a),v=e*.5,h=u.map((r,l)=>{const i=p[l],m=i.nx*v*i.scale,w=i.nz*v*i.scale,b=[r[0]-m,r[1]-w],x=[r[0]+m,r[1]+w],k=c(b[0],b[1]),S=c(x[0],x[1]),M=Math.min(k,S)-s,g=Math.max(Math.max(k,S)+n,M+.04);return{left:b,right:x,base:M,top:g}});a?g2(t,h):_s(t,h)}function ci(t,o,e,n,s,c){for(let a=0;a<c;a++){const f=a/c*Math.PI*2,d=(a+1)/c*Math.PI*2,u=Math.cos(f),p=Math.sin(f),v=Math.cos(d),h=Math.sin(d);for(let r=0;r+1<s.length;r++){const[l,i]=s[r],[m,w]=s[r+1];if(Math.hypot(m-l,w-i)<1e-5)continue;const b=[o+l*u,e+i,n+l*p],x=[o+m*u,e+w,n+m*p],k=[o+m*v,e+w,n+m*h],S=[o+l*v,e+i,n+l*h];if(l<1e-5&&m>1e-5){const M=d1(b,k,x),g=t.vertex(b,M,0,i),y=t.vertex(k,M,d*m,w),A=t.vertex(x,M,f*m,w);t.tri(g,y,A)}else if(m<1e-5&&l>1e-5){const M=d1(b,x,S),g=t.vertex(b,M,f*l,i),y=t.vertex(x,M,0,w),A=t.vertex(S,M,d*l,i);t.tri(g,y,A)}else t.quadUV(b,x,k,S,[f*l,i],[f*m,w],[d*m,w],[d*l,i])}}}function ri(t,o,e,n,s,c){const a=[0,1,0],f=t.vertex([o,e,n],a,o,n),d=t.vertexCount;for(let u=0;u<c;u++){const p=u/c*Math.PI*2,v=o+Math.cos(p)*s,h=n+Math.sin(p)*s;t.vertex([v,e,h],a,v,h)}for(let u=0;u<c;u++){const p=(u+1)%c;t.tri(f,d+p,d+u)}}function ho(t){const o=Ai.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function Ac(t,o){const e=Mo(t)<0,n=tc(t,!0),s=e?-1:1;return t.map((c,a)=>[c[0]+n[a].nx*o*s*n[a].scale,c[1]+n[a].nz*o*s*n[a].scale])}function ln(t,o,e,n,s){const c=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(c.length<3)return;const a=Mo(c)<0,f=Z1(c,e,!0),d=f.length;for(let u=0;u<d;u++){const p=f[u].p,v=f[(u+1)%d].p,h=v[0]-p[0],r=v[1]-p[1],l=Math.hypot(h,r);if(l<1e-5)continue;const i=a?1:-1,m=[-r/l*i,0,h/l*i],w=n(p[0],p[1]),b=n(v[0],v[1]),x=f[u].s,k=u+1<d?f[u+1].s:x+l;Ms(t,[p[0],w-s,p[1]],[v[0],b-s,v[1]],[v[0],b,v[1]],[p[0],w,p[1]],[x,0],[k,0],[k,s],[x,s],m)}}function mh(t,o,e){if(We(t,o,e))return 0;let n=1/0;const s=e.length;for(let c=0;c<s;c++){const a=e[c],f=e[(c+1)%s];n=Math.min(n,vr(t,o,a[0],a[1],f[0],f[1]))}return n}function vh(t){const[o,e]=_n(t,0),n=rs.cx,s=rs.cz;for(let c=0;c+1<ns.length;c++){const[a,f]=ns[c],[d,u]=ns[c+1],p=d-a,v=u-f,h=n*v-s*p;if(Math.abs(h)<1e-9)continue;const r=((a-o)*v-(f-e)*p)/h,l=((a-o)*s-(f-e)*n)/h;if(l>=-1e-4&&l<=1+1e-4)return r}return 8}function gh(t,o,e){const n=v2(),s=Y1.every(([c,a])=>Number.isFinite(c)&&Number.isFinite(a))?Y1:En.centreRowPalms.items.map(c=>c.at);{const c=o(n),a=o(t.base.junctionStone),f=o(t.base.ironBlack),d=o(t.concrete),u=o(t.base.lawn),p=x=>x<=134.58?-.95:x<=135.8?c0(-.95,-2.18,Pn(134.58,135.8,x)):x<=140.1?-2.18:c0(-2.18,-2.02,Pn(140.1,140.5,x)),v=x=>x<=134?.95:x<=135.8?c0(.95,2.02,Pn(134,135.8,x)):x<=140.1?2.02:c0(2.02,1.9,Pn(140.1,140.5,x)),h=x=>c0(0,.006,Pn(123,124.2,x)),r=(x,k,S=0)=>{const[M,g]=ie(x,k);return[M,d0(M,g)+S,g]},l=[],i=(x,k,S)=>{const M=Math.max(1,Math.ceil((k-x)/S));for(let g=0;g<M;g++)l.push(c0(x,k,g/M))};i(123,134,.5),i(134,134.58,.3),i(134.58,135.8,.3),i(135.8,140.1,.45),i(140.1,140.5,.25),l.push(140.5);for(let x=0;x+1<l.length;x++){const k=l[x],S=l[x+1],M=p(k),g=v(k),y=p(S),A=v(S),I=h(k),E=h(S),G=[M,M*.5,0,g*.5,g],T=[y,y*.5,0,A*.5,A];for(let D=0;D<4;D++)Nn(c,r(k,G[D],I),r(k,G[D+1],I),r(S,T[D+1],E),r(S,T[D],E));const z=r(k,M,I),q=r(S,y,E),_=r(k,g,I),R=r(S,A,E);c.quad([q[0],q[1]-.45,q[2]],[z[0],z[1]-.45,z[2]],z,q),c.quad([_[0],_[1]-.45,_[2]],[R[0],R[1]-.45,R[2]],R,_)}{const k=h(140.5),S=r(140.5,p(140.5),k),M=r(140.5,v(140.5),k);c.quad([M[0],M[1]-.45,M[2]],[S[0],S[1]-.45,S[2]],S,M)}const m=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const x of m)for(let k=0;k<x.segs;k++){const S=c0(x.o0,x.o1,k/x.segs),M=c0(x.o0,x.o1,(k+1)/x.segs);Ae(a,[r(x.s0,S,.011),r(x.s0,M,.011),r(x.s1,M,.011),r(x.s1,S,.011)],.04)}const w=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const x of w){const k=x.ls*.5,S=x.lo*.5;Ae(f,[r(x.s-k,x.o-S,.012),r(x.s-k,x.o+S,.012),r(x.s+k,x.o+S,.012),r(x.s+k,x.o-S,.012)],.03);const M=k-.035,g=S-.035,y=x.kind==="concrete"?d:f,A=x.kind==="concrete"?.015:.014;Ae(y,[r(x.s-M,x.o-g,A),r(x.s-M,x.o+g,A),r(x.s+M,x.o+g,A),r(x.s+M,x.o-g,A)],.025)}const b=(x,k,S,M,g,y)=>{for(let A=0;A<g;A++){const I=c0(x,k,A/g),E=c0(x,k,(A+1)/g);for(let G=0;G<y;G++){const T=c0(S,M,G/y),z=c0(S,M,(G+1)/y);Nn(u,r(I,T,.004),r(I,z,.004),r(E,z,.004),r(E,T,.004))}}};b(123,125.95,-4.85,-.95,4,4),b(125.95,134.58,-11.45,-.95,10,10)}{const c=o(n),a=o(t.base.painted),f=o(t.base.junctionStone),d=o(t.base.lawn),u=o(t.plaster);ai(c,ns,.95,.95,1,2,(b,x)=>d0(b,x)+.003,.45,u);for(const b of gl.flights){if(b.id==="picasso-path-cervantes-steps")continue;const x=b.foot,k=b.toward,S=ne(x,[k[0]-x[0],k[1]-x[1]]),M=0,g=b.risers,[y,A]=h0(S,M,0),[I,E]=h0(S,b.end,0),G=d0(y,A),T=d0(I,E),z=Math.max(.05,T-G),q=Math.min(G,T)-.25,_=-.95,R=b.across[1],D=(V,U,$)=>{const[Q,l0]=h0(S,V,U);return[Q,$,l0]};if(g[0]>M+.02){const V=G+.006;Ae(c,[D(M,_,V),D(M,R,V),D(g[0],R,V),D(g[0],_,V)],.032,V-.032),Ae(a,[D(M,_,V-.032),D(M,R,V-.032),D(g[0],R,V-.032),D(g[0],_,V-.032)],.1,q)}g.forEach((V,U)=>{const $=U+1<g.length?g[U+1]:b.end,[Q,l0]=h0(S,$,(_+R)*.5),S0=G+z*(U+1)/g.length+.008,b0=U+1===g.length?T+.008:Math.max(S0,d0(Q,l0)+.008),V0=b0-.032;Ae(a,[D(V,_,V0),D(V,R,V0),D($,R,V0),D($,_,V0)],.1,q);const K0=Math.min(V+.085,$);Ae(f,[D(V,_,b0),D(V,R,b0),D(K0,R,b0),D(K0,_,b0)],.032,V0),$>K0+.005&&Ae(c,[D(K0,_,b0),D(K0,R,b0),D($,R,b0),D($,_,b0)],.032,V0)});const W=R,C=.95,j=8,N=Math.max(.1,b.end-M),B=V=>{const U=Ue((V-M)/N,0,1),[$,Q]=h0(S,V,(W+C)*.5),l0=c0(G,T,U);return U<=.001||U>=.999?l0+.006:Math.max(l0,d0($,Q))+.008};for(let V=0;V<j;V++){const U=c0(M,b.end,V/j),$=c0(M,b.end,(V+1)/j),Q=B(U),l0=B($);Ae(c,[D(U,W,Q),D(U,C,Q),D($,C,l0),D($,W,l0)],.038),Ae(a,[D(U,W,Q-.038),D(U,C,Q-.038),D($,C,l0-.038),D($,W,l0-.038)],.1,q)}}const{offset:p,thickness:v,coping:h,below:r}=W1.wall,l=W1.lawnBelowPath;for(const[b,x]of W1.spans){const k=Math.max(2,Math.ceil((x-b)/1)),S=Array.from({length:k+1},(M,g)=>{const y=c0(b,x,g/k),A=vh(y),I=_n(y,A),E=_n(y,p),G=_n(y,p+v),T=_n(y,Math.max(p+v+.3,A-.95)),z=d0(I[0],I[1])-l,q=d0(E[0],E[1]),_=Math.min(q,z)-r,R=Math.max(z,q+.08)+h;return{outer:E,inner:G,edge:T,lawnY:z,footY:_,wallTopY:R}});_s(u,S.map(M=>({left:M.outer,right:M.inner,base:M.footY,top:M.wallTopY})));for(let M=0;M+1<S.length;M++){const g=S[M],y=S[M+1],A=[(g.inner[0]+g.edge[0])*.5,(g.inner[1]+g.edge[1])*.5],I=[(y.inner[0]+y.edge[0])*.5,(y.inner[1]+y.edge[1])*.5];Nn(d,[g.inner[0],g.lawnY,g.inner[1]],[A[0],g.lawnY,A[1]],[I[0],y.lawnY,I[1]],[y.inner[0],y.lawnY,y.inner[1]]),Nn(d,[A[0],g.lawnY,A[1]],[g.edge[0],g.lawnY,g.edge[1]],[y.edge[0],y.lawnY,y.edge[1]],[I[0],y.lawnY,I[1]])}for(const M of[S[0],S[S.length-1]]){const g=Z1([M.inner,M.edge],1,!1).map(A=>A.p),y=tc(g,!1);_s(u,g.map((A,I)=>{const E=y[I].nx*.09,G=y[I].nz*.09,T=Math.min(d0(A[0],A[1]),M.lawnY)-r;return{left:[A[0]-E,A[1]-G],right:[A[0]+E,A[1]+G],base:T,top:Math.max(M.lawnY+h,T+.08)}}))}}const i=ho("picasso-west-lawn-strip");oo(d,i,1.5,(b,x)=>d0(b,x)+.04),$o(u,i,.12,.06,.45,d0,!0,1);const m=ho("picasso-west-brick-path"),w=o(t.base.terracotta);oo(w,m,1.5,(b,x)=>d0(b,x)+.012),ln(w,m,1.5,(b,x)=>d0(b,x)+.012,.45);{const b=[m[1],m[2],m[3]],x=o(t.concrete),k=o(t.base.pot);$o(x,b,.18,.018,.22,d0,!1,.8);const S=.09,M=.11,g=.094;for(let y=0;y+1<b.length;y++){const A=b[y],I=b[y+1],E=Math.hypot(I[0]-A[0],I[1]-A[1]);if(E<.05)continue;const G=ne(A,[I[0]-A[0],I[1]-A[1]]),T=Math.max(1,Math.floor(E/M));for(let z=0;z<T;z++){const q=(z+.5)*(E/T)-g*.5,_=q+g,R=(D,W)=>{const[C,j]=h0(G,D,W);return[C,d0(C,j)+.03,j]};Ae(k,[R(q,-S),R(q,S),R(_,S),R(_,-S)],.06)}}}}{const c=o(t.asphalt),a=o(t.asphaltStripe),f=o(t.disabledBlue),d=o(t.concrete),u=o(t.plaster),p=o(t.base.soil),v=o(t.base.lawn),h=o(t.base.terracotta);oo(c,c1,2,(E,G)=>d0(E,G)),ln(c,c1,2,(E,G)=>d0(E,G),.45),oo(c,r1,2,(E,G)=>d0(E,G)-.002),ln(c,r1,2,(E,G)=>d0(E,G)-.002,.45);const r=(E,G)=>d0(E,G)+.016,l=.11;for(const[E,G]of[[2,74],[79,97.5]]){no(a,rs,E,G,2.95-l*.5,2.95+l*.5,1.2,.2,r);const T=Math.round((G-E)/2.5);for(let z=0;z<=T;z++){const q=z===T?G:E+z*2.5;no(a,rs,q-l*.5,q+l*.5,2.95-4.8,2.95,.2,1.2,r)}}const[i,m]=ko.centreRow.points,w=Math.hypot(m[0]-i[0],m[1]-i[1]),b=ne(i,[m[0]-i[0],m[1]-i[1]]),x=s.map(([E,G])=>_t(b,E,G)[0]),k=(E,G)=>x.some(T=>Math.abs(E-T)<G),S=Math.ceil(w/1);for(let E=0;E<S;E++){const G=c0(0,w,E/S),T=c0(0,w,(E+1)/S);k((G+T)*.5,.65)||no(a,b,G,T,-.06,.06,1,.2,r)}const M=Math.floor(w/2.5);for(let E=0;E<=M;E++){const G=Math.min(w,E*2.5);k(G,.85)||(no(a,b,G-l*.5,G+l*.5,-4.8,0,.2,1.2,r),no(a,b,G-l*.5,G+l*.5,0,4.8,.2,1.2,r))}const[g,y]=ko.southRow.points,A=ne(g,[y[0]-g[0],y[1]-g[1]]),I=[0,3.2,6.4,8.9,11.4,14];no(a,A,0,14,2.2-l*.5,2.2+l*.5,1,.2,r);for(const E of I)no(a,A,E-l*.5,E+l*.5,-2.5,2.2,.2,1.2,r);for(const[E,G]of[[0,3.2],[3.2,6.4]]){const T=(E+G)*.5,z=-.25,q=.68;no(f,A,T-q,T+q,z-q,z+q,q,q,r);const _=(C,j)=>d0(C,j)+.02,R=.09;no(a,A,T-q-R,T+q+R,z-q-R,z-q,q,.1,_),no(a,A,T-q-R,T+q+R,z+q,z+q+R,q,.1,_),no(a,A,T-q-R,T-q,z-q,z+q,.1,q,_),no(a,A,T+q,T+q+R,z-q,z+q,.1,q,_);const D=(C,j)=>{const[N,B]=h0(A,T-C,z+j);return[N,_(N,B),B]},W=(C,j,N,B)=>{Nn(a,D(C,N),D(j,N),D(j,B),D(C,B))};{const V=D(-.1,.34);for(let U=0;U<8;U++){const $=U/8*Math.PI*2,Q=(U+1)/8*Math.PI*2,l0=D(-.1+Math.cos($)*.075,.34+Math.sin($)*.075),S0=D(-.1+Math.cos(Q)*.075,.34+Math.sin(Q)*.075);Kc(a,V,l0,S0,[V[0],V[2]],[l0[0],l0[2]],[S0[0],S0[2]])}}W(-.14,-.055,-.04,.23),W(-.08,.16,.07,.145),W(-.14,.21,-.06,.02),Nn(a,D(.14,-.02),D(.22,-.02),D(.34,-.34),D(.26,-.34)),W(.26,.4,-.34,-.265);{const V=115*Math.PI/180,U=348*Math.PI/180,$=12;for(let Q=0;Q<$;Q++){const l0=c0(V,U,Q/$),S0=c0(V,U,(Q+1)/$),b0=Math.cos(l0),V0=Math.sin(l0),K0=Math.cos(S0),Q0=Math.sin(S0);Nn(a,D(-.1+b0*.14,-.17+V0*.14),D(-.1+b0*.22,-.17+V0*.22),D(-.1+K0*.22,-.17+Q0*.22),D(-.1+K0*.14,-.17+Q0*.14))}}}{const q=N=>-.32*Math.sin(Ue((N-1.5)/7,0,1)*Math.PI),_=N=>{const[B,V]=h0(A,N,1.95),U=d0(B,V)+.008,$=2.38+q(N),Q=Math.max($+.92,3.28),[l0,S0]=h0(A,N,$),[b0,V0]=h0(A,N,Q),K0=Math.max(d0(l0,S0)+.28,d0(b0,V0)+.16);return{yFoot:U,yTop:K0}},R=_(2.452),D=_(3.948),W=Math.min(R.yFoot,D.yFoot)-.14,C=(N,B,V,U)=>{const[$,Q]=h0(A,N,B);return[$,c0(U.yFoot,U.yTop,V),Q]},j=4;for(let N=0;N<j;N++){const B=N/j,V=(N+1)/j,U=c0(1.95,3.25,B),$=c0(1.95,3.25,V);Ae(d,[C(2.452,U,B,R),C(2.452,$,V,R),C(3.948,$,V,D),C(3.948,U,B,D)],.14,W)}}{const[E,G]=Oe.binYard.front,T=ne(E,[G[0]-E[0],G[1]-E[1]]);no(a,T,5.2,7.3,-2.35,-2.25,1,.1,r),no(a,T,7.25,7.35,-2.75,-1.9,.1,.5,r)}{const G=Ci,z=G-.24,[q,_]=qa,R=Array.from({length:36},(j,N)=>{const B=N/36*Math.PI*2,V=Math.cos(B),U=Math.sin(B),$=[q+V*G,_+U*G],Q=[q+V*z,_+U*z],l0=d0($[0],$[1]),S0=d0(Q[0],Q[1]);return{left:$,right:Q,base:Math.min(l0,S0)-.12,top:Math.max(l0,S0)+.18}});g2(u,R);const D=3,W=(j,N)=>{const B=N/36*Math.PI*2,V=q+Math.cos(B)*j,U=_+Math.sin(B)*j;return[V,d0(V,U)+.14,U]},C=[q,d0(q,_)+.14,_];for(let j=0;j<36;j++){const N=(j+1)%36,B=(z+.02)/D,V=W(B,j),U=W(B,N);Kc(p,C,U,V,[q,_],[U[0],U[2]],[V[0],V[2]]);for(let $=1;$<D;$++){const Q=(z+.02)*$/D,l0=(z+.02)*($+1)/D;Nn(p,W(Q,j),W(l0,j),W(l0,N),W(Q,N))}}}for(const[E,G]of s){const T={ox:E,oz:G,ax:b.ax,az:b.az,cx:b.cx,cz:b.cz},z=.44,q=[h0(T,-z,-z),h0(T,z,-z),h0(T,z,z),h0(T,-z,z)];$o(u,q,.12,.16,.1,d0,!0,.5);const _=.4,R=d0(E,G)+.13,D=(W,C)=>{const[j,N]=h0(T,W,C);return[j,R,N]};Ae(p,[D(-_,-_),D(-_,_),D(_,_),D(_,-_)],.14)}{const E=ho("picasso-gatehouse-island"),G=ho("picasso-gatehouse-lawn");oo(h,E,1.5,(z,q)=>d0(z,q)+.15),$o(u,E,.18,.165,.12,d0,!0,.8),oo(v,G,1.2,(z,q)=>d0(z,q)+.195),$o(u,G,.14,.215,.08,d0,!0,.8);const T=ho("picasso-entry-planter");oo(p,T,1,(z,q)=>d0(z,q)+.22),$o(u,T,.18,.25,.12,d0,!0,.7)}}{const c=o(t.azulejo),a=o(t.base.terracotta),f=o(t.plaster),d=o(t.base.soil),u=o(t.gravel),p=o(t.base.coping),v=o(t.base.poolTile),[h,r]=ko.southRow.points,l=ne(h,[r[0]-h[0],r[1]-h[1]]),i=[-l.cx,0,-l.cz],m=-1.2,w=2.45,b=3.95,x=13.4,k=q=>{const _=Ue((q-1.5)/7,0,1);return-.32*Math.sin(_*Math.PI)},S=q=>{const _=2.38+k(q),R=_+.44,D=Math.max(R+.48,3.28),[W,C]=h0(l,q,_),[j,N]=h0(l,q,R),[B,V]=h0(l,q,D),U=d0(W,C),$=Math.max(U+.28,d0(B,V)+.16),Q=(U+$)*.5;return{c1:_,c2:R,c3:D,x1:W,z1:C,x2:j,z2:N,x3:B,z3:V,y0:U,y1:Q,y2:$}},M=[[m,w,8],[b,x,20]];for(const[q,_,R]of M){for(let D=0;D<R;D++){const W=c0(q,_,D/R),C=c0(q,_,(D+1)/R),j=S(W),N=S(C);Ms(c,[j.x1,j.y0-.02,j.z1],[N.x1,N.y0-.02,N.z1],[N.x1,N.y1-.025,N.z1],[j.x1,j.y1-.025,j.z1],[W,0],[C,0],[C,.154],[W,.154],i);const[B,V]=h0(l,W,j.c1-.02),[U,$]=h0(l,C,N.c1-.02);Ae(a,[[B,j.y1,V],[j.x2,j.y1,j.z2],[N.x2,N.y1,N.z2],[U,N.y1,$]],.032),Ms(c,[j.x2,j.y1,j.z2],[N.x2,N.y1,N.z2],[N.x2,N.y2-.025,N.z2],[j.x2,j.y2-.025,j.z2],[W,0],[C,0],[C,.154],[W,.154],i);const[Q,l0]=h0(l,W,j.c2-.02),[S0,b0]=h0(l,C,N.c2-.02);Ae(a,[[Q,j.y2,l0],[j.x3,j.y2,j.z3],[N.x3,N.y2,N.z3],[S0,N.y2,b0]],.035)}for(const[D,W]of[[q,q+.06],[_-.06,_]]){const C=S(D),j=S(W),N=Math.min(C.y0,j.y0)-.14,B=(V,U,$)=>{const[Q,l0]=h0(l,V,U);return[Q,$,l0]};Ae(f,[B(D,C.c1+.004,C.y1-.025),B(D,C.c2+.004,C.y1-.025),B(W,j.c2+.004,j.y1-.025),B(W,j.c1+.004,j.y1-.025)],.12,N),Ae(f,[B(D,C.c2+.004,C.y2-.025),B(D,C.c3,C.y2-.025),B(W,j.c3,j.y2-.025),B(W,j.c2+.004,j.y2-.025)],.14,N)}}const g=Po.parterre.corners,y=ho("picasso-formal-garden-courtyard"),[A]=_t(l,gn[0][0],gn[0][1]),[I]=_t(l,gn[1][0],gn[1][1]),E=[h0(l,A,3.25),h0(l,I,3.25),y[1],y[0],y[10],y[9],gn[3],gn[4]],G=(q,_)=>{const[R,D]=_t(l,q,_),W=d0(q,_);if(R>=m-.5&&R<=x+.5&&D<5.65){const C=S(Ue(R,m,x)),j=Math.max(.02,C.y2-d0(C.x3,C.z3));return W+c0(j,.02,Pn(3.25,5.65,D))}return W+.02};oo(a,E,1.8,G),ln(a,E,1.8,G,.45),oo(a,y,1.8,(q,_)=>d0(q,_)+.02,[g]),ln(a,y,1.8,(q,_)=>d0(q,_)+.02,.45);const T=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];$o(f,T,.2,.24,.12,d0,!0,.7),oo(d,Ac(T,.08),1,(q,_)=>d0(q,_)+.18);const z=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];$o(f,z,.2,.24,.12,d0,!0,.7),oo(d,Ac(z,.08),1,(q,_)=>d0(q,_)+.18),$o(f,g,Po.parterre.kerb.width,Po.parterre.kerb.height,.14,d0,!0,.9),oo(u,Ac(g,Po.parterre.kerb.width*.45),1.5,(q,_)=>d0(q,_)+.04);{const{centre:q,outerRadius:_,rimHeight:R,tierHeight:D}=Po.parterre.fountain,[W,C]=q,j=d0(W,C)+.04,N=_-.2,B=[[_+.04,-.1],[_,R-.06],[_+.05,R-.05],[_+.05,R],[N-.02,R],[N-.02,R-.06],[N,R-.06],[N,.08]];ci(p,W,j,C,B,32),ri(v,W,j+R-.08,C,N-.01,32),ci(p,W,j,C,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,D],[0,D]],24),ri(v,W,j+.92,C,.56,24)}}{const c=o(t.asphalt),a=o(t.concrete),f=o(t.laneConcrete),d=o(t.base.junctionStone),u=o(t.base.ironBlack),p=o(t.castIronGrate),v=o(t.base.terracotta),h=[Ia[0],...Aa];ai(c,h,3.2,3.2,1.5,4,d0,.45),no(c,Do,0,24,-12,-3,2,2.25,(x,k)=>d0(x,k)-.005,(x,k,S,M)=>[S,M]);const r=ho("picasso-hotel-apron");oo(c,r,2,(x,k)=>d0(x,k)-.004),ln(c,r,2,(x,k)=>d0(x,k)-.004,.45);const l=ho("picasso-beach-road-forecourt");oo(c,l,2,(x,k)=>d0(x,k)-.004),ln(c,l,2,(x,k)=>d0(x,k)-.004,.45);{const x=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],k=(S,M)=>{const[g]=H1(S,M),[y,A]=_e(Ue(g,24,68),7.2);return Math.min(d0(S,M),d0(y,A)+.08)-.007};oo(c,x,1.5,k),ln(c,x,1.5,k,.55)}const i=ho("picasso-service-pavement");oo(a,i,1.2,(x,k)=>d0(x,k)+.12),ln(a,i,1.2,(x,k)=>d0(x,k)+.12,.48);const m=[i[0],i[14],i[13],i[12]];$o(d,m,.14,.125,.45,d0,!1,.8);{const x=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],k=[];for(let g=0;g+1<x.length;g++){const[y,A,I,E]=x[g],[G,T,z,q]=x[g+1],_=Math.max(2,Math.ceil((G-y)/1.4));for(let R=0;R<_;R++){const D=R/_,W=(R+1)/_,C=c0(y,G,D),j=c0(y,G,W),N=c0(A,T,D),B=c0(A,T,W),V=c0(I,z,D),U=c0(I,z,W),$=d0(..._e(C,N))+c0(E,q,D),Q=d0(..._e(j,B))+c0(E,q,W),[l0,S0]=_e(C,N),[b0,V0]=_e(j,B),[K0,Q0]=_e(C,V),[ut,P0]=_e(j,U);g===0&&R===0&&k.push([l0,S0]),k.push([b0,V0]),Ae(a,[[K0,$,Q0],[l0,$,S0],[b0,Q,V0],[ut,Q,P0]],.52)}}$o(d,k,.14,.09,.48,d0,!1,.8);const S=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],M=[];for(let g=0;g+1<S.length;g++){const y=S[g],A=S[g+1],I=Math.hypot(A[0]-y[0],A[1]-y[1]);if(I<.05)continue;const E=ne(y,[A[0]-y[0],A[1]-y[1]]),G=Math.max(2,Math.ceil(I/1.4));for(let T=0;T<G;T++){const z=c0(0,I,T/G),q=c0(0,I,(T+1)/G),[_,R]=h0(E,z,-.78),[D,W]=h0(E,q,-.78),[C,j]=h0(E,z,.3),[N,B]=h0(E,q,.3),V=d0(_,R)+.06,U=d0(D,W)+.06;T===0&&M.push([_,R]),M.push([D,W]),Ae(a,[[C,V,j],[_,V,R],[D,U,W],[N,U,B]],.52)}}$o(d,M,.14,.07,.48,d0,!1,.8)}{const x=Oe.binStoreDetails.street.ramp,k=.13,S=k+x.width,M=4,g=(y,A,I)=>{const[E,G]=_e(y,A);return[E,d0(E,G)+I,G]};for(let y=0;y<M;y++){const A=c0(x.to,x.from,y/M),I=c0(x.to,x.from,(y+1)/M),E=c0(.01,x.rise,y/M),G=c0(.01,x.rise,(y+1)/M);Ae(a,[g(A,S,E),g(A,k,E),g(I,k,G),g(I,S,G)],.14)}Ae(a,[g(0,S,x.rise),g(0,k,x.rise),g(1.55,k,x.rise),g(1.55,S,x.rise)],.14)}const w=ho("picasso-beach-lane-concrete");oo(a,w,1.6,(x,k)=>d0(x,k)-.008),ln(a,w,1.6,(x,k)=>d0(x,k)-.008,.45),no(f,Qs,0,Js,-1.7,1.7,1,.85,(x,k)=>d0(x,k)+.004,(x,k)=>[x,-k]);{const x=Js-.55,k=Math.ceil(x/1),S=(M,g,y)=>{const[A,I]=fn(M,g);return[A,d0(A,I)+y,I]};for(let M=0;M<k;M++){const g=c0(0,x,M/k),y=c0(0,x,(M+1)/k);Ae(a,[S(g,-1.65,.12),S(g,-2.95,.12),S(y,-2.95,.12),S(y,-1.65,.12)],.48)}$o(d,[fn(0,-1.65),fn(x,-1.65)],.14,.125,.45,d0,!1,1)}const b=(x,k,S,M)=>{const g=S*.5,y=M*.5,A=k-g,I=k+g,E=x-y,G=x+y,T=(U,$)=>d0(...fn(U,$)),[z,q,_,R]=[T(E,A),T(E,I),T(G,A),T(G,I)],D=(U,$,Q)=>{const[l0,S0]=fn(U,$),b0=($-A)/(I-A);return[l0,c0(c0(z,q,b0),c0(_,R,b0),(U-E)/(G-E))+Q,S0]},W=.035,C=Math.max(4,Math.round(S/.5));Ae(u,[D(E,I,.008),D(E,A,.008),D(G,A,.008),D(G,I,.008)],.045),Ae(u,[D(E,I,.015),D(E,A,.015),D(E+W,A,.015),D(E+W,I,.015)],.04),Ae(u,[D(G-W,I,.015),D(G-W,A,.015),D(G,A,.015),D(G,I,.015)],.04),Ae(u,[D(E,A+W,.015),D(E,A,.015),D(G,A,.015),D(G,A+W,.015)],.04),Ae(u,[D(E,I,.015),D(E,I-W,.015),D(G,I-W,.015),D(G,I,.015)],.04);const j=A+W,N=I-W,B=E+W,V=G-W;for(let U=0;U<C;U++){const $=c0(j,N,U/C),Q=c0(j,N,(U+1)/C),l0=U/C*S,S0=(U+1)/C*S;Ca(p,D(B,$,.016),D(B,Q,.016),D(V,Q,.016),D(V,$,.016),[l0,0],[S0,0],[S0,.5],[l0,.5])}};b(16,0,3.3,.38);{const[x,k]=jn.mouth.grate.centre,[S,M]=_t(Qs,x,k);b(S,-M,jn.mouth.grate.length,jn.mouth.grate.width)}no(v,Qs,34.95,Js,-5.5,6.5,.55,.85,(x,k)=>d0(x,k)-.02,(x,k,S,M)=>[S,M]),no(v,Qs,Js,40,-5.5,6.5,.85,.85,(x,k)=>d0(x,k)+.003,(x,k,S,M)=>[S,M]),ln(v,[fn(34.95,5.5),fn(34.95,-6.5),fn(40,-6.5),fn(40,5.5)],1.5,(x,k)=>d0(x,k)-.02,.45)}{const c=o(e),a=[Ia[0],...Aa],f=[ie(123,0),ie(140.5,0)],d=ho("picasso-service-pavement"),u=[c1,r1,gn,ho("picasso-formal-garden-courtyard"),d,ho("picasso-hotel-apron"),ho("picasso-beach-road-forecourt"),ho("picasso-beach-lane-concrete"),ho("picasso-west-lawn-strip"),ho("picasso-west-brick-path")],p=(k,S)=>{let M=Math.min(Math.max(0,Vo(k,S,a)-3.2),Math.max(0,Vo(k,S,ns)-1),Math.max(0,Vo(k,S,O1)-3),Math.max(0,Vo(k,S,f)-2.2));if(M>0){for(const _ of u)if(M=Math.min(M,mh(k,S,_)),M===0)break}const g=Pn(-112,-118,k)*Pn(-32,-38,S),y=c0(.1,.12,g);let A=M<=4?.35:c0(.35,y,Pn(4,8,M)),I=d0(k,S);const[E,G]=H1(k,S),T=k>=-15&&k<=12&&S>=45&&S<=78,z=E>=20&&E<=78&&G>=-4&&G<=8;if((T||z)&&(A=Math.max(A,.45),z||G<=9.5)){const[_,R]=_e(Ue(E,20,74),7.5);I=Math.min(I,d0(_,R))}let q=I-A;return S>=100&&k>=10?q=Math.min(q,-2.65):S>=102.5&&k>=-60&&(q=Math.min(q,-2.05)),q},v=ie(123,-6),h=ie(123,3),r=Math.max(-75,ie(123,0)[0]+18),l=[v,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,fo.z0],[fo.x1,fo.z0],[fo.x1,fo.z1],[-84,fo.z1],[-84,34],h];oo(c,l,2,p,[d]);const i=(k,S,M)=>{const g=Z1(k,S,!1),y=(A,I,E,G,T,z,q,_,R)=>{const D=Math.max(T,q),W=Math.max(z,_),C=Math.min(T,q)-.04,j=Math.min(z,_)-.04,B=T+z>=q+_?R:[-R[0],0,-R[2]];Ms(c,[A[0],C,A[1]],[I[0],j,I[1]],[I[0],W,I[1]],[A[0],D,A[1]],[E,C],[G,j],[G,W],[E,D],B)};for(let A=0;A+1<g.length;A++){const I=g[A].p,E=g[A+1].p,G=g[A].s,T=g[A+1].s,z=E[0]-I[0],q=E[1]-I[1],_=Math.hypot(z,q);if(_<1e-5)continue;const R=[-q/_,0,z/_],D=p(I[0],I[1]),W=p(E[0],E[1]),C=M(I[0],I[1]),j=M(E[0],E[1]),N=D-C,B=W-j;if(N*B<-1e-6){const V=-N/(B-N),U=[c0(I[0],E[0],V),c0(I[1],E[1],V)],$=c0(G,T,V),Q=c0(D,W,V);y(I,U,G,$,D,Q,C,Q,R),y(U,E,$,T,Q,W,Q,j,R)}else y(I,E,G,T,D,W,C,j,R)}};i([[-145,-35],[-118,-35],v],1,()=>0),i([h,[-84,34],[-84,fo.z1],[r,fo.z1]],1,()=>0);const m=-.27-.014,w=[-6,-5,-4,-3,-2,-1,0,1,2,3],b=w.map(k=>ie(123,k)),x=k=>k<=-5?c0(0,m,Ue(k+6,0,1)):k>=2?c0(m,0,Ue(k-2,0,1)):m;for(let k=0;k+1<w.length;k++){const S=w[k],M=w[k+1],g=b[k],y=b[k+1],A=y[0]-g[0],I=y[1]-g[1],E=Math.hypot(A,I);if(E<1e-5)continue;const G=[-I/E,0,A/E],T=p(g[0],g[1]),z=p(y[0],y[1]),q=x(S),_=x(M),R=T-q,D=z-_,W=(C,j,N,B,V,U,$,Q)=>{const l0=Math.max(V,$),S0=Math.max(U,Q),b0=Math.min(V,$)-.04,V0=Math.min(U,Q)-.04,K0=V+U>=$+Q?G:[-G[0],0,-G[2]];Ms(c,[C[0],b0,C[1]],[j[0],V0,j[1]],[j[0],S0,j[1]],[C[0],l0,C[1]],[N,b0],[B,V0],[B,S0],[N,l0],K0)};if(R*D<-1e-6){const C=-R/(D-R),j=[c0(g[0],y[0],C),c0(g[1],y[1],C)],N=c0(S,M,C),B=c0(T,z,C);W(g,j,S,N,T,B,q,B),W(j,y,N,M,B,z,B,_)}else W(g,y,S,M,T,z,q,_)}}{const c=o(t.sea),a=-120,f=220,d=106,u=330,p=-2.6,v=1.2,h=12,r=8;for(let l=0;l<h;l++){const i=c0(a,f,l/h),m=c0(a,f,(l+1)/h);for(let w=0;w<r;w++){const b=c0(d,u,w/r),x=c0(d,u,(w+1)/r),k=c0(p,v,w/r),S=c0(p,v,(w+1)/r);Ca(c,[i,k,b],[m,k,b],[m,S,x],[i,S,x],[i,b],[m,b],[m,x],[i,x])}}}}const Be=`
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
`;function wh(t){if(typeof document>"u")return qt({key:`x3-sign-${t}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),e=t==="picasso"||t==="juangris"||t==="comunidad"||t==="90miles";o.width=e?512:256,o.height=e?128:256;const n=o.getContext("2d");if(n)if(t==="picasso"||t==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const a=t==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(a,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let f=64;f<o.width;f+=64)n.beginPath(),n.moveTo(f,8),n.lineTo(f,o.height-8),n.stroke()}else t==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):t==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):t==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):t==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):t==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):t==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):t==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const s=new J1(o);s.anisotropy=4,s.needsUpdate=!0;const c=qt({key:`x3-sign-${t}`,uniforms:{uSign:{value:s}},surface:Be+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return c.name=`x3-sign-${t}`,c}function xh(t){const o=new Map,e=I=>{let E=o.get(I);return E||(E=wh(I),o.set(I,E)),E},n=qt({key:"x3-asphalt",surface:Be+`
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
}`}),s=qt({key:"x3-stripe",surface:Be+`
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
}`}),c=qt({key:"x3-blue-paint",surface:Be+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),a=qt({key:"x3-concrete",surface:Be+`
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
}`}),f=qt({key:"x3-lane-concrete",surface:Be+`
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
}`}),d=qt({key:"x3-azulejo",surface:Be+`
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
}`}),u=qt({key:"x3-gravel",surface:Be+`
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
}`}),p=qt({key:"x3-bin-dado",surface:Be+`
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
}`}),v=qt({key:"x3-plaster",surface:Be+`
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
}`}),h=qt({key:"x3-sandstone",surface:Be+`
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
}`}),r=qt({key:"x3-red-stripe",surface:Be+`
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
}`}),l=qt({key:"x3-blue-bollard",surface:Be+`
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
}`}),i=qt({key:"x3-car-paint",surface:Be+`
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
}`}),m=qt({key:"x3-car-glass",surface:Be+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),w=qt({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),b=qt({key:"x3-yellow-bin",surface:Be+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),x=qt({key:"x3-green-igloo",surface:Be+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),k=qt({key:"x3-grey-bin",surface:Be+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),S=qt({key:"x3-maroon-metal",surface:Be+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),M=qt({key:"x3-foliage",params:{side:go},translucency:!0,surface:Be+`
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
}`}),g=qt({key:"x3-sea",surface:`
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
}`}),y=qt({key:"x3-breeze-block",surface:Be+`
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
}`}),A=qt({key:"x3-cast-grate",surface:Be+`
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
}`});return{base:t,asphalt:n,asphaltStripe:s,disabledBlue:c,concrete:a,laneConcrete:f,azulejo:d,gravel:u,binDado:p,plaster:v,sandstone:h,redStripe:r,blueBollard:l,carPaint:i,carGlass:m,tyre:w,yellowBin:b,greenIgloo:x,greyBin:k,maroonMetal:S,leaf:M,sea:g,breezeBlock:y,castIronGrate:A,sign:e}}const u0=(t,o,e)=>new e0(t,o,e);function bh(t,o,e){let n=e[0],s=1/0;for(let c=0;c+1<e.length;c++){const[a,f]=e[c],[d,u]=e[c+1],p=d-a,v=u-f,h=p*p+v*v,r=h>1e-9?Math.max(0,Math.min(1,((t-a)*p+(o-f)*v)/h)):0,l=a+p*r,i=f+v*r,m=(t-l)*(t-l)+(o-i)*(o-i);m<s&&(s=m,n=[l,i])}return n}function Ic(t,o){const[e,n]=bh(t,o,ns);return d0(e,n)-.03}function ze(t,o,e,n,s,c,a,f,d,u,p){const v=-s,h=n,r=(l,i,m)=>[o+n*l+v*m,i,e+s*l+h*m];t.quad(r(c,u,d),r(a,u,d),r(a,p,d),r(c,p,d)),t.quad(r(a,u,f),r(c,u,f),r(c,p,f),r(a,p,f)),t.quad(r(a,u,d),r(a,u,f),r(a,p,f),r(a,p,d)),t.quad(r(c,u,f),r(c,u,d),r(c,p,d),r(c,p,f)),t.quad(r(c,p,d),r(a,p,d),r(a,p,f),r(c,p,f)),t.quad(r(c,u,f),r(a,u,f),r(a,u,d),r(c,u,d))}function Io(t,o,e){const[n,s,c,a]=o,[f,d,u,p]=e;t.quad(a,c,u,p),t.quad(s,n,f,d),t.quad(c,s,d,u),t.quad(n,a,p,f),t.quad(p,u,d,f),t.quad(n,s,c,a)}function ec(t,o,e,n,s,c,a,f){const d=new e0(-Math.sin(e),0,Math.cos(e)).multiplyScalar(s*.5),u=o.clone().add(new e0(Math.cos(e)*n,c-a,Math.sin(e)*n)),p=o.clone().lerp(u,.48);p.y+=a*.28,t.seed=f,t.quad(ge(o),ge(p.clone().add(d)),ge(u),ge(p.sub(d)))}function Ee(t,o,e,n,s,c,a,f){const d=e.clone().normalize(),u=Math.abs(d.y)>.92?u0(1,0,0):u0(0,1,0),p=d.clone().cross(u).normalize(),v=p.clone().cross(d).normalize(),h=Math.cos(c),r=Math.sin(c),l=p.clone().multiplyScalar(h).addScaledVector(v,r).multiplyScalar(s*.5),i=v.clone().multiplyScalar(h).addScaledVector(p,-r),m=o.clone().addScaledVector(d,n),w=o.clone().addScaledVector(d,n*.48).addScaledVector(i,a);t.seed=f,t.quad(ge(o),ge(w.clone().add(l)),ge(m),ge(w.clone().sub(l)))}function La(t,o,e,n,s,c,a,f,d,u,p){const v=n.clone().addScaledVector(s,c);N0(t,n,v,.011,.004,4);for(let h=0;h<d;h++){const r=.25+.75*h/Math.max(1,d-1),l=n.clone().lerp(v,r),i=h*2.39996+e()*.55,m=a*P(e,.78,1.22),w=f*P(e,.8,1.2),b=m*P(e,.22,.65),x=m*P(e,.16,.44);ec(o,l,i,m,w,b,x,P(e,u,p))}}function An(t,o,e,n,s,c,a,f=18,d){const u=d??d0(s,c),p=n()*Math.PI*2,v=P(n,.18,.52),h=11;let r=u0(s,u-.18,c);for(let m=1;m<=h;m++){const w=m/h,b=Math.sin(w*Math.PI*.78)*v,x=u0(s+Math.cos(p)*b,u-.18+(a+.18)*w,c+Math.sin(p)*b),k=c0(.29,.145,(m-1)/h)*(m===1?1.12:1),S=c0(.29,.145,w)*(1+.05*(m%2*2-1));N0(t,r,x,k,S,7),r=x}const l=r.clone().add(u0(0,.34,0));N0(t,r.clone().add(u0(0,-.18,0)),l,.21,.16,7);for(let m=0;m<6;m++){const w=m/6*Math.PI*2+n()*.3,b=r.clone().add(u0(Math.cos(w)*.14,-.08,Math.sin(w)*.14)),x=r.clone().add(u0(Math.cos(w)*.44,-.68-n()*.28,Math.sin(w)*.44));N0(t,b,x,.036,.012,4)}const i=r.clone().add(u0(0,.18,0));for(let m=0;m<f;m++){const w=m<5?0:m<12?1:2,b=m*2.39996+n()*.28,x=Math.cos(b),k=Math.sin(b),S=-k,M=x,g=(w===0?1.85:w===1?2.55:2.35)*P(n,.88,1.14),y=w===0?1.35:w===1?.72:.12,A=w===0?-.15:w===1?-.85:-1.55,I=5;let E=i.clone();for(let G=1;G<=I;G++){const T=G/I,z=Math.sin(T*Math.PI*.85)*y+T*T*A,q=i.clone().add(u0(x*g*T,z,k*g*T));N0(o,E,q,c0(.028,.008,(G-1)/I),c0(.028,.005,T),4);const _=G===1?1:2;for(let R=0;R<_;R++){const D=(R+.5)/_,W=(G-1+D)/I;if(W<.16)continue;const C=E.clone().lerp(q,D),j=Math.sin(Math.min(1,(W-.12)/.88)*Math.PI),N=(.36+.44*j)*P(n,.88,1.12),B=.055+.03*j,V=P(n,.55,.88);for(const U of[-1,1]){const $=u0(S*U*.76+x*.48,.24-.55*W,M*U*.76+k*.48).normalize(),Q=C.clone().addScaledVector($,N*.52);Q.y+=.05;const l0=C.clone().addScaledVector($,N);l0.y-=N*.36;const S0=u0(x*B*.5,.02,k*B*.5);e.seed=V,e.quad(ge(C),ge(Q.clone().add(S0)),ge(l0),ge(Q.clone().sub(S0)))}}E=q}}}function Fs(t,o,e,n,s,c,a,f=0){const d=d0(s,c)+f,u=1.05*a,p=u0(s,d-.16-f,c),v=u0(s+P(n,-.06,.06),d+u,c+P(n,-.06,.06));N0(t,p,v,.19*a,.15*a,7);const h=13;for(let r=0;r<h;r++){const l=r*2.39996+n()*.25,i=r<4?.88:r<9?.52:.16,m=(.72+n()*.28)*a,w=Math.cos(l),b=Math.sin(l),x=v.clone().add(u0(w*m*Math.cos(i),Math.sin(i)*m,b*m*Math.cos(i)));N0(o,v,x,.022*a,.014*a,4);const k=(.62+n()*.16)*a;for(let S=-3;S<=3;S++){const M=l+S*.26,g=k*(1-Math.abs(S)*.07),y=(.24-Math.abs(S)*.04)*a,A=(.28+Math.abs(S)*.05)*a;ec(e,x,M,g,.095*a,y,A,P(n,.42,.78))}}}function yh(t,o,e,n,s,c,a=.16){const f=d0(n,s),d=f+a,u=u0(n,d+.68,s);N0(t,u0(n,f-.15,s),u,.19,.135,8);const p=u0(n,d+c,s);N0(o,u.clone().add(u0(0,-.06,0)),p,.115,.062,6);for(let v=0;v<18;v++){const h=v*2.39996+P(e,-.18,.18),r=v/18,l=u0(n+Math.cos(h)*.05,d+.56+r*.55,s+Math.sin(h)*.05),i=.28+P(e,.14,.62),m=n+Math.cos(h)*i,w=s+Math.sin(h)*i,b=u0(m,l.y+P(e,.16,.34),w),x=d+c*P(e,.62,.98),k=u0(m+Math.cos(h)*.05,x,w+Math.sin(h)*.05);if(N0(o,l,b,.088,.072,6),N0(o,b,k,.074,.042,6),v%2===0){const S=b.clone().lerp(k,.38),M=S.x+Math.cos(h+.35)*.22,g=S.z+Math.sin(h+.35)*.22,y=u0(M,S.y+.16,g),A=u0(M,x-P(e,.12,.36),g);N0(o,S,y,.058,.048,6),N0(o,y,A,.05,.03,6)}}}function Tc(t,o,e,n,s,c,a=0){const f=d0(n,s),d=u0(n,f+a+.42*c,s);N0(t,u0(n,f-.14,s),d,.085*c,.065*c,6);for(let u=0;u<20;u++){const p=u/20,v=u*2.39996+e()*.2,h=(.58+.26*(1-Math.abs(p-.5)))*c,r=(.58*p-.06)*c,l=.07*c,i=d.clone().add(u0(0,(p-.5)*.14*c,0));ec(o,i,v,h,.075*c,r,l,P(e,.32,.65))}}function Fa(t,o,e,n,s,c=20,a=1,f=1){const d=s.length;if(d<2)return;const u=[];for(let h=0;h<d;h++){const r=s[Math.max(0,h-1)],l=s[Math.min(d-1,h+1)],i=l[0]-r[0],m=l[1]-r[1],w=Math.hypot(i,m)||1;u.push([m/w,-i/w])}const p=c+1,v=t.vertexCount;for(let h=0;h<d;h++){const[r,l]=s[h],[i,m]=u[h],w=f>1e-6?Math.max(0,Math.min(1,l/f)):0;for(let b=0;b<=c;b++){const x=b/c*Math.PI*2,k=Math.cos(x),S=Math.sin(x),M=b/c*a;t.vertex([o+k*r,e+l,n+S*r],r<1e-5?[0,m>=0?1:-1,0]:[k*i,m,S*i],M,w)}}for(let h=0;h+1<d;h++)for(let r=0;r<c;r++){const l=v+h*p+r,i=v+h*p+r+1,m=v+(h+1)*p+r,w=v+(h+1)*p+r+1;t.tri(i,l,m),t.tri(i,m,w)}}function Ns(t,o,e,n,s,c,a,f=10,d=6){const u=f+1,p=t.vertexCount;for(let v=0;v<=d;v++){const h=-Math.PI*.5+v/d*Math.PI,r=Math.cos(h),l=Math.sin(h);for(let i=0;i<=f;i++){const m=i/f*Math.PI*2,w=Math.cos(m),b=Math.sin(m),x=w*r,k=l,S=b*r;t.vertex([o+x*s,e+k*c,n+S*a],[x,k,S],i/f,v/d)}}for(let v=0;v<d;v++)for(let h=0;h<f;h++){const r=p+v*u+h,l=p+v*u+h+1,i=p+(v+1)*u+h,m=p+(v+1)*u+h+1;t.tri(l,r,i),t.tri(l,i,m)}}function Mh(t,o,e=2){let n=t.map(s=>[s[0],s[1]]);for(let s=0;s<e&&!(n.length<3);s++){const c=[];o||c.push(n[0]);const a=o?n.length:n.length-1;for(let f=0;f<a;f++){const d=n[f],u=n[(f+1)%n.length];c.push([d[0]*.75+u[0]*.25,d[1]*.75+u[1]*.25]),c.push([d[0]*.25+u[0]*.75,d[1]*.25+u[1]*.75])}o||c.push(n[n.length-1]),n=c}return n}function Vs(t,o,e,n,s,c,a,f=0,d=.12,u=.38,p=2,v=d0){const h=p>0?Mh(n,a,p):[...n],r=h.length;if(r<(a?3:2))return;const i=s*.82*.5,m=c*.93,w=Math.min(.1,m*.2),b=Math.min(.075,i*.28),x=[];for(let g=0;g<r;g++){const y=h[a?(g-1+r)%r:Math.max(0,g-1)],A=h[g],I=h[a?(g+1)%r:Math.min(r-1,g+1)];let E=A[0]-y[0],G=A[1]-y[1];const T=Math.hypot(E,G);T>1e-6&&(E/=T,G/=T);let z=I[0]-A[0],q=I[1]-A[1];const _=Math.hypot(z,q);_>1e-6&&(z/=_,q/=_);let R=T>1e-6&&_>1e-6?E+z:_>1e-6?z:E,D=T>1e-6&&_>1e-6?G+q:_>1e-6?q:G;const W=Math.hypot(R,D)||1;R/=W,D/=W;const C=-D,j=R;let N=1;if(T>1e-6&&_>1e-6){const B=C*-G+j*E;N=B>.4?Math.min(1.35,1/B):1.35}x.push({rx:C,rz:j,scale:N})}const k=h.map(([g,y])=>v(g,y)),S=(g,y,A)=>[h[g][0]+x[g].rx*y*x[g].scale,A,h[g][1]+x[g].rz*y*x[g].scale],M=a?r:r-1;for(let g=0;g<M;g++){const y=(g+1)%r,A=k[g]-.14,I=k[y]-.14,E=k[g]+f+m,G=k[y]+f+m,T=E-w,z=G-w;t.quad(S(g,i,A),S(y,i,I),S(y,i*.96,z),S(g,i*.96,T)),t.quad(S(g,i*.96,T),S(y,i*.96,z),S(y,i-b,G),S(g,i-b,E)),t.quad(S(y,-i,I),S(g,-i,A),S(g,-i*.96,T),S(y,-i*.96,z)),t.quad(S(y,-i*.96,z),S(g,-i*.96,T),S(g,-(i-b),E),S(y,-(i-b),G)),t.quad(S(g,-(i-b),E),S(g,i-b,E),S(y,i-b,G),S(y,-(i-b),G)),t.quad(S(g,i,A),S(g,-i,A),S(y,-i,I),S(y,i,I))}if(!a){const g=k[0]-.14,y=k[0]+f+m;t.quad(S(0,-i,g),S(0,i,g),S(0,i-b,y),S(0,-(i-b),y));const A=r-1,I=k[A]-.14,E=k[A]+f+m;t.quad(S(A,i,I),S(A,-i,I),S(A,-(i-b),E),S(A,i-b,E))}for(let g=0;g<M;g++){const y=h[g],A=h[(g+1)%r],I=A[0]-y[0],E=A[1]-y[1],G=Math.hypot(I,E);if(G<.04)continue;const T=I/G,z=E/G,q=-z,_=T,R=Math.max(1,Math.round(G/.19));for(let D=0;D<R;D++){const W=(D+.5+P(e,-.22,.22))/R,C=y[0]+I*W,j=y[1]+E*W,N=v(C,j)+f,B=c>.9?4:3;for(const V of[-1,1])for(let U=0;U<B;U++){const $=(U+.5+P(e,-.2,.2))/B,Q=N+c*(.08+.84*$),l0=V*i*(U===B-1?.88:.98),S0=u0(C+q*l0,Q,j+_*l0),b0=u0(q*V*P(e,.45,.95)+T*P(e,-.75,.75),P(e,-.22,.62),_*V*P(e,.45,.95)+z*P(e,-.75,.75));Ee(o,S0,b0,P(e,.12,.19),P(e,.08,.13),P(e,-1.1,1.1),.02,P(e,d,u))}for(const V of[-.6,0,.6]){const U=V*i+P(e,-.04,.04),$=u0(C+q*U,N+c*P(e,.88,.97),j+_*U),Q=u0(q*P(e,-.65,.65)+T*P(e,-.75,.75),P(e,.28,.8),_*P(e,-.65,.65)+z*P(e,-.75,.75));Ee(o,$,Q,P(e,.13,.2),P(e,.09,.14),P(e,-1.2,1.2),.022,P(e,d,u))}}}}function Us(t,o,e,n,s,c,a=0){const f=d0(n,s)+a,d=u0(n,f-.14,s),u=16;for(let p=0;p<u;p++){const v=p<6?0:p<12?1:2,h=p*2.39996+P(e,-.22,.22),r=(v===0?.22:v===1?.52:.76)*c*P(e,.82,1.18),l=(v===0?1.42:v===1?1.12:.78)*c*P(e,.86,1.14),i=Math.cos(h),m=Math.sin(h),w=u0(n+i*r,f+l,s+m*r);N0(t,d,w,.026*c,.015*c,5);const b=(v===0?.78:v===1?.88:.74)*c*P(e,.88,1.14),x=(.28+.08*(1-v*.2))*c*P(e,.88,1.14),k=u0(i*.82,v===0?.72:v===1?.42:.16,m*.82).normalize(),S=w.clone().addScaledVector(k,b*.54),M=u0(i*.94,v===0?.24:v===1?-.14:-.36,m*.94).normalize(),g=P(e,.44,.82);Ee(o,w,k,b*.62,x,P(e,-.35,.35),.045*c,g),Ee(o,S,M,b*.58,x*.86,P(e,-.45,.45),.035*c,g+.04)}}function ua(t,o,e,n,s,c,a,f,d=0,u=.14,p=.38,v=d0){const h=f?s.length:s.length-1,r=c*.76,l=a*.9;for(let i=0;i<h;i++){const m=s[i],w=s[(i+1)%s.length],b=w[0]-m[0],x=w[1]-m[1],k=Math.hypot(b,x);if(k<.05)continue;const S=b/k,g=-(x/k),y=S,A=Math.max(1,Math.ceil(k/1.2));for(let G=0;G<A;G++){const T=G/A,z=(G+1)/A,q=m[0]+b*T,_=m[1]+x*T,R=m[0]+b*z,D=m[1]+x*z,W=v(q,_),C=v(R,D),j=r*.5,N=[[q-g*j,W-.12,_-y*j],[R-g*j,C-.12,D-y*j],[R+g*j,C-.12,D+y*j],[q+g*j,W-.12,_+y*j]],B=[[q-g*j*.94,W+d+l,_-y*j*.94],[R-g*j*.94,C+d+l,D-y*j*.94],[R+g*j*.94,C+d+l,D+y*j*.94],[q+g*j*.94,W+d+l,_+y*j*.94]];Io(t,N,B)}const E=Math.max(1,Math.round(k/.42));for(let G=0;G<E;G++){const T=(G+.5)/E,z=m[0]+b*T+(n()-.5)*.06,q=m[1]+x*T+(n()-.5)*.06,_=v(z,q),R=_+d,D=u0(z,_-.12,q),W=u0(z,R+a*P(n,.78,.88),q);N0(o,D,W,.018,.008,4),La(o,e,n,W.clone(),u0((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,u,p);for(const C of[-1,1]){const j=R+a*P(n,.36,.72),N=u0(z,j,q),B=u0(g*C,P(n,.08,.45),y*C).normalize();La(o,e,n,N,B,c*.44,.21,.11,4,u,p)}}}}function ii(t,o,e,n,s,c,a,f,d=36,u=0,p=.14,v=.4){const r=a*.84*.5,l=f*.94,i=Math.min(.11,l*.18),m=Math.min(.085,r*.24),w=[],b=[],x=[];for(let T=0;T<d;T++){const z=T/d*Math.PI*2,q=Math.cos(z),_=Math.sin(z);w.push(q),b.push(_),x.push(d0(n+q*c,s+_*c))}const k=(T,z,q)=>[n+w[T]*z,q,s+b[T]*z],S=c+r,M=c+r*.98,g=c+r-m,y=Math.max(.2,c-r),A=Math.max(.2,c-r*.98),I=Math.max(.2,c-r+m);for(let T=0;T<d;T++){const z=(T+1)%d,q=x[T]-.12,_=x[z]-.12,R=x[T]+u+l,D=x[z]+u+l,W=R-i,C=D-i;t.quad(k(z,S,_),k(T,S,q),k(T,M,W),k(z,M,C)),t.quad(k(z,M,C),k(T,M,W),k(T,g,R),k(z,g,D)),t.quad(k(T,y,q),k(z,y,_),k(z,A,C),k(T,A,W)),t.quad(k(T,A,W),k(z,A,C),k(z,I,D),k(T,I,R)),t.quad(k(T,I,R),k(z,I,D),k(z,g,D),k(T,g,R)),t.quad(k(z,y,_),k(T,y,q),k(T,S,q),k(z,S,_))}const E=2*Math.PI*c,G=Math.max(d*2,Math.round(E/.21));for(let T=0;T<G;T++){const z=(T+P(e,-.25,.25))/G*Math.PI*2,q=Math.cos(z),_=Math.sin(z),R=-_,D=q,W=d0(n+q*c,s+_*c)+u;for(let C=0;C<3;C++){const j=(C+.5+P(e,-.18,.18))/3,N=W+f*(.14+.78*j),B=c+r*(C===2?.88:.96),V=u0(n+q*B,N,s+_*B);for(let U=0;U<2;U++){const $=P(e,-.85,.85),Q=u0(q*P(e,.45,.95)+R*$,P(e,-.25,.65),_*P(e,.45,.95)+D*$);Ee(o,V,Q,P(e,.16,.24),P(e,.11,.16),P(e,-1.1,1.1),P(e,.015,.035),P(e,p,v))}}for(let C=0;C<2;C++){const j=W+f*(.34+.42*C+P(e,-.06,.06)),N=Math.max(.2,c-r*.94),B=u0(n+q*N,j,s+_*N),V=P(e,-.75,.75),U=u0(-q*P(e,.45,.9)+R*V,P(e,-.15,.55),-_*P(e,.45,.9)+D*V);Ee(o,B,U,P(e,.16,.23),P(e,.11,.16),P(e,-1,1),.025,P(e,p,v))}for(const C of[-r*.62,0,r*.62]){const j=c+C+P(e,-.05,.05),N=u0(n+q*j,W+f*P(e,.88,.96),s+_*j),B=u0(q*P(e,-.65,.65)+R*P(e,-.75,.75),P(e,.28,.78),_*P(e,-.65,.65)+D*P(e,-.75,.75));Ee(o,N,B,P(e,.17,.25),P(e,.12,.17),P(e,-1.2,1.2),.025,P(e,p,v))}}}function In(t,o,e,n,s,c,a,f,d,u=.24,p=5,v){const h=v??d0(n,s),r=c*P(e,.34,.42),l=u0(n,h-.18,s),i=u0(n+P(e,-.14,.14),h+r*.55,s+P(e,-.14,.14)),m=u0(n+P(e,-.22,.22),h+r,s+P(e,-.22,.22));N0(t,l,i,u*1.15,u*.92,8),N0(t,i,m,u*.92,u*.74,8);for(let w=0;w<p;w++){const b=w/p*Math.PI*2+P(e,-.35,.35),x=a*P(e,.35,.56),k=(c-r)*P(e,.44,.65),S=m.clone().add(u0(Math.cos(b)*x,k,Math.sin(b)*x));N0(t,m,S,u*.52,u*.32,7);for(let M=0;M<3;M++){const g=b+(M-1)*.65+P(e,-.22,.22),y=a*P(e,.32,.55),A=(c-r)*P(e,.18,.46),I=S.clone().add(u0(Math.cos(g)*y,A,Math.sin(g)*y));N0(t,S,I,u*.28,u*.11,5);for(let E=0;E<4;E++){const G=g+(E-1.5)*.85+e()*.3,T=u0(Math.cos(G),P(e,-.15,.58),Math.sin(G)).normalize(),z=S.clone().lerp(I,.55+.45*(E/3));La(t,o,e,z,T,P(e,.65,1.15),P(e,.42,.68),P(e,.24,.38),7,f,d)}}}}function Sh(t,o,e,n,s,c,a,f=.34){const d=d0(n,s),u=c*P(e,.33,.39),p=u0(n,d-.22,s),v=u0(n+P(e,-.12,.12),d+u*.54,s+P(e,-.12,.12)),h=u0(n+P(e,-.18,.18),d+u,s+P(e,-.18,.18));N0(t,p,v,f*1.18,f*.94,8),N0(t,v,h,f*.94,f*.78,8);const r=(m,w,b)=>{for(let x=0;x<b;x++){const k=x*2.39996+e()*.65,S=P(e,-.45,.72),M=w*P(e,.08,.68),g=Math.cos(S),y=u0(Math.cos(k)*g,Math.sin(S),Math.sin(k)*g),A=m.clone().addScaledVector(y,M),I=y.clone().add(u0(P(e,-.35,.35),P(e,-.25,.42),P(e,-.35,.35))),E=P(e,.45,.75),G=E*P(e,.68,.86);Ee(o,A,I,E,G,P(e,-1.25,1.25),E*P(e,.08,.18),P(e,1.55,1.98))}},l=7;for(let m=0;m<l;m++){const w=m/l*Math.PI*2+P(e,-.24,.24),b=m%3===0,x=a*P(e,b?.3:.42,b?.5:.64),k=(c-u)*P(e,b?.48:.28,b?.68:.52),S=h.clone().add(u0(Math.cos(w)*x,k,Math.sin(w)*x));N0(t,h,S,f*.54,f*.32,7);for(let M=0;M<4;M++){const g=w+(M-1.5)*.54+P(e,-.18,.18),y=a*P(e,.32,.56),A=(c-u)*P(e,b?.16:.04,b?.44:.34),I=S.clone().add(u0(Math.cos(g)*y,A,Math.sin(g)*y));I.y=Math.max(d+4.35,I.y),N0(t,S,I,f*.28,f*.11,5);const E=S.clone().lerp(I,.58);r(E,.95,10);for(let G=0;G<3;G++){const T=g+(G-1)*.72+P(e,-.22,.22),z=P(e,.85,1.45),q=P(e,-.18,.78),_=S.clone().lerp(I,.7+.3*(G/2)),R=_.clone().add(u0(Math.cos(T)*z,q,Math.sin(T)*z));R.y=Math.max(d+4.15,R.y),N0(t,_,R,.036,.012,4),r(R,1.05,14)}}}const i=d+c*.76;for(let m=0;m<18;m++){const w=m*2.39996+e()*.4,b=a*P(e,.14,.72),x=i+(1-b/(a*.85)*.55)*c*.19+P(e,-.4,.45);r(u0(n+Math.cos(w)*b,x,s+Math.sin(w)*b),1.15,10)}}function uo(t,o,e,n,s=3,c=0,a=0){if(o.length<2)return;const f=[],d=[],u=o.length;for(let g=0;g+1<u;g++){const y=o[Math.max(0,g-1)],A=o[g],I=o[g+1],E=o[Math.min(u-1,g+2)],G=e[Math.max(0,g-1)],T=e[g],z=e[g+1],q=e[Math.min(u-1,g+2)],_=g===u-2?s+1:s;for(let R=0;R<_;R++){const D=R/s,W=D*D,C=W*D,j=(N,B,V,U)=>.5*(2*B+(-N+V)*D+(2*N-5*B+4*V-U)*W+(-N+3*B-3*V+U)*C);f.push(u0(j(y.x,A.x,I.x,E.x),j(y.y,A.y,I.y,E.y),j(y.z,A.z,I.z,E.z))),d.push(Math.max(.004,j(G,T,z,q)))}}const p=f.length,v=n+1,h=[];for(let g=0;g<p;g++){const y=f[Math.max(0,g-1)],A=f[Math.min(p-1,g+1)];h.push(A.clone().sub(y).normalize())}const r=[],l=[],i=h[0],m=Math.abs(i.y)>.92?u0(1,0,0):u0(0,1,0);let w=i.clone().cross(m).normalize();for(let g=0;g<p;g++){const y=h[g],A=w.clone().addScaledVector(y,-w.dot(y));w=A.lengthSq()>1e-8?A.normalize():y.clone().cross(Math.abs(y.y)>.9?u0(1,0,0):u0(0,1,0)).normalize();const I=y.clone().cross(w).normalize();r.push(w.clone()),l.push(I)}const b=[],x=[],k=[0];for(let g=1;g<p;g++)k.push(k[g-1]+f[g].distanceTo(f[g-1]));for(let g=0;g<p;g++){const y=g/Math.max(1,p-1),A=g===0?d[1]-d[0]:g===p-1?d[p-1]-d[p-2]:(d[g+1]-d[g-1])*.5,I=g===0?Math.max(1e-4,k[1]-k[0]):g===p-1?Math.max(1e-4,k[p-1]-k[p-2]):Math.max(1e-4,(k[g+1]-k[g-1])*.5),E=A/I,G=[],T=[];for(let z=0;z<=n;z++){const q=z/n*Math.PI*2,_=Math.cos(q),R=Math.sin(q),D=r[g].clone().multiplyScalar(_).addScaledVector(l[g],R),W=c>0?1+c*(.62*Math.sin(q*5+a+y*4.2)+.38*Math.cos(q*3-a*1.3+y*6.5)):1,C=d[g]*W,j=f[g].clone().addScaledVector(D,C),N=D.clone().addScaledVector(h[g],-E).normalize();G.push(ge(j)),T.push(ge(N))}b.push(G),x.push(T)}const S=t.vertexCount;for(let g=0;g<p;g++){const y=k[g];for(let A=0;A<=n;A++)t.vertex(b[g][A],x[g][A],A/n*(2*Math.PI*d[g]),y)}for(let g=0;g+1<p;g++)for(let y=0;y<n;y++){const A=S+g*v+y,I=S+g*v+y+1,E=S+(g+1)*v+y,G=S+(g+1)*v+y+1;t.tri(A,I,G),t.tri(A,G,E)}const M=(g,y)=>{const A=y?h[g]:h[g].clone().negate(),I=ge(A),E=f[g].clone().addScaledVector(A,y?d[g]*.25:0),G=t.vertex(ge(E),I,0,0),T=t.vertexCount;for(let z=0;z<n;z++)t.vertex(b[g][z],I,0,0);for(let z=0;z<n;z++){const q=(z+1)%n;y?t.tri(G,T+z,T+q):t.tri(G,T+q,T+z)}};M(0,!1),M(p-1,!0)}function x1(t,o,e,n,s,c,a){const f=n.clone().normalize(),d=e.clone(),u=e.clone().addScaledVector(f,.1),p=e.clone().addScaledVector(f,.23),v=e.clone().addScaledVector(f,.34),h=e.clone().addScaledVector(f,.41);uo(t,[d,u,p,v,h],[s,c*.96,c*1.12,c*.88,c*.34],14,2,.1,o()*Math.PI*2);for(let r=0;r<5;r++){const l=r/5*Math.PI*2+P(o,-.28,.28),i=p.clone().add(u0(Math.cos(l)*c*.32,-.03,Math.sin(l)*c*.32)),m=i.clone().add(u0(Math.cos(l)*c*.56,P(o,.02,.09),Math.sin(l)*c*.56)),w=m.clone().add(u0(Math.cos(l)*c*.22,.05,Math.sin(l)*c*.22));uo(t,[i,m,w],[c*.46,c*.4,c*.14],10,2,.08,r)}for(let r=0;r<a;r++){const l=r/a*Math.PI*2+P(o,-.32,.32),i=c*P(o,.22,.68),m=v.clone().add(u0(Math.cos(l)*i,P(o,-.05,.04),Math.sin(l)*i)),w=P(o,.22,.42),b=P(o,.06,.18),x=m.clone().add(u0(Math.cos(l)*b*.68,w*.52,Math.sin(l)*b*.68)),k=x.clone().add(u0(Math.cos(l+P(o,-.3,.3))*b*.36,w*.48,Math.sin(l+P(o,-.3,.3))*b*.36)),S=P(o,.02,.03);if(uo(t,[m,x,k],[S,S*.58,.007],8,2),r%2===0){const M=l+(r%4===0?.65:-.65),g=P(o,.14,.24),y=x.clone().add(u0(Math.cos(M)*g*.55,g*.84,Math.sin(M)*g*.55));uo(t,[x,x.clone().lerp(y,.55),y],[S*.55,S*.35,.006],6,1)}}}function kh(t,o,e,n){const s=d0(e,n),c=(l,i,m)=>u0(e+l,s+i,n+m),a=[c(0,-.2,0),c(.014,.16,-.01),c(.044,.66,-.026),c(.056,1.24,-.016),c(.02,1.76,.016),c(-.02,2.18,.028)];uo(t,a,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let l=0;l<5;l++){const i=l/5*Math.PI*2+P(o,-.22,.22),m=c(Math.cos(i)*.26,-.18,Math.sin(i)*.26),w=c(Math.cos(i)*.18,.12,Math.sin(i)*.18),b=c(Math.cos(i)*.09,.48,Math.sin(i)*.09);uo(t,[m,w,b],[.105,.078,.032],10,2)}const d=a[a.length-1];uo(t,[c(-.08,1.84,.05),c(-.22,1.96,.1),c(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const u=[d.clone().add(u0(.04,-.04,-.02)),c(.24,2.66,-.15),c(.42,3.2,-.27),c(.48,3.68,-.34),c(.46,4.04,-.34)];uo(t,u,[.158,.136,.122,.114,.124],12,3,.05,.9),x1(t,o,u[4],u0(.06,1,-.05),.124,.182,8);const p=[u[2].clone(),c(.64,3.38,-.18),c(.79,3.68,-.09)];uo(t,p,[.106,.092,.1],12,2,.06,2.1),x1(t,o,p[2],u0(.26,.95,.14),.1,.154,7);const v=[d.clone().add(u0(-.04,-.04,.02)),c(-.24,2.62,.14),c(-.38,3.16,.25),c(-.44,3.64,.3),c(-.4,3.98,.29)];uo(t,v,[.152,.132,.118,.11,.12],12,3,.05,1.7),x1(t,o,v[4],u0(-.08,1,.06),.12,.176,8);const h=[d.clone().add(u0(-.1,.08,.06)),c(-.46,2.64,.28),c(-.76,3,.45),c(-.84,3.44,.49)];uo(t,h,[.122,.102,.092,.1],12,3,.06,2.8),x1(t,o,h[3],u0(-.18,.98,.12),.1,.152,7);const r=[d.clone().add(u0(-.02,0,-.04)),c(-.08,2.74,-.34),c(-.14,3.28,-.56),c(-.12,3.72,-.62)];uo(t,r,[.132,.112,.1,.108],12,3,.05,3.6),x1(t,o,r[3],u0(-.04,.98,-.18),.108,.156,7)}function zh(t,o,e,n,s,c,a){const f=d0(s,c),d=[u0(s,f-.2,c),u0(s,f+a*.35,c),u0(s,f+a*.72,c),u0(s,f+a,c)];uo(t,d,[.3,.22,.12,.028],12,3);const u=19;for(let v=0;v<u;v++){const h=v/(u-1),r=f+c0(2.4,a-.18,h),l=c0(3.45,.38,Math.pow(h,.9)),i=v<7?8:v<14?7:6,m=v*.68;for(let w=0;w<6;w++){const b=m+w/6*Math.PI*2+P(n,-.18,.18),x=u0(s+Math.cos(b)*.14,r-.04,c+Math.sin(b)*.14),k=u0(Math.cos(b)*.85,.52,Math.sin(b)*.85);Ee(e,x,k,c0(.64,.28,h),c0(.24,.13,h),P(n,-.45,.45),.035,P(n,.08,.24))}for(let w=0;w<i;w++){const b=m+w/i*Math.PI*2+P(n,-.07,.07),x=Math.cos(b),k=Math.sin(b),S=-k,M=x,g=u0(s,r,c),y=u0(s+x*l*.56,r-l*.06,c+k*l*.56),A=u0(s+x*l,r+l*.19,c+k*l);N0(t,g,y,c0(.052,.02,h),c0(.032,.012,h),5),N0(o,g.clone().lerp(y,.18),y.clone().add(u0(0,.03,0)),c0(.14,.06,h),c0(.11,.045,h),6),N0(o,y.clone().add(u0(0,.03,0)),A.clone().add(u0(0,.04,0)),c0(.11,.045,h),c0(.042,.018,h),6);const I=Math.max(5,Math.round(l*4.2));for(let E=1;E<=I;E++){const G=E/I,T=G<.56?g.clone().lerp(y,G/.56):y.clone().lerp(A,(G-.56)/.44),z=c0(1,.58,G*.72)*c0(1,.48,h);for(const q of[-1,1]){const _=u0(x*.64+S*q*.74,P(n,.24,.58),k*.64+M*q*.74);Ee(e,T,_,P(n,.34,.48)*z,P(n,.14,.2)*z,P(n,-.55,.55),.03,P(n,.08,.3));const R=u0(x*.42+S*q*.46,P(n,.72,1.08),k*.42+M*q*.46);Ee(e,T.clone().add(u0(0,.03,0)),R,P(n,.24,.36)*z,P(n,.11,.16)*z,P(n,-.7,.7),.025,P(n,.1,.34))}}for(let E=0;E<4;E++){const G=u0(x*.78+S*(E-1.5)*.36,P(n,.55,.98),k*.78+M*(E-1.5)*.36);Ee(e,A,G,c0(.38,.2,h),c0(.15,.09,h),P(n,-.45,.45),.025,P(n,.1,.32))}}}const p=u0(s,f+a-.22,c);N0(o,p,p.clone().add(u0(0,.65,0)),.075,.014,6);for(let v=0;v<10;v++){const h=v*2.39996+n()*.22,r=p.clone().add(u0(Math.cos(h)*.05,v*.06,Math.sin(h)*.05)),l=u0(Math.cos(h)*.32,1,Math.sin(h)*.32);Ee(e,r,l,P(n,.26,.38),P(n,.1,.15),P(n,-.45,.45),.02,P(n,.08,.28))}}function Ph(t,o,e,n,s,c,a,f,d){const u=d0(n,s),p=P(e,-.07,.07),v=P(e,-.07,.07),h=e()*Math.PI*2,r=10,l=[0,.16,.38,.58,.75,.87,.94],i=[.94,.98,.94,.82,.64,.38,.18],m=[];for(let g=0;g<l.length;g++){const y=l[g],A=g===0?u-.22:u+c*y,I=n+p*y,E=s+v*y,G=a*i[g],T=[];for(let z=0;z<r;z++){const q=z/r*Math.PI*2+h*.25,_=1+.08*Math.sin(q*2+h+y*3.1)+.05*Math.cos(q*3-h*1.4+y*4.5),R=G*_;T.push([I+Math.cos(q)*R,A,E+Math.sin(q)*R])}m.push(T)}for(let g=0;g+1<m.length;g++){const y=m[g],A=m[g+1];for(let I=0;I<r;I++){const E=(I+1)%r;t.quad(y[E],y[I],A[I],A[E])}}const w=[n+p*.97,u+c*.97,s+v*.97],b=m[m.length-1],x=[0,1,0],k=t.vertex(w,x,0,0);for(let g=0;g<r;g++){const y=(g+1)%r,A=t.vertex(b[y],x,0,0),I=t.vertex(b[g],x,0,0);t.tri(k,A,I)}const S=12;for(let g=0;g<S;g++){const y=.06+g/(S-1)*.88,A=u+c*y,I=n+p*y,E=s+v*y,G=y<.36?c0(.95,.98,y/.36):c0(.98,.22,Math.pow((y-.36)/.64,1.25)),T=a*G,z=8;for(let q=0;q<z;q++){const _=h+g*.48+q/z*Math.PI*2+P(e,-.18,.18),R=Math.cos(_),D=Math.sin(_),C=R*f+D*d>-.15?4:1,j=u0(I+R*T*.9,A,E+D*T*.9),N=-D,B=R;for(let V=0;V<C;V++){const U=j.clone().add(u0(N*P(e,-.16,.16)+R*P(e,-.04,.05),P(e,-.2,.22),B*P(e,-.16,.16)+D*P(e,-.04,.05))),$=u0(R*P(e,.36,.72)+N*P(e,-.34,.34),P(e,.65,1.08),D*P(e,.36,.72)+B*P(e,-.34,.34)),Q=c0(.37,.23,y)*P(e,.84,1.18),l0=Q*P(e,.44,.58);Ee(o,U,$,Q,l0,P(e,-.75,.75),Q*.09,P(e,.1,.46))}}}const M=u0(n+p*.94,u+c*.92,s+v*.94);for(let g=0;g<12;g++){const y=g*2.39996+e()*.35,A=a*P(e,.06,.24),I=M.clone().add(u0(Math.cos(y)*A,P(e,-.14,.16),Math.sin(y)*A)),E=u0(Math.cos(y)*P(e,.28,.55),P(e,.75,1.05),Math.sin(y)*P(e,.28,.55)),G=P(e,.23,.33);Ee(o,I,E,G,G*P(e,.46,.6),P(e,-.8,.8),G*.09,P(e,.12,.44))}}function li(t,o,e,n,s,c=0){const a=o(t.base.ironGreen),f=o(t.base.steel),d=o(t.base.ceramicWhite),u=d0(e,n)+c;N0(a,u0(e,u-.18-c,n),u0(e,u+.04,n),.075,.075,8),ze(a,e,n,1,0,-.14,.14,-.14,.14,u-.02,u+.035);for(const l of[-.1,.1])for(const i of[-.1,.1])N0(f,u0(e+l,u+.03,n+i),u0(e+l,u+.055,n+i),.012,.012,6);const p=u+s-.56;N0(a,u0(e,u+.035,n),u0(e,u+.52,n),.095,.068,10),N0(a,u0(e,u+.52,n),u0(e,p,n),.056,.038,10),N0(a,u0(e,u+.49,n),u0(e,u+.55,n),.088,.078,10);const v=p+.09,h=v+.28,r=h+.19;N0(a,u0(e,p,n),u0(e,v,n),.065,.14,6),N0(d,u0(e,v,n),u0(e,h,n),.135,.195,6);for(let l=0;l<6;l++){const i=l/6*Math.PI*2;N0(a,u0(e+Math.cos(i)*.142,v,n+Math.sin(i)*.142),u0(e+Math.cos(i)*.202,h,n+Math.sin(i)*.202),.011,.011,4)}N0(a,u0(e,h,n),u0(e,r,n),.25,.025,6),N0(a,u0(e,r,n),u0(e,r+.08,n),.024,.008,6)}function hi(t,o,e,n,s=.87){const c=o(t.redStripe),a=o(t.base.ironBlack),f=d0(e,n);Fa(a,e,f,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const d=.074;Fa(c,e,f,n,[[d,.01],[d,s*.34],[d,s*.69],[d,s-.042],[d*.94,s-.022],[d*.72,s-.007],[d*.36,s],[0,s+.004]],20,1,s)}function fi(t,o,e,n,s=0){const c=o(t.base.painted),a=o(t.base.lifeRing),f=o(t.redStripe),d=o(t.base.ironBlack),u=o(t.base.steel),p=n[0]-e[0],v=n[1]-e[1],h=Math.hypot(p,v)||1,r=p/h,l=v/h,i=d0(e[0],e[1]),m=d0(n[0],n[1]);ze(d,e[0],e[1],r,l,-.21,.21,-.19,.19,i-.12,i+.08),ze(c,e[0],e[1],r,l,-.19,.19,-.17,.17,i+.08,i+1.04),ze(a,e[0],e[1],r,l,-.2,.2,-.18,.18,i+1.04,i+1.12),N0(u,u0(e[0]-l*.17,i+.95,e[1]+r*.17),u0(e[0]-l*.25,i+.95,e[1]+r*.25),.075,.068,12);const w=-l,b=r,x=.21,k=u0(e[0]+w*x+r*.05,i+.95,e[1]+b*x+l*.05),S=u0(n[0]+w*x-r*.02,m+.95,n[1]+b*x-l*.02),M=k.distanceTo(S),g=e[0]+w*x,y=i+.95,A=e[1]+b*x,I=s*Math.PI/180,E=Math.cos(I),G=Math.sin(I),T=s>0?0:(m-i)/Math.max(.1,M),z=(l0,S0,b0)=>[g+r*(l0*E-S0*G)+w*b0,y+l0*G+S0*E+l0*T,A+l*(l0*E-S0*G)+b*b0],q=2,_=2+M+.04,R=z(-.04,-.045,-.024),D=z(M,-.045,-.024),W=z(M,-.045,.024),C=z(-.04,-.045,.024),j=z(-.04,.045,-.024),N=z(M,.045,-.024),B=z(M,.045,.024),V=z(-.04,.045,.024);f.quadUV(C,W,B,V,[q,0],[_,0],[_,.09],[q,.09]),f.quadUV(D,R,j,N,[_,0],[q,0],[q,.09],[_,.09]),f.quadUV(V,B,N,j,[q,0],[_,0],[_,.05],[q,.05]),f.quadUV(R,D,W,C,[q,0],[_,0],[_,.05],[q,.05]),f.quadUV(W,D,N,B,[_,0],[_+.05,0],[_+.05,.09],[_,.09]),f.quadUV(R,C,V,j,[q,0],[q+.05,0],[q+.05,.09],[q,.09]);const U=n[0]+w*x,$=n[1]+b*x,Q=d0(U,$);ze(u,U,$,r,l,-.11,.11,-.11,.11,Q-.1,Q+.025),ze(a,U,$,r,l,-.04,.04,-.04,.04,Q+.025,Q+.91),N0(a,u0(U,Q+.9,$),u0(U+w*.075,Q+1.03,$+b*.075),.018,.014,6),N0(a,u0(U,Q+.9,$),u0(U-w*.075,Q+1.03,$-b*.075),.018,.014,6),ze(d,U,$,r,l,-.09,-.04,-.04,.04,Q+.52,Q+.64)}function Ah(t,o,e){const n=o(t.carPaint),s=o(t.carGlass),c=o(t.tyre),a=o(t.base.steel),f=o(t.base.ironBlack),d=o(t.base.ceramicWhite),u=o(t.base.lifeRing),p=e.length,v=e.width,h=e.height,r=Math.cos(e.angle),l=Math.sin(e.angle),i=-l,m=r,w=p*.31,b=d0(e.x-r*w,e.z-l*w),x=d0(e.x+r*w,e.z+l*w),k=L0=>c0(b,x,L0/(2*w)+.5),S=(L0,A0,wt)=>[e.x+r*L0+i*wt,k(L0)+A0,e.z+l*L0+m*wt],M=(L0,A0,wt,ot,Y0)=>[S(L0,Y0,wt),S(A0,Y0,wt),S(A0,Y0,ot),S(L0,Y0,ot)],g=(L0,A0,wt=!0)=>{const ot=A0.length,Y0=A0[0].length,st=Array.from({length:ot},()=>Array.from({length:Y0},()=>[0,0,0])),H0=(o0,a0,y0)=>{const t0=A0[o0+1][a0],x0=A0[o0][a0],C0=A0[o0+1][y0],q0=x0[0]-t0[0],U0=x0[1]-t0[1],D0=x0[2]-t0[2],X0=C0[0]-t0[0],B0=C0[1]-t0[1],xt=C0[2]-t0[2],tt=U0*xt-D0*B0,Z0=D0*X0-q0*xt,rt=q0*B0-U0*X0;for(const[Pt,Mt]of[[o0+1,a0],[o0,a0],[o0,y0],[o0+1,y0]])st[Pt][Mt][0]+=tt,st[Pt][Mt][1]+=Z0,st[Pt][Mt][2]+=rt};for(let o0=0;o0+1<ot;o0++)for(let a0=0;a0+1<Y0;a0++)H0(o0,a0,a0+1);const H=L0.vertexCount;for(let o0=0;o0<ot;o0++)for(let a0=0;a0<Y0;a0++){const y0=st[o0][a0],t0=Math.hypot(y0[0],y0[1],y0[2])||1;L0.vertex(A0[o0][a0],[y0[0]/t0,y0[1]/t0,y0[2]/t0],o0/Math.max(1,ot-1),a0/Math.max(1,Y0-1))}for(let o0=0;o0+1<ot;o0++)for(let a0=0;a0+1<Y0;a0++){const y0=H+(o0+1)*Y0+a0,t0=H+o0*Y0+a0,x0=H+o0*Y0+(a0+1),C0=H+(o0+1)*Y0+(a0+1);L0.tri(y0,t0,x0),L0.tri(y0,x0,C0)}if(wt)for(let o0=0;o0+1<ot;o0++)L0.quad(A0[o0+1][Y0-1],A0[o0][Y0-1],A0[o0][0],A0[o0+1][0]);const J=(o0,a0)=>{let y0=0,t0=0,x0=0;for(const X0 of o0)y0+=X0[0],t0+=X0[1],x0+=X0[2];const C0=[y0/Y0,t0/Y0,x0/Y0],q0=a0?[r,0,l]:[-r,0,-l],U0=L0.vertex(C0,q0,0,0),D0=L0.vertexCount;for(let X0=0;X0<Y0;X0++){const B0=a0?ot-1:0,xt=st[B0][X0],tt=Math.hypot(xt[0],xt[1],xt[2])||1;let Z0=q0[0]*.65+xt[0]/tt*.35,rt=q0[1]*.65+xt[1]/tt*.35,Pt=q0[2]*.65+xt[2]/tt*.35;const Mt=Math.hypot(Z0,rt,Pt)||1;L0.vertex(o0[X0],[Z0/Mt,rt/Mt,Pt/Mt],0,0)}for(let X0=0;X0<Y0;X0++){const B0=(X0+1)%Y0;a0?L0.tri(U0,D0+X0,D0+B0):L0.tri(U0,D0+B0,D0+X0)}};J(A0[0],!1),J(A0[ot-1],!0)},y=(L0,A0,wt,ot,Y0,st,H0,H,J,o0,a0,y0,t0)=>[S(L0,A0,-wt),S(L0,ot,-Y0),S(L0,st,-H0),S(L0,H,-J),S(L0,o0,-a0),S(L0,y0,-t0),S(L0,y0,t0),S(L0,o0,a0),S(L0,H,J),S(L0,st,H0),S(L0,ot,Y0),S(L0,A0,wt)],A=h>1.53,I=h<=1.47,E=A?.325:.295,G=.2,T=v*.5,z=p*.5,q=A?.24:.2,_=A?.92:.83,R=A?.86:.76,D=A?.66:.57,W=A?.92:I?.86:.81;for(const L0 of[-1,1]){const A0=L0*w,wt=k(A0)+E;for(const ot of[-1,1]){const Y0=ot*(T-.018),st=Y0-ot*G,H0=u0(e.x+r*A0+i*st,wt,e.z+l*A0+m*st),H=u0(e.x+r*A0+i*Y0,wt,e.z+l*A0+m*Y0);N0(c,H0,H,E,E,18);const J=Y0+ot*.016,o0=st-ot*.035;N0(f,u0(e.x+r*A0+i*o0,wt+.022,e.z+l*A0+m*o0),u0(e.x+r*A0+i*J,wt+.022,e.z+l*A0+m*J),E*1.13,E*1.09,16);const a0=u0(e.x+r*A0+i*(Y0-ot*.006),wt,e.z+l*A0+m*(Y0-ot*.006)),y0=u0(e.x+r*A0+i*(Y0+ot*.015),wt,e.z+l*A0+m*(Y0+ot*.015));N0(a,a0,y0,E*.68,E*.6,16);const t0=u0(e.x+r*A0+i*(Y0+ot*.022),wt,e.z+l*A0+m*(Y0+ot*.022));N0(f,y0,t0,E*.22,E*.16,10)}}Io(f,M(-z+.14,z-.14,-T+.16,T-.16,q-.04),M(-z+.1,z-.1,-T+.1,T-.1,q+.08)),n.seed=e.seed;const C=z*.43,j=I||A?-z+.28:-z*.64,N=c0(C,z-.22,.38),B=c0(C,z-.16,.74),V=[y(-z,q+.1,T*.64,q+.17,T*.76,.52,T*.81,W-.16,T*.78,W-.06,T*.7,W-.03,T*.48),y(-z+.13,q+.03,T*.82,q+.09,T*.93,.55,T*.97,W-.09,T*.94,W-.01,T*.86,W+.02,T*.66),y(j,q,T*.89,q+.06,T*.97,.56,T,_-.08,T*.98,_,T*.91,_+.03,T*.72),y(c0(j,C,.34),q,T*.9,q+.06,T*.98,.55,T,_-.08,T*.98,_,T*.91,_+.025,T*.74),y(c0(j,C,.72),q,T*.9,q+.06,T*.98,.55,T,_-.08,T*.97,_-.01,T*.9,_+.02,T*.72),y(C,q,T*.89,q+.06,T*.97,.54,T,R-.06,T*.96,R+.01,T*.88,R+.055,T*.62),y(N,q+.01,T*.88,q+.07,T*.96,.51,T*.98,c0(R,D,.3)-.05,T*.93,c0(R,D,.28),T*.84,c0(R,D,.24)+.048,T*.56),y(B,q+.02,T*.84,q+.08,T*.92,.47,T*.94,c0(R,D,.74)-.04,T*.88,c0(R,D,.74)+.01,T*.78,c0(R,D,.72)+.045,T*.5),y(z-.13,q+.04,T*.76,q+.1,T*.86,.44,T*.89,D-.02,T*.82,D+.025,T*.72,D+.04,T*.44),y(z,q+.09,T*.58,q+.15,T*.69,.41,T*.74,D-.07,T*.68,D-.03,T*.58,D-.015,T*.34)];g(n,V,!0);const U=z*.06,$=A?-z+.34:I?-z+.42:-z*.44,Q=c0($,U,.52),l0=A?-z+.14:I?-z+.16:-z*.64,S0=C-.01,b0=T*.88,V0=T*.69,K0=T*.5,Q0=h-.06,ut=(L0,A0,wt,ot,Y0,st,H0)=>[S(L0,A0,-Y0),S(L0,wt,-st),S(L0,ot,-H0),S(L0,ot,H0),S(L0,wt,st),S(L0,A0,Y0)],P0=c0(_,Q0,.54),ft=c0(b0,V0,.46)+.025;g(s,[ut(l0,_-.02,_+.04,_+.08,b0*.82,b0*.78,b0*.7),ut(c0(l0,$,.65),_-.02,c0(_,Q0,.48),c0(_,Q0,.82),b0*.94,ft*.94,V0*.96),ut($+.06,_-.02,P0,Q0-.008,b0,ft,V0),ut(Q,_-.02,P0+.01,Q0+.006,b0,ft+.01,V0+.008),ut(U-.04,_-.02,P0,Q0-.01,b0*.98,ft*.98,V0*.98),ut(c0(U,S0,.58),_-.02,c0(_,Q0,.36),c0(_,Q0,.56),b0*.94,b0*.86,V0*.95),ut(S0,_-.02,_+.03,_+.06,b0*.84,b0*.78,b0*.68)],!1);const gt=(L0,A0,wt,ot,Y0)=>[S(L0,A0-.018,-ot),S(L0,A0,-ot*.94),S(L0,c0(A0,wt,.68),-c0(ot,Y0,.55)),S(L0,wt,-Y0),S(L0,wt,Y0),S(L0,c0(A0,wt,.68),c0(ot,Y0,.55)),S(L0,A0,ot*.94),S(L0,A0-.018,ot)];g(n,[gt($-.04,Q0-.018,h-.038,V0*.98,K0*.92),gt($+.18,Q0+.002,h-.006,V0+.014,K0+.02),gt(Q,Q0+.012,h+.008,V0+.018,K0+.025),gt(U-.16,Q0+.004,h-.008,V0+.012,K0+.015),gt(U+.04,Q0-.02,h-.044,V0*.97,K0*.9)],!0);for(const L0 of[-1,1]){const A0=L0*(b0*.85),wt=L0*(V0*.96),ot=L0*(b0*.96),Y0=L0*(V0*.98);N0(n,u0(...S(S0,_-.01,A0)),u0(...S(U,Q0,wt)),.032,.026,8);const st=c0($,U,.5);N0(f,u0(...S(st,_-.01,ot)),u0(...S(st,Q0,Y0)),.03,.026,8),N0(n,u0(...S(l0+.05,_-.01,ot)),u0(...S($+.04,Q0,Y0)),.052,.042,8);const H0=C-.16,H=u0(...S(H0,_+.01,L0*(T*.91))),J=u0(...S(H0-.03,_+.048,L0*(T+.1)));N0(f,H,J,.016,.014,6);const o0=Math.min(L0*(T+.03),L0*(T+.14)),a0=Math.max(L0*(T+.03),L0*(T+.14)),y0=Math.min(L0*(T+.045),L0*(T+.125)),t0=Math.max(L0*(T+.045),L0*(T+.125));Io(n,M(H0-.08,H0+.02,o0,a0,_+.018),M(H0-.06,H0+.01,y0,t0,_+.095))}Io(f,M(z-.09,z-.002,-.44,.44,q+.08),M(z-.1,z+.004,-.4,.4,q+.18)),Io(f,M(z-.09,z+.005,-.33,.33,D-.155),M(z-.11,z-.008,-.3,.3,D-.055));for(const L0 of[-1,1]){const A0=L0*.33,wt=L0*(T*.77),ot=L0*(T*.95),Y0=Math.min(A0,wt),st=Math.max(A0,wt),H0=D-.135,H=D-.048;Io(f,M(z-.11,z+.002,Y0,st,H0-.014),M(z-.13,z-.012,Y0,st,H+.014));const J=L0>0?[S(z+.008,H0,A0),S(z-.045,H0+.01,wt)]:[S(z-.045,H0+.01,wt),S(z+.008,H0,A0)],o0=L0>0?[S(z-.012,H,A0),S(z-.07,H+.015,wt)]:[S(z-.07,H+.015,wt),S(z-.012,H,A0)];d.quad(J[1],J[0],o0[0],o0[1]);const a0=S(z-.045,H0+.01,wt),y0=S(z-.23,H0+.042,ot),t0=S(z-.07,H+.015,wt),x0=S(z-.26,H+.048,ot);L0>0?d.quad(y0,a0,t0,x0):d.quad(a0,y0,x0,t0);const C0=L0*(T*.81),q0=L0*(T*.965),U0=W-.21,D0=W-.09,X0=Math.min(A0,C0),B0=Math.max(A0,C0);Io(f,M(-z-.006,-z+.08,X0,B0,U0-.012),M(-z+.006,-z+.095,X0,B0,D0+.012));const xt=S(-z-.01,U0,A0),tt=S(-z+.042,U0+.01,C0),Z0=S(-z+.01,D0,A0),rt=S(-z+.064,D0+.01,C0);L0>0?u.quad(xt,tt,rt,Z0):u.quad(tt,xt,Z0,rt);const Pt=S(-z+.23,U0+.025,q0),Mt=S(-z+.24,D0+.025,q0);L0>0?u.quad(tt,Pt,Mt,rt):u.quad(Pt,tt,rt,Mt)}Io(f,M(-z-.002,-z+.09,-T*.6,T*.6,q+.08),M(-z+.008,-z+.1,-T*.64,T*.64,q+.17)),Io(d,M(z-.025,z+.01,-.23,.23,q+.16),M(z-.03,z+.008,-.23,.23,q+.255)),Io(d,M(-z-.01,-z+.025,-.23,.23,q+.2),M(-z-.008,-z+.03,-.23,.23,q+.295))}function pa(t,o,e,n,s,c,a,f,d,u,p){const v=e(t),h=e(o.base.ironBlack),r=e(o.tyre),l=-a,i=c,m=p??d0(n,s),w=f*.5,b=d*.5;for(const k of[-1,1])for(const S of[-1,1]){const M=n+c*k*(w-.16)+l*S*(b-.16),g=s+a*k*(w-.16)+i*S*(b-.16);N0(r,u0(M-c*.03,m+.1,g-a*.03),u0(M+c*.03,m+.1,g+a*.03),.1,.1,8)}const x=(k,S,M)=>[n+c*k+l*M,m+S,s+a*k+i*M];Io(v,[x(-w+.07,.18,-b+.07),x(w-.07,.18,-b+.07),x(w-.07,.18,b-.07),x(-w+.07,.18,b-.07)],[x(-w+.02,u-.16,-b+.02),x(w-.02,u-.16,-b+.02),x(w-.02,u-.16,b-.02),x(-w+.02,u-.16,b-.02)]),ze(v,n,s,c,a,-w-.02,w+.02,-b-.02,b+.02,m+u-.16,m+u-.08),Io(v,[x(-w,u-.08,-b),x(w,u-.08,-b),x(w,u-.08,b),x(-w,u-.08,b)],[x(-w+.1,u,-b+.08),x(w-.1,u,-b+.08),x(w-.1,u,b-.08),x(-w+.1,u,b-.08)]);for(const k of[-1,1])N0(h,u0(n+c*k*(w-.02),m+u*.56,s+a*k*(w-.02)),u0(n+c*k*(w+.07),m+u*.56,s+a*k*(w+.07)),.032,.028,6);ze(h,n,s,c,a,-w*.6,w*.6,b+.01,b+.05,m+u-.14,m+u-.1)}function Ih(t,o,e,n,s,c){const a=o(t.greenIgloo),f=o(t.base.ironBlack),d=o(t.base.steel),u=d0(e,n);N0(f,u0(e,u-.08,n),u0(e,u+.1,n),.74,.72,12);const p=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let l=0;l+1<p.length;l++)N0(a,u0(e,u+p[l][0],n),u0(e,u+p[l+1][0],n),p[l][1],p[l+1][1],12);N0(d,u0(e,u+1.63,n),u0(e,u+1.78,n),.06,.04,8);const v=Math.hypot(s,c)||1,h=s/v,r=c/v;N0(f,u0(e+h*.56,u+1.16,n+r*.56),u0(e+h*.69,u+1.2,n+r*.69),.14,.13,10)}function Th(t,o,e,n,s,c){const a=o(t.base.timberBench),f=o(t.base.ironBlack),d=d0(e,n),u=Math.hypot(s,c)||1,p=s/u,h=c/u,r=-p,l=1.55;for(let i=0;i<4;i++){const m=-.15+i*.105;ze(a,e,n,h,r,-l*.5,l*.5,m-.044,m+.044,d+.425,d+.458)}for(let i=0;i<3;i++){const m=-.22-i*.025,w=d+.54+i*.115;ze(a,e,n,h,r,-l*.5,l*.5,m-.016,m+.016,w,w+.088)}for(const i of[-l*.5+.14,l*.5-.14])ze(f,e,n,h,r,i-.024,i+.024,.15,.2,d-.08,d+.44),ze(f,e,n,h,r,i-.024,i+.024,-.25,-.2,d-.08,d+.86),ze(f,e,n,h,r,i-.02,i+.02,-.22,.19,d+.39,d+.43),ze(f,e,n,h,r,i-.022,i+.022,-.22,.18,d+.61,d+.645),ze(f,e,n,h,r,i-.018,i+.018,.14,.18,d+.43,d+.62)}function qh(t,o,e,n,s,c){const a=o(t.base.steel),f=o(t.base.ceramicWhite),d=o(t.base.ironBlack),u=o(t.carGlass),p=d0(e,n),v=Math.hypot(s,c)||1,h=s/v,r=c/v,l=r,i=-h,m=3.25;N0(a,u0(e,p-.15,n),u0(e,p+m,n),.042,.036,10);const w=p+.84,b=p+2.28;ze(a,e,n,l,i,-.37,.37,.04,.072,w-.02,b+.02),ze(f,e,n,l,i,-.34,.34,.072,.08,w,b),ze(f,e,n,l,i,-.34,.34,.032,.04,w,b),ze(d,e,n,l,i,-.055,.055,.02,.14,p+2.7,p+2.79);const x=p+m;N0(d,u0(e,x-.02,n),u0(e+h*.42,x+.13,n+r*.42),.034,.028,6);const k=e+h*.44,S=n+r*.44,M=x+.14,g=(y,A,I)=>[k+l*y+h*I,M+A+I*.3,S+i*y+r*I];Io(d,[g(-.14,-.025,-.34),g(.14,-.025,-.34),g(.14,-.025,.34),g(-.14,-.025,.34)],[g(-.14,.025,-.34),g(.14,.025,-.34),g(.14,.025,.34),g(-.14,.025,.34)]),Io(u,[g(-.12,.025,-.31),g(.12,.025,-.31),g(.12,.025,.31),g(-.12,.025,.31)],[g(-.12,.034,-.31),g(.12,.034,-.31),g(.12,.034,.31),g(-.12,.034,.31)]),Io(f,[g(-.1,-.034,.02),g(.1,-.034,.02),g(.1,-.034,.3),g(-.1,-.034,.3)],[g(-.1,-.024,.02),g(.1,-.024,.02),g(.1,-.024,.3),g(-.1,-.024,.3)])}function Eh(t,o,e,n,s,c){const a=o(t.base.steel),f=o(t.disabledBlue),d=o(t.sign("wheelchair")),u=d0(e,n),p=Math.hypot(s,c)||1,v=s/p,h=c/p,r=h,l=-v,i=2.15;N0(a,u0(e,u-.14,n),u0(e,u+i,n),.032,.03,12);const m=.25,w=u+i-.5,b=u+i;ze(a,e,n,r,l,-m,m,.024,.042,w,b),ze(f,e,n,r,l,-.242,m-.008,.042,.05,w+.008,b-.008);const x=(S,M,g)=>[e+r*S+v*g,M,n+l*S+h*g],k=m-.008;d.quadUV(x(-k,w+.008,.052),x(k,w+.008,.052),x(k,b-.008,.052),x(-k,b-.008,.052),[0,0],[1,0],[1,1],[0,1])}function Dh(t,o){var u;const e=dt(39601),n=o(t.base.bark),s=o(t.base.palmBark),c=o(t.base.timberGreen),a=o(t.base.foliageCore),f=o(t.leaf),d=Ka(e,.55,(p,v,h,r,l)=>N0(n,p,v,h,r,l),(p,v,h,r,l,i,m)=>ec(f,p,v,h,r,l,i,m));{const[p,v]=qa,h=.16;ii(a,f,e,p,v,4.45,.85,.78,36,h,.14,.4);const r=En.island.tallPalm;An(s,c,f,e,r.x,r.z,r.height,18);const l=En.island.euphorbia;yh(n,c,e,l.x,l.z,l.height,h);for(const i of En.island.plants){const[m,w]=i.at;Fs(s,c,f,e,m,w,i.scale,h)}for(const[i,m,w]of[[p+1.55,v-1.25,.95],[p-1.35,v+1.85,.85],[p+2,v+.15,.8]])Tc(n,f,e,i,m,w,h)}{const p=En.centreRowPalms.items,v=[9.6,10.6,9.1,11,8.6,10.1];for(let M=0;M<Y1.length;M++){const[g,y]=Y1[M],A=(u=p[M])==null?void 0:u.at,I=Number.isFinite(g)?g:A?A[0]:-80,E=Number.isFinite(y)?y:A?A[1]:-30;An(s,c,f,e,I,E,v[M%v.length],16)}Vs(a,f,e,[ie(123,-1.35),ie(126.2,-1.35),ie(129.3,-1.35)],.76,1.24,!1,.56,.16,.44,0),Vs(a,f,e,[ie(129,-1.35),ie(129,-3.1),ie(129,-4.85)],.72,.94,!1,.56,.1,.34,0);const h=ks.junctionLawn,[r,l]=ie(h.pollardedTree.s,h.pollardedTree.o);kh(n,e,r,l);{const[M,g]=ie(129.6,-6.4),y=d0(M,g),A=(z,q,_)=>u0(M+z,y+q,g+_);uo(n,[A(0,-.18,0),A(.05,.55,.04),A(.09,1.25,-.02),A(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const I=A(.02,1.85,-.06),E=[.2,1.85,3.45,5.05];for(const z of E){const q=P(e,.95,1.35),_=I.clone().add(u0(Math.cos(z)*q*.55,P(e,.45,.72),Math.sin(z)*q*.55)),R=I.clone().add(u0(Math.cos(z)*q,P(e,.95,1.32),Math.sin(z)*q));uo(n,[I,_,R],[.095,.062,.028],8,2),Ns(a,R.x,R.y+.12,R.z,.55,.36,.55,8,5);for(let D=0;D<18;D++){const W=D*2.39996+e()*.4,C=P(e,-.25,.85),j=Math.cos(C),N=u0(Math.cos(W)*j,Math.sin(C),Math.sin(W)*j),B=R.clone().addScaledVector(N,P(e,.12,.58)),V=P(e,.24,.36);Ee(f,B,N,V,V*.58,P(e,-1,1),.03,P(e,.38,.78))}}Ns(a,M,y+3.2,g,.92,.42,.92,10,6);for(let z=0;z<26;z++){const q=z*2.39996+e()*.35,_=P(e,.15,1.45),R=u0(M+Math.cos(q)*_,y+P(e,2.85,3.68),g+Math.sin(q)*_),D=u0(Math.cos(q)*.75,P(e,.1,.85),Math.sin(q)*.75),W=P(e,.24,.38);Ee(f,R,D,W,W*.56,P(e,-1.1,1.1),.03,P(e,.4,.8))}const[G,T]=ie(129.1,-7.2);Us(c,f,e,G,T,.52)}const[i,m]=ie(h.featheryTree.s,h.featheryTree.o);In(n,f,e,i,m,4.6,2.1,.34,.74,.18,5);const[w,b]=ie(h.birdOfParadise.s,h.birdOfParadise.o);Us(c,f,e,w,b,.8);const[x,k]=ks.junctionLantern.at,S=Math.max(.14,Ic(x,k)+.055-d0(x,k));li(t,o,x,k,ks.junctionLantern.height,S);for(const M of En.westStripTrees.items){const[g,y]=M.at,A=Ic(g,y);M.kind==="palm"?An(s,c,f,e,g,y,9.4*M.scale,16,A):In(n,f,e,g,y,5.8*M.scale,2.5*M.scale,.26,.64,.19,4,A)}for(const[M,g]of[[10,24],[32,46],[54,68],[82,95]])ua(a,n,f,e,[_n(M,3.65),_n(g,3.65)],.55,.65,!1,0,.16,.38,Ic)}{const p=o(t.plaster),v=o(t.base.timberDark),h=o(t.base.ironBlack),r=-42.75,l=-41.25,i=7.75,[m,w]=_e(0,0),[b,x]=_e(0,-1),k=Math.hypot(b-m,x-w)||1,S=(b-m)/k,M=(x-w)/k,g=(q,_)=>{const R=Math.abs(_-q),D=[],W=Math.max(2,Math.round(R/4));for(let V=0;V<=W;V++)D.push(_e(c0(q,_,V/W),i));Vs(a,f,e,D,1.04,3.65,!1,0,.1,.42,0);const C=q+.4,j=_-.4;if(j<=C)return;const B=Math.max(2,Math.round((j-C)/1.18)+1);for(let V=0;V<B;V++){const U=B>1?V/(B-1):.5,$=c0(C,j,U),Q=V===0||V===B-1,l0=Q?.04:P(e,0,.16),[S0,b0]=_e($,i+l0),V0=5.1+.55*Math.sin($*.14+.5)+.32*Math.cos($*.33)+P(e,-.28,.34),K0=Math.max(4.35,Math.min(6.1,V0)),Q0=Q?.6:P(e,.6,.7);Ph(a,f,e,S0,b0,K0,Q0,S,M)}};g(-98,r-.38),g(l+.38,-11.2);{const q=_e(r,i),_=_e(l,i),R=_[0]-q[0],D=_[1]-q[1],W=Math.hypot(R,D)||1,C=R/W,j=D/W,N=_e((r+l)*.5,i),B=d0(N[0],N[1]);for(const U of[r-.18,l+.18]){const[$,Q]=_e(U,i-.1),l0=d0($,Q);ze(p,$,Q,C,j,-.18,.18,-.2,.2,l0-.16,l0+2.28),ze(p,$,Q,C,j,-.22,.22,-.24,.24,l0+2.28,l0+2.36)}const V=9;for(let U=0;U<V;U++){const $=c0(-W*.48,W*.48,U/V),Q=c0(-W*.48,W*.48,(U+.86)/V);ze(v,N[0],N[1],C,j,$,Q,-.028,.028,B+.05,B+2.02)}ze(v,N[0],N[1],C,j,-W*.49,W*.49,-.045,.045,B+.35,B+.47),ze(v,N[0],N[1],C,j,-W*.49,W*.49,-.045,.045,B+1.56,B+1.68),ze(h,N[0],N[1],C,j,W*.34,W*.46,-.06,.06,B+1.02,B+1.12)}const y=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[q,_,R,D]of y)Sh(n,f,e,q,_,R,D,.34);for(const q of En.eastRoadTrees.items.slice(0,4)){const[_,R]=q.at;In(n,f,e,_,R,9.2*q.scale,3.1*q.scale,.22,.52,.24,5)}const[A,I]=[-100.4,-70.6];An(s,c,f,e,A,I,11.2,18,d0(A,I)+.195);const[E,G]=_e(2.6,-5.6),[T,z]=_e(8.2,-4.4);An(s,c,f,e,E,G,11.8,18),An(s,c,f,e,T,z,10.6,16)}{const p=Po.parterre.corners,[v,h,r,l]=p,i=(v[0]+h[0]+r[0]+l[0])/4,m=(v[1]+h[1]+r[1]+l[1])/4,w=h[0]-v[0],b=h[1]-v[1],x=Math.hypot(w,b)||1,k=w/x,S=b/x,M=l[0]-v[0],g=l[1]-v[1],y=Math.hypot(M,g)||1,A=M/y,I=g/y,E=x*.5,G=y*.5,T=(H,J)=>[i+k*H+A*J,m+S*H+I*J],z=Po.parterre.hedge.inset,q=E-z,_=G-z;ua(a,n,f,e,[T(-q,-_),T(q,-_),T(q,_),T(-q,_)],.55,.65,!0,.04,.14,.36);const[R,D]=Po.parterre.fountain.centre;ii(a,f,e,R,D,Po.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const H of[-1,1])for(const J of[-1,1]){const o0=[T(H*(q-1.15),J*(_-1.25)),T(H*.9,J*(_-1.25)),T(H*.9,J*3.8),T(H*(q-1.15),J*1.6)];ua(a,n,f,e,o0,.32,.44,!0,.04,.14,.38);const[a0,y0]=T(H*(q-2),J*(_-2.3));d.shrub(u0(a0,d0(a0,y0)-.1,y0),H*2+J,.52,.55,1.68)}const[W,C]=Po.parterre.nwCorner.topiaryAt,j=d0(W,C);N0(n,u0(W,j-.14,C),u0(W,j+.55,C),.13,.1,8),N0(a,u0(W,j+.42,C),u0(W,j+1.38,C),.56,.54,12);for(let H=0;H<18;H++){const J=H/18*Math.PI*2,o0=j+.48+H%3*.32;La(n,f,e,u0(W,o0,C),u0(Math.cos(J),.25,Math.sin(J)).normalize(),.52,.22,.12,4,.12,.34)}const[N,B]=Po.parterre.nwCorner.yuccaAt;Tc(n,f,e,N,B,.72);const V=.18;Vs(a,f,e,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,V,.12,.38,2),Vs(a,f,e,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,V,.12,.38,2);for(const H of En.southEnd.plants){const[J,o0]=H.at;H.kind==="norfolk_pine"?zh(n,a,f,e,J,o0,13.5):H.kind==="fan_palm"?Fs(s,c,f,e,J,o0,H.scale,V):H.kind==="bird_of_paradise"?Us(c,f,e,J,o0,H.scale*1.12,V):An(s,c,f,e,J,o0,9.2*H.scale,16,d0(J,o0)+V)}Us(c,f,e,-47.4,32.2,1.18,V),Us(c,f,e,-48.6,33.3,1.05,V),Fs(s,c,f,e,-49.7,33.6,.88,V),Fs(s,c,f,e,-55.4,34.6,.86,V),Tc(n,f,e,-47,32.5,.78,V);const Q=Po.courtyard;In(n,f,e,Q.shadeTree.at[0],Q.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),An(s,c,f,e,Q.officePalm.at[0],Q.officePalm.at[1],10.6,16);for(const H of Q.southPalms)Fs(s,c,f,e,H.at[0],H.at[1],H.scale);const[l0,S0]=Oe.binYard.front,b0=S0[0]-l0[0],V0=S0[1]-l0[1],K0=Math.hypot(b0,V0)||1,Q0=b0/K0,ut=V0/K0,P0=-.8547,ft=.5191,gt=(H,J)=>[l0[0]+Q0*H+P0*J,l0[1]+ut*H+ft*J],L0=d0((l0[0]+S0[0])*.5,(l0[1]+S0[1])*.5),A0=L0+2.72;for(const[H,J]of[[3.75,.34],[10.4,-.32]]){const[o0,a0]=gt(H,J),[y0,t0]=gt(H+.15,J*.6),[x0,C0]=gt(H+.3,.02),q0=u0(o0,d0(o0,a0)-.16,a0),U0=u0(y0,L0+1.35,t0),D0=u0(x0,A0+.12,C0);uo(n,[q0,U0,D0],[.09,.068,.05],10,2)}{const[J,o0]=gt(.25,.04);let a0=u0(J,A0+.12,o0);for(let y0=1;y0<=12;y0++){const t0=c0(.25,13.85,y0/12),[x0,C0]=gt(t0,.05+.08*Math.sin(t0*1.1)),q0=u0(x0,A0+.12+.07*Math.cos(t0*1.4),C0);N0(n,a0,q0,.042,.034,6),a0=q0}}const wt=36;for(let H=0;H<wt;H++){const J=H/(wt-1),o0=c0(.28,13.82,J),[a0,y0]=gt(o0,.1+.07*Math.sin(o0*1.35)),t0=Math.exp(-Math.pow((o0-4.8)/2.6,2))*.14,x0=.8+.15*Math.sin(o0*.85+.3)+.1*Math.cos(o0*1.95-.6)+t0+P(e,-.05,.05),C0=Math.max(.62,Math.min(1.12,x0)),q0=P(e,.44,.62);Ns(a,a0+P0*.06,A0+C0*.36,y0+ft*.06,.34,C0*.42,.34,8,5);for(let D0=0;D0<32;D0++){const X0=D0*2.39996+e()*.45,B0=P(e,-.12,.96),xt=Math.cos(B0),tt=u0(Math.cos(X0)*xt,Math.sin(B0),Math.sin(X0)*xt),Z0=P(e,-.34,.34),rt=P(e,-.32,q0*.82),Pt=P(e,.02,C0*.92),Mt=u0(a0+Q0*Z0+P0*rt,A0+Pt,y0+ut*Z0+ft*rt),Ot=D0%6===0,Ct=Ot?P(e,.12,.17):P(e,.14,.2);Ee(f,Mt,tt,Ct,Ct*P(e,.62,.78),P(e,-1.3,1.3),Ct*.13,Ot?P(e,1.06,1.44):P(e,.22,.62))}const U0=.44+.08*Math.sin(o0*1.4+.9)+P(e,-.05,.06);for(let D0=0;D0<16;D0++){const X0=(D0+P(e,.05,.95))/16,B0=-X0*U0,xt=c0(.4,.16,X0)+P(e,-.05,.07),tt=P(e,-.26,.26),Z0=u0(a0+Q0*tt+P0*xt,A0+.14+B0,y0+ut*tt+ft*xt),rt=u0(P0*P(e,.32,.78)+Q0*P(e,-.45,.45),P(e,-.96,-.22),ft*P(e,.32,.78)+ut*P(e,-.45,.45)),Pt=D0%6===1,Mt=Pt?P(e,.11,.16):P(e,.13,.19);Ee(f,Z0,rt,Mt,Mt*P(e,.6,.76),P(e,-1.1,1.1),Mt*.13,Pt?P(e,1.06,1.44):P(e,.22,.6))}for(let D0=0;D0<7;D0++){const X0=(D0+.5)/7,B0=u0(a0-P0*P(e,.18,.36)+Q0*P(e,-.22,.22),A0+.14-X0*.36,y0-ft*P(e,.18,.36)+ut*P(e,-.22,.22)),xt=u0(-P0*.55+Q0*P(e,-.35,.35),P(e,-.75,.15),-ft*.55+ut*P(e,-.35,.35)),tt=D0===0,Z0=P(e,.13,.19);Ee(f,B0,xt,Z0,Z0*.68,P(e,-1,1),Z0*.12,tt?P(e,1.08,1.42):P(e,.24,.56))}}const ot=Oe.binStoreDetails.front.shrub;ua(a,n,f,e,[gt(ot.from,.48),gt(ot.to,.48)],ot.depth,ot.height,!1,0,.12,.34);const Y0=Oe.binStoreDetails.front.planter,[st,H0]=gt(Y0.t,.375);d.shrub(u0(st,L0+.42,H0),9.1,Y0.plantHeight,.42,1.24)}{const[p,v]=ko.barriers;fi(t,o,p.pivot,p.restPost,0),p.bollard&&hi(t,o,p.bollard[0],p.bollard[1],.87),fi(t,o,v.pivot,v.restPost,68);const[h,r]=Co.lantern.at;li(t,o,h,r,3.55,.05);{const Y0=qn.frame.origin,st=qn.frame.toward,H0=ne(Y0,[st[0]-Y0[0],st[1]-Y0[1]]),H=(J,o0)=>h0(H0,J,1.25);Vs(a,f,e,[H(.85),H(3.55),H(6.2)],.54,.72,!1,.58,.14,.38,0)}{const Y0=Co.juanGrisMouth.planter,[st,H0]=Y0.at,H=d0(st,H0);d.climber(u0(st,H+Y0.height-.12,H0),u0(st-.15,H+1.05,H0-.1),u0(st-.42,H+1.78,H0-.2),1.26);for(let J=0;J<26;J++){const o0=J/26,a0=u0(st-o0*.48+P(e,-.18,.18),H+Y0.height+.16+o0*1.18,H0-o0*.22+P(e,-.12,.18)),y0=u0(P(e,-.6,.6),P(e,-.35,.75),P(e,.2,.9)),t0=J%4===0,x0=t0?P(e,.11,.16):P(e,.12,.18);Ee(f,a0,y0,x0,x0*.68,P(e,-1.1,1.1),.02,t0?P(e,1.06,1.44):P(e,.24,.58))}}{In(n,f,e,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const Y0=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[st,H0]=Co.juanGrisMouth.plaque.face;for(let J=0;J+1<Y0.length;J++){const o0=Y0[J],a0=Y0[J+1],y0=4;for(let t0=0;t0<y0;t0++){const x0=(t0+.5)/y0,C0=c0(o0[0],a0[0],x0)-st*.14,q0=c0(o0[1],a0[1],x0)-H0*.14,U0=d0(C0,q0)+1.96;Ns(a,C0,U0+.18,q0,.28,.22,.28,7,4);for(let D0=0;D0<19;D0++){const X0=D0%4===0,B0=u0(C0+P(e,-.35,.35)+st*P(e,-.22,.28),U0+P(e,-.22,.52),q0+P(e,-.35,.35)+H0*P(e,-.22,.28)),xt=u0(st*P(e,-.2,.85)+P(e,-.4,.4),P(e,-.45,.85),H0*P(e,-.2,.85)+P(e,-.4,.4)),tt=X0?P(e,.12,.17):P(e,.13,.2);Ee(f,B0,xt,tt,tt*.7,P(e,-1.2,1.2),tt*.12,X0?P(e,1.06,1.44):P(e,.22,.6))}}}const H=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[J,o0,a0]of H)An(s,c,f,e,J,o0,a0,16);In(n,f,e,-118.2,-66,4.9,2.2,.22,.56,.18,5),In(n,f,e,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const l=.195,i=.22;for(const Y0 of Co.planting){const[st,H0]=Y0.at;Y0.kind==="bird_of_paradise"?Us(c,f,e,st,H0,Y0.scale,l):Y0.kind==="cycad"?Fs(s,c,f,e,st,H0,Y0.scale*.65,l):Y0.kind==="feathery_tree"?In(n,f,e,st,H0,5.4*Y0.scale,2.3*Y0.scale,.32,.68,.17,4,d0(st,H0)+l):Y0.kind==="bougainvillea"&&d.shrub(u0(st,d0(st,H0)+i-.04,H0),st,1.2*Y0.scale,.85*Y0.scale,1.28)}{const Y0=Ai.surfaces.find(J=>J.id==="picasso-entry-planter"),st=(Y0==null?void 0:Y0.outline)??[],H0=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],H=o(t.base.bark);for(const[J,o0,a0]of H0){const y0=d0(J,o0)+i;Ns(H,J,y0+.02,o0,a0*.92,.075,a0*.92,8,4),Ns(a,J,y0+a0*.32,o0,a0*.72,a0*.42,a0*.72,8,5);for(let t0=0;t0<22;t0++){const x0=t0*2.39996+e()*.5,C0=a0*P(e,.1,.95),q0=y0+P(e,.05,a0*.88),U0=u0(J+Math.cos(x0)*C0,q0,o0+Math.sin(x0)*C0),D0=u0(Math.cos(x0)*P(e,.35,.95),P(e,.25,.95),Math.sin(x0)*P(e,.35,.95)),X0=t0%5===0,B0=X0?P(e,.09,.14):P(e,.11,.18);Ee(f,U0,D0,B0,B0*.72,P(e,-1.1,1.1),.02,X0?P(e,1.08,1.44):P(e,.16,.56))}}for(const[J,o0]of st){const a0=c0(J,-112,.28),y0=c0(o0,-64.3,.28);if(Math.hypot(a0- -111.8,y0- -64.1)<.42)continue;const t0=d0(a0,y0)+i;for(let x0=0;x0<8;x0++){const C0=x0*2.39996+e()*.4,q0=u0(a0+Math.cos(C0)*.14,t0+P(e,.04,.18),y0+Math.sin(C0)*.14),U0=u0(Math.cos(C0)*.7,P(e,.3,.9),Math.sin(C0)*.7),D0=P(e,.1,.16);Ee(f,q0,U0,D0,D0*.7,P(e,-1,1),.018,x0===0?P(e,1.1,1.42):P(e,.18,.54))}}}for(const Y0 of Li)Ah(t,o,Y0);const[m,w]=ko.southRow.points,b=ne(m,[w[0]-m[0],w[1]-m[1]]),[x,k]=h0(b,6.35,2.05);Eh(t,o,x,k,-b.cx,-b.cz);const[S,M]=h0(b,-1.55,1.85);hi(t,o,S,M,.87);const[g,y]=Po.parterre.nwCorner.benchAt;Th(t,o,g,y,-.85,.52);const[A,I]=Po.parterre.nwCorner.signAt;qh(t,o,A,I,-.52,-.85);const[E,G]=Oe.binYard.front,T=G[0]-E[0],z=G[1]-E[1],q=Math.hypot(T,z)||1,_=T/q,R=z/q,D=Oe.frame.east,W=d0((E[0]+G[0])*.5,(E[1]+G[1])*.5)+.02,C=Oe.binStoreDetails.containers,[j,N,B]=C.size;for(let Y0=0;Y0<C.count;Y0++){const st=c0(C.from,C.to,Y0/Math.max(1,C.count-1)),H0=E[0]+_*st+D[0]*C.inward,H=E[1]+R*st+D[1]*C.inward;pa(t.yellowBin,t,o,H0,H,_,R,j,N,B,W)}{const Y0=o(t.base.ironBlack),st=o(t.base.ceramicWhite),H0=Oe.binStoreDetails.inside.lantern,H=-11.5+H0.fromNorthWall,[J,o0]=_e(H,-.14),[a0,y0]=_e(H,-.14-H0.out),t0=Math.min(W+H0.y,W+2.35);ze(Y0,J,o0,_,R,-.05,.05,-.02,.02,t0-.34,t0+.08),N0(Y0,u0(J,t0,o0),u0(a0,t0,y0),.018,.016,6),N0(Y0,u0(J,t0-.3,o0),u0(c0(J,a0,.72),t0,c0(o0,y0,.72)),.013,.012,5),N0(Y0,u0(a0,t0,y0),u0(a0,t0+.08,y0),.04,.1,6),N0(st,u0(a0,t0+.08,y0),u0(a0,t0+.32,y0),.1,.15,6),N0(Y0,u0(a0,t0+.32,y0),u0(a0,t0+.48,y0),.19,.02,6)}const V=[-34.24,9.81],U=[-5.33,43.75],$=Math.hypot(U[0]-V[0],U[1]-V[1])||1,Q=(U[0]-V[0])/$,l0=(U[1]-V[1])/$,S0=-l0,b0=Q,V0=(Y0,st)=>[V[0]+Q*Y0+S0*st,V[1]+l0*Y0+b0*st];for(const Y0 of[17.4,19.3]){const[st,H0]=V0(Y0,1.05);Ih(t,o,st,H0,S0,b0)}const[K0,Q0]=V0(21.4,1);pa(t.disabledBlue,t,o,K0,Q0,Q,l0,1.32,1.04,1.44);const[ut,P0]=V0(23.1,1);pa(t.yellowBin,t,o,ut,P0,Q,l0,1.32,1.04,1.44);const[ft,gt,L0]=R1.containers.size,A0=Math.atan2(49.6-48.9,-6.6- -8),wt=Math.cos(A0),ot=Math.sin(A0);for(const[Y0,st]of R1.containers.centres)pa(t.greyBin,t,o,Y0,st,wt,ot,ft,gt,L0);{const[Y0,st]=Uc,H0=d0(Y0,st),H=o(t.blueBollard),J=o(t.base.ironBlack);Fa(J,Y0,H0,st,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const o0=.78,a0=.136;Fa(H,Y0,H0,st,[[a0,.015],[a0,o0*.36],[a0,o0*.52],[a0,o0*.64],[a0,o0*.8],[a0,o0-.048],[a0*.94,o0-.024],[a0*.72,o0-.008],[a0*.36,o0],[0,o0+.004]],20,1,o0);const y0=jn.eastTerrace.ring,t0=y0[3],x0=y0[4],C0=x0[0]-t0[0],q0=x0[1]-t0[1],U0=Math.hypot(C0,q0)||1,D0=C0/U0,X0=q0/U0,B0=-X0,xt=D0,tt=(d0(t0[0],t0[1])+d0(x0[0],x0[1]))*.5,Z0=tt+3.6,rt=[.81,.84,.87,.9,.93,.955,.98];for(let i0=0;i0<rt.length;i0++){const R0=rt[i0],J0=t0[0]+C0*R0+B0*1.45,vt=t0[1]+q0*R0+xt*1.45,it=u0(J0,Z0+P(e,.05,.28),vt),zt=P(e,.85,1.55),we=P(e,.25,.82),ce=P(e,-.4,.4),se=u0(J0+B0*zt*.52+D0*ce*.5,it.y-we*.32,vt+xt*zt*.52+X0*ce*.5),Ft=u0(J0+B0*zt+D0*ce,Math.max(tt+2.65,it.y-we),vt+xt*zt+X0*ce);uo(n,[it,se,Ft],[.016,.01,.005],6,2);for(let Jt=0;Jt<18;Jt++){const me=.16+.84*(Jt/17),de=me<.5?it.clone().lerp(se,me*2):se.clone().lerp(Ft,(me-.5)*2),ye=Jt%2===0?1:-1,Ge=u0(B0*P(e,.45,.9)+D0*ye*P(e,.25,.72),P(e,-.75,.15),xt*P(e,.45,.9)+X0*ye*P(e,.25,.72)),Pe=P(e,.12,.19);Ee(f,de,Ge,Pe,Pe*P(e,.24,.34),P(e,-.9,.9),.014,P(e,.34,.68))}}{const i0=t0[0]+C0*.68-B0*2.8,R0=t0[1]+q0*.68-xt*2.8;In(n,f,e,i0,R0,7.6,2.5,.1,.34,.24,5)}const Pt=jc.points,Mt=Pt[1],Ot=Pt[2],Ct=Ot[0]-Mt[0],et=Ot[1]-Mt[1],St=Math.hypot(Ct,et)||1,kt=Ct/St,bt=et/St,yt=bt,Dt=-kt,Lt=1.95;for(let i0=0;i0<12;i0++){const R0=c0(.42,.94,i0/11),J0=Mt[0]+Ct*R0-yt*.48,vt=Mt[1]+et*R0-Dt*.48,zt=d0(J0,vt)+Lt,we=P(e,.32,.86),ce=u0(J0+yt*.26,zt+we*.55,vt+Dt*.26);N0(n,u0(J0,zt-.5,vt),ce,.022,.01,5);for(let se=0;se<14;se++){const Ft=se*2.39996+e()*.5,Jt=u0(J0+kt*P(e,-.35,.35)+yt*P(e,-.05,.42),zt+P(e,-.04,we),vt+bt*P(e,-.35,.35)+Dt*P(e,-.05,.42)),me=u0(yt*P(e,.2,.85)+kt*Math.cos(Ft)*.55,P(e,.15,.95),Dt*P(e,.2,.85)+bt*Math.cos(Ft)*.55),de=se===0&&i0%2===0,ye=P(e,.11,.18);Ee(f,Jt,me,ye,ye*P(e,.42,.64),P(e,-1,1),.018,de?P(e,1.08,1.42):P(e,.18,.58))}}}}}function Gh(t,o){const e=new lo;e.name="X3";const n=xh(t),s=new Map;function c(a){let f=s.get(a);return f||(f=new jt,s.set(a,f)),f}gh(n,c,o),ph(n,c),Dh(n,c);for(const[a,f]of s){if(f.vertexCount===0)continue;const d=new Kt(f.build(),a);d.receiveShadow=!0,d.castShadow=a!==o&&a!==n.asphalt&&a!==n.asphaltStripe&&a!==n.disabledBlue&&a!==n.laneConcrete&&a!==n.gravel&&a!==n.sea&&a!==n.castIronGrate&&a.name!=="x3-plaster-clean",d.name="X3-"+(a.name||"mesh"),e.add(d)}return e}function _h(t,o){const e=dt(2446),n=o(t.bark),s=o(qt({key:"e1-garden",params:{side:go},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),c=Ka(e,.65,(h,r,l,i,m)=>N0(n,h,r,l,i,m),(h,r,l,i,m,w,b)=>{const x=new e0(-Math.sin(r),0,Math.cos(r)).multiplyScalar(i*.5),k=h.clone().add(new e0(Math.cos(r)*l,m-w,Math.sin(r)*l)),S=h.clone().lerp(k,.48);S.y+=w*.26,s.seed=b,s.quad(ge(h),ge(S.clone().add(x)),ge(k),ge(S.sub(x)))}),{pollardedTree:a,floweringShrub:f,lantern:d}=ks.furtherNorthLawn,u=Ht(a.s,a.o,re+1.78);N0(n,Ht(a.s,a.o,re),u,.21,.16,9);for(let h=0;h<7;h++){const r=Ht(a.s+.48*Math.cos(h*2.4),a.o+.46*Math.sin(h*2.4),re+2.25+e()*.44);N0(n,u,r,.11,.064,8),c.shrub(r,h,.42,.21)}c.shrub(Ht(f.s,f.o,re),f.s,f.height,f.radius,1.2);for(const h of[-1,1])c.climber(Ht(104.2+h*.83,-4.35,re),Ht(104.2+h*.76,-4.38,1.43),Ht(104.2+h*1.63,-4.39,1.83),1.25);const p=o(t.ironGreen);N0(p,Ht(d.s,d.o,re),Ht(d.s,d.o,d.height+re),.048,.033,10),N0(p,Ht(d.s,d.o,d.height+re),Ht(d.s,d.o,d.height+re+.08),.09,.2,8),N0(o(t.ceramicWhite),Ht(d.s,d.o,d.height+re+.08),Ht(d.s,d.o,d.height+re+.35),.15,.21,8),N0(p,Ht(d.s,d.o,d.height+re+.35),Ht(d.s,d.o,d.height+re+.55),.26,.017,8);const v=o(t.timberGreen);for(const h of ks.candelabraCacti.items){const r=Ht(h.s,h.o,.88);N0(n,Ht(h.s,h.o,-.36),r,h.trunkRadius,h.trunkRadius*.68,9);for(let l=0;l<22;l++){const i=l*2.4,m=(.12+.32*e())*h.spread,w=h.s+Math.cos(i)*m,b=h.o+Math.sin(i)*m*.68,x=Ht(w,b,1.5+e()*.61),k=Ht(w,b,h.height-.9*e());N0(v,r,x,.105,.086,6),N0(v,x,k,.091,.045,6);const S=Ht(w+.19*Math.cos(i),b+.19*Math.sin(i),x.y+.35);N0(v,x,S,.071,.056,6),N0(v,S,Ht(w+.19*Math.cos(i),b+.19*Math.sin(i),k.y-.26),.055,.027,6)}}return c}function Wh(t,o){const e=new lo;e.name="E1";const n=new Map;function s(l){return n.has(l)||n.set(l,new jt),n.get(l)}function c(l,i,m){const[w,b]=ie(l,i);return[w,m,b]}function a(l,i,m,w,b,x,k,S=k){vo(s(l),[c(i,w,k),c(i,b,k),c(m,b,S),c(m,w,S)],0,x)}const f=s(o),d=[[t1,0],[t1+.5,-.012],[90.8,-.012],[93.1,re-.014],[i1,re-.014]];for(let l=1;l<d.length;l++){const[i,m]=d[l-1],[w,b]=d[l];f.quad(c(i,-6,0),c(i,-5,m),c(w,-5,b),c(w,-6,0)),f.quad(c(i,-5,m),c(i,2,m),c(w,2,b),c(w,-5,b)),f.quad(c(i,2,m),c(i,3,0),c(w,3,0),c(w,2,b))}a(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const u=v2();a(u,t1,P1,-.95,.95,-.4,0),a(u,P1,F1,A1,.95,-.4,0,re);for(const[l,i]of[P1,ms[1],ms[0]].entries()){const m=[ms[1],ms[0],F1][l],w=Os((i+m)/2,-.4);a(t.stucco,i,m,-.95,A1,-.4,w-.032);const b=l===2?m:m-.085;a(u,i,b,-.95,A1,w-.032,w),b<m&&a(t.junctionStone,b,m,-.95,A1,w-.032,w)}a(u,F1,96.6,-.95,.95,-.4,re),a(u,94.6,96.6,-2,-.95,-.4,re),a(u,96.6,i1,-.95,.95,-.4,re),a(t.lawn,96.6,110.75,-4.8,-.95,-.4,re);const p=ic.gardenWall;a(t.stucco,...Bs(p.s),-4.76,-4.54,-.4,re+p.heightStart,re+p.heightEnd),a(t.stucco,...Bs(p.s),-4.23,-4.07,-.4,re+.15,re+.38),a(t.stucco,t1,78.2,1.25,1.45,-.4,1.85),a(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Os(93,.6));for(const l of[83.5,90]){a(t.timberDark,l-.47,l+.47,1.2,1.26,0,1.89);for(let i=0;i<8;i++)a(t.timber,l-.45+i*.114,l-.344+i*.114,1.18,1.21,.02,1.86)}for(let l=0;l<24;l++){const i=p.door.s-.575+l*.048,m=w=>Math.sqrt(Math.max(0,w*w-(i+.024-p.door.s)**2));a(t.painted,i,i+.048,-4.55,-4.46,re,re+1.58+m(.58)),Math.abs(i+.024-p.door.s)<.46&&a(t.timberDark,i,i+.047,-4.47,-4.44,re,re+1.49+m(.46))}const v=_h(t,s);for(const l of rr.planters){const[i,m]=l.s;if(i<71||m>i1)continue;const[w,b]=[...l.o].sort((S,M)=>S-M),x=S=>Math.max(Os(S,w),Os(S,b),Os(S,.5))+l.height,k=[i,P1,...ms.slice().reverse(),m].filter(S=>S>=i&&S<=m);for(let S=1;S<k.length;S++){const M=k[S-1],g=k[S];a(t.painted,M,g,w,b,-.4,x(M),x(g));const y=Math.min(.055,(b-w)*.2);a(t.soil,M+.025,g-.025,w+y,b-y,-.38,x(M)+.006,x(g)+.006);const A=l.height>.3||l.id==="cervantes-alberto-corner-bed";A&&l.coping!=="brick"&&a(t.foliageCore,M+.008,g-.008,w+.074,b-.074,Math.min(x(M),x(g)),x(M)+.89,x(g)+.89);const I=Math.ceil((g-M)/.5);for(let E=0;E<I;E++){const G=(E+.5)/I,T=M+(g-M)*G,z=Ht(T,(w+b)/2,x(M)*(1-G)+x(g)*G);v.shrub(z,T,l.coping==="brick"?.36:A?1.16:.44,Math.min(.315,(b-w)*.4),A?0:1.25)}}l.coping==="brick"&&a(t.terracotta,i,m,w-.015,w+.135,x(i),x(i)+.038)}const h=ic.seatPillar;a(t.stucco,...Bs(h.s),-1.8,-.95,-.4,re+h.seatHeight),a(t.stucco,...Bs(h.s),-1.8,-1.37,re+h.seatHeight,re+h.pillarHeight),a(t.stucco,118.56,119.29,-1.8,-1.37,re+h.pillarHeight,re+h.crestHeight),a(t.painted,119.4,119.426,-1.753,-1.412,re+.54,re+1.28),a(t.coping,119.426,119.431,-1.723,-1.442,re+.57,re+1.25),a(t.ceramicBlue,118.82,119.03,-1.37,-1.346,re+1.15,re+1.36);const r=ic.brickSteps;for(let l=0;l<r.risers;l++){const i=-.95-l*.28,m=re+r.totalRise*(l+1)/r.risers;a(t.painted,...Bs(r.s),i-.28,i,-.4,m-.036);for(let w=0;w<6;w++){const b=r.s[0]+w*.126;a(t.terracotta,b,b+.124,i-.28,i+.015,m-.036,m)}}a(t.terracotta,...Bs(r.s),-2.18,-1.79,-.4,re+r.totalRise);for(const[l,i]of n){const m=new Kt(i.build(),l);m.receiveShadow=!0,m.castShadow=l!==o,m.name="E1-"+l.name,e.add(m)}return e.add(Gh(t,o)),e}function Bs(t){return[t[0],t[1]]}function Rh({x0:t,x1:o,z0:e,z1:n}){const[s,c]=ie(71.7,-6),[a,f]=ie(123,-6),[d,u]=ie(123,3),[p,v]=ie(71.7,3),h=Math.min(n,fo.z1),r=new Yn([[t,-n],[t,-e],[-118,-e],[a,-f],[s,-c],[p,-v],[d,-u],[-84,-34],[-84,-h],[o,-h],[o,-n]].map(([l,i])=>new qe(l,i)));return new cl(r).rotateX(-Math.PI/2)}function jh(t){const o=new lo;o.name="D2";const e=qt({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function s(b){return n.has(b)||n.set(b,new jt),n.get(b)}function c(b,x,k=On(b)){const[S,M]=bs(b,x);return[S,k,M]}const a=[[-70,2],[-2,2],[...Hn(...ie(2,-1.03))],[...Hn(...ie(2,1.03))],[2,6.49],[44,6.49],[...Hn(...yn(0,-1))],[...Hn(...yn(0,1))],[...Hn(...yn(0,3.6))],[51,2],[105,2]];for(let b=1;b<a.length;b++){const[x,k]=a[b-1],[S,M]=a[b];s(e).quadUV(c(x,-2.4),c(S,-2.4),c(S,M),c(x,k),[x,-2.4],[S,-2.4],[S,M],[x,k]),s(t.stucco).quad(c(x,k),c(S,M),c(S,M,0),c(x,k,0))}function f(b,x,k,S,M,g,y){const[A,I]=bs((x+k)/2,(S+M)/2);s(b).obox(A,I,Ea.ax,Ea.az,k-x,M-S,g,y)}for(let b=-70;b<105;b++){const x=On(b);f(t.painted,b,b+1,-2.46,-2.19,0,x+.12),f(t.stucco,b,b+1,-2.65,-2.4,x+.1,x+.42),f(t.foliageCore,b,b+1,-3.8,-2.36+.035*Math.sin(b*2),x+.4,x+1.96+.05*Math.sin(b))}const d=dt(2269),u=new dr(new en(1,1),t.foliageCore,352),p=new rl;for(let b=0;b<16;b++){const x=-64+b*11+d()*3,k=6+d()*5;f(t.bark,x-.17,x+.17,-5.78,-5.44,0,k);for(let S=0;S<22;S++){const M=S*2.4,[g,y]=bs(x+Math.min(2.4,S*.23)*Math.sin(M),-5.6+Math.min(2.4,S*.23)*Math.cos(M));p.position.set(g,k-1.6+d()*3.6,y),p.scale.set(1.1+d(),1.35+d()*1.7,1.1+d()),p.rotation.set(.22*d(),M,.33*d()),p.updateMatrix(),u.setMatrixAt(b*22+S,p.matrix)}}u.name="D2-west-screen",u.castShadow=u.receiveShadow=!0,o.add(u);for(const[b,x]of[[-160,-24],[50,180]])s(t.lawn).quad(c(b,-35,-.12),c(x,-35,-.12),c(x,48,-.12),c(b,48,-.12));for(const[b,x]of[[-70,-2],[51,105]])s(t.lawn).quad(c(b,2),c(x,2),c(x,6.5),c(b,6.5));for(const b of[-69,103])f(t.lawn,b-1,b+1,2,14,0,.78),f(t.foliageCore,b-1,b+1,2,14,.79,2.55);for(let b=2;b<44;b++){const x=On(b);if(f(t.painted,b,b+1,6.46,6.58,0,x+.1),b>=3&&b<40){const k=S=>On(S)-.23*Ue((35.5-S)/16,0,1);vo(s(t.lawn),[c(b,6.58,x+.04),c(b+1,6.58,On(b+1)+.04),c(b+1,9.1,k(b+1)),c(b,9.1,k(b))],0,0)}}for(const[b,x]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[k]=Hn(b,x),S=6.78,M=On(k);f(t.stucco,k-.14,k+.14,S-.14,S+.14,M-.04,M+.052);const g=(y,A,I,E)=>f(y,k-A,k+A,S-A,S+A,M+I,M+E);g(t.ironBlack,.1,0,.29),g(t.ironBlack,.049,.27,2.65),g(t.ironBlack,.17,2.65,2.72),g(t.lanternPane,.135,2.72,3.09);for(const y of[-.14,.14])for(const A of[-.14,.14])f(t.ironBlack,k+y-.013,k+y+.013,S+A-.013,S+A+.013,M+2.72,M+3.09);g(t.ironBlack,.2,3.09,3.15),g(t.ironBlack,.13,3.15,3.2)}for(const b of[-1,1]){const x=(A,I,E)=>{const[G,T]=ie(A,I*b);return[G,E,T]},k=b<0?-2:2,S=x(2,1.08,.87),M=x(6.4,1.1,.94),g=c(k,6.49,.89),y=c(k,2,.87);if(b>0){const A=x(6.4,2.22,.938);vo(s(t.lawn),[S,g,A,M],0,0)}else vo(s(t.lawn),[y,S,M,g],0,0)}const[v,h]=Cn,r=s(a2());function l(b,x,k=Bi(b,x)){const[S,M]=yn(b,x);return[S,k,M]}const i=s(t.painted),m=s(zr()),w=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let b=1;b<w.length;b++){const x=w[b-1],k=w[b],S=Da(x),M=Da(k);if(r.quadUV(l(S,x),l(M,k),l(h,k),l(h,x),[S,x],[M,k],[h,k],[h,x]),k<=3.6){const g=(y,A)=>l(y,A,.88-.001*y);m.quad(g(u1,x),g(u1,k),g(M,k),b===1?g(M,k):g(S,x))}for(const[g,y]of[[S-.1,M-.1],[h,h]]){const A=(I,E)=>l(I,E,.93);i.quad(A(g,x),A(y,k),A(y+.1,k),A(g+.1,x)),i.quad(l(g,x,0),l(y,k,0),A(y,k),A(g,x)),i.quad(A(g+.1,x),A(y+.1,k),l(y+.1,k,0),l(g+.1,x,0)),b===1&&i.quad(l(g,x,0),A(g,x),A(g+.1,x),l(g+.1,x,0)),b===w.length-1&&i.quad(A(y,k),l(y,k,0),l(y+.1,k,0),A(y+.1,k))}}vo(s(t.lawn),[l(0,5.3,.41),l(0,10,.41),l(2.9,10,.41),l(2.9,5.3,.41)],0,0),vo(s(t.lawn),[l(0,3.6,.83),l(0,5.3,.83),l(v-.1,5.3,.83),l(v-.1,3.6,.83)],0,0),s(t.stucco).quad(l(v,5.3),l(v,5.3,0),l(h,5.3,0),l(h,5.3)),m.quad(l(0,3.6,.88),l(0,3.6,0),l(v-.1,3.6,0),l(v-.1,3.6,.88)),m.quad(l(0,1,0),l(0,3.6,0),l(0,3.6,.88),l(0,1,.88));for(const[b,x]of n){const k=new Kt(x.build(),b);k.name="D2-"+b.name,k.receiveShadow=!0,k.castShadow=b!==e&&x!==r,o.add(k)}return o}function Ch(t,o,e,n){const s=t.outline,c=s.length;function a(b,x){return s.map(([k,S],M)=>{const g=s[(M+c-1)%c],y=s[(M+1)%c],[A,I]=Wn(k-b*Math.sign(y[1]-g[1]),S+b*Math.sign(y[0]-g[0]));return[A,x,I]})}const f=t.height,d=t.wall,u=f-.052,p=a(.012,0),v=a(.012,f-.04),h=a(0,f-.04),r=a(0,f),l=a(d,f),i=a(d,u);function m(b,x,k){for(let S=0;S<c;S++){const M=(S+1)%c;b.quad(x[S],k[S],k[M],x[M])}}m(o,p,v),m(e,v,h),m(e,h,r),m(e,r,l),m(o,l,i);function w(b,x,k){const S=x.map(M=>b.vertex(M,[0,k,0],M[0],M[2]));for(const[M,g,y]of Ws.triangulateShape(x.map(([A,,I])=>new qe(A,I)),[]))b.tri(S[M],S[k>0?y:g],S[k>0?g:y])}return w(n,i,1),w(o,p,-1),u}function Lh(t,o,e,n){const{width:s,bottom:c,height:a,projection:f,bars:d,mid:u,frame:p}=t;function v(i,m,w,b,x,k,S){const M=(g,y)=>{const[A,I]=h0(p,u+g,-y);return[A,S,I]};vo(i,[M(m,x),M(m,b),M(w,b),M(w,x)],S-k)}const h=s/2,r=f,l=c+a;v(n,-h-.07,h+.07,0,r+.035,c-.055,c),v(o,-h,h,0,.038,c,l);for(const i of[-h,0,h])v(o,i-.025,i+.025,.038,.073,c,l);for(let i=c+.045;i<l-.05;i+=.088)for(const m of[-1,1]){const w=m*h/2;v(o,w-h/2+.028,w+h/2-.028,.038,.06,i,i+.078)}for(let i=0;i<d;i++){const m=-h+i*s/(d-1);v(e,m-.012,m+.012,r-.012,r+.012,c,l)}for(const i of[-1,1]){const m=i*h;v(e,m-.012,m+.012,r/2-.012,r/2+.012,c,l);for(const w of[c+.04,c+.48,l-.1])v(e,m-.016,m+.016,.065,r-.012,w,w+.03)}for(const i of[c+.04,c+.48,l-.1])v(e,-h-.025,h+.025,r+.012,r+.04,i,i+.03)}function Fh(t,o){const e=new lo;e.name="MP2";const n=new Map;function s(p){return n.has(p)||n.set(p,new jt),n.get(p)}const c=new jt,a=s("bark");function f(p,v,h,r,l,i,m){const w=new e0(Math.cos(v),0,Math.sin(v)),b=new e0(-w.z,0,w.x);c.seed=m;const x=(k,S)=>ge(p.clone().addScaledVector(w,h*k).addScaledVector(b,r*S).add(new e0(0,l*k-i*k*k-.26*r*Math.abs(S),0)));for(const k of[-1,1])c.quad(x(0,0),x(.48,0),x(.48,k),x(0,k*.03)),c.quad(x(.48,0),x(1,0),x(1,k*.035),x(.48,k))}for(const p of Hl){const v=Ch(p,s("stucco"),s("coping"),s("soilMound")),h=p.planting;for(let r=0,l=h.along[0];l<=h.along[1]+1e-6;l+=h.spacing,r++){const i=dt(Gn(p.id+"-"+r)),[m,w]=Wn(l,h.across),b=new e0(m,v-.009,w);if(h.kind==="mixed"&&r%2)for(let x=0;x<30;x++)f(b,x*2.4,.09+.16*i(),.012+.015*i(),.34+.37*i(),.075+.22*i(),.35+.35*i());else{const x=Ka(i,o,(S,M,g,y,A)=>N0(a,S,M,g,y,A),f),k=h.scale*(p.id==="south-lane-right-far-bed"&&r===0?.42:.68);x.shrub(b,i()*6.28,h.scale*h.heightScale*(.93+.16*i()),k)}}}for(const p of Ni)Lh(p,s("timberDark"),s("ironBlack"),s("terracotta"));const d=qt({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});d.side=go;function u(p,v,h){const r=new Kt(v.build(),h);r.name="MP2-"+p,r.castShadow=r.receiveShadow=!0,e.add(r)}u("leaves",c,d);for(const[p,v]of n)u(p,v,t[p]);return e.userData.dispose=()=>{e.removeFromParent();for(const p of e.children)p instanceof Kt&&p.geometry.dispose();d.dispose()},e}const w2=t=>{const o=N2.surfaces.find(e=>e.id===t);if(!o)throw Error("Missing middle pool surface: "+t);return o},Pr=t=>{const o=w2(t),e=o.outline;return o.hard?e:V2(e,!0,o.corners??.3,o.corners??.3)},di=t=>[...t,t[0]],oc=w2("middle-pool-north-path"),Ar=oc.lines.map(t=>Ii(t)),Ir=oc.width/2,Nh=F2(Ar.map(t=>Ti(t,Ir)),oc.joins,.2),Vh=Cc.difference([di(Pr("middle-pool-north-lawn"))],[di(Sr)]).map(t=>t.map(o=>o.slice(0,-1))),Uh=Pr("middle-pool-north-garden"),Bh=Pr("middle-pool-north-front-patio"),$h=(t,o)=>Ar.some(e=>Vo(t,o,e)<Ir-.12),fs=K1.terraces.find(t=>t.id==="middle-pool-north-terrace"),nn={ring:fs.outline,level:fs.rise,wall:fs.outline.slice(0,fs.planting.edges.length+1),wallHeight:fs.face.height,wallThickness:fs.face.thickness};function Hh(t,o,e){const n=[];let s=0;return t.forEach((c,a)=>{a&&(s+=Math.hypot(c[0]-t[a-1][0],c[1]-t[a-1][1])),s>=o&&s<=e&&n.push(c)}),n}function x2(t,o){const e=ka(t,o),n=ka(t,-o);return e[e.length>>1][1]<n[n.length>>1][1]?e:n}const Oh=oc.edges.filter(t=>t.kind==="hedge").map(t=>({line:x2(Hh(Ar[t.line],t.span[0],t.span[1]),Ir+t.width/2),height:t.height,depth:t.width})),Yh={line:x2(nn.wall,fs.planting.inset),height:nn.wallHeight+.45,depth:.8},Xh=[...Oh,Yh].flatMap(({line:t,height:o,depth:e})=>{const n=Math.max(1,Math.round(1/Math.hypot(t[1][0]-t[0][0],t[1][1]-t[0][1]))),s=t.filter((c,a)=>a%n===0||a===t.length-1);return s.slice(1).map((c,a)=>{const f=s[a],d=Math.hypot(c[0]-f[0],c[1]-f[1]),u=(c[0]-f[0])/d*.15,p=(c[1]-f[1])/d*.15,v=a===0?0:1,h=a===s.length-2?0:1;return{from:[f[0]-u*v,f[1]-p*v],to:[c[0]+u*h,c[1]+p*h],height:o,depth:e}})}),nc={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[12.95,-.8],[12.95,0],[17.4,0],[17.4,2.3],[11.8,2.3],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6},{from:[12.2,2.75],to:[17.2,2.75],height:.75,depth:.7}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"estimated",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg","/map/ground.jpg"],trust:"Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, and a white meter box with a tiled top at the end of the hedge. An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Estimated: their exact places (about 1 m; the pollarded tree about 0.5 m, from the December 2020 upstairs view). Inferred: the paving edges and the table under the canopy.",level:.02,patios:[{paving:"terracotta",ring:[[.3,-.4],[8.6,-.4],[8.6,2.9],[.3,2.9]]}],lawns:[[[.3,2.9],[8.6,2.9],[8.6,4.2],[6.5,6.2],[5.7,7],[.4,4.5]]],walls:[],hedges:[{from:[.5,3.2],to:[6.6,3.2],height:1.15,depth:.6}],trees:[{at:[.6,2.35],height:6.4,crown:3.3,lean:[-.55,.1]},{at:[7.1,8.65],height:4.6,crown:2.6,lean:[0,0],pollard:!0}],furniture:[{kind:"table",at:[7.2,1.5],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[7.2,1.5],color:"orange"},{kind:"meter-box",at:[-.9,5.35],turn:.15}]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front patios of the south row",confidence:"photographed",front:[[-124.08,106.29],[-105.42,95.2]],evidence:["reference/photos/02-pool-from-upper-floor-2020-12.png","IMG_2193.jpg","IMG_2194.jpg"],trust:"Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020.",level:.02,mirror:!0,patios:[{paving:"stone",ring:[[1.5,-.2],[3.8,-.2],[3.75,2.5],[2.5,2.75],[1.5,2.3]]},{paving:"terracotta",ring:[[4.8,-.2],[8.6,-.2],[8.5,2.4],[4.8,2.4]]},{paving:"stone",ring:[[9.6,-.2],[13.4,-.2],[13.1,2.4],[12.6,2.9],[10,2.75]]},{paving:"terracotta",ring:[[14.5,-.2],[21.4,-.2],[21.4,3.2],[14.6,3.2]]}],lawns:[[[-.4,-.2],[21.4,-.2],[21.4,4.4],[15.2,4.8],[11,4.55],[6,4.5],[-.4,4.4]],[[-1.4,5.4],[3.4,5.4],[7.5,5.2],[7.5,6.4],[3.6,7.4],[-1.4,7.6]],[[9.5,4.3],[21.4,4.3],[17.6,6.2],[14.8,10],[12.4,8.6],[10.5,5.6]]],path:[[-127.5,102.05],[-125.27,100.65],[-123.6,99.12],[-121.3,97.75],[-119.5,96.9],[-118,95.65],[-117.75,94.3]],pathWidth:1.05,walls:[],hedges:[{from:[.35,3.3],to:[2,3.55],height:1.2,depth:1.4}],shrubs:[{at:[4.3,.75],radius:.52,height:1.75},{at:[9.1,1.2],radius:.5,height:1.6},{at:[11.3,.4],radius:.36,height:1.35},{at:[.7,.55],radius:.42,height:1.7}],trees:[{at:[9.08,2.25],height:3,crown:1.5,lean:[0,0],pollard:!0}],furniture:[{kind:"mat",at:[2.7,.75],turn:.12},{kind:"covered",at:[6.75,1.4],size:[1.15,.8,.95],color:"green"},{kind:"covered",at:[10.35,1.35],size:[1.25,.95,.76],color:"grey"},{kind:"light",at:[3,3.35]},{kind:"light",at:[9.9,3.8]}]}]};function sc(t){const[[o,e],[n,s]]=t.front,c=Math.hypot(n-o,s-e),a=(n-o)/c,f=(s-e)/c,d="mirror"in t&&t.mirror?-1:1;return([u,p])=>[o+a*u-f*p*d,e+f*u+a*p*d]}const Zh=[...Xh,...nc.sides.flatMap(t=>{const o=sc(t);return t.hedges.map(e=>({from:o(e.from),to:o(e.to),height:e.height+t.level,depth:e.depth}))})],Kh=nc.sides.flatMap(t=>{const o=sc(t);return t.trees.map(e=>({...e,at:o(e.at)}))}),Jh=nc.sides.flatMap(t=>{const o=sc(t);return"shrubs"in t?t.shrubs.map(e=>({...e,at:o(e.at)})):[]});function Qh(t){const o=new lo;o.name="MP1-patios";const e=new jt,n=new jt,s=new jt,c=new jt,a=new jt,f=new jt,d=new jt,u=new jt;for(const[b,...x]of Vh)s.horizontal(b,.012,!0,void 0,x);s.horizontal(Uh,.012),e.horizontal(Bh,.022);for(const[b,...x]of Nh)n.horizontal(b,.022,!0,void 0,x);c.horizontal(nn.ring,nn.level),nn.ring.forEach(([b,x],k)=>{const[S,M]=nn.ring[(k+1)%nn.ring.length],g=nn.level;a.quad([b,0,x],[b,g,x],[S,g,M],[S,0,M]),a.quad([S,0,M],[S,g,M],[b,g,x],[b,0,x])});const p=nn.wall,v=ka(p,nn.wallThickness),h=ka(p,-nn.wallThickness),r=v[2][1]<h[2][1]?v:h;_s(a,p.map((b,x)=>({left:r===v?r[x]:b,right:r===v?b:r[x],base:0,top:nn.wallHeight})));for(const b of nc.sides){const x=sc(b),k=b.level;for(const S of b.patios){const M=S.ring.map(x);(S.paving==="stone"?n:e).horizontal(M,k),k>.1&&M.forEach(([g,y],A)=>{const[I,E]=M[(A+1)%M.length];a.quad([g,0,y],[g,k,y],[I,k,E],[I,0,E]),a.quad([I,0,E],[I,k,E],[g,k,y],[g,0,y])})}for(const S of b.lawns)s.horizontal(S.map(x),k-.008);"path"in b&&n.horizontal(Ti(Ii(b.path),b.pathWidth/2),k+.004);for(const S of b.walls){const M=S.points.map(x),g=S.thickness/2;_s(a,M.map(([y,A],I)=>{const[E,G]=M[Math.max(0,I-1)],[T,z]=M[Math.min(M.length-1,I+1)],q=Math.hypot(T-E,z-G),_=-(z-G)/q*g,R=(T-E)/q*g;return{left:[y-_,A-R],right:[y+_,A+R],base:0,top:S.height}}))}for(const S of b.furniture){const[M,g]=x(S.at),[y,A]=x([S.at[0]+1,S.at[1]]);l(S,M,k,g,Math.atan2(A-g,y-M)+(S.turn??0))}}function l(b,x,k,S,M){const g=Math.cos(M),y=Math.sin(M),A=(G,T)=>[x+g*G-y*T,S+y*G+g*T],I=(G,T,z)=>{const[q,_]=A(G,T);return new e0(q,k+z,_)},E=(G,T,z,q,_,R,D,W=0)=>G.obox(...A(T,z),Math.cos(M+W),Math.sin(M+W),q,_,k+R,k+D);if(b.kind==="table"){E(u,0,0,1.3,.8,.71,.745);for(const T of[-.57,.57])for(const z of[-.33,.33])E(d,T,z,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,b.chairs).forEach(([T,z,q])=>{const _=Math.cos(q);E(u,T,z,.45,.42,.42,.45);for(const R of[-.21,.21])E(d,T+R,z+.19*_,.035,.035,0,.42),E(d,T+R,z-.2*_,.035,.035,0,.88),E(d,T+R,z,.045,.42,.62,.65);for(const R of[.58,.7,.8])E(u,T,z-.2*_,.4,.022,R,R+.075)})}else if(b.kind==="recliner"){f.seed=.3;const G=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let T=1;T<G.length;T++){const[z,q]=G[T-1],[_,R]=G[T],D=[I(z,-.24,q),I(z,.24,q),I(_,.24,R),I(_,-.24,R)].map(W=>[W.x,W.y,W.z]);f.quad(D[0],D[1],D[2],D[3]),f.quad(D[3],D[2],D[1],D[0]);for(const W of[-.26,.26])N0(d,I(z,W,q),I(_,W,R),.014)}for(const T of[-.28,.28])N0(d,I(-.42,T,.01),I(.3,T,.62),.014),N0(d,I(.4,T,.01),I(-.4,T,.62),.014),N0(d,I(-.42,T,.63),I(.32,T,.63),.02)}else if(b.kind==="covered"){const[G,T,z]=b.size,q=f;q.seed=b.color==="green"?2:.3;const _=(W,C)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([j,N])=>{const B=I(j*G*W/2,N*T*W/2,C);return[B.x,B.y,B.z]}),R=[_(.97,.02),_(1.03,z*.45),_(1,z-.04),_(.9,z)],D=W=>{q.quad(W[0],W[1],W[2],W[3]),q.quad(W[3],W[2],W[1],W[0])};for(let W=1;W<R.length;W++)for(let C=0;C<4;C++)D([R[W-1][C],R[W-1][(C+1)%4],R[W][(C+1)%4],R[W][C]]);D(R[3])}else if(b.kind==="mat")for(let G=0;G<12;G++)f.seed=G%2?1:0,E(f,-.55+G*.1,0,.1,.85,.004,.016);else if(b.kind==="light")E(d,0,0,.11,.11,0,.3),E(a,0,0,.13,.13,.3,.44),E(d,0,0,.17,.17,.44,.475);else if(b.kind==="meter-box")E(a,0,0,.95,.42,0,.98),E(e,0,0,1.05,.52,.98,1.03),E(d,0,.215,.4,.012,.5,.72);else if(b.kind==="parasol"){f.seed=b.color==="orange"?3:b.color==="dark"?0:b.color==="cream"?.7:1;const G=8,T=2.62;E(d,0,0,.42,.42,0,.07),N0(u,I(0,0,.05),I(0,0,T+.06),.021);const z=(_,R)=>Array.from({length:G+1},(D,W)=>{const C=I(Math.cos(W*2*Math.PI/G)*_,Math.sin(W*2*Math.PI/G)*_,R);return[C.x,C.y,C.z]}),q=b.closed?[z(.03,T),z(.1,2.2),z(.14,1.45),z(.07,1.3)]:[z(.03,T),z(1.4,2.12),z(1.4,1.98)];for(let _=1;_<q.length;_++)for(let R=0;R<G;R++){const[D,W,C,j]=[q[_-1][R],q[_-1][R+1],q[_][R+1],q[_][R]];f.quad(D,W,C,j),f.quad(j,C,W,D)}if(!b.closed)for(let _=0;_<G;_++){const[R,D,W]=q[1][_];N0(u,I(0,0,1.95),new e0(R,D-.02,W).lerp(I(0,0,T-.04),.45),.009)}}}const i=qt({key:"patio-stone",surface:`${wr}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),m=qt({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  if(vPSeed>1.5) s.albedo=(vPSeed>2.5 ? vec3(.62,.19,.05) : vec3(.05,.13,.08))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed)*(1.-step(1.5,vPSeed)*step(vPSeed,2.5)); s.rough=.9;
  return s;
}`}),w=(b,x,k,S=!0)=>{if(!x.idx.length)return;const M=new Kt(x.build(),k);M.name="MP1-patio-"+b,M.castShadow=S,M.receiveShadow=!0,o.add(M)};return w("tiles",e,t.terracotta,!1),w("stone",n,i,!1),w("lawns",s,t.lawn,!1),w("walls",a,t.painted),w("soil",c,zr(),!1),w("cloth",f,m),w("frames",d,t.lounger),w("wood",u,t.timber),o}const tf="6265801UF1366N_part5",ef=.515,of=.17,nf=[{id:"south-house",corners:[54,52],from:.35,top:7.5,openings:[{kind:"shutters",opening:[2.02,2.92,4.63,5.72],sag:.12,leaves:2,ajar:!0},{kind:"shutters",opening:[1.55,3.4,.515,2.93],sag:.2,leaves:4,ajar:!0}],panels:[{u:[1.1,3.87],y:[.515,4.52],out:.12,bands:[3.5,4,4.12,4.52]}],windowHood:{u:[1.93,3.03],y:[4.6,6],cornice:6.25,top:6.52},awning:{u:[1.15,3.82],y:3.4,drop:.36,out:.42},lanterns:[[3.63,2.25]]},{id:"twin-windows",corners:[51,50],top:7.15,openings:[{kind:"shutters",opening:[1.1,1.93,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[2.22,3.07,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[1.24,3.02,.515,2.95],sag:.2,leaves:4}],column:{u:2.075,y:[4.58,5.55]},sill:{u:[1.05,3.12],y:4.58},doorHoods:[{u:[.97,3.28],y:3.12,rise:.16}],lanterns:[[3.72,2.35]]},{id:"balcony-house",corners:[49,48],top:6.75,flat:!1,openings:[{kind:"shutters",opening:[.62,1.3,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[1.72,2.4,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[2.85,3.55,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[.72,1.6,.515,2.85],sag:.16,leaves:2},{kind:"shutters",opening:[2.5,3.35,.515,2.85],sag:.16,leaves:2}]},{id:"french-window",corners:[47,46],top:7.15,openings:[{kind:"shutters",opening:[1.66,2.36,3.36,5.38],sag:.14,leaves:2},{kind:"shutters",opening:[1.05,2.72,.515,2.8],sag:.18,leaves:4}],railings:[{u:[1.58,2.52],y:[3.32,4.15],out:.26}],doorHoods:[{u:[.85,2.95],y:2.97,rise:.15}],lanterns:[[.5,2.4]]},{id:"return",corners:[45,46],top:7.12,openings:[{kind:"window",opening:[2.6,2.94,4.76,5.38],sag:.07},{kind:"window",opening:[3.92,4.26,4.68,5.28],sag:.07},{kind:"shutters",opening:[.65,1.4,3.42,5.5],sag:.16,leaves:2}],railings:[{u:[.55,1.5],y:[3.38,4.2],out:.24}],cornice:{u:[0,2.05],y:6.35,out:.12},trust:"The two small windows are measured in IMG_2679. The end part with a cornice and a tall shuttered window is seen only in IMG_2680, partly behind a tree: its sizes are estimated."}],sf=[{corners:[52,51],top:7.5},{corners:[50,49],top:7.15},{corners:[48,47],top:7.15}],af={u:[.35,1.85],top:7.5,over:{y:6}},cf={corners:[50,47],u:[-.06,3.5],out:.72,deck:[3.18,3.34],rail:4.2,beam:5.5,posts:[0,1.1,2.22,3.38],braces:[.2,1.72,3.25],braceFoot:2.45,roof:{u:[-.38,3.72],eave:[.98,5.68],ridge:6.75}},rf=[{id:"over the twin windows' door",corners:[51,50],path:[[.42,.5],[.5,2.4],[.8,3.7],[1.7,4.15],[2.9,3.62]],leaves:700,spread:.22,pink:.3},{id:"beside the balcony",corners:[51,50],path:[[4.1,.5],[4,1.9],[3.75,2.9],[3.9,3.9]],leaves:1100,spread:.32,pink:0},{id:"bougainvillea by the french window",corners:[47,46],path:[[.86,.5],[.72,1.9],[.3,2.5],[.42,3.6],[.7,4.6]],leaves:2600,spread:.36,pink:0},{id:"its flowering top",corners:[47,46],path:[[.55,4.3],[.4,5.1],[1,5.55]],leaves:900,spread:.32,pink:.75},{id:"climber in the corner",corners:[47,46],path:[[3.5,.5],[3.55,1.6],[3.6,2.7],[3.55,3.75]],leaves:15e3,spread:1.05,pink:.04},{id:"climber along the return",corners:[45,46],path:[[4.7,1],[4.3,2],[3.6,1.7],[2.7,1.9],[1.9,2.5]],leaves:8e3,spread:.6,pink:.05}],xn={building:tf,patio:ef,recess:of,fronts:nf,steps:sf,corner:af,balcony:cf,vines:rf},lf=xn.fronts,hf=zs.find(t=>t.id===xn.building).ring,Na=t=>hf[t];function G1([t,o]){const[e,n]=Na(t),[s,c]=Na(o),a=Math.hypot(s-e,c-n),f=(s-e)/a,d=(c-n)/a,u=t<o?1:-1;return{len:a,at:(p,v,h)=>[e+f*p+d*u*h,v,n+d*p-f*u*h]}}const ma=(t,o,e)=>{const[n,s]=Na(o),[c,a]=Na(e),f=(c-n)**2+(a-s)**2,d=((t[0]-n)*(c-n)+(t[1]-s)*(a-s))/f;return d>-.02&&d<1.02&&Math.hypot(t[0]-n-d*(c-n),t[1]-s-d*(a-s))<.06},ff=[...xn.fronts,...xn.steps].map(t=>t.corners),df=[[44,45],[53,55]];function b2(t,o){const e=n=>ma(t,n[0],n[1])&&ma(o,n[0],n[1]);return ff.some(e)?"traced":df.some(e)||ma(t,54,52)&&!ma(o,54,52)&&Math.hypot(o[0]-t[0],o[1]-t[1])>3?"flat":void 0}const uf=xn.vines.map(t=>{const o=G1(t.corners),[e,,n]=o.at(0,0,0),[s,,c]=o.at(0,0,1);return{...t,path:t.path.map(([a,f])=>o.at(a,f,.06)),out:[s-e,c-n]}});function pf([t,o,,e],n,s=0){const a=(t+o)/2,f=(o-t)/2;return Array.from({length:15},(d,u)=>{const p=1-2*u/14;return[a+(f-s)*p,e-s-n*p*p]})}function mf(t){var M;const o=new lo;o.name="MP1-west-fronts";const e=new jt,n=new jt,s=new jt,c=new jt,a=new jt,f=new jt,d=new jt,u=new jt,p=new jt,v=(g,y,A,I,E,G,T,z)=>{const[q,,_]=y.at((A+I)/2,0,(E+G)/2),[R,,D]=y.at(0,0,0),[W,,C]=y.at(1,0,0);g.obox(q,_,W-R,C-D,I-A,Math.abs(G-E),T,z);const j=[[A,E],[I,E],[I,G],[A,G]].map(([$,Q])=>y.at($,T,Q)),[N,B,,V]=j;(B[2]-N[2])*(V[0]-N[0])-(B[0]-N[0])*(V[2]-N[2])<0||j.reverse(),g.quad(j[0],j[1],j[2],j[3])},h=(g,y,A,I,E=[])=>{const G=[A,...E].flat(),T=D=>D.map(([W,C])=>new qe(W,C)),z=y.at(0,0,0),q=y.at(0,0,1),_=[q[0]-z[0],0,q[2]-z[2]],R=G.map(([D,W])=>g.vertex(y.at(D,W,I),_,D,W));for(const[D,W,C]of Ws.triangulateShape(T(A),E.map(T))){const[j,N,B]=[D,W,C].map(U=>new e0(...y.at(G[U][0],G[U][1],I))),V=N.sub(j).cross(B.sub(j)).dot(new e0(..._))>0;g.tri(R[D],R[V?W:C],R[V?C:W])}},r=(g,y,A)=>{for(let I=1;I<y.length;I++)g.quad(y[I-1],y[I],A[I],A[I-1]),g.quad(A[I-1],A[I],y[I],y[I-1])},l=g=>{const[y,A,I]=g.opening;return[[y,I],[A,I],...pf(g.opening,g.sag)]},i=(g,y,A)=>{const[I,E,G,T]=y.opening,z=(I+E)/2,q=(E-I)/2,_=W=>T-y.sag*((W-z)/q)**2;if(h(c,g,l(y),-A+.005),y.kind==="window"){for(const W of[I,E-.045])v(s,g,W,W+.045,-A,-A+.05,G,_(W+.02));v(s,g,I,E,-A,-A+.05,G,G+.05),v(s,g,I,E,-A,-A+.05,T-y.sag-.02,T-.01),v(d,g,I-.03,E+.03,-A,.03,G-.045,G);return}const R=y.leaves??2,D=(E-I)/R;for(let W=0;W<R;W++){if(y.ajar&&W>0&&W<R-1||y.ajar&&R===2&&W===0)continue;const C=I+W*D+.008,j=C+D-.016,N=-A+.02,B=.04,V=Math.min(_(C),_(j));for(const l0 of[C,j-.06])v(s,g,l0,l0+.06,N,N+B,G+.01,Math.min(_(l0),_(l0+.06)));const U=Array.from({length:7},(l0,S0)=>C+(j-C)*S0/6);h(s,g,[[C,V-.1],[j,V-.1],...U.slice().reverse().map(l0=>[l0,_(l0)])],N+B);const $=V-G,Q=$>1.6?[.01,$*.42,$-.12]:[.01,$*.5,$-.12];for(const l0 of Q)v(s,g,C,j,N,N+B,G+l0,G+l0+.08);for(let l0=G+.12;l0<V-.1;l0+=.055)v(s,g,C+.05,j-.05,N+.004,N+B-.01,l0,l0+.037)}},m=(g,y,A,I)=>{const E=(G,T,z)=>Array.from({length:17},(q,_)=>{const R=2*_/16-1;return g.at((y[0]+y[1])/2+R*((y[1]-y[0])/2+z),A+G+I*(1-R*R),T)});for(const[G,T,z]of[[0,.07,.07],[.07,.13,.13],[.13,.17,.09]])r(n,E(G,z,z),E(T,z,z)),r(n,E(G,0,z),E(G,z,z)),r(n,E(T,0,z),E(T,z,z))},w=(g,y,A,I)=>{const E=(T,z,q)=>new e0(...g.at(T,q,z));v(n,g,y[0],y[1],0,I+.03,A[0]-.09,A[0]),v(d,g,y[0]-.01,y[1]+.01,0,I+.04,A[0],A[0]+.02);for(const T of[A[0]+.08,A[1]]){N0(a,E(y[0],I,T),E(y[1],I,T),.011);for(const z of y)N0(a,E(z,0,T),E(z,I,T),.011)}const G=Math.round((y[1]-y[0])/.1);for(let T=0;T<=G;T++){const z=y[0]+(y[1]-y[0])*T/G;N0(a,E(z,I,A[0]+.02),E(z,I,A[1]),.007)}},b=(g,y,A)=>{v(n,g,y-.055,y+.055,0,.03,A-.05,A+.42),v(p,g,y-.06,y+.06,.06,.18,A+.04,A+.28);for(const I of[-.065,.05])for(const E of[.055,.17])v(n,g,y+I,y+I+.015,E,E+.015,A+.02,A+.3);v(n,g,y-.08,y+.08,.03,.2,A+.28,A+.32),v(n,g,y-.045,y+.045,.07,.165,A+.32,A+.38),v(n,g,y-.075,y+.075,.03,.195,A,A+.035)};for(const g of lf){const y=G1(g.corners),A=g.from??0,I=(M=g.panels)==null?void 0:M[0],E=T=>I&&T.opening[3]<I.y[1]?I.out:0,G=g.openings.filter(T=>!E(T));if(e.seed=.4,h(e,y,[[A,-.02],[y.len,-.02],[y.len,g.top],[A,g.top]],0,G.map(l)),v(e,y,A,y.len,-.28,-.005,Math.max(5.6,...g.openings.map(T=>T.opening[3]+.04)),g.top-.001),I){const T=g.openings.filter(_=>E(_)>0),[z,q]=I.u;h(e,y,[[z,I.y[0]],[q,I.y[0]],[q,I.y[1]],[z,I.y[1]]],I.out,T.map(l)),r(e,[y.at(q,I.y[0],0),y.at(q,I.y[1],0),y.at(z,I.y[1],0),y.at(z,I.y[0],0)],[y.at(q,I.y[0],I.out),y.at(q,I.y[1],I.out),y.at(z,I.y[1],I.out),y.at(z,I.y[0],I.out)]);for(const _ of I.bands)v(n,y,z,q+.05,0,I.out+.05,_,_+.05),v(n,y,z,q+.03,0,I.out+.025,_-.035,_)}for(const T of g.openings){const z=E(T),q=xn.recess,_=[...l(T),l(T)[0]],R=z?z-.012:q;r(e,_.map(([D,W])=>y.at(D,W,z)),_.map(([D,W])=>y.at(D,W,z-R))),i({len:y.len,at:(D,W,C)=>y.at(D,W,C+z)},T,R)}if(g.windowHood){const{u:[T,z],y:q,cornice:_,top:R}=g.windowHood,D=g.openings[0].opening;for(const[j,N]of[[T,D[0]-.03],[D[1]+.03,z]])v(n,y,j,N,0,.06,q[0],q[1]);v(n,y,T,z,0,.06,D[3]+.05,q[1]),v(n,y,T-.04,z+.04,0,.1,q[1],q[1]+.05),v(n,y,T-.03,z+.03,0,.05,q[1]+.05,_),v(n,y,T-.17,z+.17,0,.22,_,_+.05);const W=(j,N)=>y.at(j,_+.05,N),C=(j,N)=>y.at(j,R,N);r(n,[W(T-.13,0),W(T-.13,.18),W(z+.13,.18),W(z+.13,0)],[C(T,0),C(T,.05),C(z,.05),C(z,0)]),v(n,y,T-.02,z+.02,0,.08,R,R+.04)}if(g.awning){const{u:[T,z],y:q,drop:_,out:R}=g.awning,D=(I==null?void 0:I.out)??0;v(n,y,T,z,D,D+.12,q-.02,q+.08);const W=(j,N,B)=>y.at(j,B,N);r(u,[W(T,D+.04,q),W(z,D+.04,q)],[W(T,D+R,q-_*.5),W(z,D+R,q-_*.5)]);const C=Array.from({length:57},(j,N)=>T+(z-T)*N/56);r(u,C.map(j=>W(j,D+R,q-_*.5)),C.map((j,N)=>W(j,D+R,q-_*.82-.07*Math.abs(Math.sin(N*Math.PI/8)))))}if(g.column){const{u:T,y:[z,q]}=g.column,_=R=>new e0(...y.at(T,R,.02));N0(n,_(z),_(q-.1),.085,.075,14);for(const[R,D]of[[0,.1],[q-z-.16,.095],[q-z-.08,.115]])N0(n,_(z+R),_(z+R+.05),D,D,14)}g.sill&&v(d,y,g.sill.u[0],g.sill.u[1],-.1,.05,g.sill.y-.05,g.sill.y);for(const T of g.doorHoods??[]){m(y,T.u,T.y,T.rise);const z=g.openings[g.openings.length-1].opening;for(const[q,_]of[[T.u[0]+.06,z[0]-.04],[z[1]+.04,T.u[1]-.06]])v(n,y,q,_,0,.045,xn.patio,T.y+.02)}for(const T of g.railings??[])w(y,T.u,T.y,T.out);if(g.cornice){const{u:[T,z],y:q,out:_}=g.cornice;for(const[R,D]of[[0,.06],[.06,.12],[.34,.08],[.4,.15]])v(n,y,T,z,0,_+D-.06,q+R,q+R+.06)}for(const[T,z]of g.lanterns??[])b({len:y.len,at:(q,_,R)=>y.at(q,_,R+((I==null?void 0:I.out)??0))},T,z)}for(const g of xn.steps){const y=G1(g.corners);h(e,y,[[0,-.02],[y.len,-.02],[y.len,g.top],[0,g.top]],0);const A=g.corners[0]===50?[0,2.6]:g.corners[0]===48?[-1.9,y.len]:[0,1.2];v(e,y,A[0],A[1],-.26,-.002,5.6,g.top-.002)}{const{u:[g,y],top:A,over:I}=xn.corner,E=G1([54,52]);v(e,E,g,y,-2.1,-.004,-.02,A-.002),v(e,E,g,y,-4.2,-2.1,I.y,A-.002)}{const g=xn.balcony,y=G1(g.corners),[A,I]=g.u,E=(V,U,$)=>new e0(...y.at(V,U,$)),G=-.68;v(n,y,A,I,G,g.out+.06,g.deck[0],g.deck[1]),v(n,y,A-.02,I+.02,.02,g.out+.1,g.deck[1]-.06,g.deck[1]-.005);for(const V of g.posts)v(s,y,V-.05,V+.05,g.out-.1,g.out,g.deck[1],g.beam),v(s,y,V-.18,V+.18,g.out-.095,g.out-.005,g.beam-.09,g.beam),v(s,y,V-.11,V+.11,g.out-.095,g.out-.005,g.beam-.17,g.beam-.09);v(s,y,A-.05,I+.05,g.out-.12,g.out+.02,g.beam,g.beam+.13),v(s,y,A,I,g.out-.09,g.out-.01,g.rail-.06,g.rail),v(s,y,A,I,g.out-.08,g.out-.02,g.deck[1]+.07,g.deck[1]+.12);for(let V=A+.13;V<I-.05;V+=.135)v(s,y,V-.02,V+.02,g.out-.07,g.out-.03,g.deck[1]+.1,g.rail-.04);for(const V of[A+.03,I-.03]){v(s,y,V-.03,V+.03,0,g.out-.05,g.rail-.06,g.rail),v(s,y,V-.05,V+.05,G,g.out,g.beam,g.beam+.13);for(let U=.1;U<g.out-.12;U+=.135)v(s,y,V-.02,V+.02,U,U+.04,g.deck[1],g.rail-.04)}for(const V of g.braces)N0(s,E(V,g.braceFoot,G+.03),E(V,g.deck[0]+.02,.1),.05,.05,6);const T=g.roof,[z,q]=T.u,[_,R]=T.eave,D=G-.02,W=Math.hypot(_-D,T.ridge-R),C=(V,U,$)=>y.at(V,$,U),j=.21,N=Math.round((q-z)/j),B=7;for(let V=0;V<N;V++){const U=z+(V+.5)*(q-z)/N;for(let $=0;$<B;$++){const Q=$/B,l0=($+1.12)/B,S0=(b0,V0)=>E(U,R+(T.ridge-R)*b0+V0,_+(D-_)*b0);f.seed=(V*7+$*13)%17/17,N0(f,S0(Q,.05),S0(Math.min(1,l0),.02),.088,.07,10)}}f.quadUV(C(z,_,R),C(q,_,R),C(q,D,T.ridge),C(z,D,T.ridge),[0,0],[q-z,0],[q-z,W],[0,W]),f.quadUV(C(q,_,R),C(z,_,R),C(z,D,T.ridge),C(q,D,T.ridge),[0,0],[q-z,0],[q-z,W],[0,W]),r(n,[C(z,_-.04,R-.03),C(q,_-.04,R-.03)],[C(z,G,g.beam+.1),C(q,G,g.beam+.1)]),v(n,y,z,q,_-.08,_-.02,R-.09,R);for(const V of[z,q])r(n,[C(V,_-.02,R-.09),C(V,D,R-.09)],[C(V,_-.02,R),C(V,D,T.ridge)]);N0(f,E(z,T.ridge+.03,D+.04),E(q,T.ridge+.03,D+.04),.1,.1,10)}const x=qt({key:"west-awning",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`});x.side=go;const k=qt({key:"west-tiles",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float patchy=vnoise(wp*7.), grain=vnoise(wp*60.);
  vec3 clay=mix(vec3(.62,.37,.16),vec3(.52,.23,.10),smoothstep(.35,.75,vPSeed));
  clay=mix(clay,vec3(.70,.50,.27),smoothstep(.8,.95,vPSeed));
  s.albedo=mix(clay,vec3(.27,.20,.13),.55*smoothstep(.55,.85,patchy))*(.88+.2*grain);
  s.rough=.92; s.height=grain*.002;
  return s;
}`}),S=(g,y,A,I=!0)=>{if(!y.idx.length)return;const E=new Kt(y.build(),A);E.name="MP1-west-"+g,E.castShadow=I,E.receiveShadow=!0,o.add(E)};return S("walls",e,t.stucco),S("mouldings",n,t.painted),S("shutters",s,t.timber),S("glass",c,t.glass,!1),S("iron",a,t.ironBlack),S("tiles",f,k),S("sills",d,t.terracotta),S("awning",u,x),S("lanterns",p,t.glass,!1),o}const Jc=.026,y2=46,ts=y2*Jc/2;function vf(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const n=e.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new J1(e);s.colorSpace=ur;const c=ja(s,new Gt(.95,.94,.89),"W1-letters"),a=[],f=[],d=[];let u=13.21,p=0;for(const r of"CALLE DE MIGUEL"){if(r===" "){u-=.09;continue}n.fillText(r,(p+.5)*116,149,88),o("ironBlack",u-.04,u+.04,.97,.991,1.976,2.15);for(const[i,m]of[[0,1],[1,1],[0,0],[1,0]])a.push(...ge(Ht(u+(.5-i)*.079,.968,2.063+(m-.5)*.167))),f.push((p+i)*116/1536,m);const l=p*4;d.push(l,l+2,l+1,l+2,l+3,l+1),u-=.085,p++}const v=new _o;v.setAttribute("position",new Se(a,3)),v.setAttribute("uv",new Se(f,2)),v.setAttribute("aSeed",new Se(new Array(a.length/3).fill(0),1)),v.setIndex(d),v.computeVertexNormals(),c.side=go;const h=new Kt(v,c);h.name="W1-sign",h.receiveShadow=!0,t.add(h)}function gf(t,o,e,n){const s=e("ironBlack"),c=e("ironGreen");function a(u,p,v,h){const r=h/2;o("lanternPane",u-r*.82,u+r*.82,p-r*.82,p+r*.82,v,v+h*1.32);for(const i of[-1,1])for(const m of[-1,1]){const w=Ht(u+i*r*.78,p+m*r*.78,v),b=Ht(u+i*r,p+m*r,v+h*1.35);N0(s,w,b,.01),N0(s,b,Ht(u,p,v+h*1.87),.018)}o("ironBlack",u-r*.86,u+r*.86,p-r*.86,p+r*.86,v-.014,v+.014),o("ironBlack",u-r*1.15,u+r*1.15,p-r*1.15,p+r*1.15,v+h*1.31,v+h*1.36);const l=(i,m,w)=>ge(Ht(u+(i===0||i===3?-m:m),p+(i<2?-m:m),v+h*w));for(let i=0;i<4;i++){const m=(i+1)%4;s.quad(l(m,r*1.15,1.36),l(i,r*1.15,1.36),l(i,.018,1.86),l(m,.018,1.86))}N0(s,Ht(u,p,v+h*1.72),Ht(u,p,v+h*2.07),.035,.012)}function f(u,p,v,h,r){const l=u-v/2,i=u+v/2;o("painted",l-.055,i+.055,p-.19,p+.08,h-.19,h),o("terracotta",l-.05,i+.05,p-.205,p+.12,h,h+.032),o("painted",l-.07,i+.07,p-.18,p+.08,r,r+.085),o("painted",l-.105,i+.105,p-.21,p+.04,r+.085,r+.14);const m=Math.round(v/.109);for(let w=0;w<=m;w++){const b=l+w*v/m;o("ironGreen",b-.009,b+.009,p-.169,p-.15,h+.03,r)}for(const w of[h+.08,h+.48,h+.56,r-.55,r-.47,r-.04]){o("ironGreen",l-.012,i+.012,p-.178,p-.153,w,w+.021);for(const b of[l,i])o("ironGreen",b-.011,b+.011,p-.16,p+.06,w,w+.021)}}n.forEach(({s:u,face:p,width:v,sill:h,head:r},l)=>{if(l)for(const m of[-1,1]){const w=u+m*v*.25;o("timberBench",w-v*.245,w+v*.245,p+.077,p+.122,h,r);for(const b of[-1,1]){const x=w+b*(v*.25-.032);o("timberDark",x-.029,x+.029,p+.047,p+.079,h,r)}for(let b=h+.09;b<r-.05;b+=.055)o("timberDark",w-v*.25+.061,w+v*.25-.061,p+.064,p+.08,b,b+.043)}if(!l){o("timberBench",u-.405,u+.405,p+.092,p+.122,h,r),o("timber",u-.322,u+.322,p+.07,p+.092,h+.092,r-.1),o("timberBench",u-.295,u+.295,p+.062,p+.07,h+.123,r-.128);for(const w of[-1,1]){const b=u+w*.37;o("timberDark",b-.036,b+.036,p+.035,p+.1,h,r)}for(let w=0;w<48;w++){const b=u-.48+w*.02;o("painted",b,b+.02,p-.064,p+.014,h-.15-.045*Math.sin(Math.PI*(w%12)/12),h)}o("terracotta",u-.5,u+.5,p-.052,p+.119,h-.044,h+.011);for(const w of[-1,1]){const b=u+w*(v/2+.055);o("painted",b-.055,b+.055,p-.047,p+.02,h-.14,r+.043)}const m=[[u-ts,r]];for(let w=0;w<y2;w++){const b=w*Jc-ts,x=u+((w+1)*Jc-ts),k=2.59+.122*Math.cos(5.1*b);m.push([u+b,k],[x,k]),o("painted",u+b,x,.804,1.32,k-.006,k+.065),o("coping",u+b,x,.846,.99,k-.043,k-.005)}m.push([u+ts,r]),Xc(e("stucco"),xs,.985,1.26,m);return}o("stucco",u-v/2,u+v/2,p,p+.047,h,h+.49),o("stucco",u-v/2,u+v/2,p,p+.047,r-.23,r),o("terracotta",u-v/2,u+v/2,p-.02,p+.06,h+.49,h+.515),o("stucco",u-v/2-.035,u+v/2+.035,p-.148,p+.005,0,h-.19),o("painted",u-v/2-.05,u+v/2+.05,p-.175,p-.14,0,.756),f(u,p,v,h,r),o("timberDark",u-.48,u+.48,p-.011,p+.025,4.18,5.54),f(u,p,.96,4.18,5.54);const i=u+.99;o("ironBlack",i-.05,i+.05,p-.045,p+.02,2.42,2.86),N0(s,Ht(i,p,2.56),Ht(i,p-.45,2.56),.017);for(let m=0;m<22;m++){const w=b=>Ht(i,p-.22+.17*Math.cos(b),2.44+.12*Math.sin(b));N0(s,w(m*.237),w((m+1)*.237),.008)}for(const m of[.093,.303]){const w=b=>Ht(i,p-m+.072*Math.cos(b)*(1-b/10),2.485+.067*Math.sin(b)*(1-b/10));for(let b=0;b<20;b++)N0(s,w(.3*b),w(.3*(b+1)),.006)}a(i,p-.44,2.565,.225)}),vf(t,o);for(const[u,p,v]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",u,p,v-.032,v,3.52,3.6),o("stucco",u,p,v-.12,1.93,6.23,6.36),o("coping",u,p,v-.19,v-.12,6.29,6.36);const h=Math.ceil((p-u)/.166);for(let r=0;r<h;r++){const l=u+(r+.5)*(p-u)/h;N0(e("roof"),Ht(l,v-.2,6.39),Ht(l,1.95,6.54),.083,.071,10)}}N0(e("painted"),Ht(19.63,1.046,.59),Ht(19.63,1.046,6.28),.044);for(const u of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,u,u+.029),N0(c,Ht(19.63,1.046,u),Ht(19.63,1.046,u+.029),.05,.05,10);for(let u=0;u<30;u++){const p=-1.93+u*.031,v=2.02+.14*Math.sin(u*Math.PI/30);o("stucco",8.84,9.16,p,p+.031,1.97,v),o("painted",8.8,9.2,p,p+.031,v-.01,v+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),N0(c,Ht(9.58,-1.88,1.05),Ht(9.58,-1.88,3.58),.057,.034,10),N0(c,Ht(9.58,-1.88,1.05),Ht(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let u=0;u<=30;u++){const p=-.905+u*.0314;o("steel",10.046,10.152,p,p+.006,.577,.581)}for(let u=0;u<3;u++)for(let p=0;p<2;p++)o("ironBlack",10.11+u*.06,10.14+u*.06,-1.26+.11*p,-1.17+.11*p,.578,.581);function d(u,p,v,h,r,l){const i=(b,x)=>ge(Ht(b,x,Ks(b)+l)),m=[i(p,h),i(p,r),i(v,r),i(v,h)];e(u).quad(m[0],m[1],m[2],m[3]);const w=l<=.005?l+.001:l-.0049;for(let b=0;b<4;b++){const x=m[b],k=m[(b+1)%4];e(u).quad([x[0],x[1]-w,x[2]],[k[0],k[1]-w,k[2]],k,x)}}d("ironBlack",8.51,8.89,-.514,-.124,.003),d("pot",8.52,8.88,-.503,-.137,.005);for(let u=0;u<19;u++)d("terracotta",8.535+.018*u,8.539+.018*u,-.49,-.15,.006);d("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[u,p,v,h]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const r=p-h/2,l=p+h/2,i=u-v/2,m=u+v/2;if(d("ironBlack",i,m,r,l,.003),d(u<15?"coping":"ironGreen",i+.012,m-.012,r+.012,l-.012,.005),u>15){for(let w=r+.025;w<l-.018;w+=.016)d("ironBlack",i+.018,m-.018,w,w+.005,.0065);if(u<29)for(let w=i+.025;w<m-.018;w+=.022)d("ironBlack",w,w+.004,r+.018,l-.018,.0075);for(const w of[-.019,.019])d("ironBlack",u-.01,u+.01,p+w-.015,p+w+.015,.009)}else d("ironBlack",u-.013,u+.013,p-.011,p+.011,.007)}}const ui=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function wf(t,o){const e=new lo;e.name="W1";const n=new Map;function s(l){return n.has(l)||n.set(l,new jt),n.get(l)}const c=(l,i,m)=>{const[w,b]=l===Ya?xr(i):ie(l,i);return[w,m,b]},a=(l,i,m,w,b,x,k)=>{if(l==="coping"){vo(s(l),[c(i,w,k),c(i,b,k),c(m,b,k),c(m,w,k)],k-x);return}const[S,M]=ie((i+m)/2,(w+b)/2);x>0&&s(l).quad(c(i,w,x),c(m,w,x),c(m,b,x),c(i,b,x)),s(l).obox(S,M,xs.ax,xs.az,m-i,b-w,x,k)};function f(l,i,m,w=!0){const b=new Kt(i.build(),m);b.name=l,b.receiveShadow=!0,b.castShadow=w,e.add(b)}const d=new jt;for(let l=1;l<a1.length;l++){const[i,m]=a1[l-1],[w,b]=a1[l],x=l===4?1.12:1.03;d.quad(c(i,-x,m),c(i,x,m),c(w,x,b),c(w,-x,b));for(const k of[-1,1]){if(k<0&&i===10.1)continue;const S=x*k,M=[c(i,S,0),c(w,S,0),c(w,S,b),c(i,S,m)];k<0&&M.reverse(),s("stucco").quad(M[0],M[1],M[2],M[3])}}const u=s("stucco");d.quad(c(10.1,-1.5,.57),c(10.1,-1.03,.57),c(11.5,-1.03,.57),c(11.5,-1.5,.57)),u.quad(c(11.5,-1.5,0),c(10.1,-1.5,0),c(10.1,-1.5,.57),c(11.5,-1.5,.57));function p(l,i,m,w){u.quad(c(l,i,0),c(l,m,0),c(l,m,w),c(l,i,w))}p(2,-1.03,1.03,.85),p(11.5,-1.12,-1.5,.57),p(11.5,1.03,1.12,.57),f("W1-paving",d,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const l of[-1,1]){const i=l<0?-1.08:.99,m=i+.09,w=s("painted"),b=Ks(2)+.023,x=Ks(6.4)+.023;w.quad(c(2,i,b),c(2,m,b),c(6.4,m,x),c(6.4,i,x));for(const[k,S,M]of[[2,6.4,m],[6.4,2,i]])w.quad(c(k,M,0),c(S,M,0),c(S,M,Ks(S)+.023),c(k,M,Ks(k)+.023));w.quad(c(2,i,0),c(2,m,0),c(2,m,b),c(2,i,b)),w.quad(c(6.4,m,0),c(6.4,i,0),c(6.4,i,x),c(6.4,m,x))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const v=(l,i,m,w)=>({left:ie(l,i),right:ie(l,m),base:0,top:w});_s(s("painted"),[v(11.5,-.99,-.91,.707),v(24.95,-.99,-.91,.707),v(25.78,-.878,-.758,.8)]),_s(s("soil"),[v(11.5,-1.9,-.94,.69),v(24.95,-1.9,-.94,.69),v(25.78,-1.9,-.82,.69),v(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function h(l,i,m,w){const{s:b,face:x,width:k,sill:S,head:M}=ui[l],g=b-k/2,y=b+k/2,A=l===0?1.26:1.91;l===0?Xc(s("stucco"),xs,x,A,[[i,0],[m,0],[m,w],[b+ts,w],[b+ts,M],[y,M],[y,S],[g,S],[g,M],[b-ts,M],[b-ts,w],[i,w]]):Xc(s("stucco"),xs,x,A,[[i,0],[m,0],[m,w],[i,w]],[[[g,S],[y,S],[y,M],[g,M]]]),a("timberDark",g,y,x+.12,x+.18,S,M),l&&a("painted",i,m,x-.05,x,0,.81)}h(0,11.52,15.42,2.49),h(1,15.42,19.72,6.26),h(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const r=new Kt(new ao(.48,1.05,Jn.soil,20),t.soilMound);r.name="W1-Musa-bed",r.position.set(Jn.x,Jn.soil/2,Jn.z),r.receiveShadow=!0,e.add(r),gf(e,a,s,ui),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(l=>{var i;l instanceof Kt&&(l.geometry.dispose(),(l.name.startsWith("banana-")||l.name==="W1-sign")&&((i=l.material.map)==null||i.dispose(),l.material.dispose()))})};for(const[l,i]of n)f("W1-"+l,i,t[l]);return e}const ds=.051;function xf(t){const o=new lo;o.name="Eva-steps",o.position.set(Uo.ox,0,Uo.oz),o.rotation.y=Math.atan2(-Uo.az,Uo.ax);const e=new jt,n=new jt,[s,c]=he.across;he.risers.forEach((d,u)=>{const p=he.risers[u+1]??he.end,v=.5*(u+1)/he.risers.length,h=v-ds;e.box(d,0,s,p,h,c),n.box(d,h,s,d+ds,v,c),n.quad([d+ds,h,s],[d+ds,v,s],[p,v,s],[p,h,s]),n.quad([p,h,c],[p,v,c],[d+ds,v,c],[d+ds,h,c]),n.quad([p,h,s],[p,v,s],[p,v,c],[p,h,c])});function a(d,u,p){const v=(i,m)=>e.vertex([i,m,d],[0,0,p],i,m),h=v(0,0),r=v(u,0),l=v(u,.5*u/he.end);e.tri(h,p>0?r:l,p>0?l:r)}a(-.64,he.end,-1),a(s,he.risers[0],1);for(const[d,u]of[[-1.05,-.64],[c,1.05]])e.quad([he.end,0,d],[he.end,0,u],[he.end,.5,u],[he.end,.5,d]);const f=qt({key:"eva-stone",surface:`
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
}`});for(const d of[new Kt(e.build(),t.painted),new Kt(n.build(),f)])d.name=d.material===f?"Eva-stone":"Eva-risers",d.castShadow=d.receiveShadow=!0,o.add(d);return o}const Va=Lc.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),bf="elena-south-lawn-west-wall",us=(t,o)=>ne(t,[o[0]-t[0],o[1]-t[1]]),Ma=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function Un(t){return(o,e,n,s,c,a,f)=>{const[d,u]=h0(t,(e+n)/2,(s+c)/2);o.obox(d,u,t.ax,t.az,Math.abs(n-e),Math.abs(c-s),a,f)}}function qc(t,o,e,n){for(let s=1;s<o.length;s++){const c=o[s-1],a=o[s];Un(us(c,a))(t,-.012,Ma(c,a)+.012,-e/2,e/2,0,n)}}function Ec(t,o,e,n,s=!1,c=!1,a){const f=e/2,d=Math.min(.02,f*.68),u=o.map(([r,l])=>new qe(r,l)),p=[],v=(r,l,i=0)=>{const m=[];a!==void 0&&(i=Math.max(i,a-n));const w=(b,x,k,S)=>m.push(t.vertex([r.x-l.y*b,x>0?x+i:0,r.y+l.x*b],[-l.y*k,S,l.x*k],b,x));w(-f,0,-1,0);for(const b of[-1,1])for(let x=0;x<=5;x++){const k=(b<0?x:5-x)*Math.PI/10;w(b*(f-d+d*Math.cos(k)),n-d+d*Math.sin(k),b*Math.cos(k),Math.sin(k))}w(f,0,1,0),p.push(m)},h=u.length;u.forEach((r,l)=>{const i=r.clone().sub(u[(l+h-1)%h]).normalize(),m=u[(l+1)%h].clone().sub(r).normalize();if(!s&&(l===0||l===h-1)){if(v(r,l===0?m:i,c&&l===0?ae:0),c&&l===0){const S=_t(Qt,r.x,r.y)[0],M=m.x*Qt.ax+m.y*Qt.az;v(r.clone().addScaledVector(m,(po-S)/M),m,ae)}return}const w=Math.atan2(i.cross(m),i.dot(m));if(Math.abs(w)<.001){v(r,m);return}const b=f+.006,x=r.clone().addScaledVector(i,-b*Math.tan(Math.abs(w)/2)),k=x.clone().addScaledVector(new qe(-i.y,i.x),Math.sign(w)*b);for(let S=0;S<=10;S++){const M=w*S/10,g=x.clone().rotateAround(k,M),y=c&&l===1?ae*_t(Qt,g.x,g.y)[0]/po:0;v(g,new qe(Math.cos(i.angle()+M),Math.sin(i.angle()+M)),y)}}),s&&p.push(p[0]);for(let r=1;r<p.length;r++){const l=p[r-1],i=p[r];for(let m=1;m<l.length;m++)t.tri(l[m-1],l[m],i[m]),t.tri(l[m-1],i[m],i[m-1])}if(!s)for(const r of[p[0].slice().reverse(),p[p.length-1]]){const l=r.map(w=>t.pos.slice(w*3,w*3+3)),i=new e0().subVectors(new e0(...l[1]),new e0(...l[0])).cross(new e0().subVectors(new e0(...l[l.length-1]),new e0(...l[0]))).normalize(),m=l.map(w=>t.vertex(w,[i.x,i.y,i.z],0,w[1]));for(let w=2;w<m.length;w++)t.tri(m[0],m[w-1],m[w])}}function yf(t){const{s:o,o:e}=Kn.lamp,n=(c,a)=>h0($e,o+c,e+a),s=(c,a,f=16,d=[0,0])=>{const u=a.map(([v,h])=>Array.from({length:f},(r,l)=>{const i=.081+(v-2.802)*.045/.333,m=(l+.5)*2*Math.PI/f,w=f===4?Math.SQRT2:1,[b,x]=n(h*w*Math.cos(m)+d[0]*i,h*w*Math.sin(m)+d[1]*i);return[b,v,x]})),p=(v,h)=>c.horizontal(u[v].map(([r,,l])=>[r,l]),a[v][0],h);p(0,!1);for(let v=1;v<u.length;v++)for(let h=0;h<f;h++){const r=(h+1)%f;c.quad(u[v-1][h],u[v][h],u[v][r],u[v-1][r])}p(u.length-1,!0)};s(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(t.glass,[[2.802,.081],[3.135,.126]],4);for(const c of[-1,1])for(const a of[-1,1])s(t.ironB,[[2.797,.008],[3.14,.009]],4,[c,a]);s(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function Mf(t,o,e,n,s){const c=new jt;for(const P0 of Va)c.horizontal(P0,.098);const a=new Kt(c.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);const f=new jt;for(const P0 of Lc.borders){const ft=P0.id==="cervantes-elena-lawn-1-curb",gt=ft?[Va[0][3],...P0.points]:P0.points;Ec(f,gt,.106,.145,!1,ft)}const d=Lc.regions.find(P0=>P0.id==="cervantes-lawn-door-path");t.terra.horizontal(d.ring,.006);for(const P0 of Ts.planters)Ec(f,P0.ring,P0.wall,P0.height,!0);const u=ne(Ce.origin,Ce.along),p=Ce.steps[0],[v,h]=_t(Qt,...h0(u,p.width/2+.07,p.back)),r=.235,l=(Ce.bed.height-r)*po/ae;Ec(f,[[5.02,.85],[l,.85],[v,.85],[v,h]].map(([P0,ft])=>h0(Qt,P0,ft)),.14,r,!1,!0,Ce.bed.height);const m=new Kt(f.build(),o.lawnLime);m.name="elena-lawn-lime",m.receiveShadow=m.castShadow=!0,e.add(m);const w=(P0,ft,gt,L0,A0)=>{const wt=Un(P0),ot=ft-gt/2,Y0=ft+gt/2,st=Math.sign(A0);for(let H0=0;H0<10;H0++){const H=ot+gt*H0/10;wt(t.timberDark,H,H+gt/10-.004,A0,A0+st*.033,.07,L0)}for(const H0 of[ot-.09,Y0])wt(t.painted,H0,H0+.09,A0,A0+st*.085,0,L0+.12);wt(t.painted,ot-.1,Y0+.1,A0,A0+st*.12,L0,L0+.12),wt(t.terra,ot-.04,Y0+.04,A0,A0+st*.2,0,.1),wt(t.ironB,Y0-.17,Y0-.08,A0+st*.03,A0+st*.094,1,1.046)};for(const P0 of za.walls.filter(ft=>ft.id.startsWith("elena-south-")))for(let ft=1;ft<P0.points.length;ft++){const gt=P0.points[ft-1],L0=P0.points[ft],A0=us(gt,L0),wt=Ma(gt,L0),ot=P0.thickness/2,Y0=Un(A0),st=P0.id==="elena-south-mouth-patio-wall"&&ft===1,H0=st?.765:0,H=st?.142:0;if(st&&Y0(t.painted,0,wt,-ot,ot,0,H),Y0(t.painted,H0,wt,-ot,ot,H,P0.height),Y0(t.painted,H0-.025,wt+.025,-ot-.03,ot+.03,P0.height,P0.height+.065),st){const J=ot+.03;t.painted.horizontal([h0(A0,H0-.025,-J),h0(A0,wt+.025,-J),h0(A0,wt+.025,J),h0(A0,H0-.025,J)],P0.height,!1)}for(const J of P0.doors){const[o0]=_t(A0,J.at[0],J.at[1]);o0>0&&o0<wt&&w(A0,o0,J.width,J.height,-ot)}for(const J of Kn.climbers.filter(o0=>o0.wall===P0.id&&o0.segment===ft-1)){const o0=J.side==="west"?1:-1;s.push({p:h0(A0,J.from,o0*ot),q:h0(A0,J.to,o0*ot),n:[o0*A0.cx,o0*A0.cz],top:J.height+.24,base:J.height*.46})}if(P0.id===bf&&ft===1){const J=Kn.sign;[...J.plaques].reverse().forEach((o0,a0)=>{const[y0,t0]=h0(A0,J.from+J.plaqueWidth/2+a0*(J.plaqueWidth+J.gap),-ot);n.push({x:y0,z:t0,y:J.y,nx:-A0.cx,nz:-A0.cz,text:o0,w:J.plaqueWidth,h:J.plaqueHeight,darkTiles:!0})})}}for(const P0 of Kn.facade){const ft=Un(us(P0.face[0],P0.face[1]));for(const gt of P0.boxes)ft(t.painted,gt.along[0],gt.along[1],-gt.out[1],-gt.out[0],gt.y[0],gt.y[1])}const b=Ts.planters.find(P0=>P0.id==="elena-south-east-bed-mouth");t.coir.horizontal(b.ring,.108),yf(t);const{wall:x,pergola:k,steps:S}=bn,[M,g]=x.points,y=us(M,g);qc(t.painted,x.points,x.thickness,x.height),qc(t.painted,x.points,x.thickness+.05,.14),w(y,x.door.along,x.door.width,x.door.height,x.thickness/2);const[A,I]=k.points,E=us(A,I),G=Ma(A,I),T=Un(E),z=k.depth/2,q=k.width/2;for(const P0 of[0,G])T(t.ironG,P0-q/2,P0+q/2,-.05,.05,0,k.height),T(t.ironG,P0-q,P0+q,-.08,.08,0,.18),T(t.painted,P0-q,P0+q,-z,z,k.height-.1,k.height+.04);const _=new Yn;_.moveTo(-.1,0),_.quadraticCurveTo(G/2,.36,G+.1,0),_.lineTo(G+.1,.13),_.quadraticCurveTo(G/2,.49,-.1,.13),_.closePath();const R=new ps(_,{depth:.094,bevelEnabled:!1,curveSegments:24});R.rotateY(-Math.atan2(E.az,E.ax));for(const P0 of[-z,0,z-.094]){const ft=new Kt(R,o.painted),[gt,L0]=h0(E,0,P0);ft.position.set(gt,k.height,L0),ft.castShadow=ft.receiveShadow=!0,e.add(ft)}for(let P0=0;P0<=12;P0++){const ft=P0/12,gt=k.height+.105+.18*(1-(2*ft-1)**2);T(t.timberDark,ft*G-.022,ft*G+.022,-z-.06,z+.06,gt,gt+.05)}const D=Zs.planter,W=Qc;qc(t.painted,[...W,W[0]],D.wall,D.height),t.coir.horizontal(W,D.height-.025);const C=Un(ta);C(t.painted,0,S.risers[0],-.41,.41,-.04,.005),S.risers.forEach((P0,ft)=>{const gt=S.risers[ft+1]??S.end,L0=Dn*(ft+1)/S.count;C(t.painted,P0,gt,-.41,.41,0,L0),C(t.terra,P0+.065,gt,-.39,.39,L0,L0+.004)});const j=Un(Uo),N=zn.gatewayAlong,B=zn.opening/2,V=.51+zn.height;for(const P0 of[-1,1]){j(t.painted,N-.15,N+.15,P0*B,P0*(B+zn.pierWidth),0,V);for(let ft=0;ft<=9;ft++){const gt=N-.95+ft*.09;j(t.ironG,gt-.01,gt+.01,P0*.816,P0*.842,.54,V-.08)}for(const ft of[.54,.73,1.52,V-.3,V-.1])j(t.ironG,N-.97,N-.12,P0*.807,P0*.85,ft,ft+.03)}j(t.painted,N-.15,N+.15,-B-zn.pierWidth,B+zn.pierWidth,V,V+zn.headHeight),j(t.painted,N-.2,N+.2,-B-.33,B+.33,V+zn.headHeight,V+zn.headHeight+.07);const U=Zs.gateway,[$,Q]=U.points,l0=us($,Q),S0=Un(l0),b0=us(Zs.lane.from,Zs.lane.to),V0=-_t(b0,...$)[1]/(l0.ax*b0.cx+l0.az*b0.cz),[K0,Q0]=U.opening.map(P0=>V0+P0),ut=U.pier;S0(t.painted,0,K0,-.125,.125,0,U.height),S0(t.painted,Q0,Ma($,Q),-.125,.125,0,U.height);for(const P0 of[K0-ut.width,Q0])S0(t.painted,P0,P0+ut.width,-.37/2,ut.depth/2,0,ut.height);S0(t.painted,K0,Q0,-.125,.125,U.height,ut.height),S0(t.painted,K0-.46,Q0+.46,-.23,.23,ut.height,ut.height+.1);for(let P0=0;P0<14;P0++)S0(t.ironB,Q0-.042,Q0,.11+P0*.106,.126+P0*.106,.05,1.95);for(const P0 of[.05,.88,1.92])S0(t.ironB,Q0-.046,Q0,.11,1.51,P0,P0+.04)}const Qc=[...Zs.planter.ring,...bn.cap.ring.slice(1,-1).reverse()];function Sf(t){const o=$t+.3,e=$t+X1+.12,n=Gs/2+.04;for(const{side:s,bays:c}of p1){const a=(f,d,u,p,v,h,r)=>{const[l,i]=h0(Et,(d+u)/2,s*(p+v)/2);f.obox(l,i,Et.ax,Et.az,u-d,v-p,h,r),h>0&&f.horizontal(Me(Et,d,u,s*p,s*v),h,!1)};for(const f of c)a(t.stucco,f-n-.005,f+n+.005,o-.005,e+.005,Rn-.005,5.8),a(t.stucco,f-n-.005,f+n+.005,e-.06,e+.005,0,Rn);a(t.stucco,.003,1.02,o-.005,$t+1.005,Rn-.005,5.76),a(t.painted,-.32,.035,$t-.115,o+.018,0,.74),a(t.painted,-.33,.048,$t-.126,o+.028,.74,.776)}}const pi=["reference/photos/02-pool-from-upper-floor-2020-12.png"],Dc=["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg"],kf=[{id:"middle-pool-south-west-fronts",from:[-124.08,106.29],to:[-112.53,99.32],openings:[{u:2.55,width:1.8,y:.06,top:2.3,kind:"shutters"},{u:2.58,width:.9,y:3.95,top:5.35,kind:"shutters"},{u:6.88,width:1.88,y:.06,top:2.33,kind:"door",hood:!0},{u:6.95,width:.94,y:3.85,top:5.25,kind:"window"},{u:10.4,width:.92,y:.06,top:2.25,kind:"shutters"},{u:12.25,width:.92,y:.06,top:2.25,kind:"shutters"},{u:10.7,width:.95,y:3.02,top:5.2,kind:"shutters"},{u:12.05,width:.95,y:3.02,top:5.2,kind:"shutters"}],lamps:[[5.4,1.85],[8.35,1.85]],bay:{from:1.2,to:4.05,top:3.9},balcony:{from:8.85,to:13.4,floor:3,depth:1.38},confidence:"photographed",evidence:pi},{id:"middle-pool-south-east-front",from:[-112.53,99.32],to:[-105.42,95.06],openings:[{u:2.7,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:2.2,width:1,y:3.8,top:5.15,kind:"shutters"},{u:6.2,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:6.2,width:1,y:3.8,top:5.15,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:pi},{id:"middle-pool-east-front-gate-bay",from:[-113.25,84.44],to:[-112.56,85.77],openings:[{u:.72,width:.95,y:.06,top:2.2,kind:"door"}],lamps:[],confidence:"estimated",evidence:Dc},{id:"middle-pool-east-front-first-bay",from:[-112.91,86],to:[-111.69,87.91],openings:[{u:1.13,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.13,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.14,1.85],[2.13,1.85]],confidence:"estimated",evidence:Dc},{id:"middle-pool-east-front-second-bay",from:[-111.1,89.06],to:[-109.83,91.09],openings:[{u:1.2,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.2,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.16,1.85],[2.24,1.85]],confidence:"inferred",evidence:Dc}],zf=[[-116.64,101.87],[-117.36,100.62],[-113.19,98.2],[-112.53,99.32]];function Pf(t,o){const e=(n,[s,c])=>{const a=n.to[0]-n.from[0],f=n.to[1]-n.from[1],d=Math.hypot(a,f),u=((s-n.from[0])*a+(c-n.from[1])*f)/d;return u>-.05&&u<d+.05&&Math.abs((s-n.from[0])*f-(c-n.from[1])*a)/d<.12};return kf.find(n=>e(n,t)&&e(n,o))}function Af(t,o,e,n){const s=Math.hypot(e.to[0]-e.from[0],e.to[1]-e.from[1]),c=[(e.to[0]-e.from[0])/s,(e.to[1]-e.from[1])/s],a=c[0]*o.d[0]+c[1]*o.d[1]>0,f=(e.from[0]-o.p[0])*o.d[0]+(e.from[1]-o.p[1])*o.d[1],d=l=>f+(a?l:-l),u=(l,i,m)=>[o.p[0]+o.d[0]*l+o.n[0]*i,m,o.p[1]+o.d[1]*l+o.n[1]*i],p=(l,i,m,w,b,x,k)=>{const[S,,M]=u((i+m)/2,(w+b)/2,0);l.obox(S,M,o.d[0],o.d[1],Math.abs(m-i),Math.abs(b-w),x,k)},v=(l,i,m,w=[])=>{const b=l.vertexCount,x=[i,...w].flat(),k=[o.n[0],0,o.n[1]];for(const[M,g]of x)l.vertex(u(M,m,g),k,M,g);const S=M=>M.map(([g,y])=>new qe(g,y));for(const[M,g,y]of Ws.triangulateShape(S(i),w.map(S))){const[A,I,E]=[x[M],x[g],x[y]];(I[0]-A[0])*(E[1]-A[1])-(I[1]-A[1])*(E[0]-A[0])>0?l.tri(b+M,b+y,b+g):l.tri(b+M,b+g,b+y)}},h=l=>Math.min(.24,l*.16),r=(l,i=0)=>{const m=d(l.u),w=l.width/2+i,b=h(l.width),x=[[m-w,l.y],[m+w,l.y]];for(let k=0;k<=14;k++){const S=1-k/7;x.push([m+S*w,l.top+i-b*S*S])}return x};v(t.stucco,[[0,-.02],[o.len,-.02],[o.len,o.H],[0,o.H]],0,e.openings.map(l=>r(l)));for(const l of e.openings){const i=r(l),m=d(l.u),w=l.width/2,b=h(l.width);i.forEach(([S,M],g)=>{const[y,A]=i[(g+1)%i.length],I=[u(S,0,M),u(y,0,A),u(y,-.17,A),u(S,-.17,M)];t.painted.quad(I[0],I[1],I[2],I[3]),t.painted.quad(I[3],I[2],I[1],I[0])}),v(l.kind==="window"?t.glass:t.timberDark,i,-.17+.01);const x=S=>l.top-b*((S-m)/w)**2,k=-.17+.02;if(l.kind==="window"){p(t.timberDark,m-.03,m+.03,k,k+.03,l.y,l.top-.01);for(const S of[.28,.54,.8])p(t.timberDark,m-w,m+w,k,k+.025,l.y+(l.top-l.y)*S,l.y+(l.top-l.y)*S+.03);for(const S of[-1,1])p(t.timberDark,m+S*(w+.02)-.02,m+S*(w+.02)+.02,0,.42,l.y+.02,l.top-b),p(t.timberDark,m+S*(w-.03)-.03,m+S*(w-.03)+.03,k,k+.04,l.y,l.top-b);p(t.timberDark,m-w-.05,m+w+.05,0,.09,l.y-.06,l.y)}else{const S=l.width>1.4?4:2,M=l.width/S;for(let g=0;g<S;g++){const y=m-w+g*M+.012,A=y+M-.024,I=Math.min(x(y),x(A))-.03;for(const[E,G]of[[y,y+.055],[A-.055,A]])p(t.timber,E,G,k,k+.04,l.y+.02,I);for(const E of[l.y+.02,l.y+(I-l.y)*.46,I-.08])p(t.timber,y,A,k,k+.038,E,E+.08);if(l.kind==="door")for(const[E,G]of[[.12,.44],[.55,.94]])p(t.timber,y+.1,A-.1,k,k+.03,l.y+(I-l.y)*E,l.y+(I-l.y)*G);else for(let E=l.y+.13;E<I-.09;E+=.058)p(t.timber,y+.05,A-.05,k+.004,k+.03,E,E+.036)}l.y<.3&&p(t.timberDark,m+.03,m+.06,k+.04,k+.08,1.02,1.12),l.y<.3?p(t.terra,m-w,m+w,-.17,.02,0,l.y+.005):p(t.painted,m-w-.08,m+w+.08,0,.09,l.y-.07,l.y)}if(l.hood){const M=w+.3,g=Array.from({length:17},(y,A)=>{const I=2*A/16-1;return[m+I*M,l.top+.36-b*1.1*I*I]});for(let y=0;y<16;y++)for(const[A,I,E]of[[.06,-.12,-.02],[.11,-.02,.05]]){const[G,T]=g[y],[z,q]=g[y+1],_=R=>{t.painted.quad(R[0],R[1],R[2],R[3]),t.painted.quad(R[3],R[2],R[1],R[0])};_([u(G,A,T+I),u(z,A,q+I),u(z,A,q+E),u(G,A,T+E)]),_([u(G,0,T+E),u(z,0,q+E),u(z,A,q+E),u(G,A,T+E)]),_([u(G,0,T+I),u(z,0,q+I),u(z,A,q+I),u(G,A,T+I)])}}if(l.rail){const S=l.y,M=w+.12;p(t.painted,m-M,m+M,0,.24,S-.09,S),p(t.ironB,m-M,m+M,.2,.23,S+.93,S+.96);for(let g=m-M;g<=m+M+.01;g+=.115)p(t.ironB,g-.007,g+.007,.208,.222,S,S+.93);for(const g of[-1,1])p(t.ironB,m+g*M-.01,m+g*M+.01,0,.23,S+.93,S+.96)}}if(e.bay){const{from:l,to:i,top:m}=e.bay,[w,b]=[d(l),d(i)].sort((M,g)=>M-g),x=e.openings.find(M=>M.y<.3&&M.u>l&&M.u<i),k=[[w,0],[w,m],[b,m],[b,0]],S=r(x,.02).slice(2);v(t.stucco,[...k,[d(x.u)+x.width/2+.02,0],...S,[d(x.u)-x.width/2-.02,0]],.09);for(const M of[w,b])for(const g of[!1,!0]){const y=[u(M,0,0),u(M,.09,0),u(M,.09,m),u(M,0,m)];g&&y.reverse(),t.stucco.quad(y[0],y[1],y[2],y[3])}for(const[M,g,y]of[[.13,-.62,-.56],[.16,-.3,-.2],[.22,-.09,0]])p(t.painted,w-M+.09,b+M-.09,0,M,m+g,m+y)}if(e.balcony){const{from:l,to:i,floor:m,depth:w}=e.balcony,[b,x]=[d(l),d(i)].sort((T,z)=>T-z);p(t.timberDark,b,x,0,w,m-.1,m),p(t.painted,b-.04,x+.04,0,w+.05,m-.2,m-.1);const k=o.H-.42;for(const T of[b+.07,x-.07]){p(t.timberDark,T-.055,T+.055,w-.13,w-.02,m,k),N0(t.timberDark,new e0(...u(T,.01,m-.95)),new e0(...u(T,w*.62,m-.2)),.05),p(t.timberDark,T-.03,T+.03,0,w-.1,m+.88,m+.94);for(let z=.1;z<w-.15;z+=.125)p(t.timberDark,T-.016,T+.016,z,z+.032,m,m+.88)}p(t.timberDark,b,x,w-.11,w-.04,m+.88,m+.94);for(let T=b+.17;T<x-.12;T+=.125)p(t.timberDark,T-.016,T+.016,w-.09,w-.058,m,m+.88);p(t.timberDark,b,x,w-.14,w,k,k+.14);const S=w+.3,M=k+.16,g=o.H+.02,y=Math.hypot(S,g-M),A=x-b+.3,I=[u(b-.15,S,M),u(x+.15,S,M)],E=[u(x+.15,0,g),u(b-.15,0,g)];t.roof.quadUV(I[1],I[0],E[1],E[0],[A,0],[0,0],[0,y],[A,y]),t.roof.quadUV(I[0],I[1],E[0],E[1],[0,0],[A,0],[A,y],[0,y]);const G=T=>[T[0],T[1]-.05,T[2]];t.soffit.quad(G(I[0]),G(I[1]),G(E[0]),G(E[1])),t.soffit.quad(G(E[1]),G(E[0]),G(I[1]),G(I[0])),p(t.eaveClay,b-.15,x+.15,S-.05,S+.03,M-.07,M+.05)}for(const[l,i]of e.lamps){const m=d(l);p(t.painted,m-.07,m+.07,0,.03,i-.02,i+.34),p(t.lantern,m-.055,m+.055,.04,.15,i+.03,i+.27);for(const x of[-1,1])for(const k of[.035,.145])p(t.painted,m+x*.06-.01,m+x*.06+.01,k,k+.018,i,i+.3);p(t.painted,m-.085,m+.085,.02,.18,i+.29,i+.33),p(t.painted,m-.075,m+.075,.025,.17,i-.02,i+.02);const[w,,b]=u(m,.1,0);n.push({x:w,y:i+.15,z:b,hanging:!1})}}class Ro{constructor(o,e,n=!0){mt(this,"mats",[]);mt(this,"cols",[]);this.geo=o,this.mat=e,this.cast=n}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new dr(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}}function va(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],n=[],s=[];for(const[f,d]of o)e.push(f,d,-Math.abs(f)*.35),n.push(f/t+.5,d),s.push(0,0,1);const c=[];for(let f=1;f<o.length-1;f++)c.push(0,f,f+1);const a=new _o;return a.setAttribute("position",new Se(e,3)),a.setAttribute("normal",new Se(s,3)),a.setAttribute("uv",new Se(n,2)),a.setIndex(c),a.computeVertexNormals(),a}function Gc(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],n=[],s=[];for(const[f,d]of e)n.push(f,d,-Math.abs(f)*o-d*d*.12),s.push(f/t+.5,d);const c=[];for(let f=1;f<e.length-1;f++)c.push(0,f,f+1);const a=new _o;return a.setAttribute("position",new Se(n,3)),a.setAttribute("uv",new Se(s,2)),a.setIndex(c),a.computeVertexNormals(),a}function _c(t=3){const o=[],e=[],n=[];for(let c=0;c<t;c++){const a=c/t*Math.PI*2,f=o.length/3,d=[[0,0,0]];for(let u=0;u<=6;u++){const p=(u/6-.5)*1.6,v=1-Math.abs(p)*.3,h=a+p*.55;d.push([Math.cos(h)*v,Math.sin(h)*v,.25+Math.abs(p)*.1])}for(const u of d)o.push(u[0],u[2],u[1]),e.push(.5+u[0]*.5,.5+u[1]*.5);for(let u=1;u<d.length-1;u++)n.push(f,f+u,f+u+1)}const s=new _o;return s.setAttribute("position",new Se(o,3)),s.setAttribute("uv",new Se(e,2)),s.setIndex(n),s.computeVertexNormals(),s}function If(t=22,o=.75){const e=[],n=[],s=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(a,a+1,a+2,a,a+2,a+3);for(let d=0;d<t;d++){const u=(d/(t-1)-.5)*Math.PI*1.25,p=Math.sin(u),v=Math.cos(u),h=o*(.94+.06*Math.cos(8.4*d)),r=e.length/3,l=m=>-m*m*(.14+.04*Math.sin(4*d))*(.6+Math.abs(u)),i=4;for(let m=0;m<=i;m++){const w=m/i,b=w*h,x=[.003,.021,.018,.014,.004][m],k=p*b,S=.55+v*b,M=l(w)+Math.abs(p)*.05*w;e.push(k-v*x,S+p*x,M,k,S,M+x*.52,k+v*x,S-p*x,M-x*.15),n.push(0,w,.5,w,1,w)}for(let m=0;m<i;m++)for(let w=0;w<2;w++){const b=r+m*3+w;s.push(b,b+1,b+4,b,b+4,b+3)}}const f=new _o;return f.setAttribute("position",new Se(e,3)),f.setAttribute("uv",new Se(n,2)),f.setIndex(s),f.computeVertexNormals(),f}function Tf(t=2.6,o=34){const e=[],n=[],s=[],c=u=>new e0(0,t*(.42*Math.sin(u*Math.PI*.62)-.3*u*u),-u*t),a=u=>c(Math.min(1,u+.01)).sub(c(Math.max(0,u-.01))).normalize();{const p=e.length/3;for(let v=0;v<=14;v++){const h=v/14,r=c(h),l=.035*(1-h*.8);e.push(r.x-l,r.y+.01,r.z,r.x+l,r.y+.01,r.z),n.push(.45,h,.55,h)}for(let v=0;v<14;v++){const h=p+v*2;s.push(h,h+1,h+3,h,h+3,h+2)}}const f=new e0(0,1,0);for(let u=0;u<o;u++){const p=.1+u/o*.88,v=c(p),h=a(p);for(const r of[-1,1]){const l=(.7*Math.sin(Math.min(1,p*1.05+.08)*Math.PI)+.14)*(.9+.2*((u*7+(r>0?3:0))%5)/5),i=new e0(r*.78,.3-p*.35,0).addScaledVector(h,.5).normalize(),m=e.length/3,w=3;for(let b=0;b<=w;b++){const x=b/w,k=v.clone().addScaledVector(i,l*x).addScaledVector(f,-.22*l*x*x),S=.042*(1-x*.75);e.push(k.x-h.x*S,k.y-h.y*S,k.z-h.z*S,k.x+h.x*S,k.y+h.y*S+.004,k.z+h.z*S),n.push(0,x,1,x)}for(let b=0;b<w;b++){const x=m+b*2;s.push(x,x+1,x+3,x,x+3,x+2)}}}const d=new _o;return d.setAttribute("position",new Se(e,3)),d.setAttribute("uv",new Se(n,2)),d.setIndex(s),d.computeVertexNormals(),d}function qf(){const t=[],o=[],e=[],n=a=>new e0(.03*Math.sin(a*5),.1*a-.3*a*a,-.5*a),s=new e0(0,1,0);for(let a=0;a<6;a++){const f=a===5?.12:a%2?1:-1,d=n(.12+a*.176),u=new e0(f*.85,.12,a===5?-1:-.55).normalize(),p=.3-.012*a,v=new e0().crossVectors(u,s).normalize();for(let h=0;h<6;h++){const r=(h+1)/6,l=d.clone().addScaledVector(u,p*r).addScaledVector(s,-.17*r*r),i=.098*(1-.45*Math.abs(r-.45));for(const m of[-1,1]){const w=v.clone().multiplyScalar(m).addScaledVector(u,.35).addScaledVector(s,-.22).normalize(),b=u.clone().multiplyScalar(i*.24),x=t.length/3,k=l.clone().addScaledVector(w,i*.5),S=l.clone().addScaledVector(w,i);for(const M of[l,k.clone().add(b),S,k.clone().sub(b)])t.push(M.x,M.y,M.z);o.push(.5,0,1,.5,.5,1,0,.5),e.push(x,x+1,x+2,x,x+2,x+3)}}}const c=new _o;return c.setAttribute("position",new Se(t,3)),c.setAttribute("uv",new Se(o,2)),c.setIndex(e),c.computeVertexNormals(),c}const gs=new to,o1=new os,n1=new ll,U1=new e0,ws=new e0;function It(t,o,e,n,s,c,a,f,d){n1.set(s,c,a,"YXZ"),o1.setFromEuler(n1),U1.set(o,e,n),ws.set(f,f,f),gs.compose(U1,o1,ws),t.add(gs,d)}function Bt(t,o=0){return o===1?new Gt(P(t,.04,.075),P(t,.12,.2),P(t,.03,.055)):o===2?new Gt(P(t,.09,.15),P(t,.18,.27),P(t,.045,.08)):new Gt(P(t,.05,.11),P(t,.15,.27),P(t,.03,.065))}function Ho(t){return new Gt(P(t,.55,.78),P(t,.015,.05),P(t,.2,.36))}function Ef(t,o,e,n,s=[]){const c=new lo;c.name="foliage";const a=dt(20261212),f=new Ro(va(),t.leaves),d=new Ro(va(.55),t.leaves),u=new Ro(va(.7),t.leaves),p=new Ro(_c(3),t.bracts),v=new Ro(_c(5),t.bracts,!1),h=new Ro(If(),t.fronds),r=new Ro(Tf(),t.fronds),l=new Ro(Gc(.16),t.fronds),i=new Ro(qf(),t.leaves),m=new Ro(Gc(.05,.2),t.leaves,!1),w=[],b=[],x=new Ro(_c(3),t.bracts,!1),k=new Ro(va(.5),t.bark,!1),S=new Ro(Gc(.035,.15),t.leaves,!0),M=dt(4242),g=new jt,y=[],A=[],I=[],E=[],G=[],T=[],z=Math.max(.3,e),q=(L,F,X,Y,O,n0,Z,K,p0=y)=>{const r0=Math.hypot(Y-L,O-F,n0-X),v0=new ao(K,Z,r0,7,1,!0);v0.translate(0,r0/2,0);const j0=new e0(Y-L,O-F,n0-X).normalize();v0.applyQuaternion(new os().setFromUnitVectors(new e0(0,1,0),j0)),v0.translate(L,F,X),p0.push(v0)},_=(L,F)=>.055*Math.sin(18*L.x+13*L.y+22*L.z+F),R=(L,F,X,Y,O)=>{const n0=new en(Y,Y>.3?2:1),Z=n0.getAttribute("position");for(let K=0;K<Z.count;K++){const p0=new e0().fromBufferAttribute(Z,K),r0=1+_(p0,L);Z.setXYZ(K,p0.x*r0,p0.y*r0*O,p0.z*r0)}n0.translate(L,F,X),w.push(n0)},D=(L,F,X,Y,O,n0,Z=f,K=.09,p0,r0=a)=>{R(L,F,X,Y*.94,.85);const v0=Math.round(O*z);for(let j0=0;j0<v0;j0++){const _0=r0()*2-1,m0=r0()*Math.PI*2,s0=Y*(.79+.14*Math.cbrt(r0())),g0=Math.sqrt(1-_0*_0)*Math.cos(m0),W0=Math.sqrt(1-_0*_0)*Math.sin(m0),E0=L+g0*s0,f0=F+_0*s0*.85,T0=X+W0*s0;if(!(f0<.02))if(p0&&r0()<p0.frac)It(p0.sc,E0,f0,T0,r0()*6,r0()*6,r0()*6,p0.size*P(r0,.7,1.3),p0.col());else{const G0=Math.atan2(g0,W0);It(Z,E0,f0,T0,Math.acos(Math.max(-1,Math.min(1,_0)))+P(r0,-.5,.5),G0+P(r0,-.6,.6),P(r0,-.6,.6),K*P(r0,.75,1.25),Bt(r0,n0))}}};for(const L of s){const F=L.hall?Lo([f.mats,f.cols,w]):void 0;D(L.x,L.y,L.z,L.r,Math.round(L.n*1.6),1,f,.092,L.flower==="red"?{col:()=>new Gt(.72,P(a,.01,.05),.03),frac:.14,sc:v,size:.032}:void 0),F==null||F()}const W=dt(2520),C=(L,F,X,Y,O,n0,Z,K)=>{const p0=Tt+(Y+X)/2,[r0,v0]=h0(Et,L,F),j0=Tt+X+.04;q(r0,Tt+(L===8.25?.43:.28),v0,r0,j0,v0,.029,.019);for(const E0 of[-1,1]){const[f0,T0]=h0(Et,L+O*E0*.45,F+n0*E0*.4);q(r0,j0,v0,f0,p0,T0,.017,.007)}const _0=new en(1,4),m0=_0.getAttribute("position"),s0=E0=>Math.sign(E0)*Math.pow(Math.abs(E0),L===8.25?.72:.51);for(let E0=0;E0<m0.count;E0++){const f0=m0.getX(E0),T0=m0.getY(E0),G0=m0.getZ(E0),$0=Math.sin(f0*7+T0*6+G0*5+L*F),w0=L===8.25?1+.095*$0+.075*Math.cos(10*G0-5*f0+F)+.08*T0:1+.047*$0,[I0,M0]=h0(Et,L+s0(f0)*O*w0,F+Z*T0+s0(G0)*n0*w0*(.94+.1*T0));m0.setXYZ(E0,I0,p0+(s0(T0)*w0+Z*G0*2)*(Y-X)/2,M0)}_0.computeVertexNormals(),w.push(_0);const g0=new e0,W0=new e0;for(let E0=0;E0<K*z;E0++){const f0=Math.floor(W()*m0.count/3)*3;g0.fromBufferAttribute(m0,f0).lerp(W0.fromBufferAttribute(m0,f0+1),W()),g0.lerp(W0.fromBufferAttribute(m0,f0+2),W()**2);const T0=Math.atan2(g0.x-r0,g0.z-v0)+P(W,-.85,.85),G0=Math.PI/2-(g0.y-p0)*1.8+P(W,-.7,.7),$0=te.smoothstep((g0.y-p0)/(Y-X),.11,.46),w0=Bt(W,1).multiplyScalar(P(W,.55,1.22)+(g0.y-p0)*.45);L===8.25&&w0.multiplyScalar(.57+.23*$0),w0.multiply(new Gt(.71+1.85*$0,.77+1.21*$0,.78+.24*$0)),It(f,g0.x,g0.y,g0.z,G0,T0,W()*6.28,P(W,.055,E0%9===0?.19:.12),w0)}};C(8.25,-1,.49,1.36,.41,.42,-.065,1450),C(8.25,1,.47,1.16,.42,.47,.087,1450),C(9.55,-.91,.34,1.22,.72,.31,-.02,1300),C(10.08,.92,.35,1.37,.73,.37,.02,1550),C(11.15,-.93,.35,1.36,.73,.3,.015,1300),C(11.55,.94,.35,1.48,.68,.36,-.03,1500);const j=dt(2202),[N,B]=h0(Et,9.66,-.94),V=Tt+1.99,[U,$]=h0(Et,9.636,-.93);q(U,Tt+.28,$,N,V,B,.055,.034);const Q=new pr(1,1,1,9),l0=Q.getAttribute("position");for(let L=0;L<l0.count;L++){const F=Math.floor(L/2)/9;l0.setXYZ(L,l0.getX(L)*.043*(1-F**3),.26*F-1.06*F*F,.45*(1-(1-F)**2))}Q.computeVertexNormals();const S0=new Ro(Q,t.fronds),b0=dt(2519);for(let L=0;L<86;L++){const F=L%5===0,X=F?P(b0,-1.65,-1.16):P(b0,-.41,.18),Y=L*2.4,O=P(b0,-.42,.42),n0=F?P(b0,.39,.69):P(b0,.7,1.14),K=-(Et.cx*Math.sin(Y)+Et.cz*Math.cos(Y))*(.45*Math.cos(X)-.8*Math.sin(X)),p0=(Te.hw-.97)/Math.max(.01,K);It(S0,N,V,B,X,Y,O,Math.min(n0,p0),Bt(b0,2).multiplyScalar(P(b0,.32,1.02)))}for(let L=0;L<290;L++)j();for(const L of[-1,1]){const[F,X]=h0(Et,L<0?11.15:11.55,L*.94),Y=Tt+2.44;q(F,Tt+.25,X,F,Y,X,.046,.025);for(let O=0;O<8;O++){const n0=O===0,Z=P(j,10,12.8),K=L*P(j,.23,1),p0=P(j,3.24,3.61),[r0,v0]=n0?h0(Et,L<0?10.48:11.06,L<0?-.17:.09):h0(Et,Z,K),j0=n0?L<0?3.5:3.38:p0;q(F,Y,X,r0,j0,v0,.021,.006),D(r0,j0,v0,P(j,.24,.43),240,2,f,.12,{col:()=>Ho(j),frac:.027,sc:p,size:.054},j)}}const V0=dt(2521);for(const L of[-1,1]){const[F,X]=h0(Et,L<0?11.15:11.55,L*.94),[Y,O]=h0(Et,L<0?10.35:10.83,L*.17),n0=Tt+2.75;q(F,Tt+2.44,X,Y,n0,O,.018,.009);for(let Z=0;Z<7;Z++){const K=.22+.13*Z,p0=[F+(Y-F)*K,n0-.31*(1-K),X+(O-X)*K],r0=L<0?10.5:11,[v0,j0]=h0(Et,r0+P(V0,-.32,.32),L*(.64-.79*K+P(V0,-.14,.14))),_0=P(V0,2.82,3.13);q(...p0,v0,_0,j0,.008,.002);for(let m0=0;m0<56*z;m0++){const s0=P(V0,.18,1);It(f,p0[0]+s0*(v0-p0[0]),p0[1]+s0*(_0-p0[1]),p0[2]+s0*(j0-p0[2]),P(V0,.3,2.95),m0*2.4,V0()*6.28,P(V0,.068,.145),Bt(V0,2).multiplyScalar(P(V0,.7,1.65)))}}}for(const L of[-1,1]){const F=Je.a0+(L<0?1.7:1.1),[X,Y]=h0(Et,F,L*(Je.path+.14)),O=Tt+.49;q(X,Tt,Y,X,O,Y,.032,.019);for(let n0=0;n0<5;n0++){const[Z,K]=h0(Et,F+P(j,-.35,.35),L*P(j,.5,1.02)),p0=O+P(j,.08,L<0?.86:.49);q(X,O,Y,Z,p0,K,.014,.005),D(Z,p0,K,P(j,.18,.32),118,2,f,.115,void 0,j)}}const K0=dt(3164),{from:Q0,to:ut}=ro.lane,P0=ne(ut,[ut[0]-Q0[0],ut[1]-Q0[1]]),ft=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],gt=[];for(const[L,[F,X,Y,O]]of ft.entries()){const[n0,Z]=h0(P0,-F,X),K=Y+P(K0,-.04,.04);q(n0,0,Z,n0,K,Z,.078,.055);const p0=L===1||L===3;if(p0){gt.push(new e0(n0,K,Z));const r0=new il(.055,7,-Math.PI/2);y.push(r0.rotateX(-Math.PI/2).translate(n0,K,Z))}for(let r0=0;r0<19;r0++){const v0=(r0<6?.15:.66)+K0()*.61,j0=O*P(K0,.64,1.04),_0=Bt(K0,2);p0&&_0.multiplyScalar(r0<6?.71:.52),It(h,n0,K,Z,-v0,2.4*r0+L,.19*Math.sin(3*L+r0),j0,_0)}}const L0=dt(28002967);for(const{x:L,y:F,z:X}of gt){const Y=L0()*Math.PI*2;for(let O=0;O<24;O++){const n0=O/23,Z=1.07+1.43*n0+P(L0,-.18,.18),K=Y+2.4*O+P(L0,-.24,.24),p0=P(L0,-.5,.5),r0=P(L0,.33,.435),v0=Bt(L0,2).multiplyScalar(P(L0,.37,.65));v0.r*=1+.37*n0,It(h,L,F,X,-Z,K,p0,r0,v0)}}for(const L of[-1,1])for(const F of[1.3,2.2,4.7,5.6,6.5,7.4]){const[X,Y]=h0(He,F,L*.97);for(const O of[-.23,0,.23])for(let n0=0;n0<32;n0++)It(l,X+O*He.ax,.313,Y+O*He.az,-P(K0,.18,1.35),2.4*n0,0,P(K0,.25,.49),Bt(K0,2).multiplyScalar(n0%4?1:2.4))}const A0=Er.trees[0],[wt,ot]=A0.point,Y0=Lo([f.mats,f.cols,w]);D(wt,1.65,ot,.65,820,1,f,.08),Y0(),G.push({x:wt,z:ot,r:.14});const st=(L=!1)=>Lo([...[f,d,u,p,v,h,r,l,m,x,k,S].flatMap(F=>[F.mats,F.cols]),...L?[]:[G,T],w,b,y,I,E,g.idx]),H0=ne(Ce.origin,Ce.along),H=o.beds;let J=!1,o0=!1;for(let L=0;L<H.length;L++){const F=H[L];if(F.width<.3)continue;const[X,Y]=_t($e,F.x,F.z),O=X>.7&&X<2.2&&Y<0&&Y>-1.55,[n0,Z]=_t(Et,F.x,F.z),K=F.lane==="elena-north"&&Math.abs(n0+2.86)<.12&&Math.abs(Z)<2.42,[p0,r0]=_t(H0,F.x,F.z),v0=F.lane==="cervantes"&&Math.abs(p0-.72)<.1&&Math.abs(r0+.6)<.1,j0=F.lane==="cervantes"&&Math.abs(p0+1.08)<.1&&Math.abs(r0+.6)<.1,_0=Math.abs(Y+1.643)<.04,m0=F.lane==="cervantes"&&Math.abs(X-1.44)<.04&&(_0||Math.abs(Y+2.243)<.04),[s0,g0]=_t(Qt,F.x,F.z),W0=F.lane==="cervantes"&&s0>-6.71&&s0<-4.59&&Math.abs(g0-1.397)<.01;W0&&(J=!0);const E0=F.lane==="cervantes"&&s0>-7.31&&s0<-3.98&&Math.abs(g0+1.403)<.01;E0&&(o0=!0);const f0=W0||E0?Lo([w,f.mats,f.cols,u.mats,u.cols,v.mats,v.cols,l.mats,l.cols]):m0?Lo([w,f.mats,f.cols,v.mats,v.cols]):v0||j0?Lo([w,b,f.mats,f.cols,v.mats,v.cols]):K?st(!0):F.lane==="cervantes"&&(O||Nc(F.x,F.z))?st():void 0,G0=F.lane==="cervantes"&&Math.abs(r0+.6)<.1&&p0>-1.8&&p0<-1.4?Lo([w,b,f.mats,f.cols,v.mats,v.cols]):void 0,$0=H[L-1];$0&&$0.lane===F.lane&&Math.hypot($0.x-F.x,$0.z-F.z)<.9;const w0=Math.floor(F.s/6.5)+(F.nx>0?100:0),I0=dt(w0*7919+F.lane.length*31)(),M0=F.width;{const z0=Math.min(.42,M0*.55),F0=[new Gt(.85,.8,.72),new Gt(.75,.22,.42),new Gt(.45,.3,.75),new Gt(.9,.55,.08)][Math.floor(dt(w0*31+7)()*4)];M0>.8&&L%3===1&&D(F.x,.45,F.z,Math.min(.5,M0*.4),180,0,f,.08),D(F.x,.18,F.z,z0,150,0,f,.07,{col:()=>F0.clone().multiplyScalar(P(a,.8,1.1)),frac:.16,sc:v,size:.026})}{const z0=F.lane==="garden"?Tt:0,F0=-F.nz,nt=F.nx;if(L%2===0&&M0>.35){const ct=new j1(1,12,6,0,Math.PI*2,0,Math.PI/2);ct.scale(Math.min(.6,M0*.6),.2+.06*M(),.45),ct.rotateY(Math.atan2(F.nx,F.nz)),ct.translate(F.x,z0+.08,F.z),b.push(ct);const O0=dt(L*977+w0)();if(O0<.5){const ht=Math.min(.62,M0*.5)*P(M,.85,1.15);if(D(F.x,z0+.14+ht*.75,F.z,ht,560,0,f,.095,M()<.35?{col:()=>new Gt(.9,.86,.8),frac:.06,sc:v,size:.02}:void 0,M),F.lane==="elena-north"&&F.nx<0&&Math.abs(F.s-29.25)<.1){const pt=dt(2461),Wt=new e0(0,1,0);for(let Nt=0;Nt<Math.round(560*Math.sqrt(z));Nt++){const Vt=P(pt,-.63,1),Ut=pt()*Math.PI*2,Zt=Math.sqrt(1-Vt*Vt),oe=new e0(Zt*Math.cos(Ut),Vt,Zt*Math.sin(Ut)),le=oe.clone().multiplyScalar(.94*ht);le.multiplyScalar(.94+_(le,F.x));const ue=new e0(F.x+le.x,z0+.14+ht*.75+.85*le.y,F.z+le.z);for(let Re=0;Re<4;Re++){const je=Ut+2.4*Re,eo=oe.clone().add(new e0(.71*Math.cos(je),P(pt,-.28,.68),.71*Math.sin(je))).normalize();o1.setFromUnitVectors(Wt,eo).multiply(new os().setFromAxisAngle(Wt,pt()*Math.PI)),ws.setScalar(P(pt,.082,.132)),d.add(gs.compose(ue,o1,ws),Bt(pt,1).multiplyScalar(P(pt,.72,1.62)))}}}}else if(O0<.72){const ht=O0>.56,pt=Math.round(120*z);for(let Wt=0;Wt<pt;Wt++){const Nt=M()*Math.PI*2,Vt=Math.sqrt(M())*Math.min(.32,M0*.4),Ut=F.x+Math.cos(Nt)*Vt,Zt=F.z+Math.sin(Nt)*Vt,oe=P(M,.5,.9)*(1-Vt*.8),le=new Gt(P(M,.12,.2),P(M,.2,.28),P(M,.12,.18));It(S,Ut,z0+.1,Zt,P(M,-.35,.35)+(Vt>.2?.2:0),M()*6.3,P(M,-.3,.3),oe,le),ht&&M()<.45&&It(v,Ut+P(M,-.03,.03),z0+.1+oe*.95,Zt+P(M,-.03,.03),M()*6,M()*6,M()*6,.022,new Gt(P(M,.32,.42),P(M,.2,.26),P(M,.62,.78)))}}else{for(let pt=0;pt<16;pt++){const Wt=pt/16*Math.PI*2+M()*.3,Nt=pt<5?P(M,.15,.4):P(M,.6,1.15),Vt=new Gt(P(M,.17,.22),P(M,.26,.32),P(M,.22,.27));It(l,F.x,z0+.16,F.z,-Nt,Wt,0,P(M,.75,1),Vt)}G.push({x:F.x,z:F.z,r:.3})}}const at=Math.round(P(M,2,6)*z);for(let ct=0;ct<at;ct++){const O0=M0/2+.16+Math.pow(M(),2)*.4,ht=P(M,-.35,.35),pt=F.x-F.nx*O0+F0*ht,Wt=F.z-F.nz*O0+nt*ht;M()<.7?It(x,pt,z0+.004,Wt,-Math.PI/2+P(M,-.2,.2),M()*6.3,0,P(M,.025,.04),Ho(M)):It(k,pt,z0+.006,Wt,-Math.PI/2+P(M,-.25,.25),M()*6.3,0,P(M,.05,.08),new Gt(P(M,.45,.6),P(M,.3,.4),P(M,.12,.18)))}}if(I0<.2){const z0=.75+.35*dt(w0*13)(),F0=new Oo(.62,z0,Math.min(M0,.95)*.9);F0.lookAt(new e0(F.nx,0,F.nz)),F0.translate(F.x,z0/2,F.z),w.push(F0);const nt=340;for(let at=0;at<nt*z;at++){const ct=a(),O0=P(a,-.3,.3),ht=Math.min(M0,.95)*.45,pt=ct<.35?P(a,-ht,ht):(ct<.7?-1:1)*(ht-.002),Wt=F.x-F.nz*O0+F.nx*pt,Nt=F.z+F.nx*O0+F.nz*pt,Vt=ct<.35?z0-.002:P(a,.05,z0);It(d,Wt,Vt,Nt,P(a,-1.5,1.5),a()*6.3,P(a,-1,1),.065*P(a,.8,1.2),Bt(a,1))}}else if(I0<.62){if(L%2===0){const z0=Math.min(.55,M0*.55),F0=I0<.52;D(F.x,z0*.95,F.z,z0,160,0,f,.07,F0?{col:()=>new Gt(P(a,.3,.4),P(a,.45,.55),P(a,.75,.9)),frac:.22,sc:v,size:.018}:{col:()=>new Gt(.75,P(a,.02,.06),.04),frac:.08,sc:v,size:.025})}}else if(I0<.8){if(L%2===0){const z0=Math.round(16*z);for(let F0=0;F0<z0;F0++){const nt=a()*Math.PI*2,at=P(a,.3,1.1);It(u,F.x+P(a,-.2,.2),P(a,.05,.3),F.z+P(a,-.2,.2),-at,nt,0,P(a,.22,.38),Bt(a,0))}}}else if(I0<.88&&L%6===0&&M0>.6){for(let z0=0;z0<3;z0++){const F0=z0/3*Math.PI*2+a(),nt=P(a,.38,.5);D(F.x+Math.cos(F0)*.22,nt*.95+P(a,0,.25),F.z+Math.sin(F0)*.22,nt,200,0,f,.075,{col:()=>new Gt(.9,.86,.78),frac:.05,sc:v,size:.02})}G.push({x:F.x,z:F.z,r:.35})}else D(F.x,.18,F.z,.3,90,0,f,.07);if(G0){G0();const z0=dt(25392463),F0=dt(24632539),nt=(Vt,Ut,Zt)=>{const[oe,le]=h0(H0,Vt,Ut);return new e0(oe,Zt,le)},at=new Oo(2,2,2,12,9,6).toNonIndexed(),ct=at.getAttribute("position"),O0=new e0,ht=new e0;for(let Vt=0;Vt<ct.count;Vt++){O0.fromBufferAttribute(ct,Vt),ht.copy(O0).clampScalar(-.73,.73),O0.sub(ht).setLength(.27).add(ht);const{x:Ut,y:Zt,z:oe}=O0,ue=.356+(1.125-.071*Ut+.029*Math.sin(6*Ut+2*oe)+.015*Math.sin(13*Ut-4*oe)-.356)*(.5+.5*Zt),Re=te.smoothstep(ue,.51,.67),je=-.872+.153*oe+Re*(.061*oe-.055+.013*Math.sin(8*Ut+5*Zt)),eo=nt(-2.074+.49*Ut+.008*Math.sin(5*Zt+3*oe),je,ue);ct.setXYZ(Vt,eo.x,eo.y,eo.z)}at.computeVertexNormals(),w.push(at);const pt=new vn,Wt=new e0,Nt=new e0;for(let Vt=0;Vt<ct.count;Vt+=3){pt.setFromAttributeAndIndices(ct,Vt,Vt+1,Vt+2).getNormal(Wt);const Zt=-(Wt.x*H0.cx+Wt.z*H0.cz)<-.65?530:2450,oe=Math.floor(pt.getArea()*Zt*Math.sqrt(z)+z0());for(let le=0;le<oe;le++){if(Nt.lerpVectors(pt.a,pt.b,z0()).lerp(pt.c,1-Math.sqrt(z0())),Nt.y<.54)continue;const ue=Bt(z0,1).multiplyScalar(P(z0,.78,1.52)+.43*Wt.y);ue.r*=1.45,ue.b*=.78;const Re=P(z0,.038,.067)*te.smoothstep(Nt.y,.53,.613);It(d,Nt.x,Nt.y,Nt.z,P(z0,.25,2.7),z0()*6.28,z0()*6.28,Re,ue)}}for(const Vt of[-1.76,-1.974,-2.21,-2.406]){const Ut=nt(Vt,-.473,.369),Zt=nt(Vt-.03,-.527,.908);q(Ut.x,Ut.y,Ut.z,Zt.x,Zt.y,Zt.z,.014,.008);for(let oe=0;oe<5;oe++){const le=nt(Vt+P(F0,-.114,.106),P(F0,-.639,-.412),P(F0,1.102,1.316));q(Zt.x,Zt.y,Zt.z,le.x,le.y,le.z,.006,.002);for(let ue=0;ue<40*z;ue++)Nt.lerpVectors(Zt,le,Math.sqrt(F0())),It(f,Nt.x,Nt.y,Nt.z,P(F0,.18,2.4),ue*2.4,F0()*6.28,P(F0,.045,.083),Bt(F0,2).multiplyScalar(P(F0,.73,1.37)));if(oe%2===0)for(let ue=0;ue<5;ue++)Nt.lerpVectors(Zt,le,P(F0,.91,1)),It(v,Nt.x,Nt.y,Nt.z,F0()*3,ue*2.4,F0()*6.28,P(F0,.016,.026),new Gt(.39,.51,.92))}}}if(f0==null||f0(),m0){const z0=dt(_0?22652539:25392265),F0=new en(1,3),nt=F0.getAttribute("position"),at=Ut=>Math.sign(Ut)*Math.pow(Math.abs(Ut),.69);for(let Ut=0;Ut<nt.count;Ut++){const Zt=at(nt.getX(Ut)),oe=at(nt.getY(Ut)),le=at(nt.getZ(Ut)),ue=.013*Math.sin(10*le+4*Zt)+.009*Math.cos(9*Zt-3*le),Re=(_0?.248-.094*le:.435-.047*le)+ue,je=_0?-.122+le*.198:le*.368,eo=_0?-.012:.096,[Ln,kn]=h0($e,X+Zt*((_0?.327:.389)+ue),Y+je);nt.setXYZ(Ut,Ln,eo+(.5+.5*oe)*(Re-eo),kn)}F0.computeVertexNormals(),w.push(F0);const ct=new vn,O0=new e0,ht=new e0,pt=new e0,Wt=new e0,Nt=new e0,Vt=new to;for(let Ut=0;Ut<nt.count;Ut+=3){ct.setFromAttributeAndIndices(nt,Ut,Ut+1,Ut+2).getNormal(O0);const Zt=-O0.x*$e.ax-O0.z*$e.az,oe=Math.floor(2350*Math.sqrt(z)*ct.getArea()*Math.max(.12,Zt,.88*O0.y)+z0());for(let le=0;le<oe;le++){if(ht.lerpVectors(ct.a,ct.b,z0()).lerp(ct.c,1-Math.sqrt(z0())),ht.y<(_0?.124:.185))continue;pt.set(0,1,0),Math.abs(O0.y)>.94&&pt.set(1,0,0),pt.cross(O0).normalize().applyAxisAngle(O0,z0()*6.28).addScaledVector(O0,P(z0,.31,1.03)).normalize(),Wt.crossVectors(pt,O0).normalize().applyAxisAngle(pt,P(z0,-.68,.68)),Vt.makeBasis(Wt,pt,Nt.crossVectors(Wt,pt));const ue=Bt(z0,2).multiplyScalar(P(z0,1.05,1.93)+.55*Math.max(0,O0.y));ue.r*=1.38,ue.b*=.71;const[,Re]=_t($e,ht.x,ht.z),je=Math.min(P(z0,.048,.076),.82*(-1.53-Re));d.add(Vt.scale(Nt.set(1.18*je,je,je)).setPosition(ht),ue)}}}}if(J){const L=dt(24632539),F=new Oo(2,2,2,22,8,6).toNonIndexed(),X=F.getAttribute("position"),Y=new e0,O=new e0;for(let r0=0;r0<X.count;r0++){Y.fromBufferAttribute(X,r0),O.copy(Y).clampScalar(-.73,.73),Y.sub(O).setLength(.27).add(O);const{x:v0,y:j0,z:_0}=Y,s0=.36+(1.22-.032*v0+.047*Math.sin(6*v0+1.8*_0)+.026*Math.sin(14*v0-3*_0)-.36)*(.5+.5*j0),g0=te.smoothstep(s0,.515,.695),W0=1.172+.202*_0+g0*(.043*_0-.036+.018*Math.sin(9*v0+4*j0)),[E0,f0]=h0(Qt,-5.55+1.285*v0,W0);X.setXYZ(r0,E0,s0,f0)}F.computeVertexNormals(),w.push(F);const n0=new vn,Z=new e0;for(let r0=0;r0<X.count;r0+=3){n0.setFromAttributeAndIndices(X,r0,r0+1,r0+2).getNormal(Z);const j0=-Z.x*Qt.cx-Z.z*Qt.cz<-.6?320:1900,_0=Math.floor(j0*n0.getArea()*Math.sqrt(z)+L());for(let m0=0;m0<_0;m0++){if(Y.lerpVectors(n0.a,n0.b,L()).lerp(n0.c,1-Math.sqrt(L())),Y.y<.528)continue;const s0=Bt(L,2).multiplyScalar(P(L,.63,1.31)+.26*Z.y);s0.b*=.76;const g0=P(L,.042,.074)*te.smoothstep(Y.y,.52,.61);It(d,Y.x,Y.y,Y.z,P(L,.24,2.58),L()*6.28,L()*6.28,g0,s0)}}const K=dt(28002463),p0=dt(24552463);for(const r0 of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[v0,j0]=h0(Qt,r0,1.56),[_0,m0]=h0(Qt,r0+.026,1.48);q(v0,.364,j0,_0,1.018,m0,.016,.009);for(let s0=0;s0<5;s0++){const[g0,W0]=h0(Qt,r0+P(K,-.145,.114),P(K,1.34,1.56)),E0=P(K,1.23,1.446);q(_0,1.018,m0,g0,E0,W0,.006,.002);for(let f0=0;f0<Math.round(31*z);f0++){const T0=Math.sqrt(p0());It(f,_0+T0*(g0-_0),1.018+T0*(E0-1.018),m0+T0*(W0-m0),P(p0,.2,2.41),f0*2.4,p0()*6,P(p0,.041,.079),Bt(p0,2))}if(s0===1||s0===4)for(let f0=0;f0<4;f0++)It(v,g0,E0,W0,K()*6,f0*2.4,K()*6,P(K,.014,.024),new Gt(.37,.49,.85))}}}if(o0){const L=dt(24642265),F=dt(25392464),X=new Oo(2,2,2,30,7,6).toNonIndexed(),Y=X.getAttribute("position"),O=new e0,n0=new e0,Z=s0=>.438+.43*Math.exp(-(((s0+6.07)/.684)**2))+.391*Math.exp(-(((s0+4.61)/.505)**2))+.078*Math.sin(5*s0-1.58);for(let s0=0;s0<Y.count;s0++){O.fromBufferAttribute(Y,s0),n0.copy(O).clampScalar(-.62,.62),O.sub(n0).setLength(.38).add(n0);const{x:g0,y:W0,z:E0}=O,f0=-5.635+1.96*g0,T0=Z(f0)+.041*Math.sin(8*f0+3*E0)+.019*Math.cos(13*f0-7*E0),G0=-.013+(.5+.5*W0)*(T0+.013),$0=-1.363+.294*E0+.048*Math.sin(4*f0+W0)+.023*Math.sin(10*f0+4*W0)-.04*W0*W0,[w0,I0]=h0(Qt,f0,$0);Y.setXYZ(s0,w0,G0,I0)}X.computeVertexNormals(),w.push(X);const K=new vn,p0=new e0,r0=new e0,v0=new e0,j0=new e0,_0=new to;for(let s0=0;s0<Y.count;s0+=3){K.setFromAttributeAndIndices(Y,s0,s0+1,s0+2).getNormal(p0);const g0=p0.x*Qt.cx+p0.z*Qt.cz,W0=1730*Math.max(.125,g0,.86*p0.y),E0=Math.floor(K.getArea()*W0*Math.sqrt(z)+F());for(let f0=0;f0<E0;f0++){if(O.lerpVectors(K.a,K.b,F()).lerp(K.c,1-Math.sqrt(F())),O.y<.128)continue;r0.set(0,1,0),Math.abs(p0.y)>.94&&r0.set(1,0,0),r0.cross(p0).normalize().applyAxisAngle(p0,F()*6.28).addScaledVector(p0,P(F,.29,1.19)).normalize(),v0.crossVectors(r0,p0).normalize().applyAxisAngle(r0,P(F,-.68,.68)),_0.makeBasis(v0,r0,j0.crossVectors(v0,r0));const T0=P(F,.056,.092),G0=Bt(F,2).multiplyScalar(P(F,.85,1.57)+.43*p0.y);G0.b*=.81,d.add(_0.scale(j0.set(1.18*T0,T0,T0)).setPosition(O),G0)}}const m0=dt(22652464);for(const s0 of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[g0,W0]=h0(Qt,s0,-1.402),[E0,f0]=h0(Qt,s0+.023,-1.264),T0=.67*Z(s0);q(g0,-.012,W0,E0,T0,f0,.014,.008);for(let G0=0;G0<5;G0++){const $0=s0+P(L,-.17,.16),[w0,I0]=h0(Qt,$0,P(L,-1.325,-1.018)),M0=Z($0)+P(L,.02,.168);q(E0,T0,f0,w0,M0,I0,.006,.002);for(let z0=0;z0<Math.round(24*z);z0++){const F0=Math.sqrt(m0());It(f,E0+F0*(w0-E0),T0+F0*(M0-T0),f0+F0*(I0-f0),P(m0,.18,2.24),z0*2.4,m0()*6,P(m0,.046,.085),Bt(m0,2).multiplyScalar(P(m0,.91,1.57)))}if(G0===1||G0===4)for(let z0=0;z0<5;z0++)It(v,w0,M0,I0,L()*6,z0*2.4,L()*6,P(L,.014,.025),new Gt(.75,P(L,.059,.153),.034))}}}const a0=(L,F=A)=>{const X=new qs(L.map(([v0,j0,_0])=>{const[m0,s0]=h0(Et,v0,j0);return new e0(m0,_0,s0)})),Y=X.getLength(),O=L.length*3,n0=10,Z=new Es(X,O,1,n0),K=Z.getAttribute("position"),p0=Z.getAttribute("normal"),r0=new e0;for(let v0=0;v0<=O;v0++){const j0=v0/O;X.getPointAt(j0,r0);const _0=X.getUtoTmapping(j0,j0*Y)*(L.length-1),m0=Math.min(L.length-2,Math.floor(_0)),s0=te.lerp(L[m0][3],L[m0+1][3],_0-m0);for(let g0=0;g0<=n0;g0++){const W0=v0*(n0+1)+g0,E0=s0*(1+.075*Math.sin(6*Math.PI*g0/n0+3*j0));K.setXYZ(W0,r0.x+E0*p0.getX(W0),r0.y+E0*p0.getY(W0),r0.z+E0*p0.getZ(W0))}}return F.push(Z),X},y0=[],t0=L=>a0(L.map(([F,X,Y,O])=>{const[n0,Z]=_t(Et,wt+F,ot+X);return[n0,Z,Y,O]}),y0);t0([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const x0=[],C0=(L,F,X,Y)=>{const O=new en(1,1),n0=O.getAttribute("position");for(let Z=0;Z<n0.count;Z++){const K=n0.getX(Z),p0=n0.getZ(Z),r0=n0.getY(Z),v0=Y*(1+.08*Math.sin(5*K+3*p0+12*L)+.06*Math.cos(6*p0-4*r0));n0.setXYZ(Z,wt+L+K*v0,X+r0*v0*1.25,ot+F+p0*v0)}x0.push(O),w.push(O)};C0(.013,.014,1.83,.175);const q0=dt(23422540);for(let L=0;L<7;L++){const F=L*2.4,X=Math.sin(F),Y=Math.cos(F);L<3&&t0([[0,.006,.228,.028],[X*.075,Y*.075,.119,.026],[X*.125,Y*.125,.067,.009]]);const O=P(q0,1.42,1.68);t0([[.014,.01,1.01+L*.018,.033],[X*.148,Y*.148,1.18+L*.024,.021],[X*.32,Y*.32,O,.008]]),C0(X*.302,Y*.302,O+.106,.127+.01*Math.cos(3*F))}const U0=new en(1,5).getAttribute("position");for(let L=0;L<U0.count;L++){const F=U0.getX(L),X=U0.getY(L),Y=U0.getZ(L),O=.475+.024*Math.sin(10*F+4*Y)+.017*Math.cos(13*Y-7*X)+.03*X;U0.setXYZ(L,wt+F*O,1.71+X*O*.91,ot+Y*O)}const D0=new vn,X0=new e0,B0=new e0,xt=Math.min(1,Math.sqrt(.5/z)),tt=new e0,Z0=new e0;for(let L=0;L<Math.round(650*z);L++){const F=3*Math.floor(q0()*U0.count/3);tt.fromBufferAttribute(U0,F).lerp(Z0.fromBufferAttribute(U0,F+1),q0()),tt.lerp(Z0.fromBufferAttribute(U0,F+2),1-Math.sqrt(q0()));const X=Math.atan2(tt.x-wt,tt.z-ot),Y=Math.acos(te.clamp((tt.y-1.71)/.48,-1,1)),O=tt.clone().add(new e0(tt.x-wt,tt.y-1.71,tt.z-ot).normalize().multiplyScalar(P(q0,.044,.103)));let n0=1/0;for(const Z of x0){const K=Z.getAttribute("position");for(let p0=0;p0<K.count;p0+=3){D0.setFromAttributeAndIndices(K,p0,p0+1,p0+2).closestPointToPoint(O,X0);const r0=X0.distanceToSquared(O);r0<n0&&(n0=r0,B0.copy(X0))}}O.sub(B0).clampLength(0,.142).add(B0),q(B0.x,B0.y,B0.z,O.x,O.y,O.z,.0035,.0016,y0);for(let Z=0;Z<4;Z++){Z0.lerpVectors(B0,O,(Z+1)/4);const K=Bt(q0,2).multiplyScalar(P(q0,.61,1.44));K.r*=1.38,It(f,Z0.x,Z0.y,Z0.z,Y*.4+P(q0,-1.02,1.02),X+P(q0,-1.1,1.1),q0()*6.28,P(q0,.056,.091)*xt,K)}}const rt=dt(2538);for(let L=0;L<22;L++){const F=2.45-L*.228,[X,Y]=h0(Et,-2.49+.01*F,F),O=P(rt,.275,.33);q(X,0,Y,X,O,Y,.022,.012,A),D(X,O,Y,.166,91,1,d,.061,void 0,rt);const[n0,Z]=h0(Et,-3.18+.01*F,F);q(n0,0,Z,n0,.145,Z,.014,.007,A),D(n0,P(rt,.135,.235),Z,.17,48,1,f,.081,void 0,rt)}const Pt=dt(22032),[Mt,Ot]=h0(Et,-2.96,.36);for(let L=0;L<8;L++){const F=P(Pt,-3.05,-2.82),X=.045+L*.084,[Y,O]=h0(Et,F,X),n0=P(Pt,.68,.85)-.28*Math.abs(X-.38);q(Mt,0,Ot,Y,n0,O,.017,.006,A);for(let Z=0;Z<3;Z++){const K=.33+Z*.23,[p0,r0]=h0(Et,F+P(Pt,-.055,.078),X+P(Pt,-.045,.045)),v0=n0*K+.105;q(Mt+(Y-Mt)*K,n0*K,Ot+(O-Ot)*K,p0,v0,r0,.006,.002,A),D(p0,v0,r0,P(Pt,.112,.156),52,Z===2?2:1,f,.084,void 0,rt)}}{((Y,O,n0,Z,K)=>{for(let p0=0;p0<K*z;p0++){const r0=M()*O,j0=(M()<.5?-1:1)*(n0-.03-Math.pow(M(),3)*.4),_0=Y.ox+Y.ax*r0+Y.cx*j0,m0=Y.oz+Y.az*r0+Y.cz*j0;M()<.62?It(x,_0,Z+.006,m0,-Math.PI/2+P(M,-.45,.45),M()*6.3,P(M,-.3,.3),P(M,.04,.065),Ho(M).multiplyScalar(P(M,.85,1.25))):It(k,_0,Z+.012,m0,-Math.PI/2+P(M,-.6,.6),M()*6.3,P(M,-.6,.6),P(M,.07,.11),new Gt(P(M,.42,.58),P(M,.28,.38),P(M,.1,.16)))}})(Ve,Eo,xe,ae,64);const F=dt(60613);((Y,O,n0,Z,K,p0)=>{for(let r0=0;r0<p0;r0++){const v0=P(F,O,n0),_0=(r0%2===0?-1:1)*(Z-P(F,.28,.8)),m0=Math.round(P(F,7,15));for(let s0=0;s0<m0;s0++){const g0=Math.pow(F(),.7)*P(F,.16,.32),W0=F()*Math.PI*2,E0=v0+Math.cos(W0)*g0*1.6,f0=Math.max(-Z+.22,Math.min(Z-.22,_0+Math.sin(W0)*g0)),T0=Y.ox+Y.ax*E0+Y.cx*f0,G0=Y.oz+Y.az*E0+Y.cz*f0;if(F()<.72)It(x,T0,K+.006+s0*4e-4,G0,-Math.PI/2+P(F,-.3,.3),F()*6.3,P(F,-.25,.25),P(F,.075,.11),Ho(F).multiplyScalar(P(F,1,1.3)));else{const w0=F()<.5?new Gt(P(F,.5,.62),P(F,.33,.42),P(F,.1,.15)):new Gt(P(F,.32,.42),P(F,.2,.26),P(F,.08,.12));It(k,T0,K+.02,G0,-Math.PI/2+P(F,-.7,.7),F()*6.3,P(F,-.9,.9),P(F,.11,.16),w0)}}}})(Ve,1,Eo-.3,xe,ae,3)}const Ct=[];for(const L of o.climbers){const F=L.q[0]-L.p[0],X=L.q[1]-L.p[1],Y=Math.hypot(F,X);if(Y<1)continue;const O=F/Y,n0=X/Y,[Z,K]=Bo(...L.p),p0=Z>29&&Z<29.6&&K<-1.7&&K>-2.1,r0=L.p[0]===-184.28&&L.p[1]===9.32&&L.q[0]===-187.71&&L.q[1]===11.38;if(L.shadeHost){const f0=io.climbers.find(ct=>ct.id==="np-bougainvillea-3"),[T0,G0]=f0.at,$0=(ct,O0,ht)=>new e0(T0+O*ct+L.n[0]*ht,O0,G0+n0*ct+L.n[1]*ht),w0=(ct,O0,ht)=>q(ct.x,ct.y,ct.z,O0.x,O0.y,O0.z,ht,.8*ht),I0=dt(42205),M0=dt(42204);let z0=$0(0,v1-.05,.08);const F0=$0(-.04,1.04,.41);w0(z0,F0,.039),z0=F0;const nt=f0.from,at=19;for(let ct=0;ct<=at;ct++){const O0=ct/at,ht=nt+O0*(f0.height-nt-.19),pt=$0(.102*Math.sin(9*O0),ht,.425+.028*Math.sin(19*O0));w0(z0,pt,.037-.027*O0),z0=pt;for(const Wt of[-1,1]){const Nt=te.smoothstep(ht,3.69,4.15),Vt=Wt<0?.52:.58,Ut=te.lerp(Vt,f0.spread*.5-.11,Nt),Zt=P(I0,-.12,.18),oe=$0(Wt*P(I0,.04,Ut*.57),ht+Zt,.49);w0(pt,oe,.012);const le=ht>3.7?.63:.23;for(let ue=0;ue<7;ue++){const Re=Math.min(.14+Nt*.15,f0.height-ht-.03),je=$0(Wt*P(I0,.02,Ut),ht+P(I0,-.21,Re),P(I0,.49,.8));w0(oe,je,.005);const eo=I0()<le;for(let Ln=0;Ln<Math.ceil(14*z);Ln++){const kn=Ln%4===0?pt.clone().lerp(oe,M0()):oe.clone().lerp(je,M0());It(f,kn.x,kn.y,kn.z,M0()*6,Ln*2.4,M0()*6,P(M0,.082,.152),Bt(M0,1)),eo&&Ln%2===0&&(kn.lerp(je,P(M0,.72,.97)),It(p,kn.x,kn.y,kn.z,M0()*6,Ln*2.4,M0()*6,P(M0,.041,.069),Ho(M0)))}}}}}const v0=L.shadeHost||r0||Z>8&&Z<26.1&&Math.abs(K)<2.3||p0||L.hidden||b2(L.p,L.q)==="traced"?st():void 0,[j0,_0]=_t(Et,...L.p),m0=Math.hypot(j0+3.384,_0-2.459)<.05&&Math.abs(Y-17.1)<.05&&Math.abs(L.top-1.95)<.01,[s0,g0]=_t($e,...L.p),W0=Math.abs(s0-1.205)<.02&&Math.abs(g0+1.261)<.02,E0=Math.max(1,Math.floor(Y/3.2));for(let f0=0;f0<E0;f0++){if(a()>.8&&L.base===void 0)continue;const T0=(f0+.5)*(Y/E0)+(L.base===void 0?P(a,-.6,.6):0),G0=L.base===void 0?P(a,1.4,2.6):Y,$0=L.p[0]+O*(L.stemAt??T0)+L.n[0]*.12,w0=L.p[1]+n0*(L.stemAt??T0)+L.n[1]*.12;if(n($0,w0,.05))continue;const I0=m0&&f0===0?st():void 0,M0=0;q($0-L.n[0]*.06,M0,w0-L.n[1]*.06,$0-L.n[0]*.04,L.top*.7,w0-L.n[1]*.04,.045,.028);for(let F0=0;F0<2;F0++){const nt=P(a,-.5,.5);a(),q($0-L.n[0]*.04,L.top*.45,w0-L.n[1]*.04,$0+O*nt-L.n[0]*.03,L.top-P(a,.3,.6),w0+n0*nt-L.n[1]*.03,.018,.01)}const z0=Math.round(G0*62*z);for(let F0=0;F0<z0;F0++){const nt=P(a,-.5,.5)*G0,at=Math.pow(a(),.7),ct=L.top+.2-at*(L.base===void 0?Math.min(2.4,L.top*.85):L.top-L.base)*(.55+.45*Math.cos(nt*1.4));if(ct<.25)continue;const O0=.08+P(a,0,.3)*(1-at*.6)+(ct>L.top-.25?P(a,-.35,.05):0),ht=P(a,.14,.26),pt=a(),Wt=Math.round(P(a,14,26)),Nt=Ho(a);pt<.25&&Nt.setRGB(P(a,.42,.55),P(a,.01,.03),P(a,.08,.14));for(let Vt=0;Vt<Wt+14;Vt++){const Ut=P(a,-1,1)*ht,Zt=P(a,-1,.6)*ht,oe=P(a,-.4,1)*ht,le=L.p[0]+O*(T0+nt+Ut)+L.n[0]*(O0+oe),ue=ct+Zt,Re=L.p[1]+n0*(T0+nt+Ut)+L.n[1]*(O0+oe);if(ue<.15||n(le,Re,-.05)&&ue<2)continue;const je=W0&&_t($e,le,Re)[0]<1.99?Lo([f.mats,f.cols,p.mats,p.cols]):void 0;if(Vt<Wt){const eo=Nt.clone().multiplyScalar(P(a,.8,1.15));It(p,le,ue,Re,a()*6,a()*6,a()*6,P(a,.045,.07),eo)}else It(f,le,ue,Re,a()*6,a()*6,a()*6,P(a,.08,.12),Bt(a,1));je==null||je()}}for(const F0 of[1.2,2,2.8]){if(L.base!==void 0||F0>L.top-.15||F0<M0+.3)continue;const nt=L.p[0]+O*T0+L.n[0]*.035,at=L.p[1]+n0*T0+L.n[1]*.035;g.obox(nt,at,O,n0,G0+.4,.008,F0-.004,F0+.004)}I0==null||I0(),T.push({x:$0,z:w0,kind:"cicada"})}if(m0){const f0=dt(2203),T0=dt(22033),G0=($0,w0,I0=!1)=>{const M0=a0($0.map(([z0,F0],nt)=>{const[at,ct]=_t(Et,L.p[0]+O*z0+L.n[0]*.094,L.p[1]+n0*z0+L.n[1]*.094);return[at,ct,F0,w0*.77**nt]}));for(let z0=1;z0<$0.length;z0++)if(!($0[z0][1]<.9))for(let F0=0;F0<4;F0++){const nt=M0.getPoint((z0-1+(F0+.85)/4)/($0.length-1)),at=(F0%2?-1:1)*P(T0,.065,.19),ct=P(T0,.032,.125),O0=nt.clone().add(new e0(O*at+L.n[0]*ct,P(T0,-.14,.09),n0*at+L.n[1]*ct));q(nt.x,nt.y,nt.z,O0.x,O0.y,O0.z,.004,.0015,A);for(let ht=0;ht<Math.round(17*z);ht++){const{x:pt,y:Wt,z:Nt}=nt.clone().lerp(O0,f0());I0&&ht%5===0&&It(p,pt,Wt,Nt,f0()*6,f0()*6,f0()*6,.063,Ho(f0)),It(f,pt,Wt,Nt,P(f0,.2,2.9),f0()*6.28,f0()*6.28,P(f0,.082,.153),Bt(f0,1).multiplyScalar(P(f0,.4,.95)))}}};G0([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),G0([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),G0([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),G0([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),G0([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),G0([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),G0([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),G0([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),G0([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),G0([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),G0([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}if(v0==null||v0(),r0)for(const f0 of[1,-1]){const T0=f0<0,G0=T0?"np-bougainvillea-1":"np-bougainvillea-2",$0=io.climbers.find(O0=>O0.id===G0),[w0,I0]=$0.at,M0=dt(Gn(G0)),z0=dt(Gn(G0+"-leaves")),F0=(O0,ht,pt)=>new e0(w0+O*f0*O0+L.n[0]*pt,ht,I0+n0*f0*O0+L.n[1]*pt),nt=(O0,ht,pt)=>q(O0.x,O0.y,O0.z,ht.x,ht.y,ht.z,pt,.78*pt);let at=F0(0,so-.04,.108);const ct=22;for(let O0=0;O0<ct;O0++){const ht=.58+($0.height-.72)*O0/(ct-1);if(ht<so+.32)continue;const pt=ht>2.67&&ht<3.98,Wt=pt?(T0?.024:-.114)+.018*Math.sin(O0*1.44):.095+.05*Math.sin(O0*.81),Nt=F0(Wt,ht,.12+.02*Math.cos(O0));if(nt(at,Nt,.038-.025*O0/ct),at=Nt,pt){Ct.push({joint:Nt,side:f0,node:F0});continue}const Vt=ht>3.98,Ut=Vt?T0?.98:.85:.52,Zt=F0(P(M0,.08,Ut*.67),ht+.05,Vt?.35:.28);nt(Nt,Zt,.011);const oe=ht>(T0?3.9:3.1)||ht>1.7&&M0()<.19;for(let le=0;le<(Vt?28:14);le++){const ue=F0(P(M0,.03,Ut),ht+P(M0,-.17,Vt?.23:.14),Vt?P(M0,.46,.82):P(M0,.32,.67));nt(Zt,ue,.004);for(let Re=0;Re<Math.ceil(10*z);Re++){const je=Zt.clone().lerp(ue,z0());if(It(f,je.x,je.y,je.z,z0()*6,z0()*6,z0()*6,P(z0,.075,.124),Bt(z0,1)),oe&&Re%2===0){const eo=Zt.clone().lerp(ue,P(z0,.72,1));It(p,eo.x,eo.y,eo.z,z0()*6,z0()*6,z0()*6,P(z0,.044,.061),Ho(z0))}}}}}}const et=(L,F,X,Y,O)=>{const n0=L===-168.46&&F===11.7&&!Ga(L,F);if(!n0&&n(L,F,.3))return;const Z=dt(Math.round(L*1009+F*1709)),K=dt(Math.round(F*1777+L*379)),p0=new e0(L+P(Z,-.14,.14),X*.49,F+P(Z,-.14,.14)),r0=L===-193.2&&F===20.6?so-.04:n0?-.02:0;q(L,r0,F,p0.x,p0.y,p0.z,.16,.11);const v0=O?6:5;for(let j0=0;j0<=v0;j0++){const _0=j0*2*Math.PI/v0+P(Z,-.25,.25),m0=j0===v0?0:Y*P(Z,.36,.52),s0=new e0(L+Math.cos(_0)*m0,X*(j0===v0?.87:P(Z,.65,.78)),F+Math.sin(_0)*m0);q(p0.x,p0.y,p0.z,s0.x,s0.y,s0.z,.084,.043);for(let g0=0;g0<6;g0++){const W0=_0+g0*2.4,E0=Y*P(Z,.11,.27),f0=s0.clone().add(new e0(E0*Math.cos(W0),Y*P(Z,-.025,.21),E0*Math.sin(W0)));q(s0.x,s0.y,s0.z,f0.x,f0.y,f0.z,.034,.012);const T0=Y*P(Z,.14,.21);R(f0.x,f0.y,f0.z,T0*.82,.84);for(let G0=0;G0<18;G0++){const $0=G0*2.4+W0,w0=(G0+.5)/9-1,I0=Math.sqrt(1-w0*w0),M0=new e0(Math.cos($0)*I0,w0*.84,Math.sin($0)*I0).multiplyScalar(T0),z0=f0.clone().addScaledVector(M0,.53),F0=f0.clone().add(M0);q(f0.x,f0.y,f0.z,F0.x,F0.y,F0.z,.011,.004);for(let nt=0;nt<Math.ceil(6+6*z);nt++){const at=F0.clone().lerp(z0,K()*.42);It(f,at.x,at.y,at.z,P(K,.55,2.25),Math.PI/2-$0+P(K,-1.35,1.35),P(K,-.75,.75),P(K,.1,.18),Bt(K,g0%3===0?2:0))}}}}G.push({x:L,z:F,r:.3}),T.push({x:L,z:F,kind:"cicada"})},St=(L,F,X,Y,O)=>{const n0=dt(Math.round(L*1009+F*1709)),Z=dt(Math.round(F*1777+L*379)),K=(m0,s0,g0,W0)=>q(m0.x,m0.y,m0.z,s0.x,s0.y,s0.z,g0,W0,A),p0=new e0(L,0,F),r0=new e0(L+O[0],X*.4,F+O[1]),v0=p0.clone().lerp(r0,.5).add(new e0(-O[0]*.12,0,-O[1]*.12));K(p0,v0,.17,.145),K(v0,r0,.145,.125);const j0=(m0,s0,g0,W0,E0)=>{const f0=Bt(Z,E0?0:2).multiplyScalar(1.4);It(i,m0.x,m0.y,m0.z,g0,s0,P(Z,-.45,.45),W0*P(Z,.85,1.25),f0)},_0=7;for(let m0=0;m0<_0;m0++){const s0=m0===_0-1,g0=m0*2*Math.PI/(_0-1)+P(n0,-.25,.25),W0=(T0,G0,$0=g0)=>new e0(r0.x+Math.cos($0)*T0*Y,G0*X,r0.z+Math.sin($0)*T0*Y),E0=W0(s0?.05:.2,P(n0,.56,.61)),f0=W0(s0?.1:P(n0,.42,.5),P(n0,.72,.8));K(r0,E0,.082,.056),K(E0,f0,.056,.032);for(let T0=0;T0<7;T0++){const G0=g0+(s0?T0*.9:(T0-3)*.23)+P(n0,-.1,.1),$0=s0?P(n0,.12,.4):T0%2?P(n0,.52,.72):P(n0,.74,.93),w0=W0($0,.97-.4*$0*$0+P(n0,-.07,.06),G0),I0=E0.clone().lerp(f0,P(n0,.45,1)),M0=I0.clone().lerp(w0,.55).add(new e0(0,.05*X,0));K(I0,M0,.024,.015),K(M0,w0,.015,.006);const z0=Math.ceil(10+8*z);for(let F0=0;F0<z0;F0++){const nt=Math.sqrt((F0+.5)/z0),at=nt<.5?I0.clone().lerp(M0,nt*2):M0.clone().lerp(w0,nt*2-1);j0(at,-Math.PI/2-G0+P(Z,-1.5,1.5)*(1.25-.6*nt),P(Z,-.55,.3)-.4*nt,1.55,F0%3===0)}}}G.push({x:L,z:F,r:.3}),T.push({x:L,z:F,kind:"cicada"})},kt=(L,F,X)=>{const Y=L+P(a,-.4,.4),O=F+P(a,-.4,.4);q(L,0,F,Y,X,O,.26,.2,I),q(Y,X-.6,O,Y,X+.15,O,.3,.34,I);const n0=26;for(let Z=0;Z<n0;Z++){const K=Z%3===0,p0=K?P(a,.35,.75):P(a,-.45,.1),r0=Z*2.399+a()*.25;It(r,Y,X+(K?.12:0),O,p0,r0,P(a,-.15,.15),(K?.75:1)*P(a,.9,1.15),Bt(a,2))}G.push({x:L,z:F,r:.35})},bt=(L,F,X)=>{q(L,0,F,L,X*.3,F,.12,.1);const Y=new ao(.06,.5,X-.7,10,6),O=Y.getAttribute("position");for(let Z=0;Z<O.count;Z++){const K=O.getY(Z)/(X-.7)+.5,p0=Math.sin(Math.min(1,(1-K)*1.25)*Math.PI*.5)*.5+.04,r0=Math.atan2(O.getZ(Z),O.getX(Z)),v0=p0*(.9+.15*Math.sin(r0*5+K*9));O.setXYZ(Z,Math.cos(r0)*v0,O.getY(Z),Math.sin(r0)*v0)}Y.computeVertexNormals(),Y.translate(L,.7+(X-.7)/2,F),w.push(Y);const n0=Math.round(1700*z);for(let Z=0;Z<n0;Z++){const K=a(),p0=.6+K*(X-.6),r0=.55*Math.sin(Math.min(1,(1-K)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,v0=a()*Math.PI*2;It(d,L+Math.cos(v0)*r0,p0,F+Math.sin(v0)*r0,P(a,-1.2,0),v0+Math.PI/2,P(a,-.5,.5),P(a,.13,.18),Bt(a,1))}},[yt,Dt]=h0(Et,-2.93,-.24);if(!n(yt,Dt,.3)){const L=dt(22031);a0([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),a0([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const F=dt(22034);for(const X of[-1,1]){const Y=X<0?-.88:.36,O=X<0?2.24:2.56;for(let n0=0;n0<5;n0++){const Z=P(L,-3.05,-2.42),K=X*(.32+n0*.29),p0=P(L,2.71,3.16),r0=a0([[-2.86,Y,O,.033],[(Z-2.86)/2,Y*.45+K*.55,O+(p0-O)*.37,.021],[Z,K,p0,.008]]),[v0,j0]=h0(Et,Z,K);D(v0,p0,j0,P(L,.26,.41),162,1,f,.155,void 0,F);const _0=r0.getPoint(.64),[m0,s0]=h0(Et,Z+.115,K+X*.09),g0=Math.max(2.45,p0-.28);q(_0.x,_0.y,_0.z,m0,g0,s0,.014,.003,A),D(m0,g0,s0,P(L,.124,.195),59,1,f,.14,void 0,F)}}}et(-149.3,37,4.6,2.6,!0),et(-147.2,42.8,4.2,2.4,!0),et(-168.46,11.7,6,3.4,!1),et(-163,15.9,5.2,3,!1);{const X=25*Math.PI/180,Y=(Z,K,p0)=>new e0(-175.35+Z*Math.cos(X)+p0*Math.sin(X),v1+K,7-Z*Math.sin(X)+p0*Math.cos(X)),O=(Z,K=!1)=>{const p0=Z.map(([$0,w0,I0])=>Y($0,w0,I0)),r0=p0.length-1,v0=24,j0=[],_0=[],m0=new e0,s0=new e0(0,1,0),g0=($0,w0,I0,M0,z0=!1)=>{const F0=new e0(1,0,0).cross(w0).normalize(),nt=w0.clone().cross(F0),at=j0.length;for(let ct=0;ct<v0;ct++){const O0=2*Math.PI*ct/v0,ht=O0+.24*M0+.09*Math.sin(3*M0);m0.copy(nt).multiplyScalar(Math.cos(O0)).addScaledVector(F0,Math.sin(O0));const pt=Math.pow(.5+.5*Math.cos(7*ht+Math.sin(3*O0)),4),Wt=Math.hypot(2.65*Math.sin(.5*(O0-1.25-.42*Math.sin(M0))),4.3*(M0-r0*.62)),Nt=.16*(1-te.smoothstep(Wt,.05,.59)),Vt=.037*Math.sin(3*ht)+.023*Math.sin(5*ht+.8),Ut=z0?I0:I0*(.935+Vt-.128*pt-Nt);if(j0.push($0.clone().addScaledVector(m0,Ut)),!at)continue;const Zt=at+ct,oe=at+(ct+1)%v0;_0.push(Zt-v0,Zt,oe,Zt-v0,oe,oe-v0)}};for(let $0=0;$0<=r0*6;$0++){const w0=$0/6,I0=Math.min(r0-1,Math.floor(w0)),M0=p0[I0].clone().lerp(p0[I0+1],w0-I0),z0=p0[I0+1].clone().sub(p0[I0]).normalize();$0===r0*6?z0.copy(s0):I0>0&&$0%6===0&&z0.add(p0[I0].clone().sub(p0[I0-1]).normalize()).normalize();const F0=te.lerp(Z[I0][3],Z[I0+1][3],w0-I0);g0(M0,z0,F0,w0)}const W0=p0[r0],E0=Z[r0][3],f0=($0,w0)=>g0(W0.clone().addScaledVector(s0,$0*E0),s0,w0*E0,r0+$0,!0);K?(f0(.45,.835),f0(.86,.49)):(f0(.38,.9),f0(.7,.71),f0(.77,.59),f0(.69,.49));const T0=new _o().setFromPoints(j0);T0.setIndex(_0),T0.computeVertexNormals(),y.push(T0);const G0=($0,w0)=>{const I0=new _o().setFromPoints($0),M0=[];for(let z0=1;z0<v0-1;z0++)M0.push(0,w0?z0:z0+1,w0?z0+1:z0);return I0.setIndex(M0),I0.computeVertexNormals(),I0};y.push(G0(j0.slice(0,v0),!0)),(K?y:y0).push(G0(j0.slice(-v0),!1))};O([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),O([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),O([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),O([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),O([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const n0=dt(122205);for(const[Z,K,p0,r0]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const v0=Y(Z,K,p0);for(let j0=0;j0<16;j0++){const _0=j0*2.4;It(f,v0.x+r0*.68*Math.cos(_0),v0.y+r0*.68,v0.z+r0*.68*Math.sin(_0),P(n0,.2,1.4),_0,0,P(n0,.07,.14),Bt(n0,2))}}G.push({x:-175.35,z:7,r:.3}),T.push({x:-175.35,z:7,kind:"cicada"})}et(-158.37,62.56,4,2.2,!0),et(-139,47,5,3,!1),et(-166.5,79.7,4.2,2.4,!0);const Lt=st();kt(-188.4,75.6,9),Lt();for(const[L,F,X]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12]])kt(L,F,X);const i0=st();kt(-190,12,10),bt(-187.5,22,9),bt(-187,18,8.5),i0(),et(-193.2,20.6,5.7,3.6,!1);for(const[L,F,X]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])bt(L,F,X);const R0=(L,F,X)=>{for(let O=0;O<34;O++){const n0=O/34,Z=.15+n0*1.15,K=new Gt(P(a,.1,.14),P(a,.2,.25),P(a,.15,.19));It(l,L,.04,F,-Z,O*2.399+a()*.2,0,X*(1.05-n0*.45)*P(a,.9,1.1),K)}G.push({x:L,z:F,r:.35*X+.2})},J0=(L,F,X=1)=>{for(let Y=0;Y<12;Y++){const O=a()*6.3,n0=P(a,.1,.6);q(L,0,F,L+Math.sin(O)*Math.sin(n0)*.5*X,Math.cos(n0)*.5*X,F+Math.cos(O)*Math.sin(n0)*.5*X,.012*X,.01*X),It(l,L+Math.sin(O)*Math.sin(n0)*.5*X,Math.cos(n0)*.5*X,F+Math.cos(O)*Math.sin(n0)*.5*X,-n0-.2,O,P(a,-.3,.3),P(a,.5,.75)*X,Bt(a,0))}for(let Y=0;Y<4;Y++){const O=L+P(a,-.25,.25),n0=P(a,.85,1.1)*X,Z=F+P(a,-.25,.25);q(L,0,F,O,n0,Z,.009*X,.005*X),It(v,O,n0,Z,0,a()*6,1.4,.06,new Gt(.8,.28,.03))}G.push({x:L,z:F,r:.4})},vt=st();kt(-169.9,11.6,5.4),vt(),kt(-169.7,28.4,4.3),J0(-178.87,26.5,2.4),J0(-178.15,26.19,2.1),J0(-172.2,28.4),R0(-178,28.1,.75);const it=st();R0(-183.1,12.5,.9),it(),R0(-169.4,12.2,.7);const zt=(L,F,X,Y,O,n0,Z=0,K=0)=>{const p0=Math.hypot(X-L,Y-F),r0=(X-L)/p0,v0=(Y-F)/p0,j0=new Oo(p0-Z,O-.08,n0-.1);if(K>0){const m0=j0.getAttribute("position");for(let s0=0;s0<m0.count;s0++)m0.getX(s0)<0&&m0.setX(s0,m0.getX(s0)+K)}j0.rotateY(-Math.atan2(v0,r0)),j0.translate((L+X-Z*r0)/2,(O-.08)/2,(F+Y-Z*v0)/2),w.push(j0);const _0=Math.round(p0*n0*260*z);for(let m0=0;m0<_0;m0++){const s0=P(a,0,p0-Z),g0=a();let W0=P(a,-.5,.5)*n0,E0=P(a,.05,O);g0<.4?E0=O+P(a,-.04,.02):W0=(g0<.7?-.5:.5)*n0+P(a,-.03,.03);const f0=s0<K?Lo([d.mats,d.cols]):void 0;It(d,L+r0*s0-v0*W0,E0,F+v0*s0+r0*W0,P(a,-1.5,1.5),a()*6.3,P(a,-1,1),.07*P(a,.8,1.2),Bt(a,1)),f0==null||f0()}for(let m0=.3;m0<p0-Z;m0+=.6)G.push({x:L+r0*m0,z:F+v0*m0,r:n0*.5+.05})};for(const[L,F,X]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const Y=L<=.2?st(!0):void 0,O=L===3.1?4.75-L:0;zt(...h0(Qt,L,1.23),...h0(Qt,F,1.23),X,.59,0,O);for(let n0=L+.28;n0<F;n0+=.47){const[Z,K]=h0(Qt,n0,1.11),p0=n0<L+O?st(!0):void 0;D(Z,X-.1,K,.24,95,0,f,.072,{col:()=>new Gt(.36,.45,.84),frac:.24,sc:v,size:.043}),p0==null||p0()}Y==null||Y()}{const L=dt(22862540),F=new Oo(2,2,2,27,9,6).toNonIndexed(),X=F.getAttribute("position");for(let G0=0;G0<X.count;G0++){const $0=X.getX(G0),w0=X.getY(G0),I0=X.getZ(G0),M0=te.smoothstep(w0,.35,1),z0=1-te.smoothstep($0,-1,-.74),F0=1.63+1.49*$0+z0*(.093*I0*I0+.06*M0),nt=te.smoothstep(F0,2.02,3.1),at=1.29-.15*z0+.044*Math.sin(F0*5+I0)+.024*Math.cos(13*F0-I0)-.047*I0*I0,ct=te.lerp(at,1.46,nt),O0=w0===-1?-.01:.24+(ct-.24)*(.5+.5*w0),ht=te.clamp(.235+.2*F0,.425,.835),pt=1-te.smoothstep(O0-ht,.03,.35),Wt=1.284+I0*(.235-.042*M0-.046*z0)+.013*Math.sin(9*F0+w0),Nt=te.lerp(Wt,1.23+.245*I0,nt),Vt=te.lerp(Nt,.984+.009*Math.sin(13*F0),pt*Math.max(0,-I0)),[Ut,Zt]=h0(Qt,F0,Vt);X.setXYZ(G0,Ut,O0,Zt)}F.computeVertexNormals(),w.push(F);const Y=new e0,O=new e0,n0=new e0,Z=new e0,K=new e0,p0=new e0,r0=new e0,v0=new to,j0=new e0,_0=new e0,m0=dt(25402286),s0=dt(22862541),g0=new vn(Y,O,n0);for(let G0=0;G0<X.count;G0+=3){Y.fromBufferAttribute(X,G0),O.fromBufferAttribute(X,G0+1),n0.fromBufferAttribute(X,G0+2),g0.getNormal(Z);const $0=-Z.x*Qt.cx-Z.z*Qt.cz,w0=-Z.x*Qt.ax-Z.z*Qt.az,I0=Math.max(.08,$0,w0*1.52,Z.y*.55),M0=Math.floor(685*Math.sqrt(z)*g0.getArea()*I0+L());for(let z0=0;z0<M0;z0++){r0.lerpVectors(Y,O,L()).lerp(n0,1-Math.sqrt(L()));const[F0,nt]=_t(Qt,r0.x,r0.z);if(r0.y<Math.min(.87,Math.max(.45,.26+.2*F0)))continue;p0.set(0,1,0),Math.abs(Z.y)>.94&&p0.set(1,0,0),p0.cross(Z).normalize().applyAxisAngle(Z,m0()*Math.PI);const at=te.smoothstep(r0.y,.58,1.37),ct=te.smoothstep(F0,2.16,3.1),O0=te.smoothstep(F0,.31,2.95)*(.36+.64*at),ht=Bt(m0,m0()<.26+.55*O0?2:1).multiplyScalar((P(m0,.86,1.51)+.28*at)*(1+.19*O0));ht.r*=1+.28*at+.21*O0,ht.b*=1-.14*at-.17*O0;for(const pt of[-1,1]){K.copy(p0).multiplyScalar(pt).addScaledVector(Z,P(m0,.27,.83)),K.y+=P(m0,-.21,.16)+.25*at,K.normalize(),j0.crossVectors(K,Z).normalize().applyAxisAngle(K,P(m0,-.62,.62)),v0.makeBasis(j0,K,_0.crossVectors(j0,K));const Wt=.89*(nt-.921);v0.scale(_0.setScalar(Math.min(Wt,P(m0,.049-.01*ct,.09-.025*ct)))).setPosition(r0),d.add(v0,ht.clone().multiplyScalar(P(m0,.79,1.18)))}if(r0.y>1.01&&nt<1.26&&s0()<.031){const pt=new Gt(.35,.48,.91).multiplyScalar(P(s0,.81,1.13));for(let Wt=0;Wt<4;Wt++)It(v,r0.x,r0.y,r0.z,s0()*6,Wt*2.4,s0()*6,P(s0,.024,.043),pt)}}}const W0=new Oo(2,2,2,20,9,5).toNonIndexed(),E0=W0.getAttribute("position");for(let G0=0;G0<E0.count;G0++){const $0=E0.getX(G0),w0=E0.getY(G0),I0=E0.getZ(G0),M0=4.033+.941*$0,z0=te.smoothstep(M0,3.1,3.44),F0=te.smoothstep(M0,3.77,4.38),nt=F0*Math.sin(Math.PI*te.clamp((M0-3.77)/1.31,0,1)),at=I0*I0*te.smoothstep(w0,.48,1),O0=.588+(1.46+z0*(.029+.019*Math.sin(M0*9+I0)-.043*at)+nt*(.21-.109*at+.016*Math.cos(21*M0))-.588)*(.5+.5*w0),ht=te.smoothstep(O0,.845,1.22),Wt=1.23+(.245+z0*(.009*Math.sin(M0*11+w0)-.046*at)+nt*(.02-.08*w0*w0))*I0+z0*(.042-.018*F0)*(1-ht),[Nt,Vt]=h0(Qt,M0,Wt);E0.setXYZ(G0,Nt,O0,Vt)}W0.computeVertexNormals(),w.push(W0);const f0=dt(22862544),T0=dt(22862555);for(let G0=0;G0<E0.count;G0+=3){g0.setFromAttributeAndIndices(E0,G0,G0+1,G0+2),g0.getNormal(Z);const $0=-Z.x*Qt.cx-Z.z*Qt.cz,w0=Math.max(0,$0,Z.y*.36),I0=Math.floor(1990*Math.sqrt(z)*g0.getArea()*w0+f0());for(let M0=0;M0<I0;M0++){r0.lerpVectors(Y,O,f0()).lerp(n0,1-Math.sqrt(f0()));const[z0,F0]=_t(Qt,r0.x,r0.z);if(r0.y<.865)continue;const nt=te.smoothstep(z0,3.82,4.49),at=P(f0,.042,.067)+nt*P(f0,.009,.032),ct=Math.min(at,.88*(5.02-z0),.88*(F0-.922));if(ct<.029)continue;p0.set(0,1,0),Math.abs(Z.y)>.94&&p0.set(1,0,0),p0.cross(Z).normalize().applyAxisAngle(Z,f0()*6.28),K.copy(p0).addScaledVector(Z,P(f0,.36,1.12)),K.y+=P(f0,-.17,.56),K.normalize(),j0.crossVectors(K,Z).normalize().applyAxisAngle(K,P(f0,-.58,.58)),v0.makeBasis(j0,K,_0.crossVectors(j0,K)),v0.scale(_0.setScalar(ct)).setPosition(r0);const O0=te.smoothstep(r0.y,.86,1.45),ht=te.smoothstep(z0+.055*Math.sin(18*r0.y),4.13,4.97),pt=Bt(f0,f0()<.81-.19*nt?2:0);pt.r*=1.31+.19*O0-.09*nt,pt.b*=.78-.09*O0+.12*nt,pt.multiplyScalar((P(f0,.94,1.82)+O0*.42)*(.8+.2*O0)*(1-.35*ht)),d.add(v0,pt),$0>.55&&T0()<nt*(.13+.32*ht)*O0&&(K.applyAxisAngle(Z,P(T0,1.45,3.17)),j0.crossVectors(K,Z).normalize(),v0.makeBasis(j0,K,_0.crossVectors(j0,K)),v0.scale(_0.setScalar(ct*P(T0,.72,.98))).setPosition(r0),d.add(v0,pt.multiplyScalar(P(T0,1.15,1.45))))}}}for(const L of[-1,1]){const F=h0(He,-.3,L*1.6),X=h0(He,-3.7,L*1.6);zt(...F,...X,L>0?1.1:.74,.68)}zt(ee.x0+.6,ee.z1-.55,ee.x1-2.2,ee.z1-.55,.85,.7);const we=st();zt(ee.x0+.5,ee.z0+.8,ee.x0+.5,ee.z1-2.6,.95,.7),we();const ce=st();zt(ee.x0+1.2,ee.z0+.5,ee.x1-3,ee.z0+.5,.8,.6),ce();const se=(L,F,X)=>{const{point:Y,rise:O,dx:n0,dz:Z}=Tn[L],{inset:K,depth:p0=.7,height:r0=.9}=fa,v0=X-F,j0=2.31*L,_0=T0=>{const G0=T0+j0;return r0+.047*Math.sin(4.1*G0)+.039*Math.sin(7.6*G0+j0)+.024*Math.sin(15.1*G0)+(L>=4?.047:0)},m0=(T0,G0)=>p0*.41+Math.sin(Math.PI*G0)*(.072+.044*Math.sin(5.1*T0+j0)+.021*Math.cos(12*T0+3*G0))-.072*G0**6,s0=new Oo(v0,1,1,Math.ceil(v0/.14),5,4),g0=s0.getAttribute("position");for(let T0=0;T0<g0.count;T0++){const G0=g0.getX(T0)+v0/2+F,$0=g0.getY(T0)+.5,w0=g0.getZ(T0)*2,I0=w0>0?m0(G0,$0):p0*.41-.039*$0**5;g0.setY(T0,$0*(_0(G0)-.044-.072*w0**4)),g0.setZ(T0,w0*I0)}s0.computeVertexNormals(),s0.rotateY(-Math.atan2(Z,n0));const[W0,E0]=Y((F+X)/2,K);w.push(s0.translate(W0,O,E0));const f0=dt(2206e3+L);for(let T0=0;T0<v0*650*z;T0++){const G0=P(f0,F,X),$0=f0(),w0=$0<.32,I0=w0?1:P(f0,.14,.98),M0=w0?P(f0,-1,1):$0<.86?1:-1,z0=M0*(M0>0?m0(G0,I0):p0*.41-.039*I0**5),[F0,nt]=Y(G0,K-z0-P(f0,-.012,.049)),at=I0*(_0(G0)-.072*M0**4)+P(f0,-.032,.021),ct=.5+.3*Math.sin(3.8*G0+j0)+.2*Math.sin(10.9*G0+j0),O0=Bt(f0,f0()<.13+.52*ct?2:1);O0.r*=1.23+.32*ct,O0.g*=.68+.21*ct,O0.multiplyScalar((.54+.68*I0)*(.68+.69*ct)),It(d,F0,O+at,nt,f0()*6,T0*2.4,f0()*6,P(f0,.064,.11),O0)}};for(const[L,F]of[[C3,f2],[fa,Tn]]){const X=F===Tn,Y=dt(X?22062204:22052204),{inset:O,depth:n0=.7,height:Z=.9}=L;for(const K of L.edges){const{solid:p0,len:r0,dx:v0,dz:j0,rise:_0,point:m0}=F[K];for(const[s0,g0]of p0){const W0=s0+(X&&K===4?.48:s0>0?.12:K===0?.15:-.08),E0=g0-(X?K===2?.48:K===8?.84:-.08:g0<r0||K===1?.12:K===6?.15:-.08);if(X){se(K,W0,E0);continue}const[f0,T0]=m0((W0+E0)/2,O),G0=new Oo(E0-W0,Z-.075,n0-.12);G0.rotateY(-Math.atan2(j0,v0)),w.push(G0.translate(f0,_0+(Z-.075)/2,T0));for(let $0=0;$0<(E0-W0)*650*z;$0++){const w0=P(Y,W0,E0),I0=Y(),M0=Z+.025*Math.sin(w0*6)+.013*Math.sin(w0*11),z0=I0<.38?M0+P(Y,-.036,.02):P(Y,.09,M0),F0=I0<.38?P(Y,-.5,.5):I0<.82?-.46:.46,[nt,at]=m0(w0,O+n0*F0+P(Y,-.025,.025)),ct=Bt(Y,Y()<.22?2:1).multiplyScalar(.64+.52*z0);It(d,nt,_0+z0,at,Y()*6,$0*2.4,Y()*6,P(Y,.052,.092),ct)}}}}{const L=20*Math.PI/180,F=Math.cos(L),X=Math.sin(L),Y=Math.round(9e3*z);for(let O=0;O<Y;O++){const n0=P(a,ee.x0+.9,ee.x1-.3),Z=P(a,ee.z0+.9,ee.z1-1);if(Ga(n0,Z))continue;const K=new Gt(P(a,.05,.1),P(a,.12,.2),P(a,.025,.045)),p0=P(a,-.35,.35),r0=a()*6.3,v0=P(a,-.3,.3),j0=P(a,.06,.11),_0=n0+169.65,m0=Z-18.1;if(Math.abs(F*_0-X*m0)<.59+.06&&Math.abs(X*_0+F*m0)<.42+.06)continue;const s0=te.smoothstep(Math.hypot(n0+169,Z-20),1.6,3.4);It(m,n0,0,Z,p0,r0,v0,j0*(.36+.64*s0),K)}}for(const L of Er.trees.slice(1)){const[F,X]=L.point;q(F,0,X,F,L.trunk+.54,X,.065,.04),D(F,L.trunk+L.crownHeight/2,X,L.crown/2,960,1,f,.076),G.push({x:F,z:X,r:.15})}for(const L of Kn.cypresses)bt(L.at[0],L.at[1],L.height);for(const L of Ts.planters){const F=L.id===Kn.lamp.bed?st(!0):void 0,X=(L.o[0]+L.o[1])/2;zt(...h0($e,L.s[0],X),...h0($e,L.s[1],X),L.planting.height,.34);for(let Y=L.s[0]+.2;Y<L.s[1];Y+=.37){const[O,n0]=h0($e,Y,X),Z=L.id==="elena-south-east-bed-mouth"&&Y<1.8,K=P(K0,1.14,1.38);D(O,Z?K-.075:K,n0,Z?.159:.245,126,0,f,.068,{col:()=>new Gt(.85,.15,.025),frac:.12,sc:v,size:.044})}F==null||F()}{const L=dt(23302358),F=dt(23302367),X=new Oo(2,2,2,32,10,4).toNonIndexed(),Y=X.getAttribute("position");for(let M0=0;M0<Y.count;M0++){const z0=Y.getX(M0),F0=Y.getY(M0),nt=Y.getZ(M0),at=1-te.smoothstep(z0,-1,-.72),ct=te.smoothstep(F0,.38,1),O0=3.51+1.64*z0+at*.07*nt*nt-.035*(1-at)*ct,pt=.097+(1.28-.94*at+.042*Math.cos(6*O0+nt)+.026*Math.sin(15*O0)-.042*nt*nt-.097)*(.5+.5*F0),Wt=te.smoothstep(pt,.16,.39),Nt=.012*Math.sin(11*O0+5*F0),Vt=-1.125+.072*nt+Wt*(.041-.014*ct+Nt+nt*(.047-.021*ct-.021*at)),[Ut,Zt]=h0($e,O0,Vt);Y.setXYZ(M0,Ut,pt,Zt)}X.computeVertexNormals(),w.push(X);const O=new vn,n0=new e0,Z=new e0;for(let M0=0;M0<Y.count;M0+=3){O.setFromAttributeAndIndices(Y,M0,M0+1,M0+2),O.getNormal(n0);const z0=n0.x*$e.cx+n0.z*$e.cz,F0=Math.max(z0,Math.abs(n0.x*$e.ax+n0.z*$e.az),n0.y,0),nt=Math.floor(O.getArea()*F0*2130*Math.sqrt(z)+L());for(let at=0;at<nt;at++){Z.lerpVectors(O.a,O.b,L()).lerp(O.c,1-Math.sqrt(L()));const[,ct]=_t($e,Z.x,Z.z),O0=Math.min(P(L,.052,.085),.87*(ct+1.222),.87*(Z.y-.153));if(O0<.036)continue;const ht=Bt(L,L()<.24?2:0).multiplyScalar(P(L,.86,1.53)+.32*Z.y);if(It(d,Z.x,Z.y,Z.z,P(L,.34,2.57),L()*6.28,L()*6.28,O0,ht),Z.y>1.13&&z0>.2&&F()<.012)for(let pt=0;pt<4;pt++)It(v,Z.x,Z.y,Z.z,F()*6,pt*2.4,F()*6,.036,new Gt(.87,.081,.018))}}const K=dt(23302196),p0=Kn.lamp,r0=l.geo.getAttribute("position");for(const[M0,z0,F0]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let nt=0;nt<46;nt++){const[at,ct]=h0($e,M0+P(K,-.036,.036),z0+P(K,-.018,.018)),O0=P(K,.54,1.18)*F0;n1.set(-P(K,.16,1.08),2.4*nt,P(K,-.3,.3),"YXZ"),gs.compose(U1.set(at,.104,ct),o1.setFromEuler(n1),ws.setScalar(O0));let ht=!0;for(let pt=0;pt<r0.count;pt++){Z.fromBufferAttribute(r0,pt).applyMatrix4(gs);const[Wt,Nt]=_t($e,Z.x,Z.z),Vt=.094*O0*Math.abs(r0.getY(pt));if(Nt-Vt<-1.239||Nt+Vt>-.856||Math.hypot(Wt-p0.s,Nt-p0.o)<.096+Vt||Z.y-Vt<.168&&(Wt-Vt<.982||Nt-Vt<-1.218||Nt+Vt>-1.032)){ht=!1;break}}ht&&l.add(gs,Bt(K,2).multiplyScalar(P(K,.71,1.85)))}const v0=dt(2265067);for(let M0=0;M0<24;M0++){const[z0,F0]=h0($e,1.143+P(v0,-.012,.012),-1.541+P(v0,-.012,.012)),nt=P(v0,.19,1.03);It(l,z0,-.001,F0,-nt,.55+P(v0,-.23,.305),P(v0,-.09,.09),P(v0,.073,.114)+.033*nt,Bt(v0,2).multiplyScalar(P(v0,.82,1.68)))}const j0=(M0,z0,F0)=>{const[nt,at]=h0($e,M0,z0);return new e0(nt,F0,at)},_0=dt(22872330),m0=new e0,s0=(M0,z0,F0,nt)=>q(M0.x,M0.y,M0.z,z0.x,z0.y,z0.z,F0,nt),g0=[1.848,-1.073,1.288];let W0=j0(1.88,-1.146,.096);for(const[M0,z0,F0,nt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...g0,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const at=j0(M0,z0,F0);s0(W0,at,.015,.011),W0=at;for(let ct=0;ct<4;ct++){const O0=M0-nt*(1-.45*ct),ht=ct===0?-.963:P(_0,-1.09,-.976),pt=j0(O0,ht,F0+P(_0,-.075,.156));s0(at,pt,.007,.003);for(let Wt=0;Wt<Math.round(48*z);Wt++)m0.lerpVectors(at,pt,_0()),It(f,m0.x,m0.y,m0.z,_0()*3,2.4*Wt,_0()*6,P(_0,.038,.081),Bt(_0).multiplyScalar(P(_0,.92,1.64)));if(ct===0&&(F0<.4||F0>1.2))for(let Wt=0;Wt<9;Wt++)m0.lerpVectors(at,pt,P(_0,.7,1)),It(v,m0.x,m0.y,m0.z,2.4*Wt,_0()*6,_0()*6,P(_0,.023,.043),new Gt(.92,P(_0,.035,.14),.012))}}const E0=dt(22872358),f0=(M0,z0,F0,nt=1)=>{const at=new e0,ct=new e0,O0=new e0,ht=new e0,pt=new e0,Wt=new to;let Nt=E0()*Math.PI;for(const[Vt,Ut,Zt]of z0){const oe=j0(Vt,Ut,Zt);s0(M0,oe,F0,.76*F0),F0*=.76,at.subVectors(oe,M0).normalize();const le=.011/(z*M0.distanceTo(oe));for(let ue=le*E0();ue<1;ue+=le*P(E0,.49,1.69)){m0.lerpVectors(M0,oe,ue),Nt+=P(E0,.88,2.18),ct.set(0,1,0),Math.abs(at.y)>.93&&ct.set(1,0,0),ct.cross(at).normalize().applyAxisAngle(at,Nt);const Re=nt*P(E0,.039,.067)*(.83+Math.min(.25,55*F0));for(const je of[-1,1]){O0.copy(ct).multiplyScalar(je).applyAxisAngle(at,P(E0,-.35,.35)),O0.addScaledVector(at,P(E0,.16,.85)),O0.y+=P(E0,-.24,.42),O0.normalize(),ht.crossVectors(O0,at).normalize().applyAxisAngle(O0,P(E0,-.89,.89)),Wt.makeBasis(ht,O0,pt.crossVectors(ht,O0)),Wt.scale(pt.setScalar(Re*P(E0,.72,1.07))).setPosition(m0);const eo=Bt(E0,E0()<.3?2:0).multiplyScalar(P(E0,.79,1.53));f.add(Wt,eo)}}M0=oe}return M0},T0=f0(j0(...g0),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),G0=f0(T0,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),$0=f0(T0,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);f0(G0,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),f0(G0,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const w0=f0(j0(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),I0=f0(w0,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);f0(w0,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),f0(w0,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),f0(I0,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),f0(I0,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),f0(I0,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),f0($0,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),f0($0,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const L of Va){const[F,X,Y,O]=L;for(let n0=0;n0<3800*z;n0++){const Z=a(),K=a(),p0=g0=>(1-K)*(F[g0]+(X[g0]-F[g0])*Z)+K*(O[g0]+(Y[g0]-O[g0])*Z),r0=p0(0),v0=p0(1),j0=P(a,-.38,.38),_0=a()*6.28,m0=P(a,.035,.076),s0=Bt(a,2);Math.hypot(r0+154.68,v0-61.42)<.445||It(m,r0,.098,v0,j0,_0,0,m0,s0)}}{const L=dt(23422539);for(let F=0;F<3;F++){const X=F*2.4;for(let Y=0;Y<5;Y++){const O=X+P(L,-.35,.39),n0=.094+.016*Y+P(L,-.007,.007),Z=new en(1,0);Z.scale(P(L,.013,.027),P(L,.007,.014),P(L,.021,.043)),Z.rotateY(O+P(L,-.82,.82)),Z.translate(wt+n0*Math.sin(O),.095,ot+n0*Math.cos(O)),b.push(Z)}}for(let F=0;F<37;F++){const X=L()*Math.PI*2,Y=P(L,.137,.257),O=wt+Y*Math.sin(X),n0=ot+Y*Math.cos(X),Z=L()<.39,K=Math.floor(P(L,3,8));for(let p0=0;p0<K;p0++){const r0=Z?new Gt(.29,.19,.058):Bt(L,2),v0=P(L,.022,.047);n1.set(P(L,.43,1.26),X+p0*2.4,P(L,-.21,.21),"YXZ"),U1.set(O+P(L,-.009,.009),.097,n0+P(L,-.009,.009)),ws.set(v0*P(L,1.55,2.65),v0,v0),m.add(gs.compose(U1,o1.setFromEuler(n1),ws),r0.multiplyScalar(P(L,.61,1.32)))}}}for(const L of[-1,1]){const[F,X]=h0(Ie,-1.55,L*1.34);for(let n0=0;n0<24;n0++)It(u,F,ae+.08,X,-P(K0,.14,.83),n0*2.4,0,P(K0,.65,1.42),Bt(K0,0));const[Y,O]=h0(Ie,qo-1.65,L*.83);g.obox(Y,O,1,0,.013,.013,2.82,3.46),D(Y,2.78,O,.36,325,1,f,.075);for(let n0=0;n0<6;n0++){const Z=n0*2.39;for(let K=0;K<11;K++)It(f,Y+Math.cos(Z)*.22,2.73-K*.05,O+Math.sin(Z)*.22,2.1,Z+K,0,.135,Bt(K0,0))}}kt(-122.57,81.95,7.1),et(-138.07,82.45,4.3,2.2,!0),et(-142.07,86.45,5.7,3.4,!1),et(-139.07,98.45,5.5,2.6,!1);for(const[L,F]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])J0(L,F,2.6);zt(-137.88,92.2,-134.84,98.71,1.44,.8);for(let L=0;L<32;L++){const F=L/32,X=-138.39+F*3.68,Y=90.36+F*8.22;D(X,P(K0,1.27,1.48),Y,P(K0,.21,.32),90,1,f,.085,{col:()=>new Gt(.71,.024,.04),frac:.085,sc:v,size:.057})}zt(-134.96,98.59,-136.61,99.59,1.42,.66);for(let L=0;L<9;L++)D(-134.95-L*.2,1.37,98.66+L*.12,.235,80,1,f,.08,{col:()=>new Gt(.71,.024,.04),frac:.09,sc:v,size:.055});const Ft=st();zt(-135.95,83.3,-125,82.1,1.15,.65),zt(-124.9,82.1,-118.3,83.5,1.14,.69),Ft(),zt(-118.2,86.22,-117.1,93.57,1.04,.85);const Jt=st();zt(-118.6,94.7,-127.7,100.67,.87,.62,.74),Jt();for(const[L,F]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])J0(L,F,2.38);const me=st();et(-112.4,84.9,5.7,3.3,!1),kt(-111.8,89.3,8.7),bt(-115.2,86.8,5.4),me();const de=dt(23612202);for(const L of[-1,1]){const F=(Z,K,p0)=>{const[r0,v0]=h0(Et,Je.a0+Z,L*K);return[r0,Tt+p0,v0]},X=F(.58,1.18,0),Y=F(.26,1.09,1.19),O=F(.205,.99,2.28);q(...X,...Y,.031,.019),q(...Y,...O,.019,.013);const n0=L>0?6:3;for(let Z=0;Z<n0;Z++){const K=.24+.77*Z/(n0-1),p0=L>0&&(Z===2||Z===4||Z===5),r0=F(.095,K+.08,2.47+de()*.055),v0=F(-.21,K,p0?2.74+de()*.26:2.45+de()*.12);q(...O,...r0,.01,.007),q(...r0,...v0,.007,.004);const j0=F(-.25,K-.08,v0[1]-Tt-.16);q(...v0,...j0,.004,.002);for(const[_0,m0]of[[r0,v0],[v0,j0]])for(let s0=0;s0<29*z;s0++){const g0=de(),W0=_0[0]+g0*(m0[0]-_0[0]),E0=_0[1]+g0*(m0[1]-_0[1]),f0=_0[2]+g0*(m0[2]-_0[2]);It(f,W0,E0,f0,de()*3,s0*2.4,de()*6,P(de,.064,.125),Bt(de,1).multiplyScalar(P(de,.78,1.68))),p0&&s0%4===0&&It(p,W0,E0,f0,de()*6,de()*6,de()*6,.078,Ho(de))}}}const ye=dt(2361),Ge=(L,F,X=.065)=>{const[Y,O]=h0(Et,Je.a1-X,L);return[Y,Tt+F,O]},Pe=Ge(-.74,.65),wo=Ge(-.49,1.06);q(...Ge(-1.09,0,.2),...Pe,.026,.018),q(...Pe,...wo,.018,.012);for(const L of[-.96,-.69,-.38,-.16,.31,.72,.94]){const F=Ge(L*.78-.13,P(ye,1.43,1.89)),X=Ge(L,P(ye,1.94,2.24),.1);q(...wo,...F,.008,.005),q(...F,...X,.005,.002);for(let Y=0;Y<42*z;Y++){const O=ye(),n0=F[0]+O*(X[0]-F[0]),Z=F[1]+O*(X[1]-F[1]),K=F[2]+O*(X[2]-F[2]);It(f,n0,Z,K,ye()*3,Y*2.4,ye()*6,P(ye,.055,.098),Bt(ye,1))}}const Xe=(L,F,X,Y,O,n0,Z)=>{const K=F<0||L<0,p0=K?.138:.385,r0=dt(Z),v0=new en(1,3),j0=v0.getAttribute("position"),_0=W0=>Math.sign(W0)*Math.pow(Math.abs(W0),K?.47:.86),m0=p0+O*.42;for(let W0=0;W0<j0.count;W0++){const E0=j0.getX(W0),f0=j0.getY(W0),T0=j0.getZ(W0),G0=Math.sin(8*E0+4*f0+12*T0+Z),$0=F+Y*_0(T0),[w0,I0]=h0(P0,-L+X*_0(E0)+.0101*$0,$0);j0.setXYZ(W0,w0,m0+O*_0(f0)*(.58+.045*G0),I0)}v0.computeVertexNormals(),w.push(v0);const s0=new e0,g0=new e0;for(let W0=0;W0<n0*z;W0++){const E0=3*Math.floor(r0()*j0.count/3);if(s0.fromBufferAttribute(j0,E0).lerp(g0.fromBufferAttribute(j0,E0+1),r0()),s0.lerp(g0.fromBufferAttribute(j0,E0+2),1-Math.sqrt(r0())),s0.y<(K?.198:p0+.004))continue;const f0=te.smoothstep(s0.y,m0,p0+O),T0=Bt(r0,1).multiplyScalar(P(r0,.65,1.28)+.46*f0);K||T0.multiplyScalar(.68),T0.r*=1.18+.3*f0,It(d,s0.x,s0.y,s0.z,P(r0,.25,1.82),W0*2.4,r0()*6.28,P(r0,.036,K?.063:.074),T0)}};Xe(1.128,-1.347,.162,.382,.235,2950,28001),Xe(1.38,-1.128,.205,.161,.224,1820,28002),Xe(1.17,1.27,.16,.22,.13,400,29671),Xe(1.46,1.55,.21,.18,.16,460,29672),Xe(1.23,1.91,.19,.22,.19,510,29673);for(const[L,[F,X,Y,O]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Xe(-1.15,F,Y,X,O,610,21970+L);const Fe=dt(2197),Ze=dt(2799),cn=[],Qo=(L,F,X)=>{const[Y,O]=h0(P0,L+.0101*F,F);return new e0(Y,X,O)},Sn=(L,F,X)=>{q(L.x,L.y,L.z,F.x,F.y,F.z,X?.005:.009,.002,X?y:cn);const Y=new e0,O=Math.round((X?16:24)*z);for(let n0=0;n0<O;n0++){Y.lerpVectors(L,F,.09+.91*(n0+1)/O);const Z=X?P(Ze,.22,1.44):P(Ze,1.32,2.68),K=X?P(Ze,.031,.068):P(Ze,.075,.148),p0=Bt(Ze,1).multiplyScalar(P(Ze,.54,1.26));X?p0.multiply(new Gt(1.74,1.11,1.44)):p0.multiply(new Gt(1.48,1.23,1.06)),It(X?d:f,Y.x,Y.y,Y.z,Z,2.4*n0,Ze()*6.28,K,p0)}};for(let L=0;L<28;L++){const F=-1.53+L*.112,X=Qo(1.15,F,.115),Y=Qo(P(Fe,1.1,1.19),F,P(Fe,.19,.28));q(X.x,X.y,X.z,Y.x,Y.y,Y.z,.014,.009);for(let O=0;O<6;O++){const n0=Qo(P(Fe,1.01,1.3),F+P(Fe,-.096,.096),P(Fe,.34,.43)+.027*Math.cos(L*.45));Sn(Y,n0,!0)}}const rn=L=>a0(L.map(([F,X,Y,O])=>{const n0=Qo(F,X,Y),[Z,K]=_t(Et,n0.x,n0.z);return[Z,K,Y,O]}),cn),G2=[rn([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),rn([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];rn([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),rn([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),rn([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),rn([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const g1=dt(21972799);for(const[L,F]of G2.entries()){const X=L===0?11:31;for(let Y=0;Y<X;Y++){const O=F.getPointAt((L===0?.59:.38)+(L===0?.41:.62)*Y/(X-1)),[n0,Z]=_t(P0,O.x,O.z),K=Qo(P(Fe,1.38,1.66),Z+P(Fe,-.13,.13),O.y+P(Fe,-.33,.26));Sn(O,K,!1);const p0=O.clone().lerp(K,.64);Sn(p0,Qo(n0-.0101*Z-.12,Z+P(Fe,-.16,.16),K.y+.14),!1);const r0=2+Math.floor(4*g1());for(let v0=0;v0<r0;v0++){const j0=O.clone().lerp(K,P(g1,.22,.98)),_0=Qo(P(g1,1.26,1.62),Z+P(g1,-.12,.12),j0.y+P(g1,-.23,.09));Sn(j0,_0,!1)}}}{const L=za.walls.find(m0=>m0.id===Kn.sign.wall),[F,X]=L.points,Y=ne(F,[X[0]-F[0],X[1]-F[1]]),O=(m0,s0,g0)=>{const[W0,E0]=h0(Y,m0,-L.thickness/2-g0);return new e0(W0,s0,E0)},n0=dt(23422286),Z=dt(22862342),K=(m0,s0,g0,W0,E0)=>{q(m0.x,m0.y,m0.z,s0.x,s0.y,s0.z,g0,W0);const f0=new e0;for(let T0=0;T0<Math.round(E0*z);T0++){f0.lerpVectors(m0,s0,n0());const G0=Bt(n0,1).multiplyScalar(P(n0,.85,1.72));It(f,f0.x,f0.y,f0.z,P(n0,.44,2.62),T0*2.4,P(n0,-.8,.8),P(n0,.041,.083),G0)}},p0=O(1.76,.064,.29),r0=O(1.65,.52,.139),v0=O(1.71,.93,.115),j0=O(1.44,1.34,.136);K(p0,r0,.026,.019,8),K(r0,v0,.019,.014,16),K(v0,j0,.014,.009,25);const _0=[[j0,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[j0,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[v0,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[r0,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[m0,s0]of _0){let g0=m0;for(const[W0,[E0,f0]]of s0.entries()){const T0=O(E0,f0,P(n0,.11,.195));K(g0,T0,.009-.0014*W0,.006-.001*W0,W0===0?19:10);const G0=O(E0+.04,f0+P(n0,-.07,.054),P(n0,.2,.26));K(T0,G0,.003,.001,12);const $0=f0>1?5:3;for(let w0=0;w0<$0;w0++){const I0=g0.clone().lerp(T0,(w0+.5)/$0),[M0]=_t(Y,I0.x,I0.z),z0=O(M0+P(Z,-.035,.075),Math.min(1.51,I0.y+P(Z,-.108,.072)),P(Z,.206,.312));K(I0,z0,.003,.001,29)}g0=T0}}for(let m0=0;m0<52;m0++){const s0=O(P(n0,1.42,1.95),.07,P(n0,.255,.36)),g0=O(P(n0,1.16,2.17),P(n0,.24,.56),P(n0,.15,.56));K(s0,g0,.007,.002,23)}}{const L=dt(228719),F=dt(228759),X=new en(1,2),Y=X.getAttribute("position"),O=m0=>Math.sign(m0)*Math.pow(Math.abs(m0),.65);for(let m0=0;m0<Y.count;m0++){const s0=O(Y.getX(m0)),g0=O(Y.getY(m0)),W0=O(Y.getZ(m0)),[E0,f0]=h0(H0,-1.014+.29*s0,-.952+.052*W0),T0=.348-.045*s0+.014*Math.sin(7*s0+3*W0);Y.setXYZ(m0,E0,.052+(.5+.5*g0)*(T0-.052),f0)}X.computeVertexNormals(),w.push(X);for(const[m0,s0]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let g0=0;g0<9;g0++){const[W0,E0]=h0(H0,m0+P(L,-.021,.021),P(L,-.974,-.935)),f0=g0%3-1,[T0,G0]=h0(H0,m0+P(L,-.038,.043),-.948+f0*.047+P(L,-.013,.013)),$0=s0+P(L,-.032,.023)-.022*Math.abs(f0);q(W0,0,E0,T0,$0,G0,.003,.001);for(let w0=0;w0<3;w0++)It(f,T0,$0,G0,P(L,.46,1.37),g0*1.84+w0*2.14,P(L,-.49,.49),P(L,.029,.048),Bt(L,2))}const n0=new vn,Z=new e0,K=new e0,p0=new e0,r0=new e0,v0=new e0,j0=new to,_0=dt(228764);for(let m0=0;m0<Y.count;m0+=3){n0.setFromAttributeAndIndices(Y,m0,m0+1,m0+2).getNormal(K);const s0=-K.x*H0.cx-K.z*H0.cz,g0=K.x*H0.ax+K.z*H0.az,W0=Math.max(.09,s0,-g0,.87*K.y),E0=Math.floor(5400*Math.sqrt(z)*n0.getArea()*W0+F());for(let f0=0;f0<E0;f0++){Z.lerpVectors(n0.a,n0.b,F()).lerp(n0.c,1-Math.sqrt(F()));const T0=Z.y<.177;if(T0&&(Z.y<.074||s0<.15))continue;const G0=T0?_0:F;p0.set(0,1,0),Math.abs(K.y)>.95&&p0.set(1,0,0),p0.cross(K).normalize().applyAxisAngle(K,G0()*6.28).addScaledVector(K,P(G0,.29,.96)).normalize(),r0.crossVectors(p0,K).normalize().applyAxisAngle(p0,P(G0,-.64,.64)),j0.makeBasis(r0,p0,v0.crossVectors(r0,p0));const[$0,w0]=_t(H0,Z.x,Z.z),I0=Math.min(P(G0,.037,.059),.88*($0+1.356),.88*(-.818-w0)),M0=Bt(G0,2).multiplyScalar(P(G0,.65,1.31)+.48*te.smoothstep(Z.y,.21,.39));M0.r*=1.23,M0.b*=.63,f.add(j0.scale(v0.setScalar(I0)).setPosition(Z),M0)}}}{const L=dt(23582367),F=dt(21962245),X=(s0,g0,W0)=>{const[E0,f0]=h0(H0,s0,g0);return new e0(E0,W0,f0)},Y=s0=>{a0(s0.map(([f0,T0,G0,$0])=>{const[w0,I0]=_t(Et,...h0(H0,f0,T0));return[w0,I0,G0,$0]}),cn);const[g0,W0,E0]=s0[s0.length-1];return X(g0,W0,E0)},O=(s0,g0,W0,E0)=>q(s0.x,s0.y,s0.z,g0.x,g0.y,g0.z,W0,E0,cn);Y([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const n0=Y([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),Z=Y([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),K=Y([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),p0=[[n0,-.862,.51,2.72],[n0,-.96,.73,2.98],[n0,-1.18,.64,3.18],[n0,-1.29,.91,2.92],[n0,-1.33,.37,3.14],[K,-1.13,1.09,3.22],[K,-1.39,.82,3.435],[K,-1.63,.51,3.43],[K,-1.71,1.1,3.16],[K,-1.89,.81,3.448],[Z,-1.66,.56,2.81],[Z,-1.93,.42,3.15],[Z,-2.18,.59,3.01],[Z,-2.12,.88,3.31],[Z,-2.02,1.09,2.94],[Z,-1.99,.56,2.76],[n0,-1.21,.65,2.635],[K,-1.66,.69,3.2],[Z,-1.99,.59,3.3]],r0=new e0;for(const[s0,g0,W0,E0]of p0){const f0=X(g0,W0,E0);O(s0,f0,P(L,.009,.015),.006);for(let T0=0;T0<12;T0++){const G0=T0*2.4+P(L,-.44,.44),$0=P(L,.072,.213),w0=s0.clone().lerp(f0,P(L,.26,.98)),I0=E0+P(L,-.12,.186),M0=Math.max(Math.min(I0,w0.y)<2.98?.444:.22,W0+$0*Math.cos(G0)),z0=X(g0+$0*Math.sin(G0),M0,I0);O(w0,z0,.004,.002);const F0=te.smoothstep(I0,2.68,3.49),nt=Math.round(42*z);for(let at=0;at<nt;at++){const ct=Math.sqrt((at+F())/nt);r0.lerpVectors(w0,z0,ct);const O0=F0*ct,ht=Bt(F,F()<.39+.61*O0?2:1).multiplyScalar(P(F,.73,1.48)+O0*1.17);ht.r*=1.05+.51*O0,It(f,r0.x,r0.y,r0.z,P(F,.38,2.65)-.29*O0,G0+2.4*at,F()*6.28,P(F,.05,.091),ht)}}}const v0=X(-1.64,.36,3.124),j0=X(-1.48,-.05,3.018),_0=X(-1.454,-.247,2.862);O(K,v0,.014,.011),O(v0,j0,.011,.009),O(j0,_0,.009,.008);const m0=dt(21962248);for(const[s0,g0,W0,E0]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const f0=X(s0,g0,W0);O(_0,f0,.007,.004);for(let T0=0;T0<7;T0++){const G0=2.4*T0,$0=_0.clone().lerp(f0,P(m0,.31,.98)),w0=X(s0+E0*Math.cos(G0),g0+.038*Math.sin(G0),W0+P(m0,-.107,.073));O($0,w0,.003,.0015);const I0=Math.round(34*z);for(let M0=0;M0<I0;M0++){r0.lerpVectors($0,w0,Math.sqrt((M0+m0())/I0));const z0=Bt(m0,m0()<.39?2:1).multiplyScalar(P(m0,.73,1.48));It(f,r0.x,r0.y,r0.z,P(m0,.87,2.73),G0+M0*2.4,m0()*6.28,P(m0,.043,.079),z0)}}}}{const L=dt(21962287),F=dt(22872197),X=(_0,m0,s0)=>{const[g0,W0]=h0(H0,_0,-s0);return new e0(g0,m0,W0)},Y=(_0,m0,s0,g0)=>q(_0.x,_0.y,_0.z,m0.x,m0.y,m0.z,s0,g0),O=X(1.13,.31,.34),n0=X(1.19,1.39,.27),Z=X(1.04,1.67,.236),K=X(.82,2.08,.268);Y(O,n0,.032,.022),Y(n0,Z,.022,.016),Y(Z,K,.016,.011);const p0=[[K,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[K,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[Z,[[.81,1.92],[.69,1.86],[.65,1.61]]],[n0,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[K,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[K,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[Z,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[_0,m0]of p0){let s0=_0;for(const[g0,[W0,E0]]of m0.entries()){const f0=X(W0,E0,P(L,.295,.359));Y(s0,f0,.011-.0015*g0,.009-.0014*g0);const T0=E0>2.3?10:4;for(let G0=0;G0<T0;G0++){const $0=s0.clone().lerp(f0,(G0+.5)/T0),w0=X(W0+P(L,-.018,.098),E0+P(L,Math.abs(W0)<.46?-.01:-.075,.132),P(L,.326,.459));Y($0,w0,.004,.0018);const I0=new e0;for(let z0=0;z0<Math.round(9*z);z0++)I0.lerpVectors($0,w0,F()),It(f,I0.x,I0.y,I0.z,P(F,.42,2.41),z0*2.4,F()*6.28,P(F,.048,.103),Bt(F,1));if(G0%4===0)continue;const M0=Ho(F);for(let z0=0;z0<Math.round(13*z);z0++)I0.lerpVectors($0,w0,P(F,.42,1)),It(p,I0.x,I0.y,I0.z,F()*6,F()*6,F()*6,P(F,.027,.059),M0.clone().multiplyScalar(P(F,.65,1.34)))}s0=f0}}const r0=dt(228741),v0=dt(219641),j0=[[K,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[K,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[Z,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[Z,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[K,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[K,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[K,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[_0,m0]of j0){let s0=_0;for(const[g0,W0]of m0){const E0=X(g0,W0,P(r0,.355,.452));Y(s0,E0,s0===_0?.016:.01,.007);for(let f0=0;f0<8;f0++){const T0=s0.clone().lerp(E0,(f0+.5)/8),[G0]=_t(H0,T0.x,T0.z),$0=P(r0,-.132,.205),w0=X(G0+P(r0,-.094,.094),Math.max(Math.abs(G0)<.6?2.56:0,T0.y+$0),P(r0,.367,.592));Y(T0,w0,.004,.0015);const I0=new e0;for(let M0=0;M0<Math.round(24*z);M0++)I0.lerpVectors(T0,w0,v0()),It(f,I0.x,I0.y,I0.z,P(v0,.32,2.7),M0*2.4,v0()*6,P(v0,.046,.091),Bt(v0).multiplyScalar(P(v0,.86,1.72)));if(r0()<.17)for(let M0=0;M0<6;M0++)I0.lerpVectors(T0,w0,P(v0,.7,1)),It(p,I0.x,I0.y,I0.z,v0()*6,v0()*6,v0()*6,P(v0,.026,.051),Ho(v0))}s0=E0}}}{const L=dt(22872196),F=new en(1,7),X=F.getAttribute("position"),Y=s0=>Math.sign(s0)*Math.pow(Math.abs(s0),.58);for(let s0=0;s0<X.count;s0++){const g0=X.getX(s0),W0=X.getY(s0),E0=X.getZ(s0),f0=.014*Math.sin(13*g0+9*E0+8*W0),T0=Y(W0),G0=.068*Math.sin(5*g0+1.7*E0)+.044*Math.cos(8*E0-3*g0),$0=.86+.545*T0+(.5+.5*T0)*G0,w0=te.smoothstep(T0,-.96,-.08),I0=te.smoothstep($0,.427,.62),M0=I0*te.smoothstep(g0,-.14,.75),z0=1.145+.125*w0+Y(g0)*(.47+.111*w0+f0-.055*T0*T0)+M0*(.269-.062*T0+.026*Math.cos(8*E0+4*W0)),F0=-.56-.04*w0+Y(E0)*(.291+.024*w0+f0-.052*T0*T0)-I0*(.042+.029*Math.max(0,-E0))-.026*M0,[nt,at]=h0(H0,z0,F0);X.setXYZ(s0,nt,$0,at)}F.computeVertexNormals(),w.push(F);const O=new e0,n0=new e0,Z=s0=>{const g0=3*Math.floor(s0()*X.count/3);O.fromBufferAttribute(X,g0).lerp(n0.fromBufferAttribute(X,g0+1),s0()),O.lerp(n0.fromBufferAttribute(X,g0+2),1-Math.sqrt(s0()))};for(let s0=0;s0<Math.round(4900*z);s0++){if(Z(L),O.y<.522)continue;const g0=te.smoothstep(O.y,.34,1.4),W0=Bt(L,2).multiplyScalar(P(L,.75,1.46)+g0*.69);It(f,O.x,O.y,O.z,P(L,.12,2.36),s0*2.4,L()*6.28,P(L,.052,.082),W0)}const K=dt(22872143);for(let s0=0;s0<38;s0++){const g0=.783+.835*(s0+K())/38,W0=.303*te.smoothstep(g0,1.4,1.61),[E0,f0]=h0(H0,g0,P(K,-.909,-.849)),[T0,G0]=h0(H0,g0+W0+P(K,-.07,.117),P(K,-.995,-.944)),$0=P(K,.524,.736),w0=.471;q(E0,.349,f0,E0,w0,f0,.006,.004),q(E0,w0,f0,T0,$0,G0,.004,.002);for(let I0=0;I0<Math.round(37*z);I0++){const M0=K(),z0=Bt(K,K()<.44?2:0).multiplyScalar(P(K,.82,1.51));It(d,E0+M0*(T0-E0),w0+M0*($0-w0),f0+M0*(G0-f0),P(K,.31,2.24),I0*2.4,K()*6,Math.min(.82*(w0+M0*($0-w0)-.425),P(K,.043,.079)),z0)}}const p0=dt(25402196),r0=dt(21962286);for(let s0=0;s0<340;s0++){Z(r0);const[g0,W0]=_t(H0,O.x,O.z);if(O.y<.76||g0>.89||W0>-.51)continue;const[E0,f0]=h0(H0,Math.max(.592,g0-P(r0,.08,.175)),W0-.066),T0=O.y+P(r0,-.018,.131);q(O.x,O.y,O.z,E0,T0,f0,.005,.002);for(let G0=0;G0<Math.round(15*z);G0++){const $0=r0();It(d,O.x+(E0-O.x)*$0,O.y+(T0-O.y)*$0,O.z+(f0-O.z)*$0,P(r0,.27,2.1),G0*2.4,r0()*6,P(r0,.045,.073),Bt(r0,2))}if(s0%2)for(let G0=0;G0<5;G0++)It(d,E0,T0,f0,r0()*6,G0*2.4,r0()*6,P(r0,.023,.045),Bt(p0,2))}const v0=dt(21962327);for(let s0=0;s0<192;s0++){Z(v0);const[g0,W0]=_t(H0,O.x,O.z);if(O.y<.55||W0>-.77&&O.y<1.25)continue;const[E0,f0]=h0(H0,g0+P(v0,-.024,.024),Math.max(-1.023,W0-(W0<-.77?.044:.016))),T0=O.y+P(v0,.012,.061);q(O.x,O.y,O.z,E0,T0,f0,.004,.002);const G0=3+Math.floor(v0()*4),$0=W0<-.83&&g0>.89&&T0>.77&&T0<1.24&&(g0>1.58||s0%2===0),w0=Math.abs(g0-.85)<.035&&T0>1.3&&T0<1.4&&W0>-.86&&W0<-.68||Math.abs(g0-1.71)<.08&&T0>1.37&&W0>-.8&&W0<-.71;for(let I0=0;I0<G0;I0++){const M0=P(v0,.68,1.25),z0=$0?new Gt(.49*M0,.63*M0,.99*M0):Bt(p0,2).multiplyScalar(M0);w0&&z0.setRGB(.42*M0,.56*M0,.95*M0),It($0?v:d,E0,T0,f0,P(v0,.15,2.45),I0*2.4+s0,v0()*6.28,P(v0,.021,.044),z0)}}const j0=dt(22872146),_0=new hl,m0=new vn;_0.direction.set(H0.cx,0,H0.cz);for(const[s0,g0]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[W0,E0]=h0(H0,s0+P(j0,-.036,.051),-1.12);_0.origin.set(W0,g0-.052,E0);let f0=1/0;for(let w0=0;w0<X.count;w0+=3)m0.setFromAttributeAndIndices(X,w0,w0+1,w0+2),_0.intersectTriangle(m0.a,m0.b,m0.c,!1,n0)&&(f0=Math.min(f0,n0.distanceTo(_0.origin)));if(!Number.isFinite(f0))continue;_0.at(f0,O);const[T0,G0]=h0(H0,s0,P(j0,-1.026,-1.011));q(O.x,O.y,O.z,T0,g0,G0,.0038,.002);for(let w0=0;w0<8;w0++){const I0=(w0+j0())*.096,M0=Bt(j0,2).multiplyScalar(P(j0,.83,1.38));It(d,O.x+I0*(T0-O.x),O.y+I0*(g0-O.y),O.z+I0*(G0-O.z),P(j0,.33,2.18),w0*2.4,j0()*6,P(j0,.029,.046),M0)}const $0=4+Math.floor(4*j0());for(let w0=0;w0<$0;w0++){const I0=2.4*w0,M0=.025*Math.sqrt(w0/$0),[z0,F0]=h0(H0,s0+M0*Math.cos(I0),-1.036),nt=g0+M0*Math.sin(I0);q(T0,g0,G0,z0,nt,F0,.0016,.001);const at=P(j0,.89,1.38);It(v,z0,nt,F0,P(j0,.69,1.84),P(j0,-.43,1.44),I0,P(j0,.016,.027),new Gt(.46*at,.61*at,1.04*at))}}}{const L=H0,F=dt(21962287),X=dt(2287591),Y=new en(1,4),O=Y.getAttribute("position"),n0=g0=>Math.sign(g0)*Math.pow(Math.abs(g0),.66);for(let g0=0;g0<O.count;g0++){const W0=O.getX(g0),E0=O.getY(g0),f0=O.getZ(g0),T0=.018*Math.sin(7*W0+9*f0+5*E0),G0=1-.24*te.smoothstep(E0,-.36,.91),[$0,w0]=h0(L,-1-.035*E0+n0(W0)*(.251+T0)*G0,-.43+n0(f0)*(.134+T0)*G0);O.setXYZ(g0,$0,.815+n0(E0)*(.462+T0)-.044*W0+.028*f0,w0)}Y.computeVertexNormals(),w.push(Y);const Z=Y.getAttribute("normal"),K=new e0,p0=new e0,r0=new e0,v0=new e0,j0=new e0,_0=new e0,m0=new to,s0=new vn;for(let g0=0;g0<O.count;g0+=3){s0.setFromAttributeAndIndices(O,g0,g0+1,g0+2),r0.fromBufferAttribute(Z,g0);const W0=-r0.x*L.cx-r0.z*L.cz,E0=.18+.82*te.smoothstep(W0,-.45,.68),f0=Math.floor(s0.getArea()*E0*2950*Math.sqrt(z)+F());for(let T0=0;T0<f0;T0++){if(K.lerpVectors(s0.a,s0.b,F()).lerp(s0.c,1-Math.sqrt(F())),K.y<.458)continue;v0.set(0,1,0),Math.abs(r0.y)>.94&&v0.set(1,0,0),v0.cross(r0).normalize().applyAxisAngle(r0,F()*Math.PI);const G0=te.smoothstep(K.y+P(F,-.108,.108),.68,1.32),$0=te.smoothstep(.55*r0.y+.36*W0+P(X,-.42,.42),-.25,.93),w0=Bt(F,2).multiplyScalar(P(F,.58,1.12)+.72*$0+.19*G0);w0.r*=1.08+.34*$0,w0.b*=.61,K.y>1.17&&F()<.1&&w0.setRGB(.37,.13,.036);for(const I0 of[-1,1]){j0.copy(v0).multiplyScalar(I0).applyAxisAngle(r0,P(X,-.51,.51)).addScaledVector(r0,P(F,.26,1.08)),j0.y+=P(F,-.27,.31)+.54*G0,j0.normalize(),_0.crossVectors(j0,r0).normalize().applyAxisAngle(j0,P(F,-.78,.78)),m0.makeBasis(_0,j0,p0.crossVectors(_0,j0));const M0=P(F,.03,.051+.007*G0)*(.93+.18*$0)*te.smoothstep(K.y,.39,.49);m0.scale(p0.set(M0*P(X,.68,1.05),M0,M0)).setPosition(K),d.add(m0,w0.clone().multiplyScalar(P(F,.64,1.26)))}}}}zt(-138.08,90.62,-137.92,92.25,1.44,.8);for(const L of Zh)zt(...L.from,...L.to,L.height,L.depth);for(const{at:[L,F],radius:X,height:Y}of Jh){const O=Math.max(2,Math.round((Y-X)/(X*.4)));for(let n0=0;n0<O;n0++)D(L,X*.8+(Y-X*1.65)*n0/(O-1),F,X*(.88+.12*Math.sin(Math.PI*(n0+.6)/O)),230,0,f,.085);G.push({x:L,z:F,r:X*.8})}for(const L of Kh)L.pollard?et(...L.at,L.height,L.crown,!0):St(...L.at,L.height,L.crown,L.lean);const zo=dt(2680);for(const L of uf){const F=new qs(L.path.map(O=>new e0(...O)));for(let O=0;O<12;O++){const n0=F.getPoint(O/12),Z=F.getPoint((O+1)/12);q(n0.x,n0.y,n0.z,Z.x,Z.y,Z.z,.03-O*.0018,.0282-O*.0018)}const[X,Y]=L.out;for(let O=0;O<L.leaves*z;O++){const n0=Math.pow(zo(),.75),Z=F.getPoint(n0),K=zo()*Math.PI*2,p0=L.spread*Math.sqrt(zo())*(.65+.35*Math.sin(n0*23)),r0=Math.cos(K)*p0,v0=zo()*Math.min(.42,L.spread*.7),j0=Z.x-Y*r0+X*v0,_0=Z.y+Math.sin(K)*p0,m0=Z.z+X*r0+Y*v0;_0<.55||(zo()<L.pink?It(p,j0,_0,m0,zo()*6,zo()*6,zo()*6,P(zo,.05,.08),Ho(zo)):It(f,j0,_0,m0,zo()*6,zo()*6,zo()*6,P(zo,.1,.16),Bt(zo)))}}{const L=dt(220654),F=dt(220454),X=(K,p0,r0)=>(q(K.x,K.y,K.z,p0.x,p0.y,p0.z,r0,r0*.5),p0),Y=new e0,O=(K,p0,r0=!1,v0=1)=>{X(K,p0,.004);const j0=F()*Math.PI*2,_0=Math.ceil(5*Math.sqrt(z));for(let m0=0;m0<_0;m0++){Y.lerpVectors(K,p0,(m0+.55)/_0);for(let s0=0;s0<3;s0++){const g0=Bt(F,2).multiplyScalar(v0*P(F,.86,1.48));g0.r*=1.18,It(f,Y.x,Y.y,Y.z,P(F,.51,1.83),j0+2.094*s0+1.04*m0,P(F,-.54,.54),P(F,.075,.138),g0)}}if(r0){const m0=new Gt(.85,.046,.068);for(let s0=0;s0<4;s0++)Y.lerpVectors(K,p0,1-.053*s0),It(v,Y.x,Y.y,Y.z,P(F,.4,1.6),j0+2.4*s0,.18,P(F,.023,.035),m0.clone().multiplyScalar(P(F,.81,1.25)))}},{inset:n0,height:Z=.9}=fa;for(const K of fa.edges){const{len:p0,point:r0}=Tn[K],v0=p0-(K===2?.7:K===8?1.06:.18);for(let j0=K===4?.7:.25;j0<v0;j0+=P(L,.12,.28)){const[_0,m0]=r0(j0,n0+P(L,-.16,.16)),s0=new e0(_0,so+Z-.17,m0),g0=K===6?p0-j0:K===7?j0:2,W0=.27+.73*te.smoothstep(g0,.17,.98),E0=(K===2&&j0>.52?.26:.15)*L(),f0=X(s0,s0.clone().add(new e0(.03,(.16+E0)*W0,.01)),.009);for(let T0=0;T0<6;T0++){const G0=T0*2.4+j0,$0=T0%2===0,w0=$0?s0.clone().lerp(f0,.26+.1*T0):f0,I0=w0.clone().add(new e0(.13*Math.cos(G0),(P(L,.04,.19)+($0?.06:0))*W0,.13*Math.sin(G0)));O(w0,I0,!1,$0?.66:.93)}}}for(const K of io.shrubs){if(K.kind!=="oleander")continue;const[p0,r0]=K.at,v0=K.scale,j0=new e0(p0,so-.02,r0);for(let _0=0;_0<11;_0++){const m0=_0*2.4,s0=v0*P(L,.06,.36),g0=X(j0,new e0(p0+s0*Math.cos(m0),so+v0*P(L,.89,1.33),r0+s0*Math.sin(m0)),.017);R(g0.x,g0.y,g0.z,.16*v0,1.15);for(let W0=0;W0<12;W0++){const E0=m0+W0*2.4,f0=v0*P(L,.09,.27),T0=g0.clone().add(new e0(f0*Math.cos(E0),v0*P(L,.05,.3),f0*Math.sin(E0)));O(g0,T0,L()<.14)}}}for(const K of[2,4]){const{point:p0,len:r0}=Tn[K],v0=dt(220600+K),j0=(_0,m0,s0)=>{const[g0,W0]=p0(K===2?r0-_0:_0,n0+m0);return new e0(g0,so+s0,W0)};for(let _0=0;_0<15;_0++){const m0=_0*2.4,s0=.2+.046*_0,g0=X(j0(.62,0,s0-.09),j0(.5,.14*Math.sin(m0),s0+.052),.008);for(let W0=0;W0<6;W0++){const E0=s0+P(v0,.08,.23);O(g0,j0(P(v0,.43,.55),P(v0,-.21,.21),E0))}}}}{const L=dt(22060409),F=dt(22060410),X=(w0,I0,M0,z0)=>{const[F0,nt]=Tn[w0].point(I0,M0);return new e0(F0,so+z0,nt)},Y=(w0,I0,M0)=>(q(w0.x,w0.y,w0.z,I0.x,I0.y,I0.z,M0,M0*.65),I0),O=new Gt(.75,.031,.038),n0=new Gt(.51,.57,.96),Z=(w0,I0,M0,z0,F0)=>{Y(w0,I0,.0045);const nt=Math.ceil(5*Math.sqrt(z)),at=new e0,ct=Bt(F,F()<.55?2:1).multiplyScalar(P(F,.79,1.46));ct.r*=1.31,ct.g*=.77;for(let O0=0;O0<nt;O0++){at.lerpVectors(w0,I0,(O0+.7)/nt);for(const ht of[-1,1])It(d,at.x,at.y,at.z,z0+P(F,-.46,.46),M0+ht*P(F,.31,1.22),P(F,-.55,.55),P(F,.068,.099),ct.clone().multiplyScalar(P(F,.83,1.32)));F0&&O0>=nt-3&&It(v,at.x,at.y,at.z,P(F,.64,1.66),M0+P(F,-1.3,1.3),O0*1.4,P(F,.025,.046),F0)}};for(const[w0,I0,M0]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:z0,dz:F0}=Tn[w0],nt=Math.atan2(-F0,z0),at=X(w0,I0,.43,P(L,.27,.51)),ct=Y(at,X(w0,I0,.075,P(L,.213,.285)),.011),O0=P(L,-.074,.074),ht=Y(ct,X(w0,I0+O0,-.104,.182),.008);for(const pt of[-1,0,1]){const Wt=I0+O0+pt*P(L,.062,.126),Nt=.06+M0+(pt===0?0:P(L,.015,.074));Z(ht,X(w0,Wt,-.15,Nt),nt+pt*.75,P(L,1.43,2.46)+(.075-M0)*4)}}const K=io.shrubs.find(w0=>w0.id==="np-terrace-oleander-1"),[p0,r0]=K.at,v0=dt(22061125),j0=new e0(p0,so-.02,r0);for(let w0=0;w0<11;w0++){const I0=w0*2.4,M0=P(v0,.1,.355),z0=P(v0,1.31,1.87),F0=(O0,ht)=>new e0(p0+O0*Math.cos(I0),so+ht,r0+O0*Math.sin(I0)),nt=Y(j0,F0(M0*.45,.79),.023),at=Y(nt,F0(M0,z0-.3),.015),ct=Y(at,F0(M0*.91,z0),.009);for(let O0=0;O0<12;O0++){const ht=at.clone().lerp(ct,O0/11),pt=I0+O0*2.4,Wt=P(v0,.1,.207),Nt=ht.clone().add(new e0(Wt*Math.cos(pt),P(v0,.033,.208),Wt*Math.sin(pt)));Z(ht,Nt,Math.PI/2-pt,P(v0,.46,1.53),O0>5&&v0()<.26?O:void 0)}}const _0=Tn[16],m0=Math.atan2(_0.dz,-_0.dx),s0=(w0,I0,M0=.32)=>X(16,_0.len+w0,M0,I0);let g0=s0(.37,-.02);const W0=dt(22060438);for(let w0=1;w0<=11;w0++){const I0=1.91*(w0+P(W0,-.23,.16))/11,M0=g0;g0=Y(M0,s0(.37+.063*Math.sin(w0*1.6),I0),.026-.0014*w0);for(let z0=0;z0<5;z0++){const F0=(w0*5+z0)*2.4,nt=P(W0,.68,1),at=M0.clone().lerp(g0,P(W0,.08,.97)),ct=.37+.215*nt*Math.cos(F0),O0=.39+.133*nt*Math.sin(F0),ht=Math.min(1.95,at.y-so+P(W0,.06,.26)),pt=s0(ct,ht,O0);Z(at,pt,m0+F0,.81);for(const Wt of[-1,1]){const Nt=s0(ct+Wt*P(W0,.036,.084),Math.min(2.04,ht+P(W0,-.075,.174)),O0+P(W0,-.035,.047));Z(pt,Nt,m0+F0+Wt*.83,P(W0,.48,1.88),w0>3&&W0()<.44?n0:void 0)}}}for(let w0=1;w0<=9;w0++){const I0=.37-.16*w0;g0=Y(g0,s0(I0,2.025+.024*Math.sin(w0)),.011);for(let M0=0;M0<5;M0++){const z0=s0(I0+P(L,-.11,.08),P(L,1.78,2.04),P(L,.285,.47));Z(g0,z0,m0+P(L,-1.51,1.51),2.16,L()<.24?n0:void 0)}}const E0=dt(22060960),f0=dt(22060961),T0=s0(.54,-.025,.59),G0=new Gt(.93,.92,.92);for(const[w0,I0,M0,z0]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const F0=Y(T0,s0(w0,I0,M0),.012+.018*z0);R(F0.x,F0.y,F0.z,z0*.72,1.23);const nt=P(E0,-.087,.085);for(let at=0;at<17;at++){const ct=at*2.4+I0*7,O0=P(E0,-.6,1),ht=z0*Math.sqrt(1-O0*O0)*P(E0,1.04,1.38),pt=s0(w0+ht*Math.cos(ct)+nt*O0,I0+z0*O0*1.38,M0+ht*Math.sin(ct)),Wt=I0>.36&&E0()<(I0>1?.64:.29);if(Z(F0,pt,m0+ct,P(E0,.48,1.54),Wt?E0()<.35?G0:n0:void 0),Wt&&O0>-.35){const Nt=pt.clone().sub(F0).normalize(),Vt=f0()<.42?4:2;for(let Ut=0;Ut<Vt;Ut++){const Zt=ct+Ut*2.4,oe=pt.clone().addScaledVector(Nt,P(f0,.024,.041));oe.x+=.021*Math.cos(Zt),oe.z+=.021*Math.sin(Zt),oe.y+=P(f0,-.012,.012),Y(pt,oe,.0018),It(v,oe.x,oe.y,oe.z,P(f0,.62,1.63),Zt,P(f0,-.55,.55),P(f0,.028,.042),f0()<.49?G0:n0)}}}}const $0=dt(22040670);for(const{joint:w0,side:I0,node:M0}of Ct){const z0=w0.y>3.81,F0=w0.y<2.87,nt=I0<0?.024:-.114,at=Y(w0,M0(nt,w0.y+.063,.28),.013);if(z0||F0){const ct=Y(at,M0(.16,w0.y+.034,.47),.009),O0=z0?.134:.107;R(ct.x,ct.y,ct.z,O0,.92);for(let ht=0;ht<19;ht++){const pt=ht*2.4,Wt=M0(.21+.162*Math.cos(pt),w0.y+P($0,-.034,.144),.52+.172*Math.sin(pt));Z(ct,Wt,pt,P($0,.5,1.79))}}for(let ct=0;ct<12;ct++){const O0=P($0,-.052,.207),ht=z0||F0?P($0,.064,.42):nt+P($0,-.032,.022),pt=M0(ht,w0.y+O0,P($0,.35,.62));Y(at,pt,.005);const Wt=Math.ceil(8*Math.sqrt(z)),Nt=(z0||w0.y>3.46||F0)&&$0()<(z0?.72:.28),Vt=ct*2.4;for(let Ut=0;Ut<Wt;Ut++){const Zt=at.clone().lerp(pt,(Ut+.72)/Wt);It(d,Zt.x,Zt.y,Zt.z,P(F,.48,1.91),Vt+2.4*Ut,P(F,-.63,.63),P(F,.058,.088),Bt(F,1)),Ut%2===0&&It(d,Zt.x,Zt.y,Zt.z,P(F,.9,2.19),Vt+2.4*Ut+Math.PI,P(F,-.55,.55),P(F,.059,.087),Bt(F,2)),Nt&&Ut>=Wt-3&&It(p,Zt.x,Zt.y,Zt.z,F()*6,Vt+2.4*Ut,F()*6,P(F,.04,.059),Ho(F))}}}}const _2=[f.build("leaves"),d.build("hedge-leaves"),u.build("big-leaves"),p.build("bougainvillea"),v.build("flowers"),h.build("fan-palms"),r.build("feather-palms"),i.build("feathery-trees"),l.build("blades"),m.build("lawn-tufts"),x.build("fallen-petals"),k.build("dry-leaves"),S.build("herbs"),S0.build("elena-straps")];if(g.vertexCount){const L=new Kt(g.build(),t.ironBlack);L.castShadow=!0,L.receiveShadow=!0,c.add(L)}for(const L of _2)L&&c.add(L);const is=(L,F,X)=>{if(!L.length)return;const Y=es(L),O=new Kt(Y,F);O.castShadow=!0,O.receiveShadow=!0,O.name=X,c.add(O)};return is(y,t.bark,"trunks"),A.length&&is(A,Ra(new Gt(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),cn.push(...y0),is(cn,Ra(new Gt(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),is(I,t.palmBark,"palm-trunks"),is(E,t.foliageCore,"hedge-cores"),is(w,t.foliageCore,"foliage-cores"),is(b,t.soilMound,"soil-mounds"),{group:c,obstacles:G,emitters:T}}function es(t){const o=[],e=[],n=[],s=[];for(const a of t){const f=(a.index,a),d=o.length/3,u=f.getAttribute("position"),p=f.getAttribute("normal"),v=f.getAttribute("uv");for(let h=0;h<u.count;h++)o.push(u.getX(h),u.getY(h),u.getZ(h)),p?e.push(p.getX(h),p.getY(h),p.getZ(h)):e.push(0,1,0),v?n.push(v.getX(h),v.getY(h)):n.push(0,0);if(f.index)for(let h=0;h<f.index.count;h++)s.push(f.index.getX(h)+d);else for(let h=0;h<u.count;h++)s.push(d+h);a.dispose()}const c=new _o;return c.setAttribute("position",new Se(o,3)),c.setAttribute("normal",new Se(e,3)),c.setAttribute("uv",new Se(n,2)),c.setIndex(o.length/3>65535?new Ei(s,1):new Di(s,1)),c.computeBoundingSphere(),c}let Le=[],Xs=[];function Ko(t,o,e,n,s=28){const c=new mr(t.map(([a,f])=>new qe(a,f)),s);return c.translate(o,e,n),c}function tr(t,o,e=0){for(const n of Zo)if(as(n,t,o).d<=n.hw+e)return!0;for(const n of bo)if(Ao(n,t,o,e))return!0;return t>ee.x0-e&&t<ee.x1+e&&o>ee.z0-e&&o<ee.z1+e}function Df(){const t=[];for(const e of Zo)for(const n of o3(e,e.front))t.push([xo(n)]);t.push([xo(Me(Et,-2.6,Fo+.01,-$t-.3,$t+.3))]);for(const{side:e,bays:n}of p1)for(const s of n)t.push([xo(Me(Et,s-Gs/2-.04,s+Gs/2+.04,e*($t+.25),e*($t+X1+.12)))]);t.push([xo(Me(Et,Te.a0,Te.a1,-Te.hw,Te.hw))]),t.push([xo(Me(Et,Je.a0-.01,Je.a1+.3,-1.7-.32,Je.hw+.32))]),t.push([xo(Me(Ve,-1,Eo+1.05,-xe-.3,xe+.3))]),t.push([xo([[ee.x0,ee.z0],[ee.x1,ee.z0],[ee.x1,ee.z1],[ee.x0,ee.z1]])]);for(const e of Va)t.push([xo(e)]);t.push([xo(Sr)]),t.push([xo(Me(ta,-.4,4.55,-.6,.6))]),t.push([xo(Me(Ie,-1.2,qo+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([xo(o)]),t}function xo(t){const o=t.map(s=>[s[0],s[1]]),e=o[0],n=o[o.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&o.push([e[0],e[1]]),o}function mi(t,o,e){for(const n of t){if(!We(o,e,n[0]))continue;let s=!1;for(let c=1;c<n.length;c++)We(o,e,n[c])&&(s=!0);if(!s)return!0}return!1}function Wo(t){return(o,e,n,s,c,a,f)=>{const d=(e+n)/2,u=(s+c)/2,p=t.p[0]+t.d[0]*d+t.n[0]*u,v=t.p[1]+t.d[1]*d+t.n[1]*u;o.obox(p,v,t.d[0],t.d[1],Math.abs(n-e),Math.abs(c-s),a,f)}}function Gf(t){const o=io.roofFixtures.find(h=>h.id==="np-nw-roof-water-tanks"),[e,n]=o.at,s=o.turn*Math.PI/180,c=Math.cos(s),a=Math.sin(s),f=o.height+.963-.82;t.painted.obox(e,n,c,-a,1.98,.96,6.19,f+.14);const d=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],u=(h,r)=>new e0(e+c*h+a*r,f+.3,n-a*h+c*r),p=18;for(const h of[-.48,.48]){const r=u(h,0),l=Ko(d,r.x,f,r.z,p),{position:i,normal:m,uv:w}=l.attributes,b=t.painted.vertexCount;for(let k=0;k<i.count;k++)t.painted.vertex([i.getX(k),i.getY(k),i.getZ(k)],[m.getX(k),m.getY(k),m.getZ(k)],w.getX(k),w.getY(k));const x=l.index;for(let k=0;k<x.count;k+=3)t.painted.tri(b+x.getX(k),b+x.getX(k+1),b+x.getX(k+2));l.dispose();for(const[k,S,M]of[[.41,.14,!1],[.15,1.29,!0]]){const g=Array.from({length:p},(y,A)=>{const I=2*Math.PI*A/p;return[r.x+k*Math.sin(I),r.z+k*Math.cos(I)]});t.painted.horizontal(g,f+S,M)}}const v=[u(-.48,.41),u(-.48,.5),u(.48,.5),u(.48,.41)];for(const h of v.slice(1,3))Le.push(new j1(.025,8,6).translate(h.x,h.y,h.z));for(let h=1;h<v.length;h++)Le.push(new Es(new Gi(v[h-1],v[h]),1,.022,8,!1))}function _f(t,o,e,n,s,c){const a=(r,l)=>[o.p[0]+o.d[0]*r+o.n[0]*l,o.p[1]+o.d[1]*r+o.n[1]*l],f=a(e,.02),d=a(n,.02),u=a(n,c),p=a(e,c),v=s-c*.38;t.awning.quad([f[0],s,f[1]],[p[0],v,p[1]],[u[0],v,u[1]],[d[0],s,d[1]]),t.awning.quad([p[0],v,p[1]],[p[0],v-.2,p[1]],[u[0],v-.2,u[1]],[u[0],v,u[1]]);const h=Wo(o);for(const r of[e+.05,n-.05])h(t.ironB,r-.01,r+.01,0,c,v-.02,v)}function Wf(t,o,e,n,s){const c=Wo(o),a=s/2;sn(t,c,e,.85,n+.1,n+2.15),c(t.timberDark,e-a,e+a,0,.95,n-.12,n);for(const l of[e-a+.1,e,e+a-.1])c(t.timberDark,l-.05,l+.05,0,.85,n-.3,n-.12);c(t.timber,e-a,e+a,.88,.95,n+.95,n+1);for(let l=e-a+.04;l<=e+a-.03;l+=.12)c(t.ironB,l-.009,l+.009,.9,.92,n,n+.95);for(const l of[-1,1]){c(t.timber,e+l*a-.035,e+l*a+.035,0,.95,n+.95,n+1);for(let i=.08;i<.9;i+=.12)c(t.ironB,e+l*a-.009,e+l*a+.009,i-.009,i+.009,n,n+.95)}if(ac(o))return;const f=(l,i)=>[o.p[0]+o.d[0]*l+o.n[0]*i,o.p[1]+o.d[1]*l+o.n[1]*i],d=n+2.55,u=f(e-a-.15,0),p=f(e+a+.15,0),v=f(e+a+.15,1.15),h=f(e-a-.15,1.15),r=Math.hypot(1.15,.42);t.roof.quadUV([h[0],d-.42,h[1]],[v[0],d-.42,v[1]],[p[0],d,p[1]],[u[0],d,u[1]],[0,0],[s+.3,0],[s+.3,r],[0,r]),t.soffit.quad([u[0],d-.05,u[1]],[p[0],d-.05,p[1]],[v[0],d-.46,v[1]],[h[0],d-.46,h[1]]),c(t.terra,e-a-.15,e+a+.15,1.08,1.15,d-.5,d-.42);for(const l of[-1,1])c(t.timberDark,e+l*(a+.05)-.05,e+l*(a+.05)+.05,0,1.05,d-.5,d-.42),c(t.timberDark,e+l*(a+.05)-.04,e+l*(a+.05)+.04,0,.08,d-1.1,d-.42)}function Rf(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new J1(t);return e.colorSpace=ur,e.anisotropy=4,qt({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Wc(t,o,e,n,s=t.pane){const c=n-.51,[a,f]=h0(o,e,0);for(const d of[-.077,.077])for(const u of[-.077,.077])Yt(t.ironB,o,e+d-.006,e+d+.006,u-.006,u+.006,c,c+.245);if(o===Et){Le.push(Ko([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,c+.202,f));for(const[v,h]of[[.252,.132],[.28,.084],[.345,.019]])Le.push(new Zn(h,.004,6,24).rotateX(Math.PI/2).translate(a,c+v,f));const d=Me(o,e-.074,e+.074,-.074,.074);for(let v=0;v<d.length;v++){const[h,r]=d[v],[l,i]=d[(v+1)%d.length];s.quad([h,c,r],[l,c,i],[l,c+.244,i],[h,c+.244,r])}t.ironB.horizontal(Me(o,e-.083,e+.083,-.083,.083),c+.244,!1);let u=Me(o,e-.09,e+.09,-.09,.09),p=c-.012;for(const[v,h]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const r=Me(o,e-v,e+v,-v,v);for(let l=0;l<4;++l){const i=(l+1)%4;t.ironB.quad([u[l][0],p,u[l][1]],[u[i][0],p,u[i][1]],[r[i][0],c-h,r[i][1]],[r[l][0],c-h,r[l][1]])}u=r,p=c-h}t.ironB.horizontal(u,p,!1)}else Yt(t.pane,o,e-.074,e+.074,-.074,.074,c,c+.245);Yt(t.ironB,o,e-.09,e+.09,-.09,.09,c-.012,c+.01),Le.push(Ko([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,c+.245,f)),o===Et?Le.push(Ko([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,c-.07,f)):Le.push(Ko([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,c-.07,f))}function vi(t,o,e,n,s,c,a,f){const d=[o.d[0]*Math.cos(a)*f+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*f+o.n[1]*Math.sin(a)],u=o.p[0]+o.d[0]*e+o.n[0]*.03,p=o.p[1]+o.d[1]*e+o.n[1]*.03,v=u+d[0]*(n/2),h=p+d[1]*(n/2),r=[d[0]*f,d[1]*f];t.timber.obox(v,h,r[0],r[1],n,.035,s,s+.06),t.timber.obox(v,h,r[0],r[1],n,.035,c-.06,c);for(const l of[-1,1])t.timber.obox(v+d[0]*l*(n/2-.025),h+d[1]*l*(n/2-.025),r[0],r[1],.05,.035,s,c);for(let l=s+.08;l<c-.08;l+=.055)t.timber.obox(v,h,r[0],r[1],n-.08,.026,l,l+.035)}function Qe(t,o,e,n,s,c,a,f=t.timber){o(f,e,e+.05,a,a+.035,s,c),o(f,n-.05,n,a,a+.035,s,c),o(f,e,n,a,a+.035,s,s+.06),o(f,e,n,a,a+.035,c-.06,c);for(let u=s+.08;u<c-.08;u+=.055)o(f,e+.04,n-.04,a+.005,a+.035-.004,u,u+.035)}function Ua(t,o,e,n,s,c,a,f=!1){const d=n/2+.06,u=.016,p=f?-.005:.01;for(let v=e-d+.05;v<=e+d-.04;v+=.105)o(t.ironG,v-u/2,v+u/2,a-u,a,s-.02,c+.02);for(const v of[s+.05,(s+c)/2,c-.05])o(t.ironG,e-d,e+d,a-u*1.4,a+.004,v-.012,v+.012),o(t.ironG,e-d-.01,e-d+.01,p,a,v-.01,v+.01),o(t.ironG,e+d-.01,e+d+.01,p,a,v-.01,v+.01);if(f)for(const v of[e-d,e+d])o(t.ironG,v-.008,v+.008,a-u,a,s-.02,c+.02);else for(let v=s+.2;v<c-.1;v+=.3)o(t.ironG,e-d-.008,e-d+.008,.02,a,v-.008,v+.008),o(t.ironG,e+d-.008,e+d+.008,.02,a,v-.008,v+.008);o(t.painted,e-d-.08,e+d+.08,0,a+.07,c+.03,c+.1),o(t.painted,e-d-.04,e+d+.04,0,a+.04,c+.1,c+.15),o(t.terra,e-d-.05,e+d+.05,0,a+.05,s-.1,s-.03)}function sn(t,o,e,n,s,c){const a=n/2,f=.17;o(t.glass,e-a,e+a,-.02,.006,s,c),o(t.painted,e-a-.12,e-a,0,f,s-.02,c+.12),o(t.painted,e+a,e+a+.12,0,f,s-.02,c+.12),o(t.painted,e-a-.12,e+a+.12,0,f,c,c+.12),o(t.painted,e-a-.17,e+a+.17,0,f-.03,c+.12,c+.17),o(t.timberDark,e-.02,e+.02,0,.02,s,c),o(t.timberDark,e-a,e+a,0,.02,s+(c-s)*.62,s+(c-s)*.62+.04),o(t.terra,e-a-.14,e+a+.14,0,f+.07,s-.06,s),o(t.painted,e-a-.1,e+a+.1,0,f-.02,s-.11,s-.06)}function jf(t,o,e,n,s){const c=n/2,a=2.12,f=s()<.7?t.timber:t.timberDark;o(f,e-c,e+c,-.04,0,0,a);const d=n>1.15?2:1,u=n/d;for(let p=0;p<d;p++){const v=e-c+p*u;for(let h=0;h<3;h++){const r=.18+h*.64;o(f,v+.09,v+u-.09,0,.022,r,r+.52)}o(t.ironB,v+u*(p===0?.85:.15)-.015,v+u*(p===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-c-.09,e-c,-.04,.1,0,a+.09),o(t.timberDark,e+c,e+c+.09,-.04,.1,0,a+.09),o(t.timberDark,e-c-.09,e+c+.09,-.04,.1,a,a+.09),o(t.painted,e-c-.24,e-c-.09,0,.2,0,a+.24),o(t.painted,e+c+.09,e+c+.24,0,.2,0,a+.24),o(t.painted,e-c-.24,e+c+.24,0,.2,a+.09,a+.24),o(t.terra,e-c-.05,e+c+.05,0,.34,0,.11),o(t.ceramic,e+c+.32,e+c+.54,0,.015,1.55,1.72),o(t.coir,e-c+.08,e+c-.08,.36,.86,0,.018),o(t.timberDark,e-c+.06,e+c-.06,.34,.36,0,.02),o(t.painted,e-c-.4,e-c-.32,0,.025,1.18,1.28),o(t.painted,e-c-.385,e-c-.335,0,.012,1.28,2.2),s()<.55&&(o(t.ironG,e+c+.3,e+c+.58,0,.1,1,1.32),o(t.ironB,e+c+.34,e+c+.54,.1,.106,1.24,1.26))}function M2(t,o,e,n){o(t.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(t.ironB,e-.1,e+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function er(t,o,e,n){o(t.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(t.ironB,e-.06,e+.06,0,.05,s,s+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,n-.22,n-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function S2(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function Cf(t,o,e){const n=Wo(o),s=(r,l,i=0)=>[o.p[0]+r*o.d[0]+i*o.n[0],l,o.p[1]+r*o.d[1]+i*o.n[1]],c=e?3.01:3.45,a=e?5.035:4.62,f=.1,d=-.17,u=e?.84:.76,p=e?.11:.98,v=p+u+(e?.3:.18),h=(r,l,i,m=i,w=o.H)=>{t.stucco.quadUV(s(l,m),s(r,i),s(r,w),s(l,w),[o.len-l,m],[o.len-r,i],[o.len-r,w],[o.len-l,w])};h(0,o.len,-.02,-.02,c),h(0,p,c),h(p+u,v,c),h(v+u,o.len,c);for(const r of[p,v]){const l=r+u;t.stucco.quad(s(r,c,d),s(r,c),s(r,a),s(r,a,d)),t.stucco.quad(s(l,c),s(l,c,d),s(l,a,d),s(l,a)),n(t.painted,r,l,d,.018,c-.036,c),t.painted.quad(s(r,c-.036),s(r,c-.036,.018),s(l,c-.036,.018),s(l,c-.036));const i=x=>a+4*f*x*(1-x);for(let x=0;x<12;x++){const k=r+u*x/12,S=r+u*(x+1)/12,M=i(x/12),g=i((x+1)/12);h(k,S,M,g),t.stucco.quad(s(k,M,d),s(k,M),s(S,g),s(S,g,d)),t.timberDark.quad(s(S,a-.04,d),s(k,a-.04,d),s(k,M,d),s(S,g,d))}t.glass.quad(s(l,c,d),s(r,c,d),s(r,a-.04,d),s(l,a-.04,d)),n(t.timberDark,r,l,d,-.08,a-.055,a-.024),t.timberDark.quad(s(r,a-.055,d),s(r,a-.055,-.08),s(l,a-.055,-.08),s(l,a-.055,d));for(const x of[r,l-.032])n(t.timberDark,x,x+.032,d,-.08,c,a-.055);const m=e?.385:.345,w=c+.014,b=a-.059;for(const x of[!1,!0]){const k=!e&&x&&r===p?80*Math.PI/180:0,S=Math.cos(k),M=Math.sin(k),g=x?l-.033-m*S:r+.033,y=-.073+m*M,A=(D,W,C)=>s(g+D*S+C*M,W,y-D*M+C*S),[I,,E]=A(0,0,0),G=Wo({p:[I,E],d:[o.d[0]*S-o.n[0]*M,o.d[1]*S-o.n[1]*M],n:[o.n[0]*S+o.d[0]*M,o.n[1]*S+o.d[1]*M]}),T=x?l-.033:r+.033;for(const D of[w+.12,b-.17])n(t.ironB,T-.011,T+.011,-.092,-.052,D,D+.05);const z=.036,q=(D,W,C,j)=>{G(t.timber,D,W,-.019,.019,C,j),t.timber.quad(A(D,C,-.019),A(D,C,.019),A(W,C,.019),A(W,C,-.019))};q(0,z,w,b),q(m-z,m,w,b);const _=(w+b)/2,R=e?21:11;for(const[D,W]of[[w,w+.05],[_-.03,_+.03],[b-.05,b]])q(z,m-z,D,W);for(const D of[w+.05,_+.03])for(let W=0;W<R;W++){const C=D+.003+W*(e?.0425:.041),j=z,N=m-z;t.timber.quad(A(N,C,.015),A(j,C,.015),A(j,C+.032,-.014),A(N,C+.032,-.014)),t.timberDark.quad(A(j,C,.015),A(N,C,.015),A(N,C+.026,-.014),A(j,C+.026,-.014)),t.timberDark.quad(A(j,C+.026,-.014),A(N,C+.026,-.014),A(N,C+.032,-.014),A(j,C+.032,-.014))}}}}function Lf(t,o){const e=Wo(o),n=(b,x,k)=>[o.p[0]+b*o.d[0]+k*o.n[0],x,o.p[1]+b*o.d[1]+k*o.n[1]],s=(b,x,k,S,M,g,y)=>{e(b,x,k,S,M,g,y),b.quad(n(x,g,S),n(x,g,M),n(k,g,M),n(k,g,S))},c=2.96,a=5.16,f=o.len-.095,d=b=>o.len-.126*b,u=(b,x,k)=>{const S=z=>[n(0,z,0),n(o.len,z,0),n(d(.945),z,.945),n(0,z,.945)],[M,g,y,A]=S(x),[I,E,G,T]=S(k);b.quad(M,A,y,g),b.quad(I,E,G,T),b.quad(y,A,T,G),b.quad(A,M,I,T),b.quad(g,y,G,E)};u(t.painted,c-.17,c-.025),u(t.terra,c-.025,c),s(t.timberDark,0,f,.77,.895,a,a+.105),s(t.painted,0,f,.79,.946,a+.105,a+.21),s(t.painted,0,f,.93,.967,a+.116,a+.139);const p=[.19,1.31,2.52,f-.19];for(const b of p){s(t.timber,b-.05,b+.05,.78,.88,c,a-.068);for(const[x,k]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(t.timberDark,b-k,b+k,.763,.895,a+x,a+Math.min(0,x+.025))}const v=(b,x)=>{s(t.timber,b,x,.803,.863,c+.845,c+.89),s(t.timber,b,x,.807,.859,c+.055,c+.09);const k=Math.ceil((x-b)/.115);for(let S=1;S<k;S++){const M=b+(x-b)*S/k;e(t.timberDark,M-.012,M+.012,.818,.848,c+.09,c+.845)}};let h=0;for(const b of p)v(h,b-.05),h=b+.05;v(h,f);const r=.99,l=o.H-.09,i=a+.21,m=b=>n(b*o.len/d(r),l-.085,0),w=b=>n(b,i-.085,r);t.soffit.quad(m(0),w(0),w(d(r)),m(d(r)));for(let b=0;b<17;b++){const x=d(r)/17,k=S=>.038*(1-Math.cos(S*Math.PI/3));for(let S=0;S<6;S++){const M=(b+S/6)*x,g=(b+(S+1)/6)*x,y=k(S),A=k(S+1),I=n(M*o.len/d(r),l+y,0),E=n(g*o.len/d(r),l+A,0),G=n(g,i+A,r),T=n(M,i+y,r);t.eaveClay.quad(I,E,G,T);const z=n(M,i+y-.032,r),q=n(g,i+A-.032,r);t.eaveClay.quad(q,z,T,G),t.painted.quad(w(g),w(M),z,q),!b&&!S&&t.painted.quad(w(M),m(M),I,T),b===16&&S===5&&t.painted.quad(m(g),w(g),G,E)}}}function Ff(t,o,e){const n=Wo(o),s=o.len;if(s<2.4)return;const c=Math.max(1,Math.floor((s-.6)/2.7)),a=s/c,f=Ni.some(({facade:u})=>[o.p,o.q].every(([p,v])=>u.some(([h,r])=>Math.hypot(p-h,v-r)<.001))),d=o.H>4.5;for(let u=0;u<c;u++){const p=a*(u+.5),v=e(),h=v<.62&&e()<.55;if(!f&&v<.62?(sn(t,n,p,.8,1,2),h?(Qe(t,n,p-.41,p-.01,1.01,1.99,.03,t.shutterG),Qe(t,n,p+.01,p+.41,1.01,1.99,.03,t.shutterG)):(Qe(t,n,p-.98,p-.56,1.01,1.99,0,t.shutterG),Qe(t,n,p+.56,p+.98,1.01,1.99,0,t.shutterG))):!f&&v<.8&&(sn(t,n,p,.5,1.45,1.95),Ua(t,n,p,.5,1.45,1.95,.1)),d&&e()<.85){const r=e()<.5;S2(o.p,o.q)||(sn(t,n,p,.8,3.55,4.75),r?(Qe(t,n,p-.98,p-.56,3.56,4.74,0,t.shutterG),Qe(t,n,p+.56,p+.98,3.56,4.74,0,t.shutterG)):(Qe(t,n,p-.41,p-.01,3.56,4.74,.03,t.timber),Qe(t,n,p+.01,p+.41,3.56,4.74,.03,t.timber)))}e()<.3&&M2(t,n,p+.9,.3)}s>3&&e()<.6&&er(t,n,s-.25,o.H)}function Nf(t,o,e,n,s){t.stucco.obox(o,e,1,0,.6,.48,n,n+s),t.painted.obox(o,e,1,0,.7,.58,n+s,n+s+.06);for(const c of[-1,1])t.painted.obox(o+c*.24,e,1,0,.1,.4,n+s+.06,n+s+.3);t.terra.obox(o,e,1,0,.8,.66,n+s+.3,n+s+.36),t.roof.obox(o,e,1,0,.74,.6,n+s+.36,n+s+.44)}function Vf(t,o,e,n){sn(t,o,e,.85,n+.1,n+2.15),o(t.painted,e-.85,e+.85,0,.55,n-.1,n),o(t.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let s=e-.82;s<=e+.83;s+=.11)o(t.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(t.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),o(t.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function Uf(t,o,e,n,s,c){o(t.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),o(t.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),o(t.lantern,e-.07,e+.07,.17,.31,n,n+.28),o(t.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),o(t.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),o(t.ironB,e-.08,e+.08,.16,.32,n-.04,n);const a=c.p[0]+c.d[0]*e+c.n[0]*.24,f=c.p[1]+c.d[1]*e+c.n[1]*.24;s.push({x:a,y:n+.14,z:f,hanging:!1})}function Bf(t,o,e,n,s,c){const{at:a,y:f}=ya.lamp,d=f-.12,u=f+.27,p=Wo(o),v=(g,y,A)=>[o.p[0]+o.d[0]*(a+g)+o.n[0]*y,A,o.p[1]+o.d[1]*(a+g)+o.n[1]*y],[h,,r]=v(0,c,d);p(t.ironB,a-.05,a+.05,0,.025,d-.32,d-.035),p(t.ironB,a-.014,a+.014,.022,c+.012,d-.109,d-.085);const l=[[.018,-.29],[c-.16,-.2],[c-.04,-.13],[c,-.16],[c-.025,-.22],[c-.076,-.2],[c-.056,-.17]].map(([g,y])=>new e0(...v(0,g,d+y)));Le.push(new Es(new qs(l),24,.011,6,!1)),Le.push(Ko([[.016,0],[.025,.015],[.025,.057],[.044,.079]],h,d-.104,r));const i=new jt,m=(g,y)=>[v(-g,c-g,y),v(g,c-g,y),v(g,c+g,y),v(-g,c+g,y)],w=m(.079,d),b=m(.142,u),x=m(.167,u+.03),k=m(.063,u+.164);for(let g=0;g<4;g++){const y=(g+1)%4;i.quad(w[g],w[y],b[y],b[g]),t.ironB.quad(x[g],x[y],k[y],k[g]);const A=new Gi(new e0(...w[g]),new e0(...b[g]));Le.push(new Es(A,1,.012,6,!1))}for(const[g,y,A]of[[.092,d-.026,d],[.17,u,u+.03],[.066,u+.164,u+.195]])p(t.ironB,a-g,a+g,c-g,c+g,y,A);Le.push(Ko([[.035,0],[.034,.01],[.013,.026],[0,.04]],h,u+.195,r));const S=new Kt(i.build(),qt({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:go},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));S.name="elena-corner-frost",S.receiveShadow=!0;const M=new Kt(Ko([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],h,d,r,12),n.ceramicWhite);M.name="elena-corner-unlit-globe",e.add(S,M),s.push({x:h,y:d+.11,z:r,hanging:!1})}const $f=wl.fronts.filter(t=>t.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(t.id));function or({p:t,q:o}){return t[0]===-174.06&&t[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function Hf(t){return t.p[0]===-184.28&&t.p[1]===9.32&&t.q[0]===-187.71&&t.q[1]===11.38}function k2(t,o,e,n){const s=(c,a)=>new e0(t.p[0]+t.d[0]*(o+c)+t.n[0]*n,e+a,t.p[1]+t.d[1]*(o+c)+t.n[1]*n);for(const c of[-1,1]){const a=s(.049*c,0),f=new qs([s(0,-.094),a,s(0,.094)]);Le.push(new Es(f,2,.008,6,!1))}}function Of(t){return t.p[0]===-191.19&&t.p[1]===14.76&&t.q[0]===-193.54&&t.q[1]===16.05}function Yf(t,o,e){const n=so,s=n+2.035,c=.6,a=.495,f=.58,d=(v,h,r)=>[o.p[0]+v*o.d[0]+h*o.n[0],r,o.p[1]+v*o.d[1]+h*o.n[1]],u=(v,h,r,l,i)=>t.painted.quad(d(v,r,i),d(v,l,i),d(h,l,i),d(h,r,i)),p=t.timberDark.seed;for(const v of[.4,2.3]){const h=Math.min(Math.max(v,c),o.len-c);t.timberDark.seed=11,e(t.timberDark,h-a,h+a,-.006,.028,n,s),t.timberDark.seed=10;for(const l of[-1,1]){const i=h+l*a*.5;Qe(t,e,i-a*.5+.004,i+a*.5-.004,n+.024,s-.018,.026,t.timberDark),e(t.timberDark,i-.242,i+.242,.058,.069,n+.87,n+.928);const m=h+l*(a+f)*.5;e(t.painted,m-.0425,m+.0425,-.006,.11,n,s+.075)}e(t.painted,h-f,h+f,-.006,.132,n,n+.025);const r=l=>s-.105*((l-h)/a)**2;for(let l=0;l<16;l++){const i=h-a+l*a/8,m=i+a/8,w=r(i),b=r(m);t.painted.quad(d(m,.11,b),d(i,.11,w),d(i,.11,s+.075),d(m,.11,s+.075)),t.painted.quad(d(m,.11,b),d(m,0,b),d(i,0,w),d(i,.11,w))}e(t.painted,h-f,h+f,-.006,.145,s+.075,s+.115),u(h-f,h+f,.11,.145,s+.075)}t.timberDark.seed=p}const nr=zs.find(t=>t.id==="6165501UF1366N_part5").ring,Sa=nr.slice(38,42),Ss=zs.find(t=>t.id==="6165501UF1366N_part1").ring.slice(3),Ba=(t,o)=>t[0]===o[0]&&t[1]===o[1];function Xf(t){for(let o=32;o<=36;o++)if(Ba(t.p,nr[o])&&Ba(t.q,nr[o+1]))return!0;return!1}const z2=3.26;function Zf(t,o){const e=z2,n=e+.14,s=(z,q)=>{const _=Math.hypot(q[0]-z[0],q[1]-z[1]),R=[(q[0]-z[0])/_,(q[1]-z[1])/_],D=[R[1],-R[0]];return{p:z,q,d:R,n:D,len:_,H:o,kind:"pool"}},[c,a,f,d]=Sa;for(const z of[s(c,a),s(a,f),s(f,d)])t.stucco.quad([z.q[0],e,z.q[1]],[z.p[0],e,z.p[1]],[z.p[0],o,z.p[1]],[z.q[0],o,z.q[1]]),sr(t,z);const u=s(a,f),p=Wo(u),v=(z,q)=>[a[0]+z*u.d[0]+q*u.n[0],a[1]+z*u.d[1]+q*u.n[1]],h=(z,q,_)=>{const[R,D]=v(z,q);return[R,_,D]},r=(z,q,_,R,D,W)=>z.quad(h(q,R,W),h(q,D,W),h(_,D,W),h(_,R,W)),l=[c,a,f,d,v(4.18,1.94),v(.045,1.94)];t.painted.horizontal(l,e,!1),t.terra.horizontal(l,n);for(let z=3;z<l.length;z++){const[q,_]=l[z],[R,D]=l[(z+1)%l.length];t.painted.quad([q,e,_],[R,e,D],[R,n,D],[q,n,_])}const i=(z,q,_,R,D)=>{const W=(V,U,$,Q)=>[[V-.036,$],[V+.036,$],[V+.036,Q],[V-.036,Q]].map(([l0,S0])=>[z.p[0]+l0*z.d[0]+S0*z.n[0],U,z.p[1]+l0*z.d[1]+S0*z.n[1]]),C=W(q,e-.72,R+.021,R+.067),j=W(_,e,D-.021,D),N=t.timberDark,B=W(q,e-.774,R,R+.067);Wo(z)(N,q-.036,q+.036,R,R+.067,e-.774,e-.72),N.quad(B[0],B[3],B[2],B[1]),N.quad(C[0],C[3],C[2],C[1]),N.quad(j[0],j[1],j[2],j[3]);for(let V=0;V<4;V++){const U=(V+1)%4;N.quad(C[V],C[U],j[U],j[V])}};i(s(Ss[1],Ss[2]),.0625,.306,.11,.173),i(s(Ss[2],Ss[3]),1.24,1.046,0,.203),p(t.eaveClay,.045,4.18,1.936,1.965,n-.024,n+.021),r(t.eaveClay,.045,4.18,1.936,1.965,n-.024);for(const z of[1,2.8]){const q=n+2.04;p(t.timberDark,z-.47,z+.47,-.003,.027,n,q);for(const _ of[-1,1]){const R=z+.235*_;Qe(t,p,R-.231,R+.231,n+.015,q-.012,.026,t.timberDark),p(t.timberDark,R-.23,R+.23,.059,.072,n+.86,n+.919);const D=z+_*.5;p(t.painted,D-.03,D+.03,0,.081,n,q+.06)}p(t.painted,z-.47,z+.47,0,.081,q,q+.06),r(t.painted,z-.47,z+.47,.027,.081,q)}const m=[.3,2,3.81],w=1.82,b=n+2.08,x=n+2.7,k=n+2.22,S=2.06,M=z=>x+(k-x)*z/S,g=n+.055,y=n+.83;for(const z of m)p(t.timberDark,z-.053,z+.053,w-.053,w+.053,n,b);const A=(z,q,_,R)=>{for(const D of[g,y])p(t.timberDark,z,q,_,R,D,D+.053),r(t.timberDark,z,q,_,R,D);for(let D=1;D<=9;D++){const W=R-_>q-z?(z+q)/2:z+(q-z)*D/10,C=R-_>q-z?_+(R-_)*D/10:(_+R)/2;p(t.timberDark,W-.019,W+.019,C-.019,C+.019,g+.053,y)}};for(let z=1;z<m.length;z++)A(m[z-1]+.053,m[z]-.053,w-.032,w+.032);for(const z of[m[0],m[2]])A(z-.032,z+.032,0,w-.053);const I=.18,E=3.96,G=z=>M(z)-.08,T=(z,q,_,R,D,W,C)=>{const j=[[q,R],[_,R],[_,D],[q,D]],N=j.map(([U,$])=>h(U,$,W($))),B=j.map(([U,$])=>h(U,$,C($)));z===t.roof&&t.roof.quad(N[0],N[1],N[2],N[3]);const V=z===t.roof?t.painted:z;V.quad(B[0],B[3],B[2],B[1]);for(let U=0;U<4;U++){const $=(U+1)%4;V.quad(B[U],B[$],N[$],N[U])}};T(t.roof,I,E,0,S,M,G),T(t.timberDark,I,E,w-.07,w+.07,G,()=>b);for(let z=0;z<7;z++){const q=m[0]+(m[2]-m[0])*z/6,_=R=>G(R)-.082;T(t.timber,q-.043,q+.043,0,w-.07,G,_),T(t.timber,q-.043,q+.043,w+.07,S-.018,G,_)}for(let z=0;z<18;z++){const q=I+(z+.5)*.21,_=S+.096+.008*Math.sin(4.1*z),R=(D,W,C=0)=>{const j=Math.PI*D/8;return h(q-(.098-C)*Math.cos(j),W,M(W)-.012+(.089-C)*Math.sin(j))};for(let D=0;D<8;D++){const W=R(D,_),C=R(D+1,_),j=R(D,_,.021),N=R(D+1,_,.021),B=S-.25;t.eaveClay.quad(R(D,B),R(D+1,B),C,W),t.eaveClay.quad(j,N,R(D+1,B,.021),R(D,B,.021)),t.eaveClay.quad(W,C,N,j),t.eaveClay.quad(R(D,B,.021),R(D+1,B,.021),R(D+1,B),R(D,B))}for(const D of[0,8]){const W=R(D,_),C=R(D,_,.021),j=R(D,S),N=R(D,S,.021);D===0?t.eaveClay.quad(j,W,C,N):t.eaveClay.quad(N,C,W,j)}}}function ac(t){return t.p[0]===-189.03&&t.p[1]===12.63&&t.q[0]===-191.57&&t.q[1]===14.07}function Kf(t,o,e,n){const s=so,c=2.91,a=.715,f=.935,d=(h,r,l)=>[o.p[0]+o.d[0]*(n+h)+o.n[0]*r,l,o.p[1]+o.d[1]*(n+h)+o.n[1]*r],u=t.timberDark.seed;t.timberDark.seed=11,e(t.timberDark,n-a,n+a,-.006,.028,s,c),t.timberDark.seed=10;for(let h=0;h<4;h++){const r=n-a+h*a/2;Qe(t,e,r+.004,r+a/2-.004,s+.018,c-.004,.026,t.timberDark),e(t.timberDark,r+.004,r+a/2-.004,.059,.069,s+.86,s+.917)}t.timberDark.seed=u;for(const h of[-1,1]){const r=n+h*a,l=n+h*f;e(t.painted,Math.min(r,l),Math.max(r,l),-.006,.345,s,3)}const p=h=>c-.1*(h/a)**2;for(let h=0;h<16;h++){const r=a*(h/8-1),l=a*((h+1)/8-1),i=p(r),m=p(l);t.painted.quad(d(l,.345,m),d(r,.345,i),d(r,.345,3),d(l,.345,3)),t.painted.quad(d(l,.345,m),d(l,0,m),d(r,0,i),d(r,.345,i))}const v=(h,r,l,i)=>{e(t.painted,n-h,n+h,0,r,l,i),t.painted.quad(d(-h,0,l),d(-h,r,l),d(h,r,l),d(h,0,l))};v(1.04,.915,3,3.105),v(1.165,1.018,3.105,3.18)}function Jf(t,o,e,n){if(!ac(o))return;const s=3.4,c=5.45;e(t.timberDark,n-.424,n+.424,.016,.039,s,c);for(const h of[-1,1]){const r=n+h*.212;Qe(t,e,r-.206,r+.206,s+.008,c-.006,.038,t.timberDark),e(t.timberDark,r-.204,r+.204,.071,.081,s+1.29,s+1.35)}const a=(h,r,l)=>[o.p[0]+o.d[0]*(n+h)+o.n[0]*l,r,o.p[1]+o.d[1]*(n+h)+o.n[1]*l],f=h=>c-.092*(h/.425)**2;for(let h=0;h<13;h++){const r=.85*(h/13-.5),l=.85*((h+1)/13-.5),i=f(r),m=f(l);t.painted.quad(a(l,m,.17),a(r,i,.17),a(r,c,.17),a(l,c,.17)),t.painted.quad(a(l,m,.17),a(l,m,0),a(r,i,0),a(r,i,.17))}const d=(h,r,l,i)=>{e(t.painted,n-h,n+h,0,r,l,i),t.painted.quad(a(-h,l,0),a(-h,l,r),a(h,l,r),a(h,l,0))};d(.61,.25,c+.17,c+.228),d(.533,.182,c+.228,c+.352),d(.688,.32,c+.352,c+.422);const u=(h,r,l)=>[a(-h,l,0),a(h,l,0),a(h,l,r),a(-h,l,r)],p=u(.56,.226,c+.422),v=u(.406,.136,c+.623);for(let h=1;h<4;h++){const r=(h+1)%4;t.painted.quad(p[h],p[r],v[r],v[h])}t.painted.quad(v[0],v[1],v[2],v[3]),e(t.painted,n-.95,n+.95,.938,.982,3.18,3.276);for(let h=1;h<=13;h+=2)k2(o,n-.91+h*.12,3.755,.91)}function Qf(t,o){const e=io.awnings.find(v=>v.id==="np-awning-blue-stripes"),n=Wo(o),s=o.len/2,c=o.len*75/328,a=(v,h,r)=>[o.p[0]+o.d[0]*v+o.n[0]*h,r,o.p[1]+o.d[1]*v+o.n[1]*h],f=so,d=f+e.height+e.drop,u=d+.17,p=Math.min(o.H-.35,5.54);for(const[v,h]of[[f,d-.44],[u,p]]){n(t.timberDark,s-c,s+c,-.01,.024,v,h+.105);for(let w=0;w<4;w++){const b=s-c+w*c/2;Qe(t,n,b+.005,b+c/2-.005,v,h,.022)}for(const w of[-1,1]){const b=s+w*(c+.105);n(t.painted,b-.105,b+.105,-.01,.155,v,h+.12)}const r=c+.21,l=w=>h+.095*(1-((w-s)/r)**2),i=v===u?.32:.21,m=v===u?.224:.2;for(let w=0;w<16;w++){const b=s-r+w*r/8,x=b+r/8,k=l(b),S=l(x),M=t.painted;M.quad(a(x,.16,S),a(b,.16,k),a(b,.16,k+.15),a(x,.16,S+.15)),M.quad(a(x,.16,S),a(x,0,S),a(b,0,k),a(b,.16,k)),M.quad(a(x,i,S+.15),a(b,i,k+.15),a(b,i,k+m),a(x,i,S+m)),M.quad(a(x,i,S+m),a(b,i,k+m),a(b,0,k+m),a(x,0,S+m)),M.quad(a(x,i,S+.15),a(x,.16,S+.15),a(b,.16,k+.15),a(b,i,k+.15))}for(const w of[-1,1]){const b=s+w*r;if(v===u){const x=(k,S,M)=>{const[g,y]=w>0?[0,k]:[k,0];t.painted.quad(a(b,g,S),a(b,y,S),a(b,y,M),a(b,g,M))};x(.16,h,h+.15),x(i,h+.15,h+m)}else n(t.painted,b-.006,b+.006,0,.21,h,h+.2)}}n(t.painted,s-c-.26,s+c+.26,-.01,.275,u-.1,u);for(const v of[u+.06,u+.76]){n(t.ironB,s-c-.08,s+c+.08,.215,.242,v,v+.026);for(const h of[-1,1]){const r=s+h*(c+.07);n(t.ironB,r-.012,r+.012,.14,.24,v,v+.026)}}for(let v=-8;v<=8;v++){const h=s+v*c/8;n(t.ironB,h-.009,h+.009,.219,.237,u,u+.78),v%2===0&&Math.abs(v)<8&&k2(o,h,u+.39,.228)}}function td(t){const o=io.arches.find(k=>k.id==="np-alley-arch"),[e,n]=o.from,[s,c]=o.to,a=Math.hypot(s-e,c-n),f=a/2,d=o.depth/2,u=(s-e)/a,p=(c-n)/a,v=(f*f+o.rise*o.rise)/(2*o.rise),h=k=>o.height+o.rise-v+Math.sqrt(v*v-k*k),r=(u*(-184.11-s)+p*(4.2-c))/(-p*(-184.11-s)+u*(4.2-c)),l=k=>Math.max(-d,(k-f+.002)/r),i=(k,S,M)=>[e+u*(k+f)-p*S,M,n+p*(k+f)+u*S],m=t.painted,w=k=>[i(k,l(k),h(k)),i(k,d,h(k)),i(k,d,h(k)-.04),i(k,l(k),h(k)-.04)],b=Array.from({length:33},(k,S)=>a*S/32-f);b.push(f-.002-d*r),b.sort((k,S)=>k-S);let x=w(-f);m.quad(x[3],x[2],x[1],x[0]);for(const k of b.slice(1)){const S=w(k);for(let M=0;M<4;M++){const g=(M+1)%4;m.quad(x[M],x[g],S[g],S[M])}x=S}m.quad(x[0],x[1],x[2],x[3]);for(const k of[-1,1]){const S=k*(f-.05),M=.037,g=[[-M,-M],[-M,M],[M,M],[M,-M]],y=g.map(([I,E])=>i(S+I,E,-.03)),A=g.map(([I,E])=>i(S+I,E,h(S+I)-.035));for(let I=0;I<4;I++){const E=(I+1)%4;m.quad(y[I],y[E],A[E],A[I])}m.quad(A[0],A[1],A[2],A[3])}}function gi(t,o=!1){const e=o?"np-awning-blue-stripes":"np-awning-grey",n=io.awnings.find(w=>w.id===e),[s,c]=n.wall,a=Math.hypot(c[0]-s[0],c[1]-s[1]),f=[(c[0]-s[0])/a,(c[1]-s[1])/a],d=n.out,u=Wo({p:s,d:f,n:d}),p=o?n.depth:Math.min(1.85,n.depth),v=(o?so:1.22-.82)+n.height+n.drop,h=v-n.drop*p/n.depth,r=new jt,l=(w,b,x)=>[s[0]+f[0]*w+d[0]*b,x,s[1]+f[1]*w+d[1]*b],i=l(0,p,h),m=l(a,p,h);r.quad(i,m,l(a,0,v),l(0,0,v)),r.quad(l(0,p,h-.22),l(a,p,h-.22),m,i),u(t.painted,0,a,-.018,.065,v-.055,v+.028),u(t.painted,0,a,p-.072,p+.008,h-.04,h+.02);for(const w of[.06,a-.06])u(t.ironB,w-.014,w+.014,-.01,.046,h-.04,v),u(t.ironB,w-.014,w+.014,.045,p-.06,h-.035,h-.008);return r}function P2(t,o,e,n,s,c,a,f){for(const l of[e,n-.05])o(f,l,l+.05,a,a+.035,s,c);for(const l of[s,c-.06])o(f,e+.05,n-.05,a,a+.035,l,l+.06);const d=t.d[0]*t.n[1]-t.d[1]*t.n[0]>0,u=e+.046,p=n-.046,v=(l,i,m)=>[t.p[0]+l*t.d[0]+(a+i)*t.n[0],m,t.p[1]+l*t.d[1]+(a+i)*t.n[1]],h=Math.round((c-s-.12)/.055),r=(c-s-.12)/h;for(let l=0;l<h;l++){const i=s+.06+l*r,m=[[.033,i],[.011,i+r],[.002,i+r],[.024,i]];for(let w=0;w<4;w++){const[b,x]=m[w],[k,S]=m[(w+1)%4],M=d?u:p,g=d?p:u;f.quad(v(M,b,x),v(g,b,x),v(g,k,S),v(M,k,S))}}}function ed(t,o,e){const[n,s]=io.awnings.find(u=>u.id==="np-awning-grey").wall,c=((n[0]+s[0])*.5-o.p[0])*o.d[0]+((n[1]+s[1])*.5-o.p[1])*o.d[1],a=Math.hypot(n[0]-s[0],n[1]-s[1])*.3,f=v1,d=f+2.21;e(t.glass,c-a,c+a,-.01,.012,f,d),e(t.timberDark,c-.028,c+.028,.008,.052,f,d),e(t.timberDark,c-a,c+a,.008,.05,f,f+.095),e(t.timberDark,c-a,c+a,.008,.05,d-.074,d),e(t.painted,c-a-.08,c+a+.08,-.008,.135,f,f+.031),e(t.painted,c-a-.08,c+a+.08,-.008,.118,d,d+.093);for(const u of[-1,1]){const p=c+u*a;e(t.timberDark,p-.04,p+.04,-.008,.077,f+.03,d);const v=p-u*.05;e(t.timber,v-.012,v+.012,.01,.038,f+.095,d-.074),e(t.timberDark,v-.009,v+.009,.037,.048,f+.095,d-.074);const h=p+u*.23;e(t.timberDark,h-.184,h+.184,-.008,.023,f+.05,d-.02),P2(o,e,h-.184,h+.184,f+.05,d-.02,.022,t.timber);for(const r of[f+.26,d-.26])e(t.ironB,p-.054,p+.054,.036,.086,r,r+.047)}}function od(t,o,e,n,s){const c=a=>{const f=a.map(([r,l,i])=>{const m=(w,b)=>[o.p[0]+o.d[0]*(e+w)+o.n[0]*b,r,o.p[1]+o.d[1]*(e+w)+o.n[1]*b];return[m(l,i),m(-l,i),m(-l,-.008),m(l,-.008)]}),d=t.painted,[u,p,v,h]=f[0];d.quad(h,v,p,u);for(let r=1;r<f.length;r++){const l=f[r-1],i=f[r];for(let m=0;m<3;m++)d.quad(l[m],l[m+1],i[m+1],i[m])}d.quad(...f[f.length-1])};c([[n-.45,1.18,.29],[n-.405,1.18,.29],[n-.37,1.105,.18],[n-.27,1.105,.18],[n-.24,1.18,.295],[n-.19,1.18,.295],[n-.16,1.105,.18],[n-.095,1.105,.18],[n-.035,1.21,.335],[n+.009,1.21,.335]]),c([[s+.17,.59,.108],[s+.29,.59,.108],[s+.34,.71,.285],[s+.39,.71,.285],[s+.42,.6,.165],[s+.6,.43,.085]])}function nd(t,o,e,n){const s=Wo(o),c=o.len;if(c<1.4)return;const a=(o.p[0]+o.q[0])/2,f=(o.p[1]+o.q[1])/2,d=$f.some(({box:[h,r,l,i],facing:m})=>a>=h&&a<=l&&f>=r&&f<=i&&m[0]*o.n[0]+m[1]*o.n[1]>.5),u=Math.max(1,Math.floor((c-.6)/2.5)),p=c/u,v=o.H>4.5;for(let h=0;h<u;h++){const r=p*(h+.5),l=or(o),i=h===0&&l?3.62:3.4,m=Of(o),w=o.kind==="pool"&&ac(o),b=l&&h===0||m||w?Lo([...Object.values(t).map(S=>S.idx),Le]):void 0,x=e();if(x<.42?(sn(t,s,r,.95,.85,1.95),e()<.6&&(Qe(t,s,r-.46,r-.01,.86,1.94,.008),Qe(t,s,r+.01,r+.46,.86,1.94,.008)),Ua(t,s,r,.95,.85,1.95,.26),e()<.5&&M2(t,s,r+.85,.32)):x<.62?jf(t,s,r,e()<.5?1:1.4,e):x<.78&&(sn(t,s,r,.6,1.25,1.85),Ua(t,s,r,.6,1.25,1.85,.12)),o.kind==="pool"&&x<.78&&e()<.6&&!d&&!m){const S=Math.min(1,p*.42);_f(t,o,r-S,r+S,2.45,1.15)}b&&(b(),w?Kf(t,o,s,r):m?Yf(t,o,s):ed(t,o,s));const k=l||m?Lo([...Object.values(t).map(S=>S.idx),Le]):void 0;if(v&&o.kind==="pool"&&e()<.5)d?sn(t,s,r,.85,i,5.45):Wf(t,o,r,3.3,Math.min(1.9,p*.8));else if(v){const S=e();if(S<.55){sn(t,s,r,.9,3.55,4.85);const M=wi(e)*1.3+.15,g=wi(e)*1.3+.15;vi(t,o,r-.58,.46,3.55,4.85,Math.PI-M,1),vi(t,o,r+.58,.46,3.55,4.85,g,1)}else S<.75?d?sn(t,s,r,.85,i,5.45):Vf(t,s,r,3.3):S<.85&&(sn(t,s,r,.9,3.55,4.85),Qe(t,s,r-.46,r-.01,3.56,4.84,.06),Qe(t,s,r+.01,r+.46,3.56,4.84,.06))}if(k==null||k(),v&&l&&h!==1){const S=h===0?c*39/355:.75,M=i+1.24;sn(t,s,r,S*2,i,M);for(const g of[-1,1])if(h===0){for(const A of[0,1]){const I=r+g*(A*S/2+.006),E=r+g*((A+1)*S/2-.006);P2(o,s,Math.min(I,E),Math.max(I,E),i+.012,M-.005,.026,t.timberDark)}const y=r+g*S;s(t.timberDark,Math.min(r,y),Math.max(r,y),.056,.071,i+.58,i+.64)}else{const y=r+g*(S+.12),A=y+g*.32;s(t.timberDark,Math.min(y,A),Math.max(y,A),-.005,.012,i,M),Qe(t,s,Math.min(y,A),Math.max(y,A),i,M,.012,t.timberDark)}h===2&&od(t,o,r,i,M)}v&&o.kind==="pool"&&Jf(t,o,s,r),h%3===1&&e()<.7&&Uf(t,s,Math.min(c-.3,r+p*.5),2.25,n,o)}c>3&&e()<.75&&er(t,s,.25,o.H),c>7&&e()<.5&&er(t,s,c-.25,o.H)}function wi(t){return t()}function sr(t,o){const e=Wo(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function b1(t,o,e=1){const s=Math.max(.7,Math.min(2.2,e)),c=(.55+s)*.4,a=o.H-.06,f=(l,i)=>[o.p[0]+o.d[0]*l+o.n[0]*i,o.p[1]+o.d[1]*l+o.n[1]*i],d=f(-.05,.55),u=f(o.len+.05,.55),p=f(o.len+.05,-s),v=f(-.05,-s),h=Math.hypot(.55+s,c);t.roof.quadUV([d[0],a,d[1]],[u[0],a,u[1]],[p[0],a+c,p[1]],[v[0],a+c,v[1]],[0,0],[o.len+.1,0],[o.len+.1,h],[0,h]),t.soffit.quad([u[0],a-.05,u[1]],[d[0],a-.05,d[1]],[v[0],a+c-.05,v[1]],[p[0],a+c-.05,p[1]]),t.soffit.quad([d[0],a-.05,d[1]],[u[0],a-.05,u[1]],[p[0],a+c-.05,p[1]],[v[0],a+c-.05,v[1]]);const r=Wo(o);for(let l=.18;l<o.len-.1;l+=.5)r(t.timberDark,l-.04,l+.04,0,.55-.12,a-.13,a-.05);r(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),r(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[l,i]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let m=.1;m<0;m+=.21){const w=new ao(.036,.04,.05,12,1,!1);w.rotateX(Math.PI/2),w.rotateY(Math.atan2(o.n[0],o.n[1])),w.translate(l+o.d[0]*m-o.n[0]*.028,a+.018,i+o.d[1]*m-o.n[1]*.028),Xs.push(w)}}r(t.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,a+c),r(t.terra,-.06,o.len+.06,-s-.12,-s+.1,a+c-.02,a+c+.07),r(t.terra,-.06,o.len+.06,-s-.08,-s+.06,a+c+.07,a+c+.12);for(const l of[-.05,o.len+.05]){const i=f(l,.55),m=f(l,-s);t.stucco.quad([i[0],a-.05,i[1]],[m[0],a-.05,m[1]],[m[0],a+c-.03,m[1]],[i[0],a-.03,i[1]]),t.stucco.quad([i[0],a-.03,i[1]],[m[0],a+c-.03,m[1]],[m[0],a-.05,m[1]],[i[0],a-.05,i[1]])}}function ls(t,o,e,n,s,c,a,f){const d=new Yn;d.moveTo(-e,n),d.lineTo(-c,n),d.lineTo(-c,a),d.absarc(0,a,c,Math.PI,0,!0),d.lineTo(c,n),d.lineTo(e,n),d.lineTo(e,s),d.lineTo(-e,s),d.lineTo(-e,n);const u=new ps(d,{depth:f,bevelEnabled:!1,curveSegments:28}),[p,v]=h0(t,o,0),h=new to().makeBasis(new e0(t.az,0,-t.ax),new e0(0,1,0),new e0(t.ax,0,t.az));return h.setPosition(p,0,v),u.applyMatrix4(h),u}function Yt(t,o,e,n,s,c,a,f){const[d,u]=h0(o,(e+n)/2,(s+c)/2);t.obox(d,u,o.ax,o.az,n-e,c-s,a,f)}function sd(t){const o=new jt,e=new lo;e.name="architecture";const n=new jt,s={stucco:new jt,painted:new jt,glass:new jt,timber:new jt,timberDark:new jt,ironG:new jt,ironB:new jt,terra:new jt,eaveClay:new jt,roof:new jt,lantern:new jt,ceramic:new jt,rubber:new jt,soffit:new jt,pane:new jt,awning:new jt,shutterG:new jt,coir:new jt,hose:new jt},c=[],a=[],f=[],d=[],u=ne(Ce.origin,Ce.along),p=[];Le=[],Xs=[];const v=Df();for(const H of Zl)v.push([xo(H)]);v.push([xo(zf)]);const h=zs.filter(H=>!H.passage||H.passage==="Calle Elena covered walkway").map(H=>[xo(H.ring),...H.holes.map(xo)]);let r=[];try{r=Cc.difference(Cc.union(h[0],...h.slice(1)),...v)}catch(H){console.warn("pilot: clipping failed",H),r=h.map(J=>J)}const l=(H,J)=>{for(const o0 of zs)if(We(H,J,o0.ring)){const a0=Gn(o0.id)/4294967296;return o0.floors>=2?5.75+a0*.5:o0.floors===1?3.15+a0*.3:2.6}return 5.9};for(const H of r){const J=H[0];if(Math.abs(Mo(J))<1.5)continue;let o0=0,a0=0;for(const D0 of J)o0+=D0[0],a0+=D0[1];o0/=J.length,a0/=J.length;let y0=l(o0,a0);if(!We(o0,a0,J)){const D0=J[0],X0=J[1];y0=l((D0[0]+X0[0])/2+.01,(D0[1]+X0[1])/2+.01)}s.stucco.seed=Gn(String(o0.toFixed(1)))%997/997;const t0=dt(Gn(o0.toFixed(1)+"/"+a0.toFixed(1)))()<.62,x0=H.map((D0,X0)=>{const B0=D0.slice(0,-1),xt=Mo(B0);return(X0===0?xt>0:xt<0)?B0:B0.slice().reverse()}),C0=x0[0],q0=C0.findIndex(D0=>Ba(D0,Sa[0])),U0=q0>=0&&[...Ss,Sa[3]].every((D0,X0)=>Ba(D0,C0[(q0+X0)%C0.length]));U0&&Zf(s,y0);for(const D0 of x0)for(let X0=0;X0<D0.length;X0++){const B0=U0&&D0===C0&&(X0-q0+D0.length)%D0.length<Ss.length,xt=B0?z2:y0,tt=D0[X0],Z0=D0[(X0+1)%D0.length],rt=Z0[0]-tt[0],Pt=Z0[1]-tt[1],Mt=Math.hypot(rt,Pt);if(Mt<.05)continue;const Ot=[rt/Mt,Pt/Mt],Ct=[Ot[1],-Ot[0]],[et,St]=_t(Ye,(tt[0]+Z0[0])/2,(tt[1]+Z0[1])/2),kt=et>-2&&et<32&&Math.abs(St)<12?n:s.stucco,bt=S2(tt,Z0),yt=b2(tt,Z0),Dt=Pf(tt,Z0);Dt?Af(s,{p:tt,d:Ot,n:Ct,len:Mt,H:y0},Dt,a):bt?Cf(s,{p:tt,d:Ot,n:Ct,len:Mt,H:y0},bt==="loggia"):yt!=="traced"&&kt.quad([Z0[0],-.02,Z0[1]],[tt[0],-.02,tt[1]],[tt[0],xt,tt[1]],[Z0[0],xt,Z0[1]],0,-.02);const Lt=(tt[0]+Z0[0])/2+Ct[0]*.5,i0=(tt[1]+Z0[1])/2+Ct[1]*.5;if(Kl(Lt,i0))continue;let R0="back";for(const ce of Zo)as(ce,Lt,i0).d<ce.front+.6&&(R0="lane");Lt>ee.x0&&Lt<ee.x1&&i0>ee.z0&&i0<ee.z1&&(R0="pool");{const ce=i0>68?Yc:Oc,se=ce[0]-Lt,Ft=ce[1]-i0,Jt=Math.hypot(se,Ft);R0==="back"&&Jt<30&&(se*Ct[0]+Ft*Ct[1])/Jt>.55&&Mt>2.5&&(R0="pool")}const J0=Ao(bo[0],Lt,i0,.6)||Ao(bo[1],Lt,i0,.8)||Ao(bo[3],Lt,i0,.8);J0&&(R0="back");const it=Tl(Lt,i0)||yt==="traced"?Lo([...Object.values(s).map(ce=>ce.idx),Le,Xs,a]):void 0,zt={p:tt,q:Z0,d:Ot,n:Ct,len:Mt,H:y0,kind:R0};let we=.2;{const ce=(tt[0]+Z0[0])/2,se=(tt[1]+Z0[1])/2;for(;we<8&&We(ce-Ct[0]*we,se-Ct[1]*we,J);)we+=.2}if(R0==="back"&&!J0&&D0===x0[0]&&Mt>2.4){const ce=(tt[0]+Z0[0])/2+Ct[0]*1.6,se=(tt[1]+Z0[1])/2+Ct[1]*1.6;let Jt=ce>T1.x0-12&&ce<T1.x1+12&&se>T1.z0-12&&se<T1.z1+12&&!mi(r,ce,se);for(const me of bo)Ao(me,ce,se,.6)&&(Jt=!1);Jt&&Ff(s,zt,dt(Gn("b"+tt[0].toFixed(2)+","+tt[1].toFixed(2))))}if(Hf(zt))Qf(s,zt),f.push({p:tt,q:Z0,n:Ct,top:Math.min(y0,3.2)});else if(R0==="lane"||R0==="pool"){const ce=dt(Gn(tt[0].toFixed(2)+","+tt[1].toFixed(2))),se=Dt?Lo([...Object.values(s).map(Ft=>Ft.idx),Le,a]):void 0;nd(s,zt,ce,a),se==null||se(),ce()<.35&&Mt>2&&f.push({p:tt,q:Z0,n:Ct,top:Math.min(y0,3.2),hidden:!!Dt,shadeHost:or(zt)})}B0||D0!==x0[0]||(yt||or(zt)||Xf(zt)||ac(zt)?sr(s,zt):t0||R0==="lane"||R0==="pool"?Mt>.8&&b1(s,zt,we/2-.05):bt==="loggia"?Lf(s,zt):Mt>.3&&sr(s,zt)),it==null||it()}if(t0&&Math.abs(Mo(J))>28&&We(o0,a0,J)){const D0=dt(Gn("ch"+o0.toFixed(1))),X0=o0+(D0()-.5)*1.5,B0=a0+(D0()-.5)*1.5;We(X0,B0,J)&&Nf(s,X0,B0,y0-.1,1.7+D0()*.5)}try{const D0=U0?Sa.slice(0,3).concat([...C0.slice(q0),...C0.slice(0,q0)].slice(Ss.length)):C0;s.painted.horizontal(D0,y0,!0,void 0,x0.slice(1))}catch{}}const i=Et,m=6.15,w=Fo;s.painted.horizontal(Me(i,0,w,-$t-.26,$t+.26),Rn,!1),Yt(s.stucco,i,0,w,-$t-.3,$t+.3,Rn,m);const{risers:b,rampLength:x,rampAcross:k}=co.level,S=(H,J,o0,a0)=>{const y0=Me(i,H,J,o0,a0);for(let t0=0;t0<4;t0++){const[x0,C0]=y0[t0],[q0,U0]=y0[(t0+1)%4];s.terra.quad([x0,0,C0],[x0,Tt,C0],[q0,Tt,U0],[q0,0,U0])}s.terra.horizontal(y0,0,!1)};S(b[2]+.04,w,-$t,k[0]),S(co.level.rampLength,w,k[0],$t),S(Te.a0,Te.a1,-Te.hw,Te.hw);const M=Tt/b.length;for(let H=0;H<2;H++){const J=b[H];Yt(s.painted,i,J,b[H+1],-$t,k[0],0,(H+1)*M-.03),Yt(s.terra,i,J+.04,b[H+1],-$t,k[0],(H+1)*M-.03,(H+1)*M),Yt(s.painted,i,J,J+.04,-$t,k[0],(H+1)*M-.03,(H+1)*M+.004)}Yt(s.painted,i,b[2],b[2]+.04,-$t,k[0],0,Tt+.004);{const H=k[0],J=$t,o0=h0(i,0,H),a0=h0(i,0,J),y0=h0(i,x,H),t0=h0(i,x,J);s.rubber.quad([o0[0],.005,o0[1]],[a0[0],.005,a0[1]],[t0[0],Tt,t0[1]],[y0[0],Tt,y0[1]]),s.painted.quad([o0[0],0,o0[1]],[y0[0],0,y0[1]],[y0[0],Tt,y0[1]],[o0[0],.005,o0[1]])}const g=[];g.push(ls(i,-.3,$t+.3,0,m,$t-.05,1.72,.3)),g.push(ls(i,w-.3,$t+.3,Tt-.01,m,1.15,Tt+1.42,.32));for(const[H,J]of[[w-.36,w-.3],[w+.02,w+.08]])for(const o0 of[-1,1]){const a0=o0<0?-$t:1.15,y0=o0<0?-1.15:$t;Yt(s.painted,i,H,J,a0,y0,Tt+1.37,Tt+1.45),s.painted.horizontal(Me(i,H,J,a0,y0),Tt+1.37,!1)}for(const H of[-1,1])Yt(s.painted,i,w-.36,w+.08,H*1.15-.04,H*1.15+.04,Tt+1.37,Tt+1.45);for(const H of[-1,1])Yt(s.painted,i,-.36,-.28,H*($t-.05),H*($t+.3),1.67,1.75);const y=Te;Yt(s.stucco,i,y.a0,y.a1+.3,-y.hw-.3,-y.hw,0,3.4);const A=(H,J,o0,a0,y0,t0,x0)=>{const C0=y0>0?Math.min(o0,y.a1-.205):o0;Yt(H,i,J,C0,y.hw-y0,y.hw-a0,t0,x0),t0>0&&H.horizontal(Me(i,J,C0,y.hw-y0,y.hw-a0),t0,!1)},I=.165;A(s.stucco,y.a0,y.a1+.3,-.3,-I,0,3.4);let E=y.a0;for(const[H,J,o0,a0]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const y0=H-J,t0=H+J;A(s.stucco,E,y0,-I,0,0,3.4),A(s.terra,y0,t0,-I,0,0,Tt+.04);const x0=new Yn;x0.moveTo(-J,o0),x0.quadraticCurveTo(0,o0+2*a0,J,o0),x0.lineTo(J,3.4),x0.lineTo(-J,3.4),x0.closePath();const C0=new ps(x0,{depth:I,bevelEnabled:!1,curveSegments:16}),[q0,U0]=h0(i,H,y.hw);C0.applyMatrix4(new to().makeBasis(new e0(i.ax,0,i.az),new e0(0,1,0),new e0(i.cx,0,i.cz)).setPosition(q0,0,U0)),g.push(C0);for(let D0=0;D0<8;D0++){const X0=1.38+.084*D0;A(s.ceramic,H-.04,H+.04,-I,-I+.012,X0,X0+.081)}E=t0}A(s.painted,11.4,12.16,0,.07,2.52,2.63),A(s.painted,11.36,12.17,0,.1,2.63,2.68),A(s.stucco,E,12.33,-I,0,0,3.4),A(s.stucco,12.71,y.a1+.3,-I,0,0,3.4),A(s.stucco,12.33,12.71,-I,0,0,.82),A(s.stucco,12.33,12.71,-I,0,2.46,3.4),A(s.timberDark,12.33,12.71,-I,-.12,.82,2.46),Ua(s,A,12.52,.38,.85,2.43,.095,!0);const G=k1.opening/2+k1.pierWidth/2,T=.075,z=G-k1.pierWidth/2,q=(z+T)/2,_=Tt+2,R=_-Tt-.06,D=R/2,W=y.a1;for(const H of[-G,0,G]){const J=H===0?T:k1.pierWidth/2;Yt(s.painted,i,W-.13,W+.13,H-J,H+J,Tt,_),Yt(s.painted,i,W-.17,W+.17,H-J-.04,H+J+.04,_-.055,_)}const C=(H,J,o0,a0,y0,t0)=>{const x0=C0=>{const q0=Math.abs(C0),U0=q0<a0?q0/a0:1+(q0-a0)/(o0-a0);return y0+t0*(.74-.26*Math.cos(U0*Math.PI))};for(const C0 of[!1,!0]){const q0=new Yn,U0=C0?.36:.28;q0.moveTo(-o0,C0?x0(-o0)-.044:y0);for(let xt=1;xt<=24;xt++){const tt=o0*(xt/12-1);q0.lineTo(tt,C0?x0(tt)-.044:y0)}for(let xt=24;xt>=0;xt--){const tt=o0*(xt/12-1);q0.lineTo(tt,x0(tt)-(C0?0:.044))}q0.closePath();const D0=new ps(q0,{depth:U0,bevelEnabled:!1}),[X0,B0]=h0(i,H-U0/2,J);D0.applyMatrix4(new to().makeBasis(new e0(-i.cx,0,-i.cz),new e0(0,1,0),new e0(i.ax,0,i.az)).setPosition(X0,0,B0)),g.push(D0)}};C(W,0,y.hw,q,_,.16);for(const H of[-1,1]){const J=H*q,o0=(z-T)/2,a0=J-.0425,y0=J+.0425,t0=_+.014;Yt(s.ironB,i,W-.151,W-.138,a0,y0,t0,t0+.08),s.ironB.horizontal(Me(i,W-.151,W-.138,a0,y0),t0,!1);const x0=(U0,D0,X0,B0)=>Yt(s.ironB,i,W-D0,W+D0,J+U0-D0,J+U0+D0,Tt+X0,Tt+B0);for(const U0 of[-1,1]){x0(U0*(o0-.02),.019,.05,R);const D0=U0*(o0-.02)*.63;x0(D0,.011,.05,D-.042),x0(D0,.011,D+.042,R);const[X0,B0]=h0(i,W,J+D0),xt=new Zn(.045,.01,6,16);xt.rotateY(Math.atan2(-i.cz,i.cx)).translate(X0,Tt+D,B0),Le.push(xt),x0(U0*(o0-.02)*.31,.009,.05,R);for(const tt of[-1,1]){const Z0=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([rt,Pt])=>{const[Mt,Ot]=h0(i,W,J+U0*rt);return new e0(Mt,Tt+D+tt*Pt,Ot)});Le.push(new Es(new qs(Z0),14,.007,5,!1))}}x0(0,.01,.05,R);const C0=J+H*(o0-.02),q0=J-H*(o0-.055);Yt(s.ironB,i,W-.041,W+.029,q0-.05,q0+.05,Tt+D-.15,Tt+D+.025);for(const U0 of[.17,R-.405]){Yt(s.ironB,i,W-.031,W+.031,C0-.049,C0+.049,Tt+U0,Tt+U0+.045);const[D0,X0]=h0(i,W-.028,C0);Le.push(Ko([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],D0,Tt+U0-.02,X0,10))}for(const U0 of[.05,R-.045])Yt(s.ironB,i,W-.034,W+.034,J-o0,J+o0,Tt+U0,Tt+U0+.045)}const j=Je,N=Tt+2.25;for(const H of[-1,1]){const J=(y0,t0,x0,C0,q0,U0,D0)=>Yt(y0,i,t0,x0,H>0?C0:-q0,H>0?q0:-C0,U0,D0);J(s.stucco,j.a0,j.a1+.3,j.hw,j.hw+.3,0,N),J(s.painted,j.a0,j.a1+.3,j.hw-.04,j.hw+.34,N,N+.07),J(s.painted,j.a0+.3,j.a1-.3,j.path,j.path+.1,Tt,Tt+.16);const o0=h0(i,H>0?j.a0+.4:j.a1-.4,H*j.hw),a0=h0(i,H>0?j.a1-.4:j.a0+.4,H*j.hw);f.push({p:o0,q:a0,n:[-i.cx*H,-i.cz*H],top:N+.05});for(let y0=j.a0+.6;y0<j.a1-.4;y0+=.6){const[t0,x0]=h0(i,y0,H*(j.path+j.hw)/2+H*.05);d.push({x:t0,z:x0,nx:i.cx*H,nz:i.cz*H,width:j.hw-j.path-.12,lane:"garden",s:y0})}}for(const H of[-1,1]){const J=(y0,t0,x0,C0,q0,U0,D0)=>Yt(y0,i,t0,x0,H>0?C0:-q0,H>0?q0:-C0,U0,D0);J(s.stucco,y.a0,y.a1+.3,y.hw,y.hw+.3,3.4,6.14),J(s.painted,y.a0,y.a1+.32,y.hw-.025,y.hw+.32,6.14,6.22),J(s.stucco,y.a1+.1,y.a1+.3,y.hw+.3,j.hw,0,6.14),J(s.painted,y.a1+.08,y.a1+.32,y.hw+.32,j.hw,6.14,6.22),J(s.stucco,j.a0,j.a1+.3,j.hw,j.hw+.3,N+.07,6.14),J(s.painted,j.a0,j.a1+.3,j.hw-.025,j.hw+.32,6.14,6.22);const o0=y.a1-(H>0?.98:1.38),a0=H>0?3.63:3.82;J(s.timberDark,o0-.44,o0+.44,y.hw-.055,y.hw,a0,5.25);for(let y0=0;y0<2;y0++){const t0=o0-.395+.405*y0;J(s.shutterG,t0,t0+.385,y.hw-.071,y.hw-.055,a0+.04,5.21)}J(s.terra,o0-.5,o0+.5,y.hw-.2,y.hw,a0-.065,a0),s.painted.horizontal(Me(i,o0-.5,o0+.5,H*y.hw,H*(y.hw-.2)),a0-.065,!1);for(let y0=-4;y0<=4;y0++)J(s.ironB,o0+y0*.11-.009,o0+y0*.11+.009,y.hw-.168,y.hw-.15,a0,a0+.88);J(s.ironB,o0-.46,o0+.46,y.hw-.18,y.hw-.14,a0+.88,a0+.915);for(const y0 of[o0-.46,o0+.44])J(s.ironB,y0,y0+.02,y.hw-.14,y.hw,a0+.88,a0+.915)}{const o0=(a0,y0,t0,x0,C0,q0)=>Yt(a0,i,27.85-x0,27.85+x0,-.52+y0,-.52+t0,C0,q0);for(const a0 of[-1,1]){const y0=a0*.575;o0(s.painted,Math.min(.99*a0,1.54*a0),Math.max(.99*a0,1.54*a0),.14,0,2.56);for(let t0=-3;t0<=3;t0++){const x0=y0+t0*.135;o0(s.ironB,x0-.013,x0+.013,.017,.04,2.3)}for(const t0 of[.04,2.26])o0(s.ironB,y0-.415,y0+.415,.021,t0,t0+.04);if(a0<0)for(let t0=0;t0<6;t0++){const x0=y0-.405+t0*.135;Yt(s.timber,i,27.85+.028,27.85+.075,-.52+x0,-.52+x0+.133,0,2.3)}}o0(s.painted,-.16,.16,.14,0,2.3),o0(s.painted,-.99,.99,.14,2.3,2.56),C(27.85,-.52,1.27,.575,2.56,.16),Yt(s.painted,i,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Yt(s.stucco,i,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const B=zs.find(H=>H.id==="6265201UF1366N_part2");if(B){const[H,J]=[...B.ring].sort((tt,Z0)=>_t(i,...tt)[0]-_t(i,...Z0)[0]).slice(0,2).sort((tt,Z0)=>_t(i,...tt)[1]-_t(i,...Z0)[1]),o0=J[0]-H[0],a0=J[1]-H[1],y0=Math.hypot(o0,a0),t0=y0/2,x0=ne([(H[0]+J[0])/2,(H[1]+J[1])/2],[a0,-o0]),C0=(tt,Z0,rt,Pt,Mt,Ot,Ct)=>Yt(tt,x0,Z0,rt,Pt,Mt,Ot,Ct),q0=2.17,U0=1.08,D0=4.22,X0=5.7,B0=6.06,xt=2.2;g.push(ls(x0,0,t0,0,D0,U0,q0,.32)),C0(s.stucco,.32,xt,-t0,t0,q0+U0,B0),s.soffit.horizontal(Me(x0,.32,xt,-U0,U0),q0+U0,!1),C0(s.painted,0,.32,-t0,t0,X0,B0),C0(s.painted,-.035,.32,-.083,.083,D0,X0),C0(s.painted,-.055,0,-t0,t0,X0,X0+.07),C0(s.painted,-.052,0,-t0,t0,D0-.1,D0),C0(s.ironB,-.065,0,-.054,.054,3.55,3.92),C0(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),C0(s.pane,-.342,-.158,-.092,.092,3.51,3.83),C0(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),C0(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const tt of[-.092,.092])C0(s.ironB,-.353,-.329,tt-.012,tt+.012,3.51,3.83);for(const tt of[-1,1]){const Z0=(rt,Pt,Mt,Ot,Ct,et,St)=>C0(rt,Pt,Mt,tt>0?Ot:-Ct,tt>0?Ct:-Ot,et,St);Z0(s.stucco,.32,xt,U0,t0,0,q0+U0),Z0(s.painted,0,.32,t0-.16,t0,D0,X0),Z0(s.timberDark,.12,.32,.083,t0-.16,D0,X0);for(let rt=0;rt<3;rt++){const Pt=(t0-.3)/3,Mt=.12+rt*Pt;if(rt===2){Z0(s.timberDark,.065,.12,Mt,Mt+Pt-.035,D0+.06,X0-.065);for(let Ot=0;Ot<18;Ot++){const Ct=D0+.092+.074*Ot;Z0(s.timber,.043,.065,Mt+.023,Mt+Pt-.058,Ct,Ct+.042)}}else Z0(s.glass,.1,.12,Mt,Mt+Pt-.035,D0+.06,X0-.065);rt<2&&Z0(s.timberDark,.085,.1,Mt,Mt+Pt-.035,D0+.67,D0+.703)}}for(const tt of[-1,1]){const Z0=tt<0?-t0+.16:.083,rt=tt<0?-.083:t0-.16;C0(s.painted,-.075,.12,Z0,rt,D0,D0+.045),s.painted.horizontal(Me(x0,-.075,0,Z0,rt),D0,!1)}for(let tt=0;tt<16;tt++){const[Z0,rt]=h0(x0,-.589,(tt-7.5)*y0/16),Pt=new Zn(.074,.012,5,9,Math.PI);Pt.rotateY(Math.atan2(-x0.cz,x0.cx)).translate(Z0,B0-.081,rt),Xs.push(Pt)}b1(s,{p:J,d:[-x0.cx,-x0.cz],n:[-x0.ax,-x0.az],len:y0,H:B0},1.7)}Yt(s.painted,i,j.a1-.032,j.a1+.232,-1.7,j.hw,N,N+.055),S(j.a0,j.a1+.3,-1.7,j.hw),Yt(s.painted,i,j.a1,j.a1+.2,-1.7,j.hw,Tt,N),f.push({p:h0(i,y.a0+.2,y.hw),q:h0(i,y.a1-.2,y.hw),n:[-i.cx,-i.cz],top:3.4}),f.push({p:h0(i,y.a1-.2,-y.hw),q:h0(i,y.a0+.2,-y.hw),n:[i.cx,i.cz],top:3.4});const V=[],U=[],$=new jt,Q=new jt,l0=(H,J,o0,a0)=>{const[y0,t0]=h0(i,H,J),x0=new e0(-Math.sign(J)*i.cx,0,-Math.sign(J)*i.cz),C0=new os().setFromUnitVectors(new e0(0,1,0),x0),q0=Ko([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);V.push(q0.applyQuaternion(C0).translate(y0,Tt+o0,t0)),V.push(new j1(a0,14,10).translate(y0+.045*x0.x,Tt+o0,t0+.045*x0.z))};for(const{side:H,along:J,width:o0,height:a0,bays:y0}of p1){const t0=(B0,xt,tt,Z0,rt,Pt,Mt)=>Yt(B0,i,xt,tt,H*$t-Math.max(H*Z0,H*rt),H*$t-Math.min(H*Z0,H*rt),Tt+Pt,Tt+Mt),x0=J-o0/2,C0=J+o0/2,q0=6.55,U0=Gs/2,D0=y0[0]-U0,X0=y0[1]+U0;for(const[B0,xt]of[[0,D0],[y0[0]+U0,x0-.1],[C0+.1,y0[1]-U0],[X0,q0-.44],[q0+.44,w]])t0(s.painted,B0,xt,-X1-.06,0,-Tt,2.65);t0($,D0,X0,-.025,.016,-.04,dn),t0(s.painted,x0-.1,C0+.1,-.3,0,a0+.08,2.65),s.painted.horizontal(Me(i,x0-.1,C0+.1,H*$t,H*($t+.27)),Tt+a0+.08,!1),t0(s.terra,x0-.1,C0+.1,-.26,-.025,0,dn);for(const B0 of y0){const xt=B0-U0,tt=B0+U0,Z0=X1,rt=dn;t0(s.terra,xt,tt,-Z0-.04,-.025,0,rt);const Pt=new Yn;Pt.moveTo(-U0,2.1),Pt.quadraticCurveTo(0,2.32,U0,2.1),Pt.lineTo(U0,2.65),Pt.lineTo(-U0,2.65),Pt.closePath();const Mt=new ps(Pt,{depth:Z0+.05,bevelEnabled:!1,curveSegments:18}),[Ot,Ct]=h0(i,B0,H*$t+Math.min(H,0)*(Z0+.05));Mt.applyMatrix4(new to().makeBasis(new e0(i.ax,0,i.az),new e0(0,1,0),new e0(i.cx,0,i.cz)).setPosition(Ot,Tt,Ct));const et=new Kt(Mt,t.painted);et.castShadow=et.receiveShadow=!0,e.add(et);const St=H>0&&B0===y0[1],kt=St?s.timberDark:s.timber,bt=(yt,Dt,Lt,i0,R0,J0,vt)=>t0(yt,B0+Dt,B0+Lt,i0-Z0,R0-Z0,rt+J0,rt+vt);bt(s.timberDark,-U0,U0,-.07,-.015,0,2.14),bt(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const yt of[-1,1])bt(s.timberDark,yt*.438-.023,yt*.438+.023,-.016,.036,0,2.045),bt(kt,yt*.373-.036,yt*.373+.036,.007,.026,.02,1.98);for(const yt of[.02,.82,1.9])bt(kt,-.34,.34,.007,.026,yt,yt+.08);for(let yt=0;yt<6;yt++){const Dt=-.33+yt*.11,Lt=kt.seed;for(const[i0,R0]of[[.1,.82],[.9,1.9]])St&&(kt.seed=-(R0-i0)),bt(kt,Dt,Dt+.106,.008,.017,i0,R0);kt.seed=Lt}bt(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const yt of[-.11,0,.11]){const[Dt,Lt]=h0(i,B0+yt,H*($t+Z0-.034));U.push(new ao(.011,.011,.36,10).translate(Dt,Tt+rt+1.36,Lt));for(const vt of[1.19,1.53]){const[it,zt]=h0(i,B0+yt,H*($t+Z0-.023));Le.push(new j1(.017,10,6).translate(it,Tt+rt+vt,zt))}const[i0,R0]=h0(i,B0,H*($t+Z0-.051)),J0=new os().setFromUnitVectors(new e0(0,1,0),new e0(i.ax,0,i.az));U.push(new ao(.01,.01,.36,10).applyQuaternion(J0).translate(i0,Tt+rt+1.36+yt,R0))}if(l0(B0-.32,H*($t+Z0-.025),rt+.86,.03),St)t0(s.terra,B0-.307,B0+.307,-.82,-.203,rt,rt+.004);else{t0(s.painted,B0-.37,B0+.37,-.82,-.14,rt,rt+.004);const yt=(Dt,Lt)=>{const i0=H*($t+Lt);Q.horizontal(Me(i,Dt-.035,Dt+.035,i0-.035,i0+.035),Tt+rt+.006,!0,(R0,J0)=>{const[vt,it]=_t(i,R0,J0);return[.5-H*(vt-Dt)/.07,.5+H*(it-i0)/.07]})};for(let Dt=0;Dt<10;Dt++)yt(B0+(Dt-4.5)*.073,.18);for(const Dt of[-1,1])for(let Lt=1;Lt<=8;Lt++)yt(B0+Dt*.3285,.18+Lt*.073)}t0(s.coir,B0-.29,B0+.29,-.81,-.22,rt+.004,rt+.019),t0(s.painted,xt,xt+.022,-.46,-.38,1.16,1.25)}t0(s.timberDark,x0-.1,C0+.1,-.25,-.19,dn,a0+.08);for(const B0 of[x0-.1,C0])t0(s.timberDark,B0,B0+.1,-.19,-.135,dn,a0),t0(s.timber,B0+.016,B0+.084,-.135,-.128,dn,a0);t0(s.timberDark,x0-.1,C0+.1,-.19,-.135,a0,a0+.08),t0(s.timber,x0-.084,C0+.084,-.135,-.128,a0,a0+.064);for(const B0 of[x0,J]){const xt=B0+o0/2;t0(s.timberDark,B0+.004,xt-.004,-.19,-.16,dn+.004,a0);for(const[tt,Z0]of[[.12,.79],[.9,a0-.1]]){const rt=(Mt,Ot)=>{const Ct=B0+.06+Mt,et=xt-.06-Mt,St=tt+Mt,kt=Z0-Mt,bt=(Dt,Lt)=>{const[i0,R0]=h0(i,Dt,H*($t+Ot));return[i0,Tt+Lt,R0]},yt=[bt(Ct,St),bt(et,St),bt(et,kt),bt(Ct,kt)];return H===1?yt.reverse():yt};let Pt=rt(0,.16);for(const[Mt,Ot]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const Ct=rt(Mt,Ot);for(let et=0;et<4;++et){const St=(et+1)%4;(Mt===.028||Mt===.037?s.timber:s.timberDark).quad(Pt[et],Pt[St],Ct[St],Ct[et])}Pt=Ct}s.timber.quad(Pt[0],Pt[1],Pt[2],Pt[3],B0,tt)}}for(const B0 of[-.042,.042])for(const xt of[.24,.85,1.81]){const[tt,Z0]=h0(i,J+B0,H*($t+.154));V.push(Ko([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],tt,Tt+xt-.03,Z0,10))}l0(J+H*(o0/2-.042),H*($t+.16),.85,.021),t0(s.painted,q0-.44,q0+.44,-.3,0,0,.97),t0(s.painted,q0-.44,q0+.44,-.3,0,2.08,2.65),s.painted.horizontal(Me(i,q0-.44,q0+.44,H*$t,H*($t+.17)),Tt+2.08,!1),t0(s.terra,q0-.46,q0+.46,-.25,.065,.96,1),s.terra.horizontal(Me(i,q0-.46,q0+.46,H*$t,H*($t-.065)),Tt+.96,!1),t0(s.timberDark,q0-.44,q0+.44,-.25,-.17,1,2.08),Qe(s,t0,q0-.44,q0,1,2.08,-.16,s.timberDark),Qe(s,t0,q0,q0+.44,1,2.08,-.16,s.timberDark),t0(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const B0 of[5.575,5.876])t0(s.painted,B0,B0+.029,0,.019,.17,.45);for(const B0 of[.17,.422])t0(s.painted,5.604,5.876,0,.019,B0,B0+.028);for(let B0=0;B0<10;B0++){const xt=.198+.0224*B0;t0(s.painted,5.604,5.876,.004,.014,xt,xt+.019)}}const S0=new Kt(es(U),t.ironGreen);S0.name="elena-door-grilles",S0.castShadow=S0.receiveShadow=!0,e.add(S0);const b0=new Kt(es(V),t.brass);b0.name="elena-brass-knobs",e.add(b0);const V0=co.signs[0],[K0,Q0]=h0(i,Math.min(V0.along,x-V0.width/2-.05),$t);p.push({x:K0,z:Q0,y:Tt+V0.up,nx:-i.cx,nz:-i.cz,text:V0.text.join(" "),w:V0.width});const ut=co.hatch;Yt(s.painted,i,ut.along-ut.width/2,ut.along+ut.width/2,$t-.025,$t,ut.up-ut.height/2,ut.up+ut.height/2);const P0=new jt;Wc(s,i,co.lantern.along,Rn,P0);const[ft,gt]=h0(i,co.lantern.along,0),L0=new Kt(Ko([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],ft,Rn-.386,gt,16),t.ceramicWhite);L0.name="elena-unlit-globe",e.add(L0);{const H=h0(i,-.3,$t+.3),J=h0(i,-.3,-$t-.3),o0=J[0]-H[0],a0=J[1]-H[1],y0=Math.hypot(o0,a0),t0=[o0/y0,a0/y0];b1(s,{p:H,d:t0,n:[t0[1],-t0[0]],len:y0,H:m})}{const H=ro.gateway,J=H.opening[1],o0=H.thickness/2,a0=new Yn;a0.moveTo(-J-.16,0),a0.lineTo(-J,0),a0.lineTo(-J,H.archSpring),a0.absellipse(0,H.archSpring,J,H.archCrown-H.archSpring,Math.PI,0,!0,0),a0.lineTo(J,0),a0.lineTo(J+.16,0),a0.lineTo(J+.16,H.top-.13),a0.quadraticCurveTo(0,H.top+.13,-J-.16,H.top-.13);const y0=new ps(a0,{depth:H.thickness,bevelEnabled:!1,curveSegments:24});y0.rotateY(Math.atan2(He.ax,He.az));const[t0,x0]=h0(He,-o0,0);y0.translate(t0,0,x0),g.push(y0);const C0=new Yn,q0=H.top-.13;C0.moveTo(-.98,q0-.02),C0.quadraticCurveTo(0,q0+.27,.98,q0-.02),C0.lineTo(.98,q0+.065),C0.quadraticCurveTo(0,q0+.355,-.98,q0+.065);const U0=new ps(C0,{depth:.42,bevelEnabled:!1,curveSegments:24}),[D0,X0]=h0(He,-.21,0);U0.rotateY(Math.atan2(He.ax,He.az)).translate(D0,0,X0),g.push(U0);for(const[et,St,kt]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const bt=kt/2;Yt(s.ironB,He,et-bt,et+bt,St-bt,St+bt,0,.004),Yt(s.rubber,He,et-bt+.011,et+bt-.011,St-bt+.011,St+bt-.011,.004,.007),Yt(s.ironB,He,et-.016,et+.016,St-.04,St+.04,.007,.009)}for(const et of H.points){const St=_t(He,et[0],et[1])[1],kt=Math.sign(St),bt=(it,zt,we,ce,se,Ft,Jt)=>Yt(it,He,zt,we,Math.min(ce*kt,se*kt),Math.max(ce*kt,se*kt),Ft,Jt);bt(s.stucco,-o0,o0,J+.15,Math.abs(St),0,H.height),bt(s.painted,-o0-.025,o0+.025,J+.14,Math.abs(St),1.99,2.06);for(let it=0;it<=8;it++){const zt=-.9+.091*it,we=it===0||it===8?.018:.009;bt(s.ironG,zt-we,zt+we,J-.044,J-.016,.045,1.99)}for(const it of[.045,.26,1.01,1.78,1.96])bt(s.ironG,-.92,-.15,J-.05,J,it,it+.032);for(const it of[.23,1.54])bt(s.ironB,-.22,-.1,J-.06,J+.04,it,it+.07);const yt=kt>0?1.36:1.15;bt(s.painted,.13,8.75,yt,yt+.18,0,kt>0?2.78:1.88),bt(s.painted,.13,8.75,yt-.025,yt+.205,1.87,1.94);const Dt=kt>0?2.55:1.02,Lt=kt>0?1.62:1.07;bt(s.timberDark,Dt,Dt+Lt,yt-.03,yt,.62,2.02);for(let it=0;it<28;it++)bt(s.timber,Dt,Dt+Lt,yt-.045,yt-.03,.63+it*.049,.67+it*.049);bt(s.painted,Dt-.065,Dt+Lt+.065,yt-.22,yt,.51,.6),bt(s.terra,Dt-.08,Dt+Lt+.08,yt-.24,yt,.6,.635);for(let it=0;it<=12;it++){const zt=Dt+Lt*it/12;bt(s.ironG,zt-.011,zt+.011,yt-.212,yt-.19,.63,2.07)}for(const it of[.7,1.46,2.04]){bt(s.ironG,Dt,Dt+Lt,yt-.22,yt-.18,it,it+.028);for(const zt of[Dt,Dt+Lt])bt(s.ironG,zt-.012,zt+.012,yt-.2,yt,it,it+.028)}for(const it of[1.3,2.2,4.7,5.6,6.5,7.4])bt(s.painted,it-.4,it+.4,.79,yt,0,.31),bt(s.coir,it-.36,it+.36,.84,yt-.05,.31,.32);const[i0,R0]=h0(He,.16,kt*1.01),[J0,vt]=h0(He,.16,kt*2.38);f.push({p:[i0,R0],q:[J0,vt],n:[-He.ax,-He.az],top:2.42,base:1.65})}const B0=za.walls.find(et=>et.id==="elena-north-corner-patio-wall");for(let et=0;et<2;et++){const St=B0.points[et],kt=B0.points[et+1],bt=Math.hypot(kt[0]-St[0],kt[1]-St[1]),yt=[(kt[0]-St[0])/bt,(kt[1]-St[1])/bt],Dt=[yt[1],-yt[0]],Lt={p:St,d:yt,n:Dt,H:B0.height},i0=Wo(Lt);i0(s.stucco,et===1?.012:-.12,bt,-B0.thickness,0,0,B0.height),i0(s.painted,-.14,bt+.14,-B0.thickness-.03,.04,B0.height,B0.height+.065);const R0=(J0,vt=0)=>[St[0]+J0*yt[0]+vt*Dt[0],St[1]+J0*yt[1]+vt*Dt[1]];if(et)Bf(s,Lt,e,t,a,ya.lamp.out+B0.thickness/2);else{const{centre:J0,y:vt,tileW:it,words:zt,gap:we}=ya.sign,[ce,se]=R0(J0-.04);p.push({x:ce,z:se,y:vt,nx:Dt[0],nz:Dt[1],text:zt.join(" "),w:zt.join("").length*it+2*we});const Ft=B0.doors[0],Jt=Math.hypot(Ft.at[0]-St[0],Ft.at[1]-St[1]);for(let me=0;me<10;me++){const de=Jt+Ft.width*(me/10-.5);i0(s.timberDark,de,de+Ft.width/10-.003,0,.046,0,Ft.height)}i0(s.ironB,Jt-.07,Jt-.035,.04,.1,1.07,1.14)}for(const J0 of ya.climbers.filter(vt=>vt.segment===et))f.push({p:R0(J0.from),q:R0(J0.to),n:Dt,top:J0.base+J0.height-.17,base:J0.base,stemAt:et===0?.36:void 0})}const xt=Ce.doorWidth/2;Yt(s.painted,u,-2.5/2,Ce.wallWidth/2,-.09,.09,0,Ce.wallHeight+Ce.rise);const tt=s.painted.seed,Z0=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const et of Ce.steps){Yt(s.painted,u,-et.width/2,et.width/2,et.front,et.back,0,et.top-.02),Yt(s.painted,u,-et.width/2+.001,et.width/2-.001,et.front+.002,et.back-.001,et.top-.02,et.top-.003);for(let St=0;St<6;St++){const kt=et.width*(St/6-.5);Yt(s.terra,u,kt,kt+et.width/6-.004,et.front,et.back-.004,et.top-.02,et.top)}}s.painted.seed=tt,s.terra.seed=Z0;{const{height:et,ring:St}=Ce.bed,[kt,bt]=Ce.steps,[yt,Dt]=_t(u,St[0][0],St[0][1]),[Lt,i0]=_t(u,...h0(Qt,0,.92)),R0=bt.width/2,J0=kt.width/2+.14,vt=-.18/2,it=(Ft,Jt)=>h0(u,Ft,Jt),zt=[it(R0,vt),it(R0,bt.back),it(R0,kt.back),it(J0-.003,kt.back),it(J0-.003,i0-.003),it(Lt,i0-.003),it(Lt,vt)],we=(Ft,Jt,me)=>s.painted.quad([Jt[0],me,Jt[1]],[Ft[0],me,Ft[1]],[Ft[0],et,Ft[1]],[Jt[0],et,Jt[1]]);we(zt[1],zt[2],bt.top-.02);for(let Ft=2;Ft<zt.length-1;Ft++)we(zt[Ft],zt[Ft+1],Ft===2?kt.top-.02:-.012);const ce=et-.06,se=[it(J0+.035,Dt+.105),it(J0+.035,kt.back+.035),it(yt+.014,kt.back+.035),it(yt+.014,vt-.11),it(Lt-.06,vt-.11),it(Lt-.06,Dt+.105)];s.painted.horizontal(zt,et,!0,void 0,[se]);for(let Ft=0;Ft<se.length;Ft++)we(se[Ft],se[(Ft+1)%se.length],ce);s.coir.horizontal(se,ce)}{const{ring:et,height:St}=Ce.eastPlanter,[,,[kt],[,bt],[yt]]=et.map(([Ft,Jt])=>_t(u,Ft,Jt)),[Dt,Lt,i0]=Ce.steps,R0=-Lt.width/2,J0=-.18/2,vt=(Ft,Jt)=>h0(u,Ft,Jt),it=yt+.12,zt=[vt(R0,J0),vt(R0,i0.front),vt(R0,Lt.back-.004),vt(R0,Dt.back),vt(-Dt.width/2,Dt.back),vt(kt,Dt.back),vt(kt,bt+.03),vt(kt-.009,bt+.009),vt(kt-.03,bt),vt(it,bt),vt(it,-1.119),vt(yt-.018,-1.119),vt(yt-.018,J0),vt(-2.5/2,J0)],we=(Ft,Jt,me)=>{for(let de=0;de<me;de++){const[ye,Ge]=Ft[de],[Pe,wo]=Ft[(de+1)%Ft.length],Xe=Jt[de]??-.012;Xe>=St||s.painted.quad([ye,Xe,Ge],[Pe,Xe,wo],[Pe,St,wo],[ye,St,Ge])}};we(zt,[i0.top,Lt.top-.02,Lt.top,Dt.top-.02],zt.length-1);const ce=[vt(yt+.1,bt+.12),vt(kt,bt+.12),vt(kt,J0-.09),vt(yt+.1,J0-.09)];s.painted.horizontal(zt,St,!0,void 0,[ce]);const se=St-.065;we(ce,ce.map(()=>se),ce.length),s.coir.horizontal(ce,se)}{const et=Ce.rise,St=et+Ce.doorHeight,kt=xt-.054,bt=kt-.077,yt=s.timberDark,Dt=yt.seed,Lt=(Ft,Jt,me)=>{const[de,ye]=h0(u,Ft,Jt);return[de,me,ye]},i0=[[et+.009,et+.124],[et+.67,et+.819],[St-.168,St-.079]];Yt(yt,u,-xt,xt,-.098,-.086,et,St);for(const[Ft,Jt]of[[i0[0][1],i0[1][0]],[i0[1][1],i0[2][0]]]){const me=Jt-Ft,de=Tt+dn+.1;yt.seed=-me;for(let ye=0;ye<4;ye++){const Ge=bt*(ye*.5-1),Pe=Ge+bt*.5,wo=(Fe,Ze)=>[ye%2?.106-Fe:Fe,de+(ye<2?Ze:me-Ze)],Xe=(Fe,Ze,cn,Qo,Sn,rn)=>yt.quadUV(Lt(Fe,Ze,Ft),Lt(Fe,Ze,Jt),Lt(Qo,Sn,Jt),Lt(Qo,Sn,Ft),wo(cn,0),wo(cn,me),wo(rn,me),wo(rn,0));Xe(Ge,-.098,0,Ge+.005,-.108,.003),Xe(Ge+.005,-.108,.003,Pe-.005,-.108,.103),Xe(Pe-.005,-.108,.103,Pe,-.098,.106)}}yt.seed=Dt;for(const Ft of[-1,1]){const Jt=(me,de,ye,Ge)=>Yt(yt,u,Ft>0?me:-de,Ft>0?de:-me,ye,-.097,et,Ge);Jt(bt,kt,-.13,St-.079),Jt(kt+.009,xt,-.125,St-.046),Jt(kt+.017,kt+.032,-.142,St-.061)}Yt(yt,u,-xt,xt,-.125,-.097,St-.046,St),Yt(yt,u,-kt-.032,kt+.032,-.142,-.097,St-.061,St-.046),yt.horizontal(Me(u,-kt-.032,kt+.032,-.142,-.098),St-.061,!1);for(const[Ft,Jt]of i0){const me=(de,ye,Ge,Pe)=>yt.quadUV(Lt(-bt,ye,de),Lt(-bt,Pe,Ge),Lt(bt,Pe,Ge),Lt(bt,ye,de),[de,0],[Ge,0],[Ge,2*bt],[de,2*bt]);me(Ft,-.098,Ft,-.124),me(Ft,-.124,Ft+.007,-.13),me(Ft+.007,-.13,Jt-.007,-.13),me(Jt-.007,-.13,Jt,-.124),me(Jt,-.124,Jt,-.098)}const R0=-kt+.041,J0=et+.81;Yt(s.ironB,u,R0-.017,R0+.017,-.141,-.128,J0-.126,J0+.058),Yt(s.ironB,u,R0-.009,R0+.009,-.18,-.139,J0-.009,J0+.009),Yt(s.ironB,u,R0-.012,R0+.079,-.184,-.17,J0-.009,J0+.009);const[vt,it]=h0(u,R0+.049,-.129),zt=new e0(-u.cx,0,-u.cz),we=new os().setFromUnitVectors(new e0(0,1,0),zt),ce=Ko([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Le.push(ce.applyQuaternion(we).translate(vt,J0-.091,it));for(const Ft of[-xt-Ce.frame.width,xt])Yt(s.painted,u,Ft,Ft+Ce.frame.width,-.15,.1,0,2.36);Yt(s.painted,u,-xt,xt,-.15,.1,St,2.36),s.painted.horizontal(Me(u,-xt,xt,-.15,-.125),St,!1);const se=(Ft,Jt,me,de,ye)=>{const Ge=wo=>{const Xe=Ft*(wo/8-1),Fe=.0275*(1+Math.cos(Math.PI*Xe/Ft)),Ze=(cn,Qo)=>{const[Sn,rn]=h0(u,Xe,cn);return[Sn,Qo+Fe,rn]};return[Ze(Jt-.06,de),Ze(-Jt,de),Ze(-Jt,me),Ze(Jt-.06,me)]};let Pe=Ge(0);s.painted.quad(Pe[0],Pe[1],Pe[2],Pe[3]);for(let wo=1;wo<=16;wo++){const Xe=Ge(wo);for(let Fe=ye?0:1;Fe<4;Fe++){const Ze=(Fe+1)%4;s.painted.quad(Pe[Fe],Xe[Fe],Xe[Ze],Pe[Ze])}Pe=Xe}s.painted.quad(Pe[3],Pe[2],Pe[1],Pe[0])};se(Ce.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),se(Ce.frame.copingHalfWidth,.205,2.34,2.395,!0)}const rt=za.walls.find(et=>et.id==="cervantes-north-garden-wall-west"),[Pt,Mt]=rt.points,Ot=ne(Mt,[Pt[0]-Mt[0],Pt[1]-Mt[1]]),Ct=Math.hypot(Pt[0]-Mt[0],Pt[1]-Mt[1]);Yt(s.painted,Ot,0,Ct,-.11,.11,0,rt.height+ae),Yt(s.painted,Ot,0,Ct,-.14,.14,rt.height+ae,rt.height+ae+.065);for(const et of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])f.push({p:h0(Ot,et,-.13),q:h0(Ot,et+2.12,-.13),n:[-Ot.cx,-Ot.cz],top:2.75,base:1.25});for(const et of[-.535,-.175])Yt(s.ironB,Qt,-1.015,-.665,et-.175,et+.175,0,.004),Yt(o,Qt,-1.004,-.676,et-.164,et+.164,.004,.006);yo.forEach((et,St)=>{const kt=ae*(St+1)/yo.length,[bt,yt,Dt,Lt]=Me(Qt,et,yo[St+1]??po,.02,.78),i0=(R0,J0,vt=0)=>s.painted.quad([R0[0],vt,R0[1]],[J0[0],vt,J0[1]],[J0[0],kt,J0[1]],[R0[0],kt,R0[1]],0,vt);i0(yt,bt),i0(Lt,Dt),i0(bt,Lt,ae*St/yo.length),St===yo.length-1&&i0(Dt,yt),Yt(o,Qt,et-.016,et+.095,.01,.78,kt-.043,kt+.004)})}Mf(s,t,e,p,f);const A0=Ve,wt=6.05;Yt(s.stucco,A0,Xo,Eo,-xe-.3,-xe,0,wt),Yt(s.stucco,A0,Xo,Eo,xe,xe+.3,0,wt),Yt(s.painted,A0,Xo,Eo,-xe,xe,on,on+.25),Yt(s.stucco,A0,Xo,Eo,-xe-.3,xe+.3,wt-.2,wt),s.soffit.horizontal(Me(A0,Xo,Eo,-xe,xe),on,!1),g.push(ls(A0,Xo-.3,xe+.3,0,wt,xe-.1,ae+1.48,.3)),g.push(ls(A0,Eo-.3,xe+.3,0,wt,1.1,ae+1.73,.3));{const[H,J]=h0(A0,3.4,0);Wc(s,A0,3.4,on),c.push({x:H,y:on-.39,z:J}),a.push({x:H,y:on-.39,z:J,hanging:!0});const o0=h0(A0,Xo-.3,-xe-.3),a0=h0(A0,Xo-.3,xe+.3),y0=a0[0]-o0[0],t0=a0[1]-o0[1],x0=Math.hypot(y0,t0),C0=[y0/x0,t0/x0];b1(s,{p:o0,d:C0,n:[-A0.ax,-A0.az],len:x0,H:wt});const q0=h0(A0,1.68,xe-.01);p.push({x:q0[0],y:ae+1.74,z:q0[1],nx:-A0.cx,nz:-A0.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const U0 of[-1,1]){const D0=(X0,B0,xt,tt,Z0,rt,Pt)=>Yt(X0,A0,B0,xt,U0*xe-Math.max(U0*tt,U0*Z0),U0*xe-Math.min(U0*tt,U0*Z0),ae+rt,ae+Pt);D0(s.painted,Xo,7.1,0,.045,0,.14),D0(s.timberDark,2.24,3.96,0,.084,0,2.3),D0(s.painted,2.18,4.02,0,.26,0,.095),D0(s.terra,2.23,3.97,.08,.24,.095,.11);for(const X0 of[2.33,3.11]){D0(s.timber,X0,X0+.76,.084,.11,.11,2.22);for(const[B0,xt]of[[.2,.86],[.97,2.13]])D0(s.timberDark,X0+.08,X0+.68,.11,.132,B0,xt),D0(s.timber,X0+.11,X0+.65,.132,.145,B0+.035,xt-.035)}for(const X0 of[3.02,3.16])D0(s.ironB,X0,X0+.034,.11,.19,.92,.98);D0(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let X0=0;X0<18;X0++)D0(s.timber,5.16,5.88,.035,.056,1.04+.055*X0,1.08+.055*X0);D0(s.terra,5.08,5.96,0,.13,.96,1)}}{const H=Zo.find(X0=>X0.id==="miguel-inner"),J=H.pts[H.pts.length-2],o0=H.pts[H.pts.length-1],a0=ne(J,[o0[0]-J[0],o0[1]-J[1]]),y0=Math.hypot(o0[0]-J[0],o0[1]-J[1]);g.push(ls(a0,y0-.6,2.6,0,3.6,.85,ae+2,.35));for(const X0 of[-1,1]){const B0=(Z0,rt,Pt,Mt,Ot,Ct,et)=>Yt(Z0,Ie,rt,Pt,X0>0?Mt:-Ot,X0>0?Ot:-Mt,ae+Ct,ae+et);B0(s.painted,-.36,qo-.94,1.27,1.55,0,3.4),B0(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Z0 of[1.14,1.85]){for(const[rt,Pt]of[[.12,.84],[.95,2.15]])B0(s.timber,Z0,Z0+.65,1.18,1.2,rt,Pt);B0(s.ironB,Z0+.53,Z0+.58,1.13,1.19,.89,.95)}B0(s.painted,1.03,2.63,1.03,1.265,0,.08);const xt=h0(Ie,qo-1,X0*.54),tt=h0(Ie,qo-1,X0*1.7);f.push({p:xt,q:tt,n:[-Ie.ax,-Ie.az],top:3.28,base:2.48})}s.soffit.horizontal(Me(Ie,-.35,qo,-1.27,1.27),on,!1),Yt(s.painted,Ie,-.35,qo,-1.4,1.4,on,on+.24);for(const X0 of[2.55,7.35])Wc(s,Ie,X0,on);for(const X0 of[-1,1]){const B0=1.27*X0,xt=Math.min(B0,B0-X0*.05),tt=Math.max(B0,B0-X0*.05);Yt(s.timberDark,Ie,6.35,7.26,xt,tt,ae,ae+2.14);for(let Z0=0;Z0<3;Z0++)Yt(s.timber,Ie,6.43,7.18,xt-.02,tt+.02,ae+.16+Z0*.63,ae+.71+Z0*.63)}g.push(ls(Ie,qo-1.18,1.55,0,4,1.05,ae+1.68,.24));const t0=h0(a0,y0-.6,2.6),x0=h0(a0,y0-.6,-2.6),C0=x0[0]-t0[0],q0=x0[1]-t0[1],U0=Math.hypot(C0,q0),D0=[C0/U0,q0/U0];b1(s,{p:t0,d:D0,n:[D0[1],-D0[0]],len:U0,H:3.6})}const ot=(H,J)=>{const[o0,a0]=_t(Qt,H,J);return o0>-.95&&o0<4.3&&a0<0},Y0=(H,J)=>mi(r,H,J),st=(H,J)=>Ao(bo[1],H,J,.35)||Ao(bo[2],H,J,.35)||Ao(bo[3],H,J,.35)||Ao(bo[0],H,J,.1);for(const H of Zo){let J=0;for(let o0=0;o0+1<H.pts.length;o0++){const a0=H.pts[o0],y0=H.pts[o0+1],t0=Math.hypot(y0[0]-a0[0],y0[1]-a0[1]),x0=[(y0[0]-a0[0])/t0,(y0[1]-a0[1])/t0];for(const C0 of[-1,1]){const q0=[-x0[1]*C0,x0[0]*C0],U0=.3;let D0=null,X0=null;const B0=tt=>{if(D0===null)return;const Z0=D0,rt=tt,Pt=a0[0]+x0[0]*((Z0+rt)/2)+q0[0]*(H.hw+.06),Mt=a0[1]+x0[1]*((Z0+rt)/2)+q0[1]*(H.hw+.06),Ot=Qi(Pt,Mt);if(H.id==="cervantes"&&C0>0&&(o0===2||o0===1&&Z0>t0-1.3)){D0=null;return}if(H.id==="cervantes"&&o0===1&&C0<0&&Math.abs(rt-12.6)<.01&&Z0<11.28){const Ct=(J0,vt,it)=>[a0[0]+x0[0]*J0+q0[0]*vt,it,a0[1]+x0[1]*J0+q0[1]*vt],et=[[Z0,.75,.87,Ot+.2],[11.28,.75,.87,Ot+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([J0,vt,it,zt])=>[Ct(J0,vt,0),Ct(J0,it,0),Ct(J0,vt,zt),Ct(J0,it,zt)]),[St,kt,bt,yt]=et[0];s.painted.quad(kt,St,bt,yt);for(let J0=1;J0<et.length;J0++){const[vt,it,zt,we]=et[J0-1],[ce,se,Ft,Jt]=et[J0];s.painted.quad(vt,ce,Ft,zt),s.painted.quad(se,it,we,Jt),s.painted.quad(we,zt,Ft,Jt)}const[Dt,Lt,i0,R0]=et[et.length-1];s.painted.quad(Dt,Lt,R0,i0),D0=null;return}if(H.id==="cervantes"&&o0===2){const Ct=(St,kt,bt)=>[a0[0]+x0[0]*St+q0[0]*kt,bt,a0[1]+x0[1]*St+q0[1]*kt],et=[Z0,...Z0<po&&rt>po?[po]:[],rt];for(let St=1;St<et.length;St++){const kt=et[St-1],bt=et[St],yt=.18+ae*Math.min(1,kt/po),Dt=.18+ae*Math.min(1,bt/po),Lt=C0>0?.75:.87,i0=1.62-Lt;s.painted.quad(Ct(kt,Lt,yt),Ct(kt,i0,yt),Ct(bt,i0,Dt),Ct(bt,Lt,Dt)),s.painted.quad(Ct(kt,Lt,0),Ct(kt,Lt,yt),Ct(bt,Lt,Dt),Ct(bt,Lt,0)),s.painted.quad(Ct(bt,i0,0),Ct(bt,i0,Dt),Ct(kt,i0,yt),Ct(kt,i0,0))}D0=null;return}s.painted.obox(Pt,Mt,x0[0],x0[1],rt-Z0,.12,0,Ot+.2),D0=null},xt=tt=>{if(X0===null)return;const Z0=X0,rt=tt;if(rt-Z0>.5){const Pt=H.front+.13,Mt=a0[0]+x0[0]*((Z0+rt)/2)+q0[0]*Pt,Ot=a0[1]+x0[1]*((Z0+rt)/2)+q0[1]*Pt,Ct=o0===2&&C0<0&&Math.abs(Z0-4.2)<.01&&rt===t0,et=H.id==="cervantes"&&(Ct||Nc(Mt,Ot))?Lo([s.stucco.idx,s.painted.idx]):void 0,St=1.85;s.stucco.obox(Mt,Ot,x0[0],x0[1],rt-Z0,.26,-.02,St),s.painted.obox(Mt,Ot,x0[0],x0[1],rt-Z0+.02,.32,St,St+.06),s.painted.obox(Mt,Ot,x0[0],x0[1],rt-Z0,.2,St+.06,St+.12),et==null||et();const kt=[a0[0]+x0[0]*Z0+q0[0]*H.front,a0[1]+x0[1]*Z0+q0[1]*H.front],bt=[a0[0]+x0[0]*rt+q0[0]*H.front,a0[1]+x0[1]*rt+q0[1]*H.front];f.push({p:kt,q:bt,n:[-q0[0],-q0[1]],top:St+.1})}X0=null};for(let tt=0;tt<t0;tt+=U0){const Z0=tt+U0/2,rt=a0[0]+x0[0]*Z0+q0[0]*(H.hw+.06),Pt=a0[1]+x0[1]*Z0+q0[1]*(H.hw+.06);let Mt=!Y0(rt,Pt)&&!st(rt,Pt);for(const zt of Zo)zt!==H&&as(zt,rt,Pt).d<zt.hw+.1&&(Mt=!1);for(const zt of bo)Ao(zt,rt,Pt,.05)&&(Mt=!1);rt>ee.x0&&rt<ee.x1&&Pt>ee.z0&&Pt<ee.z1&&(Mt=!1);const Ot=H.id==="pool-link"||H.id==="elena-north"&&Z0<Xi+8.8,Ct=H.id==="cervantes"&&C0>0&&Math.abs(_t(u,rt,Pt)[0])<.72,et=H===Ki||H===_a&&(J+Z0>27.4||J+Z0<(C0>0?18.6:10)),St=H.id==="cervantes"&&C0<0&&ot(rt,Pt);(Ct||Ot||et||St)&&(Mt=!1);const kt=H.id==="cervantes"&&Nc(rt,Pt);Mt&&!kt&&D0===null&&(D0=tt),(!Mt||kt)&&B0(tt);const bt=a0[0]+x0[0]*Z0+q0[0]*(H.front+.15),yt=a0[1]+x0[1]*Z0+q0[1]*(H.front+.15);let Dt=!Y0(bt,yt)&&!st(bt,yt)&&!tr(bt,yt,.3);for(const zt of Zo)zt!==H&&as(zt,bt,yt).d<zt.front+.05&&(Dt=!1);Math.hypot(bt+145.08,yt-52.69)<3.3&&(Dt=!1),(et||St||Ot||H.id==="elena-north"&&C0>0&&Z0>33||H.id==="cervantes"&&C0>0&&J+Z0>12.5)&&(Dt=!1),Dt&&X0===null&&(X0=tt),Dt||xt(tt);const Lt=(H.hw+.15+H.front)/2,i0=a0[0]+x0[0]*Z0+q0[0]*Lt,R0=a0[1]+x0[1]*Z0+q0[1]*Lt,[J0,vt]=_t(Qt,i0,R0);!(J0>-.8&&J0<4.2&&vt<-.7&&vt>-3)&&Mt&&!Y0(i0,R0)&&!tr(i0,R0,.1)&&Math.round(Z0/U0)%2===0&&d.push({x:i0,z:R0,nx:q0[0],nz:q0[1],width:H.front-H.hw-.2,lane:H.id,s:J+Z0})}B0(t0),xt(t0)}J+=t0}}s.painted.obox((ee.x0+ee.x1)/2,ee.z1+.1,1,0,ee.x1-ee.x0,.2,0,.5),Sf(s),Y3(s),Z3(e,t);const H0=(H,J,o0=!0,a0="")=>{if(!H.vertexCount)return;const y0=new Kt(H.build(),J);y0.castShadow=o0,y0.receiveShadow=!0,y0.name=a0,e.add(y0)};H0($,qt({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),H0(P0,qt({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:go},surface:`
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
}`}),!1,"elena-pendant-glass"),H0(n,c2(),!0,"eva-whitewash"),Gf(s),td(s),H0(F3(s),N3(),!0,"north-pool-north-patios"),H0(gi(s,!0),qt({key:"np-awning-blue-stripes",params:{side:go},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float t = uv.x/.30;
  float w = clamp(fwidth(t),.015,.5);
  float stripe = smoothstep(.25-w,.25+w,abs(fract(t)-.5));
  s.albedo = mix(vec3(.014,.076,.262),vec3(.905,.88,.807),stripe)*(.93+.14*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-blue-stripes"),H0(gi(s),qt({key:"np-awning-grey",params:{side:go},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),H0(s.stucco,t.stucco,!0,"stucco"),H0(s.painted,t.painted,!0,"painted"),H0(s.glass,t.glass,!1,"glass"),H0(s.timber,t.timber,!0,"timber"),H0(s.timberDark,t.timberDark,!0,"timberDark"),H0(s.ironG,t.ironGreen,!0,"ironG"),H0(s.ironB,t.ironBlack,!0,"ironB"),H0(s.terra,t.terracotta,!0,"terra"),H0(s.eaveClay,t.pot,!0,"eave-course"),H0(s.roof,t.roof,!0,"roof"),H0(s.soffit,t.painted,!1,"soffit"),H0(s.lantern,t.lanternPane,!1,"lantern"),H0(s.pane,t.lanternPane,!1,"lantern-panes");{const H=new j1(.032,12,8);for(const J of c){const o0=new Kt(H,t.bulb);o0.position.set(J.x,J.y,J.z),o0.scale.set(1,1.35,1),e.add(o0)}}if(Le.length){const H=new Kt(es(Le),t.ironBlack);H.castShadow=!0,H.receiveShadow=!0,H.name="lantern-iron",e.add(H)}if(Xs.length){const H=new Kt(es(Xs),t.terracotta);H.castShadow=!0,H.receiveShadow=!0,H.name="tile-mouths",e.add(H)}H0(o,t.junctionStone,!0,"elena-inserts"),H0(Q,Rf(),!1,"elena-lion-border"),H0(s.ceramic,t.ceramicBlue,!1,"ceramic"),H0(s.awning,t.awning,!0,"awnings"),H0(s.shutterG,t.timberGreen,!0,"shutters-green"),H0(s.coir,t.coir,!1,"doormats"),H0(s.hose,t.hose,!0,"hose"),H0(s.rubber,t.rubber,!1,"rubber");for(const[H,J]of g.entries()){const o0=new Kt(J,H<2?t.painted:t.stucco);o0.castShadow=!0,o0.receiveShadow=!0,e.add(o0)}return{group:e,masses:r,lanterns:a,climbers:f,beds:d,signs:p,bulbs:c}}function ad(){return{stucco:Kr(),stuccoWarm:Kr(new Gt(1,.97,.92),"stuccoWarm"),painted:f3(),glass:v3(),timber:ia(new Gt(.3,.15,.07),"timber"),timberDark:ia(new Gt(.16,.085,.045),"timberDark"),timberBench:ia(new Gt(.11,.07,.045),"timberBench"),ironGreen:Zc(new Gt(.035,.085,.055),"ironGreen"),ironBlack:Zc(new Gt(.018,.018,.02),"ironBlack"),terracotta:u3(),rubber:p3(),roof:m3(),leaves:Mc("leaves",.72),bracts:Mc("bracts",.6),fronds:Mc("fronds",.5),bark:Ra(),palmBark:Ra(new Gt(.24,.19,.13),"palmbark"),pot:w3(),ceramicBlue:ja(null,new Gt(.55,.62,.78),"ceramicBlue"),ceramicWhite:ja(null,new Gt(.8,.8,.76),"ceramicWhite"),coping:x3(),steel:M3(),poolTile:k3(),awning:g3(),lantern:Jr(7),lanternPane:z3(),bulb:Jr(55),foliageCore:y3(),brass:b3(),lawnLime:qt({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:qt({key:"elena-aggregate",surface:n2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${Qt.ox},${Qt.oz});
  vec2 axis = vec2(${Qt.ax},${Qt.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${yo[0]} : (course < 2.5 ? ${yo[1]} : ${yo[2]});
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
}`}),lawn:qt({key:"elena-turf",uniforms:{uPoolPlan:{value:Yi()}},surface:`
${Oi}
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
}`}),cushion:Ls(new Gt(.72,.68,.6),"cushion"),lounger:Ls(new Gt(.75,.74,.72),"loungerframe"),lifeRing:Ls(new Gt(.75,.12,.06),"lifering"),lifeRingWhite:Ls(new Gt(.8,.8,.78),"liferingw"),soil:Ls(new Gt(.12,.08,.05),"soil"),timberGreen:ia(new Gt(.035,.11,.06),"timberGreen"),coir:P3(),hose:Ls(new Gt(.03,.22,.06),"hose"),soilMound:A3()}}const ar=.104,B1=.287,A2=.066;function cd(t,o,e){const{water:n,id:s}=o,c=new jt,a=new jt,f=new jt;f.horizontal(n,Q5);const d=n.map(([p,v],h)=>{const[r,l]=n[(h+n.length-1)%n.length],[i,m]=n[(h+1)%n.length],w=Math.hypot(m-l,i-r);return(b,x)=>[p+(m-l)*b/w,x,v-(i-r)*b/w]});let u=0;for(let p=0;p<n.length;p++){const v=(p+1)%n.length,h=d[p],r=d[v],l=u+Math.hypot(n[p][0]-n[v][0],n[p][1]-n[v][1]);a.quadUV(h(0,-.4),r(0,-.4),r(0,0),h(0,0),[u,-.4],[l,-.4],[l,0],[u,0]);const i=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let m=1;m<i.length;m++){const w=i[m-1],b=i[m];c.quadUV(h(...w),r(...w),r(...b),h(...b),[u,0],[l,0],[l,.03],[u,.03])}u=l}for(const[p,v,h]of[[a,e.poolTile,"mosaic"],[c,e.coping,"coping"],[f,S3(o),"water"]]){const r=new Kt(p.build(),v);r.name=s+"-"+h,r.receiveShadow=!0,r.castShadow=h==="coping",t.add(r)}}function rd(){const t=qt({key:"north-pool-steel",uniforms:{uCourtSkyGain:Xt.uSkyGain,uCourtSun:Xt.uSunIntensity},surface:`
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
#include <lights_fragment_end>`)},t}function id(t,o,e=t.steel){const n=new lo;n.name="pool-gardens";const s=[];for(const i of o)cd(n,i,t);const c=[],a=[],f=i=>i.id==="north"?a:c,d=(i,m,w=.022)=>{const b=new qs(m.map(k=>new e0(...k))),x=new Es(b,m.length*7,w,10,!1);return i.push(x),x},u=(i,m,w)=>{if(i===a){const b=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];i.push(new mr(b.map(([x,k])=>new qe(x,k)),24).translate(m,0,w));return}i.push(new ao(.055,.07,.028,16).translate(m,.014,w))};function p(i,m,w,b){const[x,k]=b,S=w[0]-m[0],M=w[1]-m[1],g=Math.hypot(S,M);let y=[];for(const I of[-1,1]){const[E,G]=I<0?m:w,T=x+S*I/2,z=k+M*I/2;u(i,E,G);const q=d(i,[[E,0,G],[E,.59,G],[(E+T)/2,.79,(G+z)/2],[T,.56,z],[T,-.96,z]]);i===a&&I<0&&(y=q.parameters.path.getSpacedPoints(q.parameters.tubularSegments)),s.push({x:E,z:G,r:.09})}const A=i===a?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const I of A){let E=x,G=k;if(i===a){const T=y.findIndex(R=>R.y<=I),z=y[T-1],q=y[T],_=z.clone().lerp(q,(I-z.y)/(q.y-z.y));E=_.x+S/2,G=_.z+M/2}i.push(new Oo(g,.028,.1).rotateY(-Math.atan2(M,S)).translate(E,I,G))}}for(const i of o)for(const m of i.ladders??[])p(f(i),...m);for(const i of o){const{steps:m}=i;if(!m)continue;const{start:[w,b],forward:[x,k]}=m;for(const S of[-.35,.35]){const M=(y,A)=>[w+y*x-S*k,A,b+y*k+S*x],g=M(-.35,0);u(f(i),g[0],g[2]),d(f(i),[g,M(-.35,.68),M(-.21,.86),M(.12,.8),M(.95,.39),M(1.11,.21),M(1.11,-.74)]),s.push({x:g[0],z:g[2],r:.08})}}for(const[i,m]of o.flatMap(w=>w.showers??[]))u(c,i,m),d(c,[[i,0,m],[i,1.8,m],[i-.03,1.99,m],[i-.19,2.13,m],[i-.33,2.13,m],[i-.36,2.09,m]],.024),c.push(new ao(.031,.068,.046,20).translate(i-.36,2.07,m)),c.push(new ao(.027,.03,.07,16).rotateZ(Math.PI/2).translate(i-.041,1.04,m)),s.push({x:i,z:m,r:.07});const v=[],h=[];for(const[i,m]of o.flatMap(w=>w.covers??[]))v.push(new ao(.14,.14,.008,48).translate(i,.004,m)),h.push(new ao(.012,.012,.003,12).translate(i+.08,.009,m));for(const[i,m]of o.flatMap(w=>w.drains??[])){const w=new jt;w.box(i-.19,0,m-.19,i+.19,.006,m+.19),v.push(w.build()),h.push(new ao(.15,.15,.006,48).translate(i,.009,m));for(const b of[.054,.079,.104,.129])c.push(new Zn(b,.004,6,48).rotateX(Math.PI/2).translate(i,.013,m));for(let b=0;b<4;b++)c.push(new Oo(.27,.005,.008).rotateY(b*Math.PI/4).translate(i,.014,m));c.push(new ao(.042,.042,.01,24).translate(i,.015,m))}for(const[i,m]of[[v,t.coping],[h,t.ironBlack]]){if(!i.length)continue;const w=new Kt(es(i),m);w.receiveShadow=!0,n.add(w)}const r=[],l=[];for(const i of o)for(const[m,w]of i.rings??[]){const{centre:b}=i,x=f(i),k=Math.atan2(b[0]-m,b[1]-w);u(x,m,w),x.push(new ao(.025,.031,1.23,12).translate(m,.615,w));const S=M=>M.translate(0,0,ar).rotateY(k).translate(m,.92,w);x.push(new Oo(.042,.04,.21).rotateY(k).translate(m+.08*Math.sin(k),1.135,w+.08*Math.cos(k))),r.push(S(new Zn(B1,.064,14,56)));for(let M=0;M<4;M++)l.push(S(new Zn(B1,A2,14,6,.32).rotateZ(M*Math.PI/2-.16))),l.push(S(new Zn(.351,.006,6,16,Math.PI/2).rotateZ(M*Math.PI/2)));s.push({x:m,z:w,r:.13})}for(const[i,m]of[[c,t.steel],[a,e],[r,t.lifeRing],[l,t.lifeRingWhite]]){if(!i.length)continue;const w=new Kt(es(i),m);w.castShadow=w.receiveShadow=!0,n.add(w)}return{group:n,obstacles:s}}const ld=(ss.rings??[]).map(([t,o])=>{const e=Math.atan2(ss.centre[0]-t,ss.centre[1]-o),n=Math.sin(e),s=Math.cos(e);return{x:t+ar*n,z:o+ar*s,ax:s,az:-n}});function xi(t,o){const e=A2+.2;for(const n of ld){const s=t-n.x,c=o-n.z;if(Math.max(Math.abs(s),Math.abs(c))>=B1+e)continue;const a=Ue(s*n.ax+c*n.az,-B1,B1),f=s-a*n.ax,d=c-a*n.az,u=Math.hypot(f,d);if(u>=e)continue;if(u===0)return[t,o];const p=(e+1e-6)/u-1;return[t+f*p,o+d*p]}}function hd(t){const o=rd(),{group:e,obstacles:n}=id(t,[ss,Ja],o);fd({group:e,obstacles:n},t,o);const s=new jt;s.box(-.535,0,-.435,.535,.046,.435),s.box(-.55,.046,-.45,.55,.51,.402),s.box(-.55,.046,.402,.55,.14,.45),s.box(-.55,.482,.402,.55,.51,.45);for(const p of[-.55,.48])s.box(p,.14,.402,p+.07,.482,.45);s.box(-.575,.51,-.475,.575,.555,.475),s.box(-.56,.555,-.46,.56,.57,.46);const c=Math.cos(.42),a=Math.sin(.42);for(let p=0;p<9;p++){const v=.159+.038*p,h=i=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([m,w])=>[i,v+c*m-a*w,.4275+a*m+c*w]),r=h(-.481),l=h(.481);for(let i=0;i<4;i++){const m=(i+1)%4;s.quad(r[i],l[i],l[m],r[m])}}const f=qt({key:"north-pump",uniforms:{uApronSun:Xt.uSunIntensity},surface:`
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
}`}),d=f.onBeforeCompile;f.onBeforeCompile=function(p,v){d.call(this,p,v),p.fragmentShader=p.fragmentShader.replace("#include <lights_fragment_end>",`
    {
      vec3 n = inverseTransformDirection(geometryNormal,viewMatrix);
      float coverage = mix(.73,.45,smoothstep(.04,.57,vPWorld.y));
      float lower = .5*(1.-n.y)*coverage;
      vec3 incident = vec3(2.45,2.55,2.75)+.64*uSunColor*uApronSun*max(0.,uSunDir.y);
      vec3 stone = vec3(.81,.73,.60)*incident;
      iblIrradiance += uBounce*lower*max(vec3(0.),stone-.6*uGroundBounce);
    }
    #include <lights_fragment_end>`)};const u=new Kt(s.build(),f);return u.position.set(-171.28,0,19.6),u.rotation.y=te.degToRad(40.1),u.castShadow=u.receiveShadow=!0,e.add(u),n.push({x:-171.28,z:19.6,r:.72}),{group:e,obstacles:n}}function fd(t,o,e){const n=[],s=[],c=(r,l,i,m=0)=>new ao(r,r,i-l,16).translate(0,(l+i)/2,m);n.push(c(.085,0,.018),c(.024,.015,2.02),c(.032,1.04,1.12),c(.024,1.97,2.02,.38));const a=new Zn(.19,.024,10,28,Math.PI);n.push(a.rotateY(Math.PI/2).translate(0,2.02,.19),new ao(.026,.058,.08,20).translate(0,1.94,.38),new ao(.018,.018,.07,12).rotateX(Math.PI/2).translate(0,1.08,.05),new ao(.012,.012,.12,10).rotateX(Math.PI/2).translate(0,.36,.07),c(.011,.31,.36,.13)),s.push(c(.052,1.895,1.901,.38));const f=new lo;for(const[r,l]of[[n,e],[s,o.ironBlack]]){const i=new Kt(es(r),l);i.castShadow=i.receiveShadow=!0,f.add(i)}for(const r of io.showers.filter(l=>l.id.startsWith("np-shower-north-"))){const[l,i]=r.at,m=f.clone();m.name=r.id,m.position.set(l,0,i),m.rotation.y=te.degToRad(r.turn),t.group.add(m),t.obstacles.push({x:l,z:i,r:.085})}const d=io.hatches.find(r=>r.id==="np-east-deck-hatch"),[u,p]=d.size,v=qt({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = (uv-.5)*vec2(${u},${p});
  vec2 edge = vec2(${u},${p})*.5-abs(q);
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
}`}),h=new Kt(new pr(u,p).rotateX(-Math.PI/2),v);h.name=d.id,h.rotation.y=te.degToRad(d.turn),h.position.set(d.at[0],0,d.at[1]),h.receiveShadow=!0,t.group.add(h)}function dd(t,o,e=!1){const s=Math.max(96,Math.round(512/o*.22)),c=document.createElement("canvas");c.width=512,c.height=s;const a=c.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,s);const f=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let u=1;u<f;u++)a.beginPath(),a.moveTo(u/f*512,0),a.lineTo(u/f*512,s),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=s*.06,a.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,512/2,s*.54,512*.86),t==="CALLE ELENA 18 36"){a.clearRect(0,0,512,s);let u=0;for(const p of t.split(" ")){const v=p.length*34;a.fillStyle="#14181e",a.fillRect(u,15,v,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(p,u+v/2,50,v-6),u+=v+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const u=512/t.length;a.clearRect(0,0,512,s),a.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...t].forEach((p,v)=>{p!==" "&&(a.fillStyle="#181923",a.fillRect(v*u+1,0,u-2,s),a.fillStyle="#fffced",a.fillText(p,(v+.5)*u,s*.54,u-5))})}const d=new J1(c);return d.colorSpace=ur,d.anisotropy=4,d}function y1(t,o=18){return new mr(t.map(([e,n])=>new qe(e,n)),o)}function ud(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new jt,e=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),s=o.vertex([0,.009,0],[0,1,0],0,0);let c=[];for(const[d,u,p]of t){const v=p*Math.PI/180,h=Array.from({length:e},(r,l)=>{const i=2*Math.PI*l/e,m=Math.cos(i),w=Math.sin(i),b=m*d/1e3,x=w*d/1e3;return o.vertex([b,u/1e3,x],[m*Math.sin(v),Math.cos(v),w*Math.sin(v)],b,x)});for(let r=0;r<e;r++){const l=(r+1)%e;c.length?(o.tri(c[r],h[r],h[l]),o.tri(c[r],h[l],c[l])):o.tri(n,h[r],h[l])}c=h}for(let d=0;d<e;d++)o.tri(s,c[(d+1)%e],c[d]);const a=qt({key:"elena-lawn-cover",surface:`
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
}`}),f=new Kt(o.build(),a);return f.name="elena-lawn-cover",f.position.set(-154.68,.098,61.42),f.receiveShadow=!0,f}function pd(t,o){const e=(p,v,h=t.painted)=>{const r=io.furniture.find(i=>i.id===p),l=new Kt(v.build(),h);l.name=p+(h===t.painted?"":"-canopy"),l.rotation.y=(r.turn??0)*Math.PI/180,l.position.set(r.at[0],v1,r.at[1]),l.castShadow=l.receiveShadow=!0,o.add(l)};function n(p,v,h,r,l=!1){const i=h+r*.21;for(const m of[v-.21,v+.21]){for(const w of[i,h-r*.21])p.box(m-.015,0,w-.015,m+.015,w===i?.85:l?.62:.42,w+.015);l&&p.box(m-.02,.62,h-.23,m+.02,.66,h+.23)}p.box(v-.23,.42,h-.23,v+.23,.46,h+.23);for(let m=0;m<4;m++){const w=.515+.097*m;p.box(v-.225,w,i-.016,v+.225,w+.072,i+.016)}}const s=new jt,c=new jt;s.box(-.9,.725,-.45,.9,.755,.45);for(const p of[-1,1]){for(const v of[-.84,.84])s.box(v-.02,0,p*.39-.02,v+.02,.725,p*.39+.02);for(const v of[-.55,0,.55])n(s,v,p*.75,p)}n(c,0,0,1,!0),e("np-patio-dining-a",s),e("np-patio-armchair",c);const a=new jt,f=new jt;a.box(-.21,0,-.21,.21,.08,.21),a.box(-.023,.08,-.023,.023,2.76,.023),a.box(-.045,2.76,-.045,.045,2.81,.045);const d=.79;for(let p=0;p<4;p++){const v=p*Math.PI/2,h=Math.cos(v),r=Math.sin(v),l=(i,m,w)=>[i*h-w*r,m,i*r+w*h];f.quad(l(-d,2.33,d),l(d,2.33,d),l(.03,2.77,.03),l(-.03,2.77,.03)),f.quad(l(-d,2.24,d),l(d,2.24,d),l(d,2.33,d),l(-d,2.33,d))}e("np-patio-parasol",a);const u=qt({key:"np-patio-canvas",params:{side:go},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});e("np-patio-parasol",f,u)}function md(t,o){const e=new lo;e.name="props";const n=[],s=[];for(const x of o.signs){const k=x.h??(x.text.length<=3?.18:.22),S=new pr(x.w,k),M=ja(dd(x.text,x.w,x.darkTiles),new Gt(.8,.8,.76),"sign-"+x.text.replace(/\s/g,"")),g=new Kt(S,M);g.position.set(x.x+x.nx*.012,x.y,x.z+x.nz*.012),g.lookAt(x.x+x.nx,x.y,x.z+x.nz),e.add(g)}const c=y1([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=y1([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),f=y1([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),d=y1([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),u=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],p=y1(u,32),v=p.getIndex().array,h=(u.length-1)*6,r=[],l=[];for(let x=0;x<v.length;x+=h){const k=x+h;r.push(...v.subarray(x,k-6)),l.push(...v.subarray(k-6,k))}p.setIndex(r.concat(l)),p.clearGroups(),p.addGroup(0,r.length,0),p.addGroup(r.length,l.length,1);const i=qt({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${Tt.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${Et.ox},${Et.oz}), vec2(${Et.cx},${Et.cz})));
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
    }`}),m=(x,k,S,M,g="none",y=!1,A=0)=>{const I=A?new Kt(p,[i,t.soil]):new Kt(y?f:M?c:a,y?t.ceramicBlue:t.pot);A&&!M&&I.scale.set(.66,.64,.66),I.position.set(x,k+(A?.012*(M?1:.7):.03),S);const E=new Kt(d,A?i:t.pot);E.position.set(x,k,S),E.scale.setScalar(M?1:.7),E.receiveShadow=!0,e.add(E),I.rotation.y=x*3.1,I.castShadow=!0,I.receiveShadow=!0,e.add(I);const G=M?.5:y?.55:.31;n.push({x,y:k+G+(A&&M?.47-A*.055:M?.45:.26),z:S,r:A&&M?.46:M?.48:.28,n:M?520:180,flower:g,hall:!!A}),s.push({x,z:S,r:M?.38:.25})};for(const x of[-1,1]){const[k,S]=h0(Et,8.25,x);m(k,Tt,S,!0,"none",!1,x)}const w=new jt,b=new jt;for(const[x,k]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[S,M]=h0(Et,x,k),g=(y,A,I,E,G,T,z)=>{const[q,_]=h0(Et,x+A,k+I);y.obox(q,_,Et.ax,Et.az,E,G,Tt+T,Tt+z)};g(w,0,0,.677,.395,0,.255),g(b,0,0,.636,.357,.255,.292);for(const y of[-1,1])g(w,y*.33,0,.04,.42,.255,.314),g(w,0,y*.19,.62,.04,.255,.314);s.push({x:S,z:M,r:.25}),n.push({x:S,y:Tt+.57,z:M,r:.28,n:180,flower:"none",hall:!0});for(let y=0;y<3;y++){const[A,I]=h0(Et,x+.24*y,k);n.push({x:A,y:Tt+.81+y*.23+(k>0?.12:0),z:I,r:.34+.03*y,n:235,hall:!0})}}for(const x of[new Kt(w.build(),t.painted),new Kt(b.build(),t.soil)])x.castShadow=x.receiveShadow=!0,x.name="elena-hedge-bed",e.add(x);for(const[x,k,S]of[[1.78,-xe+.35,!0],[1.68,xe-.35,!0],[5.6,-xe+.3,!1]]){const[M,g]=h0(Ve,x,k);m(M,ae,g,S,"none",!S)}for(const x of[-1,1]){const[k,S]=h0(Ie,qo-1.72,x*.86);m(k,ae,S,!1,"red")}for(const[x,k]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])m(x,0,k,!1,"red");{const x=new jt,[k,S]=h0(Ve,5.75,xe-.28),M=Ve.ax,g=Ve.az;for(let A=-2;A<=2;A++)x.obox(k+Ve.cx*A*.082,S+Ve.cz*A*.082,M,g,1.5,.074,.42,.46);for(const A of[.55,.67,.79])x.obox(k+Ve.cx*.17,S+Ve.cz*.17,M,g,1.5,.045,A,A+.105);for(const A of[-.65,.65])x.obox(k+M*A,S+g*A,M,g,.06,.4,0,.42),x.obox(k+M*A+Ve.cx*.17,S+g*A+Ve.cz*.17,M,g,.05,.05,.42,.9);const y=new Kt(x.build().translate(0,ae,0),t.timberBench);y.castShadow=!0,y.receiveShadow=!0,e.add(y),s.push({x:k+M*.5,z:S+g*.5,r:.35},{x:k-M*.5,z:S-g*.5,r:.35})}return pd(t,e),e.add(ud()),{group:e,balls:n,obstacles:s}}const vd=`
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
}`,gd=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function wd(t){const o=new lo;o.name="motes";const e=[];for(const s of t){const c=new Float32Array(s.n*3),a=new Float32Array(s.n*4);for(let l=0;l<s.n;l++)a[l*4]=Math.random(),a[l*4+1]=Math.random(),a[l*4+2]=Math.random(),a[l*4+3]=Math.random();const f=new _o;f.setAttribute("position",new qr(c,3)),f.setAttribute("aSeed",new qr(a,4));const d=s.a1-s.a0,u=s.c1-s.c0,p=new fr({vertexShader:vd,fragmentShader:gd,uniforms:{uTime:Xt.uTime,uSunColor:Xt.uSunColor,tShadow:{value:null},uShadowMat:{value:new to},uBoxMin:{value:new e0(0,s.y0,0)},uBoxSize:{value:new e0(d,s.y1-s.y0,u)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:fl,depthWrite:!1,transparent:!0}),v=new dl(f,p);v.frustumCulled=!1;const[h,r]=h0(s.f,s.a0,s.c0);v.matrixAutoUpdate=!1,v.matrix.makeBasis(new e0(s.f.ax,0,s.f.az),new e0(0,1,0),new e0(s.f.cx,0,s.f.cz)),v.matrix.setPosition(h,0,r),v.renderOrder=20,o.add(v),e.push(p)}return{group:o,bind:(s,c)=>{const a=s.shadow.map;for(const f of e)f.uniforms.tShadow.value=a?a.texture:null,f.uniforms.uShadowMat.value.copy(s.shadow.matrix),f.uniforms.uPx.value=c,f.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,f.visible=!!a}}}async function xd(t,o,e){const n=new lo;n.name="world";const s=ad(),c=()=>new Promise(D=>setTimeout(D,0));o(.05,"Laying the terracotta");const a=d3(E3(G3)),f=new Kt(Rh(l2),a);f.receiveShadow=!0,f.name="ground",n.add(f);{const D=new _o,W=[[1,Fo,-$t,.12],[co.level.rampLength,Fo,.12,$t],[Fo,Te.a1,-Te.hw,Te.hw],[Je.a0,Je.a1+.3,-1.7,Je.hw]],C=[],j=[];for(const[V,U,$,Q]of W){const l0=C.length/3;for(const[S0,b0]of[[V,$],[U,$],[U,Q],[V,Q]]){const[V0,K0]=h0(Et,S0,b0);C.push(V0,Tt,K0)}j.push(l0,l0+2,l0+1,l0,l0+3,l0+2)}if(D.setAttribute("position",new Se(C,3)),D.setAttribute("normal",new Se(C.map((V,U)=>U%3===1?1:0),3)),D.setAttribute("uv",new Se(new Array(C.length/3*2).fill(0),2)),D.setIndex(j),D.computeVertexNormals(),D.getAttribute("normal").getY(0)<0){for(let V=0;V<j.length;V+=3)[j[V+1],j[V+2]]=[j[V+2],j[V+1]];D.setIndex(j),D.computeVertexNormals()}const B=new Kt(D,a);B.receiveShadow=!0,n.add(B)}await c();const d=new jt,u=(D,W,C,j,N,B,V=B)=>{const U=($,Q,l0)=>{const[S0,b0]=h0(D,$,Q);return[S0,l0,b0]};d.quad(U(W,j,B),U(W,N,B),U(C,N,V),U(C,j,V))},p=-1.075;u(Qt,0,po,p,.02,0,ae);const[v,h]=h0(Qt,0,p),[r,l]=h0(Qt,po,p),i=[-Qt.cx,0,-Qt.cz];d.tri(d.vertex([v,0,h],i,0,0),d.vertex([r,ae,l],i,po,ae),d.vertex([r,0,l],i,po,0)),yo.forEach((D,W)=>u(Qt,D,yo[W+1]??po,.02,.78,ae*(W+1)/yo.length)),n.add(wf(s,a)),n.add(jh(s)),n.add(Wh(s,a)),n.add(Fh(s,e.foliageDensity)),n.add(Qh(s)),n.add(mf(s)),u(Qt,po,Wi,-1.12,1.12,ae);const m=(D,W=!1)=>{const C=V=>_t(Qt,...h0(Ve,V,D))[1],j=W?Eo:(-1.12-C(0))/(C(1)-C(0)),[N,B]=h0(Ve,j,D);return[N,ae+(W?.001:0),B]};d.quad(m(-xe),m(xe),m(xe,!0),m(-xe,!0)),u(Uo,0,he.end,-.64,he.across[0],0,.5),he.risers.forEach((D,W)=>u(Uo,D+ds,he.risers[W+1]??he.end,he.across[0],he.across[1],.5*(W+1)/he.risers.length)),n.add(xf(s));const w=Zo.find(D=>D.id==="miguel-inner");for(let D=1;D<w.pts.length;D++){const[W,C]=w.pts[D-1],[j,N]=w.pts[D],B=ne([W,C],[j-W,N-C]);u(B,-.07,Math.hypot(j-W,N-C)+.07,-1.15,1.15,ae+5e-4*D)}const b=(D,W)=>{const[C,j]=h0(Ie,-.35,D);if(W)return[C,ae+.002,j];const B=(-1.5-_t(Ye,C,j)[1])/(Ie.ax*Ye.cx+Ie.az*Ye.cz);return[C+Ie.ax*B,ae,j+Ie.az*B]};d.quad(b(-1.27,!0),b(1.27,!0),b(1.27,!1),b(-1.27,!1)),Zi.draw(d);const x=new Kt(d.build(),a);x.receiveShadow=!0,x.name="cervantes-upper-lane",n.add(x),o(.2,"Raising the walls");const k=sd(s);k.signs.push(...Ql),n.add(k.group),n.add(T3(s,e.foliageDensity,!1)),await c(),o(.45,"Filling the pools");const S=hd(s);n.add(S.group);const M=md(s,k);n.add(M.group),await c();const g=[...S.obstacles,...M.obstacles],y=(D,W)=>{if(B3(D,W))return!1;const[C,j]=_t(Et,D,W);if(C>=Te.a1-.34&&C<=Je.a1&&Math.abs(j)<Je.hw)return!1;const N=C>Fo-.55?1.15:$t;let B=C>=-1.38&&C<Te.a1-.34&&Math.abs(j)<N-.22;if(Hc(C,j,.22)&&(B=!0),C>=0&&C<Te.a1&&Math.abs(j)<$t&&!B)return!1;for(const ut of Zo){const P0=as(ut,D,W);P0.d<=ut.hw-.05&&P0.s>=ut.walk[0]&&P0.s<=ut.walk[1]&&(B=!0)}if(!B)for(const ut of bo)Ao(ut,D,W,-.22)&&(B=!0);!B&&D>ee.x0+.25&&D<ee.x1&&W>ee.z0+.25&&W<ee.z1-.25&&(B=!0),!B&&D>-137.65&&D<-119.7&&W>85.8&&W<99.3&&(B=Ga(D,W)||D>-137.58+Math.max(0,W-89.43)*.45&&D<-121&&W>86.3&&W<98),$h(D,W)&&(B=!0);const[V,U]=_t(ta,D,W);V>=-.56&&V<hs-.22&&Math.abs(U)<.31&&(B=!0);const[$,Q]=_t(Uo,D,W);if($>=0&&$<he.end&&(Q<-.6||Q>he.across[1])&&Math.abs(Q)<1.4||$>2.4&&$<3.7&&Math.abs(Q)>.61&&Math.abs(Q)<1.4||(B=Bl(D,W)||U5(D,W)||Vr(D,W)||(Xl(D,W)??B),ql(D,W)||!B&&!Il(D,W))||D<-181&&W>9&&W<25.3&&(We(D,W,ei)||Vo(D,W,ei)<.25)||W>89&&W<101&&D<-134&&D>-140&&(We(D,W,Qc)||Vo(D,W,Qc)<.22))return!1;const[l0,S0]=_t(Ie,D,W);if(l0>qo-1.39&&l0<qo-.78&&Math.abs(S0)>.8&&Math.abs(S0)<1.8||l0>-.78&&l0<.1&&Math.abs(S0)>.63&&Math.abs(S0)<1.9)return!1;const[b0,V0]=_t(He,D,W);if(b0>-1&&b0<.4&&Math.abs(V0)>.51&&Math.abs(V0)<3.9)return!1;const[K0,Q0]=_t(Ve,D,W);if(Math.abs(K0-Eo+.15)<.36&&Math.abs(Q0)>.9&&Math.abs(Q0)<xe+.3||K0>Xo-.48&&K0<Xo+.15&&Math.abs(Q0)>1.14&&Math.abs(Q0)<1.94||Z5(D,W,.38)||X5(D,W,.38)||xi(D,W))return!1;for(const ut of g)if(Math.hypot(D-ut.x,W-ut.z)<ut.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const A=Ef(s,k,e.foliageDensity,(D,W,C)=>tr(D,W,C),M.balls);n.add(A.group);const I=_3(A.group,s,e.foliageDensity);for(const D of A.obstacles)g.push(D);await c();const E=[];for(const D of k.lanterns.filter(W=>W.hanging)){const W=new ul(16761993,1.3,6.5,2);W.position.set(D.x,D.y-.9,D.z),W.castShadow=!1,n.add(W),E.push(W)}const G=[];{const[D,W]=h0(Et,Fo/2,0);G.push([D,W,Et.ax,Et.az,Fo/2,$t,Rn,2.4]);const[C,j]=h0(Ve,(Eo+Xo)/2,0),[N,B]=h0(Ie,qo/2,0);G.push([N,B,Ie.ax,Ie.az,qo/2,1.27,on,1.5]),G.push([C,j,Ve.ax,Ve.az,(Eo-Xo)/2,xe,on,2.2])}h1("covered passages",G.length,Xt.uCoverA.value.length),G.forEach((D,W)=>{Xt.uCoverA.value[W].set(D[0],D[1],D[2],D[3]),Xt.uCoverB.value[W].set(D[4],D[5],D[6],D[7])});const T=G.map(D=>({cx:D[0],cz:D[1],ax:D[2],az:D[3],halfLen:D[4]+1.2,halfWidth:D[5]+.2,height:D[6]+.2,density:.2}));{const D=Te.a0,W=Je.a1,[C,j]=h0(Et,(D+W)/2,0);T.push({cx:C,cz:j,ax:Et.ax,az:Et.az,halfLen:(W-D)/2,halfWidth:Te.hw+.2,height:3.6,density:.18})}h1("shaft air boxes",T.length,De.air);const z=(D,W)=>{for(const C of G){const j=D-C[0],N=W-C[1],B=j*C[2]+N*C[3],V=-j*C[3]+N*C[2];if(Math.abs(B)<C[4]&&Math.abs(V)<C[5]+.1)return Math.min(1,(C[4]-Math.abs(B))/2)}return 0},q=(D,W)=>{for(const N of r2.mats){const B=D-N.x,V=W-N.z,U=Math.cos(N.angle),$=Math.sin(N.angle);if(Math.abs(U*B+$*V)<N.along&&Math.abs(-$*B+U*V)<N.across)return"pebble"}const[C,j]=_t(Et,D,W);if(Hc(C,j)&&Math.abs(j)>$t)return"tile";if(C>0&&C<1.65&&j>.12&&j<$t)return"rubber";for(const N of bo)if(Ao(N,D,W)&&N.kind===2)return"glaze";if(Vr(D,W)&&Fi(D,W)[0]>=.15)return"tile";if(Ga(D,W)||W>85&&D>-139)return"deck";for(const N of Zo)if(as(N,D,W).d<N.hw&&N.kind===2)return"glaze";return"tile"},_=wd([{f:Et,a0:.2,a1:Fo,c0:-$t+.05,c1:$t-.05,y0:Tt+.1,y1:Rn-.1,n:1400},{f:Et,a0:Fo,a1:Je.a1,c0:-1.7,c1:Je.hw,y0:Tt+.1,y1:3.3,n:1600}]);n.add(_.group),t.add(n),o(1,"Ready");const R=[...A.emitters,{x:Yc[0],z:Yc[1],kind:"pool"},{x:Oc[0],z:Oc[1],kind:"pool"}];return{group:n,sections:I,mats:s,arch:k,walkable:y,slide:xi,groundY:Qi,surfaceAt:q,coverAt:z,airs:T,lights:E,emitters:R,motes:_}}const bd=2.1,bi=3.8,yd=.75;class Md{constructor(o){mt(this,"x",0);mt(this,"z",0);mt(this,"yaw",0);mt(this,"pitch",0);mt(this,"eye",1.62);mt(this,"y",0);mt(this,"vx",0);mt(this,"vz",0);mt(this,"phase",0);mt(this,"crouchT",0);mt(this,"yawVel",0);mt(this,"dip",0);mt(this,"lastGround",0);mt(this,"onStep",null);mt(this,"speed",0);this.env=o}teleport(o,e,n,s,c){this.x=o,this.z=e,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=c!==void 0?c-this.eye:this.lastGround}update(o,e,n){var M,g,y;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const s=e.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const c=e.crouch?yd:e.run?bi:bd,a=Math.sin(this.yaw),f=-Math.cos(this.yaw),d=Math.cos(this.yaw),u=Math.sin(this.yaw);let p=a*e.move.y+d*e.move.x,v=f*e.move.y+u*e.move.x;const h=Math.hypot(p,v);h>1&&(p/=h,v/=h);const r=p*c,l=v*c,i=h>.01?7:9;this.vx+=(r-this.vx)*Math.min(1,o*i),this.vz+=(l-this.vz)*Math.min(1,o*i);const m=this.x,w=this.z,b=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let A=0;A<b;A++){const I=this.vx*o/b,E=this.vz*o/b,G=this.x+I,T=this.z+E;if(this.env.walkable(G,T)){this.x=G,this.z=T;continue}const z=(g=(M=this.env).slide)==null?void 0:g.call(M,G,T);z&&this.env.walkable(...z)?[this.x,this.z]=z:this.env.walkable(G,this.z)?(this.x=G,this.vz*=.5):this.env.walkable(this.x,T)?(this.z=T,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const x=Math.hypot(this.x-m,this.z-w);this.speed=o>0?x/o:0;const k=this.env.groundY(this.x,this.z);Math.abs(k-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=k,this.y+=(k-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const S=this.phase;this.phase+=x*(e.run?2.15:2.6),Math.floor(S/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((y=this.onStep)==null||y.call(this,this.speed))}apply(o,e,n){const s=this.eye-(this.eye-1.05)*this.crouchT,c=e,a=Math.min(1,this.speed/bi),f=Math.abs(Math.sin(this.phase))*(.022+.03*a)*c*Math.min(1,this.speed/.6),d=Math.sin(this.phase)*.012*c*Math.min(1,this.speed/.6),u=Math.sin(n*1.6)*.004*c,p=Math.cos(this.yaw),v=Math.sin(this.yaw);o.position.set(this.x+p*d,this.y+s+f+u-this.dip*c,this.z+v*d),o.rotation.order="YXZ";const h=te.clamp(-this.yawVel*.012,-.05,.05)*c+Math.sin(this.phase*.5)*.004*c*a;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*c,-this.yaw,h)}}function yi(t,o,e=!1){const n=Math.floor(t.sampleRate*o),s=t.createBuffer(2,n,t.sampleRate);for(let c=0;c<2;c++){const a=s.getChannelData(c);let f=0,d=0,u=0;for(let p=0;p<n;p++){const v=Math.random()*2-1;e?(f=.99765*f+v*.099,d=.963*d+v*.2965,u=.57*u+v*1.0526,a[p]=(f+d+u+v*.1848)*.18):a[p]=v}}return s}function Mi(t,o,e){const n=Math.floor(t.sampleRate*o),s=t.createBuffer(2,n,t.sampleRate);for(let c=0;c<2;c++){const a=s.getChannelData(c);for(let f=0;f<n;f++){const d=f/t.sampleRate;a[f]=(Math.random()*2-1)*Math.pow(1-d/o,3)*.5}for(const f of e){const d=Math.floor((f+c*.0031)*t.sampleRate);d<n&&(a[d]+=.6*(1-f/o))}}return s}class Sd{constructor(o){mt(this,"ctx",null);mt(this,"master");mt(this,"dry");mt(this,"wetIn");mt(this,"wetOut");mt(this,"passageSend");mt(this,"courtSend");mt(this,"noise");mt(this,"pink");mt(this,"cicadas",[]);mt(this,"pools");mt(this,"poolGain");mt(this,"poolPanner");mt(this,"outside");mt(this,"nextSong",0);mt(this,"nextVoice",0);mt(this,"birds");mt(this,"whistle");mt(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=yi(e,3),this.pink=yi(e,6,!0);const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=e.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(n).connect(s).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const c=e.createConvolver();c.buffer=Mi(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=Mi(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(c).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,e,n,s=3,c=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=s,a.rolloffFactor=c,a.positionX.value=o,a.positionY.value=e,a.positionZ.value=n,a}beds(){const o=this.ctx;{const e=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const s=o.createGain();s.gain.value=.016;const c=o.createOscillator();c.frequency.value=.07;const a=o.createGain();a.gain.value=.009,c.connect(a).connect(s.gain),c.start(),e.connect(n).connect(s).connect(this.outside)}for(const[e,n,s]of[[-214,8.3,.67],[-75,11.8,.84]]){const c=o.createBiquadFilter();c.type="lowpass",c.frequency.value=750,c.Q.value=-3;const a=o.createGain();a.gain.value=.037;const f=o.createOscillator();f.frequency.value=1/n;const d=o.createGain();d.gain.value=.022,f.connect(d).connect(a.gain);const u=o.createGain();u.gain.value=420,f.connect(u).connect(c.frequency),f.start(),this.loop(this.pink,s).connect(c).connect(a).connect(this.panner(e,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const e=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const s=o.createOscillator();s.frequency.value=.6;const c=o.createGain();c.gain.value=300,s.connect(c).connect(n.frequency),s.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),e.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const e=this.ctx,n=[];for(const s of o)n.every(c=>Math.hypot(c.x-s.x,c.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const c=this.loop(this.noise,1),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const f=e.createGain();f.gain.value=0;const d=e.createOscillator();d.type="square",d.frequency.value=55+Math.random()*60;const u=e.createGain();u.gain.value=.5,d.connect(u).connect(f.gain),d.start();const p=e.createGain();p.gain.value=0;const v=this.panner(s.x,3.5,s.z,2.5,1.4);c.connect(a).connect(f).connect(p).connect(v),v.connect(this.dry),v.connect(this.wetIn),this.cicadas.push({g:p,p:v,x:s.x,z:s.z})}}add(o){const e=o.filter(n=>n.kind==="cicada");this.birds.push(...e),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(e)}song(o,e){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const c=this.birds.filter(v=>{const h=Math.hypot(o-v.x,e-v.z);return h>5&&h<17}),a=c[Math.floor(Math.random()*c.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const f=this.panner(a.x,4.4,a.z,8,.65);f.connect(this.outside);const d=.91+Math.random()*.18;let u=n.currentTime+.04;const p=(v,h,r,l,i)=>{const m=n.createOscillator();m.setPeriodicWave(this.whistle);const w=v*(.9+Math.random()*.2);m.frequency.setValueAtTime(h*d,u),m.frequency.exponentialRampToValueAtTime(r*d,u+w*.32),m.frequency.exponentialRampToValueAtTime(l*d,u+w*.86),m.frequency.exponentialRampToValueAtTime(l*d*.92,u+w);const b=n.createGain();b.gain.setValueAtTime(0,u);const x=i*(2+Math.random()*.5);b.gain.linearRampToValueAtTime(x,u+.012),b.gain.exponentialRampToValueAtTime(x*.65,u+w*.62),b.gain.linearRampToValueAtTime(0,u+w),m.connect(b).connect(f),m.start(u),m.stop(u+w),u+=w+.008+Math.random()*.014};if(!s)p(.19,1740,2310,2100,.021),p(.1,2040,1790,1590,.016),u+=.08+Math.random()*.12,p(.13,1470,1690,2590,.019),Math.random()<.7&&p(.15,2610,2490,1780,.014);else{p(.095,2980,3550,2460,.012),u+=.1;const v=3+Math.floor(Math.random()*4);for(let h=0;h<v;h++){const r=3420-h*95;p(.062,r,r*1.15,r*.75,.012-h*.001)}}this.nextSong=u+2.2+Math.random()*4.8}step(o,e,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,c=s.currentTime,a=s.createBufferSource();a.buffer=this.noise;const f=s.createBiquadFilter(),d=s.createBiquadFilter(),u=s.createGain(),p=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let v=.06;switch(o){case"glaze":f.type="bandpass",f.frequency.value=3200,f.Q.value=1.5,v=.09;break;case"pebble":f.type="bandpass",f.frequency.value=2200,f.Q.value=.6,v=.12;break;case"rubber":f.type="lowpass",f.frequency.value=320,f.Q.value=.7,v=.08;break;case"deck":f.type="bandpass",f.frequency.value=1500,f.Q.value=1,v=.05;break;default:f.type="bandpass",f.frequency.value=2400,f.Q.value=1.1,v=.06}if(d.type="peaking",d.frequency.value=350,d.gain.value=8,u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(.32*p,c+.004),u.gain.exponentialRampToValueAtTime(.001,c+v),a.playbackRate.value=.94+Math.random()*.12,a.connect(f).connect(d).connect(u),u.connect(this.dry),u.connect(this.wetIn),a.start(c,Math.random()*2,v+.02),o==="pebble")for(let h=1;h<3;h++){const r=s.createBufferSource();r.buffer=this.noise;const l=s.createGain();l.gain.setValueAtTime(0,c+h*.025),l.gain.linearRampToValueAtTime(.12*p,c+h*.025+.003),l.gain.exponentialRampToValueAtTime(.001,c+h*.025+.04),r.connect(f),r.connect(l).connect(this.dry),r.start(c+h*.025,Math.random()*2,.05)}}update(o,e,n,s,c,a){if(!this.ctx)return;const f=this.ctx,d=f.listener,u=f.currentTime;d.positionX&&(d.positionX.setTargetAtTime(o,u,.05),d.positionY.setTargetAtTime(e,u,.05),d.positionZ.setTargetAtTime(n,u,.05),d.forwardX.setTargetAtTime(Math.sin(s),u,.05),d.forwardY.value=0,d.forwardZ.setTargetAtTime(-Math.cos(s),u,.05),d.upX.value=0,d.upY.value=1,d.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*c,u,.3),this.courtSend.gain.setTargetAtTime(.25*(1-c),u,.3),this.cicadas.forEach((h,r)=>{const l=Math.max(0,Math.sin(a*(.09+r*.013)+r*2.1));h.g.gain.setTargetAtTime(.019*l*l*(1-.6*c),u,.5)});let p=1/0,v;for(const h of this.pools){const r=Math.hypot(o-h.x,n-h.z);r<p&&(p=r,v=h)}v&&(this.poolPanner.positionX.value=v.x,this.poolPanner.positionZ.value=v.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-p/14),u,.4),this.outside.gain.setTargetAtTime(1-c*.59,u,.32),this.enabled&&u>=this.nextSong&&this.song(o,n)}}const I2=ne([-100.46,74.56],[45.08,-26.42]),Bn=(t,o)=>h0(I2,t,o),Hd=(t,o)=>_t(I2,t,o),kd={x0:-125,x1:-46,z0:38,z1:154};function $s(t,o,e,n,s,c,a){const[f,d]=Bn(n,s);return{id:t,label:o,photo:"IMG_"+e,x:f,z:d,yaw:c,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const T2=[$s("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),$s("E2A","Eva · pool gate",2504,.045,0,239.6,-12),$s("E2B","Eva · bench",2727,38.4,0,235,-20),$s("E2C","Teodoro · inland",2493,0,40,329.6,-15),$s("E2D","Eva · paving",2732,18.8,0,218,-45),$s("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[ga,Si]=Pi.find(t=>t.id==="jorge").points,zd=ne([ga[0],ga[1]],[Si[0]-ga[0],Si[1]-ga[1]]),_1=(t,o)=>h0(zd,t,o),Pd={x0:-140,x1:-15,z0:100,z1:198};function Hs(t,o,e,n,s,c,a,f){const[d,u]=_1(n,s);return{id:t,label:o,photo:"IMG_"+e,x:d,z:u,yaw:c,pitch:a,fov:62,note:f}}const q2=[Hs("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Hs("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Hs("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Hs("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Hs("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Hs("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],Ad=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),Id=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],Td={x0:-130,x1:49,z0:90,z1:245},E2=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...Id,...Ad],$a=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:d0(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function qd(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?$a[0]:$a.find(e=>e.id===o)??null}function M1(t,o,e,n,s,c,a=c+.3){const f=ne(o,[n[0]-o[0],n[1]-o[1]]);return{a:t,b:e,frame:f,strip:c,mouth:a,length:_t(f,...n)[0],cross:_t(f,...s)[0]}}const D2=[M1("elena",Bn(-24.5,0),"eva",Bn(-13,0),Bn(-16.9,0),.5),M1("elena",Bn(56,0),"eva",Bn(47,0),Bn(51.4,0),.36),M1("eva",Bn(0,76),"jorge",_1(93.415,-2),[-60.1,142.8],.34),M1("jorge",_1(39,0),"coast",_1(39,6),_1(39,2.4),4),M1("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],ki=.7,Ed=.4;function Dd(t,o,e){return D2.some(n=>{if(t!==n.a&&t!==n.b)return!1;const[s,c]=_t(n.frame,o,e);return Math.abs(c)>n.strip?!1:t===n.a?s>=0&&s<=n.cross+ki:s>=n.cross-ki&&s<=n.length})}function Gd(t,o,e){for(const n of D2){if(t!==n.a&&t!==n.b)continue;const[s,c]=_t(n.frame,o,e);if(s<0||s>n.length||Math.abs(c)>n.mouth)continue;const a=t===n.a?1:-1;if((s-n.cross)*a<Ed)continue;const f=Math.max(-n.strip+.05,Math.min(n.strip-.05,c));return{to:a>0?n.b:n.a,spot:h0(n.frame,s,f),back:h0(n.frame,n.cross-a*.8,f)}}return null}const[wa,xa]=U2.points,ba=ne([(wa[0]+xa[0])/2,(wa[1]+xa[1])/2],[xa[1]-wa[1],wa[0]-xa[0]]);function _d(t,o,e,n){if(t!=="coast")return null;const[s,c]=_t(ba,o,e),a=Math.sin(n)*ba.ax-Math.cos(n)*ba.az;return Math.abs(s)>.75||Math.abs(c)>.6||a*-Math.sign(s)<.6?null:h0(ba,-Math.sign(s)*1.1,0)}const ve=t=>document.getElementById(t);function S1(t,o){ve("loader-bar").style.width=Math.round(t*100)+"%",ve("loader-text").textContent=o}function cr(t){const o=ve("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",ve("loader").hidden=!0}const Wd=()=>new Promise(t=>requestAnimationFrame(()=>t()));function Rd(t,o){if(Ao(bo[1],t,o)||Ao(bo[2],t,o))return"Calle Elena · covered walkway";if(Ao(bo[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>ee.x0&&t<ee.x1&&o>ee.z0&&o<ee.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if(We(t,o,c1)||We(t,o,r1))return"Main car park · provisional";if(t>-92&&H1(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",n=9;for(const s of Zo){const c=as(s,t,o).d;c<n&&(n=c,e=s.name)}return e}const tn={elena:{views:[...br,...$a],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:T2,bounds:kd,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:q2,bounds:Pd,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:E2,bounds:Td,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function jd(){var Lt;B2(),yl();const t=i5(),o=(Lt=t.cam)==null?void 0:Lt.toUpperCase();let e=["eva","jorge","coast"].find(i0=>tn[i0].views.some(R0=>R0.id===o))??"elena";const n=()=>tn[e].views[0];W3();{const i0=new URLSearchParams(location.search);i0.get("el")&&(e1.el=Number(i0.get("el"))),i0.get("az")&&(e1.az=Number(i0.get("az")))}w1&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const s=ve("view"),c=new ti(t.time?{time:t.time}:{});t.quality?c.value.quality=t.quality:w1&&!localStorage.getItem("villacana-pilot-settings-v2")&&(c.value.quality=ti.defaultQuality(!0)),(t.cam||!t.hud)&&(c.value.flashlight=!1);let a;try{a=new T5(s,()=>c.value)}catch(i0){cr("WebGL 2 is required. "+i0.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){cr("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=t.debug;const f=a.renderer,d=new hr,u=new pl(62,16/9,.05,400);d.add(u),S1(.05,"Lighting the sky");const p=new R5(f);d.add(p.dome);const v=new ml(16777215,1);v.castShadow=!0,d.add(v,v.target),a.sun=v;const h=new vl(16773596,0,22,.42,.55,1.6);h.position.set(.12,-.18,0),h.target.position.set(0,-.3,-4),u.add(h,h.target);let r=n().shafts??1,l=n().warm??0,i=0;a.viewEV=n().ev??0;let m=Br(c.value.time);const w=()=>tn[e].bounds??[void 0,El,Dl][i],b=()=>{R3(v,m.dir,Xn[c.value.quality].shadowSize,w()),f.shadowMap.needsUpdate=!0},x=()=>i>0&&c.value.time==="golden"?.85:l,k=()=>{Xt.uSkyWarm.value=x(),m=Br(c.value.time),v.color.copy(m.colour),v.intensity=Xt.uSunIntensity.value,a.sunColor.copy(m.colour).multiplyScalar(Xt.uSunIntensity.value/7),a.shaftGain=(c.value.time==="golden"?3.45:1)*r,a.flare=c.value.time==="midday"?.5:1,b(),p.refreshEnvironment(d);const i0=Math.max(.1,Math.sin(m.sun.elevation*Math.PI/180)),R0=Xt.uSunIntensity.value*Math.pow(i0,.6)*.42*(1+.9*Xt.uSkyWarm.value);Xt.uGroundBounce.value.setRGB(m.colour.r*.4*R0,m.colour.g*.26*R0,m.colour.b*.17*R0)},S=Xn[c.value.quality];a.setQuality(S);const M=()=>Math.min(window.devicePixelRatio||1,2),g=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],y=()=>{const[i0,R0]=g();a.fit(i0,R0,t.w?1:M()),u.aspect=i0/R0,u.fov=i0<R0?78:62,u.updateProjectionMatrix()};y(),k(),S1(.15,"Building "+tn[e].name),await Wd();const I={elena:async()=>{var vt;const i0=j3().catch(it=>(console.warn("Miguel banana unavailable",it),null)),R0=await xd(d,(it,zt)=>S1(.15+.7*it,zt),Xn[c.value.quality]),J0=await i0;return J0&&((vt=R0.group.getObjectByName("W1"))==null||vt.add(J0)),R0},eva:async()=>(await rc(async()=>{const{buildEva:i0}=await import("./index-Lw0JIygo.js");return{buildEva:i0}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]),import.meta.url)).buildEva(d),jorge:async()=>(await rc(async()=>{const{buildJorge:i0}=await import("./index-Bx6WRXzS.js");return{buildJorge:i0}},__vite__mapDeps([15,1,2,4,5,8,9,6,7,10,11,12,13,14]),import.meta.url)).buildJorge(d),coast:async()=>(await rc(async()=>{const{buildCoast:i0}=await import("./index-CCbhG8pg.js");return{buildCoast:i0}},__vite__mapDeps([16,1,2,8,4,5,9,17,7,10,11,12,18,6,13,14]),import.meta.url)).buildCoast(d)},E={},G=async i0=>{const R0=E[i0];if(R0)return R0;const J0=await I[i0](),vt=J0.walkable;return J0.walkable=(it,zt)=>vt(it,zt)||Dd(i0,it,zt),E[i0]=J0};let T=await G(e);a.setAirBoxes(T.airs),f.shadowMap.needsUpdate=!0;const z=new Md({walkable:(i0,R0)=>T.walkable(i0,R0),groundY:(i0,R0)=>T.groundY(i0,R0),slide:(i0,R0)=>{var J0;return(J0=T.slide)==null?void 0:J0.call(T,i0,R0)}});function q(i0=!1){var it;const R0=e==="elena"&&(i>0?z.x>-103||z.z<-15:z.x>-95||z.z<-25),J0=i===2?z.z>22&&z.x>-48:z.z>28&&z.x>-42,vt=R0?J0?2:1:0;vt!==i&&(i=vt,Xt.uSkyWarm.value!==x()?k():b()),(it=T.sections)!=null&&it.update(z.x,z.z,i0)&&(f.shadowMap.needsUpdate=!0)}const _=new Sd(T.emitters);_.setEnabled(c.value.sound);let R=tn[e].bounds?tn[e].views.find(i0=>i0.id===o):r5(t.cam)??qd(t.cam)??null;const D=(i0,R0=!0)=>{z.teleport(i0.x,i0.z,i0.yaw,i0.pitch,i0.y),q(!0);const J0=i0.time??"golden";R0&&(a.viewEV=i0.ev??0);const vt=i0.sunEl??NaN,it=i0.sunAz??NaN;R0&&(l=i0.warm??0);const zt=R0?x():Xt.uSkyWarm.value,we=!(Object.is(Qn.el,vt)&&Object.is(Qn.az,it))||zt!==Xt.uSkyWarm.value;if(Xt.uSkyWarm.value=zt,R0&&(r=i0.shafts??1,a.shaftGain=(c.value.time==="golden"?3.45:1)*r,Qn.el=vt,Qn.az=it),R0&&(!t.time&&c.value.time!==J0||we)){t.time||(c.value.time=J0),k();const se=document.getElementById("s-time");se&&(se.value=J0)}if(a.glareWorld=null,a.glareAmt=0,R0&&i0.glare){z.apply(u,0,0),u.updateMatrixWorld();const Ft=new e0(i0.glare[0]*2-1,i0.glare[1]*2-1,.5).unproject(u).sub(u.position).normalize();a.glareWorld=u.position.clone().addScaledVector(Ft,11),a.glareAmt=i0.glare[2]}const ce=ve("compare");ce.src="photos-ref/"+i0.photo+".jpg"};D(R??n(),!!R);const W=Ml(location.search),C=!!W&&T.walkable(W[0],W[1]);C&&(z.teleport(...W),a.glareWorld=null,a.glareAmt=0,q(!0));for(const i0 of document.querySelectorAll(".to-base")){const R0=()=>{i0.href=Dr(z,(R==null?void 0:R.id)??null)};for(const J0 of["pointerdown","contextmenu","focus","click"])i0.addEventListener(J0,R0)}z.apply(u,0,0),S1(.92,"Compiling shaders"),await f.compileAsync(d,u),S1(1,"Ready"),ve("loader").hidden=!0;let j=t.autostart||!t.hud?"play":"title",B=!!R&&(!t.hud||t.autostart)&&!t.hud;const V=new Set,U={move:new qe,run:!1,crouch:!1,lookDX:0,lookDY:0};let $=!1,Q=!1;const l0={id:-1,x:0,y:0,cx:0,cy:0},S0={id:-1,x:0,y:0};let b0=!1,V0=0,K0=0;const Q0=.0022,ut=ve("hud"),P0=ve("panel"),ft=ve("title"),gt=i0=>{const R0=ve("toast");R0.textContent=i0,R0.classList.add("show"),clearTimeout(gt.h),gt.h=window.setTimeout(()=>R0.classList.remove("show"),1800)};let L0;const A0=i0=>{j=i0,L0==null||L0.setEnabled(i0==="play"&&t.hud),ft.hidden=i0!=="title",ut.hidden=i0==="title"||!t.hud,P0.hidden=i0!=="pause",i0!=="play"&&document.pointerLockElement&&document.exitPointerLock()};A0(j),W&&!C&&gt("You can't stand at that spot in Afterlight yet");const wt=()=>{j==="play"&&c.value.sound&&_.start()};window.addEventListener("click",wt),window.addEventListener("pointerdown",wt),window.addEventListener("touchend",wt,{passive:!0});const ot=()=>{if(!(w1||!t.hud))try{const i0=s.requestPointerLock();i0&&typeof i0.catch=="function"&&i0.catch(()=>{})}catch{}};ve("explore").addEventListener("click",()=>{B=!1,A0("play"),ot()});const Y0=()=>A0("pause");ve("title-gear").addEventListener("click",Y0),ve("btn-pause").addEventListener("click",Y0),ve("panel-close").addEventListener("click",()=>A0(ft.hidden||j!=="title"?"play":"title")),ve("btn-resume").addEventListener("click",()=>{A0("play"),ot()}),ve("btn-restart").addEventListener("click",()=>{D(n()),A0("play"),ot(),gt(tn[e].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&j==="play"&&!w1&&!(L0!=null&&L0.isBusy())&&A0("pause")}),s.addEventListener("click",()=>{j==="play"&&!document.pointerLockElement&&ot()}),window.addEventListener("keydown",i0=>{var R0,J0;L0!=null&&L0.isBusy()||(i0.repeat||wt(),V.add(i0.code),i0.code==="Escape"&&(j==="pause"?(A0("play"),ot()):j==="play"&&A0("pause")),j==="play"&&(i0.code==="KeyF"&&!i0.shiftKey&&(c.set("flashlight",!c.value.flashlight),gt(c.value.flashlight?"Torch on":"Torch off")),i0.code==="KeyF"&&i0.shiftKey&&((J0=(R0=document.documentElement).requestFullscreen)==null||J0.call(R0)),i0.code==="KeyG"&&(c.set("bounce",!c.value.bounce),gt(c.value.bounce?"Bounced light on":"Bounced light off")),i0.code==="KeyC"&&($=!$),i0.code==="KeyP"&&U0()))}),window.addEventListener("keyup",i0=>V.delete(i0.code)),window.addEventListener("blur",()=>V.clear()),document.addEventListener("mousemove",i0=>{j==="play"&&(document.pointerLockElement===s?(U.lookDX+=i0.movementX*Q0,U.lookDY+=i0.movementY*Q0):b0&&(U.lookDX+=(i0.clientX-V0)*Q0*1.4,U.lookDY+=(i0.clientY-K0)*Q0*1.4,V0=i0.clientX,K0=i0.clientY))}),s.addEventListener("mousedown",i0=>{b0=!0,V0=i0.clientX,K0=i0.clientY}),window.addEventListener("mouseup",()=>b0=!1);const st=ve("stick"),H0=st.querySelector("i");st.addEventListener("touchstart",i0=>{const R0=i0.changedTouches[0],J0=st.getBoundingClientRect();l0.id=R0.identifier,l0.cx=J0.left+J0.width/2,l0.cy=J0.top+J0.height/2,l0.x=(R0.clientX-l0.cx)/(J0.width/2),l0.y=(R0.clientY-l0.cy)/(J0.height/2),i0.preventDefault()},{passive:!1});const H=i0=>{for(const R0 of Array.from(i0.changedTouches))if(R0.identifier===l0.id){const J0=st.getBoundingClientRect();let vt=(R0.clientX-l0.cx)/(J0.width/2),it=(R0.clientY-l0.cy)/(J0.height/2);const zt=Math.hypot(vt,it);zt>1&&(vt/=zt,it/=zt),l0.x=vt,l0.y=it,H0.style.transform="translate("+vt*34+"px,"+it*34+"px)"}else R0.identifier===S0.id&&(U.lookDX+=(R0.clientX-S0.x)*.0048,U.lookDY+=(R0.clientY-S0.y)*.0048,S0.x=R0.clientX,S0.y=R0.clientY);i0.preventDefault()},J=i0=>{for(const R0 of Array.from(i0.changedTouches))R0.identifier===l0.id&&(l0.id=-1,l0.x=l0.y=0,H0.style.transform=""),R0.identifier===S0.id&&(S0.id=-1)};s.addEventListener("touchstart",i0=>{if(j!=="play")return;const R0=i0.changedTouches[0];S0.id<0&&(S0.id=R0.identifier,S0.x=R0.clientX,S0.y=R0.clientY),i0.preventDefault()},{passive:!1}),window.addEventListener("touchmove",H,{passive:!1}),window.addEventListener("touchend",J),window.addEventListener("touchcancel",J),ve("btn-crouch").addEventListener("click",()=>$=!$),ve("btn-run").addEventListener("click",()=>{Q=!Q,ve("btn-run").classList.toggle("on",Q)}),ve("btn-torch").addEventListener("click",()=>c.set("flashlight",!c.value.flashlight));const o0=[["exposure",i0=>(i0>=0?"+":"")+i0.toFixed(1)+" EV"],["bodycam",i0=>Math.round(i0*100)+"%"],["motion",i0=>Math.round(i0*100)+"%"],["sharpness",i0=>Math.round(i0*100)+"%"]];for(const[i0,R0]of o0){const J0=ve("s-"+i0),vt=ve("o-"+i0);J0.value=String(c.value[i0]),vt.textContent=R0(Number(J0.value)),J0.addEventListener("input",()=>{c.set(i0,Number(J0.value)),vt.textContent=R0(Number(J0.value))})}const a0=ve("s-quality"),y0=()=>a0.querySelectorAll("button").forEach(i0=>i0.classList.toggle("on",i0.dataset.q===c.value.quality));y0(),a0.querySelectorAll("button").forEach(i0=>i0.addEventListener("click",()=>{const R0=i0.dataset.q;c.set("quality",R0),a.setQuality(Xn[R0]),y(),k(),y0(),gt(Xn[R0].label)}));const t0=ve("s-time");t0.value=c.value.time,t0.addEventListener("change",()=>{c.set("time",t0.value),k()});const x0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[i0,R0]of x0){const J0=ve(i0);J0.checked=!!c.value[R0],J0.addEventListener("change",()=>c.set(R0,J0.checked))}c.on((i0,R0)=>{for(const[J0,vt]of x0)vt===R0&&(ve(J0).checked=!!i0[vt]);R0==="sound"&&(_.setEnabled(i0.sound),i0.sound&&_.start())});const C0=ve("photo-views");for(const i0 of[...br,...$a,...E2,...q2,...T2]){const R0=document.createElement("button");R0.innerHTML="<b>"+i0.id+"</b>"+i0.label,R0.title=i0.note+" ("+i0.photo+")",R0.addEventListener("click",()=>{A0("play"),ot();const J0=Object.keys(tn).find(vt=>tn[vt].views.includes(i0));J0===e?D(i0):Z0(J0,()=>D(i0))}),C0.appendChild(R0)}const q0=ve("t-compare");q0.addEventListener("change",()=>ve("compare").hidden=!q0.checked);const U0=()=>{a.render(d,u,{time:performance.now()/1e3,dt:1/60});const i0=s.toDataURL("image/jpeg",.92),R0=document.createElement("a"),J0=new Date,vt=it=>String(it).padStart(2,"0");R0.download="villacana-"+J0.getFullYear()+"-"+vt(J0.getMonth()+1)+"-"+vt(J0.getDate())+"T"+vt(J0.getHours())+"-"+vt(J0.getMinutes())+"-"+vt(J0.getSeconds())+".jpg",R0.href=i0,R0.click(),gt("Still saved")};ve("btn-save").addEventListener("click",U0),t.hud&&(L0=xl({source:"afterlight",scene:d,camera:u,canvas:s,ignoreObject:p.dome,standing:()=>({position:[z.x,z.y,z.z],view:"first"}),links:()=>({openUrl:new URL(Sl(z,(R==null?void 0:R.id)??null),location.href).href,inspectUrl:new URL(Dr(z,(R==null?void 0:R.id)??null),location.href).href}),resetInput:()=>{V.clear(),b0=!1,l0.id=S0.id=-1,l0.x=l0.y=0},draw:()=>a.render(d,u,{time:performance.now()/1e3,dt:1/60}),onBusyChange:i0=>{i0&&document.pointerLockElement&&document.exitPointerLock()}}),L0.setEnabled(j==="play")),window.addEventListener("resize",y);const D0=ve("veil");let X0=!1,B0=0;const xt=i0=>new Promise(R0=>setTimeout(R0,i0)),tt=async(i0,R0)=>{if(!X0){X0=!0,B0=performance.now(),D0.textContent=i0,D0.classList.add("on");try{await xt(200),await R0()}finally{X0=!1,D0.classList.remove("on")}}},Z0=(i0,R0,J0)=>tt(E[i0]?"":"Opening "+tn[i0].name,async()=>{let vt;try{const it=!E[i0];vt=await G(i0),it&&_.add(vt.emitters)}catch(it){console.warn("Could not open "+i0,it),J0==null||J0(),gt("Could not open "+tn[i0].name+". Check your connection");return}d.remove(T.group),d.add(vt.group),T=vt,e=i0,R=n(),i=0,a.glareWorld=null,a.glareAmt=0,a.setAirBoxes(T.airs),k(),R0(),q(!0),z.apply(u,0,0),await f.compileAsync(d,u),f.shadowMap.needsUpdate=!0}),rt=(i0,R0)=>z.teleport(i0,R0,z.yaw*180/Math.PI,z.pitch*180/Math.PI),Pt=()=>{if(X0)return;const i0=Gd(e,z.x,z.z);if(i0){Z0(i0.to,()=>rt(...i0.spot),()=>rt(...i0.back));return}const R0=_d(e,z.x,z.z,z.yaw);R0&&tt("",()=>rt(...R0))};let Mt=performance.now(),Ot=0,Ct=0,et=0,St=0,kt="",bt=0;const yt={camera:u,pipeline:a,scene:d,store:c,player:z,frames:0,fps:0,openPanel:Y0,goHero:D,get world(){return T},get region(){return e},get moving(){return X0},builds:()=>E};window.__pilot=yt;const Dt=i0=>{const R0=Math.min(.1,(i0-Mt)/1e3);if(Mt=i0,X0&&D0.classList.contains("on")&&i0-B0>200){requestAnimationFrame(Dt);return}const J0=i0/1e3;Xt.uTime.value=J0;const vt=c.value;if(Xt.uBounce.value+=((vt.bounce?1:0)-Xt.uBounce.value)*Math.min(1,R0*6),h.intensity=vt.flashlight?14:0,X0)z.speed=0;else if(j==="play"&&!B){const it=zt=>V.has(zt)?1:0;U.move.set(it("KeyD")-it("KeyA")+l0.x,it("KeyW")+it("ArrowUp")-it("KeyS")-it("ArrowDown")-l0.y),U.lookDX+=(it("ArrowRight")-it("ArrowLeft"))*R0*1.8,U.run=V.has("ShiftLeft")||V.has("ShiftRight")||Q||Math.hypot(l0.x,l0.y)>.95,U.crouch=$,z.update(R0,U,vt.motion),Pt()}else j==="title"&&(U.lookDX=Math.sin(J0*.15)*6e-4,U.lookDY=0,U.move.set(0,0),z.update(R0,U,vt.motion));if(U.lookDX=0,U.lookDY=0,z.apply(u,B?0:vt.motion,J0),q(),p.follow(u),_.update(u.position.x,u.position.y,u.position.z,z.yaw,T.coverAt(z.x,z.z),J0),j==="play"&&t.hud){const it=tn[e].place??Rd(z.x,z.z);it!==kt&&(kt=it,bt=J0,ve("place").textContent=it),ve("place").style.opacity=J0-bt<3.5?"1":"0"}T.motes.group.visible=vt.shafts,T.motes.bind(v,a.height/(2*Math.tan(u.fov*Math.PI/360))),a.render(d,u,{time:J0,dt:R0}),Ot++,St++,et+=R0,et>1&&(Ct=St/et,St=0,et=0),yt.frames=Ot,yt.fps=Math.round(Ct),requestAnimationFrame(Dt)};z.onStep=i0=>_.step(T.surfaceAt(z.x,z.z),i0,U.crouch),requestAnimationFrame(Dt)}jd().catch(t=>cr(String(t&&t.message?t.message:t)));export{jt as M,I2 as a,wd as b,zd as c,_1 as d,$i as e,id as f,ad as g,We as h,Vo as i,Hd as l,dt as m,Ka as p,N0 as r,_t as t,ge as x};
