const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-B9EnUolJ.js","./materials-NfnKT7jL.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-BhcEukyK.js","./play-notes-store-D0VRBZCc.js","./geom-nXPzhRTs.js","./materials-B5_fvV9a.js","./slice-buildings-BZbm_kue.js","./main-pool-lawn-BbJ8GoUp.js","./silvia-paving-CVYpQ9lq.js","./catalog-KUMhbaox.js","./modulepreload-polyfill-B5Qt9EMX.js","./notes-tool-DKOI77sh.js","./notes-tool-9mmj261b.css","./site-links-BFOZq_-j.js","./index-Dfd5fMAL.js","./index-CCIxSPxe.js","./ground_plan_main_pool-zkG481KT.js","./dali_car_park_details-HwzJNl6m.js"])))=>i.map(i=>d[i]);
var Yi=Object.defineProperty;var Xi=(e,o,t)=>o in e?Yi(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var it=(e,o,t)=>Xi(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{M as Dc,N as ce,O as go,P as x1,Q as Or,s as Zi,R as In,I as Vs,S as Ki,T as gs,m as _s,U as pn,V as Zc,n as eo,W as $r,X as to,Y as i1,Z as Ji,$ as To,a0 as Ue,a1 as Gc,a2 as Ca,a3 as b1,a4 as lc,a5 as yn,a6 as Yr,a7 as Xr,a8 as Qi,a9 as Zr,aa as hc,ab as t2,ac as e2,ad as o2,ae as aa,af as fc,ag as We,ah as ca,ai as gn,q as n2,L as s2,_ as La}from"./play-notes-store-D0VRBZCc.js";import{C as Gt,V as ko,a as a0,D as a2,R as qc,H as ka,B as Vo,F as Me,O as c2,S as Rc,M as $t,b as _c,W as Kr,L as I1,c as Re,d as Xe,U as dc,e as r2,f as i2,N as l2,g as h2,P as f2,h as d2,i as u2,j as ee,I as Oo,k as p2,l as m2,m as v2,n as g2,o as ys,p as Jr,q as Qr,r as w2,s as x2,t as _o,G as lo,u as _1,v as Kc,w as Wc,x as Ks,Q as Un,y as Ln,z as b2,A as y2,E as Cc,J as Eo,K as es,T as ti,X as M2,Y as oa,Z as en,_ as ln,$ as S2,a0 as z2,a1 as T1,a2 as cs,a3 as ei,a4 as k2,a5 as Jc,a6 as P2,a7 as A2,a8 as I2,a9 as T2,aa as E2,ab as D2}from"./materials-NfnKT7jL.js";import{c as ro,d as Mn,a as wo,b as Pa,e as ds,p as G2,f as ja,g as Fn,l as Qc,h as na,m as q2}from"./notes-tool-DKOI77sh.js";import{a as R2}from"./asset-DmZE65Zp.js";import{m as _2,r as W2,b as tr,a as C2}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";function mo(e){let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length];o+=n[0]*s[1]-s[0]*n[1]}return o/2}function Ce(e,o,t){let n=!1;for(let s=0,a=t.length-1;s<t.length;a=s++){const c=t[s][0],l=t[s][1],f=t[a][0],d=t[a][1];l>o!=d>o&&e<(f-c)*(o-l)/(d-l)+c&&(n=!n)}return n}function Lc(e,o,t,n,s,a){const c=s-t,l=a-n,f=c*c+l*l;let d=f>0?((e-t)*c+(o-n)*l)/f:0;return d=Math.max(0,Math.min(1,d)),Math.hypot(e-(t+d*c),o-(n+d*l))}function No(e,o,t){let n=1/0;for(let s=0;s+1<t.length;s++)n=Math.min(n,Lc(e,o,t[s][0],t[s][1],t[s+1][0],t[s+1][1]));return n}function jc(e){let o=1/0,t=1/0,n=-1/0,s=-1/0;for(const a of e)o=Math.min(o,a[0]),t=Math.min(t,a[1]),n=Math.max(n,a[0]),s=Math.max(s,a[1]);return[o,t,n,s]}function ws(e){let o=0,t=0;for(const n of e)o+=n[0],t+=n[1];return[o/e.length,t/e.length]}function Jt(e,o){const t=Math.hypot(o[0],o[1]),n=o[0]/t,s=o[1]/t;return{ox:e[0],oz:e[1],ax:n,az:s,cx:-s,cz:n}}function kt(e,o,t){const n=o-e.ox,s=t-e.oz;return[n*e.ax+s*e.az,n*e.cx+s*e.cz]}function i0(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const Fe=(e,o,t)=>Math.max(o,Math.min(t,e)),o0=(e,o,t)=>e+(o-e)*t,wn=(e,o,t)=>{const n=Fe((t-e)/(o-e),0,1);return n*n*(3-2*n)},yo={axis:Dc.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},ie={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:ce.end,stoneFrom:ce.across[0]}},er={along:8*ie.ramp.pitch-ie.gate,across:2*ie.ramp.pitch-(ie.ramp.crossPhase+1.5*ie.ramp.pitch)},vt=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:or,apron:Fa,lane:Na}=yo,oi=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${or.along.map(vt)}));
  vec2 d = p - vec2(${or.origin.map(vt)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${vt(yo.crossing)};
  pitch = apron ? ${vt(Fa.pitch)} : ${vt(Na.pitch)};
  edge = (apron ? ${vt(Fa.edge)} : ${vt(Na.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${vt(yo.slot)} : ${vt(yo.crossing)}),
              w.y + (apron ? ${vt(Fa.crossPhase)} : ${vt(Na.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${vt(yo.slot)}) < ${vt(yo.slotHalfBand)}
      || abs(w.x-${vt(yo.crossing)}) < ${vt(yo.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:nr,ramp:L2,porch:sr}=ie,j2=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${vt(nr.phase)},0.);
  vec2 landing = (p + vec2(${vt(er.along)},${vt(er.across)}))
                  * (${vt(nr.pitch)}/${vt(L2.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${vt(sr.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${vt(sr.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,ni=`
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
`,rs=Jt(yo.axis.origin,yo.axis.along),Wo=(e,o)=>kt(rs,e,o),ae=(e,o)=>i0(rs,e,o),si=30,F2=Jt(ro.foot,[ro.toward[0]-ro.foot[0],ro.toward[1]-ro.foot[1]]),Fc=e=>i0(F2,si,-e),Aa=Wo(...Fc(0))[0],Us=[[2,.85],[6.4,.95],[yo.slot,.57],[yo.crossing,.57],[Aa,.6]];function Ws(e){for(let o=1;o<Us.length;o++){const[t,n]=Us[o-1],[s,a]=Us[o];if(e<=s)return n+(a-n)*Math.max(0,(e-t)/(s-t))}return .6}function N2(e,o){const[t,n]=Wo(e,o);return t>=2&&t<Aa&&Math.abs(n)<1.15?Ws(t):void 0}function B2(e,o){const[t,n]=Wo(e,o);return t>=2.2&&t<Aa+.35&&Math.abs(n)<(t<=11.45?.78:.69)}function uc(e,o){const[t,n]=Wo(e,o);return t<25.6&&Math.abs(n)<2.3}function V2(e,o){const[t,n]=Wo(e,o);return t>14&&t<25.7&&n>0&&n<2.25}function U2(e,o){const[t,n]=Wo(e,o);return n>0&&n<1.25&&(Math.abs(t-17.48)<.93&&n>.67||Math.abs(t-22.83)<.86&&n>.54)}function Xo(e){const o=e.map(t=>t.length);return()=>e.forEach((t,n)=>{t.length=o[n]})}const Nn={x:-170.47,z:63.99,turn:-45,soil:.6},ai=-.54,qo=e=>e+ai,so={x0:-125,x1:36,z0:-86,z1:103},H2={x0:-124,x1:-14,z0:-84,z1:52},O2={x0:-56,x1:36,z0:4,z1:104},[ra,y1]=go.wall.points,l1=Math.hypot(y1[0]-ra[0],y1[1]-ra[1]),zo=Jt(y1,[y1[0]-ra[0],y1[1]-ra[1]]);function _e(e,o){return i0(zo,e,-o)}function E1(e,o){const[t,n]=kt(zo,e,o);return[t,-n]}const Ba=x1.frame.origin,ar=x1.frame.toward,Yn=Jt(Ba,[ar[0]-Ba[0],ar[1]-Ba[1]]);function zn(e,o){return i0(Yn,e,o)}function $2(e,o){return kt(Yn,e,o)}const Ia=e=>{const o=Or.streets.find(t=>t.id===e);if(!o)throw new Error("Missing street in street_layout.json: "+e);return o.points},Hs=Or.mainParkingRing,ia=Ia("picasso"),D1=Ia("picasso-beach-lane"),Hn=Ia("picasso-access"),la=Ia("bolivia"),M1=D1[0],ha=D1[D1.length-1],Cs=Math.hypot(ha[0]-M1[0],ha[1]-M1[1]),Ls=Jt(M1,[ha[0]-M1[0],ha[1]-M1[1]]);function tn(e,o){return i0(Ls,e,-o)}function ci(e,o){const[t,n]=kt(Ls,e,o);return[t,-n]}const Os=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],fn=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],fa=go.island.centre,ri=go.island.radius,cr=Math.atan2(-Yn.cz,-Yn.cx),rr=Math.atan2(-zo.az,-zo.ax),[Va,ir]=go.centreRow.points,pc=Jt(Va,[ir[0]-Va[0],ir[1]-Va[1]]),Y2=Math.atan2(pc.az,pc.ax),[Ua,lr]=go.southRow.points,X2=Jt(Ua,[lr[0]-Ua[0],lr[1]-Ua[1]]),ii=[...[8,16,26,36,48,58,68].map((e,o)=>{const[t,n]=zn(e,.35);return{id:`west-n-${o}`,x:t,z:n,angle:cr,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((e,o)=>{const[t,n]=zn(e,.35);return{id:`west-s-${o}`,x:t,z:n,angle:cr,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((e,o)=>{const t=o%2===0,[n,s]=i0(pc,e,t?-2.4:2.4);return{id:`centre-${o}`,x:n,z:s,angle:Y2+(t?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:rr,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:rr,length:3.9,width:1.72,height:1.46,seed:.78}],G1=Mn.centreRowPalms.items.map(e=>e.at),Z2=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],K2=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],J2=wo.parterre.corners,mc=In.mouth.bollard;function l0(e,o){let t=Zi(e,o)+ai;const[n,s]=Wo(e,o);if(n>=122&&n<=130&&Math.abs(s)<=4){const a=Fe((128-n)/5,0,1);t=t+(-.27-t)*a*Fe((4-Math.abs(s))/1.5,0,1)}return t}function Q2(e,o){const[t,n]=Wo(e,o);return!!(t>=123&&t<=143&&Math.abs(n)<=5.5||e>=so.x0&&e<=so.x1&&o>=so.z0&&o<=so.z1&&(Ce(e,o,Hs)||Ce(e,o,Os)||Ce(e,o,fn)||No(e,o,Hn)<=5.5||No(e,o,ia)<=7.5||No(e,o,D1)<=6.5||No(e,o,la)<=6))}function tl(e,o){if(!Q2(e,o))return;let t=l0(e,o);const[n,s]=E1(e,o);if(n>=-.8&&n<=27){const l=n>=2&&n<=10.2?-2.4:0,f=n>=14?2.6:1.65;s>=l&&s<=f&&(t+=.12*Fe((27-n)/2.2,0,1))}const[a,c]=ci(e,o);if(a>=0&&a<=Cs&&c>=-2.95&&c<=-1.65&&(t+=.12),Ce(e,o,fn)){const[,l]=kt(X2,e,o);if(l>=1.95&&l<=3.25)t+=.28*Fe((l-1.95)/1.3,0,1);else if(l>3.25){const f=Fe((l-3.25)/2.4,0,1);t+=.28*(1-f)+.02*f}}return t}function el(e,o,t=.28){for(const n of ii){const s=e-n.x,a=o-n.z,c=Math.cos(n.angle),l=Math.sin(n.angle),f=s*c+a*l,d=-s*l+a*c;if(Math.abs(f)<n.length*.5+t&&Math.abs(d)<n.width*.5+t)return!0}return!1}function ol(e,o){if(e<so.x0||e>so.x1||o<so.z0||o>so.z1)return!1;let t=!1;const[n,s]=Wo(e,o);n>=122.3&&n<=141.5&&Math.abs(s)<(n<134?.68:1.55)&&(t=!0),!t&&No(e,o,Hn)<=.85&&(t=!0),!t&&(Ce(e,o,Hs)||Ce(e,o,Os))&&(t=!0),!t&&Ce(e,o,fn)&&(t=!0),!t&&(No(e,o,la)<=2.3||No(e,o,ia)<=2.75)&&(t=!0);const[a,c]=ci(e,o);if(!t&&a>=-1.5&&a<=Cs+2.5&&c>=-2.7&&c<=1.65&&(t=!0),!t)return!1;const[l,f]=E1(e,o);if(l>=-l1-.25&&l<=.35&&Math.abs(f)<.45)return!1;const[d,p]=$2(e,o);if(!(d>=74.7&&d<=78.3)&&d>=.5&&d<=105.5&&Math.abs(p-3.2)<.42||Math.hypot(e-fa[0],o-fa[1])<ri+.35)return!1;for(const[u,r]of G1)if(Math.hypot(e-u,o-r)<.85)return!1;if(Ce(e,o,Z2)||Ce(e,o,K2)||Ce(e,o,J2)||el(e,o))return!1;for(const[u,r]of[[-10.1,49.2],[-9.1,50.6]]){const h=e-u,i=o-r,w=h*zo.ax+i*zo.az,y=-h*zo.az+i*zo.ax;if(Math.abs(w)<.78+.28&&Math.abs(y)<.56+.28)return!1}return!(Math.hypot(e-mc[0],o-mc[1])<.48)}const S1=93.6,h1=S1-Pa.end,oe=-.27,f1=-Pa.across[0],os=Pa.risers.map(e=>S1-e),js=71.7,$s=123;function Gs(e,o){return o<f1?oe*os.filter(t=>e>t).length/os.length:oe*Fe((e-h1)/Pa.end,0,1)}function nl(e,o){const[t,n]=Wo(e,o);return t>=js&&t<=$s&&Math.abs(n)<=.95?Gs(t,n):t>=94.6&&t<=96.6&&n>=-2&&n<-.95?oe:tl(e,o)}function sl(e,o){const[t,n]=Wo(e,o);return t>=64&&t<=$s+.25&&Math.abs(n)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&n>-1.76&&n<0||ol(e,o)}function Ha(e,o){const[t,n]=ae(e,o);return{x:t,z:n}}const al=[[26,-.45,1.5],[29.7,-.45,1.5]],_n=Jt(Vs.center,Vs.forward),kn=(e,o)=>i0(_n,e,o),li=(e,o)=>kt(_n,e,o),{beds:cl,openings:rl,doorway:Oa,paving:vc}=Ki,gc=[...vc.sections,...al],Ys=gc.slice(1).flatMap(([e,o,t],n)=>{const[s,a,c]=gc[n];return s<e?[{a:s,b:e,l:a,r:o,t:c,s:t}]:[]});function hr(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,n]=li(e,o),s=.23;if(t<-7.6||t>gc.at(-1)[0]-s)return!1;if(t<.35)return Math.abs(n)<Vs.opening/2-s;const a=Ys.find(l=>t<=l.b),c=(t-a.a)/(a.b-a.a);return n>a.l+(a.r-a.l)*c+s&&n<a.t+(a.s-a.t)*c-s}const hi=rl.map(e=>{const[o,t]=e.facade,n=t[0]-o[0],s=t[1]-o[1],a=Jt(o,[n,s]);return{...e,frame:a,mid:Math.hypot(n,s)*e.at}}),He=Jt([...ie.origin],[...ie.along]),Le=ie.end,d1=[0,10,18,20.78,22.212226,23.61,29.5,Le],Io=e=>-.88552083*Math.max(0,(e-29.5)/(Le-29.5)),mn=(e,o=0)=>i0(He,e,o+Io(e)),$a=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(ie.gate-ie.ramp.end)/13.2];function we(e){const o=Math.max(1,d1.findIndex(t=>t>=e));return $a[o-1]+($a[o]-$a[o-1])*(e-d1[o-1])/(d1[o]-d1[o-1])}function Ta(e,o){const[t,n]=kt(He,e,o);return[t,n-Io(t)]}function il(e,o){const[t,n]=Ta(e,o);if(Math.abs(t-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(t>=-1e-7&&t<=Le&&Math.abs(n)<=1)return we(t)}function ll(e,o){const[t,n]=Ta(e,o);if(!(t<-.5||t>Le||Math.abs(n)>1.5))return Math.abs(t-22.212226)<.77&&n<-.74?!0:t>=-1e-7&&Math.abs(n)<(t>Le-.45?.61:.77)}const hl=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,n])=>[[e,t],[o,t],[o,n],[e,n]].map(([s,a])=>i0(He,s,a)));function fl(e,o){const[t,n]=kt(He,e,o);return t>11&&t<34.6&&n>-4.2&&n<5.4}const dl=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,n,s])=>{const[a,c]=mn(Number(o));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:a,z:c,yaw:Number(t),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),ul=[{s:11.45,c:-2.34,y:2.29,nx:-He.ax,nz:-He.az},{s:26.68,c:1.04,y:2.03,nx:-He.cx,nz:-He.cz}].map(({s:e,c:o,y:t,nx:n,nz:s})=>{const[a,c]=i0(He,e,o);return{x:a,y:t,z:c,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),u1={x0:-186,x1:-117,z0:10,z1:126},pl={x0:-250,x1:-100,z0:-20,z1:140},ml=36.4552,vl=-5.05,[gl,wl]=kn(-1.45,0),[xl,bl]=kn(12,.14),Nc=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...dl,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Ha(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Ha(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Ha(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:gl,z:wl,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:xl,z:bl,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function yl(e){if(!e)return null;const o=e.toUpperCase();return Nc.find(t=>t.id===o)??null}const jn={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},L1={grain:.019,halo:.032,fringe:0,distort:.103},fr={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Ml(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),n=s=>{const a=e.get(s);return a?Number(a):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in jn?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:n("w"),h:n("h"),debug:e.get("debug")}}const o1=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function j1(){const e=new a2(new Uint16Array(4),1,1,1);return e.format=qc,e.type=ka,e.needsUpdate=!0,e}const Vt={uTime:{value:0},uSunDir:{value:new a0(0,1,0)},uSunColor:{value:new Gt(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new Gt(.8,.6,.4)},uSkyZenith:{value:new Gt(.1,.2,.4)},uSkyMid:{value:new Gt(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new Gt(1,.5,.2)},uSkyGround:{value:new Gt(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:j1()},uProbeB:{value:j1()},uProbeC:{value:j1()},uProbeD:{value:j1()},uProbeOrigin:{value:new a0(0,0,0)},uProbeSize:{value:new a0(1,1,1)},uProbeOn:{value:0},uPcss:{value:new ko(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new ko(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new ko(0,0,-100,1))},uGroundBounce:{value:new Gt(.25,.14,.08)},uSkyWarm:{value:0}},Bc=new Vo;Bc.setAttribute("position",new Me([-1,-1,0,3,-1,0,-1,3,0],3));Bc.setAttribute("uv",new Me([0,0,2,0,0,2],2));const Sl="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",W1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,zl=new c2(-1,1,1,-1,0,1),fi=new Rc,Vc=new $t(Bc,void 0);Vc.frustumCulled=!1;fi.add(Vc);function sn(e,o,t={}){return new _c({vertexShader:Sl,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function an(e,o,t){Vc.material=o,e.setRenderTarget(t),e.render(fi,zl)}function vn(e,o,t={}){return new Kr(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:ka,format:qc,minFilter:I1,magFilter:I1,depthBuffer:!1,generateMipmaps:!1,...t})}const kl=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${W1}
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
}`,Pl=`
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
}`;class Al{constructor(o,t){it(this,"rt");it(this,"tmp");it(this,"gtao");it(this,"blur");it(this,"frame",0);this.rt=vn(o,t,{type:dc}),this.tmp=vn(o,t,{type:dc}),this.gtao=sn(kl,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Xe},uProj:{value:new Xe},uRes:{value:new Re(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=sn(Pl,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new Re(1/o,1/t)},uProjInv:{value:new Xe}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,n,s){const a=this.gtao.uniforms;a.tDepth.value=n,a.tG.value=s,a.uProjInv.value.copy(t.projectionMatrixInverse),a.uProj.value.copy(t.projectionMatrix),a.uFrame.value=this.frame++%16,an(o,this.gtao,this.tmp);const c=this.blur.uniforms;c.tAO.value=this.tmp.texture,c.tDepth.value=n,c.uProjInv.value.copy(t.projectionMatrixInverse),an(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const Il=`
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
}`,Tl=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class El{constructor(o,t){it(this,"down",[]);it(this,"up",[]);it(this,"downMat");it(this,"upMat");it(this,"levels",5);this.downMat=sn(Il,{tSrc:{value:null},uTexel:{value:new Re},uClamp:{value:40}}),this.upMat=sn(Tl,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new Re},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(vn(o/s,t/s)),this.up.push(vn(o/s,t/s))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,n,s){let a=t,c=n,l=s;for(let v=0;v<this.levels;v++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/c,1/l),an(o,this.downMat,this.down[v]),a=this.down[v].texture,c=this.down[v].width,l=this.down[v].height;let f=this.down[this.levels-1].texture,d=this.down[this.levels-1].width,p=this.down[this.levels-1].height;for(let v=this.levels-1;v>=0;v--)this.upMat.uniforms.tLow.value=f,this.upMat.uniforms.tHigh.value=this.down[v].texture,this.upMat.uniforms.uTexel.value.set(1/d,1/p),this.upMat.uniforms.uMix.value=v===this.levels-1?0:.85,an(o,this.upMat,this.up[v]),f=this.up[v].texture,d=this.up[v].width,p=this.up[v].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const Dl=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${W1}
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
}`,Gl=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${W1}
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
}`,ql=`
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
}`;class Rl{constructor(o,t){it(this,"merged");it(this,"ldr");it(this,"fxaa");it(this,"merge");it(this,"comp");this.merged=vn(o,t,{generateMipmaps:!0,minFilter:r2}),this.ldr=vn(o,t,{type:dc}),this.fxaa=sn(ql,{tSrc:{value:null},uRes:{value:new Re(o,t)}}),this.merge=sn(Dl,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new Re(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new ko(0,0,0,0)},uGRes:{value:new Re(o,t)}}),this.comp=sn(Gl,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new Re(o,t)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:L1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:L1.halo},uFringe:{value:L1.fringe},uDistort:{value:L1.distort},uAutoExp:{value:1},uSunUV:{value:new a0},uSunCol:{value:new Gt},uFlare:{value:1},uGlare:{value:new a0},uWarm:Vt.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,n,s){this.merge.uniforms.uHazeCol.value.set(o,t,n,s)}mergeInputs(o,t,n,s,a,c,l,f,d){const p=this.merge.uniforms;p.tDepth.value=l??null,f&&(p.uNear.value=f.near,p.uFar.value=f.far),d&&p.uShaftRes.value.copy(d),p.tColor.value=t,p.tG.value=n,p.tAO.value=s,p.tShaft.value=a,p.tSSR.value=c,p.uAO.value=s?1:0,p.uShaft.value=a?1:0,p.uSSR.value=c?1:0,an(o,this.merge,this.merged)}finish(o,t,n,s,a){const c=this.comp.uniforms;c.uSunUV.value.copy(a.sunUV),c.uSunCol.value.copy(a.sunCol),c.uFlare.value=a.flare,a.glare?c.uGlare.value.copy(a.glare):c.uGlare.value.set(0,0,0),c.tHdr.value=t,c.tBloom.value=n,c.tExp.value=s,c.tG.value=a.gbuf,c.uCourt.value=a.court,c.uEV.value=a.ev,c.uBodycam.value=a.bodycam,c.uSharp.value=a.sharp,c.uGrain.value=a.grain,c.uTime.value=a.time,c.uTone.value=a.tone,c.uAutoExp.value=a.auto?1:0,an(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,an(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const _l=`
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
}`;class Wl{constructor(){it(this,"a",vn(1,1));it(this,"b",vn(1,1));it(this,"mat");it(this,"first",1);this.mat=sn(_l,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new Re(1,1)}})}get texture(){return this.a.texture}render(o,t,n,s,a,c){const l=this.mat.uniforms;l.tColor.value=t,l.tG.value=c,l.tPrev.value=this.a.texture,l.uDt.value=Math.min(a,.1),l.uFirst.value=this.first,l.uSize.value.set(n,s),this.first=0,an(o,this.mat,this.b);const f=this.a;this.a=this.b,this.b=f}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const qe={segments:24,rectangles:8,mats:4,air:4};function Xs(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function Ss(e){return{value:Array.from({length:e},()=>new ko(0,0,0,0))}}function F1(e,o){const t=new Map;for(const n of e){if(!n.id||t.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);t.set(n.id,n)}return t}function Cl(e){const o=F1(e,"section"),t=new Map;let n=0,s=0,a=0;for(const y of o.values()){t.set(y.id,F1(y.lanes,y.id+" lane")),F1(y.rectangles,y.id+" rectangle"),F1(y.mats,y.id+" mat");for(const b of y.lanes){if(b.pts.length<2)throw Error(`Empty lane ${y.id}/${b.id}`);n+=b.pts.length-1}s+=y.rectangles.length,a+=y.mats.length}Xs("lane segments",n,qe.segments),Xs("rectangles",s,qe.rectangles),Xs("mats",a,qe.mats);const c=Ss(qe.segments),l=Ss(qe.segments),f=Ss(qe.rectangles),d=Ss(qe.rectangles),p=Ss(qe.rectangles),v=Ss(qe.mats),u={value:new ko(0,0,0,0)};let r=0,h=0,i=0;for(const y of o.values()){const b=t.get(y.id);for(const g of[...b.keys()].sort()){const z=b.get(g);let S=0;for(let M=1;M<z.pts.length;M++){const[m,x]=z.pts[M-1],[k,A]=z.pts[M],G=Math.hypot(k-m,A-x);if(!(G>0&&Number.isFinite(G)&&z.hw>0))throw Error(`Invalid segment ${y.id}/${g}/${M-1}`);c.value[r].set(m,x,k,A),l.value[r++].set(z.hw,z.front,S,z.kind),S+=G}}for(const g of y.rectangles)f.value[h].set(g.f.ox,g.f.oz,g.f.ax,g.f.az),d.value[h].set(g.a0,g.a1,g.c0,g.c1),p.value[h++].set(g.kind,g.y,0,0);for(const g of y.mats)v.value[i].set(g.x,g.z,g.along,g.angle),u.value.setComponent(i++,g.across)}function w(y,b,g){var S,M;const z=(M=(S=t.get(y))==null?void 0:S.get(b))==null?void 0:M.pts;if(!(z!=null&&z[g])||!z[g+1])throw Error(`Missing paving axis ${y}/${b}/${g}`);return{value:new ko(...z[g],...z[g+1])}}return{segment:w,uniforms:{uLaneA:c,uLaneB:l,uRectA:f,uRectB:d,uRectC:p,uMatA:v,uMatAcross:u}}}const Ll=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${qe.air}]; uniform vec4 uAirB[${qe.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${W1}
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
}`;class jl{constructor(o,t,n,s){it(this,"rt");it(this,"mat");it(this,"frame",0);it(this,"invVP",new Xe);Xs("shaft air boxes",s.length,qe.air),this.rt=vn(o,t);const a=Array.from({length:qe.air},()=>new ko),c=Array.from({length:qe.air},()=>new ko);s.forEach((l,f)=>{a[f].set(l.cx,l.cz,l.halfLen,l.halfWidth),c[f].set(l.ax,l.az,l.density,l.height)}),this.mat=sn(Ll,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Xe},uCam:{value:new a0},uSunDir:{value:new a0},uSunColor:{value:new Gt},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:c}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,a,c){const l=s.shadow.map;if(!l)return!1;const f=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),f.tDepth.value=n,f.tShadow.value=l.texture,f.uShadowMat.value.copy(s.shadow.matrix),f.uCam.value.copy(t.position),f.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),f.uSunColor.value.copy(a),f.uFrame.value=this.frame++%32,f.uTime.value=performance.now()/1e3,f.uNear.value=t.near,f.uFar.value=t.far,f.uGain.value=c,f.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,an(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Fl=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${W1}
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
}`;class Nl{constructor(o,t,n){it(this,"rt");it(this,"mat");it(this,"frame",0);this.rt=vn(o,t),this.mat=sn(Fl,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Xe},uProjInv:{value:new Xe},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,a){const c=this.mat.uniforms;c.tColor.value=n,c.tDepth.value=s,c.tG.value=a,c.uProj.value.copy(t.projectionMatrix),c.uProjInv.value.copy(t.projectionMatrixInverse),c.uFrame.value=this.frame++%16,an(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Bl=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Vl{constructor(o,t){it(this,"renderer");it(this,"sceneRT");it(this,"width",2);it(this,"height",2);it(this,"preset",jn.balanced);it(this,"caps");it(this,"ao",null);it(this,"shafts",null);it(this,"ssr",null);it(this,"bloom");it(this,"exposure",new Wl);it(this,"comp");it(this,"debugMat",sn(Bl,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));it(this,"airs",[]);it(this,"sun",null);it(this,"sunColor",new Gt(1,1,1));it(this,"shaftGain",1);it(this,"flare",1);it(this,"glareWorld",null);it(this,"glareAmt",0);it(this,"glareV",new a0);it(this,"hazeDensity",.03);it(this,"hazeScale",1.1);it(this,"preRender",[]);it(this,"debug",null);it(this,"fixedExposure",null);it(this,"viewEV",0);it(this,"sunUV",new a0);it(this,"sunTmp",new a0);it(this,"camera",null);it(this,"shaftResV",new Re(1,1));this.settings=t;const n=new i2({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=l2,n.outputColorSpace=h2,n.shadowMap.enabled=!0,n.shadowMap.type=f2,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),a=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=Vt.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,n,s=1){let a=o*n,c=t*n;const l=this.preset.maxPixels,f=Math.min(1,Math.sqrt(l/(a*c)))*s;a=Math.max(2,Math.round(a*f)),c=Math.max(2,Math.round(c*f)),!(a===this.width&&c===this.height&&this.sceneRT)&&(this.width=a,this.height=c,this.renderer.setPixelRatio(1),this.renderer.setSize(a,c,!1),this.build())}build(){var d,p,v,u;const o=this.width,t=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(d=this.sceneRT)==null||d.dispose();const a=new d2(o,t);a.type=u2,this.sceneRT=new Kr(o,t,{type:ka,format:qc,count:2,samples:s,minFilter:I1,magFilter:I1,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const c=r=>[Math.max(2,Math.round(o*r)),Math.max(2,Math.round(t*r))];if((p=this.ao)==null||p.dispose(),this.ao=null,n.gtao!=="off"){const[r,h]=c(n.gtao==="half"?.5:1);this.ao=new Al(r,h)}(v=this.shafts)==null||v.dispose();const[l,f]=c(n.rayScale);if(this.shafts=new jl(l,f,n.steps,this.airs),(u=this.ssr)==null||u.dispose(),this.ssr=null,n.ssr!=="off"){const[r,h]=c(n.ssr==="half"?.5:1);this.ssr=new Nl(r,h,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new El(o,t),this.comp?this.comp.resize(o,t):this.comp=new Rl(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,n){const s=this.renderer,a=this.settings();for(const u of this.preRender)u(s,o,t);this.camera=t,Vt.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const c=this.sceneRT.depthTexture,l=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let d=null;this.ao&&a.ao&&(this.ao.render(s,t,c,f),d=this.ao.rt.texture);let p=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(s,t,c,this.sun,this.sunColor,this.shaftGain)&&(p=this.shafts.rt.texture);let v=null;this.ssr&&a.reflections&&(this.ssr.render(s,t,l,c,f),v=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,l,f,d,p,v,c,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,n,a),s.setRenderTarget(null)}finishFrom(o,t,n){var l;const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const f=this.debugMat.uniforms;let d=o;f.uMode.value=0,this.debug==="ao"&&this.ao?(d=this.ao.rt.texture,f.uMode.value=0):this.debug==="shafts"&&this.shafts?(d=this.shafts.rt.texture,f.uMode.value=2,f.uScale.value=1):this.debug==="g"?(d=this.sceneRT.textures[1],f.uMode.value=2,f.uScale.value=1):this.debug==="depth"?(d=this.sceneRT.depthTexture,f.uMode.value=1):this.debug==="ssr"&&this.ssr?(d=this.ssr.rt.texture,f.uMode.value=2):this.debug==="bloom"?(d=this.bloom.output,f.uMode.value=2,f.uScale.value=1):this.debug==="hdr"&&(d=this.sceneRT.textures[0],f.uMode.value=2,f.uScale.value=.3),f.tSrc.value=d,an(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const f=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),d=f.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new a0(0,0,-1).applyQuaternion(this.camera.quaternion).dot(f)>0&&Math.abs(d.x)<.98&&Math.abs(d.y)<.98&&this.sunUV.set(d.x*.5+.5,d.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const f=this.glareWorld.clone().project(this.camera),d=this.glareWorld.clone().sub(this.camera.position),p=new a0(0,0,-1).applyQuaternion(this.camera.quaternion);d.dot(p)>0&&Math.abs(f.x)<.95&&Math.abs(f.y)<.95&&this.glareV.set(f.x*.5+.5,f.y*.5+.5,this.glareAmt)}const a=(l=this.camera)==null?void 0:l.position,c=a&&n.time==="midday"&&n.tone==="filmic"&&this.fixedExposure===null?1-ee.smoothstep(Math.hypot(a.x+151.8,a.z-58.4),3.1,7):0;this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{court:c,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:t.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const n=this.renderer,s=this.settings();for(const v of this.preRender)v(n,o,t);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const a=this.sceneRT.depthTexture,c=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let f=null;this.ao&&s.ao&&(this.ao.render(n,t,a,l),f=this.ao.rt.texture);let d=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,t,a,this.sun,this.sunColor,this.shaftGain)&&(d=this.shafts.rt.texture);let p=null;return this.ssr&&s.reflections&&(this.ssr.render(n,t,c,a,l),p=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,c,l,f,d,p,a,t,this.shaftRes()),this.comp.merged.texture}}const dn=Math.PI/180;function Ul(e,o,t){const s=e.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*s)%360,c=(357.528+.9856003*s)%360*dn,l=(a+1.915*Math.sin(c)+.02*Math.sin(2*c))*dn,f=(23.439-4e-7*s)*dn,d=Math.asin(Math.sin(f)*Math.sin(l)),p=Math.atan2(Math.cos(f)*Math.sin(l),Math.cos(l)),u=((280.46061837+360.98564736629*s)%360+t)*dn-p,r=o*dn,h=Math.sin(r)*Math.sin(d)+Math.cos(r)*Math.cos(d)*Math.cos(u),i=Math.asin(h),w=Math.atan2(Math.sin(u),Math.cos(u)*Math.sin(r)-Math.tan(d)*Math.cos(r))+Math.PI;return{elevation:i/dn,azimuth:(w/dn%360+360)%360}}function Hl(e){const o=e.elevation*dn,t=e.azimuth*dn;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function Ol(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*dn)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(c=>Math.exp(-c*t)),a=Math.max(...s);return[s[0]/a,s[1]/a,s[2]/a]}const $l={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Fs={el:NaN,az:NaN},Bn={el:NaN,az:NaN};function dr(e){const o=$l[e],t=Ul(new Date(o.when),ml,vl);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(Bn.el)&&Number.isFinite(Bn.az)&&(t.elevation=Bn.el,t.azimuth=Bn.az),Number.isFinite(Fs.el)&&(t.elevation=Fs.el),Number.isFinite(Fs.az)&&(t.azimuth=Fs.az);const n=Hl(t),s=new a0(n[0],n[1],n[2]).normalize(),a=Ol(e==="golden"?Math.min(t.elevation,Vt.uSkyWarm.value>0?5.5:8.5):t.elevation),c=new Gt(a[0],a[1],a[2]);return Vt.uSunDir.value.copy(s),Vt.uSunColor.value.copy(c),Vt.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),Vt.uSkyHorizon.value.setRGB(...o.horizon),Vt.uSkyMid.value.setRGB(...o.mid),Vt.uSkyZenith.value.setRGB(...o.zenith),Vt.uSkyGlow.value.setRGB(...o.glow),Vt.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:s,colour:c}}const Yl=`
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
}`,Xl=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,ur=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Yl}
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
}`;function pr(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const n=e?ur:ur.replace("layout(location = 1) out highp vec4 gNormal;","");return new _c({vertexShader:Xl,fragmentShader:n,defines:t,uniforms:{uSunDir:Vt.uSunDir,uSunColor:Vt.uSunColor,uSkyHorizon:Vt.uSkyHorizon,uSkyMid:Vt.uSkyMid,uSkyGain:e?Vt.uSkyGain:{value:1},uExpTex:Vt.uExpTex,uSkyZenith:Vt.uSkyZenith,uSkyGlow:Vt.uSkyGlow,uSkyGround:Vt.uSkyGround,uSkyWarm:Vt.uSkyWarm,uDisc:{value:60}},side:g2,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Zl{constructor(o){it(this,"dome");it(this,"cubeRT");it(this,"cubeCam");it(this,"capScene",new Rc);it(this,"pmrem");it(this,"envRT",null);this.renderer=o;const t=new Oo(1,3);this.dome=new $t(t,pr(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new $t(t,pr(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new p2(128,{type:ka,generateMipmaps:!1}),this.cubeCam=new m2(.1,10,this.cubeRT),this.pmrem=new v2(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class qt{constructor(){it(this,"pos",[]);it(this,"nor",[]);it(this,"uv",[]);it(this,"idx",[]);it(this,"seeds",[]);it(this,"seed",0);it(this,"extra",{});it(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,n,s,a){const c=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const l of Object.keys(this.extra)){const f=this.extraSize[l],d=a&&a[l]?a[l]:new Array(f).fill(0);for(let p=0;p<f;p++)this.extra[l].push(d[p])}return c}tri(o,t,n){this.idx.push(o,t,n)}quad(o,t,n,s,a=0,c=0,l){const f=Js(o,t,s),d=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),p=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),v=this.vertex(o,f,a,c,l),u=this.vertex(t,f,a+d,c,l),r=this.vertex(n,f,a+d,c+p,l),h=this.vertex(s,f,a,c+p,l);this.tri(v,u,r),this.tri(v,r,h)}quadUV(o,t,n,s,a,c,l,f){const d=Js(o,t,s),p=this.vertex(o,d,a[0],a[1]),v=this.vertex(t,d,c[0],c[1]),u=this.vertex(n,d,l[0],l[1]),r=this.vertex(s,d,f[0],f[1]);this.tri(p,v,u),this.tri(p,u,r)}box(o,t,n,s,a,c){this.quad([o,t,c],[s,t,c],[s,a,c],[o,a,c],o,t),this.quad([s,t,n],[o,t,n],[o,a,n],[s,a,n],-s,t),this.quad([s,t,c],[s,t,n],[s,a,n],[s,a,c],c,t),this.quad([o,t,n],[o,t,c],[o,a,c],[o,a,n],-n,t),this.quad([o,a,c],[s,a,c],[s,a,n],[o,a,n],o,-c),this.quad([o,t,n],[s,t,n],[s,t,c],[o,t,c],o,n)}obox(o,t,n,s,a,c,l,f){const d=-s,p=n,v=a/2,u=c/2,r=(g,z)=>[o+n*g+d*z,t+s*g+p*z],h=r(-v,-u),i=r(v,-u),w=r(v,u),y=r(-v,u),b=(g,z)=>this.quad([g[0],l,g[1]],[z[0],l,z[1]],[z[0],f,z[1]],[g[0],f,g[1]],0,l);b(i,h),b(w,i),b(y,w),b(h,y),this.quad([h[0],f,h[1]],[y[0],f,y[1]],[w[0],f,w[1]],[i[0],f,i[1]],0,0)}horizontal(o,t,n=!0,s,a=[]){const c=[...o];for(const u of a)c.push(...u);const l=o.map(u=>new Re(u[0],u[1])),f=a.map(u=>u.map(r=>new Re(r[0],r[1]))),d=ys.triangulateShape(l,f),p=n?[0,1,0]:[0,-1,0],v=this.vertexCount;for(const u of c){const r=s?s(u[0],u[1]):[u[0],u[1]];this.vertex([u[0],t,u[1]],p,r[0],r[1])}for(const u of d){const r=c[u[0]],h=c[u[1]],i=c[u[2]];(h[0]-r[0])*(i[1]-r[1])-(h[1]-r[1])*(i[0]-r[0])<0===n?this.tri(v+u[0],v+u[1],v+u[2]):this.tri(v+u[0],v+u[2],v+u[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+t)}build(){const o=new Vo;o.setAttribute("position",new Me(this.pos,3)),o.setAttribute("normal",new Me(this.nor,3)),o.setAttribute("uv",new Me(this.uv,2)),o.setAttribute("aSeed",new Me(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new Me(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new Jr(this.idx,1):new Qr(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function Js(e,o,t){const n=o[0]-e[0],s=o[1]-e[1],a=o[2]-e[2],c=t[0]-e[0],l=t[1]-e[1],f=t[2]-e[2];let d=s*f-a*l,p=a*c-n*f,v=n*l-s*c;const u=Math.hypot(d,p,v)||1;return d/=u,p/=u,v/=u,[d,p,v]}const Kl=`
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
`,Jl=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,Ql=`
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
    vec2 footPos = vec2(${ro.foot.join(",")});
    vec2 climb = normalize(vec2(${ro.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${ro.foot.join(",")});
      vec2 up = normalize(vec2(${ro.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${gs.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${gs.axis.along.join(",")}));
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
`;function At(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new w2({...o,clearcoat:1}):new x2(o);return t.shadowSide=_o,t.onBeforeCompile=n=>{if(n.uniforms.uTime=Vt.uTime,n.uniforms.uWind=Vt.uWind,n.uniforms.uSunDir=Vt.uSunDir,n.uniforms.uSunColor=Vt.uSunColor,n.uniforms.uBounce=Vt.uBounce,n.uniforms.uProbeOn=Vt.uProbeOn,n.uniforms.uProbeA=Vt.uProbeA,n.uniforms.uProbeB=Vt.uProbeB,n.uniforms.uProbeC=Vt.uProbeC,n.uniforms.uProbeD=Vt.uProbeD,n.uniforms.uProbeOrigin=Vt.uProbeOrigin,n.uniforms.uProbeSize=Vt.uProbeSize,n.uniforms.uPcss=Vt.uPcss,n.uniforms.uFlash=Vt.uFlash,n.uniforms.uCoverA=Vt.uCoverA,n.uniforms.uCoverB=Vt.uCoverB,n.uniforms.uGroundBounce=Vt.uGroundBounce,n.uniforms.uSkyWarm=Vt.uSkyWarm,e.uniforms)for(const d of Object.keys(e.uniforms))n.uniforms[d]=e.uniforms[d];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${Jl}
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
${Kl}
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
      #endif`);const c=e.key==="stucco"||e.key==="stuccoWarm"?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",f=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+Ql;s=s.replace("#include <lights_fragment_maps>",c?`#define ${c}
`+f:f),s=s.replace("#include <opaque_fragment>",`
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=s},t.customProgramCacheKey=()=>e.key,t}function gt(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Zn(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function I(e,o,t){return o+(t-o)*e()}function jt(e,o,t){const[n,s]=ae(e,o);return new a0(n,t,s)}const me=e=>[e.x,e.y,e.z];function G0(e,o,t,n,s=n,a=6){const c=t.clone().sub(o).normalize(),l=c.clone().cross(Math.abs(c.y)>.9?new a0(1,0,0):new a0(0,1,0)).normalize(),f=c.clone().cross(l),d=p=>l.clone().multiplyScalar(Math.cos(p*2*Math.PI/a)).addScaledVector(f,Math.sin(p*2*Math.PI/a));for(let p=0;p<a;p++){const v=d(p),u=d(p+1);if(a>=6&&n>=.01)for(const[r,h,i]of[[o,n,-1],[t,s,1]]){const w=me(c.clone().multiplyScalar(i)),y=e.vertex(me(r),w,0,0),b=g=>e.vertex(me(r.clone().addScaledVector(g,h)),w,g.dot(l)*h,g.dot(f)*h);e.tri(y,b(i>0?v:u),b(i>0?u:v))}e.quad(me(o.clone().addScaledVector(v,n)),me(o.clone().addScaledVector(u,n)),me(t.clone().addScaledVector(u,s)),me(t.clone().addScaledVector(v,s)))}}const En=(e,o,t)=>new a0(o*Math.cos(e),t,o*Math.sin(e));function Ea(e,o,t,n){function s(f,d,p){t(f,d,.005,.0015,3);const v=e()*.5;for(let u=0;u<11;u++){const r=u*2.4+d.x*.9,h=u%2===0||o>=.75,i=.06+e()*.085,w=.023+e()*.025,y=.035+e()*.086,b=.045+e()*.075,g=v+.18*e();h&&n(f.clone().lerp(d,u/10),r,i,w,y,b,g)}if(p&&e()<.34)for(let u=0;u<6;u++)n(d,u*1.047,.044,.03,.055+e()*.029,.025,p)}function a(f,d,p,v,u=0){for(let r=0;r<8;r++){const h=r*2.4+d,i=f.clone().add(En(h,v*.58,p*(.34+e()*.31)));t(f,i,.017,.006,5);for(let w=0;w<5;w++){const y=h+w*.91-1.82,b=i.clone().add(En(y,v*(.34+e()*.45),p*(.08+e()*.35)));s(i,b,u)}}}function c(f,d,p,v){t(f,d,.026,.017),t(d,p,.018,.009);for(let u=0;u<8;u++){const r=p.clone().lerp(d,e()**2),h=r.clone().add(En(2.4*u,.19+e()*.24,e()*.45-.12));t(r,h,.009,.004,4);for(let i=0;i<4;i++)s(h,h.clone().add(En(i*1.57,.12+e()*.15,e()*.43-.22)),v)}}function l(f,d,p){t(f,d,.133,.085,9);for(const v of p)t(d,v,.078,.051,9);for(let v=0;v<13;v++){const u=p[v%p.length],r=u.clone().add(En(v*2.4,.23+e()*.23,.04+e()*.2)),h=r.clone().add(En(v*2.4+.38,.39+e()*.64,.11+e()*.84));t(u,r,.042,.03),t(r,h,.03,.013);for(let i=0;i<12;i++){const w=h.clone().add(En(i*2.4,.52,e()*.83-.31));t(h,w,.014,.004,4);for(let y=0;y<6;y++)s(w,w.clone().add(En(y,.28,e()*.55-.26)),0)}}}return{climber:c,shrub:a,tree:l}}const mr=new a0(0,1,0),N1=(e,o,t)=>new a0(o*Math.cos(e),t,o*Math.sin(e));function t5(e,o){const t=new lo;t.name="W1-planting";let n=gt(3090);const s=new qt,a=new qt,c=new qt;function l(w,y,b,g,z,S,M,m=2){const x=N1(y+Math.PI/2,1,0),k=N1(y,b,z);s.seed=M;const A=x.clone().multiplyScalar(8e-4);let G=[w.clone().sub(A),w,w.clone().add(A)];for(let q=1;q<=m;q++){const P=q/m,T=w.clone().addScaledVector(k,P).addScaledVector(mr,-S*P*P),E=g*(.035+.965*Math.sin(P*Math.PI)**.64),R=T.clone().addScaledVector(mr,-.24*E),W=[R.clone().addScaledVector(x,-E),T,R.clone().addScaledVector(x,E)];for(let D=0;D<2;D++)s.quadUV(me(G[D]),me(W[D]),me(W[D+1]),me(G[D+1]),[D/2,(q-1)/m],[D/2,P],[(D+1)/2,P],[(D+1)/2,(q-1)/m]);G=W}}const{climber:f,shrub:d,tree:p}=Ea(()=>n(),o,(w,y,b,g,z)=>{if(G0(a,w,y,Math.max(b,.007),Math.max(g,.0035),z),z===5&&w.y<.69)for(let S=1;S<=6;S++)l(w.clone().lerp(y,S/7),S*2.4+y.z,.118,.052,.095,.064,.29)},(w,y,b,g,z,S,M)=>{const m=M>.7?.93:w.y>1.55?1.57:1.17;l(w,y,b*m,g*m,z,S*m,M)});for(let w=11.82;w<25.6;w+=.245+n()*.1)d(jt(w,-1.31,.678),w,.59+.19*n(),.22);n=gt(4094428816);for(const[w,y,b]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const g=jt(w,-1.76,.67);for(let z=-2;z<=2;z++){const S=g.clone().lerp(jt(w+z*.38,-1.68,.69+y),.62),M=jt(w+z*.43,-1.73+n()*.14,.67+y+n()*.37);f(g,S,M,b)}}n=gt(3092);for(let w=-3;w<=3;w++)f(jt(28.25,-1.76,.68),jt(28.25+w*.18,-1.8,1.46),jt(28.25+w*.41,-1.69,1.87+.17*n()),.91);n=gt(3685289768);for(const w of[19.13,23.93,24.33]){const y=jt(w,-1.4,1.43+n()*.35);G0(a,jt(w+.09,-1.39,.67),y,.038,.023);for(let b=0;b<23;b++)l(y,b*2.4,.3+n()*.25,.078,.26+n()*.48,.14+b*.04,.735,8)}n=gt(687629809);const v=jt(7.5,-2.03,2.36);G0(c,jt(7.26,-1.85,1.37),v,.165,.121,9);for(let w=0;w<17;w++){const y=w*2.4,b=v.clone().add(N1(y,.48,.71-w*.056));G0(a,v,b,.026,.015);for(let g=-8;g<=8;g++)l(b,y+g*.123,.69-.003*g*g,.047,.75-w*.044,.25+n()*.31,.33+n()*.29,4)}n=gt(2770714907);for(let w=6.57;w<8.82;w+=.31)d(jt(w,-1.3,1.38),w,.19,.24,.81);n=gt(724199201);const u=jt(11.84,-1.65,1.31);G0(c,jt(11.82,-1.54,.684),u,.14,.109,9);for(let w=0;w<19;w++){const y=w*2.4,b=.63+.15*n(),g=.95-.032*w;let z=u;for(let S=1;S<=20;S++){const M=S/20,m=u.clone().add(N1(y,b*M,g*M-.38*M*M));if(G0(a,z,m,.009,.007,3),S>=3)for(const x of[-1,1])l(m,y+x*1.12,.176*Math.sin(M*2.99),.011,.088,.045,.24);z=m}}n=gt(1164211280);for(const w of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])d(jt(w,-1.53,.68),w,(w<14?1.51:.91)+.39*n(),.35,w<13?.81:.91);n=gt(3090);for(const w of[12.03,12.57,13.07,13.62,14.07])d(jt(w,-1.43,.68),w,1.39+n()*.38,.29);n=gt(1925033327);const r=jt(13.43,2.26,2.57);p(jt(13.75,2.33,0),r,[jt(13.04,2.37,3.15),jt(13.79,2.13,2.96),jt(13.39,1.76,3.34)]);const h=At({key:"W1-garden",translucency:!0,surface:`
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
}`});h.side=_o;const i=new $t(s.build(),h);i.name="W1-garden",i.castShadow=i.receiveShadow=!0,t.add(i);for(const[w,y,b]of[["W1-bark",a,e.bark],["W1-palmBark",c,e.palmBark]]){const g=new $t(y.build(),b);g.name=w,g.castShadow=g.receiveShadow=!0,t.add(g)}return t.userData.dispose=()=>{t.removeFromParent();for(const w of t.children)w instanceof $t&&w.geometry.dispose();h.dispose()},t}const da=Jt(ae(0,0),[22.77,45.73]),is=(e,o=0)=>i0(da,e,-o);function Wn(e,o){const[t,n]=kt(da,e,o);return[t,-n]}const Cn=e=>.85-.04*Fe((e-2)/42,0,1),Tn=[1.35,2.8],Qs=Tn[0]-.38,ua=e=>{const o=Fe((1.56-e)/.56,0,1);return Tn[0]-(Tn[0]-Qs)*o*o},di=(e,o)=>we(e)-.39*Fe((o-1)/4.3,0,1);function e5(e,o){const[t,n]=Wn(e,o);if(!(t<-2||t>53||n<-2.4||n>10.5)){if(t>44){const[s,a]=Ta(e,o);if(s>=ua(a)&&s<=Tn[1]&&a>=1&&a<=5.3)return di(s,a);if(s<=0&&Math.abs(a)<=1)return Cn(t)}if(n<=1.85||Wo(e,o)[0]<=2&&t<2)return Cn(t)}}function o5(e,o){const[t,n]=Wn(e,o);if(t<-1.45||t>53||n<-1.83||n>10.5)return!1;if(t<47.75&&n<1.72)return!0;if(t<2){const[c,l]=Wo(e,o);return c<2.35&&Math.abs(l)<.77}if(t<44)return!1;const[s,a]=Ta(e,o);return s<=.05&&Math.abs(a)<.76||s>ua(a)+.2&&s<Tn[1]-.2&&a>.65&&a<5.05}const Sn=.5,Kn=6.19;function n5(e,o){const t=[],n=([E,R],W)=>[E,W,R],s=(E,R,W)=>n(i0(e,E,R),W),a=(E,R,W)=>n(i0(o,E,R),W),c=pn.steps.width/2,l=pn.steps.risers[0],f=pn.steps.end,d=_s.planter.ring,p=d.reduce((E,R,W)=>R[1]>d[E][1]?W:E,0),v=d.slice(p+1).map(E=>n(E,0)),u=v[0],r=v[v.length-1],h=s(l,-c,0),i=s(f,-c,Sn),w=s(Kn,-c,Sn),y=s(Kn,c,Sn),b=a(ce.end,ce.across[1],Sn),g=a(ce.end,1.05,Sn),z=[-139.4,Sn,99.8],S=[-141.1,0,99.8],M=s(Kn+1.6,-c,0),m=(E,R,W,D)=>t.push([E,R,W],[E,W,D]);m(h,i,z,r);for(let E=1;E<v.length;E++)t.push([v[E],z,v[E-1]]);t.push([u,z,g]),m(i,w,S,z),t.push([w,M,S],[S,g,z]);const x=n(mn(Le,-1),we(Le)),k=34.18,A=n(mn(k,-1),we(k)),G=n(mn(k,-1.45),0);t.push([S,x,g],[S,G,x],[x,G,A]),m(u,g,b,a(.62,ce.across[1],0));const q=s(f,c,Sn),P=s(Kn,1.6,0);m(i,q,y,w),m(w,y,s(Kn+1.6,c,0),M),m(q,y,P,s(l,c,0)),t.push([y,P,s(Kn+1.6,c,0)]);const T=t.map(([E,R,W])=>{const D=R[0]-E[0],_=R[2]-E[2],L=W[0]-E[0],C=W[2]-E[2],B=D*C-_*L,H=R[1]-E[1],N=W[1]-E[1],V=(_*N-H*C)/B,U=(H*L-D*N)/B,J=Math.hypot(V,1,U),c0=[V/J,1/J,U/J];return{a:E,b:R,c:W,dx:D,dz:_,ex:L,ez:C,det:B,normal:c0}});return{height(E,R){if(!(E<-146||E>-135||R<87||R>102))for(const{a:W,b:D,c:_,dx:L,dz:C,ex:B,ez:H,det:N}of T){const V=((E-W[0])*H-(R-W[2])*B)/N,U=((R-W[2])*L-(E-W[0])*C)/N;if(V>=-1e-8&&U>=-1e-8&&V+U<=1+1e-8)return(1-V-U)*W[1]+V*D[1]+U*_[1]}},draw(E){for(const{a:R,b:W,c:D,det:_,normal:L}of T){const C=B=>E.vertex(B,L,B[0],B[2]);E.tri(C(R),C(_<0?W:D),C(_<0?D:W))}}}}const z1=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],s5=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],a5=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],c5=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Uc=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],r5=s5;function vr(e){const[o,t,n,s]=jc(e);return(a,c,l=0)=>{if(a<o-l||a>n+l||c<t-l||c>s+l)return!1;if(Ce(a,c,e))return!0;if(l>0){for(let f=0,d=e.length-1;f<e.length;d=f++)if(Lc(a,c,...e[d],...e[f])<l)return!0}return!1}}function ui(e){const o=e.water,t=ys.area(o.map(([s,a])=>new Re(s,a)));if(!Number.isFinite(t)||!t||o.some(([s,a],c)=>{const[l,f]=o[(c+1)%o.length],[d,p]=o[(c+2)%o.length];return l===s&&f===a||d===s&&p===a}))throw Error("Invalid water outline: "+e.id);const n=t<0?[...o].reverse():o;return{...e,water:n,wet:vr(n),apron:vr(e.deck)}}const us=ui({id:"north",centre:[-176.66,20.09],water:r5,deck:a5,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Da=ui({id:"middle",centre:[-128.57,91.95],water:c5,deck:Uc,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),i5=us.wet,l5=Da.wet;function wc(e,o){return us.apron(e,o)||Da.apron(e,o)}function pi(e){function o(n,s){e.beginPath();for(const[a,c]of n)e.lineTo(a,c);e.closePath(),e.fillStyle=s,e.fill()}function t(n,s){e.strokeStyle=s,e.lineWidth=n,e.stroke()}return{draw:o,edge:t}}function h5(e,{deck:o,water:t}){e.save();const{draw:n,edge:s}=pi(e);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(t,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let a=0;a<8;a++)s(.72+a*.03,"#00000e");e.restore()}let Ya;const mi=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function vi(){if(Ya)return Ya;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:n,edge:s}=pi(o);for(const[c,l,f,d]of[[0,-189,8,us],[1024,-141,80,Da]]){if(o.save(),o.beginPath(),o.rect(c,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,c-l*t,-f*t),o.lineJoin="round",!c){const p=Zc.surfaces.find(v=>v.id==="north-pool-lawn");n(p.outline,"#004000");for(const v of Zc.surfaces)if(v.finish==="crazy-paving"&&v.id!=="north-pool-patio-front-paving"){v.outline&&n(v.outline,"#400000");for(const u of v.lines??[]){o.beginPath();for(const[r,h]of u)o.lineTo(r,h);s(v.width,"#400000")}}}h5(o,d),o.restore()}const a=new _1(e);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=I1,Ya=a,a}const[Xa,gr]=eo.gateway.points,p1=Jt(eo.lane.from,[eo.lane.to[0]-eo.lane.from[0],eo.lane.to[1]-eo.lane.from[1]]),k1=Jt(Xa,[gr[0]-Xa[0],gr[1]-Xa[1]]),gi=-kt(k1,p1.ox,p1.oz)[1]/(k1.cx*p1.ax+k1.cz*p1.az),Ve=Jt(i0(p1,gi,0),[k1.cx,k1.cz]),Ot=Jt(ro.foot,[ro.toward[0]-ro.foot[0],ro.toward[1]-ro.foot[1]]),Qt=.6,co=ro.end,po=ro.risers,{foot:Za,toward:wr}=pn.steps,C1=Jt(Za,[wr[0]-Za[0],wr[1]-Za[1]]),Be=Jt(gs.axis.origin,gs.axis.along),pa={id:"elena-south",name:"Calle Elena (south)",pts:$r.find(e=>e.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},Ro=Jt(ce.foot,[ce.toward[0]-ce.foot[0],ce.toward[1]-ce.foot[1]]),wi=n5(C1,Ro),Hc=15.8,Zs=[-154.45,99.4],ma=i0(Ro,Hc,0),Ee=Jt(Zs,[ma[0]-Zs[0],ma[1]-Zs[1]]),Mo=Math.hypot(ma[0]-Zs[0],ma[1]-Zs[1]),xi={id:"eva-west",name:"Calle Eva",pts:[pa.pts[pa.pts.length-1],ce.foot,i0(Ro,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},bi={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],Zs],hw:.85,front:2.3,walk:[0,99],kind:2},Fo=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[eo.lane.from,eo.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},pa,bi,xi],zt=Jt(to.frame.origin,to.frame.along),Do=to.frame.length,Lt=to.frame.halfWidth,Mt=to.level.rise,Pn=Mt+2.65,on=.087,q1=.94,xs=.94,t1=to.doors.map(e=>{const o=Math.max(e.along,to.level.rampLength+xs+.26+e.width/2),t=e.width/2+.26+xs/2;return{...e,along:o,bays:[o-t,o+t]}});function xc(e,o,t=0){return Math.abs(o)<=Lt+q1-t&&t1.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-e)<xs/2-t))}const B1=i1.points.map(([e,o])=>kt(zt,e,o)),De={a0:Do,a1:(B1[0][0]+B1[1][0])/2,hw:Math.abs(B1[0][1]-B1[1][1])/2},f5={a0:-1.6},$e={a0:De.a1,a1:De.a1+5,hw:1.7,path:.95},je=Jt([-170.75,68.45],[.3,.954]),jo=1.15,So=7.4,ge=1.45,$o=Qt+2.85,bc=[-176.66,20.09],yc=[-128.57,91.95],d5=-.16,Zt={x0:-185,x1:-168.3,z0:10.6,z1:29.4},uo=[{id:"walk-apron",f:zt,a0:f5.a0,a1:.02,c0:-Lt,c1:Lt,kind:1,y:0},{id:"walkway",f:zt,a0:0,a1:Do,c0:-Lt,c1:Lt,kind:2,y:Mt},{id:"walk-court",f:zt,a0:De.a0,a1:De.a1,c0:-De.hw,c1:De.hw,kind:2,y:Mt},{id:"miguel",f:je,a0:0,a1:So,c0:-ge,c1:ge,kind:2,y:Qt},{id:"junction",f:Jt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:zt,a0:$e.a0,a1:$e.a1-.5,c0:-.95,c1:$e.path,kind:1,y:Mt},{id:"miguel-return",f:Ee,a0:-.25,a1:Mo,c0:-1.27,c1:1.27,kind:2,y:Qt}];function u5(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:n,risers:s}=to.level;return o>t[0]?Math.min(1,e/n)*Mt:Mt*s.filter(a=>e>=a).length/s.length}function p5(e,o){return e<0?0:e>=ce.end?.5+(Qt-.5)*Math.min(1,(e-ce.end)/(Hc-ce.end)):o>=ce.across[0]&&o<=ce.across[1]?.5*ce.risers.filter(t=>e>=t).length/ce.risers.length:.5*e/ce.end}function yi(e,o){const t=nl(e,o);if(t!==void 0)return t;const n=N2(e,o);if(n!==void 0)return n;const s=il(e,o);if(s!==void 0)return s;const a=e5(e,o);if(a!==void 0)return a;const[c,l]=kt(zt,e,o);if(c>=0&&c<=Do&&Math.abs(l)<=Lt)return u5(c,l);if(xc(c,l))return Mt+on;if(c>Do&&c<=De.a1&&Math.abs(l)<=De.hw||c>De.a1&&c<=$e.a1+.3&&Math.abs(l)<=$e.hw+.3)return Mt;const[f,d]=kt(C1,e,o);if(f>=0&&f<=pn.steps.end&&Math.abs(d)<=pn.steps.width/2)return Sn*pn.steps.risers.filter(g=>f>=g).length/pn.steps.count;const p=wi.height(e,o);if(p!==void 0)return p;const[v,u]=kt(Ot,e,o);if(v>0&&Math.abs(u)<2.2)return v>=co?Qt:u>=ro.across[0]?Qt*po.filter(g=>v>=g).length/po.length:Qt*v/co;const[r,h]=kt(Ro,e,o);if(r>=0&&r<Hc+1.1&&Math.abs(h)<1.1)return p5(r,h);const[i,w]=kt(Ee,e,o);if(i>-.5&&i<=Mo&&Math.abs(w)<1.4)return Qt;const[y,b]=kt(je,e,o);return y>-1&&y<So+1&&Math.abs(b)<2||On(bi,e,o).d<2?Qt:0}function On(e,o,t){let n={d:1/0,s:0,side:0},s=0;for(let a=0;a+1<e.pts.length;a++){const c=e.pts[a],l=e.pts[a+1],f=l[0]-c[0],d=l[1]-c[1],p=Math.hypot(f,d);let v=((o-c[0])*f+(t-c[1])*d)/(p*p);v=Math.max(0,Math.min(1,v));const u=c[0]+f*v,r=c[1]+d*v,h=Math.hypot(o-u,t-r);h<n.d&&(n={d:h,s:s+v*p,side:Math.sign(f*(t-c[1])-d*(o-c[0]))}),s+=p}return n}function xo(e,o,t,n=0){const[s,a]=kt(e.f,o,t);return s>=e.a0-n&&s<=e.a1+n&&a>=e.c0-n&&a<=e.c1+n}function ye(e,o,t,n,s){return[i0(e,o,n),i0(e,t,n),i0(e,t,s),i0(e,o,s)]}function m5(e,o){const t=[];for(let n=0;n+1<e.pts.length;n++){const s=e.pts[n],a=e.pts[n+1],c=a[0]-s[0],l=a[1]-s[1],f=Math.hypot(c,l),d=c/f,p=l/f,v=-p*o,u=d*o,r=.02;if(t.push([[s[0]-d*r+v,s[1]-p*r+u],[a[0]+d*r+v,a[1]+p*r+u],[a[0]+d*r-v,a[1]+p*r-u],[s[0]-d*r-v,s[1]-p*r-u]]),n>0){const h=[];for(let i=0;i<16;i++){const w=i/16*Math.PI*2;h.push([s[0]+Math.cos(w)*o,s[1]+Math.sin(w)*o])}t.push(h)}}return t}function io(e,o,t,n){const s=o.map(([a,c,l])=>[a,n??c-t,l]);if(s.some((a,c)=>!(a[1]<o[c][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(s[3],s[2],s[1],s[0]);for(let a=0;a<4;a++){const c=(a+1)%4;e.quad(s[a],s[c],o[c],o[a])}}function e1(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let v=1;v<=t;v++){const u=o[v-1],r=o[v];for(let h=0;h<4;h++){const i=(h+1)%4;e.quad(u[h],u[i],r[i],r[h])}}const[n,s,a,c]=o[0];e.quad(c,a,s,n);const[l,f,d,p]=o[t];e.quad(l,f,d,p)}function bs(e,o){e1(e,o.map(({left:t,right:n,base:s,top:a})=>{if(!(a>s)||t[0]===n[0]&&t[1]===n[1])throw Error("Wall needs positive height and width");return[[t[0],s,t[1]],[t[0],a,t[1]],[n[0],a,n[1]],[n[0],s,n[1]]]}))}function Mc(e,o,t,n,s,a=[]){if(!(n>t))throw Error("Wall needs positive thickness");const c=[s,...a].map((v,u)=>{const r=v[0],h=v.at(-1);h&&r[0]===h[0]&&r[1]===h[1]&&(v=v.slice(0,-1));const i=mo(v);if(!i)throw Error("Empty wall contour");return i>0==(u===0)?v:[...v].reverse()}),l=([v,u],r)=>{const[h,i]=i0(o,v,r);return[h,u,i]},f=c.map(v=>v.map(([u,r])=>new Re(u,r))),d=ys.triangulateShape(f[0],f.slice(1)),p=c.flat();for(const v of[-1,1]){const u=e.vertexCount,r=[o.cx*v,0,o.cz*v];for(const h of p)e.vertex(l(h,v<0?t:n),r,...h);for(const[h,i,w]of d)v>0?e.tri(u+h,u+i,u+w):e.tri(u+h,u+w,u+i)}for(const v of c)v.forEach((u,r)=>{const h=v[(r+1)%v.length];e.quad(l(u,t),l(h,t),l(h,n),l(u,n))})}const v5=()=>At({key:"eva-mat",surface:`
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
}`}),g5=()=>At({key:"eva-cover",surface:`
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
}`});function Mi(e,o,t){const n=gt(2708),s=e(At({key:"eva-leaf",params:{side:_o},translucency:!0,surface:`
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
}`})),a=e(o.bark),c=new a0(0,1,0),l=x=>x.toArray();function f(x,k,A,G=A*.65){G=Math.max(G,.0035);const q=k.clone().sub(x).normalize(),P=q.clone().cross(Math.abs(q.y)>.96?new a0(1,0,0):c).normalize(),T=q.clone().cross(P),E=A>.036?8:3;let R=x.clone().addScaledVector(P,A),W=k.clone().addScaledVector(P,G);for(let D=1;D<=E;D++){const _=Math.PI*2*D/E,L=P.clone().multiplyScalar(Math.cos(_)).addScaledVector(T,Math.sin(_)),C=x.clone().addScaledVector(L,A),B=k.clone().addScaledVector(L,G);a.quad(l(R),l(C),l(B),l(W)),A>.024&&(a.quad(l(x),l(C),l(C),l(R)),a.quad(l(k),l(W),l(W),l(B))),R=C,W=B}}function d(x,k,A,G,q,P=0,T=n,E=1){if(A<.001)return;const R=Math.cos(k),W=Math.sin(k),D=x.clone().add(new a0(R*A,G,W*A*E)),_=x.clone().lerp(D,.49);_.y+=A*.21,s.seed=P+T();for(const L of[-1,1]){const C=_.clone().add(new a0(W*q*L,-q*.38,-R*q*L*E)),B=x.clone().lerp(D,.81).add(new a0(W*q*L*.66,A*.08,-R*q*L*E*.66));s.quadUV(l(x),l(C),l(B),l(D),[.5,0],[.5+L*.5,.48],[.5+L*.33,.81],[.5,1])}}function p(x,k,A,G=0,q=1){const P=n()*6;for(let T=0;T<A;T++){const E=k*(.51+.6*n());d(x,P+T*2.4,E,E*(n()*1.9-.96),E*(G?.43:.24),G,n,q)}}function v(x,k,A,G,q=0){const P=a.idx.length,T=s.idx.length;for(let E=0;E<G*(.55+t*.45);E++){const R=E*2.4,W=A*Math.sqrt(n()),D=x.clone().add(new a0(Math.cos(R)*W,k*(.5+n()*.51),Math.sin(R)*W));f(x,D,.009,.003);for(let _=1;_<=3;_++)p(x.clone().lerp(D,_/3),.089+A*.13,6);q&&n()<.23&&p(D,.048,7,q)}x.x>Qs-A-.12&&x.x<Tn[1]+A+.12&&x.z>1&&(a.idx.length=P,s.idx.length=T)}for(const[x,k]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let A=x;A<k;A+=.14)v(new a0(A,we(A)+.05,1.31),.35+n()*.059,.137,9);for(let A=x+.51;A<k;A+=1.26+n()*.75)v(new a0(A,we(A)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[x,k]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let A=x;A<k;A+=.26)v(new a0(A,x>32?.66:we(x)+.26,x>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function u(x,k,A,G,q){const P=x.clone().add(new a0(Math.cos(k)*A,A*(.31+n()),Math.sin(k)*A));if(x.x<22?(G===3&&(P.y+=.76*A),P.z=Math.max(-1.24,Math.min(P.y<2.98?-.99:.72,P.z))):P.z=Math.max(-3.19,Math.min(-2.28,P.z)),q>.035){const T=x.clone().lerp(P,.43);T.y-=.09*A,T.x+=.11*A*Math.sin(k),f(x,T,q,q*.83),f(T,P,q*.83,q*.64)}else f(x,P,q,q*.64);if(G)for(let T=0;T<3;T++)u(P,k+T*2.1+n(),A*.66,G-1,q*.56);else{const T=x.x<22?.315:.263;for(let E=0;E<4;E++)p(x.clone().lerp(P,.25*(E+1)),T,9)}}const r=new a0(31.47,.82,-3.05),h=e(o.pot);for(let x=0;x<20;x++){const k=(A,G,q)=>[r.x+Math.cos(A*Math.PI/10)*G,q,r.z+Math.sin(A*Math.PI/10)*G];h.quad(k(x,.18,.82),k(x,.265,1.24),k(x+1,.265,1.24),k(x+1,.18,.82)),h.quad(k(x,.27,1.19),k(x,.27,1.26),k(x+1,.27,1.26),k(x+1,.27,1.19)),e(o.soil).quad(k(x,0,1.24),k(x+1,.27,1.24),k(x+1,.27,1.24),k(x,.27,1.24))}const i=new a0(31.31,2.14,-2.91);f(r,i,.042);for(let x=0;x<8;x++)u(i,x*2.4,.23+.03*x,1,.018);v(new a0(31.47,1.21,-3.05),.32,.21,14);const w=new a0(17.34,.87,-1.31),y=new a0(17.04,2.73,-1.03),b=new a0(17.37,1.63,-1.26),g=[[w,.135],[w.clone().lerp(b,.68),.111],[b,.11],[b.clone().lerp(y,.22),.099],[y,.078]];for(let x=0;x<12;x++){let k=function(A,G){const[q,P]=g[A],T=G*Math.PI/6;return l(q.clone().add(new a0(Math.cos(T)*P,0,Math.sin(T)*P)))};for(let A=1;A<g.length;A++)a.quad(k(A-1,x),k(A,x),k(A,x+1),k(A-1,x+1));a.quad(l(y),k(4,x+1),k(4,x+1),k(4,x))}for(const x of[-1,1]){const k=b.clone().lerp(y,x<0?.39:.68),A=k.clone().add(new a0(x*.24,.32,.055)),G=A.clone().add(new a0(x*.46,.43,.19));f(k,A,.069,.054),f(A,G,.057,.039),u(G,x<0?2.7:.31,.58,2,.039)}for(let x=0;x<12;x++)u(y,x*2.4,.32+n()*.2,2,.028);for(let x=0;x<6;x++)u(y,x*1.04,.73+n()*.36,3,.081);for(let x=0;x<5;x++){const k=new a0(8.97+n()*.77,.83,-2.98+n()*.5),A=k.clone().add(new a0(n()*.48-.24,1.1+n(),n()*.54-.27));f(k,A,.094,.063);for(let G=0;G<9;G++){const q=.5+x*.82+G*Math.PI+.24*n(),P=A.clone().add(new a0(Math.cos(q)*n()*.83,.32+n()*.76,Math.sin(q)*n()*.87));f(A,P,.03,.015);const T=.29+n()*.73,E=.53+n()*.91,R=.213+n()*.14;s.seed=.18+n()*.77;const W=Math.cos(q),D=Math.sin(q);for(const _ of[-1,1]){let L=P,C=P.clone().add(new a0(D*.005*_,0,-W*.005*_));for(let B=1;B<=9;B++){const H=B/9,N=R*Math.pow(Math.sin(Math.PI*H),.56),V=.24*Math.sin(H*Math.PI),U=P.clone().add(new a0(W*T*H,E*H+V,D*T*H)),J=U.clone().add(new a0(D*N*_,-N*(.35+.27*Math.sin(H*11+x)),-W*N*_)),c0=(B-1)/9;if(B===1||B===9||(G+3*x+B*2+_)%13!==0)s.quadUV(l(L),l(U),l(J),l(C),[.5,c0],[.5,H],[.5+.5*_,H],[.5+.5*_,c0]);else{const g0=C.clone().lerp(J,.8);s.quadUV(l(L),l(U),l(g0),l(C),[.5,c0],[.5,H],[.5+.5*_,H],[.5+.5*_,c0])}L=U,C=J}}}}const z=gt(2706);function S(x){let k=x;const A=3+Math.floor(z()*5);for(let G=0;G<A;G++){const q=k.clone().add(new a0(z()*.13-.065,-.108,-.027));f(k,q,.008,.006);for(let P=0;P<6;P++){const T=.086+z()*.105;d(q,P*2.4+G,T,T*(z()-.72),T*.32,0,z)}k=q}}function M(x,k,A,G,q=1){const P=(E,R,W,D=0)=>p(E,R,W,D,q),T=x.clone().lerp(k,.68);x.x>33&&T.set(34.25,2.98,-2.12),T.x-=.16,f(x,T,.032),f(T,k,.024);for(let E=0;E<6;E++){const R=.28+.12*E,W=x.clone().lerp(T,R),D=E%2?1:-1,_=W.clone().add(new a0((.09+n()*.21)*D,.21+n()*.19,(x.z>0?-.06:.06)*q));for(let L=1;L<=3;L++){const C=W.clone().lerp(_,L/4),B=C.clone().add(new a0(D*(.06+.17*n()),n()*.29-.095,(x.z>0?-1:1)*.085*q));f(C,B,.005,.002),P(B,.165,6),G&&E>2&&n()<.42&&P(B,.065,6,G)}f(W,_,.009),P(_,.177,9),P(W,.126,6)}for(const E of[-1,1]){let R=k;for(let W=1;W<=12;W++){const D=k.clone().addScaledVector(A,W*E/12);D.y+=.13*Math.sin(W*.75)+.16*Math.sin(W*.49+x.x)-.095*n(),f(R,D,.014),D.z>3&&D.x>7.45&&D.x<14.2&&W%2===0&&S(D);for(let _=0;_<6;_++){const L=D.clone().add(new a0(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*q));f(D,L,.004),P(L,.194,8),P(D.clone().lerp(L,.49),.154,5),G&&n()<.71&&P(L,.099,9,G)}R=D}}}for(const[x,k,A]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])M(new a0(x,we(x),k),new a0(x,we(x)+2.06,k-.04),new a0(x===16.63?1.34:x===22?1.02:1.81,0,0),A);M(new a0(27.6,.94,.94),new a0(27.6,2.78,.935),new a0(.78,0,0),1,.165),M(new a0(28.87,.86,-1.22),new a0(28.68,3.68,-1.19),new a0(1.49,0,0),1),M(new a0(33.73,.66,-2.05),new a0(34.33,3.38,-.89),new a0(0,0,1.32),1),M(new a0(11.27,.77,-5.43),new a0(11.24,2.67,-4.58),new a0(0,0,1.68),1),M(new a0(24.05,.63,1.69),new a0(24.09,2.74,2.16),new a0(0,0,.94),1);for(let x=32.2;x<34.1;x+=.13){const k=new a0(x,.68,-2.03);for(let A=0;A<13;A++)d(k,A*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let x=16.58;x<20.63;x+=.3){const k=new a0(x,we(16.3)+.295,-1.13);for(let A=0;A<9;A++)d(k,A*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const x of[18.52,20.86]){const k=new a0(x,.65,4.1);f(k,k.clone().addScaledVector(c,2.54),.048);for(let A=0;A<10;A++)v(k.clone().addScaledVector(c,.236*A),.36,A>7?.12:.23,13)}const m=new a0(17.86,3.17,3.82);f(new a0(18,.65,3.82),m,.103,.082);for(let x=0;x<14;x++){const k=x*2.4,A=Math.cos(k),G=Math.sin(k);let q=m;for(let P=1;P<=17;P++){const T=P/17,E=m.clone().add(new a0(A*T*1.43,2.37*T-(1.1+x*.128)*T*T,G*T*1.43));f(q,E,.013*(1-T*.8));for(const R of[-1,1])d(E,k+R*1.24,.38*Math.sin(Math.PI*T)+.04,-.215*T,.032);q=E}}for(const x of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])v(new a0(x,we(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const x of[5.81,7.19,18.76,20.64])for(let k=0;k<5;k++)v(new a0(x,we(x)+.05,1.47+k*.125),.25+n()*.13,.092,7)}const w5=`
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
`,[x5,V1]=Ys,b5=`
  vec2 offsetMP=wp.xz-vec2(${vt(_n.ox)},${vt(_n.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${vt(_n.ax)},${vt(_n.az)})),
               dot(offsetMP,vec2(${vt(_n.cx)},${vt(_n.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${vt(Vs.paving.along[0])} && mp.x<${vt(Ys[0].a)} &&
       mp.y>=${vt(Vs.paving.across[0])} && mp.y<=${vt(Vs.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Ys.map(({a:e,b:o,l:t,r:n,t:s,s:a})=>`
    if(mp.x>=${vt(e)} && mp.x<${vt(o)}) bounds=mix(vec2(${vt(t)},${vt(s)}),vec2(${vt(n)},${vt(a)}),(mp.x-${vt(e)})/${vt(o-e)});`).join("")}
    bool apron=mp.x>=${vt(Oa.along[0])} && mp.x<${vt(Oa.along[1])} && mp.y<${vt(Oa.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${vt(vc.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${vt(V1.a)} && mp.x<${vt(V1.b)})
        right=mix(${vt(x5.s)},right,smoothstep(${vt(V1.a)},${vt(V1.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${vt(vc.columns)}*pitch/(right-bounds.x),mp.x-${vt(Ys[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,y5=new ko(zt.ox,zt.oz,zt.ax,zt.az),Si=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function xr(e=new Gt(1,1,1),o="stucco"){return At({key:o,uniforms:{uTint:{value:e},uWalkF:{value:y5}},surface:Si+`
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
}`})}const zi=`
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
`;function M5(){const{risers:e,stepAcross:o}=to.level;return At({key:"painted",surface:Si+zi+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${vt(Ot.ax)},${vt(Ot.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${vt(Ot.ox)},${vt(Ot.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${vt(po[0])} : (course < 1.5 ? ${vt(po[1])} : ${vt(po[2])});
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
  vec2 axis = vec2(${vt(zt.ax)},${vt(zt.az)});
  vec2 rel = wp.xz - vec2(${vt(zt.ox)},${vt(zt.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${vt(e[1]-e[0])};
  float rise = ${vt(Mt/e.length)};
  float indexStep = floor((along - ${vt(e[0])}) / pitch + .5);
  float lip = along - (${vt(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${vt(e.length)}
      && across > ${vt(o[0])} && across < ${vt(o[1])}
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
}`})}const ki=`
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
`;function S5(e){return At({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:vi()}},surface:ki+oi+ni+`
uniform vec4 uLaneA[${qe.segments}]; uniform vec4 uLaneB[${qe.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${qe.rectangles}]; uniform vec4 uRectB[${qe.rectangles}]; uniform vec4 uRectC[${qe.rectangles}];
uniform vec4 uMatA[${qe.mats}];
${mi}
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${vt(zt.ox)},${vt(zt.oz)})) < 0.01;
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
    kind=eva.x<${vt(ie.ramp.end)} && eva.y>=${vt(ie.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${vt(ie.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${vt(yo.miguelInset)};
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
    float pitch = upperEva ? ${vt(ie.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${vt(yo.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${vt(yo.aggregate)} : 0.115;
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
  ${w5}
  ${b5}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function z5(e="terracotta"){return At({key:e,surface:ki+`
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
}`})}function k5(){return At({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function P5(){return At({key:"roof",surface:`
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
}`})}function U1(e=new Gt(.28,.14,.07),o="timber"){return At({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${vt(Mt+on)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function Sc(e,o){return At({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function A5(){return At({key:"glass",physical:!0,surface:`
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
}`})}function I5(){const e=At({key:"awning",surface:`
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
}`});return e.side=_o,e}function Ka(e="leaves",o=.55){const t=At({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=_o,t}function va(e=new Gt(.2,.15,.11),o="bark"){return At({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function T5(){return At({key:"pot",surface:`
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
}`})}function ga(e=null,o=new Gt(.78,.78,.74),t="ceramic"){return At({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function E5(){return At({key:"coping",surface:`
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
}`})}function D5(){return At({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function G5(){return At({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function q5(){return At({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function R5({centre:e,depths:o,steps:t}){return At({key:"water",uniforms:{uBasin:{value:new ko(...e,...o)},uFlight:{value:t?new ko(...t.start,...t.forward):new ko},uBend:{value:new a0(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function _5(){return At({key:"pooltile",physical:!0,surface:`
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
}`})}function br(e=6){return At({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function W5(){const e=At({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=_o,e}function zs(e,o){return At({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function C5(){return At({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${vt(zt.ox)},${vt(zt.oz)});
  vec2 axis = vec2(${vt(zt.ax)},${vt(zt.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${vt(t1.find(e=>e.side>0).bays[1])}
                          : ${vt(t1.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${vt(Lt+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${vt(Mt+on+.019)}) < .002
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
}`})}function L5(){return At({key:"soilmound",surface:`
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
}`})}function j5(e,o,t){const n=e.painted,s=e.ironBlack,a=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(s,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),e1(o(n),Array.from({length:25},(p,v)=>{const u=-5.22+v*.052,r=2.98-.4*(u+4.6)**2;return[[11.72,2.69,u],[11.72,r,u],[11.36,r,u],[11.36,2.69,u]]}));for(let p=0;p<12;p++){const v=-5.074+p*.079;t(a,11.51,11.55,v,v+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const p of[-5.66,-3.39]){t(n,11.65,11.78,p-.63,p+.63,4,5.92),t(a,11.63,11.66,p-.5,p+.5,4.1,5.72);for(let v=0;v<24;v++)t(a,11.592,11.633,p-.48,p+.48,4.11+v*.066,4.161+v*.066);t(n,11.55,11.79,p-.66,p+.66,5.73,5.85)}function c(p,v,u,r,h,i,w){const y=p-u/2,b=p+u/2,g=(M,m,x,k,A,G,q)=>t(M,m,x,v+(i>0?k:-A),v+(i>0?A:-k),r+G,r+q),z=w==="gate";z||g(e.glass,y,b,0,.035,0,h);for(const M of[y-.06,b])g(n,M,M+.06,-.012,z?.11:.122,-.04,h+.065);if(g(n,y-.09,b+.09,0,.11,h,h+.085),g(e.terracotta,y-.08,b+.08,0,.14,-.04,0),w==="grille"){for(let M=y;M<=b;M+=.106)g(s,M,M+.016,.118,.134,0,h);for(const M of[0,.19,h*.53,h-.18,h-.025])g(s,y,b,.104,.126,M,M+.024);for(const M of[y,b-.032])g(s,M,M+.032,.035,.14,0,h);g(a,p-.024,p+.024,.034,.06,0,h);return}const S=Math.ceil(u/.088);for(let M=0;M<S;M++){const m=y+M*u/S;g(M%5===1?e.timberBench:a,m,m+u/S-.003,.034,.063,.01,h)}for(const M of[y,p-.024,b-.048])g(a,M,M+.048,.06,.081,0,h);if(z){for(const M of[.01,h-.13])g(a,y,b,.064,.085,M,M+.112);g(e.brass,b-.14,b-.084,.064,.108,.89,1.04),g(e.steel,b-.22,b-.085,.106,.135,.96,.985)}else for(let M=.07;M<h-.06;M+=.06)g(a,y+.04,b-.04,.061,.09,M,M+.039)}c(12.43,-1.96,.89,.78,2.1,1,"gate"),c(6.5,3.58,.94,.77,1.92,-1,"gate"),c(19.7,4.54,1.54,.65,2,-1,"gate"),c(25.515,1.14,1,.57,2.1,-1,"gate"),c(29.245,1.92,1.05,.87,2.09,-1,"gate"),c(32.49,.61,.83,.57,2.1,-1,"gate");for(const[p,v,u]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])c(p,v,u,1.58,1.55,1,"grille");for(const[p,v,u]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])c(p,v,u,4.19,1.56,1,"shutter");for(const[p,v]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])c(p,v,1.38,4.05,1.63,-1,"shutter");for(const[p,v,u]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(n,p,v,u-.22,u+.108,6.18,6.36),t(n,p,v,u-.16,u+.045,6.36,6.47);t(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const p of[11.87,12.91])t(a,p,p+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const p of[29.55,31.97]){const v=p<31;t(n,v?p-.03:32,v?29.68:32.18,-1.9,-1.635,.32,1.15),t(n,v?p:32,v?29.68:p+.17,-1.86,-1.67,1.15,3.2),t(n,p-.03,p+.2,-1.9,-1.64,1.57,1.606)}e1(o(n),Array.from({length:43},(p,v)=>{const u=Math.cos(Math.PI*(1-v/42)),r=30.845+1.155*u,h=3.12-.63*(1-Math.sqrt(1-u*u));return[[r,h,-2.08],[r,3.15,-2.08],[r,3.15,-1.765],[r,h,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(n,27.19,28,.832,.875,.42,.998);for(const p of[27.19,27.94])t(n,p,p+.06,.875,1.035,.42,.998);for(const[p,v]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(n,p,v,.947,1.08,.41,.91),t(n,p,v,.932,1.08,.91,.938);t(n,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(s,31.95,32.02,-1.88,-1.21,2.95,3.006),t(s,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const p of[31.86,32.056])for(const v of[-1.44,-1.226])t(s,p,p+.02,v,v+.02,2.58,2.89);const l=Sc(new Gt(.19,.082,.054),"eva-oxide");l.name="oxidised-iron";const f=g5();f.name="cast-lid";const d=o(f);for(let p=0;p<48;p++){let v=function(h,i){const w=29.99+Math.cos(h)*.192;return[w,we(w)+i,-.63+Math.sin(h)*.192]};const u=p*Math.PI/24,r=(p+1)*Math.PI/24;for(const h of[1,-1]){const i=h>0?.004:-.01,w=[0,h,0],y=d.vertex([29.99,we(29.99)+i,-.63],w,0,0),b=g=>d.vertex(v(g,i),w,.192*Math.cos(g),.192*Math.sin(g));d.tri(y,b(h>0?r:u),b(h>0?u:r))}d.quad(v(u,-.01),v(u,.004),v(r,.004),v(r,-.01))}for(const[p,v,u]of[[0,9.79,-1.06],[0,Qs,1.06],[Tn[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let r=p;r<v;r+=.54){const h=Math.min(v,r+.54);t(n,r,h,u-.06,u+.06,.21,we(r)+.114),t(n,r,h,u-.049,u+.049,we(r)+.112,we(r)+.124)}for(const p of[.45,26.08]){const v=we(p);for(let u=0;u<57;u++)t(l,p-.055,p+.055,-1+u*.035,-.982+u*.035,v-.004,v+.007);for(const u of[p-.066,p+.055])t(l,u,u+.011,-1,1,v-.008,v+.008)}for(const[p,v,u]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const r=we(p)+(p<4?.075:.007);t(l,p-u/2,p+u/2,v-u*.42,v+u*.42,r-.03,r),t(l,p-u*.46,p+u*.46,v-u*.38,v+u*.38,r,r+.004);for(let h=-5;h<=5;h++){const i=p+h*u*.075;t(l,i-.004,i+.004,v-u*.34,v+u*.34,r+.004,r+.006)}}for(const[p,v]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const u=we(p),r=p===1.8?2.83:.61;if(t(e.ironGreen,p-.065,p+.065,v-.065,v+.065,u,u+r),t(e.lanternPane,p-.11,p+.11,v-.11,v+.11,u+r-.16,u+r+.042),t(s,p-.133,p+.133,v-.133,v+.133,u+r+.04,u+r+.086),r>1){for(let h=0;h<9;h++){const i=.18-.017*h;t(s,p-i,p+i,v-i,v+i,u+r+.086+h*.02,u+r+.106+h*.02)}t(e.steel,p-.16,p+.16,v-.02,v+.086,u+2.28,u+2.39)}}}const Pi=()=>At({key:"eva-pressed-clay",surface:j2+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${vt(ie.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${vt(ie.face.porch)};
  bool tread=face==${vt(ie.face.tread)};
  float approach=smoothstep(${vt(ie.blendStart)},${vt(ie.end)},uv.x);
  float pitch=(porch||tread)?${vt(ie.porch.pitch)}:${vt(ie.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${vt(ie.porch.halfJoint)}:mix(${vt(ie.clay.halfJoint)},${vt(ie.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${vt(ie.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Ai=()=>At({key:"eva-lime",surface:`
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
}`}),Oc=()=>At({key:"eva-earth",surface:`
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
}`});function F5(e,o=1,t=!0){const n=new lo;n.name="W2",n.position.set(He.ox,0,He.oz),n.rotation.y=Math.atan2(-He.az,He.ax);const s=Pi(),a=Ai(),c=Oc(),l=new Map;function f(m){return l.has(m)||l.set(m,new qt),l.get(m)}function d(m,x,k,A,G,q,P){f(m).box(x,q,A,k,P,G)}function p(m,x,k,A,G,q=0,P=!1){const T=[x,...d1.filter(R=>R>x&&R<k),k];function E(R,W){return[R,we(R)+q,W+(P?Io(R):0)]}for(let R=1;R<T.length;R++){const W=T[R-1],D=T[R];f(m).quadUV(E(W,A),E(W,G),E(D,G),E(D,A),[W,A],[W,G],[D,G],[D,A])}}let v=0;for(const m of ie.drains)p(s,v,m-ie.drainHalfWidth,-1,1),p(e.ironBlack,m-ie.drainHalfWidth,m+ie.drainHalfWidth,-1,1),v=m+ie.drainHalfWidth;p(s,v,Le,-1,1,0,!0);const u=m=>{const[x,k]=kt(He,...i0(Ro,ie.ramp.end,-m));return[x,.5,k]};f(s).quadUV([Le,we(Le),Io(Le)-1],[Le,we(Le),Io(Le)+1],u(1.05),u(-1.05),[Le,-1],[Le,1],[Le+ie.gate-ie.ramp.end,1.05],[Le+ie.gate-ie.ramp.end,-1.05]),p(e.lawn,0,9.9,-6,-1,.07);for(const[m,x,k]of[[0,Qs,3.6],[Tn[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])p(c,m,x,1,k,.06);for(const[m,x,k]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){p(s,m,x,1,k);for(const A of[m-.11,x])d(a,A,A+.11,1.1,k,.25,we(A)+.115)}p(s,20.78,23.61,-1.5,-1),p(s,11.45,16.3,-1.82,-1),p(s,9.9,11.45,-5.15,-1),d(a,9.79,9.9,-6,-1,.26,we(9.9)+.12),p(c,9.9,11.45,-6,-5.15,.06),d(a,9.9,11.45,-5.25,-5.15,.26,.918),p(s,24.24,29.5,1,1.24),d(a,24.32,28.55,1.21,3.24,.3,.67);function r(m,x,k,A,G=2){d(a,m,x,k,A,0,we((m+x)/2)+G)}r(2.9,3.12,3.6,10.1);for(const m of[6.5,10.84,15.19])r(m,m+.19,3.71,10.4,1.86);r(2.9,6.025,3.49,3.71),r(6.975,15.19,3.49,3.71),r(15.19,15.41,3.6,4.72),r(15.19,18.9,4.51,4.73),r(20.5,24.25,4.51,4.73),d(e.timber,6.025,6.975,3.58,3.67,.73,2.69),d(e.timber,18.9,20.5,4.54,4.65,.6,2.68),r(11.66,11.86,-6.35,-1.801,5.7),r(11.45,11.69,-6.2,-5.075),r(11.45,11.69,-4.125,-1.78),d(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),r(11.69,11.92,-3.52,-1.8,5.68),r(12.94,16.3,-3.52,-1.8,5.68),d(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),d(a,11.92,12.94,-3.52,-1.8,2.91,6.45),d(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),r(16.3,20.78,-3.51,-1.5,5.65),r(23.61,29.54,-3.51,-1.49,5.72),d(a,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[m,x]of[[16.3,20.78],[23.61,29.54]]){d(e.painted,m,x,-1.5,-1,0,we(m)+.29);const A=we(m)+.29;d(c,m+.066,x-.066,-1.5+.01,-1.078,A,A+.022),d(a,m,x,-1.078,-.992,A,A+.067);for(const G of[m,x-.066])d(a,G,G+.066,-1.5,-1.078,A,A+.067)}r(29.54,29.68,-3.51,-1.8,5.77),r(32,34.2,-3.51,-2.27,5.77),d(a,29.68,32,-3.51,-1.8,3.13,6.31);function h(m,x,k,A,G,q,P=ie.face.tread){const T=f(e.terracotta),E=[[m,q,k],[m,q,A],[x,q,A],[x,q,k]],R=E.map(([D,,_])=>[D,G,_]);T.quad(R[3],R[2],R[1],R[0]);for(let D=0;D<4;D++){const _=(D+1)%4;T.quad(R[D],R[_],E[_],E[D])}const W=f(s);W.seed=P,W.quadUV([m,q,k],[m,q,A],[x,q,A],[x,q,k],[m,k],[m,A],[x,A],[x,k]),W.seed=ie.face.lane}h(29.68,32,-3.51,-1.8,.3,.82,ie.face.porch),d(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),d(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),h(29.68,30.82,-1.57,-1.235,.68,.696),h(29.68,30.82,-1.8,-1.56,.804,.82);const i=(m,x)=>[m,we(m)+x,Io(m)-1],w=(m,x)=>[[30.82,x,-1.8],i(30.82,m),i(32,m),[32,x,-1.8]];io(f(e.painted),w(0,.805),0,.32);const y=v5();y.name="porch-mat",io(f(y),w(.015,.82),.015);for(const[m,x,k]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const A=(q,P)=>[q,we(q),P],G=q=>Io(q)-1;f(s).quadUV(A(m,k),A(m,G(m)),A(x,G(x)),A(x,k),[m,k-Io(m)],[m,-1],[x,-1],[x,k-Io(x)])}function b(m,x,k,A,G,q){const P=(T,E)=>[T,we(T)+G,E];io(f(q),[P(m,A),P(m,Io(m)-1-k),P(x,Io(x)-1-k),P(x,A)],0,.25)}const g=34.18,z=(m,x)=>[m,we(m)+.19,x];b(32.08,g-.08,0,-2.27,.17,a),io(f(c),[z(32.08,-2.27),z(32.08,Io(32.08)-1.081),z(g-.08,Io(g-.08)-1.081),z(g-.08,-2.27)],.02);for(const m of[32,g-.08])b(m,m+.08,0,-2.27,.24,a);const S=(m,x)=>[m,we(m)+.24,Io(m)-1-x];io(f(a),[S(32.08,.081),S(32.08,0),S(g-.08,0),S(g-.08,.081)],.07),b(g,Le,0,-1.96,.17,a),r(34.18,Le,-2.32,-1.91,2.27);const M=Le-32.94;f(a).obox(32.94+M/2,.85,.985,-.1724,M*1.024,1,0,2.78),p(s,29.5,Le,1,1.5,0,!0),r(24.24,25.01,1.04,1.23,2.08),r(26.02,28.65,1.04,1.23,2.08),r(24.24,24.44,1.23,3.43,2.08),r(24.24,28.65,3.14,3.43,5.68),d(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),e1(f(e.painted),Array.from({length:31},(m,x)=>{const k=24.82+x*.047,A=2.91-.31*(k-25.5)**2;return[[k,2.66,.98],[k,A,.98],[k,A,1.32],[k,2.66,1.32]]}));for(const m of[24.9,26.02])d(a,m,m+.11,.986,1.31,.32,2.69);for(const[m,x]of[[24.24,24.9],[26.13,28.42]])d(a,m,x,1.006,1.262,2.61,2.716);d(a,24.207,24.47,1.262,3.19,2.61,2.716),r(29.84,32.04,.99,3.43,5.68),d(a,28.65,29.84,1.04,3.42,3.01,6.26),d(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),d(e.painted,28.65,29.84,.93,1.96,.45,.71),d(e.painted,28.65,29.84,1.22,1.96,.71,.87),d(a,28.42,28.65,1.04,3.43,.42,6.26),d(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),d(a,32.04,32.94,.46,3.42,2.7,6.26),d(e.terracotta,32.04,32.94,.43,.66,.4,.57),d(a,31.91,32.04,.46,1.02,.31,6.26),d(a,32.94,33.05,.44,1.03,.31,6.26),h(28.65,29.84,.918,1.23,.71,.725),h(28.65,29.84,1.216,1.96,.87,.885),j5(e,f,d),t&&Mi(f,e,o);for(const[m,x]of l){const k=new $t(x.build(),m);k.name=m===s?"W2-clay":m===a?"W2-lime":m===c?"W2-earth":"W2-"+(Object.keys(e).find(A=>e[A]===m)??(m.name||"leaves")),k.castShadow=k.receiveShadow=!0,n.add(k)}return n}function N5(e,o){const t=new lo;t.name="W2-planting",t.position.set(He.ox,0,He.oz),t.rotation.y=Math.atan2(-He.az,He.ax);const n=new Map;Mi(c=>(n.has(c)||n.set(c,new qt),n.get(c)),e,o);const s=new Set(Object.values(e)),a=Array.from(n,([c,l])=>{const f=new $t(l.build(),c);return f.name="W2-"+(Object.keys(e).find(d=>e[d]===c)??"leaves"),f.castShadow=f.receiveShadow=!0,t.add(f),f});return n.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const c of a)c.geometry.dispose(),s.has(c.material)||c.material.dispose()},t}function Ja(e,o,t,n,s,a=s*.86){const[c,l]=i0(o,t,n);return{id:e,x:c,z:l,angle:Math.atan2(o.az,o.ax),along:s,across:a}}const{along:H1,across:O1}=to.pebbleMat,Ii={id:"B0",lanes:Fo,rectangles:uo,mats:[Ja("walkway",zt,(H1[0]+H1[1])/2,(O1[0]+O1[1])/2,(H1[1]-H1[0])/2,(O1[1]-O1[0])/2),Ja("inner",Ee,4.85,0,.76),Ja("miguel",je,4.9,0,.8)]};function Qa(e){return{value:new ko(e.ox,e.oz,e.ax,e.az)}}function B5(e){const o=Cl(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Qa(Ro),uSouth:Qa(Be),uGateway:Qa(Ve),uDeck:{value:new ko(Zt.x0,Zt.x1,Zt.z0,Zt.z1)}}}function ns(e,o){const t=e.map(s=>s[0]),n=e.map(s=>s[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function Ti(e){return ns(e.flatMap(({x0:o,x1:t,z0:n,z1:s})=>[[o,n],[t,s]]),0)}const Gn={cervantes:Fc(0),west:ae(2,0),eva:mn(0),east:mn(Le),south:kn(0,0),alberto:ae(js,0)},ls=[{id:"B0",bounds:u1,joins:["cervantes","east","south","alberto"],surface:Ii},{id:"E1",bounds:ns([Gn.alberto,ae($s,0)],6),joins:["alberto"]},{id:"W1",bounds:ns([Gn.west,Gn.cervantes,ae(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:ns([is(-2,-2),is(-2,10.5),is(53,-2),is(53,10.5),Gn.west,Gn.eva],3),joins:["west","eva"]},{id:"W2",bounds:ns([Gn.eva,Gn.east],4),joins:["eva","east"]},{id:"MP2",bounds:ns(Ys.flatMap(({a:e,b:o,l:t,r:n,t:s,s:a})=>[kn(e,t),kn(e,s),kn(o,n),kn(o,a)]),4),joins:["south"]}],m1=Ti(ls.map(e=>e.bounds)),V5={x0:-245,x1:-75,z0:-35,z1:135},Ei=Ti([V5,pl,ns([[m1.x0,m1.z0],[m1.x1,m1.z1]],12)]),U5=ls.flatMap(e=>e.surface?[e.surface]:[]);function H5(e,o,t){const n=[{id:"W1",build:()=>t5(o,t)},{id:"W2",build:()=>N5(o,t)}],s=new Set(ls.map(c=>c.id));if(s.size!==ls.length)throw Error("Duplicate section ID");for(const[c,[l,f]]of Object.entries(Gn)){const d=ls.filter(p=>p.joins.includes(c));if(d.length!==2||d.some(({bounds:p})=>l<p.x0||l>p.x1||f<p.z0||f>p.z1))throw Error("Unpaired or uncovered join "+c)}const a=n.map(({id:c,build:l})=>{if(!s.delete(c))throw Error("Unknown or duplicate garden "+c);const f=ls.find(u=>u.id===c).bounds;let d;function p(){d==null||d.userData.dispose(),d=void 0}function v(u,r,h){const i=Math.hypot(Math.max(0,f.x0-u,u-f.x1),Math.max(0,f.z0-r,r-f.z1));if(!d&&i<=26)d=l(),e.add(d),d.updateWorldMatrix(!0,!0);else if(d&&i>(h?26:32))p();else return!1;return!0}return{update:v,release:p}});return{update(c,l,f=!1){let d=!1;for(const p of a)p.update(c,l,f)&&(d=!0);return d},dispose(){for(const c of a)c.release()}}}function O5(){const e=Kc.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
	}`,t)+3;Kc.shadowmap_pars_fragment=e.slice(0,t)+o+e.slice(t+16,n)+`
#endif
`+e.slice(n)}function $5(e,o,t,n){const s=n??m1,a=n??Ei,c=new a0((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(c),e.target.updateMatrixWorld();const l=c.clone().addScaledVector(o,200);e.position.copy(l),e.updateMatrixWorld();const f=e.shadow.camera;f.position.copy(l),f.lookAt(c),f.updateMatrixWorld(!0);const d=f.matrixWorldInverse.copy(f.matrixWorld).invert(),p=n?[n]:ls.map(k=>k.bounds);let v=1/0,u=-1/0,r=1/0,h=-1/0;const i=new a0;for(const k of p)for(const A of[k.x0-3,k.x1+3])for(const G of[k.z0-3,k.z1+3])for(const q of[n?-4:-.5,8])i.set(A,q,G).applyMatrix4(d),v=Math.min(v,i.x),u=Math.max(u,i.x),r=Math.min(r,i.y),h=Math.max(h,i.y);let w=1/0,y=-1/0;for(const k of[a.x0,a.x1])for(const A of[a.z0,a.z1])for(const G of[n?-4:-1,14])i.set(k,G,A).applyMatrix4(d),w=Math.min(w,-i.z),y=Math.max(y,-i.z);f.left=v,f.right=u,f.bottom=r,f.top=h,f.near=Math.max(.5,w-5),f.far=y+5,f.updateProjectionMatrix();const b=u-v,g=h-r,z=t/Math.max(b,g),S=Math.min(t,Math.max(256,Math.ceil(b*z/64)*64)),M=Math.min(t,Math.max(256,Math.ceil(g*z/64)*64));e.shadow.mapSize.set(S,M),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const m=f.far-f.near,x=Math.max(b,g)/t;return e.shadow.bias=-.05/m,e.shadow.normalBias=x*2.6,e.shadow.radius=1,Vt.uPcss.value.set(m,x,2*Math.tan(.265*Math.PI/180),14),{range:m,texelM:x}}const yr="villacana-pilot-settings-v2";class Mr{constructor(o={}){it(this,"value");it(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(yr)??"{}")}catch{}this.value={...fr,...t,...o},this.value.quality in jn||(this.value.quality=fr.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(yr,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function Y5(){const{scene:e}=await new Ji().loadAsync(R2("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(Nn.x,Nn.soil-.012,Nn.z),e.rotation.y=Nn.turn*Math.PI/180,e.traverse(o=>{var s;if(!(o instanceof $t))return;const t=o.material,n=t.name==="banana-leaf";o.material=At({key:t.name,params:{side:_o,map:t.map,alphaTest:t.alphaTest},translucency:n,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(s=t.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=t.emissiveMap)==null?void 0:a.dispose()}),t.dispose()}),e}const v1=29.04,ps=Jt(eo.lane.to,[eo.lane.to[0]-eo.lane.from[0],eo.lane.to[1]-eo.lane.from[1]]),Di=.0101,Qo=.742,X5=(e,o)=>i0(ps,-e+Di*o,o);function Z5(e,o){if(Math.abs(e-ps.ox)>2.1||Math.abs(o-ps.oz)>2.1)return!1;const[t,n]=kt(ps,e,o),s=-t+Di*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function K5(e){const o=(t,n,s,a)=>{const c=a.map(([l,f])=>X5(l,n*f));n<0&&c.reverse(),t.horizontal(c,s);for(let l=0;l<c.length;l++){const[f,d]=c[l],[p,v]=c[(l+1)%c.length];t.quad([f,-.012,d],[p,-.012,v],[p,s,v],[f,s,d])}};for(const t of[1,-1]){const n=t>0,s=n?5.91:1.67,a=n?7.34:1.81,c=Qo,l=.886,f=l-.006;o(e.painted,t,n?.5:.208,[[c,c],[s,c],[s,l],[l,l],[l,a],[c,a]]),n?o(e.coir,t,.385,[[f,f],[s,f],[s,2.09],[1.93,2.09],[1.93,a],[f,a]]):o(e.coir,t,.138,[[f,f],[s,f],[s,a],[f,a]])}}function J5(e){const[,o,t]=Fo.find(l=>l.id==="cervantes").pts,n=Jt(o,[t[0]-o[0],t[1]-o[1]]),s=(l,f,d,p,v,u,r)=>{const[h,i,w,y]=ye(n,f,d,-v,-p),b=([g,z],S)=>[g,S,z];l.quad(b(y,u),b(w,u),b(w,r),b(y,r)),l.quad(b(i,u),b(h,u),b(h,r),b(i,r)),l.horizontal([h,i,w,y],r)};s(e.stucco,.9,6,1.9,2.16,-.02,1.85),s(e.painted,.91,5.99,1.87,2.19,1.85,1.91),Lo(e.painted,n,1.85,.91,5.99,-1.9,-1.87),Lo(e.painted,n,1.85,.91,5.99,-2.19,-2.16),s(e.painted,.9,6,1.93,2.13,1.91,1.97),s(e.painted,1.8,5.1,.75,.87,0,.2);const[a,c]=i0(n,3.45,-1.385);e.coir.obox(a,c,n.ax,n.az,4.55,1.045,-.01,.138)}function Q5(e){const o=new qt,t=(a,c,l,f,d,p)=>{const[v,u]=i0(ps,-(a+c)/2,(l+f)/2);o.obox(v,u,ps.ax,ps.az,c-a,f-l,d,p)};o.seed=-1,t(.768,1.205,-Qo,Qo,-.006,.0015),o.seed=0,t(.9,1.06,-Qo,Qo,.0015,.003),o.seed=1,t(.9,.914,-Qo,Qo,.003,.006),t(1.046,1.06,-Qo,Qo,.003,.006);for(let a=0;a<=49;a++){const c=(a-24.5)*.03;t(.914,1.046,Math.max(-Qo,c-.008),Math.min(Qo,c+.008),.003,.006)}const n=At({key:"elena-corner-drain",surface:`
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
}`}),s=new $t(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,e.add(s)}function Lo(e,o,t,n,s,a,c){e.horizontal(ye(o,n,s,a,c),t,!1)}function t3(e){const{from:o,to:t}=eo.lane,n=Jt(o,[t[0]-o[0],t[1]-o[1]]),s=(M,m,x,k,A,G,q)=>{const[P,T]=i0(n,(m+x)/2,(k+A)/2);M.obox(P,T,n.ax,n.az,x-m,A-k,G,q)},a=(M,m,x,[k,A,G,q],[P,T,E,R])=>{s(M,k,A,G,q,m,x),k<P&&Lo(M,n,m,k,P,G,q),T<A&&Lo(M,n,m,T,A,G,q),G<E&&Lo(M,n,m,P,T,G,E),R<q&&Lo(M,n,m,P,T,R,q)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),a(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:c,height:l,width:f}=eo.gardenWindow,d=-1.5-f/2,p=-1.5+f/2,v=c+l;s(e.timberDark,19.675,19.715,d,p,c,v);for(let M=0;M<24;M++){const m=c+M*l/24;s(e.timberDark,19.713,19.73,d+.025,p-.025,m,m+l/24-.007),M>0&&Lo(e.timberDark,n,m,19.715,19.73,d+.025,p-.025)}s(e.painted,19.66,19.84,d-.045,p+.045,c-.075,c-.021),Lo(e.painted,n,c-.075,19.68,19.84,d-.045,p+.045),a(e.terra,c-.021,c+.005,[19.66,19.855,d-.053,p+.053],[19.66,19.84,d-.045,p+.045]);for(let M=0;M<=6;M++){const m=d+.02+M*(f-.04)/6;s(e.ironG,19.782,19.802,m-.009,m+.009,c,v)}for(const M of[c+.05,v-.055]){s(e.ironG,19.798,19.822,d,p,M,M+.023);for(const m of[d+.02,p-.02])s(e.ironG,19.672,19.8,m-.012,m+.012,M,M+.023)}const u=i0(n,18.55,1.16),r=i0(n,19.55,.819),h=r[0]-u[0],i=r[1]-u[1],w=Math.hypot(h,i);e.painted.obox((u[0]+r[0])/2,(u[1]+r[1])/2,h/w,i/w,w,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),Lo(e.painted,n,1.679,19.95,20.431,1.043,1.43),s(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const y=(M,m,x,k,A)=>s(M,19.78-m,19.78+m,.954-k,.954+k,x,A);y(e.ironB,.081,2.04,.081,2.066),y(e.ironB,.129,2.292,.129,2.316),y(e.ironB,.032,2.36,.032,2.431);const b=(M,m,x,k,A,G)=>{const q=(P,T,E,R=0)=>{const W=P%4<2?1:-1,D=(P+1)%4<2?1:-1,[_,L]=i0(n,19.78+W*T-D*R,.954+D*T+W*R);return[_,E,L]};for(let P=0;P<4;P++)if(M.quad(q(P,x,m),q(P+1,x,m),q(P+1,A,k),q(P,A,k)),G)for(const T of[P,P+1]){const E=T===P?G:-G,R=q(T,x+.002,m),W=q(T,x+.002,m,E),D=q(T,A+.002,k,E),_=q(T,A+.002,k);E>0?e.ironB.quad(R,W,D,_):e.ironB.quad(W,R,_,D)}};b(e.ceramic,2.065,.072,2.294,.112,.012),b(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((u[0]+r[0])/2+.15*n.cx,(u[1]+r[1])/2+.15*n.cz,h/w,i/w,w,.18,0,.174),s(e.coir,19.51,19.994,.864,1.34,0,.175),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),a(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const g=v1,z=(M,m,x,k,A,G,q)=>s(M,g+m,g+x,k,A,G,q);z(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),z(e.painted,-.565,.565,1.925,2.04,.34,1.82),z(e.painted,-.63,.63,1.57,2.02,.055,.37),Lo(e.painted,n,.055,g-.63,g+.63,1.57,2.02),a(e.terra,.37,.405,[g-.657,g+.657,1.546,2.02],[g-.63,g+.63,1.57,2.02]),z(e.terra,-.475,.475,1.805,1.95,1.365,1.404),Lo(e.terra,n,1.365,g-.475,g+.475,1.805,1.925),Lo(e.stucco,n,1.81,g-.565,g+.565,2.04,2.415),a(e.painted,2.485,2.585,[g-.6,g+.6,1.79,2.41],[g-.565,g+.565,1.925,2.41]);for(const M of[.46,1.14,1.98,2.39]){z(e.ironG,-.557,.557,1.606,1.629,M,M+.018);for(const m of[-.548,.548])z(e.ironG,m-.01,m+.01,1.615,1.932,M,M+.018)}const S=(M,m,x)=>{const[k,A]=i0(n,g+M,m);return[k,x,A]};for(let M=0;M<11;M++){const m=(M-5)*.109,x=M%2===1,k=(G,q)=>{const P=x?20:1,T=(E,R)=>{const W=Math.PI*(4*E/P+R/2+.25);return S(m+.013*Math.cos(W),1.608+.013*Math.sin(W),G+(q-G)*E/P)};for(let E=0;E<P;E++)for(let R=0;R<4;R++)e.ironG.quad(T(E,R),T(E+1,R),T(E+1,R+1),T(E,R+1))};if(!x){k(.4,2.409);continue}k(.4,1.526),k(1.654,2.409);const A=(G,q,P)=>{const T=Math.PI*G/8;return S(m+(.045+q)*Math.cos(T),P,1.59+(.069+q)*Math.sin(T))};for(let G=0;G<16;G++){for(const q of[1.598,1.618]){const P=q===1.618?G:G+1,T=2*G+1-P;e.ironG.quad(A(P,.008,q),A(T,.008,q),A(T,-.008,q),A(P,-.008,q))}for(const q of[-.008,.008]){const P=q<0?G:G+1,T=2*G+1-P;e.ironG.quad(A(P,q,1.618),A(T,q,1.618),A(T,q,1.598),A(P,q,1.598))}}}K5(e),J5(e),s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function e3(e,o){const t=new qt,n=(c,l,f,d,p,v)=>{const[u,r]=i0(o,v1+c,(f+d)/2);t.obox(u,r,o.ax,o.az,l,d-f,p,v)};t.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const c of[-.22,.22]){t.seed=0;for(const l of[c-.194,c+.194])n(l,.044,1.853,1.904,1.403,2.43);for(const l of[1.403,1.889,2.377]){n(c,.35,1.852,1.905,l,l+.052);const f=v1+c;l>1.404&&Lo(t,o,l,f-.172,f+.172,1.852,1.896)}for(let l=0;l<22;l++){t.seed=1+l+(c>0?22:0);const f=1.456+.039*l+(l>=11?.052:0),d=(v,u,r)=>{const[h,i]=i0(o,v1+c+v*.174,1.852+u);return[h,f+r,i]},p=(v,u,r,h)=>t.quad(d(1,v,u),d(-1,v,u),d(-1,r,h),d(1,r,h));p(0,0,0,.007),p(0,.007,.003,.0115),p(.003,.0115,.048,.034),p(.048,.024,0,0)}}const s=At({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${v1};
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
}`}),a=new $t(t.build(),s);a.name="elena-grille-shutter",a.castShadow=a.receiveShadow=!0,e.add(a)}function o3(e,o){const{from:t,to:n}=eo.lane,s=Jt(t,[n[0]-t[0],n[1]-t[1]]);e3(e,s),Q5(e);const a=(z,S,M)=>{const[m,x]=i0(s,z,S);return new a0(m,M,x)},c=gt(2461),l=new qt,f=[],d=[],p=new a0(0,1,0),v=(z,S,M,m)=>{const x=S.clone().sub(z).normalize(),k=new a0(-s.cx,0,-s.cz).cross(x).normalize(),A=x.clone().cross(k),G=(T,E,R)=>{const W=R*Math.PI/3;return T.clone().addScaledVector(k,E*Math.cos(W)).addScaledVector(A,E*Math.sin(W)).toArray()},q=z.clone().addScaledVector(x,-M*.55),P=S.clone().addScaledVector(x,m*.55);for(let T=0;T<6;T++)l.quad(G(q,M,T),G(q,M,T+1),G(P,m,T+1),G(P,m,T))},u=(z,S)=>{v(z,S,.007,.002);for(let M=0;M<9;M++){const m=z.clone().lerp(S,.2+.1*M),x=M*2.4+c()*.5,k=new a0(Math.cos(x),c()-.53,Math.sin(x)).normalize(),A=new Un().setFromUnitVectors(p,k);A.multiply(new Un().setFromAxisAngle(p,c()*Math.PI));const G=.061+.047*c();f.push(new Xe().compose(m,A,new a0(G,G,G))),d.push(new Gt(.066,.147,.031).multiplyScalar(.58+c()*.83))}},r=(z,S,M)=>{const m=new Ks(z),x=6*(z.length-1),k=m.getPoints(x),A=new a0(-s.cx,0,-s.cz),G=k.map((q,P)=>{const T=m.getTangent(P/x),E=A.clone().cross(T).normalize(),R=T.clone().cross(E),W=ee.lerp(S,M,P/x)*(1+.06*Math.cos(1.2*P));return Array.from({length:10},(D,_)=>{const L=_*Math.PI/5+.016*P,C=W*(1+.09*Math.cos(3*L+.13*P));return q.clone().addScaledVector(E,C*Math.cos(L)).addScaledVector(R,C*Math.sin(L)).toArray()})});for(let q=1;q<G.length;q++){const P=G[q-1],T=G[q];for(let E=0;E<10;E++)l.quad(P[E],P[(E+1)%10],T[(E+1)%10],T[E])}return k},h=a(28.33,1.875,1.015),i=r([a(28.28,1.83,0),a(28.29,1.87,.48),a(28.31,1.89,.82),h,a(28.43,1.84,1.19),a(28.47,1.79,1.36),a(28.46,1.81,1.58),a(28.41,1.84,1.74),a(28.34,1.87,1.88)],.064,.026),w=[r([h,a(28.27,1.89,1.14),a(28.2,1.87,1.23),a(28.03,1.85,1.26),a(27.79,1.82,1.39)],.044,.019),r([i[24],a(28.49,1.77,1.24),a(28.53,1.73,1.37)],.022,.006),r([i[48],a(28.23,1.86,1.93),a(28.06,1.85,2.04),a(27.94,1.82,2.18),a(27.81,1.81,2.42)],.029,.012),r([i[43],a(28.43,1.78,1.96),a(28.39,1.76,2.11),a(28.32,1.79,2.32)],.019,.005),r([i[17],a(28.33,1.78,.99),a(28.24,1.77,1.15)],.015,.005)];for(const z of w)for(let S=0;S<7;S++){const M=z[Math.round((z.length-1)*(.13+.14*S))],m=new a0((c()-.5)*.27,c()*.22-.075,(c()-.5)*.27);u(M,M.clone().add(m).addScaledVector(new a0(s.cx,0,s.cz),-.105))}for(let z=0;z<13;z++){const S=18.65+.1*z,M=Math.max(1.04,1.32-.341*(S-18.55)),m=a(S,M,.15),x=a(S,M,.35+c()*.09);v(m,x,.016,.011);for(let k=0;k<11;k++){const A=k*2.4+c()*.3,G=a(S+.105*Math.cos(A),M+.15*Math.sin(A),.43+c()*.21);u(m.clone().lerp(x,.35+.065*k),G)}}const y=new Vo;y.setAttribute("position",new Me([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),y.setAttribute("uv",new Me([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),y.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),y.computeVertexNormals();const b=new Wc(y,o.leaves,f.length);f.forEach((z,S)=>{b.setMatrixAt(S,z),b.setColorAt(S,d[S])});const g=new $t(l.build(),o.bark);g.name="elena-grille-cane",b.name="elena-grille-leaves";for(const z of[g,b])z.castShadow=z.receiveShadow=!0,e.add(z)}const n3=new Set(z1.map(e=>e.id)),s3=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),bt=(e,o,t)=>[e,o,t],Pt=(e,o,t)=>new a0(e,o,t);function a3(){const e=At({key:"x3-plaster-clean",surface:`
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
}`});return e.name="x3-plaster-clean",e}function Bo(e){const o=[];for(const t of e){const n=o[o.length-1];(!n||Math.hypot(t[0]-n[0],t[1]-n[1])>.02)&&o.push([t[0],t[1]])}for(;o.length>1;){const t=o[0],n=o[o.length-1];if(Math.hypot(t[0]-n[0],t[1]-n[1])<=.02)o.pop();else break}return o}function Ko(e,o){return mo(e)>0===o?e:[...e].reverse()}function c3(e){if(e.length<3||e.length>10)return!1;let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length],a=e[(t+2)%e.length],c=(s[0]-n[0])*(a[1]-s[1])-(s[1]-n[1])*(a[0]-s[0]);if(Math.abs(c)<1e-4)continue;const l=c>0?1:-1;if(o===0)o=l;else if(o!==l)return!1}return o!==0}function nn(e){let o=1/0;for(const[t,n]of e)o=Math.min(o,l0(t,n));return Number.isFinite(o)?o:-1}function v0(e,o,t,n,s,a,c,l,f,d=l){if(a<=1e-4||c<=1e-4||f<=l)return;const p=-s,v=n,u=a*.5,r=c*.5,h=(S,M)=>[o+n*S+p*M,t+s*S+v*M],i=h(-u,-r),w=h(u,-r),y=h(u,r),b=h(-u,r),g=l-d,z=(S,M)=>e.quad(bt(S[0],l,S[1]),bt(M[0],l,M[1]),bt(M[0],f,M[1]),bt(S[0],f,S[1]),0,g);z(w,i),z(y,w),z(b,y),z(i,b),e.quad(bt(i[0],f,i[1]),bt(b[0],f,b[1]),bt(y[0],f,y[1]),bt(w[0],f,w[1])),e.quad(bt(w[0],l,w[1]),bt(y[0],l,y[1]),bt(b[0],l,b[1]),bt(i[0],l,i[1]))}function re(e,o,t,n,s,a,c=s,l=a,f=Math.min(s,c),d=e,p=e){const v=t[0]-o[0],u=t[1]-o[1],r=Math.hypot(v,u);if(r<.01||a<=s||l<=c)return;const h=v/r,w=-(u/r)*n*.5,y=h*n*.5,b=[o[0]-w,o[1]-y],g=[o[0]+w,o[1]+y],z=[t[0]-w,t[1]-y],S=[t[0]+w,t[1]+y],M=s-f,m=c-f;d.quadUV(bt(z[0],c,z[1]),bt(b[0],s,b[1]),bt(b[0],a,b[1]),bt(z[0],l,z[1]),[0,m],[r,M],[r,a-f],[0,l-f]),p.quadUV(bt(g[0],s,g[1]),bt(S[0],c,S[1]),bt(S[0],l,S[1]),bt(g[0],a,g[1]),[0,M],[r,m],[r,l-f],[0,a-f]),e.quadUV(bt(b[0],s,b[1]),bt(g[0],s,g[1]),bt(g[0],a,g[1]),bt(b[0],a,b[1]),[0,M],[n,M],[n,a-f],[0,a-f]),e.quadUV(bt(S[0],c,S[1]),bt(z[0],c,z[1]),bt(z[0],l,z[1]),bt(S[0],l,S[1]),[0,m],[n,m],[n,l-f],[0,l-f]),e.quad(bt(b[0],a,b[1]),bt(g[0],a,g[1]),bt(S[0],l,S[1]),bt(z[0],l,z[1])),e.quad(bt(z[0],c,z[1]),bt(S[0],c,S[1]),bt(g[0],s,g[1]),bt(b[0],s,b[1]))}function ze(e,o,t,n,s,a=s,c=.08){const l=t[0]-o[0],f=t[1]-o[1],d=Math.hypot(l,f);if(d<.01)return;const p=l/d,v=f/d,u=-v,r=p,h=.02,i=[o[0]-p*h,o[1]-v*h],w=[t[0]+p*h,t[1]+v*h],y=n*.5,b=n*.34,g=c*.42;e1(e,[[bt(i[0]-u*y,s,i[1]-r*y),bt(i[0]-u*y,s+g,i[1]-r*y),bt(i[0]+u*y,s+g,i[1]+r*y),bt(i[0]+u*y,s,i[1]+r*y)],[bt(w[0]-u*y,a,w[1]-r*y),bt(w[0]-u*y,a+g,w[1]-r*y),bt(w[0]+u*y,a+g,w[1]+r*y),bt(w[0]+u*y,a,w[1]+r*y)]]),e1(e,[[bt(i[0]-u*y,s+g,i[1]-r*y),bt(i[0]-u*b,s+c,i[1]-r*b),bt(i[0]+u*b,s+c,i[1]+r*b),bt(i[0]+u*y,s+g,i[1]+r*y)],[bt(w[0]-u*y,a+g,w[1]-r*y),bt(w[0]-u*b,a+c,w[1]-r*b),bt(w[0]+u*b,a+c,w[1]+r*b),bt(w[0]+u*y,a+g,w[1]+r*y)]])}function vo(e,o,t,n,s,a=[],c=n){const l=Bo(t),f=mo(l);if(l.length<3||Math.abs(f)<.1||s<=n)return;const d=f>0?l:[...l].reverse(),p=a.map(Bo).filter(r=>r.length>=3&&Math.abs(mo(r))>.05).map(r=>mo(r)<0?r:[...r].reverse());o.horizontal(d,s,!0,void 0,p),e.horizontal(d,n,!1,void 0,p);const v=n-c,u=(r,h)=>{const w=mo(r)>0===h?r:[...r].reverse();for(let y=0;y<w.length;y++){const b=w[y],g=w[(y+1)%w.length];Math.hypot(g[0]-b[0],g[1]-b[1])<1e-4||e.quad(bt(g[0],n,g[1]),bt(b[0],n,b[1]),bt(b[0],s,b[1]),bt(g[0],s,g[1]),0,v)}};u(d,!0);for(const r of p)u(r,!1)}function r3(e,o,t,n,s=[]){const a=Bo(t);if(a.length<3||Math.abs(mo(a))<.25)return;const c=Ko(a,!0),l=s.map(Bo).filter(f=>f.length>=3&&Math.abs(mo(f))>.1).map(f=>Ko(f,!1));for(let f=0;f<c.length;f++){const d=c[f],p=c[(f+1)%c.length],v=p[0]-d[0],u=p[1]-d[1],r=Math.hypot(v,u);if(r<.1)continue;const h=u/r,i=-v/r,w=(d[0]+p[0])*.5+h*.06,y=(d[1]+p[1])*.5+i*.06;v0(o,w,y,v/r,u/r,r+.16,.24,n-.06,n+.14)}if(l.length===0&&c3(c)){const[f,d]=ws(c),p=n+.12,v=n+.72,u=c.map(([h,i])=>[o0(h,f,.34),o0(i,d,.34)]),r=c.map(([h,i])=>{const w=h-f,y=i-d,b=Math.hypot(w,y)||1;return[h+w/b*.14,i+y/b*.14]});for(let h=0;h<c.length;h++){const i=(h+1)%c.length;e.quad(bt(r[i][0],p,r[i][1]),bt(r[h][0],p,r[h][1]),bt(u[h][0],v,u[h][1]),bt(u[i][0],v,u[i][1]))}e.horizontal(u,v,!0)}else vo(e,e,c,n+.02,n+.24,l)}function Sr(e,o,t,n,s,a,c,l,f,d,p,v=!0){const u=o(e.base.glass),r=o(e.base.timberDark),h=o(e.plaster);v0(u,t+c*.02,n+l*.02,s,a,d,.04,f+.04,f+p-.04),v0(r,t+c*.032,n+l*.032,s,a,d+.06,.05,f,f+.05),v0(r,t+c*.032,n+l*.032,s,a,d+.06,.05,f+p-.05,f+p);for(const i of[-.5,0,.5])v0(r,t+s*(i*d)+c*.035,n+a*(i*d)+l*.035,s,a,.045,.05,f+.04,f+p-.04);if(v0(h,t+c*.055,n+l*.055,s,a,d+.14,.11,f-.05,f+.01),v){const i=d*.44;for(const w of[-1,1]){const y=w*(d*.5+i*.5+.03);v0(r,t+s*y+c*.04,n+a*y+l*.04,s,a,i,.04,f+.02,f+p-.02)}}}function ms(e,o,t,n,s,a,c,l,f,d,p,v,u=.035){v0(t(e),n+l*(u*.5),s+f*(u*.5),a,c,p+.05,u,d-v*.5-.025,d+v*.5+.025),v0(t(o),n+l*(u+.012),s+f*(u+.012),a,c,p,.024,d-v*.5,d+v*.5)}function Oe(e,o,t,n,s,a,c=s,l=a){const f=t[0]-o[0],d=t[1]-o[1],p=Math.hypot(f,d);if(p<.16)return;const v=a-.08,u=l-.08;if(v<=s+.05||u<=c+.05)return;const r=Math.min(.06,p*.15),h=f/p,i=d/p,w=[o[0]+h*r,o[1]+i*r],y=[t[0]-h*r,t[1]-i*r],b=Math.max(.02,n-.22);re(e,w,y,b,s,v,c,u)}function zr(e,o){const t=Bo(e),n=Math.abs(mo(t));if(t.length<3||n<1)return null;const s=Ko(t,!0),a=s.length,c=[];for(let f=0;f<a;f++){const d=s[(f-1+a)%a],p=s[f],v=s[(f+1)%a],u=p[0]-d[0],r=p[1]-d[1],h=Math.hypot(u,r),i=v[0]-p[0],w=v[1]-p[1],y=Math.hypot(i,w);if(h<1e-4||y<1e-4)return null;const b=-r/h,g=u/h,z=-w/y,S=i/y,M=b+z,m=g+S,x=Math.hypot(M,m);if(x<.001)c.push([p[0]+b*o,p[1]+g*o]);else{const k=M/x,A=m/x,G=k*b+A*g,q=Fe(o/Math.max(.35,G),o*.5,o*2.4);c.push([p[0]+k*q,p[1]+A*q])}}if(mo(c)<Math.max(.25,n*.2))return null;for(const f of c)if(!Ce(f[0],f[1],s))return null;return c}function vs(e,o,t,n,s=.14){const a=n-.08;if(a<=t+.1)return;const c=zr(o,s)??zr(o,s*.65);if(c){vo(e,e,c,t,a);return}const l=Ko(Bo(o),!0);for(let f=0;f<l.length;f++){const d=l[f],p=l[(f+1)%l.length],v=p[0]-d[0],u=p[1]-d[1],r=Math.hypot(v,u);if(r<.6)continue;const h=-u/r,i=v/r,w=v/r,y=u/r,b=[d[0]+w*.2+h*s,d[1]+y*.2+i*s],g=[p[0]-w*.2+h*s,p[1]-y*.2+i*s];Ce((b[0]+g[0])*.5,(b[1]+g[1])*.5,l)&&re(e,b,g,.04,t,a)}}function i3(e,o,t,n,s,a,c,l){const f=Math.hypot(n,s)||1,d=n/f,v=s/f,u=-d,r=c*.5,h=l*.5,i=bt(o-v*r,a-h,t-u*r),w=bt(o+v*r,a-h,t+u*r),y=bt(o+v*r,a+h,t+u*r),b=bt(o-v*r,a+h,t-u*r);e.quadUV(i,w,y,b,[0,0],[1,0],[1,1],[0,1])}function $n(e,o,t,n,s,a,c,l,f,d,p=.024,v,u=.025){const r=Math.hypot(a,c)||1,h=a/r,i=c/r,w=i,y=-h;if(v){const b=Math.max(.014,p-.004);v0(o(v),n+h*(b*.5+.002),s+i*(b*.5+.002),w,y,f+u*2,b,l-d*.5-u,l+d*.5+u)}i3(o(e.sign(t)),n+h*p,s+i*p,h,i,l,f,d)}function l3(e,o,t,n,s,a,c){const l=Math.hypot(s,a)||1,f=s/l,d=a/l,p=-d,v=f,u=o(e.base.ironBlack),r=o(e.base.timberDark),h=1.65;for(const i of[-.72,.72]){const w=t+p*i,y=n+v*i;v0(u,w+f*.2,y+d*.2,p,v,.055,.06,c-.06,c+.44),v0(u,w-f*.22,y-d*.22,p,v,.055,.06,c-.06,c+.44),v0(u,w-f*.01,y-d*.01,p,v,.05,.48,c+.41,c+.46),v0(u,w+f*.02,y+d*.02,p,v,.045,.42,c+.61,c+.65),v0(u,w+f*.2,y+d*.2,p,v,.045,.045,c+.44,c+.63),G0(u,Pt(w-f*.22,c+.42,y-d*.22),Pt(w-f*.31,c+.86,y-d*.31),.022,.018,6)}v0(u,t,n,p,v,h-.16,.04,c+.38,c+.42);for(const i of[.18,.06,-.06,-.18])v0(r,t+f*i,n+d*i,p,v,h,.085,c+.44,c+.475);for(const[i,w]of[[-.24,.56],[-.27,.69],[-.3,.82]])v0(r,t+f*i,n+d*i,p,v,h,.045,c+w-.04,c+w+.04)}function kr(e,o,t,n,s,a,c=1.36,l=1.02,f=1.32){const d=o(e.greyBin),p=o(e.base.ironBlack),v=o(e.base.steel),u=l0(t,n),r=-a,h=s,i=.1;for(const b of[-c*.38,c*.38])for(const g of[-l*.36,l*.36]){const z=t+s*b+r*g,S=n+a*b+h*g;v0(p,z,S,s,a,.18,.08,u-.01,u+i*2)}const w=u+i*1.8,y=u+f-.14;v0(d,t,n,s,a,c,l,w,y,u),v0(d,t,n,s,a,c+.08,l+.08,y-.08,y+.02,u);for(const b of[-c*.28,0,c*.28])v0(d,t+s*b,n+a*b,s,a,.06,l+.05,w+.08,y-.08,u);v0(p,t,n,s,a,c+.04,l+.04,y+.02,y+.12),v0(p,t,n,s,a,c-.08,l-.14,y+.12,u+f);for(const b of[-1,1])v0(v,t+s*(b*(c*.5+.05)),n+a*(b*(c*.5+.05)),s,a,.08,.08,y-.24,y-.16)}function h3(e,o,t,n,s,a,c,l,f,d,p){const v=o(e.plaster),u=o(e.base.glass),r=o(e.base.timberDark),h=o(e.base.ironGreen),i=d*.5,w=f+p-i,y=10;for(let g=0;g<y;g++){const z=-i+d*g/y,S=-i+d*(g+1)/y,M=(z+S)*.5,m=Math.sqrt(Math.max(0,i*i-M*M)),x=S-z+.004;v0(u,t+s*M+c*.02,n+a*M+l*.02,s,a,x,.04,f+.03,w+m);const k=i+.07,A=Math.sqrt(Math.max(0,k*k-M*M));v0(v,t+s*M+c*.04,n+a*M+l*.04,s,a,x+.01,.06,w+m,w+A)}v0(v,t+c*.06,n+l*.06,s,a,d+.2,.12,f-.07,f+.02);for(const g of[-1,1])v0(r,t+s*(g*(i+.02))+c*.03,n+a*(g*(i+.02))+l*.03,s,a,.05,.05,f,w);const b=.065;for(const g of[-.72,-.36,0,.36,.72]){const z=g*i,S=w+Math.sqrt(Math.max(0,i*i-z*z))-.02;G0(h,Pt(t+s*z+c*b,f+.01,n+a*z+l*b),Pt(t+s*z+c*b,S,n+a*z+l*b),.012,.012,6)}for(const g of[f+.35,w])G0(h,Pt(t-s*i+c*b,g,n-a*i+l*b),Pt(t+s*i+c*b,g,n+a*i+l*b),.012,.012,6)}function qs(e,o,t,n,s,a,c,l,f,d,p,v=.22){const u=o(e.plaster),r=o(e.base.glass),h=o(e.base.ironBlack),i=o(e.base.timberDark),w=d*.5,y=Math.min(w,p*v),b=f+p-y,g=10;for(let z=0;z<g;z++){const S=-w+d*z/g,M=-w+d*(z+1)/g,m=(S+M)*.5,x=M-S+.004,k=m/w,A=b+y*Math.sqrt(Math.max(0,1-k*k));v0(h,t+s*m+c*.018,n+a*m+l*.018,s,a,x,.036,f+.02,A),v0(r,t+s*m+c*.032,n+a*m+l*.032,s,a,x,.022,f+.05,A-.03);const G=w+.08,q=m/G,P=b+(y+.08)*Math.sqrt(Math.max(0,1-q*q));v0(u,t+s*m+c*.048,n+a*m+l*.048,s,a,x+.012,.08,A,P)}for(const z of[-1,1])v0(u,t+s*(z*(w+.045))+c*.042,n+a*(z*(w+.045))+l*.042,s,a,.09,.075,f,b+.02),v0(i,t+s*(z*(w-.02))+c*.038,n+a*(z*(w-.02))+l*.038,s,a,.036,.035,f+.03,b);v0(i,t+c*.04,n+l*.04,s,a,.036,.035,f+.03,f+p-.04),v0(u,t+c*.06,n+l*.06,s,a,d+.2,.12,f-.055,f+.015),v0(h,t+c*.04,n+l*.04,s,a,d+.14,.04,f-.075,f-.055)}function f3(e,o){const t=Dc.planters.find(u=>u.id==="cervantes-east-north-thuja-planter");if(!t)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");const n=o(e.plaster),s=o(e.base.soil),[a,c]=t.s,l=t.wall*.5,f=t.o[0]-l,d=t.o[1]+l,p=(f+d)*.5,v=(u,r,h,i,w)=>{const y=ae(u[0],u[1]),b=ae(r[0],r[1]),g=l0(y[0],y[1]),z=l0(b[0],b[1]);re(h,y,b,i,g-.3,g+w,z-.3,z+w)};v([a,f],[c,f],n,t.wall,t.height),v([a,d],[c,d],n,t.wall,t.height),v([a+l,f-l],[a+l,d+l],n,t.wall,t.height),v([c-l,f-l],[c-l,d+l],n,t.wall,t.height),v([a+l,p],[c-l,p],s,Math.abs(f-d)-t.wall,t.height-.06)}function d3(e,o,t){const n=o(e.base.ironBlack),s=o(e.base.steel),[a,c]=go.wall.points,l=qo(go.wall.top),f=.26,d=Math.max(1,Math.round(l1/12)),p=(c[0]-a[0])/l1,v=(c[1]-a[1])/l1,u=Array.from({length:d+1},(S,M)=>{const m=M/d,x=o0(a[0],c[0],m),k=o0(a[1],c[1],m),A=f*.5;return{u:m*l1,g:l0(x,k),left:[x+v*A,k-p*A],right:[x-v*A,k+p*A]}}),r=(S,M,m,x,k,A)=>t.quadUV(bt(S[0],M-.3,S[1]),bt(x[0],k-.3,x[1]),bt(x[0],l,x[1]),bt(S[0],l,S[1]),[m,-.3],[A,-.3],[A,l-k],[m,l-M]);for(let S=0;S<d;S++){const M=u[S],m=u[S+1];r(m.left,m.g,m.u,M.left,M.g,M.u),r(M.right,M.g,M.u,m.right,m.g,m.u)}const h=u[0],i=u[d];r(h.left,h.g,0,h.right,h.g,f),r(i.right,i.g,0,i.left,i.g,f),ze(t,a,c,f+.08,l,l,.09);const w=Math.min(...u.map(S=>S.g))-.3;Oe(o(e.plaster),a,c,f,w,l);const y=zo.ax,b=zo.az,g=-zo.cx,z=-zo.cz;for(const S of[-2.5,-3.25,-4,-4.75,-5.5]){const[M,m]=_e(S,f*.5),k=l0(M,m)+.16,A=.24;v0(t,M+g*.01,m+z*.01,y,b,A+.07,.03,k-.035,k+A+.035),v0(n,M+g*.022,m+z*.022,y,b,A,.024,k,k+A);for(const G of[.33,.67])v0(s,M+g*.034,m+z*.034,y,b,A-.02,.014,k+A*G-.01,k+A*G+.01)}}function u3(e,o,t){const n=o(e.plaster),s=o(e.base.terracotta),a=go.gatehouse.ring,[c,l]=ws(a),f=l0(c,l),d=nn(a),p=f+go.gatehouse.height;vo(t,t,a,d-.3,p,[],f),vs(n,a,d-.3,p,.14);const v=Ko(Bo(a),!0);for(let u=0;u<v.length;u++){const r=v[u],h=v[(u+1)%v.length],i=h[0]-r[0],w=h[1]-r[1],y=Math.hypot(i,w),b=w/y,g=-i/y;v0(s,(r[0]+h[0])*.5+b*.05,(r[1]+h[1])*.5+g*.05,i/y,w/y,y+.16,.16,p-.14,p-.03),ze(t,r,h,.3,p,p,.1)}for(const u of To.windows){const r=a[u.face[0]],h=a[u.face[1]],i=h[0]-r[0],w=h[1]-r[1],y=Math.hypot(i,w),b=i/y,g=w/y;let z=w/y,S=-i/y;const M=o0(r[0],h[0],u.along),m=o0(r[1],h[1],u.along);(M-c)*z+(m-l)*S<0&&(z=-z,S=-S),h3(e,o,M,m,b,g,z,S,f+u.sill,u.width,u.height)}{const u=To.plaque,r=a[u.face[0]],h=a[u.face[1]],i=h[0]-r[0],w=h[1]-r[1],y=Math.hypot(i,w),b=i/y,g=w/y;let z=w/y,S=-i/y;const M=o0(r[0],h[0],u.along),m=o0(r[1],h[1],u.along);(M-c)*z+(m-l)*S<0&&(z=-z,S=-S),ms(e.base.ceramicWhite,e.base.ceramicBlue,o,M,m,b,g,z,S,f+u.y,u.width,u.height)}for(const u of To.wings){const r=u.from,h=u.to,i=l0(r[0],r[1]),w=l0(h[0],h[1]);re(t,r,h,u.thickness,i-.3,i+u.heights[0],w-.3,w+u.heights[1],Math.min(i,w)),ze(t,r,h,u.thickness+.06,i+u.heights[0],w+u.heights[1],.07),Oe(n,r,h,u.thickness,i-.3,i+u.heights[0],w-.3,w+u.heights[1])}{const[u,r]=To.plinth.at,[h,i]=To.plinth.face,w=Math.hypot(h,i)||1,y=h/w,b=i/w,g=-b,z=y,S=l0(u,r),M=To.plinth.width,m=To.plinth.height,x=To.plinth.depth;v0(t,u,r,g,z,M,x,S-.3,S+m,S),v0(n,u,r,g,z,M-.16,x-.16,S-.3,S+m-.06,S),v0(t,u,r,g,z,M+.08,x+.08,S+m,S+m+.06,S),$n(e,o,"picasso",u+y*(x*.5),r+b*(x*.5),y,b,S+m-.21,1.14,.24,.02,e.base.ceramicWhite,.012)}{const u=To.pillar,[r,h]=[-111.8,-64.1],[i,w]=u.face,y=Math.hypot(i,w)||1,b=i/y,g=w/y,z=-g,S=b,M=l0(r,h)+.22,m=.38,x=1.55;v0(n,r,h,z,S,m,m,M-.5,M+x,M),v0(n,r,h,z,S,m+.07,m+.07,M+x,M+x+.055,M);const k=r+b*(m*.5),A=h+g*(m*.5);ms(e.base.ironBlack,e.base.ceramicWhite,o,k,A,z,S,b,g,M+x*.68,m*.72,.22,.018),ms(e.base.ceramicWhite,e.disabledBlue,o,k,A,z,S,b,g,M+x*.48,m*.66,.13,.018)}{const u=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let q=0;q+1<u.length;q++){const P=u[q],T=u[q+1],E=l0(P[0],P[1]),R=l0(T[0],T[1]),W=E+2.05,D=R+2.05;re(t,P,T,.26,E-.35,W,R-.35,D,Math.min(E,R)),ze(t,P,T,.32,W,D,.07),Oe(n,P,T,.26,E-.35,W,R-.35,D)}const r=To.juanGrisMouth,[h,i]=r.plaque.face,w=-i,y=h,[b,g]=r.plaque.at,z=l0(b,g);$n(e,o,"juangris",b+h*.13,g+i*.13,h,i,z+r.plaque.y+.14,r.plaque.width,r.plaque.height,.025,e.base.ceramicWhite,.012);const[S,M]=r.planter.at,m=l0(S,M);v0(t,S,M,w,y,r.planter.width,r.planter.depth,m-.25,m+r.planter.height,m),v0(o(e.base.soil),S,M,w,y,r.planter.width-.14,r.planter.depth-.14,m+r.planter.height-.04,m+r.planter.height+.02);const[x,k]=r.cctv.at,A=l0(x,k),G=o(e.base.steel);G0(G,Pt(x,A-.2,k),Pt(x,A+r.cctv.poleHeight+.6,k),.025,.022,8),v0(o(e.base.painted),x+h*.1,k+i*.1,w,y,.14,.16,A+r.cctv.poleHeight+.48,A+r.cctv.poleHeight+.6)}{const u=o(e.base.ironBlack),r=o(e.base.glass),h=[-108.34,-73.47],i=.918,w=-.397,y=-.397,b=-.918,g=-y,z=-b,S=(U,J)=>[h[0]+i*U+y*J,h[1]+w*U+b*J],M=S(4,4.4),m=S(30.5,4.4),x=l0(M[0],M[1]),k=l0(m[0],m[1]);re(t,M,m,.26,x-.7,x+1.25,k-.7,k+1.25,Math.min(x,k)),ze(t,M,m,.32,x+1.25,k+1.25,.06),Oe(n,M,m,.26,x-.7,x+1.25,k-.7,k+1.25);const A=S(17.5,11.05),G=l0(A[0],A[1]),q=24,P=8.5,T=7.4;v0(t,A[0],A[1],i,w,q,P,G-1,G+T,G),v0(n,A[0],A[1],i,w,q-.32,P-.32,G-1,G+T-.1,G);const E=S(17.5-q*.5,6.8),R=S(17.5+q*.5,6.8),W=S(17.5-q*.5,15.3),D=S(17.5+q*.5,15.3),_=G+T+.42;for(const[U,J]of[[E,R],[R,D],[D,W],[W,E]])re(t,U,J,.3,G+T-.05,_),ze(t,U,J,.38,_,_,.07);const L=S(25.2,11.4),C=T+1.35;v0(t,L[0],L[1],i,w,7.2,7.6,G+T-.2,G+C,G),v0(t,L[0],L[1],i,w,7.46,7.86,G+C,G+C+.08,G);const B=S(22.6,6.8),H=l0(B[0],B[1]);v0(u,B[0]+g*.03,B[1]+z*.03,i,w,2.35,.08,H-.05,H+2.55),v0(t,B[0]+g*.08,B[1]+z*.08,i,w,2.65,.14,H+2.55,H+2.75),v0(u,B[0]+g*.03,B[1]+z*.03,i,w,1.85,.08,H+3.45,H+5.75),v0(r,B[0]+g*.05,B[1]+z*.05,i,w,1.68,.04,H+3.5,H+5.68),v0(t,B[0]+g*.34,B[1]+z*.34,i,w,2.25,.68,H+3.28,H+3.45);const N=[B[0]-i*1.05+g*.62,B[1]-w*1.05+z*.62],V=[B[0]+i*1.05+g*.62,B[1]+w*1.05+z*.62];G0(u,Pt(N[0],H+4.42,N[1]),Pt(V[0],H+4.42,V[1]),.022,.022,6);for(let U=0;U<=6;U++){const J=U/6,c0=o0(N[0],V[0],J),g0=o0(N[1],V[1],J);G0(u,Pt(c0,H+3.45,g0),Pt(c0,H+4.42,g0),.012,.012,5)}for(const U of[10.5,16.5]){const J=S(U,6.8);qs(e,o,J[0],J[1],i,w,g,z,G+4.15,1.25,1.35,.16)}}}function p3(e,o,t){const n=o(e.plaster),s=o(e.binDado),a=o(e.concrete),c=o(e.base.timberGreen),l=o(e.base.ironGreen),f=o(e.base.ironBlack),d=o(e.base.steel),p=o(e.base.lifeRing),v=o(e.base.glass),u=o(e.base.painted),r=Ue.binYard,h=r.front[0],i=r.front[1],w=r.northEnd[1],y=r.southEnd[1],b=r.roadFace[0],g=r.roadFace[1],z=l0((h[0]+i[0])*.5,(h[1]+i[1])*.5),S=z+2.65,M=r.thickness;vo(a,a,[h,i,w,b,g],z-.3,z+.02,[],z);{const[k,A]=_e(-11,-1.6),[G,q]=_e(-3,-1.6);re(f,[k,A],[G,q],.12,z-.02,z+.03)}const x=(k,A,G)=>{const q=Math.hypot(A[0]-k[0],A[1]-k[1])||1;return[k[0]+(A[0]-k[0])*G/q,k[1]+(A[1]-k[1])*G/q]};{const k=Math.hypot(i[0]-h[0],i[1]-h[1]),A=(i[0]-h[0])/k,G=(i[1]-h[1])/k,q=G,P=-A,T=r.doorway.at-r.doorway.width*.5,E=r.doorway.at+r.doorway.width*.5,R=z+r.doorway.height,W=x(h,i,T),D=x(h,i,E);re(t,h,W,M,z-.3,S,z-.3,S,z,t,s),re(t,D,i,M,z-.3,S,z-.3,S,z,t,s),re(t,W,D,M,R,S,R,S,z,t,s),ze(t,h,i,M+.06,S,S,.07),Oe(n,h,W,M,z-.3,S),Oe(n,D,i,M,z-.3,S),Oe(n,W,D,M,R,S);const _=x(h,i,r.doorway.at);v0(f,_[0],_[1],A,G,r.doorway.width,.08,z-.05,R);for(const C of[-1,1]){const B=C*(r.doorway.width*.25);v0(c,_[0]+A*B+q*.03,_[1]+G*B+P*.03,A,G,r.doorway.width*.48,.05,z+.02,R-.02),v0(d,_[0]+A*(C*.08)+q*.065,_[1]+G*(C*.08)+P*.065,A,G,.025,.035,z+.95,z+1.15)}const L=(C,B)=>{const[H,N]=x(h,i,C);return[H+q*(M*.5),N+P*(M*.5),z+B]};{const[C,B,H]=L(5.5,1.93);$n(e,o,"rubbish",C,B,q,P,H,.72,.92,.026,e.base.steel,.018)}{const[C,B,H]=L(7.6,1.69);$n(e,o,"moto-p",C,B,q,P,H,.54,.54,.022,e.base.ceramicWhite,.008)}{const[C,B,H]=L(8.9,1.28);v0(p,C+q*.09,B+P*.09,A,G,.37,.18,H-.38,H+.38),v0(v,C+q*.185,B+P*.185,A,G,.16,.02,H+.04,H+.24);const[N,V,U]=L(8.95,2.06);$n(e,o,"extintor",N,V,q,P,U,.26,.34,.022,e.base.ceramicWhite,.008)}for(const C of[6.3,7.35,8.4]){const[B,H]=x(h,i,C),N=l0(B,H),V=.76,U=.16,J=B+q*(M*.5),c0=H+P*(M*.5);v0(f,J+q*.009,c0+P*.009,A,G,V,.02,N+.005,N+U),v0(t,J+q*.02,c0+P*.02,A,G,V+.16,.032,N+U,N+U+.04);for(const g0 of[-1,1])v0(t,J+A*(g0*(V*.5+.045))+q*.02,c0+G*(g0*(V*.5+.045))+P*.02,A,G,.09,.032,N-.02,N+U+.04)}{const[C,B,H]=L(3.24,1.97);v0(u,C+q*.06,B+P*.06,A,G,.3,.12,H-.23,H+.23),v0(p,C+q*.115,B+P*.115,A,G,.2,.02,H-.15,H+.15)}{const[C,B]=x(h,i,9.1);v0(t,C+q*(M*.5+.25),B+P*(M*.5+.25),A,G,1,.5,z-.25,z+.45,z),v0(o(e.base.soil),C+q*(M*.5+.25),B+P*(M*.5+.25),A,G,.86,.36,z+.41,z+.46)}}{const k=Math.min(l0(i[0],i[1]),l0(w[0],w[1]));re(t,i,w,M,k-.3,S,k-.3,S,z,t,s),ze(t,i,w,M+.06,S,S,.07),Oe(n,i,w,M,k-.3,S)}{const k=l0(h[0],h[1]),A=l0(y[0],y[1]);re(t,h,y,M,k-.3,S,A-.3,S,z,s,t),ze(t,h,y,M+.06,S,S,.07),Oe(n,h,y,M,k-.3,S,A-.3,S)}{const k=b[0]-w[0],A=b[1]-w[1],G=Math.hypot(k,A),q=k/G,P=A/G,T=-P,E=q,R=[w[0]+T*.16,w[1]+E*.16],W=[b[0]+T*.16,b[1]+E*.16];re(s,R,W,.06,z-.05,Math.min(S,qo(go.wall.top)),z-.05,Math.min(S,qo(go.wall.top)),z,s,s);const[D,_]=_e(-.75,-.2);ms(e.base.ironBlack,e.base.ceramicWhite,o,D,_,q,P,T,E,z+1.45,.7,.68)}{const k=Math.hypot(g[0]-b[0],g[1]-b[1]),A=(g[0]-b[0])/k,G=(g[1]-b[1])/k,q=G,P=-A,T=Math.min(l0(b[0],b[1]),l0(g[0],g[1])),E=r.streetDoor,R=Math.max(.02,E.at-E.width*.5),W=Math.min(k-.02,E.at+E.width*.5),D=x(b,g,R),_=x(b,g,W),L=T+E.height;R>.05&&(re(t,b,D,M,T-.3,S,T-.3,S,z,t,s),Oe(n,b,D,M,T-.3,S)),k-W>.05&&(re(t,_,g,M,T-.3,S,T-.3,S,z,t,s),Oe(n,_,g,M,T-.3,S)),re(t,D,_,M,L,S,L,S,z,t,s),ze(t,b,g,M+.06,S,S,.07),Oe(n,D,_,M,L,S);const C=x(b,g,E.at);v0(f,C[0],C[1],A,G,E.width,.08,T-.05,L),v0(c,C[0]+q*(M*.5+.04),C[1]+P*(M*.5+.04),A,G,E.width+.1,.06,T+.02,L+.02);for(let V=-3;V<=3;V++){const U=V*(E.width/7);v0(l,C[0]+A*U+q*(M*.5+.075),C[1]+G*U+P*(M*.5+.075),A,G,.03,.018,T+.04,L)}const B=[b[0]-A*1.65+q*(M*.5+.09),b[1]-G*1.65+P*(M*.5+.09)],H=[g[0]-A*.35+q*(M*.5+.09),g[1]-G*.35+P*(M*.5+.09)];re(f,B,H,.14,L+.02,L+.14);for(const V of[-.52,.52])v0(d,C[0]+A*V+q*(M*.5+.08),C[1]+G*V+P*(M*.5+.08),A,G,.09,.08,L-.04,L+.09);const N=x(b,g,1.9);v0(u,N[0]+q*(M*.5+.04),N[1]+P*(M*.5+.04),A,G,.14,.08,T+1.15,T+1.38),v0(f,N[0]+q*(M*.5+.07),N[1]+P*(M*.5+.07),A,G,.16,.14,T+2.38,T+2.52)}{const k=h,A=[-41.6,30.35],G=l0(k[0],k[1]),q=l0(A[0],A[1]),P=2.05,T=1.55;re(t,k,A,.24,G-.3,G+P,q-.3,q+T,Math.min(G,q)),ze(t,k,A,.3,G+P,q+T,.07),Oe(n,k,A,.24,G-.3,G+P,q-.3,q+T);const E=A[0]-k[0],R=A[1]-k[1],W=Math.hypot(E,R),D=E/W,_=R/W,L=-_,C=D,B=o(e.base.pot),H=o(e.base.soil),N=o(e.leaf);N.seed=.65;for(let V=0;V<5;V++){const U=.14+V*.18,J=o0(k[0],A[0],U)+L*.2,c0=o0(k[1],A[1],U)+C*.2,p0=l0(J,c0)+1.05+V%2*.26;v0(B,J,c0,D,_,.2,.16,p0-.16,p0-.04),v0(B,J,c0,D,_,.26,.2,p0-.04,p0+.06),v0(H,J,c0,D,_,.21,.15,p0+.04,p0+.08),v0(N,J+L*.02,c0+C*.02,D,_,.24,.18,p0+.07,p0+.24)}}}function m3(e,o,t){const n=o(e.plaster),s=o(e.base.roof),a=o(e.maroonMetal),c=o(e.base.ironBlack),l=o(e.base.ironGreen),f=o(e.greyBin),d=o(e.base.steel),p=o(e.base.timberDark),v=o(e.base.timberBench),u=o(e.base.painted),r=Ue.recess.points,h=qo(Ue.recess.top);for(let i=0;i+1<r.length;i++){const w=r[i],y=r[i+1],b=l0(w[0],w[1]),g=l0(y[0],y[1]);re(t,w,y,Ue.recess.thickness,b-.3,h,g-.3,h,Math.min(b,g)),ze(t,w,y,Ue.recess.thickness+.06,h,h,.07)}{const i=r[0],w=r[1],y=w[0]-i[0],b=w[1]-i[1],g=Math.hypot(y,b),z=y/g,S=b/g,M=S,m=-z,x=[i[0]+z*.65+M*.34,i[1]+S*.65+m*.34],k=[w[0]-z*.75+M*.34,w[1]-S*.75+m*.34],A=l0(x[0],x[1])+.12,G=l0(k[0],k[1])+.12,q=.44;re(t,x,k,.42,A-.3,A+q,G-.3,G+q,Math.min(A,G)),ze(t,x,k,.5,A+q,G+q,.07),Oe(n,x,k,.42,A-.3,A+q,G-.3,G+q);for(const P of[.16,.22]){const T=i[0]+z*.155+M*P,E=i[1]+S*.155+m*P;G0(u,Pt(T,A-.1,E),Pt(T,h-.04,E),.02,.02,8)}}{const i=Ue.buildings[0],w=i.ring,y=qo(i.top),b=nn(w),[g,z]=ws(w),S=l0(g,z)+.12;vo(n,n,w,b-.3,y,[],S);const M=Ko(Bo(w),!0),m=M.map(([U,J])=>{const c0=U-g,g0=J-z,p0=Math.hypot(c0,g0)||1;return[U+c0/p0*.18,J+g0/p0*.18]}),x=M.map(([U,J])=>[o0(U,g,.32),o0(J,z,.32)]);vo(s,s,m,y-.06,y+.05);for(let U=0;U<m.length;U++){const J=(U+1)%m.length;s.quad(bt(m[J][0],y+.05,m[J][1]),bt(m[U][0],y+.05,m[U][1]),bt(x[U][0],y+.24,x[U][1]),bt(x[J][0],y+.24,x[J][1]))}s.horizontal(x,y+.24,!0);const k=w[3],A=w[2],G=A[0]-k[0],q=A[1]-k[1],P=Math.hypot(G,q),T=G/P,E=q/P,R=E,W=-T,D=Math.min(l0(k[0],k[1]),l0(A[0],A[1]))+.12,_=(U,J,c0,g0)=>{const p0=k[0]+T*U,q0=k[1]+E*U,F0=Math.min(D+c0,y-.16);v0(c,p0+R*.02,q0+W*.02,T,E,J+.08,.05,D,F0+.04,D),v0(a,p0+R*.036,q0+W*.036,T,E,J,.04,D+.02,F0,D),g0&&v0(c,p0+R*.058,q0+W*.058,T,E,.03,.02,D+.02,F0),ms(e.base.ironBlack,e.yellowBin,o,p0+T*(J*.26)+R*.055,q0+E*(J*.26)+W*.055,T,E,R,W,(D+F0)*.56,.18,.22,.018)};_(1.42,1.78,2.04,!0),_(3.38,.94,1.88,!1);const L=w[0],C=w[1],B=1.15,H=8,N=[.06,.35,.65,.94],V=[];for(const U of N){const J=[o0(k[0],A[0],U),o0(k[1],A[1],U)],c0=[o0(L[0],C[0],U),o0(L[1],C[1],U)],g0=[];for(let p0=0;p0<=H;p0++){const q0=p0/H,F0=y+.1+Math.sin(q0*Math.PI)*B;g0.push(Pt(o0(J[0],c0[0],q0),F0,o0(J[1],c0[1],q0)))}V.push(g0);for(let p0=0;p0<H;p0++)G0(l,g0[p0],g0[p0+1],.018,.018,6)}for(let U=1;U<H;U++)for(let J=0;J+1<V.length;J++)G0(l,V[J][U],V[J+1][U],.01,.01,5)}{const[i,w]=Ue.serviceGate.points,y=Math.min(l0(i[0],i[1]),l0(w[0],w[1]))+.12,b=y+Ue.serviceGate.height,g=w[0]-i[0],z=w[1]-i[1],S=Math.hypot(g,z),M=g/S,m=z/S,x=m,k=-M,A=(i[0]+w[0])*.5,G=(i[1]+w[1])*.5;v0(f,A,G,M,m,S,.08,y-.2,b),v0(c,A+x*.045,G+k*.045,M,m,.035,.025,y,b),v0(d,A+x*.045,G+k*.045,M,m,S+.06,.03,b-.05,b+.02)}{const i=Ue.buildings[1],w=i.ring,y=qo(i.top),b=nn(w),[g,z]=ws(w),S=l0(g,z)+.12;vo(n,n,w,b-.3,y,[],S);const M=Ko(Bo(w),!0);for(let D=0;D<M.length;D++)ze(n,M[D],M[(D+1)%M.length],.24,y,y,.06);const m=w[3],x=w[2],k=x[0]-m[0],A=x[1]-m[1],G=Math.hypot(k,A),q=k/G,P=A/G,T=P,E=-q,R=(m[0]+x[0])*.5,W=(m[1]+x[1])*.5;v0(c,R+T*.02,W+E*.02,q,P,.86,.04,S+.4,y-.25),v0(f,R+T*.036,W+E*.036,q,P,.78,.03,S+.44,y-.29)}{const[i,w]=Ue.slattedGate.points,y=l0(i[0],i[1]),b=l0(w[0],w[1]),g=Ue.slattedGate.height,z=w[0]-i[0],S=w[1]-i[1],M=Math.hypot(z,S),m=z/M,x=S/M,k=x,A=-m;re(p,i,w,.08,y-.3,y+g,b-.3,b+g);const G=4;for(let P=0;P<=G;P++){const T=P/G,E=o0(i[0],w[0],T),R=o0(i[1],w[1],T),W=o0(y,b,T);v0(c,E,R,m,x,.09,.14,W-.3,W+g+.04)}const q=15;for(let P=0;P<q;P++){const T=.12+P/q*(g-.2),E=[i[0]+k*.055,i[1]+A*.055],R=[w[0]+k*.055,w[1]+A*.055];re(v,E,R,.03,y+T,y+T+.09,b+T,b+T+.09)}}}function v3(e,o,t){const n=o(e.plaster),s=o(e.base.roof),a=o(e.base.terracotta),c=o(e.sandstone),l=o(e.concrete),f=o(e.base.ironBlack),d=o(e.base.ironGreen),p=o(e.base.steel),v=o(e.base.glass),u=o(e.base.timberDark),r=o(e.breezeBlock),h=Gc.buildings,i=S=>h.find(M=>M.id===S),w=Ue.hotelWing.ring,y=qo(Ue.hotelWing.top),b=nn(w);vo(t,s,w,b-.35,y,[],b),vs(n,w,b-.35,y,.14);{const S=w[2],M=w[1],m=M[0]-S[0],x=M[1]-S[1],k=Math.hypot(m,x),A=m/k,G=x/k,q=-G,P=A;v0(a,(S[0]+M[0])*.5+q*.08,(S[1]+M[1])*.5+P*.08,A,G,k+.2,.24,y-.14,y+.08);{const W=[S[0]+A*6+q*.14,S[1]+G*6+P*.14],D=[S[0]+A*27+q*.14,S[1]+G*27+P*.14],_=l0(W[0],W[1]),L=l0(D[0],D[1]);re(c,W,D,.26,_-.3,_+.72,L-.3,L+.72,Math.min(_,L)),ze(l,W,D,.32,_+.72,L+.72,.05)}const T=Ca.features.find(W=>W.id==="picasso-stone-plinth");if(T){const[W,D]=T.points,_=l0(W[0],W[1]),L=l0(D[0],D[1]);re(c,W,D,.24,_-.3,_+T.height,L-.3,L+T.height,Math.min(_,L)),ze(l,W,D,.3,_+T.height,L+T.height,.05)}{const W=Ca.ramp.ring,D=nn(W),_=D+Ca.ramp.rise,L=W[0],C=W[1],B=W[3],H=4;for(let U=0;U<H;U++){const J=U/H,c0=(U+1)/H,g0=o0(D+.16,_,c0),p0=[o0(L[0],C[0],J),o0(L[1],C[1],J)],q0=[o0(L[0],C[0],c0),o0(L[1],C[1],c0)],F0=[o0(B[0],W[2][0],c0),o0(B[1],W[2][1],c0)],V0=[o0(B[0],W[2][0],J),o0(B[1],W[2][1],J)];io(l,[bt(p0[0],g0,p0[1]),bt(V0[0],g0,V0[1]),bt(F0[0],g0,F0[1]),bt(q0[0],g0,q0[1])],0,D-.25)}const N=Pt(L[0],D+.96,L[1]),V=Pt(C[0],_+.96,C[1]);G0(f,N,V,.02,.02,8),G0(f,Pt(L[0],D+.52,L[1]),Pt(C[0],_+.52,C[1]),.014,.014,6);for(let U=0;U<=3;U++){const J=U/3,c0=o0(L[0],C[0],J),g0=o0(L[1],C[1],J),p0=o0(D,_,J);G0(f,Pt(c0,p0-.1,g0),Pt(c0,p0+.96,g0),.018,.018,6)}}const E=P,R=-q;for(const W of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const D=S[0]+A*W,_=S[1]+G*W,L=y-1.06,C=1.65,B=1.1,H=C*.5,N=B*.5;v0(t,D+q*.032,_+P*.032,A,G,C+.14,.06,L+N,L+N+.055),v0(t,D+q*.032,_+P*.032,A,G,C+.14,.06,L-N-.055,L-N);for(const J of[-1,1])v0(t,D+A*(J*(H+.035))+q*.032,_+G*(J*(H+.035))+P*.032,A,G,.07,.06,L-N,L+N);const V=D+q*.024,U=_+P*.024;r.quadUV(bt(V-E*H,L-N,U-R*H),bt(V+E*H,L-N,U+R*H),bt(V+E*H,L+N,U+R*H),bt(V-E*H,L+N,U-R*H),[0,0],[C,0],[C,B],[0,B])}{const _=l0(-18.6,36.2),L=5.25;v0(l,-18.6,36.2,A,G,.34,.34,_-.2,_+.18),G0(d,Pt(-18.6,_+.14,36.2),Pt(-18.6,_+1.4,36.2),.07,.056,8),G0(p,Pt(-18.6,_+1.38,36.2),Pt(-18.6,_+L,36.2),.054,.038,8);const C=Pt(-18.6+q*.85,_+L+.24,36.2+P*.85);G0(p,Pt(-18.6,_+L-.06,36.2),C,.024,.018,6),v0(f,C.x+q*.14,C.z+P*.14,A,G,.22,.36,C.y-.04,C.y+.06),v0(o(e.base.ceramicWhite),C.x+q*.14,C.z+P*.14,A,G,.16,.26,C.y-.06,C.y-.035)}}const g=i("6465301UF1366N_part2");if(g){const S=g.ring,M=nn(S),m=qo(3.15);vo(t,t,S,M-.35,m,[],M),vs(n,S,M-.35,m,.14);const x=Ko(Bo(S),!0),[k,A]=ws(x),G=x.map(([T,E])=>{const R=T-k,W=E-A,D=Math.hypot(R,W)||1;return[T+R/D*.34,E+W/D*.34]});vo(t,l,G,m-.18,m+.06);const q=S[7],P=S[0];G0(p,Pt(q[0],m+.95,q[1]),Pt(P[0],m+.95,P[1]),.02,.02,6);for(let T=0;T<=5;T++){const E=T/5,R=o0(q[0],P[0],E),W=o0(q[1],P[1],E);G0(p,Pt(R,m,W),Pt(R,m+.95,W),.016,.016,6)}if(x.length>=4){const T=x[2],E=x[3],R=E[0]-T[0],W=E[1]-T[1],D=Math.hypot(R,W)||1,_=R/D,L=W/D,C=W/D,B=-R/D;{const H=o0(T[0],E[0],.35),N=o0(T[1],E[1],.35),V=l0(H,N),U=1.56,J=2.08;v0(f,H+C*.018,N+B*.018,_,L,U+.08,.036,V-.05,V+J+.04),v0(p,H+C*.032,N+B*.032,_,L,U,.032,V+.01,V+J-.01);const c0=11;for(let g0=0;g0<c0;g0++){const p0=o0(-U*.46,U*.46,g0/(c0-1));v0(g0%2===0?o(e.base.painted):p,H+_*p0+C*.052,N+L*p0+B*.052,_,L,.045,.016,V+.03,V+J-.03)}v0(f,H+C*.058,N+B*.058,_,L,.024,.016,V+.02,V+J-.02),v0(f,H+_*.08+C*.068,N+L*.08+B*.068,_,L,.035,.03,V+.96,V+1.12)}{const H=o0(T[0],E[0],.78),N=o0(T[1],E[1],.78),V=l0(H,N),U=.72,J=.86,c0=V+.52;v0(f,H+C*.018,N+B*.018,_,L,U+.05,.034,c0-.025,c0+J+.025);for(let g0=0;g0<9;g0++){const p0=o0(c0+.05,c0+J-.05,g0/8);v0(p,H+C*.038,N+B*.038,_,L,U-.02,.022,p0-.018,p0+.018)}}}{const T=zo.ax,E=zo.az;kr(e,o,-10.1,49.2,T,E,1.38,1.04,1.34),kr(e,o,-9.1,50.6,T,E,1.38,1.04,1.34)}}const z=i("6465301UF1366N_part4");if(z){const S=z.ring,M=nn(S),m=qo(12.8);vo(t,l,S,M-.4,m,[],M),vs(n,S,M-.4,m,.16);const x=Ko(Bo(S),!0);for(let R=0;R<x.length;R++){const W=x[R],D=x[(R+1)%x.length];re(t,W,D,.32,m-.05,m+.55),ze(a,W,D,.4,m+.55,m+.55,.08)}const k=(R,W,D,_,L,C)=>{const B=W[0]-R[0],H=W[1]-R[1],N=Math.hypot(B,H),V=B/N,U=H/N,J=[qo(4.1),qo(6.95),qo(9.8)],c0=(N-1.6)/L;for(const q0 of J){const F0=(R[0]+W[0])*.5+D*(C*.5),V0=(R[1]+W[1])*.5+_*(C*.5);v0(t,F0,V0,V,U,N-.25,C,q0-.24,q0),v0(l,F0,V0,V,U,N-.4,C-.08,q0-.27,q0-.235);const rt=q0+.09,x0=q0+1.04,nt=R[0]+V*.3+D*(C-.06),ht=R[1]+U*.3+_*(C-.06),E0=W[0]-V*.3+D*(C-.06),b0=W[1]-U*.3+_*(C-.06);G0(p,Pt(nt,x0,ht),Pt(E0,x0,b0),.024,.024,6),G0(p,Pt(nt,rt,ht),Pt(E0,rt,b0),.016,.016,6);const ft=Math.floor((N-.6)/.28);for(let Y0=0;Y0<=ft;Y0++){const C0=Y0/ft,J0=o0(nt,E0,C0),j0=o0(ht,b0,C0),O=Y0%12===0?.02:.01;G0(p,Pt(J0,q0,j0),Pt(J0,x0,j0),O,O,4)}for(let Y0=0;Y0<=L;Y0++){const C0=.8+Y0*c0,J0=R[0]+V*C0+D*(C*.48),j0=R[1]+U*C0+_*(C*.48);if(v0(t,J0,j0,V,U,.2,C*.94,q0,q0+2.68),v0(n,J0,j0,V,U,.05,C*.75,q0+.06,q0+2.55),Y0<L){const O=.8+(Y0+.5)*c0,Y=R[0]+V*O,K=R[1]+U*O,e0=c0*.74;v0(l,Y+D*.018,K+_*.018,V,U,c0-.22,.035,q0,q0+2.64),v0(f,Y+D*.032,K+_*.032,V,U,e0+.04,.04,q0+.01,q0+2.24),v0(v,Y+D*.056,K+_*.056,V,U,e0-.04,.025,q0+.04,q0+2.19),v0(u,Y+D*.072,K+_*.072,V,U,e0+.06,.055,q0+2.18,q0+2.25),v0(u,Y+D*.072,K+_*.072,V,U,e0+.06,.055,q0,q0+.05);for(const m0 of[-.5,-.16,.16,.5])v0(u,Y+V*(m0*e0)+D*.074,K+U*(m0*e0)+_*.074,V,U,.052,.055,q0+.04,q0+2.2)}}}const g0=(R[0]+W[0])*.5+D*(C*.52),p0=(R[1]+W[1])*.5+_*(C*.52);v0(t,g0,p0,V,U,N-.15,C+.12,m-.26,m),v0(l,g0,p0,V,U,N-.3,C,m-.29,m-.255)},A=[-20.86,10.89],G=[11.55,48.76],q=Math.hypot(G[0]-A[0],G[1]-A[1]);k(A,G,-37.87/q,(G[0]-A[0])/q,11,1.65);const P=[-20,10.16],T=[-9.34,1.2],E=Math.hypot(T[0]-P[0],T[1]-P[1]);k(P,T,(T[1]-P[1])/E,-10.66/E,3,1.35)}}function g3(e,o,t){const n=o(e.plaster),s=o(e.base.terracotta),a=o(e.base.ironBlack),c=o(e.base.steel),l=o(e.base.painted),f=o(e.base.timberDark),d=o(e.base.awning);{const[p,v]=In.tower.centre,u=In.tower.turn*Math.PI/180,r=Math.cos(u),h=Math.sin(u),i=qo(In.tower.top),w=l0(p,v),y=w-.55,b=2.7*.5,g=2.15*.5,z=(E,R,W)=>[p+E*r-R*h,W,v+E*h+R*r],S=[[-1,-1],[1,-1],[1,1],[-1,1]],M=S.map(([E,R])=>z(E*b,R*b,y)),m=S.map(([E,R])=>z(E*g,R*g,i));for(let E=0;E<4;E++){const R=(E+1)%4;t.quadUV(M[R],M[E],m[E],m[R],[0,y-w],[2.7,y-w],[2.42,i-w],[.28,i-w])}t.quad(m[0],m[3],m[2],m[1]),t.quad(M[0],M[1],M[2],M[3]),v0(n,p,v,r,h,1.85,1.85,y,i-.12,w),v0(t,p,v,r,h,2.3,2.3,i-.16,i+.06);const x=i-1.56,k=i-.34,A=((x+k)*.5-y)/(i-y),G=o0(b,g,A),q=[{nx:h,nz:-r,tx:r,tz:h},{nx:r,nz:h,tx:-h,tz:r},{nx:-h,nz:r,tx:-r,tz:-h},{nx:-r,nz:-h,tx:h,tz:-r}];for(const E of q)for(const R of[-.36,0,.36]){const W=p+E.nx*(G+.012)+E.tx*R,D=v+E.nz*(G+.012)+E.tz*R;v0(a,W+E.nx*.008,D+E.nz*.008,E.tx,E.tz,.13,.036,x,k);for(const _ of[-1,1])v0(t,W+E.tx*(_*.088)+E.nx*.032,D+E.tz*(_*.088)+E.nz*.032,E.tx,E.tz,.048,.075,x-.04,k+.04);v0(t,W+E.nx*.034,D+E.nz*.034,E.tx,E.tz,.224,.078,k,k+.05),v0(t,W+E.nx*.034,D+E.nz*.034,E.tx,E.tz,.224,.078,x-.05,x)}const P=i+2.85;v0(c,p,v,r,h,.24,.24,i+.04,i+.12),G0(c,Pt(p,i+.06,v),Pt(p,P,v),.032,.018,8);const T=(E,R,W,D,_)=>{const L=-W,C=R;G0(c,Pt(p-R*D*.4,E,v-W*D*.4),Pt(p+R*D*.6,E,v+W*D*.6),.014,.012,6);for(let B=0;B<_;B++){const H=B/(_-1),N=p+R*o0(-D*.38,D*.56,H),V=v+W*o0(-D*.38,D*.56,H),U=o0(.44,.19,H);G0(c,Pt(N-L*U,E,V-C*U),Pt(N+L*U,E,V+C*U),.009,.009,5)}};T(i+1.88,r,h,1.35,6),T(i+2.58,-h,r,1.05,5)}{const p=b1.ninetyMiles,v=p.ring,u=qo(p.top),r=nn(v);vo(t,t,v,r-.55,u,[],r),vs(n,v,r-.55,u,.14);const h=Ko(Bo(v),!0);for(let E=0;E<h.length;E++){const R=h[E],W=h[(E+1)%h.length];ze(t,R,W,.28,u,u,.08)}const i=v[0],w=v[1],y=w[0]-i[0],b=w[1]-i[1],g=Math.hypot(y,b),z=y/g,S=b/g,[M,m]=ws(v);let x=b/g,k=-y/g;((i[0]+w[0])*.5-M)*x+((i[1]+w[1])*.5-m)*k<0&&(x=-x,k=-k);const A=b1.sign,G=i[0]+z*A.along,q=i[1]+S*A.along;$n(e,o,"90miles",G,q,x,k,u-A.below-A.height*.5,A.width,A.height,.032,e.base.ironBlack,.02);const P=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],T=[2.45,2.2,2];for(let E=0;E+1<P.length;E++){const R=P[E],W=P[E+1],D=l0(R[0],R[1]),_=l0(W[0],W[1]),L=T[E];re(t,R,W,.26,D-.55,D+L,_-.55,_+L,Math.min(D,_)),ze(t,R,W,.32,D+L,_+L,.07),Oe(n,R,W,.26,D-.55,D+L,_-.55,_+L);const C=W[0]-R[0],B=W[1]-R[1],H=Math.hypot(C,B),N=C/H,V=B/H,U=V,J=-N,c0=(R[0]+W[0])*.5,g0=(R[1]+W[1])*.5,p0=(D+_)*.5;if(E===0){v0(a,c0+U*.132,g0+J*.132,N,V,1.42,.045,p0-.08,p0+2.1);for(const ht of[-1,1])v0(l,c0+N*(ht*.33)+U*.15,g0+V*(ht*.33)+J*.15,N,V,.62,.036,p0-.02,p0+2.04);v0(t,c0+U*.165,g0+J*.165,N,V,1.56,.075,p0+2.1,p0+2.2);const q0=1.45,F0=.98,V0=[c0-N*q0+U*.14,g0-V*q0+J*.14],rt=[c0+N*q0+U*.14,g0+V*q0+J*.14],x0=[rt[0]+U*F0,rt[1]+J*F0],nt=[V0[0]+U*F0,V0[1]+J*F0];io(d,[bt(V0[0],p0+2.38,V0[1]),bt(rt[0],p0+2.38,rt[1]),bt(x0[0],p0+2.04,x0[1]),bt(nt[0],p0+2.04,nt[1])],.055),re(d,nt,x0,.035,p0+1.88,p0+2.04),G0(a,Pt(nt[0],p0+2,nt[1]),Pt(x0[0],p0+2,x0[1]),.018,.018,6);for(const[ht,E0]of[[V0,nt],[rt,x0]])G0(a,Pt(ht[0],p0+2.06,ht[1]),Pt(E0[0],p0+2,E0[1]),.014,.014,6),G0(a,Pt(ht[0],p0+1.72,ht[1]),Pt(E0[0],p0+2,E0[1]),.012,.012,6)}else E===1&&(v0(a,c0+U*.132,g0+J*.132,N,V,1.08,.05,p0-.08,p0+1.92),v0(f,c0+U*.15,g0+J*.15,N,V,.98,.04,p0-.02,p0+1.88))}}{const p=b1.gardenWall,v=p.points;for(let u=0;u+1<v.length;u++){const r=v[u],h=v[u+1],i=l0(r[0],r[1]),w=l0(h[0],h[1]);re(t,r,h,p.thickness,i-.45,i+p.height,w-.45,w+p.height,Math.min(i,w)),ze(t,r,h,p.thickness+.06,i+p.height,w+p.height,.07),Oe(n,r,h,p.thickness,i-.45,i+p.height,w-.45,w+p.height)}for(const u of[v[0],v[v.length-1]]){const r=l0(u[0],u[1]);v0(t,u[0],u[1],1,0,.34,.34,r-.45,r+p.height+.12,r),v0(s,u[0],u[1],1,0,.4,.4,r+p.height+.12,r+p.height+.18)}}}function w3(e,o,t){const n=o(e.plaster),s=o(e.base.terracotta),a=o(e.concrete),c=o(e.sandstone),l=o(e.base.ironGreen),f=o(e.base.ironBlack),d=o(e.base.painted);{const v=In.eastTerrace,u=v.ring,r=[u[2],u[1],u[0]];for(let D=0;D+1<r.length;D++){const _=r[D],L=r[D+1],C=Math.hypot(L[0]-_[0],L[1]-_[1]),B=Math.max(1,Math.round(C/5));for(let H=0;H<B;H++){const N=[o0(_[0],L[0],H/B),o0(_[1],L[1],H/B)],V=[o0(_[0],L[0],(H+1)/B),o0(_[1],L[1],(H+1)/B)],U=l0(N[0],N[1]),J=l0(V[0],V[1]);re(t,N,V,v.wallThickness,U-.35,U+v.wallHeight,J-.35,J+v.wallHeight,Math.min(U,J)),ze(s,N,V,v.wallThickness+.08,U+v.wallHeight,J+v.wallHeight,.07),Oe(n,N,V,v.wallThickness,U-.35,U+v.wallHeight,J-.35,J+v.wallHeight)}}const h=nn(u);vo(a,a,u,h-.3,h+.14);const i=Gc.buildings.find(D=>D.id==="6465801UF1366N_part3"),w=u[3],y=u[4],g=(l0(w[0],w[1])+l0(y[0],y[1]))*.5+3.6;if(i){const D=nn(i.ring);vo(t,t,i.ring,D-.35,g,[],D),vs(n,i.ring,D-.35,g,.14)}const z=y[0]-w[0],S=y[1]-w[1],M=Math.hypot(z,S),m=z/M,x=S/M,k=-x,A=m,G=1.8,q=.2,P=[w[0]-m*.2,w[1]-x*.2],T=[y[0]+m*.2,y[1]+x*.2],E=[T[0]+k*G,T[1]+A*G],R=[P[0]+k*G,P[1]+A*G];io(n,[bt(P[0],g,P[1]),bt(R[0],g,R[1]),bt(E[0],g,E[1]),bt(T[0],g,T[1])],q);const W=g-q;for(let D=.9;D<=M-.5;D+=2.6){const _=[w[0]+m*D-k*.08,w[1]+x*D-A*.08],L=[w[0]+m*D+k*(G-.14),w[1]+x*D+A*(G-.14)];re(n,_,L,.22,W-.34,W+.02,W-.22,W+.02)}}const p=tn(34.65,-2.78);{const v=lc.points,u=[v[0],v[1],p],r=lc.thickness,h=(i,w,y,b,g,z,S)=>{const M=l0(i[0],i[1])+.12,m=i[0]+b*(r*.5),x=i[1]+g*(r*.5);v0(f,m+b*.012,x+g*.012,w,y,z+.08,.03,M-.04,M+S+.04),v0(t,m+b*.04,x+g*.04,w,y,z+.22,.075,M+S+.03,M+S+.13);for(const k of[-1,1]){v0(t,m+w*(k*(z*.5+.065))+b*.038,x+y*(k*(z*.5+.065))+g*.038,w,y,.09,.07,M-.04,M+S+.06);const A=m+w*(k*z*.25)+b*.025,G=x+y*(k*z*.25)+g*.025;v0(d,A,G,w,y,z*.47,.035,M,M+S);for(const[q,P]of[[.14,S*.44],[S*.52,S-.14]])v0(f,A+b*.018,G+g*.018,w,y,z*.34,.012,M+q,M+P),v0(d,A+b*.022,G+g*.022,w,y,z*.3,.014,M+q+.025,M+P-.025)}v0(f,m+b*.044,x+g*.044,w,y,.018,.012,M,M+S)};for(let i=0;i+1<u.length;i++){const w=u[i],y=u[i+1],b=y[0]-w[0],g=y[1]-w[1],z=Math.hypot(b,g),S=b/z,M=g/z,m=M,x=-S,k=Math.max(2,Math.round(z/4.2));for(let A=0;A<k;A++){const G=[o0(w[0],y[0],A/k),o0(w[1],y[1],A/k)],q=[o0(w[0],y[0],(A+1)/k),o0(w[1],y[1],(A+1)/k)],P=l0((G[0]+q[0])*.5,(G[1]+q[1])*.5),T=i===1&&A===k-1?2.38:i===1?2.22:2.12,E=P+T,R=Math.min(l0(G[0],G[1]),l0(q[0],q[1]));re(t,G,q,r,R-.45,E,R-.45,E,R),ze(t,G,q,r+.08,E,E,.08),Oe(n,G,q,r,R-.45,E);const W=l0(G[0],G[1]);v0(t,G[0]+m*.09,G[1]+x*.09,S,M,.38,r+.2,W-.45,E+.1,W),v0(t,G[0]+m*.09,G[1]+x*.09,S,M,.44,r+.26,E+.1,E+.16)}if(i===u.length-2){const A=l0(y[0],y[1]),G=2.46;v0(t,y[0]+m*.08,y[1]+x*.08,S,M,.46,r+.24,A-.45,A+G,A),v0(t,y[0]+m*.08,y[1]+x*.08,S,M,.52,r+.3,A+G,A+G+.08,A);const q=[y[0]-m*4.2,y[1]-x*4.2],P=l0(q[0],q[1]);re(t,y,q,.28,A-.45,A+2.25,P-.45,P+2.25,Math.min(A,P)),ze(t,y,q,.34,A+2.25,P+2.25,.07),Oe(n,y,q,.28,A-.45,A+2.25,P-.45,P+2.25)}i===1&&(h([o0(w[0],y[0],.72),o0(w[1],y[1],.72)],S,M,m,x,1.62,1.98),h([o0(w[0],y[0],.28),o0(w[1],y[1],.28)],S,M,m,x,1.5,1.88))}}{const v=tn(35.65,-2.92),u=[p,v,[23.2,98.8],[18.5,99.6],[11.5,102]],r=.78,h=1.38;for(let i=0;i+1<u.length;i++){const w=u[i],y=u[i+1],b=l0(w[0],w[1]),g=l0(y[0],y[1]),z=Math.min(b,g);re(c,w,y,.34,b-.4,b+r,g-.4,g+r,z),ze(a,w,y,.4,b+r,g+r,.06);const S=Math.hypot(y[0]-w[0],y[1]-w[1]),M=b+r+.06+h,m=g+r+.06+h,x=b+r+.14,k=g+r+.14;G0(l,Pt(w[0],M,w[1]),Pt(y[0],m,y[1]),.022,.022,6),G0(l,Pt(w[0],x,w[1]),Pt(y[0],k,y[1]),.018,.018,6);const A=Math.max(1,Math.round(S/2.2));for(let q=0;q<=A;q++){const P=q/A,T=o0(w[0],y[0],P),E=o0(w[1],y[1],P),R=o0(b+r+.04,g+r+.04,P),W=o0(M+.04,m+.04,P);v0(l,T,E,1,0,.055,.055,R,W)}const G=Math.max(2,Math.floor(S/.15));for(let q=1;q<G;q++){const P=q/G,T=o0(w[0],y[0],P),E=o0(w[1],y[1],P),R=o0(x,k,P),W=o0(M,m,P);G0(l,Pt(T,R,E),Pt(T,W,E),.01,.01,4)}}}}function x3(e,o,t){const n=o(e.plaster),s=o(e.base.roof),a=o(e.base.terracotta),c=o(e.concrete),l=o(e.greyBin),f=o(e.base.glass),d=o(e.base.timberDark),p=o(e.base.timber),v=o(e.azulejo),u=o(e.base.ironBlack),r=o(e.base.ironGreen),h=o(e.base.steel),i=o(e.base.lawn),w=Gc.buildings;for(const y of w){if(!y.floors||y.floors<=0||!y.ring||y.ring.length<3||n3.has(y.id)||s3.has(y.id))continue;const b=Bo(y.ring);if(b.length<3||Math.abs(mo(b))<1)continue;const[g,z,S,M]=jc(b),[m,x]=ws(b),k=m>=-118&&S>=-118,A=m>=-136&&x<=-25;if(!k&&!A||g>44||M<-85||z>106)continue;const G=nn(b),q=l0(m,x),P=y.floors>=5,T=y.id==="6364501UF1366S_part5",E=y.id==="6365201UF1366N_part2",R=y.id==="6265501UF1366N_part4",W=y.id==="6265501UF1366N_part5",D=P?Fe(y.floors,5,11)*3.05:R?3.45:y.floors===1?3.25:6.15,_=q+D,L=T||R||W,C=R||W||T||E||P,B=C?t:n;if(vo(B,P?c:L?B:s,b,G-.45,_,y.holes??[],G),C&&vs(n,b,G-.45,_,.14),P){const H=Ko(b,!0);for(let N=0;N<H.length;N++){const V=H[N],U=H[(N+1)%H.length];re(t,V,U,.34,_-.05,_+.7),ze(t,V,U,.4,_+.7,_+.7,.07);const J=U[0]-V[0],c0=U[1]-V[1],g0=Math.hypot(J,c0);if(g0<4.5)continue;const p0=J/g0,q0=c0/g0,F0=c0/g0,V0=-J/g0,rt=Math.min(y.floors,10),x0=1.25,nt=Math.max(2,Math.floor((g0-1.2)/3.8)),ht=(g0-1.2)/nt;for(let E0=1;E0<rt;E0++){const b0=q+E0*3.05;v0(t,(V[0]+U[0])*.5+F0*(x0*.5),(V[1]+U[1])*.5+V0*(x0*.5),p0,q0,g0-.5,x0,b0-.2,b0+.04),v0(c,(V[0]+U[0])*.5+F0*(x0*.5),(V[1]+U[1])*.5+V0*(x0*.5),p0,q0,g0-.65,x0-.08,b0-.23,b0-.195);const ft=V[0]+p0*.45+F0*(x0-.06),Y0=V[1]+q0*.45+V0*(x0-.06),C0=U[0]-p0*.45+F0*(x0-.06),J0=U[1]-q0*.45+V0*(x0-.06);G0(h,Pt(ft,b0+1.04,Y0),Pt(C0,b0+1.04,J0),.022,.022,5),G0(h,Pt(ft,b0+.12,Y0),Pt(C0,b0+.12,J0),.015,.015,5);const j0=Math.max(4,Math.floor((g0-.9)/.55));for(let O=0;O<=j0;O++){const Y=O/j0,K=o0(ft,C0,Y),e0=o0(Y0,J0,Y);G0(h,Pt(K,b0+.04,e0),Pt(K,b0+1.04,e0),.011,.011,4)}for(let O=0;O<=nt;O++){const Y=.6+O*ht;if(v0(t,V[0]+p0*Y+F0*(x0*.48),V[1]+q0*Y+V0*(x0*.48),p0,q0,.18,x0*.92,b0+.04,b0+2.86),O<nt){const K=.6+(O+.5)*ht,e0=V[0]+p0*K,m0=V[1]+q0*K,X=ht*.72;v0(c,e0+F0*.016,m0+V0*.016,p0,q0,ht-.2,.032,b0+.04,b0+2.8),v0(u,e0+F0*.03,m0+V0*.03,p0,q0,X,.036,b0+.06,b0+2.26),v0(f,e0+F0*.052,m0+V0*.052,p0,q0,X-.08,.024,b0+.1,b0+2.22),v0(d,e0+F0*.066,m0+V0*.066,p0,q0,X+.04,.045,b0+2.2,b0+2.27);for(const d0 of[-.5,0,.5])v0(d,e0+p0*(d0*X)+F0*.066,m0+q0*(d0*X)+V0*.066,p0,q0,.05,.045,b0+.08,b0+2.22)}}}}}else{const H=Ko(b,!0);if(L)for(let N=0;N<H.length;N++){const V=H[N],U=H[(N+1)%H.length];re(t,V,U,.28,_-.05,_+.34),ze(t,V,U,.34,_+.34,_+.34,.07)}else r3(s,a,b,_,y.holes??[]);for(let N=0;N<H.length;N++){if(T&&(N===4||N===8||N===19)||E&&(N===0||N===6)||R||W)continue;const V=H[N],U=H[(N+1)%H.length],J=U[0]-V[0],c0=U[1]-V[1],g0=Math.hypot(J,c0);if(g0<3.6)continue;const p0=(V[0]+U[0])*.5,q0=(V[1]+U[1])*.5;if(p0<-122||p0>34||q0<-75||q0>92)continue;const F0=J/g0,V0=c0/g0,rt=c0/g0,x0=-J/g0,nt=l0(p0,q0),ht=Math.min(3,Math.max(1,Math.floor((g0-1.2)/3.4)));for(let E0=0;E0<ht;E0++){const b0=(E0+.5)/ht,ft=o0(V[0],U[0],b0),Y0=o0(V[1],U[1],b0),C0=l0(ft,Y0);Sr(e,o,ft,Y0,F0,V0,rt,x0,C0+1.05,1.05,1.2,!0),y.floors>=2&&Sr(e,o,ft,Y0,F0,V0,rt,x0,C0+3.95,1.05,1.2,!0)}g0>5&&N===0&&ms(e.base.timberDark,e.base.ceramicWhite,o,V[0]+F0*.75,V[1]+V0*.75,F0,V0,rt,x0,nt+1.55,.24,.18,.025)}if(R){const N=H[0],V=H[1],U=V[0]-N[0],J=V[1]-N[1],c0=Math.hypot(U,J)||1,g0=U/c0,p0=J/c0,q0=J/c0,F0=-U/c0;{const V0=o0(N[0],V[0],.84),rt=o0(N[1],V[1],.84),x0=l0(V0,rt),nt=1.02,ht=2.08;v0(u,V0+q0*.02,rt+F0*.02,g0,p0,nt+.08,.04,x0-.05,x0+ht+.04),v0(p,V0+q0*.036,rt+F0*.036,g0,p0,nt,.04,x0,x0+ht);for(const E0 of[-.46,0,.46])v0(d,V0+g0*(E0*nt)+q0*.056,rt+p0*(E0*nt)+F0*.056,g0,p0,.045,.018,x0+.02,x0+ht-.02);v0(h,V0-g0*.36+q0*.068,rt-p0*.36+F0*.068,g0,p0,.03,.035,x0+.98,x0+1.12),ms(e.base.ironBlack,e.base.ceramicWhite,o,V0-g0*.72,rt-p0*.72,g0,p0,q0,F0,x0+1.56,.22,.16,.02),v0(u,V0-g0*.72+q0*.08,rt-p0*.72+F0*.08,g0,p0,.14,.14,x0+1.78,x0+2.04)}{const V0=o0(N[0],V[0],.48),rt=o0(N[1],V[1],.48);qs(e,o,V0,rt,g0,p0,q0,F0,l0(V0,rt)+1.02,1.56,1.16,.16);const x0=o0(N[0],V[0],.16),nt=o0(N[1],V[1],.16);qs(e,o,x0,nt,g0,p0,q0,F0,l0(x0,nt)+1.04,.9,1.08,.24)}{const V0=o0(N[0],V[0],.52)-q0*1.4,rt=o0(N[1],V[1],.52)-F0*1.4,x0=2.45;v0(t,V0,rt,g0,p0,3.6,3.2,_-.1,_+x0,q),v0(n,V0,rt,g0,p0,3.3,2.9,_-.1,_+x0-.08,q),v0(t,V0,rt,g0,p0,3.74,3.34,_+x0,_+x0+.07,q),qs(e,o,V0+q0*1.6,rt+F0*1.6,g0,p0,q0,F0,_+.72,.78,1.02,.32)}if(H.length>=8){const V0=H[7],rt=H[0],x0=rt[0]-V0[0],nt=rt[1]-V0[1],ht=Math.hypot(x0,nt)||1,E0=x0/ht,b0=nt/ht,ft=nt/ht,Y0=-x0/ht,C0=(V0[0]+rt[0])*.5,J0=(V0[1]+rt[1])*.5;qs(e,o,C0,J0,E0,b0,ft,Y0,l0(C0,J0)+1.05,1.15,1.12,.22)}}if(W)for(let N=0;N<H.length;N++){const V=H[N],U=H[(N+1)%H.length],J=U[0]-V[0],c0=U[1]-V[1],g0=Math.hypot(J,c0);if(g0<3)continue;const p0=J/g0,q0=c0/g0,F0=c0/g0,V0=-J/g0;if(F0<.25&&V0>-.25)continue;const rt=(V[0]+U[0])*.5,x0=(V[1]+U[1])*.5,nt=l0(rt,x0);qs(e,o,rt,x0,p0,q0,F0,V0,nt+3.85,1.05,1.18,.24)}if(E){const N=ds.southGableWall,[V,U]=N.wallStart,[J,c0]=N.wallEnd,g0=J-V,p0=c0-U,q0=Math.hypot(g0,p0)||1,F0=g0/q0,V0=p0/q0,rt=p0/q0,x0=-g0/q0,nt=-rt,ht=-x0,E0=o(e.base.painted),b0=N.window,ft=o0(V,J,b0.t),Y0=o0(U,c0,b0.t),C0=l0(ft,Y0),J0=b0.width*.5,j0=C0+b0.sillHeight,O=C0+b0.springHeight,Y=b0.archTopHeight-b0.springHeight,K=10;for(let X=0;X<K;X++){const d0=-J0+b0.width*X/K,S0=-J0+b0.width*(X+1)/K,w0=(d0+S0)*.5,y0=S0-d0+.004,k0=w0/J0,$0=O+Y*Math.sqrt(Math.max(0,1-k0*k0));v0(f,ft+F0*w0+rt*.015,Y0+V0*w0+x0*.015,F0,V0,y0,.03,j0+.01,$0);const L0=J0+.07,st=w0/L0,ot=O+(Y+.08)*Math.sqrt(Math.max(0,1-st*st));v0(t,ft+F0*w0+rt*.025,Y0+V0*w0+x0*.025,F0,V0,y0+.012,.05,$0,ot)}v0(t,ft+rt*.045,Y0+x0*.045,F0,V0,b0.width+.14,.09,j0-.05,j0+.01);const e0=b0.grilleDepth,m0=O+.04;for(let X=0;X<b0.verticalBars;X++){const d0=o0(-J0,J0,X/(b0.verticalBars-1)),S0=ft+F0*d0+rt*e0,w0=Y0+V0*d0+x0*e0;G0(u,Pt(S0,j0+.01,w0),Pt(S0,m0,w0),.01,.01,6)}for(let X=0;X<b0.horizontalBars;X++){const d0=o0(j0+.06,m0-.06,X/(b0.horizontalBars-1));G0(u,Pt(ft-F0*(J0+.015)+rt*e0,d0,Y0-V0*(J0+.015)+x0*e0),Pt(ft+F0*(J0+.015)+rt*e0,d0,Y0+V0*(J0+.015)+x0*e0),.011,.011,6)}for(const X of[-1,1])for(const d0 of[j0+.12,m0-.1]){const S0=ft+F0*(X*J0),w0=Y0+V0*(X*J0);G0(u,Pt(S0,d0,w0),Pt(S0+rt*e0,d0,w0+x0*e0),.009,.009,5)}{const X=o0(V,J,.91),d0=o0(U,c0,.91),S0=l0(X,d0),w0=S0+.44,y0=S0+1.04;v0(E0,X+rt*.011,d0+x0*.011,F0,V0,.44,.022,w0-.01,y0+.01),v0(u,X+rt*.014,d0+x0*.014,F0,V0,.38,.024,w0+.025,y0-.025),v0(E0,X+rt*.018,d0+x0*.018,F0,V0,.35,.028,w0+.038,y0-.038),v0(h,X-F0*.12+rt*.033,d0-V0*.12+x0*.033,F0,V0,.03,.01,(w0+y0)*.5-.028,(w0+y0)*.5+.028)}{const X=N.downpipe,d0=o0(V,J,X.t)+rt*X.offsetFromWall,S0=o0(U,c0,X.t)+x0*X.offsetFromWall,w0=l0(d0,S0);G0(E0,Pt(d0,w0+X.bottomHeight,S0),Pt(d0,w0+X.topHeight,S0),X.radius,X.radius,10),G0(E0,Pt(d0,w0+X.topHeight-.1,S0),Pt(d0,w0+X.topHeight+.02,S0),X.radius*1.15,X.radius*1.55,10);for(const y0 of[.14,.52,.88]){const k0=w0+o0(X.bottomHeight,X.topHeight,y0);G0(E0,Pt(d0,k0-.015,S0),Pt(d0,k0+.015,S0),X.radius*1.18,X.radius*1.18,10)}}for(let d0=0;d0<6;d0++){const S0=[o0(V,J,d0/6)+rt*.015,o0(U,c0,d0/6)+x0*.015],w0=[o0(V,J,(d0+1)/6)+rt*.015,o0(U,c0,(d0+1)/6)+x0*.015],y0=l0(S0[0],S0[1]),k0=l0(w0[0],w0[1]);re(l,S0,w0,.03,y0-.06,y0+.14,k0-.06,k0+.14,Math.min(y0,k0))}{const X=[V+nt*.14,U+ht*.14],d0=[J+nt*.14,c0+ht*.14];ze(t,X,d0,.34,_+.06,_+.06,.14);const S0=Math.floor((q0-.6)/.22);for(let w0=0;w0<=S0;w0++){const y0=.04+.92*(w0/Math.max(1,S0)),k0=o0(V,J,y0),$0=o0(U,c0,y0);G0(a,Pt(k0+nt*.24,_+.14,$0+ht*.24),Pt(k0+nt*.95,_+.34,$0+ht*.95),.085,.08,6)}}{const X=o0(V,J,.56)+nt*1.15,d0=o0(U,c0,.56)+ht*1.15,S0=_-.05,w0=_+1.08;v0(t,X,d0,F0,V0,1.18,.64,S0,w0,q),v0(n,X,d0,F0,V0,.9,.36,S0,w0-.08,q),v0(t,X,d0,F0,V0,1.24,.7,w0-.08,w0+.04,q);const y0=w0+.04,k0=y0+.36,$0=.44,L0=.52;v0(u,X,d0,F0,V0,$0*.62,L0*.78,y0,y0+.22);const st=6;for(let ot=0;ot<st;ot++){const B0=ot/st,tt=(ot+1)/st,wt=(B0+tt)*.5,xt=$0*(1-wt*.85),Bt=o0(y0,k0,B0),Tt=o0(y0,k0,tt)+.015;for(const K0 of[-1,1]){const at=K0*(xt*.5);v0(a,X+F0*at,d0+V0*at,F0,V0,.075,L0,Bt,Tt)}}G0(a,Pt(X-nt*(L0*.52),k0+.02,d0-ht*(L0*.52)),Pt(X+nt*(L0*.52),k0+.02,d0+ht*(L0*.52)),.055,.055,6)}{const X=ae(136.15,-1.9),d0=ae(139.55,-1.9),S0=ae(136.15,-4.1),w0=ae(139.55,-4.1),y0=.44,k0=l0(X[0],X[1]),$0=l0(d0[0],d0[1]),L0=l0(S0[0],S0[1]);re(t,X,d0,.28,k0-.35,k0+y0,$0-.35,$0+y0,Math.min(k0,$0)),ze(t,X,d0,.34,k0+y0,$0+y0,.055),Oe(n,X,d0,.28,k0-.35,k0+y0,$0-.35,$0+y0),re(t,X,S0,.28,k0-.35,k0+y0,L0-.35,L0+y0,Math.min(k0,L0)),ze(t,X,S0,.34,k0+y0,L0+y0,.055),Oe(n,X,S0,.28,k0-.35,k0+y0,L0-.35,L0+y0);const st=Math.min(k0,$0,L0)+y0-.04;vo(i,i,[X,d0,w0,S0],st-.35,st);const[ot,B0]=ds.junctionLantern.at,tt=l0(ot,B0);v0(t,ot,B0,F0,V0,.54,.54,tt-.3,tt+y0+.02,tt),v0(r,ot,B0,F0,V0,.28,.28,tt+y0+.01,tt+y0+.06);for(const wt of[-.1,.1])for(const xt of[-.1,.1]){const Bt=ot+F0*wt-V0*xt,Tt=B0+V0*wt+F0*xt;G0(h,Pt(Bt,tt+y0+.05,Tt),Pt(Bt,tt+y0+.085,Tt),.013,.013,6)}}}}}{const y=[-62.95,53.61],b=[-49.77,45.71],g=b[0]-y[0],z=b[1]-y[1],S=Math.hypot(g,z),M=g/S,m=z/S,x=m,k=-M,A=o0(y[0],b[0],.72),G=o0(y[1],b[1],.72),q=l0(A,G),P=2.6,T=.55,E=q+2.05,R=.98;for(const x0 of[-1,1]){const nt=A+M*(x0*(R+.24))+x*(T*.5),ht=G+m*(x0*(R+.24))+k*(T*.5);v0(t,nt,ht,M,m,.48,T,q-.3,q+3.2,q)}const W=10;for(let x0=0;x0<W;x0++){const nt=o0(-R,R,x0/W),ht=o0(-R,R,(x0+1)/W),E0=(nt+ht)*.5,b0=E+Math.sqrt(Math.max(0,R*R-E0*E0));v0(t,A+M*E0+x*(T*.5),G+m*E0+k*(T*.5),M,m,ht-nt+.02,T,b0,q+3.2,q)}v0(t,A+x*(T*.52),G+k*(T*.52),M,m,P+.14,T+.1,q+3.18,q+3.3,q),v0(f,A+x*.06,G+k*.06,M,m,1.72,.05,q+.04,q+2.38),v0(d,A+x*.09,G+k*.09,M,m,.07,.06,q+.04,q+2.38),v0(d,A+x*.09,G+k*.09,M,m,1.8,.06,q+2.36,q+2.44);for(const x0 of[-1,1])v0(d,A+M*(x0*.88)+x*.09,G+m*(x0*.88)+k*.09,M,m,.07,.06,q+.04,q+2.38);const D=o0(y[0],b[0],.48),_=o0(y[1],b[1],.48),L=l0(D,_);$n(e,o,"oficinas-board",D,_,x,k,L+2.15,1.35,.92,.032,e.base.timberDark,.035);for(const[x0,nt,ht,E0]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const b0=o0(y[0],b[0],x0),ft=o0(y[1],b[1],x0),Y0=l0(b0,ft);v0(f,b0+x*.03,ft+k*.03,M,m,nt-.14,.04,Y0+ht+.06,Y0+E0-.06),v0(d,b0+x*.05,ft+k*.05,M,m,nt,.06,Y0+E0-.08,Y0+E0),v0(d,b0+x*.05,ft+k*.05,M,m,nt,.06,Y0+ht,Y0+ht+.08);for(const C0 of[-1,1])v0(d,b0+M*(C0*(nt*.5-.04))+x*.05,ft+m*(C0*(nt*.5-.04))+k*.05,M,m,.08,.06,Y0+ht,Y0+E0);v0(t,b0+x*.16,ft+k*.16,M,m,nt+.36,.26,Y0+E0+.04,Y0+E0+.16,Y0)}const C=[-49.37,46.04],B=[-45.29,43.53],H=B[0]-C[0],N=B[1]-C[1],V=Math.hypot(H,N),U=H/V,J=N/V,c0=J,g0=-U,p0=o0(C[0],B[0],.5),q0=o0(C[1],B[1],.5),F0=l0(p0,q0);v0(f,p0+c0*.04,q0+g0*.04,U,J,1.45,.05,F0+.05,F0+2.25),v0(d,p0+c0*.06,q0+g0*.06,U,J,1.55,.06,F0+2.22,F0+2.3),v0(d,p0+c0*.06,q0+g0*.06,U,J,.07,.06,F0+.05,F0+2.25),$n(e,o,"comunidad",p0,q0,c0,g0,F0+2.86,2.45,.56,.03,e.base.timberDark,.02);const V0=-47.6,rt=35.8;l3(e,o,V0,rt,-.45,-.89,l0(V0,rt)+.04)}{const y=yn.frame.origin,b=yn.frame.toward,g=Jt(y,[b[0]-y[0],b[1]-y[1]]),z=(P,T)=>i0(g,P,-T),S=g.ax,M=g.az,m=.62,x=1.05,k=yn.wall.thickness,A=yn.wall.pierWidth,G=(P,T)=>{const[E,R]=z(P,T),W=l0(E,R);v0(n,E,R,S,M,A,A,W-.28,W+x,W),v0(n,E,R,S,M,A+.06,A+.06,W+x,W+x+.05)},q=(P,T,E,R,W,D)=>{const _=z(P,T),L=z(E,R);if(Math.hypot(L[0]-_[0],L[1]-_[1])<.15)return;const C=l0(_[0],_[1]),B=l0(L[0],L[1]);re(n,_,L,D,C-.28,C+W,B-.28,B+W,Math.min(C,B)),ze(n,_,L,D+.05,C+W,B+W,.05)};for(const P of yn.patios){const T=P.kind==="verge",E=T?yn.wall.vergeHeight:m,R=T?yn.wall.vergeThickness:k,W="gate"in P&&Array.isArray(P.gate)?P.gate:null;if(W){const[D,_]=W;D-P.s0>.35&&q(P.s0,P.oFront,D-A*.4,P.oFront,E,R),P.s1-_>.35&&q(_+A*.4,P.oFront,P.s1,P.oFront,E,R),G(D,P.oFront),G(_,P.oFront);const L=z(D+A*.45,P.oFront),C=z(_-A*.45,P.oFront),B=Math.min(l0(L[0],L[1]),l0(C[0],C[1]));if(Math.hypot(C[0]-L[0],C[1]-L[1])>.3){re(d,L,C,.045,B+.22,B+.29),re(d,L,C,.045,B+.78,B+.85);const N=7;for(let V=0;V<N;V++){const U=(V+.5)/N,J=o0(L[0],C[0],U),c0=o0(L[1],C[1],U);v0(p,J,c0,S,M,.065,.032,B+.06,B+.96)}}}else q(P.s0,P.oFront,P.s1,P.oFront,E,R);if(T||(G(P.s0,P.oFront),G(P.s1,P.oFront)),P.northWall&&q(P.s0,P.oFront,P.s0,P.oBack,m+.25,k),P.southWall&&q(P.s1,P.oFront,P.s1,P.oBack,m+.25,k),P.bench&&W){const D=W[0]>(P.s0+P.s1)*.5?P.s0+1.35:P.s1-1.35,[_,L]=z(D,P.oFront-.55),C=l0(_,L);v0(n,_,L,S,M,1.15,.42,C-.22,C+.46,C),v0(v,_,L,S,M,1.18,.44,C+.46,C+.5)}}}}function b3(e,o){const t=o(a3());d3(e,o,t),f3(e,o),u3(e,o,t),p3(e,o,t),m3(e,o,t),v3(e,o,t),g3(e,o,t),w3(e,o,t),x3(e,o,t)}const Gi=()=>At({key:"e1-clay",surface:oi+`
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
}`});function Dn(e,o,t,n,s){(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2])>=0?e.quad(o,t,n,s):e.quad(o,s,n,t)}function wa(e,o,t,n,s,a,c,l,f){(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2])>=0?e.quadUV(o,t,n,s,a,c,l,f):e.quadUV(o,s,n,t,a,f,l,c)}function hs(e,o,t,n,s,a,c,l,f,d){const p=Js(o,t,s);p[0]*d[0]+p[1]*d[1]+p[2]*d[2]>=0?e.quadUV(o,t,n,s,a,c,l,f):e.quadUV(o,s,n,t,a,f,l,c)}function Te(e,o,t,n){const[s,a,c,l]=o,d=(a[2]-s[2])*(l[0]-s[0])-(a[0]-s[0])*(l[2]-s[2])>=0?[s,a,c,l]:[s,l,c,a],p=Math.min(d[0][1],d[1][1],d[2][1],d[3][1]),v=n!==void 0?Math.min(n,p-.02):void 0;io(e,d,Math.max(.02,t),v)}function zc(e,o,t,n,s,a,c){const l=(t[2]-o[2])*(n[0]-o[0])-(t[0]-o[0])*(n[2]-o[2]);if(Math.abs(l)<1e-8)return;const[f,d,p,v,u,r]=l>0?[o,t,n,s,a,c]:[o,n,t,s,c,a],h=Js(f,d,p),i=e.vertex(f,h,v[0],v[1]),w=e.vertex(d,h,u[0],u[1]),y=e.vertex(p,h,r[0],r[1]);e.tri(i,w,y)}function $1(e,o,t,n){if(e.length<3)return[];const s=[],a=c=>n?c[o]>=t-1e-9:c[o]<=t+1e-9;for(let c=0;c<e.length;c++){const l=e[c],f=e[(c+e.length-1)%e.length],d=a(l),p=a(f);if(d!==p){const v=l[o]-f[o],u=Math.abs(v)>1e-12?(t-f[o])/v:0,r=o===0?1:0,h=[0,0];h[o]=t,h[r]=f[r]+u*(l[r]-f[r]),s.push(h)}d&&s.push(l)}return s}function Je(e,o,t,n,s=[],a=(c,l)=>[c,l]){const c=i=>i.length>1&&i[0][0]===i[i.length-1][0]&&i[0][1]===i[i.length-1][1]?i.slice(0,-1):[...i],l=c(o);if(l.length<3)return;const f=s.map(c).filter(i=>i.length>=3),d=[...l,...f.flat()],p=ys.triangulateShape(l.map(([i,w])=>new Re(i,w)),f.map(i=>i.map(([w,y])=>new Re(w,y)))),[v,u]=jc(l),r=Math.floor(v/t)*t,h=Math.floor(u/t)*t;for(const[i,w,y]of p){const b=[d[i],d[w],d[y]],g=Math.min(b[0][0],b[1][0],b[2][0]),z=Math.max(b[0][0],b[1][0],b[2][0]),S=Math.min(b[0][1],b[1][1],b[2][1]),M=Math.max(b[0][1],b[1][1],b[2][1]),m=Math.floor((g-r)/t),x=Math.floor((z-r)/t),k=Math.floor((S-h)/t),A=Math.floor((M-h)/t);for(let G=m;G<=x;G++){const q=r+G*t,P=q+t;let T=$1(b,0,q,!0);if(T=$1(T,0,P,!1),!(T.length<3))for(let E=k;E<=A;E++){const R=h+E*t,W=R+t;let D=$1(T,1,R,!0);if(D=$1(D,1,W,!1),D.length<3)continue;const _=[D[0][0],n(D[0][0],D[0][1]),D[0][1]],L=a(D[0][0],D[0][1]);for(let C=1;C+1<D.length;C++){const B=D[C],H=D[C+1],N=[B[0],n(B[0],B[1]),B[1]],V=[H[0],n(H[0],H[1]),H[1]];zc(e,_,N,V,L,a(B[0],B[1]),a(H[0],H[1]))}}}}}function Qe(e,o,t,n,s,a,c,l,f,d){const p=Math.max(1,Math.ceil(Math.abs(n-t)/c)),v=Math.max(1,Math.ceil(Math.abs(a-s)/l));for(let u=0;u<p;u++){const r=o0(t,n,u/p),h=o0(t,n,(u+1)/p);for(let i=0;i<v;i++){const w=o0(s,a,i/v),y=o0(s,a,(i+1)/v),[b,g]=i0(o,r,w),[z,S]=i0(o,r,y),[M,m]=i0(o,h,y),[x,k]=i0(o,h,w),A=[b,f(b,g),g],G=[z,f(z,S),S],q=[M,f(M,m),m],P=[x,f(x,k),k],T=d?d(r,w,b,g):[r,w],E=d?d(r,y,z,S):[r,y],R=d?d(h,y,M,m):[h,y],W=d?d(h,w,x,k):[h,w];wa(e,A,G,q,P,T,E,R,W)}}}function R1(e,o,t=!1){const n=[],s=t?e.length:e.length-1;let a=0;for(let c=0;c<s;c++){const l=e[c],f=e[(c+1)%e.length],d=Math.hypot(f[0]-l[0],f[1]-l[1]);if(d<1e-5)continue;const p=Math.max(1,Math.ceil(d/o));for(let v=0;v<p;v++){const u=v/p;n.push({p:[o0(l[0],f[0],u),o0(l[1],f[1],u)],s:a+d*u})}a+=d}return!t&&e.length>0&&n.push({p:e[e.length-1],s:a}),n}function Ga(e,o){const t=e.length,n=[];for(let s=0;s<t;s++){const a=e[o?(s-1+t)%t:Math.max(0,s-1)],c=e[s],l=e[o?(s+1)%t:Math.min(t-1,s+1)];let f=c[0]-a[0],d=c[1]-a[1];const p=Math.hypot(f,d);p>1e-6&&(f/=p,d/=p);let v=l[0]-c[0],u=l[1]-c[1];const r=Math.hypot(v,u);r>1e-6&&(v/=r,u/=r);let h=p>1e-6&&r>1e-6?f+v:r>1e-6?v:f,i=p>1e-6&&r>1e-6?d+u:r>1e-6?u:d;const w=Math.hypot(h,i)||1;h/=w,i/=w;const y=-i,b=h;let g=1;if(p>1e-6&&r>1e-6){const z=-d,S=f,M=y*z+b*S;g=M>.35?Fe(1/M,1,1.4):1.4}n.push({nx:y,nz:b,scale:g})}return n}function Pr(e,o,t,n,s,a,c,l=0,f){const d=R1(o,s,!1);if(d.length<2)return;const p=Ga(d.map(r=>r.p),!1),v=[];for(let r=0;r<=a;r++)v.push(o0(-t,n,r/a));const u=d.map((r,h)=>{const i=p[h];return v.map(w=>{const y=r.p[0]+i.nx*w*i.scale,b=r.p[1]+i.nz*w*i.scale;return[y,c(y,b),b]})});for(let r=0;r+1<u.length;r++){const h=d[r].s,i=d[r+1].s;for(let w=0;w<a;w++){const y=v[w],b=v[w+1];wa(e,u[r][w],u[r][w+1],u[r+1][w+1],u[r+1][w],[h,y],[h,b],[i,b],[i,y])}if(l>0){const w=f??e,y=u[r][0],b=u[r+1][0],g=p[r],z=[-g.nx,0,-g.nz];hs(w,[y[0],y[1]-l,y[2]],[b[0],b[1]-l,b[2]],b,y,[h,0],[i,0],[i,l],[h,l],z);const S=u[r][a],M=u[r+1][a],m=[g.nx,0,g.nz];hs(w,[S[0],S[1]-l,S[2]],[M[0],M[1]-l,M[2]],M,S,[h,0],[i,0],[i,l],[h,l],m)}}}function qi(e,o){const t=o.length;if(t<3)return;const n=o.map(({left:s,right:a,base:c,top:l})=>{const f=Math.max(l,c+.04);return[[s[0],c,s[1]],[s[0],f,s[1]],[a[0],f,a[1]],[a[0],c,a[1]]]});for(let s=0;s<t;s++){const a=n[s],c=n[(s+1)%t];for(let l=0;l<4;l++){const f=(l+1)%4;e.quad(a[l],a[f],c[f],c[l])}}}function Co(e,o,t,n,s,a,c,l=.85){const f=R1(o,l,c);if(f.length<(c?3:2))return;const d=f.map(r=>r.p),p=Ga(d,c),v=t*.5,u=d.map((r,h)=>{const i=p[h],w=i.nx*v*i.scale,y=i.nz*v*i.scale,b=[r[0]-w,r[1]-y],g=[r[0]+w,r[1]+y],z=a(b[0],b[1]),S=a(g[0],g[1]),M=Math.min(z,S)-s,m=Math.max(Math.max(z,S)+n,M+.04);return{left:b,right:g,base:M,top:m}});c?qi(e,u):bs(e,u)}function Ar(e,o,t,n,s,a){for(let c=0;c<a;c++){const l=c/a*Math.PI*2,f=(c+1)/a*Math.PI*2,d=Math.cos(l),p=Math.sin(l),v=Math.cos(f),u=Math.sin(f);for(let r=0;r+1<s.length;r++){const[h,i]=s[r],[w,y]=s[r+1];if(Math.hypot(w-h,y-i)<1e-5)continue;const b=[o+h*d,t+i,n+h*p],g=[o+w*d,t+y,n+w*p],z=[o+w*v,t+y,n+w*u],S=[o+h*v,t+i,n+h*u];if(h<1e-5&&w>1e-5){const M=Js(b,z,g),m=e.vertex(b,M,0,i),x=e.vertex(z,M,f*w,y),k=e.vertex(g,M,l*w,y);e.tri(m,x,k)}else if(w<1e-5&&h>1e-5){const M=Js(b,g,S),m=e.vertex(b,M,l*h,i),x=e.vertex(g,M,0,y),k=e.vertex(S,M,f*h,i);e.tri(m,x,k)}else e.quadUV(b,g,z,S,[l*h,i],[l*w,y],[f*w,y],[f*h,i])}}}function Ir(e,o,t,n,s,a){const c=[0,1,0],l=e.vertex([o,t,n],c,o,n),f=e.vertexCount;for(let d=0;d<a;d++){const p=d/a*Math.PI*2,v=o+Math.cos(p)*s,u=n+Math.sin(p)*s;e.vertex([v,t,u],c,v,u)}for(let d=0;d<a;d++){const p=(d+1)%a;e.tri(l,f+p,f+d)}}function no(e){const o=Yr.surfaces.find(t=>t.id===e);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+e);return o.outline}function tc(e,o){const t=mo(e)<0,n=Ga(e,!0),s=t?-1:1;return e.map((a,c)=>[a[0]+n[c].nx*o*s*n[c].scale,a[1]+n[c].nz*o*s*n[c].scale])}function Jo(e,o,t,n,s){const a=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(a.length<3)return;const c=mo(a)<0,l=R1(a,t,!0),f=l.length;for(let d=0;d<f;d++){const p=l[d].p,v=l[(d+1)%f].p,u=v[0]-p[0],r=v[1]-p[1],h=Math.hypot(u,r);if(h<1e-5)continue;const i=c?1:-1,w=[-r/h*i,0,u/h*i],y=n(p[0],p[1]),b=n(v[0],v[1]),g=l[d].s,z=d+1<f?l[d+1].s:g+h;hs(e,[p[0],y-s,p[1]],[v[0],b-s,v[1]],[v[0],b,v[1]],[p[0],y,p[1]],[g,0],[z,0],[z,s],[g,s],w)}}function y3(e,o,t){if(Ce(e,o,t))return 0;let n=1/0;const s=t.length;for(let a=0;a<s;a++){const c=t[a],l=t[(a+1)%s];n=Math.min(n,Lc(e,o,c[0],c[1],l[0],l[1]))}return n}function M3(e){const[o,t]=zn(e,0),n=Yn.cx,s=Yn.cz;for(let a=0;a+1<Hn.length;a++){const[c,l]=Hn[a],[f,d]=Hn[a+1],p=f-c,v=d-l,u=n*v-s*p;if(Math.abs(u)<1e-9)continue;const r=((c-o)*v-(l-t)*p)/u,h=((c-o)*s-(l-t)*n)/u;if(h>=-1e-4&&h<=1+1e-4)return r}return 8}function S3(e,o,t){const n=Gi(),s=G1.every(([a,c])=>Number.isFinite(a)&&Number.isFinite(c))?G1:Mn.centreRowPalms.items.map(a=>a.at);{const a=o(n),c=o(e.base.junctionStone),l=o(e.base.ironBlack),f=o(e.concrete),d=o(e.base.lawn),p=g=>g<=134.58?-.95:g<=135.8?o0(-.95,-2.18,wn(134.58,135.8,g)):g<=140.1?-2.18:o0(-2.18,-2.02,wn(140.1,140.5,g)),v=g=>g<=134?.95:g<=135.8?o0(.95,2.02,wn(134,135.8,g)):g<=140.1?2.02:o0(2.02,1.9,wn(140.1,140.5,g)),u=g=>o0(0,.006,wn(123,124.2,g)),r=(g,z,S=0)=>{const[M,m]=ae(g,z);return[M,l0(M,m)+S,m]},h=[],i=(g,z,S)=>{const M=Math.max(1,Math.ceil((z-g)/S));for(let m=0;m<M;m++)h.push(o0(g,z,m/M))};i(123,134,.5),i(134,134.58,.3),i(134.58,135.8,.3),i(135.8,140.1,.45),i(140.1,140.5,.25),h.push(140.5);for(let g=0;g+1<h.length;g++){const z=h[g],S=h[g+1],M=p(z),m=v(z),x=p(S),k=v(S),A=u(z),G=u(S),q=[M,M*.5,0,m*.5,m],P=[x,x*.5,0,k*.5,k];for(let D=0;D<4;D++)Dn(a,r(z,q[D],A),r(z,q[D+1],A),r(S,P[D+1],G),r(S,P[D],G));const T=r(z,M,A),E=r(S,x,G),R=r(z,m,A),W=r(S,k,G);a.quad([E[0],E[1]-.45,E[2]],[T[0],T[1]-.45,T[2]],T,E),a.quad([R[0],R[1]-.45,R[2]],[W[0],W[1]-.45,W[2]],W,R)}{const z=u(140.5),S=r(140.5,p(140.5),z),M=r(140.5,v(140.5),z);a.quad([M[0],M[1]-.45,M[2]],[S[0],S[1]-.45,S[2]],S,M)}const w=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const g of w)for(let z=0;z<g.segs;z++){const S=o0(g.o0,g.o1,z/g.segs),M=o0(g.o0,g.o1,(z+1)/g.segs);Te(c,[r(g.s0,S,.011),r(g.s0,M,.011),r(g.s1,M,.011),r(g.s1,S,.011)],.04)}const y=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const g of y){const z=g.ls*.5,S=g.lo*.5;Te(l,[r(g.s-z,g.o-S,.012),r(g.s-z,g.o+S,.012),r(g.s+z,g.o+S,.012),r(g.s+z,g.o-S,.012)],.03);const M=z-.035,m=S-.035,x=g.kind==="concrete"?f:l,k=g.kind==="concrete"?.015:.014;Te(x,[r(g.s-M,g.o-m,k),r(g.s-M,g.o+m,k),r(g.s+M,g.o+m,k),r(g.s+M,g.o-m,k)],.025)}const b=(g,z,S,M,m,x)=>{for(let k=0;k<m;k++){const A=o0(g,z,k/m),G=o0(g,z,(k+1)/m);for(let q=0;q<x;q++){const P=o0(S,M,q/x),T=o0(S,M,(q+1)/x);Dn(d,r(A,P,.004),r(A,T,.004),r(G,T,.004),r(G,P,.004))}}};b(123,125.95,-4.85,-.95,4,4),b(125.95,134.58,-11.45,-.95,10,10)}{const a=o(n),c=o(e.base.painted),l=o(e.base.junctionStone),f=o(e.base.lawn),d=o(e.plaster);Pr(a,Hn,.95,.95,1,2,(b,g)=>l0(b,g)+.003,.45,d);for(const b of G2.flights){if(b.id==="picasso-path-cervantes-steps")continue;const g=b.foot,z=b.toward,S=Jt(g,[z[0]-g[0],z[1]-g[1]]),M=0,m=b.risers,[x,k]=i0(S,M,0),[A,G]=i0(S,b.end,0),q=l0(x,k),P=l0(A,G),T=Math.max(.05,P-q),E=Math.min(q,P)-.25,R=-.95,W=b.across[1],D=(N,V,U)=>{const[J,c0]=i0(S,N,V);return[J,U,c0]};if(m[0]>M+.02){const N=q+.006;Te(a,[D(M,R,N),D(M,W,N),D(m[0],W,N),D(m[0],R,N)],.032,N-.032),Te(c,[D(M,R,N-.032),D(M,W,N-.032),D(m[0],W,N-.032),D(m[0],R,N-.032)],.1,E)}m.forEach((N,V)=>{const U=V+1<m.length?m[V+1]:b.end,[J,c0]=i0(S,U,(R+W)*.5),g0=q+T*(V+1)/m.length+.008,p0=V+1===m.length?P+.008:Math.max(g0,l0(J,c0)+.008),q0=p0-.032;Te(c,[D(N,R,q0),D(N,W,q0),D(U,W,q0),D(U,R,q0)],.1,E);const F0=Math.min(N+.085,U);Te(l,[D(N,R,p0),D(N,W,p0),D(F0,W,p0),D(F0,R,p0)],.032,q0),U>F0+.005&&Te(a,[D(F0,R,p0),D(F0,W,p0),D(U,W,p0),D(U,R,p0)],.032,q0)});const _=W,L=.95,C=8,B=Math.max(.1,b.end-M),H=N=>{const V=Fe((N-M)/B,0,1),[U,J]=i0(S,N,(_+L)*.5),c0=o0(q,P,V);return V<=.001||V>=.999?c0+.006:Math.max(c0,l0(U,J))+.008};for(let N=0;N<C;N++){const V=o0(M,b.end,N/C),U=o0(M,b.end,(N+1)/C),J=H(V),c0=H(U);Te(a,[D(V,_,J),D(V,L,J),D(U,L,c0),D(U,_,c0)],.038),Te(c,[D(V,_,J-.038),D(V,L,J-.038),D(U,L,c0-.038),D(U,_,c0-.038)],.1,E)}}const{offset:p,thickness:v,coping:u,below:r}=x1.wall,h=x1.lawnBelowPath;for(const[b,g]of x1.spans){const z=Math.max(2,Math.ceil((g-b)/1)),S=Array.from({length:z+1},(M,m)=>{const x=o0(b,g,m/z),k=M3(x),A=zn(x,k),G=zn(x,p),q=zn(x,p+v),P=zn(x,Math.max(p+v+.3,k-.95)),T=l0(A[0],A[1])-h,E=l0(G[0],G[1]),R=Math.min(E,T)-r,W=Math.max(T,E+.08)+u;return{outer:G,inner:q,edge:P,lawnY:T,footY:R,wallTopY:W}});bs(d,S.map(M=>({left:M.outer,right:M.inner,base:M.footY,top:M.wallTopY})));for(let M=0;M+1<S.length;M++){const m=S[M],x=S[M+1],k=[(m.inner[0]+m.edge[0])*.5,(m.inner[1]+m.edge[1])*.5],A=[(x.inner[0]+x.edge[0])*.5,(x.inner[1]+x.edge[1])*.5];Dn(f,[m.inner[0],m.lawnY,m.inner[1]],[k[0],m.lawnY,k[1]],[A[0],x.lawnY,A[1]],[x.inner[0],x.lawnY,x.inner[1]]),Dn(f,[k[0],m.lawnY,k[1]],[m.edge[0],m.lawnY,m.edge[1]],[x.edge[0],x.lawnY,x.edge[1]],[A[0],x.lawnY,A[1]])}for(const M of[S[0],S[S.length-1]]){const m=R1([M.inner,M.edge],1,!1).map(k=>k.p),x=Ga(m,!1);bs(d,m.map((k,A)=>{const G=x[A].nx*.09,q=x[A].nz*.09,P=Math.min(l0(k[0],k[1]),M.lawnY)-r;return{left:[k[0]-G,k[1]-q],right:[k[0]+G,k[1]+q],base:P,top:Math.max(M.lawnY+u,P+.08)}}))}}const i=no("picasso-west-lawn-strip");Je(f,i,1.5,(b,g)=>l0(b,g)+.04),Co(d,i,.12,.06,.45,l0,!0,1);const w=no("picasso-west-brick-path"),y=o(e.base.terracotta);Je(y,w,1.5,(b,g)=>l0(b,g)+.012),Jo(y,w,1.5,(b,g)=>l0(b,g)+.012,.45);{const b=[w[1],w[2],w[3]],g=o(e.concrete),z=o(e.base.pot);Co(g,b,.18,.018,.22,l0,!1,.8);const S=.09,M=.11,m=.094;for(let x=0;x+1<b.length;x++){const k=b[x],A=b[x+1],G=Math.hypot(A[0]-k[0],A[1]-k[1]);if(G<.05)continue;const q=Jt(k,[A[0]-k[0],A[1]-k[1]]),P=Math.max(1,Math.floor(G/M));for(let T=0;T<P;T++){const E=(T+.5)*(G/P)-m*.5,R=E+m,W=(D,_)=>{const[L,C]=i0(q,D,_);return[L,l0(L,C)+.03,C]};Te(z,[W(E,-S),W(E,S),W(R,S),W(R,-S)],.06)}}}}{const a=o(e.asphalt),c=o(e.asphaltStripe),l=o(e.disabledBlue),f=o(e.concrete),d=o(e.plaster),p=o(e.base.soil),v=o(e.base.lawn),u=o(e.base.terracotta);Je(a,Hs,2,(G,q)=>l0(G,q)),Jo(a,Hs,2,(G,q)=>l0(G,q),.45),Je(a,Os,2,(G,q)=>l0(G,q)-.002),Jo(a,Os,2,(G,q)=>l0(G,q)-.002,.45);const r=(G,q)=>l0(G,q)+.016,h=.11;for(const[G,q]of[[2,74],[79,97.5]]){Qe(c,Yn,G,q,2.95-h*.5,2.95+h*.5,1.2,.2,r);const P=Math.round((q-G)/2.5);for(let T=0;T<=P;T++){const E=T===P?q:G+T*2.5;Qe(c,Yn,E-h*.5,E+h*.5,2.95-4.8,2.95,.2,1.2,r)}}const[i,w]=go.centreRow.points,y=Math.hypot(w[0]-i[0],w[1]-i[1]),b=Jt(i,[w[0]-i[0],w[1]-i[1]]),g=s.map(([G,q])=>kt(b,G,q)[0]),z=(G,q)=>g.some(P=>Math.abs(G-P)<q),S=Math.ceil(y/1);for(let G=0;G<S;G++){const q=o0(0,y,G/S),P=o0(0,y,(G+1)/S);z((q+P)*.5,.65)||Qe(c,b,q,P,-.06,.06,1,.2,r)}const M=Math.floor(y/2.5);for(let G=0;G<=M;G++){const q=Math.min(y,G*2.5);z(q,.85)||(Qe(c,b,q-h*.5,q+h*.5,-4.8,0,.2,1.2,r),Qe(c,b,q-h*.5,q+h*.5,0,4.8,.2,1.2,r))}const[m,x]=go.southRow.points,k=Jt(m,[x[0]-m[0],x[1]-m[1]]),A=[0,3.2,6.4,8.9,11.4,14];Qe(c,k,0,14,2.2-h*.5,2.2+h*.5,1,.2,r);for(const G of A)Qe(c,k,G-h*.5,G+h*.5,-2.5,2.2,.2,1.2,r);for(const[G,q]of[[0,3.2],[3.2,6.4]]){const P=(G+q)*.5,T=-.25,E=.68;Qe(l,k,P-E,P+E,T-E,T+E,E,E,r);const R=(L,C)=>l0(L,C)+.02,W=.09;Qe(c,k,P-E-W,P+E+W,T-E-W,T-E,E,.1,R),Qe(c,k,P-E-W,P+E+W,T+E,T+E+W,E,.1,R),Qe(c,k,P-E-W,P-E,T-E,T+E,.1,E,R),Qe(c,k,P+E,P+E+W,T-E,T+E,.1,E,R);const D=(L,C)=>{const[B,H]=i0(k,P-L,T+C);return[B,R(B,H),H]},_=(L,C,B,H)=>{Dn(c,D(L,B),D(C,B),D(C,H),D(L,H))};{const N=D(-.1,.34);for(let V=0;V<8;V++){const U=V/8*Math.PI*2,J=(V+1)/8*Math.PI*2,c0=D(-.1+Math.cos(U)*.075,.34+Math.sin(U)*.075),g0=D(-.1+Math.cos(J)*.075,.34+Math.sin(J)*.075);zc(c,N,c0,g0,[N[0],N[2]],[c0[0],c0[2]],[g0[0],g0[2]])}}_(-.14,-.055,-.04,.23),_(-.08,.16,.07,.145),_(-.14,.21,-.06,.02),Dn(c,D(.14,-.02),D(.22,-.02),D(.34,-.34),D(.26,-.34)),_(.26,.4,-.34,-.265);{const N=115*Math.PI/180,V=348*Math.PI/180,U=12;for(let J=0;J<U;J++){const c0=o0(N,V,J/U),g0=o0(N,V,(J+1)/U),p0=Math.cos(c0),q0=Math.sin(c0),F0=Math.cos(g0),V0=Math.sin(g0);Dn(c,D(-.1+p0*.14,-.17+q0*.14),D(-.1+p0*.22,-.17+q0*.22),D(-.1+F0*.22,-.17+V0*.22),D(-.1+F0*.14,-.17+V0*.14))}}}{const E=B=>-.32*Math.sin(Fe((B-1.5)/7,0,1)*Math.PI),R=B=>{const[H,N]=i0(k,B,1.95),V=l0(H,N)+.008,U=2.38+E(B),J=Math.max(U+.92,3.28),[c0,g0]=i0(k,B,U),[p0,q0]=i0(k,B,J),F0=Math.max(l0(c0,g0)+.28,l0(p0,q0)+.16);return{yFoot:V,yTop:F0}},W=R(2.452),D=R(3.948),_=Math.min(W.yFoot,D.yFoot)-.14,L=(B,H,N,V)=>{const[U,J]=i0(k,B,H);return[U,o0(V.yFoot,V.yTop,N),J]},C=4;for(let B=0;B<C;B++){const H=B/C,N=(B+1)/C,V=o0(1.95,3.25,H),U=o0(1.95,3.25,N);Te(f,[L(2.452,V,H,W),L(2.452,U,N,W),L(3.948,U,N,D),L(3.948,V,H,D)],.14,_)}}{const[G,q]=Ue.binYard.front,P=Jt(G,[q[0]-G[0],q[1]-G[1]]);Qe(c,P,5.2,7.3,-2.35,-2.25,1,.1,r),Qe(c,P,7.25,7.35,-2.75,-1.9,.1,.5,r)}{const q=ri,T=q-.24,[E,R]=fa,W=Array.from({length:36},(C,B)=>{const H=B/36*Math.PI*2,N=Math.cos(H),V=Math.sin(H),U=[E+N*q,R+V*q],J=[E+N*T,R+V*T],c0=l0(U[0],U[1]),g0=l0(J[0],J[1]);return{left:U,right:J,base:Math.min(c0,g0)-.12,top:Math.max(c0,g0)+.18}});qi(d,W);const D=3,_=(C,B)=>{const H=B/36*Math.PI*2,N=E+Math.cos(H)*C,V=R+Math.sin(H)*C;return[N,l0(N,V)+.14,V]},L=[E,l0(E,R)+.14,R];for(let C=0;C<36;C++){const B=(C+1)%36,H=(T+.02)/D,N=_(H,C),V=_(H,B);zc(p,L,V,N,[E,R],[V[0],V[2]],[N[0],N[2]]);for(let U=1;U<D;U++){const J=(T+.02)*U/D,c0=(T+.02)*(U+1)/D;Dn(p,_(J,C),_(c0,C),_(c0,B),_(J,B))}}}for(const[G,q]of s){const P={ox:G,oz:q,ax:b.ax,az:b.az,cx:b.cx,cz:b.cz},T=.44,E=[i0(P,-T,-T),i0(P,T,-T),i0(P,T,T),i0(P,-T,T)];Co(d,E,.12,.16,.1,l0,!0,.5);const R=.4,W=l0(G,q)+.13,D=(_,L)=>{const[C,B]=i0(P,_,L);return[C,W,B]};Te(p,[D(-R,-R),D(-R,R),D(R,R),D(R,-R)],.14)}{const G=no("picasso-gatehouse-island"),q=no("picasso-gatehouse-lawn");Je(u,G,1.5,(T,E)=>l0(T,E)+.15),Co(d,G,.18,.165,.12,l0,!0,.8),Je(v,q,1.2,(T,E)=>l0(T,E)+.195),Co(d,q,.14,.215,.08,l0,!0,.8);const P=no("picasso-entry-planter");Je(p,P,1,(T,E)=>l0(T,E)+.22),Co(d,P,.18,.25,.12,l0,!0,.7)}}{const a=o(e.azulejo),c=o(e.base.terracotta),l=o(e.plaster),f=o(e.base.soil),d=o(e.gravel),p=o(e.base.coping),v=o(e.base.poolTile),[u,r]=go.southRow.points,h=Jt(u,[r[0]-u[0],r[1]-u[1]]),i=[-h.cx,0,-h.cz],w=-1.2,y=2.45,b=3.95,g=13.4,z=E=>{const R=Fe((E-1.5)/7,0,1);return-.32*Math.sin(R*Math.PI)},S=E=>{const R=2.38+z(E),W=R+.44,D=Math.max(W+.48,3.28),[_,L]=i0(h,E,R),[C,B]=i0(h,E,W),[H,N]=i0(h,E,D),V=l0(_,L),U=Math.max(V+.28,l0(H,N)+.16),J=(V+U)*.5;return{c1:R,c2:W,c3:D,x1:_,z1:L,x2:C,z2:B,x3:H,z3:N,y0:V,y1:J,y2:U}},M=[[w,y,8],[b,g,20]];for(const[E,R,W]of M){for(let D=0;D<W;D++){const _=o0(E,R,D/W),L=o0(E,R,(D+1)/W),C=S(_),B=S(L);hs(a,[C.x1,C.y0-.02,C.z1],[B.x1,B.y0-.02,B.z1],[B.x1,B.y1-.025,B.z1],[C.x1,C.y1-.025,C.z1],[_,0],[L,0],[L,.154],[_,.154],i);const[H,N]=i0(h,_,C.c1-.02),[V,U]=i0(h,L,B.c1-.02);Te(c,[[H,C.y1,N],[C.x2,C.y1,C.z2],[B.x2,B.y1,B.z2],[V,B.y1,U]],.032),hs(a,[C.x2,C.y1,C.z2],[B.x2,B.y1,B.z2],[B.x2,B.y2-.025,B.z2],[C.x2,C.y2-.025,C.z2],[_,0],[L,0],[L,.154],[_,.154],i);const[J,c0]=i0(h,_,C.c2-.02),[g0,p0]=i0(h,L,B.c2-.02);Te(c,[[J,C.y2,c0],[C.x3,C.y2,C.z3],[B.x3,B.y2,B.z3],[g0,B.y2,p0]],.035)}for(const[D,_]of[[E,E+.06],[R-.06,R]]){const L=S(D),C=S(_),B=Math.min(L.y0,C.y0)-.14,H=(N,V,U)=>{const[J,c0]=i0(h,N,V);return[J,U,c0]};Te(l,[H(D,L.c1+.004,L.y1-.025),H(D,L.c2+.004,L.y1-.025),H(_,C.c2+.004,C.y1-.025),H(_,C.c1+.004,C.y1-.025)],.12,B),Te(l,[H(D,L.c2+.004,L.y2-.025),H(D,L.c3,L.y2-.025),H(_,C.c3,C.y2-.025),H(_,C.c2+.004,C.y2-.025)],.14,B)}}const m=wo.parterre.corners,x=no("picasso-formal-garden-courtyard"),[k]=kt(h,fn[0][0],fn[0][1]),[A]=kt(h,fn[1][0],fn[1][1]),G=[i0(h,k,3.25),i0(h,A,3.25),x[1],x[0],x[10],x[9],fn[3],fn[4]],q=(E,R)=>{const[W,D]=kt(h,E,R),_=l0(E,R);if(W>=w-.5&&W<=g+.5&&D<5.65){const L=S(Fe(W,w,g)),C=Math.max(.02,L.y2-l0(L.x3,L.z3));return _+o0(C,.02,wn(3.25,5.65,D))}return _+.02};Je(c,G,1.8,q),Jo(c,G,1.8,q,.45),Je(c,x,1.8,(E,R)=>l0(E,R)+.02,[m]),Jo(c,x,1.8,(E,R)=>l0(E,R)+.02,.45);const P=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Co(l,P,.2,.24,.12,l0,!0,.7),Je(f,tc(P,.08),1,(E,R)=>l0(E,R)+.18);const T=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Co(l,T,.2,.24,.12,l0,!0,.7),Je(f,tc(T,.08),1,(E,R)=>l0(E,R)+.18),Co(l,m,wo.parterre.kerb.width,wo.parterre.kerb.height,.14,l0,!0,.9),Je(d,tc(m,wo.parterre.kerb.width*.45),1.5,(E,R)=>l0(E,R)+.04);{const{centre:E,outerRadius:R,rimHeight:W,tierHeight:D}=wo.parterre.fountain,[_,L]=E,C=l0(_,L)+.04,B=R-.2,H=[[R+.04,-.1],[R,W-.06],[R+.05,W-.05],[R+.05,W],[B-.02,W],[B-.02,W-.06],[B,W-.06],[B,.08]];Ar(p,_,C,L,H,32),Ir(v,_,C+W-.08,L,B-.01,32),Ar(p,_,C,L,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,D],[0,D]],24),Ir(v,_,C+.92,L,.56,24)}}{const a=o(e.asphalt),c=o(e.concrete),l=o(e.laneConcrete),f=o(e.base.junctionStone),d=o(e.base.ironBlack),p=o(e.castIronGrate),v=o(e.base.terracotta),u=[la[0],...ia];Pr(a,u,3.2,3.2,1.5,4,l0,.45),Qe(a,zo,0,24,-12,-3,2,2.25,(g,z)=>l0(g,z)-.005,(g,z,S,M)=>[S,M]);const r=no("picasso-hotel-apron");Je(a,r,2,(g,z)=>l0(g,z)-.004),Jo(a,r,2,(g,z)=>l0(g,z)-.004,.45);const h=no("picasso-beach-road-forecourt");Je(a,h,2,(g,z)=>l0(g,z)-.004),Jo(a,h,2,(g,z)=>l0(g,z)-.004,.45);{const g=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],z=(S,M)=>{const[m]=E1(S,M),[x,k]=_e(Fe(m,24,68),7.2);return Math.min(l0(S,M),l0(x,k)+.08)-.007};Je(a,g,1.5,z),Jo(a,g,1.5,z,.55)}const i=no("picasso-service-pavement");Je(c,i,1.2,(g,z)=>l0(g,z)+.12),Jo(c,i,1.2,(g,z)=>l0(g,z)+.12,.48);const w=[i[0],i[14],i[13],i[12]];Co(f,w,.14,.125,.45,l0,!1,.8);{const g=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],z=[];for(let m=0;m+1<g.length;m++){const[x,k,A,G]=g[m],[q,P,T,E]=g[m+1],R=Math.max(2,Math.ceil((q-x)/1.4));for(let W=0;W<R;W++){const D=W/R,_=(W+1)/R,L=o0(x,q,D),C=o0(x,q,_),B=o0(k,P,D),H=o0(k,P,_),N=o0(A,T,D),V=o0(A,T,_),U=l0(..._e(L,B))+o0(G,E,D),J=l0(..._e(C,H))+o0(G,E,_),[c0,g0]=_e(L,B),[p0,q0]=_e(C,H),[F0,V0]=_e(L,N),[rt,x0]=_e(C,V);m===0&&W===0&&z.push([c0,g0]),z.push([p0,q0]),Te(c,[[F0,U,V0],[c0,U,g0],[p0,J,q0],[rt,J,x0]],.52)}}Co(f,z,.14,.09,.48,l0,!1,.8);const S=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],M=[];for(let m=0;m+1<S.length;m++){const x=S[m],k=S[m+1],A=Math.hypot(k[0]-x[0],k[1]-x[1]);if(A<.05)continue;const G=Jt(x,[k[0]-x[0],k[1]-x[1]]),q=Math.max(2,Math.ceil(A/1.4));for(let P=0;P<q;P++){const T=o0(0,A,P/q),E=o0(0,A,(P+1)/q),[R,W]=i0(G,T,-.78),[D,_]=i0(G,E,-.78),[L,C]=i0(G,T,.3),[B,H]=i0(G,E,.3),N=l0(R,W)+.06,V=l0(D,_)+.06;P===0&&M.push([R,W]),M.push([D,_]),Te(c,[[L,N,C],[R,N,W],[D,V,_],[B,V,H]],.52)}}Co(f,M,.14,.07,.48,l0,!1,.8)}{const g=Ue.binStoreDetails.street.ramp,z=.13,S=z+g.width,M=4,m=(x,k,A)=>{const[G,q]=_e(x,k);return[G,l0(G,q)+A,q]};for(let x=0;x<M;x++){const k=o0(g.to,g.from,x/M),A=o0(g.to,g.from,(x+1)/M),G=o0(.01,g.rise,x/M),q=o0(.01,g.rise,(x+1)/M);Te(c,[m(k,S,G),m(k,z,G),m(A,z,q),m(A,S,q)],.14)}Te(c,[m(0,S,g.rise),m(0,z,g.rise),m(1.55,z,g.rise),m(1.55,S,g.rise)],.14)}const y=no("picasso-beach-lane-concrete");Je(c,y,1.6,(g,z)=>l0(g,z)-.008),Jo(c,y,1.6,(g,z)=>l0(g,z)-.008,.45),Qe(l,Ls,0,Cs,-1.7,1.7,1,.85,(g,z)=>l0(g,z)+.004,(g,z)=>[g,-z]);{const g=Cs-.55,z=Math.ceil(g/1),S=(M,m,x)=>{const[k,A]=tn(M,m);return[k,l0(k,A)+x,A]};for(let M=0;M<z;M++){const m=o0(0,g,M/z),x=o0(0,g,(M+1)/z);Te(c,[S(m,-1.65,.12),S(m,-2.95,.12),S(x,-2.95,.12),S(x,-1.65,.12)],.48)}Co(f,[tn(0,-1.65),tn(g,-1.65)],.14,.125,.45,l0,!1,1)}const b=(g,z,S,M)=>{const m=S*.5,x=M*.5,k=z-m,A=z+m,G=g-x,q=g+x,P=(V,U)=>l0(...tn(V,U)),[T,E,R,W]=[P(G,k),P(G,A),P(q,k),P(q,A)],D=(V,U,J)=>{const[c0,g0]=tn(V,U),p0=(U-k)/(A-k);return[c0,o0(o0(T,E,p0),o0(R,W,p0),(V-G)/(q-G))+J,g0]},_=.035,L=Math.max(4,Math.round(S/.5));Te(d,[D(G,A,.008),D(G,k,.008),D(q,k,.008),D(q,A,.008)],.045),Te(d,[D(G,A,.015),D(G,k,.015),D(G+_,k,.015),D(G+_,A,.015)],.04),Te(d,[D(q-_,A,.015),D(q-_,k,.015),D(q,k,.015),D(q,A,.015)],.04),Te(d,[D(G,k+_,.015),D(G,k,.015),D(q,k,.015),D(q,k+_,.015)],.04),Te(d,[D(G,A,.015),D(G,A-_,.015),D(q,A-_,.015),D(q,A,.015)],.04);const C=k+_,B=A-_,H=G+_,N=q-_;for(let V=0;V<L;V++){const U=o0(C,B,V/L),J=o0(C,B,(V+1)/L),c0=V/L*S,g0=(V+1)/L*S;wa(p,D(H,U,.016),D(H,J,.016),D(N,J,.016),D(N,U,.016),[c0,0],[g0,0],[g0,.5],[c0,.5])}};b(16,0,3.3,.38);{const[g,z]=In.mouth.grate.centre,[S,M]=kt(Ls,g,z);b(S,-M,In.mouth.grate.length,In.mouth.grate.width)}Qe(v,Ls,34.95,Cs,-5.5,6.5,.55,.85,(g,z)=>l0(g,z)-.02,(g,z,S,M)=>[S,M]),Qe(v,Ls,Cs,40,-5.5,6.5,.85,.85,(g,z)=>l0(g,z)+.003,(g,z,S,M)=>[S,M]),Jo(v,[tn(34.95,5.5),tn(34.95,-6.5),tn(40,-6.5),tn(40,5.5)],1.5,(g,z)=>l0(g,z)-.02,.45)}{const a=o(t),c=[la[0],...ia],l=[ae(123,0),ae(140.5,0)],f=no("picasso-service-pavement"),d=[Hs,Os,fn,no("picasso-formal-garden-courtyard"),f,no("picasso-hotel-apron"),no("picasso-beach-road-forecourt"),no("picasso-beach-lane-concrete"),no("picasso-west-lawn-strip"),no("picasso-west-brick-path")],p=(z,S)=>{let M=Math.min(Math.max(0,No(z,S,c)-3.2),Math.max(0,No(z,S,Hn)-1),Math.max(0,No(z,S,D1)-3),Math.max(0,No(z,S,l)-2.2));if(M>0){for(const R of d)if(M=Math.min(M,y3(z,S,R)),M===0)break}const m=wn(-112,-118,z)*wn(-32,-38,S),x=o0(.1,.12,m);let k=M<=4?.35:o0(.35,x,wn(4,8,M)),A=l0(z,S);const[G,q]=E1(z,S),P=z>=-15&&z<=12&&S>=45&&S<=78,T=G>=20&&G<=78&&q>=-4&&q<=8;if((P||T)&&(k=Math.max(k,.45),T||q<=9.5)){const[R,W]=_e(Fe(G,20,74),7.5);A=Math.min(A,l0(R,W))}let E=A-k;return S>=100&&z>=10?E=Math.min(E,-2.65):S>=102.5&&z>=-60&&(E=Math.min(E,-2.05)),E},v=ae(123,-6),u=ae(123,3),r=Math.max(-75,ae(123,0)[0]+18),h=[v,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,so.z0],[so.x1,so.z0],[so.x1,so.z1],[-84,so.z1],[-84,34],u];Je(a,h,2,p,[f]);const i=(z,S,M)=>{const m=R1(z,S,!1),x=(k,A,G,q,P,T,E,R,W)=>{const D=Math.max(P,E),_=Math.max(T,R),L=Math.min(P,E)-.04,C=Math.min(T,R)-.04,H=P+T>=E+R?W:[-W[0],0,-W[2]];hs(a,[k[0],L,k[1]],[A[0],C,A[1]],[A[0],_,A[1]],[k[0],D,k[1]],[G,L],[q,C],[q,_],[G,D],H)};for(let k=0;k+1<m.length;k++){const A=m[k].p,G=m[k+1].p,q=m[k].s,P=m[k+1].s,T=G[0]-A[0],E=G[1]-A[1],R=Math.hypot(T,E);if(R<1e-5)continue;const W=[-E/R,0,T/R],D=p(A[0],A[1]),_=p(G[0],G[1]),L=M(A[0],A[1]),C=M(G[0],G[1]),B=D-L,H=_-C;if(B*H<-1e-6){const N=-B/(H-B),V=[o0(A[0],G[0],N),o0(A[1],G[1],N)],U=o0(q,P,N),J=o0(D,_,N);x(A,V,q,U,D,J,L,J,W),x(V,G,U,P,J,_,J,C,W)}else x(A,G,q,P,D,_,L,C,W)}};i([[-145,-35],[-118,-35],v],1,()=>0),i([u,[-84,34],[-84,so.z1],[r,so.z1]],1,()=>0);const w=-.27-.014,y=[-6,-5,-4,-3,-2,-1,0,1,2,3],b=y.map(z=>ae(123,z)),g=z=>z<=-5?o0(0,w,Fe(z+6,0,1)):z>=2?o0(w,0,Fe(z-2,0,1)):w;for(let z=0;z+1<y.length;z++){const S=y[z],M=y[z+1],m=b[z],x=b[z+1],k=x[0]-m[0],A=x[1]-m[1],G=Math.hypot(k,A);if(G<1e-5)continue;const q=[-A/G,0,k/G],P=p(m[0],m[1]),T=p(x[0],x[1]),E=g(S),R=g(M),W=P-E,D=T-R,_=(L,C,B,H,N,V,U,J)=>{const c0=Math.max(N,U),g0=Math.max(V,J),p0=Math.min(N,U)-.04,q0=Math.min(V,J)-.04,F0=N+V>=U+J?q:[-q[0],0,-q[2]];hs(a,[L[0],p0,L[1]],[C[0],q0,C[1]],[C[0],g0,C[1]],[L[0],c0,L[1]],[B,p0],[H,q0],[H,g0],[B,c0],F0)};if(W*D<-1e-6){const L=-W/(D-W),C=[o0(m[0],x[0],L),o0(m[1],x[1],L)],B=o0(S,M,L),H=o0(P,T,L);_(m,C,S,B,P,H,E,H),_(C,x,B,M,H,T,H,R)}else _(m,x,S,M,P,T,E,R)}}{const a=o(e.sea),c=-120,l=220,f=106,d=330,p=-2.6,v=1.2,u=12,r=8;for(let h=0;h<u;h++){const i=o0(c,l,h/u),w=o0(c,l,(h+1)/u);for(let y=0;y<r;y++){const b=o0(f,d,y/r),g=o0(f,d,(y+1)/r),z=o0(p,v,y/r),S=o0(p,v,(y+1)/r);wa(a,[i,z,b],[w,z,b],[w,S,g],[i,S,g],[i,b],[w,b],[w,g],[i,g])}}}}const Ne=`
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
`;function z3(e){if(typeof document>"u")return At({key:`x3-sign-${e}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),t=e==="picasso"||e==="juangris"||e==="comunidad"||e==="90miles";o.width=t?512:256,o.height=t?128:256;const n=o.getContext("2d");if(n)if(e==="picasso"||e==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const c=e==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(c,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let l=64;l<o.width;l+=64)n.beginPath(),n.moveTo(l,8),n.lineTo(l,o.height-8),n.stroke()}else e==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):e==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):e==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):e==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):e==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):e==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):e==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const s=new _1(o);s.anisotropy=4,s.needsUpdate=!0;const a=At({key:`x3-sign-${e}`,uniforms:{uSign:{value:s}},surface:Ne+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return a.name=`x3-sign-${e}`,a}function k3(e){const o=new Map,t=A=>{let G=o.get(A);return G||(G=z3(A),o.set(A,G)),G},n=At({key:"x3-asphalt",surface:Ne+`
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
}`}),s=At({key:"x3-stripe",surface:Ne+`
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
}`}),a=At({key:"x3-blue-paint",surface:Ne+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),c=At({key:"x3-concrete",surface:Ne+`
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
}`}),l=At({key:"x3-lane-concrete",surface:Ne+`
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
}`}),f=At({key:"x3-azulejo",surface:Ne+`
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
}`}),d=At({key:"x3-gravel",surface:Ne+`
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
}`}),p=At({key:"x3-bin-dado",surface:Ne+`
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
}`}),v=At({key:"x3-plaster",surface:Ne+`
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
}`}),u=At({key:"x3-sandstone",surface:Ne+`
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
}`}),r=At({key:"x3-red-stripe",surface:Ne+`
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
}`}),h=At({key:"x3-blue-bollard",surface:Ne+`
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
}`}),i=At({key:"x3-car-paint",surface:Ne+`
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
}`}),w=At({key:"x3-car-glass",surface:Ne+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),y=At({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),b=At({key:"x3-yellow-bin",surface:Ne+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),g=At({key:"x3-green-igloo",surface:Ne+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),z=At({key:"x3-grey-bin",surface:Ne+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),S=At({key:"x3-maroon-metal",surface:Ne+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),M=At({key:"x3-foliage",params:{side:_o},translucency:!0,surface:Ne+`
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
}`}),m=At({key:"x3-sea",surface:`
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
}`}),x=At({key:"x3-breeze-block",surface:Ne+`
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
}`}),k=At({key:"x3-cast-grate",surface:Ne+`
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
}`});return{base:e,asphalt:n,asphaltStripe:s,disabledBlue:a,concrete:c,laneConcrete:l,azulejo:f,gravel:d,binDado:p,plaster:v,sandstone:u,redStripe:r,blueBollard:h,carPaint:i,carGlass:w,tyre:y,yellowBin:b,greenIgloo:g,greyBin:z,maroonMetal:S,leaf:M,sea:m,breezeBlock:x,castIronGrate:k,sign:t}}const h0=(e,o,t)=>new a0(e,o,t);function P3(e,o,t){let n=t[0],s=1/0;for(let a=0;a+1<t.length;a++){const[c,l]=t[a],[f,d]=t[a+1],p=f-c,v=d-l,u=p*p+v*v,r=u>1e-9?Math.max(0,Math.min(1,((e-c)*p+(o-l)*v)/u)):0,h=c+p*r,i=l+v*r,w=(e-h)*(e-h)+(o-i)*(o-i);w<s&&(s=w,n=[h,i])}return n}function ec(e,o){const[t,n]=P3(e,o,Hn);return l0(t,n)-.03}function Ae(e,o,t,n,s,a,c,l,f,d,p){const v=-s,u=n,r=(h,i,w)=>[o+n*h+v*w,i,t+s*h+u*w];e.quad(r(a,d,f),r(c,d,f),r(c,p,f),r(a,p,f)),e.quad(r(c,d,l),r(a,d,l),r(a,p,l),r(c,p,l)),e.quad(r(c,d,f),r(c,d,l),r(c,p,l),r(c,p,f)),e.quad(r(a,d,l),r(a,d,f),r(a,p,f),r(a,p,l)),e.quad(r(a,p,f),r(c,p,f),r(c,p,l),r(a,p,l)),e.quad(r(a,d,l),r(c,d,l),r(c,d,f),r(a,d,f))}function bo(e,o,t){const[n,s,a,c]=o,[l,f,d,p]=t;e.quad(c,a,d,p),e.quad(s,n,l,f),e.quad(a,s,f,d),e.quad(n,c,p,l),e.quad(p,d,f,l),e.quad(n,s,a,c)}function qa(e,o,t,n,s,a,c,l){const f=new a0(-Math.sin(t),0,Math.cos(t)).multiplyScalar(s*.5),d=o.clone().add(new a0(Math.cos(t)*n,a-c,Math.sin(t)*n)),p=o.clone().lerp(d,.48);p.y+=c*.28,e.seed=l,e.quad(me(o),me(p.clone().add(f)),me(d),me(p.sub(f)))}function Ge(e,o,t,n,s,a,c,l){const f=t.clone().normalize(),d=Math.abs(f.y)>.92?h0(1,0,0):h0(0,1,0),p=f.clone().cross(d).normalize(),v=p.clone().cross(f).normalize(),u=Math.cos(a),r=Math.sin(a),h=p.clone().multiplyScalar(u).addScaledVector(v,r).multiplyScalar(s*.5),i=v.clone().multiplyScalar(u).addScaledVector(p,-r),w=o.clone().addScaledVector(f,n),y=o.clone().addScaledVector(f,n*.48).addScaledVector(i,c);e.seed=l,e.quad(me(o),me(y.clone().add(h)),me(w),me(y.clone().sub(h)))}function xa(e,o,t,n,s,a,c,l,f,d,p){const v=n.clone().addScaledVector(s,a);G0(e,n,v,.011,.004,4);for(let u=0;u<f;u++){const r=.25+.75*u/Math.max(1,f-1),h=n.clone().lerp(v,r),i=u*2.39996+t()*.55,w=c*I(t,.78,1.22),y=l*I(t,.8,1.2),b=w*I(t,.22,.65),g=w*I(t,.16,.44);qa(o,h,i,w,y,b,g,I(t,d,p))}}function xn(e,o,t,n,s,a,c,l=18,f){const d=f??l0(s,a),p=n()*Math.PI*2,v=I(n,.18,.52),u=11;let r=h0(s,d-.18,a);for(let w=1;w<=u;w++){const y=w/u,b=Math.sin(y*Math.PI*.78)*v,g=h0(s+Math.cos(p)*b,d-.18+(c+.18)*y,a+Math.sin(p)*b),z=o0(.29,.145,(w-1)/u)*(w===1?1.12:1),S=o0(.29,.145,y)*(1+.05*(w%2*2-1));G0(e,r,g,z,S,7),r=g}const h=r.clone().add(h0(0,.34,0));G0(e,r.clone().add(h0(0,-.18,0)),h,.21,.16,7);for(let w=0;w<6;w++){const y=w/6*Math.PI*2+n()*.3,b=r.clone().add(h0(Math.cos(y)*.14,-.08,Math.sin(y)*.14)),g=r.clone().add(h0(Math.cos(y)*.44,-.68-n()*.28,Math.sin(y)*.44));G0(e,b,g,.036,.012,4)}const i=r.clone().add(h0(0,.18,0));for(let w=0;w<l;w++){const y=w<5?0:w<12?1:2,b=w*2.39996+n()*.28,g=Math.cos(b),z=Math.sin(b),S=-z,M=g,m=(y===0?1.85:y===1?2.55:2.35)*I(n,.88,1.14),x=y===0?1.35:y===1?.72:.12,k=y===0?-.15:y===1?-.85:-1.55,A=5;let G=i.clone();for(let q=1;q<=A;q++){const P=q/A,T=Math.sin(P*Math.PI*.85)*x+P*P*k,E=i.clone().add(h0(g*m*P,T,z*m*P));G0(o,G,E,o0(.028,.008,(q-1)/A),o0(.028,.005,P),4);const R=q===1?1:2;for(let W=0;W<R;W++){const D=(W+.5)/R,_=(q-1+D)/A;if(_<.16)continue;const L=G.clone().lerp(E,D),C=Math.sin(Math.min(1,(_-.12)/.88)*Math.PI),B=(.36+.44*C)*I(n,.88,1.12),H=.055+.03*C,N=I(n,.55,.88);for(const V of[-1,1]){const U=h0(S*V*.76+g*.48,.24-.55*_,M*V*.76+z*.48).normalize(),J=L.clone().addScaledVector(U,B*.52);J.y+=.05;const c0=L.clone().addScaledVector(U,B);c0.y-=B*.36;const g0=h0(g*H*.5,.02,z*H*.5);t.seed=N,t.quad(me(L),me(J.clone().add(g0)),me(c0),me(J.clone().sub(g0)))}}G=E}}}function ks(e,o,t,n,s,a,c,l=0){const f=l0(s,a)+l,d=1.05*c,p=h0(s,f-.16-l,a),v=h0(s+I(n,-.06,.06),f+d,a+I(n,-.06,.06));G0(e,p,v,.19*c,.15*c,7);const u=13;for(let r=0;r<u;r++){const h=r*2.39996+n()*.25,i=r<4?.88:r<9?.52:.16,w=(.72+n()*.28)*c,y=Math.cos(h),b=Math.sin(h),g=v.clone().add(h0(y*w*Math.cos(i),Math.sin(i)*w,b*w*Math.cos(i)));G0(o,v,g,.022*c,.014*c,4);const z=(.62+n()*.16)*c;for(let S=-3;S<=3;S++){const M=h+S*.26,m=z*(1-Math.abs(S)*.07),x=(.24-Math.abs(S)*.04)*c,k=(.28+Math.abs(S)*.05)*c;qa(t,g,M,m,.095*c,x,k,I(n,.42,.78))}}}function A3(e,o,t,n,s,a,c=.16){const l=l0(n,s),f=l+c,d=h0(n,f+.68,s);G0(e,h0(n,l-.15,s),d,.19,.135,8);const p=h0(n,f+a,s);G0(o,d.clone().add(h0(0,-.06,0)),p,.115,.062,6);for(let v=0;v<18;v++){const u=v*2.39996+I(t,-.18,.18),r=v/18,h=h0(n+Math.cos(u)*.05,f+.56+r*.55,s+Math.sin(u)*.05),i=.28+I(t,.14,.62),w=n+Math.cos(u)*i,y=s+Math.sin(u)*i,b=h0(w,h.y+I(t,.16,.34),y),g=f+a*I(t,.62,.98),z=h0(w+Math.cos(u)*.05,g,y+Math.sin(u)*.05);if(G0(o,h,b,.088,.072,6),G0(o,b,z,.074,.042,6),v%2===0){const S=b.clone().lerp(z,.38),M=S.x+Math.cos(u+.35)*.22,m=S.z+Math.sin(u+.35)*.22,x=h0(M,S.y+.16,m),k=h0(M,g-I(t,.12,.36),m);G0(o,S,x,.058,.048,6),G0(o,x,k,.05,.03,6)}}}function oc(e,o,t,n,s,a,c=0){const l=l0(n,s),f=h0(n,l+c+.42*a,s);G0(e,h0(n,l-.14,s),f,.085*a,.065*a,6);for(let d=0;d<20;d++){const p=d/20,v=d*2.39996+t()*.2,u=(.58+.26*(1-Math.abs(p-.5)))*a,r=(.58*p-.06)*a,h=.07*a,i=f.clone().add(h0(0,(p-.5)*.14*a,0));qa(o,i,v,u,.075*a,r,h,I(t,.32,.65))}}function ba(e,o,t,n,s,a=20,c=1,l=1){const f=s.length;if(f<2)return;const d=[];for(let u=0;u<f;u++){const r=s[Math.max(0,u-1)],h=s[Math.min(f-1,u+1)],i=h[0]-r[0],w=h[1]-r[1],y=Math.hypot(i,w)||1;d.push([w/y,-i/y])}const p=a+1,v=e.vertexCount;for(let u=0;u<f;u++){const[r,h]=s[u],[i,w]=d[u],y=l>1e-6?Math.max(0,Math.min(1,h/l)):0;for(let b=0;b<=a;b++){const g=b/a*Math.PI*2,z=Math.cos(g),S=Math.sin(g),M=b/a*c;e.vertex([o+z*r,t+h,n+S*r],r<1e-5?[0,w>=0?1:-1,0]:[z*i,w,S*i],M,y)}}for(let u=0;u+1<f;u++)for(let r=0;r<a;r++){const h=v+u*p+r,i=v+u*p+r+1,w=v+(u+1)*p+r,y=v+(u+1)*p+r+1;e.tri(i,h,w),e.tri(i,w,y)}}function Ps(e,o,t,n,s,a,c,l=10,f=6){const d=l+1,p=e.vertexCount;for(let v=0;v<=f;v++){const u=-Math.PI*.5+v/f*Math.PI,r=Math.cos(u),h=Math.sin(u);for(let i=0;i<=l;i++){const w=i/l*Math.PI*2,y=Math.cos(w),b=Math.sin(w),g=y*r,z=h,S=b*r;e.vertex([o+g*s,t+z*a,n+S*c],[g,z,S],i/l,v/f)}}for(let v=0;v<f;v++)for(let u=0;u<l;u++){const r=p+v*d+u,h=p+v*d+u+1,i=p+(v+1)*d+u,w=p+(v+1)*d+u+1;e.tri(h,r,i),e.tri(h,i,w)}}function I3(e,o,t=2){let n=e.map(s=>[s[0],s[1]]);for(let s=0;s<t&&!(n.length<3);s++){const a=[];o||a.push(n[0]);const c=o?n.length:n.length-1;for(let l=0;l<c;l++){const f=n[l],d=n[(l+1)%n.length];a.push([f[0]*.75+d[0]*.25,f[1]*.75+d[1]*.25]),a.push([f[0]*.25+d[0]*.75,f[1]*.25+d[1]*.75])}o||a.push(n[n.length-1]),n=a}return n}function As(e,o,t,n,s,a,c,l=0,f=.12,d=.38,p=2,v=l0){const u=p>0?I3(n,c,p):[...n],r=u.length;if(r<(c?3:2))return;const i=s*.82*.5,w=a*.93,y=Math.min(.1,w*.2),b=Math.min(.075,i*.28),g=[];for(let m=0;m<r;m++){const x=u[c?(m-1+r)%r:Math.max(0,m-1)],k=u[m],A=u[c?(m+1)%r:Math.min(r-1,m+1)];let G=k[0]-x[0],q=k[1]-x[1];const P=Math.hypot(G,q);P>1e-6&&(G/=P,q/=P);let T=A[0]-k[0],E=A[1]-k[1];const R=Math.hypot(T,E);R>1e-6&&(T/=R,E/=R);let W=P>1e-6&&R>1e-6?G+T:R>1e-6?T:G,D=P>1e-6&&R>1e-6?q+E:R>1e-6?E:q;const _=Math.hypot(W,D)||1;W/=_,D/=_;const L=-D,C=W;let B=1;if(P>1e-6&&R>1e-6){const H=L*-q+C*G;B=H>.4?Math.min(1.35,1/H):1.35}g.push({rx:L,rz:C,scale:B})}const z=u.map(([m,x])=>v(m,x)),S=(m,x,k)=>[u[m][0]+g[m].rx*x*g[m].scale,k,u[m][1]+g[m].rz*x*g[m].scale],M=c?r:r-1;for(let m=0;m<M;m++){const x=(m+1)%r,k=z[m]-.14,A=z[x]-.14,G=z[m]+l+w,q=z[x]+l+w,P=G-y,T=q-y;e.quad(S(m,i,k),S(x,i,A),S(x,i*.96,T),S(m,i*.96,P)),e.quad(S(m,i*.96,P),S(x,i*.96,T),S(x,i-b,q),S(m,i-b,G)),e.quad(S(x,-i,A),S(m,-i,k),S(m,-i*.96,P),S(x,-i*.96,T)),e.quad(S(x,-i*.96,T),S(m,-i*.96,P),S(m,-(i-b),G),S(x,-(i-b),q)),e.quad(S(m,-(i-b),G),S(m,i-b,G),S(x,i-b,q),S(x,-(i-b),q)),e.quad(S(m,i,k),S(m,-i,k),S(x,-i,A),S(x,i,A))}if(!c){const m=z[0]-.14,x=z[0]+l+w;e.quad(S(0,-i,m),S(0,i,m),S(0,i-b,x),S(0,-(i-b),x));const k=r-1,A=z[k]-.14,G=z[k]+l+w;e.quad(S(k,i,A),S(k,-i,A),S(k,-(i-b),G),S(k,i-b,G))}for(let m=0;m<M;m++){const x=u[m],k=u[(m+1)%r],A=k[0]-x[0],G=k[1]-x[1],q=Math.hypot(A,G);if(q<.04)continue;const P=A/q,T=G/q,E=-T,R=P,W=Math.max(1,Math.round(q/.19));for(let D=0;D<W;D++){const _=(D+.5+I(t,-.22,.22))/W,L=x[0]+A*_,C=x[1]+G*_,B=v(L,C)+l,H=a>.9?4:3;for(const N of[-1,1])for(let V=0;V<H;V++){const U=(V+.5+I(t,-.2,.2))/H,J=B+a*(.08+.84*U),c0=N*i*(V===H-1?.88:.98),g0=h0(L+E*c0,J,C+R*c0),p0=h0(E*N*I(t,.45,.95)+P*I(t,-.75,.75),I(t,-.22,.62),R*N*I(t,.45,.95)+T*I(t,-.75,.75));Ge(o,g0,p0,I(t,.12,.19),I(t,.08,.13),I(t,-1.1,1.1),.02,I(t,f,d))}for(const N of[-.6,0,.6]){const V=N*i+I(t,-.04,.04),U=h0(L+E*V,B+a*I(t,.88,.97),C+R*V),J=h0(E*I(t,-.65,.65)+P*I(t,-.75,.75),I(t,.28,.8),R*I(t,-.65,.65)+T*I(t,-.75,.75));Ge(o,U,J,I(t,.13,.2),I(t,.09,.14),I(t,-1.2,1.2),.022,I(t,f,d))}}}}function Is(e,o,t,n,s,a,c=0){const l=l0(n,s)+c,f=h0(n,l-.14,s),d=16;for(let p=0;p<d;p++){const v=p<6?0:p<12?1:2,u=p*2.39996+I(t,-.22,.22),r=(v===0?.22:v===1?.52:.76)*a*I(t,.82,1.18),h=(v===0?1.42:v===1?1.12:.78)*a*I(t,.86,1.14),i=Math.cos(u),w=Math.sin(u),y=h0(n+i*r,l+h,s+w*r);G0(e,f,y,.026*a,.015*a,5);const b=(v===0?.78:v===1?.88:.74)*a*I(t,.88,1.14),g=(.28+.08*(1-v*.2))*a*I(t,.88,1.14),z=h0(i*.82,v===0?.72:v===1?.42:.16,w*.82).normalize(),S=y.clone().addScaledVector(z,b*.54),M=h0(i*.94,v===0?.24:v===1?-.14:-.36,w*.94).normalize(),m=I(t,.44,.82);Ge(o,y,z,b*.62,g,I(t,-.35,.35),.045*a,m),Ge(o,S,M,b*.58,g*.86,I(t,-.45,.45),.035*a,m+.04)}}function Y1(e,o,t,n,s,a,c,l,f=0,d=.14,p=.38,v=l0){const u=l?s.length:s.length-1,r=a*.76,h=c*.9;for(let i=0;i<u;i++){const w=s[i],y=s[(i+1)%s.length],b=y[0]-w[0],g=y[1]-w[1],z=Math.hypot(b,g);if(z<.05)continue;const S=b/z,m=-(g/z),x=S,k=Math.max(1,Math.ceil(z/1.2));for(let q=0;q<k;q++){const P=q/k,T=(q+1)/k,E=w[0]+b*P,R=w[1]+g*P,W=w[0]+b*T,D=w[1]+g*T,_=v(E,R),L=v(W,D),C=r*.5,B=[[E-m*C,_-.12,R-x*C],[W-m*C,L-.12,D-x*C],[W+m*C,L-.12,D+x*C],[E+m*C,_-.12,R+x*C]],H=[[E-m*C*.94,_+f+h,R-x*C*.94],[W-m*C*.94,L+f+h,D-x*C*.94],[W+m*C*.94,L+f+h,D+x*C*.94],[E+m*C*.94,_+f+h,R+x*C*.94]];bo(e,B,H)}const G=Math.max(1,Math.round(z/.42));for(let q=0;q<G;q++){const P=(q+.5)/G,T=w[0]+b*P+(n()-.5)*.06,E=w[1]+g*P+(n()-.5)*.06,R=v(T,E),W=R+f,D=h0(T,R-.12,E),_=h0(T,W+c*I(n,.78,.88),E);G0(o,D,_,.018,.008,4),xa(o,t,n,_.clone(),h0((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,d,p);for(const L of[-1,1]){const C=W+c*I(n,.36,.72),B=h0(T,C,E),H=h0(m*L,I(n,.08,.45),x*L).normalize();xa(o,t,n,B,H,a*.44,.21,.11,4,d,p)}}}}function Tr(e,o,t,n,s,a,c,l,f=36,d=0,p=.14,v=.4){const r=c*.84*.5,h=l*.94,i=Math.min(.11,h*.18),w=Math.min(.085,r*.24),y=[],b=[],g=[];for(let P=0;P<f;P++){const T=P/f*Math.PI*2,E=Math.cos(T),R=Math.sin(T);y.push(E),b.push(R),g.push(l0(n+E*a,s+R*a))}const z=(P,T,E)=>[n+y[P]*T,E,s+b[P]*T],S=a+r,M=a+r*.98,m=a+r-w,x=Math.max(.2,a-r),k=Math.max(.2,a-r*.98),A=Math.max(.2,a-r+w);for(let P=0;P<f;P++){const T=(P+1)%f,E=g[P]-.12,R=g[T]-.12,W=g[P]+d+h,D=g[T]+d+h,_=W-i,L=D-i;e.quad(z(T,S,R),z(P,S,E),z(P,M,_),z(T,M,L)),e.quad(z(T,M,L),z(P,M,_),z(P,m,W),z(T,m,D)),e.quad(z(P,x,E),z(T,x,R),z(T,k,L),z(P,k,_)),e.quad(z(P,k,_),z(T,k,L),z(T,A,D),z(P,A,W)),e.quad(z(P,A,W),z(T,A,D),z(T,m,D),z(P,m,W)),e.quad(z(T,x,R),z(P,x,E),z(P,S,E),z(T,S,R))}const G=2*Math.PI*a,q=Math.max(f*2,Math.round(G/.21));for(let P=0;P<q;P++){const T=(P+I(t,-.25,.25))/q*Math.PI*2,E=Math.cos(T),R=Math.sin(T),W=-R,D=E,_=l0(n+E*a,s+R*a)+d;for(let L=0;L<3;L++){const C=(L+.5+I(t,-.18,.18))/3,B=_+l*(.14+.78*C),H=a+r*(L===2?.88:.96),N=h0(n+E*H,B,s+R*H);for(let V=0;V<2;V++){const U=I(t,-.85,.85),J=h0(E*I(t,.45,.95)+W*U,I(t,-.25,.65),R*I(t,.45,.95)+D*U);Ge(o,N,J,I(t,.16,.24),I(t,.11,.16),I(t,-1.1,1.1),I(t,.015,.035),I(t,p,v))}}for(let L=0;L<2;L++){const C=_+l*(.34+.42*L+I(t,-.06,.06)),B=Math.max(.2,a-r*.94),H=h0(n+E*B,C,s+R*B),N=I(t,-.75,.75),V=h0(-E*I(t,.45,.9)+W*N,I(t,-.15,.55),-R*I(t,.45,.9)+D*N);Ge(o,H,V,I(t,.16,.23),I(t,.11,.16),I(t,-1,1),.025,I(t,p,v))}for(const L of[-r*.62,0,r*.62]){const C=a+L+I(t,-.05,.05),B=h0(n+E*C,_+l*I(t,.88,.96),s+R*C),H=h0(E*I(t,-.65,.65)+W*I(t,-.75,.75),I(t,.28,.78),R*I(t,-.65,.65)+D*I(t,-.75,.75));Ge(o,B,H,I(t,.17,.25),I(t,.12,.17),I(t,-1.2,1.2),.025,I(t,p,v))}}}function bn(e,o,t,n,s,a,c,l,f,d=.24,p=5,v){const u=v??l0(n,s),r=a*I(t,.34,.42),h=h0(n,u-.18,s),i=h0(n+I(t,-.14,.14),u+r*.55,s+I(t,-.14,.14)),w=h0(n+I(t,-.22,.22),u+r,s+I(t,-.22,.22));G0(e,h,i,d*1.15,d*.92,8),G0(e,i,w,d*.92,d*.74,8);for(let y=0;y<p;y++){const b=y/p*Math.PI*2+I(t,-.35,.35),g=c*I(t,.35,.56),z=(a-r)*I(t,.44,.65),S=w.clone().add(h0(Math.cos(b)*g,z,Math.sin(b)*g));G0(e,w,S,d*.52,d*.32,7);for(let M=0;M<3;M++){const m=b+(M-1)*.65+I(t,-.22,.22),x=c*I(t,.32,.55),k=(a-r)*I(t,.18,.46),A=S.clone().add(h0(Math.cos(m)*x,k,Math.sin(m)*x));G0(e,S,A,d*.28,d*.11,5);for(let G=0;G<4;G++){const q=m+(G-1.5)*.85+t()*.3,P=h0(Math.cos(q),I(t,-.15,.58),Math.sin(q)).normalize(),T=S.clone().lerp(A,.55+.45*(G/3));xa(e,o,t,T,P,I(t,.65,1.15),I(t,.42,.68),I(t,.24,.38),7,l,f)}}}}function T3(e,o,t,n,s,a,c,l=.34){const f=l0(n,s),d=a*I(t,.33,.39),p=h0(n,f-.22,s),v=h0(n+I(t,-.12,.12),f+d*.54,s+I(t,-.12,.12)),u=h0(n+I(t,-.18,.18),f+d,s+I(t,-.18,.18));G0(e,p,v,l*1.18,l*.94,8),G0(e,v,u,l*.94,l*.78,8);const r=(w,y,b)=>{for(let g=0;g<b;g++){const z=g*2.39996+t()*.65,S=I(t,-.45,.72),M=y*I(t,.08,.68),m=Math.cos(S),x=h0(Math.cos(z)*m,Math.sin(S),Math.sin(z)*m),k=w.clone().addScaledVector(x,M),A=x.clone().add(h0(I(t,-.35,.35),I(t,-.25,.42),I(t,-.35,.35))),G=I(t,.45,.75),q=G*I(t,.68,.86);Ge(o,k,A,G,q,I(t,-1.25,1.25),G*I(t,.08,.18),I(t,1.55,1.98))}},h=7;for(let w=0;w<h;w++){const y=w/h*Math.PI*2+I(t,-.24,.24),b=w%3===0,g=c*I(t,b?.3:.42,b?.5:.64),z=(a-d)*I(t,b?.48:.28,b?.68:.52),S=u.clone().add(h0(Math.cos(y)*g,z,Math.sin(y)*g));G0(e,u,S,l*.54,l*.32,7);for(let M=0;M<4;M++){const m=y+(M-1.5)*.54+I(t,-.18,.18),x=c*I(t,.32,.56),k=(a-d)*I(t,b?.16:.04,b?.44:.34),A=S.clone().add(h0(Math.cos(m)*x,k,Math.sin(m)*x));A.y=Math.max(f+4.35,A.y),G0(e,S,A,l*.28,l*.11,5);const G=S.clone().lerp(A,.58);r(G,.95,10);for(let q=0;q<3;q++){const P=m+(q-1)*.72+I(t,-.22,.22),T=I(t,.85,1.45),E=I(t,-.18,.78),R=S.clone().lerp(A,.7+.3*(q/2)),W=R.clone().add(h0(Math.cos(P)*T,E,Math.sin(P)*T));W.y=Math.max(f+4.15,W.y),G0(e,R,W,.036,.012,4),r(W,1.05,14)}}}const i=f+a*.76;for(let w=0;w<18;w++){const y=w*2.39996+t()*.4,b=c*I(t,.14,.72),g=i+(1-b/(c*.85)*.55)*a*.19+I(t,-.4,.45);r(h0(n+Math.cos(y)*b,g,s+Math.sin(y)*b),1.15,10)}}function ao(e,o,t,n,s=3,a=0,c=0){if(o.length<2)return;const l=[],f=[],d=o.length;for(let m=0;m+1<d;m++){const x=o[Math.max(0,m-1)],k=o[m],A=o[m+1],G=o[Math.min(d-1,m+2)],q=t[Math.max(0,m-1)],P=t[m],T=t[m+1],E=t[Math.min(d-1,m+2)],R=m===d-2?s+1:s;for(let W=0;W<R;W++){const D=W/s,_=D*D,L=_*D,C=(B,H,N,V)=>.5*(2*H+(-B+N)*D+(2*B-5*H+4*N-V)*_+(-B+3*H-3*N+V)*L);l.push(h0(C(x.x,k.x,A.x,G.x),C(x.y,k.y,A.y,G.y),C(x.z,k.z,A.z,G.z))),f.push(Math.max(.004,C(q,P,T,E)))}}const p=l.length,v=n+1,u=[];for(let m=0;m<p;m++){const x=l[Math.max(0,m-1)],k=l[Math.min(p-1,m+1)];u.push(k.clone().sub(x).normalize())}const r=[],h=[],i=u[0],w=Math.abs(i.y)>.92?h0(1,0,0):h0(0,1,0);let y=i.clone().cross(w).normalize();for(let m=0;m<p;m++){const x=u[m],k=y.clone().addScaledVector(x,-y.dot(x));y=k.lengthSq()>1e-8?k.normalize():x.clone().cross(Math.abs(x.y)>.9?h0(1,0,0):h0(0,1,0)).normalize();const A=x.clone().cross(y).normalize();r.push(y.clone()),h.push(A)}const b=[],g=[],z=[0];for(let m=1;m<p;m++)z.push(z[m-1]+l[m].distanceTo(l[m-1]));for(let m=0;m<p;m++){const x=m/Math.max(1,p-1),k=m===0?f[1]-f[0]:m===p-1?f[p-1]-f[p-2]:(f[m+1]-f[m-1])*.5,A=m===0?Math.max(1e-4,z[1]-z[0]):m===p-1?Math.max(1e-4,z[p-1]-z[p-2]):Math.max(1e-4,(z[m+1]-z[m-1])*.5),G=k/A,q=[],P=[];for(let T=0;T<=n;T++){const E=T/n*Math.PI*2,R=Math.cos(E),W=Math.sin(E),D=r[m].clone().multiplyScalar(R).addScaledVector(h[m],W),_=a>0?1+a*(.62*Math.sin(E*5+c+x*4.2)+.38*Math.cos(E*3-c*1.3+x*6.5)):1,L=f[m]*_,C=l[m].clone().addScaledVector(D,L),B=D.clone().addScaledVector(u[m],-G).normalize();q.push(me(C)),P.push(me(B))}b.push(q),g.push(P)}const S=e.vertexCount;for(let m=0;m<p;m++){const x=z[m];for(let k=0;k<=n;k++)e.vertex(b[m][k],g[m][k],k/n*(2*Math.PI*f[m]),x)}for(let m=0;m+1<p;m++)for(let x=0;x<n;x++){const k=S+m*v+x,A=S+m*v+x+1,G=S+(m+1)*v+x,q=S+(m+1)*v+x+1;e.tri(k,A,q),e.tri(k,q,G)}const M=(m,x)=>{const k=x?u[m]:u[m].clone().negate(),A=me(k),G=l[m].clone().addScaledVector(k,x?f[m]*.25:0),q=e.vertex(me(G),A,0,0),P=e.vertexCount;for(let T=0;T<n;T++)e.vertex(b[m][T],A,0,0);for(let T=0;T<n;T++){const E=(T+1)%n;x?e.tri(q,P+T,P+E):e.tri(q,P+E,P+T)}};M(0,!1),M(p-1,!0)}function n1(e,o,t,n,s,a,c){const l=n.clone().normalize(),f=t.clone(),d=t.clone().addScaledVector(l,.1),p=t.clone().addScaledVector(l,.23),v=t.clone().addScaledVector(l,.34),u=t.clone().addScaledVector(l,.41);ao(e,[f,d,p,v,u],[s,a*.96,a*1.12,a*.88,a*.34],14,2,.1,o()*Math.PI*2);for(let r=0;r<5;r++){const h=r/5*Math.PI*2+I(o,-.28,.28),i=p.clone().add(h0(Math.cos(h)*a*.32,-.03,Math.sin(h)*a*.32)),w=i.clone().add(h0(Math.cos(h)*a*.56,I(o,.02,.09),Math.sin(h)*a*.56)),y=w.clone().add(h0(Math.cos(h)*a*.22,.05,Math.sin(h)*a*.22));ao(e,[i,w,y],[a*.46,a*.4,a*.14],10,2,.08,r)}for(let r=0;r<c;r++){const h=r/c*Math.PI*2+I(o,-.32,.32),i=a*I(o,.22,.68),w=v.clone().add(h0(Math.cos(h)*i,I(o,-.05,.04),Math.sin(h)*i)),y=I(o,.22,.42),b=I(o,.06,.18),g=w.clone().add(h0(Math.cos(h)*b*.68,y*.52,Math.sin(h)*b*.68)),z=g.clone().add(h0(Math.cos(h+I(o,-.3,.3))*b*.36,y*.48,Math.sin(h+I(o,-.3,.3))*b*.36)),S=I(o,.02,.03);if(ao(e,[w,g,z],[S,S*.58,.007],8,2),r%2===0){const M=h+(r%4===0?.65:-.65),m=I(o,.14,.24),x=g.clone().add(h0(Math.cos(M)*m*.55,m*.84,Math.sin(M)*m*.55));ao(e,[g,g.clone().lerp(x,.55),x],[S*.55,S*.35,.006],6,1)}}}function E3(e,o,t,n){const s=l0(t,n),a=(h,i,w)=>h0(t+h,s+i,n+w),c=[a(0,-.2,0),a(.014,.16,-.01),a(.044,.66,-.026),a(.056,1.24,-.016),a(.02,1.76,.016),a(-.02,2.18,.028)];ao(e,c,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let h=0;h<5;h++){const i=h/5*Math.PI*2+I(o,-.22,.22),w=a(Math.cos(i)*.26,-.18,Math.sin(i)*.26),y=a(Math.cos(i)*.18,.12,Math.sin(i)*.18),b=a(Math.cos(i)*.09,.48,Math.sin(i)*.09);ao(e,[w,y,b],[.105,.078,.032],10,2)}const f=c[c.length-1];ao(e,[a(-.08,1.84,.05),a(-.22,1.96,.1),a(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const d=[f.clone().add(h0(.04,-.04,-.02)),a(.24,2.66,-.15),a(.42,3.2,-.27),a(.48,3.68,-.34),a(.46,4.04,-.34)];ao(e,d,[.158,.136,.122,.114,.124],12,3,.05,.9),n1(e,o,d[4],h0(.06,1,-.05),.124,.182,8);const p=[d[2].clone(),a(.64,3.38,-.18),a(.79,3.68,-.09)];ao(e,p,[.106,.092,.1],12,2,.06,2.1),n1(e,o,p[2],h0(.26,.95,.14),.1,.154,7);const v=[f.clone().add(h0(-.04,-.04,.02)),a(-.24,2.62,.14),a(-.38,3.16,.25),a(-.44,3.64,.3),a(-.4,3.98,.29)];ao(e,v,[.152,.132,.118,.11,.12],12,3,.05,1.7),n1(e,o,v[4],h0(-.08,1,.06),.12,.176,8);const u=[f.clone().add(h0(-.1,.08,.06)),a(-.46,2.64,.28),a(-.76,3,.45),a(-.84,3.44,.49)];ao(e,u,[.122,.102,.092,.1],12,3,.06,2.8),n1(e,o,u[3],h0(-.18,.98,.12),.1,.152,7);const r=[f.clone().add(h0(-.02,0,-.04)),a(-.08,2.74,-.34),a(-.14,3.28,-.56),a(-.12,3.72,-.62)];ao(e,r,[.132,.112,.1,.108],12,3,.05,3.6),n1(e,o,r[3],h0(-.04,.98,-.18),.108,.156,7)}function D3(e,o,t,n,s,a,c){const l=l0(s,a),f=[h0(s,l-.2,a),h0(s,l+c*.35,a),h0(s,l+c*.72,a),h0(s,l+c,a)];ao(e,f,[.3,.22,.12,.028],12,3);const d=19;for(let v=0;v<d;v++){const u=v/(d-1),r=l+o0(2.4,c-.18,u),h=o0(3.45,.38,Math.pow(u,.9)),i=v<7?8:v<14?7:6,w=v*.68;for(let y=0;y<6;y++){const b=w+y/6*Math.PI*2+I(n,-.18,.18),g=h0(s+Math.cos(b)*.14,r-.04,a+Math.sin(b)*.14),z=h0(Math.cos(b)*.85,.52,Math.sin(b)*.85);Ge(t,g,z,o0(.64,.28,u),o0(.24,.13,u),I(n,-.45,.45),.035,I(n,.08,.24))}for(let y=0;y<i;y++){const b=w+y/i*Math.PI*2+I(n,-.07,.07),g=Math.cos(b),z=Math.sin(b),S=-z,M=g,m=h0(s,r,a),x=h0(s+g*h*.56,r-h*.06,a+z*h*.56),k=h0(s+g*h,r+h*.19,a+z*h);G0(e,m,x,o0(.052,.02,u),o0(.032,.012,u),5),G0(o,m.clone().lerp(x,.18),x.clone().add(h0(0,.03,0)),o0(.14,.06,u),o0(.11,.045,u),6),G0(o,x.clone().add(h0(0,.03,0)),k.clone().add(h0(0,.04,0)),o0(.11,.045,u),o0(.042,.018,u),6);const A=Math.max(5,Math.round(h*4.2));for(let G=1;G<=A;G++){const q=G/A,P=q<.56?m.clone().lerp(x,q/.56):x.clone().lerp(k,(q-.56)/.44),T=o0(1,.58,q*.72)*o0(1,.48,u);for(const E of[-1,1]){const R=h0(g*.64+S*E*.74,I(n,.24,.58),z*.64+M*E*.74);Ge(t,P,R,I(n,.34,.48)*T,I(n,.14,.2)*T,I(n,-.55,.55),.03,I(n,.08,.3));const W=h0(g*.42+S*E*.46,I(n,.72,1.08),z*.42+M*E*.46);Ge(t,P.clone().add(h0(0,.03,0)),W,I(n,.24,.36)*T,I(n,.11,.16)*T,I(n,-.7,.7),.025,I(n,.1,.34))}}for(let G=0;G<4;G++){const q=h0(g*.78+S*(G-1.5)*.36,I(n,.55,.98),z*.78+M*(G-1.5)*.36);Ge(t,k,q,o0(.38,.2,u),o0(.15,.09,u),I(n,-.45,.45),.025,I(n,.1,.32))}}}const p=h0(s,l+c-.22,a);G0(o,p,p.clone().add(h0(0,.65,0)),.075,.014,6);for(let v=0;v<10;v++){const u=v*2.39996+n()*.22,r=p.clone().add(h0(Math.cos(u)*.05,v*.06,Math.sin(u)*.05)),h=h0(Math.cos(u)*.32,1,Math.sin(u)*.32);Ge(t,r,h,I(n,.26,.38),I(n,.1,.15),I(n,-.45,.45),.02,I(n,.08,.28))}}function G3(e,o,t,n,s,a,c,l,f){const d=l0(n,s),p=I(t,-.07,.07),v=I(t,-.07,.07),u=t()*Math.PI*2,r=10,h=[0,.16,.38,.58,.75,.87,.94],i=[.94,.98,.94,.82,.64,.38,.18],w=[];for(let m=0;m<h.length;m++){const x=h[m],k=m===0?d-.22:d+a*x,A=n+p*x,G=s+v*x,q=c*i[m],P=[];for(let T=0;T<r;T++){const E=T/r*Math.PI*2+u*.25,R=1+.08*Math.sin(E*2+u+x*3.1)+.05*Math.cos(E*3-u*1.4+x*4.5),W=q*R;P.push([A+Math.cos(E)*W,k,G+Math.sin(E)*W])}w.push(P)}for(let m=0;m+1<w.length;m++){const x=w[m],k=w[m+1];for(let A=0;A<r;A++){const G=(A+1)%r;e.quad(x[G],x[A],k[A],k[G])}}const y=[n+p*.97,d+a*.97,s+v*.97],b=w[w.length-1],g=[0,1,0],z=e.vertex(y,g,0,0);for(let m=0;m<r;m++){const x=(m+1)%r,k=e.vertex(b[x],g,0,0),A=e.vertex(b[m],g,0,0);e.tri(z,k,A)}const S=12;for(let m=0;m<S;m++){const x=.06+m/(S-1)*.88,k=d+a*x,A=n+p*x,G=s+v*x,q=x<.36?o0(.95,.98,x/.36):o0(.98,.22,Math.pow((x-.36)/.64,1.25)),P=c*q,T=8;for(let E=0;E<T;E++){const R=u+m*.48+E/T*Math.PI*2+I(t,-.18,.18),W=Math.cos(R),D=Math.sin(R),L=W*l+D*f>-.15?4:1,C=h0(A+W*P*.9,k,G+D*P*.9),B=-D,H=W;for(let N=0;N<L;N++){const V=C.clone().add(h0(B*I(t,-.16,.16)+W*I(t,-.04,.05),I(t,-.2,.22),H*I(t,-.16,.16)+D*I(t,-.04,.05))),U=h0(W*I(t,.36,.72)+B*I(t,-.34,.34),I(t,.65,1.08),D*I(t,.36,.72)+H*I(t,-.34,.34)),J=o0(.37,.23,x)*I(t,.84,1.18),c0=J*I(t,.44,.58);Ge(o,V,U,J,c0,I(t,-.75,.75),J*.09,I(t,.1,.46))}}}const M=h0(n+p*.94,d+a*.92,s+v*.94);for(let m=0;m<12;m++){const x=m*2.39996+t()*.35,k=c*I(t,.06,.24),A=M.clone().add(h0(Math.cos(x)*k,I(t,-.14,.16),Math.sin(x)*k)),G=h0(Math.cos(x)*I(t,.28,.55),I(t,.75,1.05),Math.sin(x)*I(t,.28,.55)),q=I(t,.23,.33);Ge(o,A,G,q,q*I(t,.46,.6),I(t,-.8,.8),q*.09,I(t,.12,.44))}}function Er(e,o,t,n,s,a=0){const c=o(e.base.ironGreen),l=o(e.base.steel),f=o(e.base.ceramicWhite),d=l0(t,n)+a;G0(c,h0(t,d-.18-a,n),h0(t,d+.04,n),.075,.075,8),Ae(c,t,n,1,0,-.14,.14,-.14,.14,d-.02,d+.035);for(const h of[-.1,.1])for(const i of[-.1,.1])G0(l,h0(t+h,d+.03,n+i),h0(t+h,d+.055,n+i),.012,.012,6);const p=d+s-.56;G0(c,h0(t,d+.035,n),h0(t,d+.52,n),.095,.068,10),G0(c,h0(t,d+.52,n),h0(t,p,n),.056,.038,10),G0(c,h0(t,d+.49,n),h0(t,d+.55,n),.088,.078,10);const v=p+.09,u=v+.28,r=u+.19;G0(c,h0(t,p,n),h0(t,v,n),.065,.14,6),G0(f,h0(t,v,n),h0(t,u,n),.135,.195,6);for(let h=0;h<6;h++){const i=h/6*Math.PI*2;G0(c,h0(t+Math.cos(i)*.142,v,n+Math.sin(i)*.142),h0(t+Math.cos(i)*.202,u,n+Math.sin(i)*.202),.011,.011,4)}G0(c,h0(t,u,n),h0(t,r,n),.25,.025,6),G0(c,h0(t,r,n),h0(t,r+.08,n),.024,.008,6)}function Dr(e,o,t,n,s=.87){const a=o(e.redStripe),c=o(e.base.ironBlack),l=l0(t,n);ba(c,t,l,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const f=.074;ba(a,t,l,n,[[f,.01],[f,s*.34],[f,s*.69],[f,s-.042],[f*.94,s-.022],[f*.72,s-.007],[f*.36,s],[0,s+.004]],20,1,s)}function Gr(e,o,t,n,s=0){const a=o(e.base.painted),c=o(e.base.lifeRing),l=o(e.redStripe),f=o(e.base.ironBlack),d=o(e.base.steel),p=n[0]-t[0],v=n[1]-t[1],u=Math.hypot(p,v)||1,r=p/u,h=v/u,i=l0(t[0],t[1]),w=l0(n[0],n[1]);Ae(f,t[0],t[1],r,h,-.21,.21,-.19,.19,i-.12,i+.08),Ae(a,t[0],t[1],r,h,-.19,.19,-.17,.17,i+.08,i+1.04),Ae(c,t[0],t[1],r,h,-.2,.2,-.18,.18,i+1.04,i+1.12),G0(d,h0(t[0]-h*.17,i+.95,t[1]+r*.17),h0(t[0]-h*.25,i+.95,t[1]+r*.25),.075,.068,12);const y=-h,b=r,g=.21,z=h0(t[0]+y*g+r*.05,i+.95,t[1]+b*g+h*.05),S=h0(n[0]+y*g-r*.02,w+.95,n[1]+b*g-h*.02),M=z.distanceTo(S),m=t[0]+y*g,x=i+.95,k=t[1]+b*g,A=s*Math.PI/180,G=Math.cos(A),q=Math.sin(A),P=s>0?0:(w-i)/Math.max(.1,M),T=(c0,g0,p0)=>[m+r*(c0*G-g0*q)+y*p0,x+c0*q+g0*G+c0*P,k+h*(c0*G-g0*q)+b*p0],E=2,R=2+M+.04,W=T(-.04,-.045,-.024),D=T(M,-.045,-.024),_=T(M,-.045,.024),L=T(-.04,-.045,.024),C=T(-.04,.045,-.024),B=T(M,.045,-.024),H=T(M,.045,.024),N=T(-.04,.045,.024);l.quadUV(L,_,H,N,[E,0],[R,0],[R,.09],[E,.09]),l.quadUV(D,W,C,B,[R,0],[E,0],[E,.09],[R,.09]),l.quadUV(N,H,B,C,[E,0],[R,0],[R,.05],[E,.05]),l.quadUV(W,D,_,L,[E,0],[R,0],[R,.05],[E,.05]),l.quadUV(_,D,B,H,[R,0],[R+.05,0],[R+.05,.09],[R,.09]),l.quadUV(W,L,N,C,[E,0],[E+.05,0],[E+.05,.09],[E,.09]);const V=n[0]+y*g,U=n[1]+b*g,J=l0(V,U);Ae(d,V,U,r,h,-.11,.11,-.11,.11,J-.1,J+.025),Ae(c,V,U,r,h,-.04,.04,-.04,.04,J+.025,J+.91),G0(c,h0(V,J+.9,U),h0(V+y*.075,J+1.03,U+b*.075),.018,.014,6),G0(c,h0(V,J+.9,U),h0(V-y*.075,J+1.03,U-b*.075),.018,.014,6),Ae(f,V,U,r,h,-.09,-.04,-.04,.04,J+.52,J+.64)}function q3(e,o,t){const n=o(e.carPaint),s=o(e.carGlass),a=o(e.tyre),c=o(e.base.steel),l=o(e.base.ironBlack),f=o(e.base.ceramicWhite),d=o(e.base.lifeRing),p=t.length,v=t.width,u=t.height,r=Math.cos(t.angle),h=Math.sin(t.angle),i=-h,w=r,y=p*.31,b=l0(t.x-r*y,t.z-h*y),g=l0(t.x+r*y,t.z+h*y),z=E0=>o0(b,g,E0/(2*y)+.5),S=(E0,b0,ft)=>[t.x+r*E0+i*ft,z(E0)+b0,t.z+h*E0+w*ft],M=(E0,b0,ft,Y0,C0)=>[S(E0,C0,ft),S(b0,C0,ft),S(b0,C0,Y0),S(E0,C0,Y0)],m=(E0,b0,ft=!0)=>{const Y0=b0.length,C0=b0[0].length,J0=Array.from({length:Y0},()=>Array.from({length:C0},()=>[0,0,0])),j0=(K,e0,m0)=>{const X=b0[K+1][e0],d0=b0[K][e0],S0=b0[K+1][m0],w0=d0[0]-X[0],y0=d0[1]-X[1],k0=d0[2]-X[2],$0=S0[0]-X[0],L0=S0[1]-X[1],st=S0[2]-X[2],ot=y0*st-k0*L0,B0=k0*$0-w0*st,tt=w0*L0-y0*$0;for(const[wt,xt]of[[K+1,e0],[K,e0],[K,m0],[K+1,m0]])J0[wt][xt][0]+=ot,J0[wt][xt][1]+=B0,J0[wt][xt][2]+=tt};for(let K=0;K+1<Y0;K++)for(let e0=0;e0+1<C0;e0++)j0(K,e0,e0+1);const O=E0.vertexCount;for(let K=0;K<Y0;K++)for(let e0=0;e0<C0;e0++){const m0=J0[K][e0],X=Math.hypot(m0[0],m0[1],m0[2])||1;E0.vertex(b0[K][e0],[m0[0]/X,m0[1]/X,m0[2]/X],K/Math.max(1,Y0-1),e0/Math.max(1,C0-1))}for(let K=0;K+1<Y0;K++)for(let e0=0;e0+1<C0;e0++){const m0=O+(K+1)*C0+e0,X=O+K*C0+e0,d0=O+K*C0+(e0+1),S0=O+(K+1)*C0+(e0+1);E0.tri(m0,X,d0),E0.tri(m0,d0,S0)}if(ft)for(let K=0;K+1<Y0;K++)E0.quad(b0[K+1][C0-1],b0[K][C0-1],b0[K][0],b0[K+1][0]);const Y=(K,e0)=>{let m0=0,X=0,d0=0;for(const $0 of K)m0+=$0[0],X+=$0[1],d0+=$0[2];const S0=[m0/C0,X/C0,d0/C0],w0=e0?[r,0,h]:[-r,0,-h],y0=E0.vertex(S0,w0,0,0),k0=E0.vertexCount;for(let $0=0;$0<C0;$0++){const L0=e0?Y0-1:0,st=J0[L0][$0],ot=Math.hypot(st[0],st[1],st[2])||1;let B0=w0[0]*.65+st[0]/ot*.35,tt=w0[1]*.65+st[1]/ot*.35,wt=w0[2]*.65+st[2]/ot*.35;const xt=Math.hypot(B0,tt,wt)||1;E0.vertex(K[$0],[B0/xt,tt/xt,wt/xt],0,0)}for(let $0=0;$0<C0;$0++){const L0=($0+1)%C0;e0?E0.tri(y0,k0+$0,k0+L0):E0.tri(y0,k0+L0,k0+$0)}};Y(b0[0],!1),Y(b0[Y0-1],!0)},x=(E0,b0,ft,Y0,C0,J0,j0,O,Y,K,e0,m0,X)=>[S(E0,b0,-ft),S(E0,Y0,-C0),S(E0,J0,-j0),S(E0,O,-Y),S(E0,K,-e0),S(E0,m0,-X),S(E0,m0,X),S(E0,K,e0),S(E0,O,Y),S(E0,J0,j0),S(E0,Y0,C0),S(E0,b0,ft)],k=u>1.53,A=u<=1.47,G=k?.325:.295,q=.2,P=v*.5,T=p*.5,E=k?.24:.2,R=k?.92:.83,W=k?.86:.76,D=k?.66:.57,_=k?.92:A?.86:.81;for(const E0 of[-1,1]){const b0=E0*y,ft=z(b0)+G;for(const Y0 of[-1,1]){const C0=Y0*(P-.018),J0=C0-Y0*q,j0=h0(t.x+r*b0+i*J0,ft,t.z+h*b0+w*J0),O=h0(t.x+r*b0+i*C0,ft,t.z+h*b0+w*C0);G0(a,j0,O,G,G,18);const Y=C0+Y0*.016,K=J0-Y0*.035;G0(l,h0(t.x+r*b0+i*K,ft+.022,t.z+h*b0+w*K),h0(t.x+r*b0+i*Y,ft+.022,t.z+h*b0+w*Y),G*1.13,G*1.09,16);const e0=h0(t.x+r*b0+i*(C0-Y0*.006),ft,t.z+h*b0+w*(C0-Y0*.006)),m0=h0(t.x+r*b0+i*(C0+Y0*.015),ft,t.z+h*b0+w*(C0+Y0*.015));G0(c,e0,m0,G*.68,G*.6,16);const X=h0(t.x+r*b0+i*(C0+Y0*.022),ft,t.z+h*b0+w*(C0+Y0*.022));G0(l,m0,X,G*.22,G*.16,10)}}bo(l,M(-T+.14,T-.14,-P+.16,P-.16,E-.04),M(-T+.1,T-.1,-P+.1,P-.1,E+.08)),n.seed=t.seed;const L=T*.43,C=A||k?-T+.28:-T*.64,B=o0(L,T-.22,.38),H=o0(L,T-.16,.74),N=[x(-T,E+.1,P*.64,E+.17,P*.76,.52,P*.81,_-.16,P*.78,_-.06,P*.7,_-.03,P*.48),x(-T+.13,E+.03,P*.82,E+.09,P*.93,.55,P*.97,_-.09,P*.94,_-.01,P*.86,_+.02,P*.66),x(C,E,P*.89,E+.06,P*.97,.56,P,R-.08,P*.98,R,P*.91,R+.03,P*.72),x(o0(C,L,.34),E,P*.9,E+.06,P*.98,.55,P,R-.08,P*.98,R,P*.91,R+.025,P*.74),x(o0(C,L,.72),E,P*.9,E+.06,P*.98,.55,P,R-.08,P*.97,R-.01,P*.9,R+.02,P*.72),x(L,E,P*.89,E+.06,P*.97,.54,P,W-.06,P*.96,W+.01,P*.88,W+.055,P*.62),x(B,E+.01,P*.88,E+.07,P*.96,.51,P*.98,o0(W,D,.3)-.05,P*.93,o0(W,D,.28),P*.84,o0(W,D,.24)+.048,P*.56),x(H,E+.02,P*.84,E+.08,P*.92,.47,P*.94,o0(W,D,.74)-.04,P*.88,o0(W,D,.74)+.01,P*.78,o0(W,D,.72)+.045,P*.5),x(T-.13,E+.04,P*.76,E+.1,P*.86,.44,P*.89,D-.02,P*.82,D+.025,P*.72,D+.04,P*.44),x(T,E+.09,P*.58,E+.15,P*.69,.41,P*.74,D-.07,P*.68,D-.03,P*.58,D-.015,P*.34)];m(n,N,!0);const V=T*.06,U=k?-T+.34:A?-T+.42:-T*.44,J=o0(U,V,.52),c0=k?-T+.14:A?-T+.16:-T*.64,g0=L-.01,p0=P*.88,q0=P*.69,F0=P*.5,V0=u-.06,rt=(E0,b0,ft,Y0,C0,J0,j0)=>[S(E0,b0,-C0),S(E0,ft,-J0),S(E0,Y0,-j0),S(E0,Y0,j0),S(E0,ft,J0),S(E0,b0,C0)],x0=o0(R,V0,.54),nt=o0(p0,q0,.46)+.025;m(s,[rt(c0,R-.02,R+.04,R+.08,p0*.82,p0*.78,p0*.7),rt(o0(c0,U,.65),R-.02,o0(R,V0,.48),o0(R,V0,.82),p0*.94,nt*.94,q0*.96),rt(U+.06,R-.02,x0,V0-.008,p0,nt,q0),rt(J,R-.02,x0+.01,V0+.006,p0,nt+.01,q0+.008),rt(V-.04,R-.02,x0,V0-.01,p0*.98,nt*.98,q0*.98),rt(o0(V,g0,.58),R-.02,o0(R,V0,.36),o0(R,V0,.56),p0*.94,p0*.86,q0*.95),rt(g0,R-.02,R+.03,R+.06,p0*.84,p0*.78,p0*.68)],!1);const ht=(E0,b0,ft,Y0,C0)=>[S(E0,b0-.018,-Y0),S(E0,b0,-Y0*.94),S(E0,o0(b0,ft,.68),-o0(Y0,C0,.55)),S(E0,ft,-C0),S(E0,ft,C0),S(E0,o0(b0,ft,.68),o0(Y0,C0,.55)),S(E0,b0,Y0*.94),S(E0,b0-.018,Y0)];m(n,[ht(U-.04,V0-.018,u-.038,q0*.98,F0*.92),ht(U+.18,V0+.002,u-.006,q0+.014,F0+.02),ht(J,V0+.012,u+.008,q0+.018,F0+.025),ht(V-.16,V0+.004,u-.008,q0+.012,F0+.015),ht(V+.04,V0-.02,u-.044,q0*.97,F0*.9)],!0);for(const E0 of[-1,1]){const b0=E0*(p0*.85),ft=E0*(q0*.96),Y0=E0*(p0*.96),C0=E0*(q0*.98);G0(n,h0(...S(g0,R-.01,b0)),h0(...S(V,V0,ft)),.032,.026,8);const J0=o0(U,V,.5);G0(l,h0(...S(J0,R-.01,Y0)),h0(...S(J0,V0,C0)),.03,.026,8),G0(n,h0(...S(c0+.05,R-.01,Y0)),h0(...S(U+.04,V0,C0)),.052,.042,8);const j0=L-.16,O=h0(...S(j0,R+.01,E0*(P*.91))),Y=h0(...S(j0-.03,R+.048,E0*(P+.1)));G0(l,O,Y,.016,.014,6);const K=Math.min(E0*(P+.03),E0*(P+.14)),e0=Math.max(E0*(P+.03),E0*(P+.14)),m0=Math.min(E0*(P+.045),E0*(P+.125)),X=Math.max(E0*(P+.045),E0*(P+.125));bo(n,M(j0-.08,j0+.02,K,e0,R+.018),M(j0-.06,j0+.01,m0,X,R+.095))}bo(l,M(T-.09,T-.002,-.44,.44,E+.08),M(T-.1,T+.004,-.4,.4,E+.18)),bo(l,M(T-.09,T+.005,-.33,.33,D-.155),M(T-.11,T-.008,-.3,.3,D-.055));for(const E0 of[-1,1]){const b0=E0*.33,ft=E0*(P*.77),Y0=E0*(P*.95),C0=Math.min(b0,ft),J0=Math.max(b0,ft),j0=D-.135,O=D-.048;bo(l,M(T-.11,T+.002,C0,J0,j0-.014),M(T-.13,T-.012,C0,J0,O+.014));const Y=E0>0?[S(T+.008,j0,b0),S(T-.045,j0+.01,ft)]:[S(T-.045,j0+.01,ft),S(T+.008,j0,b0)],K=E0>0?[S(T-.012,O,b0),S(T-.07,O+.015,ft)]:[S(T-.07,O+.015,ft),S(T-.012,O,b0)];f.quad(Y[1],Y[0],K[0],K[1]);const e0=S(T-.045,j0+.01,ft),m0=S(T-.23,j0+.042,Y0),X=S(T-.07,O+.015,ft),d0=S(T-.26,O+.048,Y0);E0>0?f.quad(m0,e0,X,d0):f.quad(e0,m0,d0,X);const S0=E0*(P*.81),w0=E0*(P*.965),y0=_-.21,k0=_-.09,$0=Math.min(b0,S0),L0=Math.max(b0,S0);bo(l,M(-T-.006,-T+.08,$0,L0,y0-.012),M(-T+.006,-T+.095,$0,L0,k0+.012));const st=S(-T-.01,y0,b0),ot=S(-T+.042,y0+.01,S0),B0=S(-T+.01,k0,b0),tt=S(-T+.064,k0+.01,S0);E0>0?d.quad(st,ot,tt,B0):d.quad(ot,st,B0,tt);const wt=S(-T+.23,y0+.025,w0),xt=S(-T+.24,k0+.025,w0);E0>0?d.quad(ot,wt,xt,tt):d.quad(wt,ot,tt,xt)}bo(l,M(-T-.002,-T+.09,-P*.6,P*.6,E+.08),M(-T+.008,-T+.1,-P*.64,P*.64,E+.17)),bo(f,M(T-.025,T+.01,-.23,.23,E+.16),M(T-.03,T+.008,-.23,.23,E+.255)),bo(f,M(-T-.01,-T+.025,-.23,.23,E+.2),M(-T-.008,-T+.03,-.23,.23,E+.295))}function X1(e,o,t,n,s,a,c,l,f,d,p){const v=t(e),u=t(o.base.ironBlack),r=t(o.tyre),h=-c,i=a,w=p??l0(n,s),y=l*.5,b=f*.5;for(const z of[-1,1])for(const S of[-1,1]){const M=n+a*z*(y-.16)+h*S*(b-.16),m=s+c*z*(y-.16)+i*S*(b-.16);G0(r,h0(M-a*.03,w+.1,m-c*.03),h0(M+a*.03,w+.1,m+c*.03),.1,.1,8)}const g=(z,S,M)=>[n+a*z+h*M,w+S,s+c*z+i*M];bo(v,[g(-y+.07,.18,-b+.07),g(y-.07,.18,-b+.07),g(y-.07,.18,b-.07),g(-y+.07,.18,b-.07)],[g(-y+.02,d-.16,-b+.02),g(y-.02,d-.16,-b+.02),g(y-.02,d-.16,b-.02),g(-y+.02,d-.16,b-.02)]),Ae(v,n,s,a,c,-y-.02,y+.02,-b-.02,b+.02,w+d-.16,w+d-.08),bo(v,[g(-y,d-.08,-b),g(y,d-.08,-b),g(y,d-.08,b),g(-y,d-.08,b)],[g(-y+.1,d,-b+.08),g(y-.1,d,-b+.08),g(y-.1,d,b-.08),g(-y+.1,d,b-.08)]);for(const z of[-1,1])G0(u,h0(n+a*z*(y-.02),w+d*.56,s+c*z*(y-.02)),h0(n+a*z*(y+.07),w+d*.56,s+c*z*(y+.07)),.032,.028,6);Ae(u,n,s,a,c,-y*.6,y*.6,b+.01,b+.05,w+d-.14,w+d-.1)}function R3(e,o,t,n,s,a){const c=o(e.greenIgloo),l=o(e.base.ironBlack),f=o(e.base.steel),d=l0(t,n);G0(l,h0(t,d-.08,n),h0(t,d+.1,n),.74,.72,12);const p=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let h=0;h+1<p.length;h++)G0(c,h0(t,d+p[h][0],n),h0(t,d+p[h+1][0],n),p[h][1],p[h+1][1],12);G0(f,h0(t,d+1.63,n),h0(t,d+1.78,n),.06,.04,8);const v=Math.hypot(s,a)||1,u=s/v,r=a/v;G0(l,h0(t+u*.56,d+1.16,n+r*.56),h0(t+u*.69,d+1.2,n+r*.69),.14,.13,10)}function _3(e,o,t,n,s,a){const c=o(e.base.timberBench),l=o(e.base.ironBlack),f=l0(t,n),d=Math.hypot(s,a)||1,p=s/d,u=a/d,r=-p,h=1.55;for(let i=0;i<4;i++){const w=-.15+i*.105;Ae(c,t,n,u,r,-h*.5,h*.5,w-.044,w+.044,f+.425,f+.458)}for(let i=0;i<3;i++){const w=-.22-i*.025,y=f+.54+i*.115;Ae(c,t,n,u,r,-h*.5,h*.5,w-.016,w+.016,y,y+.088)}for(const i of[-h*.5+.14,h*.5-.14])Ae(l,t,n,u,r,i-.024,i+.024,.15,.2,f-.08,f+.44),Ae(l,t,n,u,r,i-.024,i+.024,-.25,-.2,f-.08,f+.86),Ae(l,t,n,u,r,i-.02,i+.02,-.22,.19,f+.39,f+.43),Ae(l,t,n,u,r,i-.022,i+.022,-.22,.18,f+.61,f+.645),Ae(l,t,n,u,r,i-.018,i+.018,.14,.18,f+.43,f+.62)}function W3(e,o,t,n,s,a){const c=o(e.base.steel),l=o(e.base.ceramicWhite),f=o(e.base.ironBlack),d=o(e.carGlass),p=l0(t,n),v=Math.hypot(s,a)||1,u=s/v,r=a/v,h=r,i=-u,w=3.25;G0(c,h0(t,p-.15,n),h0(t,p+w,n),.042,.036,10);const y=p+.84,b=p+2.28;Ae(c,t,n,h,i,-.37,.37,.04,.072,y-.02,b+.02),Ae(l,t,n,h,i,-.34,.34,.072,.08,y,b),Ae(l,t,n,h,i,-.34,.34,.032,.04,y,b),Ae(f,t,n,h,i,-.055,.055,.02,.14,p+2.7,p+2.79);const g=p+w;G0(f,h0(t,g-.02,n),h0(t+u*.42,g+.13,n+r*.42),.034,.028,6);const z=t+u*.44,S=n+r*.44,M=g+.14,m=(x,k,A)=>[z+h*x+u*A,M+k+A*.3,S+i*x+r*A];bo(f,[m(-.14,-.025,-.34),m(.14,-.025,-.34),m(.14,-.025,.34),m(-.14,-.025,.34)],[m(-.14,.025,-.34),m(.14,.025,-.34),m(.14,.025,.34),m(-.14,.025,.34)]),bo(d,[m(-.12,.025,-.31),m(.12,.025,-.31),m(.12,.025,.31),m(-.12,.025,.31)],[m(-.12,.034,-.31),m(.12,.034,-.31),m(.12,.034,.31),m(-.12,.034,.31)]),bo(l,[m(-.1,-.034,.02),m(.1,-.034,.02),m(.1,-.034,.3),m(-.1,-.034,.3)],[m(-.1,-.024,.02),m(.1,-.024,.02),m(.1,-.024,.3),m(-.1,-.024,.3)])}function C3(e,o,t,n,s,a){const c=o(e.base.steel),l=o(e.disabledBlue),f=o(e.sign("wheelchair")),d=l0(t,n),p=Math.hypot(s,a)||1,v=s/p,u=a/p,r=u,h=-v,i=2.15;G0(c,h0(t,d-.14,n),h0(t,d+i,n),.032,.03,12);const w=.25,y=d+i-.5,b=d+i;Ae(c,t,n,r,h,-w,w,.024,.042,y,b),Ae(l,t,n,r,h,-.242,w-.008,.042,.05,y+.008,b-.008);const g=(S,M,m)=>[t+r*S+v*m,M,n+h*S+u*m],z=w-.008;f.quadUV(g(-z,y+.008,.052),g(z,y+.008,.052),g(z,b-.008,.052),g(-z,b-.008,.052),[0,0],[1,0],[1,1],[0,1])}function L3(e,o){var d;const t=gt(39601),n=o(e.base.bark),s=o(e.base.palmBark),a=o(e.base.timberGreen),c=o(e.base.foliageCore),l=o(e.leaf),f=Ea(t,.55,(p,v,u,r,h)=>G0(n,p,v,u,r,h),(p,v,u,r,h,i,w)=>qa(l,p,v,u,r,h,i,w));{const[p,v]=fa,u=.16;Tr(c,l,t,p,v,4.45,.85,.78,36,u,.14,.4);const r=Mn.island.tallPalm;xn(s,a,l,t,r.x,r.z,r.height,18);const h=Mn.island.euphorbia;A3(n,a,t,h.x,h.z,h.height,u);for(const i of Mn.island.plants){const[w,y]=i.at;ks(s,a,l,t,w,y,i.scale,u)}for(const[i,w,y]of[[p+1.55,v-1.25,.95],[p-1.35,v+1.85,.85],[p+2,v+.15,.8]])oc(n,l,t,i,w,y,u)}{const p=Mn.centreRowPalms.items,v=[9.6,10.6,9.1,11,8.6,10.1];for(let M=0;M<G1.length;M++){const[m,x]=G1[M],k=(d=p[M])==null?void 0:d.at,A=Number.isFinite(m)?m:k?k[0]:-80,G=Number.isFinite(x)?x:k?k[1]:-30;xn(s,a,l,t,A,G,v[M%v.length],16)}As(c,l,t,[ae(123,-1.35),ae(126.2,-1.35),ae(129.3,-1.35)],.76,1.24,!1,.56,.16,.44,0),As(c,l,t,[ae(129,-1.35),ae(129,-3.1),ae(129,-4.85)],.72,.94,!1,.56,.1,.34,0);const u=ds.junctionLawn,[r,h]=ae(u.pollardedTree.s,u.pollardedTree.o);E3(n,t,r,h);{const[M,m]=ae(129.6,-6.4),x=l0(M,m),k=(T,E,R)=>h0(M+T,x+E,m+R);ao(n,[k(0,-.18,0),k(.05,.55,.04),k(.09,1.25,-.02),k(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const A=k(.02,1.85,-.06),G=[.2,1.85,3.45,5.05];for(const T of G){const E=I(t,.95,1.35),R=A.clone().add(h0(Math.cos(T)*E*.55,I(t,.45,.72),Math.sin(T)*E*.55)),W=A.clone().add(h0(Math.cos(T)*E,I(t,.95,1.32),Math.sin(T)*E));ao(n,[A,R,W],[.095,.062,.028],8,2),Ps(c,W.x,W.y+.12,W.z,.55,.36,.55,8,5);for(let D=0;D<18;D++){const _=D*2.39996+t()*.4,L=I(t,-.25,.85),C=Math.cos(L),B=h0(Math.cos(_)*C,Math.sin(L),Math.sin(_)*C),H=W.clone().addScaledVector(B,I(t,.12,.58)),N=I(t,.24,.36);Ge(l,H,B,N,N*.58,I(t,-1,1),.03,I(t,.38,.78))}}Ps(c,M,x+3.2,m,.92,.42,.92,10,6);for(let T=0;T<26;T++){const E=T*2.39996+t()*.35,R=I(t,.15,1.45),W=h0(M+Math.cos(E)*R,x+I(t,2.85,3.68),m+Math.sin(E)*R),D=h0(Math.cos(E)*.75,I(t,.1,.85),Math.sin(E)*.75),_=I(t,.24,.38);Ge(l,W,D,_,_*.56,I(t,-1.1,1.1),.03,I(t,.4,.8))}const[q,P]=ae(129.1,-7.2);Is(a,l,t,q,P,.52)}const[i,w]=ae(u.featheryTree.s,u.featheryTree.o);bn(n,l,t,i,w,4.6,2.1,.34,.74,.18,5);const[y,b]=ae(u.birdOfParadise.s,u.birdOfParadise.o);Is(a,l,t,y,b,.8);const[g,z]=ds.junctionLantern.at,S=Math.max(.14,ec(g,z)+.055-l0(g,z));Er(e,o,g,z,ds.junctionLantern.height,S);for(const M of Mn.westStripTrees.items){const[m,x]=M.at,k=ec(m,x);M.kind==="palm"?xn(s,a,l,t,m,x,9.4*M.scale,16,k):bn(n,l,t,m,x,5.8*M.scale,2.5*M.scale,.26,.64,.19,4,k)}for(const[M,m]of[[10,24],[32,46],[54,68],[82,95]])Y1(c,n,l,t,[zn(M,3.65),zn(m,3.65)],.55,.65,!1,0,.16,.38,ec)}{const p=o(e.plaster),v=o(e.base.timberDark),u=o(e.base.ironBlack),r=-42.75,h=-41.25,i=7.75,[w,y]=_e(0,0),[b,g]=_e(0,-1),z=Math.hypot(b-w,g-y)||1,S=(b-w)/z,M=(g-y)/z,m=(E,R)=>{const W=Math.abs(R-E),D=[],_=Math.max(2,Math.round(W/4));for(let N=0;N<=_;N++)D.push(_e(o0(E,R,N/_),i));As(c,l,t,D,1.04,3.65,!1,0,.1,.42,0);const L=E+.4,C=R-.4;if(C<=L)return;const H=Math.max(2,Math.round((C-L)/1.18)+1);for(let N=0;N<H;N++){const V=H>1?N/(H-1):.5,U=o0(L,C,V),J=N===0||N===H-1,c0=J?.04:I(t,0,.16),[g0,p0]=_e(U,i+c0),q0=5.1+.55*Math.sin(U*.14+.5)+.32*Math.cos(U*.33)+I(t,-.28,.34),F0=Math.max(4.35,Math.min(6.1,q0)),V0=J?.6:I(t,.6,.7);G3(c,l,t,g0,p0,F0,V0,S,M)}};m(-98,r-.38),m(h+.38,-11.2);{const E=_e(r,i),R=_e(h,i),W=R[0]-E[0],D=R[1]-E[1],_=Math.hypot(W,D)||1,L=W/_,C=D/_,B=_e((r+h)*.5,i),H=l0(B[0],B[1]);for(const V of[r-.18,h+.18]){const[U,J]=_e(V,i-.1),c0=l0(U,J);Ae(p,U,J,L,C,-.18,.18,-.2,.2,c0-.16,c0+2.28),Ae(p,U,J,L,C,-.22,.22,-.24,.24,c0+2.28,c0+2.36)}const N=9;for(let V=0;V<N;V++){const U=o0(-_*.48,_*.48,V/N),J=o0(-_*.48,_*.48,(V+.86)/N);Ae(v,B[0],B[1],L,C,U,J,-.028,.028,H+.05,H+2.02)}Ae(v,B[0],B[1],L,C,-_*.49,_*.49,-.045,.045,H+.35,H+.47),Ae(v,B[0],B[1],L,C,-_*.49,_*.49,-.045,.045,H+1.56,H+1.68),Ae(u,B[0],B[1],L,C,_*.34,_*.46,-.06,.06,H+1.02,H+1.12)}const x=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[E,R,W,D]of x)T3(n,l,t,E,R,W,D,.34);for(const E of Mn.eastRoadTrees.items.slice(0,4)){const[R,W]=E.at;bn(n,l,t,R,W,9.2*E.scale,3.1*E.scale,.22,.52,.24,5)}const[k,A]=[-100.4,-70.6];xn(s,a,l,t,k,A,11.2,18,l0(k,A)+.195);const[G,q]=_e(2.6,-5.6),[P,T]=_e(8.2,-4.4);xn(s,a,l,t,G,q,11.8,18),xn(s,a,l,t,P,T,10.6,16)}{const p=wo.parterre.corners,[v,u,r,h]=p,i=(v[0]+u[0]+r[0]+h[0])/4,w=(v[1]+u[1]+r[1]+h[1])/4,y=u[0]-v[0],b=u[1]-v[1],g=Math.hypot(y,b)||1,z=y/g,S=b/g,M=h[0]-v[0],m=h[1]-v[1],x=Math.hypot(M,m)||1,k=M/x,A=m/x,G=g*.5,q=x*.5,P=(O,Y)=>[i+z*O+k*Y,w+S*O+A*Y],T=wo.parterre.hedge.inset,E=G-T,R=q-T;Y1(c,n,l,t,[P(-E,-R),P(E,-R),P(E,R),P(-E,R)],.55,.65,!0,.04,.14,.36);const[W,D]=wo.parterre.fountain.centre;Tr(c,l,t,W,D,wo.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const O of[-1,1])for(const Y of[-1,1]){const K=[P(O*(E-1.15),Y*(R-1.25)),P(O*.9,Y*(R-1.25)),P(O*.9,Y*3.8),P(O*(E-1.15),Y*1.6)];Y1(c,n,l,t,K,.32,.44,!0,.04,.14,.38);const[e0,m0]=P(O*(E-2),Y*(R-2.3));f.shrub(h0(e0,l0(e0,m0)-.1,m0),O*2+Y,.52,.55,1.68)}const[_,L]=wo.parterre.nwCorner.topiaryAt,C=l0(_,L);G0(n,h0(_,C-.14,L),h0(_,C+.55,L),.13,.1,8),G0(c,h0(_,C+.42,L),h0(_,C+1.38,L),.56,.54,12);for(let O=0;O<18;O++){const Y=O/18*Math.PI*2,K=C+.48+O%3*.32;xa(n,l,t,h0(_,K,L),h0(Math.cos(Y),.25,Math.sin(Y)).normalize(),.52,.22,.12,4,.12,.34)}const[B,H]=wo.parterre.nwCorner.yuccaAt;oc(n,l,t,B,H,.72);const N=.18;As(c,l,t,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,N,.12,.38,2),As(c,l,t,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,N,.12,.38,2);for(const O of Mn.southEnd.plants){const[Y,K]=O.at;O.kind==="norfolk_pine"?D3(n,c,l,t,Y,K,13.5):O.kind==="fan_palm"?ks(s,a,l,t,Y,K,O.scale,N):O.kind==="bird_of_paradise"?Is(a,l,t,Y,K,O.scale*1.12,N):xn(s,a,l,t,Y,K,9.2*O.scale,16,l0(Y,K)+N)}Is(a,l,t,-47.4,32.2,1.18,N),Is(a,l,t,-48.6,33.3,1.05,N),ks(s,a,l,t,-49.7,33.6,.88,N),ks(s,a,l,t,-55.4,34.6,.86,N),oc(n,l,t,-47,32.5,.78,N);const J=wo.courtyard;bn(n,l,t,J.shadeTree.at[0],J.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),xn(s,a,l,t,J.officePalm.at[0],J.officePalm.at[1],10.6,16);for(const O of J.southPalms)ks(s,a,l,t,O.at[0],O.at[1],O.scale);const[c0,g0]=Ue.binYard.front,p0=g0[0]-c0[0],q0=g0[1]-c0[1],F0=Math.hypot(p0,q0)||1,V0=p0/F0,rt=q0/F0,x0=-.8547,nt=.5191,ht=(O,Y)=>[c0[0]+V0*O+x0*Y,c0[1]+rt*O+nt*Y],E0=l0((c0[0]+g0[0])*.5,(c0[1]+g0[1])*.5),b0=E0+2.72;for(const[O,Y]of[[3.75,.34],[10.4,-.32]]){const[K,e0]=ht(O,Y),[m0,X]=ht(O+.15,Y*.6),[d0,S0]=ht(O+.3,.02),w0=h0(K,l0(K,e0)-.16,e0),y0=h0(m0,E0+1.35,X),k0=h0(d0,b0+.12,S0);ao(n,[w0,y0,k0],[.09,.068,.05],10,2)}{const[Y,K]=ht(.25,.04);let e0=h0(Y,b0+.12,K);for(let m0=1;m0<=12;m0++){const X=o0(.25,13.85,m0/12),[d0,S0]=ht(X,.05+.08*Math.sin(X*1.1)),w0=h0(d0,b0+.12+.07*Math.cos(X*1.4),S0);G0(n,e0,w0,.042,.034,6),e0=w0}}const ft=36;for(let O=0;O<ft;O++){const Y=O/(ft-1),K=o0(.28,13.82,Y),[e0,m0]=ht(K,.1+.07*Math.sin(K*1.35)),X=Math.exp(-Math.pow((K-4.8)/2.6,2))*.14,d0=.8+.15*Math.sin(K*.85+.3)+.1*Math.cos(K*1.95-.6)+X+I(t,-.05,.05),S0=Math.max(.62,Math.min(1.12,d0)),w0=I(t,.44,.62);Ps(c,e0+x0*.06,b0+S0*.36,m0+nt*.06,.34,S0*.42,.34,8,5);for(let k0=0;k0<32;k0++){const $0=k0*2.39996+t()*.45,L0=I(t,-.12,.96),st=Math.cos(L0),ot=h0(Math.cos($0)*st,Math.sin(L0),Math.sin($0)*st),B0=I(t,-.34,.34),tt=I(t,-.32,w0*.82),wt=I(t,.02,S0*.92),xt=h0(e0+V0*B0+x0*tt,b0+wt,m0+rt*B0+nt*tt),Bt=k0%6===0,Tt=Bt?I(t,.12,.17):I(t,.14,.2);Ge(l,xt,ot,Tt,Tt*I(t,.62,.78),I(t,-1.3,1.3),Tt*.13,Bt?I(t,1.06,1.44):I(t,.22,.62))}const y0=.44+.08*Math.sin(K*1.4+.9)+I(t,-.05,.06);for(let k0=0;k0<16;k0++){const $0=(k0+I(t,.05,.95))/16,L0=-$0*y0,st=o0(.4,.16,$0)+I(t,-.05,.07),ot=I(t,-.26,.26),B0=h0(e0+V0*ot+x0*st,b0+.14+L0,m0+rt*ot+nt*st),tt=h0(x0*I(t,.32,.78)+V0*I(t,-.45,.45),I(t,-.96,-.22),nt*I(t,.32,.78)+rt*I(t,-.45,.45)),wt=k0%6===1,xt=wt?I(t,.11,.16):I(t,.13,.19);Ge(l,B0,tt,xt,xt*I(t,.6,.76),I(t,-1.1,1.1),xt*.13,wt?I(t,1.06,1.44):I(t,.22,.6))}for(let k0=0;k0<7;k0++){const $0=(k0+.5)/7,L0=h0(e0-x0*I(t,.18,.36)+V0*I(t,-.22,.22),b0+.14-$0*.36,m0-nt*I(t,.18,.36)+rt*I(t,-.22,.22)),st=h0(-x0*.55+V0*I(t,-.35,.35),I(t,-.75,.15),-nt*.55+rt*I(t,-.35,.35)),ot=k0===0,B0=I(t,.13,.19);Ge(l,L0,st,B0,B0*.68,I(t,-1,1),B0*.12,ot?I(t,1.08,1.42):I(t,.24,.56))}}const Y0=Ue.binStoreDetails.front.shrub;Y1(c,n,l,t,[ht(Y0.from,.48),ht(Y0.to,.48)],Y0.depth,Y0.height,!1,0,.12,.34);const C0=Ue.binStoreDetails.front.planter,[J0,j0]=ht(C0.t,.375);f.shrub(h0(J0,E0+.42,j0),9.1,C0.plantHeight,.42,1.24)}{const[p,v]=go.barriers;Gr(e,o,p.pivot,p.restPost,0),p.bollard&&Dr(e,o,p.bollard[0],p.bollard[1],.87),Gr(e,o,v.pivot,v.restPost,68);const[u,r]=To.lantern.at;Er(e,o,u,r,3.55,.05);{const C0=yn.frame.origin,J0=yn.frame.toward,j0=Jt(C0,[J0[0]-C0[0],J0[1]-C0[1]]),O=(Y,K)=>i0(j0,Y,1.25);As(c,l,t,[O(.85),O(3.55),O(6.2)],.54,.72,!1,.58,.14,.38,0)}{const C0=To.juanGrisMouth.planter,[J0,j0]=C0.at,O=l0(J0,j0);f.climber(h0(J0,O+C0.height-.12,j0),h0(J0-.15,O+1.05,j0-.1),h0(J0-.42,O+1.78,j0-.2),1.26);for(let Y=0;Y<26;Y++){const K=Y/26,e0=h0(J0-K*.48+I(t,-.18,.18),O+C0.height+.16+K*1.18,j0-K*.22+I(t,-.12,.18)),m0=h0(I(t,-.6,.6),I(t,-.35,.75),I(t,.2,.9)),X=Y%4===0,d0=X?I(t,.11,.16):I(t,.12,.18);Ge(l,e0,m0,d0,d0*.68,I(t,-1.1,1.1),.02,X?I(t,1.06,1.44):I(t,.24,.58))}}{bn(n,l,t,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const C0=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[J0,j0]=To.juanGrisMouth.plaque.face;for(let Y=0;Y+1<C0.length;Y++){const K=C0[Y],e0=C0[Y+1],m0=4;for(let X=0;X<m0;X++){const d0=(X+.5)/m0,S0=o0(K[0],e0[0],d0)-J0*.14,w0=o0(K[1],e0[1],d0)-j0*.14,y0=l0(S0,w0)+1.96;Ps(c,S0,y0+.18,w0,.28,.22,.28,7,4);for(let k0=0;k0<19;k0++){const $0=k0%4===0,L0=h0(S0+I(t,-.35,.35)+J0*I(t,-.22,.28),y0+I(t,-.22,.52),w0+I(t,-.35,.35)+j0*I(t,-.22,.28)),st=h0(J0*I(t,-.2,.85)+I(t,-.4,.4),I(t,-.45,.85),j0*I(t,-.2,.85)+I(t,-.4,.4)),ot=$0?I(t,.12,.17):I(t,.13,.2);Ge(l,L0,st,ot,ot*.7,I(t,-1.2,1.2),ot*.12,$0?I(t,1.06,1.44):I(t,.22,.6))}}}const O=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[Y,K,e0]of O)xn(s,a,l,t,Y,K,e0,16);bn(n,l,t,-118.2,-66,4.9,2.2,.22,.56,.18,5),bn(n,l,t,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const h=.195,i=.22;for(const C0 of To.planting){const[J0,j0]=C0.at;C0.kind==="bird_of_paradise"?Is(a,l,t,J0,j0,C0.scale,h):C0.kind==="cycad"?ks(s,a,l,t,J0,j0,C0.scale*.65,h):C0.kind==="feathery_tree"?bn(n,l,t,J0,j0,5.4*C0.scale,2.3*C0.scale,.32,.68,.17,4,l0(J0,j0)+h):C0.kind==="bougainvillea"&&f.shrub(h0(J0,l0(J0,j0)+i-.04,j0),J0,1.2*C0.scale,.85*C0.scale,1.28)}{const C0=Yr.surfaces.find(Y=>Y.id==="picasso-entry-planter"),J0=(C0==null?void 0:C0.outline)??[],j0=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],O=o(e.base.bark);for(const[Y,K,e0]of j0){const m0=l0(Y,K)+i;Ps(O,Y,m0+.02,K,e0*.92,.075,e0*.92,8,4),Ps(c,Y,m0+e0*.32,K,e0*.72,e0*.42,e0*.72,8,5);for(let X=0;X<22;X++){const d0=X*2.39996+t()*.5,S0=e0*I(t,.1,.95),w0=m0+I(t,.05,e0*.88),y0=h0(Y+Math.cos(d0)*S0,w0,K+Math.sin(d0)*S0),k0=h0(Math.cos(d0)*I(t,.35,.95),I(t,.25,.95),Math.sin(d0)*I(t,.35,.95)),$0=X%5===0,L0=$0?I(t,.09,.14):I(t,.11,.18);Ge(l,y0,k0,L0,L0*.72,I(t,-1.1,1.1),.02,$0?I(t,1.08,1.44):I(t,.16,.56))}}for(const[Y,K]of J0){const e0=o0(Y,-112,.28),m0=o0(K,-64.3,.28);if(Math.hypot(e0- -111.8,m0- -64.1)<.42)continue;const X=l0(e0,m0)+i;for(let d0=0;d0<8;d0++){const S0=d0*2.39996+t()*.4,w0=h0(e0+Math.cos(S0)*.14,X+I(t,.04,.18),m0+Math.sin(S0)*.14),y0=h0(Math.cos(S0)*.7,I(t,.3,.9),Math.sin(S0)*.7),k0=I(t,.1,.16);Ge(l,w0,y0,k0,k0*.7,I(t,-1,1),.018,d0===0?I(t,1.1,1.42):I(t,.18,.54))}}}for(const C0 of ii)q3(e,o,C0);const[w,y]=go.southRow.points,b=Jt(w,[y[0]-w[0],y[1]-w[1]]),[g,z]=i0(b,6.35,2.05);C3(e,o,g,z,-b.cx,-b.cz);const[S,M]=i0(b,-1.55,1.85);Dr(e,o,S,M,.87);const[m,x]=wo.parterre.nwCorner.benchAt;_3(e,o,m,x,-.85,.52);const[k,A]=wo.parterre.nwCorner.signAt;W3(e,o,k,A,-.52,-.85);const[G,q]=Ue.binYard.front,P=q[0]-G[0],T=q[1]-G[1],E=Math.hypot(P,T)||1,R=P/E,W=T/E,D=Ue.frame.east,_=l0((G[0]+q[0])*.5,(G[1]+q[1])*.5)+.02,L=Ue.binStoreDetails.containers,[C,B,H]=L.size;for(let C0=0;C0<L.count;C0++){const J0=o0(L.from,L.to,C0/Math.max(1,L.count-1)),j0=G[0]+R*J0+D[0]*L.inward,O=G[1]+W*J0+D[1]*L.inward;X1(e.yellowBin,e,o,j0,O,R,W,C,B,H,_)}{const C0=o(e.base.ironBlack),J0=o(e.base.ceramicWhite),j0=Ue.binStoreDetails.inside.lantern,O=-11.5+j0.fromNorthWall,[Y,K]=_e(O,-.14),[e0,m0]=_e(O,-.14-j0.out),X=Math.min(_+j0.y,_+2.35);Ae(C0,Y,K,R,W,-.05,.05,-.02,.02,X-.34,X+.08),G0(C0,h0(Y,X,K),h0(e0,X,m0),.018,.016,6),G0(C0,h0(Y,X-.3,K),h0(o0(Y,e0,.72),X,o0(K,m0,.72)),.013,.012,5),G0(C0,h0(e0,X,m0),h0(e0,X+.08,m0),.04,.1,6),G0(J0,h0(e0,X+.08,m0),h0(e0,X+.32,m0),.1,.15,6),G0(C0,h0(e0,X+.32,m0),h0(e0,X+.48,m0),.19,.02,6)}const N=[-34.24,9.81],V=[-5.33,43.75],U=Math.hypot(V[0]-N[0],V[1]-N[1])||1,J=(V[0]-N[0])/U,c0=(V[1]-N[1])/U,g0=-c0,p0=J,q0=(C0,J0)=>[N[0]+J*C0+g0*J0,N[1]+c0*C0+p0*J0];for(const C0 of[17.4,19.3]){const[J0,j0]=q0(C0,1.05);R3(e,o,J0,j0,g0,p0)}const[F0,V0]=q0(21.4,1);X1(e.disabledBlue,e,o,F0,V0,J,c0,1.32,1.04,1.44);const[rt,x0]=q0(23.1,1);X1(e.yellowBin,e,o,rt,x0,J,c0,1.32,1.04,1.44);const[nt,ht,E0]=b1.containers.size,b0=Math.atan2(49.6-48.9,-6.6- -8),ft=Math.cos(b0),Y0=Math.sin(b0);for(const[C0,J0]of b1.containers.centres)X1(e.greyBin,e,o,C0,J0,ft,Y0,nt,ht,E0);{const[C0,J0]=mc,j0=l0(C0,J0),O=o(e.blueBollard),Y=o(e.base.ironBlack);ba(Y,C0,j0,J0,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const K=.78,e0=.136;ba(O,C0,j0,J0,[[e0,.015],[e0,K*.36],[e0,K*.52],[e0,K*.64],[e0,K*.8],[e0,K-.048],[e0*.94,K-.024],[e0*.72,K-.008],[e0*.36,K],[0,K+.004]],20,1,K);const m0=In.eastTerrace.ring,X=m0[3],d0=m0[4],S0=d0[0]-X[0],w0=d0[1]-X[1],y0=Math.hypot(S0,w0)||1,k0=S0/y0,$0=w0/y0,L0=-$0,st=k0,ot=(l0(X[0],X[1])+l0(d0[0],d0[1]))*.5,B0=ot+3.6,tt=[.81,.84,.87,.9,.93,.955,.98];for(let n0=0;n0<tt.length;n0++){const z0=tt[n0],R0=X[0]+S0*z0+L0*1.45,Z0=X[1]+w0*z0+st*1.45,et=h0(R0,B0+I(t,.05,.28),Z0),yt=I(t,.85,1.55),fe=I(t,.25,.82),xe=I(t,-.4,.4),de=h0(R0+L0*yt*.52+k0*xe*.5,et.y-fe*.32,Z0+st*yt*.52+$0*xe*.5),Ct=h0(R0+L0*yt+k0*xe,Math.max(ot+2.65,et.y-fe),Z0+st*yt+$0*xe);ao(n,[et,de,Ct],[.016,.01,.005],6,2);for(let Ut=0;Ut<18;Ut++){const ne=.16+.84*(Ut/17),ue=ne<.5?et.clone().lerp(de,ne*2):de.clone().lerp(Ct,(ne-.5)*2),Se=Ut%2===0?1:-1,Ie=h0(L0*I(t,.45,.9)+k0*Se*I(t,.25,.72),I(t,-.75,.15),st*I(t,.45,.9)+$0*Se*I(t,.25,.72)),ke=I(t,.12,.19);Ge(l,ue,Ie,ke,ke*I(t,.24,.34),I(t,-.9,.9),.014,I(t,.34,.68))}}{const n0=X[0]+S0*.68-L0*2.8,z0=X[1]+w0*.68-st*2.8;bn(n,l,t,n0,z0,7.6,2.5,.1,.34,.24,5)}const wt=lc.points,xt=wt[1],Bt=wt[2],Tt=Bt[0]-xt[0],K0=Bt[1]-xt[1],at=Math.hypot(Tt,K0)||1,ut=Tt/at,lt=K0/at,pt=lt,It=-ut,Rt=1.95;for(let n0=0;n0<12;n0++){const z0=o0(.42,.94,n0/11),R0=xt[0]+Tt*z0-pt*.48,Z0=xt[1]+K0*z0-It*.48,yt=l0(R0,Z0)+Rt,fe=I(t,.32,.86),xe=h0(R0+pt*.26,yt+fe*.55,Z0+It*.26);G0(n,h0(R0,yt-.5,Z0),xe,.022,.01,5);for(let de=0;de<14;de++){const Ct=de*2.39996+t()*.5,Ut=h0(R0+ut*I(t,-.35,.35)+pt*I(t,-.05,.42),yt+I(t,-.04,fe),Z0+lt*I(t,-.35,.35)+It*I(t,-.05,.42)),ne=h0(pt*I(t,.2,.85)+ut*Math.cos(Ct)*.55,I(t,.15,.95),It*I(t,.2,.85)+lt*Math.cos(Ct)*.55),ue=de===0&&n0%2===0,Se=I(t,.11,.18);Ge(l,Ut,ne,Se,Se*I(t,.42,.64),I(t,-1,1),.018,ue?I(t,1.08,1.42):I(t,.18,.58))}}}}}function j3(e,o){const t=new lo;t.name="X3";const n=k3(e),s=new Map;function a(c){let l=s.get(c);return l||(l=new qt,s.set(c,l)),l}S3(n,a,o),b3(n,a),L3(n,a);for(const[c,l]of s){if(l.vertexCount===0)continue;const f=new $t(l.build(),c);f.receiveShadow=!0,f.castShadow=c!==o&&c!==n.asphalt&&c!==n.asphaltStripe&&c!==n.disabledBlue&&c!==n.laneConcrete&&c!==n.gravel&&c!==n.sea&&c!==n.castIronGrate&&c.name!=="x3-plaster-clean",f.name="X3-"+(c.name||"mesh"),t.add(f)}return t}function F3(e,o){const t=gt(2446),n=o(e.bark),s=o(At({key:"e1-garden",params:{side:_o},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),a=Ea(t,.65,(u,r,h,i,w)=>G0(n,u,r,h,i,w),(u,r,h,i,w,y,b)=>{const g=new a0(-Math.sin(r),0,Math.cos(r)).multiplyScalar(i*.5),z=u.clone().add(new a0(Math.cos(r)*h,w-y,Math.sin(r)*h)),S=u.clone().lerp(z,.48);S.y+=y*.26,s.seed=b,s.quad(me(u),me(S.clone().add(g)),me(z),me(S.sub(g)))}),{pollardedTree:c,floweringShrub:l,lantern:f}=ds.furtherNorthLawn,d=jt(c.s,c.o,oe+1.78);G0(n,jt(c.s,c.o,oe),d,.21,.16,9);for(let u=0;u<7;u++){const r=jt(c.s+.48*Math.cos(u*2.4),c.o+.46*Math.sin(u*2.4),oe+2.25+t()*.44);G0(n,d,r,.11,.064,8),a.shrub(r,u,.42,.21)}a.shrub(jt(l.s,l.o,oe),l.s,l.height,l.radius,1.2);for(const u of[-1,1])a.climber(jt(104.2+u*.83,-4.35,oe),jt(104.2+u*.76,-4.38,1.43),jt(104.2+u*1.63,-4.39,1.83),1.25);const p=o(e.ironGreen);G0(p,jt(f.s,f.o,oe),jt(f.s,f.o,f.height+oe),.048,.033,10),G0(p,jt(f.s,f.o,f.height+oe),jt(f.s,f.o,f.height+oe+.08),.09,.2,8),G0(o(e.ceramicWhite),jt(f.s,f.o,f.height+oe+.08),jt(f.s,f.o,f.height+oe+.35),.15,.21,8),G0(p,jt(f.s,f.o,f.height+oe+.35),jt(f.s,f.o,f.height+oe+.55),.26,.017,8);const v=o(e.timberGreen);for(const u of ds.candelabraCacti.items){const r=jt(u.s,u.o,.88);G0(n,jt(u.s,u.o,-.36),r,u.trunkRadius,u.trunkRadius*.68,9);for(let h=0;h<22;h++){const i=h*2.4,w=(.12+.32*t())*u.spread,y=u.s+Math.cos(i)*w,b=u.o+Math.sin(i)*w*.68,g=jt(y,b,1.5+t()*.61),z=jt(y,b,u.height-.9*t());G0(v,r,g,.105,.086,6),G0(v,g,z,.091,.045,6);const S=jt(y+.19*Math.cos(i),b+.19*Math.sin(i),g.y+.35);G0(v,g,S,.071,.056,6),G0(v,S,jt(y+.19*Math.cos(i),b+.19*Math.sin(i),z.y-.26),.055,.027,6)}}return a}function N3(e,o){const t=new lo;t.name="E1";const n=new Map;function s(h){return n.has(h)||n.set(h,new qt),n.get(h)}function a(h,i,w){const[y,b]=ae(h,i);return[y,w,b]}function c(h,i,w,y,b,g,z,S=z){io(s(h),[a(i,y,z),a(i,b,z),a(w,b,S),a(w,y,S)],0,g)}const l=s(o),f=[[js,0],[js+.5,-.012],[90.8,-.012],[93.1,oe-.014],[$s,oe-.014]];for(let h=1;h<f.length;h++){const[i,w]=f[h-1],[y,b]=f[h];l.quad(a(i,-6,0),a(i,-5,w),a(y,-5,b),a(y,-6,0)),l.quad(a(i,-5,w),a(i,2,w),a(y,2,b),a(y,-5,b)),l.quad(a(i,2,w),a(i,3,0),a(y,3,0),a(y,2,b))}c(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const d=Gi();c(d,js,h1,-.95,.95,-.4,0),c(d,h1,S1,f1,.95,-.4,0,oe);for(const[h,i]of[h1,os[1],os[0]].entries()){const w=[os[1],os[0],S1][h],y=Gs((i+w)/2,-.4);c(e.stucco,i,w,-.95,f1,-.4,y-.032);const b=h===2?w:w-.085;c(d,i,b,-.95,f1,y-.032,y),b<w&&c(e.junctionStone,b,w,-.95,f1,y-.032,y)}c(d,S1,96.6,-.95,.95,-.4,oe),c(d,94.6,96.6,-2,-.95,-.4,oe),c(d,96.6,$s,-.95,.95,-.4,oe),c(e.lawn,96.6,110.75,-4.8,-.95,-.4,oe);const p=ja.gardenWall;c(e.stucco,...Ts(p.s),-4.76,-4.54,-.4,oe+p.heightStart,oe+p.heightEnd),c(e.stucco,...Ts(p.s),-4.23,-4.07,-.4,oe+.15,oe+.38),c(e.stucco,js,78.2,1.25,1.45,-.4,1.85),c(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Gs(93,.6));for(const h of[83.5,90]){c(e.timberDark,h-.47,h+.47,1.2,1.26,0,1.89);for(let i=0;i<8;i++)c(e.timber,h-.45+i*.114,h-.344+i*.114,1.18,1.21,.02,1.86)}for(let h=0;h<24;h++){const i=p.door.s-.575+h*.048,w=y=>Math.sqrt(Math.max(0,y*y-(i+.024-p.door.s)**2));c(e.painted,i,i+.048,-4.55,-4.46,oe,oe+1.58+w(.58)),Math.abs(i+.024-p.door.s)<.46&&c(e.timberDark,i,i+.047,-4.47,-4.44,oe,oe+1.49+w(.46))}const v=F3(e,s);for(const h of Dc.planters){const[i,w]=h.s;if(i<71||w>$s)continue;const[y,b]=[...h.o].sort((S,M)=>S-M),g=S=>Math.max(Gs(S,y),Gs(S,b),Gs(S,.5))+h.height,z=[i,h1,...os.slice().reverse(),w].filter(S=>S>=i&&S<=w);for(let S=1;S<z.length;S++){const M=z[S-1],m=z[S];c(e.painted,M,m,y,b,-.4,g(M),g(m));const x=Math.min(.055,(b-y)*.2);c(e.soil,M+.025,m-.025,y+x,b-x,-.38,g(M)+.006,g(m)+.006);const k=h.height>.3||h.id==="cervantes-alberto-corner-bed";k&&h.coping!=="brick"&&c(e.foliageCore,M+.008,m-.008,y+.074,b-.074,Math.min(g(M),g(m)),g(M)+.89,g(m)+.89);const A=Math.ceil((m-M)/.5);for(let G=0;G<A;G++){const q=(G+.5)/A,P=M+(m-M)*q,T=jt(P,(y+b)/2,g(M)*(1-q)+g(m)*q);v.shrub(T,P,h.coping==="brick"?.36:k?1.16:.44,Math.min(.315,(b-y)*.4),k?0:1.25)}}h.coping==="brick"&&c(e.terracotta,i,w,y-.015,y+.135,g(i),g(i)+.038)}const u=ja.seatPillar;c(e.stucco,...Ts(u.s),-1.8,-.95,-.4,oe+u.seatHeight),c(e.stucco,...Ts(u.s),-1.8,-1.37,oe+u.seatHeight,oe+u.pillarHeight),c(e.stucco,118.56,119.29,-1.8,-1.37,oe+u.pillarHeight,oe+u.crestHeight),c(e.painted,119.4,119.426,-1.753,-1.412,oe+.54,oe+1.28),c(e.coping,119.426,119.431,-1.723,-1.442,oe+.57,oe+1.25),c(e.ceramicBlue,118.82,119.03,-1.37,-1.346,oe+1.15,oe+1.36);const r=ja.brickSteps;for(let h=0;h<r.risers;h++){const i=-.95-h*.28,w=oe+r.totalRise*(h+1)/r.risers;c(e.painted,...Ts(r.s),i-.28,i,-.4,w-.036);for(let y=0;y<6;y++){const b=r.s[0]+y*.126;c(e.terracotta,b,b+.124,i-.28,i+.015,w-.036,w)}}c(e.terracotta,...Ts(r.s),-2.18,-1.79,-.4,oe+r.totalRise);for(const[h,i]of n){const w=new $t(i.build(),h);w.receiveShadow=!0,w.castShadow=h!==o,w.name="E1-"+h.name,t.add(w)}return t.add(j3(e,o)),t}function Ts(e){return[e[0],e[1]]}function B3({x0:e,x1:o,z0:t,z1:n}){const[s,a]=ae(71.7,-6),[c,l]=ae(123,-6),[f,d]=ae(123,3),[p,v]=ae(71.7,3),u=Math.min(n,so.z1),r=new Ln([[e,-n],[e,-t],[-118,-t],[c,-l],[s,-a],[p,-v],[f,-d],[-84,-34],[-84,-u],[o,-u],[o,-n]].map(([h,i])=>new Re(h,i)));return new b2(r).rotateX(-Math.PI/2)}function V3(e){const o=new lo;o.name="D2";const t=At({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function s(b){return n.has(b)||n.set(b,new qt),n.get(b)}function a(b,g,z=Cn(b)){const[S,M]=is(b,g);return[S,z,M]}const c=[[-70,2],[-2,2],[...Wn(...ae(2,-1.03))],[...Wn(...ae(2,1.03))],[2,6.49],[44,6.49],[...Wn(...mn(0,-1))],[...Wn(...mn(0,1))],[...Wn(...mn(0,3.6))],[51,2],[105,2]];for(let b=1;b<c.length;b++){const[g,z]=c[b-1],[S,M]=c[b];s(t).quadUV(a(g,-2.4),a(S,-2.4),a(S,M),a(g,z),[g,-2.4],[S,-2.4],[S,M],[g,z]),s(e.stucco).quad(a(g,z),a(S,M),a(S,M,0),a(g,z,0))}function l(b,g,z,S,M,m,x){const[k,A]=is((g+z)/2,(S+M)/2);s(b).obox(k,A,da.ax,da.az,z-g,M-S,m,x)}for(let b=-70;b<105;b++){const g=Cn(b);l(e.painted,b,b+1,-2.46,-2.19,0,g+.12),l(e.stucco,b,b+1,-2.65,-2.4,g+.1,g+.42),l(e.foliageCore,b,b+1,-3.8,-2.36+.035*Math.sin(b*2),g+.4,g+1.96+.05*Math.sin(b))}const f=gt(2269),d=new Wc(new Oo(1,1),e.foliageCore,352),p=new y2;for(let b=0;b<16;b++){const g=-64+b*11+f()*3,z=6+f()*5;l(e.bark,g-.17,g+.17,-5.78,-5.44,0,z);for(let S=0;S<22;S++){const M=S*2.4,[m,x]=is(g+Math.min(2.4,S*.23)*Math.sin(M),-5.6+Math.min(2.4,S*.23)*Math.cos(M));p.position.set(m,z-1.6+f()*3.6,x),p.scale.set(1.1+f(),1.35+f()*1.7,1.1+f()),p.rotation.set(.22*f(),M,.33*f()),p.updateMatrix(),d.setMatrixAt(b*22+S,p.matrix)}}d.name="D2-west-screen",d.castShadow=d.receiveShadow=!0,o.add(d);for(const[b,g]of[[-160,-24],[50,180]])s(e.lawn).quad(a(b,-35,-.12),a(g,-35,-.12),a(g,48,-.12),a(b,48,-.12));for(const[b,g]of[[-70,-2],[51,105]])s(e.lawn).quad(a(b,2),a(g,2),a(g,6.5),a(b,6.5));for(const b of[-69,103])l(e.lawn,b-1,b+1,2,14,0,.78),l(e.foliageCore,b-1,b+1,2,14,.79,2.55);for(let b=2;b<44;b++){const g=Cn(b);if(l(e.painted,b,b+1,6.46,6.58,0,g+.1),b>=3&&b<40){const z=S=>Cn(S)-.23*Fe((35.5-S)/16,0,1);io(s(e.lawn),[a(b,6.58,g+.04),a(b+1,6.58,Cn(b+1)+.04),a(b+1,9.1,z(b+1)),a(b,9.1,z(b))],0,0)}}for(const[b,g]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[z]=Wn(b,g),S=6.78,M=Cn(z);l(e.stucco,z-.14,z+.14,S-.14,S+.14,M-.04,M+.052);const m=(x,k,A,G)=>l(x,z-k,z+k,S-k,S+k,M+A,M+G);m(e.ironBlack,.1,0,.29),m(e.ironBlack,.049,.27,2.65),m(e.ironBlack,.17,2.65,2.72),m(e.lanternPane,.135,2.72,3.09);for(const x of[-.14,.14])for(const k of[-.14,.14])l(e.ironBlack,z+x-.013,z+x+.013,S+k-.013,S+k+.013,M+2.72,M+3.09);m(e.ironBlack,.2,3.09,3.15),m(e.ironBlack,.13,3.15,3.2)}for(const b of[-1,1]){const g=(k,A,G)=>{const[q,P]=ae(k,A*b);return[q,G,P]},z=b<0?-2:2,S=g(2,1.08,.87),M=g(6.4,1.1,.94),m=a(z,6.49,.89),x=a(z,2,.87);if(b>0){const k=g(6.4,2.22,.938);io(s(e.lawn),[S,m,k,M],0,0)}else io(s(e.lawn),[x,S,M,m],0,0)}const[v,u]=Tn,r=s(Pi());function h(b,g,z=di(b,g)){const[S,M]=mn(b,g);return[S,z,M]}const i=s(e.painted),w=s(Oc()),y=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let b=1;b<y.length;b++){const g=y[b-1],z=y[b],S=ua(g),M=ua(z);if(r.quadUV(h(S,g),h(M,z),h(u,z),h(u,g),[S,g],[M,z],[u,z],[u,g]),z<=3.6){const m=(x,k)=>h(x,k,.88-.001*x);w.quad(m(Qs,g),m(Qs,z),m(M,z),b===1?m(M,z):m(S,g))}for(const[m,x]of[[S-.1,M-.1],[u,u]]){const k=(A,G)=>h(A,G,.93);i.quad(k(m,g),k(x,z),k(x+.1,z),k(m+.1,g)),i.quad(h(m,g,0),h(x,z,0),k(x,z),k(m,g)),i.quad(k(m+.1,g),k(x+.1,z),h(x+.1,z,0),h(m+.1,g,0)),b===1&&i.quad(h(m,g,0),k(m,g),k(m+.1,g),h(m+.1,g,0)),b===y.length-1&&i.quad(k(x,z),h(x,z,0),h(x+.1,z,0),k(x+.1,z))}}io(s(e.lawn),[h(0,5.3,.41),h(0,10,.41),h(2.9,10,.41),h(2.9,5.3,.41)],0,0),io(s(e.lawn),[h(0,3.6,.83),h(0,5.3,.83),h(v-.1,5.3,.83),h(v-.1,3.6,.83)],0,0),s(e.stucco).quad(h(v,5.3),h(v,5.3,0),h(u,5.3,0),h(u,5.3)),w.quad(h(0,3.6,.88),h(0,3.6,0),h(v-.1,3.6,0),h(v-.1,3.6,.88)),w.quad(h(0,1,0),h(0,3.6,0),h(0,3.6,.88),h(0,1,.88));for(const[b,g]of n){const z=new $t(g.build(),b);z.name="D2-"+b.name,z.receiveShadow=!0,z.castShadow=b!==t&&g!==r,o.add(z)}return o}function U3(e,o,t,n){const s=e.outline,a=s.length;function c(b,g){return s.map(([z,S],M)=>{const m=s[(M+a-1)%a],x=s[(M+1)%a],[k,A]=kn(z-b*Math.sign(x[1]-m[1]),S+b*Math.sign(x[0]-m[0]));return[k,g,A]})}const l=e.height,f=e.wall,d=l-.052,p=c(.012,0),v=c(.012,l-.04),u=c(0,l-.04),r=c(0,l),h=c(f,l),i=c(f,d);function w(b,g,z){for(let S=0;S<a;S++){const M=(S+1)%a;b.quad(g[S],z[S],z[M],g[M])}}w(o,p,v),w(t,v,u),w(t,u,r),w(t,r,h),w(o,h,i);function y(b,g,z){const S=g.map(M=>b.vertex(M,[0,z,0],M[0],M[2]));for(const[M,m,x]of ys.triangulateShape(g.map(([k,,A])=>new Re(k,A)),[]))b.tri(S[M],S[z>0?x:m],S[z>0?m:x])}return y(n,i,1),y(o,p,-1),d}function H3(e,o,t,n){const{width:s,bottom:a,height:c,projection:l,bars:f,mid:d,frame:p}=e;function v(i,w,y,b,g,z,S){const M=(m,x)=>{const[k,A]=i0(p,d+m,-x);return[k,S,A]};io(i,[M(w,g),M(w,b),M(y,b),M(y,g)],S-z)}const u=s/2,r=l,h=a+c;v(n,-u-.07,u+.07,0,r+.035,a-.055,a),v(o,-u,u,0,.038,a,h);for(const i of[-u,0,u])v(o,i-.025,i+.025,.038,.073,a,h);for(let i=a+.045;i<h-.05;i+=.088)for(const w of[-1,1]){const y=w*u/2;v(o,y-u/2+.028,y+u/2-.028,.038,.06,i,i+.078)}for(let i=0;i<f;i++){const w=-u+i*s/(f-1);v(t,w-.012,w+.012,r-.012,r+.012,a,h)}for(const i of[-1,1]){const w=i*u;v(t,w-.012,w+.012,r/2-.012,r/2+.012,a,h);for(const y of[a+.04,a+.48,h-.1])v(t,w-.016,w+.016,.065,r-.012,y,y+.03)}for(const i of[a+.04,a+.48,h-.1])v(t,-u-.025,u+.025,r+.012,r+.04,i,i+.03)}function O3(e,o){const t=new lo;t.name="MP2";const n=new Map;function s(p){return n.has(p)||n.set(p,new qt),n.get(p)}const a=new qt,c=s("bark");function l(p,v,u,r,h,i,w){const y=new a0(Math.cos(v),0,Math.sin(v)),b=new a0(-y.z,0,y.x);a.seed=w;const g=(z,S)=>me(p.clone().addScaledVector(y,u*z).addScaledVector(b,r*S).add(new a0(0,h*z-i*z*z-.26*r*Math.abs(S),0)));for(const z of[-1,1])a.quad(g(0,0),g(.48,0),g(.48,z),g(0,z*.03)),a.quad(g(.48,0),g(1,0),g(1,z*.035),g(.48,z))}for(const p of cl){const v=U3(p,s("stucco"),s("coping"),s("soilMound")),u=p.planting;for(let r=0,h=u.along[0];h<=u.along[1]+1e-6;h+=u.spacing,r++){const i=gt(Zn(p.id+"-"+r)),[w,y]=kn(h,u.across),b=new a0(w,v-.009,y);if(u.kind==="mixed"&&r%2)for(let g=0;g<30;g++)l(b,g*2.4,.09+.16*i(),.012+.015*i(),.34+.37*i(),.075+.22*i(),.35+.35*i());else{const g=Ea(i,o,(S,M,m,x,k)=>G0(c,S,M,m,x,k),l),z=u.scale*(p.id==="south-lane-right-far-bed"&&r===0?.42:.68);g.shrub(b,i()*6.28,u.scale*u.heightScale*(.93+.16*i()),z)}}}for(const p of hi)H3(p,s("timberDark"),s("ironBlack"),s("terracotta"));const f=At({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});f.side=_o;function d(p,v,u){const r=new $t(v.build(),u);r.name="MP2-"+p,r.castShadow=r.receiveShadow=!0,t.add(r)}d("leaves",a,f);for(const[p,v]of n)d(p,v,e[p]);return t.userData.dispose=()=>{t.removeFromParent();for(const p of t.children)p instanceof $t&&p.geometry.dispose();f.dispose()},t}const Ri=e=>{const o=e2.surfaces.find(t=>t.id===e);if(!o)throw Error("Missing middle pool surface: "+e);return o},$c=e=>{const o=Ri(e),t=o.outline;return o.hard?t:o2(t,!0,o.corners??.3,o.corners??.3)},qr=e=>[...e,e[0]],Ra=Ri("middle-pool-north-path"),Yc=Ra.lines.map(e=>Xr(e)),Xc=Ra.width/2,$3=Qi(Yc.map(e=>Zr(e,Xc)),Ra.joins,.2),Y3=hc.difference([qr($c("middle-pool-north-lawn"))],[qr(Uc)]).map(e=>e.map(o=>o.slice(0,-1))),X3=$c("middle-pool-north-garden"),Z3=$c("middle-pool-north-front-patio"),K3=(e,o)=>Yc.some(t=>No(e,o,t)<Xc-.12),Jn=t2.terraces.find(e=>e.id==="middle-pool-north-terrace"),Yo={ring:Jn.outline,level:Jn.rise,wall:Jn.outline.slice(0,Jn.planting.edges.length+1),wallHeight:Jn.face.height,wallThickness:Jn.face.thickness};function J3(e,o,t){const n=[];let s=0;return e.forEach((a,c)=>{c&&(s+=Math.hypot(a[0]-e[c-1][0],a[1]-e[c-1][1])),s>=o&&s<=t&&n.push(a)}),n}function _i(e,o){const t=aa(e,o),n=aa(e,-o);return t[t.length>>1][1]<n[n.length>>1][1]?t:n}const Q3=Ra.edges.filter(e=>e.kind==="hedge").map(e=>({line:_i(J3(Yc[e.line],e.span[0],e.span[1]),Xc+e.width/2),height:e.height,depth:e.width})),th={line:_i(Yo.wall,Jn.planting.inset),height:Yo.wallHeight+.45,depth:.8},eh=[...Q3,th].flatMap(({line:e,height:o,depth:t})=>{const n=Math.max(1,Math.round(1/Math.hypot(e[1][0]-e[0][0],e[1][1]-e[0][1]))),s=e.filter((a,c)=>c%n===0||c===e.length-1);return s.slice(1).map((a,c)=>{const l=s[c],f=Math.hypot(a[0]-l[0],a[1]-l[1]),d=(a[0]-l[0])/f*.15,p=(a[1]-l[1])/f*.15,v=c===0?0:1,u=c===s.length-2?0:1;return{from:[l[0]-d*v,l[1]-p*v],to:[a[0]+d*u,a[1]+p*u],height:o,depth:t}})}),_a={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[12.95,-.8],[12.95,0],[17.4,0],[17.4,2.3],[11.8,2.3],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6},{from:[12.2,2.75],to:[17.2,2.75],height:.75,depth:.7}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"estimated",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg","/map/ground.jpg"],trust:"Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, and a white meter box with a tiled top at the end of the hedge. An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Estimated: their exact places (about 1 m; the pollarded tree about 0.5 m, from the December 2020 upstairs view). Inferred: the paving edges and the table under the canopy.",level:.02,patios:[{paving:"terracotta",ring:[[.3,-.4],[8.6,-.4],[8.6,2.9],[.3,2.9]]}],lawns:[[[.3,2.9],[8.6,2.9],[8.6,4.2],[6.5,6.2],[5.7,7],[.4,4.5]]],walls:[],hedges:[{from:[.5,3.2],to:[6.6,3.2],height:1.15,depth:.6}],trees:[{at:[.6,2.35],height:6.4,crown:3.3,lean:[-.55,.1]},{at:[7.1,8.65],height:4.6,crown:2.6,lean:[0,0],pollard:!0}],furniture:[{kind:"table",at:[7.2,1.5],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[7.2,1.5],color:"orange"},{kind:"meter-box",at:[-.9,5.35],turn:.15}]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front patios of the south row",confidence:"photographed",front:[[-124.08,106.29],[-105.42,95.2]],evidence:["reference/photos/02-pool-from-upper-floor-2020-12.png","IMG_2193.jpg","IMG_2194.jpg"],trust:"Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020.",level:.02,mirror:!0,patios:[{paving:"stone",ring:[[1.5,-.2],[3.8,-.2],[3.75,2.5],[2.5,2.75],[1.5,2.3]]},{paving:"terracotta",ring:[[4.8,-.2],[8.6,-.2],[8.5,2.4],[4.8,2.4]]},{paving:"stone",ring:[[9.6,-.2],[13.4,-.2],[13.1,2.4],[12.6,2.9],[10,2.75]]},{paving:"terracotta",ring:[[14.5,-.2],[21.4,-.2],[21.4,3.2],[14.6,3.2]]}],lawns:[[[-.4,-.2],[21.4,-.2],[21.4,4.4],[15.2,4.8],[11,4.55],[6,4.5],[-.4,4.4]],[[-1.4,5.4],[3.4,5.4],[7.5,5.2],[7.5,6.4],[3.6,7.4],[-1.4,7.6]],[[9.5,4.3],[21.4,4.3],[17.6,6.2],[14.8,10],[12.4,8.6],[10.5,5.6]]],path:[[-127.5,102.05],[-125.27,100.65],[-123.6,99.12],[-121.3,97.75],[-119.5,96.9],[-118,95.65],[-117.75,94.3]],pathWidth:1.05,walls:[],hedges:[{from:[.35,3.3],to:[2,3.55],height:1.2,depth:1.4}],shrubs:[{at:[4.3,.75],radius:.52,height:1.75},{at:[9.1,1.2],radius:.5,height:1.6},{at:[11.3,.4],radius:.36,height:1.35},{at:[.7,.55],radius:.42,height:1.7}],trees:[{at:[9.08,2.25],height:3,crown:1.5,lean:[0,0],pollard:!0}],furniture:[{kind:"mat",at:[2.7,.75],turn:.12},{kind:"covered",at:[6.75,1.4],size:[1.15,.8,.95],color:"green"},{kind:"covered",at:[10.35,1.35],size:[1.25,.95,.76],color:"grey"},{kind:"light",at:[3,3.35]},{kind:"light",at:[9.9,3.8]}]}]};function Wa(e){const[[o,t],[n,s]]=e.front,a=Math.hypot(n-o,s-t),c=(n-o)/a,l=(s-t)/a,f="mirror"in e&&e.mirror?-1:1;return([d,p])=>[o+c*d-l*p*f,t+l*d+c*p*f]}const oh=[...eh,..._a.sides.flatMap(e=>{const o=Wa(e);return e.hedges.map(t=>({from:o(t.from),to:o(t.to),height:t.height+e.level,depth:t.depth}))})],nh=_a.sides.flatMap(e=>{const o=Wa(e);return e.trees.map(t=>({...t,at:o(t.at)}))}),sh=_a.sides.flatMap(e=>{const o=Wa(e);return"shrubs"in e?e.shrubs.map(t=>({...t,at:o(t.at)})):[]});function ah(e){const o=new lo;o.name="MP1-patios";const t=new qt,n=new qt,s=new qt,a=new qt,c=new qt,l=new qt,f=new qt,d=new qt;for(const[b,...g]of Y3)s.horizontal(b,.012,!0,void 0,g);s.horizontal(X3,.012),t.horizontal(Z3,.022);for(const[b,...g]of $3)n.horizontal(b,.022,!0,void 0,g);a.horizontal(Yo.ring,Yo.level),Yo.ring.forEach(([b,g],z)=>{const[S,M]=Yo.ring[(z+1)%Yo.ring.length],m=Yo.level;c.quad([b,0,g],[b,m,g],[S,m,M],[S,0,M]),c.quad([S,0,M],[S,m,M],[b,m,g],[b,0,g])});const p=Yo.wall,v=aa(p,Yo.wallThickness),u=aa(p,-Yo.wallThickness),r=v[2][1]<u[2][1]?v:u;bs(c,p.map((b,g)=>({left:r===v?r[g]:b,right:r===v?b:r[g],base:0,top:Yo.wallHeight})));for(const b of _a.sides){const g=Wa(b),z=b.level;for(const S of b.patios){const M=S.ring.map(g);(S.paving==="stone"?n:t).horizontal(M,z),z>.1&&M.forEach(([m,x],k)=>{const[A,G]=M[(k+1)%M.length];c.quad([m,0,x],[m,z,x],[A,z,G],[A,0,G]),c.quad([A,0,G],[A,z,G],[m,z,x],[m,0,x])})}for(const S of b.lawns)s.horizontal(S.map(g),z-.008);"path"in b&&n.horizontal(Zr(Xr(b.path),b.pathWidth/2),z+.004);for(const S of b.walls){const M=S.points.map(g),m=S.thickness/2;bs(c,M.map(([x,k],A)=>{const[G,q]=M[Math.max(0,A-1)],[P,T]=M[Math.min(M.length-1,A+1)],E=Math.hypot(P-G,T-q),R=-(T-q)/E*m,W=(P-G)/E*m;return{left:[x-R,k-W],right:[x+R,k+W],base:0,top:S.height}}))}for(const S of b.furniture){const[M,m]=g(S.at),[x,k]=g([S.at[0]+1,S.at[1]]);h(S,M,z,m,Math.atan2(k-m,x-M)+(S.turn??0))}}function h(b,g,z,S,M){const m=Math.cos(M),x=Math.sin(M),k=(q,P)=>[g+m*q-x*P,S+x*q+m*P],A=(q,P,T)=>{const[E,R]=k(q,P);return new a0(E,z+T,R)},G=(q,P,T,E,R,W,D,_=0)=>q.obox(...k(P,T),Math.cos(M+_),Math.sin(M+_),E,R,z+W,z+D);if(b.kind==="table"){G(d,0,0,1.3,.8,.71,.745);for(const P of[-.57,.57])for(const T of[-.33,.33])G(f,P,T,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,b.chairs).forEach(([P,T,E])=>{const R=Math.cos(E);G(d,P,T,.45,.42,.42,.45);for(const W of[-.21,.21])G(f,P+W,T+.19*R,.035,.035,0,.42),G(f,P+W,T-.2*R,.035,.035,0,.88),G(f,P+W,T,.045,.42,.62,.65);for(const W of[.58,.7,.8])G(d,P,T-.2*R,.4,.022,W,W+.075)})}else if(b.kind==="recliner"){l.seed=.3;const q=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let P=1;P<q.length;P++){const[T,E]=q[P-1],[R,W]=q[P],D=[A(T,-.24,E),A(T,.24,E),A(R,.24,W),A(R,-.24,W)].map(_=>[_.x,_.y,_.z]);l.quad(D[0],D[1],D[2],D[3]),l.quad(D[3],D[2],D[1],D[0]);for(const _ of[-.26,.26])G0(f,A(T,_,E),A(R,_,W),.014)}for(const P of[-.28,.28])G0(f,A(-.42,P,.01),A(.3,P,.62),.014),G0(f,A(.4,P,.01),A(-.4,P,.62),.014),G0(f,A(-.42,P,.63),A(.32,P,.63),.02)}else if(b.kind==="covered"){const[q,P,T]=b.size,E=l;E.seed=b.color==="green"?2:.3;const R=(_,L)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([C,B])=>{const H=A(C*q*_/2,B*P*_/2,L);return[H.x,H.y,H.z]}),W=[R(.97,.02),R(1.03,T*.45),R(1,T-.04),R(.9,T)],D=_=>{E.quad(_[0],_[1],_[2],_[3]),E.quad(_[3],_[2],_[1],_[0])};for(let _=1;_<W.length;_++)for(let L=0;L<4;L++)D([W[_-1][L],W[_-1][(L+1)%4],W[_][(L+1)%4],W[_][L]]);D(W[3])}else if(b.kind==="mat")for(let q=0;q<12;q++)l.seed=q%2?1:0,G(l,-.55+q*.1,0,.1,.85,.004,.016);else if(b.kind==="light")G(f,0,0,.11,.11,0,.3),G(c,0,0,.13,.13,.3,.44),G(f,0,0,.17,.17,.44,.475);else if(b.kind==="meter-box")G(c,0,0,.95,.42,0,.98),G(t,0,0,1.05,.52,.98,1.03),G(f,0,.215,.4,.012,.5,.72);else if(b.kind==="parasol"){l.seed=b.color==="orange"?3:b.color==="dark"?0:b.color==="cream"?.7:1;const q=8,P=2.62;G(f,0,0,.42,.42,0,.07),G0(d,A(0,0,.05),A(0,0,P+.06),.021);const T=(R,W)=>Array.from({length:q+1},(D,_)=>{const L=A(Math.cos(_*2*Math.PI/q)*R,Math.sin(_*2*Math.PI/q)*R,W);return[L.x,L.y,L.z]}),E=b.closed?[T(.03,P),T(.1,2.2),T(.14,1.45),T(.07,1.3)]:[T(.03,P),T(1.4,2.12),T(1.4,1.98)];for(let R=1;R<E.length;R++)for(let W=0;W<q;W++){const[D,_,L,C]=[E[R-1][W],E[R-1][W+1],E[R][W+1],E[R][W]];l.quad(D,_,L,C),l.quad(C,L,_,D)}if(!b.closed)for(let R=0;R<q;R++){const[W,D,_]=E[1][R];G0(d,A(0,0,1.95),new a0(W,D-.02,_).lerp(A(0,0,P-.04),.45),.009)}}}const i=At({key:"patio-stone",surface:`${ni}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),w=At({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  if(vPSeed>1.5) s.albedo=(vPSeed>2.5 ? vec3(.62,.19,.05) : vec3(.05,.13,.08))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed)*(1.-step(1.5,vPSeed)*step(vPSeed,2.5)); s.rough=.9;
  return s;
}`}),y=(b,g,z,S=!0)=>{if(!g.idx.length)return;const M=new $t(g.build(),z);M.name="MP1-patio-"+b,M.castShadow=S,M.receiveShadow=!0,o.add(M)};return y("tiles",t,e.terracotta,!1),y("stone",n,i,!1),y("lawns",s,e.lawn,!1),y("walls",c,e.painted),y("soil",a,Oc(),!1),y("cloth",l,w),y("frames",f,e.lounger),y("wood",d,e.timber),o}const ch="6265801UF1366N_part5",rh=.515,ih=.17,lh=[{id:"south-house",corners:[54,52],from:.35,top:7.5,openings:[{kind:"shutters",opening:[2.02,2.92,4.63,5.72],sag:.12,leaves:2,ajar:!0},{kind:"shutters",opening:[1.55,3.4,.515,2.93],sag:.2,leaves:4,ajar:!0}],panels:[{u:[1.1,3.87],y:[.515,4.52],out:.12,bands:[3.5,4,4.12,4.52]}],windowHood:{u:[1.93,3.03],y:[4.6,6],cornice:6.25,top:6.52},awning:{u:[1.15,3.82],y:3.4,drop:.36,out:.42},lanterns:[[3.63,2.25]]},{id:"twin-windows",corners:[51,50],top:7.15,openings:[{kind:"shutters",opening:[1.1,1.93,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[2.22,3.07,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[1.24,3.02,.515,2.95],sag:.2,leaves:4}],column:{u:2.075,y:[4.58,5.55]},sill:{u:[1.05,3.12],y:4.58},doorHoods:[{u:[.97,3.28],y:3.12,rise:.16}],lanterns:[[3.72,2.35]]},{id:"balcony-house",corners:[49,48],top:6.75,flat:!1,openings:[{kind:"shutters",opening:[.62,1.3,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[1.72,2.4,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[2.85,3.55,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[.72,1.6,.515,2.85],sag:.16,leaves:2},{kind:"shutters",opening:[2.5,3.35,.515,2.85],sag:.16,leaves:2}]},{id:"french-window",corners:[47,46],top:7.15,openings:[{kind:"shutters",opening:[1.66,2.36,3.36,5.38],sag:.14,leaves:2},{kind:"shutters",opening:[1.05,2.72,.515,2.8],sag:.18,leaves:4}],railings:[{u:[1.58,2.52],y:[3.32,4.15],out:.26}],doorHoods:[{u:[.85,2.95],y:2.97,rise:.15}],lanterns:[[.5,2.4]]},{id:"return",corners:[45,46],top:7.12,openings:[{kind:"window",opening:[2.6,2.94,4.76,5.38],sag:.07},{kind:"window",opening:[3.92,4.26,4.68,5.28],sag:.07},{kind:"shutters",opening:[.65,1.4,3.42,5.5],sag:.16,leaves:2}],railings:[{u:[.55,1.5],y:[3.38,4.2],out:.24}],cornice:{u:[0,2.05],y:6.35,out:.12},trust:"The two small windows are measured in IMG_2679. The end part with a cornice and a tall shuttered window is seen only in IMG_2680, partly behind a tree: its sizes are estimated."}],hh=[{corners:[52,51],top:7.5},{corners:[50,49],top:7.15},{corners:[48,47],top:7.15}],fh={u:[.35,1.85],top:7.5,over:{y:6}},dh={corners:[50,47],u:[-.06,3.5],out:.72,deck:[3.18,3.34],rail:4.2,beam:5.5,posts:[0,1.1,2.22,3.38],braces:[.2,1.72,3.25],braceFoot:2.45,roof:{u:[-.38,3.72],eave:[.98,5.68],ridge:6.75}},uh=[{id:"over the twin windows' door",corners:[51,50],path:[[.42,.5],[.5,2.4],[.8,3.7],[1.7,4.15],[2.9,3.62]],leaves:700,spread:.22,pink:.3},{id:"beside the balcony",corners:[51,50],path:[[4.1,.5],[4,1.9],[3.75,2.9],[3.9,3.9]],leaves:1100,spread:.32,pink:0},{id:"bougainvillea by the french window",corners:[47,46],path:[[.86,.5],[.72,1.9],[.3,2.5],[.42,3.6],[.7,4.6]],leaves:2600,spread:.36,pink:0},{id:"its flowering top",corners:[47,46],path:[[.55,4.3],[.4,5.1],[1,5.55]],leaves:900,spread:.32,pink:.75},{id:"climber in the corner",corners:[47,46],path:[[3.5,.5],[3.55,1.6],[3.6,2.7],[3.55,3.75]],leaves:15e3,spread:1.05,pink:.04},{id:"climber along the return",corners:[45,46],path:[[4.7,1],[4.3,2],[3.6,1.7],[2.7,1.9],[1.9,2.5]],leaves:8e3,spread:.6,pink:.05}],un={building:ch,patio:rh,recess:ih,fronts:lh,steps:hh,corner:fh,balcony:dh,vines:uh},ph=un.fronts,mh=z1.find(e=>e.id===un.building).ring,ya=e=>mh[e];function g1([e,o]){const[t,n]=ya(e),[s,a]=ya(o),c=Math.hypot(s-t,a-n),l=(s-t)/c,f=(a-n)/c,d=e<o?1:-1;return{len:c,at:(p,v,u)=>[t+l*p+f*d*u,v,n+f*p-l*d*u]}}const Z1=(e,o,t)=>{const[n,s]=ya(o),[a,c]=ya(t),l=(a-n)**2+(c-s)**2,f=((e[0]-n)*(a-n)+(e[1]-s)*(c-s))/l;return f>-.02&&f<1.02&&Math.hypot(e[0]-n-f*(a-n),e[1]-s-f*(c-s))<.06},vh=[...un.fronts,...un.steps].map(e=>e.corners),gh=[[44,45],[53,55]];function Wi(e,o){const t=n=>Z1(e,n[0],n[1])&&Z1(o,n[0],n[1]);return vh.some(t)?"traced":gh.some(t)||Z1(e,54,52)&&!Z1(o,54,52)&&Math.hypot(o[0]-e[0],o[1]-e[1])>3?"flat":void 0}const wh=un.vines.map(e=>{const o=g1(e.corners),[t,,n]=o.at(0,0,0),[s,,a]=o.at(0,0,1);return{...e,path:e.path.map(([c,l])=>o.at(c,l,.06)),out:[s-t,a-n]}});function xh([e,o,,t],n,s=0){const c=(e+o)/2,l=(o-e)/2;return Array.from({length:15},(f,d)=>{const p=1-2*d/14;return[c+(l-s)*p,t-s-n*p*p]})}function bh(e){var M;const o=new lo;o.name="MP1-west-fronts";const t=new qt,n=new qt,s=new qt,a=new qt,c=new qt,l=new qt,f=new qt,d=new qt,p=new qt,v=(m,x,k,A,G,q,P,T)=>{const[E,,R]=x.at((k+A)/2,0,(G+q)/2),[W,,D]=x.at(0,0,0),[_,,L]=x.at(1,0,0);m.obox(E,R,_-W,L-D,A-k,Math.abs(q-G),P,T);const C=[[k,G],[A,G],[A,q],[k,q]].map(([U,J])=>x.at(U,P,J)),[B,H,,N]=C;(H[2]-B[2])*(N[0]-B[0])-(H[0]-B[0])*(N[2]-B[2])<0||C.reverse(),m.quad(C[0],C[1],C[2],C[3])},u=(m,x,k,A,G=[])=>{const q=[k,...G].flat(),P=D=>D.map(([_,L])=>new Re(_,L)),T=x.at(0,0,0),E=x.at(0,0,1),R=[E[0]-T[0],0,E[2]-T[2]],W=q.map(([D,_])=>m.vertex(x.at(D,_,A),R,D,_));for(const[D,_,L]of ys.triangulateShape(P(k),G.map(P))){const[C,B,H]=[D,_,L].map(V=>new a0(...x.at(q[V][0],q[V][1],A))),N=B.sub(C).cross(H.sub(C)).dot(new a0(...R))>0;m.tri(W[D],W[N?_:L],W[N?L:_])}},r=(m,x,k)=>{for(let A=1;A<x.length;A++)m.quad(x[A-1],x[A],k[A],k[A-1]),m.quad(k[A-1],k[A],x[A],x[A-1])},h=m=>{const[x,k,A]=m.opening;return[[x,A],[k,A],...xh(m.opening,m.sag)]},i=(m,x,k)=>{const[A,G,q,P]=x.opening,T=(A+G)/2,E=(G-A)/2,R=_=>P-x.sag*((_-T)/E)**2;if(u(a,m,h(x),-k+.005),x.kind==="window"){for(const _ of[A,G-.045])v(s,m,_,_+.045,-k,-k+.05,q,R(_+.02));v(s,m,A,G,-k,-k+.05,q,q+.05),v(s,m,A,G,-k,-k+.05,P-x.sag-.02,P-.01),v(f,m,A-.03,G+.03,-k,.03,q-.045,q);return}const W=x.leaves??2,D=(G-A)/W;for(let _=0;_<W;_++){if(x.ajar&&_>0&&_<W-1||x.ajar&&W===2&&_===0)continue;const L=A+_*D+.008,C=L+D-.016,B=-k+.02,H=.04,N=Math.min(R(L),R(C));for(const c0 of[L,C-.06])v(s,m,c0,c0+.06,B,B+H,q+.01,Math.min(R(c0),R(c0+.06)));const V=Array.from({length:7},(c0,g0)=>L+(C-L)*g0/6);u(s,m,[[L,N-.1],[C,N-.1],...V.slice().reverse().map(c0=>[c0,R(c0)])],B+H);const U=N-q,J=U>1.6?[.01,U*.42,U-.12]:[.01,U*.5,U-.12];for(const c0 of J)v(s,m,L,C,B,B+H,q+c0,q+c0+.08);for(let c0=q+.12;c0<N-.1;c0+=.055)v(s,m,L+.05,C-.05,B+.004,B+H-.01,c0,c0+.037)}},w=(m,x,k,A)=>{const G=(q,P,T)=>Array.from({length:17},(E,R)=>{const W=2*R/16-1;return m.at((x[0]+x[1])/2+W*((x[1]-x[0])/2+T),k+q+A*(1-W*W),P)});for(const[q,P,T]of[[0,.07,.07],[.07,.13,.13],[.13,.17,.09]])r(n,G(q,T,T),G(P,T,T)),r(n,G(q,0,T),G(q,T,T)),r(n,G(P,0,T),G(P,T,T))},y=(m,x,k,A)=>{const G=(P,T,E)=>new a0(...m.at(P,E,T));v(n,m,x[0],x[1],0,A+.03,k[0]-.09,k[0]),v(f,m,x[0]-.01,x[1]+.01,0,A+.04,k[0],k[0]+.02);for(const P of[k[0]+.08,k[1]]){G0(c,G(x[0],A,P),G(x[1],A,P),.011);for(const T of x)G0(c,G(T,0,P),G(T,A,P),.011)}const q=Math.round((x[1]-x[0])/.1);for(let P=0;P<=q;P++){const T=x[0]+(x[1]-x[0])*P/q;G0(c,G(T,A,k[0]+.02),G(T,A,k[1]),.007)}},b=(m,x,k)=>{v(n,m,x-.055,x+.055,0,.03,k-.05,k+.42),v(p,m,x-.06,x+.06,.06,.18,k+.04,k+.28);for(const A of[-.065,.05])for(const G of[.055,.17])v(n,m,x+A,x+A+.015,G,G+.015,k+.02,k+.3);v(n,m,x-.08,x+.08,.03,.2,k+.28,k+.32),v(n,m,x-.045,x+.045,.07,.165,k+.32,k+.38),v(n,m,x-.075,x+.075,.03,.195,k,k+.035)};for(const m of ph){const x=g1(m.corners),k=m.from??0,A=(M=m.panels)==null?void 0:M[0],G=P=>A&&P.opening[3]<A.y[1]?A.out:0,q=m.openings.filter(P=>!G(P));if(t.seed=.4,u(t,x,[[k,-.02],[x.len,-.02],[x.len,m.top],[k,m.top]],0,q.map(h)),v(t,x,k,x.len,-.28,-.005,Math.max(5.6,...m.openings.map(P=>P.opening[3]+.04)),m.top-.001),A){const P=m.openings.filter(R=>G(R)>0),[T,E]=A.u;u(t,x,[[T,A.y[0]],[E,A.y[0]],[E,A.y[1]],[T,A.y[1]]],A.out,P.map(h)),r(t,[x.at(E,A.y[0],0),x.at(E,A.y[1],0),x.at(T,A.y[1],0),x.at(T,A.y[0],0)],[x.at(E,A.y[0],A.out),x.at(E,A.y[1],A.out),x.at(T,A.y[1],A.out),x.at(T,A.y[0],A.out)]);for(const R of A.bands)v(n,x,T,E+.05,0,A.out+.05,R,R+.05),v(n,x,T,E+.03,0,A.out+.025,R-.035,R)}for(const P of m.openings){const T=G(P),E=un.recess,R=[...h(P),h(P)[0]],W=T?T-.012:E;r(t,R.map(([D,_])=>x.at(D,_,T)),R.map(([D,_])=>x.at(D,_,T-W))),i({len:x.len,at:(D,_,L)=>x.at(D,_,L+T)},P,W)}if(m.windowHood){const{u:[P,T],y:E,cornice:R,top:W}=m.windowHood,D=m.openings[0].opening;for(const[C,B]of[[P,D[0]-.03],[D[1]+.03,T]])v(n,x,C,B,0,.06,E[0],E[1]);v(n,x,P,T,0,.06,D[3]+.05,E[1]),v(n,x,P-.04,T+.04,0,.1,E[1],E[1]+.05),v(n,x,P-.03,T+.03,0,.05,E[1]+.05,R),v(n,x,P-.17,T+.17,0,.22,R,R+.05);const _=(C,B)=>x.at(C,R+.05,B),L=(C,B)=>x.at(C,W,B);r(n,[_(P-.13,0),_(P-.13,.18),_(T+.13,.18),_(T+.13,0)],[L(P,0),L(P,.05),L(T,.05),L(T,0)]),v(n,x,P-.02,T+.02,0,.08,W,W+.04)}if(m.awning){const{u:[P,T],y:E,drop:R,out:W}=m.awning,D=(A==null?void 0:A.out)??0;v(n,x,P,T,D,D+.12,E-.02,E+.08);const _=(C,B,H)=>x.at(C,H,B);r(d,[_(P,D+.04,E),_(T,D+.04,E)],[_(P,D+W,E-R*.5),_(T,D+W,E-R*.5)]);const L=Array.from({length:57},(C,B)=>P+(T-P)*B/56);r(d,L.map(C=>_(C,D+W,E-R*.5)),L.map((C,B)=>_(C,D+W,E-R*.82-.07*Math.abs(Math.sin(B*Math.PI/8)))))}if(m.column){const{u:P,y:[T,E]}=m.column,R=W=>new a0(...x.at(P,W,.02));G0(n,R(T),R(E-.1),.085,.075,14);for(const[W,D]of[[0,.1],[E-T-.16,.095],[E-T-.08,.115]])G0(n,R(T+W),R(T+W+.05),D,D,14)}m.sill&&v(f,x,m.sill.u[0],m.sill.u[1],-.1,.05,m.sill.y-.05,m.sill.y);for(const P of m.doorHoods??[]){w(x,P.u,P.y,P.rise);const T=m.openings[m.openings.length-1].opening;for(const[E,R]of[[P.u[0]+.06,T[0]-.04],[T[1]+.04,P.u[1]-.06]])v(n,x,E,R,0,.045,un.patio,P.y+.02)}for(const P of m.railings??[])y(x,P.u,P.y,P.out);if(m.cornice){const{u:[P,T],y:E,out:R}=m.cornice;for(const[W,D]of[[0,.06],[.06,.12],[.34,.08],[.4,.15]])v(n,x,P,T,0,R+D-.06,E+W,E+W+.06)}for(const[P,T]of m.lanterns??[])b({len:x.len,at:(E,R,W)=>x.at(E,R,W+((A==null?void 0:A.out)??0))},P,T)}for(const m of un.steps){const x=g1(m.corners);u(t,x,[[0,-.02],[x.len,-.02],[x.len,m.top],[0,m.top]],0);const k=m.corners[0]===50?[0,2.6]:m.corners[0]===48?[-1.9,x.len]:[0,1.2];v(t,x,k[0],k[1],-.26,-.002,5.6,m.top-.002)}{const{u:[m,x],top:k,over:A}=un.corner,G=g1([54,52]);v(t,G,m,x,-2.1,-.004,-.02,k-.002),v(t,G,m,x,-4.2,-2.1,A.y,k-.002)}{const m=un.balcony,x=g1(m.corners),[k,A]=m.u,G=(N,V,U)=>new a0(...x.at(N,V,U)),q=-.68;v(n,x,k,A,q,m.out+.06,m.deck[0],m.deck[1]),v(n,x,k-.02,A+.02,.02,m.out+.1,m.deck[1]-.06,m.deck[1]-.005);for(const N of m.posts)v(s,x,N-.05,N+.05,m.out-.1,m.out,m.deck[1],m.beam),v(s,x,N-.18,N+.18,m.out-.095,m.out-.005,m.beam-.09,m.beam),v(s,x,N-.11,N+.11,m.out-.095,m.out-.005,m.beam-.17,m.beam-.09);v(s,x,k-.05,A+.05,m.out-.12,m.out+.02,m.beam,m.beam+.13),v(s,x,k,A,m.out-.09,m.out-.01,m.rail-.06,m.rail),v(s,x,k,A,m.out-.08,m.out-.02,m.deck[1]+.07,m.deck[1]+.12);for(let N=k+.13;N<A-.05;N+=.135)v(s,x,N-.02,N+.02,m.out-.07,m.out-.03,m.deck[1]+.1,m.rail-.04);for(const N of[k+.03,A-.03]){v(s,x,N-.03,N+.03,0,m.out-.05,m.rail-.06,m.rail),v(s,x,N-.05,N+.05,q,m.out,m.beam,m.beam+.13);for(let V=.1;V<m.out-.12;V+=.135)v(s,x,N-.02,N+.02,V,V+.04,m.deck[1],m.rail-.04)}for(const N of m.braces)G0(s,G(N,m.braceFoot,q+.03),G(N,m.deck[0]+.02,.1),.05,.05,6);const P=m.roof,[T,E]=P.u,[R,W]=P.eave,D=q-.02,_=Math.hypot(R-D,P.ridge-W),L=(N,V,U)=>x.at(N,U,V),C=.21,B=Math.round((E-T)/C),H=7;for(let N=0;N<B;N++){const V=T+(N+.5)*(E-T)/B;for(let U=0;U<H;U++){const J=U/H,c0=(U+1.12)/H,g0=(p0,q0)=>G(V,W+(P.ridge-W)*p0+q0,R+(D-R)*p0);l.seed=(N*7+U*13)%17/17,G0(l,g0(J,.05),g0(Math.min(1,c0),.02),.088,.07,10)}}l.quadUV(L(T,R,W),L(E,R,W),L(E,D,P.ridge),L(T,D,P.ridge),[0,0],[E-T,0],[E-T,_],[0,_]),l.quadUV(L(E,R,W),L(T,R,W),L(T,D,P.ridge),L(E,D,P.ridge),[0,0],[E-T,0],[E-T,_],[0,_]),r(n,[L(T,R-.04,W-.03),L(E,R-.04,W-.03)],[L(T,q,m.beam+.1),L(E,q,m.beam+.1)]),v(n,x,T,E,R-.08,R-.02,W-.09,W);for(const N of[T,E])r(n,[L(N,R-.02,W-.09),L(N,D,W-.09)],[L(N,R-.02,W),L(N,D,P.ridge)]);G0(l,G(T,P.ridge+.03,D+.04),G(E,P.ridge+.03,D+.04),.1,.1,10)}const g=At({key:"west-awning",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`});g.side=_o;const z=At({key:"west-tiles",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float patchy=vnoise(wp*7.), grain=vnoise(wp*60.);
  vec3 clay=mix(vec3(.62,.37,.16),vec3(.52,.23,.10),smoothstep(.35,.75,vPSeed));
  clay=mix(clay,vec3(.70,.50,.27),smoothstep(.8,.95,vPSeed));
  s.albedo=mix(clay,vec3(.27,.20,.13),.55*smoothstep(.55,.85,patchy))*(.88+.2*grain);
  s.rough=.92; s.height=grain*.002;
  return s;
}`}),S=(m,x,k,A=!0)=>{if(!x.idx.length)return;const G=new $t(x.build(),k);G.name="MP1-west-"+m,G.castShadow=A,G.receiveShadow=!0,o.add(G)};return S("walls",t,e.stucco),S("mouldings",n,e.painted),S("shutters",s,e.timber),S("glass",a,e.glass,!1),S("iron",c,e.ironBlack),S("tiles",l,z),S("sills",f,e.terracotta),S("awning",d,g),S("lanterns",p,e.glass,!1),o}const kc=.026,Ci=46,Vn=Ci*kc/2;function yh(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const n=t.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new _1(t);s.colorSpace=Cc;const a=ga(s,new Gt(.95,.94,.89),"W1-letters"),c=[],l=[],f=[];let d=13.21,p=0;for(const r of"CALLE DE MIGUEL"){if(r===" "){d-=.09;continue}n.fillText(r,(p+.5)*116,149,88),o("ironBlack",d-.04,d+.04,.97,.991,1.976,2.15);for(const[i,w]of[[0,1],[1,1],[0,0],[1,0]])c.push(...me(jt(d+(.5-i)*.079,.968,2.063+(w-.5)*.167))),l.push((p+i)*116/1536,w);const h=p*4;f.push(h,h+2,h+1,h+2,h+3,h+1),d-=.085,p++}const v=new Vo;v.setAttribute("position",new Me(c,3)),v.setAttribute("uv",new Me(l,2)),v.setAttribute("aSeed",new Me(new Array(c.length/3).fill(0),1)),v.setIndex(f),v.computeVertexNormals(),a.side=_o;const u=new $t(v,a);u.name="W1-sign",u.receiveShadow=!0,e.add(u)}function Mh(e,o,t,n){const s=t("ironBlack"),a=t("ironGreen");function c(d,p,v,u){const r=u/2;o("lanternPane",d-r*.82,d+r*.82,p-r*.82,p+r*.82,v,v+u*1.32);for(const i of[-1,1])for(const w of[-1,1]){const y=jt(d+i*r*.78,p+w*r*.78,v),b=jt(d+i*r,p+w*r,v+u*1.35);G0(s,y,b,.01),G0(s,b,jt(d,p,v+u*1.87),.018)}o("ironBlack",d-r*.86,d+r*.86,p-r*.86,p+r*.86,v-.014,v+.014),o("ironBlack",d-r*1.15,d+r*1.15,p-r*1.15,p+r*1.15,v+u*1.31,v+u*1.36);const h=(i,w,y)=>me(jt(d+(i===0||i===3?-w:w),p+(i<2?-w:w),v+u*y));for(let i=0;i<4;i++){const w=(i+1)%4;s.quad(h(w,r*1.15,1.36),h(i,r*1.15,1.36),h(i,.018,1.86),h(w,.018,1.86))}G0(s,jt(d,p,v+u*1.72),jt(d,p,v+u*2.07),.035,.012)}function l(d,p,v,u,r){const h=d-v/2,i=d+v/2;o("painted",h-.055,i+.055,p-.19,p+.08,u-.19,u),o("terracotta",h-.05,i+.05,p-.205,p+.12,u,u+.032),o("painted",h-.07,i+.07,p-.18,p+.08,r,r+.085),o("painted",h-.105,i+.105,p-.21,p+.04,r+.085,r+.14);const w=Math.round(v/.109);for(let y=0;y<=w;y++){const b=h+y*v/w;o("ironGreen",b-.009,b+.009,p-.169,p-.15,u+.03,r)}for(const y of[u+.08,u+.48,u+.56,r-.55,r-.47,r-.04]){o("ironGreen",h-.012,i+.012,p-.178,p-.153,y,y+.021);for(const b of[h,i])o("ironGreen",b-.011,b+.011,p-.16,p+.06,y,y+.021)}}n.forEach(({s:d,face:p,width:v,sill:u,head:r},h)=>{if(h)for(const w of[-1,1]){const y=d+w*v*.25;o("timberBench",y-v*.245,y+v*.245,p+.077,p+.122,u,r);for(const b of[-1,1]){const g=y+b*(v*.25-.032);o("timberDark",g-.029,g+.029,p+.047,p+.079,u,r)}for(let b=u+.09;b<r-.05;b+=.055)o("timberDark",y-v*.25+.061,y+v*.25-.061,p+.064,p+.08,b,b+.043)}if(!h){o("timberBench",d-.405,d+.405,p+.092,p+.122,u,r),o("timber",d-.322,d+.322,p+.07,p+.092,u+.092,r-.1),o("timberBench",d-.295,d+.295,p+.062,p+.07,u+.123,r-.128);for(const y of[-1,1]){const b=d+y*.37;o("timberDark",b-.036,b+.036,p+.035,p+.1,u,r)}for(let y=0;y<48;y++){const b=d-.48+y*.02;o("painted",b,b+.02,p-.064,p+.014,u-.15-.045*Math.sin(Math.PI*(y%12)/12),u)}o("terracotta",d-.5,d+.5,p-.052,p+.119,u-.044,u+.011);for(const y of[-1,1]){const b=d+y*(v/2+.055);o("painted",b-.055,b+.055,p-.047,p+.02,u-.14,r+.043)}const w=[[d-Vn,r]];for(let y=0;y<Ci;y++){const b=y*kc-Vn,g=d+((y+1)*kc-Vn),z=2.59+.122*Math.cos(5.1*b);w.push([d+b,z],[g,z]),o("painted",d+b,g,.804,1.32,z-.006,z+.065),o("coping",d+b,g,.846,.99,z-.043,z-.005)}w.push([d+Vn,r]),Mc(t("stucco"),rs,.985,1.26,w);return}o("stucco",d-v/2,d+v/2,p,p+.047,u,u+.49),o("stucco",d-v/2,d+v/2,p,p+.047,r-.23,r),o("terracotta",d-v/2,d+v/2,p-.02,p+.06,u+.49,u+.515),o("stucco",d-v/2-.035,d+v/2+.035,p-.148,p+.005,0,u-.19),o("painted",d-v/2-.05,d+v/2+.05,p-.175,p-.14,0,.756),l(d,p,v,u,r),o("timberDark",d-.48,d+.48,p-.011,p+.025,4.18,5.54),l(d,p,.96,4.18,5.54);const i=d+.99;o("ironBlack",i-.05,i+.05,p-.045,p+.02,2.42,2.86),G0(s,jt(i,p,2.56),jt(i,p-.45,2.56),.017);for(let w=0;w<22;w++){const y=b=>jt(i,p-.22+.17*Math.cos(b),2.44+.12*Math.sin(b));G0(s,y(w*.237),y((w+1)*.237),.008)}for(const w of[.093,.303]){const y=b=>jt(i,p-w+.072*Math.cos(b)*(1-b/10),2.485+.067*Math.sin(b)*(1-b/10));for(let b=0;b<20;b++)G0(s,y(.3*b),y(.3*(b+1)),.006)}c(i,p-.44,2.565,.225)}),yh(e,o);for(const[d,p,v]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",d,p,v-.032,v,3.52,3.6),o("stucco",d,p,v-.12,1.93,6.23,6.36),o("coping",d,p,v-.19,v-.12,6.29,6.36);const u=Math.ceil((p-d)/.166);for(let r=0;r<u;r++){const h=d+(r+.5)*(p-d)/u;G0(t("roof"),jt(h,v-.2,6.39),jt(h,1.95,6.54),.083,.071,10)}}G0(t("painted"),jt(19.63,1.046,.59),jt(19.63,1.046,6.28),.044);for(const d of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,d,d+.029),G0(a,jt(19.63,1.046,d),jt(19.63,1.046,d+.029),.05,.05,10);for(let d=0;d<30;d++){const p=-1.93+d*.031,v=2.02+.14*Math.sin(d*Math.PI/30);o("stucco",8.84,9.16,p,p+.031,1.97,v),o("painted",8.8,9.2,p,p+.031,v-.01,v+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),G0(a,jt(9.58,-1.88,1.05),jt(9.58,-1.88,3.58),.057,.034,10),G0(a,jt(9.58,-1.88,1.05),jt(9.58,-1.88,1.37),.14,.07,10),c(9.58,-1.88,3.57,.29);for(let d=0;d<=30;d++){const p=-.905+d*.0314;o("steel",10.046,10.152,p,p+.006,.577,.581)}for(let d=0;d<3;d++)for(let p=0;p<2;p++)o("ironBlack",10.11+d*.06,10.14+d*.06,-1.26+.11*p,-1.17+.11*p,.578,.581);function f(d,p,v,u,r,h){const i=(b,g)=>me(jt(b,g,Ws(b)+h)),w=[i(p,u),i(p,r),i(v,r),i(v,u)];t(d).quad(w[0],w[1],w[2],w[3]);const y=h<=.005?h+.001:h-.0049;for(let b=0;b<4;b++){const g=w[b],z=w[(b+1)%4];t(d).quad([g[0],g[1]-y,g[2]],[z[0],z[1]-y,z[2]],z,g)}}f("ironBlack",8.51,8.89,-.514,-.124,.003),f("pot",8.52,8.88,-.503,-.137,.005);for(let d=0;d<19;d++)f("terracotta",8.535+.018*d,8.539+.018*d,-.49,-.15,.006);f("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[d,p,v,u]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const r=p-u/2,h=p+u/2,i=d-v/2,w=d+v/2;if(f("ironBlack",i,w,r,h,.003),f(d<15?"coping":"ironGreen",i+.012,w-.012,r+.012,h-.012,.005),d>15){for(let y=r+.025;y<h-.018;y+=.016)f("ironBlack",i+.018,w-.018,y,y+.005,.0065);if(d<29)for(let y=i+.025;y<w-.018;y+=.022)f("ironBlack",y,y+.004,r+.018,h-.018,.0075);for(const y of[-.019,.019])f("ironBlack",d-.01,d+.01,p+y-.015,p+y+.015,.009)}else f("ironBlack",d-.013,d+.013,p-.011,p+.011,.007)}}const Rr=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Sh(e,o){const t=new lo;t.name="W1";const n=new Map;function s(h){return n.has(h)||n.set(h,new qt),n.get(h)}const a=(h,i,w)=>{const[y,b]=h===Aa?Fc(i):ae(h,i);return[y,w,b]},c=(h,i,w,y,b,g,z)=>{if(h==="coping"){io(s(h),[a(i,y,z),a(i,b,z),a(w,b,z),a(w,y,z)],z-g);return}const[S,M]=ae((i+w)/2,(y+b)/2);g>0&&s(h).quad(a(i,y,g),a(w,y,g),a(w,b,g),a(i,b,g)),s(h).obox(S,M,rs.ax,rs.az,w-i,b-y,g,z)};function l(h,i,w,y=!0){const b=new $t(i.build(),w);b.name=h,b.receiveShadow=!0,b.castShadow=y,t.add(b)}const f=new qt;for(let h=1;h<Us.length;h++){const[i,w]=Us[h-1],[y,b]=Us[h],g=h===4?1.12:1.03;f.quad(a(i,-g,w),a(i,g,w),a(y,g,b),a(y,-g,b));for(const z of[-1,1]){if(z<0&&i===10.1)continue;const S=g*z,M=[a(i,S,0),a(y,S,0),a(y,S,b),a(i,S,w)];z<0&&M.reverse(),s("stucco").quad(M[0],M[1],M[2],M[3])}}const d=s("stucco");f.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),d.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function p(h,i,w,y){d.quad(a(h,i,0),a(h,w,0),a(h,w,y),a(h,i,y))}p(2,-1.03,1.03,.85),p(11.5,-1.12,-1.5,.57),p(11.5,1.03,1.12,.57),l("W1-paving",f,o,!1),c("stucco",6.4,10.09,1,1.1,0,.98),c("lawn",6.4,9.99,1.1,2.22,0,.938),c("painted",9.99,10.09,1.1,2.22,0,.98),c("stucco",6.4,9.12,-2.38,-1.01,0,1.05),c("stucco",9.12,10.1,-1.11,-1.01,0,1.055),c("stucco",10,10.1,-2.38,-1.11,0,1.055),c("lawn",9.12,10,-2.38,-1.11,0,1.018),c("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),c("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),c("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),c("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),c("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const h of[-1,1]){const i=h<0?-1.08:.99,w=i+.09,y=s("painted"),b=Ws(2)+.023,g=Ws(6.4)+.023;y.quad(a(2,i,b),a(2,w,b),a(6.4,w,g),a(6.4,i,g));for(const[z,S,M]of[[2,6.4,w],[6.4,2,i]])y.quad(a(z,M,0),a(S,M,0),a(S,M,Ws(S)+.023),a(z,M,Ws(z)+.023));y.quad(a(2,i,0),a(2,w,0),a(2,w,b),a(2,i,b)),y.quad(a(6.4,w,0),a(6.4,i,0),a(6.4,i,g),a(6.4,w,g))}c("ironBlack",10.045,10.155,-.91,.045,.565,.578),c("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),c("stucco",11.5,13.5,-2.11,-1.89,0,2.3),c("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const v=(h,i,w,y)=>({left:ae(h,i),right:ae(h,w),base:0,top:y});bs(s("painted"),[v(11.5,-.99,-.91,.707),v(24.95,-.99,-.91,.707),v(25.78,-.878,-.758,.8)]),bs(s("soil"),[v(11.5,-1.9,-.94,.69),v(24.95,-1.9,-.94,.69),v(25.78,-1.9,-.82,.69),v(29.65,-1.9,-.82,.69)]),c("painted",11.49,11.6,-1.89,-.99,0,.707),c("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),c("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),c("coping",11.49,11.75,.96,3.31,2.49,2.535),c("coping",11.75,13.652,.96,1.29,2.49,2.535),c("coping",14.848,15.42,.96,1.29,2.49,2.535);function u(h,i,w,y){const{s:b,face:g,width:z,sill:S,head:M}=Rr[h],m=b-z/2,x=b+z/2,k=h===0?1.26:1.91;h===0?Mc(s("stucco"),rs,g,k,[[i,0],[w,0],[w,y],[b+Vn,y],[b+Vn,M],[x,M],[x,S],[m,S],[m,M],[b-Vn,M],[b-Vn,y],[i,y]]):Mc(s("stucco"),rs,g,k,[[i,0],[w,0],[w,y],[i,y]],[[[m,S],[x,S],[x,M],[m,M]]]),c("timberDark",m,x,g+.12,g+.18,S,M),h&&c("painted",i,w,g-.05,g,0,.81)}u(0,11.52,15.42,2.49),u(1,15.42,19.72,6.26),u(2,19.72,25.65,6.26),c("stucco",11.52,11.72,1.26,3.28,0,2.49);const r=new $t(new Eo(.48,1.05,Nn.soil,20),e.soilMound);r.name="W1-Musa-bed",r.position.set(Nn.x,Nn.soil/2,Nn.z),r.receiveShadow=!0,t.add(r),Mh(t,c,s,Rr),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(h=>{var i;h instanceof $t&&(h.geometry.dispose(),(h.name.startsWith("banana-")||h.name==="W1-sign")&&((i=h.material.map)==null||i.dispose(),h.material.dispose()))})};for(const[h,i]of n)l("W1-"+h,i,e[h]);return t}const Qn=.051;function zh(e){const o=new lo;o.name="Eva-steps",o.position.set(Ro.ox,0,Ro.oz),o.rotation.y=Math.atan2(-Ro.az,Ro.ax);const t=new qt,n=new qt,[s,a]=ce.across;ce.risers.forEach((f,d)=>{const p=ce.risers[d+1]??ce.end,v=.5*(d+1)/ce.risers.length,u=v-Qn;t.box(f,0,s,p,u,a),n.box(f,u,s,f+Qn,v,a),n.quad([f+Qn,u,s],[f+Qn,v,s],[p,v,s],[p,u,s]),n.quad([p,u,a],[p,v,a],[f+Qn,v,a],[f+Qn,u,a]),n.quad([p,u,s],[p,v,s],[p,v,a],[p,u,a])});function c(f,d,p){const v=(i,w)=>t.vertex([i,w,f],[0,0,p],i,w),u=v(0,0),r=v(d,0),h=v(d,.5*d/ce.end);t.tri(u,p>0?r:h,p>0?h:r)}c(-.64,ce.end,-1),c(s,ce.risers[0],1);for(const[f,d]of[[-1.05,-.64],[a,1.05]])t.quad([ce.end,0,f],[ce.end,0,d],[ce.end,.5,d],[ce.end,.5,f]);const l=At({key:"eva-stone",surface:`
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
}`});for(const f of[new $t(t.build(),e.painted),new $t(n.build(),l)])f.name=f.material===l?"Eva-stone":"Eva-risers",f.castShadow=f.receiveShadow=!0,o.add(f);return o}const Ma=fc.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),kh="elena-south-lawn-west-wall",ts=(e,o)=>Jt(e,[o[0]-e[0],o[1]-e[1]]),sa=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function qn(e){return(o,t,n,s,a,c,l)=>{const[f,d]=i0(e,(t+n)/2,(s+a)/2);o.obox(f,d,e.ax,e.az,Math.abs(n-t),Math.abs(a-s),c,l)}}function nc(e,o,t,n){for(let s=1;s<o.length;s++){const a=o[s-1],c=o[s];qn(ts(a,c))(e,-.012,sa(a,c)+.012,-t/2,t/2,0,n)}}function sc(e,o,t,n,s=!1,a=!1,c){const l=t/2,f=Math.min(.02,l*.68),d=o.map(([r,h])=>new Re(r,h)),p=[],v=(r,h,i=0)=>{const w=[];c!==void 0&&(i=Math.max(i,c-n));const y=(b,g,z,S)=>w.push(e.vertex([r.x-h.y*b,g>0?g+i:0,r.y+h.x*b],[-h.y*z,S,h.x*z],b,g));y(-l,0,-1,0);for(const b of[-1,1])for(let g=0;g<=5;g++){const z=(b<0?g:5-g)*Math.PI/10;y(b*(l-f+f*Math.cos(z)),n-f+f*Math.sin(z),b*Math.cos(z),Math.sin(z))}y(l,0,1,0),p.push(w)},u=d.length;d.forEach((r,h)=>{const i=r.clone().sub(d[(h+u-1)%u]).normalize(),w=d[(h+1)%u].clone().sub(r).normalize();if(!s&&(h===0||h===u-1)){if(v(r,h===0?w:i,a&&h===0?Qt:0),a&&h===0){const S=kt(Ot,r.x,r.y)[0],M=w.x*Ot.ax+w.y*Ot.az;v(r.clone().addScaledVector(w,(co-S)/M),w,Qt)}return}const y=Math.atan2(i.cross(w),i.dot(w));if(Math.abs(y)<.001){v(r,w);return}const b=l+.006,g=r.clone().addScaledVector(i,-b*Math.tan(Math.abs(y)/2)),z=g.clone().addScaledVector(new Re(-i.y,i.x),Math.sign(y)*b);for(let S=0;S<=10;S++){const M=y*S/10,m=g.clone().rotateAround(z,M),x=a&&h===1?Qt*kt(Ot,m.x,m.y)[0]/co:0;v(m,new Re(Math.cos(i.angle()+M),Math.sin(i.angle()+M)),x)}}),s&&p.push(p[0]);for(let r=1;r<p.length;r++){const h=p[r-1],i=p[r];for(let w=1;w<h.length;w++)e.tri(h[w-1],h[w],i[w]),e.tri(h[w-1],i[w],i[w-1])}if(!s)for(const r of[p[0].slice().reverse(),p[p.length-1]]){const h=r.map(y=>e.pos.slice(y*3,y*3+3)),i=new a0().subVectors(new a0(...h[1]),new a0(...h[0])).cross(new a0().subVectors(new a0(...h[h.length-1]),new a0(...h[0]))).normalize(),w=h.map(y=>e.vertex(y,[i.x,i.y,i.z],0,y[1]));for(let y=2;y<w.length;y++)e.tri(w[0],w[y-1],w[y])}}function Ph(e){const{s:o,o:t}=Fn.lamp,n=(a,c)=>i0(Be,o+a,t+c),s=(a,c,l=16,f=[0,0])=>{const d=c.map(([v,u])=>Array.from({length:l},(r,h)=>{const i=.081+(v-2.802)*.045/.333,w=(h+.5)*2*Math.PI/l,y=l===4?Math.SQRT2:1,[b,g]=n(u*y*Math.cos(w)+f[0]*i,u*y*Math.sin(w)+f[1]*i);return[b,v,g]})),p=(v,u)=>a.horizontal(d[v].map(([r,,h])=>[r,h]),c[v][0],u);p(0,!1);for(let v=1;v<d.length;v++)for(let u=0;u<l;u++){const r=(u+1)%l;a.quad(d[v-1][u],d[v][u],d[v][r],d[v-1][r])}p(d.length-1,!0)};s(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(e.glass,[[2.802,.081],[3.135,.126]],4);for(const a of[-1,1])for(const c of[-1,1])s(e.ironB,[[2.797,.008],[3.14,.009]],4,[a,c]);s(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function Ah(e,o,t,n,s){const a=new qt;for(const x0 of Ma)a.horizontal(x0,.098);const c=new $t(a.build(),o.lawn);c.name="elena-junction-lawns",c.receiveShadow=!0,t.add(c);const l=new qt;for(const x0 of fc.borders){const nt=x0.id==="cervantes-elena-lawn-1-curb",ht=nt?[Ma[0][3],...x0.points]:x0.points;sc(l,ht,.106,.145,!1,nt)}const f=fc.regions.find(x0=>x0.id==="cervantes-lawn-door-path");e.terra.horizontal(f.ring,.006);for(const x0 of gs.planters)sc(l,x0.ring,x0.wall,x0.height,!0);const d=Jt(We.origin,We.along),p=We.steps[0],[v,u]=kt(Ot,...i0(d,p.width/2+.07,p.back)),r=.235,h=(We.bed.height-r)*co/Qt;sc(l,[[5.02,.85],[h,.85],[v,.85],[v,u]].map(([x0,nt])=>i0(Ot,x0,nt)),.14,r,!1,!0,We.bed.height);const w=new $t(l.build(),o.lawnLime);w.name="elena-lawn-lime",w.receiveShadow=w.castShadow=!0,t.add(w);const y=(x0,nt,ht,E0,b0)=>{const ft=qn(x0),Y0=nt-ht/2,C0=nt+ht/2,J0=Math.sign(b0);for(let j0=0;j0<10;j0++){const O=Y0+ht*j0/10;ft(e.timberDark,O,O+ht/10-.004,b0,b0+J0*.033,.07,E0)}for(const j0 of[Y0-.09,C0])ft(e.painted,j0,j0+.09,b0,b0+J0*.085,0,E0+.12);ft(e.painted,Y0-.1,C0+.1,b0,b0+J0*.12,E0,E0+.12),ft(e.terra,Y0-.04,C0+.04,b0,b0+J0*.2,0,.1),ft(e.ironB,C0-.17,C0-.08,b0+J0*.03,b0+J0*.094,1,1.046)};for(const x0 of ca.walls.filter(nt=>nt.id.startsWith("elena-south-")))for(let nt=1;nt<x0.points.length;nt++){const ht=x0.points[nt-1],E0=x0.points[nt],b0=ts(ht,E0),ft=sa(ht,E0),Y0=x0.thickness/2,C0=qn(b0),J0=x0.id==="elena-south-mouth-patio-wall"&&nt===1,j0=J0?.765:0,O=J0?.142:0;if(J0&&C0(e.painted,0,ft,-Y0,Y0,0,O),C0(e.painted,j0,ft,-Y0,Y0,O,x0.height),C0(e.painted,j0-.025,ft+.025,-Y0-.03,Y0+.03,x0.height,x0.height+.065),J0){const Y=Y0+.03;e.painted.horizontal([i0(b0,j0-.025,-Y),i0(b0,ft+.025,-Y),i0(b0,ft+.025,Y),i0(b0,j0-.025,Y)],x0.height,!1)}for(const Y of x0.doors){const[K]=kt(b0,Y.at[0],Y.at[1]);K>0&&K<ft&&y(b0,K,Y.width,Y.height,-Y0)}for(const Y of Fn.climbers.filter(K=>K.wall===x0.id&&K.segment===nt-1)){const K=Y.side==="west"?1:-1;s.push({p:i0(b0,Y.from,K*Y0),q:i0(b0,Y.to,K*Y0),n:[K*b0.cx,K*b0.cz],top:Y.height+.24,base:Y.height*.46})}if(x0.id===kh&&nt===1){const Y=Fn.sign;[...Y.plaques].reverse().forEach((K,e0)=>{const[m0,X]=i0(b0,Y.from+Y.plaqueWidth/2+e0*(Y.plaqueWidth+Y.gap),-Y0);n.push({x:m0,z:X,y:Y.y,nx:-b0.cx,nz:-b0.cz,text:K,w:Y.plaqueWidth,h:Y.plaqueHeight,darkTiles:!0})})}}for(const x0 of Fn.facade){const nt=qn(ts(x0.face[0],x0.face[1]));for(const ht of x0.boxes)nt(e.painted,ht.along[0],ht.along[1],-ht.out[1],-ht.out[0],ht.y[0],ht.y[1])}const b=gs.planters.find(x0=>x0.id==="elena-south-east-bed-mouth");e.coir.horizontal(b.ring,.108),Ph(e);const{wall:g,pergola:z,steps:S}=pn,[M,m]=g.points,x=ts(M,m);nc(e.painted,g.points,g.thickness,g.height),nc(e.painted,g.points,g.thickness+.05,.14),y(x,g.door.along,g.door.width,g.door.height,g.thickness/2);const[k,A]=z.points,G=ts(k,A),q=sa(k,A),P=qn(G),T=z.depth/2,E=z.width/2;for(const x0 of[0,q])P(e.ironG,x0-E/2,x0+E/2,-.05,.05,0,z.height),P(e.ironG,x0-E,x0+E,-.08,.08,0,.18),P(e.painted,x0-E,x0+E,-T,T,z.height-.1,z.height+.04);const R=new Ln;R.moveTo(-.1,0),R.quadraticCurveTo(q/2,.36,q+.1,0),R.lineTo(q+.1,.13),R.quadraticCurveTo(q/2,.49,-.1,.13),R.closePath();const W=new es(R,{depth:.094,bevelEnabled:!1,curveSegments:24});W.rotateY(-Math.atan2(G.az,G.ax));for(const x0 of[-T,0,T-.094]){const nt=new $t(W,o.painted),[ht,E0]=i0(G,0,x0);nt.position.set(ht,z.height,E0),nt.castShadow=nt.receiveShadow=!0,t.add(nt)}for(let x0=0;x0<=12;x0++){const nt=x0/12,ht=z.height+.105+.18*(1-(2*nt-1)**2);P(e.timberDark,nt*q-.022,nt*q+.022,-T-.06,T+.06,ht,ht+.05)}const D=_s.planter,_=Pc;nc(e.painted,[..._,_[0]],D.wall,D.height),e.coir.horizontal(_,D.height-.025);const L=qn(C1);L(e.painted,0,S.risers[0],-.41,.41,-.04,.005),S.risers.forEach((x0,nt)=>{const ht=S.risers[nt+1]??S.end,E0=Sn*(nt+1)/S.count;L(e.painted,x0,ht,-.41,.41,0,E0),L(e.terra,x0+.065,ht,-.39,.39,E0,E0+.004)});const C=qn(Ro),B=gn.gatewayAlong,H=gn.opening/2,N=.51+gn.height;for(const x0 of[-1,1]){C(e.painted,B-.15,B+.15,x0*H,x0*(H+gn.pierWidth),0,N);for(let nt=0;nt<=9;nt++){const ht=B-.95+nt*.09;C(e.ironG,ht-.01,ht+.01,x0*.816,x0*.842,.54,N-.08)}for(const nt of[.54,.73,1.52,N-.3,N-.1])C(e.ironG,B-.97,B-.12,x0*.807,x0*.85,nt,nt+.03)}C(e.painted,B-.15,B+.15,-H-gn.pierWidth,H+gn.pierWidth,N,N+gn.headHeight),C(e.painted,B-.2,B+.2,-H-.33,H+.33,N+gn.headHeight,N+gn.headHeight+.07);const V=_s.gateway,[U,J]=V.points,c0=ts(U,J),g0=qn(c0),p0=ts(_s.lane.from,_s.lane.to),q0=-kt(p0,...U)[1]/(c0.ax*p0.cx+c0.az*p0.cz),[F0,V0]=V.opening.map(x0=>q0+x0),rt=V.pier;g0(e.painted,0,F0,-.125,.125,0,V.height),g0(e.painted,V0,sa(U,J),-.125,.125,0,V.height);for(const x0 of[F0-rt.width,V0])g0(e.painted,x0,x0+rt.width,-.37/2,rt.depth/2,0,rt.height);g0(e.painted,F0,V0,-.125,.125,V.height,rt.height),g0(e.painted,F0-.46,V0+.46,-.23,.23,rt.height,rt.height+.1);for(let x0=0;x0<14;x0++)g0(e.ironB,V0-.042,V0,.11+x0*.106,.126+x0*.106,.05,1.95);for(const x0 of[.05,.88,1.92])g0(e.ironB,V0-.046,V0,.11,1.51,x0,x0+.04)}const Pc=[..._s.planter.ring,...pn.cap.ring.slice(1,-1).reverse()];function Ih(e){const o=Lt+.3,t=Lt+q1+.12,n=xs/2+.04;for(const{side:s,bays:a}of t1){const c=(l,f,d,p,v,u,r)=>{const[h,i]=i0(zt,(f+d)/2,s*(p+v)/2);l.obox(h,i,zt.ax,zt.az,d-f,v-p,u,r),u>0&&l.horizontal(ye(zt,f,d,s*p,s*v),u,!1)};for(const l of a)c(e.stucco,l-n-.005,l+n+.005,o-.005,t+.005,Pn-.005,5.8),c(e.stucco,l-n-.005,l+n+.005,t-.06,t+.005,0,Pn);c(e.stucco,.003,1.02,o-.005,Lt+1.005,Pn-.005,5.76),c(e.painted,-.32,.035,Lt-.115,o+.018,0,.74),c(e.painted,-.33,.048,Lt-.126,o+.028,.74,.776)}}const _r=["reference/photos/02-pool-from-upper-floor-2020-12.png"],ac=["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg"],Th=[{id:"middle-pool-south-west-fronts",from:[-124.08,106.29],to:[-112.53,99.32],openings:[{u:2.55,width:1.8,y:.06,top:2.3,kind:"shutters"},{u:2.58,width:.9,y:3.95,top:5.35,kind:"shutters"},{u:6.88,width:1.88,y:.06,top:2.33,kind:"door",hood:!0},{u:6.95,width:.94,y:3.85,top:5.25,kind:"window"},{u:10.4,width:.92,y:.06,top:2.25,kind:"shutters"},{u:12.25,width:.92,y:.06,top:2.25,kind:"shutters"},{u:10.7,width:.95,y:3.02,top:5.2,kind:"shutters"},{u:12.05,width:.95,y:3.02,top:5.2,kind:"shutters"}],lamps:[[5.4,1.85],[8.35,1.85]],bay:{from:1.2,to:4.05,top:3.9},balcony:{from:8.85,to:13.4,floor:3,depth:1.38},confidence:"photographed",evidence:_r},{id:"middle-pool-south-east-front",from:[-112.53,99.32],to:[-105.42,95.06],openings:[{u:2.7,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:2.2,width:1,y:3.8,top:5.15,kind:"shutters"},{u:6.2,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:6.2,width:1,y:3.8,top:5.15,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:_r},{id:"middle-pool-east-front-gate-bay",from:[-113.25,84.44],to:[-112.56,85.77],openings:[{u:.72,width:.95,y:.06,top:2.2,kind:"door"}],lamps:[],confidence:"estimated",evidence:ac},{id:"middle-pool-east-front-first-bay",from:[-112.91,86],to:[-111.69,87.91],openings:[{u:1.13,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.13,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.14,1.85],[2.13,1.85]],confidence:"estimated",evidence:ac},{id:"middle-pool-east-front-second-bay",from:[-111.1,89.06],to:[-109.83,91.09],openings:[{u:1.2,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.2,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.16,1.85],[2.24,1.85]],confidence:"inferred",evidence:ac}],Eh=[[-116.64,101.87],[-117.36,100.62],[-113.19,98.2],[-112.53,99.32]];function Dh(e,o){const t=(n,[s,a])=>{const c=n.to[0]-n.from[0],l=n.to[1]-n.from[1],f=Math.hypot(c,l),d=((s-n.from[0])*c+(a-n.from[1])*l)/f;return d>-.05&&d<f+.05&&Math.abs((s-n.from[0])*l-(a-n.from[1])*c)/f<.12};return Th.find(n=>t(n,e)&&t(n,o))}function Gh(e,o,t,n){const s=Math.hypot(t.to[0]-t.from[0],t.to[1]-t.from[1]),a=[(t.to[0]-t.from[0])/s,(t.to[1]-t.from[1])/s],c=a[0]*o.d[0]+a[1]*o.d[1]>0,l=(t.from[0]-o.p[0])*o.d[0]+(t.from[1]-o.p[1])*o.d[1],f=h=>l+(c?h:-h),d=(h,i,w)=>[o.p[0]+o.d[0]*h+o.n[0]*i,w,o.p[1]+o.d[1]*h+o.n[1]*i],p=(h,i,w,y,b,g,z)=>{const[S,,M]=d((i+w)/2,(y+b)/2,0);h.obox(S,M,o.d[0],o.d[1],Math.abs(w-i),Math.abs(b-y),g,z)},v=(h,i,w,y=[])=>{const b=h.vertexCount,g=[i,...y].flat(),z=[o.n[0],0,o.n[1]];for(const[M,m]of g)h.vertex(d(M,w,m),z,M,m);const S=M=>M.map(([m,x])=>new Re(m,x));for(const[M,m,x]of ys.triangulateShape(S(i),y.map(S))){const[k,A,G]=[g[M],g[m],g[x]];(A[0]-k[0])*(G[1]-k[1])-(A[1]-k[1])*(G[0]-k[0])>0?h.tri(b+M,b+x,b+m):h.tri(b+M,b+m,b+x)}},u=h=>Math.min(.24,h*.16),r=(h,i=0)=>{const w=f(h.u),y=h.width/2+i,b=u(h.width),g=[[w-y,h.y],[w+y,h.y]];for(let z=0;z<=14;z++){const S=1-z/7;g.push([w+S*y,h.top+i-b*S*S])}return g};v(e.stucco,[[0,-.02],[o.len,-.02],[o.len,o.H],[0,o.H]],0,t.openings.map(h=>r(h)));for(const h of t.openings){const i=r(h),w=f(h.u),y=h.width/2,b=u(h.width);i.forEach(([S,M],m)=>{const[x,k]=i[(m+1)%i.length],A=[d(S,0,M),d(x,0,k),d(x,-.17,k),d(S,-.17,M)];e.painted.quad(A[0],A[1],A[2],A[3]),e.painted.quad(A[3],A[2],A[1],A[0])}),v(h.kind==="window"?e.glass:e.timberDark,i,-.17+.01);const g=S=>h.top-b*((S-w)/y)**2,z=-.17+.02;if(h.kind==="window"){p(e.timberDark,w-.03,w+.03,z,z+.03,h.y,h.top-.01);for(const S of[.28,.54,.8])p(e.timberDark,w-y,w+y,z,z+.025,h.y+(h.top-h.y)*S,h.y+(h.top-h.y)*S+.03);for(const S of[-1,1])p(e.timberDark,w+S*(y+.02)-.02,w+S*(y+.02)+.02,0,.42,h.y+.02,h.top-b),p(e.timberDark,w+S*(y-.03)-.03,w+S*(y-.03)+.03,z,z+.04,h.y,h.top-b);p(e.timberDark,w-y-.05,w+y+.05,0,.09,h.y-.06,h.y)}else{const S=h.width>1.4?4:2,M=h.width/S;for(let m=0;m<S;m++){const x=w-y+m*M+.012,k=x+M-.024,A=Math.min(g(x),g(k))-.03;for(const[G,q]of[[x,x+.055],[k-.055,k]])p(e.timber,G,q,z,z+.04,h.y+.02,A);for(const G of[h.y+.02,h.y+(A-h.y)*.46,A-.08])p(e.timber,x,k,z,z+.038,G,G+.08);if(h.kind==="door")for(const[G,q]of[[.12,.44],[.55,.94]])p(e.timber,x+.1,k-.1,z,z+.03,h.y+(A-h.y)*G,h.y+(A-h.y)*q);else for(let G=h.y+.13;G<A-.09;G+=.058)p(e.timber,x+.05,k-.05,z+.004,z+.03,G,G+.036)}h.y<.3&&p(e.timberDark,w+.03,w+.06,z+.04,z+.08,1.02,1.12),h.y<.3?p(e.terra,w-y,w+y,-.17,.02,0,h.y+.005):p(e.painted,w-y-.08,w+y+.08,0,.09,h.y-.07,h.y)}if(h.hood){const M=y+.3,m=Array.from({length:17},(x,k)=>{const A=2*k/16-1;return[w+A*M,h.top+.36-b*1.1*A*A]});for(let x=0;x<16;x++)for(const[k,A,G]of[[.06,-.12,-.02],[.11,-.02,.05]]){const[q,P]=m[x],[T,E]=m[x+1],R=W=>{e.painted.quad(W[0],W[1],W[2],W[3]),e.painted.quad(W[3],W[2],W[1],W[0])};R([d(q,k,P+A),d(T,k,E+A),d(T,k,E+G),d(q,k,P+G)]),R([d(q,0,P+G),d(T,0,E+G),d(T,k,E+G),d(q,k,P+G)]),R([d(q,0,P+A),d(T,0,E+A),d(T,k,E+A),d(q,k,P+A)])}}if(h.rail){const S=h.y,M=y+.12;p(e.painted,w-M,w+M,0,.24,S-.09,S),p(e.ironB,w-M,w+M,.2,.23,S+.93,S+.96);for(let m=w-M;m<=w+M+.01;m+=.115)p(e.ironB,m-.007,m+.007,.208,.222,S,S+.93);for(const m of[-1,1])p(e.ironB,w+m*M-.01,w+m*M+.01,0,.23,S+.93,S+.96)}}if(t.bay){const{from:h,to:i,top:w}=t.bay,[y,b]=[f(h),f(i)].sort((M,m)=>M-m),g=t.openings.find(M=>M.y<.3&&M.u>h&&M.u<i),z=[[y,0],[y,w],[b,w],[b,0]],S=r(g,.02).slice(2);v(e.stucco,[...z,[f(g.u)+g.width/2+.02,0],...S,[f(g.u)-g.width/2-.02,0]],.09);for(const M of[y,b])for(const m of[!1,!0]){const x=[d(M,0,0),d(M,.09,0),d(M,.09,w),d(M,0,w)];m&&x.reverse(),e.stucco.quad(x[0],x[1],x[2],x[3])}for(const[M,m,x]of[[.13,-.62,-.56],[.16,-.3,-.2],[.22,-.09,0]])p(e.painted,y-M+.09,b+M-.09,0,M,w+m,w+x)}if(t.balcony){const{from:h,to:i,floor:w,depth:y}=t.balcony,[b,g]=[f(h),f(i)].sort((P,T)=>P-T);p(e.timberDark,b,g,0,y,w-.1,w),p(e.painted,b-.04,g+.04,0,y+.05,w-.2,w-.1);const z=o.H-.42;for(const P of[b+.07,g-.07]){p(e.timberDark,P-.055,P+.055,y-.13,y-.02,w,z),G0(e.timberDark,new a0(...d(P,.01,w-.95)),new a0(...d(P,y*.62,w-.2)),.05),p(e.timberDark,P-.03,P+.03,0,y-.1,w+.88,w+.94);for(let T=.1;T<y-.15;T+=.125)p(e.timberDark,P-.016,P+.016,T,T+.032,w,w+.88)}p(e.timberDark,b,g,y-.11,y-.04,w+.88,w+.94);for(let P=b+.17;P<g-.12;P+=.125)p(e.timberDark,P-.016,P+.016,y-.09,y-.058,w,w+.88);p(e.timberDark,b,g,y-.14,y,z,z+.14);const S=y+.3,M=z+.16,m=o.H+.02,x=Math.hypot(S,m-M),k=g-b+.3,A=[d(b-.15,S,M),d(g+.15,S,M)],G=[d(g+.15,0,m),d(b-.15,0,m)];e.roof.quadUV(A[1],A[0],G[1],G[0],[k,0],[0,0],[0,x],[k,x]),e.roof.quadUV(A[0],A[1],G[0],G[1],[0,0],[k,0],[k,x],[0,x]);const q=P=>[P[0],P[1]-.05,P[2]];e.soffit.quad(q(A[0]),q(A[1]),q(G[0]),q(G[1])),e.soffit.quad(q(G[1]),q(G[0]),q(A[1]),q(A[0])),p(e.eaveClay,b-.15,g+.15,S-.05,S+.03,M-.07,M+.05)}for(const[h,i]of t.lamps){const w=f(h);p(e.painted,w-.07,w+.07,0,.03,i-.02,i+.34),p(e.lantern,w-.055,w+.055,.04,.15,i+.03,i+.27);for(const g of[-1,1])for(const z of[.035,.145])p(e.painted,w+g*.06-.01,w+g*.06+.01,z,z+.018,i,i+.3);p(e.painted,w-.085,w+.085,.02,.18,i+.29,i+.33),p(e.painted,w-.075,w+.075,.025,.17,i-.02,i+.02);const[y,,b]=d(w,.1,0);n.push({x:y,y:i+.15,z:b,hanging:!1})}}class Ao{constructor(o,t,n=!0){it(this,"mats",[]);it(this,"cols",[]);this.geo=o,this.mat=t,this.cast=n}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new Wc(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)t.setMatrixAt(n,this.mats[n]),t.setColorAt(n,this.cols[n]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function K1(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],n=[],s=[];for(const[l,f]of o)t.push(l,f,-Math.abs(l)*.35),n.push(l/e+.5,f),s.push(0,0,1);const a=[];for(let l=1;l<o.length-1;l++)a.push(0,l,l+1);const c=new Vo;return c.setAttribute("position",new Me(t,3)),c.setAttribute("normal",new Me(s,3)),c.setAttribute("uv",new Me(n,2)),c.setIndex(a),c.computeVertexNormals(),c}function cc(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],n=[],s=[];for(const[l,f]of t)n.push(l,f,-Math.abs(l)*o-f*f*.12),s.push(l/e+.5,f);const a=[];for(let l=1;l<t.length-1;l++)a.push(0,l,l+1);const c=new Vo;return c.setAttribute("position",new Me(n,3)),c.setAttribute("uv",new Me(s,2)),c.setIndex(a),c.computeVertexNormals(),c}function rc(e=3){const o=[],t=[],n=[];for(let a=0;a<e;a++){const c=a/e*Math.PI*2,l=o.length/3,f=[[0,0,0]];for(let d=0;d<=6;d++){const p=(d/6-.5)*1.6,v=1-Math.abs(p)*.3,u=c+p*.55;f.push([Math.cos(u)*v,Math.sin(u)*v,.25+Math.abs(p)*.1])}for(const d of f)o.push(d[0],d[2],d[1]),t.push(.5+d[0]*.5,.5+d[1]*.5);for(let d=1;d<f.length-1;d++)n.push(l,l+d,l+d+1)}const s=new Vo;return s.setAttribute("position",new Me(o,3)),s.setAttribute("uv",new Me(t,2)),s.setIndex(n),s.computeVertexNormals(),s}function qh(e=22,o=.75){const t=[],n=[],s=[],c=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(c,c+1,c+2,c,c+2,c+3);for(let f=0;f<e;f++){const d=(f/(e-1)-.5)*Math.PI*1.25,p=Math.sin(d),v=Math.cos(d),u=o*(.94+.06*Math.cos(8.4*f)),r=t.length/3,h=w=>-w*w*(.14+.04*Math.sin(4*f))*(.6+Math.abs(d)),i=4;for(let w=0;w<=i;w++){const y=w/i,b=y*u,g=[.003,.021,.018,.014,.004][w],z=p*b,S=.55+v*b,M=h(y)+Math.abs(p)*.05*y;t.push(z-v*g,S+p*g,M,z,S,M+g*.52,z+v*g,S-p*g,M-g*.15),n.push(0,y,.5,y,1,y)}for(let w=0;w<i;w++)for(let y=0;y<2;y++){const b=r+w*3+y;s.push(b,b+1,b+4,b,b+4,b+3)}}const l=new Vo;return l.setAttribute("position",new Me(t,3)),l.setAttribute("uv",new Me(n,2)),l.setIndex(s),l.computeVertexNormals(),l}function Rh(e=2.6,o=34){const t=[],n=[],s=[],a=d=>new a0(0,e*(.42*Math.sin(d*Math.PI*.62)-.3*d*d),-d*e),c=d=>a(Math.min(1,d+.01)).sub(a(Math.max(0,d-.01))).normalize();{const p=t.length/3;for(let v=0;v<=14;v++){const u=v/14,r=a(u),h=.035*(1-u*.8);t.push(r.x-h,r.y+.01,r.z,r.x+h,r.y+.01,r.z),n.push(.45,u,.55,u)}for(let v=0;v<14;v++){const u=p+v*2;s.push(u,u+1,u+3,u,u+3,u+2)}}const l=new a0(0,1,0);for(let d=0;d<o;d++){const p=.1+d/o*.88,v=a(p),u=c(p);for(const r of[-1,1]){const h=(.7*Math.sin(Math.min(1,p*1.05+.08)*Math.PI)+.14)*(.9+.2*((d*7+(r>0?3:0))%5)/5),i=new a0(r*.78,.3-p*.35,0).addScaledVector(u,.5).normalize(),w=t.length/3,y=3;for(let b=0;b<=y;b++){const g=b/y,z=v.clone().addScaledVector(i,h*g).addScaledVector(l,-.22*h*g*g),S=.042*(1-g*.75);t.push(z.x-u.x*S,z.y-u.y*S,z.z-u.z*S,z.x+u.x*S,z.y+u.y*S+.004,z.z+u.z*S),n.push(0,g,1,g)}for(let b=0;b<y;b++){const g=w+b*2;s.push(g,g+1,g+3,g,g+3,g+2)}}}const f=new Vo;return f.setAttribute("position",new Me(t,3)),f.setAttribute("uv",new Me(n,2)),f.setIndex(s),f.computeVertexNormals(),f}function _h(){const e=[],o=[],t=[],n=c=>new a0(.03*Math.sin(c*5),.1*c-.3*c*c,-.5*c),s=new a0(0,1,0);for(let c=0;c<6;c++){const l=c===5?.12:c%2?1:-1,f=n(.12+c*.176),d=new a0(l*.85,.12,c===5?-1:-.55).normalize(),p=.3-.012*c,v=new a0().crossVectors(d,s).normalize();for(let u=0;u<6;u++){const r=(u+1)/6,h=f.clone().addScaledVector(d,p*r).addScaledVector(s,-.17*r*r),i=.098*(1-.45*Math.abs(r-.45));for(const w of[-1,1]){const y=v.clone().multiplyScalar(w).addScaledVector(d,.35).addScaledVector(s,-.22).normalize(),b=d.clone().multiplyScalar(i*.24),g=e.length/3,z=h.clone().addScaledVector(y,i*.5),S=h.clone().addScaledVector(y,i);for(const M of[h,z.clone().add(b),S,z.clone().sub(b)])e.push(M.x,M.y,M.z);o.push(.5,0,1,.5,.5,1,0,.5),t.push(g,g+1,g+2,g,g+2,g+3)}}}const a=new Vo;return a.setAttribute("position",new Me(e,3)),a.setAttribute("uv",new Me(o,2)),a.setIndex(t),a.computeVertexNormals(),a}const ss=new Xe,Ns=new Un,Bs=new S2,P1=new a0,as=new a0;function Wt(e,o,t,n,s,a,c,l,f){Bs.set(s,a,c,"YXZ"),Ns.setFromEuler(Bs),P1.set(o,t,n),as.set(l,l,l),ss.compose(P1,Ns,as),e.add(ss,f)}function Ht(e,o=0){return o===1?new Gt(I(e,.04,.075),I(e,.12,.2),I(e,.03,.055)):o===2?new Gt(I(e,.09,.15),I(e,.18,.27),I(e,.045,.08)):new Gt(I(e,.05,.11),I(e,.15,.27),I(e,.03,.065))}function hn(e){return new Gt(I(e,.55,.78),I(e,.015,.05),I(e,.2,.36))}function Wh(e,o,t,n,s=[]){const a=new lo;a.name="foliage";const c=gt(20261212),l=new Ao(K1(),e.leaves),f=new Ao(K1(.55),e.leaves),d=new Ao(K1(.7),e.leaves),p=new Ao(rc(3),e.bracts),v=new Ao(rc(5),e.bracts,!1),u=new Ao(qh(),e.fronds),r=new Ao(Rh(),e.fronds),h=new Ao(cc(.16),e.fronds),i=new Ao(_h(),e.leaves),w=new Ao(cc(.05,.2),e.leaves,!1),y=[],b=[],g=new Ao(rc(3),e.bracts,!1),z=new Ao(K1(.5),e.bark,!1),S=new Ao(cc(.035,.15),e.leaves,!0),M=gt(4242),m=new qt,x=[],k=[],A=[],G=[],q=[],P=[],T=Math.max(.3,t),E=(j,F,Z,Q,$,s0,t0,r0,P0=x)=>{const f0=Math.hypot(Q-j,$-F,s0-Z),D0=new Eo(r0,t0,f0,7,1,!0);D0.translate(0,f0/2,0);const X0=new a0(Q-j,$-F,s0-Z).normalize();D0.applyQuaternion(new Un().setFromUnitVectors(new a0(0,1,0),X0)),D0.translate(j,F,Z),P0.push(D0)},R=(j,F)=>.055*Math.sin(18*j.x+13*j.y+22*j.z+F),W=(j,F,Z,Q,$)=>{const s0=new Oo(Q,Q>.3?2:1),t0=s0.getAttribute("position");for(let r0=0;r0<t0.count;r0++){const P0=new a0().fromBufferAttribute(t0,r0),f0=1+R(P0,j);t0.setXYZ(r0,P0.x*f0,P0.y*f0*$,P0.z*f0)}s0.translate(j,F,Z),y.push(s0)},D=(j,F,Z,Q,$,s0,t0=l,r0=.09,P0,f0=c)=>{W(j,F,Z,Q*.94,.85);const D0=Math.round($*T);for(let X0=0;X0<D0;X0++){const N0=f0()*2-1,M0=f0()*Math.PI*2,u0=Q*(.79+.14*Math.cbrt(f0())),A0=Math.sqrt(1-N0*N0)*Math.cos(M0),_0=Math.sqrt(1-N0*N0)*Math.sin(M0),T0=j+A0*u0,I0=F+N0*u0*.85,W0=Z+_0*u0;if(!(I0<.02))if(P0&&f0()<P0.frac)Wt(P0.sc,T0,I0,W0,f0()*6,f0()*6,f0()*6,P0.size*I(f0,.7,1.3),P0.col());else{const O0=Math.atan2(A0,_0);Wt(t0,T0,I0,W0,Math.acos(Math.max(-1,Math.min(1,N0)))+I(f0,-.5,.5),O0+I(f0,-.6,.6),I(f0,-.6,.6),r0*I(f0,.75,1.25),Ht(f0,s0))}}};for(const j of s){const F=j.hall?Xo([l.mats,l.cols,y]):void 0;D(j.x,j.y,j.z,j.r,Math.round(j.n*1.6),1,l,.092,j.flower==="red"?{col:()=>new Gt(.72,I(c,.01,.05),.03),frac:.14,sc:v,size:.032}:void 0),F==null||F()}const _=gt(2520),L=(j,F,Z,Q,$,s0,t0,r0)=>{const P0=Mt+(Q+Z)/2,[f0,D0]=i0(zt,j,F),X0=Mt+Z+.04;E(f0,Mt+(j===8.25?.43:.28),D0,f0,X0,D0,.029,.019);for(const T0 of[-1,1]){const[I0,W0]=i0(zt,j+$*T0*.45,F+s0*T0*.4);E(f0,X0,D0,I0,P0,W0,.017,.007)}const N0=new Oo(1,4),M0=N0.getAttribute("position"),u0=T0=>Math.sign(T0)*Math.pow(Math.abs(T0),j===8.25?.72:.51);for(let T0=0;T0<M0.count;T0++){const I0=M0.getX(T0),W0=M0.getY(T0),O0=M0.getZ(T0),mt=Math.sin(I0*7+W0*6+O0*5+j*F),Q0=j===8.25?1+.095*mt+.075*Math.cos(10*O0-5*I0+F)+.08*W0:1+.047*mt,[dt,U0]=i0(zt,j+u0(I0)*$*Q0,F+t0*W0+u0(O0)*s0*Q0*(.94+.1*W0));M0.setXYZ(T0,dt,P0+(u0(W0)*Q0+t0*O0*2)*(Q-Z)/2,U0)}N0.computeVertexNormals(),y.push(N0);const A0=new a0,_0=new a0;for(let T0=0;T0<r0*T;T0++){const I0=Math.floor(_()*M0.count/3)*3;A0.fromBufferAttribute(M0,I0).lerp(_0.fromBufferAttribute(M0,I0+1),_()),A0.lerp(_0.fromBufferAttribute(M0,I0+2),_()**2);const W0=Math.atan2(A0.x-f0,A0.z-D0)+I(_,-.85,.85),O0=Math.PI/2-(A0.y-P0)*1.8+I(_,-.7,.7),mt=ee.smoothstep((A0.y-P0)/(Q-Z),.11,.46),Q0=Ht(_,1).multiplyScalar(I(_,.55,1.22)+(A0.y-P0)*.45);j===8.25&&Q0.multiplyScalar(.57+.23*mt),Q0.multiply(new Gt(.71+1.85*mt,.77+1.21*mt,.78+.24*mt)),Wt(l,A0.x,A0.y,A0.z,O0,W0,_()*6.28,I(_,.055,T0%9===0?.19:.12),Q0)}};L(8.25,-1,.49,1.36,.41,.42,-.065,1450),L(8.25,1,.47,1.16,.42,.47,.087,1450),L(9.55,-.91,.34,1.22,.72,.31,-.02,1300),L(10.08,.92,.35,1.37,.73,.37,.02,1550),L(11.15,-.93,.35,1.36,.73,.3,.015,1300),L(11.55,.94,.35,1.48,.68,.36,-.03,1500);const C=gt(2202),[B,H]=i0(zt,9.66,-.94),N=Mt+1.99,[V,U]=i0(zt,9.636,-.93);E(V,Mt+.28,U,B,N,H,.055,.034);const J=new ti(1,1,1,9),c0=J.getAttribute("position");for(let j=0;j<c0.count;j++){const F=Math.floor(j/2)/9;c0.setXYZ(j,c0.getX(j)*.043*(1-F**3),.26*F-1.06*F*F,.45*(1-(1-F)**2))}J.computeVertexNormals();const g0=new Ao(J,e.fronds),p0=gt(2519);for(let j=0;j<86;j++){const F=j%5===0,Z=F?I(p0,-1.65,-1.16):I(p0,-.41,.18),Q=j*2.4,$=I(p0,-.42,.42),s0=F?I(p0,.39,.69):I(p0,.7,1.14),r0=-(zt.cx*Math.sin(Q)+zt.cz*Math.cos(Q))*(.45*Math.cos(Z)-.8*Math.sin(Z)),P0=(De.hw-.97)/Math.max(.01,r0);Wt(g0,B,N,H,Z,Q,$,Math.min(s0,P0),Ht(p0,2).multiplyScalar(I(p0,.32,1.02)))}for(let j=0;j<290;j++)C();for(const j of[-1,1]){const[F,Z]=i0(zt,j<0?11.15:11.55,j*.94),Q=Mt+2.44;E(F,Mt+.25,Z,F,Q,Z,.046,.025);for(let $=0;$<8;$++){const s0=$===0,t0=I(C,10,12.8),r0=j*I(C,.23,1),P0=I(C,3.24,3.61),[f0,D0]=s0?i0(zt,j<0?10.48:11.06,j<0?-.17:.09):i0(zt,t0,r0),X0=s0?j<0?3.5:3.38:P0;E(F,Q,Z,f0,X0,D0,.021,.006),D(f0,X0,D0,I(C,.24,.43),240,2,l,.12,{col:()=>hn(C),frac:.027,sc:p,size:.054},C)}}const q0=gt(2521);for(const j of[-1,1]){const[F,Z]=i0(zt,j<0?11.15:11.55,j*.94),[Q,$]=i0(zt,j<0?10.35:10.83,j*.17),s0=Mt+2.75;E(F,Mt+2.44,Z,Q,s0,$,.018,.009);for(let t0=0;t0<7;t0++){const r0=.22+.13*t0,P0=[F+(Q-F)*r0,s0-.31*(1-r0),Z+($-Z)*r0],f0=j<0?10.5:11,[D0,X0]=i0(zt,f0+I(q0,-.32,.32),j*(.64-.79*r0+I(q0,-.14,.14))),N0=I(q0,2.82,3.13);E(...P0,D0,N0,X0,.008,.002);for(let M0=0;M0<56*T;M0++){const u0=I(q0,.18,1);Wt(l,P0[0]+u0*(D0-P0[0]),P0[1]+u0*(N0-P0[1]),P0[2]+u0*(X0-P0[2]),I(q0,.3,2.95),M0*2.4,q0()*6.28,I(q0,.068,.145),Ht(q0,2).multiplyScalar(I(q0,.7,1.65)))}}}for(const j of[-1,1]){const F=$e.a0+(j<0?1.7:1.1),[Z,Q]=i0(zt,F,j*($e.path+.14)),$=Mt+.49;E(Z,Mt,Q,Z,$,Q,.032,.019);for(let s0=0;s0<5;s0++){const[t0,r0]=i0(zt,F+I(C,-.35,.35),j*I(C,.5,1.02)),P0=$+I(C,.08,j<0?.86:.49);E(Z,$,Q,t0,P0,r0,.014,.005),D(t0,P0,r0,I(C,.18,.32),118,2,l,.115,void 0,C)}}const F0=gt(3164),{from:V0,to:rt}=eo.lane,x0=Jt(rt,[rt[0]-V0[0],rt[1]-V0[1]]),nt=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],ht=[];for(const[j,[F,Z,Q,$]]of nt.entries()){const[s0,t0]=i0(x0,-F,Z),r0=Q+I(F0,-.04,.04);E(s0,0,t0,s0,r0,t0,.078,.055);const P0=j===1||j===3;if(P0){ht.push(new a0(s0,r0,t0));const f0=new M2(.055,7,-Math.PI/2);x.push(f0.rotateX(-Math.PI/2).translate(s0,r0,t0))}for(let f0=0;f0<19;f0++){const D0=(f0<6?.15:.66)+F0()*.61,X0=$*I(F0,.64,1.04),N0=Ht(F0,2);P0&&N0.multiplyScalar(f0<6?.71:.52),Wt(u,s0,r0,t0,-D0,2.4*f0+j,.19*Math.sin(3*j+f0),X0,N0)}}const E0=gt(28002967);for(const{x:j,y:F,z:Z}of ht){const Q=E0()*Math.PI*2;for(let $=0;$<24;$++){const s0=$/23,t0=1.07+1.43*s0+I(E0,-.18,.18),r0=Q+2.4*$+I(E0,-.24,.24),P0=I(E0,-.5,.5),f0=I(E0,.33,.435),D0=Ht(E0,2).multiplyScalar(I(E0,.37,.65));D0.r*=1+.37*s0,Wt(u,j,F,Z,-t0,r0,P0,f0,D0)}}for(const j of[-1,1])for(const F of[1.3,2.2,4.7,5.6,6.5,7.4]){const[Z,Q]=i0(Ve,F,j*.97);for(const $ of[-.23,0,.23])for(let s0=0;s0<32;s0++)Wt(h,Z+$*Ve.ax,.313,Q+$*Ve.az,-I(F0,.18,1.35),2.4*s0,0,I(F0,.25,.49),Ht(F0,2).multiplyScalar(s0%4?1:2.4))}const b0=Qc.trees[0],[ft,Y0]=b0.point,C0=Xo([l.mats,l.cols,y]);D(ft,1.65,Y0,.65,820,1,l,.08),C0(),q.push({x:ft,z:Y0,r:.14});const J0=(j=!1)=>Xo([...[l,f,d,p,v,u,r,h,w,g,z,S].flatMap(F=>[F.mats,F.cols]),...j?[]:[q,P],y,b,x,A,G,m.idx]),j0=Jt(We.origin,We.along),O=o.beds;let Y=!1,K=!1;for(let j=0;j<O.length;j++){const F=O[j];if(F.width<.3)continue;const[Z,Q]=kt(Be,F.x,F.z),$=Z>.7&&Z<2.2&&Q<0&&Q>-1.55,[s0,t0]=kt(zt,F.x,F.z),r0=F.lane==="elena-north"&&Math.abs(s0+2.86)<.12&&Math.abs(t0)<2.42,[P0,f0]=kt(j0,F.x,F.z),D0=F.lane==="cervantes"&&Math.abs(P0-.72)<.1&&Math.abs(f0+.6)<.1,X0=F.lane==="cervantes"&&Math.abs(P0+1.08)<.1&&Math.abs(f0+.6)<.1,N0=Math.abs(Q+1.643)<.04,M0=F.lane==="cervantes"&&Math.abs(Z-1.44)<.04&&(N0||Math.abs(Q+2.243)<.04),[u0,A0]=kt(Ot,F.x,F.z),_0=F.lane==="cervantes"&&u0>-6.71&&u0<-4.59&&Math.abs(A0-1.397)<.01;_0&&(Y=!0);const T0=F.lane==="cervantes"&&u0>-7.31&&u0<-3.98&&Math.abs(A0+1.403)<.01;T0&&(K=!0);const I0=_0||T0?Xo([y,l.mats,l.cols,d.mats,d.cols,v.mats,v.cols,h.mats,h.cols]):M0?Xo([y,l.mats,l.cols,v.mats,v.cols]):D0||X0?Xo([y,b,l.mats,l.cols,v.mats,v.cols]):r0?J0(!0):F.lane==="cervantes"&&($||uc(F.x,F.z))?J0():void 0,O0=F.lane==="cervantes"&&Math.abs(f0+.6)<.1&&P0>-1.8&&P0<-1.4?Xo([y,b,l.mats,l.cols,v.mats,v.cols]):void 0,mt=O[j-1];mt&&mt.lane===F.lane&&Math.hypot(mt.x-F.x,mt.z-F.z)<.9;const Q0=Math.floor(F.s/6.5)+(F.nx>0?100:0),dt=gt(Q0*7919+F.lane.length*31)(),U0=F.width;{const H0=Math.min(.42,U0*.55),ct=[new Gt(.85,.8,.72),new Gt(.75,.22,.42),new Gt(.45,.3,.75),new Gt(.9,.55,.08)][Math.floor(gt(Q0*31+7)()*4)];U0>.8&&j%3===1&&D(F.x,.45,F.z,Math.min(.5,U0*.4),180,0,l,.08),D(F.x,.18,F.z,H0,150,0,l,.07,{col:()=>ct.clone().multiplyScalar(I(c,.8,1.1)),frac:.16,sc:v,size:.026})}{const H0=F.lane==="garden"?Mt:0,ct=-F.nz,St=F.nx;if(j%2===0&&U0>.35){const Ft=new oa(1,12,6,0,Math.PI*2,0,Math.PI/2);Ft.scale(Math.min(.6,U0*.6),.2+.06*M(),.45),Ft.rotateY(Math.atan2(F.nx,F.nz)),Ft.translate(F.x,H0+.08,F.z),b.push(Ft);const Et=gt(j*977+Q0)();if(Et<.5){const Yt=Math.min(.62,U0*.5)*I(M,.85,1.15);if(D(F.x,H0+.14+Yt*.75,F.z,Yt,560,0,l,.095,M()<.35?{col:()=>new Gt(.9,.86,.8),frac:.06,sc:v,size:.02}:void 0,M),F.lane==="elena-north"&&F.nx<0&&Math.abs(F.s-29.25)<.1){const _t=gt(2461),Xt=new a0(0,1,0);for(let te=0;te<Math.round(560*Math.sqrt(T));te++){const Kt=I(_t,-.63,1),se=_t()*Math.PI*2,le=Math.sqrt(1-Kt*Kt),ve=new a0(le*Math.cos(se),Kt,le*Math.sin(se)),he=ve.clone().multiplyScalar(.94*Yt);he.multiplyScalar(.94+R(he,F.x));const be=new a0(F.x+he.x,H0+.14+Yt*.75+.85*he.y,F.z+he.z);for(let oo=0;oo<4;oo++){const Po=se+2.4*oo,rn=ve.clone().add(new a0(.71*Math.cos(Po),I(_t,-.28,.68),.71*Math.sin(Po))).normalize();Ns.setFromUnitVectors(Xt,rn).multiply(new Un().setFromAxisAngle(Xt,_t()*Math.PI)),as.setScalar(I(_t,.082,.132)),f.add(ss.compose(be,Ns,as),Ht(_t,1).multiplyScalar(I(_t,.72,1.62)))}}}}else if(Et<.72){const Yt=Et>.56,_t=Math.round(120*T);for(let Xt=0;Xt<_t;Xt++){const te=M()*Math.PI*2,Kt=Math.sqrt(M())*Math.min(.32,U0*.4),se=F.x+Math.cos(te)*Kt,le=F.z+Math.sin(te)*Kt,ve=I(M,.5,.9)*(1-Kt*.8),he=new Gt(I(M,.12,.2),I(M,.2,.28),I(M,.12,.18));Wt(S,se,H0+.1,le,I(M,-.35,.35)+(Kt>.2?.2:0),M()*6.3,I(M,-.3,.3),ve,he),Yt&&M()<.45&&Wt(v,se+I(M,-.03,.03),H0+.1+ve*.95,le+I(M,-.03,.03),M()*6,M()*6,M()*6,.022,new Gt(I(M,.32,.42),I(M,.2,.26),I(M,.62,.78)))}}else{for(let _t=0;_t<16;_t++){const Xt=_t/16*Math.PI*2+M()*.3,te=_t<5?I(M,.15,.4):I(M,.6,1.15),Kt=new Gt(I(M,.17,.22),I(M,.26,.32),I(M,.22,.27));Wt(h,F.x,H0+.16,F.z,-te,Xt,0,I(M,.75,1),Kt)}q.push({x:F.x,z:F.z,r:.3})}}const Dt=Math.round(I(M,2,6)*T);for(let Ft=0;Ft<Dt;Ft++){const Et=U0/2+.16+Math.pow(M(),2)*.4,Yt=I(M,-.35,.35),_t=F.x-F.nx*Et+ct*Yt,Xt=F.z-F.nz*Et+St*Yt;M()<.7?Wt(g,_t,H0+.004,Xt,-Math.PI/2+I(M,-.2,.2),M()*6.3,0,I(M,.025,.04),hn(M)):Wt(z,_t,H0+.006,Xt,-Math.PI/2+I(M,-.25,.25),M()*6.3,0,I(M,.05,.08),new Gt(I(M,.45,.6),I(M,.3,.4),I(M,.12,.18)))}}if(dt<.2){const H0=.75+.35*gt(Q0*13)(),ct=new en(.62,H0,Math.min(U0,.95)*.9);ct.lookAt(new a0(F.nx,0,F.nz)),ct.translate(F.x,H0/2,F.z),y.push(ct);const St=340;for(let Dt=0;Dt<St*T;Dt++){const Ft=c(),Et=I(c,-.3,.3),Yt=Math.min(U0,.95)*.45,_t=Ft<.35?I(c,-Yt,Yt):(Ft<.7?-1:1)*(Yt-.002),Xt=F.x-F.nz*Et+F.nx*_t,te=F.z+F.nx*Et+F.nz*_t,Kt=Ft<.35?H0-.002:I(c,.05,H0);Wt(f,Xt,Kt,te,I(c,-1.5,1.5),c()*6.3,I(c,-1,1),.065*I(c,.8,1.2),Ht(c,1))}}else if(dt<.62){if(j%2===0){const H0=Math.min(.55,U0*.55),ct=dt<.52;D(F.x,H0*.95,F.z,H0,160,0,l,.07,ct?{col:()=>new Gt(I(c,.3,.4),I(c,.45,.55),I(c,.75,.9)),frac:.22,sc:v,size:.018}:{col:()=>new Gt(.75,I(c,.02,.06),.04),frac:.08,sc:v,size:.025})}}else if(dt<.8){if(j%2===0){const H0=Math.round(16*T);for(let ct=0;ct<H0;ct++){const St=c()*Math.PI*2,Dt=I(c,.3,1.1);Wt(d,F.x+I(c,-.2,.2),I(c,.05,.3),F.z+I(c,-.2,.2),-Dt,St,0,I(c,.22,.38),Ht(c,0))}}}else if(dt<.88&&j%6===0&&U0>.6){for(let H0=0;H0<3;H0++){const ct=H0/3*Math.PI*2+c(),St=I(c,.38,.5);D(F.x+Math.cos(ct)*.22,St*.95+I(c,0,.25),F.z+Math.sin(ct)*.22,St,200,0,l,.075,{col:()=>new Gt(.9,.86,.78),frac:.05,sc:v,size:.02})}q.push({x:F.x,z:F.z,r:.35})}else D(F.x,.18,F.z,.3,90,0,l,.07);if(O0){O0();const H0=gt(25392463),ct=gt(24632539),St=(Kt,se,le)=>{const[ve,he]=i0(j0,Kt,se);return new a0(ve,le,he)},Dt=new en(2,2,2,12,9,6).toNonIndexed(),Ft=Dt.getAttribute("position"),Et=new a0,Yt=new a0;for(let Kt=0;Kt<Ft.count;Kt++){Et.fromBufferAttribute(Ft,Kt),Yt.copy(Et).clampScalar(-.73,.73),Et.sub(Yt).setLength(.27).add(Yt);const{x:se,y:le,z:ve}=Et,be=.356+(1.125-.071*se+.029*Math.sin(6*se+2*ve)+.015*Math.sin(13*se-4*ve)-.356)*(.5+.5*le),oo=ee.smoothstep(be,.51,.67),Po=-.872+.153*ve+oo*(.061*ve-.055+.013*Math.sin(8*se+5*le)),rn=St(-2.074+.49*se+.008*Math.sin(5*le+3*ve),Po,be);Ft.setXYZ(Kt,rn.x,rn.y,rn.z)}Dt.computeVertexNormals(),y.push(Dt);const _t=new ln,Xt=new a0,te=new a0;for(let Kt=0;Kt<Ft.count;Kt+=3){_t.setFromAttributeAndIndices(Ft,Kt,Kt+1,Kt+2).getNormal(Xt);const le=-(Xt.x*j0.cx+Xt.z*j0.cz)<-.65?530:2450,ve=Math.floor(_t.getArea()*le*Math.sqrt(T)+H0());for(let he=0;he<ve;he++){if(te.lerpVectors(_t.a,_t.b,H0()).lerp(_t.c,1-Math.sqrt(H0())),te.y<.54)continue;const be=Ht(H0,1).multiplyScalar(I(H0,.78,1.52)+.43*Xt.y);be.r*=1.45,be.b*=.78;const oo=I(H0,.038,.067)*ee.smoothstep(te.y,.53,.613);Wt(f,te.x,te.y,te.z,I(H0,.25,2.7),H0()*6.28,H0()*6.28,oo,be)}}for(const Kt of[-1.76,-1.974,-2.21,-2.406]){const se=St(Kt,-.473,.369),le=St(Kt-.03,-.527,.908);E(se.x,se.y,se.z,le.x,le.y,le.z,.014,.008);for(let ve=0;ve<5;ve++){const he=St(Kt+I(ct,-.114,.106),I(ct,-.639,-.412),I(ct,1.102,1.316));E(le.x,le.y,le.z,he.x,he.y,he.z,.006,.002);for(let be=0;be<40*T;be++)te.lerpVectors(le,he,Math.sqrt(ct())),Wt(l,te.x,te.y,te.z,I(ct,.18,2.4),be*2.4,ct()*6.28,I(ct,.045,.083),Ht(ct,2).multiplyScalar(I(ct,.73,1.37)));if(ve%2===0)for(let be=0;be<5;be++)te.lerpVectors(le,he,I(ct,.91,1)),Wt(v,te.x,te.y,te.z,ct()*3,be*2.4,ct()*6.28,I(ct,.016,.026),new Gt(.39,.51,.92))}}}if(I0==null||I0(),M0){const H0=gt(N0?22652539:25392265),ct=new Oo(1,3),St=ct.getAttribute("position"),Dt=se=>Math.sign(se)*Math.pow(Math.abs(se),.69);for(let se=0;se<St.count;se++){const le=Dt(St.getX(se)),ve=Dt(St.getY(se)),he=Dt(St.getZ(se)),be=.013*Math.sin(10*he+4*le)+.009*Math.cos(9*le-3*he),oo=(N0?.248-.094*he:.435-.047*he)+be,Po=N0?-.122+he*.198:he*.368,rn=N0?-.012:.096,[Oi,$i]=i0(Be,Z+le*((N0?.327:.389)+be),Q+Po);St.setXYZ(se,Oi,rn+(.5+.5*ve)*(oo-rn),$i)}ct.computeVertexNormals(),y.push(ct);const Ft=new ln,Et=new a0,Yt=new a0,_t=new a0,Xt=new a0,te=new a0,Kt=new Xe;for(let se=0;se<St.count;se+=3){Ft.setFromAttributeAndIndices(St,se,se+1,se+2).getNormal(Et);const le=-Et.x*Be.ax-Et.z*Be.az,ve=Math.floor(2350*Math.sqrt(T)*Ft.getArea()*Math.max(.12,le,.88*Et.y)+H0());for(let he=0;he<ve;he++){if(Yt.lerpVectors(Ft.a,Ft.b,H0()).lerp(Ft.c,1-Math.sqrt(H0())),Yt.y<(N0?.124:.185))continue;_t.set(0,1,0),Math.abs(Et.y)>.94&&_t.set(1,0,0),_t.cross(Et).normalize().applyAxisAngle(Et,H0()*6.28).addScaledVector(Et,I(H0,.31,1.03)).normalize(),Xt.crossVectors(_t,Et).normalize().applyAxisAngle(_t,I(H0,-.68,.68)),Kt.makeBasis(Xt,_t,te.crossVectors(Xt,_t));const be=Ht(H0,2).multiplyScalar(I(H0,1.05,1.93)+.55*Math.max(0,Et.y));be.r*=1.38,be.b*=.71;const[,oo]=kt(Be,Yt.x,Yt.z),Po=Math.min(I(H0,.048,.076),.82*(-1.53-oo));f.add(Kt.scale(te.set(1.18*Po,Po,Po)).setPosition(Yt),be)}}}}if(Y){const j=gt(24632539),F=new en(2,2,2,22,8,6).toNonIndexed(),Z=F.getAttribute("position"),Q=new a0,$=new a0;for(let f0=0;f0<Z.count;f0++){Q.fromBufferAttribute(Z,f0),$.copy(Q).clampScalar(-.73,.73),Q.sub($).setLength(.27).add($);const{x:D0,y:X0,z:N0}=Q,u0=.36+(1.22-.032*D0+.047*Math.sin(6*D0+1.8*N0)+.026*Math.sin(14*D0-3*N0)-.36)*(.5+.5*X0),A0=ee.smoothstep(u0,.515,.695),_0=1.172+.202*N0+A0*(.043*N0-.036+.018*Math.sin(9*D0+4*X0)),[T0,I0]=i0(Ot,-5.55+1.285*D0,_0);Z.setXYZ(f0,T0,u0,I0)}F.computeVertexNormals(),y.push(F);const s0=new ln,t0=new a0;for(let f0=0;f0<Z.count;f0+=3){s0.setFromAttributeAndIndices(Z,f0,f0+1,f0+2).getNormal(t0);const X0=-t0.x*Ot.cx-t0.z*Ot.cz<-.6?320:1900,N0=Math.floor(X0*s0.getArea()*Math.sqrt(T)+j());for(let M0=0;M0<N0;M0++){if(Q.lerpVectors(s0.a,s0.b,j()).lerp(s0.c,1-Math.sqrt(j())),Q.y<.528)continue;const u0=Ht(j,2).multiplyScalar(I(j,.63,1.31)+.26*t0.y);u0.b*=.76;const A0=I(j,.042,.074)*ee.smoothstep(Q.y,.52,.61);Wt(f,Q.x,Q.y,Q.z,I(j,.24,2.58),j()*6.28,j()*6.28,A0,u0)}}const r0=gt(28002463),P0=gt(24552463);for(const f0 of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[D0,X0]=i0(Ot,f0,1.56),[N0,M0]=i0(Ot,f0+.026,1.48);E(D0,.364,X0,N0,1.018,M0,.016,.009);for(let u0=0;u0<5;u0++){const[A0,_0]=i0(Ot,f0+I(r0,-.145,.114),I(r0,1.34,1.56)),T0=I(r0,1.23,1.446);E(N0,1.018,M0,A0,T0,_0,.006,.002);for(let I0=0;I0<Math.round(31*T);I0++){const W0=Math.sqrt(P0());Wt(l,N0+W0*(A0-N0),1.018+W0*(T0-1.018),M0+W0*(_0-M0),I(P0,.2,2.41),I0*2.4,P0()*6,I(P0,.041,.079),Ht(P0,2))}if(u0===1||u0===4)for(let I0=0;I0<4;I0++)Wt(v,A0,T0,_0,r0()*6,I0*2.4,r0()*6,I(r0,.014,.024),new Gt(.37,.49,.85))}}}if(K){const j=gt(24642265),F=gt(25392464),Z=new en(2,2,2,30,7,6).toNonIndexed(),Q=Z.getAttribute("position"),$=new a0,s0=new a0,t0=u0=>.438+.43*Math.exp(-(((u0+6.07)/.684)**2))+.391*Math.exp(-(((u0+4.61)/.505)**2))+.078*Math.sin(5*u0-1.58);for(let u0=0;u0<Q.count;u0++){$.fromBufferAttribute(Q,u0),s0.copy($).clampScalar(-.62,.62),$.sub(s0).setLength(.38).add(s0);const{x:A0,y:_0,z:T0}=$,I0=-5.635+1.96*A0,W0=t0(I0)+.041*Math.sin(8*I0+3*T0)+.019*Math.cos(13*I0-7*T0),O0=-.013+(.5+.5*_0)*(W0+.013),mt=-1.363+.294*T0+.048*Math.sin(4*I0+_0)+.023*Math.sin(10*I0+4*_0)-.04*_0*_0,[Q0,dt]=i0(Ot,I0,mt);Q.setXYZ(u0,Q0,O0,dt)}Z.computeVertexNormals(),y.push(Z);const r0=new ln,P0=new a0,f0=new a0,D0=new a0,X0=new a0,N0=new Xe;for(let u0=0;u0<Q.count;u0+=3){r0.setFromAttributeAndIndices(Q,u0,u0+1,u0+2).getNormal(P0);const A0=P0.x*Ot.cx+P0.z*Ot.cz,_0=1730*Math.max(.125,A0,.86*P0.y),T0=Math.floor(r0.getArea()*_0*Math.sqrt(T)+F());for(let I0=0;I0<T0;I0++){if($.lerpVectors(r0.a,r0.b,F()).lerp(r0.c,1-Math.sqrt(F())),$.y<.128)continue;f0.set(0,1,0),Math.abs(P0.y)>.94&&f0.set(1,0,0),f0.cross(P0).normalize().applyAxisAngle(P0,F()*6.28).addScaledVector(P0,I(F,.29,1.19)).normalize(),D0.crossVectors(f0,P0).normalize().applyAxisAngle(f0,I(F,-.68,.68)),N0.makeBasis(D0,f0,X0.crossVectors(D0,f0));const W0=I(F,.056,.092),O0=Ht(F,2).multiplyScalar(I(F,.85,1.57)+.43*P0.y);O0.b*=.81,f.add(N0.scale(X0.set(1.18*W0,W0,W0)).setPosition($),O0)}}const M0=gt(22652464);for(const u0 of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[A0,_0]=i0(Ot,u0,-1.402),[T0,I0]=i0(Ot,u0+.023,-1.264),W0=.67*t0(u0);E(A0,-.012,_0,T0,W0,I0,.014,.008);for(let O0=0;O0<5;O0++){const mt=u0+I(j,-.17,.16),[Q0,dt]=i0(Ot,mt,I(j,-1.325,-1.018)),U0=t0(mt)+I(j,.02,.168);E(T0,W0,I0,Q0,U0,dt,.006,.002);for(let H0=0;H0<Math.round(24*T);H0++){const ct=Math.sqrt(M0());Wt(l,T0+ct*(Q0-T0),W0+ct*(U0-W0),I0+ct*(dt-I0),I(M0,.18,2.24),H0*2.4,M0()*6,I(M0,.046,.085),Ht(M0,2).multiplyScalar(I(M0,.91,1.57)))}if(O0===1||O0===4)for(let H0=0;H0<5;H0++)Wt(v,Q0,U0,dt,j()*6,H0*2.4,j()*6,I(j,.014,.025),new Gt(.75,I(j,.059,.153),.034))}}}const e0=(j,F=k)=>{const Z=new Ks(j.map(([D0,X0,N0])=>{const[M0,u0]=i0(zt,D0,X0);return new a0(M0,N0,u0)})),Q=Z.getLength(),$=j.length*3,s0=10,t0=new T1(Z,$,1,s0),r0=t0.getAttribute("position"),P0=t0.getAttribute("normal"),f0=new a0;for(let D0=0;D0<=$;D0++){const X0=D0/$;Z.getPointAt(X0,f0);const N0=Z.getUtoTmapping(X0,X0*Q)*(j.length-1),M0=Math.min(j.length-2,Math.floor(N0)),u0=ee.lerp(j[M0][3],j[M0+1][3],N0-M0);for(let A0=0;A0<=s0;A0++){const _0=D0*(s0+1)+A0,T0=u0*(1+.075*Math.sin(6*Math.PI*A0/s0+3*X0));r0.setXYZ(_0,f0.x+T0*P0.getX(_0),f0.y+T0*P0.getY(_0),f0.z+T0*P0.getZ(_0))}}return F.push(t0),Z},m0=[],X=j=>e0(j.map(([F,Z,Q,$])=>{const[s0,t0]=kt(zt,ft+F,Y0+Z);return[s0,t0,Q,$]}),m0);X([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const d0=[],S0=(j,F,Z,Q)=>{const $=new Oo(1,1),s0=$.getAttribute("position");for(let t0=0;t0<s0.count;t0++){const r0=s0.getX(t0),P0=s0.getZ(t0),f0=s0.getY(t0),D0=Q*(1+.08*Math.sin(5*r0+3*P0+12*j)+.06*Math.cos(6*P0-4*f0));s0.setXYZ(t0,ft+j+r0*D0,Z+f0*D0*1.25,Y0+F+P0*D0)}d0.push($),y.push($)};S0(.013,.014,1.83,.175);const w0=gt(23422540);for(let j=0;j<7;j++){const F=j*2.4,Z=Math.sin(F),Q=Math.cos(F);j<3&&X([[0,.006,.228,.028],[Z*.075,Q*.075,.119,.026],[Z*.125,Q*.125,.067,.009]]);const $=I(w0,1.42,1.68);X([[.014,.01,1.01+j*.018,.033],[Z*.148,Q*.148,1.18+j*.024,.021],[Z*.32,Q*.32,$,.008]]),S0(Z*.302,Q*.302,$+.106,.127+.01*Math.cos(3*F))}const y0=new Oo(1,5).getAttribute("position");for(let j=0;j<y0.count;j++){const F=y0.getX(j),Z=y0.getY(j),Q=y0.getZ(j),$=.475+.024*Math.sin(10*F+4*Q)+.017*Math.cos(13*Q-7*Z)+.03*Z;y0.setXYZ(j,ft+F*$,1.71+Z*$*.91,Y0+Q*$)}const k0=new ln,$0=new a0,L0=new a0,st=Math.min(1,Math.sqrt(.5/T)),ot=new a0,B0=new a0;for(let j=0;j<Math.round(650*T);j++){const F=3*Math.floor(w0()*y0.count/3);ot.fromBufferAttribute(y0,F).lerp(B0.fromBufferAttribute(y0,F+1),w0()),ot.lerp(B0.fromBufferAttribute(y0,F+2),1-Math.sqrt(w0()));const Z=Math.atan2(ot.x-ft,ot.z-Y0),Q=Math.acos(ee.clamp((ot.y-1.71)/.48,-1,1)),$=ot.clone().add(new a0(ot.x-ft,ot.y-1.71,ot.z-Y0).normalize().multiplyScalar(I(w0,.044,.103)));let s0=1/0;for(const t0 of d0){const r0=t0.getAttribute("position");for(let P0=0;P0<r0.count;P0+=3){k0.setFromAttributeAndIndices(r0,P0,P0+1,P0+2).closestPointToPoint($,$0);const f0=$0.distanceToSquared($);f0<s0&&(s0=f0,L0.copy($0))}}$.sub(L0).clampLength(0,.142).add(L0),E(L0.x,L0.y,L0.z,$.x,$.y,$.z,.0035,.0016,m0);for(let t0=0;t0<4;t0++){B0.lerpVectors(L0,$,(t0+1)/4);const r0=Ht(w0,2).multiplyScalar(I(w0,.61,1.44));r0.r*=1.38,Wt(l,B0.x,B0.y,B0.z,Q*.4+I(w0,-1.02,1.02),Z+I(w0,-1.1,1.1),w0()*6.28,I(w0,.056,.091)*st,r0)}}const tt=gt(2538);for(let j=0;j<22;j++){const F=2.45-j*.228,[Z,Q]=i0(zt,-2.49+.01*F,F),$=I(tt,.275,.33);E(Z,0,Q,Z,$,Q,.022,.012,k),D(Z,$,Q,.166,91,1,f,.061,void 0,tt);const[s0,t0]=i0(zt,-3.18+.01*F,F);E(s0,0,t0,s0,.145,t0,.014,.007,k),D(s0,I(tt,.135,.235),t0,.17,48,1,l,.081,void 0,tt)}const wt=gt(22032),[xt,Bt]=i0(zt,-2.96,.36);for(let j=0;j<8;j++){const F=I(wt,-3.05,-2.82),Z=.045+j*.084,[Q,$]=i0(zt,F,Z),s0=I(wt,.68,.85)-.28*Math.abs(Z-.38);E(xt,0,Bt,Q,s0,$,.017,.006,k);for(let t0=0;t0<3;t0++){const r0=.33+t0*.23,[P0,f0]=i0(zt,F+I(wt,-.055,.078),Z+I(wt,-.045,.045)),D0=s0*r0+.105;E(xt+(Q-xt)*r0,s0*r0,Bt+($-Bt)*r0,P0,D0,f0,.006,.002,k),D(P0,D0,f0,I(wt,.112,.156),52,t0===2?2:1,l,.084,void 0,tt)}}{((Q,$,s0,t0,r0)=>{for(let P0=0;P0<r0*T;P0++){const f0=M()*$,X0=(M()<.5?-1:1)*(s0-.03-Math.pow(M(),3)*.4),N0=Q.ox+Q.ax*f0+Q.cx*X0,M0=Q.oz+Q.az*f0+Q.cz*X0;M()<.62?Wt(g,N0,t0+.006,M0,-Math.PI/2+I(M,-.45,.45),M()*6.3,I(M,-.3,.3),I(M,.04,.065),hn(M).multiplyScalar(I(M,.85,1.25))):Wt(z,N0,t0+.012,M0,-Math.PI/2+I(M,-.6,.6),M()*6.3,I(M,-.6,.6),I(M,.07,.11),new Gt(I(M,.42,.58),I(M,.28,.38),I(M,.1,.16)))}})(je,So,ge,Qt,64);const F=gt(60613);((Q,$,s0,t0,r0,P0)=>{for(let f0=0;f0<P0;f0++){const D0=I(F,$,s0),N0=(f0%2===0?-1:1)*(t0-I(F,.28,.8)),M0=Math.round(I(F,7,15));for(let u0=0;u0<M0;u0++){const A0=Math.pow(F(),.7)*I(F,.16,.32),_0=F()*Math.PI*2,T0=D0+Math.cos(_0)*A0*1.6,I0=Math.max(-t0+.22,Math.min(t0-.22,N0+Math.sin(_0)*A0)),W0=Q.ox+Q.ax*T0+Q.cx*I0,O0=Q.oz+Q.az*T0+Q.cz*I0;if(F()<.72)Wt(g,W0,r0+.006+u0*4e-4,O0,-Math.PI/2+I(F,-.3,.3),F()*6.3,I(F,-.25,.25),I(F,.075,.11),hn(F).multiplyScalar(I(F,1,1.3)));else{const Q0=F()<.5?new Gt(I(F,.5,.62),I(F,.33,.42),I(F,.1,.15)):new Gt(I(F,.32,.42),I(F,.2,.26),I(F,.08,.12));Wt(z,W0,r0+.02,O0,-Math.PI/2+I(F,-.7,.7),F()*6.3,I(F,-.9,.9),I(F,.11,.16),Q0)}}}})(je,1,So-.3,ge,Qt,3)}for(const j of o.climbers){const F=j.q[0]-j.p[0],Z=j.q[1]-j.p[1],Q=Math.hypot(F,Z);if(Q<1)continue;const $=F/Q,s0=Z/Q,[t0,r0]=Wo(...j.p),P0=t0>29&&t0<29.6&&r0<-1.7&&r0>-2.1,f0=t0>8&&t0<26.1&&Math.abs(r0)<2.3||P0||j.hidden||Wi(j.p,j.q)==="traced"?J0():void 0,[D0,X0]=kt(zt,...j.p),N0=Math.hypot(D0+3.384,X0-2.459)<.05&&Math.abs(Q-17.1)<.05&&Math.abs(j.top-1.95)<.01,[M0,u0]=kt(Be,...j.p),A0=Math.abs(M0-1.205)<.02&&Math.abs(u0+1.261)<.02,_0=Math.max(1,Math.floor(Q/3.2));for(let T0=0;T0<_0;T0++){if(c()>.8&&j.base===void 0)continue;const I0=(T0+.5)*(Q/_0)+(j.base===void 0?I(c,-.6,.6):0),W0=j.base===void 0?I(c,1.4,2.6):Q,O0=j.p[0]+$*(j.stemAt??I0)+j.n[0]*.12,mt=j.p[1]+s0*(j.stemAt??I0)+j.n[1]*.12;if(n(O0,mt,.05))continue;const Q0=N0&&T0===0?J0():void 0,dt=0;E(O0-j.n[0]*.06,dt,mt-j.n[1]*.06,O0-j.n[0]*.04,j.top*.7,mt-j.n[1]*.04,.045,.028);for(let H0=0;H0<2;H0++){const ct=I(c,-.5,.5);c(),E(O0-j.n[0]*.04,j.top*.45,mt-j.n[1]*.04,O0+$*ct-j.n[0]*.03,j.top-I(c,.3,.6),mt+s0*ct-j.n[1]*.03,.018,.01)}const U0=Math.round(W0*62*T);for(let H0=0;H0<U0;H0++){const ct=I(c,-.5,.5)*W0,St=Math.pow(c(),.7),Dt=j.top+.2-St*(j.base===void 0?Math.min(2.4,j.top*.85):j.top-j.base)*(.55+.45*Math.cos(ct*1.4));if(Dt<.25)continue;const Ft=.08+I(c,0,.3)*(1-St*.6)+(Dt>j.top-.25?I(c,-.35,.05):0),Et=I(c,.14,.26),Yt=c(),_t=Math.round(I(c,14,26)),Xt=hn(c);Yt<.25&&Xt.setRGB(I(c,.42,.55),I(c,.01,.03),I(c,.08,.14));for(let te=0;te<_t+14;te++){const Kt=I(c,-1,1)*Et,se=I(c,-1,.6)*Et,le=I(c,-.4,1)*Et,ve=j.p[0]+$*(I0+ct+Kt)+j.n[0]*(Ft+le),he=Dt+se,be=j.p[1]+s0*(I0+ct+Kt)+j.n[1]*(Ft+le);if(he<.15||n(ve,be,-.05)&&he<2)continue;const oo=A0&&kt(Be,ve,be)[0]<1.99?Xo([l.mats,l.cols,p.mats,p.cols]):void 0;if(te<_t){const Po=Xt.clone().multiplyScalar(I(c,.8,1.15));Wt(p,ve,he,be,c()*6,c()*6,c()*6,I(c,.045,.07),Po)}else Wt(l,ve,he,be,c()*6,c()*6,c()*6,I(c,.08,.12),Ht(c,1));oo==null||oo()}}for(const H0 of[1.2,2,2.8]){if(j.base!==void 0||H0>j.top-.15||H0<dt+.3)continue;const ct=j.p[0]+$*I0+j.n[0]*.035,St=j.p[1]+s0*I0+j.n[1]*.035;m.obox(ct,St,$,s0,W0+.4,.008,H0-.004,H0+.004)}Q0==null||Q0(),P.push({x:O0,z:mt,kind:"cicada"})}if(N0){const T0=gt(2203),I0=gt(22033),W0=(O0,mt,Q0=!1)=>{const dt=e0(O0.map(([U0,H0],ct)=>{const[St,Dt]=kt(zt,j.p[0]+$*U0+j.n[0]*.094,j.p[1]+s0*U0+j.n[1]*.094);return[St,Dt,H0,mt*.77**ct]}));for(let U0=1;U0<O0.length;U0++)if(!(O0[U0][1]<.9))for(let H0=0;H0<4;H0++){const ct=dt.getPoint((U0-1+(H0+.85)/4)/(O0.length-1)),St=(H0%2?-1:1)*I(I0,.065,.19),Dt=I(I0,.032,.125),Ft=ct.clone().add(new a0($*St+j.n[0]*Dt,I(I0,-.14,.09),s0*St+j.n[1]*Dt));E(ct.x,ct.y,ct.z,Ft.x,Ft.y,Ft.z,.004,.0015,k);for(let Et=0;Et<Math.round(17*T);Et++){const{x:Yt,y:_t,z:Xt}=ct.clone().lerp(Ft,T0());Q0&&Et%5===0&&Wt(p,Yt,_t,Xt,T0()*6,T0()*6,T0()*6,.063,hn(T0)),Wt(l,Yt,_t,Xt,I(T0,.2,2.9),T0()*6.28,T0()*6.28,I(T0,.082,.153),Ht(T0,1).multiplyScalar(I(T0,.4,.95)))}}};W0([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),W0([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),W0([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),W0([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),W0([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),W0([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),W0([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),W0([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),W0([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),W0([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),W0([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}f0==null||f0()}const Tt=(j,F,Z,Q,$)=>{if(n(j,F,.3))return;const s0=gt(Math.round(j*1009+F*1709)),t0=gt(Math.round(F*1777+j*379)),r0=new a0(j+I(s0,-.14,.14),Z*.49,F+I(s0,-.14,.14));E(j,0,F,r0.x,r0.y,r0.z,.16,.11);const P0=$?6:5;for(let f0=0;f0<=P0;f0++){const D0=f0*2*Math.PI/P0+I(s0,-.25,.25),X0=f0===P0?0:Q*I(s0,.36,.52),N0=new a0(j+Math.cos(D0)*X0,Z*(f0===P0?.87:I(s0,.65,.78)),F+Math.sin(D0)*X0);E(r0.x,r0.y,r0.z,N0.x,N0.y,N0.z,.084,.043);for(let M0=0;M0<6;M0++){const u0=D0+M0*2.4,A0=Q*I(s0,.11,.27),_0=N0.clone().add(new a0(A0*Math.cos(u0),Q*I(s0,-.025,.21),A0*Math.sin(u0)));E(N0.x,N0.y,N0.z,_0.x,_0.y,_0.z,.034,.012);const T0=Q*I(s0,.14,.21);W(_0.x,_0.y,_0.z,T0*.82,.84);for(let I0=0;I0<18;I0++){const W0=I0*2.4+u0,O0=(I0+.5)/9-1,mt=Math.sqrt(1-O0*O0),Q0=new a0(Math.cos(W0)*mt,O0*.84,Math.sin(W0)*mt).multiplyScalar(T0),dt=_0.clone().addScaledVector(Q0,.53),U0=_0.clone().add(Q0);E(_0.x,_0.y,_0.z,U0.x,U0.y,U0.z,.011,.004);for(let H0=0;H0<Math.ceil(6+6*T);H0++){const ct=U0.clone().lerp(dt,t0()*.42);Wt(l,ct.x,ct.y,ct.z,I(t0,.55,2.25),Math.PI/2-W0+I(t0,-1.35,1.35),I(t0,-.75,.75),I(t0,.1,.18),Ht(t0,M0%3===0?2:0))}}}}q.push({x:j,z:F,r:.3}),P.push({x:j,z:F,kind:"cicada"})},K0=(j,F,Z,Q,$)=>{const s0=gt(Math.round(j*1009+F*1709)),t0=gt(Math.round(F*1777+j*379)),r0=(M0,u0,A0,_0)=>E(M0.x,M0.y,M0.z,u0.x,u0.y,u0.z,A0,_0,k),P0=new a0(j,0,F),f0=new a0(j+$[0],Z*.4,F+$[1]),D0=P0.clone().lerp(f0,.5).add(new a0(-$[0]*.12,0,-$[1]*.12));r0(P0,D0,.17,.145),r0(D0,f0,.145,.125);const X0=(M0,u0,A0,_0,T0)=>{const I0=Ht(t0,T0?0:2).multiplyScalar(1.4);Wt(i,M0.x,M0.y,M0.z,A0,u0,I(t0,-.45,.45),_0*I(t0,.85,1.25),I0)},N0=7;for(let M0=0;M0<N0;M0++){const u0=M0===N0-1,A0=M0*2*Math.PI/(N0-1)+I(s0,-.25,.25),_0=(W0,O0,mt=A0)=>new a0(f0.x+Math.cos(mt)*W0*Q,O0*Z,f0.z+Math.sin(mt)*W0*Q),T0=_0(u0?.05:.2,I(s0,.56,.61)),I0=_0(u0?.1:I(s0,.42,.5),I(s0,.72,.8));r0(f0,T0,.082,.056),r0(T0,I0,.056,.032);for(let W0=0;W0<7;W0++){const O0=A0+(u0?W0*.9:(W0-3)*.23)+I(s0,-.1,.1),mt=u0?I(s0,.12,.4):W0%2?I(s0,.52,.72):I(s0,.74,.93),Q0=_0(mt,.97-.4*mt*mt+I(s0,-.07,.06),O0),dt=T0.clone().lerp(I0,I(s0,.45,1)),U0=dt.clone().lerp(Q0,.55).add(new a0(0,.05*Z,0));r0(dt,U0,.024,.015),r0(U0,Q0,.015,.006);const H0=Math.ceil(10+8*T);for(let ct=0;ct<H0;ct++){const St=Math.sqrt((ct+.5)/H0),Dt=St<.5?dt.clone().lerp(U0,St*2):U0.clone().lerp(Q0,St*2-1);X0(Dt,-Math.PI/2-O0+I(t0,-1.5,1.5)*(1.25-.6*St),I(t0,-.55,.3)-.4*St,1.55,ct%3===0)}}}q.push({x:j,z:F,r:.3}),P.push({x:j,z:F,kind:"cicada"})},at=(j,F,Z)=>{const Q=j+I(c,-.4,.4),$=F+I(c,-.4,.4);E(j,0,F,Q,Z,$,.26,.2,A),E(Q,Z-.6,$,Q,Z+.15,$,.3,.34,A);const s0=26;for(let t0=0;t0<s0;t0++){const r0=t0%3===0,P0=r0?I(c,.35,.75):I(c,-.45,.1),f0=t0*2.399+c()*.25;Wt(r,Q,Z+(r0?.12:0),$,P0,f0,I(c,-.15,.15),(r0?.75:1)*I(c,.9,1.15),Ht(c,2))}q.push({x:j,z:F,r:.35})},ut=(j,F,Z)=>{E(j,0,F,j,Z*.3,F,.12,.1);const Q=new Eo(.06,.5,Z-.7,10,6),$=Q.getAttribute("position");for(let t0=0;t0<$.count;t0++){const r0=$.getY(t0)/(Z-.7)+.5,P0=Math.sin(Math.min(1,(1-r0)*1.25)*Math.PI*.5)*.5+.04,f0=Math.atan2($.getZ(t0),$.getX(t0)),D0=P0*(.9+.15*Math.sin(f0*5+r0*9));$.setXYZ(t0,Math.cos(f0)*D0,$.getY(t0),Math.sin(f0)*D0)}Q.computeVertexNormals(),Q.translate(j,.7+(Z-.7)/2,F),y.push(Q);const s0=Math.round(1700*T);for(let t0=0;t0<s0;t0++){const r0=c(),P0=.6+r0*(Z-.6),f0=.55*Math.sin(Math.min(1,(1-r0)*1.25)*Math.PI*.5)*(.85+.25*c())+.05,D0=c()*Math.PI*2;Wt(f,j+Math.cos(D0)*f0,P0,F+Math.sin(D0)*f0,I(c,-1.2,0),D0+Math.PI/2,I(c,-.5,.5),I(c,.13,.18),Ht(c,1))}},[lt,pt]=i0(zt,-2.93,-.24);if(!n(lt,pt,.3)){const j=gt(22031);e0([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),e0([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const F=gt(22034);for(const Z of[-1,1]){const Q=Z<0?-.88:.36,$=Z<0?2.24:2.56;for(let s0=0;s0<5;s0++){const t0=I(j,-3.05,-2.42),r0=Z*(.32+s0*.29),P0=I(j,2.71,3.16),f0=e0([[-2.86,Q,$,.033],[(t0-2.86)/2,Q*.45+r0*.55,$+(P0-$)*.37,.021],[t0,r0,P0,.008]]),[D0,X0]=i0(zt,t0,r0);D(D0,P0,X0,I(j,.26,.41),162,1,l,.155,void 0,F);const N0=f0.getPoint(.64),[M0,u0]=i0(zt,t0+.115,r0+Z*.09),A0=Math.max(2.45,P0-.28);E(N0.x,N0.y,N0.z,M0,A0,u0,.014,.003,k),D(M0,A0,u0,I(j,.124,.195),59,1,l,.14,void 0,F)}}}Tt(-149.3,37,4.6,2.6,!0),Tt(-147.2,42.8,4.2,2.4,!0),Tt(-168.46,11.7,6,3.4,!1),Tt(-163,15.9,5.2,3,!1),Tt(-175.35,7,4.4,3,!0),Tt(-158.37,62.56,4,2.2,!0),Tt(-139,47,5,3,!1),Tt(-166.5,79.7,4.2,2.4,!0);const It=J0();at(-188.4,75.6,9),It();for(const[j,F,Z]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])at(j,F,Z);for(const[j,F,Z]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])ut(j,F,Z);const Rt=(j,F,Z)=>{for(let $=0;$<34;$++){const s0=$/34,t0=.15+s0*1.15,r0=new Gt(I(c,.1,.14),I(c,.2,.25),I(c,.15,.19));Wt(h,j,.04,F,-t0,$*2.399+c()*.2,0,Z*(1.05-s0*.45)*I(c,.9,1.1),r0)}q.push({x:j,z:F,r:.35*Z+.2})},n0=(j,F,Z=1)=>{for(let Q=0;Q<12;Q++){const $=c()*6.3,s0=I(c,.1,.6);E(j,0,F,j+Math.sin($)*Math.sin(s0)*.5*Z,Math.cos(s0)*.5*Z,F+Math.cos($)*Math.sin(s0)*.5*Z,.012*Z,.01*Z),Wt(h,j+Math.sin($)*Math.sin(s0)*.5*Z,Math.cos(s0)*.5*Z,F+Math.cos($)*Math.sin(s0)*.5*Z,-s0-.2,$,I(c,-.3,.3),I(c,.5,.75)*Z,Ht(c,0))}for(let Q=0;Q<4;Q++){const $=j+I(c,-.25,.25),s0=I(c,.85,1.1)*Z,t0=F+I(c,-.25,.25);E(j,0,F,$,s0,t0,.009*Z,.005*Z),Wt(v,$,s0,t0,0,c()*6,1.4,.06,new Gt(.8,.28,.03))}q.push({x:j,z:F,r:.4})};at(-169.9,11.6,5.4),at(-169.7,28.4,4.3),n0(-178.87,26.5,2.4),n0(-178.15,26.19,2.1),n0(-172.2,28.4),Rt(-178,28.1,.75),Rt(-183.1,12.5,.9),Rt(-169.4,12.2,.7);const z0=(j,F,Z,Q,$,s0,t0=0,r0=0)=>{const P0=Math.hypot(Z-j,Q-F),f0=(Z-j)/P0,D0=(Q-F)/P0,X0=new en(P0-t0,$-.08,s0-.1);if(r0>0){const M0=X0.getAttribute("position");for(let u0=0;u0<M0.count;u0++)M0.getX(u0)<0&&M0.setX(u0,M0.getX(u0)+r0)}X0.rotateY(-Math.atan2(D0,f0)),X0.translate((j+Z-t0*f0)/2,($-.08)/2,(F+Q-t0*D0)/2),y.push(X0);const N0=Math.round(P0*s0*260*T);for(let M0=0;M0<N0;M0++){const u0=I(c,0,P0-t0),A0=c();let _0=I(c,-.5,.5)*s0,T0=I(c,.05,$);A0<.4?T0=$+I(c,-.04,.02):_0=(A0<.7?-.5:.5)*s0+I(c,-.03,.03);const I0=u0<r0?Xo([f.mats,f.cols]):void 0;Wt(f,j+f0*u0-D0*_0,T0,F+D0*u0+f0*_0,I(c,-1.5,1.5),c()*6.3,I(c,-1,1),.07*I(c,.8,1.2),Ht(c,1)),I0==null||I0()}for(let M0=.3;M0<P0-t0;M0+=.6)q.push({x:j+f0*M0,z:F+D0*M0,r:s0*.5+.05})};for(const[j,F,Z]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const Q=j<=.2?J0(!0):void 0,$=j===3.1?4.75-j:0;z0(...i0(Ot,j,1.23),...i0(Ot,F,1.23),Z,.59,0,$);for(let s0=j+.28;s0<F;s0+=.47){const[t0,r0]=i0(Ot,s0,1.11),P0=s0<j+$?J0(!0):void 0;D(t0,Z-.1,r0,.24,95,0,l,.072,{col:()=>new Gt(.36,.45,.84),frac:.24,sc:v,size:.043}),P0==null||P0()}Q==null||Q()}{const j=gt(22862540),F=new en(2,2,2,27,9,6).toNonIndexed(),Z=F.getAttribute("position");for(let O0=0;O0<Z.count;O0++){const mt=Z.getX(O0),Q0=Z.getY(O0),dt=Z.getZ(O0),U0=ee.smoothstep(Q0,.35,1),H0=1-ee.smoothstep(mt,-1,-.74),ct=1.63+1.49*mt+H0*(.093*dt*dt+.06*U0),St=ee.smoothstep(ct,2.02,3.1),Dt=1.29-.15*H0+.044*Math.sin(ct*5+dt)+.024*Math.cos(13*ct-dt)-.047*dt*dt,Ft=ee.lerp(Dt,1.46,St),Et=Q0===-1?-.01:.24+(Ft-.24)*(.5+.5*Q0),Yt=ee.clamp(.235+.2*ct,.425,.835),_t=1-ee.smoothstep(Et-Yt,.03,.35),Xt=1.284+dt*(.235-.042*U0-.046*H0)+.013*Math.sin(9*ct+Q0),te=ee.lerp(Xt,1.23+.245*dt,St),Kt=ee.lerp(te,.984+.009*Math.sin(13*ct),_t*Math.max(0,-dt)),[se,le]=i0(Ot,ct,Kt);Z.setXYZ(O0,se,Et,le)}F.computeVertexNormals(),y.push(F);const Q=new a0,$=new a0,s0=new a0,t0=new a0,r0=new a0,P0=new a0,f0=new a0,D0=new Xe,X0=new a0,N0=new a0,M0=gt(25402286),u0=gt(22862541),A0=new ln(Q,$,s0);for(let O0=0;O0<Z.count;O0+=3){Q.fromBufferAttribute(Z,O0),$.fromBufferAttribute(Z,O0+1),s0.fromBufferAttribute(Z,O0+2),A0.getNormal(t0);const mt=-t0.x*Ot.cx-t0.z*Ot.cz,Q0=-t0.x*Ot.ax-t0.z*Ot.az,dt=Math.max(.08,mt,Q0*1.52,t0.y*.55),U0=Math.floor(685*Math.sqrt(T)*A0.getArea()*dt+j());for(let H0=0;H0<U0;H0++){f0.lerpVectors(Q,$,j()).lerp(s0,1-Math.sqrt(j()));const[ct,St]=kt(Ot,f0.x,f0.z);if(f0.y<Math.min(.87,Math.max(.45,.26+.2*ct)))continue;P0.set(0,1,0),Math.abs(t0.y)>.94&&P0.set(1,0,0),P0.cross(t0).normalize().applyAxisAngle(t0,M0()*Math.PI);const Dt=ee.smoothstep(f0.y,.58,1.37),Ft=ee.smoothstep(ct,2.16,3.1),Et=ee.smoothstep(ct,.31,2.95)*(.36+.64*Dt),Yt=Ht(M0,M0()<.26+.55*Et?2:1).multiplyScalar((I(M0,.86,1.51)+.28*Dt)*(1+.19*Et));Yt.r*=1+.28*Dt+.21*Et,Yt.b*=1-.14*Dt-.17*Et;for(const _t of[-1,1]){r0.copy(P0).multiplyScalar(_t).addScaledVector(t0,I(M0,.27,.83)),r0.y+=I(M0,-.21,.16)+.25*Dt,r0.normalize(),X0.crossVectors(r0,t0).normalize().applyAxisAngle(r0,I(M0,-.62,.62)),D0.makeBasis(X0,r0,N0.crossVectors(X0,r0));const Xt=.89*(St-.921);D0.scale(N0.setScalar(Math.min(Xt,I(M0,.049-.01*Ft,.09-.025*Ft)))).setPosition(f0),f.add(D0,Yt.clone().multiplyScalar(I(M0,.79,1.18)))}if(f0.y>1.01&&St<1.26&&u0()<.031){const _t=new Gt(.35,.48,.91).multiplyScalar(I(u0,.81,1.13));for(let Xt=0;Xt<4;Xt++)Wt(v,f0.x,f0.y,f0.z,u0()*6,Xt*2.4,u0()*6,I(u0,.024,.043),_t)}}}const _0=new en(2,2,2,20,9,5).toNonIndexed(),T0=_0.getAttribute("position");for(let O0=0;O0<T0.count;O0++){const mt=T0.getX(O0),Q0=T0.getY(O0),dt=T0.getZ(O0),U0=4.033+.941*mt,H0=ee.smoothstep(U0,3.1,3.44),ct=ee.smoothstep(U0,3.77,4.38),St=ct*Math.sin(Math.PI*ee.clamp((U0-3.77)/1.31,0,1)),Dt=dt*dt*ee.smoothstep(Q0,.48,1),Et=.588+(1.46+H0*(.029+.019*Math.sin(U0*9+dt)-.043*Dt)+St*(.21-.109*Dt+.016*Math.cos(21*U0))-.588)*(.5+.5*Q0),Yt=ee.smoothstep(Et,.845,1.22),Xt=1.23+(.245+H0*(.009*Math.sin(U0*11+Q0)-.046*Dt)+St*(.02-.08*Q0*Q0))*dt+H0*(.042-.018*ct)*(1-Yt),[te,Kt]=i0(Ot,U0,Xt);T0.setXYZ(O0,te,Et,Kt)}_0.computeVertexNormals(),y.push(_0);const I0=gt(22862544),W0=gt(22862555);for(let O0=0;O0<T0.count;O0+=3){A0.setFromAttributeAndIndices(T0,O0,O0+1,O0+2),A0.getNormal(t0);const mt=-t0.x*Ot.cx-t0.z*Ot.cz,Q0=Math.max(0,mt,t0.y*.36),dt=Math.floor(1990*Math.sqrt(T)*A0.getArea()*Q0+I0());for(let U0=0;U0<dt;U0++){f0.lerpVectors(Q,$,I0()).lerp(s0,1-Math.sqrt(I0()));const[H0,ct]=kt(Ot,f0.x,f0.z);if(f0.y<.865)continue;const St=ee.smoothstep(H0,3.82,4.49),Dt=I(I0,.042,.067)+St*I(I0,.009,.032),Ft=Math.min(Dt,.88*(5.02-H0),.88*(ct-.922));if(Ft<.029)continue;P0.set(0,1,0),Math.abs(t0.y)>.94&&P0.set(1,0,0),P0.cross(t0).normalize().applyAxisAngle(t0,I0()*6.28),r0.copy(P0).addScaledVector(t0,I(I0,.36,1.12)),r0.y+=I(I0,-.17,.56),r0.normalize(),X0.crossVectors(r0,t0).normalize().applyAxisAngle(r0,I(I0,-.58,.58)),D0.makeBasis(X0,r0,N0.crossVectors(X0,r0)),D0.scale(N0.setScalar(Ft)).setPosition(f0);const Et=ee.smoothstep(f0.y,.86,1.45),Yt=ee.smoothstep(H0+.055*Math.sin(18*f0.y),4.13,4.97),_t=Ht(I0,I0()<.81-.19*St?2:0);_t.r*=1.31+.19*Et-.09*St,_t.b*=.78-.09*Et+.12*St,_t.multiplyScalar((I(I0,.94,1.82)+Et*.42)*(.8+.2*Et)*(1-.35*Yt)),f.add(D0,_t),mt>.55&&W0()<St*(.13+.32*Yt)*Et&&(r0.applyAxisAngle(t0,I(W0,1.45,3.17)),X0.crossVectors(r0,t0).normalize(),D0.makeBasis(X0,r0,N0.crossVectors(X0,r0)),D0.scale(N0.setScalar(Ft*I(W0,.72,.98))).setPosition(f0),f.add(D0,_t.multiplyScalar(I(W0,1.15,1.45))))}}}for(const j of[-1,1]){const F=i0(Ve,-.3,j*1.6),Z=i0(Ve,-3.7,j*1.6);z0(...F,...Z,j>0?1.1:.74,.68)}z0(Zt.x0+.6,Zt.z1-.55,Zt.x1-2.2,Zt.z1-.55,.85,.7),z0(Zt.x0+.5,Zt.z0+.8,Zt.x0+.5,Zt.z1-2.6,.95,.7),z0(Zt.x0+1.2,Zt.z0+.5,Zt.x1-3,Zt.z0+.5,.8,.6);{const j=Math.round(9e3*T);for(let F=0;F<j;F++){const Z=I(c,Zt.x0+.9,Zt.x1-.3),Q=I(c,Zt.z0+.9,Zt.z1-1);if(wc(Z,Q))continue;const $=new Gt(I(c,.05,.1),I(c,.12,.2),I(c,.025,.045));Wt(w,Z,0,Q,I(c,-.35,.35),c()*6.3,I(c,-.3,.3),I(c,.06,.11),$)}}for(const j of Qc.trees.slice(1)){const[F,Z]=j.point;E(F,0,Z,F,j.trunk+.54,Z,.065,.04),D(F,j.trunk+j.crownHeight/2,Z,j.crown/2,960,1,l,.076),q.push({x:F,z:Z,r:.15})}for(const j of Fn.cypresses)ut(j.at[0],j.at[1],j.height);for(const j of gs.planters){const F=j.id===Fn.lamp.bed?J0(!0):void 0,Z=(j.o[0]+j.o[1])/2;z0(...i0(Be,j.s[0],Z),...i0(Be,j.s[1],Z),j.planting.height,.34);for(let Q=j.s[0]+.2;Q<j.s[1];Q+=.37){const[$,s0]=i0(Be,Q,Z),t0=j.id==="elena-south-east-bed-mouth"&&Q<1.8,r0=I(F0,1.14,1.38);D($,t0?r0-.075:r0,s0,t0?.159:.245,126,0,l,.068,{col:()=>new Gt(.85,.15,.025),frac:.12,sc:v,size:.044})}F==null||F()}{const j=gt(23302358),F=gt(23302367),Z=new en(2,2,2,32,10,4).toNonIndexed(),Q=Z.getAttribute("position");for(let U0=0;U0<Q.count;U0++){const H0=Q.getX(U0),ct=Q.getY(U0),St=Q.getZ(U0),Dt=1-ee.smoothstep(H0,-1,-.72),Ft=ee.smoothstep(ct,.38,1),Et=3.51+1.64*H0+Dt*.07*St*St-.035*(1-Dt)*Ft,_t=.097+(1.28-.94*Dt+.042*Math.cos(6*Et+St)+.026*Math.sin(15*Et)-.042*St*St-.097)*(.5+.5*ct),Xt=ee.smoothstep(_t,.16,.39),te=.012*Math.sin(11*Et+5*ct),Kt=-1.125+.072*St+Xt*(.041-.014*Ft+te+St*(.047-.021*Ft-.021*Dt)),[se,le]=i0(Be,Et,Kt);Q.setXYZ(U0,se,_t,le)}Z.computeVertexNormals(),y.push(Z);const $=new ln,s0=new a0,t0=new a0;for(let U0=0;U0<Q.count;U0+=3){$.setFromAttributeAndIndices(Q,U0,U0+1,U0+2),$.getNormal(s0);const H0=s0.x*Be.cx+s0.z*Be.cz,ct=Math.max(H0,Math.abs(s0.x*Be.ax+s0.z*Be.az),s0.y,0),St=Math.floor($.getArea()*ct*2130*Math.sqrt(T)+j());for(let Dt=0;Dt<St;Dt++){t0.lerpVectors($.a,$.b,j()).lerp($.c,1-Math.sqrt(j()));const[,Ft]=kt(Be,t0.x,t0.z),Et=Math.min(I(j,.052,.085),.87*(Ft+1.222),.87*(t0.y-.153));if(Et<.036)continue;const Yt=Ht(j,j()<.24?2:0).multiplyScalar(I(j,.86,1.53)+.32*t0.y);if(Wt(f,t0.x,t0.y,t0.z,I(j,.34,2.57),j()*6.28,j()*6.28,Et,Yt),t0.y>1.13&&H0>.2&&F()<.012)for(let _t=0;_t<4;_t++)Wt(v,t0.x,t0.y,t0.z,F()*6,_t*2.4,F()*6,.036,new Gt(.87,.081,.018))}}const r0=gt(23302196),P0=Fn.lamp,f0=h.geo.getAttribute("position");for(const[U0,H0,ct]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let St=0;St<46;St++){const[Dt,Ft]=i0(Be,U0+I(r0,-.036,.036),H0+I(r0,-.018,.018)),Et=I(r0,.54,1.18)*ct;Bs.set(-I(r0,.16,1.08),2.4*St,I(r0,-.3,.3),"YXZ"),ss.compose(P1.set(Dt,.104,Ft),Ns.setFromEuler(Bs),as.setScalar(Et));let Yt=!0;for(let _t=0;_t<f0.count;_t++){t0.fromBufferAttribute(f0,_t).applyMatrix4(ss);const[Xt,te]=kt(Be,t0.x,t0.z),Kt=.094*Et*Math.abs(f0.getY(_t));if(te-Kt<-1.239||te+Kt>-.856||Math.hypot(Xt-P0.s,te-P0.o)<.096+Kt||t0.y-Kt<.168&&(Xt-Kt<.982||te-Kt<-1.218||te+Kt>-1.032)){Yt=!1;break}}Yt&&h.add(ss,Ht(r0,2).multiplyScalar(I(r0,.71,1.85)))}const D0=gt(2265067);for(let U0=0;U0<24;U0++){const[H0,ct]=i0(Be,1.143+I(D0,-.012,.012),-1.541+I(D0,-.012,.012)),St=I(D0,.19,1.03);Wt(h,H0,-.001,ct,-St,.55+I(D0,-.23,.305),I(D0,-.09,.09),I(D0,.073,.114)+.033*St,Ht(D0,2).multiplyScalar(I(D0,.82,1.68)))}const X0=(U0,H0,ct)=>{const[St,Dt]=i0(Be,U0,H0);return new a0(St,ct,Dt)},N0=gt(22872330),M0=new a0,u0=(U0,H0,ct,St)=>E(U0.x,U0.y,U0.z,H0.x,H0.y,H0.z,ct,St),A0=[1.848,-1.073,1.288];let _0=X0(1.88,-1.146,.096);for(const[U0,H0,ct,St]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...A0,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Dt=X0(U0,H0,ct);u0(_0,Dt,.015,.011),_0=Dt;for(let Ft=0;Ft<4;Ft++){const Et=U0-St*(1-.45*Ft),Yt=Ft===0?-.963:I(N0,-1.09,-.976),_t=X0(Et,Yt,ct+I(N0,-.075,.156));u0(Dt,_t,.007,.003);for(let Xt=0;Xt<Math.round(48*T);Xt++)M0.lerpVectors(Dt,_t,N0()),Wt(l,M0.x,M0.y,M0.z,N0()*3,2.4*Xt,N0()*6,I(N0,.038,.081),Ht(N0).multiplyScalar(I(N0,.92,1.64)));if(Ft===0&&(ct<.4||ct>1.2))for(let Xt=0;Xt<9;Xt++)M0.lerpVectors(Dt,_t,I(N0,.7,1)),Wt(v,M0.x,M0.y,M0.z,2.4*Xt,N0()*6,N0()*6,I(N0,.023,.043),new Gt(.92,I(N0,.035,.14),.012))}}const T0=gt(22872358),I0=(U0,H0,ct,St=1)=>{const Dt=new a0,Ft=new a0,Et=new a0,Yt=new a0,_t=new a0,Xt=new Xe;let te=T0()*Math.PI;for(const[Kt,se,le]of H0){const ve=X0(Kt,se,le);u0(U0,ve,ct,.76*ct),ct*=.76,Dt.subVectors(ve,U0).normalize();const he=.011/(T*U0.distanceTo(ve));for(let be=he*T0();be<1;be+=he*I(T0,.49,1.69)){M0.lerpVectors(U0,ve,be),te+=I(T0,.88,2.18),Ft.set(0,1,0),Math.abs(Dt.y)>.93&&Ft.set(1,0,0),Ft.cross(Dt).normalize().applyAxisAngle(Dt,te);const oo=St*I(T0,.039,.067)*(.83+Math.min(.25,55*ct));for(const Po of[-1,1]){Et.copy(Ft).multiplyScalar(Po).applyAxisAngle(Dt,I(T0,-.35,.35)),Et.addScaledVector(Dt,I(T0,.16,.85)),Et.y+=I(T0,-.24,.42),Et.normalize(),Yt.crossVectors(Et,Dt).normalize().applyAxisAngle(Et,I(T0,-.89,.89)),Xt.makeBasis(Yt,Et,_t.crossVectors(Yt,Et)),Xt.scale(_t.setScalar(oo*I(T0,.72,1.07))).setPosition(M0);const rn=Ht(T0,T0()<.3?2:0).multiplyScalar(I(T0,.79,1.53));l.add(Xt,rn)}}U0=ve}return U0},W0=I0(X0(...A0),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),O0=I0(W0,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),mt=I0(W0,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);I0(O0,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),I0(O0,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const Q0=I0(X0(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),dt=I0(Q0,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);I0(Q0,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),I0(Q0,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),I0(dt,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),I0(dt,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),I0(dt,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),I0(mt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),I0(mt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const j of Ma){const[F,Z,Q,$]=j;for(let s0=0;s0<3800*T;s0++){const t0=c(),r0=c(),P0=A0=>(1-r0)*(F[A0]+(Z[A0]-F[A0])*t0)+r0*($[A0]+(Q[A0]-$[A0])*t0),f0=P0(0),D0=P0(1),X0=I(c,-.38,.38),N0=c()*6.28,M0=I(c,.035,.076),u0=Ht(c,2);Math.hypot(f0+154.68,D0-61.42)<.445||Wt(w,f0,.098,D0,X0,N0,0,M0,u0)}}{const j=gt(23422539);for(let F=0;F<3;F++){const Z=F*2.4;for(let Q=0;Q<5;Q++){const $=Z+I(j,-.35,.39),s0=.094+.016*Q+I(j,-.007,.007),t0=new Oo(1,0);t0.scale(I(j,.013,.027),I(j,.007,.014),I(j,.021,.043)),t0.rotateY($+I(j,-.82,.82)),t0.translate(ft+s0*Math.sin($),.095,Y0+s0*Math.cos($)),b.push(t0)}}for(let F=0;F<37;F++){const Z=j()*Math.PI*2,Q=I(j,.137,.257),$=ft+Q*Math.sin(Z),s0=Y0+Q*Math.cos(Z),t0=j()<.39,r0=Math.floor(I(j,3,8));for(let P0=0;P0<r0;P0++){const f0=t0?new Gt(.29,.19,.058):Ht(j,2),D0=I(j,.022,.047);Bs.set(I(j,.43,1.26),Z+P0*2.4,I(j,-.21,.21),"YXZ"),P1.set($+I(j,-.009,.009),.097,s0+I(j,-.009,.009)),as.set(D0*I(j,1.55,2.65),D0,D0),w.add(ss.compose(P1,Ns.setFromEuler(Bs),as),f0.multiplyScalar(I(j,.61,1.32)))}}}for(const j of[-1,1]){const[F,Z]=i0(Ee,-1.55,j*1.34);for(let s0=0;s0<24;s0++)Wt(d,F,Qt+.08,Z,-I(F0,.14,.83),s0*2.4,0,I(F0,.65,1.42),Ht(F0,0));const[Q,$]=i0(Ee,Mo-1.65,j*.83);m.obox(Q,$,1,0,.013,.013,2.82,3.46),D(Q,2.78,$,.36,325,1,l,.075);for(let s0=0;s0<6;s0++){const t0=s0*2.39;for(let r0=0;r0<11;r0++)Wt(l,Q+Math.cos(t0)*.22,2.73-r0*.05,$+Math.sin(t0)*.22,2.1,t0+r0,0,.135,Ht(F0,0))}}at(-122.57,81.95,7.1),Tt(-138.07,82.45,4.3,2.2,!0),Tt(-142.07,86.45,5.7,3.4,!1),Tt(-139.07,98.45,5.5,2.6,!1);for(const[j,F]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])n0(j,F,2.6);z0(-137.88,92.2,-134.84,98.71,1.44,.8);for(let j=0;j<32;j++){const F=j/32,Z=-138.39+F*3.68,Q=90.36+F*8.22;D(Z,I(F0,1.27,1.48),Q,I(F0,.21,.32),90,1,l,.085,{col:()=>new Gt(.71,.024,.04),frac:.085,sc:v,size:.057})}z0(-134.96,98.59,-136.61,99.59,1.42,.66);for(let j=0;j<9;j++)D(-134.95-j*.2,1.37,98.66+j*.12,.235,80,1,l,.08,{col:()=>new Gt(.71,.024,.04),frac:.09,sc:v,size:.055});const R0=J0();z0(-135.95,83.3,-125,82.1,1.15,.65),z0(-124.9,82.1,-118.3,83.5,1.14,.69),R0(),z0(-118.2,86.22,-117.1,93.57,1.04,.85);const Z0=J0();z0(-118.6,94.7,-127.7,100.67,.87,.62,.74),Z0();for(const[j,F]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])n0(j,F,2.38);const et=J0();Tt(-112.4,84.9,5.7,3.3,!1),at(-111.8,89.3,8.7),ut(-115.2,86.8,5.4),et();const yt=gt(23612202);for(const j of[-1,1]){const F=(t0,r0,P0)=>{const[f0,D0]=i0(zt,$e.a0+t0,j*r0);return[f0,Mt+P0,D0]},Z=F(.58,1.18,0),Q=F(.26,1.09,1.19),$=F(.205,.99,2.28);E(...Z,...Q,.031,.019),E(...Q,...$,.019,.013);const s0=j>0?6:3;for(let t0=0;t0<s0;t0++){const r0=.24+.77*t0/(s0-1),P0=j>0&&(t0===2||t0===4||t0===5),f0=F(.095,r0+.08,2.47+yt()*.055),D0=F(-.21,r0,P0?2.74+yt()*.26:2.45+yt()*.12);E(...$,...f0,.01,.007),E(...f0,...D0,.007,.004);const X0=F(-.25,r0-.08,D0[1]-Mt-.16);E(...D0,...X0,.004,.002);for(const[N0,M0]of[[f0,D0],[D0,X0]])for(let u0=0;u0<29*T;u0++){const A0=yt(),_0=N0[0]+A0*(M0[0]-N0[0]),T0=N0[1]+A0*(M0[1]-N0[1]),I0=N0[2]+A0*(M0[2]-N0[2]);Wt(l,_0,T0,I0,yt()*3,u0*2.4,yt()*6,I(yt,.064,.125),Ht(yt,1).multiplyScalar(I(yt,.78,1.68))),P0&&u0%4===0&&Wt(p,_0,T0,I0,yt()*6,yt()*6,yt()*6,.078,hn(yt))}}}const fe=gt(2361),xe=(j,F,Z=.065)=>{const[Q,$]=i0(zt,$e.a1-Z,j);return[Q,Mt+F,$]},de=xe(-.74,.65),Ct=xe(-.49,1.06);E(...xe(-1.09,0,.2),...de,.026,.018),E(...de,...Ct,.018,.012);for(const j of[-.96,-.69,-.38,-.16,.31,.72,.94]){const F=xe(j*.78-.13,I(fe,1.43,1.89)),Z=xe(j,I(fe,1.94,2.24),.1);E(...Ct,...F,.008,.005),E(...F,...Z,.005,.002);for(let Q=0;Q<42*T;Q++){const $=fe(),s0=F[0]+$*(Z[0]-F[0]),t0=F[1]+$*(Z[1]-F[1]),r0=F[2]+$*(Z[2]-F[2]);Wt(l,s0,t0,r0,fe()*3,Q*2.4,fe()*6,I(fe,.055,.098),Ht(fe,1))}}const Ut=(j,F,Z,Q,$,s0,t0)=>{const r0=F<0||j<0,P0=r0?.138:.385,f0=gt(t0),D0=new Oo(1,3),X0=D0.getAttribute("position"),N0=_0=>Math.sign(_0)*Math.pow(Math.abs(_0),r0?.47:.86),M0=P0+$*.42;for(let _0=0;_0<X0.count;_0++){const T0=X0.getX(_0),I0=X0.getY(_0),W0=X0.getZ(_0),O0=Math.sin(8*T0+4*I0+12*W0+t0),mt=F+Q*N0(W0),[Q0,dt]=i0(x0,-j+Z*N0(T0)+.0101*mt,mt);X0.setXYZ(_0,Q0,M0+$*N0(I0)*(.58+.045*O0),dt)}D0.computeVertexNormals(),y.push(D0);const u0=new a0,A0=new a0;for(let _0=0;_0<s0*T;_0++){const T0=3*Math.floor(f0()*X0.count/3);if(u0.fromBufferAttribute(X0,T0).lerp(A0.fromBufferAttribute(X0,T0+1),f0()),u0.lerp(A0.fromBufferAttribute(X0,T0+2),1-Math.sqrt(f0())),u0.y<(r0?.198:P0+.004))continue;const I0=ee.smoothstep(u0.y,M0,P0+$),W0=Ht(f0,1).multiplyScalar(I(f0,.65,1.28)+.46*I0);r0||W0.multiplyScalar(.68),W0.r*=1.18+.3*I0,Wt(f,u0.x,u0.y,u0.z,I(f0,.25,1.82),_0*2.4,f0()*6.28,I(f0,.036,r0?.063:.074),W0)}};Ut(1.128,-1.347,.162,.382,.235,2950,28001),Ut(1.38,-1.128,.205,.161,.224,1820,28002),Ut(1.17,1.27,.16,.22,.13,400,29671),Ut(1.46,1.55,.21,.18,.16,460,29672),Ut(1.23,1.91,.19,.22,.19,510,29673);for(const[j,[F,Z,Q,$]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Ut(-1.15,F,Q,Z,$,610,21970+j);const ne=gt(2197),ue=gt(2799),Se=[],Ie=(j,F,Z)=>{const[Q,$]=i0(x0,j+.0101*F,F);return new a0(Q,Z,$)},ke=(j,F,Z)=>{E(j.x,j.y,j.z,F.x,F.y,F.z,Z?.005:.009,.002,Z?x:Se);const Q=new a0,$=Math.round((Z?16:24)*T);for(let s0=0;s0<$;s0++){Q.lerpVectors(j,F,.09+.91*(s0+1)/$);const t0=Z?I(ue,.22,1.44):I(ue,1.32,2.68),r0=Z?I(ue,.031,.068):I(ue,.075,.148),P0=Ht(ue,1).multiplyScalar(I(ue,.54,1.26));Z?P0.multiply(new Gt(1.74,1.11,1.44)):P0.multiply(new Gt(1.48,1.23,1.06)),Wt(Z?f:l,Q.x,Q.y,Q.z,t0,2.4*s0,ue()*6.28,r0,P0)}};for(let j=0;j<28;j++){const F=-1.53+j*.112,Z=Ie(1.15,F,.115),Q=Ie(I(ne,1.1,1.19),F,I(ne,.19,.28));E(Z.x,Z.y,Z.z,Q.x,Q.y,Q.z,.014,.009);for(let $=0;$<6;$++){const s0=Ie(I(ne,1.01,1.3),F+I(ne,-.096,.096),I(ne,.34,.43)+.027*Math.cos(j*.45));ke(Q,s0,!0)}}const Ye=j=>e0(j.map(([F,Z,Q,$])=>{const s0=Ie(F,Z,Q),[t0,r0]=kt(zt,s0.x,s0.z);return[t0,r0,Q,$]}),Se),ho=[Ye([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Ye([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Ye([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Ye([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Ye([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Ye([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const Ze=gt(21972799);for(const[j,F]of ho.entries()){const Z=j===0?11:31;for(let Q=0;Q<Z;Q++){const $=F.getPointAt((j===0?.59:.38)+(j===0?.41:.62)*Q/(Z-1)),[s0,t0]=kt(x0,$.x,$.z),r0=Ie(I(ne,1.38,1.66),t0+I(ne,-.13,.13),$.y+I(ne,-.33,.26));ke($,r0,!1);const P0=$.clone().lerp(r0,.64);ke(P0,Ie(s0-.0101*t0-.12,t0+I(ne,-.16,.16),r0.y+.14),!1);const f0=2+Math.floor(4*Ze());for(let D0=0;D0<f0;D0++){const X0=$.clone().lerp(r0,I(Ze,.22,.98)),N0=Ie(I(Ze,1.26,1.62),t0+I(Ze,-.12,.12),X0.y+I(Ze,-.23,.09));ke(X0,N0,!1)}}}{const j=ca.walls.find(M0=>M0.id===Fn.sign.wall),[F,Z]=j.points,Q=Jt(F,[Z[0]-F[0],Z[1]-F[1]]),$=(M0,u0,A0)=>{const[_0,T0]=i0(Q,M0,-j.thickness/2-A0);return new a0(_0,u0,T0)},s0=gt(23422286),t0=gt(22862342),r0=(M0,u0,A0,_0,T0)=>{E(M0.x,M0.y,M0.z,u0.x,u0.y,u0.z,A0,_0);const I0=new a0;for(let W0=0;W0<Math.round(T0*T);W0++){I0.lerpVectors(M0,u0,s0());const O0=Ht(s0,1).multiplyScalar(I(s0,.85,1.72));Wt(l,I0.x,I0.y,I0.z,I(s0,.44,2.62),W0*2.4,I(s0,-.8,.8),I(s0,.041,.083),O0)}},P0=$(1.76,.064,.29),f0=$(1.65,.52,.139),D0=$(1.71,.93,.115),X0=$(1.44,1.34,.136);r0(P0,f0,.026,.019,8),r0(f0,D0,.019,.014,16),r0(D0,X0,.014,.009,25);const N0=[[X0,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[X0,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[D0,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[f0,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[M0,u0]of N0){let A0=M0;for(const[_0,[T0,I0]]of u0.entries()){const W0=$(T0,I0,I(s0,.11,.195));r0(A0,W0,.009-.0014*_0,.006-.001*_0,_0===0?19:10);const O0=$(T0+.04,I0+I(s0,-.07,.054),I(s0,.2,.26));r0(W0,O0,.003,.001,12);const mt=I0>1?5:3;for(let Q0=0;Q0<mt;Q0++){const dt=A0.clone().lerp(W0,(Q0+.5)/mt),[U0]=kt(Q,dt.x,dt.z),H0=$(U0+I(t0,-.035,.075),Math.min(1.51,dt.y+I(t0,-.108,.072)),I(t0,.206,.312));r0(dt,H0,.003,.001,29)}A0=W0}}for(let M0=0;M0<52;M0++){const u0=$(I(s0,1.42,1.95),.07,I(s0,.255,.36)),A0=$(I(s0,1.16,2.17),I(s0,.24,.56),I(s0,.15,.56));r0(u0,A0,.007,.002,23)}}{const j=gt(228719),F=gt(228759),Z=new Oo(1,2),Q=Z.getAttribute("position"),$=M0=>Math.sign(M0)*Math.pow(Math.abs(M0),.65);for(let M0=0;M0<Q.count;M0++){const u0=$(Q.getX(M0)),A0=$(Q.getY(M0)),_0=$(Q.getZ(M0)),[T0,I0]=i0(j0,-1.014+.29*u0,-.952+.052*_0),W0=.348-.045*u0+.014*Math.sin(7*u0+3*_0);Q.setXYZ(M0,T0,.052+(.5+.5*A0)*(W0-.052),I0)}Z.computeVertexNormals(),y.push(Z);for(const[M0,u0]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let A0=0;A0<9;A0++){const[_0,T0]=i0(j0,M0+I(j,-.021,.021),I(j,-.974,-.935)),I0=A0%3-1,[W0,O0]=i0(j0,M0+I(j,-.038,.043),-.948+I0*.047+I(j,-.013,.013)),mt=u0+I(j,-.032,.023)-.022*Math.abs(I0);E(_0,0,T0,W0,mt,O0,.003,.001);for(let Q0=0;Q0<3;Q0++)Wt(l,W0,mt,O0,I(j,.46,1.37),A0*1.84+Q0*2.14,I(j,-.49,.49),I(j,.029,.048),Ht(j,2))}const s0=new ln,t0=new a0,r0=new a0,P0=new a0,f0=new a0,D0=new a0,X0=new Xe,N0=gt(228764);for(let M0=0;M0<Q.count;M0+=3){s0.setFromAttributeAndIndices(Q,M0,M0+1,M0+2).getNormal(r0);const u0=-r0.x*j0.cx-r0.z*j0.cz,A0=r0.x*j0.ax+r0.z*j0.az,_0=Math.max(.09,u0,-A0,.87*r0.y),T0=Math.floor(5400*Math.sqrt(T)*s0.getArea()*_0+F());for(let I0=0;I0<T0;I0++){t0.lerpVectors(s0.a,s0.b,F()).lerp(s0.c,1-Math.sqrt(F()));const W0=t0.y<.177;if(W0&&(t0.y<.074||u0<.15))continue;const O0=W0?N0:F;P0.set(0,1,0),Math.abs(r0.y)>.95&&P0.set(1,0,0),P0.cross(r0).normalize().applyAxisAngle(r0,O0()*6.28).addScaledVector(r0,I(O0,.29,.96)).normalize(),f0.crossVectors(P0,r0).normalize().applyAxisAngle(P0,I(O0,-.64,.64)),X0.makeBasis(f0,P0,D0.crossVectors(f0,P0));const[mt,Q0]=kt(j0,t0.x,t0.z),dt=Math.min(I(O0,.037,.059),.88*(mt+1.356),.88*(-.818-Q0)),U0=Ht(O0,2).multiplyScalar(I(O0,.65,1.31)+.48*ee.smoothstep(t0.y,.21,.39));U0.r*=1.23,U0.b*=.63,l.add(X0.scale(D0.setScalar(dt)).setPosition(t0),U0)}}}{const j=gt(23582367),F=gt(21962245),Z=(u0,A0,_0)=>{const[T0,I0]=i0(j0,u0,A0);return new a0(T0,_0,I0)},Q=u0=>{e0(u0.map(([I0,W0,O0,mt])=>{const[Q0,dt]=kt(zt,...i0(j0,I0,W0));return[Q0,dt,O0,mt]}),Se);const[A0,_0,T0]=u0[u0.length-1];return Z(A0,_0,T0)},$=(u0,A0,_0,T0)=>E(u0.x,u0.y,u0.z,A0.x,A0.y,A0.z,_0,T0,Se);Q([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const s0=Q([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),t0=Q([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),r0=Q([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),P0=[[s0,-.862,.51,2.72],[s0,-.96,.73,2.98],[s0,-1.18,.64,3.18],[s0,-1.29,.91,2.92],[s0,-1.33,.37,3.14],[r0,-1.13,1.09,3.22],[r0,-1.39,.82,3.435],[r0,-1.63,.51,3.43],[r0,-1.71,1.1,3.16],[r0,-1.89,.81,3.448],[t0,-1.66,.56,2.81],[t0,-1.93,.42,3.15],[t0,-2.18,.59,3.01],[t0,-2.12,.88,3.31],[t0,-2.02,1.09,2.94],[t0,-1.99,.56,2.76],[s0,-1.21,.65,2.635],[r0,-1.66,.69,3.2],[t0,-1.99,.59,3.3]],f0=new a0;for(const[u0,A0,_0,T0]of P0){const I0=Z(A0,_0,T0);$(u0,I0,I(j,.009,.015),.006);for(let W0=0;W0<12;W0++){const O0=W0*2.4+I(j,-.44,.44),mt=I(j,.072,.213),Q0=u0.clone().lerp(I0,I(j,.26,.98)),dt=T0+I(j,-.12,.186),U0=Math.max(Math.min(dt,Q0.y)<2.98?.444:.22,_0+mt*Math.cos(O0)),H0=Z(A0+mt*Math.sin(O0),U0,dt);$(Q0,H0,.004,.002);const ct=ee.smoothstep(dt,2.68,3.49),St=Math.round(42*T);for(let Dt=0;Dt<St;Dt++){const Ft=Math.sqrt((Dt+F())/St);f0.lerpVectors(Q0,H0,Ft);const Et=ct*Ft,Yt=Ht(F,F()<.39+.61*Et?2:1).multiplyScalar(I(F,.73,1.48)+Et*1.17);Yt.r*=1.05+.51*Et,Wt(l,f0.x,f0.y,f0.z,I(F,.38,2.65)-.29*Et,O0+2.4*Dt,F()*6.28,I(F,.05,.091),Yt)}}}const D0=Z(-1.64,.36,3.124),X0=Z(-1.48,-.05,3.018),N0=Z(-1.454,-.247,2.862);$(r0,D0,.014,.011),$(D0,X0,.011,.009),$(X0,N0,.009,.008);const M0=gt(21962248);for(const[u0,A0,_0,T0]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const I0=Z(u0,A0,_0);$(N0,I0,.007,.004);for(let W0=0;W0<7;W0++){const O0=2.4*W0,mt=N0.clone().lerp(I0,I(M0,.31,.98)),Q0=Z(u0+T0*Math.cos(O0),A0+.038*Math.sin(O0),_0+I(M0,-.107,.073));$(mt,Q0,.003,.0015);const dt=Math.round(34*T);for(let U0=0;U0<dt;U0++){f0.lerpVectors(mt,Q0,Math.sqrt((U0+M0())/dt));const H0=Ht(M0,M0()<.39?2:1).multiplyScalar(I(M0,.73,1.48));Wt(l,f0.x,f0.y,f0.z,I(M0,.87,2.73),O0+U0*2.4,M0()*6.28,I(M0,.043,.079),H0)}}}}{const j=gt(21962287),F=gt(22872197),Z=(N0,M0,u0)=>{const[A0,_0]=i0(j0,N0,-u0);return new a0(A0,M0,_0)},Q=(N0,M0,u0,A0)=>E(N0.x,N0.y,N0.z,M0.x,M0.y,M0.z,u0,A0),$=Z(1.13,.31,.34),s0=Z(1.19,1.39,.27),t0=Z(1.04,1.67,.236),r0=Z(.82,2.08,.268);Q($,s0,.032,.022),Q(s0,t0,.022,.016),Q(t0,r0,.016,.011);const P0=[[r0,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[r0,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[t0,[[.81,1.92],[.69,1.86],[.65,1.61]]],[s0,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[r0,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[r0,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[t0,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[N0,M0]of P0){let u0=N0;for(const[A0,[_0,T0]]of M0.entries()){const I0=Z(_0,T0,I(j,.295,.359));Q(u0,I0,.011-.0015*A0,.009-.0014*A0);const W0=T0>2.3?10:4;for(let O0=0;O0<W0;O0++){const mt=u0.clone().lerp(I0,(O0+.5)/W0),Q0=Z(_0+I(j,-.018,.098),T0+I(j,Math.abs(_0)<.46?-.01:-.075,.132),I(j,.326,.459));Q(mt,Q0,.004,.0018);const dt=new a0;for(let H0=0;H0<Math.round(9*T);H0++)dt.lerpVectors(mt,Q0,F()),Wt(l,dt.x,dt.y,dt.z,I(F,.42,2.41),H0*2.4,F()*6.28,I(F,.048,.103),Ht(F,1));if(O0%4===0)continue;const U0=hn(F);for(let H0=0;H0<Math.round(13*T);H0++)dt.lerpVectors(mt,Q0,I(F,.42,1)),Wt(p,dt.x,dt.y,dt.z,F()*6,F()*6,F()*6,I(F,.027,.059),U0.clone().multiplyScalar(I(F,.65,1.34)))}u0=I0}}const f0=gt(228741),D0=gt(219641),X0=[[r0,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[r0,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[t0,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[t0,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[r0,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[r0,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[r0,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[N0,M0]of X0){let u0=N0;for(const[A0,_0]of M0){const T0=Z(A0,_0,I(f0,.355,.452));Q(u0,T0,u0===N0?.016:.01,.007);for(let I0=0;I0<8;I0++){const W0=u0.clone().lerp(T0,(I0+.5)/8),[O0]=kt(j0,W0.x,W0.z),mt=I(f0,-.132,.205),Q0=Z(O0+I(f0,-.094,.094),Math.max(Math.abs(O0)<.6?2.56:0,W0.y+mt),I(f0,.367,.592));Q(W0,Q0,.004,.0015);const dt=new a0;for(let U0=0;U0<Math.round(24*T);U0++)dt.lerpVectors(W0,Q0,D0()),Wt(l,dt.x,dt.y,dt.z,I(D0,.32,2.7),U0*2.4,D0()*6,I(D0,.046,.091),Ht(D0).multiplyScalar(I(D0,.86,1.72)));if(f0()<.17)for(let U0=0;U0<6;U0++)dt.lerpVectors(W0,Q0,I(D0,.7,1)),Wt(p,dt.x,dt.y,dt.z,D0()*6,D0()*6,D0()*6,I(D0,.026,.051),hn(D0))}u0=T0}}}{const j=gt(22872196),F=new Oo(1,7),Z=F.getAttribute("position"),Q=u0=>Math.sign(u0)*Math.pow(Math.abs(u0),.58);for(let u0=0;u0<Z.count;u0++){const A0=Z.getX(u0),_0=Z.getY(u0),T0=Z.getZ(u0),I0=.014*Math.sin(13*A0+9*T0+8*_0),W0=Q(_0),O0=.068*Math.sin(5*A0+1.7*T0)+.044*Math.cos(8*T0-3*A0),mt=.86+.545*W0+(.5+.5*W0)*O0,Q0=ee.smoothstep(W0,-.96,-.08),dt=ee.smoothstep(mt,.427,.62),U0=dt*ee.smoothstep(A0,-.14,.75),H0=1.145+.125*Q0+Q(A0)*(.47+.111*Q0+I0-.055*W0*W0)+U0*(.269-.062*W0+.026*Math.cos(8*T0+4*_0)),ct=-.56-.04*Q0+Q(T0)*(.291+.024*Q0+I0-.052*W0*W0)-dt*(.042+.029*Math.max(0,-T0))-.026*U0,[St,Dt]=i0(j0,H0,ct);Z.setXYZ(u0,St,mt,Dt)}F.computeVertexNormals(),y.push(F);const $=new a0,s0=new a0,t0=u0=>{const A0=3*Math.floor(u0()*Z.count/3);$.fromBufferAttribute(Z,A0).lerp(s0.fromBufferAttribute(Z,A0+1),u0()),$.lerp(s0.fromBufferAttribute(Z,A0+2),1-Math.sqrt(u0()))};for(let u0=0;u0<Math.round(4900*T);u0++){if(t0(j),$.y<.522)continue;const A0=ee.smoothstep($.y,.34,1.4),_0=Ht(j,2).multiplyScalar(I(j,.75,1.46)+A0*.69);Wt(l,$.x,$.y,$.z,I(j,.12,2.36),u0*2.4,j()*6.28,I(j,.052,.082),_0)}const r0=gt(22872143);for(let u0=0;u0<38;u0++){const A0=.783+.835*(u0+r0())/38,_0=.303*ee.smoothstep(A0,1.4,1.61),[T0,I0]=i0(j0,A0,I(r0,-.909,-.849)),[W0,O0]=i0(j0,A0+_0+I(r0,-.07,.117),I(r0,-.995,-.944)),mt=I(r0,.524,.736),Q0=.471;E(T0,.349,I0,T0,Q0,I0,.006,.004),E(T0,Q0,I0,W0,mt,O0,.004,.002);for(let dt=0;dt<Math.round(37*T);dt++){const U0=r0(),H0=Ht(r0,r0()<.44?2:0).multiplyScalar(I(r0,.82,1.51));Wt(f,T0+U0*(W0-T0),Q0+U0*(mt-Q0),I0+U0*(O0-I0),I(r0,.31,2.24),dt*2.4,r0()*6,Math.min(.82*(Q0+U0*(mt-Q0)-.425),I(r0,.043,.079)),H0)}}const P0=gt(25402196),f0=gt(21962286);for(let u0=0;u0<340;u0++){t0(f0);const[A0,_0]=kt(j0,$.x,$.z);if($.y<.76||A0>.89||_0>-.51)continue;const[T0,I0]=i0(j0,Math.max(.592,A0-I(f0,.08,.175)),_0-.066),W0=$.y+I(f0,-.018,.131);E($.x,$.y,$.z,T0,W0,I0,.005,.002);for(let O0=0;O0<Math.round(15*T);O0++){const mt=f0();Wt(f,$.x+(T0-$.x)*mt,$.y+(W0-$.y)*mt,$.z+(I0-$.z)*mt,I(f0,.27,2.1),O0*2.4,f0()*6,I(f0,.045,.073),Ht(f0,2))}if(u0%2)for(let O0=0;O0<5;O0++)Wt(f,T0,W0,I0,f0()*6,O0*2.4,f0()*6,I(f0,.023,.045),Ht(P0,2))}const D0=gt(21962327);for(let u0=0;u0<192;u0++){t0(D0);const[A0,_0]=kt(j0,$.x,$.z);if($.y<.55||_0>-.77&&$.y<1.25)continue;const[T0,I0]=i0(j0,A0+I(D0,-.024,.024),Math.max(-1.023,_0-(_0<-.77?.044:.016))),W0=$.y+I(D0,.012,.061);E($.x,$.y,$.z,T0,W0,I0,.004,.002);const O0=3+Math.floor(D0()*4),mt=_0<-.83&&A0>.89&&W0>.77&&W0<1.24&&(A0>1.58||u0%2===0),Q0=Math.abs(A0-.85)<.035&&W0>1.3&&W0<1.4&&_0>-.86&&_0<-.68||Math.abs(A0-1.71)<.08&&W0>1.37&&_0>-.8&&_0<-.71;for(let dt=0;dt<O0;dt++){const U0=I(D0,.68,1.25),H0=mt?new Gt(.49*U0,.63*U0,.99*U0):Ht(P0,2).multiplyScalar(U0);Q0&&H0.setRGB(.42*U0,.56*U0,.95*U0),Wt(mt?v:f,T0,W0,I0,I(D0,.15,2.45),dt*2.4+u0,D0()*6.28,I(D0,.021,.044),H0)}}const X0=gt(22872146),N0=new z2,M0=new ln;N0.direction.set(j0.cx,0,j0.cz);for(const[u0,A0]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[_0,T0]=i0(j0,u0+I(X0,-.036,.051),-1.12);N0.origin.set(_0,A0-.052,T0);let I0=1/0;for(let Q0=0;Q0<Z.count;Q0+=3)M0.setFromAttributeAndIndices(Z,Q0,Q0+1,Q0+2),N0.intersectTriangle(M0.a,M0.b,M0.c,!1,s0)&&(I0=Math.min(I0,s0.distanceTo(N0.origin)));if(!Number.isFinite(I0))continue;N0.at(I0,$);const[W0,O0]=i0(j0,u0,I(X0,-1.026,-1.011));E($.x,$.y,$.z,W0,A0,O0,.0038,.002);for(let Q0=0;Q0<8;Q0++){const dt=(Q0+X0())*.096,U0=Ht(X0,2).multiplyScalar(I(X0,.83,1.38));Wt(f,$.x+dt*(W0-$.x),$.y+dt*(A0-$.y),$.z+dt*(O0-$.z),I(X0,.33,2.18),Q0*2.4,X0()*6,I(X0,.029,.046),U0)}const mt=4+Math.floor(4*X0());for(let Q0=0;Q0<mt;Q0++){const dt=2.4*Q0,U0=.025*Math.sqrt(Q0/mt),[H0,ct]=i0(j0,u0+U0*Math.cos(dt),-1.036),St=A0+U0*Math.sin(dt);E(W0,A0,O0,H0,St,ct,.0016,.001);const Dt=I(X0,.89,1.38);Wt(v,H0,St,ct,I(X0,.69,1.84),I(X0,-.43,1.44),dt,I(X0,.016,.027),new Gt(.46*Dt,.61*Dt,1.04*Dt))}}}{const j=j0,F=gt(21962287),Z=gt(2287591),Q=new Oo(1,4),$=Q.getAttribute("position"),s0=A0=>Math.sign(A0)*Math.pow(Math.abs(A0),.66);for(let A0=0;A0<$.count;A0++){const _0=$.getX(A0),T0=$.getY(A0),I0=$.getZ(A0),W0=.018*Math.sin(7*_0+9*I0+5*T0),O0=1-.24*ee.smoothstep(T0,-.36,.91),[mt,Q0]=i0(j,-1-.035*T0+s0(_0)*(.251+W0)*O0,-.43+s0(I0)*(.134+W0)*O0);$.setXYZ(A0,mt,.815+s0(T0)*(.462+W0)-.044*_0+.028*I0,Q0)}Q.computeVertexNormals(),y.push(Q);const t0=Q.getAttribute("normal"),r0=new a0,P0=new a0,f0=new a0,D0=new a0,X0=new a0,N0=new a0,M0=new Xe,u0=new ln;for(let A0=0;A0<$.count;A0+=3){u0.setFromAttributeAndIndices($,A0,A0+1,A0+2),f0.fromBufferAttribute(t0,A0);const _0=-f0.x*j.cx-f0.z*j.cz,T0=.18+.82*ee.smoothstep(_0,-.45,.68),I0=Math.floor(u0.getArea()*T0*2950*Math.sqrt(T)+F());for(let W0=0;W0<I0;W0++){if(r0.lerpVectors(u0.a,u0.b,F()).lerp(u0.c,1-Math.sqrt(F())),r0.y<.458)continue;D0.set(0,1,0),Math.abs(f0.y)>.94&&D0.set(1,0,0),D0.cross(f0).normalize().applyAxisAngle(f0,F()*Math.PI);const O0=ee.smoothstep(r0.y+I(F,-.108,.108),.68,1.32),mt=ee.smoothstep(.55*f0.y+.36*_0+I(Z,-.42,.42),-.25,.93),Q0=Ht(F,2).multiplyScalar(I(F,.58,1.12)+.72*mt+.19*O0);Q0.r*=1.08+.34*mt,Q0.b*=.61,r0.y>1.17&&F()<.1&&Q0.setRGB(.37,.13,.036);for(const dt of[-1,1]){X0.copy(D0).multiplyScalar(dt).applyAxisAngle(f0,I(Z,-.51,.51)).addScaledVector(f0,I(F,.26,1.08)),X0.y+=I(F,-.27,.31)+.54*O0,X0.normalize(),N0.crossVectors(X0,f0).normalize().applyAxisAngle(X0,I(F,-.78,.78)),M0.makeBasis(N0,X0,P0.crossVectors(N0,X0));const U0=I(F,.03,.051+.007*O0)*(.93+.18*mt)*ee.smoothstep(r0.y,.39,.49);M0.scale(P0.set(U0*I(Z,.68,1.05),U0,U0)).setPosition(r0),f.add(M0,Q0.clone().multiplyScalar(I(F,.64,1.26)))}}}}z0(-138.08,90.62,-137.92,92.25,1.44,.8);for(const j of oh)z0(...j.from,...j.to,j.height,j.depth);for(const{at:[j,F],radius:Z,height:Q}of sh){const $=Math.max(2,Math.round((Q-Z)/(Z*.4)));for(let s0=0;s0<$;s0++)D(j,Z*.8+(Q-Z*1.65)*s0/($-1),F,Z*(.88+.12*Math.sin(Math.PI*(s0+.6)/$)),230,0,l,.085);q.push({x:j,z:F,r:Z*.8})}for(const j of nh)j.pollard?Tt(...j.at,j.height,j.crown,!0):K0(...j.at,j.height,j.crown,j.lean);const Pe=gt(2680);for(const j of wh){const F=new Ks(j.path.map($=>new a0(...$)));for(let $=0;$<12;$++){const s0=F.getPoint($/12),t0=F.getPoint(($+1)/12);E(s0.x,s0.y,s0.z,t0.x,t0.y,t0.z,.03-$*.0018,.0282-$*.0018)}const[Z,Q]=j.out;for(let $=0;$<j.leaves*T;$++){const s0=Math.pow(Pe(),.75),t0=F.getPoint(s0),r0=Pe()*Math.PI*2,P0=j.spread*Math.sqrt(Pe())*(.65+.35*Math.sin(s0*23)),f0=Math.cos(r0)*P0,D0=Pe()*Math.min(.42,j.spread*.7),X0=t0.x-Q*f0+Z*D0,N0=t0.y+Math.sin(r0)*P0,M0=t0.z+Z*f0+Q*D0;N0<.55||(Pe()<j.pink?Wt(p,X0,N0,M0,Pe()*6,Pe()*6,Pe()*6,I(Pe,.05,.08),hn(Pe)):Wt(l,X0,N0,M0,Pe()*6,Pe()*6,Pe()*6,I(Pe,.1,.16),Ht(Pe)))}}const Ms=[l.build("leaves"),f.build("hedge-leaves"),d.build("big-leaves"),p.build("bougainvillea"),v.build("flowers"),u.build("fan-palms"),r.build("feather-palms"),i.build("feathery-trees"),h.build("blades"),w.build("lawn-tufts"),g.build("fallen-petals"),z.build("dry-leaves"),S.build("herbs"),g0.build("elena-straps")];if(m.vertexCount){const j=new $t(m.build(),e.ironBlack);j.castShadow=!0,j.receiveShadow=!0,a.add(j)}for(const j of Ms)j&&a.add(j);const Uo=(j,F,Z)=>{if(!j.length)return;const Q=fs(j),$=new $t(Q,F);$.castShadow=!0,$.receiveShadow=!0,$.name=Z,a.add($)};return Uo(x,e.bark,"trunks"),k.length&&Uo(k,va(new Gt(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),Se.push(...m0),Uo(Se,va(new Gt(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Uo(A,e.palmBark,"palm-trunks"),Uo(G,e.foliageCore,"hedge-cores"),Uo(y,e.foliageCore,"foliage-cores"),Uo(b,e.soilMound,"soil-mounds"),{group:a,obstacles:q,emitters:P}}function fs(e){const o=[],t=[],n=[],s=[];for(const c of e){const l=(c.index,c),f=o.length/3,d=l.getAttribute("position"),p=l.getAttribute("normal"),v=l.getAttribute("uv");for(let u=0;u<d.count;u++)o.push(d.getX(u),d.getY(u),d.getZ(u)),p?t.push(p.getX(u),p.getY(u),p.getZ(u)):t.push(0,1,0),v?n.push(v.getX(u),v.getY(u)):n.push(0,0);if(l.index)for(let u=0;u<l.index.count;u++)s.push(l.index.getX(u)+f);else for(let u=0;u<d.count;u++)s.push(f+u);c.dispose()}const a=new Vo;return a.setAttribute("position",new Me(o,3)),a.setAttribute("normal",new Me(t,3)),a.setAttribute("uv",new Me(n,2)),a.setIndex(o.length/3>65535?new Jr(s,1):new Qr(s,1)),a.computeBoundingSphere(),a}let Ke=[],Rs=[];function Zo(e,o,t,n,s=28){const a=new ei(e.map(([c,l])=>new Re(c,l)),s);return a.translate(o,t,n),a}function Ac(e,o,t=0){for(const n of Fo)if(On(n,e,o).d<=n.hw+t)return!0;for(const n of uo)if(xo(n,e,o,t))return!0;return e>Zt.x0-t&&e<Zt.x1+t&&o>Zt.z0-t&&o<Zt.z1+t}function Ch(){const e=[];for(const t of Fo)for(const n of m5(t,t.front))e.push([fo(n)]);e.push([fo(ye(zt,-2.6,Do+.01,-Lt-.3,Lt+.3))]);for(const{side:t,bays:n}of t1)for(const s of n)e.push([fo(ye(zt,s-xs/2-.04,s+xs/2+.04,t*(Lt+.25),t*(Lt+q1+.12)))]);e.push([fo(ye(zt,De.a0,De.a1,-De.hw,De.hw))]),e.push([fo(ye(zt,$e.a0-.01,$e.a1+.3,-1.7-.32,$e.hw+.32))]),e.push([fo(ye(je,-1,So+1.05,-ge-.3,ge+.3))]),e.push([fo([[Zt.x0,Zt.z0],[Zt.x1,Zt.z0],[Zt.x1,Zt.z1],[Zt.x0,Zt.z1]])]);for(const t of Ma)e.push([fo(t)]);e.push([fo(Uc)]),e.push([fo(ye(C1,-.4,4.55,-.6,.6))]),e.push([fo(ye(Ee,-1.2,Mo+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([fo(o)]),e}function fo(e){const o=e.map(s=>[s[0],s[1]]),t=o[0],n=o[o.length-1];return(t[0]!==n[0]||t[1]!==n[1])&&o.push([t[0],t[1]]),o}function Wr(e,o,t){for(const n of e){if(!Ce(o,t,n[0]))continue;let s=!1;for(let a=1;a<n.length;a++)Ce(o,t,n[a])&&(s=!0);if(!s)return!0}return!1}function cn(e){return(o,t,n,s,a,c,l)=>{const f=(t+n)/2,d=(s+a)/2,p=e.p[0]+e.d[0]*f+e.n[0]*d,v=e.p[1]+e.d[1]*f+e.n[1]*d;o.obox(p,v,e.d[0],e.d[1],Math.abs(n-t),Math.abs(a-s),c,l)}}function Lh(e,o,t,n,s,a){const c=(r,h)=>[o.p[0]+o.d[0]*r+o.n[0]*h,o.p[1]+o.d[1]*r+o.n[1]*h],l=c(t,.02),f=c(n,.02),d=c(n,a),p=c(t,a),v=s-a*.38;e.awning.quad([l[0],s,l[1]],[p[0],v,p[1]],[d[0],v,d[1]],[f[0],s,f[1]]),e.awning.quad([p[0],v,p[1]],[p[0],v-.2,p[1]],[d[0],v-.2,d[1]],[d[0],v,d[1]]);const u=cn(o);for(const r of[t+.05,n-.05])u(e.ironB,r-.01,r+.01,0,a,v-.02,v)}function jh(e,o,t,n,s){const a=cn(o),c=s/2;An(e,a,t,.85,n+.1,n+2.15),a(e.timberDark,t-c,t+c,0,.95,n-.12,n);for(const h of[t-c+.1,t,t+c-.1])a(e.timberDark,h-.05,h+.05,0,.85,n-.3,n-.12);a(e.timber,t-c,t+c,.88,.95,n+.95,n+1);for(let h=t-c+.04;h<=t+c-.03;h+=.12)a(e.ironB,h-.009,h+.009,.9,.92,n,n+.95);for(const h of[-1,1]){a(e.timber,t+h*c-.035,t+h*c+.035,0,.95,n+.95,n+1);for(let i=.08;i<.9;i+=.12)a(e.ironB,t+h*c-.009,t+h*c+.009,i-.009,i+.009,n,n+.95)}const l=(h,i)=>[o.p[0]+o.d[0]*h+o.n[0]*i,o.p[1]+o.d[1]*h+o.n[1]*i],f=n+2.55,d=l(t-c-.15,0),p=l(t+c+.15,0),v=l(t+c+.15,1.15),u=l(t-c-.15,1.15),r=Math.hypot(1.15,.42);e.roof.quadUV([u[0],f-.42,u[1]],[v[0],f-.42,v[1]],[p[0],f,p[1]],[d[0],f,d[1]],[0,0],[s+.3,0],[s+.3,r],[0,r]),e.soffit.quad([d[0],f-.05,d[1]],[p[0],f-.05,p[1]],[v[0],f-.46,v[1]],[u[0],f-.46,u[1]]),a(e.terra,t-c-.15,t+c+.15,1.08,1.15,f-.5,f-.42);for(const h of[-1,1])a(e.timberDark,t+h*(c+.05)-.05,t+h*(c+.05)+.05,0,1.05,f-.5,f-.42),a(e.timberDark,t+h*(c+.05)-.04,t+h*(c+.05)+.04,0,.08,f-1.1,f-.42)}function Fh(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const t=new _1(e);return t.colorSpace=Cc,t.anisotropy=4,At({key:"elena-lion",physical:!0,params:{map:t},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function ic(e,o,t,n,s=e.pane){const a=n-.51,[c,l]=i0(o,t,0);for(const f of[-.077,.077])for(const d of[-.077,.077])Nt(e.ironB,o,t+f-.006,t+f+.006,d-.006,d+.006,a,a+.245);if(o===zt){Ke.push(Zo([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],c,a+.202,l));for(const[v,u]of[[.252,.132],[.28,.084],[.345,.019]])Ke.push(new cs(u,.004,6,24).rotateX(Math.PI/2).translate(c,a+v,l));const f=ye(o,t-.074,t+.074,-.074,.074);for(let v=0;v<f.length;v++){const[u,r]=f[v],[h,i]=f[(v+1)%f.length];s.quad([u,a,r],[h,a,i],[h,a+.244,i],[u,a+.244,r])}e.ironB.horizontal(ye(o,t-.083,t+.083,-.083,.083),a+.244,!1);let d=ye(o,t-.09,t+.09,-.09,.09),p=a-.012;for(const[v,u]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const r=ye(o,t-v,t+v,-v,v);for(let h=0;h<4;++h){const i=(h+1)%4;e.ironB.quad([d[h][0],p,d[h][1]],[d[i][0],p,d[i][1]],[r[i][0],a-u,r[i][1]],[r[h][0],a-u,r[h][1]])}d=r,p=a-u}e.ironB.horizontal(d,p,!1)}else Nt(e.pane,o,t-.074,t+.074,-.074,.074,a,a+.245);Nt(e.ironB,o,t-.09,t+.09,-.09,.09,a-.012,a+.01),Ke.push(Zo([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],c,a+.245,l)),o===zt?Ke.push(Zo([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],c,a-.07,l)):Ke.push(Zo([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],c,a-.07,l))}function Cr(e,o,t,n,s,a,c,l){const f=[o.d[0]*Math.cos(c)*l+o.n[0]*Math.sin(c),o.d[1]*Math.cos(c)*l+o.n[1]*Math.sin(c)],d=o.p[0]+o.d[0]*t+o.n[0]*.03,p=o.p[1]+o.d[1]*t+o.n[1]*.03,v=d+f[0]*(n/2),u=p+f[1]*(n/2),r=[f[0]*l,f[1]*l];e.timber.obox(v,u,r[0],r[1],n,.035,s,s+.06),e.timber.obox(v,u,r[0],r[1],n,.035,a-.06,a);for(const h of[-1,1])e.timber.obox(v+f[0]*h*(n/2-.025),u+f[1]*h*(n/2-.025),r[0],r[1],.05,.035,s,a);for(let h=s+.08;h<a-.08;h+=.055)e.timber.obox(v,u,r[0],r[1],n-.08,.026,h,h+.035)}function Go(e,o,t,n,s,a,c,l=e.timber){o(l,t,t+.05,c,c+.035,s,a),o(l,n-.05,n,c,c+.035,s,a),o(l,t,n,c,c+.035,s,s+.06),o(l,t,n,c,c+.035,a-.06,a);for(let d=s+.08;d<a-.08;d+=.055)o(l,t+.04,n-.04,c+.005,c+.035-.004,d,d+.035)}function Sa(e,o,t,n,s,a,c,l=!1){const f=n/2+.06,d=.016,p=l?-.005:.01;for(let v=t-f+.05;v<=t+f-.04;v+=.105)o(e.ironG,v-d/2,v+d/2,c-d,c,s-.02,a+.02);for(const v of[s+.05,(s+a)/2,a-.05])o(e.ironG,t-f,t+f,c-d*1.4,c+.004,v-.012,v+.012),o(e.ironG,t-f-.01,t-f+.01,p,c,v-.01,v+.01),o(e.ironG,t+f-.01,t+f+.01,p,c,v-.01,v+.01);if(l)for(const v of[t-f,t+f])o(e.ironG,v-.008,v+.008,c-d,c,s-.02,a+.02);else for(let v=s+.2;v<a-.1;v+=.3)o(e.ironG,t-f-.008,t-f+.008,.02,c,v-.008,v+.008),o(e.ironG,t+f-.008,t+f+.008,.02,c,v-.008,v+.008);o(e.painted,t-f-.08,t+f+.08,0,c+.07,a+.03,a+.1),o(e.painted,t-f-.04,t+f+.04,0,c+.04,a+.1,a+.15),o(e.terra,t-f-.05,t+f+.05,0,c+.05,s-.1,s-.03)}function An(e,o,t,n,s,a){const c=n/2,l=.17;o(e.glass,t-c,t+c,-.02,.006,s,a),o(e.painted,t-c-.12,t-c,0,l,s-.02,a+.12),o(e.painted,t+c,t+c+.12,0,l,s-.02,a+.12),o(e.painted,t-c-.12,t+c+.12,0,l,a,a+.12),o(e.painted,t-c-.17,t+c+.17,0,l-.03,a+.12,a+.17),o(e.timberDark,t-.02,t+.02,0,.02,s,a),o(e.timberDark,t-c,t+c,0,.02,s+(a-s)*.62,s+(a-s)*.62+.04),o(e.terra,t-c-.14,t+c+.14,0,l+.07,s-.06,s),o(e.painted,t-c-.1,t+c+.1,0,l-.02,s-.11,s-.06)}function Nh(e,o,t,n,s){const a=n/2,c=2.12,l=s()<.7?e.timber:e.timberDark;o(l,t-a,t+a,-.04,0,0,c);const f=n>1.15?2:1,d=n/f;for(let p=0;p<f;p++){const v=t-a+p*d;for(let u=0;u<3;u++){const r=.18+u*.64;o(l,v+.09,v+d-.09,0,.022,r,r+.52)}o(e.ironB,v+d*(p===0?.85:.15)-.015,v+d*(p===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-a-.09,t-a,-.04,.1,0,c+.09),o(e.timberDark,t+a,t+a+.09,-.04,.1,0,c+.09),o(e.timberDark,t-a-.09,t+a+.09,-.04,.1,c,c+.09),o(e.painted,t-a-.24,t-a-.09,0,.2,0,c+.24),o(e.painted,t+a+.09,t+a+.24,0,.2,0,c+.24),o(e.painted,t-a-.24,t+a+.24,0,.2,c+.09,c+.24),o(e.terra,t-a-.05,t+a+.05,0,.34,0,.11),o(e.ceramic,t+a+.32,t+a+.54,0,.015,1.55,1.72),o(e.coir,t-a+.08,t+a-.08,.36,.86,0,.018),o(e.timberDark,t-a+.06,t+a-.06,.34,.36,0,.02),o(e.painted,t-a-.4,t-a-.32,0,.025,1.18,1.28),o(e.painted,t-a-.385,t-a-.335,0,.012,1.28,2.2),s()<.55&&(o(e.ironG,t+a+.3,t+a+.58,0,.1,1,1.32),o(e.ironB,t+a+.34,t+a+.54,.1,.106,1.24,1.26))}function Li(e,o,t,n){o(e.painted,t-.13,t+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(e.ironB,t-.1,t+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function Ic(e,o,t,n){o(e.painted,t-.045,t+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(e.ironB,t-.06,t+.06,0,.05,s,s+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,n-.22,n-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function ji(e,o){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function Bh(e,o,t){const n=cn(o),s=(r,h,i=0)=>[o.p[0]+r*o.d[0]+i*o.n[0],h,o.p[1]+r*o.d[1]+i*o.n[1]],a=t?3.01:3.45,c=t?5.035:4.62,l=.1,f=-.17,d=t?.84:.76,p=t?.11:.98,v=p+d+(t?.3:.18),u=(r,h,i,w=i,y=o.H)=>{e.stucco.quadUV(s(h,w),s(r,i),s(r,y),s(h,y),[o.len-h,w],[o.len-r,i],[o.len-r,y],[o.len-h,y])};u(0,o.len,-.02,-.02,a),u(0,p,a),u(p+d,v,a),u(v+d,o.len,a);for(const r of[p,v]){const h=r+d;e.stucco.quad(s(r,a,f),s(r,a),s(r,c),s(r,c,f)),e.stucco.quad(s(h,a),s(h,a,f),s(h,c,f),s(h,c)),n(e.painted,r,h,f,.018,a-.036,a),e.painted.quad(s(r,a-.036),s(r,a-.036,.018),s(h,a-.036,.018),s(h,a-.036));const i=g=>c+4*l*g*(1-g);for(let g=0;g<12;g++){const z=r+d*g/12,S=r+d*(g+1)/12,M=i(g/12),m=i((g+1)/12);u(z,S,M,m),e.stucco.quad(s(z,M,f),s(z,M),s(S,m),s(S,m,f)),e.timberDark.quad(s(S,c-.04,f),s(z,c-.04,f),s(z,M,f),s(S,m,f))}e.glass.quad(s(h,a,f),s(r,a,f),s(r,c-.04,f),s(h,c-.04,f)),n(e.timberDark,r,h,f,-.08,c-.055,c-.024),e.timberDark.quad(s(r,c-.055,f),s(r,c-.055,-.08),s(h,c-.055,-.08),s(h,c-.055,f));for(const g of[r,h-.032])n(e.timberDark,g,g+.032,f,-.08,a,c-.055);const w=t?.385:.345,y=a+.014,b=c-.059;for(const g of[!1,!0]){const z=!t&&g&&r===p?80*Math.PI/180:0,S=Math.cos(z),M=Math.sin(z),m=g?h-.033-w*S:r+.033,x=-.073+w*M,k=(D,_,L)=>s(m+D*S+L*M,_,x-D*M+L*S),[A,,G]=k(0,0,0),q=cn({p:[A,G],d:[o.d[0]*S-o.n[0]*M,o.d[1]*S-o.n[1]*M],n:[o.n[0]*S+o.d[0]*M,o.n[1]*S+o.d[1]*M]}),P=g?h-.033:r+.033;for(const D of[y+.12,b-.17])n(e.ironB,P-.011,P+.011,-.092,-.052,D,D+.05);const T=.036,E=(D,_,L,C)=>{q(e.timber,D,_,-.019,.019,L,C),e.timber.quad(k(D,L,-.019),k(D,L,.019),k(_,L,.019),k(_,L,-.019))};E(0,T,y,b),E(w-T,w,y,b);const R=(y+b)/2,W=t?21:11;for(const[D,_]of[[y,y+.05],[R-.03,R+.03],[b-.05,b]])E(T,w-T,D,_);for(const D of[y+.05,R+.03])for(let _=0;_<W;_++){const L=D+.003+_*(t?.0425:.041),C=T,B=w-T;e.timber.quad(k(B,L,.015),k(C,L,.015),k(C,L+.032,-.014),k(B,L+.032,-.014)),e.timberDark.quad(k(C,L,.015),k(B,L,.015),k(B,L+.026,-.014),k(C,L+.026,-.014)),e.timberDark.quad(k(C,L+.026,-.014),k(B,L+.026,-.014),k(B,L+.032,-.014),k(C,L+.032,-.014))}}}}function Vh(e,o){const t=cn(o),n=(b,g,z)=>[o.p[0]+b*o.d[0]+z*o.n[0],g,o.p[1]+b*o.d[1]+z*o.n[1]],s=(b,g,z,S,M,m,x)=>{t(b,g,z,S,M,m,x),b.quad(n(g,m,S),n(g,m,M),n(z,m,M),n(z,m,S))},a=2.96,c=5.16,l=o.len-.095,f=b=>o.len-.126*b,d=(b,g,z)=>{const S=T=>[n(0,T,0),n(o.len,T,0),n(f(.945),T,.945),n(0,T,.945)],[M,m,x,k]=S(g),[A,G,q,P]=S(z);b.quad(M,k,x,m),b.quad(A,G,q,P),b.quad(x,k,P,q),b.quad(k,M,A,P),b.quad(m,x,q,G)};d(e.painted,a-.17,a-.025),d(e.terra,a-.025,a),s(e.timberDark,0,l,.77,.895,c,c+.105),s(e.painted,0,l,.79,.946,c+.105,c+.21),s(e.painted,0,l,.93,.967,c+.116,c+.139);const p=[.19,1.31,2.52,l-.19];for(const b of p){s(e.timber,b-.05,b+.05,.78,.88,a,c-.068);for(const[g,z]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(e.timberDark,b-z,b+z,.763,.895,c+g,c+Math.min(0,g+.025))}const v=(b,g)=>{s(e.timber,b,g,.803,.863,a+.845,a+.89),s(e.timber,b,g,.807,.859,a+.055,a+.09);const z=Math.ceil((g-b)/.115);for(let S=1;S<z;S++){const M=b+(g-b)*S/z;t(e.timberDark,M-.012,M+.012,.818,.848,a+.09,a+.845)}};let u=0;for(const b of p)v(u,b-.05),u=b+.05;v(u,l);const r=.99,h=o.H-.09,i=c+.21,w=b=>n(b*o.len/f(r),h-.085,0),y=b=>n(b,i-.085,r);e.soffit.quad(w(0),y(0),y(f(r)),w(f(r)));for(let b=0;b<17;b++){const g=f(r)/17,z=S=>.038*(1-Math.cos(S*Math.PI/3));for(let S=0;S<6;S++){const M=(b+S/6)*g,m=(b+(S+1)/6)*g,x=z(S),k=z(S+1),A=n(M*o.len/f(r),h+x,0),G=n(m*o.len/f(r),h+k,0),q=n(m,i+k,r),P=n(M,i+x,r);e.eaveClay.quad(A,G,q,P);const T=n(M,i+x-.032,r),E=n(m,i+k-.032,r);e.eaveClay.quad(E,T,P,q),e.painted.quad(y(m),y(M),T,E),!b&&!S&&e.painted.quad(y(M),w(M),A,P),b===16&&S===5&&e.painted.quad(w(m),y(m),q,G)}}}function Uh(e,o,t){const n=cn(o),s=o.len;if(s<2.4)return;const a=Math.max(1,Math.floor((s-.6)/2.7)),c=s/a,l=hi.some(({facade:d})=>[o.p,o.q].every(([p,v])=>d.some(([u,r])=>Math.hypot(p-u,v-r)<.001))),f=o.H>4.5;for(let d=0;d<a;d++){const p=c*(d+.5),v=t(),u=v<.62&&t()<.55;if(!l&&v<.62?(An(e,n,p,.8,1,2),u?(Go(e,n,p-.41,p-.01,1.01,1.99,.03,e.shutterG),Go(e,n,p+.01,p+.41,1.01,1.99,.03,e.shutterG)):(Go(e,n,p-.98,p-.56,1.01,1.99,0,e.shutterG),Go(e,n,p+.56,p+.98,1.01,1.99,0,e.shutterG))):!l&&v<.8&&(An(e,n,p,.5,1.45,1.95),Sa(e,n,p,.5,1.45,1.95,.1)),f&&t()<.85){const r=t()<.5;ji(o.p,o.q)||(An(e,n,p,.8,3.55,4.75),r?(Go(e,n,p-.98,p-.56,3.56,4.74,0,e.shutterG),Go(e,n,p+.56,p+.98,3.56,4.74,0,e.shutterG)):(Go(e,n,p-.41,p-.01,3.56,4.74,.03,e.timber),Go(e,n,p+.01,p+.41,3.56,4.74,.03,e.timber)))}t()<.3&&Li(e,n,p+.9,.3)}s>3&&t()<.6&&Ic(e,n,s-.25,o.H)}function Hh(e,o,t,n,s){e.stucco.obox(o,t,1,0,.6,.48,n,n+s),e.painted.obox(o,t,1,0,.7,.58,n+s,n+s+.06);for(const a of[-1,1])e.painted.obox(o+a*.24,t,1,0,.1,.4,n+s+.06,n+s+.3);e.terra.obox(o,t,1,0,.8,.66,n+s+.3,n+s+.36),e.roof.obox(o,t,1,0,.74,.6,n+s+.36,n+s+.44)}function Oh(e,o,t,n){An(e,o,t,.85,n+.1,n+2.15),o(e.painted,t-.85,t+.85,0,.55,n-.1,n),o(e.ironB,t-.85,t+.85,.5,.54,n+.92,n+.96);for(let s=t-.82;s<=t+.83;s+=.11)o(e.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(e.ironB,t-.86,t-.84,0,.54,n+.92,n+.96),o(e.ironB,t+.84,t+.86,0,.54,n+.92,n+.96)}function $h(e,o,t,n,s,a){o(e.ironB,t-.015,t+.015,0,.26,n+.33,n+.36),o(e.ironB,t-.04,t+.04,0,.02,n+.2,n+.42),o(e.lantern,t-.07,t+.07,.17,.31,n,n+.28),o(e.ironB,t-.095,t+.095,.145,.335,n+.28,n+.33),o(e.ironB,t-.05,t+.05,.19,.29,n+.33,n+.38),o(e.ironB,t-.08,t+.08,.16,.32,n-.04,n);const c=a.p[0]+a.d[0]*t+a.n[0]*.24,l=a.p[1]+a.d[1]*t+a.n[1]*.24;s.push({x:c,y:n+.14,z:l,hanging:!1})}function Yh(e,o,t,n,s,a){const{at:c,y:l}=na.lamp,f=l-.12,d=l+.27,p=cn(o),v=(m,x,k)=>[o.p[0]+o.d[0]*(c+m)+o.n[0]*x,k,o.p[1]+o.d[1]*(c+m)+o.n[1]*x],[u,,r]=v(0,a,f);p(e.ironB,c-.05,c+.05,0,.025,f-.32,f-.035),p(e.ironB,c-.014,c+.014,.022,a+.012,f-.109,f-.085);const h=[[.018,-.29],[a-.16,-.2],[a-.04,-.13],[a,-.16],[a-.025,-.22],[a-.076,-.2],[a-.056,-.17]].map(([m,x])=>new a0(...v(0,m,f+x)));Ke.push(new T1(new Ks(h),24,.011,6,!1)),Ke.push(Zo([[.016,0],[.025,.015],[.025,.057],[.044,.079]],u,f-.104,r));const i=new qt,w=(m,x)=>[v(-m,a-m,x),v(m,a-m,x),v(m,a+m,x),v(-m,a+m,x)],y=w(.079,f),b=w(.142,d),g=w(.167,d+.03),z=w(.063,d+.164);for(let m=0;m<4;m++){const x=(m+1)%4;i.quad(y[m],y[x],b[x],b[m]),e.ironB.quad(g[m],g[x],z[x],z[m]);const k=new k2(new a0(...y[m]),new a0(...b[m]));Ke.push(new T1(k,1,.012,6,!1))}for(const[m,x,k]of[[.092,f-.026,f],[.17,d,d+.03],[.066,d+.164,d+.195]])p(e.ironB,c-m,c+m,a-m,a+m,x,k);Ke.push(Zo([[.035,0],[.034,.01],[.013,.026],[0,.04]],u,d+.195,r));const S=new $t(i.build(),At({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:_o},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));S.name="elena-corner-frost",S.receiveShadow=!0;const M=new $t(Zo([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],u,f,r,12),n.ceramicWhite);M.name="elena-corner-unlit-globe",t.add(S,M),s.push({x:u,y:f+.11,z:r,hanging:!1})}function Xh(e,o,t,n){const s=cn(o),a=o.len;if(a<1.4)return;const c=Math.max(1,Math.floor((a-.6)/2.5)),l=a/c,f=o.H>4.5;for(let d=0;d<c;d++){const p=l*(d+.5),v=t();if(v<.42?(An(e,s,p,.95,.85,1.95),t()<.6&&(Go(e,s,p-.46,p-.01,.86,1.94,.008),Go(e,s,p+.01,p+.46,.86,1.94,.008)),Sa(e,s,p,.95,.85,1.95,.26),t()<.5&&Li(e,s,p+.85,.32)):v<.62?Nh(e,s,p,t()<.5?1:1.4,t):v<.78&&(An(e,s,p,.6,1.25,1.85),Sa(e,s,p,.6,1.25,1.85,.12)),o.kind==="pool"&&v<.78&&t()<.6&&Lh(e,o,p-Math.min(1,l*.42),p+Math.min(1,l*.42),2.45,1.15),f&&o.kind==="pool"&&t()<.5)jh(e,o,p,3.3,Math.min(1.9,l*.8));else if(f){const u=t();if(u<.55){An(e,s,p,.9,3.55,4.85);const r=Lr(t)*1.3+.15,h=Lr(t)*1.3+.15;Cr(e,o,p-.58,.46,3.55,4.85,Math.PI-r,1),Cr(e,o,p+.58,.46,3.55,4.85,h,1)}else u<.75?Oh(e,s,p,3.3):u<.85&&(An(e,s,p,.9,3.55,4.85),Go(e,s,p-.46,p-.01,3.56,4.84,.06),Go(e,s,p+.01,p+.46,3.56,4.84,.06))}d%3===1&&t()<.7&&$h(e,s,Math.min(a-.3,p+l*.5),2.25,n,o)}a>3&&t()<.75&&Ic(e,s,.25,o.H),a>7&&t()<.5&&Ic(e,s,a-.25,o.H)}function Lr(e){return e()}function jr(e,o){const t=cn(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function s1(e,o,t=1){const s=Math.max(.7,Math.min(2.2,t)),a=(.55+s)*.4,c=o.H-.06,l=(h,i)=>[o.p[0]+o.d[0]*h+o.n[0]*i,o.p[1]+o.d[1]*h+o.n[1]*i],f=l(-.05,.55),d=l(o.len+.05,.55),p=l(o.len+.05,-s),v=l(-.05,-s),u=Math.hypot(.55+s,a);e.roof.quadUV([f[0],c,f[1]],[d[0],c,d[1]],[p[0],c+a,p[1]],[v[0],c+a,v[1]],[0,0],[o.len+.1,0],[o.len+.1,u],[0,u]),e.soffit.quad([d[0],c-.05,d[1]],[f[0],c-.05,f[1]],[v[0],c+a-.05,v[1]],[p[0],c+a-.05,p[1]]),e.soffit.quad([f[0],c-.05,f[1]],[d[0],c-.05,d[1]],[p[0],c+a-.05,p[1]],[v[0],c+a-.05,v[1]]);const r=cn(o);for(let h=.18;h<o.len-.1;h+=.5)r(e.timberDark,h-.04,h+.04,0,.55-.12,c-.13,c-.05);r(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,c-.12,c-.02),r(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,c-.025,c+.06);{const[h,i]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let w=.1;w<0;w+=.21){const y=new Eo(.036,.04,.05,12,1,!1);y.rotateX(Math.PI/2),y.rotateY(Math.atan2(o.n[0],o.n[1])),y.translate(h+o.d[0]*w-o.n[0]*.028,c+.018,i+o.d[1]*w-o.n[1]*.028),Rs.push(y)}}r(e.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,c+a),r(e.terra,-.06,o.len+.06,-s-.12,-s+.1,c+a-.02,c+a+.07),r(e.terra,-.06,o.len+.06,-s-.08,-s+.06,c+a+.07,c+a+.12);for(const h of[-.05,o.len+.05]){const i=l(h,.55),w=l(h,-s);e.stucco.quad([i[0],c-.05,i[1]],[w[0],c-.05,w[1]],[w[0],c+a-.03,w[1]],[i[0],c-.03,i[1]]),e.stucco.quad([i[0],c-.03,i[1]],[w[0],c+a-.03,w[1]],[w[0],c-.05,w[1]],[i[0],c-.05,i[1]])}}function Xn(e,o,t,n,s,a,c,l){const f=new Ln;f.moveTo(-t,n),f.lineTo(-a,n),f.lineTo(-a,c),f.absarc(0,c,a,Math.PI,0,!0),f.lineTo(a,n),f.lineTo(t,n),f.lineTo(t,s),f.lineTo(-t,s),f.lineTo(-t,n);const d=new es(f,{depth:l,bevelEnabled:!1,curveSegments:28}),[p,v]=i0(e,o,0),u=new Xe().makeBasis(new a0(e.az,0,-e.ax),new a0(0,1,0),new a0(e.ax,0,e.az));return u.setPosition(p,0,v),d.applyMatrix4(u),d}function Nt(e,o,t,n,s,a,c,l){const[f,d]=i0(o,(t+n)/2,(s+a)/2);e.obox(f,d,o.ax,o.az,n-t,a-s,c,l)}function Zh(e){const o=new qt,t=new lo;t.name="architecture";const n=new qt,s={stucco:new qt,painted:new qt,glass:new qt,timber:new qt,timberDark:new qt,ironG:new qt,ironB:new qt,terra:new qt,eaveClay:new qt,roof:new qt,lantern:new qt,ceramic:new qt,rubber:new qt,soffit:new qt,pane:new qt,awning:new qt,shutterG:new qt,coir:new qt,hose:new qt},a=[],c=[],l=[],f=[],d=Jt(We.origin,We.along),p=[];Ke=[],Rs=[];const v=Ch();for(const O of hl)v.push([fo(O)]);v.push([fo(Eh)]);const u=z1.filter(O=>!O.passage||O.passage==="Calle Elena covered walkway").map(O=>[fo(O.ring),...O.holes.map(fo)]);let r=[];try{r=hc.difference(hc.union(u[0],...u.slice(1)),...v)}catch(O){console.warn("pilot: clipping failed",O),r=u.map(Y=>Y)}const h=(O,Y)=>{for(const K of z1)if(Ce(O,Y,K.ring)){const e0=Zn(K.id)/4294967296;return K.floors>=2?5.75+e0*.5:K.floors===1?3.15+e0*.3:2.6}return 5.9};for(const O of r){const Y=O[0];if(Math.abs(mo(Y))<1.5)continue;let K=0,e0=0;for(const S0 of Y)K+=S0[0],e0+=S0[1];K/=Y.length,e0/=Y.length;let m0=h(K,e0);if(!Ce(K,e0,Y)){const S0=Y[0],w0=Y[1];m0=h((S0[0]+w0[0])/2+.01,(S0[1]+w0[1])/2+.01)}s.stucco.seed=Zn(String(K.toFixed(1)))%997/997;const X=gt(Zn(K.toFixed(1)+"/"+e0.toFixed(1)))()<.62,d0=O.map((S0,w0)=>{const y0=S0.slice(0,-1),k0=mo(y0);return(w0===0?k0>0:k0<0)?y0:y0.slice().reverse()});for(const S0 of d0)for(let w0=0;w0<S0.length;w0++){const y0=S0[w0],k0=S0[(w0+1)%S0.length],$0=k0[0]-y0[0],L0=k0[1]-y0[1],st=Math.hypot($0,L0);if(st<.05)continue;const ot=[$0/st,L0/st],B0=[ot[1],-ot[0]],[tt,wt]=kt(He,(y0[0]+k0[0])/2,(y0[1]+k0[1])/2),xt=tt>-2&&tt<32&&Math.abs(wt)<12?n:s.stucco,Bt=ji(y0,k0),Tt=Wi(y0,k0),K0=Dh(y0,k0);K0?Gh(s,{p:y0,d:ot,n:B0,len:st,H:m0},K0,c):Bt?Bh(s,{p:y0,d:ot,n:B0,len:st,H:m0},Bt==="loggia"):Tt!=="traced"&&xt.quad([k0[0],-.02,k0[1]],[y0[0],-.02,y0[1]],[y0[0],m0,y0[1]],[k0[0],m0,k0[1]],0,-.02);const at=(y0[0]+k0[0])/2+B0[0]*.5,ut=(y0[1]+k0[1])/2+B0[1]*.5;if(fl(at,ut))continue;let lt="back";for(const R0 of Fo)On(R0,at,ut).d<R0.front+.6&&(lt="lane");at>Zt.x0&&at<Zt.x1&&ut>Zt.z0&&ut<Zt.z1&&(lt="pool");{const R0=ut>68?yc:bc,Z0=R0[0]-at,et=R0[1]-ut,yt=Math.hypot(Z0,et);lt==="back"&&yt<30&&(Z0*B0[0]+et*B0[1])/yt>.55&&st>2.5&&(lt="pool")}const pt=xo(uo[0],at,ut,.6)||xo(uo[1],at,ut,.8)||xo(uo[3],at,ut,.8);pt&&(lt="back");const Rt=V2(at,ut)||Tt==="traced"?Xo([...Object.values(s).map(R0=>R0.idx),Ke,Rs,c]):void 0,n0={p:y0,q:k0,d:ot,n:B0,len:st,H:m0,kind:lt};let z0=.2;{const R0=(y0[0]+k0[0])/2,Z0=(y0[1]+k0[1])/2;for(;z0<8&&Ce(R0-B0[0]*z0,Z0-B0[1]*z0,Y);)z0+=.2}if(lt==="back"&&!pt&&S0===d0[0]&&st>2.4){const R0=(y0[0]+k0[0])/2+B0[0]*1.6,Z0=(y0[1]+k0[1])/2+B0[1]*1.6;let yt=R0>u1.x0-12&&R0<u1.x1+12&&Z0>u1.z0-12&&Z0<u1.z1+12&&!Wr(r,R0,Z0);for(const fe of uo)xo(fe,R0,Z0,.6)&&(yt=!1);yt&&Uh(s,n0,gt(Zn("b"+y0[0].toFixed(2)+","+y0[1].toFixed(2))))}if(lt==="lane"||lt==="pool"){const R0=gt(Zn(y0[0].toFixed(2)+","+y0[1].toFixed(2))),Z0=K0?Xo([...Object.values(s).map(et=>et.idx),Ke,c]):void 0;Xh(s,n0,R0,c),Z0==null||Z0(),R0()<.35&&st>2&&l.push({p:y0,q:k0,n:B0,top:Math.min(m0,3.2),hidden:!!K0})}w0<0||S0!==d0[0]||(Tt?jr(s,n0):X||lt==="lane"||lt==="pool"?st>.8&&s1(s,n0,z0/2-.05):Bt==="loggia"?Vh(s,n0):st>.3&&jr(s,n0)),Rt==null||Rt()}if(X&&Math.abs(mo(Y))>28&&Ce(K,e0,Y)){const S0=gt(Zn("ch"+K.toFixed(1))),w0=K+(S0()-.5)*1.5,y0=e0+(S0()-.5)*1.5;Ce(w0,y0,Y)&&Hh(s,w0,y0,m0-.1,1.7+S0()*.5)}try{s.painted.horizontal(d0[0],m0,!0,void 0,d0.slice(1))}catch{}}const i=zt,w=6.15,y=Do;s.painted.horizontal(ye(i,0,y,-Lt-.26,Lt+.26),Pn,!1),Nt(s.stucco,i,0,y,-Lt-.3,Lt+.3,Pn,w);const{risers:b,rampLength:g,rampAcross:z}=to.level,S=(O,Y,K,e0)=>{const m0=ye(i,O,Y,K,e0);for(let X=0;X<4;X++){const[d0,S0]=m0[X],[w0,y0]=m0[(X+1)%4];s.terra.quad([d0,0,S0],[d0,Mt,S0],[w0,Mt,y0],[w0,0,y0])}s.terra.horizontal(m0,0,!1)};S(b[2]+.04,y,-Lt,z[0]),S(to.level.rampLength,y,z[0],Lt),S(De.a0,De.a1,-De.hw,De.hw);const M=Mt/b.length;for(let O=0;O<2;O++){const Y=b[O];Nt(s.painted,i,Y,b[O+1],-Lt,z[0],0,(O+1)*M-.03),Nt(s.terra,i,Y+.04,b[O+1],-Lt,z[0],(O+1)*M-.03,(O+1)*M),Nt(s.painted,i,Y,Y+.04,-Lt,z[0],(O+1)*M-.03,(O+1)*M+.004)}Nt(s.painted,i,b[2],b[2]+.04,-Lt,z[0],0,Mt+.004);{const O=z[0],Y=Lt,K=i0(i,0,O),e0=i0(i,0,Y),m0=i0(i,g,O),X=i0(i,g,Y);s.rubber.quad([K[0],.005,K[1]],[e0[0],.005,e0[1]],[X[0],Mt,X[1]],[m0[0],Mt,m0[1]]),s.painted.quad([K[0],0,K[1]],[m0[0],0,m0[1]],[m0[0],Mt,m0[1]],[K[0],.005,K[1]])}const m=[];m.push(Xn(i,-.3,Lt+.3,0,w,Lt-.05,1.72,.3)),m.push(Xn(i,y-.3,Lt+.3,Mt-.01,w,1.15,Mt+1.42,.32));for(const[O,Y]of[[y-.36,y-.3],[y+.02,y+.08]])for(const K of[-1,1]){const e0=K<0?-Lt:1.15,m0=K<0?-1.15:Lt;Nt(s.painted,i,O,Y,e0,m0,Mt+1.37,Mt+1.45),s.painted.horizontal(ye(i,O,Y,e0,m0),Mt+1.37,!1)}for(const O of[-1,1])Nt(s.painted,i,y-.36,y+.08,O*1.15-.04,O*1.15+.04,Mt+1.37,Mt+1.45);for(const O of[-1,1])Nt(s.painted,i,-.36,-.28,O*(Lt-.05),O*(Lt+.3),1.67,1.75);const x=De;Nt(s.stucco,i,x.a0,x.a1+.3,-x.hw-.3,-x.hw,0,3.4);const k=(O,Y,K,e0,m0,X,d0)=>{const S0=m0>0?Math.min(K,x.a1-.205):K;Nt(O,i,Y,S0,x.hw-m0,x.hw-e0,X,d0),X>0&&O.horizontal(ye(i,Y,S0,x.hw-m0,x.hw-e0),X,!1)},A=.165;k(s.stucco,x.a0,x.a1+.3,-.3,-A,0,3.4);let G=x.a0;for(const[O,Y,K,e0]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const m0=O-Y,X=O+Y;k(s.stucco,G,m0,-A,0,0,3.4),k(s.terra,m0,X,-A,0,0,Mt+.04);const d0=new Ln;d0.moveTo(-Y,K),d0.quadraticCurveTo(0,K+2*e0,Y,K),d0.lineTo(Y,3.4),d0.lineTo(-Y,3.4),d0.closePath();const S0=new es(d0,{depth:A,bevelEnabled:!1,curveSegments:16}),[w0,y0]=i0(i,O,x.hw);S0.applyMatrix4(new Xe().makeBasis(new a0(i.ax,0,i.az),new a0(0,1,0),new a0(i.cx,0,i.cz)).setPosition(w0,0,y0)),m.push(S0);for(let k0=0;k0<8;k0++){const $0=1.38+.084*k0;k(s.ceramic,O-.04,O+.04,-A,-A+.012,$0,$0+.081)}G=X}k(s.painted,11.4,12.16,0,.07,2.52,2.63),k(s.painted,11.36,12.17,0,.1,2.63,2.68),k(s.stucco,G,12.33,-A,0,0,3.4),k(s.stucco,12.71,x.a1+.3,-A,0,0,3.4),k(s.stucco,12.33,12.71,-A,0,0,.82),k(s.stucco,12.33,12.71,-A,0,2.46,3.4),k(s.timberDark,12.33,12.71,-A,-.12,.82,2.46),Sa(s,k,12.52,.38,.85,2.43,.095,!0);const q=i1.opening/2+i1.pierWidth/2,P=.075,T=q-i1.pierWidth/2,E=(T+P)/2,R=Mt+2,W=R-Mt-.06,D=W/2,_=x.a1;for(const O of[-q,0,q]){const Y=O===0?P:i1.pierWidth/2;Nt(s.painted,i,_-.13,_+.13,O-Y,O+Y,Mt,R),Nt(s.painted,i,_-.17,_+.17,O-Y-.04,O+Y+.04,R-.055,R)}const L=(O,Y,K,e0,m0,X)=>{const d0=S0=>{const w0=Math.abs(S0),y0=w0<e0?w0/e0:1+(w0-e0)/(K-e0);return m0+X*(.74-.26*Math.cos(y0*Math.PI))};for(const S0 of[!1,!0]){const w0=new Ln,y0=S0?.36:.28;w0.moveTo(-K,S0?d0(-K)-.044:m0);for(let st=1;st<=24;st++){const ot=K*(st/12-1);w0.lineTo(ot,S0?d0(ot)-.044:m0)}for(let st=24;st>=0;st--){const ot=K*(st/12-1);w0.lineTo(ot,d0(ot)-(S0?0:.044))}w0.closePath();const k0=new es(w0,{depth:y0,bevelEnabled:!1}),[$0,L0]=i0(i,O-y0/2,Y);k0.applyMatrix4(new Xe().makeBasis(new a0(-i.cx,0,-i.cz),new a0(0,1,0),new a0(i.ax,0,i.az)).setPosition($0,0,L0)),m.push(k0)}};L(_,0,x.hw,E,R,.16);for(const O of[-1,1]){const Y=O*E,K=(T-P)/2,e0=Y-.0425,m0=Y+.0425,X=R+.014;Nt(s.ironB,i,_-.151,_-.138,e0,m0,X,X+.08),s.ironB.horizontal(ye(i,_-.151,_-.138,e0,m0),X,!1);const d0=(y0,k0,$0,L0)=>Nt(s.ironB,i,_-k0,_+k0,Y+y0-k0,Y+y0+k0,Mt+$0,Mt+L0);for(const y0 of[-1,1]){d0(y0*(K-.02),.019,.05,W);const k0=y0*(K-.02)*.63;d0(k0,.011,.05,D-.042),d0(k0,.011,D+.042,W);const[$0,L0]=i0(i,_,Y+k0),st=new cs(.045,.01,6,16);st.rotateY(Math.atan2(-i.cz,i.cx)).translate($0,Mt+D,L0),Ke.push(st),d0(y0*(K-.02)*.31,.009,.05,W);for(const ot of[-1,1]){const B0=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([tt,wt])=>{const[xt,Bt]=i0(i,_,Y+y0*tt);return new a0(xt,Mt+D+ot*wt,Bt)});Ke.push(new T1(new Ks(B0),14,.007,5,!1))}}d0(0,.01,.05,W);const S0=Y+O*(K-.02),w0=Y-O*(K-.055);Nt(s.ironB,i,_-.041,_+.029,w0-.05,w0+.05,Mt+D-.15,Mt+D+.025);for(const y0 of[.17,W-.405]){Nt(s.ironB,i,_-.031,_+.031,S0-.049,S0+.049,Mt+y0,Mt+y0+.045);const[k0,$0]=i0(i,_-.028,S0);Ke.push(Zo([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],k0,Mt+y0-.02,$0,10))}for(const y0 of[.05,W-.045])Nt(s.ironB,i,_-.034,_+.034,Y-K,Y+K,Mt+y0,Mt+y0+.045)}const C=$e,B=Mt+2.25;for(const O of[-1,1]){const Y=(m0,X,d0,S0,w0,y0,k0)=>Nt(m0,i,X,d0,O>0?S0:-w0,O>0?w0:-S0,y0,k0);Y(s.stucco,C.a0,C.a1+.3,C.hw,C.hw+.3,0,B),Y(s.painted,C.a0,C.a1+.3,C.hw-.04,C.hw+.34,B,B+.07),Y(s.painted,C.a0+.3,C.a1-.3,C.path,C.path+.1,Mt,Mt+.16);const K=i0(i,O>0?C.a0+.4:C.a1-.4,O*C.hw),e0=i0(i,O>0?C.a1-.4:C.a0+.4,O*C.hw);l.push({p:K,q:e0,n:[-i.cx*O,-i.cz*O],top:B+.05});for(let m0=C.a0+.6;m0<C.a1-.4;m0+=.6){const[X,d0]=i0(i,m0,O*(C.path+C.hw)/2+O*.05);f.push({x:X,z:d0,nx:i.cx*O,nz:i.cz*O,width:C.hw-C.path-.12,lane:"garden",s:m0})}}for(const O of[-1,1]){const Y=(m0,X,d0,S0,w0,y0,k0)=>Nt(m0,i,X,d0,O>0?S0:-w0,O>0?w0:-S0,y0,k0);Y(s.stucco,x.a0,x.a1+.3,x.hw,x.hw+.3,3.4,6.14),Y(s.painted,x.a0,x.a1+.32,x.hw-.025,x.hw+.32,6.14,6.22),Y(s.stucco,x.a1+.1,x.a1+.3,x.hw+.3,C.hw,0,6.14),Y(s.painted,x.a1+.08,x.a1+.32,x.hw+.32,C.hw,6.14,6.22),Y(s.stucco,C.a0,C.a1+.3,C.hw,C.hw+.3,B+.07,6.14),Y(s.painted,C.a0,C.a1+.3,C.hw-.025,C.hw+.32,6.14,6.22);const K=x.a1-(O>0?.98:1.38),e0=O>0?3.63:3.82;Y(s.timberDark,K-.44,K+.44,x.hw-.055,x.hw,e0,5.25);for(let m0=0;m0<2;m0++){const X=K-.395+.405*m0;Y(s.shutterG,X,X+.385,x.hw-.071,x.hw-.055,e0+.04,5.21)}Y(s.terra,K-.5,K+.5,x.hw-.2,x.hw,e0-.065,e0),s.painted.horizontal(ye(i,K-.5,K+.5,O*x.hw,O*(x.hw-.2)),e0-.065,!1);for(let m0=-4;m0<=4;m0++)Y(s.ironB,K+m0*.11-.009,K+m0*.11+.009,x.hw-.168,x.hw-.15,e0,e0+.88);Y(s.ironB,K-.46,K+.46,x.hw-.18,x.hw-.14,e0+.88,e0+.915);for(const m0 of[K-.46,K+.44])Y(s.ironB,m0,m0+.02,x.hw-.14,x.hw,e0+.88,e0+.915)}{const K=(e0,m0,X,d0,S0,w0)=>Nt(e0,i,27.85-d0,27.85+d0,-.52+m0,-.52+X,S0,w0);for(const e0 of[-1,1]){const m0=e0*.575;K(s.painted,Math.min(.99*e0,1.54*e0),Math.max(.99*e0,1.54*e0),.14,0,2.56);for(let X=-3;X<=3;X++){const d0=m0+X*.135;K(s.ironB,d0-.013,d0+.013,.017,.04,2.3)}for(const X of[.04,2.26])K(s.ironB,m0-.415,m0+.415,.021,X,X+.04);if(e0<0)for(let X=0;X<6;X++){const d0=m0-.405+X*.135;Nt(s.timber,i,27.85+.028,27.85+.075,-.52+d0,-.52+d0+.133,0,2.3)}}K(s.painted,-.16,.16,.14,0,2.3),K(s.painted,-.99,.99,.14,2.3,2.56),L(27.85,-.52,1.27,.575,2.56,.16),Nt(s.painted,i,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Nt(s.stucco,i,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const H=z1.find(O=>O.id==="6265201UF1366N_part2");if(H){const[O,Y]=[...H.ring].sort((ot,B0)=>kt(i,...ot)[0]-kt(i,...B0)[0]).slice(0,2).sort((ot,B0)=>kt(i,...ot)[1]-kt(i,...B0)[1]),K=Y[0]-O[0],e0=Y[1]-O[1],m0=Math.hypot(K,e0),X=m0/2,d0=Jt([(O[0]+Y[0])/2,(O[1]+Y[1])/2],[e0,-K]),S0=(ot,B0,tt,wt,xt,Bt,Tt)=>Nt(ot,d0,B0,tt,wt,xt,Bt,Tt),w0=2.17,y0=1.08,k0=4.22,$0=5.7,L0=6.06,st=2.2;m.push(Xn(d0,0,X,0,k0,y0,w0,.32)),S0(s.stucco,.32,st,-X,X,w0+y0,L0),s.soffit.horizontal(ye(d0,.32,st,-y0,y0),w0+y0,!1),S0(s.painted,0,.32,-X,X,$0,L0),S0(s.painted,-.035,.32,-.083,.083,k0,$0),S0(s.painted,-.055,0,-X,X,$0,$0+.07),S0(s.painted,-.052,0,-X,X,k0-.1,k0),S0(s.ironB,-.065,0,-.054,.054,3.55,3.92),S0(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),S0(s.pane,-.342,-.158,-.092,.092,3.51,3.83),S0(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),S0(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const ot of[-.092,.092])S0(s.ironB,-.353,-.329,ot-.012,ot+.012,3.51,3.83);for(const ot of[-1,1]){const B0=(tt,wt,xt,Bt,Tt,K0,at)=>S0(tt,wt,xt,ot>0?Bt:-Tt,ot>0?Tt:-Bt,K0,at);B0(s.stucco,.32,st,y0,X,0,w0+y0),B0(s.painted,0,.32,X-.16,X,k0,$0),B0(s.timberDark,.12,.32,.083,X-.16,k0,$0);for(let tt=0;tt<3;tt++){const wt=(X-.3)/3,xt=.12+tt*wt;if(tt===2){B0(s.timberDark,.065,.12,xt,xt+wt-.035,k0+.06,$0-.065);for(let Bt=0;Bt<18;Bt++){const Tt=k0+.092+.074*Bt;B0(s.timber,.043,.065,xt+.023,xt+wt-.058,Tt,Tt+.042)}}else B0(s.glass,.1,.12,xt,xt+wt-.035,k0+.06,$0-.065);tt<2&&B0(s.timberDark,.085,.1,xt,xt+wt-.035,k0+.67,k0+.703)}}for(const ot of[-1,1]){const B0=ot<0?-X+.16:.083,tt=ot<0?-.083:X-.16;S0(s.painted,-.075,.12,B0,tt,k0,k0+.045),s.painted.horizontal(ye(d0,-.075,0,B0,tt),k0,!1)}for(let ot=0;ot<16;ot++){const[B0,tt]=i0(d0,-.589,(ot-7.5)*m0/16),wt=new cs(.074,.012,5,9,Math.PI);wt.rotateY(Math.atan2(-d0.cz,d0.cx)).translate(B0,L0-.081,tt),Rs.push(wt)}s1(s,{p:Y,d:[-d0.cx,-d0.cz],n:[-d0.ax,-d0.az],len:m0,H:L0},1.7)}Nt(s.painted,i,C.a1-.032,C.a1+.232,-1.7,C.hw,B,B+.055),S(C.a0,C.a1+.3,-1.7,C.hw),Nt(s.painted,i,C.a1,C.a1+.2,-1.7,C.hw,Mt,B),l.push({p:i0(i,x.a0+.2,x.hw),q:i0(i,x.a1-.2,x.hw),n:[-i.cx,-i.cz],top:3.4}),l.push({p:i0(i,x.a1-.2,-x.hw),q:i0(i,x.a0+.2,-x.hw),n:[i.cx,i.cz],top:3.4});const N=[],V=[],U=new qt,J=new qt,c0=(O,Y,K,e0)=>{const[m0,X]=i0(i,O,Y),d0=new a0(-Math.sign(Y)*i.cx,0,-Math.sign(Y)*i.cz),S0=new Un().setFromUnitVectors(new a0(0,1,0),d0),w0=Zo([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);N.push(w0.applyQuaternion(S0).translate(m0,Mt+K,X)),N.push(new oa(e0,14,10).translate(m0+.045*d0.x,Mt+K,X+.045*d0.z))};for(const{side:O,along:Y,width:K,height:e0,bays:m0}of t1){const X=(L0,st,ot,B0,tt,wt,xt)=>Nt(L0,i,st,ot,O*Lt-Math.max(O*B0,O*tt),O*Lt-Math.min(O*B0,O*tt),Mt+wt,Mt+xt),d0=Y-K/2,S0=Y+K/2,w0=6.55,y0=xs/2,k0=m0[0]-y0,$0=m0[1]+y0;for(const[L0,st]of[[0,k0],[m0[0]+y0,d0-.1],[S0+.1,m0[1]-y0],[$0,w0-.44],[w0+.44,y]])X(s.painted,L0,st,-q1-.06,0,-Mt,2.65);X(U,k0,$0,-.025,.016,-.04,on),X(s.painted,d0-.1,S0+.1,-.3,0,e0+.08,2.65),s.painted.horizontal(ye(i,d0-.1,S0+.1,O*Lt,O*(Lt+.27)),Mt+e0+.08,!1),X(s.terra,d0-.1,S0+.1,-.26,-.025,0,on);for(const L0 of m0){const st=L0-y0,ot=L0+y0,B0=q1,tt=on;X(s.terra,st,ot,-B0-.04,-.025,0,tt);const wt=new Ln;wt.moveTo(-y0,2.1),wt.quadraticCurveTo(0,2.32,y0,2.1),wt.lineTo(y0,2.65),wt.lineTo(-y0,2.65),wt.closePath();const xt=new es(wt,{depth:B0+.05,bevelEnabled:!1,curveSegments:18}),[Bt,Tt]=i0(i,L0,O*Lt+Math.min(O,0)*(B0+.05));xt.applyMatrix4(new Xe().makeBasis(new a0(i.ax,0,i.az),new a0(0,1,0),new a0(i.cx,0,i.cz)).setPosition(Bt,Mt,Tt));const K0=new $t(xt,e.painted);K0.castShadow=K0.receiveShadow=!0,t.add(K0);const at=O>0&&L0===m0[1],ut=at?s.timberDark:s.timber,lt=(pt,It,Rt,n0,z0,R0,Z0)=>X(pt,L0+It,L0+Rt,n0-B0,z0-B0,tt+R0,tt+Z0);lt(s.timberDark,-y0,y0,-.07,-.015,0,2.14),lt(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const pt of[-1,1])lt(s.timberDark,pt*.438-.023,pt*.438+.023,-.016,.036,0,2.045),lt(ut,pt*.373-.036,pt*.373+.036,.007,.026,.02,1.98);for(const pt of[.02,.82,1.9])lt(ut,-.34,.34,.007,.026,pt,pt+.08);for(let pt=0;pt<6;pt++){const It=-.33+pt*.11,Rt=ut.seed;for(const[n0,z0]of[[.1,.82],[.9,1.9]])at&&(ut.seed=-(z0-n0)),lt(ut,It,It+.106,.008,.017,n0,z0);ut.seed=Rt}lt(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const pt of[-.11,0,.11]){const[It,Rt]=i0(i,L0+pt,O*(Lt+B0-.034));V.push(new Eo(.011,.011,.36,10).translate(It,Mt+tt+1.36,Rt));for(const Z0 of[1.19,1.53]){const[et,yt]=i0(i,L0+pt,O*(Lt+B0-.023));Ke.push(new oa(.017,10,6).translate(et,Mt+tt+Z0,yt))}const[n0,z0]=i0(i,L0,O*(Lt+B0-.051)),R0=new Un().setFromUnitVectors(new a0(0,1,0),new a0(i.ax,0,i.az));V.push(new Eo(.01,.01,.36,10).applyQuaternion(R0).translate(n0,Mt+tt+1.36+pt,z0))}if(c0(L0-.32,O*(Lt+B0-.025),tt+.86,.03),at)X(s.terra,L0-.307,L0+.307,-.82,-.203,tt,tt+.004);else{X(s.painted,L0-.37,L0+.37,-.82,-.14,tt,tt+.004);const pt=(It,Rt)=>{const n0=O*(Lt+Rt);J.horizontal(ye(i,It-.035,It+.035,n0-.035,n0+.035),Mt+tt+.006,!0,(z0,R0)=>{const[Z0,et]=kt(i,z0,R0);return[.5-O*(Z0-It)/.07,.5+O*(et-n0)/.07]})};for(let It=0;It<10;It++)pt(L0+(It-4.5)*.073,.18);for(const It of[-1,1])for(let Rt=1;Rt<=8;Rt++)pt(L0+It*.3285,.18+Rt*.073)}X(s.coir,L0-.29,L0+.29,-.81,-.22,tt+.004,tt+.019),X(s.painted,st,st+.022,-.46,-.38,1.16,1.25)}X(s.timberDark,d0-.1,S0+.1,-.25,-.19,on,e0+.08);for(const L0 of[d0-.1,S0])X(s.timberDark,L0,L0+.1,-.19,-.135,on,e0),X(s.timber,L0+.016,L0+.084,-.135,-.128,on,e0);X(s.timberDark,d0-.1,S0+.1,-.19,-.135,e0,e0+.08),X(s.timber,d0-.084,S0+.084,-.135,-.128,e0,e0+.064);for(const L0 of[d0,Y]){const st=L0+K/2;X(s.timberDark,L0+.004,st-.004,-.19,-.16,on+.004,e0);for(const[ot,B0]of[[.12,.79],[.9,e0-.1]]){const tt=(xt,Bt)=>{const Tt=L0+.06+xt,K0=st-.06-xt,at=ot+xt,ut=B0-xt,lt=(It,Rt)=>{const[n0,z0]=i0(i,It,O*(Lt+Bt));return[n0,Mt+Rt,z0]},pt=[lt(Tt,at),lt(K0,at),lt(K0,ut),lt(Tt,ut)];return O===1?pt.reverse():pt};let wt=tt(0,.16);for(const[xt,Bt]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const Tt=tt(xt,Bt);for(let K0=0;K0<4;++K0){const at=(K0+1)%4;(xt===.028||xt===.037?s.timber:s.timberDark).quad(wt[K0],wt[at],Tt[at],Tt[K0])}wt=Tt}s.timber.quad(wt[0],wt[1],wt[2],wt[3],L0,ot)}}for(const L0 of[-.042,.042])for(const st of[.24,.85,1.81]){const[ot,B0]=i0(i,Y+L0,O*(Lt+.154));N.push(Zo([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],ot,Mt+st-.03,B0,10))}c0(Y+O*(K/2-.042),O*(Lt+.16),.85,.021),X(s.painted,w0-.44,w0+.44,-.3,0,0,.97),X(s.painted,w0-.44,w0+.44,-.3,0,2.08,2.65),s.painted.horizontal(ye(i,w0-.44,w0+.44,O*Lt,O*(Lt+.17)),Mt+2.08,!1),X(s.terra,w0-.46,w0+.46,-.25,.065,.96,1),s.terra.horizontal(ye(i,w0-.46,w0+.46,O*Lt,O*(Lt-.065)),Mt+.96,!1),X(s.timberDark,w0-.44,w0+.44,-.25,-.17,1,2.08),Go(s,X,w0-.44,w0,1,2.08,-.16,s.timberDark),Go(s,X,w0,w0+.44,1,2.08,-.16,s.timberDark),X(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const L0 of[5.575,5.876])X(s.painted,L0,L0+.029,0,.019,.17,.45);for(const L0 of[.17,.422])X(s.painted,5.604,5.876,0,.019,L0,L0+.028);for(let L0=0;L0<10;L0++){const st=.198+.0224*L0;X(s.painted,5.604,5.876,.004,.014,st,st+.019)}}const g0=new $t(fs(V),e.ironGreen);g0.name="elena-door-grilles",g0.castShadow=g0.receiveShadow=!0,t.add(g0);const p0=new $t(fs(N),e.brass);p0.name="elena-brass-knobs",t.add(p0);const q0=to.signs[0],[F0,V0]=i0(i,Math.min(q0.along,g-q0.width/2-.05),Lt);p.push({x:F0,z:V0,y:Mt+q0.up,nx:-i.cx,nz:-i.cz,text:q0.text.join(" "),w:q0.width});const rt=to.hatch;Nt(s.painted,i,rt.along-rt.width/2,rt.along+rt.width/2,Lt-.025,Lt,rt.up-rt.height/2,rt.up+rt.height/2);const x0=new qt;ic(s,i,to.lantern.along,Pn,x0);const[nt,ht]=i0(i,to.lantern.along,0),E0=new $t(Zo([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],nt,Pn-.386,ht,16),e.ceramicWhite);E0.name="elena-unlit-globe",t.add(E0);{const O=i0(i,-.3,Lt+.3),Y=i0(i,-.3,-Lt-.3),K=Y[0]-O[0],e0=Y[1]-O[1],m0=Math.hypot(K,e0),X=[K/m0,e0/m0];s1(s,{p:O,d:X,n:[X[1],-X[0]],len:m0,H:w})}{const O=eo.gateway,Y=O.opening[1],K=O.thickness/2,e0=new Ln;e0.moveTo(-Y-.16,0),e0.lineTo(-Y,0),e0.lineTo(-Y,O.archSpring),e0.absellipse(0,O.archSpring,Y,O.archCrown-O.archSpring,Math.PI,0,!0,0),e0.lineTo(Y,0),e0.lineTo(Y+.16,0),e0.lineTo(Y+.16,O.top-.13),e0.quadraticCurveTo(0,O.top+.13,-Y-.16,O.top-.13);const m0=new es(e0,{depth:O.thickness,bevelEnabled:!1,curveSegments:24});m0.rotateY(Math.atan2(Ve.ax,Ve.az));const[X,d0]=i0(Ve,-K,0);m0.translate(X,0,d0),m.push(m0);const S0=new Ln,w0=O.top-.13;S0.moveTo(-.98,w0-.02),S0.quadraticCurveTo(0,w0+.27,.98,w0-.02),S0.lineTo(.98,w0+.065),S0.quadraticCurveTo(0,w0+.355,-.98,w0+.065);const y0=new es(S0,{depth:.42,bevelEnabled:!1,curveSegments:24}),[k0,$0]=i0(Ve,-.21,0);y0.rotateY(Math.atan2(Ve.ax,Ve.az)).translate(k0,0,$0),m.push(y0);for(const[K0,at,ut]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const lt=ut/2;Nt(s.ironB,Ve,K0-lt,K0+lt,at-lt,at+lt,0,.004),Nt(s.rubber,Ve,K0-lt+.011,K0+lt-.011,at-lt+.011,at+lt-.011,.004,.007),Nt(s.ironB,Ve,K0-.016,K0+.016,at-.04,at+.04,.007,.009)}for(const K0 of O.points){const at=kt(Ve,K0[0],K0[1])[1],ut=Math.sign(at),lt=(et,yt,fe,xe,de,Ct,Ut)=>Nt(et,Ve,yt,fe,Math.min(xe*ut,de*ut),Math.max(xe*ut,de*ut),Ct,Ut);lt(s.stucco,-K,K,Y+.15,Math.abs(at),0,O.height),lt(s.painted,-K-.025,K+.025,Y+.14,Math.abs(at),1.99,2.06);for(let et=0;et<=8;et++){const yt=-.9+.091*et,fe=et===0||et===8?.018:.009;lt(s.ironG,yt-fe,yt+fe,Y-.044,Y-.016,.045,1.99)}for(const et of[.045,.26,1.01,1.78,1.96])lt(s.ironG,-.92,-.15,Y-.05,Y,et,et+.032);for(const et of[.23,1.54])lt(s.ironB,-.22,-.1,Y-.06,Y+.04,et,et+.07);const pt=ut>0?1.36:1.15;lt(s.painted,.13,8.75,pt,pt+.18,0,ut>0?2.78:1.88),lt(s.painted,.13,8.75,pt-.025,pt+.205,1.87,1.94);const It=ut>0?2.55:1.02,Rt=ut>0?1.62:1.07;lt(s.timberDark,It,It+Rt,pt-.03,pt,.62,2.02);for(let et=0;et<28;et++)lt(s.timber,It,It+Rt,pt-.045,pt-.03,.63+et*.049,.67+et*.049);lt(s.painted,It-.065,It+Rt+.065,pt-.22,pt,.51,.6),lt(s.terra,It-.08,It+Rt+.08,pt-.24,pt,.6,.635);for(let et=0;et<=12;et++){const yt=It+Rt*et/12;lt(s.ironG,yt-.011,yt+.011,pt-.212,pt-.19,.63,2.07)}for(const et of[.7,1.46,2.04]){lt(s.ironG,It,It+Rt,pt-.22,pt-.18,et,et+.028);for(const yt of[It,It+Rt])lt(s.ironG,yt-.012,yt+.012,pt-.2,pt,et,et+.028)}for(const et of[1.3,2.2,4.7,5.6,6.5,7.4])lt(s.painted,et-.4,et+.4,.79,pt,0,.31),lt(s.coir,et-.36,et+.36,.84,pt-.05,.31,.32);const[n0,z0]=i0(Ve,.16,ut*1.01),[R0,Z0]=i0(Ve,.16,ut*2.38);l.push({p:[n0,z0],q:[R0,Z0],n:[-Ve.ax,-Ve.az],top:2.42,base:1.65})}const L0=ca.walls.find(K0=>K0.id==="elena-north-corner-patio-wall");for(let K0=0;K0<2;K0++){const at=L0.points[K0],ut=L0.points[K0+1],lt=Math.hypot(ut[0]-at[0],ut[1]-at[1]),pt=[(ut[0]-at[0])/lt,(ut[1]-at[1])/lt],It=[pt[1],-pt[0]],Rt={p:at,d:pt,n:It,H:L0.height},n0=cn(Rt);n0(s.stucco,K0===1?.012:-.12,lt,-L0.thickness,0,0,L0.height),n0(s.painted,-.14,lt+.14,-L0.thickness-.03,.04,L0.height,L0.height+.065);const z0=(R0,Z0=0)=>[at[0]+R0*pt[0]+Z0*It[0],at[1]+R0*pt[1]+Z0*It[1]];if(K0)Yh(s,Rt,t,e,c,na.lamp.out+L0.thickness/2);else{const{centre:R0,y:Z0,tileW:et,words:yt,gap:fe}=na.sign,[xe,de]=z0(R0-.04);p.push({x:xe,z:de,y:Z0,nx:It[0],nz:It[1],text:yt.join(" "),w:yt.join("").length*et+2*fe});const Ct=L0.doors[0],Ut=Math.hypot(Ct.at[0]-at[0],Ct.at[1]-at[1]);for(let ne=0;ne<10;ne++){const ue=Ut+Ct.width*(ne/10-.5);n0(s.timberDark,ue,ue+Ct.width/10-.003,0,.046,0,Ct.height)}n0(s.ironB,Ut-.07,Ut-.035,.04,.1,1.07,1.14)}for(const R0 of na.climbers.filter(Z0=>Z0.segment===K0))l.push({p:z0(R0.from),q:z0(R0.to),n:It,top:R0.base+R0.height-.17,base:R0.base,stemAt:K0===0?.36:void 0})}const st=We.doorWidth/2;Nt(s.painted,d,-2.5/2,We.wallWidth/2,-.09,.09,0,We.wallHeight+We.rise);const ot=s.painted.seed,B0=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const K0 of We.steps){Nt(s.painted,d,-K0.width/2,K0.width/2,K0.front,K0.back,0,K0.top-.02),Nt(s.painted,d,-K0.width/2+.001,K0.width/2-.001,K0.front+.002,K0.back-.001,K0.top-.02,K0.top-.003);for(let at=0;at<6;at++){const ut=K0.width*(at/6-.5);Nt(s.terra,d,ut,ut+K0.width/6-.004,K0.front,K0.back-.004,K0.top-.02,K0.top)}}s.painted.seed=ot,s.terra.seed=B0;{const{height:K0,ring:at}=We.bed,[ut,lt]=We.steps,[pt,It]=kt(d,at[0][0],at[0][1]),[Rt,n0]=kt(d,...i0(Ot,0,.92)),z0=lt.width/2,R0=ut.width/2+.14,Z0=-.18/2,et=(Ct,Ut)=>i0(d,Ct,Ut),yt=[et(z0,Z0),et(z0,lt.back),et(z0,ut.back),et(R0-.003,ut.back),et(R0-.003,n0-.003),et(Rt,n0-.003),et(Rt,Z0)],fe=(Ct,Ut,ne)=>s.painted.quad([Ut[0],ne,Ut[1]],[Ct[0],ne,Ct[1]],[Ct[0],K0,Ct[1]],[Ut[0],K0,Ut[1]]);fe(yt[1],yt[2],lt.top-.02);for(let Ct=2;Ct<yt.length-1;Ct++)fe(yt[Ct],yt[Ct+1],Ct===2?ut.top-.02:-.012);const xe=K0-.06,de=[et(R0+.035,It+.105),et(R0+.035,ut.back+.035),et(pt+.014,ut.back+.035),et(pt+.014,Z0-.11),et(Rt-.06,Z0-.11),et(Rt-.06,It+.105)];s.painted.horizontal(yt,K0,!0,void 0,[de]);for(let Ct=0;Ct<de.length;Ct++)fe(de[Ct],de[(Ct+1)%de.length],xe);s.coir.horizontal(de,xe)}{const{ring:K0,height:at}=We.eastPlanter,[,,[ut],[,lt],[pt]]=K0.map(([Ct,Ut])=>kt(d,Ct,Ut)),[It,Rt,n0]=We.steps,z0=-Rt.width/2,R0=-.18/2,Z0=(Ct,Ut)=>i0(d,Ct,Ut),et=pt+.12,yt=[Z0(z0,R0),Z0(z0,n0.front),Z0(z0,Rt.back-.004),Z0(z0,It.back),Z0(-It.width/2,It.back),Z0(ut,It.back),Z0(ut,lt+.03),Z0(ut-.009,lt+.009),Z0(ut-.03,lt),Z0(et,lt),Z0(et,-1.119),Z0(pt-.018,-1.119),Z0(pt-.018,R0),Z0(-2.5/2,R0)],fe=(Ct,Ut,ne)=>{for(let ue=0;ue<ne;ue++){const[Se,Ie]=Ct[ue],[ke,Ye]=Ct[(ue+1)%Ct.length],ho=Ut[ue]??-.012;ho>=at||s.painted.quad([Se,ho,Ie],[ke,ho,Ye],[ke,at,Ye],[Se,at,Ie])}};fe(yt,[n0.top,Rt.top-.02,Rt.top,It.top-.02],yt.length-1);const xe=[Z0(pt+.1,lt+.12),Z0(ut,lt+.12),Z0(ut,R0-.09),Z0(pt+.1,R0-.09)];s.painted.horizontal(yt,at,!0,void 0,[xe]);const de=at-.065;fe(xe,xe.map(()=>de),xe.length),s.coir.horizontal(xe,de)}{const K0=We.rise,at=K0+We.doorHeight,ut=st-.054,lt=ut-.077,pt=s.timberDark,It=pt.seed,Rt=(Ct,Ut,ne)=>{const[ue,Se]=i0(d,Ct,Ut);return[ue,ne,Se]},n0=[[K0+.009,K0+.124],[K0+.67,K0+.819],[at-.168,at-.079]];Nt(pt,d,-st,st,-.098,-.086,K0,at);for(const[Ct,Ut]of[[n0[0][1],n0[1][0]],[n0[1][1],n0[2][0]]]){const ne=Ut-Ct,ue=Mt+on+.1;pt.seed=-ne;for(let Se=0;Se<4;Se++){const Ie=lt*(Se*.5-1),ke=Ie+lt*.5,Ye=(Ze,Pe)=>[Se%2?.106-Ze:Ze,ue+(Se<2?Pe:ne-Pe)],ho=(Ze,Pe,Ms,Uo,j,F)=>pt.quadUV(Rt(Ze,Pe,Ct),Rt(Ze,Pe,Ut),Rt(Uo,j,Ut),Rt(Uo,j,Ct),Ye(Ms,0),Ye(Ms,ne),Ye(F,ne),Ye(F,0));ho(Ie,-.098,0,Ie+.005,-.108,.003),ho(Ie+.005,-.108,.003,ke-.005,-.108,.103),ho(ke-.005,-.108,.103,ke,-.098,.106)}}pt.seed=It;for(const Ct of[-1,1]){const Ut=(ne,ue,Se,Ie)=>Nt(pt,d,Ct>0?ne:-ue,Ct>0?ue:-ne,Se,-.097,K0,Ie);Ut(lt,ut,-.13,at-.079),Ut(ut+.009,st,-.125,at-.046),Ut(ut+.017,ut+.032,-.142,at-.061)}Nt(pt,d,-st,st,-.125,-.097,at-.046,at),Nt(pt,d,-ut-.032,ut+.032,-.142,-.097,at-.061,at-.046),pt.horizontal(ye(d,-ut-.032,ut+.032,-.142,-.098),at-.061,!1);for(const[Ct,Ut]of n0){const ne=(ue,Se,Ie,ke)=>pt.quadUV(Rt(-lt,Se,ue),Rt(-lt,ke,Ie),Rt(lt,ke,Ie),Rt(lt,Se,ue),[ue,0],[Ie,0],[Ie,2*lt],[ue,2*lt]);ne(Ct,-.098,Ct,-.124),ne(Ct,-.124,Ct+.007,-.13),ne(Ct+.007,-.13,Ut-.007,-.13),ne(Ut-.007,-.13,Ut,-.124),ne(Ut,-.124,Ut,-.098)}const z0=-ut+.041,R0=K0+.81;Nt(s.ironB,d,z0-.017,z0+.017,-.141,-.128,R0-.126,R0+.058),Nt(s.ironB,d,z0-.009,z0+.009,-.18,-.139,R0-.009,R0+.009),Nt(s.ironB,d,z0-.012,z0+.079,-.184,-.17,R0-.009,R0+.009);const[Z0,et]=i0(d,z0+.049,-.129),yt=new a0(-d.cx,0,-d.cz),fe=new Un().setFromUnitVectors(new a0(0,1,0),yt),xe=Zo([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Ke.push(xe.applyQuaternion(fe).translate(Z0,R0-.091,et));for(const Ct of[-st-We.frame.width,st])Nt(s.painted,d,Ct,Ct+We.frame.width,-.15,.1,0,2.36);Nt(s.painted,d,-st,st,-.15,.1,at,2.36),s.painted.horizontal(ye(d,-st,st,-.15,-.125),at,!1);const de=(Ct,Ut,ne,ue,Se)=>{const Ie=Ye=>{const ho=Ct*(Ye/8-1),Ze=.0275*(1+Math.cos(Math.PI*ho/Ct)),Pe=(Ms,Uo)=>{const[j,F]=i0(d,ho,Ms);return[j,Uo+Ze,F]};return[Pe(Ut-.06,ue),Pe(-Ut,ue),Pe(-Ut,ne),Pe(Ut-.06,ne)]};let ke=Ie(0);s.painted.quad(ke[0],ke[1],ke[2],ke[3]);for(let Ye=1;Ye<=16;Ye++){const ho=Ie(Ye);for(let Ze=Se?0:1;Ze<4;Ze++){const Pe=(Ze+1)%4;s.painted.quad(ke[Ze],ho[Ze],ho[Pe],ke[Pe])}ke=ho}s.painted.quad(ke[3],ke[2],ke[1],ke[0])};de(We.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),de(We.frame.copingHalfWidth,.205,2.34,2.395,!0)}const tt=ca.walls.find(K0=>K0.id==="cervantes-north-garden-wall-west"),[wt,xt]=tt.points,Bt=Jt(xt,[wt[0]-xt[0],wt[1]-xt[1]]),Tt=Math.hypot(wt[0]-xt[0],wt[1]-xt[1]);Nt(s.painted,Bt,0,Tt,-.11,.11,0,tt.height+Qt),Nt(s.painted,Bt,0,Tt,-.14,.14,tt.height+Qt,tt.height+Qt+.065);for(const K0 of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])l.push({p:i0(Bt,K0,-.13),q:i0(Bt,K0+2.12,-.13),n:[-Bt.cx,-Bt.cz],top:2.75,base:1.25});for(const K0 of[-.535,-.175])Nt(s.ironB,Ot,-1.015,-.665,K0-.175,K0+.175,0,.004),Nt(o,Ot,-1.004,-.676,K0-.164,K0+.164,.004,.006);po.forEach((K0,at)=>{const ut=Qt*(at+1)/po.length,[lt,pt,It,Rt]=ye(Ot,K0,po[at+1]??co,.02,.78),n0=(z0,R0,Z0=0)=>s.painted.quad([z0[0],Z0,z0[1]],[R0[0],Z0,R0[1]],[R0[0],ut,R0[1]],[z0[0],ut,z0[1]],0,Z0);n0(pt,lt),n0(Rt,It),n0(lt,Rt,Qt*at/po.length),at===po.length-1&&n0(It,pt),Nt(o,Ot,K0-.016,K0+.095,.01,.78,ut-.043,ut+.004)})}Ah(s,e,t,p,l);const b0=je,ft=6.05;Nt(s.stucco,b0,jo,So,-ge-.3,-ge,0,ft),Nt(s.stucco,b0,jo,So,ge,ge+.3,0,ft),Nt(s.painted,b0,jo,So,-ge,ge,$o,$o+.25),Nt(s.stucco,b0,jo,So,-ge-.3,ge+.3,ft-.2,ft),s.soffit.horizontal(ye(b0,jo,So,-ge,ge),$o,!1),m.push(Xn(b0,jo-.3,ge+.3,0,ft,ge-.1,Qt+1.48,.3)),m.push(Xn(b0,So-.3,ge+.3,0,ft,1.1,Qt+1.73,.3));{const[O,Y]=i0(b0,3.4,0);ic(s,b0,3.4,$o),a.push({x:O,y:$o-.39,z:Y}),c.push({x:O,y:$o-.39,z:Y,hanging:!0});const K=i0(b0,jo-.3,-ge-.3),e0=i0(b0,jo-.3,ge+.3),m0=e0[0]-K[0],X=e0[1]-K[1],d0=Math.hypot(m0,X),S0=[m0/d0,X/d0];s1(s,{p:K,d:S0,n:[-b0.ax,-b0.az],len:d0,H:ft});const w0=i0(b0,1.68,ge-.01);p.push({x:w0[0],y:Qt+1.74,z:w0[1],nx:-b0.cx,nz:-b0.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const y0 of[-1,1]){const k0=($0,L0,st,ot,B0,tt,wt)=>Nt($0,b0,L0,st,y0*ge-Math.max(y0*ot,y0*B0),y0*ge-Math.min(y0*ot,y0*B0),Qt+tt,Qt+wt);k0(s.painted,jo,7.1,0,.045,0,.14),k0(s.timberDark,2.24,3.96,0,.084,0,2.3),k0(s.painted,2.18,4.02,0,.26,0,.095),k0(s.terra,2.23,3.97,.08,.24,.095,.11);for(const $0 of[2.33,3.11]){k0(s.timber,$0,$0+.76,.084,.11,.11,2.22);for(const[L0,st]of[[.2,.86],[.97,2.13]])k0(s.timberDark,$0+.08,$0+.68,.11,.132,L0,st),k0(s.timber,$0+.11,$0+.65,.132,.145,L0+.035,st-.035)}for(const $0 of[3.02,3.16])k0(s.ironB,$0,$0+.034,.11,.19,.92,.98);k0(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let $0=0;$0<18;$0++)k0(s.timber,5.16,5.88,.035,.056,1.04+.055*$0,1.08+.055*$0);k0(s.terra,5.08,5.96,0,.13,.96,1)}}{const O=Fo.find($0=>$0.id==="miguel-inner"),Y=O.pts[O.pts.length-2],K=O.pts[O.pts.length-1],e0=Jt(Y,[K[0]-Y[0],K[1]-Y[1]]),m0=Math.hypot(K[0]-Y[0],K[1]-Y[1]);m.push(Xn(e0,m0-.6,2.6,0,3.6,.85,Qt+2,.35));for(const $0 of[-1,1]){const L0=(B0,tt,wt,xt,Bt,Tt,K0)=>Nt(B0,Ee,tt,wt,$0>0?xt:-Bt,$0>0?Bt:-xt,Qt+Tt,Qt+K0);L0(s.painted,-.36,Mo-.94,1.27,1.55,0,3.4),L0(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const B0 of[1.14,1.85]){for(const[tt,wt]of[[.12,.84],[.95,2.15]])L0(s.timber,B0,B0+.65,1.18,1.2,tt,wt);L0(s.ironB,B0+.53,B0+.58,1.13,1.19,.89,.95)}L0(s.painted,1.03,2.63,1.03,1.265,0,.08);const st=i0(Ee,Mo-1,$0*.54),ot=i0(Ee,Mo-1,$0*1.7);l.push({p:st,q:ot,n:[-Ee.ax,-Ee.az],top:3.28,base:2.48})}s.soffit.horizontal(ye(Ee,-.35,Mo,-1.27,1.27),$o,!1),Nt(s.painted,Ee,-.35,Mo,-1.4,1.4,$o,$o+.24);for(const $0 of[2.55,7.35])ic(s,Ee,$0,$o);for(const $0 of[-1,1]){const L0=1.27*$0,st=Math.min(L0,L0-$0*.05),ot=Math.max(L0,L0-$0*.05);Nt(s.timberDark,Ee,6.35,7.26,st,ot,Qt,Qt+2.14);for(let B0=0;B0<3;B0++)Nt(s.timber,Ee,6.43,7.18,st-.02,ot+.02,Qt+.16+B0*.63,Qt+.71+B0*.63)}m.push(Xn(Ee,Mo-1.18,1.55,0,4,1.05,Qt+1.68,.24));const X=i0(e0,m0-.6,2.6),d0=i0(e0,m0-.6,-2.6),S0=d0[0]-X[0],w0=d0[1]-X[1],y0=Math.hypot(S0,w0),k0=[S0/y0,w0/y0];s1(s,{p:X,d:k0,n:[k0[1],-k0[0]],len:y0,H:3.6})}const Y0=(O,Y)=>{const[K,e0]=kt(Ot,O,Y);return K>-.95&&K<4.3&&e0<0},C0=(O,Y)=>Wr(r,O,Y),J0=(O,Y)=>xo(uo[1],O,Y,.35)||xo(uo[2],O,Y,.35)||xo(uo[3],O,Y,.35)||xo(uo[0],O,Y,.1);for(const O of Fo){let Y=0;for(let K=0;K+1<O.pts.length;K++){const e0=O.pts[K],m0=O.pts[K+1],X=Math.hypot(m0[0]-e0[0],m0[1]-e0[1]),d0=[(m0[0]-e0[0])/X,(m0[1]-e0[1])/X];for(const S0 of[-1,1]){const w0=[-d0[1]*S0,d0[0]*S0],y0=.3;let k0=null,$0=null;const L0=ot=>{if(k0===null)return;const B0=k0,tt=ot,wt=e0[0]+d0[0]*((B0+tt)/2)+w0[0]*(O.hw+.06),xt=e0[1]+d0[1]*((B0+tt)/2)+w0[1]*(O.hw+.06),Bt=yi(wt,xt);if(O.id==="cervantes"&&S0>0&&(K===2||K===1&&B0>X-1.3)){k0=null;return}if(O.id==="cervantes"&&K===1&&S0<0&&Math.abs(tt-12.6)<.01&&B0<11.28){const Tt=(R0,Z0,et)=>[e0[0]+d0[0]*R0+w0[0]*Z0,et,e0[1]+d0[1]*R0+w0[1]*Z0],K0=[[B0,.75,.87,Bt+.2],[11.28,.75,.87,Bt+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([R0,Z0,et,yt])=>[Tt(R0,Z0,0),Tt(R0,et,0),Tt(R0,Z0,yt),Tt(R0,et,yt)]),[at,ut,lt,pt]=K0[0];s.painted.quad(ut,at,lt,pt);for(let R0=1;R0<K0.length;R0++){const[Z0,et,yt,fe]=K0[R0-1],[xe,de,Ct,Ut]=K0[R0];s.painted.quad(Z0,xe,Ct,yt),s.painted.quad(de,et,fe,Ut),s.painted.quad(fe,yt,Ct,Ut)}const[It,Rt,n0,z0]=K0[K0.length-1];s.painted.quad(It,Rt,z0,n0),k0=null;return}if(O.id==="cervantes"&&K===2){const Tt=(at,ut,lt)=>[e0[0]+d0[0]*at+w0[0]*ut,lt,e0[1]+d0[1]*at+w0[1]*ut],K0=[B0,...B0<co&&tt>co?[co]:[],tt];for(let at=1;at<K0.length;at++){const ut=K0[at-1],lt=K0[at],pt=.18+Qt*Math.min(1,ut/co),It=.18+Qt*Math.min(1,lt/co),Rt=S0>0?.75:.87,n0=1.62-Rt;s.painted.quad(Tt(ut,Rt,pt),Tt(ut,n0,pt),Tt(lt,n0,It),Tt(lt,Rt,It)),s.painted.quad(Tt(ut,Rt,0),Tt(ut,Rt,pt),Tt(lt,Rt,It),Tt(lt,Rt,0)),s.painted.quad(Tt(lt,n0,0),Tt(lt,n0,It),Tt(ut,n0,pt),Tt(ut,n0,0))}k0=null;return}s.painted.obox(wt,xt,d0[0],d0[1],tt-B0,.12,0,Bt+.2),k0=null},st=ot=>{if($0===null)return;const B0=$0,tt=ot;if(tt-B0>.5){const wt=O.front+.13,xt=e0[0]+d0[0]*((B0+tt)/2)+w0[0]*wt,Bt=e0[1]+d0[1]*((B0+tt)/2)+w0[1]*wt,Tt=K===2&&S0<0&&Math.abs(B0-4.2)<.01&&tt===X,K0=O.id==="cervantes"&&(Tt||uc(xt,Bt))?Xo([s.stucco.idx,s.painted.idx]):void 0,at=1.85;s.stucco.obox(xt,Bt,d0[0],d0[1],tt-B0,.26,-.02,at),s.painted.obox(xt,Bt,d0[0],d0[1],tt-B0+.02,.32,at,at+.06),s.painted.obox(xt,Bt,d0[0],d0[1],tt-B0,.2,at+.06,at+.12),K0==null||K0();const ut=[e0[0]+d0[0]*B0+w0[0]*O.front,e0[1]+d0[1]*B0+w0[1]*O.front],lt=[e0[0]+d0[0]*tt+w0[0]*O.front,e0[1]+d0[1]*tt+w0[1]*O.front];l.push({p:ut,q:lt,n:[-w0[0],-w0[1]],top:at+.1})}$0=null};for(let ot=0;ot<X;ot+=y0){const B0=ot+y0/2,tt=e0[0]+d0[0]*B0+w0[0]*(O.hw+.06),wt=e0[1]+d0[1]*B0+w0[1]*(O.hw+.06);let xt=!C0(tt,wt)&&!J0(tt,wt);for(const yt of Fo)yt!==O&&On(yt,tt,wt).d<yt.hw+.1&&(xt=!1);for(const yt of uo)xo(yt,tt,wt,.05)&&(xt=!1);tt>Zt.x0&&tt<Zt.x1&&wt>Zt.z0&&wt<Zt.z1&&(xt=!1);const Bt=O.id==="pool-link"||O.id==="elena-north"&&B0<gi+8.8,Tt=O.id==="cervantes"&&S0>0&&Math.abs(kt(d,tt,wt)[0])<.72,K0=O===xi||O===pa&&(Y+B0>27.4||Y+B0<(S0>0?18.6:10)),at=O.id==="cervantes"&&S0<0&&Y0(tt,wt);(Tt||Bt||K0||at)&&(xt=!1);const ut=O.id==="cervantes"&&uc(tt,wt);xt&&!ut&&k0===null&&(k0=ot),(!xt||ut)&&L0(ot);const lt=e0[0]+d0[0]*B0+w0[0]*(O.front+.15),pt=e0[1]+d0[1]*B0+w0[1]*(O.front+.15);let It=!C0(lt,pt)&&!J0(lt,pt)&&!Ac(lt,pt,.3);for(const yt of Fo)yt!==O&&On(yt,lt,pt).d<yt.front+.05&&(It=!1);Math.hypot(lt+145.08,pt-52.69)<3.3&&(It=!1),(K0||at||Bt||O.id==="elena-north"&&S0>0&&B0>33||O.id==="cervantes"&&S0>0&&Y+B0>12.5)&&(It=!1),It&&$0===null&&($0=ot),It||st(ot);const Rt=(O.hw+.15+O.front)/2,n0=e0[0]+d0[0]*B0+w0[0]*Rt,z0=e0[1]+d0[1]*B0+w0[1]*Rt,[R0,Z0]=kt(Ot,n0,z0);!(R0>-.8&&R0<4.2&&Z0<-.7&&Z0>-3)&&xt&&!C0(n0,z0)&&!Ac(n0,z0,.1)&&Math.round(B0/y0)%2===0&&f.push({x:n0,z:z0,nx:w0[0],nz:w0[1],width:O.front-O.hw-.2,lane:O.id,s:Y+B0})}L0(X),st(X)}Y+=X}}s.painted.obox((Zt.x0+Zt.x1)/2,Zt.z1+.1,1,0,Zt.x1-Zt.x0,.2,0,.5),Ih(s),t3(s),o3(t,e);const j0=(O,Y,K=!0,e0="")=>{if(!O.vertexCount)return;const m0=new $t(O.build(),Y);m0.castShadow=K,m0.receiveShadow=!0,m0.name=e0,t.add(m0)};j0(U,At({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),j0(x0,At({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:_o},surface:`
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
}`}),!1,"elena-pendant-glass"),j0(n,Ai(),!0,"eva-whitewash"),j0(s.stucco,e.stucco,!0,"stucco"),j0(s.painted,e.painted,!0,"painted"),j0(s.glass,e.glass,!1,"glass"),j0(s.timber,e.timber,!0,"timber"),j0(s.timberDark,e.timberDark,!0,"timberDark"),j0(s.ironG,e.ironGreen,!0,"ironG"),j0(s.ironB,e.ironBlack,!0,"ironB"),j0(s.terra,e.terracotta,!0,"terra"),j0(s.eaveClay,e.pot,!0,"eave-course"),j0(s.roof,e.roof,!0,"roof"),j0(s.soffit,e.painted,!1,"soffit"),j0(s.lantern,e.lanternPane,!1,"lantern"),j0(s.pane,e.lanternPane,!1,"lantern-panes");{const O=new oa(.032,12,8);for(const Y of a){const K=new $t(O,e.bulb);K.position.set(Y.x,Y.y,Y.z),K.scale.set(1,1.35,1),t.add(K)}}if(Ke.length){const O=new $t(fs(Ke),e.ironBlack);O.castShadow=!0,O.receiveShadow=!0,O.name="lantern-iron",t.add(O)}if(Rs.length){const O=new $t(fs(Rs),e.terracotta);O.castShadow=!0,O.receiveShadow=!0,O.name="tile-mouths",t.add(O)}j0(o,e.junctionStone,!0,"elena-inserts"),j0(J,Fh(),!1,"elena-lion-border"),j0(s.ceramic,e.ceramicBlue,!1,"ceramic"),j0(s.awning,e.awning,!0,"awnings"),j0(s.shutterG,e.timberGreen,!0,"shutters-green"),j0(s.coir,e.coir,!1,"doormats"),j0(s.hose,e.hose,!0,"hose"),j0(s.rubber,e.rubber,!1,"rubber");for(const[O,Y]of m.entries()){const K=new $t(Y,O<2?e.painted:e.stucco);K.castShadow=!0,K.receiveShadow=!0,t.add(K)}return{group:t,masses:r,lanterns:c,climbers:l,beds:f,signs:p,bulbs:a}}function Kh(){return{stucco:xr(),stuccoWarm:xr(new Gt(1,.97,.92),"stuccoWarm"),painted:M5(),glass:A5(),timber:U1(new Gt(.3,.15,.07),"timber"),timberDark:U1(new Gt(.16,.085,.045),"timberDark"),timberBench:U1(new Gt(.11,.07,.045),"timberBench"),ironGreen:Sc(new Gt(.035,.085,.055),"ironGreen"),ironBlack:Sc(new Gt(.018,.018,.02),"ironBlack"),terracotta:z5(),rubber:k5(),roof:P5(),leaves:Ka("leaves",.72),bracts:Ka("bracts",.6),fronds:Ka("fronds",.5),bark:va(),palmBark:va(new Gt(.24,.19,.13),"palmbark"),pot:T5(),ceramicBlue:ga(null,new Gt(.55,.62,.78),"ceramicBlue"),ceramicWhite:ga(null,new Gt(.8,.8,.76),"ceramicWhite"),coping:E5(),steel:q5(),poolTile:_5(),awning:I5(),lantern:br(7),lanternPane:W5(),bulb:br(55),foliageCore:G5(),brass:D5(),lawnLime:At({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:At({key:"elena-aggregate",surface:zi+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${Ot.ox},${Ot.oz});
  vec2 axis = vec2(${Ot.ax},${Ot.az});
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
}`}),lawn:At({key:"elena-turf",uniforms:{uPoolPlan:{value:vi()}},surface:`
${mi}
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
}`}),cushion:zs(new Gt(.72,.68,.6),"cushion"),lounger:zs(new Gt(.75,.74,.72),"loungerframe"),lifeRing:zs(new Gt(.75,.12,.06),"lifering"),lifeRingWhite:zs(new Gt(.8,.8,.78),"liferingw"),soil:zs(new Gt(.12,.08,.05),"soil"),timberGreen:U1(new Gt(.035,.11,.06),"timberGreen"),coir:C5(),hose:zs(new Gt(.03,.22,.06),"hose"),soilMound:L5()}}const Tc=.104,A1=.287,Fi=.066;function Jh(e,o,t){const{water:n,id:s}=o,a=new qt,c=new qt,l=new qt;l.horizontal(n,d5);const f=n.map(([p,v],u)=>{const[r,h]=n[(u+n.length-1)%n.length],[i,w]=n[(u+1)%n.length],y=Math.hypot(w-h,i-r);return(b,g)=>[p+(w-h)*b/y,g,v-(i-r)*b/y]});let d=0;for(let p=0;p<n.length;p++){const v=(p+1)%n.length,u=f[p],r=f[v],h=d+Math.hypot(n[p][0]-n[v][0],n[p][1]-n[v][1]);c.quadUV(u(0,-.4),r(0,-.4),r(0,0),u(0,0),[d,-.4],[h,-.4],[h,0],[d,0]);const i=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let w=1;w<i.length;w++){const y=i[w-1],b=i[w];a.quadUV(u(...y),r(...y),r(...b),u(...b),[d,0],[h,0],[h,.03],[d,.03])}d=h}for(const[p,v,u]of[[c,t.poolTile,"mosaic"],[a,t.coping,"coping"],[l,R5(o),"water"]]){const r=new $t(p.build(),v);r.name=s+"-"+u,r.receiveShadow=!0,r.castShadow=u==="coping",e.add(r)}}function Qh(e,o){const t=new lo;t.name="pool-gardens";const n=[];for(const u of o)Jh(t,u,e);const s=[],a=(u,r=.022)=>{const h=new Ks(u.map(i=>new a0(...i)));s.push(new T1(h,u.length*7,r,10,!1))},c=(u,r)=>{s.push(new Eo(.055,.07,.028,16).translate(u,.014,r))};function l(u,r,h){const[i,w]=h,y=r[0]-u[0],b=r[1]-u[1],g=Math.hypot(y,b);for(const z of[-1,1]){const[S,M]=z<0?u:r,m=i+y*z/2,x=w+b*z/2;c(S,M),a([[S,0,M],[S,.59,M],[(S+m)/2,.79,(M+x)/2],[m,.56,x],[m,-.96,x]]),n.push({x:S,z:M,r:.09})}for(const z of[-.12,-.44,-.76])s.push(new en(g,.028,.1).rotateY(-Math.atan2(b,y)).translate(i,z,w))}for(const u of o)for(const r of u.ladders??[])l(...r);for(const{steps:u}of o){if(!u)continue;const{start:[r,h],forward:[i,w]}=u;for(const y of[-.35,.35]){const b=(z,S)=>[r+z*i-y*w,S,h+z*w+y*i],g=b(-.35,0);c(g[0],g[2]),a([g,b(-.35,.68),b(-.21,.86),b(.12,.8),b(.95,.39),b(1.11,.21),b(1.11,-.74)]),n.push({x:g[0],z:g[2],r:.08})}}for(const[u,r]of o.flatMap(h=>h.showers??[]))c(u,r),a([[u,0,r],[u,1.8,r],[u-.03,1.99,r],[u-.19,2.13,r],[u-.33,2.13,r],[u-.36,2.09,r]],.024),s.push(new Eo(.031,.068,.046,20).translate(u-.36,2.07,r)),s.push(new Eo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(u-.041,1.04,r)),n.push({x:u,z:r,r:.07});const f=[],d=[];for(const[u,r]of o.flatMap(h=>h.covers??[]))f.push(new Eo(.14,.14,.008,48).translate(u,.004,r)),d.push(new Eo(.012,.012,.003,12).translate(u+.08,.009,r));for(const[u,r]of o.flatMap(h=>h.drains??[])){const h=new qt;h.box(u-.19,0,r-.19,u+.19,.006,r+.19),f.push(h.build()),d.push(new Eo(.15,.15,.006,48).translate(u,.009,r));for(const i of[.054,.079,.104,.129])s.push(new cs(i,.004,6,48).rotateX(Math.PI/2).translate(u,.013,r));for(let i=0;i<4;i++)s.push(new en(.27,.005,.008).rotateY(i*Math.PI/4).translate(u,.014,r));s.push(new Eo(.042,.042,.01,24).translate(u,.015,r))}for(const[u,r]of[[f,e.coping],[d,e.ironBlack]]){if(!u.length)continue;const h=new $t(fs(u),r);h.receiveShadow=!0,t.add(h)}const p=[],v=[];for(const{centre:u,rings:r}of o)for(const[h,i]of r??[]){const w=Math.atan2(u[0]-h,u[1]-i);c(h,i),s.push(new Eo(.025,.031,1.23,12).translate(h,.615,i));const y=b=>b.translate(0,0,Tc).rotateY(w).translate(h,.92,i);s.push(new en(.042,.04,.21).rotateY(w).translate(h+.08*Math.sin(w),1.135,i+.08*Math.cos(w))),p.push(y(new cs(A1,.064,14,56)));for(let b=0;b<4;b++)v.push(y(new cs(A1,Fi,14,6,.32).rotateZ(b*Math.PI/2-.16))),v.push(y(new cs(.351,.006,6,16,Math.PI/2).rotateZ(b*Math.PI/2)));n.push({x:h,z:i,r:.13})}for(const[u,r]of[[s,e.steel],[p,e.lifeRing],[v,e.lifeRingWhite]]){if(!u.length)continue;const h=new $t(fs(u),r);h.castShadow=h.receiveShadow=!0,t.add(h)}return{group:t,obstacles:n}}const tf=(us.rings??[]).map(([e,o])=>{const t=Math.atan2(us.centre[0]-e,us.centre[1]-o),n=Math.sin(t),s=Math.cos(t);return{x:e+Tc*n,z:o+Tc*s,ax:s,az:-n}});function Fr(e,o){const t=Fi+.2;for(const n of tf){const s=e-n.x,a=o-n.z;if(Math.max(Math.abs(s),Math.abs(a))>=A1+t)continue;const c=Fe(s*n.ax+a*n.az,-A1,A1),l=s-c*n.ax,f=a-c*n.az,d=Math.hypot(l,f);if(d>=t)continue;if(d===0)return[e,o];const p=(t+1e-6)/d-1;return[e+l*p,o+f*p]}}function ef(e){const{group:o,obstacles:t}=Qh(e,[us,Da]),n=new qt,s=new qt;n.box(-.55,0,-.45,.55,.51,.45),n.box(-.575,.51,-.475,.575,.57,.475);for(const a of[-1,1]){const c=a*.265;s.box(c-.235,.048,.45,c+.235,.477,.454);for(let l=0;l<10;l++)n.box(c-.228,.062+.04*l,.454,c+.228,.09+.04*l,.472);s.box(c-.02,.38,.471,c+.02,.42,.485)}for(const[a,c]of[[n,e.painted],[s,e.ironBlack]]){const l=new $t(a.build(),c);l.position.set(-171.28,0,19.6),l.rotation.y=40.1*Math.PI/180,l.castShadow=l.receiveShadow=!0,o.add(l)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function of(e,o,t=!1){const s=Math.max(96,Math.round(512/o*.22)),a=document.createElement("canvas");a.width=512,a.height=s;const c=a.getContext("2d");c.fillStyle="#e9e6dc",c.fillRect(0,0,512,s);const l=Math.max(1,Math.round(o/.15));c.strokeStyle="rgba(120,120,110,0.55)",c.lineWidth=2;for(let d=1;d<l;d++)c.beginPath(),c.moveTo(d/l*512,0),c.lineTo(d/l*512,s),c.stroke();if(c.strokeStyle="#1d3f8f",c.lineWidth=s*.06,c.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),c.fillStyle="#1d3f8f",c.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",c.textAlign="center",c.textBaseline="middle",c.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){c.clearRect(0,0,512,s);let d=0;for(const p of e.split(" ")){const v=p.length*34;c.fillStyle="#14181e",c.fillRect(d,15,v,66),c.fillStyle="#faf9ed",c.font="bold 44px Georgia, serif",c.fillText(p,d+v/2,50,v-6),d+=v+12}}if(t||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const d=512/e.length;c.clearRect(0,0,512,s),c.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((p,v)=>{p!==" "&&(c.fillStyle="#181923",c.fillRect(v*d+1,0,d-2,s),c.fillStyle="#fffced",c.fillText(p,(v+.5)*d,s*.54,d-5))})}const f=new _1(a);return f.colorSpace=Cc,f.anisotropy=4,f}function a1(e,o=18){return new ei(e.map(([t,n])=>new Re(t,n)),o)}function nf(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new qt,t=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),s=o.vertex([0,.009,0],[0,1,0],0,0);let a=[];for(const[f,d,p]of e){const v=p*Math.PI/180,u=Array.from({length:t},(r,h)=>{const i=2*Math.PI*h/t,w=Math.cos(i),y=Math.sin(i),b=w*f/1e3,g=y*f/1e3;return o.vertex([b,d/1e3,g],[w*Math.sin(v),Math.cos(v),y*Math.sin(v)],b,g)});for(let r=0;r<t;r++){const h=(r+1)%t;a.length?(o.tri(a[r],u[r],u[h]),o.tri(a[r],u[h],a[h])):o.tri(n,u[r],u[h])}a=u}for(let f=0;f<t;f++)o.tri(s,a[(f+1)%t],a[f]);const c=At({key:"elena-lawn-cover",surface:`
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
}`}),l=new $t(o.build(),c);return l.name="elena-lawn-cover",l.position.set(-154.68,.098,61.42),l.receiveShadow=!0,l}function sf(e,o){const t=new lo;t.name="props";const n=[],s=[];for(const g of o.signs){const z=g.h??(g.text.length<=3?.18:.22),S=new ti(g.w,z),M=ga(of(g.text,g.w,g.darkTiles),new Gt(.8,.8,.76),"sign-"+g.text.replace(/\s/g,"")),m=new $t(S,M);m.position.set(g.x+g.nx*.012,g.y,g.z+g.nz*.012),m.lookAt(g.x+g.nx,g.y,g.z+g.nz),t.add(m)}const a=a1([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),c=a1([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),l=a1([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),f=a1([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),d=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],p=a1(d,32),v=p.getIndex().array,u=(d.length-1)*6,r=[],h=[];for(let g=0;g<v.length;g+=u){const z=g+u;r.push(...v.subarray(g,z-6)),h.push(...v.subarray(z-6,z))}p.setIndex(r.concat(h)),p.clearGroups(),p.addGroup(0,r.length,0),p.addGroup(r.length,h.length,1);const i=At({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${Mt.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${zt.ox},${zt.oz}), vec2(${zt.cx},${zt.cz})));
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
    }`}),w=(g,z,S,M,m="none",x=!1,k=0)=>{const A=k?new $t(p,[i,e.soil]):new $t(x?l:M?a:c,x?e.ceramicBlue:e.pot);k&&!M&&A.scale.set(.66,.64,.66),A.position.set(g,z+(k?.012*(M?1:.7):.03),S);const G=new $t(f,k?i:e.pot);G.position.set(g,z,S),G.scale.setScalar(M?1:.7),G.receiveShadow=!0,t.add(G),A.rotation.y=g*3.1,A.castShadow=!0,A.receiveShadow=!0,t.add(A);const q=M?.5:x?.55:.31;n.push({x:g,y:z+q+(k&&M?.47-k*.055:M?.45:.26),z:S,r:k&&M?.46:M?.48:.28,n:M?520:180,flower:m,hall:!!k}),s.push({x:g,z:S,r:M?.38:.25})};for(const g of[-1,1]){const[z,S]=i0(zt,8.25,g);w(z,Mt,S,!0,"none",!1,g)}const y=new qt,b=new qt;for(const[g,z]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[S,M]=i0(zt,g,z),m=(x,k,A,G,q,P,T)=>{const[E,R]=i0(zt,g+k,z+A);x.obox(E,R,zt.ax,zt.az,G,q,Mt+P,Mt+T)};m(y,0,0,.677,.395,0,.255),m(b,0,0,.636,.357,.255,.292);for(const x of[-1,1])m(y,x*.33,0,.04,.42,.255,.314),m(y,0,x*.19,.62,.04,.255,.314);s.push({x:S,z:M,r:.25}),n.push({x:S,y:Mt+.57,z:M,r:.28,n:180,flower:"none",hall:!0});for(let x=0;x<3;x++){const[k,A]=i0(zt,g+.24*x,z);n.push({x:k,y:Mt+.81+x*.23+(z>0?.12:0),z:A,r:.34+.03*x,n:235,hall:!0})}}for(const g of[new $t(y.build(),e.painted),new $t(b.build(),e.soil)])g.castShadow=g.receiveShadow=!0,g.name="elena-hedge-bed",t.add(g);for(const[g,z,S]of[[1.78,-ge+.35,!0],[1.68,ge-.35,!0],[5.6,-ge+.3,!1]]){const[M,m]=i0(je,g,z);w(M,Qt,m,S,"none",!S)}for(const g of[-1,1]){const[z,S]=i0(Ee,Mo-1.72,g*.86);w(z,Qt,S,!1,"red")}for(const[g,z]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])w(g,0,z,!1,"red");{const g=new qt,[z,S]=i0(je,5.75,ge-.28),M=je.ax,m=je.az;for(let k=-2;k<=2;k++)g.obox(z+je.cx*k*.082,S+je.cz*k*.082,M,m,1.5,.074,.42,.46);for(const k of[.55,.67,.79])g.obox(z+je.cx*.17,S+je.cz*.17,M,m,1.5,.045,k,k+.105);for(const k of[-.65,.65])g.obox(z+M*k,S+m*k,M,m,.06,.4,0,.42),g.obox(z+M*k+je.cx*.17,S+m*k+je.cz*.17,M,m,.05,.05,.42,.9);const x=new $t(g.build().translate(0,Qt,0),e.timberBench);x.castShadow=!0,x.receiveShadow=!0,t.add(x),s.push({x:z+M*.5,z:S+m*.5,r:.35},{x:z-M*.5,z:S-m*.5,r:.35})}return t.add(nf()),{group:t,balls:n,obstacles:s}}const af=`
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
}`,cf=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function rf(e){const o=new lo;o.name="motes";const t=[];for(const s of e){const a=new Float32Array(s.n*3),c=new Float32Array(s.n*4);for(let h=0;h<s.n;h++)c[h*4]=Math.random(),c[h*4+1]=Math.random(),c[h*4+2]=Math.random(),c[h*4+3]=Math.random();const l=new Vo;l.setAttribute("position",new Jc(a,3)),l.setAttribute("aSeed",new Jc(c,4));const f=s.a1-s.a0,d=s.c1-s.c0,p=new _c({vertexShader:af,fragmentShader:cf,uniforms:{uTime:Vt.uTime,uSunColor:Vt.uSunColor,tShadow:{value:null},uShadowMat:{value:new Xe},uBoxMin:{value:new a0(0,s.y0,0)},uBoxSize:{value:new a0(f,s.y1-s.y0,d)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:P2,depthWrite:!1,transparent:!0}),v=new A2(l,p);v.frustumCulled=!1;const[u,r]=i0(s.f,s.a0,s.c0);v.matrixAutoUpdate=!1,v.matrix.makeBasis(new a0(s.f.ax,0,s.f.az),new a0(0,1,0),new a0(s.f.cx,0,s.f.cz)),v.matrix.setPosition(u,0,r),v.renderOrder=20,o.add(v),t.push(p)}return{group:o,bind:(s,a)=>{const c=s.shadow.map;for(const l of t)l.uniforms.tShadow.value=c?c.texture:null,l.uniforms.uShadowMat.value.copy(s.shadow.matrix),l.uniforms.uPx.value=a,l.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,l.visible=!!c}}}async function lf(e,o,t){const n=new lo;n.name="world";const s=Kh(),a=()=>new Promise(D=>setTimeout(D,0));o(.05,"Laying the terracotta");const c=S5(B5(U5)),l=new $t(B3(Ei),c);l.receiveShadow=!0,l.name="ground",n.add(l);{const D=new Vo,_=[[1,Do,-Lt,.12],[to.level.rampLength,Do,.12,Lt],[Do,De.a1,-De.hw,De.hw],[$e.a0,$e.a1+.3,-1.7,$e.hw]],L=[],C=[];for(const[N,V,U,J]of _){const c0=L.length/3;for(const[g0,p0]of[[N,U],[V,U],[V,J],[N,J]]){const[q0,F0]=i0(zt,g0,p0);L.push(q0,Mt,F0)}C.push(c0,c0+2,c0+1,c0,c0+3,c0+2)}if(D.setAttribute("position",new Me(L,3)),D.setAttribute("normal",new Me(L.map((N,V)=>V%3===1?1:0),3)),D.setAttribute("uv",new Me(new Array(L.length/3*2).fill(0),2)),D.setIndex(C),D.computeVertexNormals(),D.getAttribute("normal").getY(0)<0){for(let N=0;N<C.length;N+=3)[C[N+1],C[N+2]]=[C[N+2],C[N+1]];D.setIndex(C),D.computeVertexNormals()}const H=new $t(D,c);H.receiveShadow=!0,n.add(H)}await a();const f=new qt,d=(D,_,L,C,B,H,N=H)=>{const V=(U,J,c0)=>{const[g0,p0]=i0(D,U,J);return[g0,c0,p0]};f.quad(V(_,C,H),V(_,B,H),V(L,B,N),V(L,C,N))},p=-1.075;d(Ot,0,co,p,.02,0,Qt);const[v,u]=i0(Ot,0,p),[r,h]=i0(Ot,co,p),i=[-Ot.cx,0,-Ot.cz];f.tri(f.vertex([v,0,u],i,0,0),f.vertex([r,Qt,h],i,co,Qt),f.vertex([r,0,h],i,co,0)),po.forEach((D,_)=>d(Ot,D,po[_+1]??co,.02,.78,Qt*(_+1)/po.length)),n.add(Sh(s,c)),n.add(V3(s)),n.add(N3(s,c)),n.add(O3(s,t.foliageDensity)),n.add(ah(s)),n.add(bh(s)),d(Ot,co,si,-1.12,1.12,Qt);const w=(D,_=!1)=>{const L=N=>kt(Ot,...i0(je,N,D))[1],C=_?So:(-1.12-L(0))/(L(1)-L(0)),[B,H]=i0(je,C,D);return[B,Qt+(_?.001:0),H]};f.quad(w(-ge),w(ge),w(ge,!0),w(-ge,!0)),d(Ro,0,ce.end,-.64,ce.across[0],0,.5),ce.risers.forEach((D,_)=>d(Ro,D+Qn,ce.risers[_+1]??ce.end,ce.across[0],ce.across[1],.5*(_+1)/ce.risers.length)),n.add(zh(s));const y=Fo.find(D=>D.id==="miguel-inner");for(let D=1;D<y.pts.length;D++){const[_,L]=y.pts[D-1],[C,B]=y.pts[D],H=Jt([_,L],[C-_,B-L]);d(H,-.07,Math.hypot(C-_,B-L)+.07,-1.15,1.15,Qt+5e-4*D)}const b=(D,_)=>{const[L,C]=i0(Ee,-.35,D);if(_)return[L,Qt+.002,C];const H=(-1.5-kt(He,L,C)[1])/(Ee.ax*He.cx+Ee.az*He.cz);return[L+Ee.ax*H,Qt,C+Ee.az*H]};f.quad(b(-1.27,!0),b(1.27,!0),b(1.27,!1),b(-1.27,!1)),wi.draw(f);const g=new $t(f.build(),c);g.receiveShadow=!0,g.name="cervantes-upper-lane",n.add(g),o(.2,"Raising the walls");const z=Zh(s);z.signs.push(...ul),n.add(z.group),n.add(F5(s,t.foliageDensity,!1)),await a(),o(.45,"Filling the pools");const S=ef(s);n.add(S.group);const M=sf(s,z);n.add(M.group),await a();const m=[...S.obstacles,...M.obstacles],x=(D,_)=>{if(Z5(D,_))return!1;const[L,C]=kt(zt,D,_);if(L>=De.a1-.34&&L<=$e.a1&&Math.abs(C)<$e.hw)return!1;const B=L>Do-.55?1.15:Lt;let H=L>=-1.38&&L<De.a1-.34&&Math.abs(C)<B-.22;if(xc(L,C,.22)&&(H=!0),L>=0&&L<De.a1&&Math.abs(C)<Lt&&!H)return!1;for(const rt of Fo){const x0=On(rt,D,_);x0.d<=rt.hw-.05&&x0.s>=rt.walk[0]&&x0.s<=rt.walk[1]&&(H=!0)}if(!H)for(const rt of uo)xo(rt,D,_,-.22)&&(H=!0);!H&&D>Zt.x0+.25&&D<Zt.x1&&_>Zt.z0+.25&&_<Zt.z1-.25&&(H=!0),!H&&D>-137.65&&D<-119.7&&_>85.8&&_<99.3&&(H=wc(D,_)||D>-137.58+Math.max(0,_-89.43)*.45&&D<-121&&_>86.3&&_<98),K3(D,_)&&(H=!0);const[N,V]=kt(C1,D,_);N>=-.56&&N<Kn-.22&&Math.abs(V)<.31&&(H=!0);const[U,J]=kt(Ro,D,_);if(U>=0&&U<ce.end&&(J<-.6||J>ce.across[1])&&Math.abs(J)<1.4||U>2.4&&U<3.7&&Math.abs(J)>.61&&Math.abs(J)<1.4||(H=sl(D,_)||o5(D,_)||hr(D,_)||(ll(D,_)??H),U2(D,_)||!H&&!B2(D,_))||_>89&&_<101&&D<-134&&D>-140&&(Ce(D,_,Pc)||No(D,_,Pc)<.22))return!1;const[c0,g0]=kt(Ee,D,_);if(c0>Mo-1.39&&c0<Mo-.78&&Math.abs(g0)>.8&&Math.abs(g0)<1.8||c0>-.78&&c0<.1&&Math.abs(g0)>.63&&Math.abs(g0)<1.9)return!1;const[p0,q0]=kt(Ve,D,_);if(p0>-1&&p0<.4&&Math.abs(q0)>.51&&Math.abs(q0)<3.9)return!1;const[F0,V0]=kt(je,D,_);if(Math.abs(F0-So+.15)<.36&&Math.abs(V0)>.9&&Math.abs(V0)<ge+.3||F0>jo-.48&&F0<jo+.15&&Math.abs(V0)>1.14&&Math.abs(V0)<1.94||l5(D,_,.38)||i5(D,_,.38)||Fr(D,_))return!1;for(const rt of m)if(Math.hypot(D-rt.x,_-rt.z)<rt.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const k=Wh(s,z,t.foliageDensity,(D,_,L)=>Ac(D,_,L),M.balls);n.add(k.group);const A=H5(k.group,s,t.foliageDensity);for(const D of k.obstacles)m.push(D);await a();const G=[];for(const D of z.lanterns.filter(_=>_.hanging)){const _=new I2(16761993,1.3,6.5,2);_.position.set(D.x,D.y-.9,D.z),_.castShadow=!1,n.add(_),G.push(_)}const q=[];{const[D,_]=i0(zt,Do/2,0);q.push([D,_,zt.ax,zt.az,Do/2,Lt,Pn,2.4]);const[L,C]=i0(je,(So+jo)/2,0),[B,H]=i0(Ee,Mo/2,0);q.push([B,H,Ee.ax,Ee.az,Mo/2,1.27,$o,1.5]),q.push([L,C,je.ax,je.az,(So-jo)/2,ge,$o,2.2])}Xs("covered passages",q.length,Vt.uCoverA.value.length),q.forEach((D,_)=>{Vt.uCoverA.value[_].set(D[0],D[1],D[2],D[3]),Vt.uCoverB.value[_].set(D[4],D[5],D[6],D[7])});const P=q.map(D=>({cx:D[0],cz:D[1],ax:D[2],az:D[3],halfLen:D[4]+1.2,halfWidth:D[5]+.2,height:D[6]+.2,density:.2}));{const D=De.a0,_=$e.a1,[L,C]=i0(zt,(D+_)/2,0);P.push({cx:L,cz:C,ax:zt.ax,az:zt.az,halfLen:(_-D)/2,halfWidth:De.hw+.2,height:3.6,density:.18})}Xs("shaft air boxes",P.length,qe.air);const T=(D,_)=>{for(const L of q){const C=D-L[0],B=_-L[1],H=C*L[2]+B*L[3],N=-C*L[3]+B*L[2];if(Math.abs(H)<L[4]&&Math.abs(N)<L[5]+.1)return Math.min(1,(L[4]-Math.abs(H))/2)}return 0},E=(D,_)=>{for(const B of Ii.mats){const H=D-B.x,N=_-B.z,V=Math.cos(B.angle),U=Math.sin(B.angle);if(Math.abs(V*H+U*N)<B.along&&Math.abs(-U*H+V*N)<B.across)return"pebble"}const[L,C]=kt(zt,D,_);if(xc(L,C)&&Math.abs(C)>Lt)return"tile";if(L>0&&L<1.65&&C>.12&&C<Lt)return"rubber";for(const B of uo)if(xo(B,D,_)&&B.kind===2)return"glaze";if(hr(D,_)&&li(D,_)[0]>=.15)return"tile";if(wc(D,_)||_>85&&D>-139)return"deck";for(const B of Fo)if(On(B,D,_).d<B.hw&&B.kind===2)return"glaze";return"tile"},R=rf([{f:zt,a0:.2,a1:Do,c0:-Lt+.05,c1:Lt-.05,y0:Mt+.1,y1:Pn-.1,n:1400},{f:zt,a0:Do,a1:$e.a1,c0:-1.7,c1:$e.hw,y0:Mt+.1,y1:3.3,n:1600}]);n.add(R.group),e.add(n),o(1,"Ready");const W=[...k.emitters,{x:yc[0],z:yc[1],kind:"pool"},{x:bc[0],z:bc[1],kind:"pool"}];return{group:n,sections:A,mats:s,arch:z,walkable:x,slide:Fr,groundY:yi,surfaceAt:E,coverAt:T,airs:P,lights:G,emitters:W,motes:R}}const hf=2.1,Nr=3.8,ff=.75;class df{constructor(o){it(this,"x",0);it(this,"z",0);it(this,"yaw",0);it(this,"pitch",0);it(this,"eye",1.62);it(this,"y",0);it(this,"vx",0);it(this,"vz",0);it(this,"phase",0);it(this,"crouchT",0);it(this,"yawVel",0);it(this,"dip",0);it(this,"lastGround",0);it(this,"onStep",null);it(this,"speed",0);this.env=o}teleport(o,t,n,s,a){this.x=o,this.z=t,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,t,n){var M,m,x;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const s=t.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const a=t.crouch?ff:t.run?Nr:hf,c=Math.sin(this.yaw),l=-Math.cos(this.yaw),f=Math.cos(this.yaw),d=Math.sin(this.yaw);let p=c*t.move.y+f*t.move.x,v=l*t.move.y+d*t.move.x;const u=Math.hypot(p,v);u>1&&(p/=u,v/=u);const r=p*a,h=v*a,i=u>.01?7:9;this.vx+=(r-this.vx)*Math.min(1,o*i),this.vz+=(h-this.vz)*Math.min(1,o*i);const w=this.x,y=this.z,b=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let k=0;k<b;k++){const A=this.vx*o/b,G=this.vz*o/b,q=this.x+A,P=this.z+G;if(this.env.walkable(q,P)){this.x=q,this.z=P;continue}const T=(m=(M=this.env).slide)==null?void 0:m.call(M,q,P);T&&this.env.walkable(...T)?[this.x,this.z]=T:this.env.walkable(q,this.z)?(this.x=q,this.vz*=.5):this.env.walkable(this.x,P)?(this.z=P,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const g=Math.hypot(this.x-w,this.z-y);this.speed=o>0?g/o:0;const z=this.env.groundY(this.x,this.z);Math.abs(z-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=z,this.y+=(z-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const S=this.phase;this.phase+=g*(t.run?2.15:2.6),Math.floor(S/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((x=this.onStep)==null||x.call(this,this.speed))}apply(o,t,n){const s=this.eye-(this.eye-1.05)*this.crouchT,a=t,c=Math.min(1,this.speed/Nr),l=Math.abs(Math.sin(this.phase))*(.022+.03*c)*a*Math.min(1,this.speed/.6),f=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),d=Math.sin(n*1.6)*.004*a,p=Math.cos(this.yaw),v=Math.sin(this.yaw);o.position.set(this.x+p*f,this.y+s+l+d-this.dip*a,this.z+v*f),o.rotation.order="YXZ";const u=ee.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*c;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*a,-this.yaw,u)}}function Br(e,o,t=!1){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){const c=s.getChannelData(a);let l=0,f=0,d=0;for(let p=0;p<n;p++){const v=Math.random()*2-1;t?(l=.99765*l+v*.099,f=.963*f+v*.2965,d=.57*d+v*1.0526,c[p]=(l+f+d+v*.1848)*.18):c[p]=v}}return s}function Vr(e,o,t){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){const c=s.getChannelData(a);for(let l=0;l<n;l++){const f=l/e.sampleRate;c[l]=(Math.random()*2-1)*Math.pow(1-f/o,3)*.5}for(const l of t){const f=Math.floor((l+a*.0031)*e.sampleRate);f<n&&(c[f]+=.6*(1-l/o))}}return s}class uf{constructor(o){it(this,"ctx",null);it(this,"master");it(this,"dry");it(this,"wetIn");it(this,"wetOut");it(this,"passageSend");it(this,"courtSend");it(this,"noise");it(this,"pink");it(this,"cicadas",[]);it(this,"pools");it(this,"poolGain");it(this,"poolPanner");it(this,"outside");it(this,"nextSong",0);it(this,"nextVoice",0);it(this,"birds");it(this,"whistle");it(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=Br(t,3),this.pink=Br(t,6,!0);const n=t.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=t.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(n).connect(s).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=t.createConvolver();a.buffer=Vr(t,.75,[.009,.018,.027,.041,.055]);const c=t.createConvolver();c.buffer=Vr(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(c).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=t,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,t,n,s=3,a=1.2){const c=this.ctx.createPanner();return c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=s,c.rolloffFactor=a,c.positionX.value=o,c.positionY.value=t,c.positionZ.value=n,c}beds(){const o=this.ctx;{const t=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const s=o.createGain();s.gain.value=.016;const a=o.createOscillator();a.frequency.value=.07;const c=o.createGain();c.gain.value=.009,a.connect(c).connect(s.gain),a.start(),t.connect(n).connect(s).connect(this.outside)}for(const[t,n,s]of[[-214,8.3,.67],[-75,11.8,.84]]){const a=o.createBiquadFilter();a.type="lowpass",a.frequency.value=750,a.Q.value=-3;const c=o.createGain();c.gain.value=.037;const l=o.createOscillator();l.frequency.value=1/n;const f=o.createGain();f.gain.value=.022,l.connect(f).connect(c.gain);const d=o.createGain();d.gain.value=420,l.connect(d).connect(a.frequency),l.start(),this.loop(this.pink,s).connect(a).connect(c).connect(this.panner(t,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const t=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const s=o.createOscillator();s.frequency.value=.6;const a=o.createGain();a.gain.value=300,s.connect(a).connect(n.frequency),s.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),t.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const t=this.ctx,n=[];for(const s of o)n.every(a=>Math.hypot(a.x-s.x,a.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const a=this.loop(this.noise,1),c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=4200+Math.random()*2500,c.Q.value=6;const l=t.createGain();l.gain.value=0;const f=t.createOscillator();f.type="square",f.frequency.value=55+Math.random()*60;const d=t.createGain();d.gain.value=.5,f.connect(d).connect(l.gain),f.start();const p=t.createGain();p.gain.value=0;const v=this.panner(s.x,3.5,s.z,2.5,1.4);a.connect(c).connect(l).connect(p).connect(v),v.connect(this.dry),v.connect(this.wetIn),this.cicadas.push({g:p,p:v,x:s.x,z:s.z})}}add(o){const t=o.filter(n=>n.kind==="cicada");this.birds.push(...t),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(t)}song(o,t){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const a=this.birds.filter(v=>{const u=Math.hypot(o-v.x,t-v.z);return u>5&&u<17}),c=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!c){this.nextSong=1/0;return}const l=this.panner(c.x,4.4,c.z,8,.65);l.connect(this.outside);const f=.91+Math.random()*.18;let d=n.currentTime+.04;const p=(v,u,r,h,i)=>{const w=n.createOscillator();w.setPeriodicWave(this.whistle);const y=v*(.9+Math.random()*.2);w.frequency.setValueAtTime(u*f,d),w.frequency.exponentialRampToValueAtTime(r*f,d+y*.32),w.frequency.exponentialRampToValueAtTime(h*f,d+y*.86),w.frequency.exponentialRampToValueAtTime(h*f*.92,d+y);const b=n.createGain();b.gain.setValueAtTime(0,d);const g=i*(2+Math.random()*.5);b.gain.linearRampToValueAtTime(g,d+.012),b.gain.exponentialRampToValueAtTime(g*.65,d+y*.62),b.gain.linearRampToValueAtTime(0,d+y),w.connect(b).connect(l),w.start(d),w.stop(d+y),d+=y+.008+Math.random()*.014};if(!s)p(.19,1740,2310,2100,.021),p(.1,2040,1790,1590,.016),d+=.08+Math.random()*.12,p(.13,1470,1690,2590,.019),Math.random()<.7&&p(.15,2610,2490,1780,.014);else{p(.095,2980,3550,2460,.012),d+=.1;const v=3+Math.floor(Math.random()*4);for(let u=0;u<v;u++){const r=3420-u*95;p(.062,r,r*1.15,r*.75,.012-u*.001)}}this.nextSong=d+2.2+Math.random()*4.8}step(o,t,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,a=s.currentTime,c=s.createBufferSource();c.buffer=this.noise;const l=s.createBiquadFilter(),f=s.createBiquadFilter(),d=s.createGain(),p=(n?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let v=.06;switch(o){case"glaze":l.type="bandpass",l.frequency.value=3200,l.Q.value=1.5,v=.09;break;case"pebble":l.type="bandpass",l.frequency.value=2200,l.Q.value=.6,v=.12;break;case"rubber":l.type="lowpass",l.frequency.value=320,l.Q.value=.7,v=.08;break;case"deck":l.type="bandpass",l.frequency.value=1500,l.Q.value=1,v=.05;break;default:l.type="bandpass",l.frequency.value=2400,l.Q.value=1.1,v=.06}if(f.type="peaking",f.frequency.value=350,f.gain.value=8,d.gain.setValueAtTime(0,a),d.gain.linearRampToValueAtTime(.32*p,a+.004),d.gain.exponentialRampToValueAtTime(.001,a+v),c.playbackRate.value=.94+Math.random()*.12,c.connect(l).connect(f).connect(d),d.connect(this.dry),d.connect(this.wetIn),c.start(a,Math.random()*2,v+.02),o==="pebble")for(let u=1;u<3;u++){const r=s.createBufferSource();r.buffer=this.noise;const h=s.createGain();h.gain.setValueAtTime(0,a+u*.025),h.gain.linearRampToValueAtTime(.12*p,a+u*.025+.003),h.gain.exponentialRampToValueAtTime(.001,a+u*.025+.04),r.connect(l),r.connect(h).connect(this.dry),r.start(a+u*.025,Math.random()*2,.05)}}update(o,t,n,s,a,c){if(!this.ctx)return;const l=this.ctx,f=l.listener,d=l.currentTime;f.positionX&&(f.positionX.setTargetAtTime(o,d,.05),f.positionY.setTargetAtTime(t,d,.05),f.positionZ.setTargetAtTime(n,d,.05),f.forwardX.setTargetAtTime(Math.sin(s),d,.05),f.forwardY.value=0,f.forwardZ.setTargetAtTime(-Math.cos(s),d,.05),f.upX.value=0,f.upY.value=1,f.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,d,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),d,.3),this.cicadas.forEach((u,r)=>{const h=Math.max(0,Math.sin(c*(.09+r*.013)+r*2.1));u.g.gain.setTargetAtTime(.019*h*h*(1-.6*a),d,.5)});let p=1/0,v;for(const u of this.pools){const r=Math.hypot(o-u.x,n-u.z);r<p&&(p=r,v=u)}v&&(this.poolPanner.positionX.value=v.x,this.poolPanner.positionZ.value=v.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-p/14),d,.4),this.outside.gain.setTargetAtTime(1-a*.59,d,.32),this.enabled&&d>=this.nextSong&&this.song(o,n)}}const Ni=Jt([-100.46,74.56],[45.08,-26.42]),Rn=(e,o)=>i0(Ni,e,o),Wf=(e,o)=>kt(Ni,e,o),pf={x0:-125,x1:-46,z0:38,z1:154};function Es(e,o,t,n,s,a,c){const[l,f]=Rn(n,s);return{id:e,label:o,photo:"IMG_"+t,x:l,z:f,yaw:a,pitch:c,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const Bi=[Es("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Es("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Es("E2B","Eva · bench",2727,38.4,0,235,-20),Es("E2C","Teodoro · inland",2493,0,40,329.6,-15),Es("E2D","Eva · paving",2732,18.8,0,218,-45),Es("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[J1,Ur]=$r.find(e=>e.id==="jorge").points,mf=Jt([J1[0],J1[1]],[Ur[0]-J1[0],Ur[1]-J1[1]]),w1=(e,o)=>i0(mf,e,o),vf={x0:-140,x1:-15,z0:100,z1:198};function Ds(e,o,t,n,s,a,c,l){const[f,d]=w1(n,s);return{id:e,label:o,photo:"IMG_"+t,x:f,z:d,yaw:a,pitch:c,fov:62,note:l}}const Vi=[Ds("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Ds("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Ds("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Ds("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Ds("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Ds("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],gf=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),wf=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],xf={x0:-130,x1:49,z0:90,z1:245},Ui=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...wf,...gf],za=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:l0(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function bf(e){if(!e)return null;const o=e.toUpperCase();return o==="X3"?za[0]:za.find(t=>t.id===o)??null}function c1(e,o,t,n,s,a,c=a+.3){const l=Jt(o,[n[0]-o[0],n[1]-o[1]]);return{a:e,b:t,frame:l,strip:a,mouth:c,length:kt(l,...n)[0],cross:kt(l,...s)[0]}}const Hi=[c1("elena",Rn(-24.5,0),"eva",Rn(-13,0),Rn(-16.9,0),.5),c1("elena",Rn(56,0),"eva",Rn(47,0),Rn(51.4,0),.36),c1("eva",Rn(0,76),"jorge",w1(93.415,-2),[-60.1,142.8],.34),c1("jorge",w1(39,0),"coast",w1(39,6),w1(39,2.4),4),c1("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],Hr=.7,yf=.4;function Mf(e,o,t){return Hi.some(n=>{if(e!==n.a&&e!==n.b)return!1;const[s,a]=kt(n.frame,o,t);return Math.abs(a)>n.strip?!1:e===n.a?s>=0&&s<=n.cross+Hr:s>=n.cross-Hr&&s<=n.length})}function Sf(e,o,t){for(const n of Hi){if(e!==n.a&&e!==n.b)continue;const[s,a]=kt(n.frame,o,t);if(s<0||s>n.length||Math.abs(a)>n.mouth)continue;const c=e===n.a?1:-1;if((s-n.cross)*c<yf)continue;const l=Math.max(-n.strip+.05,Math.min(n.strip-.05,a));return{to:c>0?n.b:n.a,spot:i0(n.frame,s,l),back:i0(n.frame,n.cross-c*.8,l)}}return null}const[Q1,ta]=n2.points,ea=Jt([(Q1[0]+ta[0])/2,(Q1[1]+ta[1])/2],[ta[1]-Q1[1],Q1[0]-ta[0]]);function zf(e,o,t,n){if(e!=="coast")return null;const[s,a]=kt(ea,o,t),c=Math.sin(n)*ea.ax-Math.cos(n)*ea.az;return Math.abs(s)>.75||Math.abs(a)>.6||c*-Math.sign(s)<.6?null:i0(ea,-Math.sign(s)*1.1,0)}const pe=e=>document.getElementById(e);function r1(e,o){pe("loader-bar").style.width=Math.round(e*100)+"%",pe("loader-text").textContent=o}function Ec(e){const o=pe("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",pe("loader").hidden=!0}const kf=()=>new Promise(e=>requestAnimationFrame(()=>e()));function Pf(e,o){if(xo(uo[1],e,o)||xo(uo[2],e,o))return"Calle Elena · covered walkway";if(xo(uo[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Zt.x0&&e<Zt.x1&&o>Zt.z0&&o<Zt.z1)return"North pool";if(e>2&&o>68)return"Picasso beach lane · provisional";if(Ce(e,o,Hs)||Ce(e,o,Os))return"Main car park · provisional";if(e>-92&&E1(e,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(e>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let t="",n=9;for(const s of Fo){const a=On(s,e,o).d;a<n&&(n=a,t=s.name)}return t}const Ho={elena:{views:[...Nc,...za],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:Bi,bounds:pf,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:Vi,bounds:vf,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:Ui,bounds:xf,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function Af(){var Rt;s2(),_2();const e=Ml(),o=(Rt=e.cam)==null?void 0:Rt.toUpperCase();let t=["eva","jorge","coast"].find(n0=>Ho[n0].views.some(z0=>z0.id===o))??"elena";const n=()=>Ho[t].views[0];O5();{const n0=new URLSearchParams(location.search);n0.get("el")&&(Fs.el=Number(n0.get("el"))),n0.get("az")&&(Fs.az=Number(n0.get("az")))}o1&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const s=pe("view"),a=new Mr(e.time?{time:e.time}:{});e.quality?a.value.quality=e.quality:o1&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=Mr.defaultQuality(!0)),(e.cam||!e.hud)&&(a.value.flashlight=!1);let c;try{c=new Vl(s,()=>a.value)}catch(n0){Ec("WebGL 2 is required. "+n0.message);return}if(!c.caps.webgl2||!c.caps.halfFloat){Ec("This browser lacks WebGL 2 with half-float render targets.");return}c.debug=e.debug;const l=c.renderer,f=new Rc,d=new T2(62,16/9,.05,400);f.add(d),r1(.05,"Lighting the sky");const p=new Zl(l);f.add(p.dome);const v=new E2(16777215,1);v.castShadow=!0,f.add(v,v.target),c.sun=v;const u=new D2(16773596,0,22,.42,.55,1.6);u.position.set(.12,-.18,0),u.target.position.set(0,-.3,-4),d.add(u,u.target);let r=n().shafts??1,h=n().warm??0,i=0;c.viewEV=n().ev??0;let w=dr(a.value.time);const y=()=>Ho[t].bounds??[void 0,H2,O2][i],b=()=>{$5(v,w.dir,jn[a.value.quality].shadowSize,y()),l.shadowMap.needsUpdate=!0},g=()=>i>0&&a.value.time==="golden"?.85:h,z=()=>{Vt.uSkyWarm.value=g(),w=dr(a.value.time),v.color.copy(w.colour),v.intensity=Vt.uSunIntensity.value,c.sunColor.copy(w.colour).multiplyScalar(Vt.uSunIntensity.value/7),c.shaftGain=(a.value.time==="golden"?3.45:1)*r,c.flare=a.value.time==="midday"?.5:1,b(),p.refreshEnvironment(f);const n0=Math.max(.1,Math.sin(w.sun.elevation*Math.PI/180)),z0=Vt.uSunIntensity.value*Math.pow(n0,.6)*.42*(1+.9*Vt.uSkyWarm.value);Vt.uGroundBounce.value.setRGB(w.colour.r*.4*z0,w.colour.g*.26*z0,w.colour.b*.17*z0)},S=jn[a.value.quality];c.setQuality(S);const M=()=>Math.min(window.devicePixelRatio||1,2),m=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],x=()=>{const[n0,z0]=m();c.fit(n0,z0,e.w?1:M()),d.aspect=n0/z0,d.fov=n0<z0?78:62,d.updateProjectionMatrix()};x(),z(),r1(.15,"Building "+Ho[t].name),await kf();const A={elena:async()=>{var Z0;const n0=Y5().catch(et=>(console.warn("Miguel banana unavailable",et),null)),z0=await lf(f,(et,yt)=>r1(.15+.7*et,yt),jn[a.value.quality]),R0=await n0;return R0&&((Z0=z0.group.getObjectByName("W1"))==null||Z0.add(R0)),z0},eva:async()=>(await La(async()=>{const{buildEva:n0}=await import("./index-B9EnUolJ.js");return{buildEva:n0}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]),import.meta.url)).buildEva(f),jorge:async()=>(await La(async()=>{const{buildJorge:n0}=await import("./index-Dfd5fMAL.js");return{buildJorge:n0}},__vite__mapDeps([15,1,2,4,5,8,9,6,7,10,11,12,13,14]),import.meta.url)).buildJorge(f),coast:async()=>(await La(async()=>{const{buildCoast:n0}=await import("./index-CCIxSPxe.js");return{buildCoast:n0}},__vite__mapDeps([16,1,2,8,4,5,9,17,7,10,18,6,11,12,13,14]),import.meta.url)).buildCoast(f)},G={},q=async n0=>{const z0=G[n0];if(z0)return z0;const R0=await A[n0](),Z0=R0.walkable;return R0.walkable=(et,yt)=>Z0(et,yt)||Mf(n0,et,yt),G[n0]=R0};let P=await q(t);c.setAirBoxes(P.airs),l.shadowMap.needsUpdate=!0;const T=new df({walkable:(n0,z0)=>P.walkable(n0,z0),groundY:(n0,z0)=>P.groundY(n0,z0),slide:(n0,z0)=>{var R0;return(R0=P.slide)==null?void 0:R0.call(P,n0,z0)}});function E(n0=!1){var et;const z0=t==="elena"&&(i>0?T.x>-103||T.z<-15:T.x>-95||T.z<-25),R0=i===2?T.z>22&&T.x>-48:T.z>28&&T.x>-42,Z0=z0?R0?2:1:0;Z0!==i&&(i=Z0,Vt.uSkyWarm.value!==g()?z():b()),(et=P.sections)!=null&&et.update(T.x,T.z,n0)&&(l.shadowMap.needsUpdate=!0)}const R=new uf(P.emitters);R.setEnabled(a.value.sound);let W=Ho[t].bounds?Ho[t].views.find(n0=>n0.id===o):yl(e.cam)??bf(e.cam)??null;const D=(n0,z0=!0)=>{T.teleport(n0.x,n0.z,n0.yaw,n0.pitch,n0.y),E(!0);const R0=n0.time??"golden";z0&&(c.viewEV=n0.ev??0);const Z0=n0.sunEl??NaN,et=n0.sunAz??NaN;z0&&(h=n0.warm??0);const yt=z0?g():Vt.uSkyWarm.value,fe=!(Object.is(Bn.el,Z0)&&Object.is(Bn.az,et))||yt!==Vt.uSkyWarm.value;if(Vt.uSkyWarm.value=yt,z0&&(r=n0.shafts??1,c.shaftGain=(a.value.time==="golden"?3.45:1)*r,Bn.el=Z0,Bn.az=et),z0&&(!e.time&&a.value.time!==R0||fe)){e.time||(a.value.time=R0),z();const de=document.getElementById("s-time");de&&(de.value=R0)}if(c.glareWorld=null,c.glareAmt=0,z0&&n0.glare){T.apply(d,0,0),d.updateMatrixWorld();const Ct=new a0(n0.glare[0]*2-1,n0.glare[1]*2-1,.5).unproject(d).sub(d.position).normalize();c.glareWorld=d.position.clone().addScaledVector(Ct,11),c.glareAmt=n0.glare[2]}const xe=pe("compare");xe.src="photos-ref/"+n0.photo+".jpg"};D(W??n(),!!W);const _=W2(location.search),L=!!_&&P.walkable(_[0],_[1]);L&&(T.teleport(..._),c.glareWorld=null,c.glareAmt=0,E(!0));for(const n0 of document.querySelectorAll(".to-base")){const z0=()=>{n0.href=tr(T,(W==null?void 0:W.id)??null)};for(const R0 of["pointerdown","contextmenu","focus","click"])n0.addEventListener(R0,z0)}T.apply(d,0,0),r1(.92,"Compiling shaders"),await l.compileAsync(f,d),r1(1,"Ready"),pe("loader").hidden=!0;let C=e.autostart||!e.hud?"play":"title",H=!!W&&(!e.hud||e.autostart)&&!e.hud;const N=new Set,V={move:new Re,run:!1,crouch:!1,lookDX:0,lookDY:0};let U=!1,J=!1;const c0={id:-1,x:0,y:0,cx:0,cy:0},g0={id:-1,x:0,y:0};let p0=!1,q0=0,F0=0;const V0=.0022,rt=pe("hud"),x0=pe("panel"),nt=pe("title"),ht=n0=>{const z0=pe("toast");z0.textContent=n0,z0.classList.add("show"),clearTimeout(ht.h),ht.h=window.setTimeout(()=>z0.classList.remove("show"),1800)};let E0;const b0=n0=>{C=n0,E0==null||E0.setEnabled(n0==="play"&&e.hud),nt.hidden=n0!=="title",rt.hidden=n0==="title"||!e.hud,x0.hidden=n0!=="pause",n0!=="play"&&document.pointerLockElement&&document.exitPointerLock()};b0(C),_&&!L&&ht("You can't stand at that spot in Afterlight yet");const ft=()=>{C==="play"&&a.value.sound&&R.start()};window.addEventListener("click",ft),window.addEventListener("pointerdown",ft),window.addEventListener("touchend",ft,{passive:!0});const Y0=()=>{if(!(o1||!e.hud))try{const n0=s.requestPointerLock();n0&&typeof n0.catch=="function"&&n0.catch(()=>{})}catch{}};pe("explore").addEventListener("click",()=>{H=!1,b0("play"),Y0()});const C0=()=>b0("pause");pe("title-gear").addEventListener("click",C0),pe("btn-pause").addEventListener("click",C0),pe("panel-close").addEventListener("click",()=>b0(nt.hidden||C!=="title"?"play":"title")),pe("btn-resume").addEventListener("click",()=>{b0("play"),Y0()}),pe("btn-restart").addEventListener("click",()=>{D(n()),b0("play"),Y0(),ht(Ho[t].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&C==="play"&&!o1&&!(E0!=null&&E0.isBusy())&&b0("pause")}),s.addEventListener("click",()=>{C==="play"&&!document.pointerLockElement&&Y0()}),window.addEventListener("keydown",n0=>{var z0,R0;E0!=null&&E0.isBusy()||(n0.repeat||ft(),N.add(n0.code),n0.code==="Escape"&&(C==="pause"?(b0("play"),Y0()):C==="play"&&b0("pause")),C==="play"&&(n0.code==="KeyF"&&!n0.shiftKey&&(a.set("flashlight",!a.value.flashlight),ht(a.value.flashlight?"Torch on":"Torch off")),n0.code==="KeyF"&&n0.shiftKey&&((R0=(z0=document.documentElement).requestFullscreen)==null||R0.call(z0)),n0.code==="KeyG"&&(a.set("bounce",!a.value.bounce),ht(a.value.bounce?"Bounced light on":"Bounced light off")),n0.code==="KeyC"&&(U=!U),n0.code==="KeyP"&&y0()))}),window.addEventListener("keyup",n0=>N.delete(n0.code)),window.addEventListener("blur",()=>N.clear()),document.addEventListener("mousemove",n0=>{C==="play"&&(document.pointerLockElement===s?(V.lookDX+=n0.movementX*V0,V.lookDY+=n0.movementY*V0):p0&&(V.lookDX+=(n0.clientX-q0)*V0*1.4,V.lookDY+=(n0.clientY-F0)*V0*1.4,q0=n0.clientX,F0=n0.clientY))}),s.addEventListener("mousedown",n0=>{p0=!0,q0=n0.clientX,F0=n0.clientY}),window.addEventListener("mouseup",()=>p0=!1);const J0=pe("stick"),j0=J0.querySelector("i");J0.addEventListener("touchstart",n0=>{const z0=n0.changedTouches[0],R0=J0.getBoundingClientRect();c0.id=z0.identifier,c0.cx=R0.left+R0.width/2,c0.cy=R0.top+R0.height/2,c0.x=(z0.clientX-c0.cx)/(R0.width/2),c0.y=(z0.clientY-c0.cy)/(R0.height/2),n0.preventDefault()},{passive:!1});const O=n0=>{for(const z0 of Array.from(n0.changedTouches))if(z0.identifier===c0.id){const R0=J0.getBoundingClientRect();let Z0=(z0.clientX-c0.cx)/(R0.width/2),et=(z0.clientY-c0.cy)/(R0.height/2);const yt=Math.hypot(Z0,et);yt>1&&(Z0/=yt,et/=yt),c0.x=Z0,c0.y=et,j0.style.transform="translate("+Z0*34+"px,"+et*34+"px)"}else z0.identifier===g0.id&&(V.lookDX+=(z0.clientX-g0.x)*.0048,V.lookDY+=(z0.clientY-g0.y)*.0048,g0.x=z0.clientX,g0.y=z0.clientY);n0.preventDefault()},Y=n0=>{for(const z0 of Array.from(n0.changedTouches))z0.identifier===c0.id&&(c0.id=-1,c0.x=c0.y=0,j0.style.transform=""),z0.identifier===g0.id&&(g0.id=-1)};s.addEventListener("touchstart",n0=>{if(C!=="play")return;const z0=n0.changedTouches[0];g0.id<0&&(g0.id=z0.identifier,g0.x=z0.clientX,g0.y=z0.clientY),n0.preventDefault()},{passive:!1}),window.addEventListener("touchmove",O,{passive:!1}),window.addEventListener("touchend",Y),window.addEventListener("touchcancel",Y),pe("btn-crouch").addEventListener("click",()=>U=!U),pe("btn-run").addEventListener("click",()=>{J=!J,pe("btn-run").classList.toggle("on",J)}),pe("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const K=[["exposure",n0=>(n0>=0?"+":"")+n0.toFixed(1)+" EV"],["bodycam",n0=>Math.round(n0*100)+"%"],["motion",n0=>Math.round(n0*100)+"%"],["sharpness",n0=>Math.round(n0*100)+"%"]];for(const[n0,z0]of K){const R0=pe("s-"+n0),Z0=pe("o-"+n0);R0.value=String(a.value[n0]),Z0.textContent=z0(Number(R0.value)),R0.addEventListener("input",()=>{a.set(n0,Number(R0.value)),Z0.textContent=z0(Number(R0.value))})}const e0=pe("s-quality"),m0=()=>e0.querySelectorAll("button").forEach(n0=>n0.classList.toggle("on",n0.dataset.q===a.value.quality));m0(),e0.querySelectorAll("button").forEach(n0=>n0.addEventListener("click",()=>{const z0=n0.dataset.q;a.set("quality",z0),c.setQuality(jn[z0]),x(),z(),m0(),ht(jn[z0].label)}));const X=pe("s-time");X.value=a.value.time,X.addEventListener("change",()=>{a.set("time",X.value),z()});const d0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[n0,z0]of d0){const R0=pe(n0);R0.checked=!!a.value[z0],R0.addEventListener("change",()=>a.set(z0,R0.checked))}a.on((n0,z0)=>{for(const[R0,Z0]of d0)Z0===z0&&(pe(R0).checked=!!n0[Z0]);z0==="sound"&&(R.setEnabled(n0.sound),n0.sound&&R.start())});const S0=pe("photo-views");for(const n0 of[...Nc,...za,...Ui,...Vi,...Bi]){const z0=document.createElement("button");z0.innerHTML="<b>"+n0.id+"</b>"+n0.label,z0.title=n0.note+" ("+n0.photo+")",z0.addEventListener("click",()=>{b0("play"),Y0();const R0=Object.keys(Ho).find(Z0=>Ho[Z0].views.includes(n0));R0===t?D(n0):B0(R0,()=>D(n0))}),S0.appendChild(z0)}const w0=pe("t-compare");w0.addEventListener("change",()=>pe("compare").hidden=!w0.checked);const y0=()=>{c.render(f,d,{time:performance.now()/1e3,dt:1/60});const n0=s.toDataURL("image/jpeg",.92),z0=document.createElement("a"),R0=new Date,Z0=et=>String(et).padStart(2,"0");z0.download="villacana-"+R0.getFullYear()+"-"+Z0(R0.getMonth()+1)+"-"+Z0(R0.getDate())+"T"+Z0(R0.getHours())+"-"+Z0(R0.getMinutes())+"-"+Z0(R0.getSeconds())+".jpg",z0.href=n0,z0.click(),ht("Still saved")};pe("btn-save").addEventListener("click",y0),e.hud&&(E0=q2({source:"afterlight",scene:f,camera:d,canvas:s,ignoreObject:p.dome,standing:()=>({position:[T.x,T.y,T.z],view:"first"}),links:()=>({openUrl:new URL(C2(T,(W==null?void 0:W.id)??null),location.href).href,inspectUrl:new URL(tr(T,(W==null?void 0:W.id)??null),location.href).href}),resetInput:()=>{N.clear(),p0=!1,c0.id=g0.id=-1,c0.x=c0.y=0},draw:()=>c.render(f,d,{time:performance.now()/1e3,dt:1/60}),onBusyChange:n0=>{n0&&document.pointerLockElement&&document.exitPointerLock()}}),E0.setEnabled(C==="play")),window.addEventListener("resize",x);const k0=pe("veil");let $0=!1,L0=0;const st=n0=>new Promise(z0=>setTimeout(z0,n0)),ot=async(n0,z0)=>{if(!$0){$0=!0,L0=performance.now(),k0.textContent=n0,k0.classList.add("on");try{await st(200),await z0()}finally{$0=!1,k0.classList.remove("on")}}},B0=(n0,z0,R0)=>ot(G[n0]?"":"Opening "+Ho[n0].name,async()=>{let Z0;try{const et=!G[n0];Z0=await q(n0),et&&R.add(Z0.emitters)}catch(et){console.warn("Could not open "+n0,et),R0==null||R0(),ht("Could not open "+Ho[n0].name+". Check your connection");return}f.remove(P.group),f.add(Z0.group),P=Z0,t=n0,W=n(),i=0,c.glareWorld=null,c.glareAmt=0,c.setAirBoxes(P.airs),z(),z0(),E(!0),T.apply(d,0,0),await l.compileAsync(f,d),l.shadowMap.needsUpdate=!0}),tt=(n0,z0)=>T.teleport(n0,z0,T.yaw*180/Math.PI,T.pitch*180/Math.PI),wt=()=>{if($0)return;const n0=Sf(t,T.x,T.z);if(n0){B0(n0.to,()=>tt(...n0.spot),()=>tt(...n0.back));return}const z0=zf(t,T.x,T.z,T.yaw);z0&&ot("",()=>tt(...z0))};let xt=performance.now(),Bt=0,Tt=0,K0=0,at=0,ut="",lt=0;const pt={camera:d,pipeline:c,scene:f,store:a,player:T,frames:0,fps:0,openPanel:C0,goHero:D,get world(){return P},get region(){return t},get moving(){return $0},builds:()=>G};window.__pilot=pt;const It=n0=>{const z0=Math.min(.1,(n0-xt)/1e3);if(xt=n0,$0&&k0.classList.contains("on")&&n0-L0>200){requestAnimationFrame(It);return}const R0=n0/1e3;Vt.uTime.value=R0;const Z0=a.value;if(Vt.uBounce.value+=((Z0.bounce?1:0)-Vt.uBounce.value)*Math.min(1,z0*6),u.intensity=Z0.flashlight?14:0,$0)T.speed=0;else if(C==="play"&&!H){const et=yt=>N.has(yt)?1:0;V.move.set(et("KeyD")-et("KeyA")+c0.x,et("KeyW")+et("ArrowUp")-et("KeyS")-et("ArrowDown")-c0.y),V.lookDX+=(et("ArrowRight")-et("ArrowLeft"))*z0*1.8,V.run=N.has("ShiftLeft")||N.has("ShiftRight")||J||Math.hypot(c0.x,c0.y)>.95,V.crouch=U,T.update(z0,V,Z0.motion),wt()}else C==="title"&&(V.lookDX=Math.sin(R0*.15)*6e-4,V.lookDY=0,V.move.set(0,0),T.update(z0,V,Z0.motion));if(V.lookDX=0,V.lookDY=0,T.apply(d,H?0:Z0.motion,R0),E(),p.follow(d),R.update(d.position.x,d.position.y,d.position.z,T.yaw,P.coverAt(T.x,T.z),R0),C==="play"&&e.hud){const et=Ho[t].place??Pf(T.x,T.z);et!==ut&&(ut=et,lt=R0,pe("place").textContent=et),pe("place").style.opacity=R0-lt<3.5?"1":"0"}P.motes.group.visible=Z0.shafts,P.motes.bind(v,c.height/(2*Math.tan(d.fov*Math.PI/360))),c.render(f,d,{time:R0,dt:z0}),Bt++,at++,K0+=z0,K0>1&&(Tt=at/K0,at=0,K0=0),pt.frames=Bt,pt.fps=Math.round(Tt),requestAnimationFrame(It)};T.onStep=n0=>R.step(P.surfaceAt(T.x,T.z),n0,V.crouch),requestAnimationFrame(It)}Af().catch(e=>Ec(String(e&&e.message?e.message:e)));export{qt as M,Ni as a,rf as b,mf as c,w1 as d,ui as e,Qh as f,Kh as g,Ce as h,No as i,Wf as l,gt as m,Ea as p,G0 as r,kt as t,me as x};
