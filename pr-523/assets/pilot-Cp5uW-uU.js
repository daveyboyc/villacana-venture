const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-M-cLwaS-.js","./materials-BjRgV2Zf.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-CI8MM4qJ.js","./play-notes-store-DiBM46Hq.js","./geom-nXPzhRTs.js","./materials-DqP83Rlw.js","./slice-buildings-DMwhBGkv.js","./main-pool-lawn-B9KvY3NG.js","./silvia-paving-DHlGafKB.js","./notes-tool-CTaHmaTt.js","./notes-tool-9mmj261b.css","./catalog-CUFDb4Wo.js","./modulepreload-polyfill-B5Qt9EMX.js","./site-links-BFOZq_-j.js","./index-Co0XoMOX.js","./index-BTLi1TJ7.js","./ground_plan_main_pool-DcTXUJm9.js","./dali_car_park_details-BouH5pxL.js"])))=>i.map(i=>d[i]);
var _2=Object.defineProperty;var C2=(e,o,t)=>o in e?_2(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var at=(e,o,t)=>C2(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as Ei,P as ae,Q as xo,R as D1,S as Di,s as L2,T as _n,K as o1,U as j2,V as Es,W as Rc,X as B2,Y as Oa,Z as F2,$ as or,m as Os,a0 as bn,n as so,a1 as qi,a2 as no,a3 as M1,a4 as N2,a5 as _o,a6 as He,a7 as nr,a8 as ac,a9 as q1,aa as Gc,ab as Tn,ac as Ri,ad as V2,ae as U2,af as H2,ag as Wc,ah as $2,ai as O2,aj as Y2,ak as Pa,al as X2,am as _c,an as Le,ao as Aa,ap as zn,t as Z2,N as K2,_ as cc}from"./play-notes-store-DiBM46Hq.js";import{C as Mt,V as Do,a as a0,D as J2,R as sr,H as Ya,B as Fo,F as ye,O as Q2,S as ar,M as Yt,b as cr,W as Gi,L as F1,c as Ce,d as Ze,U as Cc,e as tl,f as el,N as ol,g as nl,P as sl,h as al,i as cl,j as te,I as Ko,k as rl,l as il,m as ll,n as hl,o as p1,p as Wi,q as _i,r as fl,s as dl,t as Xo,G as mo,u as X1,v as zr,w as rr,x as Z1,Q as ts,y as Yn,z as ul,A as pl,E as ir,J as Po,K as us,T as cn,X as Ci,Y as ml,Z as ba,_ as ln,$ as vl,a0 as gl,a1 as N1,a2 as xs,a3 as Li,a4 as wl,a5 as kr,a6 as xl,a7 as bl,a8 as yl,a9 as Ml,aa as Sl,ab as zl}from"./materials-BjRgV2Zf.js";import{c as fo,d as En,a as So,b as Xa,t as kl,e as Ps,p as Pl,f as rc,g as Zn,l as Pr,h as ya,m as Al}from"./notes-tool-CTaHmaTt.js";import{a as Il}from"./asset-DmZE65Zp.js";import{m as Tl,r as El,b as Ar,a as Dl}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";function po(e){let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length];o+=n[0]*s[1]-s[0]*n[1]}return o/2}function Se(e,o,t){let n=!1;for(let s=0,a=t.length-1;s<t.length;a=s++){const c=t[s][0],r=t[s][1],l=t[a][0],d=t[a][1];r>o!=d>o&&e<(l-c)*(o-r)/(d-r)+c&&(n=!n)}return n}function ss(e,o,t,n,s,a){const c=s-t,r=a-n,l=c*c+r*r;let d=l>0?((e-t)*c+(o-n)*r)/l:0;return d=Math.max(0,Math.min(1,d)),Math.hypot(e-(t+d*c),o-(n+d*r))}function Oo(e,o,t){let n=1/0;for(let s=0;s+1<t.length;s++)n=Math.min(n,ss(e,o,t[s][0],t[s][1],t[s+1][0],t[s+1][1]));return n}function lr(e){let o=1/0,t=1/0,n=-1/0,s=-1/0;for(const a of e)o=Math.min(o,a[0]),t=Math.min(t,a[1]),n=Math.max(n,a[0]),s=Math.max(s,a[1]);return[o,t,n,s]}function Ds(e){let o=0,t=0;for(const n of e)o+=n[0],t+=n[1];return[o/e.length,t/e.length]}function Ht(e,o){const t=Math.hypot(o[0],o[1]),n=o[0]/t,s=o[1]/t;return{ox:e[0],oz:e[1],ax:n,az:s,cx:-s,cz:n}}function yt(e,o,t){const n=o-e.ox,s=t-e.oz;return[n*e.ax+s*e.az,n*e.cx+s*e.cz]}function o0(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const $e=(e,o,t)=>Math.max(o,Math.min(t,e)),n0=(e,o,t)=>e+(o-e)*t,kn=(e,o,t)=>{const n=$e((t-e)/(o-e),0,1);return n*n*(3-2*n)},Ao={axis:Ei.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},le={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:ae.end,stoneFrom:ae.across[0]}},Ir={along:8*le.ramp.pitch-le.gate,across:2*le.ramp.pitch-(le.ramp.crossPhase+1.5*le.ramp.pitch)},wt=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:Tr,apron:ic,lane:lc}=Ao,ji=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Tr.along.map(wt)}));
  vec2 d = p - vec2(${Tr.origin.map(wt)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${wt(Ao.crossing)};
  pitch = apron ? ${wt(ic.pitch)} : ${wt(lc.pitch)};
  edge = (apron ? ${wt(ic.edge)} : ${wt(lc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${wt(Ao.slot)} : ${wt(Ao.crossing)}),
              w.y + (apron ? ${wt(ic.crossPhase)} : ${wt(lc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${wt(Ao.slot)}) < ${wt(Ao.slotHalfBand)}
      || abs(w.x-${wt(Ao.crossing)}) < ${wt(Ao.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Er,ramp:ql,porch:Dr}=le,Rl=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${wt(Er.phase)},0.);
  vec2 landing = (p + vec2(${wt(Ir.along)},${wt(Ir.across)}))
                  * (${wt(Er.pitch)}/${wt(ql.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${wt(Dr.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${wt(Dr.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,hr=`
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
`,bs=Ht(Ao.axis.origin,Ao.axis.along),No=(e,o)=>yt(bs,e,o),re=(e,o)=>o0(bs,e,o),Bi=30,Gl=Ht(fo.foot,[fo.toward[0]-fo.foot[0],fo.toward[1]-fo.foot[1]]),fr=e=>o0(Gl,Bi,-e),Za=No(...fr(0))[0],n1=[[2,.85],[6.4,.95],[Ao.slot,.57],[Ao.crossing,.57],[Za,.6]];function Ys(e){for(let o=1;o<n1.length;o++){const[t,n]=n1[o-1],[s,a]=n1[o];if(e<=s)return n+(a-n)*Math.max(0,(e-t)/(s-t))}return .6}function Wl(e,o){const[t,n]=No(e,o);return t>=2&&t<Za&&Math.abs(n)<1.15?Ys(t):void 0}function _l(e,o){const[t,n]=No(e,o);return t>=2.2&&t<Za+.35&&Math.abs(n)<(t<=11.45?.78:.69)}function Lc(e,o){const[t,n]=No(e,o);return t<25.6&&Math.abs(n)<2.3}function Cl(e,o){const[t,n]=No(e,o);return t>14&&t<25.7&&n>0&&n<2.25}function Ll(e,o){const[t,n]=No(e,o);return n>0&&n<1.25&&(Math.abs(t-17.48)<.93&&n>.67||Math.abs(t-22.83)<.86&&n>.54)}function Jo(e){const o=e.map(t=>t.length);return()=>e.forEach((t,n)=>{t.length=o[n]})}const Kn={x:-170.47,z:63.99,turn:-45,soil:.6},Fi=-.54,jo=e=>e+Fi,io={x0:-125,x1:36,z0:-86,z1:103},jl={x0:-124,x1:-14,z0:-84,z1:52},Bl={x0:-56,x1:36,z0:4,z1:104},[Ia,R1]=xo.wall.points,Ni=Math.hypot(R1[0]-Ia[0],R1[1]-Ia[1]),Eo=Ht(R1,[R1[0]-Ia[0],R1[1]-Ia[1]]);function _e(e,o){return o0(Eo,e,-o)}function V1(e,o){const[t,n]=yt(Eo,e,o);return[t,-n]}const hc=D1.frame.origin,qr=D1.frame.toward,as=Ht(hc,[qr[0]-hc[0],qr[1]-hc[1]]);function qn(e,o){return o0(as,e,o)}function Fl(e,o){return yt(as,e,o)}const Ka=e=>{const o=Di.streets.find(t=>t.id===e);if(!o)throw new Error("Missing street in street_layout.json: "+e);return o.points},s1=Di.mainParkingRing,Ta=Ka("picasso"),U1=Ka("picasso-beach-lane"),es=Ka("picasso-access"),Ea=Ka("bolivia"),G1=U1[0],Da=U1[U1.length-1],Xs=Math.hypot(Da[0]-G1[0],Da[1]-G1[1]),Zs=Ht(G1,[Da[0]-G1[0],Da[1]-G1[1]]);function gn(e,o){return o0(Zs,e,-o)}function Vi(e,o){const[t,n]=yt(Zs,e,o);return[t,-n]}const a1=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],wn=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],qa=xo.island.centre,Ui=xo.island.radius,Rr=Math.atan2(-as.cz,-as.cx),Gr=Math.atan2(-Eo.az,-Eo.ax),[fc,Wr]=xo.centreRow.points,jc=Ht(fc,[Wr[0]-fc[0],Wr[1]-fc[1]]),Nl=Math.atan2(jc.az,jc.ax),[dc,_r]=xo.southRow.points,Vl=Ht(dc,[_r[0]-dc[0],_r[1]-dc[1]]),Hi=[...[8,16,26,36,48,58,68].map((e,o)=>{const[t,n]=qn(e,.35);return{id:`west-n-${o}`,x:t,z:n,angle:Rr,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((e,o)=>{const[t,n]=qn(e,.35);return{id:`west-s-${o}`,x:t,z:n,angle:Rr,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((e,o)=>{const t=o%2===0,[n,s]=o0(jc,e,t?-2.4:2.4);return{id:`centre-${o}`,x:n,z:s,angle:Nl+(t?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Gr,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Gr,length:3.9,width:1.72,height:1.46,seed:.78}],H1=En.centreRowPalms.items.map(e=>e.at),Ul=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],Hl=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],$l=So.parterre.corners,Bc=_n.mouth.bollard;function h0(e,o){let t=L2(e,o)+Fi;const[n,s]=No(e,o);if(n>=122&&n<=130&&Math.abs(s)<=4){const a=$e((128-n)/5,0,1);t=t+(-.27-t)*a*$e((4-Math.abs(s))/1.5,0,1)}return t}function Ol(e,o){const[t,n]=No(e,o);return!!(t>=123&&t<=143&&Math.abs(n)<=5.5||e>=io.x0&&e<=io.x1&&o>=io.z0&&o<=io.z1&&(Se(e,o,s1)||Se(e,o,a1)||Se(e,o,wn)||Oo(e,o,es)<=5.5||Oo(e,o,Ta)<=7.5||Oo(e,o,U1)<=6.5||Oo(e,o,Ea)<=6))}function Yl(e,o){if(!Ol(e,o))return;let t=h0(e,o);const[n,s]=V1(e,o);if(n>=-.8&&n<=27){const r=n>=2&&n<=10.2?-2.4:0,l=n>=14?2.6:1.65;s>=r&&s<=l&&(t+=.12*$e((27-n)/2.2,0,1))}const[a,c]=Vi(e,o);if(a>=0&&a<=Xs&&c>=-2.95&&c<=-1.65&&(t+=.12),Se(e,o,wn)){const[,r]=yt(Vl,e,o);if(r>=1.95&&r<=3.25)t+=.28*$e((r-1.95)/1.3,0,1);else if(r>3.25){const l=$e((r-3.25)/2.4,0,1);t+=.28*(1-l)+.02*l}}return t}function Xl(e,o,t=.28){for(const n of Hi){const s=e-n.x,a=o-n.z,c=Math.cos(n.angle),r=Math.sin(n.angle),l=s*c+a*r,d=-s*r+a*c;if(Math.abs(l)<n.length*.5+t&&Math.abs(d)<n.width*.5+t)return!0}return!1}function Zl(e,o){if(e<io.x0||e>io.x1||o<io.z0||o>io.z1)return!1;let t=!1;const[n,s]=No(e,o);n>=122.3&&n<=141.5&&Math.abs(s)<(n<134?.68:1.55)&&(t=!0),!t&&Oo(e,o,es)<=.85&&(t=!0),!t&&(Se(e,o,s1)||Se(e,o,a1))&&(t=!0),!t&&Se(e,o,wn)&&(t=!0),!t&&(Oo(e,o,Ea)<=2.3||Oo(e,o,Ta)<=2.75)&&(t=!0);const[a,c]=Vi(e,o);if(!t&&a>=-1.5&&a<=Xs+2.5&&c>=-2.7&&c<=1.65&&(t=!0),!t)return!1;const[r,l]=V1(e,o);if(r>=-Ni-.25&&r<=.35&&Math.abs(l)<.45)return!1;const[d,p]=Fl(e,o);if(!(d>=74.7&&d<=78.3)&&d>=.5&&d<=105.5&&Math.abs(p-3.2)<.42||Math.hypot(e-qa[0],o-qa[1])<Ui+.35)return!1;for(const[f,i]of H1)if(Math.hypot(e-f,o-i)<.85)return!1;if(Se(e,o,Ul)||Se(e,o,Hl)||Se(e,o,$l)||Xl(e,o))return!1;for(const[f,i]of[[-10.1,49.2],[-9.1,50.6]]){const u=e-f,h=o-i,w=u*Eo.ax+h*Eo.az,x=-u*Eo.az+h*Eo.ax;if(Math.abs(w)<.78+.28&&Math.abs(x)<.56+.28)return!1}return!(Math.hypot(e-Bc[0],o-Bc[1])<.48)}const W1=93.6,S1=W1-Xa.end,ne=-.27,z1=-Xa.across[0],ps=Xa.risers.map(e=>W1-e),Ks=71.7,c1=123;function Us(e,o){return o<z1?ne*ps.filter(t=>e>t).length/ps.length:ne*$e((e-S1)/Xa.end,0,1)}function Kl(e,o){const[t,n]=No(e,o);return t>=Ks&&t<=c1&&Math.abs(n)<=.95?Us(t,n):t>=94.6&&t<=96.6&&n>=-2&&n<-.95?ne:Yl(e,o)}function Jl(e,o){const[t,n]=No(e,o);return t>=64&&t<=c1+.25&&Math.abs(n)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&n>-1.76&&n<0||Zl(e,o)}function uc(e,o){const[t,n]=re(e,o);return{x:t,z:n}}const Ql=[[26,-.45,1.5],[29.7,-.45,1.5]],Hn=Ht(o1.center,o1.forward),Rn=(e,o)=>o0(Hn,e,o),$i=(e,o)=>yt(Hn,e,o),{beds:t5,openings:e5,doorway:pc,paving:Fc}=j2,Nc=[...Fc.sections,...Ql],r1=Nc.slice(1).flatMap(([e,o,t],n)=>{const[s,a,c]=Nc[n];return s<e?[{a:s,b:e,l:a,r:o,t:c,s:t}]:[]});function Cr(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,n]=$i(e,o),s=.23;if(t<-7.6||t>Nc.at(-1)[0]-s)return!1;if(t<.35)return Math.abs(n)<o1.opening/2-s;const a=r1.find(r=>t<=r.b),c=(t-a.a)/(a.b-a.a);return n>a.l+(a.r-a.l)*c+s&&n<a.t+(a.s-a.t)*c-s}const Oi=e5.map(e=>{const[o,t]=e.facade,n=t[0]-o[0],s=t[1]-o[1],a=Ht(o,[n,s]);return{...e,frame:a,mid:Math.hypot(n,s)*e.at}}),Oe=Ht([...le.origin],[...le.along]),Be=le.end,k1=[0,10,18,20.78,22.212226,23.61,29.5,Be],Go=e=>-.88552083*Math.max(0,(e-29.5)/(Be-29.5)),yn=(e,o=0)=>o0(Oe,e,o+Go(e)),mc=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(le.gate-le.ramp.end)/13.2];function xe(e){const o=Math.max(1,k1.findIndex(t=>t>=e));return mc[o-1]+(mc[o]-mc[o-1])*(e-k1[o-1])/(k1[o]-k1[o-1])}function Ja(e,o){const[t,n]=yt(Oe,e,o);return[t,n-Go(t)]}function o5(e,o){const[t,n]=Ja(e,o);if(Math.abs(t-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(t>=-1e-7&&t<=Be&&Math.abs(n)<=1)return xe(t)}function n5(e,o){const[t,n]=Ja(e,o);if(!(t<-.5||t>Be||Math.abs(n)>1.5))return Math.abs(t-22.212226)<.77&&n<-.74?!0:t>=-1e-7&&Math.abs(n)<(t>Be-.45?.61:.77)}const s5=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,n])=>[[e,t],[o,t],[o,n],[e,n]].map(([s,a])=>o0(Oe,s,a)));function a5(e,o){const[t,n]=yt(Oe,e,o);return t>11&&t<34.6&&n>-4.2&&n<5.4}const c5=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,n,s])=>{const[a,c]=yn(Number(o));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:a,z:c,yaw:Number(t),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),r5=[{s:11.45,c:-2.34,y:2.29,nx:-Oe.ax,nz:-Oe.az},{s:26.68,c:1.04,y:2.03,nx:-Oe.cx,nz:-Oe.cz}].map(({s:e,c:o,y:t,nx:n,nz:s})=>{const[a,c]=o0(Oe,e,o);return{x:a,y:t,z:c,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),P1={x0:-186,x1:-117,z0:10,z1:126},i5={x0:-250,x1:-100,z0:-20,z1:140},l5=36.4552,h5=-5.05,[f5,d5]=Rn(-1.45,0),[u5,p5]=Rn(12,.14),dr=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...c5,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...uc(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...uc(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...uc(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:f5,z:d5,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:u5,z:p5,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function m5(e){if(!e)return null;const o=e.toUpperCase();return dr.find(t=>t.id===o)??null}const Xn={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},ea={grain:.019,halo:.032,fringe:0,distort:.103},Lr={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function v5(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),n=s=>{const a=e.get(s);return a?Number(a):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in Xn?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:n("w"),h:n("h"),debug:e.get("debug")}}const m1=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function oa(){const e=new J2(new Uint16Array(4),1,1,1);return e.format=sr,e.type=Ya,e.needsUpdate=!0,e}const Ut={uTime:{value:0},uSunDir:{value:new a0(0,1,0)},uSunColor:{value:new Mt(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new Mt(.8,.6,.4)},uSkyZenith:{value:new Mt(.1,.2,.4)},uSkyMid:{value:new Mt(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new Mt(1,.5,.2)},uSkyGround:{value:new Mt(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:oa()},uProbeB:{value:oa()},uProbeC:{value:oa()},uProbeD:{value:oa()},uProbeOrigin:{value:new a0(0,0,0)},uProbeSize:{value:new a0(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Do(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Do(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Do(0,0,-100,1))},uGroundBounce:{value:new Mt(.25,.14,.08)},uSkyWarm:{value:0}},ur=new Fo;ur.setAttribute("position",new ye([-1,-1,0,3,-1,0,-1,3,0],3));ur.setAttribute("uv",new ye([0,0,2,0,0,2],2));const g5="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",K1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,w5=new Q2(-1,1,1,-1,0,1),Yi=new ar,pr=new Yt(ur,void 0);pr.frustumCulled=!1;Yi.add(pr);function un(e,o,t={}){return new cr({vertexShader:g5,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function pn(e,o,t){pr.material=o,e.setRenderTarget(t),e.render(Yi,w5)}function Sn(e,o,t={}){return new Gi(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:Ya,format:sr,minFilter:F1,magFilter:F1,depthBuffer:!1,generateMipmaps:!1,...t})}const x5=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${K1}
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
}`,b5=`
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
}`;class y5{constructor(o,t){at(this,"rt");at(this,"tmp");at(this,"gtao");at(this,"blur");at(this,"frame",0);this.rt=Sn(o,t,{type:Cc}),this.tmp=Sn(o,t,{type:Cc}),this.gtao=un(x5,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Ze},uProj:{value:new Ze},uRes:{value:new Ce(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=un(b5,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new Ce(1/o,1/t)},uProjInv:{value:new Ze}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,n,s){const a=this.gtao.uniforms;a.tDepth.value=n,a.tG.value=s,a.uProjInv.value.copy(t.projectionMatrixInverse),a.uProj.value.copy(t.projectionMatrix),a.uFrame.value=this.frame++%16,pn(o,this.gtao,this.tmp);const c=this.blur.uniforms;c.tAO.value=this.tmp.texture,c.tDepth.value=n,c.uProjInv.value.copy(t.projectionMatrixInverse),pn(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const M5=`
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
}`,S5=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class z5{constructor(o,t){at(this,"down",[]);at(this,"up",[]);at(this,"downMat");at(this,"upMat");at(this,"levels",5);this.downMat=un(M5,{tSrc:{value:null},uTexel:{value:new Ce},uClamp:{value:40}}),this.upMat=un(S5,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new Ce},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(Sn(o/s,t/s)),this.up.push(Sn(o/s,t/s))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,n,s){let a=t,c=n,r=s;for(let v=0;v<this.levels;v++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/c,1/r),pn(o,this.downMat,this.down[v]),a=this.down[v].texture,c=this.down[v].width,r=this.down[v].height;let l=this.down[this.levels-1].texture,d=this.down[this.levels-1].width,p=this.down[this.levels-1].height;for(let v=this.levels-1;v>=0;v--)this.upMat.uniforms.tLow.value=l,this.upMat.uniforms.tHigh.value=this.down[v].texture,this.upMat.uniforms.uTexel.value.set(1/d,1/p),this.upMat.uniforms.uMix.value=v===this.levels-1?0:.85,pn(o,this.upMat,this.up[v]),l=this.up[v].texture,d=this.up[v].width,p=this.up[v].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const k5=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${K1}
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
}`,P5=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${K1}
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
}`,A5=`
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
}`;class I5{constructor(o,t){at(this,"merged");at(this,"ldr");at(this,"fxaa");at(this,"merge");at(this,"comp");this.merged=Sn(o,t,{generateMipmaps:!0,minFilter:tl}),this.ldr=Sn(o,t,{type:Cc}),this.fxaa=un(A5,{tSrc:{value:null},uRes:{value:new Ce(o,t)}}),this.merge=un(k5,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new Ce(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new Do(0,0,0,0)},uGRes:{value:new Ce(o,t)}}),this.comp=un(P5,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new Ce(o,t)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:ea.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:ea.halo},uFringe:{value:ea.fringe},uDistort:{value:ea.distort},uAutoExp:{value:1},uSunUV:{value:new a0},uSunCol:{value:new Mt},uFlare:{value:1},uGlare:{value:new a0},uWarm:Ut.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,n,s){this.merge.uniforms.uHazeCol.value.set(o,t,n,s)}mergeInputs(o,t,n,s,a,c,r,l,d){const p=this.merge.uniforms;p.tDepth.value=r??null,l&&(p.uNear.value=l.near,p.uFar.value=l.far),d&&p.uShaftRes.value.copy(d),p.tColor.value=t,p.tG.value=n,p.tAO.value=s,p.tShaft.value=a,p.tSSR.value=c,p.uAO.value=s?1:0,p.uShaft.value=a?1:0,p.uSSR.value=c?1:0,pn(o,this.merge,this.merged)}finish(o,t,n,s,a){const c=this.comp.uniforms;c.uSunUV.value.copy(a.sunUV),c.uSunCol.value.copy(a.sunCol),c.uFlare.value=a.flare,a.glare?c.uGlare.value.copy(a.glare):c.uGlare.value.set(0,0,0),c.tHdr.value=t,c.tBloom.value=n,c.tExp.value=s,c.tG.value=a.gbuf,c.uCourt.value=a.court,c.uEV.value=a.ev,c.uBodycam.value=a.bodycam,c.uSharp.value=a.sharp,c.uGrain.value=a.grain,c.uTime.value=a.time,c.uTone.value=a.tone,c.uAutoExp.value=a.auto?1:0,pn(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,pn(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const T5=`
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
}`;class E5{constructor(){at(this,"a",Sn(1,1));at(this,"b",Sn(1,1));at(this,"mat");at(this,"first",1);this.mat=un(T5,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new Ce(1,1)}})}get texture(){return this.a.texture}render(o,t,n,s,a,c){const r=this.mat.uniforms;r.tColor.value=t,r.tG.value=c,r.tPrev.value=this.a.texture,r.uDt.value=Math.min(a,.1),r.uFirst.value=this.first,r.uSize.value.set(n,s),this.first=0,pn(o,this.mat,this.b);const l=this.a;this.a=this.b,this.b=l}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Ge={segments:24,rectangles:8,mats:4,air:4};function i1(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function Gs(e){return{value:Array.from({length:e},()=>new Do(0,0,0,0))}}function na(e,o){const t=new Map;for(const n of e){if(!n.id||t.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);t.set(n.id,n)}return t}function D5(e){const o=na(e,"section"),t=new Map;let n=0,s=0,a=0;for(const x of o.values()){t.set(x.id,na(x.lanes,x.id+" lane")),na(x.rectangles,x.id+" rectangle"),na(x.mats,x.id+" mat");for(const g of x.lanes){if(g.pts.length<2)throw Error(`Empty lane ${x.id}/${g.id}`);n+=g.pts.length-1}s+=x.rectangles.length,a+=x.mats.length}i1("lane segments",n,Ge.segments),i1("rectangles",s,Ge.rectangles),i1("mats",a,Ge.mats);const c=Gs(Ge.segments),r=Gs(Ge.segments),l=Gs(Ge.rectangles),d=Gs(Ge.rectangles),p=Gs(Ge.rectangles),v=Gs(Ge.mats),f={value:new Do(0,0,0,0)};let i=0,u=0,h=0;for(const x of o.values()){const g=t.get(x.id);for(const m of[...g.keys()].sort()){const M=g.get(m);let y=0;for(let S=1;S<M.pts.length;S++){const[b,z]=M.pts[S-1],[P,T]=M.pts[S],R=Math.hypot(P-b,T-z);if(!(R>0&&Number.isFinite(R)&&M.hw>0))throw Error(`Invalid segment ${x.id}/${m}/${S-1}`);c.value[i].set(b,z,P,T),r.value[i++].set(M.hw,M.front,y,M.kind),y+=R}}for(const m of x.rectangles)l.value[u].set(m.f.ox,m.f.oz,m.f.ax,m.f.az),d.value[u].set(m.a0,m.a1,m.c0,m.c1),p.value[u++].set(m.kind,m.y,0,0);for(const m of x.mats)v.value[h].set(m.x,m.z,m.along,m.angle),f.value.setComponent(h++,m.across)}function w(x,g,m){var y,S;const M=(S=(y=t.get(x))==null?void 0:y.get(g))==null?void 0:S.pts;if(!(M!=null&&M[m])||!M[m+1])throw Error(`Missing paving axis ${x}/${g}/${m}`);return{value:new Do(...M[m],...M[m+1])}}return{segment:w,uniforms:{uLaneA:c,uLaneB:r,uRectA:l,uRectB:d,uRectC:p,uMatA:v,uMatAcross:f}}}const q5=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${Ge.air}]; uniform vec4 uAirB[${Ge.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${K1}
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
  for (int i = 0; i < ${Ge.air}; i++) {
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
  for (int i = 0; i < ${Ge.air}; i++) {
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
}`;class R5{constructor(o,t,n,s){at(this,"rt");at(this,"mat");at(this,"frame",0);at(this,"invVP",new Ze);i1("shaft air boxes",s.length,Ge.air),this.rt=Sn(o,t);const a=Array.from({length:Ge.air},()=>new Do),c=Array.from({length:Ge.air},()=>new Do);s.forEach((r,l)=>{a[l].set(r.cx,r.cz,r.halfLen,r.halfWidth),c[l].set(r.ax,r.az,r.density,r.height)}),this.mat=un(q5,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Ze},uCam:{value:new a0},uSunDir:{value:new a0},uSunColor:{value:new Mt},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:c}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,a,c){const r=s.shadow.map;if(!r)return!1;const l=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),l.tDepth.value=n,l.tShadow.value=r.texture,l.uShadowMat.value.copy(s.shadow.matrix),l.uCam.value.copy(t.position),l.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),l.uSunColor.value.copy(a),l.uFrame.value=this.frame++%32,l.uTime.value=performance.now()/1e3,l.uNear.value=t.near,l.uFar.value=t.far,l.uGain.value=c,l.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,pn(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const G5=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${K1}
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
}`;class W5{constructor(o,t,n){at(this,"rt");at(this,"mat");at(this,"frame",0);this.rt=Sn(o,t),this.mat=un(G5,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Ze},uProjInv:{value:new Ze},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,a){const c=this.mat.uniforms;c.tColor.value=n,c.tDepth.value=s,c.tG.value=a,c.uProj.value.copy(t.projectionMatrix),c.uProjInv.value.copy(t.projectionMatrixInverse),c.uFrame.value=this.frame++%16,pn(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const _5=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class C5{constructor(o,t){at(this,"renderer");at(this,"sceneRT");at(this,"width",2);at(this,"height",2);at(this,"preset",Xn.balanced);at(this,"caps");at(this,"ao",null);at(this,"shafts",null);at(this,"ssr",null);at(this,"bloom");at(this,"exposure",new E5);at(this,"comp");at(this,"debugMat",un(_5,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));at(this,"airs",[]);at(this,"sun",null);at(this,"sunColor",new Mt(1,1,1));at(this,"shaftGain",1);at(this,"flare",1);at(this,"glareWorld",null);at(this,"glareAmt",0);at(this,"glareV",new a0);at(this,"hazeDensity",.03);at(this,"hazeScale",1.1);at(this,"preRender",[]);at(this,"debug",null);at(this,"fixedExposure",null);at(this,"viewEV",0);at(this,"sunUV",new a0);at(this,"sunTmp",new a0);at(this,"camera",null);at(this,"shaftResV",new Ce(1,1));this.settings=t;const n=new el({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=ol,n.outputColorSpace=nl,n.shadowMap.enabled=!0,n.shadowMap.type=sl,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),a=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=Ut.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,n,s=1){let a=o*n,c=t*n;const r=this.preset.maxPixels,l=Math.min(1,Math.sqrt(r/(a*c)))*s;a=Math.max(2,Math.round(a*l)),c=Math.max(2,Math.round(c*l)),!(a===this.width&&c===this.height&&this.sceneRT)&&(this.width=a,this.height=c,this.renderer.setPixelRatio(1),this.renderer.setSize(a,c,!1),this.build())}build(){var d,p,v,f;const o=this.width,t=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(d=this.sceneRT)==null||d.dispose();const a=new al(o,t);a.type=cl,this.sceneRT=new Gi(o,t,{type:Ya,format:sr,count:2,samples:s,minFilter:F1,magFilter:F1,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const c=i=>[Math.max(2,Math.round(o*i)),Math.max(2,Math.round(t*i))];if((p=this.ao)==null||p.dispose(),this.ao=null,n.gtao!=="off"){const[i,u]=c(n.gtao==="half"?.5:1);this.ao=new y5(i,u)}(v=this.shafts)==null||v.dispose();const[r,l]=c(n.rayScale);if(this.shafts=new R5(r,l,n.steps,this.airs),(f=this.ssr)==null||f.dispose(),this.ssr=null,n.ssr!=="off"){const[i,u]=c(n.ssr==="half"?.5:1);this.ssr=new W5(i,u,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new z5(o,t),this.comp?this.comp.resize(o,t):this.comp=new I5(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,n){const s=this.renderer,a=this.settings();for(const f of this.preRender)f(s,o,t);this.camera=t,Ut.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const c=this.sceneRT.depthTexture,r=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let d=null;this.ao&&a.ao&&(this.ao.render(s,t,c,l),d=this.ao.rt.texture);let p=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(s,t,c,this.sun,this.sunColor,this.shaftGain)&&(p=this.shafts.rt.texture);let v=null;this.ssr&&a.reflections&&(this.ssr.render(s,t,r,c,l),v=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,r,l,d,p,v,c,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,n,a),s.setRenderTarget(null)}finishFrom(o,t,n){var r;const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const l=this.debugMat.uniforms;let d=o;l.uMode.value=0,this.debug==="ao"&&this.ao?(d=this.ao.rt.texture,l.uMode.value=0):this.debug==="shafts"&&this.shafts?(d=this.shafts.rt.texture,l.uMode.value=2,l.uScale.value=1):this.debug==="g"?(d=this.sceneRT.textures[1],l.uMode.value=2,l.uScale.value=1):this.debug==="depth"?(d=this.sceneRT.depthTexture,l.uMode.value=1):this.debug==="ssr"&&this.ssr?(d=this.ssr.rt.texture,l.uMode.value=2):this.debug==="bloom"?(d=this.bloom.output,l.uMode.value=2,l.uScale.value=1):this.debug==="hdr"&&(d=this.sceneRT.textures[0],l.uMode.value=2,l.uScale.value=.3),l.tSrc.value=d,pn(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const l=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),d=l.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new a0(0,0,-1).applyQuaternion(this.camera.quaternion).dot(l)>0&&Math.abs(d.x)<.98&&Math.abs(d.y)<.98&&this.sunUV.set(d.x*.5+.5,d.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const l=this.glareWorld.clone().project(this.camera),d=this.glareWorld.clone().sub(this.camera.position),p=new a0(0,0,-1).applyQuaternion(this.camera.quaternion);d.dot(p)>0&&Math.abs(l.x)<.95&&Math.abs(l.y)<.95&&this.glareV.set(l.x*.5+.5,l.y*.5+.5,this.glareAmt)}const a=(r=this.camera)==null?void 0:r.position,c=a&&n.time==="midday"&&n.tone==="filmic"&&this.fixedExposure===null?1-te.smoothstep(Math.hypot(a.x+151.8,a.z-58.4),3.1,7):0;this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{court:c,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:t.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const n=this.renderer,s=this.settings();for(const v of this.preRender)v(n,o,t);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const a=this.sceneRT.depthTexture,c=this.sceneRT.textures[0],r=this.sceneRT.textures[1];let l=null;this.ao&&s.ao&&(this.ao.render(n,t,a,r),l=this.ao.rt.texture);let d=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,t,a,this.sun,this.sunColor,this.shaftGain)&&(d=this.shafts.rt.texture);let p=null;return this.ssr&&s.reflections&&(this.ssr.render(n,t,c,a,r),p=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,c,r,l,d,p,a,t,this.shaftRes()),this.comp.merged.texture}}const xn=Math.PI/180;function L5(e,o,t){const s=e.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*s)%360,c=(357.528+.9856003*s)%360*xn,r=(a+1.915*Math.sin(c)+.02*Math.sin(2*c))*xn,l=(23.439-4e-7*s)*xn,d=Math.asin(Math.sin(l)*Math.sin(r)),p=Math.atan2(Math.cos(l)*Math.sin(r),Math.cos(r)),f=((280.46061837+360.98564736629*s)%360+t)*xn-p,i=o*xn,u=Math.sin(i)*Math.sin(d)+Math.cos(i)*Math.cos(d)*Math.cos(f),h=Math.asin(u),w=Math.atan2(Math.sin(f),Math.cos(f)*Math.sin(i)-Math.tan(d)*Math.cos(i))+Math.PI;return{elevation:h/xn,azimuth:(w/xn%360+360)%360}}function j5(e){const o=e.elevation*xn,t=e.azimuth*xn;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function B5(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*xn)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(c=>Math.exp(-c*t)),a=Math.max(...s);return[s[0]/a,s[1]/a,s[2]/a]}const F5={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Js={el:NaN,az:NaN},Jn={el:NaN,az:NaN};function jr(e){const o=F5[e],t=L5(new Date(o.when),l5,h5);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(Jn.el)&&Number.isFinite(Jn.az)&&(t.elevation=Jn.el,t.azimuth=Jn.az),Number.isFinite(Js.el)&&(t.elevation=Js.el),Number.isFinite(Js.az)&&(t.azimuth=Js.az);const n=j5(t),s=new a0(n[0],n[1],n[2]).normalize(),a=B5(e==="golden"?Math.min(t.elevation,Ut.uSkyWarm.value>0?5.5:8.5):t.elevation),c=new Mt(a[0],a[1],a[2]);return Ut.uSunDir.value.copy(s),Ut.uSunColor.value.copy(c),Ut.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),Ut.uSkyHorizon.value.setRGB(...o.horizon),Ut.uSkyMid.value.setRGB(...o.mid),Ut.uSkyZenith.value.setRGB(...o.zenith),Ut.uSkyGlow.value.setRGB(...o.glow),Ut.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:s,colour:c}}const N5=`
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
}`,V5=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Br=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${N5}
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
}`;function Fr(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const n=e?Br:Br.replace("layout(location = 1) out highp vec4 gNormal;","");return new cr({vertexShader:V5,fragmentShader:n,defines:t,uniforms:{uSunDir:Ut.uSunDir,uSunColor:Ut.uSunColor,uSkyHorizon:Ut.uSkyHorizon,uSkyMid:Ut.uSkyMid,uSkyGain:e?Ut.uSkyGain:{value:1},uExpTex:Ut.uExpTex,uSkyZenith:Ut.uSkyZenith,uSkyGlow:Ut.uSkyGlow,uSkyGround:Ut.uSkyGround,uSkyWarm:Ut.uSkyWarm,uDisc:{value:60}},side:hl,depthWrite:!1,depthTest:!1,toneMapped:!1})}class U5{constructor(o){at(this,"dome");at(this,"cubeRT");at(this,"cubeCam");at(this,"capScene",new ar);at(this,"pmrem");at(this,"envRT",null);this.renderer=o;const t=new Ko(1,3);this.dome=new Yt(t,Fr(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new Yt(t,Fr(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new rl(128,{type:Ya,generateMipmaps:!1}),this.cubeCam=new il(.1,10,this.cubeRT),this.pmrem=new ll(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Ct{constructor(){at(this,"pos",[]);at(this,"nor",[]);at(this,"uv",[]);at(this,"idx",[]);at(this,"seeds",[]);at(this,"seed",0);at(this,"extra",{});at(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,n,s,a){const c=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const r of Object.keys(this.extra)){const l=this.extraSize[r],d=a&&a[r]?a[r]:new Array(l).fill(0);for(let p=0;p<l;p++)this.extra[r].push(d[p])}return c}tri(o,t,n){this.idx.push(o,t,n)}quad(o,t,n,s,a=0,c=0,r){const l=h1(o,t,s),d=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),p=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),v=this.vertex(o,l,a,c,r),f=this.vertex(t,l,a+d,c,r),i=this.vertex(n,l,a+d,c+p,r),u=this.vertex(s,l,a,c+p,r);this.tri(v,f,i),this.tri(v,i,u)}quadUV(o,t,n,s,a,c,r,l){const d=h1(o,t,s),p=this.vertex(o,d,a[0],a[1]),v=this.vertex(t,d,c[0],c[1]),f=this.vertex(n,d,r[0],r[1]),i=this.vertex(s,d,l[0],l[1]);this.tri(p,v,f),this.tri(p,f,i)}box(o,t,n,s,a,c){this.quad([o,t,c],[s,t,c],[s,a,c],[o,a,c],o,t),this.quad([s,t,n],[o,t,n],[o,a,n],[s,a,n],-s,t),this.quad([s,t,c],[s,t,n],[s,a,n],[s,a,c],c,t),this.quad([o,t,n],[o,t,c],[o,a,c],[o,a,n],-n,t),this.quad([o,a,c],[s,a,c],[s,a,n],[o,a,n],o,-c),this.quad([o,t,n],[s,t,n],[s,t,c],[o,t,c],o,n)}obox(o,t,n,s,a,c,r,l){const d=-s,p=n,v=a/2,f=c/2,i=(m,M)=>[o+n*m+d*M,t+s*m+p*M],u=i(-v,-f),h=i(v,-f),w=i(v,f),x=i(-v,f),g=(m,M)=>this.quad([m[0],r,m[1]],[M[0],r,M[1]],[M[0],l,M[1]],[m[0],l,m[1]],0,r);g(h,u),g(w,h),g(x,w),g(u,x),this.quad([u[0],l,u[1]],[x[0],l,x[1]],[w[0],l,w[1]],[h[0],l,h[1]],0,0)}horizontal(o,t,n=!0,s,a=[]){const c=[...o];for(const f of a)c.push(...f);const r=o.map(f=>new Ce(f[0],f[1])),l=a.map(f=>f.map(i=>new Ce(i[0],i[1]))),d=p1.triangulateShape(r,l),p=n?[0,1,0]:[0,-1,0],v=this.vertexCount;for(const f of c){const i=s?s(f[0],f[1]):[f[0],f[1]];this.vertex([f[0],t,f[1]],p,i[0],i[1])}for(const f of d){const i=c[f[0]],u=c[f[1]],h=c[f[2]];(u[0]-i[0])*(h[1]-i[1])-(u[1]-i[1])*(h[0]-i[0])<0===n?this.tri(v+f[0],v+f[1],v+f[2]):this.tri(v+f[0],v+f[2],v+f[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+t)}build(){const o=new Fo;o.setAttribute("position",new ye(this.pos,3)),o.setAttribute("normal",new ye(this.nor,3)),o.setAttribute("uv",new ye(this.uv,2)),o.setAttribute("aSeed",new ye(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new ye(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new Wi(this.idx,1):new _i(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function h1(e,o,t){const n=o[0]-e[0],s=o[1]-e[1],a=o[2]-e[2],c=t[0]-e[0],r=t[1]-e[1],l=t[2]-e[2];let d=s*l-a*r,p=a*c-n*l,v=n*r-s*c;const f=Math.hypot(d,p,v)||1;return d/=f,p/=f,v/=f,[d,p,v]}const H5=`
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
`,$5=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,O5=`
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
    vec2 footPos = vec2(${fo.foot.join(",")});
    vec2 climb = normalize(vec2(${fo.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${fo.foot.join(",")});
      vec2 up = normalize(vec2(${fo.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${Es.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${Es.axis.along.join(",")}));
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
`;function At(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new fl({...o,clearcoat:1}):new dl(o);return t.shadowSide=Xo,t.onBeforeCompile=n=>{if(n.uniforms.uTime=Ut.uTime,n.uniforms.uWind=Ut.uWind,n.uniforms.uSunDir=Ut.uSunDir,n.uniforms.uSunColor=Ut.uSunColor,n.uniforms.uBounce=Ut.uBounce,n.uniforms.uProbeOn=Ut.uProbeOn,n.uniforms.uProbeA=Ut.uProbeA,n.uniforms.uProbeB=Ut.uProbeB,n.uniforms.uProbeC=Ut.uProbeC,n.uniforms.uProbeD=Ut.uProbeD,n.uniforms.uProbeOrigin=Ut.uProbeOrigin,n.uniforms.uProbeSize=Ut.uProbeSize,n.uniforms.uPcss=Ut.uPcss,n.uniforms.uFlash=Ut.uFlash,n.uniforms.uCoverA=Ut.uCoverA,n.uniforms.uCoverB=Ut.uCoverB,n.uniforms.uGroundBounce=Ut.uGroundBounce,n.uniforms.uSkyWarm=Ut.uSkyWarm,e.uniforms)for(const d of Object.keys(e.uniforms))n.uniforms[d]=e.uniforms[d];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${$5}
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
${H5}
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
`:"")+O5;s=s.replace("#include <lights_fragment_maps>",c?`#define ${c}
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=s},t.customProgramCacheKey=()=>e.key,t}function xt(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function is(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function k(e,o,t){return o+(t-o)*e()}function jt(e,o,t){const[n,s]=re(e,o);return new a0(n,t,s)}const pe=e=>[e.x,e.y,e.z];function G0(e,o,t,n,s=n,a=6){const c=t.clone().sub(o).normalize(),r=c.clone().cross(Math.abs(c.y)>.9?new a0(1,0,0):new a0(0,1,0)).normalize(),l=c.clone().cross(r),d=p=>r.clone().multiplyScalar(Math.cos(p*2*Math.PI/a)).addScaledVector(l,Math.sin(p*2*Math.PI/a));for(let p=0;p<a;p++){const v=d(p),f=d(p+1);if(a>=6&&n>=.01)for(const[i,u,h]of[[o,n,-1],[t,s,1]]){const w=pe(c.clone().multiplyScalar(h)),x=e.vertex(pe(i),w,0,0),g=m=>e.vertex(pe(i.clone().addScaledVector(m,u)),w,m.dot(r)*u,m.dot(l)*u);e.tri(x,g(h>0?v:f),g(h>0?f:v))}e.quad(pe(o.clone().addScaledVector(v,n)),pe(o.clone().addScaledVector(f,n)),pe(t.clone().addScaledVector(f,s)),pe(t.clone().addScaledVector(v,s)))}}const jn=(e,o,t)=>new a0(o*Math.cos(e),t,o*Math.sin(e));function Qa(e,o,t,n){function s(l,d,p){t(l,d,.005,.0015,3);const v=e()*.5;for(let f=0;f<11;f++){const i=f*2.4+d.x*.9,u=f%2===0||o>=.75,h=.06+e()*.085,w=.023+e()*.025,x=.035+e()*.086,g=.045+e()*.075,m=v+.18*e();u&&n(l.clone().lerp(d,f/10),i,h,w,x,g,m)}if(p&&e()<.34)for(let f=0;f<6;f++)n(d,f*1.047,.044,.03,.055+e()*.029,.025,p)}function a(l,d,p,v,f=0){for(let i=0;i<8;i++){const u=i*2.4+d,h=l.clone().add(jn(u,v*.58,p*(.34+e()*.31)));t(l,h,.017,.006,5);for(let w=0;w<5;w++){const x=u+w*.91-1.82,g=h.clone().add(jn(x,v*(.34+e()*.45),p*(.08+e()*.35)));s(h,g,f)}}}function c(l,d,p,v){t(l,d,.026,.017),t(d,p,.018,.009);for(let f=0;f<8;f++){const i=p.clone().lerp(d,e()**2),u=i.clone().add(jn(2.4*f,.19+e()*.24,e()*.45-.12));t(i,u,.009,.004,4);for(let h=0;h<4;h++)s(u,u.clone().add(jn(h*1.57,.12+e()*.15,e()*.43-.22)),v)}}function r(l,d,p){t(l,d,.133,.085,9);for(const v of p)t(d,v,.078,.051,9);for(let v=0;v<13;v++){const f=p[v%p.length],i=f.clone().add(jn(v*2.4,.23+e()*.23,.04+e()*.2)),u=i.clone().add(jn(v*2.4+.38,.39+e()*.64,.11+e()*.84));t(f,i,.042,.03),t(i,u,.03,.013);for(let h=0;h<12;h++){const w=u.clone().add(jn(h*2.4,.52,e()*.83-.31));t(u,w,.014,.004,4);for(let x=0;x<6;x++)s(w,w.clone().add(jn(x,.28,e()*.55-.26)),0)}}}return{climber:c,shrub:a,tree:r}}const Nr=new a0(0,1,0),sa=(e,o,t)=>new a0(o*Math.cos(e),t,o*Math.sin(e));function Y5(e,o){const t=new mo;t.name="W1-planting";let n=xt(3090);const s=new Ct,a=new Ct,c=new Ct;function r(w,x,g,m,M,y,S,b=2){const z=sa(x+Math.PI/2,1,0),P=sa(x,g,M);s.seed=S;const T=z.clone().multiplyScalar(8e-4);let R=[w.clone().sub(T),w,w.clone().add(T)];for(let D=1;D<=b;D++){const A=D/b,I=w.clone().addScaledVector(P,A).addScaledVector(Nr,-y*A*A),E=m*(.035+.965*Math.sin(A*Math.PI)**.64),G=I.clone().addScaledVector(Nr,-.24*E),C=[G.clone().addScaledVector(z,-E),I,G.clone().addScaledVector(z,E)];for(let q=0;q<2;q++)s.quadUV(pe(R[q]),pe(C[q]),pe(C[q+1]),pe(R[q+1]),[q/2,(D-1)/b],[q/2,A],[(q+1)/2,A],[(q+1)/2,(D-1)/b]);R=C}}const{climber:l,shrub:d,tree:p}=Qa(()=>n(),o,(w,x,g,m,M)=>{if(G0(a,w,x,Math.max(g,.007),Math.max(m,.0035),M),M===5&&w.y<.69)for(let y=1;y<=6;y++)r(w.clone().lerp(x,y/7),y*2.4+x.z,.118,.052,.095,.064,.29)},(w,x,g,m,M,y,S)=>{const b=S>.7?.93:w.y>1.55?1.57:1.17;r(w,x,g*b,m*b,M,y*b,S)});for(let w=11.82;w<25.6;w+=.245+n()*.1)d(jt(w,-1.31,.678),w,.59+.19*n(),.22);n=xt(4094428816);for(const[w,x,g]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const m=jt(w,-1.76,.67);for(let M=-2;M<=2;M++){const y=m.clone().lerp(jt(w+M*.38,-1.68,.69+x),.62),S=jt(w+M*.43,-1.73+n()*.14,.67+x+n()*.37);l(m,y,S,g)}}n=xt(3092);for(let w=-3;w<=3;w++)l(jt(28.25,-1.76,.68),jt(28.25+w*.18,-1.8,1.46),jt(28.25+w*.41,-1.69,1.87+.17*n()),.91);n=xt(3685289768);for(const w of[19.13,23.93,24.33]){const x=jt(w,-1.4,1.43+n()*.35);G0(a,jt(w+.09,-1.39,.67),x,.038,.023);for(let g=0;g<23;g++)r(x,g*2.4,.3+n()*.25,.078,.26+n()*.48,.14+g*.04,.735,8)}n=xt(687629809);const v=jt(7.5,-2.03,2.36);G0(c,jt(7.26,-1.85,1.37),v,.165,.121,9);for(let w=0;w<17;w++){const x=w*2.4,g=v.clone().add(sa(x,.48,.71-w*.056));G0(a,v,g,.026,.015);for(let m=-8;m<=8;m++)r(g,x+m*.123,.69-.003*m*m,.047,.75-w*.044,.25+n()*.31,.33+n()*.29,4)}n=xt(2770714907);for(let w=6.57;w<8.82;w+=.31)d(jt(w,-1.3,1.38),w,.19,.24,.81);n=xt(724199201);const f=jt(11.84,-1.65,1.31);G0(c,jt(11.82,-1.54,.684),f,.14,.109,9);for(let w=0;w<19;w++){const x=w*2.4,g=.63+.15*n(),m=.95-.032*w;let M=f;for(let y=1;y<=20;y++){const S=y/20,b=f.clone().add(sa(x,g*S,m*S-.38*S*S));if(G0(a,M,b,.009,.007,3),y>=3)for(const z of[-1,1])r(b,x+z*1.12,.176*Math.sin(S*2.99),.011,.088,.045,.24);M=b}}n=xt(1164211280);for(const w of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])d(jt(w,-1.53,.68),w,(w<14?1.51:.91)+.39*n(),.35,w<13?.81:.91);n=xt(3090);for(const w of[12.03,12.57,13.07,13.62,14.07])d(jt(w,-1.43,.68),w,1.39+n()*.38,.29);n=xt(1925033327);const i=jt(13.43,2.26,2.57);p(jt(13.75,2.33,0),i,[jt(13.04,2.37,3.15),jt(13.79,2.13,2.96),jt(13.39,1.76,3.34)]);const u=At({key:"W1-garden",translucency:!0,surface:`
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
}`});u.side=Xo;const h=new Yt(s.build(),u);h.name="W1-garden",h.castShadow=h.receiveShadow=!0,t.add(h);for(const[w,x,g]of[["W1-bark",a,e.bark],["W1-palmBark",c,e.palmBark]]){const m=new Yt(x.build(),g);m.name=w,m.castShadow=m.receiveShadow=!0,t.add(m)}return t.userData.dispose=()=>{t.removeFromParent();for(const w of t.children)w instanceof Yt&&w.geometry.dispose();u.dispose()},t}const Ra=Ht(re(0,0),[22.77,45.73]),ys=(e,o=0)=>o0(Ra,e,-o);function $n(e,o){const[t,n]=yt(Ra,e,o);return[t,-n]}const On=e=>.85-.04*$e((e-2)/42,0,1),Ln=[1.35,2.8],f1=Ln[0]-.38,Ga=e=>{const o=$e((1.56-e)/.56,0,1);return Ln[0]-(Ln[0]-f1)*o*o},Xi=(e,o)=>xe(e)-.39*$e((o-1)/4.3,0,1);function X5(e,o){const[t,n]=$n(e,o);if(!(t<-2||t>53||n<-2.4||n>10.5)){if(t>44){const[s,a]=Ja(e,o);if(s>=Ga(a)&&s<=Ln[1]&&a>=1&&a<=5.3)return Xi(s,a);if(s<=0&&Math.abs(a)<=1)return On(t)}if(n<=1.85||No(e,o)[0]<=2&&t<2)return On(t)}}function Z5(e,o){const[t,n]=$n(e,o);if(t<-1.45||t>53||n<-1.83||n>10.5)return!1;if(t<47.75&&n<1.72)return!0;if(t<2){const[c,r]=No(e,o);return c<2.35&&Math.abs(r)<.77}if(t<44)return!1;const[s,a]=Ja(e,o);return s<=.05&&Math.abs(a)<.76||s>Ga(a)+.2&&s<Ln[1]-.2&&a>.65&&a<5.05}const _1=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],K5=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Zi=e=>F2.find(o=>o.id===e),Pe=Zi("north-pool-gateway-patio"),on=Zi("north-pool-gateway-planter"),Je=Pe.rise,Vr=Pe.face.thickness,Ur=e=>(e.face.height??e.rise)+e.face.coping.height,J1=Rc.surfaces.find(e=>e.id==="north-pool-patio-front-paving").outline,Vc=e=>po(e.outline)>0?1:-1,Q1=(e,o)=>or(e,o),fn=B2(Pe)[0],Ms=Ht(fn.foot,fn.up),ro={r:.14,across:fn.width/2+.14,front:-.06,back:fn.run+.05},C1=Pe.insetSteps[0],Fn=Q1(Pe,C1.edge),Mn={...C1,run:(C1.risers-1)*C1.tread,width:Fn.length},Ki=Ht([(Fn.a[0]+Fn.b[0])/2-Fn.n[0]*Mn.run,(Fn.a[1]+Fn.b[1])/2-Fn.n[1]*Mn.run],Fn.n);function Ji(e){const o=[];let t=-2;for(const n of[...e.planting.edges].sort((s,a)=>s-a)){const s=Q1(e,n);n!==t+1&&o.push([s.a]),o[o.length-1].push(s.b),t=n}return o}function Wa(e,o){const t=n=>{const[s,a]=e[n],[c,r]=e[n+1],l=Math.hypot(c-s,r-a);return[-(r-a)/l,(c-s)/l]};return e.map(([n,s],a)=>{const c=t(Math.max(0,a-1)),r=t(Math.min(e.length-2,a)),l=[c[0]+r[0],c[1]+r[1]],d=o*2/Math.max(l[0]**2+l[1]**2,.8);return[n+l[0]*d,s+l[1]*d]})}const Qi=Ji(Pe).map(e=>{const{inset:o,depth:t}=Pe.planting,n=Vc(Pe),s=.1,a=(l,d)=>{const p=Math.hypot(d[0]-l[0],d[1]-l[1]);return[l[0]+(d[0]-l[0])*s/p,l[1]+(d[1]-l[1])*s/p]},c=e.length,r=[a(e[0],e[1]),...e.slice(1,-1),a(e[c-1],e[c-2])];return[...Wa(r,n*(o-t/2)),...Wa(r,n*(o+t/2)).reverse()]}),Uc=Oa.furniture.filter(e=>e.id.startsWith("station-")),aa=Oa.climbers.find(e=>e.id==="gateway-patio-climber"),J5=Oa.bollards.find(e=>e.id==="np-bollard-east"),$1=.14,L1={at:[-164.5,22.55],r:.95},Qs={length:1.8,width:.9},Q5=Oa.frontDoors.filter(e=>e.id.startsWith("gateway-patio-door")),_a=kl.walls.filter(e=>e.building==="6265201UF1366N_part3").map(e=>{const o=_1.find(c=>c.id===e.building).ring,t=o[e.edge],n=o[(e.edge+1)%o.length],s=Ht(t,[n[0]-t[0],n[1]-t[1]]),a=Math.hypot(n[0]-t[0],n[1]-t[1]);return{p:t,q:n,frame:s,length:a,windows:e.parts.map(c=>({at:c.along,width:c.width??.95})),door:Q5.find(c=>{const[r,l]=yt(s,...c.at);return Math.abs(l)<.1&&r>0&&r<a})}}),t3=Pe.edges.flatMap((e,o)=>e.kind==="house"?[Q1(Pe,o)]:[]),t2=(e,o)=>t3.some(t=>ss(...e,...t.a,...t.b)<.05&&ss(...o,...t.a,...t.b)<.05),ca=[...Pe.outline,...on.outline,...J1].reduce((e,[o,t])=>[Math.min(e[0],o),Math.min(e[1],t),Math.max(e[2],o),Math.max(e[3],t)],[1/0,1/0,-1/0,-1/0]),mr=(e,o)=>e>ca[0]-.5&&e<ca[2]+.5&&o>ca[1]-.5&&o<ca[3]+.5,e3=Math.min(...J1.map(e=>e[0]))-.3,Hr=(e,o)=>mr(e,o)&&(Se(e,o,Pe.outline)||Se(e,o,on.outline)||Se(e,o,J1)),e2=(e,o)=>{const[t,n]=yt(Ki,e,o);return t>=0&&t<Mn.run&&Math.abs(n)<=Mn.width/2?t:void 0};function o3(e,o){if(!mr(e,o))return;const t=e2(e,o);if(t!==void 0)return Je*(Math.floor(t/Mn.tread)+1)/Mn.risers;if(!Se(e,o,Pe.outline))return;const[n,s]=yt(Ms,e,o);if(n>=0&&n<fn.run&&Math.abs(s)<=fn.width/2)return fn.riser*(Math.floor(n/fn.stair.tread+1e-9)+1);for(const{frame:a,door:c}of _a)if(c!=null&&c.step){const[r,l]=yt(a,e,o),[d]=yt(a,...c.at);if(l>-.36-$1&&Math.abs(r-d)<c.width/2+.1)return Je+c.step}return Je}const ms=.2,n3=Pe.edges.flatMap((e,o)=>{if(e.open||o===Pe.openings[0].edge||o===C1.edge)return[];const{a:t,b:n,n:s}=Q1(Pe,o),a=e.kind==="house"?0:Vr/2;return[{a:[t[0]+s[0]*a,t[1]+s[1]*a],b:[n[0]+s[0]*a,n[1]+s[1]*a],r:(e.kind==="house"?.14+$1:Vr/2)+ms}]}),s3={a:o0(Ms,ro.front+ro.r,ro.across),b:o0(Ms,ro.back,ro.across),r:ro.r+ms},a3=[...n3,s3],$r=(e,o,t,n)=>Se(e,o,t)||t.some((s,a)=>ss(e,o,...s,...t[(a+1)%t.length])<n);function c3(e,o){if(!mr(e,o))return;const t=Se(e,o,Pe.outline)||e2(e,o)!==void 0;if(Math.hypot(e-L1.at[0],o-L1.at[1])<L1.r+.1||$r(e,o,on.outline,ms)||a3.some(n=>ss(e,o,...n.a,...n.b)<n.r))return!1;if(!t)return r3(e,o)?!0:void 0;if(Qi.some(n=>$r(e,o,n,ms-.05)))return!1;for(const n of Uc){const[s,a]=yt(Ht(n.at,o2(n.turn??0)),e,o);if(n.kind==="dining-set"){if(Math.abs(s)<Qs.length/2+.1+ms&&Math.abs(a)<Qs.width/2+.6+ms)return!1}else if(Math.hypot(s,a)<.28+ms)return!1}return!0}const o2=e=>[Math.cos(e*Math.PI/180),-Math.sin(e*Math.PI/180)],Or=Q1(on,35),r3=(e,o)=>Se(e,o,J1)&&ss(e,o,...Or.a,...Or.b)>1.2,Dn=.5,ls=6.19;function i3(e,o){const t=[],n=([E,G],C)=>[E,C,G],s=(E,G,C)=>n(o0(e,E,G),C),a=(E,G,C)=>n(o0(o,E,G),C),c=bn.steps.width/2,r=bn.steps.risers[0],l=bn.steps.end,d=Os.planter.ring,p=d.reduce((E,G,C)=>G[1]>d[E][1]?C:E,0),v=d.slice(p+1).map(E=>n(E,0)),f=v[0],i=v[v.length-1],u=s(r,-c,0),h=s(l,-c,Dn),w=s(ls,-c,Dn),x=s(ls,c,Dn),g=a(ae.end,ae.across[1],Dn),m=a(ae.end,1.05,Dn),M=[-139.4,Dn,99.8],y=[-141.1,0,99.8],S=s(ls+1.6,-c,0),b=(E,G,C,q)=>t.push([E,G,C],[E,C,q]);b(u,h,M,i);for(let E=1;E<v.length;E++)t.push([v[E],M,v[E-1]]);t.push([f,M,m]),b(h,w,y,M),t.push([w,S,y],[y,m,M]);const z=n(yn(Be,-1),xe(Be)),P=34.18,T=n(yn(P,-1),xe(P)),R=n(yn(P,-1.45),0);t.push([y,z,m],[y,R,z],[z,R,T]),b(f,m,g,a(.62,ae.across[1],0));const D=s(l,c,Dn),A=s(ls,1.6,0);b(h,D,x,w),b(w,x,s(ls+1.6,c,0),S),b(D,x,A,s(r,c,0)),t.push([x,A,s(ls+1.6,c,0)]);const I=t.map(([E,G,C])=>{const q=G[0]-E[0],_=G[2]-E[2],L=C[0]-E[0],W=C[2]-E[2],B=q*W-_*L,U=G[1]-E[1],N=C[1]-E[1],V=(_*N-U*W)/B,$=(U*L-q*N)/B,X=Math.hypot(V,1,$),s0=[V/X,1/X,$/X];return{a:E,b:G,c:C,dx:q,dz:_,ex:L,ez:W,det:B,normal:s0}});return{height(E,G){if(!(E<-146||E>-135||G<87||G>102))for(const{a:C,b:q,c:_,dx:L,dz:W,ex:B,ez:U,det:N}of I){const V=((E-C[0])*U-(G-C[2])*B)/N,$=((G-C[2])*L-(E-C[0])*W)/N;if(V>=-1e-8&&$>=-1e-8&&V+$<=1+1e-8)return(1-V-$)*C[1]+V*q[1]+$*_[1]}},draw(E){for(const{a:G,b:C,c:q,det:_,normal:L}of I){const W=B=>E.vertex(B,L,B[0],B[2]);E.tri(W(G),W(_<0?C:q),W(_<0?q:C))}}}}const l3=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],h3=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],vr=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],f3=K5;function Yr(e){const[o,t,n,s]=lr(e);return(a,c,r=0)=>{if(a<o-r||a>n+r||c<t-r||c>s+r)return!1;if(Se(a,c,e))return!0;if(r>0){for(let l=0,d=e.length-1;l<e.length;d=l++)if(ss(a,c,...e[d],...e[l])<r)return!0}return!1}}function n2(e){const o=e.water,t=p1.area(o.map(([s,a])=>new Ce(s,a)));if(!Number.isFinite(t)||!t||o.some(([s,a],c)=>{const[r,l]=o[(c+1)%o.length],[d,p]=o[(c+2)%o.length];return r===s&&l===a||d===s&&p===a}))throw Error("Invalid water outline: "+e.id);const n=t<0?[...o].reverse():o;return{...e,water:n,wet:Yr(n),apron:Yr(e.deck)}}const tc=n2({id:"north",centre:[-176.66,20.09],water:f3,deck:l3,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),ec=n2({id:"middle",centre:[-128.57,91.95],water:h3,deck:vr,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),d3=tc.wet,u3=ec.wet;function Hc(e,o){return tc.apron(e,o)||ec.apron(e,o)}function s2(e){function o(n,s){e.beginPath();for(const[a,c]of n)e.lineTo(a,c);e.closePath(),e.fillStyle=s,e.fill()}function t(n,s){e.strokeStyle=s,e.lineWidth=n,e.stroke()}return{draw:o,edge:t}}function p3(e,{deck:o,water:t}){e.save();const{draw:n,edge:s}=s2(e);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(t,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let a=0;a<8;a++)s(.72+a*.03,"#00000e");e.restore()}let vc;const a2=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function c2(){if(vc)return vc;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:n,edge:s}=s2(o);for(const[c,r,l,d]of[[0,-189,8,tc],[1024,-141,80,ec]]){if(o.save(),o.beginPath(),o.rect(c,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,c-r*t,-l*t),o.lineJoin="round",!c){const p=Rc.surfaces.find(v=>v.id==="north-pool-lawn");n(p.outline,"#004000");for(const v of Rc.surfaces)if(v.finish==="crazy-paving"){v.outline&&n(v.outline,"#400000");for(const f of v.lines??[]){o.beginPath();for(const[i,u]of f)o.lineTo(i,u);s(v.width,"#400000")}}}p3(o,d),o.restore()}const a=new X1(e);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=F1,vc=a,a}const[gc,Xr]=so.gateway.points,A1=Ht(so.lane.from,[so.lane.to[0]-so.lane.from[0],so.lane.to[1]-so.lane.from[1]]),j1=Ht(gc,[Xr[0]-gc[0],Xr[1]-gc[1]]),r2=-yt(j1,A1.ox,A1.oz)[1]/(j1.cx*A1.ax+j1.cz*A1.az),Fe=Ht(o0(A1,r2,0),[j1.cx,j1.cz]),Ot=Ht(fo.foot,[fo.toward[0]-fo.foot[0],fo.toward[1]-fo.foot[1]]),ee=.6,ho=fo.end,go=fo.risers,{foot:wc,toward:Zr}=bn.steps,ta=Ht(wc,[Zr[0]-wc[0],Zr[1]-wc[1]]),Ue=Ht(Es.axis.origin,Es.axis.along),Ca={id:"elena-south",name:"Calle Elena (south)",pts:qi.find(e=>e.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},Bo=Ht(ae.foot,[ae.toward[0]-ae.foot[0],ae.toward[1]-ae.foot[1]]),i2=i3(ta,Bo),gr=15.8,l1=[-154.45,99.4],La=o0(Bo,gr,0),De=Ht(l1,[La[0]-l1[0],La[1]-l1[1]]),Io=Math.hypot(La[0]-l1[0],La[1]-l1[1]),l2={id:"eva-west",name:"Calle Eva",pts:[Ca.pts[Ca.pts.length-1],ae.foot,o0(Bo,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},h2={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],l1],hw:.85,front:2.3,walk:[0,99],kind:2},$o=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[so.lane.from,so.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Ca,h2,l2],kt=Ht(no.frame.origin,no.frame.along),Co=no.frame.length,Lt=no.frame.halfWidth,St=no.level.rise,Gn=St+2.65,hn=.087,O1=.94,qs=.94,d1=no.doors.map(e=>{const o=Math.max(e.along,no.level.rampLength+qs+.26+e.width/2),t=e.width/2+.26+qs/2;return{...e,along:o,bays:[o-t,o+t]}});function $c(e,o,t=0){return Math.abs(o)<=Lt+O1-t&&d1.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-e)<qs/2-t))}const ra=M1.points.map(([e,o])=>yt(kt,e,o)),qe={a0:Co,a1:(ra[0][0]+ra[1][0])/2,hw:Math.abs(ra[0][1]-ra[1][1])/2},m3={a0:-1.6},Xe={a0:qe.a1,a1:qe.a1+5,hw:1.7,path:.95},Ne=Ht([-170.75,68.45],[.3,.954]),Ho=1.15,To=7.4,ve=1.45,Qo=ee+2.85,Oc=[-176.66,20.09],Yc=[-128.57,91.95],v3=-.16,Jt={x0:-185,x1:-168.3,z0:10.6,z1:29.4},vo=[{id:"walk-apron",f:kt,a0:m3.a0,a1:.02,c0:-Lt,c1:Lt,kind:1,y:0},{id:"walkway",f:kt,a0:0,a1:Co,c0:-Lt,c1:Lt,kind:2,y:St},{id:"walk-court",f:kt,a0:qe.a0,a1:qe.a1,c0:-qe.hw,c1:qe.hw,kind:2,y:St},{id:"miguel",f:Ne,a0:0,a1:To,c0:-ve,c1:ve,kind:2,y:ee},{id:"junction",f:Ht([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:kt,a0:Xe.a0,a1:Xe.a1-.5,c0:-.95,c1:Xe.path,kind:1,y:St},{id:"miguel-return",f:De,a0:-.25,a1:Io,c0:-1.27,c1:1.27,kind:2,y:ee}];function g3(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:n,risers:s}=no.level;return o>t[0]?Math.min(1,e/n)*St:St*s.filter(a=>e>=a).length/s.length}function w3(e,o){return e<0?0:e>=ae.end?.5+(ee-.5)*Math.min(1,(e-ae.end)/(gr-ae.end)):o>=ae.across[0]&&o<=ae.across[1]?.5*ae.risers.filter(t=>e>=t).length/ae.risers.length:.5*e/ae.end}function f2(e,o){const t=o3(e,o);if(t!==void 0)return t;const n=Kl(e,o);if(n!==void 0)return n;const s=Wl(e,o);if(s!==void 0)return s;const a=o5(e,o);if(a!==void 0)return a;const c=X5(e,o);if(c!==void 0)return c;const[r,l]=yt(kt,e,o);if(r>=0&&r<=Co&&Math.abs(l)<=Lt)return g3(r,l);if($c(r,l))return St+hn;if(r>Co&&r<=qe.a1&&Math.abs(l)<=qe.hw||r>qe.a1&&r<=Xe.a1+.3&&Math.abs(l)<=Xe.hw+.3)return St;const[d,p]=yt(ta,e,o);if(d>=0&&d<=bn.steps.end&&Math.abs(p)<=bn.steps.width/2)return Dn*bn.steps.risers.filter(M=>d>=M).length/bn.steps.count;const v=i2.height(e,o);if(v!==void 0)return v;const[f,i]=yt(Ot,e,o);if(f>0&&Math.abs(i)<2.2)return f>=ho?ee:i>=fo.across[0]?ee*go.filter(M=>f>=M).length/go.length:ee*f/ho;const[u,h]=yt(Bo,e,o);if(u>=0&&u<gr+1.1&&Math.abs(h)<1.1)return w3(u,h);const[w,x]=yt(De,e,o);if(w>-.5&&w<=Io&&Math.abs(x)<1.4)return ee;const[g,m]=yt(Ne,e,o);return g>-1&&g<To+1&&Math.abs(m)<2||os(h2,e,o).d<2?ee:0}function os(e,o,t){let n={d:1/0,s:0,side:0},s=0;for(let a=0;a+1<e.pts.length;a++){const c=e.pts[a],r=e.pts[a+1],l=r[0]-c[0],d=r[1]-c[1],p=Math.hypot(l,d);let v=((o-c[0])*l+(t-c[1])*d)/(p*p);v=Math.max(0,Math.min(1,v));const f=c[0]+l*v,i=c[1]+d*v,u=Math.hypot(o-f,t-i);u<n.d&&(n={d:u,s:s+v*p,side:Math.sign(l*(t-c[1])-d*(o-c[0]))}),s+=p}return n}function zo(e,o,t,n=0){const[s,a]=yt(e.f,o,t);return s>=e.a0-n&&s<=e.a1+n&&a>=e.c0-n&&a<=e.c1+n}function Me(e,o,t,n,s){return[o0(e,o,n),o0(e,t,n),o0(e,t,s),o0(e,o,s)]}function x3(e,o){const t=[];for(let n=0;n+1<e.pts.length;n++){const s=e.pts[n],a=e.pts[n+1],c=a[0]-s[0],r=a[1]-s[1],l=Math.hypot(c,r),d=c/l,p=r/l,v=-p*o,f=d*o,i=.02;if(t.push([[s[0]-d*i+v,s[1]-p*i+f],[a[0]+d*i+v,a[1]+p*i+f],[a[0]+d*i-v,a[1]+p*i-f],[s[0]-d*i-v,s[1]-p*i-f]]),n>0){const u=[];for(let h=0;h<16;h++){const w=h/16*Math.PI*2;u.push([s[0]+Math.cos(w)*o,s[1]+Math.sin(w)*o])}t.push(u)}}return t}function uo(e,o,t,n){const s=o.map(([a,c,r])=>[a,n??c-t,r]);if(s.some((a,c)=>!(a[1]<o[c][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(s[3],s[2],s[1],s[0]);for(let a=0;a<4;a++){const c=(a+1)%4;e.quad(s[a],s[c],o[c],o[a])}}function u1(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let v=1;v<=t;v++){const f=o[v-1],i=o[v];for(let u=0;u<4;u++){const h=(u+1)%4;e.quad(f[u],f[h],i[h],i[u])}}const[n,s,a,c]=o[0];e.quad(c,a,s,n);const[r,l,d,p]=o[t];e.quad(r,l,d,p)}function Rs(e,o){u1(e,o.map(({left:t,right:n,base:s,top:a})=>{if(!(a>s)||t[0]===n[0]&&t[1]===n[1])throw Error("Wall needs positive height and width");return[[t[0],s,t[1]],[t[0],a,t[1]],[n[0],a,n[1]],[n[0],s,n[1]]]}))}function Wo(e,o,t,n,s,a=[]){if(!(n>t))throw Error("Wall needs positive thickness");const c=[s,...a].map((v,f)=>{const i=v[0],u=v.at(-1);u&&i[0]===u[0]&&i[1]===u[1]&&(v=v.slice(0,-1));const h=po(v);if(!h)throw Error("Empty wall contour");return h>0==(f===0)?v:[...v].reverse()}),r=([v,f],i)=>{const[u,h]=o0(o,v,i);return[u,f,h]},l=c.map(v=>v.map(([f,i])=>new Ce(f,i))),d=p1.triangulateShape(l[0],l.slice(1)),p=c.flat();for(const v of[-1,1]){const f=e.vertexCount,i=[o.cx*v,0,o.cz*v];for(const u of p)e.vertex(r(u,v<0?t:n),i,...u);for(const[u,h,w]of d)v>0?e.tri(f+u,f+h,f+w):e.tri(f+u,f+w,f+h)}for(const v of c)v.forEach((f,i)=>{const u=v[(i+1)%v.length];e.quad(r(f,t),r(u,t),r(u,n),r(f,n))})}const b3=()=>At({key:"eva-mat",surface:`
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
}`}),y3=()=>At({key:"eva-cover",surface:`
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
}`});function d2(e,o,t){const n=xt(2708),s=e(At({key:"eva-leaf",params:{side:Xo},translucency:!0,surface:`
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
}`})),a=e(o.bark),c=new a0(0,1,0),r=z=>z.toArray();function l(z,P,T,R=T*.65){R=Math.max(R,.0035);const D=P.clone().sub(z).normalize(),A=D.clone().cross(Math.abs(D.y)>.96?new a0(1,0,0):c).normalize(),I=D.clone().cross(A),E=T>.036?8:3;let G=z.clone().addScaledVector(A,T),C=P.clone().addScaledVector(A,R);for(let q=1;q<=E;q++){const _=Math.PI*2*q/E,L=A.clone().multiplyScalar(Math.cos(_)).addScaledVector(I,Math.sin(_)),W=z.clone().addScaledVector(L,T),B=P.clone().addScaledVector(L,R);a.quad(r(G),r(W),r(B),r(C)),T>.024&&(a.quad(r(z),r(W),r(W),r(G)),a.quad(r(P),r(C),r(C),r(B))),G=W,C=B}}function d(z,P,T,R,D,A=0,I=n,E=1){if(T<.001)return;const G=Math.cos(P),C=Math.sin(P),q=z.clone().add(new a0(G*T,R,C*T*E)),_=z.clone().lerp(q,.49);_.y+=T*.21,s.seed=A+I();for(const L of[-1,1]){const W=_.clone().add(new a0(C*D*L,-D*.38,-G*D*L*E)),B=z.clone().lerp(q,.81).add(new a0(C*D*L*.66,T*.08,-G*D*L*E*.66));s.quadUV(r(z),r(W),r(B),r(q),[.5,0],[.5+L*.5,.48],[.5+L*.33,.81],[.5,1])}}function p(z,P,T,R=0,D=1){const A=n()*6;for(let I=0;I<T;I++){const E=P*(.51+.6*n());d(z,A+I*2.4,E,E*(n()*1.9-.96),E*(R?.43:.24),R,n,D)}}function v(z,P,T,R,D=0){const A=a.idx.length,I=s.idx.length;for(let E=0;E<R*(.55+t*.45);E++){const G=E*2.4,C=T*Math.sqrt(n()),q=z.clone().add(new a0(Math.cos(G)*C,P*(.5+n()*.51),Math.sin(G)*C));l(z,q,.009,.003);for(let _=1;_<=3;_++)p(z.clone().lerp(q,_/3),.089+T*.13,6);D&&n()<.23&&p(q,.048,7,D)}z.x>f1-T-.12&&z.x<Ln[1]+T+.12&&z.z>1&&(a.idx.length=A,s.idx.length=I)}for(const[z,P]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let T=z;T<P;T+=.14)v(new a0(T,xe(T)+.05,1.31),.35+n()*.059,.137,9);for(let T=z+.51;T<P;T+=1.26+n()*.75)v(new a0(T,xe(T)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[z,P]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let T=z;T<P;T+=.26)v(new a0(T,z>32?.66:xe(z)+.26,z>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function f(z,P,T,R,D){const A=z.clone().add(new a0(Math.cos(P)*T,T*(.31+n()),Math.sin(P)*T));if(z.x<22?(R===3&&(A.y+=.76*T),A.z=Math.max(-1.24,Math.min(A.y<2.98?-.99:.72,A.z))):A.z=Math.max(-3.19,Math.min(-2.28,A.z)),D>.035){const I=z.clone().lerp(A,.43);I.y-=.09*T,I.x+=.11*T*Math.sin(P),l(z,I,D,D*.83),l(I,A,D*.83,D*.64)}else l(z,A,D,D*.64);if(R)for(let I=0;I<3;I++)f(A,P+I*2.1+n(),T*.66,R-1,D*.56);else{const I=z.x<22?.315:.263;for(let E=0;E<4;E++)p(z.clone().lerp(A,.25*(E+1)),I,9)}}const i=new a0(31.47,.82,-3.05),u=e(o.pot);for(let z=0;z<20;z++){const P=(T,R,D)=>[i.x+Math.cos(T*Math.PI/10)*R,D,i.z+Math.sin(T*Math.PI/10)*R];u.quad(P(z,.18,.82),P(z,.265,1.24),P(z+1,.265,1.24),P(z+1,.18,.82)),u.quad(P(z,.27,1.19),P(z,.27,1.26),P(z+1,.27,1.26),P(z+1,.27,1.19)),e(o.soil).quad(P(z,0,1.24),P(z+1,.27,1.24),P(z+1,.27,1.24),P(z,.27,1.24))}const h=new a0(31.31,2.14,-2.91);l(i,h,.042);for(let z=0;z<8;z++)f(h,z*2.4,.23+.03*z,1,.018);v(new a0(31.47,1.21,-3.05),.32,.21,14);const w=new a0(17.34,.87,-1.31),x=new a0(17.04,2.73,-1.03),g=new a0(17.37,1.63,-1.26),m=[[w,.135],[w.clone().lerp(g,.68),.111],[g,.11],[g.clone().lerp(x,.22),.099],[x,.078]];for(let z=0;z<12;z++){let P=function(T,R){const[D,A]=m[T],I=R*Math.PI/6;return r(D.clone().add(new a0(Math.cos(I)*A,0,Math.sin(I)*A)))};for(let T=1;T<m.length;T++)a.quad(P(T-1,z),P(T,z),P(T,z+1),P(T-1,z+1));a.quad(r(x),P(4,z+1),P(4,z+1),P(4,z))}for(const z of[-1,1]){const P=g.clone().lerp(x,z<0?.39:.68),T=P.clone().add(new a0(z*.24,.32,.055)),R=T.clone().add(new a0(z*.46,.43,.19));l(P,T,.069,.054),l(T,R,.057,.039),f(R,z<0?2.7:.31,.58,2,.039)}for(let z=0;z<12;z++)f(x,z*2.4,.32+n()*.2,2,.028);for(let z=0;z<6;z++)f(x,z*1.04,.73+n()*.36,3,.081);for(let z=0;z<5;z++){const P=new a0(8.97+n()*.77,.83,-2.98+n()*.5),T=P.clone().add(new a0(n()*.48-.24,1.1+n(),n()*.54-.27));l(P,T,.094,.063);for(let R=0;R<9;R++){const D=.5+z*.82+R*Math.PI+.24*n(),A=T.clone().add(new a0(Math.cos(D)*n()*.83,.32+n()*.76,Math.sin(D)*n()*.87));l(T,A,.03,.015);const I=.29+n()*.73,E=.53+n()*.91,G=.213+n()*.14;s.seed=.18+n()*.77;const C=Math.cos(D),q=Math.sin(D);for(const _ of[-1,1]){let L=A,W=A.clone().add(new a0(q*.005*_,0,-C*.005*_));for(let B=1;B<=9;B++){const U=B/9,N=G*Math.pow(Math.sin(Math.PI*U),.56),V=.24*Math.sin(U*Math.PI),$=A.clone().add(new a0(C*I*U,E*U+V,q*I*U)),X=$.clone().add(new a0(q*N*_,-N*(.35+.27*Math.sin(U*11+z)),-C*N*_)),s0=(B-1)/9;if(B===1||B===9||(R+3*z+B*2+_)%13!==0)s.quadUV(r(L),r($),r(X),r(W),[.5,s0],[.5,U],[.5+.5*_,U],[.5+.5*_,s0]);else{const e0=W.clone().lerp(X,.8);s.quadUV(r(L),r($),r(e0),r(W),[.5,s0],[.5,U],[.5+.5*_,U],[.5+.5*_,s0])}L=$,W=X}}}}const M=xt(2706);function y(z){let P=z;const T=3+Math.floor(M()*5);for(let R=0;R<T;R++){const D=P.clone().add(new a0(M()*.13-.065,-.108,-.027));l(P,D,.008,.006);for(let A=0;A<6;A++){const I=.086+M()*.105;d(D,A*2.4+R,I,I*(M()-.72),I*.32,0,M)}P=D}}function S(z,P,T,R,D=1){const A=(E,G,C,q=0)=>p(E,G,C,q,D),I=z.clone().lerp(P,.68);z.x>33&&I.set(34.25,2.98,-2.12),I.x-=.16,l(z,I,.032),l(I,P,.024);for(let E=0;E<6;E++){const G=.28+.12*E,C=z.clone().lerp(I,G),q=E%2?1:-1,_=C.clone().add(new a0((.09+n()*.21)*q,.21+n()*.19,(z.z>0?-.06:.06)*D));for(let L=1;L<=3;L++){const W=C.clone().lerp(_,L/4),B=W.clone().add(new a0(q*(.06+.17*n()),n()*.29-.095,(z.z>0?-1:1)*.085*D));l(W,B,.005,.002),A(B,.165,6),R&&E>2&&n()<.42&&A(B,.065,6,R)}l(C,_,.009),A(_,.177,9),A(C,.126,6)}for(const E of[-1,1]){let G=P;for(let C=1;C<=12;C++){const q=P.clone().addScaledVector(T,C*E/12);q.y+=.13*Math.sin(C*.75)+.16*Math.sin(C*.49+z.x)-.095*n(),l(G,q,.014),q.z>3&&q.x>7.45&&q.x<14.2&&C%2===0&&y(q);for(let _=0;_<6;_++){const L=q.clone().add(new a0(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*D));l(q,L,.004),A(L,.194,8),A(q.clone().lerp(L,.49),.154,5),R&&n()<.71&&A(L,.099,9,R)}G=q}}}for(const[z,P,T]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])S(new a0(z,xe(z),P),new a0(z,xe(z)+2.06,P-.04),new a0(z===16.63?1.34:z===22?1.02:1.81,0,0),T);S(new a0(27.6,.94,.94),new a0(27.6,2.78,.935),new a0(.78,0,0),1,.165),S(new a0(28.87,.86,-1.22),new a0(28.68,3.68,-1.19),new a0(1.49,0,0),1),S(new a0(33.73,.66,-2.05),new a0(34.33,3.38,-.89),new a0(0,0,1.32),1),S(new a0(11.27,.77,-5.43),new a0(11.24,2.67,-4.58),new a0(0,0,1.68),1),S(new a0(24.05,.63,1.69),new a0(24.09,2.74,2.16),new a0(0,0,.94),1);for(let z=32.2;z<34.1;z+=.13){const P=new a0(z,.68,-2.03);for(let T=0;T<13;T++)d(P,T*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let z=16.58;z<20.63;z+=.3){const P=new a0(z,xe(16.3)+.295,-1.13);for(let T=0;T<9;T++)d(P,T*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const z of[18.52,20.86]){const P=new a0(z,.65,4.1);l(P,P.clone().addScaledVector(c,2.54),.048);for(let T=0;T<10;T++)v(P.clone().addScaledVector(c,.236*T),.36,T>7?.12:.23,13)}const b=new a0(17.86,3.17,3.82);l(new a0(18,.65,3.82),b,.103,.082);for(let z=0;z<14;z++){const P=z*2.4,T=Math.cos(P),R=Math.sin(P);let D=b;for(let A=1;A<=17;A++){const I=A/17,E=b.clone().add(new a0(T*I*1.43,2.37*I-(1.1+z*.128)*I*I,R*I*1.43));l(D,E,.013*(1-I*.8));for(const G of[-1,1])d(E,P+G*1.24,.38*Math.sin(Math.PI*I)+.04,-.215*I,.032);D=E}}for(const z of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])v(new a0(z,xe(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const z of[5.81,7.19,18.76,20.64])for(let P=0;P<5;P++)v(new a0(z,xe(z)+.05,1.47+P*.125),.25+n()*.13,.092,7)}const M3=`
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
`,[S3,ia]=r1,z3=`
  vec2 offsetMP=wp.xz-vec2(${wt(Hn.ox)},${wt(Hn.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${wt(Hn.ax)},${wt(Hn.az)})),
               dot(offsetMP,vec2(${wt(Hn.cx)},${wt(Hn.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${wt(o1.paving.along[0])} && mp.x<${wt(r1[0].a)} &&
       mp.y>=${wt(o1.paving.across[0])} && mp.y<=${wt(o1.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${r1.map(({a:e,b:o,l:t,r:n,t:s,s:a})=>`
    if(mp.x>=${wt(e)} && mp.x<${wt(o)}) bounds=mix(vec2(${wt(t)},${wt(s)}),vec2(${wt(n)},${wt(a)}),(mp.x-${wt(e)})/${wt(o-e)});`).join("")}
    bool apron=mp.x>=${wt(pc.along[0])} && mp.x<${wt(pc.along[1])} && mp.y<${wt(pc.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${wt(Fc.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${wt(ia.a)} && mp.x<${wt(ia.b)})
        right=mix(${wt(S3.s)},right,smoothstep(${wt(ia.a)},${wt(ia.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${wt(Fc.columns)}*pitch/(right-bounds.x),mp.x-${wt(r1[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,k3=new Do(kt.ox,kt.oz,kt.ax,kt.az),u2=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Kr(e=new Mt(1,1,1),o="stucco"){return At({key:o,uniforms:{uTint:{value:e},uWalkF:{value:k3}},surface:u2+`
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
  s.height = bumps * 0.03 + trowel * 0.026 + stroke * 0.012 + (mid * 0.008) * rMid2 + (fine * 0.0018) * rFine
           + fbm2(q * 18.0) * 0.003 * rMid - pits * 0.0035;
  s.height *= 1.0-.94*eastWall;
  return s;
}`})}const p2=`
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
`;function P3(){const{risers:e,stepAcross:o}=no.level;return At({key:"painted",surface:u2+p2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${wt(Ot.ax)},${wt(Ot.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${wt(Ot.ox)},${wt(Ot.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${wt(go[0])} : (course < 1.5 ? ${wt(go[1])} : ${wt(go[2])});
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
  vec2 axis = vec2(${wt(kt.ax)},${wt(kt.az)});
  vec2 rel = wp.xz - vec2(${wt(kt.ox)},${wt(kt.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${wt(e[1]-e[0])};
  float rise = ${wt(St/e.length)};
  float indexStep = floor((along - ${wt(e[0])}) / pitch + .5);
  float lip = along - (${wt(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${wt(e.length)}
      && across > ${wt(o[0])} && across < ${wt(o[1])}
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
}`})}const m2=`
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
`;function A3(e){return At({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:c2()}},surface:m2+ji+hr+`
uniform vec4 uLaneA[${Ge.segments}]; uniform vec4 uLaneB[${Ge.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${Ge.rectangles}]; uniform vec4 uRectB[${Ge.rectangles}]; uniform vec4 uRectC[${Ge.rectangles}];
uniform vec4 uMatA[${Ge.mats}];
${a2}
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
  for (int i = 0; i < ${Ge.segments}; i++) {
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
  for (int i = 0; i < ${Ge.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${wt(kt.ox)},${wt(kt.oz)})) < 0.01;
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
    kind=eva.x<${wt(le.ramp.end)} && eva.y>=${wt(le.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${wt(le.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${wt(Ao.miguelInset)};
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
    float pitch = upperEva ? ${wt(le.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${wt(Ao.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${wt(Ao.aggregate)} : 0.115;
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
  for (int i = 0; i < ${Ge.mats}; i++) {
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
  ${M3}
  ${z3}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function I3(e="terracotta"){return At({key:e,surface:m2+`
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
}`})}function T3(){return At({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function E3(){return At({key:"roof",surface:`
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
}`})}function la(e=new Mt(.28,.14,.07),o="timber"){return At({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${wt(St+hn)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function Xc(e,o){return At({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function D3(){return At({key:"glass",physical:!0,surface:`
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
}`})}function q3(){const e=At({key:"awning",surface:`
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
}`});return e.side=Xo,e}function xc(e="leaves",o=.55){const t=At({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=Xo,t}function ja(e=new Mt(.2,.15,.11),o="bark"){return At({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function R3(){return At({key:"pot",surface:`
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
}`})}function Ba(e=null,o=new Mt(.78,.78,.74),t="ceramic"){return At({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function G3(){return At({key:"coping",surface:`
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
}`})}function W3(){return At({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function _3(){return At({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function C3(){return At({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function L3({centre:e,depths:o,steps:t}){return At({key:"water",uniforms:{uBasin:{value:new Do(...e,...o)},uFlight:{value:t?new Do(...t.start,...t.forward):new Do},uBend:{value:new a0(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function j3(){return At({key:"pooltile",physical:!0,surface:`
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
}`})}function Jr(e=6){return At({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function B3(){const e=At({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=Xo,e}function Ws(e,o){return At({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function F3(){return At({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${wt(kt.ox)},${wt(kt.oz)});
  vec2 axis = vec2(${wt(kt.ax)},${wt(kt.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${wt(d1.find(e=>e.side>0).bays[1])}
                          : ${wt(d1.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${wt(Lt+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${wt(St+hn+.019)}) < .002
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
}`})}function N3(){return At({key:"soilmound",surface:`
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
}`})}function V3(e,o,t){const n=e.painted,s=e.ironBlack,a=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(s,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),u1(o(n),Array.from({length:25},(p,v)=>{const f=-5.22+v*.052,i=2.98-.4*(f+4.6)**2;return[[11.72,2.69,f],[11.72,i,f],[11.36,i,f],[11.36,2.69,f]]}));for(let p=0;p<12;p++){const v=-5.074+p*.079;t(a,11.51,11.55,v,v+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const p of[-5.66,-3.39]){t(n,11.65,11.78,p-.63,p+.63,4,5.92),t(a,11.63,11.66,p-.5,p+.5,4.1,5.72);for(let v=0;v<24;v++)t(a,11.592,11.633,p-.48,p+.48,4.11+v*.066,4.161+v*.066);t(n,11.55,11.79,p-.66,p+.66,5.73,5.85)}function c(p,v,f,i,u,h,w){const x=p-f/2,g=p+f/2,m=(S,b,z,P,T,R,D)=>t(S,b,z,v+(h>0?P:-T),v+(h>0?T:-P),i+R,i+D),M=w==="gate";M||m(e.glass,x,g,0,.035,0,u);for(const S of[x-.06,g])m(n,S,S+.06,-.012,M?.11:.122,-.04,u+.065);if(m(n,x-.09,g+.09,0,.11,u,u+.085),m(e.terracotta,x-.08,g+.08,0,.14,-.04,0),w==="grille"){for(let S=x;S<=g;S+=.106)m(s,S,S+.016,.118,.134,0,u);for(const S of[0,.19,u*.53,u-.18,u-.025])m(s,x,g,.104,.126,S,S+.024);for(const S of[x,g-.032])m(s,S,S+.032,.035,.14,0,u);m(a,p-.024,p+.024,.034,.06,0,u);return}const y=Math.ceil(f/.088);for(let S=0;S<y;S++){const b=x+S*f/y;m(S%5===1?e.timberBench:a,b,b+f/y-.003,.034,.063,.01,u)}for(const S of[x,p-.024,g-.048])m(a,S,S+.048,.06,.081,0,u);if(M){for(const S of[.01,u-.13])m(a,x,g,.064,.085,S,S+.112);m(e.brass,g-.14,g-.084,.064,.108,.89,1.04),m(e.steel,g-.22,g-.085,.106,.135,.96,.985)}else for(let S=.07;S<u-.06;S+=.06)m(a,x+.04,g-.04,.061,.09,S,S+.039)}c(12.43,-1.96,.89,.78,2.1,1,"gate"),c(6.5,3.58,.94,.77,1.92,-1,"gate"),c(19.7,4.54,1.54,.65,2,-1,"gate"),c(25.515,1.14,1,.57,2.1,-1,"gate"),c(29.245,1.92,1.05,.87,2.09,-1,"gate"),c(32.49,.61,.83,.57,2.1,-1,"gate");for(const[p,v,f]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])c(p,v,f,1.58,1.55,1,"grille");for(const[p,v,f]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])c(p,v,f,4.19,1.56,1,"shutter");for(const[p,v]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])c(p,v,1.38,4.05,1.63,-1,"shutter");for(const[p,v,f]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(n,p,v,f-.22,f+.108,6.18,6.36),t(n,p,v,f-.16,f+.045,6.36,6.47);t(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const p of[11.87,12.91])t(a,p,p+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const p of[29.55,31.97]){const v=p<31;t(n,v?p-.03:32,v?29.68:32.18,-1.9,-1.635,.32,1.15),t(n,v?p:32,v?29.68:p+.17,-1.86,-1.67,1.15,3.2),t(n,p-.03,p+.2,-1.9,-1.64,1.57,1.606)}u1(o(n),Array.from({length:43},(p,v)=>{const f=Math.cos(Math.PI*(1-v/42)),i=30.845+1.155*f,u=3.12-.63*(1-Math.sqrt(1-f*f));return[[i,u,-2.08],[i,3.15,-2.08],[i,3.15,-1.765],[i,u,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(n,27.19,28,.832,.875,.42,.998);for(const p of[27.19,27.94])t(n,p,p+.06,.875,1.035,.42,.998);for(const[p,v]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(n,p,v,.947,1.08,.41,.91),t(n,p,v,.932,1.08,.91,.938);t(n,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(s,31.95,32.02,-1.88,-1.21,2.95,3.006),t(s,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const p of[31.86,32.056])for(const v of[-1.44,-1.226])t(s,p,p+.02,v,v+.02,2.58,2.89);const r=Xc(new Mt(.19,.082,.054),"eva-oxide");r.name="oxidised-iron";const l=y3();l.name="cast-lid";const d=o(l);for(let p=0;p<48;p++){let v=function(u,h){const w=29.99+Math.cos(u)*.192;return[w,xe(w)+h,-.63+Math.sin(u)*.192]};const f=p*Math.PI/24,i=(p+1)*Math.PI/24;for(const u of[1,-1]){const h=u>0?.004:-.01,w=[0,u,0],x=d.vertex([29.99,xe(29.99)+h,-.63],w,0,0),g=m=>d.vertex(v(m,h),w,.192*Math.cos(m),.192*Math.sin(m));d.tri(x,g(u>0?i:f),g(u>0?f:i))}d.quad(v(f,-.01),v(f,.004),v(i,.004),v(i,-.01))}for(const[p,v,f]of[[0,9.79,-1.06],[0,f1,1.06],[Ln[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let i=p;i<v;i+=.54){const u=Math.min(v,i+.54);t(n,i,u,f-.06,f+.06,.21,xe(i)+.114),t(n,i,u,f-.049,f+.049,xe(i)+.112,xe(i)+.124)}for(const p of[.45,26.08]){const v=xe(p);for(let f=0;f<57;f++)t(r,p-.055,p+.055,-1+f*.035,-.982+f*.035,v-.004,v+.007);for(const f of[p-.066,p+.055])t(r,f,f+.011,-1,1,v-.008,v+.008)}for(const[p,v,f]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const i=xe(p)+(p<4?.075:.007);t(r,p-f/2,p+f/2,v-f*.42,v+f*.42,i-.03,i),t(r,p-f*.46,p+f*.46,v-f*.38,v+f*.38,i,i+.004);for(let u=-5;u<=5;u++){const h=p+u*f*.075;t(r,h-.004,h+.004,v-f*.34,v+f*.34,i+.004,i+.006)}}for(const[p,v]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const f=xe(p),i=p===1.8?2.83:.61;if(t(e.ironGreen,p-.065,p+.065,v-.065,v+.065,f,f+i),t(e.lanternPane,p-.11,p+.11,v-.11,v+.11,f+i-.16,f+i+.042),t(s,p-.133,p+.133,v-.133,v+.133,f+i+.04,f+i+.086),i>1){for(let u=0;u<9;u++){const h=.18-.017*u;t(s,p-h,p+h,v-h,v+h,f+i+.086+u*.02,f+i+.106+u*.02)}t(e.steel,p-.16,p+.16,v-.02,v+.086,f+2.28,f+2.39)}}}const v2=()=>At({key:"eva-pressed-clay",surface:Rl+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${wt(le.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${wt(le.face.porch)};
  bool tread=face==${wt(le.face.tread)};
  float approach=smoothstep(${wt(le.blendStart)},${wt(le.end)},uv.x);
  float pitch=(porch||tread)?${wt(le.porch.pitch)}:${wt(le.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${wt(le.porch.halfJoint)}:mix(${wt(le.clay.halfJoint)},${wt(le.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${wt(le.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),g2=()=>At({key:"eva-lime",surface:`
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
}`}),wr=()=>At({key:"eva-earth",surface:`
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
}`});function U3(e,o=1,t=!0){const n=new mo;n.name="W2",n.position.set(Oe.ox,0,Oe.oz),n.rotation.y=Math.atan2(-Oe.az,Oe.ax);const s=v2(),a=g2(),c=wr(),r=new Map;function l(b){return r.has(b)||r.set(b,new Ct),r.get(b)}function d(b,z,P,T,R,D,A){l(b).box(z,D,T,P,A,R)}function p(b,z,P,T,R,D=0,A=!1){const I=[z,...k1.filter(G=>G>z&&G<P),P];function E(G,C){return[G,xe(G)+D,C+(A?Go(G):0)]}for(let G=1;G<I.length;G++){const C=I[G-1],q=I[G];l(b).quadUV(E(C,T),E(C,R),E(q,R),E(q,T),[C,T],[C,R],[q,R],[q,T])}}let v=0;for(const b of le.drains)p(s,v,b-le.drainHalfWidth,-1,1),p(e.ironBlack,b-le.drainHalfWidth,b+le.drainHalfWidth,-1,1),v=b+le.drainHalfWidth;p(s,v,Be,-1,1,0,!0);const f=b=>{const[z,P]=yt(Oe,...o0(Bo,le.ramp.end,-b));return[z,.5,P]};l(s).quadUV([Be,xe(Be),Go(Be)-1],[Be,xe(Be),Go(Be)+1],f(1.05),f(-1.05),[Be,-1],[Be,1],[Be+le.gate-le.ramp.end,1.05],[Be+le.gate-le.ramp.end,-1.05]),p(e.lawn,0,9.9,-6,-1,.07);for(const[b,z,P]of[[0,f1,3.6],[Ln[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])p(c,b,z,1,P,.06);for(const[b,z,P]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){p(s,b,z,1,P);for(const T of[b-.11,z])d(a,T,T+.11,1.1,P,.25,xe(T)+.115)}p(s,20.78,23.61,-1.5,-1),p(s,11.45,16.3,-1.82,-1),p(s,9.9,11.45,-5.15,-1),d(a,9.79,9.9,-6,-1,.26,xe(9.9)+.12),p(c,9.9,11.45,-6,-5.15,.06),d(a,9.9,11.45,-5.25,-5.15,.26,.918),p(s,24.24,29.5,1,1.24),d(a,24.32,28.55,1.21,3.24,.3,.67);function i(b,z,P,T,R=2){d(a,b,z,P,T,0,xe((b+z)/2)+R)}i(2.9,3.12,3.6,10.1);for(const b of[6.5,10.84,15.19])i(b,b+.19,3.71,10.4,1.86);i(2.9,6.025,3.49,3.71),i(6.975,15.19,3.49,3.71),i(15.19,15.41,3.6,4.72),i(15.19,18.9,4.51,4.73),i(20.5,24.25,4.51,4.73),d(e.timber,6.025,6.975,3.58,3.67,.73,2.69),d(e.timber,18.9,20.5,4.54,4.65,.6,2.68),i(11.66,11.86,-6.35,-1.801,5.7),i(11.45,11.69,-6.2,-5.075),i(11.45,11.69,-4.125,-1.78),d(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),i(11.69,11.92,-3.52,-1.8,5.68),i(12.94,16.3,-3.52,-1.8,5.68),d(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),d(a,11.92,12.94,-3.52,-1.8,2.91,6.45),d(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),i(16.3,20.78,-3.51,-1.5,5.65),i(23.61,29.54,-3.51,-1.49,5.72),d(a,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[b,z]of[[16.3,20.78],[23.61,29.54]]){d(e.painted,b,z,-1.5,-1,0,xe(b)+.29);const T=xe(b)+.29;d(c,b+.066,z-.066,-1.5+.01,-1.078,T,T+.022),d(a,b,z,-1.078,-.992,T,T+.067);for(const R of[b,z-.066])d(a,R,R+.066,-1.5,-1.078,T,T+.067)}i(29.54,29.68,-3.51,-1.8,5.77),i(32,34.2,-3.51,-2.27,5.77),d(a,29.68,32,-3.51,-1.8,3.13,6.31);function u(b,z,P,T,R,D,A=le.face.tread){const I=l(e.terracotta),E=[[b,D,P],[b,D,T],[z,D,T],[z,D,P]],G=E.map(([q,,_])=>[q,R,_]);I.quad(G[3],G[2],G[1],G[0]);for(let q=0;q<4;q++){const _=(q+1)%4;I.quad(G[q],G[_],E[_],E[q])}const C=l(s);C.seed=A,C.quadUV([b,D,P],[b,D,T],[z,D,T],[z,D,P],[b,P],[b,T],[z,T],[z,P]),C.seed=le.face.lane}u(29.68,32,-3.51,-1.8,.3,.82,le.face.porch),d(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),d(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),u(29.68,30.82,-1.57,-1.235,.68,.696),u(29.68,30.82,-1.8,-1.56,.804,.82);const h=(b,z)=>[b,xe(b)+z,Go(b)-1],w=(b,z)=>[[30.82,z,-1.8],h(30.82,b),h(32,b),[32,z,-1.8]];uo(l(e.painted),w(0,.805),0,.32);const x=b3();x.name="porch-mat",uo(l(x),w(.015,.82),.015);for(const[b,z,P]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const T=(D,A)=>[D,xe(D),A],R=D=>Go(D)-1;l(s).quadUV(T(b,P),T(b,R(b)),T(z,R(z)),T(z,P),[b,P-Go(b)],[b,-1],[z,-1],[z,P-Go(z)])}function g(b,z,P,T,R,D){const A=(I,E)=>[I,xe(I)+R,E];uo(l(D),[A(b,T),A(b,Go(b)-1-P),A(z,Go(z)-1-P),A(z,T)],0,.25)}const m=34.18,M=(b,z)=>[b,xe(b)+.19,z];g(32.08,m-.08,0,-2.27,.17,a),uo(l(c),[M(32.08,-2.27),M(32.08,Go(32.08)-1.081),M(m-.08,Go(m-.08)-1.081),M(m-.08,-2.27)],.02);for(const b of[32,m-.08])g(b,b+.08,0,-2.27,.24,a);const y=(b,z)=>[b,xe(b)+.24,Go(b)-1-z];uo(l(a),[y(32.08,.081),y(32.08,0),y(m-.08,0),y(m-.08,.081)],.07),g(m,Be,0,-1.96,.17,a),i(34.18,Be,-2.32,-1.91,2.27);const S=Be-32.94;l(a).obox(32.94+S/2,.85,.985,-.1724,S*1.024,1,0,2.78),p(s,29.5,Be,1,1.5,0,!0),i(24.24,25.01,1.04,1.23,2.08),i(26.02,28.65,1.04,1.23,2.08),i(24.24,24.44,1.23,3.43,2.08),i(24.24,28.65,3.14,3.43,5.68),d(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),u1(l(e.painted),Array.from({length:31},(b,z)=>{const P=24.82+z*.047,T=2.91-.31*(P-25.5)**2;return[[P,2.66,.98],[P,T,.98],[P,T,1.32],[P,2.66,1.32]]}));for(const b of[24.9,26.02])d(a,b,b+.11,.986,1.31,.32,2.69);for(const[b,z]of[[24.24,24.9],[26.13,28.42]])d(a,b,z,1.006,1.262,2.61,2.716);d(a,24.207,24.47,1.262,3.19,2.61,2.716),i(29.84,32.04,.99,3.43,5.68),d(a,28.65,29.84,1.04,3.42,3.01,6.26),d(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),d(e.painted,28.65,29.84,.93,1.96,.45,.71),d(e.painted,28.65,29.84,1.22,1.96,.71,.87),d(a,28.42,28.65,1.04,3.43,.42,6.26),d(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),d(a,32.04,32.94,.46,3.42,2.7,6.26),d(e.terracotta,32.04,32.94,.43,.66,.4,.57),d(a,31.91,32.04,.46,1.02,.31,6.26),d(a,32.94,33.05,.44,1.03,.31,6.26),u(28.65,29.84,.918,1.23,.71,.725),u(28.65,29.84,1.216,1.96,.87,.885),V3(e,l,d),t&&d2(l,e,o);for(const[b,z]of r){const P=new Yt(z.build(),b);P.name=b===s?"W2-clay":b===a?"W2-lime":b===c?"W2-earth":"W2-"+(Object.keys(e).find(T=>e[T]===b)??(b.name||"leaves")),P.castShadow=P.receiveShadow=!0,n.add(P)}return n}function H3(e,o){const t=new mo;t.name="W2-planting",t.position.set(Oe.ox,0,Oe.oz),t.rotation.y=Math.atan2(-Oe.az,Oe.ax);const n=new Map;d2(c=>(n.has(c)||n.set(c,new Ct),n.get(c)),e,o);const s=new Set(Object.values(e)),a=Array.from(n,([c,r])=>{const l=new Yt(r.build(),c);return l.name="W2-"+(Object.keys(e).find(d=>e[d]===c)??"leaves"),l.castShadow=l.receiveShadow=!0,t.add(l),l});return n.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const c of a)c.geometry.dispose(),s.has(c.material)||c.material.dispose()},t}function bc(e,o,t,n,s,a=s*.86){const[c,r]=o0(o,t,n);return{id:e,x:c,z:r,angle:Math.atan2(o.az,o.ax),along:s,across:a}}const{along:ha,across:fa}=no.pebbleMat,w2={id:"B0",lanes:$o,rectangles:vo,mats:[bc("walkway",kt,(ha[0]+ha[1])/2,(fa[0]+fa[1])/2,(ha[1]-ha[0])/2,(fa[1]-fa[0])/2),bc("inner",De,4.85,0,.76),bc("miguel",Ne,4.9,0,.8)]};function yc(e){return{value:new Do(e.ox,e.oz,e.ax,e.az)}}function $3(e){const o=D5(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:yc(Bo),uSouth:yc(Ue),uGateway:yc(Fe),uDeck:{value:new Do(Jt.x0,Jt.x1,Jt.z0,Jt.z1)}}}function vs(e,o){const t=e.map(s=>s[0]),n=e.map(s=>s[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function x2(e){return vs(e.flatMap(({x0:o,x1:t,z0:n,z1:s})=>[[o,n],[t,s]]),0)}const Nn={cervantes:fr(0),west:re(2,0),eva:yn(0),east:yn(Be),south:Rn(0,0),alberto:re(Ks,0)},Ss=[{id:"B0",bounds:P1,joins:["cervantes","east","south","alberto"],surface:w2},{id:"E1",bounds:vs([Nn.alberto,re(c1,0)],6),joins:["alberto"]},{id:"W1",bounds:vs([Nn.west,Nn.cervantes,re(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:vs([ys(-2,-2),ys(-2,10.5),ys(53,-2),ys(53,10.5),Nn.west,Nn.eva],3),joins:["west","eva"]},{id:"W2",bounds:vs([Nn.eva,Nn.east],4),joins:["eva","east"]},{id:"MP2",bounds:vs(r1.flatMap(({a:e,b:o,l:t,r:n,t:s,s:a})=>[Rn(e,t),Rn(e,s),Rn(o,n),Rn(o,a)]),4),joins:["south"]}],I1=x2(Ss.map(e=>e.bounds)),O3={x0:-245,x1:-75,z0:-35,z1:135},b2=x2([O3,i5,vs([[I1.x0,I1.z0],[I1.x1,I1.z1]],12)]),Y3=Ss.flatMap(e=>e.surface?[e.surface]:[]);function X3(e,o,t){const n=[{id:"W1",build:()=>Y5(o,t)},{id:"W2",build:()=>H3(o,t)}],s=new Set(Ss.map(c=>c.id));if(s.size!==Ss.length)throw Error("Duplicate section ID");for(const[c,[r,l]]of Object.entries(Nn)){const d=Ss.filter(p=>p.joins.includes(c));if(d.length!==2||d.some(({bounds:p})=>r<p.x0||r>p.x1||l<p.z0||l>p.z1))throw Error("Unpaired or uncovered join "+c)}const a=n.map(({id:c,build:r})=>{if(!s.delete(c))throw Error("Unknown or duplicate garden "+c);const l=Ss.find(f=>f.id===c).bounds;let d;function p(){d==null||d.userData.dispose(),d=void 0}function v(f,i,u){const h=Math.hypot(Math.max(0,l.x0-f,f-l.x1),Math.max(0,l.z0-i,i-l.z1));if(!d&&h<=26)d=r(),e.add(d),d.updateWorldMatrix(!0,!0);else if(d&&h>(u?26:32))p();else return!1;return!0}return{update:v,release:p}});return{update(c,r,l=!1){let d=!1;for(const p of a)p.update(c,r,l)&&(d=!0);return d},dispose(){for(const c of a)c.release()}}}function Z3(){const e=zr.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
	}`,t)+3;zr.shadowmap_pars_fragment=e.slice(0,t)+o+e.slice(t+16,n)+`
#endif
`+e.slice(n)}function K3(e,o,t,n){const s=n??I1,a=n??b2,c=new a0((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(c),e.target.updateMatrixWorld();const r=c.clone().addScaledVector(o,200);e.position.copy(r),e.updateMatrixWorld();const l=e.shadow.camera;l.position.copy(r),l.lookAt(c),l.updateMatrixWorld(!0);const d=l.matrixWorldInverse.copy(l.matrixWorld).invert(),p=n?[n]:Ss.map(P=>P.bounds);let v=1/0,f=-1/0,i=1/0,u=-1/0;const h=new a0;for(const P of p)for(const T of[P.x0-3,P.x1+3])for(const R of[P.z0-3,P.z1+3])for(const D of[n?-4:-.5,8])h.set(T,D,R).applyMatrix4(d),v=Math.min(v,h.x),f=Math.max(f,h.x),i=Math.min(i,h.y),u=Math.max(u,h.y);let w=1/0,x=-1/0;for(const P of[a.x0,a.x1])for(const T of[a.z0,a.z1])for(const R of[n?-4:-1,14])h.set(P,R,T).applyMatrix4(d),w=Math.min(w,-h.z),x=Math.max(x,-h.z);l.left=v,l.right=f,l.bottom=i,l.top=u,l.near=Math.max(.5,w-5),l.far=x+5,l.updateProjectionMatrix();const g=f-v,m=u-i,M=t/Math.max(g,m),y=Math.min(t,Math.max(256,Math.ceil(g*M/64)*64)),S=Math.min(t,Math.max(256,Math.ceil(m*M/64)*64));e.shadow.mapSize.set(y,S),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const b=l.far-l.near,z=Math.max(g,m)/t;return e.shadow.bias=-.05/b,e.shadow.normalBias=z*2.6,e.shadow.radius=1,Ut.uPcss.value.set(b,z,2*Math.tan(.265*Math.PI/180),14),{range:b,texelM:z}}const Qr="villacana-pilot-settings-v2";class ti{constructor(o={}){at(this,"value");at(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(Qr)??"{}")}catch{}this.value={...Lr,...t,...o},this.value.quality in Xn||(this.value.quality=Lr.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(Qr,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function J3(){const{scene:e}=await new N2().loadAsync(Il("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(Kn.x,Kn.soil-.012,Kn.z),e.rotation.y=Kn.turn*Math.PI/180,e.traverse(o=>{var s;if(!(o instanceof Yt))return;const t=o.material,n=t.name==="banana-leaf";o.material=At({key:t.name,params:{side:Xo,map:t.map,alphaTest:t.alphaTest},translucency:n,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(s=t.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=t.emissiveMap)==null?void 0:a.dispose()}),t.dispose()}),e}const T1=29.04,As=Ht(so.lane.to,[so.lane.to[0]-so.lane.from[0],so.lane.to[1]-so.lane.from[1]]),y2=.0101,rn=.742,Q3=(e,o)=>o0(As,-e+y2*o,o);function th(e,o){if(Math.abs(e-As.ox)>2.1||Math.abs(o-As.oz)>2.1)return!1;const[t,n]=yt(As,e,o),s=-t+y2*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function eh(e){const o=(t,n,s,a)=>{const c=a.map(([r,l])=>Q3(r,n*l));n<0&&c.reverse(),t.horizontal(c,s);for(let r=0;r<c.length;r++){const[l,d]=c[r],[p,v]=c[(r+1)%c.length];t.quad([l,-.012,d],[p,-.012,v],[p,s,v],[l,s,d])}};for(const t of[1,-1]){const n=t>0,s=n?5.91:1.67,a=n?7.34:1.81,c=rn,r=.886,l=r-.006;o(e.painted,t,n?.5:.208,[[c,c],[s,c],[s,r],[r,r],[r,a],[c,a]]),n?o(e.coir,t,.385,[[l,l],[s,l],[s,2.09],[1.93,2.09],[1.93,a],[l,a]]):o(e.coir,t,.138,[[l,l],[s,l],[s,a],[l,a]])}}function oh(e){const[,o,t]=$o.find(r=>r.id==="cervantes").pts,n=Ht(o,[t[0]-o[0],t[1]-o[1]]),s=(r,l,d,p,v,f,i)=>{const[u,h,w,x]=Me(n,l,d,-v,-p),g=([m,M],y)=>[m,y,M];r.quad(g(x,f),g(w,f),g(w,i),g(x,i)),r.quad(g(h,f),g(u,f),g(u,i),g(h,i)),r.horizontal([u,h,w,x],i)};s(e.stucco,.9,6,1.9,2.16,-.02,1.85),s(e.painted,.91,5.99,1.87,2.19,1.85,1.91),Uo(e.painted,n,1.85,.91,5.99,-1.9,-1.87),Uo(e.painted,n,1.85,.91,5.99,-2.19,-2.16),s(e.painted,.9,6,1.93,2.13,1.91,1.97),s(e.painted,1.8,5.1,.75,.87,0,.2);const[a,c]=o0(n,3.45,-1.385);e.coir.obox(a,c,n.ax,n.az,4.55,1.045,-.01,.138)}function nh(e){const o=new Ct,t=(a,c,r,l,d,p)=>{const[v,f]=o0(As,-(a+c)/2,(r+l)/2);o.obox(v,f,As.ax,As.az,c-a,l-r,d,p)};o.seed=-1,t(.768,1.205,-rn,rn,-.006,.0015),o.seed=0,t(.9,1.06,-rn,rn,.0015,.003),o.seed=1,t(.9,.914,-rn,rn,.003,.006),t(1.046,1.06,-rn,rn,.003,.006);for(let a=0;a<=49;a++){const c=(a-24.5)*.03;t(.914,1.046,Math.max(-rn,c-.008),Math.min(rn,c+.008),.003,.006)}const n=At({key:"elena-corner-drain",surface:`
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
}`}),s=new Yt(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,e.add(s)}function Uo(e,o,t,n,s,a,c){e.horizontal(Me(o,n,s,a,c),t,!1)}function sh(e){const{from:o,to:t}=so.lane,n=Ht(o,[t[0]-o[0],t[1]-o[1]]),s=(S,b,z,P,T,R,D)=>{const[A,I]=o0(n,(b+z)/2,(P+T)/2);S.obox(A,I,n.ax,n.az,z-b,T-P,R,D)},a=(S,b,z,[P,T,R,D],[A,I,E,G])=>{s(S,P,T,R,D,b,z),P<A&&Uo(S,n,b,P,A,R,D),I<T&&Uo(S,n,b,I,T,R,D),R<E&&Uo(S,n,b,A,I,R,E),G<D&&Uo(S,n,b,A,I,G,D)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),a(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:c,height:r,width:l}=so.gardenWindow,d=-1.5-l/2,p=-1.5+l/2,v=c+r;s(e.timberDark,19.675,19.715,d,p,c,v);for(let S=0;S<24;S++){const b=c+S*r/24;s(e.timberDark,19.713,19.73,d+.025,p-.025,b,b+r/24-.007),S>0&&Uo(e.timberDark,n,b,19.715,19.73,d+.025,p-.025)}s(e.painted,19.66,19.84,d-.045,p+.045,c-.075,c-.021),Uo(e.painted,n,c-.075,19.68,19.84,d-.045,p+.045),a(e.terra,c-.021,c+.005,[19.66,19.855,d-.053,p+.053],[19.66,19.84,d-.045,p+.045]);for(let S=0;S<=6;S++){const b=d+.02+S*(l-.04)/6;s(e.ironG,19.782,19.802,b-.009,b+.009,c,v)}for(const S of[c+.05,v-.055]){s(e.ironG,19.798,19.822,d,p,S,S+.023);for(const b of[d+.02,p-.02])s(e.ironG,19.672,19.8,b-.012,b+.012,S,S+.023)}const f=o0(n,18.55,1.16),i=o0(n,19.55,.819),u=i[0]-f[0],h=i[1]-f[1],w=Math.hypot(u,h);e.painted.obox((f[0]+i[0])/2,(f[1]+i[1])/2,u/w,h/w,w,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),Uo(e.painted,n,1.679,19.95,20.431,1.043,1.43),s(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const x=(S,b,z,P,T)=>s(S,19.78-b,19.78+b,.954-P,.954+P,z,T);x(e.ironB,.081,2.04,.081,2.066),x(e.ironB,.129,2.292,.129,2.316),x(e.ironB,.032,2.36,.032,2.431);const g=(S,b,z,P,T,R)=>{const D=(A,I,E,G=0)=>{const C=A%4<2?1:-1,q=(A+1)%4<2?1:-1,[_,L]=o0(n,19.78+C*I-q*G,.954+q*I+C*G);return[_,E,L]};for(let A=0;A<4;A++)if(S.quad(D(A,z,b),D(A+1,z,b),D(A+1,T,P),D(A,T,P)),R)for(const I of[A,A+1]){const E=I===A?R:-R,G=D(I,z+.002,b),C=D(I,z+.002,b,E),q=D(I,T+.002,P,E),_=D(I,T+.002,P);E>0?e.ironB.quad(G,C,q,_):e.ironB.quad(C,G,_,q)}};g(e.ceramic,2.065,.072,2.294,.112,.012),g(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((f[0]+i[0])/2+.15*n.cx,(f[1]+i[1])/2+.15*n.cz,u/w,h/w,w,.18,0,.174),s(e.coir,19.51,19.994,.864,1.34,0,.175),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),a(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const m=T1,M=(S,b,z,P,T,R,D)=>s(S,m+b,m+z,P,T,R,D);M(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),M(e.painted,-.565,.565,1.925,2.04,.34,1.82),M(e.painted,-.63,.63,1.57,2.02,.055,.37),Uo(e.painted,n,.055,m-.63,m+.63,1.57,2.02),a(e.terra,.37,.405,[m-.657,m+.657,1.546,2.02],[m-.63,m+.63,1.57,2.02]),M(e.terra,-.475,.475,1.805,1.95,1.365,1.404),Uo(e.terra,n,1.365,m-.475,m+.475,1.805,1.925),Uo(e.stucco,n,1.81,m-.565,m+.565,2.04,2.415),a(e.painted,2.485,2.585,[m-.6,m+.6,1.79,2.41],[m-.565,m+.565,1.925,2.41]);for(const S of[.46,1.14,1.98,2.39]){M(e.ironG,-.557,.557,1.606,1.629,S,S+.018);for(const b of[-.548,.548])M(e.ironG,b-.01,b+.01,1.615,1.932,S,S+.018)}const y=(S,b,z)=>{const[P,T]=o0(n,m+S,b);return[P,z,T]};for(let S=0;S<11;S++){const b=(S-5)*.109,z=S%2===1,P=(R,D)=>{const A=z?20:1,I=(E,G)=>{const C=Math.PI*(4*E/A+G/2+.25);return y(b+.013*Math.cos(C),1.608+.013*Math.sin(C),R+(D-R)*E/A)};for(let E=0;E<A;E++)for(let G=0;G<4;G++)e.ironG.quad(I(E,G),I(E+1,G),I(E+1,G+1),I(E,G+1))};if(!z){P(.4,2.409);continue}P(.4,1.526),P(1.654,2.409);const T=(R,D,A)=>{const I=Math.PI*R/8;return y(b+(.045+D)*Math.cos(I),A,1.59+(.069+D)*Math.sin(I))};for(let R=0;R<16;R++){for(const D of[1.598,1.618]){const A=D===1.618?R:R+1,I=2*R+1-A;e.ironG.quad(T(A,.008,D),T(I,.008,D),T(I,-.008,D),T(A,-.008,D))}for(const D of[-.008,.008]){const A=D<0?R:R+1,I=2*R+1-A;e.ironG.quad(T(A,D,1.618),T(I,D,1.618),T(I,D,1.598),T(A,D,1.598))}}}eh(e),oh(e),s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function ah(e,o){const t=new Ct,n=(c,r,l,d,p,v)=>{const[f,i]=o0(o,T1+c,(l+d)/2);t.obox(f,i,o.ax,o.az,r,d-l,p,v)};t.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const c of[-.22,.22]){t.seed=0;for(const r of[c-.194,c+.194])n(r,.044,1.853,1.904,1.403,2.43);for(const r of[1.403,1.889,2.377]){n(c,.35,1.852,1.905,r,r+.052);const l=T1+c;r>1.404&&Uo(t,o,r,l-.172,l+.172,1.852,1.896)}for(let r=0;r<22;r++){t.seed=1+r+(c>0?22:0);const l=1.456+.039*r+(r>=11?.052:0),d=(v,f,i)=>{const[u,h]=o0(o,T1+c+v*.174,1.852+f);return[u,l+i,h]},p=(v,f,i,u)=>t.quad(d(1,v,f),d(-1,v,f),d(-1,i,u),d(1,i,u));p(0,0,0,.007),p(0,.007,.003,.0115),p(.003,.0115,.048,.034),p(.048,.024,0,0)}}const s=At({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${T1};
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
}`}),a=new Yt(t.build(),s);a.name="elena-grille-shutter",a.castShadow=a.receiveShadow=!0,e.add(a)}function ch(e,o){const{from:t,to:n}=so.lane,s=Ht(t,[n[0]-t[0],n[1]-t[1]]);ah(e,s),nh(e);const a=(M,y,S)=>{const[b,z]=o0(s,M,y);return new a0(b,S,z)},c=xt(2461),r=new Ct,l=[],d=[],p=new a0(0,1,0),v=(M,y,S,b)=>{const z=y.clone().sub(M).normalize(),P=new a0(-s.cx,0,-s.cz).cross(z).normalize(),T=z.clone().cross(P),R=(I,E,G)=>{const C=G*Math.PI/3;return I.clone().addScaledVector(P,E*Math.cos(C)).addScaledVector(T,E*Math.sin(C)).toArray()},D=M.clone().addScaledVector(z,-S*.55),A=y.clone().addScaledVector(z,b*.55);for(let I=0;I<6;I++)r.quad(R(D,S,I),R(D,S,I+1),R(A,b,I+1),R(A,b,I))},f=(M,y)=>{v(M,y,.007,.002);for(let S=0;S<9;S++){const b=M.clone().lerp(y,.2+.1*S),z=S*2.4+c()*.5,P=new a0(Math.cos(z),c()-.53,Math.sin(z)).normalize(),T=new ts().setFromUnitVectors(p,P);T.multiply(new ts().setFromAxisAngle(p,c()*Math.PI));const R=.061+.047*c();l.push(new Ze().compose(b,T,new a0(R,R,R))),d.push(new Mt(.066,.147,.031).multiplyScalar(.58+c()*.83))}},i=(M,y,S)=>{const b=new Z1(M),z=6*(M.length-1),P=b.getPoints(z),T=new a0(-s.cx,0,-s.cz),R=P.map((D,A)=>{const I=b.getTangent(A/z),E=T.clone().cross(I).normalize(),G=I.clone().cross(E),C=te.lerp(y,S,A/z)*(1+.06*Math.cos(1.2*A));return Array.from({length:10},(q,_)=>{const L=_*Math.PI/5+.016*A,W=C*(1+.09*Math.cos(3*L+.13*A));return D.clone().addScaledVector(E,W*Math.cos(L)).addScaledVector(G,W*Math.sin(L)).toArray()})});for(let D=1;D<R.length;D++){const A=R[D-1],I=R[D];for(let E=0;E<10;E++)r.quad(A[E],A[(E+1)%10],I[(E+1)%10],I[E])}return P},u=a(28.33,1.875,1.015),h=i([a(28.28,1.83,0),a(28.29,1.87,.48),a(28.31,1.89,.82),u,a(28.43,1.84,1.19),a(28.47,1.79,1.36),a(28.46,1.81,1.58),a(28.41,1.84,1.74),a(28.34,1.87,1.88)],.064,.026),w=[i([u,a(28.27,1.89,1.14),a(28.2,1.87,1.23),a(28.03,1.85,1.26),a(27.79,1.82,1.39)],.044,.019),i([h[24],a(28.49,1.77,1.24),a(28.53,1.73,1.37)],.022,.006),i([h[48],a(28.23,1.86,1.93),a(28.06,1.85,2.04),a(27.94,1.82,2.18),a(27.81,1.81,2.42)],.029,.012),i([h[43],a(28.43,1.78,1.96),a(28.39,1.76,2.11),a(28.32,1.79,2.32)],.019,.005),i([h[17],a(28.33,1.78,.99),a(28.24,1.77,1.15)],.015,.005)];for(const M of w)for(let y=0;y<7;y++){const S=M[Math.round((M.length-1)*(.13+.14*y))],b=new a0((c()-.5)*.27,c()*.22-.075,(c()-.5)*.27);f(S,S.clone().add(b).addScaledVector(new a0(s.cx,0,s.cz),-.105))}for(let M=0;M<13;M++){const y=18.65+.1*M,S=Math.max(1.04,1.32-.341*(y-18.55)),b=a(y,S,.15),z=a(y,S,.35+c()*.09);v(b,z,.016,.011);for(let P=0;P<11;P++){const T=P*2.4+c()*.3,R=a(y+.105*Math.cos(T),S+.15*Math.sin(T),.43+c()*.21);f(b.clone().lerp(z,.35+.065*P),R)}}const x=new Fo;x.setAttribute("position",new ye([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),x.setAttribute("uv",new ye([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),x.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),x.computeVertexNormals();const g=new rr(x,o.leaves,l.length);l.forEach((M,y)=>{g.setMatrixAt(y,M),g.setColorAt(y,d[y])});const m=new Yt(r.build(),o.bark);m.name="elena-grille-cane",g.name="elena-grille-leaves";for(const M of[m,g])M.castShadow=M.receiveShadow=!0,e.add(M)}const rh=new Set(_1.map(e=>e.id)),ih=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),Pt=(e,o,t)=>[e,o,t],Tt=(e,o,t)=>new a0(e,o,t);function lh(){const e=At({key:"x3-plaster-clean",surface:`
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
}`});return e.name="x3-plaster-clean",e}function Yo(e){const o=[];for(const t of e){const n=o[o.length-1];(!n||Math.hypot(t[0]-n[0],t[1]-n[1])>.02)&&o.push([t[0],t[1]])}for(;o.length>1;){const t=o[0],n=o[o.length-1];if(Math.hypot(t[0]-n[0],t[1]-n[1])<=.02)o.pop();else break}return o}function nn(e,o){return po(e)>0===o?e:[...e].reverse()}function hh(e){if(e.length<3||e.length>10)return!1;let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length],a=e[(t+2)%e.length],c=(s[0]-n[0])*(a[1]-s[1])-(s[1]-n[1])*(a[0]-s[0]);if(Math.abs(c)<1e-4)continue;const r=c>0?1:-1;if(o===0)o=r;else if(o!==r)return!1}return o!==0}function dn(e){let o=1/0;for(const[t,n]of e)o=Math.min(o,h0(t,n));return Number.isFinite(o)?o:-1}function g0(e,o,t,n,s,a,c,r,l,d=r){if(a<=1e-4||c<=1e-4||l<=r)return;const p=-s,v=n,f=a*.5,i=c*.5,u=(y,S)=>[o+n*y+p*S,t+s*y+v*S],h=u(-f,-i),w=u(f,-i),x=u(f,i),g=u(-f,i),m=r-d,M=(y,S)=>e.quad(Pt(y[0],r,y[1]),Pt(S[0],r,S[1]),Pt(S[0],l,S[1]),Pt(y[0],l,y[1]),0,m);M(w,h),M(x,w),M(g,x),M(h,g),e.quad(Pt(h[0],l,h[1]),Pt(g[0],l,g[1]),Pt(x[0],l,x[1]),Pt(w[0],l,w[1])),e.quad(Pt(w[0],r,w[1]),Pt(x[0],r,x[1]),Pt(g[0],r,g[1]),Pt(h[0],r,h[1]))}function ce(e,o,t,n,s,a,c=s,r=a,l=Math.min(s,c),d=e,p=e){const v=t[0]-o[0],f=t[1]-o[1],i=Math.hypot(v,f);if(i<.01||a<=s||r<=c)return;const u=v/i,w=-(f/i)*n*.5,x=u*n*.5,g=[o[0]-w,o[1]-x],m=[o[0]+w,o[1]+x],M=[t[0]-w,t[1]-x],y=[t[0]+w,t[1]+x],S=s-l,b=c-l;d.quadUV(Pt(M[0],c,M[1]),Pt(g[0],s,g[1]),Pt(g[0],a,g[1]),Pt(M[0],r,M[1]),[0,b],[i,S],[i,a-l],[0,r-l]),p.quadUV(Pt(m[0],s,m[1]),Pt(y[0],c,y[1]),Pt(y[0],r,y[1]),Pt(m[0],a,m[1]),[0,S],[i,b],[i,r-l],[0,a-l]),e.quadUV(Pt(g[0],s,g[1]),Pt(m[0],s,m[1]),Pt(m[0],a,m[1]),Pt(g[0],a,g[1]),[0,S],[n,S],[n,a-l],[0,a-l]),e.quadUV(Pt(y[0],c,y[1]),Pt(M[0],c,M[1]),Pt(M[0],r,M[1]),Pt(y[0],r,y[1]),[0,b],[n,b],[n,r-l],[0,r-l]),e.quad(Pt(g[0],a,g[1]),Pt(m[0],a,m[1]),Pt(y[0],r,y[1]),Pt(M[0],r,M[1])),e.quad(Pt(M[0],c,M[1]),Pt(y[0],c,y[1]),Pt(m[0],s,m[1]),Pt(g[0],s,g[1]))}function ke(e,o,t,n,s,a=s,c=.08){const r=t[0]-o[0],l=t[1]-o[1],d=Math.hypot(r,l);if(d<.01)return;const p=r/d,v=l/d,f=-v,i=p,u=.02,h=[o[0]-p*u,o[1]-v*u],w=[t[0]+p*u,t[1]+v*u],x=n*.5,g=n*.34,m=c*.42;u1(e,[[Pt(h[0]-f*x,s,h[1]-i*x),Pt(h[0]-f*x,s+m,h[1]-i*x),Pt(h[0]+f*x,s+m,h[1]+i*x),Pt(h[0]+f*x,s,h[1]+i*x)],[Pt(w[0]-f*x,a,w[1]-i*x),Pt(w[0]-f*x,a+m,w[1]-i*x),Pt(w[0]+f*x,a+m,w[1]+i*x),Pt(w[0]+f*x,a,w[1]+i*x)]]),u1(e,[[Pt(h[0]-f*x,s+m,h[1]-i*x),Pt(h[0]-f*g,s+c,h[1]-i*g),Pt(h[0]+f*g,s+c,h[1]+i*g),Pt(h[0]+f*x,s+m,h[1]+i*x)],[Pt(w[0]-f*x,a+m,w[1]-i*x),Pt(w[0]-f*g,a+c,w[1]-i*g),Pt(w[0]+f*g,a+c,w[1]+i*g),Pt(w[0]+f*x,a+m,w[1]+i*x)]])}function wo(e,o,t,n,s,a=[],c=n){const r=Yo(t),l=po(r);if(r.length<3||Math.abs(l)<.1||s<=n)return;const d=l>0?r:[...r].reverse(),p=a.map(Yo).filter(i=>i.length>=3&&Math.abs(po(i))>.05).map(i=>po(i)<0?i:[...i].reverse());o.horizontal(d,s,!0,void 0,p),e.horizontal(d,n,!1,void 0,p);const v=n-c,f=(i,u)=>{const w=po(i)>0===u?i:[...i].reverse();for(let x=0;x<w.length;x++){const g=w[x],m=w[(x+1)%w.length];Math.hypot(m[0]-g[0],m[1]-g[1])<1e-4||e.quad(Pt(m[0],n,m[1]),Pt(g[0],n,g[1]),Pt(g[0],s,g[1]),Pt(m[0],s,m[1]),0,v)}};f(d,!0);for(const i of p)f(i,!1)}function fh(e,o,t,n,s=[]){const a=Yo(t);if(a.length<3||Math.abs(po(a))<.25)return;const c=nn(a,!0),r=s.map(Yo).filter(l=>l.length>=3&&Math.abs(po(l))>.1).map(l=>nn(l,!1));for(let l=0;l<c.length;l++){const d=c[l],p=c[(l+1)%c.length],v=p[0]-d[0],f=p[1]-d[1],i=Math.hypot(v,f);if(i<.1)continue;const u=f/i,h=-v/i,w=(d[0]+p[0])*.5+u*.06,x=(d[1]+p[1])*.5+h*.06;g0(o,w,x,v/i,f/i,i+.16,.24,n-.06,n+.14)}if(r.length===0&&hh(c)){const[l,d]=Ds(c),p=n+.12,v=n+.72,f=c.map(([u,h])=>[n0(u,l,.34),n0(h,d,.34)]),i=c.map(([u,h])=>{const w=u-l,x=h-d,g=Math.hypot(w,x)||1;return[u+w/g*.14,h+x/g*.14]});for(let u=0;u<c.length;u++){const h=(u+1)%c.length;e.quad(Pt(i[h][0],p,i[h][1]),Pt(i[u][0],p,i[u][1]),Pt(f[u][0],v,f[u][1]),Pt(f[h][0],v,f[h][1]))}e.horizontal(f,v,!0)}else wo(e,e,c,n+.02,n+.24,r)}function ei(e,o,t,n,s,a,c,r,l,d,p,v=!0){const f=o(e.base.glass),i=o(e.base.timberDark),u=o(e.plaster);g0(f,t+c*.02,n+r*.02,s,a,d,.04,l+.04,l+p-.04),g0(i,t+c*.032,n+r*.032,s,a,d+.06,.05,l,l+.05),g0(i,t+c*.032,n+r*.032,s,a,d+.06,.05,l+p-.05,l+p);for(const h of[-.5,0,.5])g0(i,t+s*(h*d)+c*.035,n+a*(h*d)+r*.035,s,a,.045,.05,l+.04,l+p-.04);if(g0(u,t+c*.055,n+r*.055,s,a,d+.14,.11,l-.05,l+.01),v){const h=d*.44;for(const w of[-1,1]){const x=w*(d*.5+h*.5+.03);g0(i,t+s*x+c*.04,n+a*x+r*.04,s,a,h,.04,l+.02,l+p-.02)}}}function Is(e,o,t,n,s,a,c,r,l,d,p,v,f=.035){g0(t(e),n+r*(f*.5),s+l*(f*.5),a,c,p+.05,f,d-v*.5-.025,d+v*.5+.025),g0(t(o),n+r*(f+.012),s+l*(f+.012),a,c,p,.024,d-v*.5,d+v*.5)}function Qe(e,o,t,n,s,a,c=s,r=a){const l=t[0]-o[0],d=t[1]-o[1],p=Math.hypot(l,d);if(p<.16)return;const v=a-.08,f=r-.08;if(v<=s+.05||f<=c+.05)return;const i=Math.min(.06,p*.15),u=l/p,h=d/p,w=[o[0]+u*i,o[1]+h*i],x=[t[0]-u*i,t[1]-h*i],g=Math.max(.02,n-.22);ce(e,w,x,g,s,v,c,f)}function oi(e,o){const t=Yo(e),n=Math.abs(po(t));if(t.length<3||n<1)return null;const s=nn(t,!0),a=s.length,c=[];for(let l=0;l<a;l++){const d=s[(l-1+a)%a],p=s[l],v=s[(l+1)%a],f=p[0]-d[0],i=p[1]-d[1],u=Math.hypot(f,i),h=v[0]-p[0],w=v[1]-p[1],x=Math.hypot(h,w);if(u<1e-4||x<1e-4)return null;const g=-i/u,m=f/u,M=-w/x,y=h/x,S=g+M,b=m+y,z=Math.hypot(S,b);if(z<.001)c.push([p[0]+g*o,p[1]+m*o]);else{const P=S/z,T=b/z,R=P*g+T*m,D=$e(o/Math.max(.35,R),o*.5,o*2.4);c.push([p[0]+P*D,p[1]+T*D])}}if(po(c)<Math.max(.25,n*.2))return null;for(const l of c)if(!Se(l[0],l[1],s))return null;return c}function Ts(e,o,t,n,s=.14){const a=n-.08;if(a<=t+.1)return;const c=oi(o,s)??oi(o,s*.65);if(c){wo(e,e,c,t,a);return}const r=nn(Yo(o),!0);for(let l=0;l<r.length;l++){const d=r[l],p=r[(l+1)%r.length],v=p[0]-d[0],f=p[1]-d[1],i=Math.hypot(v,f);if(i<.6)continue;const u=-f/i,h=v/i,w=v/i,x=f/i,g=[d[0]+w*.2+u*s,d[1]+x*.2+h*s],m=[p[0]-w*.2+u*s,p[1]-x*.2+h*s];Se((g[0]+m[0])*.5,(g[1]+m[1])*.5,r)&&ce(e,g,m,.04,t,a)}}function dh(e,o,t,n,s,a,c,r){const l=Math.hypot(n,s)||1,d=n/l,v=s/l,f=-d,i=c*.5,u=r*.5,h=Pt(o-v*i,a-u,t-f*i),w=Pt(o+v*i,a-u,t+f*i),x=Pt(o+v*i,a+u,t+f*i),g=Pt(o-v*i,a+u,t-f*i);e.quadUV(h,w,x,g,[0,0],[1,0],[1,1],[0,1])}function Cn(e,o,t,n,s,a,c,r,l,d,p=.024,v,f=.025){const i=Math.hypot(a,c)||1,u=a/i,h=c/i,w=h,x=-u;if(v){const g=Math.max(.014,p-.004);g0(o(v),n+u*(g*.5+.002),s+h*(g*.5+.002),w,x,l+f*2,g,r-d*.5-f,r+d*.5+f)}dh(o(e.sign(t)),n+u*p,s+h*p,u,h,r,l,d)}function uh(e,o,t,n,s,a,c){const r=Math.hypot(s,a)||1,l=s/r,d=a/r,p=-d,v=l,f=o(e.base.ironBlack),i=o(e.base.timberDark),u=1.65;for(const h of[-.72,.72]){const w=t+p*h,x=n+v*h;g0(f,w+l*.2,x+d*.2,p,v,.055,.06,c-.06,c+.44),g0(f,w-l*.22,x-d*.22,p,v,.055,.06,c-.06,c+.44),g0(f,w-l*.01,x-d*.01,p,v,.05,.48,c+.41,c+.46),g0(f,w+l*.02,x+d*.02,p,v,.045,.42,c+.61,c+.65),g0(f,w+l*.2,x+d*.2,p,v,.045,.045,c+.44,c+.63),G0(f,Tt(w-l*.22,c+.42,x-d*.22),Tt(w-l*.31,c+.86,x-d*.31),.022,.018,6)}g0(f,t,n,p,v,u-.16,.04,c+.38,c+.42);for(const h of[.18,.06,-.06,-.18])g0(i,t+l*h,n+d*h,p,v,u,.085,c+.44,c+.475);for(const[h,w]of[[-.24,.56],[-.27,.69],[-.3,.82]])g0(i,t+l*h,n+d*h,p,v,u,.045,c+w-.04,c+w+.04)}function ni(e,o,t,n,s,a,c=1.36,r=1.02,l=1.32){const d=o(e.greyBin),p=o(e.base.ironBlack),v=o(e.base.steel),f=h0(t,n),i=-a,u=s,h=.1;for(const g of[-c*.38,c*.38])for(const m of[-r*.36,r*.36]){const M=t+s*g+i*m,y=n+a*g+u*m;g0(p,M,y,s,a,.18,.08,f-.01,f+h*2)}const w=f+h*1.8,x=f+l-.14;g0(d,t,n,s,a,c,r,w,x,f),g0(d,t,n,s,a,c+.08,r+.08,x-.08,x+.02,f);for(const g of[-c*.28,0,c*.28])g0(d,t+s*g,n+a*g,s,a,.06,r+.05,w+.08,x-.08,f);g0(p,t,n,s,a,c+.04,r+.04,x+.02,x+.12),g0(p,t,n,s,a,c-.08,r-.14,x+.12,f+l);for(const g of[-1,1])g0(v,t+s*(g*(c*.5+.05)),n+a*(g*(c*.5+.05)),s,a,.08,.08,x-.24,x-.16)}function ph(e,o,t,n,s,a,c,r,l,d,p){const v=o(e.plaster),f=o(e.base.glass),i=o(e.base.timberDark),u=o(e.base.ironGreen),h=d*.5,w=l+p-h,x=10;for(let m=0;m<x;m++){const M=-h+d*m/x,y=-h+d*(m+1)/x,S=(M+y)*.5,b=Math.sqrt(Math.max(0,h*h-S*S)),z=y-M+.004;g0(f,t+s*S+c*.02,n+a*S+r*.02,s,a,z,.04,l+.03,w+b);const P=h+.07,T=Math.sqrt(Math.max(0,P*P-S*S));g0(v,t+s*S+c*.04,n+a*S+r*.04,s,a,z+.01,.06,w+b,w+T)}g0(v,t+c*.06,n+r*.06,s,a,d+.2,.12,l-.07,l+.02);for(const m of[-1,1])g0(i,t+s*(m*(h+.02))+c*.03,n+a*(m*(h+.02))+r*.03,s,a,.05,.05,l,w);const g=.065;for(const m of[-.72,-.36,0,.36,.72]){const M=m*h,y=w+Math.sqrt(Math.max(0,h*h-M*M))-.02;G0(u,Tt(t+s*M+c*g,l+.01,n+a*M+r*g),Tt(t+s*M+c*g,y,n+a*M+r*g),.012,.012,6)}for(const m of[l+.35,w])G0(u,Tt(t-s*h+c*g,m,n-a*h+r*g),Tt(t+s*h+c*g,m,n+a*h+r*g),.012,.012,6)}function Hs(e,o,t,n,s,a,c,r,l,d,p,v=.22){const f=o(e.plaster),i=o(e.base.glass),u=o(e.base.ironBlack),h=o(e.base.timberDark),w=d*.5,x=Math.min(w,p*v),g=l+p-x,m=10;for(let M=0;M<m;M++){const y=-w+d*M/m,S=-w+d*(M+1)/m,b=(y+S)*.5,z=S-y+.004,P=b/w,T=g+x*Math.sqrt(Math.max(0,1-P*P));g0(u,t+s*b+c*.018,n+a*b+r*.018,s,a,z,.036,l+.02,T),g0(i,t+s*b+c*.032,n+a*b+r*.032,s,a,z,.022,l+.05,T-.03);const R=w+.08,D=b/R,A=g+(x+.08)*Math.sqrt(Math.max(0,1-D*D));g0(f,t+s*b+c*.048,n+a*b+r*.048,s,a,z+.012,.08,T,A)}for(const M of[-1,1])g0(f,t+s*(M*(w+.045))+c*.042,n+a*(M*(w+.045))+r*.042,s,a,.09,.075,l,g+.02),g0(h,t+s*(M*(w-.02))+c*.038,n+a*(M*(w-.02))+r*.038,s,a,.036,.035,l+.03,g);g0(h,t+c*.04,n+r*.04,s,a,.036,.035,l+.03,l+p-.04),g0(f,t+c*.06,n+r*.06,s,a,d+.2,.12,l-.055,l+.015),g0(u,t+c*.04,n+r*.04,s,a,d+.14,.04,l-.075,l-.055)}function mh(e,o,t){const n=o(e.base.ironBlack),s=o(e.base.steel),[a,c]=xo.wall.points,r=jo(xo.wall.top),l=.26,d=Math.max(1,Math.round(Ni/12));for(let u=0;u<d;u++){const h=u/d,w=(u+1)/d,x=[n0(a[0],c[0],h),n0(a[1],c[1],h)],g=[n0(a[0],c[0],w),n0(a[1],c[1],w)],m=h0(x[0],x[1]),M=h0(g[0],g[1]),y=Math.min(m,M);ce(t,x,g,l,m-.3,r,M-.3,r,y),ke(t,x,g,l+.08,r,r,.09)}const p=Eo.ax,v=Eo.az,f=-Eo.cx,i=-Eo.cz;for(const u of[-2.5,-3.25,-4,-4.75,-5.5]){const[h,w]=_e(u,l*.5),g=h0(h,w)+.16,m=.24;g0(t,h+f*.01,w+i*.01,p,v,m+.07,.03,g-.035,g+m+.035),g0(n,h+f*.022,w+i*.022,p,v,m,.024,g,g+m);for(const M of[.33,.67])g0(s,h+f*.034,w+i*.034,p,v,m-.02,.014,g+m*M-.01,g+m*M+.01)}}function vh(e,o,t){const n=o(e.plaster),s=o(e.base.terracotta),a=xo.gatehouse.ring,[c,r]=Ds(a),l=h0(c,r),d=dn(a),p=l+xo.gatehouse.height;wo(t,t,a,d-.3,p,[],l),Ts(n,a,d-.3,p,.14);const v=nn(Yo(a),!0);for(let f=0;f<v.length;f++){const i=v[f],u=v[(f+1)%v.length],h=u[0]-i[0],w=u[1]-i[1],x=Math.hypot(h,w),g=w/x,m=-h/x;g0(s,(i[0]+u[0])*.5+g*.05,(i[1]+u[1])*.5+m*.05,h/x,w/x,x+.16,.16,p-.14,p-.03),ke(t,i,u,.3,p,p,.1)}for(const f of _o.windows){const i=a[f.face[0]],u=a[f.face[1]],h=u[0]-i[0],w=u[1]-i[1],x=Math.hypot(h,w),g=h/x,m=w/x;let M=w/x,y=-h/x;const S=n0(i[0],u[0],f.along),b=n0(i[1],u[1],f.along);(S-c)*M+(b-r)*y<0&&(M=-M,y=-y),ph(e,o,S,b,g,m,M,y,l+f.sill,f.width,f.height)}{const f=_o.plaque,i=a[f.face[0]],u=a[f.face[1]],h=u[0]-i[0],w=u[1]-i[1],x=Math.hypot(h,w),g=h/x,m=w/x;let M=w/x,y=-h/x;const S=n0(i[0],u[0],f.along),b=n0(i[1],u[1],f.along);(S-c)*M+(b-r)*y<0&&(M=-M,y=-y),Is(e.base.ceramicWhite,e.base.ceramicBlue,o,S,b,g,m,M,y,l+f.y,f.width,f.height)}for(const f of _o.wings){const i=f.from,u=f.to,h=h0(i[0],i[1]),w=h0(u[0],u[1]);ce(t,i,u,f.thickness,h-.3,h+f.heights[0],w-.3,w+f.heights[1],Math.min(h,w)),ke(t,i,u,f.thickness+.06,h+f.heights[0],w+f.heights[1],.07),Qe(n,i,u,f.thickness,h-.3,h+f.heights[0],w-.3,w+f.heights[1])}{const[f,i]=_o.plinth.at,[u,h]=_o.plinth.face,w=Math.hypot(u,h)||1,x=u/w,g=h/w,m=-g,M=x,y=h0(f,i),S=_o.plinth.width,b=_o.plinth.height,z=_o.plinth.depth;g0(t,f,i,m,M,S,z,y-.3,y+b,y),g0(n,f,i,m,M,S-.16,z-.16,y-.3,y+b-.06,y),g0(t,f,i,m,M,S+.08,z+.08,y+b,y+b+.06,y),Cn(e,o,"picasso",f+x*(z*.5),i+g*(z*.5),x,g,y+b-.21,1.14,.24,.02,e.base.ceramicWhite,.012)}{const f=_o.pillar,[i,u]=[-111.8,-64.1],[h,w]=f.face,x=Math.hypot(h,w)||1,g=h/x,m=w/x,M=-m,y=g,S=h0(i,u)+.22,b=.38,z=1.55;g0(n,i,u,M,y,b,b,S-.5,S+z,S),g0(n,i,u,M,y,b+.07,b+.07,S+z,S+z+.055,S);const P=i+g*(b*.5),T=u+m*(b*.5);Is(e.base.ironBlack,e.base.ceramicWhite,o,P,T,M,y,g,m,S+z*.68,b*.72,.22,.018),Is(e.base.ceramicWhite,e.disabledBlue,o,P,T,M,y,g,m,S+z*.48,b*.66,.13,.018)}{const f=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let D=0;D+1<f.length;D++){const A=f[D],I=f[D+1],E=h0(A[0],A[1]),G=h0(I[0],I[1]),C=E+2.05,q=G+2.05;ce(t,A,I,.26,E-.35,C,G-.35,q,Math.min(E,G)),ke(t,A,I,.32,C,q,.07),Qe(n,A,I,.26,E-.35,C,G-.35,q)}const i=_o.juanGrisMouth,[u,h]=i.plaque.face,w=-h,x=u,[g,m]=i.plaque.at,M=h0(g,m);Cn(e,o,"juangris",g+u*.13,m+h*.13,u,h,M+i.plaque.y+.14,i.plaque.width,i.plaque.height,.025,e.base.ceramicWhite,.012);const[y,S]=i.planter.at,b=h0(y,S);g0(t,y,S,w,x,i.planter.width,i.planter.depth,b-.25,b+i.planter.height,b),g0(o(e.base.soil),y,S,w,x,i.planter.width-.14,i.planter.depth-.14,b+i.planter.height-.04,b+i.planter.height+.02);const[z,P]=i.cctv.at,T=h0(z,P),R=o(e.base.steel);G0(R,Tt(z,T-.2,P),Tt(z,T+i.cctv.poleHeight+.6,P),.025,.022,8),g0(o(e.base.painted),z+u*.1,P+h*.1,w,x,.14,.16,T+i.cctv.poleHeight+.48,T+i.cctv.poleHeight+.6)}{const f=o(e.base.ironBlack),i=o(e.base.glass),u=[-108.34,-73.47],h=.918,w=-.397,x=-.397,g=-.918,m=-x,M=-g,y=($,X)=>[u[0]+h*$+x*X,u[1]+w*$+g*X],S=y(4,4.4),b=y(30.5,4.4),z=h0(S[0],S[1]),P=h0(b[0],b[1]);ce(t,S,b,.26,z-.7,z+1.25,P-.7,P+1.25,Math.min(z,P)),ke(t,S,b,.32,z+1.25,P+1.25,.06),Qe(n,S,b,.26,z-.7,z+1.25,P-.7,P+1.25);const T=y(17.5,11.05),R=h0(T[0],T[1]),D=24,A=8.5,I=7.4;g0(t,T[0],T[1],h,w,D,A,R-1,R+I,R),g0(n,T[0],T[1],h,w,D-.32,A-.32,R-1,R+I-.1,R);const E=y(17.5-D*.5,6.8),G=y(17.5+D*.5,6.8),C=y(17.5-D*.5,15.3),q=y(17.5+D*.5,15.3),_=R+I+.42;for(const[$,X]of[[E,G],[G,q],[q,C],[C,E]])ce(t,$,X,.3,R+I-.05,_),ke(t,$,X,.38,_,_,.07);const L=y(25.2,11.4),W=I+1.35;g0(t,L[0],L[1],h,w,7.2,7.6,R+I-.2,R+W,R),g0(t,L[0],L[1],h,w,7.46,7.86,R+W,R+W+.08,R);const B=y(22.6,6.8),U=h0(B[0],B[1]);g0(f,B[0]+m*.03,B[1]+M*.03,h,w,2.35,.08,U-.05,U+2.55),g0(t,B[0]+m*.08,B[1]+M*.08,h,w,2.65,.14,U+2.55,U+2.75),g0(f,B[0]+m*.03,B[1]+M*.03,h,w,1.85,.08,U+3.45,U+5.75),g0(i,B[0]+m*.05,B[1]+M*.05,h,w,1.68,.04,U+3.5,U+5.68),g0(t,B[0]+m*.34,B[1]+M*.34,h,w,2.25,.68,U+3.28,U+3.45);const N=[B[0]-h*1.05+m*.62,B[1]-w*1.05+M*.62],V=[B[0]+h*1.05+m*.62,B[1]+w*1.05+M*.62];G0(f,Tt(N[0],U+4.42,N[1]),Tt(V[0],U+4.42,V[1]),.022,.022,6);for(let $=0;$<=6;$++){const X=$/6,s0=n0(N[0],V[0],X),e0=n0(N[1],V[1],X);G0(f,Tt(s0,U+3.45,e0),Tt(s0,U+4.42,e0),.012,.012,5)}for(const $ of[10.5,16.5]){const X=y($,6.8);Hs(e,o,X[0],X[1],h,w,m,M,R+4.15,1.25,1.35,.16)}}}function gh(e,o,t){const n=o(e.plaster),s=o(e.binDado),a=o(e.concrete),c=o(e.base.timberGreen),r=o(e.base.ironGreen),l=o(e.base.ironBlack),d=o(e.base.steel),p=o(e.base.lifeRing),v=o(e.base.glass),f=o(e.base.painted),i=He.binYard,u=i.front[0],h=i.front[1],w=i.northEnd[1],x=i.southEnd[1],g=i.roadFace[0],m=i.roadFace[1],M=h0((u[0]+h[0])*.5,(u[1]+h[1])*.5),y=M+2.65,S=i.thickness;wo(a,a,[u,h,w,g,m],M-.3,M+.02,[],M);{const[P,T]=_e(-11,-1.6),[R,D]=_e(-3,-1.6);ce(l,[P,T],[R,D],.12,M-.02,M+.03)}const z=(P,T,R)=>{const D=Math.hypot(T[0]-P[0],T[1]-P[1])||1;return[P[0]+(T[0]-P[0])*R/D,P[1]+(T[1]-P[1])*R/D]};{const P=Math.hypot(h[0]-u[0],h[1]-u[1]),T=(h[0]-u[0])/P,R=(h[1]-u[1])/P,D=R,A=-T,I=i.doorway.at-i.doorway.width*.5,E=i.doorway.at+i.doorway.width*.5,G=M+i.doorway.height,C=z(u,h,I),q=z(u,h,E);ce(t,u,C,S,M-.3,y,M-.3,y,M,t,s),ce(t,q,h,S,M-.3,y,M-.3,y,M,t,s),ce(t,C,q,S,G,y,G,y,M,t,s),ke(t,u,h,S+.06,y,y,.07),Qe(n,u,C,S,M-.3,y),Qe(n,q,h,S,M-.3,y),Qe(n,C,q,S,G,y);const _=z(u,h,i.doorway.at);g0(l,_[0],_[1],T,R,i.doorway.width,.08,M-.05,G);for(const W of[-1,1]){const B=W*(i.doorway.width*.25);g0(c,_[0]+T*B+D*.03,_[1]+R*B+A*.03,T,R,i.doorway.width*.48,.05,M+.02,G-.02),g0(d,_[0]+T*(W*.08)+D*.065,_[1]+R*(W*.08)+A*.065,T,R,.025,.035,M+.95,M+1.15)}const L=(W,B)=>{const[U,N]=z(u,h,W);return[U+D*(S*.5),N+A*(S*.5),M+B]};{const[W,B,U]=L(5.5,1.93);Cn(e,o,"rubbish",W,B,D,A,U,.72,.92,.026,e.base.steel,.018)}{const[W,B,U]=L(7.6,1.69);Cn(e,o,"moto-p",W,B,D,A,U,.54,.54,.022,e.base.ceramicWhite,.008)}{const[W,B,U]=L(8.9,1.28);g0(p,W+D*.09,B+A*.09,T,R,.37,.18,U-.38,U+.38),g0(v,W+D*.185,B+A*.185,T,R,.16,.02,U+.04,U+.24);const[N,V,$]=L(8.95,2.06);Cn(e,o,"extintor",N,V,D,A,$,.26,.34,.022,e.base.ceramicWhite,.008)}for(const W of[6.3,7.35,8.4]){const[B,U]=z(u,h,W),N=h0(B,U),V=.76,$=.16,X=B+D*(S*.5),s0=U+A*(S*.5);g0(l,X+D*.009,s0+A*.009,T,R,V,.02,N+.005,N+$),g0(t,X+D*.02,s0+A*.02,T,R,V+.16,.032,N+$,N+$+.04);for(const e0 of[-1,1])g0(t,X+T*(e0*(V*.5+.045))+D*.02,s0+R*(e0*(V*.5+.045))+A*.02,T,R,.09,.032,N-.02,N+$+.04)}{const[W,B,U]=L(3.24,1.97);g0(f,W+D*.06,B+A*.06,T,R,.3,.12,U-.23,U+.23),g0(p,W+D*.115,B+A*.115,T,R,.2,.02,U-.15,U+.15)}{const[W,B]=z(u,h,9.1);g0(t,W+D*(S*.5+.25),B+A*(S*.5+.25),T,R,1,.5,M-.25,M+.45,M),g0(o(e.base.soil),W+D*(S*.5+.25),B+A*(S*.5+.25),T,R,.86,.36,M+.41,M+.46)}}{const P=Math.min(h0(h[0],h[1]),h0(w[0],w[1]));ce(t,h,w,S,P-.3,y,P-.3,y,M,t,s),ke(t,h,w,S+.06,y,y,.07),Qe(n,h,w,S,P-.3,y)}{const P=h0(u[0],u[1]),T=h0(x[0],x[1]);ce(t,u,x,S,P-.3,y,T-.3,y,M,s,t),ke(t,u,x,S+.06,y,y,.07),Qe(n,u,x,S,P-.3,y,T-.3,y)}{const P=g[0]-w[0],T=g[1]-w[1],R=Math.hypot(P,T),D=P/R,A=T/R,I=-A,E=D,G=[w[0]+I*.16,w[1]+E*.16],C=[g[0]+I*.16,g[1]+E*.16];ce(s,G,C,.06,M-.05,Math.min(y,jo(xo.wall.top)),M-.05,Math.min(y,jo(xo.wall.top)),M,s,s);const[q,_]=_e(-.75,-.2);Is(e.base.ironBlack,e.base.ceramicWhite,o,q,_,D,A,I,E,M+1.45,.7,.68)}{const P=Math.hypot(m[0]-g[0],m[1]-g[1]),T=(m[0]-g[0])/P,R=(m[1]-g[1])/P,D=R,A=-T,I=Math.min(h0(g[0],g[1]),h0(m[0],m[1])),E=i.streetDoor,G=Math.max(.02,E.at-E.width*.5),C=Math.min(P-.02,E.at+E.width*.5),q=z(g,m,G),_=z(g,m,C),L=I+E.height;G>.05&&(ce(t,g,q,S,I-.3,y,I-.3,y,M,t,s),Qe(n,g,q,S,I-.3,y)),P-C>.05&&(ce(t,_,m,S,I-.3,y,I-.3,y,M,t,s),Qe(n,_,m,S,I-.3,y)),ce(t,q,_,S,L,y,L,y,M,t,s),ke(t,g,m,S+.06,y,y,.07),Qe(n,q,_,S,L,y);const W=z(g,m,E.at);g0(l,W[0],W[1],T,R,E.width,.08,I-.05,L),g0(c,W[0]+D*(S*.5+.04),W[1]+A*(S*.5+.04),T,R,E.width+.1,.06,I+.02,L+.02);for(let V=-3;V<=3;V++){const $=V*(E.width/7);g0(r,W[0]+T*$+D*(S*.5+.075),W[1]+R*$+A*(S*.5+.075),T,R,.03,.018,I+.04,L)}const B=[g[0]-T*1.65+D*(S*.5+.09),g[1]-R*1.65+A*(S*.5+.09)],U=[m[0]-T*.35+D*(S*.5+.09),m[1]-R*.35+A*(S*.5+.09)];ce(l,B,U,.14,L+.02,L+.14);for(const V of[-.52,.52])g0(d,W[0]+T*V+D*(S*.5+.08),W[1]+R*V+A*(S*.5+.08),T,R,.09,.08,L-.04,L+.09);const N=z(g,m,1.9);g0(f,N[0]+D*(S*.5+.04),N[1]+A*(S*.5+.04),T,R,.14,.08,I+1.15,I+1.38),g0(l,N[0]+D*(S*.5+.07),N[1]+A*(S*.5+.07),T,R,.16,.14,I+2.38,I+2.52)}{const P=u,T=[-41.6,30.35],R=h0(P[0],P[1]),D=h0(T[0],T[1]),A=2.05,I=1.55;ce(t,P,T,.24,R-.3,R+A,D-.3,D+I,Math.min(R,D)),ke(t,P,T,.3,R+A,D+I,.07),Qe(n,P,T,.24,R-.3,R+A,D-.3,D+I);const E=T[0]-P[0],G=T[1]-P[1],C=Math.hypot(E,G),q=E/C,_=G/C,L=-_,W=q,B=o(e.base.pot),U=o(e.base.soil),N=o(e.leaf);N.seed=.65;for(let V=0;V<5;V++){const $=.14+V*.18,X=n0(P[0],T[0],$)+L*.2,s0=n0(P[1],T[1],$)+W*.2,f0=h0(X,s0)+1.05+V%2*.26;g0(B,X,s0,q,_,.2,.16,f0-.16,f0-.04),g0(B,X,s0,q,_,.26,.2,f0-.04,f0+.06),g0(U,X,s0,q,_,.21,.15,f0+.04,f0+.08),g0(N,X+L*.02,s0+W*.02,q,_,.24,.18,f0+.07,f0+.24)}}}function wh(e,o,t){const n=o(e.plaster),s=o(e.base.roof),a=o(e.maroonMetal),c=o(e.base.ironBlack),r=o(e.base.ironGreen),l=o(e.greyBin),d=o(e.base.steel),p=o(e.base.timberDark),v=o(e.base.timberBench),f=o(e.base.painted),i=He.recess.points,u=jo(He.recess.top);for(let h=0;h+1<i.length;h++){const w=i[h],x=i[h+1],g=h0(w[0],w[1]),m=h0(x[0],x[1]);ce(t,w,x,He.recess.thickness,g-.3,u,m-.3,u,Math.min(g,m)),ke(t,w,x,He.recess.thickness+.06,u,u,.07)}{const h=i[0],w=i[1],x=w[0]-h[0],g=w[1]-h[1],m=Math.hypot(x,g),M=x/m,y=g/m,S=y,b=-M,z=[h[0]+M*.65+S*.34,h[1]+y*.65+b*.34],P=[w[0]-M*.75+S*.34,w[1]-y*.75+b*.34],T=h0(z[0],z[1])+.12,R=h0(P[0],P[1])+.12,D=.44;ce(t,z,P,.42,T-.3,T+D,R-.3,R+D,Math.min(T,R)),ke(t,z,P,.5,T+D,R+D,.07),Qe(n,z,P,.42,T-.3,T+D,R-.3,R+D);for(const A of[.16,.22]){const I=h[0]+M*.155+S*A,E=h[1]+y*.155+b*A;G0(f,Tt(I,T-.1,E),Tt(I,u-.04,E),.02,.02,8)}}{const h=He.buildings[0],w=h.ring,x=jo(h.top),g=dn(w),[m,M]=Ds(w),y=h0(m,M)+.12;wo(n,n,w,g-.3,x,[],y);const S=nn(Yo(w),!0),b=S.map(([$,X])=>{const s0=$-m,e0=X-M,f0=Math.hypot(s0,e0)||1;return[$+s0/f0*.18,X+e0/f0*.18]}),z=S.map(([$,X])=>[n0($,m,.32),n0(X,M,.32)]);wo(s,s,b,x-.06,x+.05);for(let $=0;$<b.length;$++){const X=($+1)%b.length;s.quad(Pt(b[X][0],x+.05,b[X][1]),Pt(b[$][0],x+.05,b[$][1]),Pt(z[$][0],x+.24,z[$][1]),Pt(z[X][0],x+.24,z[X][1]))}s.horizontal(z,x+.24,!0);const P=w[3],T=w[2],R=T[0]-P[0],D=T[1]-P[1],A=Math.hypot(R,D),I=R/A,E=D/A,G=E,C=-I,q=Math.min(h0(P[0],P[1]),h0(T[0],T[1]))+.12,_=($,X,s0,e0)=>{const f0=P[0]+I*$,y0=P[1]+E*$,R0=Math.min(q+s0,x-.16);g0(c,f0+G*.02,y0+C*.02,I,E,X+.08,.05,q,R0+.04,q),g0(a,f0+G*.036,y0+C*.036,I,E,X,.04,q+.02,R0,q),e0&&g0(c,f0+G*.058,y0+C*.058,I,E,.03,.02,q+.02,R0),Is(e.base.ironBlack,e.yellowBin,o,f0+I*(X*.26)+G*.055,y0+E*(X*.26)+C*.055,I,E,G,C,(q+R0)*.56,.18,.22,.018)};_(1.42,1.78,2.04,!0),_(3.38,.94,1.88,!1);const L=w[0],W=w[1],B=1.15,U=8,N=[.06,.35,.65,.94],V=[];for(const $ of N){const X=[n0(P[0],T[0],$),n0(P[1],T[1],$)],s0=[n0(L[0],W[0],$),n0(L[1],W[1],$)],e0=[];for(let f0=0;f0<=U;f0++){const y0=f0/U,R0=x+.1+Math.sin(y0*Math.PI)*B;e0.push(Tt(n0(X[0],s0[0],y0),R0,n0(X[1],s0[1],y0)))}V.push(e0);for(let f0=0;f0<U;f0++)G0(r,e0[f0],e0[f0+1],.018,.018,6)}for(let $=1;$<U;$++)for(let X=0;X+1<V.length;X++)G0(r,V[X][$],V[X+1][$],.01,.01,5)}{const[h,w]=He.serviceGate.points,x=Math.min(h0(h[0],h[1]),h0(w[0],w[1]))+.12,g=x+He.serviceGate.height,m=w[0]-h[0],M=w[1]-h[1],y=Math.hypot(m,M),S=m/y,b=M/y,z=b,P=-S,T=(h[0]+w[0])*.5,R=(h[1]+w[1])*.5;g0(l,T,R,S,b,y,.08,x-.2,g),g0(c,T+z*.045,R+P*.045,S,b,.035,.025,x,g),g0(d,T+z*.045,R+P*.045,S,b,y+.06,.03,g-.05,g+.02)}{const h=He.buildings[1],w=h.ring,x=jo(h.top),g=dn(w),[m,M]=Ds(w),y=h0(m,M)+.12;wo(n,n,w,g-.3,x,[],y);const S=nn(Yo(w),!0);for(let q=0;q<S.length;q++)ke(n,S[q],S[(q+1)%S.length],.24,x,x,.06);const b=w[3],z=w[2],P=z[0]-b[0],T=z[1]-b[1],R=Math.hypot(P,T),D=P/R,A=T/R,I=A,E=-D,G=(b[0]+z[0])*.5,C=(b[1]+z[1])*.5;g0(c,G+I*.02,C+E*.02,D,A,.86,.04,y+.4,x-.25),g0(l,G+I*.036,C+E*.036,D,A,.78,.03,y+.44,x-.29)}{const[h,w]=He.slattedGate.points,x=h0(h[0],h[1]),g=h0(w[0],w[1]),m=He.slattedGate.height,M=w[0]-h[0],y=w[1]-h[1],S=Math.hypot(M,y),b=M/S,z=y/S,P=z,T=-b;ce(p,h,w,.08,x-.3,x+m,g-.3,g+m);const R=4;for(let A=0;A<=R;A++){const I=A/R,E=n0(h[0],w[0],I),G=n0(h[1],w[1],I),C=n0(x,g,I);g0(c,E,G,b,z,.09,.14,C-.3,C+m+.04)}const D=15;for(let A=0;A<D;A++){const I=.12+A/D*(m-.2),E=[h[0]+P*.055,h[1]+T*.055],G=[w[0]+P*.055,w[1]+T*.055];ce(v,E,G,.03,x+I,x+I+.09,g+I,g+I+.09)}}}function xh(e,o,t){const n=o(e.plaster),s=o(e.base.roof),a=o(e.base.terracotta),c=o(e.sandstone),r=o(e.concrete),l=o(e.base.ironBlack),d=o(e.base.ironGreen),p=o(e.base.steel),v=o(e.base.glass),f=o(e.base.timberDark),i=o(e.breezeBlock),u=nr.buildings,h=y=>u.find(S=>S.id===y),w=He.hotelWing.ring,x=jo(He.hotelWing.top),g=dn(w);wo(t,s,w,g-.35,x,[],g),Ts(n,w,g-.35,x,.14);{const y=w[2],S=w[1],b=S[0]-y[0],z=S[1]-y[1],P=Math.hypot(b,z),T=b/P,R=z/P,D=-R,A=T;g0(a,(y[0]+S[0])*.5+D*.08,(y[1]+S[1])*.5+A*.08,T,R,P+.2,.24,x-.14,x+.08);{const C=[y[0]+T*6+D*.14,y[1]+R*6+A*.14],q=[y[0]+T*27+D*.14,y[1]+R*27+A*.14],_=h0(C[0],C[1]),L=h0(q[0],q[1]);ce(c,C,q,.26,_-.3,_+.72,L-.3,L+.72,Math.min(_,L)),ke(r,C,q,.32,_+.72,L+.72,.05)}const I=ac.features.find(C=>C.id==="picasso-stone-plinth");if(I){const[C,q]=I.points,_=h0(C[0],C[1]),L=h0(q[0],q[1]);ce(c,C,q,.24,_-.3,_+I.height,L-.3,L+I.height,Math.min(_,L)),ke(r,C,q,.3,_+I.height,L+I.height,.05)}{const C=ac.ramp.ring,q=dn(C),_=q+ac.ramp.rise,L=C[0],W=C[1],B=C[3],U=4;for(let $=0;$<U;$++){const X=$/U,s0=($+1)/U,e0=n0(q+.16,_,s0),f0=[n0(L[0],W[0],X),n0(L[1],W[1],X)],y0=[n0(L[0],W[0],s0),n0(L[1],W[1],s0)],R0=[n0(B[0],C[2][0],s0),n0(B[1],C[2][1],s0)],L0=[n0(B[0],C[2][0],X),n0(B[1],C[2][1],X)];uo(r,[Pt(f0[0],e0,f0[1]),Pt(L0[0],e0,L0[1]),Pt(R0[0],e0,R0[1]),Pt(y0[0],e0,y0[1])],0,q-.25)}const N=Tt(L[0],q+.96,L[1]),V=Tt(W[0],_+.96,W[1]);G0(l,N,V,.02,.02,8),G0(l,Tt(L[0],q+.52,L[1]),Tt(W[0],_+.52,W[1]),.014,.014,6);for(let $=0;$<=3;$++){const X=$/3,s0=n0(L[0],W[0],X),e0=n0(L[1],W[1],X),f0=n0(q,_,X);G0(l,Tt(s0,f0-.1,e0),Tt(s0,f0+.96,e0),.018,.018,6)}}const E=A,G=-D;for(const C of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const q=y[0]+T*C,_=y[1]+R*C,L=x-1.06,W=1.65,B=1.1,U=W*.5,N=B*.5;g0(t,q+D*.032,_+A*.032,T,R,W+.14,.06,L+N,L+N+.055),g0(t,q+D*.032,_+A*.032,T,R,W+.14,.06,L-N-.055,L-N);for(const X of[-1,1])g0(t,q+T*(X*(U+.035))+D*.032,_+R*(X*(U+.035))+A*.032,T,R,.07,.06,L-N,L+N);const V=q+D*.024,$=_+A*.024;i.quadUV(Pt(V-E*U,L-N,$-G*U),Pt(V+E*U,L-N,$+G*U),Pt(V+E*U,L+N,$+G*U),Pt(V-E*U,L+N,$-G*U),[0,0],[W,0],[W,B],[0,B])}{const _=h0(-18.6,36.2),L=5.25;g0(r,-18.6,36.2,T,R,.34,.34,_-.2,_+.18),G0(d,Tt(-18.6,_+.14,36.2),Tt(-18.6,_+1.4,36.2),.07,.056,8),G0(p,Tt(-18.6,_+1.38,36.2),Tt(-18.6,_+L,36.2),.054,.038,8);const W=Tt(-18.6+D*.85,_+L+.24,36.2+A*.85);G0(p,Tt(-18.6,_+L-.06,36.2),W,.024,.018,6),g0(l,W.x+D*.14,W.z+A*.14,T,R,.22,.36,W.y-.04,W.y+.06),g0(o(e.base.ceramicWhite),W.x+D*.14,W.z+A*.14,T,R,.16,.26,W.y-.06,W.y-.035)}}const m=h("6465301UF1366N_part2");if(m){const y=m.ring,S=dn(y),b=jo(3.15);wo(t,t,y,S-.35,b,[],S),Ts(n,y,S-.35,b,.14);const z=nn(Yo(y),!0),[P,T]=Ds(z),R=z.map(([I,E])=>{const G=I-P,C=E-T,q=Math.hypot(G,C)||1;return[I+G/q*.34,E+C/q*.34]});wo(t,r,R,b-.18,b+.06);const D=y[7],A=y[0];G0(p,Tt(D[0],b+.95,D[1]),Tt(A[0],b+.95,A[1]),.02,.02,6);for(let I=0;I<=5;I++){const E=I/5,G=n0(D[0],A[0],E),C=n0(D[1],A[1],E);G0(p,Tt(G,b,C),Tt(G,b+.95,C),.016,.016,6)}if(z.length>=4){const I=z[2],E=z[3],G=E[0]-I[0],C=E[1]-I[1],q=Math.hypot(G,C)||1,_=G/q,L=C/q,W=C/q,B=-G/q;{const U=n0(I[0],E[0],.35),N=n0(I[1],E[1],.35),V=h0(U,N),$=1.56,X=2.08;g0(l,U+W*.018,N+B*.018,_,L,$+.08,.036,V-.05,V+X+.04),g0(p,U+W*.032,N+B*.032,_,L,$,.032,V+.01,V+X-.01);const s0=11;for(let e0=0;e0<s0;e0++){const f0=n0(-$*.46,$*.46,e0/(s0-1));g0(e0%2===0?o(e.base.painted):p,U+_*f0+W*.052,N+L*f0+B*.052,_,L,.045,.016,V+.03,V+X-.03)}g0(l,U+W*.058,N+B*.058,_,L,.024,.016,V+.02,V+X-.02),g0(l,U+_*.08+W*.068,N+L*.08+B*.068,_,L,.035,.03,V+.96,V+1.12)}{const U=n0(I[0],E[0],.78),N=n0(I[1],E[1],.78),V=h0(U,N),$=.72,X=.86,s0=V+.52;g0(l,U+W*.018,N+B*.018,_,L,$+.05,.034,s0-.025,s0+X+.025);for(let e0=0;e0<9;e0++){const f0=n0(s0+.05,s0+X-.05,e0/8);g0(p,U+W*.038,N+B*.038,_,L,$-.02,.022,f0-.018,f0+.018)}}}{const I=Eo.ax,E=Eo.az;ni(e,o,-10.1,49.2,I,E,1.38,1.04,1.34),ni(e,o,-9.1,50.6,I,E,1.38,1.04,1.34)}}const M=h("6465301UF1366N_part4");if(M){const y=M.ring,S=dn(y),b=jo(12.8);wo(t,r,y,S-.4,b,[],S),Ts(n,y,S-.4,b,.16);const z=nn(Yo(y),!0);for(let G=0;G<z.length;G++){const C=z[G],q=z[(G+1)%z.length];ce(t,C,q,.32,b-.05,b+.55),ke(a,C,q,.4,b+.55,b+.55,.08)}const P=(G,C,q,_,L,W)=>{const B=C[0]-G[0],U=C[1]-G[1],N=Math.hypot(B,U),V=B/N,$=U/N,X=[jo(4.1),jo(6.95),jo(9.8)],s0=(N-1.6)/L;for(const y0 of X){const R0=(G[0]+C[0])*.5+q*(W*.5),L0=(G[1]+C[1])*.5+_*(W*.5);g0(t,R0,L0,V,$,N-.25,W,y0-.24,y0),g0(r,R0,L0,V,$,N-.4,W-.08,y0-.27,y0-.235);const st=y0+.09,v0=y0+1.04,Z0=G[0]+V*.3+q*(W-.06),it=G[1]+$*.3+_*(W-.06),E0=C[0]-V*.3+q*(W-.06),x0=C[1]-$*.3+_*(W-.06);G0(p,Tt(Z0,v0,it),Tt(E0,v0,x0),.024,.024,6),G0(p,Tt(Z0,st,it),Tt(E0,st,x0),.016,.016,6);const lt=Math.floor((N-.6)/.28);for(let X0=0;X0<=lt;X0++){const C0=X0/lt,J0=n0(Z0,E0,C0),K0=n0(it,x0,C0),F0=X0%12===0?.02:.01;G0(p,Tt(J0,y0,K0),Tt(J0,v0,K0),F0,F0,4)}for(let X0=0;X0<=L;X0++){const C0=.8+X0*s0,J0=G[0]+V*C0+q*(W*.48),K0=G[1]+$*C0+_*(W*.48);if(g0(t,J0,K0,V,$,.2,W*.94,y0,y0+2.68),g0(n,J0,K0,V,$,.05,W*.75,y0+.06,y0+2.55),X0<L){const F0=.8+(X0+.5)*s0,H=G[0]+V*F0,O=G[1]+$*F0,Q=s0*.74;g0(r,H+q*.018,O+_*.018,V,$,s0-.22,.035,y0,y0+2.64),g0(l,H+q*.032,O+_*.032,V,$,Q+.04,.04,y0+.01,y0+2.24),g0(v,H+q*.056,O+_*.056,V,$,Q-.04,.025,y0+.04,y0+2.19),g0(f,H+q*.072,O+_*.072,V,$,Q+.06,.055,y0+2.18,y0+2.25),g0(f,H+q*.072,O+_*.072,V,$,Q+.06,.055,y0,y0+.05);for(const p0 of[-.5,-.16,.16,.5])g0(f,H+V*(p0*Q)+q*.074,O+$*(p0*Q)+_*.074,V,$,.052,.055,y0+.04,y0+2.2)}}}const e0=(G[0]+C[0])*.5+q*(W*.52),f0=(G[1]+C[1])*.5+_*(W*.52);g0(t,e0,f0,V,$,N-.15,W+.12,b-.26,b),g0(r,e0,f0,V,$,N-.3,W,b-.29,b-.255)},T=[-20.86,10.89],R=[11.55,48.76],D=Math.hypot(R[0]-T[0],R[1]-T[1]);P(T,R,-37.87/D,(R[0]-T[0])/D,11,1.65);const A=[-20,10.16],I=[-9.34,1.2],E=Math.hypot(I[0]-A[0],I[1]-A[1]);P(A,I,(I[1]-A[1])/E,-10.66/E,3,1.35)}}function bh(e,o,t){const n=o(e.plaster),s=o(e.base.terracotta),a=o(e.base.ironBlack),c=o(e.base.steel),r=o(e.base.painted),l=o(e.base.timberDark),d=o(e.base.awning);{const[p,v]=_n.tower.centre,f=_n.tower.turn*Math.PI/180,i=Math.cos(f),u=Math.sin(f),h=jo(_n.tower.top),w=h0(p,v),x=w-.55,g=2.7*.5,m=2.15*.5,M=(E,G,C)=>[p+E*i-G*u,C,v+E*u+G*i],y=[[-1,-1],[1,-1],[1,1],[-1,1]],S=y.map(([E,G])=>M(E*g,G*g,x)),b=y.map(([E,G])=>M(E*m,G*m,h));for(let E=0;E<4;E++){const G=(E+1)%4;t.quadUV(S[G],S[E],b[E],b[G],[0,x-w],[2.7,x-w],[2.42,h-w],[.28,h-w])}t.quad(b[0],b[3],b[2],b[1]),t.quad(S[0],S[1],S[2],S[3]),g0(n,p,v,i,u,1.85,1.85,x,h-.12,w),g0(t,p,v,i,u,2.3,2.3,h-.16,h+.06);const z=h-1.56,P=h-.34,T=((z+P)*.5-x)/(h-x),R=n0(g,m,T),D=[{nx:u,nz:-i,tx:i,tz:u},{nx:i,nz:u,tx:-u,tz:i},{nx:-u,nz:i,tx:-i,tz:-u},{nx:-i,nz:-u,tx:u,tz:-i}];for(const E of D)for(const G of[-.36,0,.36]){const C=p+E.nx*(R+.012)+E.tx*G,q=v+E.nz*(R+.012)+E.tz*G;g0(a,C+E.nx*.008,q+E.nz*.008,E.tx,E.tz,.13,.036,z,P);for(const _ of[-1,1])g0(t,C+E.tx*(_*.088)+E.nx*.032,q+E.tz*(_*.088)+E.nz*.032,E.tx,E.tz,.048,.075,z-.04,P+.04);g0(t,C+E.nx*.034,q+E.nz*.034,E.tx,E.tz,.224,.078,P,P+.05),g0(t,C+E.nx*.034,q+E.nz*.034,E.tx,E.tz,.224,.078,z-.05,z)}const A=h+2.85;g0(c,p,v,i,u,.24,.24,h+.04,h+.12),G0(c,Tt(p,h+.06,v),Tt(p,A,v),.032,.018,8);const I=(E,G,C,q,_)=>{const L=-C,W=G;G0(c,Tt(p-G*q*.4,E,v-C*q*.4),Tt(p+G*q*.6,E,v+C*q*.6),.014,.012,6);for(let B=0;B<_;B++){const U=B/(_-1),N=p+G*n0(-q*.38,q*.56,U),V=v+C*n0(-q*.38,q*.56,U),$=n0(.44,.19,U);G0(c,Tt(N-L*$,E,V-W*$),Tt(N+L*$,E,V+W*$),.009,.009,5)}};I(h+1.88,i,u,1.35,6),I(h+2.58,-u,i,1.05,5)}{const p=q1.ninetyMiles,v=p.ring,f=jo(p.top),i=dn(v);wo(t,t,v,i-.55,f,[],i),Ts(n,v,i-.55,f,.14);const u=nn(Yo(v),!0);for(let E=0;E<u.length;E++){const G=u[E],C=u[(E+1)%u.length];ke(t,G,C,.28,f,f,.08)}const h=v[0],w=v[1],x=w[0]-h[0],g=w[1]-h[1],m=Math.hypot(x,g),M=x/m,y=g/m,[S,b]=Ds(v);let z=g/m,P=-x/m;((h[0]+w[0])*.5-S)*z+((h[1]+w[1])*.5-b)*P<0&&(z=-z,P=-P);const T=q1.sign,R=h[0]+M*T.along,D=h[1]+y*T.along;Cn(e,o,"90miles",R,D,z,P,f-T.below-T.height*.5,T.width,T.height,.032,e.base.ironBlack,.02);const A=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],I=[2.45,2.2,2];for(let E=0;E+1<A.length;E++){const G=A[E],C=A[E+1],q=h0(G[0],G[1]),_=h0(C[0],C[1]),L=I[E];ce(t,G,C,.26,q-.55,q+L,_-.55,_+L,Math.min(q,_)),ke(t,G,C,.32,q+L,_+L,.07),Qe(n,G,C,.26,q-.55,q+L,_-.55,_+L);const W=C[0]-G[0],B=C[1]-G[1],U=Math.hypot(W,B),N=W/U,V=B/U,$=V,X=-N,s0=(G[0]+C[0])*.5,e0=(G[1]+C[1])*.5,f0=(q+_)*.5;if(E===0){g0(a,s0+$*.132,e0+X*.132,N,V,1.42,.045,f0-.08,f0+2.1);for(const it of[-1,1])g0(r,s0+N*(it*.33)+$*.15,e0+V*(it*.33)+X*.15,N,V,.62,.036,f0-.02,f0+2.04);g0(t,s0+$*.165,e0+X*.165,N,V,1.56,.075,f0+2.1,f0+2.2);const y0=1.45,R0=.98,L0=[s0-N*y0+$*.14,e0-V*y0+X*.14],st=[s0+N*y0+$*.14,e0+V*y0+X*.14],v0=[st[0]+$*R0,st[1]+X*R0],Z0=[L0[0]+$*R0,L0[1]+X*R0];uo(d,[Pt(L0[0],f0+2.38,L0[1]),Pt(st[0],f0+2.38,st[1]),Pt(v0[0],f0+2.04,v0[1]),Pt(Z0[0],f0+2.04,Z0[1])],.055),ce(d,Z0,v0,.035,f0+1.88,f0+2.04),G0(a,Tt(Z0[0],f0+2,Z0[1]),Tt(v0[0],f0+2,v0[1]),.018,.018,6);for(const[it,E0]of[[L0,Z0],[st,v0]])G0(a,Tt(it[0],f0+2.06,it[1]),Tt(E0[0],f0+2,E0[1]),.014,.014,6),G0(a,Tt(it[0],f0+1.72,it[1]),Tt(E0[0],f0+2,E0[1]),.012,.012,6)}else E===1&&(g0(a,s0+$*.132,e0+X*.132,N,V,1.08,.05,f0-.08,f0+1.92),g0(l,s0+$*.15,e0+X*.15,N,V,.98,.04,f0-.02,f0+1.88))}}{const p=q1.gardenWall,v=p.points;for(let f=0;f+1<v.length;f++){const i=v[f],u=v[f+1],h=h0(i[0],i[1]),w=h0(u[0],u[1]);ce(t,i,u,p.thickness,h-.45,h+p.height,w-.45,w+p.height,Math.min(h,w)),ke(t,i,u,p.thickness+.06,h+p.height,w+p.height,.07),Qe(n,i,u,p.thickness,h-.45,h+p.height,w-.45,w+p.height)}for(const f of[v[0],v[v.length-1]]){const i=h0(f[0],f[1]);g0(t,f[0],f[1],1,0,.34,.34,i-.45,i+p.height+.12,i),g0(s,f[0],f[1],1,0,.4,.4,i+p.height+.12,i+p.height+.18)}}}function yh(e,o,t){const n=o(e.plaster),s=o(e.base.terracotta),a=o(e.concrete),c=o(e.sandstone),r=o(e.base.ironGreen),l=o(e.base.ironBlack),d=o(e.base.painted);{const v=_n.eastTerrace,f=v.ring,i=[f[2],f[1],f[0]];for(let q=0;q+1<i.length;q++){const _=i[q],L=i[q+1],W=Math.hypot(L[0]-_[0],L[1]-_[1]),B=Math.max(1,Math.round(W/5));for(let U=0;U<B;U++){const N=[n0(_[0],L[0],U/B),n0(_[1],L[1],U/B)],V=[n0(_[0],L[0],(U+1)/B),n0(_[1],L[1],(U+1)/B)],$=h0(N[0],N[1]),X=h0(V[0],V[1]);ce(t,N,V,v.wallThickness,$-.35,$+v.wallHeight,X-.35,X+v.wallHeight,Math.min($,X)),ke(s,N,V,v.wallThickness+.08,$+v.wallHeight,X+v.wallHeight,.07),Qe(n,N,V,v.wallThickness,$-.35,$+v.wallHeight,X-.35,X+v.wallHeight)}}const u=dn(f);wo(a,a,f,u-.3,u+.14);const h=nr.buildings.find(q=>q.id==="6465801UF1366N_part3"),w=f[3],x=f[4],m=(h0(w[0],w[1])+h0(x[0],x[1]))*.5+3.6;if(h){const q=dn(h.ring);wo(t,t,h.ring,q-.35,m,[],q),Ts(n,h.ring,q-.35,m,.14)}const M=x[0]-w[0],y=x[1]-w[1],S=Math.hypot(M,y),b=M/S,z=y/S,P=-z,T=b,R=1.8,D=.2,A=[w[0]-b*.2,w[1]-z*.2],I=[x[0]+b*.2,x[1]+z*.2],E=[I[0]+P*R,I[1]+T*R],G=[A[0]+P*R,A[1]+T*R];uo(n,[Pt(A[0],m,A[1]),Pt(G[0],m,G[1]),Pt(E[0],m,E[1]),Pt(I[0],m,I[1])],D);const C=m-D;for(let q=.9;q<=S-.5;q+=2.6){const _=[w[0]+b*q-P*.08,w[1]+z*q-T*.08],L=[w[0]+b*q+P*(R-.14),w[1]+z*q+T*(R-.14)];ce(n,_,L,.22,C-.34,C+.02,C-.22,C+.02)}}const p=gn(34.65,-2.78);{const v=Gc.points,f=[v[0],v[1],p],i=Gc.thickness,u=(h,w,x,g,m,M,y)=>{const S=h0(h[0],h[1])+.12,b=h[0]+g*(i*.5),z=h[1]+m*(i*.5);g0(l,b+g*.012,z+m*.012,w,x,M+.08,.03,S-.04,S+y+.04),g0(t,b+g*.04,z+m*.04,w,x,M+.22,.075,S+y+.03,S+y+.13);for(const P of[-1,1]){g0(t,b+w*(P*(M*.5+.065))+g*.038,z+x*(P*(M*.5+.065))+m*.038,w,x,.09,.07,S-.04,S+y+.06);const T=b+w*(P*M*.25)+g*.025,R=z+x*(P*M*.25)+m*.025;g0(d,T,R,w,x,M*.47,.035,S,S+y);for(const[D,A]of[[.14,y*.44],[y*.52,y-.14]])g0(l,T+g*.018,R+m*.018,w,x,M*.34,.012,S+D,S+A),g0(d,T+g*.022,R+m*.022,w,x,M*.3,.014,S+D+.025,S+A-.025)}g0(l,b+g*.044,z+m*.044,w,x,.018,.012,S,S+y)};for(let h=0;h+1<f.length;h++){const w=f[h],x=f[h+1],g=x[0]-w[0],m=x[1]-w[1],M=Math.hypot(g,m),y=g/M,S=m/M,b=S,z=-y,P=Math.max(2,Math.round(M/4.2));for(let T=0;T<P;T++){const R=[n0(w[0],x[0],T/P),n0(w[1],x[1],T/P)],D=[n0(w[0],x[0],(T+1)/P),n0(w[1],x[1],(T+1)/P)],A=h0((R[0]+D[0])*.5,(R[1]+D[1])*.5),I=h===1&&T===P-1?2.38:h===1?2.22:2.12,E=A+I,G=Math.min(h0(R[0],R[1]),h0(D[0],D[1]));ce(t,R,D,i,G-.45,E,G-.45,E,G),ke(t,R,D,i+.08,E,E,.08),Qe(n,R,D,i,G-.45,E);const C=h0(R[0],R[1]);g0(t,R[0]+b*.09,R[1]+z*.09,y,S,.38,i+.2,C-.45,E+.1,C),g0(t,R[0]+b*.09,R[1]+z*.09,y,S,.44,i+.26,E+.1,E+.16)}if(h===f.length-2){const T=h0(x[0],x[1]),R=2.46;g0(t,x[0]+b*.08,x[1]+z*.08,y,S,.46,i+.24,T-.45,T+R,T),g0(t,x[0]+b*.08,x[1]+z*.08,y,S,.52,i+.3,T+R,T+R+.08,T);const D=[x[0]-b*4.2,x[1]-z*4.2],A=h0(D[0],D[1]);ce(t,x,D,.28,T-.45,T+2.25,A-.45,A+2.25,Math.min(T,A)),ke(t,x,D,.34,T+2.25,A+2.25,.07),Qe(n,x,D,.28,T-.45,T+2.25,A-.45,A+2.25)}h===1&&(u([n0(w[0],x[0],.72),n0(w[1],x[1],.72)],y,S,b,z,1.62,1.98),u([n0(w[0],x[0],.28),n0(w[1],x[1],.28)],y,S,b,z,1.5,1.88))}}{const v=gn(35.65,-2.92),f=[p,v,[23.2,98.8],[18.5,99.6],[11.5,102]],i=.78,u=1.38;for(let h=0;h+1<f.length;h++){const w=f[h],x=f[h+1],g=h0(w[0],w[1]),m=h0(x[0],x[1]),M=Math.min(g,m);ce(c,w,x,.34,g-.4,g+i,m-.4,m+i,M),ke(a,w,x,.4,g+i,m+i,.06);const y=Math.hypot(x[0]-w[0],x[1]-w[1]),S=g+i+.06+u,b=m+i+.06+u,z=g+i+.14,P=m+i+.14;G0(r,Tt(w[0],S,w[1]),Tt(x[0],b,x[1]),.022,.022,6),G0(r,Tt(w[0],z,w[1]),Tt(x[0],P,x[1]),.018,.018,6);const T=Math.max(1,Math.round(y/2.2));for(let D=0;D<=T;D++){const A=D/T,I=n0(w[0],x[0],A),E=n0(w[1],x[1],A),G=n0(g+i+.04,m+i+.04,A),C=n0(S+.04,b+.04,A);g0(r,I,E,1,0,.055,.055,G,C)}const R=Math.max(2,Math.floor(y/.15));for(let D=1;D<R;D++){const A=D/R,I=n0(w[0],x[0],A),E=n0(w[1],x[1],A),G=n0(z,P,A),C=n0(S,b,A);G0(r,Tt(I,G,E),Tt(I,C,E),.01,.01,4)}}}}function Mh(e,o,t){const n=o(e.plaster),s=o(e.base.roof),a=o(e.base.terracotta),c=o(e.concrete),r=o(e.greyBin),l=o(e.base.glass),d=o(e.base.timberDark),p=o(e.base.timber),v=o(e.azulejo),f=o(e.base.ironBlack),i=o(e.base.ironGreen),u=o(e.base.steel),h=o(e.base.lawn),w=nr.buildings;for(const x of w){if(!x.floors||x.floors<=0||!x.ring||x.ring.length<3||rh.has(x.id)||ih.has(x.id))continue;const g=Yo(x.ring);if(g.length<3||Math.abs(po(g))<1)continue;const[m,M,y,S]=lr(g),[b,z]=Ds(g),P=b>=-118&&y>=-118,T=b>=-136&&z<=-25;if(!P&&!T||m>44||S<-85||M>106)continue;const R=dn(g),D=h0(b,z),A=x.floors>=5,I=x.id==="6364501UF1366S_part5",E=x.id==="6365201UF1366N_part2",G=x.id==="6265501UF1366N_part4",C=x.id==="6265501UF1366N_part5",q=A?$e(x.floors,5,11)*3.05:G?3.45:x.floors===1?3.25:6.15,_=D+q,L=I||G||C,W=G||C||I||E||A,B=W?t:n;if(wo(B,A?c:L?B:s,g,R-.45,_,x.holes??[],R),W&&Ts(n,g,R-.45,_,.14),A){const U=nn(g,!0);for(let N=0;N<U.length;N++){const V=U[N],$=U[(N+1)%U.length];ce(t,V,$,.34,_-.05,_+.7),ke(t,V,$,.4,_+.7,_+.7,.07);const X=$[0]-V[0],s0=$[1]-V[1],e0=Math.hypot(X,s0);if(e0<4.5)continue;const f0=X/e0,y0=s0/e0,R0=s0/e0,L0=-X/e0,st=Math.min(x.floors,10),v0=1.25,Z0=Math.max(2,Math.floor((e0-1.2)/3.8)),it=(e0-1.2)/Z0;for(let E0=1;E0<st;E0++){const x0=D+E0*3.05;g0(t,(V[0]+$[0])*.5+R0*(v0*.5),(V[1]+$[1])*.5+L0*(v0*.5),f0,y0,e0-.5,v0,x0-.2,x0+.04),g0(c,(V[0]+$[0])*.5+R0*(v0*.5),(V[1]+$[1])*.5+L0*(v0*.5),f0,y0,e0-.65,v0-.08,x0-.23,x0-.195);const lt=V[0]+f0*.45+R0*(v0-.06),X0=V[1]+y0*.45+L0*(v0-.06),C0=$[0]-f0*.45+R0*(v0-.06),J0=$[1]-y0*.45+L0*(v0-.06);G0(u,Tt(lt,x0+1.04,X0),Tt(C0,x0+1.04,J0),.022,.022,5),G0(u,Tt(lt,x0+.12,X0),Tt(C0,x0+.12,J0),.015,.015,5);const K0=Math.max(4,Math.floor((e0-.9)/.55));for(let F0=0;F0<=K0;F0++){const H=F0/K0,O=n0(lt,C0,H),Q=n0(X0,J0,H);G0(u,Tt(O,x0+.04,Q),Tt(O,x0+1.04,Q),.011,.011,4)}for(let F0=0;F0<=Z0;F0++){const H=.6+F0*it;if(g0(t,V[0]+f0*H+R0*(v0*.48),V[1]+y0*H+L0*(v0*.48),f0,y0,.18,v0*.92,x0+.04,x0+2.86),F0<Z0){const O=.6+(F0+.5)*it,Q=V[0]+f0*O,p0=V[1]+y0*O,J=it*.72;g0(c,Q+R0*.016,p0+L0*.016,f0,y0,it-.2,.032,x0+.04,x0+2.8),g0(f,Q+R0*.03,p0+L0*.03,f0,y0,J,.036,x0+.06,x0+2.26),g0(l,Q+R0*.052,p0+L0*.052,f0,y0,J-.08,.024,x0+.1,x0+2.22),g0(d,Q+R0*.066,p0+L0*.066,f0,y0,J+.04,.045,x0+2.2,x0+2.27);for(const d0 of[-.5,0,.5])g0(d,Q+f0*(d0*J)+R0*.066,p0+y0*(d0*J)+L0*.066,f0,y0,.05,.045,x0+.08,x0+2.22)}}}}}else{const U=nn(g,!0);if(L)for(let N=0;N<U.length;N++){const V=U[N],$=U[(N+1)%U.length];ce(t,V,$,.28,_-.05,_+.34),ke(t,V,$,.34,_+.34,_+.34,.07)}else fh(s,a,g,_,x.holes??[]);for(let N=0;N<U.length;N++){if(I&&(N===4||N===8||N===19)||E&&(N===0||N===6)||G||C)continue;const V=U[N],$=U[(N+1)%U.length],X=$[0]-V[0],s0=$[1]-V[1],e0=Math.hypot(X,s0);if(e0<3.6)continue;const f0=(V[0]+$[0])*.5,y0=(V[1]+$[1])*.5;if(f0<-122||f0>34||y0<-75||y0>92)continue;const R0=X/e0,L0=s0/e0,st=s0/e0,v0=-X/e0,Z0=h0(f0,y0),it=Math.min(3,Math.max(1,Math.floor((e0-1.2)/3.4)));for(let E0=0;E0<it;E0++){const x0=(E0+.5)/it,lt=n0(V[0],$[0],x0),X0=n0(V[1],$[1],x0),C0=h0(lt,X0);ei(e,o,lt,X0,R0,L0,st,v0,C0+1.05,1.05,1.2,!0),x.floors>=2&&ei(e,o,lt,X0,R0,L0,st,v0,C0+3.95,1.05,1.2,!0)}e0>5&&N===0&&Is(e.base.timberDark,e.base.ceramicWhite,o,V[0]+R0*.75,V[1]+L0*.75,R0,L0,st,v0,Z0+1.55,.24,.18,.025)}if(G){const N=U[0],V=U[1],$=V[0]-N[0],X=V[1]-N[1],s0=Math.hypot($,X)||1,e0=$/s0,f0=X/s0,y0=X/s0,R0=-$/s0;{const L0=n0(N[0],V[0],.84),st=n0(N[1],V[1],.84),v0=h0(L0,st),Z0=1.02,it=2.08;g0(f,L0+y0*.02,st+R0*.02,e0,f0,Z0+.08,.04,v0-.05,v0+it+.04),g0(p,L0+y0*.036,st+R0*.036,e0,f0,Z0,.04,v0,v0+it);for(const E0 of[-.46,0,.46])g0(d,L0+e0*(E0*Z0)+y0*.056,st+f0*(E0*Z0)+R0*.056,e0,f0,.045,.018,v0+.02,v0+it-.02);g0(u,L0-e0*.36+y0*.068,st-f0*.36+R0*.068,e0,f0,.03,.035,v0+.98,v0+1.12),Is(e.base.ironBlack,e.base.ceramicWhite,o,L0-e0*.72,st-f0*.72,e0,f0,y0,R0,v0+1.56,.22,.16,.02),g0(f,L0-e0*.72+y0*.08,st-f0*.72+R0*.08,e0,f0,.14,.14,v0+1.78,v0+2.04)}{const L0=n0(N[0],V[0],.48),st=n0(N[1],V[1],.48);Hs(e,o,L0,st,e0,f0,y0,R0,h0(L0,st)+1.02,1.56,1.16,.16);const v0=n0(N[0],V[0],.16),Z0=n0(N[1],V[1],.16);Hs(e,o,v0,Z0,e0,f0,y0,R0,h0(v0,Z0)+1.04,.9,1.08,.24)}{const L0=n0(N[0],V[0],.52)-y0*1.4,st=n0(N[1],V[1],.52)-R0*1.4,v0=2.45;g0(t,L0,st,e0,f0,3.6,3.2,_-.1,_+v0,D),g0(n,L0,st,e0,f0,3.3,2.9,_-.1,_+v0-.08,D),g0(t,L0,st,e0,f0,3.74,3.34,_+v0,_+v0+.07,D),Hs(e,o,L0+y0*1.6,st+R0*1.6,e0,f0,y0,R0,_+.72,.78,1.02,.32)}if(U.length>=8){const L0=U[7],st=U[0],v0=st[0]-L0[0],Z0=st[1]-L0[1],it=Math.hypot(v0,Z0)||1,E0=v0/it,x0=Z0/it,lt=Z0/it,X0=-v0/it,C0=(L0[0]+st[0])*.5,J0=(L0[1]+st[1])*.5;Hs(e,o,C0,J0,E0,x0,lt,X0,h0(C0,J0)+1.05,1.15,1.12,.22)}}if(C)for(let N=0;N<U.length;N++){const V=U[N],$=U[(N+1)%U.length],X=$[0]-V[0],s0=$[1]-V[1],e0=Math.hypot(X,s0);if(e0<3)continue;const f0=X/e0,y0=s0/e0,R0=s0/e0,L0=-X/e0;if(R0<.25&&L0>-.25)continue;const st=(V[0]+$[0])*.5,v0=(V[1]+$[1])*.5,Z0=h0(st,v0);Hs(e,o,st,v0,f0,y0,R0,L0,Z0+3.85,1.05,1.18,.24)}if(E){const N=Ps.southGableWall,[V,$]=N.wallStart,[X,s0]=N.wallEnd,e0=X-V,f0=s0-$,y0=Math.hypot(e0,f0)||1,R0=e0/y0,L0=f0/y0,st=f0/y0,v0=-e0/y0,Z0=-st,it=-v0,E0=o(e.base.painted),x0=N.window,lt=n0(V,X,x0.t),X0=n0($,s0,x0.t),C0=h0(lt,X0),J0=x0.width*.5,K0=C0+x0.sillHeight,F0=C0+x0.springHeight,H=x0.archTopHeight-x0.springHeight,O=10;for(let J=0;J<O;J++){const d0=-J0+x0.width*J/O,w0=-J0+x0.width*(J+1)/O,M0=(d0+w0)*.5,b0=w0-d0+.004,S0=M0/J0,D0=F0+H*Math.sqrt(Math.max(0,1-S0*S0));g0(l,lt+R0*M0+st*.015,X0+L0*M0+v0*.015,R0,L0,b0,.03,K0+.01,D0);const Q0=J0+.07,O0=M0/Q0,ot=F0+(H+.08)*Math.sqrt(Math.max(0,1-O0*O0));g0(t,lt+R0*M0+st*.025,X0+L0*M0+v0*.025,R0,L0,b0+.012,.05,D0,ot)}g0(t,lt+st*.045,X0+v0*.045,R0,L0,x0.width+.14,.09,K0-.05,K0+.01);const Q=x0.grilleDepth,p0=F0+.04;for(let J=0;J<x0.verticalBars;J++){const d0=n0(-J0,J0,J/(x0.verticalBars-1)),w0=lt+R0*d0+st*Q,M0=X0+L0*d0+v0*Q;G0(f,Tt(w0,K0+.01,M0),Tt(w0,p0,M0),.01,.01,6)}for(let J=0;J<x0.horizontalBars;J++){const d0=n0(K0+.06,p0-.06,J/(x0.horizontalBars-1));G0(f,Tt(lt-R0*(J0+.015)+st*Q,d0,X0-L0*(J0+.015)+v0*Q),Tt(lt+R0*(J0+.015)+st*Q,d0,X0+L0*(J0+.015)+v0*Q),.011,.011,6)}for(const J of[-1,1])for(const d0 of[K0+.12,p0-.1]){const w0=lt+R0*(J*J0),M0=X0+L0*(J*J0);G0(f,Tt(w0,d0,M0),Tt(w0+st*Q,d0,M0+v0*Q),.009,.009,5)}{const J=n0(V,X,.91),d0=n0($,s0,.91),w0=h0(J,d0),M0=w0+.44,b0=w0+1.04;g0(E0,J+st*.011,d0+v0*.011,R0,L0,.44,.022,M0-.01,b0+.01),g0(f,J+st*.014,d0+v0*.014,R0,L0,.38,.024,M0+.025,b0-.025),g0(E0,J+st*.018,d0+v0*.018,R0,L0,.35,.028,M0+.038,b0-.038),g0(u,J-R0*.12+st*.033,d0-L0*.12+v0*.033,R0,L0,.03,.01,(M0+b0)*.5-.028,(M0+b0)*.5+.028)}{const J=N.downpipe,d0=n0(V,X,J.t)+st*J.offsetFromWall,w0=n0($,s0,J.t)+v0*J.offsetFromWall,M0=h0(d0,w0);G0(E0,Tt(d0,M0+J.bottomHeight,w0),Tt(d0,M0+J.topHeight,w0),J.radius,J.radius,10),G0(E0,Tt(d0,M0+J.topHeight-.1,w0),Tt(d0,M0+J.topHeight+.02,w0),J.radius*1.15,J.radius*1.55,10);for(const b0 of[.14,.52,.88]){const S0=M0+n0(J.bottomHeight,J.topHeight,b0);G0(E0,Tt(d0,S0-.015,w0),Tt(d0,S0+.015,w0),J.radius*1.18,J.radius*1.18,10)}}for(let d0=0;d0<6;d0++){const w0=[n0(V,X,d0/6)+st*.015,n0($,s0,d0/6)+v0*.015],M0=[n0(V,X,(d0+1)/6)+st*.015,n0($,s0,(d0+1)/6)+v0*.015],b0=h0(w0[0],w0[1]),S0=h0(M0[0],M0[1]);ce(r,w0,M0,.03,b0-.06,b0+.14,S0-.06,S0+.14,Math.min(b0,S0))}{const J=[V+Z0*.14,$+it*.14],d0=[X+Z0*.14,s0+it*.14];ke(t,J,d0,.34,_+.06,_+.06,.14);const w0=Math.floor((y0-.6)/.22);for(let M0=0;M0<=w0;M0++){const b0=.04+.92*(M0/Math.max(1,w0)),S0=n0(V,X,b0),D0=n0($,s0,b0);G0(a,Tt(S0+Z0*.24,_+.14,D0+it*.24),Tt(S0+Z0*.95,_+.34,D0+it*.95),.085,.08,6)}}{const J=n0(V,X,.56)+Z0*1.15,d0=n0($,s0,.56)+it*1.15,w0=_-.05,M0=_+1.08;g0(t,J,d0,R0,L0,1.18,.64,w0,M0,D),g0(n,J,d0,R0,L0,.9,.36,w0,M0-.08,D),g0(t,J,d0,R0,L0,1.24,.7,M0-.08,M0+.04,D);const b0=M0+.04,S0=b0+.36,D0=.44,Q0=.52;g0(f,J,d0,R0,L0,D0*.62,Q0*.78,b0,b0+.22);const O0=6;for(let ot=0;ot<O0;ot++){const mt=ot/O0,j0=(ot+1)/O0,ct=(mt+j0)*.5,bt=D0*(1-ct*.85),qt=n0(b0,S0,mt),Gt=n0(b0,S0,j0)+.015;for(const Vt of[-1,1]){const Y0=Vt*(bt*.5);g0(a,J+R0*Y0,d0+L0*Y0,R0,L0,.075,Q0,qt,Gt)}}G0(a,Tt(J-Z0*(Q0*.52),S0+.02,d0-it*(Q0*.52)),Tt(J+Z0*(Q0*.52),S0+.02,d0+it*(Q0*.52)),.055,.055,6)}{const J=re(136.15,-1.9),d0=re(139.55,-1.9),w0=re(136.15,-4.1),M0=re(139.55,-4.1),b0=.44,S0=h0(J[0],J[1]),D0=h0(d0[0],d0[1]),Q0=h0(w0[0],w0[1]);ce(t,J,d0,.28,S0-.35,S0+b0,D0-.35,D0+b0,Math.min(S0,D0)),ke(t,J,d0,.34,S0+b0,D0+b0,.055),Qe(n,J,d0,.28,S0-.35,S0+b0,D0-.35,D0+b0),ce(t,J,w0,.28,S0-.35,S0+b0,Q0-.35,Q0+b0,Math.min(S0,Q0)),ke(t,J,w0,.34,S0+b0,Q0+b0,.055),Qe(n,J,w0,.28,S0-.35,S0+b0,Q0-.35,Q0+b0);const O0=Math.min(S0,D0,Q0)+b0-.04;wo(h,h,[J,d0,M0,w0],O0-.35,O0);const[ot,mt]=Ps.junctionLantern.at,j0=h0(ot,mt);g0(t,ot,mt,R0,L0,.54,.54,j0-.3,j0+b0+.02,j0),g0(i,ot,mt,R0,L0,.28,.28,j0+b0+.01,j0+b0+.06);for(const ct of[-.1,.1])for(const bt of[-.1,.1]){const qt=ot+R0*ct-L0*bt,Gt=mt+L0*ct+R0*bt;G0(u,Tt(qt,j0+b0+.05,Gt),Tt(qt,j0+b0+.085,Gt),.013,.013,6)}}}}}{const x=[-62.95,53.61],g=[-49.77,45.71],m=g[0]-x[0],M=g[1]-x[1],y=Math.hypot(m,M),S=m/y,b=M/y,z=b,P=-S,T=n0(x[0],g[0],.72),R=n0(x[1],g[1],.72),D=h0(T,R),A=2.6,I=.55,E=D+2.05,G=.98;for(const v0 of[-1,1]){const Z0=T+S*(v0*(G+.24))+z*(I*.5),it=R+b*(v0*(G+.24))+P*(I*.5);g0(t,Z0,it,S,b,.48,I,D-.3,D+3.2,D)}const C=10;for(let v0=0;v0<C;v0++){const Z0=n0(-G,G,v0/C),it=n0(-G,G,(v0+1)/C),E0=(Z0+it)*.5,x0=E+Math.sqrt(Math.max(0,G*G-E0*E0));g0(t,T+S*E0+z*(I*.5),R+b*E0+P*(I*.5),S,b,it-Z0+.02,I,x0,D+3.2,D)}g0(t,T+z*(I*.52),R+P*(I*.52),S,b,A+.14,I+.1,D+3.18,D+3.3,D),g0(l,T+z*.06,R+P*.06,S,b,1.72,.05,D+.04,D+2.38),g0(d,T+z*.09,R+P*.09,S,b,.07,.06,D+.04,D+2.38),g0(d,T+z*.09,R+P*.09,S,b,1.8,.06,D+2.36,D+2.44);for(const v0 of[-1,1])g0(d,T+S*(v0*.88)+z*.09,R+b*(v0*.88)+P*.09,S,b,.07,.06,D+.04,D+2.38);Cn(e,o,"comunidad",T+z*I,R+P*I,z,P,D+2.94,2.3,.56,.026,e.base.timberDark,.02);const q=n0(x[0],g[0],.48),_=n0(x[1],g[1],.48),L=h0(q,_);Cn(e,o,"oficinas-board",q,_,z,P,L+2.15,1.35,.92,.032,e.base.timberDark,.035);for(const[v0,Z0,it,E0]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const x0=n0(x[0],g[0],v0),lt=n0(x[1],g[1],v0),X0=h0(x0,lt);g0(l,x0+z*.03,lt+P*.03,S,b,Z0-.14,.04,X0+it+.06,X0+E0-.06),g0(d,x0+z*.05,lt+P*.05,S,b,Z0,.06,X0+E0-.08,X0+E0),g0(d,x0+z*.05,lt+P*.05,S,b,Z0,.06,X0+it,X0+it+.08);for(const C0 of[-1,1])g0(d,x0+S*(C0*(Z0*.5-.04))+z*.05,lt+b*(C0*(Z0*.5-.04))+P*.05,S,b,.08,.06,X0+it,X0+E0);g0(t,x0+z*.16,lt+P*.16,S,b,Z0+.36,.26,X0+E0+.04,X0+E0+.16,X0)}const W=[-49.37,46.04],B=[-45.29,43.53],U=B[0]-W[0],N=B[1]-W[1],V=Math.hypot(U,N),$=U/V,X=N/V,s0=X,e0=-$,f0=n0(W[0],B[0],.5),y0=n0(W[1],B[1],.5),R0=h0(f0,y0);g0(l,f0+s0*.04,y0+e0*.04,$,X,1.45,.05,R0+.05,R0+2.25),g0(d,f0+s0*.06,y0+e0*.06,$,X,1.55,.06,R0+2.22,R0+2.3),g0(d,f0+s0*.06,y0+e0*.06,$,X,.07,.06,R0+.05,R0+2.25),Cn(e,o,"comunidad",f0,y0,s0,e0,R0+2.86,2.45,.56,.03,e.base.timberDark,.02);const L0=-47.6,st=35.8;uh(e,o,L0,st,-.45,-.89,h0(L0,st)+.04)}{const x=Tn.frame.origin,g=Tn.frame.toward,m=Ht(x,[g[0]-x[0],g[1]-x[1]]),M=(A,I)=>o0(m,A,-I),y=m.ax,S=m.az,b=.62,z=1.05,P=Tn.wall.thickness,T=Tn.wall.pierWidth,R=(A,I)=>{const[E,G]=M(A,I),C=h0(E,G);g0(n,E,G,y,S,T,T,C-.28,C+z,C),g0(n,E,G,y,S,T+.06,T+.06,C+z,C+z+.05)},D=(A,I,E,G,C,q)=>{const _=M(A,I),L=M(E,G);if(Math.hypot(L[0]-_[0],L[1]-_[1])<.15)return;const W=h0(_[0],_[1]),B=h0(L[0],L[1]);ce(n,_,L,q,W-.28,W+C,B-.28,B+C,Math.min(W,B)),ke(n,_,L,q+.05,W+C,B+C,.05)};for(const A of Tn.patios){const I=A.kind==="verge",E=I?Tn.wall.vergeHeight:b,G=I?Tn.wall.vergeThickness:P,C="gate"in A&&Array.isArray(A.gate)?A.gate:null;if(C){const[q,_]=C;q-A.s0>.35&&D(A.s0,A.oFront,q-T*.4,A.oFront,E,G),A.s1-_>.35&&D(_+T*.4,A.oFront,A.s1,A.oFront,E,G),R(q,A.oFront),R(_,A.oFront);const L=M(q+T*.45,A.oFront),W=M(_-T*.45,A.oFront),B=Math.min(h0(L[0],L[1]),h0(W[0],W[1]));if(Math.hypot(W[0]-L[0],W[1]-L[1])>.3){ce(d,L,W,.045,B+.22,B+.29),ce(d,L,W,.045,B+.78,B+.85);const N=7;for(let V=0;V<N;V++){const $=(V+.5)/N,X=n0(L[0],W[0],$),s0=n0(L[1],W[1],$);g0(p,X,s0,y,S,.065,.032,B+.06,B+.96)}}}else D(A.s0,A.oFront,A.s1,A.oFront,E,G);if(I||(R(A.s0,A.oFront),R(A.s1,A.oFront)),A.northWall&&D(A.s0,A.oFront,A.s0,A.oBack,b+.25,P),A.southWall&&D(A.s1,A.oFront,A.s1,A.oBack,b+.25,P),A.bench&&C){const q=C[0]>(A.s0+A.s1)*.5?A.s0+1.35:A.s1-1.35,[_,L]=M(q,A.oFront-.55),W=h0(_,L);g0(n,_,L,y,S,1.15,.42,W-.22,W+.46,W),g0(v,_,L,y,S,1.18,.44,W+.46,W+.5)}}}}function Sh(e,o){const t=o(lh());mh(e,o,t),vh(e,o,t),gh(e,o,t),wh(e,o,t),xh(e,o,t),bh(e,o,t),yh(e,o,t),Mh(e,o,t)}const M2=()=>At({key:"e1-clay",surface:ji+`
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
}`});function Bn(e,o,t,n,s){(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2])>=0?e.quad(o,t,n,s):e.quad(o,s,n,t)}function Fa(e,o,t,n,s,a,c,r,l){(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2])>=0?e.quadUV(o,t,n,s,a,c,r,l):e.quadUV(o,s,n,t,a,l,r,c)}function zs(e,o,t,n,s,a,c,r,l,d){const p=h1(o,t,s);p[0]*d[0]+p[1]*d[1]+p[2]*d[2]>=0?e.quadUV(o,t,n,s,a,c,r,l):e.quadUV(o,s,n,t,a,l,r,c)}function Ee(e,o,t,n){const[s,a,c,r]=o,d=(a[2]-s[2])*(r[0]-s[0])-(a[0]-s[0])*(r[2]-s[2])>=0?[s,a,c,r]:[s,r,c,a],p=Math.min(d[0][1],d[1][1],d[2][1],d[3][1]),v=n!==void 0?Math.min(n,p-.02):void 0;uo(e,d,Math.max(.02,t),v)}function Zc(e,o,t,n,s,a,c){const r=(t[2]-o[2])*(n[0]-o[0])-(t[0]-o[0])*(n[2]-o[2]);if(Math.abs(r)<1e-8)return;const[l,d,p,v,f,i]=r>0?[o,t,n,s,a,c]:[o,n,t,s,c,a],u=h1(l,d,p),h=e.vertex(l,u,v[0],v[1]),w=e.vertex(d,u,f[0],f[1]),x=e.vertex(p,u,i[0],i[1]);e.tri(h,w,x)}function da(e,o,t,n){if(e.length<3)return[];const s=[],a=c=>n?c[o]>=t-1e-9:c[o]<=t+1e-9;for(let c=0;c<e.length;c++){const r=e[c],l=e[(c+e.length-1)%e.length],d=a(r),p=a(l);if(d!==p){const v=r[o]-l[o],f=Math.abs(v)>1e-12?(t-l[o])/v:0,i=o===0?1:0,u=[0,0];u[o]=t,u[i]=l[i]+f*(r[i]-l[i]),s.push(u)}d&&s.push(r)}return s}function to(e,o,t,n,s=[],a=(c,r)=>[c,r]){const c=h=>h.length>1&&h[0][0]===h[h.length-1][0]&&h[0][1]===h[h.length-1][1]?h.slice(0,-1):[...h],r=c(o);if(r.length<3)return;const l=s.map(c).filter(h=>h.length>=3),d=[...r,...l.flat()],p=p1.triangulateShape(r.map(([h,w])=>new Ce(h,w)),l.map(h=>h.map(([w,x])=>new Ce(w,x)))),[v,f]=lr(r),i=Math.floor(v/t)*t,u=Math.floor(f/t)*t;for(const[h,w,x]of p){const g=[d[h],d[w],d[x]],m=Math.min(g[0][0],g[1][0],g[2][0]),M=Math.max(g[0][0],g[1][0],g[2][0]),y=Math.min(g[0][1],g[1][1],g[2][1]),S=Math.max(g[0][1],g[1][1],g[2][1]),b=Math.floor((m-i)/t),z=Math.floor((M-i)/t),P=Math.floor((y-u)/t),T=Math.floor((S-u)/t);for(let R=b;R<=z;R++){const D=i+R*t,A=D+t;let I=da(g,0,D,!0);if(I=da(I,0,A,!1),!(I.length<3))for(let E=P;E<=T;E++){const G=u+E*t,C=G+t;let q=da(I,1,G,!0);if(q=da(q,1,C,!1),q.length<3)continue;const _=[q[0][0],n(q[0][0],q[0][1]),q[0][1]],L=a(q[0][0],q[0][1]);for(let W=1;W+1<q.length;W++){const B=q[W],U=q[W+1],N=[B[0],n(B[0],B[1]),B[1]],V=[U[0],n(U[0],U[1]),U[1]];Zc(e,_,N,V,L,a(B[0],B[1]),a(U[0],U[1]))}}}}}function eo(e,o,t,n,s,a,c,r,l,d){const p=Math.max(1,Math.ceil(Math.abs(n-t)/c)),v=Math.max(1,Math.ceil(Math.abs(a-s)/r));for(let f=0;f<p;f++){const i=n0(t,n,f/p),u=n0(t,n,(f+1)/p);for(let h=0;h<v;h++){const w=n0(s,a,h/v),x=n0(s,a,(h+1)/v),[g,m]=o0(o,i,w),[M,y]=o0(o,i,x),[S,b]=o0(o,u,x),[z,P]=o0(o,u,w),T=[g,l(g,m),m],R=[M,l(M,y),y],D=[S,l(S,b),b],A=[z,l(z,P),P],I=d?d(i,w,g,m):[i,w],E=d?d(i,x,M,y):[i,x],G=d?d(u,x,S,b):[u,x],C=d?d(u,w,z,P):[u,w];Fa(e,T,R,D,A,I,E,G,C)}}}function Y1(e,o,t=!1){const n=[],s=t?e.length:e.length-1;let a=0;for(let c=0;c<s;c++){const r=e[c],l=e[(c+1)%e.length],d=Math.hypot(l[0]-r[0],l[1]-r[1]);if(d<1e-5)continue;const p=Math.max(1,Math.ceil(d/o));for(let v=0;v<p;v++){const f=v/p;n.push({p:[n0(r[0],l[0],f),n0(r[1],l[1],f)],s:a+d*f})}a+=d}return!t&&e.length>0&&n.push({p:e[e.length-1],s:a}),n}function oc(e,o){const t=e.length,n=[];for(let s=0;s<t;s++){const a=e[o?(s-1+t)%t:Math.max(0,s-1)],c=e[s],r=e[o?(s+1)%t:Math.min(t-1,s+1)];let l=c[0]-a[0],d=c[1]-a[1];const p=Math.hypot(l,d);p>1e-6&&(l/=p,d/=p);let v=r[0]-c[0],f=r[1]-c[1];const i=Math.hypot(v,f);i>1e-6&&(v/=i,f/=i);let u=p>1e-6&&i>1e-6?l+v:i>1e-6?v:l,h=p>1e-6&&i>1e-6?d+f:i>1e-6?f:d;const w=Math.hypot(u,h)||1;u/=w,h/=w;const x=-h,g=u;let m=1;if(p>1e-6&&i>1e-6){const M=-d,y=l,S=x*M+g*y;m=S>.35?$e(1/S,1,1.4):1.4}n.push({nx:x,nz:g,scale:m})}return n}function si(e,o,t,n,s,a,c,r=0,l){const d=Y1(o,s,!1);if(d.length<2)return;const p=oc(d.map(i=>i.p),!1),v=[];for(let i=0;i<=a;i++)v.push(n0(-t,n,i/a));const f=d.map((i,u)=>{const h=p[u];return v.map(w=>{const x=i.p[0]+h.nx*w*h.scale,g=i.p[1]+h.nz*w*h.scale;return[x,c(x,g),g]})});for(let i=0;i+1<f.length;i++){const u=d[i].s,h=d[i+1].s;for(let w=0;w<a;w++){const x=v[w],g=v[w+1];Fa(e,f[i][w],f[i][w+1],f[i+1][w+1],f[i+1][w],[u,x],[u,g],[h,g],[h,x])}if(r>0){const w=l??e,x=f[i][0],g=f[i+1][0],m=p[i],M=[-m.nx,0,-m.nz];zs(w,[x[0],x[1]-r,x[2]],[g[0],g[1]-r,g[2]],g,x,[u,0],[h,0],[h,r],[u,r],M);const y=f[i][a],S=f[i+1][a],b=[m.nx,0,m.nz];zs(w,[y[0],y[1]-r,y[2]],[S[0],S[1]-r,S[2]],S,y,[u,0],[h,0],[h,r],[u,r],b)}}}function S2(e,o){const t=o.length;if(t<3)return;const n=o.map(({left:s,right:a,base:c,top:r})=>{const l=Math.max(r,c+.04);return[[s[0],c,s[1]],[s[0],l,s[1]],[a[0],l,a[1]],[a[0],c,a[1]]]});for(let s=0;s<t;s++){const a=n[s],c=n[(s+1)%t];for(let r=0;r<4;r++){const l=(r+1)%4;e.quad(a[r],a[l],c[l],c[r])}}}function Vo(e,o,t,n,s,a,c,r=.85){const l=Y1(o,r,c);if(l.length<(c?3:2))return;const d=l.map(i=>i.p),p=oc(d,c),v=t*.5,f=d.map((i,u)=>{const h=p[u],w=h.nx*v*h.scale,x=h.nz*v*h.scale,g=[i[0]-w,i[1]-x],m=[i[0]+w,i[1]+x],M=a(g[0],g[1]),y=a(m[0],m[1]),S=Math.min(M,y)-s,b=Math.max(Math.max(M,y)+n,S+.04);return{left:g,right:m,base:S,top:b}});c?S2(e,f):Rs(e,f)}function ai(e,o,t,n,s,a){for(let c=0;c<a;c++){const r=c/a*Math.PI*2,l=(c+1)/a*Math.PI*2,d=Math.cos(r),p=Math.sin(r),v=Math.cos(l),f=Math.sin(l);for(let i=0;i+1<s.length;i++){const[u,h]=s[i],[w,x]=s[i+1];if(Math.hypot(w-u,x-h)<1e-5)continue;const g=[o+u*d,t+h,n+u*p],m=[o+w*d,t+x,n+w*p],M=[o+w*v,t+x,n+w*f],y=[o+u*v,t+h,n+u*f];if(u<1e-5&&w>1e-5){const S=h1(g,M,m),b=e.vertex(g,S,0,h),z=e.vertex(M,S,l*w,x),P=e.vertex(m,S,r*w,x);e.tri(b,z,P)}else if(w<1e-5&&u>1e-5){const S=h1(g,m,y),b=e.vertex(g,S,r*u,h),z=e.vertex(m,S,0,x),P=e.vertex(y,S,l*u,h);e.tri(b,z,P)}else e.quadUV(g,m,M,y,[r*u,h],[r*w,x],[l*w,x],[l*u,h])}}}function ci(e,o,t,n,s,a){const c=[0,1,0],r=e.vertex([o,t,n],c,o,n),l=e.vertexCount;for(let d=0;d<a;d++){const p=d/a*Math.PI*2,v=o+Math.cos(p)*s,f=n+Math.sin(p)*s;e.vertex([v,t,f],c,v,f)}for(let d=0;d<a;d++){const p=(d+1)%a;e.tri(r,l+p,l+d)}}function co(e){const o=Ri.surfaces.find(t=>t.id===e);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+e);return o.outline}function Mc(e,o){const t=po(e)<0,n=oc(e,!0),s=t?-1:1;return e.map((a,c)=>[a[0]+n[c].nx*o*s*n[c].scale,a[1]+n[c].nz*o*s*n[c].scale])}function sn(e,o,t,n,s){const a=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(a.length<3)return;const c=po(a)<0,r=Y1(a,t,!0),l=r.length;for(let d=0;d<l;d++){const p=r[d].p,v=r[(d+1)%l].p,f=v[0]-p[0],i=v[1]-p[1],u=Math.hypot(f,i);if(u<1e-5)continue;const h=c?1:-1,w=[-i/u*h,0,f/u*h],x=n(p[0],p[1]),g=n(v[0],v[1]),m=r[d].s,M=d+1<l?r[d+1].s:m+u;zs(e,[p[0],x-s,p[1]],[v[0],g-s,v[1]],[v[0],g,v[1]],[p[0],x,p[1]],[m,0],[M,0],[M,s],[m,s],w)}}function zh(e,o,t){if(Se(e,o,t))return 0;let n=1/0;const s=t.length;for(let a=0;a<s;a++){const c=t[a],r=t[(a+1)%s];n=Math.min(n,ss(e,o,c[0],c[1],r[0],r[1]))}return n}function kh(e){const[o,t]=qn(e,0),n=as.cx,s=as.cz;for(let a=0;a+1<es.length;a++){const[c,r]=es[a],[l,d]=es[a+1],p=l-c,v=d-r,f=n*v-s*p;if(Math.abs(f)<1e-9)continue;const i=((c-o)*v-(r-t)*p)/f,u=((c-o)*s-(r-t)*n)/f;if(u>=-1e-4&&u<=1+1e-4)return i}return 8}function Ph(e,o,t){const n=M2(),s=H1.every(([a,c])=>Number.isFinite(a)&&Number.isFinite(c))?H1:En.centreRowPalms.items.map(a=>a.at);{const a=o(n),c=o(e.base.junctionStone),r=o(e.base.ironBlack),l=o(e.concrete),d=o(e.base.lawn),p=m=>m<=134.58?-.95:m<=135.8?n0(-.95,-2.18,kn(134.58,135.8,m)):m<=140.1?-2.18:n0(-2.18,-2.02,kn(140.1,140.5,m)),v=m=>m<=134?.95:m<=135.8?n0(.95,2.02,kn(134,135.8,m)):m<=140.1?2.02:n0(2.02,1.9,kn(140.1,140.5,m)),f=m=>n0(0,.006,kn(123,124.2,m)),i=(m,M,y=0)=>{const[S,b]=re(m,M);return[S,h0(S,b)+y,b]},u=[],h=(m,M,y)=>{const S=Math.max(1,Math.ceil((M-m)/y));for(let b=0;b<S;b++)u.push(n0(m,M,b/S))};h(123,134,.5),h(134,134.58,.3),h(134.58,135.8,.3),h(135.8,140.1,.45),h(140.1,140.5,.25),u.push(140.5);for(let m=0;m+1<u.length;m++){const M=u[m],y=u[m+1],S=p(M),b=v(M),z=p(y),P=v(y),T=f(M),R=f(y),D=[S,S*.5,0,b*.5,b],A=[z,z*.5,0,P*.5,P];for(let q=0;q<4;q++)Bn(a,i(M,D[q],T),i(M,D[q+1],T),i(y,A[q+1],R),i(y,A[q],R));const I=i(M,S,T),E=i(y,z,R),G=i(M,b,T),C=i(y,P,R);a.quad([E[0],E[1]-.45,E[2]],[I[0],I[1]-.45,I[2]],I,E),a.quad([G[0],G[1]-.45,G[2]],[C[0],C[1]-.45,C[2]],C,G)}{const M=f(140.5),y=i(140.5,p(140.5),M),S=i(140.5,v(140.5),M);a.quad([S[0],S[1]-.45,S[2]],[y[0],y[1]-.45,y[2]],y,S)}const w=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const m of w)for(let M=0;M<m.segs;M++){const y=n0(m.o0,m.o1,M/m.segs),S=n0(m.o0,m.o1,(M+1)/m.segs);Ee(c,[i(m.s0,y,.011),i(m.s0,S,.011),i(m.s1,S,.011),i(m.s1,y,.011)],.04)}const x=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const m of x){const M=m.ls*.5,y=m.lo*.5;Ee(r,[i(m.s-M,m.o-y,.012),i(m.s-M,m.o+y,.012),i(m.s+M,m.o+y,.012),i(m.s+M,m.o-y,.012)],.03);const S=M-.035,b=y-.035,z=m.kind==="concrete"?l:r,P=m.kind==="concrete"?.015:.014;Ee(z,[i(m.s-S,m.o-b,P),i(m.s-S,m.o+b,P),i(m.s+S,m.o+b,P),i(m.s+S,m.o-b,P)],.025)}const g=(m,M,y,S,b,z)=>{for(let P=0;P<b;P++){const T=n0(m,M,P/b),R=n0(m,M,(P+1)/b);for(let D=0;D<z;D++){const A=n0(y,S,D/z),I=n0(y,S,(D+1)/z);Bn(d,i(T,A,.004),i(T,I,.004),i(R,I,.004),i(R,A,.004))}}};g(123,125.95,-4.85,-.95,4,4),g(125.95,134.58,-11.45,-.95,10,10)}{const a=o(n),c=o(e.base.painted),r=o(e.base.junctionStone),l=o(e.base.lawn),d=o(e.plaster);si(a,es,.95,.95,1,2,(g,m)=>h0(g,m)+.003,.45,d);for(const g of Pl.flights){if(g.id==="picasso-path-cervantes-steps")continue;const m=g.foot,M=g.toward,y=Ht(m,[M[0]-m[0],M[1]-m[1]]),S=0,b=g.risers,[z,P]=o0(y,S,0),[T,R]=o0(y,g.end,0),D=h0(z,P),A=h0(T,R),I=Math.max(.05,A-D),E=Math.min(D,A)-.25,G=-.95,C=g.across[1],q=(N,V,$)=>{const[X,s0]=o0(y,N,V);return[X,$,s0]};if(b[0]>S+.02){const N=D+.006;Ee(a,[q(S,G,N),q(S,C,N),q(b[0],C,N),q(b[0],G,N)],.032,N-.032),Ee(c,[q(S,G,N-.032),q(S,C,N-.032),q(b[0],C,N-.032),q(b[0],G,N-.032)],.1,E)}b.forEach((N,V)=>{const $=V+1<b.length?b[V+1]:g.end,[X,s0]=o0(y,$,(G+C)*.5),e0=D+I*(V+1)/b.length+.008,f0=V+1===b.length?A+.008:Math.max(e0,h0(X,s0)+.008),y0=f0-.032;Ee(c,[q(N,G,y0),q(N,C,y0),q($,C,y0),q($,G,y0)],.1,E);const R0=Math.min(N+.085,$);Ee(r,[q(N,G,f0),q(N,C,f0),q(R0,C,f0),q(R0,G,f0)],.032,y0),$>R0+.005&&Ee(a,[q(R0,G,f0),q(R0,C,f0),q($,C,f0),q($,G,f0)],.032,y0)});const _=C,L=.95,W=8,B=Math.max(.1,g.end-S),U=N=>{const V=$e((N-S)/B,0,1),[$,X]=o0(y,N,(_+L)*.5),s0=n0(D,A,V);return V<=.001||V>=.999?s0+.006:Math.max(s0,h0($,X))+.008};for(let N=0;N<W;N++){const V=n0(S,g.end,N/W),$=n0(S,g.end,(N+1)/W),X=U(V),s0=U($);Ee(a,[q(V,_,X),q(V,L,X),q($,L,s0),q($,_,s0)],.038),Ee(c,[q(V,_,X-.038),q(V,L,X-.038),q($,L,s0-.038),q($,_,s0-.038)],.1,E)}}const{offset:p,thickness:v,coping:f,below:i}=D1.wall,u=D1.lawnBelowPath;for(const[g,m]of D1.spans){const M=Math.max(2,Math.ceil((m-g)/1)),y=Array.from({length:M+1},(S,b)=>{const z=n0(g,m,b/M),P=kh(z),T=qn(z,P),R=qn(z,p),D=qn(z,p+v),A=qn(z,Math.max(p+v+.3,P-.95)),I=h0(T[0],T[1])-u,E=h0(R[0],R[1]),G=Math.min(E,I)-i,C=Math.max(I,E+.08)+f;return{outer:R,inner:D,edge:A,lawnY:I,footY:G,wallTopY:C}});Rs(d,y.map(S=>({left:S.outer,right:S.inner,base:S.footY,top:S.wallTopY})));for(let S=0;S+1<y.length;S++){const b=y[S],z=y[S+1],P=[(b.inner[0]+b.edge[0])*.5,(b.inner[1]+b.edge[1])*.5],T=[(z.inner[0]+z.edge[0])*.5,(z.inner[1]+z.edge[1])*.5];Bn(l,[b.inner[0],b.lawnY,b.inner[1]],[P[0],b.lawnY,P[1]],[T[0],z.lawnY,T[1]],[z.inner[0],z.lawnY,z.inner[1]]),Bn(l,[P[0],b.lawnY,P[1]],[b.edge[0],b.lawnY,b.edge[1]],[z.edge[0],z.lawnY,z.edge[1]],[T[0],z.lawnY,T[1]])}for(const S of[y[0],y[y.length-1]]){const b=Y1([S.inner,S.edge],1,!1).map(P=>P.p),z=oc(b,!1);Rs(d,b.map((P,T)=>{const R=z[T].nx*.09,D=z[T].nz*.09,A=Math.min(h0(P[0],P[1]),S.lawnY)-i;return{left:[P[0]-R,P[1]-D],right:[P[0]+R,P[1]+D],base:A,top:Math.max(S.lawnY+f,A+.08)}}))}}const h=co("picasso-west-lawn-strip");to(l,h,1.5,(g,m)=>h0(g,m)+.04),Vo(d,h,.12,.06,.45,h0,!0,1);const w=co("picasso-west-brick-path"),x=o(e.base.terracotta);to(x,w,1.5,(g,m)=>h0(g,m)+.012),sn(x,w,1.5,(g,m)=>h0(g,m)+.012,.45);{const g=[w[1],w[2],w[3]],m=o(e.concrete),M=o(e.base.pot);Vo(m,g,.18,.018,.22,h0,!1,.8);const y=.09,S=.11,b=.094;for(let z=0;z+1<g.length;z++){const P=g[z],T=g[z+1],R=Math.hypot(T[0]-P[0],T[1]-P[1]);if(R<.05)continue;const D=Ht(P,[T[0]-P[0],T[1]-P[1]]),A=Math.max(1,Math.floor(R/S));for(let I=0;I<A;I++){const E=(I+.5)*(R/A)-b*.5,G=E+b,C=(q,_)=>{const[L,W]=o0(D,q,_);return[L,h0(L,W)+.03,W]};Ee(M,[C(E,-y),C(E,y),C(G,y),C(G,-y)],.06)}}}}{const a=o(e.asphalt),c=o(e.asphaltStripe),r=o(e.disabledBlue),l=o(e.concrete),d=o(e.plaster),p=o(e.base.soil),v=o(e.base.lawn),f=o(e.base.terracotta);to(a,s1,2,(R,D)=>h0(R,D)),sn(a,s1,2,(R,D)=>h0(R,D),.45),to(a,a1,2,(R,D)=>h0(R,D)-.002),sn(a,a1,2,(R,D)=>h0(R,D)-.002,.45);const i=(R,D)=>h0(R,D)+.016,u=.11;for(const[R,D]of[[2,74],[79,97.5]]){eo(c,as,R,D,2.95-u*.5,2.95+u*.5,1.2,.2,i);const A=Math.round((D-R)/2.5);for(let I=0;I<=A;I++){const E=I===A?D:R+I*2.5;eo(c,as,E-u*.5,E+u*.5,2.95-4.8,2.95,.2,1.2,i)}}const[h,w]=xo.centreRow.points,x=Math.hypot(w[0]-h[0],w[1]-h[1]),g=Ht(h,[w[0]-h[0],w[1]-h[1]]),m=s.map(([R,D])=>yt(g,R,D)[0]),M=(R,D)=>m.some(A=>Math.abs(R-A)<D),y=Math.ceil(x/1);for(let R=0;R<y;R++){const D=n0(0,x,R/y),A=n0(0,x,(R+1)/y);M((D+A)*.5,.65)||eo(c,g,D,A,-.06,.06,1,.2,i)}const S=Math.floor(x/2.5);for(let R=0;R<=S;R++){const D=Math.min(x,R*2.5);M(D,.85)||(eo(c,g,D-u*.5,D+u*.5,-4.8,0,.2,1.2,i),eo(c,g,D-u*.5,D+u*.5,0,4.8,.2,1.2,i))}const[b,z]=xo.southRow.points,P=Ht(b,[z[0]-b[0],z[1]-b[1]]),T=[0,3.2,6.4,8.9,11.4,14];eo(c,P,0,14,2.2-u*.5,2.2+u*.5,1,.2,i);for(const R of T)eo(c,P,R-u*.5,R+u*.5,-2.5,2.2,.2,1.2,i);for(const[R,D]of[[0,3.2],[3.2,6.4]]){const A=(R+D)*.5,I=-.25,E=.68;eo(r,P,A-E,A+E,I-E,I+E,E,E,i);const G=(L,W)=>h0(L,W)+.02,C=.09;eo(c,P,A-E-C,A+E+C,I-E-C,I-E,E,.1,G),eo(c,P,A-E-C,A+E+C,I+E,I+E+C,E,.1,G),eo(c,P,A-E-C,A-E,I-E,I+E,.1,E,G),eo(c,P,A+E,A+E+C,I-E,I+E,.1,E,G);const q=(L,W)=>{const[B,U]=o0(P,A-L,I+W);return[B,G(B,U),U]},_=(L,W,B,U)=>{Bn(c,q(L,B),q(W,B),q(W,U),q(L,U))};{const N=q(-.1,.34);for(let V=0;V<8;V++){const $=V/8*Math.PI*2,X=(V+1)/8*Math.PI*2,s0=q(-.1+Math.cos($)*.075,.34+Math.sin($)*.075),e0=q(-.1+Math.cos(X)*.075,.34+Math.sin(X)*.075);Zc(c,N,s0,e0,[N[0],N[2]],[s0[0],s0[2]],[e0[0],e0[2]])}}_(-.14,-.055,-.04,.23),_(-.08,.16,.07,.145),_(-.14,.21,-.06,.02),Bn(c,q(.14,-.02),q(.22,-.02),q(.34,-.34),q(.26,-.34)),_(.26,.4,-.34,-.265);{const N=115*Math.PI/180,V=348*Math.PI/180,$=12;for(let X=0;X<$;X++){const s0=n0(N,V,X/$),e0=n0(N,V,(X+1)/$),f0=Math.cos(s0),y0=Math.sin(s0),R0=Math.cos(e0),L0=Math.sin(e0);Bn(c,q(-.1+f0*.14,-.17+y0*.14),q(-.1+f0*.22,-.17+y0*.22),q(-.1+R0*.22,-.17+L0*.22),q(-.1+R0*.14,-.17+L0*.14))}}}{const E=B=>-.32*Math.sin($e((B-1.5)/7,0,1)*Math.PI),G=B=>{const[U,N]=o0(P,B,1.95),V=h0(U,N)+.008,$=2.38+E(B),X=Math.max($+.92,3.28),[s0,e0]=o0(P,B,$),[f0,y0]=o0(P,B,X),R0=Math.max(h0(s0,e0)+.28,h0(f0,y0)+.16);return{yFoot:V,yTop:R0}},C=G(2.452),q=G(3.948),_=Math.min(C.yFoot,q.yFoot)-.14,L=(B,U,N,V)=>{const[$,X]=o0(P,B,U);return[$,n0(V.yFoot,V.yTop,N),X]},W=4;for(let B=0;B<W;B++){const U=B/W,N=(B+1)/W,V=n0(1.95,3.25,U),$=n0(1.95,3.25,N);Ee(l,[L(2.452,V,U,C),L(2.452,$,N,C),L(3.948,$,N,q),L(3.948,V,U,q)],.14,_)}}{const[R,D]=He.binYard.front,A=Ht(R,[D[0]-R[0],D[1]-R[1]]);eo(c,A,5.2,7.3,-2.35,-2.25,1,.1,i),eo(c,A,7.25,7.35,-2.75,-1.9,.1,.5,i)}{const D=Ui,I=D-.24,[E,G]=qa,C=Array.from({length:36},(W,B)=>{const U=B/36*Math.PI*2,N=Math.cos(U),V=Math.sin(U),$=[E+N*D,G+V*D],X=[E+N*I,G+V*I],s0=h0($[0],$[1]),e0=h0(X[0],X[1]);return{left:$,right:X,base:Math.min(s0,e0)-.12,top:Math.max(s0,e0)+.18}});S2(d,C);const q=3,_=(W,B)=>{const U=B/36*Math.PI*2,N=E+Math.cos(U)*W,V=G+Math.sin(U)*W;return[N,h0(N,V)+.14,V]},L=[E,h0(E,G)+.14,G];for(let W=0;W<36;W++){const B=(W+1)%36,U=(I+.02)/q,N=_(U,W),V=_(U,B);Zc(p,L,V,N,[E,G],[V[0],V[2]],[N[0],N[2]]);for(let $=1;$<q;$++){const X=(I+.02)*$/q,s0=(I+.02)*($+1)/q;Bn(p,_(X,W),_(s0,W),_(s0,B),_(X,B))}}}for(const[R,D]of s){const A={ox:R,oz:D,ax:g.ax,az:g.az,cx:g.cx,cz:g.cz},I=.44,E=[o0(A,-I,-I),o0(A,I,-I),o0(A,I,I),o0(A,-I,I)];Vo(d,E,.12,.16,.1,h0,!0,.5);const G=.4,C=h0(R,D)+.13,q=(_,L)=>{const[W,B]=o0(A,_,L);return[W,C,B]};Ee(p,[q(-G,-G),q(-G,G),q(G,G),q(G,-G)],.14)}{const R=co("picasso-gatehouse-island"),D=co("picasso-gatehouse-lawn");to(f,R,1.5,(I,E)=>h0(I,E)+.15),Vo(d,R,.18,.165,.12,h0,!0,.8),to(v,D,1.2,(I,E)=>h0(I,E)+.195),Vo(d,D,.14,.215,.08,h0,!0,.8);const A=co("picasso-entry-planter");to(p,A,1,(I,E)=>h0(I,E)+.22),Vo(d,A,.18,.25,.12,h0,!0,.7)}}{const a=o(e.azulejo),c=o(e.base.terracotta),r=o(e.plaster),l=o(e.base.soil),d=o(e.gravel),p=o(e.base.coping),v=o(e.base.poolTile),[f,i]=xo.southRow.points,u=Ht(f,[i[0]-f[0],i[1]-f[1]]),h=[-u.cx,0,-u.cz],w=-1.2,x=2.45,g=3.95,m=13.4,M=E=>{const G=$e((E-1.5)/7,0,1);return-.32*Math.sin(G*Math.PI)},y=E=>{const G=2.38+M(E),C=G+.44,q=Math.max(C+.48,3.28),[_,L]=o0(u,E,G),[W,B]=o0(u,E,C),[U,N]=o0(u,E,q),V=h0(_,L),$=Math.max(V+.28,h0(U,N)+.16),X=(V+$)*.5;return{c1:G,c2:C,c3:q,x1:_,z1:L,x2:W,z2:B,x3:U,z3:N,y0:V,y1:X,y2:$}},S=[[w,x,8],[g,m,20]];for(const[E,G,C]of S){for(let q=0;q<C;q++){const _=n0(E,G,q/C),L=n0(E,G,(q+1)/C),W=y(_),B=y(L);zs(a,[W.x1,W.y0-.02,W.z1],[B.x1,B.y0-.02,B.z1],[B.x1,B.y1-.025,B.z1],[W.x1,W.y1-.025,W.z1],[_,0],[L,0],[L,.154],[_,.154],h);const[U,N]=o0(u,_,W.c1-.02),[V,$]=o0(u,L,B.c1-.02);Ee(c,[[U,W.y1,N],[W.x2,W.y1,W.z2],[B.x2,B.y1,B.z2],[V,B.y1,$]],.032),zs(a,[W.x2,W.y1,W.z2],[B.x2,B.y1,B.z2],[B.x2,B.y2-.025,B.z2],[W.x2,W.y2-.025,W.z2],[_,0],[L,0],[L,.154],[_,.154],h);const[X,s0]=o0(u,_,W.c2-.02),[e0,f0]=o0(u,L,B.c2-.02);Ee(c,[[X,W.y2,s0],[W.x3,W.y2,W.z3],[B.x3,B.y2,B.z3],[e0,B.y2,f0]],.035)}for(const[q,_]of[[E,E+.06],[G-.06,G]]){const L=y(q),W=y(_),B=Math.min(L.y0,W.y0)-.14,U=(N,V,$)=>{const[X,s0]=o0(u,N,V);return[X,$,s0]};Ee(r,[U(q,L.c1+.004,L.y1-.025),U(q,L.c2+.004,L.y1-.025),U(_,W.c2+.004,W.y1-.025),U(_,W.c1+.004,W.y1-.025)],.12,B),Ee(r,[U(q,L.c2+.004,L.y2-.025),U(q,L.c3,L.y2-.025),U(_,W.c3,W.y2-.025),U(_,W.c2+.004,W.y2-.025)],.14,B)}}const b=So.parterre.corners,z=co("picasso-formal-garden-courtyard"),[P]=yt(u,wn[0][0],wn[0][1]),[T]=yt(u,wn[1][0],wn[1][1]),R=[o0(u,P,3.25),o0(u,T,3.25),z[1],z[0],z[10],z[9],wn[3],wn[4]],D=(E,G)=>{const[C,q]=yt(u,E,G),_=h0(E,G);if(C>=w-.5&&C<=m+.5&&q<5.65){const L=y($e(C,w,m)),W=Math.max(.02,L.y2-h0(L.x3,L.z3));return _+n0(W,.02,kn(3.25,5.65,q))}return _+.02};to(c,R,1.8,D),sn(c,R,1.8,D,.45),to(c,z,1.8,(E,G)=>h0(E,G)+.02,[b]),sn(c,z,1.8,(E,G)=>h0(E,G)+.02,.45);const A=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Vo(r,A,.2,.24,.12,h0,!0,.7),to(l,Mc(A,.08),1,(E,G)=>h0(E,G)+.18);const I=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Vo(r,I,.2,.24,.12,h0,!0,.7),to(l,Mc(I,.08),1,(E,G)=>h0(E,G)+.18),Vo(r,b,So.parterre.kerb.width,So.parterre.kerb.height,.14,h0,!0,.9),to(d,Mc(b,So.parterre.kerb.width*.45),1.5,(E,G)=>h0(E,G)+.04);{const{centre:E,outerRadius:G,rimHeight:C,tierHeight:q}=So.parterre.fountain,[_,L]=E,W=h0(_,L)+.04,B=G-.2,U=[[G+.04,-.1],[G,C-.06],[G+.05,C-.05],[G+.05,C],[B-.02,C],[B-.02,C-.06],[B,C-.06],[B,.08]];ai(p,_,W,L,U,32),ci(v,_,W+C-.08,L,B-.01,32),ai(p,_,W,L,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,q],[0,q]],24),ci(v,_,W+.92,L,.56,24)}}{const a=o(e.asphalt),c=o(e.concrete),r=o(e.laneConcrete),l=o(e.base.junctionStone),d=o(e.base.ironBlack),p=o(e.castIronGrate),v=o(e.base.terracotta),f=[Ea[0],...Ta];si(a,f,3.2,3.2,1.5,4,h0,.45),eo(a,Eo,0,24,-12,-3,2,2.25,(m,M)=>h0(m,M)-.005,(m,M,y,S)=>[y,S]);const i=co("picasso-hotel-apron");to(a,i,2,(m,M)=>h0(m,M)-.004),sn(a,i,2,(m,M)=>h0(m,M)-.004,.45);const u=co("picasso-beach-road-forecourt");to(a,u,2,(m,M)=>h0(m,M)-.004),sn(a,u,2,(m,M)=>h0(m,M)-.004,.45);{const m=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],M=(y,S)=>{const[b]=V1(y,S),[z,P]=_e($e(b,24,68),7.2);return Math.min(h0(y,S),h0(z,P)+.08)-.007};to(a,m,1.5,M),sn(a,m,1.5,M,.55)}const h=co("picasso-service-pavement");to(c,h,1.2,(m,M)=>h0(m,M)+.12),sn(c,h,1.2,(m,M)=>h0(m,M)+.12,.48);const w=[h[0],h[14],h[13],h[12]];Vo(l,w,.14,.125,.45,h0,!1,.8);{const m=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],M=[];for(let b=0;b+1<m.length;b++){const[z,P,T,R]=m[b],[D,A,I,E]=m[b+1],G=Math.max(2,Math.ceil((D-z)/1.4));for(let C=0;C<G;C++){const q=C/G,_=(C+1)/G,L=n0(z,D,q),W=n0(z,D,_),B=n0(P,A,q),U=n0(P,A,_),N=n0(T,I,q),V=n0(T,I,_),$=h0(..._e(L,B))+n0(R,E,q),X=h0(..._e(W,U))+n0(R,E,_),[s0,e0]=_e(L,B),[f0,y0]=_e(W,U),[R0,L0]=_e(L,N),[st,v0]=_e(W,V);b===0&&C===0&&M.push([s0,e0]),M.push([f0,y0]),Ee(c,[[R0,$,L0],[s0,$,e0],[f0,X,y0],[st,X,v0]],.52)}}Vo(l,M,.14,.09,.48,h0,!1,.8);const y=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],S=[];for(let b=0;b+1<y.length;b++){const z=y[b],P=y[b+1],T=Math.hypot(P[0]-z[0],P[1]-z[1]);if(T<.05)continue;const R=Ht(z,[P[0]-z[0],P[1]-z[1]]),D=Math.max(2,Math.ceil(T/1.4));for(let A=0;A<D;A++){const I=n0(0,T,A/D),E=n0(0,T,(A+1)/D),[G,C]=o0(R,I,-.78),[q,_]=o0(R,E,-.78),[L,W]=o0(R,I,.3),[B,U]=o0(R,E,.3),N=h0(G,C)+.06,V=h0(q,_)+.06;A===0&&S.push([G,C]),S.push([q,_]),Ee(c,[[L,N,W],[G,N,C],[q,V,_],[B,V,U]],.52)}}Vo(l,S,.14,.07,.48,h0,!1,.8)}{const m=He.binStoreDetails.street.ramp,M=.13,y=M+m.width,S=4,b=(z,P,T)=>{const[R,D]=_e(z,P);return[R,h0(R,D)+T,D]};for(let z=0;z<S;z++){const P=n0(m.to,m.from,z/S),T=n0(m.to,m.from,(z+1)/S),R=n0(.01,m.rise,z/S),D=n0(.01,m.rise,(z+1)/S);Ee(c,[b(P,y,R),b(P,M,R),b(T,M,D),b(T,y,D)],.14)}Ee(c,[b(0,y,m.rise),b(0,M,m.rise),b(1.55,M,m.rise),b(1.55,y,m.rise)],.14)}const x=co("picasso-beach-lane-concrete");to(c,x,1.6,(m,M)=>h0(m,M)-.008),sn(c,x,1.6,(m,M)=>h0(m,M)-.008,.45),eo(r,Zs,0,Xs,-1.7,1.7,1,.85,(m,M)=>h0(m,M)+.004,(m,M)=>[m,-M]);{const m=Xs-.55,M=Math.ceil(m/1),y=(S,b,z)=>{const[P,T]=gn(S,b);return[P,h0(P,T)+z,T]};for(let S=0;S<M;S++){const b=n0(0,m,S/M),z=n0(0,m,(S+1)/M);Ee(c,[y(b,-1.65,.12),y(b,-2.95,.12),y(z,-2.95,.12),y(z,-1.65,.12)],.48)}Vo(l,[gn(0,-1.65),gn(m,-1.65)],.14,.125,.45,h0,!1,1)}const g=(m,M,y,S)=>{const b=y*.5,z=S*.5,P=M-b,T=M+b,R=m-z,D=m+z,A=(L,W,B)=>{const[U,N]=gn(L,W);return[U,h0(U,N)+B,N]},I=.035,E=Math.max(4,Math.round(y/.5));Ee(d,[A(R,T,.008),A(R,P,.008),A(D,P,.008),A(D,T,.008)],.045),Ee(d,[A(R,T,.015),A(R,P,.015),A(R+I,P,.015),A(R+I,T,.015)],.04),Ee(d,[A(D-I,T,.015),A(D-I,P,.015),A(D,P,.015),A(D,T,.015)],.04),Ee(d,[A(R,P+I,.015),A(R,P,.015),A(D,P,.015),A(D,P+I,.015)],.04),Ee(d,[A(R,T,.015),A(R,T-I,.015),A(D,T-I,.015),A(D,T,.015)],.04);const G=P+I,C=T-I,q=R+I,_=D-I;for(let L=0;L<E;L++){const W=n0(G,C,L/E),B=n0(G,C,(L+1)/E),U=L/E*y,N=(L+1)/E*y;Fa(p,A(q,W,.016),A(q,B,.016),A(_,B,.016),A(_,W,.016),[U,0],[N,0],[N,.5],[U,.5])}};g(16,0,3.3,.38);{const[m,M]=_n.mouth.grate.centre,[y,S]=yt(Zs,m,M);g(y,-S,_n.mouth.grate.length,_n.mouth.grate.width)}eo(v,Zs,34.95,Xs,-5.5,6.5,.55,.85,(m,M)=>h0(m,M)-.02,(m,M,y,S)=>[y,S]),eo(v,Zs,Xs,40,-5.5,6.5,.85,.85,(m,M)=>h0(m,M)+.003,(m,M,y,S)=>[y,S]),sn(v,[gn(34.95,5.5),gn(34.95,-6.5),gn(40,-6.5),gn(40,5.5)],1.5,(m,M)=>h0(m,M)-.02,.45)}{const a=o(t),c=[Ea[0],...Ta],r=[re(123,0),re(140.5,0)],l=co("picasso-service-pavement"),d=[s1,a1,wn,co("picasso-formal-garden-courtyard"),l,co("picasso-hotel-apron"),co("picasso-beach-road-forecourt"),co("picasso-beach-lane-concrete"),co("picasso-west-lawn-strip"),co("picasso-west-brick-path")],p=(M,y)=>{let S=Math.min(Math.max(0,Oo(M,y,c)-3.2),Math.max(0,Oo(M,y,es)-1),Math.max(0,Oo(M,y,U1)-3),Math.max(0,Oo(M,y,r)-2.2));if(S>0){for(const G of d)if(S=Math.min(S,zh(M,y,G)),S===0)break}const b=kn(-112,-118,M)*kn(-32,-38,y),z=n0(.1,.12,b);let P=S<=4?.35:n0(.35,z,kn(4,8,S)),T=h0(M,y);const[R,D]=V1(M,y),A=M>=-15&&M<=12&&y>=45&&y<=78,I=R>=20&&R<=78&&D>=-4&&D<=8;if((A||I)&&(P=Math.max(P,.45),I||D<=9.5)){const[G,C]=_e($e(R,20,74),7.5);T=Math.min(T,h0(G,C))}let E=T-P;return y>=100&&M>=10?E=Math.min(E,-2.65):y>=102.5&&M>=-60&&(E=Math.min(E,-2.05)),E},v=re(123,-6),f=re(123,3),i=Math.max(-75,re(123,0)[0]+18),u=[v,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,io.z0],[io.x1,io.z0],[io.x1,io.z1],[-84,io.z1],[-84,34],f];to(a,u,2,p,[l]);const h=(M,y,S)=>{const b=Y1(M,y,!1),z=(P,T,R,D,A,I,E,G,C)=>{const q=Math.max(A,E),_=Math.max(I,G),L=Math.min(A,E)-.04,W=Math.min(I,G)-.04,U=A+I>=E+G?C:[-C[0],0,-C[2]];zs(a,[P[0],L,P[1]],[T[0],W,T[1]],[T[0],_,T[1]],[P[0],q,P[1]],[R,L],[D,W],[D,_],[R,q],U)};for(let P=0;P+1<b.length;P++){const T=b[P].p,R=b[P+1].p,D=b[P].s,A=b[P+1].s,I=R[0]-T[0],E=R[1]-T[1],G=Math.hypot(I,E);if(G<1e-5)continue;const C=[-E/G,0,I/G],q=p(T[0],T[1]),_=p(R[0],R[1]),L=S(T[0],T[1]),W=S(R[0],R[1]),B=q-L,U=_-W;if(B*U<-1e-6){const N=-B/(U-B),V=[n0(T[0],R[0],N),n0(T[1],R[1],N)],$=n0(D,A,N),X=n0(q,_,N);z(T,V,D,$,q,X,L,X,C),z(V,R,$,A,X,_,X,W,C)}else z(T,R,D,A,q,_,L,W,C)}};h([[-145,-35],[-118,-35],v],1,()=>0),h([f,[-84,34],[-84,io.z1],[i,io.z1]],1,()=>0);const w=-.27-.014,x=[-6,-5,-4,-3,-2,-1,0,1,2,3],g=x.map(M=>re(123,M)),m=M=>M<=-5?n0(0,w,$e(M+6,0,1)):M>=2?n0(w,0,$e(M-2,0,1)):w;for(let M=0;M+1<x.length;M++){const y=x[M],S=x[M+1],b=g[M],z=g[M+1],P=z[0]-b[0],T=z[1]-b[1],R=Math.hypot(P,T);if(R<1e-5)continue;const D=[-T/R,0,P/R],A=p(b[0],b[1]),I=p(z[0],z[1]),E=m(y),G=m(S),C=A-E,q=I-G,_=(L,W,B,U,N,V,$,X)=>{const s0=Math.max(N,$),e0=Math.max(V,X),f0=Math.min(N,$)-.04,y0=Math.min(V,X)-.04,R0=N+V>=$+X?D:[-D[0],0,-D[2]];zs(a,[L[0],f0,L[1]],[W[0],y0,W[1]],[W[0],e0,W[1]],[L[0],s0,L[1]],[B,f0],[U,y0],[U,e0],[B,s0],R0)};if(C*q<-1e-6){const L=-C/(q-C),W=[n0(b[0],z[0],L),n0(b[1],z[1],L)],B=n0(y,S,L),U=n0(A,I,L);_(b,W,y,B,A,U,E,U),_(W,z,B,S,U,I,U,G)}else _(b,z,y,S,A,I,E,G)}}{const a=o(e.sea),c=-120,r=220,l=106,d=330,p=-2.6,v=1.2,f=12,i=8;for(let u=0;u<f;u++){const h=n0(c,r,u/f),w=n0(c,r,(u+1)/f);for(let x=0;x<i;x++){const g=n0(l,d,x/i),m=n0(l,d,(x+1)/i),M=n0(p,v,x/i),y=n0(p,v,(x+1)/i);Fa(a,[h,M,g],[w,M,g],[w,y,m],[h,y,m],[h,g],[w,g],[w,m],[h,m])}}}}const Ve=`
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
`;function Ah(e){if(typeof document>"u")return At({key:`x3-sign-${e}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),t=e==="picasso"||e==="juangris"||e==="comunidad"||e==="90miles";o.width=t?512:256,o.height=t?128:256;const n=o.getContext("2d");if(n)if(e==="picasso"||e==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const c=e==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(c,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let r=64;r<o.width;r+=64)n.beginPath(),n.moveTo(r,8),n.lineTo(r,o.height-8),n.stroke()}else e==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):e==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):e==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):e==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):e==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):e==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):e==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const s=new X1(o);s.anisotropy=4,s.needsUpdate=!0;const a=At({key:`x3-sign-${e}`,uniforms:{uSign:{value:s}},surface:Ve+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return a.name=`x3-sign-${e}`,a}function Ih(e){const o=new Map,t=T=>{let R=o.get(T);return R||(R=Ah(T),o.set(T,R)),R},n=At({key:"x3-asphalt",surface:Ve+`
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
}`}),s=At({key:"x3-stripe",surface:Ve+`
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
}`}),a=At({key:"x3-blue-paint",surface:Ve+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),c=At({key:"x3-concrete",surface:Ve+`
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
}`}),r=At({key:"x3-lane-concrete",surface:Ve+`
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
}`}),l=At({key:"x3-azulejo",surface:Ve+`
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
}`}),d=At({key:"x3-gravel",surface:Ve+`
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
}`}),p=At({key:"x3-bin-dado",surface:Ve+`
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
}`}),v=At({key:"x3-plaster",surface:Ve+`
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
}`}),f=At({key:"x3-sandstone",surface:Ve+`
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
}`}),i=At({key:"x3-red-stripe",surface:Ve+`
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
}`}),u=At({key:"x3-blue-bollard",surface:Ve+`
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
}`}),h=At({key:"x3-car-paint",surface:Ve+`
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
}`}),w=At({key:"x3-car-glass",surface:Ve+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),x=At({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),g=At({key:"x3-yellow-bin",surface:Ve+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),m=At({key:"x3-green-igloo",surface:Ve+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),M=At({key:"x3-grey-bin",surface:Ve+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),y=At({key:"x3-maroon-metal",surface:Ve+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),S=At({key:"x3-foliage",params:{side:Xo},translucency:!0,surface:Ve+`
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
}`}),b=At({key:"x3-sea",surface:`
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
}`}),z=At({key:"x3-breeze-block",surface:Ve+`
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
}`}),P=At({key:"x3-cast-grate",surface:Ve+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 panel = fract(uv * vec2(2.0, 2.0));
  float border = step(0.07, panel.x) * step(panel.x, 0.93) * step(0.08, panel.y) * step(panel.y, 0.92);
  float diag = fract((panel.x + panel.y) * 6.5);
  float slot = border * step(0.42, diag) * step(diag, 0.76);
  vec3 iron = vec3(0.22, 0.21, 0.19) * (0.88 + 0.22 * vnoise2(wp.xz * 95.0));
  vec3 gap = vec3(0.04, 0.04, 0.045);
  s.albedo = mix(iron, gap, slot);
  s.emissive = x3Bounce(s.albedo, wn, 0.48);
  s.metal = mix(0.55, 0.05, slot);
  s.rough = mix(0.62, 0.96, slot);
  s.height = (1.0 - slot) * 0.005;
  return s;
}`});return{base:e,asphalt:n,asphaltStripe:s,disabledBlue:a,concrete:c,laneConcrete:r,azulejo:l,gravel:d,binDado:p,plaster:v,sandstone:f,redStripe:i,blueBollard:u,carPaint:h,carGlass:w,tyre:x,yellowBin:g,greenIgloo:m,greyBin:M,maroonMetal:y,leaf:S,sea:b,breezeBlock:z,castIronGrate:P,sign:t}}const l0=(e,o,t)=>new a0(e,o,t);function Th(e,o,t){let n=t[0],s=1/0;for(let a=0;a+1<t.length;a++){const[c,r]=t[a],[l,d]=t[a+1],p=l-c,v=d-r,f=p*p+v*v,i=f>1e-9?Math.max(0,Math.min(1,((e-c)*p+(o-r)*v)/f)):0,u=c+p*i,h=r+v*i,w=(e-u)*(e-u)+(o-h)*(o-h);w<s&&(s=w,n=[u,h])}return n}function Sc(e,o){const[t,n]=Th(e,o,es);return h0(t,n)-.03}function Ae(e,o,t,n,s,a,c,r,l,d,p){const v=-s,f=n,i=(u,h,w)=>[o+n*u+v*w,h,t+s*u+f*w];e.quad(i(a,d,l),i(c,d,l),i(c,p,l),i(a,p,l)),e.quad(i(c,d,r),i(a,d,r),i(a,p,r),i(c,p,r)),e.quad(i(c,d,l),i(c,d,r),i(c,p,r),i(c,p,l)),e.quad(i(a,d,r),i(a,d,l),i(a,p,l),i(a,p,r)),e.quad(i(a,p,l),i(c,p,l),i(c,p,r),i(a,p,r)),e.quad(i(a,d,r),i(c,d,r),i(c,d,l),i(a,d,l))}function ko(e,o,t){const[n,s,a,c]=o,[r,l,d,p]=t;e.quad(c,a,d,p),e.quad(s,n,r,l),e.quad(a,s,l,d),e.quad(n,c,p,r),e.quad(p,d,l,r),e.quad(n,s,a,c)}function nc(e,o,t,n,s,a,c,r){const l=new a0(-Math.sin(t),0,Math.cos(t)).multiplyScalar(s*.5),d=o.clone().add(new a0(Math.cos(t)*n,a-c,Math.sin(t)*n)),p=o.clone().lerp(d,.48);p.y+=c*.28,e.seed=r,e.quad(pe(o),pe(p.clone().add(l)),pe(d),pe(p.sub(l)))}function Re(e,o,t,n,s,a,c,r){const l=t.clone().normalize(),d=Math.abs(l.y)>.92?l0(1,0,0):l0(0,1,0),p=l.clone().cross(d).normalize(),v=p.clone().cross(l).normalize(),f=Math.cos(a),i=Math.sin(a),u=p.clone().multiplyScalar(f).addScaledVector(v,i).multiplyScalar(s*.5),h=v.clone().multiplyScalar(f).addScaledVector(p,-i),w=o.clone().addScaledVector(l,n),x=o.clone().addScaledVector(l,n*.48).addScaledVector(h,c);e.seed=r,e.quad(pe(o),pe(x.clone().add(u)),pe(w),pe(x.clone().sub(u)))}function Na(e,o,t,n,s,a,c,r,l,d,p){const v=n.clone().addScaledVector(s,a);G0(e,n,v,.011,.004,4);for(let f=0;f<l;f++){const i=.25+.75*f/Math.max(1,l-1),u=n.clone().lerp(v,i),h=f*2.39996+t()*.55,w=c*k(t,.78,1.22),x=r*k(t,.8,1.2),g=w*k(t,.22,.65),m=w*k(t,.16,.44);nc(o,u,h,w,x,g,m,k(t,d,p))}}function Pn(e,o,t,n,s,a,c,r=18,l){const d=l??h0(s,a),p=n()*Math.PI*2,v=k(n,.18,.52),f=11;let i=l0(s,d-.18,a);for(let w=1;w<=f;w++){const x=w/f,g=Math.sin(x*Math.PI*.78)*v,m=l0(s+Math.cos(p)*g,d-.18+(c+.18)*x,a+Math.sin(p)*g),M=n0(.29,.145,(w-1)/f)*(w===1?1.12:1),y=n0(.29,.145,x)*(1+.05*(w%2*2-1));G0(e,i,m,M,y,7),i=m}const u=i.clone().add(l0(0,.34,0));G0(e,i.clone().add(l0(0,-.18,0)),u,.21,.16,7);for(let w=0;w<6;w++){const x=w/6*Math.PI*2+n()*.3,g=i.clone().add(l0(Math.cos(x)*.14,-.08,Math.sin(x)*.14)),m=i.clone().add(l0(Math.cos(x)*.44,-.68-n()*.28,Math.sin(x)*.44));G0(e,g,m,.036,.012,4)}const h=i.clone().add(l0(0,.18,0));for(let w=0;w<r;w++){const x=w<5?0:w<12?1:2,g=w*2.39996+n()*.28,m=Math.cos(g),M=Math.sin(g),y=-M,S=m,b=(x===0?1.85:x===1?2.55:2.35)*k(n,.88,1.14),z=x===0?1.35:x===1?.72:.12,P=x===0?-.15:x===1?-.85:-1.55,T=5;let R=h.clone();for(let D=1;D<=T;D++){const A=D/T,I=Math.sin(A*Math.PI*.85)*z+A*A*P,E=h.clone().add(l0(m*b*A,I,M*b*A));G0(o,R,E,n0(.028,.008,(D-1)/T),n0(.028,.005,A),4);const G=D===1?1:2;for(let C=0;C<G;C++){const q=(C+.5)/G,_=(D-1+q)/T;if(_<.16)continue;const L=R.clone().lerp(E,q),W=Math.sin(Math.min(1,(_-.12)/.88)*Math.PI),B=(.36+.44*W)*k(n,.88,1.12),U=.055+.03*W,N=k(n,.55,.88);for(const V of[-1,1]){const $=l0(y*V*.76+m*.48,.24-.55*_,S*V*.76+M*.48).normalize(),X=L.clone().addScaledVector($,B*.52);X.y+=.05;const s0=L.clone().addScaledVector($,B);s0.y-=B*.36;const e0=l0(m*U*.5,.02,M*U*.5);t.seed=N,t.quad(pe(L),pe(X.clone().add(e0)),pe(s0),pe(X.clone().sub(e0)))}}R=E}}}function _s(e,o,t,n,s,a,c,r=0){const l=h0(s,a)+r,d=1.05*c,p=l0(s,l-.16-r,a),v=l0(s+k(n,-.06,.06),l+d,a+k(n,-.06,.06));G0(e,p,v,.19*c,.15*c,7);const f=13;for(let i=0;i<f;i++){const u=i*2.39996+n()*.25,h=i<4?.88:i<9?.52:.16,w=(.72+n()*.28)*c,x=Math.cos(u),g=Math.sin(u),m=v.clone().add(l0(x*w*Math.cos(h),Math.sin(h)*w,g*w*Math.cos(h)));G0(o,v,m,.022*c,.014*c,4);const M=(.62+n()*.16)*c;for(let y=-3;y<=3;y++){const S=u+y*.26,b=M*(1-Math.abs(y)*.07),z=(.24-Math.abs(y)*.04)*c,P=(.28+Math.abs(y)*.05)*c;nc(t,m,S,b,.095*c,z,P,k(n,.42,.78))}}}function Eh(e,o,t,n,s,a,c=.16){const r=h0(n,s),l=r+c,d=l0(n,l+.68,s);G0(e,l0(n,r-.15,s),d,.19,.135,8);const p=l0(n,l+a,s);G0(o,d.clone().add(l0(0,-.06,0)),p,.115,.062,6);for(let v=0;v<18;v++){const f=v*2.39996+k(t,-.18,.18),i=v/18,u=l0(n+Math.cos(f)*.05,l+.56+i*.55,s+Math.sin(f)*.05),h=.28+k(t,.14,.62),w=n+Math.cos(f)*h,x=s+Math.sin(f)*h,g=l0(w,u.y+k(t,.16,.34),x),m=l+a*k(t,.62,.98),M=l0(w+Math.cos(f)*.05,m,x+Math.sin(f)*.05);if(G0(o,u,g,.088,.072,6),G0(o,g,M,.074,.042,6),v%2===0){const y=g.clone().lerp(M,.38),S=y.x+Math.cos(f+.35)*.22,b=y.z+Math.sin(f+.35)*.22,z=l0(S,y.y+.16,b),P=l0(S,m-k(t,.12,.36),b);G0(o,y,z,.058,.048,6),G0(o,z,P,.05,.03,6)}}}function zc(e,o,t,n,s,a,c=0){const r=h0(n,s),l=l0(n,r+c+.42*a,s);G0(e,l0(n,r-.14,s),l,.085*a,.065*a,6);for(let d=0;d<20;d++){const p=d/20,v=d*2.39996+t()*.2,f=(.58+.26*(1-Math.abs(p-.5)))*a,i=(.58*p-.06)*a,u=.07*a,h=l.clone().add(l0(0,(p-.5)*.14*a,0));nc(o,h,v,f,.075*a,i,u,k(t,.32,.65))}}function Va(e,o,t,n,s,a=20,c=1,r=1){const l=s.length;if(l<2)return;const d=[];for(let f=0;f<l;f++){const i=s[Math.max(0,f-1)],u=s[Math.min(l-1,f+1)],h=u[0]-i[0],w=u[1]-i[1],x=Math.hypot(h,w)||1;d.push([w/x,-h/x])}const p=a+1,v=e.vertexCount;for(let f=0;f<l;f++){const[i,u]=s[f],[h,w]=d[f],x=r>1e-6?Math.max(0,Math.min(1,u/r)):0;for(let g=0;g<=a;g++){const m=g/a*Math.PI*2,M=Math.cos(m),y=Math.sin(m),S=g/a*c;e.vertex([o+M*i,t+u,n+y*i],i<1e-5?[0,w>=0?1:-1,0]:[M*h,w,y*h],S,x)}}for(let f=0;f+1<l;f++)for(let i=0;i<a;i++){const u=v+f*p+i,h=v+f*p+i+1,w=v+(f+1)*p+i,x=v+(f+1)*p+i+1;e.tri(h,u,w),e.tri(h,w,x)}}function Cs(e,o,t,n,s,a,c,r=10,l=6){const d=r+1,p=e.vertexCount;for(let v=0;v<=l;v++){const f=-Math.PI*.5+v/l*Math.PI,i=Math.cos(f),u=Math.sin(f);for(let h=0;h<=r;h++){const w=h/r*Math.PI*2,x=Math.cos(w),g=Math.sin(w),m=x*i,M=u,y=g*i;e.vertex([o+m*s,t+M*a,n+y*c],[m,M,y],h/r,v/l)}}for(let v=0;v<l;v++)for(let f=0;f<r;f++){const i=p+v*d+f,u=p+v*d+f+1,h=p+(v+1)*d+f,w=p+(v+1)*d+f+1;e.tri(u,i,h),e.tri(u,h,w)}}function Dh(e,o,t=2){let n=e.map(s=>[s[0],s[1]]);for(let s=0;s<t&&!(n.length<3);s++){const a=[];o||a.push(n[0]);const c=o?n.length:n.length-1;for(let r=0;r<c;r++){const l=n[r],d=n[(r+1)%n.length];a.push([l[0]*.75+d[0]*.25,l[1]*.75+d[1]*.25]),a.push([l[0]*.25+d[0]*.75,l[1]*.25+d[1]*.75])}o||a.push(n[n.length-1]),n=a}return n}function Ls(e,o,t,n,s,a,c,r=0,l=.12,d=.38,p=2,v=h0){const f=p>0?Dh(n,c,p):[...n],i=f.length;if(i<(c?3:2))return;const h=s*.82*.5,w=a*.93,x=Math.min(.1,w*.2),g=Math.min(.075,h*.28),m=[];for(let b=0;b<i;b++){const z=f[c?(b-1+i)%i:Math.max(0,b-1)],P=f[b],T=f[c?(b+1)%i:Math.min(i-1,b+1)];let R=P[0]-z[0],D=P[1]-z[1];const A=Math.hypot(R,D);A>1e-6&&(R/=A,D/=A);let I=T[0]-P[0],E=T[1]-P[1];const G=Math.hypot(I,E);G>1e-6&&(I/=G,E/=G);let C=A>1e-6&&G>1e-6?R+I:G>1e-6?I:R,q=A>1e-6&&G>1e-6?D+E:G>1e-6?E:D;const _=Math.hypot(C,q)||1;C/=_,q/=_;const L=-q,W=C;let B=1;if(A>1e-6&&G>1e-6){const U=L*-D+W*R;B=U>.4?Math.min(1.35,1/U):1.35}m.push({rx:L,rz:W,scale:B})}const M=f.map(([b,z])=>v(b,z)),y=(b,z,P)=>[f[b][0]+m[b].rx*z*m[b].scale,P,f[b][1]+m[b].rz*z*m[b].scale],S=c?i:i-1;for(let b=0;b<S;b++){const z=(b+1)%i,P=M[b]-.14,T=M[z]-.14,R=M[b]+r+w,D=M[z]+r+w,A=R-x,I=D-x;e.quad(y(b,h,P),y(z,h,T),y(z,h*.96,I),y(b,h*.96,A)),e.quad(y(b,h*.96,A),y(z,h*.96,I),y(z,h-g,D),y(b,h-g,R)),e.quad(y(z,-h,T),y(b,-h,P),y(b,-h*.96,A),y(z,-h*.96,I)),e.quad(y(z,-h*.96,I),y(b,-h*.96,A),y(b,-(h-g),R),y(z,-(h-g),D)),e.quad(y(b,-(h-g),R),y(b,h-g,R),y(z,h-g,D),y(z,-(h-g),D)),e.quad(y(b,h,P),y(b,-h,P),y(z,-h,T),y(z,h,T))}if(!c){const b=M[0]-.14,z=M[0]+r+w;e.quad(y(0,-h,b),y(0,h,b),y(0,h-g,z),y(0,-(h-g),z));const P=i-1,T=M[P]-.14,R=M[P]+r+w;e.quad(y(P,h,T),y(P,-h,T),y(P,-(h-g),R),y(P,h-g,R))}for(let b=0;b<S;b++){const z=f[b],P=f[(b+1)%i],T=P[0]-z[0],R=P[1]-z[1],D=Math.hypot(T,R);if(D<.04)continue;const A=T/D,I=R/D,E=-I,G=A,C=Math.max(1,Math.round(D/.19));for(let q=0;q<C;q++){const _=(q+.5+k(t,-.22,.22))/C,L=z[0]+T*_,W=z[1]+R*_,B=v(L,W)+r,U=a>.9?4:3;for(const N of[-1,1])for(let V=0;V<U;V++){const $=(V+.5+k(t,-.2,.2))/U,X=B+a*(.08+.84*$),s0=N*h*(V===U-1?.88:.98),e0=l0(L+E*s0,X,W+G*s0),f0=l0(E*N*k(t,.45,.95)+A*k(t,-.75,.75),k(t,-.22,.62),G*N*k(t,.45,.95)+I*k(t,-.75,.75));Re(o,e0,f0,k(t,.12,.19),k(t,.08,.13),k(t,-1.1,1.1),.02,k(t,l,d))}for(const N of[-.6,0,.6]){const V=N*h+k(t,-.04,.04),$=l0(L+E*V,B+a*k(t,.88,.97),W+G*V),X=l0(E*k(t,-.65,.65)+A*k(t,-.75,.75),k(t,.28,.8),G*k(t,-.65,.65)+I*k(t,-.75,.75));Re(o,$,X,k(t,.13,.2),k(t,.09,.14),k(t,-1.2,1.2),.022,k(t,l,d))}}}}function js(e,o,t,n,s,a,c=0){const r=h0(n,s)+c,l=l0(n,r-.14,s),d=16;for(let p=0;p<d;p++){const v=p<6?0:p<12?1:2,f=p*2.39996+k(t,-.22,.22),i=(v===0?.22:v===1?.52:.76)*a*k(t,.82,1.18),u=(v===0?1.42:v===1?1.12:.78)*a*k(t,.86,1.14),h=Math.cos(f),w=Math.sin(f),x=l0(n+h*i,r+u,s+w*i);G0(e,l,x,.026*a,.015*a,5);const g=(v===0?.78:v===1?.88:.74)*a*k(t,.88,1.14),m=(.28+.08*(1-v*.2))*a*k(t,.88,1.14),M=l0(h*.82,v===0?.72:v===1?.42:.16,w*.82).normalize(),y=x.clone().addScaledVector(M,g*.54),S=l0(h*.94,v===0?.24:v===1?-.14:-.36,w*.94).normalize(),b=k(t,.44,.82);Re(o,x,M,g*.62,m,k(t,-.35,.35),.045*a,b),Re(o,y,S,g*.58,m*.86,k(t,-.45,.45),.035*a,b+.04)}}function ua(e,o,t,n,s,a,c,r,l=0,d=.14,p=.38,v=h0){const f=r?s.length:s.length-1,i=a*.76,u=c*.9;for(let h=0;h<f;h++){const w=s[h],x=s[(h+1)%s.length],g=x[0]-w[0],m=x[1]-w[1],M=Math.hypot(g,m);if(M<.05)continue;const y=g/M,b=-(m/M),z=y,P=Math.max(1,Math.ceil(M/1.2));for(let D=0;D<P;D++){const A=D/P,I=(D+1)/P,E=w[0]+g*A,G=w[1]+m*A,C=w[0]+g*I,q=w[1]+m*I,_=v(E,G),L=v(C,q),W=i*.5,B=[[E-b*W,_-.12,G-z*W],[C-b*W,L-.12,q-z*W],[C+b*W,L-.12,q+z*W],[E+b*W,_-.12,G+z*W]],U=[[E-b*W*.94,_+l+u,G-z*W*.94],[C-b*W*.94,L+l+u,q-z*W*.94],[C+b*W*.94,L+l+u,q+z*W*.94],[E+b*W*.94,_+l+u,G+z*W*.94]];ko(e,B,U)}const R=Math.max(1,Math.round(M/.42));for(let D=0;D<R;D++){const A=(D+.5)/R,I=w[0]+g*A+(n()-.5)*.06,E=w[1]+m*A+(n()-.5)*.06,G=v(I,E),C=G+l,q=l0(I,G-.12,E),_=l0(I,C+c*k(n,.78,.88),E);G0(o,q,_,.018,.008,4),Na(o,t,n,_.clone(),l0((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,d,p);for(const L of[-1,1]){const W=C+c*k(n,.36,.72),B=l0(I,W,E),U=l0(b*L,k(n,.08,.45),z*L).normalize();Na(o,t,n,B,U,a*.44,.21,.11,4,d,p)}}}}function ri(e,o,t,n,s,a,c,r,l=36,d=0,p=.14,v=.4){const i=c*.84*.5,u=r*.94,h=Math.min(.11,u*.18),w=Math.min(.085,i*.24),x=[],g=[],m=[];for(let A=0;A<l;A++){const I=A/l*Math.PI*2,E=Math.cos(I),G=Math.sin(I);x.push(E),g.push(G),m.push(h0(n+E*a,s+G*a))}const M=(A,I,E)=>[n+x[A]*I,E,s+g[A]*I],y=a+i,S=a+i*.98,b=a+i-w,z=Math.max(.2,a-i),P=Math.max(.2,a-i*.98),T=Math.max(.2,a-i+w);for(let A=0;A<l;A++){const I=(A+1)%l,E=m[A]-.12,G=m[I]-.12,C=m[A]+d+u,q=m[I]+d+u,_=C-h,L=q-h;e.quad(M(I,y,G),M(A,y,E),M(A,S,_),M(I,S,L)),e.quad(M(I,S,L),M(A,S,_),M(A,b,C),M(I,b,q)),e.quad(M(A,z,E),M(I,z,G),M(I,P,L),M(A,P,_)),e.quad(M(A,P,_),M(I,P,L),M(I,T,q),M(A,T,C)),e.quad(M(A,T,C),M(I,T,q),M(I,b,q),M(A,b,C)),e.quad(M(I,z,G),M(A,z,E),M(A,y,E),M(I,y,G))}const R=2*Math.PI*a,D=Math.max(l*2,Math.round(R/.21));for(let A=0;A<D;A++){const I=(A+k(t,-.25,.25))/D*Math.PI*2,E=Math.cos(I),G=Math.sin(I),C=-G,q=E,_=h0(n+E*a,s+G*a)+d;for(let L=0;L<3;L++){const W=(L+.5+k(t,-.18,.18))/3,B=_+r*(.14+.78*W),U=a+i*(L===2?.88:.96),N=l0(n+E*U,B,s+G*U);for(let V=0;V<2;V++){const $=k(t,-.85,.85),X=l0(E*k(t,.45,.95)+C*$,k(t,-.25,.65),G*k(t,.45,.95)+q*$);Re(o,N,X,k(t,.16,.24),k(t,.11,.16),k(t,-1.1,1.1),k(t,.015,.035),k(t,p,v))}}for(let L=0;L<2;L++){const W=_+r*(.34+.42*L+k(t,-.06,.06)),B=Math.max(.2,a-i*.94),U=l0(n+E*B,W,s+G*B),N=k(t,-.75,.75),V=l0(-E*k(t,.45,.9)+C*N,k(t,-.15,.55),-G*k(t,.45,.9)+q*N);Re(o,U,V,k(t,.16,.23),k(t,.11,.16),k(t,-1,1),.025,k(t,p,v))}for(const L of[-i*.62,0,i*.62]){const W=a+L+k(t,-.05,.05),B=l0(n+E*W,_+r*k(t,.88,.96),s+G*W),U=l0(E*k(t,-.65,.65)+C*k(t,-.75,.75),k(t,.28,.78),G*k(t,-.65,.65)+q*k(t,-.75,.75));Re(o,B,U,k(t,.17,.25),k(t,.12,.17),k(t,-1.2,1.2),.025,k(t,p,v))}}}function An(e,o,t,n,s,a,c,r,l,d=.24,p=5,v){const f=v??h0(n,s),i=a*k(t,.34,.42),u=l0(n,f-.18,s),h=l0(n+k(t,-.14,.14),f+i*.55,s+k(t,-.14,.14)),w=l0(n+k(t,-.22,.22),f+i,s+k(t,-.22,.22));G0(e,u,h,d*1.15,d*.92,8),G0(e,h,w,d*.92,d*.74,8);for(let x=0;x<p;x++){const g=x/p*Math.PI*2+k(t,-.35,.35),m=c*k(t,.35,.56),M=(a-i)*k(t,.44,.65),y=w.clone().add(l0(Math.cos(g)*m,M,Math.sin(g)*m));G0(e,w,y,d*.52,d*.32,7);for(let S=0;S<3;S++){const b=g+(S-1)*.65+k(t,-.22,.22),z=c*k(t,.32,.55),P=(a-i)*k(t,.18,.46),T=y.clone().add(l0(Math.cos(b)*z,P,Math.sin(b)*z));G0(e,y,T,d*.28,d*.11,5);for(let R=0;R<4;R++){const D=b+(R-1.5)*.85+t()*.3,A=l0(Math.cos(D),k(t,-.15,.58),Math.sin(D)).normalize(),I=y.clone().lerp(T,.55+.45*(R/3));Na(e,o,t,I,A,k(t,.65,1.15),k(t,.42,.68),k(t,.24,.38),7,r,l)}}}}function qh(e,o,t,n,s,a,c,r=.34){const l=h0(n,s),d=a*k(t,.33,.39),p=l0(n,l-.22,s),v=l0(n+k(t,-.12,.12),l+d*.54,s+k(t,-.12,.12)),f=l0(n+k(t,-.18,.18),l+d,s+k(t,-.18,.18));G0(e,p,v,r*1.18,r*.94,8),G0(e,v,f,r*.94,r*.78,8);const i=(w,x,g)=>{for(let m=0;m<g;m++){const M=m*2.39996+t()*.65,y=k(t,-.45,.72),S=x*k(t,.08,.68),b=Math.cos(y),z=l0(Math.cos(M)*b,Math.sin(y),Math.sin(M)*b),P=w.clone().addScaledVector(z,S),T=z.clone().add(l0(k(t,-.35,.35),k(t,-.25,.42),k(t,-.35,.35))),R=k(t,.45,.75),D=R*k(t,.68,.86);Re(o,P,T,R,D,k(t,-1.25,1.25),R*k(t,.08,.18),k(t,1.55,1.98))}},u=7;for(let w=0;w<u;w++){const x=w/u*Math.PI*2+k(t,-.24,.24),g=w%3===0,m=c*k(t,g?.3:.42,g?.5:.64),M=(a-d)*k(t,g?.48:.28,g?.68:.52),y=f.clone().add(l0(Math.cos(x)*m,M,Math.sin(x)*m));G0(e,f,y,r*.54,r*.32,7);for(let S=0;S<4;S++){const b=x+(S-1.5)*.54+k(t,-.18,.18),z=c*k(t,.32,.56),P=(a-d)*k(t,g?.16:.04,g?.44:.34),T=y.clone().add(l0(Math.cos(b)*z,P,Math.sin(b)*z));T.y=Math.max(l+4.35,T.y),G0(e,y,T,r*.28,r*.11,5);const R=y.clone().lerp(T,.58);i(R,.95,10);for(let D=0;D<3;D++){const A=b+(D-1)*.72+k(t,-.22,.22),I=k(t,.85,1.45),E=k(t,-.18,.78),G=y.clone().lerp(T,.7+.3*(D/2)),C=G.clone().add(l0(Math.cos(A)*I,E,Math.sin(A)*I));C.y=Math.max(l+4.15,C.y),G0(e,G,C,.036,.012,4),i(C,1.05,14)}}}const h=l+a*.76;for(let w=0;w<18;w++){const x=w*2.39996+t()*.4,g=c*k(t,.14,.72),m=h+(1-g/(c*.85)*.55)*a*.19+k(t,-.4,.45);i(l0(n+Math.cos(x)*g,m,s+Math.sin(x)*g),1.15,10)}}function lo(e,o,t,n,s=3,a=0,c=0){if(o.length<2)return;const r=[],l=[],d=o.length;for(let b=0;b+1<d;b++){const z=o[Math.max(0,b-1)],P=o[b],T=o[b+1],R=o[Math.min(d-1,b+2)],D=t[Math.max(0,b-1)],A=t[b],I=t[b+1],E=t[Math.min(d-1,b+2)],G=b===d-2?s+1:s;for(let C=0;C<G;C++){const q=C/s,_=q*q,L=_*q,W=(B,U,N,V)=>.5*(2*U+(-B+N)*q+(2*B-5*U+4*N-V)*_+(-B+3*U-3*N+V)*L);r.push(l0(W(z.x,P.x,T.x,R.x),W(z.y,P.y,T.y,R.y),W(z.z,P.z,T.z,R.z))),l.push(Math.max(.004,W(D,A,I,E)))}}const p=r.length,v=n+1,f=[];for(let b=0;b<p;b++){const z=r[Math.max(0,b-1)],P=r[Math.min(p-1,b+1)];f.push(P.clone().sub(z).normalize())}const i=[],u=[],h=f[0],w=Math.abs(h.y)>.92?l0(1,0,0):l0(0,1,0);let x=h.clone().cross(w).normalize();for(let b=0;b<p;b++){const z=f[b],P=x.clone().addScaledVector(z,-x.dot(z));x=P.lengthSq()>1e-8?P.normalize():z.clone().cross(Math.abs(z.y)>.9?l0(1,0,0):l0(0,1,0)).normalize();const T=z.clone().cross(x).normalize();i.push(x.clone()),u.push(T)}const g=[],m=[],M=[0];for(let b=1;b<p;b++)M.push(M[b-1]+r[b].distanceTo(r[b-1]));for(let b=0;b<p;b++){const z=b/Math.max(1,p-1),P=b===0?l[1]-l[0]:b===p-1?l[p-1]-l[p-2]:(l[b+1]-l[b-1])*.5,T=b===0?Math.max(1e-4,M[1]-M[0]):b===p-1?Math.max(1e-4,M[p-1]-M[p-2]):Math.max(1e-4,(M[b+1]-M[b-1])*.5),R=P/T,D=[],A=[];for(let I=0;I<=n;I++){const E=I/n*Math.PI*2,G=Math.cos(E),C=Math.sin(E),q=i[b].clone().multiplyScalar(G).addScaledVector(u[b],C),_=a>0?1+a*(.62*Math.sin(E*5+c+z*4.2)+.38*Math.cos(E*3-c*1.3+z*6.5)):1,L=l[b]*_,W=r[b].clone().addScaledVector(q,L),B=q.clone().addScaledVector(f[b],-R).normalize();D.push(pe(W)),A.push(pe(B))}g.push(D),m.push(A)}const y=e.vertexCount;for(let b=0;b<p;b++){const z=M[b];for(let P=0;P<=n;P++)e.vertex(g[b][P],m[b][P],P/n*(2*Math.PI*l[b]),z)}for(let b=0;b+1<p;b++)for(let z=0;z<n;z++){const P=y+b*v+z,T=y+b*v+z+1,R=y+(b+1)*v+z,D=y+(b+1)*v+z+1;e.tri(P,T,D),e.tri(P,D,R)}const S=(b,z)=>{const P=z?f[b]:f[b].clone().negate(),T=pe(P),R=r[b].clone().addScaledVector(P,z?l[b]*.25:0),D=e.vertex(pe(R),T,0,0),A=e.vertexCount;for(let I=0;I<n;I++)e.vertex(g[b][I],T,0,0);for(let I=0;I<n;I++){const E=(I+1)%n;z?e.tri(D,A+I,A+E):e.tri(D,A+E,A+I)}};S(0,!1),S(p-1,!0)}function v1(e,o,t,n,s,a,c){const r=n.clone().normalize(),l=t.clone(),d=t.clone().addScaledVector(r,.1),p=t.clone().addScaledVector(r,.23),v=t.clone().addScaledVector(r,.34),f=t.clone().addScaledVector(r,.41);lo(e,[l,d,p,v,f],[s,a*.96,a*1.12,a*.88,a*.34],14,2,.1,o()*Math.PI*2);for(let i=0;i<5;i++){const u=i/5*Math.PI*2+k(o,-.28,.28),h=p.clone().add(l0(Math.cos(u)*a*.32,-.03,Math.sin(u)*a*.32)),w=h.clone().add(l0(Math.cos(u)*a*.56,k(o,.02,.09),Math.sin(u)*a*.56)),x=w.clone().add(l0(Math.cos(u)*a*.22,.05,Math.sin(u)*a*.22));lo(e,[h,w,x],[a*.46,a*.4,a*.14],10,2,.08,i)}for(let i=0;i<c;i++){const u=i/c*Math.PI*2+k(o,-.32,.32),h=a*k(o,.22,.68),w=v.clone().add(l0(Math.cos(u)*h,k(o,-.05,.04),Math.sin(u)*h)),x=k(o,.22,.42),g=k(o,.06,.18),m=w.clone().add(l0(Math.cos(u)*g*.68,x*.52,Math.sin(u)*g*.68)),M=m.clone().add(l0(Math.cos(u+k(o,-.3,.3))*g*.36,x*.48,Math.sin(u+k(o,-.3,.3))*g*.36)),y=k(o,.02,.03);if(lo(e,[w,m,M],[y,y*.58,.007],8,2),i%2===0){const S=u+(i%4===0?.65:-.65),b=k(o,.14,.24),z=m.clone().add(l0(Math.cos(S)*b*.55,b*.84,Math.sin(S)*b*.55));lo(e,[m,m.clone().lerp(z,.55),z],[y*.55,y*.35,.006],6,1)}}}function Rh(e,o,t,n){const s=h0(t,n),a=(u,h,w)=>l0(t+u,s+h,n+w),c=[a(0,-.2,0),a(.014,.16,-.01),a(.044,.66,-.026),a(.056,1.24,-.016),a(.02,1.76,.016),a(-.02,2.18,.028)];lo(e,c,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let u=0;u<5;u++){const h=u/5*Math.PI*2+k(o,-.22,.22),w=a(Math.cos(h)*.26,-.18,Math.sin(h)*.26),x=a(Math.cos(h)*.18,.12,Math.sin(h)*.18),g=a(Math.cos(h)*.09,.48,Math.sin(h)*.09);lo(e,[w,x,g],[.105,.078,.032],10,2)}const l=c[c.length-1];lo(e,[a(-.08,1.84,.05),a(-.22,1.96,.1),a(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const d=[l.clone().add(l0(.04,-.04,-.02)),a(.24,2.66,-.15),a(.42,3.2,-.27),a(.48,3.68,-.34),a(.46,4.04,-.34)];lo(e,d,[.158,.136,.122,.114,.124],12,3,.05,.9),v1(e,o,d[4],l0(.06,1,-.05),.124,.182,8);const p=[d[2].clone(),a(.64,3.38,-.18),a(.79,3.68,-.09)];lo(e,p,[.106,.092,.1],12,2,.06,2.1),v1(e,o,p[2],l0(.26,.95,.14),.1,.154,7);const v=[l.clone().add(l0(-.04,-.04,.02)),a(-.24,2.62,.14),a(-.38,3.16,.25),a(-.44,3.64,.3),a(-.4,3.98,.29)];lo(e,v,[.152,.132,.118,.11,.12],12,3,.05,1.7),v1(e,o,v[4],l0(-.08,1,.06),.12,.176,8);const f=[l.clone().add(l0(-.1,.08,.06)),a(-.46,2.64,.28),a(-.76,3,.45),a(-.84,3.44,.49)];lo(e,f,[.122,.102,.092,.1],12,3,.06,2.8),v1(e,o,f[3],l0(-.18,.98,.12),.1,.152,7);const i=[l.clone().add(l0(-.02,0,-.04)),a(-.08,2.74,-.34),a(-.14,3.28,-.56),a(-.12,3.72,-.62)];lo(e,i,[.132,.112,.1,.108],12,3,.05,3.6),v1(e,o,i[3],l0(-.04,.98,-.18),.108,.156,7)}function Gh(e,o,t,n,s,a,c){const r=h0(s,a),l=[l0(s,r-.2,a),l0(s,r+c*.35,a),l0(s,r+c*.72,a),l0(s,r+c,a)];lo(e,l,[.3,.22,.12,.028],12,3);const d=19;for(let v=0;v<d;v++){const f=v/(d-1),i=r+n0(2.4,c-.18,f),u=n0(3.45,.38,Math.pow(f,.9)),h=v<7?8:v<14?7:6,w=v*.68;for(let x=0;x<6;x++){const g=w+x/6*Math.PI*2+k(n,-.18,.18),m=l0(s+Math.cos(g)*.14,i-.04,a+Math.sin(g)*.14),M=l0(Math.cos(g)*.85,.52,Math.sin(g)*.85);Re(t,m,M,n0(.64,.28,f),n0(.24,.13,f),k(n,-.45,.45),.035,k(n,.08,.24))}for(let x=0;x<h;x++){const g=w+x/h*Math.PI*2+k(n,-.07,.07),m=Math.cos(g),M=Math.sin(g),y=-M,S=m,b=l0(s,i,a),z=l0(s+m*u*.56,i-u*.06,a+M*u*.56),P=l0(s+m*u,i+u*.19,a+M*u);G0(e,b,z,n0(.052,.02,f),n0(.032,.012,f),5),G0(o,b.clone().lerp(z,.18),z.clone().add(l0(0,.03,0)),n0(.14,.06,f),n0(.11,.045,f),6),G0(o,z.clone().add(l0(0,.03,0)),P.clone().add(l0(0,.04,0)),n0(.11,.045,f),n0(.042,.018,f),6);const T=Math.max(5,Math.round(u*4.2));for(let R=1;R<=T;R++){const D=R/T,A=D<.56?b.clone().lerp(z,D/.56):z.clone().lerp(P,(D-.56)/.44),I=n0(1,.58,D*.72)*n0(1,.48,f);for(const E of[-1,1]){const G=l0(m*.64+y*E*.74,k(n,.24,.58),M*.64+S*E*.74);Re(t,A,G,k(n,.34,.48)*I,k(n,.14,.2)*I,k(n,-.55,.55),.03,k(n,.08,.3));const C=l0(m*.42+y*E*.46,k(n,.72,1.08),M*.42+S*E*.46);Re(t,A.clone().add(l0(0,.03,0)),C,k(n,.24,.36)*I,k(n,.11,.16)*I,k(n,-.7,.7),.025,k(n,.1,.34))}}for(let R=0;R<4;R++){const D=l0(m*.78+y*(R-1.5)*.36,k(n,.55,.98),M*.78+S*(R-1.5)*.36);Re(t,P,D,n0(.38,.2,f),n0(.15,.09,f),k(n,-.45,.45),.025,k(n,.1,.32))}}}const p=l0(s,r+c-.22,a);G0(o,p,p.clone().add(l0(0,.65,0)),.075,.014,6);for(let v=0;v<10;v++){const f=v*2.39996+n()*.22,i=p.clone().add(l0(Math.cos(f)*.05,v*.06,Math.sin(f)*.05)),u=l0(Math.cos(f)*.32,1,Math.sin(f)*.32);Re(t,i,u,k(n,.26,.38),k(n,.1,.15),k(n,-.45,.45),.02,k(n,.08,.28))}}function Wh(e,o,t,n,s,a,c,r,l){const d=h0(n,s),p=k(t,-.07,.07),v=k(t,-.07,.07),f=t()*Math.PI*2,i=10,u=[0,.16,.38,.58,.75,.87,.94],h=[.94,.98,.94,.82,.64,.38,.18],w=[];for(let b=0;b<u.length;b++){const z=u[b],P=b===0?d-.22:d+a*z,T=n+p*z,R=s+v*z,D=c*h[b],A=[];for(let I=0;I<i;I++){const E=I/i*Math.PI*2+f*.25,G=1+.08*Math.sin(E*2+f+z*3.1)+.05*Math.cos(E*3-f*1.4+z*4.5),C=D*G;A.push([T+Math.cos(E)*C,P,R+Math.sin(E)*C])}w.push(A)}for(let b=0;b+1<w.length;b++){const z=w[b],P=w[b+1];for(let T=0;T<i;T++){const R=(T+1)%i;e.quad(z[R],z[T],P[T],P[R])}}const x=[n+p*.97,d+a*.97,s+v*.97],g=w[w.length-1],m=[0,1,0],M=e.vertex(x,m,0,0);for(let b=0;b<i;b++){const z=(b+1)%i,P=e.vertex(g[z],m,0,0),T=e.vertex(g[b],m,0,0);e.tri(M,P,T)}const y=12;for(let b=0;b<y;b++){const z=.06+b/(y-1)*.88,P=d+a*z,T=n+p*z,R=s+v*z,D=z<.36?n0(.95,.98,z/.36):n0(.98,.22,Math.pow((z-.36)/.64,1.25)),A=c*D,I=8;for(let E=0;E<I;E++){const G=f+b*.48+E/I*Math.PI*2+k(t,-.18,.18),C=Math.cos(G),q=Math.sin(G),L=C*r+q*l>-.15?4:1,W=l0(T+C*A*.9,P,R+q*A*.9),B=-q,U=C;for(let N=0;N<L;N++){const V=W.clone().add(l0(B*k(t,-.16,.16)+C*k(t,-.04,.05),k(t,-.2,.22),U*k(t,-.16,.16)+q*k(t,-.04,.05))),$=l0(C*k(t,.36,.72)+B*k(t,-.34,.34),k(t,.65,1.08),q*k(t,.36,.72)+U*k(t,-.34,.34)),X=n0(.37,.23,z)*k(t,.84,1.18),s0=X*k(t,.44,.58);Re(o,V,$,X,s0,k(t,-.75,.75),X*.09,k(t,.1,.46))}}}const S=l0(n+p*.94,d+a*.92,s+v*.94);for(let b=0;b<12;b++){const z=b*2.39996+t()*.35,P=c*k(t,.06,.24),T=S.clone().add(l0(Math.cos(z)*P,k(t,-.14,.16),Math.sin(z)*P)),R=l0(Math.cos(z)*k(t,.28,.55),k(t,.75,1.05),Math.sin(z)*k(t,.28,.55)),D=k(t,.23,.33);Re(o,T,R,D,D*k(t,.46,.6),k(t,-.8,.8),D*.09,k(t,.12,.44))}}function ii(e,o,t,n,s,a=0){const c=o(e.base.ironGreen),r=o(e.base.steel),l=o(e.base.ceramicWhite),d=h0(t,n)+a;G0(c,l0(t,d-.18-a,n),l0(t,d+.04,n),.075,.075,8),Ae(c,t,n,1,0,-.14,.14,-.14,.14,d-.02,d+.035);for(const u of[-.1,.1])for(const h of[-.1,.1])G0(r,l0(t+u,d+.03,n+h),l0(t+u,d+.055,n+h),.012,.012,6);const p=d+s-.56;G0(c,l0(t,d+.035,n),l0(t,d+.52,n),.095,.068,10),G0(c,l0(t,d+.52,n),l0(t,p,n),.056,.038,10),G0(c,l0(t,d+.49,n),l0(t,d+.55,n),.088,.078,10);const v=p+.09,f=v+.28,i=f+.19;G0(c,l0(t,p,n),l0(t,v,n),.065,.14,6),G0(l,l0(t,v,n),l0(t,f,n),.135,.195,6);for(let u=0;u<6;u++){const h=u/6*Math.PI*2;G0(c,l0(t+Math.cos(h)*.142,v,n+Math.sin(h)*.142),l0(t+Math.cos(h)*.202,f,n+Math.sin(h)*.202),.011,.011,4)}G0(c,l0(t,f,n),l0(t,i,n),.25,.025,6),G0(c,l0(t,i,n),l0(t,i+.08,n),.024,.008,6)}function li(e,o,t,n,s=.87){const a=o(e.redStripe),c=o(e.base.ironBlack),r=h0(t,n);Va(c,t,r,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const l=.074;Va(a,t,r,n,[[l,.01],[l,s*.34],[l,s*.69],[l,s-.042],[l*.94,s-.022],[l*.72,s-.007],[l*.36,s],[0,s+.004]],20,1,s)}function hi(e,o,t,n,s=0){const a=o(e.base.painted),c=o(e.base.lifeRing),r=o(e.redStripe),l=o(e.base.ironBlack),d=o(e.base.steel),p=n[0]-t[0],v=n[1]-t[1],f=Math.hypot(p,v)||1,i=p/f,u=v/f,h=h0(t[0],t[1]),w=h0(n[0],n[1]);Ae(l,t[0],t[1],i,u,-.21,.21,-.19,.19,h-.12,h+.08),Ae(a,t[0],t[1],i,u,-.19,.19,-.17,.17,h+.08,h+1.04),Ae(c,t[0],t[1],i,u,-.2,.2,-.18,.18,h+1.04,h+1.12),G0(d,l0(t[0]-u*.17,h+.95,t[1]+i*.17),l0(t[0]-u*.25,h+.95,t[1]+i*.25),.075,.068,12);const x=-u,g=i,m=.21,M=l0(t[0]+x*m+i*.05,h+.95,t[1]+g*m+u*.05),y=l0(n[0]+x*m-i*.02,w+.95,n[1]+g*m-u*.02),S=M.distanceTo(y),b=t[0]+x*m,z=h+.95,P=t[1]+g*m,T=s*Math.PI/180,R=Math.cos(T),D=Math.sin(T),A=s>0?0:(w-h)/Math.max(.1,S),I=(s0,e0,f0)=>[b+i*(s0*R-e0*D)+x*f0,z+s0*D+e0*R+s0*A,P+u*(s0*R-e0*D)+g*f0],E=2,G=2+S+.04,C=I(-.04,-.045,-.024),q=I(S,-.045,-.024),_=I(S,-.045,.024),L=I(-.04,-.045,.024),W=I(-.04,.045,-.024),B=I(S,.045,-.024),U=I(S,.045,.024),N=I(-.04,.045,.024);r.quadUV(L,_,U,N,[E,0],[G,0],[G,.09],[E,.09]),r.quadUV(q,C,W,B,[G,0],[E,0],[E,.09],[G,.09]),r.quadUV(N,U,B,W,[E,0],[G,0],[G,.05],[E,.05]),r.quadUV(C,q,_,L,[E,0],[G,0],[G,.05],[E,.05]),r.quadUV(_,q,B,U,[G,0],[G+.05,0],[G+.05,.09],[G,.09]),r.quadUV(C,L,N,W,[E,0],[E+.05,0],[E+.05,.09],[E,.09]);const V=n[0]+x*m,$=n[1]+g*m,X=h0(V,$);Ae(d,V,$,i,u,-.11,.11,-.11,.11,X-.1,X+.025),Ae(c,V,$,i,u,-.04,.04,-.04,.04,X+.025,X+.91),G0(c,l0(V,X+.9,$),l0(V+x*.075,X+1.03,$+g*.075),.018,.014,6),G0(c,l0(V,X+.9,$),l0(V-x*.075,X+1.03,$-g*.075),.018,.014,6),Ae(l,V,$,i,u,-.09,-.04,-.04,.04,X+.52,X+.64)}function _h(e,o,t){const n=o(e.carPaint),s=o(e.carGlass),a=o(e.tyre),c=o(e.base.steel),r=o(e.base.ironBlack),l=o(e.base.ceramicWhite),d=o(e.base.lifeRing),p=t.length,v=t.width,f=t.height,i=Math.cos(t.angle),u=Math.sin(t.angle),h=-u,w=i,x=p*.31,g=h0(t.x-i*x,t.z-u*x),m=h0(t.x+i*x,t.z+u*x),M=E0=>n0(g,m,E0/(2*x)+.5),y=(E0,x0,lt)=>[t.x+i*E0+h*lt,M(E0)+x0,t.z+u*E0+w*lt],S=(E0,x0,lt,X0,C0)=>[y(E0,C0,lt),y(x0,C0,lt),y(x0,C0,X0),y(E0,C0,X0)],b=(E0,x0,lt=!0)=>{const X0=x0.length,C0=x0[0].length,J0=Array.from({length:X0},()=>Array.from({length:C0},()=>[0,0,0])),K0=(O,Q,p0)=>{const J=x0[O+1][Q],d0=x0[O][Q],w0=x0[O+1][p0],M0=d0[0]-J[0],b0=d0[1]-J[1],S0=d0[2]-J[2],D0=w0[0]-J[0],Q0=w0[1]-J[1],O0=w0[2]-J[2],ot=b0*O0-S0*Q0,mt=S0*D0-M0*O0,j0=M0*Q0-b0*D0;for(const[ct,bt]of[[O+1,Q],[O,Q],[O,p0],[O+1,p0]])J0[ct][bt][0]+=ot,J0[ct][bt][1]+=mt,J0[ct][bt][2]+=j0};for(let O=0;O+1<X0;O++)for(let Q=0;Q+1<C0;Q++)K0(O,Q,Q+1);const F0=E0.vertexCount;for(let O=0;O<X0;O++)for(let Q=0;Q<C0;Q++){const p0=J0[O][Q],J=Math.hypot(p0[0],p0[1],p0[2])||1;E0.vertex(x0[O][Q],[p0[0]/J,p0[1]/J,p0[2]/J],O/Math.max(1,X0-1),Q/Math.max(1,C0-1))}for(let O=0;O+1<X0;O++)for(let Q=0;Q+1<C0;Q++){const p0=F0+(O+1)*C0+Q,J=F0+O*C0+Q,d0=F0+O*C0+(Q+1),w0=F0+(O+1)*C0+(Q+1);E0.tri(p0,J,d0),E0.tri(p0,d0,w0)}if(lt)for(let O=0;O+1<X0;O++)E0.quad(x0[O+1][C0-1],x0[O][C0-1],x0[O][0],x0[O+1][0]);const H=(O,Q)=>{let p0=0,J=0,d0=0;for(const D0 of O)p0+=D0[0],J+=D0[1],d0+=D0[2];const w0=[p0/C0,J/C0,d0/C0],M0=Q?[i,0,u]:[-i,0,-u],b0=E0.vertex(w0,M0,0,0),S0=E0.vertexCount;for(let D0=0;D0<C0;D0++){const Q0=Q?X0-1:0,O0=J0[Q0][D0],ot=Math.hypot(O0[0],O0[1],O0[2])||1;let mt=M0[0]*.65+O0[0]/ot*.35,j0=M0[1]*.65+O0[1]/ot*.35,ct=M0[2]*.65+O0[2]/ot*.35;const bt=Math.hypot(mt,j0,ct)||1;E0.vertex(O[D0],[mt/bt,j0/bt,ct/bt],0,0)}for(let D0=0;D0<C0;D0++){const Q0=(D0+1)%C0;Q?E0.tri(b0,S0+D0,S0+Q0):E0.tri(b0,S0+Q0,S0+D0)}};H(x0[0],!1),H(x0[X0-1],!0)},z=(E0,x0,lt,X0,C0,J0,K0,F0,H,O,Q,p0,J)=>[y(E0,x0,-lt),y(E0,X0,-C0),y(E0,J0,-K0),y(E0,F0,-H),y(E0,O,-Q),y(E0,p0,-J),y(E0,p0,J),y(E0,O,Q),y(E0,F0,H),y(E0,J0,K0),y(E0,X0,C0),y(E0,x0,lt)],P=f>1.53,T=f<=1.47,R=P?.325:.295,D=.2,A=v*.5,I=p*.5,E=P?.24:.2,G=P?.92:.83,C=P?.86:.76,q=P?.66:.57,_=P?.92:T?.86:.81;for(const E0 of[-1,1]){const x0=E0*x,lt=M(x0)+R;for(const X0 of[-1,1]){const C0=X0*(A-.018),J0=C0-X0*D,K0=l0(t.x+i*x0+h*J0,lt,t.z+u*x0+w*J0),F0=l0(t.x+i*x0+h*C0,lt,t.z+u*x0+w*C0);G0(a,K0,F0,R,R,18);const H=C0+X0*.016,O=J0-X0*.035;G0(r,l0(t.x+i*x0+h*O,lt+.022,t.z+u*x0+w*O),l0(t.x+i*x0+h*H,lt+.022,t.z+u*x0+w*H),R*1.13,R*1.09,16);const Q=l0(t.x+i*x0+h*(C0-X0*.006),lt,t.z+u*x0+w*(C0-X0*.006)),p0=l0(t.x+i*x0+h*(C0+X0*.015),lt,t.z+u*x0+w*(C0+X0*.015));G0(c,Q,p0,R*.68,R*.6,16);const J=l0(t.x+i*x0+h*(C0+X0*.022),lt,t.z+u*x0+w*(C0+X0*.022));G0(r,p0,J,R*.22,R*.16,10)}}ko(r,S(-I+.14,I-.14,-A+.16,A-.16,E-.04),S(-I+.1,I-.1,-A+.1,A-.1,E+.08)),n.seed=t.seed;const L=I*.43,W=T||P?-I+.28:-I*.64,B=n0(L,I-.22,.38),U=n0(L,I-.16,.74),N=[z(-I,E+.1,A*.64,E+.17,A*.76,.52,A*.81,_-.16,A*.78,_-.06,A*.7,_-.03,A*.48),z(-I+.13,E+.03,A*.82,E+.09,A*.93,.55,A*.97,_-.09,A*.94,_-.01,A*.86,_+.02,A*.66),z(W,E,A*.89,E+.06,A*.97,.56,A,G-.08,A*.98,G,A*.91,G+.03,A*.72),z(n0(W,L,.34),E,A*.9,E+.06,A*.98,.55,A,G-.08,A*.98,G,A*.91,G+.025,A*.74),z(n0(W,L,.72),E,A*.9,E+.06,A*.98,.55,A,G-.08,A*.97,G-.01,A*.9,G+.02,A*.72),z(L,E,A*.89,E+.06,A*.97,.54,A,C-.06,A*.96,C+.01,A*.88,C+.055,A*.62),z(B,E+.01,A*.88,E+.07,A*.96,.51,A*.98,n0(C,q,.3)-.05,A*.93,n0(C,q,.28),A*.84,n0(C,q,.24)+.048,A*.56),z(U,E+.02,A*.84,E+.08,A*.92,.47,A*.94,n0(C,q,.74)-.04,A*.88,n0(C,q,.74)+.01,A*.78,n0(C,q,.72)+.045,A*.5),z(I-.13,E+.04,A*.76,E+.1,A*.86,.44,A*.89,q-.02,A*.82,q+.025,A*.72,q+.04,A*.44),z(I,E+.09,A*.58,E+.15,A*.69,.41,A*.74,q-.07,A*.68,q-.03,A*.58,q-.015,A*.34)];b(n,N,!0);const V=I*.06,$=P?-I+.34:T?-I+.42:-I*.44,X=n0($,V,.52),s0=P?-I+.14:T?-I+.16:-I*.64,e0=L-.01,f0=A*.88,y0=A*.69,R0=A*.5,L0=f-.06,st=(E0,x0,lt,X0,C0,J0,K0)=>[y(E0,x0,-C0),y(E0,lt,-J0),y(E0,X0,-K0),y(E0,X0,K0),y(E0,lt,J0),y(E0,x0,C0)],v0=n0(G,L0,.54),Z0=n0(f0,y0,.46)+.025;b(s,[st(s0,G-.02,G+.04,G+.08,f0*.82,f0*.78,f0*.7),st(n0(s0,$,.65),G-.02,n0(G,L0,.48),n0(G,L0,.82),f0*.94,Z0*.94,y0*.96),st($+.06,G-.02,v0,L0-.008,f0,Z0,y0),st(X,G-.02,v0+.01,L0+.006,f0,Z0+.01,y0+.008),st(V-.04,G-.02,v0,L0-.01,f0*.98,Z0*.98,y0*.98),st(n0(V,e0,.58),G-.02,n0(G,L0,.36),n0(G,L0,.56),f0*.94,f0*.86,y0*.95),st(e0,G-.02,G+.03,G+.06,f0*.84,f0*.78,f0*.68)],!1);const it=(E0,x0,lt,X0,C0)=>[y(E0,x0-.018,-X0),y(E0,x0,-X0*.94),y(E0,n0(x0,lt,.68),-n0(X0,C0,.55)),y(E0,lt,-C0),y(E0,lt,C0),y(E0,n0(x0,lt,.68),n0(X0,C0,.55)),y(E0,x0,X0*.94),y(E0,x0-.018,X0)];b(n,[it($-.04,L0-.018,f-.038,y0*.98,R0*.92),it($+.18,L0+.002,f-.006,y0+.014,R0+.02),it(X,L0+.012,f+.008,y0+.018,R0+.025),it(V-.16,L0+.004,f-.008,y0+.012,R0+.015),it(V+.04,L0-.02,f-.044,y0*.97,R0*.9)],!0);for(const E0 of[-1,1]){const x0=E0*(f0*.85),lt=E0*(y0*.96),X0=E0*(f0*.96),C0=E0*(y0*.98);G0(n,l0(...y(e0,G-.01,x0)),l0(...y(V,L0,lt)),.032,.026,8);const J0=n0($,V,.5);G0(r,l0(...y(J0,G-.01,X0)),l0(...y(J0,L0,C0)),.03,.026,8),G0(n,l0(...y(s0+.05,G-.01,X0)),l0(...y($+.04,L0,C0)),.052,.042,8);const K0=L-.16,F0=l0(...y(K0,G+.01,E0*(A*.91))),H=l0(...y(K0-.03,G+.048,E0*(A+.1)));G0(r,F0,H,.016,.014,6);const O=Math.min(E0*(A+.03),E0*(A+.14)),Q=Math.max(E0*(A+.03),E0*(A+.14)),p0=Math.min(E0*(A+.045),E0*(A+.125)),J=Math.max(E0*(A+.045),E0*(A+.125));ko(n,S(K0-.08,K0+.02,O,Q,G+.018),S(K0-.06,K0+.01,p0,J,G+.095))}ko(r,S(I-.09,I-.002,-.44,.44,E+.08),S(I-.1,I+.004,-.4,.4,E+.18)),ko(r,S(I-.09,I+.005,-.33,.33,q-.155),S(I-.11,I-.008,-.3,.3,q-.055));for(const E0 of[-1,1]){const x0=E0*.33,lt=E0*(A*.77),X0=E0*(A*.95),C0=Math.min(x0,lt),J0=Math.max(x0,lt),K0=q-.135,F0=q-.048;ko(r,S(I-.11,I+.002,C0,J0,K0-.014),S(I-.13,I-.012,C0,J0,F0+.014));const H=E0>0?[y(I+.008,K0,x0),y(I-.045,K0+.01,lt)]:[y(I-.045,K0+.01,lt),y(I+.008,K0,x0)],O=E0>0?[y(I-.012,F0,x0),y(I-.07,F0+.015,lt)]:[y(I-.07,F0+.015,lt),y(I-.012,F0,x0)];l.quad(H[1],H[0],O[0],O[1]);const Q=y(I-.045,K0+.01,lt),p0=y(I-.23,K0+.042,X0),J=y(I-.07,F0+.015,lt),d0=y(I-.26,F0+.048,X0);E0>0?l.quad(p0,Q,J,d0):l.quad(Q,p0,d0,J);const w0=E0*(A*.81),M0=E0*(A*.965),b0=_-.21,S0=_-.09,D0=Math.min(x0,w0),Q0=Math.max(x0,w0);ko(r,S(-I-.006,-I+.08,D0,Q0,b0-.012),S(-I+.006,-I+.095,D0,Q0,S0+.012));const O0=y(-I-.01,b0,x0),ot=y(-I+.042,b0+.01,w0),mt=y(-I+.01,S0,x0),j0=y(-I+.064,S0+.01,w0);E0>0?d.quad(O0,ot,j0,mt):d.quad(ot,O0,mt,j0);const ct=y(-I+.23,b0+.025,M0),bt=y(-I+.24,S0+.025,M0);E0>0?d.quad(ot,ct,bt,j0):d.quad(ct,ot,j0,bt)}ko(r,S(-I-.002,-I+.09,-A*.6,A*.6,E+.08),S(-I+.008,-I+.1,-A*.64,A*.64,E+.17)),ko(l,S(I-.025,I+.01,-.23,.23,E+.16),S(I-.03,I+.008,-.23,.23,E+.255)),ko(l,S(-I-.01,-I+.025,-.23,.23,E+.2),S(-I-.008,-I+.03,-.23,.23,E+.295))}function pa(e,o,t,n,s,a,c,r,l,d,p){const v=t(e),f=t(o.base.ironBlack),i=t(o.tyre),u=-c,h=a,w=p??h0(n,s),x=r*.5,g=l*.5;for(const M of[-1,1])for(const y of[-1,1]){const S=n+a*M*(x-.16)+u*y*(g-.16),b=s+c*M*(x-.16)+h*y*(g-.16);G0(i,l0(S-a*.03,w+.1,b-c*.03),l0(S+a*.03,w+.1,b+c*.03),.1,.1,8)}const m=(M,y,S)=>[n+a*M+u*S,w+y,s+c*M+h*S];ko(v,[m(-x+.07,.18,-g+.07),m(x-.07,.18,-g+.07),m(x-.07,.18,g-.07),m(-x+.07,.18,g-.07)],[m(-x+.02,d-.16,-g+.02),m(x-.02,d-.16,-g+.02),m(x-.02,d-.16,g-.02),m(-x+.02,d-.16,g-.02)]),Ae(v,n,s,a,c,-x-.02,x+.02,-g-.02,g+.02,w+d-.16,w+d-.08),ko(v,[m(-x,d-.08,-g),m(x,d-.08,-g),m(x,d-.08,g),m(-x,d-.08,g)],[m(-x+.1,d,-g+.08),m(x-.1,d,-g+.08),m(x-.1,d,g-.08),m(-x+.1,d,g-.08)]);for(const M of[-1,1])G0(f,l0(n+a*M*(x-.02),w+d*.56,s+c*M*(x-.02)),l0(n+a*M*(x+.07),w+d*.56,s+c*M*(x+.07)),.032,.028,6);Ae(f,n,s,a,c,-x*.6,x*.6,g+.01,g+.05,w+d-.14,w+d-.1)}function Ch(e,o,t,n,s,a){const c=o(e.greenIgloo),r=o(e.base.ironBlack),l=o(e.base.steel),d=h0(t,n);G0(r,l0(t,d-.08,n),l0(t,d+.1,n),.74,.72,12);const p=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let u=0;u+1<p.length;u++)G0(c,l0(t,d+p[u][0],n),l0(t,d+p[u+1][0],n),p[u][1],p[u+1][1],12);G0(l,l0(t,d+1.63,n),l0(t,d+1.78,n),.06,.04,8);const v=Math.hypot(s,a)||1,f=s/v,i=a/v;G0(r,l0(t+f*.56,d+1.16,n+i*.56),l0(t+f*.69,d+1.2,n+i*.69),.14,.13,10)}function Lh(e,o,t,n,s,a){const c=o(e.base.timberBench),r=o(e.base.ironBlack),l=h0(t,n),d=Math.hypot(s,a)||1,p=s/d,f=a/d,i=-p,u=1.55;for(let h=0;h<4;h++){const w=-.15+h*.105;Ae(c,t,n,f,i,-u*.5,u*.5,w-.044,w+.044,l+.425,l+.458)}for(let h=0;h<3;h++){const w=-.22-h*.025,x=l+.54+h*.115;Ae(c,t,n,f,i,-u*.5,u*.5,w-.016,w+.016,x,x+.088)}for(const h of[-u*.5+.14,u*.5-.14])Ae(r,t,n,f,i,h-.024,h+.024,.15,.2,l-.08,l+.44),Ae(r,t,n,f,i,h-.024,h+.024,-.25,-.2,l-.08,l+.86),Ae(r,t,n,f,i,h-.02,h+.02,-.22,.19,l+.39,l+.43),Ae(r,t,n,f,i,h-.022,h+.022,-.22,.18,l+.61,l+.645),Ae(r,t,n,f,i,h-.018,h+.018,.14,.18,l+.43,l+.62)}function jh(e,o,t,n,s,a){const c=o(e.base.steel),r=o(e.base.ceramicWhite),l=o(e.base.ironBlack),d=o(e.carGlass),p=h0(t,n),v=Math.hypot(s,a)||1,f=s/v,i=a/v,u=i,h=-f,w=3.25;G0(c,l0(t,p-.15,n),l0(t,p+w,n),.042,.036,10);const x=p+.84,g=p+2.28;Ae(c,t,n,u,h,-.37,.37,.04,.072,x-.02,g+.02),Ae(r,t,n,u,h,-.34,.34,.072,.08,x,g),Ae(r,t,n,u,h,-.34,.34,.032,.04,x,g),Ae(l,t,n,u,h,-.055,.055,.02,.14,p+2.7,p+2.79);const m=p+w;G0(l,l0(t,m-.02,n),l0(t+f*.42,m+.13,n+i*.42),.034,.028,6);const M=t+f*.44,y=n+i*.44,S=m+.14,b=(z,P,T)=>[M+u*z+f*T,S+P+T*.3,y+h*z+i*T];ko(l,[b(-.14,-.025,-.34),b(.14,-.025,-.34),b(.14,-.025,.34),b(-.14,-.025,.34)],[b(-.14,.025,-.34),b(.14,.025,-.34),b(.14,.025,.34),b(-.14,.025,.34)]),ko(d,[b(-.12,.025,-.31),b(.12,.025,-.31),b(.12,.025,.31),b(-.12,.025,.31)],[b(-.12,.034,-.31),b(.12,.034,-.31),b(.12,.034,.31),b(-.12,.034,.31)]),ko(r,[b(-.1,-.034,.02),b(.1,-.034,.02),b(.1,-.034,.3),b(-.1,-.034,.3)],[b(-.1,-.024,.02),b(.1,-.024,.02),b(.1,-.024,.3),b(-.1,-.024,.3)])}function Bh(e,o,t,n,s,a){const c=o(e.base.steel),r=o(e.disabledBlue),l=o(e.sign("wheelchair")),d=h0(t,n),p=Math.hypot(s,a)||1,v=s/p,f=a/p,i=f,u=-v,h=2.15;G0(c,l0(t,d-.14,n),l0(t,d+h,n),.032,.03,12);const w=.25,x=d+h-.5,g=d+h;Ae(c,t,n,i,u,-w,w,.024,.042,x,g),Ae(r,t,n,i,u,-.242,w-.008,.042,.05,x+.008,g-.008);const m=(y,S,b)=>[t+i*y+v*b,S,n+u*y+f*b],M=w-.008;l.quadUV(m(-M,x+.008,.052),m(M,x+.008,.052),m(M,g-.008,.052),m(-M,g-.008,.052),[0,0],[1,0],[1,1],[0,1])}function Fh(e,o){var d;const t=xt(39601),n=o(e.base.bark),s=o(e.base.palmBark),a=o(e.base.timberGreen),c=o(e.base.foliageCore),r=o(e.leaf),l=Qa(t,.55,(p,v,f,i,u)=>G0(n,p,v,f,i,u),(p,v,f,i,u,h,w)=>nc(r,p,v,f,i,u,h,w));{const[p,v]=qa,f=.16;ri(c,r,t,p,v,4.45,.85,.78,36,f,.14,.4);const i=En.island.tallPalm;Pn(s,a,r,t,i.x,i.z,i.height,18);const u=En.island.euphorbia;Eh(n,a,t,u.x,u.z,u.height,f);for(const h of En.island.plants){const[w,x]=h.at;_s(s,a,r,t,w,x,h.scale,f)}for(const[h,w,x]of[[p+1.55,v-1.25,.95],[p-1.35,v+1.85,.85],[p+2,v+.15,.8]])zc(n,r,t,h,w,x,f)}{const p=En.centreRowPalms.items,v=[9.6,10.6,9.1,11,8.6,10.1];for(let S=0;S<H1.length;S++){const[b,z]=H1[S],P=(d=p[S])==null?void 0:d.at,T=Number.isFinite(b)?b:P?P[0]:-80,R=Number.isFinite(z)?z:P?P[1]:-30;Pn(s,a,r,t,T,R,v[S%v.length],16)}Ls(c,r,t,[re(123,-1.35),re(126.2,-1.35),re(129.3,-1.35)],.76,1.24,!1,.56,.16,.44,0),Ls(c,r,t,[re(129,-1.35),re(129,-3.1),re(129,-4.85)],.72,.94,!1,.56,.1,.34,0);const f=Ps.junctionLawn,[i,u]=re(f.pollardedTree.s,f.pollardedTree.o);Rh(n,t,i,u);{const[S,b]=re(129.6,-6.4),z=h0(S,b),P=(I,E,G)=>l0(S+I,z+E,b+G);lo(n,[P(0,-.18,0),P(.05,.55,.04),P(.09,1.25,-.02),P(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const T=P(.02,1.85,-.06),R=[.2,1.85,3.45,5.05];for(const I of R){const E=k(t,.95,1.35),G=T.clone().add(l0(Math.cos(I)*E*.55,k(t,.45,.72),Math.sin(I)*E*.55)),C=T.clone().add(l0(Math.cos(I)*E,k(t,.95,1.32),Math.sin(I)*E));lo(n,[T,G,C],[.095,.062,.028],8,2),Cs(c,C.x,C.y+.12,C.z,.55,.36,.55,8,5);for(let q=0;q<18;q++){const _=q*2.39996+t()*.4,L=k(t,-.25,.85),W=Math.cos(L),B=l0(Math.cos(_)*W,Math.sin(L),Math.sin(_)*W),U=C.clone().addScaledVector(B,k(t,.12,.58)),N=k(t,.24,.36);Re(r,U,B,N,N*.58,k(t,-1,1),.03,k(t,.38,.78))}}Cs(c,S,z+3.2,b,.92,.42,.92,10,6);for(let I=0;I<26;I++){const E=I*2.39996+t()*.35,G=k(t,.15,1.45),C=l0(S+Math.cos(E)*G,z+k(t,2.85,3.68),b+Math.sin(E)*G),q=l0(Math.cos(E)*.75,k(t,.1,.85),Math.sin(E)*.75),_=k(t,.24,.38);Re(r,C,q,_,_*.56,k(t,-1.1,1.1),.03,k(t,.4,.8))}const[D,A]=re(129.1,-7.2);js(a,r,t,D,A,.52)}const[h,w]=re(f.featheryTree.s,f.featheryTree.o);An(n,r,t,h,w,4.6,2.1,.34,.74,.18,5);const[x,g]=re(f.birdOfParadise.s,f.birdOfParadise.o);js(a,r,t,x,g,.8);const[m,M]=Ps.junctionLantern.at,y=Math.max(.14,Sc(m,M)+.055-h0(m,M));ii(e,o,m,M,Ps.junctionLantern.height,y);for(const S of En.westStripTrees.items){const[b,z]=S.at,P=Sc(b,z);S.kind==="palm"?Pn(s,a,r,t,b,z,9.4*S.scale,16,P):An(n,r,t,b,z,5.8*S.scale,2.5*S.scale,.26,.64,.19,4,P)}for(const[S,b]of[[10,24],[32,46],[54,68],[82,95]])ua(c,n,r,t,[qn(S,3.65),qn(b,3.65)],.55,.65,!1,0,.16,.38,Sc)}{const p=o(e.plaster),v=o(e.base.timberDark),f=o(e.base.ironBlack),i=-42.75,u=-41.25,h=7.75,[w,x]=_e(0,0),[g,m]=_e(0,-1),M=Math.hypot(g-w,m-x)||1,y=(g-w)/M,S=(m-x)/M,b=(E,G)=>{const C=Math.abs(G-E),q=[],_=Math.max(2,Math.round(C/4));for(let N=0;N<=_;N++)q.push(_e(n0(E,G,N/_),h));Ls(c,r,t,q,1.04,3.65,!1,0,.1,.42,0);const L=E+.4,W=G-.4;if(W<=L)return;const U=Math.max(2,Math.round((W-L)/1.18)+1);for(let N=0;N<U;N++){const V=U>1?N/(U-1):.5,$=n0(L,W,V),X=N===0||N===U-1,s0=X?.04:k(t,0,.16),[e0,f0]=_e($,h+s0),y0=5.1+.55*Math.sin($*.14+.5)+.32*Math.cos($*.33)+k(t,-.28,.34),R0=Math.max(4.35,Math.min(6.1,y0)),L0=X?.6:k(t,.6,.7);Wh(c,r,t,e0,f0,R0,L0,y,S)}};b(-98,i-.38),b(u+.38,-11.2);{const E=_e(i,h),G=_e(u,h),C=G[0]-E[0],q=G[1]-E[1],_=Math.hypot(C,q)||1,L=C/_,W=q/_,B=_e((i+u)*.5,h),U=h0(B[0],B[1]);for(const V of[i-.18,u+.18]){const[$,X]=_e(V,h-.1),s0=h0($,X);Ae(p,$,X,L,W,-.18,.18,-.2,.2,s0-.16,s0+2.28),Ae(p,$,X,L,W,-.22,.22,-.24,.24,s0+2.28,s0+2.36)}const N=9;for(let V=0;V<N;V++){const $=n0(-_*.48,_*.48,V/N),X=n0(-_*.48,_*.48,(V+.86)/N);Ae(v,B[0],B[1],L,W,$,X,-.028,.028,U+.05,U+2.02)}Ae(v,B[0],B[1],L,W,-_*.49,_*.49,-.045,.045,U+.35,U+.47),Ae(v,B[0],B[1],L,W,-_*.49,_*.49,-.045,.045,U+1.56,U+1.68),Ae(f,B[0],B[1],L,W,_*.34,_*.46,-.06,.06,U+1.02,U+1.12)}const z=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[E,G,C,q]of z)qh(n,r,t,E,G,C,q,.34);for(const E of En.eastRoadTrees.items.slice(0,4)){const[G,C]=E.at;An(n,r,t,G,C,9.2*E.scale,3.1*E.scale,.22,.52,.24,5)}const[P,T]=[-100.4,-70.6];Pn(s,a,r,t,P,T,11.2,18,h0(P,T)+.195);const[R,D]=_e(2.6,-5.6),[A,I]=_e(8.2,-4.4);Pn(s,a,r,t,R,D,11.8,18),Pn(s,a,r,t,A,I,10.6,16)}{const p=So.parterre.corners,[v,f,i,u]=p,h=(v[0]+f[0]+i[0]+u[0])/4,w=(v[1]+f[1]+i[1]+u[1])/4,x=f[0]-v[0],g=f[1]-v[1],m=Math.hypot(x,g)||1,M=x/m,y=g/m,S=u[0]-v[0],b=u[1]-v[1],z=Math.hypot(S,b)||1,P=S/z,T=b/z,R=m*.5,D=z*.5,A=(F0,H)=>[h+M*F0+P*H,w+y*F0+T*H],I=So.parterre.hedge.inset,E=R-I,G=D-I;ua(c,n,r,t,[A(-E,-G),A(E,-G),A(E,G),A(-E,G)],.55,.65,!0,.04,.14,.36);const[C,q]=So.parterre.fountain.centre;ri(c,r,t,C,q,So.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const F0 of[-1,1])for(const H of[-1,1]){const O=[A(F0*(E-1.15),H*(G-1.25)),A(F0*.9,H*(G-1.25)),A(F0*.9,H*3.8),A(F0*(E-1.15),H*1.6)];ua(c,n,r,t,O,.32,.44,!0,.04,.14,.38);const[Q,p0]=A(F0*(E-2),H*(G-2.3));l.shrub(l0(Q,h0(Q,p0)-.1,p0),F0*2+H,.52,.55,1.68)}const[_,L]=So.parterre.nwCorner.topiaryAt,W=h0(_,L);G0(n,l0(_,W-.14,L),l0(_,W+.55,L),.13,.1,8),G0(c,l0(_,W+.42,L),l0(_,W+1.38,L),.56,.54,12);for(let F0=0;F0<18;F0++){const H=F0/18*Math.PI*2,O=W+.48+F0%3*.32;Na(n,r,t,l0(_,O,L),l0(Math.cos(H),.25,Math.sin(H)).normalize(),.52,.22,.12,4,.12,.34)}const[B,U]=So.parterre.nwCorner.yuccaAt;zc(n,r,t,B,U,.72);const N=.18;Ls(c,r,t,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,N,.12,.38,2),Ls(c,r,t,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,N,.12,.38,2);for(const F0 of En.southEnd.plants){const[H,O]=F0.at;F0.kind==="norfolk_pine"?Gh(n,c,r,t,H,O,13.5):F0.kind==="fan_palm"?_s(s,a,r,t,H,O,F0.scale,N):F0.kind==="bird_of_paradise"?js(a,r,t,H,O,F0.scale*1.12,N):Pn(s,a,r,t,H,O,9.2*F0.scale,16,h0(H,O)+N)}js(a,r,t,-47.4,32.2,1.18,N),js(a,r,t,-48.6,33.3,1.05,N),_s(s,a,r,t,-49.7,33.6,.88,N),_s(s,a,r,t,-55.4,34.6,.86,N),zc(n,r,t,-47,32.5,.78,N);const X=So.courtyard;An(n,r,t,X.shadeTree.at[0],X.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),Pn(s,a,r,t,X.officePalm.at[0],X.officePalm.at[1],10.6,16);for(const F0 of X.southPalms)_s(s,a,r,t,F0.at[0],F0.at[1],F0.scale);const[s0,e0]=He.binYard.front,f0=e0[0]-s0[0],y0=e0[1]-s0[1],R0=Math.hypot(f0,y0)||1,L0=f0/R0,st=y0/R0,v0=-.8547,Z0=.5191,it=(F0,H)=>[s0[0]+L0*F0+v0*H,s0[1]+st*F0+Z0*H],E0=h0((s0[0]+e0[0])*.5,(s0[1]+e0[1])*.5),x0=E0+2.72;for(const[F0,H]of[[3.75,.34],[10.4,-.32]]){const[O,Q]=it(F0,H),[p0,J]=it(F0+.15,H*.6),[d0,w0]=it(F0+.3,.02),M0=l0(O,h0(O,Q)-.16,Q),b0=l0(p0,E0+1.35,J),S0=l0(d0,x0+.12,w0);lo(n,[M0,b0,S0],[.09,.068,.05],10,2)}{const[H,O]=it(.25,.04);let Q=l0(H,x0+.12,O);for(let p0=1;p0<=12;p0++){const J=n0(.25,13.85,p0/12),[d0,w0]=it(J,.05+.08*Math.sin(J*1.1)),M0=l0(d0,x0+.12+.07*Math.cos(J*1.4),w0);G0(n,Q,M0,.042,.034,6),Q=M0}}const lt=36;for(let F0=0;F0<lt;F0++){const H=F0/(lt-1),O=n0(.28,13.82,H),[Q,p0]=it(O,.1+.07*Math.sin(O*1.35)),J=Math.exp(-Math.pow((O-4.8)/2.6,2))*.14,d0=.8+.15*Math.sin(O*.85+.3)+.1*Math.cos(O*1.95-.6)+J+k(t,-.05,.05),w0=Math.max(.62,Math.min(1.12,d0)),M0=k(t,.44,.62);Cs(c,Q+v0*.06,x0+w0*.36,p0+Z0*.06,.34,w0*.42,.34,8,5);for(let S0=0;S0<32;S0++){const D0=S0*2.39996+t()*.45,Q0=k(t,-.12,.96),O0=Math.cos(Q0),ot=l0(Math.cos(D0)*O0,Math.sin(Q0),Math.sin(D0)*O0),mt=k(t,-.34,.34),j0=k(t,-.32,M0*.82),ct=k(t,.02,w0*.92),bt=l0(Q+L0*mt+v0*j0,x0+ct,p0+st*mt+Z0*j0),qt=S0%6===0,Gt=qt?k(t,.12,.17):k(t,.14,.2);Re(r,bt,ot,Gt,Gt*k(t,.62,.78),k(t,-1.3,1.3),Gt*.13,qt?k(t,1.06,1.44):k(t,.22,.62))}const b0=.44+.08*Math.sin(O*1.4+.9)+k(t,-.05,.06);for(let S0=0;S0<16;S0++){const D0=(S0+k(t,.05,.95))/16,Q0=-D0*b0,O0=n0(.4,.16,D0)+k(t,-.05,.07),ot=k(t,-.26,.26),mt=l0(Q+L0*ot+v0*O0,x0+.14+Q0,p0+st*ot+Z0*O0),j0=l0(v0*k(t,.32,.78)+L0*k(t,-.45,.45),k(t,-.96,-.22),Z0*k(t,.32,.78)+st*k(t,-.45,.45)),ct=S0%6===1,bt=ct?k(t,.11,.16):k(t,.13,.19);Re(r,mt,j0,bt,bt*k(t,.6,.76),k(t,-1.1,1.1),bt*.13,ct?k(t,1.06,1.44):k(t,.22,.6))}for(let S0=0;S0<7;S0++){const D0=(S0+.5)/7,Q0=l0(Q-v0*k(t,.18,.36)+L0*k(t,-.22,.22),x0+.14-D0*.36,p0-Z0*k(t,.18,.36)+st*k(t,-.22,.22)),O0=l0(-v0*.55+L0*k(t,-.35,.35),k(t,-.75,.15),-Z0*.55+st*k(t,-.35,.35)),ot=S0===0,mt=k(t,.13,.19);Re(r,Q0,O0,mt,mt*.68,k(t,-1,1),mt*.12,ot?k(t,1.08,1.42):k(t,.24,.56))}}const X0=He.binStoreDetails.front.shrub;ua(c,n,r,t,[it(X0.from,.48),it(X0.to,.48)],X0.depth,X0.height,!1,0,.12,.34);const C0=He.binStoreDetails.front.planter,[J0,K0]=it(C0.t,.375);l.shrub(l0(J0,E0+.42,K0),9.1,C0.plantHeight,.42,1.24)}{const[p,v]=xo.barriers;hi(e,o,p.pivot,p.restPost,0),p.bollard&&li(e,o,p.bollard[0],p.bollard[1],.87),hi(e,o,v.pivot,v.restPost,68);const[f,i]=_o.lantern.at;ii(e,o,f,i,3.55,.05);{const C0=Tn.frame.origin,J0=Tn.frame.toward,K0=Ht(C0,[J0[0]-C0[0],J0[1]-C0[1]]),F0=(H,O)=>o0(K0,H,1.25);Ls(c,r,t,[F0(.85),F0(3.55),F0(6.2)],.54,.72,!1,.58,.14,.38,0)}{const C0=_o.juanGrisMouth.planter,[J0,K0]=C0.at,F0=h0(J0,K0);l.climber(l0(J0,F0+C0.height-.12,K0),l0(J0-.15,F0+1.05,K0-.1),l0(J0-.42,F0+1.78,K0-.2),1.26);for(let H=0;H<26;H++){const O=H/26,Q=l0(J0-O*.48+k(t,-.18,.18),F0+C0.height+.16+O*1.18,K0-O*.22+k(t,-.12,.18)),p0=l0(k(t,-.6,.6),k(t,-.35,.75),k(t,.2,.9)),J=H%4===0,d0=J?k(t,.11,.16):k(t,.12,.18);Re(r,Q,p0,d0,d0*.68,k(t,-1.1,1.1),.02,J?k(t,1.06,1.44):k(t,.24,.58))}}{An(n,r,t,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const C0=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[J0,K0]=_o.juanGrisMouth.plaque.face;for(let H=0;H+1<C0.length;H++){const O=C0[H],Q=C0[H+1],p0=4;for(let J=0;J<p0;J++){const d0=(J+.5)/p0,w0=n0(O[0],Q[0],d0)-J0*.14,M0=n0(O[1],Q[1],d0)-K0*.14,b0=h0(w0,M0)+1.96;Cs(c,w0,b0+.18,M0,.28,.22,.28,7,4);for(let S0=0;S0<19;S0++){const D0=S0%4===0,Q0=l0(w0+k(t,-.35,.35)+J0*k(t,-.22,.28),b0+k(t,-.22,.52),M0+k(t,-.35,.35)+K0*k(t,-.22,.28)),O0=l0(J0*k(t,-.2,.85)+k(t,-.4,.4),k(t,-.45,.85),K0*k(t,-.2,.85)+k(t,-.4,.4)),ot=D0?k(t,.12,.17):k(t,.13,.2);Re(r,Q0,O0,ot,ot*.7,k(t,-1.2,1.2),ot*.12,D0?k(t,1.06,1.44):k(t,.22,.6))}}}const F0=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[H,O,Q]of F0)Pn(s,a,r,t,H,O,Q,16);An(n,r,t,-118.2,-66,4.9,2.2,.22,.56,.18,5),An(n,r,t,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const u=.195,h=.22;for(const C0 of _o.planting){const[J0,K0]=C0.at;C0.kind==="bird_of_paradise"?js(a,r,t,J0,K0,C0.scale,u):C0.kind==="cycad"?_s(s,a,r,t,J0,K0,C0.scale*.65,u):C0.kind==="feathery_tree"?An(n,r,t,J0,K0,5.4*C0.scale,2.3*C0.scale,.32,.68,.17,4,h0(J0,K0)+u):C0.kind==="bougainvillea"&&l.shrub(l0(J0,h0(J0,K0)+h-.04,K0),J0,1.2*C0.scale,.85*C0.scale,1.28)}{const C0=Ri.surfaces.find(H=>H.id==="picasso-entry-planter"),J0=(C0==null?void 0:C0.outline)??[],K0=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],F0=o(e.base.bark);for(const[H,O,Q]of K0){const p0=h0(H,O)+h;Cs(F0,H,p0+.02,O,Q*.92,.075,Q*.92,8,4),Cs(c,H,p0+Q*.32,O,Q*.72,Q*.42,Q*.72,8,5);for(let J=0;J<22;J++){const d0=J*2.39996+t()*.5,w0=Q*k(t,.1,.95),M0=p0+k(t,.05,Q*.88),b0=l0(H+Math.cos(d0)*w0,M0,O+Math.sin(d0)*w0),S0=l0(Math.cos(d0)*k(t,.35,.95),k(t,.25,.95),Math.sin(d0)*k(t,.35,.95)),D0=J%5===0,Q0=D0?k(t,.09,.14):k(t,.11,.18);Re(r,b0,S0,Q0,Q0*.72,k(t,-1.1,1.1),.02,D0?k(t,1.08,1.44):k(t,.16,.56))}}for(const[H,O]of J0){const Q=n0(H,-112,.28),p0=n0(O,-64.3,.28);if(Math.hypot(Q- -111.8,p0- -64.1)<.42)continue;const J=h0(Q,p0)+h;for(let d0=0;d0<8;d0++){const w0=d0*2.39996+t()*.4,M0=l0(Q+Math.cos(w0)*.14,J+k(t,.04,.18),p0+Math.sin(w0)*.14),b0=l0(Math.cos(w0)*.7,k(t,.3,.9),Math.sin(w0)*.7),S0=k(t,.1,.16);Re(r,M0,b0,S0,S0*.7,k(t,-1,1),.018,d0===0?k(t,1.1,1.42):k(t,.18,.54))}}}for(const C0 of Hi)_h(e,o,C0);const[w,x]=xo.southRow.points,g=Ht(w,[x[0]-w[0],x[1]-w[1]]),[m,M]=o0(g,6.35,2.05);Bh(e,o,m,M,-g.cx,-g.cz);const[y,S]=o0(g,-1.55,1.85);li(e,o,y,S,.87);const[b,z]=So.parterre.nwCorner.benchAt;Lh(e,o,b,z,-.85,.52);const[P,T]=So.parterre.nwCorner.signAt;jh(e,o,P,T,-.52,-.85);const[R,D]=He.binYard.front,A=D[0]-R[0],I=D[1]-R[1],E=Math.hypot(A,I)||1,G=A/E,C=I/E,q=He.frame.east,_=h0((R[0]+D[0])*.5,(R[1]+D[1])*.5)+.02,L=He.binStoreDetails.containers,[W,B,U]=L.size;for(let C0=0;C0<L.count;C0++){const J0=n0(L.from,L.to,C0/Math.max(1,L.count-1)),K0=R[0]+G*J0+q[0]*L.inward,F0=R[1]+C*J0+q[1]*L.inward;pa(e.yellowBin,e,o,K0,F0,G,C,W,B,U,_)}{const C0=o(e.base.ironBlack),J0=o(e.base.ceramicWhite),K0=He.binStoreDetails.inside.lantern,F0=-11.5+K0.fromNorthWall,[H,O]=_e(F0,-.14),[Q,p0]=_e(F0,-.14-K0.out),J=Math.min(_+K0.y,_+2.35);Ae(C0,H,O,G,C,-.05,.05,-.02,.02,J-.34,J+.08),G0(C0,l0(H,J,O),l0(Q,J,p0),.018,.016,6),G0(C0,l0(H,J-.3,O),l0(n0(H,Q,.72),J,n0(O,p0,.72)),.013,.012,5),G0(C0,l0(Q,J,p0),l0(Q,J+.08,p0),.04,.1,6),G0(J0,l0(Q,J+.08,p0),l0(Q,J+.32,p0),.1,.15,6),G0(C0,l0(Q,J+.32,p0),l0(Q,J+.48,p0),.19,.02,6)}const N=[-34.24,9.81],V=[-5.33,43.75],$=Math.hypot(V[0]-N[0],V[1]-N[1])||1,X=(V[0]-N[0])/$,s0=(V[1]-N[1])/$,e0=-s0,f0=X,y0=(C0,J0)=>[N[0]+X*C0+e0*J0,N[1]+s0*C0+f0*J0];for(const C0 of[17.4,19.3]){const[J0,K0]=y0(C0,1.05);Ch(e,o,J0,K0,e0,f0)}const[R0,L0]=y0(21.4,1);pa(e.disabledBlue,e,o,R0,L0,X,s0,1.32,1.04,1.44);const[st,v0]=y0(23.1,1);pa(e.yellowBin,e,o,st,v0,X,s0,1.32,1.04,1.44);const[Z0,it,E0]=q1.containers.size,x0=Math.atan2(49.6-48.9,-6.6- -8),lt=Math.cos(x0),X0=Math.sin(x0);for(const[C0,J0]of q1.containers.centres)pa(e.greyBin,e,o,C0,J0,lt,X0,Z0,it,E0);{const[C0,J0]=Bc,K0=h0(C0,J0),F0=o(e.blueBollard),H=o(e.base.ironBlack);Va(H,C0,K0,J0,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const O=.78,Q=.136;Va(F0,C0,K0,J0,[[Q,.015],[Q,O*.36],[Q,O*.52],[Q,O*.64],[Q,O*.8],[Q,O-.048],[Q*.94,O-.024],[Q*.72,O-.008],[Q*.36,O],[0,O+.004]],20,1,O);const p0=_n.eastTerrace.ring,J=p0[3],d0=p0[4],w0=d0[0]-J[0],M0=d0[1]-J[1],b0=Math.hypot(w0,M0)||1,S0=w0/b0,D0=M0/b0,Q0=-D0,O0=S0,ot=(h0(J[0],J[1])+h0(d0[0],d0[1]))*.5,mt=ot+3.6,j0=[.81,.84,.87,.9,.93,.955,.98];for(let t0=0;t0<j0.length;t0++){const T0=j0[t0],B0=J[0]+w0*T0+Q0*1.45,N0=J[1]+M0*T0+O0*1.45,ft=l0(B0,mt+k(t,.05,.28),N0),rt=k(t,.85,1.55),Ft=k(t,.25,.82),ge=k(t,-.4,.4),we=l0(B0+Q0*rt*.52+S0*ge*.5,ft.y-Ft*.32,N0+O0*rt*.52+D0*ge*.5),ze=l0(B0+Q0*rt+S0*ge,Math.max(ot+2.65,ft.y-Ft),N0+O0*rt+D0*ge);lo(n,[ft,we,ze],[.016,.01,.005],6,2);for(let Wt=0;Wt<18;Wt++){const $t=.16+.84*(Wt/17),ie=$t<.5?ft.clone().lerp(we,$t*2):we.clone().lerp(ze,($t-.5)*2),de=Wt%2===0?1:-1,Te=l0(Q0*k(t,.45,.9)+S0*de*k(t,.25,.72),k(t,-.75,.15),O0*k(t,.45,.9)+D0*de*k(t,.25,.72)),We=k(t,.12,.19);Re(r,ie,Te,We,We*k(t,.24,.34),k(t,-.9,.9),.014,k(t,.34,.68))}}{const t0=J[0]+w0*.68-Q0*2.8,T0=J[1]+M0*.68-O0*2.8;An(n,r,t,t0,T0,7.6,2.5,.1,.34,.24,5)}const ct=Gc.points,bt=ct[1],qt=ct[2],Gt=qt[0]-bt[0],Vt=qt[1]-bt[1],Y0=Math.hypot(Gt,Vt)||1,ht=Gt/Y0,pt=Vt/Y0,ut=pt,vt=-ht,It=1.95;for(let t0=0;t0<12;t0++){const T0=n0(.42,.94,t0/11),B0=bt[0]+Gt*T0-ut*.48,N0=bt[1]+Vt*T0-vt*.48,rt=h0(B0,N0)+It,Ft=k(t,.32,.86),ge=l0(B0+ut*.26,rt+Ft*.55,N0+vt*.26);G0(n,l0(B0,rt-.5,N0),ge,.022,.01,5);for(let we=0;we<14;we++){const ze=we*2.39996+t()*.5,Wt=l0(B0+ht*k(t,-.35,.35)+ut*k(t,-.05,.42),rt+k(t,-.04,Ft),N0+pt*k(t,-.35,.35)+vt*k(t,-.05,.42)),$t=l0(ut*k(t,.2,.85)+ht*Math.cos(ze)*.55,k(t,.15,.95),vt*k(t,.2,.85)+pt*Math.cos(ze)*.55),ie=we===0&&t0%2===0,de=k(t,.11,.18);Re(r,Wt,$t,de,de*k(t,.42,.64),k(t,-1,1),.018,ie?k(t,1.08,1.42):k(t,.18,.58))}}}}}function Nh(e,o){const t=new mo;t.name="X3";const n=Ih(e),s=new Map;function a(c){let r=s.get(c);return r||(r=new Ct,s.set(c,r)),r}Ph(n,a,o),Sh(n,a),Fh(n,a);for(const[c,r]of s){if(r.vertexCount===0)continue;const l=new Yt(r.build(),c);l.receiveShadow=!0,l.castShadow=c!==o&&c!==n.asphalt&&c!==n.asphaltStripe&&c!==n.disabledBlue&&c!==n.laneConcrete&&c!==n.gravel&&c!==n.sea&&c!==n.castIronGrate&&c.name!=="x3-plaster-clean",l.name="X3-"+(c.name||"mesh"),t.add(l)}return t}function Vh(e,o){const t=xt(2446),n=o(e.bark),s=o(At({key:"e1-garden",params:{side:Xo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),a=Qa(t,.65,(f,i,u,h,w)=>G0(n,f,i,u,h,w),(f,i,u,h,w,x,g)=>{const m=new a0(-Math.sin(i),0,Math.cos(i)).multiplyScalar(h*.5),M=f.clone().add(new a0(Math.cos(i)*u,w-x,Math.sin(i)*u)),y=f.clone().lerp(M,.48);y.y+=x*.26,s.seed=g,s.quad(pe(f),pe(y.clone().add(m)),pe(M),pe(y.sub(m)))}),{pollardedTree:c,floweringShrub:r,lantern:l}=Ps.furtherNorthLawn,d=jt(c.s,c.o,ne+1.78);G0(n,jt(c.s,c.o,ne),d,.21,.16,9);for(let f=0;f<7;f++){const i=jt(c.s+.48*Math.cos(f*2.4),c.o+.46*Math.sin(f*2.4),ne+2.25+t()*.44);G0(n,d,i,.11,.064,8),a.shrub(i,f,.42,.21)}a.shrub(jt(r.s,r.o,ne),r.s,r.height,r.radius,1.2);for(const f of[-1,1])a.climber(jt(104.2+f*.83,-4.35,ne),jt(104.2+f*.76,-4.38,1.43),jt(104.2+f*1.63,-4.39,1.83),1.25);const p=o(e.ironGreen);G0(p,jt(l.s,l.o,ne),jt(l.s,l.o,l.height+ne),.048,.033,10),G0(p,jt(l.s,l.o,l.height+ne),jt(l.s,l.o,l.height+ne+.08),.09,.2,8),G0(o(e.ceramicWhite),jt(l.s,l.o,l.height+ne+.08),jt(l.s,l.o,l.height+ne+.35),.15,.21,8),G0(p,jt(l.s,l.o,l.height+ne+.35),jt(l.s,l.o,l.height+ne+.55),.26,.017,8);const v=o(e.timberGreen);for(const f of Ps.candelabraCacti.items){const i=jt(f.s,f.o,.88);G0(n,jt(f.s,f.o,-.36),i,f.trunkRadius,f.trunkRadius*.68,9);for(let u=0;u<22;u++){const h=u*2.4,w=(.12+.32*t())*f.spread,x=f.s+Math.cos(h)*w,g=f.o+Math.sin(h)*w*.68,m=jt(x,g,1.5+t()*.61),M=jt(x,g,f.height-.9*t());G0(v,i,m,.105,.086,6),G0(v,m,M,.091,.045,6);const y=jt(x+.19*Math.cos(h),g+.19*Math.sin(h),m.y+.35);G0(v,m,y,.071,.056,6),G0(v,y,jt(x+.19*Math.cos(h),g+.19*Math.sin(h),M.y-.26),.055,.027,6)}}return a}function Uh(e,o){const t=new mo;t.name="E1";const n=new Map;function s(u){return n.has(u)||n.set(u,new Ct),n.get(u)}function a(u,h,w){const[x,g]=re(u,h);return[x,w,g]}function c(u,h,w,x,g,m,M,y=M){uo(s(u),[a(h,x,M),a(h,g,M),a(w,g,y),a(w,x,y)],0,m)}const r=s(o),l=[[Ks,0],[Ks+.5,-.012],[90.8,-.012],[93.1,ne-.014],[c1,ne-.014]];for(let u=1;u<l.length;u++){const[h,w]=l[u-1],[x,g]=l[u];r.quad(a(h,-6,0),a(h,-5,w),a(x,-5,g),a(x,-6,0)),r.quad(a(h,-5,w),a(h,2,w),a(x,2,g),a(x,-5,g)),r.quad(a(h,2,w),a(h,3,0),a(x,3,0),a(x,2,g))}c(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const d=M2();c(d,Ks,S1,-.95,.95,-.4,0),c(d,S1,W1,z1,.95,-.4,0,ne);for(const[u,h]of[S1,ps[1],ps[0]].entries()){const w=[ps[1],ps[0],W1][u],x=Us((h+w)/2,-.4);c(e.stucco,h,w,-.95,z1,-.4,x-.032);const g=u===2?w:w-.085;c(d,h,g,-.95,z1,x-.032,x),g<w&&c(e.junctionStone,g,w,-.95,z1,x-.032,x)}c(d,W1,96.6,-.95,.95,-.4,ne),c(d,94.6,96.6,-2,-.95,-.4,ne),c(d,96.6,c1,-.95,.95,-.4,ne),c(e.lawn,96.6,110.75,-4.8,-.95,-.4,ne);const p=rc.gardenWall;c(e.stucco,...Bs(p.s),-4.76,-4.54,-.4,ne+p.heightStart,ne+p.heightEnd),c(e.stucco,...Bs(p.s),-4.23,-4.07,-.4,ne+.15,ne+.38),c(e.stucco,Ks,78.2,1.25,1.45,-.4,1.85),c(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Us(93,.6));for(const u of[83.5,90]){c(e.timberDark,u-.47,u+.47,1.2,1.26,0,1.89);for(let h=0;h<8;h++)c(e.timber,u-.45+h*.114,u-.344+h*.114,1.18,1.21,.02,1.86)}for(let u=0;u<24;u++){const h=p.door.s-.575+u*.048,w=x=>Math.sqrt(Math.max(0,x*x-(h+.024-p.door.s)**2));c(e.painted,h,h+.048,-4.55,-4.46,ne,ne+1.58+w(.58)),Math.abs(h+.024-p.door.s)<.46&&c(e.timberDark,h,h+.047,-4.47,-4.44,ne,ne+1.49+w(.46))}const v=Vh(e,s);for(const u of Ei.planters){const[h,w]=u.s;if(h<71||w>c1)continue;const[x,g]=[...u.o].sort((y,S)=>y-S),m=y=>Math.max(Us(y,x),Us(y,g),Us(y,.5))+u.height,M=[h,S1,...ps.slice().reverse(),w].filter(y=>y>=h&&y<=w);for(let y=1;y<M.length;y++){const S=M[y-1],b=M[y];c(e.painted,S,b,x,g,-.4,m(S),m(b));const z=Math.min(.055,(g-x)*.2);c(e.soil,S+.025,b-.025,x+z,g-z,-.38,m(S)+.006,m(b)+.006);const P=u.height>.3||u.id==="cervantes-alberto-corner-bed";P&&u.coping!=="brick"&&c(e.foliageCore,S+.008,b-.008,x+.074,g-.074,Math.min(m(S),m(b)),m(S)+.89,m(b)+.89);const T=Math.ceil((b-S)/.5);for(let R=0;R<T;R++){const D=(R+.5)/T,A=S+(b-S)*D,I=jt(A,(x+g)/2,m(S)*(1-D)+m(b)*D);v.shrub(I,A,u.coping==="brick"?.36:P?1.16:.44,Math.min(.315,(g-x)*.4),P?0:1.25)}}u.coping==="brick"&&c(e.terracotta,h,w,x-.015,x+.135,m(h),m(h)+.038)}const f=rc.seatPillar;c(e.stucco,...Bs(f.s),-1.8,-.95,-.4,ne+f.seatHeight),c(e.stucco,...Bs(f.s),-1.8,-1.37,ne+f.seatHeight,ne+f.pillarHeight),c(e.stucco,118.56,119.29,-1.8,-1.37,ne+f.pillarHeight,ne+f.crestHeight),c(e.painted,119.4,119.426,-1.753,-1.412,ne+.54,ne+1.28),c(e.coping,119.426,119.431,-1.723,-1.442,ne+.57,ne+1.25),c(e.ceramicBlue,118.82,119.03,-1.37,-1.346,ne+1.15,ne+1.36);const i=rc.brickSteps;for(let u=0;u<i.risers;u++){const h=-.95-u*.28,w=ne+i.totalRise*(u+1)/i.risers;c(e.painted,...Bs(i.s),h-.28,h,-.4,w-.036);for(let x=0;x<6;x++){const g=i.s[0]+x*.126;c(e.terracotta,g,g+.124,h-.28,h+.015,w-.036,w)}}c(e.terracotta,...Bs(i.s),-2.18,-1.79,-.4,ne+i.totalRise);for(const[u,h]of n){const w=new Yt(h.build(),u);w.receiveShadow=!0,w.castShadow=u!==o,w.name="E1-"+u.name,t.add(w)}return t.add(Nh(e,o)),t}function Bs(e){return[e[0],e[1]]}function Hh({x0:e,x1:o,z0:t,z1:n}){const[s,a]=re(71.7,-6),[c,r]=re(123,-6),[l,d]=re(123,3),[p,v]=re(71.7,3),f=Math.min(n,io.z1),i=new Yn([[e,-n],[e,-t],[-118,-t],[c,-r],[s,-a],[p,-v],[l,-d],[-84,-34],[-84,-f],[o,-f],[o,-n]].map(([u,h])=>new Ce(u,h)));return new ul(i).rotateX(-Math.PI/2)}function $h(e){const o=new mo;o.name="D2";const t=At({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function s(g){return n.has(g)||n.set(g,new Ct),n.get(g)}function a(g,m,M=On(g)){const[y,S]=ys(g,m);return[y,M,S]}const c=[[-70,2],[-2,2],[...$n(...re(2,-1.03))],[...$n(...re(2,1.03))],[2,6.49],[44,6.49],[...$n(...yn(0,-1))],[...$n(...yn(0,1))],[...$n(...yn(0,3.6))],[51,2],[105,2]];for(let g=1;g<c.length;g++){const[m,M]=c[g-1],[y,S]=c[g];s(t).quadUV(a(m,-2.4),a(y,-2.4),a(y,S),a(m,M),[m,-2.4],[y,-2.4],[y,S],[m,M]),s(e.stucco).quad(a(m,M),a(y,S),a(y,S,0),a(m,M,0))}function r(g,m,M,y,S,b,z){const[P,T]=ys((m+M)/2,(y+S)/2);s(g).obox(P,T,Ra.ax,Ra.az,M-m,S-y,b,z)}for(let g=-70;g<105;g++){const m=On(g);r(e.painted,g,g+1,-2.46,-2.19,0,m+.12),r(e.stucco,g,g+1,-2.65,-2.4,m+.1,m+.42),r(e.foliageCore,g,g+1,-3.8,-2.36+.035*Math.sin(g*2),m+.4,m+1.96+.05*Math.sin(g))}const l=xt(2269),d=new rr(new Ko(1,1),e.foliageCore,352),p=new pl;for(let g=0;g<16;g++){const m=-64+g*11+l()*3,M=6+l()*5;r(e.bark,m-.17,m+.17,-5.78,-5.44,0,M);for(let y=0;y<22;y++){const S=y*2.4,[b,z]=ys(m+Math.min(2.4,y*.23)*Math.sin(S),-5.6+Math.min(2.4,y*.23)*Math.cos(S));p.position.set(b,M-1.6+l()*3.6,z),p.scale.set(1.1+l(),1.35+l()*1.7,1.1+l()),p.rotation.set(.22*l(),S,.33*l()),p.updateMatrix(),d.setMatrixAt(g*22+y,p.matrix)}}d.name="D2-west-screen",d.castShadow=d.receiveShadow=!0,o.add(d);for(const[g,m]of[[-160,-24],[50,180]])s(e.lawn).quad(a(g,-35,-.12),a(m,-35,-.12),a(m,48,-.12),a(g,48,-.12));for(const[g,m]of[[-70,-2],[51,105]])s(e.lawn).quad(a(g,2),a(m,2),a(m,6.5),a(g,6.5));for(const g of[-69,103])r(e.lawn,g-1,g+1,2,14,0,.78),r(e.foliageCore,g-1,g+1,2,14,.79,2.55);for(let g=2;g<44;g++){const m=On(g);if(r(e.painted,g,g+1,6.46,6.58,0,m+.1),g>=3&&g<40){const M=y=>On(y)-.23*$e((35.5-y)/16,0,1);uo(s(e.lawn),[a(g,6.58,m+.04),a(g+1,6.58,On(g+1)+.04),a(g+1,9.1,M(g+1)),a(g,9.1,M(g))],0,0)}}for(const[g,m]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[M]=$n(g,m),y=6.78,S=On(M);r(e.stucco,M-.14,M+.14,y-.14,y+.14,S-.04,S+.052);const b=(z,P,T,R)=>r(z,M-P,M+P,y-P,y+P,S+T,S+R);b(e.ironBlack,.1,0,.29),b(e.ironBlack,.049,.27,2.65),b(e.ironBlack,.17,2.65,2.72),b(e.lanternPane,.135,2.72,3.09);for(const z of[-.14,.14])for(const P of[-.14,.14])r(e.ironBlack,M+z-.013,M+z+.013,y+P-.013,y+P+.013,S+2.72,S+3.09);b(e.ironBlack,.2,3.09,3.15),b(e.ironBlack,.13,3.15,3.2)}for(const g of[-1,1]){const m=(P,T,R)=>{const[D,A]=re(P,T*g);return[D,R,A]},M=g<0?-2:2,y=m(2,1.08,.87),S=m(6.4,1.1,.94),b=a(M,6.49,.89),z=a(M,2,.87);if(g>0){const P=m(6.4,2.22,.938);uo(s(e.lawn),[y,b,P,S],0,0)}else uo(s(e.lawn),[z,y,S,b],0,0)}const[v,f]=Ln,i=s(v2());function u(g,m,M=Xi(g,m)){const[y,S]=yn(g,m);return[y,M,S]}const h=s(e.painted),w=s(wr()),x=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let g=1;g<x.length;g++){const m=x[g-1],M=x[g],y=Ga(m),S=Ga(M);if(i.quadUV(u(y,m),u(S,M),u(f,M),u(f,m),[y,m],[S,M],[f,M],[f,m]),M<=3.6){const b=(z,P)=>u(z,P,.88-.001*z);w.quad(b(f1,m),b(f1,M),b(S,M),g===1?b(S,M):b(y,m))}for(const[b,z]of[[y-.1,S-.1],[f,f]]){const P=(T,R)=>u(T,R,.93);h.quad(P(b,m),P(z,M),P(z+.1,M),P(b+.1,m)),h.quad(u(b,m,0),u(z,M,0),P(z,M),P(b,m)),h.quad(P(b+.1,m),P(z+.1,M),u(z+.1,M,0),u(b+.1,m,0)),g===1&&h.quad(u(b,m,0),P(b,m),P(b+.1,m),u(b+.1,m,0)),g===x.length-1&&h.quad(P(z,M),u(z,M,0),u(z+.1,M,0),P(z+.1,M))}}uo(s(e.lawn),[u(0,5.3,.41),u(0,10,.41),u(2.9,10,.41),u(2.9,5.3,.41)],0,0),uo(s(e.lawn),[u(0,3.6,.83),u(0,5.3,.83),u(v-.1,5.3,.83),u(v-.1,3.6,.83)],0,0),s(e.stucco).quad(u(v,5.3),u(v,5.3,0),u(f,5.3,0),u(f,5.3)),w.quad(u(0,3.6,.88),u(0,3.6,0),u(v-.1,3.6,0),u(v-.1,3.6,.88)),w.quad(u(0,1,0),u(0,3.6,0),u(0,3.6,.88),u(0,1,.88));for(const[g,m]of n){const M=new Yt(m.build(),g);M.name="D2-"+g.name,M.receiveShadow=!0,M.castShadow=g!==t&&m!==i,o.add(M)}return o}function Oh(e,o,t,n){const s=e.outline,a=s.length;function c(g,m){return s.map(([M,y],S)=>{const b=s[(S+a-1)%a],z=s[(S+1)%a],[P,T]=Rn(M-g*Math.sign(z[1]-b[1]),y+g*Math.sign(z[0]-b[0]));return[P,m,T]})}const r=e.height,l=e.wall,d=r-.052,p=c(.012,0),v=c(.012,r-.04),f=c(0,r-.04),i=c(0,r),u=c(l,r),h=c(l,d);function w(g,m,M){for(let y=0;y<a;y++){const S=(y+1)%a;g.quad(m[y],M[y],M[S],m[S])}}w(o,p,v),w(t,v,f),w(t,f,i),w(t,i,u),w(o,u,h);function x(g,m,M){const y=m.map(S=>g.vertex(S,[0,M,0],S[0],S[2]));for(const[S,b,z]of p1.triangulateShape(m.map(([P,,T])=>new Ce(P,T)),[]))g.tri(y[S],y[M>0?z:b],y[M>0?b:z])}return x(n,h,1),x(o,p,-1),d}function Yh(e,o,t,n){const{width:s,bottom:a,height:c,projection:r,bars:l,mid:d,frame:p}=e;function v(h,w,x,g,m,M,y){const S=(b,z)=>{const[P,T]=o0(p,d+b,-z);return[P,y,T]};uo(h,[S(w,m),S(w,g),S(x,g),S(x,m)],y-M)}const f=s/2,i=r,u=a+c;v(n,-f-.07,f+.07,0,i+.035,a-.055,a),v(o,-f,f,0,.038,a,u);for(const h of[-f,0,f])v(o,h-.025,h+.025,.038,.073,a,u);for(let h=a+.045;h<u-.05;h+=.088)for(const w of[-1,1]){const x=w*f/2;v(o,x-f/2+.028,x+f/2-.028,.038,.06,h,h+.078)}for(let h=0;h<l;h++){const w=-f+h*s/(l-1);v(t,w-.012,w+.012,i-.012,i+.012,a,u)}for(const h of[-1,1]){const w=h*f;v(t,w-.012,w+.012,i/2-.012,i/2+.012,a,u);for(const x of[a+.04,a+.48,u-.1])v(t,w-.016,w+.016,.065,i-.012,x,x+.03)}for(const h of[a+.04,a+.48,u-.1])v(t,-f-.025,f+.025,i+.012,i+.04,h,h+.03)}function Xh(e,o){const t=new mo;t.name="MP2";const n=new Map;function s(p){return n.has(p)||n.set(p,new Ct),n.get(p)}const a=new Ct,c=s("bark");function r(p,v,f,i,u,h,w){const x=new a0(Math.cos(v),0,Math.sin(v)),g=new a0(-x.z,0,x.x);a.seed=w;const m=(M,y)=>pe(p.clone().addScaledVector(x,f*M).addScaledVector(g,i*y).add(new a0(0,u*M-h*M*M-.26*i*Math.abs(y),0)));for(const M of[-1,1])a.quad(m(0,0),m(.48,0),m(.48,M),m(0,M*.03)),a.quad(m(.48,0),m(1,0),m(1,M*.035),m(.48,M))}for(const p of t5){const v=Oh(p,s("stucco"),s("coping"),s("soilMound")),f=p.planting;for(let i=0,u=f.along[0];u<=f.along[1]+1e-6;u+=f.spacing,i++){const h=xt(is(p.id+"-"+i)),[w,x]=Rn(u,f.across),g=new a0(w,v-.009,x);if(f.kind==="mixed"&&i%2)for(let m=0;m<30;m++)r(g,m*2.4,.09+.16*h(),.012+.015*h(),.34+.37*h(),.075+.22*h(),.35+.35*h());else{const m=Qa(h,o,(y,S,b,z,P)=>G0(c,y,S,b,z,P),r),M=f.scale*(p.id==="south-lane-right-far-bed"&&i===0?.42:.68);m.shrub(g,h()*6.28,f.scale*f.heightScale*(.93+.16*h()),M)}}}for(const p of Oi)Yh(p,s("timberDark"),s("ironBlack"),s("terracotta"));const l=At({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});l.side=Xo;function d(p,v,f){const i=new Yt(v.build(),f);i.name="MP2-"+p,i.castShadow=i.receiveShadow=!0,t.add(i)}d("leaves",a,l);for(const[p,v]of n)d(p,v,e[p]);return t.userData.dispose=()=>{t.removeFromParent();for(const p of t.children)p instanceof Yt&&p.geometry.dispose();l.dispose()},t}const z2=e=>{const o=O2.surfaces.find(t=>t.id===e);if(!o)throw Error("Missing middle pool surface: "+e);return o},xr=e=>{const o=z2(e),t=o.outline;return o.hard?t:Y2(t,!0,o.corners??.3,o.corners??.3)},fi=e=>[...e,e[0]],sc=z2("middle-pool-north-path"),br=sc.lines.map(e=>V2(e)),yr=sc.width/2,Zh=U2(br.map(e=>H2(e,yr)),sc.joins,.2),Kh=Wc.difference([fi(xr("middle-pool-north-lawn"))],[fi(vr)]).map(e=>e.map(o=>o.slice(0,-1))),Jh=xr("middle-pool-north-garden"),Qh=xr("middle-pool-north-front-patio"),tf=(e,o)=>br.some(t=>Oo(e,o,t)<yr-.12),hs=$2.terraces.find(e=>e.id==="middle-pool-north-terrace"),tn={ring:hs.outline,level:hs.rise,wall:hs.outline.slice(0,hs.planting.edges.length+1),wallHeight:hs.face.height,wallThickness:hs.face.thickness};function ef(e,o,t){const n=[];let s=0;return e.forEach((a,c)=>{c&&(s+=Math.hypot(a[0]-e[c-1][0],a[1]-e[c-1][1])),s>=o&&s<=t&&n.push(a)}),n}function k2(e,o){const t=Pa(e,o),n=Pa(e,-o);return t[t.length>>1][1]<n[n.length>>1][1]?t:n}const of=sc.edges.filter(e=>e.kind==="hedge").map(e=>({line:k2(ef(br[e.line],e.span[0],e.span[1]),yr+e.width/2),height:e.height,depth:e.width})),nf={line:k2(tn.wall,hs.planting.inset),height:tn.wallHeight+.45,depth:.8},sf=[...of,nf].flatMap(({line:e,height:o,depth:t})=>{const n=Math.max(1,Math.round(1/Math.hypot(e[1][0]-e[0][0],e[1][1]-e[0][1]))),s=e.filter((a,c)=>c%n===0||c===e.length-1);return s.slice(1).map((a,c)=>{const r=s[c],l=Math.hypot(a[0]-r[0],a[1]-r[1]),d=(a[0]-r[0])/l*.15,p=(a[1]-r[1])/l*.15,v=c===0?0:1,f=c===s.length-2?0:1;return{from:[r[0]-d*v,r[1]-p*v],to:[a[0]+d*f,a[1]+p*f],height:o,depth:t}})}),Mr={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[11.8,-.8],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"inferred",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["/map/ground.jpg"],trust:"Seen only on the aerial (Esri World Imagery): pale paving against the houses and green in front, behind the photographed hedge. Its paving and edges are inferred, so no furniture is drawn.",level:.02,patios:[{paving:"terracotta",ring:[[.6,-.2],[8.3,-.2],[8.3,2.8],[.6,2.8]]}],lawns:[[[.6,2.8],[6.5,2.8],[6.5,6.4],[5.7,7],[.4,4.5]]],walls:[],hedges:[],trees:[],furniture:[]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front gardens of the south row",confidence:"inferred",front:[[-116.64,101.87],[-124.08,106.29]],evidence:["/map/ground.jpg"],trust:"Seen only on the aerial, mostly in shade: green between the photographed hedge and the houses, with a narrow paved strip assumed at the doors.",level:.02,patios:[{paving:"terracotta",ring:[[.4,-.2],[7.8,-.2],[7.8,1.7],[.4,1.7]]}],lawns:[[[-1.6,1.8],[7.8,1.8],[7.4,6],[-1.7,6.5]]],walls:[],hedges:[],trees:[],furniture:[]}]};function Sr(e){const[[o,t],[n,s]]=e.front,a=Math.hypot(n-o,s-t),c=(n-o)/a,r=(s-t)/a;return([l,d])=>[o+c*l-r*d,t+r*l+c*d]}const af=[...sf,...Mr.sides.flatMap(e=>{const o=Sr(e);return e.hedges.map(t=>({from:o(t.from),to:o(t.to),height:t.height+e.level,depth:t.depth}))})],cf=Mr.sides.flatMap(e=>{const o=Sr(e);return e.trees.map(t=>({...t,at:o(t.at)}))});function rf(e){const o=new mo;o.name="MP1-patios";const t=new Ct,n=new Ct,s=new Ct,a=new Ct,c=new Ct,r=new Ct,l=new Ct,d=new Ct;for(const[g,...m]of Kh)s.horizontal(g,.012,!0,void 0,m);s.horizontal(Jh,.012),t.horizontal(Qh,.022);for(const[g,...m]of Zh)n.horizontal(g,.022,!0,void 0,m);a.horizontal(tn.ring,tn.level),tn.ring.forEach(([g,m],M)=>{const[y,S]=tn.ring[(M+1)%tn.ring.length],b=tn.level;c.quad([g,0,m],[g,b,m],[y,b,S],[y,0,S]),c.quad([y,0,S],[y,b,S],[g,b,m],[g,0,m])});const p=tn.wall,v=Pa(p,tn.wallThickness),f=Pa(p,-tn.wallThickness),i=v[2][1]<f[2][1]?v:f;Rs(c,p.map((g,m)=>({left:i===v?i[m]:g,right:i===v?g:i[m],base:0,top:tn.wallHeight})));for(const g of Mr.sides){const m=Sr(g),M=g.level;for(const y of g.patios){const S=y.ring.map(m);(y.paving==="stone"?n:t).horizontal(S,M),M>.1&&S.forEach(([b,z],P)=>{const[T,R]=S[(P+1)%S.length];c.quad([b,0,z],[b,M,z],[T,M,R],[T,0,R]),c.quad([T,0,R],[T,M,R],[b,M,z],[b,0,z])})}for(const y of g.lawns)s.horizontal(y.map(m),M-.008);for(const y of g.walls){const S=y.points.map(m),b=y.thickness/2;Rs(c,S.map(([z,P],T)=>{const[R,D]=S[Math.max(0,T-1)],[A,I]=S[Math.min(S.length-1,T+1)],E=Math.hypot(A-R,I-D),G=-(I-D)/E*b,C=(A-R)/E*b;return{left:[z-G,P-C],right:[z+G,P+C],base:0,top:y.height}}))}for(const y of g.furniture){const[S,b]=m(y.at),[z,P]=m([y.at[0]+1,y.at[1]]);u(y,S,M,b,Math.atan2(P-b,z-S)+(y.turn??0))}}function u(g,m,M,y,S){const b=Math.cos(S),z=Math.sin(S),P=(D,A)=>[m+b*D-z*A,y+z*D+b*A],T=(D,A,I)=>{const[E,G]=P(D,A);return new a0(E,M+I,G)},R=(D,A,I,E,G,C,q,_=0)=>D.obox(...P(A,I),Math.cos(S+_),Math.sin(S+_),E,G,M+C,M+q);if(g.kind==="table"){R(d,0,0,1.3,.8,.71,.745);for(const A of[-.57,.57])for(const I of[-.33,.33])R(l,A,I,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,g.chairs).forEach(([A,I,E])=>{const G=Math.cos(E);R(d,A,I,.45,.42,.42,.45);for(const C of[-.21,.21])R(l,A+C,I+.19*G,.035,.035,0,.42),R(l,A+C,I-.2*G,.035,.035,0,.88),R(l,A+C,I,.045,.42,.62,.65);for(const C of[.58,.7,.8])R(d,A,I-.2*G,.4,.022,C,C+.075)})}else if(g.kind==="recliner"){r.seed=.3;const D=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let A=1;A<D.length;A++){const[I,E]=D[A-1],[G,C]=D[A],q=[T(I,-.24,E),T(I,.24,E),T(G,.24,C),T(G,-.24,C)].map(_=>[_.x,_.y,_.z]);r.quad(q[0],q[1],q[2],q[3]),r.quad(q[3],q[2],q[1],q[0]);for(const _ of[-.26,.26])G0(l,T(I,_,E),T(G,_,C),.014)}for(const A of[-.28,.28])G0(l,T(-.42,A,.01),T(.3,A,.62),.014),G0(l,T(.4,A,.01),T(-.4,A,.62),.014),G0(l,T(-.42,A,.63),T(.32,A,.63),.02)}else if(g.kind==="parasol"){r.seed=g.color==="dark"?0:g.color==="cream"?.7:1;const D=8,A=2.62;R(l,0,0,.42,.42,0,.07),G0(d,T(0,0,.05),T(0,0,A+.06),.021);const I=(G,C)=>Array.from({length:D+1},(q,_)=>{const L=T(Math.cos(_*2*Math.PI/D)*G,Math.sin(_*2*Math.PI/D)*G,C);return[L.x,L.y,L.z]}),E=g.closed?[I(.03,A),I(.1,2.2),I(.14,1.45),I(.07,1.3)]:[I(.03,A),I(1.4,2.12),I(1.4,1.98)];for(let G=1;G<E.length;G++)for(let C=0;C<D;C++){const[q,_,L,W]=[E[G-1][C],E[G-1][C+1],E[G][C+1],E[G][C]];r.quad(q,_,L,W),r.quad(W,L,_,q)}if(!g.closed)for(let G=0;G<D;G++){const[C,q,_]=E[1][G];G0(d,T(0,0,1.95),new a0(C,q-.02,_).lerp(T(0,0,A-.04),.45),.009)}}}const h=At({key:"patio-stone",surface:`${hr}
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
  s.trans=.25*smoothstep(.3,.7,vPSeed); s.rough=.9;
  return s;
}`}),x=(g,m,M,y=!0)=>{if(!m.idx.length)return;const S=new Yt(m.build(),M);S.name="MP1-patio-"+g,S.castShadow=y,S.receiveShadow=!0,o.add(S)};return x("tiles",t,e.terracotta,!1),x("stone",n,h,!1),x("lawns",s,e.lawn,!1),x("walls",c,e.painted),x("soil",a,wr(),!1),x("cloth",r,w),x("frames",l,e.lounger),x("wood",d,e.timber),o}const di=new a0,ui=new a0,pi=new a0;function ns(e,o,t,n){const s=(c,r)=>r.set(e.pos[c*3],e.pos[c*3+1],e.pos[c*3+2]),a=s(o,new a0);s(t,di).sub(a),s(n,ui).sub(a),pi.set(e.nor[o*3]+e.nor[t*3]+e.nor[n*3],e.nor[o*3+1]+e.nor[t*3+1]+e.nor[n*3+1],e.nor[o*3+2]+e.nor[t*3+2]+e.nor[n*3+2]),di.cross(ui).dot(pi)<0?e.tri(o,n,t):e.tri(o,t,n)}function cs(e,[o,t],n,s,a=14,c=0,r=Math.PI*2){const l=e.vertexCount;let d=0;s.forEach(([v,f],i)=>{const[u,h]=s[Math.max(0,i-1)],[w,x]=s[Math.min(s.length-1,i+1)],g=Math.hypot(w-u,x-h)||1,m=(x-h)/g,M=-(w-u)/g;i&&(d+=Math.hypot(v-u,f-h));for(let y=0;y<=a;y++){const S=c+(r-c)*y/a;e.vertex([o+Math.cos(S)*v,n+f,t+Math.sin(S)*v],[Math.cos(S)*m,M,Math.sin(S)*m],(v||.01)*S,d)}});const p=a+1;for(let v=1;v<s.length;v++)for(let f=0;f<a;f++){const i=l+(v-1)*p+f,u=l+v*p+f;s[v-1][0]>0&&ns(e,i,i+1,u),s[v][0]>0&&ns(e,i+1,u+1,u)}}function lf(e,o,t,n,s,a){const r=[0,1,2,3].map(i=>{const u=i*Math.PI/6;return[.03-Math.cos(u)*.03,s-.03+Math.sin(u)*.03]}),l=[[0,n],...r,...r.map(([i,u])=>[t-i,u]).reverse(),[t,n]],d=o.slice(1).map((i,u)=>{const h=o[u],w=Math.hypot(i[0]-h[0],i[1]-h[1]);return[(i[0]-h[0])/w,(i[1]-h[1])/w]}),p=([i,u])=>[-u*a,i*a];let v=0;const f=[];d.forEach((i,u)=>{const h=Math.hypot(o[u+1][0]-o[u][0],o[u+1][1]-o[u][1]),w=[u,u+1].map((x,g)=>{const m=g?d[u+1]:d[u-1],M=p(i),y=m?p(m):M,S=m&&i[0]*m[0]+i[1]*m[1]>.8,b=[M[0]+y[0],M[1]+y[1]],z=2/Math.max(b[0]**2+b[1]**2,.8),P=[b[0]*z,b[1]*z],T=Math.hypot(...b),R=S?[b[0]/T,b[1]/T]:M;return l.map(([D,A],I)=>{const[E,G]=l[Math.max(0,I-1)],[C,q]=l[Math.min(l.length-1,I+1)],_=Math.hypot(C-E,q-G),L=-(q-G)/_,W=(C-E)/_,B=[o[x][0]+P[0]*D,A,o[x][1]+P[1]*D];return{at:B,id:e.vertex(B,[R[0]*L,W,R[1]*L],v+g*h,A)}})});u||f.push(w[0].map(x=>x.at)),u===d.length-1&&f.push(w[1].map(x=>x.at));for(let x=1;x<l.length;x++){const[g,m,M,y]=[w[0][x-1].id,w[1][x-1].id,w[1][x].id,w[0][x].id];ns(e,g,m,M),ns(e,g,M,y)}v+=h}),f.forEach((i,u)=>{const h=u?d[d.length-1]:[-d[0][0],-d[0][1]],w=i.map(x=>e.vertex(x,[h[0],0,h[1]],0,x[1]));for(let x=1;x<w.length-1;x++)ns(e,w[0],w[x],w[x+1])})}function hf(e,o,t,n){const s=o.reduce((v,f)=>v+f[0],0)/o.length,a=o.reduce((v,f)=>v+f[1],0)/o.length,c=[[0,t,0],[0,n-.04,0],[.012,n-.012,.7],[.04,n,1]],r=e.vertexCount;for(const[v,f,i]of c)o.forEach(([u,h],w)=>{const[x,g]=o[(w+o.length-1)%o.length],[m,M]=o[(w+1)%o.length];let y=M-g,S=-(m-x);const b=Math.hypot(y,S);y*(u-s)+S*(h-a)<0&&(y=-y,S=-S);const z=Math.sqrt(1-i*i);e.vertex([u-y/b*v,f,h-S/b*v],[y/b*z,i,S/b*z],w*.03,f)});const l=o.length;for(let v=1;v<c.length;v++)for(let f=0;f<l;f++){const i=(f+1)%l,u=r+(v-1)*l,h=r+v*l;ns(e,u+f,u+i,h+f),ns(e,u+i,h+i,h+f)}const d=e.vertex([s,n,a],[0,1,0],0,0),p=r+(c.length-1)*l;for(let v=0;v<l;v++)ns(e,d,p+v,p+(v+1)%l)}function je(e,o,t,n,s,a,c,r){e.obox(...o0(o,(t+n)/2,(s+a)/2),o.ax,o.az,n-t,a-s,c,r)}function an(e,o,t,n,s,a=0){const c=t/2+a,r=o+n+a,l=(c*c+s*s)/(2*s),d=Math.asin(c/l);return[[e-c,o],...Array.from({length:15},(p,v)=>{const f=-d+2*d*v/14;return[e+Math.sin(f)*l,r-l+Math.cos(f)*l]}),[e+c,o]]}function ff(e,o,t,n,s){const a=t/2,c=(a*a+n*n)/(2*n),r=Math.asin(a/c),l=d=>Array.from({length:17},(p,v)=>{const f=-r+2*r*v/16;return[e+Math.sin(f)*d,o-c+Math.cos(f)*d]});return[...l(c),...l(c+s).reverse()]}function kc(e,o,t,n,s,a,c,r){const d=[[s,s+.1],...r?[[r-.045,r+.045]]:[],[a-.06,a]];for(const[v,f]of[[t,t+.055],[n-.055,n]])je(e,o,v,f,c,c+.035,s,a);for(const[v,f]of d)je(e,o,t+.055,n-.055,c+.003,c+.035,v,f);const p=(v,f,i)=>{const[u,h]=o0(o,v,f);return[u,i,h]};for(let v=1;v<d.length;v++){const f=d[v-1][1],i=d[v][0],u=Math.round((i-f)/.05),h=(i-f)/u;for(let w=0;w<u;w++){const x=f+w*h,g=t+.055,m=n-.055;e.quad(p(m,c+.006,x),p(g,c+.006,x),p(g,c+.03,x+h*1.05),p(m,c+.03,x+h*1.05)),e.quad(p(m,c+.014,x-.008),p(g,c+.014,x-.008),p(g,c+.006,x),p(m,c+.006,x))}}}const df=0,mi=1,vi=2,uf=3,Pc=4,Ac=5,gi=6,wi=7,Ma=[];function pf(e,o,t){return t2(e,o)?(Ma.push({p:e,q:o,height:t}),!0):!1}function mf(e){const o=new mo;o.name="NP1-gateway-patio";const t=new Ct,n=new Ct,s=new Ct,a=new Ct,c=new Ct,r=new Ct,l=new Ct;n.horizontal(J1,.012);for(const g of[Pe,on])n.horizontal(g.outline,.008);n.horizontal(X2(Pe),Je),s.horizontal(on.outline,on.rise+.012);for(const g of Ji(Pe)){const m=Vc(Pe),M=Pe.face.thickness;s.horizontal([...Wa(g,m*(M-.02)),...Wa(g,m*1.12).reverse()],Je+.012)}d(Ms,fn.stair.risers,fn.stair.tread,fn.width,0),d(Ki,Mn.risers,Mn.tread,Mn.width,.01);for(const g of[Pe,on])for(const m of vf(g))lf(t,m,g.face.thickness,-.03,Ur(g),Vc(g));{const g=Array.from({length:13},(m,M)=>{const y=Math.PI*M/12;return o0(Ms,ro.front+ro.r-Math.sin(y)*ro.r,ro.across-Math.cos(y)*ro.r)});hf(t,[...g,o0(Ms,ro.back,ro.across+ro.r),o0(Ms,ro.back,ro.across-ro.r)],-.03,Ur(Pe))}Pe.edges.forEach((g,m)=>{if(g.kind!=="end"||g.open||m===Mn.edge)return;const{a:M,b:y,n:S}=or(Pe,m),b=Pe.face.thickness;t.obox((M[0]+y[0])/2+S[0]*b/2,(M[1]+y[1])/2+S[1]*b/2,(y[0]-M[0])/Math.hypot(y[0]-M[0],y[1]-M[1]),(y[1]-M[1])/Math.hypot(y[0]-M[0],y[1]-M[1]),Math.hypot(y[0]-M[0],y[1]-M[1]),b,-.03,Je-.004)});for(const{p:g,q:m,height:M}of Ma)_a.some(y=>Fs(y,g)&&Fs(y,m))||Wo(t,Ht(g,[m[0]-g[0],m[1]-g[1]]),0,.2,g1(0,Math.hypot(m[0]-g[0],m[1]-g[1])+.15,-.02,M));_a.forEach(p);for(const g of Uc)f(g);i(J5.at);function d(g,m,M,y,S){const b=y/2-S,z=Je/m,P=(m-1)*M,T=.055;for(let R=0;R<m;R++){const D=R*M,A=z*(R+1),I=R===m-1;je(t,g,D,I?P+.05:P,-b,b,R?z*R-.01:-.03,A-T);const E=I?P+.001:D+M+.02,C=[...Array.from({length:9},(q,_)=>[D-.022-.012*Math.sin(_*2.7+R*1.9)-(_%8?0:-.014),-b+2*b*_/8]),[E,b],[E,-b]].map(([q,_])=>o0(g,q,_));n.horizontal(C,A);for(let q=0;q<8;q++){const[_,L]=[C[q],C[q+1]];n.quad([_[0],A-T,_[1]],[L[0],A-T,L[1]],[L[0],A,L[1]],[_[0],A,_[1]]),n.quad([L[0],A-T,L[1]],[_[0],A-T,_[1]],[_[0],A,_[1]],[L[0],A,L[1]])}}}function p(g,m){const{length:M,door:y}=g,{ax:S,az:b,cx:z,cz:P,ox:T,oz:R}=g.frame,D=Ht([T-z*$1,R-P*$1],[S,b]),A=Ma.find(e0=>Fs(g,e0.p)&&Fs(g,e0.q)),I=Math.max(((A==null?void 0:A.height)??6)+1.45,7.4),E=.34,G=Math.min(0,...Ma.filter(e0=>Fs(g,e0.p)&&Fs(g,e0.q)).map(e0=>yt(D,...e0.p)[0])),C=Je+3.88,q=g.windows.map(e0=>({...e0,height:1.36,rise:.17})),_=q.map(e0=>an(e0.at,C,e0.width,e0.height,e0.rise));let L=Je,W=0;y&&(W=yt(D,...y.at)[0],L=Je+(y.step??0),_.push(an(W,L,y.width,y.height,y.rise))),Wo(t,D,0,E,g1(G,M,-.02,I),_),je(t,D,G,M,-.03,E+.02,I,I+.05);for(const e0 of q){const[f0,y0,R0]=[e0.at-e0.width/2,e0.at+e0.width/2,C+e0.height-e0.rise];Wo(a,D,.11,.16,an(e0.at,C,e0.width,e0.height,e0.rise,.01));for(const[L0,st]of[[f0,e0.at-.004],[e0.at+.004,y0]])kc(a,D,L0,st,C+.01,R0+.02,.07,C+.6);l.seed=mi,je(l,D,f0-.06,y0+.06,-.03,.1,C-.025,C)}if(q.length===2){const e0=(q[0].at+q[1].at)/2,f0=o0(D,e0,.015);cs(t,f0,C,[[.075,0],[.075,.05],[.058,.08],[.054,1],[.062,1.03],[.062,1.05]],14),je(t,D,e0-.085,e0+.085,-.075,.03,C+1.05,C+1.11)}if(!y)return;const B=q.length===1,U=B?-.12:0,N=y.lanterns.map(e0=>W-e0);if(B){const e0=Math.min(...N)-.2,f0=Math.max(...N)+.2,y0=q[0];Wo(t,D,U,0,g1(e0,f0,-.02,C-.1),[an(W,L,y.width,y.height,y.rise)]);for(const[st,v0,Z0]of[[-.1,-.03,.1],[-.16,-.1,.06],[-.2,-.16,.03],[-.62,-.56,.07],[-.68,-.62,.035]])je(t,D,e0-Z0,f0+Z0,U-Z0,0,C+st,C+v0);const R0=y0.width/2,L0=C+y0.height;Wo(t,D,-.045,0,g1(y0.at-R0-.13,y0.at+R0+.13,C-.04,L0+.52),[an(y0.at,C,y0.width,y0.height,y0.rise)]);for(const[st,v0,Z0]of[[.1,.15,.05],[.42,.47,.04],[.47,.52,.08],[.52,.57,.12]])je(t,D,y0.at-R0-.13-Z0,y0.at+R0+.13+Z0,-.045-Z0,0,L0+st,L0+v0)}y.surround&&Wo(t,D,-.04,0,an(W,Je,y.width,y.height,y.rise,y.surround),[an(W,L,y.width,y.height,y.rise)]),y.hood&&[[.05,0],[.09,.05],[.13,.1]].forEach(([e0,f0],y0)=>Wo(t,D,-.04-e0,0,ff(W,L+y.height+(y.surround??0)+.1+f0,y.hood+y0*.05,y.rise,y0===2?.045:.052)));const V=W-y.width/2,$=W+y.width/2,X=L+y.height-y.rise,s0=.2;if(y.leaves==="louvred"){Wo(a,D,s0,s0+.05,an(W,L,y.width,y.height,y.rise,.01));for(let e0=0;e0<4;e0++)kc(a,D,V+y.width*e0/4+.003,V+y.width*(e0+1)/4-.003,L+.015,X+.02,s0-.04);je(a,D,V,$,s0-.045,s0,X+.02,X+.06)}else{Wo(r,D,s0+.06,s0+.1,an(W,L,y.width,y.height,y.rise,.01)),Wo(c,D,s0,s0+.055,an(W,L,y.width,y.height,y.rise,.01),[g1(V+.08,$-.08,L+.005,X-.05)]);for(const[e0,f0]of[[V+.08,W-.004],[W+.004,$-.08]]){for(const[y0,R0]of[[e0,e0+.085],[f0-.085,f0]])je(c,D,y0,R0,s0+.012,s0+.06,L+.02,X-.05);for(const[y0,R0]of[[L+.02,L+.3],[L+.95,L+1.01],[X-.14,X-.05]])je(c,D,e0,f0,s0+.016,s0+.06,y0,R0)}l.seed=Ac;for(const e0 of[W-.05,W+.05])je(l,D,e0-.012,e0+.012,s0-.03,s0+.012,L+.98,L+1.1);for(const e0 of[-1,1]){const f0=o0(D,e0<0?V+.02:$-.02,s0-.02),y0=o0(D,e0<0?V+.19:$-.19,U-.16),R0=Ht(e0<0?f0:y0,e0<0?[y0[0]-f0[0],y0[1]-f0[1]]:[f0[0]-y0[0],f0[1]-y0[1]]),L0=Math.hypot(y0[0]-f0[0],y0[1]-f0[1]);kc(c,R0,0,L0,L+.015,X-.04,-.02),je(c,R0,.01,L0-.01,.015,.03,L+.015,X-.04)}}if(y.step){const e0=y.width/2+.08;je(t,D,W-e0,W+e0,-.34,.02,Je-.01,L-.03),l.seed=df,je(l,D,W-e0-.01,W+e0+.01,-.36,s0+.05,L-.03,L+.006)}for(const e0 of N)v(D,e0,B&&e0>Math.min(...N)-.2?U:0,Je+1.62);m===0&&cs(t,o0(D,M-.03,0),-.02,[[.045,0],[.045,4.3],[.03,4.36],[0,4.38]],10)}function v(g,m,M,y){const S=o0(g,m,M-.115);je(t,g,m-.03,m+.03,M-.08,M,y+.06,y+.12),je(t,g,m-.045,m+.045,M-.015,M,y-.12,y+.2),cs(t,S,y,[[0,-.33],[.022,-.31],[.012,-.275],[.045,-.23],[.085,-.19],[.085,-.17],[.072,-.165],[.072,.15],[.09,.16],[.09,.18],[.06,.235],[.02,.265],[.018,.3],[0,.31]],16),l.seed=Ac;for(let b=0;b<8;b++){const z=(b+.5)*Math.PI/4;l.obox(S[0]+Math.cos(z)*.0705,S[1]+Math.sin(z)*.0705,-Math.sin(z),Math.cos(z),.024,.008,y-.12,y+.1)}}function f(g){const m=Ht(g.at,o2(g.turn??0)),M=Je,y=(b,z,P)=>{const[T,R]=o0(m,b,z);return new a0(T,M+P,R)},S=(b,z,P,T)=>{const[R,D,A,I]=[b,z,P,T].map(E=>[E.x,E.y,E.z]);l.quad(R,D,A,I),l.quad(I,A,D,R)};if(g.kind==="dining-set"){const b=Qs.length/2,z=Qs.width/2;l.seed=uf;for(let T=0;T<7;T++)je(l,m,-b,b,-z+Qs.width*T/7+.004,-z+Qs.width*(T+1)/7-.004,M+.715,M+.74);l.seed=Pc;for(const T of[-z+.09,z-.09])je(l,m,-b+.05,b-.05,T-.02,T+.02,M+.66,M+.714);for(const T of[-b+.08,b-.08]){je(l,m,T-.02,T+.02,-z+.09,z-.09,M+.66,M+.714);for(const R of[-z+.09,z-.09])je(l,m,T-.025,T+.025,R-.025,R+.025,M,M+.714)}const P=(g.seats??6)/2;for(const T of[-1,1])for(let R=0;R<P;R++){const D=(R-(P-1)/2)*.6,A=G=>T*(z+.06+G),I=.24,E=[[0,.43],[.4,.4],[.47,.5],[.56,.95]];for(let G=1;G<E.length;G++){const[C,q]=E[G-1],[_,L]=E[G];l.seed=gi,S(y(D-I+.02,A(C),q),y(D+I-.02,A(C),q),y(D+I-.02,A(_),L),y(D-I+.02,A(_),L)),l.seed=Pc;for(const W of[-I,I])G0(l,y(D+W,A(C),q),y(D+W,A(_),L),.013)}l.seed=Pc,G0(l,y(D-I,A(.56),.95),y(D+I,A(.56),.95),.013);for(const G of[-I,I])G0(l,y(D+G,A(.02),0),y(D+G,A(.03),.64),.014),G0(l,y(D+G,A(.5),0),y(D+G,A(.4),.42),.014),G0(l,y(D+G,A(0),.64),y(D+G,A(.5),.66),.018)}}else if(g.kind==="wrapped-parasol"){l.seed=vi,je(l,m,-.25,.25,-.25,.25,M,M+.09),je(l,m,-.21,.21,-.21,.21,M+.09,M+.14),l.seed=gi;const b=[[.14,.15],[.3,.155],[.8,.165],[1.3,.15],[1.7,.135],[2.05,.115],[2.2,.095],[2.28,.065],[2.31,.004]],z=18,P=([T,R],D)=>Array.from({length:z+1},(A,I)=>{const E=I*2*Math.PI/z,G=R*(1+.1*Math.sin(E*5+D*.5)+.05*Math.sin(E*3-D));return y(Math.cos(E)*G,Math.sin(E)*G,T)});for(let T=1;T<b.length;T++){const R=P(b[T-1],T-1),D=P(b[T],T);for(let A=0;A<z;A++)S(R[A+1],R[A],D[A],D[A+1])}}else if(g.kind==="chiminea"){const b=g.at;l.seed=mi,cs(l,b,M,[[.05,.2],[.15,.22],[.215,.32],[.235,.43],[.21,.55],[.14,.64],[.09,.69],[.08,.76],[.085,.88],[.12,.93],[.125,.96],[.1,.965],[.07,.93],[.06,.8]],20),l.seed=Ac;for(let D=0;D<3;D++){const A=D*2*Math.PI/3+.4;G0(l,y(Math.cos(A)*.12,Math.sin(A)*.12,.25),y(Math.cos(A)*.24,Math.sin(A)*.24,0),.016)}const z=Uc.find(D=>D.kind==="dining-set").at,P=Math.hypot(z[0]-b[0],z[1]-b[1]),T=[(z[0]-b[0])/P,(z[1]-b[1])/P],R=Ht([b[0]+T[0]*.205,b[1]+T[1]*.205],[-T[1],T[0]]);Wo(l,R,-.03,.03,an(0,M+.3,.2,.22,.09))}}function i(g){l.seed=wi,cs(l,g,0,[[.07,0],[.07,.42],[.075,.44]],12),l.seed=vi,cs(l,g,0,[[.06,.44],[.06,.54]],12),l.seed=wi,cs(l,g,0,[[.06,.535],[.105,.54],[.1,.6],[.06,.64],[0,.65]],12)}const u=At({key:"gateway-lime",surface:`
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
}`}),h=At({key:"gateway-stone",surface:`${hr}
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
}`}),w=At({key:"gateway-pieces",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float k=floor(vPSeed+.5), n=fbm3(wp*9.), g=vnoise(wp*150.);
  vec3 c=vec3(.23,.062,.045); float r=.62;
  if(k==1.){ c=vec3(.42,.17,.085); r=.88; }
  else if(k==2.){ c=vec3(.76,.71,.60); r=.86; }
  else if(k==3.){ c=vec3(.50,.485,.45)*(.84+.3*fbm2(vec2(uv.x*2.5,uv.y*46.))); r=.8; }
  else if(k==4.){ c=vec3(.83,.83,.81); r=.42; }
  else if(k==5.){ c=vec3(.022,.021,.02); r=.75; }
  else if(k==6.){ c=vec3(.84,.83,.79); r=.88; }
  else if(k==7.){ c=vec3(.03,.055,.045); r=.5; }
  s.albedo=c*(k==4.||k==6. ? .96+.06*n : .82+.32*n+.05*g);
  s.rough=r; s.height=.0004*g;
  return s;
}`}),x=(g,m,M,y=!0)=>{if(!m.idx.length)return;const S=new Yt(m.build(),M);S.name="NP1-"+g,S.castShadow=y,S.receiveShadow=!0,o.add(S)};return x("paving",n,h,!1),x("soil",s,e.soilMound,!1),x("white",t,u),x("shutters",a,e.timberDark),x("doors",c,e.timber),x("glass",r,e.glass,!1),x("pieces",l,w),o}const g1=(e,o,t,n)=>[[e,t],[o,t],[o,n],[e,n]],Fs=(e,o)=>{const[t,n]=yt(e.frame,...o);return Math.abs(n)<.05&&t>-.4&&t<e.length+.05};function vf(e){const o=[],t=e.edges.map((c,r)=>c.kind==="face"&&!e.openings.some(l=>l.edge===r)),n=t.length,s=t.findIndex((c,r)=>c&&!t[(r+n-1)%n]);let a=!1;for(let c=0;c<n;c++){const r=(s+c)%n;if(!t[r]){a=!1;continue}const{a:l,b:d}=or(e,r);a||o.push([l]),o[o.length-1].push(d),a=!0}return o}const Kc=.026,P2=46,Qn=P2*Kc/2;function gf(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const n=t.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new X1(t);s.colorSpace=ir;const a=Ba(s,new Mt(.95,.94,.89),"W1-letters"),c=[],r=[],l=[];let d=13.21,p=0;for(const i of"CALLE DE MIGUEL"){if(i===" "){d-=.09;continue}n.fillText(i,(p+.5)*116,149,88),o("ironBlack",d-.04,d+.04,.97,.991,1.976,2.15);for(const[h,w]of[[0,1],[1,1],[0,0],[1,0]])c.push(...pe(jt(d+(.5-h)*.079,.968,2.063+(w-.5)*.167))),r.push((p+h)*116/1536,w);const u=p*4;l.push(u,u+2,u+1,u+2,u+3,u+1),d-=.085,p++}const v=new Fo;v.setAttribute("position",new ye(c,3)),v.setAttribute("uv",new ye(r,2)),v.setAttribute("aSeed",new ye(new Array(c.length/3).fill(0),1)),v.setIndex(l),v.computeVertexNormals(),a.side=Xo;const f=new Yt(v,a);f.name="W1-sign",f.receiveShadow=!0,e.add(f)}function wf(e,o,t,n){const s=t("ironBlack"),a=t("ironGreen");function c(d,p,v,f){const i=f/2;o("lanternPane",d-i*.82,d+i*.82,p-i*.82,p+i*.82,v,v+f*1.32);for(const h of[-1,1])for(const w of[-1,1]){const x=jt(d+h*i*.78,p+w*i*.78,v),g=jt(d+h*i,p+w*i,v+f*1.35);G0(s,x,g,.01),G0(s,g,jt(d,p,v+f*1.87),.018)}o("ironBlack",d-i*.86,d+i*.86,p-i*.86,p+i*.86,v-.014,v+.014),o("ironBlack",d-i*1.15,d+i*1.15,p-i*1.15,p+i*1.15,v+f*1.31,v+f*1.36);const u=(h,w,x)=>pe(jt(d+(h===0||h===3?-w:w),p+(h<2?-w:w),v+f*x));for(let h=0;h<4;h++){const w=(h+1)%4;s.quad(u(w,i*1.15,1.36),u(h,i*1.15,1.36),u(h,.018,1.86),u(w,.018,1.86))}G0(s,jt(d,p,v+f*1.72),jt(d,p,v+f*2.07),.035,.012)}function r(d,p,v,f,i){const u=d-v/2,h=d+v/2;o("painted",u-.055,h+.055,p-.19,p+.08,f-.19,f),o("terracotta",u-.05,h+.05,p-.205,p+.12,f,f+.032),o("painted",u-.07,h+.07,p-.18,p+.08,i,i+.085),o("painted",u-.105,h+.105,p-.21,p+.04,i+.085,i+.14);const w=Math.round(v/.109);for(let x=0;x<=w;x++){const g=u+x*v/w;o("ironGreen",g-.009,g+.009,p-.169,p-.15,f+.03,i)}for(const x of[f+.08,f+.48,f+.56,i-.55,i-.47,i-.04]){o("ironGreen",u-.012,h+.012,p-.178,p-.153,x,x+.021);for(const g of[u,h])o("ironGreen",g-.011,g+.011,p-.16,p+.06,x,x+.021)}}n.forEach(({s:d,face:p,width:v,sill:f,head:i},u)=>{if(u)for(const w of[-1,1]){const x=d+w*v*.25;o("timberBench",x-v*.245,x+v*.245,p+.077,p+.122,f,i);for(const g of[-1,1]){const m=x+g*(v*.25-.032);o("timberDark",m-.029,m+.029,p+.047,p+.079,f,i)}for(let g=f+.09;g<i-.05;g+=.055)o("timberDark",x-v*.25+.061,x+v*.25-.061,p+.064,p+.08,g,g+.043)}if(!u){o("timberBench",d-.405,d+.405,p+.092,p+.122,f,i),o("timber",d-.322,d+.322,p+.07,p+.092,f+.092,i-.1),o("timberBench",d-.295,d+.295,p+.062,p+.07,f+.123,i-.128);for(const x of[-1,1]){const g=d+x*.37;o("timberDark",g-.036,g+.036,p+.035,p+.1,f,i)}for(let x=0;x<48;x++){const g=d-.48+x*.02;o("painted",g,g+.02,p-.064,p+.014,f-.15-.045*Math.sin(Math.PI*(x%12)/12),f)}o("terracotta",d-.5,d+.5,p-.052,p+.119,f-.044,f+.011);for(const x of[-1,1]){const g=d+x*(v/2+.055);o("painted",g-.055,g+.055,p-.047,p+.02,f-.14,i+.043)}const w=[[d-Qn,i]];for(let x=0;x<P2;x++){const g=x*Kc-Qn,m=d+((x+1)*Kc-Qn),M=2.59+.122*Math.cos(5.1*g);w.push([d+g,M],[m,M]),o("painted",d+g,m,.804,1.32,M-.006,M+.065),o("coping",d+g,m,.846,.99,M-.043,M-.005)}w.push([d+Qn,i]),Wo(t("stucco"),bs,.985,1.26,w);return}o("stucco",d-v/2,d+v/2,p,p+.047,f,f+.49),o("stucco",d-v/2,d+v/2,p,p+.047,i-.23,i),o("terracotta",d-v/2,d+v/2,p-.02,p+.06,f+.49,f+.515),o("stucco",d-v/2-.035,d+v/2+.035,p-.148,p+.005,0,f-.19),o("painted",d-v/2-.05,d+v/2+.05,p-.175,p-.14,0,.756),r(d,p,v,f,i),o("timberDark",d-.48,d+.48,p-.011,p+.025,4.18,5.54),r(d,p,.96,4.18,5.54);const h=d+.99;o("ironBlack",h-.05,h+.05,p-.045,p+.02,2.42,2.86),G0(s,jt(h,p,2.56),jt(h,p-.45,2.56),.017);for(let w=0;w<22;w++){const x=g=>jt(h,p-.22+.17*Math.cos(g),2.44+.12*Math.sin(g));G0(s,x(w*.237),x((w+1)*.237),.008)}for(const w of[.093,.303]){const x=g=>jt(h,p-w+.072*Math.cos(g)*(1-g/10),2.485+.067*Math.sin(g)*(1-g/10));for(let g=0;g<20;g++)G0(s,x(.3*g),x(.3*(g+1)),.006)}c(h,p-.44,2.565,.225)}),gf(e,o);for(const[d,p,v]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",d,p,v-.032,v,3.52,3.6),o("stucco",d,p,v-.12,1.93,6.23,6.36),o("coping",d,p,v-.19,v-.12,6.29,6.36);const f=Math.ceil((p-d)/.166);for(let i=0;i<f;i++){const u=d+(i+.5)*(p-d)/f;G0(t("roof"),jt(u,v-.2,6.39),jt(u,1.95,6.54),.083,.071,10)}}G0(t("painted"),jt(19.63,1.046,.59),jt(19.63,1.046,6.28),.044);for(const d of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,d,d+.029),G0(a,jt(19.63,1.046,d),jt(19.63,1.046,d+.029),.05,.05,10);for(let d=0;d<30;d++){const p=-1.93+d*.031,v=2.02+.14*Math.sin(d*Math.PI/30);o("stucco",8.84,9.16,p,p+.031,1.97,v),o("painted",8.8,9.2,p,p+.031,v-.01,v+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),G0(a,jt(9.58,-1.88,1.05),jt(9.58,-1.88,3.58),.057,.034,10),G0(a,jt(9.58,-1.88,1.05),jt(9.58,-1.88,1.37),.14,.07,10),c(9.58,-1.88,3.57,.29);for(let d=0;d<=30;d++){const p=-.905+d*.0314;o("steel",10.046,10.152,p,p+.006,.577,.581)}for(let d=0;d<3;d++)for(let p=0;p<2;p++)o("ironBlack",10.11+d*.06,10.14+d*.06,-1.26+.11*p,-1.17+.11*p,.578,.581);function l(d,p,v,f,i,u){const h=(g,m)=>pe(jt(g,m,Ys(g)+u)),w=[h(p,f),h(p,i),h(v,i),h(v,f)];t(d).quad(w[0],w[1],w[2],w[3]);const x=u<=.005?u+.001:u-.0049;for(let g=0;g<4;g++){const m=w[g],M=w[(g+1)%4];t(d).quad([m[0],m[1]-x,m[2]],[M[0],M[1]-x,M[2]],M,m)}}l("ironBlack",8.51,8.89,-.514,-.124,.003),l("pot",8.52,8.88,-.503,-.137,.005);for(let d=0;d<19;d++)l("terracotta",8.535+.018*d,8.539+.018*d,-.49,-.15,.006);l("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[d,p,v,f]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const i=p-f/2,u=p+f/2,h=d-v/2,w=d+v/2;if(l("ironBlack",h,w,i,u,.003),l(d<15?"coping":"ironGreen",h+.012,w-.012,i+.012,u-.012,.005),d>15){for(let x=i+.025;x<u-.018;x+=.016)l("ironBlack",h+.018,w-.018,x,x+.005,.0065);if(d<29)for(let x=h+.025;x<w-.018;x+=.022)l("ironBlack",x,x+.004,i+.018,u-.018,.0075);for(const x of[-.019,.019])l("ironBlack",d-.01,d+.01,p+x-.015,p+x+.015,.009)}else l("ironBlack",d-.013,d+.013,p-.011,p+.011,.007)}}const xi=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function xf(e,o){const t=new mo;t.name="W1";const n=new Map;function s(u){return n.has(u)||n.set(u,new Ct),n.get(u)}const a=(u,h,w)=>{const[x,g]=u===Za?fr(h):re(u,h);return[x,w,g]},c=(u,h,w,x,g,m,M)=>{if(u==="coping"){uo(s(u),[a(h,x,M),a(h,g,M),a(w,g,M),a(w,x,M)],M-m);return}const[y,S]=re((h+w)/2,(x+g)/2);m>0&&s(u).quad(a(h,x,m),a(w,x,m),a(w,g,m),a(h,g,m)),s(u).obox(y,S,bs.ax,bs.az,w-h,g-x,m,M)};function r(u,h,w,x=!0){const g=new Yt(h.build(),w);g.name=u,g.receiveShadow=!0,g.castShadow=x,t.add(g)}const l=new Ct;for(let u=1;u<n1.length;u++){const[h,w]=n1[u-1],[x,g]=n1[u],m=u===4?1.12:1.03;l.quad(a(h,-m,w),a(h,m,w),a(x,m,g),a(x,-m,g));for(const M of[-1,1]){if(M<0&&h===10.1)continue;const y=m*M,S=[a(h,y,0),a(x,y,0),a(x,y,g),a(h,y,w)];M<0&&S.reverse(),s("stucco").quad(S[0],S[1],S[2],S[3])}}const d=s("stucco");l.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),d.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function p(u,h,w,x){d.quad(a(u,h,0),a(u,w,0),a(u,w,x),a(u,h,x))}p(2,-1.03,1.03,.85),p(11.5,-1.12,-1.5,.57),p(11.5,1.03,1.12,.57),r("W1-paving",l,o,!1),c("stucco",6.4,10.09,1,1.1,0,.98),c("lawn",6.4,9.99,1.1,2.22,0,.938),c("painted",9.99,10.09,1.1,2.22,0,.98),c("stucco",6.4,9.12,-2.38,-1.01,0,1.05),c("stucco",9.12,10.1,-1.11,-1.01,0,1.055),c("stucco",10,10.1,-2.38,-1.11,0,1.055),c("lawn",9.12,10,-2.38,-1.11,0,1.018),c("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),c("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),c("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),c("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),c("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const u of[-1,1]){const h=u<0?-1.08:.99,w=h+.09,x=s("painted"),g=Ys(2)+.023,m=Ys(6.4)+.023;x.quad(a(2,h,g),a(2,w,g),a(6.4,w,m),a(6.4,h,m));for(const[M,y,S]of[[2,6.4,w],[6.4,2,h]])x.quad(a(M,S,0),a(y,S,0),a(y,S,Ys(y)+.023),a(M,S,Ys(M)+.023));x.quad(a(2,h,0),a(2,w,0),a(2,w,g),a(2,h,g)),x.quad(a(6.4,w,0),a(6.4,h,0),a(6.4,h,m),a(6.4,w,m))}c("ironBlack",10.045,10.155,-.91,.045,.565,.578),c("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),c("stucco",11.5,13.5,-2.11,-1.89,0,2.3),c("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const v=(u,h,w,x)=>({left:re(u,h),right:re(u,w),base:0,top:x});Rs(s("painted"),[v(11.5,-.99,-.91,.707),v(24.95,-.99,-.91,.707),v(25.78,-.878,-.758,.8)]),Rs(s("soil"),[v(11.5,-1.9,-.94,.69),v(24.95,-1.9,-.94,.69),v(25.78,-1.9,-.82,.69),v(29.65,-1.9,-.82,.69)]),c("painted",11.49,11.6,-1.89,-.99,0,.707),c("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),c("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),c("coping",11.49,11.75,.96,3.31,2.49,2.535),c("coping",11.75,13.652,.96,1.29,2.49,2.535),c("coping",14.848,15.42,.96,1.29,2.49,2.535);function f(u,h,w,x){const{s:g,face:m,width:M,sill:y,head:S}=xi[u],b=g-M/2,z=g+M/2,P=u===0?1.26:1.91;u===0?Wo(s("stucco"),bs,m,P,[[h,0],[w,0],[w,x],[g+Qn,x],[g+Qn,S],[z,S],[z,y],[b,y],[b,S],[g-Qn,S],[g-Qn,x],[h,x]]):Wo(s("stucco"),bs,m,P,[[h,0],[w,0],[w,x],[h,x]],[[[b,y],[z,y],[z,S],[b,S]]]),c("timberDark",b,z,m+.12,m+.18,y,S),u&&c("painted",h,w,m-.05,m,0,.81)}f(0,11.52,15.42,2.49),f(1,15.42,19.72,6.26),f(2,19.72,25.65,6.26),c("stucco",11.52,11.72,1.26,3.28,0,2.49);const i=new Yt(new Po(.48,1.05,Kn.soil,20),e.soilMound);i.name="W1-Musa-bed",i.position.set(Kn.x,Kn.soil/2,Kn.z),i.receiveShadow=!0,t.add(i),wf(t,c,s,xi),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(u=>{var h;u instanceof Yt&&(u.geometry.dispose(),(u.name.startsWith("banana-")||u.name==="W1-sign")&&((h=u.material.map)==null||h.dispose(),u.material.dispose()))})};for(const[u,h]of n)r("W1-"+u,h,e[u]);return t}const fs=.051;function bf(e){const o=new mo;o.name="Eva-steps",o.position.set(Bo.ox,0,Bo.oz),o.rotation.y=Math.atan2(-Bo.az,Bo.ax);const t=new Ct,n=new Ct,[s,a]=ae.across;ae.risers.forEach((l,d)=>{const p=ae.risers[d+1]??ae.end,v=.5*(d+1)/ae.risers.length,f=v-fs;t.box(l,0,s,p,f,a),n.box(l,f,s,l+fs,v,a),n.quad([l+fs,f,s],[l+fs,v,s],[p,v,s],[p,f,s]),n.quad([p,f,a],[p,v,a],[l+fs,v,a],[l+fs,f,a]),n.quad([p,f,s],[p,v,s],[p,v,a],[p,f,a])});function c(l,d,p){const v=(h,w)=>t.vertex([h,w,l],[0,0,p],h,w),f=v(0,0),i=v(d,0),u=v(d,.5*d/ae.end);t.tri(f,p>0?i:u,p>0?u:i)}c(-.64,ae.end,-1),c(s,ae.risers[0],1);for(const[l,d]of[[-1.05,-.64],[a,1.05]])t.quad([ae.end,0,l],[ae.end,0,d],[ae.end,.5,d],[ae.end,.5,l]);const r=At({key:"eva-stone",surface:`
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
}`});for(const l of[new Yt(t.build(),e.painted),new Yt(n.build(),r)])l.name=l.material===r?"Eva-stone":"Eva-risers",l.castShadow=l.receiveShadow=!0,o.add(l);return o}const Ua=_c.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),yf="elena-south-lawn-west-wall",ds=(e,o)=>Ht(e,[o[0]-e[0],o[1]-e[1]]),Sa=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function Vn(e){return(o,t,n,s,a,c,r)=>{const[l,d]=o0(e,(t+n)/2,(s+a)/2);o.obox(l,d,e.ax,e.az,Math.abs(n-t),Math.abs(a-s),c,r)}}function Ic(e,o,t,n){for(let s=1;s<o.length;s++){const a=o[s-1],c=o[s];Vn(ds(a,c))(e,-.012,Sa(a,c)+.012,-t/2,t/2,0,n)}}function Tc(e,o,t,n,s=!1,a=!1,c){const r=t/2,l=Math.min(.02,r*.68),d=o.map(([i,u])=>new Ce(i,u)),p=[],v=(i,u,h=0)=>{const w=[];c!==void 0&&(h=Math.max(h,c-n));const x=(g,m,M,y)=>w.push(e.vertex([i.x-u.y*g,m>0?m+h:0,i.y+u.x*g],[-u.y*M,y,u.x*M],g,m));x(-r,0,-1,0);for(const g of[-1,1])for(let m=0;m<=5;m++){const M=(g<0?m:5-m)*Math.PI/10;x(g*(r-l+l*Math.cos(M)),n-l+l*Math.sin(M),g*Math.cos(M),Math.sin(M))}x(r,0,1,0),p.push(w)},f=d.length;d.forEach((i,u)=>{const h=i.clone().sub(d[(u+f-1)%f]).normalize(),w=d[(u+1)%f].clone().sub(i).normalize();if(!s&&(u===0||u===f-1)){if(v(i,u===0?w:h,a&&u===0?ee:0),a&&u===0){const y=yt(Ot,i.x,i.y)[0],S=w.x*Ot.ax+w.y*Ot.az;v(i.clone().addScaledVector(w,(ho-y)/S),w,ee)}return}const x=Math.atan2(h.cross(w),h.dot(w));if(Math.abs(x)<.001){v(i,w);return}const g=r+.006,m=i.clone().addScaledVector(h,-g*Math.tan(Math.abs(x)/2)),M=m.clone().addScaledVector(new Ce(-h.y,h.x),Math.sign(x)*g);for(let y=0;y<=10;y++){const S=x*y/10,b=m.clone().rotateAround(M,S),z=a&&u===1?ee*yt(Ot,b.x,b.y)[0]/ho:0;v(b,new Ce(Math.cos(h.angle()+S),Math.sin(h.angle()+S)),z)}}),s&&p.push(p[0]);for(let i=1;i<p.length;i++){const u=p[i-1],h=p[i];for(let w=1;w<u.length;w++)e.tri(u[w-1],u[w],h[w]),e.tri(u[w-1],h[w],h[w-1])}if(!s)for(const i of[p[0].slice().reverse(),p[p.length-1]]){const u=i.map(x=>e.pos.slice(x*3,x*3+3)),h=new a0().subVectors(new a0(...u[1]),new a0(...u[0])).cross(new a0().subVectors(new a0(...u[u.length-1]),new a0(...u[0]))).normalize(),w=u.map(x=>e.vertex(x,[h.x,h.y,h.z],0,x[1]));for(let x=2;x<w.length;x++)e.tri(w[0],w[x-1],w[x])}}function Mf(e){const{s:o,o:t}=Zn.lamp,n=(a,c)=>o0(Ue,o+a,t+c),s=(a,c,r=16,l=[0,0])=>{const d=c.map(([v,f])=>Array.from({length:r},(i,u)=>{const h=.081+(v-2.802)*.045/.333,w=(u+.5)*2*Math.PI/r,x=r===4?Math.SQRT2:1,[g,m]=n(f*x*Math.cos(w)+l[0]*h,f*x*Math.sin(w)+l[1]*h);return[g,v,m]})),p=(v,f)=>a.horizontal(d[v].map(([i,,u])=>[i,u]),c[v][0],f);p(0,!1);for(let v=1;v<d.length;v++)for(let f=0;f<r;f++){const i=(f+1)%r;a.quad(d[v-1][f],d[v][f],d[v][i],d[v-1][i])}p(d.length-1,!0)};s(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(e.glass,[[2.802,.081],[3.135,.126]],4);for(const a of[-1,1])for(const c of[-1,1])s(e.ironB,[[2.797,.008],[3.14,.009]],4,[a,c]);s(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function Sf(e,o,t,n,s){const a=new Ct;for(const v0 of Ua)a.horizontal(v0,.098);const c=new Yt(a.build(),o.lawn);c.name="elena-junction-lawns",c.receiveShadow=!0,t.add(c);const r=new Ct;for(const v0 of _c.borders){const Z0=v0.id==="cervantes-elena-lawn-1-curb",it=Z0?[Ua[0][3],...v0.points]:v0.points;Tc(r,it,.106,.145,!1,Z0)}const l=_c.regions.find(v0=>v0.id==="cervantes-lawn-door-path");e.terra.horizontal(l.ring,.006);for(const v0 of Es.planters)Tc(r,v0.ring,v0.wall,v0.height,!0);const d=Ht(Le.origin,Le.along),p=Le.steps[0],[v,f]=yt(Ot,...o0(d,p.width/2+.07,p.back)),i=.235,u=(Le.bed.height-i)*ho/ee;Tc(r,[[5.02,.85],[u,.85],[v,.85],[v,f]].map(([v0,Z0])=>o0(Ot,v0,Z0)),.14,i,!1,!0,Le.bed.height);const w=new Yt(r.build(),o.lawnLime);w.name="elena-lawn-lime",w.receiveShadow=w.castShadow=!0,t.add(w);const x=(v0,Z0,it,E0,x0)=>{const lt=Vn(v0),X0=Z0-it/2,C0=Z0+it/2,J0=Math.sign(x0);for(let K0=0;K0<10;K0++){const F0=X0+it*K0/10;lt(e.timberDark,F0,F0+it/10-.004,x0,x0+J0*.033,.07,E0)}for(const K0 of[X0-.09,C0])lt(e.painted,K0,K0+.09,x0,x0+J0*.085,0,E0+.12);lt(e.painted,X0-.1,C0+.1,x0,x0+J0*.12,E0,E0+.12),lt(e.terra,X0-.04,C0+.04,x0,x0+J0*.2,0,.1),lt(e.ironB,C0-.17,C0-.08,x0+J0*.03,x0+J0*.094,1,1.046)};for(const v0 of Aa.walls.filter(Z0=>Z0.id.startsWith("elena-south-")))for(let Z0=1;Z0<v0.points.length;Z0++){const it=v0.points[Z0-1],E0=v0.points[Z0],x0=ds(it,E0),lt=Sa(it,E0),X0=v0.thickness/2,C0=Vn(x0),J0=v0.id==="elena-south-mouth-patio-wall"&&Z0===1,K0=J0?.765:0,F0=J0?.142:0;if(J0&&C0(e.painted,0,lt,-X0,X0,0,F0),C0(e.painted,K0,lt,-X0,X0,F0,v0.height),C0(e.painted,K0-.025,lt+.025,-X0-.03,X0+.03,v0.height,v0.height+.065),J0){const H=X0+.03;e.painted.horizontal([o0(x0,K0-.025,-H),o0(x0,lt+.025,-H),o0(x0,lt+.025,H),o0(x0,K0-.025,H)],v0.height,!1)}for(const H of v0.doors){const[O]=yt(x0,H.at[0],H.at[1]);O>0&&O<lt&&x(x0,O,H.width,H.height,-X0)}for(const H of Zn.climbers.filter(O=>O.wall===v0.id&&O.segment===Z0-1)){const O=H.side==="west"?1:-1;s.push({p:o0(x0,H.from,O*X0),q:o0(x0,H.to,O*X0),n:[O*x0.cx,O*x0.cz],top:H.height+.24,base:H.height*.46})}if(v0.id===yf&&Z0===1){const H=Zn.sign;[...H.plaques].reverse().forEach((O,Q)=>{const[p0,J]=o0(x0,H.from+H.plaqueWidth/2+Q*(H.plaqueWidth+H.gap),-X0);n.push({x:p0,z:J,y:H.y,nx:-x0.cx,nz:-x0.cz,text:O,w:H.plaqueWidth,h:H.plaqueHeight,darkTiles:!0})})}}for(const v0 of Zn.facade){const Z0=Vn(ds(v0.face[0],v0.face[1]));for(const it of v0.boxes)Z0(e.painted,it.along[0],it.along[1],-it.out[1],-it.out[0],it.y[0],it.y[1])}const g=Es.planters.find(v0=>v0.id==="elena-south-east-bed-mouth");e.coir.horizontal(g.ring,.108),Mf(e);const{wall:m,pergola:M,steps:y}=bn,[S,b]=m.points,z=ds(S,b);Ic(e.painted,m.points,m.thickness,m.height),Ic(e.painted,m.points,m.thickness+.05,.14),x(z,m.door.along,m.door.width,m.door.height,m.thickness/2);const[P,T]=M.points,R=ds(P,T),D=Sa(P,T),A=Vn(R),I=M.depth/2,E=M.width/2;for(const v0 of[0,D])A(e.ironG,v0-E/2,v0+E/2,-.05,.05,0,M.height),A(e.ironG,v0-E,v0+E,-.08,.08,0,.18),A(e.painted,v0-E,v0+E,-I,I,M.height-.1,M.height+.04);const G=new Yn;G.moveTo(-.1,0),G.quadraticCurveTo(D/2,.36,D+.1,0),G.lineTo(D+.1,.13),G.quadraticCurveTo(D/2,.49,-.1,.13),G.closePath();const C=new us(G,{depth:.094,bevelEnabled:!1,curveSegments:24});C.rotateY(-Math.atan2(R.az,R.ax));for(const v0 of[-I,0,I-.094]){const Z0=new Yt(C,o.painted),[it,E0]=o0(R,0,v0);Z0.position.set(it,M.height,E0),Z0.castShadow=Z0.receiveShadow=!0,t.add(Z0)}for(let v0=0;v0<=12;v0++){const Z0=v0/12,it=M.height+.105+.18*(1-(2*Z0-1)**2);A(e.timberDark,Z0*D-.022,Z0*D+.022,-I-.06,I+.06,it,it+.05)}const q=Os.planter,_=Jc;Ic(e.painted,[..._,_[0]],q.wall,q.height),e.coir.horizontal(_,q.height-.025);const L=Vn(ta);L(e.painted,0,y.risers[0],-.41,.41,-.04,.005),y.risers.forEach((v0,Z0)=>{const it=y.risers[Z0+1]??y.end,E0=Dn*(Z0+1)/y.count;L(e.painted,v0,it,-.41,.41,0,E0),L(e.terra,v0+.065,it,-.39,.39,E0,E0+.004)});const W=Vn(Bo),B=zn.gatewayAlong,U=zn.opening/2,N=.51+zn.height;for(const v0 of[-1,1]){W(e.painted,B-.15,B+.15,v0*U,v0*(U+zn.pierWidth),0,N);for(let Z0=0;Z0<=9;Z0++){const it=B-.95+Z0*.09;W(e.ironG,it-.01,it+.01,v0*.816,v0*.842,.54,N-.08)}for(const Z0 of[.54,.73,1.52,N-.3,N-.1])W(e.ironG,B-.97,B-.12,v0*.807,v0*.85,Z0,Z0+.03)}W(e.painted,B-.15,B+.15,-U-zn.pierWidth,U+zn.pierWidth,N,N+zn.headHeight),W(e.painted,B-.2,B+.2,-U-.33,U+.33,N+zn.headHeight,N+zn.headHeight+.07);const V=Os.gateway,[$,X]=V.points,s0=ds($,X),e0=Vn(s0),f0=ds(Os.lane.from,Os.lane.to),y0=-yt(f0,...$)[1]/(s0.ax*f0.cx+s0.az*f0.cz),[R0,L0]=V.opening.map(v0=>y0+v0),st=V.pier;e0(e.painted,0,R0,-.125,.125,0,V.height),e0(e.painted,L0,Sa($,X),-.125,.125,0,V.height);for(const v0 of[R0-st.width,L0])e0(e.painted,v0,v0+st.width,-.37/2,st.depth/2,0,st.height);e0(e.painted,R0,L0,-.125,.125,V.height,st.height),e0(e.painted,R0-.46,L0+.46,-.23,.23,st.height,st.height+.1);for(let v0=0;v0<14;v0++)e0(e.ironB,L0-.042,L0,.11+v0*.106,.126+v0*.106,.05,1.95);for(const v0 of[.05,.88,1.92])e0(e.ironB,L0-.046,L0,.11,1.51,v0,v0+.04)}const Jc=[...Os.planter.ring,...bn.cap.ring.slice(1,-1).reverse()];function zf(e){const o=Lt+.3,t=Lt+O1+.12,n=qs/2+.04;for(const{side:s,bays:a}of d1){const c=(r,l,d,p,v,f,i)=>{const[u,h]=o0(kt,(l+d)/2,s*(p+v)/2);r.obox(u,h,kt.ax,kt.az,d-l,v-p,f,i),f>0&&r.horizontal(Me(kt,l,d,s*p,s*v),f,!1)};for(const r of a)c(e.stucco,r-n-.005,r+n+.005,o-.005,t+.005,Gn-.005,5.8),c(e.stucco,r-n-.005,r+n+.005,t-.06,t+.005,0,Gn);c(e.stucco,.003,1.02,o-.005,Lt+1.005,Gn-.005,5.76),c(e.painted,-.32,.035,Lt-.115,o+.018,0,.74),c(e.painted,-.33,.048,Lt-.126,o+.028,.74,.776)}}function kf(e){const o=e.place,{trunk:t}=e,n=Math.sqrt(e.density),s=on.planting,a=Pe.planting;c(yi(bi(on.outline,-.07),2),on.rise+.09,on.rise+s.height,xt(31701),1),Qi.forEach((r,l)=>c(yi(r,2),Je+.13,Je+a.height,xt(31690+l),0));function c(r,l,d,p,v){const f=Af(r,.17),i=f.length,u=9,h=.13,w=W=>{if(W>u-4){const U=(W-u+4)*Math.PI/6;return[d-h+Math.sin(U)*h,(1-Math.cos(U))*h]}const B=W/(u-3);return[l+(d-h-l)*B,(v?.2:.13)*(1-te.smoothstep(B,0,.45))]},x=(W,B)=>{const[U,N]=w(W),[V,$]=f[B%i],[X,s0]=ka(f,B%i),e0=.024*Math.sin(V*4.1+U*3.4)+.02*Math.sin($*6.3-U*5)+.012*Math.sin((V+$)*13+U*9);return new a0(V-X*(N+e0),U+(W?e0*.8:0),$-s0*(N+e0))},g=[],m=(W,B,U)=>g.push(...W.toArray(),...B.toArray(),...U.toArray()),M=za(f)>0;for(let W=0;W<u-1;W++)for(let B=0;B<i;B++){const[U,N,V,$]=[x(W,B),x(W,B+1),x(W+1,B+1),x(W+1,B)];M?(m(U,V,N),m(U,$,V)):(m(U,N,V),m(U,V,$))}const y=f.map((W,B)=>x(u-1,B));for(const[W,B,U]of p1.triangulateShape(y.map(N=>new Ce(N.x,N.z)),[]))(y[B].z-y[W].z)*(y[U].x-y[W].x)-(y[B].x-y[W].x)*(y[U].z-y[W].z)>0?m(y[W],y[B],y[U]):m(y[W],y[U],y[B]);const S=new Fo;S.setAttribute("position",new ye(g,3)),S.computeVertexNormals();const b=S.clone(),z=b.getAttribute("position"),P=b.getAttribute("normal");for(let W=0;W<z.count;W++)z.setXYZ(W,z.getX(W)-P.getX(W)*.03,z.getY(W)-P.getY(W)*.03,z.getZ(W)-P.getZ(W)*.03);e.cores.push(b);const T=new cn,R=new a0,D=new a0,A=new a0,I=new a0,E=new a0,G=new a0,C=new Ze,q=new Mt;for(let W=0;W<g.length;W+=9){T.a.fromArray(g,W),T.b.fromArray(g,W+3),T.c.fromArray(g,W+6),T.getNormal(R);const B=Math.floor(T.getArea()*(v?640:720)*n+p());for(let U=0;U<B;U++){D.lerpVectors(T.a,T.b,p()).lerp(T.c,1-Math.sqrt(p())),A.set(0,1,0),Math.abs(R.y)>.9&&A.set(1,0,0),A.cross(R).normalize().applyAxisAngle(R,p()*Math.PI);const N=te.smoothstep(D.y,l+.15,d),V=p()<.1+.3*N*(.4+R.y);q.setRGB(k(p,.045,.085),k(p,.13,.215),k(p,.03,.055)).multiplyScalar((.42+.42*N+.12*v)*(.75+.5*Pf(D))),V&&q.multiply(new Mt(1.75,1.4,.95));for(const $ of[-1,1]){I.copy(A).multiplyScalar($).addScaledVector(R,k(p,.18,.75)),I.y+=k(p,-.45,.2)*(1-Math.abs(R.y)),I.normalize(),E.crossVectors(I,R).normalize().applyAxisAngle(I,k(p,-.6,.6)),C.makeBasis(E,I,G.crossVectors(E,I));const X=k(p,.045,.074)+k(p,.008,.032)*v;C.scale(G.set(X*1.15,X,X)).setPosition(D),e.hedge.add(C,q.clone().multiplyScalar(k(p,.8,1.2)))}}}for(let W=0;W<Math.abs(za(f))*26*n;W++){const B=Math.floor(p()*i),U=x(u-1,B),[N,V]=ka(f,B),$=k(p,-.05,.5),X=k(p,.03,.11);for(let s0=0;s0<5;s0++)o(e.hedge,U.x-N*$,U.y+X*s0/5,U.z-V*$,k(p,-.9,.9),s0*2.4+W,k(p,-.7,.7),k(p,.035,.06),new Mt(.1,.2,.05).multiplyScalar(k(p,.6,1.1)))}const _=bi(f,-.22);for(let W=0;W<i;W+=2){const[B,U]=_[W],[N,V]=f[(W+1)%i];t(B+k(p,-.04,.04),l-.12,U+k(p,-.04,.04),(B+N)/2,l+k(p,.1,.24),(U+V)/2,k(p,.008,.017),.005)}const L=Math.round(za(f)*(M?1:-1)*1.6);for(let W=0;W<L;W++){const B=Math.floor(p()*i),U=p()<.6,N=x(U?u-1:u-4,B),[V,$]=ka(f,B),X=U?k(p,0,.35):-.03;for(let s0=0;s0<2;s0++)o(e.flower,N.x-V*X,N.y+(U?.035:0),N.z-$*X,k(p,-.5,.5)+(U?-1.2:0),Math.atan2(V,$),p()*6,k(p,.045,.062),new Mt(.68,.018,.022))}}{const r=xt(3167),l=_a.find(u=>{const[h,w]=yt(u.frame,...aa.at);return h>0&&h<u.length&&Math.abs(w)<.6}),[d]=yt(l.frame,...aa.at),p=aa.spread/2,v=(u,h,w)=>{const[x,g]=o0(l.frame,Math.min(u,l.length-.05),-$1-Math.max(.15,h));return[x,w,g]},f=(u,h,w,x,g,m,M)=>{const y=[],S=Math.max(2,Math.round(m/.2));for(let b=0;b<S;b++){const z=x+k(r,-.3,.3),P=m/S;let T=u+Math.sin(z)*P;const R=Math.min(Je+aa.height,w+Math.cos(z)*P),D=te.clamp(h+k(r,-.035,.035),.16,.32);Math.abs(T-d)>p&&(T=d+Math.sign(T-d)*p);const A=g*(1-.55*(b+1)/S);if(t(...v(u,h,w),...v(T,D,R),g*(1-.55*b/S),A),[u,h,w,x]=[T,D,R,z*.92],y.push([u,h,w]),M<3&&b&&r()<(M?.55:.7)&&f(u,h,w,x+(r()<.5?-1:1)*k(r,.5,1.15),A*.62,m*k(r,.35,.6),M+1),M>0&&w>Je+1.7)for(let I=0;I<Math.round((M===3?5:2)*n);I++){const[E,G,C]=v(u+k(r,-.09,.09),h+k(r,0,.09),w+k(r,-.09,.09));o(e.leaf,E,G,C,r()*6,r()*6,r()*6,k(r,.045,.08),new Mt(k(r,.06,.12),k(r,.15,.24),k(r,.03,.06)))}if(M>1&&u<d-.25&&w>Je+2.2&&r()<.3)for(let I=0;I<7;I++){const[E,G,C]=v(u+k(r,-.09,.09),h+k(r,.02,.12),w+k(r,-.12,.05));o(e.bract,E,G,C,r()*6,r()*6,r()*6,k(r,.04,.06),new Mt(k(r,.42,.62),k(r,.012,.03),k(r,.17,.28)))}}return y},i=f(d,.2,Je,-.12,.052,1.7,0);f(...i[2],.42,.036,2.3,1),f(...i[4],-.55,.036,2.2,1)}{const r=xt(3169),[l,d]=L1.at,p=L1.r,v=new Po(p*.72,p,.11,26,1).translate(l,.045,d);e.mounds.push(v);const f=[[.35,1,3.3,.12,1],[1.7,.7,2.9,.085,2],[2.9,.95,3,.1,3],[4,.4,3.9,.105,4],[5.2,.85,3.5,.09,5],[4.6,.3,1.5,.05,6]];for(const[i,u,h,w]of f){const[x,g]=[l+Math.cos(i)*.2,d+Math.sin(i)*.2],m=[0,.18,.45,.75,1].map(z=>[x+Math.cos(i)*u*z**1.25,h*z,g+Math.sin(i)*u*z**1.25]);m.slice(1).forEach((z,P)=>t(...m[P],...z,w*(P?1.05-P*.09:1.75),w*(1.05-(P+1)*.09)));const[M,y,S]=m[m.length-1],b=h>2?1:.6;for(let z=0;z<Math.round(210*b*Math.min(1,n+.2));z++){const P=z/(210*b),T=.15+2.35*P**.8+k(r,-.12,.12),R=P*.6*b,D=P>.9;o(e.blade,M,y+.12-R,S,T,z*2.4+r()*.4,k(r,-.2,.2),k(r,.85,1.12)*b,D?new Mt(.2,.16,.07):new Mt(k(r,.055,.11),k(r,.14,.23),k(r,.035,.06)).multiplyScalar(1.15-.4*P))}}for(let i=0;i<Math.round(4600*n);i++){const u=r()*Math.PI*2,h=p*Math.sqrt(.12+.88*r()),w=h/p,x=.1+.34*Math.sin(Math.min(1,(1.04-w)*2.6)*1.57)*k(r,.35,1),g=l+Math.cos(u)*h,m=d+Math.sin(u)*h;if(o(e.leaf,g,x,m,k(r,-1.3,1.3),r()*6.3,k(r,-1,1),k(r,.03,.055),new Mt(k(r,.045,.09),k(r,.13,.22),k(r,.03,.05))),i%17===0)for(let M=0;M<5;M++)o(e.flower,g+k(r,-.02,.02),x+.045,m+k(r,-.02,.02),-1.57+k(r,-.6,.6),r()*6,r()*6,k(r,.016,.026),new Mt(k(r,.5,.62),k(r,.17,.25),k(r,.6,.72)))}for(const[i,u,h]of[[4.4,.72,.5],[5.3,.78,.42],[3.3,.7,.4]])for(let w=0;w<26;w++)o(e.blade,l+Math.cos(i)*u*p,.16,d+Math.sin(i)*u*p,.2+1.1*(w/26),w*2.4,0,h*k(r,.8,1.05),new Mt(k(r,.1,.14),k(r,.19,.24),k(r,.13,.17)))}}const Pf=({x:e,y:o,z:t})=>.5+.25*Math.sin(e*6.1+o*5.3)+.25*Math.sin(t*7.7-o*6.9+e*2),za=e=>e.reduce((o,[t,n],s)=>{const[a,c]=e[(s+1)%e.length];return o+t*c-a*n},0)/2;function ka(e,o){const[t,n]=e[(o+e.length-1)%e.length],[s,a]=e[(o+1)%e.length],c=Math.hypot(s-t,a-n)||1,r=za(e)>0?1:-1;return[(a-n)/c*r,-(s-t)/c*r]}const bi=(e,o)=>e.map(([t,n],s)=>{const[a,c]=ka(e,s);return[t+a*o,n+c*o]});function yi(e,o){for(let t=0;t<o;t++)e=e.flatMap(([n,s],a)=>{const[c,r]=e[(a+1)%e.length],l=Math.min(.25,.14/Math.hypot(c-n,r-s));return[[n+(c-n)*l,s+(r-s)*l],[c+(n-c)*l,r+(s-r)*l]]});return e}function Af(e,o){const t=e.map(([l,d],p)=>{const[v,f]=e[(p+1)%e.length];return Math.hypot(v-l,f-d)}),n=t.reduce((l,d)=>l+d,0),s=Math.round(n/o),a=[];let c=0,r=0;for(let l=0;l<s;l++){const d=l*n/s;for(;r+t[c]<d;)r+=t[c++];const p=(d-r)/t[c],[v,f]=e[c],[i,u]=e[(c+1)%e.length];a.push([v+(i-v)*p,f+(u-f)*p])}return a}class Ro{constructor(o,t,n=!0){at(this,"mats",[]);at(this,"cols",[]);this.geo=o,this.mat=t,this.cast=n}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new rr(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)t.setMatrixAt(n,this.mats[n]),t.setColorAt(n,this.cols[n]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function ma(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],n=[],s=[];for(const[r,l]of o)t.push(r,l,-Math.abs(r)*.35),n.push(r/e+.5,l),s.push(0,0,1);const a=[];for(let r=1;r<o.length-1;r++)a.push(0,r,r+1);const c=new Fo;return c.setAttribute("position",new ye(t,3)),c.setAttribute("normal",new ye(s,3)),c.setAttribute("uv",new ye(n,2)),c.setIndex(a),c.computeVertexNormals(),c}function Ec(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],n=[],s=[];for(const[r,l]of t)n.push(r,l,-Math.abs(r)*o-l*l*.12),s.push(r/e+.5,l);const a=[];for(let r=1;r<t.length-1;r++)a.push(0,r,r+1);const c=new Fo;return c.setAttribute("position",new ye(n,3)),c.setAttribute("uv",new ye(s,2)),c.setIndex(a),c.computeVertexNormals(),c}function Dc(e=3){const o=[],t=[],n=[];for(let a=0;a<e;a++){const c=a/e*Math.PI*2,r=o.length/3,l=[[0,0,0]];for(let d=0;d<=6;d++){const p=(d/6-.5)*1.6,v=1-Math.abs(p)*.3,f=c+p*.55;l.push([Math.cos(f)*v,Math.sin(f)*v,.25+Math.abs(p)*.1])}for(const d of l)o.push(d[0],d[2],d[1]),t.push(.5+d[0]*.5,.5+d[1]*.5);for(let d=1;d<l.length-1;d++)n.push(r,r+d,r+d+1)}const s=new Fo;return s.setAttribute("position",new ye(o,3)),s.setAttribute("uv",new ye(t,2)),s.setIndex(n),s.computeVertexNormals(),s}function If(e=22,o=.75){const t=[],n=[],s=[],c=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(c,c+1,c+2,c,c+2,c+3);for(let l=0;l<e;l++){const d=(l/(e-1)-.5)*Math.PI*1.25,p=Math.sin(d),v=Math.cos(d),f=o*(.94+.06*Math.cos(8.4*l)),i=t.length/3,u=w=>-w*w*(.14+.04*Math.sin(4*l))*(.6+Math.abs(d)),h=4;for(let w=0;w<=h;w++){const x=w/h,g=x*f,m=[.003,.021,.018,.014,.004][w],M=p*g,y=.55+v*g,S=u(x)+Math.abs(p)*.05*x;t.push(M-v*m,y+p*m,S,M,y,S+m*.52,M+v*m,y-p*m,S-m*.15),n.push(0,x,.5,x,1,x)}for(let w=0;w<h;w++)for(let x=0;x<2;x++){const g=i+w*3+x;s.push(g,g+1,g+4,g,g+4,g+3)}}const r=new Fo;return r.setAttribute("position",new ye(t,3)),r.setAttribute("uv",new ye(n,2)),r.setIndex(s),r.computeVertexNormals(),r}function Tf(e=2.6,o=34){const t=[],n=[],s=[],a=d=>new a0(0,e*(.42*Math.sin(d*Math.PI*.62)-.3*d*d),-d*e),c=d=>a(Math.min(1,d+.01)).sub(a(Math.max(0,d-.01))).normalize();{const p=t.length/3;for(let v=0;v<=14;v++){const f=v/14,i=a(f),u=.035*(1-f*.8);t.push(i.x-u,i.y+.01,i.z,i.x+u,i.y+.01,i.z),n.push(.45,f,.55,f)}for(let v=0;v<14;v++){const f=p+v*2;s.push(f,f+1,f+3,f,f+3,f+2)}}const r=new a0(0,1,0);for(let d=0;d<o;d++){const p=.1+d/o*.88,v=a(p),f=c(p);for(const i of[-1,1]){const u=(.7*Math.sin(Math.min(1,p*1.05+.08)*Math.PI)+.14)*(.9+.2*((d*7+(i>0?3:0))%5)/5),h=new a0(i*.78,.3-p*.35,0).addScaledVector(f,.5).normalize(),w=t.length/3,x=3;for(let g=0;g<=x;g++){const m=g/x,M=v.clone().addScaledVector(h,u*m).addScaledVector(r,-.22*u*m*m),y=.042*(1-m*.75);t.push(M.x-f.x*y,M.y-f.y*y,M.z-f.z*y,M.x+f.x*y,M.y+f.y*y+.004,M.z+f.z*y),n.push(0,m,1,m)}for(let g=0;g<x;g++){const m=w+g*2;s.push(m,m+1,m+3,m,m+3,m+2)}}}const l=new Fo;return l.setAttribute("position",new ye(t,3)),l.setAttribute("uv",new ye(n,2)),l.setIndex(s),l.computeVertexNormals(),l}function Ef(){const e=[],o=[],t=[],n=c=>new a0(.03*Math.sin(c*5),.1*c-.3*c*c,-.5*c),s=new a0(0,1,0);for(let c=0;c<6;c++){const r=c===5?.12:c%2?1:-1,l=n(.12+c*.176),d=new a0(r*.85,.12,c===5?-1:-.55).normalize(),p=.3-.012*c,v=new a0().crossVectors(d,s).normalize();for(let f=0;f<6;f++){const i=(f+1)/6,u=l.clone().addScaledVector(d,p*i).addScaledVector(s,-.17*i*i),h=.098*(1-.45*Math.abs(i-.45));for(const w of[-1,1]){const x=v.clone().multiplyScalar(w).addScaledVector(d,.35).addScaledVector(s,-.22).normalize(),g=d.clone().multiplyScalar(h*.24),m=e.length/3,M=u.clone().addScaledVector(x,h*.5),y=u.clone().addScaledVector(x,h);for(const S of[u,M.clone().add(g),y,M.clone().sub(g)])e.push(S.x,S.y,S.z);o.push(.5,0,1,.5,.5,1,0,.5),t.push(m,m+1,m+2,m,m+2,m+3)}}}const a=new Fo;return a.setAttribute("position",new ye(e,3)),a.setAttribute("uv",new ye(o,2)),a.setIndex(t),a.computeVertexNormals(),a}const gs=new Ze,t1=new ts,e1=new vl,B1=new a0,ws=new a0;function _t(e,o,t,n,s,a,c,r,l){e1.set(s,a,c,"YXZ"),t1.setFromEuler(e1),B1.set(o,t,n),ws.set(r,r,r),gs.compose(B1,t1,ws),e.add(gs,l)}function Zt(e,o=0){return o===1?new Mt(k(e,.04,.075),k(e,.12,.2),k(e,.03,.055)):o===2?new Mt(k(e,.09,.15),k(e,.18,.27),k(e,.045,.08)):new Mt(k(e,.05,.11),k(e,.15,.27),k(e,.03,.065))}function In(e){return new Mt(k(e,.55,.78),k(e,.015,.05),k(e,.2,.36))}function Df(e,o,t,n,s=[]){const a=new mo;a.name="foliage";const c=xt(20261212),r=new Ro(ma(),e.leaves),l=new Ro(ma(.55),e.leaves),d=new Ro(ma(.7),e.leaves),p=new Ro(Dc(3),e.bracts),v=new Ro(Dc(5),e.bracts,!1),f=new Ro(If(),e.fronds),i=new Ro(Tf(),e.fronds),u=new Ro(Ec(.16),e.fronds),h=new Ro(Ef(),e.leaves),w=new Ro(Ec(.05,.2),e.leaves,!1),x=[],g=[],m=new Ro(Dc(3),e.bracts,!1),M=new Ro(ma(.5),e.bark,!1),y=new Ro(Ec(.035,.15),e.leaves,!0),S=xt(4242),b=new Ct,z=[],P=[],T=[],R=[],D=[],A=[],I=Math.max(.3,t),E=(j,F,Z,K,Y,r0,c0,i0,A0=z)=>{const u0=Math.hypot(K-j,Y-F,r0-Z),q0=new Po(i0,c0,u0,7,1,!0);q0.translate(0,u0/2,0);const tt=new a0(K-j,Y-F,r0-Z).normalize();q0.applyQuaternion(new ts().setFromUnitVectors(new a0(0,1,0),tt)),q0.translate(j,F,Z),A0.push(q0)},G=(j,F)=>.055*Math.sin(18*j.x+13*j.y+22*j.z+F),C=(j,F,Z,K,Y)=>{const r0=new Ko(K,K>.3?2:1),c0=r0.getAttribute("position");for(let i0=0;i0<c0.count;i0++){const A0=new a0().fromBufferAttribute(c0,i0),u0=1+G(A0,j);c0.setXYZ(i0,A0.x*u0,A0.y*u0*Y,A0.z*u0)}r0.translate(j,F,Z),x.push(r0)},q=(j,F,Z,K,Y,r0,c0=r,i0=.09,A0,u0=c)=>{C(j,F,Z,K*.94,.85);const q0=Math.round(Y*I);for(let tt=0;tt<q0;tt++){const V0=u0()*2-1,z0=u0()*Math.PI*2,m0=K*(.79+.14*Math.cbrt(u0())),k0=Math.sqrt(1-V0*V0)*Math.cos(z0),W0=Math.sqrt(1-V0*V0)*Math.sin(z0),I0=j+k0*m0,P0=F+V0*m0*.85,_0=Z+W0*m0;if(!(P0<.02))if(A0&&u0()<A0.frac)_t(A0.sc,I0,P0,_0,u0()*6,u0()*6,u0()*6,A0.size*k(u0,.7,1.3),A0.col());else{const $0=Math.atan2(k0,W0);_t(c0,I0,P0,_0,Math.acos(Math.max(-1,Math.min(1,V0)))+k(u0,-.5,.5),$0+k(u0,-.6,.6),k(u0,-.6,.6),i0*k(u0,.75,1.25),Zt(u0,r0))}}};for(const j of s){const F=j.hall?Jo([r.mats,r.cols,x]):void 0;q(j.x,j.y,j.z,j.r,Math.round(j.n*1.6),1,r,.092,j.flower==="red"?{col:()=>new Mt(.72,k(c,.01,.05),.03),frac:.14,sc:v,size:.032}:void 0),F==null||F()}const _=xt(2520),L=(j,F,Z,K,Y,r0,c0,i0)=>{const A0=St+(K+Z)/2,[u0,q0]=o0(kt,j,F),tt=St+Z+.04;E(u0,St+(j===8.25?.43:.28),q0,u0,tt,q0,.029,.019);for(const I0 of[-1,1]){const[P0,_0]=o0(kt,j+Y*I0*.45,F+r0*I0*.4);E(u0,tt,q0,P0,A0,_0,.017,.007)}const V0=new Ko(1,4),z0=V0.getAttribute("position"),m0=I0=>Math.sign(I0)*Math.pow(Math.abs(I0),j===8.25?.72:.51);for(let I0=0;I0<z0.count;I0++){const P0=z0.getX(I0),_0=z0.getY(I0),$0=z0.getZ(I0),gt=Math.sin(P0*7+_0*6+$0*5+j*F),et=j===8.25?1+.095*gt+.075*Math.cos(10*$0-5*P0+F)+.08*_0:1+.047*gt,[dt,U0]=o0(kt,j+m0(P0)*Y*et,F+c0*_0+m0($0)*r0*et*(.94+.1*_0));z0.setXYZ(I0,dt,A0+(m0(_0)*et+c0*$0*2)*(K-Z)/2,U0)}V0.computeVertexNormals(),x.push(V0);const k0=new a0,W0=new a0;for(let I0=0;I0<i0*I;I0++){const P0=Math.floor(_()*z0.count/3)*3;k0.fromBufferAttribute(z0,P0).lerp(W0.fromBufferAttribute(z0,P0+1),_()),k0.lerp(W0.fromBufferAttribute(z0,P0+2),_()**2);const _0=Math.atan2(k0.x-u0,k0.z-q0)+k(_,-.85,.85),$0=Math.PI/2-(k0.y-A0)*1.8+k(_,-.7,.7),gt=te.smoothstep((k0.y-A0)/(K-Z),.11,.46),et=Zt(_,1).multiplyScalar(k(_,.55,1.22)+(k0.y-A0)*.45);j===8.25&&et.multiplyScalar(.57+.23*gt),et.multiply(new Mt(.71+1.85*gt,.77+1.21*gt,.78+.24*gt)),_t(r,k0.x,k0.y,k0.z,$0,_0,_()*6.28,k(_,.055,I0%9===0?.19:.12),et)}};L(8.25,-1,.49,1.36,.41,.42,-.065,1450),L(8.25,1,.47,1.16,.42,.47,.087,1450),L(9.55,-.91,.34,1.22,.72,.31,-.02,1300),L(10.08,.92,.35,1.37,.73,.37,.02,1550),L(11.15,-.93,.35,1.36,.73,.3,.015,1300),L(11.55,.94,.35,1.48,.68,.36,-.03,1500);const W=xt(2202),[B,U]=o0(kt,9.66,-.94),N=St+1.99,[V,$]=o0(kt,9.636,-.93);E(V,St+.28,$,B,N,U,.055,.034);const X=new Ci(1,1,1,9),s0=X.getAttribute("position");for(let j=0;j<s0.count;j++){const F=Math.floor(j/2)/9;s0.setXYZ(j,s0.getX(j)*.043*(1-F**3),.26*F-1.06*F*F,.45*(1-(1-F)**2))}X.computeVertexNormals();const e0=new Ro(X,e.fronds),f0=xt(2519);for(let j=0;j<86;j++){const F=j%5===0,Z=F?k(f0,-1.65,-1.16):k(f0,-.41,.18),K=j*2.4,Y=k(f0,-.42,.42),r0=F?k(f0,.39,.69):k(f0,.7,1.14),i0=-(kt.cx*Math.sin(K)+kt.cz*Math.cos(K))*(.45*Math.cos(Z)-.8*Math.sin(Z)),A0=(qe.hw-.97)/Math.max(.01,i0);_t(e0,B,N,U,Z,K,Y,Math.min(r0,A0),Zt(f0,2).multiplyScalar(k(f0,.32,1.02)))}for(let j=0;j<290;j++)W();for(const j of[-1,1]){const[F,Z]=o0(kt,j<0?11.15:11.55,j*.94),K=St+2.44;E(F,St+.25,Z,F,K,Z,.046,.025);for(let Y=0;Y<8;Y++){const r0=Y===0,c0=k(W,10,12.8),i0=j*k(W,.23,1),A0=k(W,3.24,3.61),[u0,q0]=r0?o0(kt,j<0?10.48:11.06,j<0?-.17:.09):o0(kt,c0,i0),tt=r0?j<0?3.5:3.38:A0;E(F,K,Z,u0,tt,q0,.021,.006),q(u0,tt,q0,k(W,.24,.43),240,2,r,.12,{col:()=>In(W),frac:.027,sc:p,size:.054},W)}}const y0=xt(2521);for(const j of[-1,1]){const[F,Z]=o0(kt,j<0?11.15:11.55,j*.94),[K,Y]=o0(kt,j<0?10.35:10.83,j*.17),r0=St+2.75;E(F,St+2.44,Z,K,r0,Y,.018,.009);for(let c0=0;c0<7;c0++){const i0=.22+.13*c0,A0=[F+(K-F)*i0,r0-.31*(1-i0),Z+(Y-Z)*i0],u0=j<0?10.5:11,[q0,tt]=o0(kt,u0+k(y0,-.32,.32),j*(.64-.79*i0+k(y0,-.14,.14))),V0=k(y0,2.82,3.13);E(...A0,q0,V0,tt,.008,.002);for(let z0=0;z0<56*I;z0++){const m0=k(y0,.18,1);_t(r,A0[0]+m0*(q0-A0[0]),A0[1]+m0*(V0-A0[1]),A0[2]+m0*(tt-A0[2]),k(y0,.3,2.95),z0*2.4,y0()*6.28,k(y0,.068,.145),Zt(y0,2).multiplyScalar(k(y0,.7,1.65)))}}}for(const j of[-1,1]){const F=Xe.a0+(j<0?1.7:1.1),[Z,K]=o0(kt,F,j*(Xe.path+.14)),Y=St+.49;E(Z,St,K,Z,Y,K,.032,.019);for(let r0=0;r0<5;r0++){const[c0,i0]=o0(kt,F+k(W,-.35,.35),j*k(W,.5,1.02)),A0=Y+k(W,.08,j<0?.86:.49);E(Z,Y,K,c0,A0,i0,.014,.005),q(c0,A0,i0,k(W,.18,.32),118,2,r,.115,void 0,W)}}const R0=xt(3164),{from:L0,to:st}=so.lane,v0=Ht(st,[st[0]-L0[0],st[1]-L0[1]]),Z0=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],it=[];for(const[j,[F,Z,K,Y]]of Z0.entries()){const[r0,c0]=o0(v0,-F,Z),i0=K+k(R0,-.04,.04);E(r0,0,c0,r0,i0,c0,.078,.055);const A0=j===1||j===3;if(A0){it.push(new a0(r0,i0,c0));const u0=new ml(.055,7,-Math.PI/2);z.push(u0.rotateX(-Math.PI/2).translate(r0,i0,c0))}for(let u0=0;u0<19;u0++){const q0=(u0<6?.15:.66)+R0()*.61,tt=Y*k(R0,.64,1.04),V0=Zt(R0,2);A0&&V0.multiplyScalar(u0<6?.71:.52),_t(f,r0,i0,c0,-q0,2.4*u0+j,.19*Math.sin(3*j+u0),tt,V0)}}const E0=xt(28002967);for(const{x:j,y:F,z:Z}of it){const K=E0()*Math.PI*2;for(let Y=0;Y<24;Y++){const r0=Y/23,c0=1.07+1.43*r0+k(E0,-.18,.18),i0=K+2.4*Y+k(E0,-.24,.24),A0=k(E0,-.5,.5),u0=k(E0,.33,.435),q0=Zt(E0,2).multiplyScalar(k(E0,.37,.65));q0.r*=1+.37*r0,_t(f,j,F,Z,-c0,i0,A0,u0,q0)}}for(const j of[-1,1])for(const F of[1.3,2.2,4.7,5.6,6.5,7.4]){const[Z,K]=o0(Fe,F,j*.97);for(const Y of[-.23,0,.23])for(let r0=0;r0<32;r0++)_t(u,Z+Y*Fe.ax,.313,K+Y*Fe.az,-k(R0,.18,1.35),2.4*r0,0,k(R0,.25,.49),Zt(R0,2).multiplyScalar(r0%4?1:2.4))}const x0=Pr.trees[0],[lt,X0]=x0.point,C0=Jo([r.mats,r.cols,x]);q(lt,1.65,X0,.65,820,1,r,.08),C0(),D.push({x:lt,z:X0,r:.14});const J0=(j=!1)=>Jo([...[r,l,d,p,v,f,i,u,w,m,M,y].flatMap(F=>[F.mats,F.cols]),...j?[]:[D,A],x,g,z,T,R,b.idx]),K0=Ht(Le.origin,Le.along),F0=o.beds;let H=!1,O=!1;for(let j=0;j<F0.length;j++){const F=F0[j];if(F.width<.3)continue;const[Z,K]=yt(Ue,F.x,F.z),Y=Z>.7&&Z<2.2&&K<0&&K>-1.55,[r0,c0]=yt(kt,F.x,F.z),i0=F.lane==="elena-north"&&Math.abs(r0+2.86)<.12&&Math.abs(c0)<2.42,[A0,u0]=yt(K0,F.x,F.z),q0=F.lane==="cervantes"&&Math.abs(A0-.72)<.1&&Math.abs(u0+.6)<.1,tt=F.lane==="cervantes"&&Math.abs(A0+1.08)<.1&&Math.abs(u0+.6)<.1,V0=Math.abs(K+1.643)<.04,z0=F.lane==="cervantes"&&Math.abs(Z-1.44)<.04&&(V0||Math.abs(K+2.243)<.04),[m0,k0]=yt(Ot,F.x,F.z),W0=F.lane==="cervantes"&&m0>-6.71&&m0<-4.59&&Math.abs(k0-1.397)<.01;W0&&(H=!0);const I0=F.lane==="cervantes"&&m0>-7.31&&m0<-3.98&&Math.abs(k0+1.403)<.01;I0&&(O=!0);const P0=W0||I0?Jo([x,r.mats,r.cols,d.mats,d.cols,v.mats,v.cols,u.mats,u.cols]):z0?Jo([x,r.mats,r.cols,v.mats,v.cols]):q0||tt?Jo([x,g,r.mats,r.cols,v.mats,v.cols]):i0?J0(!0):F.lane==="cervantes"&&(Y||Lc(F.x,F.z))?J0():void 0,$0=F.lane==="cervantes"&&Math.abs(u0+.6)<.1&&A0>-1.8&&A0<-1.4?Jo([x,g,r.mats,r.cols,v.mats,v.cols]):void 0,gt=F0[j-1];gt&&gt.lane===F.lane&&Math.hypot(gt.x-F.x,gt.z-F.z)<.9;const et=Math.floor(F.s/6.5)+(F.nx>0?100:0),dt=xt(et*7919+F.lane.length*31)(),U0=F.width;{const H0=Math.min(.42,U0*.55),nt=[new Mt(.85,.8,.72),new Mt(.75,.22,.42),new Mt(.45,.3,.75),new Mt(.9,.55,.08)][Math.floor(xt(et*31+7)()*4)];U0>.8&&j%3===1&&q(F.x,.45,F.z,Math.min(.5,U0*.4),180,0,r,.08),q(F.x,.18,F.z,H0,150,0,r,.07,{col:()=>nt.clone().multiplyScalar(k(c,.8,1.1)),frac:.16,sc:v,size:.026})}{const H0=F.lane==="garden"?St:0,nt=-F.nz,zt=F.nx;if(j%2===0&&U0>.35){const Bt=new ba(1,12,6,0,Math.PI*2,0,Math.PI/2);Bt.scale(Math.min(.6,U0*.6),.2+.06*S(),.45),Bt.rotateY(Math.atan2(F.nx,F.nz)),Bt.translate(F.x,H0+.08,F.z),g.push(Bt);const Et=xt(j*977+et)();if(Et<.5){const Xt=Math.min(.62,U0*.5)*k(S,.85,1.15);if(q(F.x,H0+.14+Xt*.75,F.z,Xt,560,0,r,.095,S()<.35?{col:()=>new Mt(.9,.86,.8),frac:.06,sc:v,size:.02}:void 0,S),F.lane==="elena-north"&&F.nx<0&&Math.abs(F.s-29.25)<.1){const Rt=xt(2461),Kt=new a0(0,1,0);for(let oe=0;oe<Math.round(560*Math.sqrt(I));oe++){const Qt=k(Rt,-.63,1),se=Rt()*Math.PI*2,he=Math.sqrt(1-Qt*Qt),me=new a0(he*Math.cos(se),Qt,he*Math.sin(se)),fe=me.clone().multiplyScalar(.94*Xt);fe.multiplyScalar(.94+G(fe,F.x));const be=new a0(F.x+fe.x,H0+.14+Xt*.75+.85*fe.y,F.z+fe.z);for(let ao=0;ao<4;ao++){const qo=se+2.4*ao,vn=me.clone().add(new a0(.71*Math.cos(qo),k(Rt,-.28,.68),.71*Math.sin(qo))).normalize();t1.setFromUnitVectors(Kt,vn).multiply(new ts().setFromAxisAngle(Kt,Rt()*Math.PI)),ws.setScalar(k(Rt,.082,.132)),l.add(gs.compose(be,t1,ws),Zt(Rt,1).multiplyScalar(k(Rt,.72,1.62)))}}}}else if(Et<.72){const Xt=Et>.56,Rt=Math.round(120*I);for(let Kt=0;Kt<Rt;Kt++){const oe=S()*Math.PI*2,Qt=Math.sqrt(S())*Math.min(.32,U0*.4),se=F.x+Math.cos(oe)*Qt,he=F.z+Math.sin(oe)*Qt,me=k(S,.5,.9)*(1-Qt*.8),fe=new Mt(k(S,.12,.2),k(S,.2,.28),k(S,.12,.18));_t(y,se,H0+.1,he,k(S,-.35,.35)+(Qt>.2?.2:0),S()*6.3,k(S,-.3,.3),me,fe),Xt&&S()<.45&&_t(v,se+k(S,-.03,.03),H0+.1+me*.95,he+k(S,-.03,.03),S()*6,S()*6,S()*6,.022,new Mt(k(S,.32,.42),k(S,.2,.26),k(S,.62,.78)))}}else{for(let Rt=0;Rt<16;Rt++){const Kt=Rt/16*Math.PI*2+S()*.3,oe=Rt<5?k(S,.15,.4):k(S,.6,1.15),Qt=new Mt(k(S,.17,.22),k(S,.26,.32),k(S,.22,.27));_t(u,F.x,H0+.16,F.z,-oe,Kt,0,k(S,.75,1),Qt)}D.push({x:F.x,z:F.z,r:.3})}}const Dt=Math.round(k(S,2,6)*I);for(let Bt=0;Bt<Dt;Bt++){const Et=U0/2+.16+Math.pow(S(),2)*.4,Xt=k(S,-.35,.35),Rt=F.x-F.nx*Et+nt*Xt,Kt=F.z-F.nz*Et+zt*Xt;S()<.7?_t(m,Rt,H0+.004,Kt,-Math.PI/2+k(S,-.2,.2),S()*6.3,0,k(S,.025,.04),In(S)):_t(M,Rt,H0+.006,Kt,-Math.PI/2+k(S,-.25,.25),S()*6.3,0,k(S,.05,.08),new Mt(k(S,.45,.6),k(S,.3,.4),k(S,.12,.18)))}}if(dt<.2){const H0=.75+.35*xt(et*13)(),nt=new ln(.62,H0,Math.min(U0,.95)*.9);nt.lookAt(new a0(F.nx,0,F.nz)),nt.translate(F.x,H0/2,F.z),x.push(nt);const zt=340;for(let Dt=0;Dt<zt*I;Dt++){const Bt=c(),Et=k(c,-.3,.3),Xt=Math.min(U0,.95)*.45,Rt=Bt<.35?k(c,-Xt,Xt):(Bt<.7?-1:1)*(Xt-.002),Kt=F.x-F.nz*Et+F.nx*Rt,oe=F.z+F.nx*Et+F.nz*Rt,Qt=Bt<.35?H0-.002:k(c,.05,H0);_t(l,Kt,Qt,oe,k(c,-1.5,1.5),c()*6.3,k(c,-1,1),.065*k(c,.8,1.2),Zt(c,1))}}else if(dt<.62){if(j%2===0){const H0=Math.min(.55,U0*.55),nt=dt<.52;q(F.x,H0*.95,F.z,H0,160,0,r,.07,nt?{col:()=>new Mt(k(c,.3,.4),k(c,.45,.55),k(c,.75,.9)),frac:.22,sc:v,size:.018}:{col:()=>new Mt(.75,k(c,.02,.06),.04),frac:.08,sc:v,size:.025})}}else if(dt<.8){if(j%2===0){const H0=Math.round(16*I);for(let nt=0;nt<H0;nt++){const zt=c()*Math.PI*2,Dt=k(c,.3,1.1);_t(d,F.x+k(c,-.2,.2),k(c,.05,.3),F.z+k(c,-.2,.2),-Dt,zt,0,k(c,.22,.38),Zt(c,0))}}}else if(dt<.88&&j%6===0&&U0>.6){for(let H0=0;H0<3;H0++){const nt=H0/3*Math.PI*2+c(),zt=k(c,.38,.5);q(F.x+Math.cos(nt)*.22,zt*.95+k(c,0,.25),F.z+Math.sin(nt)*.22,zt,200,0,r,.075,{col:()=>new Mt(.9,.86,.78),frac:.05,sc:v,size:.02})}D.push({x:F.x,z:F.z,r:.35})}else q(F.x,.18,F.z,.3,90,0,r,.07);if($0){$0();const H0=xt(25392463),nt=xt(24632539),zt=(Qt,se,he)=>{const[me,fe]=o0(K0,Qt,se);return new a0(me,he,fe)},Dt=new ln(2,2,2,12,9,6).toNonIndexed(),Bt=Dt.getAttribute("position"),Et=new a0,Xt=new a0;for(let Qt=0;Qt<Bt.count;Qt++){Et.fromBufferAttribute(Bt,Qt),Xt.copy(Et).clampScalar(-.73,.73),Et.sub(Xt).setLength(.27).add(Xt);const{x:se,y:he,z:me}=Et,be=.356+(1.125-.071*se+.029*Math.sin(6*se+2*me)+.015*Math.sin(13*se-4*me)-.356)*(.5+.5*he),ao=te.smoothstep(be,.51,.67),qo=-.872+.153*me+ao*(.061*me-.055+.013*Math.sin(8*se+5*he)),vn=zt(-2.074+.49*se+.008*Math.sin(5*he+3*me),qo,be);Bt.setXYZ(Qt,vn.x,vn.y,vn.z)}Dt.computeVertexNormals(),x.push(Dt);const Rt=new cn,Kt=new a0,oe=new a0;for(let Qt=0;Qt<Bt.count;Qt+=3){Rt.setFromAttributeAndIndices(Bt,Qt,Qt+1,Qt+2).getNormal(Kt);const he=-(Kt.x*K0.cx+Kt.z*K0.cz)<-.65?530:2450,me=Math.floor(Rt.getArea()*he*Math.sqrt(I)+H0());for(let fe=0;fe<me;fe++){if(oe.lerpVectors(Rt.a,Rt.b,H0()).lerp(Rt.c,1-Math.sqrt(H0())),oe.y<.54)continue;const be=Zt(H0,1).multiplyScalar(k(H0,.78,1.52)+.43*Kt.y);be.r*=1.45,be.b*=.78;const ao=k(H0,.038,.067)*te.smoothstep(oe.y,.53,.613);_t(l,oe.x,oe.y,oe.z,k(H0,.25,2.7),H0()*6.28,H0()*6.28,ao,be)}}for(const Qt of[-1.76,-1.974,-2.21,-2.406]){const se=zt(Qt,-.473,.369),he=zt(Qt-.03,-.527,.908);E(se.x,se.y,se.z,he.x,he.y,he.z,.014,.008);for(let me=0;me<5;me++){const fe=zt(Qt+k(nt,-.114,.106),k(nt,-.639,-.412),k(nt,1.102,1.316));E(he.x,he.y,he.z,fe.x,fe.y,fe.z,.006,.002);for(let be=0;be<40*I;be++)oe.lerpVectors(he,fe,Math.sqrt(nt())),_t(r,oe.x,oe.y,oe.z,k(nt,.18,2.4),be*2.4,nt()*6.28,k(nt,.045,.083),Zt(nt,2).multiplyScalar(k(nt,.73,1.37)));if(me%2===0)for(let be=0;be<5;be++)oe.lerpVectors(he,fe,k(nt,.91,1)),_t(v,oe.x,oe.y,oe.z,nt()*3,be*2.4,nt()*6.28,k(nt,.016,.026),new Mt(.39,.51,.92))}}}if(P0==null||P0(),z0){const H0=xt(V0?22652539:25392265),nt=new Ko(1,3),zt=nt.getAttribute("position"),Dt=se=>Math.sign(se)*Math.pow(Math.abs(se),.69);for(let se=0;se<zt.count;se++){const he=Dt(zt.getX(se)),me=Dt(zt.getY(se)),fe=Dt(zt.getZ(se)),be=.013*Math.sin(10*fe+4*he)+.009*Math.cos(9*he-3*fe),ao=(V0?.248-.094*fe:.435-.047*fe)+be,qo=V0?-.122+fe*.198:fe*.368,vn=V0?-.012:.096,[G2,W2]=o0(Ue,Z+he*((V0?.327:.389)+be),K+qo);zt.setXYZ(se,G2,vn+(.5+.5*me)*(ao-vn),W2)}nt.computeVertexNormals(),x.push(nt);const Bt=new cn,Et=new a0,Xt=new a0,Rt=new a0,Kt=new a0,oe=new a0,Qt=new Ze;for(let se=0;se<zt.count;se+=3){Bt.setFromAttributeAndIndices(zt,se,se+1,se+2).getNormal(Et);const he=-Et.x*Ue.ax-Et.z*Ue.az,me=Math.floor(2350*Math.sqrt(I)*Bt.getArea()*Math.max(.12,he,.88*Et.y)+H0());for(let fe=0;fe<me;fe++){if(Xt.lerpVectors(Bt.a,Bt.b,H0()).lerp(Bt.c,1-Math.sqrt(H0())),Xt.y<(V0?.124:.185))continue;Rt.set(0,1,0),Math.abs(Et.y)>.94&&Rt.set(1,0,0),Rt.cross(Et).normalize().applyAxisAngle(Et,H0()*6.28).addScaledVector(Et,k(H0,.31,1.03)).normalize(),Kt.crossVectors(Rt,Et).normalize().applyAxisAngle(Rt,k(H0,-.68,.68)),Qt.makeBasis(Kt,Rt,oe.crossVectors(Kt,Rt));const be=Zt(H0,2).multiplyScalar(k(H0,1.05,1.93)+.55*Math.max(0,Et.y));be.r*=1.38,be.b*=.71;const[,ao]=yt(Ue,Xt.x,Xt.z),qo=Math.min(k(H0,.048,.076),.82*(-1.53-ao));l.add(Qt.scale(oe.set(1.18*qo,qo,qo)).setPosition(Xt),be)}}}}if(H){const j=xt(24632539),F=new ln(2,2,2,22,8,6).toNonIndexed(),Z=F.getAttribute("position"),K=new a0,Y=new a0;for(let u0=0;u0<Z.count;u0++){K.fromBufferAttribute(Z,u0),Y.copy(K).clampScalar(-.73,.73),K.sub(Y).setLength(.27).add(Y);const{x:q0,y:tt,z:V0}=K,m0=.36+(1.22-.032*q0+.047*Math.sin(6*q0+1.8*V0)+.026*Math.sin(14*q0-3*V0)-.36)*(.5+.5*tt),k0=te.smoothstep(m0,.515,.695),W0=1.172+.202*V0+k0*(.043*V0-.036+.018*Math.sin(9*q0+4*tt)),[I0,P0]=o0(Ot,-5.55+1.285*q0,W0);Z.setXYZ(u0,I0,m0,P0)}F.computeVertexNormals(),x.push(F);const r0=new cn,c0=new a0;for(let u0=0;u0<Z.count;u0+=3){r0.setFromAttributeAndIndices(Z,u0,u0+1,u0+2).getNormal(c0);const tt=-c0.x*Ot.cx-c0.z*Ot.cz<-.6?320:1900,V0=Math.floor(tt*r0.getArea()*Math.sqrt(I)+j());for(let z0=0;z0<V0;z0++){if(K.lerpVectors(r0.a,r0.b,j()).lerp(r0.c,1-Math.sqrt(j())),K.y<.528)continue;const m0=Zt(j,2).multiplyScalar(k(j,.63,1.31)+.26*c0.y);m0.b*=.76;const k0=k(j,.042,.074)*te.smoothstep(K.y,.52,.61);_t(l,K.x,K.y,K.z,k(j,.24,2.58),j()*6.28,j()*6.28,k0,m0)}}const i0=xt(28002463),A0=xt(24552463);for(const u0 of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[q0,tt]=o0(Ot,u0,1.56),[V0,z0]=o0(Ot,u0+.026,1.48);E(q0,.364,tt,V0,1.018,z0,.016,.009);for(let m0=0;m0<5;m0++){const[k0,W0]=o0(Ot,u0+k(i0,-.145,.114),k(i0,1.34,1.56)),I0=k(i0,1.23,1.446);E(V0,1.018,z0,k0,I0,W0,.006,.002);for(let P0=0;P0<Math.round(31*I);P0++){const _0=Math.sqrt(A0());_t(r,V0+_0*(k0-V0),1.018+_0*(I0-1.018),z0+_0*(W0-z0),k(A0,.2,2.41),P0*2.4,A0()*6,k(A0,.041,.079),Zt(A0,2))}if(m0===1||m0===4)for(let P0=0;P0<4;P0++)_t(v,k0,I0,W0,i0()*6,P0*2.4,i0()*6,k(i0,.014,.024),new Mt(.37,.49,.85))}}}if(O){const j=xt(24642265),F=xt(25392464),Z=new ln(2,2,2,30,7,6).toNonIndexed(),K=Z.getAttribute("position"),Y=new a0,r0=new a0,c0=m0=>.438+.43*Math.exp(-(((m0+6.07)/.684)**2))+.391*Math.exp(-(((m0+4.61)/.505)**2))+.078*Math.sin(5*m0-1.58);for(let m0=0;m0<K.count;m0++){Y.fromBufferAttribute(K,m0),r0.copy(Y).clampScalar(-.62,.62),Y.sub(r0).setLength(.38).add(r0);const{x:k0,y:W0,z:I0}=Y,P0=-5.635+1.96*k0,_0=c0(P0)+.041*Math.sin(8*P0+3*I0)+.019*Math.cos(13*P0-7*I0),$0=-.013+(.5+.5*W0)*(_0+.013),gt=-1.363+.294*I0+.048*Math.sin(4*P0+W0)+.023*Math.sin(10*P0+4*W0)-.04*W0*W0,[et,dt]=o0(Ot,P0,gt);K.setXYZ(m0,et,$0,dt)}Z.computeVertexNormals(),x.push(Z);const i0=new cn,A0=new a0,u0=new a0,q0=new a0,tt=new a0,V0=new Ze;for(let m0=0;m0<K.count;m0+=3){i0.setFromAttributeAndIndices(K,m0,m0+1,m0+2).getNormal(A0);const k0=A0.x*Ot.cx+A0.z*Ot.cz,W0=1730*Math.max(.125,k0,.86*A0.y),I0=Math.floor(i0.getArea()*W0*Math.sqrt(I)+F());for(let P0=0;P0<I0;P0++){if(Y.lerpVectors(i0.a,i0.b,F()).lerp(i0.c,1-Math.sqrt(F())),Y.y<.128)continue;u0.set(0,1,0),Math.abs(A0.y)>.94&&u0.set(1,0,0),u0.cross(A0).normalize().applyAxisAngle(A0,F()*6.28).addScaledVector(A0,k(F,.29,1.19)).normalize(),q0.crossVectors(u0,A0).normalize().applyAxisAngle(u0,k(F,-.68,.68)),V0.makeBasis(q0,u0,tt.crossVectors(q0,u0));const _0=k(F,.056,.092),$0=Zt(F,2).multiplyScalar(k(F,.85,1.57)+.43*A0.y);$0.b*=.81,l.add(V0.scale(tt.set(1.18*_0,_0,_0)).setPosition(Y),$0)}}const z0=xt(22652464);for(const m0 of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[k0,W0]=o0(Ot,m0,-1.402),[I0,P0]=o0(Ot,m0+.023,-1.264),_0=.67*c0(m0);E(k0,-.012,W0,I0,_0,P0,.014,.008);for(let $0=0;$0<5;$0++){const gt=m0+k(j,-.17,.16),[et,dt]=o0(Ot,gt,k(j,-1.325,-1.018)),U0=c0(gt)+k(j,.02,.168);E(I0,_0,P0,et,U0,dt,.006,.002);for(let H0=0;H0<Math.round(24*I);H0++){const nt=Math.sqrt(z0());_t(r,I0+nt*(et-I0),_0+nt*(U0-_0),P0+nt*(dt-P0),k(z0,.18,2.24),H0*2.4,z0()*6,k(z0,.046,.085),Zt(z0,2).multiplyScalar(k(z0,.91,1.57)))}if($0===1||$0===4)for(let H0=0;H0<5;H0++)_t(v,et,U0,dt,j()*6,H0*2.4,j()*6,k(j,.014,.025),new Mt(.75,k(j,.059,.153),.034))}}}const Q=(j,F=P)=>{const Z=new Z1(j.map(([q0,tt,V0])=>{const[z0,m0]=o0(kt,q0,tt);return new a0(z0,V0,m0)})),K=Z.getLength(),Y=j.length*3,r0=10,c0=new N1(Z,Y,1,r0),i0=c0.getAttribute("position"),A0=c0.getAttribute("normal"),u0=new a0;for(let q0=0;q0<=Y;q0++){const tt=q0/Y;Z.getPointAt(tt,u0);const V0=Z.getUtoTmapping(tt,tt*K)*(j.length-1),z0=Math.min(j.length-2,Math.floor(V0)),m0=te.lerp(j[z0][3],j[z0+1][3],V0-z0);for(let k0=0;k0<=r0;k0++){const W0=q0*(r0+1)+k0,I0=m0*(1+.075*Math.sin(6*Math.PI*k0/r0+3*tt));i0.setXYZ(W0,u0.x+I0*A0.getX(W0),u0.y+I0*A0.getY(W0),u0.z+I0*A0.getZ(W0))}}return F.push(c0),Z},p0=[],J=j=>Q(j.map(([F,Z,K,Y])=>{const[r0,c0]=yt(kt,lt+F,X0+Z);return[r0,c0,K,Y]}),p0);J([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const d0=[],w0=(j,F,Z,K)=>{const Y=new Ko(1,1),r0=Y.getAttribute("position");for(let c0=0;c0<r0.count;c0++){const i0=r0.getX(c0),A0=r0.getZ(c0),u0=r0.getY(c0),q0=K*(1+.08*Math.sin(5*i0+3*A0+12*j)+.06*Math.cos(6*A0-4*u0));r0.setXYZ(c0,lt+j+i0*q0,Z+u0*q0*1.25,X0+F+A0*q0)}d0.push(Y),x.push(Y)};w0(.013,.014,1.83,.175);const M0=xt(23422540);for(let j=0;j<7;j++){const F=j*2.4,Z=Math.sin(F),K=Math.cos(F);j<3&&J([[0,.006,.228,.028],[Z*.075,K*.075,.119,.026],[Z*.125,K*.125,.067,.009]]);const Y=k(M0,1.42,1.68);J([[.014,.01,1.01+j*.018,.033],[Z*.148,K*.148,1.18+j*.024,.021],[Z*.32,K*.32,Y,.008]]),w0(Z*.302,K*.302,Y+.106,.127+.01*Math.cos(3*F))}const b0=new Ko(1,5).getAttribute("position");for(let j=0;j<b0.count;j++){const F=b0.getX(j),Z=b0.getY(j),K=b0.getZ(j),Y=.475+.024*Math.sin(10*F+4*K)+.017*Math.cos(13*K-7*Z)+.03*Z;b0.setXYZ(j,lt+F*Y,1.71+Z*Y*.91,X0+K*Y)}const S0=new cn,D0=new a0,Q0=new a0,O0=Math.min(1,Math.sqrt(.5/I)),ot=new a0,mt=new a0;for(let j=0;j<Math.round(650*I);j++){const F=3*Math.floor(M0()*b0.count/3);ot.fromBufferAttribute(b0,F).lerp(mt.fromBufferAttribute(b0,F+1),M0()),ot.lerp(mt.fromBufferAttribute(b0,F+2),1-Math.sqrt(M0()));const Z=Math.atan2(ot.x-lt,ot.z-X0),K=Math.acos(te.clamp((ot.y-1.71)/.48,-1,1)),Y=ot.clone().add(new a0(ot.x-lt,ot.y-1.71,ot.z-X0).normalize().multiplyScalar(k(M0,.044,.103)));let r0=1/0;for(const c0 of d0){const i0=c0.getAttribute("position");for(let A0=0;A0<i0.count;A0+=3){S0.setFromAttributeAndIndices(i0,A0,A0+1,A0+2).closestPointToPoint(Y,D0);const u0=D0.distanceToSquared(Y);u0<r0&&(r0=u0,Q0.copy(D0))}}Y.sub(Q0).clampLength(0,.142).add(Q0),E(Q0.x,Q0.y,Q0.z,Y.x,Y.y,Y.z,.0035,.0016,p0);for(let c0=0;c0<4;c0++){mt.lerpVectors(Q0,Y,(c0+1)/4);const i0=Zt(M0,2).multiplyScalar(k(M0,.61,1.44));i0.r*=1.38,_t(r,mt.x,mt.y,mt.z,K*.4+k(M0,-1.02,1.02),Z+k(M0,-1.1,1.1),M0()*6.28,k(M0,.056,.091)*O0,i0)}}const j0=xt(2538);for(let j=0;j<22;j++){const F=2.45-j*.228,[Z,K]=o0(kt,-2.49+.01*F,F),Y=k(j0,.275,.33);E(Z,0,K,Z,Y,K,.022,.012,P),q(Z,Y,K,.166,91,1,l,.061,void 0,j0);const[r0,c0]=o0(kt,-3.18+.01*F,F);E(r0,0,c0,r0,.145,c0,.014,.007,P),q(r0,k(j0,.135,.235),c0,.17,48,1,r,.081,void 0,j0)}const ct=xt(22032),[bt,qt]=o0(kt,-2.96,.36);for(let j=0;j<8;j++){const F=k(ct,-3.05,-2.82),Z=.045+j*.084,[K,Y]=o0(kt,F,Z),r0=k(ct,.68,.85)-.28*Math.abs(Z-.38);E(bt,0,qt,K,r0,Y,.017,.006,P);for(let c0=0;c0<3;c0++){const i0=.33+c0*.23,[A0,u0]=o0(kt,F+k(ct,-.055,.078),Z+k(ct,-.045,.045)),q0=r0*i0+.105;E(bt+(K-bt)*i0,r0*i0,qt+(Y-qt)*i0,A0,q0,u0,.006,.002,P),q(A0,q0,u0,k(ct,.112,.156),52,c0===2?2:1,r,.084,void 0,j0)}}{((K,Y,r0,c0,i0)=>{for(let A0=0;A0<i0*I;A0++){const u0=S()*Y,tt=(S()<.5?-1:1)*(r0-.03-Math.pow(S(),3)*.4),V0=K.ox+K.ax*u0+K.cx*tt,z0=K.oz+K.az*u0+K.cz*tt;S()<.62?_t(m,V0,c0+.006,z0,-Math.PI/2+k(S,-.45,.45),S()*6.3,k(S,-.3,.3),k(S,.04,.065),In(S).multiplyScalar(k(S,.85,1.25))):_t(M,V0,c0+.012,z0,-Math.PI/2+k(S,-.6,.6),S()*6.3,k(S,-.6,.6),k(S,.07,.11),new Mt(k(S,.42,.58),k(S,.28,.38),k(S,.1,.16)))}})(Ne,To,ve,ee,64);const F=xt(60613);((K,Y,r0,c0,i0,A0)=>{for(let u0=0;u0<A0;u0++){const q0=k(F,Y,r0),V0=(u0%2===0?-1:1)*(c0-k(F,.28,.8)),z0=Math.round(k(F,7,15));for(let m0=0;m0<z0;m0++){const k0=Math.pow(F(),.7)*k(F,.16,.32),W0=F()*Math.PI*2,I0=q0+Math.cos(W0)*k0*1.6,P0=Math.max(-c0+.22,Math.min(c0-.22,V0+Math.sin(W0)*k0)),_0=K.ox+K.ax*I0+K.cx*P0,$0=K.oz+K.az*I0+K.cz*P0;if(F()<.72)_t(m,_0,i0+.006+m0*4e-4,$0,-Math.PI/2+k(F,-.3,.3),F()*6.3,k(F,-.25,.25),k(F,.075,.11),In(F).multiplyScalar(k(F,1,1.3)));else{const et=F()<.5?new Mt(k(F,.5,.62),k(F,.33,.42),k(F,.1,.15)):new Mt(k(F,.32,.42),k(F,.2,.26),k(F,.08,.12));_t(M,_0,i0+.02,$0,-Math.PI/2+k(F,-.7,.7),F()*6.3,k(F,-.9,.9),k(F,.11,.16),et)}}}})(Ne,1,To-.3,ve,ee,3)}for(const j of o.climbers){const F=j.q[0]-j.p[0],Z=j.q[1]-j.p[1],K=Math.hypot(F,Z);if(K<1)continue;const Y=F/K,r0=Z/K,[c0,i0]=No(...j.p),A0=c0>29&&c0<29.6&&i0<-1.7&&i0>-2.1,u0=c0>8&&c0<26.1&&Math.abs(i0)<2.3||A0||t2(j.p,j.q)?J0():void 0,[q0,tt]=yt(kt,...j.p),V0=Math.hypot(q0+3.384,tt-2.459)<.05&&Math.abs(K-17.1)<.05&&Math.abs(j.top-1.95)<.01,[z0,m0]=yt(Ue,...j.p),k0=Math.abs(z0-1.205)<.02&&Math.abs(m0+1.261)<.02,W0=Math.max(1,Math.floor(K/3.2));for(let I0=0;I0<W0;I0++){if(c()>.8&&j.base===void 0)continue;const P0=(I0+.5)*(K/W0)+(j.base===void 0?k(c,-.6,.6):0),_0=j.base===void 0?k(c,1.4,2.6):K,$0=j.p[0]+Y*(j.stemAt??P0)+j.n[0]*.12,gt=j.p[1]+r0*(j.stemAt??P0)+j.n[1]*.12;if(n($0,gt,.05))continue;const et=V0&&I0===0?J0():void 0,dt=0;E($0-j.n[0]*.06,dt,gt-j.n[1]*.06,$0-j.n[0]*.04,j.top*.7,gt-j.n[1]*.04,.045,.028);for(let H0=0;H0<2;H0++){const nt=k(c,-.5,.5);c(),E($0-j.n[0]*.04,j.top*.45,gt-j.n[1]*.04,$0+Y*nt-j.n[0]*.03,j.top-k(c,.3,.6),gt+r0*nt-j.n[1]*.03,.018,.01)}const U0=Math.round(_0*62*I);for(let H0=0;H0<U0;H0++){const nt=k(c,-.5,.5)*_0,zt=Math.pow(c(),.7),Dt=j.top+.2-zt*(j.base===void 0?Math.min(2.4,j.top*.85):j.top-j.base)*(.55+.45*Math.cos(nt*1.4));if(Dt<.25)continue;const Bt=.08+k(c,0,.3)*(1-zt*.6)+(Dt>j.top-.25?k(c,-.35,.05):0),Et=k(c,.14,.26),Xt=c(),Rt=Math.round(k(c,14,26)),Kt=In(c);Xt<.25&&Kt.setRGB(k(c,.42,.55),k(c,.01,.03),k(c,.08,.14));for(let oe=0;oe<Rt+14;oe++){const Qt=k(c,-1,1)*Et,se=k(c,-1,.6)*Et,he=k(c,-.4,1)*Et,me=j.p[0]+Y*(P0+nt+Qt)+j.n[0]*(Bt+he),fe=Dt+se,be=j.p[1]+r0*(P0+nt+Qt)+j.n[1]*(Bt+he);if(fe<.15||n(me,be,-.05)&&fe<2)continue;const ao=k0&&yt(Ue,me,be)[0]<1.99?Jo([r.mats,r.cols,p.mats,p.cols]):void 0;if(oe<Rt){const qo=Kt.clone().multiplyScalar(k(c,.8,1.15));_t(p,me,fe,be,c()*6,c()*6,c()*6,k(c,.045,.07),qo)}else _t(r,me,fe,be,c()*6,c()*6,c()*6,k(c,.08,.12),Zt(c,1));ao==null||ao()}}for(const H0 of[1.2,2,2.8]){if(j.base!==void 0||H0>j.top-.15||H0<dt+.3)continue;const nt=j.p[0]+Y*P0+j.n[0]*.035,zt=j.p[1]+r0*P0+j.n[1]*.035;b.obox(nt,zt,Y,r0,_0+.4,.008,H0-.004,H0+.004)}et==null||et(),A.push({x:$0,z:gt,kind:"cicada"})}if(V0){const I0=xt(2203),P0=xt(22033),_0=($0,gt,et=!1)=>{const dt=Q($0.map(([U0,H0],nt)=>{const[zt,Dt]=yt(kt,j.p[0]+Y*U0+j.n[0]*.094,j.p[1]+r0*U0+j.n[1]*.094);return[zt,Dt,H0,gt*.77**nt]}));for(let U0=1;U0<$0.length;U0++)if(!($0[U0][1]<.9))for(let H0=0;H0<4;H0++){const nt=dt.getPoint((U0-1+(H0+.85)/4)/($0.length-1)),zt=(H0%2?-1:1)*k(P0,.065,.19),Dt=k(P0,.032,.125),Bt=nt.clone().add(new a0(Y*zt+j.n[0]*Dt,k(P0,-.14,.09),r0*zt+j.n[1]*Dt));E(nt.x,nt.y,nt.z,Bt.x,Bt.y,Bt.z,.004,.0015,P);for(let Et=0;Et<Math.round(17*I);Et++){const{x:Xt,y:Rt,z:Kt}=nt.clone().lerp(Bt,I0());et&&Et%5===0&&_t(p,Xt,Rt,Kt,I0()*6,I0()*6,I0()*6,.063,In(I0)),_t(r,Xt,Rt,Kt,k(I0,.2,2.9),I0()*6.28,I0()*6.28,k(I0,.082,.153),Zt(I0,1).multiplyScalar(k(I0,.4,.95)))}}};_0([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),_0([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),_0([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),_0([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),_0([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),_0([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),_0([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),_0([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),_0([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),_0([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),_0([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}u0==null||u0()}const Gt=(j,F,Z,K,Y)=>{if(n(j,F,.3))return;const r0=xt(Math.round(j*1009+F*1709)),c0=xt(Math.round(F*1777+j*379)),i0=new a0(j+k(r0,-.14,.14),Z*.49,F+k(r0,-.14,.14));E(j,0,F,i0.x,i0.y,i0.z,.16,.11);const A0=Y?6:5;for(let u0=0;u0<=A0;u0++){const q0=u0*2*Math.PI/A0+k(r0,-.25,.25),tt=u0===A0?0:K*k(r0,.36,.52),V0=new a0(j+Math.cos(q0)*tt,Z*(u0===A0?.87:k(r0,.65,.78)),F+Math.sin(q0)*tt);E(i0.x,i0.y,i0.z,V0.x,V0.y,V0.z,.084,.043);for(let z0=0;z0<6;z0++){const m0=q0+z0*2.4,k0=K*k(r0,.11,.27),W0=V0.clone().add(new a0(k0*Math.cos(m0),K*k(r0,-.025,.21),k0*Math.sin(m0)));E(V0.x,V0.y,V0.z,W0.x,W0.y,W0.z,.034,.012);const I0=K*k(r0,.14,.21);C(W0.x,W0.y,W0.z,I0*.82,.84);for(let P0=0;P0<18;P0++){const _0=P0*2.4+m0,$0=(P0+.5)/9-1,gt=Math.sqrt(1-$0*$0),et=new a0(Math.cos(_0)*gt,$0*.84,Math.sin(_0)*gt).multiplyScalar(I0),dt=W0.clone().addScaledVector(et,.53),U0=W0.clone().add(et);E(W0.x,W0.y,W0.z,U0.x,U0.y,U0.z,.011,.004);for(let H0=0;H0<Math.ceil(6+6*I);H0++){const nt=U0.clone().lerp(dt,c0()*.42);_t(r,nt.x,nt.y,nt.z,k(c0,.55,2.25),Math.PI/2-_0+k(c0,-1.35,1.35),k(c0,-.75,.75),k(c0,.1,.18),Zt(c0,z0%3===0?2:0))}}}}D.push({x:j,z:F,r:.3}),A.push({x:j,z:F,kind:"cicada"})},Vt=(j,F,Z,K,Y)=>{const r0=xt(Math.round(j*1009+F*1709)),c0=xt(Math.round(F*1777+j*379)),i0=(z0,m0,k0,W0)=>E(z0.x,z0.y,z0.z,m0.x,m0.y,m0.z,k0,W0,P),A0=new a0(j,0,F),u0=new a0(j+Y[0],Z*.4,F+Y[1]),q0=A0.clone().lerp(u0,.5).add(new a0(-Y[0]*.12,0,-Y[1]*.12));i0(A0,q0,.17,.145),i0(q0,u0,.145,.125);const tt=(z0,m0,k0,W0,I0)=>{const P0=Zt(c0,I0?0:2).multiplyScalar(1.4);_t(h,z0.x,z0.y,z0.z,k0,m0,k(c0,-.45,.45),W0*k(c0,.85,1.25),P0)},V0=7;for(let z0=0;z0<V0;z0++){const m0=z0===V0-1,k0=z0*2*Math.PI/(V0-1)+k(r0,-.25,.25),W0=(_0,$0,gt=k0)=>new a0(u0.x+Math.cos(gt)*_0*K,$0*Z,u0.z+Math.sin(gt)*_0*K),I0=W0(m0?.05:.2,k(r0,.56,.61)),P0=W0(m0?.1:k(r0,.42,.5),k(r0,.72,.8));i0(u0,I0,.082,.056),i0(I0,P0,.056,.032);for(let _0=0;_0<7;_0++){const $0=k0+(m0?_0*.9:(_0-3)*.23)+k(r0,-.1,.1),gt=m0?k(r0,.12,.4):_0%2?k(r0,.52,.72):k(r0,.74,.93),et=W0(gt,.97-.4*gt*gt+k(r0,-.07,.06),$0),dt=I0.clone().lerp(P0,k(r0,.45,1)),U0=dt.clone().lerp(et,.55).add(new a0(0,.05*Z,0));i0(dt,U0,.024,.015),i0(U0,et,.015,.006);const H0=Math.ceil(10+8*I);for(let nt=0;nt<H0;nt++){const zt=Math.sqrt((nt+.5)/H0),Dt=zt<.5?dt.clone().lerp(U0,zt*2):U0.clone().lerp(et,zt*2-1);tt(Dt,-Math.PI/2-$0+k(c0,-1.5,1.5)*(1.25-.6*zt),k(c0,-.55,.3)-.4*zt,1.55,nt%3===0)}}}D.push({x:j,z:F,r:.3}),A.push({x:j,z:F,kind:"cicada"})},Y0=(j,F,Z)=>{const K=j+k(c,-.4,.4),Y=F+k(c,-.4,.4);E(j,0,F,K,Z,Y,.26,.2,T),E(K,Z-.6,Y,K,Z+.15,Y,.3,.34,T);const r0=26;for(let c0=0;c0<r0;c0++){const i0=c0%3===0,A0=i0?k(c,.35,.75):k(c,-.45,.1),u0=c0*2.399+c()*.25;_t(i,K,Z+(i0?.12:0),Y,A0,u0,k(c,-.15,.15),(i0?.75:1)*k(c,.9,1.15),Zt(c,2))}D.push({x:j,z:F,r:.35})},ht=(j,F,Z)=>{E(j,0,F,j,Z*.3,F,.12,.1);const K=new Po(.06,.5,Z-.7,10,6),Y=K.getAttribute("position");for(let c0=0;c0<Y.count;c0++){const i0=Y.getY(c0)/(Z-.7)+.5,A0=Math.sin(Math.min(1,(1-i0)*1.25)*Math.PI*.5)*.5+.04,u0=Math.atan2(Y.getZ(c0),Y.getX(c0)),q0=A0*(.9+.15*Math.sin(u0*5+i0*9));Y.setXYZ(c0,Math.cos(u0)*q0,Y.getY(c0),Math.sin(u0)*q0)}K.computeVertexNormals(),K.translate(j,.7+(Z-.7)/2,F),x.push(K);const r0=Math.round(1700*I);for(let c0=0;c0<r0;c0++){const i0=c(),A0=.6+i0*(Z-.6),u0=.55*Math.sin(Math.min(1,(1-i0)*1.25)*Math.PI*.5)*(.85+.25*c())+.05,q0=c()*Math.PI*2;_t(l,j+Math.cos(q0)*u0,A0,F+Math.sin(q0)*u0,k(c,-1.2,0),q0+Math.PI/2,k(c,-.5,.5),k(c,.13,.18),Zt(c,1))}},[pt,ut]=o0(kt,-2.93,-.24);if(!n(pt,ut,.3)){const j=xt(22031);Q([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),Q([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const F=xt(22034);for(const Z of[-1,1]){const K=Z<0?-.88:.36,Y=Z<0?2.24:2.56;for(let r0=0;r0<5;r0++){const c0=k(j,-3.05,-2.42),i0=Z*(.32+r0*.29),A0=k(j,2.71,3.16),u0=Q([[-2.86,K,Y,.033],[(c0-2.86)/2,K*.45+i0*.55,Y+(A0-Y)*.37,.021],[c0,i0,A0,.008]]),[q0,tt]=o0(kt,c0,i0);q(q0,A0,tt,k(j,.26,.41),162,1,r,.155,void 0,F);const V0=u0.getPoint(.64),[z0,m0]=o0(kt,c0+.115,i0+Z*.09),k0=Math.max(2.45,A0-.28);E(V0.x,V0.y,V0.z,z0,k0,m0,.014,.003,P),q(z0,k0,m0,k(j,.124,.195),59,1,r,.14,void 0,F)}}}Gt(-149.3,37,4.6,2.6,!0),Gt(-147.2,42.8,4.2,2.4,!0),Gt(-168.46,11.7,6,3.4,!1),Gt(-163,15.9,5.2,3,!1),Gt(-175.35,7,4.4,3,!0),Gt(-158.37,62.56,4,2.2,!0),Gt(-139,47,5,3,!1),Gt(-166.5,79.7,4.2,2.4,!0);const vt=J0();Y0(-188.4,75.6,9),vt();for(const[j,F,Z]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])Y0(j,F,Z);for(const[j,F,Z]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])ht(j,F,Z);const It=(j,F,Z)=>{for(let Y=0;Y<34;Y++){const r0=Y/34,c0=.15+r0*1.15,i0=new Mt(k(c,.1,.14),k(c,.2,.25),k(c,.15,.19));_t(u,j,.04,F,-c0,Y*2.399+c()*.2,0,Z*(1.05-r0*.45)*k(c,.9,1.1),i0)}D.push({x:j,z:F,r:.35*Z+.2})},t0=(j,F,Z=1)=>{for(let K=0;K<12;K++){const Y=c()*6.3,r0=k(c,.1,.6);E(j,0,F,j+Math.sin(Y)*Math.sin(r0)*.5*Z,Math.cos(r0)*.5*Z,F+Math.cos(Y)*Math.sin(r0)*.5*Z,.012*Z,.01*Z),_t(u,j+Math.sin(Y)*Math.sin(r0)*.5*Z,Math.cos(r0)*.5*Z,F+Math.cos(Y)*Math.sin(r0)*.5*Z,-r0-.2,Y,k(c,-.3,.3),k(c,.5,.75)*Z,Zt(c,0))}for(let K=0;K<4;K++){const Y=j+k(c,-.25,.25),r0=k(c,.85,1.1)*Z,c0=F+k(c,-.25,.25);E(j,0,F,Y,r0,c0,.009*Z,.005*Z),_t(v,Y,r0,c0,0,c()*6,1.4,.06,new Mt(.8,.28,.03))}D.push({x:j,z:F,r:.4})};Y0(-169.9,11.6,5.4);const T0=J0();Y0(-169.7,28.4,4.3),T0(),t0(-178.87,26.5,2.4),t0(-178.15,26.19,2.1);const B0=J0();t0(-172.2,28.4),B0(),It(-178,28.1,.75),It(-183.1,12.5,.9),It(-169.4,12.2,.7);const N0=(j,F,Z,K,Y,r0,c0=0,i0=0)=>{const A0=Math.hypot(Z-j,K-F),u0=(Z-j)/A0,q0=(K-F)/A0,tt=new ln(A0-c0,Y-.08,r0-.1);if(i0>0){const z0=tt.getAttribute("position");for(let m0=0;m0<z0.count;m0++)z0.getX(m0)<0&&z0.setX(m0,z0.getX(m0)+i0)}tt.rotateY(-Math.atan2(q0,u0)),tt.translate((j+Z-c0*u0)/2,(Y-.08)/2,(F+K-c0*q0)/2),x.push(tt);const V0=Math.round(A0*r0*260*I);for(let z0=0;z0<V0;z0++){const m0=k(c,0,A0-c0),k0=c();let W0=k(c,-.5,.5)*r0,I0=k(c,.05,Y);k0<.4?I0=Y+k(c,-.04,.02):W0=(k0<.7?-.5:.5)*r0+k(c,-.03,.03);const P0=m0<i0?Jo([l.mats,l.cols]):void 0;_t(l,j+u0*m0-q0*W0,I0,F+q0*m0+u0*W0,k(c,-1.5,1.5),c()*6.3,k(c,-1,1),.07*k(c,.8,1.2),Zt(c,1)),P0==null||P0()}for(let z0=.3;z0<A0-c0;z0+=.6)D.push({x:j+u0*z0,z:F+q0*z0,r:r0*.5+.05})};for(const[j,F,Z]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const K=j<=.2?J0(!0):void 0,Y=j===3.1?4.75-j:0;N0(...o0(Ot,j,1.23),...o0(Ot,F,1.23),Z,.59,0,Y);for(let r0=j+.28;r0<F;r0+=.47){const[c0,i0]=o0(Ot,r0,1.11),A0=r0<j+Y?J0(!0):void 0;q(c0,Z-.1,i0,.24,95,0,r,.072,{col:()=>new Mt(.36,.45,.84),frac:.24,sc:v,size:.043}),A0==null||A0()}K==null||K()}{const j=xt(22862540),F=new ln(2,2,2,27,9,6).toNonIndexed(),Z=F.getAttribute("position");for(let $0=0;$0<Z.count;$0++){const gt=Z.getX($0),et=Z.getY($0),dt=Z.getZ($0),U0=te.smoothstep(et,.35,1),H0=1-te.smoothstep(gt,-1,-.74),nt=1.63+1.49*gt+H0*(.093*dt*dt+.06*U0),zt=te.smoothstep(nt,2.02,3.1),Dt=1.29-.15*H0+.044*Math.sin(nt*5+dt)+.024*Math.cos(13*nt-dt)-.047*dt*dt,Bt=te.lerp(Dt,1.46,zt),Et=et===-1?-.01:.24+(Bt-.24)*(.5+.5*et),Xt=te.clamp(.235+.2*nt,.425,.835),Rt=1-te.smoothstep(Et-Xt,.03,.35),Kt=1.284+dt*(.235-.042*U0-.046*H0)+.013*Math.sin(9*nt+et),oe=te.lerp(Kt,1.23+.245*dt,zt),Qt=te.lerp(oe,.984+.009*Math.sin(13*nt),Rt*Math.max(0,-dt)),[se,he]=o0(Ot,nt,Qt);Z.setXYZ($0,se,Et,he)}F.computeVertexNormals(),x.push(F);const K=new a0,Y=new a0,r0=new a0,c0=new a0,i0=new a0,A0=new a0,u0=new a0,q0=new Ze,tt=new a0,V0=new a0,z0=xt(25402286),m0=xt(22862541),k0=new cn(K,Y,r0);for(let $0=0;$0<Z.count;$0+=3){K.fromBufferAttribute(Z,$0),Y.fromBufferAttribute(Z,$0+1),r0.fromBufferAttribute(Z,$0+2),k0.getNormal(c0);const gt=-c0.x*Ot.cx-c0.z*Ot.cz,et=-c0.x*Ot.ax-c0.z*Ot.az,dt=Math.max(.08,gt,et*1.52,c0.y*.55),U0=Math.floor(685*Math.sqrt(I)*k0.getArea()*dt+j());for(let H0=0;H0<U0;H0++){u0.lerpVectors(K,Y,j()).lerp(r0,1-Math.sqrt(j()));const[nt,zt]=yt(Ot,u0.x,u0.z);if(u0.y<Math.min(.87,Math.max(.45,.26+.2*nt)))continue;A0.set(0,1,0),Math.abs(c0.y)>.94&&A0.set(1,0,0),A0.cross(c0).normalize().applyAxisAngle(c0,z0()*Math.PI);const Dt=te.smoothstep(u0.y,.58,1.37),Bt=te.smoothstep(nt,2.16,3.1),Et=te.smoothstep(nt,.31,2.95)*(.36+.64*Dt),Xt=Zt(z0,z0()<.26+.55*Et?2:1).multiplyScalar((k(z0,.86,1.51)+.28*Dt)*(1+.19*Et));Xt.r*=1+.28*Dt+.21*Et,Xt.b*=1-.14*Dt-.17*Et;for(const Rt of[-1,1]){i0.copy(A0).multiplyScalar(Rt).addScaledVector(c0,k(z0,.27,.83)),i0.y+=k(z0,-.21,.16)+.25*Dt,i0.normalize(),tt.crossVectors(i0,c0).normalize().applyAxisAngle(i0,k(z0,-.62,.62)),q0.makeBasis(tt,i0,V0.crossVectors(tt,i0));const Kt=.89*(zt-.921);q0.scale(V0.setScalar(Math.min(Kt,k(z0,.049-.01*Bt,.09-.025*Bt)))).setPosition(u0),l.add(q0,Xt.clone().multiplyScalar(k(z0,.79,1.18)))}if(u0.y>1.01&&zt<1.26&&m0()<.031){const Rt=new Mt(.35,.48,.91).multiplyScalar(k(m0,.81,1.13));for(let Kt=0;Kt<4;Kt++)_t(v,u0.x,u0.y,u0.z,m0()*6,Kt*2.4,m0()*6,k(m0,.024,.043),Rt)}}}const W0=new ln(2,2,2,20,9,5).toNonIndexed(),I0=W0.getAttribute("position");for(let $0=0;$0<I0.count;$0++){const gt=I0.getX($0),et=I0.getY($0),dt=I0.getZ($0),U0=4.033+.941*gt,H0=te.smoothstep(U0,3.1,3.44),nt=te.smoothstep(U0,3.77,4.38),zt=nt*Math.sin(Math.PI*te.clamp((U0-3.77)/1.31,0,1)),Dt=dt*dt*te.smoothstep(et,.48,1),Et=.588+(1.46+H0*(.029+.019*Math.sin(U0*9+dt)-.043*Dt)+zt*(.21-.109*Dt+.016*Math.cos(21*U0))-.588)*(.5+.5*et),Xt=te.smoothstep(Et,.845,1.22),Kt=1.23+(.245+H0*(.009*Math.sin(U0*11+et)-.046*Dt)+zt*(.02-.08*et*et))*dt+H0*(.042-.018*nt)*(1-Xt),[oe,Qt]=o0(Ot,U0,Kt);I0.setXYZ($0,oe,Et,Qt)}W0.computeVertexNormals(),x.push(W0);const P0=xt(22862544),_0=xt(22862555);for(let $0=0;$0<I0.count;$0+=3){k0.setFromAttributeAndIndices(I0,$0,$0+1,$0+2),k0.getNormal(c0);const gt=-c0.x*Ot.cx-c0.z*Ot.cz,et=Math.max(0,gt,c0.y*.36),dt=Math.floor(1990*Math.sqrt(I)*k0.getArea()*et+P0());for(let U0=0;U0<dt;U0++){u0.lerpVectors(K,Y,P0()).lerp(r0,1-Math.sqrt(P0()));const[H0,nt]=yt(Ot,u0.x,u0.z);if(u0.y<.865)continue;const zt=te.smoothstep(H0,3.82,4.49),Dt=k(P0,.042,.067)+zt*k(P0,.009,.032),Bt=Math.min(Dt,.88*(5.02-H0),.88*(nt-.922));if(Bt<.029)continue;A0.set(0,1,0),Math.abs(c0.y)>.94&&A0.set(1,0,0),A0.cross(c0).normalize().applyAxisAngle(c0,P0()*6.28),i0.copy(A0).addScaledVector(c0,k(P0,.36,1.12)),i0.y+=k(P0,-.17,.56),i0.normalize(),tt.crossVectors(i0,c0).normalize().applyAxisAngle(i0,k(P0,-.58,.58)),q0.makeBasis(tt,i0,V0.crossVectors(tt,i0)),q0.scale(V0.setScalar(Bt)).setPosition(u0);const Et=te.smoothstep(u0.y,.86,1.45),Xt=te.smoothstep(H0+.055*Math.sin(18*u0.y),4.13,4.97),Rt=Zt(P0,P0()<.81-.19*zt?2:0);Rt.r*=1.31+.19*Et-.09*zt,Rt.b*=.78-.09*Et+.12*zt,Rt.multiplyScalar((k(P0,.94,1.82)+Et*.42)*(.8+.2*Et)*(1-.35*Xt)),l.add(q0,Rt),gt>.55&&_0()<zt*(.13+.32*Xt)*Et&&(i0.applyAxisAngle(c0,k(_0,1.45,3.17)),tt.crossVectors(i0,c0).normalize(),q0.makeBasis(tt,i0,V0.crossVectors(tt,i0)),q0.scale(V0.setScalar(Bt*k(_0,.72,.98))).setPosition(u0),l.add(q0,Rt.multiplyScalar(k(_0,1.15,1.45))))}}}for(const j of[-1,1]){const F=o0(Fe,-.3,j*1.6),Z=o0(Fe,-3.7,j*1.6),K=Hr(...o0(Fe,-1.5,j*1.6))?J0():void 0;N0(...F,...Z,j>0?1.1:.74,.68),K==null||K()}N0(Jt.x0+.6,Jt.z1-.55,Jt.x1-2.2,Jt.z1-.55,.85,.7,Jt.x1-2.2-e3),N0(Jt.x0+.5,Jt.z0+.8,Jt.x0+.5,Jt.z1-2.6,.95,.7),N0(Jt.x0+1.2,Jt.z0+.5,Jt.x1-3,Jt.z0+.5,.8,.6);{const j=Math.round(9e3*I);for(let F=0;F<j;F++){const Z=k(c,Jt.x0+.9,Jt.x1-.3),K=k(c,Jt.z0+.9,Jt.z1-1);if(Hc(Z,K))continue;const Y=new Mt(k(c,.05,.1),k(c,.12,.2),k(c,.025,.045)),r0=Hr(Z,K)?Jo([w.mats,w.cols]):void 0;_t(w,Z,0,K,k(c,-.35,.35),c()*6.3,k(c,-.3,.3),k(c,.06,.11),Y),r0==null||r0()}}for(const j of Pr.trees.slice(1)){const[F,Z]=j.point;E(F,0,Z,F,j.trunk+.54,Z,.065,.04),q(F,j.trunk+j.crownHeight/2,Z,j.crown/2,960,1,r,.076),D.push({x:F,z:Z,r:.15})}for(const j of Zn.cypresses)ht(j.at[0],j.at[1],j.height);for(const j of Es.planters){const F=j.id===Zn.lamp.bed?J0(!0):void 0,Z=(j.o[0]+j.o[1])/2;N0(...o0(Ue,j.s[0],Z),...o0(Ue,j.s[1],Z),j.planting.height,.34);for(let K=j.s[0]+.2;K<j.s[1];K+=.37){const[Y,r0]=o0(Ue,K,Z),c0=j.id==="elena-south-east-bed-mouth"&&K<1.8,i0=k(R0,1.14,1.38);q(Y,c0?i0-.075:i0,r0,c0?.159:.245,126,0,r,.068,{col:()=>new Mt(.85,.15,.025),frac:.12,sc:v,size:.044})}F==null||F()}{const j=xt(23302358),F=xt(23302367),Z=new ln(2,2,2,32,10,4).toNonIndexed(),K=Z.getAttribute("position");for(let U0=0;U0<K.count;U0++){const H0=K.getX(U0),nt=K.getY(U0),zt=K.getZ(U0),Dt=1-te.smoothstep(H0,-1,-.72),Bt=te.smoothstep(nt,.38,1),Et=3.51+1.64*H0+Dt*.07*zt*zt-.035*(1-Dt)*Bt,Rt=.097+(1.28-.94*Dt+.042*Math.cos(6*Et+zt)+.026*Math.sin(15*Et)-.042*zt*zt-.097)*(.5+.5*nt),Kt=te.smoothstep(Rt,.16,.39),oe=.012*Math.sin(11*Et+5*nt),Qt=-1.125+.072*zt+Kt*(.041-.014*Bt+oe+zt*(.047-.021*Bt-.021*Dt)),[se,he]=o0(Ue,Et,Qt);K.setXYZ(U0,se,Rt,he)}Z.computeVertexNormals(),x.push(Z);const Y=new cn,r0=new a0,c0=new a0;for(let U0=0;U0<K.count;U0+=3){Y.setFromAttributeAndIndices(K,U0,U0+1,U0+2),Y.getNormal(r0);const H0=r0.x*Ue.cx+r0.z*Ue.cz,nt=Math.max(H0,Math.abs(r0.x*Ue.ax+r0.z*Ue.az),r0.y,0),zt=Math.floor(Y.getArea()*nt*2130*Math.sqrt(I)+j());for(let Dt=0;Dt<zt;Dt++){c0.lerpVectors(Y.a,Y.b,j()).lerp(Y.c,1-Math.sqrt(j()));const[,Bt]=yt(Ue,c0.x,c0.z),Et=Math.min(k(j,.052,.085),.87*(Bt+1.222),.87*(c0.y-.153));if(Et<.036)continue;const Xt=Zt(j,j()<.24?2:0).multiplyScalar(k(j,.86,1.53)+.32*c0.y);if(_t(l,c0.x,c0.y,c0.z,k(j,.34,2.57),j()*6.28,j()*6.28,Et,Xt),c0.y>1.13&&H0>.2&&F()<.012)for(let Rt=0;Rt<4;Rt++)_t(v,c0.x,c0.y,c0.z,F()*6,Rt*2.4,F()*6,.036,new Mt(.87,.081,.018))}}const i0=xt(23302196),A0=Zn.lamp,u0=u.geo.getAttribute("position");for(const[U0,H0,nt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let zt=0;zt<46;zt++){const[Dt,Bt]=o0(Ue,U0+k(i0,-.036,.036),H0+k(i0,-.018,.018)),Et=k(i0,.54,1.18)*nt;e1.set(-k(i0,.16,1.08),2.4*zt,k(i0,-.3,.3),"YXZ"),gs.compose(B1.set(Dt,.104,Bt),t1.setFromEuler(e1),ws.setScalar(Et));let Xt=!0;for(let Rt=0;Rt<u0.count;Rt++){c0.fromBufferAttribute(u0,Rt).applyMatrix4(gs);const[Kt,oe]=yt(Ue,c0.x,c0.z),Qt=.094*Et*Math.abs(u0.getY(Rt));if(oe-Qt<-1.239||oe+Qt>-.856||Math.hypot(Kt-A0.s,oe-A0.o)<.096+Qt||c0.y-Qt<.168&&(Kt-Qt<.982||oe-Qt<-1.218||oe+Qt>-1.032)){Xt=!1;break}}Xt&&u.add(gs,Zt(i0,2).multiplyScalar(k(i0,.71,1.85)))}const q0=xt(2265067);for(let U0=0;U0<24;U0++){const[H0,nt]=o0(Ue,1.143+k(q0,-.012,.012),-1.541+k(q0,-.012,.012)),zt=k(q0,.19,1.03);_t(u,H0,-.001,nt,-zt,.55+k(q0,-.23,.305),k(q0,-.09,.09),k(q0,.073,.114)+.033*zt,Zt(q0,2).multiplyScalar(k(q0,.82,1.68)))}const tt=(U0,H0,nt)=>{const[zt,Dt]=o0(Ue,U0,H0);return new a0(zt,nt,Dt)},V0=xt(22872330),z0=new a0,m0=(U0,H0,nt,zt)=>E(U0.x,U0.y,U0.z,H0.x,H0.y,H0.z,nt,zt),k0=[1.848,-1.073,1.288];let W0=tt(1.88,-1.146,.096);for(const[U0,H0,nt,zt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...k0,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Dt=tt(U0,H0,nt);m0(W0,Dt,.015,.011),W0=Dt;for(let Bt=0;Bt<4;Bt++){const Et=U0-zt*(1-.45*Bt),Xt=Bt===0?-.963:k(V0,-1.09,-.976),Rt=tt(Et,Xt,nt+k(V0,-.075,.156));m0(Dt,Rt,.007,.003);for(let Kt=0;Kt<Math.round(48*I);Kt++)z0.lerpVectors(Dt,Rt,V0()),_t(r,z0.x,z0.y,z0.z,V0()*3,2.4*Kt,V0()*6,k(V0,.038,.081),Zt(V0).multiplyScalar(k(V0,.92,1.64)));if(Bt===0&&(nt<.4||nt>1.2))for(let Kt=0;Kt<9;Kt++)z0.lerpVectors(Dt,Rt,k(V0,.7,1)),_t(v,z0.x,z0.y,z0.z,2.4*Kt,V0()*6,V0()*6,k(V0,.023,.043),new Mt(.92,k(V0,.035,.14),.012))}}const I0=xt(22872358),P0=(U0,H0,nt,zt=1)=>{const Dt=new a0,Bt=new a0,Et=new a0,Xt=new a0,Rt=new a0,Kt=new Ze;let oe=I0()*Math.PI;for(const[Qt,se,he]of H0){const me=tt(Qt,se,he);m0(U0,me,nt,.76*nt),nt*=.76,Dt.subVectors(me,U0).normalize();const fe=.011/(I*U0.distanceTo(me));for(let be=fe*I0();be<1;be+=fe*k(I0,.49,1.69)){z0.lerpVectors(U0,me,be),oe+=k(I0,.88,2.18),Bt.set(0,1,0),Math.abs(Dt.y)>.93&&Bt.set(1,0,0),Bt.cross(Dt).normalize().applyAxisAngle(Dt,oe);const ao=zt*k(I0,.039,.067)*(.83+Math.min(.25,55*nt));for(const qo of[-1,1]){Et.copy(Bt).multiplyScalar(qo).applyAxisAngle(Dt,k(I0,-.35,.35)),Et.addScaledVector(Dt,k(I0,.16,.85)),Et.y+=k(I0,-.24,.42),Et.normalize(),Xt.crossVectors(Et,Dt).normalize().applyAxisAngle(Et,k(I0,-.89,.89)),Kt.makeBasis(Xt,Et,Rt.crossVectors(Xt,Et)),Kt.scale(Rt.setScalar(ao*k(I0,.72,1.07))).setPosition(z0);const vn=Zt(I0,I0()<.3?2:0).multiplyScalar(k(I0,.79,1.53));r.add(Kt,vn)}}U0=me}return U0},_0=P0(tt(...k0),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),$0=P0(_0,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),gt=P0(_0,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);P0($0,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),P0($0,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const et=P0(tt(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),dt=P0(et,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);P0(et,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),P0(et,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),P0(dt,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),P0(dt,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),P0(dt,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),P0(gt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),P0(gt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const j of Ua){const[F,Z,K,Y]=j;for(let r0=0;r0<3800*I;r0++){const c0=c(),i0=c(),A0=k0=>(1-i0)*(F[k0]+(Z[k0]-F[k0])*c0)+i0*(Y[k0]+(K[k0]-Y[k0])*c0),u0=A0(0),q0=A0(1),tt=k(c,-.38,.38),V0=c()*6.28,z0=k(c,.035,.076),m0=Zt(c,2);Math.hypot(u0+154.68,q0-61.42)<.445||_t(w,u0,.098,q0,tt,V0,0,z0,m0)}}{const j=xt(23422539);for(let F=0;F<3;F++){const Z=F*2.4;for(let K=0;K<5;K++){const Y=Z+k(j,-.35,.39),r0=.094+.016*K+k(j,-.007,.007),c0=new Ko(1,0);c0.scale(k(j,.013,.027),k(j,.007,.014),k(j,.021,.043)),c0.rotateY(Y+k(j,-.82,.82)),c0.translate(lt+r0*Math.sin(Y),.095,X0+r0*Math.cos(Y)),g.push(c0)}}for(let F=0;F<37;F++){const Z=j()*Math.PI*2,K=k(j,.137,.257),Y=lt+K*Math.sin(Z),r0=X0+K*Math.cos(Z),c0=j()<.39,i0=Math.floor(k(j,3,8));for(let A0=0;A0<i0;A0++){const u0=c0?new Mt(.29,.19,.058):Zt(j,2),q0=k(j,.022,.047);e1.set(k(j,.43,1.26),Z+A0*2.4,k(j,-.21,.21),"YXZ"),B1.set(Y+k(j,-.009,.009),.097,r0+k(j,-.009,.009)),ws.set(q0*k(j,1.55,2.65),q0,q0),w.add(gs.compose(B1,t1.setFromEuler(e1),ws),u0.multiplyScalar(k(j,.61,1.32)))}}}for(const j of[-1,1]){const[F,Z]=o0(De,-1.55,j*1.34);for(let r0=0;r0<24;r0++)_t(d,F,ee+.08,Z,-k(R0,.14,.83),r0*2.4,0,k(R0,.65,1.42),Zt(R0,0));const[K,Y]=o0(De,Io-1.65,j*.83);b.obox(K,Y,1,0,.013,.013,2.82,3.46),q(K,2.78,Y,.36,325,1,r,.075);for(let r0=0;r0<6;r0++){const c0=r0*2.39;for(let i0=0;i0<11;i0++)_t(r,K+Math.cos(c0)*.22,2.73-i0*.05,Y+Math.sin(c0)*.22,2.1,c0+i0,0,.135,Zt(R0,0))}}Y0(-122.57,81.95,7.1),Gt(-138.07,82.45,4.3,2.2,!0),Gt(-142.07,86.45,5.7,3.4,!1),Gt(-139.07,98.45,5.5,2.6,!1);for(const[j,F]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])t0(j,F,2.6);N0(-137.88,92.2,-134.84,98.71,1.44,.8);for(let j=0;j<32;j++){const F=j/32,Z=-138.39+F*3.68,K=90.36+F*8.22;q(Z,k(R0,1.27,1.48),K,k(R0,.21,.32),90,1,r,.085,{col:()=>new Mt(.71,.024,.04),frac:.085,sc:v,size:.057})}N0(-134.96,98.59,-136.61,99.59,1.42,.66);for(let j=0;j<9;j++)q(-134.95-j*.2,1.37,98.66+j*.12,.235,80,1,r,.08,{col:()=>new Mt(.71,.024,.04),frac:.09,sc:v,size:.055});const ft=J0();N0(-135.95,83.3,-125,82.1,1.15,.65),N0(-124.9,82.1,-118.3,83.5,1.14,.69),ft(),N0(-118.2,86.22,-117.1,93.57,1.04,.85),N0(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[j,F]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])t0(j,F,2.38);Gt(-112.4,84.9,5.7,3.3,!1),Y0(-111.8,89.3,8.7),ht(-115.2,86.8,5.4);const rt=xt(23612202);for(const j of[-1,1]){const F=(c0,i0,A0)=>{const[u0,q0]=o0(kt,Xe.a0+c0,j*i0);return[u0,St+A0,q0]},Z=F(.58,1.18,0),K=F(.26,1.09,1.19),Y=F(.205,.99,2.28);E(...Z,...K,.031,.019),E(...K,...Y,.019,.013);const r0=j>0?6:3;for(let c0=0;c0<r0;c0++){const i0=.24+.77*c0/(r0-1),A0=j>0&&(c0===2||c0===4||c0===5),u0=F(.095,i0+.08,2.47+rt()*.055),q0=F(-.21,i0,A0?2.74+rt()*.26:2.45+rt()*.12);E(...Y,...u0,.01,.007),E(...u0,...q0,.007,.004);const tt=F(-.25,i0-.08,q0[1]-St-.16);E(...q0,...tt,.004,.002);for(const[V0,z0]of[[u0,q0],[q0,tt]])for(let m0=0;m0<29*I;m0++){const k0=rt(),W0=V0[0]+k0*(z0[0]-V0[0]),I0=V0[1]+k0*(z0[1]-V0[1]),P0=V0[2]+k0*(z0[2]-V0[2]);_t(r,W0,I0,P0,rt()*3,m0*2.4,rt()*6,k(rt,.064,.125),Zt(rt,1).multiplyScalar(k(rt,.78,1.68))),A0&&m0%4===0&&_t(p,W0,I0,P0,rt()*6,rt()*6,rt()*6,.078,In(rt))}}}const Ft=xt(2361),ge=(j,F,Z=.065)=>{const[K,Y]=o0(kt,Xe.a1-Z,j);return[K,St+F,Y]},we=ge(-.74,.65),ze=ge(-.49,1.06);E(...ge(-1.09,0,.2),...we,.026,.018),E(...we,...ze,.018,.012);for(const j of[-.96,-.69,-.38,-.16,.31,.72,.94]){const F=ge(j*.78-.13,k(Ft,1.43,1.89)),Z=ge(j,k(Ft,1.94,2.24),.1);E(...ze,...F,.008,.005),E(...F,...Z,.005,.002);for(let K=0;K<42*I;K++){const Y=Ft(),r0=F[0]+Y*(Z[0]-F[0]),c0=F[1]+Y*(Z[1]-F[1]),i0=F[2]+Y*(Z[2]-F[2]);_t(r,r0,c0,i0,Ft()*3,K*2.4,Ft()*6,k(Ft,.055,.098),Zt(Ft,1))}}const Wt=(j,F,Z,K,Y,r0,c0)=>{const i0=F<0||j<0,A0=i0?.138:.385,u0=xt(c0),q0=new Ko(1,3),tt=q0.getAttribute("position"),V0=W0=>Math.sign(W0)*Math.pow(Math.abs(W0),i0?.47:.86),z0=A0+Y*.42;for(let W0=0;W0<tt.count;W0++){const I0=tt.getX(W0),P0=tt.getY(W0),_0=tt.getZ(W0),$0=Math.sin(8*I0+4*P0+12*_0+c0),gt=F+K*V0(_0),[et,dt]=o0(v0,-j+Z*V0(I0)+.0101*gt,gt);tt.setXYZ(W0,et,z0+Y*V0(P0)*(.58+.045*$0),dt)}q0.computeVertexNormals(),x.push(q0);const m0=new a0,k0=new a0;for(let W0=0;W0<r0*I;W0++){const I0=3*Math.floor(u0()*tt.count/3);if(m0.fromBufferAttribute(tt,I0).lerp(k0.fromBufferAttribute(tt,I0+1),u0()),m0.lerp(k0.fromBufferAttribute(tt,I0+2),1-Math.sqrt(u0())),m0.y<(i0?.198:A0+.004))continue;const P0=te.smoothstep(m0.y,z0,A0+Y),_0=Zt(u0,1).multiplyScalar(k(u0,.65,1.28)+.46*P0);i0||_0.multiplyScalar(.68),_0.r*=1.18+.3*P0,_t(l,m0.x,m0.y,m0.z,k(u0,.25,1.82),W0*2.4,u0()*6.28,k(u0,.036,i0?.063:.074),_0)}};Wt(1.128,-1.347,.162,.382,.235,2950,28001),Wt(1.38,-1.128,.205,.161,.224,1820,28002),Wt(1.17,1.27,.16,.22,.13,400,29671),Wt(1.46,1.55,.21,.18,.16,460,29672),Wt(1.23,1.91,.19,.22,.19,510,29673);for(const[j,[F,Z,K,Y]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Wt(-1.15,F,K,Z,Y,610,21970+j);const $t=xt(2197),ie=xt(2799),de=[],Te=(j,F,Z)=>{const[K,Y]=o0(v0,j+.0101*F,F);return new a0(K,Z,Y)},We=(j,F,Z)=>{E(j.x,j.y,j.z,F.x,F.y,F.z,Z?.005:.009,.002,Z?z:de);const K=new a0,Y=Math.round((Z?16:24)*I);for(let r0=0;r0<Y;r0++){K.lerpVectors(j,F,.09+.91*(r0+1)/Y);const c0=Z?k(ie,.22,1.44):k(ie,1.32,2.68),i0=Z?k(ie,.031,.068):k(ie,.075,.148),A0=Zt(ie,1).multiplyScalar(k(ie,.54,1.26));Z?A0.multiply(new Mt(1.74,1.11,1.44)):A0.multiply(new Mt(1.48,1.23,1.06)),_t(Z?l:r,K.x,K.y,K.z,c0,2.4*r0,ie()*6.28,i0,A0)}};for(let j=0;j<28;j++){const F=-1.53+j*.112,Z=Te(1.15,F,.115),K=Te(k($t,1.1,1.19),F,k($t,.19,.28));E(Z.x,Z.y,Z.z,K.x,K.y,K.z,.014,.009);for(let Y=0;Y<6;Y++){const r0=Te(k($t,1.01,1.3),F+k($t,-.096,.096),k($t,.34,.43)+.027*Math.cos(j*.45));We(K,r0,!0)}}const Ie=j=>Q(j.map(([F,Z,K,Y])=>{const r0=Te(F,Z,K),[c0,i0]=yt(kt,r0.x,r0.z);return[c0,i0,K,Y]}),de),bo=[Ie([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Ie([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Ie([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Ie([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Ie([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Ie([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const Ke=xt(21972799);for(const[j,F]of bo.entries()){const Z=j===0?11:31;for(let K=0;K<Z;K++){const Y=F.getPointAt((j===0?.59:.38)+(j===0?.41:.62)*K/(Z-1)),[r0,c0]=yt(v0,Y.x,Y.z),i0=Te(k($t,1.38,1.66),c0+k($t,-.13,.13),Y.y+k($t,-.33,.26));We(Y,i0,!1);const A0=Y.clone().lerp(i0,.64);We(A0,Te(r0-.0101*c0-.12,c0+k($t,-.16,.16),i0.y+.14),!1);const u0=2+Math.floor(4*Ke());for(let q0=0;q0<u0;q0++){const tt=Y.clone().lerp(i0,k(Ke,.22,.98)),V0=Te(k(Ke,1.26,1.62),c0+k(Ke,-.12,.12),tt.y+k(Ke,-.23,.09));We(tt,V0,!1)}}}{const j=Aa.walls.find(z0=>z0.id===Zn.sign.wall),[F,Z]=j.points,K=Ht(F,[Z[0]-F[0],Z[1]-F[1]]),Y=(z0,m0,k0)=>{const[W0,I0]=o0(K,z0,-j.thickness/2-k0);return new a0(W0,m0,I0)},r0=xt(23422286),c0=xt(22862342),i0=(z0,m0,k0,W0,I0)=>{E(z0.x,z0.y,z0.z,m0.x,m0.y,m0.z,k0,W0);const P0=new a0;for(let _0=0;_0<Math.round(I0*I);_0++){P0.lerpVectors(z0,m0,r0());const $0=Zt(r0,1).multiplyScalar(k(r0,.85,1.72));_t(r,P0.x,P0.y,P0.z,k(r0,.44,2.62),_0*2.4,k(r0,-.8,.8),k(r0,.041,.083),$0)}},A0=Y(1.76,.064,.29),u0=Y(1.65,.52,.139),q0=Y(1.71,.93,.115),tt=Y(1.44,1.34,.136);i0(A0,u0,.026,.019,8),i0(u0,q0,.019,.014,16),i0(q0,tt,.014,.009,25);const V0=[[tt,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[tt,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[q0,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[u0,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[z0,m0]of V0){let k0=z0;for(const[W0,[I0,P0]]of m0.entries()){const _0=Y(I0,P0,k(r0,.11,.195));i0(k0,_0,.009-.0014*W0,.006-.001*W0,W0===0?19:10);const $0=Y(I0+.04,P0+k(r0,-.07,.054),k(r0,.2,.26));i0(_0,$0,.003,.001,12);const gt=P0>1?5:3;for(let et=0;et<gt;et++){const dt=k0.clone().lerp(_0,(et+.5)/gt),[U0]=yt(K,dt.x,dt.z),H0=Y(U0+k(c0,-.035,.075),Math.min(1.51,dt.y+k(c0,-.108,.072)),k(c0,.206,.312));i0(dt,H0,.003,.001,29)}k0=_0}}for(let z0=0;z0<52;z0++){const m0=Y(k(r0,1.42,1.95),.07,k(r0,.255,.36)),k0=Y(k(r0,1.16,2.17),k(r0,.24,.56),k(r0,.15,.56));i0(m0,k0,.007,.002,23)}}{const j=xt(228719),F=xt(228759),Z=new Ko(1,2),K=Z.getAttribute("position"),Y=z0=>Math.sign(z0)*Math.pow(Math.abs(z0),.65);for(let z0=0;z0<K.count;z0++){const m0=Y(K.getX(z0)),k0=Y(K.getY(z0)),W0=Y(K.getZ(z0)),[I0,P0]=o0(K0,-1.014+.29*m0,-.952+.052*W0),_0=.348-.045*m0+.014*Math.sin(7*m0+3*W0);K.setXYZ(z0,I0,.052+(.5+.5*k0)*(_0-.052),P0)}Z.computeVertexNormals(),x.push(Z);for(const[z0,m0]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let k0=0;k0<9;k0++){const[W0,I0]=o0(K0,z0+k(j,-.021,.021),k(j,-.974,-.935)),P0=k0%3-1,[_0,$0]=o0(K0,z0+k(j,-.038,.043),-.948+P0*.047+k(j,-.013,.013)),gt=m0+k(j,-.032,.023)-.022*Math.abs(P0);E(W0,0,I0,_0,gt,$0,.003,.001);for(let et=0;et<3;et++)_t(r,_0,gt,$0,k(j,.46,1.37),k0*1.84+et*2.14,k(j,-.49,.49),k(j,.029,.048),Zt(j,2))}const r0=new cn,c0=new a0,i0=new a0,A0=new a0,u0=new a0,q0=new a0,tt=new Ze,V0=xt(228764);for(let z0=0;z0<K.count;z0+=3){r0.setFromAttributeAndIndices(K,z0,z0+1,z0+2).getNormal(i0);const m0=-i0.x*K0.cx-i0.z*K0.cz,k0=i0.x*K0.ax+i0.z*K0.az,W0=Math.max(.09,m0,-k0,.87*i0.y),I0=Math.floor(5400*Math.sqrt(I)*r0.getArea()*W0+F());for(let P0=0;P0<I0;P0++){c0.lerpVectors(r0.a,r0.b,F()).lerp(r0.c,1-Math.sqrt(F()));const _0=c0.y<.177;if(_0&&(c0.y<.074||m0<.15))continue;const $0=_0?V0:F;A0.set(0,1,0),Math.abs(i0.y)>.95&&A0.set(1,0,0),A0.cross(i0).normalize().applyAxisAngle(i0,$0()*6.28).addScaledVector(i0,k($0,.29,.96)).normalize(),u0.crossVectors(A0,i0).normalize().applyAxisAngle(A0,k($0,-.64,.64)),tt.makeBasis(u0,A0,q0.crossVectors(u0,A0));const[gt,et]=yt(K0,c0.x,c0.z),dt=Math.min(k($0,.037,.059),.88*(gt+1.356),.88*(-.818-et)),U0=Zt($0,2).multiplyScalar(k($0,.65,1.31)+.48*te.smoothstep(c0.y,.21,.39));U0.r*=1.23,U0.b*=.63,r.add(tt.scale(q0.setScalar(dt)).setPosition(c0),U0)}}}{const j=xt(23582367),F=xt(21962245),Z=(m0,k0,W0)=>{const[I0,P0]=o0(K0,m0,k0);return new a0(I0,W0,P0)},K=m0=>{Q(m0.map(([P0,_0,$0,gt])=>{const[et,dt]=yt(kt,...o0(K0,P0,_0));return[et,dt,$0,gt]}),de);const[k0,W0,I0]=m0[m0.length-1];return Z(k0,W0,I0)},Y=(m0,k0,W0,I0)=>E(m0.x,m0.y,m0.z,k0.x,k0.y,k0.z,W0,I0,de);K([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const r0=K([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),c0=K([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),i0=K([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),A0=[[r0,-.862,.51,2.72],[r0,-.96,.73,2.98],[r0,-1.18,.64,3.18],[r0,-1.29,.91,2.92],[r0,-1.33,.37,3.14],[i0,-1.13,1.09,3.22],[i0,-1.39,.82,3.435],[i0,-1.63,.51,3.43],[i0,-1.71,1.1,3.16],[i0,-1.89,.81,3.448],[c0,-1.66,.56,2.81],[c0,-1.93,.42,3.15],[c0,-2.18,.59,3.01],[c0,-2.12,.88,3.31],[c0,-2.02,1.09,2.94],[c0,-1.99,.56,2.76],[r0,-1.21,.65,2.635],[i0,-1.66,.69,3.2],[c0,-1.99,.59,3.3]],u0=new a0;for(const[m0,k0,W0,I0]of A0){const P0=Z(k0,W0,I0);Y(m0,P0,k(j,.009,.015),.006);for(let _0=0;_0<12;_0++){const $0=_0*2.4+k(j,-.44,.44),gt=k(j,.072,.213),et=m0.clone().lerp(P0,k(j,.26,.98)),dt=I0+k(j,-.12,.186),U0=Math.max(Math.min(dt,et.y)<2.98?.444:.22,W0+gt*Math.cos($0)),H0=Z(k0+gt*Math.sin($0),U0,dt);Y(et,H0,.004,.002);const nt=te.smoothstep(dt,2.68,3.49),zt=Math.round(42*I);for(let Dt=0;Dt<zt;Dt++){const Bt=Math.sqrt((Dt+F())/zt);u0.lerpVectors(et,H0,Bt);const Et=nt*Bt,Xt=Zt(F,F()<.39+.61*Et?2:1).multiplyScalar(k(F,.73,1.48)+Et*1.17);Xt.r*=1.05+.51*Et,_t(r,u0.x,u0.y,u0.z,k(F,.38,2.65)-.29*Et,$0+2.4*Dt,F()*6.28,k(F,.05,.091),Xt)}}}const q0=Z(-1.64,.36,3.124),tt=Z(-1.48,-.05,3.018),V0=Z(-1.454,-.247,2.862);Y(i0,q0,.014,.011),Y(q0,tt,.011,.009),Y(tt,V0,.009,.008);const z0=xt(21962248);for(const[m0,k0,W0,I0]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const P0=Z(m0,k0,W0);Y(V0,P0,.007,.004);for(let _0=0;_0<7;_0++){const $0=2.4*_0,gt=V0.clone().lerp(P0,k(z0,.31,.98)),et=Z(m0+I0*Math.cos($0),k0+.038*Math.sin($0),W0+k(z0,-.107,.073));Y(gt,et,.003,.0015);const dt=Math.round(34*I);for(let U0=0;U0<dt;U0++){u0.lerpVectors(gt,et,Math.sqrt((U0+z0())/dt));const H0=Zt(z0,z0()<.39?2:1).multiplyScalar(k(z0,.73,1.48));_t(r,u0.x,u0.y,u0.z,k(z0,.87,2.73),$0+U0*2.4,z0()*6.28,k(z0,.043,.079),H0)}}}}{const j=xt(21962287),F=xt(22872197),Z=(V0,z0,m0)=>{const[k0,W0]=o0(K0,V0,-m0);return new a0(k0,z0,W0)},K=(V0,z0,m0,k0)=>E(V0.x,V0.y,V0.z,z0.x,z0.y,z0.z,m0,k0),Y=Z(1.13,.31,.34),r0=Z(1.19,1.39,.27),c0=Z(1.04,1.67,.236),i0=Z(.82,2.08,.268);K(Y,r0,.032,.022),K(r0,c0,.022,.016),K(c0,i0,.016,.011);const A0=[[i0,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[i0,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[c0,[[.81,1.92],[.69,1.86],[.65,1.61]]],[r0,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[i0,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[i0,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[c0,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[V0,z0]of A0){let m0=V0;for(const[k0,[W0,I0]]of z0.entries()){const P0=Z(W0,I0,k(j,.295,.359));K(m0,P0,.011-.0015*k0,.009-.0014*k0);const _0=I0>2.3?10:4;for(let $0=0;$0<_0;$0++){const gt=m0.clone().lerp(P0,($0+.5)/_0),et=Z(W0+k(j,-.018,.098),I0+k(j,Math.abs(W0)<.46?-.01:-.075,.132),k(j,.326,.459));K(gt,et,.004,.0018);const dt=new a0;for(let H0=0;H0<Math.round(9*I);H0++)dt.lerpVectors(gt,et,F()),_t(r,dt.x,dt.y,dt.z,k(F,.42,2.41),H0*2.4,F()*6.28,k(F,.048,.103),Zt(F,1));if($0%4===0)continue;const U0=In(F);for(let H0=0;H0<Math.round(13*I);H0++)dt.lerpVectors(gt,et,k(F,.42,1)),_t(p,dt.x,dt.y,dt.z,F()*6,F()*6,F()*6,k(F,.027,.059),U0.clone().multiplyScalar(k(F,.65,1.34)))}m0=P0}}const u0=xt(228741),q0=xt(219641),tt=[[i0,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[i0,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[c0,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[c0,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[i0,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[i0,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[i0,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[V0,z0]of tt){let m0=V0;for(const[k0,W0]of z0){const I0=Z(k0,W0,k(u0,.355,.452));K(m0,I0,m0===V0?.016:.01,.007);for(let P0=0;P0<8;P0++){const _0=m0.clone().lerp(I0,(P0+.5)/8),[$0]=yt(K0,_0.x,_0.z),gt=k(u0,-.132,.205),et=Z($0+k(u0,-.094,.094),Math.max(Math.abs($0)<.6?2.56:0,_0.y+gt),k(u0,.367,.592));K(_0,et,.004,.0015);const dt=new a0;for(let U0=0;U0<Math.round(24*I);U0++)dt.lerpVectors(_0,et,q0()),_t(r,dt.x,dt.y,dt.z,k(q0,.32,2.7),U0*2.4,q0()*6,k(q0,.046,.091),Zt(q0).multiplyScalar(k(q0,.86,1.72)));if(u0()<.17)for(let U0=0;U0<6;U0++)dt.lerpVectors(_0,et,k(q0,.7,1)),_t(p,dt.x,dt.y,dt.z,q0()*6,q0()*6,q0()*6,k(q0,.026,.051),In(q0))}m0=I0}}}{const j=xt(22872196),F=new Ko(1,7),Z=F.getAttribute("position"),K=m0=>Math.sign(m0)*Math.pow(Math.abs(m0),.58);for(let m0=0;m0<Z.count;m0++){const k0=Z.getX(m0),W0=Z.getY(m0),I0=Z.getZ(m0),P0=.014*Math.sin(13*k0+9*I0+8*W0),_0=K(W0),$0=.068*Math.sin(5*k0+1.7*I0)+.044*Math.cos(8*I0-3*k0),gt=.86+.545*_0+(.5+.5*_0)*$0,et=te.smoothstep(_0,-.96,-.08),dt=te.smoothstep(gt,.427,.62),U0=dt*te.smoothstep(k0,-.14,.75),H0=1.145+.125*et+K(k0)*(.47+.111*et+P0-.055*_0*_0)+U0*(.269-.062*_0+.026*Math.cos(8*I0+4*W0)),nt=-.56-.04*et+K(I0)*(.291+.024*et+P0-.052*_0*_0)-dt*(.042+.029*Math.max(0,-I0))-.026*U0,[zt,Dt]=o0(K0,H0,nt);Z.setXYZ(m0,zt,gt,Dt)}F.computeVertexNormals(),x.push(F);const Y=new a0,r0=new a0,c0=m0=>{const k0=3*Math.floor(m0()*Z.count/3);Y.fromBufferAttribute(Z,k0).lerp(r0.fromBufferAttribute(Z,k0+1),m0()),Y.lerp(r0.fromBufferAttribute(Z,k0+2),1-Math.sqrt(m0()))};for(let m0=0;m0<Math.round(4900*I);m0++){if(c0(j),Y.y<.522)continue;const k0=te.smoothstep(Y.y,.34,1.4),W0=Zt(j,2).multiplyScalar(k(j,.75,1.46)+k0*.69);_t(r,Y.x,Y.y,Y.z,k(j,.12,2.36),m0*2.4,j()*6.28,k(j,.052,.082),W0)}const i0=xt(22872143);for(let m0=0;m0<38;m0++){const k0=.783+.835*(m0+i0())/38,W0=.303*te.smoothstep(k0,1.4,1.61),[I0,P0]=o0(K0,k0,k(i0,-.909,-.849)),[_0,$0]=o0(K0,k0+W0+k(i0,-.07,.117),k(i0,-.995,-.944)),gt=k(i0,.524,.736),et=.471;E(I0,.349,P0,I0,et,P0,.006,.004),E(I0,et,P0,_0,gt,$0,.004,.002);for(let dt=0;dt<Math.round(37*I);dt++){const U0=i0(),H0=Zt(i0,i0()<.44?2:0).multiplyScalar(k(i0,.82,1.51));_t(l,I0+U0*(_0-I0),et+U0*(gt-et),P0+U0*($0-P0),k(i0,.31,2.24),dt*2.4,i0()*6,Math.min(.82*(et+U0*(gt-et)-.425),k(i0,.043,.079)),H0)}}const A0=xt(25402196),u0=xt(21962286);for(let m0=0;m0<340;m0++){c0(u0);const[k0,W0]=yt(K0,Y.x,Y.z);if(Y.y<.76||k0>.89||W0>-.51)continue;const[I0,P0]=o0(K0,Math.max(.592,k0-k(u0,.08,.175)),W0-.066),_0=Y.y+k(u0,-.018,.131);E(Y.x,Y.y,Y.z,I0,_0,P0,.005,.002);for(let $0=0;$0<Math.round(15*I);$0++){const gt=u0();_t(l,Y.x+(I0-Y.x)*gt,Y.y+(_0-Y.y)*gt,Y.z+(P0-Y.z)*gt,k(u0,.27,2.1),$0*2.4,u0()*6,k(u0,.045,.073),Zt(u0,2))}if(m0%2)for(let $0=0;$0<5;$0++)_t(l,I0,_0,P0,u0()*6,$0*2.4,u0()*6,k(u0,.023,.045),Zt(A0,2))}const q0=xt(21962327);for(let m0=0;m0<192;m0++){c0(q0);const[k0,W0]=yt(K0,Y.x,Y.z);if(Y.y<.55||W0>-.77&&Y.y<1.25)continue;const[I0,P0]=o0(K0,k0+k(q0,-.024,.024),Math.max(-1.023,W0-(W0<-.77?.044:.016))),_0=Y.y+k(q0,.012,.061);E(Y.x,Y.y,Y.z,I0,_0,P0,.004,.002);const $0=3+Math.floor(q0()*4),gt=W0<-.83&&k0>.89&&_0>.77&&_0<1.24&&(k0>1.58||m0%2===0),et=Math.abs(k0-.85)<.035&&_0>1.3&&_0<1.4&&W0>-.86&&W0<-.68||Math.abs(k0-1.71)<.08&&_0>1.37&&W0>-.8&&W0<-.71;for(let dt=0;dt<$0;dt++){const U0=k(q0,.68,1.25),H0=gt?new Mt(.49*U0,.63*U0,.99*U0):Zt(A0,2).multiplyScalar(U0);et&&H0.setRGB(.42*U0,.56*U0,.95*U0),_t(gt?v:l,I0,_0,P0,k(q0,.15,2.45),dt*2.4+m0,q0()*6.28,k(q0,.021,.044),H0)}}const tt=xt(22872146),V0=new gl,z0=new cn;V0.direction.set(K0.cx,0,K0.cz);for(const[m0,k0]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[W0,I0]=o0(K0,m0+k(tt,-.036,.051),-1.12);V0.origin.set(W0,k0-.052,I0);let P0=1/0;for(let et=0;et<Z.count;et+=3)z0.setFromAttributeAndIndices(Z,et,et+1,et+2),V0.intersectTriangle(z0.a,z0.b,z0.c,!1,r0)&&(P0=Math.min(P0,r0.distanceTo(V0.origin)));if(!Number.isFinite(P0))continue;V0.at(P0,Y);const[_0,$0]=o0(K0,m0,k(tt,-1.026,-1.011));E(Y.x,Y.y,Y.z,_0,k0,$0,.0038,.002);for(let et=0;et<8;et++){const dt=(et+tt())*.096,U0=Zt(tt,2).multiplyScalar(k(tt,.83,1.38));_t(l,Y.x+dt*(_0-Y.x),Y.y+dt*(k0-Y.y),Y.z+dt*($0-Y.z),k(tt,.33,2.18),et*2.4,tt()*6,k(tt,.029,.046),U0)}const gt=4+Math.floor(4*tt());for(let et=0;et<gt;et++){const dt=2.4*et,U0=.025*Math.sqrt(et/gt),[H0,nt]=o0(K0,m0+U0*Math.cos(dt),-1.036),zt=k0+U0*Math.sin(dt);E(_0,k0,$0,H0,zt,nt,.0016,.001);const Dt=k(tt,.89,1.38);_t(v,H0,zt,nt,k(tt,.69,1.84),k(tt,-.43,1.44),dt,k(tt,.016,.027),new Mt(.46*Dt,.61*Dt,1.04*Dt))}}}{const j=K0,F=xt(21962287),Z=xt(2287591),K=new Ko(1,4),Y=K.getAttribute("position"),r0=k0=>Math.sign(k0)*Math.pow(Math.abs(k0),.66);for(let k0=0;k0<Y.count;k0++){const W0=Y.getX(k0),I0=Y.getY(k0),P0=Y.getZ(k0),_0=.018*Math.sin(7*W0+9*P0+5*I0),$0=1-.24*te.smoothstep(I0,-.36,.91),[gt,et]=o0(j,-1-.035*I0+r0(W0)*(.251+_0)*$0,-.43+r0(P0)*(.134+_0)*$0);Y.setXYZ(k0,gt,.815+r0(I0)*(.462+_0)-.044*W0+.028*P0,et)}K.computeVertexNormals(),x.push(K);const c0=K.getAttribute("normal"),i0=new a0,A0=new a0,u0=new a0,q0=new a0,tt=new a0,V0=new a0,z0=new Ze,m0=new cn;for(let k0=0;k0<Y.count;k0+=3){m0.setFromAttributeAndIndices(Y,k0,k0+1,k0+2),u0.fromBufferAttribute(c0,k0);const W0=-u0.x*j.cx-u0.z*j.cz,I0=.18+.82*te.smoothstep(W0,-.45,.68),P0=Math.floor(m0.getArea()*I0*2950*Math.sqrt(I)+F());for(let _0=0;_0<P0;_0++){if(i0.lerpVectors(m0.a,m0.b,F()).lerp(m0.c,1-Math.sqrt(F())),i0.y<.458)continue;q0.set(0,1,0),Math.abs(u0.y)>.94&&q0.set(1,0,0),q0.cross(u0).normalize().applyAxisAngle(u0,F()*Math.PI);const $0=te.smoothstep(i0.y+k(F,-.108,.108),.68,1.32),gt=te.smoothstep(.55*u0.y+.36*W0+k(Z,-.42,.42),-.25,.93),et=Zt(F,2).multiplyScalar(k(F,.58,1.12)+.72*gt+.19*$0);et.r*=1.08+.34*gt,et.b*=.61,i0.y>1.17&&F()<.1&&et.setRGB(.37,.13,.036);for(const dt of[-1,1]){tt.copy(q0).multiplyScalar(dt).applyAxisAngle(u0,k(Z,-.51,.51)).addScaledVector(u0,k(F,.26,1.08)),tt.y+=k(F,-.27,.31)+.54*$0,tt.normalize(),V0.crossVectors(tt,u0).normalize().applyAxisAngle(tt,k(F,-.78,.78)),z0.makeBasis(V0,tt,A0.crossVectors(V0,tt));const U0=k(F,.03,.051+.007*$0)*(.93+.18*gt)*te.smoothstep(i0.y,.39,.49);z0.scale(A0.set(U0*k(Z,.68,1.05),U0,U0)).setPosition(i0),l.add(z0,et.clone().multiplyScalar(k(F,.64,1.26)))}}}}N0(-138.08,90.62,-137.92,92.25,1.44,.8);for(const j of af)N0(...j.from,...j.to,j.height,j.depth);for(const j of cf)Vt(...j.at,j.height,j.crown,j.lean);kf({leaf:r,hedge:l,bract:p,flower:v,blade:u,cores:x,mounds:g,density:I,place:_t,trunk:E});const yo=[r.build("leaves"),l.build("hedge-leaves"),d.build("big-leaves"),p.build("bougainvillea"),v.build("flowers"),f.build("fan-palms"),i.build("feather-palms"),h.build("feathery-trees"),u.build("blades"),w.build("lawn-tufts"),m.build("fallen-petals"),M.build("dry-leaves"),y.build("herbs"),e0.build("elena-straps")];if(b.vertexCount){const j=new Yt(b.build(),e.ironBlack);j.castShadow=!0,j.receiveShadow=!0,a.add(j)}for(const j of yo)j&&a.add(j);const Ye=(j,F,Z)=>{if(!j.length)return;const K=ks(j),Y=new Yt(K,F);Y.castShadow=!0,Y.receiveShadow=!0,Y.name=Z,a.add(Y)};return Ye(z,e.bark,"trunks"),P.length&&Ye(P,ja(new Mt(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),de.push(...p0),Ye(de,ja(new Mt(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Ye(T,e.palmBark,"palm-trunks"),Ye(R,e.foliageCore,"hedge-cores"),Ye(x,e.foliageCore,"foliage-cores"),Ye(g,e.soilMound,"soil-mounds"),{group:a,obstacles:D,emitters:A}}function ks(e){const o=[],t=[],n=[],s=[];for(const c of e){const r=(c.index,c),l=o.length/3,d=r.getAttribute("position"),p=r.getAttribute("normal"),v=r.getAttribute("uv");for(let f=0;f<d.count;f++)o.push(d.getX(f),d.getY(f),d.getZ(f)),p?t.push(p.getX(f),p.getY(f),p.getZ(f)):t.push(0,1,0),v?n.push(v.getX(f),v.getY(f)):n.push(0,0);if(r.index)for(let f=0;f<r.index.count;f++)s.push(r.index.getX(f)+l);else for(let f=0;f<d.count;f++)s.push(l+f);c.dispose()}const a=new Fo;return a.setAttribute("position",new ye(o,3)),a.setAttribute("normal",new ye(t,3)),a.setAttribute("uv",new ye(n,2)),a.setIndex(o.length/3>65535?new Wi(s,1):new _i(s,1)),a.computeBoundingSphere(),a}let oo=[],$s=[];function en(e,o,t,n,s=28){const a=new Li(e.map(([c,r])=>new Ce(c,r)),s);return a.translate(o,t,n),a}function Qc(e,o,t=0){for(const n of $o)if(os(n,e,o).d<=n.hw+t)return!0;for(const n of vo)if(zo(n,e,o,t))return!0;return e>Jt.x0-t&&e<Jt.x1+t&&o>Jt.z0-t&&o<Jt.z1+t}function qf(){const e=[];for(const t of $o)for(const n of x3(t,t.front))e.push([Mo(n)]);e.push([Mo(Me(kt,-2.6,Co+.01,-Lt-.3,Lt+.3))]);for(const{side:t,bays:n}of d1)for(const s of n)e.push([Mo(Me(kt,s-qs/2-.04,s+qs/2+.04,t*(Lt+.25),t*(Lt+O1+.12)))]);e.push([Mo(Me(kt,qe.a0,qe.a1,-qe.hw,qe.hw))]),e.push([Mo(Me(kt,Xe.a0-.01,Xe.a1+.3,-1.7-.32,Xe.hw+.32))]),e.push([Mo(Me(Ne,-1,To+1.05,-ve-.3,ve+.3))]),e.push([Mo([[Jt.x0,Jt.z0],[Jt.x1,Jt.z0],[Jt.x1,Jt.z1],[Jt.x0,Jt.z1]])]);for(const t of Ua)e.push([Mo(t)]);e.push([Mo(vr)]),e.push([Mo(Me(ta,-.4,4.55,-.6,.6))]),e.push([Mo(Me(De,-1.2,Io+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([Mo(o)]),e}function Mo(e){const o=e.map(s=>[s[0],s[1]]),t=o[0],n=o[o.length-1];return(t[0]!==n[0]||t[1]!==n[1])&&o.push([t[0],t[1]]),o}function Mi(e,o,t){for(const n of e){if(!Se(o,t,n[0]))continue;let s=!1;for(let a=1;a<n.length;a++)Se(o,t,n[a])&&(s=!0);if(!s)return!0}return!1}function mn(e){return(o,t,n,s,a,c,r)=>{const l=(t+n)/2,d=(s+a)/2,p=e.p[0]+e.d[0]*l+e.n[0]*d,v=e.p[1]+e.d[1]*l+e.n[1]*d;o.obox(p,v,e.d[0],e.d[1],Math.abs(n-t),Math.abs(a-s),c,r)}}function Rf(e,o,t,n,s,a){const c=(i,u)=>[o.p[0]+o.d[0]*i+o.n[0]*u,o.p[1]+o.d[1]*i+o.n[1]*u],r=c(t,.02),l=c(n,.02),d=c(n,a),p=c(t,a),v=s-a*.38;e.awning.quad([r[0],s,r[1]],[p[0],v,p[1]],[d[0],v,d[1]],[l[0],s,l[1]]),e.awning.quad([p[0],v,p[1]],[p[0],v-.2,p[1]],[d[0],v-.2,d[1]],[d[0],v,d[1]]);const f=mn(o);for(const i of[t+.05,n-.05])f(e.ironB,i-.01,i+.01,0,a,v-.02,v)}function Gf(e,o,t,n,s){const a=mn(o),c=s/2;Wn(e,a,t,.85,n+.1,n+2.15),a(e.timberDark,t-c,t+c,0,.95,n-.12,n);for(const u of[t-c+.1,t,t+c-.1])a(e.timberDark,u-.05,u+.05,0,.85,n-.3,n-.12);a(e.timber,t-c,t+c,.88,.95,n+.95,n+1);for(let u=t-c+.04;u<=t+c-.03;u+=.12)a(e.ironB,u-.009,u+.009,.9,.92,n,n+.95);for(const u of[-1,1]){a(e.timber,t+u*c-.035,t+u*c+.035,0,.95,n+.95,n+1);for(let h=.08;h<.9;h+=.12)a(e.ironB,t+u*c-.009,t+u*c+.009,h-.009,h+.009,n,n+.95)}const r=(u,h)=>[o.p[0]+o.d[0]*u+o.n[0]*h,o.p[1]+o.d[1]*u+o.n[1]*h],l=n+2.55,d=r(t-c-.15,0),p=r(t+c+.15,0),v=r(t+c+.15,1.15),f=r(t-c-.15,1.15),i=Math.hypot(1.15,.42);e.roof.quadUV([f[0],l-.42,f[1]],[v[0],l-.42,v[1]],[p[0],l,p[1]],[d[0],l,d[1]],[0,0],[s+.3,0],[s+.3,i],[0,i]),e.soffit.quad([d[0],l-.05,d[1]],[p[0],l-.05,p[1]],[v[0],l-.46,v[1]],[f[0],l-.46,f[1]]),a(e.terra,t-c-.15,t+c+.15,1.08,1.15,l-.5,l-.42);for(const u of[-1,1])a(e.timberDark,t+u*(c+.05)-.05,t+u*(c+.05)+.05,0,1.05,l-.5,l-.42),a(e.timberDark,t+u*(c+.05)-.04,t+u*(c+.05)+.04,0,.08,l-1.1,l-.42)}function Wf(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const t=new X1(e);return t.colorSpace=ir,t.anisotropy=4,At({key:"elena-lion",physical:!0,params:{map:t},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function qc(e,o,t,n,s=e.pane){const a=n-.51,[c,r]=o0(o,t,0);for(const l of[-.077,.077])for(const d of[-.077,.077])Nt(e.ironB,o,t+l-.006,t+l+.006,d-.006,d+.006,a,a+.245);if(o===kt){oo.push(en([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],c,a+.202,r));for(const[v,f]of[[.252,.132],[.28,.084],[.345,.019]])oo.push(new xs(f,.004,6,24).rotateX(Math.PI/2).translate(c,a+v,r));const l=Me(o,t-.074,t+.074,-.074,.074);for(let v=0;v<l.length;v++){const[f,i]=l[v],[u,h]=l[(v+1)%l.length];s.quad([f,a,i],[u,a,h],[u,a+.244,h],[f,a+.244,i])}e.ironB.horizontal(Me(o,t-.083,t+.083,-.083,.083),a+.244,!1);let d=Me(o,t-.09,t+.09,-.09,.09),p=a-.012;for(const[v,f]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const i=Me(o,t-v,t+v,-v,v);for(let u=0;u<4;++u){const h=(u+1)%4;e.ironB.quad([d[u][0],p,d[u][1]],[d[h][0],p,d[h][1]],[i[h][0],a-f,i[h][1]],[i[u][0],a-f,i[u][1]])}d=i,p=a-f}e.ironB.horizontal(d,p,!1)}else Nt(e.pane,o,t-.074,t+.074,-.074,.074,a,a+.245);Nt(e.ironB,o,t-.09,t+.09,-.09,.09,a-.012,a+.01),oo.push(en([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],c,a+.245,r)),o===kt?oo.push(en([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],c,a-.07,r)):oo.push(en([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],c,a-.07,r))}function Si(e,o,t,n,s,a,c,r){const l=[o.d[0]*Math.cos(c)*r+o.n[0]*Math.sin(c),o.d[1]*Math.cos(c)*r+o.n[1]*Math.sin(c)],d=o.p[0]+o.d[0]*t+o.n[0]*.03,p=o.p[1]+o.d[1]*t+o.n[1]*.03,v=d+l[0]*(n/2),f=p+l[1]*(n/2),i=[l[0]*r,l[1]*r];e.timber.obox(v,f,i[0],i[1],n,.035,s,s+.06),e.timber.obox(v,f,i[0],i[1],n,.035,a-.06,a);for(const u of[-1,1])e.timber.obox(v+l[0]*u*(n/2-.025),f+l[1]*u*(n/2-.025),i[0],i[1],.05,.035,s,a);for(let u=s+.08;u<a-.08;u+=.055)e.timber.obox(v,f,i[0],i[1],n-.08,.026,u,u+.035)}function Lo(e,o,t,n,s,a,c,r=e.timber){o(r,t,t+.05,c,c+.035,s,a),o(r,n-.05,n,c,c+.035,s,a),o(r,t,n,c,c+.035,s,s+.06),o(r,t,n,c,c+.035,a-.06,a);for(let d=s+.08;d<a-.08;d+=.055)o(r,t+.04,n-.04,c+.005,c+.035-.004,d,d+.035)}function Ha(e,o,t,n,s,a,c,r=!1){const l=n/2+.06,d=.016,p=r?-.005:.01;for(let v=t-l+.05;v<=t+l-.04;v+=.105)o(e.ironG,v-d/2,v+d/2,c-d,c,s-.02,a+.02);for(const v of[s+.05,(s+a)/2,a-.05])o(e.ironG,t-l,t+l,c-d*1.4,c+.004,v-.012,v+.012),o(e.ironG,t-l-.01,t-l+.01,p,c,v-.01,v+.01),o(e.ironG,t+l-.01,t+l+.01,p,c,v-.01,v+.01);if(r)for(const v of[t-l,t+l])o(e.ironG,v-.008,v+.008,c-d,c,s-.02,a+.02);else for(let v=s+.2;v<a-.1;v+=.3)o(e.ironG,t-l-.008,t-l+.008,.02,c,v-.008,v+.008),o(e.ironG,t+l-.008,t+l+.008,.02,c,v-.008,v+.008);o(e.painted,t-l-.08,t+l+.08,0,c+.07,a+.03,a+.1),o(e.painted,t-l-.04,t+l+.04,0,c+.04,a+.1,a+.15),o(e.terra,t-l-.05,t+l+.05,0,c+.05,s-.1,s-.03)}function Wn(e,o,t,n,s,a){const c=n/2,r=.17;o(e.glass,t-c,t+c,-.02,.006,s,a),o(e.painted,t-c-.12,t-c,0,r,s-.02,a+.12),o(e.painted,t+c,t+c+.12,0,r,s-.02,a+.12),o(e.painted,t-c-.12,t+c+.12,0,r,a,a+.12),o(e.painted,t-c-.17,t+c+.17,0,r-.03,a+.12,a+.17),o(e.timberDark,t-.02,t+.02,0,.02,s,a),o(e.timberDark,t-c,t+c,0,.02,s+(a-s)*.62,s+(a-s)*.62+.04),o(e.terra,t-c-.14,t+c+.14,0,r+.07,s-.06,s),o(e.painted,t-c-.1,t+c+.1,0,r-.02,s-.11,s-.06)}function _f(e,o,t,n,s){const a=n/2,c=2.12,r=s()<.7?e.timber:e.timberDark;o(r,t-a,t+a,-.04,0,0,c);const l=n>1.15?2:1,d=n/l;for(let p=0;p<l;p++){const v=t-a+p*d;for(let f=0;f<3;f++){const i=.18+f*.64;o(r,v+.09,v+d-.09,0,.022,i,i+.52)}o(e.ironB,v+d*(p===0?.85:.15)-.015,v+d*(p===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-a-.09,t-a,-.04,.1,0,c+.09),o(e.timberDark,t+a,t+a+.09,-.04,.1,0,c+.09),o(e.timberDark,t-a-.09,t+a+.09,-.04,.1,c,c+.09),o(e.painted,t-a-.24,t-a-.09,0,.2,0,c+.24),o(e.painted,t+a+.09,t+a+.24,0,.2,0,c+.24),o(e.painted,t-a-.24,t+a+.24,0,.2,c+.09,c+.24),o(e.terra,t-a-.05,t+a+.05,0,.34,0,.11),o(e.ceramic,t+a+.32,t+a+.54,0,.015,1.55,1.72),o(e.coir,t-a+.08,t+a-.08,.36,.86,0,.018),o(e.timberDark,t-a+.06,t+a-.06,.34,.36,0,.02),o(e.painted,t-a-.4,t-a-.32,0,.025,1.18,1.28),o(e.painted,t-a-.385,t-a-.335,0,.012,1.28,2.2),s()<.55&&(o(e.ironG,t+a+.3,t+a+.58,0,.1,1,1.32),o(e.ironB,t+a+.34,t+a+.54,.1,.106,1.24,1.26))}function A2(e,o,t,n){o(e.painted,t-.13,t+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(e.ironB,t-.1,t+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function tr(e,o,t,n){o(e.painted,t-.045,t+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(e.ironB,t-.06,t+.06,0,.05,s,s+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,n-.22,n-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function I2(e,o){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function Cf(e,o,t){const n=mn(o),s=(i,u,h=0)=>[o.p[0]+i*o.d[0]+h*o.n[0],u,o.p[1]+i*o.d[1]+h*o.n[1]],a=t?3.01:3.45,c=t?5.035:4.62,r=.1,l=-.17,d=t?.84:.76,p=t?.11:.98,v=p+d+(t?.3:.18),f=(i,u,h,w=h,x=o.H)=>{e.stucco.quadUV(s(u,w),s(i,h),s(i,x),s(u,x),[o.len-u,w],[o.len-i,h],[o.len-i,x],[o.len-u,x])};f(0,o.len,-.02,-.02,a),f(0,p,a),f(p+d,v,a),f(v+d,o.len,a);for(const i of[p,v]){const u=i+d;e.stucco.quad(s(i,a,l),s(i,a),s(i,c),s(i,c,l)),e.stucco.quad(s(u,a),s(u,a,l),s(u,c,l),s(u,c)),n(e.painted,i,u,l,.018,a-.036,a),e.painted.quad(s(i,a-.036),s(i,a-.036,.018),s(u,a-.036,.018),s(u,a-.036));const h=m=>c+4*r*m*(1-m);for(let m=0;m<12;m++){const M=i+d*m/12,y=i+d*(m+1)/12,S=h(m/12),b=h((m+1)/12);f(M,y,S,b),e.stucco.quad(s(M,S,l),s(M,S),s(y,b),s(y,b,l)),e.timberDark.quad(s(y,c-.04,l),s(M,c-.04,l),s(M,S,l),s(y,b,l))}e.glass.quad(s(u,a,l),s(i,a,l),s(i,c-.04,l),s(u,c-.04,l)),n(e.timberDark,i,u,l,-.08,c-.055,c-.024),e.timberDark.quad(s(i,c-.055,l),s(i,c-.055,-.08),s(u,c-.055,-.08),s(u,c-.055,l));for(const m of[i,u-.032])n(e.timberDark,m,m+.032,l,-.08,a,c-.055);const w=t?.385:.345,x=a+.014,g=c-.059;for(const m of[!1,!0]){const M=!t&&m&&i===p?80*Math.PI/180:0,y=Math.cos(M),S=Math.sin(M),b=m?u-.033-w*y:i+.033,z=-.073+w*S,P=(q,_,L)=>s(b+q*y+L*S,_,z-q*S+L*y),[T,,R]=P(0,0,0),D=mn({p:[T,R],d:[o.d[0]*y-o.n[0]*S,o.d[1]*y-o.n[1]*S],n:[o.n[0]*y+o.d[0]*S,o.n[1]*y+o.d[1]*S]}),A=m?u-.033:i+.033;for(const q of[x+.12,g-.17])n(e.ironB,A-.011,A+.011,-.092,-.052,q,q+.05);const I=.036,E=(q,_,L,W)=>{D(e.timber,q,_,-.019,.019,L,W),e.timber.quad(P(q,L,-.019),P(q,L,.019),P(_,L,.019),P(_,L,-.019))};E(0,I,x,g),E(w-I,w,x,g);const G=(x+g)/2,C=t?21:11;for(const[q,_]of[[x,x+.05],[G-.03,G+.03],[g-.05,g]])E(I,w-I,q,_);for(const q of[x+.05,G+.03])for(let _=0;_<C;_++){const L=q+.003+_*(t?.0425:.041),W=I,B=w-I;e.timber.quad(P(B,L,.015),P(W,L,.015),P(W,L+.032,-.014),P(B,L+.032,-.014)),e.timberDark.quad(P(W,L,.015),P(B,L,.015),P(B,L+.026,-.014),P(W,L+.026,-.014)),e.timberDark.quad(P(W,L+.026,-.014),P(B,L+.026,-.014),P(B,L+.032,-.014),P(W,L+.032,-.014))}}}}function Lf(e,o){const t=mn(o),n=(g,m,M)=>[o.p[0]+g*o.d[0]+M*o.n[0],m,o.p[1]+g*o.d[1]+M*o.n[1]],s=(g,m,M,y,S,b,z)=>{t(g,m,M,y,S,b,z),g.quad(n(m,b,y),n(m,b,S),n(M,b,S),n(M,b,y))},a=2.96,c=5.16,r=o.len-.095,l=g=>o.len-.126*g,d=(g,m,M)=>{const y=I=>[n(0,I,0),n(o.len,I,0),n(l(.945),I,.945),n(0,I,.945)],[S,b,z,P]=y(m),[T,R,D,A]=y(M);g.quad(S,P,z,b),g.quad(T,R,D,A),g.quad(z,P,A,D),g.quad(P,S,T,A),g.quad(b,z,D,R)};d(e.painted,a-.17,a-.025),d(e.terra,a-.025,a),s(e.timberDark,0,r,.77,.895,c,c+.105),s(e.painted,0,r,.79,.946,c+.105,c+.21),s(e.painted,0,r,.93,.967,c+.116,c+.139);const p=[.19,1.31,2.52,r-.19];for(const g of p){s(e.timber,g-.05,g+.05,.78,.88,a,c-.068);for(const[m,M]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(e.timberDark,g-M,g+M,.763,.895,c+m,c+Math.min(0,m+.025))}const v=(g,m)=>{s(e.timber,g,m,.803,.863,a+.845,a+.89),s(e.timber,g,m,.807,.859,a+.055,a+.09);const M=Math.ceil((m-g)/.115);for(let y=1;y<M;y++){const S=g+(m-g)*y/M;t(e.timberDark,S-.012,S+.012,.818,.848,a+.09,a+.845)}};let f=0;for(const g of p)v(f,g-.05),f=g+.05;v(f,r);const i=.99,u=o.H-.09,h=c+.21,w=g=>n(g*o.len/l(i),u-.085,0),x=g=>n(g,h-.085,i);e.soffit.quad(w(0),x(0),x(l(i)),w(l(i)));for(let g=0;g<17;g++){const m=l(i)/17,M=y=>.038*(1-Math.cos(y*Math.PI/3));for(let y=0;y<6;y++){const S=(g+y/6)*m,b=(g+(y+1)/6)*m,z=M(y),P=M(y+1),T=n(S*o.len/l(i),u+z,0),R=n(b*o.len/l(i),u+P,0),D=n(b,h+P,i),A=n(S,h+z,i);e.eaveClay.quad(T,R,D,A);const I=n(S,h+z-.032,i),E=n(b,h+P-.032,i);e.eaveClay.quad(E,I,A,D),e.painted.quad(x(b),x(S),I,E),!g&&!y&&e.painted.quad(x(S),w(S),T,A),g===16&&y===5&&e.painted.quad(w(b),x(b),D,R)}}}function jf(e,o,t){const n=mn(o),s=o.len;if(s<2.4)return;const a=Math.max(1,Math.floor((s-.6)/2.7)),c=s/a,r=Oi.some(({facade:d})=>[o.p,o.q].every(([p,v])=>d.some(([f,i])=>Math.hypot(p-f,v-i)<.001))),l=o.H>4.5;for(let d=0;d<a;d++){const p=c*(d+.5),v=t(),f=v<.62&&t()<.55;if(!r&&v<.62?(Wn(e,n,p,.8,1,2),f?(Lo(e,n,p-.41,p-.01,1.01,1.99,.03,e.shutterG),Lo(e,n,p+.01,p+.41,1.01,1.99,.03,e.shutterG)):(Lo(e,n,p-.98,p-.56,1.01,1.99,0,e.shutterG),Lo(e,n,p+.56,p+.98,1.01,1.99,0,e.shutterG))):!r&&v<.8&&(Wn(e,n,p,.5,1.45,1.95),Ha(e,n,p,.5,1.45,1.95,.1)),l&&t()<.85){const i=t()<.5;I2(o.p,o.q)||(Wn(e,n,p,.8,3.55,4.75),i?(Lo(e,n,p-.98,p-.56,3.56,4.74,0,e.shutterG),Lo(e,n,p+.56,p+.98,3.56,4.74,0,e.shutterG)):(Lo(e,n,p-.41,p-.01,3.56,4.74,.03,e.timber),Lo(e,n,p+.01,p+.41,3.56,4.74,.03,e.timber)))}t()<.3&&A2(e,n,p+.9,.3)}s>3&&t()<.6&&tr(e,n,s-.25,o.H)}function Bf(e,o,t,n,s){e.stucco.obox(o,t,1,0,.6,.48,n,n+s),e.painted.obox(o,t,1,0,.7,.58,n+s,n+s+.06);for(const a of[-1,1])e.painted.obox(o+a*.24,t,1,0,.1,.4,n+s+.06,n+s+.3);e.terra.obox(o,t,1,0,.8,.66,n+s+.3,n+s+.36),e.roof.obox(o,t,1,0,.74,.6,n+s+.36,n+s+.44)}function Ff(e,o,t,n){Wn(e,o,t,.85,n+.1,n+2.15),o(e.painted,t-.85,t+.85,0,.55,n-.1,n),o(e.ironB,t-.85,t+.85,.5,.54,n+.92,n+.96);for(let s=t-.82;s<=t+.83;s+=.11)o(e.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(e.ironB,t-.86,t-.84,0,.54,n+.92,n+.96),o(e.ironB,t+.84,t+.86,0,.54,n+.92,n+.96)}function Nf(e,o,t,n,s,a){o(e.ironB,t-.015,t+.015,0,.26,n+.33,n+.36),o(e.ironB,t-.04,t+.04,0,.02,n+.2,n+.42),o(e.lantern,t-.07,t+.07,.17,.31,n,n+.28),o(e.ironB,t-.095,t+.095,.145,.335,n+.28,n+.33),o(e.ironB,t-.05,t+.05,.19,.29,n+.33,n+.38),o(e.ironB,t-.08,t+.08,.16,.32,n-.04,n);const c=a.p[0]+a.d[0]*t+a.n[0]*.24,r=a.p[1]+a.d[1]*t+a.n[1]*.24;s.push({x:c,y:n+.14,z:r,hanging:!1})}function Vf(e,o,t,n,s,a){const{at:c,y:r}=ya.lamp,l=r-.12,d=r+.27,p=mn(o),v=(b,z,P)=>[o.p[0]+o.d[0]*(c+b)+o.n[0]*z,P,o.p[1]+o.d[1]*(c+b)+o.n[1]*z],[f,,i]=v(0,a,l);p(e.ironB,c-.05,c+.05,0,.025,l-.32,l-.035),p(e.ironB,c-.014,c+.014,.022,a+.012,l-.109,l-.085);const u=[[.018,-.29],[a-.16,-.2],[a-.04,-.13],[a,-.16],[a-.025,-.22],[a-.076,-.2],[a-.056,-.17]].map(([b,z])=>new a0(...v(0,b,l+z)));oo.push(new N1(new Z1(u),24,.011,6,!1)),oo.push(en([[.016,0],[.025,.015],[.025,.057],[.044,.079]],f,l-.104,i));const h=new Ct,w=(b,z)=>[v(-b,a-b,z),v(b,a-b,z),v(b,a+b,z),v(-b,a+b,z)],x=w(.079,l),g=w(.142,d),m=w(.167,d+.03),M=w(.063,d+.164);for(let b=0;b<4;b++){const z=(b+1)%4;h.quad(x[b],x[z],g[z],g[b]),e.ironB.quad(m[b],m[z],M[z],M[b]);const P=new wl(new a0(...x[b]),new a0(...g[b]));oo.push(new N1(P,1,.012,6,!1))}for(const[b,z,P]of[[.092,l-.026,l],[.17,d,d+.03],[.066,d+.164,d+.195]])p(e.ironB,c-b,c+b,a-b,a+b,z,P);oo.push(en([[.035,0],[.034,.01],[.013,.026],[0,.04]],f,d+.195,i));const y=new Yt(h.build(),At({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:Xo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));y.name="elena-corner-frost",y.receiveShadow=!0;const S=new Yt(en([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],f,l,i,12),n.ceramicWhite);S.name="elena-corner-unlit-globe",t.add(y,S),s.push({x:f,y:l+.11,z:i,hanging:!1})}function Uf(e,o,t,n){const s=mn(o),a=o.len;if(a<1.4)return;const c=Math.max(1,Math.floor((a-.6)/2.5)),r=a/c,l=o.H>4.5;for(let d=0;d<c;d++){const p=r*(d+.5),v=t();if(v<.42?(Wn(e,s,p,.95,.85,1.95),t()<.6&&(Lo(e,s,p-.46,p-.01,.86,1.94,.008),Lo(e,s,p+.01,p+.46,.86,1.94,.008)),Ha(e,s,p,.95,.85,1.95,.26),t()<.5&&A2(e,s,p+.85,.32)):v<.62?_f(e,s,p,t()<.5?1:1.4,t):v<.78&&(Wn(e,s,p,.6,1.25,1.85),Ha(e,s,p,.6,1.25,1.85,.12)),o.kind==="pool"&&v<.78&&t()<.6&&Rf(e,o,p-Math.min(1,r*.42),p+Math.min(1,r*.42),2.45,1.15),l&&o.kind==="pool"&&t()<.5)Gf(e,o,p,3.3,Math.min(1.9,r*.8));else if(l){const f=t();if(f<.55){Wn(e,s,p,.9,3.55,4.85);const i=zi(t)*1.3+.15,u=zi(t)*1.3+.15;Si(e,o,p-.58,.46,3.55,4.85,Math.PI-i,1),Si(e,o,p+.58,.46,3.55,4.85,u,1)}else f<.75?Ff(e,s,p,3.3):f<.85&&(Wn(e,s,p,.9,3.55,4.85),Lo(e,s,p-.46,p-.01,3.56,4.84,.06),Lo(e,s,p+.01,p+.46,3.56,4.84,.06))}d%3===1&&t()<.7&&Nf(e,s,Math.min(a-.3,p+r*.5),2.25,n,o)}a>3&&t()<.75&&tr(e,s,.25,o.H),a>7&&t()<.5&&tr(e,s,a-.25,o.H)}function zi(e){return e()}function Hf(e,o){const t=mn(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function w1(e,o,t=1){const s=Math.max(.7,Math.min(2.2,t)),a=(.55+s)*.4,c=o.H-.06,r=(u,h)=>[o.p[0]+o.d[0]*u+o.n[0]*h,o.p[1]+o.d[1]*u+o.n[1]*h],l=r(-.05,.55),d=r(o.len+.05,.55),p=r(o.len+.05,-s),v=r(-.05,-s),f=Math.hypot(.55+s,a);e.roof.quadUV([l[0],c,l[1]],[d[0],c,d[1]],[p[0],c+a,p[1]],[v[0],c+a,v[1]],[0,0],[o.len+.1,0],[o.len+.1,f],[0,f]),e.soffit.quad([d[0],c-.05,d[1]],[l[0],c-.05,l[1]],[v[0],c+a-.05,v[1]],[p[0],c+a-.05,p[1]]),e.soffit.quad([l[0],c-.05,l[1]],[d[0],c-.05,d[1]],[p[0],c+a-.05,p[1]],[v[0],c+a-.05,v[1]]);const i=mn(o);for(let u=.18;u<o.len-.1;u+=.5)i(e.timberDark,u-.04,u+.04,0,.55-.12,c-.13,c-.05);i(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,c-.12,c-.02),i(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,c-.025,c+.06);{const[u,h]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let w=.1;w<0;w+=.21){const x=new Po(.036,.04,.05,12,1,!1);x.rotateX(Math.PI/2),x.rotateY(Math.atan2(o.n[0],o.n[1])),x.translate(u+o.d[0]*w-o.n[0]*.028,c+.018,h+o.d[1]*w-o.n[1]*.028),$s.push(x)}}i(e.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,c+a),i(e.terra,-.06,o.len+.06,-s-.12,-s+.1,c+a-.02,c+a+.07),i(e.terra,-.06,o.len+.06,-s-.08,-s+.06,c+a+.07,c+a+.12);for(const u of[-.05,o.len+.05]){const h=r(u,.55),w=r(u,-s);e.stucco.quad([h[0],c-.05,h[1]],[w[0],c-.05,w[1]],[w[0],c+a-.03,w[1]],[h[0],c-.03,h[1]]),e.stucco.quad([h[0],c-.03,h[1]],[w[0],c+a-.03,w[1]],[w[0],c-.05,w[1]],[h[0],c-.05,h[1]])}}function rs(e,o,t,n,s,a,c,r){const l=new Yn;l.moveTo(-t,n),l.lineTo(-a,n),l.lineTo(-a,c),l.absarc(0,c,a,Math.PI,0,!0),l.lineTo(a,n),l.lineTo(t,n),l.lineTo(t,s),l.lineTo(-t,s),l.lineTo(-t,n);const d=new us(l,{depth:r,bevelEnabled:!1,curveSegments:28}),[p,v]=o0(e,o,0),f=new Ze().makeBasis(new a0(e.az,0,-e.ax),new a0(0,1,0),new a0(e.ax,0,e.az));return f.setPosition(p,0,v),d.applyMatrix4(f),d}function Nt(e,o,t,n,s,a,c,r){const[l,d]=o0(o,(t+n)/2,(s+a)/2);e.obox(l,d,o.ax,o.az,n-t,a-s,c,r)}function $f(e){const o=new Ct,t=new mo;t.name="architecture";const n=new Ct,s={stucco:new Ct,painted:new Ct,glass:new Ct,timber:new Ct,timberDark:new Ct,ironG:new Ct,ironB:new Ct,terra:new Ct,eaveClay:new Ct,roof:new Ct,lantern:new Ct,ceramic:new Ct,rubber:new Ct,soffit:new Ct,pane:new Ct,awning:new Ct,shutterG:new Ct,coir:new Ct,hose:new Ct},a=[],c=[],r=[],l=[],d=Ht(Le.origin,Le.along),p=[];oo=[],$s=[];const v=qf();for(const H of s5)v.push([Mo(H)]);const f=_1.filter(H=>!H.passage||H.passage==="Calle Elena covered walkway").map(H=>[Mo(H.ring),...H.holes.map(Mo)]);let i=[];try{i=Wc.difference(Wc.union(f[0],...f.slice(1)),...v)}catch(H){console.warn("pilot: clipping failed",H),i=f.map(O=>O)}const u=(H,O)=>{for(const Q of _1)if(Se(H,O,Q.ring)){const p0=is(Q.id)/4294967296;return Q.floors>=2?5.75+p0*.5:Q.floors===1?3.15+p0*.3:2.6}return 5.9};for(const H of i){const O=H[0];if(Math.abs(po(O))<1.5)continue;let Q=0,p0=0;for(const M0 of O)Q+=M0[0],p0+=M0[1];Q/=O.length,p0/=O.length;let J=u(Q,p0);if(!Se(Q,p0,O)){const M0=O[0],b0=O[1];J=u((M0[0]+b0[0])/2+.01,(M0[1]+b0[1])/2+.01)}s.stucco.seed=is(String(Q.toFixed(1)))%997/997;const d0=xt(is(Q.toFixed(1)+"/"+p0.toFixed(1)))()<.62,w0=H.map((M0,b0)=>{const S0=M0.slice(0,-1),D0=po(S0);return(b0===0?D0>0:D0<0)?S0:S0.slice().reverse()});for(const M0 of w0)for(let b0=0;b0<M0.length;b0++){const S0=M0[b0],D0=M0[(b0+1)%M0.length],Q0=D0[0]-S0[0],O0=D0[1]-S0[1],ot=Math.hypot(Q0,O0);if(ot<.05)continue;const mt=[Q0/ot,O0/ot],j0=[mt[1],-mt[0]],[ct,bt]=yt(Oe,(S0[0]+D0[0])/2,(S0[1]+D0[1])/2),qt=ct>-2&&ct<32&&Math.abs(bt)<12?n:s.stucco,Gt=I2(S0,D0),Vt=pf(S0,D0,J);Gt?Cf(s,{p:S0,d:mt,n:j0,len:ot,H:J},Gt==="loggia"):Vt||qt.quad([D0[0],-.02,D0[1]],[S0[0],-.02,S0[1]],[S0[0],J,S0[1]],[D0[0],J,D0[1]],0,-.02);const Y0=(S0[0]+D0[0])/2+j0[0]*.5,ht=(S0[1]+D0[1])/2+j0[1]*.5;if(a5(Y0,ht))continue;let pt="back";for(const B0 of $o)os(B0,Y0,ht).d<B0.front+.6&&(pt="lane");Y0>Jt.x0&&Y0<Jt.x1&&ht>Jt.z0&&ht<Jt.z1&&(pt="pool");{const B0=ht>68?Yc:Oc,N0=B0[0]-Y0,ft=B0[1]-ht,rt=Math.hypot(N0,ft);pt==="back"&&rt<30&&(N0*j0[0]+ft*j0[1])/rt>.55&&ot>2.5&&(pt="pool")}const ut=zo(vo[0],Y0,ht,.6)||zo(vo[1],Y0,ht,.8)||zo(vo[3],Y0,ht,.8);ut&&(pt="back");const It=Cl(Y0,ht)||Vt?Jo([...Object.values(s).map(B0=>B0.idx),oo,$s,c]):void 0,t0={p:S0,q:D0,d:mt,n:j0,len:ot,H:J,kind:pt};let T0=.2;{const B0=(S0[0]+D0[0])/2,N0=(S0[1]+D0[1])/2;for(;T0<8&&Se(B0-j0[0]*T0,N0-j0[1]*T0,O);)T0+=.2}if(pt==="back"&&!ut&&M0===w0[0]&&ot>2.4){const B0=(S0[0]+D0[0])/2+j0[0]*1.6,N0=(S0[1]+D0[1])/2+j0[1]*1.6;let rt=B0>P1.x0-12&&B0<P1.x1+12&&N0>P1.z0-12&&N0<P1.z1+12&&!Mi(i,B0,N0);for(const Ft of vo)zo(Ft,B0,N0,.6)&&(rt=!1);rt&&jf(s,t0,xt(is("b"+S0[0].toFixed(2)+","+S0[1].toFixed(2))))}if(pt==="lane"||pt==="pool"){const B0=xt(is(S0[0].toFixed(2)+","+S0[1].toFixed(2)));Uf(s,t0,B0,c),B0()<.35&&ot>2&&r.push({p:S0,q:D0,n:j0,top:Math.min(J,3.2)})}b0<0||M0!==w0[0]||(d0||pt==="lane"||pt==="pool"?ot>.8&&w1(s,t0,T0/2-.05):Gt==="loggia"?Lf(s,t0):ot>.3&&Hf(s,t0)),It==null||It()}if(d0&&Math.abs(po(O))>28&&Se(Q,p0,O)){const M0=xt(is("ch"+Q.toFixed(1))),b0=Q+(M0()-.5)*1.5,S0=p0+(M0()-.5)*1.5;Se(b0,S0,O)&&Bf(s,b0,S0,J-.1,1.7+M0()*.5)}try{s.painted.horizontal(w0[0],J,!0,void 0,w0.slice(1))}catch{}}const h=kt,w=6.15,x=Co;s.painted.horizontal(Me(h,0,x,-Lt-.26,Lt+.26),Gn,!1),Nt(s.stucco,h,0,x,-Lt-.3,Lt+.3,Gn,w);const{risers:g,rampLength:m,rampAcross:M}=no.level,y=(H,O,Q,p0)=>{const J=Me(h,H,O,Q,p0);for(let d0=0;d0<4;d0++){const[w0,M0]=J[d0],[b0,S0]=J[(d0+1)%4];s.terra.quad([w0,0,M0],[w0,St,M0],[b0,St,S0],[b0,0,S0])}s.terra.horizontal(J,0,!1)};y(g[2]+.04,x,-Lt,M[0]),y(no.level.rampLength,x,M[0],Lt),y(qe.a0,qe.a1,-qe.hw,qe.hw);const S=St/g.length;for(let H=0;H<2;H++){const O=g[H];Nt(s.painted,h,O,g[H+1],-Lt,M[0],0,(H+1)*S-.03),Nt(s.terra,h,O+.04,g[H+1],-Lt,M[0],(H+1)*S-.03,(H+1)*S),Nt(s.painted,h,O,O+.04,-Lt,M[0],(H+1)*S-.03,(H+1)*S+.004)}Nt(s.painted,h,g[2],g[2]+.04,-Lt,M[0],0,St+.004);{const H=M[0],O=Lt,Q=o0(h,0,H),p0=o0(h,0,O),J=o0(h,m,H),d0=o0(h,m,O);s.rubber.quad([Q[0],.005,Q[1]],[p0[0],.005,p0[1]],[d0[0],St,d0[1]],[J[0],St,J[1]]),s.painted.quad([Q[0],0,Q[1]],[J[0],0,J[1]],[J[0],St,J[1]],[Q[0],.005,Q[1]])}const b=[];b.push(rs(h,-.3,Lt+.3,0,w,Lt-.05,1.72,.3)),b.push(rs(h,x-.3,Lt+.3,St-.01,w,1.15,St+1.42,.32));for(const[H,O]of[[x-.36,x-.3],[x+.02,x+.08]])for(const Q of[-1,1]){const p0=Q<0?-Lt:1.15,J=Q<0?-1.15:Lt;Nt(s.painted,h,H,O,p0,J,St+1.37,St+1.45),s.painted.horizontal(Me(h,H,O,p0,J),St+1.37,!1)}for(const H of[-1,1])Nt(s.painted,h,x-.36,x+.08,H*1.15-.04,H*1.15+.04,St+1.37,St+1.45);for(const H of[-1,1])Nt(s.painted,h,-.36,-.28,H*(Lt-.05),H*(Lt+.3),1.67,1.75);const z=qe;Nt(s.stucco,h,z.a0,z.a1+.3,-z.hw-.3,-z.hw,0,3.4);const P=(H,O,Q,p0,J,d0,w0)=>{const M0=J>0?Math.min(Q,z.a1-.205):Q;Nt(H,h,O,M0,z.hw-J,z.hw-p0,d0,w0),d0>0&&H.horizontal(Me(h,O,M0,z.hw-J,z.hw-p0),d0,!1)},T=.165;P(s.stucco,z.a0,z.a1+.3,-.3,-T,0,3.4);let R=z.a0;for(const[H,O,Q,p0]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const J=H-O,d0=H+O;P(s.stucco,R,J,-T,0,0,3.4),P(s.terra,J,d0,-T,0,0,St+.04);const w0=new Yn;w0.moveTo(-O,Q),w0.quadraticCurveTo(0,Q+2*p0,O,Q),w0.lineTo(O,3.4),w0.lineTo(-O,3.4),w0.closePath();const M0=new us(w0,{depth:T,bevelEnabled:!1,curveSegments:16}),[b0,S0]=o0(h,H,z.hw);M0.applyMatrix4(new Ze().makeBasis(new a0(h.ax,0,h.az),new a0(0,1,0),new a0(h.cx,0,h.cz)).setPosition(b0,0,S0)),b.push(M0);for(let D0=0;D0<8;D0++){const Q0=1.38+.084*D0;P(s.ceramic,H-.04,H+.04,-T,-T+.012,Q0,Q0+.081)}R=d0}P(s.painted,11.4,12.16,0,.07,2.52,2.63),P(s.painted,11.36,12.17,0,.1,2.63,2.68),P(s.stucco,R,12.33,-T,0,0,3.4),P(s.stucco,12.71,z.a1+.3,-T,0,0,3.4),P(s.stucco,12.33,12.71,-T,0,0,.82),P(s.stucco,12.33,12.71,-T,0,2.46,3.4),P(s.timberDark,12.33,12.71,-T,-.12,.82,2.46),Ha(s,P,12.52,.38,.85,2.43,.095,!0);const D=M1.opening/2+M1.pierWidth/2,A=.075,I=D-M1.pierWidth/2,E=(I+A)/2,G=St+2,C=G-St-.06,q=C/2,_=z.a1;for(const H of[-D,0,D]){const O=H===0?A:M1.pierWidth/2;Nt(s.painted,h,_-.13,_+.13,H-O,H+O,St,G),Nt(s.painted,h,_-.17,_+.17,H-O-.04,H+O+.04,G-.055,G)}const L=(H,O,Q,p0,J,d0)=>{const w0=M0=>{const b0=Math.abs(M0),S0=b0<p0?b0/p0:1+(b0-p0)/(Q-p0);return J+d0*(.74-.26*Math.cos(S0*Math.PI))};for(const M0 of[!1,!0]){const b0=new Yn,S0=M0?.36:.28;b0.moveTo(-Q,M0?w0(-Q)-.044:J);for(let ot=1;ot<=24;ot++){const mt=Q*(ot/12-1);b0.lineTo(mt,M0?w0(mt)-.044:J)}for(let ot=24;ot>=0;ot--){const mt=Q*(ot/12-1);b0.lineTo(mt,w0(mt)-(M0?0:.044))}b0.closePath();const D0=new us(b0,{depth:S0,bevelEnabled:!1}),[Q0,O0]=o0(h,H-S0/2,O);D0.applyMatrix4(new Ze().makeBasis(new a0(-h.cx,0,-h.cz),new a0(0,1,0),new a0(h.ax,0,h.az)).setPosition(Q0,0,O0)),b.push(D0)}};L(_,0,z.hw,E,G,.16);for(const H of[-1,1]){const O=H*E,Q=(I-A)/2,p0=O-.0425,J=O+.0425,d0=G+.014;Nt(s.ironB,h,_-.151,_-.138,p0,J,d0,d0+.08),s.ironB.horizontal(Me(h,_-.151,_-.138,p0,J),d0,!1);const w0=(S0,D0,Q0,O0)=>Nt(s.ironB,h,_-D0,_+D0,O+S0-D0,O+S0+D0,St+Q0,St+O0);for(const S0 of[-1,1]){w0(S0*(Q-.02),.019,.05,C);const D0=S0*(Q-.02)*.63;w0(D0,.011,.05,q-.042),w0(D0,.011,q+.042,C);const[Q0,O0]=o0(h,_,O+D0),ot=new xs(.045,.01,6,16);ot.rotateY(Math.atan2(-h.cz,h.cx)).translate(Q0,St+q,O0),oo.push(ot),w0(S0*(Q-.02)*.31,.009,.05,C);for(const mt of[-1,1]){const j0=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([ct,bt])=>{const[qt,Gt]=o0(h,_,O+S0*ct);return new a0(qt,St+q+mt*bt,Gt)});oo.push(new N1(new Z1(j0),14,.007,5,!1))}}w0(0,.01,.05,C);const M0=O+H*(Q-.02),b0=O-H*(Q-.055);Nt(s.ironB,h,_-.041,_+.029,b0-.05,b0+.05,St+q-.15,St+q+.025);for(const S0 of[.17,C-.405]){Nt(s.ironB,h,_-.031,_+.031,M0-.049,M0+.049,St+S0,St+S0+.045);const[D0,Q0]=o0(h,_-.028,M0);oo.push(en([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],D0,St+S0-.02,Q0,10))}for(const S0 of[.05,C-.045])Nt(s.ironB,h,_-.034,_+.034,O-Q,O+Q,St+S0,St+S0+.045)}const W=Xe,B=St+2.25;for(const H of[-1,1]){const O=(J,d0,w0,M0,b0,S0,D0)=>Nt(J,h,d0,w0,H>0?M0:-b0,H>0?b0:-M0,S0,D0);O(s.stucco,W.a0,W.a1+.3,W.hw,W.hw+.3,0,B),O(s.painted,W.a0,W.a1+.3,W.hw-.04,W.hw+.34,B,B+.07),O(s.painted,W.a0+.3,W.a1-.3,W.path,W.path+.1,St,St+.16);const Q=o0(h,H>0?W.a0+.4:W.a1-.4,H*W.hw),p0=o0(h,H>0?W.a1-.4:W.a0+.4,H*W.hw);r.push({p:Q,q:p0,n:[-h.cx*H,-h.cz*H],top:B+.05});for(let J=W.a0+.6;J<W.a1-.4;J+=.6){const[d0,w0]=o0(h,J,H*(W.path+W.hw)/2+H*.05);l.push({x:d0,z:w0,nx:h.cx*H,nz:h.cz*H,width:W.hw-W.path-.12,lane:"garden",s:J})}}for(const H of[-1,1]){const O=(J,d0,w0,M0,b0,S0,D0)=>Nt(J,h,d0,w0,H>0?M0:-b0,H>0?b0:-M0,S0,D0);O(s.stucco,z.a0,z.a1+.3,z.hw,z.hw+.3,3.4,6.14),O(s.painted,z.a0,z.a1+.32,z.hw-.025,z.hw+.32,6.14,6.22),O(s.stucco,z.a1+.1,z.a1+.3,z.hw+.3,W.hw,0,6.14),O(s.painted,z.a1+.08,z.a1+.32,z.hw+.32,W.hw,6.14,6.22),O(s.stucco,W.a0,W.a1+.3,W.hw,W.hw+.3,B+.07,6.14),O(s.painted,W.a0,W.a1+.3,W.hw-.025,W.hw+.32,6.14,6.22);const Q=z.a1-(H>0?.98:1.38),p0=H>0?3.63:3.82;O(s.timberDark,Q-.44,Q+.44,z.hw-.055,z.hw,p0,5.25);for(let J=0;J<2;J++){const d0=Q-.395+.405*J;O(s.shutterG,d0,d0+.385,z.hw-.071,z.hw-.055,p0+.04,5.21)}O(s.terra,Q-.5,Q+.5,z.hw-.2,z.hw,p0-.065,p0),s.painted.horizontal(Me(h,Q-.5,Q+.5,H*z.hw,H*(z.hw-.2)),p0-.065,!1);for(let J=-4;J<=4;J++)O(s.ironB,Q+J*.11-.009,Q+J*.11+.009,z.hw-.168,z.hw-.15,p0,p0+.88);O(s.ironB,Q-.46,Q+.46,z.hw-.18,z.hw-.14,p0+.88,p0+.915);for(const J of[Q-.46,Q+.44])O(s.ironB,J,J+.02,z.hw-.14,z.hw,p0+.88,p0+.915)}{const Q=(p0,J,d0,w0,M0,b0)=>Nt(p0,h,27.85-w0,27.85+w0,-.52+J,-.52+d0,M0,b0);for(const p0 of[-1,1]){const J=p0*.575;Q(s.painted,Math.min(.99*p0,1.54*p0),Math.max(.99*p0,1.54*p0),.14,0,2.56);for(let d0=-3;d0<=3;d0++){const w0=J+d0*.135;Q(s.ironB,w0-.013,w0+.013,.017,.04,2.3)}for(const d0 of[.04,2.26])Q(s.ironB,J-.415,J+.415,.021,d0,d0+.04);if(p0<0)for(let d0=0;d0<6;d0++){const w0=J-.405+d0*.135;Nt(s.timber,h,27.85+.028,27.85+.075,-.52+w0,-.52+w0+.133,0,2.3)}}Q(s.painted,-.16,.16,.14,0,2.3),Q(s.painted,-.99,.99,.14,2.3,2.56),L(27.85,-.52,1.27,.575,2.56,.16),Nt(s.painted,h,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Nt(s.stucco,h,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const U=_1.find(H=>H.id==="6265201UF1366N_part2");if(U){const[H,O]=[...U.ring].sort((mt,j0)=>yt(h,...mt)[0]-yt(h,...j0)[0]).slice(0,2).sort((mt,j0)=>yt(h,...mt)[1]-yt(h,...j0)[1]),Q=O[0]-H[0],p0=O[1]-H[1],J=Math.hypot(Q,p0),d0=J/2,w0=Ht([(H[0]+O[0])/2,(H[1]+O[1])/2],[p0,-Q]),M0=(mt,j0,ct,bt,qt,Gt,Vt)=>Nt(mt,w0,j0,ct,bt,qt,Gt,Vt),b0=2.17,S0=1.08,D0=4.22,Q0=5.7,O0=6.06,ot=2.2;b.push(rs(w0,0,d0,0,D0,S0,b0,.32)),M0(s.stucco,.32,ot,-d0,d0,b0+S0,O0),s.soffit.horizontal(Me(w0,.32,ot,-S0,S0),b0+S0,!1),M0(s.painted,0,.32,-d0,d0,Q0,O0),M0(s.painted,-.035,.32,-.083,.083,D0,Q0),M0(s.painted,-.055,0,-d0,d0,Q0,Q0+.07),M0(s.painted,-.052,0,-d0,d0,D0-.1,D0),M0(s.ironB,-.065,0,-.054,.054,3.55,3.92),M0(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),M0(s.pane,-.342,-.158,-.092,.092,3.51,3.83),M0(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),M0(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const mt of[-.092,.092])M0(s.ironB,-.353,-.329,mt-.012,mt+.012,3.51,3.83);for(const mt of[-1,1]){const j0=(ct,bt,qt,Gt,Vt,Y0,ht)=>M0(ct,bt,qt,mt>0?Gt:-Vt,mt>0?Vt:-Gt,Y0,ht);j0(s.stucco,.32,ot,S0,d0,0,b0+S0),j0(s.painted,0,.32,d0-.16,d0,D0,Q0),j0(s.timberDark,.12,.32,.083,d0-.16,D0,Q0);for(let ct=0;ct<3;ct++){const bt=(d0-.3)/3,qt=.12+ct*bt;if(ct===2){j0(s.timberDark,.065,.12,qt,qt+bt-.035,D0+.06,Q0-.065);for(let Gt=0;Gt<18;Gt++){const Vt=D0+.092+.074*Gt;j0(s.timber,.043,.065,qt+.023,qt+bt-.058,Vt,Vt+.042)}}else j0(s.glass,.1,.12,qt,qt+bt-.035,D0+.06,Q0-.065);ct<2&&j0(s.timberDark,.085,.1,qt,qt+bt-.035,D0+.67,D0+.703)}}for(const mt of[-1,1]){const j0=mt<0?-d0+.16:.083,ct=mt<0?-.083:d0-.16;M0(s.painted,-.075,.12,j0,ct,D0,D0+.045),s.painted.horizontal(Me(w0,-.075,0,j0,ct),D0,!1)}for(let mt=0;mt<16;mt++){const[j0,ct]=o0(w0,-.589,(mt-7.5)*J/16),bt=new xs(.074,.012,5,9,Math.PI);bt.rotateY(Math.atan2(-w0.cz,w0.cx)).translate(j0,O0-.081,ct),$s.push(bt)}w1(s,{p:O,d:[-w0.cx,-w0.cz],n:[-w0.ax,-w0.az],len:J,H:O0},1.7)}Nt(s.painted,h,W.a1-.032,W.a1+.232,-1.7,W.hw,B,B+.055),y(W.a0,W.a1+.3,-1.7,W.hw),Nt(s.painted,h,W.a1,W.a1+.2,-1.7,W.hw,St,B),r.push({p:o0(h,z.a0+.2,z.hw),q:o0(h,z.a1-.2,z.hw),n:[-h.cx,-h.cz],top:3.4}),r.push({p:o0(h,z.a1-.2,-z.hw),q:o0(h,z.a0+.2,-z.hw),n:[h.cx,h.cz],top:3.4});const N=[],V=[],$=new Ct,X=new Ct,s0=(H,O,Q,p0)=>{const[J,d0]=o0(h,H,O),w0=new a0(-Math.sign(O)*h.cx,0,-Math.sign(O)*h.cz),M0=new ts().setFromUnitVectors(new a0(0,1,0),w0),b0=en([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);N.push(b0.applyQuaternion(M0).translate(J,St+Q,d0)),N.push(new ba(p0,14,10).translate(J+.045*w0.x,St+Q,d0+.045*w0.z))};for(const{side:H,along:O,width:Q,height:p0,bays:J}of d1){const d0=(O0,ot,mt,j0,ct,bt,qt)=>Nt(O0,h,ot,mt,H*Lt-Math.max(H*j0,H*ct),H*Lt-Math.min(H*j0,H*ct),St+bt,St+qt),w0=O-Q/2,M0=O+Q/2,b0=6.55,S0=qs/2,D0=J[0]-S0,Q0=J[1]+S0;for(const[O0,ot]of[[0,D0],[J[0]+S0,w0-.1],[M0+.1,J[1]-S0],[Q0,b0-.44],[b0+.44,x]])d0(s.painted,O0,ot,-O1-.06,0,-St,2.65);d0($,D0,Q0,-.025,.016,-.04,hn),d0(s.painted,w0-.1,M0+.1,-.3,0,p0+.08,2.65),s.painted.horizontal(Me(h,w0-.1,M0+.1,H*Lt,H*(Lt+.27)),St+p0+.08,!1),d0(s.terra,w0-.1,M0+.1,-.26,-.025,0,hn);for(const O0 of J){const ot=O0-S0,mt=O0+S0,j0=O1,ct=hn;d0(s.terra,ot,mt,-j0-.04,-.025,0,ct);const bt=new Yn;bt.moveTo(-S0,2.1),bt.quadraticCurveTo(0,2.32,S0,2.1),bt.lineTo(S0,2.65),bt.lineTo(-S0,2.65),bt.closePath();const qt=new us(bt,{depth:j0+.05,bevelEnabled:!1,curveSegments:18}),[Gt,Vt]=o0(h,O0,H*Lt+Math.min(H,0)*(j0+.05));qt.applyMatrix4(new Ze().makeBasis(new a0(h.ax,0,h.az),new a0(0,1,0),new a0(h.cx,0,h.cz)).setPosition(Gt,St,Vt));const Y0=new Yt(qt,e.painted);Y0.castShadow=Y0.receiveShadow=!0,t.add(Y0);const ht=H>0&&O0===J[1],pt=ht?s.timberDark:s.timber,ut=(vt,It,t0,T0,B0,N0,ft)=>d0(vt,O0+It,O0+t0,T0-j0,B0-j0,ct+N0,ct+ft);ut(s.timberDark,-S0,S0,-.07,-.015,0,2.14),ut(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const vt of[-1,1])ut(s.timberDark,vt*.438-.023,vt*.438+.023,-.016,.036,0,2.045),ut(pt,vt*.373-.036,vt*.373+.036,.007,.026,.02,1.98);for(const vt of[.02,.82,1.9])ut(pt,-.34,.34,.007,.026,vt,vt+.08);for(let vt=0;vt<6;vt++){const It=-.33+vt*.11,t0=pt.seed;for(const[T0,B0]of[[.1,.82],[.9,1.9]])ht&&(pt.seed=-(B0-T0)),ut(pt,It,It+.106,.008,.017,T0,B0);pt.seed=t0}ut(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const vt of[-.11,0,.11]){const[It,t0]=o0(h,O0+vt,H*(Lt+j0-.034));V.push(new Po(.011,.011,.36,10).translate(It,St+ct+1.36,t0));for(const ft of[1.19,1.53]){const[rt,Ft]=o0(h,O0+vt,H*(Lt+j0-.023));oo.push(new ba(.017,10,6).translate(rt,St+ct+ft,Ft))}const[T0,B0]=o0(h,O0,H*(Lt+j0-.051)),N0=new ts().setFromUnitVectors(new a0(0,1,0),new a0(h.ax,0,h.az));V.push(new Po(.01,.01,.36,10).applyQuaternion(N0).translate(T0,St+ct+1.36+vt,B0))}if(s0(O0-.32,H*(Lt+j0-.025),ct+.86,.03),ht)d0(s.terra,O0-.307,O0+.307,-.82,-.203,ct,ct+.004);else{d0(s.painted,O0-.37,O0+.37,-.82,-.14,ct,ct+.004);const vt=(It,t0)=>{const T0=H*(Lt+t0);X.horizontal(Me(h,It-.035,It+.035,T0-.035,T0+.035),St+ct+.006,!0,(B0,N0)=>{const[ft,rt]=yt(h,B0,N0);return[.5-H*(ft-It)/.07,.5+H*(rt-T0)/.07]})};for(let It=0;It<10;It++)vt(O0+(It-4.5)*.073,.18);for(const It of[-1,1])for(let t0=1;t0<=8;t0++)vt(O0+It*.3285,.18+t0*.073)}d0(s.coir,O0-.29,O0+.29,-.81,-.22,ct+.004,ct+.019),d0(s.painted,ot,ot+.022,-.46,-.38,1.16,1.25)}d0(s.timberDark,w0-.1,M0+.1,-.25,-.19,hn,p0+.08);for(const O0 of[w0-.1,M0])d0(s.timberDark,O0,O0+.1,-.19,-.135,hn,p0),d0(s.timber,O0+.016,O0+.084,-.135,-.128,hn,p0);d0(s.timberDark,w0-.1,M0+.1,-.19,-.135,p0,p0+.08),d0(s.timber,w0-.084,M0+.084,-.135,-.128,p0,p0+.064);for(const O0 of[w0,O]){const ot=O0+Q/2;d0(s.timberDark,O0+.004,ot-.004,-.19,-.16,hn+.004,p0);for(const[mt,j0]of[[.12,.79],[.9,p0-.1]]){const ct=(qt,Gt)=>{const Vt=O0+.06+qt,Y0=ot-.06-qt,ht=mt+qt,pt=j0-qt,ut=(It,t0)=>{const[T0,B0]=o0(h,It,H*(Lt+Gt));return[T0,St+t0,B0]},vt=[ut(Vt,ht),ut(Y0,ht),ut(Y0,pt),ut(Vt,pt)];return H===1?vt.reverse():vt};let bt=ct(0,.16);for(const[qt,Gt]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const Vt=ct(qt,Gt);for(let Y0=0;Y0<4;++Y0){const ht=(Y0+1)%4;(qt===.028||qt===.037?s.timber:s.timberDark).quad(bt[Y0],bt[ht],Vt[ht],Vt[Y0])}bt=Vt}s.timber.quad(bt[0],bt[1],bt[2],bt[3],O0,mt)}}for(const O0 of[-.042,.042])for(const ot of[.24,.85,1.81]){const[mt,j0]=o0(h,O+O0,H*(Lt+.154));N.push(en([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],mt,St+ot-.03,j0,10))}s0(O+H*(Q/2-.042),H*(Lt+.16),.85,.021),d0(s.painted,b0-.44,b0+.44,-.3,0,0,.97),d0(s.painted,b0-.44,b0+.44,-.3,0,2.08,2.65),s.painted.horizontal(Me(h,b0-.44,b0+.44,H*Lt,H*(Lt+.17)),St+2.08,!1),d0(s.terra,b0-.46,b0+.46,-.25,.065,.96,1),s.terra.horizontal(Me(h,b0-.46,b0+.46,H*Lt,H*(Lt-.065)),St+.96,!1),d0(s.timberDark,b0-.44,b0+.44,-.25,-.17,1,2.08),Lo(s,d0,b0-.44,b0,1,2.08,-.16,s.timberDark),Lo(s,d0,b0,b0+.44,1,2.08,-.16,s.timberDark),d0(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const O0 of[5.575,5.876])d0(s.painted,O0,O0+.029,0,.019,.17,.45);for(const O0 of[.17,.422])d0(s.painted,5.604,5.876,0,.019,O0,O0+.028);for(let O0=0;O0<10;O0++){const ot=.198+.0224*O0;d0(s.painted,5.604,5.876,.004,.014,ot,ot+.019)}}const e0=new Yt(ks(V),e.ironGreen);e0.name="elena-door-grilles",e0.castShadow=e0.receiveShadow=!0,t.add(e0);const f0=new Yt(ks(N),e.brass);f0.name="elena-brass-knobs",t.add(f0);const y0=no.signs[0],[R0,L0]=o0(h,Math.min(y0.along,m-y0.width/2-.05),Lt);p.push({x:R0,z:L0,y:St+y0.up,nx:-h.cx,nz:-h.cz,text:y0.text.join(" "),w:y0.width});const st=no.hatch;Nt(s.painted,h,st.along-st.width/2,st.along+st.width/2,Lt-.025,Lt,st.up-st.height/2,st.up+st.height/2);const v0=new Ct;qc(s,h,no.lantern.along,Gn,v0);const[Z0,it]=o0(h,no.lantern.along,0),E0=new Yt(en([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],Z0,Gn-.386,it,16),e.ceramicWhite);E0.name="elena-unlit-globe",t.add(E0);{const H=o0(h,-.3,Lt+.3),O=o0(h,-.3,-Lt-.3),Q=O[0]-H[0],p0=O[1]-H[1],J=Math.hypot(Q,p0),d0=[Q/J,p0/J];w1(s,{p:H,d:d0,n:[d0[1],-d0[0]],len:J,H:w})}{const H=so.gateway,O=H.opening[1],Q=H.thickness/2,p0=new Yn;p0.moveTo(-O-.16,0),p0.lineTo(-O,0),p0.lineTo(-O,H.archSpring),p0.absellipse(0,H.archSpring,O,H.archCrown-H.archSpring,Math.PI,0,!0,0),p0.lineTo(O,0),p0.lineTo(O+.16,0),p0.lineTo(O+.16,H.top-.13),p0.quadraticCurveTo(0,H.top+.13,-O-.16,H.top-.13);const J=new us(p0,{depth:H.thickness,bevelEnabled:!1,curveSegments:24});J.rotateY(Math.atan2(Fe.ax,Fe.az));const[d0,w0]=o0(Fe,-Q,0);J.translate(d0,0,w0),b.push(J);const M0=new Yn,b0=H.top-.13;M0.moveTo(-.98,b0-.02),M0.quadraticCurveTo(0,b0+.27,.98,b0-.02),M0.lineTo(.98,b0+.065),M0.quadraticCurveTo(0,b0+.355,-.98,b0+.065);const S0=new us(M0,{depth:.42,bevelEnabled:!1,curveSegments:24}),[D0,Q0]=o0(Fe,-.21,0);S0.rotateY(Math.atan2(Fe.ax,Fe.az)).translate(D0,0,Q0),b.push(S0);for(const[Y0,ht,pt]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const ut=pt/2;Nt(s.ironB,Fe,Y0-ut,Y0+ut,ht-ut,ht+ut,0,.004),Nt(s.rubber,Fe,Y0-ut+.011,Y0+ut-.011,ht-ut+.011,ht+ut-.011,.004,.007),Nt(s.ironB,Fe,Y0-.016,Y0+.016,ht-.04,ht+.04,.007,.009)}for(const Y0 of H.points){const ht=yt(Fe,Y0[0],Y0[1])[1],pt=Math.sign(ht),ut=(rt,Ft,ge,we,ze,Wt,$t)=>Nt(rt,Fe,Ft,ge,Math.min(we*pt,ze*pt),Math.max(we*pt,ze*pt),Wt,$t);ut(s.stucco,-Q,Q,O+.15,Math.abs(ht),0,H.height),ut(s.painted,-Q-.025,Q+.025,O+.14,Math.abs(ht),1.99,2.06);for(let rt=0;rt<=8;rt++){const Ft=-.9+.091*rt,ge=rt===0||rt===8?.018:.009;ut(s.ironG,Ft-ge,Ft+ge,O-.044,O-.016,.045,1.99)}for(const rt of[.045,.26,1.01,1.78,1.96])ut(s.ironG,-.92,-.15,O-.05,O,rt,rt+.032);for(const rt of[.23,1.54])ut(s.ironB,-.22,-.1,O-.06,O+.04,rt,rt+.07);const vt=pt>0?1.36:1.15;ut(s.painted,.13,8.75,vt,vt+.18,0,pt>0?2.78:1.88),ut(s.painted,.13,8.75,vt-.025,vt+.205,1.87,1.94);const It=pt>0?2.55:1.02,t0=pt>0?1.62:1.07;ut(s.timberDark,It,It+t0,vt-.03,vt,.62,2.02);for(let rt=0;rt<28;rt++)ut(s.timber,It,It+t0,vt-.045,vt-.03,.63+rt*.049,.67+rt*.049);ut(s.painted,It-.065,It+t0+.065,vt-.22,vt,.51,.6),ut(s.terra,It-.08,It+t0+.08,vt-.24,vt,.6,.635);for(let rt=0;rt<=12;rt++){const Ft=It+t0*rt/12;ut(s.ironG,Ft-.011,Ft+.011,vt-.212,vt-.19,.63,2.07)}for(const rt of[.7,1.46,2.04]){ut(s.ironG,It,It+t0,vt-.22,vt-.18,rt,rt+.028);for(const Ft of[It,It+t0])ut(s.ironG,Ft-.012,Ft+.012,vt-.2,vt,rt,rt+.028)}for(const rt of[1.3,2.2,4.7,5.6,6.5,7.4])ut(s.painted,rt-.4,rt+.4,.79,vt,0,.31),ut(s.coir,rt-.36,rt+.36,.84,vt-.05,.31,.32);const[T0,B0]=o0(Fe,.16,pt*1.01),[N0,ft]=o0(Fe,.16,pt*2.38);r.push({p:[T0,B0],q:[N0,ft],n:[-Fe.ax,-Fe.az],top:2.42,base:1.65})}const O0=Aa.walls.find(Y0=>Y0.id==="elena-north-corner-patio-wall");for(let Y0=0;Y0<2;Y0++){const ht=O0.points[Y0],pt=O0.points[Y0+1],ut=Math.hypot(pt[0]-ht[0],pt[1]-ht[1]),vt=[(pt[0]-ht[0])/ut,(pt[1]-ht[1])/ut],It=[vt[1],-vt[0]],t0={p:ht,d:vt,n:It,H:O0.height},T0=mn(t0);T0(s.stucco,Y0===1?.012:-.12,ut,-O0.thickness,0,0,O0.height),T0(s.painted,-.14,ut+.14,-O0.thickness-.03,.04,O0.height,O0.height+.065);const B0=(N0,ft=0)=>[ht[0]+N0*vt[0]+ft*It[0],ht[1]+N0*vt[1]+ft*It[1]];if(Y0)Vf(s,t0,t,e,c,ya.lamp.out+O0.thickness/2);else{const{centre:N0,y:ft,tileW:rt,words:Ft,gap:ge}=ya.sign,[we,ze]=B0(N0-.04);p.push({x:we,z:ze,y:ft,nx:It[0],nz:It[1],text:Ft.join(" "),w:Ft.join("").length*rt+2*ge});const Wt=O0.doors[0],$t=Math.hypot(Wt.at[0]-ht[0],Wt.at[1]-ht[1]);for(let ie=0;ie<10;ie++){const de=$t+Wt.width*(ie/10-.5);T0(s.timberDark,de,de+Wt.width/10-.003,0,.046,0,Wt.height)}T0(s.ironB,$t-.07,$t-.035,.04,.1,1.07,1.14)}for(const N0 of ya.climbers.filter(ft=>ft.segment===Y0))r.push({p:B0(N0.from),q:B0(N0.to),n:It,top:N0.base+N0.height-.17,base:N0.base,stemAt:Y0===0?.36:void 0})}const ot=Le.doorWidth/2;Nt(s.painted,d,-2.5/2,Le.wallWidth/2,-.09,.09,0,Le.wallHeight+Le.rise);const mt=s.painted.seed,j0=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const Y0 of Le.steps){Nt(s.painted,d,-Y0.width/2,Y0.width/2,Y0.front,Y0.back,0,Y0.top-.02),Nt(s.painted,d,-Y0.width/2+.001,Y0.width/2-.001,Y0.front+.002,Y0.back-.001,Y0.top-.02,Y0.top-.003);for(let ht=0;ht<6;ht++){const pt=Y0.width*(ht/6-.5);Nt(s.terra,d,pt,pt+Y0.width/6-.004,Y0.front,Y0.back-.004,Y0.top-.02,Y0.top)}}s.painted.seed=mt,s.terra.seed=j0;{const{height:Y0,ring:ht}=Le.bed,[pt,ut]=Le.steps,[vt,It]=yt(d,ht[0][0],ht[0][1]),[t0,T0]=yt(d,...o0(Ot,0,.92)),B0=ut.width/2,N0=pt.width/2+.14,ft=-.18/2,rt=(Wt,$t)=>o0(d,Wt,$t),Ft=[rt(B0,ft),rt(B0,ut.back),rt(B0,pt.back),rt(N0-.003,pt.back),rt(N0-.003,T0-.003),rt(t0,T0-.003),rt(t0,ft)],ge=(Wt,$t,ie)=>s.painted.quad([$t[0],ie,$t[1]],[Wt[0],ie,Wt[1]],[Wt[0],Y0,Wt[1]],[$t[0],Y0,$t[1]]);ge(Ft[1],Ft[2],ut.top-.02);for(let Wt=2;Wt<Ft.length-1;Wt++)ge(Ft[Wt],Ft[Wt+1],Wt===2?pt.top-.02:-.012);const we=Y0-.06,ze=[rt(N0+.035,It+.105),rt(N0+.035,pt.back+.035),rt(vt+.014,pt.back+.035),rt(vt+.014,ft-.11),rt(t0-.06,ft-.11),rt(t0-.06,It+.105)];s.painted.horizontal(Ft,Y0,!0,void 0,[ze]);for(let Wt=0;Wt<ze.length;Wt++)ge(ze[Wt],ze[(Wt+1)%ze.length],we);s.coir.horizontal(ze,we)}{const{ring:Y0,height:ht}=Le.eastPlanter,[,,[pt],[,ut],[vt]]=Y0.map(([Wt,$t])=>yt(d,Wt,$t)),[It,t0,T0]=Le.steps,B0=-t0.width/2,N0=-.18/2,ft=(Wt,$t)=>o0(d,Wt,$t),rt=vt+.12,Ft=[ft(B0,N0),ft(B0,T0.front),ft(B0,t0.back-.004),ft(B0,It.back),ft(-It.width/2,It.back),ft(pt,It.back),ft(pt,ut+.03),ft(pt-.009,ut+.009),ft(pt-.03,ut),ft(rt,ut),ft(rt,-1.119),ft(vt-.018,-1.119),ft(vt-.018,N0),ft(-2.5/2,N0)],ge=(Wt,$t,ie)=>{for(let de=0;de<ie;de++){const[Te,We]=Wt[de],[Ie,bo]=Wt[(de+1)%Wt.length],Ke=$t[de]??-.012;Ke>=ht||s.painted.quad([Te,Ke,We],[Ie,Ke,bo],[Ie,ht,bo],[Te,ht,We])}};ge(Ft,[T0.top,t0.top-.02,t0.top,It.top-.02],Ft.length-1);const we=[ft(vt+.1,ut+.12),ft(pt,ut+.12),ft(pt,N0-.09),ft(vt+.1,N0-.09)];s.painted.horizontal(Ft,ht,!0,void 0,[we]);const ze=ht-.065;ge(we,we.map(()=>ze),we.length),s.coir.horizontal(we,ze)}{const Y0=Le.rise,ht=Y0+Le.doorHeight,pt=ot-.054,ut=pt-.077,vt=s.timberDark,It=vt.seed,t0=(Wt,$t,ie)=>{const[de,Te]=o0(d,Wt,$t);return[de,ie,Te]},T0=[[Y0+.009,Y0+.124],[Y0+.67,Y0+.819],[ht-.168,ht-.079]];Nt(vt,d,-ot,ot,-.098,-.086,Y0,ht);for(const[Wt,$t]of[[T0[0][1],T0[1][0]],[T0[1][1],T0[2][0]]]){const ie=$t-Wt,de=St+hn+.1;vt.seed=-ie;for(let Te=0;Te<4;Te++){const We=ut*(Te*.5-1),Ie=We+ut*.5,bo=(yo,Ye)=>[Te%2?.106-yo:yo,de+(Te<2?Ye:ie-Ye)],Ke=(yo,Ye,j,F,Z,K)=>vt.quadUV(t0(yo,Ye,Wt),t0(yo,Ye,$t),t0(F,Z,$t),t0(F,Z,Wt),bo(j,0),bo(j,ie),bo(K,ie),bo(K,0));Ke(We,-.098,0,We+.005,-.108,.003),Ke(We+.005,-.108,.003,Ie-.005,-.108,.103),Ke(Ie-.005,-.108,.103,Ie,-.098,.106)}}vt.seed=It;for(const Wt of[-1,1]){const $t=(ie,de,Te,We)=>Nt(vt,d,Wt>0?ie:-de,Wt>0?de:-ie,Te,-.097,Y0,We);$t(ut,pt,-.13,ht-.079),$t(pt+.009,ot,-.125,ht-.046),$t(pt+.017,pt+.032,-.142,ht-.061)}Nt(vt,d,-ot,ot,-.125,-.097,ht-.046,ht),Nt(vt,d,-pt-.032,pt+.032,-.142,-.097,ht-.061,ht-.046),vt.horizontal(Me(d,-pt-.032,pt+.032,-.142,-.098),ht-.061,!1);for(const[Wt,$t]of T0){const ie=(de,Te,We,Ie)=>vt.quadUV(t0(-ut,Te,de),t0(-ut,Ie,We),t0(ut,Ie,We),t0(ut,Te,de),[de,0],[We,0],[We,2*ut],[de,2*ut]);ie(Wt,-.098,Wt,-.124),ie(Wt,-.124,Wt+.007,-.13),ie(Wt+.007,-.13,$t-.007,-.13),ie($t-.007,-.13,$t,-.124),ie($t,-.124,$t,-.098)}const B0=-pt+.041,N0=Y0+.81;Nt(s.ironB,d,B0-.017,B0+.017,-.141,-.128,N0-.126,N0+.058),Nt(s.ironB,d,B0-.009,B0+.009,-.18,-.139,N0-.009,N0+.009),Nt(s.ironB,d,B0-.012,B0+.079,-.184,-.17,N0-.009,N0+.009);const[ft,rt]=o0(d,B0+.049,-.129),Ft=new a0(-d.cx,0,-d.cz),ge=new ts().setFromUnitVectors(new a0(0,1,0),Ft),we=en([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);oo.push(we.applyQuaternion(ge).translate(ft,N0-.091,rt));for(const Wt of[-ot-Le.frame.width,ot])Nt(s.painted,d,Wt,Wt+Le.frame.width,-.15,.1,0,2.36);Nt(s.painted,d,-ot,ot,-.15,.1,ht,2.36),s.painted.horizontal(Me(d,-ot,ot,-.15,-.125),ht,!1);const ze=(Wt,$t,ie,de,Te)=>{const We=bo=>{const Ke=Wt*(bo/8-1),yo=.0275*(1+Math.cos(Math.PI*Ke/Wt)),Ye=(j,F)=>{const[Z,K]=o0(d,Ke,j);return[Z,F+yo,K]};return[Ye($t-.06,de),Ye(-$t,de),Ye(-$t,ie),Ye($t-.06,ie)]};let Ie=We(0);s.painted.quad(Ie[0],Ie[1],Ie[2],Ie[3]);for(let bo=1;bo<=16;bo++){const Ke=We(bo);for(let yo=Te?0:1;yo<4;yo++){const Ye=(yo+1)%4;s.painted.quad(Ie[yo],Ke[yo],Ke[Ye],Ie[Ye])}Ie=Ke}s.painted.quad(Ie[3],Ie[2],Ie[1],Ie[0])};ze(Le.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),ze(Le.frame.copingHalfWidth,.205,2.34,2.395,!0)}const ct=Aa.walls.find(Y0=>Y0.id==="cervantes-north-garden-wall-west"),[bt,qt]=ct.points,Gt=Ht(qt,[bt[0]-qt[0],bt[1]-qt[1]]),Vt=Math.hypot(bt[0]-qt[0],bt[1]-qt[1]);Nt(s.painted,Gt,0,Vt,-.11,.11,0,ct.height+ee),Nt(s.painted,Gt,0,Vt,-.14,.14,ct.height+ee,ct.height+ee+.065);for(const Y0 of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])r.push({p:o0(Gt,Y0,-.13),q:o0(Gt,Y0+2.12,-.13),n:[-Gt.cx,-Gt.cz],top:2.75,base:1.25});for(const Y0 of[-.535,-.175])Nt(s.ironB,Ot,-1.015,-.665,Y0-.175,Y0+.175,0,.004),Nt(o,Ot,-1.004,-.676,Y0-.164,Y0+.164,.004,.006);go.forEach((Y0,ht)=>{const pt=ee*(ht+1)/go.length,[ut,vt,It,t0]=Me(Ot,Y0,go[ht+1]??ho,.02,.78),T0=(B0,N0,ft=0)=>s.painted.quad([B0[0],ft,B0[1]],[N0[0],ft,N0[1]],[N0[0],pt,N0[1]],[B0[0],pt,B0[1]],0,ft);T0(vt,ut),T0(t0,It),T0(ut,t0,ee*ht/go.length),ht===go.length-1&&T0(It,vt),Nt(o,Ot,Y0-.016,Y0+.095,.01,.78,pt-.043,pt+.004)})}Sf(s,e,t,p,r);const x0=Ne,lt=6.05;Nt(s.stucco,x0,Ho,To,-ve-.3,-ve,0,lt),Nt(s.stucco,x0,Ho,To,ve,ve+.3,0,lt),Nt(s.painted,x0,Ho,To,-ve,ve,Qo,Qo+.25),Nt(s.stucco,x0,Ho,To,-ve-.3,ve+.3,lt-.2,lt),s.soffit.horizontal(Me(x0,Ho,To,-ve,ve),Qo,!1),b.push(rs(x0,Ho-.3,ve+.3,0,lt,ve-.1,ee+1.48,.3)),b.push(rs(x0,To-.3,ve+.3,0,lt,1.1,ee+1.73,.3));{const[H,O]=o0(x0,3.4,0);qc(s,x0,3.4,Qo),a.push({x:H,y:Qo-.39,z:O}),c.push({x:H,y:Qo-.39,z:O,hanging:!0});const Q=o0(x0,Ho-.3,-ve-.3),p0=o0(x0,Ho-.3,ve+.3),J=p0[0]-Q[0],d0=p0[1]-Q[1],w0=Math.hypot(J,d0),M0=[J/w0,d0/w0];w1(s,{p:Q,d:M0,n:[-x0.ax,-x0.az],len:w0,H:lt});const b0=o0(x0,1.68,ve-.01);p.push({x:b0[0],y:ee+1.74,z:b0[1],nx:-x0.cx,nz:-x0.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const S0 of[-1,1]){const D0=(Q0,O0,ot,mt,j0,ct,bt)=>Nt(Q0,x0,O0,ot,S0*ve-Math.max(S0*mt,S0*j0),S0*ve-Math.min(S0*mt,S0*j0),ee+ct,ee+bt);D0(s.painted,Ho,7.1,0,.045,0,.14),D0(s.timberDark,2.24,3.96,0,.084,0,2.3),D0(s.painted,2.18,4.02,0,.26,0,.095),D0(s.terra,2.23,3.97,.08,.24,.095,.11);for(const Q0 of[2.33,3.11]){D0(s.timber,Q0,Q0+.76,.084,.11,.11,2.22);for(const[O0,ot]of[[.2,.86],[.97,2.13]])D0(s.timberDark,Q0+.08,Q0+.68,.11,.132,O0,ot),D0(s.timber,Q0+.11,Q0+.65,.132,.145,O0+.035,ot-.035)}for(const Q0 of[3.02,3.16])D0(s.ironB,Q0,Q0+.034,.11,.19,.92,.98);D0(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let Q0=0;Q0<18;Q0++)D0(s.timber,5.16,5.88,.035,.056,1.04+.055*Q0,1.08+.055*Q0);D0(s.terra,5.08,5.96,0,.13,.96,1)}}{const H=$o.find(Q0=>Q0.id==="miguel-inner"),O=H.pts[H.pts.length-2],Q=H.pts[H.pts.length-1],p0=Ht(O,[Q[0]-O[0],Q[1]-O[1]]),J=Math.hypot(Q[0]-O[0],Q[1]-O[1]);b.push(rs(p0,J-.6,2.6,0,3.6,.85,ee+2,.35));for(const Q0 of[-1,1]){const O0=(j0,ct,bt,qt,Gt,Vt,Y0)=>Nt(j0,De,ct,bt,Q0>0?qt:-Gt,Q0>0?Gt:-qt,ee+Vt,ee+Y0);O0(s.painted,-.36,Io-.94,1.27,1.55,0,3.4),O0(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const j0 of[1.14,1.85]){for(const[ct,bt]of[[.12,.84],[.95,2.15]])O0(s.timber,j0,j0+.65,1.18,1.2,ct,bt);O0(s.ironB,j0+.53,j0+.58,1.13,1.19,.89,.95)}O0(s.painted,1.03,2.63,1.03,1.265,0,.08);const ot=o0(De,Io-1,Q0*.54),mt=o0(De,Io-1,Q0*1.7);r.push({p:ot,q:mt,n:[-De.ax,-De.az],top:3.28,base:2.48})}s.soffit.horizontal(Me(De,-.35,Io,-1.27,1.27),Qo,!1),Nt(s.painted,De,-.35,Io,-1.4,1.4,Qo,Qo+.24);for(const Q0 of[2.55,7.35])qc(s,De,Q0,Qo);for(const Q0 of[-1,1]){const O0=1.27*Q0,ot=Math.min(O0,O0-Q0*.05),mt=Math.max(O0,O0-Q0*.05);Nt(s.timberDark,De,6.35,7.26,ot,mt,ee,ee+2.14);for(let j0=0;j0<3;j0++)Nt(s.timber,De,6.43,7.18,ot-.02,mt+.02,ee+.16+j0*.63,ee+.71+j0*.63)}b.push(rs(De,Io-1.18,1.55,0,4,1.05,ee+1.68,.24));const d0=o0(p0,J-.6,2.6),w0=o0(p0,J-.6,-2.6),M0=w0[0]-d0[0],b0=w0[1]-d0[1],S0=Math.hypot(M0,b0),D0=[M0/S0,b0/S0];w1(s,{p:d0,d:D0,n:[D0[1],-D0[0]],len:S0,H:3.6})}const X0=(H,O)=>{const[Q,p0]=yt(Ot,H,O);return Q>-.95&&Q<4.3&&p0<0},C0=(H,O)=>Mi(i,H,O),J0=(H,O)=>zo(vo[1],H,O,.35)||zo(vo[2],H,O,.35)||zo(vo[3],H,O,.35)||zo(vo[0],H,O,.1);for(const H of $o){let O=0;for(let Q=0;Q+1<H.pts.length;Q++){const p0=H.pts[Q],J=H.pts[Q+1],d0=Math.hypot(J[0]-p0[0],J[1]-p0[1]),w0=[(J[0]-p0[0])/d0,(J[1]-p0[1])/d0];for(const M0 of[-1,1]){const b0=[-w0[1]*M0,w0[0]*M0],S0=.3;let D0=null,Q0=null;const O0=mt=>{if(D0===null)return;const j0=D0,ct=mt,bt=p0[0]+w0[0]*((j0+ct)/2)+b0[0]*(H.hw+.06),qt=p0[1]+w0[1]*((j0+ct)/2)+b0[1]*(H.hw+.06),Gt=f2(bt,qt);if(H.id==="cervantes"&&M0>0&&(Q===2||Q===1&&j0>d0-1.3)){D0=null;return}if(H.id==="cervantes"&&Q===1&&M0<0&&Math.abs(ct-12.6)<.01&&j0<11.28){const Vt=(N0,ft,rt)=>[p0[0]+w0[0]*N0+b0[0]*ft,rt,p0[1]+w0[1]*N0+b0[1]*ft],Y0=[[j0,.75,.87,Gt+.2],[11.28,.75,.87,Gt+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([N0,ft,rt,Ft])=>[Vt(N0,ft,0),Vt(N0,rt,0),Vt(N0,ft,Ft),Vt(N0,rt,Ft)]),[ht,pt,ut,vt]=Y0[0];s.painted.quad(pt,ht,ut,vt);for(let N0=1;N0<Y0.length;N0++){const[ft,rt,Ft,ge]=Y0[N0-1],[we,ze,Wt,$t]=Y0[N0];s.painted.quad(ft,we,Wt,Ft),s.painted.quad(ze,rt,ge,$t),s.painted.quad(ge,Ft,Wt,$t)}const[It,t0,T0,B0]=Y0[Y0.length-1];s.painted.quad(It,t0,B0,T0),D0=null;return}if(H.id==="cervantes"&&Q===2){const Vt=(ht,pt,ut)=>[p0[0]+w0[0]*ht+b0[0]*pt,ut,p0[1]+w0[1]*ht+b0[1]*pt],Y0=[j0,...j0<ho&&ct>ho?[ho]:[],ct];for(let ht=1;ht<Y0.length;ht++){const pt=Y0[ht-1],ut=Y0[ht],vt=.18+ee*Math.min(1,pt/ho),It=.18+ee*Math.min(1,ut/ho),t0=M0>0?.75:.87,T0=1.62-t0;s.painted.quad(Vt(pt,t0,vt),Vt(pt,T0,vt),Vt(ut,T0,It),Vt(ut,t0,It)),s.painted.quad(Vt(pt,t0,0),Vt(pt,t0,vt),Vt(ut,t0,It),Vt(ut,t0,0)),s.painted.quad(Vt(ut,T0,0),Vt(ut,T0,It),Vt(pt,T0,vt),Vt(pt,T0,0))}D0=null;return}s.painted.obox(bt,qt,w0[0],w0[1],ct-j0,.12,0,Gt+.2),D0=null},ot=mt=>{if(Q0===null)return;const j0=Q0,ct=mt;if(ct-j0>.5){const bt=H.front+.13,qt=p0[0]+w0[0]*((j0+ct)/2)+b0[0]*bt,Gt=p0[1]+w0[1]*((j0+ct)/2)+b0[1]*bt,Vt=Q===2&&M0<0&&Math.abs(j0-4.2)<.01&&ct===d0,Y0=H.id==="cervantes"&&(Vt||Lc(qt,Gt))?Jo([s.stucco.idx,s.painted.idx]):void 0,ht=1.85;s.stucco.obox(qt,Gt,w0[0],w0[1],ct-j0,.26,-.02,ht),s.painted.obox(qt,Gt,w0[0],w0[1],ct-j0+.02,.32,ht,ht+.06),s.painted.obox(qt,Gt,w0[0],w0[1],ct-j0,.2,ht+.06,ht+.12),Y0==null||Y0();const pt=[p0[0]+w0[0]*j0+b0[0]*H.front,p0[1]+w0[1]*j0+b0[1]*H.front],ut=[p0[0]+w0[0]*ct+b0[0]*H.front,p0[1]+w0[1]*ct+b0[1]*H.front];r.push({p:pt,q:ut,n:[-b0[0],-b0[1]],top:ht+.1})}Q0=null};for(let mt=0;mt<d0;mt+=S0){const j0=mt+S0/2,ct=p0[0]+w0[0]*j0+b0[0]*(H.hw+.06),bt=p0[1]+w0[1]*j0+b0[1]*(H.hw+.06);let qt=!C0(ct,bt)&&!J0(ct,bt);for(const Ft of $o)Ft!==H&&os(Ft,ct,bt).d<Ft.hw+.1&&(qt=!1);for(const Ft of vo)zo(Ft,ct,bt,.05)&&(qt=!1);ct>Jt.x0&&ct<Jt.x1&&bt>Jt.z0&&bt<Jt.z1&&(qt=!1);const Gt=H.id==="pool-link"||H.id==="elena-north"&&j0<r2+8.8,Vt=H.id==="cervantes"&&M0>0&&Math.abs(yt(d,ct,bt)[0])<.72,Y0=H===l2||H===Ca&&(O+j0>27.4||O+j0<(M0>0?18.6:10)),ht=H.id==="cervantes"&&M0<0&&X0(ct,bt);(Vt||Gt||Y0||ht)&&(qt=!1);const pt=H.id==="cervantes"&&Lc(ct,bt);qt&&!pt&&D0===null&&(D0=mt),(!qt||pt)&&O0(mt);const ut=p0[0]+w0[0]*j0+b0[0]*(H.front+.15),vt=p0[1]+w0[1]*j0+b0[1]*(H.front+.15);let It=!C0(ut,vt)&&!J0(ut,vt)&&!Qc(ut,vt,.3);for(const Ft of $o)Ft!==H&&os(Ft,ut,vt).d<Ft.front+.05&&(It=!1);Math.hypot(ut+145.08,vt-52.69)<3.3&&(It=!1),(Y0||ht||Gt||H.id==="elena-north"&&M0>0&&j0>33||H.id==="cervantes"&&M0>0&&O+j0>12.5)&&(It=!1),It&&Q0===null&&(Q0=mt),It||ot(mt);const t0=(H.hw+.15+H.front)/2,T0=p0[0]+w0[0]*j0+b0[0]*t0,B0=p0[1]+w0[1]*j0+b0[1]*t0,[N0,ft]=yt(Ot,T0,B0);!(N0>-.8&&N0<4.2&&ft<-.7&&ft>-3)&&qt&&!C0(T0,B0)&&!Qc(T0,B0,.1)&&Math.round(j0/S0)%2===0&&l.push({x:T0,z:B0,nx:b0[0],nz:b0[1],width:H.front-H.hw-.2,lane:H.id,s:O+j0})}O0(d0),ot(d0)}O+=d0}}const K0=Math.min(...Pe.outline.map(H=>H[0]));s.painted.obox((Jt.x0+K0)/2,Jt.z1+.1,1,0,K0-Jt.x0,.2,0,.5),zf(s),sh(s),ch(t,e);const F0=(H,O,Q=!0,p0="")=>{if(!H.vertexCount)return;const J=new Yt(H.build(),O);J.castShadow=Q,J.receiveShadow=!0,J.name=p0,t.add(J)};F0($,At({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),F0(v0,At({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:Xo},surface:`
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
  vec2 centre = axis*(${no.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),F0(n,g2(),!0,"eva-whitewash"),F0(s.stucco,e.stucco,!0,"stucco"),F0(s.painted,e.painted,!0,"painted"),F0(s.glass,e.glass,!1,"glass"),F0(s.timber,e.timber,!0,"timber"),F0(s.timberDark,e.timberDark,!0,"timberDark"),F0(s.ironG,e.ironGreen,!0,"ironG"),F0(s.ironB,e.ironBlack,!0,"ironB"),F0(s.terra,e.terracotta,!0,"terra"),F0(s.eaveClay,e.pot,!0,"eave-course"),F0(s.roof,e.roof,!0,"roof"),F0(s.soffit,e.painted,!1,"soffit"),F0(s.lantern,e.lanternPane,!1,"lantern"),F0(s.pane,e.lanternPane,!1,"lantern-panes");{const H=new ba(.032,12,8);for(const O of a){const Q=new Yt(H,e.bulb);Q.position.set(O.x,O.y,O.z),Q.scale.set(1,1.35,1),t.add(Q)}}if(oo.length){const H=new Yt(ks(oo),e.ironBlack);H.castShadow=!0,H.receiveShadow=!0,H.name="lantern-iron",t.add(H)}if($s.length){const H=new Yt(ks($s),e.terracotta);H.castShadow=!0,H.receiveShadow=!0,H.name="tile-mouths",t.add(H)}F0(o,e.junctionStone,!0,"elena-inserts"),F0(X,Wf(),!1,"elena-lion-border"),F0(s.ceramic,e.ceramicBlue,!1,"ceramic"),F0(s.awning,e.awning,!0,"awnings"),F0(s.shutterG,e.timberGreen,!0,"shutters-green"),F0(s.coir,e.coir,!1,"doormats"),F0(s.hose,e.hose,!0,"hose"),F0(s.rubber,e.rubber,!1,"rubber");for(const[H,O]of b.entries()){const Q=new Yt(O,H<2?e.painted:e.stucco);Q.castShadow=!0,Q.receiveShadow=!0,t.add(Q)}return{group:t,masses:i,lanterns:c,climbers:r,beds:l,signs:p,bulbs:a}}function Of(){return{stucco:Kr(),stuccoWarm:Kr(new Mt(1,.97,.92),"stuccoWarm"),painted:P3(),glass:D3(),timber:la(new Mt(.3,.15,.07),"timber"),timberDark:la(new Mt(.16,.085,.045),"timberDark"),timberBench:la(new Mt(.11,.07,.045),"timberBench"),ironGreen:Xc(new Mt(.035,.085,.055),"ironGreen"),ironBlack:Xc(new Mt(.018,.018,.02),"ironBlack"),terracotta:I3(),rubber:T3(),roof:E3(),leaves:xc("leaves",.72),bracts:xc("bracts",.6),fronds:xc("fronds",.5),bark:ja(),palmBark:ja(new Mt(.24,.19,.13),"palmbark"),pot:R3(),ceramicBlue:Ba(null,new Mt(.55,.62,.78),"ceramicBlue"),ceramicWhite:Ba(null,new Mt(.8,.8,.76),"ceramicWhite"),coping:G3(),steel:C3(),poolTile:j3(),awning:q3(),lantern:Jr(7),lanternPane:B3(),bulb:Jr(55),foliageCore:_3(),brass:W3(),lawnLime:At({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:At({key:"elena-aggregate",surface:p2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${Ot.ox},${Ot.oz});
  vec2 axis = vec2(${Ot.ax},${Ot.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${go[0]} : (course < 2.5 ? ${go[1]} : ${go[2]});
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
}`}),lawn:At({key:"elena-turf",uniforms:{uPoolPlan:{value:c2()}},surface:`
${a2}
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
}`}),cushion:Ws(new Mt(.72,.68,.6),"cushion"),lounger:Ws(new Mt(.75,.74,.72),"loungerframe"),lifeRing:Ws(new Mt(.75,.12,.06),"lifering"),lifeRingWhite:Ws(new Mt(.8,.8,.78),"liferingw"),soil:Ws(new Mt(.12,.08,.05),"soil"),timberGreen:la(new Mt(.035,.11,.06),"timberGreen"),coir:F3(),hose:Ws(new Mt(.03,.22,.06),"hose"),soilMound:N3()}}function Yf(e,o,t){const{water:n,id:s}=o,a=new Ct,c=new Ct,r=new Ct;r.horizontal(n,v3);const l=n.map(([p,v],f)=>{const[i,u]=n[(f+n.length-1)%n.length],[h,w]=n[(f+1)%n.length],x=Math.hypot(w-u,h-i);return(g,m)=>[p+(w-u)*g/x,m,v-(h-i)*g/x]});let d=0;for(let p=0;p<n.length;p++){const v=(p+1)%n.length,f=l[p],i=l[v],u=d+Math.hypot(n[p][0]-n[v][0],n[p][1]-n[v][1]);c.quadUV(f(0,-.4),i(0,-.4),i(0,0),f(0,0),[d,-.4],[u,-.4],[u,0],[d,0]);const h=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let w=1;w<h.length;w++){const x=h[w-1],g=h[w];a.quadUV(f(...x),i(...x),i(...g),f(...g),[d,0],[u,0],[u,.03],[d,.03])}d=u}for(const[p,v,f]of[[c,t.poolTile,"mosaic"],[a,t.coping,"coping"],[r,L3(o),"water"]]){const i=new Yt(p.build(),v);i.name=s+"-"+f,i.receiveShadow=!0,i.castShadow=f==="coping",e.add(i)}}function Xf(e,o){const t=new mo;t.name="pool-gardens";const n=[];for(const f of o)Yf(t,f,e);const s=[],a=(f,i=.022)=>{const u=new Z1(f.map(h=>new a0(...h)));s.push(new N1(u,f.length*7,i,10,!1))},c=(f,i)=>{s.push(new Po(.055,.07,.028,16).translate(f,.014,i))};function r(f,i,u){const[h,w]=u,x=i[0]-f[0],g=i[1]-f[1],m=Math.hypot(x,g);for(const M of[-1,1]){const[y,S]=M<0?f:i,b=h+x*M/2,z=w+g*M/2;c(y,S),a([[y,0,S],[y,.59,S],[(y+b)/2,.79,(S+z)/2],[b,.56,z],[b,-.96,z]]),n.push({x:y,z:S,r:.09})}for(const M of[-.12,-.44,-.76])s.push(new ln(m,.028,.1).rotateY(-Math.atan2(g,x)).translate(h,M,w))}for(const f of o)for(const i of f.ladders??[])r(...i);for(const{steps:f}of o){if(!f)continue;const{start:[i,u],forward:[h,w]}=f;for(const x of[-.35,.35]){const g=(M,y)=>[i+M*h-x*w,y,u+M*w+x*h],m=g(-.35,0);c(m[0],m[2]),a([m,g(-.35,.68),g(-.21,.86),g(.12,.8),g(.95,.39),g(1.11,.21),g(1.11,-.74)]),n.push({x:m[0],z:m[2],r:.08})}}for(const[f,i]of o.flatMap(u=>u.showers??[]))c(f,i),a([[f,0,i],[f,1.8,i],[f-.03,1.99,i],[f-.19,2.13,i],[f-.33,2.13,i],[f-.36,2.09,i]],.024),s.push(new Po(.031,.068,.046,20).translate(f-.36,2.07,i)),s.push(new Po(.027,.03,.07,16).rotateZ(Math.PI/2).translate(f-.041,1.04,i)),n.push({x:f,z:i,r:.07});const l=[],d=[];for(const[f,i]of o.flatMap(u=>u.covers??[]))l.push(new Po(.14,.14,.008,48).translate(f,.004,i)),d.push(new Po(.012,.012,.003,12).translate(f+.08,.009,i));for(const[f,i]of o.flatMap(u=>u.drains??[])){const u=new Ct;u.box(f-.19,0,i-.19,f+.19,.006,i+.19),l.push(u.build()),d.push(new Po(.15,.15,.006,48).translate(f,.009,i));for(const h of[.054,.079,.104,.129])s.push(new xs(h,.004,6,48).rotateX(Math.PI/2).translate(f,.013,i));for(let h=0;h<4;h++)s.push(new ln(.27,.005,.008).rotateY(h*Math.PI/4).translate(f,.014,i));s.push(new Po(.042,.042,.01,24).translate(f,.015,i))}for(const[f,i]of[[l,e.coping],[d,e.ironBlack]]){if(!f.length)continue;const u=new Yt(ks(f),i);u.receiveShadow=!0,t.add(u)}const p=[],v=[];for(const{centre:f,rings:i}of o)for(const[u,h]of i??[]){const w=Math.atan2(f[0]-u,f[1]-h);c(u,h),s.push(new Po(.025,.031,1.23,12).translate(u,.615,h));const x=g=>g.translate(0,0,.104).rotateY(w).translate(u,.92,h);s.push(new ln(.042,.04,.21).rotateY(w).translate(u+.08*Math.sin(w),1.135,h+.08*Math.cos(w))),p.push(x(new xs(.287,.064,14,56)));for(let g=0;g<4;g++)v.push(x(new xs(.287,.066,14,6,.32).rotateZ(g*Math.PI/2-.16))),v.push(x(new xs(.351,.006,6,16,Math.PI/2).rotateZ(g*Math.PI/2)));n.push({x:u,z:h,r:.13})}for(const[f,i]of[[s,e.steel],[p,e.lifeRing],[v,e.lifeRingWhite]]){if(!f.length)continue;const u=new Yt(ks(f),i);u.castShadow=u.receiveShadow=!0,t.add(u)}return{group:t,obstacles:n}}function Zf(e){const{group:o,obstacles:t}=Xf(e,[tc,ec]),n=new Ct,s=new Ct;n.box(-.55,0,-.45,.55,.51,.45),n.box(-.575,.51,-.475,.575,.57,.475);for(const a of[-1,1]){const c=a*.265;s.box(c-.235,.048,.45,c+.235,.477,.454);for(let r=0;r<10;r++)n.box(c-.228,.062+.04*r,.454,c+.228,.09+.04*r,.472);s.box(c-.02,.38,.471,c+.02,.42,.485)}for(const[a,c]of[[n,e.painted],[s,e.ironBlack]]){const r=new Yt(a.build(),c);r.position.set(-171.28,0,19.6),r.rotation.y=40.1*Math.PI/180,r.castShadow=r.receiveShadow=!0,o.add(r)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function Kf(e,o,t=!1){const s=Math.max(96,Math.round(512/o*.22)),a=document.createElement("canvas");a.width=512,a.height=s;const c=a.getContext("2d");c.fillStyle="#e9e6dc",c.fillRect(0,0,512,s);const r=Math.max(1,Math.round(o/.15));c.strokeStyle="rgba(120,120,110,0.55)",c.lineWidth=2;for(let d=1;d<r;d++)c.beginPath(),c.moveTo(d/r*512,0),c.lineTo(d/r*512,s),c.stroke();if(c.strokeStyle="#1d3f8f",c.lineWidth=s*.06,c.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),c.fillStyle="#1d3f8f",c.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",c.textAlign="center",c.textBaseline="middle",c.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){c.clearRect(0,0,512,s);let d=0;for(const p of e.split(" ")){const v=p.length*34;c.fillStyle="#14181e",c.fillRect(d,15,v,66),c.fillStyle="#faf9ed",c.font="bold 44px Georgia, serif",c.fillText(p,d+v/2,50,v-6),d+=v+12}}if(t||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const d=512/e.length;c.clearRect(0,0,512,s),c.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((p,v)=>{p!==" "&&(c.fillStyle="#181923",c.fillRect(v*d+1,0,d-2,s),c.fillStyle="#fffced",c.fillText(p,(v+.5)*d,s*.54,d-5))})}const l=new X1(a);return l.colorSpace=ir,l.anisotropy=4,l}function x1(e,o=18){return new Li(e.map(([t,n])=>new Ce(t,n)),o)}function Jf(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Ct,t=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),s=o.vertex([0,.009,0],[0,1,0],0,0);let a=[];for(const[l,d,p]of e){const v=p*Math.PI/180,f=Array.from({length:t},(i,u)=>{const h=2*Math.PI*u/t,w=Math.cos(h),x=Math.sin(h),g=w*l/1e3,m=x*l/1e3;return o.vertex([g,d/1e3,m],[w*Math.sin(v),Math.cos(v),x*Math.sin(v)],g,m)});for(let i=0;i<t;i++){const u=(i+1)%t;a.length?(o.tri(a[i],f[i],f[u]),o.tri(a[i],f[u],a[u])):o.tri(n,f[i],f[u])}a=f}for(let l=0;l<t;l++)o.tri(s,a[(l+1)%t],a[l]);const c=At({key:"elena-lawn-cover",surface:`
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
}`}),r=new Yt(o.build(),c);return r.name="elena-lawn-cover",r.position.set(-154.68,.098,61.42),r.receiveShadow=!0,r}function Qf(e,o){const t=new mo;t.name="props";const n=[],s=[];for(const m of o.signs){const M=m.h??(m.text.length<=3?.18:.22),y=new Ci(m.w,M),S=Ba(Kf(m.text,m.w,m.darkTiles),new Mt(.8,.8,.76),"sign-"+m.text.replace(/\s/g,"")),b=new Yt(y,S);b.position.set(m.x+m.nx*.012,m.y,m.z+m.nz*.012),b.lookAt(m.x+m.nx,m.y,m.z+m.nz),t.add(b)}const a=x1([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),c=x1([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),r=x1([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),l=x1([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),d=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],p=x1(d,32),v=p.getIndex().array,f=(d.length-1)*6,i=[],u=[];for(let m=0;m<v.length;m+=f){const M=m+f;i.push(...v.subarray(m,M-6)),u.push(...v.subarray(M-6,M))}p.setIndex(i.concat(u)),p.clearGroups(),p.addGroup(0,i.length,0),p.addGroup(i.length,u.length,1);const h=At({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${St.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${kt.ox},${kt.oz}), vec2(${kt.cx},${kt.cz})));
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
    }`}),w=(m,M,y,S,b="none",z=!1,P=0)=>{const T=P?new Yt(p,[h,e.soil]):new Yt(z?r:S?a:c,z?e.ceramicBlue:e.pot);P&&!S&&T.scale.set(.66,.64,.66),T.position.set(m,M+(P?.012*(S?1:.7):.03),y);const R=new Yt(l,P?h:e.pot);R.position.set(m,M,y),R.scale.setScalar(S?1:.7),R.receiveShadow=!0,t.add(R),T.rotation.y=m*3.1,T.castShadow=!0,T.receiveShadow=!0,t.add(T);const D=S?.5:z?.55:.31;n.push({x:m,y:M+D+(P&&S?.47-P*.055:S?.45:.26),z:y,r:P&&S?.46:S?.48:.28,n:S?520:180,flower:b,hall:!!P}),s.push({x:m,z:y,r:S?.38:.25})};for(const m of[-1,1]){const[M,y]=o0(kt,8.25,m);w(M,St,y,!0,"none",!1,m)}const x=new Ct,g=new Ct;for(const[m,M]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[y,S]=o0(kt,m,M),b=(z,P,T,R,D,A,I)=>{const[E,G]=o0(kt,m+P,M+T);z.obox(E,G,kt.ax,kt.az,R,D,St+A,St+I)};b(x,0,0,.677,.395,0,.255),b(g,0,0,.636,.357,.255,.292);for(const z of[-1,1])b(x,z*.33,0,.04,.42,.255,.314),b(x,0,z*.19,.62,.04,.255,.314);s.push({x:y,z:S,r:.25}),n.push({x:y,y:St+.57,z:S,r:.28,n:180,flower:"none",hall:!0});for(let z=0;z<3;z++){const[P,T]=o0(kt,m+.24*z,M);n.push({x:P,y:St+.81+z*.23+(M>0?.12:0),z:T,r:.34+.03*z,n:235,hall:!0})}}for(const m of[new Yt(x.build(),e.painted),new Yt(g.build(),e.soil)])m.castShadow=m.receiveShadow=!0,m.name="elena-hedge-bed",t.add(m);for(const[m,M,y]of[[1.78,-ve+.35,!0],[1.68,ve-.35,!0],[5.6,-ve+.3,!1]]){const[S,b]=o0(Ne,m,M);w(S,ee,b,y,"none",!y)}for(const m of[-1,1]){const[M,y]=o0(De,Io-1.72,m*.86);w(M,ee,y,!1,"red")}for(const[m,M]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])w(m,0,M,!1,"red");{const m=new Ct,[M,y]=o0(Ne,5.75,ve-.28),S=Ne.ax,b=Ne.az;for(let P=-2;P<=2;P++)m.obox(M+Ne.cx*P*.082,y+Ne.cz*P*.082,S,b,1.5,.074,.42,.46);for(const P of[.55,.67,.79])m.obox(M+Ne.cx*.17,y+Ne.cz*.17,S,b,1.5,.045,P,P+.105);for(const P of[-.65,.65])m.obox(M+S*P,y+b*P,S,b,.06,.4,0,.42),m.obox(M+S*P+Ne.cx*.17,y+b*P+Ne.cz*.17,S,b,.05,.05,.42,.9);const z=new Yt(m.build().translate(0,ee,0),e.timberBench);z.castShadow=!0,z.receiveShadow=!0,t.add(z),s.push({x:M+S*.5,z:y+b*.5,r:.35},{x:M-S*.5,z:y-b*.5,r:.35})}return t.add(Jf()),{group:t,balls:n,obstacles:s}}const td=`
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
}`,ed=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function od(e){const o=new mo;o.name="motes";const t=[];for(const s of e){const a=new Float32Array(s.n*3),c=new Float32Array(s.n*4);for(let u=0;u<s.n;u++)c[u*4]=Math.random(),c[u*4+1]=Math.random(),c[u*4+2]=Math.random(),c[u*4+3]=Math.random();const r=new Fo;r.setAttribute("position",new kr(a,3)),r.setAttribute("aSeed",new kr(c,4));const l=s.a1-s.a0,d=s.c1-s.c0,p=new cr({vertexShader:td,fragmentShader:ed,uniforms:{uTime:Ut.uTime,uSunColor:Ut.uSunColor,tShadow:{value:null},uShadowMat:{value:new Ze},uBoxMin:{value:new a0(0,s.y0,0)},uBoxSize:{value:new a0(l,s.y1-s.y0,d)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:xl,depthWrite:!1,transparent:!0}),v=new bl(r,p);v.frustumCulled=!1;const[f,i]=o0(s.f,s.a0,s.c0);v.matrixAutoUpdate=!1,v.matrix.makeBasis(new a0(s.f.ax,0,s.f.az),new a0(0,1,0),new a0(s.f.cx,0,s.f.cz)),v.matrix.setPosition(f,0,i),v.renderOrder=20,o.add(v),t.push(p)}return{group:o,bind:(s,a)=>{const c=s.shadow.map;for(const r of t)r.uniforms.tShadow.value=c?c.texture:null,r.uniforms.uShadowMat.value.copy(s.shadow.matrix),r.uniforms.uPx.value=a,r.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,r.visible=!!c}}}async function nd(e,o,t){const n=new mo;n.name="world";const s=Of(),a=()=>new Promise(q=>setTimeout(q,0));o(.05,"Laying the terracotta");const c=A3($3(Y3)),r=new Yt(Hh(b2),c);r.receiveShadow=!0,r.name="ground",n.add(r);{const q=new Fo,_=[[1,Co,-Lt,.12],[no.level.rampLength,Co,.12,Lt],[Co,qe.a1,-qe.hw,qe.hw],[Xe.a0,Xe.a1+.3,-1.7,Xe.hw]],L=[],W=[];for(const[N,V,$,X]of _){const s0=L.length/3;for(const[e0,f0]of[[N,$],[V,$],[V,X],[N,X]]){const[y0,R0]=o0(kt,e0,f0);L.push(y0,St,R0)}W.push(s0,s0+2,s0+1,s0,s0+3,s0+2)}if(q.setAttribute("position",new ye(L,3)),q.setAttribute("normal",new ye(L.map((N,V)=>V%3===1?1:0),3)),q.setAttribute("uv",new ye(new Array(L.length/3*2).fill(0),2)),q.setIndex(W),q.computeVertexNormals(),q.getAttribute("normal").getY(0)<0){for(let N=0;N<W.length;N+=3)[W[N+1],W[N+2]]=[W[N+2],W[N+1]];q.setIndex(W),q.computeVertexNormals()}const U=new Yt(q,c);U.receiveShadow=!0,n.add(U)}await a();const l=new Ct,d=(q,_,L,W,B,U,N=U)=>{const V=($,X,s0)=>{const[e0,f0]=o0(q,$,X);return[e0,s0,f0]};l.quad(V(_,W,U),V(_,B,U),V(L,B,N),V(L,W,N))},p=-1.075;d(Ot,0,ho,p,.02,0,ee);const[v,f]=o0(Ot,0,p),[i,u]=o0(Ot,ho,p),h=[-Ot.cx,0,-Ot.cz];l.tri(l.vertex([v,0,f],h,0,0),l.vertex([i,ee,u],h,ho,ee),l.vertex([i,0,u],h,ho,0)),go.forEach((q,_)=>d(Ot,q,go[_+1]??ho,.02,.78,ee*(_+1)/go.length)),n.add(xf(s,c)),n.add($h(s)),n.add(Uh(s,c)),n.add(Xh(s,t.foliageDensity)),n.add(rf(s)),d(Ot,ho,Bi,-1.12,1.12,ee);const w=(q,_=!1)=>{const L=N=>yt(Ot,...o0(Ne,N,q))[1],W=_?To:(-1.12-L(0))/(L(1)-L(0)),[B,U]=o0(Ne,W,q);return[B,ee+(_?.001:0),U]};l.quad(w(-ve),w(ve),w(ve,!0),w(-ve,!0)),d(Bo,0,ae.end,-.64,ae.across[0],0,.5),ae.risers.forEach((q,_)=>d(Bo,q+fs,ae.risers[_+1]??ae.end,ae.across[0],ae.across[1],.5*(_+1)/ae.risers.length)),n.add(bf(s));const x=$o.find(q=>q.id==="miguel-inner");for(let q=1;q<x.pts.length;q++){const[_,L]=x.pts[q-1],[W,B]=x.pts[q],U=Ht([_,L],[W-_,B-L]);d(U,-.07,Math.hypot(W-_,B-L)+.07,-1.15,1.15,ee+5e-4*q)}const g=(q,_)=>{const[L,W]=o0(De,-.35,q);if(_)return[L,ee+.002,W];const U=(-1.5-yt(Oe,L,W)[1])/(De.ax*Oe.cx+De.az*Oe.cz);return[L+De.ax*U,ee,W+De.az*U]};l.quad(g(-1.27,!0),g(1.27,!0),g(1.27,!1),g(-1.27,!1)),i2.draw(l);const m=new Yt(l.build(),c);m.receiveShadow=!0,m.name="cervantes-upper-lane",n.add(m),o(.2,"Raising the walls");const M=$f(s);M.signs.push(...r5),n.add(M.group),n.add(mf(s)),n.add(U3(s,t.foliageDensity,!1)),await a(),o(.45,"Filling the pools");const y=Zf(s);n.add(y.group);const S=Qf(s,M);n.add(S.group),await a();const b=[...y.obstacles,...S.obstacles],z=(q,_)=>{if(th(q,_))return!1;const L=c3(q,_);if(L!==void 0)return L;const[W,B]=yt(kt,q,_);if(W>=qe.a1-.34&&W<=Xe.a1&&Math.abs(B)<Xe.hw)return!1;const U=W>Co-.55?1.15:Lt;let N=W>=-1.38&&W<qe.a1-.34&&Math.abs(B)<U-.22;if($c(W,B,.22)&&(N=!0),W>=0&&W<qe.a1&&Math.abs(B)<Lt&&!N)return!1;for(const v0 of $o){const Z0=os(v0,q,_);Z0.d<=v0.hw-.05&&Z0.s>=v0.walk[0]&&Z0.s<=v0.walk[1]&&(N=!0)}if(!N)for(const v0 of vo)zo(v0,q,_,-.22)&&(N=!0);!N&&q>Jt.x0+.25&&q<Jt.x1&&_>Jt.z0+.25&&_<Jt.z1-.25&&(N=!0),!N&&q>-137.65&&q<-119.7&&_>85.8&&_<99.3&&(N=Hc(q,_)||q>-137.58+Math.max(0,_-89.43)*.45&&q<-121&&_>86.3&&_<98),tf(q,_)&&(N=!0);const[V,$]=yt(ta,q,_);V>=-.56&&V<ls-.22&&Math.abs($)<.31&&(N=!0);const[X,s0]=yt(Bo,q,_);if(X>=0&&X<ae.end&&(s0<-.6||s0>ae.across[1])&&Math.abs(s0)<1.4||X>2.4&&X<3.7&&Math.abs(s0)>.61&&Math.abs(s0)<1.4||(N=Jl(q,_)||Z5(q,_)||Cr(q,_)||(n5(q,_)??N),Ll(q,_)||!N&&!_l(q,_))||_>89&&_<101&&q<-134&&q>-140&&(Se(q,_,Jc)||Oo(q,_,Jc)<.22))return!1;const[e0,f0]=yt(De,q,_);if(e0>Io-1.39&&e0<Io-.78&&Math.abs(f0)>.8&&Math.abs(f0)<1.8||e0>-.78&&e0<.1&&Math.abs(f0)>.63&&Math.abs(f0)<1.9)return!1;const[y0,R0]=yt(Fe,q,_);if(y0>-1&&y0<.4&&Math.abs(R0)>.51&&Math.abs(R0)<3.9)return!1;const[L0,st]=yt(Ne,q,_);if(Math.abs(L0-To+.15)<.36&&Math.abs(st)>.9&&Math.abs(st)<ve+.3||L0>Ho-.48&&L0<Ho+.15&&Math.abs(st)>1.14&&Math.abs(st)<1.94||u3(q,_,.38)||d3(q,_,.38))return!1;for(const v0 of b)if(Math.hypot(q-v0.x,_-v0.z)<v0.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const P=Df(s,M,t.foliageDensity,(q,_,L)=>Qc(q,_,L),S.balls);n.add(P.group);const T=X3(P.group,s,t.foliageDensity);for(const q of P.obstacles)b.push(q);await a();const R=[];for(const q of M.lanterns.filter(_=>_.hanging)){const _=new yl(16761993,1.3,6.5,2);_.position.set(q.x,q.y-.9,q.z),_.castShadow=!1,n.add(_),R.push(_)}const D=[];{const[q,_]=o0(kt,Co/2,0);D.push([q,_,kt.ax,kt.az,Co/2,Lt,Gn,2.4]);const[L,W]=o0(Ne,(To+Ho)/2,0),[B,U]=o0(De,Io/2,0);D.push([B,U,De.ax,De.az,Io/2,1.27,Qo,1.5]),D.push([L,W,Ne.ax,Ne.az,(To-Ho)/2,ve,Qo,2.2])}i1("covered passages",D.length,Ut.uCoverA.value.length),D.forEach((q,_)=>{Ut.uCoverA.value[_].set(q[0],q[1],q[2],q[3]),Ut.uCoverB.value[_].set(q[4],q[5],q[6],q[7])});const A=D.map(q=>({cx:q[0],cz:q[1],ax:q[2],az:q[3],halfLen:q[4]+1.2,halfWidth:q[5]+.2,height:q[6]+.2,density:.2}));{const q=qe.a0,_=Xe.a1,[L,W]=o0(kt,(q+_)/2,0);A.push({cx:L,cz:W,ax:kt.ax,az:kt.az,halfLen:(_-q)/2,halfWidth:qe.hw+.2,height:3.6,density:.18})}i1("shaft air boxes",A.length,Ge.air);const I=(q,_)=>{for(const L of D){const W=q-L[0],B=_-L[1],U=W*L[2]+B*L[3],N=-W*L[3]+B*L[2];if(Math.abs(U)<L[4]&&Math.abs(N)<L[5]+.1)return Math.min(1,(L[4]-Math.abs(U))/2)}return 0},E=(q,_)=>{for(const B of w2.mats){const U=q-B.x,N=_-B.z,V=Math.cos(B.angle),$=Math.sin(B.angle);if(Math.abs(V*U+$*N)<B.along&&Math.abs(-$*U+V*N)<B.across)return"pebble"}const[L,W]=yt(kt,q,_);if($c(L,W)&&Math.abs(W)>Lt)return"tile";if(L>0&&L<1.65&&W>.12&&W<Lt)return"rubber";for(const B of vo)if(zo(B,q,_)&&B.kind===2)return"glaze";if(Cr(q,_)&&$i(q,_)[0]>=.15)return"tile";if(Hc(q,_)||_>85&&q>-139)return"deck";for(const B of $o)if(os(B,q,_).d<B.hw&&B.kind===2)return"glaze";return"tile"},G=od([{f:kt,a0:.2,a1:Co,c0:-Lt+.05,c1:Lt-.05,y0:St+.1,y1:Gn-.1,n:1400},{f:kt,a0:Co,a1:Xe.a1,c0:-1.7,c1:Xe.hw,y0:St+.1,y1:3.3,n:1600}]);n.add(G.group),e.add(n),o(1,"Ready");const C=[...P.emitters,{x:Yc[0],z:Yc[1],kind:"pool"},{x:Oc[0],z:Oc[1],kind:"pool"}];return{group:n,sections:T,mats:s,arch:M,walkable:z,groundY:f2,surfaceAt:E,coverAt:I,airs:A,lights:R,emitters:C,motes:G}}const sd=2.1,ki=3.8,ad=.75;class cd{constructor(o){at(this,"x",0);at(this,"z",0);at(this,"yaw",0);at(this,"pitch",0);at(this,"eye",1.62);at(this,"y",0);at(this,"vx",0);at(this,"vz",0);at(this,"phase",0);at(this,"crouchT",0);at(this,"yawVel",0);at(this,"dip",0);at(this,"lastGround",0);at(this,"onStep",null);at(this,"speed",0);this.env=o}teleport(o,t,n,s,a){this.x=o,this.z=t,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,t,n){var S;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const s=t.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const a=t.crouch?ad:t.run?ki:sd,c=Math.sin(this.yaw),r=-Math.cos(this.yaw),l=Math.cos(this.yaw),d=Math.sin(this.yaw);let p=c*t.move.y+l*t.move.x,v=r*t.move.y+d*t.move.x;const f=Math.hypot(p,v);f>1&&(p/=f,v/=f);const i=p*a,u=v*a,h=f>.01?7:9;this.vx+=(i-this.vx)*Math.min(1,o*h),this.vz+=(u-this.vz)*Math.min(1,o*h);const w=this.x,x=this.z,g=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let b=0;b<g;b++){const z=this.vx*o/g,P=this.vz*o/g,T=this.x+z,R=this.z+P;this.env.walkable(T,R)?(this.x=T,this.z=R):this.env.walkable(T,this.z)?(this.x=T,this.vz*=.5):this.env.walkable(this.x,R)?(this.z=R,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const m=Math.hypot(this.x-w,this.z-x);this.speed=o>0?m/o:0;const M=this.env.groundY(this.x,this.z);Math.abs(M-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=M,this.y+=(M-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const y=this.phase;this.phase+=m*(t.run?2.15:2.6),Math.floor(y/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((S=this.onStep)==null||S.call(this,this.speed))}apply(o,t,n){const s=this.eye-(this.eye-1.05)*this.crouchT,a=t,c=Math.min(1,this.speed/ki),r=Math.abs(Math.sin(this.phase))*(.022+.03*c)*a*Math.min(1,this.speed/.6),l=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),d=Math.sin(n*1.6)*.004*a,p=Math.cos(this.yaw),v=Math.sin(this.yaw);o.position.set(this.x+p*l,this.y+s+r+d-this.dip*a,this.z+v*l),o.rotation.order="YXZ";const f=te.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*c;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*a,-this.yaw,f)}}function Pi(e,o,t=!1){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){const c=s.getChannelData(a);let r=0,l=0,d=0;for(let p=0;p<n;p++){const v=Math.random()*2-1;t?(r=.99765*r+v*.099,l=.963*l+v*.2965,d=.57*d+v*1.0526,c[p]=(r+l+d+v*.1848)*.18):c[p]=v}}return s}function Ai(e,o,t){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){const c=s.getChannelData(a);for(let r=0;r<n;r++){const l=r/e.sampleRate;c[r]=(Math.random()*2-1)*Math.pow(1-l/o,3)*.5}for(const r of t){const l=Math.floor((r+a*.0031)*e.sampleRate);l<n&&(c[l]+=.6*(1-r/o))}}return s}class rd{constructor(o){at(this,"ctx",null);at(this,"master");at(this,"dry");at(this,"wetIn");at(this,"wetOut");at(this,"passageSend");at(this,"courtSend");at(this,"noise");at(this,"pink");at(this,"cicadas",[]);at(this,"pools");at(this,"poolGain");at(this,"poolPanner");at(this,"outside");at(this,"nextSong",0);at(this,"nextVoice",0);at(this,"birds");at(this,"whistle");at(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=Pi(t,3),this.pink=Pi(t,6,!0);const n=t.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=t.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(n).connect(s).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=t.createConvolver();a.buffer=Ai(t,.75,[.009,.018,.027,.041,.055]);const c=t.createConvolver();c.buffer=Ai(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(c).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=t,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,t,n,s=3,a=1.2){const c=this.ctx.createPanner();return c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=s,c.rolloffFactor=a,c.positionX.value=o,c.positionY.value=t,c.positionZ.value=n,c}beds(){const o=this.ctx;{const t=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const s=o.createGain();s.gain.value=.016;const a=o.createOscillator();a.frequency.value=.07;const c=o.createGain();c.gain.value=.009,a.connect(c).connect(s.gain),a.start(),t.connect(n).connect(s).connect(this.outside)}for(const[t,n,s]of[[-214,8.3,.67],[-75,11.8,.84]]){const a=o.createBiquadFilter();a.type="lowpass",a.frequency.value=750,a.Q.value=-3;const c=o.createGain();c.gain.value=.037;const r=o.createOscillator();r.frequency.value=1/n;const l=o.createGain();l.gain.value=.022,r.connect(l).connect(c.gain);const d=o.createGain();d.gain.value=420,r.connect(d).connect(a.frequency),r.start(),this.loop(this.pink,s).connect(a).connect(c).connect(this.panner(t,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const t=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const s=o.createOscillator();s.frequency.value=.6;const a=o.createGain();a.gain.value=300,s.connect(a).connect(n.frequency),s.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),t.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const t=this.ctx,n=[];for(const s of o)n.every(a=>Math.hypot(a.x-s.x,a.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const a=this.loop(this.noise,1),c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=4200+Math.random()*2500,c.Q.value=6;const r=t.createGain();r.gain.value=0;const l=t.createOscillator();l.type="square",l.frequency.value=55+Math.random()*60;const d=t.createGain();d.gain.value=.5,l.connect(d).connect(r.gain),l.start();const p=t.createGain();p.gain.value=0;const v=this.panner(s.x,3.5,s.z,2.5,1.4);a.connect(c).connect(r).connect(p).connect(v),v.connect(this.dry),v.connect(this.wetIn),this.cicadas.push({g:p,p:v,x:s.x,z:s.z})}}add(o){const t=o.filter(n=>n.kind==="cicada");this.birds.push(...t),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(t)}song(o,t){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const a=this.birds.filter(v=>{const f=Math.hypot(o-v.x,t-v.z);return f>5&&f<17}),c=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!c){this.nextSong=1/0;return}const r=this.panner(c.x,4.4,c.z,8,.65);r.connect(this.outside);const l=.91+Math.random()*.18;let d=n.currentTime+.04;const p=(v,f,i,u,h)=>{const w=n.createOscillator();w.setPeriodicWave(this.whistle);const x=v*(.9+Math.random()*.2);w.frequency.setValueAtTime(f*l,d),w.frequency.exponentialRampToValueAtTime(i*l,d+x*.32),w.frequency.exponentialRampToValueAtTime(u*l,d+x*.86),w.frequency.exponentialRampToValueAtTime(u*l*.92,d+x);const g=n.createGain();g.gain.setValueAtTime(0,d);const m=h*(2+Math.random()*.5);g.gain.linearRampToValueAtTime(m,d+.012),g.gain.exponentialRampToValueAtTime(m*.65,d+x*.62),g.gain.linearRampToValueAtTime(0,d+x),w.connect(g).connect(r),w.start(d),w.stop(d+x),d+=x+.008+Math.random()*.014};if(!s)p(.19,1740,2310,2100,.021),p(.1,2040,1790,1590,.016),d+=.08+Math.random()*.12,p(.13,1470,1690,2590,.019),Math.random()<.7&&p(.15,2610,2490,1780,.014);else{p(.095,2980,3550,2460,.012),d+=.1;const v=3+Math.floor(Math.random()*4);for(let f=0;f<v;f++){const i=3420-f*95;p(.062,i,i*1.15,i*.75,.012-f*.001)}}this.nextSong=d+2.2+Math.random()*4.8}step(o,t,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,a=s.currentTime,c=s.createBufferSource();c.buffer=this.noise;const r=s.createBiquadFilter(),l=s.createBiquadFilter(),d=s.createGain(),p=(n?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let v=.06;switch(o){case"glaze":r.type="bandpass",r.frequency.value=3200,r.Q.value=1.5,v=.09;break;case"pebble":r.type="bandpass",r.frequency.value=2200,r.Q.value=.6,v=.12;break;case"rubber":r.type="lowpass",r.frequency.value=320,r.Q.value=.7,v=.08;break;case"deck":r.type="bandpass",r.frequency.value=1500,r.Q.value=1,v=.05;break;default:r.type="bandpass",r.frequency.value=2400,r.Q.value=1.1,v=.06}if(l.type="peaking",l.frequency.value=350,l.gain.value=8,d.gain.setValueAtTime(0,a),d.gain.linearRampToValueAtTime(.32*p,a+.004),d.gain.exponentialRampToValueAtTime(.001,a+v),c.playbackRate.value=.94+Math.random()*.12,c.connect(r).connect(l).connect(d),d.connect(this.dry),d.connect(this.wetIn),c.start(a,Math.random()*2,v+.02),o==="pebble")for(let f=1;f<3;f++){const i=s.createBufferSource();i.buffer=this.noise;const u=s.createGain();u.gain.setValueAtTime(0,a+f*.025),u.gain.linearRampToValueAtTime(.12*p,a+f*.025+.003),u.gain.exponentialRampToValueAtTime(.001,a+f*.025+.04),i.connect(r),i.connect(u).connect(this.dry),i.start(a+f*.025,Math.random()*2,.05)}}update(o,t,n,s,a,c){if(!this.ctx)return;const r=this.ctx,l=r.listener,d=r.currentTime;l.positionX&&(l.positionX.setTargetAtTime(o,d,.05),l.positionY.setTargetAtTime(t,d,.05),l.positionZ.setTargetAtTime(n,d,.05),l.forwardX.setTargetAtTime(Math.sin(s),d,.05),l.forwardY.value=0,l.forwardZ.setTargetAtTime(-Math.cos(s),d,.05),l.upX.value=0,l.upY.value=1,l.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,d,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),d,.3),this.cicadas.forEach((f,i)=>{const u=Math.max(0,Math.sin(c*(.09+i*.013)+i*2.1));f.g.gain.setTargetAtTime(.019*u*u*(1-.6*a),d,.5)});let p=1/0,v;for(const f of this.pools){const i=Math.hypot(o-f.x,n-f.z);i<p&&(p=i,v=f)}v&&(this.poolPanner.positionX.value=v.x,this.poolPanner.positionZ.value=v.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-p/14),d,.4),this.outside.gain.setTargetAtTime(1-a*.59,d,.32),this.enabled&&d>=this.nextSong&&this.song(o,n)}}const T2=Ht([-100.46,74.56],[45.08,-26.42]),Un=(e,o)=>o0(T2,e,o),Ed=(e,o)=>yt(T2,e,o),id={x0:-125,x1:-46,z0:38,z1:154};function Ns(e,o,t,n,s,a,c){const[r,l]=Un(n,s);return{id:e,label:o,photo:"IMG_"+t,x:r,z:l,yaw:a,pitch:c,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const E2=[Ns("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Ns("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Ns("E2B","Eva · bench",2727,38.4,0,235,-20),Ns("E2C","Teodoro · inland",2493,0,40,329.6,-15),Ns("E2D","Eva · paving",2732,18.8,0,218,-45),Ns("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[va,Ii]=qi.find(e=>e.id==="jorge").points,ld=Ht([va[0],va[1]],[Ii[0]-va[0],Ii[1]-va[1]]),E1=(e,o)=>o0(ld,e,o),hd={x0:-140,x1:-15,z0:100,z1:198};function Vs(e,o,t,n,s,a,c,r){const[l,d]=E1(n,s);return{id:e,label:o,photo:"IMG_"+t,x:l,z:d,yaw:a,pitch:c,fov:62,note:r}}const D2=[Vs("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Vs("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Vs("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Vs("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Vs("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Vs("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],fd=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),dd=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],ud={x0:-130,x1:49,z0:90,z1:245},q2=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...dd,...fd],$a=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:h0(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function pd(e){if(!e)return null;const o=e.toUpperCase();return o==="X3"?$a[0]:$a.find(t=>t.id===o)??null}function b1(e,o,t,n,s,a,c=a+.3){const r=Ht(o,[n[0]-o[0],n[1]-o[1]]);return{a:e,b:t,frame:r,strip:a,mouth:c,length:yt(r,...n)[0],cross:yt(r,...s)[0]}}const R2=[b1("elena",Un(-24.5,0),"eva",Un(-13,0),Un(-16.9,0),.5),b1("elena",Un(56,0),"eva",Un(47,0),Un(51.4,0),.36),b1("eva",Un(0,76),"jorge",E1(93.415,-2),[-60.1,142.8],.34),b1("jorge",E1(39,0),"coast",E1(39,6),E1(39,2.4),4),b1("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],Ti=.7,md=.4;function vd(e,o,t){return R2.some(n=>{if(e!==n.a&&e!==n.b)return!1;const[s,a]=yt(n.frame,o,t);return Math.abs(a)>n.strip?!1:e===n.a?s>=0&&s<=n.cross+Ti:s>=n.cross-Ti&&s<=n.length})}function gd(e,o,t){for(const n of R2){if(e!==n.a&&e!==n.b)continue;const[s,a]=yt(n.frame,o,t);if(s<0||s>n.length||Math.abs(a)>n.mouth)continue;const c=e===n.a?1:-1;if((s-n.cross)*c<md)continue;const r=Math.max(-n.strip+.05,Math.min(n.strip-.05,a));return{to:c>0?n.b:n.a,spot:o0(n.frame,s,r),back:o0(n.frame,n.cross-c*.8,r)}}return null}const[ga,wa]=Z2.points,xa=Ht([(ga[0]+wa[0])/2,(ga[1]+wa[1])/2],[wa[1]-ga[1],ga[0]-wa[0]]);function wd(e,o,t,n){if(e!=="coast")return null;const[s,a]=yt(xa,o,t),c=Math.sin(n)*xa.ax-Math.cos(n)*xa.az;return Math.abs(s)>.75||Math.abs(a)>.6||c*-Math.sign(s)<.6?null:o0(xa,-Math.sign(s)*1.1,0)}const ue=e=>document.getElementById(e);function y1(e,o){ue("loader-bar").style.width=Math.round(e*100)+"%",ue("loader-text").textContent=o}function er(e){const o=ue("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",ue("loader").hidden=!0}const xd=()=>new Promise(e=>requestAnimationFrame(()=>e()));function bd(e,o){if(zo(vo[1],e,o)||zo(vo[2],e,o))return"Calle Elena · covered walkway";if(zo(vo[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Jt.x0&&e<Jt.x1&&o>Jt.z0&&o<Jt.z1)return"North pool";if(e>2&&o>68)return"Picasso beach lane · provisional";if(Se(e,o,s1)||Se(e,o,a1))return"Main car park · provisional";if(e>-92&&V1(e,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(e>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let t="",n=9;for(const s of $o){const a=os(s,e,o).d;a<n&&(n=a,t=s.name)}return t}const Zo={elena:{views:[...dr,...$a],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:E2,bounds:id,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:D2,bounds:hd,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:q2,bounds:ud,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function yd(){var It;K2(),Tl();const e=v5(),o=(It=e.cam)==null?void 0:It.toUpperCase();let t=["eva","jorge","coast"].find(t0=>Zo[t0].views.some(T0=>T0.id===o))??"elena";const n=()=>Zo[t].views[0];Z3();{const t0=new URLSearchParams(location.search);t0.get("el")&&(Js.el=Number(t0.get("el"))),t0.get("az")&&(Js.az=Number(t0.get("az")))}m1&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const s=ue("view"),a=new ti(e.time?{time:e.time}:{});e.quality?a.value.quality=e.quality:m1&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=ti.defaultQuality(!0)),(e.cam||!e.hud)&&(a.value.flashlight=!1);let c;try{c=new C5(s,()=>a.value)}catch(t0){er("WebGL 2 is required. "+t0.message);return}if(!c.caps.webgl2||!c.caps.halfFloat){er("This browser lacks WebGL 2 with half-float render targets.");return}c.debug=e.debug;const r=c.renderer,l=new ar,d=new Ml(62,16/9,.05,400);l.add(d),y1(.05,"Lighting the sky");const p=new U5(r);l.add(p.dome);const v=new Sl(16777215,1);v.castShadow=!0,l.add(v,v.target),c.sun=v;const f=new zl(16773596,0,22,.42,.55,1.6);f.position.set(.12,-.18,0),f.target.position.set(0,-.3,-4),d.add(f,f.target);let i=n().shafts??1,u=n().warm??0,h=0;c.viewEV=n().ev??0;let w=jr(a.value.time);const x=()=>Zo[t].bounds??[void 0,jl,Bl][h],g=()=>{K3(v,w.dir,Xn[a.value.quality].shadowSize,x()),r.shadowMap.needsUpdate=!0},m=()=>h>0&&a.value.time==="golden"?.85:u,M=()=>{Ut.uSkyWarm.value=m(),w=jr(a.value.time),v.color.copy(w.colour),v.intensity=Ut.uSunIntensity.value,c.sunColor.copy(w.colour).multiplyScalar(Ut.uSunIntensity.value/7),c.shaftGain=(a.value.time==="golden"?3.45:1)*i,c.flare=a.value.time==="midday"?.5:1,g(),p.refreshEnvironment(l);const t0=Math.max(.1,Math.sin(w.sun.elevation*Math.PI/180)),T0=Ut.uSunIntensity.value*Math.pow(t0,.6)*.42*(1+.9*Ut.uSkyWarm.value);Ut.uGroundBounce.value.setRGB(w.colour.r*.4*T0,w.colour.g*.26*T0,w.colour.b*.17*T0)},y=Xn[a.value.quality];c.setQuality(y);const S=()=>Math.min(window.devicePixelRatio||1,2),b=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],z=()=>{const[t0,T0]=b();c.fit(t0,T0,e.w?1:S()),d.aspect=t0/T0,d.fov=t0<T0?78:62,d.updateProjectionMatrix()};z(),M(),y1(.15,"Building "+Zo[t].name),await xd();const T={elena:async()=>{var N0;const t0=J3().catch(ft=>(console.warn("Miguel banana unavailable",ft),null)),T0=await nd(l,(ft,rt)=>y1(.15+.7*ft,rt),Xn[a.value.quality]),B0=await t0;return B0&&((N0=T0.group.getObjectByName("W1"))==null||N0.add(B0)),T0},eva:async()=>(await cc(async()=>{const{buildEva:t0}=await import("./index-M-cLwaS-.js");return{buildEva:t0}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]),import.meta.url)).buildEva(l),jorge:async()=>(await cc(async()=>{const{buildJorge:t0}=await import("./index-Co0XoMOX.js");return{buildJorge:t0}},__vite__mapDeps([15,1,2,4,5,8,9,6,7,10,11,12,13,14]),import.meta.url)).buildJorge(l),coast:async()=>(await cc(async()=>{const{buildCoast:t0}=await import("./index-BTLi1TJ7.js");return{buildCoast:t0}},__vite__mapDeps([16,1,2,8,4,5,9,17,7,10,11,12,18,6,13,14]),import.meta.url)).buildCoast(l)},R={},D=async t0=>{const T0=R[t0];if(T0)return T0;const B0=await T[t0](),N0=B0.walkable;return B0.walkable=(ft,rt)=>N0(ft,rt)||vd(t0,ft,rt),R[t0]=B0};let A=await D(t);c.setAirBoxes(A.airs),r.shadowMap.needsUpdate=!0;const I=new cd({walkable:(t0,T0)=>A.walkable(t0,T0),groundY:(t0,T0)=>A.groundY(t0,T0)});function E(t0=!1){var ft;const T0=t==="elena"&&(h>0?I.x>-103||I.z<-15:I.x>-95||I.z<-25),B0=h===2?I.z>22&&I.x>-48:I.z>28&&I.x>-42,N0=T0?B0?2:1:0;N0!==h&&(h=N0,Ut.uSkyWarm.value!==m()?M():g()),(ft=A.sections)!=null&&ft.update(I.x,I.z,t0)&&(r.shadowMap.needsUpdate=!0)}const G=new rd(A.emitters);G.setEnabled(a.value.sound);let C=Zo[t].bounds?Zo[t].views.find(t0=>t0.id===o):m5(e.cam)??pd(e.cam)??null;const q=(t0,T0=!0)=>{I.teleport(t0.x,t0.z,t0.yaw,t0.pitch,t0.y),E(!0);const B0=t0.time??"golden";T0&&(c.viewEV=t0.ev??0);const N0=t0.sunEl??NaN,ft=t0.sunAz??NaN;T0&&(u=t0.warm??0);const rt=T0?m():Ut.uSkyWarm.value,Ft=!(Object.is(Jn.el,N0)&&Object.is(Jn.az,ft))||rt!==Ut.uSkyWarm.value;if(Ut.uSkyWarm.value=rt,T0&&(i=t0.shafts??1,c.shaftGain=(a.value.time==="golden"?3.45:1)*i,Jn.el=N0,Jn.az=ft),T0&&(!e.time&&a.value.time!==B0||Ft)){e.time||(a.value.time=B0),M();const we=document.getElementById("s-time");we&&(we.value=B0)}if(c.glareWorld=null,c.glareAmt=0,T0&&t0.glare){I.apply(d,0,0),d.updateMatrixWorld();const ze=new a0(t0.glare[0]*2-1,t0.glare[1]*2-1,.5).unproject(d).sub(d.position).normalize();c.glareWorld=d.position.clone().addScaledVector(ze,11),c.glareAmt=t0.glare[2]}const ge=ue("compare");ge.src="photos-ref/"+t0.photo+".jpg"};q(C??n(),!!C);const _=El(location.search),L=!!_&&A.walkable(_[0],_[1]);L&&(I.teleport(..._),c.glareWorld=null,c.glareAmt=0,E(!0));for(const t0 of document.querySelectorAll(".to-base")){const T0=()=>{t0.href=Ar(I,(C==null?void 0:C.id)??null)};for(const B0 of["pointerdown","contextmenu","focus","click"])t0.addEventListener(B0,T0)}I.apply(d,0,0),y1(.92,"Compiling shaders"),await r.compileAsync(l,d),y1(1,"Ready"),ue("loader").hidden=!0;let W=e.autostart||!e.hud?"play":"title",U=!!C&&(!e.hud||e.autostart)&&!e.hud;const N=new Set,V={move:new Ce,run:!1,crouch:!1,lookDX:0,lookDY:0};let $=!1,X=!1;const s0={id:-1,x:0,y:0,cx:0,cy:0},e0={id:-1,x:0,y:0};let f0=!1,y0=0,R0=0;const L0=.0022,st=ue("hud"),v0=ue("panel"),Z0=ue("title"),it=t0=>{const T0=ue("toast");T0.textContent=t0,T0.classList.add("show"),clearTimeout(it.h),it.h=window.setTimeout(()=>T0.classList.remove("show"),1800)};let E0;const x0=t0=>{W=t0,E0==null||E0.setEnabled(t0==="play"&&e.hud),Z0.hidden=t0!=="title",st.hidden=t0==="title"||!e.hud,v0.hidden=t0!=="pause",t0!=="play"&&document.pointerLockElement&&document.exitPointerLock()};x0(W),_&&!L&&it("You can't stand at that spot in Afterlight yet");const lt=()=>{W==="play"&&a.value.sound&&G.start()};window.addEventListener("click",lt),window.addEventListener("pointerdown",lt),window.addEventListener("touchend",lt,{passive:!0});const X0=()=>{if(!(m1||!e.hud))try{const t0=s.requestPointerLock();t0&&typeof t0.catch=="function"&&t0.catch(()=>{})}catch{}};ue("explore").addEventListener("click",()=>{U=!1,x0("play"),X0()});const C0=()=>x0("pause");ue("title-gear").addEventListener("click",C0),ue("btn-pause").addEventListener("click",C0),ue("panel-close").addEventListener("click",()=>x0(Z0.hidden||W!=="title"?"play":"title")),ue("btn-resume").addEventListener("click",()=>{x0("play"),X0()}),ue("btn-restart").addEventListener("click",()=>{q(n()),x0("play"),X0(),it(Zo[t].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&W==="play"&&!m1&&!(E0!=null&&E0.isBusy())&&x0("pause")}),s.addEventListener("click",()=>{W==="play"&&!document.pointerLockElement&&X0()}),window.addEventListener("keydown",t0=>{var T0,B0;E0!=null&&E0.isBusy()||(t0.repeat||lt(),N.add(t0.code),t0.code==="Escape"&&(W==="pause"?(x0("play"),X0()):W==="play"&&x0("pause")),W==="play"&&(t0.code==="KeyF"&&!t0.shiftKey&&(a.set("flashlight",!a.value.flashlight),it(a.value.flashlight?"Torch on":"Torch off")),t0.code==="KeyF"&&t0.shiftKey&&((B0=(T0=document.documentElement).requestFullscreen)==null||B0.call(T0)),t0.code==="KeyG"&&(a.set("bounce",!a.value.bounce),it(a.value.bounce?"Bounced light on":"Bounced light off")),t0.code==="KeyC"&&($=!$),t0.code==="KeyP"&&b0()))}),window.addEventListener("keyup",t0=>N.delete(t0.code)),window.addEventListener("blur",()=>N.clear()),document.addEventListener("mousemove",t0=>{W==="play"&&(document.pointerLockElement===s?(V.lookDX+=t0.movementX*L0,V.lookDY+=t0.movementY*L0):f0&&(V.lookDX+=(t0.clientX-y0)*L0*1.4,V.lookDY+=(t0.clientY-R0)*L0*1.4,y0=t0.clientX,R0=t0.clientY))}),s.addEventListener("mousedown",t0=>{f0=!0,y0=t0.clientX,R0=t0.clientY}),window.addEventListener("mouseup",()=>f0=!1);const J0=ue("stick"),K0=J0.querySelector("i");J0.addEventListener("touchstart",t0=>{const T0=t0.changedTouches[0],B0=J0.getBoundingClientRect();s0.id=T0.identifier,s0.cx=B0.left+B0.width/2,s0.cy=B0.top+B0.height/2,s0.x=(T0.clientX-s0.cx)/(B0.width/2),s0.y=(T0.clientY-s0.cy)/(B0.height/2),t0.preventDefault()},{passive:!1});const F0=t0=>{for(const T0 of Array.from(t0.changedTouches))if(T0.identifier===s0.id){const B0=J0.getBoundingClientRect();let N0=(T0.clientX-s0.cx)/(B0.width/2),ft=(T0.clientY-s0.cy)/(B0.height/2);const rt=Math.hypot(N0,ft);rt>1&&(N0/=rt,ft/=rt),s0.x=N0,s0.y=ft,K0.style.transform="translate("+N0*34+"px,"+ft*34+"px)"}else T0.identifier===e0.id&&(V.lookDX+=(T0.clientX-e0.x)*.0048,V.lookDY+=(T0.clientY-e0.y)*.0048,e0.x=T0.clientX,e0.y=T0.clientY);t0.preventDefault()},H=t0=>{for(const T0 of Array.from(t0.changedTouches))T0.identifier===s0.id&&(s0.id=-1,s0.x=s0.y=0,K0.style.transform=""),T0.identifier===e0.id&&(e0.id=-1)};s.addEventListener("touchstart",t0=>{if(W!=="play")return;const T0=t0.changedTouches[0];e0.id<0&&(e0.id=T0.identifier,e0.x=T0.clientX,e0.y=T0.clientY),t0.preventDefault()},{passive:!1}),window.addEventListener("touchmove",F0,{passive:!1}),window.addEventListener("touchend",H),window.addEventListener("touchcancel",H),ue("btn-crouch").addEventListener("click",()=>$=!$),ue("btn-run").addEventListener("click",()=>{X=!X,ue("btn-run").classList.toggle("on",X)}),ue("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const O=[["exposure",t0=>(t0>=0?"+":"")+t0.toFixed(1)+" EV"],["bodycam",t0=>Math.round(t0*100)+"%"],["motion",t0=>Math.round(t0*100)+"%"],["sharpness",t0=>Math.round(t0*100)+"%"]];for(const[t0,T0]of O){const B0=ue("s-"+t0),N0=ue("o-"+t0);B0.value=String(a.value[t0]),N0.textContent=T0(Number(B0.value)),B0.addEventListener("input",()=>{a.set(t0,Number(B0.value)),N0.textContent=T0(Number(B0.value))})}const Q=ue("s-quality"),p0=()=>Q.querySelectorAll("button").forEach(t0=>t0.classList.toggle("on",t0.dataset.q===a.value.quality));p0(),Q.querySelectorAll("button").forEach(t0=>t0.addEventListener("click",()=>{const T0=t0.dataset.q;a.set("quality",T0),c.setQuality(Xn[T0]),z(),M(),p0(),it(Xn[T0].label)}));const J=ue("s-time");J.value=a.value.time,J.addEventListener("change",()=>{a.set("time",J.value),M()});const d0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[t0,T0]of d0){const B0=ue(t0);B0.checked=!!a.value[T0],B0.addEventListener("change",()=>a.set(T0,B0.checked))}a.on((t0,T0)=>{for(const[B0,N0]of d0)N0===T0&&(ue(B0).checked=!!t0[N0]);T0==="sound"&&(G.setEnabled(t0.sound),t0.sound&&G.start())});const w0=ue("photo-views");for(const t0 of[...dr,...$a,...q2,...D2,...E2]){const T0=document.createElement("button");T0.innerHTML="<b>"+t0.id+"</b>"+t0.label,T0.title=t0.note+" ("+t0.photo+")",T0.addEventListener("click",()=>{x0("play"),X0();const B0=Object.keys(Zo).find(N0=>Zo[N0].views.includes(t0));B0===t?q(t0):mt(B0,()=>q(t0))}),w0.appendChild(T0)}const M0=ue("t-compare");M0.addEventListener("change",()=>ue("compare").hidden=!M0.checked);const b0=()=>{c.render(l,d,{time:performance.now()/1e3,dt:1/60});const t0=s.toDataURL("image/jpeg",.92),T0=document.createElement("a"),B0=new Date,N0=ft=>String(ft).padStart(2,"0");T0.download="villacana-"+B0.getFullYear()+"-"+N0(B0.getMonth()+1)+"-"+N0(B0.getDate())+"T"+N0(B0.getHours())+"-"+N0(B0.getMinutes())+"-"+N0(B0.getSeconds())+".jpg",T0.href=t0,T0.click(),it("Still saved")};ue("btn-save").addEventListener("click",b0),e.hud&&(E0=Al({source:"afterlight",scene:l,camera:d,canvas:s,ignoreObject:p.dome,standing:()=>({position:[I.x,I.y,I.z],view:"first"}),links:()=>({openUrl:new URL(Dl(I,(C==null?void 0:C.id)??null),location.href).href,inspectUrl:new URL(Ar(I,(C==null?void 0:C.id)??null),location.href).href}),resetInput:()=>{N.clear(),f0=!1,s0.id=e0.id=-1,s0.x=s0.y=0},draw:()=>c.render(l,d,{time:performance.now()/1e3,dt:1/60}),onBusyChange:t0=>{t0&&document.pointerLockElement&&document.exitPointerLock()}}),E0.setEnabled(W==="play")),window.addEventListener("resize",z);const S0=ue("veil");let D0=!1,Q0=0;const O0=t0=>new Promise(T0=>setTimeout(T0,t0)),ot=async(t0,T0)=>{if(!D0){D0=!0,Q0=performance.now(),S0.textContent=t0,S0.classList.add("on");try{await O0(200),await T0()}finally{D0=!1,S0.classList.remove("on")}}},mt=(t0,T0,B0)=>ot(R[t0]?"":"Opening "+Zo[t0].name,async()=>{let N0;try{const ft=!R[t0];N0=await D(t0),ft&&G.add(N0.emitters)}catch(ft){console.warn("Could not open "+t0,ft),B0==null||B0(),it("Could not open "+Zo[t0].name+". Check your connection");return}l.remove(A.group),l.add(N0.group),A=N0,t=t0,C=n(),h=0,c.glareWorld=null,c.glareAmt=0,c.setAirBoxes(A.airs),M(),T0(),E(!0),I.apply(d,0,0),await r.compileAsync(l,d),r.shadowMap.needsUpdate=!0}),j0=(t0,T0)=>I.teleport(t0,T0,I.yaw*180/Math.PI,I.pitch*180/Math.PI),ct=()=>{if(D0)return;const t0=gd(t,I.x,I.z);if(t0){mt(t0.to,()=>j0(...t0.spot),()=>j0(...t0.back));return}const T0=wd(t,I.x,I.z,I.yaw);T0&&ot("",()=>j0(...T0))};let bt=performance.now(),qt=0,Gt=0,Vt=0,Y0=0,ht="",pt=0;const ut={camera:d,pipeline:c,scene:l,store:a,player:I,frames:0,fps:0,openPanel:C0,goHero:q,get world(){return A},get region(){return t},get moving(){return D0},builds:()=>R};window.__pilot=ut;const vt=t0=>{const T0=Math.min(.1,(t0-bt)/1e3);if(bt=t0,D0&&S0.classList.contains("on")&&t0-Q0>200){requestAnimationFrame(vt);return}const B0=t0/1e3;Ut.uTime.value=B0;const N0=a.value;if(Ut.uBounce.value+=((N0.bounce?1:0)-Ut.uBounce.value)*Math.min(1,T0*6),f.intensity=N0.flashlight?14:0,D0)I.speed=0;else if(W==="play"&&!U){const ft=rt=>N.has(rt)?1:0;V.move.set(ft("KeyD")-ft("KeyA")+s0.x,ft("KeyW")+ft("ArrowUp")-ft("KeyS")-ft("ArrowDown")-s0.y),V.lookDX+=(ft("ArrowRight")-ft("ArrowLeft"))*T0*1.8,V.run=N.has("ShiftLeft")||N.has("ShiftRight")||X||Math.hypot(s0.x,s0.y)>.95,V.crouch=$,I.update(T0,V,N0.motion),ct()}else W==="title"&&(V.lookDX=Math.sin(B0*.15)*6e-4,V.lookDY=0,V.move.set(0,0),I.update(T0,V,N0.motion));if(V.lookDX=0,V.lookDY=0,I.apply(d,U?0:N0.motion,B0),E(),p.follow(d),G.update(d.position.x,d.position.y,d.position.z,I.yaw,A.coverAt(I.x,I.z),B0),W==="play"&&e.hud){const ft=Zo[t].place??bd(I.x,I.z);ft!==ht&&(ht=ft,pt=B0,ue("place").textContent=ft),ue("place").style.opacity=B0-pt<3.5?"1":"0"}A.motes.group.visible=N0.shafts,A.motes.bind(v,c.height/(2*Math.tan(d.fov*Math.PI/360))),c.render(l,d,{time:B0,dt:T0}),qt++,Y0++,Vt+=T0,Vt>1&&(Gt=Y0/Vt,Y0=0,Vt=0),ut.frames=qt,ut.fps=Math.round(Gt),requestAnimationFrame(vt)};I.onStep=t0=>G.step(A.surfaceAt(I.x,I.z),t0,V.crouch),requestAnimationFrame(vt)}yd().catch(e=>er(String(e&&e.message?e.message:e)));export{Ct as M,T2 as a,od as b,ld as c,E1 as d,n2 as e,Xf as f,Of as g,Se as h,Oo as i,Ed as l,xt as m,Qa as p,G0 as r,yt as t,pe as x};
