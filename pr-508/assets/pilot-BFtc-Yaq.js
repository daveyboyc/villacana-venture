const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-BaTXYQnp.js","./materials-NfnKT7jL.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-BhcEukyK.js","./play-notes-store-9f8zUbEv.js","./geom-nXPzhRTs.js","./materials-nhQ91Tek.js","./slice-buildings-C0MMmtIK.js","./main-pool-lawn-p8x12WKT.js","./silvia-paving-Ce_SUxl7.js","./catalog-B8tXKO6y.js","./modulepreload-polyfill-B5Qt9EMX.js","./notes-tool-DUHLF-Ui.js","./notes-tool-9mmj261b.css","./site-links-BFOZq_-j.js","./index-B_X8C571.js","./index-ByCZeu3c.js","./smooth-path-am6n9DlZ.js","./dali_car_park_details-BePTpYaz.js"])))=>i.map(i=>d[i]);
var fi=Object.defineProperty;var di=(e,o,t)=>o in e?fi(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var Ot=(e,o,t)=>di(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{M as hr,N as ne,O as lo,P as e1,Q as fr,s as ui,R as qs,I as Mn,S as pi,T as Rs,m as pn,U as es,V as gc,n as Xe,W as Ye,X as Hn,Y as mi,Z as bo,$ as Le,a0 as ec,a1 as ua,a2 as o1,a3 as wc,a4 as Ls,a5 as vi,a6 as Wa,a7 as Ee,a8 as N1,a9 as as,aa as xc,ab as gi,q as wi,L as xi,_ as pa}from"./play-notes-store-9f8zUbEv.js";import{V as io,C as y0,a as ot,D as bi,R as oc,H as sa,B as jo,F as ye,O as yi,S as sc,M as U0,b as nc,W as dr,L as i1,c as qe,d as Ne,U as La,e as Mi,f as zi,N as Si,g as ki,P as Pi,h as Ai,i as Ii,j as ee,I as Ro,k as Ti,l as Ei,m as Ci,n as qi,o as p1,p as ur,q as pr,r as Di,s as _i,t as _o,G as ho,u as na,v as bc,w as ac,x as m1,Q as Ds,y as Ps,z as Gi,A as Ri,E as cc,J as yo,K as Us,T as mr,X as Wi,Y as W1,Z as Vo,_ as Ko,$ as Li,a0 as ji,a1 as l1,a2 as Xs,a3 as vr,a4 as Fi,a5 as yc,a6 as Bi,a7 as Ni,a8 as Vi,a9 as Ui,aa as Hi,ab as $i}from"./materials-NfnKT7jL.js";import{c as so,d as ls,a as uo,b as aa,e as zn,p as Oi,f as ma,g as Is,l as Mc,h as L1,m as Yi}from"./notes-tool-DUHLF-Ui.js";import{a as Xi}from"./asset-DmZE65Zp.js";import{m as Zi,r as Ki,b as zc,a as Ji}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";function ko(e){let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length];o+=n[0]*s[1]-s[0]*n[1]}return o/2}function je(e,o,t){let n=!1;for(let s=0,a=t.length-1;s<t.length;a=s++){const c=t[s][0],h=t[s][1],u=t[a][0],l=t[a][1];h>o!=l>o&&e<(u-c)*(o-h)/(l-h)+c&&(n=!n)}return n}function rc(e,o,t,n,s,a){const c=s-t,h=a-n,u=c*c+h*h;let l=u>0?((e-t)*c+(o-n)*h)/u:0;return l=Math.max(0,Math.min(1,l)),Math.hypot(e-(t+l*c),o-(n+l*h))}function Do(e,o,t){let n=1/0;for(let s=0;s+1<t.length;s++)n=Math.min(n,rc(e,o,t[s][0],t[s][1],t[s+1][0],t[s+1][1]));return n}function ic(e){let o=1/0,t=1/0,n=-1/0,s=-1/0;for(const a of e)o=Math.min(o,a[0]),t=Math.min(t,a[1]),n=Math.max(n,a[0]),s=Math.max(s,a[1]);return[o,t,n,s]}function on(e){let o=0,t=0;for(const n of e)o+=n[0],t+=n[1];return[o/e.length,t/e.length]}function Q0(e,o){const t=Math.hypot(o[0],o[1]),n=o[0]/t,s=o[1]/t;return{ox:e[0],oz:e[1],ax:n,az:s,cx:-s,cz:n}}function v0(e,o,t){const n=o-e.ox,s=t-e.oz;return[n*e.ax+s*e.az,n*e.cx+s*e.cz]}function Q(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const $e=(e,o,t)=>Math.max(o,Math.min(t,e)),lt=(e,o,t)=>e+(o-e)*t,cs=(e,o,t)=>{const n=$e((t-e)/(o-e),0,1);return n*n*(3-2*n)},vo={axis:hr.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},re={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:ne.end,stoneFrom:ne.across[0]}},Sc={along:8*re.ramp.pitch-re.gate,across:2*re.ramp.pitch-(re.ramp.crossPhase+1.5*re.ramp.pitch)},o0=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:kc,apron:va,lane:ga}=vo,gr=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${kc.along.map(o0)}));
  vec2 d = p - vec2(${kc.origin.map(o0)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${o0(vo.crossing)};
  pitch = apron ? ${o0(va.pitch)} : ${o0(ga.pitch)};
  edge = (apron ? ${o0(va.edge)} : ${o0(ga.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${o0(vo.slot)} : ${o0(vo.crossing)}),
              w.y + (apron ? ${o0(va.crossPhase)} : ${o0(ga.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${o0(vo.slot)}) < ${o0(vo.slotHalfBand)}
      || abs(w.x-${o0(vo.crossing)}) < ${o0(vo.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Pc,ramp:Qi,porch:Ac}=re,t2=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${o0(Pc.phase)},0.);
  vec2 landing = (p + vec2(${o0(Sc.along)},${o0(Sc.across)}))
                  * (${o0(Pc.pitch)}/${o0(Qi.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${o0(Ac.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${o0(Ac.insert)}) return clay;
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
`,Zs=Q0(vo.axis.origin,vo.axis.along),Io=(e,o)=>v0(Zs,e,o),be=(e,o)=>Q(Zs,e,o),xr=30,e2=Q0(so.foot,[so.toward[0]-so.foot[0],so.toward[1]-so.foot[1]]),lc=e=>Q(e2,xr,-e),ca=Io(...lc(0))[0],Sn=[[2,.85],[6.4,.95],[vo.slot,.57],[vo.crossing,.57],[ca,.6]];function mn(e){for(let o=1;o<Sn.length;o++){const[t,n]=Sn[o-1],[s,a]=Sn[o];if(e<=s)return n+(a-n)*Math.max(0,(e-t)/(s-t))}return .6}function o2(e,o){const[t,n]=Io(e,o);return t>=2&&t<ca&&Math.abs(n)<1.15?mn(t):void 0}function s2(e,o){const[t,n]=Io(e,o);return t>=2.2&&t<ca+.35&&Math.abs(n)<(t<=11.45?.78:.69)}function ja(e,o){const[t,n]=Io(e,o);return t<25.6&&Math.abs(n)<2.3}function n2(e,o){const[t,n]=Io(e,o);return t>14&&t<25.7&&n>0&&n<2.25}function a2(e,o){const[t,n]=Io(e,o);return n>0&&n<1.25&&(Math.abs(t-17.48)<.93&&n>.67||Math.abs(t-22.83)<.86&&n>.54)}function No(e){const o=e.map(t=>t.length);return()=>e.forEach((t,n)=>{t.length=o[n]})}const Ts={x:-170.47,z:63.99,turn:-45,soil:.6},br=-.54,zo=e=>e+br,to={x0:-125,x1:36,z0:-86,z1:103},c2={x0:-124,x1:34,z0:-84,z1:102},[V1,s1]=lo.wall.points,yr=Math.hypot(s1[0]-V1[0],s1[1]-V1[1]),fs=Q0(s1,[s1[0]-V1[0],s1[1]-V1[1]]);function He(e,o){return Q(fs,e,-o)}function hc(e,o){const[t,n]=v0(fs,e,o);return[t,-n]}const wa=e1.frame.origin,Ic=e1.frame.toward,Ws=Q0(wa,[Ic[0]-wa[0],Ic[1]-wa[1]]);function ds(e,o){return Q(Ws,e,o)}function r2(e,o){return v0(Ws,e,o)}const ra=e=>{const o=fr.streets.find(t=>t.id===e);if(!o)throw new Error("Missing street in street_layout.json: "+e);return o.points},kn=fr.mainParkingRing,U1=ra("picasso"),h1=ra("picasso-beach-lane"),_s=ra("picasso-access"),H1=ra("bolivia"),n1=h1[0],$1=h1[h1.length-1],vn=Math.hypot($1[0]-n1[0],$1[1]-n1[1]),gn=Q0(n1,[$1[0]-n1[0],$1[1]-n1[1]]);function gs(e,o){return Q(gn,e,-o)}function Mr(e,o){const[t,n]=v0(gn,e,o);return[t,-n]}const Pn=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],Qo=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],O1=lo.island.centre,zr=lo.island.radius,Tc=Math.atan2(-Ws.cz,-Ws.cx),Ec=Math.atan2(-fs.az,-fs.ax),[xa,Cc]=lo.centreRow.points,Fa=Q0(xa,[Cc[0]-xa[0],Cc[1]-xa[1]]),i2=Math.atan2(Fa.az,Fa.ax),[ba,qc]=lo.southRow.points,l2=Q0(ba,[qc[0]-ba[0],qc[1]-ba[1]]),Sr=[...[8,16,26,36,48,58,68].map((e,o)=>{const[t,n]=ds(e,.35);return{id:`west-n-${o}`,x:t,z:n,angle:Tc,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((e,o)=>{const[t,n]=ds(e,.35);return{id:`west-s-${o}`,x:t,z:n,angle:Tc,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((e,o)=>{const t=o%2===0,[n,s]=Q(Fa,e,t?-2.4:2.4);return{id:`centre-${o}`,x:n,z:s,angle:i2+(t?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Ec,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Ec,length:3.9,width:1.72,height:1.46,seed:.78}],f1=ls.centreRowPalms.items.map(e=>e.at),h2=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],f2=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],d2=uo.parterre.corners,Ba=qs.mouth.bollard;function rt(e,o){let t=ui(e,o)+br;const[n,s]=Io(e,o);if(n>=122&&n<=130&&Math.abs(s)<=4){const a=$e((128-n)/5,0,1);t=t+(-.27-t)*a*$e((4-Math.abs(s))/1.5,0,1)}return t}function u2(e,o){const[t,n]=Io(e,o);return!!(t>=123&&t<=143&&Math.abs(n)<=5.5||e>=to.x0&&e<=to.x1&&o>=to.z0&&o<=to.z1&&(je(e,o,kn)||je(e,o,Pn)||je(e,o,Qo)||Do(e,o,_s)<=5.5||Do(e,o,U1)<=7.5||Do(e,o,h1)<=6.5||Do(e,o,H1)<=6))}function p2(e,o){if(!u2(e,o))return;let t=rt(e,o);const[n,s]=hc(e,o);if(n>=-.8&&n<=27){const h=n>=2&&n<=10.2?-2.4:0,u=n>=14?2.6:1.65;s>=h&&s<=u&&(t+=.12*$e((27-n)/2.2,0,1))}const[a,c]=Mr(e,o);if(a>=0&&a<=vn&&c>=-2.95&&c<=-1.65&&(t+=.12),je(e,o,Qo)){const[,h]=v0(l2,e,o);if(h>=1.95&&h<=3.25)t+=.28*$e((h-1.95)/1.3,0,1);else if(h>3.25){const u=$e((h-3.25)/2.4,0,1);t+=.28*(1-u)+.02*u}}return t}function m2(e,o,t=.28){for(const n of Sr){const s=e-n.x,a=o-n.z,c=Math.cos(n.angle),h=Math.sin(n.angle),u=s*c+a*h,l=-s*h+a*c;if(Math.abs(u)<n.length*.5+t&&Math.abs(l)<n.width*.5+t)return!0}return!1}function v2(e,o){if(e<to.x0||e>to.x1||o<to.z0||o>to.z1)return!1;let t=!1;const[n,s]=Io(e,o);n>=122.3&&n<=141.5&&Math.abs(s)<(n<134?.68:1.55)&&(t=!0),!t&&Do(e,o,_s)<=.85&&(t=!0),!t&&(je(e,o,kn)||je(e,o,Pn))&&(t=!0),!t&&je(e,o,Qo)&&(t=!0),!t&&(Do(e,o,H1)<=2.3||Do(e,o,U1)<=2.75)&&(t=!0);const[a,c]=Mr(e,o);if(!t&&a>=-1.5&&a<=vn+1.2&&c>=-2.7&&c<=1.45&&(t=!0),!t)return!1;const[h,u]=hc(e,o);if(h>=-yr-.25&&h<=.35&&Math.abs(u)<.45)return!1;const[l,p]=r2(e,o);if(!(l>=74.7&&l<=78.3)&&l>=.5&&l<=105.5&&Math.abs(p-3.2)<.42||Math.hypot(e-O1[0],o-O1[1])<zr+.35)return!1;for(const[f,r]of f1)if(Math.hypot(e-f,o-r)<.85)return!1;return!(je(e,o,h2)||je(e,o,f2)||je(e,o,d2)||m2(e,o)||Math.hypot(e-Ba[0],o-Ba[1])<.48)}const a1=93.6,$n=a1-aa.end,oe=-.27,On=-aa.across[0],Hs=aa.risers.map(e=>a1-e),wn=71.7,An=123;function fn(e,o){return o<On?oe*Hs.filter(t=>e>t).length/Hs.length:oe*$e((e-$n)/aa.end,0,1)}function g2(e,o){const[t,n]=Io(e,o);return t>=wn&&t<=An&&Math.abs(n)<=.95?fn(t,n):t>=94.6&&t<=96.6&&n>=-2&&n<-.95?oe:p2(e,o)}function w2(e,o){const[t,n]=Io(e,o);return t>=64&&t<=An+.25&&Math.abs(n)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&n>-1.76&&n<0||v2(e,o)}function ya(e,o){const[t,n]=be(e,o);return{x:t,z:n}}const x2=[[26,-.45,1.5],[29.7,-.45,1.5]],zs=Q0(Mn.center,Mn.forward),us=(e,o)=>Q(zs,e,o),kr=(e,o)=>v0(zs,e,o),{beds:b2,openings:y2,doorway:Ma,paving:Na}=pi,Va=[...Na.sections,...x2],In=Va.slice(1).flatMap(([e,o,t],n)=>{const[s,a,c]=Va[n];return s<e?[{a:s,b:e,l:a,r:o,t:c,s:t}]:[]});function Dc(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,n]=kr(e,o),s=.23;if(t<-7.6||t>Va.at(-1)[0]-s)return!1;if(t<.35)return Math.abs(n)<Mn.opening/2-s;const a=In.find(h=>t<=h.b),c=(t-a.a)/(a.b-a.a);return n>a.l+(a.r-a.l)*c+s&&n<a.t+(a.s-a.t)*c-s}const Pr=y2.map(e=>{const[o,t]=e.facade,n=t[0]-o[0],s=t[1]-o[1],a=Q0(o,[n,s]);return{...e,frame:a,mid:Math.hypot(n,s)*e.at}}),Fe=Q0([...re.origin],[...re.along]),Ge=re.end,Yn=[0,10,18,20.78,22.212226,23.61,29.5,Ge],xo=e=>-.88552083*Math.max(0,(e-29.5)/(Ge-29.5)),os=(e,o=0)=>Q(Fe,e,o+xo(e)),za=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(re.gate-re.ramp.end)/13.2];function pe(e){const o=Math.max(1,Yn.findIndex(t=>t>=e));return za[o-1]+(za[o]-za[o-1])*(e-Yn[o-1])/(Yn[o]-Yn[o-1])}function ia(e,o){const[t,n]=v0(Fe,e,o);return[t,n-xo(t)]}function M2(e,o){const[t,n]=ia(e,o);if(Math.abs(t-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(t>=-1e-7&&t<=Ge&&Math.abs(n)<=1)return pe(t)}function z2(e,o){const[t,n]=ia(e,o);if(!(t<-.5||t>Ge||Math.abs(n)>1.5))return Math.abs(t-22.212226)<.77&&n<-.74?!0:t>=-1e-7&&Math.abs(n)<(t>Ge-.45?.61:.77)}const S2=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,n])=>[[e,t],[o,t],[o,n],[e,n]].map(([s,a])=>Q(Fe,s,a)));function k2(e,o){const[t,n]=v0(Fe,e,o);return t>11&&t<34.6&&n>-4.2&&n<5.4}const P2=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,n,s])=>{const[a,c]=os(Number(o));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:a,z:c,yaw:Number(t),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),A2=[{s:11.45,c:-2.34,y:2.29,nx:-Fe.ax,nz:-Fe.az},{s:26.68,c:1.04,y:2.03,nx:-Fe.cx,nz:-Fe.cz}].map(({s:e,c:o,y:t,nx:n,nz:s})=>{const[a,c]=Q(Fe,e,o);return{x:a,y:t,z:c,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),Xn={x0:-186,x1:-117,z0:10,z1:126},I2={x0:-250,x1:-100,z0:-20,z1:140},T2=36.4552,E2=-5.05,[C2,q2]=us(-1.45,0),[D2,_2]=us(12,.14),fc=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...P2,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...ya(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...ya(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...ya(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:C2,z:q2,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:D2,z:_2,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function G2(e){if(!e)return null;const o=e.toUpperCase();return fc.find(t=>t.id===o)??null}const As={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},x1={grain:.019,halo:.032,fringe:0,distort:.103},_c={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function R2(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),n=s=>{const a=e.get(s);return a?Number(a):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in As?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:n("w"),h:n("h"),debug:e.get("debug")}}const Wn=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function b1(){const e=new bi(new Uint16Array(4),1,1,1);return e.format=oc,e.type=sa,e.needsUpdate=!0,e}const F0={uTime:{value:0},uSunDir:{value:new ot(0,1,0)},uSunColor:{value:new y0(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new y0(.8,.6,.4)},uSkyZenith:{value:new y0(.1,.2,.4)},uSkyMid:{value:new y0(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new y0(1,.5,.2)},uSkyGround:{value:new y0(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:b1()},uProbeB:{value:b1()},uProbeC:{value:b1()},uProbeD:{value:b1()},uProbeOrigin:{value:new ot(0,0,0)},uProbeSize:{value:new ot(1,1,1)},uProbeOn:{value:0},uPcss:{value:new io(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new io(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new io(0,0,-100,1))},uGroundBounce:{value:new y0(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new io(0,0,0,0))},uSkyWarm:{value:0}},dc=new jo;dc.setAttribute("position",new ye([-1,-1,0,3,-1,0,-1,3,0],3));dc.setAttribute("uv",new ye([0,0,2,0,0,2],2));const W2="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",v1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,L2=new yi(-1,1,1,-1,0,1),Ar=new sc,uc=new U0(dc,void 0);uc.frustumCulled=!1;Ar.add(uc);function $o(e,o,t={}){return new nc({vertexShader:W2,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Oo(e,o,t){uc.material=o,e.setRenderTarget(t),e.render(Ar,L2)}function ss(e,o,t={}){return new dr(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:sa,format:oc,minFilter:i1,magFilter:i1,depthBuffer:!1,generateMipmaps:!1,...t})}const j2=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${v1}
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
}`,F2=`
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
}`;class B2{constructor(o,t){Ot(this,"rt");Ot(this,"tmp");Ot(this,"gtao");Ot(this,"blur");Ot(this,"frame",0);this.rt=ss(o,t,{type:La}),this.tmp=ss(o,t,{type:La}),this.gtao=$o(j2,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Ne},uProj:{value:new Ne},uRes:{value:new qe(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=$o(F2,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new qe(1/o,1/t)},uProjInv:{value:new Ne}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,n,s){const a=this.gtao.uniforms;a.tDepth.value=n,a.tG.value=s,a.uProjInv.value.copy(t.projectionMatrixInverse),a.uProj.value.copy(t.projectionMatrix),a.uFrame.value=this.frame++%16,Oo(o,this.gtao,this.tmp);const c=this.blur.uniforms;c.tAO.value=this.tmp.texture,c.tDepth.value=n,c.uProjInv.value.copy(t.projectionMatrixInverse),Oo(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const N2=`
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
}`,V2=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class U2{constructor(o,t){Ot(this,"down",[]);Ot(this,"up",[]);Ot(this,"downMat");Ot(this,"upMat");Ot(this,"levels",5);this.downMat=$o(N2,{tSrc:{value:null},uTexel:{value:new qe},uClamp:{value:40}}),this.upMat=$o(V2,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new qe},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(ss(o/s,t/s)),this.up.push(ss(o/s,t/s))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,n,s){let a=t,c=n,h=s;for(let g=0;g<this.levels;g++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/c,1/h),Oo(o,this.downMat,this.down[g]),a=this.down[g].texture,c=this.down[g].width,h=this.down[g].height;let u=this.down[this.levels-1].texture,l=this.down[this.levels-1].width,p=this.down[this.levels-1].height;for(let g=this.levels-1;g>=0;g--)this.upMat.uniforms.tLow.value=u,this.upMat.uniforms.tHigh.value=this.down[g].texture,this.upMat.uniforms.uTexel.value.set(1/l,1/p),this.upMat.uniforms.uMix.value=g===this.levels-1?0:.85,Oo(o,this.upMat,this.up[g]),u=this.up[g].texture,l=this.up[g].width,p=this.up[g].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const H2=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${v1}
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
}`,$2=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${v1}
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
}`,O2=`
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
}`;class Y2{constructor(o,t){Ot(this,"merged");Ot(this,"ldr");Ot(this,"fxaa");Ot(this,"merge");Ot(this,"comp");this.merged=ss(o,t,{generateMipmaps:!0,minFilter:Mi}),this.ldr=ss(o,t,{type:La}),this.fxaa=$o(O2,{tSrc:{value:null},uRes:{value:new qe(o,t)}}),this.merge=$o(H2,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new qe(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new io(0,0,0,0)},uGRes:{value:new qe(o,t)}}),this.comp=$o($2,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new qe(o,t)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:x1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:x1.halo},uFringe:{value:x1.fringe},uDistort:{value:x1.distort},uAutoExp:{value:1},uSunUV:{value:new ot},uSunCol:{value:new y0},uFlare:{value:1},uGlare:{value:new ot},uWarm:F0.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,n,s){this.merge.uniforms.uHazeCol.value.set(o,t,n,s)}mergeInputs(o,t,n,s,a,c,h,u,l){const p=this.merge.uniforms;p.tDepth.value=h??null,u&&(p.uNear.value=u.near,p.uFar.value=u.far),l&&p.uShaftRes.value.copy(l),p.tColor.value=t,p.tG.value=n,p.tAO.value=s,p.tShaft.value=a,p.tSSR.value=c,p.uAO.value=s?1:0,p.uShaft.value=a?1:0,p.uSSR.value=c?1:0,Oo(o,this.merge,this.merged)}finish(o,t,n,s,a){const c=this.comp.uniforms;c.uSunUV.value.copy(a.sunUV),c.uSunCol.value.copy(a.sunCol),c.uFlare.value=a.flare,a.glare?c.uGlare.value.copy(a.glare):c.uGlare.value.set(0,0,0),c.tHdr.value=t,c.tBloom.value=n,c.tExp.value=s,c.tG.value=a.gbuf,c.uCourt.value=a.court,c.uEV.value=a.ev,c.uBodycam.value=a.bodycam,c.uSharp.value=a.sharp,c.uGrain.value=a.grain,c.uTime.value=a.time,c.uTone.value=a.tone,c.uAutoExp.value=a.auto?1:0,Oo(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Oo(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const X2=`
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
}`;class Z2{constructor(){Ot(this,"a",ss(1,1));Ot(this,"b",ss(1,1));Ot(this,"mat");Ot(this,"first",1);this.mat=$o(X2,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new qe(1,1)}})}get texture(){return this.a.texture}render(o,t,n,s,a,c){const h=this.mat.uniforms;h.tColor.value=t,h.tG.value=c,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(a,.1),h.uFirst.value=this.first,h.uSize.value.set(n,s),this.first=0,Oo(o,this.mat,this.b);const u=this.a;this.a=this.b,this.b=u}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Ae={segments:24,rectangles:8,mats:4,air:4};function Tn(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function nn(e){return{value:Array.from({length:e},()=>new io(0,0,0,0))}}function y1(e,o){const t=new Map;for(const n of e){if(!n.id||t.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);t.set(n.id,n)}return t}function K2(e){const o=y1(e,"section"),t=new Map;let n=0,s=0,a=0;for(const x of o.values()){t.set(x.id,y1(x.lanes,x.id+" lane")),y1(x.rectangles,x.id+" rectangle"),y1(x.mats,x.id+" mat");for(const v of x.lanes){if(v.pts.length<2)throw Error(`Empty lane ${x.id}/${v.id}`);n+=v.pts.length-1}s+=x.rectangles.length,a+=x.mats.length}Tn("lane segments",n,Ae.segments),Tn("rectangles",s,Ae.rectangles),Tn("mats",a,Ae.mats);const c=nn(Ae.segments),h=nn(Ae.segments),u=nn(Ae.rectangles),l=nn(Ae.rectangles),p=nn(Ae.rectangles),g=nn(Ae.mats),f={value:new io(0,0,0,0)};let r=0,i=0,d=0;for(const x of o.values()){const v=t.get(x.id);for(const m of[...v.keys()].sort()){const y=v.get(m);let M=0;for(let k=1;k<y.pts.length;k++){const[z,b]=y.pts[k-1],[S,T]=y.pts[k],q=Math.hypot(S-z,T-b);if(!(q>0&&Number.isFinite(q)&&y.hw>0))throw Error(`Invalid segment ${x.id}/${m}/${k-1}`);c.value[r].set(z,b,S,T),h.value[r++].set(y.hw,y.front,M,y.kind),M+=q}}for(const m of x.rectangles)u.value[i].set(m.f.ox,m.f.oz,m.f.ax,m.f.az),l.value[i].set(m.a0,m.a1,m.c0,m.c1),p.value[i++].set(m.kind,m.y,0,0);for(const m of x.mats)g.value[d].set(m.x,m.z,m.along,m.angle),f.value.setComponent(d++,m.across)}function w(x,v,m){var M,k;const y=(k=(M=t.get(x))==null?void 0:M.get(v))==null?void 0:k.pts;if(!(y!=null&&y[m])||!y[m+1])throw Error(`Missing paving axis ${x}/${v}/${m}`);return{value:new io(...y[m],...y[m+1])}}return{segment:w,uniforms:{uLaneA:c,uLaneB:h,uRectA:u,uRectB:l,uRectC:p,uMatA:g,uMatAcross:f}}}const J2=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${Ae.air}]; uniform vec4 uAirB[${Ae.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${v1}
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
}`;class Q2{constructor(o,t,n,s){Ot(this,"rt");Ot(this,"mat");Ot(this,"frame",0);Ot(this,"invVP",new Ne);Tn("shaft air boxes",s.length,Ae.air),this.rt=ss(o,t);const a=Array.from({length:Ae.air},()=>new io),c=Array.from({length:Ae.air},()=>new io);s.forEach((h,u)=>{a[u].set(h.cx,h.cz,h.halfLen,h.halfWidth),c[u].set(h.ax,h.az,h.density,h.height)}),this.mat=$o(J2,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Ne},uCam:{value:new ot},uSunDir:{value:new ot},uSunColor:{value:new y0},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:c}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,a,c){const h=s.shadow.map;if(!h)return!1;const u=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),u.tDepth.value=n,u.tShadow.value=h.texture,u.uShadowMat.value.copy(s.shadow.matrix),u.uCam.value.copy(t.position),u.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),u.uSunColor.value.copy(a),u.uFrame.value=this.frame++%32,u.uTime.value=performance.now()/1e3,u.uNear.value=t.near,u.uFar.value=t.far,u.uGain.value=c,u.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,Oo(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const tl=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${v1}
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
}`;class el{constructor(o,t,n){Ot(this,"rt");Ot(this,"mat");Ot(this,"frame",0);this.rt=ss(o,t),this.mat=$o(tl,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Ne},uProjInv:{value:new Ne},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,a){const c=this.mat.uniforms;c.tColor.value=n,c.tDepth.value=s,c.tG.value=a,c.uProj.value.copy(t.projectionMatrix),c.uProjInv.value.copy(t.projectionMatrixInverse),c.uFrame.value=this.frame++%16,Oo(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const ol=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class sl{constructor(o,t){Ot(this,"renderer");Ot(this,"sceneRT");Ot(this,"width",2);Ot(this,"height",2);Ot(this,"preset",As.balanced);Ot(this,"caps");Ot(this,"ao",null);Ot(this,"shafts",null);Ot(this,"ssr",null);Ot(this,"bloom");Ot(this,"exposure",new Z2);Ot(this,"comp");Ot(this,"debugMat",$o(ol,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Ot(this,"airs",[]);Ot(this,"sun",null);Ot(this,"sunColor",new y0(1,1,1));Ot(this,"shaftGain",1);Ot(this,"flare",1);Ot(this,"glareWorld",null);Ot(this,"glareAmt",0);Ot(this,"glareV",new ot);Ot(this,"hazeDensity",.03);Ot(this,"hazeScale",1.1);Ot(this,"preRender",[]);Ot(this,"debug",null);Ot(this,"fixedExposure",null);Ot(this,"viewEV",0);Ot(this,"sunUV",new ot);Ot(this,"sunTmp",new ot);Ot(this,"camera",null);Ot(this,"shaftResV",new qe(1,1));this.settings=t;const n=new zi({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=Si,n.outputColorSpace=ki,n.shadowMap.enabled=!0,n.shadowMap.type=Pi,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),a=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=F0.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,n,s=1){let a=o*n,c=t*n;const h=this.preset.maxPixels,u=Math.min(1,Math.sqrt(h/(a*c)))*s;a=Math.max(2,Math.round(a*u)),c=Math.max(2,Math.round(c*u)),!(a===this.width&&c===this.height&&this.sceneRT)&&(this.width=a,this.height=c,this.renderer.setPixelRatio(1),this.renderer.setSize(a,c,!1),this.build())}build(){var l,p,g,f;const o=this.width,t=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(l=this.sceneRT)==null||l.dispose();const a=new Ai(o,t);a.type=Ii,this.sceneRT=new dr(o,t,{type:sa,format:oc,count:2,samples:s,minFilter:i1,magFilter:i1,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const c=r=>[Math.max(2,Math.round(o*r)),Math.max(2,Math.round(t*r))];if((p=this.ao)==null||p.dispose(),this.ao=null,n.gtao!=="off"){const[r,i]=c(n.gtao==="half"?.5:1);this.ao=new B2(r,i)}(g=this.shafts)==null||g.dispose();const[h,u]=c(n.rayScale);if(this.shafts=new Q2(h,u,n.steps,this.airs),(f=this.ssr)==null||f.dispose(),this.ssr=null,n.ssr!=="off"){const[r,i]=c(n.ssr==="half"?.5:1);this.ssr=new el(r,i,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new U2(o,t),this.comp?this.comp.resize(o,t):this.comp=new Y2(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,n){const s=this.renderer,a=this.settings();for(const f of this.preRender)f(s,o,t);this.camera=t,F0.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const c=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let l=null;this.ao&&a.ao&&(this.ao.render(s,t,c,u),l=this.ao.rt.texture);let p=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(s,t,c,this.sun,this.sunColor,this.shaftGain)&&(p=this.shafts.rt.texture);let g=null;this.ssr&&a.reflections&&(this.ssr.render(s,t,h,c,u),g=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,h,u,l,p,g,c,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,n,a),s.setRenderTarget(null)}finishFrom(o,t,n){var h;const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const u=this.debugMat.uniforms;let l=o;u.uMode.value=0,this.debug==="ao"&&this.ao?(l=this.ao.rt.texture,u.uMode.value=0):this.debug==="shafts"&&this.shafts?(l=this.shafts.rt.texture,u.uMode.value=2,u.uScale.value=1):this.debug==="g"?(l=this.sceneRT.textures[1],u.uMode.value=2,u.uScale.value=1):this.debug==="depth"?(l=this.sceneRT.depthTexture,u.uMode.value=1):this.debug==="ssr"&&this.ssr?(l=this.ssr.rt.texture,u.uMode.value=2):this.debug==="bloom"?(l=this.bloom.output,u.uMode.value=2,u.uScale.value=1):this.debug==="hdr"&&(l=this.sceneRT.textures[0],u.uMode.value=2,u.uScale.value=.3),u.tSrc.value=l,Oo(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const u=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),l=u.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new ot(0,0,-1).applyQuaternion(this.camera.quaternion).dot(u)>0&&Math.abs(l.x)<.98&&Math.abs(l.y)<.98&&this.sunUV.set(l.x*.5+.5,l.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const u=this.glareWorld.clone().project(this.camera),l=this.glareWorld.clone().sub(this.camera.position),p=new ot(0,0,-1).applyQuaternion(this.camera.quaternion);l.dot(p)>0&&Math.abs(u.x)<.95&&Math.abs(u.y)<.95&&this.glareV.set(u.x*.5+.5,u.y*.5+.5,this.glareAmt)}const a=(h=this.camera)==null?void 0:h.position,c=a&&n.time==="midday"&&n.tone==="filmic"&&this.fixedExposure===null?1-ee.smoothstep(Math.hypot(a.x+151.8,a.z-58.4),3.1,7):0;this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{court:c,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:t.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const n=this.renderer,s=this.settings();for(const g of this.preRender)g(n,o,t);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const a=this.sceneRT.depthTexture,c=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let u=null;this.ao&&s.ao&&(this.ao.render(n,t,a,h),u=this.ao.rt.texture);let l=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,t,a,this.sun,this.sunColor,this.shaftGain)&&(l=this.shafts.rt.texture);let p=null;return this.ssr&&s.reflections&&(this.ssr.render(n,t,c,a,h),p=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,c,h,u,l,p,a,t,this.shaftRes()),this.comp.merged.texture}}const ts=Math.PI/180;function nl(e,o,t){const s=e.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*s)%360,c=(357.528+.9856003*s)%360*ts,h=(a+1.915*Math.sin(c)+.02*Math.sin(2*c))*ts,u=(23.439-4e-7*s)*ts,l=Math.asin(Math.sin(u)*Math.sin(h)),p=Math.atan2(Math.cos(u)*Math.sin(h),Math.cos(h)),f=((280.46061837+360.98564736629*s)%360+t)*ts-p,r=o*ts,i=Math.sin(r)*Math.sin(l)+Math.cos(r)*Math.cos(l)*Math.cos(f),d=Math.asin(i),w=Math.atan2(Math.sin(f),Math.cos(f)*Math.sin(r)-Math.tan(l)*Math.cos(r))+Math.PI;return{elevation:d/ts,azimuth:(w/ts%360+360)%360}}function al(e){const o=e.elevation*ts,t=e.azimuth*ts;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function cl(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*ts)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(c=>Math.exp(-c*t)),a=Math.max(...s);return[s[0]/a,s[1]/a,s[2]/a]}const rl={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},xn={el:NaN,az:NaN},Es={el:NaN,az:NaN};function Gc(e){const o=rl[e],t=nl(new Date(o.when),T2,E2);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(Es.el)&&Number.isFinite(Es.az)&&(t.elevation=Es.el,t.azimuth=Es.az),Number.isFinite(xn.el)&&(t.elevation=xn.el),Number.isFinite(xn.az)&&(t.azimuth=xn.az);const n=al(t),s=new ot(n[0],n[1],n[2]).normalize(),a=cl(e==="golden"?Math.min(t.elevation,F0.uSkyWarm.value>0?5.5:8.5):t.elevation),c=new y0(a[0],a[1],a[2]);return F0.uSunDir.value.copy(s),F0.uSunColor.value.copy(c),F0.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),F0.uSkyHorizon.value.setRGB(...o.horizon),F0.uSkyMid.value.setRGB(...o.mid),F0.uSkyZenith.value.setRGB(...o.zenith),F0.uSkyGlow.value.setRGB(...o.glow),F0.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:s,colour:c}}const il=`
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
}`,ll=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Rc=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${il}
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
}`;function Wc(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const n=e?Rc:Rc.replace("layout(location = 1) out highp vec4 gNormal;","");return new nc({vertexShader:ll,fragmentShader:n,defines:t,uniforms:{uSunDir:F0.uSunDir,uSunColor:F0.uSunColor,uSkyHorizon:F0.uSkyHorizon,uSkyMid:F0.uSkyMid,uSkyGain:e?F0.uSkyGain:{value:1},uExpTex:F0.uExpTex,uSkyZenith:F0.uSkyZenith,uSkyGlow:F0.uSkyGlow,uSkyGround:F0.uSkyGround,uSkyWarm:F0.uSkyWarm,uDisc:{value:60}},side:qi,depthWrite:!1,depthTest:!1,toneMapped:!1})}class hl{constructor(o){Ot(this,"dome");Ot(this,"cubeRT");Ot(this,"cubeCam");Ot(this,"capScene",new sc);Ot(this,"pmrem");Ot(this,"envRT",null);this.renderer=o;const t=new Ro(1,3);this.dome=new U0(t,Wc(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new U0(t,Wc(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new Ti(128,{type:sa,generateMipmaps:!1}),this.cubeCam=new Ei(.1,10,this.cubeRT),this.pmrem=new Ci(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class L0{constructor(){Ot(this,"pos",[]);Ot(this,"nor",[]);Ot(this,"uv",[]);Ot(this,"idx",[]);Ot(this,"seeds",[]);Ot(this,"seed",0);Ot(this,"extra",{});Ot(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,n,s,a){const c=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const u=this.extraSize[h],l=a&&a[h]?a[h]:new Array(u).fill(0);for(let p=0;p<u;p++)this.extra[h].push(l[p])}return c}tri(o,t,n){this.idx.push(o,t,n)}quad(o,t,n,s,a=0,c=0,h){const u=Cn(o,t,s),l=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),p=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),g=this.vertex(o,u,a,c,h),f=this.vertex(t,u,a+l,c,h),r=this.vertex(n,u,a+l,c+p,h),i=this.vertex(s,u,a,c+p,h);this.tri(g,f,r),this.tri(g,r,i)}quadUV(o,t,n,s,a,c,h,u){const l=Cn(o,t,s),p=this.vertex(o,l,a[0],a[1]),g=this.vertex(t,l,c[0],c[1]),f=this.vertex(n,l,h[0],h[1]),r=this.vertex(s,l,u[0],u[1]);this.tri(p,g,f),this.tri(p,f,r)}box(o,t,n,s,a,c){this.quad([o,t,c],[s,t,c],[s,a,c],[o,a,c],o,t),this.quad([s,t,n],[o,t,n],[o,a,n],[s,a,n],-s,t),this.quad([s,t,c],[s,t,n],[s,a,n],[s,a,c],c,t),this.quad([o,t,n],[o,t,c],[o,a,c],[o,a,n],-n,t),this.quad([o,a,c],[s,a,c],[s,a,n],[o,a,n],o,-c),this.quad([o,t,n],[s,t,n],[s,t,c],[o,t,c],o,n)}obox(o,t,n,s,a,c,h,u){const l=-s,p=n,g=a/2,f=c/2,r=(m,y)=>[o+n*m+l*y,t+s*m+p*y],i=r(-g,-f),d=r(g,-f),w=r(g,f),x=r(-g,f),v=(m,y)=>this.quad([m[0],h,m[1]],[y[0],h,y[1]],[y[0],u,y[1]],[m[0],u,m[1]],0,h);v(d,i),v(w,d),v(x,w),v(i,x),this.quad([i[0],u,i[1]],[x[0],u,x[1]],[w[0],u,w[1]],[d[0],u,d[1]],0,0)}horizontal(o,t,n=!0,s,a=[]){const c=[...o];for(const f of a)c.push(...f);const h=o.map(f=>new qe(f[0],f[1])),u=a.map(f=>f.map(r=>new qe(r[0],r[1]))),l=p1.triangulateShape(h,u),p=n?[0,1,0]:[0,-1,0],g=this.vertexCount;for(const f of c){const r=s?s(f[0],f[1]):[f[0],f[1]];this.vertex([f[0],t,f[1]],p,r[0],r[1])}for(const f of l){const r=c[f[0]],i=c[f[1]],d=c[f[2]];(i[0]-r[0])*(d[1]-r[1])-(i[1]-r[1])*(d[0]-r[0])<0===n?this.tri(g+f[0],g+f[1],g+f[2]):this.tri(g+f[0],g+f[2],g+f[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+t)}build(){const o=new jo;o.setAttribute("position",new ye(this.pos,3)),o.setAttribute("normal",new ye(this.nor,3)),o.setAttribute("uv",new ye(this.uv,2)),o.setAttribute("aSeed",new ye(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new ye(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new ur(this.idx,1):new pr(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function Cn(e,o,t){const n=o[0]-e[0],s=o[1]-e[1],a=o[2]-e[2],c=t[0]-e[0],h=t[1]-e[1],u=t[2]-e[2];let l=s*u-a*h,p=a*c-n*u,g=n*h-s*c;const f=Math.hypot(l,p,g)||1;return l/=f,p/=f,g/=f,[l,p,g]}const fl=`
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
`,dl=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,ul=`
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
`;function A0(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new Di({...o,clearcoat:1}):new _i(o);return t.shadowSide=_o,t.onBeforeCompile=n=>{if(n.uniforms.uTime=F0.uTime,n.uniforms.uWind=F0.uWind,n.uniforms.uSunDir=F0.uSunDir,n.uniforms.uSunColor=F0.uSunColor,n.uniforms.uBounce=F0.uBounce,n.uniforms.uProbeOn=F0.uProbeOn,n.uniforms.uProbeA=F0.uProbeA,n.uniforms.uProbeB=F0.uProbeB,n.uniforms.uProbeC=F0.uProbeC,n.uniforms.uProbeD=F0.uProbeD,n.uniforms.uProbeOrigin=F0.uProbeOrigin,n.uniforms.uProbeSize=F0.uProbeSize,n.uniforms.uPcss=F0.uPcss,n.uniforms.uFlash=F0.uFlash,n.uniforms.uCoverA=F0.uCoverA,n.uniforms.uCoverB=F0.uCoverB,n.uniforms.uGroundBounce=F0.uGroundBounce,n.uniforms.uSkyWarm=F0.uSkyWarm,e.uniforms)for(const l of Object.keys(e.uniforms))n.uniforms[l]=e.uniforms[l];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${dl}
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
${fl}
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
`:"")+ul;s=s.replace("#include <lights_fragment_maps>",c?`#define ${c}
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=s},t.customProgramCacheKey=()=>e.key,t}function l0(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Fs(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function P(e,o,t){return o+(t-o)*e()}function D0(e,o,t){const[n,s]=be(e,o);return new ot(n,t,s)}const we=e=>[e.x,e.y,e.z];function zt(e,o,t,n,s=n,a=6){const c=t.clone().sub(o).normalize(),h=c.clone().cross(Math.abs(c.y)>.9?new ot(1,0,0):new ot(0,1,0)).normalize(),u=c.clone().cross(h),l=p=>h.clone().multiplyScalar(Math.cos(p*2*Math.PI/a)).addScaledVector(u,Math.sin(p*2*Math.PI/a));for(let p=0;p<a;p++){const g=l(p),f=l(p+1);if(a>=6&&n>=.01)for(const[r,i,d]of[[o,n,-1],[t,s,1]]){const w=we(c.clone().multiplyScalar(d)),x=e.vertex(we(r),w,0,0),v=m=>e.vertex(we(r.clone().addScaledVector(m,i)),w,m.dot(h)*i,m.dot(u)*i);e.tri(x,v(d>0?g:f),v(d>0?f:g))}e.quad(we(o.clone().addScaledVector(g,n)),we(o.clone().addScaledVector(f,n)),we(t.clone().addScaledVector(f,s)),we(t.clone().addScaledVector(g,s)))}}const ws=(e,o,t)=>new ot(o*Math.cos(e),t,o*Math.sin(e));function la(e,o,t,n){function s(u,l,p){t(u,l,.005,.0015,3);const g=e()*.5;for(let f=0;f<11;f++){const r=f*2.4+l.x*.9,i=f%2===0||o>=.75,d=.06+e()*.085,w=.023+e()*.025,x=.035+e()*.086,v=.045+e()*.075,m=g+.18*e();i&&n(u.clone().lerp(l,f/10),r,d,w,x,v,m)}if(p&&e()<.34)for(let f=0;f<6;f++)n(l,f*1.047,.044,.03,.055+e()*.029,.025,p)}function a(u,l,p,g,f=0){for(let r=0;r<8;r++){const i=r*2.4+l,d=u.clone().add(ws(i,g*.58,p*(.34+e()*.31)));t(u,d,.017,.006,5);for(let w=0;w<5;w++){const x=i+w*.91-1.82,v=d.clone().add(ws(x,g*(.34+e()*.45),p*(.08+e()*.35)));s(d,v,f)}}}function c(u,l,p,g){t(u,l,.026,.017),t(l,p,.018,.009);for(let f=0;f<8;f++){const r=p.clone().lerp(l,e()**2),i=r.clone().add(ws(2.4*f,.19+e()*.24,e()*.45-.12));t(r,i,.009,.004,4);for(let d=0;d<4;d++)s(i,i.clone().add(ws(d*1.57,.12+e()*.15,e()*.43-.22)),g)}}function h(u,l,p){t(u,l,.133,.085,9);for(const g of p)t(l,g,.078,.051,9);for(let g=0;g<13;g++){const f=p[g%p.length],r=f.clone().add(ws(g*2.4,.23+e()*.23,.04+e()*.2)),i=r.clone().add(ws(g*2.4+.38,.39+e()*.64,.11+e()*.84));t(f,r,.042,.03),t(r,i,.03,.013);for(let d=0;d<12;d++){const w=i.clone().add(ws(d*2.4,.52,e()*.83-.31));t(i,w,.014,.004,4);for(let x=0;x<6;x++)s(w,w.clone().add(ws(x,.28,e()*.55-.26)),0)}}}return{climber:c,shrub:a,tree:h}}const Lc=new ot(0,1,0),M1=(e,o,t)=>new ot(o*Math.cos(e),t,o*Math.sin(e));function pl(e,o){const t=new ho;t.name="W1-planting";let n=l0(3090);const s=new L0,a=new L0,c=new L0;function h(w,x,v,m,y,M,k,z=2){const b=M1(x+Math.PI/2,1,0),S=M1(x,v,y);s.seed=k;const T=b.clone().multiplyScalar(8e-4);let q=[w.clone().sub(T),w,w.clone().add(T)];for(let E=1;E<=z;E++){const I=E/z,A=w.clone().addScaledVector(S,I).addScaledVector(Lc,-M*I*I),C=m*(.035+.965*Math.sin(I*Math.PI)**.64),G=A.clone().addScaledVector(Lc,-.24*C),W=[G.clone().addScaledVector(b,-C),A,G.clone().addScaledVector(b,C)];for(let D=0;D<2;D++)s.quadUV(we(q[D]),we(W[D]),we(W[D+1]),we(q[D+1]),[D/2,(E-1)/z],[D/2,I],[(D+1)/2,I],[(D+1)/2,(E-1)/z]);q=W}}const{climber:u,shrub:l,tree:p}=la(()=>n(),o,(w,x,v,m,y)=>{if(zt(a,w,x,Math.max(v,.007),Math.max(m,.0035),y),y===5&&w.y<.69)for(let M=1;M<=6;M++)h(w.clone().lerp(x,M/7),M*2.4+x.z,.118,.052,.095,.064,.29)},(w,x,v,m,y,M,k)=>{const z=k>.7?.93:w.y>1.55?1.57:1.17;h(w,x,v*z,m*z,y,M*z,k)});for(let w=11.82;w<25.6;w+=.245+n()*.1)l(D0(w,-1.31,.678),w,.59+.19*n(),.22);n=l0(4094428816);for(const[w,x,v]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const m=D0(w,-1.76,.67);for(let y=-2;y<=2;y++){const M=m.clone().lerp(D0(w+y*.38,-1.68,.69+x),.62),k=D0(w+y*.43,-1.73+n()*.14,.67+x+n()*.37);u(m,M,k,v)}}n=l0(3092);for(let w=-3;w<=3;w++)u(D0(28.25,-1.76,.68),D0(28.25+w*.18,-1.8,1.46),D0(28.25+w*.41,-1.69,1.87+.17*n()),.91);n=l0(3685289768);for(const w of[19.13,23.93,24.33]){const x=D0(w,-1.4,1.43+n()*.35);zt(a,D0(w+.09,-1.39,.67),x,.038,.023);for(let v=0;v<23;v++)h(x,v*2.4,.3+n()*.25,.078,.26+n()*.48,.14+v*.04,.735,8)}n=l0(687629809);const g=D0(7.5,-2.03,2.36);zt(c,D0(7.26,-1.85,1.37),g,.165,.121,9);for(let w=0;w<17;w++){const x=w*2.4,v=g.clone().add(M1(x,.48,.71-w*.056));zt(a,g,v,.026,.015);for(let m=-8;m<=8;m++)h(v,x+m*.123,.69-.003*m*m,.047,.75-w*.044,.25+n()*.31,.33+n()*.29,4)}n=l0(2770714907);for(let w=6.57;w<8.82;w+=.31)l(D0(w,-1.3,1.38),w,.19,.24,.81);n=l0(724199201);const f=D0(11.84,-1.65,1.31);zt(c,D0(11.82,-1.54,.684),f,.14,.109,9);for(let w=0;w<19;w++){const x=w*2.4,v=.63+.15*n(),m=.95-.032*w;let y=f;for(let M=1;M<=20;M++){const k=M/20,z=f.clone().add(M1(x,v*k,m*k-.38*k*k));if(zt(a,y,z,.009,.007,3),M>=3)for(const b of[-1,1])h(z,x+b*1.12,.176*Math.sin(k*2.99),.011,.088,.045,.24);y=z}}n=l0(1164211280);for(const w of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])l(D0(w,-1.53,.68),w,(w<14?1.51:.91)+.39*n(),.35,w<13?.81:.91);n=l0(3090);for(const w of[12.03,12.57,13.07,13.62,14.07])l(D0(w,-1.43,.68),w,1.39+n()*.38,.29);n=l0(1925033327);const r=D0(13.43,2.26,2.57);p(D0(13.75,2.33,0),r,[D0(13.04,2.37,3.15),D0(13.79,2.13,2.96),D0(13.39,1.76,3.34)]);const i=A0({key:"W1-garden",translucency:!0,surface:`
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
}`});i.side=_o;const d=new U0(s.build(),i);d.name="W1-garden",d.castShadow=d.receiveShadow=!0,t.add(d);for(const[w,x,v]of[["W1-bark",a,e.bark],["W1-palmBark",c,e.palmBark]]){const m=new U0(x.build(),v);m.name=w,m.castShadow=m.receiveShadow=!0,t.add(m)}return t.userData.dispose=()=>{t.removeFromParent();for(const w of t.children)w instanceof U0&&w.geometry.dispose();i.dispose()},t}const Y1=Q0(be(0,0),[22.77,45.73]),Ks=(e,o=0)=>Q(Y1,e,-o);function Ss(e,o){const[t,n]=v0(Y1,e,o);return[t,-n]}const ks=e=>.85-.04*$e((e-2)/42,0,1),vs=[1.35,2.8],qn=vs[0]-.38,X1=e=>{const o=$e((1.56-e)/.56,0,1);return vs[0]-(vs[0]-qn)*o*o},Ir=(e,o)=>pe(e)-.39*$e((o-1)/4.3,0,1);function ml(e,o){const[t,n]=Ss(e,o);if(!(t<-2||t>53||n<-2.4||n>10.5)){if(t>44){const[s,a]=ia(e,o);if(s>=X1(a)&&s<=vs[1]&&a>=1&&a<=5.3)return Ir(s,a);if(s<=0&&Math.abs(a)<=1)return ks(t)}if(n<=1.85||Io(e,o)[0]<=2&&t<2)return ks(t)}}function vl(e,o){const[t,n]=Ss(e,o);if(t<-1.45||t>53||n<-1.83||n>10.5)return!1;if(t<47.75&&n<1.72)return!0;if(t<2){const[c,h]=Io(e,o);return c<2.35&&Math.abs(h)<.77}if(t<44)return!1;const[s,a]=ia(e,o);return s<=.05&&Math.abs(a)<.76||s>X1(a)+.2&&s<vs[1]-.2&&a>.65&&a<5.05}const hs=.5,Bs=5.18;function gl(e,o){const t=[],n=([A,C],G)=>[A,G,C],s=(A,C,G)=>n(Q(e,A,C),G),a=(A,C,G)=>n(Q(o,A,C),G),c=es.steps.width/2,h=es.steps.risers[0],u=es.steps.end,l=pn.planter.ring,p=n(l[5],0),g=n(l[4],0),f=n(l[3],0),r=s(h,-c,0),i=s(u,-c,hs),d=s(Bs,-c,hs),w=s(Bs,c,hs),x=a(ne.end,ne.across[1],hs),v=a(ne.end,1.05,hs),m=[-139.4,hs,99.8],y=[-141.1,0,99.8],M=s(Bs+1.6,-c,0),k=(A,C,G,W)=>t.push([A,C,G],[A,G,W]);k(r,i,m,p),t.push([p,m,g],[g,m,f]),t.push([f,m,v]),k(i,d,y,m),t.push([d,M,y],[y,v,m]);const z=n(os(Ge,-1),pe(Ge)),b=34.18,S=n(os(b,-1),pe(b)),T=n(os(b,-1.45),0);t.push([y,z,v],[y,T,z],[z,T,S]),k(f,v,x,a(.62,ne.across[1],0));const q=s(u,c,hs),E=s(Bs,1.6,0);k(i,q,w,d),k(d,w,s(Bs+1.6,c,0),M),k(q,w,E,s(h,c,0)),t.push([w,E,s(Bs+1.6,c,0)]);const I=t.map(([A,C,G])=>{const W=C[0]-A[0],D=C[2]-A[2],_=G[0]-A[0],j=G[2]-A[2],F=W*j-D*_,B=C[1]-A[1],U=G[1]-A[1],tt=(D*U-B*j)/F,O=(B*_-W*U)/F,K=Math.hypot(tt,1,O),ct=[tt/K,1/K,O/K];return{a:A,b:C,c:G,dx:W,dz:D,ex:_,ez:j,det:F,normal:ct}});return{height(A,C){if(!(A<-146||A>-135||C<87||C>102))for(const{a:G,b:W,c:D,dx:_,dz:j,ex:F,ez:B,det:U}of I){const tt=((A-G[0])*B-(C-G[2])*F)/U,O=((C-G[2])*_-(A-G[0])*j)/U;if(tt>=-1e-8&&O>=-1e-8&&tt+O<=1+1e-8)return(1-tt-O)*G[1]+tt*W[1]+O*D[1]}},draw(A){for(const{a:C,b:G,c:W,det:D,normal:_}of I){const j=F=>A.vertex(F,_,F[0],F[2]);A.tri(j(C),j(D<0?G:W),j(D<0?W:G))}}}}const j1=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],wl=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],xl=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],bl=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Tr=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],yl=wl;function jc(e){const[o,t,n,s]=ic(e);return(a,c,h=0)=>{if(a<o-h||a>n+h||c<t-h||c>s+h)return!1;if(je(a,c,e))return!0;if(h>0){for(let u=0,l=e.length-1;u<e.length;l=u++)if(rc(a,c,...e[l],...e[u])<h)return!0}return!1}}function Er(e){const o=e.water,t=p1.area(o.map(([s,a])=>new qe(s,a)));if(!Number.isFinite(t)||!t||o.some(([s,a],c)=>{const[h,u]=o[(c+1)%o.length],[l,p]=o[(c+2)%o.length];return h===s&&u===a||l===s&&p===a}))throw Error("Invalid water outline: "+e.id);const n=t<0?[...o].reverse():o;return{...e,water:n,wet:jc(n),apron:jc(e.deck)}}const ha=Er({id:"north",centre:[-176.66,20.09],water:yl,deck:xl,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),fa=Er({id:"middle",centre:[-128.57,91.95],water:bl,deck:Tr,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),Ml=ha.wet,zl=fa.wet;function Ua(e,o){return ha.apron(e,o)||fa.apron(e,o)}function Cr(e){function o(n,s){e.beginPath();for(const[a,c]of n)e.lineTo(a,c);e.closePath(),e.fillStyle=s,e.fill()}function t(n,s){e.strokeStyle=s,e.lineWidth=n,e.stroke()}return{draw:o,edge:t}}function Sl(e,{deck:o,water:t}){e.save();const{draw:n,edge:s}=Cr(e);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(t,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let a=0;a<8;a++)s(.72+a*.03,"#00000e");e.restore()}let Sa;const qr=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function Dr(){if(Sa)return Sa;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:n,edge:s}=Cr(o);for(const[c,h,u,l]of[[0,-189,8,ha],[1024,-141,80,fa]]){if(o.save(),o.beginPath(),o.rect(c,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,c-h*t,-u*t),o.lineJoin="round",!c){const p=gc.surfaces.find(g=>g.id==="north-pool-lawn");n(p.outline,"#004000");for(const g of gc.surfaces)if(g.finish==="crazy-paving"){g.outline&&n(g.outline,"#400000");for(const f of g.lines??[]){o.beginPath();for(const[r,i]of f)o.lineTo(r,i);s(g.width,"#400000")}}}Sl(o,l),o.restore()}const a=new na(e);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=i1,Sa=a,a}const[ka,Fc]=Xe.gateway.points,Zn=Q0(Xe.lane.from,[Xe.lane.to[0]-Xe.lane.from[0],Xe.lane.to[1]-Xe.lane.from[1]]),c1=Q0(ka,[Fc[0]-ka[0],Fc[1]-ka[1]]),_r=-v0(c1,Zn.ox,Zn.oz)[1]/(c1.cx*Zn.ax+c1.cz*Zn.az),We=Q0(Q(Zn,_r,0),[c1.cx,c1.cz]),B0=Q0(so.foot,[so.toward[0]-so.foot[0],so.toward[1]-so.foot[1]]),K0=.6,eo=so.end,ro=so.risers,{foot:Pa,toward:Bc}=es.steps,g1=Q0(Pa,[Bc[0]-Pa[0],Bc[1]-Pa[1]]),Re=Q0(Rs.axis.origin,Rs.axis.along),pc={id:"elena-south",name:"Calle Elena (south)",pts:[Rs.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Po=Q0(ne.foot,[ne.toward[0]-ne.foot[0],ne.toward[1]-ne.foot[1]]),Gr=gl(g1,Po),mc=15.8,En=[-154.45,99.4],Z1=Q(Po,mc,0),ze=Q0(En,[Z1[0]-En[0],Z1[1]-En[1]]),go=Math.hypot(Z1[0]-En[0],Z1[1]-En[1]),Rr={id:"eva-west",name:"Calle Eva",pts:[pc.pts[3],ne.foot,Q(Po,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Wr={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],En],hw:.85,front:2.3,walk:[0,99],kind:2},qo=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[Xe.lane.from,Xe.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},pc,Wr,Rr],p0=Q0(Ye.frame.origin,Ye.frame.along),mo=Ye.frame.length,q0=Ye.frame.halfWidth,u0=Ye.level.rise,ps=u0+2.65,Uo=.087,d1=.94,sn=.94,Dn=Ye.doors.map(e=>{const o=Math.max(e.along,Ye.level.rampLength+sn+.26+e.width/2),t=e.width/2+.26+sn/2;return{...e,along:o,bays:[o-t,o+t]}});function Ha(e,o,t=0){return Math.abs(o)<=q0+d1-t&&Dn.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-e)<sn/2-t))}const z1=Hn.points.map(([e,o])=>v0(p0,e,o)),Se={a0:mo,a1:(z1[0][0]+z1[1][0])/2,hw:Math.abs(z1[0][1]-z1[1][1])/2},kl={a0:-1.6},Be={a0:Se.a1,a1:Se.a1+5,hw:1.7,path:.95},Ce=Q0([-170.75,68.45],[.3,.954]),Co=1.15,co=7.4,ue=1.45,Wo=K0+2.85,$a=[-176.66,20.09],Oa=[-128.57,91.95],Pl=-.16,Y0={x0:-185,x1:-168.3,z0:10.6,z1:29.4},no=[{id:"walk-apron",f:p0,a0:kl.a0,a1:.02,c0:-q0,c1:q0,kind:1,y:0},{id:"walkway",f:p0,a0:0,a1:mo,c0:-q0,c1:q0,kind:2,y:u0},{id:"walk-court",f:p0,a0:Se.a0,a1:Se.a1,c0:-Se.hw,c1:Se.hw,kind:2,y:u0},{id:"miguel",f:Ce,a0:0,a1:co,c0:-ue,c1:ue,kind:2,y:K0},{id:"junction",f:Q0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:p0,a0:Be.a0,a1:Be.a1-.5,c0:-.95,c1:Be.path,kind:1,y:u0},{id:"miguel-return",f:ze,a0:-.25,a1:go,c0:-1.27,c1:1.27,kind:2,y:K0}];function Al(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:n,risers:s}=Ye.level;return o>t[0]?Math.min(1,e/n)*u0:u0*s.filter(a=>e>=a).length/s.length}function Il(e,o){return e<0?0:e>=ne.end?.5+(K0-.5)*Math.min(1,(e-ne.end)/(mc-ne.end)):o>=ne.across[0]&&o<=ne.across[1]?.5*ne.risers.filter(t=>e>=t).length/ne.risers.length:.5*e/ne.end}function Lr(e,o){const t=g2(e,o);if(t!==void 0)return t;const n=o2(e,o);if(n!==void 0)return n;const s=M2(e,o);if(s!==void 0)return s;const a=ml(e,o);if(a!==void 0)return a;const[c,h]=v0(p0,e,o);if(c>=0&&c<=mo&&Math.abs(h)<=q0)return Al(c,h);if(Ha(c,h))return u0+Uo;if(c>mo&&c<=Se.a1&&Math.abs(h)<=Se.hw||c>Se.a1&&c<=Be.a1+.3&&Math.abs(h)<=Be.hw+.3)return u0;const[u,l]=v0(g1,e,o);if(u>=0&&u<=es.steps.end&&Math.abs(l)<=es.steps.width/2)return hs*es.steps.risers.filter(m=>u>=m).length/es.steps.count;const p=Gr.height(e,o);if(p!==void 0)return p;const[g,f]=v0(B0,e,o);if(g>0&&Math.abs(f)<2.2)return g>=eo?K0:f>=so.across[0]?K0*ro.filter(m=>g>=m).length/ro.length:K0*g/eo;const[r,i]=v0(Po,e,o);if(r>=0&&r<mc+1.1&&Math.abs(i)<1.1)return Il(r,i);const[d,w]=v0(ze,e,o);if(d>-.5&&d<=go&&Math.abs(w)<1.4)return K0;const[x,v]=v0(Ce,e,o);return x>-1&&x<co+1&&Math.abs(v)<2||Gs(Wr,e,o).d<2?K0:0}function Gs(e,o,t){let n={d:1/0,s:0,side:0},s=0;for(let a=0;a+1<e.pts.length;a++){const c=e.pts[a],h=e.pts[a+1],u=h[0]-c[0],l=h[1]-c[1],p=Math.hypot(u,l);let g=((o-c[0])*u+(t-c[1])*l)/(p*p);g=Math.max(0,Math.min(1,g));const f=c[0]+u*g,r=c[1]+l*g,i=Math.hypot(o-f,t-r);i<n.d&&(n={d:i,s:s+g*p,side:Math.sign(u*(t-c[1])-l*(o-c[0]))}),s+=p}return n}function po(e,o,t,n=0){const[s,a]=v0(e.f,o,t);return s>=e.a0-n&&s<=e.a1+n&&a>=e.c0-n&&a<=e.c1+n}function ge(e,o,t,n,s){return[Q(e,o,n),Q(e,t,n),Q(e,t,s),Q(e,o,s)]}function Tl(e,o){const t=[];for(let n=0;n+1<e.pts.length;n++){const s=e.pts[n],a=e.pts[n+1],c=a[0]-s[0],h=a[1]-s[1],u=Math.hypot(c,h),l=c/u,p=h/u,g=-p*o,f=l*o,r=.02;if(t.push([[s[0]-l*r+g,s[1]-p*r+f],[a[0]+l*r+g,a[1]+p*r+f],[a[0]+l*r-g,a[1]+p*r-f],[s[0]-l*r-g,s[1]-p*r-f]]),n>0){const i=[];for(let d=0;d<16;d++){const w=d/16*Math.PI*2;i.push([s[0]+Math.cos(w)*o,s[1]+Math.sin(w)*o])}t.push(i)}}return t}function Ze(e,o,t,n){const s=o.map(([a,c,h])=>[a,n??c-t,h]);if(s.some((a,c)=>!(a[1]<o[c][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(s[3],s[2],s[1],s[0]);for(let a=0;a<4;a++){const c=(a+1)%4;e.quad(s[a],s[c],o[c],o[a])}}function _n(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let g=1;g<=t;g++){const f=o[g-1],r=o[g];for(let i=0;i<4;i++){const d=(i+1)%4;e.quad(f[i],f[d],r[d],r[i])}}const[n,s,a,c]=o[0];e.quad(c,a,s,n);const[h,u,l,p]=o[t];e.quad(h,u,l,p)}function Gn(e,o){_n(e,o.map(({left:t,right:n,base:s,top:a})=>{if(!(a>s)||t[0]===n[0]&&t[1]===n[1])throw Error("Wall needs positive height and width");return[[t[0],s,t[1]],[t[0],a,t[1]],[n[0],a,n[1]],[n[0],s,n[1]]]}))}function Ya(e,o,t,n,s,a=[]){if(!(n>t))throw Error("Wall needs positive thickness");const c=[s,...a].map((g,f)=>{const r=g[0],i=g.at(-1);i&&r[0]===i[0]&&r[1]===i[1]&&(g=g.slice(0,-1));const d=ko(g);if(!d)throw Error("Empty wall contour");return d>0==(f===0)?g:[...g].reverse()}),h=([g,f],r)=>{const[i,d]=Q(o,g,r);return[i,f,d]},u=c.map(g=>g.map(([f,r])=>new qe(f,r))),l=p1.triangulateShape(u[0],u.slice(1)),p=c.flat();for(const g of[-1,1]){const f=e.vertexCount,r=[o.cx*g,0,o.cz*g];for(const i of p)e.vertex(h(i,g<0?t:n),r,...i);for(const[i,d,w]of l)g>0?e.tri(f+i,f+d,f+w):e.tri(f+i,f+w,f+d)}for(const g of c)g.forEach((f,r)=>{const i=g[(r+1)%g.length];e.quad(h(f,t),h(i,t),h(i,n),h(f,n))})}const El=()=>A0({key:"eva-mat",surface:`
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
}`}),Cl=()=>A0({key:"eva-cover",surface:`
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
}`});function jr(e,o,t){const n=l0(2708),s=e(A0({key:"eva-leaf",params:{side:_o},translucency:!0,surface:`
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
}`})),a=e(o.bark),c=new ot(0,1,0),h=b=>b.toArray();function u(b,S,T,q=T*.65){q=Math.max(q,.0035);const E=S.clone().sub(b).normalize(),I=E.clone().cross(Math.abs(E.y)>.96?new ot(1,0,0):c).normalize(),A=E.clone().cross(I),C=T>.036?8:3;let G=b.clone().addScaledVector(I,T),W=S.clone().addScaledVector(I,q);for(let D=1;D<=C;D++){const _=Math.PI*2*D/C,j=I.clone().multiplyScalar(Math.cos(_)).addScaledVector(A,Math.sin(_)),F=b.clone().addScaledVector(j,T),B=S.clone().addScaledVector(j,q);a.quad(h(G),h(F),h(B),h(W)),T>.024&&(a.quad(h(b),h(F),h(F),h(G)),a.quad(h(S),h(W),h(W),h(B))),G=F,W=B}}function l(b,S,T,q,E,I=0,A=n,C=1){if(T<.001)return;const G=Math.cos(S),W=Math.sin(S),D=b.clone().add(new ot(G*T,q,W*T*C)),_=b.clone().lerp(D,.49);_.y+=T*.21,s.seed=I+A();for(const j of[-1,1]){const F=_.clone().add(new ot(W*E*j,-E*.38,-G*E*j*C)),B=b.clone().lerp(D,.81).add(new ot(W*E*j*.66,T*.08,-G*E*j*C*.66));s.quadUV(h(b),h(F),h(B),h(D),[.5,0],[.5+j*.5,.48],[.5+j*.33,.81],[.5,1])}}function p(b,S,T,q=0,E=1){const I=n()*6;for(let A=0;A<T;A++){const C=S*(.51+.6*n());l(b,I+A*2.4,C,C*(n()*1.9-.96),C*(q?.43:.24),q,n,E)}}function g(b,S,T,q,E=0){const I=a.idx.length,A=s.idx.length;for(let C=0;C<q*(.55+t*.45);C++){const G=C*2.4,W=T*Math.sqrt(n()),D=b.clone().add(new ot(Math.cos(G)*W,S*(.5+n()*.51),Math.sin(G)*W));u(b,D,.009,.003);for(let _=1;_<=3;_++)p(b.clone().lerp(D,_/3),.089+T*.13,6);E&&n()<.23&&p(D,.048,7,E)}b.x>qn-T-.12&&b.x<vs[1]+T+.12&&b.z>1&&(a.idx.length=I,s.idx.length=A)}for(const[b,S]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let T=b;T<S;T+=.14)g(new ot(T,pe(T)+.05,1.31),.35+n()*.059,.137,9);for(let T=b+.51;T<S;T+=1.26+n()*.75)g(new ot(T,pe(T)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[b,S]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let T=b;T<S;T+=.26)g(new ot(T,b>32?.66:pe(b)+.26,b>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function f(b,S,T,q,E){const I=b.clone().add(new ot(Math.cos(S)*T,T*(.31+n()),Math.sin(S)*T));if(b.x<22?(q===3&&(I.y+=.76*T),I.z=Math.max(-1.24,Math.min(I.y<2.98?-.99:.72,I.z))):I.z=Math.max(-3.19,Math.min(-2.28,I.z)),E>.035){const A=b.clone().lerp(I,.43);A.y-=.09*T,A.x+=.11*T*Math.sin(S),u(b,A,E,E*.83),u(A,I,E*.83,E*.64)}else u(b,I,E,E*.64);if(q)for(let A=0;A<3;A++)f(I,S+A*2.1+n(),T*.66,q-1,E*.56);else{const A=b.x<22?.315:.263;for(let C=0;C<4;C++)p(b.clone().lerp(I,.25*(C+1)),A,9)}}const r=new ot(31.47,.82,-3.05),i=e(o.pot);for(let b=0;b<20;b++){const S=(T,q,E)=>[r.x+Math.cos(T*Math.PI/10)*q,E,r.z+Math.sin(T*Math.PI/10)*q];i.quad(S(b,.18,.82),S(b,.265,1.24),S(b+1,.265,1.24),S(b+1,.18,.82)),i.quad(S(b,.27,1.19),S(b,.27,1.26),S(b+1,.27,1.26),S(b+1,.27,1.19)),e(o.soil).quad(S(b,0,1.24),S(b+1,.27,1.24),S(b+1,.27,1.24),S(b,.27,1.24))}const d=new ot(31.31,2.14,-2.91);u(r,d,.042);for(let b=0;b<8;b++)f(d,b*2.4,.23+.03*b,1,.018);g(new ot(31.47,1.21,-3.05),.32,.21,14);const w=new ot(17.34,.87,-1.31),x=new ot(17.04,2.73,-1.03),v=new ot(17.37,1.63,-1.26),m=[[w,.135],[w.clone().lerp(v,.68),.111],[v,.11],[v.clone().lerp(x,.22),.099],[x,.078]];for(let b=0;b<12;b++){let S=function(T,q){const[E,I]=m[T],A=q*Math.PI/6;return h(E.clone().add(new ot(Math.cos(A)*I,0,Math.sin(A)*I)))};for(let T=1;T<m.length;T++)a.quad(S(T-1,b),S(T,b),S(T,b+1),S(T-1,b+1));a.quad(h(x),S(4,b+1),S(4,b+1),S(4,b))}for(const b of[-1,1]){const S=v.clone().lerp(x,b<0?.39:.68),T=S.clone().add(new ot(b*.24,.32,.055)),q=T.clone().add(new ot(b*.46,.43,.19));u(S,T,.069,.054),u(T,q,.057,.039),f(q,b<0?2.7:.31,.58,2,.039)}for(let b=0;b<12;b++)f(x,b*2.4,.32+n()*.2,2,.028);for(let b=0;b<6;b++)f(x,b*1.04,.73+n()*.36,3,.081);for(let b=0;b<5;b++){const S=new ot(8.97+n()*.77,.83,-2.98+n()*.5),T=S.clone().add(new ot(n()*.48-.24,1.1+n(),n()*.54-.27));u(S,T,.094,.063);for(let q=0;q<9;q++){const E=.5+b*.82+q*Math.PI+.24*n(),I=T.clone().add(new ot(Math.cos(E)*n()*.83,.32+n()*.76,Math.sin(E)*n()*.87));u(T,I,.03,.015);const A=.29+n()*.73,C=.53+n()*.91,G=.213+n()*.14;s.seed=.18+n()*.77;const W=Math.cos(E),D=Math.sin(E);for(const _ of[-1,1]){let j=I,F=I.clone().add(new ot(D*.005*_,0,-W*.005*_));for(let B=1;B<=9;B++){const U=B/9,tt=G*Math.pow(Math.sin(Math.PI*U),.56),O=.24*Math.sin(U*Math.PI),K=I.clone().add(new ot(W*A*U,C*U+O,D*A*U)),ct=K.clone().add(new ot(D*tt*_,-tt*(.35+.27*Math.sin(U*11+b)),-W*tt*_)),yt=(B-1)/9;if(B===1||B===9||(q+3*b+B*2+_)%13!==0)s.quadUV(h(j),h(K),h(ct),h(F),[.5,yt],[.5,U],[.5+.5*_,U],[.5+.5*_,yt]);else{const dt=F.clone().lerp(ct,.8);s.quadUV(h(j),h(K),h(dt),h(F),[.5,yt],[.5,U],[.5+.5*_,U],[.5+.5*_,yt])}j=K,F=ct}}}}const y=l0(2706);function M(b){let S=b;const T=3+Math.floor(y()*5);for(let q=0;q<T;q++){const E=S.clone().add(new ot(y()*.13-.065,-.108,-.027));u(S,E,.008,.006);for(let I=0;I<6;I++){const A=.086+y()*.105;l(E,I*2.4+q,A,A*(y()-.72),A*.32,0,y)}S=E}}function k(b,S,T,q,E=1){const I=(C,G,W,D=0)=>p(C,G,W,D,E),A=b.clone().lerp(S,.68);b.x>33&&A.set(34.25,2.98,-2.12),A.x-=.16,u(b,A,.032),u(A,S,.024);for(let C=0;C<6;C++){const G=.28+.12*C,W=b.clone().lerp(A,G),D=C%2?1:-1,_=W.clone().add(new ot((.09+n()*.21)*D,.21+n()*.19,(b.z>0?-.06:.06)*E));for(let j=1;j<=3;j++){const F=W.clone().lerp(_,j/4),B=F.clone().add(new ot(D*(.06+.17*n()),n()*.29-.095,(b.z>0?-1:1)*.085*E));u(F,B,.005,.002),I(B,.165,6),q&&C>2&&n()<.42&&I(B,.065,6,q)}u(W,_,.009),I(_,.177,9),I(W,.126,6)}for(const C of[-1,1]){let G=S;for(let W=1;W<=12;W++){const D=S.clone().addScaledVector(T,W*C/12);D.y+=.13*Math.sin(W*.75)+.16*Math.sin(W*.49+b.x)-.095*n(),u(G,D,.014),D.z>3&&D.x>7.45&&D.x<14.2&&W%2===0&&M(D);for(let _=0;_<6;_++){const j=D.clone().add(new ot(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*E));u(D,j,.004),I(j,.194,8),I(D.clone().lerp(j,.49),.154,5),q&&n()<.71&&I(j,.099,9,q)}G=D}}}for(const[b,S,T]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])k(new ot(b,pe(b),S),new ot(b,pe(b)+2.06,S-.04),new ot(b===16.63?1.34:b===22?1.02:1.81,0,0),T);k(new ot(27.6,.94,.94),new ot(27.6,2.78,.935),new ot(.78,0,0),1,.165),k(new ot(28.87,.86,-1.22),new ot(28.68,3.68,-1.19),new ot(1.49,0,0),1),k(new ot(33.73,.66,-2.05),new ot(34.33,3.38,-.89),new ot(0,0,1.32),1),k(new ot(11.27,.77,-5.43),new ot(11.24,2.67,-4.58),new ot(0,0,1.68),1),k(new ot(24.05,.63,1.69),new ot(24.09,2.74,2.16),new ot(0,0,.94),1);for(let b=32.2;b<34.1;b+=.13){const S=new ot(b,.68,-2.03);for(let T=0;T<13;T++)l(S,T*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let b=16.58;b<20.63;b+=.3){const S=new ot(b,pe(16.3)+.295,-1.13);for(let T=0;T<9;T++)l(S,T*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const b of[18.52,20.86]){const S=new ot(b,.65,4.1);u(S,S.clone().addScaledVector(c,2.54),.048);for(let T=0;T<10;T++)g(S.clone().addScaledVector(c,.236*T),.36,T>7?.12:.23,13)}const z=new ot(17.86,3.17,3.82);u(new ot(18,.65,3.82),z,.103,.082);for(let b=0;b<14;b++){const S=b*2.4,T=Math.cos(S),q=Math.sin(S);let E=z;for(let I=1;I<=17;I++){const A=I/17,C=z.clone().add(new ot(T*A*1.43,2.37*A-(1.1+b*.128)*A*A,q*A*1.43));u(E,C,.013*(1-A*.8));for(const G of[-1,1])l(C,S+G*1.24,.38*Math.sin(Math.PI*A)+.04,-.215*A,.032);E=C}}for(const b of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])g(new ot(b,pe(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const b of[5.81,7.19,18.76,20.64])for(let S=0;S<5;S++)g(new ot(b,pe(b)+.05,1.47+S*.125),.25+n()*.13,.092,7)}const ql=`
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
`,[Dl,S1]=In,_l=`
  vec2 offsetMP=wp.xz-vec2(${o0(zs.ox)},${o0(zs.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${o0(zs.ax)},${o0(zs.az)})),
               dot(offsetMP,vec2(${o0(zs.cx)},${o0(zs.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${o0(Mn.paving.along[0])} && mp.x<${o0(In[0].a)} &&
       mp.y>=${o0(Mn.paving.across[0])} && mp.y<=${o0(Mn.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${In.map(({a:e,b:o,l:t,r:n,t:s,s:a})=>`
    if(mp.x>=${o0(e)} && mp.x<${o0(o)}) bounds=mix(vec2(${o0(t)},${o0(s)}),vec2(${o0(n)},${o0(a)}),(mp.x-${o0(e)})/${o0(o-e)});`).join("")}
    bool apron=mp.x>=${o0(Ma.along[0])} && mp.x<${o0(Ma.along[1])} && mp.y<${o0(Ma.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${o0(Na.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${o0(S1.a)} && mp.x<${o0(S1.b)})
        right=mix(${o0(Dl.s)},right,smoothstep(${o0(S1.a)},${o0(S1.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${o0(Na.columns)}*pitch/(right-bounds.x),mp.x-${o0(In[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,Gl=new io(p0.ox,p0.oz,p0.ax,p0.az),Fr=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Nc(e=new y0(1,1,1),o="stucco"){return A0({key:o,uniforms:{uTint:{value:e},uWalkF:{value:Gl},uStains:F0.uStains},surface:Fr+`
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
}`})}const Br=`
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
`;function Rl(){const{risers:e,stepAcross:o}=Ye.level;return A0({key:"painted",surface:Fr+Br+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${o0(B0.ax)},${o0(B0.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${o0(B0.ox)},${o0(B0.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${o0(ro[0])} : (course < 1.5 ? ${o0(ro[1])} : ${o0(ro[2])});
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
  vec2 axis = vec2(${o0(p0.ax)},${o0(p0.az)});
  vec2 rel = wp.xz - vec2(${o0(p0.ox)},${o0(p0.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${o0(e[1]-e[0])};
  float rise = ${o0(u0/e.length)};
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
}`})}const Nr=`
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
`;function Wl(e){return A0({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:Dr()}},surface:Nr+gr+wr+`
uniform vec4 uLaneA[${Ae.segments}]; uniform vec4 uLaneB[${Ae.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${Ae.rectangles}]; uniform vec4 uRectB[${Ae.rectangles}]; uniform vec4 uRectC[${Ae.rectangles}];
uniform vec4 uMatA[${Ae.mats}];
${qr}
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${o0(p0.ox)},${o0(p0.oz)})) < 0.01;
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
  bool inlaid=kind==2. && w1.y>${o0(vo.miguelInset)};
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
      bool ramp=w1.x<${o0(vo.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${o0(vo.aggregate)} : 0.115;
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
  ${ql}
  ${_l}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Ll(e="terracotta"){return A0({key:e,surface:Nr+`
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
}`})}function jl(){return A0({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Fl(){return A0({key:"roof",surface:`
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
}`})}function k1(e=new y0(.28,.14,.07),o="timber"){return A0({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${o0(u0+Uo)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function Xa(e,o){return A0({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function Bl(){return A0({key:"glass",physical:!0,surface:`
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
}`})}function Nl(){const e=A0({key:"awning",surface:`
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
}`});return e.side=_o,e}function Aa(e="leaves",o=.55){const t=A0({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=_o,t}function K1(e=new y0(.2,.15,.11),o="bark"){return A0({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function Vl(){return A0({key:"pot",surface:`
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
}`})}function J1(e=null,o=new y0(.78,.78,.74),t="ceramic"){return A0({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Ul(){return A0({key:"coping",surface:`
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
}`})}function Hl(){return A0({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function $l(){return A0({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function Ol(){return A0({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Yl({centre:e,depths:o,steps:t}){return A0({key:"water",uniforms:{uBasin:{value:new io(...e,...o)},uFlight:{value:t?new io(...t.start,...t.forward):new io},uBend:{value:new ot(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function Xl(){return A0({key:"pooltile",physical:!0,surface:`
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
}`})}function Vc(e=6){return A0({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Zl(){const e=A0({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=_o,e}function an(e,o){return A0({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Kl(){return A0({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${o0(p0.ox)},${o0(p0.oz)});
  vec2 axis = vec2(${o0(p0.ax)},${o0(p0.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${o0(Dn.find(e=>e.side>0).bays[1])}
                          : ${o0(Dn.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${o0(q0+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${o0(u0+Uo+.019)}) < .002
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
}`})}function Jl(){return A0({key:"soilmound",surface:`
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
}`})}function Ql(e,o,t){const n=e.painted,s=e.ironBlack,a=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(s,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),_n(o(n),Array.from({length:25},(p,g)=>{const f=-5.22+g*.052,r=2.98-.4*(f+4.6)**2;return[[11.72,2.69,f],[11.72,r,f],[11.36,r,f],[11.36,2.69,f]]}));for(let p=0;p<12;p++){const g=-5.074+p*.079;t(a,11.51,11.55,g,g+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const p of[-5.66,-3.39]){t(n,11.65,11.78,p-.63,p+.63,4,5.92),t(a,11.63,11.66,p-.5,p+.5,4.1,5.72);for(let g=0;g<24;g++)t(a,11.592,11.633,p-.48,p+.48,4.11+g*.066,4.161+g*.066);t(n,11.55,11.79,p-.66,p+.66,5.73,5.85)}function c(p,g,f,r,i,d,w){const x=p-f/2,v=p+f/2,m=(k,z,b,S,T,q,E)=>t(k,z,b,g+(d>0?S:-T),g+(d>0?T:-S),r+q,r+E),y=w==="gate";y||m(e.glass,x,v,0,.035,0,i);for(const k of[x-.06,v])m(n,k,k+.06,-.012,y?.11:.122,-.04,i+.065);if(m(n,x-.09,v+.09,0,.11,i,i+.085),m(e.terracotta,x-.08,v+.08,0,.14,-.04,0),w==="grille"){for(let k=x;k<=v;k+=.106)m(s,k,k+.016,.118,.134,0,i);for(const k of[0,.19,i*.53,i-.18,i-.025])m(s,x,v,.104,.126,k,k+.024);for(const k of[x,v-.032])m(s,k,k+.032,.035,.14,0,i);m(a,p-.024,p+.024,.034,.06,0,i);return}const M=Math.ceil(f/.088);for(let k=0;k<M;k++){const z=x+k*f/M;m(k%5===1?e.timberBench:a,z,z+f/M-.003,.034,.063,.01,i)}for(const k of[x,p-.024,v-.048])m(a,k,k+.048,.06,.081,0,i);if(y){for(const k of[.01,i-.13])m(a,x,v,.064,.085,k,k+.112);m(e.brass,v-.14,v-.084,.064,.108,.89,1.04),m(e.steel,v-.22,v-.085,.106,.135,.96,.985)}else for(let k=.07;k<i-.06;k+=.06)m(a,x+.04,v-.04,.061,.09,k,k+.039)}c(12.43,-1.96,.89,.78,2.1,1,"gate"),c(6.5,3.58,.94,.77,1.92,-1,"gate"),c(19.7,4.54,1.54,.65,2,-1,"gate"),c(25.515,1.14,1,.57,2.1,-1,"gate"),c(29.245,1.92,1.05,.87,2.09,-1,"gate"),c(32.49,.61,.83,.57,2.1,-1,"gate");for(const[p,g,f]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])c(p,g,f,1.58,1.55,1,"grille");for(const[p,g,f]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])c(p,g,f,4.19,1.56,1,"shutter");for(const[p,g]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])c(p,g,1.38,4.05,1.63,-1,"shutter");for(const[p,g,f]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(n,p,g,f-.22,f+.108,6.18,6.36),t(n,p,g,f-.16,f+.045,6.36,6.47);t(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const p of[11.87,12.91])t(a,p,p+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const p of[29.55,31.97]){const g=p<31;t(n,g?p-.03:32,g?29.68:32.18,-1.9,-1.635,.32,1.15),t(n,g?p:32,g?29.68:p+.17,-1.86,-1.67,1.15,3.2),t(n,p-.03,p+.2,-1.9,-1.64,1.57,1.606)}_n(o(n),Array.from({length:43},(p,g)=>{const f=Math.cos(Math.PI*(1-g/42)),r=30.845+1.155*f,i=3.12-.63*(1-Math.sqrt(1-f*f));return[[r,i,-2.08],[r,3.15,-2.08],[r,3.15,-1.765],[r,i,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(n,27.19,28,.832,.875,.42,.998);for(const p of[27.19,27.94])t(n,p,p+.06,.875,1.035,.42,.998);for(const[p,g]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(n,p,g,.947,1.08,.41,.91),t(n,p,g,.932,1.08,.91,.938);t(n,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(s,31.95,32.02,-1.88,-1.21,2.95,3.006),t(s,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const p of[31.86,32.056])for(const g of[-1.44,-1.226])t(s,p,p+.02,g,g+.02,2.58,2.89);const h=Xa(new y0(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const u=Cl();u.name="cast-lid";const l=o(u);for(let p=0;p<48;p++){let g=function(i,d){const w=29.99+Math.cos(i)*.192;return[w,pe(w)+d,-.63+Math.sin(i)*.192]};const f=p*Math.PI/24,r=(p+1)*Math.PI/24;for(const i of[1,-1]){const d=i>0?.004:-.01,w=[0,i,0],x=l.vertex([29.99,pe(29.99)+d,-.63],w,0,0),v=m=>l.vertex(g(m,d),w,.192*Math.cos(m),.192*Math.sin(m));l.tri(x,v(i>0?r:f),v(i>0?f:r))}l.quad(g(f,-.01),g(f,.004),g(r,.004),g(r,-.01))}for(const[p,g,f]of[[0,9.79,-1.06],[0,qn,1.06],[vs[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let r=p;r<g;r+=.54){const i=Math.min(g,r+.54);t(n,r,i,f-.06,f+.06,.21,pe(r)+.114),t(n,r,i,f-.049,f+.049,pe(r)+.112,pe(r)+.124)}for(const p of[.45,26.08]){const g=pe(p);for(let f=0;f<57;f++)t(h,p-.055,p+.055,-1+f*.035,-.982+f*.035,g-.004,g+.007);for(const f of[p-.066,p+.055])t(h,f,f+.011,-1,1,g-.008,g+.008)}for(const[p,g,f]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const r=pe(p)+(p<4?.075:.007);t(h,p-f/2,p+f/2,g-f*.42,g+f*.42,r-.03,r),t(h,p-f*.46,p+f*.46,g-f*.38,g+f*.38,r,r+.004);for(let i=-5;i<=5;i++){const d=p+i*f*.075;t(h,d-.004,d+.004,g-f*.34,g+f*.34,r+.004,r+.006)}}for(const[p,g]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const f=pe(p),r=p===1.8?2.83:.61;if(t(e.ironGreen,p-.065,p+.065,g-.065,g+.065,f,f+r),t(e.lanternPane,p-.11,p+.11,g-.11,g+.11,f+r-.16,f+r+.042),t(s,p-.133,p+.133,g-.133,g+.133,f+r+.04,f+r+.086),r>1){for(let i=0;i<9;i++){const d=.18-.017*i;t(s,p-d,p+d,g-d,g+d,f+r+.086+i*.02,f+r+.106+i*.02)}t(e.steel,p-.16,p+.16,g-.02,g+.086,f+2.28,f+2.39)}}}const Vr=()=>A0({key:"eva-pressed-clay",surface:t2+`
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
}`}),Ur=()=>A0({key:"eva-lime",surface:`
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
}`}),Hr=()=>A0({key:"eva-earth",surface:`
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
}`});function t3(e,o=1,t=!0){const n=new ho;n.name="W2",n.position.set(Fe.ox,0,Fe.oz),n.rotation.y=Math.atan2(-Fe.az,Fe.ax);const s=Vr(),a=Ur(),c=Hr(),h=new Map;function u(z){return h.has(z)||h.set(z,new L0),h.get(z)}function l(z,b,S,T,q,E,I){u(z).box(b,E,T,S,I,q)}function p(z,b,S,T,q,E=0,I=!1){const A=[b,...Yn.filter(G=>G>b&&G<S),S];function C(G,W){return[G,pe(G)+E,W+(I?xo(G):0)]}for(let G=1;G<A.length;G++){const W=A[G-1],D=A[G];u(z).quadUV(C(W,T),C(W,q),C(D,q),C(D,T),[W,T],[W,q],[D,q],[D,T])}}let g=0;for(const z of re.drains)p(s,g,z-re.drainHalfWidth,-1,1),p(e.ironBlack,z-re.drainHalfWidth,z+re.drainHalfWidth,-1,1),g=z+re.drainHalfWidth;p(s,g,Ge,-1,1,0,!0);const f=z=>{const[b,S]=v0(Fe,...Q(Po,re.ramp.end,-z));return[b,.5,S]};u(s).quadUV([Ge,pe(Ge),xo(Ge)-1],[Ge,pe(Ge),xo(Ge)+1],f(1.05),f(-1.05),[Ge,-1],[Ge,1],[Ge+re.gate-re.ramp.end,1.05],[Ge+re.gate-re.ramp.end,-1.05]),p(e.lawn,0,9.9,-6,-1,.07);for(const[z,b,S]of[[0,qn,3.6],[vs[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])p(c,z,b,1,S,.06);for(const[z,b,S]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){p(s,z,b,1,S);for(const T of[z-.11,b])l(a,T,T+.11,1.1,S,.25,pe(T)+.115)}p(s,20.78,23.61,-1.5,-1),p(s,11.45,16.3,-1.82,-1),p(s,9.9,11.45,-5.15,-1),l(a,9.79,9.9,-6,-1,.26,pe(9.9)+.12),p(c,9.9,11.45,-6,-5.15,.06),l(a,9.9,11.45,-5.25,-5.15,.26,.918),p(s,24.24,29.5,1,1.24),l(a,24.32,28.55,1.21,3.24,.3,.67);function r(z,b,S,T,q=2){l(a,z,b,S,T,0,pe((z+b)/2)+q)}r(2.9,3.12,3.6,10.1);for(const z of[6.5,10.84,15.19])r(z,z+.19,3.71,10.4,1.86);r(2.9,6.025,3.49,3.71),r(6.975,15.19,3.49,3.71),r(15.19,15.41,3.6,4.72),r(15.19,18.9,4.51,4.73),r(20.5,24.25,4.51,4.73),l(e.timber,6.025,6.975,3.58,3.67,.73,2.69),l(e.timber,18.9,20.5,4.54,4.65,.6,2.68),r(11.66,11.86,-6.35,-1.801,5.7),r(11.45,11.69,-6.2,-5.075),r(11.45,11.69,-4.125,-1.78),l(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),r(11.69,11.92,-3.52,-1.8,5.68),r(12.94,16.3,-3.52,-1.8,5.68),l(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),l(a,11.92,12.94,-3.52,-1.8,2.91,6.45),l(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),r(16.3,20.78,-3.51,-1.5,5.65),r(23.61,29.54,-3.51,-1.49,5.72),l(a,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[z,b]of[[16.3,20.78],[23.61,29.54]]){l(e.painted,z,b,-1.5,-1,0,pe(z)+.29);const T=pe(z)+.29;l(c,z+.066,b-.066,-1.5+.01,-1.078,T,T+.022),l(a,z,b,-1.078,-.992,T,T+.067);for(const q of[z,b-.066])l(a,q,q+.066,-1.5,-1.078,T,T+.067)}r(29.54,29.68,-3.51,-1.8,5.77),r(32,34.2,-3.51,-2.27,5.77),l(a,29.68,32,-3.51,-1.8,3.13,6.31);function i(z,b,S,T,q,E,I=re.face.tread){const A=u(e.terracotta),C=[[z,E,S],[z,E,T],[b,E,T],[b,E,S]],G=C.map(([D,,_])=>[D,q,_]);A.quad(G[3],G[2],G[1],G[0]);for(let D=0;D<4;D++){const _=(D+1)%4;A.quad(G[D],G[_],C[_],C[D])}const W=u(s);W.seed=I,W.quadUV([z,E,S],[z,E,T],[b,E,T],[b,E,S],[z,S],[z,T],[b,T],[b,S]),W.seed=re.face.lane}i(29.68,32,-3.51,-1.8,.3,.82,re.face.porch),l(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),l(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),i(29.68,30.82,-1.57,-1.235,.68,.696),i(29.68,30.82,-1.8,-1.56,.804,.82);const d=(z,b)=>[z,pe(z)+b,xo(z)-1],w=(z,b)=>[[30.82,b,-1.8],d(30.82,z),d(32,z),[32,b,-1.8]];Ze(u(e.painted),w(0,.805),0,.32);const x=El();x.name="porch-mat",Ze(u(x),w(.015,.82),.015);for(const[z,b,S]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const T=(E,I)=>[E,pe(E),I],q=E=>xo(E)-1;u(s).quadUV(T(z,S),T(z,q(z)),T(b,q(b)),T(b,S),[z,S-xo(z)],[z,-1],[b,-1],[b,S-xo(b)])}function v(z,b,S,T,q,E){const I=(A,C)=>[A,pe(A)+q,C];Ze(u(E),[I(z,T),I(z,xo(z)-1-S),I(b,xo(b)-1-S),I(b,T)],0,.25)}const m=34.18,y=(z,b)=>[z,pe(z)+.19,b];v(32.08,m-.08,0,-2.27,.17,a),Ze(u(c),[y(32.08,-2.27),y(32.08,xo(32.08)-1.081),y(m-.08,xo(m-.08)-1.081),y(m-.08,-2.27)],.02);for(const z of[32,m-.08])v(z,z+.08,0,-2.27,.24,a);const M=(z,b)=>[z,pe(z)+.24,xo(z)-1-b];Ze(u(a),[M(32.08,.081),M(32.08,0),M(m-.08,0),M(m-.08,.081)],.07),v(m,Ge,0,-1.96,.17,a),r(34.18,Ge,-2.32,-1.91,2.27);const k=Ge-32.94;u(a).obox(32.94+k/2,.85,.985,-.1724,k*1.024,1,0,2.78),p(s,29.5,Ge,1,1.5,0,!0),r(24.24,25.01,1.04,1.23,2.08),r(26.02,28.65,1.04,1.23,2.08),r(24.24,24.44,1.23,3.43,2.08),r(24.24,28.65,3.14,3.43,5.68),l(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),_n(u(e.painted),Array.from({length:31},(z,b)=>{const S=24.82+b*.047,T=2.91-.31*(S-25.5)**2;return[[S,2.66,.98],[S,T,.98],[S,T,1.32],[S,2.66,1.32]]}));for(const z of[24.9,26.02])l(a,z,z+.11,.986,1.31,.32,2.69);for(const[z,b]of[[24.24,24.9],[26.13,28.42]])l(a,z,b,1.006,1.262,2.61,2.716);l(a,24.207,24.47,1.262,3.19,2.61,2.716),r(29.84,32.04,.99,3.43,5.68),l(a,28.65,29.84,1.04,3.42,3.01,6.26),l(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),l(e.painted,28.65,29.84,.93,1.96,.45,.71),l(e.painted,28.65,29.84,1.22,1.96,.71,.87),l(a,28.42,28.65,1.04,3.43,.42,6.26),l(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),l(a,32.04,32.94,.46,3.42,2.7,6.26),l(e.terracotta,32.04,32.94,.43,.66,.4,.57),l(a,31.91,32.04,.46,1.02,.31,6.26),l(a,32.94,33.05,.44,1.03,.31,6.26),i(28.65,29.84,.918,1.23,.71,.725),i(28.65,29.84,1.216,1.96,.87,.885),Ql(e,u,l),t&&jr(u,e,o);for(const[z,b]of h){const S=new U0(b.build(),z);S.name=z===s?"W2-clay":z===a?"W2-lime":z===c?"W2-earth":"W2-"+(Object.keys(e).find(T=>e[T]===z)??(z.name||"leaves")),S.castShadow=S.receiveShadow=!0,n.add(S)}return n}function e3(e,o){const t=new ho;t.name="W2-planting",t.position.set(Fe.ox,0,Fe.oz),t.rotation.y=Math.atan2(-Fe.az,Fe.ax);const n=new Map;jr(c=>(n.has(c)||n.set(c,new L0),n.get(c)),e,o);const s=new Set(Object.values(e)),a=Array.from(n,([c,h])=>{const u=new U0(h.build(),c);return u.name="W2-"+(Object.keys(e).find(l=>e[l]===c)??"leaves"),u.castShadow=u.receiveShadow=!0,t.add(u),u});return n.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const c of a)c.geometry.dispose(),s.has(c.material)||c.material.dispose()},t}function Ia(e,o,t,n,s,a=s*.86){const[c,h]=Q(o,t,n);return{id:e,x:c,z:h,angle:Math.atan2(o.az,o.ax),along:s,across:a}}const{along:P1,across:A1}=Ye.pebbleMat,$r={id:"B0",lanes:qo,rectangles:no,mats:[Ia("walkway",p0,(P1[0]+P1[1])/2,(A1[0]+A1[1])/2,(P1[1]-P1[0])/2,(A1[1]-A1[0])/2),Ia("inner",ze,4.85,0,.76),Ia("miguel",Ce,4.9,0,.8)]};function Ta(e){return{value:new io(e.ox,e.oz,e.ax,e.az)}}function o3(e){const o=K2(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Ta(Po),uSouth:Ta(Re),uGateway:Ta(We),uDeck:{value:new io(Y0.x0,Y0.x1,Y0.z0,Y0.z1)}}}function $s(e,o){const t=e.map(s=>s[0]),n=e.map(s=>s[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function Or(e){return $s(e.flatMap(({x0:o,x1:t,z0:n,z1:s})=>[[o,n],[t,s]]),0)}const bs={cervantes:lc(0),west:be(2,0),eva:os(0),east:os(Ge),south:us(0,0),alberto:be(wn,0)},Js=[{id:"B0",bounds:Xn,joins:["cervantes","east","south","alberto"],surface:$r},{id:"E1",bounds:$s([bs.alberto,be(An,0)],6),joins:["alberto"]},{id:"W1",bounds:$s([bs.west,bs.cervantes,be(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:$s([Ks(-2,-2),Ks(-2,10.5),Ks(53,-2),Ks(53,10.5),bs.west,bs.eva],3),joins:["west","eva"]},{id:"W2",bounds:$s([bs.eva,bs.east],4),joins:["eva","east"]},{id:"MP2",bounds:$s(In.flatMap(({a:e,b:o,l:t,r:n,t:s,s:a})=>[us(e,t),us(e,s),us(o,n),us(o,a)]),4),joins:["south"]}],Kn=Or(Js.map(e=>e.bounds)),s3={x0:-245,x1:-75,z0:-35,z1:135},Yr=Or([s3,I2,$s([[Kn.x0,Kn.z0],[Kn.x1,Kn.z1]],12)]),n3=Js.flatMap(e=>e.surface?[e.surface]:[]);function a3(e,o,t){const n=[{id:"W1",build:()=>pl(o,t)},{id:"W2",build:()=>e3(o,t)}],s=new Set(Js.map(c=>c.id));if(s.size!==Js.length)throw Error("Duplicate section ID");for(const[c,[h,u]]of Object.entries(bs)){const l=Js.filter(p=>p.joins.includes(c));if(l.length!==2||l.some(({bounds:p})=>h<p.x0||h>p.x1||u<p.z0||u>p.z1))throw Error("Unpaired or uncovered join "+c)}const a=n.map(({id:c,build:h})=>{if(!s.delete(c))throw Error("Unknown or duplicate garden "+c);const u=Js.find(f=>f.id===c).bounds;let l;function p(){l==null||l.userData.dispose(),l=void 0}function g(f,r,i){const d=Math.hypot(Math.max(0,u.x0-f,f-u.x1),Math.max(0,u.z0-r,r-u.z1));if(!l&&d<=26)l=h(),e.add(l),l.updateWorldMatrix(!0,!0);else if(l&&d>(i?26:32))p();else return!1;return!0}return{update:g,release:p}});return{update(c,h,u=!1){let l=!1;for(const p of a)p.update(c,h,u)&&(l=!0);return l},dispose(){for(const c of a)c.release()}}}function c3(){const e=bc.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
	}`,t)+3;bc.shadowmap_pars_fragment=e.slice(0,t)+o+e.slice(t+16,n)+`
#endif
`+e.slice(n)}function r3(e,o,t,n){const s=n??Kn,a=n??Yr,c=new ot((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(c),e.target.updateMatrixWorld();const h=c.clone().addScaledVector(o,200);e.position.copy(h),e.updateMatrixWorld();const u=e.shadow.camera;u.position.copy(h),u.lookAt(c),u.updateMatrixWorld(!0);const l=u.matrixWorldInverse.copy(u.matrixWorld).invert(),p=n?[n]:Js.map(S=>S.bounds);let g=1/0,f=-1/0,r=1/0,i=-1/0;const d=new ot;for(const S of p)for(const T of[S.x0-3,S.x1+3])for(const q of[S.z0-3,S.z1+3])for(const E of[n?-4:-.5,8])d.set(T,E,q).applyMatrix4(l),g=Math.min(g,d.x),f=Math.max(f,d.x),r=Math.min(r,d.y),i=Math.max(i,d.y);let w=1/0,x=-1/0;for(const S of[a.x0,a.x1])for(const T of[a.z0,a.z1])for(const q of[n?-4:-1,14])d.set(S,q,T).applyMatrix4(l),w=Math.min(w,-d.z),x=Math.max(x,-d.z);u.left=g,u.right=f,u.bottom=r,u.top=i,u.near=Math.max(.5,w-5),u.far=x+5,u.updateProjectionMatrix();const v=f-g,m=i-r,y=t/Math.max(v,m),M=Math.min(t,Math.max(256,Math.ceil(v*y/64)*64)),k=Math.min(t,Math.max(256,Math.ceil(m*y/64)*64));e.shadow.mapSize.set(M,k),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const z=u.far-u.near,b=Math.max(v,m)/t;return e.shadow.bias=-.05/z,e.shadow.normalBias=b*2.6,e.shadow.radius=1,F0.uPcss.value.set(z,b,2*Math.tan(.265*Math.PI/180),14),{range:z,texelM:b}}const Uc="villacana-pilot-settings-v2";class Hc{constructor(o={}){Ot(this,"value");Ot(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(Uc)??"{}")}catch{}this.value={..._c,...t,...o},this.value.quality in As||(this.value.quality=_c.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(Uc,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function i3(){const{scene:e}=await new mi().loadAsync(Xi("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(Ts.x,Ts.soil-.012,Ts.z),e.rotation.y=Ts.turn*Math.PI/180,e.traverse(o=>{var s;if(!(o instanceof U0))return;const t=o.material,n=t.name==="banana-leaf";o.material=A0({key:t.name,params:{side:_o,map:t.map,alphaTest:t.alphaTest},translucency:n,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(s=t.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=t.emissiveMap)==null?void 0:a.dispose()}),t.dispose()}),e}const Jn=29.04,en=Q0(Xe.lane.to,[Xe.lane.to[0]-Xe.lane.from[0],Xe.lane.to[1]-Xe.lane.from[1]]),Xr=.0101,Bo=.742,l3=(e,o)=>Q(en,-e+Xr*o,o);function h3(e,o){if(Math.abs(e-en.ox)>2.1||Math.abs(o-en.oz)>2.1)return!1;const[t,n]=v0(en,e,o),s=-t+Xr*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function f3(e){const o=(t,n,s,a)=>{const c=a.map(([h,u])=>l3(h,n*u));n<0&&c.reverse(),t.horizontal(c,s);for(let h=0;h<c.length;h++){const[u,l]=c[h],[p,g]=c[(h+1)%c.length];t.quad([u,-.012,l],[p,-.012,g],[p,s,g],[u,s,l])}};for(const t of[1,-1]){const n=t>0,s=n?5.91:1.67,a=n?7.34:1.81,c=Bo,h=.886,u=h-.006;o(e.painted,t,n?.5:.208,[[c,c],[s,c],[s,h],[h,h],[h,a],[c,a]]),n?o(e.coir,t,.385,[[u,u],[s,u],[s,2.09],[1.93,2.09],[1.93,a],[u,a]]):o(e.coir,t,.138,[[u,u],[s,u],[s,a],[u,a]])}}function d3(e){const[,o,t]=qo.find(h=>h.id==="cervantes").pts,n=Q0(o,[t[0]-o[0],t[1]-o[1]]),s=(h,u,l,p,g,f,r)=>{const[i,d,w,x]=ge(n,u,l,-g,-p),v=([m,y],M)=>[m,M,y];h.quad(v(x,f),v(w,f),v(w,r),v(x,r)),h.quad(v(d,f),v(i,f),v(i,r),v(d,r)),h.horizontal([i,d,w,x],r)};s(e.stucco,.9,6,1.9,2.16,-.02,1.85),s(e.painted,.91,5.99,1.87,2.19,1.85,1.91),Eo(e.painted,n,1.85,.91,5.99,-1.9,-1.87),Eo(e.painted,n,1.85,.91,5.99,-2.19,-2.16),s(e.painted,.9,6,1.93,2.13,1.91,1.97),s(e.painted,1.8,5.1,.75,.87,0,.2);const[a,c]=Q(n,3.45,-1.385);e.coir.obox(a,c,n.ax,n.az,4.55,1.045,-.01,.138)}function u3(e){const o=new L0,t=(a,c,h,u,l,p)=>{const[g,f]=Q(en,-(a+c)/2,(h+u)/2);o.obox(g,f,en.ax,en.az,c-a,u-h,l,p)};o.seed=-1,t(.768,1.205,-Bo,Bo,-.006,.0015),o.seed=0,t(.9,1.06,-Bo,Bo,.0015,.003),o.seed=1,t(.9,.914,-Bo,Bo,.003,.006),t(1.046,1.06,-Bo,Bo,.003,.006);for(let a=0;a<=49;a++){const c=(a-24.5)*.03;t(.914,1.046,Math.max(-Bo,c-.008),Math.min(Bo,c+.008),.003,.006)}const n=A0({key:"elena-corner-drain",surface:`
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
}`}),s=new U0(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,e.add(s)}function Eo(e,o,t,n,s,a,c){e.horizontal(ge(o,n,s,a,c),t,!1)}function p3(e){const{from:o,to:t}=Xe.lane,n=Q0(o,[t[0]-o[0],t[1]-o[1]]),s=(k,z,b,S,T,q,E)=>{const[I,A]=Q(n,(z+b)/2,(S+T)/2);k.obox(I,A,n.ax,n.az,b-z,T-S,q,E)},a=(k,z,b,[S,T,q,E],[I,A,C,G])=>{s(k,S,T,q,E,z,b),S<I&&Eo(k,n,z,S,I,q,E),A<T&&Eo(k,n,z,A,T,q,E),q<C&&Eo(k,n,z,I,A,q,C),G<E&&Eo(k,n,z,I,A,G,E)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),a(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:c,height:h,width:u}=Xe.gardenWindow,l=-1.5-u/2,p=-1.5+u/2,g=c+h;s(e.timberDark,19.675,19.715,l,p,c,g);for(let k=0;k<24;k++){const z=c+k*h/24;s(e.timberDark,19.713,19.73,l+.025,p-.025,z,z+h/24-.007),k>0&&Eo(e.timberDark,n,z,19.715,19.73,l+.025,p-.025)}s(e.painted,19.66,19.84,l-.045,p+.045,c-.075,c-.021),Eo(e.painted,n,c-.075,19.68,19.84,l-.045,p+.045),a(e.terra,c-.021,c+.005,[19.66,19.855,l-.053,p+.053],[19.66,19.84,l-.045,p+.045]);for(let k=0;k<=6;k++){const z=l+.02+k*(u-.04)/6;s(e.ironG,19.782,19.802,z-.009,z+.009,c,g)}for(const k of[c+.05,g-.055]){s(e.ironG,19.798,19.822,l,p,k,k+.023);for(const z of[l+.02,p-.02])s(e.ironG,19.672,19.8,z-.012,z+.012,k,k+.023)}const f=Q(n,18.55,1.16),r=Q(n,19.55,.819),i=r[0]-f[0],d=r[1]-f[1],w=Math.hypot(i,d);e.painted.obox((f[0]+r[0])/2,(f[1]+r[1])/2,i/w,d/w,w,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),Eo(e.painted,n,1.679,19.95,20.431,1.043,1.43),s(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const x=(k,z,b,S,T)=>s(k,19.78-z,19.78+z,.954-S,.954+S,b,T);x(e.ironB,.081,2.04,.081,2.066),x(e.ironB,.129,2.292,.129,2.316),x(e.ironB,.032,2.36,.032,2.431);const v=(k,z,b,S,T,q)=>{const E=(I,A,C,G=0)=>{const W=I%4<2?1:-1,D=(I+1)%4<2?1:-1,[_,j]=Q(n,19.78+W*A-D*G,.954+D*A+W*G);return[_,C,j]};for(let I=0;I<4;I++)if(k.quad(E(I,b,z),E(I+1,b,z),E(I+1,T,S),E(I,T,S)),q)for(const A of[I,I+1]){const C=A===I?q:-q,G=E(A,b+.002,z),W=E(A,b+.002,z,C),D=E(A,T+.002,S,C),_=E(A,T+.002,S);C>0?e.ironB.quad(G,W,D,_):e.ironB.quad(W,G,_,D)}};v(e.ceramic,2.065,.072,2.294,.112,.012),v(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((f[0]+r[0])/2+.15*n.cx,(f[1]+r[1])/2+.15*n.cz,i/w,d/w,w,.18,0,.174),s(e.coir,19.51,19.994,.864,1.34,0,.175),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),a(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const m=Jn,y=(k,z,b,S,T,q,E)=>s(k,m+z,m+b,S,T,q,E);y(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),y(e.painted,-.565,.565,1.925,2.04,.34,1.82),y(e.painted,-.63,.63,1.57,2.02,.055,.37),Eo(e.painted,n,.055,m-.63,m+.63,1.57,2.02),a(e.terra,.37,.405,[m-.657,m+.657,1.546,2.02],[m-.63,m+.63,1.57,2.02]),y(e.terra,-.475,.475,1.805,1.95,1.365,1.404),Eo(e.terra,n,1.365,m-.475,m+.475,1.805,1.925),Eo(e.stucco,n,1.81,m-.565,m+.565,2.04,2.415),a(e.painted,2.485,2.585,[m-.6,m+.6,1.79,2.41],[m-.565,m+.565,1.925,2.41]);for(const k of[.46,1.14,1.98,2.39]){y(e.ironG,-.557,.557,1.606,1.629,k,k+.018);for(const z of[-.548,.548])y(e.ironG,z-.01,z+.01,1.615,1.932,k,k+.018)}const M=(k,z,b)=>{const[S,T]=Q(n,m+k,z);return[S,b,T]};for(let k=0;k<11;k++){const z=(k-5)*.109,b=k%2===1,S=(q,E)=>{const I=b?20:1,A=(C,G)=>{const W=Math.PI*(4*C/I+G/2+.25);return M(z+.013*Math.cos(W),1.608+.013*Math.sin(W),q+(E-q)*C/I)};for(let C=0;C<I;C++)for(let G=0;G<4;G++)e.ironG.quad(A(C,G),A(C+1,G),A(C+1,G+1),A(C,G+1))};if(!b){S(.4,2.409);continue}S(.4,1.526),S(1.654,2.409);const T=(q,E,I)=>{const A=Math.PI*q/8;return M(z+(.045+E)*Math.cos(A),I,1.59+(.069+E)*Math.sin(A))};for(let q=0;q<16;q++){for(const E of[1.598,1.618]){const I=E===1.618?q:q+1,A=2*q+1-I;e.ironG.quad(T(I,.008,E),T(A,.008,E),T(A,-.008,E),T(I,-.008,E))}for(const E of[-.008,.008]){const I=E<0?q:q+1,A=2*q+1-I;e.ironG.quad(T(I,E,1.618),T(A,E,1.618),T(A,E,1.598),T(I,E,1.598))}}}f3(e),d3(e),s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function m3(e,o){const t=new L0,n=(c,h,u,l,p,g)=>{const[f,r]=Q(o,Jn+c,(u+l)/2);t.obox(f,r,o.ax,o.az,h,l-u,p,g)};t.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const c of[-.22,.22]){t.seed=0;for(const h of[c-.194,c+.194])n(h,.044,1.853,1.904,1.403,2.43);for(const h of[1.403,1.889,2.377]){n(c,.35,1.852,1.905,h,h+.052);const u=Jn+c;h>1.404&&Eo(t,o,h,u-.172,u+.172,1.852,1.896)}for(let h=0;h<22;h++){t.seed=1+h+(c>0?22:0);const u=1.456+.039*h+(h>=11?.052:0),l=(g,f,r)=>{const[i,d]=Q(o,Jn+c+g*.174,1.852+f);return[i,u+r,d]},p=(g,f,r,i)=>t.quad(l(1,g,f),l(-1,g,f),l(-1,r,i),l(1,r,i));p(0,0,0,.007),p(0,.007,.003,.0115),p(.003,.0115,.048,.034),p(.048,.024,0,0)}}const s=A0({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${Jn};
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
}`}),a=new U0(t.build(),s);a.name="elena-grille-shutter",a.castShadow=a.receiveShadow=!0,e.add(a)}function v3(e,o){const{from:t,to:n}=Xe.lane,s=Q0(t,[n[0]-t[0],n[1]-t[1]]);m3(e,s),u3(e);const a=(y,M,k)=>{const[z,b]=Q(s,y,M);return new ot(z,k,b)},c=l0(2461),h=new L0,u=[],l=[],p=new ot(0,1,0),g=(y,M,k,z)=>{const b=M.clone().sub(y).normalize(),S=new ot(-s.cx,0,-s.cz).cross(b).normalize(),T=b.clone().cross(S),q=(A,C,G)=>{const W=G*Math.PI/3;return A.clone().addScaledVector(S,C*Math.cos(W)).addScaledVector(T,C*Math.sin(W)).toArray()},E=y.clone().addScaledVector(b,-k*.55),I=M.clone().addScaledVector(b,z*.55);for(let A=0;A<6;A++)h.quad(q(E,k,A),q(E,k,A+1),q(I,z,A+1),q(I,z,A))},f=(y,M)=>{g(y,M,.007,.002);for(let k=0;k<9;k++){const z=y.clone().lerp(M,.2+.1*k),b=k*2.4+c()*.5,S=new ot(Math.cos(b),c()-.53,Math.sin(b)).normalize(),T=new Ds().setFromUnitVectors(p,S);T.multiply(new Ds().setFromAxisAngle(p,c()*Math.PI));const q=.061+.047*c();u.push(new Ne().compose(z,T,new ot(q,q,q))),l.push(new y0(.066,.147,.031).multiplyScalar(.58+c()*.83))}},r=(y,M,k)=>{const z=new m1(y),b=6*(y.length-1),S=z.getPoints(b),T=new ot(-s.cx,0,-s.cz),q=S.map((E,I)=>{const A=z.getTangent(I/b),C=T.clone().cross(A).normalize(),G=A.clone().cross(C),W=ee.lerp(M,k,I/b)*(1+.06*Math.cos(1.2*I));return Array.from({length:10},(D,_)=>{const j=_*Math.PI/5+.016*I,F=W*(1+.09*Math.cos(3*j+.13*I));return E.clone().addScaledVector(C,F*Math.cos(j)).addScaledVector(G,F*Math.sin(j)).toArray()})});for(let E=1;E<q.length;E++){const I=q[E-1],A=q[E];for(let C=0;C<10;C++)h.quad(I[C],I[(C+1)%10],A[(C+1)%10],A[C])}return S},i=a(28.33,1.875,1.015),d=r([a(28.28,1.83,0),a(28.29,1.87,.48),a(28.31,1.89,.82),i,a(28.43,1.84,1.19),a(28.47,1.79,1.36),a(28.46,1.81,1.58),a(28.41,1.84,1.74),a(28.34,1.87,1.88)],.064,.026),w=[r([i,a(28.27,1.89,1.14),a(28.2,1.87,1.23),a(28.03,1.85,1.26),a(27.79,1.82,1.39)],.044,.019),r([d[24],a(28.49,1.77,1.24),a(28.53,1.73,1.37)],.022,.006),r([d[48],a(28.23,1.86,1.93),a(28.06,1.85,2.04),a(27.94,1.82,2.18),a(27.81,1.81,2.42)],.029,.012),r([d[43],a(28.43,1.78,1.96),a(28.39,1.76,2.11),a(28.32,1.79,2.32)],.019,.005),r([d[17],a(28.33,1.78,.99),a(28.24,1.77,1.15)],.015,.005)];for(const y of w)for(let M=0;M<7;M++){const k=y[Math.round((y.length-1)*(.13+.14*M))],z=new ot((c()-.5)*.27,c()*.22-.075,(c()-.5)*.27);f(k,k.clone().add(z).addScaledVector(new ot(s.cx,0,s.cz),-.105))}for(let y=0;y<13;y++){const M=18.65+.1*y,k=Math.max(1.04,1.32-.341*(M-18.55)),z=a(M,k,.15),b=a(M,k,.35+c()*.09);g(z,b,.016,.011);for(let S=0;S<11;S++){const T=S*2.4+c()*.3,q=a(M+.105*Math.cos(T),k+.15*Math.sin(T),.43+c()*.21);f(z.clone().lerp(b,.35+.065*S),q)}}const x=new jo;x.setAttribute("position",new ye([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),x.setAttribute("uv",new ye([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),x.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),x.computeVertexNormals();const v=new ac(x,o.leaves,u.length);u.forEach((y,M)=>{v.setMatrixAt(M,y),v.setColorAt(M,l[M])});const m=new U0(h.build(),o.bark);m.name="elena-grille-cane",v.name="elena-grille-leaves";for(const y of[m,v])y.castShadow=y.receiveShadow=!0,e.add(y)}const g3=new Set(j1.map(e=>e.id)),w3=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),m0=(e,o,t)=>[e,o,t],X0=(e,o,t)=>new ot(e,o,t);function Yo(e){const o=[];for(const t of e){const n=o[o.length-1];(!n||Math.hypot(t[0]-n[0],t[1]-n[1])>.02)&&o.push([t[0],t[1]])}for(;o.length>1;){const t=o[0],n=o[o.length-1];if(Math.hypot(t[0]-n[0],t[1]-n[1])<=.02)o.pop();else break}return o}function ns(e,o){return ko(e)>0===o?e:[...e].reverse()}function x3(e){if(e.length<3||e.length>10)return!1;let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length],a=e[(t+2)%e.length],c=(s[0]-n[0])*(a[1]-s[1])-(s[1]-n[1])*(a[0]-s[0]);if(Math.abs(c)<1e-4)continue;const h=c>0?1:-1;if(o===0)o=h;else if(o!==h)return!1}return o!==0}function Ho(e){let o=1/0;for(const[t,n]of e)o=Math.min(o,rt(t,n));return Number.isFinite(o)?o:-1}function Et(e,o,t,n,s,a,c,h,u,l=h){if(a<=1e-4||c<=1e-4||u<=h)return;const p=-s,g=n,f=a*.5,r=c*.5,i=(M,k)=>[o+n*M+p*k,t+s*M+g*k],d=i(-f,-r),w=i(f,-r),x=i(f,r),v=i(-f,r),m=h-l,y=(M,k)=>e.quad(m0(M[0],h,M[1]),m0(k[0],h,k[1]),m0(k[0],u,k[1]),m0(M[0],u,M[1]),0,m);y(w,d),y(x,w),y(v,x),y(d,v),e.quad(m0(d[0],u,d[1]),m0(v[0],u,v[1]),m0(x[0],u,x[1]),m0(w[0],u,w[1])),e.quad(m0(w[0],h,w[1]),m0(x[0],h,x[1]),m0(v[0],h,v[1]),m0(d[0],h,d[1]))}function ae(e,o,t,n,s,a,c=s,h=a,u=Math.min(s,c),l=e,p=e){const g=t[0]-o[0],f=t[1]-o[1],r=Math.hypot(g,f);if(r<.01||a<=s||h<=c)return;const i=g/r,w=-(f/r)*n*.5,x=i*n*.5,v=[o[0]-w,o[1]-x],m=[o[0]+w,o[1]+x],y=[t[0]-w,t[1]-x],M=[t[0]+w,t[1]+x],k=s-u,z=c-u;l.quadUV(m0(y[0],c,y[1]),m0(v[0],s,v[1]),m0(v[0],a,v[1]),m0(y[0],h,y[1]),[0,z],[r,k],[r,a-u],[0,h-u]),p.quadUV(m0(m[0],s,m[1]),m0(M[0],c,M[1]),m0(M[0],h,M[1]),m0(m[0],a,m[1]),[0,k],[r,z],[r,h-u],[0,a-u]),e.quadUV(m0(v[0],s,v[1]),m0(m[0],s,m[1]),m0(m[0],a,m[1]),m0(v[0],a,v[1]),[0,k],[n,k],[n,a-u],[0,a-u]),e.quadUV(m0(M[0],c,M[1]),m0(y[0],c,y[1]),m0(y[0],h,y[1]),m0(M[0],h,M[1]),[0,z],[n,z],[n,h-u],[0,h-u]),e.quad(m0(v[0],a,v[1]),m0(m[0],a,m[1]),m0(M[0],h,M[1]),m0(y[0],h,y[1])),e.quad(m0(y[0],c,y[1]),m0(M[0],c,M[1]),m0(m[0],s,m[1]),m0(v[0],s,v[1]))}function Ie(e,o,t,n,s,a=s,c=.08){const h=t[0]-o[0],u=t[1]-o[1],l=Math.hypot(h,u);if(l<.01)return;const p=h/l,g=u/l,f=-g,r=p,i=.02,d=[o[0]-p*i,o[1]-g*i],w=[t[0]+p*i,t[1]+g*i],x=n*.5,v=n*.34,m=c*.42;_n(e,[[m0(d[0]-f*x,s,d[1]-r*x),m0(d[0]-f*x,s+m,d[1]-r*x),m0(d[0]+f*x,s+m,d[1]+r*x),m0(d[0]+f*x,s,d[1]+r*x)],[m0(w[0]-f*x,a,w[1]-r*x),m0(w[0]-f*x,a+m,w[1]-r*x),m0(w[0]+f*x,a+m,w[1]+r*x),m0(w[0]+f*x,a,w[1]+r*x)]]),_n(e,[[m0(d[0]-f*x,s+m,d[1]-r*x),m0(d[0]-f*v,s+c,d[1]-r*v),m0(d[0]+f*v,s+c,d[1]+r*v),m0(d[0]+f*x,s+m,d[1]+r*x)],[m0(w[0]-f*x,a+m,w[1]-r*x),m0(w[0]-f*v,a+c,w[1]-r*v),m0(w[0]+f*v,a+c,w[1]+r*v),m0(w[0]+f*x,a+m,w[1]+r*x)]])}function Ao(e,o,t,n,s,a=[],c=n){const h=Yo(t),u=ko(h);if(h.length<3||Math.abs(u)<.1||s<=n)return;const l=u>0?h:[...h].reverse(),p=a.map(Yo).filter(r=>r.length>=3&&Math.abs(ko(r))>.05).map(r=>ko(r)<0?r:[...r].reverse());o.horizontal(l,s,!0,void 0,p),e.horizontal(l,n,!1,void 0,p);const g=n-c,f=(r,i)=>{const w=ko(r)>0===i?r:[...r].reverse();for(let x=0;x<w.length;x++){const v=w[x],m=w[(x+1)%w.length];Math.hypot(m[0]-v[0],m[1]-v[1])<1e-4||e.quad(m0(m[0],n,m[1]),m0(v[0],n,v[1]),m0(v[0],s,v[1]),m0(m[0],s,m[1]),0,g)}};f(l,!0);for(const r of p)f(r,!1)}function b3(e,o,t,n,s=[]){const a=Yo(t);if(a.length<3||Math.abs(ko(a))<.25)return;const c=ns(a,!0),h=s.map(Yo).filter(u=>u.length>=3&&Math.abs(ko(u))>.1).map(u=>ns(u,!1));for(let u=0;u<c.length;u++){const l=c[u],p=c[(u+1)%c.length],g=p[0]-l[0],f=p[1]-l[1],r=Math.hypot(g,f);if(r<.1)continue;const i=f/r,d=-g/r,w=(l[0]+p[0])*.5+i*.06,x=(l[1]+p[1])*.5+d*.06;Et(o,w,x,g/r,f/r,r+.16,.24,n-.06,n+.14)}if(h.length===0&&x3(c)){const[u,l]=on(c),p=n+.12,g=n+.72,f=c.map(([i,d])=>[lt(i,u,.34),lt(d,l,.34)]),r=c.map(([i,d])=>{const w=i-u,x=d-l,v=Math.hypot(w,x)||1;return[i+w/v*.14,d+x/v*.14]});for(let i=0;i<c.length;i++){const d=(i+1)%c.length;e.quad(m0(r[d][0],p,r[d][1]),m0(r[i][0],p,r[i][1]),m0(f[i][0],g,f[i][1]),m0(f[d][0],g,f[d][1]))}e.horizontal(f,g,!0)}else Ao(e,e,c,n+.02,n+.24,h)}function $c(e,o,t,n,s,a,c,h,u,l,p,g=!0){const f=o(e.base.glass),r=o(e.base.timberDark),i=o(e.plaster);Et(f,t+c*.02,n+h*.02,s,a,l,.04,u+.04,u+p-.04),Et(r,t+c*.032,n+h*.032,s,a,l+.06,.05,u,u+.05),Et(r,t+c*.032,n+h*.032,s,a,l+.06,.05,u+p-.05,u+p);for(const d of[-.5,0,.5])Et(r,t+s*(d*l)+c*.035,n+a*(d*l)+h*.035,s,a,.045,.05,u+.04,u+p-.04);if(Et(i,t+c*.055,n+h*.055,s,a,l+.14,.11,u-.05,u+.01),g){const d=l*.44;for(const w of[-1,1]){const x=w*(l*.5+d*.5+.03);Et(r,t+s*x+c*.04,n+a*x+h*.04,s,a,d,.04,u+.02,u+p-.02)}}}function So(e,o,t,n,s,a,c,h,u,l,p,g,f=.035){Et(t(e),n+h*(f*.5),s+u*(f*.5),a,c,p+.05,f,l-g*.5-.025,l+g*.5+.025),Et(t(o),n+h*(f+.012),s+u*(f+.012),a,c,p,.024,l-g*.5,l+g*.5)}function y3(e,o,t,n,s,a,c,h,u,l,p){const g=o(e.plaster),f=o(e.base.glass),r=o(e.base.timberDark),i=o(e.base.ironGreen),d=l*.5,w=u+p-d,x=10;for(let m=0;m<x;m++){const y=-d+l*m/x,M=-d+l*(m+1)/x,k=(y+M)*.5,z=Math.sqrt(Math.max(0,d*d-k*k)),b=M-y+.004;Et(f,t+s*k+c*.02,n+a*k+h*.02,s,a,b,.04,u+.03,w+z);const S=d+.07,T=Math.sqrt(Math.max(0,S*S-k*k));Et(g,t+s*k+c*.04,n+a*k+h*.04,s,a,b+.01,.06,w+z,w+T)}Et(g,t+c*.06,n+h*.06,s,a,l+.2,.12,u-.07,u+.02);for(const m of[-1,1])Et(r,t+s*(m*(d+.02))+c*.03,n+a*(m*(d+.02))+h*.03,s,a,.05,.05,u,w);const v=.065;for(const m of[-.72,-.36,0,.36,.72]){const y=m*d,M=w+Math.sqrt(Math.max(0,d*d-y*y))-.02;zt(i,X0(t+s*y+c*v,u+.01,n+a*y+h*v),X0(t+s*y+c*v,M,n+a*y+h*v),.012,.012,6)}for(const m of[u+.35,w])zt(i,X0(t-s*d+c*v,m,n-a*d+h*v),X0(t+s*d+c*v,m,n+a*d+h*v),.012,.012,6)}function dn(e,o,t,n,s,a,c,h,u,l,p,g=.22){const f=o(e.plaster),r=o(e.base.glass),i=o(e.base.ironBlack),d=o(e.base.timberDark),w=l*.5,x=Math.min(w,p*g),v=u+p-x,m=10;for(let y=0;y<m;y++){const M=-w+l*y/m,k=-w+l*(y+1)/m,z=(M+k)*.5,b=k-M+.004,S=z/w,T=v+x*Math.sqrt(Math.max(0,1-S*S));Et(i,t+s*z+c*.018,n+a*z+h*.018,s,a,b,.036,u+.02,T),Et(r,t+s*z+c*.032,n+a*z+h*.032,s,a,b,.022,u+.05,T-.03);const q=w+.08,E=z/q,I=v+(x+.08)*Math.sqrt(Math.max(0,1-E*E));Et(f,t+s*z+c*.048,n+a*z+h*.048,s,a,b+.012,.08,T,I)}for(const y of[-1,1])Et(f,t+s*(y*(w+.045))+c*.042,n+a*(y*(w+.045))+h*.042,s,a,.09,.075,u,v+.02),Et(d,t+s*(y*(w-.02))+c*.038,n+a*(y*(w-.02))+h*.038,s,a,.036,.035,u+.03,v);Et(d,t+c*.04,n+h*.04,s,a,.036,.035,u+.03,u+p-.04),Et(f,t+c*.06,n+h*.06,s,a,l+.2,.12,u-.055,u+.015),Et(i,t+c*.04,n+h*.04,s,a,l+.14,.04,u-.075,u-.055)}function M3(e,o){const t=o(e.plaster),n=o(e.base.ironBlack),s=o(e.base.steel),[a,c]=lo.wall.points,h=zo(lo.wall.top),u=.26,l=Math.max(1,Math.round(yr/12));for(let i=0;i<l;i++){const d=i/l,w=(i+1)/l,x=[lt(a[0],c[0],d),lt(a[1],c[1],d)],v=[lt(a[0],c[0],w),lt(a[1],c[1],w)],m=rt(x[0],x[1]),y=rt(v[0],v[1]),M=Math.min(m,y);ae(t,x,v,u,m-.3,h,y-.3,h,M),ae(n,x,v,u+.025,h-.028,h+.004),Ie(t,x,v,u+.08,h,h,.09)}const p=fs.ax,g=fs.az,f=-fs.cx,r=-fs.cz;for(const i of[-2.5,-3.25,-4,-4.75,-5.5]){const[d,w]=He(i,u*.5),v=rt(d,w)+.16,m=.24;Et(t,d+f*.01,w+r*.01,p,g,m+.07,.03,v-.035,v+m+.035),Et(n,d+f*.022,w+r*.022,p,g,m,.024,v,v+m);for(const y of[.33,.67])Et(s,d+f*.034,w+r*.034,p,g,m-.02,.014,v+m*y-.01,v+m*y+.01)}}function z3(e,o){const t=o(e.plaster),n=o(e.base.terracotta),s=lo.gatehouse.ring,[a,c]=on(s),h=rt(a,c),u=Ho(s),l=h+lo.gatehouse.height;Ao(t,t,s,u-.3,l,[],h);const p=ns(Yo(s),!0);for(let g=0;g<p.length;g++){const f=p[g],r=p[(g+1)%p.length],i=r[0]-f[0],d=r[1]-f[1],w=Math.hypot(i,d),x=d/w,v=-i/w;Et(n,(f[0]+r[0])*.5+x*.05,(f[1]+r[1])*.5+v*.05,i/w,d/w,w+.16,.16,l-.14,l-.03),Ie(t,f,r,.3,l,l,.1)}for(const g of bo.windows){const f=s[g.face[0]],r=s[g.face[1]],i=r[0]-f[0],d=r[1]-f[1],w=Math.hypot(i,d),x=i/w,v=d/w;let m=d/w,y=-i/w;const M=lt(f[0],r[0],g.along),k=lt(f[1],r[1],g.along);(M-a)*m+(k-c)*y<0&&(m=-m,y=-y),y3(e,o,M,k,x,v,m,y,h+g.sill,g.width,g.height)}{const g=bo.plaque,f=s[g.face[0]],r=s[g.face[1]],i=r[0]-f[0],d=r[1]-f[1],w=Math.hypot(i,d),x=i/w,v=d/w;let m=d/w,y=-i/w;const M=lt(f[0],r[0],g.along),k=lt(f[1],r[1],g.along);(M-a)*m+(k-c)*y<0&&(m=-m,y=-y),So(e.base.ceramicWhite,e.base.ceramicBlue,o,M,k,x,v,m,y,h+g.y,g.width,g.height)}for(const g of bo.wings){const f=g.from,r=g.to,i=rt(f[0],f[1]),d=rt(r[0],r[1]);ae(t,f,r,g.thickness,i-.3,i+g.heights[0],d-.3,d+g.heights[1],Math.min(i,d)),Ie(t,f,r,g.thickness+.06,i+g.heights[0],d+g.heights[1],.07)}{const[g,f]=bo.plinth.at,[r,i]=bo.plinth.face,d=Math.hypot(r,i)||1,w=r/d,x=i/d,v=-x,m=w,y=rt(g,f),M=bo.plinth.width,k=bo.plinth.height,z=bo.plinth.depth;Et(t,g,f,v,m,M,z,y-.3,y+k,y),Et(t,g,f,v,m,M+.08,z+.08,y+k,y+k+.06,y),So(e.base.ironBlack,e.base.ceramicWhite,o,g+w*(z*.5),f+x*(z*.5),v,m,w,x,y+k-.22,1.1,.22,.025)}{const g=bo.pillar,[f,r]=[-111.8,-64.1],[i,d]=g.face,w=Math.hypot(i,d)||1,x=i/w,v=d/w,m=-v,y=x,M=rt(f,r)+.22,k=.38,z=1.55;Et(t,f,r,m,y,k,k,M-.5,M+z,M),Et(t,f,r,m,y,k+.07,k+.07,M+z,M+z+.055,M);const b=f+x*(k*.5),S=r+v*(k*.5);So(e.base.ironBlack,e.base.ceramicWhite,o,b,S,m,y,x,v,M+z*.68,k*.72,.22,.018),So(e.base.ceramicWhite,e.disabledBlue,o,b,S,m,y,x,v,M+z*.48,k*.66,.13,.018)}{const g=o(e.base.ironBlack),f=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let E=0;E+1<f.length;E++){const I=f[E],A=f[E+1],C=rt(I[0],I[1]),G=rt(A[0],A[1]),W=C+2.05,D=G+2.05;ae(t,I,A,.26,C-.35,W,G-.35,D,Math.min(C,G)),ae(g,I,A,.28,W-.025,W+.004,D-.025,D+.004),Ie(t,I,A,.32,W,D,.07)}const r=bo.juanGrisMouth,[i,d]=r.plaque.face,w=-d,x=i,[v,m]=r.plaque.at,y=rt(v,m);So(e.base.ironBlack,e.base.ceramicWhite,o,v+i*.13,m+d*.13,w,x,i,d,y+r.plaque.y,r.plaque.width,r.plaque.height,.025);const[M,k]=r.planter.at,z=rt(M,k);Et(t,M,k,w,x,r.planter.width,r.planter.depth,z-.25,z+r.planter.height,z),Et(o(e.base.soil),M,k,w,x,r.planter.width-.14,r.planter.depth-.14,z+r.planter.height-.04,z+r.planter.height+.02);const[b,S]=r.cctv.at,T=rt(b,S),q=o(e.base.steel);zt(q,X0(b,T-.2,S),X0(b,T+r.cctv.poleHeight+.6,S),.025,.022,8),Et(o(e.base.painted),b+i*.1,S+d*.1,w,x,.14,.16,T+r.cctv.poleHeight+.48,T+r.cctv.poleHeight+.6)}{const g=o(e.base.ironBlack),f=o(e.base.glass),r=[-108.34,-73.47],i=.918,d=-.397,w=-.397,x=-.918,v=-w,m=-x,y=(O,K)=>[r[0]+i*O+w*K,r[1]+d*O+x*K],M=y(4,4.4),k=y(30.5,4.4),z=rt(M[0],M[1]),b=rt(k[0],k[1]);ae(t,M,k,.26,z-.4,z+1.25,b-.4,b+1.25,Math.min(z,b)),ae(g,M,k,.28,z+1.22,z+1.255,b+1.22,b+1.255),Ie(t,M,k,.32,z+1.25,b+1.25,.06);const S=y(17.5,11.05),T=rt(S[0],S[1]),q=24,E=8.5,I=7.4;Et(t,S[0],S[1],i,d,q,E,T-.5,T+I,T);const A=y(17.5-q*.5,6.8),C=y(17.5+q*.5,6.8),G=y(17.5-q*.5,15.3),W=y(17.5+q*.5,15.3),D=T+I+.42;for(const[O,K]of[[A,C],[C,W],[W,G],[G,A]])ae(t,O,K,.3,T+I-.05,D),ae(g,O,K,.32,D-.03,D+.004),Ie(t,O,K,.38,D,D,.07);const _=y(25.2,11.4),j=I+1.35;Et(t,_[0],_[1],i,d,7.2,7.6,T+I-.2,T+j,T),Et(g,_[0],_[1],i,d,7.32,7.72,T+j-.04,T+j),Et(t,_[0],_[1],i,d,7.46,7.86,T+j,T+j+.08,T);const F=y(22.6,6.8),B=rt(F[0],F[1]);Et(g,F[0]+v*.03,F[1]+m*.03,i,d,2.35,.08,B-.05,B+2.55),Et(t,F[0]+v*.08,F[1]+m*.08,i,d,2.65,.14,B+2.55,B+2.75),Et(g,F[0]+v*.03,F[1]+m*.03,i,d,1.85,.08,B+3.45,B+5.75),Et(f,F[0]+v*.05,F[1]+m*.05,i,d,1.68,.04,B+3.5,B+5.68),Et(t,F[0]+v*.34,F[1]+m*.34,i,d,2.25,.68,B+3.28,B+3.45);const U=[F[0]-i*1.05+v*.62,F[1]-d*1.05+m*.62],tt=[F[0]+i*1.05+v*.62,F[1]+d*1.05+m*.62];zt(g,X0(U[0],B+4.42,U[1]),X0(tt[0],B+4.42,tt[1]),.022,.022,6);for(let O=0;O<=6;O++){const K=O/6,ct=lt(U[0],tt[0],K),yt=lt(U[1],tt[1],K);zt(g,X0(ct,B+3.45,yt),X0(ct,B+4.42,yt),.012,.012,5)}for(const O of[10.5,16.5]){const K=y(O,6.8);dn(e,o,K[0],K[1],i,d,v,m,T+4.15,1.25,1.35,.16)}}}function S3(e,o){const t=o(e.plaster),n=o(e.binDado),s=o(e.concrete),a=o(e.base.timberGreen),c=o(e.base.ironGreen),h=o(e.base.ironBlack),u=o(e.base.steel),l=o(e.base.lifeRing),p=o(e.base.glass),g=o(e.base.painted),f=Le.binYard,r=f.front[0],i=f.front[1],d=f.northEnd[1],w=f.southEnd[1],x=f.roadFace[0],v=f.roadFace[1],m=rt((r[0]+i[0])*.5,(r[1]+i[1])*.5),y=m+2.65,M=f.thickness;Ao(s,s,[r,i,d,x,v],m-.3,m+.02,[],m);{const[b,S]=He(-11,-1.6),[T,q]=He(-3,-1.6);ae(h,[b,S],[T,q],.12,m-.02,m+.03)}const z=(b,S,T)=>{const q=Math.hypot(S[0]-b[0],S[1]-b[1])||1;return[b[0]+(S[0]-b[0])*T/q,b[1]+(S[1]-b[1])*T/q]};{const b=Math.hypot(i[0]-r[0],i[1]-r[1]),S=(i[0]-r[0])/b,T=(i[1]-r[1])/b,q=T,E=-S,I=f.doorway.at-f.doorway.width*.5,A=f.doorway.at+f.doorway.width*.5,C=m+f.doorway.height,G=z(r,i,I),W=z(r,i,A);ae(t,r,G,M,m-.3,y,m-.3,y,m,t,n),ae(t,W,i,M,m-.3,y,m-.3,y,m,t,n),ae(t,G,W,M,C,y,C,y,m,t,n),Ie(t,r,i,M+.06,y,y,.07);const D=z(r,i,f.doorway.at);Et(h,D[0],D[1],S,T,f.doorway.width,.08,m-.05,C);for(const j of[-1,1]){const F=j*(f.doorway.width*.25);Et(a,D[0]+S*F+q*.03,D[1]+T*F+E*.03,S,T,f.doorway.width*.48,.05,m+.02,C-.02),Et(u,D[0]+S*(j*.08)+q*.065,D[1]+T*(j*.08)+E*.065,S,T,.025,.035,m+.95,m+1.15)}const _=(j,F)=>{const[B,U]=z(r,i,j);return[B+q*(M*.5),U+E*(M*.5),m+F]};{const[j,F,B]=_(5.5,1.93);So(e.base.ironBlack,e.base.ceramicWhite,o,j,F,S,T,q,E,B,.71,.95)}{const[j,F,B]=_(7.6,1.69);So(e.disabledBlue,e.base.ceramicWhite,o,j,F,S,T,q,E,B,.48,.48)}{const[j,F,B]=_(8.9,1.28);Et(l,j+q*.09,F+E*.09,S,T,.37,.18,B-.38,B+.38),Et(p,j+q*.185,F+E*.185,S,T,.16,.02,B+.04,B+.24);const[U,tt,O]=_(8.95,2.06);So(e.base.ceramicWhite,e.base.lifeRing,o,U,tt,S,T,q,E,O,.24,.32)}{const[j,F,B]=_(3.24,1.97);Et(g,j+q*.06,F+E*.06,S,T,.3,.12,B-.23,B+.23),Et(l,j+q*.115,F+E*.115,S,T,.2,.02,B-.15,B+.15)}{const[j,F]=z(r,i,9.1);Et(t,j+q*(M*.5+.25),F+E*(M*.5+.25),S,T,1,.5,m-.25,m+.45,m),Et(o(e.base.soil),j+q*(M*.5+.25),F+E*(M*.5+.25),S,T,.86,.36,m+.41,m+.46)}}{const b=Math.min(rt(i[0],i[1]),rt(d[0],d[1]));ae(t,i,d,M,b-.3,y,b-.3,y,m,t,n),Ie(t,i,d,M+.06,y,y,.07)}{const b=rt(r[0],r[1]),S=rt(w[0],w[1]);ae(t,r,w,M,b-.3,y,S-.3,y,m,n,t),Ie(t,r,w,M+.06,y,y,.07)}{const b=x[0]-d[0],S=x[1]-d[1],T=Math.hypot(b,S),q=b/T,E=S/T,I=-E,A=q,C=[d[0]+I*.16,d[1]+A*.16],G=[x[0]+I*.16,x[1]+A*.16];ae(n,C,G,.06,m-.05,Math.min(y,zo(lo.wall.top)),m-.05,Math.min(y,zo(lo.wall.top)),m,n,n);const[W,D]=He(-.75,-.2);So(e.base.ironBlack,e.base.ceramicWhite,o,W,D,q,E,I,A,m+1.45,.7,.68)}{const b=Math.hypot(v[0]-x[0],v[1]-x[1]),S=(v[0]-x[0])/b,T=(v[1]-x[1])/b,q=T,E=-S,I=Math.min(rt(x[0],x[1]),rt(v[0],v[1])),A=f.streetDoor,C=Math.max(.02,A.at-A.width*.5),G=Math.min(b-.02,A.at+A.width*.5),W=z(x,v,C),D=z(x,v,G),_=I+A.height;C>.05&&ae(t,x,W,M,I-.3,y,I-.3,y,m,t,n),b-G>.05&&ae(t,D,v,M,I-.3,y,I-.3,y,m,t,n),ae(t,W,D,M,_,y,_,y,m,t,n),Ie(t,x,v,M+.06,y,y,.07);const j=z(x,v,A.at);Et(h,j[0],j[1],S,T,A.width,.08,I-.05,_),Et(a,j[0]+q*(M*.5+.04),j[1]+E*(M*.5+.04),S,T,A.width+.1,.06,I+.02,_+.02);for(let tt=-3;tt<=3;tt++){const O=tt*(A.width/7);Et(c,j[0]+S*O+q*(M*.5+.075),j[1]+T*O+E*(M*.5+.075),S,T,.03,.018,I+.04,_)}const F=[x[0]-S*1.65+q*(M*.5+.09),x[1]-T*1.65+E*(M*.5+.09)],B=[v[0]-S*.35+q*(M*.5+.09),v[1]-T*.35+E*(M*.5+.09)];ae(h,F,B,.14,_+.02,_+.14);for(const tt of[-.52,.52])Et(u,j[0]+S*tt+q*(M*.5+.08),j[1]+T*tt+E*(M*.5+.08),S,T,.09,.08,_-.04,_+.09);const U=z(x,v,1.9);Et(g,U[0]+q*(M*.5+.04),U[1]+E*(M*.5+.04),S,T,.14,.08,I+1.15,I+1.38),Et(h,U[0]+q*(M*.5+.07),U[1]+E*(M*.5+.07),S,T,.16,.14,I+2.38,I+2.52)}{const b=r,S=[-41.6,30.35],T=rt(b[0],b[1]),q=rt(S[0],S[1]),E=2.05,I=1.55;ae(t,b,S,.24,T-.3,T+E,q-.3,q+I,Math.min(T,q)),Ie(t,b,S,.3,T+E,q+I,.07);const A=S[0]-b[0],C=S[1]-b[1],G=Math.hypot(A,C),W=A/G,D=C/G,_=-D,j=W,F=o(e.base.pot),B=o(e.base.soil),U=o(e.leaf);U.seed=.65;for(let tt=0;tt<5;tt++){const O=.14+tt*.18,K=lt(b[0],S[0],O)+_*.2,ct=lt(b[1],S[1],O)+j*.2,dt=rt(K,ct)+1.05+tt%2*.26;Et(F,K,ct,W,D,.2,.16,dt-.16,dt-.04),Et(F,K,ct,W,D,.26,.2,dt-.04,dt+.06),Et(B,K,ct,W,D,.21,.15,dt+.04,dt+.08),Et(U,K+_*.02,ct+j*.02,W,D,.24,.18,dt+.07,dt+.24)}}}function k3(e,o){const t=o(e.plaster),n=o(e.base.roof),s=o(e.maroonMetal),a=o(e.base.ironBlack),c=o(e.base.ironGreen),h=o(e.greyBin),u=o(e.base.steel),l=o(e.base.timberDark),p=o(e.base.timberBench),g=o(e.base.painted),f=Le.recess.points,r=zo(Le.recess.top);for(let i=0;i+1<f.length;i++){const d=f[i],w=f[i+1],x=rt(d[0],d[1]),v=rt(w[0],w[1]);ae(t,d,w,Le.recess.thickness,x-.3,r,v-.3,r,Math.min(x,v)),Ie(t,d,w,Le.recess.thickness+.06,r,r,.07)}{const i=f[0],d=f[1],w=d[0]-i[0],x=d[1]-i[1],v=Math.hypot(w,x),m=w/v,y=x/v,M=y,k=-m,z=[i[0]+m*.65+M*.34,i[1]+y*.65+k*.34],b=[d[0]-m*.75+M*.34,d[1]-y*.75+k*.34],S=rt(z[0],z[1])+.12,T=rt(b[0],b[1])+.12,q=.44;ae(t,z,b,.42,S-.3,S+q,T-.3,T+q,Math.min(S,T)),Ie(t,z,b,.5,S+q,T+q,.07);for(const E of[.16,.22]){const I=i[0]+m*.155+M*E,A=i[1]+y*.155+k*E;zt(g,X0(I,S-.1,A),X0(I,r-.04,A),.02,.02,8)}}{const i=Le.buildings[0],d=i.ring,w=zo(i.top),x=Ho(d),[v,m]=on(d),y=rt(v,m)+.12;Ao(t,t,d,x-.3,w,[],y);const M=ns(Yo(d),!0),k=M.map(([O,K])=>{const ct=O-v,yt=K-m,dt=Math.hypot(ct,yt)||1;return[O+ct/dt*.18,K+yt/dt*.18]}),z=M.map(([O,K])=>[lt(O,v,.32),lt(K,m,.32)]);Ao(n,n,k,w-.06,w+.05);for(let O=0;O<k.length;O++){const K=(O+1)%k.length;n.quad(m0(k[K][0],w+.05,k[K][1]),m0(k[O][0],w+.05,k[O][1]),m0(z[O][0],w+.24,z[O][1]),m0(z[K][0],w+.24,z[K][1]))}n.horizontal(z,w+.24,!0);const b=d[3],S=d[2],T=S[0]-b[0],q=S[1]-b[1],E=Math.hypot(T,q),I=T/E,A=q/E,C=A,G=-I,W=Math.min(rt(b[0],b[1]),rt(S[0],S[1]))+.12,D=(O,K,ct,yt)=>{const dt=b[0]+I*O,Zt=b[1]+A*O,$t=Math.min(W+ct,w-.16);Et(a,dt+C*.02,Zt+G*.02,I,A,K+.08,.05,W,$t+.04,W),Et(s,dt+C*.036,Zt+G*.036,I,A,K,.04,W+.02,$t,W),yt&&Et(a,dt+C*.058,Zt+G*.058,I,A,.03,.02,W+.02,$t),So(e.base.ironBlack,e.yellowBin,o,dt+I*(K*.26)+C*.055,Zt+A*(K*.26)+G*.055,I,A,C,G,(W+$t)*.56,.18,.22,.018)};D(1.42,1.78,2.04,!0),D(3.38,.94,1.88,!1);const _=d[0],j=d[1],F=1.15,B=8,U=[.06,.35,.65,.94],tt=[];for(const O of U){const K=[lt(b[0],S[0],O),lt(b[1],S[1],O)],ct=[lt(_[0],j[0],O),lt(_[1],j[1],O)],yt=[];for(let dt=0;dt<=B;dt++){const Zt=dt/B,$t=w+.1+Math.sin(Zt*Math.PI)*F;yt.push(X0(lt(K[0],ct[0],Zt),$t,lt(K[1],ct[1],Zt)))}tt.push(yt);for(let dt=0;dt<B;dt++)zt(c,yt[dt],yt[dt+1],.018,.018,6)}for(let O=1;O<B;O++)for(let K=0;K+1<tt.length;K++)zt(c,tt[K][O],tt[K+1][O],.01,.01,5)}{const[i,d]=Le.serviceGate.points,w=Math.min(rt(i[0],i[1]),rt(d[0],d[1]))+.12,x=w+Le.serviceGate.height,v=d[0]-i[0],m=d[1]-i[1],y=Math.hypot(v,m),M=v/y,k=m/y,z=k,b=-M,S=(i[0]+d[0])*.5,T=(i[1]+d[1])*.5;Et(h,S,T,M,k,y,.08,w-.2,x),Et(a,S+z*.045,T+b*.045,M,k,.035,.025,w,x),Et(u,S+z*.045,T+b*.045,M,k,y+.06,.03,x-.05,x+.02)}{const i=Le.buildings[1],d=i.ring,w=zo(i.top),x=Ho(d),[v,m]=on(d),y=rt(v,m)+.12;Ao(t,t,d,x-.3,w,[],y);const M=ns(Yo(d),!0);for(let W=0;W<M.length;W++)Ie(t,M[W],M[(W+1)%M.length],.24,w,w,.06);const k=d[3],z=d[2],b=z[0]-k[0],S=z[1]-k[1],T=Math.hypot(b,S),q=b/T,E=S/T,I=E,A=-q,C=(k[0]+z[0])*.5,G=(k[1]+z[1])*.5;Et(a,C+I*.02,G+A*.02,q,E,.86,.04,y+.4,w-.25),Et(h,C+I*.036,G+A*.036,q,E,.78,.03,y+.44,w-.29)}{const[i,d]=Le.slattedGate.points,w=rt(i[0],i[1]),x=rt(d[0],d[1]),v=Le.slattedGate.height,m=d[0]-i[0],y=d[1]-i[1],M=Math.hypot(m,y),k=m/M,z=y/M,b=z,S=-k;ae(l,i,d,.08,w-.3,w+v,x-.3,x+v);const T=4;for(let E=0;E<=T;E++){const I=E/T,A=lt(i[0],d[0],I),C=lt(i[1],d[1],I),G=lt(w,x,I);Et(a,A,C,k,z,.09,.14,G-.3,G+v+.04)}const q=15;for(let E=0;E<q;E++){const I=.12+E/q*(v-.2),A=[i[0]+b*.055,i[1]+S*.055],C=[d[0]+b*.055,d[1]+S*.055];ae(p,A,C,.03,w+I,w+I+.09,x+I,x+I+.09)}}}function P3(e,o){const t=o(e.plaster),n=o(e.base.roof),s=o(e.base.terracotta),a=o(e.sandstone),c=o(e.concrete),h=o(e.base.ironBlack),u=o(e.base.steel),l=o(e.base.glass),p=o(e.base.timberDark),g=ec.buildings,f=v=>g.find(m=>m.id===v),r=Le.hotelWing.ring,i=zo(Le.hotelWing.top),d=Ho(r);Ao(t,n,r,d-.35,i,[],d);{const v=r[2],m=r[1],y=m[0]-v[0],M=m[1]-v[1],k=Math.hypot(y,M),z=y/k,b=M/k,S=-b,T=z;Et(s,(v[0]+m[0])*.5+S*.08,(v[1]+m[1])*.5+T*.08,z,b,k+.2,.24,i-.14,i+.08),Et(h,(v[0]+m[0])*.5+S*.05,(v[1]+m[1])*.5+T*.05,z,b,k+.12,.08,i-.18,i-.14);{const E=[v[0]+z*6+S*.14,v[1]+b*6+T*.14],I=[v[0]+z*27+S*.14,v[1]+b*27+T*.14],A=rt(E[0],E[1]),C=rt(I[0],I[1]);ae(a,E,I,.26,A-.3,A+.72,C-.3,C+.72,Math.min(A,C)),Ie(c,E,I,.32,A+.72,C+.72,.05)}const q=ua.features.find(E=>E.id==="picasso-stone-plinth");if(q){const[E,I]=q.points,A=rt(E[0],E[1]),C=rt(I[0],I[1]);ae(a,E,I,.24,A-.3,A+q.height,C-.3,C+q.height,Math.min(A,C)),Ie(c,E,I,.3,A+q.height,C+q.height,.05)}{const E=ua.ramp.ring,I=Ho(E),A=I+ua.ramp.rise,C=E[0],G=E[1],W=E[3],D=4;for(let F=0;F<D;F++){const B=F/D,U=(F+1)/D,tt=lt(I+.16,A,U),O=[lt(C[0],G[0],B),lt(C[1],G[1],B)],K=[lt(C[0],G[0],U),lt(C[1],G[1],U)],ct=[lt(W[0],E[2][0],U),lt(W[1],E[2][1],U)],yt=[lt(W[0],E[2][0],B),lt(W[1],E[2][1],B)];Ze(c,[m0(O[0],tt,O[1]),m0(yt[0],tt,yt[1]),m0(ct[0],tt,ct[1]),m0(K[0],tt,K[1])],0,I-.25)}const _=X0(C[0],I+.96,C[1]),j=X0(G[0],A+.96,G[1]);zt(h,_,j,.02,.02,8),zt(h,X0(C[0],I+.52,C[1]),X0(G[0],A+.52,G[1]),.014,.014,6);for(let F=0;F<=3;F++){const B=F/3,U=lt(C[0],G[0],B),tt=lt(C[1],G[1],B),O=lt(I,A,B);zt(h,X0(U,O-.1,tt),X0(U,O+.96,tt),.018,.018,6)}}for(const E of[9.5,13.5,17.5,21.5,25.5]){const I=v[0]+z*E,A=v[1]+b*E,C=i-1.18,G=1.24,W=1.18;Et(h,I+S*.025,A+T*.025,z,b,G,.05,C-W*.5,C+W*.5);for(let D=0;D<=4;D++){const _=lt(-G*.5,G*.5,D/4);Et(t,I+z*_+S*.055,A+b*_+T*.055,z,b,.075,.07,C-W*.5-.04,C+W*.5+.04);const j=lt(-W*.5,W*.5,D/4);Et(t,I+S*.055,A+T*.055,z,b,G+.08,.07,C+j-.038,C+j+.038)}}}const w=f("6465301UF1366N_part2");if(w){const v=w.ring,m=Ho(v),y=zo(3.15);Ao(t,t,v,m-.35,y,[],m);const M=ns(Yo(v),!0),[k,z]=on(M),b=M.map(([q,E])=>{const I=q-k,A=E-z,C=Math.hypot(I,A)||1;return[q+I/C*.34,E+A/C*.34]});Ao(t,c,b,y-.18,y+.06);const S=v[7],T=v[0];zt(u,X0(S[0],y+.95,S[1]),X0(T[0],y+.95,T[1]),.02,.02,6);for(let q=0;q<=5;q++){const E=q/5,I=lt(S[0],T[0],E),A=lt(S[1],T[1],E);zt(u,X0(I,y,A),X0(I,y+.95,A),.016,.016,6)}}const x=f("6465301UF1366N_part4");if(x){const v=x.ring,m=Ho(v),y=zo(12.8);Ao(t,c,v,m-.4,y,[],m);const M=ns(Yo(v),!0);for(let _=0;_<M.length;_++){const j=M[_],F=M[(_+1)%M.length];ae(t,j,F,.32,y-.05,y+.55),ae(h,j,F,.35,y+.51,y+.555),Ie(s,j,F,.4,y+.55,y+.55,.08)}const k=[-20.86,10.89],z=[11.55,48.76],b=z[0]-k[0],S=z[1]-k[1],T=Math.hypot(b,S),q=b/T,E=S/T,I=-E,A=q,C=[zo(4.1),zo(6.95),zo(9.8)],G=1.45,W=11,D=(T-2)/W;for(const _ of C){const j=(k[0]+z[0])*.5+I*(G*.5),F=(k[1]+z[1])*.5+A*(G*.5);Et(t,j,F,q,E,T-.4,G,_-.22,_),Et(h,(k[0]+z[0])*.5+I*(G-.06),(k[1]+z[1])*.5+A*(G-.06),q,E,T-.45,.09,_-.255,_-.22);const B=_+.08,U=_+1.02,tt=k[0]+q*.35+I*(G-.06),O=k[1]+E*.35+A*(G-.06),K=z[0]-q*.35+I*(G-.06),ct=z[1]-E*.35+A*(G-.06);zt(h,X0(tt,U,O),X0(K,U,ct),.024,.024,6),zt(h,X0(tt,B,O),X0(K,B,ct),.018,.018,6);const yt=Math.floor((T-.7)/.36);for(let dt=0;dt<=yt;dt++){const Zt=dt/yt,$t=lt(tt,K,Zt),E0=lt(O,ct,Zt),z0=dt%11===0?.022:.011;zt(h,X0($t,_,E0),X0($t,U,E0),z0,z0,4)}for(let dt=0;dt<=W;dt++){const Zt=1+dt*D,$t=k[0]+q*Zt+I*(G*.48),E0=k[1]+E*Zt+A*(G*.48);if(Et(t,$t,E0,q,E,.18,G*.92,_,_+2.65),dt<W){const z0=1+(dt+.5)*D,Lt=k[0]+q*z0,ft=k[1]+E*z0,jt=D*.68;Et(h,Lt+I*.025,ft+A*.025,q,E,jt+.06,.05,_+.01,_+2.26),Et(l,Lt+I*.052,ft+A*.052,q,E,jt-.02,.035,_+.04,_+2.21),Et(t,Lt+I*.09,ft+A*.09,q,E,jt+.24,.14,_+2.26,_+2.38);for(const Ht of[-1,1])Et(t,Lt+q*(Ht*(jt*.5+.065))+I*.085,ft+E*(Ht*(jt*.5+.065))+A*.085,q,E,.11,.13,_,_+2.28);Et(p,Lt+I*.072,ft+A*.072,q,E,jt+.06,.055,_+2.2,_+2.26),Et(p,Lt+I*.072,ft+A*.072,q,E,jt+.06,.055,_,_+.05);for(const Ht of[-.5,0,.5])Et(p,Lt+q*(Ht*jt)+I*.074,ft+E*(Ht*jt)+A*.074,q,E,.058,.055,_+.04,_+2.22)}}}Et(t,(k[0]+z[0])*.5+I*(G*.52),(k[1]+z[1])*.5+A*(G*.52),q,E,T-.2,G+.1,y-.24,y),Et(h,(k[0]+z[0])*.5+I*(G+.01),(k[1]+z[1])*.5+A*(G+.01),q,E,T-.24,.09,y-.275,y-.24)}}function A3(e,o){const t=o(e.plaster),n=o(e.base.terracotta),s=o(e.base.ironBlack),a=o(e.base.steel),c=o(e.base.painted),h=o(e.base.timberDark),u=o(e.base.awning);{const[l,p]=qs.tower.centre,g=qs.tower.turn*Math.PI/180,f=Math.cos(g),r=Math.sin(g),i=zo(qs.tower.top),d=rt(l,p),w=d-.35,x=2.7*.5,v=2.15*.5,m=(A,C,G)=>[l+A*f-C*r,G,p+A*r+C*f],y=[[-1,-1],[1,-1],[1,1],[-1,1]],M=y.map(([A,C])=>m(A*x,C*x,w)),k=y.map(([A,C])=>m(A*v,C*v,i));for(let A=0;A<4;A++){const C=(A+1)%4;t.quadUV(M[C],M[A],k[A],k[C],[0,w-d],[2.7,w-d],[2.42,i-d],[.28,i-d])}t.quad(k[0],k[3],k[2],k[1]),t.quad(M[0],M[1],M[2],M[3]),Et(s,l,p,f,r,2.22,2.22,i-.195,i-.16),Et(t,l,p,f,r,2.3,2.3,i-.16,i+.06);const z=i-1.56,b=i-.34,S=((z+b)*.5-w)/(i-w),T=lt(x,v,S),q=[{nx:r,nz:-f,tx:f,tz:r},{nx:f,nz:r,tx:-r,tz:f},{nx:-r,nz:f,tx:-f,tz:-r},{nx:-f,nz:-r,tx:r,tz:-f}];for(const A of q)for(const C of[-.36,0,.36]){const G=l+A.nx*(T+.012)+A.tx*C,W=p+A.nz*(T+.012)+A.tz*C;Et(s,G+A.nx*.008,W+A.nz*.008,A.tx,A.tz,.13,.036,z,b);for(const D of[-1,1])Et(t,G+A.tx*(D*.088)+A.nx*.032,W+A.tz*(D*.088)+A.nz*.032,A.tx,A.tz,.048,.075,z-.04,b+.04);Et(t,G+A.nx*.034,W+A.nz*.034,A.tx,A.tz,.224,.078,b,b+.05),Et(t,G+A.nx*.034,W+A.nz*.034,A.tx,A.tz,.224,.078,z-.05,z)}const E=i+2.85;Et(a,l,p,f,r,.24,.24,i+.04,i+.12),zt(a,X0(l,i+.06,p),X0(l,E,p),.032,.018,8);const I=(A,C,G,W,D)=>{const _=-G,j=C;zt(a,X0(l-C*W*.4,A,p-G*W*.4),X0(l+C*W*.6,A,p+G*W*.6),.014,.012,6);for(let F=0;F<D;F++){const B=F/(D-1),U=l+C*lt(-W*.38,W*.56,B),tt=p+G*lt(-W*.38,W*.56,B),O=lt(.44,.19,B);zt(a,X0(U-_*O,A,tt-j*O),X0(U+_*O,A,tt+j*O),.009,.009,5)}};I(i+1.88,f,r,1.35,6),I(i+2.58,-r,f,1.05,5)}{const l=o1.ninetyMiles,p=l.ring,g=zo(l.top),f=Ho(p);Ao(t,t,p,f-.35,g,[],f);const r=ns(Yo(p),!0);for(let A=0;A<r.length;A++){const C=r[A],G=r[(A+1)%r.length];Ie(t,C,G,.28,g,g,.08)}const i=p[0],d=p[1],w=d[0]-i[0],x=d[1]-i[1],v=Math.hypot(w,x),m=w/v,y=x/v,[M,k]=on(p);let z=x/v,b=-w/v;((i[0]+d[0])*.5-M)*z+((i[1]+d[1])*.5-k)*b<0&&(z=-z,b=-b);const S=o1.sign,T=i[0]+m*S.along,q=i[1]+y*S.along;So(e.base.painted,e.base.ironBlack,o,T,q,m,y,z,b,g-S.below-S.height*.5,S.width,S.height,.04);const E=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],I=[2.45,2.2,2];for(let A=0;A+1<E.length;A++){const C=E[A],G=E[A+1],W=rt(C[0],C[1]),D=rt(G[0],G[1]),_=I[A];ae(t,C,G,.26,W-.3,W+_,D-.3,D+_,Math.min(W,D)),Ie(t,C,G,.32,W+_,D+_,.07);const j=G[0]-C[0],F=G[1]-C[1],B=Math.hypot(j,F),U=j/B,tt=F/B,O=tt,K=-U,ct=(C[0]+G[0])*.5,yt=(C[1]+G[1])*.5,dt=(W+D)*.5;if(A===0){Et(s,ct+O*.13,yt+K*.13,U,tt,1.35,.05,dt,dt+2.05),Et(c,ct+O*.15,yt+K*.15,U,tt,1.25,.04,dt+.02,dt+2);const Zt=[ct-U*1.4+O*.14,yt-tt*1.4+K*.14],$t=[ct+U*1.4+O*.14,yt+tt*1.4+K*.14],E0=[$t[0]+O*.95,$t[1]+K*.95],z0=[Zt[0]+O*.95,Zt[1]+K*.95];Ze(u,[m0(Zt[0],dt+2.35,Zt[1]),m0($t[0],dt+2.35,$t[1]),m0(E0[0],dt+2,E0[1]),m0(z0[0],dt+2,z0[1])],.06)}else A===1&&(Et(s,ct+O*.13,yt+K*.13,U,tt,1.05,.05,dt,dt+1.9),Et(h,ct+O*.15,yt+K*.15,U,tt,.96,.04,dt+.02,dt+1.86))}}{const l=o1.gardenWall,p=l.points;for(let g=0;g+1<p.length;g++){const f=p[g],r=p[g+1],i=rt(f[0],f[1]),d=rt(r[0],r[1]);ae(t,f,r,l.thickness,i-.3,i+l.height,d-.3,d+l.height,Math.min(i,d)),Ie(t,f,r,l.thickness+.06,i+l.height,d+l.height,.07)}for(const g of[p[0],p[p.length-1]]){const f=rt(g[0],g[1]);Et(t,g[0],g[1],1,0,.34,.34,f-.3,f+l.height+.12,f),Et(n,g[0],g[1],1,0,.4,.4,f+l.height+.12,f+l.height+.18)}}}function I3(e,o){const t=o(e.plaster),n=o(e.base.terracotta),s=o(e.concrete),a=o(e.sandstone),c=o(e.base.ironGreen),h=o(e.base.ironBlack),u=o(e.base.painted);{const l=qs.eastTerrace,p=l.ring,g=[p[2],p[1],p[0]];for(let G=0;G+1<g.length;G++){const W=g[G],D=g[G+1],_=Math.hypot(D[0]-W[0],D[1]-W[1]),j=Math.max(1,Math.round(_/5));for(let F=0;F<j;F++){const B=[lt(W[0],D[0],F/j),lt(W[1],D[1],F/j)],U=[lt(W[0],D[0],(F+1)/j),lt(W[1],D[1],(F+1)/j)],tt=rt(B[0],B[1]),O=rt(U[0],U[1]);ae(t,B,U,l.wallThickness,tt-.3,tt+l.wallHeight,O-.3,O+l.wallHeight,Math.min(tt,O)),Ie(n,B,U,l.wallThickness+.08,tt+l.wallHeight,O+l.wallHeight,.07)}}const f=Ho(p);Ao(s,s,p,f-.3,f+.14);const r=ec.buildings.find(G=>G.id==="6465801UF1366N_part3"),i=p[3],d=p[4],x=(rt(i[0],i[1])+rt(d[0],d[1]))*.5+3.6;if(r){const G=Ho(r.ring);Ao(t,t,r.ring,G-.35,x,[],G)}const v=d[0]-i[0],m=d[1]-i[1],y=Math.hypot(v,m),M=v/y,k=m/y,z=-k,b=M,S=1.8,T=.2,q=[i[0]-M*.2,i[1]-k*.2],E=[d[0]+M*.2,d[1]+k*.2],I=[E[0]+z*S,E[1]+b*S],A=[q[0]+z*S,q[1]+b*S];Ze(t,[m0(q[0],x,q[1]),m0(A[0],x,A[1]),m0(I[0],x,I[1]),m0(E[0],x,E[1])],T);const C=x-T;for(let G=.9;G<=y-.5;G+=2.6){const W=[i[0]+M*G-z*.08,i[1]+k*G-b*.08],D=[i[0]+M*G+z*(S-.14),i[1]+k*G+b*(S-.14)];ae(t,W,D,.22,C-.34,C+.02,C-.22,C+.02)}}{const l=wc.points,p=1.95,g=wc.thickness;for(let f=0;f+1<l.length;f++){const r=l[f],i=l[f+1],d=i[0]-r[0],w=i[1]-r[1],x=Math.hypot(d,w),v=d/x,m=w/x,y=m,M=-v,k=Math.max(2,Math.round(x/4.4));for(let z=0;z<k;z++){const b=[lt(r[0],i[0],z/k),lt(r[1],i[1],z/k)],S=[lt(r[0],i[0],(z+1)/k),lt(r[1],i[1],(z+1)/k)],q=rt((b[0]+S[0])*.5,(b[1]+S[1])*.5)+p,E=Math.min(rt(b[0],b[1]),rt(S[0],S[1]));ae(t,b,S,g,E-.3,q,E-.3,q,E),Ie(t,b,S,g+.06,q,q,.07);const I=rt(b[0],b[1]);Et(t,b[0]+y*.1,b[1]+M*.1,v,m,.38,g+.22,I-.3,q+.08,I),Et(t,b[0]+y*.1,b[1]+M*.1,v,m,.44,g+.28,q+.08,q+.14)}if(f===l.length-2){const z=rt(i[0],i[1]);Et(t,i[0]+y*.08,i[1]+M*.08,v,m,.4,g+.2,z-.3,z+p+.1,z)}if(f===1){const z=[lt(r[0],i[0],.42),lt(r[1],i[1],.42)],b=rt(z[0],z[1])+.12,S=1.48,T=1.76;Et(h,z[0]+y*(g*.5+.01),z[1]+M*(g*.5+.01),v,m,S+.08,.04,b-.04,b+T+.04);for(const q of[-1,1]){Et(u,z[0]+v*(q*S*.25)+y*(g*.5+.025),z[1]+m*(q*S*.25)+M*(g*.5+.025),v,m,S*.47,.04,b,b+T);for(const E of[.35,1.4])Et(h,z[0]+v*(q*S*.4)+y*(g*.5+.05),z[1]+m*(q*S*.4)+M*(g*.5+.05),v,m,.22,.016,b+E,b+E+.035)}}}}{const l=[[25.6,97.35],[24.5,96.17],[18.5,99.6],[11.5,102]],p=.9,g=1.42;for(let f=0;f+1<l.length;f++){const r=l[f],i=l[f+1],d=rt(r[0],r[1]),w=rt(i[0],i[1]),x=Math.min(d,w);ae(a,r,i,.32,d-.35,d+p,w-.35,w+p,x),Ie(s,r,i,.38,d+p,w+p,.06);const v=Math.hypot(i[0]-r[0],i[1]-r[1]),m=d+p+.06+g,y=w+p+.06+g,M=d+p+.14,k=w+p+.14;zt(c,X0(r[0],m,r[1]),X0(i[0],y,i[1]),.022,.022,6),zt(c,X0(r[0],M,r[1]),X0(i[0],k,i[1]),.018,.018,6);const z=Math.max(1,Math.round(v/2.2));for(let S=0;S<=z;S++){const T=S/z,q=lt(r[0],i[0],T),E=lt(r[1],i[1],T),I=lt(d+p+.04,w+p+.04,T),A=lt(m+.04,y+.04,T);Et(c,q,E,1,0,.055,.055,I,A)}const b=Math.max(2,Math.floor(v/.15));for(let S=1;S<b;S++){const T=S/b,q=lt(r[0],i[0],T),E=lt(r[1],i[1],T),I=lt(M,k,T),A=lt(m,y,T);zt(c,X0(q,I,E),X0(q,A,E),.01,.01,4)}}}}function T3(e,o){const t=o(e.plaster),n=o(e.base.roof),s=o(e.base.terracotta),a=o(e.concrete),c=o(e.base.glass),h=o(e.base.timberDark),u=o(e.base.timber),l=o(e.azulejo),p=o(e.base.ironBlack),g=o(e.base.steel),f=ec.buildings;for(const r of f){if(!r.floors||r.floors<=0||!r.ring||r.ring.length<3||g3.has(r.id)||w3.has(r.id))continue;const i=Yo(r.ring);if(i.length<3||Math.abs(ko(i))<1)continue;const[d,w,x,v]=ic(i),[m,y]=on(i),M=m>=-118&&x>=-118,k=m>=-136&&y<=-25;if(!M&&!k||d>44||v<-85||w>106)continue;const z=Ho(i),b=rt(m,y),S=r.floors>=5,T=r.id==="6364501UF1366S_part5",q=r.id==="6365201UF1366N_part2",E=r.id==="6265501UF1366N_part4",I=r.id==="6265501UF1366N_part5",A=S?$e(r.floors,5,11)*3.05:E?3.45:r.floors===1?3.25:6.15,C=b+A,G=T||E||I;if(Ao(t,S?a:G?t:n,i,z-.45,C,r.holes??[],z),S){const W=ns(i,!0);for(let D=0;D<W.length;D++){const _=W[D],j=W[(D+1)%W.length];ae(t,_,j,.34,C-.05,C+.7),ae(p,_,j,.36,C+.66,C+.705),Ie(t,_,j,.4,C+.7,C+.7,.07);const F=j[0]-_[0],B=j[1]-_[1],U=Math.hypot(F,B);if(U<4)continue;const tt=F/U,O=B/U,K=B/U,ct=-F/U,yt=Math.min(r.floors,10);for(let dt=1;dt<yt;dt++){const Zt=b+dt*3.05;Et(t,(_[0]+j[0])*.5+K*.25,(_[1]+j[1])*.5+ct*.25,tt,O,U-.8,.5,Zt-.14,Zt+.08),Et(p,(_[0]+j[0])*.5+K*.44,(_[1]+j[1])*.5+ct*.44,tt,O,U-.85,.08,Zt-.175,Zt-.14);for(let $t=2;$t<U-1.8;$t+=3.8)Et(p,_[0]+tt*$t+K*.02,_[1]+O*$t+ct*.02,tt,O,2.2,.04,Zt+.12,Zt+2.18),Et(c,_[0]+tt*$t+K*.04,_[1]+O*$t+ct*.04,tt,O,2.06,.03,Zt+.16,Zt+2.14)}}}else{const W=ns(i,!0);if(G)for(let D=0;D<W.length;D++){const _=W[D],j=W[(D+1)%W.length];ae(t,_,j,.28,C-.05,C+.34),ae(p,_,j,.3,C+.31,C+.345),Ie(t,_,j,.34,C+.34,C+.34,.07)}else b3(n,s,i,C,r.holes??[]);for(let D=0;D<W.length;D++){if(T&&(D===4||D===8||D===19)||q&&(D===0||D===6)||E||I)continue;const _=W[D],j=W[(D+1)%W.length],F=j[0]-_[0],B=j[1]-_[1],U=Math.hypot(F,B);if(U<3.6)continue;const tt=(_[0]+j[0])*.5,O=(_[1]+j[1])*.5;if(tt<-122||tt>34||O<-75||O>92)continue;const K=F/U,ct=B/U,yt=B/U,dt=-F/U,Zt=rt(tt,O),$t=Math.min(3,Math.max(1,Math.floor((U-1.2)/3.4)));for(let E0=0;E0<$t;E0++){const z0=(E0+.5)/$t,Lt=lt(_[0],j[0],z0),ft=lt(_[1],j[1],z0),jt=rt(Lt,ft);$c(e,o,Lt,ft,K,ct,yt,dt,jt+1.05,1.05,1.2,!0),r.floors>=2&&$c(e,o,Lt,ft,K,ct,yt,dt,jt+3.95,1.05,1.2,!0)}U>5&&D===0&&So(e.base.timberDark,e.base.ceramicWhite,o,_[0]+K*.75,_[1]+ct*.75,K,ct,yt,dt,Zt+1.55,.24,.18,.025)}if(E){const D=W[0],_=W[1],j=_[0]-D[0],F=_[1]-D[1],B=Math.hypot(j,F)||1,U=j/B,tt=F/B,O=F/B,K=-j/B;{const ct=lt(D[0],_[0],.84),yt=lt(D[1],_[1],.84),dt=rt(ct,yt),Zt=1.02,$t=2.08;Et(p,ct+O*.02,yt+K*.02,U,tt,Zt+.08,.04,dt-.05,dt+$t+.04),Et(u,ct+O*.036,yt+K*.036,U,tt,Zt,.04,dt,dt+$t);for(const E0 of[-.46,0,.46])Et(h,ct+U*(E0*Zt)+O*.056,yt+tt*(E0*Zt)+K*.056,U,tt,.045,.018,dt+.02,dt+$t-.02);Et(g,ct-U*.36+O*.068,yt-tt*.36+K*.068,U,tt,.03,.035,dt+.98,dt+1.12),So(e.base.ironBlack,e.base.ceramicWhite,o,ct-U*.72,yt-tt*.72,U,tt,O,K,dt+1.56,.22,.16,.02),Et(p,ct-U*.72+O*.08,yt-tt*.72+K*.08,U,tt,.14,.14,dt+1.78,dt+2.04)}{const ct=lt(D[0],_[0],.48),yt=lt(D[1],_[1],.48);dn(e,o,ct,yt,U,tt,O,K,rt(ct,yt)+1.02,1.56,1.16,.16);const dt=lt(D[0],_[0],.16),Zt=lt(D[1],_[1],.16);dn(e,o,dt,Zt,U,tt,O,K,rt(dt,Zt)+1.04,.9,1.08,.24)}{const ct=lt(D[0],_[0],.52)-O*1.4,yt=lt(D[1],_[1],.52)-K*1.4,dt=2.45;Et(t,ct,yt,U,tt,3.6,3.2,C-.1,C+dt,b),Et(p,ct,yt,U,tt,3.66,3.26,C+dt-.035,C+dt),Et(t,ct,yt,U,tt,3.74,3.34,C+dt,C+dt+.07,b),dn(e,o,ct+O*1.6,yt+K*1.6,U,tt,O,K,C+.72,.78,1.02,.32)}if(W.length>=8){const ct=W[7],yt=W[0],dt=yt[0]-ct[0],Zt=yt[1]-ct[1],$t=Math.hypot(dt,Zt)||1,E0=dt/$t,z0=Zt/$t,Lt=Zt/$t,ft=-dt/$t,jt=(ct[0]+yt[0])*.5,Ht=(ct[1]+yt[1])*.5;dn(e,o,jt,Ht,E0,z0,Lt,ft,rt(jt,Ht)+1.05,1.15,1.12,.22)}}if(I)for(let D=0;D<W.length;D++){const _=W[D],j=W[(D+1)%W.length],F=j[0]-_[0],B=j[1]-_[1],U=Math.hypot(F,B);if(U<3)continue;const tt=F/U,O=B/U,K=B/U,ct=-F/U;if(K<.25&&ct>-.25)continue;const yt=(_[0]+j[0])*.5,dt=(_[1]+j[1])*.5,Zt=rt(yt,dt);dn(e,o,yt,dt,tt,O,K,ct,Zt+3.85,1.05,1.18,.24)}if(q){const D=zn.southGableWall,[_,j]=D.wallStart,[F,B]=D.wallEnd,U=F-_,tt=B-j,O=Math.hypot(U,tt)||1,K=U/O,ct=tt/O,yt=tt/O,dt=-U/O,Zt=o(e.base.ironBlack),$t=o(e.base.painted),E0=o(e.base.steel),z0=D.window,Lt=lt(_,F,z0.t),ft=lt(j,B,z0.t),jt=rt(Lt,ft),Ht=z0.width*.5,b0=jt+z0.sillHeight,c0=jt+z0.springHeight,G0=z0.archTopHeight-z0.springHeight,N0=10;for(let bt=0;bt<N0;bt++){const N=-Ht+z0.width*bt/N0,X=-Ht+z0.width*(bt+1)/N0,st=(N+X)*.5,ut=X-N+.004,St=st/Ht,vt=c0+G0*Math.sqrt(Math.max(0,1-St*St));Et(c,Lt+K*st+yt*.015,ft+ct*st+dt*.015,K,ct,ut,.03,b0+.01,vt);const Pt=Ht+.07,qt=st/Pt,Gt=c0+(G0+.08)*Math.sqrt(Math.max(0,1-qt*qt));Et(t,Lt+K*st+yt*.025,ft+ct*st+dt*.025,K,ct,ut+.012,.05,vt,Gt)}Et(t,Lt+yt*.045,ft+dt*.045,K,ct,z0.width+.14,.09,b0-.05,b0+.01);const e0=z0.grilleDepth,It=c0+.04;for(let bt=0;bt<z0.verticalBars;bt++){const N=lt(-Ht,Ht,bt/(z0.verticalBars-1)),X=Lt+K*N+yt*e0,st=ft+ct*N+dt*e0;zt(Zt,X0(X,b0+.01,st),X0(X,It,st),.01,.01,6)}for(let bt=0;bt<z0.horizontalBars;bt++){const N=lt(b0+.06,It-.06,bt/(z0.horizontalBars-1));zt(Zt,X0(Lt-K*(Ht+.015)+yt*e0,N,ft-ct*(Ht+.015)+dt*e0),X0(Lt+K*(Ht+.015)+yt*e0,N,ft+ct*(Ht+.015)+dt*e0),.011,.011,6)}for(const bt of[-1,1])for(const N of[b0+.12,It-.1]){const X=Lt+K*(bt*Ht),st=ft+ct*(bt*Ht);zt(Zt,X0(X,N,st),X0(X+yt*e0,N,st+dt*e0),.009,.009,5)}{const bt=lt(_,F,.91),N=lt(j,B,.91),X=rt(bt,N),st=X+.44,ut=X+1.04;Et($t,bt+yt*.011,N+dt*.011,K,ct,.44,.022,st-.01,ut+.01),Et(Zt,bt+yt*.014,N+dt*.014,K,ct,.38,.024,st+.025,ut-.025),Et($t,bt+yt*.018,N+dt*.018,K,ct,.35,.028,st+.038,ut-.038),Et(E0,bt-K*.12+yt*.033,N-ct*.12+dt*.033,K,ct,.03,.01,(st+ut)*.5-.028,(st+ut)*.5+.028)}{const bt=D.downpipe,N=lt(_,F,bt.t)+yt*bt.offsetFromWall,X=lt(j,B,bt.t)+dt*bt.offsetFromWall,st=rt(N,X);zt($t,X0(N,st+bt.bottomHeight,X),X0(N,st+bt.topHeight,X),bt.radius,bt.radius,10),zt($t,X0(N,st+bt.topHeight-.1,X),X0(N,st+bt.topHeight+.02,X),bt.radius*1.15,bt.radius*1.55,10);for(const ut of[.14,.52,.88]){const St=st+lt(bt.bottomHeight,bt.topHeight,ut);zt($t,X0(N,St-.015,X),X0(N,St+.015,X),bt.radius*1.18,bt.radius*1.18,10)}}}}}{const r=[-62.95,53.61],i=[-49.77,45.71],d=i[0]-r[0],w=i[1]-r[1],x=Math.hypot(d,w),v=d/x,m=w/x,y=m,M=-v,k=lt(r[0],i[0],.74),z=lt(r[1],i[1],.74),b=rt(k,z),S=2.6,T=.65,q=b+2.05,E=1;for(const A of[-1,1]){const C=k+v*(A*(E+.24))+y*(T*.5),G=z+m*(A*(E+.24))+M*(T*.5);Et(t,C,G,v,m,.48,T,b-.3,b+3.15,b)}const I=10;for(let A=0;A<I;A++){const C=lt(-E,E,A/I),G=lt(-E,E,(A+1)/I),W=(C+G)*.5,D=q+Math.sqrt(Math.max(0,E*E-W*W));Et(t,k+v*W+y*(T*.5),z+m*W+M*(T*.5),v,m,G-C+.02,T,D,b+3.15,b)}{const A=[k-v*(S*.58)-y*.05,z-m*(S*.58)-M*.05],C=[k+v*(S*.58)-y*.05,z+m*(S*.58)-M*.05],G=[C[0]+y*(T+.28),C[1]+M*(T+.28)],W=[A[0]+y*(T+.28),A[1]+M*(T+.28)];Ze(n,[m0(A[0],b+3.38,A[1]),m0(C[0],b+3.38,C[1]),m0(G[0],b+3.06,G[1]),m0(W[0],b+3.06,W[1])],.1)}Et(c,k+y*.06,z+M*.06,v,m,1.72,.05,b+.04,b+2.38),Et(h,k+y*.09,z+M*.09,v,m,.07,.06,b+.04,b+2.38),Et(h,k+y*.09,z+M*.09,v,m,1.8,.06,b+2.36,b+2.44);for(const A of[-1,1])Et(h,k+v*(A*.88)+y*.09,z+m*(A*.88)+M*.09,v,m,.07,.06,b+.04,b+2.38);So(e.base.timberDark,e.base.ceramicWhite,o,k+y*T,z+M*T,v,m,y,M,b+2.95,1.95,.32,.035)}{const r=Ls.frame.origin,i=Ls.frame.toward,d=Q0(r,[i[0]-r[0],i[1]-r[1]]),w=(S,T)=>Q(d,S,-T),x=d.ax,v=d.az,m=.62,y=1.05,M=Ls.wall.thickness,k=Ls.wall.pierWidth,z=(S,T)=>{const[q,E]=w(S,T),I=rt(q,E);Et(t,q,E,x,v,k,k,I-.28,I+y,I),Et(t,q,E,x,v,k+.06,k+.06,I+y,I+y+.05)},b=(S,T,q,E,I,A)=>{const C=w(S,T),G=w(q,E);if(Math.hypot(G[0]-C[0],G[1]-C[1])<.15)return;const W=rt(C[0],C[1]),D=rt(G[0],G[1]);ae(t,C,G,A,W-.28,W+I,D-.28,D+I,Math.min(W,D)),Ie(t,C,G,A+.05,W+I,D+I,.05)};for(const S of Ls.patios){const T=S.kind==="verge",q=T?Ls.wall.vergeHeight:m,E=T?Ls.wall.vergeThickness:M,I="gate"in S&&Array.isArray(S.gate)?S.gate:null;if(I){const[A,C]=I;A-S.s0>.35&&b(S.s0,S.oFront,A-k*.4,S.oFront,q,E),S.s1-C>.35&&b(C+k*.4,S.oFront,S.s1,S.oFront,q,E),z(A,S.oFront),z(C,S.oFront);const G=w(A+k*.45,S.oFront),W=w(C-k*.45,S.oFront),D=Math.min(rt(G[0],G[1]),rt(W[0],W[1]));if(Math.hypot(W[0]-G[0],W[1]-G[1])>.3){ae(h,G,W,.045,D+.22,D+.29),ae(h,G,W,.045,D+.78,D+.85);const j=7;for(let F=0;F<j;F++){const B=(F+.5)/j,U=lt(G[0],W[0],B),tt=lt(G[1],W[1],B);Et(u,U,tt,x,v,.065,.032,D+.06,D+.96)}}}else b(S.s0,S.oFront,S.s1,S.oFront,q,E);if(T||(z(S.s0,S.oFront),z(S.s1,S.oFront)),S.northWall&&b(S.s0,S.oFront,S.s0,S.oBack,m+.25,M),S.southWall&&b(S.s1,S.oFront,S.s1,S.oBack,m+.25,M),S.bench&&I){const A=I[0]>(S.s0+S.s1)*.5?S.s0+1.35:S.s1-1.35,[C,G]=w(A,S.oFront-.55),W=rt(C,G);Et(t,C,G,x,v,1.15,.42,W-.22,W+.46,W),Et(l,C,G,x,v,1.18,.44,W+.46,W+.5)}}}}function E3(e,o){M3(e,o),z3(e,o),S3(e,o),k3(e,o),P3(e,o),A3(e,o),I3(e,o),T3(e,o)}const Zr=()=>A0({key:"e1-clay",surface:gr+`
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
}`});function Ln(e,o,t,n,s){(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2])>=0?e.quad(o,t,n,s):e.quad(o,s,n,t)}function Kr(e,o,t,n,s,a,c,h,u){(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2])>=0?e.quadUV(o,t,n,s,a,c,h,u):e.quadUV(o,s,n,t,a,u,h,c)}function Qs(e,o,t,n,s,a,c,h,u,l){const p=Cn(o,t,s);p[0]*l[0]+p[1]*l[1]+p[2]*l[2]>=0?e.quadUV(o,t,n,s,a,c,h,u):e.quadUV(o,s,n,t,a,u,h,c)}function Pe(e,o,t,n){const[s,a,c,h]=o,l=(a[2]-s[2])*(h[0]-s[0])-(a[0]-s[0])*(h[2]-s[2])>=0?[s,a,c,h]:[s,h,c,a],p=Math.min(l[0][1],l[1][1],l[2][1],l[3][1]),g=n!==void 0?Math.min(n,p-.02):void 0;Ze(e,l,Math.max(.02,t),g)}function Jr(e,o,t,n,s,a,c){const h=(t[2]-o[2])*(n[0]-o[0])-(t[0]-o[0])*(n[2]-o[2]);if(Math.abs(h)<1e-8)return;const[u,l,p,g,f,r]=h>0?[o,t,n,s,a,c]:[o,n,t,s,c,a],i=Cn(u,l,p),d=e.vertex(u,i,g[0],g[1]),w=e.vertex(l,i,f[0],f[1]),x=e.vertex(p,i,r[0],r[1]);e.tri(d,w,x)}function I1(e,o,t,n){if(e.length<3)return[];const s=[],a=c=>n?c[o]>=t-1e-9:c[o]<=t+1e-9;for(let c=0;c<e.length;c++){const h=e[c],u=e[(c+e.length-1)%e.length],l=a(h),p=a(u);if(l!==p){const g=h[o]-u[o],f=Math.abs(g)>1e-12?(t-u[o])/g:0,r=o===0?1:0,i=[0,0];i[o]=t,i[r]=u[r]+f*(h[r]-u[r]),s.push(i)}l&&s.push(h)}return s}function Je(e,o,t,n,s=[],a=(c,h)=>[c,h]){const c=d=>d.length>1&&d[0][0]===d[d.length-1][0]&&d[0][1]===d[d.length-1][1]?d.slice(0,-1):[...d],h=c(o);if(h.length<3)return;const u=s.map(c).filter(d=>d.length>=3),l=[...h,...u.flat()],p=p1.triangulateShape(h.map(([d,w])=>new qe(d,w)),u.map(d=>d.map(([w,x])=>new qe(w,x)))),[g,f]=ic(h),r=Math.floor(g/t)*t,i=Math.floor(f/t)*t;for(const[d,w,x]of p){const v=[l[d],l[w],l[x]],m=Math.min(v[0][0],v[1][0],v[2][0]),y=Math.max(v[0][0],v[1][0],v[2][0]),M=Math.min(v[0][1],v[1][1],v[2][1]),k=Math.max(v[0][1],v[1][1],v[2][1]),z=Math.floor((m-r)/t),b=Math.floor((y-r)/t),S=Math.floor((M-i)/t),T=Math.floor((k-i)/t);for(let q=z;q<=b;q++){const E=r+q*t,I=E+t;let A=I1(v,0,E,!0);if(A=I1(A,0,I,!1),!(A.length<3))for(let C=S;C<=T;C++){const G=i+C*t,W=G+t;let D=I1(A,1,G,!0);if(D=I1(D,1,W,!1),D.length<3)continue;const _=[D[0][0],n(D[0][0],D[0][1]),D[0][1]],j=a(D[0][0],D[0][1]);for(let F=1;F+1<D.length;F++){const B=D[F],U=D[F+1],tt=[B[0],n(B[0],B[1]),B[1]],O=[U[0],n(U[0],U[1]),U[1]];Jr(e,_,tt,O,j,a(B[0],B[1]),a(U[0],U[1]))}}}}}function _e(e,o,t,n,s,a,c,h,u,l){const p=Math.max(1,Math.ceil(Math.abs(n-t)/c)),g=Math.max(1,Math.ceil(Math.abs(a-s)/h));for(let f=0;f<p;f++){const r=lt(t,n,f/p),i=lt(t,n,(f+1)/p);for(let d=0;d<g;d++){const w=lt(s,a,d/g),x=lt(s,a,(d+1)/g),[v,m]=Q(o,r,w),[y,M]=Q(o,r,x),[k,z]=Q(o,i,x),[b,S]=Q(o,i,w),T=[v,u(v,m),m],q=[y,u(y,M),M],E=[k,u(k,z),z],I=[b,u(b,S),S],A=l?l(r,w,v,m):[r,w],C=l?l(r,x,y,M):[r,x],G=l?l(i,x,k,z):[i,x],W=l?l(i,w,b,S):[i,w];Kr(e,T,q,E,I,A,C,G,W)}}}function u1(e,o,t=!1){const n=[],s=t?e.length:e.length-1;let a=0;for(let c=0;c<s;c++){const h=e[c],u=e[(c+1)%e.length],l=Math.hypot(u[0]-h[0],u[1]-h[1]);if(l<1e-5)continue;const p=Math.max(1,Math.ceil(l/o));for(let g=0;g<p;g++){const f=g/p;n.push({p:[lt(h[0],u[0],f),lt(h[1],u[1],f)],s:a+l*f})}a+=l}return!t&&e.length>0&&n.push({p:e[e.length-1],s:a}),n}function da(e,o){const t=e.length,n=[];for(let s=0;s<t;s++){const a=e[o?(s-1+t)%t:Math.max(0,s-1)],c=e[s],h=e[o?(s+1)%t:Math.min(t-1,s+1)];let u=c[0]-a[0],l=c[1]-a[1];const p=Math.hypot(u,l);p>1e-6&&(u/=p,l/=p);let g=h[0]-c[0],f=h[1]-c[1];const r=Math.hypot(g,f);r>1e-6&&(g/=r,f/=r);let i=p>1e-6&&r>1e-6?u+g:r>1e-6?g:u,d=p>1e-6&&r>1e-6?l+f:r>1e-6?f:l;const w=Math.hypot(i,d)||1;i/=w,d/=w;const x=-d,v=i;let m=1;if(p>1e-6&&r>1e-6){const y=-l,M=u,k=x*y+v*M;m=k>.35?$e(1/k,1,1.4):1.4}n.push({nx:x,nz:v,scale:m})}return n}function Oc(e,o,t,n,s,a,c,h=0,u){const l=u1(o,s,!1);if(l.length<2)return;const p=da(l.map(r=>r.p),!1),g=[];for(let r=0;r<=a;r++)g.push(lt(-t,n,r/a));const f=l.map((r,i)=>{const d=p[i];return g.map(w=>{const x=r.p[0]+d.nx*w*d.scale,v=r.p[1]+d.nz*w*d.scale;return[x,c(x,v),v]})});for(let r=0;r+1<f.length;r++){const i=l[r].s,d=l[r+1].s;for(let w=0;w<a;w++){const x=g[w],v=g[w+1];Kr(e,f[r][w],f[r][w+1],f[r+1][w+1],f[r+1][w],[i,x],[i,v],[d,v],[d,x])}if(h>0){const w=u??e,x=f[r][0],v=f[r+1][0],m=p[r],y=[-m.nx,0,-m.nz];Qs(w,[x[0],x[1]-h,x[2]],[v[0],v[1]-h,v[2]],v,x,[i,0],[d,0],[d,h],[i,h],y);const M=f[r][a],k=f[r+1][a],z=[m.nx,0,m.nz];Qs(w,[M[0],M[1]-h,M[2]],[k[0],k[1]-h,k[2]],k,M,[i,0],[d,0],[d,h],[i,h],z)}}}function Qr(e,o){const t=o.length;if(t<3)return;const n=o.map(({left:s,right:a,base:c,top:h})=>{const u=Math.max(h,c+.04);return[[s[0],c,s[1]],[s[0],u,s[1]],[a[0],u,a[1]],[a[0],c,a[1]]]});for(let s=0;s<t;s++){const a=n[s],c=n[(s+1)%t];for(let h=0;h<4;h++){const u=(h+1)%4;e.quad(a[h],a[u],c[u],c[h])}}}function Fo(e,o,t,n,s,a,c,h=.85){const u=u1(o,h,c);if(u.length<(c?3:2))return;const l=u.map(r=>r.p),p=da(l,c),g=t*.5,f=l.map((r,i)=>{const d=p[i],w=d.nx*g*d.scale,x=d.nz*g*d.scale,v=[r[0]-w,r[1]-x],m=[r[0]+w,r[1]+x],y=a(v[0],v[1]),M=a(m[0],m[1]),k=Math.min(y,M)-s,z=Math.max(Math.max(y,M)+n,k+.04);return{left:v,right:m,base:k,top:z}});c?Qr(e,f):Gn(e,f)}function Yc(e,o,t,n,s,a){for(let c=0;c<a;c++){const h=c/a*Math.PI*2,u=(c+1)/a*Math.PI*2,l=Math.cos(h),p=Math.sin(h),g=Math.cos(u),f=Math.sin(u);for(let r=0;r+1<s.length;r++){const[i,d]=s[r],[w,x]=s[r+1];if(Math.hypot(w-i,x-d)<1e-5)continue;const v=[o+i*l,t+d,n+i*p],m=[o+w*l,t+x,n+w*p],y=[o+w*g,t+x,n+w*f],M=[o+i*g,t+d,n+i*f];if(i<1e-5&&w>1e-5){const k=Cn(v,y,m),z=e.vertex(v,k,0,d),b=e.vertex(y,k,u*w,x),S=e.vertex(m,k,h*w,x);e.tri(z,b,S)}else if(w<1e-5&&i>1e-5){const k=Cn(v,m,M),z=e.vertex(v,k,h*i,d),b=e.vertex(m,k,0,x),S=e.vertex(M,k,u*i,d);e.tri(z,b,S)}else e.quadUV(v,m,y,M,[h*i,d],[h*w,x],[u*w,x],[u*i,d])}}}function Xc(e,o,t,n,s,a){const c=[0,1,0],h=e.vertex([o,t,n],c,o,n),u=e.vertexCount;for(let l=0;l<a;l++){const p=l/a*Math.PI*2,g=o+Math.cos(p)*s,f=n+Math.sin(p)*s;e.vertex([g,t,f],c,g,f)}for(let l=0;l<a;l++){const p=(l+1)%a;e.tri(h,u+p,u+l)}}function Qe(e){const o=vi.surfaces.find(t=>t.id===e);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+e);return o.outline}function Ea(e,o){const t=ko(e)<0,n=da(e,!0),s=t?-1:1;return e.map((a,c)=>[a[0]+n[c].nx*o*s*n[c].scale,a[1]+n[c].nz*o*s*n[c].scale])}function Jo(e,o,t,n,s){const a=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(a.length<3)return;const c=ko(a)<0,h=u1(a,t,!0),u=h.length;for(let l=0;l<u;l++){const p=h[l].p,g=h[(l+1)%u].p,f=g[0]-p[0],r=g[1]-p[1],i=Math.hypot(f,r);if(i<1e-5)continue;const d=c?1:-1,w=[-r/i*d,0,f/i*d],x=n(p[0],p[1]),v=n(g[0],g[1]),m=h[l].s,y=l+1<u?h[l+1].s:m+i;Qs(e,[p[0],x-s,p[1]],[g[0],v-s,g[1]],[g[0],v,g[1]],[p[0],x,p[1]],[m,0],[y,0],[y,s],[m,s],w)}}function C3(e,o,t){if(je(e,o,t))return 0;let n=1/0;const s=t.length;for(let a=0;a<s;a++){const c=t[a],h=t[(a+1)%s];n=Math.min(n,rc(e,o,c[0],c[1],h[0],h[1]))}return n}function q3(e){const[o,t]=ds(e,0),n=Ws.cx,s=Ws.cz;for(let a=0;a+1<_s.length;a++){const[c,h]=_s[a],[u,l]=_s[a+1],p=u-c,g=l-h,f=n*g-s*p;if(Math.abs(f)<1e-9)continue;const r=((c-o)*g-(h-t)*p)/f,i=((c-o)*s-(h-t)*n)/f;if(i>=-1e-4&&i<=1+1e-4)return r}return 8}function D3(e,o,t){const n=Zr(),s=f1.every(([a,c])=>Number.isFinite(a)&&Number.isFinite(c))?f1:ls.centreRowPalms.items.map(a=>a.at);{const a=o(n),c=o(e.base.junctionStone),h=o(e.base.ironBlack),u=o(e.concrete),l=o(e.base.lawn),p=m=>m<=134.58?-.95:m<=135.8?lt(-.95,-2.18,cs(134.58,135.8,m)):m<=140.1?-2.18:lt(-2.18,-2.02,cs(140.1,140.5,m)),g=m=>m<=134?.95:m<=135.8?lt(.95,2.02,cs(134,135.8,m)):m<=140.1?2.02:lt(2.02,1.9,cs(140.1,140.5,m)),f=m=>lt(0,.006,cs(123,124.2,m)),r=(m,y,M=0)=>{const[k,z]=be(m,y);return[k,rt(k,z)+M,z]},i=[],d=(m,y,M)=>{const k=Math.max(1,Math.ceil((y-m)/M));for(let z=0;z<k;z++)i.push(lt(m,y,z/k))};d(123,134,.5),d(134,134.58,.3),d(134.58,135.8,.3),d(135.8,140.1,.45),d(140.1,140.5,.25),i.push(140.5);for(let m=0;m+1<i.length;m++){const y=i[m],M=i[m+1],k=p(y),z=g(y),b=p(M),S=g(M),T=f(y),q=f(M),E=[k,k*.5,0,z*.5,z],I=[b,b*.5,0,S*.5,S];for(let D=0;D<4;D++)Ln(a,r(y,E[D],T),r(y,E[D+1],T),r(M,I[D+1],q),r(M,I[D],q));const A=r(y,k,T),C=r(M,b,q),G=r(y,z,T),W=r(M,S,q);a.quad([C[0],C[1]-.45,C[2]],[A[0],A[1]-.45,A[2]],A,C),a.quad([G[0],G[1]-.45,G[2]],[W[0],W[1]-.45,W[2]],W,G)}{const y=f(140.5),M=r(140.5,p(140.5),y),k=r(140.5,g(140.5),y);a.quad([k[0],k[1]-.45,k[2]],[M[0],M[1]-.45,M[2]],M,k)}const w=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-7.2,o1:-.75,segs:8}];for(const m of w)for(let y=0;y<m.segs;y++){const M=lt(m.o0,m.o1,y/m.segs),k=lt(m.o0,m.o1,(y+1)/m.segs);Pe(c,[r(m.s0,M,.011),r(m.s0,k,.011),r(m.s1,k,.011),r(m.s1,M,.011)],.04)}const x=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const m of x){const y=m.ls*.5,M=m.lo*.5;Pe(h,[r(m.s-y,m.o-M,.012),r(m.s-y,m.o+M,.012),r(m.s+y,m.o+M,.012),r(m.s+y,m.o-M,.012)],.03);const k=y-.035,z=M-.035,b=m.kind==="concrete"?u:h,S=m.kind==="concrete"?.015:.014;Pe(b,[r(m.s-k,m.o-z,S),r(m.s-k,m.o+z,S),r(m.s+k,m.o+z,S),r(m.s+k,m.o-z,S)],.025)}const v=(m,y,M,k,z,b)=>{for(let S=0;S<z;S++){const T=lt(m,y,S/z),q=lt(m,y,(S+1)/z);for(let E=0;E<b;E++){const I=lt(M,k,E/b),A=lt(M,k,(E+1)/b);Ln(l,r(T,I,.004),r(T,A,.004),r(q,A,.004),r(q,I,.004))}}};v(123,125.95,-4.85,-.95,4,4),v(125.95,134.58,-11.45,-.95,10,10)}{const a=o(n),c=o(e.base.painted),h=o(e.base.junctionStone),u=o(e.base.lawn),l=o(e.plaster);Oc(a,_s,.95,.95,1,2,(v,m)=>rt(v,m)+.003,.45,l);for(const v of Oi.flights){const m=v.foot,y=v.toward,M=Q0(m,[y[0]-m[0],y[1]-m[1]]),k=v.id==="picasso-path-cervantes-steps",z=k?-.65:0,b=k?[-.55,.45,1.45]:v.risers,[S,T]=Q(M,z,0),[q,E]=Q(M,v.end,0),I=rt(S,T),A=rt(q,E),C=Math.max(.05,A-I),G=Math.min(I,A)-.25,W=-.95,D=v.across[1],_=(O,K,ct)=>{const[yt,dt]=Q(M,O,K);return[yt,ct,dt]};if(b[0]>z+.02){const O=I+.006;Pe(a,[_(z,W,O),_(z,D,O),_(b[0],D,O),_(b[0],W,O)],.032,O-.032),Pe(c,[_(z,W,O-.032),_(z,D,O-.032),_(b[0],D,O-.032),_(b[0],W,O-.032)],.1,G)}b.forEach((O,K)=>{const ct=K+1<b.length?b[K+1]:v.end,[yt,dt]=Q(M,ct,(W+D)*.5),Zt=I+C*(K+1)/b.length+.008,$t=K+1===b.length?A+.008:Math.max(Zt,rt(yt,dt)+.008),E0=$t-.032;Pe(c,[_(O,W,E0),_(O,D,E0),_(ct,D,E0),_(ct,W,E0)],.1,G);const z0=Math.min(O+.085,ct);Pe(h,[_(O,W,$t),_(O,D,$t),_(z0,D,$t),_(z0,W,$t)],.032,E0),ct>z0+.005&&Pe(a,[_(z0,W,$t),_(z0,D,$t),_(ct,D,$t),_(ct,W,$t)],.032,E0)});const j=D,F=.95,B=8,U=Math.max(.1,v.end-z),tt=O=>{const K=$e((O-z)/U,0,1),[ct,yt]=Q(M,O,(j+F)*.5),dt=lt(I,A,K);return K<=.001||K>=.999?dt+.006:Math.max(dt,rt(ct,yt))+.008};for(let O=0;O<B;O++){const K=lt(z,v.end,O/B),ct=lt(z,v.end,(O+1)/B),yt=tt(K),dt=tt(ct);Pe(a,[_(K,j,yt),_(K,F,yt),_(ct,F,dt),_(ct,j,dt)],.038),Pe(c,[_(K,j,yt-.038),_(K,F,yt-.038),_(ct,F,dt-.038),_(ct,j,dt-.038)],.1,G);for(const[Zt,$t]of[[-1.03,-.95],[.95,1.03]])Pe(l,[_(K,Zt,yt+.03),_(K,$t,yt+.03),_(ct,$t,dt+.03),_(ct,Zt,dt+.03)],.12,G)}}const{offset:p,thickness:g,coping:f,below:r}=e1.wall,i=e1.lawnBelowPath;for(const[v,m]of e1.spans){const y=Math.max(2,Math.ceil((m-v)/1)),M=Array.from({length:y+1},(k,z)=>{const b=lt(v,m,z/y),S=q3(b),T=ds(b,S),q=ds(b,p),E=ds(b,p+g),I=ds(b,Math.max(p+g+.3,S-.95)),A=rt(T[0],T[1])-i,C=rt(q[0],q[1]),G=Math.min(C,A)-r,W=Math.max(A,C+.08)+f;return{outer:q,inner:E,edge:I,lawnY:A,footY:G,wallTopY:W}});Gn(l,M.map(k=>({left:k.outer,right:k.inner,base:k.footY,top:k.wallTopY})));for(let k=0;k+1<M.length;k++){const z=M[k],b=M[k+1],S=[(z.inner[0]+z.edge[0])*.5,(z.inner[1]+z.edge[1])*.5],T=[(b.inner[0]+b.edge[0])*.5,(b.inner[1]+b.edge[1])*.5];Ln(u,[z.inner[0],z.lawnY,z.inner[1]],[S[0],z.lawnY,S[1]],[T[0],b.lawnY,T[1]],[b.inner[0],b.lawnY,b.inner[1]]),Ln(u,[S[0],z.lawnY,S[1]],[z.edge[0],z.lawnY,z.edge[1]],[b.edge[0],b.lawnY,b.edge[1]],[T[0],b.lawnY,T[1]])}for(const k of[M[0],M[M.length-1]]){const z=u1([k.inner,k.edge],1,!1).map(S=>S.p),b=da(z,!1);Gn(l,z.map((S,T)=>{const q=b[T].nx*.09,E=b[T].nz*.09,I=Math.min(rt(S[0],S[1]),k.lawnY)-r;return{left:[S[0]-q,S[1]-E],right:[S[0]+q,S[1]+E],base:I,top:Math.max(k.lawnY+f,I+.08)}}))}}const d=Qe("picasso-west-lawn-strip");Je(u,d,1.5,(v,m)=>rt(v,m)+.04),Fo(l,d,.12,.06,.45,rt,!0,1);const w=Qe("picasso-west-brick-path"),x=o(e.base.terracotta);Je(x,w,1.5,(v,m)=>rt(v,m)+.012),Jo(x,w,1.5,(v,m)=>rt(v,m)+.012,.45)}{const a=o(e.asphalt),c=o(e.asphaltStripe),h=o(e.disabledBlue),u=o(e.concrete),l=o(e.plaster),p=o(e.base.soil),g=o(e.base.lawn),f=o(e.base.terracotta);Je(a,kn,2,(q,E)=>rt(q,E)),Jo(a,kn,2,(q,E)=>rt(q,E),.45),Je(a,Pn,2,(q,E)=>rt(q,E)-.002),Jo(a,Pn,2,(q,E)=>rt(q,E)-.002,.45);const r=(q,E)=>rt(q,E)+.016,i=.11;for(const[q,E]of[[2,74],[79,97.5]]){_e(c,Ws,q,E,2.95-i*.5,2.95+i*.5,1.2,.2,r);const I=Math.round((E-q)/2.5);for(let A=0;A<=I;A++){const C=A===I?E:q+A*2.5;_e(c,Ws,C-i*.5,C+i*.5,2.95-4.8,2.95,.2,1.2,r)}}const[d,w]=lo.centreRow.points,x=Math.hypot(w[0]-d[0],w[1]-d[1]),v=Q0(d,[w[0]-d[0],w[1]-d[1]]),m=s.map(([q,E])=>v0(v,q,E)[0]),y=(q,E)=>m.some(I=>Math.abs(q-I)<E),M=Math.ceil(x/1);for(let q=0;q<M;q++){const E=lt(0,x,q/M),I=lt(0,x,(q+1)/M);y((E+I)*.5,.65)||_e(c,v,E,I,-.06,.06,1,.2,r)}const k=Math.floor(x/2.5);for(let q=0;q<=k;q++){const E=Math.min(x,q*2.5);y(E,.85)||(_e(c,v,E-i*.5,E+i*.5,-4.8,0,.2,1.2,r),_e(c,v,E-i*.5,E+i*.5,0,4.8,.2,1.2,r))}const[z,b]=lo.southRow.points,S=Q0(z,[b[0]-z[0],b[1]-z[1]]),T=[0,3.2,6.4,8.9,11.4,14];_e(c,S,0,14,2.2-i*.5,2.2+i*.5,1,.2,r);for(const q of T)_e(c,S,q-i*.5,q+i*.5,-2.5,2.2,.2,1.2,r);for(const[q,E]of[[0,3.2],[3.2,6.4]]){const I=(q+E)*.5,A=-.25,C=.68;_e(h,S,I-C,I+C,A-C,A+C,C,C,r);const G=(D,_)=>rt(D,_)+.02,W=.09;_e(c,S,I-C-W,I+C+W,A-C-W,A-C,C,.1,G),_e(c,S,I-C-W,I+C+W,A+C,A+C+W,C,.1,G),_e(c,S,I-C-W,I-C,A-C,A+C,.1,C,G),_e(c,S,I+C,I+C+W,A-C,A+C,.1,C,G),_e(c,S,I-.14,I-.06,A-.34,A+.12,.1,.25,G),_e(c,S,I-.14,I+.26,A+.04,A+.12,.25,.1,G),_e(c,S,I+.18,I+.26,A+.04,A+.32,.1,.2,G),_e(c,S,I-.3,I+.04,A+.22,A+.3,.2,.1,G),_e(c,S,I-.3,I-.22,A-.02,A+.3,.1,.2,G)}{const C=B=>-.32*Math.sin($e((B-1.5)/7,0,1)*Math.PI),G=B=>{const[U,tt]=Q(S,B,1.95),O=rt(U,tt)+.008,K=2.38+C(B),ct=Math.max(K+.92,3.28),[yt,dt]=Q(S,B,K),[Zt,$t]=Q(S,B,ct),E0=Math.max(rt(yt,dt)+.28,rt(Zt,$t)+.16);return{yFoot:O,yTop:E0}},W=G(2.452),D=G(3.948),_=Math.min(W.yFoot,D.yFoot)-.14,j=(B,U,tt,O)=>{const[K,ct]=Q(S,B,U);return[K,lt(O.yFoot,O.yTop,tt),ct]},F=4;for(let B=0;B<F;B++){const U=B/F,tt=(B+1)/F,O=lt(1.95,3.25,U),K=lt(1.95,3.25,tt);Pe(u,[j(2.452,O,U,W),j(2.452,K,tt,W),j(3.948,K,tt,D),j(3.948,O,U,D)],.14,_)}}{const[q,E]=Le.binYard.front,I=Q0(q,[E[0]-q[0],E[1]-q[1]]);_e(c,I,5.2,7.3,-2.35,-2.25,1,.1,r),_e(c,I,7.25,7.35,-2.75,-1.9,.1,.5,r)}{const E=zr,A=E-.24,[C,G]=O1,W=Array.from({length:36},(F,B)=>{const U=B/36*Math.PI*2,tt=Math.cos(U),O=Math.sin(U),K=[C+tt*E,G+O*E],ct=[C+tt*A,G+O*A],yt=rt(K[0],K[1]),dt=rt(ct[0],ct[1]);return{left:K,right:ct,base:Math.min(yt,dt)-.12,top:Math.max(yt,dt)+.18}});Qr(l,W);const D=3,_=(F,B)=>{const U=B/36*Math.PI*2,tt=C+Math.cos(U)*F,O=G+Math.sin(U)*F;return[tt,rt(tt,O)+.14,O]},j=[C,rt(C,G)+.14,G];for(let F=0;F<36;F++){const B=(F+1)%36,U=(A+.02)/D,tt=_(U,F),O=_(U,B);Jr(p,j,O,tt,[C,G],[O[0],O[2]],[tt[0],tt[2]]);for(let K=1;K<D;K++){const ct=(A+.02)*K/D,yt=(A+.02)*(K+1)/D;Ln(p,_(ct,F),_(yt,F),_(yt,B),_(ct,B))}}}for(const[q,E]of s){const I={ox:q,oz:E,ax:v.ax,az:v.az,cx:v.cx,cz:v.cz},A=.44,C=[Q(I,-A,-A),Q(I,A,-A),Q(I,A,A),Q(I,-A,A)];Fo(l,C,.12,.16,.1,rt,!0,.5);const G=.4,W=rt(q,E)+.13,D=(_,j)=>{const[F,B]=Q(I,_,j);return[F,W,B]};Pe(p,[D(-G,-G),D(-G,G),D(G,G),D(G,-G)],.14)}{const q=Qe("picasso-gatehouse-island"),E=Qe("picasso-gatehouse-lawn");Je(f,q,1.5,(A,C)=>rt(A,C)+.15),Fo(l,q,.18,.165,.12,rt,!0,.8),Je(g,E,1.2,(A,C)=>rt(A,C)+.195),Fo(l,E,.14,.215,.08,rt,!0,.8);const I=Qe("picasso-entry-planter");Je(p,I,1,(A,C)=>rt(A,C)+.22),Fo(l,I,.18,.25,.12,rt,!0,.7)}}{const a=o(e.azulejo),c=o(e.base.terracotta),h=o(e.plaster),u=o(e.base.soil),l=o(e.gravel),p=o(e.base.coping),g=o(e.base.poolTile),[f,r]=lo.southRow.points,i=Q0(f,[r[0]-f[0],r[1]-f[1]]),d=[-i.cx,0,-i.cz],w=-1.2,x=2.45,v=3.95,m=13.4,y=C=>{const G=$e((C-1.5)/7,0,1);return-.32*Math.sin(G*Math.PI)},M=C=>{const G=2.38+y(C),W=G+.44,D=Math.max(W+.48,3.28),[_,j]=Q(i,C,G),[F,B]=Q(i,C,W),[U,tt]=Q(i,C,D),O=rt(_,j),K=Math.max(O+.28,rt(U,tt)+.16),ct=(O+K)*.5;return{c1:G,c2:W,c3:D,x1:_,z1:j,x2:F,z2:B,x3:U,z3:tt,y0:O,y1:ct,y2:K}},k=[[w,x,8],[v,m,20]];for(const[C,G,W]of k){for(let D=0;D<W;D++){const _=lt(C,G,D/W),j=lt(C,G,(D+1)/W),F=M(_),B=M(j);Qs(a,[F.x1,F.y0-.02,F.z1],[B.x1,B.y0-.02,B.z1],[B.x1,B.y1-.025,B.z1],[F.x1,F.y1-.025,F.z1],[_,0],[j,0],[j,.154],[_,.154],d);const[U,tt]=Q(i,_,F.c1-.02),[O,K]=Q(i,j,B.c1-.02);Pe(c,[[U,F.y1,tt],[F.x2,F.y1,F.z2],[B.x2,B.y1,B.z2],[O,B.y1,K]],.032),Qs(a,[F.x2,F.y1,F.z2],[B.x2,B.y1,B.z2],[B.x2,B.y2-.025,B.z2],[F.x2,F.y2-.025,F.z2],[_,0],[j,0],[j,.154],[_,.154],d);const[ct,yt]=Q(i,_,F.c2-.02),[dt,Zt]=Q(i,j,B.c2-.02);Pe(c,[[ct,F.y2,yt],[F.x3,F.y2,F.z3],[B.x3,B.y2,B.z3],[dt,B.y2,Zt]],.035)}for(const[D,_]of[[C,C+.06],[G-.06,G]]){const j=M(D),F=M(_),B=Math.min(j.y0,F.y0)-.14,U=(tt,O,K)=>{const[ct,yt]=Q(i,tt,O);return[ct,K,yt]};Pe(h,[U(D,j.c1+.004,j.y1-.025),U(D,j.c2+.004,j.y1-.025),U(_,F.c2+.004,F.y1-.025),U(_,F.c1+.004,F.y1-.025)],.12,B),Pe(h,[U(D,j.c2+.004,j.y2-.025),U(D,j.c3,j.y2-.025),U(_,F.c3,F.y2-.025),U(_,F.c2+.004,F.y2-.025)],.14,B)}}const z=uo.parterre.corners,b=Qe("picasso-formal-garden-courtyard"),[S]=v0(i,Qo[0][0],Qo[0][1]),[T]=v0(i,Qo[1][0],Qo[1][1]),q=[Q(i,S,3.25),Q(i,T,3.25),b[1],b[0],b[10],b[9],Qo[3],Qo[4]],E=(C,G)=>{const[W,D]=v0(i,C,G),_=rt(C,G);if(W>=w-.5&&W<=m+.5&&D<5.65){const j=M($e(W,w,m)),F=Math.max(.02,j.y2-rt(j.x3,j.z3));return _+lt(F,.02,cs(3.25,5.65,D))}return _+.02};Je(c,q,1.8,E),Jo(c,q,1.8,E,.45),Je(c,b,1.8,(C,G)=>rt(C,G)+.02,[z]),Jo(c,b,1.8,(C,G)=>rt(C,G)+.02,.45);const I=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Fo(h,I,.2,.24,.12,rt,!0,.7),Je(u,Ea(I,.08),1,(C,G)=>rt(C,G)+.18);const A=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Fo(h,A,.2,.24,.12,rt,!0,.7),Je(u,Ea(A,.08),1,(C,G)=>rt(C,G)+.18),Fo(h,z,uo.parterre.kerb.width,uo.parterre.kerb.height,.14,rt,!0,.9),Je(l,Ea(z,uo.parterre.kerb.width*.45),1.5,(C,G)=>rt(C,G)+.04);{const{centre:C,outerRadius:G,rimHeight:W,tierHeight:D}=uo.parterre.fountain,[_,j]=C,F=rt(_,j)+.04,B=G-.2,U=[[G+.04,-.1],[G,W-.06],[G+.05,W-.05],[G+.05,W],[B-.02,W],[B-.02,W-.06],[B,W-.06],[B,.08]];Yc(p,_,F,j,U,32),Xc(g,_,F+W-.08,j,B-.01,32),Yc(p,_,F,j,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,D],[0,D]],24),Xc(g,_,F+.92,j,.56,24)}}{const a=o(e.asphalt),c=o(e.concrete),h=o(e.laneConcrete),u=o(e.base.junctionStone),l=o(e.base.ironBlack),p=o(e.base.terracotta),g=[H1[0],...U1];Oc(a,g,3.2,3.2,1.5,4,rt,.45),_e(a,fs,0,24,-12,-3,2,2.25,(v,m)=>rt(v,m)-.005,(v,m,y,M)=>[y,M]);const f=Qe("picasso-hotel-apron");Je(a,f,2,(v,m)=>rt(v,m)-.004),Jo(a,f,2,(v,m)=>rt(v,m)-.004,.45);const r=Qe("picasso-beach-road-forecourt");Je(a,r,2,(v,m)=>rt(v,m)-.004),Jo(a,r,2,(v,m)=>rt(v,m)-.004,.45);const i=Qe("picasso-service-pavement");Je(c,i,1.2,(v,m)=>rt(v,m)+.12),Jo(c,i,1.2,(v,m)=>rt(v,m)+.12,.48);const d=[i[0],i[14],i[13],i[12]];Fo(u,d,.14,.125,.45,rt,!1,.8);{const v=(m,y,M)=>{const[k,z]=He(m,y);return[k,rt(k,z)+M,z]};Pe(c,[v(24.2,-1.5,.12),v(24.2,3.6,.12),v(27,3.8,.02),v(27,-1.2,.02)],.48),Fo(u,[He(24.2,3.6),He(27,3.8)],.14,.08,.45,rt,!1,.8)}{const v=Le.binStoreDetails.street.ramp,m=.13,y=m+v.width,M=4,k=(z,b,S)=>{const[T,q]=He(z,b);return[T,rt(T,q)+S,q]};for(let z=0;z<M;z++){const b=lt(v.to,v.from,z/M),S=lt(v.to,v.from,(z+1)/M),T=lt(.01,v.rise,z/M),q=lt(.01,v.rise,(z+1)/M);Pe(c,[k(b,y,T),k(b,m,T),k(S,m,q),k(S,y,q)],.14)}Pe(c,[k(0,y,v.rise),k(0,m,v.rise),k(1.55,m,v.rise),k(1.55,y,v.rise)],.14)}const w=Qe("picasso-beach-lane-concrete");Je(c,w,1.6,(v,m)=>rt(v,m)-.008),Jo(c,w,1.6,(v,m)=>rt(v,m)-.008,.45),_e(h,gn,0,vn,-1.7,1.7,1,.85,(v,m)=>rt(v,m)+.004,(v,m)=>[v,-m]);{const v=vn-.8,m=Math.ceil(v/1),y=(M,k,z)=>{const[b,S]=gs(M,k);return[b,rt(b,S)+z,S]};for(let M=0;M<m;M++){const k=lt(0,v,M/m),z=lt(0,v,(M+1)/m);Pe(c,[y(k,-1.65,.12),y(k,-2.95,.12),y(z,-2.95,.12),y(z,-1.65,.12)],.48)}Fo(u,[gs(0,-1.65),gs(v,-1.65)],.14,.125,.45,rt,!1,1)}const x=(v,m,y,M,k)=>{const z=y*.5,b=M*.5,S=m-z,T=m+z,q=v-b,E=v+b,I=(G,W,D)=>{const[_,j]=gs(G,W);return[_,rt(_,j)+D,j]},A=.04;Pe(l,[I(q,T,.012),I(q,S,.012),I(q+A,S,.012),I(q+A,T,.012)],.04),Pe(l,[I(E-A,T,.012),I(E-A,S,.012),I(E,S,.012),I(E,T,.012)],.04),Pe(l,[I(q,S+A,.012),I(q,S,.012),I(E,S,.012),I(E,S+A,.012)],.04),Pe(l,[I(q,T,.012),I(q,T-A,.012),I(E,T-A,.012),I(E,T,.012)],.04);const C=.018;for(let G=0;G<k;G++){const W=lt(S+A+.04,T-A-.04,(G+.5)/k);Pe(l,[I(q+A,W+C,.016),I(q+A,W-C,.016),I(E-A,W-C,.016),I(E-A,W+C,.016)],.035)}};x(16,0,3.3,.38,16);{const[v,m]=qs.mouth.grate.centre,[y,M]=v0(gn,v,m);x(y,-M,qs.mouth.grate.length,qs.mouth.grate.width,20)}_e(p,gn,34.5,vn,-5.5,6.5,.65,1.5,(v,m)=>rt(v,m)-.002,(v,m,y,M)=>[y,M]),_e(p,gn,vn,40,-5.5,6.5,1,1.5,(v,m)=>rt(v,m)+.004,(v,m,y,M)=>[y,M]),Jo(p,[gs(34.5,5.5),gs(34.5,-6.5),gs(40,-6.5),gs(40,5.5)],1.5,(v,m)=>rt(v,m)-.002,.45)}{const a=o(t),c=[H1[0],...U1],h=[be(123,0),be(140.5,0)],u=Qe("picasso-service-pavement"),l=[kn,Pn,Qo,Qe("picasso-formal-garden-courtyard"),u,Qe("picasso-hotel-apron"),Qe("picasso-beach-road-forecourt"),Qe("picasso-beach-lane-concrete"),Qe("picasso-west-lawn-strip"),Qe("picasso-west-brick-path")],p=(y,M)=>{let k=Math.min(Math.max(0,Do(y,M,c)-3.2),Math.max(0,Do(y,M,_s)-1),Math.max(0,Do(y,M,h1)-3),Math.max(0,Do(y,M,h)-2.2));if(k>0){for(const T of l)if(k=Math.min(k,C3(y,M,T)),k===0)break}const z=cs(-112,-118,y)*cs(-32,-38,M),b=lt(.1,.12,z),S=k<=4?.35:lt(.35,b,cs(4,8,k));return rt(y,M)-S},g=be(123,-6),f=be(123,3),r=Math.max(-75,be(123,0)[0]+18),i=[g,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,to.z0],[to.x1,to.z0],[to.x1,to.z1],[-84,to.z1],[-84,34],f];Je(a,i,2,p,[u]);const d=(y,M,k)=>{const z=u1(y,M,!1),b=(S,T,q,E,I,A,C,G,W)=>{const D=Math.max(I,C),_=Math.max(A,G),j=Math.min(I,C)-.04,F=Math.min(A,G)-.04,U=I+A>=C+G?W:[-W[0],0,-W[2]];Qs(a,[S[0],j,S[1]],[T[0],F,T[1]],[T[0],_,T[1]],[S[0],D,S[1]],[q,j],[E,F],[E,_],[q,D],U)};for(let S=0;S+1<z.length;S++){const T=z[S].p,q=z[S+1].p,E=z[S].s,I=z[S+1].s,A=q[0]-T[0],C=q[1]-T[1],G=Math.hypot(A,C);if(G<1e-5)continue;const W=[-C/G,0,A/G],D=p(T[0],T[1]),_=p(q[0],q[1]),j=k(T[0],T[1]),F=k(q[0],q[1]),B=D-j,U=_-F;if(B*U<-1e-6){const tt=-B/(U-B),O=[lt(T[0],q[0],tt),lt(T[1],q[1],tt)],K=lt(E,I,tt),ct=lt(D,_,tt);b(T,O,E,K,D,ct,j,ct,W),b(O,q,K,I,ct,_,ct,F,W)}else b(T,q,E,I,D,_,j,F,W)}};d([[-145,-35],[-118,-35],g],1,()=>0),d([f,[-84,34],[-84,to.z1],[r,to.z1]],1,()=>0);const w=-.27-.014,x=[-6,-5,-4,-3,-2,-1,0,1,2,3],v=x.map(y=>be(123,y)),m=y=>y<=-5?lt(0,w,$e(y+6,0,1)):y>=2?lt(w,0,$e(y-2,0,1)):w;for(let y=0;y+1<x.length;y++){const M=x[y],k=x[y+1],z=v[y],b=v[y+1],S=b[0]-z[0],T=b[1]-z[1],q=Math.hypot(S,T);if(q<1e-5)continue;const E=[-T/q,0,S/q],I=p(z[0],z[1]),A=p(b[0],b[1]),C=m(M),G=m(k),W=I-C,D=A-G,_=(j,F,B,U,tt,O,K,ct)=>{const yt=Math.max(tt,K),dt=Math.max(O,ct),Zt=Math.min(tt,K)-.04,$t=Math.min(O,ct)-.04,E0=tt+O>=K+ct?E:[-E[0],0,-E[2]];Qs(a,[j[0],Zt,j[1]],[F[0],$t,F[1]],[F[0],dt,F[1]],[j[0],yt,j[1]],[B,Zt],[U,$t],[U,dt],[B,yt],E0)};if(W*D<-1e-6){const j=-W/(D-W),F=[lt(z[0],b[0],j),lt(z[1],b[1],j)],B=lt(M,k,j),U=lt(I,A,j);_(z,F,M,B,I,U,C,U),_(F,b,B,k,U,A,U,G)}else _(z,b,M,k,I,A,C,G)}}}const Ue=`
vec3 x3Bounce(vec3 albedo, vec3 wn, float strength) {
  float up = clamp(wn.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 skyCol = mix(vec3(0.085, 0.115, 0.165), vec3(0.145, 0.115, 0.085), uSkyWarm);
  vec3 gndCol = mix(vec3(0.105, 0.092, 0.075), vec3(0.155, 0.110, 0.068), uSkyWarm);
  float sunScale = clamp(uSunDir.y * 1.35 + 0.35, 0.45, 1.15);
  return albedo * mix(gndCol, skyCol, up) * (strength * sunScale);
}
`;function _3(e){const o=A0({key:"x3-asphalt",surface:Ue+`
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
}`}),t=A0({key:"x3-stripe",surface:Ue+`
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
}`}),n=A0({key:"x3-blue-paint",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.12, 0.30, 0.54), vec3(0.20, 0.44, 0.72), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.55);
  s.rough = 0.80;
  s.height = 0.0012 * grit;
  return s;
}`}),s=A0({key:"x3-concrete",surface:Ue+`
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
}`}),a=A0({key:"x3-lane-concrete",surface:Ue+`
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
}`}),c=A0({key:"x3-azulejo",surface:Ue+`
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
}`}),h=A0({key:"x3-gravel",surface:Ue+`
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
}`}),u=A0({key:"x3-bin-dado",surface:Ue+`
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
}`}),l=A0({key:"x3-plaster",surface:Ue+`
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
}`}),p=A0({key:"x3-sandstone",surface:Ue+`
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
}`}),g=A0({key:"x3-red-stripe",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float band = step(0.5, fract(uv.x * 1.4 + uv.y * 1.4));
  s.albedo = mix(vec3(0.76, 0.09, 0.06), vec3(0.90, 0.89, 0.86), band);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.34;
  s.clear = 0.28;
  return s;
}`}),f=A0({key:"x3-blue-bollard",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float y = fract(uv.y * 2.2);
  float whiteBand = step(0.45, y) * step(y, 0.76);
  s.albedo = mix(vec3(0.05, 0.32, 0.68), vec3(0.88, 0.89, 0.90), whiteBand);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.36;
  s.clear = 0.28;
  return s;
}`}),r=A0({key:"x3-car-paint",surface:Ue+`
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
}`}),i=A0({key:"x3-car-glass",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.05, 0.08, 0.11);
  s.emissive = x3Bounce(vec3(0.24, 0.32, 0.42), wn, 0.45);
  s.rough = 0.07;
  s.metal = 0.15;
  s.clear = 0.92;
  s.ccRough = 0.04;
  return s;
}`}),d=A0({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),w=A0({key:"x3-yellow-bin",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.50;
  return s;
}`}),x=A0({key:"x3-green-igloo",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.60);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),v=A0({key:"x3-grey-bin",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.28, 0.30, 0.32) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.60);
  s.rough = 0.60;
  return s;
}`}),m=A0({key:"x3-maroon-metal",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.30, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.60);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),y=A0({key:"x3-foliage",params:{side:_o},translucency:!0,surface:Ue+`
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
}`});return{base:e,asphalt:o,asphaltStripe:t,disabledBlue:n,concrete:s,laneConcrete:a,azulejo:c,gravel:h,binDado:u,plaster:l,sandstone:p,redStripe:g,blueBollard:f,carPaint:r,carGlass:i,tyre:d,yellowBin:w,greenIgloo:x,greyBin:v,maroonMetal:m,leaf:y}}const at=(e,o,t)=>new ot(e,o,t);function G3(e,o,t){let n=t[0],s=1/0;for(let a=0;a+1<t.length;a++){const[c,h]=t[a],[u,l]=t[a+1],p=u-c,g=l-h,f=p*p+g*g,r=f>1e-9?Math.max(0,Math.min(1,((e-c)*p+(o-h)*g)/f)):0,i=c+p*r,d=h+g*r,w=(e-i)*(e-i)+(o-d)*(o-d);w<s&&(s=w,n=[i,d])}return n}function Zc(e,o){const[t,n]=G3(e,o,_s);return rt(t,n)-.03}function ce(e,o,t,n,s,a,c,h,u,l,p){const g=-s,f=n,r=(i,d,w)=>[o+n*i+g*w,d,t+s*i+f*w];e.quad(r(a,l,u),r(c,l,u),r(c,p,u),r(a,p,u)),e.quad(r(c,l,h),r(a,l,h),r(a,p,h),r(c,p,h)),e.quad(r(c,l,u),r(c,l,h),r(c,p,h),r(c,p,u)),e.quad(r(a,l,h),r(a,l,u),r(a,p,u),r(a,p,h)),e.quad(r(a,p,u),r(c,p,u),r(c,p,h),r(a,p,h)),e.quad(r(a,l,h),r(c,l,h),r(c,l,u),r(a,l,u))}function ao(e,o,t){const[n,s,a,c]=o,[h,u,l,p]=t;e.quad(c,a,l,p),e.quad(s,n,h,u),e.quad(a,s,u,l),e.quad(n,c,p,h),e.quad(p,l,u,h),e.quad(n,s,a,c)}function w1(e,o,t,n,s,a,c,h){const u=new ot(-Math.sin(t),0,Math.cos(t)).multiplyScalar(s*.5),l=o.clone().add(new ot(Math.cos(t)*n,a-c,Math.sin(t)*n)),p=o.clone().lerp(l,.48);p.y+=c*.28,e.seed=h,e.quad(we(o),we(p.clone().add(u)),we(l),we(p.sub(u)))}function oo(e,o,t,n,s,a,c,h){const u=t.clone().normalize(),l=Math.abs(u.y)>.92?at(1,0,0):at(0,1,0),p=u.clone().cross(l).normalize(),g=p.clone().cross(u).normalize(),f=Math.cos(a),r=Math.sin(a),i=p.clone().multiplyScalar(f).addScaledVector(g,r).multiplyScalar(s*.5),d=g.clone().multiplyScalar(f).addScaledVector(p,-r),w=o.clone().addScaledVector(u,n),x=o.clone().addScaledVector(u,n*.48).addScaledVector(d,c);e.seed=h,e.quad(we(o),we(x.clone().add(i)),we(w),we(x.clone().sub(i)))}function Q1(e,o,t,n,s,a,c,h,u,l,p){const g=n.clone().addScaledVector(s,a);zt(e,n,g,.011,.004,4);for(let f=0;f<u;f++){const r=.25+.75*f/Math.max(1,u-1),i=n.clone().lerp(g,r),d=f*2.39996+t()*.55,w=c*P(t,.78,1.22),x=h*P(t,.8,1.2),v=w*P(t,.22,.65),m=w*P(t,.16,.44);w1(o,i,d,w,x,v,m,P(t,l,p))}}function rs(e,o,t,n,s,a,c,h=18,u){const l=u??rt(s,a),p=n()*Math.PI*2,g=P(n,.18,.52),f=11;let r=at(s,l-.18,a);for(let w=1;w<=f;w++){const x=w/f,v=Math.sin(x*Math.PI*.78)*g,m=at(s+Math.cos(p)*v,l-.18+(c+.18)*x,a+Math.sin(p)*v),y=lt(.29,.145,(w-1)/f)*(w===1?1.12:1),M=lt(.29,.145,x)*(1+.05*(w%2*2-1));zt(e,r,m,y,M,7),r=m}const i=r.clone().add(at(0,.34,0));zt(e,r.clone().add(at(0,-.18,0)),i,.21,.16,7);for(let w=0;w<6;w++){const x=w/6*Math.PI*2+n()*.3,v=r.clone().add(at(Math.cos(x)*.14,-.08,Math.sin(x)*.14)),m=r.clone().add(at(Math.cos(x)*.44,-.68-n()*.28,Math.sin(x)*.44));zt(e,v,m,.036,.012,4)}const d=r.clone().add(at(0,.18,0));for(let w=0;w<h;w++){const x=w<5?0:w<12?1:2,v=w*2.39996+n()*.28,m=Math.cos(v),y=Math.sin(v),M=-y,k=m,z=(x===0?1.85:x===1?2.55:2.35)*P(n,.88,1.14),b=x===0?1.35:x===1?.72:.12,S=x===0?-.15:x===1?-.85:-1.55,T=5;let q=d.clone();for(let E=1;E<=T;E++){const I=E/T,A=Math.sin(I*Math.PI*.85)*b+I*I*S,C=d.clone().add(at(m*z*I,A,y*z*I));zt(o,q,C,lt(.028,.008,(E-1)/T),lt(.028,.005,I),4);const G=E===1?1:2;for(let W=0;W<G;W++){const D=(W+.5)/G,_=(E-1+D)/T;if(_<.16)continue;const j=q.clone().lerp(C,D),F=Math.sin(Math.min(1,(_-.12)/.88)*Math.PI),B=(.36+.44*F)*P(n,.88,1.12),U=.055+.03*F,tt=P(n,.55,.88);for(const O of[-1,1]){const K=at(M*O*.76+m*.48,.24-.55*_,k*O*.76+y*.48).normalize(),ct=j.clone().addScaledVector(K,B*.52);ct.y+=.05;const yt=j.clone().addScaledVector(K,B);yt.y-=B*.36;const dt=at(m*U*.5,.02,y*U*.5);t.seed=tt,t.quad(we(j),we(ct.clone().add(dt)),we(yt),we(ct.clone().sub(dt)))}}q=C}}}function T1(e,o,t,n,s,a,c,h=0){const u=rt(s,a)+h,l=1.05*c,p=at(s,u-.16-h,a),g=at(s+P(n,-.06,.06),u+l,a+P(n,-.06,.06));zt(e,p,g,.19*c,.15*c,7);const f=13;for(let r=0;r<f;r++){const i=r*2.39996+n()*.25,d=r<4?.88:r<9?.52:.16,w=(.72+n()*.28)*c,x=Math.cos(i),v=Math.sin(i),m=g.clone().add(at(x*w*Math.cos(d),Math.sin(d)*w,v*w*Math.cos(d)));zt(o,g,m,.022*c,.014*c,4);const y=(.62+n()*.16)*c;for(let M=-3;M<=3;M++){const k=i+M*.26,z=y*(1-Math.abs(M)*.07),b=(.24-Math.abs(M)*.04)*c,S=(.28+Math.abs(M)*.05)*c;w1(t,m,k,z,.095*c,b,S,P(n,.42,.78))}}}function R3(e,o,t,n,s,a,c=.16){const h=rt(n,s),u=h+c,l=at(n,u+.68,s);zt(e,at(n,h-.15,s),l,.19,.135,8);const p=at(n,u+a,s);zt(o,l.clone().add(at(0,-.06,0)),p,.115,.062,6);for(let g=0;g<18;g++){const f=g*2.39996+P(t,-.18,.18),r=g/18,i=at(n+Math.cos(f)*.05,u+.56+r*.55,s+Math.sin(f)*.05),d=.28+P(t,.14,.62),w=n+Math.cos(f)*d,x=s+Math.sin(f)*d,v=at(w,i.y+P(t,.16,.34),x),m=u+a*P(t,.62,.98),y=at(w+Math.cos(f)*.05,m,x+Math.sin(f)*.05);if(zt(o,i,v,.088,.072,6),zt(o,v,y,.074,.042,6),g%2===0){const M=v.clone().lerp(y,.38),k=M.x+Math.cos(f+.35)*.22,z=M.z+Math.sin(f+.35)*.22,b=at(k,M.y+.16,z),S=at(k,m-P(t,.12,.36),z);zt(o,M,b,.058,.048,6),zt(o,b,S,.05,.03,6)}}}function E1(e,o,t,n,s,a,c=0){const h=rt(n,s),u=at(n,h+c+.42*a,s);zt(e,at(n,h-.14,s),u,.085*a,.065*a,6);for(let l=0;l<20;l++){const p=l/20,g=l*2.39996+t()*.2,f=(.58+.26*(1-Math.abs(p-.5)))*a,r=(.58*p-.06)*a,i=.07*a,d=u.clone().add(at(0,(p-.5)*.14*a,0));w1(o,d,g,f,.075*a,r,i,P(t,.32,.65))}}function Ca(e,o,t,n,s,a,c=0){const h=rt(n,s)+c,u=at(n,h-.14,s),l=13;for(let p=0;p<l;p++){const g=p/l*Math.PI*2+P(t,-.18,.18),f=P(t,.25,.78)*a,r=P(t,.85,1.48)*a,i=at(n+Math.cos(g)*f,h+r,s+Math.sin(g)*f);zt(e,u,i,.022*a,.012*a,4),w1(o,i,g,.56*a*P(t,.85,1.15),.22*a*P(t,.85,1.15),.22*a,.34*a,P(t,.42,.72))}}function jn(e,o,t,n,s,a,c,h,u=0,l=.14,p=.38,g=rt){const f=h?s.length:s.length-1,r=a*.76,i=c*.9;for(let d=0;d<f;d++){const w=s[d],x=s[(d+1)%s.length],v=x[0]-w[0],m=x[1]-w[1],y=Math.hypot(v,m);if(y<.05)continue;const M=v/y,z=-(m/y),b=M,S=Math.max(1,Math.ceil(y/1.2));for(let E=0;E<S;E++){const I=E/S,A=(E+1)/S,C=w[0]+v*I,G=w[1]+m*I,W=w[0]+v*A,D=w[1]+m*A,_=g(C,G),j=g(W,D),F=r*.5,B=[[C-z*F,_-.12,G-b*F],[W-z*F,j-.12,D-b*F],[W+z*F,j-.12,D+b*F],[C+z*F,_-.12,G+b*F]],U=[[C-z*F*.94,_+u+i,G-b*F*.94],[W-z*F*.94,j+u+i,D-b*F*.94],[W+z*F*.94,j+u+i,D+b*F*.94],[C+z*F*.94,_+u+i,G+b*F*.94]];ao(e,B,U)}const q=Math.max(1,Math.round(y/.42));for(let E=0;E<q;E++){const I=(E+.5)/q,A=w[0]+v*I+(n()-.5)*.06,C=w[1]+m*I+(n()-.5)*.06,G=g(A,C),W=G+u,D=at(A,G-.12,C),_=at(A,W+c*P(n,.78,.88),C);zt(o,D,_,.018,.008,4),Q1(o,t,n,_.clone(),at((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,l,p);for(const j of[-1,1]){const F=W+c*P(n,.36,.72),B=at(A,F,C),U=at(z*j,P(n,.08,.45),b*j).normalize();Q1(o,t,n,B,U,a*.44,.21,.11,4,l,p)}}}}function Kc(e,o,t,n,s,a,c,h,u=36,l=0,p=.14,g=.4){const r=c*.84*.5,i=h*.94,d=Math.min(.11,i*.18),w=Math.min(.085,r*.24),x=[],v=[],m=[];for(let I=0;I<u;I++){const A=I/u*Math.PI*2,C=Math.cos(A),G=Math.sin(A);x.push(C),v.push(G),m.push(rt(n+C*a,s+G*a))}const y=(I,A,C)=>[n+x[I]*A,C,s+v[I]*A],M=a+r,k=a+r*.98,z=a+r-w,b=Math.max(.2,a-r),S=Math.max(.2,a-r*.98),T=Math.max(.2,a-r+w);for(let I=0;I<u;I++){const A=(I+1)%u,C=m[I]-.12,G=m[A]-.12,W=m[I]+l+i,D=m[A]+l+i,_=W-d,j=D-d;e.quad(y(A,M,G),y(I,M,C),y(I,k,_),y(A,k,j)),e.quad(y(A,k,j),y(I,k,_),y(I,z,W),y(A,z,D)),e.quad(y(I,b,C),y(A,b,G),y(A,S,j),y(I,S,_)),e.quad(y(I,S,_),y(A,S,j),y(A,T,D),y(I,T,W)),e.quad(y(I,T,W),y(A,T,D),y(A,z,D),y(I,z,W)),e.quad(y(A,b,G),y(I,b,C),y(I,M,C),y(A,M,G))}const q=2*Math.PI*a,E=Math.max(u*2,Math.round(q/.21));for(let I=0;I<E;I++){const A=(I+P(t,-.25,.25))/E*Math.PI*2,C=Math.cos(A),G=Math.sin(A),W=-G,D=C,_=rt(n+C*a,s+G*a)+l;for(let j=0;j<3;j++){const F=(j+.5+P(t,-.18,.18))/3,B=_+h*(.14+.78*F),U=a+r*(j===2?.88:.96),tt=at(n+C*U,B,s+G*U);for(let O=0;O<2;O++){const K=P(t,-.85,.85),ct=at(C*P(t,.45,.95)+W*K,P(t,-.25,.65),G*P(t,.45,.95)+D*K);oo(o,tt,ct,P(t,.16,.24),P(t,.11,.16),P(t,-1.1,1.1),P(t,.015,.035),P(t,p,g))}}for(let j=0;j<2;j++){const F=_+h*(.34+.42*j+P(t,-.06,.06)),B=Math.max(.2,a-r*.94),U=at(n+C*B,F,s+G*B),tt=P(t,-.75,.75),O=at(-C*P(t,.45,.9)+W*tt,P(t,-.15,.55),-G*P(t,.45,.9)+D*tt);oo(o,U,O,P(t,.16,.23),P(t,.11,.16),P(t,-1,1),.025,P(t,p,g))}for(const j of[-r*.62,0,r*.62]){const F=a+j+P(t,-.05,.05),B=at(n+C*F,_+h*P(t,.88,.96),s+G*F),U=at(C*P(t,-.65,.65)+W*P(t,-.75,.75),P(t,.28,.78),G*P(t,-.65,.65)+D*P(t,-.75,.75));oo(o,B,U,P(t,.17,.25),P(t,.12,.17),P(t,-1.2,1.2),.025,P(t,p,g))}}}function xs(e,o,t,n,s,a,c,h,u,l=.24,p=5,g){const f=g??rt(n,s),r=a*P(t,.34,.42),i=at(n,f-.18,s),d=at(n+P(t,-.14,.14),f+r*.55,s+P(t,-.14,.14)),w=at(n+P(t,-.22,.22),f+r,s+P(t,-.22,.22));zt(e,i,d,l*1.15,l*.92,8),zt(e,d,w,l*.92,l*.74,8);for(let x=0;x<p;x++){const v=x/p*Math.PI*2+P(t,-.35,.35),m=c*P(t,.35,.56),y=(a-r)*P(t,.44,.65),M=w.clone().add(at(Math.cos(v)*m,y,Math.sin(v)*m));zt(e,w,M,l*.52,l*.32,7);for(let k=0;k<3;k++){const z=v+(k-1)*.65+P(t,-.22,.22),b=c*P(t,.32,.55),S=(a-r)*P(t,.18,.46),T=M.clone().add(at(Math.cos(z)*b,S,Math.sin(z)*b));zt(e,M,T,l*.28,l*.11,5);for(let q=0;q<4;q++){const E=z+(q-1.5)*.85+t()*.3,I=at(Math.cos(E),P(t,-.15,.58),Math.sin(E)).normalize(),A=M.clone().lerp(T,.55+.45*(q/3));Q1(e,o,t,A,I,P(t,.65,1.15),P(t,.42,.68),P(t,.24,.38),7,h,u)}}}}function W3(e,o,t,n,s,a,c,h=.34){const u=rt(n,s),l=a*P(t,.33,.39),p=at(n,u-.22,s),g=at(n+P(t,-.12,.12),u+l*.54,s+P(t,-.12,.12)),f=at(n+P(t,-.18,.18),u+l,s+P(t,-.18,.18));zt(e,p,g,h*1.18,h*.94,8),zt(e,g,f,h*.94,h*.78,8);const r=(w,x,v)=>{for(let m=0;m<v;m++){const y=m*2.39996+t()*.65,M=P(t,-.45,.72),k=x*P(t,.08,.68),z=Math.cos(M),b=at(Math.cos(y)*z,Math.sin(M),Math.sin(y)*z),S=w.clone().addScaledVector(b,k),T=b.clone().add(at(P(t,-.35,.35),P(t,-.25,.42),P(t,-.35,.35))),q=P(t,.45,.75),E=q*P(t,.68,.86);oo(o,S,T,q,E,P(t,-1.25,1.25),q*P(t,.08,.18),P(t,1.55,1.98))}},i=7;for(let w=0;w<i;w++){const x=w/i*Math.PI*2+P(t,-.24,.24),v=w%3===0,m=c*P(t,v?.3:.42,v?.5:.64),y=(a-l)*P(t,v?.48:.28,v?.68:.52),M=f.clone().add(at(Math.cos(x)*m,y,Math.sin(x)*m));zt(e,f,M,h*.54,h*.32,7);for(let k=0;k<4;k++){const z=x+(k-1.5)*.54+P(t,-.18,.18),b=c*P(t,.32,.56),S=(a-l)*P(t,v?.16:.04,v?.44:.34),T=M.clone().add(at(Math.cos(z)*b,S,Math.sin(z)*b));T.y=Math.max(u+4.35,T.y),zt(e,M,T,h*.28,h*.11,5);const q=M.clone().lerp(T,.58);r(q,.95,10);for(let E=0;E<3;E++){const I=z+(E-1)*.72+P(t,-.22,.22),A=P(t,.85,1.45),C=P(t,-.18,.78),G=M.clone().lerp(T,.7+.3*(E/2)),W=G.clone().add(at(Math.cos(I)*A,C,Math.sin(I)*A));W.y=Math.max(u+4.15,W.y),zt(e,G,W,.036,.012,4),r(W,1.05,14)}}}const d=u+a*.76;for(let w=0;w<18;w++){const x=w*2.39996+t()*.4,v=c*P(t,.14,.72),m=d+(1-v/(c*.85)*.55)*a*.19+P(t,-.4,.45);r(at(n+Math.cos(x)*v,m,s+Math.sin(x)*v),1.15,10)}}function cn(e,o,t,n){for(let s=0;s+1<o.length;s++)zt(e,o[s],o[s+1],t[s],t[s+1],n)}function Fn(e,o,t,n,s,a,c){const h=n.clone().normalize(),u=t.clone(),l=t.clone().addScaledVector(h,.11),p=t.clone().addScaledVector(h,.24),g=t.clone().addScaledVector(h,.34),f=t.clone().addScaledVector(h,.4);zt(e,u,l,s,a*.94,10),zt(e,l,p,a*.94,a*1.06,10),zt(e,p,g,a*1.06,a*.82,10),zt(e,g,f,a*.82,a*.36,10);for(let r=0;r<4;r++){const i=r/4*Math.PI*2+P(o,-.3,.3),d=p.clone().add(at(Math.cos(i)*a*.35,-.02,Math.sin(i)*a*.35)),w=d.clone().add(at(Math.cos(i)*a*.58,P(o,.02,.08),Math.sin(i)*a*.58)),x=w.clone().add(at(Math.cos(i)*a*.22,.04,Math.sin(i)*a*.22));zt(e,d,w,a*.46,a*.42,8),zt(e,w,x,a*.42,a*.18,8)}for(let r=0;r<c;r++){const i=r/c*Math.PI*2+P(o,-.35,.35),d=a*P(o,.28,.65),w=g.clone().add(at(Math.cos(i)*d,P(o,-.04,.03),Math.sin(i)*d)),x=P(o,.2,.36),v=P(o,.06,.15),m=w.clone().add(at(Math.cos(i)*v*.72,x*.52,Math.sin(i)*v*.72)),y=m.clone().add(at(Math.cos(i)*v*.28,x*.48,Math.sin(i)*v*.28)),M=P(o,.026,.036);zt(e,w,m,M,M*.66,8),zt(e,m,y,M*.66,M*.34,6)}}function L3(e,o,t,n){const s=rt(t,n),a=(i,d,w)=>at(t+i,s+d,n+w),c=[a(0,-.18,0),a(.015,.18,-.01),a(.045,.68,-.028),a(.055,1.24,-.018),a(.018,1.76,.016),a(-.022,2.16,.028)];cn(e,c,[.295,.232,.204,.196,.208,.236],12);for(let i=0;i<5;i++){const d=i/5*Math.PI*2+P(o,-.22,.22),w=a(Math.cos(d)*.24,-.16,Math.sin(d)*.24),x=a(Math.cos(d)*.17,.12,Math.sin(d)*.17),v=a(Math.cos(d)*.09,.44,Math.sin(d)*.09);zt(e,w,x,.105,.082,8),zt(e,x,v,.082,.036,8)}const u=c[c.length-1];zt(e,u.clone().add(at(0,-.14,0)),u.clone().add(at(0,.16,0)),.228,.21,12),zt(e,a(-.1,1.88,.06),a(-.24,1.98,.11),.078,.054,8),zt(e,a(-.24,1.98,.11),a(-.28,2.02,.12),.054,.026,8);const l=[u.clone().add(at(.04,-.02,-.02)),a(.22,2.66,-.14),a(.39,3.18,-.26),a(.46,3.66,-.33),a(.45,4.02,-.34)];cn(e,l,[.155,.138,.122,.114,.122],10),Fn(e,o,l[4],at(.06,1,-.05),.122,.175,5);const p=[u.clone().add(at(-.04,-.02,.02)),a(-.24,2.62,.14),a(-.38,3.16,.25),a(-.44,3.64,.3),a(-.41,3.96,.29)];cn(e,p,[.15,.132,.118,.11,.118],10),Fn(e,o,p[4],at(-.08,1,.06),.118,.17,5);const g=[p[1].clone(),a(-.56,2.78,.34),a(-.79,3.06,.47),a(-.84,3.44,.49)];cn(e,g,[.115,.098,.09,.096],10),Fn(e,o,g[3],at(-.18,.98,.12),.096,.145,4);const f=[l[2].clone(),a(.62,3.36,-.18),a(.77,3.64,-.1)];cn(e,f,[.108,.092,.098],10),Fn(e,o,f[2],at(.28,.95,.14),.098,.148,4);const r=[u.clone().add(at(-.02,.02,-.04)),a(-.08,2.74,-.34),a(-.14,3.28,-.56),a(-.12,3.7,-.62)];cn(e,r,[.128,.11,.098,.104],10),Fn(e,o,r[3],at(-.04,.98,-.18),.104,.15,4)}function j3(e,o,t,n,s,a){const c=rt(n,s),h=14;let u=at(n,c-.18,s);for(let g=1;g<=h;g++){const f=g/h,r=at(n,c-.18+(a+.18)*f,s);zt(e,u,r,lt(.3,.032,(g-1)/h),lt(.3,.032,f),8),u=r}const l=14;for(let g=0;g<l;g++){const f=g/(l-1),r=c+lt(2.5,a-.18,f),i=lt(3.4,.42,Math.pow(f,.88)),d=g<6?8:g<11?7:6,w=g*.72;for(let x=0;x<5;x++){const v=w+x/5*Math.PI*2+P(t,-.2,.2),m=at(n+Math.cos(v)*.16,r-.05,s+Math.sin(v)*.16),y=at(Math.cos(v)*.82,.56,Math.sin(v)*.82);oo(o,m,y,lt(.62,.3,f),lt(.28,.16,f),P(t,-.5,.5),.04,P(t,.04,.18))}for(let x=0;x<d;x++){const v=w+x/d*Math.PI*2+P(t,-.09,.09),m=Math.cos(v),y=Math.sin(v),M=-y,k=m,z=at(n,r,s),b=at(n+m*i*.58,r-i*.08,s+y*i*.58),S=at(n+m*i,r+i*.17,s+y*i);zt(e,z,b,lt(.058,.022,f),lt(.036,.014,f),5),zt(e,b,S,lt(.036,.014,f),.008,4);const T=Math.max(4,Math.round(i*3.1));for(let q=1;q<=T;q++){const E=q/T,I=E<.58?z.clone().lerp(b,E/.58):b.clone().lerp(S,(E-.58)/.42),A=lt(1,.68,E*.65)*lt(1,.54,f);for(const C of[-1,1]){const G=at(m*.58+M*C*.72,P(t,.42,.84),y*.58+k*C*.72);oo(o,I,G,P(t,.34,.52)*A,P(t,.16,.24)*A,P(t,-.65,.65),.035,P(t,.04,.22));const W=at(m*.34+M*C*.48,P(t,.78,1.15),y*.34+k*C*.48);oo(o,I.clone().add(at(0,.04,0)),W,P(t,.28,.44)*A,P(t,.14,.21)*A,P(t,-.8,.8),.03,P(t,.05,.24))}}for(let q=0;q<3;q++){const E=at(m*.78+M*(q-1)*.42,P(t,.62,1.05),y*.78+k*(q-1)*.42);oo(o,S,E,lt(.42,.22,f),lt(.18,.11,f),P(t,-.5,.5),.03,P(t,.05,.23))}}}const p=at(n,c+a-.18,s);for(let g=0;g<8;g++){const f=g*2.39996+t()*.25,r=p.clone().add(at(Math.cos(f)*.06,g*.055,Math.sin(f)*.06)),i=at(Math.cos(f)*.34,1,Math.sin(f)*.34);oo(o,r,i,P(t,.32,.46),P(t,.13,.18),P(t,-.5,.5),.025,P(t,.04,.2))}}function F3(e,o,t,n,s,a,c,h,u){const l=rt(n,s),p=P(t,-.09,.09),g=P(t,-.09,.09),f=t()*Math.PI*2,r=8,i=[0,.14,.34,.54,.72,.85,.93],d=[.88,.96,.92,.8,.62,.38,.18],w=[];for(let z=0;z<i.length;z++){const b=i[z],S=z===0?l-.2:l+a*b,T=n+p*b,q=s+g*b,E=c*d[z],I=[];for(let A=0;A<r;A++){const C=A/r*Math.PI*2+f*.25,G=1+.09*Math.sin(C*2+f+b*3.1)+.06*Math.cos(C*3-f*1.4+b*4.5),W=E*G;I.push([T+Math.cos(C)*W,S,q+Math.sin(C)*W])}w.push(I)}for(let z=0;z+1<w.length;z++){const b=w[z],S=w[z+1];for(let T=0;T<r;T++){const q=(T+1)%r;e.quad(b[q],b[T],S[T],S[q])}}const x=[n+p*.97,l+a*.97,s+g*.97],v=w[w.length-1],m=[0,1,0],y=e.vertex(x,m,0,0);for(let z=0;z<r;z++){const b=(z+1)%r,S=e.vertex(v[b],m,0,0),T=e.vertex(v[z],m,0,0);e.tri(y,S,T)}const M=10;for(let z=0;z<M;z++){const b=.06+z/(M-1)*.88,S=l+a*b,T=n+p*b,q=s+g*b,E=b<.34?lt(.92,.96,b/.34):lt(.96,.22,Math.pow((b-.34)/.66,1.25)),I=c*E,A=8;for(let C=0;C<A;C++){const G=f+z*.48+C/A*Math.PI*2+P(t,-.18,.18),W=Math.cos(G),D=Math.sin(G),j=W*h+D*u>-.15?3:1,F=at(T+W*I*.86,S,q+D*I*.86),B=-D,U=W;for(let tt=0;tt<j;tt++){const O=F.clone().add(at(B*P(t,-.18,.18)+W*P(t,-.06,.08),P(t,-.22,.24),U*P(t,-.18,.18)+D*P(t,-.06,.08))),K=at(W*P(t,.45,.82)+B*P(t,-.36,.36),P(t,.58,1.05),D*P(t,.45,.82)+U*P(t,-.36,.36)),ct=lt(.68,.42,b)*P(t,.84,1.18),yt=ct*P(t,.52,.68);oo(o,O,K,ct,yt,P(t,-.75,.75),ct*.1,P(t,.12,.48))}}}const k=at(n+p*.94,l+a*.92,s+g*.94);for(let z=0;z<10;z++){const b=z*2.39996+t()*.35,S=c*P(t,.08,.26),T=k.clone().add(at(Math.cos(b)*S,P(t,-.14,.18),Math.sin(b)*S)),q=at(Math.cos(b)*P(t,.32,.62),P(t,.72,1),Math.sin(b)*P(t,.32,.62)),E=P(t,.42,.6);oo(o,T,q,E,E*P(t,.56,.72),P(t,-.8,.8),E*.1,P(t,.14,.46))}}function Jc(e,o,t,n,s,a=0){const c=o(e.base.ironGreen),h=o(e.base.steel),u=o(e.base.ceramicWhite),l=rt(t,n)+a;zt(c,at(t,l-.18-a,n),at(t,l+.04,n),.075,.075,8),ce(c,t,n,1,0,-.14,.14,-.14,.14,l-.02,l+.035);for(const i of[-.1,.1])for(const d of[-.1,.1])zt(h,at(t+i,l+.03,n+d),at(t+i,l+.055,n+d),.012,.012,6);const p=l+s-.56;zt(c,at(t,l+.035,n),at(t,l+.52,n),.095,.068,10),zt(c,at(t,l+.52,n),at(t,p,n),.056,.038,10),zt(c,at(t,l+.49,n),at(t,l+.55,n),.088,.078,10);const g=p+.09,f=g+.28,r=f+.19;zt(c,at(t,p,n),at(t,g,n),.065,.14,6),zt(u,at(t,g,n),at(t,f,n),.135,.195,6);for(let i=0;i<6;i++){const d=i/6*Math.PI*2;zt(c,at(t+Math.cos(d)*.142,g,n+Math.sin(d)*.142),at(t+Math.cos(d)*.202,f,n+Math.sin(d)*.202),.011,.011,4)}zt(c,at(t,f,n),at(t,r,n),.25,.025,6),zt(c,at(t,r,n),at(t,r+.08,n),.024,.008,6)}function Qc(e,o,t,n,s=.87){const a=o(e.redStripe),c=o(e.base.lifeRing),h=o(e.base.ironBlack),u=rt(t,n);zt(h,at(t,u-.14,n),at(t,u+.04,n),.092,.085,10),zt(a,at(t,u+.02,n),at(t,u+s-.04,n),.075,.075,10),zt(c,at(t,u+s-.04,n),at(t,u+s,n),.075,.042,10)}function tr(e,o,t,n,s=0){const a=o(e.base.painted),c=o(e.base.lifeRing),h=o(e.redStripe),u=o(e.base.ironBlack),l=o(e.base.steel),p=n[0]-t[0],g=n[1]-t[1],f=Math.hypot(p,g)||1,r=p/f,i=g/f,d=rt(t[0],t[1]),w=rt(n[0],n[1]);ce(u,t[0],t[1],r,i,-.21,.21,-.19,.19,d-.12,d+.08),ce(a,t[0],t[1],r,i,-.19,.19,-.17,.17,d+.08,d+1.04),ce(c,t[0],t[1],r,i,-.2,.2,-.18,.18,d+1.04,d+1.12),zt(l,at(t[0]-i*.17,d+.95,t[1]+r*.17),at(t[0]-i*.25,d+.95,t[1]+r*.25),.075,.068,8);const x=-i,v=r,m=.21,y=at(t[0]+x*m+r*.05,d+.95,t[1]+v*m+i*.05),M=at(n[0]+x*m-r*.02,w+.95,n[1]+v*m-i*.02),k=y.distanceTo(M);if(s>0){const T=t[0]+x*m,q=d+.95,E=t[1]+v*m,I=s*Math.PI/180,A=Math.cos(I),C=Math.sin(I),G=(W,D,_)=>[T+r*(W*A-D*C)+x*_,q+W*C+D*A,E+i*(W*A-D*C)+v*_];ao(h,[G(-.04,-.045,-.024),G(k,-.045,-.024),G(k,-.045,.024),G(-.04,-.045,.024)],[G(-.04,.045,-.024),G(k,.045,-.024),G(k,.045,.024),G(-.04,.045,.024)])}else{const T=(y.x+M.x)*.5,q=(y.z+M.z)*.5,E=(y.y+M.y)*.5;ce(h,T,q,r,i,-k*.5,k*.5,-.024,.024,E-.045,E+.045)}const z=n[0]+x*m,b=n[1]+v*m,S=rt(z,b);ce(l,z,b,r,i,-.11,.11,-.11,.11,S-.1,S+.025),ce(c,z,b,r,i,-.04,.04,-.04,.04,S+.025,S+.91),zt(c,at(z,S+.9,b),at(z+x*.075,S+1.03,b+v*.075),.018,.014,6),zt(c,at(z,S+.9,b),at(z-x*.075,S+1.03,b-v*.075),.018,.014,6),ce(u,z,b,r,i,-.09,-.04,-.04,.04,S+.52,S+.64)}function B3(e,o,t){const n=o(e.carPaint),s=o(e.carGlass),a=o(e.tyre),c=o(e.base.steel),h=o(e.base.ironBlack),u=o(e.base.ceramicWhite),l=o(e.base.lifeRing),p=t.length,g=t.width,f=t.height,r=Math.cos(t.angle),i=Math.sin(t.angle),d=-i,w=r,x=p*.31,v=rt(t.x-r*x,t.z-i*x),m=rt(t.x+r*x,t.z+i*x),y=Lt=>lt(v,m,Lt/(2*x)+.5),M=(Lt,ft,jt)=>[t.x+r*Lt+d*jt,y(Lt)+ft,t.z+i*Lt+w*jt],k=(Lt,ft,jt,Ht,b0)=>[M(Lt,b0,jt),M(ft,b0,jt),M(ft,b0,Ht),M(Lt,b0,Ht)],z=(Lt,ft)=>{const jt=ft[0].length;for(let b0=0;b0+1<ft.length;b0++){const c0=ft[b0],G0=ft[b0+1];for(let N0=0;N0<jt;N0++){const e0=(N0+1)%jt;Lt.quad(G0[N0],c0[N0],c0[e0],G0[e0])}}const Ht=(b0,c0)=>{let G0=0,N0=0,e0=0;for(const X of b0)G0+=X[0],N0+=X[1],e0+=X[2];const It=[G0/jt,N0/jt,e0/jt],bt=c0?[r,0,i]:[-r,0,-i],N=Lt.vertex(It,bt,0,0);for(let X=0;X<jt;X++){const st=(X+1)%jt,ut=Lt.vertex(b0[X],bt,0,0),St=Lt.vertex(b0[st],bt,0,0);c0?Lt.tri(N,ut,St):Lt.tri(N,St,ut)}};Ht(ft[0],!1),Ht(ft[ft.length-1],!0)},b=(Lt,ft,jt,Ht,b0,c0,G0,N0,e0,It,bt)=>[M(Lt,ft,-jt),M(Lt,Ht,-b0),M(Lt,c0,-G0),M(Lt,N0,-e0),M(Lt,It,-bt),M(Lt,It,bt),M(Lt,N0,e0),M(Lt,c0,G0),M(Lt,Ht,b0),M(Lt,ft,jt)],S=f>1.53,T=f<=1.47,q=S?.325:.295,E=.195,I=g*.5,A=p*.5,C=S?.24:.21,G=S?.92:.82,W=S?.85:.75,D=S?.67:.58,_=S?.91:T?.84:.79;for(const Lt of[-1,1]){const ft=Lt*x,jt=y(ft)+q;for(const Ht of[-1,1]){const b0=Ht*(I-.022),c0=b0-Ht*E,G0=at(t.x+r*ft+d*c0,jt,t.z+i*ft+w*c0),N0=at(t.x+r*ft+d*b0,jt,t.z+i*ft+w*b0);zt(a,G0,N0,q,q,14);const e0=b0+Ht*.012,It=c0-Ht*.03;zt(h,at(t.x+r*ft+d*It,jt+.02,t.z+i*ft+w*It),at(t.x+r*ft+d*e0,jt+.02,t.z+i*ft+w*e0),q*1.12,q*1.07,10);const bt=at(t.x+r*ft+d*(b0-Ht*.008),jt,t.z+i*ft+w*(b0-Ht*.008)),N=at(t.x+r*ft+d*(b0+Ht*.014),jt,t.z+i*ft+w*(b0+Ht*.014));zt(c,bt,N,q*.66,q*.58,12);const X=at(t.x+r*ft+d*(b0+Ht*.02),jt,t.z+i*ft+w*(b0+Ht*.02));zt(h,N,X,q*.22,q*.17,8)}}ao(h,k(-A+.14,A-.14,-I+.16,I-.16,C-.04),k(-A+.1,A-.1,-I+.11,I-.11,C+.09)),n.seed=t.seed;const j=A*.44,F=T||S?-A+.24:-A*.66,B=lt(j,A-.18,.52),U=[b(-A,C+.08,I*.68,C+.14,I*.78,.55,I*.82,_-.08,I*.76,_-.04,I*.58),b(-A+.14,C+.02,I*.84,C+.08,I*.94,.57,I*.97,_-.02,I*.9,_,I*.74),b(F,C,I*.9,C+.06,I*.98,.58,I,G-.03,I*.93,G+.01,I*.78),b(lt(F,j,.5),C,I*.91,C+.06,I*.98,.57,I,G-.03,I*.93,G+.01,I*.78),b(j,C,I*.9,C+.06,I*.98,.56,I,W,I*.92,W+.045,I*.68),b(B,C+.01,I*.88,C+.07,I*.96,.52,I*.98,lt(W,D,.44),I*.88,lt(W,D,.4)+.035,I*.64),b(A-.16,C+.03,I*.8,C+.09,I*.9,.47,I*.92,D+.02,I*.82,D+.045,I*.58),b(A,C+.07,I*.62,C+.12,I*.72,.42,I*.76,D-.04,I*.68,D-.02,I*.48)];z(n,U);const tt=A*.1,O=S?-A+.3:T?-A+.36:-A*.48,K=lt(O,tt,.52),ct=S?-A+.1:T?-A+.14:-A*.66,yt=j-.02,dt=I*.89,Zt=I*.71,$t=I*.54,E0=f-.05;ao(s,k(ct,yt,-dt,dt,G-.02),k(O,tt,-Zt,Zt,E0));const z0=(Lt,ft,jt,Ht,b0)=>[M(Lt,ft-.015,-Ht),M(Lt,ft,-Ht*.96),M(Lt,jt,-b0),M(Lt,jt,b0),M(Lt,ft,Ht*.96),M(Lt,ft-.015,Ht)];z(n,[z0(O-.03,E0-.01,f-.032,Zt+.01,$t),z0(O+.16,E0+.005,f-.006,Zt+.015,$t+.02),z0(K,E0+.01,f+.004,Zt+.015,$t+.02),z0(tt-.14,E0+.004,f-.01,Zt+.012,$t+.01),z0(tt+.03,E0-.014,f-.038,Zt+.006,$t*.95)]);for(const Lt of[-1,1]){const ft=Lt*(dt+.006),jt=Lt*(Zt+.006);zt(n,at(...M(yt,G-.01,ft)),at(...M(tt,E0,jt)),.034,.028,6);const Ht=lt(O,tt,.5);zt(h,at(...M(Ht,G-.01,ft)),at(...M(Ht,E0,jt)),.032,.028,6),zt(n,at(...M(ct+.04,G-.01,ft)),at(...M(O+.03,E0,jt)),.052,.042,6);const b0=j-.16,c0=at(...M(b0,G+.01,Lt*(I*.92))),G0=at(...M(b0-.03,G+.045,Lt*(I+.1)));zt(h,c0,G0,.016,.014,5),ao(n,k(b0-.08,b0+.02,Lt*(I+.03),Lt*(I+.14),G+.015),k(b0-.06,b0+.01,Lt*(I+.045),Lt*(I+.125),G+.095))}ao(h,k(A-.08,A-.002,-.44,.44,C+.07),k(A-.09,A+.004,-.4,.4,C+.17)),ao(h,k(A-.08,A+.005,-.34,.34,D-.15),k(A-.1,A-.008,-.31,.31,D-.06));for(const Lt of[-1,1]){const ft=Lt*.34,jt=Lt*(I*.79),Ht=Lt*(I*.965),b0=Math.min(ft,jt),c0=Math.max(ft,jt),G0=D-.135,N0=D-.05;ao(h,k(A-.1,A+.002,b0,c0,G0-.012),k(A-.12,A-.012,b0,c0,N0+.012));const e0=Lt>0?[M(A+.01,G0,ft),M(A-.04,G0+.01,jt)]:[M(A-.04,G0+.01,jt),M(A+.01,G0,ft)],It=Lt>0?[M(A-.01,N0,ft),M(A-.065,N0+.015,jt)]:[M(A-.065,N0+.015,jt),M(A-.01,N0,ft)];u.quad(e0[1],e0[0],It[0],It[1]);const bt=M(A-.04,G0+.01,jt),N=M(A-.22,G0+.04,Ht),X=M(A-.065,N0+.015,jt),st=M(A-.25,N0+.045,Ht);Lt>0?u.quad(N,bt,X,st):u.quad(bt,N,st,X);const ut=Lt*(I*.84),St=Lt*(I*.985),vt=_-.19,Pt=_-.095,qt=M(-A-.008,vt,ft),Gt=M(-A+.045,vt+.01,ut),Dt=M(-A+.012,Pt,ft),Nt=M(-A+.065,Pt+.01,ut);Lt>0?l.quad(qt,Gt,Nt,Dt):l.quad(Gt,qt,Dt,Nt);const h0=M(-A+.23,vt+.025,St),Yt=M(-A+.24,Pt+.025,St);Lt>0?l.quad(Gt,h0,Yt,Nt):l.quad(h0,Gt,Nt,Yt)}ao(h,k(-A-.002,-A+.09,-I*.62,I*.62,C+.07),k(-A+.008,-A+.1,-I*.66,I*.66,C+.16)),ao(u,k(A-.025,A+.01,-.23,.23,C+.15),k(A-.03,A+.008,-.23,.23,C+.245)),ao(u,k(-A-.01,-A+.025,-.23,.23,C+.19),k(-A-.008,-A+.03,-.23,.23,C+.285))}function C1(e,o,t,n,s,a,c,h,u,l,p){const g=t(e),f=t(o.base.ironBlack),r=t(o.tyre),i=-c,d=a,w=p??rt(n,s),x=h*.5,v=u*.5;for(const y of[-1,1])for(const M of[-1,1]){const k=n+a*y*(x-.16)+i*M*(v-.16),z=s+c*y*(x-.16)+d*M*(v-.16);zt(r,at(k-a*.03,w+.1,z-c*.03),at(k+a*.03,w+.1,z+c*.03),.1,.1,8)}const m=(y,M,k)=>[n+a*y+i*k,w+M,s+c*y+d*k];ao(g,[m(-x+.07,.18,-v+.07),m(x-.07,.18,-v+.07),m(x-.07,.18,v-.07),m(-x+.07,.18,v-.07)],[m(-x+.02,l-.16,-v+.02),m(x-.02,l-.16,-v+.02),m(x-.02,l-.16,v-.02),m(-x+.02,l-.16,v-.02)]),ce(g,n,s,a,c,-x-.02,x+.02,-v-.02,v+.02,w+l-.16,w+l-.08),ao(g,[m(-x,l-.08,-v),m(x,l-.08,-v),m(x,l-.08,v),m(-x,l-.08,v)],[m(-x+.1,l,-v+.08),m(x-.1,l,-v+.08),m(x-.1,l,v-.08),m(-x+.1,l,v-.08)]);for(const y of[-1,1])zt(f,at(n+a*y*(x-.02),w+l*.56,s+c*y*(x-.02)),at(n+a*y*(x+.07),w+l*.56,s+c*y*(x+.07)),.032,.028,6);ce(f,n,s,a,c,-x*.6,x*.6,v+.01,v+.05,w+l-.14,w+l-.1)}function N3(e,o,t,n,s,a){const c=o(e.greenIgloo),h=o(e.base.ironBlack),u=o(e.base.steel),l=rt(t,n);zt(h,at(t,l-.08,n),at(t,l+.1,n),.74,.72,12);const p=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let i=0;i+1<p.length;i++)zt(c,at(t,l+p[i][0],n),at(t,l+p[i+1][0],n),p[i][1],p[i+1][1],12);zt(u,at(t,l+1.63,n),at(t,l+1.78,n),.06,.04,8);const g=Math.hypot(s,a)||1,f=s/g,r=a/g;zt(h,at(t+f*.56,l+1.16,n+r*.56),at(t+f*.69,l+1.2,n+r*.69),.14,.13,10)}function V3(e,o,t,n,s,a){const c=o(e.base.timberBench),h=o(e.base.ironBlack),u=rt(t,n),l=Math.hypot(s,a)||1,p=s/l,f=a/l,r=-p,i=1.55;for(let d=0;d<4;d++){const w=-.15+d*.105;ce(c,t,n,f,r,-i*.5,i*.5,w-.044,w+.044,u+.425,u+.458)}for(let d=0;d<3;d++){const w=-.22-d*.025,x=u+.54+d*.115;ce(c,t,n,f,r,-i*.5,i*.5,w-.016,w+.016,x,x+.088)}for(const d of[-i*.5+.14,i*.5-.14])ce(h,t,n,f,r,d-.024,d+.024,.15,.2,u-.08,u+.44),ce(h,t,n,f,r,d-.024,d+.024,-.25,-.2,u-.08,u+.86),ce(h,t,n,f,r,d-.02,d+.02,-.22,.19,u+.39,u+.43),ce(h,t,n,f,r,d-.022,d+.022,-.22,.18,u+.61,u+.645),ce(h,t,n,f,r,d-.018,d+.018,.14,.18,u+.43,u+.62)}function U3(e,o,t,n,s,a){const c=o(e.base.steel),h=o(e.base.ceramicWhite),u=o(e.base.ironBlack),l=o(e.carGlass),p=rt(t,n),g=Math.hypot(s,a)||1,f=s/g,r=a/g,i=r,d=-f,w=3.25;zt(c,at(t,p-.15,n),at(t,p+w,n),.042,.036,10);const x=p+.84,v=p+2.28;ce(c,t,n,i,d,-.37,.37,.04,.072,x-.02,v+.02),ce(h,t,n,i,d,-.34,.34,.072,.08,x,v),ce(h,t,n,i,d,-.34,.34,.032,.04,x,v),ce(u,t,n,i,d,-.055,.055,.02,.14,p+2.7,p+2.79);const m=p+w;zt(u,at(t,m-.02,n),at(t+f*.42,m+.13,n+r*.42),.034,.028,6);const y=t+f*.44,M=n+r*.44,k=m+.14,z=(b,S,T)=>[y+i*b+f*T,k+S+T*.3,M+d*b+r*T];ao(u,[z(-.14,-.025,-.34),z(.14,-.025,-.34),z(.14,-.025,.34),z(-.14,-.025,.34)],[z(-.14,.025,-.34),z(.14,.025,-.34),z(.14,.025,.34),z(-.14,.025,.34)]),ao(l,[z(-.12,.025,-.31),z(.12,.025,-.31),z(.12,.025,.31),z(-.12,.025,.31)],[z(-.12,.034,-.31),z(.12,.034,-.31),z(.12,.034,.31),z(-.12,.034,.31)]),ao(h,[z(-.1,-.034,.02),z(.1,-.034,.02),z(.1,-.034,.3),z(-.1,-.034,.3)],[z(-.1,-.024,.02),z(.1,-.024,.02),z(.1,-.024,.3),z(-.1,-.024,.3)])}function H3(e,o,t,n,s,a){const c=o(e.base.steel),h=o(e.disabledBlue),u=o(e.base.ceramicWhite),l=rt(t,n),p=Math.hypot(s,a)||1,g=s/p,r=a/p,i=-g,d=2.15;zt(c,at(t,l-.14,n),at(t,l+d,n),.032,.03,8);const w=l+d-.48,x=l+d;ce(c,t,n,r,i,-.24,.24,.025,.042,w,x),ce(h,t,n,r,i,-.23,.23,.042,.05,w+.01,x-.01);const v=.05,m=.055;ce(u,t,n,r,i,-.215,.215,v,m,x-.036,x-.018),ce(u,t,n,r,i,-.215,.215,v,m,w+.018,w+.036),ce(u,t,n,r,i,-.215,-.197,v,m,w+.036,x-.036),ce(u,t,n,r,i,.197,.215,v,m,w+.036,x-.036);const y=(w+x)*.5;ce(u,t,n,r,i,-.045,.005,v,m,y+.095,y+.145),ce(u,t,n,r,i,-.035,0,v,m,y-.015,y+.085),ce(u,t,n,r,i,-.035,.08,v,m,y-.025,y+.008),ce(u,t,n,r,i,.06,.095,v,m,y-.115,y-.015),ce(u,t,n,r,i,-.115,.035,v,m,y-.13,y-.105),ce(u,t,n,r,i,-.12,-.095,v,m,y-.11,y-.02)}function $3(e,o){var l;const t=l0(39601),n=o(e.base.bark),s=o(e.base.palmBark),a=o(e.base.timberGreen),c=o(e.base.foliageCore),h=o(e.leaf),u=la(t,.55,(p,g,f,r,i)=>zt(n,p,g,f,r,i),(p,g,f,r,i,d,w)=>w1(h,p,g,f,r,i,d,w));{const[p,g]=O1,f=.16;Kc(c,h,t,p,g,4.45,.85,.78,36,f,.14,.4);const r=ls.island.tallPalm;rs(s,a,h,t,r.x,r.z,r.height,18);const i=ls.island.euphorbia;R3(n,a,t,i.x,i.z,i.height,f);for(const d of ls.island.plants){const[w,x]=d.at;T1(s,a,h,t,w,x,d.scale,f)}for(const[d,w,x]of[[p+1.55,g-1.25,.95],[p-1.35,g+1.85,.85],[p+2,g+.15,.8]])E1(n,h,t,d,w,x,f)}{const p=ls.centreRowPalms.items,g=[9.6,10.6,9.1,11,8.6,10.1];for(let M=0;M<f1.length;M++){const[k,z]=f1[M],b=(l=p[M])==null?void 0:l.at,S=Number.isFinite(k)?k:b?b[0]:-80,T=Number.isFinite(z)?z:b?b[1]:-30;rs(s,a,h,t,S,T,g[M%g.length],16)}const f=zn.junctionLawn,[r,i]=be(f.pollardedTree.s,f.pollardedTree.o);L3(n,t,r,i);const[d,w]=be(f.featheryTree.s,f.featheryTree.o);xs(n,h,t,d,w,6.4,2.8,.34,.72,.2,5);const[x,v]=be(f.birdOfParadise.s,f.birdOfParadise.o);Ca(a,h,t,x,v,.85);const[m,y]=zn.junctionLantern.at;Jc(e,o,m,y,zn.junctionLantern.height,.1);for(const M of ls.westStripTrees.items){const[k,z]=M.at,b=Zc(k,z);M.kind==="palm"?rs(s,a,h,t,k,z,9.4*M.scale,16,b):xs(n,h,t,k,z,5.8*M.scale,2.5*M.scale,.26,.64,.19,4,b)}for(const[M,k]of[[10,24],[32,46],[54,68],[82,95]])jn(c,n,h,t,[ds(M,3.65),ds(k,3.65)],.55,.65,!1,0,.16,.38,Zc)}{const p=o(e.plaster),g=o(e.base.timberDark),f=o(e.base.ironBlack),r=-42.75,i=-41.25,d=6.95,[w,x]=He(0,0),[v,m]=He(0,-1),y=Math.hypot(v-w,m-x)||1,M=(v-w)/y,k=(m-x)/y,z=(C,G)=>{const W=Math.abs(G-C),_=Math.max(2,Math.round(W/1.32)+1);for(let j=0;j<_;j++){const F=_>1?j/(_-1):.5,B=lt(C,G,F),U=j===0||j===_-1,tt=U?0:P(t,-.16,.22),[O,K]=He(B,d+tt),ct=5.05+.58*Math.sin(B*.14+.5)+.34*Math.cos(B*.33)+P(t,-.32,.38),yt=Math.max(4.2,Math.min(6.2,ct)),dt=U?P(t,.85,.92):P(t,.88,1.15);F3(c,h,t,O,K,yt,dt,M,k)}};z(-98,r-1.05),z(i+1.05,-6);{const C=He(r,d),G=He(i,d),W=G[0]-C[0],D=G[1]-C[1],_=Math.hypot(W,D)||1,j=W/_,F=D/_,B=He((r+i)*.5,d),U=rt(B[0],B[1]);for(const O of[r-.18,i+.18]){const[K,ct]=He(O,d-.1),yt=rt(K,ct);ce(p,K,ct,j,F,-.18,.18,-.2,.2,yt-.16,yt+2.28),ce(p,K,ct,j,F,-.22,.22,-.24,.24,yt+2.28,yt+2.36)}const tt=9;for(let O=0;O<tt;O++){const K=lt(-_*.48,_*.48,O/tt),ct=lt(-_*.48,_*.48,(O+.86)/tt);ce(g,B[0],B[1],j,F,K,ct,-.028,.028,U+.05,U+2.02)}ce(g,B[0],B[1],j,F,-_*.49,_*.49,-.045,.045,U+.35,U+.47),ce(g,B[0],B[1],j,F,-_*.49,_*.49,-.045,.045,U+1.56,U+1.68),ce(f,B[0],B[1],j,F,_*.34,_*.46,-.06,.06,U+1.02,U+1.12)}const b=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[C,G,W,D]of b)W3(n,h,t,C,G,W,D,.34);for(const C of ls.eastRoadTrees.items.slice(0,4)){const[G,W]=C.at;xs(n,h,t,G,W,9.2*C.scale,3.1*C.scale,.22,.52,.24,5)}const[S,T]=[-100.4,-70.6];rs(s,a,h,t,S,T,11.2,18,rt(S,T)+.195);const[q,E]=He(2.6,-5.6),[I,A]=He(8.2,-4.4);rs(s,a,h,t,q,E,11.8,18),rs(s,a,h,t,I,A,10.6,16)}{const p=uo.parterre.corners,[g,f,r,i]=p,d=(g[0]+f[0]+r[0]+i[0])/4,w=(g[1]+f[1]+r[1]+i[1])/4,x=f[0]-g[0],v=f[1]-g[1],m=Math.hypot(x,v)||1,y=x/m,M=v/m,k=i[0]-g[0],z=i[1]-g[1],b=Math.hypot(k,z)||1,S=k/b,T=z/b,q=m*.5,E=b*.5,I=(It,bt)=>[d+y*It+S*bt,w+M*It+T*bt],A=uo.parterre.hedge.inset,C=q-A,G=E-A;jn(c,n,h,t,[I(-C,-G),I(C,-G),I(C,G),I(-C,G)],.55,.65,!0,.04,.14,.36);const[W,D]=uo.parterre.fountain.centre;Kc(c,h,t,W,D,uo.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const It of[-1,1])for(const bt of[-1,1]){const N=[I(It*(C-1.15),bt*(G-1.25)),I(It*.9,bt*(G-1.25)),I(It*.9,bt*3.8),I(It*(C-1.15),bt*1.6)];jn(c,n,h,t,N,.32,.44,!0,.04,.14,.38);const[X,st]=I(It*(C-2),bt*(G-2.3));u.shrub(at(X,rt(X,st)-.1,st),It*2+bt,.52,.55,1.68)}const[_,j]=uo.parterre.nwCorner.topiaryAt,F=rt(_,j);zt(n,at(_,F-.14,j),at(_,F+.55,j),.13,.1,8),zt(c,at(_,F+.42,j),at(_,F+1.38,j),.56,.54,12);for(let It=0;It<18;It++){const bt=It/18*Math.PI*2,N=F+.48+It%3*.32;Q1(n,h,t,at(_,N,j),at(Math.cos(bt),.25,Math.sin(bt)).normalize(),.52,.22,.12,4,.12,.34)}const[B,U]=uo.parterre.nwCorner.yuccaAt;E1(n,h,t,B,U,.72);const tt=.18;jn(c,n,h,t,[[-59.2,31.6],[-56,33.1],[-51.4,33.6],[-47,31.4]],.58,.64,!1,tt,.14,.38);for(const It of ls.southEnd.plants){const[bt,N]=It.at;It.kind==="norfolk_pine"?j3(n,h,t,bt,N,13.5):It.kind==="fan_palm"?T1(s,a,h,t,bt,N,It.scale,tt):It.kind==="bird_of_paradise"?Ca(a,h,t,bt,N,It.scale,tt):rs(s,a,h,t,bt,N,9.2*It.scale,16,rt(bt,N)+tt)}E1(n,h,t,-52.6,34.8,.85,.08),E1(n,h,t,-47.2,32.4,.78,tt);const O=uo.courtyard;xs(n,h,t,O.shadeTree.at[0],O.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),rs(s,a,h,t,O.officePalm.at[0],O.officePalm.at[1],10.6,16);for(const It of O.southPalms)T1(s,a,h,t,It.at[0],It.at[1],It.scale);const[K,ct]=Le.binYard.front,yt=ct[0]-K[0],dt=ct[1]-K[1],Zt=Math.hypot(yt,dt)||1,$t=yt/Zt,E0=dt/Zt,z0=-.8547,Lt=.5191,ft=(It,bt)=>[K[0]+$t*It+z0*bt,K[1]+E0*It+Lt*bt],jt=rt((K[0]+ct[0])*.5,(K[1]+ct[1])*.5),Ht=jt+2.72;for(const[It,bt]of[[3.75,.34],[10.4,-.32]]){const[N,X]=ft(It,bt),[st,ut]=ft(It+.15,bt*.6),[St,vt]=ft(It+.3,.02),Pt=at(N,rt(N,X)-.16,X),qt=at(st,jt+1.35,ut),Gt=at(St,Ht+.12,vt);zt(n,Pt,qt,.09,.068,7),zt(n,qt,Gt,.068,.052,6)}{const[bt,N]=ft(.25,.04);let X=at(bt,Ht+.12,N);for(let st=1;st<=12;st++){const ut=lt(.25,13.85,st/12),[St,vt]=ft(ut,.05+.08*Math.sin(ut*1.1)),Pt=at(St,Ht+.12+.07*Math.cos(ut*1.4),vt);zt(n,X,Pt,.044,.036,5),X=Pt}}const b0=34;for(let It=0;It<b0;It++){const bt=It/(b0-1),N=lt(.28,13.82,bt),[X,st]=ft(N,.1+.08*Math.sin(N*1.35)),ut=Math.exp(-Math.pow((N-4.8)/2.6,2))*.14,St=.82+.16*Math.sin(N*.85+.3)+.11*Math.cos(N*1.95-.6)+ut+P(t,-.06,.06),vt=Math.max(.65,Math.min(1.15,St)),Pt=P(t,.48,.68),qt=at(X,Ht+vt*.44,st);for(let Dt=0;Dt<8;Dt++){const Nt=Dt*2.39996+t()*.5,h0=P(t,-.25,.8),Yt=Math.cos(h0),r0=at(Math.cos(Nt)*Yt,Math.sin(h0),Math.sin(Nt)*Yt),d0=qt.clone().add(at($t*P(t,-.24,.24)+z0*P(t,-.22,.28),P(t,-vt*.28,vt*.28),E0*P(t,-.24,.24)+Lt*P(t,-.22,.28))),Vt=P(t,.32,.42);oo(h,d0,r0,Vt,Vt*P(t,.72,.9),P(t,-1.2,1.2),Vt*.12,P(t,.25,.5))}for(let Dt=0;Dt<18;Dt++){const Nt=Dt*2.39996+t()*.45,h0=P(t,-.1,.95),Yt=Math.cos(h0),r0=at(Math.cos(Nt)*Yt,Math.sin(h0),Math.sin(Nt)*Yt),d0=$t*Math.cos(Nt)*.34,Vt=E0*Math.cos(Nt)*.34,a0=P(t,-.34,Pt*.78),S0=P(t,.04,vt*.88),_0=at(X+d0+z0*a0,Ht+S0,st+Vt+Lt*a0),R0=Dt%4===0,T0=P(t,.28,.42);oo(h,_0,r0,T0,T0*P(t,.68,.88),P(t,-1.3,1.3),T0*.14,R0?P(t,1.05,1.45):P(t,.25,.65))}const Gt=.44+.08*Math.sin(N*1.4+.9)+P(t,-.05,.06);for(let Dt=0;Dt<8;Dt++){const Nt=(Dt+P(t,.05,.95))/8,h0=-Nt*Gt,Yt=lt(.38,.16,Nt)+P(t,-.06,.08),r0=P(t,-.26,.26),d0=at(X+$t*r0+z0*Yt,Ht+.12+h0,st+E0*r0+Lt*Yt),Vt=at(z0*P(t,.32,.78)+$t*P(t,-.42,.42),P(t,-.95,-.25),Lt*P(t,.32,.78)+E0*P(t,-.42,.42)),a0=Dt%4===1,S0=P(t,.28,.4);oo(h,d0,Vt,S0,S0*P(t,.64,.84),P(t,-1.1,1.1),S0*.14,a0?P(t,1.05,1.45):P(t,.25,.62))}for(let Dt=0;Dt<4;Dt++){const Nt=(Dt+.5)/4,h0=at(X-z0*P(t,.18,.36)+$t*P(t,-.22,.22),Ht+.14-Nt*.36,st-Lt*P(t,.18,.36)+E0*P(t,-.22,.22)),Yt=at(-z0*.55+$t*P(t,-.35,.35),P(t,-.75,.15),-Lt*.55+E0*P(t,-.35,.35)),r0=Dt===0,d0=P(t,.28,.38);oo(h,h0,Yt,d0,d0*.72,P(t,-1,1),d0*.12,r0?P(t,1.08,1.42):P(t,.25,.58))}}const c0=Le.binStoreDetails.front.shrub;jn(c,n,h,t,[ft(c0.from,.48),ft(c0.to,.48)],c0.depth,c0.height,!1,0,.12,.34);const G0=Le.binStoreDetails.front.planter,[N0,e0]=ft(G0.t,.375);u.shrub(at(N0,jt+.42,e0),9.1,G0.plantHeight,.42,1.24)}{const[p,g]=lo.barriers;tr(e,o,p.pivot,p.restPost,0),p.bollard&&Qc(e,o,p.bollard[0],p.bollard[1],.87),tr(e,o,g.pivot,g.restPost,68);const[f,r]=bo.lantern.at;Jc(e,o,f,r,3.55,.05);{const e0=bo.juanGrisMouth.planter,[It,bt]=e0.at,N=rt(It,bt);u.climber(at(It,N+e0.height-.12,bt),at(It-.15,N+1.05,bt-.1),at(It-.42,N+1.78,bt-.2),1.26);for(let X=0;X<14;X++){const st=X/14,ut=at(It-st*.45+P(t,-.18,.18),N+e0.height+.18+st*1.15,bt-st*.2+P(t,-.12,.18)),St=at(P(t,-.6,.6),P(t,-.35,.75),P(t,.2,.9)),vt=X%3===0,Pt=P(t,.24,.36);oo(h,ut,St,Pt,Pt*.72,P(t,-1.1,1.1),.04,vt?P(t,1.06,1.44):P(t,.26,.6))}}{xs(n,h,t,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const e0=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[It,bt]=bo.juanGrisMouth.plaque.face;for(let X=0;X+1<e0.length;X++){const st=e0[X],ut=e0[X+1],St=4;for(let vt=0;vt<St;vt++){const Pt=(vt+.5)/St,qt=lt(st[0],ut[0],Pt)-It*.14,Gt=lt(st[1],ut[1],Pt)-bt*.14,Dt=rt(qt,Gt)+1.94;for(let Nt=0;Nt<10;Nt++){const h0=Nt%3===0,Yt=at(qt+P(t,-.35,.35)+It*P(t,-.25,.28),Dt+P(t,-.22,.52),Gt+P(t,-.35,.35)+bt*P(t,-.25,.28)),r0=at(It*P(t,-.2,.85)+P(t,-.4,.4),P(t,-.45,.85),bt*P(t,-.2,.85)+P(t,-.4,.4)),d0=P(t,.28,.42);oo(h,Yt,r0,d0,d0*.74,P(t,-1.2,1.2),d0*.12,h0?P(t,1.05,1.45):P(t,.24,.62))}}}const N=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[X,st,ut]of N)rs(s,a,h,t,X,st,ut,16);xs(n,h,t,-118.2,-66,4.9,2.2,.22,.56,.18,5),xs(n,h,t,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const i=.195,d=.22;for(const e0 of bo.planting){const[It,bt]=e0.at;e0.kind==="bird_of_paradise"?Ca(a,h,t,It,bt,e0.scale,i):e0.kind==="cycad"?T1(s,a,h,t,It,bt,e0.scale*.65,i):e0.kind==="feathery_tree"?xs(n,h,t,It,bt,5.4*e0.scale,2.3*e0.scale,.32,.68,.17,4,rt(It,bt)+i):e0.kind==="bougainvillea"&&u.shrub(at(It,rt(It,bt)+d-.04,bt),It,1.2*e0.scale,.85*e0.scale,1.28)}for(const e0 of Sr)B3(e,o,e0);const[w,x]=lo.southRow.points,v=Q0(w,[x[0]-w[0],x[1]-w[1]]),[m,y]=Q(v,6.35,2.05);H3(e,o,m,y,-v.cx,-v.cz);const[M,k]=Q(v,1.45,2.05);Qc(e,o,M,k,.87);const[z,b]=uo.parterre.nwCorner.benchAt;V3(e,o,z,b,-.85,.52);const[S,T]=uo.parterre.nwCorner.signAt;U3(e,o,S,T,-.52,-.85);const[q,E]=Le.binYard.front,I=E[0]-q[0],A=E[1]-q[1],C=Math.hypot(I,A)||1,G=I/C,W=A/C,D=Le.frame.east,_=rt((q[0]+E[0])*.5,(q[1]+E[1])*.5)+.02,j=Le.binStoreDetails.containers,[F,B,U]=j.size;for(let e0=0;e0<j.count;e0++){const It=lt(j.from,j.to,e0/Math.max(1,j.count-1)),bt=q[0]+G*It+D[0]*j.inward,N=q[1]+W*It+D[1]*j.inward;C1(e.yellowBin,e,o,bt,N,G,W,F,B,U,_)}{const e0=o(e.base.ironBlack),It=o(e.base.ceramicWhite),bt=Le.binStoreDetails.inside.lantern,N=-11.5+bt.fromNorthWall,[X,st]=He(N,-.14),[ut,St]=He(N,-.14-bt.out),vt=Math.min(_+bt.y,_+2.35);ce(e0,X,st,G,W,-.05,.05,-.02,.02,vt-.34,vt+.08),zt(e0,at(X,vt,st),at(ut,vt,St),.018,.016,6),zt(e0,at(X,vt-.3,st),at(lt(X,ut,.72),vt,lt(st,St,.72)),.013,.012,5),zt(e0,at(ut,vt,St),at(ut,vt+.08,St),.04,.1,6),zt(It,at(ut,vt+.08,St),at(ut,vt+.32,St),.1,.15,6),zt(e0,at(ut,vt+.32,St),at(ut,vt+.48,St),.19,.02,6)}const tt=[-34.24,9.81],O=[-5.33,43.75],K=Math.hypot(O[0]-tt[0],O[1]-tt[1])||1,ct=(O[0]-tt[0])/K,yt=(O[1]-tt[1])/K,dt=-yt,Zt=ct,$t=(e0,It)=>[tt[0]+ct*e0+dt*It,tt[1]+yt*e0+Zt*It];for(const e0 of[17.4,19.3]){const[It,bt]=$t(e0,1.05);N3(e,o,It,bt,dt,Zt)}const[E0,z0]=$t(21.4,1);C1(e.disabledBlue,e,o,E0,z0,ct,yt,1.32,1.04,1.44);const[Lt,ft]=$t(23.1,1);C1(e.yellowBin,e,o,Lt,ft,ct,yt,1.32,1.04,1.44);const[jt,Ht,b0]=o1.containers.size,c0=Math.atan2(49.6-48.9,-6.6- -8),G0=Math.cos(c0),N0=Math.sin(c0);for(const[e0,It]of o1.containers.centres)C1(e.greyBin,e,o,e0,It,G0,N0,jt,Ht,b0);{const[e0,It]=Ba,bt=rt(e0,It),N=o(e.blueBollard),X=o(e.base.ironBlack);zt(X,at(e0,bt-.14,It),at(e0,bt+.04,It),.155,.148,14),zt(N,at(e0,bt+.02,It),at(e0,bt+.72,It),.14,.14,14),zt(N,at(e0,bt+.72,It),at(e0,bt+.78,It),.14,.095,14)}}}function O3(e,o){const t=new ho;t.name="X3";const n=_3(e),s=new Map;function a(c){let h=s.get(c);return h||(h=new L0,s.set(c,h)),h}D3(n,a,o),E3(n,a),$3(n,a);for(const[c,h]of s){if(h.vertexCount===0)continue;const u=new U0(h.build(),c);u.receiveShadow=!0,u.castShadow=c!==o&&c!==n.asphalt&&c!==n.asphaltStripe&&c!==n.disabledBlue&&c!==n.laneConcrete&&c!==n.gravel,u.name="X3-"+(c.name||"mesh"),t.add(u)}return t}function Y3(e,o){const t=l0(2446),n=o(e.bark),s=o(A0({key:"e1-garden",params:{side:_o},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),a=la(t,.65,(f,r,i,d,w)=>zt(n,f,r,i,d,w),(f,r,i,d,w,x,v)=>{const m=new ot(-Math.sin(r),0,Math.cos(r)).multiplyScalar(d*.5),y=f.clone().add(new ot(Math.cos(r)*i,w-x,Math.sin(r)*i)),M=f.clone().lerp(y,.48);M.y+=x*.26,s.seed=v,s.quad(we(f),we(M.clone().add(m)),we(y),we(M.sub(m)))}),{pollardedTree:c,floweringShrub:h,lantern:u}=zn.furtherNorthLawn,l=D0(c.s,c.o,oe+1.78);zt(n,D0(c.s,c.o,oe),l,.21,.16,9);for(let f=0;f<7;f++){const r=D0(c.s+.48*Math.cos(f*2.4),c.o+.46*Math.sin(f*2.4),oe+2.25+t()*.44);zt(n,l,r,.11,.064,8),a.shrub(r,f,.42,.21)}a.shrub(D0(h.s,h.o,oe),h.s,h.height,h.radius,1.2);for(const f of[-1,1])a.climber(D0(104.2+f*.83,-4.35,oe),D0(104.2+f*.76,-4.38,1.43),D0(104.2+f*1.63,-4.39,1.83),1.25);const p=o(e.ironGreen);zt(p,D0(u.s,u.o,oe),D0(u.s,u.o,u.height+oe),.048,.033,10),zt(p,D0(u.s,u.o,u.height+oe),D0(u.s,u.o,u.height+oe+.08),.09,.2,8),zt(o(e.ceramicWhite),D0(u.s,u.o,u.height+oe+.08),D0(u.s,u.o,u.height+oe+.35),.15,.21,8),zt(p,D0(u.s,u.o,u.height+oe+.35),D0(u.s,u.o,u.height+oe+.55),.26,.017,8);const g=o(e.timberGreen);for(const f of zn.candelabraCacti.items){const r=D0(f.s,f.o,.88);zt(n,D0(f.s,f.o,-.36),r,f.trunkRadius,f.trunkRadius*.68,9);for(let i=0;i<22;i++){const d=i*2.4,w=(.12+.32*t())*f.spread,x=f.s+Math.cos(d)*w,v=f.o+Math.sin(d)*w*.68,m=D0(x,v,1.5+t()*.61),y=D0(x,v,f.height-.9*t());zt(g,r,m,.105,.086,6),zt(g,m,y,.091,.045,6);const M=D0(x+.19*Math.cos(d),v+.19*Math.sin(d),m.y+.35);zt(g,m,M,.071,.056,6),zt(g,M,D0(x+.19*Math.cos(d),v+.19*Math.sin(d),y.y-.26),.055,.027,6)}}return a}function X3(e,o){const t=new ho;t.name="E1";const n=new Map;function s(i){return n.has(i)||n.set(i,new L0),n.get(i)}function a(i,d,w){const[x,v]=be(i,d);return[x,w,v]}function c(i,d,w,x,v,m,y,M=y){Ze(s(i),[a(d,x,y),a(d,v,y),a(w,v,M),a(w,x,M)],0,m)}const h=s(o),u=[[wn,0],[wn+.5,-.012],[90.8,-.012],[93.1,oe-.014],[An,oe-.014]];for(let i=1;i<u.length;i++){const[d,w]=u[i-1],[x,v]=u[i];h.quad(a(d,-6,0),a(d,-5,w),a(x,-5,v),a(x,-6,0)),h.quad(a(d,-5,w),a(d,2,w),a(x,2,v),a(x,-5,v)),h.quad(a(d,2,w),a(d,3,0),a(x,3,0),a(x,2,v))}c(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const l=Zr();c(l,wn,$n,-.95,.95,-.4,0),c(l,$n,a1,On,.95,-.4,0,oe);for(const[i,d]of[$n,Hs[1],Hs[0]].entries()){const w=[Hs[1],Hs[0],a1][i],x=fn((d+w)/2,-.4);c(e.stucco,d,w,-.95,On,-.4,x-.032);const v=i===2?w:w-.085;c(l,d,v,-.95,On,x-.032,x),v<w&&c(e.junctionStone,v,w,-.95,On,x-.032,x)}c(l,a1,96.6,-.95,.95,-.4,oe),c(l,94.6,96.6,-2,-.95,-.4,oe),c(l,96.6,An,-.95,.95,-.4,oe),c(e.lawn,96.6,110.75,-4.8,-.95,-.4,oe);const p=ma.gardenWall;c(e.stucco,...rn(p.s),-4.76,-4.54,-.4,oe+p.heightStart,oe+p.heightEnd),c(e.stucco,...rn(p.s),-4.23,-4.07,-.4,oe+.15,oe+.38),c(e.stucco,wn,78.2,1.25,1.45,-.4,1.85),c(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+fn(93,.6));for(const i of[83.5,90]){c(e.timberDark,i-.47,i+.47,1.2,1.26,0,1.89);for(let d=0;d<8;d++)c(e.timber,i-.45+d*.114,i-.344+d*.114,1.18,1.21,.02,1.86)}for(let i=0;i<24;i++){const d=p.door.s-.575+i*.048,w=x=>Math.sqrt(Math.max(0,x*x-(d+.024-p.door.s)**2));c(e.painted,d,d+.048,-4.55,-4.46,oe,oe+1.58+w(.58)),Math.abs(d+.024-p.door.s)<.46&&c(e.timberDark,d,d+.047,-4.47,-4.44,oe,oe+1.49+w(.46))}const g=Y3(e,s);for(const i of hr.planters){const[d,w]=i.s;if(d<71||w>An)continue;const[x,v]=[...i.o].sort((M,k)=>M-k),m=M=>Math.max(fn(M,x),fn(M,v),fn(M,.5))+i.height,y=[d,$n,...Hs.slice().reverse(),w].filter(M=>M>=d&&M<=w);for(let M=1;M<y.length;M++){const k=y[M-1],z=y[M];c(e.painted,k,z,x,v,-.4,m(k),m(z));const b=Math.min(.055,(v-x)*.2);c(e.soil,k+.025,z-.025,x+b,v-b,-.38,m(k)+.006,m(z)+.006);const S=i.height>.3||i.id==="cervantes-alberto-corner-bed";S&&i.coping!=="brick"&&c(e.foliageCore,k+.008,z-.008,x+.074,v-.074,Math.min(m(k),m(z)),m(k)+.89,m(z)+.89);const T=Math.ceil((z-k)/.5);for(let q=0;q<T;q++){const E=(q+.5)/T,I=k+(z-k)*E,A=D0(I,(x+v)/2,m(k)*(1-E)+m(z)*E);g.shrub(A,I,i.coping==="brick"?.36:S?1.16:.44,Math.min(.315,(v-x)*.4),S?0:1.25)}}i.coping==="brick"&&c(e.terracotta,d,w,x-.015,x+.135,m(d),m(d)+.038)}const f=ma.seatPillar;c(e.stucco,...rn(f.s),-1.8,-.95,-.4,oe+f.seatHeight),c(e.stucco,...rn(f.s),-1.8,-1.37,oe+f.seatHeight,oe+f.pillarHeight),c(e.stucco,118.56,119.29,-1.8,-1.37,oe+f.pillarHeight,oe+f.crestHeight),c(e.painted,119.4,119.426,-1.753,-1.412,oe+.54,oe+1.28),c(e.coping,119.426,119.431,-1.723,-1.442,oe+.57,oe+1.25),c(e.ceramicBlue,118.82,119.03,-1.37,-1.346,oe+1.15,oe+1.36);const r=ma.brickSteps;for(let i=0;i<r.risers;i++){const d=-.95-i*.28,w=oe+r.totalRise*(i+1)/r.risers;c(e.painted,...rn(r.s),d-.28,d,-.4,w-.036);for(let x=0;x<6;x++){const v=r.s[0]+x*.126;c(e.terracotta,v,v+.124,d-.28,d+.015,w-.036,w)}}c(e.terracotta,...rn(r.s),-2.18,-1.79,-.4,oe+r.totalRise);for(const[i,d]of n){const w=new U0(d.build(),i);w.receiveShadow=!0,w.castShadow=i!==o,w.name="E1-"+i.name,t.add(w)}return t.add(O3(e,o)),t}function rn(e){return[e[0],e[1]]}function Z3({x0:e,x1:o,z0:t,z1:n}){const[s,a]=be(71.7,-6),[c,h]=be(123,-6),[u,l]=be(123,3),[p,g]=be(71.7,3),f=Math.min(n,to.z1),r=new Ps([[e,-n],[e,-t],[-118,-t],[c,-h],[s,-a],[p,-g],[u,-l],[-84,-34],[-84,-f],[o,-f],[o,-n]].map(([i,d])=>new qe(i,d)));return new Gi(r).rotateX(-Math.PI/2)}function K3(e){const o=new ho;o.name="D2";const t=A0({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function s(v){return n.has(v)||n.set(v,new L0),n.get(v)}function a(v,m,y=ks(v)){const[M,k]=Ks(v,m);return[M,y,k]}const c=[[-70,2],[-2,2],[...Ss(...be(2,-1.03))],[...Ss(...be(2,1.03))],[2,6.49],[44,6.49],[...Ss(...os(0,-1))],[...Ss(...os(0,1))],[...Ss(...os(0,3.6))],[51,2],[105,2]];for(let v=1;v<c.length;v++){const[m,y]=c[v-1],[M,k]=c[v];s(t).quadUV(a(m,-2.4),a(M,-2.4),a(M,k),a(m,y),[m,-2.4],[M,-2.4],[M,k],[m,y]),s(e.stucco).quad(a(m,y),a(M,k),a(M,k,0),a(m,y,0))}function h(v,m,y,M,k,z,b){const[S,T]=Ks((m+y)/2,(M+k)/2);s(v).obox(S,T,Y1.ax,Y1.az,y-m,k-M,z,b)}for(let v=-70;v<105;v++){const m=ks(v);h(e.painted,v,v+1,-2.46,-2.19,0,m+.12),h(e.stucco,v,v+1,-2.65,-2.4,m+.1,m+.42),h(e.foliageCore,v,v+1,-3.8,-2.36+.035*Math.sin(v*2),m+.4,m+1.96+.05*Math.sin(v))}const u=l0(2269),l=new ac(new Ro(1,1),e.foliageCore,352),p=new Ri;for(let v=0;v<16;v++){const m=-64+v*11+u()*3,y=6+u()*5;h(e.bark,m-.17,m+.17,-5.78,-5.44,0,y);for(let M=0;M<22;M++){const k=M*2.4,[z,b]=Ks(m+Math.min(2.4,M*.23)*Math.sin(k),-5.6+Math.min(2.4,M*.23)*Math.cos(k));p.position.set(z,y-1.6+u()*3.6,b),p.scale.set(1.1+u(),1.35+u()*1.7,1.1+u()),p.rotation.set(.22*u(),k,.33*u()),p.updateMatrix(),l.setMatrixAt(v*22+M,p.matrix)}}l.name="D2-west-screen",l.castShadow=l.receiveShadow=!0,o.add(l);for(const[v,m]of[[-160,-24],[50,180]])s(e.lawn).quad(a(v,-35,-.12),a(m,-35,-.12),a(m,48,-.12),a(v,48,-.12));for(const[v,m]of[[-70,-2],[51,105]])s(e.lawn).quad(a(v,2),a(m,2),a(m,6.5),a(v,6.5));for(const v of[-69,103])h(e.lawn,v-1,v+1,2,14,0,.78),h(e.foliageCore,v-1,v+1,2,14,.79,2.55);for(let v=2;v<44;v++){const m=ks(v);if(h(e.painted,v,v+1,6.46,6.58,0,m+.1),v>=3&&v<40){const y=M=>ks(M)-.23*$e((35.5-M)/16,0,1);Ze(s(e.lawn),[a(v,6.58,m+.04),a(v+1,6.58,ks(v+1)+.04),a(v+1,9.1,y(v+1)),a(v,9.1,y(v))],0,0)}}for(const[v,m]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[y]=Ss(v,m),M=6.78,k=ks(y);h(e.stucco,y-.14,y+.14,M-.14,M+.14,k-.04,k+.052);const z=(b,S,T,q)=>h(b,y-S,y+S,M-S,M+S,k+T,k+q);z(e.ironBlack,.1,0,.29),z(e.ironBlack,.049,.27,2.65),z(e.ironBlack,.17,2.65,2.72),z(e.lanternPane,.135,2.72,3.09);for(const b of[-.14,.14])for(const S of[-.14,.14])h(e.ironBlack,y+b-.013,y+b+.013,M+S-.013,M+S+.013,k+2.72,k+3.09);z(e.ironBlack,.2,3.09,3.15),z(e.ironBlack,.13,3.15,3.2)}for(const v of[-1,1]){const m=(S,T,q)=>{const[E,I]=be(S,T*v);return[E,q,I]},y=v<0?-2:2,M=m(2,1.08,.87),k=m(6.4,1.1,.94),z=a(y,6.49,.89),b=a(y,2,.87);if(v>0){const S=m(6.4,2.22,.938);Ze(s(e.lawn),[M,z,S,k],0,0)}else Ze(s(e.lawn),[b,M,k,z],0,0)}const[g,f]=vs,r=s(Vr());function i(v,m,y=Ir(v,m)){const[M,k]=os(v,m);return[M,y,k]}const d=s(e.painted),w=s(Hr()),x=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let v=1;v<x.length;v++){const m=x[v-1],y=x[v],M=X1(m),k=X1(y);if(r.quadUV(i(M,m),i(k,y),i(f,y),i(f,m),[M,m],[k,y],[f,y],[f,m]),y<=3.6){const z=(b,S)=>i(b,S,.88-.001*b);w.quad(z(qn,m),z(qn,y),z(k,y),v===1?z(k,y):z(M,m))}for(const[z,b]of[[M-.1,k-.1],[f,f]]){const S=(T,q)=>i(T,q,.93);d.quad(S(z,m),S(b,y),S(b+.1,y),S(z+.1,m)),d.quad(i(z,m,0),i(b,y,0),S(b,y),S(z,m)),d.quad(S(z+.1,m),S(b+.1,y),i(b+.1,y,0),i(z+.1,m,0)),v===1&&d.quad(i(z,m,0),S(z,m),S(z+.1,m),i(z+.1,m,0)),v===x.length-1&&d.quad(S(b,y),i(b,y,0),i(b+.1,y,0),S(b+.1,y))}}Ze(s(e.lawn),[i(0,5.3,.41),i(0,10,.41),i(2.9,10,.41),i(2.9,5.3,.41)],0,0),Ze(s(e.lawn),[i(0,3.6,.83),i(0,5.3,.83),i(g-.1,5.3,.83),i(g-.1,3.6,.83)],0,0),s(e.stucco).quad(i(g,5.3),i(g,5.3,0),i(f,5.3,0),i(f,5.3)),w.quad(i(0,3.6,.88),i(0,3.6,0),i(g-.1,3.6,0),i(g-.1,3.6,.88)),w.quad(i(0,1,0),i(0,3.6,0),i(0,3.6,.88),i(0,1,.88));for(const[v,m]of n){const y=new U0(m.build(),v);y.name="D2-"+v.name,y.receiveShadow=!0,y.castShadow=v!==t&&m!==r,o.add(y)}return o}function J3(e,o,t,n){const s=e.outline,a=s.length;function c(v,m){return s.map(([y,M],k)=>{const z=s[(k+a-1)%a],b=s[(k+1)%a],[S,T]=us(y-v*Math.sign(b[1]-z[1]),M+v*Math.sign(b[0]-z[0]));return[S,m,T]})}const h=e.height,u=e.wall,l=h-.052,p=c(.012,0),g=c(.012,h-.04),f=c(0,h-.04),r=c(0,h),i=c(u,h),d=c(u,l);function w(v,m,y){for(let M=0;M<a;M++){const k=(M+1)%a;v.quad(m[M],y[M],y[k],m[k])}}w(o,p,g),w(t,g,f),w(t,f,r),w(t,r,i),w(o,i,d);function x(v,m,y){const M=m.map(k=>v.vertex(k,[0,y,0],k[0],k[2]));for(const[k,z,b]of p1.triangulateShape(m.map(([S,,T])=>new qe(S,T)),[]))v.tri(M[k],M[y>0?b:z],M[y>0?z:b])}return x(n,d,1),x(o,p,-1),l}function Q3(e,o,t,n){const{width:s,bottom:a,height:c,projection:h,bars:u,mid:l,frame:p}=e;function g(d,w,x,v,m,y,M){const k=(z,b)=>{const[S,T]=Q(p,l+z,-b);return[S,M,T]};Ze(d,[k(w,m),k(w,v),k(x,v),k(x,m)],M-y)}const f=s/2,r=h,i=a+c;g(n,-f-.07,f+.07,0,r+.035,a-.055,a),g(o,-f,f,0,.038,a,i);for(const d of[-f,0,f])g(o,d-.025,d+.025,.038,.073,a,i);for(let d=a+.045;d<i-.05;d+=.088)for(const w of[-1,1]){const x=w*f/2;g(o,x-f/2+.028,x+f/2-.028,.038,.06,d,d+.078)}for(let d=0;d<u;d++){const w=-f+d*s/(u-1);g(t,w-.012,w+.012,r-.012,r+.012,a,i)}for(const d of[-1,1]){const w=d*f;g(t,w-.012,w+.012,r/2-.012,r/2+.012,a,i);for(const x of[a+.04,a+.48,i-.1])g(t,w-.016,w+.016,.065,r-.012,x,x+.03)}for(const d of[a+.04,a+.48,i-.1])g(t,-f-.025,f+.025,r+.012,r+.04,d,d+.03)}function t5(e,o){const t=new ho;t.name="MP2";const n=new Map;function s(p){return n.has(p)||n.set(p,new L0),n.get(p)}const a=new L0,c=s("bark");function h(p,g,f,r,i,d,w){const x=new ot(Math.cos(g),0,Math.sin(g)),v=new ot(-x.z,0,x.x);a.seed=w;const m=(y,M)=>we(p.clone().addScaledVector(x,f*y).addScaledVector(v,r*M).add(new ot(0,i*y-d*y*y-.26*r*Math.abs(M),0)));for(const y of[-1,1])a.quad(m(0,0),m(.48,0),m(.48,y),m(0,y*.03)),a.quad(m(.48,0),m(1,0),m(1,y*.035),m(.48,y))}for(const p of b2){const g=J3(p,s("stucco"),s("coping"),s("soilMound")),f=p.planting;for(let r=0,i=f.along[0];i<=f.along[1]+1e-6;i+=f.spacing,r++){const d=l0(Fs(p.id+"-"+r)),[w,x]=us(i,f.across),v=new ot(w,g-.009,x);if(f.kind==="mixed"&&r%2)for(let m=0;m<30;m++)h(v,m*2.4,.09+.16*d(),.012+.015*d(),.34+.37*d(),.075+.22*d(),.35+.35*d());else{const m=la(d,o,(M,k,z,b,S)=>zt(c,M,k,z,b,S),h),y=f.scale*(p.id==="south-lane-right-far-bed"&&r===0?.42:.68);m.shrub(v,d()*6.28,f.scale*f.heightScale*(.93+.16*d()),y)}}}for(const p of Pr)Q3(p,s("timberDark"),s("ironBlack"),s("terracotta"));const u=A0({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});u.side=_o;function l(p,g,f){const r=new U0(g.build(),f);r.name="MP2-"+p,r.castShadow=r.receiveShadow=!0,t.add(r)}l("leaves",a,u);for(const[p,g]of n)l(p,g,e[p]);return t.userData.dispose=()=>{t.removeFromParent();for(const p of t.children)p instanceof U0&&p.geometry.dispose();u.dispose()},t}const Rn={path:{points:[[-136.8,85.3],[-134.6,84.9],[-132,84.4],[-129,83.85],[-126.4,83.5],[-123.5,83.75],[-120.6,84.3],[-118.3,84.85]],width:1.6},sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[{paving:"terracotta",ring:[[.9,-.2],[12.3,-.2],[12.3,3],[.9,3]]}],lawns:[[[.9,3],[12.3,3],[12.6,.4],[17.2,5.8],[17.6,11.6],[11,7.3],[1.6,3.25]]],walls:[{points:[[1.4,4.33],[4,5.5],[7,6.85],[10.5,8.42]],height:.5,thickness:.18}],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4},{at:[8.6,5.7],height:6.6,crown:3.6}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[11.8,-.8],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"inferred",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["/map/ground.jpg"],trust:"Seen only on the aerial (Esri World Imagery): pale paving against the houses and green in front, behind the photographed hedge. Its paving and edges are inferred, so no furniture is drawn.",level:.02,patios:[{paving:"terracotta",ring:[[.6,-.2],[8.3,-.2],[8.3,2.8],[.6,2.8]]}],lawns:[[[.6,2.8],[6.5,2.8],[6.5,6.4],[5.7,7],[.4,4.5]]],walls:[],hedges:[],trees:[],furniture:[]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front gardens of the south row",confidence:"inferred",front:[[-116.64,101.87],[-124.08,106.29]],evidence:["/map/ground.jpg"],trust:"Seen only on the aerial, mostly in shade: green between the photographed hedge and the houses, with a narrow paved strip assumed at the doors.",level:.02,patios:[{paving:"terracotta",ring:[[.4,-.2],[7.8,-.2],[7.8,1.7],[.4,1.7]]}],lawns:[[[-1.6,1.8],[7.8,1.8],[7.4,6],[-1.7,6.5]]],walls:[],hedges:[],trees:[],furniture:[]}]};function vc(e){const[[o,t],[n,s]]=e.front,a=Math.hypot(n-o,s-t),c=(n-o)/a,h=(s-t)/a;return([u,l])=>[o+c*u-h*l,t+h*u+c*l]}const e5=Rn.sides.flatMap(e=>{const o=vc(e);return e.hedges.map(t=>({from:o(t.from),to:o(t.to),height:t.height+e.level,depth:t.depth}))}),o5=Rn.sides.flatMap(e=>{const o=vc(e);return e.trees.map(t=>({...t,at:o(t.at)}))}),Qn=Rn.path.points,s5=(e,o)=>Do(e,o,Qn)<Rn.path.width/2-.12;function n5(e){const o=new ho;o.name="MP1-patios";const t=new L0,n=new L0,s=new L0,a=new L0,c=new L0,h=new L0,u=new L0,l=i=>Qn.map(([d,w],x)=>{const[v,m]=Qn[Math.max(0,x-1)],[y,M]=Qn[Math.min(Qn.length-1,x+1)],k=Math.hypot(y-v,M-m);return[d-(M-m)/k*i,w+(y-v)/k*i]});n.horizontal([...l(Rn.path.width/2),...l(-1.6/2).reverse()],.014);for(const i of Rn.sides){const d=vc(i),w=i.level;for(const x of i.patios){const v=x.ring.map(d);(x.paving==="stone"?n:t).horizontal(v,w),w>.1&&v.forEach(([m,y],M)=>{const[k,z]=v[(M+1)%v.length];a.quad([m,0,y],[m,w,y],[k,w,z],[k,0,z]),a.quad([k,0,z],[k,w,z],[m,w,y],[m,0,y])})}for(const x of i.lawns)s.horizontal(x.map(d),w-.008);for(const x of i.walls){const v=x.points.map(d),m=x.thickness/2;Gn(a,v.map(([y,M],k)=>{const[z,b]=v[Math.max(0,k-1)],[S,T]=v[Math.min(v.length-1,k+1)],q=Math.hypot(S-z,T-b),E=-(T-b)/q*m,I=(S-z)/q*m;return{left:[y-E,M-I],right:[y+E,M+I],base:0,top:x.height}}))}for(const x of i.furniture){const[v,m]=d(x.at),[y,M]=d([x.at[0]+1,x.at[1]]);p(x,v,w,m,Math.atan2(M-m,y-v)+(x.turn??0))}}function p(i,d,w,x,v){const m=Math.cos(v),y=Math.sin(v),M=(b,S)=>[d+m*b-y*S,x+y*b+m*S],k=(b,S,T)=>{const[q,E]=M(b,S);return new ot(q,w+T,E)},z=(b,S,T,q,E,I,A,C=0)=>b.obox(...M(S,T),Math.cos(v+C),Math.sin(v+C),q,E,w+I,w+A);if(i.kind==="table"){z(u,0,0,1.3,.8,.71,.745);for(const S of[-.57,.57])for(const T of[-.33,.33])z(h,S,T,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,i.chairs).forEach(([S,T,q])=>{const E=Math.cos(q);z(u,S,T,.45,.42,.42,.45);for(const I of[-.21,.21])z(h,S+I,T+.19*E,.035,.035,0,.42),z(h,S+I,T-.2*E,.035,.035,0,.88),z(h,S+I,T,.045,.42,.62,.65);for(const I of[.58,.7,.8])z(u,S,T-.2*E,.4,.022,I,I+.075)})}else if(i.kind==="recliner"){c.seed=.3;const b=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let S=1;S<b.length;S++){const[T,q]=b[S-1],[E,I]=b[S],A=[k(T,-.24,q),k(T,.24,q),k(E,.24,I),k(E,-.24,I)].map(C=>[C.x,C.y,C.z]);c.quad(A[0],A[1],A[2],A[3]),c.quad(A[3],A[2],A[1],A[0]);for(const C of[-.26,.26])zt(h,k(T,C,q),k(E,C,I),.014)}for(const S of[-.28,.28])zt(h,k(-.42,S,.01),k(.3,S,.62),.014),zt(h,k(.4,S,.01),k(-.4,S,.62),.014),zt(h,k(-.42,S,.63),k(.32,S,.63),.02)}else if(i.kind==="parasol"){c.seed=i.color==="dark"?0:i.color==="cream"?.7:1;const b=8,S=2.62;z(h,0,0,.42,.42,0,.07),zt(u,k(0,0,.05),k(0,0,S+.06),.021);const T=(E,I)=>Array.from({length:b+1},(A,C)=>{const G=k(Math.cos(C*2*Math.PI/b)*E,Math.sin(C*2*Math.PI/b)*E,I);return[G.x,G.y,G.z]}),q=i.closed?[T(.03,S),T(.1,2.2),T(.14,1.45),T(.07,1.3)]:[T(.03,S),T(1.4,2.12),T(1.4,1.98)];for(let E=1;E<q.length;E++)for(let I=0;I<b;I++){const[A,C,G,W]=[q[E-1][I],q[E-1][I+1],q[E][I+1],q[E][I]];c.quad(A,C,G,W),c.quad(W,G,C,A)}if(!i.closed)for(let E=0;E<b;E++){const[I,A,C]=q[1][E];zt(u,k(0,0,1.95),new ot(I,A-.02,C).lerp(k(0,0,S-.04),.45),.009)}}}const g=A0({key:"patio-stone",surface:`${wr}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),f=A0({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed); s.rough=.9;
  return s;
}`}),r=(i,d,w,x=!0)=>{if(!d.idx.length)return;const v=new U0(d.build(),w);v.name="MP1-patio-"+i,v.castShadow=x,v.receiveShadow=!0,o.add(v)};return r("tiles",t,e.terracotta,!1),r("stone",n,g,!1),r("lawns",s,e.lawn,!1),r("walls",a,e.painted),r("cloth",c,f),r("frames",h,e.lounger),r("wood",u,e.timber),o}const Za=.026,ti=46,Cs=ti*Za/2;function a5(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const n=t.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new na(t);s.colorSpace=cc;const a=J1(s,new y0(.95,.94,.89),"W1-letters"),c=[],h=[],u=[];let l=13.21,p=0;for(const r of"CALLE DE MIGUEL"){if(r===" "){l-=.09;continue}n.fillText(r,(p+.5)*116,149,88),o("ironBlack",l-.04,l+.04,.97,.991,1.976,2.15);for(const[d,w]of[[0,1],[1,1],[0,0],[1,0]])c.push(...we(D0(l+(.5-d)*.079,.968,2.063+(w-.5)*.167))),h.push((p+d)*116/1536,w);const i=p*4;u.push(i,i+2,i+1,i+2,i+3,i+1),l-=.085,p++}const g=new jo;g.setAttribute("position",new ye(c,3)),g.setAttribute("uv",new ye(h,2)),g.setAttribute("aSeed",new ye(new Array(c.length/3).fill(0),1)),g.setIndex(u),g.computeVertexNormals(),a.side=_o;const f=new U0(g,a);f.name="W1-sign",f.receiveShadow=!0,e.add(f)}function c5(e,o,t,n){const s=t("ironBlack"),a=t("ironGreen");function c(l,p,g,f){const r=f/2;o("lanternPane",l-r*.82,l+r*.82,p-r*.82,p+r*.82,g,g+f*1.32);for(const d of[-1,1])for(const w of[-1,1]){const x=D0(l+d*r*.78,p+w*r*.78,g),v=D0(l+d*r,p+w*r,g+f*1.35);zt(s,x,v,.01),zt(s,v,D0(l,p,g+f*1.87),.018)}o("ironBlack",l-r*.86,l+r*.86,p-r*.86,p+r*.86,g-.014,g+.014),o("ironBlack",l-r*1.15,l+r*1.15,p-r*1.15,p+r*1.15,g+f*1.31,g+f*1.36);const i=(d,w,x)=>we(D0(l+(d===0||d===3?-w:w),p+(d<2?-w:w),g+f*x));for(let d=0;d<4;d++){const w=(d+1)%4;s.quad(i(w,r*1.15,1.36),i(d,r*1.15,1.36),i(d,.018,1.86),i(w,.018,1.86))}zt(s,D0(l,p,g+f*1.72),D0(l,p,g+f*2.07),.035,.012)}function h(l,p,g,f,r){const i=l-g/2,d=l+g/2;o("painted",i-.055,d+.055,p-.19,p+.08,f-.19,f),o("terracotta",i-.05,d+.05,p-.205,p+.12,f,f+.032),o("painted",i-.07,d+.07,p-.18,p+.08,r,r+.085),o("painted",i-.105,d+.105,p-.21,p+.04,r+.085,r+.14);const w=Math.round(g/.109);for(let x=0;x<=w;x++){const v=i+x*g/w;o("ironGreen",v-.009,v+.009,p-.169,p-.15,f+.03,r)}for(const x of[f+.08,f+.48,f+.56,r-.55,r-.47,r-.04]){o("ironGreen",i-.012,d+.012,p-.178,p-.153,x,x+.021);for(const v of[i,d])o("ironGreen",v-.011,v+.011,p-.16,p+.06,x,x+.021)}}n.forEach(({s:l,face:p,width:g,sill:f,head:r},i)=>{if(i)for(const w of[-1,1]){const x=l+w*g*.25;o("timberBench",x-g*.245,x+g*.245,p+.077,p+.122,f,r);for(const v of[-1,1]){const m=x+v*(g*.25-.032);o("timberDark",m-.029,m+.029,p+.047,p+.079,f,r)}for(let v=f+.09;v<r-.05;v+=.055)o("timberDark",x-g*.25+.061,x+g*.25-.061,p+.064,p+.08,v,v+.043)}if(!i){o("timberBench",l-.405,l+.405,p+.092,p+.122,f,r),o("timber",l-.322,l+.322,p+.07,p+.092,f+.092,r-.1),o("timberBench",l-.295,l+.295,p+.062,p+.07,f+.123,r-.128);for(const x of[-1,1]){const v=l+x*.37;o("timberDark",v-.036,v+.036,p+.035,p+.1,f,r)}for(let x=0;x<48;x++){const v=l-.48+x*.02;o("painted",v,v+.02,p-.064,p+.014,f-.15-.045*Math.sin(Math.PI*(x%12)/12),f)}o("terracotta",l-.5,l+.5,p-.052,p+.119,f-.044,f+.011);for(const x of[-1,1]){const v=l+x*(g/2+.055);o("painted",v-.055,v+.055,p-.047,p+.02,f-.14,r+.043)}const w=[[l-Cs,r]];for(let x=0;x<ti;x++){const v=x*Za-Cs,m=l+((x+1)*Za-Cs),y=2.59+.122*Math.cos(5.1*v);w.push([l+v,y],[m,y]),o("painted",l+v,m,.804,1.32,y-.006,y+.065),o("coping",l+v,m,.846,.99,y-.043,y-.005)}w.push([l+Cs,r]),Ya(t("stucco"),Zs,.985,1.26,w);return}o("stucco",l-g/2,l+g/2,p,p+.047,f,f+.49),o("stucco",l-g/2,l+g/2,p,p+.047,r-.23,r),o("terracotta",l-g/2,l+g/2,p-.02,p+.06,f+.49,f+.515),o("stucco",l-g/2-.035,l+g/2+.035,p-.148,p+.005,0,f-.19),o("painted",l-g/2-.05,l+g/2+.05,p-.175,p-.14,0,.756),h(l,p,g,f,r),o("timberDark",l-.48,l+.48,p-.011,p+.025,4.18,5.54),h(l,p,.96,4.18,5.54);const d=l+.99;o("ironBlack",d-.05,d+.05,p-.045,p+.02,2.42,2.86),zt(s,D0(d,p,2.56),D0(d,p-.45,2.56),.017);for(let w=0;w<22;w++){const x=v=>D0(d,p-.22+.17*Math.cos(v),2.44+.12*Math.sin(v));zt(s,x(w*.237),x((w+1)*.237),.008)}for(const w of[.093,.303]){const x=v=>D0(d,p-w+.072*Math.cos(v)*(1-v/10),2.485+.067*Math.sin(v)*(1-v/10));for(let v=0;v<20;v++)zt(s,x(.3*v),x(.3*(v+1)),.006)}c(d,p-.44,2.565,.225)}),a5(e,o);for(const[l,p,g]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",l,p,g-.032,g,3.52,3.6),o("stucco",l,p,g-.12,1.93,6.23,6.36),o("coping",l,p,g-.19,g-.12,6.29,6.36);const f=Math.ceil((p-l)/.166);for(let r=0;r<f;r++){const i=l+(r+.5)*(p-l)/f;zt(t("roof"),D0(i,g-.2,6.39),D0(i,1.95,6.54),.083,.071,10)}}zt(t("painted"),D0(19.63,1.046,.59),D0(19.63,1.046,6.28),.044);for(const l of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,l,l+.029),zt(a,D0(19.63,1.046,l),D0(19.63,1.046,l+.029),.05,.05,10);for(let l=0;l<30;l++){const p=-1.93+l*.031,g=2.02+.14*Math.sin(l*Math.PI/30);o("stucco",8.84,9.16,p,p+.031,1.97,g),o("painted",8.8,9.2,p,p+.031,g-.01,g+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),zt(a,D0(9.58,-1.88,1.05),D0(9.58,-1.88,3.58),.057,.034,10),zt(a,D0(9.58,-1.88,1.05),D0(9.58,-1.88,1.37),.14,.07,10),c(9.58,-1.88,3.57,.29);for(let l=0;l<=30;l++){const p=-.905+l*.0314;o("steel",10.046,10.152,p,p+.006,.577,.581)}for(let l=0;l<3;l++)for(let p=0;p<2;p++)o("ironBlack",10.11+l*.06,10.14+l*.06,-1.26+.11*p,-1.17+.11*p,.578,.581);function u(l,p,g,f,r,i){const d=(v,m)=>we(D0(v,m,mn(v)+i)),w=[d(p,f),d(p,r),d(g,r),d(g,f)];t(l).quad(w[0],w[1],w[2],w[3]);const x=i<=.005?i+.001:i-.0049;for(let v=0;v<4;v++){const m=w[v],y=w[(v+1)%4];t(l).quad([m[0],m[1]-x,m[2]],[y[0],y[1]-x,y[2]],y,m)}}u("ironBlack",8.51,8.89,-.514,-.124,.003),u("pot",8.52,8.88,-.503,-.137,.005);for(let l=0;l<19;l++)u("terracotta",8.535+.018*l,8.539+.018*l,-.49,-.15,.006);u("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[l,p,g,f]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const r=p-f/2,i=p+f/2,d=l-g/2,w=l+g/2;if(u("ironBlack",d,w,r,i,.003),u(l<15?"coping":"ironGreen",d+.012,w-.012,r+.012,i-.012,.005),l>15){for(let x=r+.025;x<i-.018;x+=.016)u("ironBlack",d+.018,w-.018,x,x+.005,.0065);if(l<29)for(let x=d+.025;x<w-.018;x+=.022)u("ironBlack",x,x+.004,r+.018,i-.018,.0075);for(const x of[-.019,.019])u("ironBlack",l-.01,l+.01,p+x-.015,p+x+.015,.009)}else u("ironBlack",l-.013,l+.013,p-.011,p+.011,.007)}}const er=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function r5(e,o){const t=new ho;t.name="W1";const n=new Map;function s(i){return n.has(i)||n.set(i,new L0),n.get(i)}const a=(i,d,w)=>{const[x,v]=i===ca?lc(d):be(i,d);return[x,w,v]},c=(i,d,w,x,v,m,y)=>{if(i==="coping"){Ze(s(i),[a(d,x,y),a(d,v,y),a(w,v,y),a(w,x,y)],y-m);return}const[M,k]=be((d+w)/2,(x+v)/2);m>0&&s(i).quad(a(d,x,m),a(w,x,m),a(w,v,m),a(d,v,m)),s(i).obox(M,k,Zs.ax,Zs.az,w-d,v-x,m,y)};function h(i,d,w,x=!0){const v=new U0(d.build(),w);v.name=i,v.receiveShadow=!0,v.castShadow=x,t.add(v)}const u=new L0;for(let i=1;i<Sn.length;i++){const[d,w]=Sn[i-1],[x,v]=Sn[i],m=i===4?1.12:1.03;u.quad(a(d,-m,w),a(d,m,w),a(x,m,v),a(x,-m,v));for(const y of[-1,1]){if(y<0&&d===10.1)continue;const M=m*y,k=[a(d,M,0),a(x,M,0),a(x,M,v),a(d,M,w)];y<0&&k.reverse(),s("stucco").quad(k[0],k[1],k[2],k[3])}}const l=s("stucco");u.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),l.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function p(i,d,w,x){l.quad(a(i,d,0),a(i,w,0),a(i,w,x),a(i,d,x))}p(2,-1.03,1.03,.85),p(11.5,-1.12,-1.5,.57),p(11.5,1.03,1.12,.57),h("W1-paving",u,o,!1),c("stucco",6.4,10.09,1,1.1,0,.98),c("lawn",6.4,9.99,1.1,2.22,0,.938),c("painted",9.99,10.09,1.1,2.22,0,.98),c("stucco",6.4,9.12,-2.38,-1.01,0,1.05),c("stucco",9.12,10.1,-1.11,-1.01,0,1.055),c("stucco",10,10.1,-2.38,-1.11,0,1.055),c("lawn",9.12,10,-2.38,-1.11,0,1.018),c("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),c("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),c("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),c("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),c("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const i of[-1,1]){const d=i<0?-1.08:.99,w=d+.09,x=s("painted"),v=mn(2)+.023,m=mn(6.4)+.023;x.quad(a(2,d,v),a(2,w,v),a(6.4,w,m),a(6.4,d,m));for(const[y,M,k]of[[2,6.4,w],[6.4,2,d]])x.quad(a(y,k,0),a(M,k,0),a(M,k,mn(M)+.023),a(y,k,mn(y)+.023));x.quad(a(2,d,0),a(2,w,0),a(2,w,v),a(2,d,v)),x.quad(a(6.4,w,0),a(6.4,d,0),a(6.4,d,m),a(6.4,w,m))}c("ironBlack",10.045,10.155,-.91,.045,.565,.578),c("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),c("stucco",11.5,13.5,-2.11,-1.89,0,2.3),c("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const g=(i,d,w,x)=>({left:be(i,d),right:be(i,w),base:0,top:x});Gn(s("painted"),[g(11.5,-.99,-.91,.707),g(24.95,-.99,-.91,.707),g(25.78,-.878,-.758,.8)]),Gn(s("soil"),[g(11.5,-1.9,-.94,.69),g(24.95,-1.9,-.94,.69),g(25.78,-1.9,-.82,.69),g(29.65,-1.9,-.82,.69)]),c("painted",11.49,11.6,-1.89,-.99,0,.707),c("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),c("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),c("coping",11.49,11.75,.96,3.31,2.49,2.535),c("coping",11.75,13.652,.96,1.29,2.49,2.535),c("coping",14.848,15.42,.96,1.29,2.49,2.535);function f(i,d,w,x){const{s:v,face:m,width:y,sill:M,head:k}=er[i],z=v-y/2,b=v+y/2,S=i===0?1.26:1.91;i===0?Ya(s("stucco"),Zs,m,S,[[d,0],[w,0],[w,x],[v+Cs,x],[v+Cs,k],[b,k],[b,M],[z,M],[z,k],[v-Cs,k],[v-Cs,x],[d,x]]):Ya(s("stucco"),Zs,m,S,[[d,0],[w,0],[w,x],[d,x]],[[[z,M],[b,M],[b,k],[z,k]]]),c("timberDark",z,b,m+.12,m+.18,M,k),i&&c("painted",d,w,m-.05,m,0,.81)}f(0,11.52,15.42,2.49),f(1,15.42,19.72,6.26),f(2,19.72,25.65,6.26),c("stucco",11.52,11.72,1.26,3.28,0,2.49);const r=new U0(new yo(.48,1.05,Ts.soil,20),e.soilMound);r.name="W1-Musa-bed",r.position.set(Ts.x,Ts.soil/2,Ts.z),r.receiveShadow=!0,t.add(r),c5(t,c,s,er),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(i=>{var d;i instanceof U0&&(i.geometry.dispose(),(i.name.startsWith("banana-")||i.name==="W1-sign")&&((d=i.material.map)==null||d.dispose(),i.material.dispose()))})};for(const[i,d]of n)h("W1-"+i,d,e[i]);return t}const Ns=.051;function i5(e){const o=new ho;o.name="Eva-steps",o.position.set(Po.ox,0,Po.oz),o.rotation.y=Math.atan2(-Po.az,Po.ax);const t=new L0,n=new L0,[s,a]=ne.across;ne.risers.forEach((u,l)=>{const p=ne.risers[l+1]??ne.end,g=.5*(l+1)/ne.risers.length,f=g-Ns;t.box(u,0,s,p,f,a),n.box(u,f,s,u+Ns,g,a),n.quad([u+Ns,f,s],[u+Ns,g,s],[p,g,s],[p,f,s]),n.quad([p,f,a],[p,g,a],[u+Ns,g,a],[u+Ns,f,a]),n.quad([p,f,s],[p,g,s],[p,g,a],[p,f,a])});function c(u,l,p){const g=(d,w)=>t.vertex([d,w,u],[0,0,p],d,w),f=g(0,0),r=g(l,0),i=g(l,.5*l/ne.end);t.tri(f,p>0?r:i,p>0?i:r)}c(-.64,ne.end,-1),c(s,ne.risers[0],1);for(const[u,l]of[[-1.05,-.64],[a,1.05]])t.quad([ne.end,0,u],[ne.end,0,l],[ne.end,.5,l],[ne.end,.5,u]);const h=A0({key:"eva-stone",surface:`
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
}`});for(const u of[new U0(t.build(),e.painted),new U0(n.build(),h)])u.name=u.material===h?"Eva-stone":"Eva-risers",u.castShadow=u.receiveShadow=!0,o.add(u);return o}const ta=Wa.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),l5="elena-south-lawn-west-wall",Vs=(e,o)=>Q0(e,[o[0]-e[0],o[1]-e[1]]),F1=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function ys(e){return(o,t,n,s,a,c,h)=>{const[u,l]=Q(e,(t+n)/2,(s+a)/2);o.obox(u,l,e.ax,e.az,Math.abs(n-t),Math.abs(a-s),c,h)}}function qa(e,o,t,n){for(let s=1;s<o.length;s++){const a=o[s-1],c=o[s];ys(Vs(a,c))(e,-.012,F1(a,c)+.012,-t/2,t/2,0,n)}}function Da(e,o,t,n,s=!1,a=!1,c){const h=t/2,u=Math.min(.02,h*.68),l=o.map(([r,i])=>new qe(r,i)),p=[],g=(r,i,d=0)=>{const w=[];c!==void 0&&(d=Math.max(d,c-n));const x=(v,m,y,M)=>w.push(e.vertex([r.x-i.y*v,m>0?m+d:0,r.y+i.x*v],[-i.y*y,M,i.x*y],v,m));x(-h,0,-1,0);for(const v of[-1,1])for(let m=0;m<=5;m++){const y=(v<0?m:5-m)*Math.PI/10;x(v*(h-u+u*Math.cos(y)),n-u+u*Math.sin(y),v*Math.cos(y),Math.sin(y))}x(h,0,1,0),p.push(w)},f=l.length;l.forEach((r,i)=>{const d=r.clone().sub(l[(i+f-1)%f]).normalize(),w=l[(i+1)%f].clone().sub(r).normalize();if(!s&&(i===0||i===f-1)){if(g(r,i===0?w:d,a&&i===0?K0:0),a&&i===0){const M=v0(B0,r.x,r.y)[0],k=w.x*B0.ax+w.y*B0.az;g(r.clone().addScaledVector(w,(eo-M)/k),w,K0)}return}const x=Math.atan2(d.cross(w),d.dot(w));if(Math.abs(x)<.001){g(r,w);return}const v=h+.006,m=r.clone().addScaledVector(d,-v*Math.tan(Math.abs(x)/2)),y=m.clone().addScaledVector(new qe(-d.y,d.x),Math.sign(x)*v);for(let M=0;M<=10;M++){const k=x*M/10,z=m.clone().rotateAround(y,k),b=a&&i===1?K0*v0(B0,z.x,z.y)[0]/eo:0;g(z,new qe(Math.cos(d.angle()+k),Math.sin(d.angle()+k)),b)}}),s&&p.push(p[0]);for(let r=1;r<p.length;r++){const i=p[r-1],d=p[r];for(let w=1;w<i.length;w++)e.tri(i[w-1],i[w],d[w]),e.tri(i[w-1],d[w],d[w-1])}if(!s)for(const r of[p[0].slice().reverse(),p[p.length-1]]){const i=r.map(x=>e.pos.slice(x*3,x*3+3)),d=new ot().subVectors(new ot(...i[1]),new ot(...i[0])).cross(new ot().subVectors(new ot(...i[i.length-1]),new ot(...i[0]))).normalize(),w=i.map(x=>e.vertex(x,[d.x,d.y,d.z],0,x[1]));for(let x=2;x<w.length;x++)e.tri(w[0],w[x-1],w[x])}}function h5(e){const{s:o,o:t}=Is.lamp,n=(a,c)=>Q(Re,o+a,t+c),s=(a,c,h=16,u=[0,0])=>{const l=c.map(([g,f])=>Array.from({length:h},(r,i)=>{const d=.081+(g-2.802)*.045/.333,w=(i+.5)*2*Math.PI/h,x=h===4?Math.SQRT2:1,[v,m]=n(f*x*Math.cos(w)+u[0]*d,f*x*Math.sin(w)+u[1]*d);return[v,g,m]})),p=(g,f)=>a.horizontal(l[g].map(([r,,i])=>[r,i]),c[g][0],f);p(0,!1);for(let g=1;g<l.length;g++)for(let f=0;f<h;f++){const r=(f+1)%h;a.quad(l[g-1][f],l[g][f],l[g][r],l[g-1][r])}p(l.length-1,!0)};s(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(e.glass,[[2.802,.081],[3.135,.126]],4);for(const a of[-1,1])for(const c of[-1,1])s(e.ironB,[[2.797,.008],[3.14,.009]],4,[a,c]);s(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function f5(e,o,t,n,s){const a=new L0;for(const ft of ta)a.horizontal(ft,.098);const c=new U0(a.build(),o.lawn);c.name="elena-junction-lawns",c.receiveShadow=!0,t.add(c);const h=new L0;for(const ft of Wa.borders){const jt=ft.id==="cervantes-elena-lawn-1-curb",Ht=jt?[ta[0][3],...ft.points]:ft.points;Da(h,Ht,.106,.145,!1,jt)}const u=Wa.regions.find(ft=>ft.id==="cervantes-lawn-door-path");e.terra.horizontal(u.ring,.006);for(const ft of Rs.planters)Da(h,ft.ring,ft.wall,ft.height,!0);const l=Q0(Ee.origin,Ee.along),p=Ee.steps[0],[g,f]=v0(B0,...Q(l,p.width/2+.07,p.back)),r=.235,i=(Ee.bed.height-r)*eo/K0;Da(h,[[5.02,.85],[i,.85],[g,.85],[g,f]].map(([ft,jt])=>Q(B0,ft,jt)),.14,r,!1,!0,Ee.bed.height);const w=new U0(h.build(),o.lawnLime);w.name="elena-lawn-lime",w.receiveShadow=w.castShadow=!0,t.add(w);const x=(ft,jt,Ht,b0,c0)=>{const G0=ys(ft),N0=jt-Ht/2,e0=jt+Ht/2,It=Math.sign(c0);for(let bt=0;bt<10;bt++){const N=N0+Ht*bt/10;G0(e.timberDark,N,N+Ht/10-.004,c0,c0+It*.033,.07,b0)}for(const bt of[N0-.09,e0])G0(e.painted,bt,bt+.09,c0,c0+It*.085,0,b0+.12);G0(e.painted,N0-.1,e0+.1,c0,c0+It*.12,b0,b0+.12),G0(e.terra,N0-.04,e0+.04,c0,c0+It*.2,0,.1),G0(e.ironB,e0-.17,e0-.08,c0+It*.03,c0+It*.094,1,1.046)};for(const ft of N1.walls.filter(jt=>jt.id.startsWith("elena-south-")))for(let jt=1;jt<ft.points.length;jt++){const Ht=ft.points[jt-1],b0=ft.points[jt],c0=Vs(Ht,b0),G0=F1(Ht,b0),N0=ft.thickness/2,e0=ys(c0),It=ft.id==="elena-south-mouth-patio-wall"&&jt===1,bt=It?.765:0,N=It?.142:0;if(It&&e0(e.painted,0,G0,-N0,N0,0,N),e0(e.painted,bt,G0,-N0,N0,N,ft.height),e0(e.painted,bt-.025,G0+.025,-N0-.03,N0+.03,ft.height,ft.height+.065),It){const X=N0+.03;e.painted.horizontal([Q(c0,bt-.025,-X),Q(c0,G0+.025,-X),Q(c0,G0+.025,X),Q(c0,bt-.025,X)],ft.height,!1)}for(const X of ft.doors){const[st]=v0(c0,X.at[0],X.at[1]);st>0&&st<G0&&x(c0,st,X.width,X.height,-N0)}for(const X of Is.climbers.filter(st=>st.wall===ft.id&&st.segment===jt-1)){const st=X.side==="west"?1:-1;s.push({p:Q(c0,X.from,st*N0),q:Q(c0,X.to,st*N0),n:[st*c0.cx,st*c0.cz],top:X.height+.24,base:X.height*.46})}if(ft.id===l5&&jt===1){const X=Is.sign;[...X.plaques].reverse().forEach((st,ut)=>{const[St,vt]=Q(c0,X.from+X.plaqueWidth/2+ut*(X.plaqueWidth+X.gap),-N0);n.push({x:St,z:vt,y:X.y,nx:-c0.cx,nz:-c0.cz,text:st,w:X.plaqueWidth,h:X.plaqueHeight,darkTiles:!0})})}}for(const ft of Is.facade){const jt=ys(Vs(ft.face[0],ft.face[1]));for(const Ht of ft.boxes)jt(e.painted,Ht.along[0],Ht.along[1],-Ht.out[1],-Ht.out[0],Ht.y[0],Ht.y[1])}const v=Rs.planters.find(ft=>ft.id==="elena-south-east-bed-mouth");e.coir.horizontal(v.ring,.108),h5(e);const{wall:m,pergola:y,steps:M}=es,[k,z]=m.points,b=Vs(k,z);qa(e.painted,m.points,m.thickness,m.height),qa(e.painted,m.points,m.thickness+.05,.14),x(b,m.door.along,m.door.width,m.door.height,m.thickness/2);const[S,T]=y.points,q=Vs(S,T),E=F1(S,T),I=ys(q),A=y.depth/2,C=y.width/2;for(const ft of[0,E])I(e.ironG,ft-C/2,ft+C/2,-.05,.05,0,y.height),I(e.ironG,ft-C,ft+C,-.08,.08,0,.18),I(e.painted,ft-C,ft+C,-A,A,y.height-.1,y.height+.04);const G=new Ps;G.moveTo(-.1,0),G.quadraticCurveTo(E/2,.36,E+.1,0),G.lineTo(E+.1,.13),G.quadraticCurveTo(E/2,.49,-.1,.13),G.closePath();const W=new Us(G,{depth:.094,bevelEnabled:!1,curveSegments:24});W.rotateY(-Math.atan2(q.az,q.ax));for(const ft of[-A,0,A-.094]){const jt=new U0(W,o.painted),[Ht,b0]=Q(q,0,ft);jt.position.set(Ht,y.height,b0),jt.castShadow=jt.receiveShadow=!0,t.add(jt)}for(let ft=0;ft<=12;ft++){const jt=ft/12,Ht=y.height+.105+.18*(1-(2*jt-1)**2);I(e.timberDark,jt*E-.022,jt*E+.022,-A-.06,A+.06,Ht,Ht+.05)}const D=pn.planter,_=Ka;qa(e.painted,[..._,_[0]],D.wall,D.height),e.coir.horizontal(_,D.height-.025);const j=ys(g1);j(e.painted,0,M.risers[0],-.41,.41,-.04,.005),M.risers.forEach((ft,jt)=>{const Ht=M.risers[jt+1]??M.end,b0=hs*(jt+1)/M.count;j(e.painted,ft,Ht,-.41,.41,0,b0),j(e.terra,ft+.065,Ht,-.39,.39,b0,b0+.004)});const F=ys(Po),B=as.gatewayAlong,U=as.opening/2,tt=.51+as.height;for(const ft of[-1,1]){F(e.painted,B-.15,B+.15,ft*U,ft*(U+as.pierWidth),0,tt);for(let jt=0;jt<=9;jt++){const Ht=B-.95+jt*.09;F(e.ironG,Ht-.01,Ht+.01,ft*.816,ft*.842,.54,tt-.08)}for(const jt of[.54,.73,1.52,tt-.3,tt-.1])F(e.ironG,B-.97,B-.12,ft*.807,ft*.85,jt,jt+.03)}F(e.painted,B-.15,B+.15,-U-as.pierWidth,U+as.pierWidth,tt,tt+as.headHeight),F(e.painted,B-.2,B+.2,-U-.33,U+.33,tt+as.headHeight,tt+as.headHeight+.07);const O=pn.gateway,[K,ct]=O.points,yt=Vs(K,ct),dt=ys(yt),Zt=Vs(pn.lane.from,pn.lane.to),$t=-v0(Zt,...K)[1]/(yt.ax*Zt.cx+yt.az*Zt.cz),[E0,z0]=O.opening.map(ft=>$t+ft),Lt=O.pier;dt(e.painted,0,E0,-.125,.125,0,O.height),dt(e.painted,z0,F1(K,ct),-.125,.125,0,O.height);for(const ft of[E0-Lt.width,z0])dt(e.painted,ft,ft+Lt.width,-.37/2,Lt.depth/2,0,Lt.height);dt(e.painted,E0,z0,-.125,.125,O.height,Lt.height),dt(e.painted,E0-.46,z0+.46,-.23,.23,Lt.height,Lt.height+.1);for(let ft=0;ft<14;ft++)dt(e.ironB,z0-.042,z0,.11+ft*.106,.126+ft*.106,.05,1.95);for(const ft of[.05,.88,1.92])dt(e.ironB,z0-.046,z0,.11,1.51,ft,ft+.04)}const Ka=[...pn.planter.ring,...es.cap.ring.slice(1,-1).reverse()];function d5(e){const o=q0+.3,t=q0+d1+.12,n=sn/2+.04;for(const{side:s,bays:a}of Dn){const c=(h,u,l,p,g,f,r)=>{const[i,d]=Q(p0,(u+l)/2,s*(p+g)/2);h.obox(i,d,p0.ax,p0.az,l-u,g-p,f,r),f>0&&h.horizontal(ge(p0,u,l,s*p,s*g),f,!1)};for(const h of a)c(e.stucco,h-n-.005,h+n+.005,o-.005,t+.005,ps-.005,5.8),c(e.stucco,h-n-.005,h+n+.005,t-.06,t+.005,0,ps);c(e.stucco,.003,1.02,o-.005,q0+1.005,ps-.005,5.76),c(e.painted,-.32,.035,q0-.115,o+.018,0,.74),c(e.painted,-.33,.048,q0-.126,o+.028,.74,.776)}}class To{constructor(o,t,n=!0){Ot(this,"mats",[]);Ot(this,"cols",[]);this.geo=o,this.mat=t,this.cast=n}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new ac(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)t.setMatrixAt(n,this.mats[n]),t.setColorAt(n,this.cols[n]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function q1(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],n=[],s=[];for(const[h,u]of o)t.push(h,u,-Math.abs(h)*.35),n.push(h/e+.5,u),s.push(0,0,1);const a=[];for(let h=1;h<o.length-1;h++)a.push(0,h,h+1);const c=new jo;return c.setAttribute("position",new ye(t,3)),c.setAttribute("normal",new ye(s,3)),c.setAttribute("uv",new ye(n,2)),c.setIndex(a),c.computeVertexNormals(),c}function _a(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],n=[],s=[];for(const[h,u]of t)n.push(h,u,-Math.abs(h)*o-u*u*.12),s.push(h/e+.5,u);const a=[];for(let h=1;h<t.length-1;h++)a.push(0,h,h+1);const c=new jo;return c.setAttribute("position",new ye(n,3)),c.setAttribute("uv",new ye(s,2)),c.setIndex(a),c.computeVertexNormals(),c}function Ga(e=3){const o=[],t=[],n=[];for(let a=0;a<e;a++){const c=a/e*Math.PI*2,h=o.length/3,u=[[0,0,0]];for(let l=0;l<=6;l++){const p=(l/6-.5)*1.6,g=1-Math.abs(p)*.3,f=c+p*.55;u.push([Math.cos(f)*g,Math.sin(f)*g,.25+Math.abs(p)*.1])}for(const l of u)o.push(l[0],l[2],l[1]),t.push(.5+l[0]*.5,.5+l[1]*.5);for(let l=1;l<u.length-1;l++)n.push(h,h+l,h+l+1)}const s=new jo;return s.setAttribute("position",new ye(o,3)),s.setAttribute("uv",new ye(t,2)),s.setIndex(n),s.computeVertexNormals(),s}function u5(e=22,o=.75){const t=[],n=[],s=[],c=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(c,c+1,c+2,c,c+2,c+3);for(let u=0;u<e;u++){const l=(u/(e-1)-.5)*Math.PI*1.25,p=Math.sin(l),g=Math.cos(l),f=o*(.94+.06*Math.cos(8.4*u)),r=t.length/3,i=w=>-w*w*(.14+.04*Math.sin(4*u))*(.6+Math.abs(l)),d=4;for(let w=0;w<=d;w++){const x=w/d,v=x*f,m=[.003,.021,.018,.014,.004][w],y=p*v,M=.55+g*v,k=i(x)+Math.abs(p)*.05*x;t.push(y-g*m,M+p*m,k,y,M,k+m*.52,y+g*m,M-p*m,k-m*.15),n.push(0,x,.5,x,1,x)}for(let w=0;w<d;w++)for(let x=0;x<2;x++){const v=r+w*3+x;s.push(v,v+1,v+4,v,v+4,v+3)}}const h=new jo;return h.setAttribute("position",new ye(t,3)),h.setAttribute("uv",new ye(n,2)),h.setIndex(s),h.computeVertexNormals(),h}function p5(e=2.6,o=34){const t=[],n=[],s=[],a=l=>new ot(0,e*(.42*Math.sin(l*Math.PI*.62)-.3*l*l),-l*e),c=l=>a(Math.min(1,l+.01)).sub(a(Math.max(0,l-.01))).normalize();{const p=t.length/3;for(let g=0;g<=14;g++){const f=g/14,r=a(f),i=.035*(1-f*.8);t.push(r.x-i,r.y+.01,r.z,r.x+i,r.y+.01,r.z),n.push(.45,f,.55,f)}for(let g=0;g<14;g++){const f=p+g*2;s.push(f,f+1,f+3,f,f+3,f+2)}}const h=new ot(0,1,0);for(let l=0;l<o;l++){const p=.1+l/o*.88,g=a(p),f=c(p);for(const r of[-1,1]){const i=(.7*Math.sin(Math.min(1,p*1.05+.08)*Math.PI)+.14)*(.9+.2*((l*7+(r>0?3:0))%5)/5),d=new ot(r*.78,.3-p*.35,0).addScaledVector(f,.5).normalize(),w=t.length/3,x=3;for(let v=0;v<=x;v++){const m=v/x,y=g.clone().addScaledVector(d,i*m).addScaledVector(h,-.22*i*m*m),M=.042*(1-m*.75);t.push(y.x-f.x*M,y.y-f.y*M,y.z-f.z*M,y.x+f.x*M,y.y+f.y*M+.004,y.z+f.z*M),n.push(0,m,1,m)}for(let v=0;v<x;v++){const m=w+v*2;s.push(m,m+1,m+3,m,m+3,m+2)}}}const u=new jo;return u.setAttribute("position",new ye(t,3)),u.setAttribute("uv",new ye(n,2)),u.setIndex(s),u.computeVertexNormals(),u}const Os=new Ne,bn=new Ds,yn=new Li,r1=new ot,Ys=new ot;function I0(e,o,t,n,s,a,c,h,u){yn.set(s,a,c,"YXZ"),bn.setFromEuler(yn),r1.set(o,t,n),Ys.set(h,h,h),Os.compose(r1,bn,Ys),e.add(Os,u)}function $0(e,o=0){return o===1?new y0(P(e,.04,.075),P(e,.12,.2),P(e,.03,.055)):o===2?new y0(P(e,.09,.15),P(e,.18,.27),P(e,.045,.08)):new y0(P(e,.05,.11),P(e,.15,.27),P(e,.03,.065))}function is(e){return new y0(P(e,.55,.78),P(e,.015,.05),P(e,.2,.36))}function m5(e,o,t,n,s=[]){const a=new ho;a.name="foliage";const c=l0(20261212),h=new To(q1(),e.leaves),u=new To(q1(.55),e.leaves),l=new To(q1(.7),e.leaves),p=new To(Ga(3),e.bracts),g=new To(Ga(5),e.bracts,!1),f=new To(u5(),e.fronds),r=new To(p5(),e.fronds),i=new To(_a(.16),e.fronds),d=new To(_a(.05,.2),e.leaves,!1),w=[],x=[],v=new To(Ga(3),e.bracts,!1),m=new To(q1(.5),e.bark,!1),y=new To(_a(.035,.15),e.leaves,!0),M=l0(4242),k=new L0,z=[],b=[],S=[],T=[],q=[],E=[],I=Math.max(.3,t),A=(R,L,H,$,V,et,Z,J,pt=z)=>{const nt=Math.hypot($-R,V-L,et-H),Mt=new yo(J,Z,nt,7,1,!0);Mt.translate(0,nt/2,0);const Bt=new ot($-R,V-L,et-H).normalize();Mt.applyQuaternion(new Ds().setFromUnitVectors(new ot(0,1,0),Bt)),Mt.translate(R,L,H),pt.push(Mt)},C=(R,L)=>.055*Math.sin(18*R.x+13*R.y+22*R.z+L),G=(R,L,H,$,V)=>{const et=new Ro($,$>.3?2:1),Z=et.getAttribute("position");for(let J=0;J<Z.count;J++){const pt=new ot().fromBufferAttribute(Z,J),nt=1+C(pt,R);Z.setXYZ(J,pt.x*nt,pt.y*nt*V,pt.z*nt)}et.translate(R,L,H),w.push(et)},W=(R,L,H,$,V,et,Z=h,J=.09,pt,nt=c)=>{G(R,L,H,$*.94,.85);const Mt=Math.round(V*I);for(let Bt=0;Bt<Mt;Bt++){const _t=nt()*2-1,xt=nt()*Math.PI*2,it=$*(.79+.14*Math.cbrt(nt())),gt=Math.sqrt(1-_t*_t)*Math.cos(xt),At=Math.sqrt(1-_t*_t)*Math.sin(xt),wt=R+gt*it,mt=L+_t*it*.85,Tt=H+At*it;if(!(mt<.02))if(pt&&nt()<pt.frac)I0(pt.sc,wt,mt,Tt,nt()*6,nt()*6,nt()*6,pt.size*P(nt,.7,1.3),pt.col());else{const Wt=Math.atan2(gt,At);I0(Z,wt,mt,Tt,Math.acos(Math.max(-1,Math.min(1,_t)))+P(nt,-.5,.5),Wt+P(nt,-.6,.6),P(nt,-.6,.6),J*P(nt,.75,1.25),$0(nt,et))}}};for(const R of s){const L=R.hall?No([h.mats,h.cols,w]):void 0;W(R.x,R.y,R.z,R.r,Math.round(R.n*1.6),1,h,.092,R.flower==="red"?{col:()=>new y0(.72,P(c,.01,.05),.03),frac:.14,sc:g,size:.032}:void 0),L==null||L()}const D=l0(2520),_=(R,L,H,$,V,et,Z,J)=>{const pt=u0+($+H)/2,[nt,Mt]=Q(p0,R,L),Bt=u0+H+.04;A(nt,u0+(R===8.25?.43:.28),Mt,nt,Bt,Mt,.029,.019);for(const wt of[-1,1]){const[mt,Tt]=Q(p0,R+V*wt*.45,L+et*wt*.4);A(nt,Bt,Mt,mt,pt,Tt,.017,.007)}const _t=new Ro(1,4),xt=_t.getAttribute("position"),it=wt=>Math.sign(wt)*Math.pow(Math.abs(wt),R===8.25?.72:.51);for(let wt=0;wt<xt.count;wt++){const mt=xt.getX(wt),Tt=xt.getY(wt),Wt=xt.getZ(wt),i0=Math.sin(mt*7+Tt*6+Wt*5+R*L),Ut=R===8.25?1+.095*i0+.075*Math.cos(10*Wt-5*mt+L)+.08*Tt:1+.047*i0,[t0,Rt]=Q(p0,R+it(mt)*V*Ut,L+Z*Tt+it(Wt)*et*Ut*(.94+.1*Tt));xt.setXYZ(wt,t0,pt+(it(Tt)*Ut+Z*Wt*2)*($-H)/2,Rt)}_t.computeVertexNormals(),w.push(_t);const gt=new ot,At=new ot;for(let wt=0;wt<J*I;wt++){const mt=Math.floor(D()*xt.count/3)*3;gt.fromBufferAttribute(xt,mt).lerp(At.fromBufferAttribute(xt,mt+1),D()),gt.lerp(At.fromBufferAttribute(xt,mt+2),D()**2);const Tt=Math.atan2(gt.x-nt,gt.z-Mt)+P(D,-.85,.85),Wt=Math.PI/2-(gt.y-pt)*1.8+P(D,-.7,.7),i0=ee.smoothstep((gt.y-pt)/($-H),.11,.46),Ut=$0(D,1).multiplyScalar(P(D,.55,1.22)+(gt.y-pt)*.45);R===8.25&&Ut.multiplyScalar(.57+.23*i0),Ut.multiply(new y0(.71+1.85*i0,.77+1.21*i0,.78+.24*i0)),I0(h,gt.x,gt.y,gt.z,Wt,Tt,D()*6.28,P(D,.055,wt%9===0?.19:.12),Ut)}};_(8.25,-1,.49,1.36,.41,.42,-.065,1450),_(8.25,1,.47,1.16,.42,.47,.087,1450),_(9.55,-.91,.34,1.22,.72,.31,-.02,1300),_(10.08,.92,.35,1.37,.73,.37,.02,1550),_(11.15,-.93,.35,1.36,.73,.3,.015,1300),_(11.55,.94,.35,1.48,.68,.36,-.03,1500);const j=l0(2202),[F,B]=Q(p0,9.66,-.94),U=u0+1.99,[tt,O]=Q(p0,9.636,-.93);A(tt,u0+.28,O,F,U,B,.055,.034);const K=new mr(1,1,1,9),ct=K.getAttribute("position");for(let R=0;R<ct.count;R++){const L=Math.floor(R/2)/9;ct.setXYZ(R,ct.getX(R)*.043*(1-L**3),.26*L-1.06*L*L,.45*(1-(1-L)**2))}K.computeVertexNormals();const yt=new To(K,e.fronds),dt=l0(2519);for(let R=0;R<86;R++){const L=R%5===0,H=L?P(dt,-1.65,-1.16):P(dt,-.41,.18),$=R*2.4,V=P(dt,-.42,.42),et=L?P(dt,.39,.69):P(dt,.7,1.14),J=-(p0.cx*Math.sin($)+p0.cz*Math.cos($))*(.45*Math.cos(H)-.8*Math.sin(H)),pt=(Se.hw-.97)/Math.max(.01,J);I0(yt,F,U,B,H,$,V,Math.min(et,pt),$0(dt,2).multiplyScalar(P(dt,.32,1.02)))}for(let R=0;R<290;R++)j();for(const R of[-1,1]){const[L,H]=Q(p0,R<0?11.15:11.55,R*.94),$=u0+2.44;A(L,u0+.25,H,L,$,H,.046,.025);for(let V=0;V<8;V++){const et=V===0,Z=P(j,10,12.8),J=R*P(j,.23,1),pt=P(j,3.24,3.61),[nt,Mt]=et?Q(p0,R<0?10.48:11.06,R<0?-.17:.09):Q(p0,Z,J),Bt=et?R<0?3.5:3.38:pt;A(L,$,H,nt,Bt,Mt,.021,.006),W(nt,Bt,Mt,P(j,.24,.43),240,2,h,.12,{col:()=>is(j),frac:.027,sc:p,size:.054},j)}}const Zt=l0(2521);for(const R of[-1,1]){const[L,H]=Q(p0,R<0?11.15:11.55,R*.94),[$,V]=Q(p0,R<0?10.35:10.83,R*.17),et=u0+2.75;A(L,u0+2.44,H,$,et,V,.018,.009);for(let Z=0;Z<7;Z++){const J=.22+.13*Z,pt=[L+($-L)*J,et-.31*(1-J),H+(V-H)*J],nt=R<0?10.5:11,[Mt,Bt]=Q(p0,nt+P(Zt,-.32,.32),R*(.64-.79*J+P(Zt,-.14,.14))),_t=P(Zt,2.82,3.13);A(...pt,Mt,_t,Bt,.008,.002);for(let xt=0;xt<56*I;xt++){const it=P(Zt,.18,1);I0(h,pt[0]+it*(Mt-pt[0]),pt[1]+it*(_t-pt[1]),pt[2]+it*(Bt-pt[2]),P(Zt,.3,2.95),xt*2.4,Zt()*6.28,P(Zt,.068,.145),$0(Zt,2).multiplyScalar(P(Zt,.7,1.65)))}}}for(const R of[-1,1]){const L=Be.a0+(R<0?1.7:1.1),[H,$]=Q(p0,L,R*(Be.path+.14)),V=u0+.49;A(H,u0,$,H,V,$,.032,.019);for(let et=0;et<5;et++){const[Z,J]=Q(p0,L+P(j,-.35,.35),R*P(j,.5,1.02)),pt=V+P(j,.08,R<0?.86:.49);A(H,V,$,Z,pt,J,.014,.005),W(Z,pt,J,P(j,.18,.32),118,2,h,.115,void 0,j)}}const $t=l0(3164),{from:E0,to:z0}=Xe.lane,Lt=Q0(z0,[z0[0]-E0[0],z0[1]-E0[1]]),ft=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],jt=[];for(const[R,[L,H,$,V]]of ft.entries()){const[et,Z]=Q(Lt,-L,H),J=$+P($t,-.04,.04);A(et,0,Z,et,J,Z,.078,.055);const pt=R===1||R===3;if(pt){jt.push(new ot(et,J,Z));const nt=new Wi(.055,7,-Math.PI/2);z.push(nt.rotateX(-Math.PI/2).translate(et,J,Z))}for(let nt=0;nt<19;nt++){const Mt=(nt<6?.15:.66)+$t()*.61,Bt=V*P($t,.64,1.04),_t=$0($t,2);pt&&_t.multiplyScalar(nt<6?.71:.52),I0(f,et,J,Z,-Mt,2.4*nt+R,.19*Math.sin(3*R+nt),Bt,_t)}}const Ht=l0(28002967);for(const{x:R,y:L,z:H}of jt){const $=Ht()*Math.PI*2;for(let V=0;V<24;V++){const et=V/23,Z=1.07+1.43*et+P(Ht,-.18,.18),J=$+2.4*V+P(Ht,-.24,.24),pt=P(Ht,-.5,.5),nt=P(Ht,.33,.435),Mt=$0(Ht,2).multiplyScalar(P(Ht,.37,.65));Mt.r*=1+.37*et,I0(f,R,L,H,-Z,J,pt,nt,Mt)}}for(const R of[-1,1])for(const L of[1.3,2.2,4.7,5.6,6.5,7.4]){const[H,$]=Q(We,L,R*.97);for(const V of[-.23,0,.23])for(let et=0;et<32;et++)I0(i,H+V*We.ax,.313,$+V*We.az,-P($t,.18,1.35),2.4*et,0,P($t,.25,.49),$0($t,2).multiplyScalar(et%4?1:2.4))}const b0=Mc.trees[0],[c0,G0]=b0.point,N0=No([h.mats,h.cols,w]);W(c0,1.65,G0,.65,820,1,h,.08),N0(),q.push({x:c0,z:G0,r:.14});const e0=(R=!1)=>No([...[h,u,l,p,g,f,r,i,d,v,m,y].flatMap(L=>[L.mats,L.cols]),...R?[]:[q,E],w,x,z,S,T,k.idx]),It=Q0(Ee.origin,Ee.along),bt=o.beds;let N=!1,X=!1;for(let R=0;R<bt.length;R++){const L=bt[R];if(L.width<.3)continue;const[H,$]=v0(Re,L.x,L.z),V=H>.7&&H<2.2&&$<0&&$>-1.55,[et,Z]=v0(p0,L.x,L.z),J=L.lane==="elena-north"&&Math.abs(et+2.86)<.12&&Math.abs(Z)<2.42,[pt,nt]=v0(It,L.x,L.z),Mt=L.lane==="cervantes"&&Math.abs(pt-.72)<.1&&Math.abs(nt+.6)<.1,Bt=L.lane==="cervantes"&&Math.abs(pt+1.08)<.1&&Math.abs(nt+.6)<.1,_t=Math.abs($+1.643)<.04,xt=L.lane==="cervantes"&&Math.abs(H-1.44)<.04&&(_t||Math.abs($+2.243)<.04),[it,gt]=v0(B0,L.x,L.z),At=L.lane==="cervantes"&&it>-6.71&&it<-4.59&&Math.abs(gt-1.397)<.01;At&&(N=!0);const wt=L.lane==="cervantes"&&it>-7.31&&it<-3.98&&Math.abs(gt+1.403)<.01;wt&&(X=!0);const mt=At||wt?No([w,h.mats,h.cols,l.mats,l.cols,g.mats,g.cols,i.mats,i.cols]):xt?No([w,h.mats,h.cols,g.mats,g.cols]):Mt||Bt?No([w,x,h.mats,h.cols,g.mats,g.cols]):J?e0(!0):L.lane==="cervantes"&&(V||ja(L.x,L.z))?e0():void 0,Wt=L.lane==="cervantes"&&Math.abs(nt+.6)<.1&&pt>-1.8&&pt<-1.4?No([w,x,h.mats,h.cols,g.mats,g.cols]):void 0,i0=bt[R-1];i0&&i0.lane===L.lane&&Math.hypot(i0.x-L.x,i0.z-L.z)<.9;const Ut=Math.floor(L.s/6.5)+(L.nx>0?100:0),t0=l0(Ut*7919+L.lane.length*31)(),Rt=L.width;{const Ct=Math.min(.42,Rt*.55),Xt=[new y0(.85,.8,.72),new y0(.75,.22,.42),new y0(.45,.3,.75),new y0(.9,.55,.08)][Math.floor(l0(Ut*31+7)()*4)];Rt>.8&&R%3===1&&W(L.x,.45,L.z,Math.min(.5,Rt*.4),180,0,h,.08),W(L.x,.18,L.z,Ct,150,0,h,.07,{col:()=>Xt.clone().multiplyScalar(P(c,.8,1.1)),frac:.16,sc:g,size:.026})}{const Ct=L.lane==="garden"?u0:0,Xt=-L.nz,g0=L.nx;if(R%2===0&&Rt>.35){const W0=new W1(1,12,6,0,Math.PI*2,0,Math.PI/2);W0.scale(Math.min(.6,Rt*.6),.2+.06*M(),.45),W0.rotateY(Math.atan2(L.nx,L.nz)),W0.translate(L.x,Ct+.08,L.z),x.push(W0);const x0=l0(R*977+Ut)();if(x0<.5){const V0=Math.min(.62,Rt*.5)*P(M,.85,1.15);if(W(L.x,Ct+.14+V0*.75,L.z,V0,560,0,h,.095,M()<.35?{col:()=>new y0(.9,.86,.8),frac:.06,sc:g,size:.02}:void 0,M),L.lane==="elena-north"&&L.nx<0&&Math.abs(L.s-29.25)<.1){const P0=l0(2461),H0=new ot(0,1,0);for(let te=0;te<Math.round(560*Math.sqrt(I));te++){const Z0=P(P0,-.63,1),se=P0()*Math.PI*2,ie=Math.sqrt(1-Z0*Z0),de=new ot(ie*Math.cos(se),Z0,ie*Math.sin(se)),le=de.clone().multiplyScalar(.94*V0);le.multiplyScalar(.94+C(le,L.x));const ve=new ot(L.x+le.x,Ct+.14+V0*.75+.85*le.y,L.z+le.z);for(let Ke=0;Ke<4;Ke++){const wo=se+2.4*Ke,Zo=de.clone().add(new ot(.71*Math.cos(wo),P(P0,-.28,.68),.71*Math.sin(wo))).normalize();bn.setFromUnitVectors(H0,Zo).multiply(new Ds().setFromAxisAngle(H0,P0()*Math.PI)),Ys.setScalar(P(P0,.082,.132)),u.add(Os.compose(ve,bn,Ys),$0(P0,1).multiplyScalar(P(P0,.72,1.62)))}}}}else if(x0<.72){const V0=x0>.56,P0=Math.round(120*I);for(let H0=0;H0<P0;H0++){const te=M()*Math.PI*2,Z0=Math.sqrt(M())*Math.min(.32,Rt*.4),se=L.x+Math.cos(te)*Z0,ie=L.z+Math.sin(te)*Z0,de=P(M,.5,.9)*(1-Z0*.8),le=new y0(P(M,.12,.2),P(M,.2,.28),P(M,.12,.18));I0(y,se,Ct+.1,ie,P(M,-.35,.35)+(Z0>.2?.2:0),M()*6.3,P(M,-.3,.3),de,le),V0&&M()<.45&&I0(g,se+P(M,-.03,.03),Ct+.1+de*.95,ie+P(M,-.03,.03),M()*6,M()*6,M()*6,.022,new y0(P(M,.32,.42),P(M,.2,.26),P(M,.62,.78)))}}else{for(let P0=0;P0<16;P0++){const H0=P0/16*Math.PI*2+M()*.3,te=P0<5?P(M,.15,.4):P(M,.6,1.15),Z0=new y0(P(M,.17,.22),P(M,.26,.32),P(M,.22,.27));I0(i,L.x,Ct+.16,L.z,-te,H0,0,P(M,.75,1),Z0)}q.push({x:L.x,z:L.z,r:.3})}}const M0=Math.round(P(M,2,6)*I);for(let W0=0;W0<M0;W0++){const x0=Rt/2+.16+Math.pow(M(),2)*.4,V0=P(M,-.35,.35),P0=L.x-L.nx*x0+Xt*V0,H0=L.z-L.nz*x0+g0*V0;M()<.7?I0(v,P0,Ct+.004,H0,-Math.PI/2+P(M,-.2,.2),M()*6.3,0,P(M,.025,.04),is(M)):I0(m,P0,Ct+.006,H0,-Math.PI/2+P(M,-.25,.25),M()*6.3,0,P(M,.05,.08),new y0(P(M,.45,.6),P(M,.3,.4),P(M,.12,.18)))}}if(t0<.2){const Ct=.75+.35*l0(Ut*13)(),Xt=new Vo(.62,Ct,Math.min(Rt,.95)*.9);Xt.lookAt(new ot(L.nx,0,L.nz)),Xt.translate(L.x,Ct/2,L.z),w.push(Xt);const g0=340;for(let M0=0;M0<g0*I;M0++){const W0=c(),x0=P(c,-.3,.3),V0=Math.min(Rt,.95)*.45,P0=W0<.35?P(c,-V0,V0):(W0<.7?-1:1)*(V0-.002),H0=L.x-L.nz*x0+L.nx*P0,te=L.z+L.nx*x0+L.nz*P0,Z0=W0<.35?Ct-.002:P(c,.05,Ct);I0(u,H0,Z0,te,P(c,-1.5,1.5),c()*6.3,P(c,-1,1),.065*P(c,.8,1.2),$0(c,1))}}else if(t0<.62){if(R%2===0){const Ct=Math.min(.55,Rt*.55),Xt=t0<.52;W(L.x,Ct*.95,L.z,Ct,160,0,h,.07,Xt?{col:()=>new y0(P(c,.3,.4),P(c,.45,.55),P(c,.75,.9)),frac:.22,sc:g,size:.018}:{col:()=>new y0(.75,P(c,.02,.06),.04),frac:.08,sc:g,size:.025})}}else if(t0<.8){if(R%2===0){const Ct=Math.round(16*I);for(let Xt=0;Xt<Ct;Xt++){const g0=c()*Math.PI*2,M0=P(c,.3,1.1);I0(l,L.x+P(c,-.2,.2),P(c,.05,.3),L.z+P(c,-.2,.2),-M0,g0,0,P(c,.22,.38),$0(c,0))}}}else if(t0<.88&&R%6===0&&Rt>.6){for(let Ct=0;Ct<3;Ct++){const Xt=Ct/3*Math.PI*2+c(),g0=P(c,.38,.5);W(L.x+Math.cos(Xt)*.22,g0*.95+P(c,0,.25),L.z+Math.sin(Xt)*.22,g0,200,0,h,.075,{col:()=>new y0(.9,.86,.78),frac:.05,sc:g,size:.02})}q.push({x:L.x,z:L.z,r:.35})}else W(L.x,.18,L.z,.3,90,0,h,.07);if(Wt){Wt();const Ct=l0(25392463),Xt=l0(24632539),g0=(Z0,se,ie)=>{const[de,le]=Q(It,Z0,se);return new ot(de,ie,le)},M0=new Vo(2,2,2,12,9,6).toNonIndexed(),W0=M0.getAttribute("position"),x0=new ot,V0=new ot;for(let Z0=0;Z0<W0.count;Z0++){x0.fromBufferAttribute(W0,Z0),V0.copy(x0).clampScalar(-.73,.73),x0.sub(V0).setLength(.27).add(V0);const{x:se,y:ie,z:de}=x0,ve=.356+(1.125-.071*se+.029*Math.sin(6*se+2*de)+.015*Math.sin(13*se-4*de)-.356)*(.5+.5*ie),Ke=ee.smoothstep(ve,.51,.67),wo=-.872+.153*de+Ke*(.061*de-.055+.013*Math.sin(8*se+5*ie)),Zo=g0(-2.074+.49*se+.008*Math.sin(5*ie+3*de),wo,ve);W0.setXYZ(Z0,Zo.x,Zo.y,Zo.z)}M0.computeVertexNormals(),w.push(M0);const P0=new Ko,H0=new ot,te=new ot;for(let Z0=0;Z0<W0.count;Z0+=3){P0.setFromAttributeAndIndices(W0,Z0,Z0+1,Z0+2).getNormal(H0);const ie=-(H0.x*It.cx+H0.z*It.cz)<-.65?530:2450,de=Math.floor(P0.getArea()*ie*Math.sqrt(I)+Ct());for(let le=0;le<de;le++){if(te.lerpVectors(P0.a,P0.b,Ct()).lerp(P0.c,1-Math.sqrt(Ct())),te.y<.54)continue;const ve=$0(Ct,1).multiplyScalar(P(Ct,.78,1.52)+.43*H0.y);ve.r*=1.45,ve.b*=.78;const Ke=P(Ct,.038,.067)*ee.smoothstep(te.y,.53,.613);I0(u,te.x,te.y,te.z,P(Ct,.25,2.7),Ct()*6.28,Ct()*6.28,Ke,ve)}}for(const Z0 of[-1.76,-1.974,-2.21,-2.406]){const se=g0(Z0,-.473,.369),ie=g0(Z0-.03,-.527,.908);A(se.x,se.y,se.z,ie.x,ie.y,ie.z,.014,.008);for(let de=0;de<5;de++){const le=g0(Z0+P(Xt,-.114,.106),P(Xt,-.639,-.412),P(Xt,1.102,1.316));A(ie.x,ie.y,ie.z,le.x,le.y,le.z,.006,.002);for(let ve=0;ve<40*I;ve++)te.lerpVectors(ie,le,Math.sqrt(Xt())),I0(h,te.x,te.y,te.z,P(Xt,.18,2.4),ve*2.4,Xt()*6.28,P(Xt,.045,.083),$0(Xt,2).multiplyScalar(P(Xt,.73,1.37)));if(de%2===0)for(let ve=0;ve<5;ve++)te.lerpVectors(ie,le,P(Xt,.91,1)),I0(g,te.x,te.y,te.z,Xt()*3,ve*2.4,Xt()*6.28,P(Xt,.016,.026),new y0(.39,.51,.92))}}}if(mt==null||mt(),xt){const Ct=l0(_t?22652539:25392265),Xt=new Ro(1,3),g0=Xt.getAttribute("position"),M0=se=>Math.sign(se)*Math.pow(Math.abs(se),.69);for(let se=0;se<g0.count;se++){const ie=M0(g0.getX(se)),de=M0(g0.getY(se)),le=M0(g0.getZ(se)),ve=.013*Math.sin(10*le+4*ie)+.009*Math.cos(9*ie-3*le),Ke=(_t?.248-.094*le:.435-.047*le)+ve,wo=_t?-.122+le*.198:le*.368,Zo=_t?-.012:.096,[li,hi]=Q(Re,H+ie*((_t?.327:.389)+ve),$+wo);g0.setXYZ(se,li,Zo+(.5+.5*de)*(Ke-Zo),hi)}Xt.computeVertexNormals(),w.push(Xt);const W0=new Ko,x0=new ot,V0=new ot,P0=new ot,H0=new ot,te=new ot,Z0=new Ne;for(let se=0;se<g0.count;se+=3){W0.setFromAttributeAndIndices(g0,se,se+1,se+2).getNormal(x0);const ie=-x0.x*Re.ax-x0.z*Re.az,de=Math.floor(2350*Math.sqrt(I)*W0.getArea()*Math.max(.12,ie,.88*x0.y)+Ct());for(let le=0;le<de;le++){if(V0.lerpVectors(W0.a,W0.b,Ct()).lerp(W0.c,1-Math.sqrt(Ct())),V0.y<(_t?.124:.185))continue;P0.set(0,1,0),Math.abs(x0.y)>.94&&P0.set(1,0,0),P0.cross(x0).normalize().applyAxisAngle(x0,Ct()*6.28).addScaledVector(x0,P(Ct,.31,1.03)).normalize(),H0.crossVectors(P0,x0).normalize().applyAxisAngle(P0,P(Ct,-.68,.68)),Z0.makeBasis(H0,P0,te.crossVectors(H0,P0));const ve=$0(Ct,2).multiplyScalar(P(Ct,1.05,1.93)+.55*Math.max(0,x0.y));ve.r*=1.38,ve.b*=.71;const[,Ke]=v0(Re,V0.x,V0.z),wo=Math.min(P(Ct,.048,.076),.82*(-1.53-Ke));u.add(Z0.scale(te.set(1.18*wo,wo,wo)).setPosition(V0),ve)}}}}if(N){const R=l0(24632539),L=new Vo(2,2,2,22,8,6).toNonIndexed(),H=L.getAttribute("position"),$=new ot,V=new ot;for(let nt=0;nt<H.count;nt++){$.fromBufferAttribute(H,nt),V.copy($).clampScalar(-.73,.73),$.sub(V).setLength(.27).add(V);const{x:Mt,y:Bt,z:_t}=$,it=.36+(1.22-.032*Mt+.047*Math.sin(6*Mt+1.8*_t)+.026*Math.sin(14*Mt-3*_t)-.36)*(.5+.5*Bt),gt=ee.smoothstep(it,.515,.695),At=1.172+.202*_t+gt*(.043*_t-.036+.018*Math.sin(9*Mt+4*Bt)),[wt,mt]=Q(B0,-5.55+1.285*Mt,At);H.setXYZ(nt,wt,it,mt)}L.computeVertexNormals(),w.push(L);const et=new Ko,Z=new ot;for(let nt=0;nt<H.count;nt+=3){et.setFromAttributeAndIndices(H,nt,nt+1,nt+2).getNormal(Z);const Bt=-Z.x*B0.cx-Z.z*B0.cz<-.6?320:1900,_t=Math.floor(Bt*et.getArea()*Math.sqrt(I)+R());for(let xt=0;xt<_t;xt++){if($.lerpVectors(et.a,et.b,R()).lerp(et.c,1-Math.sqrt(R())),$.y<.528)continue;const it=$0(R,2).multiplyScalar(P(R,.63,1.31)+.26*Z.y);it.b*=.76;const gt=P(R,.042,.074)*ee.smoothstep($.y,.52,.61);I0(u,$.x,$.y,$.z,P(R,.24,2.58),R()*6.28,R()*6.28,gt,it)}}const J=l0(28002463),pt=l0(24552463);for(const nt of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[Mt,Bt]=Q(B0,nt,1.56),[_t,xt]=Q(B0,nt+.026,1.48);A(Mt,.364,Bt,_t,1.018,xt,.016,.009);for(let it=0;it<5;it++){const[gt,At]=Q(B0,nt+P(J,-.145,.114),P(J,1.34,1.56)),wt=P(J,1.23,1.446);A(_t,1.018,xt,gt,wt,At,.006,.002);for(let mt=0;mt<Math.round(31*I);mt++){const Tt=Math.sqrt(pt());I0(h,_t+Tt*(gt-_t),1.018+Tt*(wt-1.018),xt+Tt*(At-xt),P(pt,.2,2.41),mt*2.4,pt()*6,P(pt,.041,.079),$0(pt,2))}if(it===1||it===4)for(let mt=0;mt<4;mt++)I0(g,gt,wt,At,J()*6,mt*2.4,J()*6,P(J,.014,.024),new y0(.37,.49,.85))}}}if(X){const R=l0(24642265),L=l0(25392464),H=new Vo(2,2,2,30,7,6).toNonIndexed(),$=H.getAttribute("position"),V=new ot,et=new ot,Z=it=>.438+.43*Math.exp(-(((it+6.07)/.684)**2))+.391*Math.exp(-(((it+4.61)/.505)**2))+.078*Math.sin(5*it-1.58);for(let it=0;it<$.count;it++){V.fromBufferAttribute($,it),et.copy(V).clampScalar(-.62,.62),V.sub(et).setLength(.38).add(et);const{x:gt,y:At,z:wt}=V,mt=-5.635+1.96*gt,Tt=Z(mt)+.041*Math.sin(8*mt+3*wt)+.019*Math.cos(13*mt-7*wt),Wt=-.013+(.5+.5*At)*(Tt+.013),i0=-1.363+.294*wt+.048*Math.sin(4*mt+At)+.023*Math.sin(10*mt+4*At)-.04*At*At,[Ut,t0]=Q(B0,mt,i0);$.setXYZ(it,Ut,Wt,t0)}H.computeVertexNormals(),w.push(H);const J=new Ko,pt=new ot,nt=new ot,Mt=new ot,Bt=new ot,_t=new Ne;for(let it=0;it<$.count;it+=3){J.setFromAttributeAndIndices($,it,it+1,it+2).getNormal(pt);const gt=pt.x*B0.cx+pt.z*B0.cz,At=1730*Math.max(.125,gt,.86*pt.y),wt=Math.floor(J.getArea()*At*Math.sqrt(I)+L());for(let mt=0;mt<wt;mt++){if(V.lerpVectors(J.a,J.b,L()).lerp(J.c,1-Math.sqrt(L())),V.y<.128)continue;nt.set(0,1,0),Math.abs(pt.y)>.94&&nt.set(1,0,0),nt.cross(pt).normalize().applyAxisAngle(pt,L()*6.28).addScaledVector(pt,P(L,.29,1.19)).normalize(),Mt.crossVectors(nt,pt).normalize().applyAxisAngle(nt,P(L,-.68,.68)),_t.makeBasis(Mt,nt,Bt.crossVectors(Mt,nt));const Tt=P(L,.056,.092),Wt=$0(L,2).multiplyScalar(P(L,.85,1.57)+.43*pt.y);Wt.b*=.81,u.add(_t.scale(Bt.set(1.18*Tt,Tt,Tt)).setPosition(V),Wt)}}const xt=l0(22652464);for(const it of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[gt,At]=Q(B0,it,-1.402),[wt,mt]=Q(B0,it+.023,-1.264),Tt=.67*Z(it);A(gt,-.012,At,wt,Tt,mt,.014,.008);for(let Wt=0;Wt<5;Wt++){const i0=it+P(R,-.17,.16),[Ut,t0]=Q(B0,i0,P(R,-1.325,-1.018)),Rt=Z(i0)+P(R,.02,.168);A(wt,Tt,mt,Ut,Rt,t0,.006,.002);for(let Ct=0;Ct<Math.round(24*I);Ct++){const Xt=Math.sqrt(xt());I0(h,wt+Xt*(Ut-wt),Tt+Xt*(Rt-Tt),mt+Xt*(t0-mt),P(xt,.18,2.24),Ct*2.4,xt()*6,P(xt,.046,.085),$0(xt,2).multiplyScalar(P(xt,.91,1.57)))}if(Wt===1||Wt===4)for(let Ct=0;Ct<5;Ct++)I0(g,Ut,Rt,t0,R()*6,Ct*2.4,R()*6,P(R,.014,.025),new y0(.75,P(R,.059,.153),.034))}}}const st=(R,L=b)=>{const H=new m1(R.map(([Mt,Bt,_t])=>{const[xt,it]=Q(p0,Mt,Bt);return new ot(xt,_t,it)})),$=H.getLength(),V=R.length*3,et=10,Z=new l1(H,V,1,et),J=Z.getAttribute("position"),pt=Z.getAttribute("normal"),nt=new ot;for(let Mt=0;Mt<=V;Mt++){const Bt=Mt/V;H.getPointAt(Bt,nt);const _t=H.getUtoTmapping(Bt,Bt*$)*(R.length-1),xt=Math.min(R.length-2,Math.floor(_t)),it=ee.lerp(R[xt][3],R[xt+1][3],_t-xt);for(let gt=0;gt<=et;gt++){const At=Mt*(et+1)+gt,wt=it*(1+.075*Math.sin(6*Math.PI*gt/et+3*Bt));J.setXYZ(At,nt.x+wt*pt.getX(At),nt.y+wt*pt.getY(At),nt.z+wt*pt.getZ(At))}}return L.push(Z),H},ut=[],St=R=>st(R.map(([L,H,$,V])=>{const[et,Z]=v0(p0,c0+L,G0+H);return[et,Z,$,V]}),ut);St([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const vt=[],Pt=(R,L,H,$)=>{const V=new Ro(1,1),et=V.getAttribute("position");for(let Z=0;Z<et.count;Z++){const J=et.getX(Z),pt=et.getZ(Z),nt=et.getY(Z),Mt=$*(1+.08*Math.sin(5*J+3*pt+12*R)+.06*Math.cos(6*pt-4*nt));et.setXYZ(Z,c0+R+J*Mt,H+nt*Mt*1.25,G0+L+pt*Mt)}vt.push(V),w.push(V)};Pt(.013,.014,1.83,.175);const qt=l0(23422540);for(let R=0;R<7;R++){const L=R*2.4,H=Math.sin(L),$=Math.cos(L);R<3&&St([[0,.006,.228,.028],[H*.075,$*.075,.119,.026],[H*.125,$*.125,.067,.009]]);const V=P(qt,1.42,1.68);St([[.014,.01,1.01+R*.018,.033],[H*.148,$*.148,1.18+R*.024,.021],[H*.32,$*.32,V,.008]]),Pt(H*.302,$*.302,V+.106,.127+.01*Math.cos(3*L))}const Gt=new Ro(1,5).getAttribute("position");for(let R=0;R<Gt.count;R++){const L=Gt.getX(R),H=Gt.getY(R),$=Gt.getZ(R),V=.475+.024*Math.sin(10*L+4*$)+.017*Math.cos(13*$-7*H)+.03*H;Gt.setXYZ(R,c0+L*V,1.71+H*V*.91,G0+$*V)}const Dt=new Ko,Nt=new ot,h0=new ot,Yt=Math.min(1,Math.sqrt(.5/I)),r0=new ot,d0=new ot;for(let R=0;R<Math.round(650*I);R++){const L=3*Math.floor(qt()*Gt.count/3);r0.fromBufferAttribute(Gt,L).lerp(d0.fromBufferAttribute(Gt,L+1),qt()),r0.lerp(d0.fromBufferAttribute(Gt,L+2),1-Math.sqrt(qt()));const H=Math.atan2(r0.x-c0,r0.z-G0),$=Math.acos(ee.clamp((r0.y-1.71)/.48,-1,1)),V=r0.clone().add(new ot(r0.x-c0,r0.y-1.71,r0.z-G0).normalize().multiplyScalar(P(qt,.044,.103)));let et=1/0;for(const Z of vt){const J=Z.getAttribute("position");for(let pt=0;pt<J.count;pt+=3){Dt.setFromAttributeAndIndices(J,pt,pt+1,pt+2).closestPointToPoint(V,Nt);const nt=Nt.distanceToSquared(V);nt<et&&(et=nt,h0.copy(Nt))}}V.sub(h0).clampLength(0,.142).add(h0),A(h0.x,h0.y,h0.z,V.x,V.y,V.z,.0035,.0016,ut);for(let Z=0;Z<4;Z++){d0.lerpVectors(h0,V,(Z+1)/4);const J=$0(qt,2).multiplyScalar(P(qt,.61,1.44));J.r*=1.38,I0(h,d0.x,d0.y,d0.z,$*.4+P(qt,-1.02,1.02),H+P(qt,-1.1,1.1),qt()*6.28,P(qt,.056,.091)*Yt,J)}}const Vt=l0(2538);for(let R=0;R<22;R++){const L=2.45-R*.228,[H,$]=Q(p0,-2.49+.01*L,L),V=P(Vt,.275,.33);A(H,0,$,H,V,$,.022,.012,b),W(H,V,$,.166,91,1,u,.061,void 0,Vt);const[et,Z]=Q(p0,-3.18+.01*L,L);A(et,0,Z,et,.145,Z,.014,.007,b),W(et,P(Vt,.135,.235),Z,.17,48,1,h,.081,void 0,Vt)}const a0=l0(22032),[S0,_0]=Q(p0,-2.96,.36);for(let R=0;R<8;R++){const L=P(a0,-3.05,-2.82),H=.045+R*.084,[$,V]=Q(p0,L,H),et=P(a0,.68,.85)-.28*Math.abs(H-.38);A(S0,0,_0,$,et,V,.017,.006,b);for(let Z=0;Z<3;Z++){const J=.33+Z*.23,[pt,nt]=Q(p0,L+P(a0,-.055,.078),H+P(a0,-.045,.045)),Mt=et*J+.105;A(S0+($-S0)*J,et*J,_0+(V-_0)*J,pt,Mt,nt,.006,.002,b),W(pt,Mt,nt,P(a0,.112,.156),52,Z===2?2:1,h,.084,void 0,Vt)}}{(($,V,et,Z,J)=>{for(let pt=0;pt<J*I;pt++){const nt=M()*V,Bt=(M()<.5?-1:1)*(et-.03-Math.pow(M(),3)*.4),_t=$.ox+$.ax*nt+$.cx*Bt,xt=$.oz+$.az*nt+$.cz*Bt;M()<.62?I0(v,_t,Z+.006,xt,-Math.PI/2+P(M,-.45,.45),M()*6.3,P(M,-.3,.3),P(M,.04,.065),is(M).multiplyScalar(P(M,.85,1.25))):I0(m,_t,Z+.012,xt,-Math.PI/2+P(M,-.6,.6),M()*6.3,P(M,-.6,.6),P(M,.07,.11),new y0(P(M,.42,.58),P(M,.28,.38),P(M,.1,.16)))}})(Ce,co,ue,K0,64);const L=l0(60613);(($,V,et,Z,J,pt)=>{for(let nt=0;nt<pt;nt++){const Mt=P(L,V,et),_t=(nt%2===0?-1:1)*(Z-P(L,.28,.8)),xt=Math.round(P(L,7,15));for(let it=0;it<xt;it++){const gt=Math.pow(L(),.7)*P(L,.16,.32),At=L()*Math.PI*2,wt=Mt+Math.cos(At)*gt*1.6,mt=Math.max(-Z+.22,Math.min(Z-.22,_t+Math.sin(At)*gt)),Tt=$.ox+$.ax*wt+$.cx*mt,Wt=$.oz+$.az*wt+$.cz*mt;if(L()<.72)I0(v,Tt,J+.006+it*4e-4,Wt,-Math.PI/2+P(L,-.3,.3),L()*6.3,P(L,-.25,.25),P(L,.075,.11),is(L).multiplyScalar(P(L,1,1.3)));else{const Ut=L()<.5?new y0(P(L,.5,.62),P(L,.33,.42),P(L,.1,.15)):new y0(P(L,.32,.42),P(L,.2,.26),P(L,.08,.12));I0(m,Tt,J+.02,Wt,-Math.PI/2+P(L,-.7,.7),L()*6.3,P(L,-.9,.9),P(L,.11,.16),Ut)}}}})(Ce,1,co-.3,ue,K0,3)}for(const R of o.climbers){const L=R.q[0]-R.p[0],H=R.q[1]-R.p[1],$=Math.hypot(L,H);if($<1)continue;const V=L/$,et=H/$,[Z,J]=Io(...R.p),pt=Z>29&&Z<29.6&&J<-1.7&&J>-2.1,nt=Z>8&&Z<26.1&&Math.abs(J)<2.3||pt?e0():void 0,[Mt,Bt]=v0(p0,...R.p),_t=Math.hypot(Mt+3.384,Bt-2.459)<.05&&Math.abs($-17.1)<.05&&Math.abs(R.top-1.95)<.01,[xt,it]=v0(Re,...R.p),gt=Math.abs(xt-1.205)<.02&&Math.abs(it+1.261)<.02,At=Math.max(1,Math.floor($/3.2));for(let wt=0;wt<At;wt++){if(c()>.8&&R.base===void 0)continue;const mt=(wt+.5)*($/At)+(R.base===void 0?P(c,-.6,.6):0),Tt=R.base===void 0?P(c,1.4,2.6):$,Wt=R.p[0]+V*(R.stemAt??mt)+R.n[0]*.12,i0=R.p[1]+et*(R.stemAt??mt)+R.n[1]*.12;if(n(Wt,i0,.05))continue;const Ut=_t&&wt===0?e0():void 0,t0=0;A(Wt-R.n[0]*.06,t0,i0-R.n[1]*.06,Wt-R.n[0]*.04,R.top*.7,i0-R.n[1]*.04,.045,.028);for(let Ct=0;Ct<2;Ct++){const Xt=P(c,-.5,.5);c(),A(Wt-R.n[0]*.04,R.top*.45,i0-R.n[1]*.04,Wt+V*Xt-R.n[0]*.03,R.top-P(c,.3,.6),i0+et*Xt-R.n[1]*.03,.018,.01)}const Rt=Math.round(Tt*62*I);for(let Ct=0;Ct<Rt;Ct++){const Xt=P(c,-.5,.5)*Tt,g0=Math.pow(c(),.7),M0=R.top+.2-g0*(R.base===void 0?Math.min(2.4,R.top*.85):R.top-R.base)*(.55+.45*Math.cos(Xt*1.4));if(M0<.25)continue;const W0=.08+P(c,0,.3)*(1-g0*.6)+(M0>R.top-.25?P(c,-.35,.05):0),x0=P(c,.14,.26),V0=c(),P0=Math.round(P(c,14,26)),H0=is(c);V0<.25&&H0.setRGB(P(c,.42,.55),P(c,.01,.03),P(c,.08,.14));for(let te=0;te<P0+14;te++){const Z0=P(c,-1,1)*x0,se=P(c,-1,.6)*x0,ie=P(c,-.4,1)*x0,de=R.p[0]+V*(mt+Xt+Z0)+R.n[0]*(W0+ie),le=M0+se,ve=R.p[1]+et*(mt+Xt+Z0)+R.n[1]*(W0+ie);if(le<.15||n(de,ve,-.05)&&le<2)continue;const Ke=gt&&v0(Re,de,ve)[0]<1.99?No([h.mats,h.cols,p.mats,p.cols]):void 0;if(te<P0){const wo=H0.clone().multiplyScalar(P(c,.8,1.15));I0(p,de,le,ve,c()*6,c()*6,c()*6,P(c,.045,.07),wo)}else I0(h,de,le,ve,c()*6,c()*6,c()*6,P(c,.08,.12),$0(c,1));Ke==null||Ke()}}for(const Ct of[1.2,2,2.8]){if(R.base!==void 0||Ct>R.top-.15||Ct<t0+.3)continue;const Xt=R.p[0]+V*mt+R.n[0]*.035,g0=R.p[1]+et*mt+R.n[1]*.035;k.obox(Xt,g0,V,et,Tt+.4,.008,Ct-.004,Ct+.004)}Ut==null||Ut(),E.push({x:Wt,z:i0,kind:"cicada"})}if(_t){const wt=l0(2203),mt=l0(22033),Tt=(Wt,i0,Ut=!1)=>{const t0=st(Wt.map(([Rt,Ct],Xt)=>{const[g0,M0]=v0(p0,R.p[0]+V*Rt+R.n[0]*.094,R.p[1]+et*Rt+R.n[1]*.094);return[g0,M0,Ct,i0*.77**Xt]}));for(let Rt=1;Rt<Wt.length;Rt++)if(!(Wt[Rt][1]<.9))for(let Ct=0;Ct<4;Ct++){const Xt=t0.getPoint((Rt-1+(Ct+.85)/4)/(Wt.length-1)),g0=(Ct%2?-1:1)*P(mt,.065,.19),M0=P(mt,.032,.125),W0=Xt.clone().add(new ot(V*g0+R.n[0]*M0,P(mt,-.14,.09),et*g0+R.n[1]*M0));A(Xt.x,Xt.y,Xt.z,W0.x,W0.y,W0.z,.004,.0015,b);for(let x0=0;x0<Math.round(17*I);x0++){const{x:V0,y:P0,z:H0}=Xt.clone().lerp(W0,wt());Ut&&x0%5===0&&I0(p,V0,P0,H0,wt()*6,wt()*6,wt()*6,.063,is(wt)),I0(h,V0,P0,H0,P(wt,.2,2.9),wt()*6.28,wt()*6.28,P(wt,.082,.153),$0(wt,1).multiplyScalar(P(wt,.4,.95)))}}};Tt([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),Tt([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),Tt([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),Tt([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),Tt([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),Tt([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),Tt([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),Tt([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),Tt([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),Tt([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),Tt([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}nt==null||nt()}const R0=(R,L,H,$,V)=>{if(n(R,L,.3))return;const et=l0(Math.round(R*1009+L*1709)),Z=l0(Math.round(L*1777+R*379)),J=new ot(R+P(et,-.14,.14),H*.49,L+P(et,-.14,.14));A(R,0,L,J.x,J.y,J.z,.16,.11);const pt=V?6:5;for(let nt=0;nt<=pt;nt++){const Mt=nt*2*Math.PI/pt+P(et,-.25,.25),Bt=nt===pt?0:$*P(et,.36,.52),_t=new ot(R+Math.cos(Mt)*Bt,H*(nt===pt?.87:P(et,.65,.78)),L+Math.sin(Mt)*Bt);A(J.x,J.y,J.z,_t.x,_t.y,_t.z,.084,.043);for(let xt=0;xt<6;xt++){const it=Mt+xt*2.4,gt=$*P(et,.11,.27),At=_t.clone().add(new ot(gt*Math.cos(it),$*P(et,-.025,.21),gt*Math.sin(it)));A(_t.x,_t.y,_t.z,At.x,At.y,At.z,.034,.012);const wt=$*P(et,.14,.21);G(At.x,At.y,At.z,wt*.82,.84);for(let mt=0;mt<18;mt++){const Tt=mt*2.4+it,Wt=(mt+.5)/9-1,i0=Math.sqrt(1-Wt*Wt),Ut=new ot(Math.cos(Tt)*i0,Wt*.84,Math.sin(Tt)*i0).multiplyScalar(wt),t0=At.clone().addScaledVector(Ut,.53),Rt=At.clone().add(Ut);A(At.x,At.y,At.z,Rt.x,Rt.y,Rt.z,.011,.004);for(let Ct=0;Ct<Math.ceil(6+6*I);Ct++){const Xt=Rt.clone().lerp(t0,Z()*.42);I0(h,Xt.x,Xt.y,Xt.z,P(Z,.55,2.25),Math.PI/2-Tt+P(Z,-1.35,1.35),P(Z,-.75,.75),P(Z,.1,.18),$0(Z,xt%3===0?2:0))}}}}q.push({x:R,z:L,r:.3}),E.push({x:R,z:L,kind:"cicada"})},T0=(R,L,H)=>{const $=R+P(c,-.4,.4),V=L+P(c,-.4,.4);A(R,0,L,$,H,V,.26,.2,S),A($,H-.6,V,$,H+.15,V,.3,.34,S);const et=26;for(let Z=0;Z<et;Z++){const J=Z%3===0,pt=J?P(c,.35,.75):P(c,-.45,.1),nt=Z*2.399+c()*.25;I0(r,$,H+(J?.12:0),V,pt,nt,P(c,-.15,.15),(J?.75:1)*P(c,.9,1.15),$0(c,2))}q.push({x:R,z:L,r:.35})},Ft=(R,L,H)=>{A(R,0,L,R,H*.3,L,.12,.1);const $=new yo(.06,.5,H-.7,10,6),V=$.getAttribute("position");for(let Z=0;Z<V.count;Z++){const J=V.getY(Z)/(H-.7)+.5,pt=Math.sin(Math.min(1,(1-J)*1.25)*Math.PI*.5)*.5+.04,nt=Math.atan2(V.getZ(Z),V.getX(Z)),Mt=pt*(.9+.15*Math.sin(nt*5+J*9));V.setXYZ(Z,Math.cos(nt)*Mt,V.getY(Z),Math.sin(nt)*Mt)}$.computeVertexNormals(),$.translate(R,.7+(H-.7)/2,L),w.push($);const et=Math.round(1700*I);for(let Z=0;Z<et;Z++){const J=c(),pt=.6+J*(H-.6),nt=.55*Math.sin(Math.min(1,(1-J)*1.25)*Math.PI*.5)*(.85+.25*c())+.05,Mt=c()*Math.PI*2;I0(u,R+Math.cos(Mt)*nt,pt,L+Math.sin(Mt)*nt,P(c,-1.2,0),Mt+Math.PI/2,P(c,-.5,.5),P(c,.13,.18),$0(c,1))}},[Qt,f0]=Q(p0,-2.93,-.24);if(!n(Qt,f0,.3)){const R=l0(22031);st([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),st([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const L=l0(22034);for(const H of[-1,1]){const $=H<0?-.88:.36,V=H<0?2.24:2.56;for(let et=0;et<5;et++){const Z=P(R,-3.05,-2.42),J=H*(.32+et*.29),pt=P(R,2.71,3.16),nt=st([[-2.86,$,V,.033],[(Z-2.86)/2,$*.45+J*.55,V+(pt-V)*.37,.021],[Z,J,pt,.008]]),[Mt,Bt]=Q(p0,Z,J);W(Mt,pt,Bt,P(R,.26,.41),162,1,h,.155,void 0,L);const _t=nt.getPoint(.64),[xt,it]=Q(p0,Z+.115,J+H*.09),gt=Math.max(2.45,pt-.28);A(_t.x,_t.y,_t.z,xt,gt,it,.014,.003,b),W(xt,gt,it,P(R,.124,.195),59,1,h,.14,void 0,L)}}}R0(-149.3,37,4.6,2.6,!0),R0(-147.2,42.8,4.2,2.4,!0),R0(-168.46,11.7,6,3.4,!1),R0(-163,15.9,5.2,3,!1),R0(-175.35,7,4.4,3,!0),R0(-158.37,62.56,4,2.2,!0),R0(-139,47,5,3,!1),R0(-166.5,79.7,4.2,2.4,!0);const n0=e0();T0(-188.4,75.6,9),n0();for(const[R,L,H]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])T0(R,L,H);for(const[R,L,H]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])Ft(R,L,H);const s0=(R,L,H)=>{for(let V=0;V<34;V++){const et=V/34,Z=.15+et*1.15,J=new y0(P(c,.1,.14),P(c,.2,.25),P(c,.15,.19));I0(i,R,.04,L,-Z,V*2.399+c()*.2,0,H*(1.05-et*.45)*P(c,.9,1.1),J)}q.push({x:R,z:L,r:.35*H+.2})},Y=(R,L,H=1)=>{for(let $=0;$<12;$++){const V=c()*6.3,et=P(c,.1,.6);A(R,0,L,R+Math.sin(V)*Math.sin(et)*.5*H,Math.cos(et)*.5*H,L+Math.cos(V)*Math.sin(et)*.5*H,.012*H,.01*H),I0(i,R+Math.sin(V)*Math.sin(et)*.5*H,Math.cos(et)*.5*H,L+Math.cos(V)*Math.sin(et)*.5*H,-et-.2,V,P(c,-.3,.3),P(c,.5,.75)*H,$0(c,0))}for(let $=0;$<4;$++){const V=R+P(c,-.25,.25),et=P(c,.85,1.1)*H,Z=L+P(c,-.25,.25);A(R,0,L,V,et,Z,.009*H,.005*H),I0(g,V,et,Z,0,c()*6,1.4,.06,new y0(.8,.28,.03))}q.push({x:R,z:L,r:.4})};T0(-169.9,11.6,5.4),T0(-169.7,28.4,4.3),Y(-178.87,26.5,2.4),Y(-178.15,26.19,2.1),Y(-172.2,28.4),s0(-178,28.1,.75),s0(-183.1,12.5,.9),s0(-169.4,12.2,.7);const ht=(R,L,H,$,V,et,Z=0,J=0)=>{const pt=Math.hypot(H-R,$-L),nt=(H-R)/pt,Mt=($-L)/pt,Bt=new Vo(pt-Z,V-.08,et-.1);if(J>0){const xt=Bt.getAttribute("position");for(let it=0;it<xt.count;it++)xt.getX(it)<0&&xt.setX(it,xt.getX(it)+J)}Bt.rotateY(-Math.atan2(Mt,nt)),Bt.translate((R+H-Z*nt)/2,(V-.08)/2,(L+$-Z*Mt)/2),w.push(Bt);const _t=Math.round(pt*et*260*I);for(let xt=0;xt<_t;xt++){const it=P(c,0,pt-Z),gt=c();let At=P(c,-.5,.5)*et,wt=P(c,.05,V);gt<.4?wt=V+P(c,-.04,.02):At=(gt<.7?-.5:.5)*et+P(c,-.03,.03);const mt=it<J?No([u.mats,u.cols]):void 0;I0(u,R+nt*it-Mt*At,wt,L+Mt*it+nt*At,P(c,-1.5,1.5),c()*6.3,P(c,-1,1),.07*P(c,.8,1.2),$0(c,1)),mt==null||mt()}for(let xt=.3;xt<pt-Z;xt+=.6)q.push({x:R+nt*xt,z:L+Mt*xt,r:et*.5+.05})};for(const[R,L,H]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const $=R<=.2?e0(!0):void 0,V=R===3.1?4.75-R:0;ht(...Q(B0,R,1.23),...Q(B0,L,1.23),H,.59,0,V);for(let et=R+.28;et<L;et+=.47){const[Z,J]=Q(B0,et,1.11),pt=et<R+V?e0(!0):void 0;W(Z,H-.1,J,.24,95,0,h,.072,{col:()=>new y0(.36,.45,.84),frac:.24,sc:g,size:.043}),pt==null||pt()}$==null||$()}{const R=l0(22862540),L=new Vo(2,2,2,27,9,6).toNonIndexed(),H=L.getAttribute("position");for(let Wt=0;Wt<H.count;Wt++){const i0=H.getX(Wt),Ut=H.getY(Wt),t0=H.getZ(Wt),Rt=ee.smoothstep(Ut,.35,1),Ct=1-ee.smoothstep(i0,-1,-.74),Xt=1.63+1.49*i0+Ct*(.093*t0*t0+.06*Rt),g0=ee.smoothstep(Xt,2.02,3.1),M0=1.29-.15*Ct+.044*Math.sin(Xt*5+t0)+.024*Math.cos(13*Xt-t0)-.047*t0*t0,W0=ee.lerp(M0,1.46,g0),x0=Ut===-1?-.01:.24+(W0-.24)*(.5+.5*Ut),V0=ee.clamp(.235+.2*Xt,.425,.835),P0=1-ee.smoothstep(x0-V0,.03,.35),H0=1.284+t0*(.235-.042*Rt-.046*Ct)+.013*Math.sin(9*Xt+Ut),te=ee.lerp(H0,1.23+.245*t0,g0),Z0=ee.lerp(te,.984+.009*Math.sin(13*Xt),P0*Math.max(0,-t0)),[se,ie]=Q(B0,Xt,Z0);H.setXYZ(Wt,se,x0,ie)}L.computeVertexNormals(),w.push(L);const $=new ot,V=new ot,et=new ot,Z=new ot,J=new ot,pt=new ot,nt=new ot,Mt=new Ne,Bt=new ot,_t=new ot,xt=l0(25402286),it=l0(22862541),gt=new Ko($,V,et);for(let Wt=0;Wt<H.count;Wt+=3){$.fromBufferAttribute(H,Wt),V.fromBufferAttribute(H,Wt+1),et.fromBufferAttribute(H,Wt+2),gt.getNormal(Z);const i0=-Z.x*B0.cx-Z.z*B0.cz,Ut=-Z.x*B0.ax-Z.z*B0.az,t0=Math.max(.08,i0,Ut*1.52,Z.y*.55),Rt=Math.floor(685*Math.sqrt(I)*gt.getArea()*t0+R());for(let Ct=0;Ct<Rt;Ct++){nt.lerpVectors($,V,R()).lerp(et,1-Math.sqrt(R()));const[Xt,g0]=v0(B0,nt.x,nt.z);if(nt.y<Math.min(.87,Math.max(.45,.26+.2*Xt)))continue;pt.set(0,1,0),Math.abs(Z.y)>.94&&pt.set(1,0,0),pt.cross(Z).normalize().applyAxisAngle(Z,xt()*Math.PI);const M0=ee.smoothstep(nt.y,.58,1.37),W0=ee.smoothstep(Xt,2.16,3.1),x0=ee.smoothstep(Xt,.31,2.95)*(.36+.64*M0),V0=$0(xt,xt()<.26+.55*x0?2:1).multiplyScalar((P(xt,.86,1.51)+.28*M0)*(1+.19*x0));V0.r*=1+.28*M0+.21*x0,V0.b*=1-.14*M0-.17*x0;for(const P0 of[-1,1]){J.copy(pt).multiplyScalar(P0).addScaledVector(Z,P(xt,.27,.83)),J.y+=P(xt,-.21,.16)+.25*M0,J.normalize(),Bt.crossVectors(J,Z).normalize().applyAxisAngle(J,P(xt,-.62,.62)),Mt.makeBasis(Bt,J,_t.crossVectors(Bt,J));const H0=.89*(g0-.921);Mt.scale(_t.setScalar(Math.min(H0,P(xt,.049-.01*W0,.09-.025*W0)))).setPosition(nt),u.add(Mt,V0.clone().multiplyScalar(P(xt,.79,1.18)))}if(nt.y>1.01&&g0<1.26&&it()<.031){const P0=new y0(.35,.48,.91).multiplyScalar(P(it,.81,1.13));for(let H0=0;H0<4;H0++)I0(g,nt.x,nt.y,nt.z,it()*6,H0*2.4,it()*6,P(it,.024,.043),P0)}}}const At=new Vo(2,2,2,20,9,5).toNonIndexed(),wt=At.getAttribute("position");for(let Wt=0;Wt<wt.count;Wt++){const i0=wt.getX(Wt),Ut=wt.getY(Wt),t0=wt.getZ(Wt),Rt=4.033+.941*i0,Ct=ee.smoothstep(Rt,3.1,3.44),Xt=ee.smoothstep(Rt,3.77,4.38),g0=Xt*Math.sin(Math.PI*ee.clamp((Rt-3.77)/1.31,0,1)),M0=t0*t0*ee.smoothstep(Ut,.48,1),x0=.588+(1.46+Ct*(.029+.019*Math.sin(Rt*9+t0)-.043*M0)+g0*(.21-.109*M0+.016*Math.cos(21*Rt))-.588)*(.5+.5*Ut),V0=ee.smoothstep(x0,.845,1.22),H0=1.23+(.245+Ct*(.009*Math.sin(Rt*11+Ut)-.046*M0)+g0*(.02-.08*Ut*Ut))*t0+Ct*(.042-.018*Xt)*(1-V0),[te,Z0]=Q(B0,Rt,H0);wt.setXYZ(Wt,te,x0,Z0)}At.computeVertexNormals(),w.push(At);const mt=l0(22862544),Tt=l0(22862555);for(let Wt=0;Wt<wt.count;Wt+=3){gt.setFromAttributeAndIndices(wt,Wt,Wt+1,Wt+2),gt.getNormal(Z);const i0=-Z.x*B0.cx-Z.z*B0.cz,Ut=Math.max(0,i0,Z.y*.36),t0=Math.floor(1990*Math.sqrt(I)*gt.getArea()*Ut+mt());for(let Rt=0;Rt<t0;Rt++){nt.lerpVectors($,V,mt()).lerp(et,1-Math.sqrt(mt()));const[Ct,Xt]=v0(B0,nt.x,nt.z);if(nt.y<.865)continue;const g0=ee.smoothstep(Ct,3.82,4.49),M0=P(mt,.042,.067)+g0*P(mt,.009,.032),W0=Math.min(M0,.88*(5.02-Ct),.88*(Xt-.922));if(W0<.029)continue;pt.set(0,1,0),Math.abs(Z.y)>.94&&pt.set(1,0,0),pt.cross(Z).normalize().applyAxisAngle(Z,mt()*6.28),J.copy(pt).addScaledVector(Z,P(mt,.36,1.12)),J.y+=P(mt,-.17,.56),J.normalize(),Bt.crossVectors(J,Z).normalize().applyAxisAngle(J,P(mt,-.58,.58)),Mt.makeBasis(Bt,J,_t.crossVectors(Bt,J)),Mt.scale(_t.setScalar(W0)).setPosition(nt);const x0=ee.smoothstep(nt.y,.86,1.45),V0=ee.smoothstep(Ct+.055*Math.sin(18*nt.y),4.13,4.97),P0=$0(mt,mt()<.81-.19*g0?2:0);P0.r*=1.31+.19*x0-.09*g0,P0.b*=.78-.09*x0+.12*g0,P0.multiplyScalar((P(mt,.94,1.82)+x0*.42)*(.8+.2*x0)*(1-.35*V0)),u.add(Mt,P0),i0>.55&&Tt()<g0*(.13+.32*V0)*x0&&(J.applyAxisAngle(Z,P(Tt,1.45,3.17)),Bt.crossVectors(J,Z).normalize(),Mt.makeBasis(Bt,J,_t.crossVectors(Bt,J)),Mt.scale(_t.setScalar(W0*P(Tt,.72,.98))).setPosition(nt),u.add(Mt,P0.multiplyScalar(P(Tt,1.15,1.45))))}}}for(const R of[-1,1]){const L=Q(We,-.3,R*1.6),H=Q(We,-3.7,R*1.6);ht(...L,...H,R>0?1.1:.74,.68)}ht(Y0.x0+.6,Y0.z1-.55,Y0.x1-2.2,Y0.z1-.55,.85,.7),ht(Y0.x0+.5,Y0.z0+.8,Y0.x0+.5,Y0.z1-2.6,.95,.7),ht(Y0.x0+1.2,Y0.z0+.5,Y0.x1-3,Y0.z0+.5,.8,.6);{const R=Math.round(9e3*I);for(let L=0;L<R;L++){const H=P(c,Y0.x0+.9,Y0.x1-.3),$=P(c,Y0.z0+.9,Y0.z1-1);if(Ua(H,$))continue;const V=new y0(P(c,.05,.1),P(c,.12,.2),P(c,.025,.045));I0(d,H,0,$,P(c,-.35,.35),c()*6.3,P(c,-.3,.3),P(c,.06,.11),V)}}for(const R of Mc.trees.slice(1)){const[L,H]=R.point;A(L,0,H,L,R.trunk+.54,H,.065,.04),W(L,R.trunk+R.crownHeight/2,H,R.crown/2,960,1,h,.076),q.push({x:L,z:H,r:.15})}for(const R of Is.cypresses)Ft(R.at[0],R.at[1],R.height);for(const R of Rs.planters){const L=R.id===Is.lamp.bed?e0(!0):void 0,H=(R.o[0]+R.o[1])/2;ht(...Q(Re,R.s[0],H),...Q(Re,R.s[1],H),R.planting.height,.34);for(let $=R.s[0]+.2;$<R.s[1];$+=.37){const[V,et]=Q(Re,$,H),Z=R.id==="elena-south-east-bed-mouth"&&$<1.8,J=P($t,1.14,1.38);W(V,Z?J-.075:J,et,Z?.159:.245,126,0,h,.068,{col:()=>new y0(.85,.15,.025),frac:.12,sc:g,size:.044})}L==null||L()}{const R=l0(23302358),L=l0(23302367),H=new Vo(2,2,2,32,10,4).toNonIndexed(),$=H.getAttribute("position");for(let Rt=0;Rt<$.count;Rt++){const Ct=$.getX(Rt),Xt=$.getY(Rt),g0=$.getZ(Rt),M0=1-ee.smoothstep(Ct,-1,-.72),W0=ee.smoothstep(Xt,.38,1),x0=3.51+1.64*Ct+M0*.07*g0*g0-.035*(1-M0)*W0,P0=.097+(1.28-.94*M0+.042*Math.cos(6*x0+g0)+.026*Math.sin(15*x0)-.042*g0*g0-.097)*(.5+.5*Xt),H0=ee.smoothstep(P0,.16,.39),te=.012*Math.sin(11*x0+5*Xt),Z0=-1.125+.072*g0+H0*(.041-.014*W0+te+g0*(.047-.021*W0-.021*M0)),[se,ie]=Q(Re,x0,Z0);$.setXYZ(Rt,se,P0,ie)}H.computeVertexNormals(),w.push(H);const V=new Ko,et=new ot,Z=new ot;for(let Rt=0;Rt<$.count;Rt+=3){V.setFromAttributeAndIndices($,Rt,Rt+1,Rt+2),V.getNormal(et);const Ct=et.x*Re.cx+et.z*Re.cz,Xt=Math.max(Ct,Math.abs(et.x*Re.ax+et.z*Re.az),et.y,0),g0=Math.floor(V.getArea()*Xt*2130*Math.sqrt(I)+R());for(let M0=0;M0<g0;M0++){Z.lerpVectors(V.a,V.b,R()).lerp(V.c,1-Math.sqrt(R()));const[,W0]=v0(Re,Z.x,Z.z),x0=Math.min(P(R,.052,.085),.87*(W0+1.222),.87*(Z.y-.153));if(x0<.036)continue;const V0=$0(R,R()<.24?2:0).multiplyScalar(P(R,.86,1.53)+.32*Z.y);if(I0(u,Z.x,Z.y,Z.z,P(R,.34,2.57),R()*6.28,R()*6.28,x0,V0),Z.y>1.13&&Ct>.2&&L()<.012)for(let P0=0;P0<4;P0++)I0(g,Z.x,Z.y,Z.z,L()*6,P0*2.4,L()*6,.036,new y0(.87,.081,.018))}}const J=l0(23302196),pt=Is.lamp,nt=i.geo.getAttribute("position");for(const[Rt,Ct,Xt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let g0=0;g0<46;g0++){const[M0,W0]=Q(Re,Rt+P(J,-.036,.036),Ct+P(J,-.018,.018)),x0=P(J,.54,1.18)*Xt;yn.set(-P(J,.16,1.08),2.4*g0,P(J,-.3,.3),"YXZ"),Os.compose(r1.set(M0,.104,W0),bn.setFromEuler(yn),Ys.setScalar(x0));let V0=!0;for(let P0=0;P0<nt.count;P0++){Z.fromBufferAttribute(nt,P0).applyMatrix4(Os);const[H0,te]=v0(Re,Z.x,Z.z),Z0=.094*x0*Math.abs(nt.getY(P0));if(te-Z0<-1.239||te+Z0>-.856||Math.hypot(H0-pt.s,te-pt.o)<.096+Z0||Z.y-Z0<.168&&(H0-Z0<.982||te-Z0<-1.218||te+Z0>-1.032)){V0=!1;break}}V0&&i.add(Os,$0(J,2).multiplyScalar(P(J,.71,1.85)))}const Mt=l0(2265067);for(let Rt=0;Rt<24;Rt++){const[Ct,Xt]=Q(Re,1.143+P(Mt,-.012,.012),-1.541+P(Mt,-.012,.012)),g0=P(Mt,.19,1.03);I0(i,Ct,-.001,Xt,-g0,.55+P(Mt,-.23,.305),P(Mt,-.09,.09),P(Mt,.073,.114)+.033*g0,$0(Mt,2).multiplyScalar(P(Mt,.82,1.68)))}const Bt=(Rt,Ct,Xt)=>{const[g0,M0]=Q(Re,Rt,Ct);return new ot(g0,Xt,M0)},_t=l0(22872330),xt=new ot,it=(Rt,Ct,Xt,g0)=>A(Rt.x,Rt.y,Rt.z,Ct.x,Ct.y,Ct.z,Xt,g0),gt=[1.848,-1.073,1.288];let At=Bt(1.88,-1.146,.096);for(const[Rt,Ct,Xt,g0]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...gt,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const M0=Bt(Rt,Ct,Xt);it(At,M0,.015,.011),At=M0;for(let W0=0;W0<4;W0++){const x0=Rt-g0*(1-.45*W0),V0=W0===0?-.963:P(_t,-1.09,-.976),P0=Bt(x0,V0,Xt+P(_t,-.075,.156));it(M0,P0,.007,.003);for(let H0=0;H0<Math.round(48*I);H0++)xt.lerpVectors(M0,P0,_t()),I0(h,xt.x,xt.y,xt.z,_t()*3,2.4*H0,_t()*6,P(_t,.038,.081),$0(_t).multiplyScalar(P(_t,.92,1.64)));if(W0===0&&(Xt<.4||Xt>1.2))for(let H0=0;H0<9;H0++)xt.lerpVectors(M0,P0,P(_t,.7,1)),I0(g,xt.x,xt.y,xt.z,2.4*H0,_t()*6,_t()*6,P(_t,.023,.043),new y0(.92,P(_t,.035,.14),.012))}}const wt=l0(22872358),mt=(Rt,Ct,Xt,g0=1)=>{const M0=new ot,W0=new ot,x0=new ot,V0=new ot,P0=new ot,H0=new Ne;let te=wt()*Math.PI;for(const[Z0,se,ie]of Ct){const de=Bt(Z0,se,ie);it(Rt,de,Xt,.76*Xt),Xt*=.76,M0.subVectors(de,Rt).normalize();const le=.011/(I*Rt.distanceTo(de));for(let ve=le*wt();ve<1;ve+=le*P(wt,.49,1.69)){xt.lerpVectors(Rt,de,ve),te+=P(wt,.88,2.18),W0.set(0,1,0),Math.abs(M0.y)>.93&&W0.set(1,0,0),W0.cross(M0).normalize().applyAxisAngle(M0,te);const Ke=g0*P(wt,.039,.067)*(.83+Math.min(.25,55*Xt));for(const wo of[-1,1]){x0.copy(W0).multiplyScalar(wo).applyAxisAngle(M0,P(wt,-.35,.35)),x0.addScaledVector(M0,P(wt,.16,.85)),x0.y+=P(wt,-.24,.42),x0.normalize(),V0.crossVectors(x0,M0).normalize().applyAxisAngle(x0,P(wt,-.89,.89)),H0.makeBasis(V0,x0,P0.crossVectors(V0,x0)),H0.scale(P0.setScalar(Ke*P(wt,.72,1.07))).setPosition(xt);const Zo=$0(wt,wt()<.3?2:0).multiplyScalar(P(wt,.79,1.53));h.add(H0,Zo)}}Rt=de}return Rt},Tt=mt(Bt(...gt),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),Wt=mt(Tt,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),i0=mt(Tt,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);mt(Wt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),mt(Wt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const Ut=mt(Bt(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),t0=mt(Ut,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);mt(Ut,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),mt(Ut,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),mt(t0,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),mt(t0,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),mt(t0,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),mt(i0,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),mt(i0,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const R of ta){const[L,H,$,V]=R;for(let et=0;et<3800*I;et++){const Z=c(),J=c(),pt=gt=>(1-J)*(L[gt]+(H[gt]-L[gt])*Z)+J*(V[gt]+($[gt]-V[gt])*Z),nt=pt(0),Mt=pt(1),Bt=P(c,-.38,.38),_t=c()*6.28,xt=P(c,.035,.076),it=$0(c,2);Math.hypot(nt+154.68,Mt-61.42)<.445||I0(d,nt,.098,Mt,Bt,_t,0,xt,it)}}{const R=l0(23422539);for(let L=0;L<3;L++){const H=L*2.4;for(let $=0;$<5;$++){const V=H+P(R,-.35,.39),et=.094+.016*$+P(R,-.007,.007),Z=new Ro(1,0);Z.scale(P(R,.013,.027),P(R,.007,.014),P(R,.021,.043)),Z.rotateY(V+P(R,-.82,.82)),Z.translate(c0+et*Math.sin(V),.095,G0+et*Math.cos(V)),x.push(Z)}}for(let L=0;L<37;L++){const H=R()*Math.PI*2,$=P(R,.137,.257),V=c0+$*Math.sin(H),et=G0+$*Math.cos(H),Z=R()<.39,J=Math.floor(P(R,3,8));for(let pt=0;pt<J;pt++){const nt=Z?new y0(.29,.19,.058):$0(R,2),Mt=P(R,.022,.047);yn.set(P(R,.43,1.26),H+pt*2.4,P(R,-.21,.21),"YXZ"),r1.set(V+P(R,-.009,.009),.097,et+P(R,-.009,.009)),Ys.set(Mt*P(R,1.55,2.65),Mt,Mt),d.add(Os.compose(r1,bn.setFromEuler(yn),Ys),nt.multiplyScalar(P(R,.61,1.32)))}}}for(const R of[-1,1]){const[L,H]=Q(ze,-1.55,R*1.34);for(let et=0;et<24;et++)I0(l,L,K0+.08,H,-P($t,.14,.83),et*2.4,0,P($t,.65,1.42),$0($t,0));const[$,V]=Q(ze,go-1.65,R*.83);k.obox($,V,1,0,.013,.013,2.82,3.46),W($,2.78,V,.36,325,1,h,.075);for(let et=0;et<6;et++){const Z=et*2.39;for(let J=0;J<11;J++)I0(h,$+Math.cos(Z)*.22,2.73-J*.05,V+Math.sin(Z)*.22,2.1,Z+J,0,.135,$0($t,0))}}T0(-122.57,81.95,7.1),R0(-138.07,82.45,4.3,2.2,!0),R0(-142.07,86.45,5.7,3.4,!1),R0(-139.07,98.45,5.5,2.6,!1);for(const[R,L]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])Y(R,L,2.6);ht(-138.64,90.42,-134.84,98.71,1.44,.8);for(let R=0;R<32;R++){const L=R/32,H=-138.39+L*3.68,$=90.36+L*8.22;W(H,P($t,1.27,1.48),$,P($t,.21,.32),90,1,h,.085,{col:()=>new y0(.71,.024,.04),frac:.085,sc:g,size:.057})}ht(-134.96,98.59,-136.61,99.59,1.42,.66);for(let R=0;R<9;R++)W(-134.95-R*.2,1.37,98.66+R*.12,.235,80,1,h,.08,{col:()=>new y0(.71,.024,.04),frac:.09,sc:g,size:.055});ht(-135.95,83.3,-125,82.1,1.15,.65),ht(-124.9,82.1,-118.3,83.5,1.14,.69),ht(-118.2,86.22,-117.1,93.57,1.04,.85),ht(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[R,L]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])Y(R,L,2.38);R0(-112.4,84.9,5.7,3.3,!1),T0(-111.8,89.3,8.7),Ft(-115.2,86.8,5.4);const kt=l0(23612202);for(const R of[-1,1]){const L=(Z,J,pt)=>{const[nt,Mt]=Q(p0,Be.a0+Z,R*J);return[nt,u0+pt,Mt]},H=L(.58,1.18,0),$=L(.26,1.09,1.19),V=L(.205,.99,2.28);A(...H,...$,.031,.019),A(...$,...V,.019,.013);const et=R>0?6:3;for(let Z=0;Z<et;Z++){const J=.24+.77*Z/(et-1),pt=R>0&&(Z===2||Z===4||Z===5),nt=L(.095,J+.08,2.47+kt()*.055),Mt=L(-.21,J,pt?2.74+kt()*.26:2.45+kt()*.12);A(...V,...nt,.01,.007),A(...nt,...Mt,.007,.004);const Bt=L(-.25,J-.08,Mt[1]-u0-.16);A(...Mt,...Bt,.004,.002);for(const[_t,xt]of[[nt,Mt],[Mt,Bt]])for(let it=0;it<29*I;it++){const gt=kt(),At=_t[0]+gt*(xt[0]-_t[0]),wt=_t[1]+gt*(xt[1]-_t[1]),mt=_t[2]+gt*(xt[2]-_t[2]);I0(h,At,wt,mt,kt()*3,it*2.4,kt()*6,P(kt,.064,.125),$0(kt,1).multiplyScalar(P(kt,.78,1.68))),pt&&it%4===0&&I0(p,At,wt,mt,kt()*6,kt()*6,kt()*6,.078,is(kt))}}}const Kt=l0(2361),Jt=(R,L,H=.065)=>{const[$,V]=Q(p0,Be.a1-H,R);return[$,u0+L,V]},w0=Jt(-.74,.65),k0=Jt(-.49,1.06);A(...Jt(-1.09,0,.2),...w0,.026,.018),A(...w0,...k0,.018,.012);for(const R of[-.96,-.69,-.38,-.16,.31,.72,.94]){const L=Jt(R*.78-.13,P(Kt,1.43,1.89)),H=Jt(R,P(Kt,1.94,2.24),.1);A(...k0,...L,.008,.005),A(...L,...H,.005,.002);for(let $=0;$<42*I;$++){const V=Kt(),et=L[0]+V*(H[0]-L[0]),Z=L[1]+V*(H[1]-L[1]),J=L[2]+V*(H[2]-L[2]);I0(h,et,Z,J,Kt()*3,$*2.4,Kt()*6,P(Kt,.055,.098),$0(Kt,1))}}const O0=(R,L,H,$,V,et,Z)=>{const J=L<0||R<0,pt=J?.138:.385,nt=l0(Z),Mt=new Ro(1,3),Bt=Mt.getAttribute("position"),_t=At=>Math.sign(At)*Math.pow(Math.abs(At),J?.47:.86),xt=pt+V*.42;for(let At=0;At<Bt.count;At++){const wt=Bt.getX(At),mt=Bt.getY(At),Tt=Bt.getZ(At),Wt=Math.sin(8*wt+4*mt+12*Tt+Z),i0=L+$*_t(Tt),[Ut,t0]=Q(Lt,-R+H*_t(wt)+.0101*i0,i0);Bt.setXYZ(At,Ut,xt+V*_t(mt)*(.58+.045*Wt),t0)}Mt.computeVertexNormals(),w.push(Mt);const it=new ot,gt=new ot;for(let At=0;At<et*I;At++){const wt=3*Math.floor(nt()*Bt.count/3);if(it.fromBufferAttribute(Bt,wt).lerp(gt.fromBufferAttribute(Bt,wt+1),nt()),it.lerp(gt.fromBufferAttribute(Bt,wt+2),1-Math.sqrt(nt())),it.y<(J?.198:pt+.004))continue;const mt=ee.smoothstep(it.y,xt,pt+V),Tt=$0(nt,1).multiplyScalar(P(nt,.65,1.28)+.46*mt);J||Tt.multiplyScalar(.68),Tt.r*=1.18+.3*mt,I0(u,it.x,it.y,it.z,P(nt,.25,1.82),At*2.4,nt()*6.28,P(nt,.036,J?.063:.074),Tt)}};O0(1.128,-1.347,.162,.382,.235,2950,28001),O0(1.38,-1.128,.205,.161,.224,1820,28002),O0(1.17,1.27,.16,.22,.13,400,29671),O0(1.46,1.55,.21,.18,.16,460,29672),O0(1.23,1.91,.19,.22,.19,510,29673);for(const[R,[L,H,$,V]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())O0(-1.15,L,$,H,V,610,21970+R);const me=l0(2197),Me=l0(2799),ke=[],C0=(R,L,H)=>{const[$,V]=Q(Lt,R+.0101*L,L);return new ot($,H,V)},J0=(R,L,H)=>{A(R.x,R.y,R.z,L.x,L.y,L.z,H?.005:.009,.002,H?z:ke);const $=new ot,V=Math.round((H?16:24)*I);for(let et=0;et<V;et++){$.lerpVectors(R,L,.09+.91*(et+1)/V);const Z=H?P(Me,.22,1.44):P(Me,1.32,2.68),J=H?P(Me,.031,.068):P(Me,.075,.148),pt=$0(Me,1).multiplyScalar(P(Me,.54,1.26));H?pt.multiply(new y0(1.74,1.11,1.44)):pt.multiply(new y0(1.48,1.23,1.06)),I0(H?u:h,$.x,$.y,$.z,Z,2.4*et,Me()*6.28,J,pt)}};for(let R=0;R<28;R++){const L=-1.53+R*.112,H=C0(1.15,L,.115),$=C0(P(me,1.1,1.19),L,P(me,.19,.28));A(H.x,H.y,H.z,$.x,$.y,$.z,.014,.009);for(let V=0;V<6;V++){const et=C0(P(me,1.01,1.3),L+P(me,-.096,.096),P(me,.34,.43)+.027*Math.cos(R*.45));J0($,et,!0)}}const fe=R=>st(R.map(([L,H,$,V])=>{const et=C0(L,H,$),[Z,J]=v0(p0,et.x,et.z);return[Z,J,$,V]}),ke),Te=[fe([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),fe([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];fe([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),fe([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),fe([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),fe([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const De=l0(21972799);for(const[R,L]of Te.entries()){const H=R===0?11:31;for(let $=0;$<H;$++){const V=L.getPointAt((R===0?.59:.38)+(R===0?.41:.62)*$/(H-1)),[et,Z]=v0(Lt,V.x,V.z),J=C0(P(me,1.38,1.66),Z+P(me,-.13,.13),V.y+P(me,-.33,.26));J0(V,J,!1);const pt=V.clone().lerp(J,.64);J0(pt,C0(et-.0101*Z-.12,Z+P(me,-.16,.16),J.y+.14),!1);const nt=2+Math.floor(4*De());for(let Mt=0;Mt<nt;Mt++){const Bt=V.clone().lerp(J,P(De,.22,.98)),_t=C0(P(De,1.26,1.62),Z+P(De,-.12,.12),Bt.y+P(De,-.23,.09));J0(Bt,_t,!1)}}}{const R=N1.walls.find(xt=>xt.id===Is.sign.wall),[L,H]=R.points,$=Q0(L,[H[0]-L[0],H[1]-L[1]]),V=(xt,it,gt)=>{const[At,wt]=Q($,xt,-R.thickness/2-gt);return new ot(At,it,wt)},et=l0(23422286),Z=l0(22862342),J=(xt,it,gt,At,wt)=>{A(xt.x,xt.y,xt.z,it.x,it.y,it.z,gt,At);const mt=new ot;for(let Tt=0;Tt<Math.round(wt*I);Tt++){mt.lerpVectors(xt,it,et());const Wt=$0(et,1).multiplyScalar(P(et,.85,1.72));I0(h,mt.x,mt.y,mt.z,P(et,.44,2.62),Tt*2.4,P(et,-.8,.8),P(et,.041,.083),Wt)}},pt=V(1.76,.064,.29),nt=V(1.65,.52,.139),Mt=V(1.71,.93,.115),Bt=V(1.44,1.34,.136);J(pt,nt,.026,.019,8),J(nt,Mt,.019,.014,16),J(Mt,Bt,.014,.009,25);const _t=[[Bt,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[Bt,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[Mt,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[nt,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[xt,it]of _t){let gt=xt;for(const[At,[wt,mt]]of it.entries()){const Tt=V(wt,mt,P(et,.11,.195));J(gt,Tt,.009-.0014*At,.006-.001*At,At===0?19:10);const Wt=V(wt+.04,mt+P(et,-.07,.054),P(et,.2,.26));J(Tt,Wt,.003,.001,12);const i0=mt>1?5:3;for(let Ut=0;Ut<i0;Ut++){const t0=gt.clone().lerp(Tt,(Ut+.5)/i0),[Rt]=v0($,t0.x,t0.z),Ct=V(Rt+P(Z,-.035,.075),Math.min(1.51,t0.y+P(Z,-.108,.072)),P(Z,.206,.312));J(t0,Ct,.003,.001,29)}gt=Tt}}for(let xt=0;xt<52;xt++){const it=V(P(et,1.42,1.95),.07,P(et,.255,.36)),gt=V(P(et,1.16,2.17),P(et,.24,.56),P(et,.15,.56));J(it,gt,.007,.002,23)}}{const R=l0(228719),L=l0(228759),H=new Ro(1,2),$=H.getAttribute("position"),V=xt=>Math.sign(xt)*Math.pow(Math.abs(xt),.65);for(let xt=0;xt<$.count;xt++){const it=V($.getX(xt)),gt=V($.getY(xt)),At=V($.getZ(xt)),[wt,mt]=Q(It,-1.014+.29*it,-.952+.052*At),Tt=.348-.045*it+.014*Math.sin(7*it+3*At);$.setXYZ(xt,wt,.052+(.5+.5*gt)*(Tt-.052),mt)}H.computeVertexNormals(),w.push(H);for(const[xt,it]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let gt=0;gt<9;gt++){const[At,wt]=Q(It,xt+P(R,-.021,.021),P(R,-.974,-.935)),mt=gt%3-1,[Tt,Wt]=Q(It,xt+P(R,-.038,.043),-.948+mt*.047+P(R,-.013,.013)),i0=it+P(R,-.032,.023)-.022*Math.abs(mt);A(At,0,wt,Tt,i0,Wt,.003,.001);for(let Ut=0;Ut<3;Ut++)I0(h,Tt,i0,Wt,P(R,.46,1.37),gt*1.84+Ut*2.14,P(R,-.49,.49),P(R,.029,.048),$0(R,2))}const et=new Ko,Z=new ot,J=new ot,pt=new ot,nt=new ot,Mt=new ot,Bt=new Ne,_t=l0(228764);for(let xt=0;xt<$.count;xt+=3){et.setFromAttributeAndIndices($,xt,xt+1,xt+2).getNormal(J);const it=-J.x*It.cx-J.z*It.cz,gt=J.x*It.ax+J.z*It.az,At=Math.max(.09,it,-gt,.87*J.y),wt=Math.floor(5400*Math.sqrt(I)*et.getArea()*At+L());for(let mt=0;mt<wt;mt++){Z.lerpVectors(et.a,et.b,L()).lerp(et.c,1-Math.sqrt(L()));const Tt=Z.y<.177;if(Tt&&(Z.y<.074||it<.15))continue;const Wt=Tt?_t:L;pt.set(0,1,0),Math.abs(J.y)>.95&&pt.set(1,0,0),pt.cross(J).normalize().applyAxisAngle(J,Wt()*6.28).addScaledVector(J,P(Wt,.29,.96)).normalize(),nt.crossVectors(pt,J).normalize().applyAxisAngle(pt,P(Wt,-.64,.64)),Bt.makeBasis(nt,pt,Mt.crossVectors(nt,pt));const[i0,Ut]=v0(It,Z.x,Z.z),t0=Math.min(P(Wt,.037,.059),.88*(i0+1.356),.88*(-.818-Ut)),Rt=$0(Wt,2).multiplyScalar(P(Wt,.65,1.31)+.48*ee.smoothstep(Z.y,.21,.39));Rt.r*=1.23,Rt.b*=.63,h.add(Bt.scale(Mt.setScalar(t0)).setPosition(Z),Rt)}}}{const R=l0(23582367),L=l0(21962245),H=(it,gt,At)=>{const[wt,mt]=Q(It,it,gt);return new ot(wt,At,mt)},$=it=>{st(it.map(([mt,Tt,Wt,i0])=>{const[Ut,t0]=v0(p0,...Q(It,mt,Tt));return[Ut,t0,Wt,i0]}),ke);const[gt,At,wt]=it[it.length-1];return H(gt,At,wt)},V=(it,gt,At,wt)=>A(it.x,it.y,it.z,gt.x,gt.y,gt.z,At,wt,ke);$([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const et=$([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),Z=$([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),J=$([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),pt=[[et,-.862,.51,2.72],[et,-.96,.73,2.98],[et,-1.18,.64,3.18],[et,-1.29,.91,2.92],[et,-1.33,.37,3.14],[J,-1.13,1.09,3.22],[J,-1.39,.82,3.435],[J,-1.63,.51,3.43],[J,-1.71,1.1,3.16],[J,-1.89,.81,3.448],[Z,-1.66,.56,2.81],[Z,-1.93,.42,3.15],[Z,-2.18,.59,3.01],[Z,-2.12,.88,3.31],[Z,-2.02,1.09,2.94],[Z,-1.99,.56,2.76],[et,-1.21,.65,2.635],[J,-1.66,.69,3.2],[Z,-1.99,.59,3.3]],nt=new ot;for(const[it,gt,At,wt]of pt){const mt=H(gt,At,wt);V(it,mt,P(R,.009,.015),.006);for(let Tt=0;Tt<12;Tt++){const Wt=Tt*2.4+P(R,-.44,.44),i0=P(R,.072,.213),Ut=it.clone().lerp(mt,P(R,.26,.98)),t0=wt+P(R,-.12,.186),Rt=Math.max(Math.min(t0,Ut.y)<2.98?.444:.22,At+i0*Math.cos(Wt)),Ct=H(gt+i0*Math.sin(Wt),Rt,t0);V(Ut,Ct,.004,.002);const Xt=ee.smoothstep(t0,2.68,3.49),g0=Math.round(42*I);for(let M0=0;M0<g0;M0++){const W0=Math.sqrt((M0+L())/g0);nt.lerpVectors(Ut,Ct,W0);const x0=Xt*W0,V0=$0(L,L()<.39+.61*x0?2:1).multiplyScalar(P(L,.73,1.48)+x0*1.17);V0.r*=1.05+.51*x0,I0(h,nt.x,nt.y,nt.z,P(L,.38,2.65)-.29*x0,Wt+2.4*M0,L()*6.28,P(L,.05,.091),V0)}}}const Mt=H(-1.64,.36,3.124),Bt=H(-1.48,-.05,3.018),_t=H(-1.454,-.247,2.862);V(J,Mt,.014,.011),V(Mt,Bt,.011,.009),V(Bt,_t,.009,.008);const xt=l0(21962248);for(const[it,gt,At,wt]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const mt=H(it,gt,At);V(_t,mt,.007,.004);for(let Tt=0;Tt<7;Tt++){const Wt=2.4*Tt,i0=_t.clone().lerp(mt,P(xt,.31,.98)),Ut=H(it+wt*Math.cos(Wt),gt+.038*Math.sin(Wt),At+P(xt,-.107,.073));V(i0,Ut,.003,.0015);const t0=Math.round(34*I);for(let Rt=0;Rt<t0;Rt++){nt.lerpVectors(i0,Ut,Math.sqrt((Rt+xt())/t0));const Ct=$0(xt,xt()<.39?2:1).multiplyScalar(P(xt,.73,1.48));I0(h,nt.x,nt.y,nt.z,P(xt,.87,2.73),Wt+Rt*2.4,xt()*6.28,P(xt,.043,.079),Ct)}}}}{const R=l0(21962287),L=l0(22872197),H=(_t,xt,it)=>{const[gt,At]=Q(It,_t,-it);return new ot(gt,xt,At)},$=(_t,xt,it,gt)=>A(_t.x,_t.y,_t.z,xt.x,xt.y,xt.z,it,gt),V=H(1.13,.31,.34),et=H(1.19,1.39,.27),Z=H(1.04,1.67,.236),J=H(.82,2.08,.268);$(V,et,.032,.022),$(et,Z,.022,.016),$(Z,J,.016,.011);const pt=[[J,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[J,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[Z,[[.81,1.92],[.69,1.86],[.65,1.61]]],[et,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[J,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[J,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[Z,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[_t,xt]of pt){let it=_t;for(const[gt,[At,wt]]of xt.entries()){const mt=H(At,wt,P(R,.295,.359));$(it,mt,.011-.0015*gt,.009-.0014*gt);const Tt=wt>2.3?10:4;for(let Wt=0;Wt<Tt;Wt++){const i0=it.clone().lerp(mt,(Wt+.5)/Tt),Ut=H(At+P(R,-.018,.098),wt+P(R,Math.abs(At)<.46?-.01:-.075,.132),P(R,.326,.459));$(i0,Ut,.004,.0018);const t0=new ot;for(let Ct=0;Ct<Math.round(9*I);Ct++)t0.lerpVectors(i0,Ut,L()),I0(h,t0.x,t0.y,t0.z,P(L,.42,2.41),Ct*2.4,L()*6.28,P(L,.048,.103),$0(L,1));if(Wt%4===0)continue;const Rt=is(L);for(let Ct=0;Ct<Math.round(13*I);Ct++)t0.lerpVectors(i0,Ut,P(L,.42,1)),I0(p,t0.x,t0.y,t0.z,L()*6,L()*6,L()*6,P(L,.027,.059),Rt.clone().multiplyScalar(P(L,.65,1.34)))}it=mt}}const nt=l0(228741),Mt=l0(219641),Bt=[[J,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[J,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[Z,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[Z,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[J,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[J,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[J,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[_t,xt]of Bt){let it=_t;for(const[gt,At]of xt){const wt=H(gt,At,P(nt,.355,.452));$(it,wt,it===_t?.016:.01,.007);for(let mt=0;mt<8;mt++){const Tt=it.clone().lerp(wt,(mt+.5)/8),[Wt]=v0(It,Tt.x,Tt.z),i0=P(nt,-.132,.205),Ut=H(Wt+P(nt,-.094,.094),Math.max(Math.abs(Wt)<.6?2.56:0,Tt.y+i0),P(nt,.367,.592));$(Tt,Ut,.004,.0015);const t0=new ot;for(let Rt=0;Rt<Math.round(24*I);Rt++)t0.lerpVectors(Tt,Ut,Mt()),I0(h,t0.x,t0.y,t0.z,P(Mt,.32,2.7),Rt*2.4,Mt()*6,P(Mt,.046,.091),$0(Mt).multiplyScalar(P(Mt,.86,1.72)));if(nt()<.17)for(let Rt=0;Rt<6;Rt++)t0.lerpVectors(Tt,Ut,P(Mt,.7,1)),I0(p,t0.x,t0.y,t0.z,Mt()*6,Mt()*6,Mt()*6,P(Mt,.026,.051),is(Mt))}it=wt}}}{const R=l0(22872196),L=new Ro(1,7),H=L.getAttribute("position"),$=it=>Math.sign(it)*Math.pow(Math.abs(it),.58);for(let it=0;it<H.count;it++){const gt=H.getX(it),At=H.getY(it),wt=H.getZ(it),mt=.014*Math.sin(13*gt+9*wt+8*At),Tt=$(At),Wt=.068*Math.sin(5*gt+1.7*wt)+.044*Math.cos(8*wt-3*gt),i0=.86+.545*Tt+(.5+.5*Tt)*Wt,Ut=ee.smoothstep(Tt,-.96,-.08),t0=ee.smoothstep(i0,.427,.62),Rt=t0*ee.smoothstep(gt,-.14,.75),Ct=1.145+.125*Ut+$(gt)*(.47+.111*Ut+mt-.055*Tt*Tt)+Rt*(.269-.062*Tt+.026*Math.cos(8*wt+4*At)),Xt=-.56-.04*Ut+$(wt)*(.291+.024*Ut+mt-.052*Tt*Tt)-t0*(.042+.029*Math.max(0,-wt))-.026*Rt,[g0,M0]=Q(It,Ct,Xt);H.setXYZ(it,g0,i0,M0)}L.computeVertexNormals(),w.push(L);const V=new ot,et=new ot,Z=it=>{const gt=3*Math.floor(it()*H.count/3);V.fromBufferAttribute(H,gt).lerp(et.fromBufferAttribute(H,gt+1),it()),V.lerp(et.fromBufferAttribute(H,gt+2),1-Math.sqrt(it()))};for(let it=0;it<Math.round(4900*I);it++){if(Z(R),V.y<.522)continue;const gt=ee.smoothstep(V.y,.34,1.4),At=$0(R,2).multiplyScalar(P(R,.75,1.46)+gt*.69);I0(h,V.x,V.y,V.z,P(R,.12,2.36),it*2.4,R()*6.28,P(R,.052,.082),At)}const J=l0(22872143);for(let it=0;it<38;it++){const gt=.783+.835*(it+J())/38,At=.303*ee.smoothstep(gt,1.4,1.61),[wt,mt]=Q(It,gt,P(J,-.909,-.849)),[Tt,Wt]=Q(It,gt+At+P(J,-.07,.117),P(J,-.995,-.944)),i0=P(J,.524,.736),Ut=.471;A(wt,.349,mt,wt,Ut,mt,.006,.004),A(wt,Ut,mt,Tt,i0,Wt,.004,.002);for(let t0=0;t0<Math.round(37*I);t0++){const Rt=J(),Ct=$0(J,J()<.44?2:0).multiplyScalar(P(J,.82,1.51));I0(u,wt+Rt*(Tt-wt),Ut+Rt*(i0-Ut),mt+Rt*(Wt-mt),P(J,.31,2.24),t0*2.4,J()*6,Math.min(.82*(Ut+Rt*(i0-Ut)-.425),P(J,.043,.079)),Ct)}}const pt=l0(25402196),nt=l0(21962286);for(let it=0;it<340;it++){Z(nt);const[gt,At]=v0(It,V.x,V.z);if(V.y<.76||gt>.89||At>-.51)continue;const[wt,mt]=Q(It,Math.max(.592,gt-P(nt,.08,.175)),At-.066),Tt=V.y+P(nt,-.018,.131);A(V.x,V.y,V.z,wt,Tt,mt,.005,.002);for(let Wt=0;Wt<Math.round(15*I);Wt++){const i0=nt();I0(u,V.x+(wt-V.x)*i0,V.y+(Tt-V.y)*i0,V.z+(mt-V.z)*i0,P(nt,.27,2.1),Wt*2.4,nt()*6,P(nt,.045,.073),$0(nt,2))}if(it%2)for(let Wt=0;Wt<5;Wt++)I0(u,wt,Tt,mt,nt()*6,Wt*2.4,nt()*6,P(nt,.023,.045),$0(pt,2))}const Mt=l0(21962327);for(let it=0;it<192;it++){Z(Mt);const[gt,At]=v0(It,V.x,V.z);if(V.y<.55||At>-.77&&V.y<1.25)continue;const[wt,mt]=Q(It,gt+P(Mt,-.024,.024),Math.max(-1.023,At-(At<-.77?.044:.016))),Tt=V.y+P(Mt,.012,.061);A(V.x,V.y,V.z,wt,Tt,mt,.004,.002);const Wt=3+Math.floor(Mt()*4),i0=At<-.83&&gt>.89&&Tt>.77&&Tt<1.24&&(gt>1.58||it%2===0),Ut=Math.abs(gt-.85)<.035&&Tt>1.3&&Tt<1.4&&At>-.86&&At<-.68||Math.abs(gt-1.71)<.08&&Tt>1.37&&At>-.8&&At<-.71;for(let t0=0;t0<Wt;t0++){const Rt=P(Mt,.68,1.25),Ct=i0?new y0(.49*Rt,.63*Rt,.99*Rt):$0(pt,2).multiplyScalar(Rt);Ut&&Ct.setRGB(.42*Rt,.56*Rt,.95*Rt),I0(i0?g:u,wt,Tt,mt,P(Mt,.15,2.45),t0*2.4+it,Mt()*6.28,P(Mt,.021,.044),Ct)}}const Bt=l0(22872146),_t=new ji,xt=new Ko;_t.direction.set(It.cx,0,It.cz);for(const[it,gt]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[At,wt]=Q(It,it+P(Bt,-.036,.051),-1.12);_t.origin.set(At,gt-.052,wt);let mt=1/0;for(let Ut=0;Ut<H.count;Ut+=3)xt.setFromAttributeAndIndices(H,Ut,Ut+1,Ut+2),_t.intersectTriangle(xt.a,xt.b,xt.c,!1,et)&&(mt=Math.min(mt,et.distanceTo(_t.origin)));if(!Number.isFinite(mt))continue;_t.at(mt,V);const[Tt,Wt]=Q(It,it,P(Bt,-1.026,-1.011));A(V.x,V.y,V.z,Tt,gt,Wt,.0038,.002);for(let Ut=0;Ut<8;Ut++){const t0=(Ut+Bt())*.096,Rt=$0(Bt,2).multiplyScalar(P(Bt,.83,1.38));I0(u,V.x+t0*(Tt-V.x),V.y+t0*(gt-V.y),V.z+t0*(Wt-V.z),P(Bt,.33,2.18),Ut*2.4,Bt()*6,P(Bt,.029,.046),Rt)}const i0=4+Math.floor(4*Bt());for(let Ut=0;Ut<i0;Ut++){const t0=2.4*Ut,Rt=.025*Math.sqrt(Ut/i0),[Ct,Xt]=Q(It,it+Rt*Math.cos(t0),-1.036),g0=gt+Rt*Math.sin(t0);A(Tt,gt,Wt,Ct,g0,Xt,.0016,.001);const M0=P(Bt,.89,1.38);I0(g,Ct,g0,Xt,P(Bt,.69,1.84),P(Bt,-.43,1.44),t0,P(Bt,.016,.027),new y0(.46*M0,.61*M0,1.04*M0))}}}{const R=It,L=l0(21962287),H=l0(2287591),$=new Ro(1,4),V=$.getAttribute("position"),et=gt=>Math.sign(gt)*Math.pow(Math.abs(gt),.66);for(let gt=0;gt<V.count;gt++){const At=V.getX(gt),wt=V.getY(gt),mt=V.getZ(gt),Tt=.018*Math.sin(7*At+9*mt+5*wt),Wt=1-.24*ee.smoothstep(wt,-.36,.91),[i0,Ut]=Q(R,-1-.035*wt+et(At)*(.251+Tt)*Wt,-.43+et(mt)*(.134+Tt)*Wt);V.setXYZ(gt,i0,.815+et(wt)*(.462+Tt)-.044*At+.028*mt,Ut)}$.computeVertexNormals(),w.push($);const Z=$.getAttribute("normal"),J=new ot,pt=new ot,nt=new ot,Mt=new ot,Bt=new ot,_t=new ot,xt=new Ne,it=new Ko;for(let gt=0;gt<V.count;gt+=3){it.setFromAttributeAndIndices(V,gt,gt+1,gt+2),nt.fromBufferAttribute(Z,gt);const At=-nt.x*R.cx-nt.z*R.cz,wt=.18+.82*ee.smoothstep(At,-.45,.68),mt=Math.floor(it.getArea()*wt*2950*Math.sqrt(I)+L());for(let Tt=0;Tt<mt;Tt++){if(J.lerpVectors(it.a,it.b,L()).lerp(it.c,1-Math.sqrt(L())),J.y<.458)continue;Mt.set(0,1,0),Math.abs(nt.y)>.94&&Mt.set(1,0,0),Mt.cross(nt).normalize().applyAxisAngle(nt,L()*Math.PI);const Wt=ee.smoothstep(J.y+P(L,-.108,.108),.68,1.32),i0=ee.smoothstep(.55*nt.y+.36*At+P(H,-.42,.42),-.25,.93),Ut=$0(L,2).multiplyScalar(P(L,.58,1.12)+.72*i0+.19*Wt);Ut.r*=1.08+.34*i0,Ut.b*=.61,J.y>1.17&&L()<.1&&Ut.setRGB(.37,.13,.036);for(const t0 of[-1,1]){Bt.copy(Mt).multiplyScalar(t0).applyAxisAngle(nt,P(H,-.51,.51)).addScaledVector(nt,P(L,.26,1.08)),Bt.y+=P(L,-.27,.31)+.54*Wt,Bt.normalize(),_t.crossVectors(Bt,nt).normalize().applyAxisAngle(Bt,P(L,-.78,.78)),xt.makeBasis(_t,Bt,pt.crossVectors(_t,Bt));const Rt=P(L,.03,.051+.007*Wt)*(.93+.18*i0)*ee.smoothstep(J.y,.39,.49);xt.scale(pt.set(Rt*P(H,.68,1.05),Rt,Rt)).setPosition(J),u.add(xt,Ut.clone().multiplyScalar(P(L,.64,1.26)))}}}}for(const R of e5)ht(...R.from,...R.to,R.height,R.depth);for(const R of o5)R0(...R.at,R.height,R.crown,!1);const Ve=[h.build("leaves"),u.build("hedge-leaves"),l.build("big-leaves"),p.build("bougainvillea"),g.build("flowers"),f.build("fan-palms"),r.build("feather-palms"),i.build("blades"),d.build("lawn-tufts"),v.build("fallen-petals"),m.build("dry-leaves"),y.build("herbs"),yt.build("elena-straps")];if(k.vertexCount){const R=new U0(k.build(),e.ironBlack);R.castShadow=!0,R.receiveShadow=!0,a.add(R)}for(const R of Ve)R&&a.add(R);const xe=(R,L,H)=>{if(!R.length)return;const $=tn(R),V=new U0($,L);V.castShadow=!0,V.receiveShadow=!0,V.name=H,a.add(V)};return xe(z,e.bark,"trunks"),b.length&&xe(b,K1(new y0(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),ke.push(...ut),xe(ke,K1(new y0(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),xe(S,e.palmBark,"palm-trunks"),xe(T,e.foliageCore,"hedge-cores"),xe(w,e.foliageCore,"foliage-cores"),xe(x,e.soilMound,"soil-mounds"),{group:a,obstacles:q,emitters:E}}function tn(e){const o=[],t=[],n=[],s=[];for(const c of e){const h=(c.index,c),u=o.length/3,l=h.getAttribute("position"),p=h.getAttribute("normal"),g=h.getAttribute("uv");for(let f=0;f<l.count;f++)o.push(l.getX(f),l.getY(f),l.getZ(f)),p?t.push(p.getX(f),p.getY(f),p.getZ(f)):t.push(0,1,0),g?n.push(g.getX(f),g.getY(f)):n.push(0,0);if(h.index)for(let f=0;f<h.index.count;f++)s.push(h.index.getX(f)+u);else for(let f=0;f<l.count;f++)s.push(u+f);c.dispose()}const a=new jo;return a.setAttribute("position",new ye(o,3)),a.setAttribute("normal",new ye(t,3)),a.setAttribute("uv",new ye(n,2)),a.setIndex(o.length/3>65535?new ur(s,1):new pr(s,1)),a.computeBoundingSphere(),a}let Oe=[],un=[];function Lo(e,o,t,n,s=28){const a=new vr(e.map(([c,h])=>new qe(c,h)),s);return a.translate(o,t,n),a}function Ja(e,o,t=0){for(const n of qo)if(Gs(n,e,o).d<=n.hw+t)return!0;for(const n of no)if(po(n,e,o,t))return!0;return e>Y0.x0-t&&e<Y0.x1+t&&o>Y0.z0-t&&o<Y0.z1+t}function v5(){const e=[];for(const t of qo)for(const n of Tl(t,t.front))e.push([fo(n)]);e.push([fo(ge(p0,-2.6,mo+.01,-q0-.3,q0+.3))]);for(const{side:t,bays:n}of Dn)for(const s of n)e.push([fo(ge(p0,s-sn/2-.04,s+sn/2+.04,t*(q0+.25),t*(q0+d1+.12)))]);e.push([fo(ge(p0,Se.a0,Se.a1,-Se.hw,Se.hw))]),e.push([fo(ge(p0,Be.a0-.01,Be.a1+.3,-1.7-.32,Be.hw+.32))]),e.push([fo(ge(Ce,-1,co+1.05,-ue-.3,ue+.3))]),e.push([fo([[Y0.x0,Y0.z0],[Y0.x1,Y0.z0],[Y0.x1,Y0.z1],[Y0.x0,Y0.z1]])]);for(const t of ta)e.push([fo(t)]);e.push([fo(Tr)]),e.push([fo(ge(g1,-.4,4.55,-.6,.6))]),e.push([fo(ge(ze,-1.2,go+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([fo(o)]),e}function fo(e){const o=e.map(s=>[s[0],s[1]]),t=o[0],n=o[o.length-1];return(t[0]!==n[0]||t[1]!==n[1])&&o.push([t[0],t[1]]),o}function or(e,o,t){for(const n of e){if(!je(o,t,n[0]))continue;let s=!1;for(let a=1;a<n.length;a++)je(o,t,n[a])&&(s=!0);if(!s)return!0}return!1}function Xo(e){return(o,t,n,s,a,c,h)=>{const u=(t+n)/2,l=(s+a)/2,p=e.p[0]+e.d[0]*u+e.n[0]*l,g=e.p[1]+e.d[1]*u+e.n[1]*l;o.obox(p,g,e.d[0],e.d[1],Math.abs(n-t),Math.abs(a-s),c,h)}}function g5(e,o,t,n,s,a){const c=(r,i)=>[o.p[0]+o.d[0]*r+o.n[0]*i,o.p[1]+o.d[1]*r+o.n[1]*i],h=c(t,.02),u=c(n,.02),l=c(n,a),p=c(t,a),g=s-a*.38;e.awning.quad([h[0],s,h[1]],[p[0],g,p[1]],[l[0],g,l[1]],[u[0],s,u[1]]),e.awning.quad([p[0],g,p[1]],[p[0],g-.2,p[1]],[l[0],g-.2,l[1]],[l[0],g,l[1]]);const f=Xo(o);for(const r of[t+.05,n-.05])f(e.ironB,r-.01,r+.01,0,a,g-.02,g)}function w5(e,o,t,n,s){const a=Xo(o),c=s/2;ms(e,a,t,.85,n+.1,n+2.15),a(e.timberDark,t-c,t+c,0,.95,n-.12,n);for(const i of[t-c+.1,t,t+c-.1])a(e.timberDark,i-.05,i+.05,0,.85,n-.3,n-.12);a(e.timber,t-c,t+c,.88,.95,n+.95,n+1);for(let i=t-c+.04;i<=t+c-.03;i+=.12)a(e.ironB,i-.009,i+.009,.9,.92,n,n+.95);for(const i of[-1,1]){a(e.timber,t+i*c-.035,t+i*c+.035,0,.95,n+.95,n+1);for(let d=.08;d<.9;d+=.12)a(e.ironB,t+i*c-.009,t+i*c+.009,d-.009,d+.009,n,n+.95)}const h=(i,d)=>[o.p[0]+o.d[0]*i+o.n[0]*d,o.p[1]+o.d[1]*i+o.n[1]*d],u=n+2.55,l=h(t-c-.15,0),p=h(t+c+.15,0),g=h(t+c+.15,1.15),f=h(t-c-.15,1.15),r=Math.hypot(1.15,.42);e.roof.quadUV([f[0],u-.42,f[1]],[g[0],u-.42,g[1]],[p[0],u,p[1]],[l[0],u,l[1]],[0,0],[s+.3,0],[s+.3,r],[0,r]),e.soffit.quad([l[0],u-.05,l[1]],[p[0],u-.05,p[1]],[g[0],u-.46,g[1]],[f[0],u-.46,f[1]]),a(e.terra,t-c-.15,t+c+.15,1.08,1.15,u-.5,u-.42);for(const i of[-1,1])a(e.timberDark,t+i*(c+.05)-.05,t+i*(c+.05)+.05,0,1.05,u-.5,u-.42),a(e.timberDark,t+i*(c+.05)-.04,t+i*(c+.05)+.04,0,.08,u-1.1,u-.42)}function x5(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const t=new na(e);return t.colorSpace=cc,t.anisotropy=4,A0({key:"elena-lion",physical:!0,params:{map:t},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Ra(e,o,t,n,s=e.pane){const a=n-.51,[c,h]=Q(o,t,0);for(const u of[-.077,.077])for(const l of[-.077,.077])j0(e.ironB,o,t+u-.006,t+u+.006,l-.006,l+.006,a,a+.245);if(o===p0){Oe.push(Lo([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],c,a+.202,h));for(const[g,f]of[[.252,.132],[.28,.084],[.345,.019]])Oe.push(new Xs(f,.004,6,24).rotateX(Math.PI/2).translate(c,a+g,h));const u=ge(o,t-.074,t+.074,-.074,.074);for(let g=0;g<u.length;g++){const[f,r]=u[g],[i,d]=u[(g+1)%u.length];s.quad([f,a,r],[i,a,d],[i,a+.244,d],[f,a+.244,r])}e.ironB.horizontal(ge(o,t-.083,t+.083,-.083,.083),a+.244,!1);let l=ge(o,t-.09,t+.09,-.09,.09),p=a-.012;for(const[g,f]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const r=ge(o,t-g,t+g,-g,g);for(let i=0;i<4;++i){const d=(i+1)%4;e.ironB.quad([l[i][0],p,l[i][1]],[l[d][0],p,l[d][1]],[r[d][0],a-f,r[d][1]],[r[i][0],a-f,r[i][1]])}l=r,p=a-f}e.ironB.horizontal(l,p,!1)}else j0(e.pane,o,t-.074,t+.074,-.074,.074,a,a+.245);j0(e.ironB,o,t-.09,t+.09,-.09,.09,a-.012,a+.01),Oe.push(Lo([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],c,a+.245,h)),o===p0?Oe.push(Lo([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],c,a-.07,h)):Oe.push(Lo([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],c,a-.07,h))}function sr(e,o,t,n,s,a,c,h){const u=[o.d[0]*Math.cos(c)*h+o.n[0]*Math.sin(c),o.d[1]*Math.cos(c)*h+o.n[1]*Math.sin(c)],l=o.p[0]+o.d[0]*t+o.n[0]*.03,p=o.p[1]+o.d[1]*t+o.n[1]*.03,g=l+u[0]*(n/2),f=p+u[1]*(n/2),r=[u[0]*h,u[1]*h];e.timber.obox(g,f,r[0],r[1],n,.035,s,s+.06),e.timber.obox(g,f,r[0],r[1],n,.035,a-.06,a);for(const i of[-1,1])e.timber.obox(g+u[0]*i*(n/2-.025),f+u[1]*i*(n/2-.025),r[0],r[1],.05,.035,s,a);for(let i=s+.08;i<a-.08;i+=.055)e.timber.obox(g,f,r[0],r[1],n-.08,.026,i,i+.035)}function Mo(e,o,t,n,s,a,c,h=e.timber){o(h,t,t+.05,c,c+.035,s,a),o(h,n-.05,n,c,c+.035,s,a),o(h,t,n,c,c+.035,s,s+.06),o(h,t,n,c,c+.035,a-.06,a);for(let l=s+.08;l<a-.08;l+=.055)o(h,t+.04,n-.04,c+.005,c+.035-.004,l,l+.035)}function ea(e,o,t,n,s,a,c,h=!1){const u=n/2+.06,l=.016,p=h?-.005:.01;for(let g=t-u+.05;g<=t+u-.04;g+=.105)o(e.ironG,g-l/2,g+l/2,c-l,c,s-.02,a+.02);for(const g of[s+.05,(s+a)/2,a-.05])o(e.ironG,t-u,t+u,c-l*1.4,c+.004,g-.012,g+.012),o(e.ironG,t-u-.01,t-u+.01,p,c,g-.01,g+.01),o(e.ironG,t+u-.01,t+u+.01,p,c,g-.01,g+.01);if(h)for(const g of[t-u,t+u])o(e.ironG,g-.008,g+.008,c-l,c,s-.02,a+.02);else for(let g=s+.2;g<a-.1;g+=.3)o(e.ironG,t-u-.008,t-u+.008,.02,c,g-.008,g+.008),o(e.ironG,t+u-.008,t+u+.008,.02,c,g-.008,g+.008);o(e.painted,t-u-.08,t+u+.08,0,c+.07,a+.03,a+.1),o(e.painted,t-u-.04,t+u+.04,0,c+.04,a+.1,a+.15),o(e.terra,t-u-.05,t+u+.05,0,c+.05,s-.1,s-.03)}let B1=[];function ei(e,o,t,n){e({obox:(a,c,h,u,l,p,g)=>B1.push([a,c,g,n])},o-.01,o+.01,0,.002,t,t+.01)}function ms(e,o,t,n,s,a){const c=n/2;ei(o,t,s-.11,c+.08);const h=.17;o(e.glass,t-c,t+c,-.02,.006,s,a),o(e.painted,t-c-.12,t-c,0,h,s-.02,a+.12),o(e.painted,t+c,t+c+.12,0,h,s-.02,a+.12),o(e.painted,t-c-.12,t+c+.12,0,h,a,a+.12),o(e.painted,t-c-.17,t+c+.17,0,h-.03,a+.12,a+.17),o(e.timberDark,t-.02,t+.02,0,.02,s,a),o(e.timberDark,t-c,t+c,0,.02,s+(a-s)*.62,s+(a-s)*.62+.04),o(e.terra,t-c-.14,t+c+.14,0,h+.07,s-.06,s),o(e.painted,t-c-.1,t+c+.1,0,h-.02,s-.11,s-.06)}function b5(e,o,t,n,s){const a=n/2,c=2.12,h=s()<.7?e.timber:e.timberDark;o(h,t-a,t+a,-.04,0,0,c);const u=n>1.15?2:1,l=n/u;for(let p=0;p<u;p++){const g=t-a+p*l;for(let f=0;f<3;f++){const r=.18+f*.64;o(h,g+.09,g+l-.09,0,.022,r,r+.52)}o(e.ironB,g+l*(p===0?.85:.15)-.015,g+l*(p===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-a-.09,t-a,-.04,.1,0,c+.09),o(e.timberDark,t+a,t+a+.09,-.04,.1,0,c+.09),o(e.timberDark,t-a-.09,t+a+.09,-.04,.1,c,c+.09),o(e.painted,t-a-.24,t-a-.09,0,.2,0,c+.24),o(e.painted,t+a+.09,t+a+.24,0,.2,0,c+.24),o(e.painted,t-a-.24,t+a+.24,0,.2,c+.09,c+.24),o(e.terra,t-a-.05,t+a+.05,0,.34,0,.11),o(e.ceramic,t+a+.32,t+a+.54,0,.015,1.55,1.72),o(e.coir,t-a+.08,t+a-.08,.36,.86,0,.018),o(e.timberDark,t-a+.06,t+a-.06,.34,.36,0,.02),o(e.painted,t-a-.4,t-a-.32,0,.025,1.18,1.28),o(e.painted,t-a-.385,t-a-.335,0,.012,1.28,2.2),s()<.55&&(o(e.ironG,t+a+.3,t+a+.58,0,.1,1,1.32),ei(o,t+a+.44,1,.13),o(e.ironB,t+a+.34,t+a+.54,.1,.106,1.24,1.26))}function oi(e,o,t,n){o(e.painted,t-.13,t+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(e.ironB,t-.1,t+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function Qa(e,o,t,n){o(e.painted,t-.045,t+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(e.ironB,t-.06,t+.06,0,.05,s,s+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,n-.22,n-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function si(e,o){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function y5(e,o,t){const n=Xo(o),s=(r,i,d=0)=>[o.p[0]+r*o.d[0]+d*o.n[0],i,o.p[1]+r*o.d[1]+d*o.n[1]],a=t?3.01:3.45,c=t?5.035:4.62,h=.1,u=-.17,l=t?.84:.76,p=t?.11:.98,g=p+l+(t?.3:.18),f=(r,i,d,w=d,x=o.H)=>{e.stucco.quadUV(s(i,w),s(r,d),s(r,x),s(i,x),[o.len-i,w],[o.len-r,d],[o.len-r,x],[o.len-i,x])};f(0,o.len,-.02,-.02,a),f(0,p,a),f(p+l,g,a),f(g+l,o.len,a);for(const r of[p,g]){const i=r+l;e.stucco.quad(s(r,a,u),s(r,a),s(r,c),s(r,c,u)),e.stucco.quad(s(i,a),s(i,a,u),s(i,c,u),s(i,c)),n(e.painted,r,i,u,.018,a-.036,a),e.painted.quad(s(r,a-.036),s(r,a-.036,.018),s(i,a-.036,.018),s(i,a-.036));const d=m=>c+4*h*m*(1-m);for(let m=0;m<12;m++){const y=r+l*m/12,M=r+l*(m+1)/12,k=d(m/12),z=d((m+1)/12);f(y,M,k,z),e.stucco.quad(s(y,k,u),s(y,k),s(M,z),s(M,z,u)),e.timberDark.quad(s(M,c-.04,u),s(y,c-.04,u),s(y,k,u),s(M,z,u))}e.glass.quad(s(i,a,u),s(r,a,u),s(r,c-.04,u),s(i,c-.04,u)),n(e.timberDark,r,i,u,-.08,c-.055,c-.024),e.timberDark.quad(s(r,c-.055,u),s(r,c-.055,-.08),s(i,c-.055,-.08),s(i,c-.055,u));for(const m of[r,i-.032])n(e.timberDark,m,m+.032,u,-.08,a,c-.055);const w=t?.385:.345,x=a+.014,v=c-.059;for(const m of[!1,!0]){const y=!t&&m&&r===p?80*Math.PI/180:0,M=Math.cos(y),k=Math.sin(y),z=m?i-.033-w*M:r+.033,b=-.073+w*k,S=(D,_,j)=>s(z+D*M+j*k,_,b-D*k+j*M),[T,,q]=S(0,0,0),E=Xo({p:[T,q],d:[o.d[0]*M-o.n[0]*k,o.d[1]*M-o.n[1]*k],n:[o.n[0]*M+o.d[0]*k,o.n[1]*M+o.d[1]*k]}),I=m?i-.033:r+.033;for(const D of[x+.12,v-.17])n(e.ironB,I-.011,I+.011,-.092,-.052,D,D+.05);const A=.036,C=(D,_,j,F)=>{E(e.timber,D,_,-.019,.019,j,F),e.timber.quad(S(D,j,-.019),S(D,j,.019),S(_,j,.019),S(_,j,-.019))};C(0,A,x,v),C(w-A,w,x,v);const G=(x+v)/2,W=t?21:11;for(const[D,_]of[[x,x+.05],[G-.03,G+.03],[v-.05,v]])C(A,w-A,D,_);for(const D of[x+.05,G+.03])for(let _=0;_<W;_++){const j=D+.003+_*(t?.0425:.041),F=A,B=w-A;e.timber.quad(S(B,j,.015),S(F,j,.015),S(F,j+.032,-.014),S(B,j+.032,-.014)),e.timberDark.quad(S(F,j,.015),S(B,j,.015),S(B,j+.026,-.014),S(F,j+.026,-.014)),e.timberDark.quad(S(F,j+.026,-.014),S(B,j+.026,-.014),S(B,j+.032,-.014),S(F,j+.032,-.014))}}}}function M5(e,o){const t=Xo(o),n=(v,m,y)=>[o.p[0]+v*o.d[0]+y*o.n[0],m,o.p[1]+v*o.d[1]+y*o.n[1]],s=(v,m,y,M,k,z,b)=>{t(v,m,y,M,k,z,b),v.quad(n(m,z,M),n(m,z,k),n(y,z,k),n(y,z,M))},a=2.96,c=5.16,h=o.len-.095,u=v=>o.len-.126*v,l=(v,m,y)=>{const M=A=>[n(0,A,0),n(o.len,A,0),n(u(.945),A,.945),n(0,A,.945)],[k,z,b,S]=M(m),[T,q,E,I]=M(y);v.quad(k,S,b,z),v.quad(T,q,E,I),v.quad(b,S,I,E),v.quad(S,k,T,I),v.quad(z,b,E,q)};l(e.painted,a-.17,a-.025),l(e.terra,a-.025,a),s(e.timberDark,0,h,.77,.895,c,c+.105),s(e.painted,0,h,.79,.946,c+.105,c+.21),s(e.painted,0,h,.93,.967,c+.116,c+.139);const p=[.19,1.31,2.52,h-.19];for(const v of p){s(e.timber,v-.05,v+.05,.78,.88,a,c-.068);for(const[m,y]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(e.timberDark,v-y,v+y,.763,.895,c+m,c+Math.min(0,m+.025))}const g=(v,m)=>{s(e.timber,v,m,.803,.863,a+.845,a+.89),s(e.timber,v,m,.807,.859,a+.055,a+.09);const y=Math.ceil((m-v)/.115);for(let M=1;M<y;M++){const k=v+(m-v)*M/y;t(e.timberDark,k-.012,k+.012,.818,.848,a+.09,a+.845)}};let f=0;for(const v of p)g(f,v-.05),f=v+.05;g(f,h);const r=.99,i=o.H-.09,d=c+.21,w=v=>n(v*o.len/u(r),i-.085,0),x=v=>n(v,d-.085,r);e.soffit.quad(w(0),x(0),x(u(r)),w(u(r)));for(let v=0;v<17;v++){const m=u(r)/17,y=M=>.038*(1-Math.cos(M*Math.PI/3));for(let M=0;M<6;M++){const k=(v+M/6)*m,z=(v+(M+1)/6)*m,b=y(M),S=y(M+1),T=n(k*o.len/u(r),i+b,0),q=n(z*o.len/u(r),i+S,0),E=n(z,d+S,r),I=n(k,d+b,r);e.eaveClay.quad(T,q,E,I);const A=n(k,d+b-.032,r),C=n(z,d+S-.032,r);e.eaveClay.quad(C,A,I,E),e.painted.quad(x(z),x(k),A,C),!v&&!M&&e.painted.quad(x(k),w(k),T,I),v===16&&M===5&&e.painted.quad(w(z),x(z),E,q)}}}function z5(e,o,t){const n=Xo(o),s=o.len;if(s<2.4)return;const a=Math.max(1,Math.floor((s-.6)/2.7)),c=s/a,h=Pr.some(({facade:l})=>[o.p,o.q].every(([p,g])=>l.some(([f,r])=>Math.hypot(p-f,g-r)<.001))),u=o.H>4.5;for(let l=0;l<a;l++){const p=c*(l+.5),g=t(),f=g<.62&&t()<.55;if(!h&&g<.62?(ms(e,n,p,.8,1,2),f?(Mo(e,n,p-.41,p-.01,1.01,1.99,.03,e.shutterG),Mo(e,n,p+.01,p+.41,1.01,1.99,.03,e.shutterG)):(Mo(e,n,p-.98,p-.56,1.01,1.99,0,e.shutterG),Mo(e,n,p+.56,p+.98,1.01,1.99,0,e.shutterG))):!h&&g<.8&&(ms(e,n,p,.5,1.45,1.95),ea(e,n,p,.5,1.45,1.95,.1)),u&&t()<.85){const r=t()<.5;si(o.p,o.q)||(ms(e,n,p,.8,3.55,4.75),r?(Mo(e,n,p-.98,p-.56,3.56,4.74,0,e.shutterG),Mo(e,n,p+.56,p+.98,3.56,4.74,0,e.shutterG)):(Mo(e,n,p-.41,p-.01,3.56,4.74,.03,e.timber),Mo(e,n,p+.01,p+.41,3.56,4.74,.03,e.timber)))}t()<.3&&oi(e,n,p+.9,.3)}s>3&&t()<.6&&Qa(e,n,s-.25,o.H)}function S5(e,o,t,n,s){e.stucco.obox(o,t,1,0,.6,.48,n,n+s),e.painted.obox(o,t,1,0,.7,.58,n+s,n+s+.06);for(const a of[-1,1])e.painted.obox(o+a*.24,t,1,0,.1,.4,n+s+.06,n+s+.3);e.terra.obox(o,t,1,0,.8,.66,n+s+.3,n+s+.36),e.roof.obox(o,t,1,0,.74,.6,n+s+.36,n+s+.44)}function k5(e,o,t,n){ms(e,o,t,.85,n+.1,n+2.15),o(e.painted,t-.85,t+.85,0,.55,n-.1,n),o(e.ironB,t-.85,t+.85,.5,.54,n+.92,n+.96);for(let s=t-.82;s<=t+.83;s+=.11)o(e.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(e.ironB,t-.86,t-.84,0,.54,n+.92,n+.96),o(e.ironB,t+.84,t+.86,0,.54,n+.92,n+.96)}function P5(e,o,t,n,s,a){o(e.ironB,t-.015,t+.015,0,.26,n+.33,n+.36),o(e.ironB,t-.04,t+.04,0,.02,n+.2,n+.42),o(e.lantern,t-.07,t+.07,.17,.31,n,n+.28),o(e.ironB,t-.095,t+.095,.145,.335,n+.28,n+.33),o(e.ironB,t-.05,t+.05,.19,.29,n+.33,n+.38),o(e.ironB,t-.08,t+.08,.16,.32,n-.04,n);const c=a.p[0]+a.d[0]*t+a.n[0]*.24,h=a.p[1]+a.d[1]*t+a.n[1]*.24;s.push({x:c,y:n+.14,z:h,hanging:!1})}function A5(e,o,t,n,s,a){const{at:c,y:h}=L1.lamp,u=h-.12,l=h+.27,p=Xo(o),g=(z,b,S)=>[o.p[0]+o.d[0]*(c+z)+o.n[0]*b,S,o.p[1]+o.d[1]*(c+z)+o.n[1]*b],[f,,r]=g(0,a,u);p(e.ironB,c-.05,c+.05,0,.025,u-.32,u-.035),p(e.ironB,c-.014,c+.014,.022,a+.012,u-.109,u-.085);const i=[[.018,-.29],[a-.16,-.2],[a-.04,-.13],[a,-.16],[a-.025,-.22],[a-.076,-.2],[a-.056,-.17]].map(([z,b])=>new ot(...g(0,z,u+b)));Oe.push(new l1(new m1(i),24,.011,6,!1)),Oe.push(Lo([[.016,0],[.025,.015],[.025,.057],[.044,.079]],f,u-.104,r));const d=new L0,w=(z,b)=>[g(-z,a-z,b),g(z,a-z,b),g(z,a+z,b),g(-z,a+z,b)],x=w(.079,u),v=w(.142,l),m=w(.167,l+.03),y=w(.063,l+.164);for(let z=0;z<4;z++){const b=(z+1)%4;d.quad(x[z],x[b],v[b],v[z]),e.ironB.quad(m[z],m[b],y[b],y[z]);const S=new Fi(new ot(...x[z]),new ot(...v[z]));Oe.push(new l1(S,1,.012,6,!1))}for(const[z,b,S]of[[.092,u-.026,u],[.17,l,l+.03],[.066,l+.164,l+.195]])p(e.ironB,c-z,c+z,a-z,a+z,b,S);Oe.push(Lo([[.035,0],[.034,.01],[.013,.026],[0,.04]],f,l+.195,r));const M=new U0(d.build(),A0({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:_o},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));M.name="elena-corner-frost",M.receiveShadow=!0;const k=new U0(Lo([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],f,u,r,12),n.ceramicWhite);k.name="elena-corner-unlit-globe",t.add(M,k),s.push({x:f,y:u+.11,z:r,hanging:!1})}function I5(e,o,t,n){const s=Xo(o),a=o.len;if(a<1.4)return;const c=Math.max(1,Math.floor((a-.6)/2.5)),h=a/c,u=o.H>4.5;for(let l=0;l<c;l++){const p=h*(l+.5),g=t();if(g<.42?(ms(e,s,p,.95,.85,1.95),t()<.6&&(Mo(e,s,p-.46,p-.01,.86,1.94,.008),Mo(e,s,p+.01,p+.46,.86,1.94,.008)),ea(e,s,p,.95,.85,1.95,.26),t()<.5&&oi(e,s,p+.85,.32)):g<.62?b5(e,s,p,t()<.5?1:1.4,t):g<.78&&(ms(e,s,p,.6,1.25,1.85),ea(e,s,p,.6,1.25,1.85,.12)),o.kind==="pool"&&g<.78&&t()<.6&&g5(e,o,p-Math.min(1,h*.42),p+Math.min(1,h*.42),2.45,1.15),u&&o.kind==="pool"&&t()<.5)w5(e,o,p,3.3,Math.min(1.9,h*.8));else if(u){const f=t();if(f<.55){ms(e,s,p,.9,3.55,4.85);const r=nr(t)*1.3+.15,i=nr(t)*1.3+.15;sr(e,o,p-.58,.46,3.55,4.85,Math.PI-r,1),sr(e,o,p+.58,.46,3.55,4.85,i,1)}else f<.75?k5(e,s,p,3.3):f<.85&&(ms(e,s,p,.9,3.55,4.85),Mo(e,s,p-.46,p-.01,3.56,4.84,.06),Mo(e,s,p+.01,p+.46,3.56,4.84,.06))}l%3===1&&t()<.7&&P5(e,s,Math.min(a-.3,p+h*.5),2.25,n,o)}a>3&&t()<.75&&Qa(e,s,.25,o.H),a>7&&t()<.5&&Qa(e,s,a-.25,o.H)}function nr(e){return e()}function T5(e,o){const t=Xo(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function Bn(e,o,t=1){const s=Math.max(.7,Math.min(2.2,t)),a=(.55+s)*.4,c=o.H-.06,h=(i,d)=>[o.p[0]+o.d[0]*i+o.n[0]*d,o.p[1]+o.d[1]*i+o.n[1]*d],u=h(-.05,.55),l=h(o.len+.05,.55),p=h(o.len+.05,-s),g=h(-.05,-s),f=Math.hypot(.55+s,a);e.roof.quadUV([u[0],c,u[1]],[l[0],c,l[1]],[p[0],c+a,p[1]],[g[0],c+a,g[1]],[0,0],[o.len+.1,0],[o.len+.1,f],[0,f]),e.soffit.quad([l[0],c-.05,l[1]],[u[0],c-.05,u[1]],[g[0],c+a-.05,g[1]],[p[0],c+a-.05,p[1]]),e.soffit.quad([u[0],c-.05,u[1]],[l[0],c-.05,l[1]],[p[0],c+a-.05,p[1]],[g[0],c+a-.05,g[1]]);const r=Xo(o);for(let i=.18;i<o.len-.1;i+=.5)r(e.timberDark,i-.04,i+.04,0,.55-.12,c-.13,c-.05);r(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,c-.12,c-.02),r(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,c-.025,c+.06);{const[i,d]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let w=.1;w<0;w+=.21){const x=new yo(.036,.04,.05,12,1,!1);x.rotateX(Math.PI/2),x.rotateY(Math.atan2(o.n[0],o.n[1])),x.translate(i+o.d[0]*w-o.n[0]*.028,c+.018,d+o.d[1]*w-o.n[1]*.028),un.push(x)}}r(e.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,c+a),r(e.terra,-.06,o.len+.06,-s-.12,-s+.1,c+a-.02,c+a+.07),r(e.terra,-.06,o.len+.06,-s-.08,-s+.06,c+a+.07,c+a+.12);for(const i of[-.05,o.len+.05]){const d=h(i,.55),w=h(i,-s);e.stucco.quad([d[0],c-.05,d[1]],[w[0],c-.05,w[1]],[w[0],c+a-.03,w[1]],[d[0],c-.03,d[1]]),e.stucco.quad([d[0],c-.03,d[1]],[w[0],c+a-.03,w[1]],[w[0],c-.05,w[1]],[d[0],c-.05,d[1]])}}function js(e,o,t,n,s,a,c,h){const u=new Ps;u.moveTo(-t,n),u.lineTo(-a,n),u.lineTo(-a,c),u.absarc(0,c,a,Math.PI,0,!0),u.lineTo(a,n),u.lineTo(t,n),u.lineTo(t,s),u.lineTo(-t,s),u.lineTo(-t,n);const l=new Us(u,{depth:h,bevelEnabled:!1,curveSegments:28}),[p,g]=Q(e,o,0),f=new Ne().makeBasis(new ot(e.az,0,-e.ax),new ot(0,1,0),new ot(e.ax,0,e.az));return f.setPosition(p,0,g),l.applyMatrix4(f),l}function j0(e,o,t,n,s,a,c,h){const[u,l]=Q(o,(t+n)/2,(s+a)/2);e.obox(u,l,o.ax,o.az,n-t,a-s,c,h)}function E5(e){const o=new L0,t=new ho;t.name="architecture";const n=new L0,s={stucco:new L0,painted:new L0,glass:new L0,timber:new L0,timberDark:new L0,ironG:new L0,ironB:new L0,terra:new L0,eaveClay:new L0,roof:new L0,lantern:new L0,ceramic:new L0,rubber:new L0,soffit:new L0,pane:new L0,awning:new L0,shutterG:new L0,coir:new L0,hose:new L0},a=[],c=[],h=[],u=[],l=Q0(Ee.origin,Ee.along),p=[];Oe=[],un=[],B1=[];const g=v5();for(const N of S2)g.push([fo(N)]);const f=j1.filter(N=>!N.passage||N.passage==="Calle Elena covered walkway").map(N=>[fo(N.ring),...N.holes.map(fo)]);let r=[];try{r=xc.difference(xc.union(f[0],...f.slice(1)),...g)}catch(N){console.warn("pilot: clipping failed",N),r=f.map(X=>X)}const i=(N,X)=>{for(const st of j1)if(je(N,X,st.ring)){const ut=Fs(st.id)/4294967296;return st.floors>=2?5.75+ut*.5:st.floors===1?3.15+ut*.3:2.6}return 5.9};for(const N of r){const X=N[0];if(Math.abs(ko(X))<1.5)continue;let st=0,ut=0;for(const qt of X)st+=qt[0],ut+=qt[1];st/=X.length,ut/=X.length;let St=i(st,ut);if(!je(st,ut,X)){const qt=X[0],Gt=X[1];St=i((qt[0]+Gt[0])/2+.01,(qt[1]+Gt[1])/2+.01)}s.stucco.seed=Fs(String(st.toFixed(1)))%997/997;const vt=l0(Fs(st.toFixed(1)+"/"+ut.toFixed(1)))()<.62,Pt=N.map((qt,Gt)=>{const Dt=qt.slice(0,-1),Nt=ko(Dt);return(Gt===0?Nt>0:Nt<0)?Dt:Dt.slice().reverse()});for(const qt of Pt)for(let Gt=0;Gt<qt.length;Gt++){const Dt=qt[Gt],Nt=qt[(Gt+1)%qt.length],h0=Nt[0]-Dt[0],Yt=Nt[1]-Dt[1],r0=Math.hypot(h0,Yt);if(r0<.05)continue;const d0=[h0/r0,Yt/r0],Vt=[d0[1],-d0[0]],[a0,S0]=v0(Fe,(Dt[0]+Nt[0])/2,(Dt[1]+Nt[1])/2),_0=a0>-2&&a0<32&&Math.abs(S0)<12?n:s.stucco,R0=si(Dt,Nt);R0?y5(s,{p:Dt,d:d0,n:Vt,len:r0,H:St},R0==="loggia"):_0.quad([Nt[0],-.02,Nt[1]],[Dt[0],-.02,Dt[1]],[Dt[0],St,Dt[1]],[Nt[0],St,Nt[1]],0,-.02);const T0=(Dt[0]+Nt[0])/2+Vt[0]*.5,Ft=(Dt[1]+Nt[1])/2+Vt[1]*.5;if(k2(T0,Ft))continue;let Qt="back";for(const kt of qo)Gs(kt,T0,Ft).d<kt.front+.6&&(Qt="lane");T0>Y0.x0&&T0<Y0.x1&&Ft>Y0.z0&&Ft<Y0.z1&&(Qt="pool");{const kt=Ft>68?Oa:$a,Kt=kt[0]-T0,Jt=kt[1]-Ft,w0=Math.hypot(Kt,Jt);Qt==="back"&&w0<30&&(Kt*Vt[0]+Jt*Vt[1])/w0>.55&&r0>2.5&&(Qt="pool")}const f0=po(no[0],T0,Ft,.6)||po(no[1],T0,Ft,.8)||po(no[3],T0,Ft,.8);f0&&(Qt="back");const s0=n2(T0,Ft)?No([...Object.values(s).map(kt=>kt.idx),Oe,un,c,B1]):void 0,Y={p:Dt,q:Nt,d:d0,n:Vt,len:r0,H:St,kind:Qt};let ht=.2;{const kt=(Dt[0]+Nt[0])/2,Kt=(Dt[1]+Nt[1])/2;for(;ht<8&&je(kt-Vt[0]*ht,Kt-Vt[1]*ht,X);)ht+=.2}if(Qt==="back"&&!f0&&qt===Pt[0]&&r0>2.4){const kt=(Dt[0]+Nt[0])/2+Vt[0]*1.6,Kt=(Dt[1]+Nt[1])/2+Vt[1]*1.6;let w0=kt>Xn.x0-12&&kt<Xn.x1+12&&Kt>Xn.z0-12&&Kt<Xn.z1+12&&!or(r,kt,Kt);for(const k0 of no)po(k0,kt,Kt,.6)&&(w0=!1);w0&&z5(s,Y,l0(Fs("b"+Dt[0].toFixed(2)+","+Dt[1].toFixed(2))))}if(Qt==="lane"||Qt==="pool"){const kt=l0(Fs(Dt[0].toFixed(2)+","+Dt[1].toFixed(2)));I5(s,Y,kt,c),kt()<.35&&r0>2&&h.push({p:Dt,q:Nt,n:Vt,top:Math.min(St,3.2)})}Gt<0||qt!==Pt[0]||(vt||Qt==="lane"||Qt==="pool"?r0>.8&&Bn(s,Y,ht/2-.05):R0==="loggia"?M5(s,Y):r0>.3&&T5(s,Y)),s0==null||s0()}if(vt&&Math.abs(ko(X))>28&&je(st,ut,X)){const qt=l0(Fs("ch"+st.toFixed(1))),Gt=st+(qt()-.5)*1.5,Dt=ut+(qt()-.5)*1.5;je(Gt,Dt,X)&&S5(s,Gt,Dt,St-.1,1.7+qt()*.5)}try{s.painted.horizontal(Pt[0],St,!0,void 0,Pt.slice(1))}catch{}}const d=p0,w=6.15,x=mo;s.painted.horizontal(ge(d,0,x,-q0-.26,q0+.26),ps,!1),j0(s.stucco,d,0,x,-q0-.3,q0+.3,ps,w);const{risers:v,rampLength:m,rampAcross:y}=Ye.level,M=(N,X,st,ut)=>{const St=ge(d,N,X,st,ut);for(let vt=0;vt<4;vt++){const[Pt,qt]=St[vt],[Gt,Dt]=St[(vt+1)%4];s.terra.quad([Pt,0,qt],[Pt,u0,qt],[Gt,u0,Dt],[Gt,0,Dt])}s.terra.horizontal(St,0,!1)};M(v[2]+.04,x,-q0,y[0]),M(Ye.level.rampLength,x,y[0],q0),M(Se.a0,Se.a1,-Se.hw,Se.hw);const k=u0/v.length;for(let N=0;N<2;N++){const X=v[N];j0(s.painted,d,X,v[N+1],-q0,y[0],0,(N+1)*k-.03),j0(s.terra,d,X+.04,v[N+1],-q0,y[0],(N+1)*k-.03,(N+1)*k),j0(s.painted,d,X,X+.04,-q0,y[0],(N+1)*k-.03,(N+1)*k+.004)}j0(s.painted,d,v[2],v[2]+.04,-q0,y[0],0,u0+.004);{const N=y[0],X=q0,st=Q(d,0,N),ut=Q(d,0,X),St=Q(d,m,N),vt=Q(d,m,X);s.rubber.quad([st[0],.005,st[1]],[ut[0],.005,ut[1]],[vt[0],u0,vt[1]],[St[0],u0,St[1]]),s.painted.quad([st[0],0,st[1]],[St[0],0,St[1]],[St[0],u0,St[1]],[st[0],.005,st[1]])}const z=[];z.push(js(d,-.3,q0+.3,0,w,q0-.05,1.72,.3)),z.push(js(d,x-.3,q0+.3,u0-.01,w,1.15,u0+1.42,.32));for(const[N,X]of[[x-.36,x-.3],[x+.02,x+.08]])for(const st of[-1,1]){const ut=st<0?-q0:1.15,St=st<0?-1.15:q0;j0(s.painted,d,N,X,ut,St,u0+1.37,u0+1.45),s.painted.horizontal(ge(d,N,X,ut,St),u0+1.37,!1)}for(const N of[-1,1])j0(s.painted,d,x-.36,x+.08,N*1.15-.04,N*1.15+.04,u0+1.37,u0+1.45);for(const N of[-1,1])j0(s.painted,d,-.36,-.28,N*(q0-.05),N*(q0+.3),1.67,1.75);const b=Se;j0(s.stucco,d,b.a0,b.a1+.3,-b.hw-.3,-b.hw,0,3.4);const S=(N,X,st,ut,St,vt,Pt)=>{const qt=St>0?Math.min(st,b.a1-.205):st;j0(N,d,X,qt,b.hw-St,b.hw-ut,vt,Pt),vt>0&&N.horizontal(ge(d,X,qt,b.hw-St,b.hw-ut),vt,!1)},T=.165;S(s.stucco,b.a0,b.a1+.3,-.3,-T,0,3.4);let q=b.a0;for(const[N,X,st,ut]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const St=N-X,vt=N+X;S(s.stucco,q,St,-T,0,0,3.4),S(s.terra,St,vt,-T,0,0,u0+.04);const Pt=new Ps;Pt.moveTo(-X,st),Pt.quadraticCurveTo(0,st+2*ut,X,st),Pt.lineTo(X,3.4),Pt.lineTo(-X,3.4),Pt.closePath();const qt=new Us(Pt,{depth:T,bevelEnabled:!1,curveSegments:16}),[Gt,Dt]=Q(d,N,b.hw);qt.applyMatrix4(new Ne().makeBasis(new ot(d.ax,0,d.az),new ot(0,1,0),new ot(d.cx,0,d.cz)).setPosition(Gt,0,Dt)),z.push(qt);for(let Nt=0;Nt<8;Nt++){const h0=1.38+.084*Nt;S(s.ceramic,N-.04,N+.04,-T,-T+.012,h0,h0+.081)}q=vt}S(s.painted,11.4,12.16,0,.07,2.52,2.63),S(s.painted,11.36,12.17,0,.1,2.63,2.68),S(s.stucco,q,12.33,-T,0,0,3.4),S(s.stucco,12.71,b.a1+.3,-T,0,0,3.4),S(s.stucco,12.33,12.71,-T,0,0,.82),S(s.stucco,12.33,12.71,-T,0,2.46,3.4),S(s.timberDark,12.33,12.71,-T,-.12,.82,2.46),ea(s,S,12.52,.38,.85,2.43,.095,!0);const E=Hn.opening/2+Hn.pierWidth/2,I=.075,A=E-Hn.pierWidth/2,C=(A+I)/2,G=u0+2,W=G-u0-.06,D=W/2,_=b.a1;for(const N of[-E,0,E]){const X=N===0?I:Hn.pierWidth/2;j0(s.painted,d,_-.13,_+.13,N-X,N+X,u0,G),j0(s.painted,d,_-.17,_+.17,N-X-.04,N+X+.04,G-.055,G)}const j=(N,X,st,ut,St,vt)=>{const Pt=qt=>{const Gt=Math.abs(qt),Dt=Gt<ut?Gt/ut:1+(Gt-ut)/(st-ut);return St+vt*(.74-.26*Math.cos(Dt*Math.PI))};for(const qt of[!1,!0]){const Gt=new Ps,Dt=qt?.36:.28;Gt.moveTo(-st,qt?Pt(-st)-.044:St);for(let r0=1;r0<=24;r0++){const d0=st*(r0/12-1);Gt.lineTo(d0,qt?Pt(d0)-.044:St)}for(let r0=24;r0>=0;r0--){const d0=st*(r0/12-1);Gt.lineTo(d0,Pt(d0)-(qt?0:.044))}Gt.closePath();const Nt=new Us(Gt,{depth:Dt,bevelEnabled:!1}),[h0,Yt]=Q(d,N-Dt/2,X);Nt.applyMatrix4(new Ne().makeBasis(new ot(-d.cx,0,-d.cz),new ot(0,1,0),new ot(d.ax,0,d.az)).setPosition(h0,0,Yt)),z.push(Nt)}};j(_,0,b.hw,C,G,.16);for(const N of[-1,1]){const X=N*C,st=(A-I)/2,ut=X-.0425,St=X+.0425,vt=G+.014;j0(s.ironB,d,_-.151,_-.138,ut,St,vt,vt+.08),s.ironB.horizontal(ge(d,_-.151,_-.138,ut,St),vt,!1);const Pt=(Dt,Nt,h0,Yt)=>j0(s.ironB,d,_-Nt,_+Nt,X+Dt-Nt,X+Dt+Nt,u0+h0,u0+Yt);for(const Dt of[-1,1]){Pt(Dt*(st-.02),.019,.05,W);const Nt=Dt*(st-.02)*.63;Pt(Nt,.011,.05,D-.042),Pt(Nt,.011,D+.042,W);const[h0,Yt]=Q(d,_,X+Nt),r0=new Xs(.045,.01,6,16);r0.rotateY(Math.atan2(-d.cz,d.cx)).translate(h0,u0+D,Yt),Oe.push(r0),Pt(Dt*(st-.02)*.31,.009,.05,W);for(const d0 of[-1,1]){const Vt=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([a0,S0])=>{const[_0,R0]=Q(d,_,X+Dt*a0);return new ot(_0,u0+D+d0*S0,R0)});Oe.push(new l1(new m1(Vt),14,.007,5,!1))}}Pt(0,.01,.05,W);const qt=X+N*(st-.02),Gt=X-N*(st-.055);j0(s.ironB,d,_-.041,_+.029,Gt-.05,Gt+.05,u0+D-.15,u0+D+.025);for(const Dt of[.17,W-.405]){j0(s.ironB,d,_-.031,_+.031,qt-.049,qt+.049,u0+Dt,u0+Dt+.045);const[Nt,h0]=Q(d,_-.028,qt);Oe.push(Lo([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],Nt,u0+Dt-.02,h0,10))}for(const Dt of[.05,W-.045])j0(s.ironB,d,_-.034,_+.034,X-st,X+st,u0+Dt,u0+Dt+.045)}const F=Be,B=u0+2.25;for(const N of[-1,1]){const X=(St,vt,Pt,qt,Gt,Dt,Nt)=>j0(St,d,vt,Pt,N>0?qt:-Gt,N>0?Gt:-qt,Dt,Nt);X(s.stucco,F.a0,F.a1+.3,F.hw,F.hw+.3,0,B),X(s.painted,F.a0,F.a1+.3,F.hw-.04,F.hw+.34,B,B+.07),X(s.painted,F.a0+.3,F.a1-.3,F.path,F.path+.1,u0,u0+.16);const st=Q(d,N>0?F.a0+.4:F.a1-.4,N*F.hw),ut=Q(d,N>0?F.a1-.4:F.a0+.4,N*F.hw);h.push({p:st,q:ut,n:[-d.cx*N,-d.cz*N],top:B+.05});for(let St=F.a0+.6;St<F.a1-.4;St+=.6){const[vt,Pt]=Q(d,St,N*(F.path+F.hw)/2+N*.05);u.push({x:vt,z:Pt,nx:d.cx*N,nz:d.cz*N,width:F.hw-F.path-.12,lane:"garden",s:St})}}for(const N of[-1,1]){const X=(St,vt,Pt,qt,Gt,Dt,Nt)=>j0(St,d,vt,Pt,N>0?qt:-Gt,N>0?Gt:-qt,Dt,Nt);X(s.stucco,b.a0,b.a1+.3,b.hw,b.hw+.3,3.4,6.14),X(s.painted,b.a0,b.a1+.32,b.hw-.025,b.hw+.32,6.14,6.22),X(s.stucco,b.a1+.1,b.a1+.3,b.hw+.3,F.hw,0,6.14),X(s.painted,b.a1+.08,b.a1+.32,b.hw+.32,F.hw,6.14,6.22),X(s.stucco,F.a0,F.a1+.3,F.hw,F.hw+.3,B+.07,6.14),X(s.painted,F.a0,F.a1+.3,F.hw-.025,F.hw+.32,6.14,6.22);const st=b.a1-(N>0?.98:1.38),ut=N>0?3.63:3.82;X(s.timberDark,st-.44,st+.44,b.hw-.055,b.hw,ut,5.25);for(let St=0;St<2;St++){const vt=st-.395+.405*St;X(s.shutterG,vt,vt+.385,b.hw-.071,b.hw-.055,ut+.04,5.21)}X(s.terra,st-.5,st+.5,b.hw-.2,b.hw,ut-.065,ut),s.painted.horizontal(ge(d,st-.5,st+.5,N*b.hw,N*(b.hw-.2)),ut-.065,!1);for(let St=-4;St<=4;St++)X(s.ironB,st+St*.11-.009,st+St*.11+.009,b.hw-.168,b.hw-.15,ut,ut+.88);X(s.ironB,st-.46,st+.46,b.hw-.18,b.hw-.14,ut+.88,ut+.915);for(const St of[st-.46,st+.44])X(s.ironB,St,St+.02,b.hw-.14,b.hw,ut+.88,ut+.915)}{const st=(ut,St,vt,Pt,qt,Gt)=>j0(ut,d,27.85-Pt,27.85+Pt,-.52+St,-.52+vt,qt,Gt);for(const ut of[-1,1]){const St=ut*.575;st(s.painted,Math.min(.99*ut,1.54*ut),Math.max(.99*ut,1.54*ut),.14,0,2.56);for(let vt=-3;vt<=3;vt++){const Pt=St+vt*.135;st(s.ironB,Pt-.013,Pt+.013,.017,.04,2.3)}for(const vt of[.04,2.26])st(s.ironB,St-.415,St+.415,.021,vt,vt+.04);if(ut<0)for(let vt=0;vt<6;vt++){const Pt=St-.405+vt*.135;j0(s.timber,d,27.85+.028,27.85+.075,-.52+Pt,-.52+Pt+.133,0,2.3)}}st(s.painted,-.16,.16,.14,0,2.3),st(s.painted,-.99,.99,.14,2.3,2.56),j(27.85,-.52,1.27,.575,2.56,.16),j0(s.painted,d,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),j0(s.stucco,d,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const U=j1.find(N=>N.id==="6265201UF1366N_part2");if(U){const[N,X]=[...U.ring].sort((d0,Vt)=>v0(d,...d0)[0]-v0(d,...Vt)[0]).slice(0,2).sort((d0,Vt)=>v0(d,...d0)[1]-v0(d,...Vt)[1]),st=X[0]-N[0],ut=X[1]-N[1],St=Math.hypot(st,ut),vt=St/2,Pt=Q0([(N[0]+X[0])/2,(N[1]+X[1])/2],[ut,-st]),qt=(d0,Vt,a0,S0,_0,R0,T0)=>j0(d0,Pt,Vt,a0,S0,_0,R0,T0),Gt=2.17,Dt=1.08,Nt=4.22,h0=5.7,Yt=6.06,r0=2.2;z.push(js(Pt,0,vt,0,Nt,Dt,Gt,.32)),qt(s.stucco,.32,r0,-vt,vt,Gt+Dt,Yt),s.soffit.horizontal(ge(Pt,.32,r0,-Dt,Dt),Gt+Dt,!1),qt(s.painted,0,.32,-vt,vt,h0,Yt),qt(s.painted,-.035,.32,-.083,.083,Nt,h0),qt(s.painted,-.055,0,-vt,vt,h0,h0+.07),qt(s.painted,-.052,0,-vt,vt,Nt-.1,Nt),qt(s.ironB,-.065,0,-.054,.054,3.55,3.92),qt(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),qt(s.pane,-.342,-.158,-.092,.092,3.51,3.83),qt(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),qt(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const d0 of[-.092,.092])qt(s.ironB,-.353,-.329,d0-.012,d0+.012,3.51,3.83);for(const d0 of[-1,1]){const Vt=(a0,S0,_0,R0,T0,Ft,Qt)=>qt(a0,S0,_0,d0>0?R0:-T0,d0>0?T0:-R0,Ft,Qt);Vt(s.stucco,.32,r0,Dt,vt,0,Gt+Dt),Vt(s.painted,0,.32,vt-.16,vt,Nt,h0),Vt(s.timberDark,.12,.32,.083,vt-.16,Nt,h0);for(let a0=0;a0<3;a0++){const S0=(vt-.3)/3,_0=.12+a0*S0;if(a0===2){Vt(s.timberDark,.065,.12,_0,_0+S0-.035,Nt+.06,h0-.065);for(let R0=0;R0<18;R0++){const T0=Nt+.092+.074*R0;Vt(s.timber,.043,.065,_0+.023,_0+S0-.058,T0,T0+.042)}}else Vt(s.glass,.1,.12,_0,_0+S0-.035,Nt+.06,h0-.065);a0<2&&Vt(s.timberDark,.085,.1,_0,_0+S0-.035,Nt+.67,Nt+.703)}}for(const d0 of[-1,1]){const Vt=d0<0?-vt+.16:.083,a0=d0<0?-.083:vt-.16;qt(s.painted,-.075,.12,Vt,a0,Nt,Nt+.045),s.painted.horizontal(ge(Pt,-.075,0,Vt,a0),Nt,!1)}for(let d0=0;d0<16;d0++){const[Vt,a0]=Q(Pt,-.589,(d0-7.5)*St/16),S0=new Xs(.074,.012,5,9,Math.PI);S0.rotateY(Math.atan2(-Pt.cz,Pt.cx)).translate(Vt,Yt-.081,a0),un.push(S0)}Bn(s,{p:X,d:[-Pt.cx,-Pt.cz],n:[-Pt.ax,-Pt.az],len:St,H:Yt},1.7)}j0(s.painted,d,F.a1-.032,F.a1+.232,-1.7,F.hw,B,B+.055),M(F.a0,F.a1+.3,-1.7,F.hw),j0(s.painted,d,F.a1,F.a1+.2,-1.7,F.hw,u0,B),h.push({p:Q(d,b.a0+.2,b.hw),q:Q(d,b.a1-.2,b.hw),n:[-d.cx,-d.cz],top:3.4}),h.push({p:Q(d,b.a1-.2,-b.hw),q:Q(d,b.a0+.2,-b.hw),n:[d.cx,d.cz],top:3.4});const tt=[],O=[],K=new L0,ct=new L0,yt=(N,X,st,ut)=>{const[St,vt]=Q(d,N,X),Pt=new ot(-Math.sign(X)*d.cx,0,-Math.sign(X)*d.cz),qt=new Ds().setFromUnitVectors(new ot(0,1,0),Pt),Gt=Lo([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);tt.push(Gt.applyQuaternion(qt).translate(St,u0+st,vt)),tt.push(new W1(ut,14,10).translate(St+.045*Pt.x,u0+st,vt+.045*Pt.z))};for(const{side:N,along:X,width:st,height:ut,bays:St}of Dn){const vt=(Yt,r0,d0,Vt,a0,S0,_0)=>j0(Yt,d,r0,d0,N*q0-Math.max(N*Vt,N*a0),N*q0-Math.min(N*Vt,N*a0),u0+S0,u0+_0),Pt=X-st/2,qt=X+st/2,Gt=6.55,Dt=sn/2,Nt=St[0]-Dt,h0=St[1]+Dt;for(const[Yt,r0]of[[0,Nt],[St[0]+Dt,Pt-.1],[qt+.1,St[1]-Dt],[h0,Gt-.44],[Gt+.44,x]])vt(s.painted,Yt,r0,-d1-.06,0,-u0,2.65);vt(K,Nt,h0,-.025,.016,-.04,Uo),vt(s.painted,Pt-.1,qt+.1,-.3,0,ut+.08,2.65),s.painted.horizontal(ge(d,Pt-.1,qt+.1,N*q0,N*(q0+.27)),u0+ut+.08,!1),vt(s.terra,Pt-.1,qt+.1,-.26,-.025,0,Uo);for(const Yt of St){const r0=Yt-Dt,d0=Yt+Dt,Vt=d1,a0=Uo;vt(s.terra,r0,d0,-Vt-.04,-.025,0,a0);const S0=new Ps;S0.moveTo(-Dt,2.1),S0.quadraticCurveTo(0,2.32,Dt,2.1),S0.lineTo(Dt,2.65),S0.lineTo(-Dt,2.65),S0.closePath();const _0=new Us(S0,{depth:Vt+.05,bevelEnabled:!1,curveSegments:18}),[R0,T0]=Q(d,Yt,N*q0+Math.min(N,0)*(Vt+.05));_0.applyMatrix4(new Ne().makeBasis(new ot(d.ax,0,d.az),new ot(0,1,0),new ot(d.cx,0,d.cz)).setPosition(R0,u0,T0));const Ft=new U0(_0,e.painted);Ft.castShadow=Ft.receiveShadow=!0,t.add(Ft);const Qt=N>0&&Yt===St[1],f0=Qt?s.timberDark:s.timber,n0=(s0,Y,ht,kt,Kt,Jt,w0)=>vt(s0,Yt+Y,Yt+ht,kt-Vt,Kt-Vt,a0+Jt,a0+w0);n0(s.timberDark,-Dt,Dt,-.07,-.015,0,2.14),n0(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const s0 of[-1,1])n0(s.timberDark,s0*.438-.023,s0*.438+.023,-.016,.036,0,2.045),n0(f0,s0*.373-.036,s0*.373+.036,.007,.026,.02,1.98);for(const s0 of[.02,.82,1.9])n0(f0,-.34,.34,.007,.026,s0,s0+.08);for(let s0=0;s0<6;s0++){const Y=-.33+s0*.11,ht=f0.seed;for(const[kt,Kt]of[[.1,.82],[.9,1.9]])Qt&&(f0.seed=-(Kt-kt)),n0(f0,Y,Y+.106,.008,.017,kt,Kt);f0.seed=ht}n0(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const s0 of[-.11,0,.11]){const[Y,ht]=Q(d,Yt+s0,N*(q0+Vt-.034));O.push(new yo(.011,.011,.36,10).translate(Y,u0+a0+1.36,ht));for(const w0 of[1.19,1.53]){const[k0,O0]=Q(d,Yt+s0,N*(q0+Vt-.023));Oe.push(new W1(.017,10,6).translate(k0,u0+a0+w0,O0))}const[kt,Kt]=Q(d,Yt,N*(q0+Vt-.051)),Jt=new Ds().setFromUnitVectors(new ot(0,1,0),new ot(d.ax,0,d.az));O.push(new yo(.01,.01,.36,10).applyQuaternion(Jt).translate(kt,u0+a0+1.36+s0,Kt))}if(yt(Yt-.32,N*(q0+Vt-.025),a0+.86,.03),Qt)vt(s.terra,Yt-.307,Yt+.307,-.82,-.203,a0,a0+.004);else{vt(s.painted,Yt-.37,Yt+.37,-.82,-.14,a0,a0+.004);const s0=(Y,ht)=>{const kt=N*(q0+ht);ct.horizontal(ge(d,Y-.035,Y+.035,kt-.035,kt+.035),u0+a0+.006,!0,(Kt,Jt)=>{const[w0,k0]=v0(d,Kt,Jt);return[.5-N*(w0-Y)/.07,.5+N*(k0-kt)/.07]})};for(let Y=0;Y<10;Y++)s0(Yt+(Y-4.5)*.073,.18);for(const Y of[-1,1])for(let ht=1;ht<=8;ht++)s0(Yt+Y*.3285,.18+ht*.073)}vt(s.coir,Yt-.29,Yt+.29,-.81,-.22,a0+.004,a0+.019),vt(s.painted,r0,r0+.022,-.46,-.38,1.16,1.25)}vt(s.timberDark,Pt-.1,qt+.1,-.25,-.19,Uo,ut+.08);for(const Yt of[Pt-.1,qt])vt(s.timberDark,Yt,Yt+.1,-.19,-.135,Uo,ut),vt(s.timber,Yt+.016,Yt+.084,-.135,-.128,Uo,ut);vt(s.timberDark,Pt-.1,qt+.1,-.19,-.135,ut,ut+.08),vt(s.timber,Pt-.084,qt+.084,-.135,-.128,ut,ut+.064);for(const Yt of[Pt,X]){const r0=Yt+st/2;vt(s.timberDark,Yt+.004,r0-.004,-.19,-.16,Uo+.004,ut);for(const[d0,Vt]of[[.12,.79],[.9,ut-.1]]){const a0=(_0,R0)=>{const T0=Yt+.06+_0,Ft=r0-.06-_0,Qt=d0+_0,f0=Vt-_0,n0=(Y,ht)=>{const[kt,Kt]=Q(d,Y,N*(q0+R0));return[kt,u0+ht,Kt]},s0=[n0(T0,Qt),n0(Ft,Qt),n0(Ft,f0),n0(T0,f0)];return N===1?s0.reverse():s0};let S0=a0(0,.16);for(const[_0,R0]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const T0=a0(_0,R0);for(let Ft=0;Ft<4;++Ft){const Qt=(Ft+1)%4;(_0===.028||_0===.037?s.timber:s.timberDark).quad(S0[Ft],S0[Qt],T0[Qt],T0[Ft])}S0=T0}s.timber.quad(S0[0],S0[1],S0[2],S0[3],Yt,d0)}}for(const Yt of[-.042,.042])for(const r0 of[.24,.85,1.81]){const[d0,Vt]=Q(d,X+Yt,N*(q0+.154));tt.push(Lo([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],d0,u0+r0-.03,Vt,10))}yt(X+N*(st/2-.042),N*(q0+.16),.85,.021),vt(s.painted,Gt-.44,Gt+.44,-.3,0,0,.97),vt(s.painted,Gt-.44,Gt+.44,-.3,0,2.08,2.65),s.painted.horizontal(ge(d,Gt-.44,Gt+.44,N*q0,N*(q0+.17)),u0+2.08,!1),vt(s.terra,Gt-.46,Gt+.46,-.25,.065,.96,1),s.terra.horizontal(ge(d,Gt-.46,Gt+.46,N*q0,N*(q0-.065)),u0+.96,!1),vt(s.timberDark,Gt-.44,Gt+.44,-.25,-.17,1,2.08),Mo(s,vt,Gt-.44,Gt,1,2.08,-.16,s.timberDark),Mo(s,vt,Gt,Gt+.44,1,2.08,-.16,s.timberDark),vt(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const Yt of[5.575,5.876])vt(s.painted,Yt,Yt+.029,0,.019,.17,.45);for(const Yt of[.17,.422])vt(s.painted,5.604,5.876,0,.019,Yt,Yt+.028);for(let Yt=0;Yt<10;Yt++){const r0=.198+.0224*Yt;vt(s.painted,5.604,5.876,.004,.014,r0,r0+.019)}}const dt=new U0(tn(O),e.ironGreen);dt.name="elena-door-grilles",dt.castShadow=dt.receiveShadow=!0,t.add(dt);const Zt=new U0(tn(tt),e.brass);Zt.name="elena-brass-knobs",t.add(Zt);const $t=Ye.signs[0],[E0,z0]=Q(d,Math.min($t.along,m-$t.width/2-.05),q0);p.push({x:E0,z:z0,y:u0+$t.up,nx:-d.cx,nz:-d.cz,text:$t.text.join(" "),w:$t.width});const Lt=Ye.hatch;j0(s.painted,d,Lt.along-Lt.width/2,Lt.along+Lt.width/2,q0-.025,q0,Lt.up-Lt.height/2,Lt.up+Lt.height/2);const ft=new L0;Ra(s,d,Ye.lantern.along,ps,ft);const[jt,Ht]=Q(d,Ye.lantern.along,0),b0=new U0(Lo([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],jt,ps-.386,Ht,16),e.ceramicWhite);b0.name="elena-unlit-globe",t.add(b0);{const N=Q(d,-.3,q0+.3),X=Q(d,-.3,-q0-.3),st=X[0]-N[0],ut=X[1]-N[1],St=Math.hypot(st,ut),vt=[st/St,ut/St];Bn(s,{p:N,d:vt,n:[vt[1],-vt[0]],len:St,H:w})}{const N=Xe.gateway,X=N.opening[1],st=N.thickness/2,ut=new Ps;ut.moveTo(-X-.16,0),ut.lineTo(-X,0),ut.lineTo(-X,N.archSpring),ut.absellipse(0,N.archSpring,X,N.archCrown-N.archSpring,Math.PI,0,!0,0),ut.lineTo(X,0),ut.lineTo(X+.16,0),ut.lineTo(X+.16,N.top-.13),ut.quadraticCurveTo(0,N.top+.13,-X-.16,N.top-.13);const St=new Us(ut,{depth:N.thickness,bevelEnabled:!1,curveSegments:24});St.rotateY(Math.atan2(We.ax,We.az));const[vt,Pt]=Q(We,-st,0);St.translate(vt,0,Pt),z.push(St);const qt=new Ps,Gt=N.top-.13;qt.moveTo(-.98,Gt-.02),qt.quadraticCurveTo(0,Gt+.27,.98,Gt-.02),qt.lineTo(.98,Gt+.065),qt.quadraticCurveTo(0,Gt+.355,-.98,Gt+.065);const Dt=new Us(qt,{depth:.42,bevelEnabled:!1,curveSegments:24}),[Nt,h0]=Q(We,-.21,0);Dt.rotateY(Math.atan2(We.ax,We.az)).translate(Nt,0,h0),z.push(Dt);for(const[Ft,Qt,f0]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const n0=f0/2;j0(s.ironB,We,Ft-n0,Ft+n0,Qt-n0,Qt+n0,0,.004),j0(s.rubber,We,Ft-n0+.011,Ft+n0-.011,Qt-n0+.011,Qt+n0-.011,.004,.007),j0(s.ironB,We,Ft-.016,Ft+.016,Qt-.04,Qt+.04,.007,.009)}for(const Ft of N.points){const Qt=v0(We,Ft[0],Ft[1])[1],f0=Math.sign(Qt),n0=(k0,O0,me,Me,ke,C0,J0)=>j0(k0,We,O0,me,Math.min(Me*f0,ke*f0),Math.max(Me*f0,ke*f0),C0,J0);n0(s.stucco,-st,st,X+.15,Math.abs(Qt),0,N.height),n0(s.painted,-st-.025,st+.025,X+.14,Math.abs(Qt),1.99,2.06);for(let k0=0;k0<=8;k0++){const O0=-.9+.091*k0,me=k0===0||k0===8?.018:.009;n0(s.ironG,O0-me,O0+me,X-.044,X-.016,.045,1.99)}for(const k0 of[.045,.26,1.01,1.78,1.96])n0(s.ironG,-.92,-.15,X-.05,X,k0,k0+.032);for(const k0 of[.23,1.54])n0(s.ironB,-.22,-.1,X-.06,X+.04,k0,k0+.07);const s0=f0>0?1.36:1.15;n0(s.painted,.13,8.75,s0,s0+.18,0,f0>0?2.78:1.88),n0(s.painted,.13,8.75,s0-.025,s0+.205,1.87,1.94);const Y=f0>0?2.55:1.02,ht=f0>0?1.62:1.07;n0(s.timberDark,Y,Y+ht,s0-.03,s0,.62,2.02);for(let k0=0;k0<28;k0++)n0(s.timber,Y,Y+ht,s0-.045,s0-.03,.63+k0*.049,.67+k0*.049);n0(s.painted,Y-.065,Y+ht+.065,s0-.22,s0,.51,.6),n0(s.terra,Y-.08,Y+ht+.08,s0-.24,s0,.6,.635);for(let k0=0;k0<=12;k0++){const O0=Y+ht*k0/12;n0(s.ironG,O0-.011,O0+.011,s0-.212,s0-.19,.63,2.07)}for(const k0 of[.7,1.46,2.04]){n0(s.ironG,Y,Y+ht,s0-.22,s0-.18,k0,k0+.028);for(const O0 of[Y,Y+ht])n0(s.ironG,O0-.012,O0+.012,s0-.2,s0,k0,k0+.028)}for(const k0 of[1.3,2.2,4.7,5.6,6.5,7.4])n0(s.painted,k0-.4,k0+.4,.79,s0,0,.31),n0(s.coir,k0-.36,k0+.36,.84,s0-.05,.31,.32);const[kt,Kt]=Q(We,.16,f0*1.01),[Jt,w0]=Q(We,.16,f0*2.38);h.push({p:[kt,Kt],q:[Jt,w0],n:[-We.ax,-We.az],top:2.42,base:1.65})}const Yt=N1.walls.find(Ft=>Ft.id==="elena-north-corner-patio-wall");for(let Ft=0;Ft<2;Ft++){const Qt=Yt.points[Ft],f0=Yt.points[Ft+1],n0=Math.hypot(f0[0]-Qt[0],f0[1]-Qt[1]),s0=[(f0[0]-Qt[0])/n0,(f0[1]-Qt[1])/n0],Y=[s0[1],-s0[0]],ht={p:Qt,d:s0,n:Y,H:Yt.height},kt=Xo(ht);kt(s.stucco,Ft===1?.012:-.12,n0,-Yt.thickness,0,0,Yt.height),kt(s.painted,-.14,n0+.14,-Yt.thickness-.03,.04,Yt.height,Yt.height+.065);const Kt=(Jt,w0=0)=>[Qt[0]+Jt*s0[0]+w0*Y[0],Qt[1]+Jt*s0[1]+w0*Y[1]];if(Ft)A5(s,ht,t,e,c,L1.lamp.out+Yt.thickness/2);else{const{centre:Jt,y:w0,tileW:k0,words:O0,gap:me}=L1.sign,[Me,ke]=Kt(Jt-.04);p.push({x:Me,z:ke,y:w0,nx:Y[0],nz:Y[1],text:O0.join(" "),w:O0.join("").length*k0+2*me});const C0=Yt.doors[0],J0=Math.hypot(C0.at[0]-Qt[0],C0.at[1]-Qt[1]);for(let fe=0;fe<10;fe++){const Te=J0+C0.width*(fe/10-.5);kt(s.timberDark,Te,Te+C0.width/10-.003,0,.046,0,C0.height)}kt(s.ironB,J0-.07,J0-.035,.04,.1,1.07,1.14)}for(const Jt of L1.climbers.filter(w0=>w0.segment===Ft))h.push({p:Kt(Jt.from),q:Kt(Jt.to),n:Y,top:Jt.base+Jt.height-.17,base:Jt.base,stemAt:Ft===0?.36:void 0})}const r0=Ee.doorWidth/2;j0(s.painted,l,-2.5/2,Ee.wallWidth/2,-.09,.09,0,Ee.wallHeight+Ee.rise);const d0=s.painted.seed,Vt=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const Ft of Ee.steps){j0(s.painted,l,-Ft.width/2,Ft.width/2,Ft.front,Ft.back,0,Ft.top-.02),j0(s.painted,l,-Ft.width/2+.001,Ft.width/2-.001,Ft.front+.002,Ft.back-.001,Ft.top-.02,Ft.top-.003);for(let Qt=0;Qt<6;Qt++){const f0=Ft.width*(Qt/6-.5);j0(s.terra,l,f0,f0+Ft.width/6-.004,Ft.front,Ft.back-.004,Ft.top-.02,Ft.top)}}s.painted.seed=d0,s.terra.seed=Vt;{const{height:Ft,ring:Qt}=Ee.bed,[f0,n0]=Ee.steps,[s0,Y]=v0(l,Qt[0][0],Qt[0][1]),[ht,kt]=v0(l,...Q(B0,0,.92)),Kt=n0.width/2,Jt=f0.width/2+.14,w0=-.18/2,k0=(C0,J0)=>Q(l,C0,J0),O0=[k0(Kt,w0),k0(Kt,n0.back),k0(Kt,f0.back),k0(Jt-.003,f0.back),k0(Jt-.003,kt-.003),k0(ht,kt-.003),k0(ht,w0)],me=(C0,J0,fe)=>s.painted.quad([J0[0],fe,J0[1]],[C0[0],fe,C0[1]],[C0[0],Ft,C0[1]],[J0[0],Ft,J0[1]]);me(O0[1],O0[2],n0.top-.02);for(let C0=2;C0<O0.length-1;C0++)me(O0[C0],O0[C0+1],C0===2?f0.top-.02:-.012);const Me=Ft-.06,ke=[k0(Jt+.035,Y+.105),k0(Jt+.035,f0.back+.035),k0(s0+.014,f0.back+.035),k0(s0+.014,w0-.11),k0(ht-.06,w0-.11),k0(ht-.06,Y+.105)];s.painted.horizontal(O0,Ft,!0,void 0,[ke]);for(let C0=0;C0<ke.length;C0++)me(ke[C0],ke[(C0+1)%ke.length],Me);s.coir.horizontal(ke,Me)}{const{ring:Ft,height:Qt}=Ee.eastPlanter,[,,[f0],[,n0],[s0]]=Ft.map(([C0,J0])=>v0(l,C0,J0)),[Y,ht,kt]=Ee.steps,Kt=-ht.width/2,Jt=-.18/2,w0=(C0,J0)=>Q(l,C0,J0),k0=s0+.12,O0=[w0(Kt,Jt),w0(Kt,kt.front),w0(Kt,ht.back-.004),w0(Kt,Y.back),w0(-Y.width/2,Y.back),w0(f0,Y.back),w0(f0,n0+.03),w0(f0-.009,n0+.009),w0(f0-.03,n0),w0(k0,n0),w0(k0,-1.119),w0(s0-.018,-1.119),w0(s0-.018,Jt),w0(-2.5/2,Jt)],me=(C0,J0,fe)=>{for(let Te=0;Te<fe;Te++){const[De,Ve]=C0[Te],[xe,R]=C0[(Te+1)%C0.length],L=J0[Te]??-.012;L>=Qt||s.painted.quad([De,L,Ve],[xe,L,R],[xe,Qt,R],[De,Qt,Ve])}};me(O0,[kt.top,ht.top-.02,ht.top,Y.top-.02],O0.length-1);const Me=[w0(s0+.1,n0+.12),w0(f0,n0+.12),w0(f0,Jt-.09),w0(s0+.1,Jt-.09)];s.painted.horizontal(O0,Qt,!0,void 0,[Me]);const ke=Qt-.065;me(Me,Me.map(()=>ke),Me.length),s.coir.horizontal(Me,ke)}{const Ft=Ee.rise,Qt=Ft+Ee.doorHeight,f0=r0-.054,n0=f0-.077,s0=s.timberDark,Y=s0.seed,ht=(C0,J0,fe)=>{const[Te,De]=Q(l,C0,J0);return[Te,fe,De]},kt=[[Ft+.009,Ft+.124],[Ft+.67,Ft+.819],[Qt-.168,Qt-.079]];j0(s0,l,-r0,r0,-.098,-.086,Ft,Qt);for(const[C0,J0]of[[kt[0][1],kt[1][0]],[kt[1][1],kt[2][0]]]){const fe=J0-C0,Te=u0+Uo+.1;s0.seed=-fe;for(let De=0;De<4;De++){const Ve=n0*(De*.5-1),xe=Ve+n0*.5,R=(H,$)=>[De%2?.106-H:H,Te+(De<2?$:fe-$)],L=(H,$,V,et,Z,J)=>s0.quadUV(ht(H,$,C0),ht(H,$,J0),ht(et,Z,J0),ht(et,Z,C0),R(V,0),R(V,fe),R(J,fe),R(J,0));L(Ve,-.098,0,Ve+.005,-.108,.003),L(Ve+.005,-.108,.003,xe-.005,-.108,.103),L(xe-.005,-.108,.103,xe,-.098,.106)}}s0.seed=Y;for(const C0 of[-1,1]){const J0=(fe,Te,De,Ve)=>j0(s0,l,C0>0?fe:-Te,C0>0?Te:-fe,De,-.097,Ft,Ve);J0(n0,f0,-.13,Qt-.079),J0(f0+.009,r0,-.125,Qt-.046),J0(f0+.017,f0+.032,-.142,Qt-.061)}j0(s0,l,-r0,r0,-.125,-.097,Qt-.046,Qt),j0(s0,l,-f0-.032,f0+.032,-.142,-.097,Qt-.061,Qt-.046),s0.horizontal(ge(l,-f0-.032,f0+.032,-.142,-.098),Qt-.061,!1);for(const[C0,J0]of kt){const fe=(Te,De,Ve,xe)=>s0.quadUV(ht(-n0,De,Te),ht(-n0,xe,Ve),ht(n0,xe,Ve),ht(n0,De,Te),[Te,0],[Ve,0],[Ve,2*n0],[Te,2*n0]);fe(C0,-.098,C0,-.124),fe(C0,-.124,C0+.007,-.13),fe(C0+.007,-.13,J0-.007,-.13),fe(J0-.007,-.13,J0,-.124),fe(J0,-.124,J0,-.098)}const Kt=-f0+.041,Jt=Ft+.81;j0(s.ironB,l,Kt-.017,Kt+.017,-.141,-.128,Jt-.126,Jt+.058),j0(s.ironB,l,Kt-.009,Kt+.009,-.18,-.139,Jt-.009,Jt+.009),j0(s.ironB,l,Kt-.012,Kt+.079,-.184,-.17,Jt-.009,Jt+.009);const[w0,k0]=Q(l,Kt+.049,-.129),O0=new ot(-l.cx,0,-l.cz),me=new Ds().setFromUnitVectors(new ot(0,1,0),O0),Me=Lo([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Oe.push(Me.applyQuaternion(me).translate(w0,Jt-.091,k0));for(const C0 of[-r0-Ee.frame.width,r0])j0(s.painted,l,C0,C0+Ee.frame.width,-.15,.1,0,2.36);j0(s.painted,l,-r0,r0,-.15,.1,Qt,2.36),s.painted.horizontal(ge(l,-r0,r0,-.15,-.125),Qt,!1);const ke=(C0,J0,fe,Te,De)=>{const Ve=R=>{const L=C0*(R/8-1),H=.0275*(1+Math.cos(Math.PI*L/C0)),$=(V,et)=>{const[Z,J]=Q(l,L,V);return[Z,et+H,J]};return[$(J0-.06,Te),$(-J0,Te),$(-J0,fe),$(J0-.06,fe)]};let xe=Ve(0);s.painted.quad(xe[0],xe[1],xe[2],xe[3]);for(let R=1;R<=16;R++){const L=Ve(R);for(let H=De?0:1;H<4;H++){const $=(H+1)%4;s.painted.quad(xe[H],L[H],L[$],xe[$])}xe=L}s.painted.quad(xe[3],xe[2],xe[1],xe[0])};ke(Ee.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),ke(Ee.frame.copingHalfWidth,.205,2.34,2.395,!0)}const a0=N1.walls.find(Ft=>Ft.id==="cervantes-north-garden-wall-west"),[S0,_0]=a0.points,R0=Q0(_0,[S0[0]-_0[0],S0[1]-_0[1]]),T0=Math.hypot(S0[0]-_0[0],S0[1]-_0[1]);j0(s.painted,R0,0,T0,-.11,.11,0,a0.height+K0),j0(s.painted,R0,0,T0,-.14,.14,a0.height+K0,a0.height+K0+.065);for(const Ft of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])h.push({p:Q(R0,Ft,-.13),q:Q(R0,Ft+2.12,-.13),n:[-R0.cx,-R0.cz],top:2.75,base:1.25});for(const Ft of[-.535,-.175])j0(s.ironB,B0,-1.015,-.665,Ft-.175,Ft+.175,0,.004),j0(o,B0,-1.004,-.676,Ft-.164,Ft+.164,.004,.006);ro.forEach((Ft,Qt)=>{const f0=K0*(Qt+1)/ro.length,[n0,s0,Y,ht]=ge(B0,Ft,ro[Qt+1]??eo,.02,.78),kt=(Kt,Jt,w0=0)=>s.painted.quad([Kt[0],w0,Kt[1]],[Jt[0],w0,Jt[1]],[Jt[0],f0,Jt[1]],[Kt[0],f0,Kt[1]],0,w0);kt(s0,n0),kt(ht,Y),kt(n0,ht,K0*Qt/ro.length),Qt===ro.length-1&&kt(Y,s0),j0(o,B0,Ft-.016,Ft+.095,.01,.78,f0-.043,f0+.004)})}f5(s,e,t,p,h);const c0=Ce,G0=6.05;j0(s.stucco,c0,Co,co,-ue-.3,-ue,0,G0),j0(s.stucco,c0,Co,co,ue,ue+.3,0,G0),j0(s.painted,c0,Co,co,-ue,ue,Wo,Wo+.25),j0(s.stucco,c0,Co,co,-ue-.3,ue+.3,G0-.2,G0),s.soffit.horizontal(ge(c0,Co,co,-ue,ue),Wo,!1),z.push(js(c0,Co-.3,ue+.3,0,G0,ue-.1,K0+1.48,.3)),z.push(js(c0,co-.3,ue+.3,0,G0,1.1,K0+1.73,.3));{const[N,X]=Q(c0,3.4,0);Ra(s,c0,3.4,Wo),a.push({x:N,y:Wo-.39,z:X}),c.push({x:N,y:Wo-.39,z:X,hanging:!0});const st=Q(c0,Co-.3,-ue-.3),ut=Q(c0,Co-.3,ue+.3),St=ut[0]-st[0],vt=ut[1]-st[1],Pt=Math.hypot(St,vt),qt=[St/Pt,vt/Pt];Bn(s,{p:st,d:qt,n:[-c0.ax,-c0.az],len:Pt,H:G0});const Gt=Q(c0,1.68,ue-.01);p.push({x:Gt[0],y:K0+1.74,z:Gt[1],nx:-c0.cx,nz:-c0.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const Dt of[-1,1]){const Nt=(h0,Yt,r0,d0,Vt,a0,S0)=>j0(h0,c0,Yt,r0,Dt*ue-Math.max(Dt*d0,Dt*Vt),Dt*ue-Math.min(Dt*d0,Dt*Vt),K0+a0,K0+S0);Nt(s.painted,Co,7.1,0,.045,0,.14),Nt(s.timberDark,2.24,3.96,0,.084,0,2.3),Nt(s.painted,2.18,4.02,0,.26,0,.095),Nt(s.terra,2.23,3.97,.08,.24,.095,.11);for(const h0 of[2.33,3.11]){Nt(s.timber,h0,h0+.76,.084,.11,.11,2.22);for(const[Yt,r0]of[[.2,.86],[.97,2.13]])Nt(s.timberDark,h0+.08,h0+.68,.11,.132,Yt,r0),Nt(s.timber,h0+.11,h0+.65,.132,.145,Yt+.035,r0-.035)}for(const h0 of[3.02,3.16])Nt(s.ironB,h0,h0+.034,.11,.19,.92,.98);Nt(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let h0=0;h0<18;h0++)Nt(s.timber,5.16,5.88,.035,.056,1.04+.055*h0,1.08+.055*h0);Nt(s.terra,5.08,5.96,0,.13,.96,1)}}{const N=qo.find(h0=>h0.id==="miguel-inner"),X=N.pts[N.pts.length-2],st=N.pts[N.pts.length-1],ut=Q0(X,[st[0]-X[0],st[1]-X[1]]),St=Math.hypot(st[0]-X[0],st[1]-X[1]);z.push(js(ut,St-.6,2.6,0,3.6,.85,K0+2,.35));for(const h0 of[-1,1]){const Yt=(Vt,a0,S0,_0,R0,T0,Ft)=>j0(Vt,ze,a0,S0,h0>0?_0:-R0,h0>0?R0:-_0,K0+T0,K0+Ft);Yt(s.painted,-.36,go-.94,1.27,1.55,0,3.4),Yt(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Vt of[1.14,1.85]){for(const[a0,S0]of[[.12,.84],[.95,2.15]])Yt(s.timber,Vt,Vt+.65,1.18,1.2,a0,S0);Yt(s.ironB,Vt+.53,Vt+.58,1.13,1.19,.89,.95)}Yt(s.painted,1.03,2.63,1.03,1.265,0,.08);const r0=Q(ze,go-1,h0*.54),d0=Q(ze,go-1,h0*1.7);h.push({p:r0,q:d0,n:[-ze.ax,-ze.az],top:3.28,base:2.48})}s.soffit.horizontal(ge(ze,-.35,go,-1.27,1.27),Wo,!1),j0(s.painted,ze,-.35,go,-1.4,1.4,Wo,Wo+.24);for(const h0 of[2.55,7.35])Ra(s,ze,h0,Wo);for(const h0 of[-1,1]){const Yt=1.27*h0,r0=Math.min(Yt,Yt-h0*.05),d0=Math.max(Yt,Yt-h0*.05);j0(s.timberDark,ze,6.35,7.26,r0,d0,K0,K0+2.14);for(let Vt=0;Vt<3;Vt++)j0(s.timber,ze,6.43,7.18,r0-.02,d0+.02,K0+.16+Vt*.63,K0+.71+Vt*.63)}z.push(js(ze,go-1.18,1.55,0,4,1.05,K0+1.68,.24));const vt=Q(ut,St-.6,2.6),Pt=Q(ut,St-.6,-2.6),qt=Pt[0]-vt[0],Gt=Pt[1]-vt[1],Dt=Math.hypot(qt,Gt),Nt=[qt/Dt,Gt/Dt];Bn(s,{p:vt,d:Nt,n:[Nt[1],-Nt[0]],len:Dt,H:3.6})}const N0=(N,X)=>{const[st,ut]=v0(B0,N,X);return st>-.95&&st<4.3&&ut<0},e0=(N,X)=>or(r,N,X),It=(N,X)=>po(no[1],N,X,.35)||po(no[2],N,X,.35)||po(no[3],N,X,.35)||po(no[0],N,X,.1);for(const N of qo){let X=0;for(let st=0;st+1<N.pts.length;st++){const ut=N.pts[st],St=N.pts[st+1],vt=Math.hypot(St[0]-ut[0],St[1]-ut[1]),Pt=[(St[0]-ut[0])/vt,(St[1]-ut[1])/vt];for(const qt of[-1,1]){const Gt=[-Pt[1]*qt,Pt[0]*qt],Dt=.3;let Nt=null,h0=null;const Yt=d0=>{if(Nt===null)return;const Vt=Nt,a0=d0,S0=ut[0]+Pt[0]*((Vt+a0)/2)+Gt[0]*(N.hw+.06),_0=ut[1]+Pt[1]*((Vt+a0)/2)+Gt[1]*(N.hw+.06),R0=Lr(S0,_0);if(N.id==="cervantes"&&qt>0&&(st===2||st===1&&Vt>vt-1.3)){Nt=null;return}if(N.id==="cervantes"&&st===1&&qt<0&&Math.abs(a0-12.6)<.01&&Vt<11.28){const T0=(Jt,w0,k0)=>[ut[0]+Pt[0]*Jt+Gt[0]*w0,k0,ut[1]+Pt[1]*Jt+Gt[1]*w0],Ft=[[Vt,.75,.87,R0+.2],[11.28,.75,.87,R0+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([Jt,w0,k0,O0])=>[T0(Jt,w0,0),T0(Jt,k0,0),T0(Jt,w0,O0),T0(Jt,k0,O0)]),[Qt,f0,n0,s0]=Ft[0];s.painted.quad(f0,Qt,n0,s0);for(let Jt=1;Jt<Ft.length;Jt++){const[w0,k0,O0,me]=Ft[Jt-1],[Me,ke,C0,J0]=Ft[Jt];s.painted.quad(w0,Me,C0,O0),s.painted.quad(ke,k0,me,J0),s.painted.quad(me,O0,C0,J0)}const[Y,ht,kt,Kt]=Ft[Ft.length-1];s.painted.quad(Y,ht,Kt,kt),Nt=null;return}if(N.id==="cervantes"&&st===2){const T0=(Qt,f0,n0)=>[ut[0]+Pt[0]*Qt+Gt[0]*f0,n0,ut[1]+Pt[1]*Qt+Gt[1]*f0],Ft=[Vt,...Vt<eo&&a0>eo?[eo]:[],a0];for(let Qt=1;Qt<Ft.length;Qt++){const f0=Ft[Qt-1],n0=Ft[Qt],s0=.18+K0*Math.min(1,f0/eo),Y=.18+K0*Math.min(1,n0/eo),ht=qt>0?.75:.87,kt=1.62-ht;s.painted.quad(T0(f0,ht,s0),T0(f0,kt,s0),T0(n0,kt,Y),T0(n0,ht,Y)),s.painted.quad(T0(f0,ht,0),T0(f0,ht,s0),T0(n0,ht,Y),T0(n0,ht,0)),s.painted.quad(T0(n0,kt,0),T0(n0,kt,Y),T0(f0,kt,s0),T0(f0,kt,0))}Nt=null;return}s.painted.obox(S0,_0,Pt[0],Pt[1],a0-Vt,.12,0,R0+.2),Nt=null},r0=d0=>{if(h0===null)return;const Vt=h0,a0=d0;if(a0-Vt>.5){const S0=N.front+.13,_0=ut[0]+Pt[0]*((Vt+a0)/2)+Gt[0]*S0,R0=ut[1]+Pt[1]*((Vt+a0)/2)+Gt[1]*S0,T0=st===2&&qt<0&&Math.abs(Vt-4.2)<.01&&a0===vt,Ft=N.id==="cervantes"&&(T0||ja(_0,R0))?No([s.stucco.idx,s.painted.idx]):void 0,Qt=1.85;s.stucco.obox(_0,R0,Pt[0],Pt[1],a0-Vt,.26,-.02,Qt),s.painted.obox(_0,R0,Pt[0],Pt[1],a0-Vt+.02,.32,Qt,Qt+.06),s.painted.obox(_0,R0,Pt[0],Pt[1],a0-Vt,.2,Qt+.06,Qt+.12),Ft==null||Ft();const f0=[ut[0]+Pt[0]*Vt+Gt[0]*N.front,ut[1]+Pt[1]*Vt+Gt[1]*N.front],n0=[ut[0]+Pt[0]*a0+Gt[0]*N.front,ut[1]+Pt[1]*a0+Gt[1]*N.front];h.push({p:f0,q:n0,n:[-Gt[0],-Gt[1]],top:Qt+.1})}h0=null};for(let d0=0;d0<vt;d0+=Dt){const Vt=d0+Dt/2,a0=ut[0]+Pt[0]*Vt+Gt[0]*(N.hw+.06),S0=ut[1]+Pt[1]*Vt+Gt[1]*(N.hw+.06);let _0=!e0(a0,S0)&&!It(a0,S0);for(const O0 of qo)O0!==N&&Gs(O0,a0,S0).d<O0.hw+.1&&(_0=!1);for(const O0 of no)po(O0,a0,S0,.05)&&(_0=!1);a0>Y0.x0&&a0<Y0.x1&&S0>Y0.z0&&S0<Y0.z1&&(_0=!1);const R0=N.id==="pool-link"||N.id==="elena-north"&&Vt<_r+8.8,T0=N.id==="cervantes"&&qt>0&&Math.abs(v0(l,a0,S0)[0])<.72,Ft=N===Rr||N===pc&&(st>0||Vt>29.6||Vt<(qt>0?18.6:10)),Qt=N.id==="cervantes"&&qt<0&&N0(a0,S0);(T0||R0||Ft||Qt)&&(_0=!1);const f0=N.id==="cervantes"&&ja(a0,S0);_0&&!f0&&Nt===null&&(Nt=d0),(!_0||f0)&&Yt(d0);const n0=ut[0]+Pt[0]*Vt+Gt[0]*(N.front+.15),s0=ut[1]+Pt[1]*Vt+Gt[1]*(N.front+.15);let Y=!e0(n0,s0)&&!It(n0,s0)&&!Ja(n0,s0,.3);for(const O0 of qo)O0!==N&&Gs(O0,n0,s0).d<O0.front+.05&&(Y=!1);Math.hypot(n0+145.08,s0-52.69)<3.3&&(Y=!1),(Ft||Qt||R0||N.id==="elena-north"&&qt>0&&Vt>33||N.id==="cervantes"&&qt>0&&X+Vt>12.5)&&(Y=!1),Y&&h0===null&&(h0=d0),Y||r0(d0);const ht=(N.hw+.15+N.front)/2,kt=ut[0]+Pt[0]*Vt+Gt[0]*ht,Kt=ut[1]+Pt[1]*Vt+Gt[1]*ht,[Jt,w0]=v0(B0,kt,Kt);!(Jt>-.8&&Jt<4.2&&w0<-.7&&w0>-3)&&_0&&!e0(kt,Kt)&&!Ja(kt,Kt,.1)&&Math.round(Vt/Dt)%2===0&&u.push({x:kt,z:Kt,nx:Gt[0],nz:Gt[1],width:N.front-N.hw-.2,lane:N.id,s:X+Vt})}Yt(vt),r0(vt)}X+=vt}}s.painted.obox((Y0.x0+Y0.x1)/2,Y0.z1+.1,1,0,Y0.x1-Y0.x0,.2,0,.5),d5(s),p3(s),v3(t,e);const bt=(N,X,st=!0,ut="")=>{if(!N.vertexCount)return;const St=new U0(N.build(),X);St.castShadow=st,St.receiveShadow=!0,St.name=ut,t.add(St)};bt(K,A0({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),bt(ft,A0({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:_o},surface:`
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
}`}),!1,"elena-pendant-glass"),bt(n,Ur(),!0,"eva-whitewash"),bt(s.stucco,e.stucco,!0,"stucco"),bt(s.painted,e.painted,!0,"painted"),bt(s.glass,e.glass,!1,"glass"),bt(s.timber,e.timber,!0,"timber"),bt(s.timberDark,e.timberDark,!0,"timberDark"),bt(s.ironG,e.ironGreen,!0,"ironG"),bt(s.ironB,e.ironBlack,!0,"ironB"),bt(s.terra,e.terracotta,!0,"terra"),bt(s.eaveClay,e.pot,!0,"eave-course"),bt(s.roof,e.roof,!0,"roof"),bt(s.soffit,e.painted,!1,"soffit"),bt(s.lantern,e.lanternPane,!1,"lantern"),bt(s.pane,e.lanternPane,!1,"lantern-panes");{const N=new W1(.032,12,8);for(const X of a){const st=new U0(N,e.bulb);st.position.set(X.x,X.y,X.z),st.scale.set(1,1.35,1),t.add(st)}}if(Oe.length){const N=new U0(tn(Oe),e.ironBlack);N.castShadow=!0,N.receiveShadow=!0,N.name="lantern-iron",t.add(N)}if(un.length){const N=new U0(tn(un),e.terracotta);N.castShadow=!0,N.receiveShadow=!0,N.name="tile-mouths",t.add(N)}bt(o,e.junctionStone,!0,"elena-inserts"),bt(ct,x5(),!1,"elena-lion-border"),bt(s.ceramic,e.ceramicBlue,!1,"ceramic"),bt(s.awning,e.awning,!0,"awnings"),bt(s.shutterG,e.timberGreen,!0,"shutters-green"),bt(s.coir,e.coir,!1,"doormats"),bt(s.hose,e.hose,!0,"hose"),bt(s.rubber,e.rubber,!1,"rubber");for(const[N,X]of z.entries()){const st=new U0(X,N<2?e.painted:e.stucco);st.castShadow=!0,st.receiveShadow=!0,t.add(st)}{const[N,X]=Q(p0,mo/2,0),[st,ut]=Q(Ce,co/2,0),St=Pt=>Math.min(Math.hypot(Pt[0]-N,Pt[1]-X),Math.hypot(Pt[0]-st,Pt[1]-ut)),vt=B1.slice().sort((Pt,qt)=>St(Pt)-St(qt)).slice(0,24);F0.uStains.value.forEach((Pt,qt)=>vt[qt]?Pt.set(vt[qt][0],vt[qt][1],vt[qt][2],vt[qt][3]):Pt.set(0,0,0,0))}return{group:t,masses:r,lanterns:c,climbers:h,beds:u,signs:p,bulbs:a}}function C5(){return{stucco:Nc(),stuccoWarm:Nc(new y0(1,.97,.92),"stuccoWarm"),painted:Rl(),glass:Bl(),timber:k1(new y0(.3,.15,.07),"timber"),timberDark:k1(new y0(.16,.085,.045),"timberDark"),timberBench:k1(new y0(.11,.07,.045),"timberBench"),ironGreen:Xa(new y0(.035,.085,.055),"ironGreen"),ironBlack:Xa(new y0(.018,.018,.02),"ironBlack"),terracotta:Ll(),rubber:jl(),roof:Fl(),leaves:Aa("leaves",.72),bracts:Aa("bracts",.6),fronds:Aa("fronds",.5),bark:K1(),palmBark:K1(new y0(.24,.19,.13),"palmbark"),pot:Vl(),ceramicBlue:J1(null,new y0(.55,.62,.78),"ceramicBlue"),ceramicWhite:J1(null,new y0(.8,.8,.76),"ceramicWhite"),coping:Ul(),steel:Ol(),poolTile:Xl(),awning:Nl(),lantern:Vc(7),lanternPane:Zl(),bulb:Vc(55),foliageCore:$l(),brass:Hl(),lawnLime:A0({key:"elena-rim",surface:`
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
}`}),junctionStone:A0({key:"elena-aggregate",surface:Br+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${B0.ox},${B0.oz});
  vec2 axis = vec2(${B0.ax},${B0.az});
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
}`}),lawn:A0({key:"elena-turf",uniforms:{uPoolPlan:{value:Dr()}},surface:`
${qr}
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
}`}),cushion:an(new y0(.72,.68,.6),"cushion"),lounger:an(new y0(.75,.74,.72),"loungerframe"),lifeRing:an(new y0(.75,.12,.06),"lifering"),lifeRingWhite:an(new y0(.8,.8,.78),"liferingw"),soil:an(new y0(.12,.08,.05),"soil"),timberGreen:k1(new y0(.035,.11,.06),"timberGreen"),coir:Kl(),hose:an(new y0(.03,.22,.06),"hose"),soilMound:Jl()}}function q5(e,o,t){const{water:n,id:s}=o,a=new L0,c=new L0,h=new L0;h.horizontal(n,Pl);const u=n.map(([p,g],f)=>{const[r,i]=n[(f+n.length-1)%n.length],[d,w]=n[(f+1)%n.length],x=Math.hypot(w-i,d-r);return(v,m)=>[p+(w-i)*v/x,m,g-(d-r)*v/x]});let l=0;for(let p=0;p<n.length;p++){const g=(p+1)%n.length,f=u[p],r=u[g],i=l+Math.hypot(n[p][0]-n[g][0],n[p][1]-n[g][1]);c.quadUV(f(0,-.4),r(0,-.4),r(0,0),f(0,0),[l,-.4],[i,-.4],[i,0],[l,0]);const d=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let w=1;w<d.length;w++){const x=d[w-1],v=d[w];a.quadUV(f(...x),r(...x),r(...v),f(...v),[l,0],[i,0],[i,.03],[l,.03])}l=i}for(const[p,g,f]of[[c,t.poolTile,"mosaic"],[a,t.coping,"coping"],[h,Yl(o),"water"]]){const r=new U0(p.build(),g);r.name=s+"-"+f,r.receiveShadow=!0,r.castShadow=f==="coping",e.add(r)}}function D5(e,o){const t=new ho;t.name="pool-gardens";const n=[];for(const f of o)q5(t,f,e);const s=[],a=(f,r=.022)=>{const i=new m1(f.map(d=>new ot(...d)));s.push(new l1(i,f.length*7,r,10,!1))},c=(f,r)=>{s.push(new yo(.055,.07,.028,16).translate(f,.014,r))};function h(f,r,i){const[d,w]=i,x=r[0]-f[0],v=r[1]-f[1],m=Math.hypot(x,v);for(const y of[-1,1]){const[M,k]=y<0?f:r,z=d+x*y/2,b=w+v*y/2;c(M,k),a([[M,0,k],[M,.59,k],[(M+z)/2,.79,(k+b)/2],[z,.56,b],[z,-.96,b]]),n.push({x:M,z:k,r:.09})}for(const y of[-.12,-.44,-.76])s.push(new Vo(m,.028,.1).rotateY(-Math.atan2(v,x)).translate(d,y,w))}for(const f of o)for(const r of f.ladders??[])h(...r);for(const{steps:f}of o){if(!f)continue;const{start:[r,i],forward:[d,w]}=f;for(const x of[-.35,.35]){const v=(y,M)=>[r+y*d-x*w,M,i+y*w+x*d],m=v(-.35,0);c(m[0],m[2]),a([m,v(-.35,.68),v(-.21,.86),v(.12,.8),v(.95,.39),v(1.11,.21),v(1.11,-.74)]),n.push({x:m[0],z:m[2],r:.08})}}for(const[f,r]of o.flatMap(i=>i.showers??[]))c(f,r),a([[f,0,r],[f,1.8,r],[f-.03,1.99,r],[f-.19,2.13,r],[f-.33,2.13,r],[f-.36,2.09,r]],.024),s.push(new yo(.031,.068,.046,20).translate(f-.36,2.07,r)),s.push(new yo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(f-.041,1.04,r)),n.push({x:f,z:r,r:.07});const u=[],l=[];for(const[f,r]of o.flatMap(i=>i.covers??[]))u.push(new yo(.14,.14,.008,48).translate(f,.004,r)),l.push(new yo(.012,.012,.003,12).translate(f+.08,.009,r));for(const[f,r]of o.flatMap(i=>i.drains??[])){const i=new L0;i.box(f-.19,0,r-.19,f+.19,.006,r+.19),u.push(i.build()),l.push(new yo(.15,.15,.006,48).translate(f,.009,r));for(const d of[.054,.079,.104,.129])s.push(new Xs(d,.004,6,48).rotateX(Math.PI/2).translate(f,.013,r));for(let d=0;d<4;d++)s.push(new Vo(.27,.005,.008).rotateY(d*Math.PI/4).translate(f,.014,r));s.push(new yo(.042,.042,.01,24).translate(f,.015,r))}for(const[f,r]of[[u,e.coping],[l,e.ironBlack]]){if(!f.length)continue;const i=new U0(tn(f),r);i.receiveShadow=!0,t.add(i)}const p=[],g=[];for(const{centre:f,rings:r}of o)for(const[i,d]of r??[]){const w=Math.atan2(f[0]-i,f[1]-d);c(i,d),s.push(new yo(.025,.031,1.23,12).translate(i,.615,d));const x=v=>v.translate(0,0,.104).rotateY(w).translate(i,.92,d);s.push(new Vo(.042,.04,.21).rotateY(w).translate(i+.08*Math.sin(w),1.135,d+.08*Math.cos(w))),p.push(x(new Xs(.287,.064,14,56)));for(let v=0;v<4;v++)g.push(x(new Xs(.287,.066,14,6,.32).rotateZ(v*Math.PI/2-.16))),g.push(x(new Xs(.351,.006,6,16,Math.PI/2).rotateZ(v*Math.PI/2)));n.push({x:i,z:d,r:.13})}for(const[f,r]of[[s,e.steel],[p,e.lifeRing],[g,e.lifeRingWhite]]){if(!f.length)continue;const i=new U0(tn(f),r);i.castShadow=i.receiveShadow=!0,t.add(i)}return{group:t,obstacles:n}}function _5(e){const{group:o,obstacles:t}=D5(e,[ha,fa]),n=new L0,s=new L0;n.box(-.55,0,-.45,.55,.51,.45),n.box(-.575,.51,-.475,.575,.57,.475);for(const a of[-1,1]){const c=a*.265;s.box(c-.235,.048,.45,c+.235,.477,.454);for(let h=0;h<10;h++)n.box(c-.228,.062+.04*h,.454,c+.228,.09+.04*h,.472);s.box(c-.02,.38,.471,c+.02,.42,.485)}for(const[a,c]of[[n,e.painted],[s,e.ironBlack]]){const h=new U0(a.build(),c);h.position.set(-171.28,0,19.6),h.rotation.y=40.1*Math.PI/180,h.castShadow=h.receiveShadow=!0,o.add(h)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function G5(e,o,t=!1){const s=Math.max(96,Math.round(512/o*.22)),a=document.createElement("canvas");a.width=512,a.height=s;const c=a.getContext("2d");c.fillStyle="#e9e6dc",c.fillRect(0,0,512,s);const h=Math.max(1,Math.round(o/.15));c.strokeStyle="rgba(120,120,110,0.55)",c.lineWidth=2;for(let l=1;l<h;l++)c.beginPath(),c.moveTo(l/h*512,0),c.lineTo(l/h*512,s),c.stroke();if(c.strokeStyle="#1d3f8f",c.lineWidth=s*.06,c.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),c.fillStyle="#1d3f8f",c.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",c.textAlign="center",c.textBaseline="middle",c.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){c.clearRect(0,0,512,s);let l=0;for(const p of e.split(" ")){const g=p.length*34;c.fillStyle="#14181e",c.fillRect(l,15,g,66),c.fillStyle="#faf9ed",c.font="bold 44px Georgia, serif",c.fillText(p,l+g/2,50,g-6),l+=g+12}}if(t||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const l=512/e.length;c.clearRect(0,0,512,s),c.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((p,g)=>{p!==" "&&(c.fillStyle="#181923",c.fillRect(g*l+1,0,l-2,s),c.fillStyle="#fffced",c.fillText(p,(g+.5)*l,s*.54,l-5))})}const u=new na(a);return u.colorSpace=cc,u.anisotropy=4,u}function Nn(e,o=18){return new vr(e.map(([t,n])=>new qe(t,n)),o)}function R5(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new L0,t=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),s=o.vertex([0,.009,0],[0,1,0],0,0);let a=[];for(const[u,l,p]of e){const g=p*Math.PI/180,f=Array.from({length:t},(r,i)=>{const d=2*Math.PI*i/t,w=Math.cos(d),x=Math.sin(d),v=w*u/1e3,m=x*u/1e3;return o.vertex([v,l/1e3,m],[w*Math.sin(g),Math.cos(g),x*Math.sin(g)],v,m)});for(let r=0;r<t;r++){const i=(r+1)%t;a.length?(o.tri(a[r],f[r],f[i]),o.tri(a[r],f[i],a[i])):o.tri(n,f[r],f[i])}a=f}for(let u=0;u<t;u++)o.tri(s,a[(u+1)%t],a[u]);const c=A0({key:"elena-lawn-cover",surface:`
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
}`}),h=new U0(o.build(),c);return h.name="elena-lawn-cover",h.position.set(-154.68,.098,61.42),h.receiveShadow=!0,h}function W5(e,o){const t=new ho;t.name="props";const n=[],s=[];for(const m of o.signs){const y=m.h??(m.text.length<=3?.18:.22),M=new mr(m.w,y),k=J1(G5(m.text,m.w,m.darkTiles),new y0(.8,.8,.76),"sign-"+m.text.replace(/\s/g,"")),z=new U0(M,k);z.position.set(m.x+m.nx*.012,m.y,m.z+m.nz*.012),z.lookAt(m.x+m.nx,m.y,m.z+m.nz),t.add(z)}const a=Nn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),c=Nn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=Nn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),u=Nn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),l=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],p=Nn(l,32),g=p.getIndex().array,f=(l.length-1)*6,r=[],i=[];for(let m=0;m<g.length;m+=f){const y=m+f;r.push(...g.subarray(m,y-6)),i.push(...g.subarray(y-6,y))}p.setIndex(r.concat(i)),p.clearGroups(),p.addGroup(0,r.length,0),p.addGroup(r.length,i.length,1);const d=A0({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${u0.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${p0.ox},${p0.oz}), vec2(${p0.cx},${p0.cz})));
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
    }`}),w=(m,y,M,k,z="none",b=!1,S=0)=>{const T=S?new U0(p,[d,e.soil]):new U0(b?h:k?a:c,b?e.ceramicBlue:e.pot);S&&!k&&T.scale.set(.66,.64,.66),T.position.set(m,y+(S?.012*(k?1:.7):.03),M);const q=new U0(u,S?d:e.pot);q.position.set(m,y,M),q.scale.setScalar(k?1:.7),q.receiveShadow=!0,t.add(q),T.rotation.y=m*3.1,T.castShadow=!0,T.receiveShadow=!0,t.add(T);const E=k?.5:b?.55:.31;n.push({x:m,y:y+E+(S&&k?.47-S*.055:k?.45:.26),z:M,r:S&&k?.46:k?.48:.28,n:k?520:180,flower:z,hall:!!S}),s.push({x:m,z:M,r:k?.38:.25})};for(const m of[-1,1]){const[y,M]=Q(p0,8.25,m);w(y,u0,M,!0,"none",!1,m)}const x=new L0,v=new L0;for(const[m,y]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[M,k]=Q(p0,m,y),z=(b,S,T,q,E,I,A)=>{const[C,G]=Q(p0,m+S,y+T);b.obox(C,G,p0.ax,p0.az,q,E,u0+I,u0+A)};z(x,0,0,.677,.395,0,.255),z(v,0,0,.636,.357,.255,.292);for(const b of[-1,1])z(x,b*.33,0,.04,.42,.255,.314),z(x,0,b*.19,.62,.04,.255,.314);s.push({x:M,z:k,r:.25}),n.push({x:M,y:u0+.57,z:k,r:.28,n:180,flower:"none",hall:!0});for(let b=0;b<3;b++){const[S,T]=Q(p0,m+.24*b,y);n.push({x:S,y:u0+.81+b*.23+(y>0?.12:0),z:T,r:.34+.03*b,n:235,hall:!0})}}for(const m of[new U0(x.build(),e.painted),new U0(v.build(),e.soil)])m.castShadow=m.receiveShadow=!0,m.name="elena-hedge-bed",t.add(m);for(const[m,y,M]of[[1.78,-ue+.35,!0],[1.68,ue-.35,!0],[5.6,-ue+.3,!1]]){const[k,z]=Q(Ce,m,y);w(k,K0,z,M,"none",!M)}for(const m of[-1,1]){const[y,M]=Q(ze,go-1.72,m*.86);w(y,K0,M,!1,"red")}for(const[m,y]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])w(m,0,y,!1,"red");{const m=new L0,[y,M]=Q(Ce,5.75,ue-.28),k=Ce.ax,z=Ce.az;for(let S=-2;S<=2;S++)m.obox(y+Ce.cx*S*.082,M+Ce.cz*S*.082,k,z,1.5,.074,.42,.46);for(const S of[.55,.67,.79])m.obox(y+Ce.cx*.17,M+Ce.cz*.17,k,z,1.5,.045,S,S+.105);for(const S of[-.65,.65])m.obox(y+k*S,M+z*S,k,z,.06,.4,0,.42),m.obox(y+k*S+Ce.cx*.17,M+z*S+Ce.cz*.17,k,z,.05,.05,.42,.9);const b=new U0(m.build().translate(0,K0,0),e.timberBench);b.castShadow=!0,b.receiveShadow=!0,t.add(b),s.push({x:y+k*.5,z:M+z*.5,r:.35},{x:y-k*.5,z:M-z*.5,r:.35})}return t.add(R5()),{group:t,balls:n,obstacles:s}}const L5=`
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
}`,j5=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function F5(e){const o=new ho;o.name="motes";const t=[];for(const s of e){const a=new Float32Array(s.n*3),c=new Float32Array(s.n*4);for(let i=0;i<s.n;i++)c[i*4]=Math.random(),c[i*4+1]=Math.random(),c[i*4+2]=Math.random(),c[i*4+3]=Math.random();const h=new jo;h.setAttribute("position",new yc(a,3)),h.setAttribute("aSeed",new yc(c,4));const u=s.a1-s.a0,l=s.c1-s.c0,p=new nc({vertexShader:L5,fragmentShader:j5,uniforms:{uTime:F0.uTime,uSunColor:F0.uSunColor,tShadow:{value:null},uShadowMat:{value:new Ne},uBoxMin:{value:new ot(0,s.y0,0)},uBoxSize:{value:new ot(u,s.y1-s.y0,l)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Bi,depthWrite:!1,transparent:!0}),g=new Ni(h,p);g.frustumCulled=!1;const[f,r]=Q(s.f,s.a0,s.c0);g.matrixAutoUpdate=!1,g.matrix.makeBasis(new ot(s.f.ax,0,s.f.az),new ot(0,1,0),new ot(s.f.cx,0,s.f.cz)),g.matrix.setPosition(f,0,r),g.renderOrder=20,o.add(g),t.push(p)}return{group:o,bind:(s,a)=>{const c=s.shadow.map;for(const h of t)h.uniforms.tShadow.value=c?c.texture:null,h.uniforms.uShadowMat.value.copy(s.shadow.matrix),h.uniforms.uPx.value=a,h.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,h.visible=!!c}}}async function B5(e,o,t){const n=new ho;n.name="world";const s=C5(),a=()=>new Promise(D=>setTimeout(D,0));o(.05,"Laying the terracotta");const c=Wl(o3(n3)),h=new U0(Z3(Yr),c);h.receiveShadow=!0,h.name="ground",n.add(h);{const D=new jo,_=[[1,mo,-q0,.12],[Ye.level.rampLength,mo,.12,q0],[mo,Se.a1,-Se.hw,Se.hw],[Be.a0,Be.a1+.3,-1.7,Be.hw]],j=[],F=[];for(const[tt,O,K,ct]of _){const yt=j.length/3;for(const[dt,Zt]of[[tt,K],[O,K],[O,ct],[tt,ct]]){const[$t,E0]=Q(p0,dt,Zt);j.push($t,u0,E0)}F.push(yt,yt+2,yt+1,yt,yt+3,yt+2)}if(D.setAttribute("position",new ye(j,3)),D.setAttribute("normal",new ye(j.map((tt,O)=>O%3===1?1:0),3)),D.setAttribute("uv",new ye(new Array(j.length/3*2).fill(0),2)),D.setIndex(F),D.computeVertexNormals(),D.getAttribute("normal").getY(0)<0){for(let tt=0;tt<F.length;tt+=3)[F[tt+1],F[tt+2]]=[F[tt+2],F[tt+1]];D.setIndex(F),D.computeVertexNormals()}const U=new U0(D,c);U.receiveShadow=!0,n.add(U)}await a();const u=new L0,l=(D,_,j,F,B,U,tt=U)=>{const O=(K,ct,yt)=>{const[dt,Zt]=Q(D,K,ct);return[dt,yt,Zt]};u.quad(O(_,F,U),O(_,B,U),O(j,B,tt),O(j,F,tt))},p=-1.075;l(B0,0,eo,p,.02,0,K0);const[g,f]=Q(B0,0,p),[r,i]=Q(B0,eo,p),d=[-B0.cx,0,-B0.cz];u.tri(u.vertex([g,0,f],d,0,0),u.vertex([r,K0,i],d,eo,K0),u.vertex([r,0,i],d,eo,0)),ro.forEach((D,_)=>l(B0,D,ro[_+1]??eo,.02,.78,K0*(_+1)/ro.length)),n.add(r5(s,c)),n.add(K3(s)),n.add(X3(s,c)),n.add(t5(s,t.foliageDensity)),n.add(n5(s)),l(B0,eo,xr,-1.12,1.12,K0);const w=(D,_=!1)=>{const j=tt=>v0(B0,...Q(Ce,tt,D))[1],F=_?co:(-1.12-j(0))/(j(1)-j(0)),[B,U]=Q(Ce,F,D);return[B,K0+(_?.001:0),U]};u.quad(w(-ue),w(ue),w(ue,!0),w(-ue,!0)),l(Po,0,ne.end,-.64,ne.across[0],0,.5),ne.risers.forEach((D,_)=>l(Po,D+Ns,ne.risers[_+1]??ne.end,ne.across[0],ne.across[1],.5*(_+1)/ne.risers.length)),n.add(i5(s));const x=qo.find(D=>D.id==="miguel-inner");for(let D=1;D<x.pts.length;D++){const[_,j]=x.pts[D-1],[F,B]=x.pts[D],U=Q0([_,j],[F-_,B-j]);l(U,-.07,Math.hypot(F-_,B-j)+.07,-1.15,1.15,K0+5e-4*D)}const v=(D,_)=>{const[j,F]=Q(ze,-.35,D);if(_)return[j,K0+.002,F];const U=(-1.5-v0(Fe,j,F)[1])/(ze.ax*Fe.cx+ze.az*Fe.cz);return[j+ze.ax*U,K0,F+ze.az*U]};u.quad(v(-1.27,!0),v(1.27,!0),v(1.27,!1),v(-1.27,!1)),Gr.draw(u);const m=new U0(u.build(),c);m.receiveShadow=!0,m.name="cervantes-upper-lane",n.add(m),o(.2,"Raising the walls");const y=E5(s);y.signs.push(...A2),n.add(y.group),n.add(t3(s,t.foliageDensity,!1)),await a(),o(.45,"Filling the pools");const M=_5(s);n.add(M.group);const k=W5(s,y);n.add(k.group),await a();const z=[...M.obstacles,...k.obstacles],b=(D,_)=>{if(h3(D,_))return!1;const[j,F]=v0(p0,D,_);if(j>=Se.a1-.34&&j<=Be.a1&&Math.abs(F)<Be.hw)return!1;const B=j>mo-.55?1.15:q0;let U=j>=-1.38&&j<Se.a1-.34&&Math.abs(F)<B-.22;if(Ha(j,F,.22)&&(U=!0),j>=0&&j<Se.a1&&Math.abs(F)<q0&&!U)return!1;for(const Lt of qo){const ft=Gs(Lt,D,_);ft.d<=Lt.hw-.05&&ft.s>=Lt.walk[0]&&ft.s<=Lt.walk[1]&&(U=!0)}if(!U)for(const Lt of no)po(Lt,D,_,-.22)&&(U=!0);!U&&D>Y0.x0+.25&&D<Y0.x1&&_>Y0.z0+.25&&_<Y0.z1-.25&&(U=!0),!U&&D>-137.65&&D<-119.7&&_>85.8&&_<99.3&&(U=Ua(D,_)||D>-137.58+Math.max(0,_-89.43)*.45&&D<-121&&_>86.3&&_<98),s5(D,_)&&(U=!0);const[tt,O]=v0(g1,D,_);tt>=-.56&&tt<Bs-.22&&Math.abs(O)<.31&&(U=!0);const[K,ct]=v0(Po,D,_);if(K>=0&&K<ne.end&&(ct<-.6||ct>ne.across[1])&&Math.abs(ct)<1.4||K>2.4&&K<3.7&&Math.abs(ct)>.61&&Math.abs(ct)<1.4||(U=w2(D,_)||vl(D,_)||Dc(D,_)||(z2(D,_)??U),a2(D,_)||!U&&!s2(D,_))||_>89&&_<101&&D<-134&&D>-140&&(je(D,_,Ka)||Do(D,_,Ka)<.22))return!1;const[yt,dt]=v0(ze,D,_);if(yt>go-1.39&&yt<go-.78&&Math.abs(dt)>.8&&Math.abs(dt)<1.8||yt>-.78&&yt<.1&&Math.abs(dt)>.63&&Math.abs(dt)<1.9)return!1;const[Zt,$t]=v0(We,D,_);if(Zt>-1&&Zt<.4&&Math.abs($t)>.51&&Math.abs($t)<3.9)return!1;const[E0,z0]=v0(Ce,D,_);if(Math.abs(E0-co+.15)<.36&&Math.abs(z0)>.9&&Math.abs(z0)<ue+.3||E0>Co-.48&&E0<Co+.15&&Math.abs(z0)>1.14&&Math.abs(z0)<1.94||zl(D,_,.38)||Ml(D,_,.38))return!1;for(const Lt of z)if(Math.hypot(D-Lt.x,_-Lt.z)<Lt.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const S=m5(s,y,t.foliageDensity,(D,_,j)=>Ja(D,_,j),k.balls);n.add(S.group);const T=a3(S.group,s,t.foliageDensity);for(const D of S.obstacles)z.push(D);await a();const q=[];for(const D of y.lanterns.filter(_=>_.hanging)){const _=new Vi(16761993,1.3,6.5,2);_.position.set(D.x,D.y-.9,D.z),_.castShadow=!1,n.add(_),q.push(_)}const E=[];{const[D,_]=Q(p0,mo/2,0);E.push([D,_,p0.ax,p0.az,mo/2,q0,ps,2.4]);const[j,F]=Q(Ce,(co+Co)/2,0),[B,U]=Q(ze,go/2,0);E.push([B,U,ze.ax,ze.az,go/2,1.27,Wo,1.5]),E.push([j,F,Ce.ax,Ce.az,(co-Co)/2,ue,Wo,2.2])}Tn("covered passages",E.length,F0.uCoverA.value.length),E.forEach((D,_)=>{F0.uCoverA.value[_].set(D[0],D[1],D[2],D[3]),F0.uCoverB.value[_].set(D[4],D[5],D[6],D[7])});const I=E.map(D=>({cx:D[0],cz:D[1],ax:D[2],az:D[3],halfLen:D[4]+1.2,halfWidth:D[5]+.2,height:D[6]+.2,density:.2}));{const D=Se.a0,_=Be.a1,[j,F]=Q(p0,(D+_)/2,0);I.push({cx:j,cz:F,ax:p0.ax,az:p0.az,halfLen:(_-D)/2,halfWidth:Se.hw+.2,height:3.6,density:.18})}Tn("shaft air boxes",I.length,Ae.air);const A=(D,_)=>{for(const j of E){const F=D-j[0],B=_-j[1],U=F*j[2]+B*j[3],tt=-F*j[3]+B*j[2];if(Math.abs(U)<j[4]&&Math.abs(tt)<j[5]+.1)return Math.min(1,(j[4]-Math.abs(U))/2)}return 0},C=(D,_)=>{for(const B of $r.mats){const U=D-B.x,tt=_-B.z,O=Math.cos(B.angle),K=Math.sin(B.angle);if(Math.abs(O*U+K*tt)<B.along&&Math.abs(-K*U+O*tt)<B.across)return"pebble"}const[j,F]=v0(p0,D,_);if(Ha(j,F)&&Math.abs(F)>q0)return"tile";if(j>0&&j<1.65&&F>.12&&F<q0)return"rubber";for(const B of no)if(po(B,D,_)&&B.kind===2)return"glaze";if(Dc(D,_)&&kr(D,_)[0]>=.15)return"tile";if(Ua(D,_)||_>85&&D>-139)return"deck";for(const B of qo)if(Gs(B,D,_).d<B.hw&&B.kind===2)return"glaze";return"tile"},G=F5([{f:p0,a0:.2,a1:mo,c0:-q0+.05,c1:q0-.05,y0:u0+.1,y1:ps-.1,n:1400},{f:p0,a0:mo,a1:Be.a1,c0:-1.7,c1:Be.hw,y0:u0+.1,y1:3.3,n:1600}]);n.add(G.group),e.add(n),o(1,"Ready");const W=[...S.emitters,{x:Oa[0],z:Oa[1],kind:"pool"},{x:$a[0],z:$a[1],kind:"pool"}];return{group:n,sections:T,mats:s,arch:y,walkable:b,groundY:Lr,surfaceAt:C,coverAt:A,airs:I,lights:q,emitters:W,motes:G}}const N5=2.1,ar=3.8,V5=.75;class U5{constructor(o){Ot(this,"x",0);Ot(this,"z",0);Ot(this,"yaw",0);Ot(this,"pitch",0);Ot(this,"eye",1.62);Ot(this,"y",0);Ot(this,"vx",0);Ot(this,"vz",0);Ot(this,"phase",0);Ot(this,"crouchT",0);Ot(this,"yawVel",0);Ot(this,"dip",0);Ot(this,"lastGround",0);Ot(this,"onStep",null);Ot(this,"speed",0);this.env=o}teleport(o,t,n,s,a){this.x=o,this.z=t,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,t,n){var k;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const s=t.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const a=t.crouch?V5:t.run?ar:N5,c=Math.sin(this.yaw),h=-Math.cos(this.yaw),u=Math.cos(this.yaw),l=Math.sin(this.yaw);let p=c*t.move.y+u*t.move.x,g=h*t.move.y+l*t.move.x;const f=Math.hypot(p,g);f>1&&(p/=f,g/=f);const r=p*a,i=g*a,d=f>.01?7:9;this.vx+=(r-this.vx)*Math.min(1,o*d),this.vz+=(i-this.vz)*Math.min(1,o*d);const w=this.x,x=this.z,v=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let z=0;z<v;z++){const b=this.vx*o/v,S=this.vz*o/v,T=this.x+b,q=this.z+S;this.env.walkable(T,q)?(this.x=T,this.z=q):this.env.walkable(T,this.z)?(this.x=T,this.vz*=.5):this.env.walkable(this.x,q)?(this.z=q,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const m=Math.hypot(this.x-w,this.z-x);this.speed=o>0?m/o:0;const y=this.env.groundY(this.x,this.z);Math.abs(y-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=y,this.y+=(y-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const M=this.phase;this.phase+=m*(t.run?2.15:2.6),Math.floor(M/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((k=this.onStep)==null||k.call(this,this.speed))}apply(o,t,n){const s=this.eye-(this.eye-1.05)*this.crouchT,a=t,c=Math.min(1,this.speed/ar),h=Math.abs(Math.sin(this.phase))*(.022+.03*c)*a*Math.min(1,this.speed/.6),u=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),l=Math.sin(n*1.6)*.004*a,p=Math.cos(this.yaw),g=Math.sin(this.yaw);o.position.set(this.x+p*u,this.y+s+h+l-this.dip*a,this.z+g*u),o.rotation.order="YXZ";const f=ee.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*c;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*a,-this.yaw,f)}}function cr(e,o,t=!1){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){const c=s.getChannelData(a);let h=0,u=0,l=0;for(let p=0;p<n;p++){const g=Math.random()*2-1;t?(h=.99765*h+g*.099,u=.963*u+g*.2965,l=.57*l+g*1.0526,c[p]=(h+u+l+g*.1848)*.18):c[p]=g}}return s}function rr(e,o,t){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){const c=s.getChannelData(a);for(let h=0;h<n;h++){const u=h/e.sampleRate;c[h]=(Math.random()*2-1)*Math.pow(1-u/o,3)*.5}for(const h of t){const u=Math.floor((h+a*.0031)*e.sampleRate);u<n&&(c[u]+=.6*(1-h/o))}}return s}class H5{constructor(o){Ot(this,"ctx",null);Ot(this,"master");Ot(this,"dry");Ot(this,"wetIn");Ot(this,"wetOut");Ot(this,"passageSend");Ot(this,"courtSend");Ot(this,"noise");Ot(this,"pink");Ot(this,"cicadas",[]);Ot(this,"pools");Ot(this,"poolGain");Ot(this,"poolPanner");Ot(this,"outside");Ot(this,"nextSong",0);Ot(this,"nextVoice",0);Ot(this,"birds");Ot(this,"whistle");Ot(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=cr(t,3),this.pink=cr(t,6,!0);const n=t.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=t.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(n).connect(s).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=t.createConvolver();a.buffer=rr(t,.75,[.009,.018,.027,.041,.055]);const c=t.createConvolver();c.buffer=rr(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(c).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=t,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,t,n,s=3,a=1.2){const c=this.ctx.createPanner();return c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=s,c.rolloffFactor=a,c.positionX.value=o,c.positionY.value=t,c.positionZ.value=n,c}beds(){const o=this.ctx;{const t=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const s=o.createGain();s.gain.value=.016;const a=o.createOscillator();a.frequency.value=.07;const c=o.createGain();c.gain.value=.009,a.connect(c).connect(s.gain),a.start(),t.connect(n).connect(s).connect(this.outside)}for(const[t,n,s]of[[-214,8.3,.67],[-75,11.8,.84]]){const a=o.createBiquadFilter();a.type="lowpass",a.frequency.value=750,a.Q.value=-3;const c=o.createGain();c.gain.value=.037;const h=o.createOscillator();h.frequency.value=1/n;const u=o.createGain();u.gain.value=.022,h.connect(u).connect(c.gain);const l=o.createGain();l.gain.value=420,h.connect(l).connect(a.frequency),h.start(),this.loop(this.pink,s).connect(a).connect(c).connect(this.panner(t,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const t=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const s=o.createOscillator();s.frequency.value=.6;const a=o.createGain();a.gain.value=300,s.connect(a).connect(n.frequency),s.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),t.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const t=this.ctx,n=[];for(const s of o)n.every(a=>Math.hypot(a.x-s.x,a.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const a=this.loop(this.noise,1),c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=4200+Math.random()*2500,c.Q.value=6;const h=t.createGain();h.gain.value=0;const u=t.createOscillator();u.type="square",u.frequency.value=55+Math.random()*60;const l=t.createGain();l.gain.value=.5,u.connect(l).connect(h.gain),u.start();const p=t.createGain();p.gain.value=0;const g=this.panner(s.x,3.5,s.z,2.5,1.4);a.connect(c).connect(h).connect(p).connect(g),g.connect(this.dry),g.connect(this.wetIn),this.cicadas.push({g:p,p:g,x:s.x,z:s.z})}}add(o){const t=o.filter(n=>n.kind==="cicada");this.birds.push(...t),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(t)}song(o,t){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const a=this.birds.filter(g=>{const f=Math.hypot(o-g.x,t-g.z);return f>5&&f<17}),c=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!c){this.nextSong=1/0;return}const h=this.panner(c.x,4.4,c.z,8,.65);h.connect(this.outside);const u=.91+Math.random()*.18;let l=n.currentTime+.04;const p=(g,f,r,i,d)=>{const w=n.createOscillator();w.setPeriodicWave(this.whistle);const x=g*(.9+Math.random()*.2);w.frequency.setValueAtTime(f*u,l),w.frequency.exponentialRampToValueAtTime(r*u,l+x*.32),w.frequency.exponentialRampToValueAtTime(i*u,l+x*.86),w.frequency.exponentialRampToValueAtTime(i*u*.92,l+x);const v=n.createGain();v.gain.setValueAtTime(0,l);const m=d*(2+Math.random()*.5);v.gain.linearRampToValueAtTime(m,l+.012),v.gain.exponentialRampToValueAtTime(m*.65,l+x*.62),v.gain.linearRampToValueAtTime(0,l+x),w.connect(v).connect(h),w.start(l),w.stop(l+x),l+=x+.008+Math.random()*.014};if(!s)p(.19,1740,2310,2100,.021),p(.1,2040,1790,1590,.016),l+=.08+Math.random()*.12,p(.13,1470,1690,2590,.019),Math.random()<.7&&p(.15,2610,2490,1780,.014);else{p(.095,2980,3550,2460,.012),l+=.1;const g=3+Math.floor(Math.random()*4);for(let f=0;f<g;f++){const r=3420-f*95;p(.062,r,r*1.15,r*.75,.012-f*.001)}}this.nextSong=l+2.2+Math.random()*4.8}step(o,t,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,a=s.currentTime,c=s.createBufferSource();c.buffer=this.noise;const h=s.createBiquadFilter(),u=s.createBiquadFilter(),l=s.createGain(),p=(n?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let g=.06;switch(o){case"glaze":h.type="bandpass",h.frequency.value=3200,h.Q.value=1.5,g=.09;break;case"pebble":h.type="bandpass",h.frequency.value=2200,h.Q.value=.6,g=.12;break;case"rubber":h.type="lowpass",h.frequency.value=320,h.Q.value=.7,g=.08;break;case"deck":h.type="bandpass",h.frequency.value=1500,h.Q.value=1,g=.05;break;default:h.type="bandpass",h.frequency.value=2400,h.Q.value=1.1,g=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(.32*p,a+.004),l.gain.exponentialRampToValueAtTime(.001,a+g),c.playbackRate.value=.94+Math.random()*.12,c.connect(h).connect(u).connect(l),l.connect(this.dry),l.connect(this.wetIn),c.start(a,Math.random()*2,g+.02),o==="pebble")for(let f=1;f<3;f++){const r=s.createBufferSource();r.buffer=this.noise;const i=s.createGain();i.gain.setValueAtTime(0,a+f*.025),i.gain.linearRampToValueAtTime(.12*p,a+f*.025+.003),i.gain.exponentialRampToValueAtTime(.001,a+f*.025+.04),r.connect(h),r.connect(i).connect(this.dry),r.start(a+f*.025,Math.random()*2,.05)}}update(o,t,n,s,a,c){if(!this.ctx)return;const h=this.ctx,u=h.listener,l=h.currentTime;u.positionX&&(u.positionX.setTargetAtTime(o,l,.05),u.positionY.setTargetAtTime(t,l,.05),u.positionZ.setTargetAtTime(n,l,.05),u.forwardX.setTargetAtTime(Math.sin(s),l,.05),u.forwardY.value=0,u.forwardZ.setTargetAtTime(-Math.cos(s),l,.05),u.upX.value=0,u.upY.value=1,u.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,l,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),l,.3),this.cicadas.forEach((f,r)=>{const i=Math.max(0,Math.sin(c*(.09+r*.013)+r*2.1));f.g.gain.setTargetAtTime(.019*i*i*(1-.6*a),l,.5)});let p=1/0,g;for(const f of this.pools){const r=Math.hypot(o-f.x,n-f.z);r<p&&(p=r,g=f)}g&&(this.poolPanner.positionX.value=g.x,this.poolPanner.positionZ.value=g.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-p/14),l,.4),this.outside.gain.setTargetAtTime(1-a*.59,l,.32),this.enabled&&l>=this.nextSong&&this.song(o,n)}}const ni=Q0([-100.46,74.56],[45.08,-26.42]),Ms=(e,o)=>Q(ni,e,o),ph=(e,o)=>v0(ni,e,o),$5={x0:-125,x1:-46,z0:38,z1:154};function ln(e,o,t,n,s,a,c){const[h,u]=Ms(n,s);return{id:e,label:o,photo:"IMG_"+t,x:h,z:u,yaw:a,pitch:c,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const ai=[ln("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),ln("E2A","Eva · pool gate",2504,.045,0,239.6,-12),ln("E2B","Eva · bench",2727,38.4,0,235,-20),ln("E2C","Teodoro · inland",2493,0,40,329.6,-15),ln("E2D","Eva · paving",2732,18.8,0,218,-45),ln("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[D1,ir]=gi.find(e=>e.id==="jorge").points,O5=Q0([D1[0],D1[1]],[ir[0]-D1[0],ir[1]-D1[1]]),t1=(e,o)=>Q(O5,e,o),Y5={x0:-140,x1:-15,z0:100,z1:198};function hn(e,o,t,n,s,a,c,h){const[u,l]=t1(n,s);return{id:e,label:o,photo:"IMG_"+t,x:u,z:l,yaw:a,pitch:c,fov:62,note:h}}const ci=[hn("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),hn("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),hn("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),hn("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),hn("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),hn("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],X5=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),Z5=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],K5={x0:-130,x1:49,z0:90,z1:245},ri=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...Z5,...X5],oa=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-33.5,z:17,yaw:328,pitch:-6,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.4,z:98.5,yaw:318,pitch:-10,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:rt(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function J5(e){if(!e)return null;const o=e.toUpperCase();return o==="X3"?oa[0]:oa.find(t=>t.id===o)??null}function Vn(e,o,t,n,s,a,c=a+.3){const h=Q0(o,[n[0]-o[0],n[1]-o[1]]);return{a:e,b:t,frame:h,strip:a,mouth:c,length:v0(h,...n)[0],cross:v0(h,...s)[0]}}const ii=[Vn("elena",Ms(-24.5,0),"eva",Ms(-13,0),Ms(-16.9,0),.5),Vn("elena",Ms(56,0),"eva",Ms(47,0),Ms(51.4,0),.36),Vn("eva",Ms(0,76),"jorge",t1(93.415,-2),[-60.1,142.8],.34),Vn("jorge",t1(39,0),"coast",t1(39,6),t1(39,2.4),4),Vn("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],lr=.7,Q5=.4;function th(e,o,t){return ii.some(n=>{if(e!==n.a&&e!==n.b)return!1;const[s,a]=v0(n.frame,o,t);return Math.abs(a)>n.strip?!1:e===n.a?s>=0&&s<=n.cross+lr:s>=n.cross-lr&&s<=n.length})}function eh(e,o,t){for(const n of ii){if(e!==n.a&&e!==n.b)continue;const[s,a]=v0(n.frame,o,t);if(s<0||s>n.length||Math.abs(a)>n.mouth)continue;const c=e===n.a?1:-1;if((s-n.cross)*c<Q5)continue;const h=Math.max(-n.strip+.05,Math.min(n.strip-.05,a));return{to:c>0?n.b:n.a,spot:Q(n.frame,s,h),back:Q(n.frame,n.cross-c*.8,h)}}return null}const[_1,G1]=wi.points,R1=Q0([(_1[0]+G1[0])/2,(_1[1]+G1[1])/2],[G1[1]-_1[1],_1[0]-G1[0]]);function oh(e,o,t,n){if(e!=="coast")return null;const[s,a]=v0(R1,o,t),c=Math.sin(n)*R1.ax-Math.cos(n)*R1.az;return Math.abs(s)>.75||Math.abs(a)>.6||c*-Math.sign(s)<.6?null:Q(R1,-Math.sign(s)*1.1,0)}const he=e=>document.getElementById(e);function Un(e,o){he("loader-bar").style.width=Math.round(e*100)+"%",he("loader-text").textContent=o}function tc(e){const o=he("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",he("loader").hidden=!0}const sh=()=>new Promise(e=>requestAnimationFrame(()=>e()));function nh(e,o){if(po(no[1],e,o)||po(no[2],e,o))return"Calle Elena · covered walkway";if(po(no[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Y0.x0&&e<Y0.x1&&o>Y0.z0&&o<Y0.z1)return"North pool";if(e>2&&o>68)return"Picasso beach lane · provisional";if(je(e,o,kn)||je(e,o,Pn))return"Main car park · provisional";if(e>-92&&hc(e,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(e>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let t="",n=9;for(const s of qo){const a=Gs(s,e,o).d;a<n&&(n=a,t=s.name)}return t}const Go={elena:{views:[...fc,...oa],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:ai,bounds:$5,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:ci,bounds:Y5,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:ri,bounds:K5,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function ah(){var s0;xi(),Zi();const e=R2(),o=(s0=e.cam)==null?void 0:s0.toUpperCase();let t=["eva","jorge","coast"].find(Y=>Go[Y].views.some(ht=>ht.id===o))??"elena";const n=()=>Go[t].views[0];c3();{const Y=new URLSearchParams(location.search);Y.get("el")&&(xn.el=Number(Y.get("el"))),Y.get("az")&&(xn.az=Number(Y.get("az")))}Wn&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const s=he("view"),a=new Hc(e.time?{time:e.time}:{});e.quality?a.value.quality=e.quality:Wn&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=Hc.defaultQuality(!0)),(e.cam||!e.hud)&&(a.value.flashlight=!1);let c;try{c=new sl(s,()=>a.value)}catch(Y){tc("WebGL 2 is required. "+Y.message);return}if(!c.caps.webgl2||!c.caps.halfFloat){tc("This browser lacks WebGL 2 with half-float render targets.");return}c.debug=e.debug;const h=c.renderer,u=new sc,l=new Ui(62,16/9,.05,400);u.add(l),Un(.05,"Lighting the sky");const p=new hl(h);u.add(p.dome);const g=new Hi(16777215,1);g.castShadow=!0,u.add(g,g.target),c.sun=g;const f=new $i(16773596,0,22,.42,.55,1.6);f.position.set(.12,-.18,0),f.target.position.set(0,-.3,-4),l.add(f,f.target);let r=n().shafts??1,i=!1;c.viewEV=n().ev??0;let d=Gc(a.value.time);const w=()=>Go[t].bounds??(i?c2:void 0),x=()=>{r3(g,d.dir,As[a.value.quality].shadowSize,w()),h.shadowMap.needsUpdate=!0},v=()=>{d=Gc(a.value.time),g.color.copy(d.colour),g.intensity=F0.uSunIntensity.value,c.sunColor.copy(d.colour).multiplyScalar(F0.uSunIntensity.value/7),c.shaftGain=(a.value.time==="golden"?3.45:1)*r,c.flare=a.value.time==="midday"?.5:1,x(),p.refreshEnvironment(u);const Y=Math.max(.1,Math.sin(d.sun.elevation*Math.PI/180)),ht=F0.uSunIntensity.value*Math.pow(Y,.6)*.42*(1+.9*F0.uSkyWarm.value);F0.uGroundBounce.value.setRGB(d.colour.r*.4*ht,d.colour.g*.26*ht,d.colour.b*.17*ht)},m=As[a.value.quality];c.setQuality(m);const y=()=>Math.min(window.devicePixelRatio||1,2),M=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],k=()=>{const[Y,ht]=M();c.fit(Y,ht,e.w?1:y()),l.aspect=Y/ht,l.fov=Y<ht?78:62,l.updateProjectionMatrix()};k(),v(),Un(.15,"Building "+Go[t].name),await sh();const b={elena:async()=>{var Kt;const Y=i3().catch(Jt=>(console.warn("Miguel banana unavailable",Jt),null)),ht=await B5(u,(Jt,w0)=>Un(.15+.7*Jt,w0),As[a.value.quality]),kt=await Y;return kt&&((Kt=ht.group.getObjectByName("W1"))==null||Kt.add(kt)),ht},eva:async()=>(await pa(async()=>{const{buildEva:Y}=await import("./index-BaTXYQnp.js");return{buildEva:Y}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]),import.meta.url)).buildEva(u),jorge:async()=>(await pa(async()=>{const{buildJorge:Y}=await import("./index-B_X8C571.js");return{buildJorge:Y}},__vite__mapDeps([15,1,2,4,5,8,9,6,7,10,11,12,13,14]),import.meta.url)).buildJorge(u),coast:async()=>(await pa(async()=>{const{buildCoast:Y}=await import("./index-ByCZeu3c.js");return{buildCoast:Y}},__vite__mapDeps([16,1,2,8,5,4,9,17,7,10,18,6,11,12,13,14]),import.meta.url)).buildCoast(u)},S={},T=async Y=>{const ht=S[Y];if(ht)return ht;const kt=await b[Y](),Kt=kt.walkable;return kt.walkable=(Jt,w0)=>Kt(Jt,w0)||th(Y,Jt,w0),S[Y]=kt};let q=await T(t);c.setAirBoxes(q.airs),h.shadowMap.needsUpdate=!0;const E=new U5({walkable:(Y,ht)=>q.walkable(Y,ht),groundY:(Y,ht)=>q.groundY(Y,ht)});function I(Y=!1){var kt;const ht=t==="elena"&&(i?E.x>-103||E.z<-15:E.x>-95||E.z<-25);ht!==i&&(i=ht,x()),(kt=q.sections)!=null&&kt.update(E.x,E.z,Y)&&(h.shadowMap.needsUpdate=!0)}const A=new H5(q.emitters);A.setEnabled(a.value.sound);let C=Go[t].bounds?Go[t].views.find(Y=>Y.id===o):G2(e.cam)??J5(e.cam)??null;const G=(Y,ht=!0)=>{E.teleport(Y.x,Y.z,Y.yaw,Y.pitch,Y.y),I(!0);const kt=Y.time??"golden";ht&&(c.viewEV=Y.ev??0);const Kt=Y.sunEl??NaN,Jt=Y.sunAz??NaN,w0=ht?Y.warm??0:F0.uSkyWarm.value,k0=!(Object.is(Es.el,Kt)&&Object.is(Es.az,Jt))||w0!==F0.uSkyWarm.value;if(F0.uSkyWarm.value=w0,ht&&(r=Y.shafts??1,c.shaftGain=(a.value.time==="golden"?3.45:1)*r,Es.el=Kt,Es.az=Jt),ht&&(!e.time&&a.value.time!==kt||k0)){e.time||(a.value.time=kt),v();const me=document.getElementById("s-time");me&&(me.value=kt)}if(c.glareWorld=null,c.glareAmt=0,ht&&Y.glare){E.apply(l,0,0),l.updateMatrixWorld();const Me=new ot(Y.glare[0]*2-1,Y.glare[1]*2-1,.5).unproject(l).sub(l.position).normalize();c.glareWorld=l.position.clone().addScaledVector(Me,11),c.glareAmt=Y.glare[2]}const O0=he("compare");O0.src="photos-ref/"+Y.photo+".jpg"};G(C??n(),!!C);const W=Ki(location.search),D=!!W&&q.walkable(W[0],W[1]);D&&(E.teleport(...W),c.glareWorld=null,c.glareAmt=0,I(!0));for(const Y of document.querySelectorAll(".to-base")){const ht=()=>{Y.href=zc(E,(C==null?void 0:C.id)??null)};for(const kt of["pointerdown","contextmenu","focus","click"])Y.addEventListener(kt,ht)}E.apply(l,0,0),Un(.92,"Compiling shaders"),await h.compileAsync(u,l),Un(1,"Ready"),he("loader").hidden=!0;let _=e.autostart||!e.hud?"play":"title",F=!!C&&(!e.hud||e.autostart)&&!e.hud;const B=new Set,U={move:new qe,run:!1,crouch:!1,lookDX:0,lookDY:0};let tt=!1,O=!1;const K={id:-1,x:0,y:0,cx:0,cy:0},ct={id:-1,x:0,y:0};let yt=!1,dt=0,Zt=0;const $t=.0022,E0=he("hud"),z0=he("panel"),Lt=he("title"),ft=Y=>{const ht=he("toast");ht.textContent=Y,ht.classList.add("show"),clearTimeout(ft.h),ft.h=window.setTimeout(()=>ht.classList.remove("show"),1800)};let jt;const Ht=Y=>{_=Y,jt==null||jt.setEnabled(Y==="play"&&e.hud),Lt.hidden=Y!=="title",E0.hidden=Y==="title"||!e.hud,z0.hidden=Y!=="pause",Y!=="play"&&document.pointerLockElement&&document.exitPointerLock()};Ht(_),W&&!D&&ft("You can't stand at that spot in Afterlight yet");const b0=()=>{_==="play"&&a.value.sound&&A.start()};window.addEventListener("click",b0),window.addEventListener("pointerdown",b0),window.addEventListener("touchend",b0,{passive:!0});const c0=()=>{if(!(Wn||!e.hud))try{const Y=s.requestPointerLock();Y&&typeof Y.catch=="function"&&Y.catch(()=>{})}catch{}};he("explore").addEventListener("click",()=>{F=!1,Ht("play"),c0()});const G0=()=>Ht("pause");he("title-gear").addEventListener("click",G0),he("btn-pause").addEventListener("click",G0),he("panel-close").addEventListener("click",()=>Ht(Lt.hidden||_!=="title"?"play":"title")),he("btn-resume").addEventListener("click",()=>{Ht("play"),c0()}),he("btn-restart").addEventListener("click",()=>{G(n()),Ht("play"),c0(),ft(Go[t].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&_==="play"&&!Wn&&!(jt!=null&&jt.isBusy())&&Ht("pause")}),s.addEventListener("click",()=>{_==="play"&&!document.pointerLockElement&&c0()}),window.addEventListener("keydown",Y=>{var ht,kt;jt!=null&&jt.isBusy()||(Y.repeat||b0(),B.add(Y.code),Y.code==="Escape"&&(_==="pause"?(Ht("play"),c0()):_==="play"&&Ht("pause")),_==="play"&&(Y.code==="KeyF"&&!Y.shiftKey&&(a.set("flashlight",!a.value.flashlight),ft(a.value.flashlight?"Torch on":"Torch off")),Y.code==="KeyF"&&Y.shiftKey&&((kt=(ht=document.documentElement).requestFullscreen)==null||kt.call(ht)),Y.code==="KeyG"&&(a.set("bounce",!a.value.bounce),ft(a.value.bounce?"Bounced light on":"Bounced light off")),Y.code==="KeyC"&&(tt=!tt),Y.code==="KeyP"&&qt()))}),window.addEventListener("keyup",Y=>B.delete(Y.code)),window.addEventListener("blur",()=>B.clear()),document.addEventListener("mousemove",Y=>{_==="play"&&(document.pointerLockElement===s?(U.lookDX+=Y.movementX*$t,U.lookDY+=Y.movementY*$t):yt&&(U.lookDX+=(Y.clientX-dt)*$t*1.4,U.lookDY+=(Y.clientY-Zt)*$t*1.4,dt=Y.clientX,Zt=Y.clientY))}),s.addEventListener("mousedown",Y=>{yt=!0,dt=Y.clientX,Zt=Y.clientY}),window.addEventListener("mouseup",()=>yt=!1);const N0=he("stick"),e0=N0.querySelector("i");N0.addEventListener("touchstart",Y=>{const ht=Y.changedTouches[0],kt=N0.getBoundingClientRect();K.id=ht.identifier,K.cx=kt.left+kt.width/2,K.cy=kt.top+kt.height/2,K.x=(ht.clientX-K.cx)/(kt.width/2),K.y=(ht.clientY-K.cy)/(kt.height/2),Y.preventDefault()},{passive:!1});const It=Y=>{for(const ht of Array.from(Y.changedTouches))if(ht.identifier===K.id){const kt=N0.getBoundingClientRect();let Kt=(ht.clientX-K.cx)/(kt.width/2),Jt=(ht.clientY-K.cy)/(kt.height/2);const w0=Math.hypot(Kt,Jt);w0>1&&(Kt/=w0,Jt/=w0),K.x=Kt,K.y=Jt,e0.style.transform="translate("+Kt*34+"px,"+Jt*34+"px)"}else ht.identifier===ct.id&&(U.lookDX+=(ht.clientX-ct.x)*.0048,U.lookDY+=(ht.clientY-ct.y)*.0048,ct.x=ht.clientX,ct.y=ht.clientY);Y.preventDefault()},bt=Y=>{for(const ht of Array.from(Y.changedTouches))ht.identifier===K.id&&(K.id=-1,K.x=K.y=0,e0.style.transform=""),ht.identifier===ct.id&&(ct.id=-1)};s.addEventListener("touchstart",Y=>{if(_!=="play")return;const ht=Y.changedTouches[0];ct.id<0&&(ct.id=ht.identifier,ct.x=ht.clientX,ct.y=ht.clientY),Y.preventDefault()},{passive:!1}),window.addEventListener("touchmove",It,{passive:!1}),window.addEventListener("touchend",bt),window.addEventListener("touchcancel",bt),he("btn-crouch").addEventListener("click",()=>tt=!tt),he("btn-run").addEventListener("click",()=>{O=!O,he("btn-run").classList.toggle("on",O)}),he("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const N=[["exposure",Y=>(Y>=0?"+":"")+Y.toFixed(1)+" EV"],["bodycam",Y=>Math.round(Y*100)+"%"],["motion",Y=>Math.round(Y*100)+"%"],["sharpness",Y=>Math.round(Y*100)+"%"]];for(const[Y,ht]of N){const kt=he("s-"+Y),Kt=he("o-"+Y);kt.value=String(a.value[Y]),Kt.textContent=ht(Number(kt.value)),kt.addEventListener("input",()=>{a.set(Y,Number(kt.value)),Kt.textContent=ht(Number(kt.value))})}const X=he("s-quality"),st=()=>X.querySelectorAll("button").forEach(Y=>Y.classList.toggle("on",Y.dataset.q===a.value.quality));st(),X.querySelectorAll("button").forEach(Y=>Y.addEventListener("click",()=>{const ht=Y.dataset.q;a.set("quality",ht),c.setQuality(As[ht]),k(),v(),st(),ft(As[ht].label)}));const ut=he("s-time");ut.value=a.value.time,ut.addEventListener("change",()=>{a.set("time",ut.value),v()});const St=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[Y,ht]of St){const kt=he(Y);kt.checked=!!a.value[ht],kt.addEventListener("change",()=>a.set(ht,kt.checked))}a.on((Y,ht)=>{for(const[kt,Kt]of St)Kt===ht&&(he(kt).checked=!!Y[Kt]);ht==="sound"&&(A.setEnabled(Y.sound),Y.sound&&A.start())});const vt=he("photo-views");for(const Y of[...fc,...oa,...ri,...ci,...ai]){const ht=document.createElement("button");ht.innerHTML="<b>"+Y.id+"</b>"+Y.label,ht.title=Y.note+" ("+Y.photo+")",ht.addEventListener("click",()=>{Ht("play"),c0();const kt=Object.keys(Go).find(Kt=>Go[Kt].views.includes(Y));kt===t?G(Y):r0(kt,()=>G(Y))}),vt.appendChild(ht)}const Pt=he("t-compare");Pt.addEventListener("change",()=>he("compare").hidden=!Pt.checked);const qt=()=>{c.render(u,l,{time:performance.now()/1e3,dt:1/60});const Y=s.toDataURL("image/jpeg",.92),ht=document.createElement("a"),kt=new Date,Kt=Jt=>String(Jt).padStart(2,"0");ht.download="villacana-"+kt.getFullYear()+"-"+Kt(kt.getMonth()+1)+"-"+Kt(kt.getDate())+"T"+Kt(kt.getHours())+"-"+Kt(kt.getMinutes())+"-"+Kt(kt.getSeconds())+".jpg",ht.href=Y,ht.click(),ft("Still saved")};he("btn-save").addEventListener("click",qt),e.hud&&(jt=Yi({source:"afterlight",scene:u,camera:l,canvas:s,ignoreObject:p.dome,standing:()=>({position:[E.x,E.y,E.z],view:"first"}),links:()=>({openUrl:new URL(Ji(E,(C==null?void 0:C.id)??null),location.href).href,inspectUrl:new URL(zc(E,(C==null?void 0:C.id)??null),location.href).href}),resetInput:()=>{B.clear(),yt=!1,K.id=ct.id=-1,K.x=K.y=0},draw:()=>c.render(u,l,{time:performance.now()/1e3,dt:1/60}),onBusyChange:Y=>{Y&&document.pointerLockElement&&document.exitPointerLock()}}),jt.setEnabled(_==="play")),window.addEventListener("resize",k);const Gt=he("veil");let Dt=!1,Nt=0;const h0=Y=>new Promise(ht=>setTimeout(ht,Y)),Yt=async(Y,ht)=>{if(!Dt){Dt=!0,Nt=performance.now(),Gt.textContent=Y,Gt.classList.add("on");try{await h0(200),await ht()}finally{Dt=!1,Gt.classList.remove("on")}}},r0=(Y,ht,kt)=>Yt(S[Y]?"":"Opening "+Go[Y].name,async()=>{let Kt;try{const Jt=!S[Y];Kt=await T(Y),Jt&&A.add(Kt.emitters)}catch(Jt){console.warn("Could not open "+Y,Jt),kt==null||kt(),ft("Could not open "+Go[Y].name+". Check your connection");return}u.remove(q.group),u.add(Kt.group),q=Kt,t=Y,C=n(),i=!1,c.glareWorld=null,c.glareAmt=0,c.setAirBoxes(q.airs),x(),ht(),I(!0),E.apply(l,0,0),await h.compileAsync(u,l),h.shadowMap.needsUpdate=!0}),d0=(Y,ht)=>E.teleport(Y,ht,E.yaw*180/Math.PI,E.pitch*180/Math.PI),Vt=()=>{if(Dt)return;const Y=eh(t,E.x,E.z);if(Y){r0(Y.to,()=>d0(...Y.spot),()=>d0(...Y.back));return}const ht=oh(t,E.x,E.z,E.yaw);ht&&Yt("",()=>d0(...ht))};let a0=performance.now(),S0=0,_0=0,R0=0,T0=0,Ft="",Qt=0;const f0={camera:l,pipeline:c,scene:u,store:a,player:E,frames:0,fps:0,openPanel:G0,goHero:G,get world(){return q},get region(){return t},get moving(){return Dt},builds:()=>S};window.__pilot=f0;const n0=Y=>{const ht=Math.min(.1,(Y-a0)/1e3);if(a0=Y,Dt&&Gt.classList.contains("on")&&Y-Nt>200){requestAnimationFrame(n0);return}const kt=Y/1e3;F0.uTime.value=kt;const Kt=a.value;if(F0.uBounce.value+=((Kt.bounce?1:0)-F0.uBounce.value)*Math.min(1,ht*6),f.intensity=Kt.flashlight?14:0,Dt)E.speed=0;else if(_==="play"&&!F){const Jt=w0=>B.has(w0)?1:0;U.move.set(Jt("KeyD")-Jt("KeyA")+K.x,Jt("KeyW")+Jt("ArrowUp")-Jt("KeyS")-Jt("ArrowDown")-K.y),U.lookDX+=(Jt("ArrowRight")-Jt("ArrowLeft"))*ht*1.8,U.run=B.has("ShiftLeft")||B.has("ShiftRight")||O||Math.hypot(K.x,K.y)>.95,U.crouch=tt,E.update(ht,U,Kt.motion),Vt()}else _==="title"&&(U.lookDX=Math.sin(kt*.15)*6e-4,U.lookDY=0,U.move.set(0,0),E.update(ht,U,Kt.motion));if(U.lookDX=0,U.lookDY=0,E.apply(l,F?0:Kt.motion,kt),I(),p.follow(l),A.update(l.position.x,l.position.y,l.position.z,E.yaw,q.coverAt(E.x,E.z),kt),_==="play"&&e.hud){const Jt=Go[t].place??nh(E.x,E.z);Jt!==Ft&&(Ft=Jt,Qt=kt,he("place").textContent=Jt),he("place").style.opacity=kt-Qt<3.5?"1":"0"}q.motes.group.visible=Kt.shafts,q.motes.bind(g,c.height/(2*Math.tan(l.fov*Math.PI/360))),c.render(u,l,{time:kt,dt:ht}),S0++,T0++,R0+=ht,R0>1&&(_0=T0/R0,T0=0,R0=0),f0.frames=S0,f0.fps=Math.round(_0),requestAnimationFrame(n0)};E.onStep=Y=>A.step(q.surfaceAt(E.x,E.z),Y,U.crouch),requestAnimationFrame(n0)}ah().catch(e=>tc(String(e&&e.message?e.message:e)));export{L0 as M,ni as a,F5 as b,O5 as c,t1 as d,Er as e,D5 as f,C5 as g,je as h,Do as i,ph as l,l0 as m,la as p,zt as r,v0 as t,we as x};
