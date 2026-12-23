const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-DFedtTin.js","./asset-r0oZAWzA.js","./RoundedBoxGeometry-BqKS22ci.js","./middle_pool-DND80pQC.js","./materials-DzRTmVqs.js","./materials-UxG7qVTZ.js","./modulepreload-polyfill-B5Qt9EMX.js","./junction_lawns-D1v9p2g0.js","./index-C_w8oVi8.js","./jorge-lane-IbyMsULx.js","./pool-levels-Do6nyDiB.js","./index-DCTd2h_S.js","./smooth-path-C1wkR2yf.js","./paseo-details-Bro48vMz.js","./catalog-Bga2cU80.js"])))=>i.map(i=>d[i]);
var Fc=Object.defineProperty;var Nc=(t,o,e)=>o in t?Fc(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var Gt=(t,o,e)=>Nc(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as Vr,a as te,c as Po,w as Rn,d as Ur,s as Bc,e as zs,g as un,l as Vc,f as As,m as an,h as Lo,i as er,n as Xe,j as Oe,k as Tn,G as Uc,o as ss,q as We,r as Za,t as Wn,u as L1,v as or,x as Es,y as $c,z as w1,A as Ee,B as Sa,C as Qo,D as sr,E as Hc,_ as Ka}from"./middle_pool-DND80pQC.js";import{V as ao,C as f0,b as X,D as Yc,R as j1,H as La,B as qo,F as we,O as Oc,S as F1,M as F0,c as N1,W as $r,L as Un,d as Te,e as Ve,U as x1,f as Xc,g as Zc,N as Kc,h as Jc,P as Qc,i as ti,j as ei,k as X0,I as To,l as oi,m as si,n as ni,o as ai,p as Xn,q as Hr,r as Yr,s as ri,t as ci,u as Ao,G as ho,v as ja,w as nr,a as ii,x as B1,y as Zn,Q as Ss,z as vs,A as li,E as fi,J as hi,K as V1,T as mo,X as Rs,Y as Or,Z as di,_ as xa,$ as Ro,a0 as Oo,a1 as ui,a2 as pi,a3 as $n,a4 as Bs,a5 as Xr,a6 as mi,a7 as ar,a8 as vi,a9 as gi,aa as wi,ab as xi,ac as bi,ad as yi}from"./asset-r0oZAWzA.js";import{c as Qe,d as es,a as eo,b as Fa,p as Mi,e as Ln,f as Ja,g as ws,l as rr,h as ba}from"./junction_lawns-D1v9p2g0.js";function Bo(t){let o=0;for(let e=0;e<t.length;e++){const n=t[e],s=t[(e+1)%t.length];o+=n[0]*s[1]-s[0]*n[1]}return o/2}function Ue(t,o,e){let n=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){const a=e[s][0],u=e[s][1],p=e[r][0],h=e[r][1];u>o!=h>o&&t<(p-a)*(o-u)/(h-u)+a&&(n=!n)}return n}function Zr(t,o,e,n,s,r){const a=s-e,u=r-n,p=a*a+u*u;let h=p>0?((t-e)*a+(o-n)*u)/p:0;return h=Math.max(0,Math.min(1,h)),Math.hypot(t-(e+h*a),o-(n+h*u))}function xs(t,o,e){let n=1/0;for(let s=0;s+1<e.length;s++)n=Math.min(n,Zr(t,o,e[s][0],e[s][1],e[s+1][0],e[s+1][1]));return n}function U1(t){let o=1/0,e=1/0,n=-1/0,s=-1/0;for(const r of t)o=Math.min(o,r[0]),e=Math.min(e,r[1]),n=Math.max(n,r[0]),s=Math.max(s,r[1]);return[o,e,n,s]}function Os(t){let o=0,e=0;for(const n of t)o+=n[0],e+=n[1];return[o/t.length,e/t.length]}function oe(t,o){const e=Math.hypot(o[0],o[1]),n=o[0]/e,s=o[1]/e;return{ox:t[0],oz:t[1],ax:n,az:s,cx:-s,cz:n}}function d0(t,o,e){const n=o-t.ox,s=e-t.oz;return[n*t.ax+s*t.az,n*t.cx+s*t.cz]}function K(t,o,e){return[t.ox+t.ax*o+t.cx*e,t.oz+t.az*o+t.cz*e]}const Do=(t,o,e)=>Math.max(o,Math.min(e,t)),St=(t,o,e)=>t+(o-t)*e,cr=(t,o,e)=>{const n=Do((e-t)/(o-t),0,1);return n*n*(3-2*n)},lo={axis:Vr.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},ne={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:te.end,stoneFrom:te.across[0]}},ir={along:8*ne.ramp.pitch-ne.gate,across:2*ne.ramp.pitch-(ne.ramp.crossPhase+1.5*ne.ramp.pitch)},Bt=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:lr,apron:Qa,lane:t1}=lo,Kr=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${lr.along.map(Bt)}));
  vec2 d = p - vec2(${lr.origin.map(Bt)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${Bt(lo.crossing)};
  pitch = apron ? ${Bt(Qa.pitch)} : ${Bt(t1.pitch)};
  edge = (apron ? ${Bt(Qa.edge)} : ${Bt(t1.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${Bt(lo.slot)} : ${Bt(lo.crossing)}),
              w.y + (apron ? ${Bt(Qa.crossPhase)} : ${Bt(t1.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${Bt(lo.slot)}) < ${Bt(lo.slotHalfBand)}
      || abs(w.x-${Bt(lo.crossing)}) < ${Bt(lo.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:fr,ramp:zi,porch:hr}=ne,Si=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${Bt(fr.phase)},0.);
  vec2 landing = (p + vec2(${Bt(ir.along)},${Bt(ir.across)}))
                  * (${Bt(fr.pitch)}/${Bt(zi.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${Bt(hr.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${Bt(hr.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,ki=`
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
`,Vs=oe(lo.axis.origin,lo.axis.along),bo=(t,o)=>d0(Vs,t,o),ke=(t,o)=>K(Vs,t,o),Jr=30,Pi=oe(Qe.foot,[Qe.toward[0]-Qe.foot[0],Qe.toward[1]-Qe.foot[1]]),$1=t=>K(Pi,Jr,-t),Na=bo(...$1(0))[0],pn=[[2,.85],[6.4,.95],[lo.slot,.57],[lo.crossing,.57],[Na,.6]];function rn(t){for(let o=1;o<pn.length;o++){const[e,n]=pn[o-1],[s,r]=pn[o];if(t<=s)return n+(r-n)*Math.max(0,(t-e)/(s-e))}return .6}function Ai(t,o){const[e,n]=bo(t,o);return e>=2&&e<Na&&Math.abs(n)<1.15?rn(e):void 0}function Ti(t,o){const[e,n]=bo(t,o);return e>=2.2&&e<Na+.35&&Math.abs(n)<(e<=11.45?.78:.69)}function b1(t,o){const[e,n]=bo(t,o);return e<25.6&&Math.abs(n)<2.3}function Ei(t,o){const[e,n]=bo(t,o);return e>14&&e<25.7&&n>0&&n<2.25}function Ii(t,o){const[e,n]=bo(t,o);return n>0&&n<1.25&&(Math.abs(e-17.48)<.93&&n>.67||Math.abs(e-22.83)<.86&&n>.54)}function Go(t){const o=t.map(e=>e.length);return()=>t.forEach((e,n)=>{e.length=o[n]})}const bs={x:-170.47,z:63.99,turn:-45,soil:.6},Qr=-.54,go=t=>t+Qr,He={x0:-125,x1:36,z0:-86,z1:103},Di={x0:-124,x1:34,z0:-84,z1:102},[ka,jn]=Po.wall.points,tc=Math.hypot(jn[0]-ka[0],jn[1]-ka[1]),jo=oe(jn,[jn[0]-ka[0],jn[1]-ka[1]]);function Re(t,o){return K(jo,t,-o)}function H1(t,o){const[e,n]=d0(jo,t,o);return[e,-n]}const e1=Rn.frame.origin,dr=Rn.frame.toward,Ts=oe(e1,[dr[0]-e1[0],dr[1]-e1[1]]);function ns(t,o){return K(Ts,t,o)}function Ci(t,o){return d0(Ts,t,o)}const Ba=t=>{const o=Ur.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},Va=Ur.mainParkingRing,Y1=Ba("picasso"),Pa=Ba("picasso-beach-lane"),mn=Ba("picasso-access"),O1=Ba("bolivia"),Fn=Pa[0],Aa=Pa[Pa.length-1],Ta=Math.hypot(Aa[0]-Fn[0],Aa[1]-Fn[1]),cn=oe(Fn,[Aa[0]-Fn[0],Aa[1]-Fn[1]]);function ta(t,o){return K(cn,t,-o)}function ec(t,o){const[e,n]=d0(cn,t,o);return[e,-n]}const Ua=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],Ws=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],Ea=Po.island.centre,oc=Po.island.radius,qi=Math.atan2(jo.az,jo.ax),ur=Math.atan2(-Ts.cz,-Ts.cx),pr=Math.atan2(-jo.az,-jo.ax),sc=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,n]=ns(t,.35);return{id:`west-n-${o}`,x:e,z:n,angle:ur,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,n]=ns(t,.35);return{id:`west-s-${o}`,x:e,z:n,angle:ur,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[-94,-84,-71,-58,-46,-34].map((t,o)=>{const e=o%2===0,[n,s]=Re(t,e?-10.8:-15.6);return{id:`centre-${o}`,x:n,z:s,angle:qi+(e?Math.PI/2:-Math.PI/2),length:4.25,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:pr,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:pr,length:3.9,width:1.72,height:1.46,seed:.78}],Hn=es.centreRowPalms.items.map(t=>t.at),_i=[[-36.86,27.53],[-44.13,15.56],[-39.8,12.9],[-32.5,24.9]],Gi=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],Ri=eo.parterre.corners,y1=zs.mouth.bollard;function st(t,o){let e=Bc(t,o)+Qr;const[n,s]=bo(t,o);if(n>=122&&n<=130&&Math.abs(s)<=4){const r=Do((128-n)/5,0,1);e=e+(-.27-e)*r*Do((4-Math.abs(s))/1.5,0,1)}return e}function Wi(t,o){const[e,n]=bo(t,o);return!!(e>=123&&e<=143&&Math.abs(n)<=5.5||t>=He.x0&&t<=He.x1&&o>=He.z0&&o<=He.z1&&(Ue(t,o,Va)||Ue(t,o,Ua)||Ue(t,o,Ws)||xs(t,o,mn)<=5.5||xs(t,o,Y1)<=7.5||xs(t,o,Pa)<=6.5||xs(t,o,O1)<=6))}function Li(t,o){if(!Wi(t,o))return;let e=st(t,o);const[n,s]=H1(t,o);n>=-1&&n<=28&&s>=0&&s<=1.55&&(e+=.12);const[r,a]=ec(t,o);return r>=0&&r<=Ta&&a>=-2.95&&a<=-1.65&&(e+=.12),e}function ji(t,o,e=.28){for(const n of sc){const s=t-n.x,r=o-n.z,a=Math.cos(n.angle),u=Math.sin(n.angle),p=s*a+r*u,h=-s*u+r*a;if(Math.abs(p)<n.length*.5+e&&Math.abs(h)<n.width*.5+e)return!0}return!1}function Fi(t,o){if(t<He.x0||t>He.x1||o<He.z0||o>He.z1)return!1;let e=!1;const[n,s]=bo(t,o);n>=122.3&&n<=141.5&&Math.abs(s)<(n<134?.68:1.55)&&(e=!0),!e&&xs(t,o,mn)<=.85&&(e=!0),!e&&(Ue(t,o,Va)||Ue(t,o,Ua))&&(e=!0),!e&&Ue(t,o,Ws)&&(e=!0),!e&&(xs(t,o,O1)<=2.3||xs(t,o,Y1)<=2.75)&&(e=!0);const[r,a]=ec(t,o);if(!e&&r>=-1.5&&r<=Ta+1.2&&a>=-2.7&&a<=1.45&&(e=!0),!e)return!1;const[u,p]=H1(t,o);if(u>=-tc-.25&&u<=.35&&Math.abs(p)<.45)return!1;const[h,d]=Ci(t,o);if(!(h>=74.7&&h<=78.3)&&h>=.5&&h<=105.5&&Math.abs(d-3.2)<.42||Math.hypot(t-Ea[0],o-Ea[1])<oc+.35)return!1;for(const[c,f]of Hn)if(Math.hypot(t-c,o-f)<.85)return!1;return!(Ue(t,o,_i)||Ue(t,o,Gi)||Ue(t,o,Ri)||ji(t,o)||Math.hypot(t-y1[0],o-y1[1])<.48)}const Nn=93.6,En=Nn-Fa.end,K0=-.27,In=-Fa.across[0],Ls=Fa.risers.map(t=>Nn-t),ln=71.7,vn=123;function sn(t,o){return o<In?K0*Ls.filter(e=>t>e).length/Ls.length:K0*Do((t-En)/Fa.end,0,1)}function Ni(t,o){const[e,n]=bo(t,o);return e>=ln&&e<=vn&&Math.abs(n)<=.95?sn(e,n):e>=94.6&&e<=96.6&&n>=-2&&n<-.95?K0:Li(t,o)}function Bi(t,o){const[e,n]=bo(t,o);return e>=64&&e<=vn+.25&&Math.abs(n)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&n>-1.76&&n<0||Fi(t,o)}function o1(t,o){const[e,n]=ke(t,o);return{x:e,z:n}}const Vi=[[26,-.45,1.5],[29.7,-.45,1.5]],us=oe(un.center,un.forward),as=(t,o)=>K(us,t,o),nc=(t,o)=>d0(us,t,o),{beds:Ui,openings:$i,doorway:s1,paving:M1}=Vc,z1=[...M1.sections,...Vi],gn=z1.slice(1).flatMap(([t,o,e],n)=>{const[s,r,a]=z1[n];return s<t?[{a:s,b:t,l:r,r:o,t:a,s:e}]:[]});function mr(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,n]=nc(t,o),s=.23;if(e<-7.6||e>z1.at(-1)[0]-s)return!1;if(e<.35)return Math.abs(n)<un.opening/2-s;const r=gn.find(u=>e<=u.b),a=(e-r.a)/(r.b-r.a);return n>r.l+(r.r-r.l)*a+s&&n<r.t+(r.s-r.t)*a-s}const ac=$i.map(t=>{const[o,e]=t.facade,n=e[0]-o[0],s=e[1]-o[1],r=oe(o,[n,s]);return{...t,frame:r,mid:Math.hypot(n,s)*t.at}}),Le=oe([...ne.origin],[...ne.along]),qe=ne.end,Dn=[0,10,18,20.78,22.212226,23.61,29.5,qe],po=t=>-.88552083*Math.max(0,(t-29.5)/(qe-29.5)),Ko=(t,o=0)=>K(Le,t,o+po(t)),n1=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(ne.gate-ne.ramp.end)/13.2];function pe(t){const o=Math.max(1,Dn.findIndex(e=>e>=t));return n1[o-1]+(n1[o]-n1[o-1])*(t-Dn[o-1])/(Dn[o]-Dn[o-1])}function $a(t,o){const[e,n]=d0(Le,t,o);return[e,n-po(e)]}function Hi(t,o){const[e,n]=$a(t,o);if(Math.abs(e-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(e>=-1e-7&&e<=qe&&Math.abs(n)<=1)return pe(e)}function Yi(t,o){const[e,n]=$a(t,o);if(!(e<-.5||e>qe||Math.abs(n)>1.5))return Math.abs(e-22.212226)<.77&&n<-.74?!0:e>=-1e-7&&Math.abs(n)<(e>qe-.45?.61:.77)}const Oi=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,n])=>[[t,e],[o,e],[o,n],[t,n]].map(([s,r])=>K(Le,s,r)));function Xi(t,o){const[e,n]=d0(Le,t,o);return e>11&&e<34.6&&n>-4.2&&n<5.4}const Zi=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,n,s])=>{const[r,a]=Ko(Number(o));return{id:"W2-"+t,label:String(s),photo:"IMG_"+t,x:r,z:a,yaw:Number(e),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),Ki=[{s:11.45,c:-2.34,y:2.29,nx:-Le.ax,nz:-Le.az},{s:26.68,c:1.04,y:2.03,nx:-Le.cx,nz:-Le.cz}].map(({s:t,c:o,y:e,nx:n,nz:s})=>{const[r,a]=K(Le,t,o);return{x:r,y:e,z:a,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),Cn={x0:-186,x1:-117,z0:10,z1:126},Ji={x0:-250,x1:-100,z0:-20,z1:140},Qi=36.4552,t2=-5.05,[e2,o2]=as(-1.45,0),[s2,n2]=as(12,.14),S1=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...Zi,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...o1(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...o1(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...o1(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:e2,z:o2,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:s2,z:n2,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function a2(t){if(!t)return null;const o=t.toUpperCase();return S1.find(e=>e.id===o)??null}const gs={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},ea={grain:.019,halo:.032,fringe:0,distort:.103},vr={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function r2(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),n=s=>{const r=t.get(s);return r?Number(r):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in gs?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:n("w"),h:n("h"),debug:t.get("debug")}}const Sn=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function oa(){const t=new Yc(new Uint16Array(4),1,1,1);return t.format=j1,t.type=La,t.needsUpdate=!0,t}const C0={uTime:{value:0},uSunDir:{value:new X(0,1,0)},uSunColor:{value:new f0(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new f0(.8,.6,.4)},uSkyZenith:{value:new f0(.1,.2,.4)},uSkyMid:{value:new f0(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new f0(1,.5,.2)},uSkyGround:{value:new f0(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:oa()},uProbeB:{value:oa()},uProbeC:{value:oa()},uProbeD:{value:oa()},uProbeOrigin:{value:new X(0,0,0)},uProbeSize:{value:new X(1,1,1)},uProbeOn:{value:0},uPcss:{value:new ao(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new ao(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new ao(0,0,-100,1))},uGroundBounce:{value:new f0(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new ao(0,0,0,0))},uSkyWarm:{value:0}},X1=new qo;X1.setAttribute("position",new we([-1,-1,0,3,-1,0,-1,3,0],3));X1.setAttribute("uv",new we([0,0,2,0,0,2],2));const c2="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Kn=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,i2=new Oc(-1,1,1,-1,0,1),rc=new F1,Z1=new F0(X1,void 0);Z1.frustumCulled=!1;rc.add(Z1);function Vo(t,o,e={}){return new N1({vertexShader:c2,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Uo(t,o,e){Z1.material=o,t.setRenderTarget(e),t.render(rc,i2)}function Jo(t,o,e={}){return new $r(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:La,format:j1,minFilter:Un,magFilter:Un,depthBuffer:!1,generateMipmaps:!1,...e})}const l2=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Kn}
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
}`,f2=`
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
}`;class h2{constructor(o,e){Gt(this,"rt");Gt(this,"tmp");Gt(this,"gtao");Gt(this,"blur");Gt(this,"frame",0);this.rt=Jo(o,e,{type:x1}),this.tmp=Jo(o,e,{type:x1}),this.gtao=Vo(l2,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Ve},uProj:{value:new Ve},uRes:{value:new Te(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Vo(f2,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new Te(1/o,1/e)},uProjInv:{value:new Ve}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,n,s){const r=this.gtao.uniforms;r.tDepth.value=n,r.tG.value=s,r.uProjInv.value.copy(e.projectionMatrixInverse),r.uProj.value.copy(e.projectionMatrix),r.uFrame.value=this.frame++%16,Uo(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(e.projectionMatrixInverse),Uo(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const d2=`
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
}`,u2=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class p2{constructor(o,e){Gt(this,"down",[]);Gt(this,"up",[]);Gt(this,"downMat");Gt(this,"upMat");Gt(this,"levels",5);this.downMat=Vo(d2,{tSrc:{value:null},uTexel:{value:new Te},uClamp:{value:40}}),this.upMat=Vo(u2,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new Te},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(Jo(o/s,e/s)),this.up.push(Jo(o/s,e/s))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,n,s){let r=e,a=n,u=s;for(let m=0;m<this.levels;m++)this.downMat.uniforms.tSrc.value=r,this.downMat.uniforms.uTexel.value.set(1/a,1/u),Uo(o,this.downMat,this.down[m]),r=this.down[m].texture,a=this.down[m].width,u=this.down[m].height;let p=this.down[this.levels-1].texture,h=this.down[this.levels-1].width,d=this.down[this.levels-1].height;for(let m=this.levels-1;m>=0;m--)this.upMat.uniforms.tLow.value=p,this.upMat.uniforms.tHigh.value=this.down[m].texture,this.upMat.uniforms.uTexel.value.set(1/h,1/d),this.upMat.uniforms.uMix.value=m===this.levels-1?0:.85,Uo(o,this.upMat,this.up[m]),p=this.up[m].texture,h=this.up[m].width,d=this.up[m].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const m2=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Kn}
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
}`,v2=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${Kn}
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
}`,g2=`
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
}`;class w2{constructor(o,e){Gt(this,"merged");Gt(this,"ldr");Gt(this,"fxaa");Gt(this,"merge");Gt(this,"comp");this.merged=Jo(o,e,{generateMipmaps:!0,minFilter:Xc}),this.ldr=Jo(o,e,{type:x1}),this.fxaa=Vo(g2,{tSrc:{value:null},uRes:{value:new Te(o,e)}}),this.merge=Vo(m2,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new Te(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new ao(0,0,0,0)},uGRes:{value:new Te(o,e)}}),this.comp=Vo(v2,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new Te(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:ea.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:ea.halo},uFringe:{value:ea.fringe},uDistort:{value:ea.distort},uAutoExp:{value:1},uSunUV:{value:new X},uSunCol:{value:new f0},uFlare:{value:1},uGlare:{value:new X},uWarm:C0.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,n,s){this.merge.uniforms.uHazeCol.value.set(o,e,n,s)}mergeInputs(o,e,n,s,r,a,u,p,h){const d=this.merge.uniforms;d.tDepth.value=u??null,p&&(d.uNear.value=p.near,d.uFar.value=p.far),h&&d.uShaftRes.value.copy(h),d.tColor.value=e,d.tG.value=n,d.tAO.value=s,d.tShaft.value=r,d.tSSR.value=a,d.uAO.value=s?1:0,d.uShaft.value=r?1:0,d.uSSR.value=a?1:0,Uo(o,this.merge,this.merged)}finish(o,e,n,s,r){const a=this.comp.uniforms;a.uSunUV.value.copy(r.sunUV),a.uSunCol.value.copy(r.sunCol),a.uFlare.value=r.flare,r.glare?a.uGlare.value.copy(r.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=n,a.tExp.value=s,a.tG.value=r.gbuf,a.uCourt.value=r.court,a.uEV.value=r.ev,a.uBodycam.value=r.bodycam,a.uSharp.value=r.sharp,a.uGrain.value=r.grain,a.uTime.value=r.time,a.uTone.value=r.tone,a.uAutoExp.value=r.auto?1:0,Uo(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Uo(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const x2=`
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
}`;class b2{constructor(){Gt(this,"a",Jo(1,1));Gt(this,"b",Jo(1,1));Gt(this,"mat");Gt(this,"first",1);this.mat=Vo(x2,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new Te(1,1)}})}get texture(){return this.a.texture}render(o,e,n,s,r,a){const u=this.mat.uniforms;u.tColor.value=e,u.tG.value=a,u.tPrev.value=this.a.texture,u.uDt.value=Math.min(r,.1),u.uFirst.value=this.first,u.uSize.value.set(n,s),this.first=0,Uo(o,this.mat,this.b);const p=this.a;this.a=this.b,this.b=p}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Se={segments:24,rectangles:8,mats:4,air:4};function wn(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function Zs(t){return{value:Array.from({length:t},()=>new ao(0,0,0,0))}}function sa(t,o){const e=new Map;for(const n of t){if(!n.id||e.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);e.set(n.id,n)}return e}function y2(t){const o=sa(t,"section"),e=new Map;let n=0,s=0,r=0;for(const x of o.values()){e.set(x.id,sa(x.lanes,x.id+" lane")),sa(x.rectangles,x.id+" rectangle"),sa(x.mats,x.id+" mat");for(const v of x.lanes){if(v.pts.length<2)throw Error(`Empty lane ${x.id}/${v.id}`);n+=v.pts.length-1}s+=x.rectangles.length,r+=x.mats.length}wn("lane segments",n,Se.segments),wn("rectangles",s,Se.rectangles),wn("mats",r,Se.mats);const a=Zs(Se.segments),u=Zs(Se.segments),p=Zs(Se.rectangles),h=Zs(Se.rectangles),d=Zs(Se.rectangles),m=Zs(Se.mats),c={value:new ao(0,0,0,0)};let f=0,l=0,i=0;for(const x of o.values()){const v=e.get(x.id);for(const w of[...v.keys()].sort()){const y=v.get(w);let M=0;for(let S=1;S<y.pts.length;S++){const[z,b]=y.pts[S-1],[k,E]=y.pts[S],D=Math.hypot(k-z,E-b);if(!(D>0&&Number.isFinite(D)&&y.hw>0))throw Error(`Invalid segment ${x.id}/${w}/${S-1}`);a.value[f].set(z,b,k,E),u.value[f++].set(y.hw,y.front,M,y.kind),M+=D}}for(const w of x.rectangles)p.value[l].set(w.f.ox,w.f.oz,w.f.ax,w.f.az),h.value[l].set(w.a0,w.a1,w.c0,w.c1),d.value[l++].set(w.kind,w.y,0,0);for(const w of x.mats)m.value[i].set(w.x,w.z,w.along,w.angle),c.value.setComponent(i++,w.across)}function g(x,v,w){var M,S;const y=(S=(M=e.get(x))==null?void 0:M.get(v))==null?void 0:S.pts;if(!(y!=null&&y[w])||!y[w+1])throw Error(`Missing paving axis ${x}/${v}/${w}`);return{value:new ao(...y[w],...y[w+1])}}return{segment:g,uniforms:{uLaneA:a,uLaneB:u,uRectA:p,uRectB:h,uRectC:d,uMatA:m,uMatAcross:c}}}const M2=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${Se.air}]; uniform vec4 uAirB[${Se.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Kn}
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
  for (int i = 0; i < ${Se.air}; i++) {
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
  for (int i = 0; i < ${Se.air}; i++) {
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
}`;class z2{constructor(o,e,n,s){Gt(this,"rt");Gt(this,"mat");Gt(this,"frame",0);Gt(this,"invVP",new Ve);wn("shaft air boxes",s.length,Se.air),this.rt=Jo(o,e);const r=Array.from({length:Se.air},()=>new ao),a=Array.from({length:Se.air},()=>new ao);s.forEach((u,p)=>{r[p].set(u.cx,u.cz,u.halfLen,u.halfWidth),a[p].set(u.ax,u.az,u.density,u.height)}),this.mat=Vo(M2,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Ve},uCam:{value:new X},uSunDir:{value:new X},uSunColor:{value:new f0},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:r},uAirB:{value:a}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,s,r,a){const u=s.shadow.map;if(!u)return!1;const p=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),p.tDepth.value=n,p.tShadow.value=u.texture,p.uShadowMat.value.copy(s.shadow.matrix),p.uCam.value.copy(e.position),p.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),p.uSunColor.value.copy(r),p.uFrame.value=this.frame++%32,p.uTime.value=performance.now()/1e3,p.uNear.value=e.near,p.uFar.value=e.far,p.uGain.value=a,p.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,Uo(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const S2=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Kn}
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
}`;class k2{constructor(o,e,n){Gt(this,"rt");Gt(this,"mat");Gt(this,"frame",0);this.rt=Jo(o,e),this.mat=Vo(S2,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Ve},uProjInv:{value:new Ve},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,s,r){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=s,a.tG.value=r,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,Uo(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const P2=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class A2{constructor(o,e){Gt(this,"renderer");Gt(this,"sceneRT");Gt(this,"width",2);Gt(this,"height",2);Gt(this,"preset",gs.balanced);Gt(this,"caps");Gt(this,"ao",null);Gt(this,"shafts",null);Gt(this,"ssr",null);Gt(this,"bloom");Gt(this,"exposure",new b2);Gt(this,"comp");Gt(this,"debugMat",Vo(P2,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Gt(this,"airs",[]);Gt(this,"sun",null);Gt(this,"sunColor",new f0(1,1,1));Gt(this,"shaftGain",1);Gt(this,"flare",1);Gt(this,"glareWorld",null);Gt(this,"glareAmt",0);Gt(this,"glareV",new X);Gt(this,"hazeDensity",.03);Gt(this,"hazeScale",1.1);Gt(this,"preRender",[]);Gt(this,"debug",null);Gt(this,"fixedExposure",null);Gt(this,"viewEV",0);Gt(this,"sunUV",new X);Gt(this,"sunTmp",new X);Gt(this,"camera",null);Gt(this,"shaftResV",new Te(1,1));this.settings=e;const n=new Zc({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=Kc,n.outputColorSpace=Jc,n.shadowMap.enabled=!0,n.shadowMap.type=Qc,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),r=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:r,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:r?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=C0.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,e,n,s=1){let r=o*n,a=e*n;const u=this.preset.maxPixels,p=Math.min(1,Math.sqrt(u/(r*a)))*s;r=Math.max(2,Math.round(r*p)),a=Math.max(2,Math.round(a*p)),!(r===this.width&&a===this.height&&this.sceneRT)&&(this.width=r,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(r,a,!1),this.build())}build(){var h,d,m,c;const o=this.width,e=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(h=this.sceneRT)==null||h.dispose();const r=new ti(o,e);r.type=ei,this.sceneRT=new $r(o,e,{type:La,format:j1,count:2,samples:s,minFilter:Un,magFilter:Un,depthBuffer:!0,depthTexture:r,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=f=>[Math.max(2,Math.round(o*f)),Math.max(2,Math.round(e*f))];if((d=this.ao)==null||d.dispose(),this.ao=null,n.gtao!=="off"){const[f,l]=a(n.gtao==="half"?.5:1);this.ao=new h2(f,l)}(m=this.shafts)==null||m.dispose();const[u,p]=a(n.rayScale);if(this.shafts=new z2(u,p,n.steps,this.airs),(c=this.ssr)==null||c.dispose(),this.ssr=null,n.ssr!=="off"){const[f,l]=a(n.ssr==="half"?.5:1);this.ssr=new k2(f,l,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new p2(o,e),this.comp?this.comp.resize(o,e):this.comp=new w2(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,n){const s=this.renderer,r=this.settings();for(const c of this.preRender)c(s,o,e);this.camera=e,C0.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,e);const a=this.sceneRT.depthTexture,u=this.sceneRT.textures[0],p=this.sceneRT.textures[1];let h=null;this.ao&&r.ao&&(this.ao.render(s,e,a,p),h=this.ao.rt.texture);let d=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(s,e,a,this.sun,this.sunColor,this.shaftGain)&&(d=this.shafts.rt.texture);let m=null;this.ssr&&r.reflections&&(this.ssr.render(s,e,u,a,p),m=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,u,p,h,d,m,a,e,this.shaftRes()),this.finishFrom(this.comp.merged.texture,n,r),s.setRenderTarget(null)}finishFrom(o,e,n){var u;const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const p=this.debugMat.uniforms;let h=o;p.uMode.value=0,this.debug==="ao"&&this.ao?(h=this.ao.rt.texture,p.uMode.value=0):this.debug==="shafts"&&this.shafts?(h=this.shafts.rt.texture,p.uMode.value=2,p.uScale.value=1):this.debug==="g"?(h=this.sceneRT.textures[1],p.uMode.value=2,p.uScale.value=1):this.debug==="depth"?(h=this.sceneRT.depthTexture,p.uMode.value=1):this.debug==="ssr"&&this.ssr?(h=this.ssr.rt.texture,p.uMode.value=2):this.debug==="bloom"?(h=this.bloom.output,p.uMode.value=2,p.uScale.value=1):this.debug==="hdr"&&(h=this.sceneRT.textures[0],p.uMode.value=2,p.uScale.value=.3),p.tSrc.value=h,Uo(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const p=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),h=p.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new X(0,0,-1).applyQuaternion(this.camera.quaternion).dot(p)>0&&Math.abs(h.x)<.98&&Math.abs(h.y)<.98&&this.sunUV.set(h.x*.5+.5,h.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const p=this.glareWorld.clone().project(this.camera),h=this.glareWorld.clone().sub(this.camera.position),d=new X(0,0,-1).applyQuaternion(this.camera.quaternion);h.dot(d)>0&&Math.abs(p.x)<.95&&Math.abs(p.y)<.95&&this.glareV.set(p.x*.5+.5,p.y*.5+.5,this.glareAmt)}const r=(u=this.camera)==null?void 0:u.position,a=r&&n.time==="midday"&&n.tone==="filmic"&&this.fixedExposure===null?1-X0.smoothstep(Math.hypot(r.x+151.8,r.z-58.4),3.1,7):0;this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{court:a,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const n=this.renderer,s=this.settings();for(const m of this.preRender)m(n,o,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,e);const r=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let p=null;this.ao&&s.ao&&(this.ao.render(n,e,r,u),p=this.ao.rt.texture);let h=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,e,r,this.sun,this.sunColor,this.shaftGain)&&(h=this.shafts.rt.texture);let d=null;return this.ssr&&s.reflections&&(this.ssr.render(n,e,a,r,u),d=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,u,p,h,d,r,e,this.shaftRes()),this.comp.merged.texture}}const Zo=Math.PI/180;function T2(t,o,e){const s=t.getTime()/864e5+24405875e-1-2451545,r=(280.46+.9856474*s)%360,a=(357.528+.9856003*s)%360*Zo,u=(r+1.915*Math.sin(a)+.02*Math.sin(2*a))*Zo,p=(23.439-4e-7*s)*Zo,h=Math.asin(Math.sin(p)*Math.sin(u)),d=Math.atan2(Math.cos(p)*Math.sin(u),Math.cos(u)),c=((280.46061837+360.98564736629*s)%360+e)*Zo-d,f=o*Zo,l=Math.sin(f)*Math.sin(h)+Math.cos(f)*Math.cos(h)*Math.cos(c),i=Math.asin(l),g=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(f)-Math.tan(h)*Math.cos(f))+Math.PI;return{elevation:i/Zo,azimuth:(g/Zo%360+360)%360}}function E2(t){const o=t.elevation*Zo,e=t.azimuth*Zo;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function I2(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*Zo)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(a=>Math.exp(-a*e)),r=Math.max(...s);return[s[0]/r,s[1]/r,s[2]/r]}const D2={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},fn={el:NaN,az:NaN},ys={el:NaN,az:NaN};function gr(t){const o=D2[t],e=T2(new Date(o.when),Qi,t2);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(ys.el)&&Number.isFinite(ys.az)&&(e.elevation=ys.el,e.azimuth=ys.az),Number.isFinite(fn.el)&&(e.elevation=fn.el),Number.isFinite(fn.az)&&(e.azimuth=fn.az);const n=E2(e),s=new X(n[0],n[1],n[2]).normalize(),r=I2(t==="golden"?Math.min(e.elevation,C0.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new f0(r[0],r[1],r[2]);return C0.uSunDir.value.copy(s),C0.uSunColor.value.copy(a),C0.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),C0.uSkyHorizon.value.setRGB(...o.horizon),C0.uSkyMid.value.setRGB(...o.mid),C0.uSkyZenith.value.setRGB(...o.zenith),C0.uSkyGlow.value.setRGB(...o.glow),C0.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:s,colour:a}}const C2=`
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
}`,q2=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,wr=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${C2}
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
}`;function xr(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const n=t?wr:wr.replace("layout(location = 1) out highp vec4 gNormal;","");return new N1({vertexShader:q2,fragmentShader:n,defines:e,uniforms:{uSunDir:C0.uSunDir,uSunColor:C0.uSunColor,uSkyHorizon:C0.uSkyHorizon,uSkyMid:C0.uSkyMid,uSkyGain:t?C0.uSkyGain:{value:1},uExpTex:C0.uExpTex,uSkyZenith:C0.uSkyZenith,uSkyGlow:C0.uSkyGlow,uSkyGround:C0.uSkyGround,uSkyWarm:C0.uSkyWarm,uDisc:{value:60}},side:ai,depthWrite:!1,depthTest:!1,toneMapped:!1})}class _2{constructor(o){Gt(this,"dome");Gt(this,"cubeRT");Gt(this,"cubeCam");Gt(this,"capScene",new F1);Gt(this,"pmrem");Gt(this,"envRT",null);this.renderer=o;const e=new To(1,3);this.dome=new F0(e,xr(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new F0(e,xr(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new oi(128,{type:La,generateMipmaps:!1}),this.cubeCam=new si(.1,10,this.cubeRT),this.pmrem=new ni(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class G0{constructor(){Gt(this,"pos",[]);Gt(this,"nor",[]);Gt(this,"uv",[]);Gt(this,"idx",[]);Gt(this,"seeds",[]);Gt(this,"seed",0);Gt(this,"extra",{});Gt(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,n,s,r){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const u of Object.keys(this.extra)){const p=this.extraSize[u],h=r&&r[u]?r[u]:new Array(p).fill(0);for(let d=0;d<p;d++)this.extra[u].push(h[d])}return a}tri(o,e,n){this.idx.push(o,e,n)}quad(o,e,n,s,r=0,a=0,u){const p=bn(o,e,s),h=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),d=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),m=this.vertex(o,p,r,a,u),c=this.vertex(e,p,r+h,a,u),f=this.vertex(n,p,r+h,a+d,u),l=this.vertex(s,p,r,a+d,u);this.tri(m,c,f),this.tri(m,f,l)}quadUV(o,e,n,s,r,a,u,p){const h=bn(o,e,s),d=this.vertex(o,h,r[0],r[1]),m=this.vertex(e,h,a[0],a[1]),c=this.vertex(n,h,u[0],u[1]),f=this.vertex(s,h,p[0],p[1]);this.tri(d,m,c),this.tri(d,c,f)}box(o,e,n,s,r,a){this.quad([o,e,a],[s,e,a],[s,r,a],[o,r,a],o,e),this.quad([s,e,n],[o,e,n],[o,r,n],[s,r,n],-s,e),this.quad([s,e,a],[s,e,n],[s,r,n],[s,r,a],a,e),this.quad([o,e,n],[o,e,a],[o,r,a],[o,r,n],-n,e),this.quad([o,r,a],[s,r,a],[s,r,n],[o,r,n],o,-a),this.quad([o,e,n],[s,e,n],[s,e,a],[o,e,a],o,n)}obox(o,e,n,s,r,a,u,p){const h=-s,d=n,m=r/2,c=a/2,f=(w,y)=>[o+n*w+h*y,e+s*w+d*y],l=f(-m,-c),i=f(m,-c),g=f(m,c),x=f(-m,c),v=(w,y)=>this.quad([w[0],u,w[1]],[y[0],u,y[1]],[y[0],p,y[1]],[w[0],p,w[1]],0,u);v(i,l),v(g,i),v(x,g),v(l,x),this.quad([l[0],p,l[1]],[x[0],p,x[1]],[g[0],p,g[1]],[i[0],p,i[1]],0,0)}horizontal(o,e,n=!0,s,r=[]){const a=[...o];for(const c of r)a.push(...c);const u=o.map(c=>new Te(c[0],c[1])),p=r.map(c=>c.map(f=>new Te(f[0],f[1]))),h=Xn.triangulateShape(u,p),d=n?[0,1,0]:[0,-1,0],m=this.vertexCount;for(const c of a){const f=s?s(c[0],c[1]):[c[0],c[1]];this.vertex([c[0],e,c[1]],d,f[0],f[1])}for(const c of h){const f=a[c[0]],l=a[c[1]],i=a[c[2]];(l[0]-f[0])*(i[1]-f[1])-(l[1]-f[1])*(i[0]-f[0])<0===n?this.tri(m+c[0],m+c[1],m+c[2]):this.tri(m+c[0],m+c[2],m+c[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+e)}build(){const o=new qo;o.setAttribute("position",new we(this.pos,3)),o.setAttribute("normal",new we(this.nor,3)),o.setAttribute("uv",new we(this.uv,2)),o.setAttribute("aSeed",new we(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new we(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new Hr(this.idx,1):new Yr(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function bn(t,o,e){const n=o[0]-t[0],s=o[1]-t[1],r=o[2]-t[2],a=e[0]-t[0],u=e[1]-t[1],p=e[2]-t[2];let h=s*p-r*u,d=r*a-n*p,m=n*u-s*a;const c=Math.hypot(h,d,m)||1;return h/=c,d/=c,m/=c,[h,d,m]}const G2=`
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
`,R2=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,W2=`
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
    vec2 footPos = vec2(${Qe.foot.join(",")});
    vec2 climb = normalize(vec2(${Qe.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${Qe.foot.join(",")});
      vec2 up = normalize(vec2(${Qe.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${As.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${As.axis.along.join(",")}));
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
`;function w0(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new ri({...o,clearcoat:1}):new ci(o);return e.shadowSide=Ao,e.onBeforeCompile=n=>{if(n.uniforms.uTime=C0.uTime,n.uniforms.uWind=C0.uWind,n.uniforms.uSunDir=C0.uSunDir,n.uniforms.uSunColor=C0.uSunColor,n.uniforms.uBounce=C0.uBounce,n.uniforms.uProbeOn=C0.uProbeOn,n.uniforms.uProbeA=C0.uProbeA,n.uniforms.uProbeB=C0.uProbeB,n.uniforms.uProbeC=C0.uProbeC,n.uniforms.uProbeD=C0.uProbeD,n.uniforms.uProbeOrigin=C0.uProbeOrigin,n.uniforms.uProbeSize=C0.uProbeSize,n.uniforms.uPcss=C0.uPcss,n.uniforms.uFlash=C0.uFlash,n.uniforms.uCoverA=C0.uCoverA,n.uniforms.uCoverB=C0.uCoverB,n.uniforms.uGroundBounce=C0.uGroundBounce,n.uniforms.uSkyWarm=C0.uSkyWarm,t.uniforms)for(const h of Object.keys(t.uniforms))n.uniforms[h]=t.uniforms[h];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${R2}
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
          }`));let s=n.fragmentShader;s=s.replace("#include <common>",`#include <common>
${G2}
${t.surface}`),s=s.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${t.alphaTest?`if (diffuseColor.a < ${t.alphaTest.toFixed(3)}) discard;`:""}`),s=s.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),s=s.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),s=s.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),s=s.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),s=s.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`);const a=t.key==="stucco"||t.key==="stuccoWarm"?"ELENA_LIME":t.key==="painted"?"ELENA_JAMB":t.key==="terracotta"?"ELENA_LANDING":t.key==="timberDark"?"ELENA_RAIL":t.key==="leaves"||t.key==="foliagecore"?"ELENA_UNDERPLANT":t.key==="ground"||t.key==="elena-corner-drain"?"ELENA_CROSSING":"",p=(t.key==="painted"||t.key==="ground"||t.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+W2;s=s.replace("#include <lights_fragment_maps>",a?`#define ${a}
`+p:p),s=s.replace("#include <opaque_fragment>",`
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
       ${t.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${t.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),s=s.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=s},e.customProgramCacheKey=()=>t.key,e}function Ot(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Cs(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function T(t,o,e){return o+(e-o)*t()}function S0(t,o,e){const[n,s]=ke(t,o);return new X(n,e,s)}const Me=t=>[t.x,t.y,t.z];function Tt(t,o,e,n,s=n,r=6){const a=e.clone().sub(o).normalize(),u=a.clone().cross(Math.abs(a.y)>.9?new X(1,0,0):new X(0,1,0)).normalize(),p=a.clone().cross(u),h=d=>u.clone().multiplyScalar(Math.cos(d*2*Math.PI/r)).addScaledVector(p,Math.sin(d*2*Math.PI/r));for(let d=0;d<r;d++){const m=h(d),c=h(d+1);if(r>=6&&n>=.01)for(const[f,l,i]of[[o,n,-1],[e,s,1]]){const g=Me(a.clone().multiplyScalar(i)),x=t.vertex(Me(f),g,0,0),v=w=>t.vertex(Me(f.clone().addScaledVector(w,l)),g,w.dot(u)*l,w.dot(p)*l);t.tri(x,v(i>0?m:c),v(i>0?c:m))}t.quad(Me(o.clone().addScaledVector(m,n)),Me(o.clone().addScaledVector(c,n)),Me(e.clone().addScaledVector(c,s)),Me(e.clone().addScaledVector(m,s)))}}const ls=(t,o,e)=>new X(o*Math.cos(t),e,o*Math.sin(t));function Ha(t,o,e,n){function s(p,h,d){e(p,h,.005,.0015,3);const m=t()*.5;for(let c=0;c<11;c++){const f=c*2.4+h.x*.9,l=c%2===0||o>=.75,i=.06+t()*.085,g=.023+t()*.025,x=.035+t()*.086,v=.045+t()*.075,w=m+.18*t();l&&n(p.clone().lerp(h,c/10),f,i,g,x,v,w)}if(d&&t()<.34)for(let c=0;c<6;c++)n(h,c*1.047,.044,.03,.055+t()*.029,.025,d)}function r(p,h,d,m,c=0){for(let f=0;f<8;f++){const l=f*2.4+h,i=p.clone().add(ls(l,m*.58,d*(.34+t()*.31)));e(p,i,.017,.006,5);for(let g=0;g<5;g++){const x=l+g*.91-1.82,v=i.clone().add(ls(x,m*(.34+t()*.45),d*(.08+t()*.35)));s(i,v,c)}}}function a(p,h,d,m){e(p,h,.026,.017),e(h,d,.018,.009);for(let c=0;c<8;c++){const f=d.clone().lerp(h,t()**2),l=f.clone().add(ls(2.4*c,.19+t()*.24,t()*.45-.12));e(f,l,.009,.004,4);for(let i=0;i<4;i++)s(l,l.clone().add(ls(i*1.57,.12+t()*.15,t()*.43-.22)),m)}}function u(p,h,d){e(p,h,.133,.085,9);for(const m of d)e(h,m,.078,.051,9);for(let m=0;m<13;m++){const c=d[m%d.length],f=c.clone().add(ls(m*2.4,.23+t()*.23,.04+t()*.2)),l=f.clone().add(ls(m*2.4+.38,.39+t()*.64,.11+t()*.84));e(c,f,.042,.03),e(f,l,.03,.013);for(let i=0;i<12;i++){const g=l.clone().add(ls(i*2.4,.52,t()*.83-.31));e(l,g,.014,.004,4);for(let x=0;x<6;x++)s(g,g.clone().add(ls(x,.28,t()*.55-.26)),0)}}}return{climber:a,shrub:r,tree:u}}const br=new X(0,1,0),na=(t,o,e)=>new X(o*Math.cos(t),e,o*Math.sin(t));function L2(t,o){const e=new ho;e.name="W1-planting";let n=Ot(3090);const s=new G0,r=new G0,a=new G0;function u(g,x,v,w,y,M,S,z=2){const b=na(x+Math.PI/2,1,0),k=na(x,v,y);s.seed=S;const E=b.clone().multiplyScalar(8e-4);let D=[g.clone().sub(E),g,g.clone().add(E)];for(let I=1;I<=z;I++){const A=I/z,P=g.clone().addScaledVector(k,A).addScaledVector(br,-M*A*A),q=w*(.035+.965*Math.sin(A*Math.PI)**.64),R=P.clone().addScaledVector(br,-.24*q),L=[R.clone().addScaledVector(b,-q),P,R.clone().addScaledVector(b,q)];for(let _=0;_<2;_++)s.quadUV(Me(D[_]),Me(L[_]),Me(L[_+1]),Me(D[_+1]),[_/2,(I-1)/z],[_/2,A],[(_+1)/2,A],[(_+1)/2,(I-1)/z]);D=L}}const{climber:p,shrub:h,tree:d}=Ha(()=>n(),o,(g,x,v,w,y)=>{if(Tt(r,g,x,Math.max(v,.007),Math.max(w,.0035),y),y===5&&g.y<.69)for(let M=1;M<=6;M++)u(g.clone().lerp(x,M/7),M*2.4+x.z,.118,.052,.095,.064,.29)},(g,x,v,w,y,M,S)=>{const z=S>.7?.93:g.y>1.55?1.57:1.17;u(g,x,v*z,w*z,y,M*z,S)});for(let g=11.82;g<25.6;g+=.245+n()*.1)h(S0(g,-1.31,.678),g,.59+.19*n(),.22);n=Ot(4094428816);for(const[g,x,v]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const w=S0(g,-1.76,.67);for(let y=-2;y<=2;y++){const M=w.clone().lerp(S0(g+y*.38,-1.68,.69+x),.62),S=S0(g+y*.43,-1.73+n()*.14,.67+x+n()*.37);p(w,M,S,v)}}n=Ot(3092);for(let g=-3;g<=3;g++)p(S0(28.25,-1.76,.68),S0(28.25+g*.18,-1.8,1.46),S0(28.25+g*.41,-1.69,1.87+.17*n()),.91);n=Ot(3685289768);for(const g of[19.13,23.93,24.33]){const x=S0(g,-1.4,1.43+n()*.35);Tt(r,S0(g+.09,-1.39,.67),x,.038,.023);for(let v=0;v<23;v++)u(x,v*2.4,.3+n()*.25,.078,.26+n()*.48,.14+v*.04,.735,8)}n=Ot(687629809);const m=S0(7.5,-2.03,2.36);Tt(a,S0(7.26,-1.85,1.37),m,.165,.121,9);for(let g=0;g<17;g++){const x=g*2.4,v=m.clone().add(na(x,.48,.71-g*.056));Tt(r,m,v,.026,.015);for(let w=-8;w<=8;w++)u(v,x+w*.123,.69-.003*w*w,.047,.75-g*.044,.25+n()*.31,.33+n()*.29,4)}n=Ot(2770714907);for(let g=6.57;g<8.82;g+=.31)h(S0(g,-1.3,1.38),g,.19,.24,.81);n=Ot(724199201);const c=S0(11.84,-1.65,1.31);Tt(a,S0(11.82,-1.54,.684),c,.14,.109,9);for(let g=0;g<19;g++){const x=g*2.4,v=.63+.15*n(),w=.95-.032*g;let y=c;for(let M=1;M<=20;M++){const S=M/20,z=c.clone().add(na(x,v*S,w*S-.38*S*S));if(Tt(r,y,z,.009,.007,3),M>=3)for(const b of[-1,1])u(z,x+b*1.12,.176*Math.sin(S*2.99),.011,.088,.045,.24);y=z}}n=Ot(1164211280);for(const g of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])h(S0(g,-1.53,.68),g,(g<14?1.51:.91)+.39*n(),.35,g<13?.81:.91);n=Ot(3090);for(const g of[12.03,12.57,13.07,13.62,14.07])h(S0(g,-1.43,.68),g,1.39+n()*.38,.29);n=Ot(1925033327);const f=S0(13.43,2.26,2.57);d(S0(13.75,2.33,0),f,[S0(13.04,2.37,3.15),S0(13.79,2.13,2.96),S0(13.39,1.76,3.34)]);const l=w0({key:"W1-garden",translucency:!0,surface:`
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
}`});l.side=Ao;const i=new F0(s.build(),l);i.name="W1-garden",i.castShadow=i.receiveShadow=!0,e.add(i);for(const[g,x,v]of[["W1-bark",r,t.bark],["W1-palmBark",a,t.palmBark]]){const w=new F0(x.build(),v);w.name=g,w.castShadow=w.receiveShadow=!0,e.add(w)}return e.userData.dispose=()=>{e.removeFromParent();for(const g of e.children)g instanceof F0&&g.geometry.dispose();l.dispose()},e}const Ia=oe(ke(0,0),[22.77,45.73]),Us=(t,o=0)=>K(Ia,t,-o);function ps(t,o){const[e,n]=d0(Ia,t,o);return[e,-n]}const ms=t=>.85-.04*Do((t-2)/42,0,1),is=[1.35,2.8],yn=is[0]-.38,Da=t=>{const o=Do((1.56-t)/.56,0,1);return is[0]-(is[0]-yn)*o*o},cc=(t,o)=>pe(t)-.39*Do((o-1)/4.3,0,1);function j2(t,o){const[e,n]=ps(t,o);if(!(e<-2||e>53||n<-2.4||n>10.5)){if(e>44){const[s,r]=$a(t,o);if(s>=Da(r)&&s<=is[1]&&r>=1&&r<=5.3)return cc(s,r);if(s<=0&&Math.abs(r)<=1)return ms(e)}if(n<=1.85||bo(t,o)[0]<=2&&e<2)return ms(e)}}function F2(t,o){const[e,n]=ps(t,o);if(e<-1.45||e>53||n<-1.83||n>10.5)return!1;if(e<47.75&&n<1.72)return!0;if(e<2){const[a,u]=bo(t,o);return a<2.35&&Math.abs(u)<.77}if(e<44)return!1;const[s,r]=$a(t,o);return s<=.05&&Math.abs(r)<.76||s>Da(r)+.2&&s<is[1]-.2&&r>.65&&r<5.05}const os=.5,qs=Lo.steps.end+.65;function N2(t,o){const e=[],n=([P,q],R)=>[P,R,q],s=(P,q,R)=>n(K(t,P,q),R),r=(P,q,R)=>n(K(o,P,q),R),a=Lo.steps.width/2,u=Lo.steps.risers[0],p=Lo.steps.end,h=an.planter.ring,d=n(h[5],0),m=n(h[4],0),c=n(h[3],0),f=s(u,-a,0),l=s(p,-a,os),i=s(qs,-a,os),g=s(qs,a,os),x=r(te.end,te.across[1],os),v=r(te.end,1.05,os),w=[-139.4,os,99.8],y=[-141.1,0,99.8],M=s(qs+1.6,-a,0),S=(P,q,R,L)=>e.push([P,q,R],[P,R,L]);S(f,l,w,d),e.push([d,w,m],[m,w,c]),e.push([c,w,v]),S(l,i,y,w),e.push([i,M,y],[y,v,w]);const z=n(Ko(qe,-1),pe(qe)),b=34.18,k=n(Ko(b,-1),pe(b)),E=n(Ko(b,-1.45),0);e.push([y,z,v],[y,E,z],[z,E,k]),S(c,v,x,r(.62,te.across[1],0));const D=s(p,a,os),I=s(qs,1.6,0);S(l,D,g,i),S(i,g,s(qs+1.6,a,0),M),S(D,g,I,s(u,a,0)),e.push([g,I,s(qs+1.6,a,0)]);const A=e.map(([P,q,R])=>{const L=q[0]-P[0],_=q[2]-P[2],W=R[0]-P[0],j=R[2]-P[2],F=L*j-_*W,U=q[1]-P[1],tt=R[1]-P[1],ht=(_*tt-U*j)/F,pt=(U*W-L*tt)/F,vt=Math.hypot(ht,1,pt),Nt=[ht/vt,1/vt,pt/vt];return{a:P,b:q,c:R,dx:L,dz:_,ex:W,ez:j,det:F,normal:Nt}});return{height(P,q){if(!(P<-146||P>-135||q<87||q>102))for(const{a:R,b:L,c:_,dx:W,dz:j,ex:F,ez:U,det:tt}of A){const ht=((P-R[0])*U-(q-R[2])*F)/tt,pt=((q-R[2])*W-(P-R[0])*j)/tt;if(ht>=-1e-8&&pt>=-1e-8&&ht+pt<=1+1e-8)return(1-ht-pt)*R[1]+ht*L[1]+pt*_[1]}},draw(P){for(const{a:q,b:R,c:L,det:_,normal:W}of A){const j=F=>P.vertex(F,W,F[0],F[2]);P.tri(j(q),j(_<0?R:L),j(_<0?L:R))}}}}const ya=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],B2=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],V2=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],U2=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],ic=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],$2=B2;function yr(t){const[o,e,n,s]=U1(t);return(r,a,u=0)=>{if(r<o-u||r>n+u||a<e-u||a>s+u)return!1;if(Ue(r,a,t))return!0;if(u>0){for(let p=0,h=t.length-1;p<t.length;h=p++)if(Zr(r,a,...t[h],...t[p])<u)return!0}return!1}}function lc(t){const o=t.water,e=Xn.area(o.map(([s,r])=>new Te(s,r)));if(!Number.isFinite(e)||!e||o.some(([s,r],a)=>{const[u,p]=o[(a+1)%o.length],[h,d]=o[(a+2)%o.length];return u===s&&p===r||h===s&&d===r}))throw Error("Invalid water outline: "+t.id);const n=e<0?[...o].reverse():o;return{...t,water:n,wet:yr(n),apron:yr(t.deck)}}const Ya=lc({id:"north",centre:[-176.66,20.09],water:$2,deck:V2,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Oa=lc({id:"middle",centre:[-128.57,91.95],water:U2,deck:ic,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),H2=Ya.wet,Y2=Oa.wet;function k1(t,o){return Ya.apron(t,o)||Oa.apron(t,o)}function fc(t){function o(n,s){t.beginPath();for(const[r,a]of n)t.lineTo(r,a);t.closePath(),t.fillStyle=s,t.fill()}function e(n,s){t.strokeStyle=s,t.lineWidth=n,t.stroke()}return{draw:o,edge:e}}function O2(t,{deck:o,water:e}){t.save();const{draw:n,edge:s}=fc(t);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(e,"#ffff00"),s(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let r=0;r<8;r++)s(.72+r*.03,"#00000e");t.restore()}let a1;const hc=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function dc(){if(a1)return a1;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:n,edge:s}=fc(o);for(const[a,u,p,h]of[[0,-189,8,Ya],[1024,-141,80,Oa]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,a-u*e,-p*e),o.lineJoin="round",!a){const d=er.surfaces.find(m=>m.id==="north-pool-lawn");n(d.outline,"#004000");for(const m of er.surfaces)if(m.finish==="crazy-paving"){m.outline&&n(m.outline,"#400000");for(const c of m.lines??[]){o.beginPath();for(const[f,l]of c)o.lineTo(f,l);s(m.width,"#400000")}}}O2(o,h),o.restore()}const r=new ja(t);return r.flipY=!1,r.generateMipmaps=!1,r.minFilter=Un,a1=r,r}const[r1,Mr]=Xe.gateway.points,qn=oe(Xe.lane.from,[Xe.lane.to[0]-Xe.lane.from[0],Xe.lane.to[1]-Xe.lane.from[1]]),Bn=oe(r1,[Mr[0]-r1[0],Mr[1]-r1[1]]),uc=-d0(Bn,qn.ox,qn.oz)[1]/(Bn.cx*qn.ax+Bn.cz*qn.az),Ge=oe(K(qn,uc,0),[Bn.cx,Bn.cz]),_0=oe(Qe.foot,[Qe.toward[0]-Qe.foot[0],Qe.toward[1]-Qe.foot[1]]),$0=.6,Je=Qe.end,no=Qe.risers,{foot:c1,toward:zr}=Lo.steps,Jn=oe(c1,[zr[0]-c1[0],zr[1]-c1[1]]),_e=oe(As.axis.origin,As.axis.along),K1={id:"elena-south",name:"Calle Elena (south)",pts:[As.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},wo=oe(te.foot,[te.toward[0]-te.foot[0],te.toward[1]-te.foot[1]]),pc=N2(Jn,wo),J1=15.8,xn=[-154.45,99.4],Ca=K(wo,J1,0),be=oe(xn,[Ca[0]-xn[0],Ca[1]-xn[1]]),fo=Math.hypot(Ca[0]-xn[0],Ca[1]-xn[1]),mc={id:"eva-west",name:"Calle Eva",pts:[K1.pts[3],te.foot,K(wo,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},vc={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],xn],hw:.85,front:2.3,walk:[0,99],kind:2},ko=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[Xe.lane.from,Xe.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},K1,vc,mc],t0=oe(Oe.frame.origin,Oe.frame.along),io=Oe.frame.length,z0=Oe.frame.halfWidth,Qt=Oe.level.rise,rs=Qt+2.65,Wo=.087,Yn=.94,Xs=.94,Mn=Oe.doors.map(t=>{const o=Math.max(t.along,Oe.level.rampLength+Xs+.26+t.width/2),e=t.width/2+.26+Xs/2;return{...t,along:o,bays:[o-e,o+e]}});function P1(t,o,e=0){return Math.abs(o)<=z0+Yn-e&&Mn.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-t)<Xs/2-e))}const aa=Tn.points.map(([t,o])=>d0(t0,t,o)),ye={a0:io,a1:(aa[0][0]+aa[1][0])/2,hw:Math.abs(aa[0][1]-aa[1][1])/2},X2={a0:-1.6},Ne={a0:ye.a1,a1:ye.a1+5,hw:1.7,path:.95},Ie=oe([-170.75,68.45],[.3,.954]),So=1.15,so=7.4,de=1.45,Eo=$0+2.85,A1=[-176.66,20.09],T1=[-128.57,91.95],Z2=-.16,N0={x0:-185,x1:-168.3,z0:10.6,z1:29.4},oo=[{id:"walk-apron",f:t0,a0:X2.a0,a1:.02,c0:-z0,c1:z0,kind:1,y:0},{id:"walkway",f:t0,a0:0,a1:io,c0:-z0,c1:z0,kind:2,y:Qt},{id:"walk-court",f:t0,a0:ye.a0,a1:ye.a1,c0:-ye.hw,c1:ye.hw,kind:2,y:Qt},{id:"miguel",f:Ie,a0:0,a1:so,c0:-de,c1:de,kind:2,y:$0},{id:"junction",f:oe([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:t0,a0:Ne.a0,a1:Ne.a1-.5,c0:-.95,c1:Ne.path,kind:1,y:Qt},{id:"miguel-return",f:be,a0:-.25,a1:fo,c0:-1.27,c1:1.27,kind:2,y:$0}];function K2(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:n,risers:s}=Oe.level;return o>e[0]?Math.min(1,t/n)*Qt:Qt*s.filter(r=>t>=r).length/s.length}function J2(t,o){return t<0?0:t>=te.end?.5+($0-.5)*Math.min(1,(t-te.end)/(J1-te.end)):o>=te.across[0]&&o<=te.across[1]?.5*te.risers.filter(e=>t>=e).length/te.risers.length:.5*t/te.end}function gc(t,o){const e=Ni(t,o);if(e!==void 0)return e;const n=Ai(t,o);if(n!==void 0)return n;const s=Hi(t,o);if(s!==void 0)return s;const r=j2(t,o);if(r!==void 0)return r;const[a,u]=d0(t0,t,o);if(a>=0&&a<=io&&Math.abs(u)<=z0)return K2(a,u);if(P1(a,u))return Qt+Wo;if(a>io&&a<=ye.a1&&Math.abs(u)<=ye.hw||a>ye.a1&&a<=Ne.a1+.3&&Math.abs(u)<=Ne.hw+.3)return Qt;const[p,h]=d0(Jn,t,o);if(p>=0&&p<=Lo.steps.end&&Math.abs(h)<=Lo.steps.width/2)return os*Lo.steps.risers.filter(w=>p>=w).length/Lo.steps.count;const d=pc.height(t,o);if(d!==void 0)return d;const[m,c]=d0(_0,t,o);if(m>0&&Math.abs(c)<2.2)return m>=Je?$0:c>=Qe.across[0]?$0*no.filter(w=>m>=w).length/no.length:$0*m/Je;const[f,l]=d0(wo,t,o);if(f>=0&&f<J1+1.1&&Math.abs(l)<1.1)return J2(f,l);const[i,g]=d0(be,t,o);if(i>-.5&&i<=fo&&Math.abs(g)<1.4)return $0;const[x,v]=d0(Ie,t,o);return x>-1&&x<so+1&&Math.abs(v)<2||ks(vc,t,o).d<2?$0:0}function ks(t,o,e){let n={d:1/0,s:0,side:0},s=0;for(let r=0;r+1<t.pts.length;r++){const a=t.pts[r],u=t.pts[r+1],p=u[0]-a[0],h=u[1]-a[1],d=Math.hypot(p,h);let m=((o-a[0])*p+(e-a[1])*h)/(d*d);m=Math.max(0,Math.min(1,m));const c=a[0]+p*m,f=a[1]+h*m,l=Math.hypot(o-c,e-f);l<n.d&&(n={d:l,s:s+m*d,side:Math.sign(p*(e-a[1])-h*(o-a[0]))}),s+=d}return n}function co(t,o,e,n=0){const[s,r]=d0(t.f,o,e);return s>=t.a0-n&&s<=t.a1+n&&r>=t.c0-n&&r<=t.c1+n}function ve(t,o,e,n,s){return[K(t,o,n),K(t,e,n),K(t,e,s),K(t,o,s)]}function Q2(t,o){const e=[];for(let n=0;n+1<t.pts.length;n++){const s=t.pts[n],r=t.pts[n+1],a=r[0]-s[0],u=r[1]-s[1],p=Math.hypot(a,u),h=a/p,d=u/p,m=-d*o,c=h*o,f=.02;if(e.push([[s[0]-h*f+m,s[1]-d*f+c],[r[0]+h*f+m,r[1]+d*f+c],[r[0]+h*f-m,r[1]+d*f-c],[s[0]-h*f-m,s[1]-d*f-c]]),n>0){const l=[];for(let i=0;i<16;i++){const g=i/16*Math.PI*2;l.push([s[0]+Math.cos(g)*o,s[1]+Math.sin(g)*o])}e.push(l)}}return e}function Ze(t,o,e,n){const s=o.map(([r,a,u])=>[r,n??a-e,u]);if(s.some((r,a)=>!(r[1]<o[a][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(s[3],s[2],s[1],s[0]);for(let r=0;r<4;r++){const a=(r+1)%4;t.quad(s[r],s[a],o[a],o[r])}}function zn(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let m=1;m<=e;m++){const c=o[m-1],f=o[m];for(let l=0;l<4;l++){const i=(l+1)%4;t.quad(c[l],c[i],f[i],f[l])}}const[n,s,r,a]=o[0];t.quad(a,r,s,n);const[u,p,h,d]=o[e];t.quad(u,p,h,d)}function On(t,o){zn(t,o.map(({left:e,right:n,base:s,top:r})=>{if(!(r>s)||e[0]===n[0]&&e[1]===n[1])throw Error("Wall needs positive height and width");return[[e[0],s,e[1]],[e[0],r,e[1]],[n[0],r,n[1]],[n[0],s,n[1]]]}))}function E1(t,o,e,n,s,r=[]){if(!(n>e))throw Error("Wall needs positive thickness");const a=[s,...r].map((m,c)=>{const f=m[0],l=m.at(-1);l&&f[0]===l[0]&&f[1]===l[1]&&(m=m.slice(0,-1));const i=Bo(m);if(!i)throw Error("Empty wall contour");return i>0==(c===0)?m:[...m].reverse()}),u=([m,c],f)=>{const[l,i]=K(o,m,f);return[l,c,i]},p=a.map(m=>m.map(([c,f])=>new Te(c,f))),h=Xn.triangulateShape(p[0],p.slice(1)),d=a.flat();for(const m of[-1,1]){const c=t.vertexCount,f=[o.cx*m,0,o.cz*m];for(const l of d)t.vertex(u(l,m<0?e:n),f,...l);for(const[l,i,g]of h)m>0?t.tri(c+l,c+i,c+g):t.tri(c+l,c+g,c+i)}for(const m of a)m.forEach((c,f)=>{const l=m[(f+1)%m.length];t.quad(u(c,e),u(l,e),u(l,n),u(c,n))})}const tl=()=>w0({key:"eva-mat",surface:`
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
}`}),el=()=>w0({key:"eva-cover",surface:`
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
}`});function wc(t,o,e){const n=Ot(2708),s=t(w0({key:"eva-leaf",params:{side:Ao},translucency:!0,surface:`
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
}`})),r=t(o.bark),a=new X(0,1,0),u=b=>b.toArray();function p(b,k,E,D=E*.65){D=Math.max(D,.0035);const I=k.clone().sub(b).normalize(),A=I.clone().cross(Math.abs(I.y)>.96?new X(1,0,0):a).normalize(),P=I.clone().cross(A),q=E>.036?8:3;let R=b.clone().addScaledVector(A,E),L=k.clone().addScaledVector(A,D);for(let _=1;_<=q;_++){const W=Math.PI*2*_/q,j=A.clone().multiplyScalar(Math.cos(W)).addScaledVector(P,Math.sin(W)),F=b.clone().addScaledVector(j,E),U=k.clone().addScaledVector(j,D);r.quad(u(R),u(F),u(U),u(L)),E>.024&&(r.quad(u(b),u(F),u(F),u(R)),r.quad(u(k),u(L),u(L),u(U))),R=F,L=U}}function h(b,k,E,D,I,A=0,P=n,q=1){if(E<.001)return;const R=Math.cos(k),L=Math.sin(k),_=b.clone().add(new X(R*E,D,L*E*q)),W=b.clone().lerp(_,.49);W.y+=E*.21,s.seed=A+P();for(const j of[-1,1]){const F=W.clone().add(new X(L*I*j,-I*.38,-R*I*j*q)),U=b.clone().lerp(_,.81).add(new X(L*I*j*.66,E*.08,-R*I*j*q*.66));s.quadUV(u(b),u(F),u(U),u(_),[.5,0],[.5+j*.5,.48],[.5+j*.33,.81],[.5,1])}}function d(b,k,E,D=0,I=1){const A=n()*6;for(let P=0;P<E;P++){const q=k*(.51+.6*n());h(b,A+P*2.4,q,q*(n()*1.9-.96),q*(D?.43:.24),D,n,I)}}function m(b,k,E,D,I=0){const A=r.idx.length,P=s.idx.length;for(let q=0;q<D*(.55+e*.45);q++){const R=q*2.4,L=E*Math.sqrt(n()),_=b.clone().add(new X(Math.cos(R)*L,k*(.5+n()*.51),Math.sin(R)*L));p(b,_,.009,.003);for(let W=1;W<=3;W++)d(b.clone().lerp(_,W/3),.089+E*.13,6);I&&n()<.23&&d(_,.048,7,I)}b.x>yn-E-.12&&b.x<is[1]+E+.12&&b.z>1&&(r.idx.length=A,s.idx.length=P)}for(const[b,k]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let E=b;E<k;E+=.14)m(new X(E,pe(E)+.05,1.31),.35+n()*.059,.137,9);for(let E=b+.51;E<k;E+=1.26+n()*.75)m(new X(E,pe(E)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[b,k]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let E=b;E<k;E+=.26)m(new X(E,b>32?.66:pe(b)+.26,b>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function c(b,k,E,D,I){const A=b.clone().add(new X(Math.cos(k)*E,E*(.31+n()),Math.sin(k)*E));if(b.x<22?(D===3&&(A.y+=.76*E),A.z=Math.max(-1.24,Math.min(A.y<2.98?-.99:.72,A.z))):A.z=Math.max(-3.19,Math.min(-2.28,A.z)),I>.035){const P=b.clone().lerp(A,.43);P.y-=.09*E,P.x+=.11*E*Math.sin(k),p(b,P,I,I*.83),p(P,A,I*.83,I*.64)}else p(b,A,I,I*.64);if(D)for(let P=0;P<3;P++)c(A,k+P*2.1+n(),E*.66,D-1,I*.56);else{const P=b.x<22?.315:.263;for(let q=0;q<4;q++)d(b.clone().lerp(A,.25*(q+1)),P,9)}}const f=new X(31.47,.82,-3.05),l=t(o.pot);for(let b=0;b<20;b++){const k=(E,D,I)=>[f.x+Math.cos(E*Math.PI/10)*D,I,f.z+Math.sin(E*Math.PI/10)*D];l.quad(k(b,.18,.82),k(b,.265,1.24),k(b+1,.265,1.24),k(b+1,.18,.82)),l.quad(k(b,.27,1.19),k(b,.27,1.26),k(b+1,.27,1.26),k(b+1,.27,1.19)),t(o.soil).quad(k(b,0,1.24),k(b+1,.27,1.24),k(b+1,.27,1.24),k(b,.27,1.24))}const i=new X(31.31,2.14,-2.91);p(f,i,.042);for(let b=0;b<8;b++)c(i,b*2.4,.23+.03*b,1,.018);m(new X(31.47,1.21,-3.05),.32,.21,14);const g=new X(17.34,.87,-1.31),x=new X(17.04,2.73,-1.03),v=new X(17.37,1.63,-1.26),w=[[g,.135],[g.clone().lerp(v,.68),.111],[v,.11],[v.clone().lerp(x,.22),.099],[x,.078]];for(let b=0;b<12;b++){let k=function(E,D){const[I,A]=w[E],P=D*Math.PI/6;return u(I.clone().add(new X(Math.cos(P)*A,0,Math.sin(P)*A)))};for(let E=1;E<w.length;E++)r.quad(k(E-1,b),k(E,b),k(E,b+1),k(E-1,b+1));r.quad(u(x),k(4,b+1),k(4,b+1),k(4,b))}for(const b of[-1,1]){const k=v.clone().lerp(x,b<0?.39:.68),E=k.clone().add(new X(b*.24,.32,.055)),D=E.clone().add(new X(b*.46,.43,.19));p(k,E,.069,.054),p(E,D,.057,.039),c(D,b<0?2.7:.31,.58,2,.039)}for(let b=0;b<12;b++)c(x,b*2.4,.32+n()*.2,2,.028);for(let b=0;b<6;b++)c(x,b*1.04,.73+n()*.36,3,.081);for(let b=0;b<5;b++){const k=new X(8.97+n()*.77,.83,-2.98+n()*.5),E=k.clone().add(new X(n()*.48-.24,1.1+n(),n()*.54-.27));p(k,E,.094,.063);for(let D=0;D<9;D++){const I=.5+b*.82+D*Math.PI+.24*n(),A=E.clone().add(new X(Math.cos(I)*n()*.83,.32+n()*.76,Math.sin(I)*n()*.87));p(E,A,.03,.015);const P=.29+n()*.73,q=.53+n()*.91,R=.213+n()*.14;s.seed=.18+n()*.77;const L=Math.cos(I),_=Math.sin(I);for(const W of[-1,1]){let j=A,F=A.clone().add(new X(_*.005*W,0,-L*.005*W));for(let U=1;U<=9;U++){const tt=U/9,ht=R*Math.pow(Math.sin(Math.PI*tt),.56),pt=.24*Math.sin(tt*Math.PI),vt=A.clone().add(new X(L*P*tt,q*tt+pt,_*P*tt)),Nt=vt.clone().add(new X(_*ht*W,-ht*(.35+.27*Math.sin(tt*11+b)),-L*ht*W)),Zt=(U-1)/9;if(U===1||U===9||(D+3*b+U*2+W)%13!==0)s.quadUV(u(j),u(vt),u(Nt),u(F),[.5,Zt],[.5,tt],[.5+.5*W,tt],[.5+.5*W,Zt]);else{const Vt=F.clone().lerp(Nt,.8);s.quadUV(u(j),u(vt),u(Vt),u(F),[.5,Zt],[.5,tt],[.5+.5*W,tt],[.5+.5*W,Zt])}j=vt,F=Nt}}}}const y=Ot(2706);function M(b){let k=b;const E=3+Math.floor(y()*5);for(let D=0;D<E;D++){const I=k.clone().add(new X(y()*.13-.065,-.108,-.027));p(k,I,.008,.006);for(let A=0;A<6;A++){const P=.086+y()*.105;h(I,A*2.4+D,P,P*(y()-.72),P*.32,0,y)}k=I}}function S(b,k,E,D,I=1){const A=(q,R,L,_=0)=>d(q,R,L,_,I),P=b.clone().lerp(k,.68);b.x>33&&P.set(34.25,2.98,-2.12),P.x-=.16,p(b,P,.032),p(P,k,.024);for(let q=0;q<6;q++){const R=.28+.12*q,L=b.clone().lerp(P,R),_=q%2?1:-1,W=L.clone().add(new X((.09+n()*.21)*_,.21+n()*.19,(b.z>0?-.06:.06)*I));for(let j=1;j<=3;j++){const F=L.clone().lerp(W,j/4),U=F.clone().add(new X(_*(.06+.17*n()),n()*.29-.095,(b.z>0?-1:1)*.085*I));p(F,U,.005,.002),A(U,.165,6),D&&q>2&&n()<.42&&A(U,.065,6,D)}p(L,W,.009),A(W,.177,9),A(L,.126,6)}for(const q of[-1,1]){let R=k;for(let L=1;L<=12;L++){const _=k.clone().addScaledVector(E,L*q/12);_.y+=.13*Math.sin(L*.75)+.16*Math.sin(L*.49+b.x)-.095*n(),p(R,_,.014),_.z>3&&_.x>7.45&&_.x<14.2&&L%2===0&&M(_);for(let W=0;W<6;W++){const j=_.clone().add(new X(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*I));p(_,j,.004),A(j,.194,8),A(_.clone().lerp(j,.49),.154,5),D&&n()<.71&&A(j,.099,9,D)}R=_}}}for(const[b,k,E]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])S(new X(b,pe(b),k),new X(b,pe(b)+2.06,k-.04),new X(b===16.63?1.34:b===22?1.02:1.81,0,0),E);S(new X(27.6,.94,.94),new X(27.6,2.78,.935),new X(.78,0,0),1,.165),S(new X(28.87,.86,-1.22),new X(28.68,3.68,-1.19),new X(1.49,0,0),1),S(new X(33.73,.66,-2.05),new X(34.33,3.38,-.89),new X(0,0,1.32),1),S(new X(11.27,.77,-5.43),new X(11.24,2.67,-4.58),new X(0,0,1.68),1),S(new X(24.05,.63,1.69),new X(24.09,2.74,2.16),new X(0,0,.94),1);for(let b=32.2;b<34.1;b+=.13){const k=new X(b,.68,-2.03);for(let E=0;E<13;E++)h(k,E*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let b=16.58;b<20.63;b+=.3){const k=new X(b,pe(16.3)+.295,-1.13);for(let E=0;E<9;E++)h(k,E*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const b of[18.52,20.86]){const k=new X(b,.65,4.1);p(k,k.clone().addScaledVector(a,2.54),.048);for(let E=0;E<10;E++)m(k.clone().addScaledVector(a,.236*E),.36,E>7?.12:.23,13)}const z=new X(17.86,3.17,3.82);p(new X(18,.65,3.82),z,.103,.082);for(let b=0;b<14;b++){const k=b*2.4,E=Math.cos(k),D=Math.sin(k);let I=z;for(let A=1;A<=17;A++){const P=A/17,q=z.clone().add(new X(E*P*1.43,2.37*P-(1.1+b*.128)*P*P,D*P*1.43));p(I,q,.013*(1-P*.8));for(const R of[-1,1])h(q,k+R*1.24,.38*Math.sin(Math.PI*P)+.04,-.215*P,.032);I=q}}for(const b of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])m(new X(b,pe(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const b of[5.81,7.19,18.76,20.64])for(let k=0;k<5;k++)m(new X(b,pe(b)+.05,1.47+k*.125),.25+n()*.13,.092,7)}const ol=`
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
`,[sl,ra]=gn,nl=`
  vec2 offsetMP=wp.xz-vec2(${Bt(us.ox)},${Bt(us.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${Bt(us.ax)},${Bt(us.az)})),
               dot(offsetMP,vec2(${Bt(us.cx)},${Bt(us.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${Bt(un.paving.along[0])} && mp.x<${Bt(gn[0].a)} &&
       mp.y>=${Bt(un.paving.across[0])} && mp.y<=${Bt(un.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${gn.map(({a:t,b:o,l:e,r:n,t:s,s:r})=>`
    if(mp.x>=${Bt(t)} && mp.x<${Bt(o)}) bounds=mix(vec2(${Bt(e)},${Bt(s)}),vec2(${Bt(n)},${Bt(r)}),(mp.x-${Bt(t)})/${Bt(o-t)});`).join("")}
    bool apron=mp.x>=${Bt(s1.along[0])} && mp.x<${Bt(s1.along[1])} && mp.y<${Bt(s1.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${Bt(M1.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${Bt(ra.a)} && mp.x<${Bt(ra.b)})
        right=mix(${Bt(sl.s)},right,smoothstep(${Bt(ra.a)},${Bt(ra.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${Bt(M1.columns)}*pitch/(right-bounds.x),mp.x-${Bt(gn[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,al=new ao(t0.ox,t0.oz,t0.ax,t0.az),xc=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Sr(t=new f0(1,1,1),o="stucco"){return w0({key:o,uniforms:{uTint:{value:t},uWalkF:{value:al},uStains:C0.uStains},surface:xc+`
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
}`})}const bc=`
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
`;function rl(){const{risers:t,stepAcross:o}=Oe.level;return w0({key:"painted",surface:xc+bc+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${Bt(_0.ax)},${Bt(_0.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${Bt(_0.ox)},${Bt(_0.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${Bt(no[0])} : (course < 1.5 ? ${Bt(no[1])} : ${Bt(no[2])});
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
  vec2 axis = vec2(${Bt(t0.ax)},${Bt(t0.az)});
  vec2 rel = wp.xz - vec2(${Bt(t0.ox)},${Bt(t0.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${Bt(t[1]-t[0])};
  float rise = ${Bt(Qt/t.length)};
  float indexStep = floor((along - ${Bt(t[0])}) / pitch + .5);
  float lip = along - (${Bt(t[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${Bt(t.length)}
      && across > ${Bt(o[0])} && across < ${Bt(o[1])}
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
}`})}const yc=`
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
`;function cl(t){return w0({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:dc()}},surface:yc+Kr+ki+`
uniform vec4 uLaneA[${Se.segments}]; uniform vec4 uLaneB[${Se.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${Se.rectangles}]; uniform vec4 uRectB[${Se.rectangles}]; uniform vec4 uRectC[${Se.rectangles}];
uniform vec4 uMatA[${Se.mats}];
${hc}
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
  for (int i = 0; i < ${Se.segments}; i++) {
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
  for (int i = 0; i < ${Se.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${Bt(t0.ox)},${Bt(t0.oz)})) < 0.01;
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
    kind=eva.x<${Bt(ne.ramp.end)} && eva.y>=${Bt(ne.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${Bt(ne.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${Bt(lo.miguelInset)};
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
    float pitch = upperEva ? ${Bt(ne.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${Bt(lo.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${Bt(lo.aggregate)} : 0.115;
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
  for (int i = 0; i < ${Se.mats}; i++) {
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
  ${ol}
  ${nl}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function il(t="terracotta"){return w0({key:t,surface:yc+`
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
}`})}function ll(){return w0({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function fl(){return w0({key:"roof",surface:`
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
}`})}function ca(t=new f0(.28,.14,.07),o="timber"){return w0({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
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
    float bottom = ${Bt(Qt+Wo)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function I1(t,o){return w0({key:o,uniforms:{uIron:{value:t}},surface:`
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
}`})}function hl(){return w0({key:"glass",physical:!0,surface:`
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
}`})}function dl(){const t=w0({key:"awning",surface:`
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
}`});return t.side=Ao,t}function i1(t="leaves",o=.55){const e=w0({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return e.side=Ao,e}function qa(t=new f0(.2,.15,.11),o="bark"){return w0({key:o,uniforms:{uBark:{value:t}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function ul(){return w0({key:"pot",surface:`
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
}`})}function _a(t=null,o=new f0(.78,.78,.74),e="ceramic"){return w0({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function pl(){return w0({key:"coping",surface:`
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
}`})}function ml(){return w0({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function vl(){return w0({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function gl(){return w0({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function wl({centre:t,depths:o,steps:e}){return w0({key:"water",uniforms:{uBasin:{value:new ao(...t,...o)},uFlight:{value:e?new ao(...e.start,...e.forward):new ao},uBend:{value:new X(...(e==null?void 0:e.bend)??[0,0],e!=null&&e.bend?2:e?1:0)}},physical:!0,surface:`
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
}`})}function xl(){return w0({key:"pooltile",physical:!0,surface:`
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
}`})}function kr(t=6){return w0({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function bl(){const t=w0({key:"lanternpane",transparent:!0,surface:`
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
}`});return t.transparent=!0,t.depthWrite=!1,t.side=Ao,t}function Ks(t,o){return w0({key:o,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function yl(){return w0({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${Bt(t0.ox)},${Bt(t0.oz)});
  vec2 axis = vec2(${Bt(t0.ax)},${Bt(t0.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${Bt(Mn.find(t=>t.side>0).bays[1])}
                          : ${Bt(Mn.find(t=>t.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${Bt(z0+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${Bt(Qt+Wo+.019)}) < .002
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
}`})}function Ml(){return w0({key:"soilmound",surface:`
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
}`})}function zl(t,o,e){const n=t.painted,s=t.ironBlack,r=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(s,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),zn(o(n),Array.from({length:25},(d,m)=>{const c=-5.22+m*.052,f=2.98-.4*(c+4.6)**2;return[[11.72,2.69,c],[11.72,f,c],[11.36,f,c],[11.36,2.69,c]]}));for(let d=0;d<12;d++){const m=-5.074+d*.079;e(r,11.51,11.55,m,m+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const d of[-5.66,-3.39]){e(n,11.65,11.78,d-.63,d+.63,4,5.92),e(r,11.63,11.66,d-.5,d+.5,4.1,5.72);for(let m=0;m<24;m++)e(r,11.592,11.633,d-.48,d+.48,4.11+m*.066,4.161+m*.066);e(n,11.55,11.79,d-.66,d+.66,5.73,5.85)}function a(d,m,c,f,l,i,g){const x=d-c/2,v=d+c/2,w=(S,z,b,k,E,D,I)=>e(S,z,b,m+(i>0?k:-E),m+(i>0?E:-k),f+D,f+I),y=g==="gate";y||w(t.glass,x,v,0,.035,0,l);for(const S of[x-.06,v])w(n,S,S+.06,-.012,y?.11:.122,-.04,l+.065);if(w(n,x-.09,v+.09,0,.11,l,l+.085),w(t.terracotta,x-.08,v+.08,0,.14,-.04,0),g==="grille"){for(let S=x;S<=v;S+=.106)w(s,S,S+.016,.118,.134,0,l);for(const S of[0,.19,l*.53,l-.18,l-.025])w(s,x,v,.104,.126,S,S+.024);for(const S of[x,v-.032])w(s,S,S+.032,.035,.14,0,l);w(r,d-.024,d+.024,.034,.06,0,l);return}const M=Math.ceil(c/.088);for(let S=0;S<M;S++){const z=x+S*c/M;w(S%5===1?t.timberBench:r,z,z+c/M-.003,.034,.063,.01,l)}for(const S of[x,d-.024,v-.048])w(r,S,S+.048,.06,.081,0,l);if(y){for(const S of[.01,l-.13])w(r,x,v,.064,.085,S,S+.112);w(t.brass,v-.14,v-.084,.064,.108,.89,1.04),w(t.steel,v-.22,v-.085,.106,.135,.96,.985)}else for(let S=.07;S<l-.06;S+=.06)w(r,x+.04,v-.04,.061,.09,S,S+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[d,m,c]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(d,m,c,1.58,1.55,1,"grille");for(const[d,m,c]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(d,m,c,4.19,1.56,1,"shutter");for(const[d,m]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(d,m,1.38,4.05,1.63,-1,"shutter");for(const[d,m,c]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(n,d,m,c-.22,c+.108,6.18,6.36),e(n,d,m,c-.16,c+.045,6.36,6.47);e(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const d of[11.87,12.91])e(r,d,d+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const d of[29.55,31.97]){const m=d<31;e(n,m?d-.03:32,m?29.68:32.18,-1.9,-1.635,.32,1.15),e(n,m?d:32,m?29.68:d+.17,-1.86,-1.67,1.15,3.2),e(n,d-.03,d+.2,-1.9,-1.64,1.57,1.606)}zn(o(n),Array.from({length:43},(d,m)=>{const c=Math.cos(Math.PI*(1-m/42)),f=30.845+1.155*c,l=3.12-.63*(1-Math.sqrt(1-c*c));return[[f,l,-2.08],[f,3.15,-2.08],[f,3.15,-1.765],[f,l,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(n,27.19,28,.832,.875,.42,.998);for(const d of[27.19,27.94])e(n,d,d+.06,.875,1.035,.42,.998);for(const[d,m]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(n,d,m,.947,1.08,.41,.91),e(n,d,m,.932,1.08,.91,.938);e(n,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(s,31.95,32.02,-1.88,-1.21,2.95,3.006),e(s,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const d of[31.86,32.056])for(const m of[-1.44,-1.226])e(s,d,d+.02,m,m+.02,2.58,2.89);const u=I1(new f0(.19,.082,.054),"eva-oxide");u.name="oxidised-iron";const p=el();p.name="cast-lid";const h=o(p);for(let d=0;d<48;d++){let m=function(l,i){const g=29.99+Math.cos(l)*.192;return[g,pe(g)+i,-.63+Math.sin(l)*.192]};const c=d*Math.PI/24,f=(d+1)*Math.PI/24;for(const l of[1,-1]){const i=l>0?.004:-.01,g=[0,l,0],x=h.vertex([29.99,pe(29.99)+i,-.63],g,0,0),v=w=>h.vertex(m(w,i),g,.192*Math.cos(w),.192*Math.sin(w));h.tri(x,v(l>0?f:c),v(l>0?c:f))}h.quad(m(c,-.01),m(c,.004),m(f,.004),m(f,-.01))}for(const[d,m,c]of[[0,9.79,-1.06],[0,yn,1.06],[is[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let f=d;f<m;f+=.54){const l=Math.min(m,f+.54);e(n,f,l,c-.06,c+.06,.21,pe(f)+.114),e(n,f,l,c-.049,c+.049,pe(f)+.112,pe(f)+.124)}for(const d of[.45,26.08]){const m=pe(d);for(let c=0;c<57;c++)e(u,d-.055,d+.055,-1+c*.035,-.982+c*.035,m-.004,m+.007);for(const c of[d-.066,d+.055])e(u,c,c+.011,-1,1,m-.008,m+.008)}for(const[d,m,c]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const f=pe(d)+(d<4?.075:.007);e(u,d-c/2,d+c/2,m-c*.42,m+c*.42,f-.03,f),e(u,d-c*.46,d+c*.46,m-c*.38,m+c*.38,f,f+.004);for(let l=-5;l<=5;l++){const i=d+l*c*.075;e(u,i-.004,i+.004,m-c*.34,m+c*.34,f+.004,f+.006)}}for(const[d,m]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const c=pe(d),f=d===1.8?2.83:.61;if(e(t.ironGreen,d-.065,d+.065,m-.065,m+.065,c,c+f),e(t.lanternPane,d-.11,d+.11,m-.11,m+.11,c+f-.16,c+f+.042),e(s,d-.133,d+.133,m-.133,m+.133,c+f+.04,c+f+.086),f>1){for(let l=0;l<9;l++){const i=.18-.017*l;e(s,d-i,d+i,m-i,m+i,c+f+.086+l*.02,c+f+.106+l*.02)}e(t.steel,d-.16,d+.16,m-.02,m+.086,c+2.28,c+2.39)}}}const Mc=()=>w0({key:"eva-pressed-clay",surface:Si+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${Bt(ne.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${Bt(ne.face.porch)};
  bool tread=face==${Bt(ne.face.tread)};
  float approach=smoothstep(${Bt(ne.blendStart)},${Bt(ne.end)},uv.x);
  float pitch=(porch||tread)?${Bt(ne.porch.pitch)}:${Bt(ne.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${Bt(ne.porch.halfJoint)}:mix(${Bt(ne.clay.halfJoint)},${Bt(ne.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${Bt(ne.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),zc=()=>w0({key:"eva-lime",surface:`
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
}`}),Sc=()=>w0({key:"eva-earth",surface:`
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
}`});function Sl(t,o=1,e=!0){const n=new ho;n.name="W2",n.position.set(Le.ox,0,Le.oz),n.rotation.y=Math.atan2(-Le.az,Le.ax);const s=Mc(),r=zc(),a=Sc(),u=new Map;function p(z){return u.has(z)||u.set(z,new G0),u.get(z)}function h(z,b,k,E,D,I,A){p(z).box(b,I,E,k,A,D)}function d(z,b,k,E,D,I=0,A=!1){const P=[b,...Dn.filter(R=>R>b&&R<k),k];function q(R,L){return[R,pe(R)+I,L+(A?po(R):0)]}for(let R=1;R<P.length;R++){const L=P[R-1],_=P[R];p(z).quadUV(q(L,E),q(L,D),q(_,D),q(_,E),[L,E],[L,D],[_,D],[_,E])}}let m=0;for(const z of ne.drains)d(s,m,z-ne.drainHalfWidth,-1,1),d(t.ironBlack,z-ne.drainHalfWidth,z+ne.drainHalfWidth,-1,1),m=z+ne.drainHalfWidth;d(s,m,qe,-1,1,0,!0);const c=z=>{const[b,k]=d0(Le,...K(wo,ne.ramp.end,-z));return[b,.5,k]};p(s).quadUV([qe,pe(qe),po(qe)-1],[qe,pe(qe),po(qe)+1],c(1.05),c(-1.05),[qe,-1],[qe,1],[qe+ne.gate-ne.ramp.end,1.05],[qe+ne.gate-ne.ramp.end,-1.05]),d(t.lawn,0,9.9,-6,-1,.07);for(const[z,b,k]of[[0,yn,3.6],[is[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])d(a,z,b,1,k,.06);for(const[z,b,k]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){d(s,z,b,1,k);for(const E of[z-.11,b])h(r,E,E+.11,1.1,k,.25,pe(E)+.115)}d(s,20.78,23.61,-1.5,-1),d(s,11.45,16.3,-1.82,-1),d(s,9.9,11.45,-5.15,-1),h(r,9.79,9.9,-6,-1,.26,pe(9.9)+.12),d(a,9.9,11.45,-6,-5.15,.06),h(r,9.9,11.45,-5.25,-5.15,.26,.918),d(s,24.24,29.5,1,1.24),h(r,24.32,28.55,1.21,3.24,.3,.67);function f(z,b,k,E,D=2){h(r,z,b,k,E,0,pe((z+b)/2)+D)}f(2.9,3.12,3.6,10.1);for(const z of[6.5,10.84,15.19])f(z,z+.19,3.71,10.4,1.86);f(2.9,6.025,3.49,3.71),f(6.975,15.19,3.49,3.71),f(15.19,15.41,3.6,4.72),f(15.19,18.9,4.51,4.73),f(20.5,24.25,4.51,4.73),h(t.timber,6.025,6.975,3.58,3.67,.73,2.69),h(t.timber,18.9,20.5,4.54,4.65,.6,2.68),f(11.66,11.86,-6.35,-1.801,5.7),f(11.45,11.69,-6.2,-5.075),f(11.45,11.69,-4.125,-1.78),h(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),f(11.69,11.92,-3.52,-1.8,5.68),f(12.94,16.3,-3.52,-1.8,5.68),h(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),h(r,11.92,12.94,-3.52,-1.8,2.91,6.45),h(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),f(16.3,20.78,-3.51,-1.5,5.65),f(23.61,29.54,-3.51,-1.49,5.72),h(r,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[z,b]of[[16.3,20.78],[23.61,29.54]]){h(t.painted,z,b,-1.5,-1,0,pe(z)+.29);const E=pe(z)+.29;h(a,z+.066,b-.066,-1.5+.01,-1.078,E,E+.022),h(r,z,b,-1.078,-.992,E,E+.067);for(const D of[z,b-.066])h(r,D,D+.066,-1.5,-1.078,E,E+.067)}f(29.54,29.68,-3.51,-1.8,5.77),f(32,34.2,-3.51,-2.27,5.77),h(r,29.68,32,-3.51,-1.8,3.13,6.31);function l(z,b,k,E,D,I,A=ne.face.tread){const P=p(t.terracotta),q=[[z,I,k],[z,I,E],[b,I,E],[b,I,k]],R=q.map(([_,,W])=>[_,D,W]);P.quad(R[3],R[2],R[1],R[0]);for(let _=0;_<4;_++){const W=(_+1)%4;P.quad(R[_],R[W],q[W],q[_])}const L=p(s);L.seed=A,L.quadUV([z,I,k],[z,I,E],[b,I,E],[b,I,k],[z,k],[z,E],[b,E],[b,k]),L.seed=ne.face.lane}l(29.68,32,-3.51,-1.8,.3,.82,ne.face.porch),h(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),h(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),l(29.68,30.82,-1.57,-1.235,.68,.696),l(29.68,30.82,-1.8,-1.56,.804,.82);const i=(z,b)=>[z,pe(z)+b,po(z)-1],g=(z,b)=>[[30.82,b,-1.8],i(30.82,z),i(32,z),[32,b,-1.8]];Ze(p(t.painted),g(0,.805),0,.32);const x=tl();x.name="porch-mat",Ze(p(x),g(.015,.82),.015);for(const[z,b,k]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const E=(I,A)=>[I,pe(I),A],D=I=>po(I)-1;p(s).quadUV(E(z,k),E(z,D(z)),E(b,D(b)),E(b,k),[z,k-po(z)],[z,-1],[b,-1],[b,k-po(b)])}function v(z,b,k,E,D,I){const A=(P,q)=>[P,pe(P)+D,q];Ze(p(I),[A(z,E),A(z,po(z)-1-k),A(b,po(b)-1-k),A(b,E)],0,.25)}const w=34.18,y=(z,b)=>[z,pe(z)+.19,b];v(32.08,w-.08,0,-2.27,.17,r),Ze(p(a),[y(32.08,-2.27),y(32.08,po(32.08)-1.081),y(w-.08,po(w-.08)-1.081),y(w-.08,-2.27)],.02);for(const z of[32,w-.08])v(z,z+.08,0,-2.27,.24,r);const M=(z,b)=>[z,pe(z)+.24,po(z)-1-b];Ze(p(r),[M(32.08,.081),M(32.08,0),M(w-.08,0),M(w-.08,.081)],.07),v(w,qe,0,-1.96,.17,r),f(34.18,qe,-2.32,-1.91,2.27);const S=qe-32.94;p(r).obox(32.94+S/2,.85,.985,-.1724,S*1.024,1,0,2.78),d(s,29.5,qe,1,1.5,0,!0),f(24.24,25.01,1.04,1.23,2.08),f(26.02,28.65,1.04,1.23,2.08),f(24.24,24.44,1.23,3.43,2.08),f(24.24,28.65,3.14,3.43,5.68),h(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),zn(p(t.painted),Array.from({length:31},(z,b)=>{const k=24.82+b*.047,E=2.91-.31*(k-25.5)**2;return[[k,2.66,.98],[k,E,.98],[k,E,1.32],[k,2.66,1.32]]}));for(const z of[24.9,26.02])h(r,z,z+.11,.986,1.31,.32,2.69);for(const[z,b]of[[24.24,24.9],[26.13,28.42]])h(r,z,b,1.006,1.262,2.61,2.716);h(r,24.207,24.47,1.262,3.19,2.61,2.716),f(29.84,32.04,.99,3.43,5.68),h(r,28.65,29.84,1.04,3.42,3.01,6.26),h(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),h(t.painted,28.65,29.84,.93,1.96,.45,.71),h(t.painted,28.65,29.84,1.22,1.96,.71,.87),h(r,28.42,28.65,1.04,3.43,.42,6.26),h(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),h(r,32.04,32.94,.46,3.42,2.7,6.26),h(t.terracotta,32.04,32.94,.43,.66,.4,.57),h(r,31.91,32.04,.46,1.02,.31,6.26),h(r,32.94,33.05,.44,1.03,.31,6.26),l(28.65,29.84,.918,1.23,.71,.725),l(28.65,29.84,1.216,1.96,.87,.885),zl(t,p,h),e&&wc(p,t,o);for(const[z,b]of u){const k=new F0(b.build(),z);k.name=z===s?"W2-clay":z===r?"W2-lime":z===a?"W2-earth":"W2-"+(Object.keys(t).find(E=>t[E]===z)??(z.name||"leaves")),k.castShadow=k.receiveShadow=!0,n.add(k)}return n}function kl(t,o){const e=new ho;e.name="W2-planting",e.position.set(Le.ox,0,Le.oz),e.rotation.y=Math.atan2(-Le.az,Le.ax);const n=new Map;wc(a=>(n.has(a)||n.set(a,new G0),n.get(a)),t,o);const s=new Set(Object.values(t)),r=Array.from(n,([a,u])=>{const p=new F0(u.build(),a);return p.name="W2-"+(Object.keys(t).find(h=>t[h]===a)??"leaves"),p.castShadow=p.receiveShadow=!0,e.add(p),p});return n.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const a of r)a.geometry.dispose(),s.has(a.material)||a.material.dispose()},e}function l1(t,o,e,n,s,r=s*.86){const[a,u]=K(o,e,n);return{id:t,x:a,z:u,angle:Math.atan2(o.az,o.ax),along:s,across:r}}const{along:ia,across:la}=Oe.pebbleMat,kc={id:"B0",lanes:ko,rectangles:oo,mats:[l1("walkway",t0,(ia[0]+ia[1])/2,(la[0]+la[1])/2,(ia[1]-ia[0])/2,(la[1]-la[0])/2),l1("inner",be,4.85,0,.76),l1("miguel",Ie,4.9,0,.8)]};function f1(t){return{value:new ao(t.ox,t.oz,t.ax,t.az)}}function Pl(t){const o=y2(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:f1(wo),uSouth:f1(_e),uGateway:f1(Ge),uDeck:{value:new ao(N0.x0,N0.x1,N0.z0,N0.z1)}}}function js(t,o){const e=t.map(s=>s[0]),n=t.map(s=>s[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function Pc(t){return js(t.flatMap(({x0:o,x1:e,z0:n,z1:s})=>[[o,n],[e,s]]),0)}const hs={cervantes:$1(0),west:ke(2,0),eva:Ko(0),east:Ko(qe),south:as(0,0),alberto:ke(ln,0)},$s=[{id:"B0",bounds:Cn,joins:["cervantes","east","south","alberto"],surface:kc},{id:"E1",bounds:js([hs.alberto,ke(vn,0)],6),joins:["alberto"]},{id:"W1",bounds:js([hs.west,hs.cervantes,ke(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:js([Us(-2,-2),Us(-2,10.5),Us(53,-2),Us(53,10.5),hs.west,hs.eva],3),joins:["west","eva"]},{id:"W2",bounds:js([hs.eva,hs.east],4),joins:["eva","east"]},{id:"MP2",bounds:js(gn.flatMap(({a:t,b:o,l:e,r:n,t:s,s:r})=>[as(t,e),as(t,s),as(o,n),as(o,r)]),4),joins:["south"]}],_n=Pc($s.map(t=>t.bounds)),Al={x0:-245,x1:60,z0:-105,z1:145},Ac=Pc([Al,Ji,js([[_n.x0,_n.z0],[_n.x1,_n.z1]],12)]),Tl=$s.flatMap(t=>t.surface?[t.surface]:[]);function El(t,o,e){const n=[{id:"W1",build:()=>L2(o,e)},{id:"W2",build:()=>kl(o,e)}],s=new Set($s.map(a=>a.id));if(s.size!==$s.length)throw Error("Duplicate section ID");for(const[a,[u,p]]of Object.entries(hs)){const h=$s.filter(d=>d.joins.includes(a));if(h.length!==2||h.some(({bounds:d})=>u<d.x0||u>d.x1||p<d.z0||p>d.z1))throw Error("Unpaired or uncovered join "+a)}const r=n.map(({id:a,build:u})=>{if(!s.delete(a))throw Error("Unknown or duplicate garden "+a);const p=$s.find(c=>c.id===a).bounds;let h;function d(){h==null||h.userData.dispose(),h=void 0}function m(c,f,l){const i=Math.hypot(Math.max(0,p.x0-c,c-p.x1),Math.max(0,p.z0-f,f-p.z1));if(!h&&i<=26)h=u(),t.add(h),h.updateWorldMatrix(!0,!0);else if(h&&i>(l?26:32))d();else return!1;return!0}return{update:m,release:d}});return{update(a,u,p=!1){let h=!1;for(const d of r)d.update(a,u,p)&&(h=!0);return h},dispose(){for(const a of r)a.release()}}}function Il(){const t=nr.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
// PILOT_PCSS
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
float getShadowOrig(`;nr.shadowmap_pars_fragment=t.replace("float getShadow(",o)}function Pr(t,o,e,n){const s=n??_n,r=n??Ac,a=new X((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);t.target.position.copy(a),t.target.updateMatrixWorld();const u=a.clone().addScaledVector(o,200);t.position.copy(u),t.updateMatrixWorld();const p=t.shadow.camera;p.position.copy(u),p.lookAt(a),p.updateMatrixWorld(!0);const h=p.matrixWorldInverse.copy(p.matrixWorld).invert(),d=n?[n]:$s.map(k=>k.bounds);let m=1/0,c=-1/0,f=1/0,l=-1/0;const i=new X;for(const k of d)for(const E of[k.x0-3,k.x1+3])for(const D of[k.z0-3,k.z1+3])for(const I of[n?-4:-.5,8])i.set(E,I,D).applyMatrix4(h),m=Math.min(m,i.x),c=Math.max(c,i.x),f=Math.min(f,i.y),l=Math.max(l,i.y);let g=1/0,x=-1/0;for(const k of[r.x0,r.x1])for(const E of[r.z0,r.z1])for(const D of[n?-4:-1,14])i.set(k,D,E).applyMatrix4(h),g=Math.min(g,-i.z),x=Math.max(x,-i.z);p.left=m,p.right=c,p.bottom=f,p.top=l,p.near=Math.max(.5,g-5),p.far=x+5,p.updateProjectionMatrix();const v=c-m,w=l-f,y=e/Math.max(v,w),M=Math.min(e,Math.max(256,Math.ceil(v*y/64)*64)),S=Math.min(e,Math.max(256,Math.ceil(w*y/64)*64));t.shadow.mapSize.set(M,S),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const z=p.far-p.near,b=Math.max(v,w)/e;return t.shadow.bias=-.05/z,t.shadow.normalBias=b*2.6,t.shadow.radius=1,C0.uPcss.value.set(z,b,2*Math.tan(.265*Math.PI/180),14),{range:z,texelM:b}}const Ar="villacana-pilot-settings-v2";class Tr{constructor(o={}){Gt(this,"value");Gt(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(Ar)??"{}")}catch{}this.value={...vr,...e,...o},this.value.quality in gs||(this.value.quality=vr.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(Ar,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function Dl(){const{scene:t}=await new Uc().loadAsync(ii("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(bs.x,bs.soil-.012,bs.z),t.rotation.y=bs.turn*Math.PI/180,t.traverse(o=>{var s;if(!(o instanceof F0))return;const e=o.material,n=e.name==="banana-leaf";o.material=w0({key:e.name,params:{side:Ao,map:e.map,alphaTest:e.alphaTest},translucency:n,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(s=e.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var r;return(r=e.emissiveMap)==null?void 0:r.dispose()}),e.dispose()}),t}const Gn=29.04,Ys=oe(Xe.lane.to,[Xe.lane.to[0]-Xe.lane.from[0],Xe.lane.to[1]-Xe.lane.from[1]]),Tc=.0101,_o=.742,Cl=(t,o)=>K(Ys,-t+Tc*o,o);function ql(t,o){if(Math.abs(t-Ys.ox)>2.1||Math.abs(o-Ys.oz)>2.1)return!1;const[e,n]=d0(Ys,t,o),s=-e+Tc*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function _l(t){const o=(e,n,s,r)=>{const a=r.map(([u,p])=>Cl(u,n*p));n<0&&a.reverse(),e.horizontal(a,s);for(let u=0;u<a.length;u++){const[p,h]=a[u],[d,m]=a[(u+1)%a.length];e.quad([p,-.012,h],[d,-.012,m],[d,s,m],[p,s,h])}};for(const e of[1,-1]){const n=e>0,s=n?5.91:1.67,r=n?7.34:1.81,a=_o,u=.886,p=u-.006;o(t.painted,e,n?.5:.208,[[a,a],[s,a],[s,u],[u,u],[u,r],[a,r]]),n?o(t.coir,e,.385,[[p,p],[s,p],[s,2.09],[1.93,2.09],[1.93,r],[p,r]]):o(t.coir,e,.138,[[p,p],[s,p],[s,r],[p,r]])}}function Gl(t){const[,o,e]=ko.find(u=>u.id==="cervantes").pts,n=oe(o,[e[0]-o[0],e[1]-o[1]]),s=(u,p,h,d,m,c,f)=>{const[l,i,g,x]=ve(n,p,h,-m,-d),v=([w,y],M)=>[w,M,y];u.quad(v(x,c),v(g,c),v(g,f),v(x,f)),u.quad(v(i,c),v(l,c),v(l,f),v(i,f)),u.horizontal([l,i,g,x],f)};s(t.stucco,.9,6,1.9,2.16,-.02,1.85),s(t.painted,.91,5.99,1.87,2.19,1.85,1.91),zo(t.painted,n,1.85,.91,5.99,-1.9,-1.87),zo(t.painted,n,1.85,.91,5.99,-2.19,-2.16),s(t.painted,.9,6,1.93,2.13,1.91,1.97),s(t.painted,1.8,5.1,.75,.87,0,.2);const[r,a]=K(n,3.45,-1.385);t.coir.obox(r,a,n.ax,n.az,4.55,1.045,-.01,.138)}function Rl(t){const o=new G0,e=(r,a,u,p,h,d)=>{const[m,c]=K(Ys,-(r+a)/2,(u+p)/2);o.obox(m,c,Ys.ax,Ys.az,a-r,p-u,h,d)};o.seed=-1,e(.768,1.205,-_o,_o,-.006,.0015),o.seed=0,e(.9,1.06,-_o,_o,.0015,.003),o.seed=1,e(.9,.914,-_o,_o,.003,.006),e(1.046,1.06,-_o,_o,.003,.006);for(let r=0;r<=49;r++){const a=(r-24.5)*.03;e(.914,1.046,Math.max(-_o,a-.008),Math.min(_o,a+.008),.003,.006)}const n=w0({key:"elena-corner-drain",surface:`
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
}`}),s=new F0(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,t.add(s)}function zo(t,o,e,n,s,r,a){t.horizontal(ve(o,n,s,r,a),e,!1)}function Wl(t){const{from:o,to:e}=Xe.lane,n=oe(o,[e[0]-o[0],e[1]-o[1]]),s=(S,z,b,k,E,D,I)=>{const[A,P]=K(n,(z+b)/2,(k+E)/2);S.obox(A,P,n.ax,n.az,b-z,E-k,D,I)},r=(S,z,b,[k,E,D,I],[A,P,q,R])=>{s(S,k,E,D,I,z,b),k<A&&zo(S,n,z,k,A,D,I),P<E&&zo(S,n,z,P,E,D,I),D<q&&zo(S,n,z,A,P,D,q),R<I&&zo(S,n,z,A,P,R,I)};s(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),r(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:u,width:p}=Xe.gardenWindow,h=-1.5-p/2,d=-1.5+p/2,m=a+u;s(t.timberDark,19.675,19.715,h,d,a,m);for(let S=0;S<24;S++){const z=a+S*u/24;s(t.timberDark,19.713,19.73,h+.025,d-.025,z,z+u/24-.007),S>0&&zo(t.timberDark,n,z,19.715,19.73,h+.025,d-.025)}s(t.painted,19.66,19.84,h-.045,d+.045,a-.075,a-.021),zo(t.painted,n,a-.075,19.68,19.84,h-.045,d+.045),r(t.terra,a-.021,a+.005,[19.66,19.855,h-.053,d+.053],[19.66,19.84,h-.045,d+.045]);for(let S=0;S<=6;S++){const z=h+.02+S*(p-.04)/6;s(t.ironG,19.782,19.802,z-.009,z+.009,a,m)}for(const S of[a+.05,m-.055]){s(t.ironG,19.798,19.822,h,d,S,S+.023);for(const z of[h+.02,d-.02])s(t.ironG,19.672,19.8,z-.012,z+.012,S,S+.023)}const c=K(n,18.55,1.16),f=K(n,19.55,.819),l=f[0]-c[0],i=f[1]-c[1],g=Math.hypot(l,i);t.painted.obox((c[0]+f[0])/2,(c[1]+f[1])/2,l/g,i/g,g,.119,0,.202),s(t.painted,19.985,20.099,.826,1.11,0,.201),s(t.painted,19.95,20.431,1.043,1.43,1.679,1.741),zo(t.painted,n,1.679,19.95,20.431,1.043,1.43),s(t.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(t.ironB,19.76,19.8,.947,1.377,2.364,2.395);const x=(S,z,b,k,E)=>s(S,19.78-z,19.78+z,.954-k,.954+k,b,E);x(t.ironB,.081,2.04,.081,2.066),x(t.ironB,.129,2.292,.129,2.316),x(t.ironB,.032,2.36,.032,2.431);const v=(S,z,b,k,E,D)=>{const I=(A,P,q,R=0)=>{const L=A%4<2?1:-1,_=(A+1)%4<2?1:-1,[W,j]=K(n,19.78+L*P-_*R,.954+_*P+L*R);return[W,q,j]};for(let A=0;A<4;A++)if(S.quad(I(A,b,z),I(A+1,b,z),I(A+1,E,k),I(A,E,k)),D)for(const P of[A,A+1]){const q=P===A?D:-D,R=I(P,b+.002,z),L=I(P,b+.002,z,q),_=I(P,E+.002,k,q),W=I(P,E+.002,k);q>0?t.ironB.quad(R,L,_,W):t.ironB.quad(L,R,W,_)}};v(t.ceramic,2.065,.072,2.294,.112,.012),v(t.ironB,2.315,.121,2.369,.03,0),t.coir.obox((c[0]+f[0])/2+.15*n.cx,(c[1]+f[1])/2+.15*n.cz,l/g,i/g,g,.18,0,.174),s(t.coir,19.51,19.994,.864,1.34,0,.175),s(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),r(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const w=Gn,y=(S,z,b,k,E,D,I)=>s(S,w+z,w+b,k,E,D,I);y(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),y(t.painted,-.565,.565,1.925,2.04,.34,1.82),y(t.painted,-.63,.63,1.57,2.02,.055,.37),zo(t.painted,n,.055,w-.63,w+.63,1.57,2.02),r(t.terra,.37,.405,[w-.657,w+.657,1.546,2.02],[w-.63,w+.63,1.57,2.02]),y(t.terra,-.475,.475,1.805,1.95,1.365,1.404),zo(t.terra,n,1.365,w-.475,w+.475,1.805,1.925),zo(t.stucco,n,1.81,w-.565,w+.565,2.04,2.415),r(t.painted,2.485,2.585,[w-.6,w+.6,1.79,2.41],[w-.565,w+.565,1.925,2.41]);for(const S of[.46,1.14,1.98,2.39]){y(t.ironG,-.557,.557,1.606,1.629,S,S+.018);for(const z of[-.548,.548])y(t.ironG,z-.01,z+.01,1.615,1.932,S,S+.018)}const M=(S,z,b)=>{const[k,E]=K(n,w+S,z);return[k,b,E]};for(let S=0;S<11;S++){const z=(S-5)*.109,b=S%2===1,k=(D,I)=>{const A=b?20:1,P=(q,R)=>{const L=Math.PI*(4*q/A+R/2+.25);return M(z+.013*Math.cos(L),1.608+.013*Math.sin(L),D+(I-D)*q/A)};for(let q=0;q<A;q++)for(let R=0;R<4;R++)t.ironG.quad(P(q,R),P(q+1,R),P(q+1,R+1),P(q,R+1))};if(!b){k(.4,2.409);continue}k(.4,1.526),k(1.654,2.409);const E=(D,I,A)=>{const P=Math.PI*D/8;return M(z+(.045+I)*Math.cos(P),A,1.59+(.069+I)*Math.sin(P))};for(let D=0;D<16;D++){for(const I of[1.598,1.618]){const A=I===1.618?D:D+1,P=2*D+1-A;t.ironG.quad(E(A,.008,I),E(P,.008,I),E(P,-.008,I),E(A,-.008,I))}for(const I of[-.008,.008]){const A=I<0?D:D+1,P=2*D+1-A;t.ironG.quad(E(A,I,1.618),E(P,I,1.618),E(P,I,1.598),E(A,I,1.598))}}}_l(t),Gl(t),s(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Ll(t,o){const e=new G0,n=(a,u,p,h,d,m)=>{const[c,f]=K(o,Gn+a,(p+h)/2);e.obox(c,f,o.ax,o.az,u,h-p,d,m)};e.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const a of[-.22,.22]){e.seed=0;for(const u of[a-.194,a+.194])n(u,.044,1.853,1.904,1.403,2.43);for(const u of[1.403,1.889,2.377]){n(a,.35,1.852,1.905,u,u+.052);const p=Gn+a;u>1.404&&zo(e,o,u,p-.172,p+.172,1.852,1.896)}for(let u=0;u<22;u++){e.seed=1+u+(a>0?22:0);const p=1.456+.039*u+(u>=11?.052:0),h=(m,c,f)=>{const[l,i]=K(o,Gn+a+m*.174,1.852+c);return[l,p+f,i]},d=(m,c,f,l)=>e.quad(h(1,m,c),h(-1,m,c),h(-1,f,l),h(1,f,l));d(0,0,0,.007),d(0,.007,.003,.0115),d(.003,.0115,.048,.034),d(.048,.024,0,0)}}const s=w0({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${Gn};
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
}`}),r=new F0(e.build(),s);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,t.add(r)}function jl(t,o){const{from:e,to:n}=Xe.lane,s=oe(e,[n[0]-e[0],n[1]-e[1]]);Ll(t,s),Rl(t);const r=(y,M,S)=>{const[z,b]=K(s,y,M);return new X(z,S,b)},a=Ot(2461),u=new G0,p=[],h=[],d=new X(0,1,0),m=(y,M,S,z)=>{const b=M.clone().sub(y).normalize(),k=new X(-s.cx,0,-s.cz).cross(b).normalize(),E=b.clone().cross(k),D=(P,q,R)=>{const L=R*Math.PI/3;return P.clone().addScaledVector(k,q*Math.cos(L)).addScaledVector(E,q*Math.sin(L)).toArray()},I=y.clone().addScaledVector(b,-S*.55),A=M.clone().addScaledVector(b,z*.55);for(let P=0;P<6;P++)u.quad(D(I,S,P),D(I,S,P+1),D(A,z,P+1),D(A,z,P))},c=(y,M)=>{m(y,M,.007,.002);for(let S=0;S<9;S++){const z=y.clone().lerp(M,.2+.1*S),b=S*2.4+a()*.5,k=new X(Math.cos(b),a()-.53,Math.sin(b)).normalize(),E=new Ss().setFromUnitVectors(d,k);E.multiply(new Ss().setFromAxisAngle(d,a()*Math.PI));const D=.061+.047*a();p.push(new Ve().compose(z,E,new X(D,D,D))),h.push(new f0(.066,.147,.031).multiplyScalar(.58+a()*.83))}},f=(y,M,S)=>{const z=new Zn(y),b=6*(y.length-1),k=z.getPoints(b),E=new X(-s.cx,0,-s.cz),D=k.map((I,A)=>{const P=z.getTangent(A/b),q=E.clone().cross(P).normalize(),R=P.clone().cross(q),L=X0.lerp(M,S,A/b)*(1+.06*Math.cos(1.2*A));return Array.from({length:10},(_,W)=>{const j=W*Math.PI/5+.016*A,F=L*(1+.09*Math.cos(3*j+.13*A));return I.clone().addScaledVector(q,F*Math.cos(j)).addScaledVector(R,F*Math.sin(j)).toArray()})});for(let I=1;I<D.length;I++){const A=D[I-1],P=D[I];for(let q=0;q<10;q++)u.quad(A[q],A[(q+1)%10],P[(q+1)%10],P[q])}return k},l=r(28.33,1.875,1.015),i=f([r(28.28,1.83,0),r(28.29,1.87,.48),r(28.31,1.89,.82),l,r(28.43,1.84,1.19),r(28.47,1.79,1.36),r(28.46,1.81,1.58),r(28.41,1.84,1.74),r(28.34,1.87,1.88)],.064,.026),g=[f([l,r(28.27,1.89,1.14),r(28.2,1.87,1.23),r(28.03,1.85,1.26),r(27.79,1.82,1.39)],.044,.019),f([i[24],r(28.49,1.77,1.24),r(28.53,1.73,1.37)],.022,.006),f([i[48],r(28.23,1.86,1.93),r(28.06,1.85,2.04),r(27.94,1.82,2.18),r(27.81,1.81,2.42)],.029,.012),f([i[43],r(28.43,1.78,1.96),r(28.39,1.76,2.11),r(28.32,1.79,2.32)],.019,.005),f([i[17],r(28.33,1.78,.99),r(28.24,1.77,1.15)],.015,.005)];for(const y of g)for(let M=0;M<7;M++){const S=y[Math.round((y.length-1)*(.13+.14*M))],z=new X((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);c(S,S.clone().add(z).addScaledVector(new X(s.cx,0,s.cz),-.105))}for(let y=0;y<13;y++){const M=18.65+.1*y,S=Math.max(1.04,1.32-.341*(M-18.55)),z=r(M,S,.15),b=r(M,S,.35+a()*.09);m(z,b,.016,.011);for(let k=0;k<11;k++){const E=k*2.4+a()*.3,D=r(M+.105*Math.cos(E),S+.15*Math.sin(E),.43+a()*.21);c(z.clone().lerp(b,.35+.065*k),D)}}const x=new qo;x.setAttribute("position",new we([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),x.setAttribute("uv",new we([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),x.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),x.computeVertexNormals();const v=new B1(x,o.leaves,p.length);p.forEach((y,M)=>{v.setMatrixAt(M,y),v.setColorAt(M,h[M])});const w=new F0(u.build(),o.bark);w.name="elena-grille-cane",v.name="elena-grille-leaves";for(const y of[w,v])y.castShadow=y.receiveShadow=!0,t.add(y)}const Fl=new Set(ya.map(t=>t.id)),Nl=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),a0=(t,o,e)=>[t,o,e],se=(t,o,e)=>new X(t,o,e);function $o(t){const o=[];for(const e of t){const n=o[o.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],n=o[o.length-1];if(Math.hypot(e[0]-n[0],e[1]-n[1])<=.02)o.pop();else break}return o}function Co(t,o){return Bo(t)>0===o?t:[...t].reverse()}function Bl(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const n=t[e],s=t[(e+1)%t.length],r=t[(e+2)%t.length],a=(s[0]-n[0])*(r[1]-s[1])-(s[1]-n[1])*(r[0]-s[0]);if(Math.abs(a)<1e-4)continue;const u=a>0?1:-1;if(o===0)o=u;else if(o!==u)return!1}return o!==0}function Fo(t){let o=1/0;for(const[e,n]of t)o=Math.min(o,st(e,n));return Number.isFinite(o)?o:-1}function Ht(t,o,e,n,s,r,a,u,p,h=u){if(r<=1e-4||a<=1e-4||p<=u)return;const d=-s,m=n,c=r*.5,f=a*.5,l=(M,S)=>[o+n*M+d*S,e+s*M+m*S],i=l(-c,-f),g=l(c,-f),x=l(c,f),v=l(-c,f),w=u-h,y=(M,S)=>t.quad(a0(M[0],u,M[1]),a0(S[0],u,S[1]),a0(S[0],p,S[1]),a0(M[0],p,M[1]),0,w);y(g,i),y(x,g),y(v,x),y(i,v),t.quad(a0(i[0],p,i[1]),a0(v[0],p,v[1]),a0(x[0],p,x[1]),a0(g[0],p,g[1])),t.quad(a0(g[0],u,g[1]),a0(x[0],u,x[1]),a0(v[0],u,v[1]),a0(i[0],u,i[1]))}function ue(t,o,e,n,s,r,a=s,u=r,p=Math.min(s,a),h=t,d=t){const m=e[0]-o[0],c=e[1]-o[1],f=Math.hypot(m,c);if(f<.01||r<=s||u<=a)return;const l=m/f,g=-(c/f)*n*.5,x=l*n*.5,v=[o[0]-g,o[1]-x],w=[o[0]+g,o[1]+x],y=[e[0]-g,e[1]-x],M=[e[0]+g,e[1]+x],S=s-p,z=a-p;h.quadUV(a0(y[0],a,y[1]),a0(v[0],s,v[1]),a0(v[0],r,v[1]),a0(y[0],u,y[1]),[0,z],[f,S],[f,r-p],[0,u-p]),d.quadUV(a0(w[0],s,w[1]),a0(M[0],a,M[1]),a0(M[0],u,M[1]),a0(w[0],r,w[1]),[0,S],[f,z],[f,u-p],[0,r-p]),t.quadUV(a0(v[0],s,v[1]),a0(w[0],s,w[1]),a0(w[0],r,w[1]),a0(v[0],r,v[1]),[0,S],[n,S],[n,r-p],[0,r-p]),t.quadUV(a0(M[0],a,M[1]),a0(y[0],a,y[1]),a0(y[0],u,y[1]),a0(M[0],u,M[1]),[0,z],[n,z],[n,u-p],[0,u-p]),t.quad(a0(v[0],r,v[1]),a0(w[0],r,w[1]),a0(M[0],u,M[1]),a0(y[0],u,y[1])),t.quad(a0(y[0],a,y[1]),a0(M[0],a,M[1]),a0(w[0],s,w[1]),a0(v[0],s,v[1]))}function je(t,o,e,n,s,r=s,a=.08){const u=e[0]-o[0],p=e[1]-o[1],h=Math.hypot(u,p);if(h<.01)return;const d=u/h,m=p/h,c=-m,f=d,l=.02,i=[o[0]-d*l,o[1]-m*l],g=[e[0]+d*l,e[1]+m*l],x=n*.5,v=n*.34,w=a*.42;zn(t,[[a0(i[0]-c*x,s,i[1]-f*x),a0(i[0]-c*x,s+w,i[1]-f*x),a0(i[0]+c*x,s+w,i[1]+f*x),a0(i[0]+c*x,s,i[1]+f*x)],[a0(g[0]-c*x,r,g[1]-f*x),a0(g[0]-c*x,r+w,g[1]-f*x),a0(g[0]+c*x,r+w,g[1]+f*x),a0(g[0]+c*x,r,g[1]+f*x)]]),zn(t,[[a0(i[0]-c*x,s+w,i[1]-f*x),a0(i[0]-c*v,s+a,i[1]-f*v),a0(i[0]+c*v,s+a,i[1]+f*v),a0(i[0]+c*x,s+w,i[1]+f*x)],[a0(g[0]-c*x,r+w,g[1]-f*x),a0(g[0]-c*v,r+a,g[1]-f*v),a0(g[0]+c*v,r+a,g[1]+f*v),a0(g[0]+c*x,r+w,g[1]+f*x)]])}function xo(t,o,e,n,s,r=[],a=n){const u=$o(e);if(u.length<3||Math.abs(Bo(u))<.1||s<=n)return;const p=Co(u,!0),h=r.map($o).filter(m=>m.length>=3&&Math.abs(Bo(m))>.05).map(m=>Co(m,!1));o.horizontal(p,s,!0,void 0,h),t.horizontal(p,n,!1,void 0,h);const d=n-a;for(const m of[p,...h])for(let c=0;c<m.length;c++){const f=m[c],l=m[(c+1)%m.length];t.quad(a0(l[0],n,l[1]),a0(f[0],n,f[1]),a0(f[0],s,f[1]),a0(l[0],s,l[1]),0,d)}}function Ec(t,o,e,n,s=[]){const r=$o(e);if(r.length<3||Math.abs(Bo(r))<.25)return;const a=Co(r,!0),u=s.map($o).filter(p=>p.length>=3&&Math.abs(Bo(p))>.1).map(p=>Co(p,!1));for(let p=0;p<a.length;p++){const h=a[p],d=a[(p+1)%a.length],m=d[0]-h[0],c=d[1]-h[1],f=Math.hypot(m,c);if(f<.1)continue;const l=c/f,i=-m/f,g=(h[0]+d[0])*.5+l*.06,x=(h[1]+d[1])*.5+i*.06;Ht(o,g,x,m/f,c/f,f+.16,.24,n-.06,n+.14)}if(u.length===0&&Bl(a)){const[p,h]=Os(a),d=n+.12,m=n+.72,c=a.map(([l,i])=>[St(l,p,.34),St(i,h,.34)]),f=a.map(([l,i])=>{const g=l-p,x=i-h,v=Math.hypot(g,x)||1;return[l+g/v*.14,i+x/v*.14]});for(let l=0;l<a.length;l++){const i=(l+1)%a.length;t.quad(a0(f[i][0],d,f[i][1]),a0(f[l][0],d,f[l][1]),a0(c[l][0],m,c[l][1]),a0(c[i][0],m,c[i][1]))}t.horizontal(c,m,!0)}else xo(t,t,a,n+.02,n+.24,u)}function D1(t,o,e,n,s,r,a,u,p,h,d,m=!0){const c=o(t.base.glass),f=o(t.base.timberDark),l=o(t.plaster);Ht(c,e+a*.02,n+u*.02,s,r,h,.04,p+.04,p+d-.04),Ht(f,e+a*.032,n+u*.032,s,r,h+.06,.05,p,p+.05),Ht(f,e+a*.032,n+u*.032,s,r,h+.06,.05,p+d-.05,p+d);for(const i of[-.5,0,.5])Ht(f,e+s*(i*h)+a*.035,n+r*(i*h)+u*.035,s,r,.045,.05,p+.04,p+d-.04);if(Ht(l,e+a*.055,n+u*.055,s,r,h+.14,.11,p-.05,p+.01),m){const i=h*.44;for(const g of[-1,1]){const x=g*(h*.5+i*.5+.03);Ht(f,e+s*x+a*.04,n+r*x+u*.04,s,r,i,.04,p+.02,p+d-.02)}}}function No(t,o,e,n,s,r,a,u,p,h,d,m,c=.035){Ht(e(t),n+u*(c*.5),s+p*(c*.5),r,a,d+.05,c,h-m*.5-.025,h+m*.5+.025),Ht(e(o),n+u*(c+.012),s+p*(c+.012),r,a,d,.024,h-m*.5,h+m*.5)}function Vl(t,o,e,n,s,r,a,u,p,h,d){const m=o(t.plaster),c=o(t.base.glass),f=o(t.base.timberDark),l=o(t.base.ironGreen),i=h*.5,g=p+d-i,x=10;for(let w=0;w<x;w++){const y=-i+h*w/x,M=-i+h*(w+1)/x,S=(y+M)*.5,z=Math.sqrt(Math.max(0,i*i-S*S)),b=M-y+.004;Ht(c,e+s*S+a*.02,n+r*S+u*.02,s,r,b,.04,p+.03,g+z);const k=i+.07,E=Math.sqrt(Math.max(0,k*k-S*S));Ht(m,e+s*S+a*.04,n+r*S+u*.04,s,r,b+.01,.06,g+z,g+E)}Ht(m,e+a*.06,n+u*.06,s,r,h+.2,.12,p-.07,p+.02);for(const w of[-1,1])Ht(f,e+s*(w*(i+.02))+a*.03,n+r*(w*(i+.02))+u*.03,s,r,.05,.05,p,g);const v=.065;for(const w of[-.72,-.36,0,.36,.72]){const y=w*i,M=g+Math.sqrt(Math.max(0,i*i-y*y))-.02;Tt(l,se(e+s*y+a*v,p+.01,n+r*y+u*v),se(e+s*y+a*v,M,n+r*y+u*v),.012,.012,6)}for(const w of[p+.35,g])Tt(l,se(e-s*i+a*v,w,n-r*i+u*v),se(e+s*i+a*v,w,n+r*i+u*v),.012,.012,6)}function Ul(t,o){const e=o(t.plaster),n=o(t.base.ironBlack),s=o(t.base.steel),[r,a]=Po.wall.points,u=go(Po.wall.top),p=.26,h=Math.max(1,Math.round(tc/12));for(let l=0;l<h;l++){const i=l/h,g=(l+1)/h,x=[St(r[0],a[0],i),St(r[1],a[1],i)],v=[St(r[0],a[0],g),St(r[1],a[1],g)],w=st(x[0],x[1]),y=st(v[0],v[1]),M=Math.min(w,y);ue(e,x,v,p,w-.3,u,y-.3,u,M),je(e,x,v,p+.08,u,u,.09)}const d=jo.ax,m=jo.az,c=-jo.cx,f=-jo.cz;for(const l of[-18,-14.5,-11,-7.5,-4]){const[i,g]=Re(l,p*.5),v=st(i,g)+.16,w=.24;Ht(e,i+c*.01,g+f*.01,d,m,w+.07,.03,v-.035,v+w+.035),Ht(n,i+c*.022,g+f*.022,d,m,w,.024,v,v+w);for(const y of[.33,.67])Ht(s,i+c*.034,g+f*.034,d,m,w-.02,.014,v+w*y-.01,v+w*y+.01)}}function $l(t,o){const e=o(t.plaster),n=o(t.base.terracotta),s=Po.gatehouse.ring,[r,a]=Os(s),u=st(r,a),p=Fo(s),h=u+Po.gatehouse.height;xo(e,e,s,p-.3,h,[],u);const d=Co($o(s),!0);for(let m=0;m<d.length;m++){const c=d[m],f=d[(m+1)%d.length],l=f[0]-c[0],i=f[1]-c[1],g=Math.hypot(l,i),x=i/g,v=-l/g;Ht(n,(c[0]+f[0])*.5+x*.05,(c[1]+f[1])*.5+v*.05,l/g,i/g,g+.16,.16,h-.14,h-.03),je(e,c,f,.3,h,h,.1)}for(const m of ss.windows){const c=s[m.face[0]],f=s[m.face[1]],l=f[0]-c[0],i=f[1]-c[1],g=Math.hypot(l,i),x=l/g,v=i/g;let w=i/g,y=-l/g;const M=St(c[0],f[0],m.along),S=St(c[1],f[1],m.along);(M-r)*w+(S-a)*y<0&&(w=-w,y=-y),Vl(t,o,M,S,x,v,w,y,u+m.sill,m.width,m.height)}{const m=ss.plaque,c=s[m.face[0]],f=s[m.face[1]],l=f[0]-c[0],i=f[1]-c[1],g=Math.hypot(l,i),x=l/g,v=i/g;let w=i/g,y=-l/g;const M=St(c[0],f[0],m.along),S=St(c[1],f[1],m.along);(M-r)*w+(S-a)*y<0&&(w=-w,y=-y),No(t.base.ceramicWhite,t.base.ceramicBlue,o,M,S,x,v,w,y,u+m.y,m.width,m.height)}for(const m of ss.wings){const c=m.from,f=m.to,l=st(c[0],c[1]),i=st(f[0],f[1]);ue(e,c,f,m.thickness,l-.3,l+m.heights[0],i-.3,i+m.heights[1],Math.min(l,i)),je(e,c,f,m.thickness+.06,l+m.heights[0],i+m.heights[1],.07)}{const[m,c]=ss.plinth.at,[f,l]=ss.plinth.face,i=Math.hypot(f,l)||1,g=f/i,x=l/i,v=-x,w=g,y=st(m,c),M=1.6,S=1.15,z=.35;Ht(e,m,c,v,w,M,z,y-.3,y+S,y),Ht(e,m,c,v,w,M+.08,z+.08,y+S,y+S+.06,y),No(t.base.ironBlack,t.base.ceramicWhite,o,m+g*(z*.5),c+x*(z*.5),v,w,g,x,y+S-.28,1.26,.26,.025)}{const m=[[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25]];for(let D=0;D+1<m.length;D++){const I=m[D],A=m[D+1],P=st(I[0],I[1]),q=st(A[0],A[1]),R=P+1.85,L=q+1.85;ue(e,I,A,.26,P-.3,R,q-.3,L,Math.min(P,q)),je(e,I,A,.32,R,L,.07)}const c=ss.juanGrisMouth,[f,l]=c.plaque.face,i=-l,g=f,[x,v]=c.plaque.at,w=st(x,v);No(t.base.ironBlack,t.base.ceramicWhite,o,x+f*.13,v+l*.13,i,g,f,l,w+c.plaque.y,c.plaque.width,c.plaque.height,.025);const[y,M]=c.planter.at,S=st(y,M);Ht(e,y,M,i,g,c.planter.width,c.planter.depth,S-.25,S+c.planter.height,S),Ht(o(t.base.soil),y,M,i,g,c.planter.width-.14,c.planter.depth-.14,S+c.planter.height-.04,S+c.planter.height+.02);const[z,b]=c.cctv.at,k=st(z,b),E=o(t.base.steel);Tt(E,se(z,k-.2,b),se(z,k+c.cctv.poleHeight+.6,b),.025,.022,8),Ht(o(t.base.painted),z+f*.1,b+l*.1,i,g,.14,.16,k+c.cctv.poleHeight+.48,k+c.cctv.poleHeight+.6)}}function Hl(t,o){const e=o(t.plaster),n=o(t.binDado),s=o(t.concrete),r=o(t.base.timberGreen),a=o(t.base.ironGreen),u=o(t.base.ironBlack),p=o(t.base.steel),h=o(t.base.lifeRing),d=o(t.base.glass),m=o(t.base.painted),c=We.binYard,f=c.front[0],l=c.front[1],i=c.northEnd[1],g=c.southEnd[1],x=c.roadFace[0],v=c.roadFace[1],w=st((f[0]+l[0])*.5,(f[1]+l[1])*.5),y=w+2.65,M=c.thickness;xo(s,s,[f,l,i,x,v],w-.3,w+.02,[],w);{const[b,k]=Re(-11,-1.6),[E,D]=Re(-3,-1.6);ue(u,[b,k],[E,D],.12,w-.02,w+.03)}const z=(b,k,E)=>{const D=Math.hypot(k[0]-b[0],k[1]-b[1])||1;return[b[0]+(k[0]-b[0])*E/D,b[1]+(k[1]-b[1])*E/D]};{const b=Math.hypot(l[0]-f[0],l[1]-f[1]),k=(l[0]-f[0])/b,E=(l[1]-f[1])/b,D=E,I=-k,A=c.doorway.at-c.doorway.width*.5,P=c.doorway.at+c.doorway.width*.5,q=w+c.doorway.height,R=z(f,l,A),L=z(f,l,P);ue(e,f,R,M,w-.3,y,w-.3,y,w,e,n),ue(e,L,l,M,w-.3,y,w-.3,y,w,e,n),ue(e,R,L,M,q,y,q,y,w,e,n),je(e,f,l,M+.06,y,y,.07);const _=z(f,l,c.doorway.at);Ht(u,_[0],_[1],k,E,c.doorway.width,.08,w-.05,q);for(const j of[-1,1]){const F=j*(c.doorway.width*.25);Ht(r,_[0]+k*F+D*.03,_[1]+E*F+I*.03,k,E,c.doorway.width*.48,.05,w+.02,q-.02),Ht(p,_[0]+k*(j*.08)+D*.065,_[1]+E*(j*.08)+I*.065,k,E,.025,.035,w+.95,w+1.15)}const W=(j,F)=>{const[U,tt]=z(f,l,j);return[U+D*(M*.5),tt+I*(M*.5),w+F]};{const[j,F,U]=W(5.5,1.93);No(t.base.ironBlack,t.base.ceramicWhite,o,j,F,k,E,D,I,U,.71,.95)}{const[j,F,U]=W(7.6,1.69);No(t.disabledBlue,t.base.ceramicWhite,o,j,F,k,E,D,I,U,.48,.48)}{const[j,F,U]=W(8.9,1.28);Ht(h,j+D*.09,F+I*.09,k,E,.37,.18,U-.38,U+.38),Ht(d,j+D*.185,F+I*.185,k,E,.16,.02,U+.04,U+.24);const[tt,ht,pt]=W(8.95,2.06);No(t.base.ceramicWhite,t.base.lifeRing,o,tt,ht,k,E,D,I,pt,.24,.32)}{const[j,F,U]=W(3.24,1.97);Ht(m,j+D*.06,F+I*.06,k,E,.3,.12,U-.23,U+.23),Ht(h,j+D*.115,F+I*.115,k,E,.2,.02,U-.15,U+.15)}{const[j,F]=z(f,l,9.1);Ht(e,j+D*(M*.5+.25),F+I*(M*.5+.25),k,E,1,.5,w-.25,w+.45,w),Ht(o(t.base.soil),j+D*(M*.5+.25),F+I*(M*.5+.25),k,E,.86,.36,w+.41,w+.46)}}{const b=Math.min(st(l[0],l[1]),st(i[0],i[1]));ue(e,l,i,M,b-.3,y,b-.3,y,w,e,n),je(e,l,i,M+.06,y,y,.07)}{const b=st(f[0],f[1]),k=st(g[0],g[1]);ue(e,f,g,M,b-.3,y,k-.3,y,w,n,e),je(e,f,g,M+.06,y,y,.07)}{const b=x[0]-i[0],k=x[1]-i[1],E=Math.hypot(b,k),D=b/E,I=k/E,A=-I,P=D,q=[i[0]+A*.16,i[1]+P*.16],R=[x[0]+A*.16,x[1]+P*.16];ue(n,q,R,.06,w-.05,Math.min(y,go(Po.wall.top)),w-.05,Math.min(y,go(Po.wall.top)),w,n,n);const[L,_]=Re(-.75,-.2);No(t.base.ironBlack,t.base.ceramicWhite,o,L,_,D,I,A,P,w+1.45,.7,.68)}{const b=Math.hypot(v[0]-x[0],v[1]-x[1]),k=(v[0]-x[0])/b,E=(v[1]-x[1])/b,D=E,I=-k,A=Math.min(st(x[0],x[1]),st(v[0],v[1])),P=c.streetDoor,q=Math.max(.02,P.at-P.width*.5),R=Math.min(b-.02,P.at+P.width*.5),L=z(x,v,q),_=z(x,v,R),W=A+P.height;q>.05&&ue(e,x,L,M,A-.3,y,A-.3,y,w,e,n),b-R>.05&&ue(e,_,v,M,A-.3,y,A-.3,y,w,e,n),ue(e,L,_,M,W,y,W,y,w,e,n),je(e,x,v,M+.06,y,y,.07);const j=z(x,v,P.at);Ht(u,j[0],j[1],k,E,P.width,.08,A-.05,W),Ht(r,j[0]+D*(M*.5+.04),j[1]+I*(M*.5+.04),k,E,P.width+.1,.06,A+.02,W+.02);for(let Nt=-3;Nt<=3;Nt++){const Zt=Nt*(P.width/7);Ht(a,j[0]+k*Zt+D*(M*.5+.075),j[1]+E*Zt+I*(M*.5+.075),k,E,.03,.018,A+.04,W)}const F=[x[0]-k*1.65+D*(M*.5+.09),x[1]-E*1.65+I*(M*.5+.09)],U=[v[0]-k*.35+D*(M*.5+.09),v[1]-E*.35+I*(M*.5+.09)];ue(u,F,U,.14,W+.02,W+.14);for(const Nt of[-.52,.52])Ht(p,j[0]+k*Nt+D*(M*.5+.08),j[1]+E*Nt+I*(M*.5+.08),k,E,.09,.08,W-.04,W+.09);const tt=z(x,v,1.9);Ht(m,tt[0]+D*(M*.5+.04),tt[1]+I*(M*.5+.04),k,E,.14,.08,A+1.15,A+1.38),Ht(u,tt[0]+D*(M*.5+.07),tt[1]+I*(M*.5+.07),k,E,.16,.14,A+2.38,A+2.52);for(const Nt of[-.08,.04]){const Zt=v[0]+k*Nt+D*(M*.5+.035),Vt=v[1]+E*Nt+I*(M*.5+.035);Tt(m,se(Zt,A-.1,Vt),se(Zt,y-.06,Vt),.022,.022,8)}const ht=[x[0]-k*2.1+D*(M*.5+.45),x[1]-E*2.1+I*(M*.5+.45)],pt=[x[0]+k*.1+D*(M*.5+.45),x[1]+E*.1+I*(M*.5+.45)],vt=st(ht[0],ht[1]);ue(s,ht,pt,.85,vt-.25,vt+.02,A-.25,A+.22)}{const b=f,k=[-41.6,30.35],E=st(b[0],b[1]),D=st(k[0],k[1]),I=2.05,A=1.55;ue(e,b,k,.24,E-.3,E+I,D-.3,D+A,Math.min(E,D)),je(e,b,k,.3,E+I,D+A,.07);const P=k[0]-b[0],q=k[1]-b[1],R=Math.hypot(P,q),L=P/R,_=q/R,W=-_,j=L,F=o(t.base.pot),U=o(t.base.soil),tt=o(t.leaf);tt.seed=.65;for(let ht=0;ht<5;ht++){const pt=.14+ht*.18,vt=St(b[0],k[0],pt)+W*.2,Nt=St(b[1],k[1],pt)+j*.2,Vt=st(vt,Nt)+1.05+ht%2*.26;Ht(F,vt,Nt,L,_,.2,.16,Vt-.16,Vt-.04),Ht(F,vt,Nt,L,_,.26,.2,Vt-.04,Vt+.06),Ht(U,vt,Nt,L,_,.21,.15,Vt+.04,Vt+.08),Ht(tt,vt+W*.02,Nt+j*.02,L,_,.24,.18,Vt+.07,Vt+.24)}}}function Yl(t,o){const e=o(t.plaster),n=o(t.base.roof),s=o(t.maroonMetal),r=o(t.base.ironBlack),a=o(t.base.ironGreen),u=o(t.greyBin),p=o(t.base.steel),h=o(t.base.timberDark),d=o(t.base.timberBench),m=o(t.base.painted),c=We.recess.points,f=go(We.recess.top);for(let l=0;l+1<c.length;l++){const i=c[l],g=c[l+1],x=st(i[0],i[1]),v=st(g[0],g[1]);ue(e,i,g,We.recess.thickness,x-.3,f,v-.3,f,Math.min(x,v)),je(e,i,g,We.recess.thickness+.06,f,f,.07)}{const l=c[0],i=c[1],g=i[0]-l[0],x=i[1]-l[1],v=Math.hypot(g,x),w=g/v,y=x/v,M=y,S=-w,z=[l[0]+w*.65+M*.34,l[1]+y*.65+S*.34],b=[i[0]-w*.75+M*.34,i[1]-y*.75+S*.34],k=st(z[0],z[1])+.12,E=st(b[0],b[1])+.12,D=.44;ue(e,z,b,.42,k-.3,k+D,E-.3,E+D,Math.min(k,E)),je(e,z,b,.5,k+D,E+D,.07);const I=l[0]+w*1.4+M*.16,A=l[1]+y*1.4+S*.16;Tt(m,se(I,k-.1,A),se(I,f-.05,A),.022,.022,8)}{const l=We.buildings[0],i=l.ring,g=go(l.top),x=Fo(i),[v,w]=Os(i),y=st(v,w)+.12;xo(e,e,i,x-.3,g,[],y);const M=Co($o(i),!0),S=M.map(([pt,vt])=>{const Nt=pt-v,Zt=vt-w,Vt=Math.hypot(Nt,Zt)||1;return[pt+Nt/Vt*.18,vt+Zt/Vt*.18]}),z=M.map(([pt,vt])=>[St(pt,v,.32),St(vt,w,.32)]);xo(n,n,S,g-.06,g+.05);for(let pt=0;pt<S.length;pt++){const vt=(pt+1)%S.length;n.quad(a0(S[vt][0],g+.05,S[vt][1]),a0(S[pt][0],g+.05,S[pt][1]),a0(z[pt][0],g+.24,z[pt][1]),a0(z[vt][0],g+.24,z[vt][1]))}n.horizontal(z,g+.24,!0);const b=i[3],k=i[2],E=k[0]-b[0],D=k[1]-b[1],I=Math.hypot(E,D),A=E/I,P=D/I,q=P,R=-A,L=Math.min(st(b[0],b[1]),st(k[0],k[1]))+.12,_=(pt,vt,Nt,Zt)=>{const Vt=b[0]+A*pt,E0=b[1]+P*pt,A0=Math.min(L+Nt,g-.16);Ht(r,Vt+q*.02,E0+R*.02,A,P,vt+.08,.05,L,A0+.04,L),Ht(s,Vt+q*.036,E0+R*.036,A,P,vt,.04,L+.02,A0,L),Zt&&Ht(r,Vt+q*.058,E0+R*.058,A,P,.03,.02,L+.02,A0),No(t.base.ironBlack,t.yellowBin,o,Vt+A*(vt*.26)+q*.055,E0+P*(vt*.26)+R*.055,A,P,q,R,(L+A0)*.56,.18,.22,.018)};_(1.42,1.78,2.04,!0),_(3.38,.94,1.88,!1);const W=i[0],j=i[1],F=1.15,U=8,tt=[.06,.35,.65,.94],ht=[];for(const pt of tt){const vt=[St(b[0],k[0],pt),St(b[1],k[1],pt)],Nt=[St(W[0],j[0],pt),St(W[1],j[1],pt)],Zt=[];for(let Vt=0;Vt<=U;Vt++){const E0=Vt/U,A0=g+.1+Math.sin(E0*Math.PI)*F;Zt.push(se(St(vt[0],Nt[0],E0),A0,St(vt[1],Nt[1],E0)))}ht.push(Zt);for(let Vt=0;Vt<U;Vt++)Tt(a,Zt[Vt],Zt[Vt+1],.018,.018,6)}for(let pt=1;pt<U;pt++)for(let vt=0;vt+1<ht.length;vt++)Tt(a,ht[vt][pt],ht[vt+1][pt],.01,.01,5)}{const[l,i]=We.serviceGate.points,g=Math.min(st(l[0],l[1]),st(i[0],i[1]))+.12,x=g+We.serviceGate.height,v=i[0]-l[0],w=i[1]-l[1],y=Math.hypot(v,w),M=v/y,S=w/y,z=S,b=-M,k=(l[0]+i[0])*.5,E=(l[1]+i[1])*.5;Ht(u,k,E,M,S,y,.08,g-.2,x),Ht(r,k+z*.045,E+b*.045,M,S,.035,.025,g,x),Ht(p,k+z*.045,E+b*.045,M,S,y+.06,.03,x-.05,x+.02)}{const l=We.buildings[1],i=l.ring,g=go(l.top),x=Fo(i),[v,w]=Os(i),y=st(v,w)+.12;xo(e,e,i,x-.3,g,[],y);const M=Co($o(i),!0);for(let L=0;L<M.length;L++)je(e,M[L],M[(L+1)%M.length],.24,g,g,.06);const S=i[3],z=i[2],b=z[0]-S[0],k=z[1]-S[1],E=Math.hypot(b,k),D=b/E,I=k/E,A=I,P=-D,q=(S[0]+z[0])*.5,R=(S[1]+z[1])*.5;Ht(r,q+A*.02,R+P*.02,D,I,.86,.04,y+.4,g-.25),Ht(u,q+A*.036,R+P*.036,D,I,.78,.03,y+.44,g-.29)}{const[l,i]=We.slattedGate.points,g=st(l[0],l[1]),x=st(i[0],i[1]),v=We.slattedGate.height,w=i[0]-l[0],y=i[1]-l[1],M=Math.hypot(w,y),S=w/M,z=y/M,b=z,k=-S;ue(h,l,i,.08,g-.3,g+v,x-.3,x+v);const E=4;for(let I=0;I<=E;I++){const A=I/E,P=St(l[0],i[0],A),q=St(l[1],i[1],A),R=St(g,x,A);Ht(r,P,q,S,z,.09,.14,R-.3,R+v+.04)}const D=15;for(let I=0;I<D;I++){const A=.12+I/D*(v-.2),P=[l[0]+b*.055,l[1]+k*.055],q=[i[0]+b*.055,i[1]+k*.055];ue(d,P,q,.03,g+A,g+A+.09,x+A,x+A+.09)}}}function Ol(t,o){const e=o(t.plaster),n=o(t.base.stuccoWarm),s=o(t.base.roof),r=o(t.base.terracotta),a=o(t.sandstone),u=o(t.concrete),p=o(t.base.ironBlack),h=o(t.base.steel),d=o(t.base.glass),m=o(t.base.timberDark),c=L1.buildings,f=w=>c.find(y=>y.id===w),l=We.hotelWing.ring,i=go(We.hotelWing.top),g=Fo(l);xo(e,s,l,g-.35,i,[],g);{const w=l[2],y=l[1],M=y[0]-w[0],S=y[1]-w[1],z=Math.hypot(M,S),b=M/z,k=S/z,E=-k,D=b;Ht(r,(w[0]+y[0])*.5+E*.08,(w[1]+y[1])*.5+D*.08,b,k,z+.2,.24,i-.14,i+.08);{const A=[w[0]+b*6+E*.14,w[1]+k*6+D*.14],P=[w[0]+b*27+E*.14,w[1]+k*27+D*.14],q=st(A[0],A[1]),R=st(P[0],P[1]);ue(a,A,P,.26,q-.3,q+.72,R-.3,R+.72,Math.min(q,R)),je(u,A,P,.32,q+.72,R+.72,.05)}const I=Za.features.find(A=>A.id==="picasso-stone-plinth");if(I){const[A,P]=I.points,q=st(A[0],A[1]),R=st(P[0],P[1]);ue(a,A,P,.24,q-.3,q+I.height,R-.3,R+I.height,Math.min(q,R)),je(u,A,P,.3,q+I.height,R+I.height,.05)}{const A=Za.ramp.ring,P=Fo(A),q=P+Za.ramp.rise,R=A[0],L=A[1],_=A[3],W=4;for(let U=0;U<W;U++){const tt=U/W,ht=(U+1)/W,pt=St(P+.16,q,ht),vt=[St(R[0],L[0],tt),St(R[1],L[1],tt)],Nt=[St(R[0],L[0],ht),St(R[1],L[1],ht)],Zt=[St(_[0],A[2][0],ht),St(_[1],A[2][1],ht)],Vt=[St(_[0],A[2][0],tt),St(_[1],A[2][1],tt)];Ze(u,[a0(vt[0],pt,vt[1]),a0(Vt[0],pt,Vt[1]),a0(Zt[0],pt,Zt[1]),a0(Nt[0],pt,Nt[1])],0,P-.25)}const j=se(R[0],P+.96,R[1]),F=se(L[0],q+.96,L[1]);Tt(p,j,F,.02,.02,8),Tt(p,se(R[0],P+.52,R[1]),se(L[0],q+.52,L[1]),.014,.014,6);for(let U=0;U<=3;U++){const tt=U/3,ht=St(R[0],L[0],tt),pt=St(R[1],L[1],tt),vt=St(P,q,tt);Tt(p,se(ht,vt-.1,pt),se(ht,vt+.96,pt),.018,.018,6)}}for(const A of[9.5,13.5,17.5,21.5,25.5]){const P=w[0]+b*A,q=w[1]+k*A,R=i-1.18,L=1.24,_=1.18;Ht(p,P+E*.025,q+D*.025,b,k,L,.05,R-_*.5,R+_*.5);for(let W=0;W<=4;W++){const j=St(-L*.5,L*.5,W/4);Ht(e,P+b*j+E*.055,q+k*j+D*.055,b,k,.075,.07,R-_*.5-.04,R+_*.5+.04);const F=St(-_*.5,_*.5,W/4);Ht(e,P+E*.055,q+D*.055,b,k,L+.08,.07,R+F-.038,R+F+.038)}}for(const A of[11.5,20]){const P=w[0]+b*A+E*.92,q=w[1]+k*A+D*.92,R=st(P,q),L=2.9,_=1.65,W=2.15;Ht(e,P,q,b,k,L,_,R-.3,R+W,R);for(let j=-4;j<=4;j++){const F=j*(L/9),U=[P+b*F-E*(_*.52),q+k*F-D*(_*.52)],tt=[P+b*F+E*(_*.58),q+k*F+D*(_*.58)];ue(h,U,tt,.14,R+W+.12,R+W+.18,R+W-.04,R+W+.02)}Ht(m,P+E*(_*.5+.02),q+D*(_*.5+.02),b,k,.95,.04,R+.02,R+1.9)}}const x=f("6465301UF1366N_part2");if(x){const w=x.ring,y=Fo(w),M=go(3.15);xo(e,e,w,y-.35,M,[],y);const S=Co($o(w),!0),[z,b]=Os(S),k=S.map(([I,A])=>{const P=I-z,q=A-b,R=Math.hypot(P,q)||1;return[I+P/R*.34,A+q/R*.34]});xo(e,u,k,M-.18,M+.06);const E=w[7],D=w[0];Tt(h,se(E[0],M+.95,E[1]),se(D[0],M+.95,D[1]),.02,.02,6);for(let I=0;I<=5;I++){const A=I/5,P=St(E[0],D[0],A),q=St(E[1],D[1],A);Tt(h,se(P,M,q),se(P,M+.95,q),.016,.016,6)}}const v=f("6465301UF1366N_part4");if(v){const w=v.ring,y=Fo(w),M=go(12.8);xo(n,u,w,y-.4,M,[],y);const S=Co($o(w),!0);for(let j=0;j<S.length;j++){const F=S[j],U=S[(j+1)%S.length];ue(e,F,U,.32,M-.05,M+.55),je(r,F,U,.4,M+.55,M+.55,.08)}const z=[-20.86,10.89],b=[11.55,48.76],k=b[0]-z[0],E=b[1]-z[1],D=Math.hypot(k,E),I=k/D,A=E/D,P=-A,q=I,R=[go(4.1),go(6.95),go(9.8)],L=1.45,_=11,W=(D-2)/_;for(const j of R){const F=(z[0]+b[0])*.5+P*(L*.5),U=(z[1]+b[1])*.5+q*(L*.5);Ht(e,F,U,I,A,D-.4,L,j-.22,j);const tt=j+.08,ht=j+1.02,pt=z[0]+I*.35+P*(L-.06),vt=z[1]+A*.35+q*(L-.06),Nt=b[0]-I*.35+P*(L-.06),Zt=b[1]-A*.35+q*(L-.06);Tt(p,se(pt,ht,vt),se(Nt,ht,Zt),.024,.024,6),Tt(p,se(pt,tt,vt),se(Nt,tt,Zt),.018,.018,6);const Vt=Math.floor((D-.7)/.36);for(let E0=0;E0<=Vt;E0++){const A0=E0/Vt,Z0=St(pt,Nt,A0),o0=St(vt,Zt,A0),Jt=E0%11===0?.022:.011;Tt(p,se(Z0,j,o0),se(Z0,ht,o0),Jt,Jt,4)}for(let E0=0;E0<=_;E0++){const A0=1+E0*W,Z0=z[0]+I*A0+P*(L*.48),o0=z[1]+A*A0+q*(L*.48);if(Ht(e,Z0,o0,I,A,.18,L*.92,j,j+2.65),E0<_){const Jt=1+(E0+.5)*W,Pt=z[0]+I*Jt,u0=z[1]+A*Jt,y0=W*.68;Ht(d,Pt+P*.03,u0+q*.03,I,A,y0,.05,j+.02,j+2.22),Ht(m,Pt+P*.05,u0+q*.05,I,A,y0+.08,.06,j+2.2,j+2.28);for(const ce of[-.5,0,.5])Ht(m,Pt+I*(ce*y0)+P*.052,u0+A*(ce*y0)+q*.052,I,A,.06,.06,j+.02,j+2.22)}}}Ht(e,(z[0]+b[0])*.5+P*(L*.52),(z[1]+b[1])*.5+q*(L*.52),I,A,D-.2,L+.1,M-.24,M)}}function Xl(t,o){const e=o(t.plaster),n=o(t.base.terracotta),s=o(t.base.ironBlack),r=o(t.base.steel),a=o(t.base.painted),u=o(t.base.timberDark),p=o(t.base.awning);{const[h,d]=zs.tower.centre,m=zs.tower.turn*Math.PI/180,c=Math.cos(m),f=Math.sin(m),l=go(zs.tower.top),i=st(h,d),g=i-.35,x=2.7*.5,v=2.15*.5,w=(P,q,R)=>[h+P*c-q*f,R,d+P*f+q*c],y=[[-1,-1],[1,-1],[1,1],[-1,1]],M=y.map(([P,q])=>w(P*x,q*x,g)),S=y.map(([P,q])=>w(P*v,q*v,l));for(let P=0;P<4;P++){const q=(P+1)%4;e.quadUV(M[q],M[P],S[P],S[q],[0,g-i],[2.7,g-i],[2.42,l-i],[.28,l-i])}e.quad(S[0],S[3],S[2],S[1]),e.quad(M[0],M[1],M[2],M[3]),Ht(e,h,d,c,f,2.28,2.28,l-.16,l+.06);const z=l-1.55,b=l-.35,k=((z+b)*.5-g)/(l-g),E=St(x,v,k),D=[{nx:f,nz:-c,tx:c,tz:f},{nx:c,nz:f,tx:-f,tz:c},{nx:-f,nz:c,tx:-c,tz:-f},{nx:-c,nz:-f,tx:f,tz:-c}];for(const P of D)for(const q of[-.36,0,.36]){const R=h+P.nx*(E+.012)+P.tx*q,L=d+P.nz*(E+.012)+P.tz*q;Ht(e,R-P.nx*.008,L-P.nz*.008,P.tx,P.tz,.18,.04,z-.03,b+.03),Ht(s,R+P.nx*.01,L+P.nz*.01,P.tx,P.tz,.12,.035,z,b)}const I=l+2.85;Ht(r,h,d,c,f,.24,.24,l+.04,l+.12),Tt(r,se(h,l+.06,d),se(h,I,d),.032,.018,8);const A=(P,q,R,L,_)=>{const W=-R,j=q;Tt(r,se(h-q*L*.4,P,d-R*L*.4),se(h+q*L*.6,P,d+R*L*.6),.014,.012,6);for(let F=0;F<_;F++){const U=F/(_-1),tt=h+q*St(-L*.38,L*.56,U),ht=d+R*St(-L*.38,L*.56,U),pt=St(.44,.19,U);Tt(r,se(tt-W*pt,P,ht-j*pt),se(tt+W*pt,P,ht+j*pt),.009,.009,5)}};A(l+1.88,c,f,1.35,6),A(l+2.58,-f,c,1.05,5)}{const h=Wn.ninetyMiles,d=h.ring,m=go(h.top),c=Fo(d);xo(e,e,d,c-.35,m,[],c);const f=Co($o(d),!0);for(let P=0;P<f.length;P++){const q=f[P],R=f[(P+1)%f.length];je(e,q,R,.28,m,m,.08)}const l=d[0],i=d[1],g=i[0]-l[0],x=i[1]-l[1],v=Math.hypot(g,x),w=g/v,y=x/v,[M,S]=Os(d);let z=x/v,b=-g/v;((l[0]+i[0])*.5-M)*z+((l[1]+i[1])*.5-S)*b<0&&(z=-z,b=-b);const k=Wn.sign,E=l[0]+w*k.along,D=l[1]+y*k.along;No(t.base.painted,t.base.ironBlack,o,E,D,w,y,z,b,m-k.below-k.height*.5,k.width,k.height,.04);const I=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],A=[2.45,2.2,2];for(let P=0;P+1<I.length;P++){const q=I[P],R=I[P+1],L=st(q[0],q[1]),_=st(R[0],R[1]),W=A[P];ue(e,q,R,.26,L-.3,L+W,_-.3,_+W,Math.min(L,_)),je(e,q,R,.32,L+W,_+W,.07);const j=R[0]-q[0],F=R[1]-q[1],U=Math.hypot(j,F),tt=j/U,ht=F/U,pt=ht,vt=-tt,Nt=(q[0]+R[0])*.5,Zt=(q[1]+R[1])*.5,Vt=(L+_)*.5;if(P===0){Ht(s,Nt+pt*.13,Zt+vt*.13,tt,ht,1.35,.05,Vt,Vt+2.05),Ht(a,Nt+pt*.15,Zt+vt*.15,tt,ht,1.25,.04,Vt+.02,Vt+2);const E0=[Nt-tt*1.4+pt*.14,Zt-ht*1.4+vt*.14],A0=[Nt+tt*1.4+pt*.14,Zt+ht*1.4+vt*.14],Z0=[A0[0]+pt*.95,A0[1]+vt*.95],o0=[E0[0]+pt*.95,E0[1]+vt*.95];Ze(p,[a0(E0[0],Vt+2.35,E0[1]),a0(A0[0],Vt+2.35,A0[1]),a0(Z0[0],Vt+2,Z0[1]),a0(o0[0],Vt+2,o0[1])],.06)}else P===1&&(Ht(s,Nt+pt*.13,Zt+vt*.13,tt,ht,1.05,.05,Vt,Vt+1.9),Ht(u,Nt+pt*.15,Zt+vt*.15,tt,ht,.96,.04,Vt+.02,Vt+1.86))}}{const h=Wn.gardenWall,d=h.points;for(let m=0;m+1<d.length;m++){const c=d[m],f=d[m+1],l=st(c[0],c[1]),i=st(f[0],f[1]);ue(e,c,f,h.thickness,l-.3,l+h.height,i-.3,i+h.height,Math.min(l,i)),je(e,c,f,h.thickness+.06,l+h.height,i+h.height,.07)}for(const m of[d[0],d[d.length-1]]){const c=st(m[0],m[1]);Ht(e,m[0],m[1],1,0,.34,.34,c-.3,c+h.height+.12,c),Ht(n,m[0],m[1],1,0,.4,.4,c+h.height+.12,c+h.height+.18)}}}function Zl(t,o){const e=o(t.plaster),n=o(t.base.terracotta),s=o(t.base.roof),r=o(t.concrete),a=o(t.sandstone),u=o(t.base.ironGreen),p=o(t.base.ironBlack),h=o(t.base.painted);{const d=zs.eastTerrace,m=d.ring,c=[m[2],m[1],m[0]];for(let L=0;L+1<c.length;L++){const _=c[L],W=c[L+1],j=Math.hypot(W[0]-_[0],W[1]-_[1]),F=Math.max(1,Math.round(j/5));for(let U=0;U<F;U++){const tt=[St(_[0],W[0],U/F),St(_[1],W[1],U/F)],ht=[St(_[0],W[0],(U+1)/F),St(_[1],W[1],(U+1)/F)],pt=st(tt[0],tt[1]),vt=st(ht[0],ht[1]);ue(e,tt,ht,d.wallThickness,pt-.3,pt+d.wallHeight,vt-.3,vt+d.wallHeight,Math.min(pt,vt)),je(n,tt,ht,d.wallThickness+.08,pt+d.wallHeight,vt+d.wallHeight,.07)}}const f=Fo(m);xo(r,r,m,f-.3,f+.14);const l=L1.buildings.find(L=>L.id==="6465801UF1366N_part3"),i=m[3],g=m[4],v=(st(i[0],i[1])+st(g[0],g[1]))*.5+3.6;if(l){const L=Fo(l.ring);xo(e,s,l.ring,L-.35,v,[],L),Ec(s,n,l.ring,v)}const w=g[0]-i[0],y=g[1]-i[1],M=Math.hypot(w,y),S=w/M,z=y/M,b=-z,k=S;for(let L=2.6;L<M-2;L+=4.6){const _=i[0]+S*L,W=i[1]+z*L;D1(t,o,_,W,S,z,b,k,st(_,W)+1.05,1.35,1.35,!0)}const E=1.8,D=.2,I=[i[0]-S*.2,i[1]-z*.2],A=[g[0]+S*.2,g[1]+z*.2],P=[A[0]+b*E,A[1]+k*E],q=[I[0]+b*E,I[1]+k*E];Ze(e,[a0(I[0],v,I[1]),a0(q[0],v,q[1]),a0(P[0],v,P[1]),a0(A[0],v,A[1])],D);const R=v-D;for(let L=.9;L<=M-.5;L+=2.6){const _=[i[0]+S*L-b*.08,i[1]+z*L-k*.08],W=[i[0]+S*L+b*(E-.14),i[1]+z*L+k*(E-.14)];ue(e,_,W,.22,R-.34,R+.02,R-.22,R+.02)}}{const d=or.points,m=1.95,c=or.thickness;for(let f=0;f+1<d.length;f++){const l=d[f],i=d[f+1],g=i[0]-l[0],x=i[1]-l[1],v=Math.hypot(g,x),w=g/v,y=x/v,M=y,S=-w,z=Math.max(2,Math.round(v/4.4));for(let b=0;b<z;b++){const k=[St(l[0],i[0],b/z),St(l[1],i[1],b/z)],E=[St(l[0],i[0],(b+1)/z),St(l[1],i[1],(b+1)/z)],I=st((k[0]+E[0])*.5,(k[1]+E[1])*.5)+m,A=Math.min(st(k[0],k[1]),st(E[0],E[1]));ue(e,k,E,c,A-.3,I,A-.3,I,A),je(e,k,E,c+.06,I,I,.07);const P=st(k[0],k[1]);Ht(e,k[0]+M*.1,k[1]+S*.1,w,y,.38,c+.22,P-.3,I+.08,P),Ht(e,k[0]+M*.1,k[1]+S*.1,w,y,.44,c+.28,I+.08,I+.14)}if(f===d.length-2){const b=st(i[0],i[1]);Ht(e,i[0]+M*.08,i[1]+S*.08,w,y,.4,c+.2,b-.3,b+m+.1,b)}if(f===1){const b=[St(l[0],i[0],.42),St(l[1],i[1],.42)],k=st(b[0],b[1])+.12,E=1.48,D=1.76;Ht(p,b[0]+M*(c*.5+.01),b[1]+S*(c*.5+.01),w,y,E+.08,.04,k-.04,k+D+.04);for(const I of[-1,1]){Ht(h,b[0]+w*(I*E*.25)+M*(c*.5+.025),b[1]+y*(I*E*.25)+S*(c*.5+.025),w,y,E*.47,.04,k,k+D);for(const A of[.35,1.4])Ht(p,b[0]+w*(I*E*.4)+M*(c*.5+.05),b[1]+y*(I*E*.4)+S*(c*.5+.05),w,y,.22,.016,k+A,k+A+.035)}}}}{const d=[[25.6,97.35],[24.5,96.17],[18.5,99.6],[11.5,102]],m=.9,c=1.42;for(let f=0;f+1<d.length;f++){const l=d[f],i=d[f+1],g=st(l[0],l[1]),x=st(i[0],i[1]),v=Math.min(g,x);ue(a,l,i,.32,g-.35,g+m,x-.35,x+m,v),je(r,l,i,.38,g+m,x+m,.06);const w=Math.hypot(i[0]-l[0],i[1]-l[1]),y=g+m+.06+c,M=x+m+.06+c,S=g+m+.14,z=x+m+.14;Tt(u,se(l[0],y,l[1]),se(i[0],M,i[1]),.022,.022,6),Tt(u,se(l[0],S,l[1]),se(i[0],z,i[1]),.018,.018,6);const b=Math.max(1,Math.round(w/2.2));for(let E=0;E<=b;E++){const D=E/b,I=St(l[0],i[0],D),A=St(l[1],i[1],D),P=St(g+m+.04,x+m+.04,D),q=St(y+.04,M+.04,D);Ht(u,I,A,1,0,.055,.055,P,q)}const k=Math.max(2,Math.floor(w/.15));for(let E=1;E<k;E++){const D=E/k,I=St(l[0],i[0],D),A=St(l[1],i[1],D),P=St(S,z,D),q=St(y,M,D);Tt(u,se(I,P,A),se(I,q,A),.01,.01,4)}}}}function Kl(t,o){const e=o(t.plaster),n=o(t.base.stuccoWarm),s=o(t.base.roof),r=o(t.base.terracotta),a=o(t.concrete),u=o(t.base.glass),p=o(t.base.timberDark),h=o(t.base.timber),d=o(t.azulejo),m=L1.buildings;for(const c of m){if(!c.floors||c.floors<=0||!c.ring||c.ring.length<3||Fl.has(c.id)||Nl.has(c.id))continue;const f=$o(c.ring);if(f.length<3||Math.abs(Bo(f))<1)continue;const[l,i,g,x]=U1(f),[v,w]=Os(f);if(v<-118||g<-118||l>44||x<-85||i>106)continue;const y=Fo(f),M=st(v,w),S=c.floors>=5,z=S?Do(c.floors,5,11)*3.05:c.floors===1?3.25:6.15,b=M+z;if(xo(S?n:e,S?a:s,f,y-.45,b,c.holes??[],y),S){const E=Co(f,!0);for(let D=0;D<E.length;D++){const I=E[D],A=E[(D+1)%E.length];ue(e,I,A,.34,b-.05,b+.7);const P=A[0]-I[0],q=A[1]-I[1],R=Math.hypot(P,q);if(R<4)continue;const L=P/R,_=q/R,W=q/R,j=-P/R,F=Math.min(c.floors,10);for(let U=1;U<F;U++){const tt=M+U*3.05;Ht(e,(I[0]+A[0])*.5+W*.25,(I[1]+A[1])*.5+j*.25,L,_,R-.8,.5,tt-.14,tt+.08);for(let ht=2;ht<R-1.8;ht+=3.8)Ht(u,I[0]+L*ht+W*.03,I[1]+_*ht+j*.03,L,_,2.1,.05,tt+.15,tt+2.15)}}}else{Ec(s,r,f,b,c.holes??[]);const E=Co(f,!0);for(let D=0;D<E.length;D++){const I=E[D],A=E[(D+1)%E.length],P=A[0]-I[0],q=A[1]-I[1],R=Math.hypot(P,q);if(R<3.6)continue;const L=(I[0]+A[0])*.5,_=(I[1]+A[1])*.5;if(L<-122||L>34||_<-75||_>92)continue;const W=P/R,j=q/R,F=q/R,U=-P/R,tt=st(L,_),ht=Math.min(3,Math.max(1,Math.floor((R-1.2)/3.4)));for(let pt=0;pt<ht;pt++){const vt=(pt+.5)/ht,Nt=St(I[0],A[0],vt),Zt=St(I[1],A[1],vt),Vt=st(Nt,Zt);D1(t,o,Nt,Zt,W,j,F,U,Vt+1.05,1.05,1.2,!0),c.floors>=2&&D1(t,o,Nt,Zt,W,j,F,U,Vt+3.95,1.05,1.2,!0)}R>5&&D===0&&No(t.base.timberDark,t.base.ceramicWhite,o,I[0]+W*.75,I[1]+j*.75,W,j,F,U,tt+1.55,.24,.18,.025)}}}{const c=[-62.95,53.61],f=[-49.77,45.71],l=f[0]-c[0],i=f[1]-c[1],g=Math.hypot(l,i),x=l/g,v=i/g,w=v,y=-x,M=St(c[0],f[0],.74),S=St(c[1],f[1],.74),z=st(M,S),b=2.6,k=.65,E=z+2.05,D=1;for(const A of[-1,1]){const P=M+x*(A*(D+.24))+w*(k*.5),q=S+v*(A*(D+.24))+y*(k*.5);Ht(e,P,q,x,v,.48,k,z-.3,z+3.15,z)}const I=10;for(let A=0;A<I;A++){const P=St(-D,D,A/I),q=St(-D,D,(A+1)/I),R=(P+q)*.5,L=E+Math.sqrt(Math.max(0,D*D-R*R));Ht(e,M+x*R+w*(k*.5),S+v*R+y*(k*.5),x,v,q-P+.02,k,L,z+3.15,z)}{const A=[M-x*(b*.58)-w*.05,S-v*(b*.58)-y*.05],P=[M+x*(b*.58)-w*.05,S+v*(b*.58)-y*.05],q=[P[0]+w*(k+.28),P[1]+y*(k+.28)],R=[A[0]+w*(k+.28),A[1]+y*(k+.28)];Ze(s,[a0(A[0],z+3.38,A[1]),a0(P[0],z+3.38,P[1]),a0(q[0],z+3.06,q[1]),a0(R[0],z+3.06,R[1])],.1)}Ht(u,M+w*.06,S+y*.06,x,v,1.72,.05,z+.04,z+2.38),Ht(p,M+w*.09,S+y*.09,x,v,.07,.06,z+.04,z+2.38),Ht(p,M+w*.09,S+y*.09,x,v,1.8,.06,z+2.36,z+2.44);for(const A of[-1,1])Ht(p,M+x*(A*.88)+w*.09,S+v*(A*.88)+y*.09,x,v,.07,.06,z+.04,z+2.38);No(t.base.timberDark,t.base.ceramicWhite,o,M+w*k,S+y*k,x,v,w,y,z+2.95,1.95,.32,.035)}{const c=Es.frame.origin,f=Es.frame.toward,l=oe(c,[f[0]-c[0],f[1]-c[1]]),i=(b,k)=>K(l,b,-k),g=l.ax,x=l.az,v=.62,w=1.05,y=Es.wall.thickness,M=Es.wall.pierWidth,S=(b,k)=>{const[E,D]=i(b,k),I=st(E,D);Ht(e,E,D,g,x,M,M,I-.28,I+w,I),Ht(e,E,D,g,x,M+.06,M+.06,I+w,I+w+.05)},z=(b,k,E,D,I,A)=>{const P=i(b,k),q=i(E,D);if(Math.hypot(q[0]-P[0],q[1]-P[1])<.15)return;const R=st(P[0],P[1]),L=st(q[0],q[1]);ue(e,P,q,A,R-.28,R+I,L-.28,L+I,Math.min(R,L)),je(e,P,q,A+.05,R+I,L+I,.05)};for(const b of Es.patios){const k=b.kind==="verge",E=k?Es.wall.vergeHeight:v,D=k?Es.wall.vergeThickness:y,I="gate"in b&&Array.isArray(b.gate)?b.gate:null;if(I){const[A,P]=I;A-b.s0>.35&&z(b.s0,b.oFront,A-M*.4,b.oFront,E,D),b.s1-P>.35&&z(P+M*.4,b.oFront,b.s1,b.oFront,E,D),S(A,b.oFront),S(P,b.oFront);const q=i(A+M*.45,b.oFront),R=i(P-M*.45,b.oFront),L=Math.min(st(q[0],q[1]),st(R[0],R[1]));if(Math.hypot(R[0]-q[0],R[1]-q[1])>.3){ue(p,q,R,.045,L+.22,L+.29),ue(p,q,R,.045,L+.78,L+.85);const W=7;for(let j=0;j<W;j++){const F=(j+.5)/W,U=St(q[0],R[0],F),tt=St(q[1],R[1],F);Ht(h,U,tt,g,x,.065,.032,L+.06,L+.96)}}}else z(b.s0,b.oFront,b.s1,b.oFront,E,D);if(k||(S(b.s0,b.oFront),S(b.s1,b.oFront)),b.northWall&&z(b.s0,b.oFront,b.s0,b.oBack,v+.25,y),b.southWall&&z(b.s1,b.oFront,b.s1,b.oBack,v+.25,y),b.bench&&I){const A=I[0]>(b.s0+b.s1)*.5?b.s0+1.35:b.s1-1.35,[P,q]=i(A,b.oFront-.55),R=st(P,q);Ht(e,P,q,g,x,1.15,.42,R-.22,R+.46,R),Ht(d,P,q,g,x,1.18,.44,R+.46,R+.5)}}}}function Jl(t,o){Ul(t,o),$l(t,o),Hl(t,o),Yl(t,o),Ol(t,o),Xl(t,o),Zl(t,o),Kl(t,o)}const Ic=()=>w0({key:"e1-clay",surface:Kr+`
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
}`});function Js(t,o,e,n,s){(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2])>=0?t.quad(o,e,n,s):t.quad(o,s,n,e)}function Q1(t,o,e,n,s,r,a,u,p){(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2])>=0?t.quadUV(o,e,n,s,r,a,u,p):t.quadUV(o,s,n,e,r,p,u,a)}function Ga(t,o,e,n,s,r,a,u,p,h){const d=bn(o,e,s);d[0]*h[0]+d[1]*h[1]+d[2]*h[2]>=0?t.quadUV(o,e,n,s,r,a,u,p):t.quadUV(o,s,n,e,r,p,u,a)}function Fe(t,o,e,n){const[s,r,a,u]=o,h=(r[2]-s[2])*(u[0]-s[0])-(r[0]-s[0])*(u[2]-s[2])>=0?[s,r,a,u]:[s,u,a,r],d=Math.min(h[0][1],h[1][1],h[2][1],h[3][1]),m=n!==void 0?Math.min(n,d-.02):void 0;Ze(t,h,Math.max(.02,e),m)}function Dc(t,o,e,n,s,r,a){const u=(e[2]-o[2])*(n[0]-o[0])-(e[0]-o[0])*(n[2]-o[2]);if(Math.abs(u)<1e-8)return;const[p,h,d,m,c,f]=u>0?[o,e,n,s,r,a]:[o,n,e,s,a,r],l=bn(p,h,d),i=t.vertex(p,l,m[0],m[1]),g=t.vertex(h,l,c[0],c[1]),x=t.vertex(d,l,f[0],f[1]);t.tri(i,g,x)}function fa(t,o,e,n){if(t.length<3)return[];const s=[],r=a=>n?a[o]>=e-1e-9:a[o]<=e+1e-9;for(let a=0;a<t.length;a++){const u=t[a],p=t[(a+t.length-1)%t.length],h=r(u),d=r(p);if(h!==d){const m=u[o]-p[o],c=Math.abs(m)>1e-12?(e-p[o])/m:0,f=o===0?1:0,l=[0,0];l[o]=e,l[f]=p[f]+c*(u[f]-p[f]),s.push(l)}h&&s.push(u)}return s}function to(t,o,e,n,s=[],r=(a,u)=>[a,u]){const a=i=>i.length>1&&i[0][0]===i[i.length-1][0]&&i[0][1]===i[i.length-1][1]?i.slice(0,-1):[...i],u=a(o);if(u.length<3)return;const p=s.map(a).filter(i=>i.length>=3),h=[...u,...p.flat()],d=Xn.triangulateShape(u.map(([i,g])=>new Te(i,g)),p.map(i=>i.map(([g,x])=>new Te(g,x)))),[m,c]=U1(u),f=Math.floor(m/e)*e,l=Math.floor(c/e)*e;for(const[i,g,x]of d){const v=[h[i],h[g],h[x]],w=Math.min(v[0][0],v[1][0],v[2][0]),y=Math.max(v[0][0],v[1][0],v[2][0]),M=Math.min(v[0][1],v[1][1],v[2][1]),S=Math.max(v[0][1],v[1][1],v[2][1]),z=Math.floor((w-f)/e),b=Math.floor((y-f)/e),k=Math.floor((M-l)/e),E=Math.floor((S-l)/e);for(let D=z;D<=b;D++){const I=f+D*e,A=I+e;let P=fa(v,0,I,!0);if(P=fa(P,0,A,!1),!(P.length<3))for(let q=k;q<=E;q++){const R=l+q*e,L=R+e;let _=fa(P,1,R,!0);if(_=fa(_,1,L,!1),_.length<3)continue;const W=[_[0][0],n(_[0][0],_[0][1]),_[0][1]],j=r(_[0][0],_[0][1]);for(let F=1;F+1<_.length;F++){const U=_[F],tt=_[F+1],ht=[U[0],n(U[0],U[1]),U[1]],pt=[tt[0],n(tt[0],tt[1]),tt[1]];Dc(t,W,ht,pt,j,r(U[0],U[1]),r(tt[0],tt[1]))}}}}}function Ce(t,o,e,n,s,r,a,u,p,h){const d=Math.max(1,Math.ceil(Math.abs(n-e)/a)),m=Math.max(1,Math.ceil(Math.abs(r-s)/u));for(let c=0;c<d;c++){const f=St(e,n,c/d),l=St(e,n,(c+1)/d);for(let i=0;i<m;i++){const g=St(s,r,i/m),x=St(s,r,(i+1)/m),[v,w]=K(o,f,g),[y,M]=K(o,f,x),[S,z]=K(o,l,x),[b,k]=K(o,l,g),E=[v,p(v,w),w],D=[y,p(y,M),M],I=[S,p(S,z),z],A=[b,p(b,k),k],P=h?h(f,g,v,w):[f,g],q=h?h(f,x,y,M):[f,x],R=h?h(l,x,S,z):[l,x],L=h?h(l,g,b,k):[l,g];Q1(t,E,D,I,A,P,q,R,L)}}}function tr(t,o,e=!1){const n=[],s=e?t.length:t.length-1;let r=0;for(let a=0;a<s;a++){const u=t[a],p=t[(a+1)%t.length],h=Math.hypot(p[0]-u[0],p[1]-u[1]);if(h<1e-5)continue;const d=Math.max(1,Math.ceil(h/o));for(let m=0;m<d;m++){const c=m/d;n.push({p:[St(u[0],p[0],c),St(u[1],p[1],c)],s:r+h*c})}r+=h}return!e&&t.length>0&&n.push({p:t[t.length-1],s:r}),n}function Xa(t,o){const e=t.length,n=[];for(let s=0;s<e;s++){const r=t[o?(s-1+e)%e:Math.max(0,s-1)],a=t[s],u=t[o?(s+1)%e:Math.min(e-1,s+1)];let p=a[0]-r[0],h=a[1]-r[1];const d=Math.hypot(p,h);d>1e-6&&(p/=d,h/=d);let m=u[0]-a[0],c=u[1]-a[1];const f=Math.hypot(m,c);f>1e-6&&(m/=f,c/=f);let l=d>1e-6&&f>1e-6?p+m:f>1e-6?m:p,i=d>1e-6&&f>1e-6?h+c:f>1e-6?c:h;const g=Math.hypot(l,i)||1;l/=g,i/=g;const x=-i,v=l;let w=1;if(d>1e-6&&f>1e-6){const y=-h,M=p,S=x*y+v*M;w=S>.35?Do(1/S,1,1.4):1.4}n.push({nx:x,nz:v,scale:w})}return n}function Er(t,o,e,n,s,r,a,u=0,p){const h=tr(o,s,!1);if(h.length<2)return;const d=Xa(h.map(f=>f.p),!1),m=[];for(let f=0;f<=r;f++)m.push(St(-e,n,f/r));const c=h.map((f,l)=>{const i=d[l];return m.map(g=>{const x=f.p[0]+i.nx*g*i.scale,v=f.p[1]+i.nz*g*i.scale;return[x,a(x,v),v]})});for(let f=0;f+1<c.length;f++){const l=h[f].s,i=h[f+1].s;for(let g=0;g<r;g++){const x=m[g],v=m[g+1];Q1(t,c[f][g],c[f][g+1],c[f+1][g+1],c[f+1][g],[l,x],[l,v],[i,v],[i,x])}if(u>0){const g=p??t,x=c[f][0],v=c[f+1][0],w=d[f],y=[-w.nx,0,-w.nz];Ga(g,[x[0],x[1]-u,x[2]],[v[0],v[1]-u,v[2]],v,x,[l,0],[i,0],[i,u],[l,u],y);const M=c[f][r],S=c[f+1][r],z=[w.nx,0,w.nz];Ga(g,[M[0],M[1]-u,M[2]],[S[0],S[1]-u,S[2]],S,M,[l,0],[i,0],[i,u],[l,u],z)}}}function Cc(t,o){const e=o.length;if(e<3)return;const n=o.map(({left:s,right:r,base:a,top:u})=>{const p=Math.max(u,a+.04);return[[s[0],a,s[1]],[s[0],p,s[1]],[r[0],p,r[1]],[r[0],a,r[1]]]});for(let s=0;s<e;s++){const r=n[s],a=n[(s+1)%e];for(let u=0;u<4;u++){const p=(u+1)%4;t.quad(r[u],r[p],a[p],a[u])}}}function yo(t,o,e,n,s,r,a,u=.85){const p=tr(o,u,a);if(p.length<(a?3:2))return;const h=p.map(f=>f.p),d=Xa(h,a),m=e*.5,c=h.map((f,l)=>{const i=d[l],g=i.nx*m*i.scale,x=i.nz*m*i.scale,v=[f[0]-g,f[1]-x],w=[f[0]+g,f[1]+x],y=r(v[0],v[1]),M=r(w[0],w[1]),S=Math.min(y,M)-s,z=Math.max(Math.max(y,M)+n,S+.04);return{left:v,right:w,base:S,top:z}});a?Cc(t,c):On(t,c)}function Ir(t,o,e,n,s,r){for(let a=0;a<r;a++){const u=a/r*Math.PI*2,p=(a+1)/r*Math.PI*2,h=Math.cos(u),d=Math.sin(u),m=Math.cos(p),c=Math.sin(p);for(let f=0;f+1<s.length;f++){const[l,i]=s[f],[g,x]=s[f+1];if(Math.hypot(g-l,x-i)<1e-5)continue;const v=[o+l*h,e+i,n+l*d],w=[o+g*h,e+x,n+g*d],y=[o+g*m,e+x,n+g*c],M=[o+l*m,e+i,n+l*c];if(l<1e-5&&g>1e-5){const S=bn(v,y,w),z=t.vertex(v,S,0,i),b=t.vertex(y,S,p*g,x),k=t.vertex(w,S,u*g,x);t.tri(z,b,k)}else if(g<1e-5&&l>1e-5){const S=bn(v,w,M),z=t.vertex(v,S,u*l,i),b=t.vertex(w,S,0,x),k=t.vertex(M,S,p*l,i);t.tri(z,b,k)}else t.quadUV(v,w,y,M,[u*l,i],[u*g,x],[p*g,x],[p*l,i])}}}function Dr(t,o,e,n,s,r){const a=[0,1,0],u=t.vertex([o,e,n],a,o,n),p=t.vertexCount;for(let h=0;h<r;h++){const d=h/r*Math.PI*2,m=o+Math.cos(d)*s,c=n+Math.sin(d)*s;t.vertex([m,e,c],a,m,c)}for(let h=0;h<r;h++){const d=(h+1)%r;t.tri(u,p+d,p+h)}}function Xo(t){const o=$c.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function h1(t,o){const e=Bo(t)<0,n=Xa(t,!0),s=e?-1:1;return t.map((r,a)=>[r[0]+n[a].nx*o*s*n[a].scale,r[1]+n[a].nz*o*s*n[a].scale])}function Ql(t){const[o,e]=ns(t,0),n=Ts.cx,s=Ts.cz;for(let r=0;r+1<mn.length;r++){const[a,u]=mn[r],[p,h]=mn[r+1],d=p-a,m=h-u,c=n*m-s*d;if(Math.abs(c)<1e-9)continue;const f=((a-o)*m-(u-e)*d)/c,l=((a-o)*s-(u-e)*n)/c;if(l>=-1e-4&&l<=1+1e-4)return f}return 8}function t3(t,o,e){const n=Ic(),s=Hn.every(([r,a])=>Number.isFinite(r)&&Number.isFinite(a))?Hn:es.centreRowPalms.items.map(r=>r.at);{const r=o(n),a=o(t.base.junctionStone),u=o(t.base.ironBlack),p=o(t.concrete),h=o(t.base.lawn),d=o(t.plaster),m=y=>y<=134?.95:St(.95,1.95,cr(134,140.5,y)),c=(y,M,S=0)=>{const[z,b]=ke(y,M);return[z,st(z,b)+S,b]},f=123,l=140.5,i=35;for(let y=0;y<i;y++){const M=St(f,l,y/i),S=St(f,l,(y+1)/i),z=m(M),b=m(S);Js(r,c(M,-z),c(M,0),c(S,0),c(S,-b)),Js(r,c(M,0),c(M,z),c(S,b),c(S,0));const k=c(M,-z),E=c(S,-b),D=c(M,z),I=c(S,b);r.quad([E[0],E[1]-.16,E[2]],[k[0],k[1]-.16,k[2]],k,E),r.quad([D[0],D[1]-.16,D[2]],[I[0],I[1]-.16,I[2]],I,D)}for(const y of[132.5,135.5]){const M=m(y);Fe(a,[c(y-.12,-M,.006),c(y-.12,M,.006),c(y+.12,M,.006),c(y+.12,-M,.006)],.04)}const g=[{s:126.8,o:.32,ls:.44,lo:.36},{s:130.6,o:-.28,ls:.48,lo:.38},{s:133.6,o:.22,ls:.44,lo:.36}];for(const y of g){const M=y.ls*.5,S=y.lo*.5;Fe(u,[c(y.s-M,y.o-S,.008),c(y.s-M,y.o+S,.008),c(y.s+M,y.o+S,.008),c(y.s+M,y.o-S,.008)],.03);const z=M-.035,b=S-.035;Fe(p,[c(y.s-z,y.o-b,.011),c(y.s-z,y.o+b,.011),c(y.s+z,y.o+b,.011),c(y.s+z,y.o-b,.011)],.025)}const x=123,v=134.2,w=14;for(const y of[-1,1]){for(let z=0;z<w;z++){const b=St(x,v,z/w),k=St(x,v,(z+1)/w),E=y*1.09,D=y*3.6;Js(h,c(b,E,.07),c(b,D,.07),c(k,D,.07),c(k,E,.07))}const M=[];for(let z=0;z<=w;z++)M.push(ke(St(x,v,z/w),y*1.02));M.push(ke(v,y*3.55)),yo(d,M,.14,.11,.14,st,!1,.8);const S=[];for(let z=0;z<=4;z++){const b=St(136.8,139.9,z/4);S.push(ke(b,y*(m(b)+.07)))}yo(d,S,.16,.14,.15,st,!1,.8)}}{const r=o(n),a=o(t.base.painted),u=o(t.base.junctionStone),p=o(t.base.lawn),h=o(t.plaster);Er(r,mn,.95,.95,1,2,(x,v)=>st(x,v)+.003,.15,h);for(const x of Mi.flights){const v=x.foot,w=x.toward,y=oe(v,[w[0]-v[0],w[1]-v[1]]),[M,S]=K(y,x.end,0),z=st(v[0],v[1]),b=st(M,S),k=Math.max(.24,b-z),E=Math.min(z,b)-.18,[D,I]=x.across,A=(_,W,j)=>{const[F,U]=K(y,_,W);return[F,j,U]};x.risers.forEach((_,W)=>{const j=W+1<x.risers.length?x.risers[W+1]:x.end,F=z+k*(W+1)/x.risers.length+.018,U=F-.032;Fe(a,[A(_,D,U),A(_,I,U),A(j,I,U),A(j,D,U)],.1,E);const tt=Math.min(_+.085,j);Fe(u,[A(_,D,F),A(_,I,F),A(tt,I,F),A(tt,D,F)],.032,U),j>tt+.005&&Fe(r,[A(tt,D,F),A(tt,I,F),A(j,I,F),A(j,D,F)],.032,U)});const P=I,q=.95,R=6,L=_=>z+k*Do(_/x.end,0,1)+.016;for(let _=0;_<R;_++){const W=St(-.15,x.end+.15,_/R),j=St(-.15,x.end+.15,(_+1)/R),F=L(W),U=L(j);Fe(r,[A(W,P,F),A(W,q,F),A(j,q,U),A(j,P,U)],.038),Fe(a,[A(W,P,F-.038),A(W,q,F-.038),A(j,q,U-.038),A(j,P,U-.038)],.1,E)}}const{offset:d,thickness:m,coping:c,below:f}=Rn.wall,l=Rn.lawnBelowPath;for(const[x,v]of Rn.spans){const w=Math.max(2,Math.ceil((v-x)/1)),y=Array.from({length:w+1},(M,S)=>{const z=St(x,v,S/w),b=Ql(z),k=ns(z,b),E=ns(z,d),D=ns(z,d+m),I=ns(z,Math.max(d+m+.3,b-.95)),A=st(k[0],k[1])-l,P=st(E[0],E[1]),q=Math.min(P,A)-f,R=Math.max(A,P+.08)+c;return{outer:E,inner:D,edge:I,lawnY:A,footY:q,wallTopY:R}});On(h,y.map(M=>({left:M.outer,right:M.inner,base:M.footY,top:M.wallTopY})));for(let M=0;M+1<y.length;M++){const S=y[M],z=y[M+1],b=[(S.inner[0]+S.edge[0])*.5,(S.inner[1]+S.edge[1])*.5],k=[(z.inner[0]+z.edge[0])*.5,(z.inner[1]+z.edge[1])*.5];Js(p,[S.inner[0],S.lawnY,S.inner[1]],[b[0],S.lawnY,b[1]],[k[0],z.lawnY,k[1]],[z.inner[0],z.lawnY,z.inner[1]]),Js(p,[b[0],S.lawnY,b[1]],[S.edge[0],S.lawnY,S.edge[1]],[z.edge[0],z.lawnY,z.edge[1]],[k[0],z.lawnY,k[1]])}for(const M of[y[0],y[y.length-1]]){const S=tr([M.inner,M.edge],1,!1).map(b=>b.p),z=Xa(S,!1);On(h,S.map((b,k)=>{const E=z[k].nx*.09,D=z[k].nz*.09,I=Math.min(st(b[0],b[1]),M.lawnY)-f;return{left:[b[0]-E,b[1]-D],right:[b[0]+E,b[1]+D],base:I,top:Math.max(M.lawnY+c,I+.08)}}))}}const i=Xo("picasso-west-lawn-strip");to(p,i,1.5,(x,v)=>st(x,v)+.04),yo(h,i,.12,.06,.12,st,!0,1);const g=Xo("picasso-west-brick-path");to(o(t.base.terracotta),g,1.5,(x,v)=>st(x,v)+.012)}{const r=o(t.asphalt),a=o(t.asphaltStripe),u=o(t.disabledBlue),p=o(t.concrete),h=o(t.plaster),d=o(t.base.soil),m=o(t.base.lawn),c=o(t.base.terracotta);to(r,Va,2.5,(D,I)=>st(D,I)),to(r,Ua,2.5,(D,I)=>st(D,I)-.002);const f=(D,I)=>st(D,I)+.008,l=.11;for(const[D,I]of[[2,74],[79,97.5]]){Ce(a,Ts,D,I,2.95-l*.5,2.95+l*.5,1.5,.2,f);const A=Math.round((I-D)/2.5);for(let P=0;P<=A;P++){const q=P===A?I:D+P*2.5;Ce(a,Ts,q-l*.5,q+l*.5,2.95-4.8,2.95,.2,1.2,f)}}const[i,g]=Po.centreRow.points,x=Math.hypot(g[0]-i[0],g[1]-i[1]),v=oe(i,[g[0]-i[0],g[1]-i[1]]),w=s.map(([D,I])=>d0(v,D,I)[0]),y=(D,I)=>w.some(A=>Math.abs(D-A)<I),M=Math.ceil(x/1);for(let D=0;D<M;D++){const I=St(0,x,D/M),A=St(0,x,(D+1)/M);y((I+A)*.5,.65)||Ce(a,v,I,A,-.06,.06,1,.2,f)}const S=Math.floor(x/2.5);for(let D=0;D<=S;D++){const I=Math.min(x,D*2.5);y(I,.85)||(Ce(a,v,I-l*.5,I+l*.5,-4.8,0,.2,1.2,f),Ce(a,v,I-l*.5,I+l*.5,0,4.8,.2,1.2,f))}const[z,b]=Po.southRow.points,k=oe(z,[b[0]-z[0],b[1]-z[1]]),E=[0,3.2,6.4,8.9,11.4,14];Ce(a,k,0,14,2.2-l*.5,2.2+l*.5,1,.2,f);for(const D of E)Ce(a,k,D-l*.5,D+l*.5,-2.5,2.2,.2,1.2,f);for(const[D,I]of[[0,3.2],[3.2,6.4]]){const A=(D+I)*.5,P=-.25,q=.68;Ce(u,k,A-q,A+q,P-q,P+q,.7,.7,f);const R=(_,W)=>st(_,W)+.011,L=.09;Ce(a,k,A-q-L,A+q+L,P-q-L,P-q,.8,.1,R),Ce(a,k,A-q-L,A+q+L,P+q,P+q+L,.8,.1,R),Ce(a,k,A-q-L,A-q,P-q,P+q,.1,.8,R),Ce(a,k,A+q,A+q+L,P-q,P+q,.1,.8,R),Ce(a,k,A-.14,A-.06,P-.34,P+.12,.1,.3,R),Ce(a,k,A-.14,A+.26,P+.04,P+.12,.3,.1,R),Ce(a,k,A+.18,A+.26,P+.04,P+.32,.1,.2,R),Ce(a,k,A-.3,A+.04,P+.22,P+.3,.2,.1,R),Ce(a,k,A-.3,A-.22,P-.02,P+.3,.1,.2,R)}{const D=(L,_,W)=>{const[j,F]=K(k,L,_);return[j,st(j,F)+W,F]};for(let L=0;L<4;L++){const _=St(1.95,3.25,L/4),W=St(1.95,3.25,(L+1)/4),j=St(.008,.18,L/4),F=St(.008,.18,(L+1)/4);Fe(p,[D(2.45,_,j),D(2.45,W,F),D(3.95,W,F),D(3.95,_,j)],.14)}}{const[D,I]=We.binYard.front,A=oe(D,[I[0]-D[0],I[1]-D[1]]);Ce(a,A,5.2,7.3,2.25,2.35,1,.1,f),Ce(a,A,7.25,7.35,1.9,2.75,.1,.5,f)}{const I=oc,P=I-.24,[q,R]=Ea,L=Array.from({length:36},(F,U)=>{const tt=U/36*Math.PI*2,ht=Math.cos(tt),pt=Math.sin(tt),vt=[q+ht*I,R+pt*I],Nt=[q+ht*P,R+pt*P],Zt=st(vt[0],vt[1]),Vt=st(Nt[0],Nt[1]);return{left:vt,right:Nt,base:Math.min(Zt,Vt)-.12,top:Math.max(Zt,Vt)+.18}});Cc(h,L);const _=3,W=(F,U)=>{const tt=U/36*Math.PI*2,ht=q+Math.cos(tt)*F,pt=R+Math.sin(tt)*F;return[ht,st(ht,pt)+.14,pt]},j=[q,st(q,R)+.14,R];for(let F=0;F<36;F++){const U=(F+1)%36,tt=(P+.02)/_,ht=W(tt,F),pt=W(tt,U);Dc(d,j,pt,ht,[q,R],[pt[0],pt[2]],[ht[0],ht[2]]);for(let vt=1;vt<_;vt++){const Nt=(P+.02)*vt/_,Zt=(P+.02)*(vt+1)/_;Js(d,W(Nt,F),W(Zt,F),W(Zt,U),W(Nt,U))}}}for(const[D,I]of s){const A={ox:D,oz:I,ax:v.ax,az:v.az,cx:v.cx,cz:v.cz},P=.44,q=[K(A,-P,-P),K(A,P,-P),K(A,P,P),K(A,-P,P)];yo(h,q,.12,.16,.1,st,!0,.5);const R=.4,L=st(D,I)+.13,_=(W,j)=>{const[F,U]=K(A,W,j);return[F,L,U]};Fe(d,[_(-R,-R),_(-R,R),_(R,R),_(R,-R)],.14)}{const D=Xo("picasso-gatehouse-island"),I=Xo("picasso-gatehouse-lawn");to(c,D,1.5,(P,q)=>st(P,q)+.15),yo(h,D,.18,.165,.12,st,!0,.8),to(m,I,1.2,(P,q)=>st(P,q)+.195),yo(h,I,.14,.215,.08,st,!0,.8);const A=Xo("picasso-entry-planter");to(d,A,1,(P,q)=>st(P,q)+.22),yo(h,A,.18,.25,.12,st,!0,.7)}}{const r=o(t.azulejo),a=o(t.base.terracotta),u=o(t.plaster),p=o(t.base.soil),h=o(t.gravel),d=o(t.base.coping),m=o(t.base.poolTile),[c,f]=Po.southRow.points,l=oe(c,[f[0]-c[0],f[1]-c[1]]),i=[-l.cx,0,-l.cz],g=-1.2,x=13.4,v=28,w=I=>{const A=Do((I-1.5)/7,0,1);return-.32*Math.sin(A*Math.PI)};for(let I=0;I<v;I++){const A=St(g,x,I/v),P=St(g,x,(I+1)/v),q=2.38+w(A),R=2.38+w(P),L=q+.44,_=R+.44,W=L+.48,j=_+.48,[F,U]=K(l,A,q),[tt,ht]=K(l,P,R),[pt,vt]=K(l,A,L),[Nt,Zt]=K(l,P,_),[Vt,E0]=K(l,A,W),[A0,Z0]=K(l,P,j),o0=st(F,U),Jt=st(tt,ht),Pt=Math.max(o0+.28,st(Vt,E0)+.16),u0=Math.max(Jt+.28,st(A0,Z0)+.16),y0=(o0+Pt)*.5,ce=(Jt+u0)*.5;Ga(r,[F,o0-.02,U],[tt,Jt-.02,ht],[tt,ce-.025,ht],[F,y0-.025,U],[A,0],[P,0],[P,.154],[A,.154],i);const[m0,Y0]=K(l,A,q-.02),[J0,ie]=K(l,P,R-.02);Fe(a,[[m0,y0,Y0],[pt,y0,vt],[Nt,ce,Zt],[J0,ce,ie]],.032),Ga(r,[pt,y0,vt],[Nt,ce,Zt],[Nt,u0-.025,Zt],[pt,Pt-.025,vt],[A,0],[P,0],[P,.154],[A,.154],i);const[W0,U0]=K(l,A,L-.02),[Y,Z]=K(l,P,_-.02);Fe(a,[[W0,Pt,U0],[Vt,Pt,E0],[A0,u0,Z0],[Y,u0,Z]],.035)}const y=eo.parterre.corners,M=Xo("picasso-formal-garden-courtyard"),[S]=d0(l,Ws[0][0],Ws[0][1]),[z]=d0(l,Ws[1][0],Ws[1][1]),b=[K(l,S,3.25),K(l,z,3.25),...Ws.slice(2)];to(a,b,1.8,(I,A)=>{const[P,q]=d0(l,I,A),R=P>=g-.5&&P<=x+.5?St(.16,.02,cr(3.25,7,q)):.02;return st(I,A)+R}),to(a,M,1.8,(I,A)=>st(I,A)+.018,[y]);const E=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];yo(u,E,.2,.24,.12,st,!0,.7),to(p,h1(E,.08),1,(I,A)=>st(I,A)+.18);const D=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];yo(u,D,.2,.24,.12,st,!0,.7),to(p,h1(D,.08),1,(I,A)=>st(I,A)+.18),yo(u,y,eo.parterre.kerb.width,eo.parterre.kerb.height,.14,st,!0,.9),to(h,h1(y,eo.parterre.kerb.width*.45),1.5,(I,A)=>st(I,A)+.04);{const{centre:I,outerRadius:A,rimHeight:P,tierHeight:q}=eo.parterre.fountain,[R,L]=I,_=st(R,L)+.04,W=A-.2,j=[[A+.04,-.1],[A,P-.06],[A+.05,P-.05],[A+.05,P],[W-.02,P],[W-.02,P-.06],[W,P-.06],[W,.08]];Ir(d,R,_,L,j,32),Dr(m,R,_+P-.08,L,W-.01,32),Ir(d,R,_,L,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,q],[0,q]],24),Dr(m,R,_+.92,L,.56,24)}}{const r=o(t.asphalt),a=o(t.concrete),u=o(t.laneConcrete),p=o(t.base.junctionStone),h=o(t.base.ironBlack),d=o(t.base.terracotta),m=[O1[0],...Y1];Er(r,m,3.2,3.2,1.5,2,st,.15),Ce(r,jo,0,24,-12,-3,2,2.25,(i,g)=>st(i,g)-.005,(i,g,x,v)=>[x,v]),to(r,Xo("picasso-hotel-apron"),2,(i,g)=>st(i,g)-.004),to(r,Xo("picasso-beach-road-forecourt"),2,(i,g)=>st(i,g)-.004);const c=Xo("picasso-service-pavement");to(a,c,1.2,(i,g)=>st(i,g)+.12);const f=[c[0],c[14],c[13],c[12]];yo(p,f,.14,.125,.1,st,!1,.8);{const i=(g,x,v)=>{const[w,y]=Re(g,x);return[w,st(w,y)+v,y]};Fe(a,[i(24.2,-1.5,.12),i(24.2,3.6,.12),i(27,3.8,.02),i(27,-1.2,.02)],.14),yo(p,[Re(24.2,3.6),Re(27,3.8)],.14,.08,.1,st,!1,.8)}{const i=We.binStoreDetails.street.ramp,g=.13,x=g+i.width,v=4,w=(y,M,S)=>{const[z,b]=Re(y,M);return[z,st(z,b)+S,b]};for(let y=0;y<v;y++){const M=St(i.to,i.from,y/v),S=St(i.to,i.from,(y+1)/v),z=St(.01,i.rise,y/v),b=St(.01,i.rise,(y+1)/v);Fe(a,[w(M,x,z),w(M,g,z),w(S,g,b),w(S,x,b)],.14)}Fe(a,[w(0,x,i.rise),w(0,g,i.rise),w(1.55,g,i.rise),w(1.55,x,i.rise)],.14)}to(a,Xo("picasso-beach-lane-concrete"),1.6,(i,g)=>st(i,g)-.004),Ce(u,cn,-.5,Ta,-1.7,1.7,1,.85,st,(i,g)=>[i,-g]);{const i=Ta-.8,g=Math.ceil(i/1),x=(v,w,y)=>{const[M,S]=ta(v,w);return[M,st(M,S)+y,S]};for(let v=0;v<g;v++){const w=St(0,i,v/g),y=St(0,i,(v+1)/g);Fe(a,[x(w,-1.65,.12),x(w,-2.95,.12),x(y,-2.95,.12),x(y,-1.65,.12)],.18)}yo(p,[ta(0,-1.65),ta(i,-1.65)],.14,.125,.1,st,!1,1)}const l=(i,g,x,v,w)=>{const y=x*.5,M=v*.5,S=g-y,z=g+y,b=i-M,k=i+M,E=(A,P,q)=>{const[R,L]=ta(A,P);return[R,st(R,L)+q,L]},D=.04;Fe(h,[E(b,z,.012),E(b,S,.012),E(b+D,S,.012),E(b+D,z,.012)],.04),Fe(h,[E(k-D,z,.012),E(k-D,S,.012),E(k,S,.012),E(k,z,.012)],.04),Fe(h,[E(b,S+D,.012),E(b,S,.012),E(k,S,.012),E(k,S+D,.012)],.04),Fe(h,[E(b,z,.012),E(b,z-D,.012),E(k,z-D,.012),E(k,z,.012)],.04);const I=.018;for(let A=0;A<w;A++){const P=St(S+D+.04,z-D-.04,(A+.5)/w);Fe(h,[E(b+D,P+I,.016),E(b+D,P-I,.016),E(k-D,P-I,.016),E(k-D,P+I,.016)],.035)}};l(16,0,3.3,.38,16);{const[i,g]=zs.mouth.grate.centre,[x,v]=d0(cn,i,g);l(x,-v,zs.mouth.grate.length,zs.mouth.grate.width,20)}Ce(d,cn,34.5,35.15,-5.5,6.5,.65,1.5,(i,g)=>st(i,g)-.002,(i,g,x,v)=>[x,v]),Ce(d,cn,35.15,40,-5.5,6.5,1,1.5,(i,g)=>st(i,g)+.004,(i,g,x,v)=>[x,v])}{const r=o(e),a=3,u=Math.max(1,Math.ceil((He.x1-He.x0)/a)),p=Math.max(1,Math.ceil((He.z1-He.z0)/a)),h=Array.from({length:u+1},(c,f)=>St(He.x0,He.x1,f/u)),d=Array.from({length:p+1},(c,f)=>St(He.z0,He.z1,f/p)),m=d.map(c=>h.map(f=>st(f,c)-.08));for(let c=0;c<p;c++){const f=d[c],l=d[c+1];for(let i=0;i<u;i++){const g=h[i],x=h[i+1];Q1(r,[g,m[c+1][i],l],[x,m[c+1][i+1],l],[x,m[c][i+1],f],[g,m[c][i],f],[g,l],[x,l],[x,f],[g,f])}}}}function e3(t){const o=w0({key:"x3-asphalt",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 180.0);
  float med = vnoise2(wp.xz * 26.0);
  float cloud = fbm2(wp.xz * 0.45);
  float wear = smoothstep(0.28, 0.76, cloud + 0.18 * (med - 0.5));
  vec3 dark = vec3(0.165, 0.168, 0.174);
  vec3 bleached = vec3(0.295, 0.288, 0.275);
  s.albedo = mix(dark, bleached, wear);
  s.albedo *= 0.76 + 0.42 * grit + 0.10 * med;
  // Subtle dry fallen leaf specks near edges (IMG_3124/3125)
  float leafSpot = smoothstep(0.955, 0.985, vnoise2(wp.xz * 11.5)) * smoothstep(0.45, 0.85, cloud);
  s.albedo = mix(s.albedo, vec3(0.28, 0.17, 0.08), leafSpot * 0.35);
  s.rough = 0.90 - 0.06 * wear;
  s.height = 0.0022 * grit + 0.001 * med;
  return s;
}`}),e=w0({key:"x3-stripe",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 160.0);
  float wear = fbm2(wp.xz * 3.8);
  vec3 paint = vec3(0.76, 0.74, 0.70);
  vec3 under = vec3(0.24, 0.24, 0.23);
  s.albedo = mix(under, paint, smoothstep(0.20, 0.55, wear)) * (0.82 + 0.26 * grit);
  s.rough = 0.86;
  s.height = 0.0018 * grit;
  return s;
}`}),n=w0({key:"x3-blue-paint",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.11, 0.26, 0.46), vec3(0.18, 0.38, 0.62), wear) * (0.85 + 0.24 * grit);
  s.rough = 0.82;
  s.height = 0.0015 * grit;
  return s;
}`}),s=w0({key:"x3-concrete",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 115.0);
  float stain = fbm2(wp.xz * 1.15);
  Tile t = tileLattice(uv, vec2(1.2, 1.2), 0.0);
  float joint = 1.0 - smoothstep(0.004, 0.014, t.edge);
  vec3 slab = mix(vec3(0.36, 0.34, 0.31), vec3(0.49, 0.46, 0.42), stain);
  slab *= 0.82 + 0.28 * grit;
  s.albedo = mix(slab, vec3(0.20, 0.19, 0.17), joint * 0.65);
  s.rough = 0.88;
  s.height = (1.0 - joint) * 0.002 + 0.0012 * grit;
  return s;
}`}),r=w0({key:"x3-lane-concrete",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 130.0);
  float stain = fbm2(wp.xz * 0.9);
  float trench = 1.0 - smoothstep(0.26, 0.34, abs(uv.y));
  vec3 lightC = mix(vec3(0.42, 0.39, 0.35), vec3(0.52, 0.49, 0.44), stain);
  vec3 darkC = mix(vec3(0.21, 0.21, 0.20), vec3(0.29, 0.28, 0.27), stain);
  s.albedo = mix(lightC, darkC, trench * 0.82) * (0.82 + 0.28 * grit);
  s.rough = 0.89;
  s.height = 0.0018 * grit;
  return s;
}`}),a=w0({key:"x3-azulejo",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 cell = fract(uv * vec2(8.5, 6.5));
  float tri = step(abs(cell.x - 0.5) * 2.0, cell.y);
  float border = step(0.10, cell.y) * step(cell.y, 0.90);
  vec3 white = vec3(0.82, 0.80, 0.76);
  vec3 cobalt = vec3(0.05, 0.14, 0.36);
  s.albedo = mix(white, cobalt, tri * border);
  s.rough = 0.28;
  s.clear = 0.35;
  s.ccRough = 0.14;
  return s;
}`}),u=w0({key:"x3-gravel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float p1 = vnoise2(wp.xz * 85.0);
  float p2 = vnoise2(wp.xz * 210.0);
  float patchN = fbm2(wp.xz * 1.4);
  s.albedo = mix(vec3(0.42, 0.37, 0.30), vec3(0.58, 0.52, 0.43), patchN) * (0.72 + 0.44 * p1 + 0.14 * p2);
  s.rough = 0.95;
  s.height = 0.004 * p1 + 0.002 * p2;
  return s;
}`}),p=w0({key:"x3-bin-dado",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = fbm3(wp * 2.6);
  float dado = 1.0 - smoothstep(1.26, 1.30, uv.y);
  vec3 top = vec3(0.84, 0.82, 0.77) * (0.92 + 0.12 * grain);
  vec3 low = vec3(0.37, 0.38, 0.39) * (0.90 + 0.15 * grain);
  s.albedo = mix(top, low, dado);
  s.rough = mix(0.84, 0.68, dado);
  s.height = 0.0018 * grain;
  return s;
}`}),h=w0({key:"x3-plaster",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float broad = fbm3(wp * 0.42);
  float fine = vnoise(wp * 8.5);
  vec3 warm = mix(vec3(0.79, 0.76, 0.69), vec3(0.88, 0.85, 0.79), broad);
  float foot = smoothstep(0.0, 0.32, uv.y);
  warm *= mix(0.68, 1.0, foot) * (0.94 + 0.10 * fine);
  s.albedo = warm;
  s.rough = 0.86;
  s.height = 0.0022 * fine + 0.0012 * broad;
  return s;
}`}),d=w0({key:"x3-sandstone",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  Tile t = tileLattice(uv, vec2(0.38, 0.22), 0.45);
  float id = hash21(t.id);
  float grain = fbm3(wp * 6.0);
  float mortar = 1.0 - smoothstep(0.010, 0.022, t.edge + 0.008 * (grain - 0.5));
  vec3 rock = mix(vec3(0.44, 0.33, 0.18), vec3(0.64, 0.51, 0.30), id) * (0.80 + 0.32 * grain);
  s.albedo = mix(rock, vec3(0.32, 0.29, 0.24), mortar);
  s.rough = 0.92;
  s.height = (1.0 - mortar) * 0.006 + 0.002 * grain;
  return s;
}`}),m=w0({key:"x3-red-stripe",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float band = step(0.5, fract(uv.x * 1.4 + uv.y * 1.4));
  s.albedo = mix(vec3(0.72, 0.08, 0.06), vec3(0.86, 0.85, 0.82), band);
  s.rough = 0.36;
  s.clear = 0.25;
  return s;
}`}),c=w0({key:"x3-blue-bollard",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float y = fract(uv.y * 2.2);
  float whiteBand = step(0.45, y) * step(y, 0.76);
  s.albedo = mix(vec3(0.04, 0.28, 0.62), vec3(0.84, 0.85, 0.86), whiteBand);
  s.rough = 0.38;
  s.clear = 0.25;
  return s;
}`}),f=w0({key:"x3-car-paint",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float k = fract(vPSeed);
  vec3 c = k < 0.24 ? vec3(0.80, 0.79, 0.76)
         : k < 0.48 ? vec3(0.54, 0.56, 0.59)
         : k < 0.68 ? vec3(0.14, 0.15, 0.17)
         : k < 0.84 ? vec3(0.36, 0.07, 0.09)
                    : vec3(0.08, 0.15, 0.28);
  s.albedo = c;
  s.metal = 0.28;
  s.rough = 0.26;
  s.clear = 0.75;
  s.ccRough = 0.10;
  return s;
}`}),l=w0({key:"x3-car-glass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.04, 0.06, 0.08);
  s.rough = 0.08;
  s.metal = 0.12;
  s.clear = 0.9;
  s.ccRough = 0.05;
  return s;
}`}),i=w0({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.05, 0.05, 0.055) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),g=w0({key:"x3-yellow-bin",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.84, 0.64, 0.04) * (0.84 + 0.24 * scuff);
  s.rough = 0.52;
  return s;
}`}),x=w0({key:"x3-green-igloo",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.07, 0.34, 0.16) * (0.86 + 0.22 * scuff);
  s.rough = 0.44;
  s.clear = 0.2;
  return s;
}`}),v=w0({key:"x3-grey-bin",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.24, 0.26, 0.28) * (0.84 + 0.26 * scuff);
  s.rough = 0.62;
  return s;
}`}),w=w0({key:"x3-maroon-metal",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.26, 0.08, 0.07) * (0.76 + 0.30 * slat);
  s.metal = 0.35;
  s.rough = 0.54;
  s.height = slat * 0.004;
  return s;
}`}),y=w0({key:"x3-foliage",params:{side:Ao},translucency:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = vnoise(wp * 6.5);
  if (vPSeed > 1.5) {
    s.albedo = mix(vec3(0.38, 0.27, 0.07), vec3(0.58, 0.42, 0.11), fract(vPSeed * 1.9 + n * 0.4));
  } else if (vPSeed > 1.0) {
    s.albedo = mix(vec3(0.62, 0.05, 0.24), vec3(0.80, 0.11, 0.34), fract(vPSeed * 2.3));
  } else {
    s.albedo = mix(vec3(0.032, 0.085, 0.022), vec3(0.16, 0.29, 0.048), clamp(vPSeed, 0.0, 1.0));
  }
  s.albedo *= 0.84 + 0.28 * n;
  s.trans = 0.30;
  s.rough = 0.66;
  return s;
}`});return{base:t,asphalt:o,asphaltStripe:e,disabledBlue:n,concrete:s,laneConcrete:r,azulejo:a,gravel:u,binDado:p,plaster:h,sandstone:d,redStripe:m,blueBollard:c,carPaint:f,carGlass:l,tyre:i,yellowBin:g,greenIgloo:x,greyBin:v,maroonMetal:w,leaf:y}}const lt=(t,o,e)=>new X(t,o,e);function ee(t,o,e,n,s,r,a,u,p,h,d){const m=-s,c=n,f=(l,i,g)=>[o+n*l+m*g,i,e+s*l+c*g];t.quad(f(r,h,p),f(a,h,p),f(a,d,p),f(r,d,p)),t.quad(f(a,h,u),f(r,h,u),f(r,d,u),f(a,d,u)),t.quad(f(a,h,p),f(a,h,u),f(a,d,u),f(a,d,p)),t.quad(f(r,h,u),f(r,h,p),f(r,d,p),f(r,d,u)),t.quad(f(r,d,p),f(a,d,p),f(a,d,u),f(r,d,u)),t.quad(f(r,h,u),f(a,h,u),f(a,h,p),f(r,h,p))}function Be(t,o,e){const[n,s,r,a]=o,[u,p,h,d]=e;t.quad(a,r,h,d),t.quad(s,n,u,p),t.quad(r,s,p,h),t.quad(n,a,d,u),t.quad(d,h,p,u),t.quad(n,s,r,a)}function Qn(t,o,e,n,s,r,a,u){const p=new X(-Math.sin(e),0,Math.cos(e)).multiplyScalar(s*.5),h=o.clone().add(new X(Math.cos(e)*n,r-a,Math.sin(e)*n)),d=o.clone().lerp(h,.48);d.y+=a*.28,t.seed=u,t.quad(Me(o),Me(d.clone().add(p)),Me(h),Me(d.sub(p)))}function Ps(t,o,e,n,s,r,a,u,p,h,d){const m=n.clone().addScaledVector(s,r);Tt(t,n,m,.011,.004,4);for(let c=0;c<p;c++){const f=.25+.75*c/Math.max(1,p-1),l=n.clone().lerp(m,f),i=c*2.39996+e()*.55,g=a*T(e,.78,1.22),x=u*T(e,.8,1.2),v=g*T(e,.22,.65),w=g*T(e,.16,.44);Qn(o,l,i,g,x,v,w,T(e,h,d))}}function fs(t,o,e,n,s,r,a,u=18){const p=st(s,r),h=n()*Math.PI*2,d=T(n,.18,.52),m=11;let c=lt(s,p-.18,r);for(let i=1;i<=m;i++){const g=i/m,x=Math.sin(g*Math.PI*.78)*d,v=lt(s+Math.cos(h)*x,p-.18+(a+.18)*g,r+Math.sin(h)*x),w=St(.29,.145,(i-1)/m)*(i===1?1.12:1),y=St(.29,.145,g)*(1+.05*(i%2*2-1));Tt(t,c,v,w,y,7),c=v}const f=c.clone().add(lt(0,.34,0));Tt(t,c.clone().add(lt(0,-.18,0)),f,.21,.16,7);for(let i=0;i<6;i++){const g=i/6*Math.PI*2+n()*.3,x=c.clone().add(lt(Math.cos(g)*.14,-.08,Math.sin(g)*.14)),v=c.clone().add(lt(Math.cos(g)*.44,-.68-n()*.28,Math.sin(g)*.44));Tt(t,x,v,.036,.012,4)}const l=c.clone().add(lt(0,.18,0));for(let i=0;i<u;i++){const g=i<5?0:i<12?1:2,x=i*2.39996+n()*.28,v=Math.cos(x),w=Math.sin(x),y=-w,M=v,S=(g===0?1.85:g===1?2.55:2.35)*T(n,.88,1.14),z=g===0?1.35:g===1?.72:.12,b=g===0?-.15:g===1?-.85:-1.55,k=5;let E=l.clone();for(let D=1;D<=k;D++){const I=D/k,A=Math.sin(I*Math.PI*.85)*z+I*I*b,P=l.clone().add(lt(v*S*I,A,w*S*I));Tt(o,E,P,St(.028,.008,(D-1)/k),St(.028,.005,I),4);const q=D===1?1:2;for(let R=0;R<q;R++){const L=(R+.5)/q,_=(D-1+L)/k;if(_<.16)continue;const W=E.clone().lerp(P,L),j=Math.sin(Math.min(1,(_-.12)/.88)*Math.PI),F=(.36+.44*j)*T(n,.88,1.12),U=.055+.03*j,tt=T(n,.55,.88);for(const ht of[-1,1]){const pt=lt(y*ht*.76+v*.48,.24-.55*_,M*ht*.76+w*.48).normalize(),vt=W.clone().addScaledVector(pt,F*.52);vt.y+=.05;const Nt=W.clone().addScaledVector(pt,F);Nt.y-=F*.36;const Zt=lt(v*U*.5,.02,w*U*.5);e.seed=tt,e.quad(Me(W),Me(vt.clone().add(Zt)),Me(Nt),Me(vt.clone().sub(Zt)))}}E=P}}}function ha(t,o,e,n,s,r,a,u=0){const p=st(s,r)+u,h=1.05*a,d=lt(s,p-.16-u,r),m=lt(s+T(n,-.06,.06),p+h,r+T(n,-.06,.06));Tt(t,d,m,.19*a,.15*a,7);const c=13;for(let f=0;f<c;f++){const l=f*2.39996+n()*.25,i=f<4?.88:f<9?.52:.16,g=(.72+n()*.28)*a,x=Math.cos(l),v=Math.sin(l),w=m.clone().add(lt(x*g*Math.cos(i),Math.sin(i)*g,v*g*Math.cos(i)));Tt(o,m,w,.022*a,.014*a,4);const y=(.62+n()*.16)*a;for(let M=-3;M<=3;M++){const S=l+M*.26,z=y*(1-Math.abs(M)*.07),b=(.24-Math.abs(M)*.04)*a,k=(.28+Math.abs(M)*.05)*a;Qn(e,w,S,z,.095*a,b,k,T(n,.42,.78))}}}function o3(t,o,e,n,s,r,a=.16){const u=st(n,s),p=u+a,h=lt(n,p+.68,s);Tt(t,lt(n,u-.15,s),h,.19,.135,8);const d=lt(n,p+r,s);Tt(o,h.clone().add(lt(0,-.06,0)),d,.115,.062,6);for(let m=0;m<18;m++){const c=m*2.39996+T(e,-.18,.18),f=m/18,l=lt(n+Math.cos(c)*.05,p+.56+f*.55,s+Math.sin(c)*.05),i=.28+T(e,.14,.62),g=n+Math.cos(c)*i,x=s+Math.sin(c)*i,v=lt(g,l.y+T(e,.16,.34),x),w=p+r*T(e,.62,.98),y=lt(g+Math.cos(c)*.05,w,x+Math.sin(c)*.05);if(Tt(o,l,v,.088,.072,6),Tt(o,v,y,.074,.042,6),m%2===0){const M=v.clone().lerp(y,.38),S=M.x+Math.cos(c+.35)*.22,z=M.z+Math.sin(c+.35)*.22,b=lt(S,M.y+.16,z),k=lt(S,w-T(e,.12,.36),z);Tt(o,M,b,.058,.048,6),Tt(o,b,k,.05,.03,6)}}}function da(t,o,e,n,s,r,a=0){const u=st(n,s),p=lt(n,u+a+.42*r,s);Tt(t,lt(n,u-.14,s),p,.085*r,.065*r,6);for(let h=0;h<20;h++){const d=h/20,m=h*2.39996+e()*.2,c=(.58+.26*(1-Math.abs(d-.5)))*r,f=(.58*d-.06)*r,l=.07*r,i=p.clone().add(lt(0,(d-.5)*.14*r,0));Qn(o,i,m,c,.075*r,f,l,T(e,.32,.65))}}function d1(t,o,e,n,s,r){const a=st(n,s),u=lt(n,a-.14,s),p=13;for(let h=0;h<p;h++){const d=h/p*Math.PI*2+T(e,-.18,.18),m=T(e,.25,.78)*r,c=T(e,.85,1.48)*r,f=lt(n+Math.cos(d)*m,a+c,s+Math.sin(d)*m);Tt(t,u,f,.022*r,.012*r,4),Qn(o,f,d,.56*r*T(e,.85,1.15),.22*r*T(e,.85,1.15),.22*r,.34*r,T(e,.42,.72))}}function Is(t,o,e,n,s,r,a,u,p=0,h=.14,d=.38){const m=u?s.length:s.length-1,c=r*.76,f=a*.9;for(let l=0;l<m;l++){const i=s[l],g=s[(l+1)%s.length],x=g[0]-i[0],v=g[1]-i[1],w=Math.hypot(x,v);if(w<.05)continue;const y=x/w,S=-(v/w),z=y,b=Math.max(1,Math.ceil(w/1.2));for(let D=0;D<b;D++){const I=D/b,A=(D+1)/b,P=i[0]+x*I,q=i[1]+v*I,R=i[0]+x*A,L=i[1]+v*A,_=st(P,q),W=st(R,L),j=c*.5,F=[[P-S*j,_-.12,q-z*j],[R-S*j,W-.12,L-z*j],[R+S*j,W-.12,L+z*j],[P+S*j,_-.12,q+z*j]],U=[[P-S*j*.94,_+p+f,q-z*j*.94],[R-S*j*.94,W+p+f,L-z*j*.94],[R+S*j*.94,W+p+f,L+z*j*.94],[P+S*j*.94,_+p+f,q+z*j*.94]];Be(t,F,U)}const E=Math.max(1,Math.round(w/.42));for(let D=0;D<E;D++){const I=(D+.5)/E,A=i[0]+x*I+(n()-.5)*.06,P=i[1]+v*I+(n()-.5)*.06,q=st(A,P),R=q+p,L=lt(A,q-.12,P),_=lt(A,R+a*T(n,.88,1.02),P);Tt(o,L,_,.018,.008,4),Ps(o,e,n,_.clone().add(lt(0,-.08,0)),lt((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.14,.22,.12,5,h,d);for(const W of[-1,1]){const j=R+a*T(n,.36,.72),F=lt(A,j,P),U=lt(S*W,T(n,.08,.45),z*W).normalize();Ps(o,e,n,F,U,r*.44,.21,.11,4,h,d)}}}}function Qs(t,o,e,n,s,r,a,u,p,h=.24,d=5){const m=st(n,s),c=r*T(e,.34,.42),f=lt(n,m-.18,s),l=lt(n+T(e,-.14,.14),m+c*.55,s+T(e,-.14,.14)),i=lt(n+T(e,-.22,.22),m+c,s+T(e,-.22,.22));Tt(t,f,l,h*1.15,h*.92,8),Tt(t,l,i,h*.92,h*.74,8);for(let g=0;g<d;g++){const x=g/d*Math.PI*2+T(e,-.35,.35),v=a*T(e,.35,.56),w=(r-c)*T(e,.44,.65),y=i.clone().add(lt(Math.cos(x)*v,w,Math.sin(x)*v));Tt(t,i,y,h*.52,h*.32,7);for(let M=0;M<3;M++){const S=x+(M-1)*.65+T(e,-.22,.22),z=a*T(e,.32,.55),b=(r-c)*T(e,.18,.46),k=y.clone().add(lt(Math.cos(S)*z,b,Math.sin(S)*z));Tt(t,y,k,h*.28,h*.11,5);for(let E=0;E<4;E++){const D=S+(E-1.5)*.85+e()*.3,I=lt(Math.cos(D),T(e,-.15,.58),Math.sin(D)).normalize(),A=y.clone().lerp(k,.55+.45*(E/3));Ps(t,o,e,A,I,T(e,.65,1.15),T(e,.42,.68),T(e,.24,.38),7,u,p)}}}}function s3(t,o,e,n){const s=st(e,n),r=lt(e,s-.18,n),a=lt(e+.08,s+1.15,n-.05),u=lt(e-.04,s+2.32,n+.04);Tt(t,r,a,.25,.21,9),Tt(t,a,u,.21,.19,9),Tt(t,u.clone().add(lt(0,-.14,0)),u.clone().add(lt(0,.14,0)),.21,.23,8);const p=[.25,1.85,3.35,4.95],h=[4.35,3.92,4.18,3.74];for(let d=0;d<4;d++){const m=p[d],c=.62+o()*.22,f=u.clone().add(lt(Math.cos(m)*c*.55,(h[d]-2.32)*.55,Math.sin(m)*c*.55)),l=lt(e+Math.cos(m)*c,s+h[d]-.28,n+Math.sin(m)*c);Tt(t,u,f,.14,.115,8),Tt(t,f,l,.115,.095,7);const i=l.clone().add(lt(Math.cos(m)*.06,.22,Math.sin(m)*.06));Tt(t,l,i,.125,.105,7);for(const g of[-1,1]){const x=m+g*.52,v=i.clone().add(lt(Math.cos(x)*.34,.32+o()*.18,Math.sin(x)*.34));Tt(t,i,v,.068,.032,6)}}}function n3(t,o,e,n,s,r){const a=st(n,s),u=12;let p=lt(n,a-.18,s);for(let d=1;d<=u;d++){const m=d/u,c=lt(n,a-.18+(r+.18)*m,s);Tt(t,p,c,St(.27,.035,(d-1)/u),St(.27,.035,m),8),p=c}const h=11;for(let d=0;d<h;d++){const m=d/(h-1),c=a+St(3.2,r-.35,m),f=St(3.05,.46,Math.pow(m,.92)),l=d<7?6:5,i=d*.58;for(let g=0;g<l;g++){const x=i+g/l*Math.PI*2+T(e,-.1,.1),v=Math.cos(x),w=Math.sin(x),y=lt(n,c,s),M=lt(n+v*f*.62,c-f*.06,s+w*f*.62),S=lt(n+v*f,c+f*.12,s+w*f);Tt(t,y,M,St(.055,.022,m),St(.036,.014,m),5),Tt(t,M,S,St(.036,.014,m),.008,4);const z=Math.max(3,Math.round(f*2.2));for(let b=1;b<=z;b++){const k=b/z,E=k<.62?y.clone().lerp(M,k/.62):M.clone().lerp(S,(k-.62)/.38),D=x+(b%2===0?.68:-.68),I=lt(Math.cos(D),.32,Math.sin(D)).normalize();Ps(t,o,e,E,I,St(.38,.16,m),St(.32,.18,m),.11,5,.06,.24)}}}}function a3(t,o,e,n,s,r,a){const u=st(n,s),p=lt(n,u-.18,s),h=lt(n+T(e,-.06,.06),u+r,s+T(e,-.06,.06));Tt(t,p,h,.09,.02,5);const d=7;for(let m=0;m<d;m++){const c=.12+m/(d-1)*.84,f=u+r*c,l=Math.sin(Math.min(1,c*1.05)*Math.PI)*.65+(1-c)*.55,i=a*Math.max(.22,l),g=m<5?4:3;for(let x=0;x<g;x++){const v=m*1.15+x/g*Math.PI*2+T(e,-.25,.25),w=lt(n,f,s),y=lt(Math.cos(v)*i,.38+e()*.25,Math.sin(v)*i).normalize();Ps(t,o,e,w,y,i*.85,.48,.24,5,.08,.32)}}}function Cr(t,o,e,n,s,r=0){const a=o(t.base.ironGreen),u=o(t.base.steel),p=o(t.base.ceramicWhite),h=st(e,n)+r;Tt(a,lt(e,h-.18-r,n),lt(e,h+.04,n),.075,.075,8),ee(a,e,n,1,0,-.14,.14,-.14,.14,h-.02,h+.035);for(const l of[-.1,.1])for(const i of[-.1,.1])Tt(u,lt(e+l,h+.03,n+i),lt(e+l,h+.055,n+i),.012,.012,6);const d=h+s-.56;Tt(a,lt(e,h+.035,n),lt(e,h+.52,n),.095,.068,10),Tt(a,lt(e,h+.52,n),lt(e,d,n),.056,.038,10),Tt(a,lt(e,h+.49,n),lt(e,h+.55,n),.088,.078,10);const m=d+.09,c=m+.28,f=c+.19;Tt(a,lt(e,d,n),lt(e,m,n),.065,.14,6),Tt(p,lt(e,m,n),lt(e,c,n),.135,.195,6);for(let l=0;l<6;l++){const i=l/6*Math.PI*2;Tt(a,lt(e+Math.cos(i)*.142,m,n+Math.sin(i)*.142),lt(e+Math.cos(i)*.202,c,n+Math.sin(i)*.202),.011,.011,4)}Tt(a,lt(e,c,n),lt(e,f,n),.25,.025,6),Tt(a,lt(e,f,n),lt(e,f+.08,n),.024,.008,6)}function qr(t,o,e,n,s=.87){const r=o(t.redStripe),a=o(t.base.lifeRing),u=o(t.base.ironBlack),p=st(e,n);Tt(u,lt(e,p-.14,n),lt(e,p+.04,n),.092,.085,10),Tt(r,lt(e,p+.02,n),lt(e,p+s-.04,n),.075,.075,10),Tt(a,lt(e,p+s-.04,n),lt(e,p+s,n),.075,.042,10)}function _r(t,o,e,n){const s=o(t.base.painted),r=o(t.base.lifeRing),a=o(t.redStripe),u=o(t.base.ironBlack),p=o(t.base.steel),h=n[0]-e[0],d=n[1]-e[1],m=Math.hypot(h,d)||1,c=h/m,f=d/m,l=st(e[0],e[1]),i=st(n[0],n[1]);ee(u,e[0],e[1],c,f,-.21,.21,-.19,.19,l-.12,l+.08),ee(s,e[0],e[1],c,f,-.19,.19,-.17,.17,l+.08,l+1.04),ee(r,e[0],e[1],c,f,-.2,.2,-.18,.18,l+1.04,l+1.12),Tt(p,lt(e[0]-f*.17,l+.95,e[1]+c*.17),lt(e[0]-f*.25,l+.95,e[1]+c*.25),.075,.068,8);const g=-f,x=c,v=.21,w=lt(e[0]+g*v+c*.05,l+.95,e[1]+x*v+f*.05),y=lt(n[0]+g*v-c*.02,i+.95,n[1]+x*v-f*.02),M=w.distanceTo(y),S=(w.x+y.x)*.5,z=(w.z+y.z)*.5,b=(w.y+y.y)*.5;ee(a,S,z,c,f,-M*.5,M*.5,-.024,.024,b-.045,b+.045);const k=n[0]+g*v,E=n[1]+x*v,D=st(k,E);ee(p,k,E,c,f,-.11,.11,-.11,.11,D-.1,D+.025),ee(r,k,E,c,f,-.04,.04,-.04,.04,D+.025,D+.91),Tt(r,lt(k,D+.9,E),lt(k+g*.075,D+1.03,E+x*.075),.018,.014,6),Tt(r,lt(k,D+.9,E),lt(k-g*.075,D+1.03,E-x*.075),.018,.014,6),ee(u,k,E,c,f,-.09,-.04,-.04,.04,D+.52,D+.64)}function r3(t,o,e){const n=o(t.carPaint),s=o(t.carGlass),r=o(t.tyre),a=o(t.base.steel),u=o(t.base.ironBlack),p=o(t.base.ceramicWhite),h=o(t.base.lifeRing),d=e.length,m=e.width,c=e.height,f=Math.cos(e.angle),l=Math.sin(e.angle),i=-l,g=f,x=d*.31,v=st(e.x-f*x,e.z-l*x),w=st(e.x+f*x,e.z+l*x),y=U=>St(v,w,U/(2*x)+.5),M=(U,tt,ht)=>[e.x+f*U+i*ht,y(U)+tt,e.z+l*U+g*ht],S=(U,tt,ht,pt,vt)=>[M(U,vt,ht),M(tt,vt,ht),M(tt,vt,pt),M(U,vt,pt)],z=c>1.53,b=c<=1.47,k=z?.33:.3,E=.2,D=m*.5,I=d*.5,A=z?.88:.78,P=z?.78:.67;for(const U of[-1,1]){const tt=U*x,ht=y(tt)+k;for(const pt of[-1,1]){const vt=pt*(D-E*.54),Nt=lt(e.x+f*tt+i*(vt-pt*E*.5),ht,e.z+l*tt+g*(vt-pt*E*.5)),Zt=lt(e.x+f*tt+i*(vt+pt*E*.5),ht,e.z+l*tt+g*(vt+pt*E*.5));Tt(r,Nt,Zt,k,k,10);const Vt=lt(e.x+f*tt+i*(vt+pt*(E*.5-.01)),ht,e.z+l*tt+g*(vt+pt*(E*.5-.01))),E0=lt(e.x+f*tt+i*(vt+pt*(E*.5+.016)),ht,e.z+l*tt+g*(vt+pt*(E*.5+.016)));Tt(a,Vt,E0,k*.62,k*.54,8)}}Be(u,S(-I+.08,I-.08,-D+.12,D-.12,.19),S(-I+.06,I-.06,-D+.08,D-.08,.34));for(const U of[-1,1]){const tt=U*x;Be(u,S(tt-k*1.12,tt+k*1.12,-D+.04,D-.04,.24),S(tt-k*1.02,tt+k*1.02,-D+.05,D-.05,k*2+.06))}n.seed=e.seed;const q=I*.44;Be(n,S(q,I,-D+.05,D-.05,.24),S(q,I-.08,-D+.09,D-.09,P));const R=b||z?-I+.12:-I*.66;Be(n,S(R,q,-D,D,.24),S(R,q,-D+.04,D-.04,A)),Be(n,S(-I,R,-D+.04,D-.04,.25),S(-I+.06,R,-D+.08,D-.08,b||z?A:A-.05));const L=I*.12,_=z?-I+.24:b?-I+.3:-I*.52,W=z?-I+.08:b?-I+.1:-I*.68,j=D*.77,F=D-.06;Be(s,S(W,q-.02,-F,F,A-.02),S(_,L,-j,j,c-.055)),Be(n,S(_-.03,L+.03,-j-.02,j+.02,c-.06),S(_+.06,L-.04,-j+.06,j-.06,c));for(const U of[-1,1]){const tt=U*(F+.008),ht=U*(j+.006);Tt(n,lt(...M(q-.02,A-.01,tt)),lt(...M(L,c-.05,ht)),.036,.032,5);const pt=St(_,L,.52);Tt(u,lt(...M(pt,A-.01,tt)),lt(...M(pt,c-.05,ht)),.034,.03,5),Tt(n,lt(...M(W+.03,A-.01,tt)),lt(...M(_+.02,c-.05,ht)),.048,.042,5);const vt=q-.14,Nt=lt(...M(vt,A+.03,U*(D-.03))),Zt=lt(...M(vt-.03,A+.06,U*(D+.13)));Tt(u,Nt,Zt,.018,.016,4),Be(n,S(vt-.09,vt+.03,U*(D+.05),U*(D+.17),A+.02),S(vt-.08,vt+.02,U*(D+.06),U*(D+.16),A+.12))}Be(u,S(I-.05,I+.006,-.34,.34,.39),S(I-.06,I-.005,-.32,.32,.55));for(const U of[-1,1]){const tt=U<0?-D+.12:D-.42,ht=U<0?-D+.42:D-.12;Be(p,S(I-.07,I+.004,tt,ht,.48),S(I-.09,I-.015,tt,ht,.62)),Be(h,S(-I-.006,-I+.06,tt,ht,.54),S(-I+.006,-I+.07,tt,ht,.69))}Be(p,S(I-.02,I+.012,-.25,.25,.29),S(I-.02,I+.01,-.25,.25,.4)),Be(p,S(-I-.012,-I+.02,-.25,.25,.34),S(-I-.01,-I+.02,-.25,.25,.45))}function ua(t,o,e,n,s,r,a,u,p,h,d){const m=e(t),c=e(o.base.ironBlack),f=e(o.tyre),l=-a,i=r,g=d??st(n,s),x=u*.5,v=p*.5;for(const y of[-1,1])for(const M of[-1,1]){const S=n+r*y*(x-.16)+l*M*(v-.16),z=s+a*y*(x-.16)+i*M*(v-.16);Tt(f,lt(S-r*.03,g+.1,z-a*.03),lt(S+r*.03,g+.1,z+a*.03),.1,.1,8)}const w=(y,M,S)=>[n+r*y+l*S,g+M,s+a*y+i*S];Be(m,[w(-x+.07,.18,-v+.07),w(x-.07,.18,-v+.07),w(x-.07,.18,v-.07),w(-x+.07,.18,v-.07)],[w(-x+.02,h-.16,-v+.02),w(x-.02,h-.16,-v+.02),w(x-.02,h-.16,v-.02),w(-x+.02,h-.16,v-.02)]),ee(m,n,s,r,a,-x-.02,x+.02,-v-.02,v+.02,h-.16,h-.08),Be(m,[w(-x,h-.08,-v),w(x,h-.08,-v),w(x,h-.08,v),w(-x,h-.08,v)],[w(-x+.1,h,-v+.08),w(x-.1,h,-v+.08),w(x-.1,h,v-.08),w(-x+.1,h,v-.08)]);for(const y of[-1,1])Tt(c,lt(n+r*y*(x-.02),g+h*.56,s+a*y*(x-.02)),lt(n+r*y*(x+.07),g+h*.56,s+a*y*(x+.07)),.032,.028,6);ee(c,n,s,r,a,-x*.6,x*.6,v+.01,v+.05,h-.14,h-.1)}function c3(t,o,e,n,s,r){const a=o(t.greenIgloo),u=o(t.base.ironBlack),p=o(t.base.steel),h=st(e,n);Tt(u,lt(e,h-.08,n),lt(e,h+.1,n),.74,.72,12);const d=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let l=0;l+1<d.length;l++)Tt(a,lt(e,h+d[l][0],n),lt(e,h+d[l+1][0],n),d[l][1],d[l+1][1],12);Tt(p,lt(e,h+1.63,n),lt(e,h+1.78,n),.06,.04,8);const m=Math.hypot(s,r)||1,c=s/m,f=r/m;Tt(u,lt(e+c*.56,h+1.16,n+f*.56),lt(e+c*.69,h+1.2,n+f*.69),.14,.13,10)}function i3(t,o,e,n,s,r){const a=o(t.base.timberBench),u=o(t.base.ironBlack),p=st(e,n),h=Math.hypot(s,r)||1,d=s/h,c=r/h,f=-d,l=1.55;for(let i=0;i<4;i++){const g=-.15+i*.105;ee(a,e,n,c,f,-l*.5,l*.5,g-.044,g+.044,p+.425,p+.458)}for(let i=0;i<3;i++){const g=-.22-i*.025,x=p+.54+i*.115;ee(a,e,n,c,f,-l*.5,l*.5,g-.016,g+.016,x,x+.088)}for(const i of[-l*.5+.14,l*.5-.14])ee(u,e,n,c,f,i-.024,i+.024,.15,.2,p-.08,p+.44),ee(u,e,n,c,f,i-.024,i+.024,-.25,-.2,p-.08,p+.86),ee(u,e,n,c,f,i-.02,i+.02,-.22,.19,p+.39,p+.43),ee(u,e,n,c,f,i-.022,i+.022,-.22,.18,p+.61,p+.645),ee(u,e,n,c,f,i-.018,i+.018,.14,.18,p+.43,p+.62)}function l3(t,o,e,n,s,r){const a=o(t.base.steel),u=o(t.base.ceramicWhite),p=o(t.base.ironBlack),h=o(t.carGlass),d=st(e,n),m=Math.hypot(s,r)||1,c=s/m,f=r/m,l=f,i=-c,g=3.25;Tt(a,lt(e,d-.15,n),lt(e,d+g,n),.042,.036,10);const x=d+.84,v=d+2.28;ee(a,e,n,l,i,-.37,.37,.04,.072,x-.02,v+.02),ee(u,e,n,l,i,-.34,.34,.072,.08,x,v),ee(u,e,n,l,i,-.34,.34,.032,.04,x,v),ee(p,e,n,l,i,-.055,.055,.02,.14,d+2.7,d+2.79);const w=d+g;Tt(p,lt(e,w-.02,n),lt(e+c*.42,w+.13,n+f*.42),.034,.028,6);const y=e+c*.44,M=n+f*.44,S=w+.14,z=(b,k,E)=>[y+l*b+c*E,S+k+E*.3,M+i*b+f*E];Be(p,[z(-.14,-.025,-.34),z(.14,-.025,-.34),z(.14,-.025,.34),z(-.14,-.025,.34)],[z(-.14,.025,-.34),z(.14,.025,-.34),z(.14,.025,.34),z(-.14,.025,.34)]),Be(h,[z(-.12,.025,-.31),z(.12,.025,-.31),z(.12,.025,.31),z(-.12,.025,.31)],[z(-.12,.034,-.31),z(.12,.034,-.31),z(.12,.034,.31),z(-.12,.034,.31)]),Be(u,[z(-.1,-.034,.02),z(.1,-.034,.02),z(.1,-.034,.3),z(-.1,-.034,.3)],[z(-.1,-.024,.02),z(.1,-.024,.02),z(.1,-.024,.3),z(-.1,-.024,.3)])}function f3(t,o,e,n,s,r){const a=o(t.base.steel),u=o(t.disabledBlue),p=o(t.base.ceramicWhite),h=st(e,n),d=Math.hypot(s,r)||1,m=s/d,f=r/d,l=-m,i=2.15;Tt(a,lt(e,h-.14,n),lt(e,h+i,n),.032,.03,8);const g=h+i-.48,x=h+i;ee(a,e,n,f,l,-.24,.24,.025,.042,g,x),ee(u,e,n,f,l,-.23,.23,.042,.05,g+.01,x-.01);const v=.05,w=.055;ee(p,e,n,f,l,-.215,.215,v,w,x-.036,x-.018),ee(p,e,n,f,l,-.215,.215,v,w,g+.018,g+.036),ee(p,e,n,f,l,-.215,-.197,v,w,g+.036,x-.036),ee(p,e,n,f,l,.197,.215,v,w,g+.036,x-.036);const y=(g+x)*.5;ee(p,e,n,f,l,-.045,.005,v,w,y+.095,y+.145),ee(p,e,n,f,l,-.035,0,v,w,y-.015,y+.085),ee(p,e,n,f,l,-.035,.08,v,w,y-.025,y+.008),ee(p,e,n,f,l,.06,.095,v,w,y-.115,y-.015),ee(p,e,n,f,l,-.115,.035,v,w,y-.13,y-.105),ee(p,e,n,f,l,-.12,-.095,v,w,y-.11,y-.02)}function h3(t,o){var h;const e=Ot(39601),n=o(t.base.bark),s=o(t.base.palmBark),r=o(t.base.timberGreen),a=o(t.base.foliageCore),u=o(t.leaf),p=Ha(e,.55,(d,m,c,f,l)=>Tt(n,d,m,c,f,l),(d,m,c,f,l,i,g)=>Qn(u,d,m,c,f,l,i,g));{const[d,m]=Ea,c=.16,f=[],l=36;for(let x=0;x<l;x++){const v=x/l*Math.PI*2;f.push([d+Math.cos(v)*4.45,m+Math.sin(v)*4.45])}Is(a,n,u,e,f,.85,.78,!0,c,.15,.38);const i=es.island.tallPalm;fs(s,r,u,e,i.x,i.z,i.height,18);const g=es.island.euphorbia;o3(n,r,e,g.x,g.z,g.height,c);for(const x of es.island.plants){const[v,w]=x.at;ha(s,r,u,e,v,w,x.scale,c)}for(const[x,v,w]of[[d+1.55,m-1.25,.95],[d-1.35,m+1.85,.85],[d+2,m+.15,.8]])da(n,u,e,x,v,w,c)}{const d=es.centreRowPalms.items,m=[9.6,10.6,9.1,11,8.6,10.1];for(let M=0;M<Hn.length;M++){const[S,z]=Hn[M],b=(h=d[M])==null?void 0:h.at,k=Number.isFinite(S)?S:b?b[0]:-80,E=Number.isFinite(z)?z:b?b[1]:-30;fs(s,r,u,e,k,E,m[M%m.length],16)}const c=Ln.junctionLawn,[f,l]=ke(c.pollardedTree.s,c.pollardedTree.o);s3(n,e,f,l);const[i,g]=ke(c.featheryTree.s,c.featheryTree.o);Qs(n,u,e,i,g,6.4,2.8,.34,.72,.2,5);const[x,v]=ke(c.birdOfParadise.s,c.birdOfParadise.o);d1(r,u,e,x,v,.85);const[w,y]=Ln.junctionLantern.at;Cr(t,o,w,y,Ln.junctionLantern.height,.1);for(const M of es.westStripTrees.items){const[S,z]=M.at;M.kind==="palm"?fs(s,r,u,e,S,z,9.4*M.scale,16):Qs(n,u,e,S,z,5.8*M.scale,2.5*M.scale,.26,.64,.19,4)}for(const[M,S]of[[10,24],[32,46],[54,68],[82,95]])Is(a,n,u,e,[ns(M,3.65),ns(S,3.65)],.55,.65,!1,.04,.16,.38)}{const d=o(t.plaster),m=o(t.base.timberDark),c=o(t.base.ironBlack),f=-42.75,l=-41.25,i=6.95,g=(b,k)=>{const E=Math.abs(k-b),D=Math.max(1,Math.ceil(E/4));for(let P=0;P<D;P++){const q=St(b,k,P/D),R=St(b,k,(P+1)/D),L=Re(q,i-.55),_=Re(q,i+.55),W=Re(R,i-.55),j=Re(R,i+.55),F=st(L[0],L[1]),U=st(W[0],W[1]),tt=4.1+.35*Math.sin(q*.17),ht=4.1+.35*Math.sin(R*.17);Be(a,[[L[0],F-.18,L[1]],[W[0],U-.18,W[1]],[j[0],U-.18,j[1]],[_[0],F-.18,_[1]]],[[L[0],F+tt,L[1]],[W[0],U+ht,W[1]],[j[0],U+ht,j[1]],[_[0],F+tt,_[1]]])}const A=Math.max(1,Math.round(E/1.85));for(let P=0;P<A;P++){const q=St(b+.7,k-.7,A>1?P/(A-1):.5),[R,L]=Re(q,i+T(e,-.18,.18)),_=T(e,4.5,6);a3(n,u,e,R,L,_,T(e,.72,.94))}};g(-98,f-.25),g(l+.25,-6);{const b=Re(f,i),k=Re(l,i),E=k[0]-b[0],D=k[1]-b[1],I=Math.hypot(E,D)||1,A=E/I,P=D/I,q=Re((f+l)*.5,i),R=st(q[0],q[1]);for(const _ of[f-.18,l+.18]){const[W,j]=Re(_,i-.1),F=st(W,j);ee(d,W,j,A,P,-.18,.18,-.2,.2,F-.16,F+2.28),ee(d,W,j,A,P,-.22,.22,-.24,.24,F+2.28,F+2.36)}const L=9;for(let _=0;_<L;_++){const W=St(-I*.48,I*.48,_/L),j=St(-I*.48,I*.48,(_+.86)/L);ee(m,q[0],q[1],A,P,W,j,-.028,.028,R+.05,R+2.02)}ee(m,q[0],q[1],A,P,-I*.49,I*.49,-.045,.045,R+.35,R+.47),ee(m,q[0],q[1],A,P,-I*.49,I*.49,-.045,.045,R+1.56,R+1.68),ee(c,q[0],q[1],A,P,I*.34,I*.46,-.06,.06,R+1.02,R+1.12)}const x=[[-36,7.1,11.4,4.6],[-42.7,-4.6,10.8,4.3],[-51.9,-20.1,10.4,4.1],[-2.2,48.2,12.2,4.9],[1.8,49,11.2,4.4]];for(const[b,k,E,D]of x)Qs(n,u,e,b,k,E,D,1.55,1.98,.32,6);for(const b of es.eastRoadTrees.items.slice(0,4)){const[k,E]=b.at;Qs(n,u,e,k,E,9.2*b.scale,3.1*b.scale,.22,.52,.24,5)}const[v,w]=[-100.4,-70.6];fs(s,r,u,e,v,w,11.2,18);const[y,M]=Re(2.6,-5.6),[S,z]=Re(8.2,-4.4);fs(s,r,u,e,y,M,11.8,18),fs(s,r,u,e,S,z,10.6,16)}{const d=eo.parterre.corners,[m,c,f,l]=d,i=(m[0]+c[0]+f[0]+l[0])/4,g=(m[1]+c[1]+f[1]+l[1])/4,x=c[0]-m[0],v=c[1]-m[1],w=Math.hypot(x,v)||1,y=x/w,M=v/w,S=l[0]-m[0],z=l[1]-m[1],b=Math.hypot(S,z)||1,k=S/b,E=z/b,D=w*.5,I=b*.5,A=(Z,ot)=>[i+y*Z+k*ot,g+M*Z+E*ot],P=eo.parterre.hedge.inset,q=D-P,R=I-P;Is(a,n,u,e,[A(-q,-R),A(q,-R),A(q,R),A(-q,R)],.55,.65,!0,.04,.14,.36);const[L,_]=eo.parterre.fountain.centre,W=[];for(let Z=0;Z<24;Z++){const ot=Z/24*Math.PI*2;W.push([L+Math.cos(ot)*eo.parterre.innerRingRadius,_+Math.sin(ot)*eo.parterre.innerRingRadius])}Is(a,n,u,e,W,.36,.48,!0,.04,.14,.36);for(const Z of[-1,1])for(const ot of[-1,1]){const mt=[A(Z*(q-1.15),ot*(R-1.25)),A(Z*.9,ot*(R-1.25)),A(Z*.9,ot*3.8),A(Z*(q-1.15),ot*1.6)];Is(a,n,u,e,mt,.32,.44,!0,.04,.14,.38);const[Et,xt]=A(Z*(q-2),ot*(R-2.3));p.shrub(lt(Et,st(Et,xt)-.1,xt),Z*2+ot,.52,.55,1.68)}const[j,F]=eo.parterre.nwCorner.topiaryAt,U=st(j,F);Tt(n,lt(j,U-.14,F),lt(j,U+.55,F),.13,.1,8),Tt(a,lt(j,U+.42,F),lt(j,U+1.38,F),.56,.54,12);for(let Z=0;Z<18;Z++){const ot=Z/18*Math.PI*2,mt=U+.48+Z%3*.32;Ps(n,u,e,lt(j,mt,F),lt(Math.cos(ot),.25,Math.sin(ot)).normalize(),.52,.22,.12,4,.12,.34)}const[tt,ht]=eo.parterre.nwCorner.yuccaAt;da(n,u,e,tt,ht,.72),Is(a,n,u,e,[[-59.2,31.6],[-56,33.1],[-51.4,33.6],[-47,31.4]],.58,.64,!1,0,.14,.38);for(const Z of es.southEnd.plants){const[ot,mt]=Z.at;Z.kind==="norfolk_pine"?n3(n,u,e,ot,mt,13.5):Z.kind==="fan_palm"?ha(s,r,u,e,ot,mt,Z.scale):Z.kind==="bird_of_paradise"?d1(r,u,e,ot,mt,Z.scale):fs(s,r,u,e,ot,mt,9.2*Z.scale,16)}da(n,u,e,-52.6,34.8,.85),da(n,u,e,-47.2,32.4,.78);const pt=eo.courtyard;Qs(n,u,e,pt.shadeTree.at[0],pt.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),fs(s,r,u,e,pt.officePalm.at[0],pt.officePalm.at[1],10.6,16);for(const Z of pt.southPalms)ha(s,r,u,e,Z.at[0],Z.at[1],Z.scale);const[vt,Nt]=We.binYard.front,Zt=Nt[0]-vt[0],Vt=Nt[1]-vt[1],E0=Math.hypot(Zt,Vt)||1,A0=Zt/E0,Z0=Vt/E0,o0=-.8547,Jt=.5191,Pt=(Z,ot)=>[vt[0]+A0*Z+o0*ot,vt[1]+Z0*Z+Jt*ot],u0=st((vt[0]+Nt[0])*.5,(vt[1]+Nt[1])*.5),y0=u0+2.72;for(const[Z,ot]of[[3.75,.34],[10.4,-.32]]){const[mt,Et]=Pt(Z,ot),[xt,At]=Pt(Z+.15,ot*.6),[Mt,Dt]=Pt(Z+.3,.02),Rt=lt(mt,st(mt,Et)-.16,Et),Lt=lt(xt,u0+1.35,At),n0=lt(Mt,y0+.12,Dt);Tt(n,Rt,Lt,.09,.068,7),Tt(n,Lt,n0,.068,.052,6)}const ce=Pt(.4,.02),m0=Pt(13.8,.02);Tt(n,lt(ce[0],y0+.14,ce[1]),lt(m0[0],y0+.14,m0[1]),.048,.036,6);const Y0=22;for(let Z=0;Z<Y0;Z++){const ot=St(.5,13.7,Z/(Y0-1)),[mt,Et]=Pt(ot,.08),xt=.72+.28*Math.sin(Z*1.3);ee(a,mt,Et,A0,Z0,-.38,.38,-.34,.34,y0-.12,y0+xt*.76);const At=lt(mt,y0+.15,Et);for(let Mt=0;Mt<3;Mt++){const Dt=lt(o0*T(e,-.45,.55)+A0*T(e,-.4,.4),T(e,.45,.92),Jt*T(e,-.45,.55)+Z0*T(e,-.4,.4)).normalize(),Rt=Mt===0||e()<.55;Ps(n,u,e,At,Dt,xt*T(e,.65,1.05),.26,.16,6,Rt?1.05:.14,Rt?1.45:.38)}for(const Mt of[1,-1]){const Dt=Mt>0?T(e,.32,.64):T(e,.28,.52),Rt=lt(mt+o0*Mt*.22,y0+.06,Et+Jt*Mt*.22),Lt=lt(o0*Mt*.42,-.88,Jt*Mt*.42).normalize(),n0=e()<.65;Ps(n,u,e,Rt,Lt,Dt,.24,.15,6,n0?1.08:.16,n0?1.44:.36)}}const J0=We.binStoreDetails.front.shrub;Is(a,n,u,e,[Pt(J0.from,.48),Pt(J0.to,.48)],J0.depth,J0.height,!1,0,.12,.34);const ie=We.binStoreDetails.front.planter,[W0,U0]=Pt(ie.t,.38),Y=st(W0,U0);ee(o(t.plaster),W0,U0,A0,Z0,-1*.5,ie.length*.5,-.5*.5,ie.depth*.5,Y-.08,Y+ie.height),p.shrub(lt(W0,Y+ie.height-.12,U0),9.1,ie.plantHeight,.42,1.24)}{const[d,m]=Po.barriers;_r(t,o,d.pivot,d.restPost),d.bollard&&qr(t,o,d.bollard[0],d.bollard[1],.87),_r(t,o,m.pivot,m.restPost);const[c,f]=ss.lantern.at;Cr(t,o,c,f,3.55,.05);{const o0=ss.juanGrisMouth.planter,[Jt,Pt]=o0.at,u0=st(Jt,Pt);p.climber(lt(Jt,u0+o0.height-.12,Pt),lt(Jt-.15,u0+1.05,Pt-.1),lt(Jt-.4,u0+1.75,Pt-.18),1.26)}for(const o0 of ss.planting){const[Jt,Pt]=o0.at;o0.kind==="bird_of_paradise"?d1(r,u,e,Jt,Pt,o0.scale):o0.kind==="cycad"?ha(s,r,u,e,Jt,Pt,o0.scale*.65):o0.kind==="feathery_tree"?Qs(n,u,e,Jt,Pt,5.4*o0.scale,2.3*o0.scale,.32,.68,.17,4):o0.kind==="bougainvillea"&&p.shrub(lt(Jt,st(Jt,Pt)-.1,Pt),Jt,1.2*o0.scale,.85*o0.scale,1.28)}for(const o0 of sc)r3(t,o,o0);f3(t,o,-54.2,26.8,-.52,-.85),qr(t,o,-50.2,27.9,.87);const[l,i]=eo.parterre.nwCorner.benchAt;i3(t,o,l,i,-.85,.52);const[g,x]=eo.parterre.nwCorner.signAt;l3(t,o,g,x,-.52,-.85);const[v,w]=We.binYard.front,y=w[0]-v[0],M=w[1]-v[1],S=Math.hypot(y,M)||1,z=y/S,b=M/S,k=We.frame.east,E=st((v[0]+w[0])*.5,(v[1]+w[1])*.5)+.02,D=We.binStoreDetails.containers,[I,A,P]=D.size;for(let o0=0;o0<D.count;o0++){const Jt=St(D.from,D.to,o0/Math.max(1,D.count-1)),Pt=v[0]+z*Jt+k[0]*D.inward,u0=v[1]+b*Jt+k[1]*D.inward;ua(t.yellowBin,t,o,Pt,u0,z,b,I,A,P,E)}{const o0=o(t.base.ironBlack),Jt=o(t.base.ceramicWhite),Pt=We.binStoreDetails.inside.lantern,u0=-11.5+Pt.fromNorthWall,[y0,ce]=Re(u0,-.14),[m0,Y0]=Re(u0,-.14-Pt.out),J0=Math.min(E+Pt.y,E+2.35);ee(o0,y0,ce,z,b,-.05,.05,-.02,.02,J0-.34,J0+.08),Tt(o0,lt(y0,J0,ce),lt(m0,J0,Y0),.018,.016,6),Tt(o0,lt(y0,J0-.3,ce),lt(St(y0,m0,.72),J0,St(ce,Y0,.72)),.013,.012,5),Tt(o0,lt(m0,J0,Y0),lt(m0,J0+.08,Y0),.04,.1,6),Tt(Jt,lt(m0,J0+.08,Y0),lt(m0,J0+.32,Y0),.1,.15,6),Tt(o0,lt(m0,J0+.32,Y0),lt(m0,J0+.48,Y0),.19,.02,6)}const q=[-34.24,9.81],R=[-5.33,43.75],L=Math.hypot(R[0]-q[0],R[1]-q[1])||1,_=(R[0]-q[0])/L,W=(R[1]-q[1])/L,j=-W,F=_,U=(o0,Jt)=>[q[0]+_*o0+j*Jt,q[1]+W*o0+F*Jt];for(const o0 of[17.4,19.3]){const[Jt,Pt]=U(o0,1.05);c3(t,o,Jt,Pt,j,F)}const[tt,ht]=U(21.4,1);ua(t.disabledBlue,t,o,tt,ht,_,W,1.32,1.04,1.44);const[pt,vt]=U(23.1,1);ua(t.yellowBin,t,o,pt,vt,_,W,1.32,1.04,1.44);const[Nt,Zt,Vt]=Wn.containers.size,E0=Math.atan2(49.6-48.9,-6.6- -8),A0=Math.cos(E0),Z0=Math.sin(E0);for(const[o0,Jt]of Wn.containers.centres)ua(t.greyBin,t,o,o0,Jt,A0,Z0,Nt,Zt,Vt);{const[o0,Jt]=y1,Pt=st(o0,Jt),u0=o(t.blueBollard),y0=o(t.base.ironBlack);Tt(y0,lt(o0,Pt-.14,Jt),lt(o0,Pt+.04,Jt),.155,.148,14),Tt(u0,lt(o0,Pt+.02,Jt),lt(o0,Pt+.72,Jt),.14,.14,14),Tt(u0,lt(o0,Pt+.72,Jt),lt(o0,Pt+.78,Jt),.14,.095,14)}}}function d3(t,o){const e=new ho;e.name="X3";const n=e3(t),s=new Map;function r(a){let u=s.get(a);return u||(u=new G0,s.set(a,u)),u}t3(n,r,o),Jl(n,r),h3(n,r);for(const[a,u]of s){if(u.vertexCount===0)continue;const p=new F0(u.build(),a);p.receiveShadow=!0,p.castShadow=a!==o&&a!==n.asphalt&&a!==n.asphaltStripe&&a!==n.disabledBlue&&a!==n.laneConcrete&&a!==n.gravel,p.name="X3-"+(a.name||"mesh"),e.add(p)}return e}function u3(t,o){const e=Ot(2446),n=o(t.bark),s=o(w0({key:"e1-garden",params:{side:Ao},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),r=Ha(e,.65,(c,f,l,i,g)=>Tt(n,c,f,l,i,g),(c,f,l,i,g,x,v)=>{const w=new X(-Math.sin(f),0,Math.cos(f)).multiplyScalar(i*.5),y=c.clone().add(new X(Math.cos(f)*l,g-x,Math.sin(f)*l)),M=c.clone().lerp(y,.48);M.y+=x*.26,s.seed=v,s.quad(Me(c),Me(M.clone().add(w)),Me(y),Me(M.sub(w)))}),{pollardedTree:a,floweringShrub:u,lantern:p}=Ln.furtherNorthLawn,h=S0(a.s,a.o,K0+1.78);Tt(n,S0(a.s,a.o,K0),h,.21,.16,9);for(let c=0;c<7;c++){const f=S0(a.s+.48*Math.cos(c*2.4),a.o+.46*Math.sin(c*2.4),K0+2.25+e()*.44);Tt(n,h,f,.11,.064,8),r.shrub(f,c,.42,.21)}r.shrub(S0(u.s,u.o,K0),u.s,u.height,u.radius,1.2);for(const c of[-1,1])r.climber(S0(104.2+c*.83,-4.35,K0),S0(104.2+c*.76,-4.38,1.43),S0(104.2+c*1.63,-4.39,1.83),1.25);const d=o(t.ironGreen);Tt(d,S0(p.s,p.o,K0),S0(p.s,p.o,p.height+K0),.048,.033,10),Tt(d,S0(p.s,p.o,p.height+K0),S0(p.s,p.o,p.height+K0+.08),.09,.2,8),Tt(o(t.ceramicWhite),S0(p.s,p.o,p.height+K0+.08),S0(p.s,p.o,p.height+K0+.35),.15,.21,8),Tt(d,S0(p.s,p.o,p.height+K0+.35),S0(p.s,p.o,p.height+K0+.55),.26,.017,8);const m=o(t.timberGreen);for(const c of Ln.candelabraCacti.items){const f=S0(c.s,c.o,.88);Tt(n,S0(c.s,c.o,-.36),f,c.trunkRadius,c.trunkRadius*.68,9);for(let l=0;l<22;l++){const i=l*2.4,g=(.12+.32*e())*c.spread,x=c.s+Math.cos(i)*g,v=c.o+Math.sin(i)*g*.68,w=S0(x,v,1.5+e()*.61),y=S0(x,v,c.height-.9*e());Tt(m,f,w,.105,.086,6),Tt(m,w,y,.091,.045,6);const M=S0(x+.19*Math.cos(i),v+.19*Math.sin(i),w.y+.35);Tt(m,w,M,.071,.056,6),Tt(m,M,S0(x+.19*Math.cos(i),v+.19*Math.sin(i),y.y-.26),.055,.027,6)}}return r}function p3(t,o){const e=new ho;e.name="E1";const n=new Map;function s(l){return n.has(l)||n.set(l,new G0),n.get(l)}function r(l,i,g){const[x,v]=ke(l,i);return[x,g,v]}function a(l,i,g,x,v,w,y,M=y){Ze(s(l),[r(i,x,y),r(i,v,y),r(g,v,M),r(g,x,M)],0,w)}const u=s(o),p=[[ln,0],[ln+.5,-.012],[90.8,-.012],[93.1,K0-.014],[vn,K0-.014]];for(let l=1;l<p.length;l++){const[i,g]=p[l-1],[x,v]=p[l];u.quad(r(i,-6,0),r(i,-5,g),r(x,-5,v),r(x,-6,0)),u.quad(r(i,-5,g),r(i,2,g),r(x,2,v),r(x,-5,v)),u.quad(r(i,2,g),r(i,3,0),r(x,3,0),r(x,2,v))}a(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const h=Ic();a(h,ln,En,-.95,.95,-.4,0),a(h,En,Nn,In,.95,-.4,0,K0);for(const[l,i]of[En,Ls[1],Ls[0]].entries()){const g=[Ls[1],Ls[0],Nn][l],x=sn((i+g)/2,-.4);a(t.stucco,i,g,-.95,In,-.4,x-.032);const v=l===2?g:g-.085;a(h,i,v,-.95,In,x-.032,x),v<g&&a(t.junctionStone,v,g,-.95,In,x-.032,x)}a(h,Nn,96.6,-.95,.95,-.4,K0),a(h,94.6,96.6,-2,-.95,-.4,K0),a(h,96.6,vn,-.95,.95,-.4,K0),a(t.lawn,96.6,110.75,-4.8,-.95,-.4,K0);const d=Ja.gardenWall;a(t.stucco,...tn(d.s),-4.76,-4.54,-.4,K0+d.heightStart,K0+d.heightEnd),a(t.stucco,...tn(d.s),-4.23,-4.07,-.4,K0+.15,K0+.38),a(t.stucco,ln,78.2,1.25,1.45,-.4,1.85),a(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+sn(93,.6));for(const l of[83.5,90]){a(t.timberDark,l-.47,l+.47,1.2,1.26,0,1.89);for(let i=0;i<8;i++)a(t.timber,l-.45+i*.114,l-.344+i*.114,1.18,1.21,.02,1.86)}for(let l=0;l<24;l++){const i=d.door.s-.575+l*.048,g=x=>Math.sqrt(Math.max(0,x*x-(i+.024-d.door.s)**2));a(t.painted,i,i+.048,-4.55,-4.46,K0,K0+1.58+g(.58)),Math.abs(i+.024-d.door.s)<.46&&a(t.timberDark,i,i+.047,-4.47,-4.44,K0,K0+1.49+g(.46))}const m=u3(t,s);for(const l of Vr.planters){const[i,g]=l.s;if(i<71||g>vn)continue;const[x,v]=[...l.o].sort((M,S)=>M-S),w=M=>Math.max(sn(M,x),sn(M,v),sn(M,.5))+l.height,y=[i,En,...Ls.slice().reverse(),g].filter(M=>M>=i&&M<=g);for(let M=1;M<y.length;M++){const S=y[M-1],z=y[M];a(t.painted,S,z,x,v,-.4,w(S),w(z));const b=Math.min(.055,(v-x)*.2);a(t.soil,S+.025,z-.025,x+b,v-b,-.38,w(S)+.006,w(z)+.006);const k=l.height>.3||l.id==="cervantes-alberto-corner-bed";k&&l.coping!=="brick"&&a(t.foliageCore,S+.008,z-.008,x+.074,v-.074,Math.min(w(S),w(z)),w(S)+.89,w(z)+.89);const E=Math.ceil((z-S)/.5);for(let D=0;D<E;D++){const I=(D+.5)/E,A=S+(z-S)*I,P=S0(A,(x+v)/2,w(S)*(1-I)+w(z)*I);m.shrub(P,A,l.coping==="brick"?.36:k?1.16:.44,Math.min(.315,(v-x)*.4),k?0:1.25)}}l.coping==="brick"&&a(t.terracotta,i,g,x-.015,x+.135,w(i),w(i)+.038)}const c=Ja.seatPillar;a(t.stucco,...tn(c.s),-1.8,-.95,-.4,K0+c.seatHeight),a(t.stucco,...tn(c.s),-1.8,-1.37,K0+c.seatHeight,K0+c.pillarHeight),a(t.stucco,118.56,119.29,-1.8,-1.37,K0+c.pillarHeight,K0+c.crestHeight),a(t.painted,119.4,119.426,-1.753,-1.412,K0+.54,K0+1.28),a(t.coping,119.426,119.431,-1.723,-1.442,K0+.57,K0+1.25),a(t.ceramicBlue,118.82,119.03,-1.37,-1.346,K0+1.15,K0+1.36);const f=Ja.brickSteps;for(let l=0;l<f.risers;l++){const i=-.95-l*.28,g=K0+f.totalRise*(l+1)/f.risers;a(t.painted,...tn(f.s),i-.28,i,-.4,g-.036);for(let x=0;x<6;x++){const v=f.s[0]+x*.126;a(t.terracotta,v,v+.124,i-.28,i+.015,g-.036,g)}}a(t.terracotta,...tn(f.s),-2.18,-1.79,-.4,K0+f.totalRise);for(const[l,i]of n){const g=new F0(i.build(),l);g.receiveShadow=!0,g.castShadow=l!==o,g.name="E1-"+l.name,e.add(g)}return e.add(d3(t,o)),e}function tn(t){return[t[0],t[1]]}function m3({x0:t,x1:o,z0:e,z1:n}){const s=new vs([[t,-n],[t,-e],[o,-e],[o,-n]].map(([g,x])=>new Te(g,x))),[r,a]=ke(71.7,-6),[u,p]=ke(123,-6),[h,d]=ke(123,3),[m,c]=ke(71.7,3),f=Math.min(o-2,He.x1),l=Math.max(e+2,He.z0),i=Math.min(n-2,He.z1);return s.holes.push(new li([[r,-a],[u,-p],[-124,40],[-124,-l],[f,-l],[f,-i],[-64,-i],[-64,-52],[h,-d],[m,-c]].map(([g,x])=>new Te(g,x)))),new fi(s).rotateX(-Math.PI/2)}function v3(t){const o=new ho;o.name="D2";const e=w0({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function s(v){return n.has(v)||n.set(v,new G0),n.get(v)}function r(v,w,y=ms(v)){const[M,S]=Us(v,w);return[M,y,S]}const a=[[-70,2],[-2,2],[...ps(...ke(2,-1.03))],[...ps(...ke(2,1.03))],[2,6.49],[44,6.49],[...ps(...Ko(0,-1))],[...ps(...Ko(0,1))],[...ps(...Ko(0,3.6))],[51,2],[105,2]];for(let v=1;v<a.length;v++){const[w,y]=a[v-1],[M,S]=a[v];s(e).quadUV(r(w,-2.4),r(M,-2.4),r(M,S),r(w,y),[w,-2.4],[M,-2.4],[M,S],[w,y]),s(t.stucco).quad(r(w,y),r(M,S),r(M,S,0),r(w,y,0))}function u(v,w,y,M,S,z,b){const[k,E]=Us((w+y)/2,(M+S)/2);s(v).obox(k,E,Ia.ax,Ia.az,y-w,S-M,z,b)}for(let v=-70;v<105;v++){const w=ms(v);u(t.painted,v,v+1,-2.46,-2.19,0,w+.12),u(t.stucco,v,v+1,-2.65,-2.4,w+.1,w+.42),u(t.foliageCore,v,v+1,-3.8,-2.36+.035*Math.sin(v*2),w+.4,w+1.96+.05*Math.sin(v))}const p=Ot(2269),h=new B1(new To(1,1),t.foliageCore,352),d=new hi;for(let v=0;v<16;v++){const w=-64+v*11+p()*3,y=6+p()*5;u(t.bark,w-.17,w+.17,-5.78,-5.44,0,y);for(let M=0;M<22;M++){const S=M*2.4,[z,b]=Us(w+Math.min(2.4,M*.23)*Math.sin(S),-5.6+Math.min(2.4,M*.23)*Math.cos(S));d.position.set(z,y-1.6+p()*3.6,b),d.scale.set(1.1+p(),1.35+p()*1.7,1.1+p()),d.rotation.set(.22*p(),S,.33*p()),d.updateMatrix(),h.setMatrixAt(v*22+M,d.matrix)}}h.name="D2-west-screen",h.castShadow=h.receiveShadow=!0,o.add(h);for(const[v,w]of[[-160,-24],[50,180]])s(t.lawn).quad(r(v,-35,-.12),r(w,-35,-.12),r(w,48,-.12),r(v,48,-.12));for(const[v,w]of[[-70,-2],[51,105]])s(t.lawn).quad(r(v,2),r(w,2),r(w,6.5),r(v,6.5));for(const v of[-69,103])u(t.lawn,v-1,v+1,2,14,0,.78),u(t.foliageCore,v-1,v+1,2,14,.79,2.55);for(let v=2;v<44;v++){const w=ms(v);if(u(t.painted,v,v+1,6.46,6.58,0,w+.1),v>=3&&v<40){const y=M=>ms(M)-.23*Do((35.5-M)/16,0,1);Ze(s(t.lawn),[r(v,6.58,w+.04),r(v+1,6.58,ms(v+1)+.04),r(v+1,9.1,y(v+1)),r(v,9.1,y(v))],0,0)}}for(const[v,w]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[y]=ps(v,w),M=6.78,S=ms(y);u(t.stucco,y-.14,y+.14,M-.14,M+.14,S-.04,S+.052);const z=(b,k,E,D)=>u(b,y-k,y+k,M-k,M+k,S+E,S+D);z(t.ironBlack,.1,0,.29),z(t.ironBlack,.049,.27,2.65),z(t.ironBlack,.17,2.65,2.72),z(t.lanternPane,.135,2.72,3.09);for(const b of[-.14,.14])for(const k of[-.14,.14])u(t.ironBlack,y+b-.013,y+b+.013,M+k-.013,M+k+.013,S+2.72,S+3.09);z(t.ironBlack,.2,3.09,3.15),z(t.ironBlack,.13,3.15,3.2)}for(const v of[-1,1]){const w=(k,E,D)=>{const[I,A]=ke(k,E*v);return[I,D,A]},y=v<0?-2:2,M=w(2,1.08,.87),S=w(6.4,1.1,.94),z=r(y,6.49,.89),b=r(y,2,.87);if(v>0){const k=w(6.4,2.22,.938);Ze(s(t.lawn),[M,z,k,S],0,0)}else Ze(s(t.lawn),[b,M,S,z],0,0)}const[m,c]=is,f=s(Mc());function l(v,w,y=cc(v,w)){const[M,S]=Ko(v,w);return[M,y,S]}const i=s(t.painted),g=s(Sc()),x=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let v=1;v<x.length;v++){const w=x[v-1],y=x[v],M=Da(w),S=Da(y);if(f.quadUV(l(M,w),l(S,y),l(c,y),l(c,w),[M,w],[S,y],[c,y],[c,w]),y<=3.6){const z=(b,k)=>l(b,k,.88-.001*b);g.quad(z(yn,w),z(yn,y),z(S,y),v===1?z(S,y):z(M,w))}for(const[z,b]of[[M-.1,S-.1],[c,c]]){const k=(E,D)=>l(E,D,.93);i.quad(k(z,w),k(b,y),k(b+.1,y),k(z+.1,w)),i.quad(l(z,w,0),l(b,y,0),k(b,y),k(z,w)),i.quad(k(z+.1,w),k(b+.1,y),l(b+.1,y,0),l(z+.1,w,0)),v===1&&i.quad(l(z,w,0),k(z,w),k(z+.1,w),l(z+.1,w,0)),v===x.length-1&&i.quad(k(b,y),l(b,y,0),l(b+.1,y,0),k(b+.1,y))}}Ze(s(t.lawn),[l(0,5.3,.41),l(0,10,.41),l(2.9,10,.41),l(2.9,5.3,.41)],0,0),Ze(s(t.lawn),[l(0,3.6,.83),l(0,5.3,.83),l(m-.1,5.3,.83),l(m-.1,3.6,.83)],0,0),s(t.stucco).quad(l(m,5.3),l(m,5.3,0),l(c,5.3,0),l(c,5.3)),g.quad(l(0,3.6,.88),l(0,3.6,0),l(m-.1,3.6,0),l(m-.1,3.6,.88)),g.quad(l(0,1,0),l(0,3.6,0),l(0,3.6,.88),l(0,1,.88));for(const[v,w]of n){const y=new F0(w.build(),v);y.name="D2-"+v.name,y.receiveShadow=!0,y.castShadow=v!==e&&w!==f,o.add(y)}return o}function g3(t,o,e,n){const s=t.outline,r=s.length;function a(v,w){return s.map(([y,M],S)=>{const z=s[(S+r-1)%r],b=s[(S+1)%r],[k,E]=as(y-v*Math.sign(b[1]-z[1]),M+v*Math.sign(b[0]-z[0]));return[k,w,E]})}const u=t.height,p=t.wall,h=u-.052,d=a(.012,0),m=a(.012,u-.04),c=a(0,u-.04),f=a(0,u),l=a(p,u),i=a(p,h);function g(v,w,y){for(let M=0;M<r;M++){const S=(M+1)%r;v.quad(w[M],y[M],y[S],w[S])}}g(o,d,m),g(e,m,c),g(e,c,f),g(e,f,l),g(o,l,i);function x(v,w,y){const M=w.map(S=>v.vertex(S,[0,y,0],S[0],S[2]));for(const[S,z,b]of Xn.triangulateShape(w.map(([k,,E])=>new Te(k,E)),[]))v.tri(M[S],M[y>0?b:z],M[y>0?z:b])}return x(n,i,1),x(o,d,-1),h}function w3(t,o,e,n){const{width:s,bottom:r,height:a,projection:u,bars:p,mid:h,frame:d}=t;function m(i,g,x,v,w,y,M){const S=(z,b)=>{const[k,E]=K(d,h+z,-b);return[k,M,E]};Ze(i,[S(g,w),S(g,v),S(x,v),S(x,w)],M-y)}const c=s/2,f=u,l=r+a;m(n,-c-.07,c+.07,0,f+.035,r-.055,r),m(o,-c,c,0,.038,r,l);for(const i of[-c,0,c])m(o,i-.025,i+.025,.038,.073,r,l);for(let i=r+.045;i<l-.05;i+=.088)for(const g of[-1,1]){const x=g*c/2;m(o,x-c/2+.028,x+c/2-.028,.038,.06,i,i+.078)}for(let i=0;i<p;i++){const g=-c+i*s/(p-1);m(e,g-.012,g+.012,f-.012,f+.012,r,l)}for(const i of[-1,1]){const g=i*c;m(e,g-.012,g+.012,f/2-.012,f/2+.012,r,l);for(const x of[r+.04,r+.48,l-.1])m(e,g-.016,g+.016,.065,f-.012,x,x+.03)}for(const i of[r+.04,r+.48,l-.1])m(e,-c-.025,c+.025,f+.012,f+.04,i,i+.03)}function x3(t,o){const e=new ho;e.name="MP2";const n=new Map;function s(d){return n.has(d)||n.set(d,new G0),n.get(d)}const r=new G0,a=s("bark");function u(d,m,c,f,l,i,g){const x=new X(Math.cos(m),0,Math.sin(m)),v=new X(-x.z,0,x.x);r.seed=g;const w=(y,M)=>Me(d.clone().addScaledVector(x,c*y).addScaledVector(v,f*M).add(new X(0,l*y-i*y*y-.26*f*Math.abs(M),0)));for(const y of[-1,1])r.quad(w(0,0),w(.48,0),w(.48,y),w(0,y*.03)),r.quad(w(.48,0),w(1,0),w(1,y*.035),w(.48,y))}for(const d of Ui){const m=g3(d,s("stucco"),s("coping"),s("soilMound")),c=d.planting;for(let f=0,l=c.along[0];l<=c.along[1]+1e-6;l+=c.spacing,f++){const i=Ot(Cs(d.id+"-"+f)),[g,x]=as(l,c.across),v=new X(g,m-.009,x);if(c.kind==="mixed"&&f%2)for(let w=0;w<30;w++)u(v,w*2.4,.09+.16*i(),.012+.015*i(),.34+.37*i(),.075+.22*i(),.35+.35*i());else{const w=Ha(i,o,(M,S,z,b,k)=>Tt(a,M,S,z,b,k),u),y=c.scale*(d.id==="south-lane-right-far-bed"&&f===0?.42:.68);w.shrub(v,i()*6.28,c.scale*c.heightScale*(.93+.16*i()),y)}}}for(const d of ac)w3(d,s("timberDark"),s("ironBlack"),s("terracotta"));const p=w0({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});p.side=Ao;function h(d,m,c){const f=new F0(m.build(),c);f.name="MP2-"+d,f.castShadow=f.receiveShadow=!0,e.add(f)}h("leaves",r,p);for(const[d,m]of n)h(d,m,t[d]);return e.userData.dispose=()=>{e.removeFromParent();for(const d of e.children)d instanceof F0&&d.geometry.dispose();p.dispose()},e}const C1=.026,qc=46,Ms=qc*C1/2;function b3(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const n=e.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new ja(e);s.colorSpace=V1;const r=_a(s,new f0(.95,.94,.89),"W1-letters"),a=[],u=[],p=[];let h=13.21,d=0;for(const f of"CALLE DE MIGUEL"){if(f===" "){h-=.09;continue}n.fillText(f,(d+.5)*116,149,88),o("ironBlack",h-.04,h+.04,.97,.991,1.976,2.15);for(const[i,g]of[[0,1],[1,1],[0,0],[1,0]])a.push(...Me(S0(h+(.5-i)*.079,.968,2.063+(g-.5)*.167))),u.push((d+i)*116/1536,g);const l=d*4;p.push(l,l+2,l+1,l+2,l+3,l+1),h-=.085,d++}const m=new qo;m.setAttribute("position",new we(a,3)),m.setAttribute("uv",new we(u,2)),m.setAttribute("aSeed",new we(new Array(a.length/3).fill(0),1)),m.setIndex(p),m.computeVertexNormals(),r.side=Ao;const c=new F0(m,r);c.name="W1-sign",c.receiveShadow=!0,t.add(c)}function y3(t,o,e,n){const s=e("ironBlack"),r=e("ironGreen");function a(h,d,m,c){const f=c/2;o("lanternPane",h-f*.82,h+f*.82,d-f*.82,d+f*.82,m,m+c*1.32);for(const i of[-1,1])for(const g of[-1,1]){const x=S0(h+i*f*.78,d+g*f*.78,m),v=S0(h+i*f,d+g*f,m+c*1.35);Tt(s,x,v,.01),Tt(s,v,S0(h,d,m+c*1.87),.018)}o("ironBlack",h-f*.86,h+f*.86,d-f*.86,d+f*.86,m-.014,m+.014),o("ironBlack",h-f*1.15,h+f*1.15,d-f*1.15,d+f*1.15,m+c*1.31,m+c*1.36);const l=(i,g,x)=>Me(S0(h+(i===0||i===3?-g:g),d+(i<2?-g:g),m+c*x));for(let i=0;i<4;i++){const g=(i+1)%4;s.quad(l(g,f*1.15,1.36),l(i,f*1.15,1.36),l(i,.018,1.86),l(g,.018,1.86))}Tt(s,S0(h,d,m+c*1.72),S0(h,d,m+c*2.07),.035,.012)}function u(h,d,m,c,f){const l=h-m/2,i=h+m/2;o("painted",l-.055,i+.055,d-.19,d+.08,c-.19,c),o("terracotta",l-.05,i+.05,d-.205,d+.12,c,c+.032),o("painted",l-.07,i+.07,d-.18,d+.08,f,f+.085),o("painted",l-.105,i+.105,d-.21,d+.04,f+.085,f+.14);const g=Math.round(m/.109);for(let x=0;x<=g;x++){const v=l+x*m/g;o("ironGreen",v-.009,v+.009,d-.169,d-.15,c+.03,f)}for(const x of[c+.08,c+.48,c+.56,f-.55,f-.47,f-.04]){o("ironGreen",l-.012,i+.012,d-.178,d-.153,x,x+.021);for(const v of[l,i])o("ironGreen",v-.011,v+.011,d-.16,d+.06,x,x+.021)}}n.forEach(({s:h,face:d,width:m,sill:c,head:f},l)=>{if(l)for(const g of[-1,1]){const x=h+g*m*.25;o("timberBench",x-m*.245,x+m*.245,d+.077,d+.122,c,f);for(const v of[-1,1]){const w=x+v*(m*.25-.032);o("timberDark",w-.029,w+.029,d+.047,d+.079,c,f)}for(let v=c+.09;v<f-.05;v+=.055)o("timberDark",x-m*.25+.061,x+m*.25-.061,d+.064,d+.08,v,v+.043)}if(!l){o("timberBench",h-.405,h+.405,d+.092,d+.122,c,f),o("timber",h-.322,h+.322,d+.07,d+.092,c+.092,f-.1),o("timberBench",h-.295,h+.295,d+.062,d+.07,c+.123,f-.128);for(const x of[-1,1]){const v=h+x*.37;o("timberDark",v-.036,v+.036,d+.035,d+.1,c,f)}for(let x=0;x<48;x++){const v=h-.48+x*.02;o("painted",v,v+.02,d-.064,d+.014,c-.15-.045*Math.sin(Math.PI*(x%12)/12),c)}o("terracotta",h-.5,h+.5,d-.052,d+.119,c-.044,c+.011);for(const x of[-1,1]){const v=h+x*(m/2+.055);o("painted",v-.055,v+.055,d-.047,d+.02,c-.14,f+.043)}const g=[[h-Ms,f]];for(let x=0;x<qc;x++){const v=x*C1-Ms,w=h+((x+1)*C1-Ms),y=2.59+.122*Math.cos(5.1*v);g.push([h+v,y],[w,y]),o("painted",h+v,w,.804,1.32,y-.006,y+.065),o("coping",h+v,w,.846,.99,y-.043,y-.005)}g.push([h+Ms,f]),E1(e("stucco"),Vs,.985,1.26,g);return}o("stucco",h-m/2,h+m/2,d,d+.047,c,c+.49),o("stucco",h-m/2,h+m/2,d,d+.047,f-.23,f),o("terracotta",h-m/2,h+m/2,d-.02,d+.06,c+.49,c+.515),o("stucco",h-m/2-.035,h+m/2+.035,d-.148,d+.005,0,c-.19),o("painted",h-m/2-.05,h+m/2+.05,d-.175,d-.14,0,.756),u(h,d,m,c,f),o("timberDark",h-.48,h+.48,d-.011,d+.025,4.18,5.54),u(h,d,.96,4.18,5.54);const i=h+.99;o("ironBlack",i-.05,i+.05,d-.045,d+.02,2.42,2.86),Tt(s,S0(i,d,2.56),S0(i,d-.45,2.56),.017);for(let g=0;g<22;g++){const x=v=>S0(i,d-.22+.17*Math.cos(v),2.44+.12*Math.sin(v));Tt(s,x(g*.237),x((g+1)*.237),.008)}for(const g of[.093,.303]){const x=v=>S0(i,d-g+.072*Math.cos(v)*(1-v/10),2.485+.067*Math.sin(v)*(1-v/10));for(let v=0;v<20;v++)Tt(s,x(.3*v),x(.3*(v+1)),.006)}a(i,d-.44,2.565,.225)}),b3(t,o);for(const[h,d,m]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",h,d,m-.032,m,3.52,3.6),o("stucco",h,d,m-.12,1.93,6.23,6.36),o("coping",h,d,m-.19,m-.12,6.29,6.36);const c=Math.ceil((d-h)/.166);for(let f=0;f<c;f++){const l=h+(f+.5)*(d-h)/c;Tt(e("roof"),S0(l,m-.2,6.39),S0(l,1.95,6.54),.083,.071,10)}}Tt(e("painted"),S0(19.63,1.046,.59),S0(19.63,1.046,6.28),.044);for(const h of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,h,h+.029),Tt(r,S0(19.63,1.046,h),S0(19.63,1.046,h+.029),.05,.05,10);for(let h=0;h<30;h++){const d=-1.93+h*.031,m=2.02+.14*Math.sin(h*Math.PI/30);o("stucco",8.84,9.16,d,d+.031,1.97,m),o("painted",8.8,9.2,d,d+.031,m-.01,m+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Tt(r,S0(9.58,-1.88,1.05),S0(9.58,-1.88,3.58),.057,.034,10),Tt(r,S0(9.58,-1.88,1.05),S0(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let h=0;h<=30;h++){const d=-.905+h*.0314;o("steel",10.046,10.152,d,d+.006,.577,.581)}for(let h=0;h<3;h++)for(let d=0;d<2;d++)o("ironBlack",10.11+h*.06,10.14+h*.06,-1.26+.11*d,-1.17+.11*d,.578,.581);function p(h,d,m,c,f,l){const i=(v,w)=>Me(S0(v,w,rn(v)+l)),g=[i(d,c),i(d,f),i(m,f),i(m,c)];e(h).quad(g[0],g[1],g[2],g[3]);const x=l<=.005?l+.001:l-.0049;for(let v=0;v<4;v++){const w=g[v],y=g[(v+1)%4];e(h).quad([w[0],w[1]-x,w[2]],[y[0],y[1]-x,y[2]],y,w)}}p("ironBlack",8.51,8.89,-.514,-.124,.003),p("pot",8.52,8.88,-.503,-.137,.005);for(let h=0;h<19;h++)p("terracotta",8.535+.018*h,8.539+.018*h,-.49,-.15,.006);p("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[h,d,m,c]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const f=d-c/2,l=d+c/2,i=h-m/2,g=h+m/2;if(p("ironBlack",i,g,f,l,.003),p(h<15?"coping":"ironGreen",i+.012,g-.012,f+.012,l-.012,.005),h>15){for(let x=f+.025;x<l-.018;x+=.016)p("ironBlack",i+.018,g-.018,x,x+.005,.0065);if(h<29)for(let x=i+.025;x<g-.018;x+=.022)p("ironBlack",x,x+.004,f+.018,l-.018,.0075);for(const x of[-.019,.019])p("ironBlack",h-.01,h+.01,d+x-.015,d+x+.015,.009)}else p("ironBlack",h-.013,h+.013,d-.011,d+.011,.007)}}const Gr=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function M3(t,o){const e=new ho;e.name="W1";const n=new Map;function s(l){return n.has(l)||n.set(l,new G0),n.get(l)}const r=(l,i,g)=>{const[x,v]=l===Na?$1(i):ke(l,i);return[x,g,v]},a=(l,i,g,x,v,w,y)=>{if(l==="coping"){Ze(s(l),[r(i,x,y),r(i,v,y),r(g,v,y),r(g,x,y)],y-w);return}const[M,S]=ke((i+g)/2,(x+v)/2);w>0&&s(l).quad(r(i,x,w),r(g,x,w),r(g,v,w),r(i,v,w)),s(l).obox(M,S,Vs.ax,Vs.az,g-i,v-x,w,y)};function u(l,i,g,x=!0){const v=new F0(i.build(),g);v.name=l,v.receiveShadow=!0,v.castShadow=x,e.add(v)}const p=new G0;for(let l=1;l<pn.length;l++){const[i,g]=pn[l-1],[x,v]=pn[l],w=l===4?1.12:1.03;p.quad(r(i,-w,g),r(i,w,g),r(x,w,v),r(x,-w,v));for(const y of[-1,1]){if(y<0&&i===10.1)continue;const M=w*y,S=[r(i,M,0),r(x,M,0),r(x,M,v),r(i,M,g)];y<0&&S.reverse(),s("stucco").quad(S[0],S[1],S[2],S[3])}}const h=s("stucco");p.quad(r(10.1,-1.5,.57),r(10.1,-1.03,.57),r(11.5,-1.03,.57),r(11.5,-1.5,.57)),h.quad(r(11.5,-1.5,0),r(10.1,-1.5,0),r(10.1,-1.5,.57),r(11.5,-1.5,.57));function d(l,i,g,x){h.quad(r(l,i,0),r(l,g,0),r(l,g,x),r(l,i,x))}d(2,-1.03,1.03,.85),d(11.5,-1.12,-1.5,.57),d(11.5,1.03,1.12,.57),u("W1-paving",p,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const l of[-1,1]){const i=l<0?-1.08:.99,g=i+.09,x=s("painted"),v=rn(2)+.023,w=rn(6.4)+.023;x.quad(r(2,i,v),r(2,g,v),r(6.4,g,w),r(6.4,i,w));for(const[y,M,S]of[[2,6.4,g],[6.4,2,i]])x.quad(r(y,S,0),r(M,S,0),r(M,S,rn(M)+.023),r(y,S,rn(y)+.023));x.quad(r(2,i,0),r(2,g,0),r(2,g,v),r(2,i,v)),x.quad(r(6.4,g,0),r(6.4,i,0),r(6.4,i,w),r(6.4,g,w))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const m=(l,i,g,x)=>({left:ke(l,i),right:ke(l,g),base:0,top:x});On(s("painted"),[m(11.5,-.99,-.91,.707),m(24.95,-.99,-.91,.707),m(25.78,-.878,-.758,.8)]),On(s("soil"),[m(11.5,-1.9,-.94,.69),m(24.95,-1.9,-.94,.69),m(25.78,-1.9,-.82,.69),m(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function c(l,i,g,x){const{s:v,face:w,width:y,sill:M,head:S}=Gr[l],z=v-y/2,b=v+y/2,k=l===0?1.26:1.91;l===0?E1(s("stucco"),Vs,w,k,[[i,0],[g,0],[g,x],[v+Ms,x],[v+Ms,S],[b,S],[b,M],[z,M],[z,S],[v-Ms,S],[v-Ms,x],[i,x]]):E1(s("stucco"),Vs,w,k,[[i,0],[g,0],[g,x],[i,x]],[[[z,M],[b,M],[b,S],[z,S]]]),a("timberDark",z,b,w+.12,w+.18,M,S),l&&a("painted",i,g,w-.05,w,0,.81)}c(0,11.52,15.42,2.49),c(1,15.42,19.72,6.26),c(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const f=new F0(new mo(.48,1.05,bs.soil,20),t.soilMound);f.name="W1-Musa-bed",f.position.set(bs.x,bs.soil/2,bs.z),f.receiveShadow=!0,e.add(f),y3(e,a,s,Gr),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(l=>{var i;l instanceof F0&&(l.geometry.dispose(),(l.name.startsWith("banana-")||l.name==="W1-sign")&&((i=l.material.map)==null||i.dispose(),l.material.dispose()))})};for(const[l,i]of n)u("W1-"+l,i,t[l]);return e}const _s=.051;function z3(t){const o=new ho;o.name="Eva-steps",o.position.set(wo.ox,0,wo.oz),o.rotation.y=Math.atan2(-wo.az,wo.ax);const e=new G0,n=new G0,[s,r]=te.across;te.risers.forEach((p,h)=>{const d=te.risers[h+1]??te.end,m=.5*(h+1)/te.risers.length,c=m-_s;e.box(p,0,s,d,c,r),n.box(p,c,s,p+_s,m,r),n.quad([p+_s,c,s],[p+_s,m,s],[d,m,s],[d,c,s]),n.quad([d,c,r],[d,m,r],[p+_s,m,r],[p+_s,c,r]),n.quad([d,c,s],[d,m,s],[d,m,r],[d,c,r])});function a(p,h,d){const m=(i,g)=>e.vertex([i,g,p],[0,0,d],i,g),c=m(0,0),f=m(h,0),l=m(h,.5*h/te.end);e.tri(c,d>0?f:l,d>0?l:f)}a(-.64,te.end,-1),a(s,te.risers[0],1);for(const[p,h]of[[-1.05,-.64],[r,1.05]])e.quad([te.end,0,p],[te.end,0,h],[te.end,.5,h],[te.end,.5,p]);const u=w0({key:"eva-stone",surface:`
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
}`});for(const p of[new F0(e.build(),t.painted),new F0(n.build(),u)])p.name=p.material===u?"Eva-stone":"Eva-risers",p.castShadow=p.receiveShadow=!0,o.add(p);return o}const Ra=w1.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),S3="elena-south-lawn-west-wall",Gs=(t,o)=>oe(t,[o[0]-t[0],o[1]-t[1]]),Ma=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function ds(t){return(o,e,n,s,r,a,u)=>{const[p,h]=K(t,(e+n)/2,(s+r)/2);o.obox(p,h,t.ax,t.az,Math.abs(n-e),Math.abs(r-s),a,u)}}function u1(t,o,e,n){for(let s=1;s<o.length;s++){const r=o[s-1],a=o[s];ds(Gs(r,a))(t,-.012,Ma(r,a)+.012,-e/2,e/2,0,n)}}function p1(t,o,e,n,s=!1,r=!1,a){const u=e/2,p=Math.min(.02,u*.68),h=o.map(([f,l])=>new Te(f,l)),d=[],m=(f,l,i=0)=>{const g=[];a!==void 0&&(i=Math.max(i,a-n));const x=(v,w,y,M)=>g.push(t.vertex([f.x-l.y*v,w>0?w+i:0,f.y+l.x*v],[-l.y*y,M,l.x*y],v,w));x(-u,0,-1,0);for(const v of[-1,1])for(let w=0;w<=5;w++){const y=(v<0?w:5-w)*Math.PI/10;x(v*(u-p+p*Math.cos(y)),n-p+p*Math.sin(y),v*Math.cos(y),Math.sin(y))}x(u,0,1,0),d.push(g)},c=h.length;h.forEach((f,l)=>{const i=f.clone().sub(h[(l+c-1)%c]).normalize(),g=h[(l+1)%c].clone().sub(f).normalize();if(!s&&(l===0||l===c-1)){if(m(f,l===0?g:i,r&&l===0?$0:0),r&&l===0){const M=d0(_0,f.x,f.y)[0],S=g.x*_0.ax+g.y*_0.az;m(f.clone().addScaledVector(g,(Je-M)/S),g,$0)}return}const x=Math.atan2(i.cross(g),i.dot(g));if(Math.abs(x)<.001){m(f,g);return}const v=u+.006,w=f.clone().addScaledVector(i,-v*Math.tan(Math.abs(x)/2)),y=w.clone().addScaledVector(new Te(-i.y,i.x),Math.sign(x)*v);for(let M=0;M<=10;M++){const S=x*M/10,z=w.clone().rotateAround(y,S),b=r&&l===1?$0*d0(_0,z.x,z.y)[0]/Je:0;m(z,new Te(Math.cos(i.angle()+S),Math.sin(i.angle()+S)),b)}}),s&&d.push(d[0]);for(let f=1;f<d.length;f++){const l=d[f-1],i=d[f];for(let g=1;g<l.length;g++)t.tri(l[g-1],l[g],i[g]),t.tri(l[g-1],i[g],i[g-1])}if(!s)for(const f of[d[0].slice().reverse(),d[d.length-1]]){const l=f.map(x=>t.pos.slice(x*3,x*3+3)),i=new X().subVectors(new X(...l[1]),new X(...l[0])).cross(new X().subVectors(new X(...l[l.length-1]),new X(...l[0]))).normalize(),g=l.map(x=>t.vertex(x,[i.x,i.y,i.z],0,x[1]));for(let x=2;x<g.length;x++)t.tri(g[0],g[x-1],g[x])}}function k3(t){const{s:o,o:e}=ws.lamp,n=(r,a)=>K(_e,o+r,e+a),s=(r,a,u=16,p=[0,0])=>{const h=a.map(([m,c])=>Array.from({length:u},(f,l)=>{const i=.081+(m-2.802)*.045/.333,g=(l+.5)*2*Math.PI/u,x=u===4?Math.SQRT2:1,[v,w]=n(c*x*Math.cos(g)+p[0]*i,c*x*Math.sin(g)+p[1]*i);return[v,m,w]})),d=(m,c)=>r.horizontal(h[m].map(([f,,l])=>[f,l]),a[m][0],c);d(0,!1);for(let m=1;m<h.length;m++)for(let c=0;c<u;c++){const f=(c+1)%u;r.quad(h[m-1][c],h[m][c],h[m][f],h[m-1][f])}d(h.length-1,!0)};s(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(t.glass,[[2.802,.081],[3.135,.126]],4);for(const r of[-1,1])for(const a of[-1,1])s(t.ironB,[[2.797,.008],[3.14,.009]],4,[r,a]);s(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function P3(t,o,e,n,s){const r=new G0;for(const Pt of Ra)r.horizontal(Pt,.098);const a=new F0(r.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);const u=new G0;for(const Pt of w1.borders){const u0=Pt.id==="cervantes-elena-lawn-1-curb",y0=u0?[Ra[0][3],...Pt.points]:Pt.points;p1(u,y0,.106,.145,!1,u0)}const p=w1.regions.find(Pt=>Pt.id==="cervantes-lawn-door-path");t.terra.horizontal(p.ring,.006);for(const Pt of As.planters)p1(u,Pt.ring,Pt.wall,Pt.height,!0);const h=oe(Ee.origin,Ee.along),d=Ee.steps[0],[m,c]=d0(_0,...K(h,d.width/2+.07,d.back)),f=.235,l=(Ee.bed.height-f)*Je/$0;p1(u,[[5.02,.85],[l,.85],[m,.85],[m,c]].map(([Pt,u0])=>K(_0,Pt,u0)),.14,f,!1,!0,Ee.bed.height);const g=new F0(u.build(),o.lawnLime);g.name="elena-lawn-lime",g.receiveShadow=g.castShadow=!0,e.add(g);const x=(Pt,u0,y0,ce,m0)=>{const Y0=ds(Pt),J0=u0-y0/2,ie=u0+y0/2,W0=Math.sign(m0);for(let U0=0;U0<10;U0++){const Y=J0+y0*U0/10;Y0(t.timberDark,Y,Y+y0/10-.004,m0,m0+W0*.033,.07,ce)}for(const U0 of[J0-.09,ie])Y0(t.painted,U0,U0+.09,m0,m0+W0*.085,0,ce+.12);Y0(t.painted,J0-.1,ie+.1,m0,m0+W0*.12,ce,ce+.12),Y0(t.terra,J0-.04,ie+.04,m0,m0+W0*.2,0,.1),Y0(t.ironB,ie-.17,ie-.08,m0+W0*.03,m0+W0*.094,1,1.046)};for(const Pt of Sa.walls.filter(u0=>u0.id.startsWith("elena-south-")))for(let u0=1;u0<Pt.points.length;u0++){const y0=Pt.points[u0-1],ce=Pt.points[u0],m0=Gs(y0,ce),Y0=Ma(y0,ce),J0=Pt.thickness/2,ie=ds(m0),W0=Pt.id==="elena-south-mouth-patio-wall"&&u0===1,U0=W0?.765:0,Y=W0?.142:0;if(W0&&ie(t.painted,0,Y0,-J0,J0,0,Y),ie(t.painted,U0,Y0,-J0,J0,Y,Pt.height),ie(t.painted,U0-.025,Y0+.025,-J0-.03,J0+.03,Pt.height,Pt.height+.065),W0){const Z=J0+.03;t.painted.horizontal([K(m0,U0-.025,-Z),K(m0,Y0+.025,-Z),K(m0,Y0+.025,Z),K(m0,U0-.025,Z)],Pt.height,!1)}for(const Z of Pt.doors){const[ot]=d0(m0,Z.at[0],Z.at[1]);ot>0&&ot<Y0&&x(m0,ot,Z.width,Z.height,-J0)}for(const Z of ws.climbers.filter(ot=>ot.wall===Pt.id&&ot.segment===u0-1)){const ot=Z.side==="west"?1:-1;s.push({p:K(m0,Z.from,ot*J0),q:K(m0,Z.to,ot*J0),n:[ot*m0.cx,ot*m0.cz],top:Z.height+.24,base:Z.height*.46})}if(Pt.id===S3&&u0===1){const Z=ws.sign;[...Z.plaques].reverse().forEach((ot,mt)=>{const[Et,xt]=K(m0,Z.from+Z.plaqueWidth/2+mt*(Z.plaqueWidth+Z.gap),-J0);n.push({x:Et,z:xt,y:Z.y,nx:-m0.cx,nz:-m0.cz,text:ot,w:Z.plaqueWidth,h:Z.plaqueHeight,darkTiles:!0})})}}for(const Pt of ws.facade){const u0=ds(Gs(Pt.face[0],Pt.face[1]));for(const y0 of Pt.boxes)u0(t.painted,y0.along[0],y0.along[1],-y0.out[1],-y0.out[0],y0.y[0],y0.y[1])}const v=As.planters.find(Pt=>Pt.id==="elena-south-east-bed-mouth");t.coir.horizontal(v.ring,.108),k3(t);const{wall:w,pergola:y,steps:M}=Lo,[S,z]=w.points,b=Gs(S,z);u1(t.painted,w.points,w.thickness,w.height),u1(t.painted,w.points,w.thickness+.05,.14),x(b,w.door.along,w.door.width,w.door.height,w.thickness/2);const[k,E]=y.points,D=Gs(k,E),I=Ma(k,E),A=ds(D),P=y.depth/2,q=y.width/2;for(const Pt of[0,I])A(t.ironG,Pt-q/2,Pt+q/2,-.05,.05,0,y.height),A(t.ironG,Pt-q,Pt+q,-.08,.08,0,.18),A(t.painted,Pt-q,Pt+q,-P,P,y.height-.1,y.height+.04);const R=new vs;R.moveTo(-.1,0),R.quadraticCurveTo(I/2,.36,I+.1,0),R.lineTo(I+.1,.13),R.quadraticCurveTo(I/2,.49,-.1,.13),R.closePath();const L=new Rs(R,{depth:.094,bevelEnabled:!1,curveSegments:24});L.rotateY(-Math.atan2(D.az,D.ax));for(const Pt of[-P,0,P-.094]){const u0=new F0(L,o.painted),[y0,ce]=K(D,0,Pt);u0.position.set(y0,y.height,ce),u0.castShadow=u0.receiveShadow=!0,e.add(u0)}for(let Pt=0;Pt<=12;Pt++){const u0=Pt/12,y0=y.height+.105+.18*(1-(2*u0-1)**2);A(t.timberDark,u0*I-.022,u0*I+.022,-P-.06,P+.06,y0,y0+.05)}const _=an.planter,W=q1;u1(t.painted,[...W,W[0]],_.wall,_.height),t.coir.horizontal(W,_.height-.025);const j=ds(Jn);j(t.painted,0,M.risers[0],-.41,.41,-.04,.005),M.risers.forEach((Pt,u0)=>{const y0=M.risers[u0+1]??M.end,ce=os*(u0+1)/M.count;j(t.painted,Pt,y0,-.41,.41,0,ce),j(t.terra,Pt+.065,y0,-.39,.39,ce,ce+.004)});const F=ds(wo),U=Qo.gatewayAlong,tt=Qo.opening/2,ht=.51+Qo.height;for(const Pt of[-1,1]){F(t.painted,U-.15,U+.15,Pt*tt,Pt*(tt+Qo.pierWidth),0,ht);for(let u0=0;u0<=9;u0++){const y0=U-.95+u0*.09;F(t.ironG,y0-.01,y0+.01,Pt*.816,Pt*.842,.54,ht-.08)}for(const u0 of[.54,.73,1.52,ht-.3,ht-.1])F(t.ironG,U-.97,U-.12,Pt*.807,Pt*.85,u0,u0+.03)}F(t.painted,U-.15,U+.15,-tt-Qo.pierWidth,tt+Qo.pierWidth,ht,ht+Qo.headHeight),F(t.painted,U-.2,U+.2,-tt-.33,tt+.33,ht+Qo.headHeight,ht+Qo.headHeight+.07);const pt=an.gateway,[vt,Nt]=pt.points,Zt=Gs(vt,Nt),Vt=ds(Zt),E0=Gs(an.lane.from,an.lane.to),A0=-d0(E0,...vt)[1]/(Zt.ax*E0.cx+Zt.az*E0.cz),[Z0,o0]=pt.opening.map(Pt=>A0+Pt),Jt=pt.pier;Vt(t.painted,0,Z0,-.125,.125,0,pt.height),Vt(t.painted,o0,Ma(vt,Nt),-.125,.125,0,pt.height);for(const Pt of[Z0-Jt.width,o0])Vt(t.painted,Pt,Pt+Jt.width,-.37/2,Jt.depth/2,0,Jt.height);Vt(t.painted,Z0,o0,-.125,.125,pt.height,Jt.height),Vt(t.painted,Z0-.46,o0+.46,-.23,.23,Jt.height,Jt.height+.1);for(let Pt=0;Pt<14;Pt++)Vt(t.ironB,o0-.042,o0,.11+Pt*.106,.126+Pt*.106,.05,1.95);for(const Pt of[.05,.88,1.92])Vt(t.ironB,o0-.046,o0,.11,1.51,Pt,Pt+.04)}const q1=[...an.planter.ring,...Lo.cap.ring.slice(1,-1).reverse()];function A3(t){const o=z0+.3,e=z0+Yn+.12,n=Xs/2+.04;for(const{side:s,bays:r}of Mn){const a=(u,p,h,d,m,c,f)=>{const[l,i]=K(t0,(p+h)/2,s*(d+m)/2);u.obox(l,i,t0.ax,t0.az,h-p,m-d,c,f),c>0&&u.horizontal(ve(t0,p,h,s*d,s*m),c,!1)};for(const u of r)a(t.stucco,u-n-.005,u+n+.005,o-.005,e+.005,rs-.005,5.8),a(t.stucco,u-n-.005,u+n+.005,e-.06,e+.005,0,rs);a(t.stucco,.003,1.02,o-.005,z0+1.005,rs-.005,5.76),a(t.painted,-.32,.035,z0-.115,o+.018,0,.74),a(t.painted,-.33,.048,z0-.126,o+.028,.74,.776)}}class Mo{constructor(o,e,n=!0){Gt(this,"mats",[]);Gt(this,"cols",[]);this.geo=o,this.mat=e,this.cast=n}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new B1(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}}function pa(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],n=[],s=[];for(const[u,p]of o)e.push(u,p,-Math.abs(u)*.35),n.push(u/t+.5,p),s.push(0,0,1);const r=[];for(let u=1;u<o.length-1;u++)r.push(0,u,u+1);const a=new qo;return a.setAttribute("position",new we(e,3)),a.setAttribute("normal",new we(s,3)),a.setAttribute("uv",new we(n,2)),a.setIndex(r),a.computeVertexNormals(),a}function m1(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],n=[],s=[];for(const[u,p]of e)n.push(u,p,-Math.abs(u)*o-p*p*.12),s.push(u/t+.5,p);const r=[];for(let u=1;u<e.length-1;u++)r.push(0,u,u+1);const a=new qo;return a.setAttribute("position",new we(n,3)),a.setAttribute("uv",new we(s,2)),a.setIndex(r),a.computeVertexNormals(),a}function v1(t=3){const o=[],e=[],n=[];for(let r=0;r<t;r++){const a=r/t*Math.PI*2,u=o.length/3,p=[[0,0,0]];for(let h=0;h<=6;h++){const d=(h/6-.5)*1.6,m=1-Math.abs(d)*.3,c=a+d*.55;p.push([Math.cos(c)*m,Math.sin(c)*m,.25+Math.abs(d)*.1])}for(const h of p)o.push(h[0],h[2],h[1]),e.push(.5+h[0]*.5,.5+h[1]*.5);for(let h=1;h<p.length-1;h++)n.push(u,u+h,u+h+1)}const s=new qo;return s.setAttribute("position",new we(o,3)),s.setAttribute("uv",new we(e,2)),s.setIndex(n),s.computeVertexNormals(),s}function T3(t=22,o=.75){const e=[],n=[],s=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(a,a+1,a+2,a,a+2,a+3);for(let p=0;p<t;p++){const h=(p/(t-1)-.5)*Math.PI*1.25,d=Math.sin(h),m=Math.cos(h),c=o*(.94+.06*Math.cos(8.4*p)),f=e.length/3,l=g=>-g*g*(.14+.04*Math.sin(4*p))*(.6+Math.abs(h)),i=4;for(let g=0;g<=i;g++){const x=g/i,v=x*c,w=[.003,.021,.018,.014,.004][g],y=d*v,M=.55+m*v,S=l(x)+Math.abs(d)*.05*x;e.push(y-m*w,M+d*w,S,y,M,S+w*.52,y+m*w,M-d*w,S-w*.15),n.push(0,x,.5,x,1,x)}for(let g=0;g<i;g++)for(let x=0;x<2;x++){const v=f+g*3+x;s.push(v,v+1,v+4,v,v+4,v+3)}}const u=new qo;return u.setAttribute("position",new we(e,3)),u.setAttribute("uv",new we(n,2)),u.setIndex(s),u.computeVertexNormals(),u}function E3(t=2.6,o=34){const e=[],n=[],s=[],r=h=>new X(0,t*(.42*Math.sin(h*Math.PI*.62)-.3*h*h),-h*t),a=h=>r(Math.min(1,h+.01)).sub(r(Math.max(0,h-.01))).normalize();{const d=e.length/3;for(let m=0;m<=14;m++){const c=m/14,f=r(c),l=.035*(1-c*.8);e.push(f.x-l,f.y+.01,f.z,f.x+l,f.y+.01,f.z),n.push(.45,c,.55,c)}for(let m=0;m<14;m++){const c=d+m*2;s.push(c,c+1,c+3,c,c+3,c+2)}}const u=new X(0,1,0);for(let h=0;h<o;h++){const d=.1+h/o*.88,m=r(d),c=a(d);for(const f of[-1,1]){const l=(.7*Math.sin(Math.min(1,d*1.05+.08)*Math.PI)+.14)*(.9+.2*((h*7+(f>0?3:0))%5)/5),i=new X(f*.78,.3-d*.35,0).addScaledVector(c,.5).normalize(),g=e.length/3,x=3;for(let v=0;v<=x;v++){const w=v/x,y=m.clone().addScaledVector(i,l*w).addScaledVector(u,-.22*l*w*w),M=.042*(1-w*.75);e.push(y.x-c.x*M,y.y-c.y*M,y.z-c.z*M,y.x+c.x*M,y.y+c.y*M+.004,y.z+c.z*M),n.push(0,w,1,w)}for(let v=0;v<x;v++){const w=g+v*2;s.push(w,w+1,w+3,w,w+3,w+2)}}}const p=new qo;return p.setAttribute("position",new we(e,3)),p.setAttribute("uv",new we(n,2)),p.setIndex(s),p.computeVertexNormals(),p}const Fs=new Ve,hn=new Ss,dn=new ui,Vn=new X,Ns=new X;function g0(t,o,e,n,s,r,a,u,p){dn.set(s,r,a,"YXZ"),hn.setFromEuler(dn),Vn.set(o,e,n),Ns.set(u,u,u),Fs.compose(Vn,hn,Ns),t.add(Fs,p)}function j0(t,o=0){return o===1?new f0(T(t,.04,.075),T(t,.12,.2),T(t,.03,.055)):o===2?new f0(T(t,.09,.15),T(t,.18,.27),T(t,.045,.08)):new f0(T(t,.05,.11),T(t,.15,.27),T(t,.03,.065))}function ts(t){return new f0(T(t,.55,.78),T(t,.015,.05),T(t,.2,.36))}function I3(t,o,e,n,s=[]){const r=new ho;r.name="foliage";const a=Ot(20261212),u=new Mo(pa(),t.leaves),p=new Mo(pa(.55),t.leaves),h=new Mo(pa(.7),t.leaves),d=new Mo(v1(3),t.bracts),m=new Mo(v1(5),t.bracts,!1),c=new Mo(T3(),t.fronds),f=new Mo(E3(),t.fronds),l=new Mo(m1(.16),t.fronds),i=new Mo(m1(.05,.2),t.leaves,!1),g=[],x=[],v=new Mo(v1(3),t.bracts,!1),w=new Mo(pa(.5),t.bark,!1),y=new Mo(m1(.035,.15),t.leaves,!0),M=Ot(4242),S=new G0,z=[],b=[],k=[],E=[],D=[],I=[],A=Math.max(.3,e),P=(C,G,B,V,N,O,$,H,nt=z)=>{const Q=Math.hypot(V-C,N-G,O-B),ut=new mo(H,$,Q,7,1,!0);ut.translate(0,Q/2,0);const Ct=new X(V-C,N-G,O-B).normalize();ut.applyQuaternion(new Ss().setFromUnitVectors(new X(0,1,0),Ct)),ut.translate(C,G,B),nt.push(ut)},q=(C,G)=>.055*Math.sin(18*C.x+13*C.y+22*C.z+G),R=(C,G,B,V,N)=>{const O=new To(V,V>.3?2:1),$=O.getAttribute("position");for(let H=0;H<$.count;H++){const nt=new X().fromBufferAttribute($,H),Q=1+q(nt,C);$.setXYZ(H,nt.x*Q,nt.y*Q*N,nt.z*Q)}O.translate(C,G,B),g.push(O)},L=(C,G,B,V,N,O,$=u,H=.09,nt,Q=a)=>{R(C,G,B,V*.94,.85);const ut=Math.round(N*A);for(let Ct=0;Ct<ut;Ct++){const yt=Q()*2-1,it=Q()*Math.PI*2,et=V*(.79+.14*Math.cbrt(Q())),rt=Math.sqrt(1-yt*yt)*Math.cos(it),gt=Math.sqrt(1-yt*yt)*Math.sin(it),ct=C+rt*et,at=G+yt*et*.85,wt=B+gt*et;if(!(at<.02))if(nt&&Q()<nt.frac)g0(nt.sc,ct,at,wt,Q()*6,Q()*6,Q()*6,nt.size*T(Q,.7,1.3),nt.col());else{const kt=Math.atan2(rt,gt);g0($,ct,at,wt,Math.acos(Math.max(-1,Math.min(1,yt)))+T(Q,-.5,.5),kt+T(Q,-.6,.6),T(Q,-.6,.6),H*T(Q,.75,1.25),j0(Q,O))}}};for(const C of s){const G=C.hall?Go([u.mats,u.cols,g]):void 0;L(C.x,C.y,C.z,C.r,Math.round(C.n*1.6),1,u,.092,C.flower==="red"?{col:()=>new f0(.72,T(a,.01,.05),.03),frac:.14,sc:m,size:.032}:void 0),G==null||G()}const _=Ot(2520),W=(C,G,B,V,N,O,$,H)=>{const nt=Qt+(V+B)/2,[Q,ut]=K(t0,C,G),Ct=Qt+B+.04;P(Q,Qt+(C===8.25?.43:.28),ut,Q,Ct,ut,.029,.019);for(const ct of[-1,1]){const[at,wt]=K(t0,C+N*ct*.45,G+O*ct*.4);P(Q,Ct,ut,at,nt,wt,.017,.007)}const yt=new To(1,4),it=yt.getAttribute("position"),et=ct=>Math.sign(ct)*Math.pow(Math.abs(ct),C===8.25?.72:.51);for(let ct=0;ct<it.count;ct++){const at=it.getX(ct),wt=it.getY(ct),kt=it.getZ(ct),Yt=Math.sin(at*7+wt*6+kt*5+C*G),qt=C===8.25?1+.095*Yt+.075*Math.cos(10*kt-5*at+G)+.08*wt:1+.047*Yt,[Ft,zt]=K(t0,C+et(at)*N*qt,G+$*wt+et(kt)*O*qt*(.94+.1*wt));it.setXYZ(ct,Ft,nt+(et(wt)*qt+$*kt*2)*(V-B)/2,zt)}yt.computeVertexNormals(),g.push(yt);const rt=new X,gt=new X;for(let ct=0;ct<H*A;ct++){const at=Math.floor(_()*it.count/3)*3;rt.fromBufferAttribute(it,at).lerp(gt.fromBufferAttribute(it,at+1),_()),rt.lerp(gt.fromBufferAttribute(it,at+2),_()**2);const wt=Math.atan2(rt.x-Q,rt.z-ut)+T(_,-.85,.85),kt=Math.PI/2-(rt.y-nt)*1.8+T(_,-.7,.7),Yt=X0.smoothstep((rt.y-nt)/(V-B),.11,.46),qt=j0(_,1).multiplyScalar(T(_,.55,1.22)+(rt.y-nt)*.45);C===8.25&&qt.multiplyScalar(.57+.23*Yt),qt.multiply(new f0(.71+1.85*Yt,.77+1.21*Yt,.78+.24*Yt)),g0(u,rt.x,rt.y,rt.z,kt,wt,_()*6.28,T(_,.055,ct%9===0?.19:.12),qt)}};W(8.25,-1,.49,1.36,.41,.42,-.065,1450),W(8.25,1,.47,1.16,.42,.47,.087,1450),W(9.55,-.91,.34,1.22,.72,.31,-.02,1300),W(10.08,.92,.35,1.37,.73,.37,.02,1550),W(11.15,-.93,.35,1.36,.73,.3,.015,1300),W(11.55,.94,.35,1.48,.68,.36,-.03,1500);const j=Ot(2202),[F,U]=K(t0,9.66,-.94),tt=Qt+1.99,[ht,pt]=K(t0,9.636,-.93);P(ht,Qt+.28,pt,F,tt,U,.055,.034);const vt=new Or(1,1,1,9),Nt=vt.getAttribute("position");for(let C=0;C<Nt.count;C++){const G=Math.floor(C/2)/9;Nt.setXYZ(C,Nt.getX(C)*.043*(1-G**3),.26*G-1.06*G*G,.45*(1-(1-G)**2))}vt.computeVertexNormals();const Zt=new Mo(vt,t.fronds),Vt=Ot(2519);for(let C=0;C<86;C++){const G=C%5===0,B=G?T(Vt,-1.65,-1.16):T(Vt,-.41,.18),V=C*2.4,N=T(Vt,-.42,.42),O=G?T(Vt,.39,.69):T(Vt,.7,1.14),H=-(t0.cx*Math.sin(V)+t0.cz*Math.cos(V))*(.45*Math.cos(B)-.8*Math.sin(B)),nt=(ye.hw-.97)/Math.max(.01,H);g0(Zt,F,tt,U,B,V,N,Math.min(O,nt),j0(Vt,2).multiplyScalar(T(Vt,.32,1.02)))}for(let C=0;C<290;C++)j();for(const C of[-1,1]){const[G,B]=K(t0,C<0?11.15:11.55,C*.94),V=Qt+2.44;P(G,Qt+.25,B,G,V,B,.046,.025);for(let N=0;N<8;N++){const O=N===0,$=T(j,10,12.8),H=C*T(j,.23,1),nt=T(j,3.24,3.61),[Q,ut]=O?K(t0,C<0?10.48:11.06,C<0?-.17:.09):K(t0,$,H),Ct=O?C<0?3.5:3.38:nt;P(G,V,B,Q,Ct,ut,.021,.006),L(Q,Ct,ut,T(j,.24,.43),240,2,u,.12,{col:()=>ts(j),frac:.027,sc:d,size:.054},j)}}const E0=Ot(2521);for(const C of[-1,1]){const[G,B]=K(t0,C<0?11.15:11.55,C*.94),[V,N]=K(t0,C<0?10.35:10.83,C*.17),O=Qt+2.75;P(G,Qt+2.44,B,V,O,N,.018,.009);for(let $=0;$<7;$++){const H=.22+.13*$,nt=[G+(V-G)*H,O-.31*(1-H),B+(N-B)*H],Q=C<0?10.5:11,[ut,Ct]=K(t0,Q+T(E0,-.32,.32),C*(.64-.79*H+T(E0,-.14,.14))),yt=T(E0,2.82,3.13);P(...nt,ut,yt,Ct,.008,.002);for(let it=0;it<56*A;it++){const et=T(E0,.18,1);g0(u,nt[0]+et*(ut-nt[0]),nt[1]+et*(yt-nt[1]),nt[2]+et*(Ct-nt[2]),T(E0,.3,2.95),it*2.4,E0()*6.28,T(E0,.068,.145),j0(E0,2).multiplyScalar(T(E0,.7,1.65)))}}}for(const C of[-1,1]){const G=Ne.a0+(C<0?1.7:1.1),[B,V]=K(t0,G,C*(Ne.path+.14)),N=Qt+.49;P(B,Qt,V,B,N,V,.032,.019);for(let O=0;O<5;O++){const[$,H]=K(t0,G+T(j,-.35,.35),C*T(j,.5,1.02)),nt=N+T(j,.08,C<0?.86:.49);P(B,N,V,$,nt,H,.014,.005),L($,nt,H,T(j,.18,.32),118,2,u,.115,void 0,j)}}const A0=Ot(3164),{from:Z0,to:o0}=Xe.lane,Jt=oe(o0,[o0[0]-Z0[0],o0[1]-Z0[1]]),Pt=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],u0=[];for(const[C,[G,B,V,N]]of Pt.entries()){const[O,$]=K(Jt,-G,B),H=V+T(A0,-.04,.04);P(O,0,$,O,H,$,.078,.055);const nt=C===1||C===3;if(nt){u0.push(new X(O,H,$));const Q=new di(.055,7,-Math.PI/2);z.push(Q.rotateX(-Math.PI/2).translate(O,H,$))}for(let Q=0;Q<19;Q++){const ut=(Q<6?.15:.66)+A0()*.61,Ct=N*T(A0,.64,1.04),yt=j0(A0,2);nt&&yt.multiplyScalar(Q<6?.71:.52),g0(c,O,H,$,-ut,2.4*Q+C,.19*Math.sin(3*C+Q),Ct,yt)}}const y0=Ot(28002967);for(const{x:C,y:G,z:B}of u0){const V=y0()*Math.PI*2;for(let N=0;N<24;N++){const O=N/23,$=1.07+1.43*O+T(y0,-.18,.18),H=V+2.4*N+T(y0,-.24,.24),nt=T(y0,-.5,.5),Q=T(y0,.33,.435),ut=j0(y0,2).multiplyScalar(T(y0,.37,.65));ut.r*=1+.37*O,g0(c,C,G,B,-$,H,nt,Q,ut)}}for(const C of[-1,1])for(const G of[1.3,2.2,4.7,5.6,6.5,7.4]){const[B,V]=K(Ge,G,C*.97);for(const N of[-.23,0,.23])for(let O=0;O<32;O++)g0(l,B+N*Ge.ax,.313,V+N*Ge.az,-T(A0,.18,1.35),2.4*O,0,T(A0,.25,.49),j0(A0,2).multiplyScalar(O%4?1:2.4))}const ce=rr.trees[0],[m0,Y0]=ce.point,J0=Go([u.mats,u.cols,g]);L(m0,1.65,Y0,.65,820,1,u,.08),J0(),D.push({x:m0,z:Y0,r:.14});const ie=(C=!1)=>Go([...[u,p,h,d,m,c,f,l,i,v,w,y].flatMap(G=>[G.mats,G.cols]),...C?[]:[D,I],g,x,z,k,E,S.idx]),W0=oe(Ee.origin,Ee.along),U0=o.beds;let Y=!1,Z=!1;for(let C=0;C<U0.length;C++){const G=U0[C];if(G.width<.3)continue;const[B,V]=d0(_e,G.x,G.z),N=B>.7&&B<2.2&&V<0&&V>-1.55,[O,$]=d0(t0,G.x,G.z),H=G.lane==="elena-north"&&Math.abs(O+2.86)<.12&&Math.abs($)<2.42,[nt,Q]=d0(W0,G.x,G.z),ut=G.lane==="cervantes"&&Math.abs(nt-.72)<.1&&Math.abs(Q+.6)<.1,Ct=G.lane==="cervantes"&&Math.abs(nt+1.08)<.1&&Math.abs(Q+.6)<.1,yt=Math.abs(V+1.643)<.04,it=G.lane==="cervantes"&&Math.abs(B-1.44)<.04&&(yt||Math.abs(V+2.243)<.04),[et,rt]=d0(_0,G.x,G.z),gt=G.lane==="cervantes"&&et>-6.71&&et<-4.59&&Math.abs(rt-1.397)<.01;gt&&(Y=!0);const ct=G.lane==="cervantes"&&et>-7.31&&et<-3.98&&Math.abs(rt+1.403)<.01;ct&&(Z=!0);const at=gt||ct?Go([g,u.mats,u.cols,h.mats,h.cols,m.mats,m.cols,l.mats,l.cols]):it?Go([g,u.mats,u.cols,m.mats,m.cols]):ut||Ct?Go([g,x,u.mats,u.cols,m.mats,m.cols]):H?ie(!0):G.lane==="cervantes"&&(N||b1(G.x,G.z))?ie():void 0,kt=G.lane==="cervantes"&&Math.abs(Q+.6)<.1&&nt>-1.8&&nt<-1.4?Go([g,x,u.mats,u.cols,m.mats,m.cols]):void 0,Yt=U0[C-1];Yt&&Yt.lane===G.lane&&Math.hypot(Yt.x-G.x,Yt.z-G.z)<.9;const qt=Math.floor(G.s/6.5)+(G.nx>0?100:0),Ft=Ot(qt*7919+G.lane.length*31)(),zt=G.width;{const bt=Math.min(.42,zt*.55),Wt=[new f0(.85,.8,.72),new f0(.75,.22,.42),new f0(.45,.3,.75),new f0(.9,.55,.08)][Math.floor(Ot(qt*31+7)()*4)];zt>.8&&C%3===1&&L(G.x,.45,G.z,Math.min(.5,zt*.4),180,0,u,.08),L(G.x,.18,G.z,bt,150,0,u,.07,{col:()=>Wt.clone().multiplyScalar(T(a,.8,1.1)),frac:.16,sc:m,size:.026})}{const bt=G.lane==="garden"?Qt:0,Wt=-G.nz,r0=G.nx;if(C%2===0&&zt>.35){const T0=new xa(1,12,6,0,Math.PI*2,0,Math.PI/2);T0.scale(Math.min(.6,zt*.6),.2+.06*M(),.45),T0.rotateY(Math.atan2(G.nx,G.nz)),T0.translate(G.x,bt+.08,G.z),x.push(T0);const l0=Ot(C*977+qt)();if(l0<.5){const R0=Math.min(.62,zt*.5)*T(M,.85,1.15);if(L(G.x,bt+.14+R0*.75,G.z,R0,560,0,u,.095,M()<.35?{col:()=>new f0(.9,.86,.8),frac:.06,sc:m,size:.02}:void 0,M),G.lane==="elena-north"&&G.nx<0&&Math.abs(G.s-29.25)<.1){const p0=Ot(2461),L0=new X(0,1,0);for(let O0=0;O0<Math.round(560*Math.sqrt(A));O0++){const V0=T(p0,-.63,1),Q0=p0()*Math.PI*2,ae=Math.sqrt(1-V0*V0),fe=new X(ae*Math.cos(Q0),V0,ae*Math.sin(Q0)),re=fe.clone().multiplyScalar(.94*R0);re.multiplyScalar(.94+q(re,G.x));const me=new X(G.x+re.x,bt+.14+R0*.75+.85*re.y,G.z+re.z);for(let Ke=0;Ke<4;Ke++){const uo=Q0+2.4*Ke,Yo=fe.clone().add(new X(.71*Math.cos(uo),T(p0,-.28,.68),.71*Math.sin(uo))).normalize();hn.setFromUnitVectors(L0,Yo).multiply(new Ss().setFromAxisAngle(L0,p0()*Math.PI)),Ns.setScalar(T(p0,.082,.132)),p.add(Fs.compose(me,hn,Ns),j0(p0,1).multiplyScalar(T(p0,.72,1.62)))}}}}else if(l0<.72){const R0=l0>.56,p0=Math.round(120*A);for(let L0=0;L0<p0;L0++){const O0=M()*Math.PI*2,V0=Math.sqrt(M())*Math.min(.32,zt*.4),Q0=G.x+Math.cos(O0)*V0,ae=G.z+Math.sin(O0)*V0,fe=T(M,.5,.9)*(1-V0*.8),re=new f0(T(M,.12,.2),T(M,.2,.28),T(M,.12,.18));g0(y,Q0,bt+.1,ae,T(M,-.35,.35)+(V0>.2?.2:0),M()*6.3,T(M,-.3,.3),fe,re),R0&&M()<.45&&g0(m,Q0+T(M,-.03,.03),bt+.1+fe*.95,ae+T(M,-.03,.03),M()*6,M()*6,M()*6,.022,new f0(T(M,.32,.42),T(M,.2,.26),T(M,.62,.78)))}}else{for(let p0=0;p0<16;p0++){const L0=p0/16*Math.PI*2+M()*.3,O0=p0<5?T(M,.15,.4):T(M,.6,1.15),V0=new f0(T(M,.17,.22),T(M,.26,.32),T(M,.22,.27));g0(l,G.x,bt+.16,G.z,-O0,L0,0,T(M,.75,1),V0)}D.push({x:G.x,z:G.z,r:.3})}}const h0=Math.round(T(M,2,6)*A);for(let T0=0;T0<h0;T0++){const l0=zt/2+.16+Math.pow(M(),2)*.4,R0=T(M,-.35,.35),p0=G.x-G.nx*l0+Wt*R0,L0=G.z-G.nz*l0+r0*R0;M()<.7?g0(v,p0,bt+.004,L0,-Math.PI/2+T(M,-.2,.2),M()*6.3,0,T(M,.025,.04),ts(M)):g0(w,p0,bt+.006,L0,-Math.PI/2+T(M,-.25,.25),M()*6.3,0,T(M,.05,.08),new f0(T(M,.45,.6),T(M,.3,.4),T(M,.12,.18)))}}if(Ft<.2){const bt=.75+.35*Ot(qt*13)(),Wt=new Ro(.62,bt,Math.min(zt,.95)*.9);Wt.lookAt(new X(G.nx,0,G.nz)),Wt.translate(G.x,bt/2,G.z),g.push(Wt);const r0=340;for(let h0=0;h0<r0*A;h0++){const T0=a(),l0=T(a,-.3,.3),R0=Math.min(zt,.95)*.45,p0=T0<.35?T(a,-R0,R0):(T0<.7?-1:1)*(R0-.002),L0=G.x-G.nz*l0+G.nx*p0,O0=G.z+G.nx*l0+G.nz*p0,V0=T0<.35?bt-.002:T(a,.05,bt);g0(p,L0,V0,O0,T(a,-1.5,1.5),a()*6.3,T(a,-1,1),.065*T(a,.8,1.2),j0(a,1))}}else if(Ft<.62){if(C%2===0){const bt=Math.min(.55,zt*.55),Wt=Ft<.52;L(G.x,bt*.95,G.z,bt,160,0,u,.07,Wt?{col:()=>new f0(T(a,.3,.4),T(a,.45,.55),T(a,.75,.9)),frac:.22,sc:m,size:.018}:{col:()=>new f0(.75,T(a,.02,.06),.04),frac:.08,sc:m,size:.025})}}else if(Ft<.8){if(C%2===0){const bt=Math.round(16*A);for(let Wt=0;Wt<bt;Wt++){const r0=a()*Math.PI*2,h0=T(a,.3,1.1);g0(h,G.x+T(a,-.2,.2),T(a,.05,.3),G.z+T(a,-.2,.2),-h0,r0,0,T(a,.22,.38),j0(a,0))}}}else if(Ft<.88&&C%6===0&&zt>.6){for(let bt=0;bt<3;bt++){const Wt=bt/3*Math.PI*2+a(),r0=T(a,.38,.5);L(G.x+Math.cos(Wt)*.22,r0*.95+T(a,0,.25),G.z+Math.sin(Wt)*.22,r0,200,0,u,.075,{col:()=>new f0(.9,.86,.78),frac:.05,sc:m,size:.02})}D.push({x:G.x,z:G.z,r:.35})}else L(G.x,.18,G.z,.3,90,0,u,.07);if(kt){kt();const bt=Ot(25392463),Wt=Ot(24632539),r0=(V0,Q0,ae)=>{const[fe,re]=K(W0,V0,Q0);return new X(fe,ae,re)},h0=new Ro(2,2,2,12,9,6).toNonIndexed(),T0=h0.getAttribute("position"),l0=new X,R0=new X;for(let V0=0;V0<T0.count;V0++){l0.fromBufferAttribute(T0,V0),R0.copy(l0).clampScalar(-.73,.73),l0.sub(R0).setLength(.27).add(R0);const{x:Q0,y:ae,z:fe}=l0,me=.356+(1.125-.071*Q0+.029*Math.sin(6*Q0+2*fe)+.015*Math.sin(13*Q0-4*fe)-.356)*(.5+.5*ae),Ke=X0.smoothstep(me,.51,.67),uo=-.872+.153*fe+Ke*(.061*fe-.055+.013*Math.sin(8*Q0+5*ae)),Yo=r0(-2.074+.49*Q0+.008*Math.sin(5*ae+3*fe),uo,me);T0.setXYZ(V0,Yo.x,Yo.y,Yo.z)}h0.computeVertexNormals(),g.push(h0);const p0=new Oo,L0=new X,O0=new X;for(let V0=0;V0<T0.count;V0+=3){p0.setFromAttributeAndIndices(T0,V0,V0+1,V0+2).getNormal(L0);const ae=-(L0.x*W0.cx+L0.z*W0.cz)<-.65?530:2450,fe=Math.floor(p0.getArea()*ae*Math.sqrt(A)+bt());for(let re=0;re<fe;re++){if(O0.lerpVectors(p0.a,p0.b,bt()).lerp(p0.c,1-Math.sqrt(bt())),O0.y<.54)continue;const me=j0(bt,1).multiplyScalar(T(bt,.78,1.52)+.43*L0.y);me.r*=1.45,me.b*=.78;const Ke=T(bt,.038,.067)*X0.smoothstep(O0.y,.53,.613);g0(p,O0.x,O0.y,O0.z,T(bt,.25,2.7),bt()*6.28,bt()*6.28,Ke,me)}}for(const V0 of[-1.76,-1.974,-2.21,-2.406]){const Q0=r0(V0,-.473,.369),ae=r0(V0-.03,-.527,.908);P(Q0.x,Q0.y,Q0.z,ae.x,ae.y,ae.z,.014,.008);for(let fe=0;fe<5;fe++){const re=r0(V0+T(Wt,-.114,.106),T(Wt,-.639,-.412),T(Wt,1.102,1.316));P(ae.x,ae.y,ae.z,re.x,re.y,re.z,.006,.002);for(let me=0;me<40*A;me++)O0.lerpVectors(ae,re,Math.sqrt(Wt())),g0(u,O0.x,O0.y,O0.z,T(Wt,.18,2.4),me*2.4,Wt()*6.28,T(Wt,.045,.083),j0(Wt,2).multiplyScalar(T(Wt,.73,1.37)));if(fe%2===0)for(let me=0;me<5;me++)O0.lerpVectors(ae,re,T(Wt,.91,1)),g0(m,O0.x,O0.y,O0.z,Wt()*3,me*2.4,Wt()*6.28,T(Wt,.016,.026),new f0(.39,.51,.92))}}}if(at==null||at(),it){const bt=Ot(yt?22652539:25392265),Wt=new To(1,3),r0=Wt.getAttribute("position"),h0=Q0=>Math.sign(Q0)*Math.pow(Math.abs(Q0),.69);for(let Q0=0;Q0<r0.count;Q0++){const ae=h0(r0.getX(Q0)),fe=h0(r0.getY(Q0)),re=h0(r0.getZ(Q0)),me=.013*Math.sin(10*re+4*ae)+.009*Math.cos(9*ae-3*re),Ke=(yt?.248-.094*re:.435-.047*re)+me,uo=yt?-.122+re*.198:re*.368,Yo=yt?-.012:.096,[Lc,jc]=K(_e,B+ae*((yt?.327:.389)+me),V+uo);r0.setXYZ(Q0,Lc,Yo+(.5+.5*fe)*(Ke-Yo),jc)}Wt.computeVertexNormals(),g.push(Wt);const T0=new Oo,l0=new X,R0=new X,p0=new X,L0=new X,O0=new X,V0=new Ve;for(let Q0=0;Q0<r0.count;Q0+=3){T0.setFromAttributeAndIndices(r0,Q0,Q0+1,Q0+2).getNormal(l0);const ae=-l0.x*_e.ax-l0.z*_e.az,fe=Math.floor(2350*Math.sqrt(A)*T0.getArea()*Math.max(.12,ae,.88*l0.y)+bt());for(let re=0;re<fe;re++){if(R0.lerpVectors(T0.a,T0.b,bt()).lerp(T0.c,1-Math.sqrt(bt())),R0.y<(yt?.124:.185))continue;p0.set(0,1,0),Math.abs(l0.y)>.94&&p0.set(1,0,0),p0.cross(l0).normalize().applyAxisAngle(l0,bt()*6.28).addScaledVector(l0,T(bt,.31,1.03)).normalize(),L0.crossVectors(p0,l0).normalize().applyAxisAngle(p0,T(bt,-.68,.68)),V0.makeBasis(L0,p0,O0.crossVectors(L0,p0));const me=j0(bt,2).multiplyScalar(T(bt,1.05,1.93)+.55*Math.max(0,l0.y));me.r*=1.38,me.b*=.71;const[,Ke]=d0(_e,R0.x,R0.z),uo=Math.min(T(bt,.048,.076),.82*(-1.53-Ke));p.add(V0.scale(O0.set(1.18*uo,uo,uo)).setPosition(R0),me)}}}}if(Y){const C=Ot(24632539),G=new Ro(2,2,2,22,8,6).toNonIndexed(),B=G.getAttribute("position"),V=new X,N=new X;for(let Q=0;Q<B.count;Q++){V.fromBufferAttribute(B,Q),N.copy(V).clampScalar(-.73,.73),V.sub(N).setLength(.27).add(N);const{x:ut,y:Ct,z:yt}=V,et=.36+(1.22-.032*ut+.047*Math.sin(6*ut+1.8*yt)+.026*Math.sin(14*ut-3*yt)-.36)*(.5+.5*Ct),rt=X0.smoothstep(et,.515,.695),gt=1.172+.202*yt+rt*(.043*yt-.036+.018*Math.sin(9*ut+4*Ct)),[ct,at]=K(_0,-5.55+1.285*ut,gt);B.setXYZ(Q,ct,et,at)}G.computeVertexNormals(),g.push(G);const O=new Oo,$=new X;for(let Q=0;Q<B.count;Q+=3){O.setFromAttributeAndIndices(B,Q,Q+1,Q+2).getNormal($);const Ct=-$.x*_0.cx-$.z*_0.cz<-.6?320:1900,yt=Math.floor(Ct*O.getArea()*Math.sqrt(A)+C());for(let it=0;it<yt;it++){if(V.lerpVectors(O.a,O.b,C()).lerp(O.c,1-Math.sqrt(C())),V.y<.528)continue;const et=j0(C,2).multiplyScalar(T(C,.63,1.31)+.26*$.y);et.b*=.76;const rt=T(C,.042,.074)*X0.smoothstep(V.y,.52,.61);g0(p,V.x,V.y,V.z,T(C,.24,2.58),C()*6.28,C()*6.28,rt,et)}}const H=Ot(28002463),nt=Ot(24552463);for(const Q of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[ut,Ct]=K(_0,Q,1.56),[yt,it]=K(_0,Q+.026,1.48);P(ut,.364,Ct,yt,1.018,it,.016,.009);for(let et=0;et<5;et++){const[rt,gt]=K(_0,Q+T(H,-.145,.114),T(H,1.34,1.56)),ct=T(H,1.23,1.446);P(yt,1.018,it,rt,ct,gt,.006,.002);for(let at=0;at<Math.round(31*A);at++){const wt=Math.sqrt(nt());g0(u,yt+wt*(rt-yt),1.018+wt*(ct-1.018),it+wt*(gt-it),T(nt,.2,2.41),at*2.4,nt()*6,T(nt,.041,.079),j0(nt,2))}if(et===1||et===4)for(let at=0;at<4;at++)g0(m,rt,ct,gt,H()*6,at*2.4,H()*6,T(H,.014,.024),new f0(.37,.49,.85))}}}if(Z){const C=Ot(24642265),G=Ot(25392464),B=new Ro(2,2,2,30,7,6).toNonIndexed(),V=B.getAttribute("position"),N=new X,O=new X,$=et=>.438+.43*Math.exp(-(((et+6.07)/.684)**2))+.391*Math.exp(-(((et+4.61)/.505)**2))+.078*Math.sin(5*et-1.58);for(let et=0;et<V.count;et++){N.fromBufferAttribute(V,et),O.copy(N).clampScalar(-.62,.62),N.sub(O).setLength(.38).add(O);const{x:rt,y:gt,z:ct}=N,at=-5.635+1.96*rt,wt=$(at)+.041*Math.sin(8*at+3*ct)+.019*Math.cos(13*at-7*ct),kt=-.013+(.5+.5*gt)*(wt+.013),Yt=-1.363+.294*ct+.048*Math.sin(4*at+gt)+.023*Math.sin(10*at+4*gt)-.04*gt*gt,[qt,Ft]=K(_0,at,Yt);V.setXYZ(et,qt,kt,Ft)}B.computeVertexNormals(),g.push(B);const H=new Oo,nt=new X,Q=new X,ut=new X,Ct=new X,yt=new Ve;for(let et=0;et<V.count;et+=3){H.setFromAttributeAndIndices(V,et,et+1,et+2).getNormal(nt);const rt=nt.x*_0.cx+nt.z*_0.cz,gt=1730*Math.max(.125,rt,.86*nt.y),ct=Math.floor(H.getArea()*gt*Math.sqrt(A)+G());for(let at=0;at<ct;at++){if(N.lerpVectors(H.a,H.b,G()).lerp(H.c,1-Math.sqrt(G())),N.y<.128)continue;Q.set(0,1,0),Math.abs(nt.y)>.94&&Q.set(1,0,0),Q.cross(nt).normalize().applyAxisAngle(nt,G()*6.28).addScaledVector(nt,T(G,.29,1.19)).normalize(),ut.crossVectors(Q,nt).normalize().applyAxisAngle(Q,T(G,-.68,.68)),yt.makeBasis(ut,Q,Ct.crossVectors(ut,Q));const wt=T(G,.056,.092),kt=j0(G,2).multiplyScalar(T(G,.85,1.57)+.43*nt.y);kt.b*=.81,p.add(yt.scale(Ct.set(1.18*wt,wt,wt)).setPosition(N),kt)}}const it=Ot(22652464);for(const et of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[rt,gt]=K(_0,et,-1.402),[ct,at]=K(_0,et+.023,-1.264),wt=.67*$(et);P(rt,-.012,gt,ct,wt,at,.014,.008);for(let kt=0;kt<5;kt++){const Yt=et+T(C,-.17,.16),[qt,Ft]=K(_0,Yt,T(C,-1.325,-1.018)),zt=$(Yt)+T(C,.02,.168);P(ct,wt,at,qt,zt,Ft,.006,.002);for(let bt=0;bt<Math.round(24*A);bt++){const Wt=Math.sqrt(it());g0(u,ct+Wt*(qt-ct),wt+Wt*(zt-wt),at+Wt*(Ft-at),T(it,.18,2.24),bt*2.4,it()*6,T(it,.046,.085),j0(it,2).multiplyScalar(T(it,.91,1.57)))}if(kt===1||kt===4)for(let bt=0;bt<5;bt++)g0(m,qt,zt,Ft,C()*6,bt*2.4,C()*6,T(C,.014,.025),new f0(.75,T(C,.059,.153),.034))}}}const ot=(C,G=b)=>{const B=new Zn(C.map(([ut,Ct,yt])=>{const[it,et]=K(t0,ut,Ct);return new X(it,yt,et)})),V=B.getLength(),N=C.length*3,O=10,$=new $n(B,N,1,O),H=$.getAttribute("position"),nt=$.getAttribute("normal"),Q=new X;for(let ut=0;ut<=N;ut++){const Ct=ut/N;B.getPointAt(Ct,Q);const yt=B.getUtoTmapping(Ct,Ct*V)*(C.length-1),it=Math.min(C.length-2,Math.floor(yt)),et=X0.lerp(C[it][3],C[it+1][3],yt-it);for(let rt=0;rt<=O;rt++){const gt=ut*(O+1)+rt,ct=et*(1+.075*Math.sin(6*Math.PI*rt/O+3*Ct));H.setXYZ(gt,Q.x+ct*nt.getX(gt),Q.y+ct*nt.getY(gt),Q.z+ct*nt.getZ(gt))}}return G.push($),B},mt=[],Et=C=>ot(C.map(([G,B,V,N])=>{const[O,$]=d0(t0,m0+G,Y0+B);return[O,$,V,N]}),mt);Et([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const xt=[],At=(C,G,B,V)=>{const N=new To(1,1),O=N.getAttribute("position");for(let $=0;$<O.count;$++){const H=O.getX($),nt=O.getZ($),Q=O.getY($),ut=V*(1+.08*Math.sin(5*H+3*nt+12*C)+.06*Math.cos(6*nt-4*Q));O.setXYZ($,m0+C+H*ut,B+Q*ut*1.25,Y0+G+nt*ut)}xt.push(N),g.push(N)};At(.013,.014,1.83,.175);const Mt=Ot(23422540);for(let C=0;C<7;C++){const G=C*2.4,B=Math.sin(G),V=Math.cos(G);C<3&&Et([[0,.006,.228,.028],[B*.075,V*.075,.119,.026],[B*.125,V*.125,.067,.009]]);const N=T(Mt,1.42,1.68);Et([[.014,.01,1.01+C*.018,.033],[B*.148,V*.148,1.18+C*.024,.021],[B*.32,V*.32,N,.008]]),At(B*.302,V*.302,N+.106,.127+.01*Math.cos(3*G))}const Dt=new To(1,5).getAttribute("position");for(let C=0;C<Dt.count;C++){const G=Dt.getX(C),B=Dt.getY(C),V=Dt.getZ(C),N=.475+.024*Math.sin(10*G+4*V)+.017*Math.cos(13*V-7*B)+.03*B;Dt.setXYZ(C,m0+G*N,1.71+B*N*.91,Y0+V*N)}const Rt=new Oo,Lt=new X,n0=new X,$t=Math.min(1,Math.sqrt(.5/A)),J=new X,dt=new X;for(let C=0;C<Math.round(650*A);C++){const G=3*Math.floor(Mt()*Dt.count/3);J.fromBufferAttribute(Dt,G).lerp(dt.fromBufferAttribute(Dt,G+1),Mt()),J.lerp(dt.fromBufferAttribute(Dt,G+2),1-Math.sqrt(Mt()));const B=Math.atan2(J.x-m0,J.z-Y0),V=Math.acos(X0.clamp((J.y-1.71)/.48,-1,1)),N=J.clone().add(new X(J.x-m0,J.y-1.71,J.z-Y0).normalize().multiplyScalar(T(Mt,.044,.103)));let O=1/0;for(const $ of xt){const H=$.getAttribute("position");for(let nt=0;nt<H.count;nt+=3){Rt.setFromAttributeAndIndices(H,nt,nt+1,nt+2).closestPointToPoint(N,Lt);const Q=Lt.distanceToSquared(N);Q<O&&(O=Q,n0.copy(Lt))}}N.sub(n0).clampLength(0,.142).add(n0),P(n0.x,n0.y,n0.z,N.x,N.y,N.z,.0035,.0016,mt);for(let $=0;$<4;$++){dt.lerpVectors(n0,N,($+1)/4);const H=j0(Mt,2).multiplyScalar(T(Mt,.61,1.44));H.r*=1.38,g0(u,dt.x,dt.y,dt.z,V*.4+T(Mt,-1.02,1.02),B+T(Mt,-1.1,1.1),Mt()*6.28,T(Mt,.056,.091)*$t,H)}}const ft=Ot(2538);for(let C=0;C<22;C++){const G=2.45-C*.228,[B,V]=K(t0,-2.49+.01*G,G),N=T(ft,.275,.33);P(B,0,V,B,N,V,.022,.012,b),L(B,N,V,.166,91,1,p,.061,void 0,ft);const[O,$]=K(t0,-3.18+.01*G,G);P(O,0,$,O,.145,$,.014,.007,b),L(O,T(ft,.135,.235),$,.17,48,1,u,.081,void 0,ft)}const _t=Ot(22032),[Kt,x0]=K(t0,-2.96,.36);for(let C=0;C<8;C++){const G=T(_t,-3.05,-2.82),B=.045+C*.084,[V,N]=K(t0,G,B),O=T(_t,.68,.85)-.28*Math.abs(B-.38);P(Kt,0,x0,V,O,N,.017,.006,b);for(let $=0;$<3;$++){const H=.33+$*.23,[nt,Q]=K(t0,G+T(_t,-.055,.078),B+T(_t,-.045,.045)),ut=O*H+.105;P(Kt+(V-Kt)*H,O*H,x0+(N-x0)*H,nt,ut,Q,.006,.002,b),L(nt,ut,Q,T(_t,.112,.156),52,$===2?2:1,u,.084,void 0,ft)}}{((V,N,O,$,H)=>{for(let nt=0;nt<H*A;nt++){const Q=M()*N,Ct=(M()<.5?-1:1)*(O-.03-Math.pow(M(),3)*.4),yt=V.ox+V.ax*Q+V.cx*Ct,it=V.oz+V.az*Q+V.cz*Ct;M()<.62?g0(v,yt,$+.006,it,-Math.PI/2+T(M,-.45,.45),M()*6.3,T(M,-.3,.3),T(M,.04,.065),ts(M).multiplyScalar(T(M,.85,1.25))):g0(w,yt,$+.012,it,-Math.PI/2+T(M,-.6,.6),M()*6.3,T(M,-.6,.6),T(M,.07,.11),new f0(T(M,.42,.58),T(M,.28,.38),T(M,.1,.16)))}})(Ie,so,de,$0,64);const G=Ot(60613);((V,N,O,$,H,nt)=>{for(let Q=0;Q<nt;Q++){const ut=T(G,N,O),yt=(Q%2===0?-1:1)*($-T(G,.28,.8)),it=Math.round(T(G,7,15));for(let et=0;et<it;et++){const rt=Math.pow(G(),.7)*T(G,.16,.32),gt=G()*Math.PI*2,ct=ut+Math.cos(gt)*rt*1.6,at=Math.max(-$+.22,Math.min($-.22,yt+Math.sin(gt)*rt)),wt=V.ox+V.ax*ct+V.cx*at,kt=V.oz+V.az*ct+V.cz*at;if(G()<.72)g0(v,wt,H+.006+et*4e-4,kt,-Math.PI/2+T(G,-.3,.3),G()*6.3,T(G,-.25,.25),T(G,.075,.11),ts(G).multiplyScalar(T(G,1,1.3)));else{const qt=G()<.5?new f0(T(G,.5,.62),T(G,.33,.42),T(G,.1,.15)):new f0(T(G,.32,.42),T(G,.2,.26),T(G,.08,.12));g0(w,wt,H+.02,kt,-Math.PI/2+T(G,-.7,.7),G()*6.3,T(G,-.9,.9),T(G,.11,.16),qt)}}}})(Ie,1,so-.3,de,$0,3)}for(const C of o.climbers){const G=C.q[0]-C.p[0],B=C.q[1]-C.p[1],V=Math.hypot(G,B);if(V<1)continue;const N=G/V,O=B/V,[$,H]=bo(...C.p),nt=$>29&&$<29.6&&H<-1.7&&H>-2.1,Q=$>8&&$<26.1&&Math.abs(H)<2.3||nt?ie():void 0,[ut,Ct]=d0(t0,...C.p),yt=Math.hypot(ut+3.384,Ct-2.459)<.05&&Math.abs(V-17.1)<.05&&Math.abs(C.top-1.95)<.01,[it,et]=d0(_e,...C.p),rt=Math.abs(it-1.205)<.02&&Math.abs(et+1.261)<.02,gt=Math.max(1,Math.floor(V/3.2));for(let ct=0;ct<gt;ct++){if(a()>.8&&C.base===void 0)continue;const at=(ct+.5)*(V/gt)+(C.base===void 0?T(a,-.6,.6):0),wt=C.base===void 0?T(a,1.4,2.6):V,kt=C.p[0]+N*(C.stemAt??at)+C.n[0]*.12,Yt=C.p[1]+O*(C.stemAt??at)+C.n[1]*.12;if(n(kt,Yt,.05))continue;const qt=yt&&ct===0?ie():void 0,Ft=0;P(kt-C.n[0]*.06,Ft,Yt-C.n[1]*.06,kt-C.n[0]*.04,C.top*.7,Yt-C.n[1]*.04,.045,.028);for(let bt=0;bt<2;bt++){const Wt=T(a,-.5,.5);a(),P(kt-C.n[0]*.04,C.top*.45,Yt-C.n[1]*.04,kt+N*Wt-C.n[0]*.03,C.top-T(a,.3,.6),Yt+O*Wt-C.n[1]*.03,.018,.01)}const zt=Math.round(wt*62*A);for(let bt=0;bt<zt;bt++){const Wt=T(a,-.5,.5)*wt,r0=Math.pow(a(),.7),h0=C.top+.2-r0*(C.base===void 0?Math.min(2.4,C.top*.85):C.top-C.base)*(.55+.45*Math.cos(Wt*1.4));if(h0<.25)continue;const T0=.08+T(a,0,.3)*(1-r0*.6)+(h0>C.top-.25?T(a,-.35,.05):0),l0=T(a,.14,.26),R0=a(),p0=Math.round(T(a,14,26)),L0=ts(a);R0<.25&&L0.setRGB(T(a,.42,.55),T(a,.01,.03),T(a,.08,.14));for(let O0=0;O0<p0+14;O0++){const V0=T(a,-1,1)*l0,Q0=T(a,-1,.6)*l0,ae=T(a,-.4,1)*l0,fe=C.p[0]+N*(at+Wt+V0)+C.n[0]*(T0+ae),re=h0+Q0,me=C.p[1]+O*(at+Wt+V0)+C.n[1]*(T0+ae);if(re<.15||n(fe,me,-.05)&&re<2)continue;const Ke=rt&&d0(_e,fe,me)[0]<1.99?Go([u.mats,u.cols,d.mats,d.cols]):void 0;if(O0<p0){const uo=L0.clone().multiplyScalar(T(a,.8,1.15));g0(d,fe,re,me,a()*6,a()*6,a()*6,T(a,.045,.07),uo)}else g0(u,fe,re,me,a()*6,a()*6,a()*6,T(a,.08,.12),j0(a,1));Ke==null||Ke()}}for(const bt of[1.2,2,2.8]){if(C.base!==void 0||bt>C.top-.15||bt<Ft+.3)continue;const Wt=C.p[0]+N*at+C.n[0]*.035,r0=C.p[1]+O*at+C.n[1]*.035;S.obox(Wt,r0,N,O,wt+.4,.008,bt-.004,bt+.004)}qt==null||qt(),I.push({x:kt,z:Yt,kind:"cicada"})}if(yt){const ct=Ot(2203),at=Ot(22033),wt=(kt,Yt,qt=!1)=>{const Ft=ot(kt.map(([zt,bt],Wt)=>{const[r0,h0]=d0(t0,C.p[0]+N*zt+C.n[0]*.094,C.p[1]+O*zt+C.n[1]*.094);return[r0,h0,bt,Yt*.77**Wt]}));for(let zt=1;zt<kt.length;zt++)if(!(kt[zt][1]<.9))for(let bt=0;bt<4;bt++){const Wt=Ft.getPoint((zt-1+(bt+.85)/4)/(kt.length-1)),r0=(bt%2?-1:1)*T(at,.065,.19),h0=T(at,.032,.125),T0=Wt.clone().add(new X(N*r0+C.n[0]*h0,T(at,-.14,.09),O*r0+C.n[1]*h0));P(Wt.x,Wt.y,Wt.z,T0.x,T0.y,T0.z,.004,.0015,b);for(let l0=0;l0<Math.round(17*A);l0++){const{x:R0,y:p0,z:L0}=Wt.clone().lerp(T0,ct());qt&&l0%5===0&&g0(d,R0,p0,L0,ct()*6,ct()*6,ct()*6,.063,ts(ct)),g0(u,R0,p0,L0,T(ct,.2,2.9),ct()*6.28,ct()*6.28,T(ct,.082,.153),j0(ct,1).multiplyScalar(T(ct,.4,.95)))}}};wt([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),wt([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),wt([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),wt([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),wt([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),wt([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),wt([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),wt([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),wt([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),wt([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),wt([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}Q==null||Q()}const q0=(C,G,B,V,N)=>{if(n(C,G,.3))return;const O=Ot(Math.round(C*1009+G*1709)),$=Ot(Math.round(G*1777+C*379)),H=new X(C+T(O,-.14,.14),B*.49,G+T(O,-.14,.14));P(C,0,G,H.x,H.y,H.z,.16,.11);const nt=N?6:5;for(let Q=0;Q<=nt;Q++){const ut=Q*2*Math.PI/nt+T(O,-.25,.25),Ct=Q===nt?0:V*T(O,.36,.52),yt=new X(C+Math.cos(ut)*Ct,B*(Q===nt?.87:T(O,.65,.78)),G+Math.sin(ut)*Ct);P(H.x,H.y,H.z,yt.x,yt.y,yt.z,.084,.043);for(let it=0;it<6;it++){const et=ut+it*2.4,rt=V*T(O,.11,.27),gt=yt.clone().add(new X(rt*Math.cos(et),V*T(O,-.025,.21),rt*Math.sin(et)));P(yt.x,yt.y,yt.z,gt.x,gt.y,gt.z,.034,.012);const ct=V*T(O,.14,.21);R(gt.x,gt.y,gt.z,ct*.82,.84);for(let at=0;at<18;at++){const wt=at*2.4+et,kt=(at+.5)/9-1,Yt=Math.sqrt(1-kt*kt),qt=new X(Math.cos(wt)*Yt,kt*.84,Math.sin(wt)*Yt).multiplyScalar(ct),Ft=gt.clone().addScaledVector(qt,.53),zt=gt.clone().add(qt);P(gt.x,gt.y,gt.z,zt.x,zt.y,zt.z,.011,.004);for(let bt=0;bt<Math.ceil(6+6*A);bt++){const Wt=zt.clone().lerp(Ft,$()*.42);g0(u,Wt.x,Wt.y,Wt.z,T($,.55,2.25),Math.PI/2-wt+T($,-1.35,1.35),T($,-.75,.75),T($,.1,.18),j0($,it%3===0?2:0))}}}}D.push({x:C,z:G,r:.3}),I.push({x:C,z:G,kind:"cicada"})},I0=(C,G,B)=>{const V=C+T(a,-.4,.4),N=G+T(a,-.4,.4);P(C,0,G,V,B,N,.26,.2,k),P(V,B-.6,N,V,B+.15,N,.3,.34,k);const O=26;for(let $=0;$<O;$++){const H=$%3===0,nt=H?T(a,.35,.75):T(a,-.45,.1),Q=$*2.399+a()*.25;g0(f,V,B+(H?.12:0),N,nt,Q,T(a,-.15,.15),(H?.75:1)*T(a,.9,1.15),j0(a,2))}D.push({x:C,z:G,r:.35})},It=(C,G,B)=>{P(C,0,G,C,B*.3,G,.12,.1);const V=new mo(.06,.5,B-.7,10,6),N=V.getAttribute("position");for(let $=0;$<N.count;$++){const H=N.getY($)/(B-.7)+.5,nt=Math.sin(Math.min(1,(1-H)*1.25)*Math.PI*.5)*.5+.04,Q=Math.atan2(N.getZ($),N.getX($)),ut=nt*(.9+.15*Math.sin(Q*5+H*9));N.setXYZ($,Math.cos(Q)*ut,N.getY($),Math.sin(Q)*ut)}V.computeVertexNormals(),V.translate(C,.7+(B-.7)/2,G),g.push(V);const O=Math.round(1700*A);for(let $=0;$<O;$++){const H=a(),nt=.6+H*(B-.6),Q=.55*Math.sin(Math.min(1,(1-H)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,ut=a()*Math.PI*2;g0(p,C+Math.cos(ut)*Q,nt,G+Math.sin(ut)*Q,T(a,-1.2,0),ut+Math.PI/2,T(a,-.5,.5),T(a,.13,.18),j0(a,1))}},[jt,e0]=K(t0,-2.93,-.24);if(!n(jt,e0,.3)){const C=Ot(22031);ot([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),ot([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const G=Ot(22034);for(const B of[-1,1]){const V=B<0?-.88:.36,N=B<0?2.24:2.56;for(let O=0;O<5;O++){const $=T(C,-3.05,-2.42),H=B*(.32+O*.29),nt=T(C,2.71,3.16),Q=ot([[-2.86,V,N,.033],[($-2.86)/2,V*.45+H*.55,N+(nt-N)*.37,.021],[$,H,nt,.008]]),[ut,Ct]=K(t0,$,H);L(ut,nt,Ct,T(C,.26,.41),162,1,u,.155,void 0,G);const yt=Q.getPoint(.64),[it,et]=K(t0,$+.115,H+B*.09),rt=Math.max(2.45,nt-.28);P(yt.x,yt.y,yt.z,it,rt,et,.014,.003,b),L(it,rt,et,T(C,.124,.195),59,1,u,.14,void 0,G)}}}q0(-149.3,37,4.6,2.6,!0),q0(-147.2,42.8,4.2,2.4,!0),q0(-168.46,11.7,6,3.4,!1),q0(-163,15.9,5.2,3,!1),q0(-175.35,7,4.4,3,!0),q0(-158.37,62.56,4,2.2,!0),q0(-139,47,5,3,!1),q0(-166.5,79.7,4.2,2.4,!0);const Xt=ie();I0(-188.4,75.6,9),Xt();for(const[C,G,B]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])I0(C,G,B);for(const[C,G,B]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])It(C,G,B);const Ut=(C,G,B)=>{for(let N=0;N<34;N++){const O=N/34,$=.15+O*1.15,H=new f0(T(a,.1,.14),T(a,.2,.25),T(a,.15,.19));g0(l,C,.04,G,-$,N*2.399+a()*.2,0,B*(1.05-O*.45)*T(a,.9,1.1),H)}D.push({x:C,z:G,r:.35*B+.2})},c0=(C,G,B=1)=>{for(let V=0;V<12;V++){const N=a()*6.3,O=T(a,.1,.6);P(C,0,G,C+Math.sin(N)*Math.sin(O)*.5*B,Math.cos(O)*.5*B,G+Math.cos(N)*Math.sin(O)*.5*B,.012*B,.01*B),g0(l,C+Math.sin(N)*Math.sin(O)*.5*B,Math.cos(O)*.5*B,G+Math.cos(N)*Math.sin(O)*.5*B,-O-.2,N,T(a,-.3,.3),T(a,.5,.75)*B,j0(a,0))}for(let V=0;V<4;V++){const N=C+T(a,-.25,.25),O=T(a,.85,1.1)*B,$=G+T(a,-.25,.25);P(C,0,G,N,O,$,.009*B,.005*B),g0(m,N,O,$,0,a()*6,1.4,.06,new f0(.8,.28,.03))}D.push({x:C,z:G,r:.4})};I0(-169.9,11.6,5.4),I0(-169.7,28.4,4.3),c0(-178.87,26.5,2.4),c0(-178.15,26.19,2.1),c0(-172.2,28.4),Ut(-178,28.1,.75),Ut(-183.1,12.5,.9),Ut(-169.4,12.2,.7);const i0=(C,G,B,V,N,O,$=0,H=0)=>{const nt=Math.hypot(B-C,V-G),Q=(B-C)/nt,ut=(V-G)/nt,Ct=new Ro(nt-$,N-.08,O-.1);if(H>0){const it=Ct.getAttribute("position");for(let et=0;et<it.count;et++)it.getX(et)<0&&it.setX(et,it.getX(et)+H)}Ct.rotateY(-Math.atan2(ut,Q)),Ct.translate((C+B-$*Q)/2,(N-.08)/2,(G+V-$*ut)/2),g.push(Ct);const yt=Math.round(nt*O*260*A);for(let it=0;it<yt;it++){const et=T(a,0,nt-$),rt=a();let gt=T(a,-.5,.5)*O,ct=T(a,.05,N);rt<.4?ct=N+T(a,-.04,.02):gt=(rt<.7?-.5:.5)*O+T(a,-.03,.03);const at=et<H?Go([p.mats,p.cols]):void 0;g0(p,C+Q*et-ut*gt,ct,G+ut*et+Q*gt,T(a,-1.5,1.5),a()*6.3,T(a,-1,1),.07*T(a,.8,1.2),j0(a,1)),at==null||at()}for(let it=.3;it<nt-$;it+=.6)D.push({x:C+Q*it,z:G+ut*it,r:O*.5+.05})};for(const[C,G,B]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const V=C<=.2?ie(!0):void 0,N=C===3.1?4.75-C:0;i0(...K(_0,C,1.23),...K(_0,G,1.23),B,.59,0,N);for(let O=C+.28;O<G;O+=.47){const[$,H]=K(_0,O,1.11),nt=O<C+N?ie(!0):void 0;L($,B-.1,H,.24,95,0,u,.072,{col:()=>new f0(.36,.45,.84),frac:.24,sc:m,size:.043}),nt==null||nt()}V==null||V()}{const C=Ot(22862540),G=new Ro(2,2,2,27,9,6).toNonIndexed(),B=G.getAttribute("position");for(let kt=0;kt<B.count;kt++){const Yt=B.getX(kt),qt=B.getY(kt),Ft=B.getZ(kt),zt=X0.smoothstep(qt,.35,1),bt=1-X0.smoothstep(Yt,-1,-.74),Wt=1.63+1.49*Yt+bt*(.093*Ft*Ft+.06*zt),r0=X0.smoothstep(Wt,2.02,3.1),h0=1.29-.15*bt+.044*Math.sin(Wt*5+Ft)+.024*Math.cos(13*Wt-Ft)-.047*Ft*Ft,T0=X0.lerp(h0,1.46,r0),l0=qt===-1?-.01:.24+(T0-.24)*(.5+.5*qt),R0=X0.clamp(.235+.2*Wt,.425,.835),p0=1-X0.smoothstep(l0-R0,.03,.35),L0=1.284+Ft*(.235-.042*zt-.046*bt)+.013*Math.sin(9*Wt+qt),O0=X0.lerp(L0,1.23+.245*Ft,r0),V0=X0.lerp(O0,.984+.009*Math.sin(13*Wt),p0*Math.max(0,-Ft)),[Q0,ae]=K(_0,Wt,V0);B.setXYZ(kt,Q0,l0,ae)}G.computeVertexNormals(),g.push(G);const V=new X,N=new X,O=new X,$=new X,H=new X,nt=new X,Q=new X,ut=new Ve,Ct=new X,yt=new X,it=Ot(25402286),et=Ot(22862541),rt=new Oo(V,N,O);for(let kt=0;kt<B.count;kt+=3){V.fromBufferAttribute(B,kt),N.fromBufferAttribute(B,kt+1),O.fromBufferAttribute(B,kt+2),rt.getNormal($);const Yt=-$.x*_0.cx-$.z*_0.cz,qt=-$.x*_0.ax-$.z*_0.az,Ft=Math.max(.08,Yt,qt*1.52,$.y*.55),zt=Math.floor(685*Math.sqrt(A)*rt.getArea()*Ft+C());for(let bt=0;bt<zt;bt++){Q.lerpVectors(V,N,C()).lerp(O,1-Math.sqrt(C()));const[Wt,r0]=d0(_0,Q.x,Q.z);if(Q.y<Math.min(.87,Math.max(.45,.26+.2*Wt)))continue;nt.set(0,1,0),Math.abs($.y)>.94&&nt.set(1,0,0),nt.cross($).normalize().applyAxisAngle($,it()*Math.PI);const h0=X0.smoothstep(Q.y,.58,1.37),T0=X0.smoothstep(Wt,2.16,3.1),l0=X0.smoothstep(Wt,.31,2.95)*(.36+.64*h0),R0=j0(it,it()<.26+.55*l0?2:1).multiplyScalar((T(it,.86,1.51)+.28*h0)*(1+.19*l0));R0.r*=1+.28*h0+.21*l0,R0.b*=1-.14*h0-.17*l0;for(const p0 of[-1,1]){H.copy(nt).multiplyScalar(p0).addScaledVector($,T(it,.27,.83)),H.y+=T(it,-.21,.16)+.25*h0,H.normalize(),Ct.crossVectors(H,$).normalize().applyAxisAngle(H,T(it,-.62,.62)),ut.makeBasis(Ct,H,yt.crossVectors(Ct,H));const L0=.89*(r0-.921);ut.scale(yt.setScalar(Math.min(L0,T(it,.049-.01*T0,.09-.025*T0)))).setPosition(Q),p.add(ut,R0.clone().multiplyScalar(T(it,.79,1.18)))}if(Q.y>1.01&&r0<1.26&&et()<.031){const p0=new f0(.35,.48,.91).multiplyScalar(T(et,.81,1.13));for(let L0=0;L0<4;L0++)g0(m,Q.x,Q.y,Q.z,et()*6,L0*2.4,et()*6,T(et,.024,.043),p0)}}}const gt=new Ro(2,2,2,20,9,5).toNonIndexed(),ct=gt.getAttribute("position");for(let kt=0;kt<ct.count;kt++){const Yt=ct.getX(kt),qt=ct.getY(kt),Ft=ct.getZ(kt),zt=4.033+.941*Yt,bt=X0.smoothstep(zt,3.1,3.44),Wt=X0.smoothstep(zt,3.77,4.38),r0=Wt*Math.sin(Math.PI*X0.clamp((zt-3.77)/1.31,0,1)),h0=Ft*Ft*X0.smoothstep(qt,.48,1),l0=.588+(1.46+bt*(.029+.019*Math.sin(zt*9+Ft)-.043*h0)+r0*(.21-.109*h0+.016*Math.cos(21*zt))-.588)*(.5+.5*qt),R0=X0.smoothstep(l0,.845,1.22),L0=1.23+(.245+bt*(.009*Math.sin(zt*11+qt)-.046*h0)+r0*(.02-.08*qt*qt))*Ft+bt*(.042-.018*Wt)*(1-R0),[O0,V0]=K(_0,zt,L0);ct.setXYZ(kt,O0,l0,V0)}gt.computeVertexNormals(),g.push(gt);const at=Ot(22862544),wt=Ot(22862555);for(let kt=0;kt<ct.count;kt+=3){rt.setFromAttributeAndIndices(ct,kt,kt+1,kt+2),rt.getNormal($);const Yt=-$.x*_0.cx-$.z*_0.cz,qt=Math.max(0,Yt,$.y*.36),Ft=Math.floor(1990*Math.sqrt(A)*rt.getArea()*qt+at());for(let zt=0;zt<Ft;zt++){Q.lerpVectors(V,N,at()).lerp(O,1-Math.sqrt(at()));const[bt,Wt]=d0(_0,Q.x,Q.z);if(Q.y<.865)continue;const r0=X0.smoothstep(bt,3.82,4.49),h0=T(at,.042,.067)+r0*T(at,.009,.032),T0=Math.min(h0,.88*(5.02-bt),.88*(Wt-.922));if(T0<.029)continue;nt.set(0,1,0),Math.abs($.y)>.94&&nt.set(1,0,0),nt.cross($).normalize().applyAxisAngle($,at()*6.28),H.copy(nt).addScaledVector($,T(at,.36,1.12)),H.y+=T(at,-.17,.56),H.normalize(),Ct.crossVectors(H,$).normalize().applyAxisAngle(H,T(at,-.58,.58)),ut.makeBasis(Ct,H,yt.crossVectors(Ct,H)),ut.scale(yt.setScalar(T0)).setPosition(Q);const l0=X0.smoothstep(Q.y,.86,1.45),R0=X0.smoothstep(bt+.055*Math.sin(18*Q.y),4.13,4.97),p0=j0(at,at()<.81-.19*r0?2:0);p0.r*=1.31+.19*l0-.09*r0,p0.b*=.78-.09*l0+.12*r0,p0.multiplyScalar((T(at,.94,1.82)+l0*.42)*(.8+.2*l0)*(1-.35*R0)),p.add(ut,p0),Yt>.55&&wt()<r0*(.13+.32*R0)*l0&&(H.applyAxisAngle($,T(wt,1.45,3.17)),Ct.crossVectors(H,$).normalize(),ut.makeBasis(Ct,H,yt.crossVectors(Ct,H)),ut.scale(yt.setScalar(T0*T(wt,.72,.98))).setPosition(Q),p.add(ut,p0.multiplyScalar(T(wt,1.15,1.45))))}}}for(const C of[-1,1]){const G=K(Ge,-.3,C*1.6),B=K(Ge,-3.7,C*1.6);i0(...G,...B,C>0?1.1:.74,.68)}i0(N0.x0+.6,N0.z1-.55,N0.x1-2.2,N0.z1-.55,.85,.7),i0(N0.x0+.5,N0.z0+.8,N0.x0+.5,N0.z1-2.6,.95,.7),i0(N0.x0+1.2,N0.z0+.5,N0.x1-3,N0.z0+.5,.8,.6);{const C=Math.round(9e3*A);for(let G=0;G<C;G++){const B=T(a,N0.x0+.9,N0.x1-.3),V=T(a,N0.z0+.9,N0.z1-1);if(k1(B,V))continue;const N=new f0(T(a,.05,.1),T(a,.12,.2),T(a,.025,.045));g0(i,B,0,V,T(a,-.35,.35),a()*6.3,T(a,-.3,.3),T(a,.06,.11),N)}}for(const C of rr.trees.slice(1)){const[G,B]=C.point;P(G,0,B,G,C.trunk+.54,B,.065,.04),L(G,C.trunk+C.crownHeight/2,B,C.crown/2,960,1,u,.076),D.push({x:G,z:B,r:.15})}for(const C of ws.cypresses)It(C.at[0],C.at[1],C.height);for(const C of As.planters){const G=C.id===ws.lamp.bed?ie(!0):void 0,B=(C.o[0]+C.o[1])/2;i0(...K(_e,C.s[0],B),...K(_e,C.s[1],B),C.planting.height,.34);for(let V=C.s[0]+.2;V<C.s[1];V+=.37){const[N,O]=K(_e,V,B),$=C.id==="elena-south-east-bed-mouth"&&V<1.8,H=T(A0,1.14,1.38);L(N,$?H-.075:H,O,$?.159:.245,126,0,u,.068,{col:()=>new f0(.85,.15,.025),frac:.12,sc:m,size:.044})}G==null||G()}{const C=Ot(23302358),G=Ot(23302367),B=new Ro(2,2,2,32,10,4).toNonIndexed(),V=B.getAttribute("position");for(let zt=0;zt<V.count;zt++){const bt=V.getX(zt),Wt=V.getY(zt),r0=V.getZ(zt),h0=1-X0.smoothstep(bt,-1,-.72),T0=X0.smoothstep(Wt,.38,1),l0=3.51+1.64*bt+h0*.07*r0*r0-.035*(1-h0)*T0,p0=.097+(1.28-.94*h0+.042*Math.cos(6*l0+r0)+.026*Math.sin(15*l0)-.042*r0*r0-.097)*(.5+.5*Wt),L0=X0.smoothstep(p0,.16,.39),O0=.012*Math.sin(11*l0+5*Wt),V0=-1.125+.072*r0+L0*(.041-.014*T0+O0+r0*(.047-.021*T0-.021*h0)),[Q0,ae]=K(_e,l0,V0);V.setXYZ(zt,Q0,p0,ae)}B.computeVertexNormals(),g.push(B);const N=new Oo,O=new X,$=new X;for(let zt=0;zt<V.count;zt+=3){N.setFromAttributeAndIndices(V,zt,zt+1,zt+2),N.getNormal(O);const bt=O.x*_e.cx+O.z*_e.cz,Wt=Math.max(bt,Math.abs(O.x*_e.ax+O.z*_e.az),O.y,0),r0=Math.floor(N.getArea()*Wt*2130*Math.sqrt(A)+C());for(let h0=0;h0<r0;h0++){$.lerpVectors(N.a,N.b,C()).lerp(N.c,1-Math.sqrt(C()));const[,T0]=d0(_e,$.x,$.z),l0=Math.min(T(C,.052,.085),.87*(T0+1.222),.87*($.y-.153));if(l0<.036)continue;const R0=j0(C,C()<.24?2:0).multiplyScalar(T(C,.86,1.53)+.32*$.y);if(g0(p,$.x,$.y,$.z,T(C,.34,2.57),C()*6.28,C()*6.28,l0,R0),$.y>1.13&&bt>.2&&G()<.012)for(let p0=0;p0<4;p0++)g0(m,$.x,$.y,$.z,G()*6,p0*2.4,G()*6,.036,new f0(.87,.081,.018))}}const H=Ot(23302196),nt=ws.lamp,Q=l.geo.getAttribute("position");for(const[zt,bt,Wt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let r0=0;r0<46;r0++){const[h0,T0]=K(_e,zt+T(H,-.036,.036),bt+T(H,-.018,.018)),l0=T(H,.54,1.18)*Wt;dn.set(-T(H,.16,1.08),2.4*r0,T(H,-.3,.3),"YXZ"),Fs.compose(Vn.set(h0,.104,T0),hn.setFromEuler(dn),Ns.setScalar(l0));let R0=!0;for(let p0=0;p0<Q.count;p0++){$.fromBufferAttribute(Q,p0).applyMatrix4(Fs);const[L0,O0]=d0(_e,$.x,$.z),V0=.094*l0*Math.abs(Q.getY(p0));if(O0-V0<-1.239||O0+V0>-.856||Math.hypot(L0-nt.s,O0-nt.o)<.096+V0||$.y-V0<.168&&(L0-V0<.982||O0-V0<-1.218||O0+V0>-1.032)){R0=!1;break}}R0&&l.add(Fs,j0(H,2).multiplyScalar(T(H,.71,1.85)))}const ut=Ot(2265067);for(let zt=0;zt<24;zt++){const[bt,Wt]=K(_e,1.143+T(ut,-.012,.012),-1.541+T(ut,-.012,.012)),r0=T(ut,.19,1.03);g0(l,bt,-.001,Wt,-r0,.55+T(ut,-.23,.305),T(ut,-.09,.09),T(ut,.073,.114)+.033*r0,j0(ut,2).multiplyScalar(T(ut,.82,1.68)))}const Ct=(zt,bt,Wt)=>{const[r0,h0]=K(_e,zt,bt);return new X(r0,Wt,h0)},yt=Ot(22872330),it=new X,et=(zt,bt,Wt,r0)=>P(zt.x,zt.y,zt.z,bt.x,bt.y,bt.z,Wt,r0),rt=[1.848,-1.073,1.288];let gt=Ct(1.88,-1.146,.096);for(const[zt,bt,Wt,r0]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...rt,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const h0=Ct(zt,bt,Wt);et(gt,h0,.015,.011),gt=h0;for(let T0=0;T0<4;T0++){const l0=zt-r0*(1-.45*T0),R0=T0===0?-.963:T(yt,-1.09,-.976),p0=Ct(l0,R0,Wt+T(yt,-.075,.156));et(h0,p0,.007,.003);for(let L0=0;L0<Math.round(48*A);L0++)it.lerpVectors(h0,p0,yt()),g0(u,it.x,it.y,it.z,yt()*3,2.4*L0,yt()*6,T(yt,.038,.081),j0(yt).multiplyScalar(T(yt,.92,1.64)));if(T0===0&&(Wt<.4||Wt>1.2))for(let L0=0;L0<9;L0++)it.lerpVectors(h0,p0,T(yt,.7,1)),g0(m,it.x,it.y,it.z,2.4*L0,yt()*6,yt()*6,T(yt,.023,.043),new f0(.92,T(yt,.035,.14),.012))}}const ct=Ot(22872358),at=(zt,bt,Wt,r0=1)=>{const h0=new X,T0=new X,l0=new X,R0=new X,p0=new X,L0=new Ve;let O0=ct()*Math.PI;for(const[V0,Q0,ae]of bt){const fe=Ct(V0,Q0,ae);et(zt,fe,Wt,.76*Wt),Wt*=.76,h0.subVectors(fe,zt).normalize();const re=.011/(A*zt.distanceTo(fe));for(let me=re*ct();me<1;me+=re*T(ct,.49,1.69)){it.lerpVectors(zt,fe,me),O0+=T(ct,.88,2.18),T0.set(0,1,0),Math.abs(h0.y)>.93&&T0.set(1,0,0),T0.cross(h0).normalize().applyAxisAngle(h0,O0);const Ke=r0*T(ct,.039,.067)*(.83+Math.min(.25,55*Wt));for(const uo of[-1,1]){l0.copy(T0).multiplyScalar(uo).applyAxisAngle(h0,T(ct,-.35,.35)),l0.addScaledVector(h0,T(ct,.16,.85)),l0.y+=T(ct,-.24,.42),l0.normalize(),R0.crossVectors(l0,h0).normalize().applyAxisAngle(l0,T(ct,-.89,.89)),L0.makeBasis(R0,l0,p0.crossVectors(R0,l0)),L0.scale(p0.setScalar(Ke*T(ct,.72,1.07))).setPosition(it);const Yo=j0(ct,ct()<.3?2:0).multiplyScalar(T(ct,.79,1.53));u.add(L0,Yo)}}zt=fe}return zt},wt=at(Ct(...rt),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),kt=at(wt,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),Yt=at(wt,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);at(kt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),at(kt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const qt=at(Ct(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),Ft=at(qt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);at(qt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),at(qt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),at(Ft,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),at(Ft,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),at(Ft,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),at(Yt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),at(Yt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const C of Ra){const[G,B,V,N]=C;for(let O=0;O<3800*A;O++){const $=a(),H=a(),nt=rt=>(1-H)*(G[rt]+(B[rt]-G[rt])*$)+H*(N[rt]+(V[rt]-N[rt])*$),Q=nt(0),ut=nt(1),Ct=T(a,-.38,.38),yt=a()*6.28,it=T(a,.035,.076),et=j0(a,2);Math.hypot(Q+154.68,ut-61.42)<.445||g0(i,Q,.098,ut,Ct,yt,0,it,et)}}{const C=Ot(23422539);for(let G=0;G<3;G++){const B=G*2.4;for(let V=0;V<5;V++){const N=B+T(C,-.35,.39),O=.094+.016*V+T(C,-.007,.007),$=new To(1,0);$.scale(T(C,.013,.027),T(C,.007,.014),T(C,.021,.043)),$.rotateY(N+T(C,-.82,.82)),$.translate(m0+O*Math.sin(N),.095,Y0+O*Math.cos(N)),x.push($)}}for(let G=0;G<37;G++){const B=C()*Math.PI*2,V=T(C,.137,.257),N=m0+V*Math.sin(B),O=Y0+V*Math.cos(B),$=C()<.39,H=Math.floor(T(C,3,8));for(let nt=0;nt<H;nt++){const Q=$?new f0(.29,.19,.058):j0(C,2),ut=T(C,.022,.047);dn.set(T(C,.43,1.26),B+nt*2.4,T(C,-.21,.21),"YXZ"),Vn.set(N+T(C,-.009,.009),.097,O+T(C,-.009,.009)),Ns.set(ut*T(C,1.55,2.65),ut,ut),i.add(Fs.compose(Vn,hn.setFromEuler(dn),Ns),Q.multiplyScalar(T(C,.61,1.32)))}}}for(const C of[-1,1]){const[G,B]=K(be,-1.55,C*1.34);for(let O=0;O<24;O++)g0(h,G,$0+.08,B,-T(A0,.14,.83),O*2.4,0,T(A0,.65,1.42),j0(A0,0));const[V,N]=K(be,fo-1.65,C*.83);S.obox(V,N,1,0,.013,.013,2.82,3.46),L(V,2.78,N,.36,325,1,u,.075);for(let O=0;O<6;O++){const $=O*2.39;for(let H=0;H<11;H++)g0(u,V+Math.cos($)*.22,2.73-H*.05,N+Math.sin($)*.22,2.1,$+H,0,.135,j0(A0,0))}}I0(-122.57,81.95,7.1),q0(-138.07,82.45,4.3,2.2,!0),q0(-142.07,86.45,5.7,3.4,!1),q0(-139.07,98.45,5.5,2.6,!1);for(const[C,G]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])c0(C,G,2.6);i0(-138.64,90.42,-134.84,98.71,1.44,.8);for(let C=0;C<32;C++){const G=C/32,B=-138.39+G*3.68,V=90.36+G*8.22;L(B,T(A0,1.27,1.48),V,T(A0,.21,.32),90,1,u,.085,{col:()=>new f0(.71,.024,.04),frac:.085,sc:m,size:.057})}i0(-134.96,98.59,-136.61,99.59,1.42,.66);for(let C=0;C<9;C++)L(-134.95-C*.2,1.37,98.66+C*.12,.235,80,1,u,.08,{col:()=>new f0(.71,.024,.04),frac:.09,sc:m,size:.055});i0(-135.95,83.3,-125,82.1,1.15,.65),i0(-124.9,82.1,-118.3,83.5,1.14,.69),i0(-118.2,86.22,-117.1,93.57,1.04,.85),i0(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[C,G]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])c0(C,G,2.38);q0(-112.4,84.9,5.7,3.3,!1),I0(-111.8,89.3,8.7),It(-115.2,86.8,5.4);const s0=Ot(23612202);for(const C of[-1,1]){const G=($,H,nt)=>{const[Q,ut]=K(t0,Ne.a0+$,C*H);return[Q,Qt+nt,ut]},B=G(.58,1.18,0),V=G(.26,1.09,1.19),N=G(.205,.99,2.28);P(...B,...V,.031,.019),P(...V,...N,.019,.013);const O=C>0?6:3;for(let $=0;$<O;$++){const H=.24+.77*$/(O-1),nt=C>0&&($===2||$===4||$===5),Q=G(.095,H+.08,2.47+s0()*.055),ut=G(-.21,H,nt?2.74+s0()*.26:2.45+s0()*.12);P(...N,...Q,.01,.007),P(...Q,...ut,.007,.004);const Ct=G(-.25,H-.08,ut[1]-Qt-.16);P(...ut,...Ct,.004,.002);for(const[yt,it]of[[Q,ut],[ut,Ct]])for(let et=0;et<29*A;et++){const rt=s0(),gt=yt[0]+rt*(it[0]-yt[0]),ct=yt[1]+rt*(it[1]-yt[1]),at=yt[2]+rt*(it[2]-yt[2]);g0(u,gt,ct,at,s0()*3,et*2.4,s0()*6,T(s0,.064,.125),j0(s0,1).multiplyScalar(T(s0,.78,1.68))),nt&&et%4===0&&g0(d,gt,ct,at,s0()*6,s0()*6,s0()*6,.078,ts(s0))}}}const k0=Ot(2361),b0=(C,G,B=.065)=>{const[V,N]=K(t0,Ne.a1-B,C);return[V,Qt+G,N]},P0=b0(-.74,.65),v0=b0(-.49,1.06);P(...b0(-1.09,0,.2),...P0,.026,.018),P(...P0,...v0,.018,.012);for(const C of[-.96,-.69,-.38,-.16,.31,.72,.94]){const G=b0(C*.78-.13,T(k0,1.43,1.89)),B=b0(C,T(k0,1.94,2.24),.1);P(...v0,...G,.008,.005),P(...G,...B,.005,.002);for(let V=0;V<42*A;V++){const N=k0(),O=G[0]+N*(B[0]-G[0]),$=G[1]+N*(B[1]-G[1]),H=G[2]+N*(B[2]-G[2]);g0(u,O,$,H,k0()*3,V*2.4,k0()*6,T(k0,.055,.098),j0(k0,1))}}const B0=(C,G,B,V,N,O,$)=>{const H=G<0||C<0,nt=H?.138:.385,Q=Ot($),ut=new To(1,3),Ct=ut.getAttribute("position"),yt=gt=>Math.sign(gt)*Math.pow(Math.abs(gt),H?.47:.86),it=nt+N*.42;for(let gt=0;gt<Ct.count;gt++){const ct=Ct.getX(gt),at=Ct.getY(gt),wt=Ct.getZ(gt),kt=Math.sin(8*ct+4*at+12*wt+$),Yt=G+V*yt(wt),[qt,Ft]=K(Jt,-C+B*yt(ct)+.0101*Yt,Yt);Ct.setXYZ(gt,qt,it+N*yt(at)*(.58+.045*kt),Ft)}ut.computeVertexNormals(),g.push(ut);const et=new X,rt=new X;for(let gt=0;gt<O*A;gt++){const ct=3*Math.floor(Q()*Ct.count/3);if(et.fromBufferAttribute(Ct,ct).lerp(rt.fromBufferAttribute(Ct,ct+1),Q()),et.lerp(rt.fromBufferAttribute(Ct,ct+2),1-Math.sqrt(Q())),et.y<(H?.198:nt+.004))continue;const at=X0.smoothstep(et.y,it,nt+N),wt=j0(Q,1).multiplyScalar(T(Q,.65,1.28)+.46*at);H||wt.multiplyScalar(.68),wt.r*=1.18+.3*at,g0(p,et.x,et.y,et.z,T(Q,.25,1.82),gt*2.4,Q()*6.28,T(Q,.036,H?.063:.074),wt)}};B0(1.128,-1.347,.162,.382,.235,2950,28001),B0(1.38,-1.128,.205,.161,.224,1820,28002),B0(1.17,1.27,.16,.22,.13,400,29671),B0(1.46,1.55,.21,.18,.16,460,29672),B0(1.23,1.91,.19,.22,.19,510,29673);for(const[C,[G,B,V,N]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())B0(-1.15,G,V,B,N,610,21970+C);const xe=Ot(2197),Pe=Ot(2799),ze=[],M0=(C,G,B)=>{const[V,N]=K(Jt,C+.0101*G,G);return new X(V,B,N)},H0=(C,G,B)=>{P(C.x,C.y,C.z,G.x,G.y,G.z,B?.005:.009,.002,B?z:ze);const V=new X,N=Math.round((B?16:24)*A);for(let O=0;O<N;O++){V.lerpVectors(C,G,.09+.91*(O+1)/N);const $=B?T(Pe,.22,1.44):T(Pe,1.32,2.68),H=B?T(Pe,.031,.068):T(Pe,.075,.148),nt=j0(Pe,1).multiplyScalar(T(Pe,.54,1.26));B?nt.multiply(new f0(1.74,1.11,1.44)):nt.multiply(new f0(1.48,1.23,1.06)),g0(B?p:u,V.x,V.y,V.z,$,2.4*O,Pe()*6.28,H,nt)}};for(let C=0;C<28;C++){const G=-1.53+C*.112,B=M0(1.15,G,.115),V=M0(T(xe,1.1,1.19),G,T(xe,.19,.28));P(B.x,B.y,B.z,V.x,V.y,V.z,.014,.009);for(let N=0;N<6;N++){const O=M0(T(xe,1.01,1.3),G+T(xe,-.096,.096),T(xe,.34,.43)+.027*Math.cos(C*.45));H0(V,O,!0)}}const le=C=>ot(C.map(([G,B,V,N])=>{const O=M0(G,B,V),[$,H]=d0(t0,O.x,O.z);return[$,H,V,N]}),ze),Ae=[le([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),le([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];le([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),le([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),le([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),le([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const De=Ot(21972799);for(const[C,G]of Ae.entries()){const B=C===0?11:31;for(let V=0;V<B;V++){const N=G.getPointAt((C===0?.59:.38)+(C===0?.41:.62)*V/(B-1)),[O,$]=d0(Jt,N.x,N.z),H=M0(T(xe,1.38,1.66),$+T(xe,-.13,.13),N.y+T(xe,-.33,.26));H0(N,H,!1);const nt=N.clone().lerp(H,.64);H0(nt,M0(O-.0101*$-.12,$+T(xe,-.16,.16),H.y+.14),!1);const Q=2+Math.floor(4*De());for(let ut=0;ut<Q;ut++){const Ct=N.clone().lerp(H,T(De,.22,.98)),yt=M0(T(De,1.26,1.62),$+T(De,-.12,.12),Ct.y+T(De,-.23,.09));H0(Ct,yt,!1)}}}{const C=Sa.walls.find(it=>it.id===ws.sign.wall),[G,B]=C.points,V=oe(G,[B[0]-G[0],B[1]-G[1]]),N=(it,et,rt)=>{const[gt,ct]=K(V,it,-C.thickness/2-rt);return new X(gt,et,ct)},O=Ot(23422286),$=Ot(22862342),H=(it,et,rt,gt,ct)=>{P(it.x,it.y,it.z,et.x,et.y,et.z,rt,gt);const at=new X;for(let wt=0;wt<Math.round(ct*A);wt++){at.lerpVectors(it,et,O());const kt=j0(O,1).multiplyScalar(T(O,.85,1.72));g0(u,at.x,at.y,at.z,T(O,.44,2.62),wt*2.4,T(O,-.8,.8),T(O,.041,.083),kt)}},nt=N(1.76,.064,.29),Q=N(1.65,.52,.139),ut=N(1.71,.93,.115),Ct=N(1.44,1.34,.136);H(nt,Q,.026,.019,8),H(Q,ut,.019,.014,16),H(ut,Ct,.014,.009,25);const yt=[[Ct,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[Ct,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[ut,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[Q,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[it,et]of yt){let rt=it;for(const[gt,[ct,at]]of et.entries()){const wt=N(ct,at,T(O,.11,.195));H(rt,wt,.009-.0014*gt,.006-.001*gt,gt===0?19:10);const kt=N(ct+.04,at+T(O,-.07,.054),T(O,.2,.26));H(wt,kt,.003,.001,12);const Yt=at>1?5:3;for(let qt=0;qt<Yt;qt++){const Ft=rt.clone().lerp(wt,(qt+.5)/Yt),[zt]=d0(V,Ft.x,Ft.z),bt=N(zt+T($,-.035,.075),Math.min(1.51,Ft.y+T($,-.108,.072)),T($,.206,.312));H(Ft,bt,.003,.001,29)}rt=wt}}for(let it=0;it<52;it++){const et=N(T(O,1.42,1.95),.07,T(O,.255,.36)),rt=N(T(O,1.16,2.17),T(O,.24,.56),T(O,.15,.56));H(et,rt,.007,.002,23)}}{const C=Ot(228719),G=Ot(228759),B=new To(1,2),V=B.getAttribute("position"),N=it=>Math.sign(it)*Math.pow(Math.abs(it),.65);for(let it=0;it<V.count;it++){const et=N(V.getX(it)),rt=N(V.getY(it)),gt=N(V.getZ(it)),[ct,at]=K(W0,-1.014+.29*et,-.952+.052*gt),wt=.348-.045*et+.014*Math.sin(7*et+3*gt);V.setXYZ(it,ct,.052+(.5+.5*rt)*(wt-.052),at)}B.computeVertexNormals(),g.push(B);for(const[it,et]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let rt=0;rt<9;rt++){const[gt,ct]=K(W0,it+T(C,-.021,.021),T(C,-.974,-.935)),at=rt%3-1,[wt,kt]=K(W0,it+T(C,-.038,.043),-.948+at*.047+T(C,-.013,.013)),Yt=et+T(C,-.032,.023)-.022*Math.abs(at);P(gt,0,ct,wt,Yt,kt,.003,.001);for(let qt=0;qt<3;qt++)g0(u,wt,Yt,kt,T(C,.46,1.37),rt*1.84+qt*2.14,T(C,-.49,.49),T(C,.029,.048),j0(C,2))}const O=new Oo,$=new X,H=new X,nt=new X,Q=new X,ut=new X,Ct=new Ve,yt=Ot(228764);for(let it=0;it<V.count;it+=3){O.setFromAttributeAndIndices(V,it,it+1,it+2).getNormal(H);const et=-H.x*W0.cx-H.z*W0.cz,rt=H.x*W0.ax+H.z*W0.az,gt=Math.max(.09,et,-rt,.87*H.y),ct=Math.floor(5400*Math.sqrt(A)*O.getArea()*gt+G());for(let at=0;at<ct;at++){$.lerpVectors(O.a,O.b,G()).lerp(O.c,1-Math.sqrt(G()));const wt=$.y<.177;if(wt&&($.y<.074||et<.15))continue;const kt=wt?yt:G;nt.set(0,1,0),Math.abs(H.y)>.95&&nt.set(1,0,0),nt.cross(H).normalize().applyAxisAngle(H,kt()*6.28).addScaledVector(H,T(kt,.29,.96)).normalize(),Q.crossVectors(nt,H).normalize().applyAxisAngle(nt,T(kt,-.64,.64)),Ct.makeBasis(Q,nt,ut.crossVectors(Q,nt));const[Yt,qt]=d0(W0,$.x,$.z),Ft=Math.min(T(kt,.037,.059),.88*(Yt+1.356),.88*(-.818-qt)),zt=j0(kt,2).multiplyScalar(T(kt,.65,1.31)+.48*X0.smoothstep($.y,.21,.39));zt.r*=1.23,zt.b*=.63,u.add(Ct.scale(ut.setScalar(Ft)).setPosition($),zt)}}}{const C=Ot(23582367),G=Ot(21962245),B=(et,rt,gt)=>{const[ct,at]=K(W0,et,rt);return new X(ct,gt,at)},V=et=>{ot(et.map(([at,wt,kt,Yt])=>{const[qt,Ft]=d0(t0,...K(W0,at,wt));return[qt,Ft,kt,Yt]}),ze);const[rt,gt,ct]=et[et.length-1];return B(rt,gt,ct)},N=(et,rt,gt,ct)=>P(et.x,et.y,et.z,rt.x,rt.y,rt.z,gt,ct,ze);V([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const O=V([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),$=V([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),H=V([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),nt=[[O,-.862,.51,2.72],[O,-.96,.73,2.98],[O,-1.18,.64,3.18],[O,-1.29,.91,2.92],[O,-1.33,.37,3.14],[H,-1.13,1.09,3.22],[H,-1.39,.82,3.435],[H,-1.63,.51,3.43],[H,-1.71,1.1,3.16],[H,-1.89,.81,3.448],[$,-1.66,.56,2.81],[$,-1.93,.42,3.15],[$,-2.18,.59,3.01],[$,-2.12,.88,3.31],[$,-2.02,1.09,2.94],[$,-1.99,.56,2.76],[O,-1.21,.65,2.635],[H,-1.66,.69,3.2],[$,-1.99,.59,3.3]],Q=new X;for(const[et,rt,gt,ct]of nt){const at=B(rt,gt,ct);N(et,at,T(C,.009,.015),.006);for(let wt=0;wt<12;wt++){const kt=wt*2.4+T(C,-.44,.44),Yt=T(C,.072,.213),qt=et.clone().lerp(at,T(C,.26,.98)),Ft=ct+T(C,-.12,.186),zt=Math.max(Math.min(Ft,qt.y)<2.98?.444:.22,gt+Yt*Math.cos(kt)),bt=B(rt+Yt*Math.sin(kt),zt,Ft);N(qt,bt,.004,.002);const Wt=X0.smoothstep(Ft,2.68,3.49),r0=Math.round(42*A);for(let h0=0;h0<r0;h0++){const T0=Math.sqrt((h0+G())/r0);Q.lerpVectors(qt,bt,T0);const l0=Wt*T0,R0=j0(G,G()<.39+.61*l0?2:1).multiplyScalar(T(G,.73,1.48)+l0*1.17);R0.r*=1.05+.51*l0,g0(u,Q.x,Q.y,Q.z,T(G,.38,2.65)-.29*l0,kt+2.4*h0,G()*6.28,T(G,.05,.091),R0)}}}const ut=B(-1.64,.36,3.124),Ct=B(-1.48,-.05,3.018),yt=B(-1.454,-.247,2.862);N(H,ut,.014,.011),N(ut,Ct,.011,.009),N(Ct,yt,.009,.008);const it=Ot(21962248);for(const[et,rt,gt,ct]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const at=B(et,rt,gt);N(yt,at,.007,.004);for(let wt=0;wt<7;wt++){const kt=2.4*wt,Yt=yt.clone().lerp(at,T(it,.31,.98)),qt=B(et+ct*Math.cos(kt),rt+.038*Math.sin(kt),gt+T(it,-.107,.073));N(Yt,qt,.003,.0015);const Ft=Math.round(34*A);for(let zt=0;zt<Ft;zt++){Q.lerpVectors(Yt,qt,Math.sqrt((zt+it())/Ft));const bt=j0(it,it()<.39?2:1).multiplyScalar(T(it,.73,1.48));g0(u,Q.x,Q.y,Q.z,T(it,.87,2.73),kt+zt*2.4,it()*6.28,T(it,.043,.079),bt)}}}}{const C=Ot(21962287),G=Ot(22872197),B=(yt,it,et)=>{const[rt,gt]=K(W0,yt,-et);return new X(rt,it,gt)},V=(yt,it,et,rt)=>P(yt.x,yt.y,yt.z,it.x,it.y,it.z,et,rt),N=B(1.13,.31,.34),O=B(1.19,1.39,.27),$=B(1.04,1.67,.236),H=B(.82,2.08,.268);V(N,O,.032,.022),V(O,$,.022,.016),V($,H,.016,.011);const nt=[[H,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[H,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[$,[[.81,1.92],[.69,1.86],[.65,1.61]]],[O,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[H,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[H,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[$,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[yt,it]of nt){let et=yt;for(const[rt,[gt,ct]]of it.entries()){const at=B(gt,ct,T(C,.295,.359));V(et,at,.011-.0015*rt,.009-.0014*rt);const wt=ct>2.3?10:4;for(let kt=0;kt<wt;kt++){const Yt=et.clone().lerp(at,(kt+.5)/wt),qt=B(gt+T(C,-.018,.098),ct+T(C,Math.abs(gt)<.46?-.01:-.075,.132),T(C,.326,.459));V(Yt,qt,.004,.0018);const Ft=new X;for(let bt=0;bt<Math.round(9*A);bt++)Ft.lerpVectors(Yt,qt,G()),g0(u,Ft.x,Ft.y,Ft.z,T(G,.42,2.41),bt*2.4,G()*6.28,T(G,.048,.103),j0(G,1));if(kt%4===0)continue;const zt=ts(G);for(let bt=0;bt<Math.round(13*A);bt++)Ft.lerpVectors(Yt,qt,T(G,.42,1)),g0(d,Ft.x,Ft.y,Ft.z,G()*6,G()*6,G()*6,T(G,.027,.059),zt.clone().multiplyScalar(T(G,.65,1.34)))}et=at}}const Q=Ot(228741),ut=Ot(219641),Ct=[[H,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[H,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[$,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[$,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[H,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[H,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[H,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[yt,it]of Ct){let et=yt;for(const[rt,gt]of it){const ct=B(rt,gt,T(Q,.355,.452));V(et,ct,et===yt?.016:.01,.007);for(let at=0;at<8;at++){const wt=et.clone().lerp(ct,(at+.5)/8),[kt]=d0(W0,wt.x,wt.z),Yt=T(Q,-.132,.205),qt=B(kt+T(Q,-.094,.094),Math.max(Math.abs(kt)<.6?2.56:0,wt.y+Yt),T(Q,.367,.592));V(wt,qt,.004,.0015);const Ft=new X;for(let zt=0;zt<Math.round(24*A);zt++)Ft.lerpVectors(wt,qt,ut()),g0(u,Ft.x,Ft.y,Ft.z,T(ut,.32,2.7),zt*2.4,ut()*6,T(ut,.046,.091),j0(ut).multiplyScalar(T(ut,.86,1.72)));if(Q()<.17)for(let zt=0;zt<6;zt++)Ft.lerpVectors(wt,qt,T(ut,.7,1)),g0(d,Ft.x,Ft.y,Ft.z,ut()*6,ut()*6,ut()*6,T(ut,.026,.051),ts(ut))}et=ct}}}{const C=Ot(22872196),G=new To(1,7),B=G.getAttribute("position"),V=et=>Math.sign(et)*Math.pow(Math.abs(et),.58);for(let et=0;et<B.count;et++){const rt=B.getX(et),gt=B.getY(et),ct=B.getZ(et),at=.014*Math.sin(13*rt+9*ct+8*gt),wt=V(gt),kt=.068*Math.sin(5*rt+1.7*ct)+.044*Math.cos(8*ct-3*rt),Yt=.86+.545*wt+(.5+.5*wt)*kt,qt=X0.smoothstep(wt,-.96,-.08),Ft=X0.smoothstep(Yt,.427,.62),zt=Ft*X0.smoothstep(rt,-.14,.75),bt=1.145+.125*qt+V(rt)*(.47+.111*qt+at-.055*wt*wt)+zt*(.269-.062*wt+.026*Math.cos(8*ct+4*gt)),Wt=-.56-.04*qt+V(ct)*(.291+.024*qt+at-.052*wt*wt)-Ft*(.042+.029*Math.max(0,-ct))-.026*zt,[r0,h0]=K(W0,bt,Wt);B.setXYZ(et,r0,Yt,h0)}G.computeVertexNormals(),g.push(G);const N=new X,O=new X,$=et=>{const rt=3*Math.floor(et()*B.count/3);N.fromBufferAttribute(B,rt).lerp(O.fromBufferAttribute(B,rt+1),et()),N.lerp(O.fromBufferAttribute(B,rt+2),1-Math.sqrt(et()))};for(let et=0;et<Math.round(4900*A);et++){if($(C),N.y<.522)continue;const rt=X0.smoothstep(N.y,.34,1.4),gt=j0(C,2).multiplyScalar(T(C,.75,1.46)+rt*.69);g0(u,N.x,N.y,N.z,T(C,.12,2.36),et*2.4,C()*6.28,T(C,.052,.082),gt)}const H=Ot(22872143);for(let et=0;et<38;et++){const rt=.783+.835*(et+H())/38,gt=.303*X0.smoothstep(rt,1.4,1.61),[ct,at]=K(W0,rt,T(H,-.909,-.849)),[wt,kt]=K(W0,rt+gt+T(H,-.07,.117),T(H,-.995,-.944)),Yt=T(H,.524,.736),qt=.471;P(ct,.349,at,ct,qt,at,.006,.004),P(ct,qt,at,wt,Yt,kt,.004,.002);for(let Ft=0;Ft<Math.round(37*A);Ft++){const zt=H(),bt=j0(H,H()<.44?2:0).multiplyScalar(T(H,.82,1.51));g0(p,ct+zt*(wt-ct),qt+zt*(Yt-qt),at+zt*(kt-at),T(H,.31,2.24),Ft*2.4,H()*6,Math.min(.82*(qt+zt*(Yt-qt)-.425),T(H,.043,.079)),bt)}}const nt=Ot(25402196),Q=Ot(21962286);for(let et=0;et<340;et++){$(Q);const[rt,gt]=d0(W0,N.x,N.z);if(N.y<.76||rt>.89||gt>-.51)continue;const[ct,at]=K(W0,Math.max(.592,rt-T(Q,.08,.175)),gt-.066),wt=N.y+T(Q,-.018,.131);P(N.x,N.y,N.z,ct,wt,at,.005,.002);for(let kt=0;kt<Math.round(15*A);kt++){const Yt=Q();g0(p,N.x+(ct-N.x)*Yt,N.y+(wt-N.y)*Yt,N.z+(at-N.z)*Yt,T(Q,.27,2.1),kt*2.4,Q()*6,T(Q,.045,.073),j0(Q,2))}if(et%2)for(let kt=0;kt<5;kt++)g0(p,ct,wt,at,Q()*6,kt*2.4,Q()*6,T(Q,.023,.045),j0(nt,2))}const ut=Ot(21962327);for(let et=0;et<192;et++){$(ut);const[rt,gt]=d0(W0,N.x,N.z);if(N.y<.55||gt>-.77&&N.y<1.25)continue;const[ct,at]=K(W0,rt+T(ut,-.024,.024),Math.max(-1.023,gt-(gt<-.77?.044:.016))),wt=N.y+T(ut,.012,.061);P(N.x,N.y,N.z,ct,wt,at,.004,.002);const kt=3+Math.floor(ut()*4),Yt=gt<-.83&&rt>.89&&wt>.77&&wt<1.24&&(rt>1.58||et%2===0),qt=Math.abs(rt-.85)<.035&&wt>1.3&&wt<1.4&&gt>-.86&&gt<-.68||Math.abs(rt-1.71)<.08&&wt>1.37&&gt>-.8&&gt<-.71;for(let Ft=0;Ft<kt;Ft++){const zt=T(ut,.68,1.25),bt=Yt?new f0(.49*zt,.63*zt,.99*zt):j0(nt,2).multiplyScalar(zt);qt&&bt.setRGB(.42*zt,.56*zt,.95*zt),g0(Yt?m:p,ct,wt,at,T(ut,.15,2.45),Ft*2.4+et,ut()*6.28,T(ut,.021,.044),bt)}}const Ct=Ot(22872146),yt=new pi,it=new Oo;yt.direction.set(W0.cx,0,W0.cz);for(const[et,rt]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[gt,ct]=K(W0,et+T(Ct,-.036,.051),-1.12);yt.origin.set(gt,rt-.052,ct);let at=1/0;for(let qt=0;qt<B.count;qt+=3)it.setFromAttributeAndIndices(B,qt,qt+1,qt+2),yt.intersectTriangle(it.a,it.b,it.c,!1,O)&&(at=Math.min(at,O.distanceTo(yt.origin)));if(!Number.isFinite(at))continue;yt.at(at,N);const[wt,kt]=K(W0,et,T(Ct,-1.026,-1.011));P(N.x,N.y,N.z,wt,rt,kt,.0038,.002);for(let qt=0;qt<8;qt++){const Ft=(qt+Ct())*.096,zt=j0(Ct,2).multiplyScalar(T(Ct,.83,1.38));g0(p,N.x+Ft*(wt-N.x),N.y+Ft*(rt-N.y),N.z+Ft*(kt-N.z),T(Ct,.33,2.18),qt*2.4,Ct()*6,T(Ct,.029,.046),zt)}const Yt=4+Math.floor(4*Ct());for(let qt=0;qt<Yt;qt++){const Ft=2.4*qt,zt=.025*Math.sqrt(qt/Yt),[bt,Wt]=K(W0,et+zt*Math.cos(Ft),-1.036),r0=rt+zt*Math.sin(Ft);P(wt,rt,kt,bt,r0,Wt,.0016,.001);const h0=T(Ct,.89,1.38);g0(m,bt,r0,Wt,T(Ct,.69,1.84),T(Ct,-.43,1.44),Ft,T(Ct,.016,.027),new f0(.46*h0,.61*h0,1.04*h0))}}}{const C=W0,G=Ot(21962287),B=Ot(2287591),V=new To(1,4),N=V.getAttribute("position"),O=rt=>Math.sign(rt)*Math.pow(Math.abs(rt),.66);for(let rt=0;rt<N.count;rt++){const gt=N.getX(rt),ct=N.getY(rt),at=N.getZ(rt),wt=.018*Math.sin(7*gt+9*at+5*ct),kt=1-.24*X0.smoothstep(ct,-.36,.91),[Yt,qt]=K(C,-1-.035*ct+O(gt)*(.251+wt)*kt,-.43+O(at)*(.134+wt)*kt);N.setXYZ(rt,Yt,.815+O(ct)*(.462+wt)-.044*gt+.028*at,qt)}V.computeVertexNormals(),g.push(V);const $=V.getAttribute("normal"),H=new X,nt=new X,Q=new X,ut=new X,Ct=new X,yt=new X,it=new Ve,et=new Oo;for(let rt=0;rt<N.count;rt+=3){et.setFromAttributeAndIndices(N,rt,rt+1,rt+2),Q.fromBufferAttribute($,rt);const gt=-Q.x*C.cx-Q.z*C.cz,ct=.18+.82*X0.smoothstep(gt,-.45,.68),at=Math.floor(et.getArea()*ct*2950*Math.sqrt(A)+G());for(let wt=0;wt<at;wt++){if(H.lerpVectors(et.a,et.b,G()).lerp(et.c,1-Math.sqrt(G())),H.y<.458)continue;ut.set(0,1,0),Math.abs(Q.y)>.94&&ut.set(1,0,0),ut.cross(Q).normalize().applyAxisAngle(Q,G()*Math.PI);const kt=X0.smoothstep(H.y+T(G,-.108,.108),.68,1.32),Yt=X0.smoothstep(.55*Q.y+.36*gt+T(B,-.42,.42),-.25,.93),qt=j0(G,2).multiplyScalar(T(G,.58,1.12)+.72*Yt+.19*kt);qt.r*=1.08+.34*Yt,qt.b*=.61,H.y>1.17&&G()<.1&&qt.setRGB(.37,.13,.036);for(const Ft of[-1,1]){Ct.copy(ut).multiplyScalar(Ft).applyAxisAngle(Q,T(B,-.51,.51)).addScaledVector(Q,T(G,.26,1.08)),Ct.y+=T(G,-.27,.31)+.54*kt,Ct.normalize(),yt.crossVectors(Ct,Q).normalize().applyAxisAngle(Ct,T(G,-.78,.78)),it.makeBasis(yt,Ct,nt.crossVectors(yt,Ct));const zt=T(G,.03,.051+.007*kt)*(.93+.18*Yt)*X0.smoothstep(H.y,.39,.49);it.scale(nt.set(zt*T(B,.68,1.05),zt,zt)).setPosition(H),p.add(it,qt.clone().multiplyScalar(T(G,.64,1.26)))}}}}const $e=[u.build("leaves"),p.build("hedge-leaves"),h.build("big-leaves"),d.build("bougainvillea"),m.build("flowers"),c.build("fan-palms"),f.build("feather-palms"),l.build("blades"),i.build("lawn-tufts"),v.build("fallen-petals"),w.build("dry-leaves"),y.build("herbs"),Zt.build("elena-straps")];if(S.vertexCount){const C=new F0(S.build(),t.ironBlack);C.castShadow=!0,C.receiveShadow=!0,r.add(C)}for(const C of $e)C&&r.add(C);const ge=(C,G,B)=>{if(!C.length)return;const V=Hs(C),N=new F0(V,G);N.castShadow=!0,N.receiveShadow=!0,N.name=B,r.add(N)};return ge(z,t.bark,"trunks"),b.length&&ge(b,qa(new f0(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),ze.push(...mt),ge(ze,qa(new f0(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),ge(k,t.palmBark,"palm-trunks"),ge(E,t.foliageCore,"hedge-cores"),ge(g,t.foliageCore,"foliage-cores"),ge(x,t.soilMound,"soil-mounds"),{group:r,obstacles:D,emitters:I}}function Hs(t){const o=[],e=[],n=[],s=[];for(const a of t){const u=(a.index,a),p=o.length/3,h=u.getAttribute("position"),d=u.getAttribute("normal"),m=u.getAttribute("uv");for(let c=0;c<h.count;c++)o.push(h.getX(c),h.getY(c),h.getZ(c)),d?e.push(d.getX(c),d.getY(c),d.getZ(c)):e.push(0,1,0),m?n.push(m.getX(c),m.getY(c)):n.push(0,0);if(u.index)for(let c=0;c<u.index.count;c++)s.push(u.index.getX(c)+p);else for(let c=0;c<h.count;c++)s.push(p+c);a.dispose()}const r=new qo;return r.setAttribute("position",new we(o,3)),r.setAttribute("normal",new we(e,3)),r.setAttribute("uv",new we(n,2)),r.setIndex(o.length/3>65535?new Hr(s,1):new Yr(s,1)),r.computeBoundingSphere(),r}let Ye=[],nn=[];function Io(t,o,e,n,s=28){const r=new Xr(t.map(([a,u])=>new Te(a,u)),s);return r.translate(o,e,n),r}function _1(t,o,e=0){for(const n of ko)if(ks(n,t,o).d<=n.hw+e)return!0;for(const n of oo)if(co(n,t,o,e))return!0;return t>N0.x0-e&&t<N0.x1+e&&o>N0.z0-e&&o<N0.z1+e}function D3(){const t=[];for(const e of ko)for(const n of Q2(e,e.front))t.push([ro(n)]);t.push([ro(ve(t0,-2.6,io+.01,-z0-.3,z0+.3))]);for(const{side:e,bays:n}of Mn)for(const s of n)t.push([ro(ve(t0,s-Xs/2-.04,s+Xs/2+.04,e*(z0+.25),e*(z0+Yn+.12)))]);t.push([ro(ve(t0,ye.a0,ye.a1,-ye.hw,ye.hw))]),t.push([ro(ve(t0,Ne.a0-.01,Ne.a1+.3,-1.7-.32,Ne.hw+.32))]),t.push([ro(ve(Ie,-1,so+1.05,-de-.3,de+.3))]),t.push([ro([[N0.x0,N0.z0],[N0.x1,N0.z0],[N0.x1,N0.z1],[N0.x0,N0.z1]])]);for(const e of Ra)t.push([ro(e)]);t.push([ro(ic)]),t.push([ro(ve(Jn,-.4,4.55,-.6,.6))]),t.push([ro(ve(be,-1.2,fo+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([ro(o)]),t}function ro(t){const o=t.map(s=>[s[0],s[1]]),e=o[0],n=o[o.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&o.push([e[0],e[1]]),o}function Rr(t,o,e){for(const n of t){if(!Ue(o,e,n[0]))continue;let s=!1;for(let r=1;r<n.length;r++)Ue(o,e,n[r])&&(s=!0);if(!s)return!0}return!1}function Ho(t){return(o,e,n,s,r,a,u)=>{const p=(e+n)/2,h=(s+r)/2,d=t.p[0]+t.d[0]*p+t.n[0]*h,m=t.p[1]+t.d[1]*p+t.n[1]*h;o.obox(d,m,t.d[0],t.d[1],Math.abs(n-e),Math.abs(r-s),a,u)}}function C3(t,o,e,n,s,r){const a=(f,l)=>[o.p[0]+o.d[0]*f+o.n[0]*l,o.p[1]+o.d[1]*f+o.n[1]*l],u=a(e,.02),p=a(n,.02),h=a(n,r),d=a(e,r),m=s-r*.38;t.awning.quad([u[0],s,u[1]],[d[0],m,d[1]],[h[0],m,h[1]],[p[0],s,p[1]]),t.awning.quad([d[0],m,d[1]],[d[0],m-.2,d[1]],[h[0],m-.2,h[1]],[h[0],m,h[1]]);const c=Ho(o);for(const f of[e+.05,n-.05])c(t.ironB,f-.01,f+.01,0,r,m-.02,m)}function q3(t,o,e,n,s){const r=Ho(o),a=s/2;cs(t,r,e,.85,n+.1,n+2.15),r(t.timberDark,e-a,e+a,0,.95,n-.12,n);for(const l of[e-a+.1,e,e+a-.1])r(t.timberDark,l-.05,l+.05,0,.85,n-.3,n-.12);r(t.timber,e-a,e+a,.88,.95,n+.95,n+1);for(let l=e-a+.04;l<=e+a-.03;l+=.12)r(t.ironB,l-.009,l+.009,.9,.92,n,n+.95);for(const l of[-1,1]){r(t.timber,e+l*a-.035,e+l*a+.035,0,.95,n+.95,n+1);for(let i=.08;i<.9;i+=.12)r(t.ironB,e+l*a-.009,e+l*a+.009,i-.009,i+.009,n,n+.95)}const u=(l,i)=>[o.p[0]+o.d[0]*l+o.n[0]*i,o.p[1]+o.d[1]*l+o.n[1]*i],p=n+2.55,h=u(e-a-.15,0),d=u(e+a+.15,0),m=u(e+a+.15,1.15),c=u(e-a-.15,1.15),f=Math.hypot(1.15,.42);t.roof.quadUV([c[0],p-.42,c[1]],[m[0],p-.42,m[1]],[d[0],p,d[1]],[h[0],p,h[1]],[0,0],[s+.3,0],[s+.3,f],[0,f]),t.soffit.quad([h[0],p-.05,h[1]],[d[0],p-.05,d[1]],[m[0],p-.46,m[1]],[c[0],p-.46,c[1]]),r(t.terra,e-a-.15,e+a+.15,1.08,1.15,p-.5,p-.42);for(const l of[-1,1])r(t.timberDark,e+l*(a+.05)-.05,e+l*(a+.05)+.05,0,1.05,p-.5,p-.42),r(t.timberDark,e+l*(a+.05)-.04,e+l*(a+.05)+.04,0,.08,p-1.1,p-.42)}function _3(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new ja(t);return e.colorSpace=V1,e.anisotropy=4,w0({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function g1(t,o,e,n,s=t.pane){const r=n-.51,[a,u]=K(o,e,0);for(const p of[-.077,.077])for(const h of[-.077,.077])D0(t.ironB,o,e+p-.006,e+p+.006,h-.006,h+.006,r,r+.245);if(o===t0){Ye.push(Io([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,r+.202,u));for(const[m,c]of[[.252,.132],[.28,.084],[.345,.019]])Ye.push(new Bs(c,.004,6,24).rotateX(Math.PI/2).translate(a,r+m,u));const p=ve(o,e-.074,e+.074,-.074,.074);for(let m=0;m<p.length;m++){const[c,f]=p[m],[l,i]=p[(m+1)%p.length];s.quad([c,r,f],[l,r,i],[l,r+.244,i],[c,r+.244,f])}t.ironB.horizontal(ve(o,e-.083,e+.083,-.083,.083),r+.244,!1);let h=ve(o,e-.09,e+.09,-.09,.09),d=r-.012;for(const[m,c]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const f=ve(o,e-m,e+m,-m,m);for(let l=0;l<4;++l){const i=(l+1)%4;t.ironB.quad([h[l][0],d,h[l][1]],[h[i][0],d,h[i][1]],[f[i][0],r-c,f[i][1]],[f[l][0],r-c,f[l][1]])}h=f,d=r-c}t.ironB.horizontal(h,d,!1)}else D0(t.pane,o,e-.074,e+.074,-.074,.074,r,r+.245);D0(t.ironB,o,e-.09,e+.09,-.09,.09,r-.012,r+.01),Ye.push(Io([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,r+.245,u)),o===t0?Ye.push(Io([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,r-.07,u)):Ye.push(Io([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,r-.07,u))}function Wr(t,o,e,n,s,r,a,u){const p=[o.d[0]*Math.cos(a)*u+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*u+o.n[1]*Math.sin(a)],h=o.p[0]+o.d[0]*e+o.n[0]*.03,d=o.p[1]+o.d[1]*e+o.n[1]*.03,m=h+p[0]*(n/2),c=d+p[1]*(n/2),f=[p[0]*u,p[1]*u];t.timber.obox(m,c,f[0],f[1],n,.035,s,s+.06),t.timber.obox(m,c,f[0],f[1],n,.035,r-.06,r);for(const l of[-1,1])t.timber.obox(m+p[0]*l*(n/2-.025),c+p[1]*l*(n/2-.025),f[0],f[1],.05,.035,s,r);for(let l=s+.08;l<r-.08;l+=.055)t.timber.obox(m,c,f[0],f[1],n-.08,.026,l,l+.035)}function vo(t,o,e,n,s,r,a,u=t.timber){o(u,e,e+.05,a,a+.035,s,r),o(u,n-.05,n,a,a+.035,s,r),o(u,e,n,a,a+.035,s,s+.06),o(u,e,n,a,a+.035,r-.06,r);for(let h=s+.08;h<r-.08;h+=.055)o(u,e+.04,n-.04,a+.005,a+.035-.004,h,h+.035)}function Wa(t,o,e,n,s,r,a,u=!1){const p=n/2+.06,h=.016,d=u?-.005:.01;for(let m=e-p+.05;m<=e+p-.04;m+=.105)o(t.ironG,m-h/2,m+h/2,a-h,a,s-.02,r+.02);for(const m of[s+.05,(s+r)/2,r-.05])o(t.ironG,e-p,e+p,a-h*1.4,a+.004,m-.012,m+.012),o(t.ironG,e-p-.01,e-p+.01,d,a,m-.01,m+.01),o(t.ironG,e+p-.01,e+p+.01,d,a,m-.01,m+.01);if(u)for(const m of[e-p,e+p])o(t.ironG,m-.008,m+.008,a-h,a,s-.02,r+.02);else for(let m=s+.2;m<r-.1;m+=.3)o(t.ironG,e-p-.008,e-p+.008,.02,a,m-.008,m+.008),o(t.ironG,e+p-.008,e+p+.008,.02,a,m-.008,m+.008);o(t.painted,e-p-.08,e+p+.08,0,a+.07,r+.03,r+.1),o(t.painted,e-p-.04,e+p+.04,0,a+.04,r+.1,r+.15),o(t.terra,e-p-.05,e+p+.05,0,a+.05,s-.1,s-.03)}let za=[];function _c(t,o,e,n){t({obox:(r,a,u,p,h,d,m)=>za.push([r,a,m,n])},o-.01,o+.01,0,.002,e,e+.01)}function cs(t,o,e,n,s,r){const a=n/2;_c(o,e,s-.11,a+.08);const u=.17;o(t.glass,e-a,e+a,-.02,.006,s,r),o(t.painted,e-a-.12,e-a,0,u,s-.02,r+.12),o(t.painted,e+a,e+a+.12,0,u,s-.02,r+.12),o(t.painted,e-a-.12,e+a+.12,0,u,r,r+.12),o(t.painted,e-a-.17,e+a+.17,0,u-.03,r+.12,r+.17),o(t.timberDark,e-.02,e+.02,0,.02,s,r),o(t.timberDark,e-a,e+a,0,.02,s+(r-s)*.62,s+(r-s)*.62+.04),o(t.terra,e-a-.14,e+a+.14,0,u+.07,s-.06,s),o(t.painted,e-a-.1,e+a+.1,0,u-.02,s-.11,s-.06)}function G3(t,o,e,n,s){const r=n/2,a=2.12,u=s()<.7?t.timber:t.timberDark;o(u,e-r,e+r,-.04,0,0,a);const p=n>1.15?2:1,h=n/p;for(let d=0;d<p;d++){const m=e-r+d*h;for(let c=0;c<3;c++){const f=.18+c*.64;o(u,m+.09,m+h-.09,0,.022,f,f+.52)}o(t.ironB,m+h*(d===0?.85:.15)-.015,m+h*(d===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-r-.09,e-r,-.04,.1,0,a+.09),o(t.timberDark,e+r,e+r+.09,-.04,.1,0,a+.09),o(t.timberDark,e-r-.09,e+r+.09,-.04,.1,a,a+.09),o(t.painted,e-r-.24,e-r-.09,0,.2,0,a+.24),o(t.painted,e+r+.09,e+r+.24,0,.2,0,a+.24),o(t.painted,e-r-.24,e+r+.24,0,.2,a+.09,a+.24),o(t.terra,e-r-.05,e+r+.05,0,.34,0,.11),o(t.ceramic,e+r+.32,e+r+.54,0,.015,1.55,1.72),o(t.coir,e-r+.08,e+r-.08,.36,.86,0,.018),o(t.timberDark,e-r+.06,e+r-.06,.34,.36,0,.02),o(t.painted,e-r-.4,e-r-.32,0,.025,1.18,1.28),o(t.painted,e-r-.385,e-r-.335,0,.012,1.28,2.2),s()<.55&&(o(t.ironG,e+r+.3,e+r+.58,0,.1,1,1.32),_c(o,e+r+.44,1,.13),o(t.ironB,e+r+.34,e+r+.54,.1,.106,1.24,1.26))}function Gc(t,o,e,n){o(t.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(t.ironB,e-.1,e+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function G1(t,o,e,n){o(t.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(t.ironB,e-.06,e+.06,0,.05,s,s+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,n-.22,n-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function Rc(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function R3(t,o,e){const n=Ho(o),s=(f,l,i=0)=>[o.p[0]+f*o.d[0]+i*o.n[0],l,o.p[1]+f*o.d[1]+i*o.n[1]],r=e?3.01:3.45,a=e?5.035:4.62,u=.1,p=-.17,h=e?.84:.76,d=e?.11:.98,m=d+h+(e?.3:.18),c=(f,l,i,g=i,x=o.H)=>{t.stucco.quadUV(s(l,g),s(f,i),s(f,x),s(l,x),[o.len-l,g],[o.len-f,i],[o.len-f,x],[o.len-l,x])};c(0,o.len,-.02,-.02,r),c(0,d,r),c(d+h,m,r),c(m+h,o.len,r);for(const f of[d,m]){const l=f+h;t.stucco.quad(s(f,r,p),s(f,r),s(f,a),s(f,a,p)),t.stucco.quad(s(l,r),s(l,r,p),s(l,a,p),s(l,a)),n(t.painted,f,l,p,.018,r-.036,r),t.painted.quad(s(f,r-.036),s(f,r-.036,.018),s(l,r-.036,.018),s(l,r-.036));const i=w=>a+4*u*w*(1-w);for(let w=0;w<12;w++){const y=f+h*w/12,M=f+h*(w+1)/12,S=i(w/12),z=i((w+1)/12);c(y,M,S,z),t.stucco.quad(s(y,S,p),s(y,S),s(M,z),s(M,z,p)),t.timberDark.quad(s(M,a-.04,p),s(y,a-.04,p),s(y,S,p),s(M,z,p))}t.glass.quad(s(l,r,p),s(f,r,p),s(f,a-.04,p),s(l,a-.04,p)),n(t.timberDark,f,l,p,-.08,a-.055,a-.024),t.timberDark.quad(s(f,a-.055,p),s(f,a-.055,-.08),s(l,a-.055,-.08),s(l,a-.055,p));for(const w of[f,l-.032])n(t.timberDark,w,w+.032,p,-.08,r,a-.055);const g=e?.385:.345,x=r+.014,v=a-.059;for(const w of[!1,!0]){const y=!e&&w&&f===d?80*Math.PI/180:0,M=Math.cos(y),S=Math.sin(y),z=w?l-.033-g*M:f+.033,b=-.073+g*S,k=(_,W,j)=>s(z+_*M+j*S,W,b-_*S+j*M),[E,,D]=k(0,0,0),I=Ho({p:[E,D],d:[o.d[0]*M-o.n[0]*S,o.d[1]*M-o.n[1]*S],n:[o.n[0]*M+o.d[0]*S,o.n[1]*M+o.d[1]*S]}),A=w?l-.033:f+.033;for(const _ of[x+.12,v-.17])n(t.ironB,A-.011,A+.011,-.092,-.052,_,_+.05);const P=.036,q=(_,W,j,F)=>{I(t.timber,_,W,-.019,.019,j,F),t.timber.quad(k(_,j,-.019),k(_,j,.019),k(W,j,.019),k(W,j,-.019))};q(0,P,x,v),q(g-P,g,x,v);const R=(x+v)/2,L=e?21:11;for(const[_,W]of[[x,x+.05],[R-.03,R+.03],[v-.05,v]])q(P,g-P,_,W);for(const _ of[x+.05,R+.03])for(let W=0;W<L;W++){const j=_+.003+W*(e?.0425:.041),F=P,U=g-P;t.timber.quad(k(U,j,.015),k(F,j,.015),k(F,j+.032,-.014),k(U,j+.032,-.014)),t.timberDark.quad(k(F,j,.015),k(U,j,.015),k(U,j+.026,-.014),k(F,j+.026,-.014)),t.timberDark.quad(k(F,j+.026,-.014),k(U,j+.026,-.014),k(U,j+.032,-.014),k(F,j+.032,-.014))}}}}function W3(t,o){const e=Ho(o),n=(v,w,y)=>[o.p[0]+v*o.d[0]+y*o.n[0],w,o.p[1]+v*o.d[1]+y*o.n[1]],s=(v,w,y,M,S,z,b)=>{e(v,w,y,M,S,z,b),v.quad(n(w,z,M),n(w,z,S),n(y,z,S),n(y,z,M))},r=2.96,a=5.16,u=o.len-.095,p=v=>o.len-.126*v,h=(v,w,y)=>{const M=P=>[n(0,P,0),n(o.len,P,0),n(p(.945),P,.945),n(0,P,.945)],[S,z,b,k]=M(w),[E,D,I,A]=M(y);v.quad(S,k,b,z),v.quad(E,D,I,A),v.quad(b,k,A,I),v.quad(k,S,E,A),v.quad(z,b,I,D)};h(t.painted,r-.17,r-.025),h(t.terra,r-.025,r),s(t.timberDark,0,u,.77,.895,a,a+.105),s(t.painted,0,u,.79,.946,a+.105,a+.21),s(t.painted,0,u,.93,.967,a+.116,a+.139);const d=[.19,1.31,2.52,u-.19];for(const v of d){s(t.timber,v-.05,v+.05,.78,.88,r,a-.068);for(const[w,y]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(t.timberDark,v-y,v+y,.763,.895,a+w,a+Math.min(0,w+.025))}const m=(v,w)=>{s(t.timber,v,w,.803,.863,r+.845,r+.89),s(t.timber,v,w,.807,.859,r+.055,r+.09);const y=Math.ceil((w-v)/.115);for(let M=1;M<y;M++){const S=v+(w-v)*M/y;e(t.timberDark,S-.012,S+.012,.818,.848,r+.09,r+.845)}};let c=0;for(const v of d)m(c,v-.05),c=v+.05;m(c,u);const f=.99,l=o.H-.09,i=a+.21,g=v=>n(v*o.len/p(f),l-.085,0),x=v=>n(v,i-.085,f);t.soffit.quad(g(0),x(0),x(p(f)),g(p(f)));for(let v=0;v<17;v++){const w=p(f)/17,y=M=>.038*(1-Math.cos(M*Math.PI/3));for(let M=0;M<6;M++){const S=(v+M/6)*w,z=(v+(M+1)/6)*w,b=y(M),k=y(M+1),E=n(S*o.len/p(f),l+b,0),D=n(z*o.len/p(f),l+k,0),I=n(z,i+k,f),A=n(S,i+b,f);t.eaveClay.quad(E,D,I,A);const P=n(S,i+b-.032,f),q=n(z,i+k-.032,f);t.eaveClay.quad(q,P,A,I),t.painted.quad(x(z),x(S),P,q),!v&&!M&&t.painted.quad(x(S),g(S),E,A),v===16&&M===5&&t.painted.quad(g(z),x(z),I,D)}}}function L3(t,o,e){const n=Ho(o),s=o.len;if(s<2.4)return;const r=Math.max(1,Math.floor((s-.6)/2.7)),a=s/r,u=ac.some(({facade:h})=>[o.p,o.q].every(([d,m])=>h.some(([c,f])=>Math.hypot(d-c,m-f)<.001))),p=o.H>4.5;for(let h=0;h<r;h++){const d=a*(h+.5),m=e(),c=m<.62&&e()<.55;if(!u&&m<.62?(cs(t,n,d,.8,1,2),c?(vo(t,n,d-.41,d-.01,1.01,1.99,.03,t.shutterG),vo(t,n,d+.01,d+.41,1.01,1.99,.03,t.shutterG)):(vo(t,n,d-.98,d-.56,1.01,1.99,0,t.shutterG),vo(t,n,d+.56,d+.98,1.01,1.99,0,t.shutterG))):!u&&m<.8&&(cs(t,n,d,.5,1.45,1.95),Wa(t,n,d,.5,1.45,1.95,.1)),p&&e()<.85){const f=e()<.5;Rc(o.p,o.q)||(cs(t,n,d,.8,3.55,4.75),f?(vo(t,n,d-.98,d-.56,3.56,4.74,0,t.shutterG),vo(t,n,d+.56,d+.98,3.56,4.74,0,t.shutterG)):(vo(t,n,d-.41,d-.01,3.56,4.74,.03,t.timber),vo(t,n,d+.01,d+.41,3.56,4.74,.03,t.timber)))}e()<.3&&Gc(t,n,d+.9,.3)}s>3&&e()<.6&&G1(t,n,s-.25,o.H)}function j3(t,o,e,n,s){t.stucco.obox(o,e,1,0,.6,.48,n,n+s),t.painted.obox(o,e,1,0,.7,.58,n+s,n+s+.06);for(const r of[-1,1])t.painted.obox(o+r*.24,e,1,0,.1,.4,n+s+.06,n+s+.3);t.terra.obox(o,e,1,0,.8,.66,n+s+.3,n+s+.36),t.roof.obox(o,e,1,0,.74,.6,n+s+.36,n+s+.44)}function F3(t,o,e,n){cs(t,o,e,.85,n+.1,n+2.15),o(t.painted,e-.85,e+.85,0,.55,n-.1,n),o(t.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let s=e-.82;s<=e+.83;s+=.11)o(t.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(t.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),o(t.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function N3(t,o,e,n,s,r){o(t.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),o(t.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),o(t.lantern,e-.07,e+.07,.17,.31,n,n+.28),o(t.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),o(t.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),o(t.ironB,e-.08,e+.08,.16,.32,n-.04,n);const a=r.p[0]+r.d[0]*e+r.n[0]*.24,u=r.p[1]+r.d[1]*e+r.n[1]*.24;s.push({x:a,y:n+.14,z:u,hanging:!1})}function B3(t,o,e,n,s,r){const{at:a,y:u}=ba.lamp,p=u-.12,h=u+.27,d=Ho(o),m=(z,b,k)=>[o.p[0]+o.d[0]*(a+z)+o.n[0]*b,k,o.p[1]+o.d[1]*(a+z)+o.n[1]*b],[c,,f]=m(0,r,p);d(t.ironB,a-.05,a+.05,0,.025,p-.32,p-.035),d(t.ironB,a-.014,a+.014,.022,r+.012,p-.109,p-.085);const l=[[.018,-.29],[r-.16,-.2],[r-.04,-.13],[r,-.16],[r-.025,-.22],[r-.076,-.2],[r-.056,-.17]].map(([z,b])=>new X(...m(0,z,p+b)));Ye.push(new $n(new Zn(l),24,.011,6,!1)),Ye.push(Io([[.016,0],[.025,.015],[.025,.057],[.044,.079]],c,p-.104,f));const i=new G0,g=(z,b)=>[m(-z,r-z,b),m(z,r-z,b),m(z,r+z,b),m(-z,r+z,b)],x=g(.079,p),v=g(.142,h),w=g(.167,h+.03),y=g(.063,h+.164);for(let z=0;z<4;z++){const b=(z+1)%4;i.quad(x[z],x[b],v[b],v[z]),t.ironB.quad(w[z],w[b],y[b],y[z]);const k=new mi(new X(...x[z]),new X(...v[z]));Ye.push(new $n(k,1,.012,6,!1))}for(const[z,b,k]of[[.092,p-.026,p],[.17,h,h+.03],[.066,h+.164,h+.195]])d(t.ironB,a-z,a+z,r-z,r+z,b,k);Ye.push(Io([[.035,0],[.034,.01],[.013,.026],[0,.04]],c,h+.195,f));const M=new F0(i.build(),w0({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:Ao},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));M.name="elena-corner-frost",M.receiveShadow=!0;const S=new F0(Io([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],c,p,f,12),n.ceramicWhite);S.name="elena-corner-unlit-globe",e.add(M,S),s.push({x:c,y:p+.11,z:f,hanging:!1})}function V3(t,o,e,n){const s=Ho(o),r=o.len;if(r<1.4)return;const a=Math.max(1,Math.floor((r-.6)/2.5)),u=r/a,p=o.H>4.5;for(let h=0;h<a;h++){const d=u*(h+.5),m=e();if(m<.42?(cs(t,s,d,.95,.85,1.95),e()<.6&&(vo(t,s,d-.46,d-.01,.86,1.94,.008),vo(t,s,d+.01,d+.46,.86,1.94,.008)),Wa(t,s,d,.95,.85,1.95,.26),e()<.5&&Gc(t,s,d+.85,.32)):m<.62?G3(t,s,d,e()<.5?1:1.4,e):m<.78&&(cs(t,s,d,.6,1.25,1.85),Wa(t,s,d,.6,1.25,1.85,.12)),o.kind==="pool"&&m<.78&&e()<.6&&C3(t,o,d-Math.min(1,u*.42),d+Math.min(1,u*.42),2.45,1.15),p&&o.kind==="pool"&&e()<.5)q3(t,o,d,3.3,Math.min(1.9,u*.8));else if(p){const c=e();if(c<.55){cs(t,s,d,.9,3.55,4.85);const f=Lr(e)*1.3+.15,l=Lr(e)*1.3+.15;Wr(t,o,d-.58,.46,3.55,4.85,Math.PI-f,1),Wr(t,o,d+.58,.46,3.55,4.85,l,1)}else c<.75?F3(t,s,d,3.3):c<.85&&(cs(t,s,d,.9,3.55,4.85),vo(t,s,d-.46,d-.01,3.56,4.84,.06),vo(t,s,d+.01,d+.46,3.56,4.84,.06))}h%3===1&&e()<.7&&N3(t,s,Math.min(r-.3,d+u*.5),2.25,n,o)}r>3&&e()<.75&&G1(t,s,.25,o.H),r>7&&e()<.5&&G1(t,s,r-.25,o.H)}function Lr(t){return t()}function U3(t,o){const e=Ho(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function kn(t,o,e=1){const s=Math.max(.7,Math.min(2.2,e)),r=(.55+s)*.4,a=o.H-.06,u=(l,i)=>[o.p[0]+o.d[0]*l+o.n[0]*i,o.p[1]+o.d[1]*l+o.n[1]*i],p=u(-.05,.55),h=u(o.len+.05,.55),d=u(o.len+.05,-s),m=u(-.05,-s),c=Math.hypot(.55+s,r);t.roof.quadUV([p[0],a,p[1]],[h[0],a,h[1]],[d[0],a+r,d[1]],[m[0],a+r,m[1]],[0,0],[o.len+.1,0],[o.len+.1,c],[0,c]),t.soffit.quad([h[0],a-.05,h[1]],[p[0],a-.05,p[1]],[m[0],a+r-.05,m[1]],[d[0],a+r-.05,d[1]]),t.soffit.quad([p[0],a-.05,p[1]],[h[0],a-.05,h[1]],[d[0],a+r-.05,d[1]],[m[0],a+r-.05,m[1]]);const f=Ho(o);for(let l=.18;l<o.len-.1;l+=.5)f(t.timberDark,l-.04,l+.04,0,.55-.12,a-.13,a-.05);f(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),f(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[l,i]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let g=.1;g<0;g+=.21){const x=new mo(.036,.04,.05,12,1,!1);x.rotateX(Math.PI/2),x.rotateY(Math.atan2(o.n[0],o.n[1])),x.translate(l+o.d[0]*g-o.n[0]*.028,a+.018,i+o.d[1]*g-o.n[1]*.028),nn.push(x)}}f(t.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,a+r),f(t.terra,-.06,o.len+.06,-s-.12,-s+.1,a+r-.02,a+r+.07),f(t.terra,-.06,o.len+.06,-s-.08,-s+.06,a+r+.07,a+r+.12);for(const l of[-.05,o.len+.05]){const i=u(l,.55),g=u(l,-s);t.stucco.quad([i[0],a-.05,i[1]],[g[0],a-.05,g[1]],[g[0],a+r-.03,g[1]],[i[0],a-.03,i[1]]),t.stucco.quad([i[0],a-.03,i[1]],[g[0],a+r-.03,g[1]],[g[0],a-.05,g[1]],[i[0],a-.05,i[1]])}}function Ds(t,o,e,n,s,r,a,u){const p=new vs;p.moveTo(-e,n),p.lineTo(-r,n),p.lineTo(-r,a),p.absarc(0,a,r,Math.PI,0,!0),p.lineTo(r,n),p.lineTo(e,n),p.lineTo(e,s),p.lineTo(-e,s),p.lineTo(-e,n);const h=new Rs(p,{depth:u,bevelEnabled:!1,curveSegments:28}),[d,m]=K(t,o,0),c=new Ve().makeBasis(new X(t.az,0,-t.ax),new X(0,1,0),new X(t.ax,0,t.az));return c.setPosition(d,0,m),h.applyMatrix4(c),h}function D0(t,o,e,n,s,r,a,u){const[p,h]=K(o,(e+n)/2,(s+r)/2);t.obox(p,h,o.ax,o.az,n-e,r-s,a,u)}function $3(t){const o=new G0,e=new ho;e.name="architecture";const n=new G0,s={stucco:new G0,painted:new G0,glass:new G0,timber:new G0,timberDark:new G0,ironG:new G0,ironB:new G0,terra:new G0,eaveClay:new G0,roof:new G0,lantern:new G0,ceramic:new G0,rubber:new G0,soffit:new G0,pane:new G0,awning:new G0,shutterG:new G0,coir:new G0,hose:new G0},r=[],a=[],u=[],p=[],h=oe(Ee.origin,Ee.along),d=[];Ye=[],nn=[],za=[];const m=D3();for(const Y of Oi)m.push([ro(Y)]);const c=ya.filter(Y=>!Y.passage||Y.passage==="Calle Elena covered walkway").map(Y=>[ro(Y.ring),...Y.holes.map(ro)]);let f=[];try{f=sr.difference(sr.union(c[0],...c.slice(1)),...m)}catch(Y){console.warn("pilot: clipping failed",Y),f=c.map(Z=>Z)}const l=(Y,Z)=>{for(const ot of ya)if(Ue(Y,Z,ot.ring)){const mt=Cs(ot.id)/4294967296;return ot.floors>=2?5.75+mt*.5:ot.floors===1?3.15+mt*.3:2.6}return 5.9};for(const Y of f){const Z=Y[0];if(Math.abs(Bo(Z))<1.5)continue;let ot=0,mt=0;for(const Mt of Z)ot+=Mt[0],mt+=Mt[1];ot/=Z.length,mt/=Z.length;let Et=l(ot,mt);if(!Ue(ot,mt,Z)){const Mt=Z[0],Dt=Z[1];Et=l((Mt[0]+Dt[0])/2+.01,(Mt[1]+Dt[1])/2+.01)}s.stucco.seed=Cs(String(ot.toFixed(1)))%997/997;const xt=Ot(Cs(ot.toFixed(1)+"/"+mt.toFixed(1)))()<.62,At=Y.map((Mt,Dt)=>{const Rt=Mt.slice(0,-1),Lt=Bo(Rt);return(Dt===0?Lt>0:Lt<0)?Rt:Rt.slice().reverse()});for(const Mt of At)for(let Dt=0;Dt<Mt.length;Dt++){const Rt=Mt[Dt],Lt=Mt[(Dt+1)%Mt.length],n0=Lt[0]-Rt[0],$t=Lt[1]-Rt[1],J=Math.hypot(n0,$t);if(J<.05)continue;const dt=[n0/J,$t/J],ft=[dt[1],-dt[0]],[_t,Kt]=d0(Le,(Rt[0]+Lt[0])/2,(Rt[1]+Lt[1])/2),x0=_t>-2&&_t<32&&Math.abs(Kt)<12?n:s.stucco,q0=Rc(Rt,Lt);q0?R3(s,{p:Rt,d:dt,n:ft,len:J,H:Et},q0==="loggia"):x0.quad([Lt[0],-.02,Lt[1]],[Rt[0],-.02,Rt[1]],[Rt[0],Et,Rt[1]],[Lt[0],Et,Lt[1]],0,-.02);const I0=(Rt[0]+Lt[0])/2+ft[0]*.5,It=(Rt[1]+Lt[1])/2+ft[1]*.5;if(Xi(I0,It))continue;let jt="back";for(const s0 of ko)ks(s0,I0,It).d<s0.front+.6&&(jt="lane");I0>N0.x0&&I0<N0.x1&&It>N0.z0&&It<N0.z1&&(jt="pool");{const s0=It>68?T1:A1,k0=s0[0]-I0,b0=s0[1]-It,P0=Math.hypot(k0,b0);jt==="back"&&P0<30&&(k0*ft[0]+b0*ft[1])/P0>.55&&J>2.5&&(jt="pool")}const e0=co(oo[0],I0,It,.6)||co(oo[1],I0,It,.8)||co(oo[3],I0,It,.8);e0&&(jt="back");const Ut=Ei(I0,It)?Go([...Object.values(s).map(s0=>s0.idx),Ye,nn,a,za]):void 0,c0={p:Rt,q:Lt,d:dt,n:ft,len:J,H:Et,kind:jt};let i0=.2;{const s0=(Rt[0]+Lt[0])/2,k0=(Rt[1]+Lt[1])/2;for(;i0<8&&Ue(s0-ft[0]*i0,k0-ft[1]*i0,Z);)i0+=.2}if(jt==="back"&&!e0&&Mt===At[0]&&J>2.4){const s0=(Rt[0]+Lt[0])/2+ft[0]*1.6,k0=(Rt[1]+Lt[1])/2+ft[1]*1.6;let P0=s0>Cn.x0-12&&s0<Cn.x1+12&&k0>Cn.z0-12&&k0<Cn.z1+12&&!Rr(f,s0,k0);for(const v0 of oo)co(v0,s0,k0,.6)&&(P0=!1);P0&&L3(s,c0,Ot(Cs("b"+Rt[0].toFixed(2)+","+Rt[1].toFixed(2))))}if(jt==="lane"||jt==="pool"){const s0=Ot(Cs(Rt[0].toFixed(2)+","+Rt[1].toFixed(2)));V3(s,c0,s0,a),s0()<.35&&J>2&&u.push({p:Rt,q:Lt,n:ft,top:Math.min(Et,3.2)})}Dt<0||Mt!==At[0]||(xt||jt==="lane"||jt==="pool"?J>.8&&kn(s,c0,i0/2-.05):q0==="loggia"?W3(s,c0):J>.3&&U3(s,c0)),Ut==null||Ut()}if(xt&&Math.abs(Bo(Z))>28&&Ue(ot,mt,Z)){const Mt=Ot(Cs("ch"+ot.toFixed(1))),Dt=ot+(Mt()-.5)*1.5,Rt=mt+(Mt()-.5)*1.5;Ue(Dt,Rt,Z)&&j3(s,Dt,Rt,Et-.1,1.7+Mt()*.5)}try{s.painted.horizontal(At[0],Et,!0,void 0,At.slice(1))}catch{}}const i=t0,g=6.15,x=io;s.painted.horizontal(ve(i,0,x,-z0-.26,z0+.26),rs,!1),D0(s.stucco,i,0,x,-z0-.3,z0+.3,rs,g);const{risers:v,rampLength:w,rampAcross:y}=Oe.level,M=(Y,Z,ot,mt)=>{const Et=ve(i,Y,Z,ot,mt);for(let xt=0;xt<4;xt++){const[At,Mt]=Et[xt],[Dt,Rt]=Et[(xt+1)%4];s.terra.quad([At,0,Mt],[At,Qt,Mt],[Dt,Qt,Rt],[Dt,0,Rt])}s.terra.horizontal(Et,0,!1)};M(v[2]+.04,x,-z0,y[0]),M(Oe.level.rampLength,x,y[0],z0),M(ye.a0,ye.a1,-ye.hw,ye.hw);const S=Qt/v.length;for(let Y=0;Y<2;Y++){const Z=v[Y];D0(s.painted,i,Z,v[Y+1],-z0,y[0],0,(Y+1)*S-.03),D0(s.terra,i,Z+.04,v[Y+1],-z0,y[0],(Y+1)*S-.03,(Y+1)*S),D0(s.painted,i,Z,Z+.04,-z0,y[0],(Y+1)*S-.03,(Y+1)*S+.004)}D0(s.painted,i,v[2],v[2]+.04,-z0,y[0],0,Qt+.004);{const Y=y[0],Z=z0,ot=K(i,0,Y),mt=K(i,0,Z),Et=K(i,w,Y),xt=K(i,w,Z);s.rubber.quad([ot[0],.005,ot[1]],[mt[0],.005,mt[1]],[xt[0],Qt,xt[1]],[Et[0],Qt,Et[1]]),s.painted.quad([ot[0],0,ot[1]],[Et[0],0,Et[1]],[Et[0],Qt,Et[1]],[ot[0],.005,ot[1]])}const z=[];z.push(Ds(i,-.3,z0+.3,0,g,z0-.05,1.72,.3)),z.push(Ds(i,x-.3,z0+.3,Qt-.01,g,1.15,Qt+1.42,.32));for(const[Y,Z]of[[x-.36,x-.3],[x+.02,x+.08]])for(const ot of[-1,1]){const mt=ot<0?-z0:1.15,Et=ot<0?-1.15:z0;D0(s.painted,i,Y,Z,mt,Et,Qt+1.37,Qt+1.45),s.painted.horizontal(ve(i,Y,Z,mt,Et),Qt+1.37,!1)}for(const Y of[-1,1])D0(s.painted,i,x-.36,x+.08,Y*1.15-.04,Y*1.15+.04,Qt+1.37,Qt+1.45);for(const Y of[-1,1])D0(s.painted,i,-.36,-.28,Y*(z0-.05),Y*(z0+.3),1.67,1.75);const b=ye;D0(s.stucco,i,b.a0,b.a1+.3,-b.hw-.3,-b.hw,0,3.4);const k=(Y,Z,ot,mt,Et,xt,At)=>{const Mt=Et>0?Math.min(ot,b.a1-.205):ot;D0(Y,i,Z,Mt,b.hw-Et,b.hw-mt,xt,At),xt>0&&Y.horizontal(ve(i,Z,Mt,b.hw-Et,b.hw-mt),xt,!1)},E=.165;k(s.stucco,b.a0,b.a1+.3,-.3,-E,0,3.4);let D=b.a0;for(const[Y,Z,ot,mt]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const Et=Y-Z,xt=Y+Z;k(s.stucco,D,Et,-E,0,0,3.4),k(s.terra,Et,xt,-E,0,0,Qt+.04);const At=new vs;At.moveTo(-Z,ot),At.quadraticCurveTo(0,ot+2*mt,Z,ot),At.lineTo(Z,3.4),At.lineTo(-Z,3.4),At.closePath();const Mt=new Rs(At,{depth:E,bevelEnabled:!1,curveSegments:16}),[Dt,Rt]=K(i,Y,b.hw);Mt.applyMatrix4(new Ve().makeBasis(new X(i.ax,0,i.az),new X(0,1,0),new X(i.cx,0,i.cz)).setPosition(Dt,0,Rt)),z.push(Mt);for(let Lt=0;Lt<8;Lt++){const n0=1.38+.084*Lt;k(s.ceramic,Y-.04,Y+.04,-E,-E+.012,n0,n0+.081)}D=xt}k(s.painted,11.4,12.16,0,.07,2.52,2.63),k(s.painted,11.36,12.17,0,.1,2.63,2.68),k(s.stucco,D,12.33,-E,0,0,3.4),k(s.stucco,12.71,b.a1+.3,-E,0,0,3.4),k(s.stucco,12.33,12.71,-E,0,0,.82),k(s.stucco,12.33,12.71,-E,0,2.46,3.4),k(s.timberDark,12.33,12.71,-E,-.12,.82,2.46),Wa(s,k,12.52,.38,.85,2.43,.095,!0);const I=Tn.opening/2+Tn.pierWidth/2,A=.075,P=I-Tn.pierWidth/2,q=(P+A)/2,R=Qt+2,L=R-Qt-.06,_=L/2,W=b.a1;for(const Y of[-I,0,I]){const Z=Y===0?A:Tn.pierWidth/2;D0(s.painted,i,W-.13,W+.13,Y-Z,Y+Z,Qt,R),D0(s.painted,i,W-.17,W+.17,Y-Z-.04,Y+Z+.04,R-.055,R)}const j=(Y,Z,ot,mt,Et,xt)=>{const At=Mt=>{const Dt=Math.abs(Mt),Rt=Dt<mt?Dt/mt:1+(Dt-mt)/(ot-mt);return Et+xt*(.74-.26*Math.cos(Rt*Math.PI))};for(const Mt of[!1,!0]){const Dt=new vs,Rt=Mt?.36:.28;Dt.moveTo(-ot,Mt?At(-ot)-.044:Et);for(let J=1;J<=24;J++){const dt=ot*(J/12-1);Dt.lineTo(dt,Mt?At(dt)-.044:Et)}for(let J=24;J>=0;J--){const dt=ot*(J/12-1);Dt.lineTo(dt,At(dt)-(Mt?0:.044))}Dt.closePath();const Lt=new Rs(Dt,{depth:Rt,bevelEnabled:!1}),[n0,$t]=K(i,Y-Rt/2,Z);Lt.applyMatrix4(new Ve().makeBasis(new X(-i.cx,0,-i.cz),new X(0,1,0),new X(i.ax,0,i.az)).setPosition(n0,0,$t)),z.push(Lt)}};j(W,0,b.hw,q,R,.16);for(const Y of[-1,1]){const Z=Y*q,ot=(P-A)/2,mt=Z-.0425,Et=Z+.0425,xt=R+.014;D0(s.ironB,i,W-.151,W-.138,mt,Et,xt,xt+.08),s.ironB.horizontal(ve(i,W-.151,W-.138,mt,Et),xt,!1);const At=(Rt,Lt,n0,$t)=>D0(s.ironB,i,W-Lt,W+Lt,Z+Rt-Lt,Z+Rt+Lt,Qt+n0,Qt+$t);for(const Rt of[-1,1]){At(Rt*(ot-.02),.019,.05,L);const Lt=Rt*(ot-.02)*.63;At(Lt,.011,.05,_-.042),At(Lt,.011,_+.042,L);const[n0,$t]=K(i,W,Z+Lt),J=new Bs(.045,.01,6,16);J.rotateY(Math.atan2(-i.cz,i.cx)).translate(n0,Qt+_,$t),Ye.push(J),At(Rt*(ot-.02)*.31,.009,.05,L);for(const dt of[-1,1]){const ft=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([_t,Kt])=>{const[x0,q0]=K(i,W,Z+Rt*_t);return new X(x0,Qt+_+dt*Kt,q0)});Ye.push(new $n(new Zn(ft),14,.007,5,!1))}}At(0,.01,.05,L);const Mt=Z+Y*(ot-.02),Dt=Z-Y*(ot-.055);D0(s.ironB,i,W-.041,W+.029,Dt-.05,Dt+.05,Qt+_-.15,Qt+_+.025);for(const Rt of[.17,L-.405]){D0(s.ironB,i,W-.031,W+.031,Mt-.049,Mt+.049,Qt+Rt,Qt+Rt+.045);const[Lt,n0]=K(i,W-.028,Mt);Ye.push(Io([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],Lt,Qt+Rt-.02,n0,10))}for(const Rt of[.05,L-.045])D0(s.ironB,i,W-.034,W+.034,Z-ot,Z+ot,Qt+Rt,Qt+Rt+.045)}const F=Ne,U=Qt+2.25;for(const Y of[-1,1]){const Z=(Et,xt,At,Mt,Dt,Rt,Lt)=>D0(Et,i,xt,At,Y>0?Mt:-Dt,Y>0?Dt:-Mt,Rt,Lt);Z(s.stucco,F.a0,F.a1+.3,F.hw,F.hw+.3,0,U),Z(s.painted,F.a0,F.a1+.3,F.hw-.04,F.hw+.34,U,U+.07),Z(s.painted,F.a0+.3,F.a1-.3,F.path,F.path+.1,Qt,Qt+.16);const ot=K(i,Y>0?F.a0+.4:F.a1-.4,Y*F.hw),mt=K(i,Y>0?F.a1-.4:F.a0+.4,Y*F.hw);u.push({p:ot,q:mt,n:[-i.cx*Y,-i.cz*Y],top:U+.05});for(let Et=F.a0+.6;Et<F.a1-.4;Et+=.6){const[xt,At]=K(i,Et,Y*(F.path+F.hw)/2+Y*.05);p.push({x:xt,z:At,nx:i.cx*Y,nz:i.cz*Y,width:F.hw-F.path-.12,lane:"garden",s:Et})}}for(const Y of[-1,1]){const Z=(Et,xt,At,Mt,Dt,Rt,Lt)=>D0(Et,i,xt,At,Y>0?Mt:-Dt,Y>0?Dt:-Mt,Rt,Lt);Z(s.stucco,b.a0,b.a1+.3,b.hw,b.hw+.3,3.4,6.14),Z(s.painted,b.a0,b.a1+.32,b.hw-.025,b.hw+.32,6.14,6.22),Z(s.stucco,b.a1+.1,b.a1+.3,b.hw+.3,F.hw,0,6.14),Z(s.painted,b.a1+.08,b.a1+.32,b.hw+.32,F.hw,6.14,6.22),Z(s.stucco,F.a0,F.a1+.3,F.hw,F.hw+.3,U+.07,6.14),Z(s.painted,F.a0,F.a1+.3,F.hw-.025,F.hw+.32,6.14,6.22);const ot=b.a1-(Y>0?.98:1.38),mt=Y>0?3.63:3.82;Z(s.timberDark,ot-.44,ot+.44,b.hw-.055,b.hw,mt,5.25);for(let Et=0;Et<2;Et++){const xt=ot-.395+.405*Et;Z(s.shutterG,xt,xt+.385,b.hw-.071,b.hw-.055,mt+.04,5.21)}Z(s.terra,ot-.5,ot+.5,b.hw-.2,b.hw,mt-.065,mt),s.painted.horizontal(ve(i,ot-.5,ot+.5,Y*b.hw,Y*(b.hw-.2)),mt-.065,!1);for(let Et=-4;Et<=4;Et++)Z(s.ironB,ot+Et*.11-.009,ot+Et*.11+.009,b.hw-.168,b.hw-.15,mt,mt+.88);Z(s.ironB,ot-.46,ot+.46,b.hw-.18,b.hw-.14,mt+.88,mt+.915);for(const Et of[ot-.46,ot+.44])Z(s.ironB,Et,Et+.02,b.hw-.14,b.hw,mt+.88,mt+.915)}{const ot=(mt,Et,xt,At,Mt,Dt)=>D0(mt,i,27.85-At,27.85+At,-.52+Et,-.52+xt,Mt,Dt);for(const mt of[-1,1]){const Et=mt*.575;ot(s.painted,Math.min(.99*mt,1.54*mt),Math.max(.99*mt,1.54*mt),.14,0,2.56);for(let xt=-3;xt<=3;xt++){const At=Et+xt*.135;ot(s.ironB,At-.013,At+.013,.017,.04,2.3)}for(const xt of[.04,2.26])ot(s.ironB,Et-.415,Et+.415,.021,xt,xt+.04);if(mt<0)for(let xt=0;xt<6;xt++){const At=Et-.405+xt*.135;D0(s.timber,i,27.85+.028,27.85+.075,-.52+At,-.52+At+.133,0,2.3)}}ot(s.painted,-.16,.16,.14,0,2.3),ot(s.painted,-.99,.99,.14,2.3,2.56),j(27.85,-.52,1.27,.575,2.56,.16),D0(s.painted,i,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),D0(s.stucco,i,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const tt=ya.find(Y=>Y.id==="6265201UF1366N_part2");if(tt){const[Y,Z]=[...tt.ring].sort((dt,ft)=>d0(i,...dt)[0]-d0(i,...ft)[0]).slice(0,2).sort((dt,ft)=>d0(i,...dt)[1]-d0(i,...ft)[1]),ot=Z[0]-Y[0],mt=Z[1]-Y[1],Et=Math.hypot(ot,mt),xt=Et/2,At=oe([(Y[0]+Z[0])/2,(Y[1]+Z[1])/2],[mt,-ot]),Mt=(dt,ft,_t,Kt,x0,q0,I0)=>D0(dt,At,ft,_t,Kt,x0,q0,I0),Dt=2.17,Rt=1.08,Lt=4.22,n0=5.7,$t=6.06,J=2.2;z.push(Ds(At,0,xt,0,Lt,Rt,Dt,.32)),Mt(s.stucco,.32,J,-xt,xt,Dt+Rt,$t),s.soffit.horizontal(ve(At,.32,J,-Rt,Rt),Dt+Rt,!1),Mt(s.painted,0,.32,-xt,xt,n0,$t),Mt(s.painted,-.035,.32,-.083,.083,Lt,n0),Mt(s.painted,-.055,0,-xt,xt,n0,n0+.07),Mt(s.painted,-.052,0,-xt,xt,Lt-.1,Lt),Mt(s.ironB,-.065,0,-.054,.054,3.55,3.92),Mt(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),Mt(s.pane,-.342,-.158,-.092,.092,3.51,3.83),Mt(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),Mt(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const dt of[-.092,.092])Mt(s.ironB,-.353,-.329,dt-.012,dt+.012,3.51,3.83);for(const dt of[-1,1]){const ft=(_t,Kt,x0,q0,I0,It,jt)=>Mt(_t,Kt,x0,dt>0?q0:-I0,dt>0?I0:-q0,It,jt);ft(s.stucco,.32,J,Rt,xt,0,Dt+Rt),ft(s.painted,0,.32,xt-.16,xt,Lt,n0),ft(s.timberDark,.12,.32,.083,xt-.16,Lt,n0);for(let _t=0;_t<3;_t++){const Kt=(xt-.3)/3,x0=.12+_t*Kt;if(_t===2){ft(s.timberDark,.065,.12,x0,x0+Kt-.035,Lt+.06,n0-.065);for(let q0=0;q0<18;q0++){const I0=Lt+.092+.074*q0;ft(s.timber,.043,.065,x0+.023,x0+Kt-.058,I0,I0+.042)}}else ft(s.glass,.1,.12,x0,x0+Kt-.035,Lt+.06,n0-.065);_t<2&&ft(s.timberDark,.085,.1,x0,x0+Kt-.035,Lt+.67,Lt+.703)}}for(const dt of[-1,1]){const ft=dt<0?-xt+.16:.083,_t=dt<0?-.083:xt-.16;Mt(s.painted,-.075,.12,ft,_t,Lt,Lt+.045),s.painted.horizontal(ve(At,-.075,0,ft,_t),Lt,!1)}for(let dt=0;dt<16;dt++){const[ft,_t]=K(At,-.589,(dt-7.5)*Et/16),Kt=new Bs(.074,.012,5,9,Math.PI);Kt.rotateY(Math.atan2(-At.cz,At.cx)).translate(ft,$t-.081,_t),nn.push(Kt)}kn(s,{p:Z,d:[-At.cx,-At.cz],n:[-At.ax,-At.az],len:Et,H:$t},1.7)}D0(s.painted,i,F.a1-.032,F.a1+.232,-1.7,F.hw,U,U+.055),M(F.a0,F.a1+.3,-1.7,F.hw),D0(s.painted,i,F.a1,F.a1+.2,-1.7,F.hw,Qt,U),u.push({p:K(i,b.a0+.2,b.hw),q:K(i,b.a1-.2,b.hw),n:[-i.cx,-i.cz],top:3.4}),u.push({p:K(i,b.a1-.2,-b.hw),q:K(i,b.a0+.2,-b.hw),n:[i.cx,i.cz],top:3.4});const ht=[],pt=[],vt=new G0,Nt=new G0,Zt=(Y,Z,ot,mt)=>{const[Et,xt]=K(i,Y,Z),At=new X(-Math.sign(Z)*i.cx,0,-Math.sign(Z)*i.cz),Mt=new Ss().setFromUnitVectors(new X(0,1,0),At),Dt=Io([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);ht.push(Dt.applyQuaternion(Mt).translate(Et,Qt+ot,xt)),ht.push(new xa(mt,14,10).translate(Et+.045*At.x,Qt+ot,xt+.045*At.z))};for(const{side:Y,along:Z,width:ot,height:mt,bays:Et}of Mn){const xt=($t,J,dt,ft,_t,Kt,x0)=>D0($t,i,J,dt,Y*z0-Math.max(Y*ft,Y*_t),Y*z0-Math.min(Y*ft,Y*_t),Qt+Kt,Qt+x0),At=Z-ot/2,Mt=Z+ot/2,Dt=6.55,Rt=Xs/2,Lt=Et[0]-Rt,n0=Et[1]+Rt;for(const[$t,J]of[[0,Lt],[Et[0]+Rt,At-.1],[Mt+.1,Et[1]-Rt],[n0,Dt-.44],[Dt+.44,x]])xt(s.painted,$t,J,-Yn-.06,0,-Qt,2.65);xt(vt,Lt,n0,-.025,.016,-.04,Wo),xt(s.painted,At-.1,Mt+.1,-.3,0,mt+.08,2.65),s.painted.horizontal(ve(i,At-.1,Mt+.1,Y*z0,Y*(z0+.27)),Qt+mt+.08,!1),xt(s.terra,At-.1,Mt+.1,-.26,-.025,0,Wo);for(const $t of Et){const J=$t-Rt,dt=$t+Rt,ft=Yn,_t=Wo;xt(s.terra,J,dt,-ft-.04,-.025,0,_t);const Kt=new vs;Kt.moveTo(-Rt,2.1),Kt.quadraticCurveTo(0,2.32,Rt,2.1),Kt.lineTo(Rt,2.65),Kt.lineTo(-Rt,2.65),Kt.closePath();const x0=new Rs(Kt,{depth:ft+.05,bevelEnabled:!1,curveSegments:18}),[q0,I0]=K(i,$t,Y*z0+Math.min(Y,0)*(ft+.05));x0.applyMatrix4(new Ve().makeBasis(new X(i.ax,0,i.az),new X(0,1,0),new X(i.cx,0,i.cz)).setPosition(q0,Qt,I0));const It=new F0(x0,t.painted);It.castShadow=It.receiveShadow=!0,e.add(It);const jt=Y>0&&$t===Et[1],e0=jt?s.timberDark:s.timber,Xt=(Ut,c0,i0,s0,k0,b0,P0)=>xt(Ut,$t+c0,$t+i0,s0-ft,k0-ft,_t+b0,_t+P0);Xt(s.timberDark,-Rt,Rt,-.07,-.015,0,2.14),Xt(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const Ut of[-1,1])Xt(s.timberDark,Ut*.438-.023,Ut*.438+.023,-.016,.036,0,2.045),Xt(e0,Ut*.373-.036,Ut*.373+.036,.007,.026,.02,1.98);for(const Ut of[.02,.82,1.9])Xt(e0,-.34,.34,.007,.026,Ut,Ut+.08);for(let Ut=0;Ut<6;Ut++){const c0=-.33+Ut*.11,i0=e0.seed;for(const[s0,k0]of[[.1,.82],[.9,1.9]])jt&&(e0.seed=-(k0-s0)),Xt(e0,c0,c0+.106,.008,.017,s0,k0);e0.seed=i0}Xt(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const Ut of[-.11,0,.11]){const[c0,i0]=K(i,$t+Ut,Y*(z0+ft-.034));pt.push(new mo(.011,.011,.36,10).translate(c0,Qt+_t+1.36,i0));for(const P0 of[1.19,1.53]){const[v0,B0]=K(i,$t+Ut,Y*(z0+ft-.023));Ye.push(new xa(.017,10,6).translate(v0,Qt+_t+P0,B0))}const[s0,k0]=K(i,$t,Y*(z0+ft-.051)),b0=new Ss().setFromUnitVectors(new X(0,1,0),new X(i.ax,0,i.az));pt.push(new mo(.01,.01,.36,10).applyQuaternion(b0).translate(s0,Qt+_t+1.36+Ut,k0))}if(Zt($t-.32,Y*(z0+ft-.025),_t+.86,.03),jt)xt(s.terra,$t-.307,$t+.307,-.82,-.203,_t,_t+.004);else{xt(s.painted,$t-.37,$t+.37,-.82,-.14,_t,_t+.004);const Ut=(c0,i0)=>{const s0=Y*(z0+i0);Nt.horizontal(ve(i,c0-.035,c0+.035,s0-.035,s0+.035),Qt+_t+.006,!0,(k0,b0)=>{const[P0,v0]=d0(i,k0,b0);return[.5-Y*(P0-c0)/.07,.5+Y*(v0-s0)/.07]})};for(let c0=0;c0<10;c0++)Ut($t+(c0-4.5)*.073,.18);for(const c0 of[-1,1])for(let i0=1;i0<=8;i0++)Ut($t+c0*.3285,.18+i0*.073)}xt(s.coir,$t-.29,$t+.29,-.81,-.22,_t+.004,_t+.019),xt(s.painted,J,J+.022,-.46,-.38,1.16,1.25)}xt(s.timberDark,At-.1,Mt+.1,-.25,-.19,Wo,mt+.08);for(const $t of[At-.1,Mt])xt(s.timberDark,$t,$t+.1,-.19,-.135,Wo,mt),xt(s.timber,$t+.016,$t+.084,-.135,-.128,Wo,mt);xt(s.timberDark,At-.1,Mt+.1,-.19,-.135,mt,mt+.08),xt(s.timber,At-.084,Mt+.084,-.135,-.128,mt,mt+.064);for(const $t of[At,Z]){const J=$t+ot/2;xt(s.timberDark,$t+.004,J-.004,-.19,-.16,Wo+.004,mt);for(const[dt,ft]of[[.12,.79],[.9,mt-.1]]){const _t=(x0,q0)=>{const I0=$t+.06+x0,It=J-.06-x0,jt=dt+x0,e0=ft-x0,Xt=(c0,i0)=>{const[s0,k0]=K(i,c0,Y*(z0+q0));return[s0,Qt+i0,k0]},Ut=[Xt(I0,jt),Xt(It,jt),Xt(It,e0),Xt(I0,e0)];return Y===1?Ut.reverse():Ut};let Kt=_t(0,.16);for(const[x0,q0]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const I0=_t(x0,q0);for(let It=0;It<4;++It){const jt=(It+1)%4;(x0===.028||x0===.037?s.timber:s.timberDark).quad(Kt[It],Kt[jt],I0[jt],I0[It])}Kt=I0}s.timber.quad(Kt[0],Kt[1],Kt[2],Kt[3],$t,dt)}}for(const $t of[-.042,.042])for(const J of[.24,.85,1.81]){const[dt,ft]=K(i,Z+$t,Y*(z0+.154));ht.push(Io([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],dt,Qt+J-.03,ft,10))}Zt(Z+Y*(ot/2-.042),Y*(z0+.16),.85,.021),xt(s.painted,Dt-.44,Dt+.44,-.3,0,0,.97),xt(s.painted,Dt-.44,Dt+.44,-.3,0,2.08,2.65),s.painted.horizontal(ve(i,Dt-.44,Dt+.44,Y*z0,Y*(z0+.17)),Qt+2.08,!1),xt(s.terra,Dt-.46,Dt+.46,-.25,.065,.96,1),s.terra.horizontal(ve(i,Dt-.46,Dt+.46,Y*z0,Y*(z0-.065)),Qt+.96,!1),xt(s.timberDark,Dt-.44,Dt+.44,-.25,-.17,1,2.08),vo(s,xt,Dt-.44,Dt,1,2.08,-.16,s.timberDark),vo(s,xt,Dt,Dt+.44,1,2.08,-.16,s.timberDark),xt(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const $t of[5.575,5.876])xt(s.painted,$t,$t+.029,0,.019,.17,.45);for(const $t of[.17,.422])xt(s.painted,5.604,5.876,0,.019,$t,$t+.028);for(let $t=0;$t<10;$t++){const J=.198+.0224*$t;xt(s.painted,5.604,5.876,.004,.014,J,J+.019)}}const Vt=new F0(Hs(pt),t.ironGreen);Vt.name="elena-door-grilles",Vt.castShadow=Vt.receiveShadow=!0,e.add(Vt);const E0=new F0(Hs(ht),t.brass);E0.name="elena-brass-knobs",e.add(E0);const A0=Oe.signs[0],[Z0,o0]=K(i,Math.min(A0.along,w-A0.width/2-.05),z0);d.push({x:Z0,z:o0,y:Qt+A0.up,nx:-i.cx,nz:-i.cz,text:A0.text.join(" "),w:A0.width});const Jt=Oe.hatch;D0(s.painted,i,Jt.along-Jt.width/2,Jt.along+Jt.width/2,z0-.025,z0,Jt.up-Jt.height/2,Jt.up+Jt.height/2);const Pt=new G0;g1(s,i,Oe.lantern.along,rs,Pt);const[u0,y0]=K(i,Oe.lantern.along,0),ce=new F0(Io([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],u0,rs-.386,y0,16),t.ceramicWhite);ce.name="elena-unlit-globe",e.add(ce);{const Y=K(i,-.3,z0+.3),Z=K(i,-.3,-z0-.3),ot=Z[0]-Y[0],mt=Z[1]-Y[1],Et=Math.hypot(ot,mt),xt=[ot/Et,mt/Et];kn(s,{p:Y,d:xt,n:[xt[1],-xt[0]],len:Et,H:g})}{const Y=Xe.gateway,Z=Y.opening[1],ot=Y.thickness/2,mt=new vs;mt.moveTo(-Z-.16,0),mt.lineTo(-Z,0),mt.lineTo(-Z,Y.archSpring),mt.absellipse(0,Y.archSpring,Z,Y.archCrown-Y.archSpring,Math.PI,0,!0,0),mt.lineTo(Z,0),mt.lineTo(Z+.16,0),mt.lineTo(Z+.16,Y.top-.13),mt.quadraticCurveTo(0,Y.top+.13,-Z-.16,Y.top-.13);const Et=new Rs(mt,{depth:Y.thickness,bevelEnabled:!1,curveSegments:24});Et.rotateY(Math.atan2(Ge.ax,Ge.az));const[xt,At]=K(Ge,-ot,0);Et.translate(xt,0,At),z.push(Et);const Mt=new vs,Dt=Y.top-.13;Mt.moveTo(-.98,Dt-.02),Mt.quadraticCurveTo(0,Dt+.27,.98,Dt-.02),Mt.lineTo(.98,Dt+.065),Mt.quadraticCurveTo(0,Dt+.355,-.98,Dt+.065);const Rt=new Rs(Mt,{depth:.42,bevelEnabled:!1,curveSegments:24}),[Lt,n0]=K(Ge,-.21,0);Rt.rotateY(Math.atan2(Ge.ax,Ge.az)).translate(Lt,0,n0),z.push(Rt);for(const[It,jt,e0]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const Xt=e0/2;D0(s.ironB,Ge,It-Xt,It+Xt,jt-Xt,jt+Xt,0,.004),D0(s.rubber,Ge,It-Xt+.011,It+Xt-.011,jt-Xt+.011,jt+Xt-.011,.004,.007),D0(s.ironB,Ge,It-.016,It+.016,jt-.04,jt+.04,.007,.009)}for(const It of Y.points){const jt=d0(Ge,It[0],It[1])[1],e0=Math.sign(jt),Xt=(v0,B0,xe,Pe,ze,M0,H0)=>D0(v0,Ge,B0,xe,Math.min(Pe*e0,ze*e0),Math.max(Pe*e0,ze*e0),M0,H0);Xt(s.stucco,-ot,ot,Z+.15,Math.abs(jt),0,Y.height),Xt(s.painted,-ot-.025,ot+.025,Z+.14,Math.abs(jt),1.99,2.06);for(let v0=0;v0<=8;v0++){const B0=-.9+.091*v0,xe=v0===0||v0===8?.018:.009;Xt(s.ironG,B0-xe,B0+xe,Z-.044,Z-.016,.045,1.99)}for(const v0 of[.045,.26,1.01,1.78,1.96])Xt(s.ironG,-.92,-.15,Z-.05,Z,v0,v0+.032);for(const v0 of[.23,1.54])Xt(s.ironB,-.22,-.1,Z-.06,Z+.04,v0,v0+.07);const Ut=e0>0?1.36:1.15;Xt(s.painted,.13,8.75,Ut,Ut+.18,0,e0>0?2.78:1.88),Xt(s.painted,.13,8.75,Ut-.025,Ut+.205,1.87,1.94);const c0=e0>0?2.55:1.02,i0=e0>0?1.62:1.07;Xt(s.timberDark,c0,c0+i0,Ut-.03,Ut,.62,2.02);for(let v0=0;v0<28;v0++)Xt(s.timber,c0,c0+i0,Ut-.045,Ut-.03,.63+v0*.049,.67+v0*.049);Xt(s.painted,c0-.065,c0+i0+.065,Ut-.22,Ut,.51,.6),Xt(s.terra,c0-.08,c0+i0+.08,Ut-.24,Ut,.6,.635);for(let v0=0;v0<=12;v0++){const B0=c0+i0*v0/12;Xt(s.ironG,B0-.011,B0+.011,Ut-.212,Ut-.19,.63,2.07)}for(const v0 of[.7,1.46,2.04]){Xt(s.ironG,c0,c0+i0,Ut-.22,Ut-.18,v0,v0+.028);for(const B0 of[c0,c0+i0])Xt(s.ironG,B0-.012,B0+.012,Ut-.2,Ut,v0,v0+.028)}for(const v0 of[1.3,2.2,4.7,5.6,6.5,7.4])Xt(s.painted,v0-.4,v0+.4,.79,Ut,0,.31),Xt(s.coir,v0-.36,v0+.36,.84,Ut-.05,.31,.32);const[s0,k0]=K(Ge,.16,e0*1.01),[b0,P0]=K(Ge,.16,e0*2.38);u.push({p:[s0,k0],q:[b0,P0],n:[-Ge.ax,-Ge.az],top:2.42,base:1.65})}const $t=Sa.walls.find(It=>It.id==="elena-north-corner-patio-wall");for(let It=0;It<2;It++){const jt=$t.points[It],e0=$t.points[It+1],Xt=Math.hypot(e0[0]-jt[0],e0[1]-jt[1]),Ut=[(e0[0]-jt[0])/Xt,(e0[1]-jt[1])/Xt],c0=[Ut[1],-Ut[0]],i0={p:jt,d:Ut,n:c0,H:$t.height},s0=Ho(i0);s0(s.stucco,It===1?.012:-.12,Xt,-$t.thickness,0,0,$t.height),s0(s.painted,-.14,Xt+.14,-$t.thickness-.03,.04,$t.height,$t.height+.065);const k0=(b0,P0=0)=>[jt[0]+b0*Ut[0]+P0*c0[0],jt[1]+b0*Ut[1]+P0*c0[1]];if(It)B3(s,i0,e,t,a,ba.lamp.out+$t.thickness/2);else{const{centre:b0,y:P0,tileW:v0,words:B0,gap:xe}=ba.sign,[Pe,ze]=k0(b0-.04);d.push({x:Pe,z:ze,y:P0,nx:c0[0],nz:c0[1],text:B0.join(" "),w:B0.join("").length*v0+2*xe});const M0=$t.doors[0],H0=Math.hypot(M0.at[0]-jt[0],M0.at[1]-jt[1]);for(let le=0;le<10;le++){const Ae=H0+M0.width*(le/10-.5);s0(s.timberDark,Ae,Ae+M0.width/10-.003,0,.046,0,M0.height)}s0(s.ironB,H0-.07,H0-.035,.04,.1,1.07,1.14)}for(const b0 of ba.climbers.filter(P0=>P0.segment===It))u.push({p:k0(b0.from),q:k0(b0.to),n:c0,top:b0.base+b0.height-.17,base:b0.base,stemAt:It===0?.36:void 0})}const J=Ee.doorWidth/2;D0(s.painted,h,-2.5/2,Ee.wallWidth/2,-.09,.09,0,Ee.wallHeight+Ee.rise);const dt=s.painted.seed,ft=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const It of Ee.steps){D0(s.painted,h,-It.width/2,It.width/2,It.front,It.back,0,It.top-.02),D0(s.painted,h,-It.width/2+.001,It.width/2-.001,It.front+.002,It.back-.001,It.top-.02,It.top-.003);for(let jt=0;jt<6;jt++){const e0=It.width*(jt/6-.5);D0(s.terra,h,e0,e0+It.width/6-.004,It.front,It.back-.004,It.top-.02,It.top)}}s.painted.seed=dt,s.terra.seed=ft;{const{height:It,ring:jt}=Ee.bed,[e0,Xt]=Ee.steps,[Ut,c0]=d0(h,jt[0][0],jt[0][1]),[i0,s0]=d0(h,...K(_0,0,.92)),k0=Xt.width/2,b0=e0.width/2+.14,P0=-.18/2,v0=(M0,H0)=>K(h,M0,H0),B0=[v0(k0,P0),v0(k0,Xt.back),v0(k0,e0.back),v0(b0-.003,e0.back),v0(b0-.003,s0-.003),v0(i0,s0-.003),v0(i0,P0)],xe=(M0,H0,le)=>s.painted.quad([H0[0],le,H0[1]],[M0[0],le,M0[1]],[M0[0],It,M0[1]],[H0[0],It,H0[1]]);xe(B0[1],B0[2],Xt.top-.02);for(let M0=2;M0<B0.length-1;M0++)xe(B0[M0],B0[M0+1],M0===2?e0.top-.02:-.012);const Pe=It-.06,ze=[v0(b0+.035,c0+.105),v0(b0+.035,e0.back+.035),v0(Ut+.014,e0.back+.035),v0(Ut+.014,P0-.11),v0(i0-.06,P0-.11),v0(i0-.06,c0+.105)];s.painted.horizontal(B0,It,!0,void 0,[ze]);for(let M0=0;M0<ze.length;M0++)xe(ze[M0],ze[(M0+1)%ze.length],Pe);s.coir.horizontal(ze,Pe)}{const{ring:It,height:jt}=Ee.eastPlanter,[,,[e0],[,Xt],[Ut]]=It.map(([M0,H0])=>d0(h,M0,H0)),[c0,i0,s0]=Ee.steps,k0=-i0.width/2,b0=-.18/2,P0=(M0,H0)=>K(h,M0,H0),v0=Ut+.12,B0=[P0(k0,b0),P0(k0,s0.front),P0(k0,i0.back-.004),P0(k0,c0.back),P0(-c0.width/2,c0.back),P0(e0,c0.back),P0(e0,Xt+.03),P0(e0-.009,Xt+.009),P0(e0-.03,Xt),P0(v0,Xt),P0(v0,-1.119),P0(Ut-.018,-1.119),P0(Ut-.018,b0),P0(-2.5/2,b0)],xe=(M0,H0,le)=>{for(let Ae=0;Ae<le;Ae++){const[De,$e]=M0[Ae],[ge,C]=M0[(Ae+1)%M0.length],G=H0[Ae]??-.012;G>=jt||s.painted.quad([De,G,$e],[ge,G,C],[ge,jt,C],[De,jt,$e])}};xe(B0,[s0.top,i0.top-.02,i0.top,c0.top-.02],B0.length-1);const Pe=[P0(Ut+.1,Xt+.12),P0(e0,Xt+.12),P0(e0,b0-.09),P0(Ut+.1,b0-.09)];s.painted.horizontal(B0,jt,!0,void 0,[Pe]);const ze=jt-.065;xe(Pe,Pe.map(()=>ze),Pe.length),s.coir.horizontal(Pe,ze)}{const It=Ee.rise,jt=It+Ee.doorHeight,e0=J-.054,Xt=e0-.077,Ut=s.timberDark,c0=Ut.seed,i0=(M0,H0,le)=>{const[Ae,De]=K(h,M0,H0);return[Ae,le,De]},s0=[[It+.009,It+.124],[It+.67,It+.819],[jt-.168,jt-.079]];D0(Ut,h,-J,J,-.098,-.086,It,jt);for(const[M0,H0]of[[s0[0][1],s0[1][0]],[s0[1][1],s0[2][0]]]){const le=H0-M0,Ae=Qt+Wo+.1;Ut.seed=-le;for(let De=0;De<4;De++){const $e=Xt*(De*.5-1),ge=$e+Xt*.5,C=(B,V)=>[De%2?.106-B:B,Ae+(De<2?V:le-V)],G=(B,V,N,O,$,H)=>Ut.quadUV(i0(B,V,M0),i0(B,V,H0),i0(O,$,H0),i0(O,$,M0),C(N,0),C(N,le),C(H,le),C(H,0));G($e,-.098,0,$e+.005,-.108,.003),G($e+.005,-.108,.003,ge-.005,-.108,.103),G(ge-.005,-.108,.103,ge,-.098,.106)}}Ut.seed=c0;for(const M0 of[-1,1]){const H0=(le,Ae,De,$e)=>D0(Ut,h,M0>0?le:-Ae,M0>0?Ae:-le,De,-.097,It,$e);H0(Xt,e0,-.13,jt-.079),H0(e0+.009,J,-.125,jt-.046),H0(e0+.017,e0+.032,-.142,jt-.061)}D0(Ut,h,-J,J,-.125,-.097,jt-.046,jt),D0(Ut,h,-e0-.032,e0+.032,-.142,-.097,jt-.061,jt-.046),Ut.horizontal(ve(h,-e0-.032,e0+.032,-.142,-.098),jt-.061,!1);for(const[M0,H0]of s0){const le=(Ae,De,$e,ge)=>Ut.quadUV(i0(-Xt,De,Ae),i0(-Xt,ge,$e),i0(Xt,ge,$e),i0(Xt,De,Ae),[Ae,0],[$e,0],[$e,2*Xt],[Ae,2*Xt]);le(M0,-.098,M0,-.124),le(M0,-.124,M0+.007,-.13),le(M0+.007,-.13,H0-.007,-.13),le(H0-.007,-.13,H0,-.124),le(H0,-.124,H0,-.098)}const k0=-e0+.041,b0=It+.81;D0(s.ironB,h,k0-.017,k0+.017,-.141,-.128,b0-.126,b0+.058),D0(s.ironB,h,k0-.009,k0+.009,-.18,-.139,b0-.009,b0+.009),D0(s.ironB,h,k0-.012,k0+.079,-.184,-.17,b0-.009,b0+.009);const[P0,v0]=K(h,k0+.049,-.129),B0=new X(-h.cx,0,-h.cz),xe=new Ss().setFromUnitVectors(new X(0,1,0),B0),Pe=Io([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Ye.push(Pe.applyQuaternion(xe).translate(P0,b0-.091,v0));for(const M0 of[-J-Ee.frame.width,J])D0(s.painted,h,M0,M0+Ee.frame.width,-.15,.1,0,2.36);D0(s.painted,h,-J,J,-.15,.1,jt,2.36),s.painted.horizontal(ve(h,-J,J,-.15,-.125),jt,!1);const ze=(M0,H0,le,Ae,De)=>{const $e=C=>{const G=M0*(C/8-1),B=.0275*(1+Math.cos(Math.PI*G/M0)),V=(N,O)=>{const[$,H]=K(h,G,N);return[$,O+B,H]};return[V(H0-.06,Ae),V(-H0,Ae),V(-H0,le),V(H0-.06,le)]};let ge=$e(0);s.painted.quad(ge[0],ge[1],ge[2],ge[3]);for(let C=1;C<=16;C++){const G=$e(C);for(let B=De?0:1;B<4;B++){const V=(B+1)%4;s.painted.quad(ge[B],G[B],G[V],ge[V])}ge=G}s.painted.quad(ge[3],ge[2],ge[1],ge[0])};ze(Ee.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),ze(Ee.frame.copingHalfWidth,.205,2.34,2.395,!0)}const _t=Sa.walls.find(It=>It.id==="cervantes-north-garden-wall-west"),[Kt,x0]=_t.points,q0=oe(x0,[Kt[0]-x0[0],Kt[1]-x0[1]]),I0=Math.hypot(Kt[0]-x0[0],Kt[1]-x0[1]);D0(s.painted,q0,0,I0,-.11,.11,0,_t.height+$0),D0(s.painted,q0,0,I0,-.14,.14,_t.height+$0,_t.height+$0+.065);for(const It of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])u.push({p:K(q0,It,-.13),q:K(q0,It+2.12,-.13),n:[-q0.cx,-q0.cz],top:2.75,base:1.25});for(const It of[-.535,-.175])D0(s.ironB,_0,-1.015,-.665,It-.175,It+.175,0,.004),D0(o,_0,-1.004,-.676,It-.164,It+.164,.004,.006);no.forEach((It,jt)=>{const e0=$0*(jt+1)/no.length,[Xt,Ut,c0,i0]=ve(_0,It,no[jt+1]??Je,.02,.78),s0=(k0,b0,P0=0)=>s.painted.quad([k0[0],P0,k0[1]],[b0[0],P0,b0[1]],[b0[0],e0,b0[1]],[k0[0],e0,k0[1]],0,P0);s0(Ut,Xt),s0(i0,c0),s0(Xt,i0,$0*jt/no.length),jt===no.length-1&&s0(c0,Ut),D0(o,_0,It-.016,It+.095,.01,.78,e0-.043,e0+.004)})}P3(s,t,e,d,u);const m0=Ie,Y0=6.05;D0(s.stucco,m0,So,so,-de-.3,-de,0,Y0),D0(s.stucco,m0,So,so,de,de+.3,0,Y0),D0(s.painted,m0,So,so,-de,de,Eo,Eo+.25),D0(s.stucco,m0,So,so,-de-.3,de+.3,Y0-.2,Y0),s.soffit.horizontal(ve(m0,So,so,-de,de),Eo,!1),z.push(Ds(m0,So-.3,de+.3,0,Y0,de-.1,$0+1.48,.3)),z.push(Ds(m0,so-.3,de+.3,0,Y0,1.1,$0+1.73,.3));{const[Y,Z]=K(m0,3.4,0);g1(s,m0,3.4,Eo),r.push({x:Y,y:Eo-.39,z:Z}),a.push({x:Y,y:Eo-.39,z:Z,hanging:!0});const ot=K(m0,So-.3,-de-.3),mt=K(m0,So-.3,de+.3),Et=mt[0]-ot[0],xt=mt[1]-ot[1],At=Math.hypot(Et,xt),Mt=[Et/At,xt/At];kn(s,{p:ot,d:Mt,n:[-m0.ax,-m0.az],len:At,H:Y0});const Dt=K(m0,1.68,de-.01);d.push({x:Dt[0],y:$0+1.74,z:Dt[1],nx:-m0.cx,nz:-m0.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const Rt of[-1,1]){const Lt=(n0,$t,J,dt,ft,_t,Kt)=>D0(n0,m0,$t,J,Rt*de-Math.max(Rt*dt,Rt*ft),Rt*de-Math.min(Rt*dt,Rt*ft),$0+_t,$0+Kt);Lt(s.painted,So,7.1,0,.045,0,.14),Lt(s.timberDark,2.24,3.96,0,.084,0,2.3),Lt(s.painted,2.18,4.02,0,.26,0,.095),Lt(s.terra,2.23,3.97,.08,.24,.095,.11);for(const n0 of[2.33,3.11]){Lt(s.timber,n0,n0+.76,.084,.11,.11,2.22);for(const[$t,J]of[[.2,.86],[.97,2.13]])Lt(s.timberDark,n0+.08,n0+.68,.11,.132,$t,J),Lt(s.timber,n0+.11,n0+.65,.132,.145,$t+.035,J-.035)}for(const n0 of[3.02,3.16])Lt(s.ironB,n0,n0+.034,.11,.19,.92,.98);Lt(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let n0=0;n0<18;n0++)Lt(s.timber,5.16,5.88,.035,.056,1.04+.055*n0,1.08+.055*n0);Lt(s.terra,5.08,5.96,0,.13,.96,1)}}{const Y=ko.find(n0=>n0.id==="miguel-inner"),Z=Y.pts[Y.pts.length-2],ot=Y.pts[Y.pts.length-1],mt=oe(Z,[ot[0]-Z[0],ot[1]-Z[1]]),Et=Math.hypot(ot[0]-Z[0],ot[1]-Z[1]);z.push(Ds(mt,Et-.6,2.6,0,3.6,.85,$0+2,.35));for(const n0 of[-1,1]){const $t=(ft,_t,Kt,x0,q0,I0,It)=>D0(ft,be,_t,Kt,n0>0?x0:-q0,n0>0?q0:-x0,$0+I0,$0+It);$t(s.painted,-.36,fo-.94,1.27,1.55,0,3.4),$t(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const ft of[1.14,1.85]){for(const[_t,Kt]of[[.12,.84],[.95,2.15]])$t(s.timber,ft,ft+.65,1.18,1.2,_t,Kt);$t(s.ironB,ft+.53,ft+.58,1.13,1.19,.89,.95)}$t(s.painted,1.03,2.63,1.03,1.265,0,.08);const J=K(be,fo-1,n0*.54),dt=K(be,fo-1,n0*1.7);u.push({p:J,q:dt,n:[-be.ax,-be.az],top:3.28,base:2.48})}s.soffit.horizontal(ve(be,-.35,fo,-1.27,1.27),Eo,!1),D0(s.painted,be,-.35,fo,-1.4,1.4,Eo,Eo+.24);for(const n0 of[2.55,7.35])g1(s,be,n0,Eo);for(const n0 of[-1,1]){const $t=1.27*n0,J=Math.min($t,$t-n0*.05),dt=Math.max($t,$t-n0*.05);D0(s.timberDark,be,6.35,7.26,J,dt,$0,$0+2.14);for(let ft=0;ft<3;ft++)D0(s.timber,be,6.43,7.18,J-.02,dt+.02,$0+.16+ft*.63,$0+.71+ft*.63)}z.push(Ds(be,fo-1.18,1.55,0,4,1.05,$0+1.68,.24));const xt=K(mt,Et-.6,2.6),At=K(mt,Et-.6,-2.6),Mt=At[0]-xt[0],Dt=At[1]-xt[1],Rt=Math.hypot(Mt,Dt),Lt=[Mt/Rt,Dt/Rt];kn(s,{p:xt,d:Lt,n:[Lt[1],-Lt[0]],len:Rt,H:3.6})}const J0=(Y,Z)=>{const[ot,mt]=d0(_0,Y,Z);return ot>-.95&&ot<4.3&&mt<0},ie=(Y,Z)=>Rr(f,Y,Z),W0=(Y,Z)=>co(oo[1],Y,Z,.35)||co(oo[2],Y,Z,.35)||co(oo[3],Y,Z,.35)||co(oo[0],Y,Z,.1);for(const Y of ko){let Z=0;for(let ot=0;ot+1<Y.pts.length;ot++){const mt=Y.pts[ot],Et=Y.pts[ot+1],xt=Math.hypot(Et[0]-mt[0],Et[1]-mt[1]),At=[(Et[0]-mt[0])/xt,(Et[1]-mt[1])/xt];for(const Mt of[-1,1]){const Dt=[-At[1]*Mt,At[0]*Mt],Rt=.3;let Lt=null,n0=null;const $t=dt=>{if(Lt===null)return;const ft=Lt,_t=dt,Kt=mt[0]+At[0]*((ft+_t)/2)+Dt[0]*(Y.hw+.06),x0=mt[1]+At[1]*((ft+_t)/2)+Dt[1]*(Y.hw+.06),q0=gc(Kt,x0);if(Y.id==="cervantes"&&Mt>0&&(ot===2||ot===1&&ft>xt-1.3)){Lt=null;return}if(Y.id==="cervantes"&&ot===1&&Mt<0&&Math.abs(_t-12.6)<.01&&ft<11.28){const I0=(b0,P0,v0)=>[mt[0]+At[0]*b0+Dt[0]*P0,v0,mt[1]+At[1]*b0+Dt[1]*P0],It=[[ft,.75,.87,q0+.2],[11.28,.75,.87,q0+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([b0,P0,v0,B0])=>[I0(b0,P0,0),I0(b0,v0,0),I0(b0,P0,B0),I0(b0,v0,B0)]),[jt,e0,Xt,Ut]=It[0];s.painted.quad(e0,jt,Xt,Ut);for(let b0=1;b0<It.length;b0++){const[P0,v0,B0,xe]=It[b0-1],[Pe,ze,M0,H0]=It[b0];s.painted.quad(P0,Pe,M0,B0),s.painted.quad(ze,v0,xe,H0),s.painted.quad(xe,B0,M0,H0)}const[c0,i0,s0,k0]=It[It.length-1];s.painted.quad(c0,i0,k0,s0),Lt=null;return}if(Y.id==="cervantes"&&ot===2){const I0=(jt,e0,Xt)=>[mt[0]+At[0]*jt+Dt[0]*e0,Xt,mt[1]+At[1]*jt+Dt[1]*e0],It=[ft,...ft<Je&&_t>Je?[Je]:[],_t];for(let jt=1;jt<It.length;jt++){const e0=It[jt-1],Xt=It[jt],Ut=.18+$0*Math.min(1,e0/Je),c0=.18+$0*Math.min(1,Xt/Je),i0=Mt>0?.75:.87,s0=1.62-i0;s.painted.quad(I0(e0,i0,Ut),I0(e0,s0,Ut),I0(Xt,s0,c0),I0(Xt,i0,c0)),s.painted.quad(I0(e0,i0,0),I0(e0,i0,Ut),I0(Xt,i0,c0),I0(Xt,i0,0)),s.painted.quad(I0(Xt,s0,0),I0(Xt,s0,c0),I0(e0,s0,Ut),I0(e0,s0,0))}Lt=null;return}s.painted.obox(Kt,x0,At[0],At[1],_t-ft,.12,0,q0+.2),Lt=null},J=dt=>{if(n0===null)return;const ft=n0,_t=dt;if(_t-ft>.5){const Kt=Y.front+.13,x0=mt[0]+At[0]*((ft+_t)/2)+Dt[0]*Kt,q0=mt[1]+At[1]*((ft+_t)/2)+Dt[1]*Kt,I0=ot===2&&Mt<0&&Math.abs(ft-4.2)<.01&&_t===xt,It=Y.id==="cervantes"&&(I0||b1(x0,q0))?Go([s.stucco.idx,s.painted.idx]):void 0,jt=1.85;s.stucco.obox(x0,q0,At[0],At[1],_t-ft,.26,-.02,jt),s.painted.obox(x0,q0,At[0],At[1],_t-ft+.02,.32,jt,jt+.06),s.painted.obox(x0,q0,At[0],At[1],_t-ft,.2,jt+.06,jt+.12),It==null||It();const e0=[mt[0]+At[0]*ft+Dt[0]*Y.front,mt[1]+At[1]*ft+Dt[1]*Y.front],Xt=[mt[0]+At[0]*_t+Dt[0]*Y.front,mt[1]+At[1]*_t+Dt[1]*Y.front];u.push({p:e0,q:Xt,n:[-Dt[0],-Dt[1]],top:jt+.1})}n0=null};for(let dt=0;dt<xt;dt+=Rt){const ft=dt+Rt/2,_t=mt[0]+At[0]*ft+Dt[0]*(Y.hw+.06),Kt=mt[1]+At[1]*ft+Dt[1]*(Y.hw+.06);let x0=!ie(_t,Kt)&&!W0(_t,Kt);for(const B0 of ko)B0!==Y&&ks(B0,_t,Kt).d<B0.hw+.1&&(x0=!1);for(const B0 of oo)co(B0,_t,Kt,.05)&&(x0=!1);_t>N0.x0&&_t<N0.x1&&Kt>N0.z0&&Kt<N0.z1&&(x0=!1);const q0=Y.id==="pool-link"||Y.id==="elena-north"&&ft<uc+8.8,I0=Y.id==="cervantes"&&Mt>0&&Math.abs(d0(h,_t,Kt)[0])<.72,It=Y===mc||Y===K1&&(ot>0||ft>29.6||ft<(Mt>0?18.6:10)),jt=Y.id==="cervantes"&&Mt<0&&J0(_t,Kt);(I0||q0||It||jt)&&(x0=!1);const e0=Y.id==="cervantes"&&b1(_t,Kt);x0&&!e0&&Lt===null&&(Lt=dt),(!x0||e0)&&$t(dt);const Xt=mt[0]+At[0]*ft+Dt[0]*(Y.front+.15),Ut=mt[1]+At[1]*ft+Dt[1]*(Y.front+.15);let c0=!ie(Xt,Ut)&&!W0(Xt,Ut)&&!_1(Xt,Ut,.3);for(const B0 of ko)B0!==Y&&ks(B0,Xt,Ut).d<B0.front+.05&&(c0=!1);Math.hypot(Xt+145.08,Ut-52.69)<3.3&&(c0=!1),(It||jt||q0||Y.id==="elena-north"&&Mt>0&&ft>33||Y.id==="cervantes"&&Mt>0&&Z+ft>12.5)&&(c0=!1),c0&&n0===null&&(n0=dt),c0||J(dt);const i0=(Y.hw+.15+Y.front)/2,s0=mt[0]+At[0]*ft+Dt[0]*i0,k0=mt[1]+At[1]*ft+Dt[1]*i0,[b0,P0]=d0(_0,s0,k0);!(b0>-.8&&b0<4.2&&P0<-.7&&P0>-3)&&x0&&!ie(s0,k0)&&!_1(s0,k0,.1)&&Math.round(ft/Rt)%2===0&&p.push({x:s0,z:k0,nx:Dt[0],nz:Dt[1],width:Y.front-Y.hw-.2,lane:Y.id,s:Z+ft})}$t(xt),J(xt)}Z+=xt}}s.painted.obox((N0.x0+N0.x1)/2,N0.z1+.1,1,0,N0.x1-N0.x0,.2,0,.5),A3(s),Wl(s),jl(e,t);const U0=(Y,Z,ot=!0,mt="")=>{if(!Y.vertexCount)return;const Et=new F0(Y.build(),Z);Et.castShadow=ot,Et.receiveShadow=!0,Et.name=mt,e.add(Et)};U0(vt,w0({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),U0(Pt,w0({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:Ao},surface:`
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
  vec2 centre = axis*(${Oe.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),U0(n,zc(),!0,"eva-whitewash"),U0(s.stucco,t.stucco,!0,"stucco"),U0(s.painted,t.painted,!0,"painted"),U0(s.glass,t.glass,!1,"glass"),U0(s.timber,t.timber,!0,"timber"),U0(s.timberDark,t.timberDark,!0,"timberDark"),U0(s.ironG,t.ironGreen,!0,"ironG"),U0(s.ironB,t.ironBlack,!0,"ironB"),U0(s.terra,t.terracotta,!0,"terra"),U0(s.eaveClay,t.pot,!0,"eave-course"),U0(s.roof,t.roof,!0,"roof"),U0(s.soffit,t.painted,!1,"soffit"),U0(s.lantern,t.lanternPane,!1,"lantern"),U0(s.pane,t.lanternPane,!1,"lantern-panes");{const Y=new xa(.032,12,8);for(const Z of r){const ot=new F0(Y,t.bulb);ot.position.set(Z.x,Z.y,Z.z),ot.scale.set(1,1.35,1),e.add(ot)}}if(Ye.length){const Y=new F0(Hs(Ye),t.ironBlack);Y.castShadow=!0,Y.receiveShadow=!0,Y.name="lantern-iron",e.add(Y)}if(nn.length){const Y=new F0(Hs(nn),t.terracotta);Y.castShadow=!0,Y.receiveShadow=!0,Y.name="tile-mouths",e.add(Y)}U0(o,t.junctionStone,!0,"elena-inserts"),U0(Nt,_3(),!1,"elena-lion-border"),U0(s.ceramic,t.ceramicBlue,!1,"ceramic"),U0(s.awning,t.awning,!0,"awnings"),U0(s.shutterG,t.timberGreen,!0,"shutters-green"),U0(s.coir,t.coir,!1,"doormats"),U0(s.hose,t.hose,!0,"hose"),U0(s.rubber,t.rubber,!1,"rubber");for(const[Y,Z]of z.entries()){const ot=new F0(Z,Y<2?t.painted:t.stucco);ot.castShadow=!0,ot.receiveShadow=!0,e.add(ot)}{const[Y,Z]=K(t0,io/2,0),[ot,mt]=K(Ie,so/2,0),Et=At=>Math.min(Math.hypot(At[0]-Y,At[1]-Z),Math.hypot(At[0]-ot,At[1]-mt)),xt=za.slice().sort((At,Mt)=>Et(At)-Et(Mt)).slice(0,24);C0.uStains.value.forEach((At,Mt)=>xt[Mt]?At.set(xt[Mt][0],xt[Mt][1],xt[Mt][2],xt[Mt][3]):At.set(0,0,0,0))}return{group:e,masses:f,lanterns:a,climbers:u,beds:p,signs:d,bulbs:r}}function H3(){return{stucco:Sr(),stuccoWarm:Sr(new f0(1,.97,.92),"stuccoWarm"),painted:rl(),glass:hl(),timber:ca(new f0(.3,.15,.07),"timber"),timberDark:ca(new f0(.16,.085,.045),"timberDark"),timberBench:ca(new f0(.11,.07,.045),"timberBench"),ironGreen:I1(new f0(.035,.085,.055),"ironGreen"),ironBlack:I1(new f0(.018,.018,.02),"ironBlack"),terracotta:il(),rubber:ll(),roof:fl(),leaves:i1("leaves",.72),bracts:i1("bracts",.6),fronds:i1("fronds",.5),bark:qa(),palmBark:qa(new f0(.24,.19,.13),"palmbark"),pot:ul(),ceramicBlue:_a(null,new f0(.55,.62,.78),"ceramicBlue"),ceramicWhite:_a(null,new f0(.8,.8,.76),"ceramicWhite"),coping:pl(),steel:gl(),poolTile:xl(),awning:dl(),lantern:kr(7),lanternPane:bl(),bulb:kr(55),foliageCore:vl(),brass:ml(),lawnLime:w0({key:"elena-rim",surface:`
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
}`}),junctionStone:w0({key:"elena-aggregate",surface:bc+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${_0.ox},${_0.oz});
  vec2 axis = vec2(${_0.ax},${_0.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${no[0]} : (course < 2.5 ? ${no[1]} : ${no[2]});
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
}`}),lawn:w0({key:"elena-turf",uniforms:{uPoolPlan:{value:dc()}},surface:`
${hc}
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
}`}),cushion:Ks(new f0(.72,.68,.6),"cushion"),lounger:Ks(new f0(.75,.74,.72),"loungerframe"),lifeRing:Ks(new f0(.75,.12,.06),"lifering"),lifeRingWhite:Ks(new f0(.8,.8,.78),"liferingw"),soil:Ks(new f0(.12,.08,.05),"soil"),timberGreen:ca(new f0(.035,.11,.06),"timberGreen"),coir:yl(),hose:Ks(new f0(.03,.22,.06),"hose"),soilMound:Ml()}}function Y3(t,o,e){const{water:n,id:s}=o,r=new G0,a=new G0,u=new G0;u.horizontal(n,Z2);const p=n.map(([d,m],c)=>{const[f,l]=n[(c+n.length-1)%n.length],[i,g]=n[(c+1)%n.length],x=Math.hypot(g-l,i-f);return(v,w)=>[d+(g-l)*v/x,w,m-(i-f)*v/x]});let h=0;for(let d=0;d<n.length;d++){const m=(d+1)%n.length,c=p[d],f=p[m],l=h+Math.hypot(n[d][0]-n[m][0],n[d][1]-n[m][1]);a.quadUV(c(0,-.4),f(0,-.4),f(0,0),c(0,0),[h,-.4],[l,-.4],[l,0],[h,0]);const i=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let g=1;g<i.length;g++){const x=i[g-1],v=i[g];r.quadUV(c(...x),f(...x),f(...v),c(...v),[h,0],[l,0],[l,.03],[h,.03])}h=l}for(const[d,m,c]of[[a,e.poolTile,"mosaic"],[r,e.coping,"coping"],[u,wl(o),"water"]]){const f=new F0(d.build(),m);f.name=s+"-"+c,f.receiveShadow=!0,f.castShadow=c==="coping",t.add(f)}}function O3(t,o){const e=new ho;e.name="pool-gardens";const n=[];for(const c of o)Y3(e,c,t);const s=[],r=(c,f=.022)=>{const l=new Zn(c.map(i=>new X(...i)));s.push(new $n(l,c.length*7,f,10,!1))},a=(c,f)=>{s.push(new mo(.055,.07,.028,16).translate(c,.014,f))};function u(c,f,l){const[i,g]=l,x=f[0]-c[0],v=f[1]-c[1],w=Math.hypot(x,v);for(const y of[-1,1]){const[M,S]=y<0?c:f,z=i+x*y/2,b=g+v*y/2;a(M,S),r([[M,0,S],[M,.59,S],[(M+z)/2,.79,(S+b)/2],[z,.56,b],[z,-.96,b]]),n.push({x:M,z:S,r:.09})}for(const y of[-.12,-.44,-.76])s.push(new Ro(w,.028,.1).rotateY(-Math.atan2(v,x)).translate(i,y,g))}for(const c of o)for(const f of c.ladders??[])u(...f);for(const{steps:c}of o){if(!c)continue;const{start:[f,l],forward:[i,g]}=c;for(const x of[-.35,.35]){const v=(y,M)=>[f+y*i-x*g,M,l+y*g+x*i],w=v(-.35,0);a(w[0],w[2]),r([w,v(-.35,.68),v(-.21,.86),v(.12,.8),v(.95,.39),v(1.11,.21),v(1.11,-.74)]),n.push({x:w[0],z:w[2],r:.08})}}for(const[c,f]of o.flatMap(l=>l.showers??[]))a(c,f),r([[c,0,f],[c,1.8,f],[c-.03,1.99,f],[c-.19,2.13,f],[c-.33,2.13,f],[c-.36,2.09,f]],.024),s.push(new mo(.031,.068,.046,20).translate(c-.36,2.07,f)),s.push(new mo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(c-.041,1.04,f)),n.push({x:c,z:f,r:.07});const p=[],h=[];for(const[c,f]of o.flatMap(l=>l.covers??[]))p.push(new mo(.14,.14,.008,48).translate(c,.004,f)),h.push(new mo(.012,.012,.003,12).translate(c+.08,.009,f));for(const[c,f]of o.flatMap(l=>l.drains??[])){const l=new G0;l.box(c-.19,0,f-.19,c+.19,.006,f+.19),p.push(l.build()),h.push(new mo(.15,.15,.006,48).translate(c,.009,f));for(const i of[.054,.079,.104,.129])s.push(new Bs(i,.004,6,48).rotateX(Math.PI/2).translate(c,.013,f));for(let i=0;i<4;i++)s.push(new Ro(.27,.005,.008).rotateY(i*Math.PI/4).translate(c,.014,f));s.push(new mo(.042,.042,.01,24).translate(c,.015,f))}for(const[c,f]of[[p,t.coping],[h,t.ironBlack]]){if(!c.length)continue;const l=new F0(Hs(c),f);l.receiveShadow=!0,e.add(l)}const d=[],m=[];for(const{centre:c,rings:f}of o)for(const[l,i]of f??[]){const g=Math.atan2(c[0]-l,c[1]-i);a(l,i),s.push(new mo(.025,.031,1.23,12).translate(l,.615,i));const x=v=>v.translate(0,0,.104).rotateY(g).translate(l,.92,i);s.push(new Ro(.042,.04,.21).rotateY(g).translate(l+.08*Math.sin(g),1.135,i+.08*Math.cos(g))),d.push(x(new Bs(.287,.064,14,56)));for(let v=0;v<4;v++)m.push(x(new Bs(.287,.066,14,6,.32).rotateZ(v*Math.PI/2-.16))),m.push(x(new Bs(.351,.006,6,16,Math.PI/2).rotateZ(v*Math.PI/2)));n.push({x:l,z:i,r:.13})}for(const[c,f]of[[s,t.steel],[d,t.lifeRing],[m,t.lifeRingWhite]]){if(!c.length)continue;const l=new F0(Hs(c),f);l.castShadow=l.receiveShadow=!0,e.add(l)}return{group:e,obstacles:n}}function X3(t){const{group:o,obstacles:e}=O3(t,[Ya,Oa]),n=new G0,s=new G0;n.box(-.55,0,-.45,.55,.51,.45),n.box(-.575,.51,-.475,.575,.57,.475);for(const r of[-1,1]){const a=r*.265;s.box(a-.235,.048,.45,a+.235,.477,.454);for(let u=0;u<10;u++)n.box(a-.228,.062+.04*u,.454,a+.228,.09+.04*u,.472);s.box(a-.02,.38,.471,a+.02,.42,.485)}for(const[r,a]of[[n,t.painted],[s,t.ironBlack]]){const u=new F0(r.build(),a);u.position.set(-171.28,0,19.6),u.rotation.y=40.1*Math.PI/180,u.castShadow=u.receiveShadow=!0,o.add(u)}return e.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:e}}function Z3(t,o,e=!1){const s=Math.max(96,Math.round(512/o*.22)),r=document.createElement("canvas");r.width=512,r.height=s;const a=r.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,s);const u=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let h=1;h<u;h++)a.beginPath(),a.moveTo(h/u*512,0),a.lineTo(h/u*512,s),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=s*.06,a.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,512/2,s*.54,512*.86),t==="CALLE ELENA 18 36"){a.clearRect(0,0,512,s);let h=0;for(const d of t.split(" ")){const m=d.length*34;a.fillStyle="#14181e",a.fillRect(h,15,m,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(d,h+m/2,50,m-6),h+=m+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const h=512/t.length;a.clearRect(0,0,512,s),a.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...t].forEach((d,m)=>{d!==" "&&(a.fillStyle="#181923",a.fillRect(m*h+1,0,h-2,s),a.fillStyle="#fffced",a.fillText(d,(m+.5)*h,s*.54,h-5))})}const p=new ja(r);return p.colorSpace=V1,p.anisotropy=4,p}function Pn(t,o=18){return new Xr(t.map(([e,n])=>new Te(e,n)),o)}function K3(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new G0,e=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),s=o.vertex([0,.009,0],[0,1,0],0,0);let r=[];for(const[p,h,d]of t){const m=d*Math.PI/180,c=Array.from({length:e},(f,l)=>{const i=2*Math.PI*l/e,g=Math.cos(i),x=Math.sin(i),v=g*p/1e3,w=x*p/1e3;return o.vertex([v,h/1e3,w],[g*Math.sin(m),Math.cos(m),x*Math.sin(m)],v,w)});for(let f=0;f<e;f++){const l=(f+1)%e;r.length?(o.tri(r[f],c[f],c[l]),o.tri(r[f],c[l],r[l])):o.tri(n,c[f],c[l])}r=c}for(let p=0;p<e;p++)o.tri(s,r[(p+1)%e],r[p]);const a=w0({key:"elena-lawn-cover",surface:`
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
}`}),u=new F0(o.build(),a);return u.name="elena-lawn-cover",u.position.set(-154.68,.098,61.42),u.receiveShadow=!0,u}function J3(t,o){const e=new ho;e.name="props";const n=[],s=[];for(const w of o.signs){const y=w.h??(w.text.length<=3?.18:.22),M=new Or(w.w,y),S=_a(Z3(w.text,w.w,w.darkTiles),new f0(.8,.8,.76),"sign-"+w.text.replace(/\s/g,"")),z=new F0(M,S);z.position.set(w.x+w.nx*.012,w.y,w.z+w.nz*.012),z.lookAt(w.x+w.nx,w.y,w.z+w.nz),e.add(z)}const r=Pn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=Pn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),u=Pn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),p=Pn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),h=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],d=Pn(h,32),m=d.getIndex().array,c=(h.length-1)*6,f=[],l=[];for(let w=0;w<m.length;w+=c){const y=w+c;f.push(...m.subarray(w,y-6)),l.push(...m.subarray(y-6,y))}d.setIndex(f.concat(l)),d.clearGroups(),d.addGroup(0,f.length,0),d.addGroup(f.length,l.length,1);const i=w0({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${Qt.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${t0.ox},${t0.oz}), vec2(${t0.cx},${t0.cz})));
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
    }`}),g=(w,y,M,S,z="none",b=!1,k=0)=>{const E=k?new F0(d,[i,t.soil]):new F0(b?u:S?r:a,b?t.ceramicBlue:t.pot);k&&!S&&E.scale.set(.66,.64,.66),E.position.set(w,y+(k?.012*(S?1:.7):.03),M);const D=new F0(p,k?i:t.pot);D.position.set(w,y,M),D.scale.setScalar(S?1:.7),D.receiveShadow=!0,e.add(D),E.rotation.y=w*3.1,E.castShadow=!0,E.receiveShadow=!0,e.add(E);const I=S?.5:b?.55:.31;n.push({x:w,y:y+I+(k&&S?.47-k*.055:S?.45:.26),z:M,r:k&&S?.46:S?.48:.28,n:S?520:180,flower:z,hall:!!k}),s.push({x:w,z:M,r:S?.38:.25})};for(const w of[-1,1]){const[y,M]=K(t0,8.25,w);g(y,Qt,M,!0,"none",!1,w)}const x=new G0,v=new G0;for(const[w,y]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[M,S]=K(t0,w,y),z=(b,k,E,D,I,A,P)=>{const[q,R]=K(t0,w+k,y+E);b.obox(q,R,t0.ax,t0.az,D,I,Qt+A,Qt+P)};z(x,0,0,.677,.395,0,.255),z(v,0,0,.636,.357,.255,.292);for(const b of[-1,1])z(x,b*.33,0,.04,.42,.255,.314),z(x,0,b*.19,.62,.04,.255,.314);s.push({x:M,z:S,r:.25}),n.push({x:M,y:Qt+.57,z:S,r:.28,n:180,flower:"none",hall:!0});for(let b=0;b<3;b++){const[k,E]=K(t0,w+.24*b,y);n.push({x:k,y:Qt+.81+b*.23+(y>0?.12:0),z:E,r:.34+.03*b,n:235,hall:!0})}}for(const w of[new F0(x.build(),t.painted),new F0(v.build(),t.soil)])w.castShadow=w.receiveShadow=!0,w.name="elena-hedge-bed",e.add(w);for(const[w,y,M]of[[1.78,-de+.35,!0],[1.68,de-.35,!0],[5.6,-de+.3,!1]]){const[S,z]=K(Ie,w,y);g(S,$0,z,M,"none",!M)}for(const w of[-1,1]){const[y,M]=K(be,fo-1.72,w*.86);g(y,$0,M,!1,"red")}for(const[w,y]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])g(w,0,y,!1,"red");{const w=new G0,[y,M]=K(Ie,5.75,de-.28),S=Ie.ax,z=Ie.az;for(let k=-2;k<=2;k++)w.obox(y+Ie.cx*k*.082,M+Ie.cz*k*.082,S,z,1.5,.074,.42,.46);for(const k of[.55,.67,.79])w.obox(y+Ie.cx*.17,M+Ie.cz*.17,S,z,1.5,.045,k,k+.105);for(const k of[-.65,.65])w.obox(y+S*k,M+z*k,S,z,.06,.4,0,.42),w.obox(y+S*k+Ie.cx*.17,M+z*k+Ie.cz*.17,S,z,.05,.05,.42,.9);const b=new F0(w.build().translate(0,$0,0),t.timberBench);b.castShadow=!0,b.receiveShadow=!0,e.add(b),s.push({x:y+S*.5,z:M+z*.5,r:.35},{x:y-S*.5,z:M-z*.5,r:.35})}return e.add(K3()),{group:e,balls:n,obstacles:s}}const Q3=`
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
}`,t5=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function e5(t){const o=new ho;o.name="motes";const e=[];for(const s of t){const r=new Float32Array(s.n*3),a=new Float32Array(s.n*4);for(let l=0;l<s.n;l++)a[l*4]=Math.random(),a[l*4+1]=Math.random(),a[l*4+2]=Math.random(),a[l*4+3]=Math.random();const u=new qo;u.setAttribute("position",new ar(r,3)),u.setAttribute("aSeed",new ar(a,4));const p=s.a1-s.a0,h=s.c1-s.c0,d=new N1({vertexShader:Q3,fragmentShader:t5,uniforms:{uTime:C0.uTime,uSunColor:C0.uSunColor,tShadow:{value:null},uShadowMat:{value:new Ve},uBoxMin:{value:new X(0,s.y0,0)},uBoxSize:{value:new X(p,s.y1-s.y0,h)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:vi,depthWrite:!1,transparent:!0}),m=new gi(u,d);m.frustumCulled=!1;const[c,f]=K(s.f,s.a0,s.c0);m.matrixAutoUpdate=!1,m.matrix.makeBasis(new X(s.f.ax,0,s.f.az),new X(0,1,0),new X(s.f.cx,0,s.f.cz)),m.matrix.setPosition(c,0,f),m.renderOrder=20,o.add(m),e.push(d)}return{group:o,bind:(s,r)=>{const a=s.shadow.map;for(const u of e)u.uniforms.tShadow.value=a?a.texture:null,u.uniforms.uShadowMat.value.copy(s.shadow.matrix),u.uniforms.uPx.value=r,u.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,u.visible=!!a}}}async function o5(t,o,e){const n=new ho;n.name="world";const s=H3(),r=()=>new Promise(_=>setTimeout(_,0));o(.05,"Laying the terracotta");const a=cl(Pl(Tl)),u=new F0(m3(Ac),a);u.receiveShadow=!0,u.name="ground",n.add(u);{const _=new qo,W=[[1,io,-z0,.12],[Oe.level.rampLength,io,.12,z0],[io,ye.a1,-ye.hw,ye.hw],[Ne.a0,Ne.a1+.3,-1.7,Ne.hw]],j=[],F=[];for(const[ht,pt,vt,Nt]of W){const Zt=j.length/3;for(const[Vt,E0]of[[ht,vt],[pt,vt],[pt,Nt],[ht,Nt]]){const[A0,Z0]=K(t0,Vt,E0);j.push(A0,Qt,Z0)}F.push(Zt,Zt+2,Zt+1,Zt,Zt+3,Zt+2)}if(_.setAttribute("position",new we(j,3)),_.setAttribute("normal",new we(j.map((ht,pt)=>pt%3===1?1:0),3)),_.setAttribute("uv",new we(new Array(j.length/3*2).fill(0),2)),_.setIndex(F),_.computeVertexNormals(),_.getAttribute("normal").getY(0)<0){for(let ht=0;ht<F.length;ht+=3)[F[ht+1],F[ht+2]]=[F[ht+2],F[ht+1]];_.setIndex(F),_.computeVertexNormals()}const tt=new F0(_,a);tt.receiveShadow=!0,n.add(tt)}await r();const p=new G0,h=(_,W,j,F,U,tt,ht=tt)=>{const pt=(vt,Nt,Zt)=>{const[Vt,E0]=K(_,vt,Nt);return[Vt,Zt,E0]};p.quad(pt(W,F,tt),pt(W,U,tt),pt(j,U,ht),pt(j,F,ht))},d=-1.075;h(_0,0,Je,d,.02,0,$0);const[m,c]=K(_0,0,d),[f,l]=K(_0,Je,d),i=[-_0.cx,0,-_0.cz];p.tri(p.vertex([m,0,c],i,0,0),p.vertex([f,$0,l],i,Je,$0),p.vertex([f,0,l],i,Je,0)),no.forEach((_,W)=>h(_0,_,no[W+1]??Je,.02,.78,$0*(W+1)/no.length)),n.add(M3(s,a)),n.add(v3(s)),n.add(p3(s,a)),n.add(x3(s,e.foliageDensity)),h(_0,Je,Jr,-1.12,1.12,$0);const g=(_,W=!1)=>{const j=ht=>d0(_0,...K(Ie,ht,_))[1],F=W?so:(-1.12-j(0))/(j(1)-j(0)),[U,tt]=K(Ie,F,_);return[U,$0+(W?.001:0),tt]};p.quad(g(-de),g(de),g(de,!0),g(-de,!0)),h(wo,0,te.end,-.64,te.across[0],0,.5),te.risers.forEach((_,W)=>h(wo,_+_s,te.risers[W+1]??te.end,te.across[0],te.across[1],.5*(W+1)/te.risers.length)),n.add(z3(s));const x=ko.find(_=>_.id==="miguel-inner");for(let _=1;_<x.pts.length;_++){const[W,j]=x.pts[_-1],[F,U]=x.pts[_],tt=oe([W,j],[F-W,U-j]);h(tt,-.07,Math.hypot(F-W,U-j)+.07,-1.15,1.15,$0+5e-4*_)}const v=(_,W)=>{const[j,F]=K(be,-.35,_);if(W)return[j,$0+.002,F];const tt=(-1.5-d0(Le,j,F)[1])/(be.ax*Le.cx+be.az*Le.cz);return[j+be.ax*tt,$0,F+be.az*tt]};p.quad(v(-1.27,!0),v(1.27,!0),v(1.27,!1),v(-1.27,!1)),pc.draw(p);const w=new F0(p.build(),a);w.receiveShadow=!0,w.name="cervantes-upper-lane",n.add(w),o(.2,"Raising the walls");const y=$3(s);y.signs.push(...Ki),n.add(y.group),n.add(Sl(s,e.foliageDensity,!1)),await r(),o(.45,"Filling the pools");const M=X3(s);n.add(M.group);const S=J3(s,y);n.add(S.group),await r();const z=[...M.obstacles,...S.obstacles],b=(_,W)=>{if(ql(_,W))return!1;const[j,F]=d0(t0,_,W);if(j>=ye.a1-.34&&j<=Ne.a1&&Math.abs(F)<Ne.hw)return!1;const U=j>io-.55?1.15:z0;let tt=j>=-1.38&&j<ye.a1-.34&&Math.abs(F)<U-.22;if(P1(j,F,.22)&&(tt=!0),j>=0&&j<ye.a1&&Math.abs(F)<z0&&!tt)return!1;for(const Jt of ko){const Pt=ks(Jt,_,W);Pt.d<=Jt.hw-.05&&Pt.s>=Jt.walk[0]&&Pt.s<=Jt.walk[1]&&(tt=!0)}if(!tt)for(const Jt of oo)co(Jt,_,W,-.22)&&(tt=!0);!tt&&_>N0.x0+.25&&_<N0.x1&&W>N0.z0+.25&&W<N0.z1-.25&&(tt=!0),!tt&&_>-137.65&&_<-119.7&&W>85.8&&W<99.3&&(tt=k1(_,W)||_>-137.58+Math.max(0,W-89.43)*.45&&_<-121&&W>86.3&&W<98);const[ht,pt]=d0(Jn,_,W);ht>=-.56&&ht<qs-.22&&Math.abs(pt)<.31&&(tt=!0);const[vt,Nt]=d0(wo,_,W);if(vt>=0&&vt<te.end&&(Nt<-.6||Nt>te.across[1])&&Math.abs(Nt)<1.4||vt>2.4&&vt<3.7&&Math.abs(Nt)>.61&&Math.abs(Nt)<1.4||(tt=Bi(_,W)||F2(_,W)||mr(_,W)||(Yi(_,W)??tt),Ii(_,W)||!tt&&!Ti(_,W))||W>89&&W<101&&_<-134&&_>-140&&(Ue(_,W,q1)||xs(_,W,q1)<.22))return!1;const[Zt,Vt]=d0(be,_,W);if(Zt>fo-1.39&&Zt<fo-.78&&Math.abs(Vt)>.8&&Math.abs(Vt)<1.8||Zt>-.78&&Zt<.1&&Math.abs(Vt)>.63&&Math.abs(Vt)<1.9)return!1;const[E0,A0]=d0(Ge,_,W);if(E0>-1&&E0<.4&&Math.abs(A0)>.51&&Math.abs(A0)<3.9)return!1;const[Z0,o0]=d0(Ie,_,W);if(Math.abs(Z0-so+.15)<.36&&Math.abs(o0)>.9&&Math.abs(o0)<de+.3||Z0>So-.48&&Z0<So+.15&&Math.abs(o0)>1.14&&Math.abs(o0)<1.94||Y2(_,W,.38)||H2(_,W,.38))return!1;for(const Jt of z)if(Math.hypot(_-Jt.x,W-Jt.z)<Jt.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const k=I3(s,y,e.foliageDensity,(_,W,j)=>_1(_,W,j),S.balls);n.add(k.group);const E=El(k.group,s,e.foliageDensity);for(const _ of k.obstacles)z.push(_);await r();const D=[];for(const _ of y.lanterns.filter(W=>W.hanging)){const W=new wi(16761993,1.3,6.5,2);W.position.set(_.x,_.y-.9,_.z),W.castShadow=!1,n.add(W),D.push(W)}const I=[];{const[_,W]=K(t0,io/2,0);I.push([_,W,t0.ax,t0.az,io/2,z0,rs,2.4]);const[j,F]=K(Ie,(so+So)/2,0),[U,tt]=K(be,fo/2,0);I.push([U,tt,be.ax,be.az,fo/2,1.27,Eo,1.5]),I.push([j,F,Ie.ax,Ie.az,(so-So)/2,de,Eo,2.2])}wn("covered passages",I.length,C0.uCoverA.value.length),I.forEach((_,W)=>{C0.uCoverA.value[W].set(_[0],_[1],_[2],_[3]),C0.uCoverB.value[W].set(_[4],_[5],_[6],_[7])});const A=I.map(_=>({cx:_[0],cz:_[1],ax:_[2],az:_[3],halfLen:_[4]+1.2,halfWidth:_[5]+.2,height:_[6]+.2,density:.2}));{const _=ye.a0,W=Ne.a1,[j,F]=K(t0,(_+W)/2,0);A.push({cx:j,cz:F,ax:t0.ax,az:t0.az,halfLen:(W-_)/2,halfWidth:ye.hw+.2,height:3.6,density:.18})}wn("shaft air boxes",A.length,Se.air);const P=(_,W)=>{for(const j of I){const F=_-j[0],U=W-j[1],tt=F*j[2]+U*j[3],ht=-F*j[3]+U*j[2];if(Math.abs(tt)<j[4]&&Math.abs(ht)<j[5]+.1)return Math.min(1,(j[4]-Math.abs(tt))/2)}return 0},q=(_,W)=>{for(const U of kc.mats){const tt=_-U.x,ht=W-U.z,pt=Math.cos(U.angle),vt=Math.sin(U.angle);if(Math.abs(pt*tt+vt*ht)<U.along&&Math.abs(-vt*tt+pt*ht)<U.across)return"pebble"}const[j,F]=d0(t0,_,W);if(P1(j,F)&&Math.abs(F)>z0)return"tile";if(j>0&&j<1.65&&F>.12&&F<z0)return"rubber";for(const U of oo)if(co(U,_,W)&&U.kind===2)return"glaze";if(mr(_,W)&&nc(_,W)[0]>=.15)return"tile";if(k1(_,W)||W>85&&_>-139)return"deck";for(const U of ko)if(ks(U,_,W).d<U.hw&&U.kind===2)return"glaze";return"tile"},R=e5([{f:t0,a0:.2,a1:io,c0:-z0+.05,c1:z0-.05,y0:Qt+.1,y1:rs-.1,n:1400},{f:t0,a0:io,a1:Ne.a1,c0:-1.7,c1:Ne.hw,y0:Qt+.1,y1:3.3,n:1600}]);n.add(R.group),t.add(n),o(1,"Ready");const L=[...k.emitters,{x:T1[0],z:T1[1],kind:"pool"},{x:A1[0],z:A1[1],kind:"pool"}];return{group:n,sections:E,mats:s,arch:y,walkable:b,groundY:gc,surfaceAt:q,coverAt:P,airs:A,lights:D,emitters:L,motes:R}}const s5=2.1,jr=3.8,n5=.75;class a5{constructor(o){Gt(this,"x",0);Gt(this,"z",0);Gt(this,"yaw",0);Gt(this,"pitch",0);Gt(this,"eye",1.62);Gt(this,"y",0);Gt(this,"vx",0);Gt(this,"vz",0);Gt(this,"phase",0);Gt(this,"crouchT",0);Gt(this,"yawVel",0);Gt(this,"dip",0);Gt(this,"lastGround",0);Gt(this,"onStep",null);Gt(this,"speed",0);this.env=o}teleport(o,e,n,s,r){this.x=o,this.z=e,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=r!==void 0?r-this.eye:this.lastGround}update(o,e,n){var S;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const s=e.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const r=e.crouch?n5:e.run?jr:s5,a=Math.sin(this.yaw),u=-Math.cos(this.yaw),p=Math.cos(this.yaw),h=Math.sin(this.yaw);let d=a*e.move.y+p*e.move.x,m=u*e.move.y+h*e.move.x;const c=Math.hypot(d,m);c>1&&(d/=c,m/=c);const f=d*r,l=m*r,i=c>.01?7:9;this.vx+=(f-this.vx)*Math.min(1,o*i),this.vz+=(l-this.vz)*Math.min(1,o*i);const g=this.x,x=this.z,v=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let z=0;z<v;z++){const b=this.vx*o/v,k=this.vz*o/v,E=this.x+b,D=this.z+k;this.env.walkable(E,D)?(this.x=E,this.z=D):this.env.walkable(E,this.z)?(this.x=E,this.vz*=.5):this.env.walkable(this.x,D)?(this.z=D,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const w=Math.hypot(this.x-g,this.z-x);this.speed=o>0?w/o:0;const y=this.env.groundY(this.x,this.z);Math.abs(y-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=y,this.y+=(y-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const M=this.phase;this.phase+=w*(e.run?2.15:2.6),Math.floor(M/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((S=this.onStep)==null||S.call(this,this.speed))}apply(o,e,n){const s=this.eye-(this.eye-1.05)*this.crouchT,r=e,a=Math.min(1,this.speed/jr),u=Math.abs(Math.sin(this.phase))*(.022+.03*a)*r*Math.min(1,this.speed/.6),p=Math.sin(this.phase)*.012*r*Math.min(1,this.speed/.6),h=Math.sin(n*1.6)*.004*r,d=Math.cos(this.yaw),m=Math.sin(this.yaw);o.position.set(this.x+d*p,this.y+s+u+h-this.dip*r,this.z+m*p),o.rotation.order="YXZ";const c=X0.clamp(-this.yawVel*.012,-.05,.05)*r+Math.sin(this.phase*.5)*.004*r*a;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*r,-this.yaw,c)}}function Fr(t,o,e=!1){const n=Math.floor(t.sampleRate*o),s=t.createBuffer(2,n,t.sampleRate);for(let r=0;r<2;r++){const a=s.getChannelData(r);let u=0,p=0,h=0;for(let d=0;d<n;d++){const m=Math.random()*2-1;e?(u=.99765*u+m*.099,p=.963*p+m*.2965,h=.57*h+m*1.0526,a[d]=(u+p+h+m*.1848)*.18):a[d]=m}}return s}function Nr(t,o,e){const n=Math.floor(t.sampleRate*o),s=t.createBuffer(2,n,t.sampleRate);for(let r=0;r<2;r++){const a=s.getChannelData(r);for(let u=0;u<n;u++){const p=u/t.sampleRate;a[u]=(Math.random()*2-1)*Math.pow(1-p/o,3)*.5}for(const u of e){const p=Math.floor((u+r*.0031)*t.sampleRate);p<n&&(a[p]+=.6*(1-u/o))}}return s}class r5{constructor(o){Gt(this,"ctx",null);Gt(this,"master");Gt(this,"dry");Gt(this,"wetIn");Gt(this,"wetOut");Gt(this,"passageSend");Gt(this,"courtSend");Gt(this,"noise");Gt(this,"pink");Gt(this,"cicadas",[]);Gt(this,"pools");Gt(this,"poolGain");Gt(this,"poolPanner");Gt(this,"outside");Gt(this,"nextSong",0);Gt(this,"nextVoice",0);Gt(this,"birds");Gt(this,"whistle");Gt(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=Fr(e,3),this.pink=Fr(e,6,!0);const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=e.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(n).connect(s).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const r=e.createConvolver();r.buffer=Nr(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=Nr(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(r).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,e,n,s=3,r=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=s,a.rolloffFactor=r,a.positionX.value=o,a.positionY.value=e,a.positionZ.value=n,a}beds(){const o=this.ctx;{const s=this.loop(this.pink,1),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.4;const a=o.createGain();a.gain.value=.016;const u=o.createOscillator();u.frequency.value=.07;const p=o.createGain();p.gain.value=.009,u.connect(p).connect(a.gain),u.start(),s.connect(r).connect(a).connect(this.outside)}for(const[s,r,a]of[[-214,8.3,.67],[-75,11.8,.84]]){const u=o.createBiquadFilter();u.type="lowpass",u.frequency.value=750,u.Q.value=-3;const p=o.createGain();p.gain.value=.037;const h=o.createOscillator();h.frequency.value=1/r;const d=o.createGain();d.gain.value=.022,h.connect(d).connect(p.gain);const m=o.createGain();m.gain.value=420,h.connect(m).connect(u.frequency),h.start(),this.loop(this.pink,a).connect(u).connect(p).connect(this.panner(s,0,250,85,.35)).connect(this.outside)}const e=this.birds,n=[];for(const s of e)n.every(r=>Math.hypot(r.x-s.x,r.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const r=this.loop(this.noise,1),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const u=o.createGain();u.gain.value=0;const p=o.createOscillator();p.type="square",p.frequency.value=55+Math.random()*60;const h=o.createGain();h.gain.value=.5,p.connect(h).connect(u.gain),p.start();const d=o.createGain();d.gain.value=0;const m=this.panner(s.x,3.5,s.z,2.5,1.4);r.connect(a).connect(u).connect(d).connect(m),m.connect(this.dry),m.connect(this.wetIn),this.cicadas.push({g:d,p:m,x:s.x,z:s.z})}{const s=this.loop(this.noise,.5),r=o.createBiquadFilter();r.type="bandpass",r.frequency.value=600,r.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const a=o.createOscillator();a.frequency.value=.6;const u=o.createGain();u.gain.value=300,a.connect(u).connect(r.frequency),a.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),s.connect(r).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,e){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const r=this.birds.filter(m=>{const c=Math.hypot(o-m.x,e-m.z);return c>5&&c<17}),a=r[Math.floor(Math.random()*r.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const u=this.panner(a.x,4.4,a.z,8,.65);u.connect(this.outside);const p=.91+Math.random()*.18;let h=n.currentTime+.04;const d=(m,c,f,l,i)=>{const g=n.createOscillator();g.setPeriodicWave(this.whistle);const x=m*(.9+Math.random()*.2);g.frequency.setValueAtTime(c*p,h),g.frequency.exponentialRampToValueAtTime(f*p,h+x*.32),g.frequency.exponentialRampToValueAtTime(l*p,h+x*.86),g.frequency.exponentialRampToValueAtTime(l*p*.92,h+x);const v=n.createGain();v.gain.setValueAtTime(0,h);const w=i*(2+Math.random()*.5);v.gain.linearRampToValueAtTime(w,h+.012),v.gain.exponentialRampToValueAtTime(w*.65,h+x*.62),v.gain.linearRampToValueAtTime(0,h+x),g.connect(v).connect(u),g.start(h),g.stop(h+x),h+=x+.008+Math.random()*.014};if(!s)d(.19,1740,2310,2100,.021),d(.1,2040,1790,1590,.016),h+=.08+Math.random()*.12,d(.13,1470,1690,2590,.019),Math.random()<.7&&d(.15,2610,2490,1780,.014);else{d(.095,2980,3550,2460,.012),h+=.1;const m=3+Math.floor(Math.random()*4);for(let c=0;c<m;c++){const f=3420-c*95;d(.062,f,f*1.15,f*.75,.012-c*.001)}}this.nextSong=h+2.2+Math.random()*4.8}step(o,e,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,r=s.currentTime,a=s.createBufferSource();a.buffer=this.noise;const u=s.createBiquadFilter(),p=s.createBiquadFilter(),h=s.createGain(),d=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let m=.06;switch(o){case"glaze":u.type="bandpass",u.frequency.value=3200,u.Q.value=1.5,m=.09;break;case"pebble":u.type="bandpass",u.frequency.value=2200,u.Q.value=.6,m=.12;break;case"rubber":u.type="lowpass",u.frequency.value=320,u.Q.value=.7,m=.08;break;case"deck":u.type="bandpass",u.frequency.value=1500,u.Q.value=1,m=.05;break;default:u.type="bandpass",u.frequency.value=2400,u.Q.value=1.1,m=.06}if(p.type="peaking",p.frequency.value=350,p.gain.value=8,h.gain.setValueAtTime(0,r),h.gain.linearRampToValueAtTime(.32*d,r+.004),h.gain.exponentialRampToValueAtTime(.001,r+m),a.playbackRate.value=.94+Math.random()*.12,a.connect(u).connect(p).connect(h),h.connect(this.dry),h.connect(this.wetIn),a.start(r,Math.random()*2,m+.02),o==="pebble")for(let c=1;c<3;c++){const f=s.createBufferSource();f.buffer=this.noise;const l=s.createGain();l.gain.setValueAtTime(0,r+c*.025),l.gain.linearRampToValueAtTime(.12*d,r+c*.025+.003),l.gain.exponentialRampToValueAtTime(.001,r+c*.025+.04),f.connect(u),f.connect(l).connect(this.dry),f.start(r+c*.025,Math.random()*2,.05)}}update(o,e,n,s,r,a){if(!this.ctx)return;const u=this.ctx,p=u.listener,h=u.currentTime;p.positionX&&(p.positionX.setTargetAtTime(o,h,.05),p.positionY.setTargetAtTime(e,h,.05),p.positionZ.setTargetAtTime(n,h,.05),p.forwardX.setTargetAtTime(Math.sin(s),h,.05),p.forwardY.value=0,p.forwardZ.setTargetAtTime(-Math.cos(s),h,.05),p.upX.value=0,p.upY.value=1,p.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*r,h,.3),this.courtSend.gain.setTargetAtTime(.25*(1-r),h,.3),this.cicadas.forEach((c,f)=>{const l=Math.max(0,Math.sin(a*(.09+f*.013)+f*2.1));c.g.gain.setTargetAtTime(.019*l*l*(1-.6*r),h,.5)});let d=1/0,m;for(const c of this.pools){const f=Math.hypot(o-c.x,n-c.z);f<d&&(d=f,m=c)}m&&(this.poolPanner.positionX.value=m.x,this.poolPanner.positionZ.value=m.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-d/14),h,.4),this.outside.gain.setTargetAtTime(1-r*.59,h,.32),this.enabled&&h>=this.nextSong&&this.song(o,n)}}const Wc=oe([-100.46,74.56],[45.08,-26.42]),c5=(t,o)=>K(Wc,t,o),S5=(t,o)=>d0(Wc,t,o),i5={x0:-125,x1:-46,z0:38,z1:154};function en(t,o,e,n,s,r,a){const[u,p]=c5(n,s);return{id:t,label:o,photo:"IMG_"+e,x:u,z:p,yaw:r,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const ma=[en("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),en("E2A","Eva · pool gate",2504,.045,0,239.6,-12),en("E2B","Eva · bench",2727,38.4,0,235,-20),en("E2C","Teodoro · inland",2493,0,40,329.6,-15),en("E2D","Eva · paving",2732,18.8,0,218,-45),en("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[va,Br]=Hc.find(t=>t.id==="jorge").points,l5=oe([va[0],va[1]],[Br[0]-va[0],Br[1]-va[1]]),f5=(t,o)=>K(l5,t,o),h5={x0:-140,x1:-15,z0:100,z1:198};function on(t,o,e,n,s,r,a,u){const[p,h]=f5(n,s);return{id:t,label:o,photo:"IMG_"+e,x:p,z:h,yaw:r,pitch:a,fov:62,note:u}}const ga=[on("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),on("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),on("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),on("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),on("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),on("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],d5=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),u5=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],p5={x0:-130,x1:49,z0:90,z1:245},wa=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...u5,...d5],R1=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-33.5,z:17,yaw:328,pitch:-6,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:28.2,z:96.4,yaw:322,pitch:-10,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard, west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:st(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function m5(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?R1[0]:R1.find(e=>e.id===o)??null}const he=t=>document.getElementById(t);function An(t,o){he("loader-bar").style.width=Math.round(t*100)+"%",he("loader-text").textContent=o}function W1(t){const o=he("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",he("loader").hidden=!0}const v5=()=>new Promise(t=>requestAnimationFrame(()=>t()));function g5(t,o){if(co(oo[1],t,o)||co(oo[2],t,o))return"Calle Elena · covered walkway";if(co(oo[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>N0.x0&&t<N0.x1&&o>N0.z0&&o<N0.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if(Ue(t,o,Va)||Ue(t,o,Ua))return"Main car park · provisional";if(t>-92&&H1(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",n=9;for(const s of ko){const r=ks(s,t,o).d;r<n&&(n=r,e=s.name)}return e}async function w5(){var $t;const t=r2(),o=wa.find(J=>{var dt;return J.id===((dt=t.cam)==null?void 0:dt.toUpperCase())}),e=ma.find(J=>{var dt;return J.id===((dt=t.cam)==null?void 0:dt.toUpperCase())}),n=ga.find(J=>{var dt;return J.id===((dt=t.cam)==null?void 0:dt.toUpperCase())}),s=e?ma[0]:n?ga[0]:o?wa[0]:S1[0];!e&&!o&&!n&&Il();{const J=new URLSearchParams(location.search);J.get("el")&&(fn.el=Number(J.get("el"))),J.get("az")&&(fn.az=Number(J.get("az")))}Sn&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const r=he("view"),a=new Tr(t.time?{time:t.time}:{});t.quality?a.value.quality=t.quality:Sn&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=Tr.defaultQuality(!0)),(t.cam||!t.hud)&&(a.value.flashlight=!1);let u;try{u=new A2(r,()=>a.value)}catch(J){W1("WebGL 2 is required. "+J.message);return}if(!u.caps.webgl2||!u.caps.halfFloat){W1("This browser lacks WebGL 2 with half-float render targets.");return}u.debug=t.debug;const p=u.renderer,h=new F1,d=new xi(62,16/9,.05,400);h.add(d),An(.05,"Lighting the sky");const m=new _2(p);h.add(m.dome);const c=new bi(16777215,1);c.castShadow=!0,h.add(c,c.target),u.sun=c;const f=new yi(16773596,0,22,.42,.55,1.6);f.position.set(.12,-.18,0),f.target.position.set(0,-.3,-4),d.add(f,f.target);let l=s.shafts??1,i=!1;u.viewEV=s.ev??0;let g=gr(a.value.time);const x=()=>e?i5:n?h5:o?p5:i?Di:void 0,v=()=>{g=gr(a.value.time),c.color.copy(g.colour),c.intensity=C0.uSunIntensity.value,u.sunColor.copy(g.colour).multiplyScalar(C0.uSunIntensity.value/7),u.shaftGain=(a.value.time==="golden"?3.45:1)*l,u.flare=a.value.time==="midday"?.5:1,Pr(c,g.dir,gs[a.value.quality].shadowSize,x()),p.shadowMap.needsUpdate=!0,m.refreshEnvironment(h);const J=Math.max(.1,Math.sin(g.sun.elevation*Math.PI/180)),dt=C0.uSunIntensity.value*Math.pow(J,.6)*.42*(1+.9*C0.uSkyWarm.value);C0.uGroundBounce.value.setRGB(g.colour.r*.4*dt,g.colour.g*.26*dt,g.colour.b*.17*dt)},w=gs[a.value.quality];u.setQuality(w);const y=()=>Math.min(window.devicePixelRatio||1,2),M=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],S=()=>{const[J,dt]=M();u.fit(J,dt,t.w?1:y()),d.aspect=J/dt,d.fov=J<dt?78:62,d.updateProjectionMatrix()};S(),v(),An(.15,e?"Building Eva and Teodoro":n?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await v5();const z=e||n||o?null:Dl().catch(J=>(console.warn("Miguel banana unavailable",J),null)),b=e?(await Ka(async()=>{const{buildEva:J}=await import("./index-DFedtTin.js");return{buildEva:J}},__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url)).buildEva(h):n?(await Ka(async()=>{const{buildJorge:J}=await import("./index-C_w8oVi8.js");return{buildJorge:J}},__vite__mapDeps([8,1,3,9,4,10,5,6,7]),import.meta.url)).buildJorge(h):o?await(await Ka(async()=>{const{buildCoast:J}=await import("./index-DCTd2h_S.js");return{buildCoast:J}},__vite__mapDeps([11,1,12,3,4,10,13,14,5,6,7]),import.meta.url)).buildCoast(h):await o5(h,(J,dt)=>An(.15+.7*J,dt),w),k=await z;k&&(($t=b.group.getObjectByName("W1"))==null||$t.add(k)),u.setAirBoxes(b.airs),p.shadowMap.needsUpdate=!0;const E=new a5({walkable:b.walkable,groundY:b.groundY});function D(J=!1){var ft;const dt=!e&&!n&&!o&&E.x>-100;dt!==i&&(i=dt,Pr(c,g.dir,gs[a.value.quality].shadowSize,x()),p.shadowMap.needsUpdate=!0),(ft=b.sections)!=null&&ft.update(E.x,E.z,J)&&(p.shadowMap.needsUpdate=!0)}const I=new r5(b.emitters);I.setEnabled(a.value.sound);const A=e??n??o??a2(t.cam)??m5(t.cam),P=(J,dt=!0)=>{E.teleport(J.x,J.z,J.yaw,J.pitch,J.y),D(!0);const ft=J.time??"golden";dt&&(u.viewEV=J.ev??0);const _t=J.sunEl??NaN,Kt=J.sunAz??NaN,x0=dt?J.warm??0:C0.uSkyWarm.value,q0=!(Object.is(ys.el,_t)&&Object.is(ys.az,Kt))||x0!==C0.uSkyWarm.value;if(C0.uSkyWarm.value=x0,dt&&(l=J.shafts??1,u.shaftGain=(a.value.time==="golden"?3.45:1)*l,ys.el=_t,ys.az=Kt),dt&&(!t.time&&a.value.time!==ft||q0)){t.time||(a.value.time=ft),v();const It=document.getElementById("s-time");It&&(It.value=ft)}if(u.glareWorld=null,u.glareAmt=0,dt&&J.glare){E.apply(d,0,0),d.updateMatrixWorld();const jt=new X(J.glare[0]*2-1,J.glare[1]*2-1,.5).unproject(d).sub(d.position).normalize();u.glareWorld=d.position.clone().addScaledVector(jt,11),u.glareAmt=J.glare[2]}const I0=he("compare");I0.src="photos-ref/"+J.photo+".jpg"};P(A??s,!!A),E.apply(d,0,0),An(.92,"Compiling shaders"),await p.compileAsync(h,d),An(1,"Ready"),he("loader").hidden=!0;let q=t.autostart||!t.hud?"play":"title",L=!!A&&(!t.hud||t.autostart)&&!t.hud;const _=new Set,W={move:new Te,run:!1,crouch:!1,lookDX:0,lookDY:0};let j=!1,F=!1;const U={id:-1,x:0,y:0,cx:0,cy:0},tt={id:-1,x:0,y:0};let ht=!1,pt=0,vt=0;const Nt=.0022,Zt=he("hud"),Vt=he("panel"),E0=he("title"),A0=J=>{const dt=he("toast");dt.textContent=J,dt.classList.add("show"),clearTimeout(A0.h),A0.h=window.setTimeout(()=>dt.classList.remove("show"),1800)},Z0=J=>{q=J,E0.hidden=J!=="title",Zt.hidden=J==="title"||!t.hud,Vt.hidden=J!=="pause",J!=="play"&&document.pointerLockElement&&document.exitPointerLock()};Z0(q);const o0=()=>{q==="play"&&a.value.sound&&I.start()};window.addEventListener("click",o0),window.addEventListener("pointerdown",o0),window.addEventListener("touchend",o0,{passive:!0});const Jt=()=>{if(!(Sn||!t.hud))try{const J=r.requestPointerLock();J&&typeof J.catch=="function"&&J.catch(()=>{})}catch{}};he("explore").addEventListener("click",()=>{L=!1,Z0("play"),Jt()});const Pt=()=>Z0("pause");he("title-gear").addEventListener("click",Pt),he("btn-pause").addEventListener("click",Pt),he("panel-close").addEventListener("click",()=>Z0(E0.hidden||q!=="title"?"play":"title")),he("btn-resume").addEventListener("click",()=>{Z0("play"),Jt()}),he("btn-restart").addEventListener("click",()=>{P(s),Z0("play"),Jt(),A0(e?"Back at the Eva lawn":n?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&q==="play"&&!Sn&&Z0("pause")}),r.addEventListener("click",()=>{q==="play"&&!document.pointerLockElement&&Jt()}),window.addEventListener("keydown",J=>{var dt,ft;J.repeat||o0(),_.add(J.code),J.code==="Escape"&&(q==="pause"?(Z0("play"),Jt()):q==="play"&&Z0("pause")),q==="play"&&(J.code==="KeyF"&&!J.shiftKey&&(a.set("flashlight",!a.value.flashlight),A0(a.value.flashlight?"Torch on":"Torch off")),J.code==="KeyF"&&J.shiftKey&&((ft=(dt=document.documentElement).requestFullscreen)==null||ft.call(dt)),J.code==="KeyG"&&(a.set("bounce",!a.value.bounce),A0(a.value.bounce?"Bounced light on":"Bounced light off")),J.code==="KeyC"&&(j=!j),J.code==="KeyP"&&ot())}),window.addEventListener("keyup",J=>_.delete(J.code)),window.addEventListener("blur",()=>_.clear()),document.addEventListener("mousemove",J=>{q==="play"&&(document.pointerLockElement===r?(W.lookDX+=J.movementX*Nt,W.lookDY+=J.movementY*Nt):ht&&(W.lookDX+=(J.clientX-pt)*Nt*1.4,W.lookDY+=(J.clientY-vt)*Nt*1.4,pt=J.clientX,vt=J.clientY))}),r.addEventListener("mousedown",J=>{ht=!0,pt=J.clientX,vt=J.clientY}),window.addEventListener("mouseup",()=>ht=!1);const u0=he("stick"),y0=u0.querySelector("i");u0.addEventListener("touchstart",J=>{const dt=J.changedTouches[0],ft=u0.getBoundingClientRect();U.id=dt.identifier,U.cx=ft.left+ft.width/2,U.cy=ft.top+ft.height/2,U.x=(dt.clientX-U.cx)/(ft.width/2),U.y=(dt.clientY-U.cy)/(ft.height/2),J.preventDefault()},{passive:!1});const ce=J=>{for(const dt of Array.from(J.changedTouches))if(dt.identifier===U.id){const ft=u0.getBoundingClientRect();let _t=(dt.clientX-U.cx)/(ft.width/2),Kt=(dt.clientY-U.cy)/(ft.height/2);const x0=Math.hypot(_t,Kt);x0>1&&(_t/=x0,Kt/=x0),U.x=_t,U.y=Kt,y0.style.transform="translate("+_t*34+"px,"+Kt*34+"px)"}else dt.identifier===tt.id&&(W.lookDX+=(dt.clientX-tt.x)*.0048,W.lookDY+=(dt.clientY-tt.y)*.0048,tt.x=dt.clientX,tt.y=dt.clientY);J.preventDefault()},m0=J=>{for(const dt of Array.from(J.changedTouches))dt.identifier===U.id&&(U.id=-1,U.x=U.y=0,y0.style.transform=""),dt.identifier===tt.id&&(tt.id=-1)};r.addEventListener("touchstart",J=>{if(q!=="play")return;const dt=J.changedTouches[0];tt.id<0&&(tt.id=dt.identifier,tt.x=dt.clientX,tt.y=dt.clientY),J.preventDefault()},{passive:!1}),window.addEventListener("touchmove",ce,{passive:!1}),window.addEventListener("touchend",m0),window.addEventListener("touchcancel",m0),he("btn-crouch").addEventListener("click",()=>j=!j),he("btn-run").addEventListener("click",()=>{F=!F,he("btn-run").classList.toggle("on",F)}),he("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const Y0=[["exposure",J=>(J>=0?"+":"")+J.toFixed(1)+" EV"],["bodycam",J=>Math.round(J*100)+"%"],["motion",J=>Math.round(J*100)+"%"],["sharpness",J=>Math.round(J*100)+"%"]];for(const[J,dt]of Y0){const ft=he("s-"+J),_t=he("o-"+J);ft.value=String(a.value[J]),_t.textContent=dt(Number(ft.value)),ft.addEventListener("input",()=>{a.set(J,Number(ft.value)),_t.textContent=dt(Number(ft.value))})}const J0=he("s-quality"),ie=()=>J0.querySelectorAll("button").forEach(J=>J.classList.toggle("on",J.dataset.q===a.value.quality));ie(),J0.querySelectorAll("button").forEach(J=>J.addEventListener("click",()=>{const dt=J.dataset.q;a.set("quality",dt),u.setQuality(gs[dt]),S(),v(),ie(),A0(gs[dt].label)}));const W0=he("s-time");W0.value=a.value.time,W0.addEventListener("change",()=>{a.set("time",W0.value),v()});const U0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[J,dt]of U0){const ft=he(J);ft.checked=!!a.value[dt],ft.addEventListener("change",()=>a.set(dt,ft.checked))}a.on((J,dt)=>{for(const[ft,_t]of U0)_t===dt&&(he(ft).checked=!!J[_t]);dt==="sound"&&(I.setEnabled(J.sound),J.sound&&I.start())});const Y=he("photo-views");for(const J of[...S1,...R1,...wa,...ga,...ma]){const dt=document.createElement("button");dt.innerHTML="<b>"+J.id+"</b>"+J.label,dt.title=J.note+" ("+J.photo+")",dt.addEventListener("click",()=>{if(ma.includes(J)!==!!e||wa.includes(J)!==!!o||ga.includes(J)!==!!n){const ft=new URL(location.href);ft.searchParams.set("cam",J.id),location.assign(ft);return}P(J),Z0("play"),Jt()}),Y.appendChild(dt)}const Z=he("t-compare");Z.addEventListener("change",()=>he("compare").hidden=!Z.checked);const ot=()=>{u.render(h,d,{time:performance.now()/1e3,dt:1/60});const J=r.toDataURL("image/jpeg",.92),dt=document.createElement("a"),ft=new Date,_t=Kt=>String(Kt).padStart(2,"0");dt.download="villacana-"+ft.getFullYear()+"-"+_t(ft.getMonth()+1)+"-"+_t(ft.getDate())+"T"+_t(ft.getHours())+"-"+_t(ft.getMinutes())+"-"+_t(ft.getSeconds())+".jpg",dt.href=J,dt.click(),A0("Still saved")};he("btn-save").addEventListener("click",ot),window.addEventListener("resize",S);let mt=performance.now(),Et=0,xt=0,At=0,Mt=0,Dt="",Rt=0;const Lt={camera:d,pipeline:u,scene:h,store:a,world:b,player:E,frames:0,fps:0,openPanel:Pt,goHero:P};window.__pilot=Lt;const n0=J=>{const dt=Math.min(.1,(J-mt)/1e3);mt=J;const ft=J/1e3;C0.uTime.value=ft;const _t=a.value;if(C0.uBounce.value+=((_t.bounce?1:0)-C0.uBounce.value)*Math.min(1,dt*6),f.intensity=_t.flashlight?14:0,q==="play"&&!L){const Kt=x0=>_.has(x0)?1:0;W.move.set(Kt("KeyD")-Kt("KeyA")+U.x,Kt("KeyW")+Kt("ArrowUp")-Kt("KeyS")-Kt("ArrowDown")-U.y),W.lookDX+=(Kt("ArrowRight")-Kt("ArrowLeft"))*dt*1.8,W.run=_.has("ShiftLeft")||_.has("ShiftRight")||F||Math.hypot(U.x,U.y)>.95,W.crouch=j,E.update(dt,W,_t.motion)}else q==="title"&&(W.lookDX=Math.sin(ft*.15)*6e-4,W.lookDY=0,W.move.set(0,0),E.update(dt,W,_t.motion));if(W.lookDX=0,W.lookDY=0,E.apply(d,L?0:_t.motion,ft),D(),m.follow(d),I.update(d.position.x,d.position.y,d.position.z,E.yaw,b.coverAt(E.x,E.z),ft),q==="play"&&t.hud){const Kt=e?"Eva · Teodoro · provisional":n?"Jorge · provisional":o?"Paseo · provisional":g5(E.x,E.z);Kt!==Dt&&(Dt=Kt,Rt=ft,he("place").textContent=Kt),he("place").style.opacity=ft-Rt<3.5?"1":"0"}b.motes.group.visible=_t.shafts,b.motes.bind(c,u.height/(2*Math.tan(d.fov*Math.PI/360))),u.render(h,d,{time:ft,dt}),Et++,Mt++,At+=dt,At>1&&(xt=Mt/At,Mt=0,At=0),Lt.frames=Et,Lt.fps=Math.round(xt),requestAnimationFrame(n0)};E.onStep=J=>I.step(b.surfaceAt(E.x,E.z),J,W.crouch),requestAnimationFrame(n0)}w5().catch(t=>W1(String(t&&t.message?t.message:t)));export{G0 as M,Wc as a,e5 as b,l5 as c,f5 as d,lc as e,O3 as f,H3 as g,Ue as h,xs as i,S5 as l,Ot as m,Ha as p,Tt as r,d0 as t,Me as x};
