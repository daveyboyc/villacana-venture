const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-CuozMEgH.js","./materials-NfnKT7jL.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-BhcEukyK.js","./play-notes-store-DY8UXOK0.js","./geom-nXPzhRTs.js","./materials-BUKUvMCt.js","./slice-buildings-6rCTj_iC.js","./main-pool-lawn-B47SmaTF.js","./silvia-paving-CVYpQ9lq.js","./catalog-DUf2pVKY.js","./modulepreload-polyfill-B5Qt9EMX.js","./notes-tool-CIM8h6H7.js","./notes-tool-9mmj261b.css","./site-links-BFOZq_-j.js","./index-D6qfuUoL.js","./index-Dxd058DC.js","./smooth-path-BdCa_gDB.js","./dali_car_park_details-C9QMOMat.js"])))=>i.map(i=>d[i]);
var Si=Object.defineProperty;var zi=(e,o,t)=>o in e?Si(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var it=(e,o,t)=>zi(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{M as vc,N as ce,O as po,P as h1,Q as zr,s as ki,R as Ms,I as Gn,S as Pi,T as hn,m as kn,U as rs,V as Dc,n as Qe,W as kr,X as Je,Y as Qn,Z as Ai,$ as To,a0 as Ne,a1 as gc,a2 as ka,a3 as f1,a4 as Za,a5 as ms,a6 as Pr,a7 as Ka,a8 as Ge,a9 as K1,aa as hs,ab as qc,q as Ti,L as Ii,_ as Pa}from"./play-notes-store-DY8UXOK0.js";import{V as ho,C as Dt,a as c0,D as Ei,R as wc,H as ma,B as Bo,F as ye,O as Di,S as xc,M as Yt,b as bc,W as Ar,L as g1,c as We,d as Ye,U as Ja,e as qi,f as Gi,N as Ri,g as _i,P as Wi,h as Ci,i as Li,j as ee,I as Vo,k as ji,l as Bi,m as Fi,n as Ni,o as z1,p as Tr,q as Ir,r as Vi,s as Ui,t as Fo,G as mo,u as k1,v as Gc,w as yc,x as P1,Q as Ls,y as qs,z as Hi,A as Oi,E as Mc,J as Io,K as Ys,T as Er,X as $i,Y as O1,Z as Ko,_ as ns,$ as Yi,a0 as Xi,a1 as w1,a2 as Qs,a3 as Dr,a4 as Zi,a5 as Rc,a6 as Ki,a7 as Ji,a8 as Qi,a9 as t2,aa as e2,ab as o2}from"./materials-NfnKT7jL.js";import{c as ao,d as vs,a as wo,b as va,e as an,p as s2,f as Aa,g as Rs,l as _c,h as $1,m as n2}from"./notes-tool-CIM8h6H7.js";import{a as a2}from"./asset-DmZE65Zp.js";import{m as c2,r as r2,b as Wc,a as i2}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";function fo(e){let o=0;for(let t=0;t<e.length;t++){const s=e[t],n=e[(t+1)%e.length];o+=s[0]*n[1]-n[0]*s[1]}return o/2}function _e(e,o,t){let s=!1;for(let n=0,a=t.length-1;n<t.length;a=n++){const c=t[n][0],l=t[n][1],f=t[a][0],u=t[a][1];l>o!=u>o&&e<(f-c)*(o-l)/(u-l)+c&&(s=!s)}return s}function Sc(e,o,t,s,n,a){const c=n-t,l=a-s,f=c*c+l*l;let u=f>0?((e-t)*c+(o-s)*l)/f:0;return u=Math.max(0,Math.min(1,u)),Math.hypot(e-(t+u*c),o-(s+u*l))}function Lo(e,o,t){let s=1/0;for(let n=0;n+1<t.length;n++)s=Math.min(s,Sc(e,o,t[n][0],t[n][1],t[n+1][0],t[n+1][1]));return s}function zc(e){let o=1/0,t=1/0,s=-1/0,n=-1/0;for(const a of e)o=Math.min(o,a[0]),t=Math.min(t,a[1]),s=Math.max(s,a[0]),n=Math.max(n,a[1]);return[o,t,s,n]}function fn(e){let o=0,t=0;for(const s of e)o+=s[0],t+=s[1];return[o/e.length,t/e.length]}function Jt(e,o){const t=Math.hypot(o[0],o[1]),s=o[0]/t,n=o[1]/t;return{ox:e[0],oz:e[1],ax:s,az:n,cx:-n,cz:s}}function Pt(e,o,t){const s=o-e.ox,n=t-e.oz;return[s*e.ax+n*e.az,s*e.cx+n*e.cz]}function n0(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const Ve=(e,o,t)=>Math.max(o,Math.min(t,e)),o0=(e,o,t)=>e+(o-e)*t,fs=(e,o,t)=>{const s=Ve((t-e)/(o-e),0,1);return s*s*(3-2*s)},Mo={axis:vc.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},le={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:ce.end,stoneFrom:ce.across[0]}},Cc={along:8*le.ramp.pitch-le.gate,across:2*le.ramp.pitch-(le.ramp.crossPhase+1.5*le.ramp.pitch)},pt=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:Lc,apron:Ta,lane:Ia}=Mo,qr=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Lc.along.map(pt)}));
  vec2 d = p - vec2(${Lc.origin.map(pt)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${pt(Mo.crossing)};
  pitch = apron ? ${pt(Ta.pitch)} : ${pt(Ia.pitch)};
  edge = (apron ? ${pt(Ta.edge)} : ${pt(Ia.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${pt(Mo.slot)} : ${pt(Mo.crossing)}),
              w.y + (apron ? ${pt(Ta.crossPhase)} : ${pt(Ia.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${pt(Mo.slot)}) < ${pt(Mo.slotHalfBand)}
      || abs(w.x-${pt(Mo.crossing)}) < ${pt(Mo.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:jc,ramp:l2,porch:Bc}=le,h2=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${pt(jc.phase)},0.);
  vec2 landing = (p + vec2(${pt(Cc.along)},${pt(Cc.across)}))
                  * (${pt(jc.pitch)}/${pt(l2.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${pt(Bc.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${pt(Bc.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Gr=`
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
`,tn=Jt(Mo.axis.origin,Mo.axis.along),Go=(e,o)=>Pt(tn,e,o),ne=(e,o)=>n0(tn,e,o),Rr=30,f2=Jt(ao.foot,[ao.toward[0]-ao.foot[0],ao.toward[1]-ao.foot[1]]),kc=e=>n0(f2,Rr,-e),ga=Go(...kc(0))[0],Rn=[[2,.85],[6.4,.95],[Mo.slot,.57],[Mo.crossing,.57],[ga,.6]];function Pn(e){for(let o=1;o<Rn.length;o++){const[t,s]=Rn[o-1],[n,a]=Rn[o];if(e<=n)return s+(a-s)*Math.max(0,(e-t)/(n-t))}return .6}function d2(e,o){const[t,s]=Go(e,o);return t>=2&&t<ga&&Math.abs(s)<1.15?Pn(t):void 0}function u2(e,o){const[t,s]=Go(e,o);return t>=2.2&&t<ga+.35&&Math.abs(s)<(t<=11.45?.78:.69)}function Qa(e,o){const[t,s]=Go(e,o);return t<25.6&&Math.abs(s)<2.3}function p2(e,o){const[t,s]=Go(e,o);return t>14&&t<25.7&&s>0&&s<2.25}function m2(e,o){const[t,s]=Go(e,o);return s>0&&s<1.25&&(Math.abs(t-17.48)<.93&&s>.67||Math.abs(t-22.83)<.86&&s>.54)}function Xo(e){const o=e.map(t=>t.length);return()=>e.forEach((t,s)=>{t.length=o[s]})}const _s={x:-170.47,z:63.99,turn:-45,soil:.6},_r=-.54,Do=e=>e+_r,oo={x0:-125,x1:36,z0:-86,z1:103},v2={x0:-124,x1:-14,z0:-84,z1:52},g2={x0:-56,x1:36,z0:4,z1:104},[J1,d1]=po.wall.points,t1=Math.hypot(d1[0]-J1[0],d1[1]-J1[1]),zo=Jt(d1,[d1[0]-J1[0],d1[1]-J1[1]]);function qe(e,o){return n0(zo,e,-o)}function x1(e,o){const[t,s]=Pt(zo,e,o);return[t,-s]}const Ea=h1.frame.origin,Fc=h1.frame.toward,Ns=Jt(Ea,[Fc[0]-Ea[0],Fc[1]-Ea[1]]);function ws(e,o){return n0(Ns,e,o)}function w2(e,o){return Pt(Ns,e,o)}const wa=e=>{const o=zr.streets.find(t=>t.id===e);if(!o)throw new Error("Missing street in street_layout.json: "+e);return o.points},_n=zr.mainParkingRing,Q1=wa("picasso"),b1=wa("picasso-beach-lane"),js=wa("picasso-access"),ta=wa("bolivia"),u1=b1[0],ea=b1[b1.length-1],An=Math.hypot(ea[0]-u1[0],ea[1]-u1[1]),Tn=Jt(u1,[ea[0]-u1[0],ea[1]-u1[1]]);function Zo(e,o){return n0(Tn,e,-o)}function Wr(e,o){const[t,s]=Pt(Tn,e,o);return[t,-s]}const Wn=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],as=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],oa=po.island.centre,Cr=po.island.radius,Nc=Math.atan2(-Ns.cz,-Ns.cx),Vc=Math.atan2(-zo.az,-zo.ax),[Da,Uc]=po.centreRow.points,tc=Jt(Da,[Uc[0]-Da[0],Uc[1]-Da[1]]),x2=Math.atan2(tc.az,tc.ax),[qa,Hc]=po.southRow.points,b2=Jt(qa,[Hc[0]-qa[0],Hc[1]-qa[1]]),Lr=[...[8,16,26,36,48,58,68].map((e,o)=>{const[t,s]=ws(e,.35);return{id:`west-n-${o}`,x:t,z:s,angle:Nc,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((e,o)=>{const[t,s]=ws(e,.35);return{id:`west-s-${o}`,x:t,z:s,angle:Nc,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((e,o)=>{const t=o%2===0,[s,n]=n0(tc,e,t?-2.4:2.4);return{id:`centre-${o}`,x:s,z:n,angle:x2+(t?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Vc,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Vc,length:3.9,width:1.72,height:1.46,seed:.78}],y1=vs.centreRowPalms.items.map(e=>e.at),y2=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],M2=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],S2=wo.parterre.corners,ec=Ms.mouth.bollard;function i0(e,o){let t=ki(e,o)+_r;const[s,n]=Go(e,o);if(s>=122&&s<=130&&Math.abs(n)<=4){const a=Ve((128-s)/5,0,1);t=t+(-.27-t)*a*Ve((4-Math.abs(n))/1.5,0,1)}return t}function z2(e,o){const[t,s]=Go(e,o);return!!(t>=123&&t<=143&&Math.abs(s)<=5.5||e>=oo.x0&&e<=oo.x1&&o>=oo.z0&&o<=oo.z1&&(_e(e,o,_n)||_e(e,o,Wn)||_e(e,o,as)||Lo(e,o,js)<=5.5||Lo(e,o,Q1)<=7.5||Lo(e,o,b1)<=6.5||Lo(e,o,ta)<=6))}function k2(e,o){if(!z2(e,o))return;let t=i0(e,o);const[s,n]=x1(e,o);if(s>=-.8&&s<=27){const l=s>=2&&s<=10.2?-2.4:0,f=s>=14?2.6:1.65;n>=l&&n<=f&&(t+=.12*Ve((27-s)/2.2,0,1))}const[a,c]=Wr(e,o);if(a>=0&&a<=An&&c>=-2.95&&c<=-1.65&&(t+=.12),_e(e,o,as)){const[,l]=Pt(b2,e,o);if(l>=1.95&&l<=3.25)t+=.28*Ve((l-1.95)/1.3,0,1);else if(l>3.25){const f=Ve((l-3.25)/2.4,0,1);t+=.28*(1-f)+.02*f}}return t}function P2(e,o,t=.28){for(const s of Lr){const n=e-s.x,a=o-s.z,c=Math.cos(s.angle),l=Math.sin(s.angle),f=n*c+a*l,u=-n*l+a*c;if(Math.abs(f)<s.length*.5+t&&Math.abs(u)<s.width*.5+t)return!0}return!1}function A2(e,o){if(e<oo.x0||e>oo.x1||o<oo.z0||o>oo.z1)return!1;let t=!1;const[s,n]=Go(e,o);s>=122.3&&s<=141.5&&Math.abs(n)<(s<134?.68:1.55)&&(t=!0),!t&&Lo(e,o,js)<=.85&&(t=!0),!t&&(_e(e,o,_n)||_e(e,o,Wn))&&(t=!0),!t&&_e(e,o,as)&&(t=!0),!t&&(Lo(e,o,ta)<=2.3||Lo(e,o,Q1)<=2.75)&&(t=!0);const[a,c]=Wr(e,o);if(!t&&a>=-1.5&&a<=An+2.5&&c>=-2.7&&c<=1.65&&(t=!0),!t)return!1;const[l,f]=x1(e,o);if(l>=-t1-.25&&l<=.35&&Math.abs(f)<.45)return!1;const[u,p]=w2(e,o);if(!(u>=74.7&&u<=78.3)&&u>=.5&&u<=105.5&&Math.abs(p-3.2)<.42||Math.hypot(e-oa[0],o-oa[1])<Cr+.35)return!1;for(const[h,r]of y1)if(Math.hypot(e-h,o-r)<.85)return!1;if(_e(e,o,y2)||_e(e,o,M2)||_e(e,o,S2)||P2(e,o))return!1;for(const[h,r]of[[-10.1,49.2],[-9.1,50.6]]){const d=e-h,i=o-r,g=d*zo.ax+i*zo.az,w=-d*zo.az+i*zo.ax;if(Math.abs(g)<.78+.28&&Math.abs(w)<.56+.28)return!1}return!(Math.hypot(e-ec[0],o-ec[1])<.48)}const p1=93.6,e1=p1-va.end,oe=-.27,o1=-va.across[0],Xs=va.risers.map(e=>p1-e),In=71.7,Cn=123;function Mn(e,o){return o<o1?oe*Xs.filter(t=>e>t).length/Xs.length:oe*Ve((e-e1)/va.end,0,1)}function T2(e,o){const[t,s]=Go(e,o);return t>=In&&t<=Cn&&Math.abs(s)<=.95?Mn(t,s):t>=94.6&&t<=96.6&&s>=-2&&s<-.95?oe:k2(e,o)}function I2(e,o){const[t,s]=Go(e,o);return t>=64&&t<=Cn+.25&&Math.abs(s)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&s>-1.76&&s<0||A2(e,o)}function Ga(e,o){const[t,s]=ne(e,o);return{x:t,z:s}}const E2=[[26,-.45,1.5],[29.7,-.45,1.5]],Is=Jt(Gn.center,Gn.forward),xs=(e,o)=>n0(Is,e,o),jr=(e,o)=>Pt(Is,e,o),{beds:D2,openings:q2,doorway:Ra,paving:oc}=Pi,sc=[...oc.sections,...E2],Ln=sc.slice(1).flatMap(([e,o,t],s)=>{const[n,a,c]=sc[s];return n<e?[{a:n,b:e,l:a,r:o,t:c,s:t}]:[]});function Oc(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,s]=jr(e,o),n=.23;if(t<-7.6||t>sc.at(-1)[0]-n)return!1;if(t<.35)return Math.abs(s)<Gn.opening/2-n;const a=Ln.find(l=>t<=l.b),c=(t-a.a)/(a.b-a.a);return s>a.l+(a.r-a.l)*c+n&&s<a.t+(a.s-a.t)*c-n}const Br=q2.map(e=>{const[o,t]=e.facade,s=t[0]-o[0],n=t[1]-o[1],a=Jt(o,[s,n]);return{...e,frame:a,mid:Math.hypot(s,n)*e.at}}),Ue=Jt([...le.origin],[...le.along]),Ce=le.end,s1=[0,10,18,20.78,22.212226,23.61,29.5,Ce],Ao=e=>-.88552083*Math.max(0,(e-29.5)/(Ce-29.5)),is=(e,o=0)=>n0(Ue,e,o+Ao(e)),_a=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(le.gate-le.ramp.end)/13.2];function ge(e){const o=Math.max(1,s1.findIndex(t=>t>=e));return _a[o-1]+(_a[o]-_a[o-1])*(e-s1[o-1])/(s1[o]-s1[o-1])}function xa(e,o){const[t,s]=Pt(Ue,e,o);return[t,s-Ao(t)]}function G2(e,o){const[t,s]=xa(e,o);if(Math.abs(t-22.212226)<.77&&s>=-2.1&&s<-1)return .6;if(t>=-1e-7&&t<=Ce&&Math.abs(s)<=1)return ge(t)}function R2(e,o){const[t,s]=xa(e,o);if(!(t<-.5||t>Ce||Math.abs(s)>1.5))return Math.abs(t-22.212226)<.77&&s<-.74?!0:t>=-1e-7&&Math.abs(s)<(t>Ce-.45?.61:.77)}const _2=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,s])=>[[e,t],[o,t],[o,s],[e,s]].map(([n,a])=>n0(Ue,n,a)));function W2(e,o){const[t,s]=Pt(Ue,e,o);return t>11&&t<34.6&&s>-4.2&&s<5.4}const C2=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,s,n])=>{const[a,c]=is(Number(o));return{id:"W2-"+e,label:String(n),photo:"IMG_"+e,x:a,z:c,yaw:Number(t),pitch:Number(s),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),L2=[{s:11.45,c:-2.34,y:2.29,nx:-Ue.ax,nz:-Ue.az},{s:26.68,c:1.04,y:2.03,nx:-Ue.cx,nz:-Ue.cz}].map(({s:e,c:o,y:t,nx:s,nz:n})=>{const[a,c]=n0(Ue,e,o);return{x:a,y:t,z:c,nx:s,nz:n,w:.69,text:"CALLE EVA"}}),n1={x0:-186,x1:-117,z0:10,z1:126},j2={x0:-250,x1:-100,z0:-20,z1:140},B2=36.4552,F2=-5.05,[N2,V2]=xs(-1.45,0),[U2,H2]=xs(12,.14),Pc=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...C2,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Ga(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Ga(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Ga(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:N2,z:V2,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:U2,z:H2,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function O2(e){if(!e)return null;const o=e.toUpperCase();return Pc.find(t=>t.id===o)??null}const Gs={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},I1={grain:.019,halo:.032,fringe:0,distort:.103},$c={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function $2(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),s=n=>{const a=e.get(n);return a?Number(a):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in Gs?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:s("w"),h:s("h"),debug:e.get("debug")}}const $n=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function E1(){const e=new Ei(new Uint16Array(4),1,1,1);return e.format=wc,e.type=ma,e.needsUpdate=!0,e}const Nt={uTime:{value:0},uSunDir:{value:new c0(0,1,0)},uSunColor:{value:new Dt(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new Dt(.8,.6,.4)},uSkyZenith:{value:new Dt(.1,.2,.4)},uSkyMid:{value:new Dt(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new Dt(1,.5,.2)},uSkyGround:{value:new Dt(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:E1()},uProbeB:{value:E1()},uProbeC:{value:E1()},uProbeD:{value:E1()},uProbeOrigin:{value:new c0(0,0,0)},uProbeSize:{value:new c0(1,1,1)},uProbeOn:{value:0},uPcss:{value:new ho(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new ho(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new ho(0,0,-100,1))},uGroundBounce:{value:new Dt(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new ho(0,0,0,0))},uSkyWarm:{value:0}},Ac=new Bo;Ac.setAttribute("position",new ye([-1,-1,0,3,-1,0,-1,3,0],3));Ac.setAttribute("uv",new ye([0,0,2,0,0,2],2));const Y2="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",A1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,X2=new Di(-1,1,1,-1,0,1),Fr=new xc,Tc=new Yt(Ac,void 0);Tc.frustumCulled=!1;Fr.add(Tc);function ts(e,o,t={}){return new bc({vertexShader:Y2,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function es(e,o,t){Tc.material=o,e.setRenderTarget(t),e.render(Fr,X2)}function ls(e,o,t={}){return new Ar(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:ma,format:wc,minFilter:g1,magFilter:g1,depthBuffer:!1,generateMipmaps:!1,...t})}const Z2=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${A1}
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
}`,K2=`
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
}`;class J2{constructor(o,t){it(this,"rt");it(this,"tmp");it(this,"gtao");it(this,"blur");it(this,"frame",0);this.rt=ls(o,t,{type:Ja}),this.tmp=ls(o,t,{type:Ja}),this.gtao=ts(Z2,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Ye},uProj:{value:new Ye},uRes:{value:new We(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=ts(K2,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new We(1/o,1/t)},uProjInv:{value:new Ye}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,s,n){const a=this.gtao.uniforms;a.tDepth.value=s,a.tG.value=n,a.uProjInv.value.copy(t.projectionMatrixInverse),a.uProj.value.copy(t.projectionMatrix),a.uFrame.value=this.frame++%16,es(o,this.gtao,this.tmp);const c=this.blur.uniforms;c.tAO.value=this.tmp.texture,c.tDepth.value=s,c.uProjInv.value.copy(t.projectionMatrixInverse),es(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Q2=`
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
}`,tl=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class el{constructor(o,t){it(this,"down",[]);it(this,"up",[]);it(this,"downMat");it(this,"upMat");it(this,"levels",5);this.downMat=ts(Q2,{tSrc:{value:null},uTexel:{value:new We},uClamp:{value:40}}),this.upMat=ts(tl,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new We},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const s of[...this.down,...this.up])s.dispose();this.down=[],this.up=[];for(let s=0;s<this.levels;s++){const n=Math.pow(2,s+1);this.down.push(ls(o/n,t/n)),this.up.push(ls(o/n,t/n))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,s,n){let a=t,c=s,l=n;for(let m=0;m<this.levels;m++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/c,1/l),es(o,this.downMat,this.down[m]),a=this.down[m].texture,c=this.down[m].width,l=this.down[m].height;let f=this.down[this.levels-1].texture,u=this.down[this.levels-1].width,p=this.down[this.levels-1].height;for(let m=this.levels-1;m>=0;m--)this.upMat.uniforms.tLow.value=f,this.upMat.uniforms.tHigh.value=this.down[m].texture,this.upMat.uniforms.uTexel.value.set(1/u,1/p),this.upMat.uniforms.uMix.value=m===this.levels-1?0:.85,es(o,this.upMat,this.up[m]),f=this.up[m].texture,u=this.up[m].width,p=this.up[m].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const ol=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${A1}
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
}`,sl=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${A1}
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
}`,nl=`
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
}`;class al{constructor(o,t){it(this,"merged");it(this,"ldr");it(this,"fxaa");it(this,"merge");it(this,"comp");this.merged=ls(o,t,{generateMipmaps:!0,minFilter:qi}),this.ldr=ls(o,t,{type:Ja}),this.fxaa=ts(nl,{tSrc:{value:null},uRes:{value:new We(o,t)}}),this.merge=ts(ol,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new We(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new ho(0,0,0,0)},uGRes:{value:new We(o,t)}}),this.comp=ts(sl,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new We(o,t)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:I1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:I1.halo},uFringe:{value:I1.fringe},uDistort:{value:I1.distort},uAutoExp:{value:1},uSunUV:{value:new c0},uSunCol:{value:new Dt},uFlare:{value:1},uGlare:{value:new c0},uWarm:Nt.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,s,n){this.merge.uniforms.uHazeCol.value.set(o,t,s,n)}mergeInputs(o,t,s,n,a,c,l,f,u){const p=this.merge.uniforms;p.tDepth.value=l??null,f&&(p.uNear.value=f.near,p.uFar.value=f.far),u&&p.uShaftRes.value.copy(u),p.tColor.value=t,p.tG.value=s,p.tAO.value=n,p.tShaft.value=a,p.tSSR.value=c,p.uAO.value=n?1:0,p.uShaft.value=a?1:0,p.uSSR.value=c?1:0,es(o,this.merge,this.merged)}finish(o,t,s,n,a){const c=this.comp.uniforms;c.uSunUV.value.copy(a.sunUV),c.uSunCol.value.copy(a.sunCol),c.uFlare.value=a.flare,a.glare?c.uGlare.value.copy(a.glare):c.uGlare.value.set(0,0,0),c.tHdr.value=t,c.tBloom.value=s,c.tExp.value=n,c.tG.value=a.gbuf,c.uCourt.value=a.court,c.uEV.value=a.ev,c.uBodycam.value=a.bodycam,c.uSharp.value=a.sharp,c.uGrain.value=a.grain,c.uTime.value=a.time,c.uTone.value=a.tone,c.uAutoExp.value=a.auto?1:0,es(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,es(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const cl=`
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
}`;class rl{constructor(){it(this,"a",ls(1,1));it(this,"b",ls(1,1));it(this,"mat");it(this,"first",1);this.mat=ts(cl,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new We(1,1)}})}get texture(){return this.a.texture}render(o,t,s,n,a,c){const l=this.mat.uniforms;l.tColor.value=t,l.tG.value=c,l.tPrev.value=this.a.texture,l.uDt.value=Math.min(a,.1),l.uFirst.value=this.first,l.uSize.value.set(s,n),this.first=0,es(o,this.mat,this.b);const f=this.a;this.a=this.b,this.b=f}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const De={segments:24,rectangles:8,mats:4,air:4};function jn(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function un(e){return{value:Array.from({length:e},()=>new ho(0,0,0,0))}}function D1(e,o){const t=new Map;for(const s of e){if(!s.id||t.has(s.id))throw Error(`Invalid or duplicate ${o} ID: ${s.id}`);t.set(s.id,s)}return t}function il(e){const o=D1(e,"section"),t=new Map;let s=0,n=0,a=0;for(const w of o.values()){t.set(w.id,D1(w.lanes,w.id+" lane")),D1(w.rectangles,w.id+" rectangle"),D1(w.mats,w.id+" mat");for(const x of w.lanes){if(x.pts.length<2)throw Error(`Empty lane ${w.id}/${x.id}`);s+=x.pts.length-1}n+=w.rectangles.length,a+=w.mats.length}jn("lane segments",s,De.segments),jn("rectangles",n,De.rectangles),jn("mats",a,De.mats);const c=un(De.segments),l=un(De.segments),f=un(De.rectangles),u=un(De.rectangles),p=un(De.rectangles),m=un(De.mats),h={value:new ho(0,0,0,0)};let r=0,d=0,i=0;for(const w of o.values()){const x=t.get(w.id);for(const v of[...x.keys()].sort()){const S=x.get(v);let z=0;for(let y=1;y<S.pts.length;y++){const[b,M]=S.pts[y-1],[P,A]=S.pts[y],q=Math.hypot(P-b,A-M);if(!(q>0&&Number.isFinite(q)&&S.hw>0))throw Error(`Invalid segment ${w.id}/${v}/${y-1}`);c.value[r].set(b,M,P,A),l.value[r++].set(S.hw,S.front,z,S.kind),z+=q}}for(const v of w.rectangles)f.value[d].set(v.f.ox,v.f.oz,v.f.ax,v.f.az),u.value[d].set(v.a0,v.a1,v.c0,v.c1),p.value[d++].set(v.kind,v.y,0,0);for(const v of w.mats)m.value[i].set(v.x,v.z,v.along,v.angle),h.value.setComponent(i++,v.across)}function g(w,x,v){var z,y;const S=(y=(z=t.get(w))==null?void 0:z.get(x))==null?void 0:y.pts;if(!(S!=null&&S[v])||!S[v+1])throw Error(`Missing paving axis ${w}/${x}/${v}`);return{value:new ho(...S[v],...S[v+1])}}return{segment:g,uniforms:{uLaneA:c,uLaneB:l,uRectA:f,uRectB:u,uRectC:p,uMatA:m,uMatAcross:h}}}const ll=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${De.air}]; uniform vec4 uAirB[${De.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${A1}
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
}`;class hl{constructor(o,t,s,n){it(this,"rt");it(this,"mat");it(this,"frame",0);it(this,"invVP",new Ye);jn("shaft air boxes",n.length,De.air),this.rt=ls(o,t);const a=Array.from({length:De.air},()=>new ho),c=Array.from({length:De.air},()=>new ho);n.forEach((l,f)=>{a[f].set(l.cx,l.cz,l.halfLen,l.halfWidth),c[f].set(l.ax,l.az,l.density,l.height)}),this.mat=ts(ll,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Ye},uCam:{value:new c0},uSunDir:{value:new c0},uSunColor:{value:new Dt},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:c}},{STEPS:String(s)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,n,a,c){const l=n.shadow.map;if(!l)return!1;const f=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),f.tDepth.value=s,f.tShadow.value=l.texture,f.uShadowMat.value.copy(n.shadow.matrix),f.uCam.value.copy(t.position),f.uSunDir.value.copy(n.position).sub(n.target.position).normalize(),f.uSunColor.value.copy(a),f.uFrame.value=this.frame++%32,f.uTime.value=performance.now()/1e3,f.uNear.value=t.near,f.uFar.value=t.far,f.uGain.value=c,f.uBias.value=Math.abs(n.shadow.bias)*1.5+2e-4,es(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const fl=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${A1}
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
}`;class dl{constructor(o,t,s){it(this,"rt");it(this,"mat");it(this,"frame",0);this.rt=ls(o,t),this.mat=ts(fl,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Ye},uProjInv:{value:new Ye},uFrame:{value:0}},{SSR_STEPS:String(s)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,n,a){const c=this.mat.uniforms;c.tColor.value=s,c.tDepth.value=n,c.tG.value=a,c.uProj.value.copy(t.projectionMatrix),c.uProjInv.value.copy(t.projectionMatrixInverse),c.uFrame.value=this.frame++%16,es(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const ul=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class pl{constructor(o,t){it(this,"renderer");it(this,"sceneRT");it(this,"width",2);it(this,"height",2);it(this,"preset",Gs.balanced);it(this,"caps");it(this,"ao",null);it(this,"shafts",null);it(this,"ssr",null);it(this,"bloom");it(this,"exposure",new rl);it(this,"comp");it(this,"debugMat",ts(ul,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));it(this,"airs",[]);it(this,"sun",null);it(this,"sunColor",new Dt(1,1,1));it(this,"shaftGain",1);it(this,"flare",1);it(this,"glareWorld",null);it(this,"glareAmt",0);it(this,"glareV",new c0);it(this,"hazeDensity",.03);it(this,"hazeScale",1.1);it(this,"preRender",[]);it(this,"debug",null);it(this,"fixedExposure",null);it(this,"viewEV",0);it(this,"sunUV",new c0);it(this,"sunTmp",new c0);it(this,"camera",null);it(this,"shaftResV",new We(1,1));this.settings=t;const s=new Gi({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=s,s.toneMapping=Ri,s.outputColorSpace=_i,s.shadowMap.enabled=!0,s.shadowMap.type=Wi,s.shadowMap.autoUpdate=!1,s.autoClear=!0,s.setClearColor(0,1);const n=s.getContext(),a=typeof WebGL2RenderingContext<"u"&&n instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!n.getExtension("EXT_color_buffer_half_float")||!!n.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?n.getParameter(n.MAX_SAMPLES):0}}setMergeHaze(){const o=Nt.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,s,n=1){let a=o*s,c=t*s;const l=this.preset.maxPixels,f=Math.min(1,Math.sqrt(l/(a*c)))*n;a=Math.max(2,Math.round(a*f)),c=Math.max(2,Math.round(c*f)),!(a===this.width&&c===this.height&&this.sceneRT)&&(this.width=a,this.height=c,this.renderer.setPixelRatio(1),this.renderer.setSize(a,c,!1),this.build())}build(){var u,p,m,h;const o=this.width,t=this.height,s=this.preset,n=Math.min(s.msaa,this.caps.maxSamples);this.caps.msaa=n,(u=this.sceneRT)==null||u.dispose();const a=new Ci(o,t);a.type=Li,this.sceneRT=new Ar(o,t,{type:ma,format:wc,count:2,samples:n,minFilter:g1,magFilter:g1,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const c=r=>[Math.max(2,Math.round(o*r)),Math.max(2,Math.round(t*r))];if((p=this.ao)==null||p.dispose(),this.ao=null,s.gtao!=="off"){const[r,d]=c(s.gtao==="half"?.5:1);this.ao=new J2(r,d)}(m=this.shafts)==null||m.dispose();const[l,f]=c(s.rayScale);if(this.shafts=new hl(l,f,s.steps,this.airs),(h=this.ssr)==null||h.dispose(),this.ssr=null,s.ssr!=="off"){const[r,d]=c(s.ssr==="half"?.5:1);this.ssr=new dl(r,d,s.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new el(o,t),this.comp?this.comp.resize(o,t):this.comp=new al(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,s){const n=this.renderer,a=this.settings();for(const h of this.preRender)h(n,o,t);this.camera=t,Nt.uExpTex.value=this.exposure.texture,n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const c=this.sceneRT.depthTexture,l=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let u=null;this.ao&&a.ao&&(this.ao.render(n,t,c,f),u=this.ao.rt.texture);let p=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(n,t,c,this.sun,this.sunColor,this.shaftGain)&&(p=this.shafts.rt.texture);let m=null;this.ssr&&a.reflections&&(this.ssr.render(n,t,l,c,f),m=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,l,f,u,p,m,c,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,s,a),n.setRenderTarget(null)}finishFrom(o,t,s){var l;const n=this.renderer;if(this.bloom.render(n,o,this.width,this.height),this.exposure.render(n,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const f=this.debugMat.uniforms;let u=o;f.uMode.value=0,this.debug==="ao"&&this.ao?(u=this.ao.rt.texture,f.uMode.value=0):this.debug==="shafts"&&this.shafts?(u=this.shafts.rt.texture,f.uMode.value=2,f.uScale.value=1):this.debug==="g"?(u=this.sceneRT.textures[1],f.uMode.value=2,f.uScale.value=1):this.debug==="depth"?(u=this.sceneRT.depthTexture,f.uMode.value=1):this.debug==="ssr"&&this.ssr?(u=this.ssr.rt.texture,f.uMode.value=2):this.debug==="bloom"?(u=this.bloom.output,f.uMode.value=2,f.uScale.value=1):this.debug==="hdr"&&(u=this.sceneRT.textures[0],f.uMode.value=2,f.uScale.value=.3),f.tSrc.value=u,es(n,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const f=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),u=f.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new c0(0,0,-1).applyQuaternion(this.camera.quaternion).dot(f)>0&&Math.abs(u.x)<.98&&Math.abs(u.y)<.98&&this.sunUV.set(u.x*.5+.5,u.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const f=this.glareWorld.clone().project(this.camera),u=this.glareWorld.clone().sub(this.camera.position),p=new c0(0,0,-1).applyQuaternion(this.camera.quaternion);u.dot(p)>0&&Math.abs(f.x)<.95&&Math.abs(f.y)<.95&&this.glareV.set(f.x*.5+.5,f.y*.5+.5,this.glareAmt)}const a=(l=this.camera)==null?void 0:l.position,c=a&&s.time==="midday"&&s.tone==="filmic"&&this.fixedExposure===null?1-ee.smoothstep(Math.hypot(a.x+151.8,a.z-58.4),3.1,7):0;this.comp.finish(n,o,this.bloom.output,this.exposure.texture,{court:c,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:s.exposure+this.viewEV,bodycam:s.bodycam,sharp:s.sharpness,grain:s.grain?.019:0,time:t.time,tone:s.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const s=this.renderer,n=this.settings();for(const m of this.preRender)m(s,o,t);s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const a=this.sceneRT.depthTexture,c=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let f=null;this.ao&&n.ao&&(this.ao.render(s,t,a,l),f=this.ao.rt.texture);let u=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(s,t,a,this.sun,this.sunColor,this.shaftGain)&&(u=this.shafts.rt.texture);let p=null;return this.ssr&&n.reflections&&(this.ssr.render(s,t,c,a,l),p=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,c,l,f,u,p,a,t,this.shaftRes()),this.comp.merged.texture}}const cs=Math.PI/180;function ml(e,o,t){const n=e.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*n)%360,c=(357.528+.9856003*n)%360*cs,l=(a+1.915*Math.sin(c)+.02*Math.sin(2*c))*cs,f=(23.439-4e-7*n)*cs,u=Math.asin(Math.sin(f)*Math.sin(l)),p=Math.atan2(Math.cos(f)*Math.sin(l),Math.cos(l)),h=((280.46061837+360.98564736629*n)%360+t)*cs-p,r=o*cs,d=Math.sin(r)*Math.sin(u)+Math.cos(r)*Math.cos(u)*Math.cos(h),i=Math.asin(d),g=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(r)-Math.tan(u)*Math.cos(r))+Math.PI;return{elevation:i/cs,azimuth:(g/cs%360+360)%360}}function vl(e){const o=e.elevation*cs,t=e.azimuth*cs;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function gl(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*cs)+.15*Math.pow(o+3.885,-1.253)),n=[.115,.17,.27].map(c=>Math.exp(-c*t)),a=Math.max(...n);return[n[0]/a,n[1]/a,n[2]/a]}const wl={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},En={el:NaN,az:NaN},Ws={el:NaN,az:NaN};function Yc(e){const o=wl[e],t=ml(new Date(o.when),B2,F2);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(Ws.el)&&Number.isFinite(Ws.az)&&(t.elevation=Ws.el,t.azimuth=Ws.az),Number.isFinite(En.el)&&(t.elevation=En.el),Number.isFinite(En.az)&&(t.azimuth=En.az);const s=vl(t),n=new c0(s[0],s[1],s[2]).normalize(),a=gl(e==="golden"?Math.min(t.elevation,Nt.uSkyWarm.value>0?5.5:8.5):t.elevation),c=new Dt(a[0],a[1],a[2]);return Nt.uSunDir.value.copy(n),Nt.uSunColor.value.copy(c),Nt.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),Nt.uSkyHorizon.value.setRGB(...o.horizon),Nt.uSkyMid.value.setRGB(...o.mid),Nt.uSkyZenith.value.setRGB(...o.zenith),Nt.uSkyGlow.value.setRGB(...o.glow),Nt.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:n,colour:c}}const xl=`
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
}`,bl=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Xc=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${xl}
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
}`;function Zc(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const s=e?Xc:Xc.replace("layout(location = 1) out highp vec4 gNormal;","");return new bc({vertexShader:bl,fragmentShader:s,defines:t,uniforms:{uSunDir:Nt.uSunDir,uSunColor:Nt.uSunColor,uSkyHorizon:Nt.uSkyHorizon,uSkyMid:Nt.uSkyMid,uSkyGain:e?Nt.uSkyGain:{value:1},uExpTex:Nt.uExpTex,uSkyZenith:Nt.uSkyZenith,uSkyGlow:Nt.uSkyGlow,uSkyGround:Nt.uSkyGround,uSkyWarm:Nt.uSkyWarm,uDisc:{value:60}},side:Ni,depthWrite:!1,depthTest:!1,toneMapped:!1})}class yl{constructor(o){it(this,"dome");it(this,"cubeRT");it(this,"cubeCam");it(this,"capScene",new xc);it(this,"pmrem");it(this,"envRT",null);this.renderer=o;const t=new Vo(1,3);this.dome=new Yt(t,Zc(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const s=new Yt(t,Zc(!1,!1));s.frustumCulled=!1,this.capScene.add(s),this.cubeRT=new ji(128,{type:ma,generateMipmaps:!1}),this.cubeCam=new Bi(.1,10,this.cubeRT),this.pmrem=new Fi(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Bt{constructor(){it(this,"pos",[]);it(this,"nor",[]);it(this,"uv",[]);it(this,"idx",[]);it(this,"seeds",[]);it(this,"seed",0);it(this,"extra",{});it(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,s,n,a){const c=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(s,n),this.seeds.push(this.seed);for(const l of Object.keys(this.extra)){const f=this.extraSize[l],u=a&&a[l]?a[l]:new Array(f).fill(0);for(let p=0;p<f;p++)this.extra[l].push(u[p])}return c}tri(o,t,s){this.idx.push(o,t,s)}quad(o,t,s,n,a=0,c=0,l){const f=Fn(o,t,n),u=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),p=Math.hypot(n[0]-o[0],n[1]-o[1],n[2]-o[2]),m=this.vertex(o,f,a,c,l),h=this.vertex(t,f,a+u,c,l),r=this.vertex(s,f,a+u,c+p,l),d=this.vertex(n,f,a,c+p,l);this.tri(m,h,r),this.tri(m,r,d)}quadUV(o,t,s,n,a,c,l,f){const u=Fn(o,t,n),p=this.vertex(o,u,a[0],a[1]),m=this.vertex(t,u,c[0],c[1]),h=this.vertex(s,u,l[0],l[1]),r=this.vertex(n,u,f[0],f[1]);this.tri(p,m,h),this.tri(p,h,r)}box(o,t,s,n,a,c){this.quad([o,t,c],[n,t,c],[n,a,c],[o,a,c],o,t),this.quad([n,t,s],[o,t,s],[o,a,s],[n,a,s],-n,t),this.quad([n,t,c],[n,t,s],[n,a,s],[n,a,c],c,t),this.quad([o,t,s],[o,t,c],[o,a,c],[o,a,s],-s,t),this.quad([o,a,c],[n,a,c],[n,a,s],[o,a,s],o,-c),this.quad([o,t,s],[n,t,s],[n,t,c],[o,t,c],o,s)}obox(o,t,s,n,a,c,l,f){const u=-n,p=s,m=a/2,h=c/2,r=(v,S)=>[o+s*v+u*S,t+n*v+p*S],d=r(-m,-h),i=r(m,-h),g=r(m,h),w=r(-m,h),x=(v,S)=>this.quad([v[0],l,v[1]],[S[0],l,S[1]],[S[0],f,S[1]],[v[0],f,v[1]],0,l);x(i,d),x(g,i),x(w,g),x(d,w),this.quad([d[0],f,d[1]],[w[0],f,w[1]],[g[0],f,g[1]],[i[0],f,i[1]],0,0)}horizontal(o,t,s=!0,n,a=[]){const c=[...o];for(const h of a)c.push(...h);const l=o.map(h=>new We(h[0],h[1])),f=a.map(h=>h.map(r=>new We(r[0],r[1]))),u=z1.triangulateShape(l,f),p=s?[0,1,0]:[0,-1,0],m=this.vertexCount;for(const h of c){const r=n?n(h[0],h[1]):[h[0],h[1]];this.vertex([h[0],t,h[1]],p,r[0],r[1])}for(const h of u){const r=c[h[0]],d=c[h[1]],i=c[h[2]];(d[0]-r[0])*(i[1]-r[1])-(d[1]-r[1])*(i[0]-r[0])<0===s?this.tri(m+h[0],m+h[1],m+h[2]):this.tri(m+h[0],m+h[2],m+h[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const s of o.idx)this.idx.push(s+t)}build(){const o=new Bo;o.setAttribute("position",new ye(this.pos,3)),o.setAttribute("normal",new ye(this.nor,3)),o.setAttribute("uv",new ye(this.uv,2)),o.setAttribute("aSeed",new ye(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new ye(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new Tr(this.idx,1):new Ir(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function Fn(e,o,t){const s=o[0]-e[0],n=o[1]-e[1],a=o[2]-e[2],c=t[0]-e[0],l=t[1]-e[1],f=t[2]-e[2];let u=n*f-a*l,p=a*c-s*f,m=s*l-n*c;const h=Math.hypot(u,p,m)||1;return u/=h,p/=h,m/=h,[u,p,m]}const Ml=`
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
`,Sl=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,zl=`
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
    vec2 footPos = vec2(${ao.foot.join(",")});
    vec2 climb = normalize(vec2(${ao.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${ao.foot.join(",")});
      vec2 up = normalize(vec2(${ao.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${hn.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${hn.axis.along.join(",")}));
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
`;function It(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new Vi({...o,clearcoat:1}):new Ui(o);return t.shadowSide=Fo,t.onBeforeCompile=s=>{if(s.uniforms.uTime=Nt.uTime,s.uniforms.uWind=Nt.uWind,s.uniforms.uSunDir=Nt.uSunDir,s.uniforms.uSunColor=Nt.uSunColor,s.uniforms.uBounce=Nt.uBounce,s.uniforms.uProbeOn=Nt.uProbeOn,s.uniforms.uProbeA=Nt.uProbeA,s.uniforms.uProbeB=Nt.uProbeB,s.uniforms.uProbeC=Nt.uProbeC,s.uniforms.uProbeD=Nt.uProbeD,s.uniforms.uProbeOrigin=Nt.uProbeOrigin,s.uniforms.uProbeSize=Nt.uProbeSize,s.uniforms.uPcss=Nt.uPcss,s.uniforms.uFlash=Nt.uFlash,s.uniforms.uCoverA=Nt.uCoverA,s.uniforms.uCoverB=Nt.uCoverB,s.uniforms.uGroundBounce=Nt.uGroundBounce,s.uniforms.uSkyWarm=Nt.uSkyWarm,e.uniforms)for(const u of Object.keys(e.uniforms))s.uniforms[u]=e.uniforms[u];s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${Sl}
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
${Ml}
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
`:"")+zl;n=n.replace("#include <lights_fragment_maps>",c?`#define ${c}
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),s.fragmentShader=n},t.customProgramCacheKey=()=>e.key,t}function gt(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Us(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function k(e,o,t){return o+(t-o)*e()}function Lt(e,o,t){const[s,n]=ne(e,o);return new c0(s,t,n)}const ue=e=>[e.x,e.y,e.z];function C0(e,o,t,s,n=s,a=6){const c=t.clone().sub(o).normalize(),l=c.clone().cross(Math.abs(c.y)>.9?new c0(1,0,0):new c0(0,1,0)).normalize(),f=c.clone().cross(l),u=p=>l.clone().multiplyScalar(Math.cos(p*2*Math.PI/a)).addScaledVector(f,Math.sin(p*2*Math.PI/a));for(let p=0;p<a;p++){const m=u(p),h=u(p+1);if(a>=6&&s>=.01)for(const[r,d,i]of[[o,s,-1],[t,n,1]]){const g=ue(c.clone().multiplyScalar(i)),w=e.vertex(ue(r),g,0,0),x=v=>e.vertex(ue(r.clone().addScaledVector(v,d)),g,v.dot(l)*d,v.dot(f)*d);e.tri(w,x(i>0?m:h),x(i>0?h:m))}e.quad(ue(o.clone().addScaledVector(m,s)),ue(o.clone().addScaledVector(h,s)),ue(t.clone().addScaledVector(h,n)),ue(t.clone().addScaledVector(m,n)))}}const zs=(e,o,t)=>new c0(o*Math.cos(e),t,o*Math.sin(e));function ba(e,o,t,s){function n(f,u,p){t(f,u,.005,.0015,3);const m=e()*.5;for(let h=0;h<11;h++){const r=h*2.4+u.x*.9,d=h%2===0||o>=.75,i=.06+e()*.085,g=.023+e()*.025,w=.035+e()*.086,x=.045+e()*.075,v=m+.18*e();d&&s(f.clone().lerp(u,h/10),r,i,g,w,x,v)}if(p&&e()<.34)for(let h=0;h<6;h++)s(u,h*1.047,.044,.03,.055+e()*.029,.025,p)}function a(f,u,p,m,h=0){for(let r=0;r<8;r++){const d=r*2.4+u,i=f.clone().add(zs(d,m*.58,p*(.34+e()*.31)));t(f,i,.017,.006,5);for(let g=0;g<5;g++){const w=d+g*.91-1.82,x=i.clone().add(zs(w,m*(.34+e()*.45),p*(.08+e()*.35)));n(i,x,h)}}}function c(f,u,p,m){t(f,u,.026,.017),t(u,p,.018,.009);for(let h=0;h<8;h++){const r=p.clone().lerp(u,e()**2),d=r.clone().add(zs(2.4*h,.19+e()*.24,e()*.45-.12));t(r,d,.009,.004,4);for(let i=0;i<4;i++)n(d,d.clone().add(zs(i*1.57,.12+e()*.15,e()*.43-.22)),m)}}function l(f,u,p){t(f,u,.133,.085,9);for(const m of p)t(u,m,.078,.051,9);for(let m=0;m<13;m++){const h=p[m%p.length],r=h.clone().add(zs(m*2.4,.23+e()*.23,.04+e()*.2)),d=r.clone().add(zs(m*2.4+.38,.39+e()*.64,.11+e()*.84));t(h,r,.042,.03),t(r,d,.03,.013);for(let i=0;i<12;i++){const g=d.clone().add(zs(i*2.4,.52,e()*.83-.31));t(d,g,.014,.004,4);for(let w=0;w<6;w++)n(g,g.clone().add(zs(w,.28,e()*.55-.26)),0)}}}return{climber:c,shrub:a,tree:l}}const Kc=new c0(0,1,0),q1=(e,o,t)=>new c0(o*Math.cos(e),t,o*Math.sin(e));function kl(e,o){const t=new mo;t.name="W1-planting";let s=gt(3090);const n=new Bt,a=new Bt,c=new Bt;function l(g,w,x,v,S,z,y,b=2){const M=q1(w+Math.PI/2,1,0),P=q1(w,x,S);n.seed=y;const A=M.clone().multiplyScalar(8e-4);let q=[g.clone().sub(A),g,g.clone().add(A)];for(let G=1;G<=b;G++){const E=G/b,I=g.clone().addScaledVector(P,E).addScaledVector(Kc,-z*E*E),T=v*(.035+.965*Math.sin(E*Math.PI)**.64),R=I.clone().addScaledVector(Kc,-.24*T),C=[R.clone().addScaledVector(M,-T),I,R.clone().addScaledVector(M,T)];for(let D=0;D<2;D++)n.quadUV(ue(q[D]),ue(C[D]),ue(C[D+1]),ue(q[D+1]),[D/2,(G-1)/b],[D/2,E],[(D+1)/2,E],[(D+1)/2,(G-1)/b]);q=C}}const{climber:f,shrub:u,tree:p}=ba(()=>s(),o,(g,w,x,v,S)=>{if(C0(a,g,w,Math.max(x,.007),Math.max(v,.0035),S),S===5&&g.y<.69)for(let z=1;z<=6;z++)l(g.clone().lerp(w,z/7),z*2.4+w.z,.118,.052,.095,.064,.29)},(g,w,x,v,S,z,y)=>{const b=y>.7?.93:g.y>1.55?1.57:1.17;l(g,w,x*b,v*b,S,z*b,y)});for(let g=11.82;g<25.6;g+=.245+s()*.1)u(Lt(g,-1.31,.678),g,.59+.19*s(),.22);s=gt(4094428816);for(const[g,w,x]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const v=Lt(g,-1.76,.67);for(let S=-2;S<=2;S++){const z=v.clone().lerp(Lt(g+S*.38,-1.68,.69+w),.62),y=Lt(g+S*.43,-1.73+s()*.14,.67+w+s()*.37);f(v,z,y,x)}}s=gt(3092);for(let g=-3;g<=3;g++)f(Lt(28.25,-1.76,.68),Lt(28.25+g*.18,-1.8,1.46),Lt(28.25+g*.41,-1.69,1.87+.17*s()),.91);s=gt(3685289768);for(const g of[19.13,23.93,24.33]){const w=Lt(g,-1.4,1.43+s()*.35);C0(a,Lt(g+.09,-1.39,.67),w,.038,.023);for(let x=0;x<23;x++)l(w,x*2.4,.3+s()*.25,.078,.26+s()*.48,.14+x*.04,.735,8)}s=gt(687629809);const m=Lt(7.5,-2.03,2.36);C0(c,Lt(7.26,-1.85,1.37),m,.165,.121,9);for(let g=0;g<17;g++){const w=g*2.4,x=m.clone().add(q1(w,.48,.71-g*.056));C0(a,m,x,.026,.015);for(let v=-8;v<=8;v++)l(x,w+v*.123,.69-.003*v*v,.047,.75-g*.044,.25+s()*.31,.33+s()*.29,4)}s=gt(2770714907);for(let g=6.57;g<8.82;g+=.31)u(Lt(g,-1.3,1.38),g,.19,.24,.81);s=gt(724199201);const h=Lt(11.84,-1.65,1.31);C0(c,Lt(11.82,-1.54,.684),h,.14,.109,9);for(let g=0;g<19;g++){const w=g*2.4,x=.63+.15*s(),v=.95-.032*g;let S=h;for(let z=1;z<=20;z++){const y=z/20,b=h.clone().add(q1(w,x*y,v*y-.38*y*y));if(C0(a,S,b,.009,.007,3),z>=3)for(const M of[-1,1])l(b,w+M*1.12,.176*Math.sin(y*2.99),.011,.088,.045,.24);S=b}}s=gt(1164211280);for(const g of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])u(Lt(g,-1.53,.68),g,(g<14?1.51:.91)+.39*s(),.35,g<13?.81:.91);s=gt(3090);for(const g of[12.03,12.57,13.07,13.62,14.07])u(Lt(g,-1.43,.68),g,1.39+s()*.38,.29);s=gt(1925033327);const r=Lt(13.43,2.26,2.57);p(Lt(13.75,2.33,0),r,[Lt(13.04,2.37,3.15),Lt(13.79,2.13,2.96),Lt(13.39,1.76,3.34)]);const d=It({key:"W1-garden",translucency:!0,surface:`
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
}`});d.side=Fo;const i=new Yt(n.build(),d);i.name="W1-garden",i.castShadow=i.receiveShadow=!0,t.add(i);for(const[g,w,x]of[["W1-bark",a,e.bark],["W1-palmBark",c,e.palmBark]]){const v=new Yt(w.build(),x);v.name=g,v.castShadow=v.receiveShadow=!0,t.add(v)}return t.userData.dispose=()=>{t.removeFromParent();for(const g of t.children)g instanceof Yt&&g.geometry.dispose();d.dispose()},t}const sa=Jt(ne(0,0),[22.77,45.73]),en=(e,o=0)=>n0(sa,e,-o);function Es(e,o){const[t,s]=Pt(sa,e,o);return[t,-s]}const Ds=e=>.85-.04*Ve((e-2)/42,0,1),Ss=[1.35,2.8],Nn=Ss[0]-.38,na=e=>{const o=Ve((1.56-e)/.56,0,1);return Ss[0]-(Ss[0]-Nn)*o*o},Nr=(e,o)=>ge(e)-.39*Ve((o-1)/4.3,0,1);function Pl(e,o){const[t,s]=Es(e,o);if(!(t<-2||t>53||s<-2.4||s>10.5)){if(t>44){const[n,a]=xa(e,o);if(n>=na(a)&&n<=Ss[1]&&a>=1&&a<=5.3)return Nr(n,a);if(n<=0&&Math.abs(a)<=1)return Ds(t)}if(s<=1.85||Go(e,o)[0]<=2&&t<2)return Ds(t)}}function Al(e,o){const[t,s]=Es(e,o);if(t<-1.45||t>53||s<-1.83||s>10.5)return!1;if(t<47.75&&s<1.72)return!0;if(t<2){const[c,l]=Go(e,o);return c<2.35&&Math.abs(l)<.77}if(t<44)return!1;const[n,a]=xa(e,o);return n<=.05&&Math.abs(a)<.76||n>na(a)+.2&&n<Ss[1]-.2&&a>.65&&a<5.05}const gs=.5,Hs=6.19;function Tl(e,o){const t=[],s=([T,R],C)=>[T,C,R],n=(T,R,C)=>s(n0(e,T,R),C),a=(T,R,C)=>s(n0(o,T,R),C),c=rs.steps.width/2,l=rs.steps.risers[0],f=rs.steps.end,u=kn.planter.ring,p=u.reduce((T,R,C)=>R[1]>u[T][1]?C:T,0),m=u.slice(p+1).map(T=>s(T,0)),h=m[0],r=m[m.length-1],d=n(l,-c,0),i=n(f,-c,gs),g=n(Hs,-c,gs),w=n(Hs,c,gs),x=a(ce.end,ce.across[1],gs),v=a(ce.end,1.05,gs),S=[-139.4,gs,99.8],z=[-141.1,0,99.8],y=n(Hs+1.6,-c,0),b=(T,R,C,D)=>t.push([T,R,C],[T,C,D]);b(d,i,S,r);for(let T=1;T<m.length;T++)t.push([m[T],S,m[T-1]]);t.push([h,S,v]),b(i,g,z,S),t.push([g,y,z],[z,v,S]);const M=s(is(Ce,-1),ge(Ce)),P=34.18,A=s(is(P,-1),ge(P)),q=s(is(P,-1.45),0);t.push([z,M,v],[z,q,M],[M,q,A]),b(h,v,x,a(.62,ce.across[1],0));const G=n(f,c,gs),E=n(Hs,1.6,0);b(i,G,w,g),b(g,w,n(Hs+1.6,c,0),y),b(G,w,E,n(l,c,0)),t.push([w,E,n(Hs+1.6,c,0)]);const I=t.map(([T,R,C])=>{const D=R[0]-T[0],_=R[2]-T[2],j=C[0]-T[0],W=C[2]-T[2],F=D*W-_*j,O=R[1]-T[1],V=C[1]-T[1],N=(_*V-O*W)/F,H=(O*j-D*V)/F,Q=Math.hypot(N,1,H),h0=[N/Q,1/Q,H/Q];return{a:T,b:R,c:C,dx:D,dz:_,ex:j,ez:W,det:F,normal:h0}});return{height(T,R){if(!(T<-146||T>-135||R<87||R>102))for(const{a:C,b:D,c:_,dx:j,dz:W,ex:F,ez:O,det:V}of I){const N=((T-C[0])*O-(R-C[2])*F)/V,H=((R-C[2])*j-(T-C[0])*W)/V;if(N>=-1e-8&&H>=-1e-8&&N+H<=1+1e-8)return(1-N-H)*C[1]+N*D[1]+H*_[1]}},draw(T){for(const{a:R,b:C,c:D,det:_,normal:j}of I){const W=F=>T.vertex(F,j,F[0],F[2]);T.tri(W(R),W(_<0?C:D),W(_<0?D:C))}}}}const Y1=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Il=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],El=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Dl=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Vr=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],ql=Il;function Jc(e){const[o,t,s,n]=zc(e);return(a,c,l=0)=>{if(a<o-l||a>s+l||c<t-l||c>n+l)return!1;if(_e(a,c,e))return!0;if(l>0){for(let f=0,u=e.length-1;f<e.length;u=f++)if(Sc(a,c,...e[u],...e[f])<l)return!0}return!1}}function Ur(e){const o=e.water,t=z1.area(o.map(([n,a])=>new We(n,a)));if(!Number.isFinite(t)||!t||o.some(([n,a],c)=>{const[l,f]=o[(c+1)%o.length],[u,p]=o[(c+2)%o.length];return l===n&&f===a||u===n&&p===a}))throw Error("Invalid water outline: "+e.id);const s=t<0?[...o].reverse():o;return{...e,water:s,wet:Jc(s),apron:Jc(e.deck)}}const ya=Ur({id:"north",centre:[-176.66,20.09],water:ql,deck:El,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Ma=Ur({id:"middle",centre:[-128.57,91.95],water:Dl,deck:Vr,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),Gl=ya.wet,Rl=Ma.wet;function nc(e,o){return ya.apron(e,o)||Ma.apron(e,o)}function Hr(e){function o(s,n){e.beginPath();for(const[a,c]of s)e.lineTo(a,c);e.closePath(),e.fillStyle=n,e.fill()}function t(s,n){e.strokeStyle=n,e.lineWidth=s,e.stroke()}return{draw:o,edge:t}}function _l(e,{deck:o,water:t}){e.save();const{draw:s,edge:n}=Hr(e);s(o,"#00ff00"),n(.08,"rgba(0,255,115,0.29)"),s(t,"#ffff00"),n(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let a=0;a<8;a++)n(.72+a*.03,"#00000e");e.restore()}let Wa;const Or=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function $r(){if(Wa)return Wa;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:s,edge:n}=Hr(o);for(const[c,l,f,u]of[[0,-189,8,ya],[1024,-141,80,Ma]]){if(o.save(),o.beginPath(),o.rect(c,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,c-l*t,-f*t),o.lineJoin="round",!c){const p=Dc.surfaces.find(m=>m.id==="north-pool-lawn");s(p.outline,"#004000");for(const m of Dc.surfaces)if(m.finish==="crazy-paving"&&m.id!=="north-pool-patio-front-paving"){m.outline&&s(m.outline,"#400000");for(const h of m.lines??[]){o.beginPath();for(const[r,d]of h)o.lineTo(r,d);n(m.width,"#400000")}}}_l(o,u),o.restore()}const a=new k1(e);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=g1,Wa=a,a}const[Ca,Qc]=Qe.gateway.points,a1=Jt(Qe.lane.from,[Qe.lane.to[0]-Qe.lane.from[0],Qe.lane.to[1]-Qe.lane.from[1]]),m1=Jt(Ca,[Qc[0]-Ca[0],Qc[1]-Ca[1]]),Yr=-Pt(m1,a1.ox,a1.oz)[1]/(m1.cx*a1.ax+m1.cz*a1.az),Fe=Jt(n0(a1,Yr,0),[m1.cx,m1.cz]),Ht=Jt(ao.foot,[ao.toward[0]-ao.foot[0],ao.toward[1]-ao.foot[1]]),Qt=.6,no=ao.end,lo=ao.risers,{foot:La,toward:tr}=rs.steps,T1=Jt(La,[tr[0]-La[0],tr[1]-La[1]]),Be=Jt(hn.axis.origin,hn.axis.along),aa={id:"elena-south",name:"Calle Elena (south)",pts:kr.find(e=>e.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},qo=Jt(ce.foot,[ce.toward[0]-ce.foot[0],ce.toward[1]-ce.foot[1]]),Xr=Tl(T1,qo),Ic=15.8,Bn=[-154.45,99.4],ca=n0(qo,Ic,0),Te=Jt(Bn,[ca[0]-Bn[0],ca[1]-Bn[1]]),So=Math.hypot(ca[0]-Bn[0],ca[1]-Bn[1]),Zr={id:"eva-west",name:"Calle Eva",pts:[aa.pts[aa.pts.length-1],ce.foot,n0(qo,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Kr={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],Bn],hw:.85,front:2.3,walk:[0,99],kind:2},Co=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[Qe.lane.from,Qe.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},aa,Kr,Zr],Mt=Jt(Je.frame.origin,Je.frame.along),yo=Je.frame.length,Ct=Je.frame.halfWidth,yt=Je.level.rise,bs=yt+2.65,Jo=.087,M1=.94,dn=.94,Vn=Je.doors.map(e=>{const o=Math.max(e.along,Je.level.rampLength+dn+.26+e.width/2),t=e.width/2+.26+dn/2;return{...e,along:o,bays:[o-t,o+t]}});function ac(e,o,t=0){return Math.abs(o)<=Ct+M1-t&&Vn.some(s=>s.side*o>0&&s.bays.some(n=>Math.abs(n-e)<dn/2-t))}const G1=Qn.points.map(([e,o])=>Pt(Mt,e,o)),Ie={a0:yo,a1:(G1[0][0]+G1[1][0])/2,hw:Math.abs(G1[0][1]-G1[1][1])/2},Wl={a0:-1.6},$e={a0:Ie.a1,a1:Ie.a1+5,hw:1.7,path:.95},Re=Jt([-170.75,68.45],[.3,.954]),Wo=1.15,io=7.4,me=1.45,Uo=Qt+2.85,cc=[-176.66,20.09],rc=[-128.57,91.95],Cl=-.16,Zt={x0:-185,x1:-168.3,z0:10.6,z1:29.4},ro=[{id:"walk-apron",f:Mt,a0:Wl.a0,a1:.02,c0:-Ct,c1:Ct,kind:1,y:0},{id:"walkway",f:Mt,a0:0,a1:yo,c0:-Ct,c1:Ct,kind:2,y:yt},{id:"walk-court",f:Mt,a0:Ie.a0,a1:Ie.a1,c0:-Ie.hw,c1:Ie.hw,kind:2,y:yt},{id:"miguel",f:Re,a0:0,a1:io,c0:-me,c1:me,kind:2,y:Qt},{id:"junction",f:Jt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Mt,a0:$e.a0,a1:$e.a1-.5,c0:-.95,c1:$e.path,kind:1,y:yt},{id:"miguel-return",f:Te,a0:-.25,a1:So,c0:-1.27,c1:1.27,kind:2,y:Qt}];function Ll(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:s,risers:n}=Je.level;return o>t[0]?Math.min(1,e/s)*yt:yt*n.filter(a=>e>=a).length/n.length}function jl(e,o){return e<0?0:e>=ce.end?.5+(Qt-.5)*Math.min(1,(e-ce.end)/(Ic-ce.end)):o>=ce.across[0]&&o<=ce.across[1]?.5*ce.risers.filter(t=>e>=t).length/ce.risers.length:.5*e/ce.end}function Jr(e,o){const t=T2(e,o);if(t!==void 0)return t;const s=d2(e,o);if(s!==void 0)return s;const n=G2(e,o);if(n!==void 0)return n;const a=Pl(e,o);if(a!==void 0)return a;const[c,l]=Pt(Mt,e,o);if(c>=0&&c<=yo&&Math.abs(l)<=Ct)return Ll(c,l);if(ac(c,l))return yt+Jo;if(c>yo&&c<=Ie.a1&&Math.abs(l)<=Ie.hw||c>Ie.a1&&c<=$e.a1+.3&&Math.abs(l)<=$e.hw+.3)return yt;const[f,u]=Pt(T1,e,o);if(f>=0&&f<=rs.steps.end&&Math.abs(u)<=rs.steps.width/2)return gs*rs.steps.risers.filter(v=>f>=v).length/rs.steps.count;const p=Xr.height(e,o);if(p!==void 0)return p;const[m,h]=Pt(Ht,e,o);if(m>0&&Math.abs(h)<2.2)return m>=no?Qt:h>=ao.across[0]?Qt*lo.filter(v=>m>=v).length/lo.length:Qt*m/no;const[r,d]=Pt(qo,e,o);if(r>=0&&r<Ic+1.1&&Math.abs(d)<1.1)return jl(r,d);const[i,g]=Pt(Te,e,o);if(i>-.5&&i<=So&&Math.abs(g)<1.4)return Qt;const[w,x]=Pt(Re,e,o);return w>-1&&w<io+1&&Math.abs(x)<2||Bs(Kr,e,o).d<2?Qt:0}function Bs(e,o,t){let s={d:1/0,s:0,side:0},n=0;for(let a=0;a+1<e.pts.length;a++){const c=e.pts[a],l=e.pts[a+1],f=l[0]-c[0],u=l[1]-c[1],p=Math.hypot(f,u);let m=((o-c[0])*f+(t-c[1])*u)/(p*p);m=Math.max(0,Math.min(1,m));const h=c[0]+f*m,r=c[1]+u*m,d=Math.hypot(o-h,t-r);d<s.d&&(s={d,s:n+m*p,side:Math.sign(f*(t-c[1])-u*(o-c[0]))}),n+=p}return s}function xo(e,o,t,s=0){const[n,a]=Pt(e.f,o,t);return n>=e.a0-s&&n<=e.a1+s&&a>=e.c0-s&&a<=e.c1+s}function be(e,o,t,s,n){return[n0(e,o,s),n0(e,t,s),n0(e,t,n),n0(e,o,n)]}function Bl(e,o){const t=[];for(let s=0;s+1<e.pts.length;s++){const n=e.pts[s],a=e.pts[s+1],c=a[0]-n[0],l=a[1]-n[1],f=Math.hypot(c,l),u=c/f,p=l/f,m=-p*o,h=u*o,r=.02;if(t.push([[n[0]-u*r+m,n[1]-p*r+h],[a[0]+u*r+m,a[1]+p*r+h],[a[0]+u*r-m,a[1]+p*r-h],[n[0]-u*r-m,n[1]-p*r-h]]),s>0){const d=[];for(let i=0;i<16;i++){const g=i/16*Math.PI*2;d.push([n[0]+Math.cos(g)*o,n[1]+Math.sin(g)*o])}t.push(d)}}return t}function co(e,o,t,s){const n=o.map(([a,c,l])=>[a,s??c-t,l]);if(n.some((a,c)=>!(a[1]<o[c][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(n[3],n[2],n[1],n[0]);for(let a=0;a<4;a++){const c=(a+1)%4;e.quad(n[a],n[c],o[c],o[a])}}function Un(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let m=1;m<=t;m++){const h=o[m-1],r=o[m];for(let d=0;d<4;d++){const i=(d+1)%4;e.quad(h[d],h[i],r[i],r[d])}}const[s,n,a,c]=o[0];e.quad(c,a,n,s);const[l,f,u,p]=o[t];e.quad(l,f,u,p)}function Hn(e,o){Un(e,o.map(({left:t,right:s,base:n,top:a})=>{if(!(a>n)||t[0]===s[0]&&t[1]===s[1])throw Error("Wall needs positive height and width");return[[t[0],n,t[1]],[t[0],a,t[1]],[s[0],a,s[1]],[s[0],n,s[1]]]}))}function ic(e,o,t,s,n,a=[]){if(!(s>t))throw Error("Wall needs positive thickness");const c=[n,...a].map((m,h)=>{const r=m[0],d=m.at(-1);d&&r[0]===d[0]&&r[1]===d[1]&&(m=m.slice(0,-1));const i=fo(m);if(!i)throw Error("Empty wall contour");return i>0==(h===0)?m:[...m].reverse()}),l=([m,h],r)=>{const[d,i]=n0(o,m,r);return[d,h,i]},f=c.map(m=>m.map(([h,r])=>new We(h,r))),u=z1.triangulateShape(f[0],f.slice(1)),p=c.flat();for(const m of[-1,1]){const h=e.vertexCount,r=[o.cx*m,0,o.cz*m];for(const d of p)e.vertex(l(d,m<0?t:s),r,...d);for(const[d,i,g]of u)m>0?e.tri(h+d,h+i,h+g):e.tri(h+d,h+g,h+i)}for(const m of c)m.forEach((h,r)=>{const d=m[(r+1)%m.length];e.quad(l(h,t),l(d,t),l(d,s),l(h,s))})}const Fl=()=>It({key:"eva-mat",surface:`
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
}`}),Nl=()=>It({key:"eva-cover",surface:`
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
}`});function Qr(e,o,t){const s=gt(2708),n=e(It({key:"eva-leaf",params:{side:Fo},translucency:!0,surface:`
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
}`})),a=e(o.bark),c=new c0(0,1,0),l=M=>M.toArray();function f(M,P,A,q=A*.65){q=Math.max(q,.0035);const G=P.clone().sub(M).normalize(),E=G.clone().cross(Math.abs(G.y)>.96?new c0(1,0,0):c).normalize(),I=G.clone().cross(E),T=A>.036?8:3;let R=M.clone().addScaledVector(E,A),C=P.clone().addScaledVector(E,q);for(let D=1;D<=T;D++){const _=Math.PI*2*D/T,j=E.clone().multiplyScalar(Math.cos(_)).addScaledVector(I,Math.sin(_)),W=M.clone().addScaledVector(j,A),F=P.clone().addScaledVector(j,q);a.quad(l(R),l(W),l(F),l(C)),A>.024&&(a.quad(l(M),l(W),l(W),l(R)),a.quad(l(P),l(C),l(C),l(F))),R=W,C=F}}function u(M,P,A,q,G,E=0,I=s,T=1){if(A<.001)return;const R=Math.cos(P),C=Math.sin(P),D=M.clone().add(new c0(R*A,q,C*A*T)),_=M.clone().lerp(D,.49);_.y+=A*.21,n.seed=E+I();for(const j of[-1,1]){const W=_.clone().add(new c0(C*G*j,-G*.38,-R*G*j*T)),F=M.clone().lerp(D,.81).add(new c0(C*G*j*.66,A*.08,-R*G*j*T*.66));n.quadUV(l(M),l(W),l(F),l(D),[.5,0],[.5+j*.5,.48],[.5+j*.33,.81],[.5,1])}}function p(M,P,A,q=0,G=1){const E=s()*6;for(let I=0;I<A;I++){const T=P*(.51+.6*s());u(M,E+I*2.4,T,T*(s()*1.9-.96),T*(q?.43:.24),q,s,G)}}function m(M,P,A,q,G=0){const E=a.idx.length,I=n.idx.length;for(let T=0;T<q*(.55+t*.45);T++){const R=T*2.4,C=A*Math.sqrt(s()),D=M.clone().add(new c0(Math.cos(R)*C,P*(.5+s()*.51),Math.sin(R)*C));f(M,D,.009,.003);for(let _=1;_<=3;_++)p(M.clone().lerp(D,_/3),.089+A*.13,6);G&&s()<.23&&p(D,.048,7,G)}M.x>Nn-A-.12&&M.x<Ss[1]+A+.12&&M.z>1&&(a.idx.length=E,n.idx.length=I)}for(const[M,P]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let A=M;A<P;A+=.14)m(new c0(A,ge(A)+.05,1.31),.35+s()*.059,.137,9);for(let A=M+.51;A<P;A+=1.26+s()*.75)m(new c0(A,ge(A)+.05,2.1+s()*.49),.4+s()*.48,.31,18,1)}for(const[M,P]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let A=M;A<P;A+=.26)m(new c0(A,M>32?.66:ge(M)+.26,M>32?-2.067:-1.26),.46+s()*.36,.17,14,s()<.5?2:1);function h(M,P,A,q,G){const E=M.clone().add(new c0(Math.cos(P)*A,A*(.31+s()),Math.sin(P)*A));if(M.x<22?(q===3&&(E.y+=.76*A),E.z=Math.max(-1.24,Math.min(E.y<2.98?-.99:.72,E.z))):E.z=Math.max(-3.19,Math.min(-2.28,E.z)),G>.035){const I=M.clone().lerp(E,.43);I.y-=.09*A,I.x+=.11*A*Math.sin(P),f(M,I,G,G*.83),f(I,E,G*.83,G*.64)}else f(M,E,G,G*.64);if(q)for(let I=0;I<3;I++)h(E,P+I*2.1+s(),A*.66,q-1,G*.56);else{const I=M.x<22?.315:.263;for(let T=0;T<4;T++)p(M.clone().lerp(E,.25*(T+1)),I,9)}}const r=new c0(31.47,.82,-3.05),d=e(o.pot);for(let M=0;M<20;M++){const P=(A,q,G)=>[r.x+Math.cos(A*Math.PI/10)*q,G,r.z+Math.sin(A*Math.PI/10)*q];d.quad(P(M,.18,.82),P(M,.265,1.24),P(M+1,.265,1.24),P(M+1,.18,.82)),d.quad(P(M,.27,1.19),P(M,.27,1.26),P(M+1,.27,1.26),P(M+1,.27,1.19)),e(o.soil).quad(P(M,0,1.24),P(M+1,.27,1.24),P(M+1,.27,1.24),P(M,.27,1.24))}const i=new c0(31.31,2.14,-2.91);f(r,i,.042);for(let M=0;M<8;M++)h(i,M*2.4,.23+.03*M,1,.018);m(new c0(31.47,1.21,-3.05),.32,.21,14);const g=new c0(17.34,.87,-1.31),w=new c0(17.04,2.73,-1.03),x=new c0(17.37,1.63,-1.26),v=[[g,.135],[g.clone().lerp(x,.68),.111],[x,.11],[x.clone().lerp(w,.22),.099],[w,.078]];for(let M=0;M<12;M++){let P=function(A,q){const[G,E]=v[A],I=q*Math.PI/6;return l(G.clone().add(new c0(Math.cos(I)*E,0,Math.sin(I)*E)))};for(let A=1;A<v.length;A++)a.quad(P(A-1,M),P(A,M),P(A,M+1),P(A-1,M+1));a.quad(l(w),P(4,M+1),P(4,M+1),P(4,M))}for(const M of[-1,1]){const P=x.clone().lerp(w,M<0?.39:.68),A=P.clone().add(new c0(M*.24,.32,.055)),q=A.clone().add(new c0(M*.46,.43,.19));f(P,A,.069,.054),f(A,q,.057,.039),h(q,M<0?2.7:.31,.58,2,.039)}for(let M=0;M<12;M++)h(w,M*2.4,.32+s()*.2,2,.028);for(let M=0;M<6;M++)h(w,M*1.04,.73+s()*.36,3,.081);for(let M=0;M<5;M++){const P=new c0(8.97+s()*.77,.83,-2.98+s()*.5),A=P.clone().add(new c0(s()*.48-.24,1.1+s(),s()*.54-.27));f(P,A,.094,.063);for(let q=0;q<9;q++){const G=.5+M*.82+q*Math.PI+.24*s(),E=A.clone().add(new c0(Math.cos(G)*s()*.83,.32+s()*.76,Math.sin(G)*s()*.87));f(A,E,.03,.015);const I=.29+s()*.73,T=.53+s()*.91,R=.213+s()*.14;n.seed=.18+s()*.77;const C=Math.cos(G),D=Math.sin(G);for(const _ of[-1,1]){let j=E,W=E.clone().add(new c0(D*.005*_,0,-C*.005*_));for(let F=1;F<=9;F++){const O=F/9,V=R*Math.pow(Math.sin(Math.PI*O),.56),N=.24*Math.sin(O*Math.PI),H=E.clone().add(new c0(C*I*O,T*O+N,D*I*O)),Q=H.clone().add(new c0(D*V*_,-V*(.35+.27*Math.sin(O*11+M)),-C*V*_)),h0=(F-1)/9;if(F===1||F===9||(q+3*M+F*2+_)%13!==0)n.quadUV(l(j),l(H),l(Q),l(W),[.5,h0],[.5,O],[.5+.5*_,O],[.5+.5*_,h0]);else{const b0=W.clone().lerp(Q,.8);n.quadUV(l(j),l(H),l(b0),l(W),[.5,h0],[.5,O],[.5+.5*_,O],[.5+.5*_,h0])}j=H,W=Q}}}}const S=gt(2706);function z(M){let P=M;const A=3+Math.floor(S()*5);for(let q=0;q<A;q++){const G=P.clone().add(new c0(S()*.13-.065,-.108,-.027));f(P,G,.008,.006);for(let E=0;E<6;E++){const I=.086+S()*.105;u(G,E*2.4+q,I,I*(S()-.72),I*.32,0,S)}P=G}}function y(M,P,A,q,G=1){const E=(T,R,C,D=0)=>p(T,R,C,D,G),I=M.clone().lerp(P,.68);M.x>33&&I.set(34.25,2.98,-2.12),I.x-=.16,f(M,I,.032),f(I,P,.024);for(let T=0;T<6;T++){const R=.28+.12*T,C=M.clone().lerp(I,R),D=T%2?1:-1,_=C.clone().add(new c0((.09+s()*.21)*D,.21+s()*.19,(M.z>0?-.06:.06)*G));for(let j=1;j<=3;j++){const W=C.clone().lerp(_,j/4),F=W.clone().add(new c0(D*(.06+.17*s()),s()*.29-.095,(M.z>0?-1:1)*.085*G));f(W,F,.005,.002),E(F,.165,6),q&&T>2&&s()<.42&&E(F,.065,6,q)}f(C,_,.009),E(_,.177,9),E(C,.126,6)}for(const T of[-1,1]){let R=P;for(let C=1;C<=12;C++){const D=P.clone().addScaledVector(A,C*T/12);D.y+=.13*Math.sin(C*.75)+.16*Math.sin(C*.49+M.x)-.095*s(),f(R,D,.014),D.z>3&&D.x>7.45&&D.x<14.2&&C%2===0&&z(D);for(let _=0;_<6;_++){const j=D.clone().add(new c0(s()*.38-.19,s()*.66-.36,(s()*.36-.18)*G));f(D,j,.004),E(j,.194,8),E(D.clone().lerp(j,.49),.154,5),q&&s()<.71&&E(j,.099,9,q)}R=D}}}for(const[M,P,A]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])y(new c0(M,ge(M),P),new c0(M,ge(M)+2.06,P-.04),new c0(M===16.63?1.34:M===22?1.02:1.81,0,0),A);y(new c0(27.6,.94,.94),new c0(27.6,2.78,.935),new c0(.78,0,0),1,.165),y(new c0(28.87,.86,-1.22),new c0(28.68,3.68,-1.19),new c0(1.49,0,0),1),y(new c0(33.73,.66,-2.05),new c0(34.33,3.38,-.89),new c0(0,0,1.32),1),y(new c0(11.27,.77,-5.43),new c0(11.24,2.67,-4.58),new c0(0,0,1.68),1),y(new c0(24.05,.63,1.69),new c0(24.09,2.74,2.16),new c0(0,0,.94),1);for(let M=32.2;M<34.1;M+=.13){const P=new c0(M,.68,-2.03);for(let A=0;A<13;A++)u(P,A*2.4,.18+s()*.21,.08+s()*.36,.019)}for(let M=16.58;M<20.63;M+=.3){const P=new c0(M,ge(16.3)+.295,-1.13);for(let A=0;A<9;A++)u(P,A*2.4,.088+s()*.15,.15+s()*.21,.012)}for(const M of[18.52,20.86]){const P=new c0(M,.65,4.1);f(P,P.clone().addScaledVector(c,2.54),.048);for(let A=0;A<10;A++)m(P.clone().addScaledVector(c,.236*A),.36,A>7?.12:.23,13)}const b=new c0(17.86,3.17,3.82);f(new c0(18,.65,3.82),b,.103,.082);for(let M=0;M<14;M++){const P=M*2.4,A=Math.cos(P),q=Math.sin(P);let G=b;for(let E=1;E<=17;E++){const I=E/17,T=b.clone().add(new c0(A*I*1.43,2.37*I-(1.1+M*.128)*I*I,q*I*1.43));f(G,T,.013*(1-I*.8));for(const R of[-1,1])u(T,P+R*1.24,.38*Math.sin(Math.PI*I)+.04,-.215*I,.032);G=T}}for(const M of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])m(new c0(M,ge(16.3)+.28,-1.25),.57+s()*.32,.146,18);for(const M of[5.81,7.19,18.76,20.64])for(let P=0;P<5;P++)m(new c0(M,ge(M)+.05,1.47+P*.125),.25+s()*.13,.092,7)}const Vl=`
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
`,[Ul,R1]=Ln,Hl=`
  vec2 offsetMP=wp.xz-vec2(${pt(Is.ox)},${pt(Is.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${pt(Is.ax)},${pt(Is.az)})),
               dot(offsetMP,vec2(${pt(Is.cx)},${pt(Is.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${pt(Gn.paving.along[0])} && mp.x<${pt(Ln[0].a)} &&
       mp.y>=${pt(Gn.paving.across[0])} && mp.y<=${pt(Gn.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Ln.map(({a:e,b:o,l:t,r:s,t:n,s:a})=>`
    if(mp.x>=${pt(e)} && mp.x<${pt(o)}) bounds=mix(vec2(${pt(t)},${pt(n)}),vec2(${pt(s)},${pt(a)}),(mp.x-${pt(e)})/${pt(o-e)});`).join("")}
    bool apron=mp.x>=${pt(Ra.along[0])} && mp.x<${pt(Ra.along[1])} && mp.y<${pt(Ra.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${pt(oc.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${pt(R1.a)} && mp.x<${pt(R1.b)})
        right=mix(${pt(Ul.s)},right,smoothstep(${pt(R1.a)},${pt(R1.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${pt(oc.columns)}*pitch/(right-bounds.x),mp.x-${pt(Ln[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,Ol=new ho(Mt.ox,Mt.oz,Mt.ax,Mt.az),ti=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function er(e=new Dt(1,1,1),o="stucco"){return It({key:o,uniforms:{uTint:{value:e},uWalkF:{value:Ol},uStains:Nt.uStains},surface:ti+`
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
}`})}const ei=`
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
`;function $l(){const{risers:e,stepAcross:o}=Je.level;return It({key:"painted",surface:ti+ei+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${pt(Ht.ax)},${pt(Ht.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${pt(Ht.ox)},${pt(Ht.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${pt(lo[0])} : (course < 1.5 ? ${pt(lo[1])} : ${pt(lo[2])});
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
  vec2 axis = vec2(${pt(Mt.ax)},${pt(Mt.az)});
  vec2 rel = wp.xz - vec2(${pt(Mt.ox)},${pt(Mt.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${pt(e[1]-e[0])};
  float rise = ${pt(yt/e.length)};
  float indexStep = floor((along - ${pt(e[0])}) / pitch + .5);
  float lip = along - (${pt(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${pt(e.length)}
      && across > ${pt(o[0])} && across < ${pt(o[1])}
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
}`})}const oi=`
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
`;function Yl(e){return It({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:$r()}},surface:oi+qr+Gr+`
uniform vec4 uLaneA[${De.segments}]; uniform vec4 uLaneB[${De.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${De.rectangles}]; uniform vec4 uRectB[${De.rectangles}]; uniform vec4 uRectC[${De.rectangles}];
uniform vec4 uMatA[${De.mats}];
${Or}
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${pt(Mt.ox)},${pt(Mt.oz)})) < 0.01;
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
    kind=eva.x<${pt(le.ramp.end)} && eva.y>=${pt(le.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${pt(le.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${pt(Mo.miguelInset)};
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
    float pitch = upperEva ? ${pt(le.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${pt(Mo.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${pt(Mo.aggregate)} : 0.115;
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
  ${Vl}
  ${Hl}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Xl(e="terracotta"){return It({key:e,surface:oi+`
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
}`})}function Zl(){return It({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Kl(){return It({key:"roof",surface:`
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
}`})}function _1(e=new Dt(.28,.14,.07),o="timber"){return It({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${pt(yt+Jo)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function lc(e,o){return It({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function Jl(){return It({key:"glass",physical:!0,surface:`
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
}`})}function Ql(){const e=It({key:"awning",surface:`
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
}`});return e.side=Fo,e}function ja(e="leaves",o=.55){const t=It({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=Fo,t}function ra(e=new Dt(.2,.15,.11),o="bark"){return It({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function t5(){return It({key:"pot",surface:`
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
}`})}function ia(e=null,o=new Dt(.78,.78,.74),t="ceramic"){return It({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function e5(){return It({key:"coping",surface:`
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
}`})}function o5(){return It({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function s5(){return It({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function n5(){return It({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function a5({centre:e,depths:o,steps:t}){return It({key:"water",uniforms:{uBasin:{value:new ho(...e,...o)},uFlight:{value:t?new ho(...t.start,...t.forward):new ho},uBend:{value:new c0(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function c5(){return It({key:"pooltile",physical:!0,surface:`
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
}`})}function or(e=6){return It({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function r5(){const e=It({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=Fo,e}function pn(e,o){return It({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function i5(){return It({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${pt(Mt.ox)},${pt(Mt.oz)});
  vec2 axis = vec2(${pt(Mt.ax)},${pt(Mt.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${pt(Vn.find(e=>e.side>0).bays[1])}
                          : ${pt(Vn.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${pt(Ct+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${pt(yt+Jo+.019)}) < .002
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
}`})}function l5(){return It({key:"soilmound",surface:`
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
}`})}function h5(e,o,t){const s=e.painted,n=e.ironBlack,a=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(n,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),Un(o(s),Array.from({length:25},(p,m)=>{const h=-5.22+m*.052,r=2.98-.4*(h+4.6)**2;return[[11.72,2.69,h],[11.72,r,h],[11.36,r,h],[11.36,2.69,h]]}));for(let p=0;p<12;p++){const m=-5.074+p*.079;t(a,11.51,11.55,m,m+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const p of[-5.66,-3.39]){t(s,11.65,11.78,p-.63,p+.63,4,5.92),t(a,11.63,11.66,p-.5,p+.5,4.1,5.72);for(let m=0;m<24;m++)t(a,11.592,11.633,p-.48,p+.48,4.11+m*.066,4.161+m*.066);t(s,11.55,11.79,p-.66,p+.66,5.73,5.85)}function c(p,m,h,r,d,i,g){const w=p-h/2,x=p+h/2,v=(y,b,M,P,A,q,G)=>t(y,b,M,m+(i>0?P:-A),m+(i>0?A:-P),r+q,r+G),S=g==="gate";S||v(e.glass,w,x,0,.035,0,d);for(const y of[w-.06,x])v(s,y,y+.06,-.012,S?.11:.122,-.04,d+.065);if(v(s,w-.09,x+.09,0,.11,d,d+.085),v(e.terracotta,w-.08,x+.08,0,.14,-.04,0),g==="grille"){for(let y=w;y<=x;y+=.106)v(n,y,y+.016,.118,.134,0,d);for(const y of[0,.19,d*.53,d-.18,d-.025])v(n,w,x,.104,.126,y,y+.024);for(const y of[w,x-.032])v(n,y,y+.032,.035,.14,0,d);v(a,p-.024,p+.024,.034,.06,0,d);return}const z=Math.ceil(h/.088);for(let y=0;y<z;y++){const b=w+y*h/z;v(y%5===1?e.timberBench:a,b,b+h/z-.003,.034,.063,.01,d)}for(const y of[w,p-.024,x-.048])v(a,y,y+.048,.06,.081,0,d);if(S){for(const y of[.01,d-.13])v(a,w,x,.064,.085,y,y+.112);v(e.brass,x-.14,x-.084,.064,.108,.89,1.04),v(e.steel,x-.22,x-.085,.106,.135,.96,.985)}else for(let y=.07;y<d-.06;y+=.06)v(a,w+.04,x-.04,.061,.09,y,y+.039)}c(12.43,-1.96,.89,.78,2.1,1,"gate"),c(6.5,3.58,.94,.77,1.92,-1,"gate"),c(19.7,4.54,1.54,.65,2,-1,"gate"),c(25.515,1.14,1,.57,2.1,-1,"gate"),c(29.245,1.92,1.05,.87,2.09,-1,"gate"),c(32.49,.61,.83,.57,2.1,-1,"gate");for(const[p,m,h]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])c(p,m,h,1.58,1.55,1,"grille");for(const[p,m,h]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])c(p,m,h,4.19,1.56,1,"shutter");for(const[p,m]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])c(p,m,1.38,4.05,1.63,-1,"shutter");for(const[p,m,h]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(s,p,m,h-.22,h+.108,6.18,6.36),t(s,p,m,h-.16,h+.045,6.36,6.47);t(s,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const p of[11.87,12.91])t(a,p,p+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const p of[29.55,31.97]){const m=p<31;t(s,m?p-.03:32,m?29.68:32.18,-1.9,-1.635,.32,1.15),t(s,m?p:32,m?29.68:p+.17,-1.86,-1.67,1.15,3.2),t(s,p-.03,p+.2,-1.9,-1.64,1.57,1.606)}Un(o(s),Array.from({length:43},(p,m)=>{const h=Math.cos(Math.PI*(1-m/42)),r=30.845+1.155*h,d=3.12-.63*(1-Math.sqrt(1-h*h));return[[r,d,-2.08],[r,3.15,-2.08],[r,3.15,-1.765],[r,d,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(s,27.19,28,.832,.875,.42,.998);for(const p of[27.19,27.94])t(s,p,p+.06,.875,1.035,.42,.998);for(const[p,m]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(s,p,m,.947,1.08,.41,.91),t(s,p,m,.932,1.08,.91,.938);t(s,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(n,31.95,32.02,-1.88,-1.21,2.95,3.006),t(n,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(n,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const p of[31.86,32.056])for(const m of[-1.44,-1.226])t(n,p,p+.02,m,m+.02,2.58,2.89);const l=lc(new Dt(.19,.082,.054),"eva-oxide");l.name="oxidised-iron";const f=Nl();f.name="cast-lid";const u=o(f);for(let p=0;p<48;p++){let m=function(d,i){const g=29.99+Math.cos(d)*.192;return[g,ge(g)+i,-.63+Math.sin(d)*.192]};const h=p*Math.PI/24,r=(p+1)*Math.PI/24;for(const d of[1,-1]){const i=d>0?.004:-.01,g=[0,d,0],w=u.vertex([29.99,ge(29.99)+i,-.63],g,0,0),x=v=>u.vertex(m(v,i),g,.192*Math.cos(v),.192*Math.sin(v));u.tri(w,x(d>0?r:h),x(d>0?h:r))}u.quad(m(h,-.01),m(h,.004),m(r,.004),m(r,-.01))}for(const[p,m,h]of[[0,9.79,-1.06],[0,Nn,1.06],[Ss[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let r=p;r<m;r+=.54){const d=Math.min(m,r+.54);t(s,r,d,h-.06,h+.06,.21,ge(r)+.114),t(s,r,d,h-.049,h+.049,ge(r)+.112,ge(r)+.124)}for(const p of[.45,26.08]){const m=ge(p);for(let h=0;h<57;h++)t(l,p-.055,p+.055,-1+h*.035,-.982+h*.035,m-.004,m+.007);for(const h of[p-.066,p+.055])t(l,h,h+.011,-1,1,m-.008,m+.008)}for(const[p,m,h]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const r=ge(p)+(p<4?.075:.007);t(l,p-h/2,p+h/2,m-h*.42,m+h*.42,r-.03,r),t(l,p-h*.46,p+h*.46,m-h*.38,m+h*.38,r,r+.004);for(let d=-5;d<=5;d++){const i=p+d*h*.075;t(l,i-.004,i+.004,m-h*.34,m+h*.34,r+.004,r+.006)}}for(const[p,m]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const h=ge(p),r=p===1.8?2.83:.61;if(t(e.ironGreen,p-.065,p+.065,m-.065,m+.065,h,h+r),t(e.lanternPane,p-.11,p+.11,m-.11,m+.11,h+r-.16,h+r+.042),t(n,p-.133,p+.133,m-.133,m+.133,h+r+.04,h+r+.086),r>1){for(let d=0;d<9;d++){const i=.18-.017*d;t(n,p-i,p+i,m-i,m+i,h+r+.086+d*.02,h+r+.106+d*.02)}t(e.steel,p-.16,p+.16,m-.02,m+.086,h+2.28,h+2.39)}}}const si=()=>It({key:"eva-pressed-clay",surface:h2+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${pt(le.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${pt(le.face.porch)};
  bool tread=face==${pt(le.face.tread)};
  float approach=smoothstep(${pt(le.blendStart)},${pt(le.end)},uv.x);
  float pitch=(porch||tread)?${pt(le.porch.pitch)}:${pt(le.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${pt(le.porch.halfJoint)}:mix(${pt(le.clay.halfJoint)},${pt(le.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${pt(le.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),ni=()=>It({key:"eva-lime",surface:`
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
}`}),ai=()=>It({key:"eva-earth",surface:`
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
}`});function f5(e,o=1,t=!0){const s=new mo;s.name="W2",s.position.set(Ue.ox,0,Ue.oz),s.rotation.y=Math.atan2(-Ue.az,Ue.ax);const n=si(),a=ni(),c=ai(),l=new Map;function f(b){return l.has(b)||l.set(b,new Bt),l.get(b)}function u(b,M,P,A,q,G,E){f(b).box(M,G,A,P,E,q)}function p(b,M,P,A,q,G=0,E=!1){const I=[M,...s1.filter(R=>R>M&&R<P),P];function T(R,C){return[R,ge(R)+G,C+(E?Ao(R):0)]}for(let R=1;R<I.length;R++){const C=I[R-1],D=I[R];f(b).quadUV(T(C,A),T(C,q),T(D,q),T(D,A),[C,A],[C,q],[D,q],[D,A])}}let m=0;for(const b of le.drains)p(n,m,b-le.drainHalfWidth,-1,1),p(e.ironBlack,b-le.drainHalfWidth,b+le.drainHalfWidth,-1,1),m=b+le.drainHalfWidth;p(n,m,Ce,-1,1,0,!0);const h=b=>{const[M,P]=Pt(Ue,...n0(qo,le.ramp.end,-b));return[M,.5,P]};f(n).quadUV([Ce,ge(Ce),Ao(Ce)-1],[Ce,ge(Ce),Ao(Ce)+1],h(1.05),h(-1.05),[Ce,-1],[Ce,1],[Ce+le.gate-le.ramp.end,1.05],[Ce+le.gate-le.ramp.end,-1.05]),p(e.lawn,0,9.9,-6,-1,.07);for(const[b,M,P]of[[0,Nn,3.6],[Ss[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])p(c,b,M,1,P,.06);for(const[b,M,P]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){p(n,b,M,1,P);for(const A of[b-.11,M])u(a,A,A+.11,1.1,P,.25,ge(A)+.115)}p(n,20.78,23.61,-1.5,-1),p(n,11.45,16.3,-1.82,-1),p(n,9.9,11.45,-5.15,-1),u(a,9.79,9.9,-6,-1,.26,ge(9.9)+.12),p(c,9.9,11.45,-6,-5.15,.06),u(a,9.9,11.45,-5.25,-5.15,.26,.918),p(n,24.24,29.5,1,1.24),u(a,24.32,28.55,1.21,3.24,.3,.67);function r(b,M,P,A,q=2){u(a,b,M,P,A,0,ge((b+M)/2)+q)}r(2.9,3.12,3.6,10.1);for(const b of[6.5,10.84,15.19])r(b,b+.19,3.71,10.4,1.86);r(2.9,6.025,3.49,3.71),r(6.975,15.19,3.49,3.71),r(15.19,15.41,3.6,4.72),r(15.19,18.9,4.51,4.73),r(20.5,24.25,4.51,4.73),u(e.timber,6.025,6.975,3.58,3.67,.73,2.69),u(e.timber,18.9,20.5,4.54,4.65,.6,2.68),r(11.66,11.86,-6.35,-1.801,5.7),r(11.45,11.69,-6.2,-5.075),r(11.45,11.69,-4.125,-1.78),u(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),r(11.69,11.92,-3.52,-1.8,5.68),r(12.94,16.3,-3.52,-1.8,5.68),u(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),u(a,11.92,12.94,-3.52,-1.8,2.91,6.45),u(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),r(16.3,20.78,-3.51,-1.5,5.65),r(23.61,29.54,-3.51,-1.49,5.72),u(a,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[b,M]of[[16.3,20.78],[23.61,29.54]]){u(e.painted,b,M,-1.5,-1,0,ge(b)+.29);const A=ge(b)+.29;u(c,b+.066,M-.066,-1.5+.01,-1.078,A,A+.022),u(a,b,M,-1.078,-.992,A,A+.067);for(const q of[b,M-.066])u(a,q,q+.066,-1.5,-1.078,A,A+.067)}r(29.54,29.68,-3.51,-1.8,5.77),r(32,34.2,-3.51,-2.27,5.77),u(a,29.68,32,-3.51,-1.8,3.13,6.31);function d(b,M,P,A,q,G,E=le.face.tread){const I=f(e.terracotta),T=[[b,G,P],[b,G,A],[M,G,A],[M,G,P]],R=T.map(([D,,_])=>[D,q,_]);I.quad(R[3],R[2],R[1],R[0]);for(let D=0;D<4;D++){const _=(D+1)%4;I.quad(R[D],R[_],T[_],T[D])}const C=f(n);C.seed=E,C.quadUV([b,G,P],[b,G,A],[M,G,A],[M,G,P],[b,P],[b,A],[M,A],[M,P]),C.seed=le.face.lane}d(29.68,32,-3.51,-1.8,.3,.82,le.face.porch),u(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),u(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),d(29.68,30.82,-1.57,-1.235,.68,.696),d(29.68,30.82,-1.8,-1.56,.804,.82);const i=(b,M)=>[b,ge(b)+M,Ao(b)-1],g=(b,M)=>[[30.82,M,-1.8],i(30.82,b),i(32,b),[32,M,-1.8]];co(f(e.painted),g(0,.805),0,.32);const w=Fl();w.name="porch-mat",co(f(w),g(.015,.82),.015);for(const[b,M,P]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const A=(G,E)=>[G,ge(G),E],q=G=>Ao(G)-1;f(n).quadUV(A(b,P),A(b,q(b)),A(M,q(M)),A(M,P),[b,P-Ao(b)],[b,-1],[M,-1],[M,P-Ao(M)])}function x(b,M,P,A,q,G){const E=(I,T)=>[I,ge(I)+q,T];co(f(G),[E(b,A),E(b,Ao(b)-1-P),E(M,Ao(M)-1-P),E(M,A)],0,.25)}const v=34.18,S=(b,M)=>[b,ge(b)+.19,M];x(32.08,v-.08,0,-2.27,.17,a),co(f(c),[S(32.08,-2.27),S(32.08,Ao(32.08)-1.081),S(v-.08,Ao(v-.08)-1.081),S(v-.08,-2.27)],.02);for(const b of[32,v-.08])x(b,b+.08,0,-2.27,.24,a);const z=(b,M)=>[b,ge(b)+.24,Ao(b)-1-M];co(f(a),[z(32.08,.081),z(32.08,0),z(v-.08,0),z(v-.08,.081)],.07),x(v,Ce,0,-1.96,.17,a),r(34.18,Ce,-2.32,-1.91,2.27);const y=Ce-32.94;f(a).obox(32.94+y/2,.85,.985,-.1724,y*1.024,1,0,2.78),p(n,29.5,Ce,1,1.5,0,!0),r(24.24,25.01,1.04,1.23,2.08),r(26.02,28.65,1.04,1.23,2.08),r(24.24,24.44,1.23,3.43,2.08),r(24.24,28.65,3.14,3.43,5.68),u(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Un(f(e.painted),Array.from({length:31},(b,M)=>{const P=24.82+M*.047,A=2.91-.31*(P-25.5)**2;return[[P,2.66,.98],[P,A,.98],[P,A,1.32],[P,2.66,1.32]]}));for(const b of[24.9,26.02])u(a,b,b+.11,.986,1.31,.32,2.69);for(const[b,M]of[[24.24,24.9],[26.13,28.42]])u(a,b,M,1.006,1.262,2.61,2.716);u(a,24.207,24.47,1.262,3.19,2.61,2.716),r(29.84,32.04,.99,3.43,5.68),u(a,28.65,29.84,1.04,3.42,3.01,6.26),u(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),u(e.painted,28.65,29.84,.93,1.96,.45,.71),u(e.painted,28.65,29.84,1.22,1.96,.71,.87),u(a,28.42,28.65,1.04,3.43,.42,6.26),u(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),u(a,32.04,32.94,.46,3.42,2.7,6.26),u(e.terracotta,32.04,32.94,.43,.66,.4,.57),u(a,31.91,32.04,.46,1.02,.31,6.26),u(a,32.94,33.05,.44,1.03,.31,6.26),d(28.65,29.84,.918,1.23,.71,.725),d(28.65,29.84,1.216,1.96,.87,.885),h5(e,f,u),t&&Qr(f,e,o);for(const[b,M]of l){const P=new Yt(M.build(),b);P.name=b===n?"W2-clay":b===a?"W2-lime":b===c?"W2-earth":"W2-"+(Object.keys(e).find(A=>e[A]===b)??(b.name||"leaves")),P.castShadow=P.receiveShadow=!0,s.add(P)}return s}function d5(e,o){const t=new mo;t.name="W2-planting",t.position.set(Ue.ox,0,Ue.oz),t.rotation.y=Math.atan2(-Ue.az,Ue.ax);const s=new Map;Qr(c=>(s.has(c)||s.set(c,new Bt),s.get(c)),e,o);const n=new Set(Object.values(e)),a=Array.from(s,([c,l])=>{const f=new Yt(l.build(),c);return f.name="W2-"+(Object.keys(e).find(u=>e[u]===c)??"leaves"),f.castShadow=f.receiveShadow=!0,t.add(f),f});return s.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const c of a)c.geometry.dispose(),n.has(c.material)||c.material.dispose()},t}function Ba(e,o,t,s,n,a=n*.86){const[c,l]=n0(o,t,s);return{id:e,x:c,z:l,angle:Math.atan2(o.az,o.ax),along:n,across:a}}const{along:W1,across:C1}=Je.pebbleMat,ci={id:"B0",lanes:Co,rectangles:ro,mats:[Ba("walkway",Mt,(W1[0]+W1[1])/2,(C1[0]+C1[1])/2,(W1[1]-W1[0])/2,(C1[1]-C1[0])/2),Ba("inner",Te,4.85,0,.76),Ba("miguel",Re,4.9,0,.8)]};function Fa(e){return{value:new ho(e.ox,e.oz,e.ax,e.az)}}function u5(e){const o=il(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Fa(qo),uSouth:Fa(Be),uGateway:Fa(Fe),uDeck:{value:new ho(Zt.x0,Zt.x1,Zt.z0,Zt.z1)}}}function Zs(e,o){const t=e.map(n=>n[0]),s=e.map(n=>n[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...s)-o,z1:Math.max(...s)+o}}function ri(e){return Zs(e.flatMap(({x0:o,x1:t,z0:s,z1:n})=>[[o,s],[t,n]]),0)}const Ps={cervantes:kc(0),west:ne(2,0),eva:is(0),east:is(Ce),south:xs(0,0),alberto:ne(In,0)},on=[{id:"B0",bounds:n1,joins:["cervantes","east","south","alberto"],surface:ci},{id:"E1",bounds:Zs([Ps.alberto,ne(Cn,0)],6),joins:["alberto"]},{id:"W1",bounds:Zs([Ps.west,Ps.cervantes,ne(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:Zs([en(-2,-2),en(-2,10.5),en(53,-2),en(53,10.5),Ps.west,Ps.eva],3),joins:["west","eva"]},{id:"W2",bounds:Zs([Ps.eva,Ps.east],4),joins:["eva","east"]},{id:"MP2",bounds:Zs(Ln.flatMap(({a:e,b:o,l:t,r:s,t:n,s:a})=>[xs(e,t),xs(e,n),xs(o,s),xs(o,a)]),4),joins:["south"]}],c1=ri(on.map(e=>e.bounds)),p5={x0:-245,x1:-75,z0:-35,z1:135},ii=ri([p5,j2,Zs([[c1.x0,c1.z0],[c1.x1,c1.z1]],12)]),m5=on.flatMap(e=>e.surface?[e.surface]:[]);function v5(e,o,t){const s=[{id:"W1",build:()=>kl(o,t)},{id:"W2",build:()=>d5(o,t)}],n=new Set(on.map(c=>c.id));if(n.size!==on.length)throw Error("Duplicate section ID");for(const[c,[l,f]]of Object.entries(Ps)){const u=on.filter(p=>p.joins.includes(c));if(u.length!==2||u.some(({bounds:p})=>l<p.x0||l>p.x1||f<p.z0||f>p.z1))throw Error("Unpaired or uncovered join "+c)}const a=s.map(({id:c,build:l})=>{if(!n.delete(c))throw Error("Unknown or duplicate garden "+c);const f=on.find(h=>h.id===c).bounds;let u;function p(){u==null||u.userData.dispose(),u=void 0}function m(h,r,d){const i=Math.hypot(Math.max(0,f.x0-h,h-f.x1),Math.max(0,f.z0-r,r-f.z1));if(!u&&i<=26)u=l(),e.add(u),u.updateWorldMatrix(!0,!0);else if(u&&i>(d?26:32))p();else return!1;return!0}return{update:m,release:p}});return{update(c,l,f=!1){let u=!1;for(const p of a)p.update(c,l,f)&&(u=!0);return u},dispose(){for(const c of a)c.release()}}}function g5(){const e=Gc.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
	}`,t)+3;Gc.shadowmap_pars_fragment=e.slice(0,t)+o+e.slice(t+16,s)+`
#endif
`+e.slice(s)}function w5(e,o,t,s){const n=s??c1,a=s??ii,c=new c0((n.x0+n.x1)/2,2,(n.z0+n.z1)/2);e.target.position.copy(c),e.target.updateMatrixWorld();const l=c.clone().addScaledVector(o,200);e.position.copy(l),e.updateMatrixWorld();const f=e.shadow.camera;f.position.copy(l),f.lookAt(c),f.updateMatrixWorld(!0);const u=f.matrixWorldInverse.copy(f.matrixWorld).invert(),p=s?[s]:on.map(P=>P.bounds);let m=1/0,h=-1/0,r=1/0,d=-1/0;const i=new c0;for(const P of p)for(const A of[P.x0-3,P.x1+3])for(const q of[P.z0-3,P.z1+3])for(const G of[s?-4:-.5,8])i.set(A,G,q).applyMatrix4(u),m=Math.min(m,i.x),h=Math.max(h,i.x),r=Math.min(r,i.y),d=Math.max(d,i.y);let g=1/0,w=-1/0;for(const P of[a.x0,a.x1])for(const A of[a.z0,a.z1])for(const q of[s?-4:-1,14])i.set(P,q,A).applyMatrix4(u),g=Math.min(g,-i.z),w=Math.max(w,-i.z);f.left=m,f.right=h,f.bottom=r,f.top=d,f.near=Math.max(.5,g-5),f.far=w+5,f.updateProjectionMatrix();const x=h-m,v=d-r,S=t/Math.max(x,v),z=Math.min(t,Math.max(256,Math.ceil(x*S/64)*64)),y=Math.min(t,Math.max(256,Math.ceil(v*S/64)*64));e.shadow.mapSize.set(z,y),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const b=f.far-f.near,M=Math.max(x,v)/t;return e.shadow.bias=-.05/b,e.shadow.normalBias=M*2.6,e.shadow.radius=1,Nt.uPcss.value.set(b,M,2*Math.tan(.265*Math.PI/180),14),{range:b,texelM:M}}const sr="villacana-pilot-settings-v2";class nr{constructor(o={}){it(this,"value");it(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(sr)??"{}")}catch{}this.value={...$c,...t,...o},this.value.quality in Gs||(this.value.quality=$c.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(sr,JSON.stringify(this.value))}catch{}for(const s of this.listeners)s(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function x5(){const{scene:e}=await new Ai().loadAsync(a2("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(_s.x,_s.soil-.012,_s.z),e.rotation.y=_s.turn*Math.PI/180,e.traverse(o=>{var n;if(!(o instanceof Yt))return;const t=o.material,s=t.name==="banana-leaf";o.material=It({key:t.name,params:{side:Fo,map:t.map,alphaTest:t.alphaTest},translucency:s,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(n=t.normalMap)==null||n.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=t.emissiveMap)==null?void 0:a.dispose()}),t.dispose()}),e}const r1=29.04,cn=Jt(Qe.lane.to,[Qe.lane.to[0]-Qe.lane.from[0],Qe.lane.to[1]-Qe.lane.from[1]]),li=.0101,Yo=.742,b5=(e,o)=>n0(cn,-e+li*o,o);function y5(e,o){if(Math.abs(e-cn.ox)>2.1||Math.abs(o-cn.oz)>2.1)return!1;const[t,s]=Pt(cn,e,o),n=-t+li*s;return Math.abs(s)>=1.43||Math.abs(n)>=1.43?!1:n<-.705||n>.705&&Math.abs(s)>.705}function M5(e){const o=(t,s,n,a)=>{const c=a.map(([l,f])=>b5(l,s*f));s<0&&c.reverse(),t.horizontal(c,n);for(let l=0;l<c.length;l++){const[f,u]=c[l],[p,m]=c[(l+1)%c.length];t.quad([f,-.012,u],[p,-.012,m],[p,n,m],[f,n,u])}};for(const t of[1,-1]){const s=t>0,n=s?5.91:1.67,a=s?7.34:1.81,c=Yo,l=.886,f=l-.006;o(e.painted,t,s?.5:.208,[[c,c],[n,c],[n,l],[l,l],[l,a],[c,a]]),s?o(e.coir,t,.385,[[f,f],[n,f],[n,2.09],[1.93,2.09],[1.93,a],[f,a]]):o(e.coir,t,.138,[[f,f],[n,f],[n,a],[f,a]])}}function S5(e){const[,o,t]=Co.find(l=>l.id==="cervantes").pts,s=Jt(o,[t[0]-o[0],t[1]-o[1]]),n=(l,f,u,p,m,h,r)=>{const[d,i,g,w]=be(s,f,u,-m,-p),x=([v,S],z)=>[v,z,S];l.quad(x(w,h),x(g,h),x(g,r),x(w,r)),l.quad(x(i,h),x(d,h),x(d,r),x(i,r)),l.horizontal([d,i,g,w],r)};n(e.stucco,.9,6,1.9,2.16,-.02,1.85),n(e.painted,.91,5.99,1.87,2.19,1.85,1.91),_o(e.painted,s,1.85,.91,5.99,-1.9,-1.87),_o(e.painted,s,1.85,.91,5.99,-2.19,-2.16),n(e.painted,.9,6,1.93,2.13,1.91,1.97),n(e.painted,1.8,5.1,.75,.87,0,.2);const[a,c]=n0(s,3.45,-1.385);e.coir.obox(a,c,s.ax,s.az,4.55,1.045,-.01,.138)}function z5(e){const o=new Bt,t=(a,c,l,f,u,p)=>{const[m,h]=n0(cn,-(a+c)/2,(l+f)/2);o.obox(m,h,cn.ax,cn.az,c-a,f-l,u,p)};o.seed=-1,t(.768,1.205,-Yo,Yo,-.006,.0015),o.seed=0,t(.9,1.06,-Yo,Yo,.0015,.003),o.seed=1,t(.9,.914,-Yo,Yo,.003,.006),t(1.046,1.06,-Yo,Yo,.003,.006);for(let a=0;a<=49;a++){const c=(a-24.5)*.03;t(.914,1.046,Math.max(-Yo,c-.008),Math.min(Yo,c+.008),.003,.006)}const s=It({key:"elena-corner-drain",surface:`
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
}`}),n=new Yt(o.build(),s);n.name="elena-corner-drain",n.receiveShadow=!0,e.add(n)}function _o(e,o,t,s,n,a,c){e.horizontal(be(o,s,n,a,c),t,!1)}function k5(e){const{from:o,to:t}=Qe.lane,s=Jt(o,[t[0]-o[0],t[1]-o[1]]),n=(y,b,M,P,A,q,G)=>{const[E,I]=n0(s,(b+M)/2,(P+A)/2);y.obox(E,I,s.ax,s.az,M-b,A-P,q,G)},a=(y,b,M,[P,A,q,G],[E,I,T,R])=>{n(y,P,A,q,G,b,M),P<E&&_o(y,s,b,P,E,q,G),I<A&&_o(y,s,b,I,A,q,G),q<T&&_o(y,s,b,E,I,q,T),R<G&&_o(y,s,b,E,I,R,G)};n(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),a(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:c,height:l,width:f}=Qe.gardenWindow,u=-1.5-f/2,p=-1.5+f/2,m=c+l;n(e.timberDark,19.675,19.715,u,p,c,m);for(let y=0;y<24;y++){const b=c+y*l/24;n(e.timberDark,19.713,19.73,u+.025,p-.025,b,b+l/24-.007),y>0&&_o(e.timberDark,s,b,19.715,19.73,u+.025,p-.025)}n(e.painted,19.66,19.84,u-.045,p+.045,c-.075,c-.021),_o(e.painted,s,c-.075,19.68,19.84,u-.045,p+.045),a(e.terra,c-.021,c+.005,[19.66,19.855,u-.053,p+.053],[19.66,19.84,u-.045,p+.045]);for(let y=0;y<=6;y++){const b=u+.02+y*(f-.04)/6;n(e.ironG,19.782,19.802,b-.009,b+.009,c,m)}for(const y of[c+.05,m-.055]){n(e.ironG,19.798,19.822,u,p,y,y+.023);for(const b of[u+.02,p-.02])n(e.ironG,19.672,19.8,b-.012,b+.012,y,y+.023)}const h=n0(s,18.55,1.16),r=n0(s,19.55,.819),d=r[0]-h[0],i=r[1]-h[1],g=Math.hypot(d,i);e.painted.obox((h[0]+r[0])/2,(h[1]+r[1])/2,d/g,i/g,g,.119,0,.202),n(e.painted,19.985,20.099,.826,1.11,0,.201),n(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),_o(e.painted,s,1.679,19.95,20.431,1.043,1.43),n(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),n(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const w=(y,b,M,P,A)=>n(y,19.78-b,19.78+b,.954-P,.954+P,M,A);w(e.ironB,.081,2.04,.081,2.066),w(e.ironB,.129,2.292,.129,2.316),w(e.ironB,.032,2.36,.032,2.431);const x=(y,b,M,P,A,q)=>{const G=(E,I,T,R=0)=>{const C=E%4<2?1:-1,D=(E+1)%4<2?1:-1,[_,j]=n0(s,19.78+C*I-D*R,.954+D*I+C*R);return[_,T,j]};for(let E=0;E<4;E++)if(y.quad(G(E,M,b),G(E+1,M,b),G(E+1,A,P),G(E,A,P)),q)for(const I of[E,E+1]){const T=I===E?q:-q,R=G(I,M+.002,b),C=G(I,M+.002,b,T),D=G(I,A+.002,P,T),_=G(I,A+.002,P);T>0?e.ironB.quad(R,C,D,_):e.ironB.quad(C,R,_,D)}};x(e.ceramic,2.065,.072,2.294,.112,.012),x(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((h[0]+r[0])/2+.15*s.cx,(h[1]+r[1])/2+.15*s.cz,d/g,i/g,g,.18,0,.174),n(e.coir,19.51,19.994,.864,1.34,0,.175),n(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),a(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const v=r1,S=(y,b,M,P,A,q,G)=>n(y,v+b,v+M,P,A,q,G);S(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),S(e.painted,-.565,.565,1.925,2.04,.34,1.82),S(e.painted,-.63,.63,1.57,2.02,.055,.37),_o(e.painted,s,.055,v-.63,v+.63,1.57,2.02),a(e.terra,.37,.405,[v-.657,v+.657,1.546,2.02],[v-.63,v+.63,1.57,2.02]),S(e.terra,-.475,.475,1.805,1.95,1.365,1.404),_o(e.terra,s,1.365,v-.475,v+.475,1.805,1.925),_o(e.stucco,s,1.81,v-.565,v+.565,2.04,2.415),a(e.painted,2.485,2.585,[v-.6,v+.6,1.79,2.41],[v-.565,v+.565,1.925,2.41]);for(const y of[.46,1.14,1.98,2.39]){S(e.ironG,-.557,.557,1.606,1.629,y,y+.018);for(const b of[-.548,.548])S(e.ironG,b-.01,b+.01,1.615,1.932,y,y+.018)}const z=(y,b,M)=>{const[P,A]=n0(s,v+y,b);return[P,M,A]};for(let y=0;y<11;y++){const b=(y-5)*.109,M=y%2===1,P=(q,G)=>{const E=M?20:1,I=(T,R)=>{const C=Math.PI*(4*T/E+R/2+.25);return z(b+.013*Math.cos(C),1.608+.013*Math.sin(C),q+(G-q)*T/E)};for(let T=0;T<E;T++)for(let R=0;R<4;R++)e.ironG.quad(I(T,R),I(T+1,R),I(T+1,R+1),I(T,R+1))};if(!M){P(.4,2.409);continue}P(.4,1.526),P(1.654,2.409);const A=(q,G,E)=>{const I=Math.PI*q/8;return z(b+(.045+G)*Math.cos(I),E,1.59+(.069+G)*Math.sin(I))};for(let q=0;q<16;q++){for(const G of[1.598,1.618]){const E=G===1.618?q:q+1,I=2*q+1-E;e.ironG.quad(A(E,.008,G),A(I,.008,G),A(I,-.008,G),A(E,-.008,G))}for(const G of[-.008,.008]){const E=G<0?q:q+1,I=2*q+1-E;e.ironG.quad(A(E,G,1.618),A(I,G,1.618),A(I,G,1.598),A(E,G,1.598))}}}M5(e),S5(e),n(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),n(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),n(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),n(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),n(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),n(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function P5(e,o){const t=new Bt,s=(c,l,f,u,p,m)=>{const[h,r]=n0(o,r1+c,(f+u)/2);t.obox(h,r,o.ax,o.az,l,u-f,p,m)};t.seed=-1,s(0,.88,1.896,1.95,1.4,2.425);for(const c of[-.22,.22]){t.seed=0;for(const l of[c-.194,c+.194])s(l,.044,1.853,1.904,1.403,2.43);for(const l of[1.403,1.889,2.377]){s(c,.35,1.852,1.905,l,l+.052);const f=r1+c;l>1.404&&_o(t,o,l,f-.172,f+.172,1.852,1.896)}for(let l=0;l<22;l++){t.seed=1+l+(c>0?22:0);const f=1.456+.039*l+(l>=11?.052:0),u=(m,h,r)=>{const[d,i]=n0(o,r1+c+m*.174,1.852+h);return[d,f+r,i]},p=(m,h,r,d)=>t.quad(u(1,m,h),u(-1,m,h),u(-1,r,d),u(1,r,d));p(0,0,0,.007),p(0,.007,.003,.0115),p(.003,.0115,.048,.034),p(.048,.024,0,0)}}const n=It({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${r1};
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
}`}),a=new Yt(t.build(),n);a.name="elena-grille-shutter",a.castShadow=a.receiveShadow=!0,e.add(a)}function A5(e,o){const{from:t,to:s}=Qe.lane,n=Jt(t,[s[0]-t[0],s[1]-t[1]]);P5(e,n),z5(e);const a=(S,z,y)=>{const[b,M]=n0(n,S,z);return new c0(b,y,M)},c=gt(2461),l=new Bt,f=[],u=[],p=new c0(0,1,0),m=(S,z,y,b)=>{const M=z.clone().sub(S).normalize(),P=new c0(-n.cx,0,-n.cz).cross(M).normalize(),A=M.clone().cross(P),q=(I,T,R)=>{const C=R*Math.PI/3;return I.clone().addScaledVector(P,T*Math.cos(C)).addScaledVector(A,T*Math.sin(C)).toArray()},G=S.clone().addScaledVector(M,-y*.55),E=z.clone().addScaledVector(M,b*.55);for(let I=0;I<6;I++)l.quad(q(G,y,I),q(G,y,I+1),q(E,b,I+1),q(E,b,I))},h=(S,z)=>{m(S,z,.007,.002);for(let y=0;y<9;y++){const b=S.clone().lerp(z,.2+.1*y),M=y*2.4+c()*.5,P=new c0(Math.cos(M),c()-.53,Math.sin(M)).normalize(),A=new Ls().setFromUnitVectors(p,P);A.multiply(new Ls().setFromAxisAngle(p,c()*Math.PI));const q=.061+.047*c();f.push(new Ye().compose(b,A,new c0(q,q,q))),u.push(new Dt(.066,.147,.031).multiplyScalar(.58+c()*.83))}},r=(S,z,y)=>{const b=new P1(S),M=6*(S.length-1),P=b.getPoints(M),A=new c0(-n.cx,0,-n.cz),q=P.map((G,E)=>{const I=b.getTangent(E/M),T=A.clone().cross(I).normalize(),R=I.clone().cross(T),C=ee.lerp(z,y,E/M)*(1+.06*Math.cos(1.2*E));return Array.from({length:10},(D,_)=>{const j=_*Math.PI/5+.016*E,W=C*(1+.09*Math.cos(3*j+.13*E));return G.clone().addScaledVector(T,W*Math.cos(j)).addScaledVector(R,W*Math.sin(j)).toArray()})});for(let G=1;G<q.length;G++){const E=q[G-1],I=q[G];for(let T=0;T<10;T++)l.quad(E[T],E[(T+1)%10],I[(T+1)%10],I[T])}return P},d=a(28.33,1.875,1.015),i=r([a(28.28,1.83,0),a(28.29,1.87,.48),a(28.31,1.89,.82),d,a(28.43,1.84,1.19),a(28.47,1.79,1.36),a(28.46,1.81,1.58),a(28.41,1.84,1.74),a(28.34,1.87,1.88)],.064,.026),g=[r([d,a(28.27,1.89,1.14),a(28.2,1.87,1.23),a(28.03,1.85,1.26),a(27.79,1.82,1.39)],.044,.019),r([i[24],a(28.49,1.77,1.24),a(28.53,1.73,1.37)],.022,.006),r([i[48],a(28.23,1.86,1.93),a(28.06,1.85,2.04),a(27.94,1.82,2.18),a(27.81,1.81,2.42)],.029,.012),r([i[43],a(28.43,1.78,1.96),a(28.39,1.76,2.11),a(28.32,1.79,2.32)],.019,.005),r([i[17],a(28.33,1.78,.99),a(28.24,1.77,1.15)],.015,.005)];for(const S of g)for(let z=0;z<7;z++){const y=S[Math.round((S.length-1)*(.13+.14*z))],b=new c0((c()-.5)*.27,c()*.22-.075,(c()-.5)*.27);h(y,y.clone().add(b).addScaledVector(new c0(n.cx,0,n.cz),-.105))}for(let S=0;S<13;S++){const z=18.65+.1*S,y=Math.max(1.04,1.32-.341*(z-18.55)),b=a(z,y,.15),M=a(z,y,.35+c()*.09);m(b,M,.016,.011);for(let P=0;P<11;P++){const A=P*2.4+c()*.3,q=a(z+.105*Math.cos(A),y+.15*Math.sin(A),.43+c()*.21);h(b.clone().lerp(M,.35+.065*P),q)}}const w=new Bo;w.setAttribute("position",new ye([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),w.setAttribute("uv",new ye([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),w.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),w.computeVertexNormals();const x=new yc(w,o.leaves,f.length);f.forEach((S,z)=>{x.setMatrixAt(z,S),x.setColorAt(z,u[z])});const v=new Yt(l.build(),o.bark);v.name="elena-grille-cane",x.name="elena-grille-leaves";for(const S of[v,x])S.castShadow=S.receiveShadow=!0,e.add(S)}const T5=new Set(Y1.map(e=>e.id)),I5=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),bt=(e,o,t)=>[e,o,t],At=(e,o,t)=>new c0(e,o,t);function E5(){const e=It({key:"x3-plaster-clean",surface:`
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
}`});return e.name="x3-plaster-clean",e}function jo(e){const o=[];for(const t of e){const s=o[o.length-1];(!s||Math.hypot(t[0]-s[0],t[1]-s[1])>.02)&&o.push([t[0],t[1]])}for(;o.length>1;){const t=o[0],s=o[o.length-1];if(Math.hypot(t[0]-s[0],t[1]-s[1])<=.02)o.pop();else break}return o}function Oo(e,o){return fo(e)>0===o?e:[...e].reverse()}function D5(e){if(e.length<3||e.length>10)return!1;let o=0;for(let t=0;t<e.length;t++){const s=e[t],n=e[(t+1)%e.length],a=e[(t+2)%e.length],c=(n[0]-s[0])*(a[1]-n[1])-(n[1]-s[1])*(a[0]-n[0]);if(Math.abs(c)<1e-4)continue;const l=c>0?1:-1;if(o===0)o=l;else if(o!==l)return!1}return o!==0}function Qo(e){let o=1/0;for(const[t,s]of e)o=Math.min(o,i0(t,s));return Number.isFinite(o)?o:-1}function v0(e,o,t,s,n,a,c,l,f,u=l){if(a<=1e-4||c<=1e-4||f<=l)return;const p=-n,m=s,h=a*.5,r=c*.5,d=(z,y)=>[o+s*z+p*y,t+n*z+m*y],i=d(-h,-r),g=d(h,-r),w=d(h,r),x=d(-h,r),v=l-u,S=(z,y)=>e.quad(bt(z[0],l,z[1]),bt(y[0],l,y[1]),bt(y[0],f,y[1]),bt(z[0],f,z[1]),0,v);S(g,i),S(w,g),S(x,w),S(i,x),e.quad(bt(i[0],f,i[1]),bt(x[0],f,x[1]),bt(w[0],f,w[1]),bt(g[0],f,g[1])),e.quad(bt(g[0],l,g[1]),bt(w[0],l,w[1]),bt(x[0],l,x[1]),bt(i[0],l,i[1]))}function re(e,o,t,s,n,a,c=n,l=a,f=Math.min(n,c),u=e,p=e){const m=t[0]-o[0],h=t[1]-o[1],r=Math.hypot(m,h);if(r<.01||a<=n||l<=c)return;const d=m/r,g=-(h/r)*s*.5,w=d*s*.5,x=[o[0]-g,o[1]-w],v=[o[0]+g,o[1]+w],S=[t[0]-g,t[1]-w],z=[t[0]+g,t[1]+w],y=n-f,b=c-f;u.quadUV(bt(S[0],c,S[1]),bt(x[0],n,x[1]),bt(x[0],a,x[1]),bt(S[0],l,S[1]),[0,b],[r,y],[r,a-f],[0,l-f]),p.quadUV(bt(v[0],n,v[1]),bt(z[0],c,z[1]),bt(z[0],l,z[1]),bt(v[0],a,v[1]),[0,y],[r,b],[r,l-f],[0,a-f]),e.quadUV(bt(x[0],n,x[1]),bt(v[0],n,v[1]),bt(v[0],a,v[1]),bt(x[0],a,x[1]),[0,y],[s,y],[s,a-f],[0,a-f]),e.quadUV(bt(z[0],c,z[1]),bt(S[0],c,S[1]),bt(S[0],l,S[1]),bt(z[0],l,z[1]),[0,b],[s,b],[s,l-f],[0,l-f]),e.quad(bt(x[0],a,x[1]),bt(v[0],a,v[1]),bt(z[0],l,z[1]),bt(S[0],l,S[1])),e.quad(bt(S[0],c,S[1]),bt(z[0],c,z[1]),bt(v[0],n,v[1]),bt(x[0],n,x[1]))}function ze(e,o,t,s,n,a=n,c=.08){const l=t[0]-o[0],f=t[1]-o[1],u=Math.hypot(l,f);if(u<.01)return;const p=l/u,m=f/u,h=-m,r=p,d=.02,i=[o[0]-p*d,o[1]-m*d],g=[t[0]+p*d,t[1]+m*d],w=s*.5,x=s*.34,v=c*.42;Un(e,[[bt(i[0]-h*w,n,i[1]-r*w),bt(i[0]-h*w,n+v,i[1]-r*w),bt(i[0]+h*w,n+v,i[1]+r*w),bt(i[0]+h*w,n,i[1]+r*w)],[bt(g[0]-h*w,a,g[1]-r*w),bt(g[0]-h*w,a+v,g[1]-r*w),bt(g[0]+h*w,a+v,g[1]+r*w),bt(g[0]+h*w,a,g[1]+r*w)]]),Un(e,[[bt(i[0]-h*w,n+v,i[1]-r*w),bt(i[0]-h*x,n+c,i[1]-r*x),bt(i[0]+h*x,n+c,i[1]+r*x),bt(i[0]+h*w,n+v,i[1]+r*w)],[bt(g[0]-h*w,a+v,g[1]-r*w),bt(g[0]-h*x,a+c,g[1]-r*x),bt(g[0]+h*x,a+c,g[1]+r*x),bt(g[0]+h*w,a+v,g[1]+r*w)]])}function uo(e,o,t,s,n,a=[],c=s){const l=jo(t),f=fo(l);if(l.length<3||Math.abs(f)<.1||n<=s)return;const u=f>0?l:[...l].reverse(),p=a.map(jo).filter(r=>r.length>=3&&Math.abs(fo(r))>.05).map(r=>fo(r)<0?r:[...r].reverse());o.horizontal(u,n,!0,void 0,p),e.horizontal(u,s,!1,void 0,p);const m=s-c,h=(r,d)=>{const g=fo(r)>0===d?r:[...r].reverse();for(let w=0;w<g.length;w++){const x=g[w],v=g[(w+1)%g.length];Math.hypot(v[0]-x[0],v[1]-x[1])<1e-4||e.quad(bt(v[0],s,v[1]),bt(x[0],s,x[1]),bt(x[0],n,x[1]),bt(v[0],n,v[1]),0,m)}};h(u,!0);for(const r of p)h(r,!1)}function q5(e,o,t,s,n=[]){const a=jo(t);if(a.length<3||Math.abs(fo(a))<.25)return;const c=Oo(a,!0),l=n.map(jo).filter(f=>f.length>=3&&Math.abs(fo(f))>.1).map(f=>Oo(f,!1));for(let f=0;f<c.length;f++){const u=c[f],p=c[(f+1)%c.length],m=p[0]-u[0],h=p[1]-u[1],r=Math.hypot(m,h);if(r<.1)continue;const d=h/r,i=-m/r,g=(u[0]+p[0])*.5+d*.06,w=(u[1]+p[1])*.5+i*.06;v0(o,g,w,m/r,h/r,r+.16,.24,s-.06,s+.14)}if(l.length===0&&D5(c)){const[f,u]=fn(c),p=s+.12,m=s+.72,h=c.map(([d,i])=>[o0(d,f,.34),o0(i,u,.34)]),r=c.map(([d,i])=>{const g=d-f,w=i-u,x=Math.hypot(g,w)||1;return[d+g/x*.14,i+w/x*.14]});for(let d=0;d<c.length;d++){const i=(d+1)%c.length;e.quad(bt(r[i][0],p,r[i][1]),bt(r[d][0],p,r[d][1]),bt(h[d][0],m,h[d][1]),bt(h[i][0],m,h[i][1]))}e.horizontal(h,m,!0)}else uo(e,e,c,s+.02,s+.24,l)}function ar(e,o,t,s,n,a,c,l,f,u,p,m=!0){const h=o(e.base.glass),r=o(e.base.timberDark),d=o(e.plaster);v0(h,t+c*.02,s+l*.02,n,a,u,.04,f+.04,f+p-.04),v0(r,t+c*.032,s+l*.032,n,a,u+.06,.05,f,f+.05),v0(r,t+c*.032,s+l*.032,n,a,u+.06,.05,f+p-.05,f+p);for(const i of[-.5,0,.5])v0(r,t+n*(i*u)+c*.035,s+a*(i*u)+l*.035,n,a,.045,.05,f+.04,f+p-.04);if(v0(d,t+c*.055,s+l*.055,n,a,u+.14,.11,f-.05,f+.01),m){const i=u*.44;for(const g of[-1,1]){const w=g*(u*.5+i*.5+.03);v0(r,t+n*w+c*.04,s+a*w+l*.04,n,a,i,.04,f+.02,f+p-.02)}}}function rn(e,o,t,s,n,a,c,l,f,u,p,m,h=.035){v0(t(e),s+l*(h*.5),n+f*(h*.5),a,c,p+.05,h,u-m*.5-.025,u+m*.5+.025),v0(t(o),s+l*(h+.012),n+f*(h+.012),a,c,p,.024,u-m*.5,u+m*.5)}function Oe(e,o,t,s,n,a,c=n,l=a){const f=t[0]-o[0],u=t[1]-o[1],p=Math.hypot(f,u);if(p<.16)return;const m=a-.08,h=l-.08;if(m<=n+.05||h<=c+.05)return;const r=Math.min(.06,p*.15),d=f/p,i=u/p,g=[o[0]+d*r,o[1]+i*r],w=[t[0]-d*r,t[1]-i*r],x=Math.max(.02,s-.22);re(e,g,w,x,n,m,c,h)}function cr(e,o){const t=jo(e),s=Math.abs(fo(t));if(t.length<3||s<1)return null;const n=Oo(t,!0),a=n.length,c=[];for(let f=0;f<a;f++){const u=n[(f-1+a)%a],p=n[f],m=n[(f+1)%a],h=p[0]-u[0],r=p[1]-u[1],d=Math.hypot(h,r),i=m[0]-p[0],g=m[1]-p[1],w=Math.hypot(i,g);if(d<1e-4||w<1e-4)return null;const x=-r/d,v=h/d,S=-g/w,z=i/w,y=x+S,b=v+z,M=Math.hypot(y,b);if(M<.001)c.push([p[0]+x*o,p[1]+v*o]);else{const P=y/M,A=b/M,q=P*x+A*v,G=Ve(o/Math.max(.35,q),o*.5,o*2.4);c.push([p[0]+P*G,p[1]+A*G])}}if(fo(c)<Math.max(.25,s*.2))return null;for(const f of c)if(!_e(f[0],f[1],n))return null;return c}function ln(e,o,t,s,n=.14){const a=s-.08;if(a<=t+.1)return;const c=cr(o,n)??cr(o,n*.65);if(c){uo(e,e,c,t,a);return}const l=Oo(jo(o),!0);for(let f=0;f<l.length;f++){const u=l[f],p=l[(f+1)%l.length],m=p[0]-u[0],h=p[1]-u[1],r=Math.hypot(m,h);if(r<.6)continue;const d=-h/r,i=m/r,g=m/r,w=h/r,x=[u[0]+g*.2+d*n,u[1]+w*.2+i*n],v=[p[0]-g*.2+d*n,p[1]-w*.2+i*n];_e((x[0]+v[0])*.5,(x[1]+v[1])*.5,l)&&re(e,x,v,.04,t,a)}}function G5(e,o,t,s,n,a,c,l){const f=Math.hypot(s,n)||1,u=s/f,m=n/f,h=-u,r=c*.5,d=l*.5,i=bt(o-m*r,a-d,t-h*r),g=bt(o+m*r,a-d,t+h*r),w=bt(o+m*r,a+d,t+h*r),x=bt(o-m*r,a+d,t-h*r);e.quadUV(i,g,w,x,[0,0],[1,0],[1,1],[0,1])}function Fs(e,o,t,s,n,a,c,l,f,u,p=.024,m,h=.025){const r=Math.hypot(a,c)||1,d=a/r,i=c/r,g=i,w=-d;if(m){const x=Math.max(.014,p-.004);v0(o(m),s+d*(x*.5+.002),n+i*(x*.5+.002),g,w,f+h*2,x,l-u*.5-h,l+u*.5+h)}G5(o(e.sign(t)),s+d*p,n+i*p,d,i,l,f,u)}function R5(e,o,t,s,n,a,c){const l=Math.hypot(n,a)||1,f=n/l,u=a/l,p=-u,m=f,h=o(e.base.ironBlack),r=o(e.base.timberDark),d=1.65;for(const i of[-.72,.72]){const g=t+p*i,w=s+m*i;v0(h,g+f*.2,w+u*.2,p,m,.055,.06,c-.06,c+.44),v0(h,g-f*.22,w-u*.22,p,m,.055,.06,c-.06,c+.44),v0(h,g-f*.01,w-u*.01,p,m,.05,.48,c+.41,c+.46),v0(h,g+f*.02,w+u*.02,p,m,.045,.42,c+.61,c+.65),v0(h,g+f*.2,w+u*.2,p,m,.045,.045,c+.44,c+.63),C0(h,At(g-f*.22,c+.42,w-u*.22),At(g-f*.31,c+.86,w-u*.31),.022,.018,6)}v0(h,t,s,p,m,d-.16,.04,c+.38,c+.42);for(const i of[.18,.06,-.06,-.18])v0(r,t+f*i,s+u*i,p,m,d,.085,c+.44,c+.475);for(const[i,g]of[[-.24,.56],[-.27,.69],[-.3,.82]])v0(r,t+f*i,s+u*i,p,m,d,.045,c+g-.04,c+g+.04)}function rr(e,o,t,s,n,a,c=1.36,l=1.02,f=1.32){const u=o(e.greyBin),p=o(e.base.ironBlack),m=o(e.base.steel),h=i0(t,s),r=-a,d=n,i=.1;for(const x of[-c*.38,c*.38])for(const v of[-l*.36,l*.36]){const S=t+n*x+r*v,z=s+a*x+d*v;v0(p,S,z,n,a,.18,.08,h-.01,h+i*2)}const g=h+i*1.8,w=h+f-.14;v0(u,t,s,n,a,c,l,g,w,h),v0(u,t,s,n,a,c+.08,l+.08,w-.08,w+.02,h);for(const x of[-c*.28,0,c*.28])v0(u,t+n*x,s+a*x,n,a,.06,l+.05,g+.08,w-.08,h);v0(p,t,s,n,a,c+.04,l+.04,w+.02,w+.12),v0(p,t,s,n,a,c-.08,l-.14,w+.12,h+f);for(const x of[-1,1])v0(m,t+n*(x*(c*.5+.05)),s+a*(x*(c*.5+.05)),n,a,.08,.08,w-.24,w-.16)}function _5(e,o,t,s,n,a,c,l,f,u,p){const m=o(e.plaster),h=o(e.base.glass),r=o(e.base.timberDark),d=o(e.base.ironGreen),i=u*.5,g=f+p-i,w=10;for(let v=0;v<w;v++){const S=-i+u*v/w,z=-i+u*(v+1)/w,y=(S+z)*.5,b=Math.sqrt(Math.max(0,i*i-y*y)),M=z-S+.004;v0(h,t+n*y+c*.02,s+a*y+l*.02,n,a,M,.04,f+.03,g+b);const P=i+.07,A=Math.sqrt(Math.max(0,P*P-y*y));v0(m,t+n*y+c*.04,s+a*y+l*.04,n,a,M+.01,.06,g+b,g+A)}v0(m,t+c*.06,s+l*.06,n,a,u+.2,.12,f-.07,f+.02);for(const v of[-1,1])v0(r,t+n*(v*(i+.02))+c*.03,s+a*(v*(i+.02))+l*.03,n,a,.05,.05,f,g);const x=.065;for(const v of[-.72,-.36,0,.36,.72]){const S=v*i,z=g+Math.sqrt(Math.max(0,i*i-S*S))-.02;C0(d,At(t+n*S+c*x,f+.01,s+a*S+l*x),At(t+n*S+c*x,z,s+a*S+l*x),.012,.012,6)}for(const v of[f+.35,g])C0(d,At(t-n*i+c*x,v,s-a*i+l*x),At(t+n*i+c*x,v,s+a*i+l*x),.012,.012,6)}function Sn(e,o,t,s,n,a,c,l,f,u,p,m=.22){const h=o(e.plaster),r=o(e.base.glass),d=o(e.base.ironBlack),i=o(e.base.timberDark),g=u*.5,w=Math.min(g,p*m),x=f+p-w,v=10;for(let S=0;S<v;S++){const z=-g+u*S/v,y=-g+u*(S+1)/v,b=(z+y)*.5,M=y-z+.004,P=b/g,A=x+w*Math.sqrt(Math.max(0,1-P*P));v0(d,t+n*b+c*.018,s+a*b+l*.018,n,a,M,.036,f+.02,A),v0(r,t+n*b+c*.032,s+a*b+l*.032,n,a,M,.022,f+.05,A-.03);const q=g+.08,G=b/q,E=x+(w+.08)*Math.sqrt(Math.max(0,1-G*G));v0(h,t+n*b+c*.048,s+a*b+l*.048,n,a,M+.012,.08,A,E)}for(const S of[-1,1])v0(h,t+n*(S*(g+.045))+c*.042,s+a*(S*(g+.045))+l*.042,n,a,.09,.075,f,x+.02),v0(i,t+n*(S*(g-.02))+c*.038,s+a*(S*(g-.02))+l*.038,n,a,.036,.035,f+.03,x);v0(i,t+c*.04,s+l*.04,n,a,.036,.035,f+.03,f+p-.04),v0(h,t+c*.06,s+l*.06,n,a,u+.2,.12,f-.055,f+.015),v0(d,t+c*.04,s+l*.04,n,a,u+.14,.04,f-.075,f-.055)}function W5(e,o){const t=vc.planters.find(h=>h.id==="cervantes-east-north-thuja-planter");if(!t)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");const s=o(e.plaster),n=o(e.base.soil),[a,c]=t.s,l=t.wall*.5,f=t.o[0]-l,u=t.o[1]+l,p=(f+u)*.5,m=(h,r,d,i,g)=>{const w=ne(h[0],h[1]),x=ne(r[0],r[1]),v=i0(w[0],w[1]),S=i0(x[0],x[1]);re(d,w,x,i,v-.3,v+g,S-.3,S+g)};m([a,f],[c,f],s,t.wall,t.height),m([a,u],[c,u],s,t.wall,t.height),m([a+l,f-l],[a+l,u+l],s,t.wall,t.height),m([c-l,f-l],[c-l,u+l],s,t.wall,t.height),m([a+l,p],[c-l,p],n,Math.abs(f-u)-t.wall,t.height-.06)}function C5(e,o,t){const s=o(e.base.ironBlack),n=o(e.base.steel),[a,c]=po.wall.points,l=Do(po.wall.top),f=.26,u=Math.max(1,Math.round(t1/12)),p=(c[0]-a[0])/t1,m=(c[1]-a[1])/t1,h=Array.from({length:u+1},(z,y)=>{const b=y/u,M=o0(a[0],c[0],b),P=o0(a[1],c[1],b),A=f*.5;return{u:b*t1,g:i0(M,P),left:[M+m*A,P-p*A],right:[M-m*A,P+p*A]}}),r=(z,y,b,M,P,A)=>t.quadUV(bt(z[0],y-.3,z[1]),bt(M[0],P-.3,M[1]),bt(M[0],l,M[1]),bt(z[0],l,z[1]),[b,-.3],[A,-.3],[A,l-P],[b,l-y]);for(let z=0;z<u;z++){const y=h[z],b=h[z+1];r(b.left,b.g,b.u,y.left,y.g,y.u),r(y.right,y.g,y.u,b.right,b.g,b.u)}const d=h[0],i=h[u];r(d.left,d.g,0,d.right,d.g,f),r(i.right,i.g,0,i.left,i.g,f),ze(t,a,c,f+.08,l,l,.09);const g=Math.min(...h.map(z=>z.g))-.3;Oe(o(e.plaster),a,c,f,g,l);const w=zo.ax,x=zo.az,v=-zo.cx,S=-zo.cz;for(const z of[-2.5,-3.25,-4,-4.75,-5.5]){const[y,b]=qe(z,f*.5),P=i0(y,b)+.16,A=.24;v0(t,y+v*.01,b+S*.01,w,x,A+.07,.03,P-.035,P+A+.035),v0(s,y+v*.022,b+S*.022,w,x,A,.024,P,P+A);for(const q of[.33,.67])v0(n,y+v*.034,b+S*.034,w,x,A-.02,.014,P+A*q-.01,P+A*q+.01)}}function L5(e,o,t){const s=o(e.plaster),n=o(e.base.terracotta),a=po.gatehouse.ring,[c,l]=fn(a),f=i0(c,l),u=Qo(a),p=f+po.gatehouse.height;uo(t,t,a,u-.3,p,[],f),ln(s,a,u-.3,p,.14);const m=Oo(jo(a),!0);for(let h=0;h<m.length;h++){const r=m[h],d=m[(h+1)%m.length],i=d[0]-r[0],g=d[1]-r[1],w=Math.hypot(i,g),x=g/w,v=-i/w;v0(n,(r[0]+d[0])*.5+x*.05,(r[1]+d[1])*.5+v*.05,i/w,g/w,w+.16,.16,p-.14,p-.03),ze(t,r,d,.3,p,p,.1)}for(const h of To.windows){const r=a[h.face[0]],d=a[h.face[1]],i=d[0]-r[0],g=d[1]-r[1],w=Math.hypot(i,g),x=i/w,v=g/w;let S=g/w,z=-i/w;const y=o0(r[0],d[0],h.along),b=o0(r[1],d[1],h.along);(y-c)*S+(b-l)*z<0&&(S=-S,z=-z),_5(e,o,y,b,x,v,S,z,f+h.sill,h.width,h.height)}{const h=To.plaque,r=a[h.face[0]],d=a[h.face[1]],i=d[0]-r[0],g=d[1]-r[1],w=Math.hypot(i,g),x=i/w,v=g/w;let S=g/w,z=-i/w;const y=o0(r[0],d[0],h.along),b=o0(r[1],d[1],h.along);(y-c)*S+(b-l)*z<0&&(S=-S,z=-z),rn(e.base.ceramicWhite,e.base.ceramicBlue,o,y,b,x,v,S,z,f+h.y,h.width,h.height)}for(const h of To.wings){const r=h.from,d=h.to,i=i0(r[0],r[1]),g=i0(d[0],d[1]);re(t,r,d,h.thickness,i-.3,i+h.heights[0],g-.3,g+h.heights[1],Math.min(i,g)),ze(t,r,d,h.thickness+.06,i+h.heights[0],g+h.heights[1],.07),Oe(s,r,d,h.thickness,i-.3,i+h.heights[0],g-.3,g+h.heights[1])}{const[h,r]=To.plinth.at,[d,i]=To.plinth.face,g=Math.hypot(d,i)||1,w=d/g,x=i/g,v=-x,S=w,z=i0(h,r),y=To.plinth.width,b=To.plinth.height,M=To.plinth.depth;v0(t,h,r,v,S,y,M,z-.3,z+b,z),v0(s,h,r,v,S,y-.16,M-.16,z-.3,z+b-.06,z),v0(t,h,r,v,S,y+.08,M+.08,z+b,z+b+.06,z),Fs(e,o,"picasso",h+w*(M*.5),r+x*(M*.5),w,x,z+b-.21,1.14,.24,.02,e.base.ceramicWhite,.012)}{const h=To.pillar,[r,d]=[-111.8,-64.1],[i,g]=h.face,w=Math.hypot(i,g)||1,x=i/w,v=g/w,S=-v,z=x,y=i0(r,d)+.22,b=.38,M=1.55;v0(s,r,d,S,z,b,b,y-.5,y+M,y),v0(s,r,d,S,z,b+.07,b+.07,y+M,y+M+.055,y);const P=r+x*(b*.5),A=d+v*(b*.5);rn(e.base.ironBlack,e.base.ceramicWhite,o,P,A,S,z,x,v,y+M*.68,b*.72,.22,.018),rn(e.base.ceramicWhite,e.disabledBlue,o,P,A,S,z,x,v,y+M*.48,b*.66,.13,.018)}{const h=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let G=0;G+1<h.length;G++){const E=h[G],I=h[G+1],T=i0(E[0],E[1]),R=i0(I[0],I[1]),C=T+2.05,D=R+2.05;re(t,E,I,.26,T-.35,C,R-.35,D,Math.min(T,R)),ze(t,E,I,.32,C,D,.07),Oe(s,E,I,.26,T-.35,C,R-.35,D)}const r=To.juanGrisMouth,[d,i]=r.plaque.face,g=-i,w=d,[x,v]=r.plaque.at,S=i0(x,v);Fs(e,o,"juangris",x+d*.13,v+i*.13,d,i,S+r.plaque.y+.14,r.plaque.width,r.plaque.height,.025,e.base.ceramicWhite,.012);const[z,y]=r.planter.at,b=i0(z,y);v0(t,z,y,g,w,r.planter.width,r.planter.depth,b-.25,b+r.planter.height,b),v0(o(e.base.soil),z,y,g,w,r.planter.width-.14,r.planter.depth-.14,b+r.planter.height-.04,b+r.planter.height+.02);const[M,P]=r.cctv.at,A=i0(M,P),q=o(e.base.steel);C0(q,At(M,A-.2,P),At(M,A+r.cctv.poleHeight+.6,P),.025,.022,8),v0(o(e.base.painted),M+d*.1,P+i*.1,g,w,.14,.16,A+r.cctv.poleHeight+.48,A+r.cctv.poleHeight+.6)}{const h=o(e.base.ironBlack),r=o(e.base.glass),d=[-108.34,-73.47],i=.918,g=-.397,w=-.397,x=-.918,v=-w,S=-x,z=(H,Q)=>[d[0]+i*H+w*Q,d[1]+g*H+x*Q],y=z(4,4.4),b=z(30.5,4.4),M=i0(y[0],y[1]),P=i0(b[0],b[1]);re(t,y,b,.26,M-.7,M+1.25,P-.7,P+1.25,Math.min(M,P)),ze(t,y,b,.32,M+1.25,P+1.25,.06),Oe(s,y,b,.26,M-.7,M+1.25,P-.7,P+1.25);const A=z(17.5,11.05),q=i0(A[0],A[1]),G=24,E=8.5,I=7.4;v0(t,A[0],A[1],i,g,G,E,q-1,q+I,q),v0(s,A[0],A[1],i,g,G-.32,E-.32,q-1,q+I-.1,q);const T=z(17.5-G*.5,6.8),R=z(17.5+G*.5,6.8),C=z(17.5-G*.5,15.3),D=z(17.5+G*.5,15.3),_=q+I+.42;for(const[H,Q]of[[T,R],[R,D],[D,C],[C,T]])re(t,H,Q,.3,q+I-.05,_),ze(t,H,Q,.38,_,_,.07);const j=z(25.2,11.4),W=I+1.35;v0(t,j[0],j[1],i,g,7.2,7.6,q+I-.2,q+W,q),v0(t,j[0],j[1],i,g,7.46,7.86,q+W,q+W+.08,q);const F=z(22.6,6.8),O=i0(F[0],F[1]);v0(h,F[0]+v*.03,F[1]+S*.03,i,g,2.35,.08,O-.05,O+2.55),v0(t,F[0]+v*.08,F[1]+S*.08,i,g,2.65,.14,O+2.55,O+2.75),v0(h,F[0]+v*.03,F[1]+S*.03,i,g,1.85,.08,O+3.45,O+5.75),v0(r,F[0]+v*.05,F[1]+S*.05,i,g,1.68,.04,O+3.5,O+5.68),v0(t,F[0]+v*.34,F[1]+S*.34,i,g,2.25,.68,O+3.28,O+3.45);const V=[F[0]-i*1.05+v*.62,F[1]-g*1.05+S*.62],N=[F[0]+i*1.05+v*.62,F[1]+g*1.05+S*.62];C0(h,At(V[0],O+4.42,V[1]),At(N[0],O+4.42,N[1]),.022,.022,6);for(let H=0;H<=6;H++){const Q=H/6,h0=o0(V[0],N[0],Q),b0=o0(V[1],N[1],Q);C0(h,At(h0,O+3.45,b0),At(h0,O+4.42,b0),.012,.012,5)}for(const H of[10.5,16.5]){const Q=z(H,6.8);Sn(e,o,Q[0],Q[1],i,g,v,S,q+4.15,1.25,1.35,.16)}}}function j5(e,o,t){const s=o(e.plaster),n=o(e.binDado),a=o(e.concrete),c=o(e.base.timberGreen),l=o(e.base.ironGreen),f=o(e.base.ironBlack),u=o(e.base.steel),p=o(e.base.lifeRing),m=o(e.base.glass),h=o(e.base.painted),r=Ne.binYard,d=r.front[0],i=r.front[1],g=r.northEnd[1],w=r.southEnd[1],x=r.roadFace[0],v=r.roadFace[1],S=i0((d[0]+i[0])*.5,(d[1]+i[1])*.5),z=S+2.65,y=r.thickness;uo(a,a,[d,i,g,x,v],S-.3,S+.02,[],S);{const[P,A]=qe(-11,-1.6),[q,G]=qe(-3,-1.6);re(f,[P,A],[q,G],.12,S-.02,S+.03)}const M=(P,A,q)=>{const G=Math.hypot(A[0]-P[0],A[1]-P[1])||1;return[P[0]+(A[0]-P[0])*q/G,P[1]+(A[1]-P[1])*q/G]};{const P=Math.hypot(i[0]-d[0],i[1]-d[1]),A=(i[0]-d[0])/P,q=(i[1]-d[1])/P,G=q,E=-A,I=r.doorway.at-r.doorway.width*.5,T=r.doorway.at+r.doorway.width*.5,R=S+r.doorway.height,C=M(d,i,I),D=M(d,i,T);re(t,d,C,y,S-.3,z,S-.3,z,S,t,n),re(t,D,i,y,S-.3,z,S-.3,z,S,t,n),re(t,C,D,y,R,z,R,z,S,t,n),ze(t,d,i,y+.06,z,z,.07),Oe(s,d,C,y,S-.3,z),Oe(s,D,i,y,S-.3,z),Oe(s,C,D,y,R,z);const _=M(d,i,r.doorway.at);v0(f,_[0],_[1],A,q,r.doorway.width,.08,S-.05,R);for(const W of[-1,1]){const F=W*(r.doorway.width*.25);v0(c,_[0]+A*F+G*.03,_[1]+q*F+E*.03,A,q,r.doorway.width*.48,.05,S+.02,R-.02),v0(u,_[0]+A*(W*.08)+G*.065,_[1]+q*(W*.08)+E*.065,A,q,.025,.035,S+.95,S+1.15)}const j=(W,F)=>{const[O,V]=M(d,i,W);return[O+G*(y*.5),V+E*(y*.5),S+F]};{const[W,F,O]=j(5.5,1.93);Fs(e,o,"rubbish",W,F,G,E,O,.72,.92,.026,e.base.steel,.018)}{const[W,F,O]=j(7.6,1.69);Fs(e,o,"moto-p",W,F,G,E,O,.54,.54,.022,e.base.ceramicWhite,.008)}{const[W,F,O]=j(8.9,1.28);v0(p,W+G*.09,F+E*.09,A,q,.37,.18,O-.38,O+.38),v0(m,W+G*.185,F+E*.185,A,q,.16,.02,O+.04,O+.24);const[V,N,H]=j(8.95,2.06);Fs(e,o,"extintor",V,N,G,E,H,.26,.34,.022,e.base.ceramicWhite,.008)}for(const W of[6.3,7.35,8.4]){const[F,O]=M(d,i,W),V=i0(F,O),N=.76,H=.16,Q=F+G*(y*.5),h0=O+E*(y*.5);v0(f,Q+G*.009,h0+E*.009,A,q,N,.02,V+.005,V+H),v0(t,Q+G*.02,h0+E*.02,A,q,N+.16,.032,V+H,V+H+.04);for(const b0 of[-1,1])v0(t,Q+A*(b0*(N*.5+.045))+G*.02,h0+q*(b0*(N*.5+.045))+E*.02,A,q,.09,.032,V-.02,V+H+.04)}{const[W,F,O]=j(3.24,1.97);v0(h,W+G*.06,F+E*.06,A,q,.3,.12,O-.23,O+.23),v0(p,W+G*.115,F+E*.115,A,q,.2,.02,O-.15,O+.15)}{const[W,F]=M(d,i,9.1);v0(t,W+G*(y*.5+.25),F+E*(y*.5+.25),A,q,1,.5,S-.25,S+.45,S),v0(o(e.base.soil),W+G*(y*.5+.25),F+E*(y*.5+.25),A,q,.86,.36,S+.41,S+.46)}}{const P=Math.min(i0(i[0],i[1]),i0(g[0],g[1]));re(t,i,g,y,P-.3,z,P-.3,z,S,t,n),ze(t,i,g,y+.06,z,z,.07),Oe(s,i,g,y,P-.3,z)}{const P=i0(d[0],d[1]),A=i0(w[0],w[1]);re(t,d,w,y,P-.3,z,A-.3,z,S,n,t),ze(t,d,w,y+.06,z,z,.07),Oe(s,d,w,y,P-.3,z,A-.3,z)}{const P=x[0]-g[0],A=x[1]-g[1],q=Math.hypot(P,A),G=P/q,E=A/q,I=-E,T=G,R=[g[0]+I*.16,g[1]+T*.16],C=[x[0]+I*.16,x[1]+T*.16];re(n,R,C,.06,S-.05,Math.min(z,Do(po.wall.top)),S-.05,Math.min(z,Do(po.wall.top)),S,n,n);const[D,_]=qe(-.75,-.2);rn(e.base.ironBlack,e.base.ceramicWhite,o,D,_,G,E,I,T,S+1.45,.7,.68)}{const P=Math.hypot(v[0]-x[0],v[1]-x[1]),A=(v[0]-x[0])/P,q=(v[1]-x[1])/P,G=q,E=-A,I=Math.min(i0(x[0],x[1]),i0(v[0],v[1])),T=r.streetDoor,R=Math.max(.02,T.at-T.width*.5),C=Math.min(P-.02,T.at+T.width*.5),D=M(x,v,R),_=M(x,v,C),j=I+T.height;R>.05&&(re(t,x,D,y,I-.3,z,I-.3,z,S,t,n),Oe(s,x,D,y,I-.3,z)),P-C>.05&&(re(t,_,v,y,I-.3,z,I-.3,z,S,t,n),Oe(s,_,v,y,I-.3,z)),re(t,D,_,y,j,z,j,z,S,t,n),ze(t,x,v,y+.06,z,z,.07),Oe(s,D,_,y,j,z);const W=M(x,v,T.at);v0(f,W[0],W[1],A,q,T.width,.08,I-.05,j),v0(c,W[0]+G*(y*.5+.04),W[1]+E*(y*.5+.04),A,q,T.width+.1,.06,I+.02,j+.02);for(let N=-3;N<=3;N++){const H=N*(T.width/7);v0(l,W[0]+A*H+G*(y*.5+.075),W[1]+q*H+E*(y*.5+.075),A,q,.03,.018,I+.04,j)}const F=[x[0]-A*1.65+G*(y*.5+.09),x[1]-q*1.65+E*(y*.5+.09)],O=[v[0]-A*.35+G*(y*.5+.09),v[1]-q*.35+E*(y*.5+.09)];re(f,F,O,.14,j+.02,j+.14);for(const N of[-.52,.52])v0(u,W[0]+A*N+G*(y*.5+.08),W[1]+q*N+E*(y*.5+.08),A,q,.09,.08,j-.04,j+.09);const V=M(x,v,1.9);v0(h,V[0]+G*(y*.5+.04),V[1]+E*(y*.5+.04),A,q,.14,.08,I+1.15,I+1.38),v0(f,V[0]+G*(y*.5+.07),V[1]+E*(y*.5+.07),A,q,.16,.14,I+2.38,I+2.52)}{const P=d,A=[-41.6,30.35],q=i0(P[0],P[1]),G=i0(A[0],A[1]),E=2.05,I=1.55;re(t,P,A,.24,q-.3,q+E,G-.3,G+I,Math.min(q,G)),ze(t,P,A,.3,q+E,G+I,.07),Oe(s,P,A,.24,q-.3,q+E,G-.3,G+I);const T=A[0]-P[0],R=A[1]-P[1],C=Math.hypot(T,R),D=T/C,_=R/C,j=-_,W=D,F=o(e.base.pot),O=o(e.base.soil),V=o(e.leaf);V.seed=.65;for(let N=0;N<5;N++){const H=.14+N*.18,Q=o0(P[0],A[0],H)+j*.2,h0=o0(P[1],A[1],H)+W*.2,m0=i0(Q,h0)+1.05+N%2*.26;v0(F,Q,h0,D,_,.2,.16,m0-.16,m0-.04),v0(F,Q,h0,D,_,.26,.2,m0-.04,m0+.06),v0(O,Q,h0,D,_,.21,.15,m0+.04,m0+.08),v0(V,Q+j*.02,h0+W*.02,D,_,.24,.18,m0+.07,m0+.24)}}}function B5(e,o,t){const s=o(e.plaster),n=o(e.base.roof),a=o(e.maroonMetal),c=o(e.base.ironBlack),l=o(e.base.ironGreen),f=o(e.greyBin),u=o(e.base.steel),p=o(e.base.timberDark),m=o(e.base.timberBench),h=o(e.base.painted),r=Ne.recess.points,d=Do(Ne.recess.top);for(let i=0;i+1<r.length;i++){const g=r[i],w=r[i+1],x=i0(g[0],g[1]),v=i0(w[0],w[1]);re(t,g,w,Ne.recess.thickness,x-.3,d,v-.3,d,Math.min(x,v)),ze(t,g,w,Ne.recess.thickness+.06,d,d,.07)}{const i=r[0],g=r[1],w=g[0]-i[0],x=g[1]-i[1],v=Math.hypot(w,x),S=w/v,z=x/v,y=z,b=-S,M=[i[0]+S*.65+y*.34,i[1]+z*.65+b*.34],P=[g[0]-S*.75+y*.34,g[1]-z*.75+b*.34],A=i0(M[0],M[1])+.12,q=i0(P[0],P[1])+.12,G=.44;re(t,M,P,.42,A-.3,A+G,q-.3,q+G,Math.min(A,q)),ze(t,M,P,.5,A+G,q+G,.07),Oe(s,M,P,.42,A-.3,A+G,q-.3,q+G);for(const E of[.16,.22]){const I=i[0]+S*.155+y*E,T=i[1]+z*.155+b*E;C0(h,At(I,A-.1,T),At(I,d-.04,T),.02,.02,8)}}{const i=Ne.buildings[0],g=i.ring,w=Do(i.top),x=Qo(g),[v,S]=fn(g),z=i0(v,S)+.12;uo(s,s,g,x-.3,w,[],z);const y=Oo(jo(g),!0),b=y.map(([H,Q])=>{const h0=H-v,b0=Q-S,m0=Math.hypot(h0,b0)||1;return[H+h0/m0*.18,Q+b0/m0*.18]}),M=y.map(([H,Q])=>[o0(H,v,.32),o0(Q,S,.32)]);uo(n,n,b,w-.06,w+.05);for(let H=0;H<b.length;H++){const Q=(H+1)%b.length;n.quad(bt(b[Q][0],w+.05,b[Q][1]),bt(b[H][0],w+.05,b[H][1]),bt(M[H][0],w+.24,M[H][1]),bt(M[Q][0],w+.24,M[Q][1]))}n.horizontal(M,w+.24,!0);const P=g[3],A=g[2],q=A[0]-P[0],G=A[1]-P[1],E=Math.hypot(q,G),I=q/E,T=G/E,R=T,C=-I,D=Math.min(i0(P[0],P[1]),i0(A[0],A[1]))+.12,_=(H,Q,h0,b0)=>{const m0=P[0]+I*H,q0=P[1]+T*H,B0=Math.min(D+h0,w-.16);v0(c,m0+R*.02,q0+C*.02,I,T,Q+.08,.05,D,B0+.04,D),v0(a,m0+R*.036,q0+C*.036,I,T,Q,.04,D+.02,B0,D),b0&&v0(c,m0+R*.058,q0+C*.058,I,T,.03,.02,D+.02,B0),rn(e.base.ironBlack,e.yellowBin,o,m0+I*(Q*.26)+R*.055,q0+T*(Q*.26)+C*.055,I,T,R,C,(D+B0)*.56,.18,.22,.018)};_(1.42,1.78,2.04,!0),_(3.38,.94,1.88,!1);const j=g[0],W=g[1],F=1.15,O=8,V=[.06,.35,.65,.94],N=[];for(const H of V){const Q=[o0(P[0],A[0],H),o0(P[1],A[1],H)],h0=[o0(j[0],W[0],H),o0(j[1],W[1],H)],b0=[];for(let m0=0;m0<=O;m0++){const q0=m0/O,B0=w+.1+Math.sin(q0*Math.PI)*F;b0.push(At(o0(Q[0],h0[0],q0),B0,o0(Q[1],h0[1],q0)))}N.push(b0);for(let m0=0;m0<O;m0++)C0(l,b0[m0],b0[m0+1],.018,.018,6)}for(let H=1;H<O;H++)for(let Q=0;Q+1<N.length;Q++)C0(l,N[Q][H],N[Q+1][H],.01,.01,5)}{const[i,g]=Ne.serviceGate.points,w=Math.min(i0(i[0],i[1]),i0(g[0],g[1]))+.12,x=w+Ne.serviceGate.height,v=g[0]-i[0],S=g[1]-i[1],z=Math.hypot(v,S),y=v/z,b=S/z,M=b,P=-y,A=(i[0]+g[0])*.5,q=(i[1]+g[1])*.5;v0(f,A,q,y,b,z,.08,w-.2,x),v0(c,A+M*.045,q+P*.045,y,b,.035,.025,w,x),v0(u,A+M*.045,q+P*.045,y,b,z+.06,.03,x-.05,x+.02)}{const i=Ne.buildings[1],g=i.ring,w=Do(i.top),x=Qo(g),[v,S]=fn(g),z=i0(v,S)+.12;uo(s,s,g,x-.3,w,[],z);const y=Oo(jo(g),!0);for(let D=0;D<y.length;D++)ze(s,y[D],y[(D+1)%y.length],.24,w,w,.06);const b=g[3],M=g[2],P=M[0]-b[0],A=M[1]-b[1],q=Math.hypot(P,A),G=P/q,E=A/q,I=E,T=-G,R=(b[0]+M[0])*.5,C=(b[1]+M[1])*.5;v0(c,R+I*.02,C+T*.02,G,E,.86,.04,z+.4,w-.25),v0(f,R+I*.036,C+T*.036,G,E,.78,.03,z+.44,w-.29)}{const[i,g]=Ne.slattedGate.points,w=i0(i[0],i[1]),x=i0(g[0],g[1]),v=Ne.slattedGate.height,S=g[0]-i[0],z=g[1]-i[1],y=Math.hypot(S,z),b=S/y,M=z/y,P=M,A=-b;re(p,i,g,.08,w-.3,w+v,x-.3,x+v);const q=4;for(let E=0;E<=q;E++){const I=E/q,T=o0(i[0],g[0],I),R=o0(i[1],g[1],I),C=o0(w,x,I);v0(c,T,R,b,M,.09,.14,C-.3,C+v+.04)}const G=15;for(let E=0;E<G;E++){const I=.12+E/G*(v-.2),T=[i[0]+P*.055,i[1]+A*.055],R=[g[0]+P*.055,g[1]+A*.055];re(m,T,R,.03,w+I,w+I+.09,x+I,x+I+.09)}}}function F5(e,o,t){const s=o(e.plaster),n=o(e.base.roof),a=o(e.base.terracotta),c=o(e.sandstone),l=o(e.concrete),f=o(e.base.ironBlack),u=o(e.base.ironGreen),p=o(e.base.steel),m=o(e.base.glass),h=o(e.base.timberDark),r=o(e.breezeBlock),d=gc.buildings,i=z=>d.find(y=>y.id===z),g=Ne.hotelWing.ring,w=Do(Ne.hotelWing.top),x=Qo(g);uo(t,n,g,x-.35,w,[],x),ln(s,g,x-.35,w,.14);{const z=g[2],y=g[1],b=y[0]-z[0],M=y[1]-z[1],P=Math.hypot(b,M),A=b/P,q=M/P,G=-q,E=A;v0(a,(z[0]+y[0])*.5+G*.08,(z[1]+y[1])*.5+E*.08,A,q,P+.2,.24,w-.14,w+.08);{const C=[z[0]+A*6+G*.14,z[1]+q*6+E*.14],D=[z[0]+A*27+G*.14,z[1]+q*27+E*.14],_=i0(C[0],C[1]),j=i0(D[0],D[1]);re(c,C,D,.26,_-.3,_+.72,j-.3,j+.72,Math.min(_,j)),ze(l,C,D,.32,_+.72,j+.72,.05)}const I=ka.features.find(C=>C.id==="picasso-stone-plinth");if(I){const[C,D]=I.points,_=i0(C[0],C[1]),j=i0(D[0],D[1]);re(c,C,D,.24,_-.3,_+I.height,j-.3,j+I.height,Math.min(_,j)),ze(l,C,D,.3,_+I.height,j+I.height,.05)}{const C=ka.ramp.ring,D=Qo(C),_=D+ka.ramp.rise,j=C[0],W=C[1],F=C[3],O=4;for(let H=0;H<O;H++){const Q=H/O,h0=(H+1)/O,b0=o0(D+.16,_,h0),m0=[o0(j[0],W[0],Q),o0(j[1],W[1],Q)],q0=[o0(j[0],W[0],h0),o0(j[1],W[1],h0)],B0=[o0(F[0],C[2][0],h0),o0(F[1],C[2][1],h0)],F0=[o0(F[0],C[2][0],Q),o0(F[1],C[2][1],Q)];co(l,[bt(m0[0],b0,m0[1]),bt(F0[0],b0,F0[1]),bt(B0[0],b0,B0[1]),bt(q0[0],b0,q0[1])],0,D-.25)}const V=At(j[0],D+.96,j[1]),N=At(W[0],_+.96,W[1]);C0(f,V,N,.02,.02,8),C0(f,At(j[0],D+.52,j[1]),At(W[0],_+.52,W[1]),.014,.014,6);for(let H=0;H<=3;H++){const Q=H/3,h0=o0(j[0],W[0],Q),b0=o0(j[1],W[1],Q),m0=o0(D,_,Q);C0(f,At(h0,m0-.1,b0),At(h0,m0+.96,b0),.018,.018,6)}}const T=E,R=-G;for(const C of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const D=z[0]+A*C,_=z[1]+q*C,j=w-1.06,W=1.65,F=1.1,O=W*.5,V=F*.5;v0(t,D+G*.032,_+E*.032,A,q,W+.14,.06,j+V,j+V+.055),v0(t,D+G*.032,_+E*.032,A,q,W+.14,.06,j-V-.055,j-V);for(const Q of[-1,1])v0(t,D+A*(Q*(O+.035))+G*.032,_+q*(Q*(O+.035))+E*.032,A,q,.07,.06,j-V,j+V);const N=D+G*.024,H=_+E*.024;r.quadUV(bt(N-T*O,j-V,H-R*O),bt(N+T*O,j-V,H+R*O),bt(N+T*O,j+V,H+R*O),bt(N-T*O,j+V,H-R*O),[0,0],[W,0],[W,F],[0,F])}{const _=i0(-18.6,36.2),j=5.25;v0(l,-18.6,36.2,A,q,.34,.34,_-.2,_+.18),C0(u,At(-18.6,_+.14,36.2),At(-18.6,_+1.4,36.2),.07,.056,8),C0(p,At(-18.6,_+1.38,36.2),At(-18.6,_+j,36.2),.054,.038,8);const W=At(-18.6+G*.85,_+j+.24,36.2+E*.85);C0(p,At(-18.6,_+j-.06,36.2),W,.024,.018,6),v0(f,W.x+G*.14,W.z+E*.14,A,q,.22,.36,W.y-.04,W.y+.06),v0(o(e.base.ceramicWhite),W.x+G*.14,W.z+E*.14,A,q,.16,.26,W.y-.06,W.y-.035)}}const v=i("6465301UF1366N_part2");if(v){const z=v.ring,y=Qo(z),b=Do(3.15);uo(t,t,z,y-.35,b,[],y),ln(s,z,y-.35,b,.14);const M=Oo(jo(z),!0),[P,A]=fn(M),q=M.map(([I,T])=>{const R=I-P,C=T-A,D=Math.hypot(R,C)||1;return[I+R/D*.34,T+C/D*.34]});uo(t,l,q,b-.18,b+.06);const G=z[7],E=z[0];C0(p,At(G[0],b+.95,G[1]),At(E[0],b+.95,E[1]),.02,.02,6);for(let I=0;I<=5;I++){const T=I/5,R=o0(G[0],E[0],T),C=o0(G[1],E[1],T);C0(p,At(R,b,C),At(R,b+.95,C),.016,.016,6)}if(M.length>=4){const I=M[2],T=M[3],R=T[0]-I[0],C=T[1]-I[1],D=Math.hypot(R,C)||1,_=R/D,j=C/D,W=C/D,F=-R/D;{const O=o0(I[0],T[0],.35),V=o0(I[1],T[1],.35),N=i0(O,V),H=1.56,Q=2.08;v0(f,O+W*.018,V+F*.018,_,j,H+.08,.036,N-.05,N+Q+.04),v0(p,O+W*.032,V+F*.032,_,j,H,.032,N+.01,N+Q-.01);const h0=11;for(let b0=0;b0<h0;b0++){const m0=o0(-H*.46,H*.46,b0/(h0-1));v0(b0%2===0?o(e.base.painted):p,O+_*m0+W*.052,V+j*m0+F*.052,_,j,.045,.016,N+.03,N+Q-.03)}v0(f,O+W*.058,V+F*.058,_,j,.024,.016,N+.02,N+Q-.02),v0(f,O+_*.08+W*.068,V+j*.08+F*.068,_,j,.035,.03,N+.96,N+1.12)}{const O=o0(I[0],T[0],.78),V=o0(I[1],T[1],.78),N=i0(O,V),H=.72,Q=.86,h0=N+.52;v0(f,O+W*.018,V+F*.018,_,j,H+.05,.034,h0-.025,h0+Q+.025);for(let b0=0;b0<9;b0++){const m0=o0(h0+.05,h0+Q-.05,b0/8);v0(p,O+W*.038,V+F*.038,_,j,H-.02,.022,m0-.018,m0+.018)}}}{const I=zo.ax,T=zo.az;rr(e,o,-10.1,49.2,I,T,1.38,1.04,1.34),rr(e,o,-9.1,50.6,I,T,1.38,1.04,1.34)}}const S=i("6465301UF1366N_part4");if(S){const z=S.ring,y=Qo(z),b=Do(12.8);uo(t,l,z,y-.4,b,[],y),ln(s,z,y-.4,b,.16);const M=Oo(jo(z),!0);for(let R=0;R<M.length;R++){const C=M[R],D=M[(R+1)%M.length];re(t,C,D,.32,b-.05,b+.55),ze(a,C,D,.4,b+.55,b+.55,.08)}const P=(R,C,D,_,j,W)=>{const F=C[0]-R[0],O=C[1]-R[1],V=Math.hypot(F,O),N=F/V,H=O/V,Q=[Do(4.1),Do(6.95),Do(9.8)],h0=(V-1.6)/j;for(const q0 of Q){const B0=(R[0]+C[0])*.5+D*(W*.5),F0=(R[1]+C[1])*.5+_*(W*.5);v0(t,B0,F0,N,H,V-.25,W,q0-.24,q0),v0(l,B0,F0,N,H,V-.4,W-.08,q0-.27,q0-.235);const ct=q0+.09,w0=q0+1.04,nt=R[0]+N*.3+D*(W-.06),lt=R[1]+H*.3+_*(W-.06),E0=C[0]-N*.3+D*(W-.06),x0=C[1]-H*.3+_*(W-.06);C0(p,At(nt,w0,lt),At(E0,w0,x0),.024,.024,6),C0(p,At(nt,ct,lt),At(E0,ct,x0),.016,.016,6);const ht=Math.floor((V-.6)/.28);for(let X0=0;X0<=ht;X0++){const W0=X0/ht,Q0=o0(nt,E0,W0),j0=o0(lt,x0,W0),U=X0%12===0?.02:.01;C0(p,At(Q0,q0,j0),At(Q0,w0,j0),U,U,4)}for(let X0=0;X0<=j;X0++){const W0=.8+X0*h0,Q0=R[0]+N*W0+D*(W*.48),j0=R[1]+H*W0+_*(W*.48);if(v0(t,Q0,j0,N,H,.2,W*.94,q0,q0+2.68),v0(s,Q0,j0,N,H,.05,W*.75,q0+.06,q0+2.55),X0<j){const U=.8+(X0+.5)*h0,X=R[0]+N*U,Z=R[1]+H*U,t0=h0*.74;v0(l,X+D*.018,Z+_*.018,N,H,h0-.22,.035,q0,q0+2.64),v0(f,X+D*.032,Z+_*.032,N,H,t0+.04,.04,q0+.01,q0+2.24),v0(m,X+D*.056,Z+_*.056,N,H,t0-.04,.025,q0+.04,q0+2.19),v0(h,X+D*.072,Z+_*.072,N,H,t0+.06,.055,q0+2.18,q0+2.25),v0(h,X+D*.072,Z+_*.072,N,H,t0+.06,.055,q0,q0+.05);for(const p0 of[-.5,-.16,.16,.5])v0(h,X+N*(p0*t0)+D*.074,Z+H*(p0*t0)+_*.074,N,H,.052,.055,q0+.04,q0+2.2)}}}const b0=(R[0]+C[0])*.5+D*(W*.52),m0=(R[1]+C[1])*.5+_*(W*.52);v0(t,b0,m0,N,H,V-.15,W+.12,b-.26,b),v0(l,b0,m0,N,H,V-.3,W,b-.29,b-.255)},A=[-20.86,10.89],q=[11.55,48.76],G=Math.hypot(q[0]-A[0],q[1]-A[1]);P(A,q,-37.87/G,(q[0]-A[0])/G,11,1.65);const E=[-20,10.16],I=[-9.34,1.2],T=Math.hypot(I[0]-E[0],I[1]-E[1]);P(E,I,(I[1]-E[1])/T,-10.66/T,3,1.35)}}function N5(e,o,t){const s=o(e.plaster),n=o(e.base.terracotta),a=o(e.base.ironBlack),c=o(e.base.steel),l=o(e.base.painted),f=o(e.base.timberDark),u=o(e.base.awning);{const[p,m]=Ms.tower.centre,h=Ms.tower.turn*Math.PI/180,r=Math.cos(h),d=Math.sin(h),i=Do(Ms.tower.top),g=i0(p,m),w=g-.55,x=2.7*.5,v=2.15*.5,S=(T,R,C)=>[p+T*r-R*d,C,m+T*d+R*r],z=[[-1,-1],[1,-1],[1,1],[-1,1]],y=z.map(([T,R])=>S(T*x,R*x,w)),b=z.map(([T,R])=>S(T*v,R*v,i));for(let T=0;T<4;T++){const R=(T+1)%4;t.quadUV(y[R],y[T],b[T],b[R],[0,w-g],[2.7,w-g],[2.42,i-g],[.28,i-g])}t.quad(b[0],b[3],b[2],b[1]),t.quad(y[0],y[1],y[2],y[3]),v0(s,p,m,r,d,1.85,1.85,w,i-.12,g),v0(t,p,m,r,d,2.3,2.3,i-.16,i+.06);const M=i-1.56,P=i-.34,A=((M+P)*.5-w)/(i-w),q=o0(x,v,A),G=[{nx:d,nz:-r,tx:r,tz:d},{nx:r,nz:d,tx:-d,tz:r},{nx:-d,nz:r,tx:-r,tz:-d},{nx:-r,nz:-d,tx:d,tz:-r}];for(const T of G)for(const R of[-.36,0,.36]){const C=p+T.nx*(q+.012)+T.tx*R,D=m+T.nz*(q+.012)+T.tz*R;v0(a,C+T.nx*.008,D+T.nz*.008,T.tx,T.tz,.13,.036,M,P);for(const _ of[-1,1])v0(t,C+T.tx*(_*.088)+T.nx*.032,D+T.tz*(_*.088)+T.nz*.032,T.tx,T.tz,.048,.075,M-.04,P+.04);v0(t,C+T.nx*.034,D+T.nz*.034,T.tx,T.tz,.224,.078,P,P+.05),v0(t,C+T.nx*.034,D+T.nz*.034,T.tx,T.tz,.224,.078,M-.05,M)}const E=i+2.85;v0(c,p,m,r,d,.24,.24,i+.04,i+.12),C0(c,At(p,i+.06,m),At(p,E,m),.032,.018,8);const I=(T,R,C,D,_)=>{const j=-C,W=R;C0(c,At(p-R*D*.4,T,m-C*D*.4),At(p+R*D*.6,T,m+C*D*.6),.014,.012,6);for(let F=0;F<_;F++){const O=F/(_-1),V=p+R*o0(-D*.38,D*.56,O),N=m+C*o0(-D*.38,D*.56,O),H=o0(.44,.19,O);C0(c,At(V-j*H,T,N-W*H),At(V+j*H,T,N+W*H),.009,.009,5)}};I(i+1.88,r,d,1.35,6),I(i+2.58,-d,r,1.05,5)}{const p=f1.ninetyMiles,m=p.ring,h=Do(p.top),r=Qo(m);uo(t,t,m,r-.55,h,[],r),ln(s,m,r-.55,h,.14);const d=Oo(jo(m),!0);for(let T=0;T<d.length;T++){const R=d[T],C=d[(T+1)%d.length];ze(t,R,C,.28,h,h,.08)}const i=m[0],g=m[1],w=g[0]-i[0],x=g[1]-i[1],v=Math.hypot(w,x),S=w/v,z=x/v,[y,b]=fn(m);let M=x/v,P=-w/v;((i[0]+g[0])*.5-y)*M+((i[1]+g[1])*.5-b)*P<0&&(M=-M,P=-P);const A=f1.sign,q=i[0]+S*A.along,G=i[1]+z*A.along;Fs(e,o,"90miles",q,G,M,P,h-A.below-A.height*.5,A.width,A.height,.032,e.base.ironBlack,.02);const E=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],I=[2.45,2.2,2];for(let T=0;T+1<E.length;T++){const R=E[T],C=E[T+1],D=i0(R[0],R[1]),_=i0(C[0],C[1]),j=I[T];re(t,R,C,.26,D-.55,D+j,_-.55,_+j,Math.min(D,_)),ze(t,R,C,.32,D+j,_+j,.07),Oe(s,R,C,.26,D-.55,D+j,_-.55,_+j);const W=C[0]-R[0],F=C[1]-R[1],O=Math.hypot(W,F),V=W/O,N=F/O,H=N,Q=-V,h0=(R[0]+C[0])*.5,b0=(R[1]+C[1])*.5,m0=(D+_)*.5;if(T===0){v0(a,h0+H*.132,b0+Q*.132,V,N,1.42,.045,m0-.08,m0+2.1);for(const lt of[-1,1])v0(l,h0+V*(lt*.33)+H*.15,b0+N*(lt*.33)+Q*.15,V,N,.62,.036,m0-.02,m0+2.04);v0(t,h0+H*.165,b0+Q*.165,V,N,1.56,.075,m0+2.1,m0+2.2);const q0=1.45,B0=.98,F0=[h0-V*q0+H*.14,b0-N*q0+Q*.14],ct=[h0+V*q0+H*.14,b0+N*q0+Q*.14],w0=[ct[0]+H*B0,ct[1]+Q*B0],nt=[F0[0]+H*B0,F0[1]+Q*B0];co(u,[bt(F0[0],m0+2.38,F0[1]),bt(ct[0],m0+2.38,ct[1]),bt(w0[0],m0+2.04,w0[1]),bt(nt[0],m0+2.04,nt[1])],.055),re(u,nt,w0,.035,m0+1.88,m0+2.04),C0(a,At(nt[0],m0+2,nt[1]),At(w0[0],m0+2,w0[1]),.018,.018,6);for(const[lt,E0]of[[F0,nt],[ct,w0]])C0(a,At(lt[0],m0+2.06,lt[1]),At(E0[0],m0+2,E0[1]),.014,.014,6),C0(a,At(lt[0],m0+1.72,lt[1]),At(E0[0],m0+2,E0[1]),.012,.012,6)}else T===1&&(v0(a,h0+H*.132,b0+Q*.132,V,N,1.08,.05,m0-.08,m0+1.92),v0(f,h0+H*.15,b0+Q*.15,V,N,.98,.04,m0-.02,m0+1.88))}}{const p=f1.gardenWall,m=p.points;for(let h=0;h+1<m.length;h++){const r=m[h],d=m[h+1],i=i0(r[0],r[1]),g=i0(d[0],d[1]);re(t,r,d,p.thickness,i-.45,i+p.height,g-.45,g+p.height,Math.min(i,g)),ze(t,r,d,p.thickness+.06,i+p.height,g+p.height,.07),Oe(s,r,d,p.thickness,i-.45,i+p.height,g-.45,g+p.height)}for(const h of[m[0],m[m.length-1]]){const r=i0(h[0],h[1]);v0(t,h[0],h[1],1,0,.34,.34,r-.45,r+p.height+.12,r),v0(n,h[0],h[1],1,0,.4,.4,r+p.height+.12,r+p.height+.18)}}}function V5(e,o,t){const s=o(e.plaster),n=o(e.base.terracotta),a=o(e.concrete),c=o(e.sandstone),l=o(e.base.ironGreen),f=o(e.base.ironBlack),u=o(e.base.painted);{const m=Ms.eastTerrace,h=m.ring,r=[h[2],h[1],h[0]];for(let D=0;D+1<r.length;D++){const _=r[D],j=r[D+1],W=Math.hypot(j[0]-_[0],j[1]-_[1]),F=Math.max(1,Math.round(W/5));for(let O=0;O<F;O++){const V=[o0(_[0],j[0],O/F),o0(_[1],j[1],O/F)],N=[o0(_[0],j[0],(O+1)/F),o0(_[1],j[1],(O+1)/F)],H=i0(V[0],V[1]),Q=i0(N[0],N[1]);re(t,V,N,m.wallThickness,H-.35,H+m.wallHeight,Q-.35,Q+m.wallHeight,Math.min(H,Q)),ze(n,V,N,m.wallThickness+.08,H+m.wallHeight,Q+m.wallHeight,.07),Oe(s,V,N,m.wallThickness,H-.35,H+m.wallHeight,Q-.35,Q+m.wallHeight)}}const d=Qo(h);uo(a,a,h,d-.3,d+.14);const i=gc.buildings.find(D=>D.id==="6465801UF1366N_part3"),g=h[3],w=h[4],v=(i0(g[0],g[1])+i0(w[0],w[1]))*.5+3.6;if(i){const D=Qo(i.ring);uo(t,t,i.ring,D-.35,v,[],D),ln(s,i.ring,D-.35,v,.14)}const S=w[0]-g[0],z=w[1]-g[1],y=Math.hypot(S,z),b=S/y,M=z/y,P=-M,A=b,q=1.8,G=.2,E=[g[0]-b*.2,g[1]-M*.2],I=[w[0]+b*.2,w[1]+M*.2],T=[I[0]+P*q,I[1]+A*q],R=[E[0]+P*q,E[1]+A*q];co(s,[bt(E[0],v,E[1]),bt(R[0],v,R[1]),bt(T[0],v,T[1]),bt(I[0],v,I[1])],G);const C=v-G;for(let D=.9;D<=y-.5;D+=2.6){const _=[g[0]+b*D-P*.08,g[1]+M*D-A*.08],j=[g[0]+b*D+P*(q-.14),g[1]+M*D+A*(q-.14)];re(s,_,j,.22,C-.34,C+.02,C-.22,C+.02)}}const p=Zo(34.65,-2.78);{const m=Za.points,h=[m[0],m[1],p],r=Za.thickness,d=(i,g,w,x,v,S,z)=>{const y=i0(i[0],i[1])+.12,b=i[0]+x*(r*.5),M=i[1]+v*(r*.5);v0(f,b+x*.012,M+v*.012,g,w,S+.08,.03,y-.04,y+z+.04),v0(t,b+x*.04,M+v*.04,g,w,S+.22,.075,y+z+.03,y+z+.13);for(const P of[-1,1]){v0(t,b+g*(P*(S*.5+.065))+x*.038,M+w*(P*(S*.5+.065))+v*.038,g,w,.09,.07,y-.04,y+z+.06);const A=b+g*(P*S*.25)+x*.025,q=M+w*(P*S*.25)+v*.025;v0(u,A,q,g,w,S*.47,.035,y,y+z);for(const[G,E]of[[.14,z*.44],[z*.52,z-.14]])v0(f,A+x*.018,q+v*.018,g,w,S*.34,.012,y+G,y+E),v0(u,A+x*.022,q+v*.022,g,w,S*.3,.014,y+G+.025,y+E-.025)}v0(f,b+x*.044,M+v*.044,g,w,.018,.012,y,y+z)};for(let i=0;i+1<h.length;i++){const g=h[i],w=h[i+1],x=w[0]-g[0],v=w[1]-g[1],S=Math.hypot(x,v),z=x/S,y=v/S,b=y,M=-z,P=Math.max(2,Math.round(S/4.2));for(let A=0;A<P;A++){const q=[o0(g[0],w[0],A/P),o0(g[1],w[1],A/P)],G=[o0(g[0],w[0],(A+1)/P),o0(g[1],w[1],(A+1)/P)],E=i0((q[0]+G[0])*.5,(q[1]+G[1])*.5),I=i===1&&A===P-1?2.38:i===1?2.22:2.12,T=E+I,R=Math.min(i0(q[0],q[1]),i0(G[0],G[1]));re(t,q,G,r,R-.45,T,R-.45,T,R),ze(t,q,G,r+.08,T,T,.08),Oe(s,q,G,r,R-.45,T);const C=i0(q[0],q[1]);v0(t,q[0]+b*.09,q[1]+M*.09,z,y,.38,r+.2,C-.45,T+.1,C),v0(t,q[0]+b*.09,q[1]+M*.09,z,y,.44,r+.26,T+.1,T+.16)}if(i===h.length-2){const A=i0(w[0],w[1]),q=2.46;v0(t,w[0]+b*.08,w[1]+M*.08,z,y,.46,r+.24,A-.45,A+q,A),v0(t,w[0]+b*.08,w[1]+M*.08,z,y,.52,r+.3,A+q,A+q+.08,A);const G=[w[0]-b*4.2,w[1]-M*4.2],E=i0(G[0],G[1]);re(t,w,G,.28,A-.45,A+2.25,E-.45,E+2.25,Math.min(A,E)),ze(t,w,G,.34,A+2.25,E+2.25,.07),Oe(s,w,G,.28,A-.45,A+2.25,E-.45,E+2.25)}i===1&&(d([o0(g[0],w[0],.72),o0(g[1],w[1],.72)],z,y,b,M,1.62,1.98),d([o0(g[0],w[0],.28),o0(g[1],w[1],.28)],z,y,b,M,1.5,1.88))}}{const m=Zo(35.65,-2.92),h=[p,m,[23.2,98.8],[18.5,99.6],[11.5,102]],r=.78,d=1.38;for(let i=0;i+1<h.length;i++){const g=h[i],w=h[i+1],x=i0(g[0],g[1]),v=i0(w[0],w[1]),S=Math.min(x,v);re(c,g,w,.34,x-.4,x+r,v-.4,v+r,S),ze(a,g,w,.4,x+r,v+r,.06);const z=Math.hypot(w[0]-g[0],w[1]-g[1]),y=x+r+.06+d,b=v+r+.06+d,M=x+r+.14,P=v+r+.14;C0(l,At(g[0],y,g[1]),At(w[0],b,w[1]),.022,.022,6),C0(l,At(g[0],M,g[1]),At(w[0],P,w[1]),.018,.018,6);const A=Math.max(1,Math.round(z/2.2));for(let G=0;G<=A;G++){const E=G/A,I=o0(g[0],w[0],E),T=o0(g[1],w[1],E),R=o0(x+r+.04,v+r+.04,E),C=o0(y+.04,b+.04,E);v0(l,I,T,1,0,.055,.055,R,C)}const q=Math.max(2,Math.floor(z/.15));for(let G=1;G<q;G++){const E=G/q,I=o0(g[0],w[0],E),T=o0(g[1],w[1],E),R=o0(M,P,E),C=o0(y,b,E);C0(l,At(I,R,T),At(I,C,T),.01,.01,4)}}}}function U5(e,o,t){const s=o(e.plaster),n=o(e.base.roof),a=o(e.base.terracotta),c=o(e.concrete),l=o(e.greyBin),f=o(e.base.glass),u=o(e.base.timberDark),p=o(e.base.timber),m=o(e.azulejo),h=o(e.base.ironBlack),r=o(e.base.ironGreen),d=o(e.base.steel),i=o(e.base.lawn),g=gc.buildings;for(const w of g){if(!w.floors||w.floors<=0||!w.ring||w.ring.length<3||T5.has(w.id)||I5.has(w.id))continue;const x=jo(w.ring);if(x.length<3||Math.abs(fo(x))<1)continue;const[v,S,z,y]=zc(x),[b,M]=fn(x),P=b>=-118&&z>=-118,A=b>=-136&&M<=-25;if(!P&&!A||v>44||y<-85||S>106)continue;const q=Qo(x),G=i0(b,M),E=w.floors>=5,I=w.id==="6364501UF1366S_part5",T=w.id==="6365201UF1366N_part2",R=w.id==="6265501UF1366N_part4",C=w.id==="6265501UF1366N_part5",D=E?Ve(w.floors,5,11)*3.05:R?3.45:w.floors===1?3.25:6.15,_=G+D,j=I||R||C,W=R||C||I||T||E,F=W?t:s;if(uo(F,E?c:j?F:n,x,q-.45,_,w.holes??[],q),W&&ln(s,x,q-.45,_,.14),E){const O=Oo(x,!0);for(let V=0;V<O.length;V++){const N=O[V],H=O[(V+1)%O.length];re(t,N,H,.34,_-.05,_+.7),ze(t,N,H,.4,_+.7,_+.7,.07);const Q=H[0]-N[0],h0=H[1]-N[1],b0=Math.hypot(Q,h0);if(b0<4.5)continue;const m0=Q/b0,q0=h0/b0,B0=h0/b0,F0=-Q/b0,ct=Math.min(w.floors,10),w0=1.25,nt=Math.max(2,Math.floor((b0-1.2)/3.8)),lt=(b0-1.2)/nt;for(let E0=1;E0<ct;E0++){const x0=G+E0*3.05;v0(t,(N[0]+H[0])*.5+B0*(w0*.5),(N[1]+H[1])*.5+F0*(w0*.5),m0,q0,b0-.5,w0,x0-.2,x0+.04),v0(c,(N[0]+H[0])*.5+B0*(w0*.5),(N[1]+H[1])*.5+F0*(w0*.5),m0,q0,b0-.65,w0-.08,x0-.23,x0-.195);const ht=N[0]+m0*.45+B0*(w0-.06),X0=N[1]+q0*.45+F0*(w0-.06),W0=H[0]-m0*.45+B0*(w0-.06),Q0=H[1]-q0*.45+F0*(w0-.06);C0(d,At(ht,x0+1.04,X0),At(W0,x0+1.04,Q0),.022,.022,5),C0(d,At(ht,x0+.12,X0),At(W0,x0+.12,Q0),.015,.015,5);const j0=Math.max(4,Math.floor((b0-.9)/.55));for(let U=0;U<=j0;U++){const X=U/j0,Z=o0(ht,W0,X),t0=o0(X0,Q0,X);C0(d,At(Z,x0+.04,t0),At(Z,x0+1.04,t0),.011,.011,4)}for(let U=0;U<=nt;U++){const X=.6+U*lt;if(v0(t,N[0]+m0*X+B0*(w0*.48),N[1]+q0*X+F0*(w0*.48),m0,q0,.18,w0*.92,x0+.04,x0+2.86),U<nt){const Z=.6+(U+.5)*lt,t0=N[0]+m0*Z,p0=N[1]+q0*Z,Y=lt*.72;v0(c,t0+B0*.016,p0+F0*.016,m0,q0,lt-.2,.032,x0+.04,x0+2.8),v0(h,t0+B0*.03,p0+F0*.03,m0,q0,Y,.036,x0+.06,x0+2.26),v0(f,t0+B0*.052,p0+F0*.052,m0,q0,Y-.08,.024,x0+.1,x0+2.22),v0(u,t0+B0*.066,p0+F0*.066,m0,q0,Y+.04,.045,x0+2.2,x0+2.27);for(const f0 of[-.5,0,.5])v0(u,t0+m0*(f0*Y)+B0*.066,p0+q0*(f0*Y)+F0*.066,m0,q0,.05,.045,x0+.08,x0+2.22)}}}}}else{const O=Oo(x,!0);if(j)for(let V=0;V<O.length;V++){const N=O[V],H=O[(V+1)%O.length];re(t,N,H,.28,_-.05,_+.34),ze(t,N,H,.34,_+.34,_+.34,.07)}else q5(n,a,x,_,w.holes??[]);for(let V=0;V<O.length;V++){if(I&&(V===4||V===8||V===19)||T&&(V===0||V===6)||R||C)continue;const N=O[V],H=O[(V+1)%O.length],Q=H[0]-N[0],h0=H[1]-N[1],b0=Math.hypot(Q,h0);if(b0<3.6)continue;const m0=(N[0]+H[0])*.5,q0=(N[1]+H[1])*.5;if(m0<-122||m0>34||q0<-75||q0>92)continue;const B0=Q/b0,F0=h0/b0,ct=h0/b0,w0=-Q/b0,nt=i0(m0,q0),lt=Math.min(3,Math.max(1,Math.floor((b0-1.2)/3.4)));for(let E0=0;E0<lt;E0++){const x0=(E0+.5)/lt,ht=o0(N[0],H[0],x0),X0=o0(N[1],H[1],x0),W0=i0(ht,X0);ar(e,o,ht,X0,B0,F0,ct,w0,W0+1.05,1.05,1.2,!0),w.floors>=2&&ar(e,o,ht,X0,B0,F0,ct,w0,W0+3.95,1.05,1.2,!0)}b0>5&&V===0&&rn(e.base.timberDark,e.base.ceramicWhite,o,N[0]+B0*.75,N[1]+F0*.75,B0,F0,ct,w0,nt+1.55,.24,.18,.025)}if(R){const V=O[0],N=O[1],H=N[0]-V[0],Q=N[1]-V[1],h0=Math.hypot(H,Q)||1,b0=H/h0,m0=Q/h0,q0=Q/h0,B0=-H/h0;{const F0=o0(V[0],N[0],.84),ct=o0(V[1],N[1],.84),w0=i0(F0,ct),nt=1.02,lt=2.08;v0(h,F0+q0*.02,ct+B0*.02,b0,m0,nt+.08,.04,w0-.05,w0+lt+.04),v0(p,F0+q0*.036,ct+B0*.036,b0,m0,nt,.04,w0,w0+lt);for(const E0 of[-.46,0,.46])v0(u,F0+b0*(E0*nt)+q0*.056,ct+m0*(E0*nt)+B0*.056,b0,m0,.045,.018,w0+.02,w0+lt-.02);v0(d,F0-b0*.36+q0*.068,ct-m0*.36+B0*.068,b0,m0,.03,.035,w0+.98,w0+1.12),rn(e.base.ironBlack,e.base.ceramicWhite,o,F0-b0*.72,ct-m0*.72,b0,m0,q0,B0,w0+1.56,.22,.16,.02),v0(h,F0-b0*.72+q0*.08,ct-m0*.72+B0*.08,b0,m0,.14,.14,w0+1.78,w0+2.04)}{const F0=o0(V[0],N[0],.48),ct=o0(V[1],N[1],.48);Sn(e,o,F0,ct,b0,m0,q0,B0,i0(F0,ct)+1.02,1.56,1.16,.16);const w0=o0(V[0],N[0],.16),nt=o0(V[1],N[1],.16);Sn(e,o,w0,nt,b0,m0,q0,B0,i0(w0,nt)+1.04,.9,1.08,.24)}{const F0=o0(V[0],N[0],.52)-q0*1.4,ct=o0(V[1],N[1],.52)-B0*1.4,w0=2.45;v0(t,F0,ct,b0,m0,3.6,3.2,_-.1,_+w0,G),v0(s,F0,ct,b0,m0,3.3,2.9,_-.1,_+w0-.08,G),v0(t,F0,ct,b0,m0,3.74,3.34,_+w0,_+w0+.07,G),Sn(e,o,F0+q0*1.6,ct+B0*1.6,b0,m0,q0,B0,_+.72,.78,1.02,.32)}if(O.length>=8){const F0=O[7],ct=O[0],w0=ct[0]-F0[0],nt=ct[1]-F0[1],lt=Math.hypot(w0,nt)||1,E0=w0/lt,x0=nt/lt,ht=nt/lt,X0=-w0/lt,W0=(F0[0]+ct[0])*.5,Q0=(F0[1]+ct[1])*.5;Sn(e,o,W0,Q0,E0,x0,ht,X0,i0(W0,Q0)+1.05,1.15,1.12,.22)}}if(C)for(let V=0;V<O.length;V++){const N=O[V],H=O[(V+1)%O.length],Q=H[0]-N[0],h0=H[1]-N[1],b0=Math.hypot(Q,h0);if(b0<3)continue;const m0=Q/b0,q0=h0/b0,B0=h0/b0,F0=-Q/b0;if(B0<.25&&F0>-.25)continue;const ct=(N[0]+H[0])*.5,w0=(N[1]+H[1])*.5,nt=i0(ct,w0);Sn(e,o,ct,w0,m0,q0,B0,F0,nt+3.85,1.05,1.18,.24)}if(T){const V=an.southGableWall,[N,H]=V.wallStart,[Q,h0]=V.wallEnd,b0=Q-N,m0=h0-H,q0=Math.hypot(b0,m0)||1,B0=b0/q0,F0=m0/q0,ct=m0/q0,w0=-b0/q0,nt=-ct,lt=-w0,E0=o(e.base.painted),x0=V.window,ht=o0(N,Q,x0.t),X0=o0(H,h0,x0.t),W0=i0(ht,X0),Q0=x0.width*.5,j0=W0+x0.sillHeight,U=W0+x0.springHeight,X=x0.archTopHeight-x0.springHeight,Z=10;for(let Y=0;Y<Z;Y++){const f0=-Q0+x0.width*Y/Z,y0=-Q0+x0.width*(Y+1)/Z,g0=(f0+y0)*.5,M0=y0-f0+.004,k0=g0/Q0,$0=U+X*Math.sqrt(Math.max(0,1-k0*k0));v0(f,ht+B0*g0+ct*.015,X0+F0*g0+w0*.015,B0,F0,M0,.03,j0+.01,$0);const L0=Q0+.07,rt=g0/L0,st=U+(X+.08)*Math.sqrt(Math.max(0,1-rt*rt));v0(t,ht+B0*g0+ct*.025,X0+F0*g0+w0*.025,B0,F0,M0+.012,.05,$0,st)}v0(t,ht+ct*.045,X0+w0*.045,B0,F0,x0.width+.14,.09,j0-.05,j0+.01);const t0=x0.grilleDepth,p0=U+.04;for(let Y=0;Y<x0.verticalBars;Y++){const f0=o0(-Q0,Q0,Y/(x0.verticalBars-1)),y0=ht+B0*f0+ct*t0,g0=X0+F0*f0+w0*t0;C0(h,At(y0,j0+.01,g0),At(y0,p0,g0),.01,.01,6)}for(let Y=0;Y<x0.horizontalBars;Y++){const f0=o0(j0+.06,p0-.06,Y/(x0.horizontalBars-1));C0(h,At(ht-B0*(Q0+.015)+ct*t0,f0,X0-F0*(Q0+.015)+w0*t0),At(ht+B0*(Q0+.015)+ct*t0,f0,X0+F0*(Q0+.015)+w0*t0),.011,.011,6)}for(const Y of[-1,1])for(const f0 of[j0+.12,p0-.1]){const y0=ht+B0*(Y*Q0),g0=X0+F0*(Y*Q0);C0(h,At(y0,f0,g0),At(y0+ct*t0,f0,g0+w0*t0),.009,.009,5)}{const Y=o0(N,Q,.91),f0=o0(H,h0,.91),y0=i0(Y,f0),g0=y0+.44,M0=y0+1.04;v0(E0,Y+ct*.011,f0+w0*.011,B0,F0,.44,.022,g0-.01,M0+.01),v0(h,Y+ct*.014,f0+w0*.014,B0,F0,.38,.024,g0+.025,M0-.025),v0(E0,Y+ct*.018,f0+w0*.018,B0,F0,.35,.028,g0+.038,M0-.038),v0(d,Y-B0*.12+ct*.033,f0-F0*.12+w0*.033,B0,F0,.03,.01,(g0+M0)*.5-.028,(g0+M0)*.5+.028)}{const Y=V.downpipe,f0=o0(N,Q,Y.t)+ct*Y.offsetFromWall,y0=o0(H,h0,Y.t)+w0*Y.offsetFromWall,g0=i0(f0,y0);C0(E0,At(f0,g0+Y.bottomHeight,y0),At(f0,g0+Y.topHeight,y0),Y.radius,Y.radius,10),C0(E0,At(f0,g0+Y.topHeight-.1,y0),At(f0,g0+Y.topHeight+.02,y0),Y.radius*1.15,Y.radius*1.55,10);for(const M0 of[.14,.52,.88]){const k0=g0+o0(Y.bottomHeight,Y.topHeight,M0);C0(E0,At(f0,k0-.015,y0),At(f0,k0+.015,y0),Y.radius*1.18,Y.radius*1.18,10)}}for(let f0=0;f0<6;f0++){const y0=[o0(N,Q,f0/6)+ct*.015,o0(H,h0,f0/6)+w0*.015],g0=[o0(N,Q,(f0+1)/6)+ct*.015,o0(H,h0,(f0+1)/6)+w0*.015],M0=i0(y0[0],y0[1]),k0=i0(g0[0],g0[1]);re(l,y0,g0,.03,M0-.06,M0+.14,k0-.06,k0+.14,Math.min(M0,k0))}{const Y=[N+nt*.14,H+lt*.14],f0=[Q+nt*.14,h0+lt*.14];ze(t,Y,f0,.34,_+.06,_+.06,.14);const y0=Math.floor((q0-.6)/.22);for(let g0=0;g0<=y0;g0++){const M0=.04+.92*(g0/Math.max(1,y0)),k0=o0(N,Q,M0),$0=o0(H,h0,M0);C0(a,At(k0+nt*.24,_+.14,$0+lt*.24),At(k0+nt*.95,_+.34,$0+lt*.95),.085,.08,6)}}{const Y=o0(N,Q,.56)+nt*1.15,f0=o0(H,h0,.56)+lt*1.15,y0=_-.05,g0=_+1.08;v0(t,Y,f0,B0,F0,1.18,.64,y0,g0,G),v0(s,Y,f0,B0,F0,.9,.36,y0,g0-.08,G),v0(t,Y,f0,B0,F0,1.24,.7,g0-.08,g0+.04,G);const M0=g0+.04,k0=M0+.36,$0=.44,L0=.52;v0(h,Y,f0,B0,F0,$0*.62,L0*.78,M0,M0+.22);const rt=6;for(let st=0;st<rt;st++){const N0=st/rt,tt=(st+1)/rt,wt=(N0+tt)*.5,xt=$0*(1-wt*.85),Vt=o0(M0,k0,N0),kt=o0(M0,k0,tt)+.015;for(const Y0 of[-1,1]){const ot=Y0*(xt*.5);v0(a,Y+B0*ot,f0+F0*ot,B0,F0,.075,L0,Vt,kt)}}C0(a,At(Y-nt*(L0*.52),k0+.02,f0-lt*(L0*.52)),At(Y+nt*(L0*.52),k0+.02,f0+lt*(L0*.52)),.055,.055,6)}{const Y=ne(136.15,-1.9),f0=ne(139.55,-1.9),y0=ne(136.15,-4.1),g0=ne(139.55,-4.1),M0=.44,k0=i0(Y[0],Y[1]),$0=i0(f0[0],f0[1]),L0=i0(y0[0],y0[1]);re(t,Y,f0,.28,k0-.35,k0+M0,$0-.35,$0+M0,Math.min(k0,$0)),ze(t,Y,f0,.34,k0+M0,$0+M0,.055),Oe(s,Y,f0,.28,k0-.35,k0+M0,$0-.35,$0+M0),re(t,Y,y0,.28,k0-.35,k0+M0,L0-.35,L0+M0,Math.min(k0,L0)),ze(t,Y,y0,.34,k0+M0,L0+M0,.055),Oe(s,Y,y0,.28,k0-.35,k0+M0,L0-.35,L0+M0);const rt=Math.min(k0,$0,L0)+M0-.04;uo(i,i,[Y,f0,g0,y0],rt-.35,rt);const[st,N0]=an.junctionLantern.at,tt=i0(st,N0);v0(t,st,N0,B0,F0,.54,.54,tt-.3,tt+M0+.02,tt),v0(r,st,N0,B0,F0,.28,.28,tt+M0+.01,tt+M0+.06);for(const wt of[-.1,.1])for(const xt of[-.1,.1]){const Vt=st+B0*wt-F0*xt,kt=N0+F0*wt+B0*xt;C0(d,At(Vt,tt+M0+.05,kt),At(Vt,tt+M0+.085,kt),.013,.013,6)}}}}}{const w=[-62.95,53.61],x=[-49.77,45.71],v=x[0]-w[0],S=x[1]-w[1],z=Math.hypot(v,S),y=v/z,b=S/z,M=b,P=-y,A=o0(w[0],x[0],.72),q=o0(w[1],x[1],.72),G=i0(A,q),E=2.6,I=.55,T=G+2.05,R=.98;for(const w0 of[-1,1]){const nt=A+y*(w0*(R+.24))+M*(I*.5),lt=q+b*(w0*(R+.24))+P*(I*.5);v0(t,nt,lt,y,b,.48,I,G-.3,G+3.2,G)}const C=10;for(let w0=0;w0<C;w0++){const nt=o0(-R,R,w0/C),lt=o0(-R,R,(w0+1)/C),E0=(nt+lt)*.5,x0=T+Math.sqrt(Math.max(0,R*R-E0*E0));v0(t,A+y*E0+M*(I*.5),q+b*E0+P*(I*.5),y,b,lt-nt+.02,I,x0,G+3.2,G)}v0(t,A+M*(I*.52),q+P*(I*.52),y,b,E+.14,I+.1,G+3.18,G+3.3,G),v0(f,A+M*.06,q+P*.06,y,b,1.72,.05,G+.04,G+2.38),v0(u,A+M*.09,q+P*.09,y,b,.07,.06,G+.04,G+2.38),v0(u,A+M*.09,q+P*.09,y,b,1.8,.06,G+2.36,G+2.44);for(const w0 of[-1,1])v0(u,A+y*(w0*.88)+M*.09,q+b*(w0*.88)+P*.09,y,b,.07,.06,G+.04,G+2.38);Fs(e,o,"comunidad",A+M*I,q+P*I,M,P,G+2.94,2.3,.56,.026,e.base.timberDark,.02);const D=o0(w[0],x[0],.48),_=o0(w[1],x[1],.48),j=i0(D,_);Fs(e,o,"oficinas-board",D,_,M,P,j+2.15,1.35,.92,.032,e.base.timberDark,.035);for(const[w0,nt,lt,E0]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const x0=o0(w[0],x[0],w0),ht=o0(w[1],x[1],w0),X0=i0(x0,ht);v0(f,x0+M*.03,ht+P*.03,y,b,nt-.14,.04,X0+lt+.06,X0+E0-.06),v0(u,x0+M*.05,ht+P*.05,y,b,nt,.06,X0+E0-.08,X0+E0),v0(u,x0+M*.05,ht+P*.05,y,b,nt,.06,X0+lt,X0+lt+.08);for(const W0 of[-1,1])v0(u,x0+y*(W0*(nt*.5-.04))+M*.05,ht+b*(W0*(nt*.5-.04))+P*.05,y,b,.08,.06,X0+lt,X0+E0);v0(t,x0+M*.16,ht+P*.16,y,b,nt+.36,.26,X0+E0+.04,X0+E0+.16,X0)}const W=[-49.37,46.04],F=[-45.29,43.53],O=F[0]-W[0],V=F[1]-W[1],N=Math.hypot(O,V),H=O/N,Q=V/N,h0=Q,b0=-H,m0=o0(W[0],F[0],.5),q0=o0(W[1],F[1],.5),B0=i0(m0,q0);v0(f,m0+h0*.04,q0+b0*.04,H,Q,1.45,.05,B0+.05,B0+2.25),v0(u,m0+h0*.06,q0+b0*.06,H,Q,1.55,.06,B0+2.22,B0+2.3),v0(u,m0+h0*.06,q0+b0*.06,H,Q,.07,.06,B0+.05,B0+2.25);const F0=-47.6,ct=35.8;R5(e,o,F0,ct,-.45,-.89,i0(F0,ct)+.04)}{const w=ms.frame.origin,x=ms.frame.toward,v=Jt(w,[x[0]-w[0],x[1]-w[1]]),S=(E,I)=>n0(v,E,-I),z=v.ax,y=v.az,b=.62,M=1.05,P=ms.wall.thickness,A=ms.wall.pierWidth,q=(E,I)=>{const[T,R]=S(E,I),C=i0(T,R);v0(s,T,R,z,y,A,A,C-.28,C+M,C),v0(s,T,R,z,y,A+.06,A+.06,C+M,C+M+.05)},G=(E,I,T,R,C,D)=>{const _=S(E,I),j=S(T,R);if(Math.hypot(j[0]-_[0],j[1]-_[1])<.15)return;const W=i0(_[0],_[1]),F=i0(j[0],j[1]);re(s,_,j,D,W-.28,W+C,F-.28,F+C,Math.min(W,F)),ze(s,_,j,D+.05,W+C,F+C,.05)};for(const E of ms.patios){const I=E.kind==="verge",T=I?ms.wall.vergeHeight:b,R=I?ms.wall.vergeThickness:P,C="gate"in E&&Array.isArray(E.gate)?E.gate:null;if(C){const[D,_]=C;D-E.s0>.35&&G(E.s0,E.oFront,D-A*.4,E.oFront,T,R),E.s1-_>.35&&G(_+A*.4,E.oFront,E.s1,E.oFront,T,R),q(D,E.oFront),q(_,E.oFront);const j=S(D+A*.45,E.oFront),W=S(_-A*.45,E.oFront),F=Math.min(i0(j[0],j[1]),i0(W[0],W[1]));if(Math.hypot(W[0]-j[0],W[1]-j[1])>.3){re(u,j,W,.045,F+.22,F+.29),re(u,j,W,.045,F+.78,F+.85);const V=7;for(let N=0;N<V;N++){const H=(N+.5)/V,Q=o0(j[0],W[0],H),h0=o0(j[1],W[1],H);v0(p,Q,h0,z,y,.065,.032,F+.06,F+.96)}}}else G(E.s0,E.oFront,E.s1,E.oFront,T,R);if(I||(q(E.s0,E.oFront),q(E.s1,E.oFront)),E.northWall&&G(E.s0,E.oFront,E.s0,E.oBack,b+.25,P),E.southWall&&G(E.s1,E.oFront,E.s1,E.oBack,b+.25,P),E.bench&&C){const D=C[0]>(E.s0+E.s1)*.5?E.s0+1.35:E.s1-1.35,[_,j]=S(D,E.oFront-.55),W=i0(_,j);v0(s,_,j,z,y,1.15,.42,W-.22,W+.46,W),v0(m,_,j,z,y,1.18,.44,W+.46,W+.5)}}}}function H5(e,o){const t=o(E5());C5(e,o,t),W5(e,o),L5(e,o,t),j5(e,o,t),B5(e,o,t),F5(e,o,t),N5(e,o,t),V5(e,o,t),U5(e,o,t)}const hi=()=>It({key:"e1-clay",surface:qr+`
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
}`});function ks(e,o,t,s,n){(t[2]-o[2])*(n[0]-o[0])-(t[0]-o[0])*(n[2]-o[2])>=0?e.quad(o,t,s,n):e.quad(o,n,s,t)}function la(e,o,t,s,n,a,c,l,f){(t[2]-o[2])*(n[0]-o[0])-(t[0]-o[0])*(n[2]-o[2])>=0?e.quadUV(o,t,s,n,a,c,l,f):e.quadUV(o,n,s,t,a,f,l,c)}function sn(e,o,t,s,n,a,c,l,f,u){const p=Fn(o,t,n);p[0]*u[0]+p[1]*u[1]+p[2]*u[2]>=0?e.quadUV(o,t,s,n,a,c,l,f):e.quadUV(o,n,s,t,a,f,l,c)}function Ae(e,o,t,s){const[n,a,c,l]=o,u=(a[2]-n[2])*(l[0]-n[0])-(a[0]-n[0])*(l[2]-n[2])>=0?[n,a,c,l]:[n,l,c,a],p=Math.min(u[0][1],u[1][1],u[2][1],u[3][1]),m=s!==void 0?Math.min(s,p-.02):void 0;co(e,u,Math.max(.02,t),m)}function hc(e,o,t,s,n,a,c){const l=(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2]);if(Math.abs(l)<1e-8)return;const[f,u,p,m,h,r]=l>0?[o,t,s,n,a,c]:[o,s,t,n,c,a],d=Fn(f,u,p),i=e.vertex(f,d,m[0],m[1]),g=e.vertex(u,d,h[0],h[1]),w=e.vertex(p,d,r[0],r[1]);e.tri(i,g,w)}function L1(e,o,t,s){if(e.length<3)return[];const n=[],a=c=>s?c[o]>=t-1e-9:c[o]<=t+1e-9;for(let c=0;c<e.length;c++){const l=e[c],f=e[(c+e.length-1)%e.length],u=a(l),p=a(f);if(u!==p){const m=l[o]-f[o],h=Math.abs(m)>1e-12?(t-f[o])/m:0,r=o===0?1:0,d=[0,0];d[o]=t,d[r]=f[r]+h*(l[r]-f[r]),n.push(d)}u&&n.push(l)}return n}function Xe(e,o,t,s,n=[],a=(c,l)=>[c,l]){const c=i=>i.length>1&&i[0][0]===i[i.length-1][0]&&i[0][1]===i[i.length-1][1]?i.slice(0,-1):[...i],l=c(o);if(l.length<3)return;const f=n.map(c).filter(i=>i.length>=3),u=[...l,...f.flat()],p=z1.triangulateShape(l.map(([i,g])=>new We(i,g)),f.map(i=>i.map(([g,w])=>new We(g,w)))),[m,h]=zc(l),r=Math.floor(m/t)*t,d=Math.floor(h/t)*t;for(const[i,g,w]of p){const x=[u[i],u[g],u[w]],v=Math.min(x[0][0],x[1][0],x[2][0]),S=Math.max(x[0][0],x[1][0],x[2][0]),z=Math.min(x[0][1],x[1][1],x[2][1]),y=Math.max(x[0][1],x[1][1],x[2][1]),b=Math.floor((v-r)/t),M=Math.floor((S-r)/t),P=Math.floor((z-d)/t),A=Math.floor((y-d)/t);for(let q=b;q<=M;q++){const G=r+q*t,E=G+t;let I=L1(x,0,G,!0);if(I=L1(I,0,E,!1),!(I.length<3))for(let T=P;T<=A;T++){const R=d+T*t,C=R+t;let D=L1(I,1,R,!0);if(D=L1(D,1,C,!1),D.length<3)continue;const _=[D[0][0],s(D[0][0],D[0][1]),D[0][1]],j=a(D[0][0],D[0][1]);for(let W=1;W+1<D.length;W++){const F=D[W],O=D[W+1],V=[F[0],s(F[0],F[1]),F[1]],N=[O[0],s(O[0],O[1]),O[1]];hc(e,_,V,N,j,a(F[0],F[1]),a(O[0],O[1]))}}}}}function Ze(e,o,t,s,n,a,c,l,f,u){const p=Math.max(1,Math.ceil(Math.abs(s-t)/c)),m=Math.max(1,Math.ceil(Math.abs(a-n)/l));for(let h=0;h<p;h++){const r=o0(t,s,h/p),d=o0(t,s,(h+1)/p);for(let i=0;i<m;i++){const g=o0(n,a,i/m),w=o0(n,a,(i+1)/m),[x,v]=n0(o,r,g),[S,z]=n0(o,r,w),[y,b]=n0(o,d,w),[M,P]=n0(o,d,g),A=[x,f(x,v),v],q=[S,f(S,z),z],G=[y,f(y,b),b],E=[M,f(M,P),P],I=u?u(r,g,x,v):[r,g],T=u?u(r,w,S,z):[r,w],R=u?u(d,w,y,b):[d,w],C=u?u(d,g,M,P):[d,g];la(e,A,q,G,E,I,T,R,C)}}}function S1(e,o,t=!1){const s=[],n=t?e.length:e.length-1;let a=0;for(let c=0;c<n;c++){const l=e[c],f=e[(c+1)%e.length],u=Math.hypot(f[0]-l[0],f[1]-l[1]);if(u<1e-5)continue;const p=Math.max(1,Math.ceil(u/o));for(let m=0;m<p;m++){const h=m/p;s.push({p:[o0(l[0],f[0],h),o0(l[1],f[1],h)],s:a+u*h})}a+=u}return!t&&e.length>0&&s.push({p:e[e.length-1],s:a}),s}function Sa(e,o){const t=e.length,s=[];for(let n=0;n<t;n++){const a=e[o?(n-1+t)%t:Math.max(0,n-1)],c=e[n],l=e[o?(n+1)%t:Math.min(t-1,n+1)];let f=c[0]-a[0],u=c[1]-a[1];const p=Math.hypot(f,u);p>1e-6&&(f/=p,u/=p);let m=l[0]-c[0],h=l[1]-c[1];const r=Math.hypot(m,h);r>1e-6&&(m/=r,h/=r);let d=p>1e-6&&r>1e-6?f+m:r>1e-6?m:f,i=p>1e-6&&r>1e-6?u+h:r>1e-6?h:u;const g=Math.hypot(d,i)||1;d/=g,i/=g;const w=-i,x=d;let v=1;if(p>1e-6&&r>1e-6){const S=-u,z=f,y=w*S+x*z;v=y>.35?Ve(1/y,1,1.4):1.4}s.push({nx:w,nz:x,scale:v})}return s}function ir(e,o,t,s,n,a,c,l=0,f){const u=S1(o,n,!1);if(u.length<2)return;const p=Sa(u.map(r=>r.p),!1),m=[];for(let r=0;r<=a;r++)m.push(o0(-t,s,r/a));const h=u.map((r,d)=>{const i=p[d];return m.map(g=>{const w=r.p[0]+i.nx*g*i.scale,x=r.p[1]+i.nz*g*i.scale;return[w,c(w,x),x]})});for(let r=0;r+1<h.length;r++){const d=u[r].s,i=u[r+1].s;for(let g=0;g<a;g++){const w=m[g],x=m[g+1];la(e,h[r][g],h[r][g+1],h[r+1][g+1],h[r+1][g],[d,w],[d,x],[i,x],[i,w])}if(l>0){const g=f??e,w=h[r][0],x=h[r+1][0],v=p[r],S=[-v.nx,0,-v.nz];sn(g,[w[0],w[1]-l,w[2]],[x[0],x[1]-l,x[2]],x,w,[d,0],[i,0],[i,l],[d,l],S);const z=h[r][a],y=h[r+1][a],b=[v.nx,0,v.nz];sn(g,[z[0],z[1]-l,z[2]],[y[0],y[1]-l,y[2]],y,z,[d,0],[i,0],[i,l],[d,l],b)}}}function fi(e,o){const t=o.length;if(t<3)return;const s=o.map(({left:n,right:a,base:c,top:l})=>{const f=Math.max(l,c+.04);return[[n[0],c,n[1]],[n[0],f,n[1]],[a[0],f,a[1]],[a[0],c,a[1]]]});for(let n=0;n<t;n++){const a=s[n],c=s[(n+1)%t];for(let l=0;l<4;l++){const f=(l+1)%4;e.quad(a[l],a[f],c[f],c[l])}}}function Ro(e,o,t,s,n,a,c,l=.85){const f=S1(o,l,c);if(f.length<(c?3:2))return;const u=f.map(r=>r.p),p=Sa(u,c),m=t*.5,h=u.map((r,d)=>{const i=p[d],g=i.nx*m*i.scale,w=i.nz*m*i.scale,x=[r[0]-g,r[1]-w],v=[r[0]+g,r[1]+w],S=a(x[0],x[1]),z=a(v[0],v[1]),y=Math.min(S,z)-n,b=Math.max(Math.max(S,z)+s,y+.04);return{left:x,right:v,base:y,top:b}});c?fi(e,h):Hn(e,h)}function lr(e,o,t,s,n,a){for(let c=0;c<a;c++){const l=c/a*Math.PI*2,f=(c+1)/a*Math.PI*2,u=Math.cos(l),p=Math.sin(l),m=Math.cos(f),h=Math.sin(f);for(let r=0;r+1<n.length;r++){const[d,i]=n[r],[g,w]=n[r+1];if(Math.hypot(g-d,w-i)<1e-5)continue;const x=[o+d*u,t+i,s+d*p],v=[o+g*u,t+w,s+g*p],S=[o+g*m,t+w,s+g*h],z=[o+d*m,t+i,s+d*h];if(d<1e-5&&g>1e-5){const y=Fn(x,S,v),b=e.vertex(x,y,0,i),M=e.vertex(S,y,f*g,w),P=e.vertex(v,y,l*g,w);e.tri(b,M,P)}else if(g<1e-5&&d>1e-5){const y=Fn(x,v,z),b=e.vertex(x,y,l*d,i),M=e.vertex(v,y,0,w),P=e.vertex(z,y,f*d,i);e.tri(b,M,P)}else e.quadUV(x,v,S,z,[l*d,i],[l*g,w],[f*g,w],[f*d,i])}}}function hr(e,o,t,s,n,a){const c=[0,1,0],l=e.vertex([o,t,s],c,o,s),f=e.vertexCount;for(let u=0;u<a;u++){const p=u/a*Math.PI*2,m=o+Math.cos(p)*n,h=s+Math.sin(p)*n;e.vertex([m,t,h],c,m,h)}for(let u=0;u<a;u++){const p=(u+1)%a;e.tri(l,f+p,f+u)}}function eo(e){const o=Pr.surfaces.find(t=>t.id===e);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+e);return o.outline}function Na(e,o){const t=fo(e)<0,s=Sa(e,!0),n=t?-1:1;return e.map((a,c)=>[a[0]+s[c].nx*o*n*s[c].scale,a[1]+s[c].nz*o*n*s[c].scale])}function $o(e,o,t,s,n){const a=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(a.length<3)return;const c=fo(a)<0,l=S1(a,t,!0),f=l.length;for(let u=0;u<f;u++){const p=l[u].p,m=l[(u+1)%f].p,h=m[0]-p[0],r=m[1]-p[1],d=Math.hypot(h,r);if(d<1e-5)continue;const i=c?1:-1,g=[-r/d*i,0,h/d*i],w=s(p[0],p[1]),x=s(m[0],m[1]),v=l[u].s,S=u+1<f?l[u+1].s:v+d;sn(e,[p[0],w-n,p[1]],[m[0],x-n,m[1]],[m[0],x,m[1]],[p[0],w,p[1]],[v,0],[S,0],[S,n],[v,n],g)}}function O5(e,o,t){if(_e(e,o,t))return 0;let s=1/0;const n=t.length;for(let a=0;a<n;a++){const c=t[a],l=t[(a+1)%n];s=Math.min(s,Sc(e,o,c[0],c[1],l[0],l[1]))}return s}function $5(e){const[o,t]=ws(e,0),s=Ns.cx,n=Ns.cz;for(let a=0;a+1<js.length;a++){const[c,l]=js[a],[f,u]=js[a+1],p=f-c,m=u-l,h=s*m-n*p;if(Math.abs(h)<1e-9)continue;const r=((c-o)*m-(l-t)*p)/h,d=((c-o)*n-(l-t)*s)/h;if(d>=-1e-4&&d<=1+1e-4)return r}return 8}function Y5(e,o,t){const s=hi(),n=y1.every(([a,c])=>Number.isFinite(a)&&Number.isFinite(c))?y1:vs.centreRowPalms.items.map(a=>a.at);{const a=o(s),c=o(e.base.junctionStone),l=o(e.base.ironBlack),f=o(e.concrete),u=o(e.base.lawn),p=v=>v<=134.58?-.95:v<=135.8?o0(-.95,-2.18,fs(134.58,135.8,v)):v<=140.1?-2.18:o0(-2.18,-2.02,fs(140.1,140.5,v)),m=v=>v<=134?.95:v<=135.8?o0(.95,2.02,fs(134,135.8,v)):v<=140.1?2.02:o0(2.02,1.9,fs(140.1,140.5,v)),h=v=>o0(0,.006,fs(123,124.2,v)),r=(v,S,z=0)=>{const[y,b]=ne(v,S);return[y,i0(y,b)+z,b]},d=[],i=(v,S,z)=>{const y=Math.max(1,Math.ceil((S-v)/z));for(let b=0;b<y;b++)d.push(o0(v,S,b/y))};i(123,134,.5),i(134,134.58,.3),i(134.58,135.8,.3),i(135.8,140.1,.45),i(140.1,140.5,.25),d.push(140.5);for(let v=0;v+1<d.length;v++){const S=d[v],z=d[v+1],y=p(S),b=m(S),M=p(z),P=m(z),A=h(S),q=h(z),G=[y,y*.5,0,b*.5,b],E=[M,M*.5,0,P*.5,P];for(let D=0;D<4;D++)ks(a,r(S,G[D],A),r(S,G[D+1],A),r(z,E[D+1],q),r(z,E[D],q));const I=r(S,y,A),T=r(z,M,q),R=r(S,b,A),C=r(z,P,q);a.quad([T[0],T[1]-.45,T[2]],[I[0],I[1]-.45,I[2]],I,T),a.quad([R[0],R[1]-.45,R[2]],[C[0],C[1]-.45,C[2]],C,R)}{const S=h(140.5),z=r(140.5,p(140.5),S),y=r(140.5,m(140.5),S);a.quad([y[0],y[1]-.45,y[2]],[z[0],z[1]-.45,z[2]],z,y)}const g=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const v of g)for(let S=0;S<v.segs;S++){const z=o0(v.o0,v.o1,S/v.segs),y=o0(v.o0,v.o1,(S+1)/v.segs);Ae(c,[r(v.s0,z,.011),r(v.s0,y,.011),r(v.s1,y,.011),r(v.s1,z,.011)],.04)}const w=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const v of w){const S=v.ls*.5,z=v.lo*.5;Ae(l,[r(v.s-S,v.o-z,.012),r(v.s-S,v.o+z,.012),r(v.s+S,v.o+z,.012),r(v.s+S,v.o-z,.012)],.03);const y=S-.035,b=z-.035,M=v.kind==="concrete"?f:l,P=v.kind==="concrete"?.015:.014;Ae(M,[r(v.s-y,v.o-b,P),r(v.s-y,v.o+b,P),r(v.s+y,v.o+b,P),r(v.s+y,v.o-b,P)],.025)}const x=(v,S,z,y,b,M)=>{for(let P=0;P<b;P++){const A=o0(v,S,P/b),q=o0(v,S,(P+1)/b);for(let G=0;G<M;G++){const E=o0(z,y,G/M),I=o0(z,y,(G+1)/M);ks(u,r(A,E,.004),r(A,I,.004),r(q,I,.004),r(q,E,.004))}}};x(123,125.95,-4.85,-.95,4,4),x(125.95,134.58,-11.45,-.95,10,10)}{const a=o(s),c=o(e.base.painted),l=o(e.base.junctionStone),f=o(e.base.lawn),u=o(e.plaster);ir(a,js,.95,.95,1,2,(x,v)=>i0(x,v)+.003,.45,u);for(const x of s2.flights){if(x.id==="picasso-path-cervantes-steps")continue;const v=x.foot,S=x.toward,z=Jt(v,[S[0]-v[0],S[1]-v[1]]),y=0,b=x.risers,[M,P]=n0(z,y,0),[A,q]=n0(z,x.end,0),G=i0(M,P),E=i0(A,q),I=Math.max(.05,E-G),T=Math.min(G,E)-.25,R=-.95,C=x.across[1],D=(V,N,H)=>{const[Q,h0]=n0(z,V,N);return[Q,H,h0]};if(b[0]>y+.02){const V=G+.006;Ae(a,[D(y,R,V),D(y,C,V),D(b[0],C,V),D(b[0],R,V)],.032,V-.032),Ae(c,[D(y,R,V-.032),D(y,C,V-.032),D(b[0],C,V-.032),D(b[0],R,V-.032)],.1,T)}b.forEach((V,N)=>{const H=N+1<b.length?b[N+1]:x.end,[Q,h0]=n0(z,H,(R+C)*.5),b0=G+I*(N+1)/b.length+.008,m0=N+1===b.length?E+.008:Math.max(b0,i0(Q,h0)+.008),q0=m0-.032;Ae(c,[D(V,R,q0),D(V,C,q0),D(H,C,q0),D(H,R,q0)],.1,T);const B0=Math.min(V+.085,H);Ae(l,[D(V,R,m0),D(V,C,m0),D(B0,C,m0),D(B0,R,m0)],.032,q0),H>B0+.005&&Ae(a,[D(B0,R,m0),D(B0,C,m0),D(H,C,m0),D(H,R,m0)],.032,q0)});const _=C,j=.95,W=8,F=Math.max(.1,x.end-y),O=V=>{const N=Ve((V-y)/F,0,1),[H,Q]=n0(z,V,(_+j)*.5),h0=o0(G,E,N);return N<=.001||N>=.999?h0+.006:Math.max(h0,i0(H,Q))+.008};for(let V=0;V<W;V++){const N=o0(y,x.end,V/W),H=o0(y,x.end,(V+1)/W),Q=O(N),h0=O(H);Ae(a,[D(N,_,Q),D(N,j,Q),D(H,j,h0),D(H,_,h0)],.038),Ae(c,[D(N,_,Q-.038),D(N,j,Q-.038),D(H,j,h0-.038),D(H,_,h0-.038)],.1,T)}}const{offset:p,thickness:m,coping:h,below:r}=h1.wall,d=h1.lawnBelowPath;for(const[x,v]of h1.spans){const S=Math.max(2,Math.ceil((v-x)/1)),z=Array.from({length:S+1},(y,b)=>{const M=o0(x,v,b/S),P=$5(M),A=ws(M,P),q=ws(M,p),G=ws(M,p+m),E=ws(M,Math.max(p+m+.3,P-.95)),I=i0(A[0],A[1])-d,T=i0(q[0],q[1]),R=Math.min(T,I)-r,C=Math.max(I,T+.08)+h;return{outer:q,inner:G,edge:E,lawnY:I,footY:R,wallTopY:C}});Hn(u,z.map(y=>({left:y.outer,right:y.inner,base:y.footY,top:y.wallTopY})));for(let y=0;y+1<z.length;y++){const b=z[y],M=z[y+1],P=[(b.inner[0]+b.edge[0])*.5,(b.inner[1]+b.edge[1])*.5],A=[(M.inner[0]+M.edge[0])*.5,(M.inner[1]+M.edge[1])*.5];ks(f,[b.inner[0],b.lawnY,b.inner[1]],[P[0],b.lawnY,P[1]],[A[0],M.lawnY,A[1]],[M.inner[0],M.lawnY,M.inner[1]]),ks(f,[P[0],b.lawnY,P[1]],[b.edge[0],b.lawnY,b.edge[1]],[M.edge[0],M.lawnY,M.edge[1]],[A[0],M.lawnY,A[1]])}for(const y of[z[0],z[z.length-1]]){const b=S1([y.inner,y.edge],1,!1).map(P=>P.p),M=Sa(b,!1);Hn(u,b.map((P,A)=>{const q=M[A].nx*.09,G=M[A].nz*.09,E=Math.min(i0(P[0],P[1]),y.lawnY)-r;return{left:[P[0]-q,P[1]-G],right:[P[0]+q,P[1]+G],base:E,top:Math.max(y.lawnY+h,E+.08)}}))}}const i=eo("picasso-west-lawn-strip");Xe(f,i,1.5,(x,v)=>i0(x,v)+.04),Ro(u,i,.12,.06,.45,i0,!0,1);const g=eo("picasso-west-brick-path"),w=o(e.base.terracotta);Xe(w,g,1.5,(x,v)=>i0(x,v)+.012),$o(w,g,1.5,(x,v)=>i0(x,v)+.012,.45);{const x=[g[1],g[2],g[3]],v=o(e.concrete),S=o(e.base.pot);Ro(v,x,.18,.018,.22,i0,!1,.8);const z=.09,y=.11,b=.094;for(let M=0;M+1<x.length;M++){const P=x[M],A=x[M+1],q=Math.hypot(A[0]-P[0],A[1]-P[1]);if(q<.05)continue;const G=Jt(P,[A[0]-P[0],A[1]-P[1]]),E=Math.max(1,Math.floor(q/y));for(let I=0;I<E;I++){const T=(I+.5)*(q/E)-b*.5,R=T+b,C=(D,_)=>{const[j,W]=n0(G,D,_);return[j,i0(j,W)+.03,W]};Ae(S,[C(T,-z),C(T,z),C(R,z),C(R,-z)],.06)}}}}{const a=o(e.asphalt),c=o(e.asphaltStripe),l=o(e.disabledBlue),f=o(e.concrete),u=o(e.plaster),p=o(e.base.soil),m=o(e.base.lawn),h=o(e.base.terracotta);Xe(a,_n,2,(q,G)=>i0(q,G)),$o(a,_n,2,(q,G)=>i0(q,G),.45),Xe(a,Wn,2,(q,G)=>i0(q,G)-.002),$o(a,Wn,2,(q,G)=>i0(q,G)-.002,.45);const r=(q,G)=>i0(q,G)+.016,d=.11;for(const[q,G]of[[2,74],[79,97.5]]){Ze(c,Ns,q,G,2.95-d*.5,2.95+d*.5,1.2,.2,r);const E=Math.round((G-q)/2.5);for(let I=0;I<=E;I++){const T=I===E?G:q+I*2.5;Ze(c,Ns,T-d*.5,T+d*.5,2.95-4.8,2.95,.2,1.2,r)}}const[i,g]=po.centreRow.points,w=Math.hypot(g[0]-i[0],g[1]-i[1]),x=Jt(i,[g[0]-i[0],g[1]-i[1]]),v=n.map(([q,G])=>Pt(x,q,G)[0]),S=(q,G)=>v.some(E=>Math.abs(q-E)<G),z=Math.ceil(w/1);for(let q=0;q<z;q++){const G=o0(0,w,q/z),E=o0(0,w,(q+1)/z);S((G+E)*.5,.65)||Ze(c,x,G,E,-.06,.06,1,.2,r)}const y=Math.floor(w/2.5);for(let q=0;q<=y;q++){const G=Math.min(w,q*2.5);S(G,.85)||(Ze(c,x,G-d*.5,G+d*.5,-4.8,0,.2,1.2,r),Ze(c,x,G-d*.5,G+d*.5,0,4.8,.2,1.2,r))}const[b,M]=po.southRow.points,P=Jt(b,[M[0]-b[0],M[1]-b[1]]),A=[0,3.2,6.4,8.9,11.4,14];Ze(c,P,0,14,2.2-d*.5,2.2+d*.5,1,.2,r);for(const q of A)Ze(c,P,q-d*.5,q+d*.5,-2.5,2.2,.2,1.2,r);for(const[q,G]of[[0,3.2],[3.2,6.4]]){const E=(q+G)*.5,I=-.25,T=.68;Ze(l,P,E-T,E+T,I-T,I+T,T,T,r);const R=(j,W)=>i0(j,W)+.02,C=.09;Ze(c,P,E-T-C,E+T+C,I-T-C,I-T,T,.1,R),Ze(c,P,E-T-C,E+T+C,I+T,I+T+C,T,.1,R),Ze(c,P,E-T-C,E-T,I-T,I+T,.1,T,R),Ze(c,P,E+T,E+T+C,I-T,I+T,.1,T,R);const D=(j,W)=>{const[F,O]=n0(P,E-j,I+W);return[F,R(F,O),O]},_=(j,W,F,O)=>{ks(c,D(j,F),D(W,F),D(W,O),D(j,O))};{const V=D(-.1,.34);for(let N=0;N<8;N++){const H=N/8*Math.PI*2,Q=(N+1)/8*Math.PI*2,h0=D(-.1+Math.cos(H)*.075,.34+Math.sin(H)*.075),b0=D(-.1+Math.cos(Q)*.075,.34+Math.sin(Q)*.075);hc(c,V,h0,b0,[V[0],V[2]],[h0[0],h0[2]],[b0[0],b0[2]])}}_(-.14,-.055,-.04,.23),_(-.08,.16,.07,.145),_(-.14,.21,-.06,.02),ks(c,D(.14,-.02),D(.22,-.02),D(.34,-.34),D(.26,-.34)),_(.26,.4,-.34,-.265);{const V=115*Math.PI/180,N=348*Math.PI/180,H=12;for(let Q=0;Q<H;Q++){const h0=o0(V,N,Q/H),b0=o0(V,N,(Q+1)/H),m0=Math.cos(h0),q0=Math.sin(h0),B0=Math.cos(b0),F0=Math.sin(b0);ks(c,D(-.1+m0*.14,-.17+q0*.14),D(-.1+m0*.22,-.17+q0*.22),D(-.1+B0*.22,-.17+F0*.22),D(-.1+B0*.14,-.17+F0*.14))}}}{const T=F=>-.32*Math.sin(Ve((F-1.5)/7,0,1)*Math.PI),R=F=>{const[O,V]=n0(P,F,1.95),N=i0(O,V)+.008,H=2.38+T(F),Q=Math.max(H+.92,3.28),[h0,b0]=n0(P,F,H),[m0,q0]=n0(P,F,Q),B0=Math.max(i0(h0,b0)+.28,i0(m0,q0)+.16);return{yFoot:N,yTop:B0}},C=R(2.452),D=R(3.948),_=Math.min(C.yFoot,D.yFoot)-.14,j=(F,O,V,N)=>{const[H,Q]=n0(P,F,O);return[H,o0(N.yFoot,N.yTop,V),Q]},W=4;for(let F=0;F<W;F++){const O=F/W,V=(F+1)/W,N=o0(1.95,3.25,O),H=o0(1.95,3.25,V);Ae(f,[j(2.452,N,O,C),j(2.452,H,V,C),j(3.948,H,V,D),j(3.948,N,O,D)],.14,_)}}{const[q,G]=Ne.binYard.front,E=Jt(q,[G[0]-q[0],G[1]-q[1]]);Ze(c,E,5.2,7.3,-2.35,-2.25,1,.1,r),Ze(c,E,7.25,7.35,-2.75,-1.9,.1,.5,r)}{const G=Cr,I=G-.24,[T,R]=oa,C=Array.from({length:36},(W,F)=>{const O=F/36*Math.PI*2,V=Math.cos(O),N=Math.sin(O),H=[T+V*G,R+N*G],Q=[T+V*I,R+N*I],h0=i0(H[0],H[1]),b0=i0(Q[0],Q[1]);return{left:H,right:Q,base:Math.min(h0,b0)-.12,top:Math.max(h0,b0)+.18}});fi(u,C);const D=3,_=(W,F)=>{const O=F/36*Math.PI*2,V=T+Math.cos(O)*W,N=R+Math.sin(O)*W;return[V,i0(V,N)+.14,N]},j=[T,i0(T,R)+.14,R];for(let W=0;W<36;W++){const F=(W+1)%36,O=(I+.02)/D,V=_(O,W),N=_(O,F);hc(p,j,N,V,[T,R],[N[0],N[2]],[V[0],V[2]]);for(let H=1;H<D;H++){const Q=(I+.02)*H/D,h0=(I+.02)*(H+1)/D;ks(p,_(Q,W),_(h0,W),_(h0,F),_(Q,F))}}}for(const[q,G]of n){const E={ox:q,oz:G,ax:x.ax,az:x.az,cx:x.cx,cz:x.cz},I=.44,T=[n0(E,-I,-I),n0(E,I,-I),n0(E,I,I),n0(E,-I,I)];Ro(u,T,.12,.16,.1,i0,!0,.5);const R=.4,C=i0(q,G)+.13,D=(_,j)=>{const[W,F]=n0(E,_,j);return[W,C,F]};Ae(p,[D(-R,-R),D(-R,R),D(R,R),D(R,-R)],.14)}{const q=eo("picasso-gatehouse-island"),G=eo("picasso-gatehouse-lawn");Xe(h,q,1.5,(I,T)=>i0(I,T)+.15),Ro(u,q,.18,.165,.12,i0,!0,.8),Xe(m,G,1.2,(I,T)=>i0(I,T)+.195),Ro(u,G,.14,.215,.08,i0,!0,.8);const E=eo("picasso-entry-planter");Xe(p,E,1,(I,T)=>i0(I,T)+.22),Ro(u,E,.18,.25,.12,i0,!0,.7)}}{const a=o(e.azulejo),c=o(e.base.terracotta),l=o(e.plaster),f=o(e.base.soil),u=o(e.gravel),p=o(e.base.coping),m=o(e.base.poolTile),[h,r]=po.southRow.points,d=Jt(h,[r[0]-h[0],r[1]-h[1]]),i=[-d.cx,0,-d.cz],g=-1.2,w=2.45,x=3.95,v=13.4,S=T=>{const R=Ve((T-1.5)/7,0,1);return-.32*Math.sin(R*Math.PI)},z=T=>{const R=2.38+S(T),C=R+.44,D=Math.max(C+.48,3.28),[_,j]=n0(d,T,R),[W,F]=n0(d,T,C),[O,V]=n0(d,T,D),N=i0(_,j),H=Math.max(N+.28,i0(O,V)+.16),Q=(N+H)*.5;return{c1:R,c2:C,c3:D,x1:_,z1:j,x2:W,z2:F,x3:O,z3:V,y0:N,y1:Q,y2:H}},y=[[g,w,8],[x,v,20]];for(const[T,R,C]of y){for(let D=0;D<C;D++){const _=o0(T,R,D/C),j=o0(T,R,(D+1)/C),W=z(_),F=z(j);sn(a,[W.x1,W.y0-.02,W.z1],[F.x1,F.y0-.02,F.z1],[F.x1,F.y1-.025,F.z1],[W.x1,W.y1-.025,W.z1],[_,0],[j,0],[j,.154],[_,.154],i);const[O,V]=n0(d,_,W.c1-.02),[N,H]=n0(d,j,F.c1-.02);Ae(c,[[O,W.y1,V],[W.x2,W.y1,W.z2],[F.x2,F.y1,F.z2],[N,F.y1,H]],.032),sn(a,[W.x2,W.y1,W.z2],[F.x2,F.y1,F.z2],[F.x2,F.y2-.025,F.z2],[W.x2,W.y2-.025,W.z2],[_,0],[j,0],[j,.154],[_,.154],i);const[Q,h0]=n0(d,_,W.c2-.02),[b0,m0]=n0(d,j,F.c2-.02);Ae(c,[[Q,W.y2,h0],[W.x3,W.y2,W.z3],[F.x3,F.y2,F.z3],[b0,F.y2,m0]],.035)}for(const[D,_]of[[T,T+.06],[R-.06,R]]){const j=z(D),W=z(_),F=Math.min(j.y0,W.y0)-.14,O=(V,N,H)=>{const[Q,h0]=n0(d,V,N);return[Q,H,h0]};Ae(l,[O(D,j.c1+.004,j.y1-.025),O(D,j.c2+.004,j.y1-.025),O(_,W.c2+.004,W.y1-.025),O(_,W.c1+.004,W.y1-.025)],.12,F),Ae(l,[O(D,j.c2+.004,j.y2-.025),O(D,j.c3,j.y2-.025),O(_,W.c3,W.y2-.025),O(_,W.c2+.004,W.y2-.025)],.14,F)}}const b=wo.parterre.corners,M=eo("picasso-formal-garden-courtyard"),[P]=Pt(d,as[0][0],as[0][1]),[A]=Pt(d,as[1][0],as[1][1]),q=[n0(d,P,3.25),n0(d,A,3.25),M[1],M[0],M[10],M[9],as[3],as[4]],G=(T,R)=>{const[C,D]=Pt(d,T,R),_=i0(T,R);if(C>=g-.5&&C<=v+.5&&D<5.65){const j=z(Ve(C,g,v)),W=Math.max(.02,j.y2-i0(j.x3,j.z3));return _+o0(W,.02,fs(3.25,5.65,D))}return _+.02};Xe(c,q,1.8,G),$o(c,q,1.8,G,.45),Xe(c,M,1.8,(T,R)=>i0(T,R)+.02,[b]),$o(c,M,1.8,(T,R)=>i0(T,R)+.02,.45);const E=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Ro(l,E,.2,.24,.12,i0,!0,.7),Xe(f,Na(E,.08),1,(T,R)=>i0(T,R)+.18);const I=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Ro(l,I,.2,.24,.12,i0,!0,.7),Xe(f,Na(I,.08),1,(T,R)=>i0(T,R)+.18),Ro(l,b,wo.parterre.kerb.width,wo.parterre.kerb.height,.14,i0,!0,.9),Xe(u,Na(b,wo.parterre.kerb.width*.45),1.5,(T,R)=>i0(T,R)+.04);{const{centre:T,outerRadius:R,rimHeight:C,tierHeight:D}=wo.parterre.fountain,[_,j]=T,W=i0(_,j)+.04,F=R-.2,O=[[R+.04,-.1],[R,C-.06],[R+.05,C-.05],[R+.05,C],[F-.02,C],[F-.02,C-.06],[F,C-.06],[F,.08]];lr(p,_,W,j,O,32),hr(m,_,W+C-.08,j,F-.01,32),lr(p,_,W,j,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,D],[0,D]],24),hr(m,_,W+.92,j,.56,24)}}{const a=o(e.asphalt),c=o(e.concrete),l=o(e.laneConcrete),f=o(e.base.junctionStone),u=o(e.base.ironBlack),p=o(e.castIronGrate),m=o(e.base.terracotta),h=[ta[0],...Q1];ir(a,h,3.2,3.2,1.5,4,i0,.45),Ze(a,zo,0,24,-12,-3,2,2.25,(v,S)=>i0(v,S)-.005,(v,S,z,y)=>[z,y]);const r=eo("picasso-hotel-apron");Xe(a,r,2,(v,S)=>i0(v,S)-.004),$o(a,r,2,(v,S)=>i0(v,S)-.004,.45);const d=eo("picasso-beach-road-forecourt");Xe(a,d,2,(v,S)=>i0(v,S)-.004),$o(a,d,2,(v,S)=>i0(v,S)-.004,.45);{const v=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],S=(z,y)=>{const[b]=x1(z,y),[M,P]=qe(Ve(b,24,68),7.2);return Math.min(i0(z,y),i0(M,P)+.08)-.007};Xe(a,v,1.5,S),$o(a,v,1.5,S,.55)}const i=eo("picasso-service-pavement");Xe(c,i,1.2,(v,S)=>i0(v,S)+.12),$o(c,i,1.2,(v,S)=>i0(v,S)+.12,.48);const g=[i[0],i[14],i[13],i[12]];Ro(f,g,.14,.125,.45,i0,!1,.8);{const v=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],S=[];for(let b=0;b+1<v.length;b++){const[M,P,A,q]=v[b],[G,E,I,T]=v[b+1],R=Math.max(2,Math.ceil((G-M)/1.4));for(let C=0;C<R;C++){const D=C/R,_=(C+1)/R,j=o0(M,G,D),W=o0(M,G,_),F=o0(P,E,D),O=o0(P,E,_),V=o0(A,I,D),N=o0(A,I,_),H=i0(...qe(j,F))+o0(q,T,D),Q=i0(...qe(W,O))+o0(q,T,_),[h0,b0]=qe(j,F),[m0,q0]=qe(W,O),[B0,F0]=qe(j,V),[ct,w0]=qe(W,N);b===0&&C===0&&S.push([h0,b0]),S.push([m0,q0]),Ae(c,[[B0,H,F0],[h0,H,b0],[m0,Q,q0],[ct,Q,w0]],.52)}}Ro(f,S,.14,.09,.48,i0,!1,.8);const z=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],y=[];for(let b=0;b+1<z.length;b++){const M=z[b],P=z[b+1],A=Math.hypot(P[0]-M[0],P[1]-M[1]);if(A<.05)continue;const q=Jt(M,[P[0]-M[0],P[1]-M[1]]),G=Math.max(2,Math.ceil(A/1.4));for(let E=0;E<G;E++){const I=o0(0,A,E/G),T=o0(0,A,(E+1)/G),[R,C]=n0(q,I,-.78),[D,_]=n0(q,T,-.78),[j,W]=n0(q,I,.3),[F,O]=n0(q,T,.3),V=i0(R,C)+.06,N=i0(D,_)+.06;E===0&&y.push([R,C]),y.push([D,_]),Ae(c,[[j,V,W],[R,V,C],[D,N,_],[F,N,O]],.52)}}Ro(f,y,.14,.07,.48,i0,!1,.8)}{const v=Ne.binStoreDetails.street.ramp,S=.13,z=S+v.width,y=4,b=(M,P,A)=>{const[q,G]=qe(M,P);return[q,i0(q,G)+A,G]};for(let M=0;M<y;M++){const P=o0(v.to,v.from,M/y),A=o0(v.to,v.from,(M+1)/y),q=o0(.01,v.rise,M/y),G=o0(.01,v.rise,(M+1)/y);Ae(c,[b(P,z,q),b(P,S,q),b(A,S,G),b(A,z,G)],.14)}Ae(c,[b(0,z,v.rise),b(0,S,v.rise),b(1.55,S,v.rise),b(1.55,z,v.rise)],.14)}const w=eo("picasso-beach-lane-concrete");Xe(c,w,1.6,(v,S)=>i0(v,S)-.008),$o(c,w,1.6,(v,S)=>i0(v,S)-.008,.45),Ze(l,Tn,0,An,-1.7,1.7,1,.85,(v,S)=>i0(v,S)+.004,(v,S)=>[v,-S]);{const v=An-.55,S=Math.ceil(v/1),z=(y,b,M)=>{const[P,A]=Zo(y,b);return[P,i0(P,A)+M,A]};for(let y=0;y<S;y++){const b=o0(0,v,y/S),M=o0(0,v,(y+1)/S);Ae(c,[z(b,-1.65,.12),z(b,-2.95,.12),z(M,-2.95,.12),z(M,-1.65,.12)],.48)}Ro(f,[Zo(0,-1.65),Zo(v,-1.65)],.14,.125,.45,i0,!1,1)}const x=(v,S,z,y)=>{const b=z*.5,M=y*.5,P=S-b,A=S+b,q=v-M,G=v+M,E=(N,H)=>i0(...Zo(N,H)),[I,T,R,C]=[E(q,P),E(q,A),E(G,P),E(G,A)],D=(N,H,Q)=>{const[h0,b0]=Zo(N,H),m0=(H-P)/(A-P);return[h0,o0(o0(I,T,m0),o0(R,C,m0),(N-q)/(G-q))+Q,b0]},_=.035,j=Math.max(4,Math.round(z/.5));Ae(u,[D(q,A,.008),D(q,P,.008),D(G,P,.008),D(G,A,.008)],.045),Ae(u,[D(q,A,.015),D(q,P,.015),D(q+_,P,.015),D(q+_,A,.015)],.04),Ae(u,[D(G-_,A,.015),D(G-_,P,.015),D(G,P,.015),D(G,A,.015)],.04),Ae(u,[D(q,P+_,.015),D(q,P,.015),D(G,P,.015),D(G,P+_,.015)],.04),Ae(u,[D(q,A,.015),D(q,A-_,.015),D(G,A-_,.015),D(G,A,.015)],.04);const W=P+_,F=A-_,O=q+_,V=G-_;for(let N=0;N<j;N++){const H=o0(W,F,N/j),Q=o0(W,F,(N+1)/j),h0=N/j*z,b0=(N+1)/j*z;la(p,D(O,H,.016),D(O,Q,.016),D(V,Q,.016),D(V,H,.016),[h0,0],[b0,0],[b0,.5],[h0,.5])}};x(16,0,3.3,.38);{const[v,S]=Ms.mouth.grate.centre,[z,y]=Pt(Tn,v,S);x(z,-y,Ms.mouth.grate.length,Ms.mouth.grate.width)}Ze(m,Tn,34.95,An,-5.5,6.5,.55,.85,(v,S)=>i0(v,S)-.02,(v,S,z,y)=>[z,y]),Ze(m,Tn,An,40,-5.5,6.5,.85,.85,(v,S)=>i0(v,S)+.003,(v,S,z,y)=>[z,y]),$o(m,[Zo(34.95,5.5),Zo(34.95,-6.5),Zo(40,-6.5),Zo(40,5.5)],1.5,(v,S)=>i0(v,S)-.02,.45)}{const a=o(t),c=[ta[0],...Q1],l=[ne(123,0),ne(140.5,0)],f=eo("picasso-service-pavement"),u=[_n,Wn,as,eo("picasso-formal-garden-courtyard"),f,eo("picasso-hotel-apron"),eo("picasso-beach-road-forecourt"),eo("picasso-beach-lane-concrete"),eo("picasso-west-lawn-strip"),eo("picasso-west-brick-path")],p=(S,z)=>{let y=Math.min(Math.max(0,Lo(S,z,c)-3.2),Math.max(0,Lo(S,z,js)-1),Math.max(0,Lo(S,z,b1)-3),Math.max(0,Lo(S,z,l)-2.2));if(y>0){for(const R of u)if(y=Math.min(y,O5(S,z,R)),y===0)break}const b=fs(-112,-118,S)*fs(-32,-38,z),M=o0(.1,.12,b);let P=y<=4?.35:o0(.35,M,fs(4,8,y)),A=i0(S,z);const[q,G]=x1(S,z),E=S>=-15&&S<=12&&z>=45&&z<=78,I=q>=20&&q<=78&&G>=-4&&G<=8;if((E||I)&&(P=Math.max(P,.45),I||G<=9.5)){const[R,C]=qe(Ve(q,20,74),7.5);A=Math.min(A,i0(R,C))}let T=A-P;return z>=100&&S>=10?T=Math.min(T,-2.65):z>=102.5&&S>=-60&&(T=Math.min(T,-2.05)),T},m=ne(123,-6),h=ne(123,3),r=Math.max(-75,ne(123,0)[0]+18),d=[m,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,oo.z0],[oo.x1,oo.z0],[oo.x1,oo.z1],[-84,oo.z1],[-84,34],h];Xe(a,d,2,p,[f]);const i=(S,z,y)=>{const b=S1(S,z,!1),M=(P,A,q,G,E,I,T,R,C)=>{const D=Math.max(E,T),_=Math.max(I,R),j=Math.min(E,T)-.04,W=Math.min(I,R)-.04,O=E+I>=T+R?C:[-C[0],0,-C[2]];sn(a,[P[0],j,P[1]],[A[0],W,A[1]],[A[0],_,A[1]],[P[0],D,P[1]],[q,j],[G,W],[G,_],[q,D],O)};for(let P=0;P+1<b.length;P++){const A=b[P].p,q=b[P+1].p,G=b[P].s,E=b[P+1].s,I=q[0]-A[0],T=q[1]-A[1],R=Math.hypot(I,T);if(R<1e-5)continue;const C=[-T/R,0,I/R],D=p(A[0],A[1]),_=p(q[0],q[1]),j=y(A[0],A[1]),W=y(q[0],q[1]),F=D-j,O=_-W;if(F*O<-1e-6){const V=-F/(O-F),N=[o0(A[0],q[0],V),o0(A[1],q[1],V)],H=o0(G,E,V),Q=o0(D,_,V);M(A,N,G,H,D,Q,j,Q,C),M(N,q,H,E,Q,_,Q,W,C)}else M(A,q,G,E,D,_,j,W,C)}};i([[-145,-35],[-118,-35],m],1,()=>0),i([h,[-84,34],[-84,oo.z1],[r,oo.z1]],1,()=>0);const g=-.27-.014,w=[-6,-5,-4,-3,-2,-1,0,1,2,3],x=w.map(S=>ne(123,S)),v=S=>S<=-5?o0(0,g,Ve(S+6,0,1)):S>=2?o0(g,0,Ve(S-2,0,1)):g;for(let S=0;S+1<w.length;S++){const z=w[S],y=w[S+1],b=x[S],M=x[S+1],P=M[0]-b[0],A=M[1]-b[1],q=Math.hypot(P,A);if(q<1e-5)continue;const G=[-A/q,0,P/q],E=p(b[0],b[1]),I=p(M[0],M[1]),T=v(z),R=v(y),C=E-T,D=I-R,_=(j,W,F,O,V,N,H,Q)=>{const h0=Math.max(V,H),b0=Math.max(N,Q),m0=Math.min(V,H)-.04,q0=Math.min(N,Q)-.04,B0=V+N>=H+Q?G:[-G[0],0,-G[2]];sn(a,[j[0],m0,j[1]],[W[0],q0,W[1]],[W[0],b0,W[1]],[j[0],h0,j[1]],[F,m0],[O,q0],[O,b0],[F,h0],B0)};if(C*D<-1e-6){const j=-C/(D-C),W=[o0(b[0],M[0],j),o0(b[1],M[1],j)],F=o0(z,y,j),O=o0(E,I,j);_(b,W,z,F,E,O,T,O),_(W,M,F,y,O,I,O,R)}else _(b,M,z,y,E,I,T,R)}}{const a=o(e.sea),c=-120,l=220,f=106,u=330,p=-2.6,m=1.2,h=12,r=8;for(let d=0;d<h;d++){const i=o0(c,l,d/h),g=o0(c,l,(d+1)/h);for(let w=0;w<r;w++){const x=o0(f,u,w/r),v=o0(f,u,(w+1)/r),S=o0(p,m,w/r),z=o0(p,m,(w+1)/r);la(a,[i,S,x],[g,S,x],[g,z,v],[i,z,v],[i,x],[g,x],[g,v],[i,v])}}}}const je=`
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
`;function X5(e){if(typeof document>"u")return It({key:`x3-sign-${e}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),t=e==="picasso"||e==="juangris"||e==="comunidad"||e==="90miles";o.width=t?512:256,o.height=t?128:256;const s=o.getContext("2d");if(s)if(e==="picasso"||e==="juangris"){s.fillStyle="#f2efe8",s.fillRect(0,0,o.width,o.height),s.strokeStyle="#222938",s.lineWidth=6,s.strokeRect(6,6,o.width-12,o.height-12),s.fillStyle="#172235",s.font="bold 46px Georgia, serif",s.textAlign="center",s.textBaseline="middle";const c=e==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";s.fillText(c,o.width/2,o.height/2+2,o.width-36),s.strokeStyle="rgba(80,80,75,0.22)",s.lineWidth=2;for(let l=64;l<o.width;l+=64)s.beginPath(),s.moveTo(l,8),s.lineTo(l,o.height-8),s.stroke()}else e==="moto-p"?(s.fillStyle="#0e4ea3",s.fillRect(0,0,256,256),s.strokeStyle="#f4f6f9",s.lineWidth=10,s.strokeRect(10,10,236,236),s.fillStyle="#ffffff",s.font="bold 150px Arial, sans-serif",s.textAlign="left",s.textBaseline="middle",s.fillText("P",32,118),s.strokeStyle="#ffffff",s.lineWidth=9,s.beginPath(),s.arc(146,198,22,0,Math.PI*2),s.stroke(),s.beginPath(),s.arc(212,198,22,0,Math.PI*2),s.stroke(),s.beginPath(),s.moveTo(146,198),s.lineTo(170,168),s.lineTo(202,168),s.lineTo(212,198),s.moveTo(192,150),s.lineTo(210,150),s.stroke()):e==="extintor"?(s.fillStyle="#c11818",s.fillRect(0,0,256,256),s.strokeStyle="#f5f5f5",s.lineWidth=8,s.strokeRect(8,8,240,240),s.fillStyle="#ffffff",s.fillRect(102,76,52,98),s.fillRect(114,56,28,22),s.beginPath(),s.moveTo(142,62),s.lineTo(180,48),s.lineTo(184,62),s.lineTo(144,72),s.fill(),s.font="bold 36px Arial, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText("EXTINTOR",128,214)):e==="rubbish"?(s.fillStyle="#f4f2ec",s.fillRect(0,0,256,256),s.strokeStyle="#8a8a85",s.lineWidth=8,s.strokeRect(4,4,248,248),s.fillStyle="#1c1f24",s.textAlign="center",s.textBaseline="middle",s.font="bold 34px Arial, sans-serif",s.fillText("RUBBISH",128,56),s.font="bold 30px Arial, sans-serif",s.fillText("COLLECTION",128,96),s.fillStyle="#4a4e54",s.fillRect(36,128,184,3),s.fillStyle="#1c1f24",s.font="bold 32px Arial, sans-serif",s.fillText("DEPOSITO",128,168),s.fillText("BASURA",128,208)):e==="comunidad"?(s.fillStyle="#efeae0",s.fillRect(0,0,512,128),s.fillStyle="#1d2833",s.textAlign="center",s.textBaseline="middle",s.font="bold 34px Georgia, serif",s.fillText("COMUNIDAD VILLACANA",256,46),s.font="bold 30px Georgia, serif",s.fillText("OFICINAS",256,92)):e==="oficinas-board"?(s.fillStyle="#f2efe7",s.fillRect(0,0,256,256),s.strokeStyle="#3a424a",s.lineWidth=8,s.strokeRect(8,8,240,240),s.fillStyle="#22303c",s.textAlign="center",s.font="bold 24px Georgia, serif",s.fillText("OFICINAS",128,62),s.fillText("VILLACANA",128,96),s.fillStyle="#5c6770",s.fillRect(42,120,172,3),s.fillRect(52,146,152,8),s.fillRect(62,172,132,8),s.fillRect(58,198,140,8)):e==="90miles"?(s.fillStyle="#141618",s.fillRect(0,0,512,128),s.strokeStyle="#d8d4ca",s.lineWidth=4,s.strokeRect(6,6,500,116),s.fillStyle="#f4f2ec",s.textAlign="center",s.textBaseline="middle",s.font="italic bold 66px Georgia, serif",s.fillText("90 miles",256,66)):e==="wheelchair"&&(s.fillStyle="#0e4ea3",s.fillRect(0,0,256,256),s.strokeStyle="#f4f6f9",s.lineWidth=10,s.strokeRect(10,10,236,236),s.fillStyle="#ffffff",s.strokeStyle="#ffffff",s.lineWidth=16,s.lineCap="round",s.lineJoin="round",s.beginPath(),s.arc(114,62,16,0,Math.PI*2),s.fill(),s.beginPath(),s.moveTo(114,86),s.lineTo(116,148),s.lineTo(172,148),s.lineTo(192,196),s.moveTo(116,118),s.lineTo(158,118),s.stroke(),s.beginPath(),s.arc(114,166,44,.25*Math.PI,1.38*Math.PI),s.stroke());const n=new k1(o);n.anisotropy=4,n.needsUpdate=!0;const a=It({key:`x3-sign-${e}`,uniforms:{uSign:{value:n}},surface:je+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return a.name=`x3-sign-${e}`,a}function Z5(e){const o=new Map,t=A=>{let q=o.get(A);return q||(q=X5(A),o.set(A,q)),q},s=It({key:"x3-asphalt",surface:je+`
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
}`}),n=It({key:"x3-stripe",surface:je+`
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
}`}),a=It({key:"x3-blue-paint",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),c=It({key:"x3-concrete",surface:je+`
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
}`}),l=It({key:"x3-lane-concrete",surface:je+`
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
}`}),f=It({key:"x3-azulejo",surface:je+`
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
}`}),u=It({key:"x3-gravel",surface:je+`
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
}`}),p=It({key:"x3-bin-dado",surface:je+`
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
}`}),m=It({key:"x3-plaster",surface:je+`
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
}`}),h=It({key:"x3-sandstone",surface:je+`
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
}`}),r=It({key:"x3-red-stripe",surface:je+`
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
}`}),d=It({key:"x3-blue-bollard",surface:je+`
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
}`}),i=It({key:"x3-car-paint",surface:je+`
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
}`}),g=It({key:"x3-car-glass",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),w=It({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),x=It({key:"x3-yellow-bin",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),v=It({key:"x3-green-igloo",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),S=It({key:"x3-grey-bin",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),z=It({key:"x3-maroon-metal",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),y=It({key:"x3-foliage",params:{side:Fo},translucency:!0,surface:je+`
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
}`}),b=It({key:"x3-sea",surface:`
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
}`}),M=It({key:"x3-breeze-block",surface:je+`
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
}`}),P=It({key:"x3-cast-grate",surface:je+`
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
}`});return{base:e,asphalt:s,asphaltStripe:n,disabledBlue:a,concrete:c,laneConcrete:l,azulejo:f,gravel:u,binDado:p,plaster:m,sandstone:h,redStripe:r,blueBollard:d,carPaint:i,carGlass:g,tyre:w,yellowBin:x,greenIgloo:v,greyBin:S,maroonMetal:z,leaf:y,sea:b,breezeBlock:M,castIronGrate:P,sign:t}}const l0=(e,o,t)=>new c0(e,o,t);function K5(e,o,t){let s=t[0],n=1/0;for(let a=0;a+1<t.length;a++){const[c,l]=t[a],[f,u]=t[a+1],p=f-c,m=u-l,h=p*p+m*m,r=h>1e-9?Math.max(0,Math.min(1,((e-c)*p+(o-l)*m)/h)):0,d=c+p*r,i=l+m*r,g=(e-d)*(e-d)+(o-i)*(o-i);g<n&&(n=g,s=[d,i])}return s}function Va(e,o){const[t,s]=K5(e,o,js);return i0(t,s)-.03}function Pe(e,o,t,s,n,a,c,l,f,u,p){const m=-n,h=s,r=(d,i,g)=>[o+s*d+m*g,i,t+n*d+h*g];e.quad(r(a,u,f),r(c,u,f),r(c,p,f),r(a,p,f)),e.quad(r(c,u,l),r(a,u,l),r(a,p,l),r(c,p,l)),e.quad(r(c,u,f),r(c,u,l),r(c,p,l),r(c,p,f)),e.quad(r(a,u,l),r(a,u,f),r(a,p,f),r(a,p,l)),e.quad(r(a,p,f),r(c,p,f),r(c,p,l),r(a,p,l)),e.quad(r(a,u,l),r(c,u,l),r(c,u,f),r(a,u,f))}function bo(e,o,t){const[s,n,a,c]=o,[l,f,u,p]=t;e.quad(c,a,u,p),e.quad(n,s,l,f),e.quad(a,n,f,u),e.quad(s,c,p,l),e.quad(p,u,f,l),e.quad(s,n,a,c)}function za(e,o,t,s,n,a,c,l){const f=new c0(-Math.sin(t),0,Math.cos(t)).multiplyScalar(n*.5),u=o.clone().add(new c0(Math.cos(t)*s,a-c,Math.sin(t)*s)),p=o.clone().lerp(u,.48);p.y+=c*.28,e.seed=l,e.quad(ue(o),ue(p.clone().add(f)),ue(u),ue(p.sub(f)))}function Ee(e,o,t,s,n,a,c,l){const f=t.clone().normalize(),u=Math.abs(f.y)>.92?l0(1,0,0):l0(0,1,0),p=f.clone().cross(u).normalize(),m=p.clone().cross(f).normalize(),h=Math.cos(a),r=Math.sin(a),d=p.clone().multiplyScalar(h).addScaledVector(m,r).multiplyScalar(n*.5),i=m.clone().multiplyScalar(h).addScaledVector(p,-r),g=o.clone().addScaledVector(f,s),w=o.clone().addScaledVector(f,s*.48).addScaledVector(i,c);e.seed=l,e.quad(ue(o),ue(w.clone().add(d)),ue(g),ue(w.clone().sub(d)))}function ha(e,o,t,s,n,a,c,l,f,u,p){const m=s.clone().addScaledVector(n,a);C0(e,s,m,.011,.004,4);for(let h=0;h<f;h++){const r=.25+.75*h/Math.max(1,f-1),d=s.clone().lerp(m,r),i=h*2.39996+t()*.55,g=c*k(t,.78,1.22),w=l*k(t,.8,1.2),x=g*k(t,.22,.65),v=g*k(t,.16,.44);za(o,d,i,g,w,x,v,k(t,u,p))}}function ds(e,o,t,s,n,a,c,l=18,f){const u=f??i0(n,a),p=s()*Math.PI*2,m=k(s,.18,.52),h=11;let r=l0(n,u-.18,a);for(let g=1;g<=h;g++){const w=g/h,x=Math.sin(w*Math.PI*.78)*m,v=l0(n+Math.cos(p)*x,u-.18+(c+.18)*w,a+Math.sin(p)*x),S=o0(.29,.145,(g-1)/h)*(g===1?1.12:1),z=o0(.29,.145,w)*(1+.05*(g%2*2-1));C0(e,r,v,S,z,7),r=v}const d=r.clone().add(l0(0,.34,0));C0(e,r.clone().add(l0(0,-.18,0)),d,.21,.16,7);for(let g=0;g<6;g++){const w=g/6*Math.PI*2+s()*.3,x=r.clone().add(l0(Math.cos(w)*.14,-.08,Math.sin(w)*.14)),v=r.clone().add(l0(Math.cos(w)*.44,-.68-s()*.28,Math.sin(w)*.44));C0(e,x,v,.036,.012,4)}const i=r.clone().add(l0(0,.18,0));for(let g=0;g<l;g++){const w=g<5?0:g<12?1:2,x=g*2.39996+s()*.28,v=Math.cos(x),S=Math.sin(x),z=-S,y=v,b=(w===0?1.85:w===1?2.55:2.35)*k(s,.88,1.14),M=w===0?1.35:w===1?.72:.12,P=w===0?-.15:w===1?-.85:-1.55,A=5;let q=i.clone();for(let G=1;G<=A;G++){const E=G/A,I=Math.sin(E*Math.PI*.85)*M+E*E*P,T=i.clone().add(l0(v*b*E,I,S*b*E));C0(o,q,T,o0(.028,.008,(G-1)/A),o0(.028,.005,E),4);const R=G===1?1:2;for(let C=0;C<R;C++){const D=(C+.5)/R,_=(G-1+D)/A;if(_<.16)continue;const j=q.clone().lerp(T,D),W=Math.sin(Math.min(1,(_-.12)/.88)*Math.PI),F=(.36+.44*W)*k(s,.88,1.12),O=.055+.03*W,V=k(s,.55,.88);for(const N of[-1,1]){const H=l0(z*N*.76+v*.48,.24-.55*_,y*N*.76+S*.48).normalize(),Q=j.clone().addScaledVector(H,F*.52);Q.y+=.05;const h0=j.clone().addScaledVector(H,F);h0.y-=F*.36;const b0=l0(v*O*.5,.02,S*O*.5);t.seed=V,t.quad(ue(j),ue(Q.clone().add(b0)),ue(h0),ue(Q.clone().sub(b0)))}}q=T}}}function mn(e,o,t,s,n,a,c,l=0){const f=i0(n,a)+l,u=1.05*c,p=l0(n,f-.16-l,a),m=l0(n+k(s,-.06,.06),f+u,a+k(s,-.06,.06));C0(e,p,m,.19*c,.15*c,7);const h=13;for(let r=0;r<h;r++){const d=r*2.39996+s()*.25,i=r<4?.88:r<9?.52:.16,g=(.72+s()*.28)*c,w=Math.cos(d),x=Math.sin(d),v=m.clone().add(l0(w*g*Math.cos(i),Math.sin(i)*g,x*g*Math.cos(i)));C0(o,m,v,.022*c,.014*c,4);const S=(.62+s()*.16)*c;for(let z=-3;z<=3;z++){const y=d+z*.26,b=S*(1-Math.abs(z)*.07),M=(.24-Math.abs(z)*.04)*c,P=(.28+Math.abs(z)*.05)*c;za(t,v,y,b,.095*c,M,P,k(s,.42,.78))}}}function J5(e,o,t,s,n,a,c=.16){const l=i0(s,n),f=l+c,u=l0(s,f+.68,n);C0(e,l0(s,l-.15,n),u,.19,.135,8);const p=l0(s,f+a,n);C0(o,u.clone().add(l0(0,-.06,0)),p,.115,.062,6);for(let m=0;m<18;m++){const h=m*2.39996+k(t,-.18,.18),r=m/18,d=l0(s+Math.cos(h)*.05,f+.56+r*.55,n+Math.sin(h)*.05),i=.28+k(t,.14,.62),g=s+Math.cos(h)*i,w=n+Math.sin(h)*i,x=l0(g,d.y+k(t,.16,.34),w),v=f+a*k(t,.62,.98),S=l0(g+Math.cos(h)*.05,v,w+Math.sin(h)*.05);if(C0(o,d,x,.088,.072,6),C0(o,x,S,.074,.042,6),m%2===0){const z=x.clone().lerp(S,.38),y=z.x+Math.cos(h+.35)*.22,b=z.z+Math.sin(h+.35)*.22,M=l0(y,z.y+.16,b),P=l0(y,v-k(t,.12,.36),b);C0(o,z,M,.058,.048,6),C0(o,M,P,.05,.03,6)}}}function Ua(e,o,t,s,n,a,c=0){const l=i0(s,n),f=l0(s,l+c+.42*a,n);C0(e,l0(s,l-.14,n),f,.085*a,.065*a,6);for(let u=0;u<20;u++){const p=u/20,m=u*2.39996+t()*.2,h=(.58+.26*(1-Math.abs(p-.5)))*a,r=(.58*p-.06)*a,d=.07*a,i=f.clone().add(l0(0,(p-.5)*.14*a,0));za(o,i,m,h,.075*a,r,d,k(t,.32,.65))}}function fa(e,o,t,s,n,a=20,c=1,l=1){const f=n.length;if(f<2)return;const u=[];for(let h=0;h<f;h++){const r=n[Math.max(0,h-1)],d=n[Math.min(f-1,h+1)],i=d[0]-r[0],g=d[1]-r[1],w=Math.hypot(i,g)||1;u.push([g/w,-i/w])}const p=a+1,m=e.vertexCount;for(let h=0;h<f;h++){const[r,d]=n[h],[i,g]=u[h],w=l>1e-6?Math.max(0,Math.min(1,d/l)):0;for(let x=0;x<=a;x++){const v=x/a*Math.PI*2,S=Math.cos(v),z=Math.sin(v),y=x/a*c;e.vertex([o+S*r,t+d,s+z*r],r<1e-5?[0,g>=0?1:-1,0]:[S*i,g,z*i],y,w)}}for(let h=0;h+1<f;h++)for(let r=0;r<a;r++){const d=m+h*p+r,i=m+h*p+r+1,g=m+(h+1)*p+r,w=m+(h+1)*p+r+1;e.tri(i,d,g),e.tri(i,g,w)}}function vn(e,o,t,s,n,a,c,l=10,f=6){const u=l+1,p=e.vertexCount;for(let m=0;m<=f;m++){const h=-Math.PI*.5+m/f*Math.PI,r=Math.cos(h),d=Math.sin(h);for(let i=0;i<=l;i++){const g=i/l*Math.PI*2,w=Math.cos(g),x=Math.sin(g),v=w*r,S=d,z=x*r;e.vertex([o+v*n,t+S*a,s+z*c],[v,S,z],i/l,m/f)}}for(let m=0;m<f;m++)for(let h=0;h<l;h++){const r=p+m*u+h,d=p+m*u+h+1,i=p+(m+1)*u+h,g=p+(m+1)*u+h+1;e.tri(d,r,i),e.tri(d,i,g)}}function Q5(e,o,t=2){let s=e.map(n=>[n[0],n[1]]);for(let n=0;n<t&&!(s.length<3);n++){const a=[];o||a.push(s[0]);const c=o?s.length:s.length-1;for(let l=0;l<c;l++){const f=s[l],u=s[(l+1)%s.length];a.push([f[0]*.75+u[0]*.25,f[1]*.75+u[1]*.25]),a.push([f[0]*.25+u[0]*.75,f[1]*.25+u[1]*.75])}o||a.push(s[s.length-1]),s=a}return s}function gn(e,o,t,s,n,a,c,l=0,f=.12,u=.38,p=2,m=i0){const h=p>0?Q5(s,c,p):[...s],r=h.length;if(r<(c?3:2))return;const i=n*.82*.5,g=a*.93,w=Math.min(.1,g*.2),x=Math.min(.075,i*.28),v=[];for(let b=0;b<r;b++){const M=h[c?(b-1+r)%r:Math.max(0,b-1)],P=h[b],A=h[c?(b+1)%r:Math.min(r-1,b+1)];let q=P[0]-M[0],G=P[1]-M[1];const E=Math.hypot(q,G);E>1e-6&&(q/=E,G/=E);let I=A[0]-P[0],T=A[1]-P[1];const R=Math.hypot(I,T);R>1e-6&&(I/=R,T/=R);let C=E>1e-6&&R>1e-6?q+I:R>1e-6?I:q,D=E>1e-6&&R>1e-6?G+T:R>1e-6?T:G;const _=Math.hypot(C,D)||1;C/=_,D/=_;const j=-D,W=C;let F=1;if(E>1e-6&&R>1e-6){const O=j*-G+W*q;F=O>.4?Math.min(1.35,1/O):1.35}v.push({rx:j,rz:W,scale:F})}const S=h.map(([b,M])=>m(b,M)),z=(b,M,P)=>[h[b][0]+v[b].rx*M*v[b].scale,P,h[b][1]+v[b].rz*M*v[b].scale],y=c?r:r-1;for(let b=0;b<y;b++){const M=(b+1)%r,P=S[b]-.14,A=S[M]-.14,q=S[b]+l+g,G=S[M]+l+g,E=q-w,I=G-w;e.quad(z(b,i,P),z(M,i,A),z(M,i*.96,I),z(b,i*.96,E)),e.quad(z(b,i*.96,E),z(M,i*.96,I),z(M,i-x,G),z(b,i-x,q)),e.quad(z(M,-i,A),z(b,-i,P),z(b,-i*.96,E),z(M,-i*.96,I)),e.quad(z(M,-i*.96,I),z(b,-i*.96,E),z(b,-(i-x),q),z(M,-(i-x),G)),e.quad(z(b,-(i-x),q),z(b,i-x,q),z(M,i-x,G),z(M,-(i-x),G)),e.quad(z(b,i,P),z(b,-i,P),z(M,-i,A),z(M,i,A))}if(!c){const b=S[0]-.14,M=S[0]+l+g;e.quad(z(0,-i,b),z(0,i,b),z(0,i-x,M),z(0,-(i-x),M));const P=r-1,A=S[P]-.14,q=S[P]+l+g;e.quad(z(P,i,A),z(P,-i,A),z(P,-(i-x),q),z(P,i-x,q))}for(let b=0;b<y;b++){const M=h[b],P=h[(b+1)%r],A=P[0]-M[0],q=P[1]-M[1],G=Math.hypot(A,q);if(G<.04)continue;const E=A/G,I=q/G,T=-I,R=E,C=Math.max(1,Math.round(G/.19));for(let D=0;D<C;D++){const _=(D+.5+k(t,-.22,.22))/C,j=M[0]+A*_,W=M[1]+q*_,F=m(j,W)+l,O=a>.9?4:3;for(const V of[-1,1])for(let N=0;N<O;N++){const H=(N+.5+k(t,-.2,.2))/O,Q=F+a*(.08+.84*H),h0=V*i*(N===O-1?.88:.98),b0=l0(j+T*h0,Q,W+R*h0),m0=l0(T*V*k(t,.45,.95)+E*k(t,-.75,.75),k(t,-.22,.62),R*V*k(t,.45,.95)+I*k(t,-.75,.75));Ee(o,b0,m0,k(t,.12,.19),k(t,.08,.13),k(t,-1.1,1.1),.02,k(t,f,u))}for(const V of[-.6,0,.6]){const N=V*i+k(t,-.04,.04),H=l0(j+T*N,F+a*k(t,.88,.97),W+R*N),Q=l0(T*k(t,-.65,.65)+E*k(t,-.75,.75),k(t,.28,.8),R*k(t,-.65,.65)+I*k(t,-.75,.75));Ee(o,H,Q,k(t,.13,.2),k(t,.09,.14),k(t,-1.2,1.2),.022,k(t,f,u))}}}}function wn(e,o,t,s,n,a,c=0){const l=i0(s,n)+c,f=l0(s,l-.14,n),u=16;for(let p=0;p<u;p++){const m=p<6?0:p<12?1:2,h=p*2.39996+k(t,-.22,.22),r=(m===0?.22:m===1?.52:.76)*a*k(t,.82,1.18),d=(m===0?1.42:m===1?1.12:.78)*a*k(t,.86,1.14),i=Math.cos(h),g=Math.sin(h),w=l0(s+i*r,l+d,n+g*r);C0(e,f,w,.026*a,.015*a,5);const x=(m===0?.78:m===1?.88:.74)*a*k(t,.88,1.14),v=(.28+.08*(1-m*.2))*a*k(t,.88,1.14),S=l0(i*.82,m===0?.72:m===1?.42:.16,g*.82).normalize(),z=w.clone().addScaledVector(S,x*.54),y=l0(i*.94,m===0?.24:m===1?-.14:-.36,g*.94).normalize(),b=k(t,.44,.82);Ee(o,w,S,x*.62,v,k(t,-.35,.35),.045*a,b),Ee(o,z,y,x*.58,v*.86,k(t,-.45,.45),.035*a,b+.04)}}function j1(e,o,t,s,n,a,c,l,f=0,u=.14,p=.38,m=i0){const h=l?n.length:n.length-1,r=a*.76,d=c*.9;for(let i=0;i<h;i++){const g=n[i],w=n[(i+1)%n.length],x=w[0]-g[0],v=w[1]-g[1],S=Math.hypot(x,v);if(S<.05)continue;const z=x/S,b=-(v/S),M=z,P=Math.max(1,Math.ceil(S/1.2));for(let G=0;G<P;G++){const E=G/P,I=(G+1)/P,T=g[0]+x*E,R=g[1]+v*E,C=g[0]+x*I,D=g[1]+v*I,_=m(T,R),j=m(C,D),W=r*.5,F=[[T-b*W,_-.12,R-M*W],[C-b*W,j-.12,D-M*W],[C+b*W,j-.12,D+M*W],[T+b*W,_-.12,R+M*W]],O=[[T-b*W*.94,_+f+d,R-M*W*.94],[C-b*W*.94,j+f+d,D-M*W*.94],[C+b*W*.94,j+f+d,D+M*W*.94],[T+b*W*.94,_+f+d,R+M*W*.94]];bo(e,F,O)}const q=Math.max(1,Math.round(S/.42));for(let G=0;G<q;G++){const E=(G+.5)/q,I=g[0]+x*E+(s()-.5)*.06,T=g[1]+v*E+(s()-.5)*.06,R=m(I,T),C=R+f,D=l0(I,R-.12,T),_=l0(I,C+c*k(s,.78,.88),T);C0(o,D,_,.018,.008,4),ha(o,t,s,_.clone(),l0((s()-.5)*.4,.92,(s()-.5)*.4).normalize(),.1,.22,.12,5,u,p);for(const j of[-1,1]){const W=C+c*k(s,.36,.72),F=l0(I,W,T),O=l0(b*j,k(s,.08,.45),M*j).normalize();ha(o,t,s,F,O,a*.44,.21,.11,4,u,p)}}}}function fr(e,o,t,s,n,a,c,l,f=36,u=0,p=.14,m=.4){const r=c*.84*.5,d=l*.94,i=Math.min(.11,d*.18),g=Math.min(.085,r*.24),w=[],x=[],v=[];for(let E=0;E<f;E++){const I=E/f*Math.PI*2,T=Math.cos(I),R=Math.sin(I);w.push(T),x.push(R),v.push(i0(s+T*a,n+R*a))}const S=(E,I,T)=>[s+w[E]*I,T,n+x[E]*I],z=a+r,y=a+r*.98,b=a+r-g,M=Math.max(.2,a-r),P=Math.max(.2,a-r*.98),A=Math.max(.2,a-r+g);for(let E=0;E<f;E++){const I=(E+1)%f,T=v[E]-.12,R=v[I]-.12,C=v[E]+u+d,D=v[I]+u+d,_=C-i,j=D-i;e.quad(S(I,z,R),S(E,z,T),S(E,y,_),S(I,y,j)),e.quad(S(I,y,j),S(E,y,_),S(E,b,C),S(I,b,D)),e.quad(S(E,M,T),S(I,M,R),S(I,P,j),S(E,P,_)),e.quad(S(E,P,_),S(I,P,j),S(I,A,D),S(E,A,C)),e.quad(S(E,A,C),S(I,A,D),S(I,b,D),S(E,b,C)),e.quad(S(I,M,R),S(E,M,T),S(E,z,T),S(I,z,R))}const q=2*Math.PI*a,G=Math.max(f*2,Math.round(q/.21));for(let E=0;E<G;E++){const I=(E+k(t,-.25,.25))/G*Math.PI*2,T=Math.cos(I),R=Math.sin(I),C=-R,D=T,_=i0(s+T*a,n+R*a)+u;for(let j=0;j<3;j++){const W=(j+.5+k(t,-.18,.18))/3,F=_+l*(.14+.78*W),O=a+r*(j===2?.88:.96),V=l0(s+T*O,F,n+R*O);for(let N=0;N<2;N++){const H=k(t,-.85,.85),Q=l0(T*k(t,.45,.95)+C*H,k(t,-.25,.65),R*k(t,.45,.95)+D*H);Ee(o,V,Q,k(t,.16,.24),k(t,.11,.16),k(t,-1.1,1.1),k(t,.015,.035),k(t,p,m))}}for(let j=0;j<2;j++){const W=_+l*(.34+.42*j+k(t,-.06,.06)),F=Math.max(.2,a-r*.94),O=l0(s+T*F,W,n+R*F),V=k(t,-.75,.75),N=l0(-T*k(t,.45,.9)+C*V,k(t,-.15,.55),-R*k(t,.45,.9)+D*V);Ee(o,O,N,k(t,.16,.23),k(t,.11,.16),k(t,-1,1),.025,k(t,p,m))}for(const j of[-r*.62,0,r*.62]){const W=a+j+k(t,-.05,.05),F=l0(s+T*W,_+l*k(t,.88,.96),n+R*W),O=l0(T*k(t,-.65,.65)+C*k(t,-.75,.75),k(t,.28,.78),R*k(t,-.65,.65)+D*k(t,-.75,.75));Ee(o,F,O,k(t,.17,.25),k(t,.12,.17),k(t,-1.2,1.2),.025,k(t,p,m))}}}function us(e,o,t,s,n,a,c,l,f,u=.24,p=5,m){const h=m??i0(s,n),r=a*k(t,.34,.42),d=l0(s,h-.18,n),i=l0(s+k(t,-.14,.14),h+r*.55,n+k(t,-.14,.14)),g=l0(s+k(t,-.22,.22),h+r,n+k(t,-.22,.22));C0(e,d,i,u*1.15,u*.92,8),C0(e,i,g,u*.92,u*.74,8);for(let w=0;w<p;w++){const x=w/p*Math.PI*2+k(t,-.35,.35),v=c*k(t,.35,.56),S=(a-r)*k(t,.44,.65),z=g.clone().add(l0(Math.cos(x)*v,S,Math.sin(x)*v));C0(e,g,z,u*.52,u*.32,7);for(let y=0;y<3;y++){const b=x+(y-1)*.65+k(t,-.22,.22),M=c*k(t,.32,.55),P=(a-r)*k(t,.18,.46),A=z.clone().add(l0(Math.cos(b)*M,P,Math.sin(b)*M));C0(e,z,A,u*.28,u*.11,5);for(let q=0;q<4;q++){const G=b+(q-1.5)*.85+t()*.3,E=l0(Math.cos(G),k(t,-.15,.58),Math.sin(G)).normalize(),I=z.clone().lerp(A,.55+.45*(q/3));ha(e,o,t,I,E,k(t,.65,1.15),k(t,.42,.68),k(t,.24,.38),7,l,f)}}}}function t3(e,o,t,s,n,a,c,l=.34){const f=i0(s,n),u=a*k(t,.33,.39),p=l0(s,f-.22,n),m=l0(s+k(t,-.12,.12),f+u*.54,n+k(t,-.12,.12)),h=l0(s+k(t,-.18,.18),f+u,n+k(t,-.18,.18));C0(e,p,m,l*1.18,l*.94,8),C0(e,m,h,l*.94,l*.78,8);const r=(g,w,x)=>{for(let v=0;v<x;v++){const S=v*2.39996+t()*.65,z=k(t,-.45,.72),y=w*k(t,.08,.68),b=Math.cos(z),M=l0(Math.cos(S)*b,Math.sin(z),Math.sin(S)*b),P=g.clone().addScaledVector(M,y),A=M.clone().add(l0(k(t,-.35,.35),k(t,-.25,.42),k(t,-.35,.35))),q=k(t,.45,.75),G=q*k(t,.68,.86);Ee(o,P,A,q,G,k(t,-1.25,1.25),q*k(t,.08,.18),k(t,1.55,1.98))}},d=7;for(let g=0;g<d;g++){const w=g/d*Math.PI*2+k(t,-.24,.24),x=g%3===0,v=c*k(t,x?.3:.42,x?.5:.64),S=(a-u)*k(t,x?.48:.28,x?.68:.52),z=h.clone().add(l0(Math.cos(w)*v,S,Math.sin(w)*v));C0(e,h,z,l*.54,l*.32,7);for(let y=0;y<4;y++){const b=w+(y-1.5)*.54+k(t,-.18,.18),M=c*k(t,.32,.56),P=(a-u)*k(t,x?.16:.04,x?.44:.34),A=z.clone().add(l0(Math.cos(b)*M,P,Math.sin(b)*M));A.y=Math.max(f+4.35,A.y),C0(e,z,A,l*.28,l*.11,5);const q=z.clone().lerp(A,.58);r(q,.95,10);for(let G=0;G<3;G++){const E=b+(G-1)*.72+k(t,-.22,.22),I=k(t,.85,1.45),T=k(t,-.18,.78),R=z.clone().lerp(A,.7+.3*(G/2)),C=R.clone().add(l0(Math.cos(E)*I,T,Math.sin(E)*I));C.y=Math.max(f+4.15,C.y),C0(e,R,C,.036,.012,4),r(C,1.05,14)}}}const i=f+a*.76;for(let g=0;g<18;g++){const w=g*2.39996+t()*.4,x=c*k(t,.14,.72),v=i+(1-x/(c*.85)*.55)*a*.19+k(t,-.4,.45);r(l0(s+Math.cos(w)*x,v,n+Math.sin(w)*x),1.15,10)}}function so(e,o,t,s,n=3,a=0,c=0){if(o.length<2)return;const l=[],f=[],u=o.length;for(let b=0;b+1<u;b++){const M=o[Math.max(0,b-1)],P=o[b],A=o[b+1],q=o[Math.min(u-1,b+2)],G=t[Math.max(0,b-1)],E=t[b],I=t[b+1],T=t[Math.min(u-1,b+2)],R=b===u-2?n+1:n;for(let C=0;C<R;C++){const D=C/n,_=D*D,j=_*D,W=(F,O,V,N)=>.5*(2*O+(-F+V)*D+(2*F-5*O+4*V-N)*_+(-F+3*O-3*V+N)*j);l.push(l0(W(M.x,P.x,A.x,q.x),W(M.y,P.y,A.y,q.y),W(M.z,P.z,A.z,q.z))),f.push(Math.max(.004,W(G,E,I,T)))}}const p=l.length,m=s+1,h=[];for(let b=0;b<p;b++){const M=l[Math.max(0,b-1)],P=l[Math.min(p-1,b+1)];h.push(P.clone().sub(M).normalize())}const r=[],d=[],i=h[0],g=Math.abs(i.y)>.92?l0(1,0,0):l0(0,1,0);let w=i.clone().cross(g).normalize();for(let b=0;b<p;b++){const M=h[b],P=w.clone().addScaledVector(M,-w.dot(M));w=P.lengthSq()>1e-8?P.normalize():M.clone().cross(Math.abs(M.y)>.9?l0(1,0,0):l0(0,1,0)).normalize();const A=M.clone().cross(w).normalize();r.push(w.clone()),d.push(A)}const x=[],v=[],S=[0];for(let b=1;b<p;b++)S.push(S[b-1]+l[b].distanceTo(l[b-1]));for(let b=0;b<p;b++){const M=b/Math.max(1,p-1),P=b===0?f[1]-f[0]:b===p-1?f[p-1]-f[p-2]:(f[b+1]-f[b-1])*.5,A=b===0?Math.max(1e-4,S[1]-S[0]):b===p-1?Math.max(1e-4,S[p-1]-S[p-2]):Math.max(1e-4,(S[b+1]-S[b-1])*.5),q=P/A,G=[],E=[];for(let I=0;I<=s;I++){const T=I/s*Math.PI*2,R=Math.cos(T),C=Math.sin(T),D=r[b].clone().multiplyScalar(R).addScaledVector(d[b],C),_=a>0?1+a*(.62*Math.sin(T*5+c+M*4.2)+.38*Math.cos(T*3-c*1.3+M*6.5)):1,j=f[b]*_,W=l[b].clone().addScaledVector(D,j),F=D.clone().addScaledVector(h[b],-q).normalize();G.push(ue(W)),E.push(ue(F))}x.push(G),v.push(E)}const z=e.vertexCount;for(let b=0;b<p;b++){const M=S[b];for(let P=0;P<=s;P++)e.vertex(x[b][P],v[b][P],P/s*(2*Math.PI*f[b]),M)}for(let b=0;b+1<p;b++)for(let M=0;M<s;M++){const P=z+b*m+M,A=z+b*m+M+1,q=z+(b+1)*m+M,G=z+(b+1)*m+M+1;e.tri(P,A,G),e.tri(P,G,q)}const y=(b,M)=>{const P=M?h[b]:h[b].clone().negate(),A=ue(P),q=l[b].clone().addScaledVector(P,M?f[b]*.25:0),G=e.vertex(ue(q),A,0,0),E=e.vertexCount;for(let I=0;I<s;I++)e.vertex(x[b][I],A,0,0);for(let I=0;I<s;I++){const T=(I+1)%s;M?e.tri(G,E+I,E+T):e.tri(G,E+T,E+I)}};y(0,!1),y(p-1,!0)}function Yn(e,o,t,s,n,a,c){const l=s.clone().normalize(),f=t.clone(),u=t.clone().addScaledVector(l,.1),p=t.clone().addScaledVector(l,.23),m=t.clone().addScaledVector(l,.34),h=t.clone().addScaledVector(l,.41);so(e,[f,u,p,m,h],[n,a*.96,a*1.12,a*.88,a*.34],14,2,.1,o()*Math.PI*2);for(let r=0;r<5;r++){const d=r/5*Math.PI*2+k(o,-.28,.28),i=p.clone().add(l0(Math.cos(d)*a*.32,-.03,Math.sin(d)*a*.32)),g=i.clone().add(l0(Math.cos(d)*a*.56,k(o,.02,.09),Math.sin(d)*a*.56)),w=g.clone().add(l0(Math.cos(d)*a*.22,.05,Math.sin(d)*a*.22));so(e,[i,g,w],[a*.46,a*.4,a*.14],10,2,.08,r)}for(let r=0;r<c;r++){const d=r/c*Math.PI*2+k(o,-.32,.32),i=a*k(o,.22,.68),g=m.clone().add(l0(Math.cos(d)*i,k(o,-.05,.04),Math.sin(d)*i)),w=k(o,.22,.42),x=k(o,.06,.18),v=g.clone().add(l0(Math.cos(d)*x*.68,w*.52,Math.sin(d)*x*.68)),S=v.clone().add(l0(Math.cos(d+k(o,-.3,.3))*x*.36,w*.48,Math.sin(d+k(o,-.3,.3))*x*.36)),z=k(o,.02,.03);if(so(e,[g,v,S],[z,z*.58,.007],8,2),r%2===0){const y=d+(r%4===0?.65:-.65),b=k(o,.14,.24),M=v.clone().add(l0(Math.cos(y)*b*.55,b*.84,Math.sin(y)*b*.55));so(e,[v,v.clone().lerp(M,.55),M],[z*.55,z*.35,.006],6,1)}}}function e3(e,o,t,s){const n=i0(t,s),a=(d,i,g)=>l0(t+d,n+i,s+g),c=[a(0,-.2,0),a(.014,.16,-.01),a(.044,.66,-.026),a(.056,1.24,-.016),a(.02,1.76,.016),a(-.02,2.18,.028)];so(e,c,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let d=0;d<5;d++){const i=d/5*Math.PI*2+k(o,-.22,.22),g=a(Math.cos(i)*.26,-.18,Math.sin(i)*.26),w=a(Math.cos(i)*.18,.12,Math.sin(i)*.18),x=a(Math.cos(i)*.09,.48,Math.sin(i)*.09);so(e,[g,w,x],[.105,.078,.032],10,2)}const f=c[c.length-1];so(e,[a(-.08,1.84,.05),a(-.22,1.96,.1),a(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const u=[f.clone().add(l0(.04,-.04,-.02)),a(.24,2.66,-.15),a(.42,3.2,-.27),a(.48,3.68,-.34),a(.46,4.04,-.34)];so(e,u,[.158,.136,.122,.114,.124],12,3,.05,.9),Yn(e,o,u[4],l0(.06,1,-.05),.124,.182,8);const p=[u[2].clone(),a(.64,3.38,-.18),a(.79,3.68,-.09)];so(e,p,[.106,.092,.1],12,2,.06,2.1),Yn(e,o,p[2],l0(.26,.95,.14),.1,.154,7);const m=[f.clone().add(l0(-.04,-.04,.02)),a(-.24,2.62,.14),a(-.38,3.16,.25),a(-.44,3.64,.3),a(-.4,3.98,.29)];so(e,m,[.152,.132,.118,.11,.12],12,3,.05,1.7),Yn(e,o,m[4],l0(-.08,1,.06),.12,.176,8);const h=[f.clone().add(l0(-.1,.08,.06)),a(-.46,2.64,.28),a(-.76,3,.45),a(-.84,3.44,.49)];so(e,h,[.122,.102,.092,.1],12,3,.06,2.8),Yn(e,o,h[3],l0(-.18,.98,.12),.1,.152,7);const r=[f.clone().add(l0(-.02,0,-.04)),a(-.08,2.74,-.34),a(-.14,3.28,-.56),a(-.12,3.72,-.62)];so(e,r,[.132,.112,.1,.108],12,3,.05,3.6),Yn(e,o,r[3],l0(-.04,.98,-.18),.108,.156,7)}function o3(e,o,t,s,n,a,c){const l=i0(n,a),f=[l0(n,l-.2,a),l0(n,l+c*.35,a),l0(n,l+c*.72,a),l0(n,l+c,a)];so(e,f,[.3,.22,.12,.028],12,3);const u=19;for(let m=0;m<u;m++){const h=m/(u-1),r=l+o0(2.4,c-.18,h),d=o0(3.45,.38,Math.pow(h,.9)),i=m<7?8:m<14?7:6,g=m*.68;for(let w=0;w<6;w++){const x=g+w/6*Math.PI*2+k(s,-.18,.18),v=l0(n+Math.cos(x)*.14,r-.04,a+Math.sin(x)*.14),S=l0(Math.cos(x)*.85,.52,Math.sin(x)*.85);Ee(t,v,S,o0(.64,.28,h),o0(.24,.13,h),k(s,-.45,.45),.035,k(s,.08,.24))}for(let w=0;w<i;w++){const x=g+w/i*Math.PI*2+k(s,-.07,.07),v=Math.cos(x),S=Math.sin(x),z=-S,y=v,b=l0(n,r,a),M=l0(n+v*d*.56,r-d*.06,a+S*d*.56),P=l0(n+v*d,r+d*.19,a+S*d);C0(e,b,M,o0(.052,.02,h),o0(.032,.012,h),5),C0(o,b.clone().lerp(M,.18),M.clone().add(l0(0,.03,0)),o0(.14,.06,h),o0(.11,.045,h),6),C0(o,M.clone().add(l0(0,.03,0)),P.clone().add(l0(0,.04,0)),o0(.11,.045,h),o0(.042,.018,h),6);const A=Math.max(5,Math.round(d*4.2));for(let q=1;q<=A;q++){const G=q/A,E=G<.56?b.clone().lerp(M,G/.56):M.clone().lerp(P,(G-.56)/.44),I=o0(1,.58,G*.72)*o0(1,.48,h);for(const T of[-1,1]){const R=l0(v*.64+z*T*.74,k(s,.24,.58),S*.64+y*T*.74);Ee(t,E,R,k(s,.34,.48)*I,k(s,.14,.2)*I,k(s,-.55,.55),.03,k(s,.08,.3));const C=l0(v*.42+z*T*.46,k(s,.72,1.08),S*.42+y*T*.46);Ee(t,E.clone().add(l0(0,.03,0)),C,k(s,.24,.36)*I,k(s,.11,.16)*I,k(s,-.7,.7),.025,k(s,.1,.34))}}for(let q=0;q<4;q++){const G=l0(v*.78+z*(q-1.5)*.36,k(s,.55,.98),S*.78+y*(q-1.5)*.36);Ee(t,P,G,o0(.38,.2,h),o0(.15,.09,h),k(s,-.45,.45),.025,k(s,.1,.32))}}}const p=l0(n,l+c-.22,a);C0(o,p,p.clone().add(l0(0,.65,0)),.075,.014,6);for(let m=0;m<10;m++){const h=m*2.39996+s()*.22,r=p.clone().add(l0(Math.cos(h)*.05,m*.06,Math.sin(h)*.05)),d=l0(Math.cos(h)*.32,1,Math.sin(h)*.32);Ee(t,r,d,k(s,.26,.38),k(s,.1,.15),k(s,-.45,.45),.02,k(s,.08,.28))}}function s3(e,o,t,s,n,a,c,l,f){const u=i0(s,n),p=k(t,-.07,.07),m=k(t,-.07,.07),h=t()*Math.PI*2,r=10,d=[0,.16,.38,.58,.75,.87,.94],i=[.94,.98,.94,.82,.64,.38,.18],g=[];for(let b=0;b<d.length;b++){const M=d[b],P=b===0?u-.22:u+a*M,A=s+p*M,q=n+m*M,G=c*i[b],E=[];for(let I=0;I<r;I++){const T=I/r*Math.PI*2+h*.25,R=1+.08*Math.sin(T*2+h+M*3.1)+.05*Math.cos(T*3-h*1.4+M*4.5),C=G*R;E.push([A+Math.cos(T)*C,P,q+Math.sin(T)*C])}g.push(E)}for(let b=0;b+1<g.length;b++){const M=g[b],P=g[b+1];for(let A=0;A<r;A++){const q=(A+1)%r;e.quad(M[q],M[A],P[A],P[q])}}const w=[s+p*.97,u+a*.97,n+m*.97],x=g[g.length-1],v=[0,1,0],S=e.vertex(w,v,0,0);for(let b=0;b<r;b++){const M=(b+1)%r,P=e.vertex(x[M],v,0,0),A=e.vertex(x[b],v,0,0);e.tri(S,P,A)}const z=12;for(let b=0;b<z;b++){const M=.06+b/(z-1)*.88,P=u+a*M,A=s+p*M,q=n+m*M,G=M<.36?o0(.95,.98,M/.36):o0(.98,.22,Math.pow((M-.36)/.64,1.25)),E=c*G,I=8;for(let T=0;T<I;T++){const R=h+b*.48+T/I*Math.PI*2+k(t,-.18,.18),C=Math.cos(R),D=Math.sin(R),j=C*l+D*f>-.15?4:1,W=l0(A+C*E*.9,P,q+D*E*.9),F=-D,O=C;for(let V=0;V<j;V++){const N=W.clone().add(l0(F*k(t,-.16,.16)+C*k(t,-.04,.05),k(t,-.2,.22),O*k(t,-.16,.16)+D*k(t,-.04,.05))),H=l0(C*k(t,.36,.72)+F*k(t,-.34,.34),k(t,.65,1.08),D*k(t,.36,.72)+O*k(t,-.34,.34)),Q=o0(.37,.23,M)*k(t,.84,1.18),h0=Q*k(t,.44,.58);Ee(o,N,H,Q,h0,k(t,-.75,.75),Q*.09,k(t,.1,.46))}}}const y=l0(s+p*.94,u+a*.92,n+m*.94);for(let b=0;b<12;b++){const M=b*2.39996+t()*.35,P=c*k(t,.06,.24),A=y.clone().add(l0(Math.cos(M)*P,k(t,-.14,.16),Math.sin(M)*P)),q=l0(Math.cos(M)*k(t,.28,.55),k(t,.75,1.05),Math.sin(M)*k(t,.28,.55)),G=k(t,.23,.33);Ee(o,A,q,G,G*k(t,.46,.6),k(t,-.8,.8),G*.09,k(t,.12,.44))}}function dr(e,o,t,s,n,a=0){const c=o(e.base.ironGreen),l=o(e.base.steel),f=o(e.base.ceramicWhite),u=i0(t,s)+a;C0(c,l0(t,u-.18-a,s),l0(t,u+.04,s),.075,.075,8),Pe(c,t,s,1,0,-.14,.14,-.14,.14,u-.02,u+.035);for(const d of[-.1,.1])for(const i of[-.1,.1])C0(l,l0(t+d,u+.03,s+i),l0(t+d,u+.055,s+i),.012,.012,6);const p=u+n-.56;C0(c,l0(t,u+.035,s),l0(t,u+.52,s),.095,.068,10),C0(c,l0(t,u+.52,s),l0(t,p,s),.056,.038,10),C0(c,l0(t,u+.49,s),l0(t,u+.55,s),.088,.078,10);const m=p+.09,h=m+.28,r=h+.19;C0(c,l0(t,p,s),l0(t,m,s),.065,.14,6),C0(f,l0(t,m,s),l0(t,h,s),.135,.195,6);for(let d=0;d<6;d++){const i=d/6*Math.PI*2;C0(c,l0(t+Math.cos(i)*.142,m,s+Math.sin(i)*.142),l0(t+Math.cos(i)*.202,h,s+Math.sin(i)*.202),.011,.011,4)}C0(c,l0(t,h,s),l0(t,r,s),.25,.025,6),C0(c,l0(t,r,s),l0(t,r+.08,s),.024,.008,6)}function ur(e,o,t,s,n=.87){const a=o(e.redStripe),c=o(e.base.ironBlack),l=i0(t,s);fa(c,t,l,s,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const f=.074;fa(a,t,l,s,[[f,.01],[f,n*.34],[f,n*.69],[f,n-.042],[f*.94,n-.022],[f*.72,n-.007],[f*.36,n],[0,n+.004]],20,1,n)}function pr(e,o,t,s,n=0){const a=o(e.base.painted),c=o(e.base.lifeRing),l=o(e.redStripe),f=o(e.base.ironBlack),u=o(e.base.steel),p=s[0]-t[0],m=s[1]-t[1],h=Math.hypot(p,m)||1,r=p/h,d=m/h,i=i0(t[0],t[1]),g=i0(s[0],s[1]);Pe(f,t[0],t[1],r,d,-.21,.21,-.19,.19,i-.12,i+.08),Pe(a,t[0],t[1],r,d,-.19,.19,-.17,.17,i+.08,i+1.04),Pe(c,t[0],t[1],r,d,-.2,.2,-.18,.18,i+1.04,i+1.12),C0(u,l0(t[0]-d*.17,i+.95,t[1]+r*.17),l0(t[0]-d*.25,i+.95,t[1]+r*.25),.075,.068,12);const w=-d,x=r,v=.21,S=l0(t[0]+w*v+r*.05,i+.95,t[1]+x*v+d*.05),z=l0(s[0]+w*v-r*.02,g+.95,s[1]+x*v-d*.02),y=S.distanceTo(z),b=t[0]+w*v,M=i+.95,P=t[1]+x*v,A=n*Math.PI/180,q=Math.cos(A),G=Math.sin(A),E=n>0?0:(g-i)/Math.max(.1,y),I=(h0,b0,m0)=>[b+r*(h0*q-b0*G)+w*m0,M+h0*G+b0*q+h0*E,P+d*(h0*q-b0*G)+x*m0],T=2,R=2+y+.04,C=I(-.04,-.045,-.024),D=I(y,-.045,-.024),_=I(y,-.045,.024),j=I(-.04,-.045,.024),W=I(-.04,.045,-.024),F=I(y,.045,-.024),O=I(y,.045,.024),V=I(-.04,.045,.024);l.quadUV(j,_,O,V,[T,0],[R,0],[R,.09],[T,.09]),l.quadUV(D,C,W,F,[R,0],[T,0],[T,.09],[R,.09]),l.quadUV(V,O,F,W,[T,0],[R,0],[R,.05],[T,.05]),l.quadUV(C,D,_,j,[T,0],[R,0],[R,.05],[T,.05]),l.quadUV(_,D,F,O,[R,0],[R+.05,0],[R+.05,.09],[R,.09]),l.quadUV(C,j,V,W,[T,0],[T+.05,0],[T+.05,.09],[T,.09]);const N=s[0]+w*v,H=s[1]+x*v,Q=i0(N,H);Pe(u,N,H,r,d,-.11,.11,-.11,.11,Q-.1,Q+.025),Pe(c,N,H,r,d,-.04,.04,-.04,.04,Q+.025,Q+.91),C0(c,l0(N,Q+.9,H),l0(N+w*.075,Q+1.03,H+x*.075),.018,.014,6),C0(c,l0(N,Q+.9,H),l0(N-w*.075,Q+1.03,H-x*.075),.018,.014,6),Pe(f,N,H,r,d,-.09,-.04,-.04,.04,Q+.52,Q+.64)}function n3(e,o,t){const s=o(e.carPaint),n=o(e.carGlass),a=o(e.tyre),c=o(e.base.steel),l=o(e.base.ironBlack),f=o(e.base.ceramicWhite),u=o(e.base.lifeRing),p=t.length,m=t.width,h=t.height,r=Math.cos(t.angle),d=Math.sin(t.angle),i=-d,g=r,w=p*.31,x=i0(t.x-r*w,t.z-d*w),v=i0(t.x+r*w,t.z+d*w),S=E0=>o0(x,v,E0/(2*w)+.5),z=(E0,x0,ht)=>[t.x+r*E0+i*ht,S(E0)+x0,t.z+d*E0+g*ht],y=(E0,x0,ht,X0,W0)=>[z(E0,W0,ht),z(x0,W0,ht),z(x0,W0,X0),z(E0,W0,X0)],b=(E0,x0,ht=!0)=>{const X0=x0.length,W0=x0[0].length,Q0=Array.from({length:X0},()=>Array.from({length:W0},()=>[0,0,0])),j0=(Z,t0,p0)=>{const Y=x0[Z+1][t0],f0=x0[Z][t0],y0=x0[Z+1][p0],g0=f0[0]-Y[0],M0=f0[1]-Y[1],k0=f0[2]-Y[2],$0=y0[0]-Y[0],L0=y0[1]-Y[1],rt=y0[2]-Y[2],st=M0*rt-k0*L0,N0=k0*$0-g0*rt,tt=g0*L0-M0*$0;for(const[wt,xt]of[[Z+1,t0],[Z,t0],[Z,p0],[Z+1,p0]])Q0[wt][xt][0]+=st,Q0[wt][xt][1]+=N0,Q0[wt][xt][2]+=tt};for(let Z=0;Z+1<X0;Z++)for(let t0=0;t0+1<W0;t0++)j0(Z,t0,t0+1);const U=E0.vertexCount;for(let Z=0;Z<X0;Z++)for(let t0=0;t0<W0;t0++){const p0=Q0[Z][t0],Y=Math.hypot(p0[0],p0[1],p0[2])||1;E0.vertex(x0[Z][t0],[p0[0]/Y,p0[1]/Y,p0[2]/Y],Z/Math.max(1,X0-1),t0/Math.max(1,W0-1))}for(let Z=0;Z+1<X0;Z++)for(let t0=0;t0+1<W0;t0++){const p0=U+(Z+1)*W0+t0,Y=U+Z*W0+t0,f0=U+Z*W0+(t0+1),y0=U+(Z+1)*W0+(t0+1);E0.tri(p0,Y,f0),E0.tri(p0,f0,y0)}if(ht)for(let Z=0;Z+1<X0;Z++)E0.quad(x0[Z+1][W0-1],x0[Z][W0-1],x0[Z][0],x0[Z+1][0]);const X=(Z,t0)=>{let p0=0,Y=0,f0=0;for(const $0 of Z)p0+=$0[0],Y+=$0[1],f0+=$0[2];const y0=[p0/W0,Y/W0,f0/W0],g0=t0?[r,0,d]:[-r,0,-d],M0=E0.vertex(y0,g0,0,0),k0=E0.vertexCount;for(let $0=0;$0<W0;$0++){const L0=t0?X0-1:0,rt=Q0[L0][$0],st=Math.hypot(rt[0],rt[1],rt[2])||1;let N0=g0[0]*.65+rt[0]/st*.35,tt=g0[1]*.65+rt[1]/st*.35,wt=g0[2]*.65+rt[2]/st*.35;const xt=Math.hypot(N0,tt,wt)||1;E0.vertex(Z[$0],[N0/xt,tt/xt,wt/xt],0,0)}for(let $0=0;$0<W0;$0++){const L0=($0+1)%W0;t0?E0.tri(M0,k0+$0,k0+L0):E0.tri(M0,k0+L0,k0+$0)}};X(x0[0],!1),X(x0[X0-1],!0)},M=(E0,x0,ht,X0,W0,Q0,j0,U,X,Z,t0,p0,Y)=>[z(E0,x0,-ht),z(E0,X0,-W0),z(E0,Q0,-j0),z(E0,U,-X),z(E0,Z,-t0),z(E0,p0,-Y),z(E0,p0,Y),z(E0,Z,t0),z(E0,U,X),z(E0,Q0,j0),z(E0,X0,W0),z(E0,x0,ht)],P=h>1.53,A=h<=1.47,q=P?.325:.295,G=.2,E=m*.5,I=p*.5,T=P?.24:.2,R=P?.92:.83,C=P?.86:.76,D=P?.66:.57,_=P?.92:A?.86:.81;for(const E0 of[-1,1]){const x0=E0*w,ht=S(x0)+q;for(const X0 of[-1,1]){const W0=X0*(E-.018),Q0=W0-X0*G,j0=l0(t.x+r*x0+i*Q0,ht,t.z+d*x0+g*Q0),U=l0(t.x+r*x0+i*W0,ht,t.z+d*x0+g*W0);C0(a,j0,U,q,q,18);const X=W0+X0*.016,Z=Q0-X0*.035;C0(l,l0(t.x+r*x0+i*Z,ht+.022,t.z+d*x0+g*Z),l0(t.x+r*x0+i*X,ht+.022,t.z+d*x0+g*X),q*1.13,q*1.09,16);const t0=l0(t.x+r*x0+i*(W0-X0*.006),ht,t.z+d*x0+g*(W0-X0*.006)),p0=l0(t.x+r*x0+i*(W0+X0*.015),ht,t.z+d*x0+g*(W0+X0*.015));C0(c,t0,p0,q*.68,q*.6,16);const Y=l0(t.x+r*x0+i*(W0+X0*.022),ht,t.z+d*x0+g*(W0+X0*.022));C0(l,p0,Y,q*.22,q*.16,10)}}bo(l,y(-I+.14,I-.14,-E+.16,E-.16,T-.04),y(-I+.1,I-.1,-E+.1,E-.1,T+.08)),s.seed=t.seed;const j=I*.43,W=A||P?-I+.28:-I*.64,F=o0(j,I-.22,.38),O=o0(j,I-.16,.74),V=[M(-I,T+.1,E*.64,T+.17,E*.76,.52,E*.81,_-.16,E*.78,_-.06,E*.7,_-.03,E*.48),M(-I+.13,T+.03,E*.82,T+.09,E*.93,.55,E*.97,_-.09,E*.94,_-.01,E*.86,_+.02,E*.66),M(W,T,E*.89,T+.06,E*.97,.56,E,R-.08,E*.98,R,E*.91,R+.03,E*.72),M(o0(W,j,.34),T,E*.9,T+.06,E*.98,.55,E,R-.08,E*.98,R,E*.91,R+.025,E*.74),M(o0(W,j,.72),T,E*.9,T+.06,E*.98,.55,E,R-.08,E*.97,R-.01,E*.9,R+.02,E*.72),M(j,T,E*.89,T+.06,E*.97,.54,E,C-.06,E*.96,C+.01,E*.88,C+.055,E*.62),M(F,T+.01,E*.88,T+.07,E*.96,.51,E*.98,o0(C,D,.3)-.05,E*.93,o0(C,D,.28),E*.84,o0(C,D,.24)+.048,E*.56),M(O,T+.02,E*.84,T+.08,E*.92,.47,E*.94,o0(C,D,.74)-.04,E*.88,o0(C,D,.74)+.01,E*.78,o0(C,D,.72)+.045,E*.5),M(I-.13,T+.04,E*.76,T+.1,E*.86,.44,E*.89,D-.02,E*.82,D+.025,E*.72,D+.04,E*.44),M(I,T+.09,E*.58,T+.15,E*.69,.41,E*.74,D-.07,E*.68,D-.03,E*.58,D-.015,E*.34)];b(s,V,!0);const N=I*.06,H=P?-I+.34:A?-I+.42:-I*.44,Q=o0(H,N,.52),h0=P?-I+.14:A?-I+.16:-I*.64,b0=j-.01,m0=E*.88,q0=E*.69,B0=E*.5,F0=h-.06,ct=(E0,x0,ht,X0,W0,Q0,j0)=>[z(E0,x0,-W0),z(E0,ht,-Q0),z(E0,X0,-j0),z(E0,X0,j0),z(E0,ht,Q0),z(E0,x0,W0)],w0=o0(R,F0,.54),nt=o0(m0,q0,.46)+.025;b(n,[ct(h0,R-.02,R+.04,R+.08,m0*.82,m0*.78,m0*.7),ct(o0(h0,H,.65),R-.02,o0(R,F0,.48),o0(R,F0,.82),m0*.94,nt*.94,q0*.96),ct(H+.06,R-.02,w0,F0-.008,m0,nt,q0),ct(Q,R-.02,w0+.01,F0+.006,m0,nt+.01,q0+.008),ct(N-.04,R-.02,w0,F0-.01,m0*.98,nt*.98,q0*.98),ct(o0(N,b0,.58),R-.02,o0(R,F0,.36),o0(R,F0,.56),m0*.94,m0*.86,q0*.95),ct(b0,R-.02,R+.03,R+.06,m0*.84,m0*.78,m0*.68)],!1);const lt=(E0,x0,ht,X0,W0)=>[z(E0,x0-.018,-X0),z(E0,x0,-X0*.94),z(E0,o0(x0,ht,.68),-o0(X0,W0,.55)),z(E0,ht,-W0),z(E0,ht,W0),z(E0,o0(x0,ht,.68),o0(X0,W0,.55)),z(E0,x0,X0*.94),z(E0,x0-.018,X0)];b(s,[lt(H-.04,F0-.018,h-.038,q0*.98,B0*.92),lt(H+.18,F0+.002,h-.006,q0+.014,B0+.02),lt(Q,F0+.012,h+.008,q0+.018,B0+.025),lt(N-.16,F0+.004,h-.008,q0+.012,B0+.015),lt(N+.04,F0-.02,h-.044,q0*.97,B0*.9)],!0);for(const E0 of[-1,1]){const x0=E0*(m0*.85),ht=E0*(q0*.96),X0=E0*(m0*.96),W0=E0*(q0*.98);C0(s,l0(...z(b0,R-.01,x0)),l0(...z(N,F0,ht)),.032,.026,8);const Q0=o0(H,N,.5);C0(l,l0(...z(Q0,R-.01,X0)),l0(...z(Q0,F0,W0)),.03,.026,8),C0(s,l0(...z(h0+.05,R-.01,X0)),l0(...z(H+.04,F0,W0)),.052,.042,8);const j0=j-.16,U=l0(...z(j0,R+.01,E0*(E*.91))),X=l0(...z(j0-.03,R+.048,E0*(E+.1)));C0(l,U,X,.016,.014,6);const Z=Math.min(E0*(E+.03),E0*(E+.14)),t0=Math.max(E0*(E+.03),E0*(E+.14)),p0=Math.min(E0*(E+.045),E0*(E+.125)),Y=Math.max(E0*(E+.045),E0*(E+.125));bo(s,y(j0-.08,j0+.02,Z,t0,R+.018),y(j0-.06,j0+.01,p0,Y,R+.095))}bo(l,y(I-.09,I-.002,-.44,.44,T+.08),y(I-.1,I+.004,-.4,.4,T+.18)),bo(l,y(I-.09,I+.005,-.33,.33,D-.155),y(I-.11,I-.008,-.3,.3,D-.055));for(const E0 of[-1,1]){const x0=E0*.33,ht=E0*(E*.77),X0=E0*(E*.95),W0=Math.min(x0,ht),Q0=Math.max(x0,ht),j0=D-.135,U=D-.048;bo(l,y(I-.11,I+.002,W0,Q0,j0-.014),y(I-.13,I-.012,W0,Q0,U+.014));const X=E0>0?[z(I+.008,j0,x0),z(I-.045,j0+.01,ht)]:[z(I-.045,j0+.01,ht),z(I+.008,j0,x0)],Z=E0>0?[z(I-.012,U,x0),z(I-.07,U+.015,ht)]:[z(I-.07,U+.015,ht),z(I-.012,U,x0)];f.quad(X[1],X[0],Z[0],Z[1]);const t0=z(I-.045,j0+.01,ht),p0=z(I-.23,j0+.042,X0),Y=z(I-.07,U+.015,ht),f0=z(I-.26,U+.048,X0);E0>0?f.quad(p0,t0,Y,f0):f.quad(t0,p0,f0,Y);const y0=E0*(E*.81),g0=E0*(E*.965),M0=_-.21,k0=_-.09,$0=Math.min(x0,y0),L0=Math.max(x0,y0);bo(l,y(-I-.006,-I+.08,$0,L0,M0-.012),y(-I+.006,-I+.095,$0,L0,k0+.012));const rt=z(-I-.01,M0,x0),st=z(-I+.042,M0+.01,y0),N0=z(-I+.01,k0,x0),tt=z(-I+.064,k0+.01,y0);E0>0?u.quad(rt,st,tt,N0):u.quad(st,rt,N0,tt);const wt=z(-I+.23,M0+.025,g0),xt=z(-I+.24,k0+.025,g0);E0>0?u.quad(st,wt,xt,tt):u.quad(wt,st,tt,xt)}bo(l,y(-I-.002,-I+.09,-E*.6,E*.6,T+.08),y(-I+.008,-I+.1,-E*.64,E*.64,T+.17)),bo(f,y(I-.025,I+.01,-.23,.23,T+.16),y(I-.03,I+.008,-.23,.23,T+.255)),bo(f,y(-I-.01,-I+.025,-.23,.23,T+.2),y(-I-.008,-I+.03,-.23,.23,T+.295))}function B1(e,o,t,s,n,a,c,l,f,u,p){const m=t(e),h=t(o.base.ironBlack),r=t(o.tyre),d=-c,i=a,g=p??i0(s,n),w=l*.5,x=f*.5;for(const S of[-1,1])for(const z of[-1,1]){const y=s+a*S*(w-.16)+d*z*(x-.16),b=n+c*S*(w-.16)+i*z*(x-.16);C0(r,l0(y-a*.03,g+.1,b-c*.03),l0(y+a*.03,g+.1,b+c*.03),.1,.1,8)}const v=(S,z,y)=>[s+a*S+d*y,g+z,n+c*S+i*y];bo(m,[v(-w+.07,.18,-x+.07),v(w-.07,.18,-x+.07),v(w-.07,.18,x-.07),v(-w+.07,.18,x-.07)],[v(-w+.02,u-.16,-x+.02),v(w-.02,u-.16,-x+.02),v(w-.02,u-.16,x-.02),v(-w+.02,u-.16,x-.02)]),Pe(m,s,n,a,c,-w-.02,w+.02,-x-.02,x+.02,g+u-.16,g+u-.08),bo(m,[v(-w,u-.08,-x),v(w,u-.08,-x),v(w,u-.08,x),v(-w,u-.08,x)],[v(-w+.1,u,-x+.08),v(w-.1,u,-x+.08),v(w-.1,u,x-.08),v(-w+.1,u,x-.08)]);for(const S of[-1,1])C0(h,l0(s+a*S*(w-.02),g+u*.56,n+c*S*(w-.02)),l0(s+a*S*(w+.07),g+u*.56,n+c*S*(w+.07)),.032,.028,6);Pe(h,s,n,a,c,-w*.6,w*.6,x+.01,x+.05,g+u-.14,g+u-.1)}function a3(e,o,t,s,n,a){const c=o(e.greenIgloo),l=o(e.base.ironBlack),f=o(e.base.steel),u=i0(t,s);C0(l,l0(t,u-.08,s),l0(t,u+.1,s),.74,.72,12);const p=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let d=0;d+1<p.length;d++)C0(c,l0(t,u+p[d][0],s),l0(t,u+p[d+1][0],s),p[d][1],p[d+1][1],12);C0(f,l0(t,u+1.63,s),l0(t,u+1.78,s),.06,.04,8);const m=Math.hypot(n,a)||1,h=n/m,r=a/m;C0(l,l0(t+h*.56,u+1.16,s+r*.56),l0(t+h*.69,u+1.2,s+r*.69),.14,.13,10)}function c3(e,o,t,s,n,a){const c=o(e.base.timberBench),l=o(e.base.ironBlack),f=i0(t,s),u=Math.hypot(n,a)||1,p=n/u,h=a/u,r=-p,d=1.55;for(let i=0;i<4;i++){const g=-.15+i*.105;Pe(c,t,s,h,r,-d*.5,d*.5,g-.044,g+.044,f+.425,f+.458)}for(let i=0;i<3;i++){const g=-.22-i*.025,w=f+.54+i*.115;Pe(c,t,s,h,r,-d*.5,d*.5,g-.016,g+.016,w,w+.088)}for(const i of[-d*.5+.14,d*.5-.14])Pe(l,t,s,h,r,i-.024,i+.024,.15,.2,f-.08,f+.44),Pe(l,t,s,h,r,i-.024,i+.024,-.25,-.2,f-.08,f+.86),Pe(l,t,s,h,r,i-.02,i+.02,-.22,.19,f+.39,f+.43),Pe(l,t,s,h,r,i-.022,i+.022,-.22,.18,f+.61,f+.645),Pe(l,t,s,h,r,i-.018,i+.018,.14,.18,f+.43,f+.62)}function r3(e,o,t,s,n,a){const c=o(e.base.steel),l=o(e.base.ceramicWhite),f=o(e.base.ironBlack),u=o(e.carGlass),p=i0(t,s),m=Math.hypot(n,a)||1,h=n/m,r=a/m,d=r,i=-h,g=3.25;C0(c,l0(t,p-.15,s),l0(t,p+g,s),.042,.036,10);const w=p+.84,x=p+2.28;Pe(c,t,s,d,i,-.37,.37,.04,.072,w-.02,x+.02),Pe(l,t,s,d,i,-.34,.34,.072,.08,w,x),Pe(l,t,s,d,i,-.34,.34,.032,.04,w,x),Pe(f,t,s,d,i,-.055,.055,.02,.14,p+2.7,p+2.79);const v=p+g;C0(f,l0(t,v-.02,s),l0(t+h*.42,v+.13,s+r*.42),.034,.028,6);const S=t+h*.44,z=s+r*.44,y=v+.14,b=(M,P,A)=>[S+d*M+h*A,y+P+A*.3,z+i*M+r*A];bo(f,[b(-.14,-.025,-.34),b(.14,-.025,-.34),b(.14,-.025,.34),b(-.14,-.025,.34)],[b(-.14,.025,-.34),b(.14,.025,-.34),b(.14,.025,.34),b(-.14,.025,.34)]),bo(u,[b(-.12,.025,-.31),b(.12,.025,-.31),b(.12,.025,.31),b(-.12,.025,.31)],[b(-.12,.034,-.31),b(.12,.034,-.31),b(.12,.034,.31),b(-.12,.034,.31)]),bo(l,[b(-.1,-.034,.02),b(.1,-.034,.02),b(.1,-.034,.3),b(-.1,-.034,.3)],[b(-.1,-.024,.02),b(.1,-.024,.02),b(.1,-.024,.3),b(-.1,-.024,.3)])}function i3(e,o,t,s,n,a){const c=o(e.base.steel),l=o(e.disabledBlue),f=o(e.sign("wheelchair")),u=i0(t,s),p=Math.hypot(n,a)||1,m=n/p,h=a/p,r=h,d=-m,i=2.15;C0(c,l0(t,u-.14,s),l0(t,u+i,s),.032,.03,12);const g=.25,w=u+i-.5,x=u+i;Pe(c,t,s,r,d,-g,g,.024,.042,w,x),Pe(l,t,s,r,d,-.242,g-.008,.042,.05,w+.008,x-.008);const v=(z,y,b)=>[t+r*z+m*b,y,s+d*z+h*b],S=g-.008;f.quadUV(v(-S,w+.008,.052),v(S,w+.008,.052),v(S,x-.008,.052),v(-S,x-.008,.052),[0,0],[1,0],[1,1],[0,1])}function l3(e,o){var u;const t=gt(39601),s=o(e.base.bark),n=o(e.base.palmBark),a=o(e.base.timberGreen),c=o(e.base.foliageCore),l=o(e.leaf),f=ba(t,.55,(p,m,h,r,d)=>C0(s,p,m,h,r,d),(p,m,h,r,d,i,g)=>za(l,p,m,h,r,d,i,g));{const[p,m]=oa,h=.16;fr(c,l,t,p,m,4.45,.85,.78,36,h,.14,.4);const r=vs.island.tallPalm;ds(n,a,l,t,r.x,r.z,r.height,18);const d=vs.island.euphorbia;J5(s,a,t,d.x,d.z,d.height,h);for(const i of vs.island.plants){const[g,w]=i.at;mn(n,a,l,t,g,w,i.scale,h)}for(const[i,g,w]of[[p+1.55,m-1.25,.95],[p-1.35,m+1.85,.85],[p+2,m+.15,.8]])Ua(s,l,t,i,g,w,h)}{const p=vs.centreRowPalms.items,m=[9.6,10.6,9.1,11,8.6,10.1];for(let y=0;y<y1.length;y++){const[b,M]=y1[y],P=(u=p[y])==null?void 0:u.at,A=Number.isFinite(b)?b:P?P[0]:-80,q=Number.isFinite(M)?M:P?P[1]:-30;ds(n,a,l,t,A,q,m[y%m.length],16)}gn(c,l,t,[ne(123,-1.35),ne(126.2,-1.35),ne(129.3,-1.35)],.76,1.24,!1,.56,.16,.44,0),gn(c,l,t,[ne(129,-1.35),ne(129,-3.1),ne(129,-4.85)],.72,.94,!1,.56,.1,.34,0);const h=an.junctionLawn,[r,d]=ne(h.pollardedTree.s,h.pollardedTree.o);e3(s,t,r,d);{const[y,b]=ne(129.6,-6.4),M=i0(y,b),P=(I,T,R)=>l0(y+I,M+T,b+R);so(s,[P(0,-.18,0),P(.05,.55,.04),P(.09,1.25,-.02),P(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const A=P(.02,1.85,-.06),q=[.2,1.85,3.45,5.05];for(const I of q){const T=k(t,.95,1.35),R=A.clone().add(l0(Math.cos(I)*T*.55,k(t,.45,.72),Math.sin(I)*T*.55)),C=A.clone().add(l0(Math.cos(I)*T,k(t,.95,1.32),Math.sin(I)*T));so(s,[A,R,C],[.095,.062,.028],8,2),vn(c,C.x,C.y+.12,C.z,.55,.36,.55,8,5);for(let D=0;D<18;D++){const _=D*2.39996+t()*.4,j=k(t,-.25,.85),W=Math.cos(j),F=l0(Math.cos(_)*W,Math.sin(j),Math.sin(_)*W),O=C.clone().addScaledVector(F,k(t,.12,.58)),V=k(t,.24,.36);Ee(l,O,F,V,V*.58,k(t,-1,1),.03,k(t,.38,.78))}}vn(c,y,M+3.2,b,.92,.42,.92,10,6);for(let I=0;I<26;I++){const T=I*2.39996+t()*.35,R=k(t,.15,1.45),C=l0(y+Math.cos(T)*R,M+k(t,2.85,3.68),b+Math.sin(T)*R),D=l0(Math.cos(T)*.75,k(t,.1,.85),Math.sin(T)*.75),_=k(t,.24,.38);Ee(l,C,D,_,_*.56,k(t,-1.1,1.1),.03,k(t,.4,.8))}const[G,E]=ne(129.1,-7.2);wn(a,l,t,G,E,.52)}const[i,g]=ne(h.featheryTree.s,h.featheryTree.o);us(s,l,t,i,g,4.6,2.1,.34,.74,.18,5);const[w,x]=ne(h.birdOfParadise.s,h.birdOfParadise.o);wn(a,l,t,w,x,.8);const[v,S]=an.junctionLantern.at,z=Math.max(.14,Va(v,S)+.055-i0(v,S));dr(e,o,v,S,an.junctionLantern.height,z);for(const y of vs.westStripTrees.items){const[b,M]=y.at,P=Va(b,M);y.kind==="palm"?ds(n,a,l,t,b,M,9.4*y.scale,16,P):us(s,l,t,b,M,5.8*y.scale,2.5*y.scale,.26,.64,.19,4,P)}for(const[y,b]of[[10,24],[32,46],[54,68],[82,95]])j1(c,s,l,t,[ws(y,3.65),ws(b,3.65)],.55,.65,!1,0,.16,.38,Va)}{const p=o(e.plaster),m=o(e.base.timberDark),h=o(e.base.ironBlack),r=-42.75,d=-41.25,i=7.75,[g,w]=qe(0,0),[x,v]=qe(0,-1),S=Math.hypot(x-g,v-w)||1,z=(x-g)/S,y=(v-w)/S,b=(T,R)=>{const C=Math.abs(R-T),D=[],_=Math.max(2,Math.round(C/4));for(let V=0;V<=_;V++)D.push(qe(o0(T,R,V/_),i));gn(c,l,t,D,1.04,3.65,!1,0,.1,.42,0);const j=T+.4,W=R-.4;if(W<=j)return;const O=Math.max(2,Math.round((W-j)/1.18)+1);for(let V=0;V<O;V++){const N=O>1?V/(O-1):.5,H=o0(j,W,N),Q=V===0||V===O-1,h0=Q?.04:k(t,0,.16),[b0,m0]=qe(H,i+h0),q0=5.1+.55*Math.sin(H*.14+.5)+.32*Math.cos(H*.33)+k(t,-.28,.34),B0=Math.max(4.35,Math.min(6.1,q0)),F0=Q?.6:k(t,.6,.7);s3(c,l,t,b0,m0,B0,F0,z,y)}};b(-98,r-.38),b(d+.38,-11.2);{const T=qe(r,i),R=qe(d,i),C=R[0]-T[0],D=R[1]-T[1],_=Math.hypot(C,D)||1,j=C/_,W=D/_,F=qe((r+d)*.5,i),O=i0(F[0],F[1]);for(const N of[r-.18,d+.18]){const[H,Q]=qe(N,i-.1),h0=i0(H,Q);Pe(p,H,Q,j,W,-.18,.18,-.2,.2,h0-.16,h0+2.28),Pe(p,H,Q,j,W,-.22,.22,-.24,.24,h0+2.28,h0+2.36)}const V=9;for(let N=0;N<V;N++){const H=o0(-_*.48,_*.48,N/V),Q=o0(-_*.48,_*.48,(N+.86)/V);Pe(m,F[0],F[1],j,W,H,Q,-.028,.028,O+.05,O+2.02)}Pe(m,F[0],F[1],j,W,-_*.49,_*.49,-.045,.045,O+.35,O+.47),Pe(m,F[0],F[1],j,W,-_*.49,_*.49,-.045,.045,O+1.56,O+1.68),Pe(h,F[0],F[1],j,W,_*.34,_*.46,-.06,.06,O+1.02,O+1.12)}const M=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[T,R,C,D]of M)t3(s,l,t,T,R,C,D,.34);for(const T of vs.eastRoadTrees.items.slice(0,4)){const[R,C]=T.at;us(s,l,t,R,C,9.2*T.scale,3.1*T.scale,.22,.52,.24,5)}const[P,A]=[-100.4,-70.6];ds(n,a,l,t,P,A,11.2,18,i0(P,A)+.195);const[q,G]=qe(2.6,-5.6),[E,I]=qe(8.2,-4.4);ds(n,a,l,t,q,G,11.8,18),ds(n,a,l,t,E,I,10.6,16)}{const p=wo.parterre.corners,[m,h,r,d]=p,i=(m[0]+h[0]+r[0]+d[0])/4,g=(m[1]+h[1]+r[1]+d[1])/4,w=h[0]-m[0],x=h[1]-m[1],v=Math.hypot(w,x)||1,S=w/v,z=x/v,y=d[0]-m[0],b=d[1]-m[1],M=Math.hypot(y,b)||1,P=y/M,A=b/M,q=v*.5,G=M*.5,E=(U,X)=>[i+S*U+P*X,g+z*U+A*X],I=wo.parterre.hedge.inset,T=q-I,R=G-I;j1(c,s,l,t,[E(-T,-R),E(T,-R),E(T,R),E(-T,R)],.55,.65,!0,.04,.14,.36);const[C,D]=wo.parterre.fountain.centre;fr(c,l,t,C,D,wo.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const U of[-1,1])for(const X of[-1,1]){const Z=[E(U*(T-1.15),X*(R-1.25)),E(U*.9,X*(R-1.25)),E(U*.9,X*3.8),E(U*(T-1.15),X*1.6)];j1(c,s,l,t,Z,.32,.44,!0,.04,.14,.38);const[t0,p0]=E(U*(T-2),X*(R-2.3));f.shrub(l0(t0,i0(t0,p0)-.1,p0),U*2+X,.52,.55,1.68)}const[_,j]=wo.parterre.nwCorner.topiaryAt,W=i0(_,j);C0(s,l0(_,W-.14,j),l0(_,W+.55,j),.13,.1,8),C0(c,l0(_,W+.42,j),l0(_,W+1.38,j),.56,.54,12);for(let U=0;U<18;U++){const X=U/18*Math.PI*2,Z=W+.48+U%3*.32;ha(s,l,t,l0(_,Z,j),l0(Math.cos(X),.25,Math.sin(X)).normalize(),.52,.22,.12,4,.12,.34)}const[F,O]=wo.parterre.nwCorner.yuccaAt;Ua(s,l,t,F,O,.72);const V=.18;gn(c,l,t,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,V,.12,.38,2),gn(c,l,t,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,V,.12,.38,2);for(const U of vs.southEnd.plants){const[X,Z]=U.at;U.kind==="norfolk_pine"?o3(s,c,l,t,X,Z,13.5):U.kind==="fan_palm"?mn(n,a,l,t,X,Z,U.scale,V):U.kind==="bird_of_paradise"?wn(a,l,t,X,Z,U.scale*1.12,V):ds(n,a,l,t,X,Z,9.2*U.scale,16,i0(X,Z)+V)}wn(a,l,t,-47.4,32.2,1.18,V),wn(a,l,t,-48.6,33.3,1.05,V),mn(n,a,l,t,-49.7,33.6,.88,V),mn(n,a,l,t,-55.4,34.6,.86,V),Ua(s,l,t,-47,32.5,.78,V);const Q=wo.courtyard;us(s,l,t,Q.shadeTree.at[0],Q.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),ds(n,a,l,t,Q.officePalm.at[0],Q.officePalm.at[1],10.6,16);for(const U of Q.southPalms)mn(n,a,l,t,U.at[0],U.at[1],U.scale);const[h0,b0]=Ne.binYard.front,m0=b0[0]-h0[0],q0=b0[1]-h0[1],B0=Math.hypot(m0,q0)||1,F0=m0/B0,ct=q0/B0,w0=-.8547,nt=.5191,lt=(U,X)=>[h0[0]+F0*U+w0*X,h0[1]+ct*U+nt*X],E0=i0((h0[0]+b0[0])*.5,(h0[1]+b0[1])*.5),x0=E0+2.72;for(const[U,X]of[[3.75,.34],[10.4,-.32]]){const[Z,t0]=lt(U,X),[p0,Y]=lt(U+.15,X*.6),[f0,y0]=lt(U+.3,.02),g0=l0(Z,i0(Z,t0)-.16,t0),M0=l0(p0,E0+1.35,Y),k0=l0(f0,x0+.12,y0);so(s,[g0,M0,k0],[.09,.068,.05],10,2)}{const[X,Z]=lt(.25,.04);let t0=l0(X,x0+.12,Z);for(let p0=1;p0<=12;p0++){const Y=o0(.25,13.85,p0/12),[f0,y0]=lt(Y,.05+.08*Math.sin(Y*1.1)),g0=l0(f0,x0+.12+.07*Math.cos(Y*1.4),y0);C0(s,t0,g0,.042,.034,6),t0=g0}}const ht=36;for(let U=0;U<ht;U++){const X=U/(ht-1),Z=o0(.28,13.82,X),[t0,p0]=lt(Z,.1+.07*Math.sin(Z*1.35)),Y=Math.exp(-Math.pow((Z-4.8)/2.6,2))*.14,f0=.8+.15*Math.sin(Z*.85+.3)+.1*Math.cos(Z*1.95-.6)+Y+k(t,-.05,.05),y0=Math.max(.62,Math.min(1.12,f0)),g0=k(t,.44,.62);vn(c,t0+w0*.06,x0+y0*.36,p0+nt*.06,.34,y0*.42,.34,8,5);for(let k0=0;k0<32;k0++){const $0=k0*2.39996+t()*.45,L0=k(t,-.12,.96),rt=Math.cos(L0),st=l0(Math.cos($0)*rt,Math.sin(L0),Math.sin($0)*rt),N0=k(t,-.34,.34),tt=k(t,-.32,g0*.82),wt=k(t,.02,y0*.92),xt=l0(t0+F0*N0+w0*tt,x0+wt,p0+ct*N0+nt*tt),Vt=k0%6===0,kt=Vt?k(t,.12,.17):k(t,.14,.2);Ee(l,xt,st,kt,kt*k(t,.62,.78),k(t,-1.3,1.3),kt*.13,Vt?k(t,1.06,1.44):k(t,.22,.62))}const M0=.44+.08*Math.sin(Z*1.4+.9)+k(t,-.05,.06);for(let k0=0;k0<16;k0++){const $0=(k0+k(t,.05,.95))/16,L0=-$0*M0,rt=o0(.4,.16,$0)+k(t,-.05,.07),st=k(t,-.26,.26),N0=l0(t0+F0*st+w0*rt,x0+.14+L0,p0+ct*st+nt*rt),tt=l0(w0*k(t,.32,.78)+F0*k(t,-.45,.45),k(t,-.96,-.22),nt*k(t,.32,.78)+ct*k(t,-.45,.45)),wt=k0%6===1,xt=wt?k(t,.11,.16):k(t,.13,.19);Ee(l,N0,tt,xt,xt*k(t,.6,.76),k(t,-1.1,1.1),xt*.13,wt?k(t,1.06,1.44):k(t,.22,.6))}for(let k0=0;k0<7;k0++){const $0=(k0+.5)/7,L0=l0(t0-w0*k(t,.18,.36)+F0*k(t,-.22,.22),x0+.14-$0*.36,p0-nt*k(t,.18,.36)+ct*k(t,-.22,.22)),rt=l0(-w0*.55+F0*k(t,-.35,.35),k(t,-.75,.15),-nt*.55+ct*k(t,-.35,.35)),st=k0===0,N0=k(t,.13,.19);Ee(l,L0,rt,N0,N0*.68,k(t,-1,1),N0*.12,st?k(t,1.08,1.42):k(t,.24,.56))}}const X0=Ne.binStoreDetails.front.shrub;j1(c,s,l,t,[lt(X0.from,.48),lt(X0.to,.48)],X0.depth,X0.height,!1,0,.12,.34);const W0=Ne.binStoreDetails.front.planter,[Q0,j0]=lt(W0.t,.375);f.shrub(l0(Q0,E0+.42,j0),9.1,W0.plantHeight,.42,1.24)}{const[p,m]=po.barriers;pr(e,o,p.pivot,p.restPost,0),p.bollard&&ur(e,o,p.bollard[0],p.bollard[1],.87),pr(e,o,m.pivot,m.restPost,68);const[h,r]=To.lantern.at;dr(e,o,h,r,3.55,.05);{const W0=ms.frame.origin,Q0=ms.frame.toward,j0=Jt(W0,[Q0[0]-W0[0],Q0[1]-W0[1]]),U=(X,Z)=>n0(j0,X,1.25);gn(c,l,t,[U(.85),U(3.55),U(6.2)],.54,.72,!1,.58,.14,.38,0)}{const W0=To.juanGrisMouth.planter,[Q0,j0]=W0.at,U=i0(Q0,j0);f.climber(l0(Q0,U+W0.height-.12,j0),l0(Q0-.15,U+1.05,j0-.1),l0(Q0-.42,U+1.78,j0-.2),1.26);for(let X=0;X<26;X++){const Z=X/26,t0=l0(Q0-Z*.48+k(t,-.18,.18),U+W0.height+.16+Z*1.18,j0-Z*.22+k(t,-.12,.18)),p0=l0(k(t,-.6,.6),k(t,-.35,.75),k(t,.2,.9)),Y=X%4===0,f0=Y?k(t,.11,.16):k(t,.12,.18);Ee(l,t0,p0,f0,f0*.68,k(t,-1.1,1.1),.02,Y?k(t,1.06,1.44):k(t,.24,.58))}}{us(s,l,t,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const W0=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[Q0,j0]=To.juanGrisMouth.plaque.face;for(let X=0;X+1<W0.length;X++){const Z=W0[X],t0=W0[X+1],p0=4;for(let Y=0;Y<p0;Y++){const f0=(Y+.5)/p0,y0=o0(Z[0],t0[0],f0)-Q0*.14,g0=o0(Z[1],t0[1],f0)-j0*.14,M0=i0(y0,g0)+1.96;vn(c,y0,M0+.18,g0,.28,.22,.28,7,4);for(let k0=0;k0<19;k0++){const $0=k0%4===0,L0=l0(y0+k(t,-.35,.35)+Q0*k(t,-.22,.28),M0+k(t,-.22,.52),g0+k(t,-.35,.35)+j0*k(t,-.22,.28)),rt=l0(Q0*k(t,-.2,.85)+k(t,-.4,.4),k(t,-.45,.85),j0*k(t,-.2,.85)+k(t,-.4,.4)),st=$0?k(t,.12,.17):k(t,.13,.2);Ee(l,L0,rt,st,st*.7,k(t,-1.2,1.2),st*.12,$0?k(t,1.06,1.44):k(t,.22,.6))}}}const U=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[X,Z,t0]of U)ds(n,a,l,t,X,Z,t0,16);us(s,l,t,-118.2,-66,4.9,2.2,.22,.56,.18,5),us(s,l,t,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const d=.195,i=.22;for(const W0 of To.planting){const[Q0,j0]=W0.at;W0.kind==="bird_of_paradise"?wn(a,l,t,Q0,j0,W0.scale,d):W0.kind==="cycad"?mn(n,a,l,t,Q0,j0,W0.scale*.65,d):W0.kind==="feathery_tree"?us(s,l,t,Q0,j0,5.4*W0.scale,2.3*W0.scale,.32,.68,.17,4,i0(Q0,j0)+d):W0.kind==="bougainvillea"&&f.shrub(l0(Q0,i0(Q0,j0)+i-.04,j0),Q0,1.2*W0.scale,.85*W0.scale,1.28)}{const W0=Pr.surfaces.find(X=>X.id==="picasso-entry-planter"),Q0=(W0==null?void 0:W0.outline)??[],j0=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],U=o(e.base.bark);for(const[X,Z,t0]of j0){const p0=i0(X,Z)+i;vn(U,X,p0+.02,Z,t0*.92,.075,t0*.92,8,4),vn(c,X,p0+t0*.32,Z,t0*.72,t0*.42,t0*.72,8,5);for(let Y=0;Y<22;Y++){const f0=Y*2.39996+t()*.5,y0=t0*k(t,.1,.95),g0=p0+k(t,.05,t0*.88),M0=l0(X+Math.cos(f0)*y0,g0,Z+Math.sin(f0)*y0),k0=l0(Math.cos(f0)*k(t,.35,.95),k(t,.25,.95),Math.sin(f0)*k(t,.35,.95)),$0=Y%5===0,L0=$0?k(t,.09,.14):k(t,.11,.18);Ee(l,M0,k0,L0,L0*.72,k(t,-1.1,1.1),.02,$0?k(t,1.08,1.44):k(t,.16,.56))}}for(const[X,Z]of Q0){const t0=o0(X,-112,.28),p0=o0(Z,-64.3,.28);if(Math.hypot(t0- -111.8,p0- -64.1)<.42)continue;const Y=i0(t0,p0)+i;for(let f0=0;f0<8;f0++){const y0=f0*2.39996+t()*.4,g0=l0(t0+Math.cos(y0)*.14,Y+k(t,.04,.18),p0+Math.sin(y0)*.14),M0=l0(Math.cos(y0)*.7,k(t,.3,.9),Math.sin(y0)*.7),k0=k(t,.1,.16);Ee(l,g0,M0,k0,k0*.7,k(t,-1,1),.018,f0===0?k(t,1.1,1.42):k(t,.18,.54))}}}for(const W0 of Lr)n3(e,o,W0);const[g,w]=po.southRow.points,x=Jt(g,[w[0]-g[0],w[1]-g[1]]),[v,S]=n0(x,6.35,2.05);i3(e,o,v,S,-x.cx,-x.cz);const[z,y]=n0(x,-1.55,1.85);ur(e,o,z,y,.87);const[b,M]=wo.parterre.nwCorner.benchAt;c3(e,o,b,M,-.85,.52);const[P,A]=wo.parterre.nwCorner.signAt;r3(e,o,P,A,-.52,-.85);const[q,G]=Ne.binYard.front,E=G[0]-q[0],I=G[1]-q[1],T=Math.hypot(E,I)||1,R=E/T,C=I/T,D=Ne.frame.east,_=i0((q[0]+G[0])*.5,(q[1]+G[1])*.5)+.02,j=Ne.binStoreDetails.containers,[W,F,O]=j.size;for(let W0=0;W0<j.count;W0++){const Q0=o0(j.from,j.to,W0/Math.max(1,j.count-1)),j0=q[0]+R*Q0+D[0]*j.inward,U=q[1]+C*Q0+D[1]*j.inward;B1(e.yellowBin,e,o,j0,U,R,C,W,F,O,_)}{const W0=o(e.base.ironBlack),Q0=o(e.base.ceramicWhite),j0=Ne.binStoreDetails.inside.lantern,U=-11.5+j0.fromNorthWall,[X,Z]=qe(U,-.14),[t0,p0]=qe(U,-.14-j0.out),Y=Math.min(_+j0.y,_+2.35);Pe(W0,X,Z,R,C,-.05,.05,-.02,.02,Y-.34,Y+.08),C0(W0,l0(X,Y,Z),l0(t0,Y,p0),.018,.016,6),C0(W0,l0(X,Y-.3,Z),l0(o0(X,t0,.72),Y,o0(Z,p0,.72)),.013,.012,5),C0(W0,l0(t0,Y,p0),l0(t0,Y+.08,p0),.04,.1,6),C0(Q0,l0(t0,Y+.08,p0),l0(t0,Y+.32,p0),.1,.15,6),C0(W0,l0(t0,Y+.32,p0),l0(t0,Y+.48,p0),.19,.02,6)}const V=[-34.24,9.81],N=[-5.33,43.75],H=Math.hypot(N[0]-V[0],N[1]-V[1])||1,Q=(N[0]-V[0])/H,h0=(N[1]-V[1])/H,b0=-h0,m0=Q,q0=(W0,Q0)=>[V[0]+Q*W0+b0*Q0,V[1]+h0*W0+m0*Q0];for(const W0 of[17.4,19.3]){const[Q0,j0]=q0(W0,1.05);a3(e,o,Q0,j0,b0,m0)}const[B0,F0]=q0(21.4,1);B1(e.disabledBlue,e,o,B0,F0,Q,h0,1.32,1.04,1.44);const[ct,w0]=q0(23.1,1);B1(e.yellowBin,e,o,ct,w0,Q,h0,1.32,1.04,1.44);const[nt,lt,E0]=f1.containers.size,x0=Math.atan2(49.6-48.9,-6.6- -8),ht=Math.cos(x0),X0=Math.sin(x0);for(const[W0,Q0]of f1.containers.centres)B1(e.greyBin,e,o,W0,Q0,ht,X0,nt,lt,E0);{const[W0,Q0]=ec,j0=i0(W0,Q0),U=o(e.blueBollard),X=o(e.base.ironBlack);fa(X,W0,j0,Q0,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const Z=.78,t0=.136;fa(U,W0,j0,Q0,[[t0,.015],[t0,Z*.36],[t0,Z*.52],[t0,Z*.64],[t0,Z*.8],[t0,Z-.048],[t0*.94,Z-.024],[t0*.72,Z-.008],[t0*.36,Z],[0,Z+.004]],20,1,Z);const p0=Ms.eastTerrace.ring,Y=p0[3],f0=p0[4],y0=f0[0]-Y[0],g0=f0[1]-Y[1],M0=Math.hypot(y0,g0)||1,k0=y0/M0,$0=g0/M0,L0=-$0,rt=k0,st=(i0(Y[0],Y[1])+i0(f0[0],f0[1]))*.5,N0=st+3.6,tt=[.81,.84,.87,.9,.93,.955,.98];for(let J=0;J<tt.length;J++){const S0=tt[J],G0=Y[0]+y0*S0+L0*1.45,K0=Y[1]+g0*S0+rt*1.45,et=l0(G0,N0+k(t,.05,.28),K0),_t=k(t,.85,1.55),ke=k(t,.25,.82),ve=k(t,-.4,.4),ae=l0(G0+L0*_t*.52+k0*ve*.5,et.y-ke*.32,K0+rt*_t*.52+$0*ve*.5),Gt=l0(G0+L0*_t+k0*ve,Math.max(st+2.65,et.y-ke),K0+rt*_t+$0*ve);so(s,[et,ae,Gt],[.016,.01,.005],6,2);for(let Ut=0;Ut<18;Ut++){const ie=.16+.84*(Ut/17),we=ie<.5?et.clone().lerp(ae,ie*2):ae.clone().lerp(Gt,(ie-.5)*2),Me=Ut%2===0?1:-1,He=l0(L0*k(t,.45,.9)+k0*Me*k(t,.25,.72),k(t,-.75,.15),rt*k(t,.45,.9)+$0*Me*k(t,.25,.72)),Se=k(t,.12,.19);Ee(l,we,He,Se,Se*k(t,.24,.34),k(t,-.9,.9),.014,k(t,.34,.68))}}{const J=Y[0]+y0*.68-L0*2.8,S0=Y[1]+g0*.68-rt*2.8;us(s,l,t,J,S0,7.6,2.5,.1,.34,.24,5)}const wt=Za.points,xt=wt[1],Vt=wt[2],kt=Vt[0]-xt[0],Y0=Vt[1]-xt[1],ot=Math.hypot(kt,Y0)||1,vt=kt/ot,mt=Y0/ot,dt=mt,zt=-vt,qt=1.95;for(let J=0;J<12;J++){const S0=o0(.42,.94,J/11),G0=xt[0]+kt*S0-dt*.48,K0=xt[1]+Y0*S0-zt*.48,_t=i0(G0,K0)+qt,ke=k(t,.32,.86),ve=l0(G0+dt*.26,_t+ke*.55,K0+zt*.26);C0(s,l0(G0,_t-.5,K0),ve,.022,.01,5);for(let ae=0;ae<14;ae++){const Gt=ae*2.39996+t()*.5,Ut=l0(G0+vt*k(t,-.35,.35)+dt*k(t,-.05,.42),_t+k(t,-.04,ke),K0+mt*k(t,-.35,.35)+zt*k(t,-.05,.42)),ie=l0(dt*k(t,.2,.85)+vt*Math.cos(Gt)*.55,k(t,.15,.95),zt*k(t,.2,.85)+mt*Math.cos(Gt)*.55),we=ae===0&&J%2===0,Me=k(t,.11,.18);Ee(l,Ut,ie,Me,Me*k(t,.42,.64),k(t,-1,1),.018,we?k(t,1.08,1.42):k(t,.18,.58))}}}}}function h3(e,o){const t=new mo;t.name="X3";const s=Z5(e),n=new Map;function a(c){let l=n.get(c);return l||(l=new Bt,n.set(c,l)),l}Y5(s,a,o),H5(s,a),l3(s,a);for(const[c,l]of n){if(l.vertexCount===0)continue;const f=new Yt(l.build(),c);f.receiveShadow=!0,f.castShadow=c!==o&&c!==s.asphalt&&c!==s.asphaltStripe&&c!==s.disabledBlue&&c!==s.laneConcrete&&c!==s.gravel&&c!==s.sea&&c!==s.castIronGrate&&c.name!=="x3-plaster-clean",f.name="X3-"+(c.name||"mesh"),t.add(f)}return t}function f3(e,o){const t=gt(2446),s=o(e.bark),n=o(It({key:"e1-garden",params:{side:Fo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),a=ba(t,.65,(h,r,d,i,g)=>C0(s,h,r,d,i,g),(h,r,d,i,g,w,x)=>{const v=new c0(-Math.sin(r),0,Math.cos(r)).multiplyScalar(i*.5),S=h.clone().add(new c0(Math.cos(r)*d,g-w,Math.sin(r)*d)),z=h.clone().lerp(S,.48);z.y+=w*.26,n.seed=x,n.quad(ue(h),ue(z.clone().add(v)),ue(S),ue(z.sub(v)))}),{pollardedTree:c,floweringShrub:l,lantern:f}=an.furtherNorthLawn,u=Lt(c.s,c.o,oe+1.78);C0(s,Lt(c.s,c.o,oe),u,.21,.16,9);for(let h=0;h<7;h++){const r=Lt(c.s+.48*Math.cos(h*2.4),c.o+.46*Math.sin(h*2.4),oe+2.25+t()*.44);C0(s,u,r,.11,.064,8),a.shrub(r,h,.42,.21)}a.shrub(Lt(l.s,l.o,oe),l.s,l.height,l.radius,1.2);for(const h of[-1,1])a.climber(Lt(104.2+h*.83,-4.35,oe),Lt(104.2+h*.76,-4.38,1.43),Lt(104.2+h*1.63,-4.39,1.83),1.25);const p=o(e.ironGreen);C0(p,Lt(f.s,f.o,oe),Lt(f.s,f.o,f.height+oe),.048,.033,10),C0(p,Lt(f.s,f.o,f.height+oe),Lt(f.s,f.o,f.height+oe+.08),.09,.2,8),C0(o(e.ceramicWhite),Lt(f.s,f.o,f.height+oe+.08),Lt(f.s,f.o,f.height+oe+.35),.15,.21,8),C0(p,Lt(f.s,f.o,f.height+oe+.35),Lt(f.s,f.o,f.height+oe+.55),.26,.017,8);const m=o(e.timberGreen);for(const h of an.candelabraCacti.items){const r=Lt(h.s,h.o,.88);C0(s,Lt(h.s,h.o,-.36),r,h.trunkRadius,h.trunkRadius*.68,9);for(let d=0;d<22;d++){const i=d*2.4,g=(.12+.32*t())*h.spread,w=h.s+Math.cos(i)*g,x=h.o+Math.sin(i)*g*.68,v=Lt(w,x,1.5+t()*.61),S=Lt(w,x,h.height-.9*t());C0(m,r,v,.105,.086,6),C0(m,v,S,.091,.045,6);const z=Lt(w+.19*Math.cos(i),x+.19*Math.sin(i),v.y+.35);C0(m,v,z,.071,.056,6),C0(m,z,Lt(w+.19*Math.cos(i),x+.19*Math.sin(i),S.y-.26),.055,.027,6)}}return a}function d3(e,o){const t=new mo;t.name="E1";const s=new Map;function n(d){return s.has(d)||s.set(d,new Bt),s.get(d)}function a(d,i,g){const[w,x]=ne(d,i);return[w,g,x]}function c(d,i,g,w,x,v,S,z=S){co(n(d),[a(i,w,S),a(i,x,S),a(g,x,z),a(g,w,z)],0,v)}const l=n(o),f=[[In,0],[In+.5,-.012],[90.8,-.012],[93.1,oe-.014],[Cn,oe-.014]];for(let d=1;d<f.length;d++){const[i,g]=f[d-1],[w,x]=f[d];l.quad(a(i,-6,0),a(i,-5,g),a(w,-5,x),a(w,-6,0)),l.quad(a(i,-5,g),a(i,2,g),a(w,2,x),a(w,-5,x)),l.quad(a(i,2,g),a(i,3,0),a(w,3,0),a(w,2,x))}c(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const u=hi();c(u,In,e1,-.95,.95,-.4,0),c(u,e1,p1,o1,.95,-.4,0,oe);for(const[d,i]of[e1,Xs[1],Xs[0]].entries()){const g=[Xs[1],Xs[0],p1][d],w=Mn((i+g)/2,-.4);c(e.stucco,i,g,-.95,o1,-.4,w-.032);const x=d===2?g:g-.085;c(u,i,x,-.95,o1,w-.032,w),x<g&&c(e.junctionStone,x,g,-.95,o1,w-.032,w)}c(u,p1,96.6,-.95,.95,-.4,oe),c(u,94.6,96.6,-2,-.95,-.4,oe),c(u,96.6,Cn,-.95,.95,-.4,oe),c(e.lawn,96.6,110.75,-4.8,-.95,-.4,oe);const p=Aa.gardenWall;c(e.stucco,...xn(p.s),-4.76,-4.54,-.4,oe+p.heightStart,oe+p.heightEnd),c(e.stucco,...xn(p.s),-4.23,-4.07,-.4,oe+.15,oe+.38),c(e.stucco,In,78.2,1.25,1.45,-.4,1.85),c(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Mn(93,.6));for(const d of[83.5,90]){c(e.timberDark,d-.47,d+.47,1.2,1.26,0,1.89);for(let i=0;i<8;i++)c(e.timber,d-.45+i*.114,d-.344+i*.114,1.18,1.21,.02,1.86)}for(let d=0;d<24;d++){const i=p.door.s-.575+d*.048,g=w=>Math.sqrt(Math.max(0,w*w-(i+.024-p.door.s)**2));c(e.painted,i,i+.048,-4.55,-4.46,oe,oe+1.58+g(.58)),Math.abs(i+.024-p.door.s)<.46&&c(e.timberDark,i,i+.047,-4.47,-4.44,oe,oe+1.49+g(.46))}const m=f3(e,n);for(const d of vc.planters){const[i,g]=d.s;if(i<71||g>Cn)continue;const[w,x]=[...d.o].sort((z,y)=>z-y),v=z=>Math.max(Mn(z,w),Mn(z,x),Mn(z,.5))+d.height,S=[i,e1,...Xs.slice().reverse(),g].filter(z=>z>=i&&z<=g);for(let z=1;z<S.length;z++){const y=S[z-1],b=S[z];c(e.painted,y,b,w,x,-.4,v(y),v(b));const M=Math.min(.055,(x-w)*.2);c(e.soil,y+.025,b-.025,w+M,x-M,-.38,v(y)+.006,v(b)+.006);const P=d.height>.3||d.id==="cervantes-alberto-corner-bed";P&&d.coping!=="brick"&&c(e.foliageCore,y+.008,b-.008,w+.074,x-.074,Math.min(v(y),v(b)),v(y)+.89,v(b)+.89);const A=Math.ceil((b-y)/.5);for(let q=0;q<A;q++){const G=(q+.5)/A,E=y+(b-y)*G,I=Lt(E,(w+x)/2,v(y)*(1-G)+v(b)*G);m.shrub(I,E,d.coping==="brick"?.36:P?1.16:.44,Math.min(.315,(x-w)*.4),P?0:1.25)}}d.coping==="brick"&&c(e.terracotta,i,g,w-.015,w+.135,v(i),v(i)+.038)}const h=Aa.seatPillar;c(e.stucco,...xn(h.s),-1.8,-.95,-.4,oe+h.seatHeight),c(e.stucco,...xn(h.s),-1.8,-1.37,oe+h.seatHeight,oe+h.pillarHeight),c(e.stucco,118.56,119.29,-1.8,-1.37,oe+h.pillarHeight,oe+h.crestHeight),c(e.painted,119.4,119.426,-1.753,-1.412,oe+.54,oe+1.28),c(e.coping,119.426,119.431,-1.723,-1.442,oe+.57,oe+1.25),c(e.ceramicBlue,118.82,119.03,-1.37,-1.346,oe+1.15,oe+1.36);const r=Aa.brickSteps;for(let d=0;d<r.risers;d++){const i=-.95-d*.28,g=oe+r.totalRise*(d+1)/r.risers;c(e.painted,...xn(r.s),i-.28,i,-.4,g-.036);for(let w=0;w<6;w++){const x=r.s[0]+w*.126;c(e.terracotta,x,x+.124,i-.28,i+.015,g-.036,g)}}c(e.terracotta,...xn(r.s),-2.18,-1.79,-.4,oe+r.totalRise);for(const[d,i]of s){const g=new Yt(i.build(),d);g.receiveShadow=!0,g.castShadow=d!==o,g.name="E1-"+d.name,t.add(g)}return t.add(h3(e,o)),t}function xn(e){return[e[0],e[1]]}function u3({x0:e,x1:o,z0:t,z1:s}){const[n,a]=ne(71.7,-6),[c,l]=ne(123,-6),[f,u]=ne(123,3),[p,m]=ne(71.7,3),h=Math.min(s,oo.z1),r=new qs([[e,-s],[e,-t],[-118,-t],[c,-l],[n,-a],[p,-m],[f,-u],[-84,-34],[-84,-h],[o,-h],[o,-s]].map(([d,i])=>new We(d,i)));return new Hi(r).rotateX(-Math.PI/2)}function p3(e){const o=new mo;o.name="D2";const t=It({key:"dali-asphalt",surface:`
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
}`}),s=new Map;function n(x){return s.has(x)||s.set(x,new Bt),s.get(x)}function a(x,v,S=Ds(x)){const[z,y]=en(x,v);return[z,S,y]}const c=[[-70,2],[-2,2],[...Es(...ne(2,-1.03))],[...Es(...ne(2,1.03))],[2,6.49],[44,6.49],[...Es(...is(0,-1))],[...Es(...is(0,1))],[...Es(...is(0,3.6))],[51,2],[105,2]];for(let x=1;x<c.length;x++){const[v,S]=c[x-1],[z,y]=c[x];n(t).quadUV(a(v,-2.4),a(z,-2.4),a(z,y),a(v,S),[v,-2.4],[z,-2.4],[z,y],[v,S]),n(e.stucco).quad(a(v,S),a(z,y),a(z,y,0),a(v,S,0))}function l(x,v,S,z,y,b,M){const[P,A]=en((v+S)/2,(z+y)/2);n(x).obox(P,A,sa.ax,sa.az,S-v,y-z,b,M)}for(let x=-70;x<105;x++){const v=Ds(x);l(e.painted,x,x+1,-2.46,-2.19,0,v+.12),l(e.stucco,x,x+1,-2.65,-2.4,v+.1,v+.42),l(e.foliageCore,x,x+1,-3.8,-2.36+.035*Math.sin(x*2),v+.4,v+1.96+.05*Math.sin(x))}const f=gt(2269),u=new yc(new Vo(1,1),e.foliageCore,352),p=new Oi;for(let x=0;x<16;x++){const v=-64+x*11+f()*3,S=6+f()*5;l(e.bark,v-.17,v+.17,-5.78,-5.44,0,S);for(let z=0;z<22;z++){const y=z*2.4,[b,M]=en(v+Math.min(2.4,z*.23)*Math.sin(y),-5.6+Math.min(2.4,z*.23)*Math.cos(y));p.position.set(b,S-1.6+f()*3.6,M),p.scale.set(1.1+f(),1.35+f()*1.7,1.1+f()),p.rotation.set(.22*f(),y,.33*f()),p.updateMatrix(),u.setMatrixAt(x*22+z,p.matrix)}}u.name="D2-west-screen",u.castShadow=u.receiveShadow=!0,o.add(u);for(const[x,v]of[[-160,-24],[50,180]])n(e.lawn).quad(a(x,-35,-.12),a(v,-35,-.12),a(v,48,-.12),a(x,48,-.12));for(const[x,v]of[[-70,-2],[51,105]])n(e.lawn).quad(a(x,2),a(v,2),a(v,6.5),a(x,6.5));for(const x of[-69,103])l(e.lawn,x-1,x+1,2,14,0,.78),l(e.foliageCore,x-1,x+1,2,14,.79,2.55);for(let x=2;x<44;x++){const v=Ds(x);if(l(e.painted,x,x+1,6.46,6.58,0,v+.1),x>=3&&x<40){const S=z=>Ds(z)-.23*Ve((35.5-z)/16,0,1);co(n(e.lawn),[a(x,6.58,v+.04),a(x+1,6.58,Ds(x+1)+.04),a(x+1,9.1,S(x+1)),a(x,9.1,S(x))],0,0)}}for(const[x,v]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[S]=Es(x,v),z=6.78,y=Ds(S);l(e.stucco,S-.14,S+.14,z-.14,z+.14,y-.04,y+.052);const b=(M,P,A,q)=>l(M,S-P,S+P,z-P,z+P,y+A,y+q);b(e.ironBlack,.1,0,.29),b(e.ironBlack,.049,.27,2.65),b(e.ironBlack,.17,2.65,2.72),b(e.lanternPane,.135,2.72,3.09);for(const M of[-.14,.14])for(const P of[-.14,.14])l(e.ironBlack,S+M-.013,S+M+.013,z+P-.013,z+P+.013,y+2.72,y+3.09);b(e.ironBlack,.2,3.09,3.15),b(e.ironBlack,.13,3.15,3.2)}for(const x of[-1,1]){const v=(P,A,q)=>{const[G,E]=ne(P,A*x);return[G,q,E]},S=x<0?-2:2,z=v(2,1.08,.87),y=v(6.4,1.1,.94),b=a(S,6.49,.89),M=a(S,2,.87);if(x>0){const P=v(6.4,2.22,.938);co(n(e.lawn),[z,b,P,y],0,0)}else co(n(e.lawn),[M,z,y,b],0,0)}const[m,h]=Ss,r=n(si());function d(x,v,S=Nr(x,v)){const[z,y]=is(x,v);return[z,S,y]}const i=n(e.painted),g=n(ai()),w=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let x=1;x<w.length;x++){const v=w[x-1],S=w[x],z=na(v),y=na(S);if(r.quadUV(d(z,v),d(y,S),d(h,S),d(h,v),[z,v],[y,S],[h,S],[h,v]),S<=3.6){const b=(M,P)=>d(M,P,.88-.001*M);g.quad(b(Nn,v),b(Nn,S),b(y,S),x===1?b(y,S):b(z,v))}for(const[b,M]of[[z-.1,y-.1],[h,h]]){const P=(A,q)=>d(A,q,.93);i.quad(P(b,v),P(M,S),P(M+.1,S),P(b+.1,v)),i.quad(d(b,v,0),d(M,S,0),P(M,S),P(b,v)),i.quad(P(b+.1,v),P(M+.1,S),d(M+.1,S,0),d(b+.1,v,0)),x===1&&i.quad(d(b,v,0),P(b,v),P(b+.1,v),d(b+.1,v,0)),x===w.length-1&&i.quad(P(M,S),d(M,S,0),d(M+.1,S,0),P(M+.1,S))}}co(n(e.lawn),[d(0,5.3,.41),d(0,10,.41),d(2.9,10,.41),d(2.9,5.3,.41)],0,0),co(n(e.lawn),[d(0,3.6,.83),d(0,5.3,.83),d(m-.1,5.3,.83),d(m-.1,3.6,.83)],0,0),n(e.stucco).quad(d(m,5.3),d(m,5.3,0),d(h,5.3,0),d(h,5.3)),g.quad(d(0,3.6,.88),d(0,3.6,0),d(m-.1,3.6,0),d(m-.1,3.6,.88)),g.quad(d(0,1,0),d(0,3.6,0),d(0,3.6,.88),d(0,1,.88));for(const[x,v]of s){const S=new Yt(v.build(),x);S.name="D2-"+x.name,S.receiveShadow=!0,S.castShadow=x!==t&&v!==r,o.add(S)}return o}function m3(e,o,t,s){const n=e.outline,a=n.length;function c(x,v){return n.map(([S,z],y)=>{const b=n[(y+a-1)%a],M=n[(y+1)%a],[P,A]=xs(S-x*Math.sign(M[1]-b[1]),z+x*Math.sign(M[0]-b[0]));return[P,v,A]})}const l=e.height,f=e.wall,u=l-.052,p=c(.012,0),m=c(.012,l-.04),h=c(0,l-.04),r=c(0,l),d=c(f,l),i=c(f,u);function g(x,v,S){for(let z=0;z<a;z++){const y=(z+1)%a;x.quad(v[z],S[z],S[y],v[y])}}g(o,p,m),g(t,m,h),g(t,h,r),g(t,r,d),g(o,d,i);function w(x,v,S){const z=v.map(y=>x.vertex(y,[0,S,0],y[0],y[2]));for(const[y,b,M]of z1.triangulateShape(v.map(([P,,A])=>new We(P,A)),[]))x.tri(z[y],z[S>0?M:b],z[S>0?b:M])}return w(s,i,1),w(o,p,-1),u}function v3(e,o,t,s){const{width:n,bottom:a,height:c,projection:l,bars:f,mid:u,frame:p}=e;function m(i,g,w,x,v,S,z){const y=(b,M)=>{const[P,A]=n0(p,u+b,-M);return[P,z,A]};co(i,[y(g,v),y(g,x),y(w,x),y(w,v)],z-S)}const h=n/2,r=l,d=a+c;m(s,-h-.07,h+.07,0,r+.035,a-.055,a),m(o,-h,h,0,.038,a,d);for(const i of[-h,0,h])m(o,i-.025,i+.025,.038,.073,a,d);for(let i=a+.045;i<d-.05;i+=.088)for(const g of[-1,1]){const w=g*h/2;m(o,w-h/2+.028,w+h/2-.028,.038,.06,i,i+.078)}for(let i=0;i<f;i++){const g=-h+i*n/(f-1);m(t,g-.012,g+.012,r-.012,r+.012,a,d)}for(const i of[-1,1]){const g=i*h;m(t,g-.012,g+.012,r/2-.012,r/2+.012,a,d);for(const w of[a+.04,a+.48,d-.1])m(t,g-.016,g+.016,.065,r-.012,w,w+.03)}for(const i of[a+.04,a+.48,d-.1])m(t,-h-.025,h+.025,r+.012,r+.04,i,i+.03)}function g3(e,o){const t=new mo;t.name="MP2";const s=new Map;function n(p){return s.has(p)||s.set(p,new Bt),s.get(p)}const a=new Bt,c=n("bark");function l(p,m,h,r,d,i,g){const w=new c0(Math.cos(m),0,Math.sin(m)),x=new c0(-w.z,0,w.x);a.seed=g;const v=(S,z)=>ue(p.clone().addScaledVector(w,h*S).addScaledVector(x,r*z).add(new c0(0,d*S-i*S*S-.26*r*Math.abs(z),0)));for(const S of[-1,1])a.quad(v(0,0),v(.48,0),v(.48,S),v(0,S*.03)),a.quad(v(.48,0),v(1,0),v(1,S*.035),v(.48,S))}for(const p of D2){const m=m3(p,n("stucco"),n("coping"),n("soilMound")),h=p.planting;for(let r=0,d=h.along[0];d<=h.along[1]+1e-6;d+=h.spacing,r++){const i=gt(Us(p.id+"-"+r)),[g,w]=xs(d,h.across),x=new c0(g,m-.009,w);if(h.kind==="mixed"&&r%2)for(let v=0;v<30;v++)l(x,v*2.4,.09+.16*i(),.012+.015*i(),.34+.37*i(),.075+.22*i(),.35+.35*i());else{const v=ba(i,o,(z,y,b,M,P)=>C0(c,z,y,b,M,P),l),S=h.scale*(p.id==="south-lane-right-far-bed"&&r===0?.42:.68);v.shrub(x,i()*6.28,h.scale*h.heightScale*(.93+.16*i()),S)}}}for(const p of Br)v3(p,n("timberDark"),n("ironBlack"),n("terracotta"));const f=It({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});f.side=Fo;function u(p,m,h){const r=new Yt(m.build(),h);r.name="MP2-"+p,r.castShadow=r.receiveShadow=!0,t.add(r)}u("leaves",a,f);for(const[p,m]of s)u(p,m,e[p]);return t.userData.dispose=()=>{t.removeFromParent();for(const p of t.children)p instanceof Yt&&p.geometry.dispose();f.dispose()},t}const On={path:{points:[[-138,85.3],[-134.6,84.9],[-132,84.4],[-129,83.85],[-126.4,83.5],[-123.5,83.75],[-120.6,84.3],[-118.3,84.85]],width:1.6},sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[{paving:"terracotta",ring:[[.9,-.2],[12.3,-.2],[12.3,3],[.9,3]]}],lawns:[[[.9,3],[12.3,3],[12.6,.4],[17.2,5.8],[17.6,11.6],[11,7.3],[1.6,3.25]]],walls:[{points:[[1.4,4.33],[4,5.5],[7,6.85],[10.5,8.42]],height:.5,thickness:.18}],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[11.8,-.8],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"inferred",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["/map/ground.jpg"],trust:"Seen only on the aerial (Esri World Imagery): pale paving against the houses and green in front, behind the photographed hedge. Its paving and edges are inferred, so no furniture is drawn.",level:.02,patios:[{paving:"terracotta",ring:[[.6,-.2],[8.3,-.2],[8.3,2.8],[.6,2.8]]}],lawns:[[[.6,2.8],[6.5,2.8],[6.5,6.4],[5.7,7],[.4,4.5]]],walls:[],hedges:[],trees:[],furniture:[]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front gardens of the south row",confidence:"inferred",front:[[-116.64,101.87],[-124.08,106.29]],evidence:["/map/ground.jpg"],trust:"Seen only on the aerial, mostly in shade: green between the photographed hedge and the houses, with a narrow paved strip assumed at the doors.",level:.02,patios:[{paving:"terracotta",ring:[[.4,-.2],[7.8,-.2],[7.8,1.7],[.4,1.7]]}],lawns:[[[-1.6,1.8],[7.8,1.8],[7.4,6],[-1.7,6.5]]],walls:[],hedges:[],trees:[],furniture:[]}]};function Ec(e){const[[o,t],[s,n]]=e.front,a=Math.hypot(s-o,n-t),c=(s-o)/a,l=(n-t)/a;return([f,u])=>[o+c*f-l*u,t+l*f+c*u]}const w3=On.sides.flatMap(e=>{const o=Ec(e);return e.hedges.map(t=>({from:o(t.from),to:o(t.to),height:t.height+e.level,depth:t.depth}))}),x3=On.sides.flatMap(e=>{const o=Ec(e);return e.trees.map(t=>({...t,at:o(t.at)}))}),i1=On.path.points,b3=(e,o)=>Lo(e,o,i1)<On.path.width/2-.12;function y3(e){const o=new mo;o.name="MP1-patios";const t=new Bt,s=new Bt,n=new Bt,a=new Bt,c=new Bt,l=new Bt,f=new Bt,u=d=>i1.map(([i,g],w)=>{const[x,v]=i1[Math.max(0,w-1)],[S,z]=i1[Math.min(i1.length-1,w+1)],y=Math.hypot(S-x,z-v);return[i-(z-v)/y*d,g+(S-x)/y*d]});s.horizontal([...u(On.path.width/2),...u(-1.6/2).reverse()],.014);for(const d of On.sides){const i=Ec(d),g=d.level;for(const w of d.patios){const x=w.ring.map(i);(w.paving==="stone"?s:t).horizontal(x,g),g>.1&&x.forEach(([v,S],z)=>{const[y,b]=x[(z+1)%x.length];a.quad([v,0,S],[v,g,S],[y,g,b],[y,0,b]),a.quad([y,0,b],[y,g,b],[v,g,S],[v,0,S])})}for(const w of d.lawns)n.horizontal(w.map(i),g-.008);for(const w of d.walls){const x=w.points.map(i),v=w.thickness/2;Hn(a,x.map(([S,z],y)=>{const[b,M]=x[Math.max(0,y-1)],[P,A]=x[Math.min(x.length-1,y+1)],q=Math.hypot(P-b,A-M),G=-(A-M)/q*v,E=(P-b)/q*v;return{left:[S-G,z-E],right:[S+G,z+E],base:0,top:w.height}}))}for(const w of d.furniture){const[x,v]=i(w.at),[S,z]=i([w.at[0]+1,w.at[1]]);p(w,x,g,v,Math.atan2(z-v,S-x)+(w.turn??0))}}function p(d,i,g,w,x){const v=Math.cos(x),S=Math.sin(x),z=(M,P)=>[i+v*M-S*P,w+S*M+v*P],y=(M,P,A)=>{const[q,G]=z(M,P);return new c0(q,g+A,G)},b=(M,P,A,q,G,E,I,T=0)=>M.obox(...z(P,A),Math.cos(x+T),Math.sin(x+T),q,G,g+E,g+I);if(d.kind==="table"){b(f,0,0,1.3,.8,.71,.745);for(const P of[-.57,.57])for(const A of[-.33,.33])b(l,P,A,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,d.chairs).forEach(([P,A,q])=>{const G=Math.cos(q);b(f,P,A,.45,.42,.42,.45);for(const E of[-.21,.21])b(l,P+E,A+.19*G,.035,.035,0,.42),b(l,P+E,A-.2*G,.035,.035,0,.88),b(l,P+E,A,.045,.42,.62,.65);for(const E of[.58,.7,.8])b(f,P,A-.2*G,.4,.022,E,E+.075)})}else if(d.kind==="recliner"){c.seed=.3;const M=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let P=1;P<M.length;P++){const[A,q]=M[P-1],[G,E]=M[P],I=[y(A,-.24,q),y(A,.24,q),y(G,.24,E),y(G,-.24,E)].map(T=>[T.x,T.y,T.z]);c.quad(I[0],I[1],I[2],I[3]),c.quad(I[3],I[2],I[1],I[0]);for(const T of[-.26,.26])C0(l,y(A,T,q),y(G,T,E),.014)}for(const P of[-.28,.28])C0(l,y(-.42,P,.01),y(.3,P,.62),.014),C0(l,y(.4,P,.01),y(-.4,P,.62),.014),C0(l,y(-.42,P,.63),y(.32,P,.63),.02)}else if(d.kind==="parasol"){c.seed=d.color==="dark"?0:d.color==="cream"?.7:1;const M=8,P=2.62;b(l,0,0,.42,.42,0,.07),C0(f,y(0,0,.05),y(0,0,P+.06),.021);const A=(G,E)=>Array.from({length:M+1},(I,T)=>{const R=y(Math.cos(T*2*Math.PI/M)*G,Math.sin(T*2*Math.PI/M)*G,E);return[R.x,R.y,R.z]}),q=d.closed?[A(.03,P),A(.1,2.2),A(.14,1.45),A(.07,1.3)]:[A(.03,P),A(1.4,2.12),A(1.4,1.98)];for(let G=1;G<q.length;G++)for(let E=0;E<M;E++){const[I,T,R,C]=[q[G-1][E],q[G-1][E+1],q[G][E+1],q[G][E]];c.quad(I,T,R,C),c.quad(C,R,T,I)}if(!d.closed)for(let G=0;G<M;G++){const[E,I,T]=q[1][G];C0(f,y(0,0,1.95),new c0(E,I-.02,T).lerp(y(0,0,P-.04),.45),.009)}}}const m=It({key:"patio-stone",surface:`${Gr}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),h=It({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed); s.rough=.9;
  return s;
}`}),r=(d,i,g,w=!0)=>{if(!i.idx.length)return;const x=new Yt(i.build(),g);x.name="MP1-patio-"+d,x.castShadow=w,x.receiveShadow=!0,o.add(x)};return r("tiles",t,e.terracotta,!1),r("stone",s,m,!1),r("lawns",n,e.lawn,!1),r("walls",a,e.painted),r("cloth",c,h),r("frames",l,e.lounger),r("wood",f,e.timber),o}const fc=.026,di=46,Cs=di*fc/2;function M3(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const s=t.getContext("2d");s.fillStyle="#151814",s.fillRect(0,0,1536,192),s.fillStyle="#fff4db",s.textAlign="center",s.font="156px serif";const n=new k1(t);n.colorSpace=Mc;const a=ia(n,new Dt(.95,.94,.89),"W1-letters"),c=[],l=[],f=[];let u=13.21,p=0;for(const r of"CALLE DE MIGUEL"){if(r===" "){u-=.09;continue}s.fillText(r,(p+.5)*116,149,88),o("ironBlack",u-.04,u+.04,.97,.991,1.976,2.15);for(const[i,g]of[[0,1],[1,1],[0,0],[1,0]])c.push(...ue(Lt(u+(.5-i)*.079,.968,2.063+(g-.5)*.167))),l.push((p+i)*116/1536,g);const d=p*4;f.push(d,d+2,d+1,d+2,d+3,d+1),u-=.085,p++}const m=new Bo;m.setAttribute("position",new ye(c,3)),m.setAttribute("uv",new ye(l,2)),m.setAttribute("aSeed",new ye(new Array(c.length/3).fill(0),1)),m.setIndex(f),m.computeVertexNormals(),a.side=Fo;const h=new Yt(m,a);h.name="W1-sign",h.receiveShadow=!0,e.add(h)}function S3(e,o,t,s){const n=t("ironBlack"),a=t("ironGreen");function c(u,p,m,h){const r=h/2;o("lanternPane",u-r*.82,u+r*.82,p-r*.82,p+r*.82,m,m+h*1.32);for(const i of[-1,1])for(const g of[-1,1]){const w=Lt(u+i*r*.78,p+g*r*.78,m),x=Lt(u+i*r,p+g*r,m+h*1.35);C0(n,w,x,.01),C0(n,x,Lt(u,p,m+h*1.87),.018)}o("ironBlack",u-r*.86,u+r*.86,p-r*.86,p+r*.86,m-.014,m+.014),o("ironBlack",u-r*1.15,u+r*1.15,p-r*1.15,p+r*1.15,m+h*1.31,m+h*1.36);const d=(i,g,w)=>ue(Lt(u+(i===0||i===3?-g:g),p+(i<2?-g:g),m+h*w));for(let i=0;i<4;i++){const g=(i+1)%4;n.quad(d(g,r*1.15,1.36),d(i,r*1.15,1.36),d(i,.018,1.86),d(g,.018,1.86))}C0(n,Lt(u,p,m+h*1.72),Lt(u,p,m+h*2.07),.035,.012)}function l(u,p,m,h,r){const d=u-m/2,i=u+m/2;o("painted",d-.055,i+.055,p-.19,p+.08,h-.19,h),o("terracotta",d-.05,i+.05,p-.205,p+.12,h,h+.032),o("painted",d-.07,i+.07,p-.18,p+.08,r,r+.085),o("painted",d-.105,i+.105,p-.21,p+.04,r+.085,r+.14);const g=Math.round(m/.109);for(let w=0;w<=g;w++){const x=d+w*m/g;o("ironGreen",x-.009,x+.009,p-.169,p-.15,h+.03,r)}for(const w of[h+.08,h+.48,h+.56,r-.55,r-.47,r-.04]){o("ironGreen",d-.012,i+.012,p-.178,p-.153,w,w+.021);for(const x of[d,i])o("ironGreen",x-.011,x+.011,p-.16,p+.06,w,w+.021)}}s.forEach(({s:u,face:p,width:m,sill:h,head:r},d)=>{if(d)for(const g of[-1,1]){const w=u+g*m*.25;o("timberBench",w-m*.245,w+m*.245,p+.077,p+.122,h,r);for(const x of[-1,1]){const v=w+x*(m*.25-.032);o("timberDark",v-.029,v+.029,p+.047,p+.079,h,r)}for(let x=h+.09;x<r-.05;x+=.055)o("timberDark",w-m*.25+.061,w+m*.25-.061,p+.064,p+.08,x,x+.043)}if(!d){o("timberBench",u-.405,u+.405,p+.092,p+.122,h,r),o("timber",u-.322,u+.322,p+.07,p+.092,h+.092,r-.1),o("timberBench",u-.295,u+.295,p+.062,p+.07,h+.123,r-.128);for(const w of[-1,1]){const x=u+w*.37;o("timberDark",x-.036,x+.036,p+.035,p+.1,h,r)}for(let w=0;w<48;w++){const x=u-.48+w*.02;o("painted",x,x+.02,p-.064,p+.014,h-.15-.045*Math.sin(Math.PI*(w%12)/12),h)}o("terracotta",u-.5,u+.5,p-.052,p+.119,h-.044,h+.011);for(const w of[-1,1]){const x=u+w*(m/2+.055);o("painted",x-.055,x+.055,p-.047,p+.02,h-.14,r+.043)}const g=[[u-Cs,r]];for(let w=0;w<di;w++){const x=w*fc-Cs,v=u+((w+1)*fc-Cs),S=2.59+.122*Math.cos(5.1*x);g.push([u+x,S],[v,S]),o("painted",u+x,v,.804,1.32,S-.006,S+.065),o("coping",u+x,v,.846,.99,S-.043,S-.005)}g.push([u+Cs,r]),ic(t("stucco"),tn,.985,1.26,g);return}o("stucco",u-m/2,u+m/2,p,p+.047,h,h+.49),o("stucco",u-m/2,u+m/2,p,p+.047,r-.23,r),o("terracotta",u-m/2,u+m/2,p-.02,p+.06,h+.49,h+.515),o("stucco",u-m/2-.035,u+m/2+.035,p-.148,p+.005,0,h-.19),o("painted",u-m/2-.05,u+m/2+.05,p-.175,p-.14,0,.756),l(u,p,m,h,r),o("timberDark",u-.48,u+.48,p-.011,p+.025,4.18,5.54),l(u,p,.96,4.18,5.54);const i=u+.99;o("ironBlack",i-.05,i+.05,p-.045,p+.02,2.42,2.86),C0(n,Lt(i,p,2.56),Lt(i,p-.45,2.56),.017);for(let g=0;g<22;g++){const w=x=>Lt(i,p-.22+.17*Math.cos(x),2.44+.12*Math.sin(x));C0(n,w(g*.237),w((g+1)*.237),.008)}for(const g of[.093,.303]){const w=x=>Lt(i,p-g+.072*Math.cos(x)*(1-x/10),2.485+.067*Math.sin(x)*(1-x/10));for(let x=0;x<20;x++)C0(n,w(.3*x),w(.3*(x+1)),.006)}c(i,p-.44,2.565,.225)}),M3(e,o);for(const[u,p,m]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",u,p,m-.032,m,3.52,3.6),o("stucco",u,p,m-.12,1.93,6.23,6.36),o("coping",u,p,m-.19,m-.12,6.29,6.36);const h=Math.ceil((p-u)/.166);for(let r=0;r<h;r++){const d=u+(r+.5)*(p-u)/h;C0(t("roof"),Lt(d,m-.2,6.39),Lt(d,1.95,6.54),.083,.071,10)}}C0(t("painted"),Lt(19.63,1.046,.59),Lt(19.63,1.046,6.28),.044);for(const u of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,u,u+.029),C0(a,Lt(19.63,1.046,u),Lt(19.63,1.046,u+.029),.05,.05,10);for(let u=0;u<30;u++){const p=-1.93+u*.031,m=2.02+.14*Math.sin(u*Math.PI/30);o("stucco",8.84,9.16,p,p+.031,1.97,m),o("painted",8.8,9.2,p,p+.031,m-.01,m+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),C0(a,Lt(9.58,-1.88,1.05),Lt(9.58,-1.88,3.58),.057,.034,10),C0(a,Lt(9.58,-1.88,1.05),Lt(9.58,-1.88,1.37),.14,.07,10),c(9.58,-1.88,3.57,.29);for(let u=0;u<=30;u++){const p=-.905+u*.0314;o("steel",10.046,10.152,p,p+.006,.577,.581)}for(let u=0;u<3;u++)for(let p=0;p<2;p++)o("ironBlack",10.11+u*.06,10.14+u*.06,-1.26+.11*p,-1.17+.11*p,.578,.581);function f(u,p,m,h,r,d){const i=(x,v)=>ue(Lt(x,v,Pn(x)+d)),g=[i(p,h),i(p,r),i(m,r),i(m,h)];t(u).quad(g[0],g[1],g[2],g[3]);const w=d<=.005?d+.001:d-.0049;for(let x=0;x<4;x++){const v=g[x],S=g[(x+1)%4];t(u).quad([v[0],v[1]-w,v[2]],[S[0],S[1]-w,S[2]],S,v)}}f("ironBlack",8.51,8.89,-.514,-.124,.003),f("pot",8.52,8.88,-.503,-.137,.005);for(let u=0;u<19;u++)f("terracotta",8.535+.018*u,8.539+.018*u,-.49,-.15,.006);f("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[u,p,m,h]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const r=p-h/2,d=p+h/2,i=u-m/2,g=u+m/2;if(f("ironBlack",i,g,r,d,.003),f(u<15?"coping":"ironGreen",i+.012,g-.012,r+.012,d-.012,.005),u>15){for(let w=r+.025;w<d-.018;w+=.016)f("ironBlack",i+.018,g-.018,w,w+.005,.0065);if(u<29)for(let w=i+.025;w<g-.018;w+=.022)f("ironBlack",w,w+.004,r+.018,d-.018,.0075);for(const w of[-.019,.019])f("ironBlack",u-.01,u+.01,p+w-.015,p+w+.015,.009)}else f("ironBlack",u-.013,u+.013,p-.011,p+.011,.007)}}const mr=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function z3(e,o){const t=new mo;t.name="W1";const s=new Map;function n(d){return s.has(d)||s.set(d,new Bt),s.get(d)}const a=(d,i,g)=>{const[w,x]=d===ga?kc(i):ne(d,i);return[w,g,x]},c=(d,i,g,w,x,v,S)=>{if(d==="coping"){co(n(d),[a(i,w,S),a(i,x,S),a(g,x,S),a(g,w,S)],S-v);return}const[z,y]=ne((i+g)/2,(w+x)/2);v>0&&n(d).quad(a(i,w,v),a(g,w,v),a(g,x,v),a(i,x,v)),n(d).obox(z,y,tn.ax,tn.az,g-i,x-w,v,S)};function l(d,i,g,w=!0){const x=new Yt(i.build(),g);x.name=d,x.receiveShadow=!0,x.castShadow=w,t.add(x)}const f=new Bt;for(let d=1;d<Rn.length;d++){const[i,g]=Rn[d-1],[w,x]=Rn[d],v=d===4?1.12:1.03;f.quad(a(i,-v,g),a(i,v,g),a(w,v,x),a(w,-v,x));for(const S of[-1,1]){if(S<0&&i===10.1)continue;const z=v*S,y=[a(i,z,0),a(w,z,0),a(w,z,x),a(i,z,g)];S<0&&y.reverse(),n("stucco").quad(y[0],y[1],y[2],y[3])}}const u=n("stucco");f.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),u.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function p(d,i,g,w){u.quad(a(d,i,0),a(d,g,0),a(d,g,w),a(d,i,w))}p(2,-1.03,1.03,.85),p(11.5,-1.12,-1.5,.57),p(11.5,1.03,1.12,.57),l("W1-paving",f,o,!1),c("stucco",6.4,10.09,1,1.1,0,.98),c("lawn",6.4,9.99,1.1,2.22,0,.938),c("painted",9.99,10.09,1.1,2.22,0,.98),c("stucco",6.4,9.12,-2.38,-1.01,0,1.05),c("stucco",9.12,10.1,-1.11,-1.01,0,1.055),c("stucco",10,10.1,-2.38,-1.11,0,1.055),c("lawn",9.12,10,-2.38,-1.11,0,1.018),c("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),c("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),c("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),c("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),c("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const d of[-1,1]){const i=d<0?-1.08:.99,g=i+.09,w=n("painted"),x=Pn(2)+.023,v=Pn(6.4)+.023;w.quad(a(2,i,x),a(2,g,x),a(6.4,g,v),a(6.4,i,v));for(const[S,z,y]of[[2,6.4,g],[6.4,2,i]])w.quad(a(S,y,0),a(z,y,0),a(z,y,Pn(z)+.023),a(S,y,Pn(S)+.023));w.quad(a(2,i,0),a(2,g,0),a(2,g,x),a(2,i,x)),w.quad(a(6.4,g,0),a(6.4,i,0),a(6.4,i,v),a(6.4,g,v))}c("ironBlack",10.045,10.155,-.91,.045,.565,.578),c("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),c("stucco",11.5,13.5,-2.11,-1.89,0,2.3),c("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const m=(d,i,g,w)=>({left:ne(d,i),right:ne(d,g),base:0,top:w});Hn(n("painted"),[m(11.5,-.99,-.91,.707),m(24.95,-.99,-.91,.707),m(25.78,-.878,-.758,.8)]),Hn(n("soil"),[m(11.5,-1.9,-.94,.69),m(24.95,-1.9,-.94,.69),m(25.78,-1.9,-.82,.69),m(29.65,-1.9,-.82,.69)]),c("painted",11.49,11.6,-1.89,-.99,0,.707),c("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),c("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),c("coping",11.49,11.75,.96,3.31,2.49,2.535),c("coping",11.75,13.652,.96,1.29,2.49,2.535),c("coping",14.848,15.42,.96,1.29,2.49,2.535);function h(d,i,g,w){const{s:x,face:v,width:S,sill:z,head:y}=mr[d],b=x-S/2,M=x+S/2,P=d===0?1.26:1.91;d===0?ic(n("stucco"),tn,v,P,[[i,0],[g,0],[g,w],[x+Cs,w],[x+Cs,y],[M,y],[M,z],[b,z],[b,y],[x-Cs,y],[x-Cs,w],[i,w]]):ic(n("stucco"),tn,v,P,[[i,0],[g,0],[g,w],[i,w]],[[[b,z],[M,z],[M,y],[b,y]]]),c("timberDark",b,M,v+.12,v+.18,z,y),d&&c("painted",i,g,v-.05,v,0,.81)}h(0,11.52,15.42,2.49),h(1,15.42,19.72,6.26),h(2,19.72,25.65,6.26),c("stucco",11.52,11.72,1.26,3.28,0,2.49);const r=new Yt(new Io(.48,1.05,_s.soil,20),e.soilMound);r.name="W1-Musa-bed",r.position.set(_s.x,_s.soil/2,_s.z),r.receiveShadow=!0,t.add(r),S3(t,c,n,mr),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(d=>{var i;d instanceof Yt&&(d.geometry.dispose(),(d.name.startsWith("banana-")||d.name==="W1-sign")&&((i=d.material.map)==null||i.dispose(),d.material.dispose()))})};for(const[d,i]of s)l("W1-"+d,i,e[d]);return t}const Os=.051;function k3(e){const o=new mo;o.name="Eva-steps",o.position.set(qo.ox,0,qo.oz),o.rotation.y=Math.atan2(-qo.az,qo.ax);const t=new Bt,s=new Bt,[n,a]=ce.across;ce.risers.forEach((f,u)=>{const p=ce.risers[u+1]??ce.end,m=.5*(u+1)/ce.risers.length,h=m-Os;t.box(f,0,n,p,h,a),s.box(f,h,n,f+Os,m,a),s.quad([f+Os,h,n],[f+Os,m,n],[p,m,n],[p,h,n]),s.quad([p,h,a],[p,m,a],[f+Os,m,a],[f+Os,h,a]),s.quad([p,h,n],[p,m,n],[p,m,a],[p,h,a])});function c(f,u,p){const m=(i,g)=>t.vertex([i,g,f],[0,0,p],i,g),h=m(0,0),r=m(u,0),d=m(u,.5*u/ce.end);t.tri(h,p>0?r:d,p>0?d:r)}c(-.64,ce.end,-1),c(n,ce.risers[0],1);for(const[f,u]of[[-1.05,-.64],[a,1.05]])t.quad([ce.end,0,f],[ce.end,0,u],[ce.end,.5,u],[ce.end,.5,f]);const l=It({key:"eva-stone",surface:`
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
}`});for(const f of[new Yt(t.build(),e.painted),new Yt(s.build(),l)])f.name=f.material===l?"Eva-stone":"Eva-risers",f.castShadow=f.receiveShadow=!0,o.add(f);return o}const da=Ka.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),P3="elena-south-lawn-west-wall",$s=(e,o)=>Jt(e,[o[0]-e[0],o[1]-e[1]]),X1=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function As(e){return(o,t,s,n,a,c,l)=>{const[f,u]=n0(e,(t+s)/2,(n+a)/2);o.obox(f,u,e.ax,e.az,Math.abs(s-t),Math.abs(a-n),c,l)}}function Ha(e,o,t,s){for(let n=1;n<o.length;n++){const a=o[n-1],c=o[n];As($s(a,c))(e,-.012,X1(a,c)+.012,-t/2,t/2,0,s)}}function Oa(e,o,t,s,n=!1,a=!1,c){const l=t/2,f=Math.min(.02,l*.68),u=o.map(([r,d])=>new We(r,d)),p=[],m=(r,d,i=0)=>{const g=[];c!==void 0&&(i=Math.max(i,c-s));const w=(x,v,S,z)=>g.push(e.vertex([r.x-d.y*x,v>0?v+i:0,r.y+d.x*x],[-d.y*S,z,d.x*S],x,v));w(-l,0,-1,0);for(const x of[-1,1])for(let v=0;v<=5;v++){const S=(x<0?v:5-v)*Math.PI/10;w(x*(l-f+f*Math.cos(S)),s-f+f*Math.sin(S),x*Math.cos(S),Math.sin(S))}w(l,0,1,0),p.push(g)},h=u.length;u.forEach((r,d)=>{const i=r.clone().sub(u[(d+h-1)%h]).normalize(),g=u[(d+1)%h].clone().sub(r).normalize();if(!n&&(d===0||d===h-1)){if(m(r,d===0?g:i,a&&d===0?Qt:0),a&&d===0){const z=Pt(Ht,r.x,r.y)[0],y=g.x*Ht.ax+g.y*Ht.az;m(r.clone().addScaledVector(g,(no-z)/y),g,Qt)}return}const w=Math.atan2(i.cross(g),i.dot(g));if(Math.abs(w)<.001){m(r,g);return}const x=l+.006,v=r.clone().addScaledVector(i,-x*Math.tan(Math.abs(w)/2)),S=v.clone().addScaledVector(new We(-i.y,i.x),Math.sign(w)*x);for(let z=0;z<=10;z++){const y=w*z/10,b=v.clone().rotateAround(S,y),M=a&&d===1?Qt*Pt(Ht,b.x,b.y)[0]/no:0;m(b,new We(Math.cos(i.angle()+y),Math.sin(i.angle()+y)),M)}}),n&&p.push(p[0]);for(let r=1;r<p.length;r++){const d=p[r-1],i=p[r];for(let g=1;g<d.length;g++)e.tri(d[g-1],d[g],i[g]),e.tri(d[g-1],i[g],i[g-1])}if(!n)for(const r of[p[0].slice().reverse(),p[p.length-1]]){const d=r.map(w=>e.pos.slice(w*3,w*3+3)),i=new c0().subVectors(new c0(...d[1]),new c0(...d[0])).cross(new c0().subVectors(new c0(...d[d.length-1]),new c0(...d[0]))).normalize(),g=d.map(w=>e.vertex(w,[i.x,i.y,i.z],0,w[1]));for(let w=2;w<g.length;w++)e.tri(g[0],g[w-1],g[w])}}function A3(e){const{s:o,o:t}=Rs.lamp,s=(a,c)=>n0(Be,o+a,t+c),n=(a,c,l=16,f=[0,0])=>{const u=c.map(([m,h])=>Array.from({length:l},(r,d)=>{const i=.081+(m-2.802)*.045/.333,g=(d+.5)*2*Math.PI/l,w=l===4?Math.SQRT2:1,[x,v]=s(h*w*Math.cos(g)+f[0]*i,h*w*Math.sin(g)+f[1]*i);return[x,m,v]})),p=(m,h)=>a.horizontal(u[m].map(([r,,d])=>[r,d]),c[m][0],h);p(0,!1);for(let m=1;m<u.length;m++)for(let h=0;h<l;h++){const r=(h+1)%l;a.quad(u[m-1][h],u[m][h],u[m][r],u[m-1][r])}p(u.length-1,!0)};n(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),n(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),n(e.glass,[[2.802,.081],[3.135,.126]],4);for(const a of[-1,1])for(const c of[-1,1])n(e.ironB,[[2.797,.008],[3.14,.009]],4,[a,c]);n(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),n(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function T3(e,o,t,s,n){const a=new Bt;for(const w0 of da)a.horizontal(w0,.098);const c=new Yt(a.build(),o.lawn);c.name="elena-junction-lawns",c.receiveShadow=!0,t.add(c);const l=new Bt;for(const w0 of Ka.borders){const nt=w0.id==="cervantes-elena-lawn-1-curb",lt=nt?[da[0][3],...w0.points]:w0.points;Oa(l,lt,.106,.145,!1,nt)}const f=Ka.regions.find(w0=>w0.id==="cervantes-lawn-door-path");e.terra.horizontal(f.ring,.006);for(const w0 of hn.planters)Oa(l,w0.ring,w0.wall,w0.height,!0);const u=Jt(Ge.origin,Ge.along),p=Ge.steps[0],[m,h]=Pt(Ht,...n0(u,p.width/2+.07,p.back)),r=.235,d=(Ge.bed.height-r)*no/Qt;Oa(l,[[5.02,.85],[d,.85],[m,.85],[m,h]].map(([w0,nt])=>n0(Ht,w0,nt)),.14,r,!1,!0,Ge.bed.height);const g=new Yt(l.build(),o.lawnLime);g.name="elena-lawn-lime",g.receiveShadow=g.castShadow=!0,t.add(g);const w=(w0,nt,lt,E0,x0)=>{const ht=As(w0),X0=nt-lt/2,W0=nt+lt/2,Q0=Math.sign(x0);for(let j0=0;j0<10;j0++){const U=X0+lt*j0/10;ht(e.timberDark,U,U+lt/10-.004,x0,x0+Q0*.033,.07,E0)}for(const j0 of[X0-.09,W0])ht(e.painted,j0,j0+.09,x0,x0+Q0*.085,0,E0+.12);ht(e.painted,X0-.1,W0+.1,x0,x0+Q0*.12,E0,E0+.12),ht(e.terra,X0-.04,W0+.04,x0,x0+Q0*.2,0,.1),ht(e.ironB,W0-.17,W0-.08,x0+Q0*.03,x0+Q0*.094,1,1.046)};for(const w0 of K1.walls.filter(nt=>nt.id.startsWith("elena-south-")))for(let nt=1;nt<w0.points.length;nt++){const lt=w0.points[nt-1],E0=w0.points[nt],x0=$s(lt,E0),ht=X1(lt,E0),X0=w0.thickness/2,W0=As(x0),Q0=w0.id==="elena-south-mouth-patio-wall"&&nt===1,j0=Q0?.765:0,U=Q0?.142:0;if(Q0&&W0(e.painted,0,ht,-X0,X0,0,U),W0(e.painted,j0,ht,-X0,X0,U,w0.height),W0(e.painted,j0-.025,ht+.025,-X0-.03,X0+.03,w0.height,w0.height+.065),Q0){const X=X0+.03;e.painted.horizontal([n0(x0,j0-.025,-X),n0(x0,ht+.025,-X),n0(x0,ht+.025,X),n0(x0,j0-.025,X)],w0.height,!1)}for(const X of w0.doors){const[Z]=Pt(x0,X.at[0],X.at[1]);Z>0&&Z<ht&&w(x0,Z,X.width,X.height,-X0)}for(const X of Rs.climbers.filter(Z=>Z.wall===w0.id&&Z.segment===nt-1)){const Z=X.side==="west"?1:-1;n.push({p:n0(x0,X.from,Z*X0),q:n0(x0,X.to,Z*X0),n:[Z*x0.cx,Z*x0.cz],top:X.height+.24,base:X.height*.46})}if(w0.id===P3&&nt===1){const X=Rs.sign;[...X.plaques].reverse().forEach((Z,t0)=>{const[p0,Y]=n0(x0,X.from+X.plaqueWidth/2+t0*(X.plaqueWidth+X.gap),-X0);s.push({x:p0,z:Y,y:X.y,nx:-x0.cx,nz:-x0.cz,text:Z,w:X.plaqueWidth,h:X.plaqueHeight,darkTiles:!0})})}}for(const w0 of Rs.facade){const nt=As($s(w0.face[0],w0.face[1]));for(const lt of w0.boxes)nt(e.painted,lt.along[0],lt.along[1],-lt.out[1],-lt.out[0],lt.y[0],lt.y[1])}const x=hn.planters.find(w0=>w0.id==="elena-south-east-bed-mouth");e.coir.horizontal(x.ring,.108),A3(e);const{wall:v,pergola:S,steps:z}=rs,[y,b]=v.points,M=$s(y,b);Ha(e.painted,v.points,v.thickness,v.height),Ha(e.painted,v.points,v.thickness+.05,.14),w(M,v.door.along,v.door.width,v.door.height,v.thickness/2);const[P,A]=S.points,q=$s(P,A),G=X1(P,A),E=As(q),I=S.depth/2,T=S.width/2;for(const w0 of[0,G])E(e.ironG,w0-T/2,w0+T/2,-.05,.05,0,S.height),E(e.ironG,w0-T,w0+T,-.08,.08,0,.18),E(e.painted,w0-T,w0+T,-I,I,S.height-.1,S.height+.04);const R=new qs;R.moveTo(-.1,0),R.quadraticCurveTo(G/2,.36,G+.1,0),R.lineTo(G+.1,.13),R.quadraticCurveTo(G/2,.49,-.1,.13),R.closePath();const C=new Ys(R,{depth:.094,bevelEnabled:!1,curveSegments:24});C.rotateY(-Math.atan2(q.az,q.ax));for(const w0 of[-I,0,I-.094]){const nt=new Yt(C,o.painted),[lt,E0]=n0(q,0,w0);nt.position.set(lt,S.height,E0),nt.castShadow=nt.receiveShadow=!0,t.add(nt)}for(let w0=0;w0<=12;w0++){const nt=w0/12,lt=S.height+.105+.18*(1-(2*nt-1)**2);E(e.timberDark,nt*G-.022,nt*G+.022,-I-.06,I+.06,lt,lt+.05)}const D=kn.planter,_=dc;Ha(e.painted,[..._,_[0]],D.wall,D.height),e.coir.horizontal(_,D.height-.025);const j=As(T1);j(e.painted,0,z.risers[0],-.41,.41,-.04,.005),z.risers.forEach((w0,nt)=>{const lt=z.risers[nt+1]??z.end,E0=gs*(nt+1)/z.count;j(e.painted,w0,lt,-.41,.41,0,E0),j(e.terra,w0+.065,lt,-.39,.39,E0,E0+.004)});const W=As(qo),F=hs.gatewayAlong,O=hs.opening/2,V=.51+hs.height;for(const w0 of[-1,1]){W(e.painted,F-.15,F+.15,w0*O,w0*(O+hs.pierWidth),0,V);for(let nt=0;nt<=9;nt++){const lt=F-.95+nt*.09;W(e.ironG,lt-.01,lt+.01,w0*.816,w0*.842,.54,V-.08)}for(const nt of[.54,.73,1.52,V-.3,V-.1])W(e.ironG,F-.97,F-.12,w0*.807,w0*.85,nt,nt+.03)}W(e.painted,F-.15,F+.15,-O-hs.pierWidth,O+hs.pierWidth,V,V+hs.headHeight),W(e.painted,F-.2,F+.2,-O-.33,O+.33,V+hs.headHeight,V+hs.headHeight+.07);const N=kn.gateway,[H,Q]=N.points,h0=$s(H,Q),b0=As(h0),m0=$s(kn.lane.from,kn.lane.to),q0=-Pt(m0,...H)[1]/(h0.ax*m0.cx+h0.az*m0.cz),[B0,F0]=N.opening.map(w0=>q0+w0),ct=N.pier;b0(e.painted,0,B0,-.125,.125,0,N.height),b0(e.painted,F0,X1(H,Q),-.125,.125,0,N.height);for(const w0 of[B0-ct.width,F0])b0(e.painted,w0,w0+ct.width,-.37/2,ct.depth/2,0,ct.height);b0(e.painted,B0,F0,-.125,.125,N.height,ct.height),b0(e.painted,B0-.46,F0+.46,-.23,.23,ct.height,ct.height+.1);for(let w0=0;w0<14;w0++)b0(e.ironB,F0-.042,F0,.11+w0*.106,.126+w0*.106,.05,1.95);for(const w0 of[.05,.88,1.92])b0(e.ironB,F0-.046,F0,.11,1.51,w0,w0+.04)}const dc=[...kn.planter.ring,...rs.cap.ring.slice(1,-1).reverse()];function I3(e){const o=Ct+.3,t=Ct+M1+.12,s=dn/2+.04;for(const{side:n,bays:a}of Vn){const c=(l,f,u,p,m,h,r)=>{const[d,i]=n0(Mt,(f+u)/2,n*(p+m)/2);l.obox(d,i,Mt.ax,Mt.az,u-f,m-p,h,r),h>0&&l.horizontal(be(Mt,f,u,n*p,n*m),h,!1)};for(const l of a)c(e.stucco,l-s-.005,l+s+.005,o-.005,t+.005,bs-.005,5.8),c(e.stucco,l-s-.005,l+s+.005,t-.06,t+.005,0,bs);c(e.stucco,.003,1.02,o-.005,Ct+1.005,bs-.005,5.76),c(e.painted,-.32,.035,Ct-.115,o+.018,0,.74),c(e.painted,-.33,.048,Ct-.126,o+.028,.74,.776)}}class Po{constructor(o,t,s=!0){it(this,"mats",[]);it(this,"cols",[]);this.geo=o,this.mat=t,this.cast=s}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new yc(this.geo,this.mat,this.mats.length);for(let s=0;s<this.mats.length;s++)t.setMatrixAt(s,this.mats[s]),t.setColorAt(s,this.cols[s]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function F1(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],s=[],n=[];for(const[l,f]of o)t.push(l,f,-Math.abs(l)*.35),s.push(l/e+.5,f),n.push(0,0,1);const a=[];for(let l=1;l<o.length-1;l++)a.push(0,l,l+1);const c=new Bo;return c.setAttribute("position",new ye(t,3)),c.setAttribute("normal",new ye(n,3)),c.setAttribute("uv",new ye(s,2)),c.setIndex(a),c.computeVertexNormals(),c}function $a(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],s=[],n=[];for(const[l,f]of t)s.push(l,f,-Math.abs(l)*o-f*f*.12),n.push(l/e+.5,f);const a=[];for(let l=1;l<t.length-1;l++)a.push(0,l,l+1);const c=new Bo;return c.setAttribute("position",new ye(s,3)),c.setAttribute("uv",new ye(n,2)),c.setIndex(a),c.computeVertexNormals(),c}function Ya(e=3){const o=[],t=[],s=[];for(let a=0;a<e;a++){const c=a/e*Math.PI*2,l=o.length/3,f=[[0,0,0]];for(let u=0;u<=6;u++){const p=(u/6-.5)*1.6,m=1-Math.abs(p)*.3,h=c+p*.55;f.push([Math.cos(h)*m,Math.sin(h)*m,.25+Math.abs(p)*.1])}for(const u of f)o.push(u[0],u[2],u[1]),t.push(.5+u[0]*.5,.5+u[1]*.5);for(let u=1;u<f.length-1;u++)s.push(l,l+u,l+u+1)}const n=new Bo;return n.setAttribute("position",new ye(o,3)),n.setAttribute("uv",new ye(t,2)),n.setIndex(s),n.computeVertexNormals(),n}function E3(e=22,o=.75){const t=[],s=[],n=[],c=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),s.push(.45,0,.55,0,.55,.3,.45,.3),n.push(c,c+1,c+2,c,c+2,c+3);for(let f=0;f<e;f++){const u=(f/(e-1)-.5)*Math.PI*1.25,p=Math.sin(u),m=Math.cos(u),h=o*(.94+.06*Math.cos(8.4*f)),r=t.length/3,d=g=>-g*g*(.14+.04*Math.sin(4*f))*(.6+Math.abs(u)),i=4;for(let g=0;g<=i;g++){const w=g/i,x=w*h,v=[.003,.021,.018,.014,.004][g],S=p*x,z=.55+m*x,y=d(w)+Math.abs(p)*.05*w;t.push(S-m*v,z+p*v,y,S,z,y+v*.52,S+m*v,z-p*v,y-v*.15),s.push(0,w,.5,w,1,w)}for(let g=0;g<i;g++)for(let w=0;w<2;w++){const x=r+g*3+w;n.push(x,x+1,x+4,x,x+4,x+3)}}const l=new Bo;return l.setAttribute("position",new ye(t,3)),l.setAttribute("uv",new ye(s,2)),l.setIndex(n),l.computeVertexNormals(),l}function D3(e=2.6,o=34){const t=[],s=[],n=[],a=u=>new c0(0,e*(.42*Math.sin(u*Math.PI*.62)-.3*u*u),-u*e),c=u=>a(Math.min(1,u+.01)).sub(a(Math.max(0,u-.01))).normalize();{const p=t.length/3;for(let m=0;m<=14;m++){const h=m/14,r=a(h),d=.035*(1-h*.8);t.push(r.x-d,r.y+.01,r.z,r.x+d,r.y+.01,r.z),s.push(.45,h,.55,h)}for(let m=0;m<14;m++){const h=p+m*2;n.push(h,h+1,h+3,h,h+3,h+2)}}const l=new c0(0,1,0);for(let u=0;u<o;u++){const p=.1+u/o*.88,m=a(p),h=c(p);for(const r of[-1,1]){const d=(.7*Math.sin(Math.min(1,p*1.05+.08)*Math.PI)+.14)*(.9+.2*((u*7+(r>0?3:0))%5)/5),i=new c0(r*.78,.3-p*.35,0).addScaledVector(h,.5).normalize(),g=t.length/3,w=3;for(let x=0;x<=w;x++){const v=x/w,S=m.clone().addScaledVector(i,d*v).addScaledVector(l,-.22*d*v*v),z=.042*(1-v*.75);t.push(S.x-h.x*z,S.y-h.y*z,S.z-h.z*z,S.x+h.x*z,S.y+h.y*z+.004,S.z+h.z*z),s.push(0,v,1,v)}for(let x=0;x<w;x++){const v=g+x*2;n.push(v,v+1,v+3,v,v+3,v+2)}}}const f=new Bo;return f.setAttribute("position",new ye(t,3)),f.setAttribute("uv",new ye(s,2)),f.setIndex(n),f.computeVertexNormals(),f}function q3(){const e=[],o=[],t=[],s=c=>new c0(.03*Math.sin(c*5),.1*c-.3*c*c,-.5*c),n=new c0(0,1,0);for(let c=0;c<6;c++){const l=c===5?.12:c%2?1:-1,f=s(.12+c*.176),u=new c0(l*.85,.12,c===5?-1:-.55).normalize(),p=.3-.012*c,m=new c0().crossVectors(u,n).normalize();for(let h=0;h<6;h++){const r=(h+1)/6,d=f.clone().addScaledVector(u,p*r).addScaledVector(n,-.17*r*r),i=.098*(1-.45*Math.abs(r-.45));for(const g of[-1,1]){const w=m.clone().multiplyScalar(g).addScaledVector(u,.35).addScaledVector(n,-.22).normalize(),x=u.clone().multiplyScalar(i*.24),v=e.length/3,S=d.clone().addScaledVector(w,i*.5),z=d.clone().addScaledVector(w,i);for(const y of[d,S.clone().add(x),z,S.clone().sub(x)])e.push(y.x,y.y,y.z);o.push(.5,0,1,.5,.5,1,0,.5),t.push(v,v+1,v+2,v,v+2,v+3)}}}const a=new Bo;return a.setAttribute("position",new ye(e,3)),a.setAttribute("uv",new ye(o,2)),a.setIndex(t),a.computeVertexNormals(),a}const Ks=new Ye,Dn=new Ls,qn=new Yi,v1=new c0,Js=new c0;function Wt(e,o,t,s,n,a,c,l,f){qn.set(n,a,c,"YXZ"),Dn.setFromEuler(qn),v1.set(o,t,s),Js.set(l,l,l),Ks.compose(v1,Dn,Js),e.add(Ks,f)}function $t(e,o=0){return o===1?new Dt(k(e,.04,.075),k(e,.12,.2),k(e,.03,.055)):o===2?new Dt(k(e,.09,.15),k(e,.18,.27),k(e,.045,.08)):new Dt(k(e,.05,.11),k(e,.15,.27),k(e,.03,.065))}function ps(e){return new Dt(k(e,.55,.78),k(e,.015,.05),k(e,.2,.36))}function G3(e,o,t,s,n=[]){const a=new mo;a.name="foliage";const c=gt(20261212),l=new Po(F1(),e.leaves),f=new Po(F1(.55),e.leaves),u=new Po(F1(.7),e.leaves),p=new Po(Ya(3),e.bracts),m=new Po(Ya(5),e.bracts,!1),h=new Po(E3(),e.fronds),r=new Po(D3(),e.fronds),d=new Po($a(.16),e.fronds),i=new Po(q3(),e.leaves),g=new Po($a(.05,.2),e.leaves,!1),w=[],x=[],v=new Po(Ya(3),e.bracts,!1),S=new Po(F1(.5),e.bark,!1),z=new Po($a(.035,.15),e.leaves,!0),y=gt(4242),b=new Bt,M=[],P=[],A=[],q=[],G=[],E=[],I=Math.max(.3,t),T=(L,B,K,e0,$,a0,s0,r0,T0=M)=>{const d0=Math.hypot(e0-L,$-B,a0-K),D0=new Io(r0,s0,d0,7,1,!0);D0.translate(0,d0/2,0);const Z0=new c0(e0-L,$-B,a0-K).normalize();D0.applyQuaternion(new Ls().setFromUnitVectors(new c0(0,1,0),Z0)),D0.translate(L,B,K),T0.push(D0)},R=(L,B)=>.055*Math.sin(18*L.x+13*L.y+22*L.z+B),C=(L,B,K,e0,$)=>{const a0=new Vo(e0,e0>.3?2:1),s0=a0.getAttribute("position");for(let r0=0;r0<s0.count;r0++){const T0=new c0().fromBufferAttribute(s0,r0),d0=1+R(T0,L);s0.setXYZ(r0,T0.x*d0,T0.y*d0*$,T0.z*d0)}a0.translate(L,B,K),w.push(a0)},D=(L,B,K,e0,$,a0,s0=l,r0=.09,T0,d0=c)=>{C(L,B,K,e0*.94,.85);const D0=Math.round($*I);for(let Z0=0;Z0<D0;Z0++){const V0=d0()*2-1,z0=d0()*Math.PI*2,u0=e0*(.79+.14*Math.cbrt(d0())),P0=Math.sqrt(1-V0*V0)*Math.cos(z0),R0=Math.sqrt(1-V0*V0)*Math.sin(z0),I0=L+P0*u0,A0=B+V0*u0*.85,_0=K+R0*u0;if(!(A0<.02))if(T0&&d0()<T0.frac)Wt(T0.sc,I0,A0,_0,d0()*6,d0()*6,d0()*6,T0.size*k(d0,.7,1.3),T0.col());else{const O0=Math.atan2(P0,R0);Wt(s0,I0,A0,_0,Math.acos(Math.max(-1,Math.min(1,V0)))+k(d0,-.5,.5),O0+k(d0,-.6,.6),k(d0,-.6,.6),r0*k(d0,.75,1.25),$t(d0,a0))}}};for(const L of n){const B=L.hall?Xo([l.mats,l.cols,w]):void 0;D(L.x,L.y,L.z,L.r,Math.round(L.n*1.6),1,l,.092,L.flower==="red"?{col:()=>new Dt(.72,k(c,.01,.05),.03),frac:.14,sc:m,size:.032}:void 0),B==null||B()}const _=gt(2520),j=(L,B,K,e0,$,a0,s0,r0)=>{const T0=yt+(e0+K)/2,[d0,D0]=n0(Mt,L,B),Z0=yt+K+.04;T(d0,yt+(L===8.25?.43:.28),D0,d0,Z0,D0,.029,.019);for(const I0 of[-1,1]){const[A0,_0]=n0(Mt,L+$*I0*.45,B+a0*I0*.4);T(d0,Z0,D0,A0,T0,_0,.017,.007)}const V0=new Vo(1,4),z0=V0.getAttribute("position"),u0=I0=>Math.sign(I0)*Math.pow(Math.abs(I0),L===8.25?.72:.51);for(let I0=0;I0<z0.count;I0++){const A0=z0.getX(I0),_0=z0.getY(I0),O0=z0.getZ(I0),ut=Math.sin(A0*7+_0*6+O0*5+L*B),J0=L===8.25?1+.095*ut+.075*Math.cos(10*O0-5*A0+B)+.08*_0:1+.047*ut,[ft,U0]=n0(Mt,L+u0(A0)*$*J0,B+s0*_0+u0(O0)*a0*J0*(.94+.1*_0));z0.setXYZ(I0,ft,T0+(u0(_0)*J0+s0*O0*2)*(e0-K)/2,U0)}V0.computeVertexNormals(),w.push(V0);const P0=new c0,R0=new c0;for(let I0=0;I0<r0*I;I0++){const A0=Math.floor(_()*z0.count/3)*3;P0.fromBufferAttribute(z0,A0).lerp(R0.fromBufferAttribute(z0,A0+1),_()),P0.lerp(R0.fromBufferAttribute(z0,A0+2),_()**2);const _0=Math.atan2(P0.x-d0,P0.z-D0)+k(_,-.85,.85),O0=Math.PI/2-(P0.y-T0)*1.8+k(_,-.7,.7),ut=ee.smoothstep((P0.y-T0)/(e0-K),.11,.46),J0=$t(_,1).multiplyScalar(k(_,.55,1.22)+(P0.y-T0)*.45);L===8.25&&J0.multiplyScalar(.57+.23*ut),J0.multiply(new Dt(.71+1.85*ut,.77+1.21*ut,.78+.24*ut)),Wt(l,P0.x,P0.y,P0.z,O0,_0,_()*6.28,k(_,.055,I0%9===0?.19:.12),J0)}};j(8.25,-1,.49,1.36,.41,.42,-.065,1450),j(8.25,1,.47,1.16,.42,.47,.087,1450),j(9.55,-.91,.34,1.22,.72,.31,-.02,1300),j(10.08,.92,.35,1.37,.73,.37,.02,1550),j(11.15,-.93,.35,1.36,.73,.3,.015,1300),j(11.55,.94,.35,1.48,.68,.36,-.03,1500);const W=gt(2202),[F,O]=n0(Mt,9.66,-.94),V=yt+1.99,[N,H]=n0(Mt,9.636,-.93);T(N,yt+.28,H,F,V,O,.055,.034);const Q=new Er(1,1,1,9),h0=Q.getAttribute("position");for(let L=0;L<h0.count;L++){const B=Math.floor(L/2)/9;h0.setXYZ(L,h0.getX(L)*.043*(1-B**3),.26*B-1.06*B*B,.45*(1-(1-B)**2))}Q.computeVertexNormals();const b0=new Po(Q,e.fronds),m0=gt(2519);for(let L=0;L<86;L++){const B=L%5===0,K=B?k(m0,-1.65,-1.16):k(m0,-.41,.18),e0=L*2.4,$=k(m0,-.42,.42),a0=B?k(m0,.39,.69):k(m0,.7,1.14),r0=-(Mt.cx*Math.sin(e0)+Mt.cz*Math.cos(e0))*(.45*Math.cos(K)-.8*Math.sin(K)),T0=(Ie.hw-.97)/Math.max(.01,r0);Wt(b0,F,V,O,K,e0,$,Math.min(a0,T0),$t(m0,2).multiplyScalar(k(m0,.32,1.02)))}for(let L=0;L<290;L++)W();for(const L of[-1,1]){const[B,K]=n0(Mt,L<0?11.15:11.55,L*.94),e0=yt+2.44;T(B,yt+.25,K,B,e0,K,.046,.025);for(let $=0;$<8;$++){const a0=$===0,s0=k(W,10,12.8),r0=L*k(W,.23,1),T0=k(W,3.24,3.61),[d0,D0]=a0?n0(Mt,L<0?10.48:11.06,L<0?-.17:.09):n0(Mt,s0,r0),Z0=a0?L<0?3.5:3.38:T0;T(B,e0,K,d0,Z0,D0,.021,.006),D(d0,Z0,D0,k(W,.24,.43),240,2,l,.12,{col:()=>ps(W),frac:.027,sc:p,size:.054},W)}}const q0=gt(2521);for(const L of[-1,1]){const[B,K]=n0(Mt,L<0?11.15:11.55,L*.94),[e0,$]=n0(Mt,L<0?10.35:10.83,L*.17),a0=yt+2.75;T(B,yt+2.44,K,e0,a0,$,.018,.009);for(let s0=0;s0<7;s0++){const r0=.22+.13*s0,T0=[B+(e0-B)*r0,a0-.31*(1-r0),K+($-K)*r0],d0=L<0?10.5:11,[D0,Z0]=n0(Mt,d0+k(q0,-.32,.32),L*(.64-.79*r0+k(q0,-.14,.14))),V0=k(q0,2.82,3.13);T(...T0,D0,V0,Z0,.008,.002);for(let z0=0;z0<56*I;z0++){const u0=k(q0,.18,1);Wt(l,T0[0]+u0*(D0-T0[0]),T0[1]+u0*(V0-T0[1]),T0[2]+u0*(Z0-T0[2]),k(q0,.3,2.95),z0*2.4,q0()*6.28,k(q0,.068,.145),$t(q0,2).multiplyScalar(k(q0,.7,1.65)))}}}for(const L of[-1,1]){const B=$e.a0+(L<0?1.7:1.1),[K,e0]=n0(Mt,B,L*($e.path+.14)),$=yt+.49;T(K,yt,e0,K,$,e0,.032,.019);for(let a0=0;a0<5;a0++){const[s0,r0]=n0(Mt,B+k(W,-.35,.35),L*k(W,.5,1.02)),T0=$+k(W,.08,L<0?.86:.49);T(K,$,e0,s0,T0,r0,.014,.005),D(s0,T0,r0,k(W,.18,.32),118,2,l,.115,void 0,W)}}const B0=gt(3164),{from:F0,to:ct}=Qe.lane,w0=Jt(ct,[ct[0]-F0[0],ct[1]-F0[1]]),nt=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],lt=[];for(const[L,[B,K,e0,$]]of nt.entries()){const[a0,s0]=n0(w0,-B,K),r0=e0+k(B0,-.04,.04);T(a0,0,s0,a0,r0,s0,.078,.055);const T0=L===1||L===3;if(T0){lt.push(new c0(a0,r0,s0));const d0=new $i(.055,7,-Math.PI/2);M.push(d0.rotateX(-Math.PI/2).translate(a0,r0,s0))}for(let d0=0;d0<19;d0++){const D0=(d0<6?.15:.66)+B0()*.61,Z0=$*k(B0,.64,1.04),V0=$t(B0,2);T0&&V0.multiplyScalar(d0<6?.71:.52),Wt(h,a0,r0,s0,-D0,2.4*d0+L,.19*Math.sin(3*L+d0),Z0,V0)}}const E0=gt(28002967);for(const{x:L,y:B,z:K}of lt){const e0=E0()*Math.PI*2;for(let $=0;$<24;$++){const a0=$/23,s0=1.07+1.43*a0+k(E0,-.18,.18),r0=e0+2.4*$+k(E0,-.24,.24),T0=k(E0,-.5,.5),d0=k(E0,.33,.435),D0=$t(E0,2).multiplyScalar(k(E0,.37,.65));D0.r*=1+.37*a0,Wt(h,L,B,K,-s0,r0,T0,d0,D0)}}for(const L of[-1,1])for(const B of[1.3,2.2,4.7,5.6,6.5,7.4]){const[K,e0]=n0(Fe,B,L*.97);for(const $ of[-.23,0,.23])for(let a0=0;a0<32;a0++)Wt(d,K+$*Fe.ax,.313,e0+$*Fe.az,-k(B0,.18,1.35),2.4*a0,0,k(B0,.25,.49),$t(B0,2).multiplyScalar(a0%4?1:2.4))}const x0=_c.trees[0],[ht,X0]=x0.point,W0=Xo([l.mats,l.cols,w]);D(ht,1.65,X0,.65,820,1,l,.08),W0(),G.push({x:ht,z:X0,r:.14});const Q0=(L=!1)=>Xo([...[l,f,u,p,m,h,r,d,g,v,S,z].flatMap(B=>[B.mats,B.cols]),...L?[]:[G,E],w,x,M,A,q,b.idx]),j0=Jt(Ge.origin,Ge.along),U=o.beds;let X=!1,Z=!1;for(let L=0;L<U.length;L++){const B=U[L];if(B.width<.3)continue;const[K,e0]=Pt(Be,B.x,B.z),$=K>.7&&K<2.2&&e0<0&&e0>-1.55,[a0,s0]=Pt(Mt,B.x,B.z),r0=B.lane==="elena-north"&&Math.abs(a0+2.86)<.12&&Math.abs(s0)<2.42,[T0,d0]=Pt(j0,B.x,B.z),D0=B.lane==="cervantes"&&Math.abs(T0-.72)<.1&&Math.abs(d0+.6)<.1,Z0=B.lane==="cervantes"&&Math.abs(T0+1.08)<.1&&Math.abs(d0+.6)<.1,V0=Math.abs(e0+1.643)<.04,z0=B.lane==="cervantes"&&Math.abs(K-1.44)<.04&&(V0||Math.abs(e0+2.243)<.04),[u0,P0]=Pt(Ht,B.x,B.z),R0=B.lane==="cervantes"&&u0>-6.71&&u0<-4.59&&Math.abs(P0-1.397)<.01;R0&&(X=!0);const I0=B.lane==="cervantes"&&u0>-7.31&&u0<-3.98&&Math.abs(P0+1.403)<.01;I0&&(Z=!0);const A0=R0||I0?Xo([w,l.mats,l.cols,u.mats,u.cols,m.mats,m.cols,d.mats,d.cols]):z0?Xo([w,l.mats,l.cols,m.mats,m.cols]):D0||Z0?Xo([w,x,l.mats,l.cols,m.mats,m.cols]):r0?Q0(!0):B.lane==="cervantes"&&($||Qa(B.x,B.z))?Q0():void 0,O0=B.lane==="cervantes"&&Math.abs(d0+.6)<.1&&T0>-1.8&&T0<-1.4?Xo([w,x,l.mats,l.cols,m.mats,m.cols]):void 0,ut=U[L-1];ut&&ut.lane===B.lane&&Math.hypot(ut.x-B.x,ut.z-B.z)<.9;const J0=Math.floor(B.s/6.5)+(B.nx>0?100:0),ft=gt(J0*7919+B.lane.length*31)(),U0=B.width;{const H0=Math.min(.42,U0*.55),at=[new Dt(.85,.8,.72),new Dt(.75,.22,.42),new Dt(.45,.3,.75),new Dt(.9,.55,.08)][Math.floor(gt(J0*31+7)()*4)];U0>.8&&L%3===1&&D(B.x,.45,B.z,Math.min(.5,U0*.4),180,0,l,.08),D(B.x,.18,B.z,H0,150,0,l,.07,{col:()=>at.clone().multiplyScalar(k(c,.8,1.1)),frac:.16,sc:m,size:.026})}{const H0=B.lane==="garden"?yt:0,at=-B.nz,St=B.nx;if(L%2===0&&U0>.35){const jt=new O1(1,12,6,0,Math.PI*2,0,Math.PI/2);jt.scale(Math.min(.6,U0*.6),.2+.06*y(),.45),jt.rotateY(Math.atan2(B.nx,B.nz)),jt.translate(B.x,H0+.08,B.z),x.push(jt);const Tt=gt(L*977+J0)();if(Tt<.5){const Ot=Math.min(.62,U0*.5)*k(y,.85,1.15);if(D(B.x,H0+.14+Ot*.75,B.z,Ot,560,0,l,.095,y()<.35?{col:()=>new Dt(.9,.86,.8),frac:.06,sc:m,size:.02}:void 0,y),B.lane==="elena-north"&&B.nx<0&&Math.abs(B.s-29.25)<.1){const Rt=gt(2461),Xt=new c0(0,1,0);for(let te=0;te<Math.round(560*Math.sqrt(I));te++){const Kt=k(Rt,-.63,1),se=Rt()*Math.PI*2,he=Math.sqrt(1-Kt*Kt),pe=new c0(he*Math.cos(se),Kt,he*Math.sin(se)),fe=pe.clone().multiplyScalar(.94*Ot);fe.multiplyScalar(.94+R(fe,B.x));const xe=new c0(B.x+fe.x,H0+.14+Ot*.75+.85*fe.y,B.z+fe.z);for(let to=0;to<4;to++){const ko=se+2.4*to,ss=pe.clone().add(new c0(.71*Math.cos(ko),k(Rt,-.28,.68),.71*Math.sin(ko))).normalize();Dn.setFromUnitVectors(Xt,ss).multiply(new Ls().setFromAxisAngle(Xt,Rt()*Math.PI)),Js.setScalar(k(Rt,.082,.132)),f.add(Ks.compose(xe,Dn,Js),$t(Rt,1).multiplyScalar(k(Rt,.72,1.62)))}}}}else if(Tt<.72){const Ot=Tt>.56,Rt=Math.round(120*I);for(let Xt=0;Xt<Rt;Xt++){const te=y()*Math.PI*2,Kt=Math.sqrt(y())*Math.min(.32,U0*.4),se=B.x+Math.cos(te)*Kt,he=B.z+Math.sin(te)*Kt,pe=k(y,.5,.9)*(1-Kt*.8),fe=new Dt(k(y,.12,.2),k(y,.2,.28),k(y,.12,.18));Wt(z,se,H0+.1,he,k(y,-.35,.35)+(Kt>.2?.2:0),y()*6.3,k(y,-.3,.3),pe,fe),Ot&&y()<.45&&Wt(m,se+k(y,-.03,.03),H0+.1+pe*.95,he+k(y,-.03,.03),y()*6,y()*6,y()*6,.022,new Dt(k(y,.32,.42),k(y,.2,.26),k(y,.62,.78)))}}else{for(let Rt=0;Rt<16;Rt++){const Xt=Rt/16*Math.PI*2+y()*.3,te=Rt<5?k(y,.15,.4):k(y,.6,1.15),Kt=new Dt(k(y,.17,.22),k(y,.26,.32),k(y,.22,.27));Wt(d,B.x,H0+.16,B.z,-te,Xt,0,k(y,.75,1),Kt)}G.push({x:B.x,z:B.z,r:.3})}}const Et=Math.round(k(y,2,6)*I);for(let jt=0;jt<Et;jt++){const Tt=U0/2+.16+Math.pow(y(),2)*.4,Ot=k(y,-.35,.35),Rt=B.x-B.nx*Tt+at*Ot,Xt=B.z-B.nz*Tt+St*Ot;y()<.7?Wt(v,Rt,H0+.004,Xt,-Math.PI/2+k(y,-.2,.2),y()*6.3,0,k(y,.025,.04),ps(y)):Wt(S,Rt,H0+.006,Xt,-Math.PI/2+k(y,-.25,.25),y()*6.3,0,k(y,.05,.08),new Dt(k(y,.45,.6),k(y,.3,.4),k(y,.12,.18)))}}if(ft<.2){const H0=.75+.35*gt(J0*13)(),at=new Ko(.62,H0,Math.min(U0,.95)*.9);at.lookAt(new c0(B.nx,0,B.nz)),at.translate(B.x,H0/2,B.z),w.push(at);const St=340;for(let Et=0;Et<St*I;Et++){const jt=c(),Tt=k(c,-.3,.3),Ot=Math.min(U0,.95)*.45,Rt=jt<.35?k(c,-Ot,Ot):(jt<.7?-1:1)*(Ot-.002),Xt=B.x-B.nz*Tt+B.nx*Rt,te=B.z+B.nx*Tt+B.nz*Rt,Kt=jt<.35?H0-.002:k(c,.05,H0);Wt(f,Xt,Kt,te,k(c,-1.5,1.5),c()*6.3,k(c,-1,1),.065*k(c,.8,1.2),$t(c,1))}}else if(ft<.62){if(L%2===0){const H0=Math.min(.55,U0*.55),at=ft<.52;D(B.x,H0*.95,B.z,H0,160,0,l,.07,at?{col:()=>new Dt(k(c,.3,.4),k(c,.45,.55),k(c,.75,.9)),frac:.22,sc:m,size:.018}:{col:()=>new Dt(.75,k(c,.02,.06),.04),frac:.08,sc:m,size:.025})}}else if(ft<.8){if(L%2===0){const H0=Math.round(16*I);for(let at=0;at<H0;at++){const St=c()*Math.PI*2,Et=k(c,.3,1.1);Wt(u,B.x+k(c,-.2,.2),k(c,.05,.3),B.z+k(c,-.2,.2),-Et,St,0,k(c,.22,.38),$t(c,0))}}}else if(ft<.88&&L%6===0&&U0>.6){for(let H0=0;H0<3;H0++){const at=H0/3*Math.PI*2+c(),St=k(c,.38,.5);D(B.x+Math.cos(at)*.22,St*.95+k(c,0,.25),B.z+Math.sin(at)*.22,St,200,0,l,.075,{col:()=>new Dt(.9,.86,.78),frac:.05,sc:m,size:.02})}G.push({x:B.x,z:B.z,r:.35})}else D(B.x,.18,B.z,.3,90,0,l,.07);if(O0){O0();const H0=gt(25392463),at=gt(24632539),St=(Kt,se,he)=>{const[pe,fe]=n0(j0,Kt,se);return new c0(pe,he,fe)},Et=new Ko(2,2,2,12,9,6).toNonIndexed(),jt=Et.getAttribute("position"),Tt=new c0,Ot=new c0;for(let Kt=0;Kt<jt.count;Kt++){Tt.fromBufferAttribute(jt,Kt),Ot.copy(Tt).clampScalar(-.73,.73),Tt.sub(Ot).setLength(.27).add(Ot);const{x:se,y:he,z:pe}=Tt,xe=.356+(1.125-.071*se+.029*Math.sin(6*se+2*pe)+.015*Math.sin(13*se-4*pe)-.356)*(.5+.5*he),to=ee.smoothstep(xe,.51,.67),ko=-.872+.153*pe+to*(.061*pe-.055+.013*Math.sin(8*se+5*he)),ss=St(-2.074+.49*se+.008*Math.sin(5*he+3*pe),ko,xe);jt.setXYZ(Kt,ss.x,ss.y,ss.z)}Et.computeVertexNormals(),w.push(Et);const Rt=new ns,Xt=new c0,te=new c0;for(let Kt=0;Kt<jt.count;Kt+=3){Rt.setFromAttributeAndIndices(jt,Kt,Kt+1,Kt+2).getNormal(Xt);const he=-(Xt.x*j0.cx+Xt.z*j0.cz)<-.65?530:2450,pe=Math.floor(Rt.getArea()*he*Math.sqrt(I)+H0());for(let fe=0;fe<pe;fe++){if(te.lerpVectors(Rt.a,Rt.b,H0()).lerp(Rt.c,1-Math.sqrt(H0())),te.y<.54)continue;const xe=$t(H0,1).multiplyScalar(k(H0,.78,1.52)+.43*Xt.y);xe.r*=1.45,xe.b*=.78;const to=k(H0,.038,.067)*ee.smoothstep(te.y,.53,.613);Wt(f,te.x,te.y,te.z,k(H0,.25,2.7),H0()*6.28,H0()*6.28,to,xe)}}for(const Kt of[-1.76,-1.974,-2.21,-2.406]){const se=St(Kt,-.473,.369),he=St(Kt-.03,-.527,.908);T(se.x,se.y,se.z,he.x,he.y,he.z,.014,.008);for(let pe=0;pe<5;pe++){const fe=St(Kt+k(at,-.114,.106),k(at,-.639,-.412),k(at,1.102,1.316));T(he.x,he.y,he.z,fe.x,fe.y,fe.z,.006,.002);for(let xe=0;xe<40*I;xe++)te.lerpVectors(he,fe,Math.sqrt(at())),Wt(l,te.x,te.y,te.z,k(at,.18,2.4),xe*2.4,at()*6.28,k(at,.045,.083),$t(at,2).multiplyScalar(k(at,.73,1.37)));if(pe%2===0)for(let xe=0;xe<5;xe++)te.lerpVectors(he,fe,k(at,.91,1)),Wt(m,te.x,te.y,te.z,at()*3,xe*2.4,at()*6.28,k(at,.016,.026),new Dt(.39,.51,.92))}}}if(A0==null||A0(),z0){const H0=gt(V0?22652539:25392265),at=new Vo(1,3),St=at.getAttribute("position"),Et=se=>Math.sign(se)*Math.pow(Math.abs(se),.69);for(let se=0;se<St.count;se++){const he=Et(St.getX(se)),pe=Et(St.getY(se)),fe=Et(St.getZ(se)),xe=.013*Math.sin(10*fe+4*he)+.009*Math.cos(9*he-3*fe),to=(V0?.248-.094*fe:.435-.047*fe)+xe,ko=V0?-.122+fe*.198:fe*.368,ss=V0?-.012:.096,[yi,Mi]=n0(Be,K+he*((V0?.327:.389)+xe),e0+ko);St.setXYZ(se,yi,ss+(.5+.5*pe)*(to-ss),Mi)}at.computeVertexNormals(),w.push(at);const jt=new ns,Tt=new c0,Ot=new c0,Rt=new c0,Xt=new c0,te=new c0,Kt=new Ye;for(let se=0;se<St.count;se+=3){jt.setFromAttributeAndIndices(St,se,se+1,se+2).getNormal(Tt);const he=-Tt.x*Be.ax-Tt.z*Be.az,pe=Math.floor(2350*Math.sqrt(I)*jt.getArea()*Math.max(.12,he,.88*Tt.y)+H0());for(let fe=0;fe<pe;fe++){if(Ot.lerpVectors(jt.a,jt.b,H0()).lerp(jt.c,1-Math.sqrt(H0())),Ot.y<(V0?.124:.185))continue;Rt.set(0,1,0),Math.abs(Tt.y)>.94&&Rt.set(1,0,0),Rt.cross(Tt).normalize().applyAxisAngle(Tt,H0()*6.28).addScaledVector(Tt,k(H0,.31,1.03)).normalize(),Xt.crossVectors(Rt,Tt).normalize().applyAxisAngle(Rt,k(H0,-.68,.68)),Kt.makeBasis(Xt,Rt,te.crossVectors(Xt,Rt));const xe=$t(H0,2).multiplyScalar(k(H0,1.05,1.93)+.55*Math.max(0,Tt.y));xe.r*=1.38,xe.b*=.71;const[,to]=Pt(Be,Ot.x,Ot.z),ko=Math.min(k(H0,.048,.076),.82*(-1.53-to));f.add(Kt.scale(te.set(1.18*ko,ko,ko)).setPosition(Ot),xe)}}}}if(X){const L=gt(24632539),B=new Ko(2,2,2,22,8,6).toNonIndexed(),K=B.getAttribute("position"),e0=new c0,$=new c0;for(let d0=0;d0<K.count;d0++){e0.fromBufferAttribute(K,d0),$.copy(e0).clampScalar(-.73,.73),e0.sub($).setLength(.27).add($);const{x:D0,y:Z0,z:V0}=e0,u0=.36+(1.22-.032*D0+.047*Math.sin(6*D0+1.8*V0)+.026*Math.sin(14*D0-3*V0)-.36)*(.5+.5*Z0),P0=ee.smoothstep(u0,.515,.695),R0=1.172+.202*V0+P0*(.043*V0-.036+.018*Math.sin(9*D0+4*Z0)),[I0,A0]=n0(Ht,-5.55+1.285*D0,R0);K.setXYZ(d0,I0,u0,A0)}B.computeVertexNormals(),w.push(B);const a0=new ns,s0=new c0;for(let d0=0;d0<K.count;d0+=3){a0.setFromAttributeAndIndices(K,d0,d0+1,d0+2).getNormal(s0);const Z0=-s0.x*Ht.cx-s0.z*Ht.cz<-.6?320:1900,V0=Math.floor(Z0*a0.getArea()*Math.sqrt(I)+L());for(let z0=0;z0<V0;z0++){if(e0.lerpVectors(a0.a,a0.b,L()).lerp(a0.c,1-Math.sqrt(L())),e0.y<.528)continue;const u0=$t(L,2).multiplyScalar(k(L,.63,1.31)+.26*s0.y);u0.b*=.76;const P0=k(L,.042,.074)*ee.smoothstep(e0.y,.52,.61);Wt(f,e0.x,e0.y,e0.z,k(L,.24,2.58),L()*6.28,L()*6.28,P0,u0)}}const r0=gt(28002463),T0=gt(24552463);for(const d0 of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[D0,Z0]=n0(Ht,d0,1.56),[V0,z0]=n0(Ht,d0+.026,1.48);T(D0,.364,Z0,V0,1.018,z0,.016,.009);for(let u0=0;u0<5;u0++){const[P0,R0]=n0(Ht,d0+k(r0,-.145,.114),k(r0,1.34,1.56)),I0=k(r0,1.23,1.446);T(V0,1.018,z0,P0,I0,R0,.006,.002);for(let A0=0;A0<Math.round(31*I);A0++){const _0=Math.sqrt(T0());Wt(l,V0+_0*(P0-V0),1.018+_0*(I0-1.018),z0+_0*(R0-z0),k(T0,.2,2.41),A0*2.4,T0()*6,k(T0,.041,.079),$t(T0,2))}if(u0===1||u0===4)for(let A0=0;A0<4;A0++)Wt(m,P0,I0,R0,r0()*6,A0*2.4,r0()*6,k(r0,.014,.024),new Dt(.37,.49,.85))}}}if(Z){const L=gt(24642265),B=gt(25392464),K=new Ko(2,2,2,30,7,6).toNonIndexed(),e0=K.getAttribute("position"),$=new c0,a0=new c0,s0=u0=>.438+.43*Math.exp(-(((u0+6.07)/.684)**2))+.391*Math.exp(-(((u0+4.61)/.505)**2))+.078*Math.sin(5*u0-1.58);for(let u0=0;u0<e0.count;u0++){$.fromBufferAttribute(e0,u0),a0.copy($).clampScalar(-.62,.62),$.sub(a0).setLength(.38).add(a0);const{x:P0,y:R0,z:I0}=$,A0=-5.635+1.96*P0,_0=s0(A0)+.041*Math.sin(8*A0+3*I0)+.019*Math.cos(13*A0-7*I0),O0=-.013+(.5+.5*R0)*(_0+.013),ut=-1.363+.294*I0+.048*Math.sin(4*A0+R0)+.023*Math.sin(10*A0+4*R0)-.04*R0*R0,[J0,ft]=n0(Ht,A0,ut);e0.setXYZ(u0,J0,O0,ft)}K.computeVertexNormals(),w.push(K);const r0=new ns,T0=new c0,d0=new c0,D0=new c0,Z0=new c0,V0=new Ye;for(let u0=0;u0<e0.count;u0+=3){r0.setFromAttributeAndIndices(e0,u0,u0+1,u0+2).getNormal(T0);const P0=T0.x*Ht.cx+T0.z*Ht.cz,R0=1730*Math.max(.125,P0,.86*T0.y),I0=Math.floor(r0.getArea()*R0*Math.sqrt(I)+B());for(let A0=0;A0<I0;A0++){if($.lerpVectors(r0.a,r0.b,B()).lerp(r0.c,1-Math.sqrt(B())),$.y<.128)continue;d0.set(0,1,0),Math.abs(T0.y)>.94&&d0.set(1,0,0),d0.cross(T0).normalize().applyAxisAngle(T0,B()*6.28).addScaledVector(T0,k(B,.29,1.19)).normalize(),D0.crossVectors(d0,T0).normalize().applyAxisAngle(d0,k(B,-.68,.68)),V0.makeBasis(D0,d0,Z0.crossVectors(D0,d0));const _0=k(B,.056,.092),O0=$t(B,2).multiplyScalar(k(B,.85,1.57)+.43*T0.y);O0.b*=.81,f.add(V0.scale(Z0.set(1.18*_0,_0,_0)).setPosition($),O0)}}const z0=gt(22652464);for(const u0 of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[P0,R0]=n0(Ht,u0,-1.402),[I0,A0]=n0(Ht,u0+.023,-1.264),_0=.67*s0(u0);T(P0,-.012,R0,I0,_0,A0,.014,.008);for(let O0=0;O0<5;O0++){const ut=u0+k(L,-.17,.16),[J0,ft]=n0(Ht,ut,k(L,-1.325,-1.018)),U0=s0(ut)+k(L,.02,.168);T(I0,_0,A0,J0,U0,ft,.006,.002);for(let H0=0;H0<Math.round(24*I);H0++){const at=Math.sqrt(z0());Wt(l,I0+at*(J0-I0),_0+at*(U0-_0),A0+at*(ft-A0),k(z0,.18,2.24),H0*2.4,z0()*6,k(z0,.046,.085),$t(z0,2).multiplyScalar(k(z0,.91,1.57)))}if(O0===1||O0===4)for(let H0=0;H0<5;H0++)Wt(m,J0,U0,ft,L()*6,H0*2.4,L()*6,k(L,.014,.025),new Dt(.75,k(L,.059,.153),.034))}}}const t0=(L,B=P)=>{const K=new P1(L.map(([D0,Z0,V0])=>{const[z0,u0]=n0(Mt,D0,Z0);return new c0(z0,V0,u0)})),e0=K.getLength(),$=L.length*3,a0=10,s0=new w1(K,$,1,a0),r0=s0.getAttribute("position"),T0=s0.getAttribute("normal"),d0=new c0;for(let D0=0;D0<=$;D0++){const Z0=D0/$;K.getPointAt(Z0,d0);const V0=K.getUtoTmapping(Z0,Z0*e0)*(L.length-1),z0=Math.min(L.length-2,Math.floor(V0)),u0=ee.lerp(L[z0][3],L[z0+1][3],V0-z0);for(let P0=0;P0<=a0;P0++){const R0=D0*(a0+1)+P0,I0=u0*(1+.075*Math.sin(6*Math.PI*P0/a0+3*Z0));r0.setXYZ(R0,d0.x+I0*T0.getX(R0),d0.y+I0*T0.getY(R0),d0.z+I0*T0.getZ(R0))}}return B.push(s0),K},p0=[],Y=L=>t0(L.map(([B,K,e0,$])=>{const[a0,s0]=Pt(Mt,ht+B,X0+K);return[a0,s0,e0,$]}),p0);Y([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const f0=[],y0=(L,B,K,e0)=>{const $=new Vo(1,1),a0=$.getAttribute("position");for(let s0=0;s0<a0.count;s0++){const r0=a0.getX(s0),T0=a0.getZ(s0),d0=a0.getY(s0),D0=e0*(1+.08*Math.sin(5*r0+3*T0+12*L)+.06*Math.cos(6*T0-4*d0));a0.setXYZ(s0,ht+L+r0*D0,K+d0*D0*1.25,X0+B+T0*D0)}f0.push($),w.push($)};y0(.013,.014,1.83,.175);const g0=gt(23422540);for(let L=0;L<7;L++){const B=L*2.4,K=Math.sin(B),e0=Math.cos(B);L<3&&Y([[0,.006,.228,.028],[K*.075,e0*.075,.119,.026],[K*.125,e0*.125,.067,.009]]);const $=k(g0,1.42,1.68);Y([[.014,.01,1.01+L*.018,.033],[K*.148,e0*.148,1.18+L*.024,.021],[K*.32,e0*.32,$,.008]]),y0(K*.302,e0*.302,$+.106,.127+.01*Math.cos(3*B))}const M0=new Vo(1,5).getAttribute("position");for(let L=0;L<M0.count;L++){const B=M0.getX(L),K=M0.getY(L),e0=M0.getZ(L),$=.475+.024*Math.sin(10*B+4*e0)+.017*Math.cos(13*e0-7*K)+.03*K;M0.setXYZ(L,ht+B*$,1.71+K*$*.91,X0+e0*$)}const k0=new ns,$0=new c0,L0=new c0,rt=Math.min(1,Math.sqrt(.5/I)),st=new c0,N0=new c0;for(let L=0;L<Math.round(650*I);L++){const B=3*Math.floor(g0()*M0.count/3);st.fromBufferAttribute(M0,B).lerp(N0.fromBufferAttribute(M0,B+1),g0()),st.lerp(N0.fromBufferAttribute(M0,B+2),1-Math.sqrt(g0()));const K=Math.atan2(st.x-ht,st.z-X0),e0=Math.acos(ee.clamp((st.y-1.71)/.48,-1,1)),$=st.clone().add(new c0(st.x-ht,st.y-1.71,st.z-X0).normalize().multiplyScalar(k(g0,.044,.103)));let a0=1/0;for(const s0 of f0){const r0=s0.getAttribute("position");for(let T0=0;T0<r0.count;T0+=3){k0.setFromAttributeAndIndices(r0,T0,T0+1,T0+2).closestPointToPoint($,$0);const d0=$0.distanceToSquared($);d0<a0&&(a0=d0,L0.copy($0))}}$.sub(L0).clampLength(0,.142).add(L0),T(L0.x,L0.y,L0.z,$.x,$.y,$.z,.0035,.0016,p0);for(let s0=0;s0<4;s0++){N0.lerpVectors(L0,$,(s0+1)/4);const r0=$t(g0,2).multiplyScalar(k(g0,.61,1.44));r0.r*=1.38,Wt(l,N0.x,N0.y,N0.z,e0*.4+k(g0,-1.02,1.02),K+k(g0,-1.1,1.1),g0()*6.28,k(g0,.056,.091)*rt,r0)}}const tt=gt(2538);for(let L=0;L<22;L++){const B=2.45-L*.228,[K,e0]=n0(Mt,-2.49+.01*B,B),$=k(tt,.275,.33);T(K,0,e0,K,$,e0,.022,.012,P),D(K,$,e0,.166,91,1,f,.061,void 0,tt);const[a0,s0]=n0(Mt,-3.18+.01*B,B);T(a0,0,s0,a0,.145,s0,.014,.007,P),D(a0,k(tt,.135,.235),s0,.17,48,1,l,.081,void 0,tt)}const wt=gt(22032),[xt,Vt]=n0(Mt,-2.96,.36);for(let L=0;L<8;L++){const B=k(wt,-3.05,-2.82),K=.045+L*.084,[e0,$]=n0(Mt,B,K),a0=k(wt,.68,.85)-.28*Math.abs(K-.38);T(xt,0,Vt,e0,a0,$,.017,.006,P);for(let s0=0;s0<3;s0++){const r0=.33+s0*.23,[T0,d0]=n0(Mt,B+k(wt,-.055,.078),K+k(wt,-.045,.045)),D0=a0*r0+.105;T(xt+(e0-xt)*r0,a0*r0,Vt+($-Vt)*r0,T0,D0,d0,.006,.002,P),D(T0,D0,d0,k(wt,.112,.156),52,s0===2?2:1,l,.084,void 0,tt)}}{((e0,$,a0,s0,r0)=>{for(let T0=0;T0<r0*I;T0++){const d0=y()*$,Z0=(y()<.5?-1:1)*(a0-.03-Math.pow(y(),3)*.4),V0=e0.ox+e0.ax*d0+e0.cx*Z0,z0=e0.oz+e0.az*d0+e0.cz*Z0;y()<.62?Wt(v,V0,s0+.006,z0,-Math.PI/2+k(y,-.45,.45),y()*6.3,k(y,-.3,.3),k(y,.04,.065),ps(y).multiplyScalar(k(y,.85,1.25))):Wt(S,V0,s0+.012,z0,-Math.PI/2+k(y,-.6,.6),y()*6.3,k(y,-.6,.6),k(y,.07,.11),new Dt(k(y,.42,.58),k(y,.28,.38),k(y,.1,.16)))}})(Re,io,me,Qt,64);const B=gt(60613);((e0,$,a0,s0,r0,T0)=>{for(let d0=0;d0<T0;d0++){const D0=k(B,$,a0),V0=(d0%2===0?-1:1)*(s0-k(B,.28,.8)),z0=Math.round(k(B,7,15));for(let u0=0;u0<z0;u0++){const P0=Math.pow(B(),.7)*k(B,.16,.32),R0=B()*Math.PI*2,I0=D0+Math.cos(R0)*P0*1.6,A0=Math.max(-s0+.22,Math.min(s0-.22,V0+Math.sin(R0)*P0)),_0=e0.ox+e0.ax*I0+e0.cx*A0,O0=e0.oz+e0.az*I0+e0.cz*A0;if(B()<.72)Wt(v,_0,r0+.006+u0*4e-4,O0,-Math.PI/2+k(B,-.3,.3),B()*6.3,k(B,-.25,.25),k(B,.075,.11),ps(B).multiplyScalar(k(B,1,1.3)));else{const J0=B()<.5?new Dt(k(B,.5,.62),k(B,.33,.42),k(B,.1,.15)):new Dt(k(B,.32,.42),k(B,.2,.26),k(B,.08,.12));Wt(S,_0,r0+.02,O0,-Math.PI/2+k(B,-.7,.7),B()*6.3,k(B,-.9,.9),k(B,.11,.16),J0)}}}})(Re,1,io-.3,me,Qt,3)}for(const L of o.climbers){const B=L.q[0]-L.p[0],K=L.q[1]-L.p[1],e0=Math.hypot(B,K);if(e0<1)continue;const $=B/e0,a0=K/e0,[s0,r0]=Go(...L.p),T0=s0>29&&s0<29.6&&r0<-1.7&&r0>-2.1,d0=s0>8&&s0<26.1&&Math.abs(r0)<2.3||T0?Q0():void 0,[D0,Z0]=Pt(Mt,...L.p),V0=Math.hypot(D0+3.384,Z0-2.459)<.05&&Math.abs(e0-17.1)<.05&&Math.abs(L.top-1.95)<.01,[z0,u0]=Pt(Be,...L.p),P0=Math.abs(z0-1.205)<.02&&Math.abs(u0+1.261)<.02,R0=Math.max(1,Math.floor(e0/3.2));for(let I0=0;I0<R0;I0++){if(c()>.8&&L.base===void 0)continue;const A0=(I0+.5)*(e0/R0)+(L.base===void 0?k(c,-.6,.6):0),_0=L.base===void 0?k(c,1.4,2.6):e0,O0=L.p[0]+$*(L.stemAt??A0)+L.n[0]*.12,ut=L.p[1]+a0*(L.stemAt??A0)+L.n[1]*.12;if(s(O0,ut,.05))continue;const J0=V0&&I0===0?Q0():void 0,ft=0;T(O0-L.n[0]*.06,ft,ut-L.n[1]*.06,O0-L.n[0]*.04,L.top*.7,ut-L.n[1]*.04,.045,.028);for(let H0=0;H0<2;H0++){const at=k(c,-.5,.5);c(),T(O0-L.n[0]*.04,L.top*.45,ut-L.n[1]*.04,O0+$*at-L.n[0]*.03,L.top-k(c,.3,.6),ut+a0*at-L.n[1]*.03,.018,.01)}const U0=Math.round(_0*62*I);for(let H0=0;H0<U0;H0++){const at=k(c,-.5,.5)*_0,St=Math.pow(c(),.7),Et=L.top+.2-St*(L.base===void 0?Math.min(2.4,L.top*.85):L.top-L.base)*(.55+.45*Math.cos(at*1.4));if(Et<.25)continue;const jt=.08+k(c,0,.3)*(1-St*.6)+(Et>L.top-.25?k(c,-.35,.05):0),Tt=k(c,.14,.26),Ot=c(),Rt=Math.round(k(c,14,26)),Xt=ps(c);Ot<.25&&Xt.setRGB(k(c,.42,.55),k(c,.01,.03),k(c,.08,.14));for(let te=0;te<Rt+14;te++){const Kt=k(c,-1,1)*Tt,se=k(c,-1,.6)*Tt,he=k(c,-.4,1)*Tt,pe=L.p[0]+$*(A0+at+Kt)+L.n[0]*(jt+he),fe=Et+se,xe=L.p[1]+a0*(A0+at+Kt)+L.n[1]*(jt+he);if(fe<.15||s(pe,xe,-.05)&&fe<2)continue;const to=P0&&Pt(Be,pe,xe)[0]<1.99?Xo([l.mats,l.cols,p.mats,p.cols]):void 0;if(te<Rt){const ko=Xt.clone().multiplyScalar(k(c,.8,1.15));Wt(p,pe,fe,xe,c()*6,c()*6,c()*6,k(c,.045,.07),ko)}else Wt(l,pe,fe,xe,c()*6,c()*6,c()*6,k(c,.08,.12),$t(c,1));to==null||to()}}for(const H0 of[1.2,2,2.8]){if(L.base!==void 0||H0>L.top-.15||H0<ft+.3)continue;const at=L.p[0]+$*A0+L.n[0]*.035,St=L.p[1]+a0*A0+L.n[1]*.035;b.obox(at,St,$,a0,_0+.4,.008,H0-.004,H0+.004)}J0==null||J0(),E.push({x:O0,z:ut,kind:"cicada"})}if(V0){const I0=gt(2203),A0=gt(22033),_0=(O0,ut,J0=!1)=>{const ft=t0(O0.map(([U0,H0],at)=>{const[St,Et]=Pt(Mt,L.p[0]+$*U0+L.n[0]*.094,L.p[1]+a0*U0+L.n[1]*.094);return[St,Et,H0,ut*.77**at]}));for(let U0=1;U0<O0.length;U0++)if(!(O0[U0][1]<.9))for(let H0=0;H0<4;H0++){const at=ft.getPoint((U0-1+(H0+.85)/4)/(O0.length-1)),St=(H0%2?-1:1)*k(A0,.065,.19),Et=k(A0,.032,.125),jt=at.clone().add(new c0($*St+L.n[0]*Et,k(A0,-.14,.09),a0*St+L.n[1]*Et));T(at.x,at.y,at.z,jt.x,jt.y,jt.z,.004,.0015,P);for(let Tt=0;Tt<Math.round(17*I);Tt++){const{x:Ot,y:Rt,z:Xt}=at.clone().lerp(jt,I0());J0&&Tt%5===0&&Wt(p,Ot,Rt,Xt,I0()*6,I0()*6,I0()*6,.063,ps(I0)),Wt(l,Ot,Rt,Xt,k(I0,.2,2.9),I0()*6.28,I0()*6.28,k(I0,.082,.153),$t(I0,1).multiplyScalar(k(I0,.4,.95)))}}};_0([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),_0([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),_0([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),_0([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),_0([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),_0([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),_0([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),_0([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),_0([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),_0([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),_0([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}d0==null||d0()}const kt=(L,B,K,e0,$)=>{if(s(L,B,.3))return;const a0=gt(Math.round(L*1009+B*1709)),s0=gt(Math.round(B*1777+L*379)),r0=new c0(L+k(a0,-.14,.14),K*.49,B+k(a0,-.14,.14));T(L,0,B,r0.x,r0.y,r0.z,.16,.11);const T0=$?6:5;for(let d0=0;d0<=T0;d0++){const D0=d0*2*Math.PI/T0+k(a0,-.25,.25),Z0=d0===T0?0:e0*k(a0,.36,.52),V0=new c0(L+Math.cos(D0)*Z0,K*(d0===T0?.87:k(a0,.65,.78)),B+Math.sin(D0)*Z0);T(r0.x,r0.y,r0.z,V0.x,V0.y,V0.z,.084,.043);for(let z0=0;z0<6;z0++){const u0=D0+z0*2.4,P0=e0*k(a0,.11,.27),R0=V0.clone().add(new c0(P0*Math.cos(u0),e0*k(a0,-.025,.21),P0*Math.sin(u0)));T(V0.x,V0.y,V0.z,R0.x,R0.y,R0.z,.034,.012);const I0=e0*k(a0,.14,.21);C(R0.x,R0.y,R0.z,I0*.82,.84);for(let A0=0;A0<18;A0++){const _0=A0*2.4+u0,O0=(A0+.5)/9-1,ut=Math.sqrt(1-O0*O0),J0=new c0(Math.cos(_0)*ut,O0*.84,Math.sin(_0)*ut).multiplyScalar(I0),ft=R0.clone().addScaledVector(J0,.53),U0=R0.clone().add(J0);T(R0.x,R0.y,R0.z,U0.x,U0.y,U0.z,.011,.004);for(let H0=0;H0<Math.ceil(6+6*I);H0++){const at=U0.clone().lerp(ft,s0()*.42);Wt(l,at.x,at.y,at.z,k(s0,.55,2.25),Math.PI/2-_0+k(s0,-1.35,1.35),k(s0,-.75,.75),k(s0,.1,.18),$t(s0,z0%3===0?2:0))}}}}G.push({x:L,z:B,r:.3}),E.push({x:L,z:B,kind:"cicada"})},Y0=(L,B,K,e0,$)=>{const a0=gt(Math.round(L*1009+B*1709)),s0=gt(Math.round(B*1777+L*379)),r0=(z0,u0,P0,R0)=>T(z0.x,z0.y,z0.z,u0.x,u0.y,u0.z,P0,R0,P),T0=new c0(L,0,B),d0=new c0(L+$[0],K*.4,B+$[1]),D0=T0.clone().lerp(d0,.5).add(new c0(-$[0]*.12,0,-$[1]*.12));r0(T0,D0,.17,.145),r0(D0,d0,.145,.125);const Z0=(z0,u0,P0,R0,I0)=>{const A0=$t(s0,I0?0:2).multiplyScalar(1.4);Wt(i,z0.x,z0.y,z0.z,P0,u0,k(s0,-.45,.45),R0*k(s0,.85,1.25),A0)},V0=7;for(let z0=0;z0<V0;z0++){const u0=z0===V0-1,P0=z0*2*Math.PI/(V0-1)+k(a0,-.25,.25),R0=(_0,O0,ut=P0)=>new c0(d0.x+Math.cos(ut)*_0*e0,O0*K,d0.z+Math.sin(ut)*_0*e0),I0=R0(u0?.05:.2,k(a0,.56,.61)),A0=R0(u0?.1:k(a0,.42,.5),k(a0,.72,.8));r0(d0,I0,.082,.056),r0(I0,A0,.056,.032);for(let _0=0;_0<7;_0++){const O0=P0+(u0?_0*.9:(_0-3)*.23)+k(a0,-.1,.1),ut=u0?k(a0,.12,.4):_0%2?k(a0,.52,.72):k(a0,.74,.93),J0=R0(ut,.97-.4*ut*ut+k(a0,-.07,.06),O0),ft=I0.clone().lerp(A0,k(a0,.45,1)),U0=ft.clone().lerp(J0,.55).add(new c0(0,.05*K,0));r0(ft,U0,.024,.015),r0(U0,J0,.015,.006);const H0=Math.ceil(10+8*I);for(let at=0;at<H0;at++){const St=Math.sqrt((at+.5)/H0),Et=St<.5?ft.clone().lerp(U0,St*2):U0.clone().lerp(J0,St*2-1);Z0(Et,-Math.PI/2-O0+k(s0,-1.5,1.5)*(1.25-.6*St),k(s0,-.55,.3)-.4*St,1.55,at%3===0)}}}G.push({x:L,z:B,r:.3}),E.push({x:L,z:B,kind:"cicada"})},ot=(L,B,K)=>{const e0=L+k(c,-.4,.4),$=B+k(c,-.4,.4);T(L,0,B,e0,K,$,.26,.2,A),T(e0,K-.6,$,e0,K+.15,$,.3,.34,A);const a0=26;for(let s0=0;s0<a0;s0++){const r0=s0%3===0,T0=r0?k(c,.35,.75):k(c,-.45,.1),d0=s0*2.399+c()*.25;Wt(r,e0,K+(r0?.12:0),$,T0,d0,k(c,-.15,.15),(r0?.75:1)*k(c,.9,1.15),$t(c,2))}G.push({x:L,z:B,r:.35})},vt=(L,B,K)=>{T(L,0,B,L,K*.3,B,.12,.1);const e0=new Io(.06,.5,K-.7,10,6),$=e0.getAttribute("position");for(let s0=0;s0<$.count;s0++){const r0=$.getY(s0)/(K-.7)+.5,T0=Math.sin(Math.min(1,(1-r0)*1.25)*Math.PI*.5)*.5+.04,d0=Math.atan2($.getZ(s0),$.getX(s0)),D0=T0*(.9+.15*Math.sin(d0*5+r0*9));$.setXYZ(s0,Math.cos(d0)*D0,$.getY(s0),Math.sin(d0)*D0)}e0.computeVertexNormals(),e0.translate(L,.7+(K-.7)/2,B),w.push(e0);const a0=Math.round(1700*I);for(let s0=0;s0<a0;s0++){const r0=c(),T0=.6+r0*(K-.6),d0=.55*Math.sin(Math.min(1,(1-r0)*1.25)*Math.PI*.5)*(.85+.25*c())+.05,D0=c()*Math.PI*2;Wt(f,L+Math.cos(D0)*d0,T0,B+Math.sin(D0)*d0,k(c,-1.2,0),D0+Math.PI/2,k(c,-.5,.5),k(c,.13,.18),$t(c,1))}},[mt,dt]=n0(Mt,-2.93,-.24);if(!s(mt,dt,.3)){const L=gt(22031);t0([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),t0([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const B=gt(22034);for(const K of[-1,1]){const e0=K<0?-.88:.36,$=K<0?2.24:2.56;for(let a0=0;a0<5;a0++){const s0=k(L,-3.05,-2.42),r0=K*(.32+a0*.29),T0=k(L,2.71,3.16),d0=t0([[-2.86,e0,$,.033],[(s0-2.86)/2,e0*.45+r0*.55,$+(T0-$)*.37,.021],[s0,r0,T0,.008]]),[D0,Z0]=n0(Mt,s0,r0);D(D0,T0,Z0,k(L,.26,.41),162,1,l,.155,void 0,B);const V0=d0.getPoint(.64),[z0,u0]=n0(Mt,s0+.115,r0+K*.09),P0=Math.max(2.45,T0-.28);T(V0.x,V0.y,V0.z,z0,P0,u0,.014,.003,P),D(z0,P0,u0,k(L,.124,.195),59,1,l,.14,void 0,B)}}}kt(-149.3,37,4.6,2.6,!0),kt(-147.2,42.8,4.2,2.4,!0),kt(-168.46,11.7,6,3.4,!1),kt(-163,15.9,5.2,3,!1),kt(-175.35,7,4.4,3,!0),kt(-158.37,62.56,4,2.2,!0),kt(-139,47,5,3,!1),kt(-166.5,79.7,4.2,2.4,!0);const zt=Q0();ot(-188.4,75.6,9),zt();for(const[L,B,K]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])ot(L,B,K);for(const[L,B,K]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])vt(L,B,K);const qt=(L,B,K)=>{for(let $=0;$<34;$++){const a0=$/34,s0=.15+a0*1.15,r0=new Dt(k(c,.1,.14),k(c,.2,.25),k(c,.15,.19));Wt(d,L,.04,B,-s0,$*2.399+c()*.2,0,K*(1.05-a0*.45)*k(c,.9,1.1),r0)}G.push({x:L,z:B,r:.35*K+.2})},J=(L,B,K=1)=>{for(let e0=0;e0<12;e0++){const $=c()*6.3,a0=k(c,.1,.6);T(L,0,B,L+Math.sin($)*Math.sin(a0)*.5*K,Math.cos(a0)*.5*K,B+Math.cos($)*Math.sin(a0)*.5*K,.012*K,.01*K),Wt(d,L+Math.sin($)*Math.sin(a0)*.5*K,Math.cos(a0)*.5*K,B+Math.cos($)*Math.sin(a0)*.5*K,-a0-.2,$,k(c,-.3,.3),k(c,.5,.75)*K,$t(c,0))}for(let e0=0;e0<4;e0++){const $=L+k(c,-.25,.25),a0=k(c,.85,1.1)*K,s0=B+k(c,-.25,.25);T(L,0,B,$,a0,s0,.009*K,.005*K),Wt(m,$,a0,s0,0,c()*6,1.4,.06,new Dt(.8,.28,.03))}G.push({x:L,z:B,r:.4})};ot(-169.9,11.6,5.4),ot(-169.7,28.4,4.3),J(-178.87,26.5,2.4),J(-178.15,26.19,2.1),J(-172.2,28.4),qt(-178,28.1,.75),qt(-183.1,12.5,.9),qt(-169.4,12.2,.7);const S0=(L,B,K,e0,$,a0,s0=0,r0=0)=>{const T0=Math.hypot(K-L,e0-B),d0=(K-L)/T0,D0=(e0-B)/T0,Z0=new Ko(T0-s0,$-.08,a0-.1);if(r0>0){const z0=Z0.getAttribute("position");for(let u0=0;u0<z0.count;u0++)z0.getX(u0)<0&&z0.setX(u0,z0.getX(u0)+r0)}Z0.rotateY(-Math.atan2(D0,d0)),Z0.translate((L+K-s0*d0)/2,($-.08)/2,(B+e0-s0*D0)/2),w.push(Z0);const V0=Math.round(T0*a0*260*I);for(let z0=0;z0<V0;z0++){const u0=k(c,0,T0-s0),P0=c();let R0=k(c,-.5,.5)*a0,I0=k(c,.05,$);P0<.4?I0=$+k(c,-.04,.02):R0=(P0<.7?-.5:.5)*a0+k(c,-.03,.03);const A0=u0<r0?Xo([f.mats,f.cols]):void 0;Wt(f,L+d0*u0-D0*R0,I0,B+D0*u0+d0*R0,k(c,-1.5,1.5),c()*6.3,k(c,-1,1),.07*k(c,.8,1.2),$t(c,1)),A0==null||A0()}for(let z0=.3;z0<T0-s0;z0+=.6)G.push({x:L+d0*z0,z:B+D0*z0,r:a0*.5+.05})};for(const[L,B,K]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const e0=L<=.2?Q0(!0):void 0,$=L===3.1?4.75-L:0;S0(...n0(Ht,L,1.23),...n0(Ht,B,1.23),K,.59,0,$);for(let a0=L+.28;a0<B;a0+=.47){const[s0,r0]=n0(Ht,a0,1.11),T0=a0<L+$?Q0(!0):void 0;D(s0,K-.1,r0,.24,95,0,l,.072,{col:()=>new Dt(.36,.45,.84),frac:.24,sc:m,size:.043}),T0==null||T0()}e0==null||e0()}{const L=gt(22862540),B=new Ko(2,2,2,27,9,6).toNonIndexed(),K=B.getAttribute("position");for(let O0=0;O0<K.count;O0++){const ut=K.getX(O0),J0=K.getY(O0),ft=K.getZ(O0),U0=ee.smoothstep(J0,.35,1),H0=1-ee.smoothstep(ut,-1,-.74),at=1.63+1.49*ut+H0*(.093*ft*ft+.06*U0),St=ee.smoothstep(at,2.02,3.1),Et=1.29-.15*H0+.044*Math.sin(at*5+ft)+.024*Math.cos(13*at-ft)-.047*ft*ft,jt=ee.lerp(Et,1.46,St),Tt=J0===-1?-.01:.24+(jt-.24)*(.5+.5*J0),Ot=ee.clamp(.235+.2*at,.425,.835),Rt=1-ee.smoothstep(Tt-Ot,.03,.35),Xt=1.284+ft*(.235-.042*U0-.046*H0)+.013*Math.sin(9*at+J0),te=ee.lerp(Xt,1.23+.245*ft,St),Kt=ee.lerp(te,.984+.009*Math.sin(13*at),Rt*Math.max(0,-ft)),[se,he]=n0(Ht,at,Kt);K.setXYZ(O0,se,Tt,he)}B.computeVertexNormals(),w.push(B);const e0=new c0,$=new c0,a0=new c0,s0=new c0,r0=new c0,T0=new c0,d0=new c0,D0=new Ye,Z0=new c0,V0=new c0,z0=gt(25402286),u0=gt(22862541),P0=new ns(e0,$,a0);for(let O0=0;O0<K.count;O0+=3){e0.fromBufferAttribute(K,O0),$.fromBufferAttribute(K,O0+1),a0.fromBufferAttribute(K,O0+2),P0.getNormal(s0);const ut=-s0.x*Ht.cx-s0.z*Ht.cz,J0=-s0.x*Ht.ax-s0.z*Ht.az,ft=Math.max(.08,ut,J0*1.52,s0.y*.55),U0=Math.floor(685*Math.sqrt(I)*P0.getArea()*ft+L());for(let H0=0;H0<U0;H0++){d0.lerpVectors(e0,$,L()).lerp(a0,1-Math.sqrt(L()));const[at,St]=Pt(Ht,d0.x,d0.z);if(d0.y<Math.min(.87,Math.max(.45,.26+.2*at)))continue;T0.set(0,1,0),Math.abs(s0.y)>.94&&T0.set(1,0,0),T0.cross(s0).normalize().applyAxisAngle(s0,z0()*Math.PI);const Et=ee.smoothstep(d0.y,.58,1.37),jt=ee.smoothstep(at,2.16,3.1),Tt=ee.smoothstep(at,.31,2.95)*(.36+.64*Et),Ot=$t(z0,z0()<.26+.55*Tt?2:1).multiplyScalar((k(z0,.86,1.51)+.28*Et)*(1+.19*Tt));Ot.r*=1+.28*Et+.21*Tt,Ot.b*=1-.14*Et-.17*Tt;for(const Rt of[-1,1]){r0.copy(T0).multiplyScalar(Rt).addScaledVector(s0,k(z0,.27,.83)),r0.y+=k(z0,-.21,.16)+.25*Et,r0.normalize(),Z0.crossVectors(r0,s0).normalize().applyAxisAngle(r0,k(z0,-.62,.62)),D0.makeBasis(Z0,r0,V0.crossVectors(Z0,r0));const Xt=.89*(St-.921);D0.scale(V0.setScalar(Math.min(Xt,k(z0,.049-.01*jt,.09-.025*jt)))).setPosition(d0),f.add(D0,Ot.clone().multiplyScalar(k(z0,.79,1.18)))}if(d0.y>1.01&&St<1.26&&u0()<.031){const Rt=new Dt(.35,.48,.91).multiplyScalar(k(u0,.81,1.13));for(let Xt=0;Xt<4;Xt++)Wt(m,d0.x,d0.y,d0.z,u0()*6,Xt*2.4,u0()*6,k(u0,.024,.043),Rt)}}}const R0=new Ko(2,2,2,20,9,5).toNonIndexed(),I0=R0.getAttribute("position");for(let O0=0;O0<I0.count;O0++){const ut=I0.getX(O0),J0=I0.getY(O0),ft=I0.getZ(O0),U0=4.033+.941*ut,H0=ee.smoothstep(U0,3.1,3.44),at=ee.smoothstep(U0,3.77,4.38),St=at*Math.sin(Math.PI*ee.clamp((U0-3.77)/1.31,0,1)),Et=ft*ft*ee.smoothstep(J0,.48,1),Tt=.588+(1.46+H0*(.029+.019*Math.sin(U0*9+ft)-.043*Et)+St*(.21-.109*Et+.016*Math.cos(21*U0))-.588)*(.5+.5*J0),Ot=ee.smoothstep(Tt,.845,1.22),Xt=1.23+(.245+H0*(.009*Math.sin(U0*11+J0)-.046*Et)+St*(.02-.08*J0*J0))*ft+H0*(.042-.018*at)*(1-Ot),[te,Kt]=n0(Ht,U0,Xt);I0.setXYZ(O0,te,Tt,Kt)}R0.computeVertexNormals(),w.push(R0);const A0=gt(22862544),_0=gt(22862555);for(let O0=0;O0<I0.count;O0+=3){P0.setFromAttributeAndIndices(I0,O0,O0+1,O0+2),P0.getNormal(s0);const ut=-s0.x*Ht.cx-s0.z*Ht.cz,J0=Math.max(0,ut,s0.y*.36),ft=Math.floor(1990*Math.sqrt(I)*P0.getArea()*J0+A0());for(let U0=0;U0<ft;U0++){d0.lerpVectors(e0,$,A0()).lerp(a0,1-Math.sqrt(A0()));const[H0,at]=Pt(Ht,d0.x,d0.z);if(d0.y<.865)continue;const St=ee.smoothstep(H0,3.82,4.49),Et=k(A0,.042,.067)+St*k(A0,.009,.032),jt=Math.min(Et,.88*(5.02-H0),.88*(at-.922));if(jt<.029)continue;T0.set(0,1,0),Math.abs(s0.y)>.94&&T0.set(1,0,0),T0.cross(s0).normalize().applyAxisAngle(s0,A0()*6.28),r0.copy(T0).addScaledVector(s0,k(A0,.36,1.12)),r0.y+=k(A0,-.17,.56),r0.normalize(),Z0.crossVectors(r0,s0).normalize().applyAxisAngle(r0,k(A0,-.58,.58)),D0.makeBasis(Z0,r0,V0.crossVectors(Z0,r0)),D0.scale(V0.setScalar(jt)).setPosition(d0);const Tt=ee.smoothstep(d0.y,.86,1.45),Ot=ee.smoothstep(H0+.055*Math.sin(18*d0.y),4.13,4.97),Rt=$t(A0,A0()<.81-.19*St?2:0);Rt.r*=1.31+.19*Tt-.09*St,Rt.b*=.78-.09*Tt+.12*St,Rt.multiplyScalar((k(A0,.94,1.82)+Tt*.42)*(.8+.2*Tt)*(1-.35*Ot)),f.add(D0,Rt),ut>.55&&_0()<St*(.13+.32*Ot)*Tt&&(r0.applyAxisAngle(s0,k(_0,1.45,3.17)),Z0.crossVectors(r0,s0).normalize(),D0.makeBasis(Z0,r0,V0.crossVectors(Z0,r0)),D0.scale(V0.setScalar(jt*k(_0,.72,.98))).setPosition(d0),f.add(D0,Rt.multiplyScalar(k(_0,1.15,1.45))))}}}for(const L of[-1,1]){const B=n0(Fe,-.3,L*1.6),K=n0(Fe,-3.7,L*1.6);S0(...B,...K,L>0?1.1:.74,.68)}S0(Zt.x0+.6,Zt.z1-.55,Zt.x1-2.2,Zt.z1-.55,.85,.7),S0(Zt.x0+.5,Zt.z0+.8,Zt.x0+.5,Zt.z1-2.6,.95,.7),S0(Zt.x0+1.2,Zt.z0+.5,Zt.x1-3,Zt.z0+.5,.8,.6);{const L=Math.round(9e3*I);for(let B=0;B<L;B++){const K=k(c,Zt.x0+.9,Zt.x1-.3),e0=k(c,Zt.z0+.9,Zt.z1-1);if(nc(K,e0))continue;const $=new Dt(k(c,.05,.1),k(c,.12,.2),k(c,.025,.045));Wt(g,K,0,e0,k(c,-.35,.35),c()*6.3,k(c,-.3,.3),k(c,.06,.11),$)}}for(const L of _c.trees.slice(1)){const[B,K]=L.point;T(B,0,K,B,L.trunk+.54,K,.065,.04),D(B,L.trunk+L.crownHeight/2,K,L.crown/2,960,1,l,.076),G.push({x:B,z:K,r:.15})}for(const L of Rs.cypresses)vt(L.at[0],L.at[1],L.height);for(const L of hn.planters){const B=L.id===Rs.lamp.bed?Q0(!0):void 0,K=(L.o[0]+L.o[1])/2;S0(...n0(Be,L.s[0],K),...n0(Be,L.s[1],K),L.planting.height,.34);for(let e0=L.s[0]+.2;e0<L.s[1];e0+=.37){const[$,a0]=n0(Be,e0,K),s0=L.id==="elena-south-east-bed-mouth"&&e0<1.8,r0=k(B0,1.14,1.38);D($,s0?r0-.075:r0,a0,s0?.159:.245,126,0,l,.068,{col:()=>new Dt(.85,.15,.025),frac:.12,sc:m,size:.044})}B==null||B()}{const L=gt(23302358),B=gt(23302367),K=new Ko(2,2,2,32,10,4).toNonIndexed(),e0=K.getAttribute("position");for(let U0=0;U0<e0.count;U0++){const H0=e0.getX(U0),at=e0.getY(U0),St=e0.getZ(U0),Et=1-ee.smoothstep(H0,-1,-.72),jt=ee.smoothstep(at,.38,1),Tt=3.51+1.64*H0+Et*.07*St*St-.035*(1-Et)*jt,Rt=.097+(1.28-.94*Et+.042*Math.cos(6*Tt+St)+.026*Math.sin(15*Tt)-.042*St*St-.097)*(.5+.5*at),Xt=ee.smoothstep(Rt,.16,.39),te=.012*Math.sin(11*Tt+5*at),Kt=-1.125+.072*St+Xt*(.041-.014*jt+te+St*(.047-.021*jt-.021*Et)),[se,he]=n0(Be,Tt,Kt);e0.setXYZ(U0,se,Rt,he)}K.computeVertexNormals(),w.push(K);const $=new ns,a0=new c0,s0=new c0;for(let U0=0;U0<e0.count;U0+=3){$.setFromAttributeAndIndices(e0,U0,U0+1,U0+2),$.getNormal(a0);const H0=a0.x*Be.cx+a0.z*Be.cz,at=Math.max(H0,Math.abs(a0.x*Be.ax+a0.z*Be.az),a0.y,0),St=Math.floor($.getArea()*at*2130*Math.sqrt(I)+L());for(let Et=0;Et<St;Et++){s0.lerpVectors($.a,$.b,L()).lerp($.c,1-Math.sqrt(L()));const[,jt]=Pt(Be,s0.x,s0.z),Tt=Math.min(k(L,.052,.085),.87*(jt+1.222),.87*(s0.y-.153));if(Tt<.036)continue;const Ot=$t(L,L()<.24?2:0).multiplyScalar(k(L,.86,1.53)+.32*s0.y);if(Wt(f,s0.x,s0.y,s0.z,k(L,.34,2.57),L()*6.28,L()*6.28,Tt,Ot),s0.y>1.13&&H0>.2&&B()<.012)for(let Rt=0;Rt<4;Rt++)Wt(m,s0.x,s0.y,s0.z,B()*6,Rt*2.4,B()*6,.036,new Dt(.87,.081,.018))}}const r0=gt(23302196),T0=Rs.lamp,d0=d.geo.getAttribute("position");for(const[U0,H0,at]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let St=0;St<46;St++){const[Et,jt]=n0(Be,U0+k(r0,-.036,.036),H0+k(r0,-.018,.018)),Tt=k(r0,.54,1.18)*at;qn.set(-k(r0,.16,1.08),2.4*St,k(r0,-.3,.3),"YXZ"),Ks.compose(v1.set(Et,.104,jt),Dn.setFromEuler(qn),Js.setScalar(Tt));let Ot=!0;for(let Rt=0;Rt<d0.count;Rt++){s0.fromBufferAttribute(d0,Rt).applyMatrix4(Ks);const[Xt,te]=Pt(Be,s0.x,s0.z),Kt=.094*Tt*Math.abs(d0.getY(Rt));if(te-Kt<-1.239||te+Kt>-.856||Math.hypot(Xt-T0.s,te-T0.o)<.096+Kt||s0.y-Kt<.168&&(Xt-Kt<.982||te-Kt<-1.218||te+Kt>-1.032)){Ot=!1;break}}Ot&&d.add(Ks,$t(r0,2).multiplyScalar(k(r0,.71,1.85)))}const D0=gt(2265067);for(let U0=0;U0<24;U0++){const[H0,at]=n0(Be,1.143+k(D0,-.012,.012),-1.541+k(D0,-.012,.012)),St=k(D0,.19,1.03);Wt(d,H0,-.001,at,-St,.55+k(D0,-.23,.305),k(D0,-.09,.09),k(D0,.073,.114)+.033*St,$t(D0,2).multiplyScalar(k(D0,.82,1.68)))}const Z0=(U0,H0,at)=>{const[St,Et]=n0(Be,U0,H0);return new c0(St,at,Et)},V0=gt(22872330),z0=new c0,u0=(U0,H0,at,St)=>T(U0.x,U0.y,U0.z,H0.x,H0.y,H0.z,at,St),P0=[1.848,-1.073,1.288];let R0=Z0(1.88,-1.146,.096);for(const[U0,H0,at,St]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...P0,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Et=Z0(U0,H0,at);u0(R0,Et,.015,.011),R0=Et;for(let jt=0;jt<4;jt++){const Tt=U0-St*(1-.45*jt),Ot=jt===0?-.963:k(V0,-1.09,-.976),Rt=Z0(Tt,Ot,at+k(V0,-.075,.156));u0(Et,Rt,.007,.003);for(let Xt=0;Xt<Math.round(48*I);Xt++)z0.lerpVectors(Et,Rt,V0()),Wt(l,z0.x,z0.y,z0.z,V0()*3,2.4*Xt,V0()*6,k(V0,.038,.081),$t(V0).multiplyScalar(k(V0,.92,1.64)));if(jt===0&&(at<.4||at>1.2))for(let Xt=0;Xt<9;Xt++)z0.lerpVectors(Et,Rt,k(V0,.7,1)),Wt(m,z0.x,z0.y,z0.z,2.4*Xt,V0()*6,V0()*6,k(V0,.023,.043),new Dt(.92,k(V0,.035,.14),.012))}}const I0=gt(22872358),A0=(U0,H0,at,St=1)=>{const Et=new c0,jt=new c0,Tt=new c0,Ot=new c0,Rt=new c0,Xt=new Ye;let te=I0()*Math.PI;for(const[Kt,se,he]of H0){const pe=Z0(Kt,se,he);u0(U0,pe,at,.76*at),at*=.76,Et.subVectors(pe,U0).normalize();const fe=.011/(I*U0.distanceTo(pe));for(let xe=fe*I0();xe<1;xe+=fe*k(I0,.49,1.69)){z0.lerpVectors(U0,pe,xe),te+=k(I0,.88,2.18),jt.set(0,1,0),Math.abs(Et.y)>.93&&jt.set(1,0,0),jt.cross(Et).normalize().applyAxisAngle(Et,te);const to=St*k(I0,.039,.067)*(.83+Math.min(.25,55*at));for(const ko of[-1,1]){Tt.copy(jt).multiplyScalar(ko).applyAxisAngle(Et,k(I0,-.35,.35)),Tt.addScaledVector(Et,k(I0,.16,.85)),Tt.y+=k(I0,-.24,.42),Tt.normalize(),Ot.crossVectors(Tt,Et).normalize().applyAxisAngle(Tt,k(I0,-.89,.89)),Xt.makeBasis(Ot,Tt,Rt.crossVectors(Ot,Tt)),Xt.scale(Rt.setScalar(to*k(I0,.72,1.07))).setPosition(z0);const ss=$t(I0,I0()<.3?2:0).multiplyScalar(k(I0,.79,1.53));l.add(Xt,ss)}}U0=pe}return U0},_0=A0(Z0(...P0),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),O0=A0(_0,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),ut=A0(_0,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);A0(O0,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),A0(O0,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const J0=A0(Z0(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),ft=A0(J0,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);A0(J0,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),A0(J0,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),A0(ft,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),A0(ft,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),A0(ft,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),A0(ut,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),A0(ut,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const L of da){const[B,K,e0,$]=L;for(let a0=0;a0<3800*I;a0++){const s0=c(),r0=c(),T0=P0=>(1-r0)*(B[P0]+(K[P0]-B[P0])*s0)+r0*($[P0]+(e0[P0]-$[P0])*s0),d0=T0(0),D0=T0(1),Z0=k(c,-.38,.38),V0=c()*6.28,z0=k(c,.035,.076),u0=$t(c,2);Math.hypot(d0+154.68,D0-61.42)<.445||Wt(g,d0,.098,D0,Z0,V0,0,z0,u0)}}{const L=gt(23422539);for(let B=0;B<3;B++){const K=B*2.4;for(let e0=0;e0<5;e0++){const $=K+k(L,-.35,.39),a0=.094+.016*e0+k(L,-.007,.007),s0=new Vo(1,0);s0.scale(k(L,.013,.027),k(L,.007,.014),k(L,.021,.043)),s0.rotateY($+k(L,-.82,.82)),s0.translate(ht+a0*Math.sin($),.095,X0+a0*Math.cos($)),x.push(s0)}}for(let B=0;B<37;B++){const K=L()*Math.PI*2,e0=k(L,.137,.257),$=ht+e0*Math.sin(K),a0=X0+e0*Math.cos(K),s0=L()<.39,r0=Math.floor(k(L,3,8));for(let T0=0;T0<r0;T0++){const d0=s0?new Dt(.29,.19,.058):$t(L,2),D0=k(L,.022,.047);qn.set(k(L,.43,1.26),K+T0*2.4,k(L,-.21,.21),"YXZ"),v1.set($+k(L,-.009,.009),.097,a0+k(L,-.009,.009)),Js.set(D0*k(L,1.55,2.65),D0,D0),g.add(Ks.compose(v1,Dn.setFromEuler(qn),Js),d0.multiplyScalar(k(L,.61,1.32)))}}}for(const L of[-1,1]){const[B,K]=n0(Te,-1.55,L*1.34);for(let a0=0;a0<24;a0++)Wt(u,B,Qt+.08,K,-k(B0,.14,.83),a0*2.4,0,k(B0,.65,1.42),$t(B0,0));const[e0,$]=n0(Te,So-1.65,L*.83);b.obox(e0,$,1,0,.013,.013,2.82,3.46),D(e0,2.78,$,.36,325,1,l,.075);for(let a0=0;a0<6;a0++){const s0=a0*2.39;for(let r0=0;r0<11;r0++)Wt(l,e0+Math.cos(s0)*.22,2.73-r0*.05,$+Math.sin(s0)*.22,2.1,s0+r0,0,.135,$t(B0,0))}}ot(-122.57,81.95,7.1),kt(-138.07,82.45,4.3,2.2,!0),kt(-142.07,86.45,5.7,3.4,!1),kt(-139.07,98.45,5.5,2.6,!1);for(const[L,B]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])J(L,B,2.6);S0(-137.88,92.2,-134.84,98.71,1.44,.8);for(let L=0;L<32;L++){const B=L/32,K=-138.39+B*3.68,e0=90.36+B*8.22;D(K,k(B0,1.27,1.48),e0,k(B0,.21,.32),90,1,l,.085,{col:()=>new Dt(.71,.024,.04),frac:.085,sc:m,size:.057})}S0(-134.96,98.59,-136.61,99.59,1.42,.66);for(let L=0;L<9;L++)D(-134.95-L*.2,1.37,98.66+L*.12,.235,80,1,l,.08,{col:()=>new Dt(.71,.024,.04),frac:.09,sc:m,size:.055});S0(-135.95,83.3,-125,82.1,1.15,.65),S0(-124.9,82.1,-118.3,83.5,1.14,.69),S0(-118.2,86.22,-117.1,93.57,1.04,.85),S0(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[L,B]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])J(L,B,2.38);kt(-112.4,84.9,5.7,3.3,!1),ot(-111.8,89.3,8.7),vt(-115.2,86.8,5.4);const G0=gt(23612202);for(const L of[-1,1]){const B=(s0,r0,T0)=>{const[d0,D0]=n0(Mt,$e.a0+s0,L*r0);return[d0,yt+T0,D0]},K=B(.58,1.18,0),e0=B(.26,1.09,1.19),$=B(.205,.99,2.28);T(...K,...e0,.031,.019),T(...e0,...$,.019,.013);const a0=L>0?6:3;for(let s0=0;s0<a0;s0++){const r0=.24+.77*s0/(a0-1),T0=L>0&&(s0===2||s0===4||s0===5),d0=B(.095,r0+.08,2.47+G0()*.055),D0=B(-.21,r0,T0?2.74+G0()*.26:2.45+G0()*.12);T(...$,...d0,.01,.007),T(...d0,...D0,.007,.004);const Z0=B(-.25,r0-.08,D0[1]-yt-.16);T(...D0,...Z0,.004,.002);for(const[V0,z0]of[[d0,D0],[D0,Z0]])for(let u0=0;u0<29*I;u0++){const P0=G0(),R0=V0[0]+P0*(z0[0]-V0[0]),I0=V0[1]+P0*(z0[1]-V0[1]),A0=V0[2]+P0*(z0[2]-V0[2]);Wt(l,R0,I0,A0,G0()*3,u0*2.4,G0()*6,k(G0,.064,.125),$t(G0,1).multiplyScalar(k(G0,.78,1.68))),T0&&u0%4===0&&Wt(p,R0,I0,A0,G0()*6,G0()*6,G0()*6,.078,ps(G0))}}}const K0=gt(2361),et=(L,B,K=.065)=>{const[e0,$]=n0(Mt,$e.a1-K,L);return[e0,yt+B,$]},_t=et(-.74,.65),ke=et(-.49,1.06);T(...et(-1.09,0,.2),..._t,.026,.018),T(..._t,...ke,.018,.012);for(const L of[-.96,-.69,-.38,-.16,.31,.72,.94]){const B=et(L*.78-.13,k(K0,1.43,1.89)),K=et(L,k(K0,1.94,2.24),.1);T(...ke,...B,.008,.005),T(...B,...K,.005,.002);for(let e0=0;e0<42*I;e0++){const $=K0(),a0=B[0]+$*(K[0]-B[0]),s0=B[1]+$*(K[1]-B[1]),r0=B[2]+$*(K[2]-B[2]);Wt(l,a0,s0,r0,K0()*3,e0*2.4,K0()*6,k(K0,.055,.098),$t(K0,1))}}const ve=(L,B,K,e0,$,a0,s0)=>{const r0=B<0||L<0,T0=r0?.138:.385,d0=gt(s0),D0=new Vo(1,3),Z0=D0.getAttribute("position"),V0=R0=>Math.sign(R0)*Math.pow(Math.abs(R0),r0?.47:.86),z0=T0+$*.42;for(let R0=0;R0<Z0.count;R0++){const I0=Z0.getX(R0),A0=Z0.getY(R0),_0=Z0.getZ(R0),O0=Math.sin(8*I0+4*A0+12*_0+s0),ut=B+e0*V0(_0),[J0,ft]=n0(w0,-L+K*V0(I0)+.0101*ut,ut);Z0.setXYZ(R0,J0,z0+$*V0(A0)*(.58+.045*O0),ft)}D0.computeVertexNormals(),w.push(D0);const u0=new c0,P0=new c0;for(let R0=0;R0<a0*I;R0++){const I0=3*Math.floor(d0()*Z0.count/3);if(u0.fromBufferAttribute(Z0,I0).lerp(P0.fromBufferAttribute(Z0,I0+1),d0()),u0.lerp(P0.fromBufferAttribute(Z0,I0+2),1-Math.sqrt(d0())),u0.y<(r0?.198:T0+.004))continue;const A0=ee.smoothstep(u0.y,z0,T0+$),_0=$t(d0,1).multiplyScalar(k(d0,.65,1.28)+.46*A0);r0||_0.multiplyScalar(.68),_0.r*=1.18+.3*A0,Wt(f,u0.x,u0.y,u0.z,k(d0,.25,1.82),R0*2.4,d0()*6.28,k(d0,.036,r0?.063:.074),_0)}};ve(1.128,-1.347,.162,.382,.235,2950,28001),ve(1.38,-1.128,.205,.161,.224,1820,28002),ve(1.17,1.27,.16,.22,.13,400,29671),ve(1.46,1.55,.21,.18,.16,460,29672),ve(1.23,1.91,.19,.22,.19,510,29673);for(const[L,[B,K,e0,$]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())ve(-1.15,B,e0,K,$,610,21970+L);const ae=gt(2197),Gt=gt(2799),Ut=[],ie=(L,B,K)=>{const[e0,$]=n0(w0,L+.0101*B,B);return new c0(e0,K,$)},we=(L,B,K)=>{T(L.x,L.y,L.z,B.x,B.y,B.z,K?.005:.009,.002,K?M:Ut);const e0=new c0,$=Math.round((K?16:24)*I);for(let a0=0;a0<$;a0++){e0.lerpVectors(L,B,.09+.91*(a0+1)/$);const s0=K?k(Gt,.22,1.44):k(Gt,1.32,2.68),r0=K?k(Gt,.031,.068):k(Gt,.075,.148),T0=$t(Gt,1).multiplyScalar(k(Gt,.54,1.26));K?T0.multiply(new Dt(1.74,1.11,1.44)):T0.multiply(new Dt(1.48,1.23,1.06)),Wt(K?f:l,e0.x,e0.y,e0.z,s0,2.4*a0,Gt()*6.28,r0,T0)}};for(let L=0;L<28;L++){const B=-1.53+L*.112,K=ie(1.15,B,.115),e0=ie(k(ae,1.1,1.19),B,k(ae,.19,.28));T(K.x,K.y,K.z,e0.x,e0.y,e0.z,.014,.009);for(let $=0;$<6;$++){const a0=ie(k(ae,1.01,1.3),B+k(ae,-.096,.096),k(ae,.34,.43)+.027*Math.cos(L*.45));we(e0,a0,!0)}}const Me=L=>t0(L.map(([B,K,e0,$])=>{const a0=ie(B,K,e0),[s0,r0]=Pt(Mt,a0.x,a0.z);return[s0,r0,e0,$]}),Ut),He=[Me([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Me([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Me([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Me([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Me([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Me([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const Se=gt(21972799);for(const[L,B]of He.entries()){const K=L===0?11:31;for(let e0=0;e0<K;e0++){const $=B.getPointAt((L===0?.59:.38)+(L===0?.41:.62)*e0/(K-1)),[a0,s0]=Pt(w0,$.x,$.z),r0=ie(k(ae,1.38,1.66),s0+k(ae,-.13,.13),$.y+k(ae,-.33,.26));we($,r0,!1);const T0=$.clone().lerp(r0,.64);we(T0,ie(a0-.0101*s0-.12,s0+k(ae,-.16,.16),r0.y+.14),!1);const d0=2+Math.floor(4*Se());for(let D0=0;D0<d0;D0++){const Z0=$.clone().lerp(r0,k(Se,.22,.98)),V0=ie(k(Se,1.26,1.62),s0+k(Se,-.12,.12),Z0.y+k(Se,-.23,.09));we(Z0,V0,!1)}}}{const L=K1.walls.find(z0=>z0.id===Rs.sign.wall),[B,K]=L.points,e0=Jt(B,[K[0]-B[0],K[1]-B[1]]),$=(z0,u0,P0)=>{const[R0,I0]=n0(e0,z0,-L.thickness/2-P0);return new c0(R0,u0,I0)},a0=gt(23422286),s0=gt(22862342),r0=(z0,u0,P0,R0,I0)=>{T(z0.x,z0.y,z0.z,u0.x,u0.y,u0.z,P0,R0);const A0=new c0;for(let _0=0;_0<Math.round(I0*I);_0++){A0.lerpVectors(z0,u0,a0());const O0=$t(a0,1).multiplyScalar(k(a0,.85,1.72));Wt(l,A0.x,A0.y,A0.z,k(a0,.44,2.62),_0*2.4,k(a0,-.8,.8),k(a0,.041,.083),O0)}},T0=$(1.76,.064,.29),d0=$(1.65,.52,.139),D0=$(1.71,.93,.115),Z0=$(1.44,1.34,.136);r0(T0,d0,.026,.019,8),r0(d0,D0,.019,.014,16),r0(D0,Z0,.014,.009,25);const V0=[[Z0,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[Z0,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[D0,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[d0,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[z0,u0]of V0){let P0=z0;for(const[R0,[I0,A0]]of u0.entries()){const _0=$(I0,A0,k(a0,.11,.195));r0(P0,_0,.009-.0014*R0,.006-.001*R0,R0===0?19:10);const O0=$(I0+.04,A0+k(a0,-.07,.054),k(a0,.2,.26));r0(_0,O0,.003,.001,12);const ut=A0>1?5:3;for(let J0=0;J0<ut;J0++){const ft=P0.clone().lerp(_0,(J0+.5)/ut),[U0]=Pt(e0,ft.x,ft.z),H0=$(U0+k(s0,-.035,.075),Math.min(1.51,ft.y+k(s0,-.108,.072)),k(s0,.206,.312));r0(ft,H0,.003,.001,29)}P0=_0}}for(let z0=0;z0<52;z0++){const u0=$(k(a0,1.42,1.95),.07,k(a0,.255,.36)),P0=$(k(a0,1.16,2.17),k(a0,.24,.56),k(a0,.15,.56));r0(u0,P0,.007,.002,23)}}{const L=gt(228719),B=gt(228759),K=new Vo(1,2),e0=K.getAttribute("position"),$=z0=>Math.sign(z0)*Math.pow(Math.abs(z0),.65);for(let z0=0;z0<e0.count;z0++){const u0=$(e0.getX(z0)),P0=$(e0.getY(z0)),R0=$(e0.getZ(z0)),[I0,A0]=n0(j0,-1.014+.29*u0,-.952+.052*R0),_0=.348-.045*u0+.014*Math.sin(7*u0+3*R0);e0.setXYZ(z0,I0,.052+(.5+.5*P0)*(_0-.052),A0)}K.computeVertexNormals(),w.push(K);for(const[z0,u0]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let P0=0;P0<9;P0++){const[R0,I0]=n0(j0,z0+k(L,-.021,.021),k(L,-.974,-.935)),A0=P0%3-1,[_0,O0]=n0(j0,z0+k(L,-.038,.043),-.948+A0*.047+k(L,-.013,.013)),ut=u0+k(L,-.032,.023)-.022*Math.abs(A0);T(R0,0,I0,_0,ut,O0,.003,.001);for(let J0=0;J0<3;J0++)Wt(l,_0,ut,O0,k(L,.46,1.37),P0*1.84+J0*2.14,k(L,-.49,.49),k(L,.029,.048),$t(L,2))}const a0=new ns,s0=new c0,r0=new c0,T0=new c0,d0=new c0,D0=new c0,Z0=new Ye,V0=gt(228764);for(let z0=0;z0<e0.count;z0+=3){a0.setFromAttributeAndIndices(e0,z0,z0+1,z0+2).getNormal(r0);const u0=-r0.x*j0.cx-r0.z*j0.cz,P0=r0.x*j0.ax+r0.z*j0.az,R0=Math.max(.09,u0,-P0,.87*r0.y),I0=Math.floor(5400*Math.sqrt(I)*a0.getArea()*R0+B());for(let A0=0;A0<I0;A0++){s0.lerpVectors(a0.a,a0.b,B()).lerp(a0.c,1-Math.sqrt(B()));const _0=s0.y<.177;if(_0&&(s0.y<.074||u0<.15))continue;const O0=_0?V0:B;T0.set(0,1,0),Math.abs(r0.y)>.95&&T0.set(1,0,0),T0.cross(r0).normalize().applyAxisAngle(r0,O0()*6.28).addScaledVector(r0,k(O0,.29,.96)).normalize(),d0.crossVectors(T0,r0).normalize().applyAxisAngle(T0,k(O0,-.64,.64)),Z0.makeBasis(d0,T0,D0.crossVectors(d0,T0));const[ut,J0]=Pt(j0,s0.x,s0.z),ft=Math.min(k(O0,.037,.059),.88*(ut+1.356),.88*(-.818-J0)),U0=$t(O0,2).multiplyScalar(k(O0,.65,1.31)+.48*ee.smoothstep(s0.y,.21,.39));U0.r*=1.23,U0.b*=.63,l.add(Z0.scale(D0.setScalar(ft)).setPosition(s0),U0)}}}{const L=gt(23582367),B=gt(21962245),K=(u0,P0,R0)=>{const[I0,A0]=n0(j0,u0,P0);return new c0(I0,R0,A0)},e0=u0=>{t0(u0.map(([A0,_0,O0,ut])=>{const[J0,ft]=Pt(Mt,...n0(j0,A0,_0));return[J0,ft,O0,ut]}),Ut);const[P0,R0,I0]=u0[u0.length-1];return K(P0,R0,I0)},$=(u0,P0,R0,I0)=>T(u0.x,u0.y,u0.z,P0.x,P0.y,P0.z,R0,I0,Ut);e0([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const a0=e0([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),s0=e0([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),r0=e0([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),T0=[[a0,-.862,.51,2.72],[a0,-.96,.73,2.98],[a0,-1.18,.64,3.18],[a0,-1.29,.91,2.92],[a0,-1.33,.37,3.14],[r0,-1.13,1.09,3.22],[r0,-1.39,.82,3.435],[r0,-1.63,.51,3.43],[r0,-1.71,1.1,3.16],[r0,-1.89,.81,3.448],[s0,-1.66,.56,2.81],[s0,-1.93,.42,3.15],[s0,-2.18,.59,3.01],[s0,-2.12,.88,3.31],[s0,-2.02,1.09,2.94],[s0,-1.99,.56,2.76],[a0,-1.21,.65,2.635],[r0,-1.66,.69,3.2],[s0,-1.99,.59,3.3]],d0=new c0;for(const[u0,P0,R0,I0]of T0){const A0=K(P0,R0,I0);$(u0,A0,k(L,.009,.015),.006);for(let _0=0;_0<12;_0++){const O0=_0*2.4+k(L,-.44,.44),ut=k(L,.072,.213),J0=u0.clone().lerp(A0,k(L,.26,.98)),ft=I0+k(L,-.12,.186),U0=Math.max(Math.min(ft,J0.y)<2.98?.444:.22,R0+ut*Math.cos(O0)),H0=K(P0+ut*Math.sin(O0),U0,ft);$(J0,H0,.004,.002);const at=ee.smoothstep(ft,2.68,3.49),St=Math.round(42*I);for(let Et=0;Et<St;Et++){const jt=Math.sqrt((Et+B())/St);d0.lerpVectors(J0,H0,jt);const Tt=at*jt,Ot=$t(B,B()<.39+.61*Tt?2:1).multiplyScalar(k(B,.73,1.48)+Tt*1.17);Ot.r*=1.05+.51*Tt,Wt(l,d0.x,d0.y,d0.z,k(B,.38,2.65)-.29*Tt,O0+2.4*Et,B()*6.28,k(B,.05,.091),Ot)}}}const D0=K(-1.64,.36,3.124),Z0=K(-1.48,-.05,3.018),V0=K(-1.454,-.247,2.862);$(r0,D0,.014,.011),$(D0,Z0,.011,.009),$(Z0,V0,.009,.008);const z0=gt(21962248);for(const[u0,P0,R0,I0]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const A0=K(u0,P0,R0);$(V0,A0,.007,.004);for(let _0=0;_0<7;_0++){const O0=2.4*_0,ut=V0.clone().lerp(A0,k(z0,.31,.98)),J0=K(u0+I0*Math.cos(O0),P0+.038*Math.sin(O0),R0+k(z0,-.107,.073));$(ut,J0,.003,.0015);const ft=Math.round(34*I);for(let U0=0;U0<ft;U0++){d0.lerpVectors(ut,J0,Math.sqrt((U0+z0())/ft));const H0=$t(z0,z0()<.39?2:1).multiplyScalar(k(z0,.73,1.48));Wt(l,d0.x,d0.y,d0.z,k(z0,.87,2.73),O0+U0*2.4,z0()*6.28,k(z0,.043,.079),H0)}}}}{const L=gt(21962287),B=gt(22872197),K=(V0,z0,u0)=>{const[P0,R0]=n0(j0,V0,-u0);return new c0(P0,z0,R0)},e0=(V0,z0,u0,P0)=>T(V0.x,V0.y,V0.z,z0.x,z0.y,z0.z,u0,P0),$=K(1.13,.31,.34),a0=K(1.19,1.39,.27),s0=K(1.04,1.67,.236),r0=K(.82,2.08,.268);e0($,a0,.032,.022),e0(a0,s0,.022,.016),e0(s0,r0,.016,.011);const T0=[[r0,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[r0,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[s0,[[.81,1.92],[.69,1.86],[.65,1.61]]],[a0,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[r0,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[r0,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[s0,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[V0,z0]of T0){let u0=V0;for(const[P0,[R0,I0]]of z0.entries()){const A0=K(R0,I0,k(L,.295,.359));e0(u0,A0,.011-.0015*P0,.009-.0014*P0);const _0=I0>2.3?10:4;for(let O0=0;O0<_0;O0++){const ut=u0.clone().lerp(A0,(O0+.5)/_0),J0=K(R0+k(L,-.018,.098),I0+k(L,Math.abs(R0)<.46?-.01:-.075,.132),k(L,.326,.459));e0(ut,J0,.004,.0018);const ft=new c0;for(let H0=0;H0<Math.round(9*I);H0++)ft.lerpVectors(ut,J0,B()),Wt(l,ft.x,ft.y,ft.z,k(B,.42,2.41),H0*2.4,B()*6.28,k(B,.048,.103),$t(B,1));if(O0%4===0)continue;const U0=ps(B);for(let H0=0;H0<Math.round(13*I);H0++)ft.lerpVectors(ut,J0,k(B,.42,1)),Wt(p,ft.x,ft.y,ft.z,B()*6,B()*6,B()*6,k(B,.027,.059),U0.clone().multiplyScalar(k(B,.65,1.34)))}u0=A0}}const d0=gt(228741),D0=gt(219641),Z0=[[r0,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[r0,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[s0,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[s0,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[r0,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[r0,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[r0,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[V0,z0]of Z0){let u0=V0;for(const[P0,R0]of z0){const I0=K(P0,R0,k(d0,.355,.452));e0(u0,I0,u0===V0?.016:.01,.007);for(let A0=0;A0<8;A0++){const _0=u0.clone().lerp(I0,(A0+.5)/8),[O0]=Pt(j0,_0.x,_0.z),ut=k(d0,-.132,.205),J0=K(O0+k(d0,-.094,.094),Math.max(Math.abs(O0)<.6?2.56:0,_0.y+ut),k(d0,.367,.592));e0(_0,J0,.004,.0015);const ft=new c0;for(let U0=0;U0<Math.round(24*I);U0++)ft.lerpVectors(_0,J0,D0()),Wt(l,ft.x,ft.y,ft.z,k(D0,.32,2.7),U0*2.4,D0()*6,k(D0,.046,.091),$t(D0).multiplyScalar(k(D0,.86,1.72)));if(d0()<.17)for(let U0=0;U0<6;U0++)ft.lerpVectors(_0,J0,k(D0,.7,1)),Wt(p,ft.x,ft.y,ft.z,D0()*6,D0()*6,D0()*6,k(D0,.026,.051),ps(D0))}u0=I0}}}{const L=gt(22872196),B=new Vo(1,7),K=B.getAttribute("position"),e0=u0=>Math.sign(u0)*Math.pow(Math.abs(u0),.58);for(let u0=0;u0<K.count;u0++){const P0=K.getX(u0),R0=K.getY(u0),I0=K.getZ(u0),A0=.014*Math.sin(13*P0+9*I0+8*R0),_0=e0(R0),O0=.068*Math.sin(5*P0+1.7*I0)+.044*Math.cos(8*I0-3*P0),ut=.86+.545*_0+(.5+.5*_0)*O0,J0=ee.smoothstep(_0,-.96,-.08),ft=ee.smoothstep(ut,.427,.62),U0=ft*ee.smoothstep(P0,-.14,.75),H0=1.145+.125*J0+e0(P0)*(.47+.111*J0+A0-.055*_0*_0)+U0*(.269-.062*_0+.026*Math.cos(8*I0+4*R0)),at=-.56-.04*J0+e0(I0)*(.291+.024*J0+A0-.052*_0*_0)-ft*(.042+.029*Math.max(0,-I0))-.026*U0,[St,Et]=n0(j0,H0,at);K.setXYZ(u0,St,ut,Et)}B.computeVertexNormals(),w.push(B);const $=new c0,a0=new c0,s0=u0=>{const P0=3*Math.floor(u0()*K.count/3);$.fromBufferAttribute(K,P0).lerp(a0.fromBufferAttribute(K,P0+1),u0()),$.lerp(a0.fromBufferAttribute(K,P0+2),1-Math.sqrt(u0()))};for(let u0=0;u0<Math.round(4900*I);u0++){if(s0(L),$.y<.522)continue;const P0=ee.smoothstep($.y,.34,1.4),R0=$t(L,2).multiplyScalar(k(L,.75,1.46)+P0*.69);Wt(l,$.x,$.y,$.z,k(L,.12,2.36),u0*2.4,L()*6.28,k(L,.052,.082),R0)}const r0=gt(22872143);for(let u0=0;u0<38;u0++){const P0=.783+.835*(u0+r0())/38,R0=.303*ee.smoothstep(P0,1.4,1.61),[I0,A0]=n0(j0,P0,k(r0,-.909,-.849)),[_0,O0]=n0(j0,P0+R0+k(r0,-.07,.117),k(r0,-.995,-.944)),ut=k(r0,.524,.736),J0=.471;T(I0,.349,A0,I0,J0,A0,.006,.004),T(I0,J0,A0,_0,ut,O0,.004,.002);for(let ft=0;ft<Math.round(37*I);ft++){const U0=r0(),H0=$t(r0,r0()<.44?2:0).multiplyScalar(k(r0,.82,1.51));Wt(f,I0+U0*(_0-I0),J0+U0*(ut-J0),A0+U0*(O0-A0),k(r0,.31,2.24),ft*2.4,r0()*6,Math.min(.82*(J0+U0*(ut-J0)-.425),k(r0,.043,.079)),H0)}}const T0=gt(25402196),d0=gt(21962286);for(let u0=0;u0<340;u0++){s0(d0);const[P0,R0]=Pt(j0,$.x,$.z);if($.y<.76||P0>.89||R0>-.51)continue;const[I0,A0]=n0(j0,Math.max(.592,P0-k(d0,.08,.175)),R0-.066),_0=$.y+k(d0,-.018,.131);T($.x,$.y,$.z,I0,_0,A0,.005,.002);for(let O0=0;O0<Math.round(15*I);O0++){const ut=d0();Wt(f,$.x+(I0-$.x)*ut,$.y+(_0-$.y)*ut,$.z+(A0-$.z)*ut,k(d0,.27,2.1),O0*2.4,d0()*6,k(d0,.045,.073),$t(d0,2))}if(u0%2)for(let O0=0;O0<5;O0++)Wt(f,I0,_0,A0,d0()*6,O0*2.4,d0()*6,k(d0,.023,.045),$t(T0,2))}const D0=gt(21962327);for(let u0=0;u0<192;u0++){s0(D0);const[P0,R0]=Pt(j0,$.x,$.z);if($.y<.55||R0>-.77&&$.y<1.25)continue;const[I0,A0]=n0(j0,P0+k(D0,-.024,.024),Math.max(-1.023,R0-(R0<-.77?.044:.016))),_0=$.y+k(D0,.012,.061);T($.x,$.y,$.z,I0,_0,A0,.004,.002);const O0=3+Math.floor(D0()*4),ut=R0<-.83&&P0>.89&&_0>.77&&_0<1.24&&(P0>1.58||u0%2===0),J0=Math.abs(P0-.85)<.035&&_0>1.3&&_0<1.4&&R0>-.86&&R0<-.68||Math.abs(P0-1.71)<.08&&_0>1.37&&R0>-.8&&R0<-.71;for(let ft=0;ft<O0;ft++){const U0=k(D0,.68,1.25),H0=ut?new Dt(.49*U0,.63*U0,.99*U0):$t(T0,2).multiplyScalar(U0);J0&&H0.setRGB(.42*U0,.56*U0,.95*U0),Wt(ut?m:f,I0,_0,A0,k(D0,.15,2.45),ft*2.4+u0,D0()*6.28,k(D0,.021,.044),H0)}}const Z0=gt(22872146),V0=new Xi,z0=new ns;V0.direction.set(j0.cx,0,j0.cz);for(const[u0,P0]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[R0,I0]=n0(j0,u0+k(Z0,-.036,.051),-1.12);V0.origin.set(R0,P0-.052,I0);let A0=1/0;for(let J0=0;J0<K.count;J0+=3)z0.setFromAttributeAndIndices(K,J0,J0+1,J0+2),V0.intersectTriangle(z0.a,z0.b,z0.c,!1,a0)&&(A0=Math.min(A0,a0.distanceTo(V0.origin)));if(!Number.isFinite(A0))continue;V0.at(A0,$);const[_0,O0]=n0(j0,u0,k(Z0,-1.026,-1.011));T($.x,$.y,$.z,_0,P0,O0,.0038,.002);for(let J0=0;J0<8;J0++){const ft=(J0+Z0())*.096,U0=$t(Z0,2).multiplyScalar(k(Z0,.83,1.38));Wt(f,$.x+ft*(_0-$.x),$.y+ft*(P0-$.y),$.z+ft*(O0-$.z),k(Z0,.33,2.18),J0*2.4,Z0()*6,k(Z0,.029,.046),U0)}const ut=4+Math.floor(4*Z0());for(let J0=0;J0<ut;J0++){const ft=2.4*J0,U0=.025*Math.sqrt(J0/ut),[H0,at]=n0(j0,u0+U0*Math.cos(ft),-1.036),St=P0+U0*Math.sin(ft);T(_0,P0,O0,H0,St,at,.0016,.001);const Et=k(Z0,.89,1.38);Wt(m,H0,St,at,k(Z0,.69,1.84),k(Z0,-.43,1.44),ft,k(Z0,.016,.027),new Dt(.46*Et,.61*Et,1.04*Et))}}}{const L=j0,B=gt(21962287),K=gt(2287591),e0=new Vo(1,4),$=e0.getAttribute("position"),a0=P0=>Math.sign(P0)*Math.pow(Math.abs(P0),.66);for(let P0=0;P0<$.count;P0++){const R0=$.getX(P0),I0=$.getY(P0),A0=$.getZ(P0),_0=.018*Math.sin(7*R0+9*A0+5*I0),O0=1-.24*ee.smoothstep(I0,-.36,.91),[ut,J0]=n0(L,-1-.035*I0+a0(R0)*(.251+_0)*O0,-.43+a0(A0)*(.134+_0)*O0);$.setXYZ(P0,ut,.815+a0(I0)*(.462+_0)-.044*R0+.028*A0,J0)}e0.computeVertexNormals(),w.push(e0);const s0=e0.getAttribute("normal"),r0=new c0,T0=new c0,d0=new c0,D0=new c0,Z0=new c0,V0=new c0,z0=new Ye,u0=new ns;for(let P0=0;P0<$.count;P0+=3){u0.setFromAttributeAndIndices($,P0,P0+1,P0+2),d0.fromBufferAttribute(s0,P0);const R0=-d0.x*L.cx-d0.z*L.cz,I0=.18+.82*ee.smoothstep(R0,-.45,.68),A0=Math.floor(u0.getArea()*I0*2950*Math.sqrt(I)+B());for(let _0=0;_0<A0;_0++){if(r0.lerpVectors(u0.a,u0.b,B()).lerp(u0.c,1-Math.sqrt(B())),r0.y<.458)continue;D0.set(0,1,0),Math.abs(d0.y)>.94&&D0.set(1,0,0),D0.cross(d0).normalize().applyAxisAngle(d0,B()*Math.PI);const O0=ee.smoothstep(r0.y+k(B,-.108,.108),.68,1.32),ut=ee.smoothstep(.55*d0.y+.36*R0+k(K,-.42,.42),-.25,.93),J0=$t(B,2).multiplyScalar(k(B,.58,1.12)+.72*ut+.19*O0);J0.r*=1.08+.34*ut,J0.b*=.61,r0.y>1.17&&B()<.1&&J0.setRGB(.37,.13,.036);for(const ft of[-1,1]){Z0.copy(D0).multiplyScalar(ft).applyAxisAngle(d0,k(K,-.51,.51)).addScaledVector(d0,k(B,.26,1.08)),Z0.y+=k(B,-.27,.31)+.54*O0,Z0.normalize(),V0.crossVectors(Z0,d0).normalize().applyAxisAngle(Z0,k(B,-.78,.78)),z0.makeBasis(V0,Z0,T0.crossVectors(V0,Z0));const U0=k(B,.03,.051+.007*O0)*(.93+.18*ut)*ee.smoothstep(r0.y,.39,.49);z0.scale(T0.set(U0*k(K,.68,1.05),U0,U0)).setPosition(r0),f.add(z0,J0.clone().multiplyScalar(k(B,.64,1.26)))}}}}S0(-138.08,90.62,-137.92,92.25,1.44,.8);for(const L of w3)S0(...L.from,...L.to,L.height,L.depth);for(const L of x3)Y0(...L.at,L.height,L.crown,L.lean);const vo=[l.build("leaves"),f.build("hedge-leaves"),u.build("big-leaves"),p.build("bougainvillea"),m.build("flowers"),h.build("fan-palms"),r.build("feather-palms"),i.build("feathery-trees"),d.build("blades"),g.build("lawn-tufts"),v.build("fallen-petals"),S.build("dry-leaves"),z.build("herbs"),b0.build("elena-straps")];if(b.vertexCount){const L=new Yt(b.build(),e.ironBlack);L.castShadow=!0,L.receiveShadow=!0,a.add(L)}for(const L of vo)L&&a.add(L);const Le=(L,B,K)=>{if(!L.length)return;const e0=nn(L),$=new Yt(e0,B);$.castShadow=!0,$.receiveShadow=!0,$.name=K,a.add($)};return Le(M,e.bark,"trunks"),P.length&&Le(P,ra(new Dt(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),Ut.push(...p0),Le(Ut,ra(new Dt(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Le(A,e.palmBark,"palm-trunks"),Le(q,e.foliageCore,"hedge-cores"),Le(w,e.foliageCore,"foliage-cores"),Le(x,e.soilMound,"soil-mounds"),{group:a,obstacles:G,emitters:E}}function nn(e){const o=[],t=[],s=[],n=[];for(const c of e){const l=(c.index,c),f=o.length/3,u=l.getAttribute("position"),p=l.getAttribute("normal"),m=l.getAttribute("uv");for(let h=0;h<u.count;h++)o.push(u.getX(h),u.getY(h),u.getZ(h)),p?t.push(p.getX(h),p.getY(h),p.getZ(h)):t.push(0,1,0),m?s.push(m.getX(h),m.getY(h)):s.push(0,0);if(l.index)for(let h=0;h<l.index.count;h++)n.push(l.index.getX(h)+f);else for(let h=0;h<u.count;h++)n.push(f+h);c.dispose()}const a=new Bo;return a.setAttribute("position",new ye(o,3)),a.setAttribute("normal",new ye(t,3)),a.setAttribute("uv",new ye(s,2)),a.setIndex(o.length/3>65535?new Tr(n,1):new Ir(n,1)),a.computeBoundingSphere(),a}let Ke=[],zn=[];function Ho(e,o,t,s,n=28){const a=new Dr(e.map(([c,l])=>new We(c,l)),n);return a.translate(o,t,s),a}function uc(e,o,t=0){for(const s of Co)if(Bs(s,e,o).d<=s.hw+t)return!0;for(const s of ro)if(xo(s,e,o,t))return!0;return e>Zt.x0-t&&e<Zt.x1+t&&o>Zt.z0-t&&o<Zt.z1+t}function R3(){const e=[];for(const t of Co)for(const s of Bl(t,t.front))e.push([go(s)]);e.push([go(be(Mt,-2.6,yo+.01,-Ct-.3,Ct+.3))]);for(const{side:t,bays:s}of Vn)for(const n of s)e.push([go(be(Mt,n-dn/2-.04,n+dn/2+.04,t*(Ct+.25),t*(Ct+M1+.12)))]);e.push([go(be(Mt,Ie.a0,Ie.a1,-Ie.hw,Ie.hw))]),e.push([go(be(Mt,$e.a0-.01,$e.a1+.3,-1.7-.32,$e.hw+.32))]),e.push([go(be(Re,-1,io+1.05,-me-.3,me+.3))]),e.push([go([[Zt.x0,Zt.z0],[Zt.x1,Zt.z0],[Zt.x1,Zt.z1],[Zt.x0,Zt.z1]])]);for(const t of da)e.push([go(t)]);e.push([go(Vr)]),e.push([go(be(T1,-.4,4.55,-.6,.6))]),e.push([go(be(Te,-1.2,So+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([go(o)]),e}function go(e){const o=e.map(n=>[n[0],n[1]]),t=o[0],s=o[o.length-1];return(t[0]!==s[0]||t[1]!==s[1])&&o.push([t[0],t[1]]),o}function vr(e,o,t){for(const s of e){if(!_e(o,t,s[0]))continue;let n=!1;for(let a=1;a<s.length;a++)_e(o,t,s[a])&&(n=!0);if(!n)return!0}return!1}function os(e){return(o,t,s,n,a,c,l)=>{const f=(t+s)/2,u=(n+a)/2,p=e.p[0]+e.d[0]*f+e.n[0]*u,m=e.p[1]+e.d[1]*f+e.n[1]*u;o.obox(p,m,e.d[0],e.d[1],Math.abs(s-t),Math.abs(a-n),c,l)}}function _3(e,o,t,s,n,a){const c=(r,d)=>[o.p[0]+o.d[0]*r+o.n[0]*d,o.p[1]+o.d[1]*r+o.n[1]*d],l=c(t,.02),f=c(s,.02),u=c(s,a),p=c(t,a),m=n-a*.38;e.awning.quad([l[0],n,l[1]],[p[0],m,p[1]],[u[0],m,u[1]],[f[0],n,f[1]]),e.awning.quad([p[0],m,p[1]],[p[0],m-.2,p[1]],[u[0],m-.2,u[1]],[u[0],m,u[1]]);const h=os(o);for(const r of[t+.05,s-.05])h(e.ironB,r-.01,r+.01,0,a,m-.02,m)}function W3(e,o,t,s,n){const a=os(o),c=n/2;ys(e,a,t,.85,s+.1,s+2.15),a(e.timberDark,t-c,t+c,0,.95,s-.12,s);for(const d of[t-c+.1,t,t+c-.1])a(e.timberDark,d-.05,d+.05,0,.85,s-.3,s-.12);a(e.timber,t-c,t+c,.88,.95,s+.95,s+1);for(let d=t-c+.04;d<=t+c-.03;d+=.12)a(e.ironB,d-.009,d+.009,.9,.92,s,s+.95);for(const d of[-1,1]){a(e.timber,t+d*c-.035,t+d*c+.035,0,.95,s+.95,s+1);for(let i=.08;i<.9;i+=.12)a(e.ironB,t+d*c-.009,t+d*c+.009,i-.009,i+.009,s,s+.95)}const l=(d,i)=>[o.p[0]+o.d[0]*d+o.n[0]*i,o.p[1]+o.d[1]*d+o.n[1]*i],f=s+2.55,u=l(t-c-.15,0),p=l(t+c+.15,0),m=l(t+c+.15,1.15),h=l(t-c-.15,1.15),r=Math.hypot(1.15,.42);e.roof.quadUV([h[0],f-.42,h[1]],[m[0],f-.42,m[1]],[p[0],f,p[1]],[u[0],f,u[1]],[0,0],[n+.3,0],[n+.3,r],[0,r]),e.soffit.quad([u[0],f-.05,u[1]],[p[0],f-.05,p[1]],[m[0],f-.46,m[1]],[h[0],f-.46,h[1]]),a(e.terra,t-c-.15,t+c+.15,1.08,1.15,f-.5,f-.42);for(const d of[-1,1])a(e.timberDark,t+d*(c+.05)-.05,t+d*(c+.05)+.05,0,1.05,f-.5,f-.42),a(e.timberDark,t+d*(c+.05)-.04,t+d*(c+.05)+.04,0,.08,f-1.1,f-.42)}function C3(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let s=0;s<4;s++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const t=new k1(e);return t.colorSpace=Mc,t.anisotropy=4,It({key:"elena-lion",physical:!0,params:{map:t},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Xa(e,o,t,s,n=e.pane){const a=s-.51,[c,l]=n0(o,t,0);for(const f of[-.077,.077])for(const u of[-.077,.077])Ft(e.ironB,o,t+f-.006,t+f+.006,u-.006,u+.006,a,a+.245);if(o===Mt){Ke.push(Ho([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],c,a+.202,l));for(const[m,h]of[[.252,.132],[.28,.084],[.345,.019]])Ke.push(new Qs(h,.004,6,24).rotateX(Math.PI/2).translate(c,a+m,l));const f=be(o,t-.074,t+.074,-.074,.074);for(let m=0;m<f.length;m++){const[h,r]=f[m],[d,i]=f[(m+1)%f.length];n.quad([h,a,r],[d,a,i],[d,a+.244,i],[h,a+.244,r])}e.ironB.horizontal(be(o,t-.083,t+.083,-.083,.083),a+.244,!1);let u=be(o,t-.09,t+.09,-.09,.09),p=a-.012;for(const[m,h]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const r=be(o,t-m,t+m,-m,m);for(let d=0;d<4;++d){const i=(d+1)%4;e.ironB.quad([u[d][0],p,u[d][1]],[u[i][0],p,u[i][1]],[r[i][0],a-h,r[i][1]],[r[d][0],a-h,r[d][1]])}u=r,p=a-h}e.ironB.horizontal(u,p,!1)}else Ft(e.pane,o,t-.074,t+.074,-.074,.074,a,a+.245);Ft(e.ironB,o,t-.09,t+.09,-.09,.09,a-.012,a+.01),Ke.push(Ho([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],c,a+.245,l)),o===Mt?Ke.push(Ho([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],c,a-.07,l)):Ke.push(Ho([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],c,a-.07,l))}function gr(e,o,t,s,n,a,c,l){const f=[o.d[0]*Math.cos(c)*l+o.n[0]*Math.sin(c),o.d[1]*Math.cos(c)*l+o.n[1]*Math.sin(c)],u=o.p[0]+o.d[0]*t+o.n[0]*.03,p=o.p[1]+o.d[1]*t+o.n[1]*.03,m=u+f[0]*(s/2),h=p+f[1]*(s/2),r=[f[0]*l,f[1]*l];e.timber.obox(m,h,r[0],r[1],s,.035,n,n+.06),e.timber.obox(m,h,r[0],r[1],s,.035,a-.06,a);for(const d of[-1,1])e.timber.obox(m+f[0]*d*(s/2-.025),h+f[1]*d*(s/2-.025),r[0],r[1],.05,.035,n,a);for(let d=n+.08;d<a-.08;d+=.055)e.timber.obox(m,h,r[0],r[1],s-.08,.026,d,d+.035)}function Eo(e,o,t,s,n,a,c,l=e.timber){o(l,t,t+.05,c,c+.035,n,a),o(l,s-.05,s,c,c+.035,n,a),o(l,t,s,c,c+.035,n,n+.06),o(l,t,s,c,c+.035,a-.06,a);for(let u=n+.08;u<a-.08;u+=.055)o(l,t+.04,s-.04,c+.005,c+.035-.004,u,u+.035)}function ua(e,o,t,s,n,a,c,l=!1){const f=s/2+.06,u=.016,p=l?-.005:.01;for(let m=t-f+.05;m<=t+f-.04;m+=.105)o(e.ironG,m-u/2,m+u/2,c-u,c,n-.02,a+.02);for(const m of[n+.05,(n+a)/2,a-.05])o(e.ironG,t-f,t+f,c-u*1.4,c+.004,m-.012,m+.012),o(e.ironG,t-f-.01,t-f+.01,p,c,m-.01,m+.01),o(e.ironG,t+f-.01,t+f+.01,p,c,m-.01,m+.01);if(l)for(const m of[t-f,t+f])o(e.ironG,m-.008,m+.008,c-u,c,n-.02,a+.02);else for(let m=n+.2;m<a-.1;m+=.3)o(e.ironG,t-f-.008,t-f+.008,.02,c,m-.008,m+.008),o(e.ironG,t+f-.008,t+f+.008,.02,c,m-.008,m+.008);o(e.painted,t-f-.08,t+f+.08,0,c+.07,a+.03,a+.1),o(e.painted,t-f-.04,t+f+.04,0,c+.04,a+.1,a+.15),o(e.terra,t-f-.05,t+f+.05,0,c+.05,n-.1,n-.03)}let Z1=[];function ui(e,o,t,s){e({obox:(a,c,l,f,u,p,m)=>Z1.push([a,c,m,s])},o-.01,o+.01,0,.002,t,t+.01)}function ys(e,o,t,s,n,a){const c=s/2;ui(o,t,n-.11,c+.08);const l=.17;o(e.glass,t-c,t+c,-.02,.006,n,a),o(e.painted,t-c-.12,t-c,0,l,n-.02,a+.12),o(e.painted,t+c,t+c+.12,0,l,n-.02,a+.12),o(e.painted,t-c-.12,t+c+.12,0,l,a,a+.12),o(e.painted,t-c-.17,t+c+.17,0,l-.03,a+.12,a+.17),o(e.timberDark,t-.02,t+.02,0,.02,n,a),o(e.timberDark,t-c,t+c,0,.02,n+(a-n)*.62,n+(a-n)*.62+.04),o(e.terra,t-c-.14,t+c+.14,0,l+.07,n-.06,n),o(e.painted,t-c-.1,t+c+.1,0,l-.02,n-.11,n-.06)}function L3(e,o,t,s,n){const a=s/2,c=2.12,l=n()<.7?e.timber:e.timberDark;o(l,t-a,t+a,-.04,0,0,c);const f=s>1.15?2:1,u=s/f;for(let p=0;p<f;p++){const m=t-a+p*u;for(let h=0;h<3;h++){const r=.18+h*.64;o(l,m+.09,m+u-.09,0,.022,r,r+.52)}o(e.ironB,m+u*(p===0?.85:.15)-.015,m+u*(p===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-a-.09,t-a,-.04,.1,0,c+.09),o(e.timberDark,t+a,t+a+.09,-.04,.1,0,c+.09),o(e.timberDark,t-a-.09,t+a+.09,-.04,.1,c,c+.09),o(e.painted,t-a-.24,t-a-.09,0,.2,0,c+.24),o(e.painted,t+a+.09,t+a+.24,0,.2,0,c+.24),o(e.painted,t-a-.24,t+a+.24,0,.2,c+.09,c+.24),o(e.terra,t-a-.05,t+a+.05,0,.34,0,.11),o(e.ceramic,t+a+.32,t+a+.54,0,.015,1.55,1.72),o(e.coir,t-a+.08,t+a-.08,.36,.86,0,.018),o(e.timberDark,t-a+.06,t+a-.06,.34,.36,0,.02),o(e.painted,t-a-.4,t-a-.32,0,.025,1.18,1.28),o(e.painted,t-a-.385,t-a-.335,0,.012,1.28,2.2),n()<.55&&(o(e.ironG,t+a+.3,t+a+.58,0,.1,1,1.32),ui(o,t+a+.44,1,.13),o(e.ironB,t+a+.34,t+a+.54,.1,.106,1.24,1.26))}function pi(e,o,t,s){o(e.painted,t-.13,t+.13,0,.03,s-.08,s+.08);for(let n=-2;n<=2;n++)o(e.ironB,t-.1,t+.1,0,.035,s+n*.028-.006,s+n*.028+.006)}function pc(e,o,t,s){o(e.painted,t-.045,t+.045,.04,.13,.12,s-.15);for(let n=.6;n<s-.3;n+=1.2)o(e.ironB,t-.06,t+.06,0,.05,n,n+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,s-.22,s-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function mi(e,o){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function j3(e,o,t){const s=os(o),n=(r,d,i=0)=>[o.p[0]+r*o.d[0]+i*o.n[0],d,o.p[1]+r*o.d[1]+i*o.n[1]],a=t?3.01:3.45,c=t?5.035:4.62,l=.1,f=-.17,u=t?.84:.76,p=t?.11:.98,m=p+u+(t?.3:.18),h=(r,d,i,g=i,w=o.H)=>{e.stucco.quadUV(n(d,g),n(r,i),n(r,w),n(d,w),[o.len-d,g],[o.len-r,i],[o.len-r,w],[o.len-d,w])};h(0,o.len,-.02,-.02,a),h(0,p,a),h(p+u,m,a),h(m+u,o.len,a);for(const r of[p,m]){const d=r+u;e.stucco.quad(n(r,a,f),n(r,a),n(r,c),n(r,c,f)),e.stucco.quad(n(d,a),n(d,a,f),n(d,c,f),n(d,c)),s(e.painted,r,d,f,.018,a-.036,a),e.painted.quad(n(r,a-.036),n(r,a-.036,.018),n(d,a-.036,.018),n(d,a-.036));const i=v=>c+4*l*v*(1-v);for(let v=0;v<12;v++){const S=r+u*v/12,z=r+u*(v+1)/12,y=i(v/12),b=i((v+1)/12);h(S,z,y,b),e.stucco.quad(n(S,y,f),n(S,y),n(z,b),n(z,b,f)),e.timberDark.quad(n(z,c-.04,f),n(S,c-.04,f),n(S,y,f),n(z,b,f))}e.glass.quad(n(d,a,f),n(r,a,f),n(r,c-.04,f),n(d,c-.04,f)),s(e.timberDark,r,d,f,-.08,c-.055,c-.024),e.timberDark.quad(n(r,c-.055,f),n(r,c-.055,-.08),n(d,c-.055,-.08),n(d,c-.055,f));for(const v of[r,d-.032])s(e.timberDark,v,v+.032,f,-.08,a,c-.055);const g=t?.385:.345,w=a+.014,x=c-.059;for(const v of[!1,!0]){const S=!t&&v&&r===p?80*Math.PI/180:0,z=Math.cos(S),y=Math.sin(S),b=v?d-.033-g*z:r+.033,M=-.073+g*y,P=(D,_,j)=>n(b+D*z+j*y,_,M-D*y+j*z),[A,,q]=P(0,0,0),G=os({p:[A,q],d:[o.d[0]*z-o.n[0]*y,o.d[1]*z-o.n[1]*y],n:[o.n[0]*z+o.d[0]*y,o.n[1]*z+o.d[1]*y]}),E=v?d-.033:r+.033;for(const D of[w+.12,x-.17])s(e.ironB,E-.011,E+.011,-.092,-.052,D,D+.05);const I=.036,T=(D,_,j,W)=>{G(e.timber,D,_,-.019,.019,j,W),e.timber.quad(P(D,j,-.019),P(D,j,.019),P(_,j,.019),P(_,j,-.019))};T(0,I,w,x),T(g-I,g,w,x);const R=(w+x)/2,C=t?21:11;for(const[D,_]of[[w,w+.05],[R-.03,R+.03],[x-.05,x]])T(I,g-I,D,_);for(const D of[w+.05,R+.03])for(let _=0;_<C;_++){const j=D+.003+_*(t?.0425:.041),W=I,F=g-I;e.timber.quad(P(F,j,.015),P(W,j,.015),P(W,j+.032,-.014),P(F,j+.032,-.014)),e.timberDark.quad(P(W,j,.015),P(F,j,.015),P(F,j+.026,-.014),P(W,j+.026,-.014)),e.timberDark.quad(P(W,j+.026,-.014),P(F,j+.026,-.014),P(F,j+.032,-.014),P(W,j+.032,-.014))}}}}function B3(e,o){const t=os(o),s=(x,v,S)=>[o.p[0]+x*o.d[0]+S*o.n[0],v,o.p[1]+x*o.d[1]+S*o.n[1]],n=(x,v,S,z,y,b,M)=>{t(x,v,S,z,y,b,M),x.quad(s(v,b,z),s(v,b,y),s(S,b,y),s(S,b,z))},a=2.96,c=5.16,l=o.len-.095,f=x=>o.len-.126*x,u=(x,v,S)=>{const z=I=>[s(0,I,0),s(o.len,I,0),s(f(.945),I,.945),s(0,I,.945)],[y,b,M,P]=z(v),[A,q,G,E]=z(S);x.quad(y,P,M,b),x.quad(A,q,G,E),x.quad(M,P,E,G),x.quad(P,y,A,E),x.quad(b,M,G,q)};u(e.painted,a-.17,a-.025),u(e.terra,a-.025,a),n(e.timberDark,0,l,.77,.895,c,c+.105),n(e.painted,0,l,.79,.946,c+.105,c+.21),n(e.painted,0,l,.93,.967,c+.116,c+.139);const p=[.19,1.31,2.52,l-.19];for(const x of p){n(e.timber,x-.05,x+.05,.78,.88,a,c-.068);for(const[v,S]of[[-.068,.079],[-.043,.114],[-.018,.15]])n(e.timberDark,x-S,x+S,.763,.895,c+v,c+Math.min(0,v+.025))}const m=(x,v)=>{n(e.timber,x,v,.803,.863,a+.845,a+.89),n(e.timber,x,v,.807,.859,a+.055,a+.09);const S=Math.ceil((v-x)/.115);for(let z=1;z<S;z++){const y=x+(v-x)*z/S;t(e.timberDark,y-.012,y+.012,.818,.848,a+.09,a+.845)}};let h=0;for(const x of p)m(h,x-.05),h=x+.05;m(h,l);const r=.99,d=o.H-.09,i=c+.21,g=x=>s(x*o.len/f(r),d-.085,0),w=x=>s(x,i-.085,r);e.soffit.quad(g(0),w(0),w(f(r)),g(f(r)));for(let x=0;x<17;x++){const v=f(r)/17,S=z=>.038*(1-Math.cos(z*Math.PI/3));for(let z=0;z<6;z++){const y=(x+z/6)*v,b=(x+(z+1)/6)*v,M=S(z),P=S(z+1),A=s(y*o.len/f(r),d+M,0),q=s(b*o.len/f(r),d+P,0),G=s(b,i+P,r),E=s(y,i+M,r);e.eaveClay.quad(A,q,G,E);const I=s(y,i+M-.032,r),T=s(b,i+P-.032,r);e.eaveClay.quad(T,I,E,G),e.painted.quad(w(b),w(y),I,T),!x&&!z&&e.painted.quad(w(y),g(y),A,E),x===16&&z===5&&e.painted.quad(g(b),w(b),G,q)}}}function F3(e,o,t){const s=os(o),n=o.len;if(n<2.4)return;const a=Math.max(1,Math.floor((n-.6)/2.7)),c=n/a,l=Br.some(({facade:u})=>[o.p,o.q].every(([p,m])=>u.some(([h,r])=>Math.hypot(p-h,m-r)<.001))),f=o.H>4.5;for(let u=0;u<a;u++){const p=c*(u+.5),m=t(),h=m<.62&&t()<.55;if(!l&&m<.62?(ys(e,s,p,.8,1,2),h?(Eo(e,s,p-.41,p-.01,1.01,1.99,.03,e.shutterG),Eo(e,s,p+.01,p+.41,1.01,1.99,.03,e.shutterG)):(Eo(e,s,p-.98,p-.56,1.01,1.99,0,e.shutterG),Eo(e,s,p+.56,p+.98,1.01,1.99,0,e.shutterG))):!l&&m<.8&&(ys(e,s,p,.5,1.45,1.95),ua(e,s,p,.5,1.45,1.95,.1)),f&&t()<.85){const r=t()<.5;mi(o.p,o.q)||(ys(e,s,p,.8,3.55,4.75),r?(Eo(e,s,p-.98,p-.56,3.56,4.74,0,e.shutterG),Eo(e,s,p+.56,p+.98,3.56,4.74,0,e.shutterG)):(Eo(e,s,p-.41,p-.01,3.56,4.74,.03,e.timber),Eo(e,s,p+.01,p+.41,3.56,4.74,.03,e.timber)))}t()<.3&&pi(e,s,p+.9,.3)}n>3&&t()<.6&&pc(e,s,n-.25,o.H)}function N3(e,o,t,s,n){e.stucco.obox(o,t,1,0,.6,.48,s,s+n),e.painted.obox(o,t,1,0,.7,.58,s+n,s+n+.06);for(const a of[-1,1])e.painted.obox(o+a*.24,t,1,0,.1,.4,s+n+.06,s+n+.3);e.terra.obox(o,t,1,0,.8,.66,s+n+.3,s+n+.36),e.roof.obox(o,t,1,0,.74,.6,s+n+.36,s+n+.44)}function V3(e,o,t,s){ys(e,o,t,.85,s+.1,s+2.15),o(e.painted,t-.85,t+.85,0,.55,s-.1,s),o(e.ironB,t-.85,t+.85,.5,.54,s+.92,s+.96);for(let n=t-.82;n<=t+.83;n+=.11)o(e.ironB,n-.007,n+.007,.515,.53,s,s+.93);o(e.ironB,t-.86,t-.84,0,.54,s+.92,s+.96),o(e.ironB,t+.84,t+.86,0,.54,s+.92,s+.96)}function U3(e,o,t,s,n,a){o(e.ironB,t-.015,t+.015,0,.26,s+.33,s+.36),o(e.ironB,t-.04,t+.04,0,.02,s+.2,s+.42),o(e.lantern,t-.07,t+.07,.17,.31,s,s+.28),o(e.ironB,t-.095,t+.095,.145,.335,s+.28,s+.33),o(e.ironB,t-.05,t+.05,.19,.29,s+.33,s+.38),o(e.ironB,t-.08,t+.08,.16,.32,s-.04,s);const c=a.p[0]+a.d[0]*t+a.n[0]*.24,l=a.p[1]+a.d[1]*t+a.n[1]*.24;n.push({x:c,y:s+.14,z:l,hanging:!1})}function H3(e,o,t,s,n,a){const{at:c,y:l}=$1.lamp,f=l-.12,u=l+.27,p=os(o),m=(b,M,P)=>[o.p[0]+o.d[0]*(c+b)+o.n[0]*M,P,o.p[1]+o.d[1]*(c+b)+o.n[1]*M],[h,,r]=m(0,a,f);p(e.ironB,c-.05,c+.05,0,.025,f-.32,f-.035),p(e.ironB,c-.014,c+.014,.022,a+.012,f-.109,f-.085);const d=[[.018,-.29],[a-.16,-.2],[a-.04,-.13],[a,-.16],[a-.025,-.22],[a-.076,-.2],[a-.056,-.17]].map(([b,M])=>new c0(...m(0,b,f+M)));Ke.push(new w1(new P1(d),24,.011,6,!1)),Ke.push(Ho([[.016,0],[.025,.015],[.025,.057],[.044,.079]],h,f-.104,r));const i=new Bt,g=(b,M)=>[m(-b,a-b,M),m(b,a-b,M),m(b,a+b,M),m(-b,a+b,M)],w=g(.079,f),x=g(.142,u),v=g(.167,u+.03),S=g(.063,u+.164);for(let b=0;b<4;b++){const M=(b+1)%4;i.quad(w[b],w[M],x[M],x[b]),e.ironB.quad(v[b],v[M],S[M],S[b]);const P=new Zi(new c0(...w[b]),new c0(...x[b]));Ke.push(new w1(P,1,.012,6,!1))}for(const[b,M,P]of[[.092,f-.026,f],[.17,u,u+.03],[.066,u+.164,u+.195]])p(e.ironB,c-b,c+b,a-b,a+b,M,P);Ke.push(Ho([[.035,0],[.034,.01],[.013,.026],[0,.04]],h,u+.195,r));const z=new Yt(i.build(),It({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:Fo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));z.name="elena-corner-frost",z.receiveShadow=!0;const y=new Yt(Ho([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],h,f,r,12),s.ceramicWhite);y.name="elena-corner-unlit-globe",t.add(z,y),n.push({x:h,y:f+.11,z:r,hanging:!1})}function O3(e,o,t,s){const n=os(o),a=o.len;if(a<1.4)return;const c=Math.max(1,Math.floor((a-.6)/2.5)),l=a/c,f=o.H>4.5;for(let u=0;u<c;u++){const p=l*(u+.5),m=t();if(m<.42?(ys(e,n,p,.95,.85,1.95),t()<.6&&(Eo(e,n,p-.46,p-.01,.86,1.94,.008),Eo(e,n,p+.01,p+.46,.86,1.94,.008)),ua(e,n,p,.95,.85,1.95,.26),t()<.5&&pi(e,n,p+.85,.32)):m<.62?L3(e,n,p,t()<.5?1:1.4,t):m<.78&&(ys(e,n,p,.6,1.25,1.85),ua(e,n,p,.6,1.25,1.85,.12)),o.kind==="pool"&&m<.78&&t()<.6&&_3(e,o,p-Math.min(1,l*.42),p+Math.min(1,l*.42),2.45,1.15),f&&o.kind==="pool"&&t()<.5)W3(e,o,p,3.3,Math.min(1.9,l*.8));else if(f){const h=t();if(h<.55){ys(e,n,p,.9,3.55,4.85);const r=wr(t)*1.3+.15,d=wr(t)*1.3+.15;gr(e,o,p-.58,.46,3.55,4.85,Math.PI-r,1),gr(e,o,p+.58,.46,3.55,4.85,d,1)}else h<.75?V3(e,n,p,3.3):h<.85&&(ys(e,n,p,.9,3.55,4.85),Eo(e,n,p-.46,p-.01,3.56,4.84,.06),Eo(e,n,p+.01,p+.46,3.56,4.84,.06))}u%3===1&&t()<.7&&U3(e,n,Math.min(a-.3,p+l*.5),2.25,s,o)}a>3&&t()<.75&&pc(e,n,.25,o.H),a>7&&t()<.5&&pc(e,n,a-.25,o.H)}function wr(e){return e()}function $3(e,o){const t=os(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function Xn(e,o,t=1){const n=Math.max(.7,Math.min(2.2,t)),a=(.55+n)*.4,c=o.H-.06,l=(d,i)=>[o.p[0]+o.d[0]*d+o.n[0]*i,o.p[1]+o.d[1]*d+o.n[1]*i],f=l(-.05,.55),u=l(o.len+.05,.55),p=l(o.len+.05,-n),m=l(-.05,-n),h=Math.hypot(.55+n,a);e.roof.quadUV([f[0],c,f[1]],[u[0],c,u[1]],[p[0],c+a,p[1]],[m[0],c+a,m[1]],[0,0],[o.len+.1,0],[o.len+.1,h],[0,h]),e.soffit.quad([u[0],c-.05,u[1]],[f[0],c-.05,f[1]],[m[0],c+a-.05,m[1]],[p[0],c+a-.05,p[1]]),e.soffit.quad([f[0],c-.05,f[1]],[u[0],c-.05,u[1]],[p[0],c+a-.05,p[1]],[m[0],c+a-.05,m[1]]);const r=os(o);for(let d=.18;d<o.len-.1;d+=.5)r(e.timberDark,d-.04,d+.04,0,.55-.12,c-.13,c-.05);r(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,c-.12,c-.02),r(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,c-.025,c+.06);{const[d,i]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let g=.1;g<0;g+=.21){const w=new Io(.036,.04,.05,12,1,!1);w.rotateX(Math.PI/2),w.rotateY(Math.atan2(o.n[0],o.n[1])),w.translate(d+o.d[0]*g-o.n[0]*.028,c+.018,i+o.d[1]*g-o.n[1]*.028),zn.push(w)}}r(e.stucco,-.05,o.len+.05,-n-.14,-n+.02,o.H-.1,c+a),r(e.terra,-.06,o.len+.06,-n-.12,-n+.1,c+a-.02,c+a+.07),r(e.terra,-.06,o.len+.06,-n-.08,-n+.06,c+a+.07,c+a+.12);for(const d of[-.05,o.len+.05]){const i=l(d,.55),g=l(d,-n);e.stucco.quad([i[0],c-.05,i[1]],[g[0],c-.05,g[1]],[g[0],c+a-.03,g[1]],[i[0],c-.03,i[1]]),e.stucco.quad([i[0],c-.03,i[1]],[g[0],c+a-.03,g[1]],[g[0],c-.05,g[1]],[i[0],c-.05,i[1]])}}function Vs(e,o,t,s,n,a,c,l){const f=new qs;f.moveTo(-t,s),f.lineTo(-a,s),f.lineTo(-a,c),f.absarc(0,c,a,Math.PI,0,!0),f.lineTo(a,s),f.lineTo(t,s),f.lineTo(t,n),f.lineTo(-t,n),f.lineTo(-t,s);const u=new Ys(f,{depth:l,bevelEnabled:!1,curveSegments:28}),[p,m]=n0(e,o,0),h=new Ye().makeBasis(new c0(e.az,0,-e.ax),new c0(0,1,0),new c0(e.ax,0,e.az));return h.setPosition(p,0,m),u.applyMatrix4(h),u}function Ft(e,o,t,s,n,a,c,l){const[f,u]=n0(o,(t+s)/2,(n+a)/2);e.obox(f,u,o.ax,o.az,s-t,a-n,c,l)}function Y3(e){const o=new Bt,t=new mo;t.name="architecture";const s=new Bt,n={stucco:new Bt,painted:new Bt,glass:new Bt,timber:new Bt,timberDark:new Bt,ironG:new Bt,ironB:new Bt,terra:new Bt,eaveClay:new Bt,roof:new Bt,lantern:new Bt,ceramic:new Bt,rubber:new Bt,soffit:new Bt,pane:new Bt,awning:new Bt,shutterG:new Bt,coir:new Bt,hose:new Bt},a=[],c=[],l=[],f=[],u=Jt(Ge.origin,Ge.along),p=[];Ke=[],zn=[],Z1=[];const m=R3();for(const U of _2)m.push([go(U)]);const h=Y1.filter(U=>!U.passage||U.passage==="Calle Elena covered walkway").map(U=>[go(U.ring),...U.holes.map(go)]);let r=[];try{r=qc.difference(qc.union(h[0],...h.slice(1)),...m)}catch(U){console.warn("pilot: clipping failed",U),r=h.map(X=>X)}const d=(U,X)=>{for(const Z of Y1)if(_e(U,X,Z.ring)){const t0=Us(Z.id)/4294967296;return Z.floors>=2?5.75+t0*.5:Z.floors===1?3.15+t0*.3:2.6}return 5.9};for(const U of r){const X=U[0];if(Math.abs(fo(X))<1.5)continue;let Z=0,t0=0;for(const y0 of X)Z+=y0[0],t0+=y0[1];Z/=X.length,t0/=X.length;let p0=d(Z,t0);if(!_e(Z,t0,X)){const y0=X[0],g0=X[1];p0=d((y0[0]+g0[0])/2+.01,(y0[1]+g0[1])/2+.01)}n.stucco.seed=Us(String(Z.toFixed(1)))%997/997;const Y=gt(Us(Z.toFixed(1)+"/"+t0.toFixed(1)))()<.62,f0=U.map((y0,g0)=>{const M0=y0.slice(0,-1),k0=fo(M0);return(g0===0?k0>0:k0<0)?M0:M0.slice().reverse()});for(const y0 of f0)for(let g0=0;g0<y0.length;g0++){const M0=y0[g0],k0=y0[(g0+1)%y0.length],$0=k0[0]-M0[0],L0=k0[1]-M0[1],rt=Math.hypot($0,L0);if(rt<.05)continue;const st=[$0/rt,L0/rt],N0=[st[1],-st[0]],[tt,wt]=Pt(Ue,(M0[0]+k0[0])/2,(M0[1]+k0[1])/2),xt=tt>-2&&tt<32&&Math.abs(wt)<12?s:n.stucco,Vt=mi(M0,k0);Vt?j3(n,{p:M0,d:st,n:N0,len:rt,H:p0},Vt==="loggia"):xt.quad([k0[0],-.02,k0[1]],[M0[0],-.02,M0[1]],[M0[0],p0,M0[1]],[k0[0],p0,k0[1]],0,-.02);const kt=(M0[0]+k0[0])/2+N0[0]*.5,Y0=(M0[1]+k0[1])/2+N0[1]*.5;if(W2(kt,Y0))continue;let ot="back";for(const J of Co)Bs(J,kt,Y0).d<J.front+.6&&(ot="lane");kt>Zt.x0&&kt<Zt.x1&&Y0>Zt.z0&&Y0<Zt.z1&&(ot="pool");{const J=Y0>68?rc:cc,S0=J[0]-kt,G0=J[1]-Y0,K0=Math.hypot(S0,G0);ot==="back"&&K0<30&&(S0*N0[0]+G0*N0[1])/K0>.55&&rt>2.5&&(ot="pool")}const vt=xo(ro[0],kt,Y0,.6)||xo(ro[1],kt,Y0,.8)||xo(ro[3],kt,Y0,.8);vt&&(ot="back");const dt=p2(kt,Y0)?Xo([...Object.values(n).map(J=>J.idx),Ke,zn,c,Z1]):void 0,zt={p:M0,q:k0,d:st,n:N0,len:rt,H:p0,kind:ot};let qt=.2;{const J=(M0[0]+k0[0])/2,S0=(M0[1]+k0[1])/2;for(;qt<8&&_e(J-N0[0]*qt,S0-N0[1]*qt,X);)qt+=.2}if(ot==="back"&&!vt&&y0===f0[0]&&rt>2.4){const J=(M0[0]+k0[0])/2+N0[0]*1.6,S0=(M0[1]+k0[1])/2+N0[1]*1.6;let K0=J>n1.x0-12&&J<n1.x1+12&&S0>n1.z0-12&&S0<n1.z1+12&&!vr(r,J,S0);for(const et of ro)xo(et,J,S0,.6)&&(K0=!1);K0&&F3(n,zt,gt(Us("b"+M0[0].toFixed(2)+","+M0[1].toFixed(2))))}if(ot==="lane"||ot==="pool"){const J=gt(Us(M0[0].toFixed(2)+","+M0[1].toFixed(2)));O3(n,zt,J,c),J()<.35&&rt>2&&l.push({p:M0,q:k0,n:N0,top:Math.min(p0,3.2)})}g0<0||y0!==f0[0]||(Y||ot==="lane"||ot==="pool"?rt>.8&&Xn(n,zt,qt/2-.05):Vt==="loggia"?B3(n,zt):rt>.3&&$3(n,zt)),dt==null||dt()}if(Y&&Math.abs(fo(X))>28&&_e(Z,t0,X)){const y0=gt(Us("ch"+Z.toFixed(1))),g0=Z+(y0()-.5)*1.5,M0=t0+(y0()-.5)*1.5;_e(g0,M0,X)&&N3(n,g0,M0,p0-.1,1.7+y0()*.5)}try{n.painted.horizontal(f0[0],p0,!0,void 0,f0.slice(1))}catch{}}const i=Mt,g=6.15,w=yo;n.painted.horizontal(be(i,0,w,-Ct-.26,Ct+.26),bs,!1),Ft(n.stucco,i,0,w,-Ct-.3,Ct+.3,bs,g);const{risers:x,rampLength:v,rampAcross:S}=Je.level,z=(U,X,Z,t0)=>{const p0=be(i,U,X,Z,t0);for(let Y=0;Y<4;Y++){const[f0,y0]=p0[Y],[g0,M0]=p0[(Y+1)%4];n.terra.quad([f0,0,y0],[f0,yt,y0],[g0,yt,M0],[g0,0,M0])}n.terra.horizontal(p0,0,!1)};z(x[2]+.04,w,-Ct,S[0]),z(Je.level.rampLength,w,S[0],Ct),z(Ie.a0,Ie.a1,-Ie.hw,Ie.hw);const y=yt/x.length;for(let U=0;U<2;U++){const X=x[U];Ft(n.painted,i,X,x[U+1],-Ct,S[0],0,(U+1)*y-.03),Ft(n.terra,i,X+.04,x[U+1],-Ct,S[0],(U+1)*y-.03,(U+1)*y),Ft(n.painted,i,X,X+.04,-Ct,S[0],(U+1)*y-.03,(U+1)*y+.004)}Ft(n.painted,i,x[2],x[2]+.04,-Ct,S[0],0,yt+.004);{const U=S[0],X=Ct,Z=n0(i,0,U),t0=n0(i,0,X),p0=n0(i,v,U),Y=n0(i,v,X);n.rubber.quad([Z[0],.005,Z[1]],[t0[0],.005,t0[1]],[Y[0],yt,Y[1]],[p0[0],yt,p0[1]]),n.painted.quad([Z[0],0,Z[1]],[p0[0],0,p0[1]],[p0[0],yt,p0[1]],[Z[0],.005,Z[1]])}const b=[];b.push(Vs(i,-.3,Ct+.3,0,g,Ct-.05,1.72,.3)),b.push(Vs(i,w-.3,Ct+.3,yt-.01,g,1.15,yt+1.42,.32));for(const[U,X]of[[w-.36,w-.3],[w+.02,w+.08]])for(const Z of[-1,1]){const t0=Z<0?-Ct:1.15,p0=Z<0?-1.15:Ct;Ft(n.painted,i,U,X,t0,p0,yt+1.37,yt+1.45),n.painted.horizontal(be(i,U,X,t0,p0),yt+1.37,!1)}for(const U of[-1,1])Ft(n.painted,i,w-.36,w+.08,U*1.15-.04,U*1.15+.04,yt+1.37,yt+1.45);for(const U of[-1,1])Ft(n.painted,i,-.36,-.28,U*(Ct-.05),U*(Ct+.3),1.67,1.75);const M=Ie;Ft(n.stucco,i,M.a0,M.a1+.3,-M.hw-.3,-M.hw,0,3.4);const P=(U,X,Z,t0,p0,Y,f0)=>{const y0=p0>0?Math.min(Z,M.a1-.205):Z;Ft(U,i,X,y0,M.hw-p0,M.hw-t0,Y,f0),Y>0&&U.horizontal(be(i,X,y0,M.hw-p0,M.hw-t0),Y,!1)},A=.165;P(n.stucco,M.a0,M.a1+.3,-.3,-A,0,3.4);let q=M.a0;for(const[U,X,Z,t0]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const p0=U-X,Y=U+X;P(n.stucco,q,p0,-A,0,0,3.4),P(n.terra,p0,Y,-A,0,0,yt+.04);const f0=new qs;f0.moveTo(-X,Z),f0.quadraticCurveTo(0,Z+2*t0,X,Z),f0.lineTo(X,3.4),f0.lineTo(-X,3.4),f0.closePath();const y0=new Ys(f0,{depth:A,bevelEnabled:!1,curveSegments:16}),[g0,M0]=n0(i,U,M.hw);y0.applyMatrix4(new Ye().makeBasis(new c0(i.ax,0,i.az),new c0(0,1,0),new c0(i.cx,0,i.cz)).setPosition(g0,0,M0)),b.push(y0);for(let k0=0;k0<8;k0++){const $0=1.38+.084*k0;P(n.ceramic,U-.04,U+.04,-A,-A+.012,$0,$0+.081)}q=Y}P(n.painted,11.4,12.16,0,.07,2.52,2.63),P(n.painted,11.36,12.17,0,.1,2.63,2.68),P(n.stucco,q,12.33,-A,0,0,3.4),P(n.stucco,12.71,M.a1+.3,-A,0,0,3.4),P(n.stucco,12.33,12.71,-A,0,0,.82),P(n.stucco,12.33,12.71,-A,0,2.46,3.4),P(n.timberDark,12.33,12.71,-A,-.12,.82,2.46),ua(n,P,12.52,.38,.85,2.43,.095,!0);const G=Qn.opening/2+Qn.pierWidth/2,E=.075,I=G-Qn.pierWidth/2,T=(I+E)/2,R=yt+2,C=R-yt-.06,D=C/2,_=M.a1;for(const U of[-G,0,G]){const X=U===0?E:Qn.pierWidth/2;Ft(n.painted,i,_-.13,_+.13,U-X,U+X,yt,R),Ft(n.painted,i,_-.17,_+.17,U-X-.04,U+X+.04,R-.055,R)}const j=(U,X,Z,t0,p0,Y)=>{const f0=y0=>{const g0=Math.abs(y0),M0=g0<t0?g0/t0:1+(g0-t0)/(Z-t0);return p0+Y*(.74-.26*Math.cos(M0*Math.PI))};for(const y0 of[!1,!0]){const g0=new qs,M0=y0?.36:.28;g0.moveTo(-Z,y0?f0(-Z)-.044:p0);for(let rt=1;rt<=24;rt++){const st=Z*(rt/12-1);g0.lineTo(st,y0?f0(st)-.044:p0)}for(let rt=24;rt>=0;rt--){const st=Z*(rt/12-1);g0.lineTo(st,f0(st)-(y0?0:.044))}g0.closePath();const k0=new Ys(g0,{depth:M0,bevelEnabled:!1}),[$0,L0]=n0(i,U-M0/2,X);k0.applyMatrix4(new Ye().makeBasis(new c0(-i.cx,0,-i.cz),new c0(0,1,0),new c0(i.ax,0,i.az)).setPosition($0,0,L0)),b.push(k0)}};j(_,0,M.hw,T,R,.16);for(const U of[-1,1]){const X=U*T,Z=(I-E)/2,t0=X-.0425,p0=X+.0425,Y=R+.014;Ft(n.ironB,i,_-.151,_-.138,t0,p0,Y,Y+.08),n.ironB.horizontal(be(i,_-.151,_-.138,t0,p0),Y,!1);const f0=(M0,k0,$0,L0)=>Ft(n.ironB,i,_-k0,_+k0,X+M0-k0,X+M0+k0,yt+$0,yt+L0);for(const M0 of[-1,1]){f0(M0*(Z-.02),.019,.05,C);const k0=M0*(Z-.02)*.63;f0(k0,.011,.05,D-.042),f0(k0,.011,D+.042,C);const[$0,L0]=n0(i,_,X+k0),rt=new Qs(.045,.01,6,16);rt.rotateY(Math.atan2(-i.cz,i.cx)).translate($0,yt+D,L0),Ke.push(rt),f0(M0*(Z-.02)*.31,.009,.05,C);for(const st of[-1,1]){const N0=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([tt,wt])=>{const[xt,Vt]=n0(i,_,X+M0*tt);return new c0(xt,yt+D+st*wt,Vt)});Ke.push(new w1(new P1(N0),14,.007,5,!1))}}f0(0,.01,.05,C);const y0=X+U*(Z-.02),g0=X-U*(Z-.055);Ft(n.ironB,i,_-.041,_+.029,g0-.05,g0+.05,yt+D-.15,yt+D+.025);for(const M0 of[.17,C-.405]){Ft(n.ironB,i,_-.031,_+.031,y0-.049,y0+.049,yt+M0,yt+M0+.045);const[k0,$0]=n0(i,_-.028,y0);Ke.push(Ho([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],k0,yt+M0-.02,$0,10))}for(const M0 of[.05,C-.045])Ft(n.ironB,i,_-.034,_+.034,X-Z,X+Z,yt+M0,yt+M0+.045)}const W=$e,F=yt+2.25;for(const U of[-1,1]){const X=(p0,Y,f0,y0,g0,M0,k0)=>Ft(p0,i,Y,f0,U>0?y0:-g0,U>0?g0:-y0,M0,k0);X(n.stucco,W.a0,W.a1+.3,W.hw,W.hw+.3,0,F),X(n.painted,W.a0,W.a1+.3,W.hw-.04,W.hw+.34,F,F+.07),X(n.painted,W.a0+.3,W.a1-.3,W.path,W.path+.1,yt,yt+.16);const Z=n0(i,U>0?W.a0+.4:W.a1-.4,U*W.hw),t0=n0(i,U>0?W.a1-.4:W.a0+.4,U*W.hw);l.push({p:Z,q:t0,n:[-i.cx*U,-i.cz*U],top:F+.05});for(let p0=W.a0+.6;p0<W.a1-.4;p0+=.6){const[Y,f0]=n0(i,p0,U*(W.path+W.hw)/2+U*.05);f.push({x:Y,z:f0,nx:i.cx*U,nz:i.cz*U,width:W.hw-W.path-.12,lane:"garden",s:p0})}}for(const U of[-1,1]){const X=(p0,Y,f0,y0,g0,M0,k0)=>Ft(p0,i,Y,f0,U>0?y0:-g0,U>0?g0:-y0,M0,k0);X(n.stucco,M.a0,M.a1+.3,M.hw,M.hw+.3,3.4,6.14),X(n.painted,M.a0,M.a1+.32,M.hw-.025,M.hw+.32,6.14,6.22),X(n.stucco,M.a1+.1,M.a1+.3,M.hw+.3,W.hw,0,6.14),X(n.painted,M.a1+.08,M.a1+.32,M.hw+.32,W.hw,6.14,6.22),X(n.stucco,W.a0,W.a1+.3,W.hw,W.hw+.3,F+.07,6.14),X(n.painted,W.a0,W.a1+.3,W.hw-.025,W.hw+.32,6.14,6.22);const Z=M.a1-(U>0?.98:1.38),t0=U>0?3.63:3.82;X(n.timberDark,Z-.44,Z+.44,M.hw-.055,M.hw,t0,5.25);for(let p0=0;p0<2;p0++){const Y=Z-.395+.405*p0;X(n.shutterG,Y,Y+.385,M.hw-.071,M.hw-.055,t0+.04,5.21)}X(n.terra,Z-.5,Z+.5,M.hw-.2,M.hw,t0-.065,t0),n.painted.horizontal(be(i,Z-.5,Z+.5,U*M.hw,U*(M.hw-.2)),t0-.065,!1);for(let p0=-4;p0<=4;p0++)X(n.ironB,Z+p0*.11-.009,Z+p0*.11+.009,M.hw-.168,M.hw-.15,t0,t0+.88);X(n.ironB,Z-.46,Z+.46,M.hw-.18,M.hw-.14,t0+.88,t0+.915);for(const p0 of[Z-.46,Z+.44])X(n.ironB,p0,p0+.02,M.hw-.14,M.hw,t0+.88,t0+.915)}{const Z=(t0,p0,Y,f0,y0,g0)=>Ft(t0,i,27.85-f0,27.85+f0,-.52+p0,-.52+Y,y0,g0);for(const t0 of[-1,1]){const p0=t0*.575;Z(n.painted,Math.min(.99*t0,1.54*t0),Math.max(.99*t0,1.54*t0),.14,0,2.56);for(let Y=-3;Y<=3;Y++){const f0=p0+Y*.135;Z(n.ironB,f0-.013,f0+.013,.017,.04,2.3)}for(const Y of[.04,2.26])Z(n.ironB,p0-.415,p0+.415,.021,Y,Y+.04);if(t0<0)for(let Y=0;Y<6;Y++){const f0=p0-.405+Y*.135;Ft(n.timber,i,27.85+.028,27.85+.075,-.52+f0,-.52+f0+.133,0,2.3)}}Z(n.painted,-.16,.16,.14,0,2.3),Z(n.painted,-.99,.99,.14,2.3,2.56),j(27.85,-.52,1.27,.575,2.56,.16),Ft(n.painted,i,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Ft(n.stucco,i,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const O=Y1.find(U=>U.id==="6265201UF1366N_part2");if(O){const[U,X]=[...O.ring].sort((st,N0)=>Pt(i,...st)[0]-Pt(i,...N0)[0]).slice(0,2).sort((st,N0)=>Pt(i,...st)[1]-Pt(i,...N0)[1]),Z=X[0]-U[0],t0=X[1]-U[1],p0=Math.hypot(Z,t0),Y=p0/2,f0=Jt([(U[0]+X[0])/2,(U[1]+X[1])/2],[t0,-Z]),y0=(st,N0,tt,wt,xt,Vt,kt)=>Ft(st,f0,N0,tt,wt,xt,Vt,kt),g0=2.17,M0=1.08,k0=4.22,$0=5.7,L0=6.06,rt=2.2;b.push(Vs(f0,0,Y,0,k0,M0,g0,.32)),y0(n.stucco,.32,rt,-Y,Y,g0+M0,L0),n.soffit.horizontal(be(f0,.32,rt,-M0,M0),g0+M0,!1),y0(n.painted,0,.32,-Y,Y,$0,L0),y0(n.painted,-.035,.32,-.083,.083,k0,$0),y0(n.painted,-.055,0,-Y,Y,$0,$0+.07),y0(n.painted,-.052,0,-Y,Y,k0-.1,k0),y0(n.ironB,-.065,0,-.054,.054,3.55,3.92),y0(n.ironB,-.265,-.065,-.02,.02,3.83,3.87),y0(n.pane,-.342,-.158,-.092,.092,3.51,3.83),y0(n.ironB,-.38,-.12,-.13,.13,3.83,3.89),y0(n.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const st of[-.092,.092])y0(n.ironB,-.353,-.329,st-.012,st+.012,3.51,3.83);for(const st of[-1,1]){const N0=(tt,wt,xt,Vt,kt,Y0,ot)=>y0(tt,wt,xt,st>0?Vt:-kt,st>0?kt:-Vt,Y0,ot);N0(n.stucco,.32,rt,M0,Y,0,g0+M0),N0(n.painted,0,.32,Y-.16,Y,k0,$0),N0(n.timberDark,.12,.32,.083,Y-.16,k0,$0);for(let tt=0;tt<3;tt++){const wt=(Y-.3)/3,xt=.12+tt*wt;if(tt===2){N0(n.timberDark,.065,.12,xt,xt+wt-.035,k0+.06,$0-.065);for(let Vt=0;Vt<18;Vt++){const kt=k0+.092+.074*Vt;N0(n.timber,.043,.065,xt+.023,xt+wt-.058,kt,kt+.042)}}else N0(n.glass,.1,.12,xt,xt+wt-.035,k0+.06,$0-.065);tt<2&&N0(n.timberDark,.085,.1,xt,xt+wt-.035,k0+.67,k0+.703)}}for(const st of[-1,1]){const N0=st<0?-Y+.16:.083,tt=st<0?-.083:Y-.16;y0(n.painted,-.075,.12,N0,tt,k0,k0+.045),n.painted.horizontal(be(f0,-.075,0,N0,tt),k0,!1)}for(let st=0;st<16;st++){const[N0,tt]=n0(f0,-.589,(st-7.5)*p0/16),wt=new Qs(.074,.012,5,9,Math.PI);wt.rotateY(Math.atan2(-f0.cz,f0.cx)).translate(N0,L0-.081,tt),zn.push(wt)}Xn(n,{p:X,d:[-f0.cx,-f0.cz],n:[-f0.ax,-f0.az],len:p0,H:L0},1.7)}Ft(n.painted,i,W.a1-.032,W.a1+.232,-1.7,W.hw,F,F+.055),z(W.a0,W.a1+.3,-1.7,W.hw),Ft(n.painted,i,W.a1,W.a1+.2,-1.7,W.hw,yt,F),l.push({p:n0(i,M.a0+.2,M.hw),q:n0(i,M.a1-.2,M.hw),n:[-i.cx,-i.cz],top:3.4}),l.push({p:n0(i,M.a1-.2,-M.hw),q:n0(i,M.a0+.2,-M.hw),n:[i.cx,i.cz],top:3.4});const V=[],N=[],H=new Bt,Q=new Bt,h0=(U,X,Z,t0)=>{const[p0,Y]=n0(i,U,X),f0=new c0(-Math.sign(X)*i.cx,0,-Math.sign(X)*i.cz),y0=new Ls().setFromUnitVectors(new c0(0,1,0),f0),g0=Ho([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);V.push(g0.applyQuaternion(y0).translate(p0,yt+Z,Y)),V.push(new O1(t0,14,10).translate(p0+.045*f0.x,yt+Z,Y+.045*f0.z))};for(const{side:U,along:X,width:Z,height:t0,bays:p0}of Vn){const Y=(L0,rt,st,N0,tt,wt,xt)=>Ft(L0,i,rt,st,U*Ct-Math.max(U*N0,U*tt),U*Ct-Math.min(U*N0,U*tt),yt+wt,yt+xt),f0=X-Z/2,y0=X+Z/2,g0=6.55,M0=dn/2,k0=p0[0]-M0,$0=p0[1]+M0;for(const[L0,rt]of[[0,k0],[p0[0]+M0,f0-.1],[y0+.1,p0[1]-M0],[$0,g0-.44],[g0+.44,w]])Y(n.painted,L0,rt,-M1-.06,0,-yt,2.65);Y(H,k0,$0,-.025,.016,-.04,Jo),Y(n.painted,f0-.1,y0+.1,-.3,0,t0+.08,2.65),n.painted.horizontal(be(i,f0-.1,y0+.1,U*Ct,U*(Ct+.27)),yt+t0+.08,!1),Y(n.terra,f0-.1,y0+.1,-.26,-.025,0,Jo);for(const L0 of p0){const rt=L0-M0,st=L0+M0,N0=M1,tt=Jo;Y(n.terra,rt,st,-N0-.04,-.025,0,tt);const wt=new qs;wt.moveTo(-M0,2.1),wt.quadraticCurveTo(0,2.32,M0,2.1),wt.lineTo(M0,2.65),wt.lineTo(-M0,2.65),wt.closePath();const xt=new Ys(wt,{depth:N0+.05,bevelEnabled:!1,curveSegments:18}),[Vt,kt]=n0(i,L0,U*Ct+Math.min(U,0)*(N0+.05));xt.applyMatrix4(new Ye().makeBasis(new c0(i.ax,0,i.az),new c0(0,1,0),new c0(i.cx,0,i.cz)).setPosition(Vt,yt,kt));const Y0=new Yt(xt,e.painted);Y0.castShadow=Y0.receiveShadow=!0,t.add(Y0);const ot=U>0&&L0===p0[1],vt=ot?n.timberDark:n.timber,mt=(dt,zt,qt,J,S0,G0,K0)=>Y(dt,L0+zt,L0+qt,J-N0,S0-N0,tt+G0,tt+K0);mt(n.timberDark,-M0,M0,-.07,-.015,0,2.14),mt(n.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const dt of[-1,1])mt(n.timberDark,dt*.438-.023,dt*.438+.023,-.016,.036,0,2.045),mt(vt,dt*.373-.036,dt*.373+.036,.007,.026,.02,1.98);for(const dt of[.02,.82,1.9])mt(vt,-.34,.34,.007,.026,dt,dt+.08);for(let dt=0;dt<6;dt++){const zt=-.33+dt*.11,qt=vt.seed;for(const[J,S0]of[[.1,.82],[.9,1.9]])ot&&(vt.seed=-(S0-J)),mt(vt,zt,zt+.106,.008,.017,J,S0);vt.seed=qt}mt(n.glass,-.117,.117,.017,.02,1.23,1.49);for(const dt of[-.11,0,.11]){const[zt,qt]=n0(i,L0+dt,U*(Ct+N0-.034));N.push(new Io(.011,.011,.36,10).translate(zt,yt+tt+1.36,qt));for(const K0 of[1.19,1.53]){const[et,_t]=n0(i,L0+dt,U*(Ct+N0-.023));Ke.push(new O1(.017,10,6).translate(et,yt+tt+K0,_t))}const[J,S0]=n0(i,L0,U*(Ct+N0-.051)),G0=new Ls().setFromUnitVectors(new c0(0,1,0),new c0(i.ax,0,i.az));N.push(new Io(.01,.01,.36,10).applyQuaternion(G0).translate(J,yt+tt+1.36+dt,S0))}if(h0(L0-.32,U*(Ct+N0-.025),tt+.86,.03),ot)Y(n.terra,L0-.307,L0+.307,-.82,-.203,tt,tt+.004);else{Y(n.painted,L0-.37,L0+.37,-.82,-.14,tt,tt+.004);const dt=(zt,qt)=>{const J=U*(Ct+qt);Q.horizontal(be(i,zt-.035,zt+.035,J-.035,J+.035),yt+tt+.006,!0,(S0,G0)=>{const[K0,et]=Pt(i,S0,G0);return[.5-U*(K0-zt)/.07,.5+U*(et-J)/.07]})};for(let zt=0;zt<10;zt++)dt(L0+(zt-4.5)*.073,.18);for(const zt of[-1,1])for(let qt=1;qt<=8;qt++)dt(L0+zt*.3285,.18+qt*.073)}Y(n.coir,L0-.29,L0+.29,-.81,-.22,tt+.004,tt+.019),Y(n.painted,rt,rt+.022,-.46,-.38,1.16,1.25)}Y(n.timberDark,f0-.1,y0+.1,-.25,-.19,Jo,t0+.08);for(const L0 of[f0-.1,y0])Y(n.timberDark,L0,L0+.1,-.19,-.135,Jo,t0),Y(n.timber,L0+.016,L0+.084,-.135,-.128,Jo,t0);Y(n.timberDark,f0-.1,y0+.1,-.19,-.135,t0,t0+.08),Y(n.timber,f0-.084,y0+.084,-.135,-.128,t0,t0+.064);for(const L0 of[f0,X]){const rt=L0+Z/2;Y(n.timberDark,L0+.004,rt-.004,-.19,-.16,Jo+.004,t0);for(const[st,N0]of[[.12,.79],[.9,t0-.1]]){const tt=(xt,Vt)=>{const kt=L0+.06+xt,Y0=rt-.06-xt,ot=st+xt,vt=N0-xt,mt=(zt,qt)=>{const[J,S0]=n0(i,zt,U*(Ct+Vt));return[J,yt+qt,S0]},dt=[mt(kt,ot),mt(Y0,ot),mt(Y0,vt),mt(kt,vt)];return U===1?dt.reverse():dt};let wt=tt(0,.16);for(const[xt,Vt]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const kt=tt(xt,Vt);for(let Y0=0;Y0<4;++Y0){const ot=(Y0+1)%4;(xt===.028||xt===.037?n.timber:n.timberDark).quad(wt[Y0],wt[ot],kt[ot],kt[Y0])}wt=kt}n.timber.quad(wt[0],wt[1],wt[2],wt[3],L0,st)}}for(const L0 of[-.042,.042])for(const rt of[.24,.85,1.81]){const[st,N0]=n0(i,X+L0,U*(Ct+.154));V.push(Ho([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],st,yt+rt-.03,N0,10))}h0(X+U*(Z/2-.042),U*(Ct+.16),.85,.021),Y(n.painted,g0-.44,g0+.44,-.3,0,0,.97),Y(n.painted,g0-.44,g0+.44,-.3,0,2.08,2.65),n.painted.horizontal(be(i,g0-.44,g0+.44,U*Ct,U*(Ct+.17)),yt+2.08,!1),Y(n.terra,g0-.46,g0+.46,-.25,.065,.96,1),n.terra.horizontal(be(i,g0-.46,g0+.46,U*Ct,U*(Ct-.065)),yt+.96,!1),Y(n.timberDark,g0-.44,g0+.44,-.25,-.17,1,2.08),Eo(n,Y,g0-.44,g0,1,2.08,-.16,n.timberDark),Eo(n,Y,g0,g0+.44,1,2.08,-.16,n.timberDark),Y(n.ironB,5.6,5.88,.001,.004,.196,.426);for(const L0 of[5.575,5.876])Y(n.painted,L0,L0+.029,0,.019,.17,.45);for(const L0 of[.17,.422])Y(n.painted,5.604,5.876,0,.019,L0,L0+.028);for(let L0=0;L0<10;L0++){const rt=.198+.0224*L0;Y(n.painted,5.604,5.876,.004,.014,rt,rt+.019)}}const b0=new Yt(nn(N),e.ironGreen);b0.name="elena-door-grilles",b0.castShadow=b0.receiveShadow=!0,t.add(b0);const m0=new Yt(nn(V),e.brass);m0.name="elena-brass-knobs",t.add(m0);const q0=Je.signs[0],[B0,F0]=n0(i,Math.min(q0.along,v-q0.width/2-.05),Ct);p.push({x:B0,z:F0,y:yt+q0.up,nx:-i.cx,nz:-i.cz,text:q0.text.join(" "),w:q0.width});const ct=Je.hatch;Ft(n.painted,i,ct.along-ct.width/2,ct.along+ct.width/2,Ct-.025,Ct,ct.up-ct.height/2,ct.up+ct.height/2);const w0=new Bt;Xa(n,i,Je.lantern.along,bs,w0);const[nt,lt]=n0(i,Je.lantern.along,0),E0=new Yt(Ho([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],nt,bs-.386,lt,16),e.ceramicWhite);E0.name="elena-unlit-globe",t.add(E0);{const U=n0(i,-.3,Ct+.3),X=n0(i,-.3,-Ct-.3),Z=X[0]-U[0],t0=X[1]-U[1],p0=Math.hypot(Z,t0),Y=[Z/p0,t0/p0];Xn(n,{p:U,d:Y,n:[Y[1],-Y[0]],len:p0,H:g})}{const U=Qe.gateway,X=U.opening[1],Z=U.thickness/2,t0=new qs;t0.moveTo(-X-.16,0),t0.lineTo(-X,0),t0.lineTo(-X,U.archSpring),t0.absellipse(0,U.archSpring,X,U.archCrown-U.archSpring,Math.PI,0,!0,0),t0.lineTo(X,0),t0.lineTo(X+.16,0),t0.lineTo(X+.16,U.top-.13),t0.quadraticCurveTo(0,U.top+.13,-X-.16,U.top-.13);const p0=new Ys(t0,{depth:U.thickness,bevelEnabled:!1,curveSegments:24});p0.rotateY(Math.atan2(Fe.ax,Fe.az));const[Y,f0]=n0(Fe,-Z,0);p0.translate(Y,0,f0),b.push(p0);const y0=new qs,g0=U.top-.13;y0.moveTo(-.98,g0-.02),y0.quadraticCurveTo(0,g0+.27,.98,g0-.02),y0.lineTo(.98,g0+.065),y0.quadraticCurveTo(0,g0+.355,-.98,g0+.065);const M0=new Ys(y0,{depth:.42,bevelEnabled:!1,curveSegments:24}),[k0,$0]=n0(Fe,-.21,0);M0.rotateY(Math.atan2(Fe.ax,Fe.az)).translate(k0,0,$0),b.push(M0);for(const[Y0,ot,vt]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const mt=vt/2;Ft(n.ironB,Fe,Y0-mt,Y0+mt,ot-mt,ot+mt,0,.004),Ft(n.rubber,Fe,Y0-mt+.011,Y0+mt-.011,ot-mt+.011,ot+mt-.011,.004,.007),Ft(n.ironB,Fe,Y0-.016,Y0+.016,ot-.04,ot+.04,.007,.009)}for(const Y0 of U.points){const ot=Pt(Fe,Y0[0],Y0[1])[1],vt=Math.sign(ot),mt=(et,_t,ke,ve,ae,Gt,Ut)=>Ft(et,Fe,_t,ke,Math.min(ve*vt,ae*vt),Math.max(ve*vt,ae*vt),Gt,Ut);mt(n.stucco,-Z,Z,X+.15,Math.abs(ot),0,U.height),mt(n.painted,-Z-.025,Z+.025,X+.14,Math.abs(ot),1.99,2.06);for(let et=0;et<=8;et++){const _t=-.9+.091*et,ke=et===0||et===8?.018:.009;mt(n.ironG,_t-ke,_t+ke,X-.044,X-.016,.045,1.99)}for(const et of[.045,.26,1.01,1.78,1.96])mt(n.ironG,-.92,-.15,X-.05,X,et,et+.032);for(const et of[.23,1.54])mt(n.ironB,-.22,-.1,X-.06,X+.04,et,et+.07);const dt=vt>0?1.36:1.15;mt(n.painted,.13,8.75,dt,dt+.18,0,vt>0?2.78:1.88),mt(n.painted,.13,8.75,dt-.025,dt+.205,1.87,1.94);const zt=vt>0?2.55:1.02,qt=vt>0?1.62:1.07;mt(n.timberDark,zt,zt+qt,dt-.03,dt,.62,2.02);for(let et=0;et<28;et++)mt(n.timber,zt,zt+qt,dt-.045,dt-.03,.63+et*.049,.67+et*.049);mt(n.painted,zt-.065,zt+qt+.065,dt-.22,dt,.51,.6),mt(n.terra,zt-.08,zt+qt+.08,dt-.24,dt,.6,.635);for(let et=0;et<=12;et++){const _t=zt+qt*et/12;mt(n.ironG,_t-.011,_t+.011,dt-.212,dt-.19,.63,2.07)}for(const et of[.7,1.46,2.04]){mt(n.ironG,zt,zt+qt,dt-.22,dt-.18,et,et+.028);for(const _t of[zt,zt+qt])mt(n.ironG,_t-.012,_t+.012,dt-.2,dt,et,et+.028)}for(const et of[1.3,2.2,4.7,5.6,6.5,7.4])mt(n.painted,et-.4,et+.4,.79,dt,0,.31),mt(n.coir,et-.36,et+.36,.84,dt-.05,.31,.32);const[J,S0]=n0(Fe,.16,vt*1.01),[G0,K0]=n0(Fe,.16,vt*2.38);l.push({p:[J,S0],q:[G0,K0],n:[-Fe.ax,-Fe.az],top:2.42,base:1.65})}const L0=K1.walls.find(Y0=>Y0.id==="elena-north-corner-patio-wall");for(let Y0=0;Y0<2;Y0++){const ot=L0.points[Y0],vt=L0.points[Y0+1],mt=Math.hypot(vt[0]-ot[0],vt[1]-ot[1]),dt=[(vt[0]-ot[0])/mt,(vt[1]-ot[1])/mt],zt=[dt[1],-dt[0]],qt={p:ot,d:dt,n:zt,H:L0.height},J=os(qt);J(n.stucco,Y0===1?.012:-.12,mt,-L0.thickness,0,0,L0.height),J(n.painted,-.14,mt+.14,-L0.thickness-.03,.04,L0.height,L0.height+.065);const S0=(G0,K0=0)=>[ot[0]+G0*dt[0]+K0*zt[0],ot[1]+G0*dt[1]+K0*zt[1]];if(Y0)H3(n,qt,t,e,c,$1.lamp.out+L0.thickness/2);else{const{centre:G0,y:K0,tileW:et,words:_t,gap:ke}=$1.sign,[ve,ae]=S0(G0-.04);p.push({x:ve,z:ae,y:K0,nx:zt[0],nz:zt[1],text:_t.join(" "),w:_t.join("").length*et+2*ke});const Gt=L0.doors[0],Ut=Math.hypot(Gt.at[0]-ot[0],Gt.at[1]-ot[1]);for(let ie=0;ie<10;ie++){const we=Ut+Gt.width*(ie/10-.5);J(n.timberDark,we,we+Gt.width/10-.003,0,.046,0,Gt.height)}J(n.ironB,Ut-.07,Ut-.035,.04,.1,1.07,1.14)}for(const G0 of $1.climbers.filter(K0=>K0.segment===Y0))l.push({p:S0(G0.from),q:S0(G0.to),n:zt,top:G0.base+G0.height-.17,base:G0.base,stemAt:Y0===0?.36:void 0})}const rt=Ge.doorWidth/2;Ft(n.painted,u,-2.5/2,Ge.wallWidth/2,-.09,.09,0,Ge.wallHeight+Ge.rise);const st=n.painted.seed,N0=n.terra.seed;n.painted.seed=n.terra.seed=-1;for(const Y0 of Ge.steps){Ft(n.painted,u,-Y0.width/2,Y0.width/2,Y0.front,Y0.back,0,Y0.top-.02),Ft(n.painted,u,-Y0.width/2+.001,Y0.width/2-.001,Y0.front+.002,Y0.back-.001,Y0.top-.02,Y0.top-.003);for(let ot=0;ot<6;ot++){const vt=Y0.width*(ot/6-.5);Ft(n.terra,u,vt,vt+Y0.width/6-.004,Y0.front,Y0.back-.004,Y0.top-.02,Y0.top)}}n.painted.seed=st,n.terra.seed=N0;{const{height:Y0,ring:ot}=Ge.bed,[vt,mt]=Ge.steps,[dt,zt]=Pt(u,ot[0][0],ot[0][1]),[qt,J]=Pt(u,...n0(Ht,0,.92)),S0=mt.width/2,G0=vt.width/2+.14,K0=-.18/2,et=(Gt,Ut)=>n0(u,Gt,Ut),_t=[et(S0,K0),et(S0,mt.back),et(S0,vt.back),et(G0-.003,vt.back),et(G0-.003,J-.003),et(qt,J-.003),et(qt,K0)],ke=(Gt,Ut,ie)=>n.painted.quad([Ut[0],ie,Ut[1]],[Gt[0],ie,Gt[1]],[Gt[0],Y0,Gt[1]],[Ut[0],Y0,Ut[1]]);ke(_t[1],_t[2],mt.top-.02);for(let Gt=2;Gt<_t.length-1;Gt++)ke(_t[Gt],_t[Gt+1],Gt===2?vt.top-.02:-.012);const ve=Y0-.06,ae=[et(G0+.035,zt+.105),et(G0+.035,vt.back+.035),et(dt+.014,vt.back+.035),et(dt+.014,K0-.11),et(qt-.06,K0-.11),et(qt-.06,zt+.105)];n.painted.horizontal(_t,Y0,!0,void 0,[ae]);for(let Gt=0;Gt<ae.length;Gt++)ke(ae[Gt],ae[(Gt+1)%ae.length],ve);n.coir.horizontal(ae,ve)}{const{ring:Y0,height:ot}=Ge.eastPlanter,[,,[vt],[,mt],[dt]]=Y0.map(([Gt,Ut])=>Pt(u,Gt,Ut)),[zt,qt,J]=Ge.steps,S0=-qt.width/2,G0=-.18/2,K0=(Gt,Ut)=>n0(u,Gt,Ut),et=dt+.12,_t=[K0(S0,G0),K0(S0,J.front),K0(S0,qt.back-.004),K0(S0,zt.back),K0(-zt.width/2,zt.back),K0(vt,zt.back),K0(vt,mt+.03),K0(vt-.009,mt+.009),K0(vt-.03,mt),K0(et,mt),K0(et,-1.119),K0(dt-.018,-1.119),K0(dt-.018,G0),K0(-2.5/2,G0)],ke=(Gt,Ut,ie)=>{for(let we=0;we<ie;we++){const[Me,He]=Gt[we],[Se,vo]=Gt[(we+1)%Gt.length],Le=Ut[we]??-.012;Le>=ot||n.painted.quad([Me,Le,He],[Se,Le,vo],[Se,ot,vo],[Me,ot,He])}};ke(_t,[J.top,qt.top-.02,qt.top,zt.top-.02],_t.length-1);const ve=[K0(dt+.1,mt+.12),K0(vt,mt+.12),K0(vt,G0-.09),K0(dt+.1,G0-.09)];n.painted.horizontal(_t,ot,!0,void 0,[ve]);const ae=ot-.065;ke(ve,ve.map(()=>ae),ve.length),n.coir.horizontal(ve,ae)}{const Y0=Ge.rise,ot=Y0+Ge.doorHeight,vt=rt-.054,mt=vt-.077,dt=n.timberDark,zt=dt.seed,qt=(Gt,Ut,ie)=>{const[we,Me]=n0(u,Gt,Ut);return[we,ie,Me]},J=[[Y0+.009,Y0+.124],[Y0+.67,Y0+.819],[ot-.168,ot-.079]];Ft(dt,u,-rt,rt,-.098,-.086,Y0,ot);for(const[Gt,Ut]of[[J[0][1],J[1][0]],[J[1][1],J[2][0]]]){const ie=Ut-Gt,we=yt+Jo+.1;dt.seed=-ie;for(let Me=0;Me<4;Me++){const He=mt*(Me*.5-1),Se=He+mt*.5,vo=(L,B)=>[Me%2?.106-L:L,we+(Me<2?B:ie-B)],Le=(L,B,K,e0,$,a0)=>dt.quadUV(qt(L,B,Gt),qt(L,B,Ut),qt(e0,$,Ut),qt(e0,$,Gt),vo(K,0),vo(K,ie),vo(a0,ie),vo(a0,0));Le(He,-.098,0,He+.005,-.108,.003),Le(He+.005,-.108,.003,Se-.005,-.108,.103),Le(Se-.005,-.108,.103,Se,-.098,.106)}}dt.seed=zt;for(const Gt of[-1,1]){const Ut=(ie,we,Me,He)=>Ft(dt,u,Gt>0?ie:-we,Gt>0?we:-ie,Me,-.097,Y0,He);Ut(mt,vt,-.13,ot-.079),Ut(vt+.009,rt,-.125,ot-.046),Ut(vt+.017,vt+.032,-.142,ot-.061)}Ft(dt,u,-rt,rt,-.125,-.097,ot-.046,ot),Ft(dt,u,-vt-.032,vt+.032,-.142,-.097,ot-.061,ot-.046),dt.horizontal(be(u,-vt-.032,vt+.032,-.142,-.098),ot-.061,!1);for(const[Gt,Ut]of J){const ie=(we,Me,He,Se)=>dt.quadUV(qt(-mt,Me,we),qt(-mt,Se,He),qt(mt,Se,He),qt(mt,Me,we),[we,0],[He,0],[He,2*mt],[we,2*mt]);ie(Gt,-.098,Gt,-.124),ie(Gt,-.124,Gt+.007,-.13),ie(Gt+.007,-.13,Ut-.007,-.13),ie(Ut-.007,-.13,Ut,-.124),ie(Ut,-.124,Ut,-.098)}const S0=-vt+.041,G0=Y0+.81;Ft(n.ironB,u,S0-.017,S0+.017,-.141,-.128,G0-.126,G0+.058),Ft(n.ironB,u,S0-.009,S0+.009,-.18,-.139,G0-.009,G0+.009),Ft(n.ironB,u,S0-.012,S0+.079,-.184,-.17,G0-.009,G0+.009);const[K0,et]=n0(u,S0+.049,-.129),_t=new c0(-u.cx,0,-u.cz),ke=new Ls().setFromUnitVectors(new c0(0,1,0),_t),ve=Ho([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Ke.push(ve.applyQuaternion(ke).translate(K0,G0-.091,et));for(const Gt of[-rt-Ge.frame.width,rt])Ft(n.painted,u,Gt,Gt+Ge.frame.width,-.15,.1,0,2.36);Ft(n.painted,u,-rt,rt,-.15,.1,ot,2.36),n.painted.horizontal(be(u,-rt,rt,-.15,-.125),ot,!1);const ae=(Gt,Ut,ie,we,Me)=>{const He=vo=>{const Le=Gt*(vo/8-1),L=.0275*(1+Math.cos(Math.PI*Le/Gt)),B=(K,e0)=>{const[$,a0]=n0(u,Le,K);return[$,e0+L,a0]};return[B(Ut-.06,we),B(-Ut,we),B(-Ut,ie),B(Ut-.06,ie)]};let Se=He(0);n.painted.quad(Se[0],Se[1],Se[2],Se[3]);for(let vo=1;vo<=16;vo++){const Le=He(vo);for(let L=Me?0:1;L<4;L++){const B=(L+1)%4;n.painted.quad(Se[L],Le[L],Le[B],Se[B])}Se=Le}n.painted.quad(Se[3],Se[2],Se[1],Se[0])};ae(Ge.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),ae(Ge.frame.copingHalfWidth,.205,2.34,2.395,!0)}const tt=K1.walls.find(Y0=>Y0.id==="cervantes-north-garden-wall-west"),[wt,xt]=tt.points,Vt=Jt(xt,[wt[0]-xt[0],wt[1]-xt[1]]),kt=Math.hypot(wt[0]-xt[0],wt[1]-xt[1]);Ft(n.painted,Vt,0,kt,-.11,.11,0,tt.height+Qt),Ft(n.painted,Vt,0,kt,-.14,.14,tt.height+Qt,tt.height+Qt+.065);for(const Y0 of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])l.push({p:n0(Vt,Y0,-.13),q:n0(Vt,Y0+2.12,-.13),n:[-Vt.cx,-Vt.cz],top:2.75,base:1.25});for(const Y0 of[-.535,-.175])Ft(n.ironB,Ht,-1.015,-.665,Y0-.175,Y0+.175,0,.004),Ft(o,Ht,-1.004,-.676,Y0-.164,Y0+.164,.004,.006);lo.forEach((Y0,ot)=>{const vt=Qt*(ot+1)/lo.length,[mt,dt,zt,qt]=be(Ht,Y0,lo[ot+1]??no,.02,.78),J=(S0,G0,K0=0)=>n.painted.quad([S0[0],K0,S0[1]],[G0[0],K0,G0[1]],[G0[0],vt,G0[1]],[S0[0],vt,S0[1]],0,K0);J(dt,mt),J(qt,zt),J(mt,qt,Qt*ot/lo.length),ot===lo.length-1&&J(zt,dt),Ft(o,Ht,Y0-.016,Y0+.095,.01,.78,vt-.043,vt+.004)})}T3(n,e,t,p,l);const x0=Re,ht=6.05;Ft(n.stucco,x0,Wo,io,-me-.3,-me,0,ht),Ft(n.stucco,x0,Wo,io,me,me+.3,0,ht),Ft(n.painted,x0,Wo,io,-me,me,Uo,Uo+.25),Ft(n.stucco,x0,Wo,io,-me-.3,me+.3,ht-.2,ht),n.soffit.horizontal(be(x0,Wo,io,-me,me),Uo,!1),b.push(Vs(x0,Wo-.3,me+.3,0,ht,me-.1,Qt+1.48,.3)),b.push(Vs(x0,io-.3,me+.3,0,ht,1.1,Qt+1.73,.3));{const[U,X]=n0(x0,3.4,0);Xa(n,x0,3.4,Uo),a.push({x:U,y:Uo-.39,z:X}),c.push({x:U,y:Uo-.39,z:X,hanging:!0});const Z=n0(x0,Wo-.3,-me-.3),t0=n0(x0,Wo-.3,me+.3),p0=t0[0]-Z[0],Y=t0[1]-Z[1],f0=Math.hypot(p0,Y),y0=[p0/f0,Y/f0];Xn(n,{p:Z,d:y0,n:[-x0.ax,-x0.az],len:f0,H:ht});const g0=n0(x0,1.68,me-.01);p.push({x:g0[0],y:Qt+1.74,z:g0[1],nx:-x0.cx,nz:-x0.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const M0 of[-1,1]){const k0=($0,L0,rt,st,N0,tt,wt)=>Ft($0,x0,L0,rt,M0*me-Math.max(M0*st,M0*N0),M0*me-Math.min(M0*st,M0*N0),Qt+tt,Qt+wt);k0(n.painted,Wo,7.1,0,.045,0,.14),k0(n.timberDark,2.24,3.96,0,.084,0,2.3),k0(n.painted,2.18,4.02,0,.26,0,.095),k0(n.terra,2.23,3.97,.08,.24,.095,.11);for(const $0 of[2.33,3.11]){k0(n.timber,$0,$0+.76,.084,.11,.11,2.22);for(const[L0,rt]of[[.2,.86],[.97,2.13]])k0(n.timberDark,$0+.08,$0+.68,.11,.132,L0,rt),k0(n.timber,$0+.11,$0+.65,.132,.145,L0+.035,rt-.035)}for(const $0 of[3.02,3.16])k0(n.ironB,$0,$0+.034,.11,.19,.92,.98);k0(n.timberDark,5.13,5.91,0,.035,1,2.08);for(let $0=0;$0<18;$0++)k0(n.timber,5.16,5.88,.035,.056,1.04+.055*$0,1.08+.055*$0);k0(n.terra,5.08,5.96,0,.13,.96,1)}}{const U=Co.find($0=>$0.id==="miguel-inner"),X=U.pts[U.pts.length-2],Z=U.pts[U.pts.length-1],t0=Jt(X,[Z[0]-X[0],Z[1]-X[1]]),p0=Math.hypot(Z[0]-X[0],Z[1]-X[1]);b.push(Vs(t0,p0-.6,2.6,0,3.6,.85,Qt+2,.35));for(const $0 of[-1,1]){const L0=(N0,tt,wt,xt,Vt,kt,Y0)=>Ft(N0,Te,tt,wt,$0>0?xt:-Vt,$0>0?Vt:-xt,Qt+kt,Qt+Y0);L0(n.painted,-.36,So-.94,1.27,1.55,0,3.4),L0(n.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const N0 of[1.14,1.85]){for(const[tt,wt]of[[.12,.84],[.95,2.15]])L0(n.timber,N0,N0+.65,1.18,1.2,tt,wt);L0(n.ironB,N0+.53,N0+.58,1.13,1.19,.89,.95)}L0(n.painted,1.03,2.63,1.03,1.265,0,.08);const rt=n0(Te,So-1,$0*.54),st=n0(Te,So-1,$0*1.7);l.push({p:rt,q:st,n:[-Te.ax,-Te.az],top:3.28,base:2.48})}n.soffit.horizontal(be(Te,-.35,So,-1.27,1.27),Uo,!1),Ft(n.painted,Te,-.35,So,-1.4,1.4,Uo,Uo+.24);for(const $0 of[2.55,7.35])Xa(n,Te,$0,Uo);for(const $0 of[-1,1]){const L0=1.27*$0,rt=Math.min(L0,L0-$0*.05),st=Math.max(L0,L0-$0*.05);Ft(n.timberDark,Te,6.35,7.26,rt,st,Qt,Qt+2.14);for(let N0=0;N0<3;N0++)Ft(n.timber,Te,6.43,7.18,rt-.02,st+.02,Qt+.16+N0*.63,Qt+.71+N0*.63)}b.push(Vs(Te,So-1.18,1.55,0,4,1.05,Qt+1.68,.24));const Y=n0(t0,p0-.6,2.6),f0=n0(t0,p0-.6,-2.6),y0=f0[0]-Y[0],g0=f0[1]-Y[1],M0=Math.hypot(y0,g0),k0=[y0/M0,g0/M0];Xn(n,{p:Y,d:k0,n:[k0[1],-k0[0]],len:M0,H:3.6})}const X0=(U,X)=>{const[Z,t0]=Pt(Ht,U,X);return Z>-.95&&Z<4.3&&t0<0},W0=(U,X)=>vr(r,U,X),Q0=(U,X)=>xo(ro[1],U,X,.35)||xo(ro[2],U,X,.35)||xo(ro[3],U,X,.35)||xo(ro[0],U,X,.1);for(const U of Co){let X=0;for(let Z=0;Z+1<U.pts.length;Z++){const t0=U.pts[Z],p0=U.pts[Z+1],Y=Math.hypot(p0[0]-t0[0],p0[1]-t0[1]),f0=[(p0[0]-t0[0])/Y,(p0[1]-t0[1])/Y];for(const y0 of[-1,1]){const g0=[-f0[1]*y0,f0[0]*y0],M0=.3;let k0=null,$0=null;const L0=st=>{if(k0===null)return;const N0=k0,tt=st,wt=t0[0]+f0[0]*((N0+tt)/2)+g0[0]*(U.hw+.06),xt=t0[1]+f0[1]*((N0+tt)/2)+g0[1]*(U.hw+.06),Vt=Jr(wt,xt);if(U.id==="cervantes"&&y0>0&&(Z===2||Z===1&&N0>Y-1.3)){k0=null;return}if(U.id==="cervantes"&&Z===1&&y0<0&&Math.abs(tt-12.6)<.01&&N0<11.28){const kt=(G0,K0,et)=>[t0[0]+f0[0]*G0+g0[0]*K0,et,t0[1]+f0[1]*G0+g0[1]*K0],Y0=[[N0,.75,.87,Vt+.2],[11.28,.75,.87,Vt+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([G0,K0,et,_t])=>[kt(G0,K0,0),kt(G0,et,0),kt(G0,K0,_t),kt(G0,et,_t)]),[ot,vt,mt,dt]=Y0[0];n.painted.quad(vt,ot,mt,dt);for(let G0=1;G0<Y0.length;G0++){const[K0,et,_t,ke]=Y0[G0-1],[ve,ae,Gt,Ut]=Y0[G0];n.painted.quad(K0,ve,Gt,_t),n.painted.quad(ae,et,ke,Ut),n.painted.quad(ke,_t,Gt,Ut)}const[zt,qt,J,S0]=Y0[Y0.length-1];n.painted.quad(zt,qt,S0,J),k0=null;return}if(U.id==="cervantes"&&Z===2){const kt=(ot,vt,mt)=>[t0[0]+f0[0]*ot+g0[0]*vt,mt,t0[1]+f0[1]*ot+g0[1]*vt],Y0=[N0,...N0<no&&tt>no?[no]:[],tt];for(let ot=1;ot<Y0.length;ot++){const vt=Y0[ot-1],mt=Y0[ot],dt=.18+Qt*Math.min(1,vt/no),zt=.18+Qt*Math.min(1,mt/no),qt=y0>0?.75:.87,J=1.62-qt;n.painted.quad(kt(vt,qt,dt),kt(vt,J,dt),kt(mt,J,zt),kt(mt,qt,zt)),n.painted.quad(kt(vt,qt,0),kt(vt,qt,dt),kt(mt,qt,zt),kt(mt,qt,0)),n.painted.quad(kt(mt,J,0),kt(mt,J,zt),kt(vt,J,dt),kt(vt,J,0))}k0=null;return}n.painted.obox(wt,xt,f0[0],f0[1],tt-N0,.12,0,Vt+.2),k0=null},rt=st=>{if($0===null)return;const N0=$0,tt=st;if(tt-N0>.5){const wt=U.front+.13,xt=t0[0]+f0[0]*((N0+tt)/2)+g0[0]*wt,Vt=t0[1]+f0[1]*((N0+tt)/2)+g0[1]*wt,kt=Z===2&&y0<0&&Math.abs(N0-4.2)<.01&&tt===Y,Y0=U.id==="cervantes"&&(kt||Qa(xt,Vt))?Xo([n.stucco.idx,n.painted.idx]):void 0,ot=1.85;n.stucco.obox(xt,Vt,f0[0],f0[1],tt-N0,.26,-.02,ot),n.painted.obox(xt,Vt,f0[0],f0[1],tt-N0+.02,.32,ot,ot+.06),n.painted.obox(xt,Vt,f0[0],f0[1],tt-N0,.2,ot+.06,ot+.12),Y0==null||Y0();const vt=[t0[0]+f0[0]*N0+g0[0]*U.front,t0[1]+f0[1]*N0+g0[1]*U.front],mt=[t0[0]+f0[0]*tt+g0[0]*U.front,t0[1]+f0[1]*tt+g0[1]*U.front];l.push({p:vt,q:mt,n:[-g0[0],-g0[1]],top:ot+.1})}$0=null};for(let st=0;st<Y;st+=M0){const N0=st+M0/2,tt=t0[0]+f0[0]*N0+g0[0]*(U.hw+.06),wt=t0[1]+f0[1]*N0+g0[1]*(U.hw+.06);let xt=!W0(tt,wt)&&!Q0(tt,wt);for(const _t of Co)_t!==U&&Bs(_t,tt,wt).d<_t.hw+.1&&(xt=!1);for(const _t of ro)xo(_t,tt,wt,.05)&&(xt=!1);tt>Zt.x0&&tt<Zt.x1&&wt>Zt.z0&&wt<Zt.z1&&(xt=!1);const Vt=U.id==="pool-link"||U.id==="elena-north"&&N0<Yr+8.8,kt=U.id==="cervantes"&&y0>0&&Math.abs(Pt(u,tt,wt)[0])<.72,Y0=U===Zr||U===aa&&(X+N0>27.4||X+N0<(y0>0?18.6:10)),ot=U.id==="cervantes"&&y0<0&&X0(tt,wt);(kt||Vt||Y0||ot)&&(xt=!1);const vt=U.id==="cervantes"&&Qa(tt,wt);xt&&!vt&&k0===null&&(k0=st),(!xt||vt)&&L0(st);const mt=t0[0]+f0[0]*N0+g0[0]*(U.front+.15),dt=t0[1]+f0[1]*N0+g0[1]*(U.front+.15);let zt=!W0(mt,dt)&&!Q0(mt,dt)&&!uc(mt,dt,.3);for(const _t of Co)_t!==U&&Bs(_t,mt,dt).d<_t.front+.05&&(zt=!1);Math.hypot(mt+145.08,dt-52.69)<3.3&&(zt=!1),(Y0||ot||Vt||U.id==="elena-north"&&y0>0&&N0>33||U.id==="cervantes"&&y0>0&&X+N0>12.5)&&(zt=!1),zt&&$0===null&&($0=st),zt||rt(st);const qt=(U.hw+.15+U.front)/2,J=t0[0]+f0[0]*N0+g0[0]*qt,S0=t0[1]+f0[1]*N0+g0[1]*qt,[G0,K0]=Pt(Ht,J,S0);!(G0>-.8&&G0<4.2&&K0<-.7&&K0>-3)&&xt&&!W0(J,S0)&&!uc(J,S0,.1)&&Math.round(N0/M0)%2===0&&f.push({x:J,z:S0,nx:g0[0],nz:g0[1],width:U.front-U.hw-.2,lane:U.id,s:X+N0})}L0(Y),rt(Y)}X+=Y}}n.painted.obox((Zt.x0+Zt.x1)/2,Zt.z1+.1,1,0,Zt.x1-Zt.x0,.2,0,.5),I3(n),k5(n),A5(t,e);const j0=(U,X,Z=!0,t0="")=>{if(!U.vertexCount)return;const p0=new Yt(U.build(),X);p0.castShadow=Z,p0.receiveShadow=!0,p0.name=t0,t.add(p0)};j0(H,It({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),j0(w0,It({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:Fo},surface:`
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
  vec2 centre = axis*(${Je.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),j0(s,ni(),!0,"eva-whitewash"),j0(n.stucco,e.stucco,!0,"stucco"),j0(n.painted,e.painted,!0,"painted"),j0(n.glass,e.glass,!1,"glass"),j0(n.timber,e.timber,!0,"timber"),j0(n.timberDark,e.timberDark,!0,"timberDark"),j0(n.ironG,e.ironGreen,!0,"ironG"),j0(n.ironB,e.ironBlack,!0,"ironB"),j0(n.terra,e.terracotta,!0,"terra"),j0(n.eaveClay,e.pot,!0,"eave-course"),j0(n.roof,e.roof,!0,"roof"),j0(n.soffit,e.painted,!1,"soffit"),j0(n.lantern,e.lanternPane,!1,"lantern"),j0(n.pane,e.lanternPane,!1,"lantern-panes");{const U=new O1(.032,12,8);for(const X of a){const Z=new Yt(U,e.bulb);Z.position.set(X.x,X.y,X.z),Z.scale.set(1,1.35,1),t.add(Z)}}if(Ke.length){const U=new Yt(nn(Ke),e.ironBlack);U.castShadow=!0,U.receiveShadow=!0,U.name="lantern-iron",t.add(U)}if(zn.length){const U=new Yt(nn(zn),e.terracotta);U.castShadow=!0,U.receiveShadow=!0,U.name="tile-mouths",t.add(U)}j0(o,e.junctionStone,!0,"elena-inserts"),j0(Q,C3(),!1,"elena-lion-border"),j0(n.ceramic,e.ceramicBlue,!1,"ceramic"),j0(n.awning,e.awning,!0,"awnings"),j0(n.shutterG,e.timberGreen,!0,"shutters-green"),j0(n.coir,e.coir,!1,"doormats"),j0(n.hose,e.hose,!0,"hose"),j0(n.rubber,e.rubber,!1,"rubber");for(const[U,X]of b.entries()){const Z=new Yt(X,U<2?e.painted:e.stucco);Z.castShadow=!0,Z.receiveShadow=!0,t.add(Z)}{const[U,X]=n0(Mt,yo/2,0),[Z,t0]=n0(Re,io/2,0),p0=f0=>Math.min(Math.hypot(f0[0]-U,f0[1]-X),Math.hypot(f0[0]-Z,f0[1]-t0)),Y=Z1.slice().sort((f0,y0)=>p0(f0)-p0(y0)).slice(0,24);Nt.uStains.value.forEach((f0,y0)=>Y[y0]?f0.set(Y[y0][0],Y[y0][1],Y[y0][2],Y[y0][3]):f0.set(0,0,0,0))}return{group:t,masses:r,lanterns:c,climbers:l,beds:f,signs:p,bulbs:a}}function X3(){return{stucco:er(),stuccoWarm:er(new Dt(1,.97,.92),"stuccoWarm"),painted:$l(),glass:Jl(),timber:_1(new Dt(.3,.15,.07),"timber"),timberDark:_1(new Dt(.16,.085,.045),"timberDark"),timberBench:_1(new Dt(.11,.07,.045),"timberBench"),ironGreen:lc(new Dt(.035,.085,.055),"ironGreen"),ironBlack:lc(new Dt(.018,.018,.02),"ironBlack"),terracotta:Xl(),rubber:Zl(),roof:Kl(),leaves:ja("leaves",.72),bracts:ja("bracts",.6),fronds:ja("fronds",.5),bark:ra(),palmBark:ra(new Dt(.24,.19,.13),"palmbark"),pot:t5(),ceramicBlue:ia(null,new Dt(.55,.62,.78),"ceramicBlue"),ceramicWhite:ia(null,new Dt(.8,.8,.76),"ceramicWhite"),coping:e5(),steel:n5(),poolTile:c5(),awning:Ql(),lantern:or(7),lanternPane:r5(),bulb:or(55),foliageCore:s5(),brass:o5(),lawnLime:It({key:"elena-rim",surface:`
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
}`}),junctionStone:It({key:"elena-aggregate",surface:ei+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${Ht.ox},${Ht.oz});
  vec2 axis = vec2(${Ht.ax},${Ht.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${lo[0]} : (course < 2.5 ? ${lo[1]} : ${lo[2]});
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
}`}),lawn:It({key:"elena-turf",uniforms:{uPoolPlan:{value:$r()}},surface:`
${Or}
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
}`}),cushion:pn(new Dt(.72,.68,.6),"cushion"),lounger:pn(new Dt(.75,.74,.72),"loungerframe"),lifeRing:pn(new Dt(.75,.12,.06),"lifering"),lifeRingWhite:pn(new Dt(.8,.8,.78),"liferingw"),soil:pn(new Dt(.12,.08,.05),"soil"),timberGreen:_1(new Dt(.035,.11,.06),"timberGreen"),coir:i5(),hose:pn(new Dt(.03,.22,.06),"hose"),soilMound:l5()}}function Z3(e,o,t){const{water:s,id:n}=o,a=new Bt,c=new Bt,l=new Bt;l.horizontal(s,Cl);const f=s.map(([p,m],h)=>{const[r,d]=s[(h+s.length-1)%s.length],[i,g]=s[(h+1)%s.length],w=Math.hypot(g-d,i-r);return(x,v)=>[p+(g-d)*x/w,v,m-(i-r)*x/w]});let u=0;for(let p=0;p<s.length;p++){const m=(p+1)%s.length,h=f[p],r=f[m],d=u+Math.hypot(s[p][0]-s[m][0],s[p][1]-s[m][1]);c.quadUV(h(0,-.4),r(0,-.4),r(0,0),h(0,0),[u,-.4],[d,-.4],[d,0],[u,0]);const i=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let g=1;g<i.length;g++){const w=i[g-1],x=i[g];a.quadUV(h(...w),r(...w),r(...x),h(...x),[u,0],[d,0],[d,.03],[u,.03])}u=d}for(const[p,m,h]of[[c,t.poolTile,"mosaic"],[a,t.coping,"coping"],[l,a5(o),"water"]]){const r=new Yt(p.build(),m);r.name=n+"-"+h,r.receiveShadow=!0,r.castShadow=h==="coping",e.add(r)}}function K3(e,o){const t=new mo;t.name="pool-gardens";const s=[];for(const h of o)Z3(t,h,e);const n=[],a=(h,r=.022)=>{const d=new P1(h.map(i=>new c0(...i)));n.push(new w1(d,h.length*7,r,10,!1))},c=(h,r)=>{n.push(new Io(.055,.07,.028,16).translate(h,.014,r))};function l(h,r,d){const[i,g]=d,w=r[0]-h[0],x=r[1]-h[1],v=Math.hypot(w,x);for(const S of[-1,1]){const[z,y]=S<0?h:r,b=i+w*S/2,M=g+x*S/2;c(z,y),a([[z,0,y],[z,.59,y],[(z+b)/2,.79,(y+M)/2],[b,.56,M],[b,-.96,M]]),s.push({x:z,z:y,r:.09})}for(const S of[-.12,-.44,-.76])n.push(new Ko(v,.028,.1).rotateY(-Math.atan2(x,w)).translate(i,S,g))}for(const h of o)for(const r of h.ladders??[])l(...r);for(const{steps:h}of o){if(!h)continue;const{start:[r,d],forward:[i,g]}=h;for(const w of[-.35,.35]){const x=(S,z)=>[r+S*i-w*g,z,d+S*g+w*i],v=x(-.35,0);c(v[0],v[2]),a([v,x(-.35,.68),x(-.21,.86),x(.12,.8),x(.95,.39),x(1.11,.21),x(1.11,-.74)]),s.push({x:v[0],z:v[2],r:.08})}}for(const[h,r]of o.flatMap(d=>d.showers??[]))c(h,r),a([[h,0,r],[h,1.8,r],[h-.03,1.99,r],[h-.19,2.13,r],[h-.33,2.13,r],[h-.36,2.09,r]],.024),n.push(new Io(.031,.068,.046,20).translate(h-.36,2.07,r)),n.push(new Io(.027,.03,.07,16).rotateZ(Math.PI/2).translate(h-.041,1.04,r)),s.push({x:h,z:r,r:.07});const f=[],u=[];for(const[h,r]of o.flatMap(d=>d.covers??[]))f.push(new Io(.14,.14,.008,48).translate(h,.004,r)),u.push(new Io(.012,.012,.003,12).translate(h+.08,.009,r));for(const[h,r]of o.flatMap(d=>d.drains??[])){const d=new Bt;d.box(h-.19,0,r-.19,h+.19,.006,r+.19),f.push(d.build()),u.push(new Io(.15,.15,.006,48).translate(h,.009,r));for(const i of[.054,.079,.104,.129])n.push(new Qs(i,.004,6,48).rotateX(Math.PI/2).translate(h,.013,r));for(let i=0;i<4;i++)n.push(new Ko(.27,.005,.008).rotateY(i*Math.PI/4).translate(h,.014,r));n.push(new Io(.042,.042,.01,24).translate(h,.015,r))}for(const[h,r]of[[f,e.coping],[u,e.ironBlack]]){if(!h.length)continue;const d=new Yt(nn(h),r);d.receiveShadow=!0,t.add(d)}const p=[],m=[];for(const{centre:h,rings:r}of o)for(const[d,i]of r??[]){const g=Math.atan2(h[0]-d,h[1]-i);c(d,i),n.push(new Io(.025,.031,1.23,12).translate(d,.615,i));const w=x=>x.translate(0,0,.104).rotateY(g).translate(d,.92,i);n.push(new Ko(.042,.04,.21).rotateY(g).translate(d+.08*Math.sin(g),1.135,i+.08*Math.cos(g))),p.push(w(new Qs(.287,.064,14,56)));for(let x=0;x<4;x++)m.push(w(new Qs(.287,.066,14,6,.32).rotateZ(x*Math.PI/2-.16))),m.push(w(new Qs(.351,.006,6,16,Math.PI/2).rotateZ(x*Math.PI/2)));s.push({x:d,z:i,r:.13})}for(const[h,r]of[[n,e.steel],[p,e.lifeRing],[m,e.lifeRingWhite]]){if(!h.length)continue;const d=new Yt(nn(h),r);d.castShadow=d.receiveShadow=!0,t.add(d)}return{group:t,obstacles:s}}function J3(e){const{group:o,obstacles:t}=K3(e,[ya,Ma]),s=new Bt,n=new Bt;s.box(-.55,0,-.45,.55,.51,.45),s.box(-.575,.51,-.475,.575,.57,.475);for(const a of[-1,1]){const c=a*.265;n.box(c-.235,.048,.45,c+.235,.477,.454);for(let l=0;l<10;l++)s.box(c-.228,.062+.04*l,.454,c+.228,.09+.04*l,.472);n.box(c-.02,.38,.471,c+.02,.42,.485)}for(const[a,c]of[[s,e.painted],[n,e.ironBlack]]){const l=new Yt(a.build(),c);l.position.set(-171.28,0,19.6),l.rotation.y=40.1*Math.PI/180,l.castShadow=l.receiveShadow=!0,o.add(l)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function Q3(e,o,t=!1){const n=Math.max(96,Math.round(512/o*.22)),a=document.createElement("canvas");a.width=512,a.height=n;const c=a.getContext("2d");c.fillStyle="#e9e6dc",c.fillRect(0,0,512,n);const l=Math.max(1,Math.round(o/.15));c.strokeStyle="rgba(120,120,110,0.55)",c.lineWidth=2;for(let u=1;u<l;u++)c.beginPath(),c.moveTo(u/l*512,0),c.lineTo(u/l*512,n),c.stroke();if(c.strokeStyle="#1d3f8f",c.lineWidth=n*.06,c.strokeRect(n*.07,n*.07,512-n*.14,n-n*.14),c.fillStyle="#1d3f8f",c.font="600 "+Math.round(n*.5)+"px Georgia, 'Times New Roman', serif",c.textAlign="center",c.textBaseline="middle",c.fillText(e,512/2,n*.54,512*.86),e==="CALLE ELENA 18 36"){c.clearRect(0,0,512,n);let u=0;for(const p of e.split(" ")){const m=p.length*34;c.fillStyle="#14181e",c.fillRect(u,15,m,66),c.fillStyle="#faf9ed",c.font="bold 44px Georgia, serif",c.fillText(p,u+m/2,50,m-6),u+=m+12}}if(t||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const u=512/e.length;c.clearRect(0,0,512,n),c.font="bold "+Math.round(n*.81)+"px Georgia, serif",[...e].forEach((p,m)=>{p!==" "&&(c.fillStyle="#181923",c.fillRect(m*u+1,0,u-2,n),c.fillStyle="#fffced",c.fillText(p,(m+.5)*u,n*.54,u-5))})}const f=new k1(a);return f.colorSpace=Mc,f.anisotropy=4,f}function Zn(e,o=18){return new Dr(e.map(([t,s])=>new We(t,s)),o)}function th(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Bt,t=64,s=o.vertex([0,-.008,0],[0,-1,0],0,0),n=o.vertex([0,.009,0],[0,1,0],0,0);let a=[];for(const[f,u,p]of e){const m=p*Math.PI/180,h=Array.from({length:t},(r,d)=>{const i=2*Math.PI*d/t,g=Math.cos(i),w=Math.sin(i),x=g*f/1e3,v=w*f/1e3;return o.vertex([x,u/1e3,v],[g*Math.sin(m),Math.cos(m),w*Math.sin(m)],x,v)});for(let r=0;r<t;r++){const d=(r+1)%t;a.length?(o.tri(a[r],h[r],h[d]),o.tri(a[r],h[d],a[d])):o.tri(s,h[r],h[d])}a=h}for(let f=0;f<t;f++)o.tri(n,a[(f+1)%t],a[f]);const c=It({key:"elena-lawn-cover",surface:`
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
}`}),l=new Yt(o.build(),c);return l.name="elena-lawn-cover",l.position.set(-154.68,.098,61.42),l.receiveShadow=!0,l}function eh(e,o){const t=new mo;t.name="props";const s=[],n=[];for(const v of o.signs){const S=v.h??(v.text.length<=3?.18:.22),z=new Er(v.w,S),y=ia(Q3(v.text,v.w,v.darkTiles),new Dt(.8,.8,.76),"sign-"+v.text.replace(/\s/g,"")),b=new Yt(z,y);b.position.set(v.x+v.nx*.012,v.y,v.z+v.nz*.012),b.lookAt(v.x+v.nx,v.y,v.z+v.nz),t.add(b)}const a=Zn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),c=Zn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),l=Zn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),f=Zn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),u=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],p=Zn(u,32),m=p.getIndex().array,h=(u.length-1)*6,r=[],d=[];for(let v=0;v<m.length;v+=h){const S=v+h;r.push(...m.subarray(v,S-6)),d.push(...m.subarray(S-6,S))}p.setIndex(r.concat(d)),p.clearGroups(),p.addGroup(0,r.length,0),p.addGroup(r.length,d.length,1);const i=It({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${yt.toFixed(4)};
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
    }`}),g=(v,S,z,y,b="none",M=!1,P=0)=>{const A=P?new Yt(p,[i,e.soil]):new Yt(M?l:y?a:c,M?e.ceramicBlue:e.pot);P&&!y&&A.scale.set(.66,.64,.66),A.position.set(v,S+(P?.012*(y?1:.7):.03),z);const q=new Yt(f,P?i:e.pot);q.position.set(v,S,z),q.scale.setScalar(y?1:.7),q.receiveShadow=!0,t.add(q),A.rotation.y=v*3.1,A.castShadow=!0,A.receiveShadow=!0,t.add(A);const G=y?.5:M?.55:.31;s.push({x:v,y:S+G+(P&&y?.47-P*.055:y?.45:.26),z,r:P&&y?.46:y?.48:.28,n:y?520:180,flower:b,hall:!!P}),n.push({x:v,z,r:y?.38:.25})};for(const v of[-1,1]){const[S,z]=n0(Mt,8.25,v);g(S,yt,z,!0,"none",!1,v)}const w=new Bt,x=new Bt;for(const[v,S]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[z,y]=n0(Mt,v,S),b=(M,P,A,q,G,E,I)=>{const[T,R]=n0(Mt,v+P,S+A);M.obox(T,R,Mt.ax,Mt.az,q,G,yt+E,yt+I)};b(w,0,0,.677,.395,0,.255),b(x,0,0,.636,.357,.255,.292);for(const M of[-1,1])b(w,M*.33,0,.04,.42,.255,.314),b(w,0,M*.19,.62,.04,.255,.314);n.push({x:z,z:y,r:.25}),s.push({x:z,y:yt+.57,z:y,r:.28,n:180,flower:"none",hall:!0});for(let M=0;M<3;M++){const[P,A]=n0(Mt,v+.24*M,S);s.push({x:P,y:yt+.81+M*.23+(S>0?.12:0),z:A,r:.34+.03*M,n:235,hall:!0})}}for(const v of[new Yt(w.build(),e.painted),new Yt(x.build(),e.soil)])v.castShadow=v.receiveShadow=!0,v.name="elena-hedge-bed",t.add(v);for(const[v,S,z]of[[1.78,-me+.35,!0],[1.68,me-.35,!0],[5.6,-me+.3,!1]]){const[y,b]=n0(Re,v,S);g(y,Qt,b,z,"none",!z)}for(const v of[-1,1]){const[S,z]=n0(Te,So-1.72,v*.86);g(S,Qt,z,!1,"red")}for(const[v,S]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])g(v,0,S,!1,"red");{const v=new Bt,[S,z]=n0(Re,5.75,me-.28),y=Re.ax,b=Re.az;for(let P=-2;P<=2;P++)v.obox(S+Re.cx*P*.082,z+Re.cz*P*.082,y,b,1.5,.074,.42,.46);for(const P of[.55,.67,.79])v.obox(S+Re.cx*.17,z+Re.cz*.17,y,b,1.5,.045,P,P+.105);for(const P of[-.65,.65])v.obox(S+y*P,z+b*P,y,b,.06,.4,0,.42),v.obox(S+y*P+Re.cx*.17,z+b*P+Re.cz*.17,y,b,.05,.05,.42,.9);const M=new Yt(v.build().translate(0,Qt,0),e.timberBench);M.castShadow=!0,M.receiveShadow=!0,t.add(M),n.push({x:S+y*.5,z:z+b*.5,r:.35},{x:S-y*.5,z:z-b*.5,r:.35})}return t.add(th()),{group:t,balls:s,obstacles:n}}const oh=`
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
}`,sh=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function nh(e){const o=new mo;o.name="motes";const t=[];for(const n of e){const a=new Float32Array(n.n*3),c=new Float32Array(n.n*4);for(let d=0;d<n.n;d++)c[d*4]=Math.random(),c[d*4+1]=Math.random(),c[d*4+2]=Math.random(),c[d*4+3]=Math.random();const l=new Bo;l.setAttribute("position",new Rc(a,3)),l.setAttribute("aSeed",new Rc(c,4));const f=n.a1-n.a0,u=n.c1-n.c0,p=new bc({vertexShader:oh,fragmentShader:sh,uniforms:{uTime:Nt.uTime,uSunColor:Nt.uSunColor,tShadow:{value:null},uShadowMat:{value:new Ye},uBoxMin:{value:new c0(0,n.y0,0)},uBoxSize:{value:new c0(f,n.y1-n.y0,u)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Ki,depthWrite:!1,transparent:!0}),m=new Ji(l,p);m.frustumCulled=!1;const[h,r]=n0(n.f,n.a0,n.c0);m.matrixAutoUpdate=!1,m.matrix.makeBasis(new c0(n.f.ax,0,n.f.az),new c0(0,1,0),new c0(n.f.cx,0,n.f.cz)),m.matrix.setPosition(h,0,r),m.renderOrder=20,o.add(m),t.push(p)}return{group:o,bind:(n,a)=>{const c=n.shadow.map;for(const l of t)l.uniforms.tShadow.value=c?c.texture:null,l.uniforms.uShadowMat.value.copy(n.shadow.matrix),l.uniforms.uPx.value=a,l.uniforms.uBias.value=Math.abs(n.shadow.bias)*1.5+3e-4,l.visible=!!c}}}async function ah(e,o,t){const s=new mo;s.name="world";const n=X3(),a=()=>new Promise(D=>setTimeout(D,0));o(.05,"Laying the terracotta");const c=Yl(u5(m5)),l=new Yt(u3(ii),c);l.receiveShadow=!0,l.name="ground",s.add(l);{const D=new Bo,_=[[1,yo,-Ct,.12],[Je.level.rampLength,yo,.12,Ct],[yo,Ie.a1,-Ie.hw,Ie.hw],[$e.a0,$e.a1+.3,-1.7,$e.hw]],j=[],W=[];for(const[V,N,H,Q]of _){const h0=j.length/3;for(const[b0,m0]of[[V,H],[N,H],[N,Q],[V,Q]]){const[q0,B0]=n0(Mt,b0,m0);j.push(q0,yt,B0)}W.push(h0,h0+2,h0+1,h0,h0+3,h0+2)}if(D.setAttribute("position",new ye(j,3)),D.setAttribute("normal",new ye(j.map((V,N)=>N%3===1?1:0),3)),D.setAttribute("uv",new ye(new Array(j.length/3*2).fill(0),2)),D.setIndex(W),D.computeVertexNormals(),D.getAttribute("normal").getY(0)<0){for(let V=0;V<W.length;V+=3)[W[V+1],W[V+2]]=[W[V+2],W[V+1]];D.setIndex(W),D.computeVertexNormals()}const O=new Yt(D,c);O.receiveShadow=!0,s.add(O)}await a();const f=new Bt,u=(D,_,j,W,F,O,V=O)=>{const N=(H,Q,h0)=>{const[b0,m0]=n0(D,H,Q);return[b0,h0,m0]};f.quad(N(_,W,O),N(_,F,O),N(j,F,V),N(j,W,V))},p=-1.075;u(Ht,0,no,p,.02,0,Qt);const[m,h]=n0(Ht,0,p),[r,d]=n0(Ht,no,p),i=[-Ht.cx,0,-Ht.cz];f.tri(f.vertex([m,0,h],i,0,0),f.vertex([r,Qt,d],i,no,Qt),f.vertex([r,0,d],i,no,0)),lo.forEach((D,_)=>u(Ht,D,lo[_+1]??no,.02,.78,Qt*(_+1)/lo.length)),s.add(z3(n,c)),s.add(p3(n)),s.add(d3(n,c)),s.add(g3(n,t.foliageDensity)),s.add(y3(n)),u(Ht,no,Rr,-1.12,1.12,Qt);const g=(D,_=!1)=>{const j=V=>Pt(Ht,...n0(Re,V,D))[1],W=_?io:(-1.12-j(0))/(j(1)-j(0)),[F,O]=n0(Re,W,D);return[F,Qt+(_?.001:0),O]};f.quad(g(-me),g(me),g(me,!0),g(-me,!0)),u(qo,0,ce.end,-.64,ce.across[0],0,.5),ce.risers.forEach((D,_)=>u(qo,D+Os,ce.risers[_+1]??ce.end,ce.across[0],ce.across[1],.5*(_+1)/ce.risers.length)),s.add(k3(n));const w=Co.find(D=>D.id==="miguel-inner");for(let D=1;D<w.pts.length;D++){const[_,j]=w.pts[D-1],[W,F]=w.pts[D],O=Jt([_,j],[W-_,F-j]);u(O,-.07,Math.hypot(W-_,F-j)+.07,-1.15,1.15,Qt+5e-4*D)}const x=(D,_)=>{const[j,W]=n0(Te,-.35,D);if(_)return[j,Qt+.002,W];const O=(-1.5-Pt(Ue,j,W)[1])/(Te.ax*Ue.cx+Te.az*Ue.cz);return[j+Te.ax*O,Qt,W+Te.az*O]};f.quad(x(-1.27,!0),x(1.27,!0),x(1.27,!1),x(-1.27,!1)),Xr.draw(f);const v=new Yt(f.build(),c);v.receiveShadow=!0,v.name="cervantes-upper-lane",s.add(v),o(.2,"Raising the walls");const S=Y3(n);S.signs.push(...L2),s.add(S.group),s.add(f5(n,t.foliageDensity,!1)),await a(),o(.45,"Filling the pools");const z=J3(n);s.add(z.group);const y=eh(n,S);s.add(y.group),await a();const b=[...z.obstacles,...y.obstacles],M=(D,_)=>{if(y5(D,_))return!1;const[j,W]=Pt(Mt,D,_);if(j>=Ie.a1-.34&&j<=$e.a1&&Math.abs(W)<$e.hw)return!1;const F=j>yo-.55?1.15:Ct;let O=j>=-1.38&&j<Ie.a1-.34&&Math.abs(W)<F-.22;if(ac(j,W,.22)&&(O=!0),j>=0&&j<Ie.a1&&Math.abs(W)<Ct&&!O)return!1;for(const ct of Co){const w0=Bs(ct,D,_);w0.d<=ct.hw-.05&&w0.s>=ct.walk[0]&&w0.s<=ct.walk[1]&&(O=!0)}if(!O)for(const ct of ro)xo(ct,D,_,-.22)&&(O=!0);!O&&D>Zt.x0+.25&&D<Zt.x1&&_>Zt.z0+.25&&_<Zt.z1-.25&&(O=!0),!O&&D>-137.65&&D<-119.7&&_>85.8&&_<99.3&&(O=nc(D,_)||D>-137.58+Math.max(0,_-89.43)*.45&&D<-121&&_>86.3&&_<98),b3(D,_)&&(O=!0);const[V,N]=Pt(T1,D,_);V>=-.56&&V<Hs-.22&&Math.abs(N)<.31&&(O=!0);const[H,Q]=Pt(qo,D,_);if(H>=0&&H<ce.end&&(Q<-.6||Q>ce.across[1])&&Math.abs(Q)<1.4||H>2.4&&H<3.7&&Math.abs(Q)>.61&&Math.abs(Q)<1.4||(O=I2(D,_)||Al(D,_)||Oc(D,_)||(R2(D,_)??O),m2(D,_)||!O&&!u2(D,_))||_>89&&_<101&&D<-134&&D>-140&&(_e(D,_,dc)||Lo(D,_,dc)<.22))return!1;const[h0,b0]=Pt(Te,D,_);if(h0>So-1.39&&h0<So-.78&&Math.abs(b0)>.8&&Math.abs(b0)<1.8||h0>-.78&&h0<.1&&Math.abs(b0)>.63&&Math.abs(b0)<1.9)return!1;const[m0,q0]=Pt(Fe,D,_);if(m0>-1&&m0<.4&&Math.abs(q0)>.51&&Math.abs(q0)<3.9)return!1;const[B0,F0]=Pt(Re,D,_);if(Math.abs(B0-io+.15)<.36&&Math.abs(F0)>.9&&Math.abs(F0)<me+.3||B0>Wo-.48&&B0<Wo+.15&&Math.abs(F0)>1.14&&Math.abs(F0)<1.94||Rl(D,_,.38)||Gl(D,_,.38))return!1;for(const ct of b)if(Math.hypot(D-ct.x,_-ct.z)<ct.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const P=G3(n,S,t.foliageDensity,(D,_,j)=>uc(D,_,j),y.balls);s.add(P.group);const A=v5(P.group,n,t.foliageDensity);for(const D of P.obstacles)b.push(D);await a();const q=[];for(const D of S.lanterns.filter(_=>_.hanging)){const _=new Qi(16761993,1.3,6.5,2);_.position.set(D.x,D.y-.9,D.z),_.castShadow=!1,s.add(_),q.push(_)}const G=[];{const[D,_]=n0(Mt,yo/2,0);G.push([D,_,Mt.ax,Mt.az,yo/2,Ct,bs,2.4]);const[j,W]=n0(Re,(io+Wo)/2,0),[F,O]=n0(Te,So/2,0);G.push([F,O,Te.ax,Te.az,So/2,1.27,Uo,1.5]),G.push([j,W,Re.ax,Re.az,(io-Wo)/2,me,Uo,2.2])}jn("covered passages",G.length,Nt.uCoverA.value.length),G.forEach((D,_)=>{Nt.uCoverA.value[_].set(D[0],D[1],D[2],D[3]),Nt.uCoverB.value[_].set(D[4],D[5],D[6],D[7])});const E=G.map(D=>({cx:D[0],cz:D[1],ax:D[2],az:D[3],halfLen:D[4]+1.2,halfWidth:D[5]+.2,height:D[6]+.2,density:.2}));{const D=Ie.a0,_=$e.a1,[j,W]=n0(Mt,(D+_)/2,0);E.push({cx:j,cz:W,ax:Mt.ax,az:Mt.az,halfLen:(_-D)/2,halfWidth:Ie.hw+.2,height:3.6,density:.18})}jn("shaft air boxes",E.length,De.air);const I=(D,_)=>{for(const j of G){const W=D-j[0],F=_-j[1],O=W*j[2]+F*j[3],V=-W*j[3]+F*j[2];if(Math.abs(O)<j[4]&&Math.abs(V)<j[5]+.1)return Math.min(1,(j[4]-Math.abs(O))/2)}return 0},T=(D,_)=>{for(const F of ci.mats){const O=D-F.x,V=_-F.z,N=Math.cos(F.angle),H=Math.sin(F.angle);if(Math.abs(N*O+H*V)<F.along&&Math.abs(-H*O+N*V)<F.across)return"pebble"}const[j,W]=Pt(Mt,D,_);if(ac(j,W)&&Math.abs(W)>Ct)return"tile";if(j>0&&j<1.65&&W>.12&&W<Ct)return"rubber";for(const F of ro)if(xo(F,D,_)&&F.kind===2)return"glaze";if(Oc(D,_)&&jr(D,_)[0]>=.15)return"tile";if(nc(D,_)||_>85&&D>-139)return"deck";for(const F of Co)if(Bs(F,D,_).d<F.hw&&F.kind===2)return"glaze";return"tile"},R=nh([{f:Mt,a0:.2,a1:yo,c0:-Ct+.05,c1:Ct-.05,y0:yt+.1,y1:bs-.1,n:1400},{f:Mt,a0:yo,a1:$e.a1,c0:-1.7,c1:$e.hw,y0:yt+.1,y1:3.3,n:1600}]);s.add(R.group),e.add(s),o(1,"Ready");const C=[...P.emitters,{x:rc[0],z:rc[1],kind:"pool"},{x:cc[0],z:cc[1],kind:"pool"}];return{group:s,sections:A,mats:n,arch:S,walkable:M,groundY:Jr,surfaceAt:T,coverAt:I,airs:E,lights:q,emitters:C,motes:R}}const ch=2.1,xr=3.8,rh=.75;class ih{constructor(o){it(this,"x",0);it(this,"z",0);it(this,"yaw",0);it(this,"pitch",0);it(this,"eye",1.62);it(this,"y",0);it(this,"vx",0);it(this,"vz",0);it(this,"phase",0);it(this,"crouchT",0);it(this,"yawVel",0);it(this,"dip",0);it(this,"lastGround",0);it(this,"onStep",null);it(this,"speed",0);this.env=o}teleport(o,t,s,n,a){this.x=o,this.z=t,this.yaw=s*Math.PI/180,this.pitch=n*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,t,s){var y;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const n=t.crouch?1:0;this.crouchT+=(n-this.crouchT)*Math.min(1,o*8);const a=t.crouch?rh:t.run?xr:ch,c=Math.sin(this.yaw),l=-Math.cos(this.yaw),f=Math.cos(this.yaw),u=Math.sin(this.yaw);let p=c*t.move.y+f*t.move.x,m=l*t.move.y+u*t.move.x;const h=Math.hypot(p,m);h>1&&(p/=h,m/=h);const r=p*a,d=m*a,i=h>.01?7:9;this.vx+=(r-this.vx)*Math.min(1,o*i),this.vz+=(d-this.vz)*Math.min(1,o*i);const g=this.x,w=this.z,x=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let b=0;b<x;b++){const M=this.vx*o/x,P=this.vz*o/x,A=this.x+M,q=this.z+P;this.env.walkable(A,q)?(this.x=A,this.z=q):this.env.walkable(A,this.z)?(this.x=A,this.vz*=.5):this.env.walkable(this.x,q)?(this.z=q,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const v=Math.hypot(this.x-g,this.z-w);this.speed=o>0?v/o:0;const S=this.env.groundY(this.x,this.z);Math.abs(S-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=S,this.y+=(S-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const z=this.phase;this.phase+=v*(t.run?2.15:2.6),Math.floor(z/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((y=this.onStep)==null||y.call(this,this.speed))}apply(o,t,s){const n=this.eye-(this.eye-1.05)*this.crouchT,a=t,c=Math.min(1,this.speed/xr),l=Math.abs(Math.sin(this.phase))*(.022+.03*c)*a*Math.min(1,this.speed/.6),f=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),u=Math.sin(s*1.6)*.004*a,p=Math.cos(this.yaw),m=Math.sin(this.yaw);o.position.set(this.x+p*f,this.y+n+l+u-this.dip*a,this.z+m*f),o.rotation.order="YXZ";const h=ee.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*c;o.rotation.set(this.pitch+Math.sin(s*.9)*.002*a,-this.yaw,h)}}function br(e,o,t=!1){const s=Math.floor(e.sampleRate*o),n=e.createBuffer(2,s,e.sampleRate);for(let a=0;a<2;a++){const c=n.getChannelData(a);let l=0,f=0,u=0;for(let p=0;p<s;p++){const m=Math.random()*2-1;t?(l=.99765*l+m*.099,f=.963*f+m*.2965,u=.57*u+m*1.0526,c[p]=(l+f+u+m*.1848)*.18):c[p]=m}}return n}function yr(e,o,t){const s=Math.floor(e.sampleRate*o),n=e.createBuffer(2,s,e.sampleRate);for(let a=0;a<2;a++){const c=n.getChannelData(a);for(let l=0;l<s;l++){const f=l/e.sampleRate;c[l]=(Math.random()*2-1)*Math.pow(1-f/o,3)*.5}for(const l of t){const f=Math.floor((l+a*.0031)*e.sampleRate);f<s&&(c[f]+=.6*(1-l/o))}}return n}class lh{constructor(o){it(this,"ctx",null);it(this,"master");it(this,"dry");it(this,"wetIn");it(this,"wetOut");it(this,"passageSend");it(this,"courtSend");it(this,"noise");it(this,"pink");it(this,"cicadas",[]);it(this,"pools");it(this,"poolGain");it(this,"poolPanner");it(this,"outside");it(this,"nextSong",0);it(this,"nextVoice",0);it(this,"birds");it(this,"whistle");it(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=br(t,3),this.pink=br(t,6,!0);const s=t.createBiquadFilter();s.type="highpass",s.frequency.value=36;const n=t.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(s).connect(n).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=t.createConvolver();a.buffer=yr(t,.75,[.009,.018,.027,.041,.055]);const c=t.createConvolver();c.buffer=yr(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(c).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const s=this.ctx.createBufferSource();return s.buffer=o,s.loop=!0,s.playbackRate.value=t,s.loopStart=Math.random()*.5,s.start(0,Math.random()*o.duration),s}panner(o,t,s,n=3,a=1.2){const c=this.ctx.createPanner();return c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=n,c.rolloffFactor=a,c.positionX.value=o,c.positionY.value=t,c.positionZ.value=s,c}beds(){const o=this.ctx;{const t=this.loop(this.pink,1),s=o.createBiquadFilter();s.type="bandpass",s.frequency.value=1400,s.Q.value=.4;const n=o.createGain();n.gain.value=.016;const a=o.createOscillator();a.frequency.value=.07;const c=o.createGain();c.gain.value=.009,a.connect(c).connect(n.gain),a.start(),t.connect(s).connect(n).connect(this.outside)}for(const[t,s,n]of[[-214,8.3,.67],[-75,11.8,.84]]){const a=o.createBiquadFilter();a.type="lowpass",a.frequency.value=750,a.Q.value=-3;const c=o.createGain();c.gain.value=.037;const l=o.createOscillator();l.frequency.value=1/s;const f=o.createGain();f.gain.value=.022,l.connect(f).connect(c.gain);const u=o.createGain();u.gain.value=420,l.connect(u).connect(a.frequency),l.start(),this.loop(this.pink,n).connect(a).connect(c).connect(this.panner(t,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const t=this.loop(this.noise,.5),s=o.createBiquadFilter();s.type="bandpass",s.frequency.value=600,s.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const n=o.createOscillator();n.frequency.value=.6;const a=o.createGain();a.gain.value=300,n.connect(a).connect(s.frequency),n.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),t.connect(s).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const t=this.ctx,s=[];for(const n of o)s.every(a=>Math.hypot(a.x-n.x,a.z-n.z)>12)&&s.push(n);for(const n of s.slice(0,7)){const a=this.loop(this.noise,1),c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=4200+Math.random()*2500,c.Q.value=6;const l=t.createGain();l.gain.value=0;const f=t.createOscillator();f.type="square",f.frequency.value=55+Math.random()*60;const u=t.createGain();u.gain.value=.5,f.connect(u).connect(l.gain),f.start();const p=t.createGain();p.gain.value=0;const m=this.panner(n.x,3.5,n.z,2.5,1.4);a.connect(c).connect(l).connect(p).connect(m),m.connect(this.dry),m.connect(this.wetIn),this.cicadas.push({g:p,p:m,x:n.x,z:n.z})}}add(o){const t=o.filter(s=>s.kind==="cicada");this.birds.push(...t),this.pools.push(...o.filter(s=>s.kind==="pool")),this.ctx&&this.trees(t)}song(o,t){const s=this.ctx,n=this.nextVoice;this.nextVoice=1-n;const a=this.birds.filter(m=>{const h=Math.hypot(o-m.x,t-m.z);return h>5&&h<17}),c=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!c){this.nextSong=1/0;return}const l=this.panner(c.x,4.4,c.z,8,.65);l.connect(this.outside);const f=.91+Math.random()*.18;let u=s.currentTime+.04;const p=(m,h,r,d,i)=>{const g=s.createOscillator();g.setPeriodicWave(this.whistle);const w=m*(.9+Math.random()*.2);g.frequency.setValueAtTime(h*f,u),g.frequency.exponentialRampToValueAtTime(r*f,u+w*.32),g.frequency.exponentialRampToValueAtTime(d*f,u+w*.86),g.frequency.exponentialRampToValueAtTime(d*f*.92,u+w);const x=s.createGain();x.gain.setValueAtTime(0,u);const v=i*(2+Math.random()*.5);x.gain.linearRampToValueAtTime(v,u+.012),x.gain.exponentialRampToValueAtTime(v*.65,u+w*.62),x.gain.linearRampToValueAtTime(0,u+w),g.connect(x).connect(l),g.start(u),g.stop(u+w),u+=w+.008+Math.random()*.014};if(!n)p(.19,1740,2310,2100,.021),p(.1,2040,1790,1590,.016),u+=.08+Math.random()*.12,p(.13,1470,1690,2590,.019),Math.random()<.7&&p(.15,2610,2490,1780,.014);else{p(.095,2980,3550,2460,.012),u+=.1;const m=3+Math.floor(Math.random()*4);for(let h=0;h<m;h++){const r=3420-h*95;p(.062,r,r*1.15,r*.75,.012-h*.001)}}this.nextSong=u+2.2+Math.random()*4.8}step(o,t,s){if(!this.ctx||!this.enabled)return;const n=this.ctx,a=n.currentTime,c=n.createBufferSource();c.buffer=this.noise;const l=n.createBiquadFilter(),f=n.createBiquadFilter(),u=n.createGain(),p=(s?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let m=.06;switch(o){case"glaze":l.type="bandpass",l.frequency.value=3200,l.Q.value=1.5,m=.09;break;case"pebble":l.type="bandpass",l.frequency.value=2200,l.Q.value=.6,m=.12;break;case"rubber":l.type="lowpass",l.frequency.value=320,l.Q.value=.7,m=.08;break;case"deck":l.type="bandpass",l.frequency.value=1500,l.Q.value=1,m=.05;break;default:l.type="bandpass",l.frequency.value=2400,l.Q.value=1.1,m=.06}if(f.type="peaking",f.frequency.value=350,f.gain.value=8,u.gain.setValueAtTime(0,a),u.gain.linearRampToValueAtTime(.32*p,a+.004),u.gain.exponentialRampToValueAtTime(.001,a+m),c.playbackRate.value=.94+Math.random()*.12,c.connect(l).connect(f).connect(u),u.connect(this.dry),u.connect(this.wetIn),c.start(a,Math.random()*2,m+.02),o==="pebble")for(let h=1;h<3;h++){const r=n.createBufferSource();r.buffer=this.noise;const d=n.createGain();d.gain.setValueAtTime(0,a+h*.025),d.gain.linearRampToValueAtTime(.12*p,a+h*.025+.003),d.gain.exponentialRampToValueAtTime(.001,a+h*.025+.04),r.connect(l),r.connect(d).connect(this.dry),r.start(a+h*.025,Math.random()*2,.05)}}update(o,t,s,n,a,c){if(!this.ctx)return;const l=this.ctx,f=l.listener,u=l.currentTime;f.positionX&&(f.positionX.setTargetAtTime(o,u,.05),f.positionY.setTargetAtTime(t,u,.05),f.positionZ.setTargetAtTime(s,u,.05),f.forwardX.setTargetAtTime(Math.sin(n),u,.05),f.forwardY.value=0,f.forwardZ.setTargetAtTime(-Math.cos(n),u,.05),f.upX.value=0,f.upY.value=1,f.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,u,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),u,.3),this.cicadas.forEach((h,r)=>{const d=Math.max(0,Math.sin(c*(.09+r*.013)+r*2.1));h.g.gain.setTargetAtTime(.019*d*d*(1-.6*a),u,.5)});let p=1/0,m;for(const h of this.pools){const r=Math.hypot(o-h.x,s-h.z);r<p&&(p=r,m=h)}m&&(this.poolPanner.positionX.value=m.x,this.poolPanner.positionZ.value=m.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-p/14),u,.4),this.outside.gain.setTargetAtTime(1-a*.59,u,.32),this.enabled&&u>=this.nextSong&&this.song(o,s)}}const vi=Jt([-100.46,74.56],[45.08,-26.42]),Ts=(e,o)=>n0(vi,e,o),qh=(e,o)=>Pt(vi,e,o),hh={x0:-125,x1:-46,z0:38,z1:154};function bn(e,o,t,s,n,a,c){const[l,f]=Ts(s,n);return{id:e,label:o,photo:"IMG_"+t,x:l,z:f,yaw:a,pitch:c,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const gi=[bn("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),bn("E2A","Eva · pool gate",2504,.045,0,239.6,-12),bn("E2B","Eva · bench",2727,38.4,0,235,-20),bn("E2C","Teodoro · inland",2493,0,40,329.6,-15),bn("E2D","Eva · paving",2732,18.8,0,218,-45),bn("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[N1,Mr]=kr.find(e=>e.id==="jorge").points,fh=Jt([N1[0],N1[1]],[Mr[0]-N1[0],Mr[1]-N1[1]]),l1=(e,o)=>n0(fh,e,o),dh={x0:-140,x1:-15,z0:100,z1:198};function yn(e,o,t,s,n,a,c,l){const[f,u]=l1(s,n);return{id:e,label:o,photo:"IMG_"+t,x:f,z:u,yaw:a,pitch:c,fov:62,note:l}}const wi=[yn("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),yn("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),yn("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),yn("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),yn("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),yn("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],uh=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),ph=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],mh={x0:-130,x1:49,z0:90,z1:245},xi=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...ph,...uh],pa=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:i0(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function vh(e){if(!e)return null;const o=e.toUpperCase();return o==="X3"?pa[0]:pa.find(t=>t.id===o)??null}function Kn(e,o,t,s,n,a,c=a+.3){const l=Jt(o,[s[0]-o[0],s[1]-o[1]]);return{a:e,b:t,frame:l,strip:a,mouth:c,length:Pt(l,...s)[0],cross:Pt(l,...n)[0]}}const bi=[Kn("elena",Ts(-24.5,0),"eva",Ts(-13,0),Ts(-16.9,0),.5),Kn("elena",Ts(56,0),"eva",Ts(47,0),Ts(51.4,0),.36),Kn("eva",Ts(0,76),"jorge",l1(93.415,-2),[-60.1,142.8],.34),Kn("jorge",l1(39,0),"coast",l1(39,6),l1(39,2.4),4),Kn("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],Sr=.7,gh=.4;function wh(e,o,t){return bi.some(s=>{if(e!==s.a&&e!==s.b)return!1;const[n,a]=Pt(s.frame,o,t);return Math.abs(a)>s.strip?!1:e===s.a?n>=0&&n<=s.cross+Sr:n>=s.cross-Sr&&n<=s.length})}function xh(e,o,t){for(const s of bi){if(e!==s.a&&e!==s.b)continue;const[n,a]=Pt(s.frame,o,t);if(n<0||n>s.length||Math.abs(a)>s.mouth)continue;const c=e===s.a?1:-1;if((n-s.cross)*c<gh)continue;const l=Math.max(-s.strip+.05,Math.min(s.strip-.05,a));return{to:c>0?s.b:s.a,spot:n0(s.frame,n,l),back:n0(s.frame,s.cross-c*.8,l)}}return null}const[V1,U1]=Ti.points,H1=Jt([(V1[0]+U1[0])/2,(V1[1]+U1[1])/2],[U1[1]-V1[1],V1[0]-U1[0]]);function bh(e,o,t,s){if(e!=="coast")return null;const[n,a]=Pt(H1,o,t),c=Math.sin(s)*H1.ax-Math.cos(s)*H1.az;return Math.abs(n)>.75||Math.abs(a)>.6||c*-Math.sign(n)<.6?null:n0(H1,-Math.sign(n)*1.1,0)}const de=e=>document.getElementById(e);function Jn(e,o){de("loader-bar").style.width=Math.round(e*100)+"%",de("loader-text").textContent=o}function mc(e){const o=de("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",de("loader").hidden=!0}const yh=()=>new Promise(e=>requestAnimationFrame(()=>e()));function Mh(e,o){if(xo(ro[1],e,o)||xo(ro[2],e,o))return"Calle Elena · covered walkway";if(xo(ro[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Zt.x0&&e<Zt.x1&&o>Zt.z0&&o<Zt.z1)return"North pool";if(e>2&&o>68)return"Picasso beach lane · provisional";if(_e(e,o,_n)||_e(e,o,Wn))return"Main car park · provisional";if(e>-92&&x1(e,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(e>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let t="",s=9;for(const n of Co){const a=Bs(n,e,o).d;a<s&&(s=a,t=n.name)}return t}const No={elena:{views:[...Pc,...pa],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:gi,bounds:hh,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:wi,bounds:dh,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:xi,bounds:mh,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function Sh(){var qt;Ii(),c2();const e=$2(),o=(qt=e.cam)==null?void 0:qt.toUpperCase();let t=["eva","jorge","coast"].find(J=>No[J].views.some(S0=>S0.id===o))??"elena";const s=()=>No[t].views[0];g5();{const J=new URLSearchParams(location.search);J.get("el")&&(En.el=Number(J.get("el"))),J.get("az")&&(En.az=Number(J.get("az")))}$n&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const n=de("view"),a=new nr(e.time?{time:e.time}:{});e.quality?a.value.quality=e.quality:$n&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=nr.defaultQuality(!0)),(e.cam||!e.hud)&&(a.value.flashlight=!1);let c;try{c=new pl(n,()=>a.value)}catch(J){mc("WebGL 2 is required. "+J.message);return}if(!c.caps.webgl2||!c.caps.halfFloat){mc("This browser lacks WebGL 2 with half-float render targets.");return}c.debug=e.debug;const l=c.renderer,f=new xc,u=new t2(62,16/9,.05,400);f.add(u),Jn(.05,"Lighting the sky");const p=new yl(l);f.add(p.dome);const m=new e2(16777215,1);m.castShadow=!0,f.add(m,m.target),c.sun=m;const h=new o2(16773596,0,22,.42,.55,1.6);h.position.set(.12,-.18,0),h.target.position.set(0,-.3,-4),u.add(h,h.target);let r=s().shafts??1,d=s().warm??0,i=0;c.viewEV=s().ev??0;let g=Yc(a.value.time);const w=()=>No[t].bounds??[void 0,v2,g2][i],x=()=>{w5(m,g.dir,Gs[a.value.quality].shadowSize,w()),l.shadowMap.needsUpdate=!0},v=()=>i>0&&a.value.time==="golden"?.85:d,S=()=>{Nt.uSkyWarm.value=v(),g=Yc(a.value.time),m.color.copy(g.colour),m.intensity=Nt.uSunIntensity.value,c.sunColor.copy(g.colour).multiplyScalar(Nt.uSunIntensity.value/7),c.shaftGain=(a.value.time==="golden"?3.45:1)*r,c.flare=a.value.time==="midday"?.5:1,x(),p.refreshEnvironment(f);const J=Math.max(.1,Math.sin(g.sun.elevation*Math.PI/180)),S0=Nt.uSunIntensity.value*Math.pow(J,.6)*.42*(1+.9*Nt.uSkyWarm.value);Nt.uGroundBounce.value.setRGB(g.colour.r*.4*S0,g.colour.g*.26*S0,g.colour.b*.17*S0)},z=Gs[a.value.quality];c.setQuality(z);const y=()=>Math.min(window.devicePixelRatio||1,2),b=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],M=()=>{const[J,S0]=b();c.fit(J,S0,e.w?1:y()),u.aspect=J/S0,u.fov=J<S0?78:62,u.updateProjectionMatrix()};M(),S(),Jn(.15,"Building "+No[t].name),await yh();const A={elena:async()=>{var K0;const J=x5().catch(et=>(console.warn("Miguel banana unavailable",et),null)),S0=await ah(f,(et,_t)=>Jn(.15+.7*et,_t),Gs[a.value.quality]),G0=await J;return G0&&((K0=S0.group.getObjectByName("W1"))==null||K0.add(G0)),S0},eva:async()=>(await Pa(async()=>{const{buildEva:J}=await import("./index-CuozMEgH.js");return{buildEva:J}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]),import.meta.url)).buildEva(f),jorge:async()=>(await Pa(async()=>{const{buildJorge:J}=await import("./index-D6qfuUoL.js");return{buildJorge:J}},__vite__mapDeps([15,1,2,4,5,8,9,6,7,10,11,12,13,14]),import.meta.url)).buildJorge(f),coast:async()=>(await Pa(async()=>{const{buildCoast:J}=await import("./index-Dxd058DC.js");return{buildCoast:J}},__vite__mapDeps([16,1,2,8,4,5,9,17,7,10,18,6,11,12,13,14]),import.meta.url)).buildCoast(f)},q={},G=async J=>{const S0=q[J];if(S0)return S0;const G0=await A[J](),K0=G0.walkable;return G0.walkable=(et,_t)=>K0(et,_t)||wh(J,et,_t),q[J]=G0};let E=await G(t);c.setAirBoxes(E.airs),l.shadowMap.needsUpdate=!0;const I=new ih({walkable:(J,S0)=>E.walkable(J,S0),groundY:(J,S0)=>E.groundY(J,S0)});function T(J=!1){var et;const S0=t==="elena"&&(i>0?I.x>-103||I.z<-15:I.x>-95||I.z<-25),G0=i===2?I.z>22&&I.x>-48:I.z>28&&I.x>-42,K0=S0?G0?2:1:0;K0!==i&&(i=K0,Nt.uSkyWarm.value!==v()?S():x()),(et=E.sections)!=null&&et.update(I.x,I.z,J)&&(l.shadowMap.needsUpdate=!0)}const R=new lh(E.emitters);R.setEnabled(a.value.sound);let C=No[t].bounds?No[t].views.find(J=>J.id===o):O2(e.cam)??vh(e.cam)??null;const D=(J,S0=!0)=>{I.teleport(J.x,J.z,J.yaw,J.pitch,J.y),T(!0);const G0=J.time??"golden";S0&&(c.viewEV=J.ev??0);const K0=J.sunEl??NaN,et=J.sunAz??NaN;S0&&(d=J.warm??0);const _t=S0?v():Nt.uSkyWarm.value,ke=!(Object.is(Ws.el,K0)&&Object.is(Ws.az,et))||_t!==Nt.uSkyWarm.value;if(Nt.uSkyWarm.value=_t,S0&&(r=J.shafts??1,c.shaftGain=(a.value.time==="golden"?3.45:1)*r,Ws.el=K0,Ws.az=et),S0&&(!e.time&&a.value.time!==G0||ke)){e.time||(a.value.time=G0),S();const ae=document.getElementById("s-time");ae&&(ae.value=G0)}if(c.glareWorld=null,c.glareAmt=0,S0&&J.glare){I.apply(u,0,0),u.updateMatrixWorld();const Gt=new c0(J.glare[0]*2-1,J.glare[1]*2-1,.5).unproject(u).sub(u.position).normalize();c.glareWorld=u.position.clone().addScaledVector(Gt,11),c.glareAmt=J.glare[2]}const ve=de("compare");ve.src="photos-ref/"+J.photo+".jpg"};D(C??s(),!!C);const _=r2(location.search),j=!!_&&E.walkable(_[0],_[1]);j&&(I.teleport(..._),c.glareWorld=null,c.glareAmt=0,T(!0));for(const J of document.querySelectorAll(".to-base")){const S0=()=>{J.href=Wc(I,(C==null?void 0:C.id)??null)};for(const G0 of["pointerdown","contextmenu","focus","click"])J.addEventListener(G0,S0)}I.apply(u,0,0),Jn(.92,"Compiling shaders"),await l.compileAsync(f,u),Jn(1,"Ready"),de("loader").hidden=!0;let W=e.autostart||!e.hud?"play":"title",O=!!C&&(!e.hud||e.autostart)&&!e.hud;const V=new Set,N={move:new We,run:!1,crouch:!1,lookDX:0,lookDY:0};let H=!1,Q=!1;const h0={id:-1,x:0,y:0,cx:0,cy:0},b0={id:-1,x:0,y:0};let m0=!1,q0=0,B0=0;const F0=.0022,ct=de("hud"),w0=de("panel"),nt=de("title"),lt=J=>{const S0=de("toast");S0.textContent=J,S0.classList.add("show"),clearTimeout(lt.h),lt.h=window.setTimeout(()=>S0.classList.remove("show"),1800)};let E0;const x0=J=>{W=J,E0==null||E0.setEnabled(J==="play"&&e.hud),nt.hidden=J!=="title",ct.hidden=J==="title"||!e.hud,w0.hidden=J!=="pause",J!=="play"&&document.pointerLockElement&&document.exitPointerLock()};x0(W),_&&!j&&lt("You can't stand at that spot in Afterlight yet");const ht=()=>{W==="play"&&a.value.sound&&R.start()};window.addEventListener("click",ht),window.addEventListener("pointerdown",ht),window.addEventListener("touchend",ht,{passive:!0});const X0=()=>{if(!($n||!e.hud))try{const J=n.requestPointerLock();J&&typeof J.catch=="function"&&J.catch(()=>{})}catch{}};de("explore").addEventListener("click",()=>{O=!1,x0("play"),X0()});const W0=()=>x0("pause");de("title-gear").addEventListener("click",W0),de("btn-pause").addEventListener("click",W0),de("panel-close").addEventListener("click",()=>x0(nt.hidden||W!=="title"?"play":"title")),de("btn-resume").addEventListener("click",()=>{x0("play"),X0()}),de("btn-restart").addEventListener("click",()=>{D(s()),x0("play"),X0(),lt(No[t].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&W==="play"&&!$n&&!(E0!=null&&E0.isBusy())&&x0("pause")}),n.addEventListener("click",()=>{W==="play"&&!document.pointerLockElement&&X0()}),window.addEventListener("keydown",J=>{var S0,G0;E0!=null&&E0.isBusy()||(J.repeat||ht(),V.add(J.code),J.code==="Escape"&&(W==="pause"?(x0("play"),X0()):W==="play"&&x0("pause")),W==="play"&&(J.code==="KeyF"&&!J.shiftKey&&(a.set("flashlight",!a.value.flashlight),lt(a.value.flashlight?"Torch on":"Torch off")),J.code==="KeyF"&&J.shiftKey&&((G0=(S0=document.documentElement).requestFullscreen)==null||G0.call(S0)),J.code==="KeyG"&&(a.set("bounce",!a.value.bounce),lt(a.value.bounce?"Bounced light on":"Bounced light off")),J.code==="KeyC"&&(H=!H),J.code==="KeyP"&&M0()))}),window.addEventListener("keyup",J=>V.delete(J.code)),window.addEventListener("blur",()=>V.clear()),document.addEventListener("mousemove",J=>{W==="play"&&(document.pointerLockElement===n?(N.lookDX+=J.movementX*F0,N.lookDY+=J.movementY*F0):m0&&(N.lookDX+=(J.clientX-q0)*F0*1.4,N.lookDY+=(J.clientY-B0)*F0*1.4,q0=J.clientX,B0=J.clientY))}),n.addEventListener("mousedown",J=>{m0=!0,q0=J.clientX,B0=J.clientY}),window.addEventListener("mouseup",()=>m0=!1);const Q0=de("stick"),j0=Q0.querySelector("i");Q0.addEventListener("touchstart",J=>{const S0=J.changedTouches[0],G0=Q0.getBoundingClientRect();h0.id=S0.identifier,h0.cx=G0.left+G0.width/2,h0.cy=G0.top+G0.height/2,h0.x=(S0.clientX-h0.cx)/(G0.width/2),h0.y=(S0.clientY-h0.cy)/(G0.height/2),J.preventDefault()},{passive:!1});const U=J=>{for(const S0 of Array.from(J.changedTouches))if(S0.identifier===h0.id){const G0=Q0.getBoundingClientRect();let K0=(S0.clientX-h0.cx)/(G0.width/2),et=(S0.clientY-h0.cy)/(G0.height/2);const _t=Math.hypot(K0,et);_t>1&&(K0/=_t,et/=_t),h0.x=K0,h0.y=et,j0.style.transform="translate("+K0*34+"px,"+et*34+"px)"}else S0.identifier===b0.id&&(N.lookDX+=(S0.clientX-b0.x)*.0048,N.lookDY+=(S0.clientY-b0.y)*.0048,b0.x=S0.clientX,b0.y=S0.clientY);J.preventDefault()},X=J=>{for(const S0 of Array.from(J.changedTouches))S0.identifier===h0.id&&(h0.id=-1,h0.x=h0.y=0,j0.style.transform=""),S0.identifier===b0.id&&(b0.id=-1)};n.addEventListener("touchstart",J=>{if(W!=="play")return;const S0=J.changedTouches[0];b0.id<0&&(b0.id=S0.identifier,b0.x=S0.clientX,b0.y=S0.clientY),J.preventDefault()},{passive:!1}),window.addEventListener("touchmove",U,{passive:!1}),window.addEventListener("touchend",X),window.addEventListener("touchcancel",X),de("btn-crouch").addEventListener("click",()=>H=!H),de("btn-run").addEventListener("click",()=>{Q=!Q,de("btn-run").classList.toggle("on",Q)}),de("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const Z=[["exposure",J=>(J>=0?"+":"")+J.toFixed(1)+" EV"],["bodycam",J=>Math.round(J*100)+"%"],["motion",J=>Math.round(J*100)+"%"],["sharpness",J=>Math.round(J*100)+"%"]];for(const[J,S0]of Z){const G0=de("s-"+J),K0=de("o-"+J);G0.value=String(a.value[J]),K0.textContent=S0(Number(G0.value)),G0.addEventListener("input",()=>{a.set(J,Number(G0.value)),K0.textContent=S0(Number(G0.value))})}const t0=de("s-quality"),p0=()=>t0.querySelectorAll("button").forEach(J=>J.classList.toggle("on",J.dataset.q===a.value.quality));p0(),t0.querySelectorAll("button").forEach(J=>J.addEventListener("click",()=>{const S0=J.dataset.q;a.set("quality",S0),c.setQuality(Gs[S0]),M(),S(),p0(),lt(Gs[S0].label)}));const Y=de("s-time");Y.value=a.value.time,Y.addEventListener("change",()=>{a.set("time",Y.value),S()});const f0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[J,S0]of f0){const G0=de(J);G0.checked=!!a.value[S0],G0.addEventListener("change",()=>a.set(S0,G0.checked))}a.on((J,S0)=>{for(const[G0,K0]of f0)K0===S0&&(de(G0).checked=!!J[K0]);S0==="sound"&&(R.setEnabled(J.sound),J.sound&&R.start())});const y0=de("photo-views");for(const J of[...Pc,...pa,...xi,...wi,...gi]){const S0=document.createElement("button");S0.innerHTML="<b>"+J.id+"</b>"+J.label,S0.title=J.note+" ("+J.photo+")",S0.addEventListener("click",()=>{x0("play"),X0();const G0=Object.keys(No).find(K0=>No[K0].views.includes(J));G0===t?D(J):N0(G0,()=>D(J))}),y0.appendChild(S0)}const g0=de("t-compare");g0.addEventListener("change",()=>de("compare").hidden=!g0.checked);const M0=()=>{c.render(f,u,{time:performance.now()/1e3,dt:1/60});const J=n.toDataURL("image/jpeg",.92),S0=document.createElement("a"),G0=new Date,K0=et=>String(et).padStart(2,"0");S0.download="villacana-"+G0.getFullYear()+"-"+K0(G0.getMonth()+1)+"-"+K0(G0.getDate())+"T"+K0(G0.getHours())+"-"+K0(G0.getMinutes())+"-"+K0(G0.getSeconds())+".jpg",S0.href=J,S0.click(),lt("Still saved")};de("btn-save").addEventListener("click",M0),e.hud&&(E0=n2({source:"afterlight",scene:f,camera:u,canvas:n,ignoreObject:p.dome,standing:()=>({position:[I.x,I.y,I.z],view:"first"}),links:()=>({openUrl:new URL(i2(I,(C==null?void 0:C.id)??null),location.href).href,inspectUrl:new URL(Wc(I,(C==null?void 0:C.id)??null),location.href).href}),resetInput:()=>{V.clear(),m0=!1,h0.id=b0.id=-1,h0.x=h0.y=0},draw:()=>c.render(f,u,{time:performance.now()/1e3,dt:1/60}),onBusyChange:J=>{J&&document.pointerLockElement&&document.exitPointerLock()}}),E0.setEnabled(W==="play")),window.addEventListener("resize",M);const k0=de("veil");let $0=!1,L0=0;const rt=J=>new Promise(S0=>setTimeout(S0,J)),st=async(J,S0)=>{if(!$0){$0=!0,L0=performance.now(),k0.textContent=J,k0.classList.add("on");try{await rt(200),await S0()}finally{$0=!1,k0.classList.remove("on")}}},N0=(J,S0,G0)=>st(q[J]?"":"Opening "+No[J].name,async()=>{let K0;try{const et=!q[J];K0=await G(J),et&&R.add(K0.emitters)}catch(et){console.warn("Could not open "+J,et),G0==null||G0(),lt("Could not open "+No[J].name+". Check your connection");return}f.remove(E.group),f.add(K0.group),E=K0,t=J,C=s(),i=0,c.glareWorld=null,c.glareAmt=0,c.setAirBoxes(E.airs),S(),S0(),T(!0),I.apply(u,0,0),await l.compileAsync(f,u),l.shadowMap.needsUpdate=!0}),tt=(J,S0)=>I.teleport(J,S0,I.yaw*180/Math.PI,I.pitch*180/Math.PI),wt=()=>{if($0)return;const J=xh(t,I.x,I.z);if(J){N0(J.to,()=>tt(...J.spot),()=>tt(...J.back));return}const S0=bh(t,I.x,I.z,I.yaw);S0&&st("",()=>tt(...S0))};let xt=performance.now(),Vt=0,kt=0,Y0=0,ot=0,vt="",mt=0;const dt={camera:u,pipeline:c,scene:f,store:a,player:I,frames:0,fps:0,openPanel:W0,goHero:D,get world(){return E},get region(){return t},get moving(){return $0},builds:()=>q};window.__pilot=dt;const zt=J=>{const S0=Math.min(.1,(J-xt)/1e3);if(xt=J,$0&&k0.classList.contains("on")&&J-L0>200){requestAnimationFrame(zt);return}const G0=J/1e3;Nt.uTime.value=G0;const K0=a.value;if(Nt.uBounce.value+=((K0.bounce?1:0)-Nt.uBounce.value)*Math.min(1,S0*6),h.intensity=K0.flashlight?14:0,$0)I.speed=0;else if(W==="play"&&!O){const et=_t=>V.has(_t)?1:0;N.move.set(et("KeyD")-et("KeyA")+h0.x,et("KeyW")+et("ArrowUp")-et("KeyS")-et("ArrowDown")-h0.y),N.lookDX+=(et("ArrowRight")-et("ArrowLeft"))*S0*1.8,N.run=V.has("ShiftLeft")||V.has("ShiftRight")||Q||Math.hypot(h0.x,h0.y)>.95,N.crouch=H,I.update(S0,N,K0.motion),wt()}else W==="title"&&(N.lookDX=Math.sin(G0*.15)*6e-4,N.lookDY=0,N.move.set(0,0),I.update(S0,N,K0.motion));if(N.lookDX=0,N.lookDY=0,I.apply(u,O?0:K0.motion,G0),T(),p.follow(u),R.update(u.position.x,u.position.y,u.position.z,I.yaw,E.coverAt(I.x,I.z),G0),W==="play"&&e.hud){const et=No[t].place??Mh(I.x,I.z);et!==vt&&(vt=et,mt=G0,de("place").textContent=et),de("place").style.opacity=G0-mt<3.5?"1":"0"}E.motes.group.visible=K0.shafts,E.motes.bind(m,c.height/(2*Math.tan(u.fov*Math.PI/360))),c.render(f,u,{time:G0,dt:S0}),Vt++,ot++,Y0+=S0,Y0>1&&(kt=ot/Y0,ot=0,Y0=0),dt.frames=Vt,dt.fps=Math.round(kt),requestAnimationFrame(zt)};I.onStep=J=>R.step(E.surfaceAt(I.x,I.z),J,N.crouch),requestAnimationFrame(zt)}Sh().catch(e=>mc(String(e&&e.message?e.message:e)));export{Bt as M,vi as a,nh as b,fh as c,l1 as d,Ur as e,K3 as f,X3 as g,_e as h,Lo as i,qh as l,gt as m,ba as p,C0 as r,Pt as t,ue as x};
