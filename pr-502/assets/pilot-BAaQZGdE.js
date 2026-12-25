const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-t5zGqcKd.js","./asset-BdZyBijl.js","./RoundedBoxGeometry-BfGRODXW.js","./middle_pool-CGTiBBda.js","./silvia-paving-C9FUeCDz.js","./materials-Ba8UrnUC.js","./facade-kit-IZbrpVB-.js","./main-pool-lawn-BHx16WHB.js","./modulepreload-polyfill-B5Qt9EMX.js","./junction_lawns-BwCd6Fel.js","./index-jtYBC4xN.js","./index-B0FrknoS.js","./smooth-path-B4AKfAM0.js","./paseo-details-BiALhzFo.js","./catalog-C0J24Ktt.js"])))=>i.map(i=>d[i]);
var ri=Object.defineProperty;var ii=(e,o,t)=>o in e?ri(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var ot=(e,o,t)=>ii(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as dr,a as ne,c as uo,w as t1,d as ur,s as li,e as xs,g as In,l as fi,f as Ls,m as yn,h as Xo,i as bc,n as Je,j as Ke,k as On,G as hi,o as ko,q as Fe,r as rc,t as pa,u as e1,v as Ba,x as ds,y as pr,z as ja,A as Re,B as N1,C as rs,D as yc,E as di,_ as ma}from"./middle_pool-CGTiBBda.js";import{V as lo,C as Tt,b as l0,D as ui,R as ic,H as na,B as Vo,F as Pe,O as pi,S as lc,M as Xt,c as fc,W as mr,L as r1,d as _e,e as $e,U as Fa,f as mi,g as vi,N as gi,h as wi,P as xi,i as bi,j as yi,k as ee,I as Lo,l as Mi,m as Si,n as zi,o as ki,p as m1,q as vr,r as gr,s as Pi,t as Ai,u as Co,G as Mo,v as v1,w as Mc,a as Ti,x as hc,y as g1,Q as Ws,z as Is,A as Ii,E as Ei,J as dc,K as Po,T as Hs,X as wr,Y as Di,Z as C1,_ as $o,$ as es,a0 as qi,a1 as Ri,a2 as i1,a3 as Zs,a4 as xr,a5 as Gi,a6 as Sc,a7 as Wi,a8 as _i,a9 as Ci,aa as Li,ab as Bi,ac as ji}from"./asset-BdZyBijl.js";import{c as no,d as us,a as mo,b as aa,e as on,p as Fi,f as va,g as Ds,l as zc,h as L1}from"./junction_lawns-BwCd6Fel.js";function fo(e){let o=0;for(let t=0;t<e.length;t++){const s=e[t],n=e[(t+1)%e.length];o+=s[0]*n[1]-n[0]*s[1]}return o/2}function We(e,o,t){let s=!1;for(let n=0,a=t.length-1;n<t.length;a=n++){const c=t[n][0],l=t[n][1],d=t[a][0],p=t[a][1];l>o!=p>o&&e<(d-c)*(o-l)/(p-l)+c&&(s=!s)}return s}function uc(e,o,t,s,n,a){const c=n-t,l=a-s,d=c*c+l*l;let p=d>0?((e-t)*c+(o-s)*l)/d:0;return p=Math.max(0,Math.min(1,p)),Math.hypot(e-(t+p*c),o-(s+p*l))}function Fo(e,o,t){let s=1/0;for(let n=0;n+1<t.length;n++)s=Math.min(s,uc(e,o,t[n][0],t[n][1],t[n+1][0],t[n+1][1]));return s}function pc(e){let o=1/0,t=1/0,s=-1/0,n=-1/0;for(const a of e)o=Math.min(o,a[0]),t=Math.min(t,a[1]),s=Math.max(s,a[0]),n=Math.max(n,a[1]);return[o,t,s,n]}function cn(e){let o=0,t=0;for(const s of e)o+=s[0],t+=s[1];return[o/e.length,t/e.length]}function Qt(e,o){const t=Math.hypot(o[0],o[1]),s=o[0]/t,n=o[1]/t;return{ox:e[0],oz:e[1],ax:s,az:n,cx:-n,cz:s}}function Et(e,o,t){const s=o-e.ox,n=t-e.oz;return[s*e.ax+n*e.az,s*e.cx+n*e.cz]}function n0(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const Ne=(e,o,t)=>Math.max(o,Math.min(t,e)),e0=(e,o,t)=>e+(o-e)*t,is=(e,o,t)=>{const s=Ne((t-e)/(o-e),0,1);return s*s*(3-2*s)},xo={axis:dr.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},ie={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:ne.end,stoneFrom:ne.across[0]}},kc={along:8*ie.ramp.pitch-ie.gate,across:2*ie.ramp.pitch-(ie.ramp.crossPhase+1.5*ie.ramp.pitch)},ft=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:Pc,apron:ga,lane:wa}=xo,br=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Pc.along.map(ft)}));
  vec2 d = p - vec2(${Pc.origin.map(ft)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${ft(xo.crossing)};
  pitch = apron ? ${ft(ga.pitch)} : ${ft(wa.pitch)};
  edge = (apron ? ${ft(ga.edge)} : ${ft(wa.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${ft(xo.slot)} : ${ft(xo.crossing)}),
              w.y + (apron ? ${ft(ga.crossPhase)} : ${ft(wa.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${ft(xo.slot)}) < ${ft(xo.slotHalfBand)}
      || abs(w.x-${ft(xo.crossing)}) < ${ft(xo.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Ac,ramp:Ni,porch:Tc}=ie,Vi=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${ft(Ac.phase)},0.);
  vec2 landing = (p + vec2(${ft(kc.along)},${ft(kc.across)}))
                  * (${ft(Ac.pitch)}/${ft(Ni.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${ft(Tc.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${ft(Tc.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Ui=`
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
`,Ks=Qt(xo.axis.origin,xo.axis.along),Eo=(e,o)=>Et(Ks,e,o),ce=(e,o)=>n0(Ks,e,o),yr=30,Hi=Qt(no.foot,[no.toward[0]-no.foot[0],no.toward[1]-no.foot[1]]),mc=e=>n0(Hi,yr,-e),ca=Eo(...mc(0))[0],En=[[2,.85],[6.4,.95],[xo.slot,.57],[xo.crossing,.57],[ca,.6]];function Mn(e){for(let o=1;o<En.length;o++){const[t,s]=En[o-1],[n,a]=En[o];if(e<=n)return s+(a-s)*Math.max(0,(e-t)/(n-t))}return .6}function Oi(e,o){const[t,s]=Eo(e,o);return t>=2&&t<ca&&Math.abs(s)<1.15?Mn(t):void 0}function $i(e,o){const[t,s]=Eo(e,o);return t>=2.2&&t<ca+.35&&Math.abs(s)<(t<=11.45?.78:.69)}function Na(e,o){const[t,s]=Eo(e,o);return t<25.6&&Math.abs(s)<2.3}function Yi(e,o){const[t,s]=Eo(e,o);return t>14&&t<25.7&&s>0&&s<2.25}function Xi(e,o){const[t,s]=Eo(e,o);return s>0&&s<1.25&&(Math.abs(t-17.48)<.93&&s>.67||Math.abs(t-22.83)<.86&&s>.54)}function Oo(e){const o=e.map(t=>t.length);return()=>e.forEach((t,s)=>{t.length=o[s]})}const qs={x:-170.47,z:63.99,turn:-45,soil:.6},Mr=-.54,To=e=>e+Mr,eo={x0:-125,x1:36,z0:-86,z1:103},Zi={x0:-124,x1:-14,z0:-84,z1:52},Ki={x0:-56,x1:36,z0:4,z1:104},[V1,o1]=uo.wall.points,Sr=Math.hypot(o1[0]-V1[0],o1[1]-V1[1]),yo=Qt(o1,[o1[0]-V1[0],o1[1]-V1[1]]);function qe(e,o){return n0(yo,e,-o)}function l1(e,o){const[t,s]=Et(yo,e,o);return[t,-s]}const xa=t1.frame.origin,Ic=t1.frame.toward,Bs=Qt(xa,[Ic[0]-xa[0],Ic[1]-xa[1]]);function ms(e,o){return n0(Bs,e,o)}function Ji(e,o){return Et(Bs,e,o)}const ra=e=>{const o=ur.streets.find(t=>t.id===e);if(!o)throw new Error("Missing street in street_layout.json: "+e);return o.points},Dn=ur.mainParkingRing,U1=ra("picasso"),f1=ra("picasso-beach-lane"),_s=ra("picasso-access"),H1=ra("bolivia"),s1=f1[0],O1=f1[f1.length-1],Sn=Math.hypot(O1[0]-s1[0],O1[1]-s1[1]),zn=Qt(s1,[O1[0]-s1[0],O1[1]-s1[1]]);function os(e,o){return n0(zn,e,-o)}function zr(e,o){const[t,s]=Et(zn,e,o);return[t,-s]}const qn=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],ss=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],$1=uo.island.centre,kr=uo.island.radius,Ec=Math.atan2(-Bs.cz,-Bs.cx),Dc=Math.atan2(-yo.az,-yo.ax),[ba,qc]=uo.centreRow.points,Va=Qt(ba,[qc[0]-ba[0],qc[1]-ba[1]]),Qi=Math.atan2(Va.az,Va.ax),[ya,Rc]=uo.southRow.points,t2=Qt(ya,[Rc[0]-ya[0],Rc[1]-ya[1]]),Pr=[...[8,16,26,36,48,58,68].map((e,o)=>{const[t,s]=ms(e,.35);return{id:`west-n-${o}`,x:t,z:s,angle:Ec,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((e,o)=>{const[t,s]=ms(e,.35);return{id:`west-s-${o}`,x:t,z:s,angle:Ec,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((e,o)=>{const t=o%2===0,[s,n]=n0(Va,e,t?-2.4:2.4);return{id:`centre-${o}`,x:s,z:n,angle:Qi+(t?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Dc,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Dc,length:3.9,width:1.72,height:1.46,seed:.78}],h1=us.centreRowPalms.items.map(e=>e.at),e2=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],o2=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],s2=mo.parterre.corners,Ua=xs.mouth.bollard;function r0(e,o){let t=li(e,o)+Mr;const[s,n]=Eo(e,o);if(s>=122&&s<=130&&Math.abs(n)<=4){const a=Ne((128-s)/5,0,1);t=t+(-.27-t)*a*Ne((4-Math.abs(n))/1.5,0,1)}return t}function n2(e,o){const[t,s]=Eo(e,o);return!!(t>=123&&t<=143&&Math.abs(s)<=5.5||e>=eo.x0&&e<=eo.x1&&o>=eo.z0&&o<=eo.z1&&(We(e,o,Dn)||We(e,o,qn)||We(e,o,ss)||Fo(e,o,_s)<=5.5||Fo(e,o,U1)<=7.5||Fo(e,o,f1)<=6.5||Fo(e,o,H1)<=6))}function a2(e,o){if(!n2(e,o))return;let t=r0(e,o);const[s,n]=l1(e,o);if(s>=-.8&&s<=27){const l=s>=2&&s<=10.2?-2.4:0,d=s>=14?2.6:1.65;n>=l&&n<=d&&(t+=.12*Ne((27-s)/2.2,0,1))}const[a,c]=zr(e,o);if(a>=0&&a<=Sn&&c>=-2.95&&c<=-1.65&&(t+=.12),We(e,o,ss)){const[,l]=Et(t2,e,o);if(l>=1.95&&l<=3.25)t+=.28*Ne((l-1.95)/1.3,0,1);else if(l>3.25){const d=Ne((l-3.25)/2.4,0,1);t+=.28*(1-d)+.02*d}}return t}function c2(e,o,t=.28){for(const s of Pr){const n=e-s.x,a=o-s.z,c=Math.cos(s.angle),l=Math.sin(s.angle),d=n*c+a*l,p=-n*l+a*c;if(Math.abs(d)<s.length*.5+t&&Math.abs(p)<s.width*.5+t)return!0}return!1}function r2(e,o){if(e<eo.x0||e>eo.x1||o<eo.z0||o>eo.z1)return!1;let t=!1;const[s,n]=Eo(e,o);s>=122.3&&s<=141.5&&Math.abs(n)<(s<134?.68:1.55)&&(t=!0),!t&&Fo(e,o,_s)<=.85&&(t=!0),!t&&(We(e,o,Dn)||We(e,o,qn))&&(t=!0),!t&&We(e,o,ss)&&(t=!0),!t&&(Fo(e,o,H1)<=2.3||Fo(e,o,U1)<=2.75)&&(t=!0);const[a,c]=zr(e,o);if(!t&&a>=-1.5&&a<=Sn+2.5&&c>=-2.7&&c<=1.65&&(t=!0),!t)return!1;const[l,d]=l1(e,o);if(l>=-Sr-.25&&l<=.35&&Math.abs(d)<.45)return!1;const[p,h]=Ji(e,o);if(!(p>=74.7&&p<=78.3)&&p>=.5&&p<=105.5&&Math.abs(h-3.2)<.42||Math.hypot(e-$1[0],o-$1[1])<kr+.35)return!1;for(const[f,r]of h1)if(Math.hypot(e-f,o-r)<.85)return!1;if(We(e,o,e2)||We(e,o,o2)||We(e,o,s2)||c2(e,o))return!1;for(const[f,r]of[[-10.1,49.2],[-9.1,50.6]]){const u=e-f,i=o-r,g=u*yo.ax+i*yo.az,x=-u*yo.az+i*yo.ax;if(Math.abs(g)<.78+.28&&Math.abs(x)<.56+.28)return!1}return!(Math.hypot(e-Ua[0],o-Ua[1])<.48)}const n1=93.6,$n=n1-aa.end,oe=-.27,Yn=-aa.across[0],Os=aa.risers.map(e=>n1-e),kn=71.7,Rn=123;function wn(e,o){return o<Yn?oe*Os.filter(t=>e>t).length/Os.length:oe*Ne((e-$n)/aa.end,0,1)}function i2(e,o){const[t,s]=Eo(e,o);return t>=kn&&t<=Rn&&Math.abs(s)<=.95?wn(t,s):t>=94.6&&t<=96.6&&s>=-2&&s<-.95?oe:a2(e,o)}function l2(e,o){const[t,s]=Eo(e,o);return t>=64&&t<=Rn+.25&&Math.abs(s)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&s>-1.76&&s<0||r2(e,o)}function Ma(e,o){const[t,s]=ce(e,o);return{x:t,z:s}}const f2=[[26,-.45,1.5],[29.7,-.45,1.5]],Ps=Qt(In.center,In.forward),vs=(e,o)=>n0(Ps,e,o),Ar=(e,o)=>Et(Ps,e,o),{beds:h2,openings:d2,doorway:Sa,paving:Ha}=fi,Oa=[...Ha.sections,...f2],Gn=Oa.slice(1).flatMap(([e,o,t],s)=>{const[n,a,c]=Oa[s];return n<e?[{a:n,b:e,l:a,r:o,t:c,s:t}]:[]});function Gc(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,s]=Ar(e,o),n=.23;if(t<-7.6||t>Oa.at(-1)[0]-n)return!1;if(t<.35)return Math.abs(s)<In.opening/2-n;const a=Gn.find(l=>t<=l.b),c=(t-a.a)/(a.b-a.a);return s>a.l+(a.r-a.l)*c+n&&s<a.t+(a.s-a.t)*c-n}const Tr=d2.map(e=>{const[o,t]=e.facade,s=t[0]-o[0],n=t[1]-o[1],a=Qt(o,[s,n]);return{...e,frame:a,mid:Math.hypot(s,n)*e.at}}),Ve=Qt([...ie.origin],[...ie.along]),Ce=ie.end,Xn=[0,10,18,20.78,22.212226,23.61,29.5,Ce],zo=e=>-.88552083*Math.max(0,(e-29.5)/(Ce-29.5)),as=(e,o=0)=>n0(Ve,e,o+zo(e)),za=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(ie.gate-ie.ramp.end)/13.2];function ge(e){const o=Math.max(1,Xn.findIndex(t=>t>=e));return za[o-1]+(za[o]-za[o-1])*(e-Xn[o-1])/(Xn[o]-Xn[o-1])}function ia(e,o){const[t,s]=Et(Ve,e,o);return[t,s-zo(t)]}function u2(e,o){const[t,s]=ia(e,o);if(Math.abs(t-22.212226)<.77&&s>=-2.1&&s<-1)return .6;if(t>=-1e-7&&t<=Ce&&Math.abs(s)<=1)return ge(t)}function p2(e,o){const[t,s]=ia(e,o);if(!(t<-.5||t>Ce||Math.abs(s)>1.5))return Math.abs(t-22.212226)<.77&&s<-.74?!0:t>=-1e-7&&Math.abs(s)<(t>Ce-.45?.61:.77)}const m2=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,s])=>[[e,t],[o,t],[o,s],[e,s]].map(([n,a])=>n0(Ve,n,a)));function v2(e,o){const[t,s]=Et(Ve,e,o);return t>11&&t<34.6&&s>-4.2&&s<5.4}const g2=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,s,n])=>{const[a,c]=as(Number(o));return{id:"W2-"+e,label:String(n),photo:"IMG_"+e,x:a,z:c,yaw:Number(t),pitch:Number(s),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),w2=[{s:11.45,c:-2.34,y:2.29,nx:-Ve.ax,nz:-Ve.az},{s:26.68,c:1.04,y:2.03,nx:-Ve.cx,nz:-Ve.cz}].map(({s:e,c:o,y:t,nx:s,nz:n})=>{const[a,c]=n0(Ve,e,o);return{x:a,y:t,z:c,nx:s,nz:n,w:.69,text:"CALLE EVA"}}),Zn={x0:-186,x1:-117,z0:10,z1:126},x2={x0:-250,x1:-100,z0:-20,z1:140},b2=36.4552,y2=-5.05,[M2,S2]=vs(-1.45,0),[z2,k2]=vs(12,.14),$a=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...g2,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Ma(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Ma(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Ma(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:M2,z:S2,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:z2,z:k2,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function P2(e){if(!e)return null;const o=e.toUpperCase();return $a.find(t=>t.id===o)??null}const Es={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},b1={grain:.019,halo:.032,fringe:0,distort:.103},Wc={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function A2(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),s=n=>{const a=e.get(n);return a?Number(a):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in Es?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:s("w"),h:s("h"),debug:e.get("debug")}}const Fn=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function y1(){const e=new ui(new Uint16Array(4),1,1,1);return e.format=ic,e.type=na,e.needsUpdate=!0,e}const Ft={uTime:{value:0},uSunDir:{value:new l0(0,1,0)},uSunColor:{value:new Tt(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new Tt(.8,.6,.4)},uSkyZenith:{value:new Tt(.1,.2,.4)},uSkyMid:{value:new Tt(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new Tt(1,.5,.2)},uSkyGround:{value:new Tt(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:y1()},uProbeB:{value:y1()},uProbeC:{value:y1()},uProbeD:{value:y1()},uProbeOrigin:{value:new l0(0,0,0)},uProbeSize:{value:new l0(1,1,1)},uProbeOn:{value:0},uPcss:{value:new lo(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new lo(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new lo(0,0,-100,1))},uGroundBounce:{value:new Tt(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new lo(0,0,0,0))},uSkyWarm:{value:0}},vc=new Vo;vc.setAttribute("position",new Pe([-1,-1,0,3,-1,0,-1,3,0],3));vc.setAttribute("uv",new Pe([0,0,2,0,0,2],2));const T2="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",w1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,I2=new pi(-1,1,1,-1,0,1),Ir=new lc,gc=new Xt(vc,void 0);gc.frustumCulled=!1;Ir.add(gc);function Ko(e,o,t={}){return new fc({vertexShader:T2,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Jo(e,o,t){gc.material=o,e.setRenderTarget(t),e.render(Ir,I2)}function cs(e,o,t={}){return new mr(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:na,format:ic,minFilter:r1,magFilter:r1,depthBuffer:!1,generateMipmaps:!1,...t})}const E2=`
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
}`,D2=`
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
}`;class q2{constructor(o,t){ot(this,"rt");ot(this,"tmp");ot(this,"gtao");ot(this,"blur");ot(this,"frame",0);this.rt=cs(o,t,{type:Fa}),this.tmp=cs(o,t,{type:Fa}),this.gtao=Ko(E2,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new $e},uProj:{value:new $e},uRes:{value:new _e(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Ko(D2,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new _e(1/o,1/t)},uProjInv:{value:new $e}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,s,n){const a=this.gtao.uniforms;a.tDepth.value=s,a.tG.value=n,a.uProjInv.value.copy(t.projectionMatrixInverse),a.uProj.value.copy(t.projectionMatrix),a.uFrame.value=this.frame++%16,Jo(o,this.gtao,this.tmp);const c=this.blur.uniforms;c.tAO.value=this.tmp.texture,c.tDepth.value=s,c.uProjInv.value.copy(t.projectionMatrixInverse),Jo(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const R2=`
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
}`,G2=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class W2{constructor(o,t){ot(this,"down",[]);ot(this,"up",[]);ot(this,"downMat");ot(this,"upMat");ot(this,"levels",5);this.downMat=Ko(R2,{tSrc:{value:null},uTexel:{value:new _e},uClamp:{value:40}}),this.upMat=Ko(G2,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new _e},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const s of[...this.down,...this.up])s.dispose();this.down=[],this.up=[];for(let s=0;s<this.levels;s++){const n=Math.pow(2,s+1);this.down.push(cs(o/n,t/n)),this.up.push(cs(o/n,t/n))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,s,n){let a=t,c=s,l=n;for(let m=0;m<this.levels;m++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/c,1/l),Jo(o,this.downMat,this.down[m]),a=this.down[m].texture,c=this.down[m].width,l=this.down[m].height;let d=this.down[this.levels-1].texture,p=this.down[this.levels-1].width,h=this.down[this.levels-1].height;for(let m=this.levels-1;m>=0;m--)this.upMat.uniforms.tLow.value=d,this.upMat.uniforms.tHigh.value=this.down[m].texture,this.upMat.uniforms.uTexel.value.set(1/p,1/h),this.upMat.uniforms.uMix.value=m===this.levels-1?0:.85,Jo(o,this.upMat,this.up[m]),d=this.up[m].texture,p=this.up[m].width,h=this.up[m].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const _2=`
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
}`,C2=`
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
}`,L2=`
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
}`;class B2{constructor(o,t){ot(this,"merged");ot(this,"ldr");ot(this,"fxaa");ot(this,"merge");ot(this,"comp");this.merged=cs(o,t,{generateMipmaps:!0,minFilter:mi}),this.ldr=cs(o,t,{type:Fa}),this.fxaa=Ko(L2,{tSrc:{value:null},uRes:{value:new _e(o,t)}}),this.merge=Ko(_2,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new _e(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new lo(0,0,0,0)},uGRes:{value:new _e(o,t)}}),this.comp=Ko(C2,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new _e(o,t)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:b1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:b1.halo},uFringe:{value:b1.fringe},uDistort:{value:b1.distort},uAutoExp:{value:1},uSunUV:{value:new l0},uSunCol:{value:new Tt},uFlare:{value:1},uGlare:{value:new l0},uWarm:Ft.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,s,n){this.merge.uniforms.uHazeCol.value.set(o,t,s,n)}mergeInputs(o,t,s,n,a,c,l,d,p){const h=this.merge.uniforms;h.tDepth.value=l??null,d&&(h.uNear.value=d.near,h.uFar.value=d.far),p&&h.uShaftRes.value.copy(p),h.tColor.value=t,h.tG.value=s,h.tAO.value=n,h.tShaft.value=a,h.tSSR.value=c,h.uAO.value=n?1:0,h.uShaft.value=a?1:0,h.uSSR.value=c?1:0,Jo(o,this.merge,this.merged)}finish(o,t,s,n,a){const c=this.comp.uniforms;c.uSunUV.value.copy(a.sunUV),c.uSunCol.value.copy(a.sunCol),c.uFlare.value=a.flare,a.glare?c.uGlare.value.copy(a.glare):c.uGlare.value.set(0,0,0),c.tHdr.value=t,c.tBloom.value=s,c.tExp.value=n,c.tG.value=a.gbuf,c.uCourt.value=a.court,c.uEV.value=a.ev,c.uBodycam.value=a.bodycam,c.uSharp.value=a.sharp,c.uGrain.value=a.grain,c.uTime.value=a.time,c.uTone.value=a.tone,c.uAutoExp.value=a.auto?1:0,Jo(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Jo(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const j2=`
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
}`;class F2{constructor(){ot(this,"a",cs(1,1));ot(this,"b",cs(1,1));ot(this,"mat");ot(this,"first",1);this.mat=Ko(j2,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new _e(1,1)}})}get texture(){return this.a.texture}render(o,t,s,n,a,c){const l=this.mat.uniforms;l.tColor.value=t,l.tG.value=c,l.tPrev.value=this.a.texture,l.uDt.value=Math.min(a,.1),l.uFirst.value=this.first,l.uSize.value.set(s,n),this.first=0,Jo(o,this.mat,this.b);const d=this.a;this.a=this.b,this.b=d}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const De={segments:24,rectangles:8,mats:4,air:4};function Wn(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function ln(e){return{value:Array.from({length:e},()=>new lo(0,0,0,0))}}function M1(e,o){const t=new Map;for(const s of e){if(!s.id||t.has(s.id))throw Error(`Invalid or duplicate ${o} ID: ${s.id}`);t.set(s.id,s)}return t}function N2(e){const o=M1(e,"section"),t=new Map;let s=0,n=0,a=0;for(const x of o.values()){t.set(x.id,M1(x.lanes,x.id+" lane")),M1(x.rectangles,x.id+" rectangle"),M1(x.mats,x.id+" mat");for(const w of x.lanes){if(w.pts.length<2)throw Error(`Empty lane ${x.id}/${w.id}`);s+=w.pts.length-1}n+=x.rectangles.length,a+=x.mats.length}Wn("lane segments",s,De.segments),Wn("rectangles",n,De.rectangles),Wn("mats",a,De.mats);const c=ln(De.segments),l=ln(De.segments),d=ln(De.rectangles),p=ln(De.rectangles),h=ln(De.rectangles),m=ln(De.mats),f={value:new lo(0,0,0,0)};let r=0,u=0,i=0;for(const x of o.values()){const w=t.get(x.id);for(const v of[...w.keys()].sort()){const S=w.get(v);let y=0;for(let z=1;z<S.pts.length;z++){const[b,M]=S.pts[z-1],[P,I]=S.pts[z],E=Math.hypot(P-b,I-M);if(!(E>0&&Number.isFinite(E)&&S.hw>0))throw Error(`Invalid segment ${x.id}/${v}/${z-1}`);c.value[r].set(b,M,P,I),l.value[r++].set(S.hw,S.front,y,S.kind),y+=E}}for(const v of x.rectangles)d.value[u].set(v.f.ox,v.f.oz,v.f.ax,v.f.az),p.value[u].set(v.a0,v.a1,v.c0,v.c1),h.value[u++].set(v.kind,v.y,0,0);for(const v of x.mats)m.value[i].set(v.x,v.z,v.along,v.angle),f.value.setComponent(i++,v.across)}function g(x,w,v){var y,z;const S=(z=(y=t.get(x))==null?void 0:y.get(w))==null?void 0:z.pts;if(!(S!=null&&S[v])||!S[v+1])throw Error(`Missing paving axis ${x}/${w}/${v}`);return{value:new lo(...S[v],...S[v+1])}}return{segment:g,uniforms:{uLaneA:c,uLaneB:l,uRectA:d,uRectB:p,uRectC:h,uMatA:m,uMatAcross:f}}}const V2=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${De.air}]; uniform vec4 uAirB[${De.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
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
}`;class U2{constructor(o,t,s,n){ot(this,"rt");ot(this,"mat");ot(this,"frame",0);ot(this,"invVP",new $e);Wn("shaft air boxes",n.length,De.air),this.rt=cs(o,t);const a=Array.from({length:De.air},()=>new lo),c=Array.from({length:De.air},()=>new lo);n.forEach((l,d)=>{a[d].set(l.cx,l.cz,l.halfLen,l.halfWidth),c[d].set(l.ax,l.az,l.density,l.height)}),this.mat=Ko(V2,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new $e},uCam:{value:new l0},uSunDir:{value:new l0},uSunColor:{value:new Tt},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:c}},{STEPS:String(s)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,n,a,c){const l=n.shadow.map;if(!l)return!1;const d=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),d.tDepth.value=s,d.tShadow.value=l.texture,d.uShadowMat.value.copy(n.shadow.matrix),d.uCam.value.copy(t.position),d.uSunDir.value.copy(n.position).sub(n.target.position).normalize(),d.uSunColor.value.copy(a),d.uFrame.value=this.frame++%32,d.uTime.value=performance.now()/1e3,d.uNear.value=t.near,d.uFar.value=t.far,d.uGain.value=c,d.uBias.value=Math.abs(n.shadow.bias)*1.5+2e-4,Jo(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const H2=`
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
}`;class O2{constructor(o,t,s){ot(this,"rt");ot(this,"mat");ot(this,"frame",0);this.rt=cs(o,t),this.mat=Ko(H2,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new $e},uProjInv:{value:new $e},uFrame:{value:0}},{SSR_STEPS:String(s)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,n,a){const c=this.mat.uniforms;c.tColor.value=s,c.tDepth.value=n,c.tG.value=a,c.uProj.value.copy(t.projectionMatrix),c.uProjInv.value.copy(t.projectionMatrixInverse),c.uFrame.value=this.frame++%16,Jo(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const $2=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Y2{constructor(o,t){ot(this,"renderer");ot(this,"sceneRT");ot(this,"width",2);ot(this,"height",2);ot(this,"preset",Es.balanced);ot(this,"caps");ot(this,"ao",null);ot(this,"shafts",null);ot(this,"ssr",null);ot(this,"bloom");ot(this,"exposure",new F2);ot(this,"comp");ot(this,"debugMat",Ko($2,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));ot(this,"airs",[]);ot(this,"sun",null);ot(this,"sunColor",new Tt(1,1,1));ot(this,"shaftGain",1);ot(this,"flare",1);ot(this,"glareWorld",null);ot(this,"glareAmt",0);ot(this,"glareV",new l0);ot(this,"hazeDensity",.03);ot(this,"hazeScale",1.1);ot(this,"preRender",[]);ot(this,"debug",null);ot(this,"fixedExposure",null);ot(this,"viewEV",0);ot(this,"sunUV",new l0);ot(this,"sunTmp",new l0);ot(this,"camera",null);ot(this,"shaftResV",new _e(1,1));this.settings=t;const s=new vi({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=s,s.toneMapping=gi,s.outputColorSpace=wi,s.shadowMap.enabled=!0,s.shadowMap.type=xi,s.shadowMap.autoUpdate=!1,s.autoClear=!0,s.setClearColor(0,1);const n=s.getContext(),a=typeof WebGL2RenderingContext<"u"&&n instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!n.getExtension("EXT_color_buffer_half_float")||!!n.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?n.getParameter(n.MAX_SAMPLES):0}}setMergeHaze(){const o=Ft.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,s,n=1){let a=o*s,c=t*s;const l=this.preset.maxPixels,d=Math.min(1,Math.sqrt(l/(a*c)))*n;a=Math.max(2,Math.round(a*d)),c=Math.max(2,Math.round(c*d)),!(a===this.width&&c===this.height&&this.sceneRT)&&(this.width=a,this.height=c,this.renderer.setPixelRatio(1),this.renderer.setSize(a,c,!1),this.build())}build(){var p,h,m,f;const o=this.width,t=this.height,s=this.preset,n=Math.min(s.msaa,this.caps.maxSamples);this.caps.msaa=n,(p=this.sceneRT)==null||p.dispose();const a=new bi(o,t);a.type=yi,this.sceneRT=new mr(o,t,{type:na,format:ic,count:2,samples:n,minFilter:r1,magFilter:r1,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const c=r=>[Math.max(2,Math.round(o*r)),Math.max(2,Math.round(t*r))];if((h=this.ao)==null||h.dispose(),this.ao=null,s.gtao!=="off"){const[r,u]=c(s.gtao==="half"?.5:1);this.ao=new q2(r,u)}(m=this.shafts)==null||m.dispose();const[l,d]=c(s.rayScale);if(this.shafts=new U2(l,d,s.steps,this.airs),(f=this.ssr)==null||f.dispose(),this.ssr=null,s.ssr!=="off"){const[r,u]=c(s.ssr==="half"?.5:1);this.ssr=new O2(r,u,s.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new W2(o,t),this.comp?this.comp.resize(o,t):this.comp=new B2(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,s){const n=this.renderer,a=this.settings();for(const f of this.preRender)f(n,o,t);this.camera=t,Ft.uExpTex.value=this.exposure.texture,n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const c=this.sceneRT.depthTexture,l=this.sceneRT.textures[0],d=this.sceneRT.textures[1];let p=null;this.ao&&a.ao&&(this.ao.render(n,t,c,d),p=this.ao.rt.texture);let h=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(n,t,c,this.sun,this.sunColor,this.shaftGain)&&(h=this.shafts.rt.texture);let m=null;this.ssr&&a.reflections&&(this.ssr.render(n,t,l,c,d),m=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,l,d,p,h,m,c,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,s,a),n.setRenderTarget(null)}finishFrom(o,t,s){var l;const n=this.renderer;if(this.bloom.render(n,o,this.width,this.height),this.exposure.render(n,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const d=this.debugMat.uniforms;let p=o;d.uMode.value=0,this.debug==="ao"&&this.ao?(p=this.ao.rt.texture,d.uMode.value=0):this.debug==="shafts"&&this.shafts?(p=this.shafts.rt.texture,d.uMode.value=2,d.uScale.value=1):this.debug==="g"?(p=this.sceneRT.textures[1],d.uMode.value=2,d.uScale.value=1):this.debug==="depth"?(p=this.sceneRT.depthTexture,d.uMode.value=1):this.debug==="ssr"&&this.ssr?(p=this.ssr.rt.texture,d.uMode.value=2):this.debug==="bloom"?(p=this.bloom.output,d.uMode.value=2,d.uScale.value=1):this.debug==="hdr"&&(p=this.sceneRT.textures[0],d.uMode.value=2,d.uScale.value=.3),d.tSrc.value=p,Jo(n,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const d=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),p=d.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new l0(0,0,-1).applyQuaternion(this.camera.quaternion).dot(d)>0&&Math.abs(p.x)<.98&&Math.abs(p.y)<.98&&this.sunUV.set(p.x*.5+.5,p.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const d=this.glareWorld.clone().project(this.camera),p=this.glareWorld.clone().sub(this.camera.position),h=new l0(0,0,-1).applyQuaternion(this.camera.quaternion);p.dot(h)>0&&Math.abs(d.x)<.95&&Math.abs(d.y)<.95&&this.glareV.set(d.x*.5+.5,d.y*.5+.5,this.glareAmt)}const a=(l=this.camera)==null?void 0:l.position,c=a&&s.time==="midday"&&s.tone==="filmic"&&this.fixedExposure===null?1-ee.smoothstep(Math.hypot(a.x+151.8,a.z-58.4),3.1,7):0;this.comp.finish(n,o,this.bloom.output,this.exposure.texture,{court:c,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:s.exposure+this.viewEV,bodycam:s.bodycam,sharp:s.sharpness,grain:s.grain?.019:0,time:t.time,tone:s.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const s=this.renderer,n=this.settings();for(const m of this.preRender)m(s,o,t);s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const a=this.sceneRT.depthTexture,c=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let d=null;this.ao&&n.ao&&(this.ao.render(s,t,a,l),d=this.ao.rt.texture);let p=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(s,t,a,this.sun,this.sunColor,this.shaftGain)&&(p=this.shafts.rt.texture);let h=null;return this.ssr&&n.reflections&&(this.ssr.render(s,t,c,a,l),h=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,c,l,d,p,h,a,t,this.shaftRes()),this.comp.merged.texture}}const ns=Math.PI/180;function X2(e,o,t){const n=e.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*n)%360,c=(357.528+.9856003*n)%360*ns,l=(a+1.915*Math.sin(c)+.02*Math.sin(2*c))*ns,d=(23.439-4e-7*n)*ns,p=Math.asin(Math.sin(d)*Math.sin(l)),h=Math.atan2(Math.cos(d)*Math.sin(l),Math.cos(l)),f=((280.46061837+360.98564736629*n)%360+t)*ns-h,r=o*ns,u=Math.sin(r)*Math.sin(p)+Math.cos(r)*Math.cos(p)*Math.cos(f),i=Math.asin(u),g=Math.atan2(Math.sin(f),Math.cos(f)*Math.sin(r)-Math.tan(p)*Math.cos(r))+Math.PI;return{elevation:i/ns,azimuth:(g/ns%360+360)%360}}function Z2(e){const o=e.elevation*ns,t=e.azimuth*ns;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function K2(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*ns)+.15*Math.pow(o+3.885,-1.253)),n=[.115,.17,.27].map(c=>Math.exp(-c*t)),a=Math.max(...n);return[n[0]/a,n[1]/a,n[2]/a]}const J2={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Pn={el:NaN,az:NaN},Rs={el:NaN,az:NaN};function _c(e){const o=J2[e],t=X2(new Date(o.when),b2,y2);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(Rs.el)&&Number.isFinite(Rs.az)&&(t.elevation=Rs.el,t.azimuth=Rs.az),Number.isFinite(Pn.el)&&(t.elevation=Pn.el),Number.isFinite(Pn.az)&&(t.azimuth=Pn.az);const s=Z2(t),n=new l0(s[0],s[1],s[2]).normalize(),a=K2(e==="golden"?Math.min(t.elevation,Ft.uSkyWarm.value>0?5.5:8.5):t.elevation),c=new Tt(a[0],a[1],a[2]);return Ft.uSunDir.value.copy(n),Ft.uSunColor.value.copy(c),Ft.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),Ft.uSkyHorizon.value.setRGB(...o.horizon),Ft.uSkyMid.value.setRGB(...o.mid),Ft.uSkyZenith.value.setRGB(...o.zenith),Ft.uSkyGlow.value.setRGB(...o.glow),Ft.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:n,colour:c}}const Q2=`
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
}`,tl=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Cc=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Q2}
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
}`;function Lc(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const s=e?Cc:Cc.replace("layout(location = 1) out highp vec4 gNormal;","");return new fc({vertexShader:tl,fragmentShader:s,defines:t,uniforms:{uSunDir:Ft.uSunDir,uSunColor:Ft.uSunColor,uSkyHorizon:Ft.uSkyHorizon,uSkyMid:Ft.uSkyMid,uSkyGain:e?Ft.uSkyGain:{value:1},uExpTex:Ft.uExpTex,uSkyZenith:Ft.uSkyZenith,uSkyGlow:Ft.uSkyGlow,uSkyGround:Ft.uSkyGround,uSkyWarm:Ft.uSkyWarm,uDisc:{value:60}},side:ki,depthWrite:!1,depthTest:!1,toneMapped:!1})}class el{constructor(o){ot(this,"dome");ot(this,"cubeRT");ot(this,"cubeCam");ot(this,"capScene",new lc);ot(this,"pmrem");ot(this,"envRT",null);this.renderer=o;const t=new Lo(1,3);this.dome=new Xt(t,Lc(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const s=new Xt(t,Lc(!1,!1));s.frustumCulled=!1,this.capScene.add(s),this.cubeRT=new Mi(128,{type:na,generateMipmaps:!1}),this.cubeCam=new Si(.1,10,this.cubeRT),this.pmrem=new zi(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Ut{constructor(){ot(this,"pos",[]);ot(this,"nor",[]);ot(this,"uv",[]);ot(this,"idx",[]);ot(this,"seeds",[]);ot(this,"seed",0);ot(this,"extra",{});ot(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,s,n,a){const c=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(s,n),this.seeds.push(this.seed);for(const l of Object.keys(this.extra)){const d=this.extraSize[l],p=a&&a[l]?a[l]:new Array(d).fill(0);for(let h=0;h<d;h++)this.extra[l].push(p[h])}return c}tri(o,t,s){this.idx.push(o,t,s)}quad(o,t,s,n,a=0,c=0,l){const d=Cn(o,t,n),p=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),h=Math.hypot(n[0]-o[0],n[1]-o[1],n[2]-o[2]),m=this.vertex(o,d,a,c,l),f=this.vertex(t,d,a+p,c,l),r=this.vertex(s,d,a+p,c+h,l),u=this.vertex(n,d,a,c+h,l);this.tri(m,f,r),this.tri(m,r,u)}quadUV(o,t,s,n,a,c,l,d){const p=Cn(o,t,n),h=this.vertex(o,p,a[0],a[1]),m=this.vertex(t,p,c[0],c[1]),f=this.vertex(s,p,l[0],l[1]),r=this.vertex(n,p,d[0],d[1]);this.tri(h,m,f),this.tri(h,f,r)}box(o,t,s,n,a,c){this.quad([o,t,c],[n,t,c],[n,a,c],[o,a,c],o,t),this.quad([n,t,s],[o,t,s],[o,a,s],[n,a,s],-n,t),this.quad([n,t,c],[n,t,s],[n,a,s],[n,a,c],c,t),this.quad([o,t,s],[o,t,c],[o,a,c],[o,a,s],-s,t),this.quad([o,a,c],[n,a,c],[n,a,s],[o,a,s],o,-c),this.quad([o,t,s],[n,t,s],[n,t,c],[o,t,c],o,s)}obox(o,t,s,n,a,c,l,d){const p=-n,h=s,m=a/2,f=c/2,r=(v,S)=>[o+s*v+p*S,t+n*v+h*S],u=r(-m,-f),i=r(m,-f),g=r(m,f),x=r(-m,f),w=(v,S)=>this.quad([v[0],l,v[1]],[S[0],l,S[1]],[S[0],d,S[1]],[v[0],d,v[1]],0,l);w(i,u),w(g,i),w(x,g),w(u,x),this.quad([u[0],d,u[1]],[x[0],d,x[1]],[g[0],d,g[1]],[i[0],d,i[1]],0,0)}horizontal(o,t,s=!0,n,a=[]){const c=[...o];for(const f of a)c.push(...f);const l=o.map(f=>new _e(f[0],f[1])),d=a.map(f=>f.map(r=>new _e(r[0],r[1]))),p=m1.triangulateShape(l,d),h=s?[0,1,0]:[0,-1,0],m=this.vertexCount;for(const f of c){const r=n?n(f[0],f[1]):[f[0],f[1]];this.vertex([f[0],t,f[1]],h,r[0],r[1])}for(const f of p){const r=c[f[0]],u=c[f[1]],i=c[f[2]];(u[0]-r[0])*(i[1]-r[1])-(u[1]-r[1])*(i[0]-r[0])<0===s?this.tri(m+f[0],m+f[1],m+f[2]):this.tri(m+f[0],m+f[2],m+f[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const s of o.idx)this.idx.push(s+t)}build(){const o=new Vo;o.setAttribute("position",new Pe(this.pos,3)),o.setAttribute("normal",new Pe(this.nor,3)),o.setAttribute("uv",new Pe(this.uv,2)),o.setAttribute("aSeed",new Pe(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new Pe(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new vr(this.idx,1):new gr(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function Cn(e,o,t){const s=o[0]-e[0],n=o[1]-e[1],a=o[2]-e[2],c=t[0]-e[0],l=t[1]-e[1],d=t[2]-e[2];let p=n*d-a*l,h=a*c-s*d,m=s*l-n*c;const f=Math.hypot(p,h,m)||1;return p/=f,h/=f,m/=f,[p,h,m]}const ol=`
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
`,sl=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,nl=`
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
      vec2 origin = vec2(${Ls.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${Ls.axis.along.join(",")}));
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
`;function It(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new Pi({...o,clearcoat:1}):new Ai(o);return t.shadowSide=Co,t.onBeforeCompile=s=>{if(s.uniforms.uTime=Ft.uTime,s.uniforms.uWind=Ft.uWind,s.uniforms.uSunDir=Ft.uSunDir,s.uniforms.uSunColor=Ft.uSunColor,s.uniforms.uBounce=Ft.uBounce,s.uniforms.uProbeOn=Ft.uProbeOn,s.uniforms.uProbeA=Ft.uProbeA,s.uniforms.uProbeB=Ft.uProbeB,s.uniforms.uProbeC=Ft.uProbeC,s.uniforms.uProbeD=Ft.uProbeD,s.uniforms.uProbeOrigin=Ft.uProbeOrigin,s.uniforms.uProbeSize=Ft.uProbeSize,s.uniforms.uPcss=Ft.uPcss,s.uniforms.uFlash=Ft.uFlash,s.uniforms.uCoverA=Ft.uCoverA,s.uniforms.uCoverB=Ft.uCoverB,s.uniforms.uGroundBounce=Ft.uGroundBounce,s.uniforms.uSkyWarm=Ft.uSkyWarm,e.uniforms)for(const p of Object.keys(e.uniforms))s.uniforms[p]=e.uniforms[p];s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${sl}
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
${ol}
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
      #endif`);const c=e.key==="stucco"||e.key==="stuccoWarm"?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",d=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+nl;n=n.replace("#include <lights_fragment_maps>",c?`#define ${c}
`+d:d),n=n.replace("#include <opaque_fragment>",`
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),s.fragmentShader=n},t.customProgramCacheKey=()=>e.key,t}function vt(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Fs(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function k(e,o,t){return o+(t-o)*e()}function Lt(e,o,t){const[s,n]=ce(e,o);return new l0(s,t,n)}const de=e=>[e.x,e.y,e.z];function _0(e,o,t,s,n=s,a=6){const c=t.clone().sub(o).normalize(),l=c.clone().cross(Math.abs(c.y)>.9?new l0(1,0,0):new l0(0,1,0)).normalize(),d=c.clone().cross(l),p=h=>l.clone().multiplyScalar(Math.cos(h*2*Math.PI/a)).addScaledVector(d,Math.sin(h*2*Math.PI/a));for(let h=0;h<a;h++){const m=p(h),f=p(h+1);if(a>=6&&s>=.01)for(const[r,u,i]of[[o,s,-1],[t,n,1]]){const g=de(c.clone().multiplyScalar(i)),x=e.vertex(de(r),g,0,0),w=v=>e.vertex(de(r.clone().addScaledVector(v,u)),g,v.dot(l)*u,v.dot(d)*u);e.tri(x,w(i>0?m:f),w(i>0?f:m))}e.quad(de(o.clone().addScaledVector(m,s)),de(o.clone().addScaledVector(f,s)),de(t.clone().addScaledVector(f,n)),de(t.clone().addScaledVector(m,n)))}}const Ms=(e,o,t)=>new l0(o*Math.cos(e),t,o*Math.sin(e));function la(e,o,t,s){function n(d,p,h){t(d,p,.005,.0015,3);const m=e()*.5;for(let f=0;f<11;f++){const r=f*2.4+p.x*.9,u=f%2===0||o>=.75,i=.06+e()*.085,g=.023+e()*.025,x=.035+e()*.086,w=.045+e()*.075,v=m+.18*e();u&&s(d.clone().lerp(p,f/10),r,i,g,x,w,v)}if(h&&e()<.34)for(let f=0;f<6;f++)s(p,f*1.047,.044,.03,.055+e()*.029,.025,h)}function a(d,p,h,m,f=0){for(let r=0;r<8;r++){const u=r*2.4+p,i=d.clone().add(Ms(u,m*.58,h*(.34+e()*.31)));t(d,i,.017,.006,5);for(let g=0;g<5;g++){const x=u+g*.91-1.82,w=i.clone().add(Ms(x,m*(.34+e()*.45),h*(.08+e()*.35)));n(i,w,f)}}}function c(d,p,h,m){t(d,p,.026,.017),t(p,h,.018,.009);for(let f=0;f<8;f++){const r=h.clone().lerp(p,e()**2),u=r.clone().add(Ms(2.4*f,.19+e()*.24,e()*.45-.12));t(r,u,.009,.004,4);for(let i=0;i<4;i++)n(u,u.clone().add(Ms(i*1.57,.12+e()*.15,e()*.43-.22)),m)}}function l(d,p,h){t(d,p,.133,.085,9);for(const m of h)t(p,m,.078,.051,9);for(let m=0;m<13;m++){const f=h[m%h.length],r=f.clone().add(Ms(m*2.4,.23+e()*.23,.04+e()*.2)),u=r.clone().add(Ms(m*2.4+.38,.39+e()*.64,.11+e()*.84));t(f,r,.042,.03),t(r,u,.03,.013);for(let i=0;i<12;i++){const g=u.clone().add(Ms(i*2.4,.52,e()*.83-.31));t(u,g,.014,.004,4);for(let x=0;x<6;x++)n(g,g.clone().add(Ms(x,.28,e()*.55-.26)),0)}}}return{climber:c,shrub:a,tree:l}}const Bc=new l0(0,1,0),S1=(e,o,t)=>new l0(o*Math.cos(e),t,o*Math.sin(e));function al(e,o){const t=new Mo;t.name="W1-planting";let s=vt(3090);const n=new Ut,a=new Ut,c=new Ut;function l(g,x,w,v,S,y,z,b=2){const M=S1(x+Math.PI/2,1,0),P=S1(x,w,S);n.seed=z;const I=M.clone().multiplyScalar(8e-4);let E=[g.clone().sub(I),g,g.clone().add(I)];for(let q=1;q<=b;q++){const A=q/b,T=g.clone().addScaledVector(P,A).addScaledVector(Bc,-y*A*A),D=v*(.035+.965*Math.sin(A*Math.PI)**.64),G=T.clone().addScaledVector(Bc,-.24*D),C=[G.clone().addScaledVector(M,-D),T,G.clone().addScaledVector(M,D)];for(let R=0;R<2;R++)n.quadUV(de(E[R]),de(C[R]),de(C[R+1]),de(E[R+1]),[R/2,(q-1)/b],[R/2,A],[(R+1)/2,A],[(R+1)/2,(q-1)/b]);E=C}}const{climber:d,shrub:p,tree:h}=la(()=>s(),o,(g,x,w,v,S)=>{if(_0(a,g,x,Math.max(w,.007),Math.max(v,.0035),S),S===5&&g.y<.69)for(let y=1;y<=6;y++)l(g.clone().lerp(x,y/7),y*2.4+x.z,.118,.052,.095,.064,.29)},(g,x,w,v,S,y,z)=>{const b=z>.7?.93:g.y>1.55?1.57:1.17;l(g,x,w*b,v*b,S,y*b,z)});for(let g=11.82;g<25.6;g+=.245+s()*.1)p(Lt(g,-1.31,.678),g,.59+.19*s(),.22);s=vt(4094428816);for(const[g,x,w]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const v=Lt(g,-1.76,.67);for(let S=-2;S<=2;S++){const y=v.clone().lerp(Lt(g+S*.38,-1.68,.69+x),.62),z=Lt(g+S*.43,-1.73+s()*.14,.67+x+s()*.37);d(v,y,z,w)}}s=vt(3092);for(let g=-3;g<=3;g++)d(Lt(28.25,-1.76,.68),Lt(28.25+g*.18,-1.8,1.46),Lt(28.25+g*.41,-1.69,1.87+.17*s()),.91);s=vt(3685289768);for(const g of[19.13,23.93,24.33]){const x=Lt(g,-1.4,1.43+s()*.35);_0(a,Lt(g+.09,-1.39,.67),x,.038,.023);for(let w=0;w<23;w++)l(x,w*2.4,.3+s()*.25,.078,.26+s()*.48,.14+w*.04,.735,8)}s=vt(687629809);const m=Lt(7.5,-2.03,2.36);_0(c,Lt(7.26,-1.85,1.37),m,.165,.121,9);for(let g=0;g<17;g++){const x=g*2.4,w=m.clone().add(S1(x,.48,.71-g*.056));_0(a,m,w,.026,.015);for(let v=-8;v<=8;v++)l(w,x+v*.123,.69-.003*v*v,.047,.75-g*.044,.25+s()*.31,.33+s()*.29,4)}s=vt(2770714907);for(let g=6.57;g<8.82;g+=.31)p(Lt(g,-1.3,1.38),g,.19,.24,.81);s=vt(724199201);const f=Lt(11.84,-1.65,1.31);_0(c,Lt(11.82,-1.54,.684),f,.14,.109,9);for(let g=0;g<19;g++){const x=g*2.4,w=.63+.15*s(),v=.95-.032*g;let S=f;for(let y=1;y<=20;y++){const z=y/20,b=f.clone().add(S1(x,w*z,v*z-.38*z*z));if(_0(a,S,b,.009,.007,3),y>=3)for(const M of[-1,1])l(b,x+M*1.12,.176*Math.sin(z*2.99),.011,.088,.045,.24);S=b}}s=vt(1164211280);for(const g of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])p(Lt(g,-1.53,.68),g,(g<14?1.51:.91)+.39*s(),.35,g<13?.81:.91);s=vt(3090);for(const g of[12.03,12.57,13.07,13.62,14.07])p(Lt(g,-1.43,.68),g,1.39+s()*.38,.29);s=vt(1925033327);const r=Lt(13.43,2.26,2.57);h(Lt(13.75,2.33,0),r,[Lt(13.04,2.37,3.15),Lt(13.79,2.13,2.96),Lt(13.39,1.76,3.34)]);const u=It({key:"W1-garden",translucency:!0,surface:`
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
}`});u.side=Co;const i=new Xt(n.build(),u);i.name="W1-garden",i.castShadow=i.receiveShadow=!0,t.add(i);for(const[g,x,w]of[["W1-bark",a,e.bark],["W1-palmBark",c,e.palmBark]]){const v=new Xt(x.build(),w);v.name=g,v.castShadow=v.receiveShadow=!0,t.add(v)}return t.userData.dispose=()=>{t.removeFromParent();for(const g of t.children)g instanceof Xt&&g.geometry.dispose();u.dispose()},t}const Y1=Qt(ce(0,0),[22.77,45.73]),Js=(e,o=0)=>n0(Y1,e,-o);function As(e,o){const[t,s]=Et(Y1,e,o);return[t,-s]}const Ts=e=>.85-.04*Ne((e-2)/42,0,1),ys=[1.35,2.8],Ln=ys[0]-.38,X1=e=>{const o=Ne((1.56-e)/.56,0,1);return ys[0]-(ys[0]-Ln)*o*o},Er=(e,o)=>ge(e)-.39*Ne((o-1)/4.3,0,1);function cl(e,o){const[t,s]=As(e,o);if(!(t<-2||t>53||s<-2.4||s>10.5)){if(t>44){const[n,a]=ia(e,o);if(n>=X1(a)&&n<=ys[1]&&a>=1&&a<=5.3)return Er(n,a);if(n<=0&&Math.abs(a)<=1)return Ts(t)}if(s<=1.85||Eo(e,o)[0]<=2&&t<2)return Ts(t)}}function rl(e,o){const[t,s]=As(e,o);if(t<-1.45||t>53||s<-1.83||s>10.5)return!1;if(t<47.75&&s<1.72)return!0;if(t<2){const[c,l]=Eo(e,o);return c<2.35&&Math.abs(l)<.77}if(t<44)return!1;const[n,a]=ia(e,o);return n<=.05&&Math.abs(a)<.76||n>X1(a)+.2&&n<ys[1]-.2&&a>.65&&a<5.05}const ps=.5,Ns=Xo.steps.end+.65;function il(e,o){const t=[],s=([T,D],G)=>[T,G,D],n=(T,D,G)=>s(n0(e,T,D),G),a=(T,D,G)=>s(n0(o,T,D),G),c=Xo.steps.width/2,l=Xo.steps.risers[0],d=Xo.steps.end,p=yn.planter.ring,h=s(p[5],0),m=s(p[4],0),f=s(p[3],0),r=n(l,-c,0),u=n(d,-c,ps),i=n(Ns,-c,ps),g=n(Ns,c,ps),x=a(ne.end,ne.across[1],ps),w=a(ne.end,1.05,ps),v=[-139.4,ps,99.8],S=[-141.1,0,99.8],y=n(Ns+1.6,-c,0),z=(T,D,G,C)=>t.push([T,D,G],[T,G,C]);z(r,u,v,h),t.push([h,v,m],[m,v,f]),t.push([f,v,w]),z(u,i,S,v),t.push([i,y,S],[S,w,v]);const b=s(as(Ce,-1),ge(Ce)),M=34.18,P=s(as(M,-1),ge(M)),I=s(as(M,-1.45),0);t.push([S,b,w],[S,I,b],[b,I,P]),z(f,w,x,a(.62,ne.across[1],0));const E=n(d,c,ps),q=n(Ns,1.6,0);z(u,E,g,i),z(i,g,n(Ns+1.6,c,0),y),z(E,g,q,n(l,c,0)),t.push([g,q,n(Ns+1.6,c,0)]);const A=t.map(([T,D,G])=>{const C=D[0]-T[0],R=D[2]-T[2],W=G[0]-T[0],L=G[2]-T[2],_=C*L-R*W,N=D[1]-T[1],H=G[1]-T[1],F=(R*H-N*L)/_,U=(N*W-C*H)/_,O=Math.hypot(F,1,U),o0=[F/O,1/O,U/O];return{a:T,b:D,c:G,dx:C,dz:R,ex:W,ez:L,det:_,normal:o0}});return{height(T,D){if(!(T<-146||T>-135||D<87||D>102))for(const{a:G,b:C,c:R,dx:W,dz:L,ex:_,ez:N,det:H}of A){const F=((T-G[0])*N-(D-G[2])*_)/H,U=((D-G[2])*W-(T-G[0])*L)/H;if(F>=-1e-8&&U>=-1e-8&&F+U<=1+1e-8)return(1-F-U)*G[1]+F*C[1]+U*R[1]}},draw(T){for(const{a:D,b:G,c:C,det:R,normal:W}of A){const L=_=>T.vertex(_,W,_[0],_[2]);T.tri(L(D),L(R<0?G:C),L(R<0?C:G))}}}}const B1=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],ll=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],fl=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],hl=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Dr=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],dl=ll;function jc(e){const[o,t,s,n]=pc(e);return(a,c,l=0)=>{if(a<o-l||a>s+l||c<t-l||c>n+l)return!1;if(We(a,c,e))return!0;if(l>0){for(let d=0,p=e.length-1;d<e.length;p=d++)if(uc(a,c,...e[p],...e[d])<l)return!0}return!1}}function qr(e){const o=e.water,t=m1.area(o.map(([n,a])=>new _e(n,a)));if(!Number.isFinite(t)||!t||o.some(([n,a],c)=>{const[l,d]=o[(c+1)%o.length],[p,h]=o[(c+2)%o.length];return l===n&&d===a||p===n&&h===a}))throw Error("Invalid water outline: "+e.id);const s=t<0?[...o].reverse():o;return{...e,water:s,wet:jc(s),apron:jc(e.deck)}}const fa=qr({id:"north",centre:[-176.66,20.09],water:dl,deck:fl,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),ha=qr({id:"middle",centre:[-128.57,91.95],water:hl,deck:Dr,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),ul=fa.wet,pl=ha.wet;function Ya(e,o){return fa.apron(e,o)||ha.apron(e,o)}function Rr(e){function o(s,n){e.beginPath();for(const[a,c]of s)e.lineTo(a,c);e.closePath(),e.fillStyle=n,e.fill()}function t(s,n){e.strokeStyle=n,e.lineWidth=s,e.stroke()}return{draw:o,edge:t}}function ml(e,{deck:o,water:t}){e.save();const{draw:s,edge:n}=Rr(e);s(o,"#00ff00"),n(.08,"rgba(0,255,115,0.29)"),s(t,"#ffff00"),n(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let a=0;a<8;a++)n(.72+a*.03,"#00000e");e.restore()}let ka;const Gr=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function Wr(){if(ka)return ka;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:s,edge:n}=Rr(o);for(const[c,l,d,p]of[[0,-189,8,fa],[1024,-141,80,ha]]){if(o.save(),o.beginPath(),o.rect(c,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,c-l*t,-d*t),o.lineJoin="round",!c){const h=bc.surfaces.find(m=>m.id==="north-pool-lawn");s(h.outline,"#004000");for(const m of bc.surfaces)if(m.finish==="crazy-paving"){m.outline&&s(m.outline,"#400000");for(const f of m.lines??[]){o.beginPath();for(const[r,u]of f)o.lineTo(r,u);n(m.width,"#400000")}}}ml(o,p),o.restore()}const a=new v1(e);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=r1,ka=a,a}const[Pa,Fc]=Je.gateway.points,Kn=Qt(Je.lane.from,[Je.lane.to[0]-Je.lane.from[0],Je.lane.to[1]-Je.lane.from[1]]),a1=Qt(Pa,[Fc[0]-Pa[0],Fc[1]-Pa[1]]),_r=-Et(a1,Kn.ox,Kn.oz)[1]/(a1.cx*Kn.ax+a1.cz*Kn.az),je=Qt(n0(Kn,_r,0),[a1.cx,a1.cz]),Vt=Qt(no.foot,[no.toward[0]-no.foot[0],no.toward[1]-no.foot[1]]),Jt=.6,so=no.end,io=no.risers,{foot:Aa,toward:Nc}=Xo.steps,x1=Qt(Aa,[Nc[0]-Aa[0],Nc[1]-Aa[1]]),Be=Qt(Ls.axis.origin,Ls.axis.along),wc={id:"elena-south",name:"Calle Elena (south)",pts:[Ls.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Io=Qt(ne.foot,[ne.toward[0]-ne.foot[0],ne.toward[1]-ne.foot[1]]),Cr=il(x1,Io),xc=15.8,_n=[-154.45,99.4],Z1=n0(Io,xc,0),Te=Qt(_n,[Z1[0]-_n[0],Z1[1]-_n[1]]),bo=Math.hypot(Z1[0]-_n[0],Z1[1]-_n[1]),Lr={id:"eva-west",name:"Calle Eva",pts:[wc.pts[3],ne.foot,n0(Io,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Br={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],_n],hw:.85,front:2.3,walk:[0,99],kind:2},Wo=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[Je.lane.from,Je.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},wc,Br,Lr],wt=Qt(Ke.frame.origin,Ke.frame.along),wo=Ke.frame.length,Ct=Ke.frame.halfWidth,gt=Ke.level.rise,gs=gt+2.65,Yo=.087,d1=.94,rn=.94,Bn=Ke.doors.map(e=>{const o=Math.max(e.along,Ke.level.rampLength+rn+.26+e.width/2),t=e.width/2+.26+rn/2;return{...e,along:o,bays:[o-t,o+t]}});function Xa(e,o,t=0){return Math.abs(o)<=Ct+d1-t&&Bn.some(s=>s.side*o>0&&s.bays.some(n=>Math.abs(n-e)<rn/2-t))}const z1=On.points.map(([e,o])=>Et(wt,e,o)),Ie={a0:wo,a1:(z1[0][0]+z1[1][0])/2,hw:Math.abs(z1[0][1]-z1[1][1])/2},vl={a0:-1.6},He={a0:Ie.a1,a1:Ie.a1+5,hw:1.7,path:.95},Ge=Qt([-170.75,68.45],[.3,.954]),Go=1.15,ro=7.4,ve=1.45,Bo=Jt+2.85,Za=[-176.66,20.09],Ka=[-128.57,91.95],gl=-.16,Zt={x0:-185,x1:-168.3,z0:10.6,z1:29.4},co=[{id:"walk-apron",f:wt,a0:vl.a0,a1:.02,c0:-Ct,c1:Ct,kind:1,y:0},{id:"walkway",f:wt,a0:0,a1:wo,c0:-Ct,c1:Ct,kind:2,y:gt},{id:"walk-court",f:wt,a0:Ie.a0,a1:Ie.a1,c0:-Ie.hw,c1:Ie.hw,kind:2,y:gt},{id:"miguel",f:Ge,a0:0,a1:ro,c0:-ve,c1:ve,kind:2,y:Jt},{id:"junction",f:Qt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:wt,a0:He.a0,a1:He.a1-.5,c0:-.95,c1:He.path,kind:1,y:gt},{id:"miguel-return",f:Te,a0:-.25,a1:bo,c0:-1.27,c1:1.27,kind:2,y:Jt}];function wl(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:s,risers:n}=Ke.level;return o>t[0]?Math.min(1,e/s)*gt:gt*n.filter(a=>e>=a).length/n.length}function xl(e,o){return e<0?0:e>=ne.end?.5+(Jt-.5)*Math.min(1,(e-ne.end)/(xc-ne.end)):o>=ne.across[0]&&o<=ne.across[1]?.5*ne.risers.filter(t=>e>=t).length/ne.risers.length:.5*e/ne.end}function jr(e,o){const t=i2(e,o);if(t!==void 0)return t;const s=Oi(e,o);if(s!==void 0)return s;const n=u2(e,o);if(n!==void 0)return n;const a=cl(e,o);if(a!==void 0)return a;const[c,l]=Et(wt,e,o);if(c>=0&&c<=wo&&Math.abs(l)<=Ct)return wl(c,l);if(Xa(c,l))return gt+Yo;if(c>wo&&c<=Ie.a1&&Math.abs(l)<=Ie.hw||c>Ie.a1&&c<=He.a1+.3&&Math.abs(l)<=He.hw+.3)return gt;const[d,p]=Et(x1,e,o);if(d>=0&&d<=Xo.steps.end&&Math.abs(p)<=Xo.steps.width/2)return ps*Xo.steps.risers.filter(v=>d>=v).length/Xo.steps.count;const h=Cr.height(e,o);if(h!==void 0)return h;const[m,f]=Et(Vt,e,o);if(m>0&&Math.abs(f)<2.2)return m>=so?Jt:f>=no.across[0]?Jt*io.filter(v=>m>=v).length/io.length:Jt*m/so;const[r,u]=Et(Io,e,o);if(r>=0&&r<xc+1.1&&Math.abs(u)<1.1)return xl(r,u);const[i,g]=Et(Te,e,o);if(i>-.5&&i<=bo&&Math.abs(g)<1.4)return Jt;const[x,w]=Et(Ge,e,o);return x>-1&&x<ro+1&&Math.abs(w)<2||Cs(Br,e,o).d<2?Jt:0}function Cs(e,o,t){let s={d:1/0,s:0,side:0},n=0;for(let a=0;a+1<e.pts.length;a++){const c=e.pts[a],l=e.pts[a+1],d=l[0]-c[0],p=l[1]-c[1],h=Math.hypot(d,p);let m=((o-c[0])*d+(t-c[1])*p)/(h*h);m=Math.max(0,Math.min(1,m));const f=c[0]+d*m,r=c[1]+p*m,u=Math.hypot(o-f,t-r);u<s.d&&(s={d:u,s:n+m*h,side:Math.sign(d*(t-c[1])-p*(o-c[0]))}),n+=h}return s}function vo(e,o,t,s=0){const[n,a]=Et(e.f,o,t);return n>=e.a0-s&&n<=e.a1+s&&a>=e.c0-s&&a<=e.c1+s}function ye(e,o,t,s,n){return[n0(e,o,s),n0(e,t,s),n0(e,t,n),n0(e,o,n)]}function bl(e,o){const t=[];for(let s=0;s+1<e.pts.length;s++){const n=e.pts[s],a=e.pts[s+1],c=a[0]-n[0],l=a[1]-n[1],d=Math.hypot(c,l),p=c/d,h=l/d,m=-h*o,f=p*o,r=.02;if(t.push([[n[0]-p*r+m,n[1]-h*r+f],[a[0]+p*r+m,a[1]+h*r+f],[a[0]+p*r-m,a[1]+h*r-f],[n[0]-p*r-m,n[1]-h*r-f]]),s>0){const u=[];for(let i=0;i<16;i++){const g=i/16*Math.PI*2;u.push([n[0]+Math.cos(g)*o,n[1]+Math.sin(g)*o])}t.push(u)}}return t}function ao(e,o,t,s){const n=o.map(([a,c,l])=>[a,s??c-t,l]);if(n.some((a,c)=>!(a[1]<o[c][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(n[3],n[2],n[1],n[0]);for(let a=0;a<4;a++){const c=(a+1)%4;e.quad(n[a],n[c],o[c],o[a])}}function jn(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let m=1;m<=t;m++){const f=o[m-1],r=o[m];for(let u=0;u<4;u++){const i=(u+1)%4;e.quad(f[u],f[i],r[i],r[u])}}const[s,n,a,c]=o[0];e.quad(c,a,n,s);const[l,d,p,h]=o[t];e.quad(l,d,p,h)}function u1(e,o){jn(e,o.map(({left:t,right:s,base:n,top:a})=>{if(!(a>n)||t[0]===s[0]&&t[1]===s[1])throw Error("Wall needs positive height and width");return[[t[0],n,t[1]],[t[0],a,t[1]],[s[0],a,s[1]],[s[0],n,s[1]]]}))}function Ja(e,o,t,s,n,a=[]){if(!(s>t))throw Error("Wall needs positive thickness");const c=[n,...a].map((m,f)=>{const r=m[0],u=m.at(-1);u&&r[0]===u[0]&&r[1]===u[1]&&(m=m.slice(0,-1));const i=fo(m);if(!i)throw Error("Empty wall contour");return i>0==(f===0)?m:[...m].reverse()}),l=([m,f],r)=>{const[u,i]=n0(o,m,r);return[u,f,i]},d=c.map(m=>m.map(([f,r])=>new _e(f,r))),p=m1.triangulateShape(d[0],d.slice(1)),h=c.flat();for(const m of[-1,1]){const f=e.vertexCount,r=[o.cx*m,0,o.cz*m];for(const u of h)e.vertex(l(u,m<0?t:s),r,...u);for(const[u,i,g]of p)m>0?e.tri(f+u,f+i,f+g):e.tri(f+u,f+g,f+i)}for(const m of c)m.forEach((f,r)=>{const u=m[(r+1)%m.length];e.quad(l(f,t),l(u,t),l(u,s),l(f,s))})}const yl=()=>It({key:"eva-mat",surface:`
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
}`}),Ml=()=>It({key:"eva-cover",surface:`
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
}`});function Fr(e,o,t){const s=vt(2708),n=e(It({key:"eva-leaf",params:{side:Co},translucency:!0,surface:`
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
}`})),a=e(o.bark),c=new l0(0,1,0),l=M=>M.toArray();function d(M,P,I,E=I*.65){E=Math.max(E,.0035);const q=P.clone().sub(M).normalize(),A=q.clone().cross(Math.abs(q.y)>.96?new l0(1,0,0):c).normalize(),T=q.clone().cross(A),D=I>.036?8:3;let G=M.clone().addScaledVector(A,I),C=P.clone().addScaledVector(A,E);for(let R=1;R<=D;R++){const W=Math.PI*2*R/D,L=A.clone().multiplyScalar(Math.cos(W)).addScaledVector(T,Math.sin(W)),_=M.clone().addScaledVector(L,I),N=P.clone().addScaledVector(L,E);a.quad(l(G),l(_),l(N),l(C)),I>.024&&(a.quad(l(M),l(_),l(_),l(G)),a.quad(l(P),l(C),l(C),l(N))),G=_,C=N}}function p(M,P,I,E,q,A=0,T=s,D=1){if(I<.001)return;const G=Math.cos(P),C=Math.sin(P),R=M.clone().add(new l0(G*I,E,C*I*D)),W=M.clone().lerp(R,.49);W.y+=I*.21,n.seed=A+T();for(const L of[-1,1]){const _=W.clone().add(new l0(C*q*L,-q*.38,-G*q*L*D)),N=M.clone().lerp(R,.81).add(new l0(C*q*L*.66,I*.08,-G*q*L*D*.66));n.quadUV(l(M),l(_),l(N),l(R),[.5,0],[.5+L*.5,.48],[.5+L*.33,.81],[.5,1])}}function h(M,P,I,E=0,q=1){const A=s()*6;for(let T=0;T<I;T++){const D=P*(.51+.6*s());p(M,A+T*2.4,D,D*(s()*1.9-.96),D*(E?.43:.24),E,s,q)}}function m(M,P,I,E,q=0){const A=a.idx.length,T=n.idx.length;for(let D=0;D<E*(.55+t*.45);D++){const G=D*2.4,C=I*Math.sqrt(s()),R=M.clone().add(new l0(Math.cos(G)*C,P*(.5+s()*.51),Math.sin(G)*C));d(M,R,.009,.003);for(let W=1;W<=3;W++)h(M.clone().lerp(R,W/3),.089+I*.13,6);q&&s()<.23&&h(R,.048,7,q)}M.x>Ln-I-.12&&M.x<ys[1]+I+.12&&M.z>1&&(a.idx.length=A,n.idx.length=T)}for(const[M,P]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let I=M;I<P;I+=.14)m(new l0(I,ge(I)+.05,1.31),.35+s()*.059,.137,9);for(let I=M+.51;I<P;I+=1.26+s()*.75)m(new l0(I,ge(I)+.05,2.1+s()*.49),.4+s()*.48,.31,18,1)}for(const[M,P]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let I=M;I<P;I+=.26)m(new l0(I,M>32?.66:ge(M)+.26,M>32?-2.067:-1.26),.46+s()*.36,.17,14,s()<.5?2:1);function f(M,P,I,E,q){const A=M.clone().add(new l0(Math.cos(P)*I,I*(.31+s()),Math.sin(P)*I));if(M.x<22?(E===3&&(A.y+=.76*I),A.z=Math.max(-1.24,Math.min(A.y<2.98?-.99:.72,A.z))):A.z=Math.max(-3.19,Math.min(-2.28,A.z)),q>.035){const T=M.clone().lerp(A,.43);T.y-=.09*I,T.x+=.11*I*Math.sin(P),d(M,T,q,q*.83),d(T,A,q*.83,q*.64)}else d(M,A,q,q*.64);if(E)for(let T=0;T<3;T++)f(A,P+T*2.1+s(),I*.66,E-1,q*.56);else{const T=M.x<22?.315:.263;for(let D=0;D<4;D++)h(M.clone().lerp(A,.25*(D+1)),T,9)}}const r=new l0(31.47,.82,-3.05),u=e(o.pot);for(let M=0;M<20;M++){const P=(I,E,q)=>[r.x+Math.cos(I*Math.PI/10)*E,q,r.z+Math.sin(I*Math.PI/10)*E];u.quad(P(M,.18,.82),P(M,.265,1.24),P(M+1,.265,1.24),P(M+1,.18,.82)),u.quad(P(M,.27,1.19),P(M,.27,1.26),P(M+1,.27,1.26),P(M+1,.27,1.19)),e(o.soil).quad(P(M,0,1.24),P(M+1,.27,1.24),P(M+1,.27,1.24),P(M,.27,1.24))}const i=new l0(31.31,2.14,-2.91);d(r,i,.042);for(let M=0;M<8;M++)f(i,M*2.4,.23+.03*M,1,.018);m(new l0(31.47,1.21,-3.05),.32,.21,14);const g=new l0(17.34,.87,-1.31),x=new l0(17.04,2.73,-1.03),w=new l0(17.37,1.63,-1.26),v=[[g,.135],[g.clone().lerp(w,.68),.111],[w,.11],[w.clone().lerp(x,.22),.099],[x,.078]];for(let M=0;M<12;M++){let P=function(I,E){const[q,A]=v[I],T=E*Math.PI/6;return l(q.clone().add(new l0(Math.cos(T)*A,0,Math.sin(T)*A)))};for(let I=1;I<v.length;I++)a.quad(P(I-1,M),P(I,M),P(I,M+1),P(I-1,M+1));a.quad(l(x),P(4,M+1),P(4,M+1),P(4,M))}for(const M of[-1,1]){const P=w.clone().lerp(x,M<0?.39:.68),I=P.clone().add(new l0(M*.24,.32,.055)),E=I.clone().add(new l0(M*.46,.43,.19));d(P,I,.069,.054),d(I,E,.057,.039),f(E,M<0?2.7:.31,.58,2,.039)}for(let M=0;M<12;M++)f(x,M*2.4,.32+s()*.2,2,.028);for(let M=0;M<6;M++)f(x,M*1.04,.73+s()*.36,3,.081);for(let M=0;M<5;M++){const P=new l0(8.97+s()*.77,.83,-2.98+s()*.5),I=P.clone().add(new l0(s()*.48-.24,1.1+s(),s()*.54-.27));d(P,I,.094,.063);for(let E=0;E<9;E++){const q=.5+M*.82+E*Math.PI+.24*s(),A=I.clone().add(new l0(Math.cos(q)*s()*.83,.32+s()*.76,Math.sin(q)*s()*.87));d(I,A,.03,.015);const T=.29+s()*.73,D=.53+s()*.91,G=.213+s()*.14;n.seed=.18+s()*.77;const C=Math.cos(q),R=Math.sin(q);for(const W of[-1,1]){let L=A,_=A.clone().add(new l0(R*.005*W,0,-C*.005*W));for(let N=1;N<=9;N++){const H=N/9,F=G*Math.pow(Math.sin(Math.PI*H),.56),U=.24*Math.sin(H*Math.PI),O=A.clone().add(new l0(C*T*H,D*H+U,R*T*H)),o0=O.clone().add(new l0(R*F*W,-F*(.35+.27*Math.sin(H*11+M)),-C*F*W)),v0=(N-1)/9;if(N===1||N===9||(E+3*M+N*2+W)%13!==0)n.quadUV(l(L),l(O),l(o0),l(_),[.5,v0],[.5,H],[.5+.5*W,H],[.5+.5*W,v0]);else{const M0=_.clone().lerp(o0,.8);n.quadUV(l(L),l(O),l(M0),l(_),[.5,v0],[.5,H],[.5+.5*W,H],[.5+.5*W,v0])}L=O,_=o0}}}}const S=vt(2706);function y(M){let P=M;const I=3+Math.floor(S()*5);for(let E=0;E<I;E++){const q=P.clone().add(new l0(S()*.13-.065,-.108,-.027));d(P,q,.008,.006);for(let A=0;A<6;A++){const T=.086+S()*.105;p(q,A*2.4+E,T,T*(S()-.72),T*.32,0,S)}P=q}}function z(M,P,I,E,q=1){const A=(D,G,C,R=0)=>h(D,G,C,R,q),T=M.clone().lerp(P,.68);M.x>33&&T.set(34.25,2.98,-2.12),T.x-=.16,d(M,T,.032),d(T,P,.024);for(let D=0;D<6;D++){const G=.28+.12*D,C=M.clone().lerp(T,G),R=D%2?1:-1,W=C.clone().add(new l0((.09+s()*.21)*R,.21+s()*.19,(M.z>0?-.06:.06)*q));for(let L=1;L<=3;L++){const _=C.clone().lerp(W,L/4),N=_.clone().add(new l0(R*(.06+.17*s()),s()*.29-.095,(M.z>0?-1:1)*.085*q));d(_,N,.005,.002),A(N,.165,6),E&&D>2&&s()<.42&&A(N,.065,6,E)}d(C,W,.009),A(W,.177,9),A(C,.126,6)}for(const D of[-1,1]){let G=P;for(let C=1;C<=12;C++){const R=P.clone().addScaledVector(I,C*D/12);R.y+=.13*Math.sin(C*.75)+.16*Math.sin(C*.49+M.x)-.095*s(),d(G,R,.014),R.z>3&&R.x>7.45&&R.x<14.2&&C%2===0&&y(R);for(let W=0;W<6;W++){const L=R.clone().add(new l0(s()*.38-.19,s()*.66-.36,(s()*.36-.18)*q));d(R,L,.004),A(L,.194,8),A(R.clone().lerp(L,.49),.154,5),E&&s()<.71&&A(L,.099,9,E)}G=R}}}for(const[M,P,I]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])z(new l0(M,ge(M),P),new l0(M,ge(M)+2.06,P-.04),new l0(M===16.63?1.34:M===22?1.02:1.81,0,0),I);z(new l0(27.6,.94,.94),new l0(27.6,2.78,.935),new l0(.78,0,0),1,.165),z(new l0(28.87,.86,-1.22),new l0(28.68,3.68,-1.19),new l0(1.49,0,0),1),z(new l0(33.73,.66,-2.05),new l0(34.33,3.38,-.89),new l0(0,0,1.32),1),z(new l0(11.27,.77,-5.43),new l0(11.24,2.67,-4.58),new l0(0,0,1.68),1),z(new l0(24.05,.63,1.69),new l0(24.09,2.74,2.16),new l0(0,0,.94),1);for(let M=32.2;M<34.1;M+=.13){const P=new l0(M,.68,-2.03);for(let I=0;I<13;I++)p(P,I*2.4,.18+s()*.21,.08+s()*.36,.019)}for(let M=16.58;M<20.63;M+=.3){const P=new l0(M,ge(16.3)+.295,-1.13);for(let I=0;I<9;I++)p(P,I*2.4,.088+s()*.15,.15+s()*.21,.012)}for(const M of[18.52,20.86]){const P=new l0(M,.65,4.1);d(P,P.clone().addScaledVector(c,2.54),.048);for(let I=0;I<10;I++)m(P.clone().addScaledVector(c,.236*I),.36,I>7?.12:.23,13)}const b=new l0(17.86,3.17,3.82);d(new l0(18,.65,3.82),b,.103,.082);for(let M=0;M<14;M++){const P=M*2.4,I=Math.cos(P),E=Math.sin(P);let q=b;for(let A=1;A<=17;A++){const T=A/17,D=b.clone().add(new l0(I*T*1.43,2.37*T-(1.1+M*.128)*T*T,E*T*1.43));d(q,D,.013*(1-T*.8));for(const G of[-1,1])p(D,P+G*1.24,.38*Math.sin(Math.PI*T)+.04,-.215*T,.032);q=D}}for(const M of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])m(new l0(M,ge(16.3)+.28,-1.25),.57+s()*.32,.146,18);for(const M of[5.81,7.19,18.76,20.64])for(let P=0;P<5;P++)m(new l0(M,ge(M)+.05,1.47+P*.125),.25+s()*.13,.092,7)}const Sl=`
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
`,[zl,k1]=Gn,kl=`
  vec2 offsetMP=wp.xz-vec2(${ft(Ps.ox)},${ft(Ps.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${ft(Ps.ax)},${ft(Ps.az)})),
               dot(offsetMP,vec2(${ft(Ps.cx)},${ft(Ps.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${ft(In.paving.along[0])} && mp.x<${ft(Gn[0].a)} &&
       mp.y>=${ft(In.paving.across[0])} && mp.y<=${ft(In.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Gn.map(({a:e,b:o,l:t,r:s,t:n,s:a})=>`
    if(mp.x>=${ft(e)} && mp.x<${ft(o)}) bounds=mix(vec2(${ft(t)},${ft(n)}),vec2(${ft(s)},${ft(a)}),(mp.x-${ft(e)})/${ft(o-e)});`).join("")}
    bool apron=mp.x>=${ft(Sa.along[0])} && mp.x<${ft(Sa.along[1])} && mp.y<${ft(Sa.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${ft(Ha.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${ft(k1.a)} && mp.x<${ft(k1.b)})
        right=mix(${ft(zl.s)},right,smoothstep(${ft(k1.a)},${ft(k1.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${ft(Ha.columns)}*pitch/(right-bounds.x),mp.x-${ft(Gn[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,Pl=new lo(wt.ox,wt.oz,wt.ax,wt.az),Nr=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Vc(e=new Tt(1,1,1),o="stucco"){return It({key:o,uniforms:{uTint:{value:e},uWalkF:{value:Pl},uStains:Ft.uStains},surface:Nr+`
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
}`})}const Vr=`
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
`;function Al(){const{risers:e,stepAcross:o}=Ke.level;return It({key:"painted",surface:Nr+Vr+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${ft(Vt.ax)},${ft(Vt.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${ft(Vt.ox)},${ft(Vt.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${ft(io[0])} : (course < 1.5 ? ${ft(io[1])} : ${ft(io[2])});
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
  vec2 axis = vec2(${ft(wt.ax)},${ft(wt.az)});
  vec2 rel = wp.xz - vec2(${ft(wt.ox)},${ft(wt.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${ft(e[1]-e[0])};
  float rise = ${ft(gt/e.length)};
  float indexStep = floor((along - ${ft(e[0])}) / pitch + .5);
  float lip = along - (${ft(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${ft(e.length)}
      && across > ${ft(o[0])} && across < ${ft(o[1])}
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
}`})}const Ur=`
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
`;function Tl(e){return It({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:Wr()}},surface:Ur+br+Ui+`
uniform vec4 uLaneA[${De.segments}]; uniform vec4 uLaneB[${De.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${De.rectangles}]; uniform vec4 uRectB[${De.rectangles}]; uniform vec4 uRectC[${De.rectangles}];
uniform vec4 uMatA[${De.mats}];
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${ft(wt.ox)},${ft(wt.oz)})) < 0.01;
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
    kind=eva.x<${ft(ie.ramp.end)} && eva.y>=${ft(ie.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${ft(ie.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${ft(xo.miguelInset)};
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
    float pitch = upperEva ? ${ft(ie.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${ft(xo.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${ft(xo.aggregate)} : 0.115;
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
  ${Sl}
  ${kl}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Il(e="terracotta"){return It({key:e,surface:Ur+`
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
}`})}function El(){return It({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Dl(){return It({key:"roof",surface:`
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
}`})}function P1(e=new Tt(.28,.14,.07),o="timber"){return It({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${ft(gt+Yo)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function Qa(e,o){return It({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function ql(){return It({key:"glass",physical:!0,surface:`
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
}`})}function Rl(){const e=It({key:"awning",surface:`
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
}`});return e.side=Co,e}function Ta(e="leaves",o=.55){const t=It({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=Co,t}function K1(e=new Tt(.2,.15,.11),o="bark"){return It({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function Gl(){return It({key:"pot",surface:`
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
}`})}function J1(e=null,o=new Tt(.78,.78,.74),t="ceramic"){return It({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Wl(){return It({key:"coping",surface:`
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
}`})}function _l(){return It({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Cl(){return It({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function Ll(){return It({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Bl({centre:e,depths:o,steps:t}){return It({key:"water",uniforms:{uBasin:{value:new lo(...e,...o)},uFlight:{value:t?new lo(...t.start,...t.forward):new lo},uBend:{value:new l0(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function jl(){return It({key:"pooltile",physical:!0,surface:`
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
}`})}function Uc(e=6){return It({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Fl(){const e=It({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=Co,e}function fn(e,o){return It({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Nl(){return It({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${ft(wt.ox)},${ft(wt.oz)});
  vec2 axis = vec2(${ft(wt.ax)},${ft(wt.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${ft(Bn.find(e=>e.side>0).bays[1])}
                          : ${ft(Bn.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${ft(Ct+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${ft(gt+Yo+.019)}) < .002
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
}`})}function Vl(){return It({key:"soilmound",surface:`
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
}`})}function Ul(e,o,t){const s=e.painted,n=e.ironBlack,a=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(n,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),jn(o(s),Array.from({length:25},(h,m)=>{const f=-5.22+m*.052,r=2.98-.4*(f+4.6)**2;return[[11.72,2.69,f],[11.72,r,f],[11.36,r,f],[11.36,2.69,f]]}));for(let h=0;h<12;h++){const m=-5.074+h*.079;t(a,11.51,11.55,m,m+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const h of[-5.66,-3.39]){t(s,11.65,11.78,h-.63,h+.63,4,5.92),t(a,11.63,11.66,h-.5,h+.5,4.1,5.72);for(let m=0;m<24;m++)t(a,11.592,11.633,h-.48,h+.48,4.11+m*.066,4.161+m*.066);t(s,11.55,11.79,h-.66,h+.66,5.73,5.85)}function c(h,m,f,r,u,i,g){const x=h-f/2,w=h+f/2,v=(z,b,M,P,I,E,q)=>t(z,b,M,m+(i>0?P:-I),m+(i>0?I:-P),r+E,r+q),S=g==="gate";S||v(e.glass,x,w,0,.035,0,u);for(const z of[x-.06,w])v(s,z,z+.06,-.012,S?.11:.122,-.04,u+.065);if(v(s,x-.09,w+.09,0,.11,u,u+.085),v(e.terracotta,x-.08,w+.08,0,.14,-.04,0),g==="grille"){for(let z=x;z<=w;z+=.106)v(n,z,z+.016,.118,.134,0,u);for(const z of[0,.19,u*.53,u-.18,u-.025])v(n,x,w,.104,.126,z,z+.024);for(const z of[x,w-.032])v(n,z,z+.032,.035,.14,0,u);v(a,h-.024,h+.024,.034,.06,0,u);return}const y=Math.ceil(f/.088);for(let z=0;z<y;z++){const b=x+z*f/y;v(z%5===1?e.timberBench:a,b,b+f/y-.003,.034,.063,.01,u)}for(const z of[x,h-.024,w-.048])v(a,z,z+.048,.06,.081,0,u);if(S){for(const z of[.01,u-.13])v(a,x,w,.064,.085,z,z+.112);v(e.brass,w-.14,w-.084,.064,.108,.89,1.04),v(e.steel,w-.22,w-.085,.106,.135,.96,.985)}else for(let z=.07;z<u-.06;z+=.06)v(a,x+.04,w-.04,.061,.09,z,z+.039)}c(12.43,-1.96,.89,.78,2.1,1,"gate"),c(6.5,3.58,.94,.77,1.92,-1,"gate"),c(19.7,4.54,1.54,.65,2,-1,"gate"),c(25.515,1.14,1,.57,2.1,-1,"gate"),c(29.245,1.92,1.05,.87,2.09,-1,"gate"),c(32.49,.61,.83,.57,2.1,-1,"gate");for(const[h,m,f]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])c(h,m,f,1.58,1.55,1,"grille");for(const[h,m,f]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])c(h,m,f,4.19,1.56,1,"shutter");for(const[h,m]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])c(h,m,1.38,4.05,1.63,-1,"shutter");for(const[h,m,f]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(s,h,m,f-.22,f+.108,6.18,6.36),t(s,h,m,f-.16,f+.045,6.36,6.47);t(s,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const h of[11.87,12.91])t(a,h,h+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const h of[29.55,31.97]){const m=h<31;t(s,m?h-.03:32,m?29.68:32.18,-1.9,-1.635,.32,1.15),t(s,m?h:32,m?29.68:h+.17,-1.86,-1.67,1.15,3.2),t(s,h-.03,h+.2,-1.9,-1.64,1.57,1.606)}jn(o(s),Array.from({length:43},(h,m)=>{const f=Math.cos(Math.PI*(1-m/42)),r=30.845+1.155*f,u=3.12-.63*(1-Math.sqrt(1-f*f));return[[r,u,-2.08],[r,3.15,-2.08],[r,3.15,-1.765],[r,u,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(s,27.19,28,.832,.875,.42,.998);for(const h of[27.19,27.94])t(s,h,h+.06,.875,1.035,.42,.998);for(const[h,m]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(s,h,m,.947,1.08,.41,.91),t(s,h,m,.932,1.08,.91,.938);t(s,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(n,31.95,32.02,-1.88,-1.21,2.95,3.006),t(n,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(n,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const h of[31.86,32.056])for(const m of[-1.44,-1.226])t(n,h,h+.02,m,m+.02,2.58,2.89);const l=Qa(new Tt(.19,.082,.054),"eva-oxide");l.name="oxidised-iron";const d=Ml();d.name="cast-lid";const p=o(d);for(let h=0;h<48;h++){let m=function(u,i){const g=29.99+Math.cos(u)*.192;return[g,ge(g)+i,-.63+Math.sin(u)*.192]};const f=h*Math.PI/24,r=(h+1)*Math.PI/24;for(const u of[1,-1]){const i=u>0?.004:-.01,g=[0,u,0],x=p.vertex([29.99,ge(29.99)+i,-.63],g,0,0),w=v=>p.vertex(m(v,i),g,.192*Math.cos(v),.192*Math.sin(v));p.tri(x,w(u>0?r:f),w(u>0?f:r))}p.quad(m(f,-.01),m(f,.004),m(r,.004),m(r,-.01))}for(const[h,m,f]of[[0,9.79,-1.06],[0,Ln,1.06],[ys[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let r=h;r<m;r+=.54){const u=Math.min(m,r+.54);t(s,r,u,f-.06,f+.06,.21,ge(r)+.114),t(s,r,u,f-.049,f+.049,ge(r)+.112,ge(r)+.124)}for(const h of[.45,26.08]){const m=ge(h);for(let f=0;f<57;f++)t(l,h-.055,h+.055,-1+f*.035,-.982+f*.035,m-.004,m+.007);for(const f of[h-.066,h+.055])t(l,f,f+.011,-1,1,m-.008,m+.008)}for(const[h,m,f]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const r=ge(h)+(h<4?.075:.007);t(l,h-f/2,h+f/2,m-f*.42,m+f*.42,r-.03,r),t(l,h-f*.46,h+f*.46,m-f*.38,m+f*.38,r,r+.004);for(let u=-5;u<=5;u++){const i=h+u*f*.075;t(l,i-.004,i+.004,m-f*.34,m+f*.34,r+.004,r+.006)}}for(const[h,m]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const f=ge(h),r=h===1.8?2.83:.61;if(t(e.ironGreen,h-.065,h+.065,m-.065,m+.065,f,f+r),t(e.lanternPane,h-.11,h+.11,m-.11,m+.11,f+r-.16,f+r+.042),t(n,h-.133,h+.133,m-.133,m+.133,f+r+.04,f+r+.086),r>1){for(let u=0;u<9;u++){const i=.18-.017*u;t(n,h-i,h+i,m-i,m+i,f+r+.086+u*.02,f+r+.106+u*.02)}t(e.steel,h-.16,h+.16,m-.02,m+.086,f+2.28,f+2.39)}}}const Hr=()=>It({key:"eva-pressed-clay",surface:Vi+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${ft(ie.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${ft(ie.face.porch)};
  bool tread=face==${ft(ie.face.tread)};
  float approach=smoothstep(${ft(ie.blendStart)},${ft(ie.end)},uv.x);
  float pitch=(porch||tread)?${ft(ie.porch.pitch)}:${ft(ie.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${ft(ie.porch.halfJoint)}:mix(${ft(ie.clay.halfJoint)},${ft(ie.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${ft(ie.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Or=()=>It({key:"eva-lime",surface:`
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
}`}),$r=()=>It({key:"eva-earth",surface:`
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
}`});function Hl(e,o=1,t=!0){const s=new Mo;s.name="W2",s.position.set(Ve.ox,0,Ve.oz),s.rotation.y=Math.atan2(-Ve.az,Ve.ax);const n=Hr(),a=Or(),c=$r(),l=new Map;function d(b){return l.has(b)||l.set(b,new Ut),l.get(b)}function p(b,M,P,I,E,q,A){d(b).box(M,q,I,P,A,E)}function h(b,M,P,I,E,q=0,A=!1){const T=[M,...Xn.filter(G=>G>M&&G<P),P];function D(G,C){return[G,ge(G)+q,C+(A?zo(G):0)]}for(let G=1;G<T.length;G++){const C=T[G-1],R=T[G];d(b).quadUV(D(C,I),D(C,E),D(R,E),D(R,I),[C,I],[C,E],[R,E],[R,I])}}let m=0;for(const b of ie.drains)h(n,m,b-ie.drainHalfWidth,-1,1),h(e.ironBlack,b-ie.drainHalfWidth,b+ie.drainHalfWidth,-1,1),m=b+ie.drainHalfWidth;h(n,m,Ce,-1,1,0,!0);const f=b=>{const[M,P]=Et(Ve,...n0(Io,ie.ramp.end,-b));return[M,.5,P]};d(n).quadUV([Ce,ge(Ce),zo(Ce)-1],[Ce,ge(Ce),zo(Ce)+1],f(1.05),f(-1.05),[Ce,-1],[Ce,1],[Ce+ie.gate-ie.ramp.end,1.05],[Ce+ie.gate-ie.ramp.end,-1.05]),h(e.lawn,0,9.9,-6,-1,.07);for(const[b,M,P]of[[0,Ln,3.6],[ys[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])h(c,b,M,1,P,.06);for(const[b,M,P]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){h(n,b,M,1,P);for(const I of[b-.11,M])p(a,I,I+.11,1.1,P,.25,ge(I)+.115)}h(n,20.78,23.61,-1.5,-1),h(n,11.45,16.3,-1.82,-1),h(n,9.9,11.45,-5.15,-1),p(a,9.79,9.9,-6,-1,.26,ge(9.9)+.12),h(c,9.9,11.45,-6,-5.15,.06),p(a,9.9,11.45,-5.25,-5.15,.26,.918),h(n,24.24,29.5,1,1.24),p(a,24.32,28.55,1.21,3.24,.3,.67);function r(b,M,P,I,E=2){p(a,b,M,P,I,0,ge((b+M)/2)+E)}r(2.9,3.12,3.6,10.1);for(const b of[6.5,10.84,15.19])r(b,b+.19,3.71,10.4,1.86);r(2.9,6.025,3.49,3.71),r(6.975,15.19,3.49,3.71),r(15.19,15.41,3.6,4.72),r(15.19,18.9,4.51,4.73),r(20.5,24.25,4.51,4.73),p(e.timber,6.025,6.975,3.58,3.67,.73,2.69),p(e.timber,18.9,20.5,4.54,4.65,.6,2.68),r(11.66,11.86,-6.35,-1.801,5.7),r(11.45,11.69,-6.2,-5.075),r(11.45,11.69,-4.125,-1.78),p(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),r(11.69,11.92,-3.52,-1.8,5.68),r(12.94,16.3,-3.52,-1.8,5.68),p(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),p(a,11.92,12.94,-3.52,-1.8,2.91,6.45),p(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),r(16.3,20.78,-3.51,-1.5,5.65),r(23.61,29.54,-3.51,-1.49,5.72),p(a,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[b,M]of[[16.3,20.78],[23.61,29.54]]){p(e.painted,b,M,-1.5,-1,0,ge(b)+.29);const I=ge(b)+.29;p(c,b+.066,M-.066,-1.5+.01,-1.078,I,I+.022),p(a,b,M,-1.078,-.992,I,I+.067);for(const E of[b,M-.066])p(a,E,E+.066,-1.5,-1.078,I,I+.067)}r(29.54,29.68,-3.51,-1.8,5.77),r(32,34.2,-3.51,-2.27,5.77),p(a,29.68,32,-3.51,-1.8,3.13,6.31);function u(b,M,P,I,E,q,A=ie.face.tread){const T=d(e.terracotta),D=[[b,q,P],[b,q,I],[M,q,I],[M,q,P]],G=D.map(([R,,W])=>[R,E,W]);T.quad(G[3],G[2],G[1],G[0]);for(let R=0;R<4;R++){const W=(R+1)%4;T.quad(G[R],G[W],D[W],D[R])}const C=d(n);C.seed=A,C.quadUV([b,q,P],[b,q,I],[M,q,I],[M,q,P],[b,P],[b,I],[M,I],[M,P]),C.seed=ie.face.lane}u(29.68,32,-3.51,-1.8,.3,.82,ie.face.porch),p(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),p(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),u(29.68,30.82,-1.57,-1.235,.68,.696),u(29.68,30.82,-1.8,-1.56,.804,.82);const i=(b,M)=>[b,ge(b)+M,zo(b)-1],g=(b,M)=>[[30.82,M,-1.8],i(30.82,b),i(32,b),[32,M,-1.8]];ao(d(e.painted),g(0,.805),0,.32);const x=yl();x.name="porch-mat",ao(d(x),g(.015,.82),.015);for(const[b,M,P]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const I=(q,A)=>[q,ge(q),A],E=q=>zo(q)-1;d(n).quadUV(I(b,P),I(b,E(b)),I(M,E(M)),I(M,P),[b,P-zo(b)],[b,-1],[M,-1],[M,P-zo(M)])}function w(b,M,P,I,E,q){const A=(T,D)=>[T,ge(T)+E,D];ao(d(q),[A(b,I),A(b,zo(b)-1-P),A(M,zo(M)-1-P),A(M,I)],0,.25)}const v=34.18,S=(b,M)=>[b,ge(b)+.19,M];w(32.08,v-.08,0,-2.27,.17,a),ao(d(c),[S(32.08,-2.27),S(32.08,zo(32.08)-1.081),S(v-.08,zo(v-.08)-1.081),S(v-.08,-2.27)],.02);for(const b of[32,v-.08])w(b,b+.08,0,-2.27,.24,a);const y=(b,M)=>[b,ge(b)+.24,zo(b)-1-M];ao(d(a),[y(32.08,.081),y(32.08,0),y(v-.08,0),y(v-.08,.081)],.07),w(v,Ce,0,-1.96,.17,a),r(34.18,Ce,-2.32,-1.91,2.27);const z=Ce-32.94;d(a).obox(32.94+z/2,.85,.985,-.1724,z*1.024,1,0,2.78),h(n,29.5,Ce,1,1.5,0,!0),r(24.24,25.01,1.04,1.23,2.08),r(26.02,28.65,1.04,1.23,2.08),r(24.24,24.44,1.23,3.43,2.08),r(24.24,28.65,3.14,3.43,5.68),p(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),jn(d(e.painted),Array.from({length:31},(b,M)=>{const P=24.82+M*.047,I=2.91-.31*(P-25.5)**2;return[[P,2.66,.98],[P,I,.98],[P,I,1.32],[P,2.66,1.32]]}));for(const b of[24.9,26.02])p(a,b,b+.11,.986,1.31,.32,2.69);for(const[b,M]of[[24.24,24.9],[26.13,28.42]])p(a,b,M,1.006,1.262,2.61,2.716);p(a,24.207,24.47,1.262,3.19,2.61,2.716),r(29.84,32.04,.99,3.43,5.68),p(a,28.65,29.84,1.04,3.42,3.01,6.26),p(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),p(e.painted,28.65,29.84,.93,1.96,.45,.71),p(e.painted,28.65,29.84,1.22,1.96,.71,.87),p(a,28.42,28.65,1.04,3.43,.42,6.26),p(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),p(a,32.04,32.94,.46,3.42,2.7,6.26),p(e.terracotta,32.04,32.94,.43,.66,.4,.57),p(a,31.91,32.04,.46,1.02,.31,6.26),p(a,32.94,33.05,.44,1.03,.31,6.26),u(28.65,29.84,.918,1.23,.71,.725),u(28.65,29.84,1.216,1.96,.87,.885),Ul(e,d,p),t&&Fr(d,e,o);for(const[b,M]of l){const P=new Xt(M.build(),b);P.name=b===n?"W2-clay":b===a?"W2-lime":b===c?"W2-earth":"W2-"+(Object.keys(e).find(I=>e[I]===b)??(b.name||"leaves")),P.castShadow=P.receiveShadow=!0,s.add(P)}return s}function Ol(e,o){const t=new Mo;t.name="W2-planting",t.position.set(Ve.ox,0,Ve.oz),t.rotation.y=Math.atan2(-Ve.az,Ve.ax);const s=new Map;Fr(c=>(s.has(c)||s.set(c,new Ut),s.get(c)),e,o);const n=new Set(Object.values(e)),a=Array.from(s,([c,l])=>{const d=new Xt(l.build(),c);return d.name="W2-"+(Object.keys(e).find(p=>e[p]===c)??"leaves"),d.castShadow=d.receiveShadow=!0,t.add(d),d});return s.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const c of a)c.geometry.dispose(),n.has(c.material)||c.material.dispose()},t}function Ia(e,o,t,s,n,a=n*.86){const[c,l]=n0(o,t,s);return{id:e,x:c,z:l,angle:Math.atan2(o.az,o.ax),along:n,across:a}}const{along:A1,across:T1}=Ke.pebbleMat,Yr={id:"B0",lanes:Wo,rectangles:co,mats:[Ia("walkway",wt,(A1[0]+A1[1])/2,(T1[0]+T1[1])/2,(A1[1]-A1[0])/2,(T1[1]-T1[0])/2),Ia("inner",Te,4.85,0,.76),Ia("miguel",Ge,4.9,0,.8)]};function Ea(e){return{value:new lo(e.ox,e.oz,e.ax,e.az)}}function $l(e){const o=N2(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Ea(Io),uSouth:Ea(Be),uGateway:Ea(je),uDeck:{value:new lo(Zt.x0,Zt.x1,Zt.z0,Zt.z1)}}}function $s(e,o){const t=e.map(n=>n[0]),s=e.map(n=>n[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...s)-o,z1:Math.max(...s)+o}}function Xr(e){return $s(e.flatMap(({x0:o,x1:t,z0:s,z1:n})=>[[o,s],[t,n]]),0)}const zs={cervantes:mc(0),west:ce(2,0),eva:as(0),east:as(Ce),south:vs(0,0),alberto:ce(kn,0)},Qs=[{id:"B0",bounds:Zn,joins:["cervantes","east","south","alberto"],surface:Yr},{id:"E1",bounds:$s([zs.alberto,ce(Rn,0)],6),joins:["alberto"]},{id:"W1",bounds:$s([zs.west,zs.cervantes,ce(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:$s([Js(-2,-2),Js(-2,10.5),Js(53,-2),Js(53,10.5),zs.west,zs.eva],3),joins:["west","eva"]},{id:"W2",bounds:$s([zs.eva,zs.east],4),joins:["eva","east"]},{id:"MP2",bounds:$s(Gn.flatMap(({a:e,b:o,l:t,r:s,t:n,s:a})=>[vs(e,t),vs(e,n),vs(o,s),vs(o,a)]),4),joins:["south"]}],Jn=Xr(Qs.map(e=>e.bounds)),Yl={x0:-245,x1:-75,z0:-35,z1:135},Zr=Xr([Yl,x2,$s([[Jn.x0,Jn.z0],[Jn.x1,Jn.z1]],12)]),Xl=Qs.flatMap(e=>e.surface?[e.surface]:[]);function Zl(e,o,t){const s=[{id:"W1",build:()=>al(o,t)},{id:"W2",build:()=>Ol(o,t)}],n=new Set(Qs.map(c=>c.id));if(n.size!==Qs.length)throw Error("Duplicate section ID");for(const[c,[l,d]]of Object.entries(zs)){const p=Qs.filter(h=>h.joins.includes(c));if(p.length!==2||p.some(({bounds:h})=>l<h.x0||l>h.x1||d<h.z0||d>h.z1))throw Error("Unpaired or uncovered join "+c)}const a=s.map(({id:c,build:l})=>{if(!n.delete(c))throw Error("Unknown or duplicate garden "+c);const d=Qs.find(f=>f.id===c).bounds;let p;function h(){p==null||p.userData.dispose(),p=void 0}function m(f,r,u){const i=Math.hypot(Math.max(0,d.x0-f,f-d.x1),Math.max(0,d.z0-r,r-d.z1));if(!p&&i<=26)p=l(),e.add(p),p.updateWorldMatrix(!0,!0);else if(p&&i>(u?26:32))h();else return!1;return!0}return{update:m,release:h}});return{update(c,l,d=!1){let p=!1;for(const h of a)h.update(c,l,d)&&(p=!0);return p},dispose(){for(const c of a)c.release()}}}function Kl(){const e=Mc.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadowOrig(`;Mc.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function Hc(e,o,t,s){const n=s??Jn,a=s??Zr,c=new l0((n.x0+n.x1)/2,2,(n.z0+n.z1)/2);e.target.position.copy(c),e.target.updateMatrixWorld();const l=c.clone().addScaledVector(o,200);e.position.copy(l),e.updateMatrixWorld();const d=e.shadow.camera;d.position.copy(l),d.lookAt(c),d.updateMatrixWorld(!0);const p=d.matrixWorldInverse.copy(d.matrixWorld).invert(),h=s?[s]:Qs.map(P=>P.bounds);let m=1/0,f=-1/0,r=1/0,u=-1/0;const i=new l0;for(const P of h)for(const I of[P.x0-3,P.x1+3])for(const E of[P.z0-3,P.z1+3])for(const q of[s?-4:-.5,8])i.set(I,q,E).applyMatrix4(p),m=Math.min(m,i.x),f=Math.max(f,i.x),r=Math.min(r,i.y),u=Math.max(u,i.y);let g=1/0,x=-1/0;for(const P of[a.x0,a.x1])for(const I of[a.z0,a.z1])for(const E of[s?-4:-1,14])i.set(P,E,I).applyMatrix4(p),g=Math.min(g,-i.z),x=Math.max(x,-i.z);d.left=m,d.right=f,d.bottom=r,d.top=u,d.near=Math.max(.5,g-5),d.far=x+5,d.updateProjectionMatrix();const w=f-m,v=u-r,S=t/Math.max(w,v),y=Math.min(t,Math.max(256,Math.ceil(w*S/64)*64)),z=Math.min(t,Math.max(256,Math.ceil(v*S/64)*64));e.shadow.mapSize.set(y,z),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const b=d.far-d.near,M=Math.max(w,v)/t;return e.shadow.bias=-.05/b,e.shadow.normalBias=M*2.6,e.shadow.radius=1,Ft.uPcss.value.set(b,M,2*Math.tan(.265*Math.PI/180),14),{range:b,texelM:M}}const Oc="villacana-pilot-settings-v2";class $c{constructor(o={}){ot(this,"value");ot(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(Oc)??"{}")}catch{}this.value={...Wc,...t,...o},this.value.quality in Es||(this.value.quality=Wc.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(Oc,JSON.stringify(this.value))}catch{}for(const s of this.listeners)s(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function Jl(){const{scene:e}=await new hi().loadAsync(Ti("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(qs.x,qs.soil-.012,qs.z),e.rotation.y=qs.turn*Math.PI/180,e.traverse(o=>{var n;if(!(o instanceof Xt))return;const t=o.material,s=t.name==="banana-leaf";o.material=It({key:t.name,params:{side:Co,map:t.map,alphaTest:t.alphaTest},translucency:s,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(n=t.normalMap)==null||n.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=t.emissiveMap)==null?void 0:a.dispose()}),t.dispose()}),e}const Qn=29.04,sn=Qt(Je.lane.to,[Je.lane.to[0]-Je.lane.from[0],Je.lane.to[1]-Je.lane.from[1]]),Kr=.0101,Ho=.742,Ql=(e,o)=>n0(sn,-e+Kr*o,o);function t5(e,o){if(Math.abs(e-sn.ox)>2.1||Math.abs(o-sn.oz)>2.1)return!1;const[t,s]=Et(sn,e,o),n=-t+Kr*s;return Math.abs(s)>=1.43||Math.abs(n)>=1.43?!1:n<-.705||n>.705&&Math.abs(s)>.705}function e5(e){const o=(t,s,n,a)=>{const c=a.map(([l,d])=>Ql(l,s*d));s<0&&c.reverse(),t.horizontal(c,n);for(let l=0;l<c.length;l++){const[d,p]=c[l],[h,m]=c[(l+1)%c.length];t.quad([d,-.012,p],[h,-.012,m],[h,n,m],[d,n,p])}};for(const t of[1,-1]){const s=t>0,n=s?5.91:1.67,a=s?7.34:1.81,c=Ho,l=.886,d=l-.006;o(e.painted,t,s?.5:.208,[[c,c],[n,c],[n,l],[l,l],[l,a],[c,a]]),s?o(e.coir,t,.385,[[d,d],[n,d],[n,2.09],[1.93,2.09],[1.93,a],[d,a]]):o(e.coir,t,.138,[[d,d],[n,d],[n,a],[d,a]])}}function o5(e){const[,o,t]=Wo.find(l=>l.id==="cervantes").pts,s=Qt(o,[t[0]-o[0],t[1]-o[1]]),n=(l,d,p,h,m,f,r)=>{const[u,i,g,x]=ye(s,d,p,-m,-h),w=([v,S],y)=>[v,y,S];l.quad(w(x,f),w(g,f),w(g,r),w(x,r)),l.quad(w(i,f),w(u,f),w(u,r),w(i,r)),l.horizontal([u,i,g,x],r)};n(e.stucco,.9,6,1.9,2.16,-.02,1.85),n(e.painted,.91,5.99,1.87,2.19,1.85,1.91),Ro(e.painted,s,1.85,.91,5.99,-1.9,-1.87),Ro(e.painted,s,1.85,.91,5.99,-2.19,-2.16),n(e.painted,.9,6,1.93,2.13,1.91,1.97),n(e.painted,1.8,5.1,.75,.87,0,.2);const[a,c]=n0(s,3.45,-1.385);e.coir.obox(a,c,s.ax,s.az,4.55,1.045,-.01,.138)}function s5(e){const o=new Ut,t=(a,c,l,d,p,h)=>{const[m,f]=n0(sn,-(a+c)/2,(l+d)/2);o.obox(m,f,sn.ax,sn.az,c-a,d-l,p,h)};o.seed=-1,t(.768,1.205,-Ho,Ho,-.006,.0015),o.seed=0,t(.9,1.06,-Ho,Ho,.0015,.003),o.seed=1,t(.9,.914,-Ho,Ho,.003,.006),t(1.046,1.06,-Ho,Ho,.003,.006);for(let a=0;a<=49;a++){const c=(a-24.5)*.03;t(.914,1.046,Math.max(-Ho,c-.008),Math.min(Ho,c+.008),.003,.006)}const s=It({key:"elena-corner-drain",surface:`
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
}`}),n=new Xt(o.build(),s);n.name="elena-corner-drain",n.receiveShadow=!0,e.add(n)}function Ro(e,o,t,s,n,a,c){e.horizontal(ye(o,s,n,a,c),t,!1)}function n5(e){const{from:o,to:t}=Je.lane,s=Qt(o,[t[0]-o[0],t[1]-o[1]]),n=(z,b,M,P,I,E,q)=>{const[A,T]=n0(s,(b+M)/2,(P+I)/2);z.obox(A,T,s.ax,s.az,M-b,I-P,E,q)},a=(z,b,M,[P,I,E,q],[A,T,D,G])=>{n(z,P,I,E,q,b,M),P<A&&Ro(z,s,b,P,A,E,q),T<I&&Ro(z,s,b,T,I,E,q),E<D&&Ro(z,s,b,A,T,E,D),G<q&&Ro(z,s,b,A,T,G,q)};n(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),a(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:c,height:l,width:d}=Je.gardenWindow,p=-1.5-d/2,h=-1.5+d/2,m=c+l;n(e.timberDark,19.675,19.715,p,h,c,m);for(let z=0;z<24;z++){const b=c+z*l/24;n(e.timberDark,19.713,19.73,p+.025,h-.025,b,b+l/24-.007),z>0&&Ro(e.timberDark,s,b,19.715,19.73,p+.025,h-.025)}n(e.painted,19.66,19.84,p-.045,h+.045,c-.075,c-.021),Ro(e.painted,s,c-.075,19.68,19.84,p-.045,h+.045),a(e.terra,c-.021,c+.005,[19.66,19.855,p-.053,h+.053],[19.66,19.84,p-.045,h+.045]);for(let z=0;z<=6;z++){const b=p+.02+z*(d-.04)/6;n(e.ironG,19.782,19.802,b-.009,b+.009,c,m)}for(const z of[c+.05,m-.055]){n(e.ironG,19.798,19.822,p,h,z,z+.023);for(const b of[p+.02,h-.02])n(e.ironG,19.672,19.8,b-.012,b+.012,z,z+.023)}const f=n0(s,18.55,1.16),r=n0(s,19.55,.819),u=r[0]-f[0],i=r[1]-f[1],g=Math.hypot(u,i);e.painted.obox((f[0]+r[0])/2,(f[1]+r[1])/2,u/g,i/g,g,.119,0,.202),n(e.painted,19.985,20.099,.826,1.11,0,.201),n(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),Ro(e.painted,s,1.679,19.95,20.431,1.043,1.43),n(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),n(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const x=(z,b,M,P,I)=>n(z,19.78-b,19.78+b,.954-P,.954+P,M,I);x(e.ironB,.081,2.04,.081,2.066),x(e.ironB,.129,2.292,.129,2.316),x(e.ironB,.032,2.36,.032,2.431);const w=(z,b,M,P,I,E)=>{const q=(A,T,D,G=0)=>{const C=A%4<2?1:-1,R=(A+1)%4<2?1:-1,[W,L]=n0(s,19.78+C*T-R*G,.954+R*T+C*G);return[W,D,L]};for(let A=0;A<4;A++)if(z.quad(q(A,M,b),q(A+1,M,b),q(A+1,I,P),q(A,I,P)),E)for(const T of[A,A+1]){const D=T===A?E:-E,G=q(T,M+.002,b),C=q(T,M+.002,b,D),R=q(T,I+.002,P,D),W=q(T,I+.002,P);D>0?e.ironB.quad(G,C,R,W):e.ironB.quad(C,G,W,R)}};w(e.ceramic,2.065,.072,2.294,.112,.012),w(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((f[0]+r[0])/2+.15*s.cx,(f[1]+r[1])/2+.15*s.cz,u/g,i/g,g,.18,0,.174),n(e.coir,19.51,19.994,.864,1.34,0,.175),n(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),a(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const v=Qn,S=(z,b,M,P,I,E,q)=>n(z,v+b,v+M,P,I,E,q);S(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),S(e.painted,-.565,.565,1.925,2.04,.34,1.82),S(e.painted,-.63,.63,1.57,2.02,.055,.37),Ro(e.painted,s,.055,v-.63,v+.63,1.57,2.02),a(e.terra,.37,.405,[v-.657,v+.657,1.546,2.02],[v-.63,v+.63,1.57,2.02]),S(e.terra,-.475,.475,1.805,1.95,1.365,1.404),Ro(e.terra,s,1.365,v-.475,v+.475,1.805,1.925),Ro(e.stucco,s,1.81,v-.565,v+.565,2.04,2.415),a(e.painted,2.485,2.585,[v-.6,v+.6,1.79,2.41],[v-.565,v+.565,1.925,2.41]);for(const z of[.46,1.14,1.98,2.39]){S(e.ironG,-.557,.557,1.606,1.629,z,z+.018);for(const b of[-.548,.548])S(e.ironG,b-.01,b+.01,1.615,1.932,z,z+.018)}const y=(z,b,M)=>{const[P,I]=n0(s,v+z,b);return[P,M,I]};for(let z=0;z<11;z++){const b=(z-5)*.109,M=z%2===1,P=(E,q)=>{const A=M?20:1,T=(D,G)=>{const C=Math.PI*(4*D/A+G/2+.25);return y(b+.013*Math.cos(C),1.608+.013*Math.sin(C),E+(q-E)*D/A)};for(let D=0;D<A;D++)for(let G=0;G<4;G++)e.ironG.quad(T(D,G),T(D+1,G),T(D+1,G+1),T(D,G+1))};if(!M){P(.4,2.409);continue}P(.4,1.526),P(1.654,2.409);const I=(E,q,A)=>{const T=Math.PI*E/8;return y(b+(.045+q)*Math.cos(T),A,1.59+(.069+q)*Math.sin(T))};for(let E=0;E<16;E++){for(const q of[1.598,1.618]){const A=q===1.618?E:E+1,T=2*E+1-A;e.ironG.quad(I(A,.008,q),I(T,.008,q),I(T,-.008,q),I(A,-.008,q))}for(const q of[-.008,.008]){const A=q<0?E:E+1,T=2*E+1-A;e.ironG.quad(I(A,q,1.618),I(T,q,1.618),I(T,q,1.598),I(A,q,1.598))}}}e5(e),o5(e),n(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),n(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),n(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),n(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),n(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),n(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function a5(e,o){const t=new Ut,s=(c,l,d,p,h,m)=>{const[f,r]=n0(o,Qn+c,(d+p)/2);t.obox(f,r,o.ax,o.az,l,p-d,h,m)};t.seed=-1,s(0,.88,1.896,1.95,1.4,2.425);for(const c of[-.22,.22]){t.seed=0;for(const l of[c-.194,c+.194])s(l,.044,1.853,1.904,1.403,2.43);for(const l of[1.403,1.889,2.377]){s(c,.35,1.852,1.905,l,l+.052);const d=Qn+c;l>1.404&&Ro(t,o,l,d-.172,d+.172,1.852,1.896)}for(let l=0;l<22;l++){t.seed=1+l+(c>0?22:0);const d=1.456+.039*l+(l>=11?.052:0),p=(m,f,r)=>{const[u,i]=n0(o,Qn+c+m*.174,1.852+f);return[u,d+r,i]},h=(m,f,r,u)=>t.quad(p(1,m,f),p(-1,m,f),p(-1,r,u),p(1,r,u));h(0,0,0,.007),h(0,.007,.003,.0115),h(.003,.0115,.048,.034),h(.048,.024,0,0)}}const n=It({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${Qn};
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
}`}),a=new Xt(t.build(),n);a.name="elena-grille-shutter",a.castShadow=a.receiveShadow=!0,e.add(a)}function c5(e,o){const{from:t,to:s}=Je.lane,n=Qt(t,[s[0]-t[0],s[1]-t[1]]);a5(e,n),s5(e);const a=(S,y,z)=>{const[b,M]=n0(n,S,y);return new l0(b,z,M)},c=vt(2461),l=new Ut,d=[],p=[],h=new l0(0,1,0),m=(S,y,z,b)=>{const M=y.clone().sub(S).normalize(),P=new l0(-n.cx,0,-n.cz).cross(M).normalize(),I=M.clone().cross(P),E=(T,D,G)=>{const C=G*Math.PI/3;return T.clone().addScaledVector(P,D*Math.cos(C)).addScaledVector(I,D*Math.sin(C)).toArray()},q=S.clone().addScaledVector(M,-z*.55),A=y.clone().addScaledVector(M,b*.55);for(let T=0;T<6;T++)l.quad(E(q,z,T),E(q,z,T+1),E(A,b,T+1),E(A,b,T))},f=(S,y)=>{m(S,y,.007,.002);for(let z=0;z<9;z++){const b=S.clone().lerp(y,.2+.1*z),M=z*2.4+c()*.5,P=new l0(Math.cos(M),c()-.53,Math.sin(M)).normalize(),I=new Ws().setFromUnitVectors(h,P);I.multiply(new Ws().setFromAxisAngle(h,c()*Math.PI));const E=.061+.047*c();d.push(new $e().compose(b,I,new l0(E,E,E))),p.push(new Tt(.066,.147,.031).multiplyScalar(.58+c()*.83))}},r=(S,y,z)=>{const b=new g1(S),M=6*(S.length-1),P=b.getPoints(M),I=new l0(-n.cx,0,-n.cz),E=P.map((q,A)=>{const T=b.getTangent(A/M),D=I.clone().cross(T).normalize(),G=T.clone().cross(D),C=ee.lerp(y,z,A/M)*(1+.06*Math.cos(1.2*A));return Array.from({length:10},(R,W)=>{const L=W*Math.PI/5+.016*A,_=C*(1+.09*Math.cos(3*L+.13*A));return q.clone().addScaledVector(D,_*Math.cos(L)).addScaledVector(G,_*Math.sin(L)).toArray()})});for(let q=1;q<E.length;q++){const A=E[q-1],T=E[q];for(let D=0;D<10;D++)l.quad(A[D],A[(D+1)%10],T[(D+1)%10],T[D])}return P},u=a(28.33,1.875,1.015),i=r([a(28.28,1.83,0),a(28.29,1.87,.48),a(28.31,1.89,.82),u,a(28.43,1.84,1.19),a(28.47,1.79,1.36),a(28.46,1.81,1.58),a(28.41,1.84,1.74),a(28.34,1.87,1.88)],.064,.026),g=[r([u,a(28.27,1.89,1.14),a(28.2,1.87,1.23),a(28.03,1.85,1.26),a(27.79,1.82,1.39)],.044,.019),r([i[24],a(28.49,1.77,1.24),a(28.53,1.73,1.37)],.022,.006),r([i[48],a(28.23,1.86,1.93),a(28.06,1.85,2.04),a(27.94,1.82,2.18),a(27.81,1.81,2.42)],.029,.012),r([i[43],a(28.43,1.78,1.96),a(28.39,1.76,2.11),a(28.32,1.79,2.32)],.019,.005),r([i[17],a(28.33,1.78,.99),a(28.24,1.77,1.15)],.015,.005)];for(const S of g)for(let y=0;y<7;y++){const z=S[Math.round((S.length-1)*(.13+.14*y))],b=new l0((c()-.5)*.27,c()*.22-.075,(c()-.5)*.27);f(z,z.clone().add(b).addScaledVector(new l0(n.cx,0,n.cz),-.105))}for(let S=0;S<13;S++){const y=18.65+.1*S,z=Math.max(1.04,1.32-.341*(y-18.55)),b=a(y,z,.15),M=a(y,z,.35+c()*.09);m(b,M,.016,.011);for(let P=0;P<11;P++){const I=P*2.4+c()*.3,E=a(y+.105*Math.cos(I),z+.15*Math.sin(I),.43+c()*.21);f(b.clone().lerp(M,.35+.065*P),E)}}const x=new Vo;x.setAttribute("position",new Pe([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),x.setAttribute("uv",new Pe([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),x.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),x.computeVertexNormals();const w=new hc(x,o.leaves,d.length);d.forEach((S,y)=>{w.setMatrixAt(y,S),w.setColorAt(y,p[y])});const v=new Xt(l.build(),o.bark);v.name="elena-grille-cane",w.name="elena-grille-leaves";for(const S of[v,w])S.castShadow=S.receiveShadow=!0,e.add(S)}const r5=new Set(B1.map(e=>e.id)),i5=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),xt=(e,o,t)=>[e,o,t],zt=(e,o,t)=>new l0(e,o,t);function l5(){const e=It({key:"x3-plaster-clean",surface:`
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
}`});return e.name="x3-plaster-clean",e}function _o(e){const o=[];for(const t of e){const s=o[o.length-1];(!s||Math.hypot(t[0]-s[0],t[1]-s[1])>.02)&&o.push([t[0],t[1]])}for(;o.length>1;){const t=o[0],s=o[o.length-1];if(Math.hypot(t[0]-s[0],t[1]-s[1])<=.02)o.pop();else break}return o}function No(e,o){return fo(e)>0===o?e:[...e].reverse()}function f5(e){if(e.length<3||e.length>10)return!1;let o=0;for(let t=0;t<e.length;t++){const s=e[t],n=e[(t+1)%e.length],a=e[(t+2)%e.length],c=(n[0]-s[0])*(a[1]-n[1])-(n[1]-s[1])*(a[0]-n[0]);if(Math.abs(c)<1e-4)continue;const l=c>0?1:-1;if(o===0)o=l;else if(o!==l)return!1}return o!==0}function Zo(e){let o=1/0;for(const[t,s]of e)o=Math.min(o,r0(t,s));return Number.isFinite(o)?o:-1}function m0(e,o,t,s,n,a,c,l,d,p=l){if(a<=1e-4||c<=1e-4||d<=l)return;const h=-n,m=s,f=a*.5,r=c*.5,u=(y,z)=>[o+s*y+h*z,t+n*y+m*z],i=u(-f,-r),g=u(f,-r),x=u(f,r),w=u(-f,r),v=l-p,S=(y,z)=>e.quad(xt(y[0],l,y[1]),xt(z[0],l,z[1]),xt(z[0],d,z[1]),xt(y[0],d,y[1]),0,v);S(g,i),S(x,g),S(w,x),S(i,w),e.quad(xt(i[0],d,i[1]),xt(w[0],d,w[1]),xt(x[0],d,x[1]),xt(g[0],d,g[1])),e.quad(xt(g[0],l,g[1]),xt(x[0],l,x[1]),xt(w[0],l,w[1]),xt(i[0],l,i[1]))}function ae(e,o,t,s,n,a,c=n,l=a,d=Math.min(n,c),p=e,h=e){const m=t[0]-o[0],f=t[1]-o[1],r=Math.hypot(m,f);if(r<.01||a<=n||l<=c)return;const u=m/r,g=-(f/r)*s*.5,x=u*s*.5,w=[o[0]-g,o[1]-x],v=[o[0]+g,o[1]+x],S=[t[0]-g,t[1]-x],y=[t[0]+g,t[1]+x],z=n-d,b=c-d;p.quadUV(xt(S[0],c,S[1]),xt(w[0],n,w[1]),xt(w[0],a,w[1]),xt(S[0],l,S[1]),[0,b],[r,z],[r,a-d],[0,l-d]),h.quadUV(xt(v[0],n,v[1]),xt(y[0],c,y[1]),xt(y[0],l,y[1]),xt(v[0],a,v[1]),[0,z],[r,b],[r,l-d],[0,a-d]),e.quadUV(xt(w[0],n,w[1]),xt(v[0],n,v[1]),xt(v[0],a,v[1]),xt(w[0],a,w[1]),[0,z],[s,z],[s,a-d],[0,a-d]),e.quadUV(xt(y[0],c,y[1]),xt(S[0],c,S[1]),xt(S[0],l,S[1]),xt(y[0],l,y[1]),[0,b],[s,b],[s,l-d],[0,l-d]),e.quad(xt(w[0],a,w[1]),xt(v[0],a,v[1]),xt(y[0],l,y[1]),xt(S[0],l,S[1])),e.quad(xt(S[0],c,S[1]),xt(y[0],c,y[1]),xt(v[0],n,v[1]),xt(w[0],n,w[1]))}function Me(e,o,t,s,n,a=n,c=.08){const l=t[0]-o[0],d=t[1]-o[1],p=Math.hypot(l,d);if(p<.01)return;const h=l/p,m=d/p,f=-m,r=h,u=.02,i=[o[0]-h*u,o[1]-m*u],g=[t[0]+h*u,t[1]+m*u],x=s*.5,w=s*.34,v=c*.42;jn(e,[[xt(i[0]-f*x,n,i[1]-r*x),xt(i[0]-f*x,n+v,i[1]-r*x),xt(i[0]+f*x,n+v,i[1]+r*x),xt(i[0]+f*x,n,i[1]+r*x)],[xt(g[0]-f*x,a,g[1]-r*x),xt(g[0]-f*x,a+v,g[1]-r*x),xt(g[0]+f*x,a+v,g[1]+r*x),xt(g[0]+f*x,a,g[1]+r*x)]]),jn(e,[[xt(i[0]-f*x,n+v,i[1]-r*x),xt(i[0]-f*w,n+c,i[1]-r*w),xt(i[0]+f*w,n+c,i[1]+r*w),xt(i[0]+f*x,n+v,i[1]+r*x)],[xt(g[0]-f*x,a+v,g[1]-r*x),xt(g[0]-f*w,a+c,g[1]-r*w),xt(g[0]+f*w,a+c,g[1]+r*w),xt(g[0]+f*x,a+v,g[1]+r*x)]])}function ho(e,o,t,s,n,a=[],c=s){const l=_o(t),d=fo(l);if(l.length<3||Math.abs(d)<.1||n<=s)return;const p=d>0?l:[...l].reverse(),h=a.map(_o).filter(r=>r.length>=3&&Math.abs(fo(r))>.05).map(r=>fo(r)<0?r:[...r].reverse());o.horizontal(p,n,!0,void 0,h),e.horizontal(p,s,!1,void 0,h);const m=s-c,f=(r,u)=>{const g=fo(r)>0===u?r:[...r].reverse();for(let x=0;x<g.length;x++){const w=g[x],v=g[(x+1)%g.length];Math.hypot(v[0]-w[0],v[1]-w[1])<1e-4||e.quad(xt(v[0],s,v[1]),xt(w[0],s,w[1]),xt(w[0],n,w[1]),xt(v[0],n,v[1]),0,m)}};f(p,!0);for(const r of h)f(r,!1)}function h5(e,o,t,s,n=[]){const a=_o(t);if(a.length<3||Math.abs(fo(a))<.25)return;const c=No(a,!0),l=n.map(_o).filter(d=>d.length>=3&&Math.abs(fo(d))>.1).map(d=>No(d,!1));for(let d=0;d<c.length;d++){const p=c[d],h=c[(d+1)%c.length],m=h[0]-p[0],f=h[1]-p[1],r=Math.hypot(m,f);if(r<.1)continue;const u=f/r,i=-m/r,g=(p[0]+h[0])*.5+u*.06,x=(p[1]+h[1])*.5+i*.06;m0(o,g,x,m/r,f/r,r+.16,.24,s-.06,s+.14)}if(l.length===0&&f5(c)){const[d,p]=cn(c),h=s+.12,m=s+.72,f=c.map(([u,i])=>[e0(u,d,.34),e0(i,p,.34)]),r=c.map(([u,i])=>{const g=u-d,x=i-p,w=Math.hypot(g,x)||1;return[u+g/w*.14,i+x/w*.14]});for(let u=0;u<c.length;u++){const i=(u+1)%c.length;e.quad(xt(r[i][0],h,r[i][1]),xt(r[u][0],h,r[u][1]),xt(f[u][0],m,f[u][1]),xt(f[i][0],m,f[i][1]))}e.horizontal(f,m,!0)}else ho(e,e,c,s+.02,s+.24,l)}function Yc(e,o,t,s,n,a,c,l,d,p,h,m=!0){const f=o(e.base.glass),r=o(e.base.timberDark),u=o(e.plaster);m0(f,t+c*.02,s+l*.02,n,a,p,.04,d+.04,d+h-.04),m0(r,t+c*.032,s+l*.032,n,a,p+.06,.05,d,d+.05),m0(r,t+c*.032,s+l*.032,n,a,p+.06,.05,d+h-.05,d+h);for(const i of[-.5,0,.5])m0(r,t+n*(i*p)+c*.035,s+a*(i*p)+l*.035,n,a,.045,.05,d+.04,d+h-.04);if(m0(u,t+c*.055,s+l*.055,n,a,p+.14,.11,d-.05,d+.01),m){const i=p*.44;for(const g of[-1,1]){const x=g*(p*.5+i*.5+.03);m0(r,t+n*x+c*.04,s+a*x+l*.04,n,a,i,.04,d+.02,d+h-.02)}}}function nn(e,o,t,s,n,a,c,l,d,p,h,m,f=.035){m0(t(e),s+l*(f*.5),n+d*(f*.5),a,c,h+.05,f,p-m*.5-.025,p+m*.5+.025),m0(t(o),s+l*(f+.012),n+d*(f+.012),a,c,h,.024,p-m*.5,p+m*.5)}function Oe(e,o,t,s,n,a,c=n,l=a){const d=t[0]-o[0],p=t[1]-o[1],h=Math.hypot(d,p);if(h<.16)return;const m=a-.08,f=l-.08;if(m<=n+.05||f<=c+.05)return;const r=Math.min(.06,h*.15),u=d/h,i=p/h,g=[o[0]+u*r,o[1]+i*r],x=[t[0]-u*r,t[1]-i*r],w=Math.max(.02,s-.22);ae(e,g,x,w,n,m,c,f)}function Xc(e,o){const t=_o(e),s=Math.abs(fo(t));if(t.length<3||s<1)return null;const n=No(t,!0),a=n.length,c=[];for(let d=0;d<a;d++){const p=n[(d-1+a)%a],h=n[d],m=n[(d+1)%a],f=h[0]-p[0],r=h[1]-p[1],u=Math.hypot(f,r),i=m[0]-h[0],g=m[1]-h[1],x=Math.hypot(i,g);if(u<1e-4||x<1e-4)return null;const w=-r/u,v=f/u,S=-g/x,y=i/x,z=w+S,b=v+y,M=Math.hypot(z,b);if(M<.001)c.push([h[0]+w*o,h[1]+v*o]);else{const P=z/M,I=b/M,E=P*w+I*v,q=Ne(o/Math.max(.35,E),o*.5,o*2.4);c.push([h[0]+P*q,h[1]+I*q])}}if(fo(c)<Math.max(.25,s*.2))return null;for(const d of c)if(!We(d[0],d[1],n))return null;return c}function an(e,o,t,s,n=.14){const a=s-.08;if(a<=t+.1)return;const c=Xc(o,n)??Xc(o,n*.65);if(c){ho(e,e,c,t,a);return}const l=No(_o(o),!0);for(let d=0;d<l.length;d++){const p=l[d],h=l[(d+1)%l.length],m=h[0]-p[0],f=h[1]-p[1],r=Math.hypot(m,f);if(r<.6)continue;const u=-f/r,i=m/r,g=m/r,x=f/r,w=[p[0]+g*.2+u*n,p[1]+x*.2+i*n],v=[h[0]-g*.2+u*n,h[1]-x*.2+i*n];We((w[0]+v[0])*.5,(w[1]+v[1])*.5,l)&&ae(e,w,v,.04,t,a)}}function d5(e,o,t,s,n,a,c,l){const d=Math.hypot(s,n)||1,p=s/d,m=n/d,f=-p,r=c*.5,u=l*.5,i=xt(o-m*r,a-u,t-f*r),g=xt(o+m*r,a-u,t+f*r),x=xt(o+m*r,a+u,t+f*r),w=xt(o-m*r,a+u,t-f*r);e.quadUV(i,g,x,w,[0,0],[1,0],[1,1],[0,1])}function bs(e,o,t,s,n,a,c,l,d,p,h=.024,m,f=.025){const r=Math.hypot(a,c)||1,u=a/r,i=c/r,g=i,x=-u;if(m){const w=Math.max(.014,h-.004);m0(o(m),s+u*(w*.5+.002),n+i*(w*.5+.002),g,x,d+f*2,w,l-p*.5-f,l+p*.5+f)}d5(o(e.sign(t)),s+u*h,n+i*h,u,i,l,d,p)}function u5(e,o,t,s,n,a,c){const l=Math.hypot(n,a)||1,d=n/l,p=a/l,h=-p,m=d,f=o(e.base.ironBlack),r=o(e.base.timberDark),u=1.65;for(const i of[-.72,.72]){const g=t+h*i,x=s+m*i;m0(f,g+d*.2,x+p*.2,h,m,.055,.06,c-.06,c+.44),m0(f,g-d*.22,x-p*.22,h,m,.055,.06,c-.06,c+.44),m0(f,g-d*.01,x-p*.01,h,m,.05,.48,c+.41,c+.46),m0(f,g+d*.02,x+p*.02,h,m,.045,.42,c+.61,c+.65),m0(f,g+d*.2,x+p*.2,h,m,.045,.045,c+.44,c+.63),_0(f,zt(g-d*.22,c+.42,x-p*.22),zt(g-d*.31,c+.86,x-p*.31),.022,.018,6)}m0(f,t,s,h,m,u-.16,.04,c+.38,c+.42);for(const i of[.18,.06,-.06,-.18])m0(r,t+d*i,s+p*i,h,m,u,.085,c+.44,c+.475);for(const[i,g]of[[-.24,.56],[-.27,.69],[-.3,.82]])m0(r,t+d*i,s+p*i,h,m,u,.045,c+g-.04,c+g+.04)}function Zc(e,o,t,s,n,a,c=1.36,l=1.02,d=1.32){const p=o(e.greyBin),h=o(e.base.ironBlack),m=o(e.base.steel),f=r0(t,s),r=-a,u=n,i=.1;for(const w of[-c*.38,c*.38])for(const v of[-l*.36,l*.36]){const S=t+n*w+r*v,y=s+a*w+u*v;m0(h,S,y,n,a,.18,.08,f-.01,f+i*2)}const g=f+i*1.8,x=f+d-.14;m0(p,t,s,n,a,c,l,g,x,f),m0(p,t,s,n,a,c+.08,l+.08,x-.08,x+.02,f);for(const w of[-c*.28,0,c*.28])m0(p,t+n*w,s+a*w,n,a,.06,l+.05,g+.08,x-.08,f);m0(h,t,s,n,a,c+.04,l+.04,x+.02,x+.12),m0(h,t,s,n,a,c-.08,l-.14,x+.12,f+d);for(const w of[-1,1])m0(m,t+n*(w*(c*.5+.05)),s+a*(w*(c*.5+.05)),n,a,.08,.08,x-.24,x-.16)}function p5(e,o,t,s,n,a,c,l,d,p,h){const m=o(e.plaster),f=o(e.base.glass),r=o(e.base.timberDark),u=o(e.base.ironGreen),i=p*.5,g=d+h-i,x=10;for(let v=0;v<x;v++){const S=-i+p*v/x,y=-i+p*(v+1)/x,z=(S+y)*.5,b=Math.sqrt(Math.max(0,i*i-z*z)),M=y-S+.004;m0(f,t+n*z+c*.02,s+a*z+l*.02,n,a,M,.04,d+.03,g+b);const P=i+.07,I=Math.sqrt(Math.max(0,P*P-z*z));m0(m,t+n*z+c*.04,s+a*z+l*.04,n,a,M+.01,.06,g+b,g+I)}m0(m,t+c*.06,s+l*.06,n,a,p+.2,.12,d-.07,d+.02);for(const v of[-1,1])m0(r,t+n*(v*(i+.02))+c*.03,s+a*(v*(i+.02))+l*.03,n,a,.05,.05,d,g);const w=.065;for(const v of[-.72,-.36,0,.36,.72]){const S=v*i,y=g+Math.sqrt(Math.max(0,i*i-S*S))-.02;_0(u,zt(t+n*S+c*w,d+.01,s+a*S+l*w),zt(t+n*S+c*w,y,s+a*S+l*w),.012,.012,6)}for(const v of[d+.35,g])_0(u,zt(t-n*i+c*w,v,s-a*i+l*w),zt(t+n*i+c*w,v,s+a*i+l*w),.012,.012,6)}function xn(e,o,t,s,n,a,c,l,d,p,h,m=.22){const f=o(e.plaster),r=o(e.base.glass),u=o(e.base.ironBlack),i=o(e.base.timberDark),g=p*.5,x=Math.min(g,h*m),w=d+h-x,v=10;for(let S=0;S<v;S++){const y=-g+p*S/v,z=-g+p*(S+1)/v,b=(y+z)*.5,M=z-y+.004,P=b/g,I=w+x*Math.sqrt(Math.max(0,1-P*P));m0(u,t+n*b+c*.018,s+a*b+l*.018,n,a,M,.036,d+.02,I),m0(r,t+n*b+c*.032,s+a*b+l*.032,n,a,M,.022,d+.05,I-.03);const E=g+.08,q=b/E,A=w+(x+.08)*Math.sqrt(Math.max(0,1-q*q));m0(f,t+n*b+c*.048,s+a*b+l*.048,n,a,M+.012,.08,I,A)}for(const S of[-1,1])m0(f,t+n*(S*(g+.045))+c*.042,s+a*(S*(g+.045))+l*.042,n,a,.09,.075,d,w+.02),m0(i,t+n*(S*(g-.02))+c*.038,s+a*(S*(g-.02))+l*.038,n,a,.036,.035,d+.03,w);m0(i,t+c*.04,s+l*.04,n,a,.036,.035,d+.03,d+h-.04),m0(f,t+c*.06,s+l*.06,n,a,p+.2,.12,d-.055,d+.015),m0(u,t+c*.04,s+l*.04,n,a,p+.14,.04,d-.075,d-.055)}function m5(e,o,t){const s=o(e.base.ironBlack),n=o(e.base.steel),[a,c]=uo.wall.points,l=To(uo.wall.top),d=.26,p=Math.max(1,Math.round(Sr/12));for(let u=0;u<p;u++){const i=u/p,g=(u+1)/p,x=[e0(a[0],c[0],i),e0(a[1],c[1],i)],w=[e0(a[0],c[0],g),e0(a[1],c[1],g)],v=r0(x[0],x[1]),S=r0(w[0],w[1]),y=Math.min(v,S);ae(t,x,w,d,v-.3,l,S-.3,l,y),Me(t,x,w,d+.08,l,l,.09)}const h=yo.ax,m=yo.az,f=-yo.cx,r=-yo.cz;for(const u of[-2.5,-3.25,-4,-4.75,-5.5]){const[i,g]=qe(u,d*.5),w=r0(i,g)+.16,v=.24;m0(t,i+f*.01,g+r*.01,h,m,v+.07,.03,w-.035,w+v+.035),m0(s,i+f*.022,g+r*.022,h,m,v,.024,w,w+v);for(const S of[.33,.67])m0(n,i+f*.034,g+r*.034,h,m,v-.02,.014,w+v*S-.01,w+v*S+.01)}}function v5(e,o,t){const s=o(e.plaster),n=o(e.base.terracotta),a=uo.gatehouse.ring,[c,l]=cn(a),d=r0(c,l),p=Zo(a),h=d+uo.gatehouse.height;ho(t,t,a,p-.3,h,[],d),an(s,a,p-.3,h,.14);const m=No(_o(a),!0);for(let f=0;f<m.length;f++){const r=m[f],u=m[(f+1)%m.length],i=u[0]-r[0],g=u[1]-r[1],x=Math.hypot(i,g),w=g/x,v=-i/x;m0(n,(r[0]+u[0])*.5+w*.05,(r[1]+u[1])*.5+v*.05,i/x,g/x,x+.16,.16,h-.14,h-.03),Me(t,r,u,.3,h,h,.1)}for(const f of ko.windows){const r=a[f.face[0]],u=a[f.face[1]],i=u[0]-r[0],g=u[1]-r[1],x=Math.hypot(i,g),w=i/x,v=g/x;let S=g/x,y=-i/x;const z=e0(r[0],u[0],f.along),b=e0(r[1],u[1],f.along);(z-c)*S+(b-l)*y<0&&(S=-S,y=-y),p5(e,o,z,b,w,v,S,y,d+f.sill,f.width,f.height)}{const f=ko.plaque,r=a[f.face[0]],u=a[f.face[1]],i=u[0]-r[0],g=u[1]-r[1],x=Math.hypot(i,g),w=i/x,v=g/x;let S=g/x,y=-i/x;const z=e0(r[0],u[0],f.along),b=e0(r[1],u[1],f.along);(z-c)*S+(b-l)*y<0&&(S=-S,y=-y),nn(e.base.ceramicWhite,e.base.ceramicBlue,o,z,b,w,v,S,y,d+f.y,f.width,f.height)}for(const f of ko.wings){const r=f.from,u=f.to,i=r0(r[0],r[1]),g=r0(u[0],u[1]);ae(t,r,u,f.thickness,i-.3,i+f.heights[0],g-.3,g+f.heights[1],Math.min(i,g)),Me(t,r,u,f.thickness+.06,i+f.heights[0],g+f.heights[1],.07),Oe(s,r,u,f.thickness,i-.3,i+f.heights[0],g-.3,g+f.heights[1])}{const[f,r]=ko.plinth.at,[u,i]=ko.plinth.face,g=Math.hypot(u,i)||1,x=u/g,w=i/g,v=-w,S=x,y=r0(f,r),z=ko.plinth.width,b=ko.plinth.height,M=ko.plinth.depth;m0(t,f,r,v,S,z,M,y-.3,y+b,y),m0(s,f,r,v,S,z-.16,M-.16,y-.3,y+b-.06,y),m0(t,f,r,v,S,z+.08,M+.08,y+b,y+b+.06,y),bs(e,o,"picasso",f+x*(M*.5),r+w*(M*.5),x,w,y+b-.21,1.14,.24,.02,e.base.ceramicWhite,.012)}{const f=ko.pillar,[r,u]=[-111.8,-64.1],[i,g]=f.face,x=Math.hypot(i,g)||1,w=i/x,v=g/x,S=-v,y=w,z=r0(r,u)+.22,b=.38,M=1.55;m0(s,r,u,S,y,b,b,z-.5,z+M,z),m0(s,r,u,S,y,b+.07,b+.07,z+M,z+M+.055,z);const P=r+w*(b*.5),I=u+v*(b*.5);nn(e.base.ironBlack,e.base.ceramicWhite,o,P,I,S,y,w,v,z+M*.68,b*.72,.22,.018),nn(e.base.ceramicWhite,e.disabledBlue,o,P,I,S,y,w,v,z+M*.48,b*.66,.13,.018)}{const f=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let q=0;q+1<f.length;q++){const A=f[q],T=f[q+1],D=r0(A[0],A[1]),G=r0(T[0],T[1]),C=D+2.05,R=G+2.05;ae(t,A,T,.26,D-.35,C,G-.35,R,Math.min(D,G)),Me(t,A,T,.32,C,R,.07),Oe(s,A,T,.26,D-.35,C,G-.35,R)}const r=ko.juanGrisMouth,[u,i]=r.plaque.face,g=-i,x=u,[w,v]=r.plaque.at,S=r0(w,v);bs(e,o,"juangris",w+u*.13,v+i*.13,u,i,S+r.plaque.y+.14,r.plaque.width,r.plaque.height,.025,e.base.ceramicWhite,.012);const[y,z]=r.planter.at,b=r0(y,z);m0(t,y,z,g,x,r.planter.width,r.planter.depth,b-.25,b+r.planter.height,b),m0(o(e.base.soil),y,z,g,x,r.planter.width-.14,r.planter.depth-.14,b+r.planter.height-.04,b+r.planter.height+.02);const[M,P]=r.cctv.at,I=r0(M,P),E=o(e.base.steel);_0(E,zt(M,I-.2,P),zt(M,I+r.cctv.poleHeight+.6,P),.025,.022,8),m0(o(e.base.painted),M+u*.1,P+i*.1,g,x,.14,.16,I+r.cctv.poleHeight+.48,I+r.cctv.poleHeight+.6)}{const f=o(e.base.ironBlack),r=o(e.base.glass),u=[-108.34,-73.47],i=.918,g=-.397,x=-.397,w=-.918,v=-x,S=-w,y=(O,o0)=>[u[0]+i*O+x*o0,u[1]+g*O+w*o0],z=y(4,4.4),b=y(30.5,4.4),M=r0(z[0],z[1]),P=r0(b[0],b[1]);ae(t,z,b,.26,M-.7,M+1.25,P-.7,P+1.25,Math.min(M,P)),Me(t,z,b,.32,M+1.25,P+1.25,.06),Oe(s,z,b,.26,M-.7,M+1.25,P-.7,P+1.25);const I=y(17.5,11.05),E=r0(I[0],I[1]),q=24,A=8.5,T=7.4;m0(t,I[0],I[1],i,g,q,A,E-1,E+T,E),m0(s,I[0],I[1],i,g,q-.32,A-.32,E-1,E+T-.1,E);const D=y(17.5-q*.5,6.8),G=y(17.5+q*.5,6.8),C=y(17.5-q*.5,15.3),R=y(17.5+q*.5,15.3),W=E+T+.42;for(const[O,o0]of[[D,G],[G,R],[R,C],[C,D]])ae(t,O,o0,.3,E+T-.05,W),Me(t,O,o0,.38,W,W,.07);const L=y(25.2,11.4),_=T+1.35;m0(t,L[0],L[1],i,g,7.2,7.6,E+T-.2,E+_,E),m0(t,L[0],L[1],i,g,7.46,7.86,E+_,E+_+.08,E);const N=y(22.6,6.8),H=r0(N[0],N[1]);m0(f,N[0]+v*.03,N[1]+S*.03,i,g,2.35,.08,H-.05,H+2.55),m0(t,N[0]+v*.08,N[1]+S*.08,i,g,2.65,.14,H+2.55,H+2.75),m0(f,N[0]+v*.03,N[1]+S*.03,i,g,1.85,.08,H+3.45,H+5.75),m0(r,N[0]+v*.05,N[1]+S*.05,i,g,1.68,.04,H+3.5,H+5.68),m0(t,N[0]+v*.34,N[1]+S*.34,i,g,2.25,.68,H+3.28,H+3.45);const F=[N[0]-i*1.05+v*.62,N[1]-g*1.05+S*.62],U=[N[0]+i*1.05+v*.62,N[1]+g*1.05+S*.62];_0(f,zt(F[0],H+4.42,F[1]),zt(U[0],H+4.42,U[1]),.022,.022,6);for(let O=0;O<=6;O++){const o0=O/6,v0=e0(F[0],U[0],o0),M0=e0(F[1],U[1],o0);_0(f,zt(v0,H+3.45,M0),zt(v0,H+4.42,M0),.012,.012,5)}for(const O of[10.5,16.5]){const o0=y(O,6.8);xn(e,o,o0[0],o0[1],i,g,v,S,E+4.15,1.25,1.35,.16)}}}function g5(e,o,t){const s=o(e.plaster),n=o(e.binDado),a=o(e.concrete),c=o(e.base.timberGreen),l=o(e.base.ironGreen),d=o(e.base.ironBlack),p=o(e.base.steel),h=o(e.base.lifeRing),m=o(e.base.glass),f=o(e.base.painted),r=Fe.binYard,u=r.front[0],i=r.front[1],g=r.northEnd[1],x=r.southEnd[1],w=r.roadFace[0],v=r.roadFace[1],S=r0((u[0]+i[0])*.5,(u[1]+i[1])*.5),y=S+2.65,z=r.thickness;ho(a,a,[u,i,g,w,v],S-.3,S+.02,[],S);{const[P,I]=qe(-11,-1.6),[E,q]=qe(-3,-1.6);ae(d,[P,I],[E,q],.12,S-.02,S+.03)}const M=(P,I,E)=>{const q=Math.hypot(I[0]-P[0],I[1]-P[1])||1;return[P[0]+(I[0]-P[0])*E/q,P[1]+(I[1]-P[1])*E/q]};{const P=Math.hypot(i[0]-u[0],i[1]-u[1]),I=(i[0]-u[0])/P,E=(i[1]-u[1])/P,q=E,A=-I,T=r.doorway.at-r.doorway.width*.5,D=r.doorway.at+r.doorway.width*.5,G=S+r.doorway.height,C=M(u,i,T),R=M(u,i,D);ae(t,u,C,z,S-.3,y,S-.3,y,S,t,n),ae(t,R,i,z,S-.3,y,S-.3,y,S,t,n),ae(t,C,R,z,G,y,G,y,S,t,n),Me(t,u,i,z+.06,y,y,.07),Oe(s,u,C,z,S-.3,y),Oe(s,R,i,z,S-.3,y),Oe(s,C,R,z,G,y);const W=M(u,i,r.doorway.at);m0(d,W[0],W[1],I,E,r.doorway.width,.08,S-.05,G);for(const _ of[-1,1]){const N=_*(r.doorway.width*.25);m0(c,W[0]+I*N+q*.03,W[1]+E*N+A*.03,I,E,r.doorway.width*.48,.05,S+.02,G-.02),m0(p,W[0]+I*(_*.08)+q*.065,W[1]+E*(_*.08)+A*.065,I,E,.025,.035,S+.95,S+1.15)}const L=(_,N)=>{const[H,F]=M(u,i,_);return[H+q*(z*.5),F+A*(z*.5),S+N]};{const[_,N,H]=L(5.5,1.93);bs(e,o,"rubbish",_,N,q,A,H,.72,.92,.026,e.base.steel,.018)}{const[_,N,H]=L(7.6,1.69);bs(e,o,"moto-p",_,N,q,A,H,.54,.54,.022,e.base.ceramicWhite,.008)}{const[_,N,H]=L(8.9,1.28);m0(h,_+q*.09,N+A*.09,I,E,.37,.18,H-.38,H+.38),m0(m,_+q*.185,N+A*.185,I,E,.16,.02,H+.04,H+.24);const[F,U,O]=L(8.95,2.06);bs(e,o,"extintor",F,U,q,A,O,.26,.34,.022,e.base.ceramicWhite,.008)}for(const _ of[6.3,7.35,8.4]){const[N,H]=M(u,i,_),F=r0(N,H),U=.76,O=.16,o0=N+q*(z*.5),v0=H+A*(z*.5);m0(d,o0+q*.009,v0+A*.009,I,E,U,.02,F+.005,F+O),m0(t,o0+q*.02,v0+A*.02,I,E,U+.16,.032,F+O,F+O+.04);for(const M0 of[-1,1])m0(t,o0+I*(M0*(U*.5+.045))+q*.02,v0+E*(M0*(U*.5+.045))+A*.02,I,E,.09,.032,F-.02,F+O+.04)}{const[_,N,H]=L(3.24,1.97);m0(f,_+q*.06,N+A*.06,I,E,.3,.12,H-.23,H+.23),m0(h,_+q*.115,N+A*.115,I,E,.2,.02,H-.15,H+.15)}{const[_,N]=M(u,i,9.1);m0(t,_+q*(z*.5+.25),N+A*(z*.5+.25),I,E,1,.5,S-.25,S+.45,S),m0(o(e.base.soil),_+q*(z*.5+.25),N+A*(z*.5+.25),I,E,.86,.36,S+.41,S+.46)}}{const P=Math.min(r0(i[0],i[1]),r0(g[0],g[1]));ae(t,i,g,z,P-.3,y,P-.3,y,S,t,n),Me(t,i,g,z+.06,y,y,.07),Oe(s,i,g,z,P-.3,y)}{const P=r0(u[0],u[1]),I=r0(x[0],x[1]);ae(t,u,x,z,P-.3,y,I-.3,y,S,n,t),Me(t,u,x,z+.06,y,y,.07),Oe(s,u,x,z,P-.3,y,I-.3,y)}{const P=w[0]-g[0],I=w[1]-g[1],E=Math.hypot(P,I),q=P/E,A=I/E,T=-A,D=q,G=[g[0]+T*.16,g[1]+D*.16],C=[w[0]+T*.16,w[1]+D*.16];ae(n,G,C,.06,S-.05,Math.min(y,To(uo.wall.top)),S-.05,Math.min(y,To(uo.wall.top)),S,n,n);const[R,W]=qe(-.75,-.2);nn(e.base.ironBlack,e.base.ceramicWhite,o,R,W,q,A,T,D,S+1.45,.7,.68)}{const P=Math.hypot(v[0]-w[0],v[1]-w[1]),I=(v[0]-w[0])/P,E=(v[1]-w[1])/P,q=E,A=-I,T=Math.min(r0(w[0],w[1]),r0(v[0],v[1])),D=r.streetDoor,G=Math.max(.02,D.at-D.width*.5),C=Math.min(P-.02,D.at+D.width*.5),R=M(w,v,G),W=M(w,v,C),L=T+D.height;G>.05&&(ae(t,w,R,z,T-.3,y,T-.3,y,S,t,n),Oe(s,w,R,z,T-.3,y)),P-C>.05&&(ae(t,W,v,z,T-.3,y,T-.3,y,S,t,n),Oe(s,W,v,z,T-.3,y)),ae(t,R,W,z,L,y,L,y,S,t,n),Me(t,w,v,z+.06,y,y,.07),Oe(s,R,W,z,L,y);const _=M(w,v,D.at);m0(d,_[0],_[1],I,E,D.width,.08,T-.05,L),m0(c,_[0]+q*(z*.5+.04),_[1]+A*(z*.5+.04),I,E,D.width+.1,.06,T+.02,L+.02);for(let U=-3;U<=3;U++){const O=U*(D.width/7);m0(l,_[0]+I*O+q*(z*.5+.075),_[1]+E*O+A*(z*.5+.075),I,E,.03,.018,T+.04,L)}const N=[w[0]-I*1.65+q*(z*.5+.09),w[1]-E*1.65+A*(z*.5+.09)],H=[v[0]-I*.35+q*(z*.5+.09),v[1]-E*.35+A*(z*.5+.09)];ae(d,N,H,.14,L+.02,L+.14);for(const U of[-.52,.52])m0(p,_[0]+I*U+q*(z*.5+.08),_[1]+E*U+A*(z*.5+.08),I,E,.09,.08,L-.04,L+.09);const F=M(w,v,1.9);m0(f,F[0]+q*(z*.5+.04),F[1]+A*(z*.5+.04),I,E,.14,.08,T+1.15,T+1.38),m0(d,F[0]+q*(z*.5+.07),F[1]+A*(z*.5+.07),I,E,.16,.14,T+2.38,T+2.52)}{const P=u,I=[-41.6,30.35],E=r0(P[0],P[1]),q=r0(I[0],I[1]),A=2.05,T=1.55;ae(t,P,I,.24,E-.3,E+A,q-.3,q+T,Math.min(E,q)),Me(t,P,I,.3,E+A,q+T,.07),Oe(s,P,I,.24,E-.3,E+A,q-.3,q+T);const D=I[0]-P[0],G=I[1]-P[1],C=Math.hypot(D,G),R=D/C,W=G/C,L=-W,_=R,N=o(e.base.pot),H=o(e.base.soil),F=o(e.leaf);F.seed=.65;for(let U=0;U<5;U++){const O=.14+U*.18,o0=e0(P[0],I[0],O)+L*.2,v0=e0(P[1],I[1],O)+_*.2,w0=r0(o0,v0)+1.05+U%2*.26;m0(N,o0,v0,R,W,.2,.16,w0-.16,w0-.04),m0(N,o0,v0,R,W,.26,.2,w0-.04,w0+.06),m0(H,o0,v0,R,W,.21,.15,w0+.04,w0+.08),m0(F,o0+L*.02,v0+_*.02,R,W,.24,.18,w0+.07,w0+.24)}}}function w5(e,o,t){const s=o(e.plaster),n=o(e.base.roof),a=o(e.maroonMetal),c=o(e.base.ironBlack),l=o(e.base.ironGreen),d=o(e.greyBin),p=o(e.base.steel),h=o(e.base.timberDark),m=o(e.base.timberBench),f=o(e.base.painted),r=Fe.recess.points,u=To(Fe.recess.top);for(let i=0;i+1<r.length;i++){const g=r[i],x=r[i+1],w=r0(g[0],g[1]),v=r0(x[0],x[1]);ae(t,g,x,Fe.recess.thickness,w-.3,u,v-.3,u,Math.min(w,v)),Me(t,g,x,Fe.recess.thickness+.06,u,u,.07)}{const i=r[0],g=r[1],x=g[0]-i[0],w=g[1]-i[1],v=Math.hypot(x,w),S=x/v,y=w/v,z=y,b=-S,M=[i[0]+S*.65+z*.34,i[1]+y*.65+b*.34],P=[g[0]-S*.75+z*.34,g[1]-y*.75+b*.34],I=r0(M[0],M[1])+.12,E=r0(P[0],P[1])+.12,q=.44;ae(t,M,P,.42,I-.3,I+q,E-.3,E+q,Math.min(I,E)),Me(t,M,P,.5,I+q,E+q,.07),Oe(s,M,P,.42,I-.3,I+q,E-.3,E+q);for(const A of[.16,.22]){const T=i[0]+S*.155+z*A,D=i[1]+y*.155+b*A;_0(f,zt(T,I-.1,D),zt(T,u-.04,D),.02,.02,8)}}{const i=Fe.buildings[0],g=i.ring,x=To(i.top),w=Zo(g),[v,S]=cn(g),y=r0(v,S)+.12;ho(s,s,g,w-.3,x,[],y);const z=No(_o(g),!0),b=z.map(([O,o0])=>{const v0=O-v,M0=o0-S,w0=Math.hypot(v0,M0)||1;return[O+v0/w0*.18,o0+M0/w0*.18]}),M=z.map(([O,o0])=>[e0(O,v,.32),e0(o0,S,.32)]);ho(n,n,b,x-.06,x+.05);for(let O=0;O<b.length;O++){const o0=(O+1)%b.length;n.quad(xt(b[o0][0],x+.05,b[o0][1]),xt(b[O][0],x+.05,b[O][1]),xt(M[O][0],x+.24,M[O][1]),xt(M[o0][0],x+.24,M[o0][1]))}n.horizontal(M,x+.24,!0);const P=g[3],I=g[2],E=I[0]-P[0],q=I[1]-P[1],A=Math.hypot(E,q),T=E/A,D=q/A,G=D,C=-T,R=Math.min(r0(P[0],P[1]),r0(I[0],I[1]))+.12,W=(O,o0,v0,M0)=>{const w0=P[0]+T*O,E0=P[1]+D*O,O0=Math.min(R+v0,x-.16);m0(c,w0+G*.02,E0+C*.02,T,D,o0+.08,.05,R,O0+.04,R),m0(a,w0+G*.036,E0+C*.036,T,D,o0,.04,R+.02,O0,R),M0&&m0(c,w0+G*.058,E0+C*.058,T,D,.03,.02,R+.02,O0),nn(e.base.ironBlack,e.yellowBin,o,w0+T*(o0*.26)+G*.055,E0+D*(o0*.26)+C*.055,T,D,G,C,(R+O0)*.56,.18,.22,.018)};W(1.42,1.78,2.04,!0),W(3.38,.94,1.88,!1);const L=g[0],_=g[1],N=1.15,H=8,F=[.06,.35,.65,.94],U=[];for(const O of F){const o0=[e0(P[0],I[0],O),e0(P[1],I[1],O)],v0=[e0(L[0],_[0],O),e0(L[1],_[1],O)],M0=[];for(let w0=0;w0<=H;w0++){const E0=w0/H,O0=x+.1+Math.sin(E0*Math.PI)*N;M0.push(zt(e0(o0[0],v0[0],E0),O0,e0(o0[1],v0[1],E0)))}U.push(M0);for(let w0=0;w0<H;w0++)_0(l,M0[w0],M0[w0+1],.018,.018,6)}for(let O=1;O<H;O++)for(let o0=0;o0+1<U.length;o0++)_0(l,U[o0][O],U[o0+1][O],.01,.01,5)}{const[i,g]=Fe.serviceGate.points,x=Math.min(r0(i[0],i[1]),r0(g[0],g[1]))+.12,w=x+Fe.serviceGate.height,v=g[0]-i[0],S=g[1]-i[1],y=Math.hypot(v,S),z=v/y,b=S/y,M=b,P=-z,I=(i[0]+g[0])*.5,E=(i[1]+g[1])*.5;m0(d,I,E,z,b,y,.08,x-.2,w),m0(c,I+M*.045,E+P*.045,z,b,.035,.025,x,w),m0(p,I+M*.045,E+P*.045,z,b,y+.06,.03,w-.05,w+.02)}{const i=Fe.buildings[1],g=i.ring,x=To(i.top),w=Zo(g),[v,S]=cn(g),y=r0(v,S)+.12;ho(s,s,g,w-.3,x,[],y);const z=No(_o(g),!0);for(let R=0;R<z.length;R++)Me(s,z[R],z[(R+1)%z.length],.24,x,x,.06);const b=g[3],M=g[2],P=M[0]-b[0],I=M[1]-b[1],E=Math.hypot(P,I),q=P/E,A=I/E,T=A,D=-q,G=(b[0]+M[0])*.5,C=(b[1]+M[1])*.5;m0(c,G+T*.02,C+D*.02,q,A,.86,.04,y+.4,x-.25),m0(d,G+T*.036,C+D*.036,q,A,.78,.03,y+.44,x-.29)}{const[i,g]=Fe.slattedGate.points,x=r0(i[0],i[1]),w=r0(g[0],g[1]),v=Fe.slattedGate.height,S=g[0]-i[0],y=g[1]-i[1],z=Math.hypot(S,y),b=S/z,M=y/z,P=M,I=-b;ae(h,i,g,.08,x-.3,x+v,w-.3,w+v);const E=4;for(let A=0;A<=E;A++){const T=A/E,D=e0(i[0],g[0],T),G=e0(i[1],g[1],T),C=e0(x,w,T);m0(c,D,G,b,M,.09,.14,C-.3,C+v+.04)}const q=15;for(let A=0;A<q;A++){const T=.12+A/q*(v-.2),D=[i[0]+P*.055,i[1]+I*.055],G=[g[0]+P*.055,g[1]+I*.055];ae(m,D,G,.03,x+T,x+T+.09,w+T,w+T+.09)}}}function x5(e,o,t){const s=o(e.plaster),n=o(e.base.roof),a=o(e.base.terracotta),c=o(e.sandstone),l=o(e.concrete),d=o(e.base.ironBlack),p=o(e.base.ironGreen),h=o(e.base.steel),m=o(e.base.glass),f=o(e.base.timberDark),r=o(e.breezeBlock),u=rc.buildings,i=y=>u.find(z=>z.id===y),g=Fe.hotelWing.ring,x=To(Fe.hotelWing.top),w=Zo(g);ho(t,n,g,w-.35,x,[],w),an(s,g,w-.35,x,.14);{const y=g[2],z=g[1],b=z[0]-y[0],M=z[1]-y[1],P=Math.hypot(b,M),I=b/P,E=M/P,q=-E,A=I;m0(a,(y[0]+z[0])*.5+q*.08,(y[1]+z[1])*.5+A*.08,I,E,P+.2,.24,x-.14,x+.08);{const C=[y[0]+I*6+q*.14,y[1]+E*6+A*.14],R=[y[0]+I*27+q*.14,y[1]+E*27+A*.14],W=r0(C[0],C[1]),L=r0(R[0],R[1]);ae(c,C,R,.26,W-.3,W+.72,L-.3,L+.72,Math.min(W,L)),Me(l,C,R,.32,W+.72,L+.72,.05)}const T=pa.features.find(C=>C.id==="picasso-stone-plinth");if(T){const[C,R]=T.points,W=r0(C[0],C[1]),L=r0(R[0],R[1]);ae(c,C,R,.24,W-.3,W+T.height,L-.3,L+T.height,Math.min(W,L)),Me(l,C,R,.3,W+T.height,L+T.height,.05)}{const C=pa.ramp.ring,R=Zo(C),W=R+pa.ramp.rise,L=C[0],_=C[1],N=C[3],H=4;for(let O=0;O<H;O++){const o0=O/H,v0=(O+1)/H,M0=e0(R+.16,W,v0),w0=[e0(L[0],_[0],o0),e0(L[1],_[1],o0)],E0=[e0(L[0],_[0],v0),e0(L[1],_[1],v0)],O0=[e0(N[0],C[2][0],v0),e0(N[1],C[2][1],v0)],G0=[e0(N[0],C[2][0],o0),e0(N[1],C[2][1],o0)];ao(l,[xt(w0[0],M0,w0[1]),xt(G0[0],M0,G0[1]),xt(O0[0],M0,O0[1]),xt(E0[0],M0,E0[1])],0,R-.25)}const F=zt(L[0],R+.96,L[1]),U=zt(_[0],W+.96,_[1]);_0(d,F,U,.02,.02,8),_0(d,zt(L[0],R+.52,L[1]),zt(_[0],W+.52,_[1]),.014,.014,6);for(let O=0;O<=3;O++){const o0=O/3,v0=e0(L[0],_[0],o0),M0=e0(L[1],_[1],o0),w0=e0(R,W,o0);_0(d,zt(v0,w0-.1,M0),zt(v0,w0+.96,M0),.018,.018,6)}}const D=A,G=-q;for(const C of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const R=y[0]+I*C,W=y[1]+E*C,L=x-1.06,_=1.65,N=1.1,H=_*.5,F=N*.5;m0(t,R+q*.032,W+A*.032,I,E,_+.14,.06,L+F,L+F+.055),m0(t,R+q*.032,W+A*.032,I,E,_+.14,.06,L-F-.055,L-F);for(const o0 of[-1,1])m0(t,R+I*(o0*(H+.035))+q*.032,W+E*(o0*(H+.035))+A*.032,I,E,.07,.06,L-F,L+F);const U=R+q*.024,O=W+A*.024;r.quadUV(xt(U-D*H,L-F,O-G*H),xt(U+D*H,L-F,O+G*H),xt(U+D*H,L+F,O+G*H),xt(U-D*H,L+F,O-G*H),[0,0],[_,0],[_,N],[0,N])}{const W=r0(-18.6,36.2),L=5.25;m0(l,-18.6,36.2,I,E,.34,.34,W-.2,W+.18),_0(p,zt(-18.6,W+.14,36.2),zt(-18.6,W+1.4,36.2),.07,.056,8),_0(h,zt(-18.6,W+1.38,36.2),zt(-18.6,W+L,36.2),.054,.038,8);const _=zt(-18.6+q*.85,W+L+.24,36.2+A*.85);_0(h,zt(-18.6,W+L-.06,36.2),_,.024,.018,6),m0(d,_.x+q*.14,_.z+A*.14,I,E,.22,.36,_.y-.04,_.y+.06),m0(o(e.base.ceramicWhite),_.x+q*.14,_.z+A*.14,I,E,.16,.26,_.y-.06,_.y-.035)}}const v=i("6465301UF1366N_part2");if(v){const y=v.ring,z=Zo(y),b=To(3.15);ho(t,t,y,z-.35,b,[],z),an(s,y,z-.35,b,.14);const M=No(_o(y),!0),[P,I]=cn(M),E=M.map(([T,D])=>{const G=T-P,C=D-I,R=Math.hypot(G,C)||1;return[T+G/R*.34,D+C/R*.34]});ho(t,l,E,b-.18,b+.06);const q=y[7],A=y[0];_0(h,zt(q[0],b+.95,q[1]),zt(A[0],b+.95,A[1]),.02,.02,6);for(let T=0;T<=5;T++){const D=T/5,G=e0(q[0],A[0],D),C=e0(q[1],A[1],D);_0(h,zt(G,b,C),zt(G,b+.95,C),.016,.016,6)}if(M.length>=4){const T=M[2],D=M[3],G=D[0]-T[0],C=D[1]-T[1],R=Math.hypot(G,C)||1,W=G/R,L=C/R,_=C/R,N=-G/R;{const H=e0(T[0],D[0],.35),F=e0(T[1],D[1],.35),U=r0(H,F),O=1.56,o0=2.08;m0(d,H+_*.018,F+N*.018,W,L,O+.08,.036,U-.05,U+o0+.04),m0(h,H+_*.032,F+N*.032,W,L,O,.032,U+.01,U+o0-.01);const v0=11;for(let M0=0;M0<v0;M0++){const w0=e0(-O*.46,O*.46,M0/(v0-1));m0(M0%2===0?o(e.base.painted):h,H+W*w0+_*.052,F+L*w0+N*.052,W,L,.045,.016,U+.03,U+o0-.03)}m0(d,H+_*.058,F+N*.058,W,L,.024,.016,U+.02,U+o0-.02),m0(d,H+W*.08+_*.068,F+L*.08+N*.068,W,L,.035,.03,U+.96,U+1.12)}{const H=e0(T[0],D[0],.78),F=e0(T[1],D[1],.78),U=r0(H,F),O=.72,o0=.86,v0=U+.52;m0(d,H+_*.018,F+N*.018,W,L,O+.05,.034,v0-.025,v0+o0+.025);for(let M0=0;M0<9;M0++){const w0=e0(v0+.05,v0+o0-.05,M0/8);m0(h,H+_*.038,F+N*.038,W,L,O-.02,.022,w0-.018,w0+.018)}}}{const T=yo.ax,D=yo.az;Zc(e,o,-10.1,49.2,T,D,1.38,1.04,1.34),Zc(e,o,-9.1,50.6,T,D,1.38,1.04,1.34)}}const S=i("6465301UF1366N_part4");if(S){const y=S.ring,z=Zo(y),b=To(12.8);ho(t,l,y,z-.4,b,[],z),an(s,y,z-.4,b,.16);const M=No(_o(y),!0);for(let G=0;G<M.length;G++){const C=M[G],R=M[(G+1)%M.length];ae(t,C,R,.32,b-.05,b+.55),Me(a,C,R,.4,b+.55,b+.55,.08)}const P=(G,C,R,W,L,_)=>{const N=C[0]-G[0],H=C[1]-G[1],F=Math.hypot(N,H),U=N/F,O=H/F,o0=[To(4.1),To(6.95),To(9.8)],v0=(F-1.6)/L;for(const E0 of o0){const O0=(G[0]+C[0])*.5+R*(_*.5),G0=(G[1]+C[1])*.5+W*(_*.5);m0(t,O0,G0,U,O,F-.25,_,E0-.24,E0),m0(l,O0,G0,U,O,F-.4,_-.08,E0-.27,E0-.235);const Y0=E0+.09,b0=E0+1.04,J0=G[0]+U*.3+R*(_-.06),nt=G[1]+O*.3+W*(_-.06),R0=C[0]-U*.3+R*(_-.06),y0=C[1]-O*.3+W*(_-.06);_0(h,zt(J0,b0,nt),zt(R0,b0,y0),.024,.024,6),_0(h,zt(J0,Y0,nt),zt(R0,Y0,y0),.016,.016,6);const rt=Math.floor((F-.6)/.28);for(let tt=0;tt<=rt;tt++){const q0=tt/rt,j0=e0(J0,R0,q0),K0=e0(nt,y0,q0),V=tt%12===0?.02:.01;_0(h,zt(j0,E0,K0),zt(j0,b0,K0),V,V,4)}for(let tt=0;tt<=L;tt++){const q0=.8+tt*v0,j0=G[0]+U*q0+R*(_*.48),K0=G[1]+O*q0+W*(_*.48);if(m0(t,j0,K0,U,O,.2,_*.94,E0,E0+2.68),m0(s,j0,K0,U,O,.05,_*.75,E0+.06,E0+2.55),tt<L){const V=.8+(tt+.5)*v0,K=G[0]+U*V,X=G[1]+O*V,t0=v0*.74;m0(l,K+R*.018,X+W*.018,U,O,v0-.22,.035,E0,E0+2.64),m0(d,K+R*.032,X+W*.032,U,O,t0+.04,.04,E0+.01,E0+2.24),m0(m,K+R*.056,X+W*.056,U,O,t0-.04,.025,E0+.04,E0+2.19),m0(f,K+R*.072,X+W*.072,U,O,t0+.06,.055,E0+2.18,E0+2.25),m0(f,K+R*.072,X+W*.072,U,O,t0+.06,.055,E0,E0+.05);for(const u0 of[-.5,-.16,.16,.5])m0(f,K+U*(u0*t0)+R*.074,X+O*(u0*t0)+W*.074,U,O,.052,.055,E0+.04,E0+2.2)}}}const M0=(G[0]+C[0])*.5+R*(_*.52),w0=(G[1]+C[1])*.5+W*(_*.52);m0(t,M0,w0,U,O,F-.15,_+.12,b-.26,b),m0(l,M0,w0,U,O,F-.3,_,b-.29,b-.255)},I=[-20.86,10.89],E=[11.55,48.76],q=Math.hypot(E[0]-I[0],E[1]-I[1]);P(I,E,-37.87/q,(E[0]-I[0])/q,11,1.65);const A=[-20,10.16],T=[-9.34,1.2],D=Math.hypot(T[0]-A[0],T[1]-A[1]);P(A,T,(T[1]-A[1])/D,-10.66/D,3,1.35)}}function b5(e,o,t){const s=o(e.plaster),n=o(e.base.terracotta),a=o(e.base.ironBlack),c=o(e.base.steel),l=o(e.base.painted),d=o(e.base.timberDark),p=o(e.base.awning);{const[h,m]=xs.tower.centre,f=xs.tower.turn*Math.PI/180,r=Math.cos(f),u=Math.sin(f),i=To(xs.tower.top),g=r0(h,m),x=g-.55,w=2.7*.5,v=2.15*.5,S=(D,G,C)=>[h+D*r-G*u,C,m+D*u+G*r],y=[[-1,-1],[1,-1],[1,1],[-1,1]],z=y.map(([D,G])=>S(D*w,G*w,x)),b=y.map(([D,G])=>S(D*v,G*v,i));for(let D=0;D<4;D++){const G=(D+1)%4;t.quadUV(z[G],z[D],b[D],b[G],[0,x-g],[2.7,x-g],[2.42,i-g],[.28,i-g])}t.quad(b[0],b[3],b[2],b[1]),t.quad(z[0],z[1],z[2],z[3]),m0(s,h,m,r,u,1.85,1.85,x,i-.12,g),m0(t,h,m,r,u,2.3,2.3,i-.16,i+.06);const M=i-1.56,P=i-.34,I=((M+P)*.5-x)/(i-x),E=e0(w,v,I),q=[{nx:u,nz:-r,tx:r,tz:u},{nx:r,nz:u,tx:-u,tz:r},{nx:-u,nz:r,tx:-r,tz:-u},{nx:-r,nz:-u,tx:u,tz:-r}];for(const D of q)for(const G of[-.36,0,.36]){const C=h+D.nx*(E+.012)+D.tx*G,R=m+D.nz*(E+.012)+D.tz*G;m0(a,C+D.nx*.008,R+D.nz*.008,D.tx,D.tz,.13,.036,M,P);for(const W of[-1,1])m0(t,C+D.tx*(W*.088)+D.nx*.032,R+D.tz*(W*.088)+D.nz*.032,D.tx,D.tz,.048,.075,M-.04,P+.04);m0(t,C+D.nx*.034,R+D.nz*.034,D.tx,D.tz,.224,.078,P,P+.05),m0(t,C+D.nx*.034,R+D.nz*.034,D.tx,D.tz,.224,.078,M-.05,M)}const A=i+2.85;m0(c,h,m,r,u,.24,.24,i+.04,i+.12),_0(c,zt(h,i+.06,m),zt(h,A,m),.032,.018,8);const T=(D,G,C,R,W)=>{const L=-C,_=G;_0(c,zt(h-G*R*.4,D,m-C*R*.4),zt(h+G*R*.6,D,m+C*R*.6),.014,.012,6);for(let N=0;N<W;N++){const H=N/(W-1),F=h+G*e0(-R*.38,R*.56,H),U=m+C*e0(-R*.38,R*.56,H),O=e0(.44,.19,H);_0(c,zt(F-L*O,D,U-_*O),zt(F+L*O,D,U+_*O),.009,.009,5)}};T(i+1.88,r,u,1.35,6),T(i+2.58,-u,r,1.05,5)}{const h=e1.ninetyMiles,m=h.ring,f=To(h.top),r=Zo(m);ho(t,t,m,r-.55,f,[],r),an(s,m,r-.55,f,.14);const u=No(_o(m),!0);for(let D=0;D<u.length;D++){const G=u[D],C=u[(D+1)%u.length];Me(t,G,C,.28,f,f,.08)}const i=m[0],g=m[1],x=g[0]-i[0],w=g[1]-i[1],v=Math.hypot(x,w),S=x/v,y=w/v,[z,b]=cn(m);let M=w/v,P=-x/v;((i[0]+g[0])*.5-z)*M+((i[1]+g[1])*.5-b)*P<0&&(M=-M,P=-P);const I=e1.sign,E=i[0]+S*I.along,q=i[1]+y*I.along;bs(e,o,"90miles",E,q,M,P,f-I.below-I.height*.5,I.width,I.height,.032,e.base.ironBlack,.02);const A=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],T=[2.45,2.2,2];for(let D=0;D+1<A.length;D++){const G=A[D],C=A[D+1],R=r0(G[0],G[1]),W=r0(C[0],C[1]),L=T[D];ae(t,G,C,.26,R-.55,R+L,W-.55,W+L,Math.min(R,W)),Me(t,G,C,.32,R+L,W+L,.07),Oe(s,G,C,.26,R-.55,R+L,W-.55,W+L);const _=C[0]-G[0],N=C[1]-G[1],H=Math.hypot(_,N),F=_/H,U=N/H,O=U,o0=-F,v0=(G[0]+C[0])*.5,M0=(G[1]+C[1])*.5,w0=(R+W)*.5;if(D===0){m0(a,v0+O*.132,M0+o0*.132,F,U,1.42,.045,w0-.08,w0+2.1);for(const nt of[-1,1])m0(l,v0+F*(nt*.33)+O*.15,M0+U*(nt*.33)+o0*.15,F,U,.62,.036,w0-.02,w0+2.04);m0(t,v0+O*.165,M0+o0*.165,F,U,1.56,.075,w0+2.1,w0+2.2);const E0=1.45,O0=.98,G0=[v0-F*E0+O*.14,M0-U*E0+o0*.14],Y0=[v0+F*E0+O*.14,M0+U*E0+o0*.14],b0=[Y0[0]+O*O0,Y0[1]+o0*O0],J0=[G0[0]+O*O0,G0[1]+o0*O0];ao(p,[xt(G0[0],w0+2.38,G0[1]),xt(Y0[0],w0+2.38,Y0[1]),xt(b0[0],w0+2.04,b0[1]),xt(J0[0],w0+2.04,J0[1])],.055),ae(p,J0,b0,.035,w0+1.88,w0+2.04),_0(a,zt(J0[0],w0+2,J0[1]),zt(b0[0],w0+2,b0[1]),.018,.018,6);for(const[nt,R0]of[[G0,J0],[Y0,b0]])_0(a,zt(nt[0],w0+2.06,nt[1]),zt(R0[0],w0+2,R0[1]),.014,.014,6),_0(a,zt(nt[0],w0+1.72,nt[1]),zt(R0[0],w0+2,R0[1]),.012,.012,6)}else D===1&&(m0(a,v0+O*.132,M0+o0*.132,F,U,1.08,.05,w0-.08,w0+1.92),m0(d,v0+O*.15,M0+o0*.15,F,U,.98,.04,w0-.02,w0+1.88))}}{const h=e1.gardenWall,m=h.points;for(let f=0;f+1<m.length;f++){const r=m[f],u=m[f+1],i=r0(r[0],r[1]),g=r0(u[0],u[1]);ae(t,r,u,h.thickness,i-.45,i+h.height,g-.45,g+h.height,Math.min(i,g)),Me(t,r,u,h.thickness+.06,i+h.height,g+h.height,.07),Oe(s,r,u,h.thickness,i-.45,i+h.height,g-.45,g+h.height)}for(const f of[m[0],m[m.length-1]]){const r=r0(f[0],f[1]);m0(t,f[0],f[1],1,0,.34,.34,r-.45,r+h.height+.12,r),m0(n,f[0],f[1],1,0,.4,.4,r+h.height+.12,r+h.height+.18)}}}function y5(e,o,t){const s=o(e.plaster),n=o(e.base.terracotta),a=o(e.concrete),c=o(e.sandstone),l=o(e.base.ironGreen),d=o(e.base.ironBlack),p=o(e.base.painted);{const m=xs.eastTerrace,f=m.ring,r=[f[2],f[1],f[0]];for(let R=0;R+1<r.length;R++){const W=r[R],L=r[R+1],_=Math.hypot(L[0]-W[0],L[1]-W[1]),N=Math.max(1,Math.round(_/5));for(let H=0;H<N;H++){const F=[e0(W[0],L[0],H/N),e0(W[1],L[1],H/N)],U=[e0(W[0],L[0],(H+1)/N),e0(W[1],L[1],(H+1)/N)],O=r0(F[0],F[1]),o0=r0(U[0],U[1]);ae(t,F,U,m.wallThickness,O-.35,O+m.wallHeight,o0-.35,o0+m.wallHeight,Math.min(O,o0)),Me(n,F,U,m.wallThickness+.08,O+m.wallHeight,o0+m.wallHeight,.07),Oe(s,F,U,m.wallThickness,O-.35,O+m.wallHeight,o0-.35,o0+m.wallHeight)}}const u=Zo(f);ho(a,a,f,u-.3,u+.14);const i=rc.buildings.find(R=>R.id==="6465801UF1366N_part3"),g=f[3],x=f[4],v=(r0(g[0],g[1])+r0(x[0],x[1]))*.5+3.6;if(i){const R=Zo(i.ring);ho(t,t,i.ring,R-.35,v,[],R),an(s,i.ring,R-.35,v,.14)}const S=x[0]-g[0],y=x[1]-g[1],z=Math.hypot(S,y),b=S/z,M=y/z,P=-M,I=b,E=1.8,q=.2,A=[g[0]-b*.2,g[1]-M*.2],T=[x[0]+b*.2,x[1]+M*.2],D=[T[0]+P*E,T[1]+I*E],G=[A[0]+P*E,A[1]+I*E];ao(s,[xt(A[0],v,A[1]),xt(G[0],v,G[1]),xt(D[0],v,D[1]),xt(T[0],v,T[1])],q);const C=v-q;for(let R=.9;R<=z-.5;R+=2.6){const W=[g[0]+b*R-P*.08,g[1]+M*R-I*.08],L=[g[0]+b*R+P*(E-.14),g[1]+M*R+I*(E-.14)];ae(s,W,L,.22,C-.34,C+.02,C-.22,C+.02)}}const h=os(34.65,-2.78);{const m=Ba.points,f=[m[0],m[1],h],r=Ba.thickness,u=(i,g,x,w,v,S,y)=>{const z=r0(i[0],i[1])+.12,b=i[0]+w*(r*.5),M=i[1]+v*(r*.5);m0(d,b+w*.012,M+v*.012,g,x,S+.08,.03,z-.04,z+y+.04),m0(t,b+w*.04,M+v*.04,g,x,S+.22,.075,z+y+.03,z+y+.13);for(const P of[-1,1]){m0(t,b+g*(P*(S*.5+.065))+w*.038,M+x*(P*(S*.5+.065))+v*.038,g,x,.09,.07,z-.04,z+y+.06);const I=b+g*(P*S*.25)+w*.025,E=M+x*(P*S*.25)+v*.025;m0(p,I,E,g,x,S*.47,.035,z,z+y);for(const[q,A]of[[.14,y*.44],[y*.52,y-.14]])m0(d,I+w*.018,E+v*.018,g,x,S*.34,.012,z+q,z+A),m0(p,I+w*.022,E+v*.022,g,x,S*.3,.014,z+q+.025,z+A-.025)}m0(d,b+w*.044,M+v*.044,g,x,.018,.012,z,z+y)};for(let i=0;i+1<f.length;i++){const g=f[i],x=f[i+1],w=x[0]-g[0],v=x[1]-g[1],S=Math.hypot(w,v),y=w/S,z=v/S,b=z,M=-y,P=Math.max(2,Math.round(S/4.2));for(let I=0;I<P;I++){const E=[e0(g[0],x[0],I/P),e0(g[1],x[1],I/P)],q=[e0(g[0],x[0],(I+1)/P),e0(g[1],x[1],(I+1)/P)],A=r0((E[0]+q[0])*.5,(E[1]+q[1])*.5),T=i===1&&I===P-1?2.38:i===1?2.22:2.12,D=A+T,G=Math.min(r0(E[0],E[1]),r0(q[0],q[1]));ae(t,E,q,r,G-.45,D,G-.45,D,G),Me(t,E,q,r+.08,D,D,.08),Oe(s,E,q,r,G-.45,D);const C=r0(E[0],E[1]);m0(t,E[0]+b*.09,E[1]+M*.09,y,z,.38,r+.2,C-.45,D+.1,C),m0(t,E[0]+b*.09,E[1]+M*.09,y,z,.44,r+.26,D+.1,D+.16)}if(i===f.length-2){const I=r0(x[0],x[1]),E=2.46;m0(t,x[0]+b*.08,x[1]+M*.08,y,z,.46,r+.24,I-.45,I+E,I),m0(t,x[0]+b*.08,x[1]+M*.08,y,z,.52,r+.3,I+E,I+E+.08,I);const q=[x[0]-b*4.2,x[1]-M*4.2],A=r0(q[0],q[1]);ae(t,x,q,.28,I-.45,I+2.25,A-.45,A+2.25,Math.min(I,A)),Me(t,x,q,.34,I+2.25,A+2.25,.07),Oe(s,x,q,.28,I-.45,I+2.25,A-.45,A+2.25)}i===1&&(u([e0(g[0],x[0],.72),e0(g[1],x[1],.72)],y,z,b,M,1.62,1.98),u([e0(g[0],x[0],.28),e0(g[1],x[1],.28)],y,z,b,M,1.5,1.88))}}{const m=os(35.65,-2.92),f=[h,m,[23.2,98.8],[18.5,99.6],[11.5,102]],r=.78,u=1.38;for(let i=0;i+1<f.length;i++){const g=f[i],x=f[i+1],w=r0(g[0],g[1]),v=r0(x[0],x[1]),S=Math.min(w,v);ae(c,g,x,.34,w-.4,w+r,v-.4,v+r,S),Me(a,g,x,.4,w+r,v+r,.06);const y=Math.hypot(x[0]-g[0],x[1]-g[1]),z=w+r+.06+u,b=v+r+.06+u,M=w+r+.14,P=v+r+.14;_0(l,zt(g[0],z,g[1]),zt(x[0],b,x[1]),.022,.022,6),_0(l,zt(g[0],M,g[1]),zt(x[0],P,x[1]),.018,.018,6);const I=Math.max(1,Math.round(y/2.2));for(let q=0;q<=I;q++){const A=q/I,T=e0(g[0],x[0],A),D=e0(g[1],x[1],A),G=e0(w+r+.04,v+r+.04,A),C=e0(z+.04,b+.04,A);m0(l,T,D,1,0,.055,.055,G,C)}const E=Math.max(2,Math.floor(y/.15));for(let q=1;q<E;q++){const A=q/E,T=e0(g[0],x[0],A),D=e0(g[1],x[1],A),G=e0(M,P,A),C=e0(z,b,A);_0(l,zt(T,G,D),zt(T,C,D),.01,.01,4)}}}}function M5(e,o,t){const s=o(e.plaster),n=o(e.base.roof),a=o(e.base.terracotta),c=o(e.concrete),l=o(e.greyBin),d=o(e.base.glass),p=o(e.base.timberDark),h=o(e.base.timber),m=o(e.azulejo),f=o(e.base.ironBlack),r=o(e.base.ironGreen),u=o(e.base.steel),i=o(e.base.lawn),g=rc.buildings;for(const x of g){if(!x.floors||x.floors<=0||!x.ring||x.ring.length<3||r5.has(x.id)||i5.has(x.id))continue;const w=_o(x.ring);if(w.length<3||Math.abs(fo(w))<1)continue;const[v,S,y,z]=pc(w),[b,M]=cn(w),P=b>=-118&&y>=-118,I=b>=-136&&M<=-25;if(!P&&!I||v>44||z<-85||S>106)continue;const E=Zo(w),q=r0(b,M),A=x.floors>=5,T=x.id==="6364501UF1366S_part5",D=x.id==="6365201UF1366N_part2",G=x.id==="6265501UF1366N_part4",C=x.id==="6265501UF1366N_part5",R=A?Ne(x.floors,5,11)*3.05:G?3.45:x.floors===1?3.25:6.15,W=q+R,L=T||G||C,_=G||C||T||D||A,N=_?t:s;if(ho(N,A?c:L?N:n,w,E-.45,W,x.holes??[],E),_&&an(s,w,E-.45,W,.14),A){const H=No(w,!0);for(let F=0;F<H.length;F++){const U=H[F],O=H[(F+1)%H.length];ae(t,U,O,.34,W-.05,W+.7),Me(t,U,O,.4,W+.7,W+.7,.07);const o0=O[0]-U[0],v0=O[1]-U[1],M0=Math.hypot(o0,v0);if(M0<4.5)continue;const w0=o0/M0,E0=v0/M0,O0=v0/M0,G0=-o0/M0,Y0=Math.min(x.floors,10),b0=1.25,J0=Math.max(2,Math.floor((M0-1.2)/3.8)),nt=(M0-1.2)/J0;for(let R0=1;R0<Y0;R0++){const y0=q+R0*3.05;m0(t,(U[0]+O[0])*.5+O0*(b0*.5),(U[1]+O[1])*.5+G0*(b0*.5),w0,E0,M0-.5,b0,y0-.2,y0+.04),m0(c,(U[0]+O[0])*.5+O0*(b0*.5),(U[1]+O[1])*.5+G0*(b0*.5),w0,E0,M0-.65,b0-.08,y0-.23,y0-.195);const rt=U[0]+w0*.45+O0*(b0-.06),tt=U[1]+E0*.45+G0*(b0-.06),q0=O[0]-w0*.45+O0*(b0-.06),j0=O[1]-E0*.45+G0*(b0-.06);_0(u,zt(rt,y0+1.04,tt),zt(q0,y0+1.04,j0),.022,.022,5),_0(u,zt(rt,y0+.12,tt),zt(q0,y0+.12,j0),.015,.015,5);const K0=Math.max(4,Math.floor((M0-.9)/.55));for(let V=0;V<=K0;V++){const K=V/K0,X=e0(rt,q0,K),t0=e0(tt,j0,K);_0(u,zt(X,y0+.04,t0),zt(X,y0+1.04,t0),.011,.011,4)}for(let V=0;V<=J0;V++){const K=.6+V*nt;if(m0(t,U[0]+w0*K+O0*(b0*.48),U[1]+E0*K+G0*(b0*.48),w0,E0,.18,b0*.92,y0+.04,y0+2.86),V<J0){const X=.6+(V+.5)*nt,t0=U[0]+w0*X,u0=U[1]+E0*X,Z=nt*.72;m0(c,t0+O0*.016,u0+G0*.016,w0,E0,nt-.2,.032,y0+.04,y0+2.8),m0(f,t0+O0*.03,u0+G0*.03,w0,E0,Z,.036,y0+.06,y0+2.26),m0(d,t0+O0*.052,u0+G0*.052,w0,E0,Z-.08,.024,y0+.1,y0+2.22),m0(p,t0+O0*.066,u0+G0*.066,w0,E0,Z+.04,.045,y0+2.2,y0+2.27);for(const f0 of[-.5,0,.5])m0(p,t0+w0*(f0*Z)+O0*.066,u0+E0*(f0*Z)+G0*.066,w0,E0,.05,.045,y0+.08,y0+2.22)}}}}}else{const H=No(w,!0);if(L)for(let F=0;F<H.length;F++){const U=H[F],O=H[(F+1)%H.length];ae(t,U,O,.28,W-.05,W+.34),Me(t,U,O,.34,W+.34,W+.34,.07)}else h5(n,a,w,W,x.holes??[]);for(let F=0;F<H.length;F++){if(T&&(F===4||F===8||F===19)||D&&(F===0||F===6)||G||C)continue;const U=H[F],O=H[(F+1)%H.length],o0=O[0]-U[0],v0=O[1]-U[1],M0=Math.hypot(o0,v0);if(M0<3.6)continue;const w0=(U[0]+O[0])*.5,E0=(U[1]+O[1])*.5;if(w0<-122||w0>34||E0<-75||E0>92)continue;const O0=o0/M0,G0=v0/M0,Y0=v0/M0,b0=-o0/M0,J0=r0(w0,E0),nt=Math.min(3,Math.max(1,Math.floor((M0-1.2)/3.4)));for(let R0=0;R0<nt;R0++){const y0=(R0+.5)/nt,rt=e0(U[0],O[0],y0),tt=e0(U[1],O[1],y0),q0=r0(rt,tt);Yc(e,o,rt,tt,O0,G0,Y0,b0,q0+1.05,1.05,1.2,!0),x.floors>=2&&Yc(e,o,rt,tt,O0,G0,Y0,b0,q0+3.95,1.05,1.2,!0)}M0>5&&F===0&&nn(e.base.timberDark,e.base.ceramicWhite,o,U[0]+O0*.75,U[1]+G0*.75,O0,G0,Y0,b0,J0+1.55,.24,.18,.025)}if(G){const F=H[0],U=H[1],O=U[0]-F[0],o0=U[1]-F[1],v0=Math.hypot(O,o0)||1,M0=O/v0,w0=o0/v0,E0=o0/v0,O0=-O/v0;{const G0=e0(F[0],U[0],.84),Y0=e0(F[1],U[1],.84),b0=r0(G0,Y0),J0=1.02,nt=2.08;m0(f,G0+E0*.02,Y0+O0*.02,M0,w0,J0+.08,.04,b0-.05,b0+nt+.04),m0(h,G0+E0*.036,Y0+O0*.036,M0,w0,J0,.04,b0,b0+nt);for(const R0 of[-.46,0,.46])m0(p,G0+M0*(R0*J0)+E0*.056,Y0+w0*(R0*J0)+O0*.056,M0,w0,.045,.018,b0+.02,b0+nt-.02);m0(u,G0-M0*.36+E0*.068,Y0-w0*.36+O0*.068,M0,w0,.03,.035,b0+.98,b0+1.12),nn(e.base.ironBlack,e.base.ceramicWhite,o,G0-M0*.72,Y0-w0*.72,M0,w0,E0,O0,b0+1.56,.22,.16,.02),m0(f,G0-M0*.72+E0*.08,Y0-w0*.72+O0*.08,M0,w0,.14,.14,b0+1.78,b0+2.04)}{const G0=e0(F[0],U[0],.48),Y0=e0(F[1],U[1],.48);xn(e,o,G0,Y0,M0,w0,E0,O0,r0(G0,Y0)+1.02,1.56,1.16,.16);const b0=e0(F[0],U[0],.16),J0=e0(F[1],U[1],.16);xn(e,o,b0,J0,M0,w0,E0,O0,r0(b0,J0)+1.04,.9,1.08,.24)}{const G0=e0(F[0],U[0],.52)-E0*1.4,Y0=e0(F[1],U[1],.52)-O0*1.4,b0=2.45;m0(t,G0,Y0,M0,w0,3.6,3.2,W-.1,W+b0,q),m0(s,G0,Y0,M0,w0,3.3,2.9,W-.1,W+b0-.08,q),m0(t,G0,Y0,M0,w0,3.74,3.34,W+b0,W+b0+.07,q),xn(e,o,G0+E0*1.6,Y0+O0*1.6,M0,w0,E0,O0,W+.72,.78,1.02,.32)}if(H.length>=8){const G0=H[7],Y0=H[0],b0=Y0[0]-G0[0],J0=Y0[1]-G0[1],nt=Math.hypot(b0,J0)||1,R0=b0/nt,y0=J0/nt,rt=J0/nt,tt=-b0/nt,q0=(G0[0]+Y0[0])*.5,j0=(G0[1]+Y0[1])*.5;xn(e,o,q0,j0,R0,y0,rt,tt,r0(q0,j0)+1.05,1.15,1.12,.22)}}if(C)for(let F=0;F<H.length;F++){const U=H[F],O=H[(F+1)%H.length],o0=O[0]-U[0],v0=O[1]-U[1],M0=Math.hypot(o0,v0);if(M0<3)continue;const w0=o0/M0,E0=v0/M0,O0=v0/M0,G0=-o0/M0;if(O0<.25&&G0>-.25)continue;const Y0=(U[0]+O[0])*.5,b0=(U[1]+O[1])*.5,J0=r0(Y0,b0);xn(e,o,Y0,b0,w0,E0,O0,G0,J0+3.85,1.05,1.18,.24)}if(D){const F=on.southGableWall,[U,O]=F.wallStart,[o0,v0]=F.wallEnd,M0=o0-U,w0=v0-O,E0=Math.hypot(M0,w0)||1,O0=M0/E0,G0=w0/E0,Y0=w0/E0,b0=-M0/E0,J0=-Y0,nt=-b0,R0=o(e.base.painted),y0=F.window,rt=e0(U,o0,y0.t),tt=e0(O,v0,y0.t),q0=r0(rt,tt),j0=y0.width*.5,K0=q0+y0.sillHeight,V=q0+y0.springHeight,K=y0.archTopHeight-y0.springHeight,X=10;for(let Z=0;Z<X;Z++){const f0=-j0+y0.width*Z/X,p0=-j0+y0.width*(Z+1)/X,x0=(f0+p0)*.5,S0=p0-f0+.004,z0=x0/j0,F0=V+K*Math.sqrt(Math.max(0,1-z0*z0));m0(d,rt+O0*x0+Y0*.015,tt+G0*x0+b0*.015,O0,G0,S0,.03,K0+.01,F0);const W0=j0+.07,X0=x0/W0,st=V+(K+.08)*Math.sqrt(Math.max(0,1-X0*X0));m0(t,rt+O0*x0+Y0*.025,tt+G0*x0+b0*.025,O0,G0,S0+.012,.05,F0,st)}m0(t,rt+Y0*.045,tt+b0*.045,O0,G0,y0.width+.14,.09,K0-.05,K0+.01);const t0=y0.grilleDepth,u0=V+.04;for(let Z=0;Z<y0.verticalBars;Z++){const f0=e0(-j0,j0,Z/(y0.verticalBars-1)),p0=rt+O0*f0+Y0*t0,x0=tt+G0*f0+b0*t0;_0(f,zt(p0,K0+.01,x0),zt(p0,u0,x0),.01,.01,6)}for(let Z=0;Z<y0.horizontalBars;Z++){const f0=e0(K0+.06,u0-.06,Z/(y0.horizontalBars-1));_0(f,zt(rt-O0*(j0+.015)+Y0*t0,f0,tt-G0*(j0+.015)+b0*t0),zt(rt+O0*(j0+.015)+Y0*t0,f0,tt+G0*(j0+.015)+b0*t0),.011,.011,6)}for(const Z of[-1,1])for(const f0 of[K0+.12,u0-.1]){const p0=rt+O0*(Z*j0),x0=tt+G0*(Z*j0);_0(f,zt(p0,f0,x0),zt(p0+Y0*t0,f0,x0+b0*t0),.009,.009,5)}{const Z=e0(U,o0,.91),f0=e0(O,v0,.91),p0=r0(Z,f0),x0=p0+.44,S0=p0+1.04;m0(R0,Z+Y0*.011,f0+b0*.011,O0,G0,.44,.022,x0-.01,S0+.01),m0(f,Z+Y0*.014,f0+b0*.014,O0,G0,.38,.024,x0+.025,S0-.025),m0(R0,Z+Y0*.018,f0+b0*.018,O0,G0,.35,.028,x0+.038,S0-.038),m0(u,Z-O0*.12+Y0*.033,f0-G0*.12+b0*.033,O0,G0,.03,.01,(x0+S0)*.5-.028,(x0+S0)*.5+.028)}{const Z=F.downpipe,f0=e0(U,o0,Z.t)+Y0*Z.offsetFromWall,p0=e0(O,v0,Z.t)+b0*Z.offsetFromWall,x0=r0(f0,p0);_0(R0,zt(f0,x0+Z.bottomHeight,p0),zt(f0,x0+Z.topHeight,p0),Z.radius,Z.radius,10),_0(R0,zt(f0,x0+Z.topHeight-.1,p0),zt(f0,x0+Z.topHeight+.02,p0),Z.radius*1.15,Z.radius*1.55,10);for(const S0 of[.14,.52,.88]){const z0=x0+e0(Z.bottomHeight,Z.topHeight,S0);_0(R0,zt(f0,z0-.015,p0),zt(f0,z0+.015,p0),Z.radius*1.18,Z.radius*1.18,10)}}for(let f0=0;f0<6;f0++){const p0=[e0(U,o0,f0/6)+Y0*.015,e0(O,v0,f0/6)+b0*.015],x0=[e0(U,o0,(f0+1)/6)+Y0*.015,e0(O,v0,(f0+1)/6)+b0*.015],S0=r0(p0[0],p0[1]),z0=r0(x0[0],x0[1]);ae(l,p0,x0,.03,S0-.06,S0+.14,z0-.06,z0+.14,Math.min(S0,z0))}{const Z=[U+J0*.14,O+nt*.14],f0=[o0+J0*.14,v0+nt*.14];Me(t,Z,f0,.34,W+.06,W+.06,.14);const p0=Math.floor((E0-.6)/.22);for(let x0=0;x0<=p0;x0++){const S0=.04+.92*(x0/Math.max(1,p0)),z0=e0(U,o0,S0),F0=e0(O,v0,S0);_0(a,zt(z0+J0*.24,W+.14,F0+nt*.24),zt(z0+J0*.95,W+.34,F0+nt*.95),.085,.08,6)}}{const Z=e0(U,o0,.56)+J0*1.15,f0=e0(O,v0,.56)+nt*1.15,p0=W-.05,x0=W+1.08;m0(t,Z,f0,O0,G0,1.18,.64,p0,x0,q),m0(s,Z,f0,O0,G0,.9,.36,p0,x0-.08,q),m0(t,Z,f0,O0,G0,1.24,.7,x0-.08,x0+.04,q);const S0=x0+.04,z0=S0+.36,F0=.44,W0=.52;m0(f,Z,f0,O0,G0,F0*.62,W0*.78,S0,S0+.22);const X0=6;for(let st=0;st<X0;st++){const Y=st/X0,d0=(st+1)/X0,L0=(Y+d0)*.5,Q0=F0*(1-L0*.85),pt=e0(S0,z0,Y),yt=e0(S0,z0,d0)+.015;for(const $0 of[-1,1]){const at=$0*(Q0*.5);m0(a,Z+O0*at,f0+G0*at,O0,G0,.075,W0,pt,yt)}}_0(a,zt(Z-J0*(W0*.52),z0+.02,f0-nt*(W0*.52)),zt(Z+J0*(W0*.52),z0+.02,f0+nt*(W0*.52)),.055,.055,6)}{const Z=ce(136.15,-1.9),f0=ce(139.55,-1.9),p0=ce(136.15,-4.1),x0=ce(139.55,-4.1),S0=.44,z0=r0(Z[0],Z[1]),F0=r0(f0[0],f0[1]),W0=r0(p0[0],p0[1]);ae(t,Z,f0,.28,z0-.35,z0+S0,F0-.35,F0+S0,Math.min(z0,F0)),Me(t,Z,f0,.34,z0+S0,F0+S0,.055),Oe(s,Z,f0,.28,z0-.35,z0+S0,F0-.35,F0+S0),ae(t,Z,p0,.28,z0-.35,z0+S0,W0-.35,W0+S0,Math.min(z0,W0)),Me(t,Z,p0,.34,z0+S0,W0+S0,.055),Oe(s,Z,p0,.28,z0-.35,z0+S0,W0-.35,W0+S0);const X0=Math.min(z0,F0,W0)+S0-.04;ho(i,i,[Z,f0,x0,p0],X0-.35,X0);const[st,Y]=on.junctionLantern.at,d0=r0(st,Y);m0(t,st,Y,O0,G0,.54,.54,d0-.3,d0+S0+.02,d0),m0(r,st,Y,O0,G0,.28,.28,d0+S0+.01,d0+S0+.06);for(const L0 of[-.1,.1])for(const Q0 of[-.1,.1]){const pt=st+O0*L0-G0*Q0,yt=Y+G0*L0+O0*Q0;_0(u,zt(pt,d0+S0+.05,yt),zt(pt,d0+S0+.085,yt),.013,.013,6)}}}}}{const x=[-62.95,53.61],w=[-49.77,45.71],v=w[0]-x[0],S=w[1]-x[1],y=Math.hypot(v,S),z=v/y,b=S/y,M=b,P=-z,I=e0(x[0],w[0],.72),E=e0(x[1],w[1],.72),q=r0(I,E),A=2.6,T=.55,D=q+2.05,G=.98;for(const b0 of[-1,1]){const J0=I+z*(b0*(G+.24))+M*(T*.5),nt=E+b*(b0*(G+.24))+P*(T*.5);m0(t,J0,nt,z,b,.48,T,q-.3,q+3.2,q)}const C=10;for(let b0=0;b0<C;b0++){const J0=e0(-G,G,b0/C),nt=e0(-G,G,(b0+1)/C),R0=(J0+nt)*.5,y0=D+Math.sqrt(Math.max(0,G*G-R0*R0));m0(t,I+z*R0+M*(T*.5),E+b*R0+P*(T*.5),z,b,nt-J0+.02,T,y0,q+3.2,q)}m0(t,I+M*(T*.52),E+P*(T*.52),z,b,A+.14,T+.1,q+3.18,q+3.3,q),m0(d,I+M*.06,E+P*.06,z,b,1.72,.05,q+.04,q+2.38),m0(p,I+M*.09,E+P*.09,z,b,.07,.06,q+.04,q+2.38),m0(p,I+M*.09,E+P*.09,z,b,1.8,.06,q+2.36,q+2.44);for(const b0 of[-1,1])m0(p,I+z*(b0*.88)+M*.09,E+b*(b0*.88)+P*.09,z,b,.07,.06,q+.04,q+2.38);bs(e,o,"comunidad",I+M*T,E+P*T,M,P,q+2.94,2.3,.56,.026,e.base.timberDark,.02);const R=e0(x[0],w[0],.48),W=e0(x[1],w[1],.48),L=r0(R,W);bs(e,o,"oficinas-board",R,W,M,P,L+2.15,1.35,.92,.032,e.base.timberDark,.035);for(const[b0,J0,nt,R0]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const y0=e0(x[0],w[0],b0),rt=e0(x[1],w[1],b0),tt=r0(y0,rt);m0(d,y0+M*.03,rt+P*.03,z,b,J0-.14,.04,tt+nt+.06,tt+R0-.06),m0(p,y0+M*.05,rt+P*.05,z,b,J0,.06,tt+R0-.08,tt+R0),m0(p,y0+M*.05,rt+P*.05,z,b,J0,.06,tt+nt,tt+nt+.08);for(const q0 of[-1,1])m0(p,y0+z*(q0*(J0*.5-.04))+M*.05,rt+b*(q0*(J0*.5-.04))+P*.05,z,b,.08,.06,tt+nt,tt+R0);m0(t,y0+M*.16,rt+P*.16,z,b,J0+.36,.26,tt+R0+.04,tt+R0+.16,tt)}const _=[-49.37,46.04],N=[-45.29,43.53],H=N[0]-_[0],F=N[1]-_[1],U=Math.hypot(H,F),O=H/U,o0=F/U,v0=o0,M0=-O,w0=e0(_[0],N[0],.5),E0=e0(_[1],N[1],.5),O0=r0(w0,E0);m0(d,w0+v0*.04,E0+M0*.04,O,o0,1.45,.05,O0+.05,O0+2.25),m0(p,w0+v0*.06,E0+M0*.06,O,o0,1.55,.06,O0+2.22,O0+2.3),m0(p,w0+v0*.06,E0+M0*.06,O,o0,.07,.06,O0+.05,O0+2.25),bs(e,o,"comunidad",w0,E0,v0,M0,O0+2.86,2.45,.56,.03,e.base.timberDark,.02);const G0=-47.6,Y0=35.8;u5(e,o,G0,Y0,-.45,-.89,r0(G0,Y0)+.04)}{const x=ds.frame.origin,w=ds.frame.toward,v=Qt(x,[w[0]-x[0],w[1]-x[1]]),S=(A,T)=>n0(v,A,-T),y=v.ax,z=v.az,b=.62,M=1.05,P=ds.wall.thickness,I=ds.wall.pierWidth,E=(A,T)=>{const[D,G]=S(A,T),C=r0(D,G);m0(s,D,G,y,z,I,I,C-.28,C+M,C),m0(s,D,G,y,z,I+.06,I+.06,C+M,C+M+.05)},q=(A,T,D,G,C,R)=>{const W=S(A,T),L=S(D,G);if(Math.hypot(L[0]-W[0],L[1]-W[1])<.15)return;const _=r0(W[0],W[1]),N=r0(L[0],L[1]);ae(s,W,L,R,_-.28,_+C,N-.28,N+C,Math.min(_,N)),Me(s,W,L,R+.05,_+C,N+C,.05)};for(const A of ds.patios){const T=A.kind==="verge",D=T?ds.wall.vergeHeight:b,G=T?ds.wall.vergeThickness:P,C="gate"in A&&Array.isArray(A.gate)?A.gate:null;if(C){const[R,W]=C;R-A.s0>.35&&q(A.s0,A.oFront,R-I*.4,A.oFront,D,G),A.s1-W>.35&&q(W+I*.4,A.oFront,A.s1,A.oFront,D,G),E(R,A.oFront),E(W,A.oFront);const L=S(R+I*.45,A.oFront),_=S(W-I*.45,A.oFront),N=Math.min(r0(L[0],L[1]),r0(_[0],_[1]));if(Math.hypot(_[0]-L[0],_[1]-L[1])>.3){ae(p,L,_,.045,N+.22,N+.29),ae(p,L,_,.045,N+.78,N+.85);const F=7;for(let U=0;U<F;U++){const O=(U+.5)/F,o0=e0(L[0],_[0],O),v0=e0(L[1],_[1],O);m0(h,o0,v0,y,z,.065,.032,N+.06,N+.96)}}}else q(A.s0,A.oFront,A.s1,A.oFront,D,G);if(T||(E(A.s0,A.oFront),E(A.s1,A.oFront)),A.northWall&&q(A.s0,A.oFront,A.s0,A.oBack,b+.25,P),A.southWall&&q(A.s1,A.oFront,A.s1,A.oBack,b+.25,P),A.bench&&C){const R=C[0]>(A.s0+A.s1)*.5?A.s0+1.35:A.s1-1.35,[W,L]=S(R,A.oFront-.55),_=r0(W,L);m0(s,W,L,y,z,1.15,.42,_-.22,_+.46,_),m0(m,W,L,y,z,1.18,.44,_+.46,_+.5)}}}}function S5(e,o){const t=o(l5());m5(e,o,t),v5(e,o,t),g5(e,o,t),w5(e,o,t),x5(e,o,t),b5(e,o,t),y5(e,o,t),M5(e,o,t)}const Jr=()=>It({key:"e1-clay",surface:br+`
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
}`});function Ss(e,o,t,s,n){(t[2]-o[2])*(n[0]-o[0])-(t[0]-o[0])*(n[2]-o[2])>=0?e.quad(o,t,s,n):e.quad(o,n,s,t)}function Q1(e,o,t,s,n,a,c,l,d){(t[2]-o[2])*(n[0]-o[0])-(t[0]-o[0])*(n[2]-o[2])>=0?e.quadUV(o,t,s,n,a,c,l,d):e.quadUV(o,n,s,t,a,d,l,c)}function tn(e,o,t,s,n,a,c,l,d,p){const h=Cn(o,t,n);h[0]*p[0]+h[1]*p[1]+h[2]*p[2]>=0?e.quadUV(o,t,s,n,a,c,l,d):e.quadUV(o,n,s,t,a,d,l,c)}function Ae(e,o,t,s){const[n,a,c,l]=o,p=(a[2]-n[2])*(l[0]-n[0])-(a[0]-n[0])*(l[2]-n[2])>=0?[n,a,c,l]:[n,l,c,a],h=Math.min(p[0][1],p[1][1],p[2][1],p[3][1]),m=s!==void 0?Math.min(s,h-.02):void 0;ao(e,p,Math.max(.02,t),m)}function tc(e,o,t,s,n,a,c){const l=(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2]);if(Math.abs(l)<1e-8)return;const[d,p,h,m,f,r]=l>0?[o,t,s,n,a,c]:[o,s,t,n,c,a],u=Cn(d,p,h),i=e.vertex(d,u,m[0],m[1]),g=e.vertex(p,u,f[0],f[1]),x=e.vertex(h,u,r[0],r[1]);e.tri(i,g,x)}function I1(e,o,t,s){if(e.length<3)return[];const n=[],a=c=>s?c[o]>=t-1e-9:c[o]<=t+1e-9;for(let c=0;c<e.length;c++){const l=e[c],d=e[(c+e.length-1)%e.length],p=a(l),h=a(d);if(p!==h){const m=l[o]-d[o],f=Math.abs(m)>1e-12?(t-d[o])/m:0,r=o===0?1:0,u=[0,0];u[o]=t,u[r]=d[r]+f*(l[r]-d[r]),n.push(u)}p&&n.push(l)}return n}function Ye(e,o,t,s,n=[],a=(c,l)=>[c,l]){const c=i=>i.length>1&&i[0][0]===i[i.length-1][0]&&i[0][1]===i[i.length-1][1]?i.slice(0,-1):[...i],l=c(o);if(l.length<3)return;const d=n.map(c).filter(i=>i.length>=3),p=[...l,...d.flat()],h=m1.triangulateShape(l.map(([i,g])=>new _e(i,g)),d.map(i=>i.map(([g,x])=>new _e(g,x)))),[m,f]=pc(l),r=Math.floor(m/t)*t,u=Math.floor(f/t)*t;for(const[i,g,x]of h){const w=[p[i],p[g],p[x]],v=Math.min(w[0][0],w[1][0],w[2][0]),S=Math.max(w[0][0],w[1][0],w[2][0]),y=Math.min(w[0][1],w[1][1],w[2][1]),z=Math.max(w[0][1],w[1][1],w[2][1]),b=Math.floor((v-r)/t),M=Math.floor((S-r)/t),P=Math.floor((y-u)/t),I=Math.floor((z-u)/t);for(let E=b;E<=M;E++){const q=r+E*t,A=q+t;let T=I1(w,0,q,!0);if(T=I1(T,0,A,!1),!(T.length<3))for(let D=P;D<=I;D++){const G=u+D*t,C=G+t;let R=I1(T,1,G,!0);if(R=I1(R,1,C,!1),R.length<3)continue;const W=[R[0][0],s(R[0][0],R[0][1]),R[0][1]],L=a(R[0][0],R[0][1]);for(let _=1;_+1<R.length;_++){const N=R[_],H=R[_+1],F=[N[0],s(N[0],N[1]),N[1]],U=[H[0],s(H[0],H[1]),H[1]];tc(e,W,F,U,L,a(N[0],N[1]),a(H[0],H[1]))}}}}}function Xe(e,o,t,s,n,a,c,l,d,p){const h=Math.max(1,Math.ceil(Math.abs(s-t)/c)),m=Math.max(1,Math.ceil(Math.abs(a-n)/l));for(let f=0;f<h;f++){const r=e0(t,s,f/h),u=e0(t,s,(f+1)/h);for(let i=0;i<m;i++){const g=e0(n,a,i/m),x=e0(n,a,(i+1)/m),[w,v]=n0(o,r,g),[S,y]=n0(o,r,x),[z,b]=n0(o,u,x),[M,P]=n0(o,u,g),I=[w,d(w,v),v],E=[S,d(S,y),y],q=[z,d(z,b),b],A=[M,d(M,P),P],T=p?p(r,g,w,v):[r,g],D=p?p(r,x,S,y):[r,x],G=p?p(u,x,z,b):[u,x],C=p?p(u,g,M,P):[u,g];Q1(e,I,E,q,A,T,D,G,C)}}}function p1(e,o,t=!1){const s=[],n=t?e.length:e.length-1;let a=0;for(let c=0;c<n;c++){const l=e[c],d=e[(c+1)%e.length],p=Math.hypot(d[0]-l[0],d[1]-l[1]);if(p<1e-5)continue;const h=Math.max(1,Math.ceil(p/o));for(let m=0;m<h;m++){const f=m/h;s.push({p:[e0(l[0],d[0],f),e0(l[1],d[1],f)],s:a+p*f})}a+=p}return!t&&e.length>0&&s.push({p:e[e.length-1],s:a}),s}function da(e,o){const t=e.length,s=[];for(let n=0;n<t;n++){const a=e[o?(n-1+t)%t:Math.max(0,n-1)],c=e[n],l=e[o?(n+1)%t:Math.min(t-1,n+1)];let d=c[0]-a[0],p=c[1]-a[1];const h=Math.hypot(d,p);h>1e-6&&(d/=h,p/=h);let m=l[0]-c[0],f=l[1]-c[1];const r=Math.hypot(m,f);r>1e-6&&(m/=r,f/=r);let u=h>1e-6&&r>1e-6?d+m:r>1e-6?m:d,i=h>1e-6&&r>1e-6?p+f:r>1e-6?f:p;const g=Math.hypot(u,i)||1;u/=g,i/=g;const x=-i,w=u;let v=1;if(h>1e-6&&r>1e-6){const S=-p,y=d,z=x*S+w*y;v=z>.35?Ne(1/z,1,1.4):1.4}s.push({nx:x,nz:w,scale:v})}return s}function Kc(e,o,t,s,n,a,c,l=0,d){const p=p1(o,n,!1);if(p.length<2)return;const h=da(p.map(r=>r.p),!1),m=[];for(let r=0;r<=a;r++)m.push(e0(-t,s,r/a));const f=p.map((r,u)=>{const i=h[u];return m.map(g=>{const x=r.p[0]+i.nx*g*i.scale,w=r.p[1]+i.nz*g*i.scale;return[x,c(x,w),w]})});for(let r=0;r+1<f.length;r++){const u=p[r].s,i=p[r+1].s;for(let g=0;g<a;g++){const x=m[g],w=m[g+1];Q1(e,f[r][g],f[r][g+1],f[r+1][g+1],f[r+1][g],[u,x],[u,w],[i,w],[i,x])}if(l>0){const g=d??e,x=f[r][0],w=f[r+1][0],v=h[r],S=[-v.nx,0,-v.nz];tn(g,[x[0],x[1]-l,x[2]],[w[0],w[1]-l,w[2]],w,x,[u,0],[i,0],[i,l],[u,l],S);const y=f[r][a],z=f[r+1][a],b=[v.nx,0,v.nz];tn(g,[y[0],y[1]-l,y[2]],[z[0],z[1]-l,z[2]],z,y,[u,0],[i,0],[i,l],[u,l],b)}}}function Qr(e,o){const t=o.length;if(t<3)return;const s=o.map(({left:n,right:a,base:c,top:l})=>{const d=Math.max(l,c+.04);return[[n[0],c,n[1]],[n[0],d,n[1]],[a[0],d,a[1]],[a[0],c,a[1]]]});for(let n=0;n<t;n++){const a=s[n],c=s[(n+1)%t];for(let l=0;l<4;l++){const d=(l+1)%4;e.quad(a[l],a[d],c[d],c[l])}}}function Do(e,o,t,s,n,a,c,l=.85){const d=p1(o,l,c);if(d.length<(c?3:2))return;const p=d.map(r=>r.p),h=da(p,c),m=t*.5,f=p.map((r,u)=>{const i=h[u],g=i.nx*m*i.scale,x=i.nz*m*i.scale,w=[r[0]-g,r[1]-x],v=[r[0]+g,r[1]+x],S=a(w[0],w[1]),y=a(v[0],v[1]),z=Math.min(S,y)-n,b=Math.max(Math.max(S,y)+s,z+.04);return{left:w,right:v,base:z,top:b}});c?Qr(e,f):u1(e,f)}function Jc(e,o,t,s,n,a){for(let c=0;c<a;c++){const l=c/a*Math.PI*2,d=(c+1)/a*Math.PI*2,p=Math.cos(l),h=Math.sin(l),m=Math.cos(d),f=Math.sin(d);for(let r=0;r+1<n.length;r++){const[u,i]=n[r],[g,x]=n[r+1];if(Math.hypot(g-u,x-i)<1e-5)continue;const w=[o+u*p,t+i,s+u*h],v=[o+g*p,t+x,s+g*h],S=[o+g*m,t+x,s+g*f],y=[o+u*m,t+i,s+u*f];if(u<1e-5&&g>1e-5){const z=Cn(w,S,v),b=e.vertex(w,z,0,i),M=e.vertex(S,z,d*g,x),P=e.vertex(v,z,l*g,x);e.tri(b,M,P)}else if(g<1e-5&&u>1e-5){const z=Cn(w,v,y),b=e.vertex(w,z,l*u,i),M=e.vertex(v,z,0,x),P=e.vertex(y,z,d*u,i);e.tri(b,M,P)}else e.quadUV(w,v,S,y,[l*u,i],[l*g,x],[d*g,x],[d*u,i])}}}function Qc(e,o,t,s,n,a){const c=[0,1,0],l=e.vertex([o,t,s],c,o,s),d=e.vertexCount;for(let p=0;p<a;p++){const h=p/a*Math.PI*2,m=o+Math.cos(h)*n,f=s+Math.sin(h)*n;e.vertex([m,t,f],c,m,f)}for(let p=0;p<a;p++){const h=(p+1)%a;e.tri(l,d+h,d+p)}}function to(e){const o=pr.surfaces.find(t=>t.id===e);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+e);return o.outline}function Da(e,o){const t=fo(e)<0,s=da(e,!0),n=t?-1:1;return e.map((a,c)=>[a[0]+s[c].nx*o*n*s[c].scale,a[1]+s[c].nz*o*n*s[c].scale])}function Uo(e,o,t,s,n){const a=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(a.length<3)return;const c=fo(a)<0,l=p1(a,t,!0),d=l.length;for(let p=0;p<d;p++){const h=l[p].p,m=l[(p+1)%d].p,f=m[0]-h[0],r=m[1]-h[1],u=Math.hypot(f,r);if(u<1e-5)continue;const i=c?1:-1,g=[-r/u*i,0,f/u*i],x=s(h[0],h[1]),w=s(m[0],m[1]),v=l[p].s,S=p+1<d?l[p+1].s:v+u;tn(e,[h[0],x-n,h[1]],[m[0],w-n,m[1]],[m[0],w,m[1]],[h[0],x,h[1]],[v,0],[S,0],[S,n],[v,n],g)}}function z5(e,o,t){if(We(e,o,t))return 0;let s=1/0;const n=t.length;for(let a=0;a<n;a++){const c=t[a],l=t[(a+1)%n];s=Math.min(s,uc(e,o,c[0],c[1],l[0],l[1]))}return s}function k5(e){const[o,t]=ms(e,0),s=Bs.cx,n=Bs.cz;for(let a=0;a+1<_s.length;a++){const[c,l]=_s[a],[d,p]=_s[a+1],h=d-c,m=p-l,f=s*m-n*h;if(Math.abs(f)<1e-9)continue;const r=((c-o)*m-(l-t)*h)/f,u=((c-o)*n-(l-t)*s)/f;if(u>=-1e-4&&u<=1+1e-4)return r}return 8}function P5(e,o,t){const s=Jr(),n=h1.every(([a,c])=>Number.isFinite(a)&&Number.isFinite(c))?h1:us.centreRowPalms.items.map(a=>a.at);{const a=o(s),c=o(e.base.junctionStone),l=o(e.base.ironBlack),d=o(e.concrete),p=o(e.base.lawn),h=v=>v<=134.58?-.95:v<=135.8?e0(-.95,-2.18,is(134.58,135.8,v)):v<=140.1?-2.18:e0(-2.18,-2.02,is(140.1,140.5,v)),m=v=>v<=134?.95:v<=135.8?e0(.95,2.02,is(134,135.8,v)):v<=140.1?2.02:e0(2.02,1.9,is(140.1,140.5,v)),f=v=>e0(0,.006,is(123,124.2,v)),r=(v,S,y=0)=>{const[z,b]=ce(v,S);return[z,r0(z,b)+y,b]},u=[],i=(v,S,y)=>{const z=Math.max(1,Math.ceil((S-v)/y));for(let b=0;b<z;b++)u.push(e0(v,S,b/z))};i(123,134,.5),i(134,134.58,.3),i(134.58,135.8,.3),i(135.8,140.1,.45),i(140.1,140.5,.25),u.push(140.5);for(let v=0;v+1<u.length;v++){const S=u[v],y=u[v+1],z=h(S),b=m(S),M=h(y),P=m(y),I=f(S),E=f(y),q=[z,z*.5,0,b*.5,b],A=[M,M*.5,0,P*.5,P];for(let R=0;R<4;R++)Ss(a,r(S,q[R],I),r(S,q[R+1],I),r(y,A[R+1],E),r(y,A[R],E));const T=r(S,z,I),D=r(y,M,E),G=r(S,b,I),C=r(y,P,E);a.quad([D[0],D[1]-.45,D[2]],[T[0],T[1]-.45,T[2]],T,D),a.quad([G[0],G[1]-.45,G[2]],[C[0],C[1]-.45,C[2]],C,G)}{const S=f(140.5),y=r(140.5,h(140.5),S),z=r(140.5,m(140.5),S);a.quad([z[0],z[1]-.45,z[2]],[y[0],y[1]-.45,y[2]],y,z)}const g=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const v of g)for(let S=0;S<v.segs;S++){const y=e0(v.o0,v.o1,S/v.segs),z=e0(v.o0,v.o1,(S+1)/v.segs);Ae(c,[r(v.s0,y,.011),r(v.s0,z,.011),r(v.s1,z,.011),r(v.s1,y,.011)],.04)}const x=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const v of x){const S=v.ls*.5,y=v.lo*.5;Ae(l,[r(v.s-S,v.o-y,.012),r(v.s-S,v.o+y,.012),r(v.s+S,v.o+y,.012),r(v.s+S,v.o-y,.012)],.03);const z=S-.035,b=y-.035,M=v.kind==="concrete"?d:l,P=v.kind==="concrete"?.015:.014;Ae(M,[r(v.s-z,v.o-b,P),r(v.s-z,v.o+b,P),r(v.s+z,v.o+b,P),r(v.s+z,v.o-b,P)],.025)}const w=(v,S,y,z,b,M)=>{for(let P=0;P<b;P++){const I=e0(v,S,P/b),E=e0(v,S,(P+1)/b);for(let q=0;q<M;q++){const A=e0(y,z,q/M),T=e0(y,z,(q+1)/M);Ss(p,r(I,A,.004),r(I,T,.004),r(E,T,.004),r(E,A,.004))}}};w(123,125.95,-4.85,-.95,4,4),w(125.95,134.58,-11.45,-.95,10,10)}{const a=o(s),c=o(e.base.painted),l=o(e.base.junctionStone),d=o(e.base.lawn),p=o(e.plaster);Kc(a,_s,.95,.95,1,2,(w,v)=>r0(w,v)+.003,.45,p);for(const w of Fi.flights){if(w.id==="picasso-path-cervantes-steps")continue;const v=w.foot,S=w.toward,y=Qt(v,[S[0]-v[0],S[1]-v[1]]),z=0,b=w.risers,[M,P]=n0(y,z,0),[I,E]=n0(y,w.end,0),q=r0(M,P),A=r0(I,E),T=Math.max(.05,A-q),D=Math.min(q,A)-.25,G=-.95,C=w.across[1],R=(F,U,O)=>{const[o0,v0]=n0(y,F,U);return[o0,O,v0]};if(b[0]>z+.02){const F=q+.006;Ae(a,[R(z,G,F),R(z,C,F),R(b[0],C,F),R(b[0],G,F)],.032,F-.032),Ae(c,[R(z,G,F-.032),R(z,C,F-.032),R(b[0],C,F-.032),R(b[0],G,F-.032)],.1,D)}b.forEach((F,U)=>{const O=U+1<b.length?b[U+1]:w.end,[o0,v0]=n0(y,O,(G+C)*.5),M0=q+T*(U+1)/b.length+.008,w0=U+1===b.length?A+.008:Math.max(M0,r0(o0,v0)+.008),E0=w0-.032;Ae(c,[R(F,G,E0),R(F,C,E0),R(O,C,E0),R(O,G,E0)],.1,D);const O0=Math.min(F+.085,O);Ae(l,[R(F,G,w0),R(F,C,w0),R(O0,C,w0),R(O0,G,w0)],.032,E0),O>O0+.005&&Ae(a,[R(O0,G,w0),R(O0,C,w0),R(O,C,w0),R(O,G,w0)],.032,E0)});const W=C,L=.95,_=8,N=Math.max(.1,w.end-z),H=F=>{const U=Ne((F-z)/N,0,1),[O,o0]=n0(y,F,(W+L)*.5),v0=e0(q,A,U);return U<=.001||U>=.999?v0+.006:Math.max(v0,r0(O,o0))+.008};for(let F=0;F<_;F++){const U=e0(z,w.end,F/_),O=e0(z,w.end,(F+1)/_),o0=H(U),v0=H(O);Ae(a,[R(U,W,o0),R(U,L,o0),R(O,L,v0),R(O,W,v0)],.038),Ae(c,[R(U,W,o0-.038),R(U,L,o0-.038),R(O,L,v0-.038),R(O,W,v0-.038)],.1,D)}}const{offset:h,thickness:m,coping:f,below:r}=t1.wall,u=t1.lawnBelowPath;for(const[w,v]of t1.spans){const S=Math.max(2,Math.ceil((v-w)/1)),y=Array.from({length:S+1},(z,b)=>{const M=e0(w,v,b/S),P=k5(M),I=ms(M,P),E=ms(M,h),q=ms(M,h+m),A=ms(M,Math.max(h+m+.3,P-.95)),T=r0(I[0],I[1])-u,D=r0(E[0],E[1]),G=Math.min(D,T)-r,C=Math.max(T,D+.08)+f;return{outer:E,inner:q,edge:A,lawnY:T,footY:G,wallTopY:C}});u1(p,y.map(z=>({left:z.outer,right:z.inner,base:z.footY,top:z.wallTopY})));for(let z=0;z+1<y.length;z++){const b=y[z],M=y[z+1],P=[(b.inner[0]+b.edge[0])*.5,(b.inner[1]+b.edge[1])*.5],I=[(M.inner[0]+M.edge[0])*.5,(M.inner[1]+M.edge[1])*.5];Ss(d,[b.inner[0],b.lawnY,b.inner[1]],[P[0],b.lawnY,P[1]],[I[0],M.lawnY,I[1]],[M.inner[0],M.lawnY,M.inner[1]]),Ss(d,[P[0],b.lawnY,P[1]],[b.edge[0],b.lawnY,b.edge[1]],[M.edge[0],M.lawnY,M.edge[1]],[I[0],M.lawnY,I[1]])}for(const z of[y[0],y[y.length-1]]){const b=p1([z.inner,z.edge],1,!1).map(P=>P.p),M=da(b,!1);u1(p,b.map((P,I)=>{const E=M[I].nx*.09,q=M[I].nz*.09,A=Math.min(r0(P[0],P[1]),z.lawnY)-r;return{left:[P[0]-E,P[1]-q],right:[P[0]+E,P[1]+q],base:A,top:Math.max(z.lawnY+f,A+.08)}}))}}const i=to("picasso-west-lawn-strip");Ye(d,i,1.5,(w,v)=>r0(w,v)+.04),Do(p,i,.12,.06,.45,r0,!0,1);const g=to("picasso-west-brick-path"),x=o(e.base.terracotta);Ye(x,g,1.5,(w,v)=>r0(w,v)+.012),Uo(x,g,1.5,(w,v)=>r0(w,v)+.012,.45);{const w=[g[1],g[2],g[3]],v=o(e.concrete),S=o(e.base.pot);Do(v,w,.18,.018,.22,r0,!1,.8);const y=.09,z=.11,b=.094;for(let M=0;M+1<w.length;M++){const P=w[M],I=w[M+1],E=Math.hypot(I[0]-P[0],I[1]-P[1]);if(E<.05)continue;const q=Qt(P,[I[0]-P[0],I[1]-P[1]]),A=Math.max(1,Math.floor(E/z));for(let T=0;T<A;T++){const D=(T+.5)*(E/A)-b*.5,G=D+b,C=(R,W)=>{const[L,_]=n0(q,R,W);return[L,r0(L,_)+.03,_]};Ae(S,[C(D,-y),C(D,y),C(G,y),C(G,-y)],.06)}}}}{const a=o(e.asphalt),c=o(e.asphaltStripe),l=o(e.disabledBlue),d=o(e.concrete),p=o(e.plaster),h=o(e.base.soil),m=o(e.base.lawn),f=o(e.base.terracotta);Ye(a,Dn,2,(E,q)=>r0(E,q)),Uo(a,Dn,2,(E,q)=>r0(E,q),.45),Ye(a,qn,2,(E,q)=>r0(E,q)-.002),Uo(a,qn,2,(E,q)=>r0(E,q)-.002,.45);const r=(E,q)=>r0(E,q)+.016,u=.11;for(const[E,q]of[[2,74],[79,97.5]]){Xe(c,Bs,E,q,2.95-u*.5,2.95+u*.5,1.2,.2,r);const A=Math.round((q-E)/2.5);for(let T=0;T<=A;T++){const D=T===A?q:E+T*2.5;Xe(c,Bs,D-u*.5,D+u*.5,2.95-4.8,2.95,.2,1.2,r)}}const[i,g]=uo.centreRow.points,x=Math.hypot(g[0]-i[0],g[1]-i[1]),w=Qt(i,[g[0]-i[0],g[1]-i[1]]),v=n.map(([E,q])=>Et(w,E,q)[0]),S=(E,q)=>v.some(A=>Math.abs(E-A)<q),y=Math.ceil(x/1);for(let E=0;E<y;E++){const q=e0(0,x,E/y),A=e0(0,x,(E+1)/y);S((q+A)*.5,.65)||Xe(c,w,q,A,-.06,.06,1,.2,r)}const z=Math.floor(x/2.5);for(let E=0;E<=z;E++){const q=Math.min(x,E*2.5);S(q,.85)||(Xe(c,w,q-u*.5,q+u*.5,-4.8,0,.2,1.2,r),Xe(c,w,q-u*.5,q+u*.5,0,4.8,.2,1.2,r))}const[b,M]=uo.southRow.points,P=Qt(b,[M[0]-b[0],M[1]-b[1]]),I=[0,3.2,6.4,8.9,11.4,14];Xe(c,P,0,14,2.2-u*.5,2.2+u*.5,1,.2,r);for(const E of I)Xe(c,P,E-u*.5,E+u*.5,-2.5,2.2,.2,1.2,r);for(const[E,q]of[[0,3.2],[3.2,6.4]]){const A=(E+q)*.5,T=-.25,D=.68;Xe(l,P,A-D,A+D,T-D,T+D,D,D,r);const G=(L,_)=>r0(L,_)+.02,C=.09;Xe(c,P,A-D-C,A+D+C,T-D-C,T-D,D,.1,G),Xe(c,P,A-D-C,A+D+C,T+D,T+D+C,D,.1,G),Xe(c,P,A-D-C,A-D,T-D,T+D,.1,D,G),Xe(c,P,A+D,A+D+C,T-D,T+D,.1,D,G);const R=(L,_)=>{const[N,H]=n0(P,A-L,T+_);return[N,G(N,H),H]},W=(L,_,N,H)=>{Ss(c,R(L,N),R(_,N),R(_,H),R(L,H))};{const F=R(-.1,.34);for(let U=0;U<8;U++){const O=U/8*Math.PI*2,o0=(U+1)/8*Math.PI*2,v0=R(-.1+Math.cos(O)*.075,.34+Math.sin(O)*.075),M0=R(-.1+Math.cos(o0)*.075,.34+Math.sin(o0)*.075);tc(c,F,v0,M0,[F[0],F[2]],[v0[0],v0[2]],[M0[0],M0[2]])}}W(-.14,-.055,-.04,.23),W(-.08,.16,.07,.145),W(-.14,.21,-.06,.02),Ss(c,R(.14,-.02),R(.22,-.02),R(.34,-.34),R(.26,-.34)),W(.26,.4,-.34,-.265);{const F=115*Math.PI/180,U=348*Math.PI/180,O=12;for(let o0=0;o0<O;o0++){const v0=e0(F,U,o0/O),M0=e0(F,U,(o0+1)/O),w0=Math.cos(v0),E0=Math.sin(v0),O0=Math.cos(M0),G0=Math.sin(M0);Ss(c,R(-.1+w0*.14,-.17+E0*.14),R(-.1+w0*.22,-.17+E0*.22),R(-.1+O0*.22,-.17+G0*.22),R(-.1+O0*.14,-.17+G0*.14))}}}{const D=N=>-.32*Math.sin(Ne((N-1.5)/7,0,1)*Math.PI),G=N=>{const[H,F]=n0(P,N,1.95),U=r0(H,F)+.008,O=2.38+D(N),o0=Math.max(O+.92,3.28),[v0,M0]=n0(P,N,O),[w0,E0]=n0(P,N,o0),O0=Math.max(r0(v0,M0)+.28,r0(w0,E0)+.16);return{yFoot:U,yTop:O0}},C=G(2.452),R=G(3.948),W=Math.min(C.yFoot,R.yFoot)-.14,L=(N,H,F,U)=>{const[O,o0]=n0(P,N,H);return[O,e0(U.yFoot,U.yTop,F),o0]},_=4;for(let N=0;N<_;N++){const H=N/_,F=(N+1)/_,U=e0(1.95,3.25,H),O=e0(1.95,3.25,F);Ae(d,[L(2.452,U,H,C),L(2.452,O,F,C),L(3.948,O,F,R),L(3.948,U,H,R)],.14,W)}}{const[E,q]=Fe.binYard.front,A=Qt(E,[q[0]-E[0],q[1]-E[1]]);Xe(c,A,5.2,7.3,-2.35,-2.25,1,.1,r),Xe(c,A,7.25,7.35,-2.75,-1.9,.1,.5,r)}{const q=kr,T=q-.24,[D,G]=$1,C=Array.from({length:36},(_,N)=>{const H=N/36*Math.PI*2,F=Math.cos(H),U=Math.sin(H),O=[D+F*q,G+U*q],o0=[D+F*T,G+U*T],v0=r0(O[0],O[1]),M0=r0(o0[0],o0[1]);return{left:O,right:o0,base:Math.min(v0,M0)-.12,top:Math.max(v0,M0)+.18}});Qr(p,C);const R=3,W=(_,N)=>{const H=N/36*Math.PI*2,F=D+Math.cos(H)*_,U=G+Math.sin(H)*_;return[F,r0(F,U)+.14,U]},L=[D,r0(D,G)+.14,G];for(let _=0;_<36;_++){const N=(_+1)%36,H=(T+.02)/R,F=W(H,_),U=W(H,N);tc(h,L,U,F,[D,G],[U[0],U[2]],[F[0],F[2]]);for(let O=1;O<R;O++){const o0=(T+.02)*O/R,v0=(T+.02)*(O+1)/R;Ss(h,W(o0,_),W(v0,_),W(v0,N),W(o0,N))}}}for(const[E,q]of n){const A={ox:E,oz:q,ax:w.ax,az:w.az,cx:w.cx,cz:w.cz},T=.44,D=[n0(A,-T,-T),n0(A,T,-T),n0(A,T,T),n0(A,-T,T)];Do(p,D,.12,.16,.1,r0,!0,.5);const G=.4,C=r0(E,q)+.13,R=(W,L)=>{const[_,N]=n0(A,W,L);return[_,C,N]};Ae(h,[R(-G,-G),R(-G,G),R(G,G),R(G,-G)],.14)}{const E=to("picasso-gatehouse-island"),q=to("picasso-gatehouse-lawn");Ye(f,E,1.5,(T,D)=>r0(T,D)+.15),Do(p,E,.18,.165,.12,r0,!0,.8),Ye(m,q,1.2,(T,D)=>r0(T,D)+.195),Do(p,q,.14,.215,.08,r0,!0,.8);const A=to("picasso-entry-planter");Ye(h,A,1,(T,D)=>r0(T,D)+.22),Do(p,A,.18,.25,.12,r0,!0,.7)}}{const a=o(e.azulejo),c=o(e.base.terracotta),l=o(e.plaster),d=o(e.base.soil),p=o(e.gravel),h=o(e.base.coping),m=o(e.base.poolTile),[f,r]=uo.southRow.points,u=Qt(f,[r[0]-f[0],r[1]-f[1]]),i=[-u.cx,0,-u.cz],g=-1.2,x=2.45,w=3.95,v=13.4,S=D=>{const G=Ne((D-1.5)/7,0,1);return-.32*Math.sin(G*Math.PI)},y=D=>{const G=2.38+S(D),C=G+.44,R=Math.max(C+.48,3.28),[W,L]=n0(u,D,G),[_,N]=n0(u,D,C),[H,F]=n0(u,D,R),U=r0(W,L),O=Math.max(U+.28,r0(H,F)+.16),o0=(U+O)*.5;return{c1:G,c2:C,c3:R,x1:W,z1:L,x2:_,z2:N,x3:H,z3:F,y0:U,y1:o0,y2:O}},z=[[g,x,8],[w,v,20]];for(const[D,G,C]of z){for(let R=0;R<C;R++){const W=e0(D,G,R/C),L=e0(D,G,(R+1)/C),_=y(W),N=y(L);tn(a,[_.x1,_.y0-.02,_.z1],[N.x1,N.y0-.02,N.z1],[N.x1,N.y1-.025,N.z1],[_.x1,_.y1-.025,_.z1],[W,0],[L,0],[L,.154],[W,.154],i);const[H,F]=n0(u,W,_.c1-.02),[U,O]=n0(u,L,N.c1-.02);Ae(c,[[H,_.y1,F],[_.x2,_.y1,_.z2],[N.x2,N.y1,N.z2],[U,N.y1,O]],.032),tn(a,[_.x2,_.y1,_.z2],[N.x2,N.y1,N.z2],[N.x2,N.y2-.025,N.z2],[_.x2,_.y2-.025,_.z2],[W,0],[L,0],[L,.154],[W,.154],i);const[o0,v0]=n0(u,W,_.c2-.02),[M0,w0]=n0(u,L,N.c2-.02);Ae(c,[[o0,_.y2,v0],[_.x3,_.y2,_.z3],[N.x3,N.y2,N.z3],[M0,N.y2,w0]],.035)}for(const[R,W]of[[D,D+.06],[G-.06,G]]){const L=y(R),_=y(W),N=Math.min(L.y0,_.y0)-.14,H=(F,U,O)=>{const[o0,v0]=n0(u,F,U);return[o0,O,v0]};Ae(l,[H(R,L.c1+.004,L.y1-.025),H(R,L.c2+.004,L.y1-.025),H(W,_.c2+.004,_.y1-.025),H(W,_.c1+.004,_.y1-.025)],.12,N),Ae(l,[H(R,L.c2+.004,L.y2-.025),H(R,L.c3,L.y2-.025),H(W,_.c3,_.y2-.025),H(W,_.c2+.004,_.y2-.025)],.14,N)}}const b=mo.parterre.corners,M=to("picasso-formal-garden-courtyard"),[P]=Et(u,ss[0][0],ss[0][1]),[I]=Et(u,ss[1][0],ss[1][1]),E=[n0(u,P,3.25),n0(u,I,3.25),M[1],M[0],M[10],M[9],ss[3],ss[4]],q=(D,G)=>{const[C,R]=Et(u,D,G),W=r0(D,G);if(C>=g-.5&&C<=v+.5&&R<5.65){const L=y(Ne(C,g,v)),_=Math.max(.02,L.y2-r0(L.x3,L.z3));return W+e0(_,.02,is(3.25,5.65,R))}return W+.02};Ye(c,E,1.8,q),Uo(c,E,1.8,q,.45),Ye(c,M,1.8,(D,G)=>r0(D,G)+.02,[b]),Uo(c,M,1.8,(D,G)=>r0(D,G)+.02,.45);const A=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Do(l,A,.2,.24,.12,r0,!0,.7),Ye(d,Da(A,.08),1,(D,G)=>r0(D,G)+.18);const T=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Do(l,T,.2,.24,.12,r0,!0,.7),Ye(d,Da(T,.08),1,(D,G)=>r0(D,G)+.18),Do(l,b,mo.parterre.kerb.width,mo.parterre.kerb.height,.14,r0,!0,.9),Ye(p,Da(b,mo.parterre.kerb.width*.45),1.5,(D,G)=>r0(D,G)+.04);{const{centre:D,outerRadius:G,rimHeight:C,tierHeight:R}=mo.parterre.fountain,[W,L]=D,_=r0(W,L)+.04,N=G-.2,H=[[G+.04,-.1],[G,C-.06],[G+.05,C-.05],[G+.05,C],[N-.02,C],[N-.02,C-.06],[N,C-.06],[N,.08]];Jc(h,W,_,L,H,32),Qc(m,W,_+C-.08,L,N-.01,32),Jc(h,W,_,L,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,R],[0,R]],24),Qc(m,W,_+.92,L,.56,24)}}{const a=o(e.asphalt),c=o(e.concrete),l=o(e.laneConcrete),d=o(e.base.junctionStone),p=o(e.base.ironBlack),h=o(e.castIronGrate),m=o(e.base.terracotta),f=[H1[0],...U1];Kc(a,f,3.2,3.2,1.5,4,r0,.45),Xe(a,yo,0,24,-12,-3,2,2.25,(v,S)=>r0(v,S)-.005,(v,S,y,z)=>[y,z]);const r=to("picasso-hotel-apron");Ye(a,r,2,(v,S)=>r0(v,S)-.004),Uo(a,r,2,(v,S)=>r0(v,S)-.004,.45);const u=to("picasso-beach-road-forecourt");Ye(a,u,2,(v,S)=>r0(v,S)-.004),Uo(a,u,2,(v,S)=>r0(v,S)-.004,.45);{const v=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],S=(y,z)=>{const[b]=l1(y,z),[M,P]=qe(Ne(b,24,68),7.2);return Math.min(r0(y,z),r0(M,P)+.08)-.007};Ye(a,v,1.5,S),Uo(a,v,1.5,S,.55)}const i=to("picasso-service-pavement");Ye(c,i,1.2,(v,S)=>r0(v,S)+.12),Uo(c,i,1.2,(v,S)=>r0(v,S)+.12,.48);const g=[i[0],i[14],i[13],i[12]];Do(d,g,.14,.125,.45,r0,!1,.8);{const v=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],S=[];for(let b=0;b+1<v.length;b++){const[M,P,I,E]=v[b],[q,A,T,D]=v[b+1],G=Math.max(2,Math.ceil((q-M)/1.4));for(let C=0;C<G;C++){const R=C/G,W=(C+1)/G,L=e0(M,q,R),_=e0(M,q,W),N=e0(P,A,R),H=e0(P,A,W),F=e0(I,T,R),U=e0(I,T,W),O=r0(...qe(L,N))+e0(E,D,R),o0=r0(...qe(_,H))+e0(E,D,W),[v0,M0]=qe(L,N),[w0,E0]=qe(_,H),[O0,G0]=qe(L,F),[Y0,b0]=qe(_,U);b===0&&C===0&&S.push([v0,M0]),S.push([w0,E0]),Ae(c,[[O0,O,G0],[v0,O,M0],[w0,o0,E0],[Y0,o0,b0]],.52)}}Do(d,S,.14,.09,.48,r0,!1,.8);const y=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],z=[];for(let b=0;b+1<y.length;b++){const M=y[b],P=y[b+1],I=Math.hypot(P[0]-M[0],P[1]-M[1]);if(I<.05)continue;const E=Qt(M,[P[0]-M[0],P[1]-M[1]]),q=Math.max(2,Math.ceil(I/1.4));for(let A=0;A<q;A++){const T=e0(0,I,A/q),D=e0(0,I,(A+1)/q),[G,C]=n0(E,T,-.78),[R,W]=n0(E,D,-.78),[L,_]=n0(E,T,.3),[N,H]=n0(E,D,.3),F=r0(G,C)+.06,U=r0(R,W)+.06;A===0&&z.push([G,C]),z.push([R,W]),Ae(c,[[L,F,_],[G,F,C],[R,U,W],[N,U,H]],.52)}}Do(d,z,.14,.07,.48,r0,!1,.8)}{const v=Fe.binStoreDetails.street.ramp,S=.13,y=S+v.width,z=4,b=(M,P,I)=>{const[E,q]=qe(M,P);return[E,r0(E,q)+I,q]};for(let M=0;M<z;M++){const P=e0(v.to,v.from,M/z),I=e0(v.to,v.from,(M+1)/z),E=e0(.01,v.rise,M/z),q=e0(.01,v.rise,(M+1)/z);Ae(c,[b(P,y,E),b(P,S,E),b(I,S,q),b(I,y,q)],.14)}Ae(c,[b(0,y,v.rise),b(0,S,v.rise),b(1.55,S,v.rise),b(1.55,y,v.rise)],.14)}const x=to("picasso-beach-lane-concrete");Ye(c,x,1.6,(v,S)=>r0(v,S)-.008),Uo(c,x,1.6,(v,S)=>r0(v,S)-.008,.45),Xe(l,zn,0,Sn,-1.7,1.7,1,.85,(v,S)=>r0(v,S)+.004,(v,S)=>[v,-S]);{const v=Sn-.55,S=Math.ceil(v/1),y=(z,b,M)=>{const[P,I]=os(z,b);return[P,r0(P,I)+M,I]};for(let z=0;z<S;z++){const b=e0(0,v,z/S),M=e0(0,v,(z+1)/S);Ae(c,[y(b,-1.65,.12),y(b,-2.95,.12),y(M,-2.95,.12),y(M,-1.65,.12)],.48)}Do(d,[os(0,-1.65),os(v,-1.65)],.14,.125,.45,r0,!1,1)}const w=(v,S,y,z)=>{const b=y*.5,M=z*.5,P=S-b,I=S+b,E=v-M,q=v+M,A=(L,_,N)=>{const[H,F]=os(L,_);return[H,r0(H,F)+N,F]},T=.035,D=Math.max(4,Math.round(y/.5));Ae(p,[A(E,I,.008),A(E,P,.008),A(q,P,.008),A(q,I,.008)],.045),Ae(p,[A(E,I,.015),A(E,P,.015),A(E+T,P,.015),A(E+T,I,.015)],.04),Ae(p,[A(q-T,I,.015),A(q-T,P,.015),A(q,P,.015),A(q,I,.015)],.04),Ae(p,[A(E,P+T,.015),A(E,P,.015),A(q,P,.015),A(q,P+T,.015)],.04),Ae(p,[A(E,I,.015),A(E,I-T,.015),A(q,I-T,.015),A(q,I,.015)],.04);const G=P+T,C=I-T,R=E+T,W=q-T;for(let L=0;L<D;L++){const _=e0(G,C,L/D),N=e0(G,C,(L+1)/D),H=L/D*y,F=(L+1)/D*y;Q1(h,A(R,_,.016),A(R,N,.016),A(W,N,.016),A(W,_,.016),[H,0],[F,0],[F,.5],[H,.5])}};w(16,0,3.3,.38);{const[v,S]=xs.mouth.grate.centre,[y,z]=Et(zn,v,S);w(y,-z,xs.mouth.grate.length,xs.mouth.grate.width)}Xe(m,zn,34.95,Sn,-5.5,6.5,.55,.85,(v,S)=>r0(v,S)-.02,(v,S,y,z)=>[y,z]),Xe(m,zn,Sn,40,-5.5,6.5,.85,.85,(v,S)=>r0(v,S)+.003,(v,S,y,z)=>[y,z]),Uo(m,[os(34.95,5.5),os(34.95,-6.5),os(40,-6.5),os(40,5.5)],1.5,(v,S)=>r0(v,S)-.02,.45)}{const a=o(t),c=[H1[0],...U1],l=[ce(123,0),ce(140.5,0)],d=to("picasso-service-pavement"),p=[Dn,qn,ss,to("picasso-formal-garden-courtyard"),d,to("picasso-hotel-apron"),to("picasso-beach-road-forecourt"),to("picasso-beach-lane-concrete"),to("picasso-west-lawn-strip"),to("picasso-west-brick-path")],h=(S,y)=>{let z=Math.min(Math.max(0,Fo(S,y,c)-3.2),Math.max(0,Fo(S,y,_s)-1),Math.max(0,Fo(S,y,f1)-3),Math.max(0,Fo(S,y,l)-2.2));if(z>0){for(const G of p)if(z=Math.min(z,z5(S,y,G)),z===0)break}const b=is(-112,-118,S)*is(-32,-38,y),M=e0(.1,.12,b);let P=z<=4?.35:e0(.35,M,is(4,8,z)),I=r0(S,y);const[E,q]=l1(S,y),A=S>=-15&&S<=12&&y>=45&&y<=78,T=E>=20&&E<=78&&q>=-4&&q<=8;if((A||T)&&(P=Math.max(P,.45),T||q<=9.5)){const[G,C]=qe(Ne(E,20,74),7.5);I=Math.min(I,r0(G,C))}let D=I-P;return y>=100&&S>=10?D=Math.min(D,-2.65):y>=102.5&&S>=-60&&(D=Math.min(D,-2.05)),D},m=ce(123,-6),f=ce(123,3),r=Math.max(-75,ce(123,0)[0]+18),u=[m,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,eo.z0],[eo.x1,eo.z0],[eo.x1,eo.z1],[-84,eo.z1],[-84,34],f];Ye(a,u,2,h,[d]);const i=(S,y,z)=>{const b=p1(S,y,!1),M=(P,I,E,q,A,T,D,G,C)=>{const R=Math.max(A,D),W=Math.max(T,G),L=Math.min(A,D)-.04,_=Math.min(T,G)-.04,H=A+T>=D+G?C:[-C[0],0,-C[2]];tn(a,[P[0],L,P[1]],[I[0],_,I[1]],[I[0],W,I[1]],[P[0],R,P[1]],[E,L],[q,_],[q,W],[E,R],H)};for(let P=0;P+1<b.length;P++){const I=b[P].p,E=b[P+1].p,q=b[P].s,A=b[P+1].s,T=E[0]-I[0],D=E[1]-I[1],G=Math.hypot(T,D);if(G<1e-5)continue;const C=[-D/G,0,T/G],R=h(I[0],I[1]),W=h(E[0],E[1]),L=z(I[0],I[1]),_=z(E[0],E[1]),N=R-L,H=W-_;if(N*H<-1e-6){const F=-N/(H-N),U=[e0(I[0],E[0],F),e0(I[1],E[1],F)],O=e0(q,A,F),o0=e0(R,W,F);M(I,U,q,O,R,o0,L,o0,C),M(U,E,O,A,o0,W,o0,_,C)}else M(I,E,q,A,R,W,L,_,C)}};i([[-145,-35],[-118,-35],m],1,()=>0),i([f,[-84,34],[-84,eo.z1],[r,eo.z1]],1,()=>0);const g=-.27-.014,x=[-6,-5,-4,-3,-2,-1,0,1,2,3],w=x.map(S=>ce(123,S)),v=S=>S<=-5?e0(0,g,Ne(S+6,0,1)):S>=2?e0(g,0,Ne(S-2,0,1)):g;for(let S=0;S+1<x.length;S++){const y=x[S],z=x[S+1],b=w[S],M=w[S+1],P=M[0]-b[0],I=M[1]-b[1],E=Math.hypot(P,I);if(E<1e-5)continue;const q=[-I/E,0,P/E],A=h(b[0],b[1]),T=h(M[0],M[1]),D=v(y),G=v(z),C=A-D,R=T-G,W=(L,_,N,H,F,U,O,o0)=>{const v0=Math.max(F,O),M0=Math.max(U,o0),w0=Math.min(F,O)-.04,E0=Math.min(U,o0)-.04,O0=F+U>=O+o0?q:[-q[0],0,-q[2]];tn(a,[L[0],w0,L[1]],[_[0],E0,_[1]],[_[0],M0,_[1]],[L[0],v0,L[1]],[N,w0],[H,E0],[H,M0],[N,v0],O0)};if(C*R<-1e-6){const L=-C/(R-C),_=[e0(b[0],M[0],L),e0(b[1],M[1],L)],N=e0(y,z,L),H=e0(A,T,L);W(b,_,y,N,A,H,D,H),W(_,M,N,z,H,T,H,G)}else W(b,M,y,z,A,T,D,G)}}{const a=o(e.sea),c=-120,l=220,d=106,p=330,h=-2.6,m=1.2,f=12,r=8;for(let u=0;u<f;u++){const i=e0(c,l,u/f),g=e0(c,l,(u+1)/f);for(let x=0;x<r;x++){const w=e0(d,p,x/r),v=e0(d,p,(x+1)/r),S=e0(h,m,x/r),y=e0(h,m,(x+1)/r);Q1(a,[i,S,w],[g,S,w],[g,y,v],[i,y,v],[i,w],[g,w],[g,v],[i,v])}}}}const Le=`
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
`;function A5(e){if(typeof document>"u")return It({key:`x3-sign-${e}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),t=e==="picasso"||e==="juangris"||e==="comunidad"||e==="90miles";o.width=t?512:256,o.height=t?128:256;const s=o.getContext("2d");if(s)if(e==="picasso"||e==="juangris"){s.fillStyle="#f2efe8",s.fillRect(0,0,o.width,o.height),s.strokeStyle="#222938",s.lineWidth=6,s.strokeRect(6,6,o.width-12,o.height-12),s.fillStyle="#172235",s.font="bold 46px Georgia, serif",s.textAlign="center",s.textBaseline="middle";const c=e==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";s.fillText(c,o.width/2,o.height/2+2,o.width-36),s.strokeStyle="rgba(80,80,75,0.22)",s.lineWidth=2;for(let l=64;l<o.width;l+=64)s.beginPath(),s.moveTo(l,8),s.lineTo(l,o.height-8),s.stroke()}else e==="moto-p"?(s.fillStyle="#0e4ea3",s.fillRect(0,0,256,256),s.strokeStyle="#f4f6f9",s.lineWidth=10,s.strokeRect(10,10,236,236),s.fillStyle="#ffffff",s.font="bold 150px Arial, sans-serif",s.textAlign="left",s.textBaseline="middle",s.fillText("P",32,118),s.strokeStyle="#ffffff",s.lineWidth=9,s.beginPath(),s.arc(146,198,22,0,Math.PI*2),s.stroke(),s.beginPath(),s.arc(212,198,22,0,Math.PI*2),s.stroke(),s.beginPath(),s.moveTo(146,198),s.lineTo(170,168),s.lineTo(202,168),s.lineTo(212,198),s.moveTo(192,150),s.lineTo(210,150),s.stroke()):e==="extintor"?(s.fillStyle="#c11818",s.fillRect(0,0,256,256),s.strokeStyle="#f5f5f5",s.lineWidth=8,s.strokeRect(8,8,240,240),s.fillStyle="#ffffff",s.fillRect(102,76,52,98),s.fillRect(114,56,28,22),s.beginPath(),s.moveTo(142,62),s.lineTo(180,48),s.lineTo(184,62),s.lineTo(144,72),s.fill(),s.font="bold 36px Arial, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText("EXTINTOR",128,214)):e==="rubbish"?(s.fillStyle="#f4f2ec",s.fillRect(0,0,256,256),s.strokeStyle="#8a8a85",s.lineWidth=8,s.strokeRect(4,4,248,248),s.fillStyle="#1c1f24",s.textAlign="center",s.textBaseline="middle",s.font="bold 34px Arial, sans-serif",s.fillText("RUBBISH",128,56),s.font="bold 30px Arial, sans-serif",s.fillText("COLLECTION",128,96),s.fillStyle="#4a4e54",s.fillRect(36,128,184,3),s.fillStyle="#1c1f24",s.font="bold 32px Arial, sans-serif",s.fillText("DEPOSITO",128,168),s.fillText("BASURA",128,208)):e==="comunidad"?(s.fillStyle="#efeae0",s.fillRect(0,0,512,128),s.fillStyle="#1d2833",s.textAlign="center",s.textBaseline="middle",s.font="bold 34px Georgia, serif",s.fillText("COMUNIDAD VILLACANA",256,46),s.font="bold 30px Georgia, serif",s.fillText("OFICINAS",256,92)):e==="oficinas-board"?(s.fillStyle="#f2efe7",s.fillRect(0,0,256,256),s.strokeStyle="#3a424a",s.lineWidth=8,s.strokeRect(8,8,240,240),s.fillStyle="#22303c",s.textAlign="center",s.font="bold 24px Georgia, serif",s.fillText("OFICINAS",128,62),s.fillText("VILLACANA",128,96),s.fillStyle="#5c6770",s.fillRect(42,120,172,3),s.fillRect(52,146,152,8),s.fillRect(62,172,132,8),s.fillRect(58,198,140,8)):e==="90miles"?(s.fillStyle="#141618",s.fillRect(0,0,512,128),s.strokeStyle="#d8d4ca",s.lineWidth=4,s.strokeRect(6,6,500,116),s.fillStyle="#f4f2ec",s.textAlign="center",s.textBaseline="middle",s.font="italic bold 66px Georgia, serif",s.fillText("90 miles",256,66)):e==="wheelchair"&&(s.fillStyle="#0e4ea3",s.fillRect(0,0,256,256),s.strokeStyle="#f4f6f9",s.lineWidth=10,s.strokeRect(10,10,236,236),s.fillStyle="#ffffff",s.strokeStyle="#ffffff",s.lineWidth=16,s.lineCap="round",s.lineJoin="round",s.beginPath(),s.arc(114,62,16,0,Math.PI*2),s.fill(),s.beginPath(),s.moveTo(114,86),s.lineTo(116,148),s.lineTo(172,148),s.lineTo(192,196),s.moveTo(116,118),s.lineTo(158,118),s.stroke(),s.beginPath(),s.arc(114,166,44,.25*Math.PI,1.38*Math.PI),s.stroke());const n=new v1(o);n.anisotropy=4,n.needsUpdate=!0;const a=It({key:`x3-sign-${e}`,uniforms:{uSign:{value:n}},surface:Le+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return a.name=`x3-sign-${e}`,a}function T5(e){const o=new Map,t=I=>{let E=o.get(I);return E||(E=A5(I),o.set(I,E)),E},s=It({key:"x3-asphalt",surface:Le+`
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
}`}),n=It({key:"x3-stripe",surface:Le+`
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
}`}),a=It({key:"x3-blue-paint",surface:Le+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),c=It({key:"x3-concrete",surface:Le+`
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
}`}),l=It({key:"x3-lane-concrete",surface:Le+`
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
}`}),d=It({key:"x3-azulejo",surface:Le+`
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
}`}),p=It({key:"x3-gravel",surface:Le+`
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
}`}),h=It({key:"x3-bin-dado",surface:Le+`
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
}`}),m=It({key:"x3-plaster",surface:Le+`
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
}`}),f=It({key:"x3-sandstone",surface:Le+`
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
}`}),r=It({key:"x3-red-stripe",surface:Le+`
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
}`}),u=It({key:"x3-blue-bollard",surface:Le+`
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
}`}),i=It({key:"x3-car-paint",surface:Le+`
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
}`}),g=It({key:"x3-car-glass",surface:Le+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),x=It({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),w=It({key:"x3-yellow-bin",surface:Le+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),v=It({key:"x3-green-igloo",surface:Le+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),S=It({key:"x3-grey-bin",surface:Le+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),y=It({key:"x3-maroon-metal",surface:Le+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),z=It({key:"x3-foliage",params:{side:Co},translucency:!0,surface:Le+`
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
}`}),M=It({key:"x3-breeze-block",surface:Le+`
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
}`}),P=It({key:"x3-cast-grate",surface:Le+`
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
}`});return{base:e,asphalt:s,asphaltStripe:n,disabledBlue:a,concrete:c,laneConcrete:l,azulejo:d,gravel:p,binDado:h,plaster:m,sandstone:f,redStripe:r,blueBollard:u,carPaint:i,carGlass:g,tyre:x,yellowBin:w,greenIgloo:v,greyBin:S,maroonMetal:y,leaf:z,sea:b,breezeBlock:M,castIronGrate:P,sign:t}}const c0=(e,o,t)=>new l0(e,o,t);function I5(e,o,t){let s=t[0],n=1/0;for(let a=0;a+1<t.length;a++){const[c,l]=t[a],[d,p]=t[a+1],h=d-c,m=p-l,f=h*h+m*m,r=f>1e-9?Math.max(0,Math.min(1,((e-c)*h+(o-l)*m)/f)):0,u=c+h*r,i=l+m*r,g=(e-u)*(e-u)+(o-i)*(o-i);g<n&&(n=g,s=[u,i])}return s}function qa(e,o){const[t,s]=I5(e,o,_s);return r0(t,s)-.03}function ke(e,o,t,s,n,a,c,l,d,p,h){const m=-n,f=s,r=(u,i,g)=>[o+s*u+m*g,i,t+n*u+f*g];e.quad(r(a,p,d),r(c,p,d),r(c,h,d),r(a,h,d)),e.quad(r(c,p,l),r(a,p,l),r(a,h,l),r(c,h,l)),e.quad(r(c,p,d),r(c,p,l),r(c,h,l),r(c,h,d)),e.quad(r(a,p,l),r(a,p,d),r(a,h,d),r(a,h,l)),e.quad(r(a,h,d),r(c,h,d),r(c,h,l),r(a,h,l)),e.quad(r(a,p,l),r(c,p,l),r(c,p,d),r(a,p,d))}function go(e,o,t){const[s,n,a,c]=o,[l,d,p,h]=t;e.quad(c,a,p,h),e.quad(n,s,l,d),e.quad(a,n,d,p),e.quad(s,c,h,l),e.quad(h,p,d,l),e.quad(s,n,a,c)}function ua(e,o,t,s,n,a,c,l){const d=new l0(-Math.sin(t),0,Math.cos(t)).multiplyScalar(n*.5),p=o.clone().add(new l0(Math.cos(t)*s,a-c,Math.sin(t)*s)),h=o.clone().lerp(p,.48);h.y+=c*.28,e.seed=l,e.quad(de(o),de(h.clone().add(d)),de(p),de(h.sub(d)))}function Ee(e,o,t,s,n,a,c,l){const d=t.clone().normalize(),p=Math.abs(d.y)>.92?c0(1,0,0):c0(0,1,0),h=d.clone().cross(p).normalize(),m=h.clone().cross(d).normalize(),f=Math.cos(a),r=Math.sin(a),u=h.clone().multiplyScalar(f).addScaledVector(m,r).multiplyScalar(n*.5),i=m.clone().multiplyScalar(f).addScaledVector(h,-r),g=o.clone().addScaledVector(d,s),x=o.clone().addScaledVector(d,s*.48).addScaledVector(i,c);e.seed=l,e.quad(de(o),de(x.clone().add(u)),de(g),de(x.clone().sub(u)))}function ta(e,o,t,s,n,a,c,l,d,p,h){const m=s.clone().addScaledVector(n,a);_0(e,s,m,.011,.004,4);for(let f=0;f<d;f++){const r=.25+.75*f/Math.max(1,d-1),u=s.clone().lerp(m,r),i=f*2.39996+t()*.55,g=c*k(t,.78,1.22),x=l*k(t,.8,1.2),w=g*k(t,.22,.65),v=g*k(t,.16,.44);ua(o,u,i,g,x,w,v,k(t,p,h))}}function ls(e,o,t,s,n,a,c,l=18,d){const p=d??r0(n,a),h=s()*Math.PI*2,m=k(s,.18,.52),f=11;let r=c0(n,p-.18,a);for(let g=1;g<=f;g++){const x=g/f,w=Math.sin(x*Math.PI*.78)*m,v=c0(n+Math.cos(h)*w,p-.18+(c+.18)*x,a+Math.sin(h)*w),S=e0(.29,.145,(g-1)/f)*(g===1?1.12:1),y=e0(.29,.145,x)*(1+.05*(g%2*2-1));_0(e,r,v,S,y,7),r=v}const u=r.clone().add(c0(0,.34,0));_0(e,r.clone().add(c0(0,-.18,0)),u,.21,.16,7);for(let g=0;g<6;g++){const x=g/6*Math.PI*2+s()*.3,w=r.clone().add(c0(Math.cos(x)*.14,-.08,Math.sin(x)*.14)),v=r.clone().add(c0(Math.cos(x)*.44,-.68-s()*.28,Math.sin(x)*.44));_0(e,w,v,.036,.012,4)}const i=r.clone().add(c0(0,.18,0));for(let g=0;g<l;g++){const x=g<5?0:g<12?1:2,w=g*2.39996+s()*.28,v=Math.cos(w),S=Math.sin(w),y=-S,z=v,b=(x===0?1.85:x===1?2.55:2.35)*k(s,.88,1.14),M=x===0?1.35:x===1?.72:.12,P=x===0?-.15:x===1?-.85:-1.55,I=5;let E=i.clone();for(let q=1;q<=I;q++){const A=q/I,T=Math.sin(A*Math.PI*.85)*M+A*A*P,D=i.clone().add(c0(v*b*A,T,S*b*A));_0(o,E,D,e0(.028,.008,(q-1)/I),e0(.028,.005,A),4);const G=q===1?1:2;for(let C=0;C<G;C++){const R=(C+.5)/G,W=(q-1+R)/I;if(W<.16)continue;const L=E.clone().lerp(D,R),_=Math.sin(Math.min(1,(W-.12)/.88)*Math.PI),N=(.36+.44*_)*k(s,.88,1.12),H=.055+.03*_,F=k(s,.55,.88);for(const U of[-1,1]){const O=c0(y*U*.76+v*.48,.24-.55*W,z*U*.76+S*.48).normalize(),o0=L.clone().addScaledVector(O,N*.52);o0.y+=.05;const v0=L.clone().addScaledVector(O,N);v0.y-=N*.36;const M0=c0(v*H*.5,.02,S*H*.5);t.seed=F,t.quad(de(L),de(o0.clone().add(M0)),de(v0),de(o0.clone().sub(M0)))}}E=D}}}function hn(e,o,t,s,n,a,c,l=0){const d=r0(n,a)+l,p=1.05*c,h=c0(n,d-.16-l,a),m=c0(n+k(s,-.06,.06),d+p,a+k(s,-.06,.06));_0(e,h,m,.19*c,.15*c,7);const f=13;for(let r=0;r<f;r++){const u=r*2.39996+s()*.25,i=r<4?.88:r<9?.52:.16,g=(.72+s()*.28)*c,x=Math.cos(u),w=Math.sin(u),v=m.clone().add(c0(x*g*Math.cos(i),Math.sin(i)*g,w*g*Math.cos(i)));_0(o,m,v,.022*c,.014*c,4);const S=(.62+s()*.16)*c;for(let y=-3;y<=3;y++){const z=u+y*.26,b=S*(1-Math.abs(y)*.07),M=(.24-Math.abs(y)*.04)*c,P=(.28+Math.abs(y)*.05)*c;ua(t,v,z,b,.095*c,M,P,k(s,.42,.78))}}}function E5(e,o,t,s,n,a,c=.16){const l=r0(s,n),d=l+c,p=c0(s,d+.68,n);_0(e,c0(s,l-.15,n),p,.19,.135,8);const h=c0(s,d+a,n);_0(o,p.clone().add(c0(0,-.06,0)),h,.115,.062,6);for(let m=0;m<18;m++){const f=m*2.39996+k(t,-.18,.18),r=m/18,u=c0(s+Math.cos(f)*.05,d+.56+r*.55,n+Math.sin(f)*.05),i=.28+k(t,.14,.62),g=s+Math.cos(f)*i,x=n+Math.sin(f)*i,w=c0(g,u.y+k(t,.16,.34),x),v=d+a*k(t,.62,.98),S=c0(g+Math.cos(f)*.05,v,x+Math.sin(f)*.05);if(_0(o,u,w,.088,.072,6),_0(o,w,S,.074,.042,6),m%2===0){const y=w.clone().lerp(S,.38),z=y.x+Math.cos(f+.35)*.22,b=y.z+Math.sin(f+.35)*.22,M=c0(z,y.y+.16,b),P=c0(z,v-k(t,.12,.36),b);_0(o,y,M,.058,.048,6),_0(o,M,P,.05,.03,6)}}}function Ra(e,o,t,s,n,a,c=0){const l=r0(s,n),d=c0(s,l+c+.42*a,n);_0(e,c0(s,l-.14,n),d,.085*a,.065*a,6);for(let p=0;p<20;p++){const h=p/20,m=p*2.39996+t()*.2,f=(.58+.26*(1-Math.abs(h-.5)))*a,r=(.58*h-.06)*a,u=.07*a,i=d.clone().add(c0(0,(h-.5)*.14*a,0));ua(o,i,m,f,.075*a,r,u,k(t,.32,.65))}}function ea(e,o,t,s,n,a=20,c=1,l=1){const d=n.length;if(d<2)return;const p=[];for(let f=0;f<d;f++){const r=n[Math.max(0,f-1)],u=n[Math.min(d-1,f+1)],i=u[0]-r[0],g=u[1]-r[1],x=Math.hypot(i,g)||1;p.push([g/x,-i/x])}const h=a+1,m=e.vertexCount;for(let f=0;f<d;f++){const[r,u]=n[f],[i,g]=p[f],x=l>1e-6?Math.max(0,Math.min(1,u/l)):0;for(let w=0;w<=a;w++){const v=w/a*Math.PI*2,S=Math.cos(v),y=Math.sin(v),z=w/a*c;e.vertex([o+S*r,t+u,s+y*r],r<1e-5?[0,g>=0?1:-1,0]:[S*i,g,y*i],z,x)}}for(let f=0;f+1<d;f++)for(let r=0;r<a;r++){const u=m+f*h+r,i=m+f*h+r+1,g=m+(f+1)*h+r,x=m+(f+1)*h+r+1;e.tri(i,u,g),e.tri(i,g,x)}}function dn(e,o,t,s,n,a,c,l=10,d=6){const p=l+1,h=e.vertexCount;for(let m=0;m<=d;m++){const f=-Math.PI*.5+m/d*Math.PI,r=Math.cos(f),u=Math.sin(f);for(let i=0;i<=l;i++){const g=i/l*Math.PI*2,x=Math.cos(g),w=Math.sin(g),v=x*r,S=u,y=w*r;e.vertex([o+v*n,t+S*a,s+y*c],[v,S,y],i/l,m/d)}}for(let m=0;m<d;m++)for(let f=0;f<l;f++){const r=h+m*p+f,u=h+m*p+f+1,i=h+(m+1)*p+f,g=h+(m+1)*p+f+1;e.tri(u,r,i),e.tri(u,i,g)}}function D5(e,o,t=2){let s=e.map(n=>[n[0],n[1]]);for(let n=0;n<t&&!(s.length<3);n++){const a=[];o||a.push(s[0]);const c=o?s.length:s.length-1;for(let l=0;l<c;l++){const d=s[l],p=s[(l+1)%s.length];a.push([d[0]*.75+p[0]*.25,d[1]*.75+p[1]*.25]),a.push([d[0]*.25+p[0]*.75,d[1]*.25+p[1]*.75])}o||a.push(s[s.length-1]),s=a}return s}function un(e,o,t,s,n,a,c,l=0,d=.12,p=.38,h=2,m=r0){const f=h>0?D5(s,c,h):[...s],r=f.length;if(r<(c?3:2))return;const i=n*.82*.5,g=a*.93,x=Math.min(.1,g*.2),w=Math.min(.075,i*.28),v=[];for(let b=0;b<r;b++){const M=f[c?(b-1+r)%r:Math.max(0,b-1)],P=f[b],I=f[c?(b+1)%r:Math.min(r-1,b+1)];let E=P[0]-M[0],q=P[1]-M[1];const A=Math.hypot(E,q);A>1e-6&&(E/=A,q/=A);let T=I[0]-P[0],D=I[1]-P[1];const G=Math.hypot(T,D);G>1e-6&&(T/=G,D/=G);let C=A>1e-6&&G>1e-6?E+T:G>1e-6?T:E,R=A>1e-6&&G>1e-6?q+D:G>1e-6?D:q;const W=Math.hypot(C,R)||1;C/=W,R/=W;const L=-R,_=C;let N=1;if(A>1e-6&&G>1e-6){const H=L*-q+_*E;N=H>.4?Math.min(1.35,1/H):1.35}v.push({rx:L,rz:_,scale:N})}const S=f.map(([b,M])=>m(b,M)),y=(b,M,P)=>[f[b][0]+v[b].rx*M*v[b].scale,P,f[b][1]+v[b].rz*M*v[b].scale],z=c?r:r-1;for(let b=0;b<z;b++){const M=(b+1)%r,P=S[b]-.14,I=S[M]-.14,E=S[b]+l+g,q=S[M]+l+g,A=E-x,T=q-x;e.quad(y(b,i,P),y(M,i,I),y(M,i*.96,T),y(b,i*.96,A)),e.quad(y(b,i*.96,A),y(M,i*.96,T),y(M,i-w,q),y(b,i-w,E)),e.quad(y(M,-i,I),y(b,-i,P),y(b,-i*.96,A),y(M,-i*.96,T)),e.quad(y(M,-i*.96,T),y(b,-i*.96,A),y(b,-(i-w),E),y(M,-(i-w),q)),e.quad(y(b,-(i-w),E),y(b,i-w,E),y(M,i-w,q),y(M,-(i-w),q)),e.quad(y(b,i,P),y(b,-i,P),y(M,-i,I),y(M,i,I))}if(!c){const b=S[0]-.14,M=S[0]+l+g;e.quad(y(0,-i,b),y(0,i,b),y(0,i-w,M),y(0,-(i-w),M));const P=r-1,I=S[P]-.14,E=S[P]+l+g;e.quad(y(P,i,I),y(P,-i,I),y(P,-(i-w),E),y(P,i-w,E))}for(let b=0;b<z;b++){const M=f[b],P=f[(b+1)%r],I=P[0]-M[0],E=P[1]-M[1],q=Math.hypot(I,E);if(q<.04)continue;const A=I/q,T=E/q,D=-T,G=A,C=Math.max(1,Math.round(q/.19));for(let R=0;R<C;R++){const W=(R+.5+k(t,-.22,.22))/C,L=M[0]+I*W,_=M[1]+E*W,N=m(L,_)+l,H=a>.9?4:3;for(const F of[-1,1])for(let U=0;U<H;U++){const O=(U+.5+k(t,-.2,.2))/H,o0=N+a*(.08+.84*O),v0=F*i*(U===H-1?.88:.98),M0=c0(L+D*v0,o0,_+G*v0),w0=c0(D*F*k(t,.45,.95)+A*k(t,-.75,.75),k(t,-.22,.62),G*F*k(t,.45,.95)+T*k(t,-.75,.75));Ee(o,M0,w0,k(t,.12,.19),k(t,.08,.13),k(t,-1.1,1.1),.02,k(t,d,p))}for(const F of[-.6,0,.6]){const U=F*i+k(t,-.04,.04),O=c0(L+D*U,N+a*k(t,.88,.97),_+G*U),o0=c0(D*k(t,-.65,.65)+A*k(t,-.75,.75),k(t,.28,.8),G*k(t,-.65,.65)+T*k(t,-.75,.75));Ee(o,O,o0,k(t,.13,.2),k(t,.09,.14),k(t,-1.2,1.2),.022,k(t,d,p))}}}}function pn(e,o,t,s,n,a,c=0){const l=r0(s,n)+c,d=c0(s,l-.14,n),p=16;for(let h=0;h<p;h++){const m=h<6?0:h<12?1:2,f=h*2.39996+k(t,-.22,.22),r=(m===0?.22:m===1?.52:.76)*a*k(t,.82,1.18),u=(m===0?1.42:m===1?1.12:.78)*a*k(t,.86,1.14),i=Math.cos(f),g=Math.sin(f),x=c0(s+i*r,l+u,n+g*r);_0(e,d,x,.026*a,.015*a,5);const w=(m===0?.78:m===1?.88:.74)*a*k(t,.88,1.14),v=(.28+.08*(1-m*.2))*a*k(t,.88,1.14),S=c0(i*.82,m===0?.72:m===1?.42:.16,g*.82).normalize(),y=x.clone().addScaledVector(S,w*.54),z=c0(i*.94,m===0?.24:m===1?-.14:-.36,g*.94).normalize(),b=k(t,.44,.82);Ee(o,x,S,w*.62,v,k(t,-.35,.35),.045*a,b),Ee(o,y,z,w*.58,v*.86,k(t,-.45,.45),.035*a,b+.04)}}function E1(e,o,t,s,n,a,c,l,d=0,p=.14,h=.38,m=r0){const f=l?n.length:n.length-1,r=a*.76,u=c*.9;for(let i=0;i<f;i++){const g=n[i],x=n[(i+1)%n.length],w=x[0]-g[0],v=x[1]-g[1],S=Math.hypot(w,v);if(S<.05)continue;const y=w/S,b=-(v/S),M=y,P=Math.max(1,Math.ceil(S/1.2));for(let q=0;q<P;q++){const A=q/P,T=(q+1)/P,D=g[0]+w*A,G=g[1]+v*A,C=g[0]+w*T,R=g[1]+v*T,W=m(D,G),L=m(C,R),_=r*.5,N=[[D-b*_,W-.12,G-M*_],[C-b*_,L-.12,R-M*_],[C+b*_,L-.12,R+M*_],[D+b*_,W-.12,G+M*_]],H=[[D-b*_*.94,W+d+u,G-M*_*.94],[C-b*_*.94,L+d+u,R-M*_*.94],[C+b*_*.94,L+d+u,R+M*_*.94],[D+b*_*.94,W+d+u,G+M*_*.94]];go(e,N,H)}const E=Math.max(1,Math.round(S/.42));for(let q=0;q<E;q++){const A=(q+.5)/E,T=g[0]+w*A+(s()-.5)*.06,D=g[1]+v*A+(s()-.5)*.06,G=m(T,D),C=G+d,R=c0(T,G-.12,D),W=c0(T,C+c*k(s,.78,.88),D);_0(o,R,W,.018,.008,4),ta(o,t,s,W.clone(),c0((s()-.5)*.4,.92,(s()-.5)*.4).normalize(),.1,.22,.12,5,p,h);for(const L of[-1,1]){const _=C+c*k(s,.36,.72),N=c0(T,_,D),H=c0(b*L,k(s,.08,.45),M*L).normalize();ta(o,t,s,N,H,a*.44,.21,.11,4,p,h)}}}}function tr(e,o,t,s,n,a,c,l,d=36,p=0,h=.14,m=.4){const r=c*.84*.5,u=l*.94,i=Math.min(.11,u*.18),g=Math.min(.085,r*.24),x=[],w=[],v=[];for(let A=0;A<d;A++){const T=A/d*Math.PI*2,D=Math.cos(T),G=Math.sin(T);x.push(D),w.push(G),v.push(r0(s+D*a,n+G*a))}const S=(A,T,D)=>[s+x[A]*T,D,n+w[A]*T],y=a+r,z=a+r*.98,b=a+r-g,M=Math.max(.2,a-r),P=Math.max(.2,a-r*.98),I=Math.max(.2,a-r+g);for(let A=0;A<d;A++){const T=(A+1)%d,D=v[A]-.12,G=v[T]-.12,C=v[A]+p+u,R=v[T]+p+u,W=C-i,L=R-i;e.quad(S(T,y,G),S(A,y,D),S(A,z,W),S(T,z,L)),e.quad(S(T,z,L),S(A,z,W),S(A,b,C),S(T,b,R)),e.quad(S(A,M,D),S(T,M,G),S(T,P,L),S(A,P,W)),e.quad(S(A,P,W),S(T,P,L),S(T,I,R),S(A,I,C)),e.quad(S(A,I,C),S(T,I,R),S(T,b,R),S(A,b,C)),e.quad(S(T,M,G),S(A,M,D),S(A,y,D),S(T,y,G))}const E=2*Math.PI*a,q=Math.max(d*2,Math.round(E/.21));for(let A=0;A<q;A++){const T=(A+k(t,-.25,.25))/q*Math.PI*2,D=Math.cos(T),G=Math.sin(T),C=-G,R=D,W=r0(s+D*a,n+G*a)+p;for(let L=0;L<3;L++){const _=(L+.5+k(t,-.18,.18))/3,N=W+l*(.14+.78*_),H=a+r*(L===2?.88:.96),F=c0(s+D*H,N,n+G*H);for(let U=0;U<2;U++){const O=k(t,-.85,.85),o0=c0(D*k(t,.45,.95)+C*O,k(t,-.25,.65),G*k(t,.45,.95)+R*O);Ee(o,F,o0,k(t,.16,.24),k(t,.11,.16),k(t,-1.1,1.1),k(t,.015,.035),k(t,h,m))}}for(let L=0;L<2;L++){const _=W+l*(.34+.42*L+k(t,-.06,.06)),N=Math.max(.2,a-r*.94),H=c0(s+D*N,_,n+G*N),F=k(t,-.75,.75),U=c0(-D*k(t,.45,.9)+C*F,k(t,-.15,.55),-G*k(t,.45,.9)+R*F);Ee(o,H,U,k(t,.16,.23),k(t,.11,.16),k(t,-1,1),.025,k(t,h,m))}for(const L of[-r*.62,0,r*.62]){const _=a+L+k(t,-.05,.05),N=c0(s+D*_,W+l*k(t,.88,.96),n+G*_),H=c0(D*k(t,-.65,.65)+C*k(t,-.75,.75),k(t,.28,.78),G*k(t,-.65,.65)+R*k(t,-.75,.75));Ee(o,N,H,k(t,.17,.25),k(t,.12,.17),k(t,-1.2,1.2),.025,k(t,h,m))}}}function fs(e,o,t,s,n,a,c,l,d,p=.24,h=5,m){const f=m??r0(s,n),r=a*k(t,.34,.42),u=c0(s,f-.18,n),i=c0(s+k(t,-.14,.14),f+r*.55,n+k(t,-.14,.14)),g=c0(s+k(t,-.22,.22),f+r,n+k(t,-.22,.22));_0(e,u,i,p*1.15,p*.92,8),_0(e,i,g,p*.92,p*.74,8);for(let x=0;x<h;x++){const w=x/h*Math.PI*2+k(t,-.35,.35),v=c*k(t,.35,.56),S=(a-r)*k(t,.44,.65),y=g.clone().add(c0(Math.cos(w)*v,S,Math.sin(w)*v));_0(e,g,y,p*.52,p*.32,7);for(let z=0;z<3;z++){const b=w+(z-1)*.65+k(t,-.22,.22),M=c*k(t,.32,.55),P=(a-r)*k(t,.18,.46),I=y.clone().add(c0(Math.cos(b)*M,P,Math.sin(b)*M));_0(e,y,I,p*.28,p*.11,5);for(let E=0;E<4;E++){const q=b+(E-1.5)*.85+t()*.3,A=c0(Math.cos(q),k(t,-.15,.58),Math.sin(q)).normalize(),T=y.clone().lerp(I,.55+.45*(E/3));ta(e,o,t,T,A,k(t,.65,1.15),k(t,.42,.68),k(t,.24,.38),7,l,d)}}}}function q5(e,o,t,s,n,a,c,l=.34){const d=r0(s,n),p=a*k(t,.33,.39),h=c0(s,d-.22,n),m=c0(s+k(t,-.12,.12),d+p*.54,n+k(t,-.12,.12)),f=c0(s+k(t,-.18,.18),d+p,n+k(t,-.18,.18));_0(e,h,m,l*1.18,l*.94,8),_0(e,m,f,l*.94,l*.78,8);const r=(g,x,w)=>{for(let v=0;v<w;v++){const S=v*2.39996+t()*.65,y=k(t,-.45,.72),z=x*k(t,.08,.68),b=Math.cos(y),M=c0(Math.cos(S)*b,Math.sin(y),Math.sin(S)*b),P=g.clone().addScaledVector(M,z),I=M.clone().add(c0(k(t,-.35,.35),k(t,-.25,.42),k(t,-.35,.35))),E=k(t,.45,.75),q=E*k(t,.68,.86);Ee(o,P,I,E,q,k(t,-1.25,1.25),E*k(t,.08,.18),k(t,1.55,1.98))}},u=7;for(let g=0;g<u;g++){const x=g/u*Math.PI*2+k(t,-.24,.24),w=g%3===0,v=c*k(t,w?.3:.42,w?.5:.64),S=(a-p)*k(t,w?.48:.28,w?.68:.52),y=f.clone().add(c0(Math.cos(x)*v,S,Math.sin(x)*v));_0(e,f,y,l*.54,l*.32,7);for(let z=0;z<4;z++){const b=x+(z-1.5)*.54+k(t,-.18,.18),M=c*k(t,.32,.56),P=(a-p)*k(t,w?.16:.04,w?.44:.34),I=y.clone().add(c0(Math.cos(b)*M,P,Math.sin(b)*M));I.y=Math.max(d+4.35,I.y),_0(e,y,I,l*.28,l*.11,5);const E=y.clone().lerp(I,.58);r(E,.95,10);for(let q=0;q<3;q++){const A=b+(q-1)*.72+k(t,-.22,.22),T=k(t,.85,1.45),D=k(t,-.18,.78),G=y.clone().lerp(I,.7+.3*(q/2)),C=G.clone().add(c0(Math.cos(A)*T,D,Math.sin(A)*T));C.y=Math.max(d+4.15,C.y),_0(e,G,C,.036,.012,4),r(C,1.05,14)}}}const i=d+a*.76;for(let g=0;g<18;g++){const x=g*2.39996+t()*.4,w=c*k(t,.14,.72),v=i+(1-w/(c*.85)*.55)*a*.19+k(t,-.4,.45);r(c0(s+Math.cos(x)*w,v,n+Math.sin(x)*w),1.15,10)}}function oo(e,o,t,s,n=3,a=0,c=0){if(o.length<2)return;const l=[],d=[],p=o.length;for(let b=0;b+1<p;b++){const M=o[Math.max(0,b-1)],P=o[b],I=o[b+1],E=o[Math.min(p-1,b+2)],q=t[Math.max(0,b-1)],A=t[b],T=t[b+1],D=t[Math.min(p-1,b+2)],G=b===p-2?n+1:n;for(let C=0;C<G;C++){const R=C/n,W=R*R,L=W*R,_=(N,H,F,U)=>.5*(2*H+(-N+F)*R+(2*N-5*H+4*F-U)*W+(-N+3*H-3*F+U)*L);l.push(c0(_(M.x,P.x,I.x,E.x),_(M.y,P.y,I.y,E.y),_(M.z,P.z,I.z,E.z))),d.push(Math.max(.004,_(q,A,T,D)))}}const h=l.length,m=s+1,f=[];for(let b=0;b<h;b++){const M=l[Math.max(0,b-1)],P=l[Math.min(h-1,b+1)];f.push(P.clone().sub(M).normalize())}const r=[],u=[],i=f[0],g=Math.abs(i.y)>.92?c0(1,0,0):c0(0,1,0);let x=i.clone().cross(g).normalize();for(let b=0;b<h;b++){const M=f[b],P=x.clone().addScaledVector(M,-x.dot(M));x=P.lengthSq()>1e-8?P.normalize():M.clone().cross(Math.abs(M.y)>.9?c0(1,0,0):c0(0,1,0)).normalize();const I=M.clone().cross(x).normalize();r.push(x.clone()),u.push(I)}const w=[],v=[],S=[0];for(let b=1;b<h;b++)S.push(S[b-1]+l[b].distanceTo(l[b-1]));for(let b=0;b<h;b++){const M=b/Math.max(1,h-1),P=b===0?d[1]-d[0]:b===h-1?d[h-1]-d[h-2]:(d[b+1]-d[b-1])*.5,I=b===0?Math.max(1e-4,S[1]-S[0]):b===h-1?Math.max(1e-4,S[h-1]-S[h-2]):Math.max(1e-4,(S[b+1]-S[b-1])*.5),E=P/I,q=[],A=[];for(let T=0;T<=s;T++){const D=T/s*Math.PI*2,G=Math.cos(D),C=Math.sin(D),R=r[b].clone().multiplyScalar(G).addScaledVector(u[b],C),W=a>0?1+a*(.62*Math.sin(D*5+c+M*4.2)+.38*Math.cos(D*3-c*1.3+M*6.5)):1,L=d[b]*W,_=l[b].clone().addScaledVector(R,L),N=R.clone().addScaledVector(f[b],-E).normalize();q.push(de(_)),A.push(de(N))}w.push(q),v.push(A)}const y=e.vertexCount;for(let b=0;b<h;b++){const M=S[b];for(let P=0;P<=s;P++)e.vertex(w[b][P],v[b][P],P/s*(2*Math.PI*d[b]),M)}for(let b=0;b+1<h;b++)for(let M=0;M<s;M++){const P=y+b*m+M,I=y+b*m+M+1,E=y+(b+1)*m+M,q=y+(b+1)*m+M+1;e.tri(P,I,q),e.tri(P,q,E)}const z=(b,M)=>{const P=M?f[b]:f[b].clone().negate(),I=de(P),E=l[b].clone().addScaledVector(P,M?d[b]*.25:0),q=e.vertex(de(E),I,0,0),A=e.vertexCount;for(let T=0;T<s;T++)e.vertex(w[b][T],I,0,0);for(let T=0;T<s;T++){const D=(T+1)%s;M?e.tri(q,A+T,A+D):e.tri(q,A+D,A+T)}};z(0,!1),z(h-1,!0)}function Nn(e,o,t,s,n,a,c){const l=s.clone().normalize(),d=t.clone(),p=t.clone().addScaledVector(l,.1),h=t.clone().addScaledVector(l,.23),m=t.clone().addScaledVector(l,.34),f=t.clone().addScaledVector(l,.41);oo(e,[d,p,h,m,f],[n,a*.96,a*1.12,a*.88,a*.34],14,2,.1,o()*Math.PI*2);for(let r=0;r<5;r++){const u=r/5*Math.PI*2+k(o,-.28,.28),i=h.clone().add(c0(Math.cos(u)*a*.32,-.03,Math.sin(u)*a*.32)),g=i.clone().add(c0(Math.cos(u)*a*.56,k(o,.02,.09),Math.sin(u)*a*.56)),x=g.clone().add(c0(Math.cos(u)*a*.22,.05,Math.sin(u)*a*.22));oo(e,[i,g,x],[a*.46,a*.4,a*.14],10,2,.08,r)}for(let r=0;r<c;r++){const u=r/c*Math.PI*2+k(o,-.32,.32),i=a*k(o,.22,.68),g=m.clone().add(c0(Math.cos(u)*i,k(o,-.05,.04),Math.sin(u)*i)),x=k(o,.22,.42),w=k(o,.06,.18),v=g.clone().add(c0(Math.cos(u)*w*.68,x*.52,Math.sin(u)*w*.68)),S=v.clone().add(c0(Math.cos(u+k(o,-.3,.3))*w*.36,x*.48,Math.sin(u+k(o,-.3,.3))*w*.36)),y=k(o,.02,.03);if(oo(e,[g,v,S],[y,y*.58,.007],8,2),r%2===0){const z=u+(r%4===0?.65:-.65),b=k(o,.14,.24),M=v.clone().add(c0(Math.cos(z)*b*.55,b*.84,Math.sin(z)*b*.55));oo(e,[v,v.clone().lerp(M,.55),M],[y*.55,y*.35,.006],6,1)}}}function R5(e,o,t,s){const n=r0(t,s),a=(u,i,g)=>c0(t+u,n+i,s+g),c=[a(0,-.2,0),a(.014,.16,-.01),a(.044,.66,-.026),a(.056,1.24,-.016),a(.02,1.76,.016),a(-.02,2.18,.028)];oo(e,c,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let u=0;u<5;u++){const i=u/5*Math.PI*2+k(o,-.22,.22),g=a(Math.cos(i)*.26,-.18,Math.sin(i)*.26),x=a(Math.cos(i)*.18,.12,Math.sin(i)*.18),w=a(Math.cos(i)*.09,.48,Math.sin(i)*.09);oo(e,[g,x,w],[.105,.078,.032],10,2)}const d=c[c.length-1];oo(e,[a(-.08,1.84,.05),a(-.22,1.96,.1),a(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const p=[d.clone().add(c0(.04,-.04,-.02)),a(.24,2.66,-.15),a(.42,3.2,-.27),a(.48,3.68,-.34),a(.46,4.04,-.34)];oo(e,p,[.158,.136,.122,.114,.124],12,3,.05,.9),Nn(e,o,p[4],c0(.06,1,-.05),.124,.182,8);const h=[p[2].clone(),a(.64,3.38,-.18),a(.79,3.68,-.09)];oo(e,h,[.106,.092,.1],12,2,.06,2.1),Nn(e,o,h[2],c0(.26,.95,.14),.1,.154,7);const m=[d.clone().add(c0(-.04,-.04,.02)),a(-.24,2.62,.14),a(-.38,3.16,.25),a(-.44,3.64,.3),a(-.4,3.98,.29)];oo(e,m,[.152,.132,.118,.11,.12],12,3,.05,1.7),Nn(e,o,m[4],c0(-.08,1,.06),.12,.176,8);const f=[d.clone().add(c0(-.1,.08,.06)),a(-.46,2.64,.28),a(-.76,3,.45),a(-.84,3.44,.49)];oo(e,f,[.122,.102,.092,.1],12,3,.06,2.8),Nn(e,o,f[3],c0(-.18,.98,.12),.1,.152,7);const r=[d.clone().add(c0(-.02,0,-.04)),a(-.08,2.74,-.34),a(-.14,3.28,-.56),a(-.12,3.72,-.62)];oo(e,r,[.132,.112,.1,.108],12,3,.05,3.6),Nn(e,o,r[3],c0(-.04,.98,-.18),.108,.156,7)}function G5(e,o,t,s,n,a,c){const l=r0(n,a),d=[c0(n,l-.2,a),c0(n,l+c*.35,a),c0(n,l+c*.72,a),c0(n,l+c,a)];oo(e,d,[.3,.22,.12,.028],12,3);const p=19;for(let m=0;m<p;m++){const f=m/(p-1),r=l+e0(2.4,c-.18,f),u=e0(3.45,.38,Math.pow(f,.9)),i=m<7?8:m<14?7:6,g=m*.68;for(let x=0;x<6;x++){const w=g+x/6*Math.PI*2+k(s,-.18,.18),v=c0(n+Math.cos(w)*.14,r-.04,a+Math.sin(w)*.14),S=c0(Math.cos(w)*.85,.52,Math.sin(w)*.85);Ee(t,v,S,e0(.64,.28,f),e0(.24,.13,f),k(s,-.45,.45),.035,k(s,.08,.24))}for(let x=0;x<i;x++){const w=g+x/i*Math.PI*2+k(s,-.07,.07),v=Math.cos(w),S=Math.sin(w),y=-S,z=v,b=c0(n,r,a),M=c0(n+v*u*.56,r-u*.06,a+S*u*.56),P=c0(n+v*u,r+u*.19,a+S*u);_0(e,b,M,e0(.052,.02,f),e0(.032,.012,f),5),_0(o,b.clone().lerp(M,.18),M.clone().add(c0(0,.03,0)),e0(.14,.06,f),e0(.11,.045,f),6),_0(o,M.clone().add(c0(0,.03,0)),P.clone().add(c0(0,.04,0)),e0(.11,.045,f),e0(.042,.018,f),6);const I=Math.max(5,Math.round(u*4.2));for(let E=1;E<=I;E++){const q=E/I,A=q<.56?b.clone().lerp(M,q/.56):M.clone().lerp(P,(q-.56)/.44),T=e0(1,.58,q*.72)*e0(1,.48,f);for(const D of[-1,1]){const G=c0(v*.64+y*D*.74,k(s,.24,.58),S*.64+z*D*.74);Ee(t,A,G,k(s,.34,.48)*T,k(s,.14,.2)*T,k(s,-.55,.55),.03,k(s,.08,.3));const C=c0(v*.42+y*D*.46,k(s,.72,1.08),S*.42+z*D*.46);Ee(t,A.clone().add(c0(0,.03,0)),C,k(s,.24,.36)*T,k(s,.11,.16)*T,k(s,-.7,.7),.025,k(s,.1,.34))}}for(let E=0;E<4;E++){const q=c0(v*.78+y*(E-1.5)*.36,k(s,.55,.98),S*.78+z*(E-1.5)*.36);Ee(t,P,q,e0(.38,.2,f),e0(.15,.09,f),k(s,-.45,.45),.025,k(s,.1,.32))}}}const h=c0(n,l+c-.22,a);_0(o,h,h.clone().add(c0(0,.65,0)),.075,.014,6);for(let m=0;m<10;m++){const f=m*2.39996+s()*.22,r=h.clone().add(c0(Math.cos(f)*.05,m*.06,Math.sin(f)*.05)),u=c0(Math.cos(f)*.32,1,Math.sin(f)*.32);Ee(t,r,u,k(s,.26,.38),k(s,.1,.15),k(s,-.45,.45),.02,k(s,.08,.28))}}function W5(e,o,t,s,n,a,c,l,d){const p=r0(s,n),h=k(t,-.07,.07),m=k(t,-.07,.07),f=t()*Math.PI*2,r=10,u=[0,.16,.38,.58,.75,.87,.94],i=[.94,.98,.94,.82,.64,.38,.18],g=[];for(let b=0;b<u.length;b++){const M=u[b],P=b===0?p-.22:p+a*M,I=s+h*M,E=n+m*M,q=c*i[b],A=[];for(let T=0;T<r;T++){const D=T/r*Math.PI*2+f*.25,G=1+.08*Math.sin(D*2+f+M*3.1)+.05*Math.cos(D*3-f*1.4+M*4.5),C=q*G;A.push([I+Math.cos(D)*C,P,E+Math.sin(D)*C])}g.push(A)}for(let b=0;b+1<g.length;b++){const M=g[b],P=g[b+1];for(let I=0;I<r;I++){const E=(I+1)%r;e.quad(M[E],M[I],P[I],P[E])}}const x=[s+h*.97,p+a*.97,n+m*.97],w=g[g.length-1],v=[0,1,0],S=e.vertex(x,v,0,0);for(let b=0;b<r;b++){const M=(b+1)%r,P=e.vertex(w[M],v,0,0),I=e.vertex(w[b],v,0,0);e.tri(S,P,I)}const y=12;for(let b=0;b<y;b++){const M=.06+b/(y-1)*.88,P=p+a*M,I=s+h*M,E=n+m*M,q=M<.36?e0(.95,.98,M/.36):e0(.98,.22,Math.pow((M-.36)/.64,1.25)),A=c*q,T=8;for(let D=0;D<T;D++){const G=f+b*.48+D/T*Math.PI*2+k(t,-.18,.18),C=Math.cos(G),R=Math.sin(G),L=C*l+R*d>-.15?4:1,_=c0(I+C*A*.9,P,E+R*A*.9),N=-R,H=C;for(let F=0;F<L;F++){const U=_.clone().add(c0(N*k(t,-.16,.16)+C*k(t,-.04,.05),k(t,-.2,.22),H*k(t,-.16,.16)+R*k(t,-.04,.05))),O=c0(C*k(t,.36,.72)+N*k(t,-.34,.34),k(t,.65,1.08),R*k(t,.36,.72)+H*k(t,-.34,.34)),o0=e0(.37,.23,M)*k(t,.84,1.18),v0=o0*k(t,.44,.58);Ee(o,U,O,o0,v0,k(t,-.75,.75),o0*.09,k(t,.1,.46))}}}const z=c0(s+h*.94,p+a*.92,n+m*.94);for(let b=0;b<12;b++){const M=b*2.39996+t()*.35,P=c*k(t,.06,.24),I=z.clone().add(c0(Math.cos(M)*P,k(t,-.14,.16),Math.sin(M)*P)),E=c0(Math.cos(M)*k(t,.28,.55),k(t,.75,1.05),Math.sin(M)*k(t,.28,.55)),q=k(t,.23,.33);Ee(o,I,E,q,q*k(t,.46,.6),k(t,-.8,.8),q*.09,k(t,.12,.44))}}function er(e,o,t,s,n,a=0){const c=o(e.base.ironGreen),l=o(e.base.steel),d=o(e.base.ceramicWhite),p=r0(t,s)+a;_0(c,c0(t,p-.18-a,s),c0(t,p+.04,s),.075,.075,8),ke(c,t,s,1,0,-.14,.14,-.14,.14,p-.02,p+.035);for(const u of[-.1,.1])for(const i of[-.1,.1])_0(l,c0(t+u,p+.03,s+i),c0(t+u,p+.055,s+i),.012,.012,6);const h=p+n-.56;_0(c,c0(t,p+.035,s),c0(t,p+.52,s),.095,.068,10),_0(c,c0(t,p+.52,s),c0(t,h,s),.056,.038,10),_0(c,c0(t,p+.49,s),c0(t,p+.55,s),.088,.078,10);const m=h+.09,f=m+.28,r=f+.19;_0(c,c0(t,h,s),c0(t,m,s),.065,.14,6),_0(d,c0(t,m,s),c0(t,f,s),.135,.195,6);for(let u=0;u<6;u++){const i=u/6*Math.PI*2;_0(c,c0(t+Math.cos(i)*.142,m,s+Math.sin(i)*.142),c0(t+Math.cos(i)*.202,f,s+Math.sin(i)*.202),.011,.011,4)}_0(c,c0(t,f,s),c0(t,r,s),.25,.025,6),_0(c,c0(t,r,s),c0(t,r+.08,s),.024,.008,6)}function or(e,o,t,s,n=.87){const a=o(e.redStripe),c=o(e.base.ironBlack),l=r0(t,s);ea(c,t,l,s,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const d=.074;ea(a,t,l,s,[[d,.01],[d,n*.34],[d,n*.69],[d,n-.042],[d*.94,n-.022],[d*.72,n-.007],[d*.36,n],[0,n+.004]],20,1,n)}function sr(e,o,t,s,n=0){const a=o(e.base.painted),c=o(e.base.lifeRing),l=o(e.redStripe),d=o(e.base.ironBlack),p=o(e.base.steel),h=s[0]-t[0],m=s[1]-t[1],f=Math.hypot(h,m)||1,r=h/f,u=m/f,i=r0(t[0],t[1]),g=r0(s[0],s[1]);ke(d,t[0],t[1],r,u,-.21,.21,-.19,.19,i-.12,i+.08),ke(a,t[0],t[1],r,u,-.19,.19,-.17,.17,i+.08,i+1.04),ke(c,t[0],t[1],r,u,-.2,.2,-.18,.18,i+1.04,i+1.12),_0(p,c0(t[0]-u*.17,i+.95,t[1]+r*.17),c0(t[0]-u*.25,i+.95,t[1]+r*.25),.075,.068,12);const x=-u,w=r,v=.21,S=c0(t[0]+x*v+r*.05,i+.95,t[1]+w*v+u*.05),y=c0(s[0]+x*v-r*.02,g+.95,s[1]+w*v-u*.02),z=S.distanceTo(y),b=t[0]+x*v,M=i+.95,P=t[1]+w*v,I=n*Math.PI/180,E=Math.cos(I),q=Math.sin(I),A=n>0?0:(g-i)/Math.max(.1,z),T=(v0,M0,w0)=>[b+r*(v0*E-M0*q)+x*w0,M+v0*q+M0*E+v0*A,P+u*(v0*E-M0*q)+w*w0],D=2,G=2+z+.04,C=T(-.04,-.045,-.024),R=T(z,-.045,-.024),W=T(z,-.045,.024),L=T(-.04,-.045,.024),_=T(-.04,.045,-.024),N=T(z,.045,-.024),H=T(z,.045,.024),F=T(-.04,.045,.024);l.quadUV(L,W,H,F,[D,0],[G,0],[G,.09],[D,.09]),l.quadUV(R,C,_,N,[G,0],[D,0],[D,.09],[G,.09]),l.quadUV(F,H,N,_,[D,0],[G,0],[G,.05],[D,.05]),l.quadUV(C,R,W,L,[D,0],[G,0],[G,.05],[D,.05]),l.quadUV(W,R,N,H,[G,0],[G+.05,0],[G+.05,.09],[G,.09]),l.quadUV(C,L,F,_,[D,0],[D+.05,0],[D+.05,.09],[D,.09]);const U=s[0]+x*v,O=s[1]+w*v,o0=r0(U,O);ke(p,U,O,r,u,-.11,.11,-.11,.11,o0-.1,o0+.025),ke(c,U,O,r,u,-.04,.04,-.04,.04,o0+.025,o0+.91),_0(c,c0(U,o0+.9,O),c0(U+x*.075,o0+1.03,O+w*.075),.018,.014,6),_0(c,c0(U,o0+.9,O),c0(U-x*.075,o0+1.03,O-w*.075),.018,.014,6),ke(d,U,O,r,u,-.09,-.04,-.04,.04,o0+.52,o0+.64)}function _5(e,o,t){const s=o(e.carPaint),n=o(e.carGlass),a=o(e.tyre),c=o(e.base.steel),l=o(e.base.ironBlack),d=o(e.base.ceramicWhite),p=o(e.base.lifeRing),h=t.length,m=t.width,f=t.height,r=Math.cos(t.angle),u=Math.sin(t.angle),i=-u,g=r,x=h*.31,w=r0(t.x-r*x,t.z-u*x),v=r0(t.x+r*x,t.z+u*x),S=R0=>e0(w,v,R0/(2*x)+.5),y=(R0,y0,rt)=>[t.x+r*R0+i*rt,S(R0)+y0,t.z+u*R0+g*rt],z=(R0,y0,rt,tt,q0)=>[y(R0,q0,rt),y(y0,q0,rt),y(y0,q0,tt),y(R0,q0,tt)],b=(R0,y0,rt=!0)=>{const tt=y0.length,q0=y0[0].length,j0=Array.from({length:tt},()=>Array.from({length:q0},()=>[0,0,0])),K0=(X,t0,u0)=>{const Z=y0[X+1][t0],f0=y0[X][t0],p0=y0[X+1][u0],x0=f0[0]-Z[0],S0=f0[1]-Z[1],z0=f0[2]-Z[2],F0=p0[0]-Z[0],W0=p0[1]-Z[1],X0=p0[2]-Z[2],st=S0*X0-z0*W0,Y=z0*F0-x0*X0,d0=x0*W0-S0*F0;for(const[L0,Q0]of[[X+1,t0],[X,t0],[X,u0],[X+1,u0]])j0[L0][Q0][0]+=st,j0[L0][Q0][1]+=Y,j0[L0][Q0][2]+=d0};for(let X=0;X+1<tt;X++)for(let t0=0;t0+1<q0;t0++)K0(X,t0,t0+1);const V=R0.vertexCount;for(let X=0;X<tt;X++)for(let t0=0;t0<q0;t0++){const u0=j0[X][t0],Z=Math.hypot(u0[0],u0[1],u0[2])||1;R0.vertex(y0[X][t0],[u0[0]/Z,u0[1]/Z,u0[2]/Z],X/Math.max(1,tt-1),t0/Math.max(1,q0-1))}for(let X=0;X+1<tt;X++)for(let t0=0;t0+1<q0;t0++){const u0=V+(X+1)*q0+t0,Z=V+X*q0+t0,f0=V+X*q0+(t0+1),p0=V+(X+1)*q0+(t0+1);R0.tri(u0,Z,f0),R0.tri(u0,f0,p0)}if(rt)for(let X=0;X+1<tt;X++)R0.quad(y0[X+1][q0-1],y0[X][q0-1],y0[X][0],y0[X+1][0]);const K=(X,t0)=>{let u0=0,Z=0,f0=0;for(const F0 of X)u0+=F0[0],Z+=F0[1],f0+=F0[2];const p0=[u0/q0,Z/q0,f0/q0],x0=t0?[r,0,u]:[-r,0,-u],S0=R0.vertex(p0,x0,0,0),z0=R0.vertexCount;for(let F0=0;F0<q0;F0++){const W0=t0?tt-1:0,X0=j0[W0][F0],st=Math.hypot(X0[0],X0[1],X0[2])||1;let Y=x0[0]*.65+X0[0]/st*.35,d0=x0[1]*.65+X0[1]/st*.35,L0=x0[2]*.65+X0[2]/st*.35;const Q0=Math.hypot(Y,d0,L0)||1;R0.vertex(X[F0],[Y/Q0,d0/Q0,L0/Q0],0,0)}for(let F0=0;F0<q0;F0++){const W0=(F0+1)%q0;t0?R0.tri(S0,z0+F0,z0+W0):R0.tri(S0,z0+W0,z0+F0)}};K(y0[0],!1),K(y0[tt-1],!0)},M=(R0,y0,rt,tt,q0,j0,K0,V,K,X,t0,u0,Z)=>[y(R0,y0,-rt),y(R0,tt,-q0),y(R0,j0,-K0),y(R0,V,-K),y(R0,X,-t0),y(R0,u0,-Z),y(R0,u0,Z),y(R0,X,t0),y(R0,V,K),y(R0,j0,K0),y(R0,tt,q0),y(R0,y0,rt)],P=f>1.53,I=f<=1.47,E=P?.325:.295,q=.2,A=m*.5,T=h*.5,D=P?.24:.2,G=P?.92:.83,C=P?.86:.76,R=P?.66:.57,W=P?.92:I?.86:.81;for(const R0 of[-1,1]){const y0=R0*x,rt=S(y0)+E;for(const tt of[-1,1]){const q0=tt*(A-.018),j0=q0-tt*q,K0=c0(t.x+r*y0+i*j0,rt,t.z+u*y0+g*j0),V=c0(t.x+r*y0+i*q0,rt,t.z+u*y0+g*q0);_0(a,K0,V,E,E,18);const K=q0+tt*.016,X=j0-tt*.035;_0(l,c0(t.x+r*y0+i*X,rt+.022,t.z+u*y0+g*X),c0(t.x+r*y0+i*K,rt+.022,t.z+u*y0+g*K),E*1.13,E*1.09,16);const t0=c0(t.x+r*y0+i*(q0-tt*.006),rt,t.z+u*y0+g*(q0-tt*.006)),u0=c0(t.x+r*y0+i*(q0+tt*.015),rt,t.z+u*y0+g*(q0+tt*.015));_0(c,t0,u0,E*.68,E*.6,16);const Z=c0(t.x+r*y0+i*(q0+tt*.022),rt,t.z+u*y0+g*(q0+tt*.022));_0(l,u0,Z,E*.22,E*.16,10)}}go(l,z(-T+.14,T-.14,-A+.16,A-.16,D-.04),z(-T+.1,T-.1,-A+.1,A-.1,D+.08)),s.seed=t.seed;const L=T*.43,_=I||P?-T+.28:-T*.64,N=e0(L,T-.22,.38),H=e0(L,T-.16,.74),F=[M(-T,D+.1,A*.64,D+.17,A*.76,.52,A*.81,W-.16,A*.78,W-.06,A*.7,W-.03,A*.48),M(-T+.13,D+.03,A*.82,D+.09,A*.93,.55,A*.97,W-.09,A*.94,W-.01,A*.86,W+.02,A*.66),M(_,D,A*.89,D+.06,A*.97,.56,A,G-.08,A*.98,G,A*.91,G+.03,A*.72),M(e0(_,L,.34),D,A*.9,D+.06,A*.98,.55,A,G-.08,A*.98,G,A*.91,G+.025,A*.74),M(e0(_,L,.72),D,A*.9,D+.06,A*.98,.55,A,G-.08,A*.97,G-.01,A*.9,G+.02,A*.72),M(L,D,A*.89,D+.06,A*.97,.54,A,C-.06,A*.96,C+.01,A*.88,C+.055,A*.62),M(N,D+.01,A*.88,D+.07,A*.96,.51,A*.98,e0(C,R,.3)-.05,A*.93,e0(C,R,.28),A*.84,e0(C,R,.24)+.048,A*.56),M(H,D+.02,A*.84,D+.08,A*.92,.47,A*.94,e0(C,R,.74)-.04,A*.88,e0(C,R,.74)+.01,A*.78,e0(C,R,.72)+.045,A*.5),M(T-.13,D+.04,A*.76,D+.1,A*.86,.44,A*.89,R-.02,A*.82,R+.025,A*.72,R+.04,A*.44),M(T,D+.09,A*.58,D+.15,A*.69,.41,A*.74,R-.07,A*.68,R-.03,A*.58,R-.015,A*.34)];b(s,F,!0);const U=T*.06,O=P?-T+.34:I?-T+.42:-T*.44,o0=e0(O,U,.52),v0=P?-T+.14:I?-T+.16:-T*.64,M0=L-.01,w0=A*.88,E0=A*.69,O0=A*.5,G0=f-.06,Y0=(R0,y0,rt,tt,q0,j0,K0)=>[y(R0,y0,-q0),y(R0,rt,-j0),y(R0,tt,-K0),y(R0,tt,K0),y(R0,rt,j0),y(R0,y0,q0)],b0=e0(G,G0,.54),J0=e0(w0,E0,.46)+.025;b(n,[Y0(v0,G-.02,G+.04,G+.08,w0*.82,w0*.78,w0*.7),Y0(e0(v0,O,.65),G-.02,e0(G,G0,.48),e0(G,G0,.82),w0*.94,J0*.94,E0*.96),Y0(O+.06,G-.02,b0,G0-.008,w0,J0,E0),Y0(o0,G-.02,b0+.01,G0+.006,w0,J0+.01,E0+.008),Y0(U-.04,G-.02,b0,G0-.01,w0*.98,J0*.98,E0*.98),Y0(e0(U,M0,.58),G-.02,e0(G,G0,.36),e0(G,G0,.56),w0*.94,w0*.86,E0*.95),Y0(M0,G-.02,G+.03,G+.06,w0*.84,w0*.78,w0*.68)],!1);const nt=(R0,y0,rt,tt,q0)=>[y(R0,y0-.018,-tt),y(R0,y0,-tt*.94),y(R0,e0(y0,rt,.68),-e0(tt,q0,.55)),y(R0,rt,-q0),y(R0,rt,q0),y(R0,e0(y0,rt,.68),e0(tt,q0,.55)),y(R0,y0,tt*.94),y(R0,y0-.018,tt)];b(s,[nt(O-.04,G0-.018,f-.038,E0*.98,O0*.92),nt(O+.18,G0+.002,f-.006,E0+.014,O0+.02),nt(o0,G0+.012,f+.008,E0+.018,O0+.025),nt(U-.16,G0+.004,f-.008,E0+.012,O0+.015),nt(U+.04,G0-.02,f-.044,E0*.97,O0*.9)],!0);for(const R0 of[-1,1]){const y0=R0*(w0*.85),rt=R0*(E0*.96),tt=R0*(w0*.96),q0=R0*(E0*.98);_0(s,c0(...y(M0,G-.01,y0)),c0(...y(U,G0,rt)),.032,.026,8);const j0=e0(O,U,.5);_0(l,c0(...y(j0,G-.01,tt)),c0(...y(j0,G0,q0)),.03,.026,8),_0(s,c0(...y(v0+.05,G-.01,tt)),c0(...y(O+.04,G0,q0)),.052,.042,8);const K0=L-.16,V=c0(...y(K0,G+.01,R0*(A*.91))),K=c0(...y(K0-.03,G+.048,R0*(A+.1)));_0(l,V,K,.016,.014,6);const X=Math.min(R0*(A+.03),R0*(A+.14)),t0=Math.max(R0*(A+.03),R0*(A+.14)),u0=Math.min(R0*(A+.045),R0*(A+.125)),Z=Math.max(R0*(A+.045),R0*(A+.125));go(s,z(K0-.08,K0+.02,X,t0,G+.018),z(K0-.06,K0+.01,u0,Z,G+.095))}go(l,z(T-.09,T-.002,-.44,.44,D+.08),z(T-.1,T+.004,-.4,.4,D+.18)),go(l,z(T-.09,T+.005,-.33,.33,R-.155),z(T-.11,T-.008,-.3,.3,R-.055));for(const R0 of[-1,1]){const y0=R0*.33,rt=R0*(A*.77),tt=R0*(A*.95),q0=Math.min(y0,rt),j0=Math.max(y0,rt),K0=R-.135,V=R-.048;go(l,z(T-.11,T+.002,q0,j0,K0-.014),z(T-.13,T-.012,q0,j0,V+.014));const K=R0>0?[y(T+.008,K0,y0),y(T-.045,K0+.01,rt)]:[y(T-.045,K0+.01,rt),y(T+.008,K0,y0)],X=R0>0?[y(T-.012,V,y0),y(T-.07,V+.015,rt)]:[y(T-.07,V+.015,rt),y(T-.012,V,y0)];d.quad(K[1],K[0],X[0],X[1]);const t0=y(T-.045,K0+.01,rt),u0=y(T-.23,K0+.042,tt),Z=y(T-.07,V+.015,rt),f0=y(T-.26,V+.048,tt);R0>0?d.quad(u0,t0,Z,f0):d.quad(t0,u0,f0,Z);const p0=R0*(A*.81),x0=R0*(A*.965),S0=W-.21,z0=W-.09,F0=Math.min(y0,p0),W0=Math.max(y0,p0);go(l,z(-T-.006,-T+.08,F0,W0,S0-.012),z(-T+.006,-T+.095,F0,W0,z0+.012));const X0=y(-T-.01,S0,y0),st=y(-T+.042,S0+.01,p0),Y=y(-T+.01,z0,y0),d0=y(-T+.064,z0+.01,p0);R0>0?p.quad(X0,st,d0,Y):p.quad(st,X0,Y,d0);const L0=y(-T+.23,S0+.025,x0),Q0=y(-T+.24,z0+.025,x0);R0>0?p.quad(st,L0,Q0,d0):p.quad(L0,st,d0,Q0)}go(l,z(-T-.002,-T+.09,-A*.6,A*.6,D+.08),z(-T+.008,-T+.1,-A*.64,A*.64,D+.17)),go(d,z(T-.025,T+.01,-.23,.23,D+.16),z(T-.03,T+.008,-.23,.23,D+.255)),go(d,z(-T-.01,-T+.025,-.23,.23,D+.2),z(-T-.008,-T+.03,-.23,.23,D+.295))}function D1(e,o,t,s,n,a,c,l,d,p,h){const m=t(e),f=t(o.base.ironBlack),r=t(o.tyre),u=-c,i=a,g=h??r0(s,n),x=l*.5,w=d*.5;for(const S of[-1,1])for(const y of[-1,1]){const z=s+a*S*(x-.16)+u*y*(w-.16),b=n+c*S*(x-.16)+i*y*(w-.16);_0(r,c0(z-a*.03,g+.1,b-c*.03),c0(z+a*.03,g+.1,b+c*.03),.1,.1,8)}const v=(S,y,z)=>[s+a*S+u*z,g+y,n+c*S+i*z];go(m,[v(-x+.07,.18,-w+.07),v(x-.07,.18,-w+.07),v(x-.07,.18,w-.07),v(-x+.07,.18,w-.07)],[v(-x+.02,p-.16,-w+.02),v(x-.02,p-.16,-w+.02),v(x-.02,p-.16,w-.02),v(-x+.02,p-.16,w-.02)]),ke(m,s,n,a,c,-x-.02,x+.02,-w-.02,w+.02,g+p-.16,g+p-.08),go(m,[v(-x,p-.08,-w),v(x,p-.08,-w),v(x,p-.08,w),v(-x,p-.08,w)],[v(-x+.1,p,-w+.08),v(x-.1,p,-w+.08),v(x-.1,p,w-.08),v(-x+.1,p,w-.08)]);for(const S of[-1,1])_0(f,c0(s+a*S*(x-.02),g+p*.56,n+c*S*(x-.02)),c0(s+a*S*(x+.07),g+p*.56,n+c*S*(x+.07)),.032,.028,6);ke(f,s,n,a,c,-x*.6,x*.6,w+.01,w+.05,g+p-.14,g+p-.1)}function C5(e,o,t,s,n,a){const c=o(e.greenIgloo),l=o(e.base.ironBlack),d=o(e.base.steel),p=r0(t,s);_0(l,c0(t,p-.08,s),c0(t,p+.1,s),.74,.72,12);const h=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let u=0;u+1<h.length;u++)_0(c,c0(t,p+h[u][0],s),c0(t,p+h[u+1][0],s),h[u][1],h[u+1][1],12);_0(d,c0(t,p+1.63,s),c0(t,p+1.78,s),.06,.04,8);const m=Math.hypot(n,a)||1,f=n/m,r=a/m;_0(l,c0(t+f*.56,p+1.16,s+r*.56),c0(t+f*.69,p+1.2,s+r*.69),.14,.13,10)}function L5(e,o,t,s,n,a){const c=o(e.base.timberBench),l=o(e.base.ironBlack),d=r0(t,s),p=Math.hypot(n,a)||1,h=n/p,f=a/p,r=-h,u=1.55;for(let i=0;i<4;i++){const g=-.15+i*.105;ke(c,t,s,f,r,-u*.5,u*.5,g-.044,g+.044,d+.425,d+.458)}for(let i=0;i<3;i++){const g=-.22-i*.025,x=d+.54+i*.115;ke(c,t,s,f,r,-u*.5,u*.5,g-.016,g+.016,x,x+.088)}for(const i of[-u*.5+.14,u*.5-.14])ke(l,t,s,f,r,i-.024,i+.024,.15,.2,d-.08,d+.44),ke(l,t,s,f,r,i-.024,i+.024,-.25,-.2,d-.08,d+.86),ke(l,t,s,f,r,i-.02,i+.02,-.22,.19,d+.39,d+.43),ke(l,t,s,f,r,i-.022,i+.022,-.22,.18,d+.61,d+.645),ke(l,t,s,f,r,i-.018,i+.018,.14,.18,d+.43,d+.62)}function B5(e,o,t,s,n,a){const c=o(e.base.steel),l=o(e.base.ceramicWhite),d=o(e.base.ironBlack),p=o(e.carGlass),h=r0(t,s),m=Math.hypot(n,a)||1,f=n/m,r=a/m,u=r,i=-f,g=3.25;_0(c,c0(t,h-.15,s),c0(t,h+g,s),.042,.036,10);const x=h+.84,w=h+2.28;ke(c,t,s,u,i,-.37,.37,.04,.072,x-.02,w+.02),ke(l,t,s,u,i,-.34,.34,.072,.08,x,w),ke(l,t,s,u,i,-.34,.34,.032,.04,x,w),ke(d,t,s,u,i,-.055,.055,.02,.14,h+2.7,h+2.79);const v=h+g;_0(d,c0(t,v-.02,s),c0(t+f*.42,v+.13,s+r*.42),.034,.028,6);const S=t+f*.44,y=s+r*.44,z=v+.14,b=(M,P,I)=>[S+u*M+f*I,z+P+I*.3,y+i*M+r*I];go(d,[b(-.14,-.025,-.34),b(.14,-.025,-.34),b(.14,-.025,.34),b(-.14,-.025,.34)],[b(-.14,.025,-.34),b(.14,.025,-.34),b(.14,.025,.34),b(-.14,.025,.34)]),go(p,[b(-.12,.025,-.31),b(.12,.025,-.31),b(.12,.025,.31),b(-.12,.025,.31)],[b(-.12,.034,-.31),b(.12,.034,-.31),b(.12,.034,.31),b(-.12,.034,.31)]),go(l,[b(-.1,-.034,.02),b(.1,-.034,.02),b(.1,-.034,.3),b(-.1,-.034,.3)],[b(-.1,-.024,.02),b(.1,-.024,.02),b(.1,-.024,.3),b(-.1,-.024,.3)])}function j5(e,o,t,s,n,a){const c=o(e.base.steel),l=o(e.disabledBlue),d=o(e.sign("wheelchair")),p=r0(t,s),h=Math.hypot(n,a)||1,m=n/h,f=a/h,r=f,u=-m,i=2.15;_0(c,c0(t,p-.14,s),c0(t,p+i,s),.032,.03,12);const g=.25,x=p+i-.5,w=p+i;ke(c,t,s,r,u,-g,g,.024,.042,x,w),ke(l,t,s,r,u,-.242,g-.008,.042,.05,x+.008,w-.008);const v=(y,z,b)=>[t+r*y+m*b,z,s+u*y+f*b],S=g-.008;d.quadUV(v(-S,x+.008,.052),v(S,x+.008,.052),v(S,w-.008,.052),v(-S,w-.008,.052),[0,0],[1,0],[1,1],[0,1])}function F5(e,o){var p;const t=vt(39601),s=o(e.base.bark),n=o(e.base.palmBark),a=o(e.base.timberGreen),c=o(e.base.foliageCore),l=o(e.leaf),d=la(t,.55,(h,m,f,r,u)=>_0(s,h,m,f,r,u),(h,m,f,r,u,i,g)=>ua(l,h,m,f,r,u,i,g));{const[h,m]=$1,f=.16;tr(c,l,t,h,m,4.45,.85,.78,36,f,.14,.4);const r=us.island.tallPalm;ls(n,a,l,t,r.x,r.z,r.height,18);const u=us.island.euphorbia;E5(s,a,t,u.x,u.z,u.height,f);for(const i of us.island.plants){const[g,x]=i.at;hn(n,a,l,t,g,x,i.scale,f)}for(const[i,g,x]of[[h+1.55,m-1.25,.95],[h-1.35,m+1.85,.85],[h+2,m+.15,.8]])Ra(s,l,t,i,g,x,f)}{const h=us.centreRowPalms.items,m=[9.6,10.6,9.1,11,8.6,10.1];for(let z=0;z<h1.length;z++){const[b,M]=h1[z],P=(p=h[z])==null?void 0:p.at,I=Number.isFinite(b)?b:P?P[0]:-80,E=Number.isFinite(M)?M:P?P[1]:-30;ls(n,a,l,t,I,E,m[z%m.length],16)}un(c,l,t,[ce(123,-1.35),ce(126.2,-1.35),ce(129.3,-1.35)],.76,1.24,!1,.56,.16,.44,0),un(c,l,t,[ce(129,-1.35),ce(129,-3.1),ce(129,-4.85)],.72,.94,!1,.56,.1,.34,0);const f=on.junctionLawn,[r,u]=ce(f.pollardedTree.s,f.pollardedTree.o);R5(s,t,r,u);{const[z,b]=ce(129.6,-6.4),M=r0(z,b),P=(T,D,G)=>c0(z+T,M+D,b+G);oo(s,[P(0,-.18,0),P(.05,.55,.04),P(.09,1.25,-.02),P(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const I=P(.02,1.85,-.06),E=[.2,1.85,3.45,5.05];for(const T of E){const D=k(t,.95,1.35),G=I.clone().add(c0(Math.cos(T)*D*.55,k(t,.45,.72),Math.sin(T)*D*.55)),C=I.clone().add(c0(Math.cos(T)*D,k(t,.95,1.32),Math.sin(T)*D));oo(s,[I,G,C],[.095,.062,.028],8,2),dn(c,C.x,C.y+.12,C.z,.55,.36,.55,8,5);for(let R=0;R<18;R++){const W=R*2.39996+t()*.4,L=k(t,-.25,.85),_=Math.cos(L),N=c0(Math.cos(W)*_,Math.sin(L),Math.sin(W)*_),H=C.clone().addScaledVector(N,k(t,.12,.58)),F=k(t,.24,.36);Ee(l,H,N,F,F*.58,k(t,-1,1),.03,k(t,.38,.78))}}dn(c,z,M+3.2,b,.92,.42,.92,10,6);for(let T=0;T<26;T++){const D=T*2.39996+t()*.35,G=k(t,.15,1.45),C=c0(z+Math.cos(D)*G,M+k(t,2.85,3.68),b+Math.sin(D)*G),R=c0(Math.cos(D)*.75,k(t,.1,.85),Math.sin(D)*.75),W=k(t,.24,.38);Ee(l,C,R,W,W*.56,k(t,-1.1,1.1),.03,k(t,.4,.8))}const[q,A]=ce(129.1,-7.2);pn(a,l,t,q,A,.52)}const[i,g]=ce(f.featheryTree.s,f.featheryTree.o);fs(s,l,t,i,g,4.6,2.1,.34,.74,.18,5);const[x,w]=ce(f.birdOfParadise.s,f.birdOfParadise.o);pn(a,l,t,x,w,.8);const[v,S]=on.junctionLantern.at,y=Math.max(.14,qa(v,S)+.055-r0(v,S));er(e,o,v,S,on.junctionLantern.height,y);for(const z of us.westStripTrees.items){const[b,M]=z.at,P=qa(b,M);z.kind==="palm"?ls(n,a,l,t,b,M,9.4*z.scale,16,P):fs(s,l,t,b,M,5.8*z.scale,2.5*z.scale,.26,.64,.19,4,P)}for(const[z,b]of[[10,24],[32,46],[54,68],[82,95]])E1(c,s,l,t,[ms(z,3.65),ms(b,3.65)],.55,.65,!1,0,.16,.38,qa)}{const h=o(e.plaster),m=o(e.base.timberDark),f=o(e.base.ironBlack),r=-42.75,u=-41.25,i=7.75,[g,x]=qe(0,0),[w,v]=qe(0,-1),S=Math.hypot(w-g,v-x)||1,y=(w-g)/S,z=(v-x)/S,b=(D,G)=>{const C=Math.abs(G-D),R=[],W=Math.max(2,Math.round(C/4));for(let F=0;F<=W;F++)R.push(qe(e0(D,G,F/W),i));un(c,l,t,R,1.04,3.65,!1,0,.1,.42,0);const L=D+.4,_=G-.4;if(_<=L)return;const H=Math.max(2,Math.round((_-L)/1.18)+1);for(let F=0;F<H;F++){const U=H>1?F/(H-1):.5,O=e0(L,_,U),o0=F===0||F===H-1,v0=o0?.04:k(t,0,.16),[M0,w0]=qe(O,i+v0),E0=5.1+.55*Math.sin(O*.14+.5)+.32*Math.cos(O*.33)+k(t,-.28,.34),O0=Math.max(4.35,Math.min(6.1,E0)),G0=o0?.6:k(t,.6,.7);W5(c,l,t,M0,w0,O0,G0,y,z)}};b(-98,r-.38),b(u+.38,-11.2);{const D=qe(r,i),G=qe(u,i),C=G[0]-D[0],R=G[1]-D[1],W=Math.hypot(C,R)||1,L=C/W,_=R/W,N=qe((r+u)*.5,i),H=r0(N[0],N[1]);for(const U of[r-.18,u+.18]){const[O,o0]=qe(U,i-.1),v0=r0(O,o0);ke(h,O,o0,L,_,-.18,.18,-.2,.2,v0-.16,v0+2.28),ke(h,O,o0,L,_,-.22,.22,-.24,.24,v0+2.28,v0+2.36)}const F=9;for(let U=0;U<F;U++){const O=e0(-W*.48,W*.48,U/F),o0=e0(-W*.48,W*.48,(U+.86)/F);ke(m,N[0],N[1],L,_,O,o0,-.028,.028,H+.05,H+2.02)}ke(m,N[0],N[1],L,_,-W*.49,W*.49,-.045,.045,H+.35,H+.47),ke(m,N[0],N[1],L,_,-W*.49,W*.49,-.045,.045,H+1.56,H+1.68),ke(f,N[0],N[1],L,_,W*.34,W*.46,-.06,.06,H+1.02,H+1.12)}const M=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[D,G,C,R]of M)q5(s,l,t,D,G,C,R,.34);for(const D of us.eastRoadTrees.items.slice(0,4)){const[G,C]=D.at;fs(s,l,t,G,C,9.2*D.scale,3.1*D.scale,.22,.52,.24,5)}const[P,I]=[-100.4,-70.6];ls(n,a,l,t,P,I,11.2,18,r0(P,I)+.195);const[E,q]=qe(2.6,-5.6),[A,T]=qe(8.2,-4.4);ls(n,a,l,t,E,q,11.8,18),ls(n,a,l,t,A,T,10.6,16)}{const h=mo.parterre.corners,[m,f,r,u]=h,i=(m[0]+f[0]+r[0]+u[0])/4,g=(m[1]+f[1]+r[1]+u[1])/4,x=f[0]-m[0],w=f[1]-m[1],v=Math.hypot(x,w)||1,S=x/v,y=w/v,z=u[0]-m[0],b=u[1]-m[1],M=Math.hypot(z,b)||1,P=z/M,I=b/M,E=v*.5,q=M*.5,A=(V,K)=>[i+S*V+P*K,g+y*V+I*K],T=mo.parterre.hedge.inset,D=E-T,G=q-T;E1(c,s,l,t,[A(-D,-G),A(D,-G),A(D,G),A(-D,G)],.55,.65,!0,.04,.14,.36);const[C,R]=mo.parterre.fountain.centre;tr(c,l,t,C,R,mo.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const V of[-1,1])for(const K of[-1,1]){const X=[A(V*(D-1.15),K*(G-1.25)),A(V*.9,K*(G-1.25)),A(V*.9,K*3.8),A(V*(D-1.15),K*1.6)];E1(c,s,l,t,X,.32,.44,!0,.04,.14,.38);const[t0,u0]=A(V*(D-2),K*(G-2.3));d.shrub(c0(t0,r0(t0,u0)-.1,u0),V*2+K,.52,.55,1.68)}const[W,L]=mo.parterre.nwCorner.topiaryAt,_=r0(W,L);_0(s,c0(W,_-.14,L),c0(W,_+.55,L),.13,.1,8),_0(c,c0(W,_+.42,L),c0(W,_+1.38,L),.56,.54,12);for(let V=0;V<18;V++){const K=V/18*Math.PI*2,X=_+.48+V%3*.32;ta(s,l,t,c0(W,X,L),c0(Math.cos(K),.25,Math.sin(K)).normalize(),.52,.22,.12,4,.12,.34)}const[N,H]=mo.parterre.nwCorner.yuccaAt;Ra(s,l,t,N,H,.72);const F=.18;un(c,l,t,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,F,.12,.38,2),un(c,l,t,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,F,.12,.38,2);for(const V of us.southEnd.plants){const[K,X]=V.at;V.kind==="norfolk_pine"?G5(s,c,l,t,K,X,13.5):V.kind==="fan_palm"?hn(n,a,l,t,K,X,V.scale,F):V.kind==="bird_of_paradise"?pn(a,l,t,K,X,V.scale*1.12,F):ls(n,a,l,t,K,X,9.2*V.scale,16,r0(K,X)+F)}pn(a,l,t,-47.4,32.2,1.18,F),pn(a,l,t,-48.6,33.3,1.05,F),hn(n,a,l,t,-49.7,33.6,.88,F),hn(n,a,l,t,-55.4,34.6,.86,F),Ra(s,l,t,-47,32.5,.78,F);const o0=mo.courtyard;fs(s,l,t,o0.shadeTree.at[0],o0.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),ls(n,a,l,t,o0.officePalm.at[0],o0.officePalm.at[1],10.6,16);for(const V of o0.southPalms)hn(n,a,l,t,V.at[0],V.at[1],V.scale);const[v0,M0]=Fe.binYard.front,w0=M0[0]-v0[0],E0=M0[1]-v0[1],O0=Math.hypot(w0,E0)||1,G0=w0/O0,Y0=E0/O0,b0=-.8547,J0=.5191,nt=(V,K)=>[v0[0]+G0*V+b0*K,v0[1]+Y0*V+J0*K],R0=r0((v0[0]+M0[0])*.5,(v0[1]+M0[1])*.5),y0=R0+2.72;for(const[V,K]of[[3.75,.34],[10.4,-.32]]){const[X,t0]=nt(V,K),[u0,Z]=nt(V+.15,K*.6),[f0,p0]=nt(V+.3,.02),x0=c0(X,r0(X,t0)-.16,t0),S0=c0(u0,R0+1.35,Z),z0=c0(f0,y0+.12,p0);oo(s,[x0,S0,z0],[.09,.068,.05],10,2)}{const[K,X]=nt(.25,.04);let t0=c0(K,y0+.12,X);for(let u0=1;u0<=12;u0++){const Z=e0(.25,13.85,u0/12),[f0,p0]=nt(Z,.05+.08*Math.sin(Z*1.1)),x0=c0(f0,y0+.12+.07*Math.cos(Z*1.4),p0);_0(s,t0,x0,.042,.034,6),t0=x0}}const rt=36;for(let V=0;V<rt;V++){const K=V/(rt-1),X=e0(.28,13.82,K),[t0,u0]=nt(X,.1+.07*Math.sin(X*1.35)),Z=Math.exp(-Math.pow((X-4.8)/2.6,2))*.14,f0=.8+.15*Math.sin(X*.85+.3)+.1*Math.cos(X*1.95-.6)+Z+k(t,-.05,.05),p0=Math.max(.62,Math.min(1.12,f0)),x0=k(t,.44,.62);dn(c,t0+b0*.06,y0+p0*.36,u0+J0*.06,.34,p0*.42,.34,8,5);for(let z0=0;z0<32;z0++){const F0=z0*2.39996+t()*.45,W0=k(t,-.12,.96),X0=Math.cos(W0),st=c0(Math.cos(F0)*X0,Math.sin(W0),Math.sin(F0)*X0),Y=k(t,-.34,.34),d0=k(t,-.32,x0*.82),L0=k(t,.02,p0*.92),Q0=c0(t0+G0*Y+b0*d0,y0+L0,u0+Y0*Y+J0*d0),pt=z0%6===0,yt=pt?k(t,.12,.17):k(t,.14,.2);Ee(l,Q0,st,yt,yt*k(t,.62,.78),k(t,-1.3,1.3),yt*.13,pt?k(t,1.06,1.44):k(t,.22,.62))}const S0=.44+.08*Math.sin(X*1.4+.9)+k(t,-.05,.06);for(let z0=0;z0<16;z0++){const F0=(z0+k(t,.05,.95))/16,W0=-F0*S0,X0=e0(.4,.16,F0)+k(t,-.05,.07),st=k(t,-.26,.26),Y=c0(t0+G0*st+b0*X0,y0+.14+W0,u0+Y0*st+J0*X0),d0=c0(b0*k(t,.32,.78)+G0*k(t,-.45,.45),k(t,-.96,-.22),J0*k(t,.32,.78)+Y0*k(t,-.45,.45)),L0=z0%6===1,Q0=L0?k(t,.11,.16):k(t,.13,.19);Ee(l,Y,d0,Q0,Q0*k(t,.6,.76),k(t,-1.1,1.1),Q0*.13,L0?k(t,1.06,1.44):k(t,.22,.6))}for(let z0=0;z0<7;z0++){const F0=(z0+.5)/7,W0=c0(t0-b0*k(t,.18,.36)+G0*k(t,-.22,.22),y0+.14-F0*.36,u0-J0*k(t,.18,.36)+Y0*k(t,-.22,.22)),X0=c0(-b0*.55+G0*k(t,-.35,.35),k(t,-.75,.15),-J0*.55+Y0*k(t,-.35,.35)),st=z0===0,Y=k(t,.13,.19);Ee(l,W0,X0,Y,Y*.68,k(t,-1,1),Y*.12,st?k(t,1.08,1.42):k(t,.24,.56))}}const tt=Fe.binStoreDetails.front.shrub;E1(c,s,l,t,[nt(tt.from,.48),nt(tt.to,.48)],tt.depth,tt.height,!1,0,.12,.34);const q0=Fe.binStoreDetails.front.planter,[j0,K0]=nt(q0.t,.375);d.shrub(c0(j0,R0+.42,K0),9.1,q0.plantHeight,.42,1.24)}{const[h,m]=uo.barriers;sr(e,o,h.pivot,h.restPost,0),h.bollard&&or(e,o,h.bollard[0],h.bollard[1],.87),sr(e,o,m.pivot,m.restPost,68);const[f,r]=ko.lantern.at;er(e,o,f,r,3.55,.05);{const q0=ds.frame.origin,j0=ds.frame.toward,K0=Qt(q0,[j0[0]-q0[0],j0[1]-q0[1]]),V=(K,X)=>n0(K0,K,1.25);un(c,l,t,[V(.85),V(3.55),V(6.2)],.54,.72,!1,.58,.14,.38,0)}{const q0=ko.juanGrisMouth.planter,[j0,K0]=q0.at,V=r0(j0,K0);d.climber(c0(j0,V+q0.height-.12,K0),c0(j0-.15,V+1.05,K0-.1),c0(j0-.42,V+1.78,K0-.2),1.26);for(let K=0;K<26;K++){const X=K/26,t0=c0(j0-X*.48+k(t,-.18,.18),V+q0.height+.16+X*1.18,K0-X*.22+k(t,-.12,.18)),u0=c0(k(t,-.6,.6),k(t,-.35,.75),k(t,.2,.9)),Z=K%4===0,f0=Z?k(t,.11,.16):k(t,.12,.18);Ee(l,t0,u0,f0,f0*.68,k(t,-1.1,1.1),.02,Z?k(t,1.06,1.44):k(t,.24,.58))}}{fs(s,l,t,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const q0=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[j0,K0]=ko.juanGrisMouth.plaque.face;for(let K=0;K+1<q0.length;K++){const X=q0[K],t0=q0[K+1],u0=4;for(let Z=0;Z<u0;Z++){const f0=(Z+.5)/u0,p0=e0(X[0],t0[0],f0)-j0*.14,x0=e0(X[1],t0[1],f0)-K0*.14,S0=r0(p0,x0)+1.96;dn(c,p0,S0+.18,x0,.28,.22,.28,7,4);for(let z0=0;z0<19;z0++){const F0=z0%4===0,W0=c0(p0+k(t,-.35,.35)+j0*k(t,-.22,.28),S0+k(t,-.22,.52),x0+k(t,-.35,.35)+K0*k(t,-.22,.28)),X0=c0(j0*k(t,-.2,.85)+k(t,-.4,.4),k(t,-.45,.85),K0*k(t,-.2,.85)+k(t,-.4,.4)),st=F0?k(t,.12,.17):k(t,.13,.2);Ee(l,W0,X0,st,st*.7,k(t,-1.2,1.2),st*.12,F0?k(t,1.06,1.44):k(t,.22,.6))}}}const V=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[K,X,t0]of V)ls(n,a,l,t,K,X,t0,16);fs(s,l,t,-118.2,-66,4.9,2.2,.22,.56,.18,5),fs(s,l,t,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const u=.195,i=.22;for(const q0 of ko.planting){const[j0,K0]=q0.at;q0.kind==="bird_of_paradise"?pn(a,l,t,j0,K0,q0.scale,u):q0.kind==="cycad"?hn(n,a,l,t,j0,K0,q0.scale*.65,u):q0.kind==="feathery_tree"?fs(s,l,t,j0,K0,5.4*q0.scale,2.3*q0.scale,.32,.68,.17,4,r0(j0,K0)+u):q0.kind==="bougainvillea"&&d.shrub(c0(j0,r0(j0,K0)+i-.04,K0),j0,1.2*q0.scale,.85*q0.scale,1.28)}{const q0=pr.surfaces.find(K=>K.id==="picasso-entry-planter"),j0=(q0==null?void 0:q0.outline)??[],K0=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],V=o(e.base.bark);for(const[K,X,t0]of K0){const u0=r0(K,X)+i;dn(V,K,u0+.02,X,t0*.92,.075,t0*.92,8,4),dn(c,K,u0+t0*.32,X,t0*.72,t0*.42,t0*.72,8,5);for(let Z=0;Z<22;Z++){const f0=Z*2.39996+t()*.5,p0=t0*k(t,.1,.95),x0=u0+k(t,.05,t0*.88),S0=c0(K+Math.cos(f0)*p0,x0,X+Math.sin(f0)*p0),z0=c0(Math.cos(f0)*k(t,.35,.95),k(t,.25,.95),Math.sin(f0)*k(t,.35,.95)),F0=Z%5===0,W0=F0?k(t,.09,.14):k(t,.11,.18);Ee(l,S0,z0,W0,W0*.72,k(t,-1.1,1.1),.02,F0?k(t,1.08,1.44):k(t,.16,.56))}}for(const[K,X]of j0){const t0=e0(K,-112,.28),u0=e0(X,-64.3,.28);if(Math.hypot(t0- -111.8,u0- -64.1)<.42)continue;const Z=r0(t0,u0)+i;for(let f0=0;f0<8;f0++){const p0=f0*2.39996+t()*.4,x0=c0(t0+Math.cos(p0)*.14,Z+k(t,.04,.18),u0+Math.sin(p0)*.14),S0=c0(Math.cos(p0)*.7,k(t,.3,.9),Math.sin(p0)*.7),z0=k(t,.1,.16);Ee(l,x0,S0,z0,z0*.7,k(t,-1,1),.018,f0===0?k(t,1.1,1.42):k(t,.18,.54))}}}for(const q0 of Pr)_5(e,o,q0);const[g,x]=uo.southRow.points,w=Qt(g,[x[0]-g[0],x[1]-g[1]]),[v,S]=n0(w,6.35,2.05);j5(e,o,v,S,-w.cx,-w.cz);const[y,z]=n0(w,-1.55,1.85);or(e,o,y,z,.87);const[b,M]=mo.parterre.nwCorner.benchAt;L5(e,o,b,M,-.85,.52);const[P,I]=mo.parterre.nwCorner.signAt;B5(e,o,P,I,-.52,-.85);const[E,q]=Fe.binYard.front,A=q[0]-E[0],T=q[1]-E[1],D=Math.hypot(A,T)||1,G=A/D,C=T/D,R=Fe.frame.east,W=r0((E[0]+q[0])*.5,(E[1]+q[1])*.5)+.02,L=Fe.binStoreDetails.containers,[_,N,H]=L.size;for(let q0=0;q0<L.count;q0++){const j0=e0(L.from,L.to,q0/Math.max(1,L.count-1)),K0=E[0]+G*j0+R[0]*L.inward,V=E[1]+C*j0+R[1]*L.inward;D1(e.yellowBin,e,o,K0,V,G,C,_,N,H,W)}{const q0=o(e.base.ironBlack),j0=o(e.base.ceramicWhite),K0=Fe.binStoreDetails.inside.lantern,V=-11.5+K0.fromNorthWall,[K,X]=qe(V,-.14),[t0,u0]=qe(V,-.14-K0.out),Z=Math.min(W+K0.y,W+2.35);ke(q0,K,X,G,C,-.05,.05,-.02,.02,Z-.34,Z+.08),_0(q0,c0(K,Z,X),c0(t0,Z,u0),.018,.016,6),_0(q0,c0(K,Z-.3,X),c0(e0(K,t0,.72),Z,e0(X,u0,.72)),.013,.012,5),_0(q0,c0(t0,Z,u0),c0(t0,Z+.08,u0),.04,.1,6),_0(j0,c0(t0,Z+.08,u0),c0(t0,Z+.32,u0),.1,.15,6),_0(q0,c0(t0,Z+.32,u0),c0(t0,Z+.48,u0),.19,.02,6)}const F=[-34.24,9.81],U=[-5.33,43.75],O=Math.hypot(U[0]-F[0],U[1]-F[1])||1,o0=(U[0]-F[0])/O,v0=(U[1]-F[1])/O,M0=-v0,w0=o0,E0=(q0,j0)=>[F[0]+o0*q0+M0*j0,F[1]+v0*q0+w0*j0];for(const q0 of[17.4,19.3]){const[j0,K0]=E0(q0,1.05);C5(e,o,j0,K0,M0,w0)}const[O0,G0]=E0(21.4,1);D1(e.disabledBlue,e,o,O0,G0,o0,v0,1.32,1.04,1.44);const[Y0,b0]=E0(23.1,1);D1(e.yellowBin,e,o,Y0,b0,o0,v0,1.32,1.04,1.44);const[J0,nt,R0]=e1.containers.size,y0=Math.atan2(49.6-48.9,-6.6- -8),rt=Math.cos(y0),tt=Math.sin(y0);for(const[q0,j0]of e1.containers.centres)D1(e.greyBin,e,o,q0,j0,rt,tt,J0,nt,R0);{const[q0,j0]=Ua,K0=r0(q0,j0),V=o(e.blueBollard),K=o(e.base.ironBlack);ea(K,q0,K0,j0,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const X=.78,t0=.136;ea(V,q0,K0,j0,[[t0,.015],[t0,X*.36],[t0,X*.52],[t0,X*.64],[t0,X*.8],[t0,X-.048],[t0*.94,X-.024],[t0*.72,X-.008],[t0*.36,X],[0,X+.004]],20,1,X);const u0=xs.eastTerrace.ring,Z=u0[3],f0=u0[4],p0=f0[0]-Z[0],x0=f0[1]-Z[1],S0=Math.hypot(p0,x0)||1,z0=p0/S0,F0=x0/S0,W0=-F0,X0=z0,st=(r0(Z[0],Z[1])+r0(f0[0],f0[1]))*.5,Y=st+3.6,d0=[.81,.84,.87,.9,.93,.955,.98];for(let dt=0;dt<d0.length;dt++){const Rt=d0[dt],kt=Z[0]+p0*Rt+W0*1.45,qt=Z[1]+x0*Rt+X0*1.45,At=c0(kt,Y+k(t,.05,.28),qt),Nt=k(t,.85,1.55),ue=k(t,.25,.82),we=k(t,-.4,.4),he=c0(kt+W0*Nt*.52+z0*we*.5,At.y-ue*.32,qt+X0*Nt*.52+F0*we*.5),Wt=c0(kt+W0*Nt+z0*we,Math.max(st+2.65,At.y-ue),qt+X0*Nt+F0*we);oo(s,[At,he,Wt],[.016,.01,.005],6,2);for(let Ot=0;Ot<18;Ot++){const re=.16+.84*(Ot/17),Se=re<.5?At.clone().lerp(he,re*2):he.clone().lerp(Wt,(re-.5)*2),ze=Ot%2===0?1:-1,Ue=c0(W0*k(t,.45,.9)+z0*ze*k(t,.25,.72),k(t,-.75,.15),X0*k(t,.45,.9)+F0*ze*k(t,.25,.72)),xe=k(t,.12,.19);Ee(l,Se,Ue,xe,xe*k(t,.24,.34),k(t,-.9,.9),.014,k(t,.34,.68))}}{const dt=Z[0]+p0*.68-W0*2.8,Rt=Z[1]+x0*.68-X0*2.8;fs(s,l,t,dt,Rt,7.6,2.5,.1,.34,.24,5)}const L0=Ba.points,Q0=L0[1],pt=L0[2],yt=pt[0]-Q0[0],$0=pt[1]-Q0[1],at=Math.hypot(yt,$0)||1,ut=yt/at,ht=$0/at,lt=ht,bt=-ut,Mt=1.95;for(let dt=0;dt<12;dt++){const Rt=e0(.42,.94,dt/11),kt=Q0[0]+yt*Rt-lt*.48,qt=Q0[1]+$0*Rt-bt*.48,Nt=r0(kt,qt)+Mt,ue=k(t,.32,.86),we=c0(kt+lt*.26,Nt+ue*.55,qt+bt*.26);_0(s,c0(kt,Nt-.5,qt),we,.022,.01,5);for(let he=0;he<14;he++){const Wt=he*2.39996+t()*.5,Ot=c0(kt+ut*k(t,-.35,.35)+lt*k(t,-.05,.42),Nt+k(t,-.04,ue),qt+ht*k(t,-.35,.35)+bt*k(t,-.05,.42)),re=c0(lt*k(t,.2,.85)+ut*Math.cos(Wt)*.55,k(t,.15,.95),bt*k(t,.2,.85)+ht*Math.cos(Wt)*.55),Se=he===0&&dt%2===0,ze=k(t,.11,.18);Ee(l,Ot,re,ze,ze*k(t,.42,.64),k(t,-1,1),.018,Se?k(t,1.08,1.42):k(t,.18,.58))}}}}}function N5(e,o){const t=new Mo;t.name="X3";const s=T5(e),n=new Map;function a(c){let l=n.get(c);return l||(l=new Ut,n.set(c,l)),l}P5(s,a,o),S5(s,a),F5(s,a);for(const[c,l]of n){if(l.vertexCount===0)continue;const d=new Xt(l.build(),c);d.receiveShadow=!0,d.castShadow=c!==o&&c!==s.asphalt&&c!==s.asphaltStripe&&c!==s.disabledBlue&&c!==s.laneConcrete&&c!==s.gravel&&c!==s.sea&&c!==s.castIronGrate&&c.name!=="x3-plaster-clean",d.name="X3-"+(c.name||"mesh"),t.add(d)}return t}function V5(e,o){const t=vt(2446),s=o(e.bark),n=o(It({key:"e1-garden",params:{side:Co},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),a=la(t,.65,(f,r,u,i,g)=>_0(s,f,r,u,i,g),(f,r,u,i,g,x,w)=>{const v=new l0(-Math.sin(r),0,Math.cos(r)).multiplyScalar(i*.5),S=f.clone().add(new l0(Math.cos(r)*u,g-x,Math.sin(r)*u)),y=f.clone().lerp(S,.48);y.y+=x*.26,n.seed=w,n.quad(de(f),de(y.clone().add(v)),de(S),de(y.sub(v)))}),{pollardedTree:c,floweringShrub:l,lantern:d}=on.furtherNorthLawn,p=Lt(c.s,c.o,oe+1.78);_0(s,Lt(c.s,c.o,oe),p,.21,.16,9);for(let f=0;f<7;f++){const r=Lt(c.s+.48*Math.cos(f*2.4),c.o+.46*Math.sin(f*2.4),oe+2.25+t()*.44);_0(s,p,r,.11,.064,8),a.shrub(r,f,.42,.21)}a.shrub(Lt(l.s,l.o,oe),l.s,l.height,l.radius,1.2);for(const f of[-1,1])a.climber(Lt(104.2+f*.83,-4.35,oe),Lt(104.2+f*.76,-4.38,1.43),Lt(104.2+f*1.63,-4.39,1.83),1.25);const h=o(e.ironGreen);_0(h,Lt(d.s,d.o,oe),Lt(d.s,d.o,d.height+oe),.048,.033,10),_0(h,Lt(d.s,d.o,d.height+oe),Lt(d.s,d.o,d.height+oe+.08),.09,.2,8),_0(o(e.ceramicWhite),Lt(d.s,d.o,d.height+oe+.08),Lt(d.s,d.o,d.height+oe+.35),.15,.21,8),_0(h,Lt(d.s,d.o,d.height+oe+.35),Lt(d.s,d.o,d.height+oe+.55),.26,.017,8);const m=o(e.timberGreen);for(const f of on.candelabraCacti.items){const r=Lt(f.s,f.o,.88);_0(s,Lt(f.s,f.o,-.36),r,f.trunkRadius,f.trunkRadius*.68,9);for(let u=0;u<22;u++){const i=u*2.4,g=(.12+.32*t())*f.spread,x=f.s+Math.cos(i)*g,w=f.o+Math.sin(i)*g*.68,v=Lt(x,w,1.5+t()*.61),S=Lt(x,w,f.height-.9*t());_0(m,r,v,.105,.086,6),_0(m,v,S,.091,.045,6);const y=Lt(x+.19*Math.cos(i),w+.19*Math.sin(i),v.y+.35);_0(m,v,y,.071,.056,6),_0(m,y,Lt(x+.19*Math.cos(i),w+.19*Math.sin(i),S.y-.26),.055,.027,6)}}return a}function U5(e,o){const t=new Mo;t.name="E1";const s=new Map;function n(u){return s.has(u)||s.set(u,new Ut),s.get(u)}function a(u,i,g){const[x,w]=ce(u,i);return[x,g,w]}function c(u,i,g,x,w,v,S,y=S){ao(n(u),[a(i,x,S),a(i,w,S),a(g,w,y),a(g,x,y)],0,v)}const l=n(o),d=[[kn,0],[kn+.5,-.012],[90.8,-.012],[93.1,oe-.014],[Rn,oe-.014]];for(let u=1;u<d.length;u++){const[i,g]=d[u-1],[x,w]=d[u];l.quad(a(i,-6,0),a(i,-5,g),a(x,-5,w),a(x,-6,0)),l.quad(a(i,-5,g),a(i,2,g),a(x,2,w),a(x,-5,w)),l.quad(a(i,2,g),a(i,3,0),a(x,3,0),a(x,2,w))}c(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const p=Jr();c(p,kn,$n,-.95,.95,-.4,0),c(p,$n,n1,Yn,.95,-.4,0,oe);for(const[u,i]of[$n,Os[1],Os[0]].entries()){const g=[Os[1],Os[0],n1][u],x=wn((i+g)/2,-.4);c(e.stucco,i,g,-.95,Yn,-.4,x-.032);const w=u===2?g:g-.085;c(p,i,w,-.95,Yn,x-.032,x),w<g&&c(e.junctionStone,w,g,-.95,Yn,x-.032,x)}c(p,n1,96.6,-.95,.95,-.4,oe),c(p,94.6,96.6,-2,-.95,-.4,oe),c(p,96.6,Rn,-.95,.95,-.4,oe),c(e.lawn,96.6,110.75,-4.8,-.95,-.4,oe);const h=va.gardenWall;c(e.stucco,...mn(h.s),-4.76,-4.54,-.4,oe+h.heightStart,oe+h.heightEnd),c(e.stucco,...mn(h.s),-4.23,-4.07,-.4,oe+.15,oe+.38),c(e.stucco,kn,78.2,1.25,1.45,-.4,1.85),c(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+wn(93,.6));for(const u of[83.5,90]){c(e.timberDark,u-.47,u+.47,1.2,1.26,0,1.89);for(let i=0;i<8;i++)c(e.timber,u-.45+i*.114,u-.344+i*.114,1.18,1.21,.02,1.86)}for(let u=0;u<24;u++){const i=h.door.s-.575+u*.048,g=x=>Math.sqrt(Math.max(0,x*x-(i+.024-h.door.s)**2));c(e.painted,i,i+.048,-4.55,-4.46,oe,oe+1.58+g(.58)),Math.abs(i+.024-h.door.s)<.46&&c(e.timberDark,i,i+.047,-4.47,-4.44,oe,oe+1.49+g(.46))}const m=V5(e,n);for(const u of dr.planters){const[i,g]=u.s;if(i<71||g>Rn)continue;const[x,w]=[...u.o].sort((y,z)=>y-z),v=y=>Math.max(wn(y,x),wn(y,w),wn(y,.5))+u.height,S=[i,$n,...Os.slice().reverse(),g].filter(y=>y>=i&&y<=g);for(let y=1;y<S.length;y++){const z=S[y-1],b=S[y];c(e.painted,z,b,x,w,-.4,v(z),v(b));const M=Math.min(.055,(w-x)*.2);c(e.soil,z+.025,b-.025,x+M,w-M,-.38,v(z)+.006,v(b)+.006);const P=u.height>.3||u.id==="cervantes-alberto-corner-bed";P&&u.coping!=="brick"&&c(e.foliageCore,z+.008,b-.008,x+.074,w-.074,Math.min(v(z),v(b)),v(z)+.89,v(b)+.89);const I=Math.ceil((b-z)/.5);for(let E=0;E<I;E++){const q=(E+.5)/I,A=z+(b-z)*q,T=Lt(A,(x+w)/2,v(z)*(1-q)+v(b)*q);m.shrub(T,A,u.coping==="brick"?.36:P?1.16:.44,Math.min(.315,(w-x)*.4),P?0:1.25)}}u.coping==="brick"&&c(e.terracotta,i,g,x-.015,x+.135,v(i),v(i)+.038)}const f=va.seatPillar;c(e.stucco,...mn(f.s),-1.8,-.95,-.4,oe+f.seatHeight),c(e.stucco,...mn(f.s),-1.8,-1.37,oe+f.seatHeight,oe+f.pillarHeight),c(e.stucco,118.56,119.29,-1.8,-1.37,oe+f.pillarHeight,oe+f.crestHeight),c(e.painted,119.4,119.426,-1.753,-1.412,oe+.54,oe+1.28),c(e.coping,119.426,119.431,-1.723,-1.442,oe+.57,oe+1.25),c(e.ceramicBlue,118.82,119.03,-1.37,-1.346,oe+1.15,oe+1.36);const r=va.brickSteps;for(let u=0;u<r.risers;u++){const i=-.95-u*.28,g=oe+r.totalRise*(u+1)/r.risers;c(e.painted,...mn(r.s),i-.28,i,-.4,g-.036);for(let x=0;x<6;x++){const w=r.s[0]+x*.126;c(e.terracotta,w,w+.124,i-.28,i+.015,g-.036,g)}}c(e.terracotta,...mn(r.s),-2.18,-1.79,-.4,oe+r.totalRise);for(const[u,i]of s){const g=new Xt(i.build(),u);g.receiveShadow=!0,g.castShadow=u!==o,g.name="E1-"+u.name,t.add(g)}return t.add(N5(e,o)),t}function mn(e){return[e[0],e[1]]}function H5({x0:e,x1:o,z0:t,z1:s}){const[n,a]=ce(71.7,-6),[c,l]=ce(123,-6),[d,p]=ce(123,3),[h,m]=ce(71.7,3),f=Math.min(s,eo.z1),r=new Is([[e,-s],[e,-t],[-118,-t],[c,-l],[n,-a],[h,-m],[d,-p],[-84,-34],[-84,-f],[o,-f],[o,-s]].map(([u,i])=>new _e(u,i)));return new Ii(r).rotateX(-Math.PI/2)}function O5(e){const o=new Mo;o.name="D2";const t=It({key:"dali-asphalt",surface:`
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
}`}),s=new Map;function n(w){return s.has(w)||s.set(w,new Ut),s.get(w)}function a(w,v,S=Ts(w)){const[y,z]=Js(w,v);return[y,S,z]}const c=[[-70,2],[-2,2],[...As(...ce(2,-1.03))],[...As(...ce(2,1.03))],[2,6.49],[44,6.49],[...As(...as(0,-1))],[...As(...as(0,1))],[...As(...as(0,3.6))],[51,2],[105,2]];for(let w=1;w<c.length;w++){const[v,S]=c[w-1],[y,z]=c[w];n(t).quadUV(a(v,-2.4),a(y,-2.4),a(y,z),a(v,S),[v,-2.4],[y,-2.4],[y,z],[v,S]),n(e.stucco).quad(a(v,S),a(y,z),a(y,z,0),a(v,S,0))}function l(w,v,S,y,z,b,M){const[P,I]=Js((v+S)/2,(y+z)/2);n(w).obox(P,I,Y1.ax,Y1.az,S-v,z-y,b,M)}for(let w=-70;w<105;w++){const v=Ts(w);l(e.painted,w,w+1,-2.46,-2.19,0,v+.12),l(e.stucco,w,w+1,-2.65,-2.4,v+.1,v+.42),l(e.foliageCore,w,w+1,-3.8,-2.36+.035*Math.sin(w*2),v+.4,v+1.96+.05*Math.sin(w))}const d=vt(2269),p=new hc(new Lo(1,1),e.foliageCore,352),h=new Ei;for(let w=0;w<16;w++){const v=-64+w*11+d()*3,S=6+d()*5;l(e.bark,v-.17,v+.17,-5.78,-5.44,0,S);for(let y=0;y<22;y++){const z=y*2.4,[b,M]=Js(v+Math.min(2.4,y*.23)*Math.sin(z),-5.6+Math.min(2.4,y*.23)*Math.cos(z));h.position.set(b,S-1.6+d()*3.6,M),h.scale.set(1.1+d(),1.35+d()*1.7,1.1+d()),h.rotation.set(.22*d(),z,.33*d()),h.updateMatrix(),p.setMatrixAt(w*22+y,h.matrix)}}p.name="D2-west-screen",p.castShadow=p.receiveShadow=!0,o.add(p);for(const[w,v]of[[-160,-24],[50,180]])n(e.lawn).quad(a(w,-35,-.12),a(v,-35,-.12),a(v,48,-.12),a(w,48,-.12));for(const[w,v]of[[-70,-2],[51,105]])n(e.lawn).quad(a(w,2),a(v,2),a(v,6.5),a(w,6.5));for(const w of[-69,103])l(e.lawn,w-1,w+1,2,14,0,.78),l(e.foliageCore,w-1,w+1,2,14,.79,2.55);for(let w=2;w<44;w++){const v=Ts(w);if(l(e.painted,w,w+1,6.46,6.58,0,v+.1),w>=3&&w<40){const S=y=>Ts(y)-.23*Ne((35.5-y)/16,0,1);ao(n(e.lawn),[a(w,6.58,v+.04),a(w+1,6.58,Ts(w+1)+.04),a(w+1,9.1,S(w+1)),a(w,9.1,S(w))],0,0)}}for(const[w,v]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[S]=As(w,v),y=6.78,z=Ts(S);l(e.stucco,S-.14,S+.14,y-.14,y+.14,z-.04,z+.052);const b=(M,P,I,E)=>l(M,S-P,S+P,y-P,y+P,z+I,z+E);b(e.ironBlack,.1,0,.29),b(e.ironBlack,.049,.27,2.65),b(e.ironBlack,.17,2.65,2.72),b(e.lanternPane,.135,2.72,3.09);for(const M of[-.14,.14])for(const P of[-.14,.14])l(e.ironBlack,S+M-.013,S+M+.013,y+P-.013,y+P+.013,z+2.72,z+3.09);b(e.ironBlack,.2,3.09,3.15),b(e.ironBlack,.13,3.15,3.2)}for(const w of[-1,1]){const v=(P,I,E)=>{const[q,A]=ce(P,I*w);return[q,E,A]},S=w<0?-2:2,y=v(2,1.08,.87),z=v(6.4,1.1,.94),b=a(S,6.49,.89),M=a(S,2,.87);if(w>0){const P=v(6.4,2.22,.938);ao(n(e.lawn),[y,b,P,z],0,0)}else ao(n(e.lawn),[M,y,z,b],0,0)}const[m,f]=ys,r=n(Hr());function u(w,v,S=Er(w,v)){const[y,z]=as(w,v);return[y,S,z]}const i=n(e.painted),g=n($r()),x=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let w=1;w<x.length;w++){const v=x[w-1],S=x[w],y=X1(v),z=X1(S);if(r.quadUV(u(y,v),u(z,S),u(f,S),u(f,v),[y,v],[z,S],[f,S],[f,v]),S<=3.6){const b=(M,P)=>u(M,P,.88-.001*M);g.quad(b(Ln,v),b(Ln,S),b(z,S),w===1?b(z,S):b(y,v))}for(const[b,M]of[[y-.1,z-.1],[f,f]]){const P=(I,E)=>u(I,E,.93);i.quad(P(b,v),P(M,S),P(M+.1,S),P(b+.1,v)),i.quad(u(b,v,0),u(M,S,0),P(M,S),P(b,v)),i.quad(P(b+.1,v),P(M+.1,S),u(M+.1,S,0),u(b+.1,v,0)),w===1&&i.quad(u(b,v,0),P(b,v),P(b+.1,v),u(b+.1,v,0)),w===x.length-1&&i.quad(P(M,S),u(M,S,0),u(M+.1,S,0),P(M+.1,S))}}ao(n(e.lawn),[u(0,5.3,.41),u(0,10,.41),u(2.9,10,.41),u(2.9,5.3,.41)],0,0),ao(n(e.lawn),[u(0,3.6,.83),u(0,5.3,.83),u(m-.1,5.3,.83),u(m-.1,3.6,.83)],0,0),n(e.stucco).quad(u(m,5.3),u(m,5.3,0),u(f,5.3,0),u(f,5.3)),g.quad(u(0,3.6,.88),u(0,3.6,0),u(m-.1,3.6,0),u(m-.1,3.6,.88)),g.quad(u(0,1,0),u(0,3.6,0),u(0,3.6,.88),u(0,1,.88));for(const[w,v]of s){const S=new Xt(v.build(),w);S.name="D2-"+w.name,S.receiveShadow=!0,S.castShadow=w!==t&&v!==r,o.add(S)}return o}function $5(e,o,t,s){const n=e.outline,a=n.length;function c(w,v){return n.map(([S,y],z)=>{const b=n[(z+a-1)%a],M=n[(z+1)%a],[P,I]=vs(S-w*Math.sign(M[1]-b[1]),y+w*Math.sign(M[0]-b[0]));return[P,v,I]})}const l=e.height,d=e.wall,p=l-.052,h=c(.012,0),m=c(.012,l-.04),f=c(0,l-.04),r=c(0,l),u=c(d,l),i=c(d,p);function g(w,v,S){for(let y=0;y<a;y++){const z=(y+1)%a;w.quad(v[y],S[y],S[z],v[z])}}g(o,h,m),g(t,m,f),g(t,f,r),g(t,r,u),g(o,u,i);function x(w,v,S){const y=v.map(z=>w.vertex(z,[0,S,0],z[0],z[2]));for(const[z,b,M]of m1.triangulateShape(v.map(([P,,I])=>new _e(P,I)),[]))w.tri(y[z],y[S>0?M:b],y[S>0?b:M])}return x(s,i,1),x(o,h,-1),p}function Y5(e,o,t,s){const{width:n,bottom:a,height:c,projection:l,bars:d,mid:p,frame:h}=e;function m(i,g,x,w,v,S,y){const z=(b,M)=>{const[P,I]=n0(h,p+b,-M);return[P,y,I]};ao(i,[z(g,v),z(g,w),z(x,w),z(x,v)],y-S)}const f=n/2,r=l,u=a+c;m(s,-f-.07,f+.07,0,r+.035,a-.055,a),m(o,-f,f,0,.038,a,u);for(const i of[-f,0,f])m(o,i-.025,i+.025,.038,.073,a,u);for(let i=a+.045;i<u-.05;i+=.088)for(const g of[-1,1]){const x=g*f/2;m(o,x-f/2+.028,x+f/2-.028,.038,.06,i,i+.078)}for(let i=0;i<d;i++){const g=-f+i*n/(d-1);m(t,g-.012,g+.012,r-.012,r+.012,a,u)}for(const i of[-1,1]){const g=i*f;m(t,g-.012,g+.012,r/2-.012,r/2+.012,a,u);for(const x of[a+.04,a+.48,u-.1])m(t,g-.016,g+.016,.065,r-.012,x,x+.03)}for(const i of[a+.04,a+.48,u-.1])m(t,-f-.025,f+.025,r+.012,r+.04,i,i+.03)}function X5(e,o){const t=new Mo;t.name="MP2";const s=new Map;function n(h){return s.has(h)||s.set(h,new Ut),s.get(h)}const a=new Ut,c=n("bark");function l(h,m,f,r,u,i,g){const x=new l0(Math.cos(m),0,Math.sin(m)),w=new l0(-x.z,0,x.x);a.seed=g;const v=(S,y)=>de(h.clone().addScaledVector(x,f*S).addScaledVector(w,r*y).add(new l0(0,u*S-i*S*S-.26*r*Math.abs(y),0)));for(const S of[-1,1])a.quad(v(0,0),v(.48,0),v(.48,S),v(0,S*.03)),a.quad(v(.48,0),v(1,0),v(1,S*.035),v(.48,S))}for(const h of h2){const m=$5(h,n("stucco"),n("coping"),n("soilMound")),f=h.planting;for(let r=0,u=f.along[0];u<=f.along[1]+1e-6;u+=f.spacing,r++){const i=vt(Fs(h.id+"-"+r)),[g,x]=vs(u,f.across),w=new l0(g,m-.009,x);if(f.kind==="mixed"&&r%2)for(let v=0;v<30;v++)l(w,v*2.4,.09+.16*i(),.012+.015*i(),.34+.37*i(),.075+.22*i(),.35+.35*i());else{const v=la(i,o,(y,z,b,M,P)=>_0(c,y,z,b,M,P),l),S=f.scale*(h.id==="south-lane-right-far-bed"&&r===0?.42:.68);v.shrub(w,i()*6.28,f.scale*f.heightScale*(.93+.16*i()),S)}}}for(const h of Tr)Y5(h,n("timberDark"),n("ironBlack"),n("terracotta"));const d=It({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});d.side=Co;function p(h,m,f){const r=new Xt(m.build(),f);r.name="MP2-"+h,r.castShadow=r.receiveShadow=!0,t.add(r)}p("leaves",a,d);for(const[h,m]of s)p(h,m,e[h]);return t.userData.dispose=()=>{t.removeFromParent();for(const h of t.children)h instanceof Xt&&h.geometry.dispose();d.dispose()},t}const ec=.026,ti=46,Gs=ti*ec/2;function Z5(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const s=t.getContext("2d");s.fillStyle="#151814",s.fillRect(0,0,1536,192),s.fillStyle="#fff4db",s.textAlign="center",s.font="156px serif";const n=new v1(t);n.colorSpace=dc;const a=J1(n,new Tt(.95,.94,.89),"W1-letters"),c=[],l=[],d=[];let p=13.21,h=0;for(const r of"CALLE DE MIGUEL"){if(r===" "){p-=.09;continue}s.fillText(r,(h+.5)*116,149,88),o("ironBlack",p-.04,p+.04,.97,.991,1.976,2.15);for(const[i,g]of[[0,1],[1,1],[0,0],[1,0]])c.push(...de(Lt(p+(.5-i)*.079,.968,2.063+(g-.5)*.167))),l.push((h+i)*116/1536,g);const u=h*4;d.push(u,u+2,u+1,u+2,u+3,u+1),p-=.085,h++}const m=new Vo;m.setAttribute("position",new Pe(c,3)),m.setAttribute("uv",new Pe(l,2)),m.setAttribute("aSeed",new Pe(new Array(c.length/3).fill(0),1)),m.setIndex(d),m.computeVertexNormals(),a.side=Co;const f=new Xt(m,a);f.name="W1-sign",f.receiveShadow=!0,e.add(f)}function K5(e,o,t,s){const n=t("ironBlack"),a=t("ironGreen");function c(p,h,m,f){const r=f/2;o("lanternPane",p-r*.82,p+r*.82,h-r*.82,h+r*.82,m,m+f*1.32);for(const i of[-1,1])for(const g of[-1,1]){const x=Lt(p+i*r*.78,h+g*r*.78,m),w=Lt(p+i*r,h+g*r,m+f*1.35);_0(n,x,w,.01),_0(n,w,Lt(p,h,m+f*1.87),.018)}o("ironBlack",p-r*.86,p+r*.86,h-r*.86,h+r*.86,m-.014,m+.014),o("ironBlack",p-r*1.15,p+r*1.15,h-r*1.15,h+r*1.15,m+f*1.31,m+f*1.36);const u=(i,g,x)=>de(Lt(p+(i===0||i===3?-g:g),h+(i<2?-g:g),m+f*x));for(let i=0;i<4;i++){const g=(i+1)%4;n.quad(u(g,r*1.15,1.36),u(i,r*1.15,1.36),u(i,.018,1.86),u(g,.018,1.86))}_0(n,Lt(p,h,m+f*1.72),Lt(p,h,m+f*2.07),.035,.012)}function l(p,h,m,f,r){const u=p-m/2,i=p+m/2;o("painted",u-.055,i+.055,h-.19,h+.08,f-.19,f),o("terracotta",u-.05,i+.05,h-.205,h+.12,f,f+.032),o("painted",u-.07,i+.07,h-.18,h+.08,r,r+.085),o("painted",u-.105,i+.105,h-.21,h+.04,r+.085,r+.14);const g=Math.round(m/.109);for(let x=0;x<=g;x++){const w=u+x*m/g;o("ironGreen",w-.009,w+.009,h-.169,h-.15,f+.03,r)}for(const x of[f+.08,f+.48,f+.56,r-.55,r-.47,r-.04]){o("ironGreen",u-.012,i+.012,h-.178,h-.153,x,x+.021);for(const w of[u,i])o("ironGreen",w-.011,w+.011,h-.16,h+.06,x,x+.021)}}s.forEach(({s:p,face:h,width:m,sill:f,head:r},u)=>{if(u)for(const g of[-1,1]){const x=p+g*m*.25;o("timberBench",x-m*.245,x+m*.245,h+.077,h+.122,f,r);for(const w of[-1,1]){const v=x+w*(m*.25-.032);o("timberDark",v-.029,v+.029,h+.047,h+.079,f,r)}for(let w=f+.09;w<r-.05;w+=.055)o("timberDark",x-m*.25+.061,x+m*.25-.061,h+.064,h+.08,w,w+.043)}if(!u){o("timberBench",p-.405,p+.405,h+.092,h+.122,f,r),o("timber",p-.322,p+.322,h+.07,h+.092,f+.092,r-.1),o("timberBench",p-.295,p+.295,h+.062,h+.07,f+.123,r-.128);for(const x of[-1,1]){const w=p+x*.37;o("timberDark",w-.036,w+.036,h+.035,h+.1,f,r)}for(let x=0;x<48;x++){const w=p-.48+x*.02;o("painted",w,w+.02,h-.064,h+.014,f-.15-.045*Math.sin(Math.PI*(x%12)/12),f)}o("terracotta",p-.5,p+.5,h-.052,h+.119,f-.044,f+.011);for(const x of[-1,1]){const w=p+x*(m/2+.055);o("painted",w-.055,w+.055,h-.047,h+.02,f-.14,r+.043)}const g=[[p-Gs,r]];for(let x=0;x<ti;x++){const w=x*ec-Gs,v=p+((x+1)*ec-Gs),S=2.59+.122*Math.cos(5.1*w);g.push([p+w,S],[v,S]),o("painted",p+w,v,.804,1.32,S-.006,S+.065),o("coping",p+w,v,.846,.99,S-.043,S-.005)}g.push([p+Gs,r]),Ja(t("stucco"),Ks,.985,1.26,g);return}o("stucco",p-m/2,p+m/2,h,h+.047,f,f+.49),o("stucco",p-m/2,p+m/2,h,h+.047,r-.23,r),o("terracotta",p-m/2,p+m/2,h-.02,h+.06,f+.49,f+.515),o("stucco",p-m/2-.035,p+m/2+.035,h-.148,h+.005,0,f-.19),o("painted",p-m/2-.05,p+m/2+.05,h-.175,h-.14,0,.756),l(p,h,m,f,r),o("timberDark",p-.48,p+.48,h-.011,h+.025,4.18,5.54),l(p,h,.96,4.18,5.54);const i=p+.99;o("ironBlack",i-.05,i+.05,h-.045,h+.02,2.42,2.86),_0(n,Lt(i,h,2.56),Lt(i,h-.45,2.56),.017);for(let g=0;g<22;g++){const x=w=>Lt(i,h-.22+.17*Math.cos(w),2.44+.12*Math.sin(w));_0(n,x(g*.237),x((g+1)*.237),.008)}for(const g of[.093,.303]){const x=w=>Lt(i,h-g+.072*Math.cos(w)*(1-w/10),2.485+.067*Math.sin(w)*(1-w/10));for(let w=0;w<20;w++)_0(n,x(.3*w),x(.3*(w+1)),.006)}c(i,h-.44,2.565,.225)}),Z5(e,o);for(const[p,h,m]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",p,h,m-.032,m,3.52,3.6),o("stucco",p,h,m-.12,1.93,6.23,6.36),o("coping",p,h,m-.19,m-.12,6.29,6.36);const f=Math.ceil((h-p)/.166);for(let r=0;r<f;r++){const u=p+(r+.5)*(h-p)/f;_0(t("roof"),Lt(u,m-.2,6.39),Lt(u,1.95,6.54),.083,.071,10)}}_0(t("painted"),Lt(19.63,1.046,.59),Lt(19.63,1.046,6.28),.044);for(const p of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,p,p+.029),_0(a,Lt(19.63,1.046,p),Lt(19.63,1.046,p+.029),.05,.05,10);for(let p=0;p<30;p++){const h=-1.93+p*.031,m=2.02+.14*Math.sin(p*Math.PI/30);o("stucco",8.84,9.16,h,h+.031,1.97,m),o("painted",8.8,9.2,h,h+.031,m-.01,m+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),_0(a,Lt(9.58,-1.88,1.05),Lt(9.58,-1.88,3.58),.057,.034,10),_0(a,Lt(9.58,-1.88,1.05),Lt(9.58,-1.88,1.37),.14,.07,10),c(9.58,-1.88,3.57,.29);for(let p=0;p<=30;p++){const h=-.905+p*.0314;o("steel",10.046,10.152,h,h+.006,.577,.581)}for(let p=0;p<3;p++)for(let h=0;h<2;h++)o("ironBlack",10.11+p*.06,10.14+p*.06,-1.26+.11*h,-1.17+.11*h,.578,.581);function d(p,h,m,f,r,u){const i=(w,v)=>de(Lt(w,v,Mn(w)+u)),g=[i(h,f),i(h,r),i(m,r),i(m,f)];t(p).quad(g[0],g[1],g[2],g[3]);const x=u<=.005?u+.001:u-.0049;for(let w=0;w<4;w++){const v=g[w],S=g[(w+1)%4];t(p).quad([v[0],v[1]-x,v[2]],[S[0],S[1]-x,S[2]],S,v)}}d("ironBlack",8.51,8.89,-.514,-.124,.003),d("pot",8.52,8.88,-.503,-.137,.005);for(let p=0;p<19;p++)d("terracotta",8.535+.018*p,8.539+.018*p,-.49,-.15,.006);d("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[p,h,m,f]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const r=h-f/2,u=h+f/2,i=p-m/2,g=p+m/2;if(d("ironBlack",i,g,r,u,.003),d(p<15?"coping":"ironGreen",i+.012,g-.012,r+.012,u-.012,.005),p>15){for(let x=r+.025;x<u-.018;x+=.016)d("ironBlack",i+.018,g-.018,x,x+.005,.0065);if(p<29)for(let x=i+.025;x<g-.018;x+=.022)d("ironBlack",x,x+.004,r+.018,u-.018,.0075);for(const x of[-.019,.019])d("ironBlack",p-.01,p+.01,h+x-.015,h+x+.015,.009)}else d("ironBlack",p-.013,p+.013,h-.011,h+.011,.007)}}const nr=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function J5(e,o){const t=new Mo;t.name="W1";const s=new Map;function n(u){return s.has(u)||s.set(u,new Ut),s.get(u)}const a=(u,i,g)=>{const[x,w]=u===ca?mc(i):ce(u,i);return[x,g,w]},c=(u,i,g,x,w,v,S)=>{if(u==="coping"){ao(n(u),[a(i,x,S),a(i,w,S),a(g,w,S),a(g,x,S)],S-v);return}const[y,z]=ce((i+g)/2,(x+w)/2);v>0&&n(u).quad(a(i,x,v),a(g,x,v),a(g,w,v),a(i,w,v)),n(u).obox(y,z,Ks.ax,Ks.az,g-i,w-x,v,S)};function l(u,i,g,x=!0){const w=new Xt(i.build(),g);w.name=u,w.receiveShadow=!0,w.castShadow=x,t.add(w)}const d=new Ut;for(let u=1;u<En.length;u++){const[i,g]=En[u-1],[x,w]=En[u],v=u===4?1.12:1.03;d.quad(a(i,-v,g),a(i,v,g),a(x,v,w),a(x,-v,w));for(const S of[-1,1]){if(S<0&&i===10.1)continue;const y=v*S,z=[a(i,y,0),a(x,y,0),a(x,y,w),a(i,y,g)];S<0&&z.reverse(),n("stucco").quad(z[0],z[1],z[2],z[3])}}const p=n("stucco");d.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),p.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function h(u,i,g,x){p.quad(a(u,i,0),a(u,g,0),a(u,g,x),a(u,i,x))}h(2,-1.03,1.03,.85),h(11.5,-1.12,-1.5,.57),h(11.5,1.03,1.12,.57),l("W1-paving",d,o,!1),c("stucco",6.4,10.09,1,1.1,0,.98),c("lawn",6.4,9.99,1.1,2.22,0,.938),c("painted",9.99,10.09,1.1,2.22,0,.98),c("stucco",6.4,9.12,-2.38,-1.01,0,1.05),c("stucco",9.12,10.1,-1.11,-1.01,0,1.055),c("stucco",10,10.1,-2.38,-1.11,0,1.055),c("lawn",9.12,10,-2.38,-1.11,0,1.018),c("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),c("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),c("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),c("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),c("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const u of[-1,1]){const i=u<0?-1.08:.99,g=i+.09,x=n("painted"),w=Mn(2)+.023,v=Mn(6.4)+.023;x.quad(a(2,i,w),a(2,g,w),a(6.4,g,v),a(6.4,i,v));for(const[S,y,z]of[[2,6.4,g],[6.4,2,i]])x.quad(a(S,z,0),a(y,z,0),a(y,z,Mn(y)+.023),a(S,z,Mn(S)+.023));x.quad(a(2,i,0),a(2,g,0),a(2,g,w),a(2,i,w)),x.quad(a(6.4,g,0),a(6.4,i,0),a(6.4,i,v),a(6.4,g,v))}c("ironBlack",10.045,10.155,-.91,.045,.565,.578),c("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),c("stucco",11.5,13.5,-2.11,-1.89,0,2.3),c("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const m=(u,i,g,x)=>({left:ce(u,i),right:ce(u,g),base:0,top:x});u1(n("painted"),[m(11.5,-.99,-.91,.707),m(24.95,-.99,-.91,.707),m(25.78,-.878,-.758,.8)]),u1(n("soil"),[m(11.5,-1.9,-.94,.69),m(24.95,-1.9,-.94,.69),m(25.78,-1.9,-.82,.69),m(29.65,-1.9,-.82,.69)]),c("painted",11.49,11.6,-1.89,-.99,0,.707),c("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),c("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),c("coping",11.49,11.75,.96,3.31,2.49,2.535),c("coping",11.75,13.652,.96,1.29,2.49,2.535),c("coping",14.848,15.42,.96,1.29,2.49,2.535);function f(u,i,g,x){const{s:w,face:v,width:S,sill:y,head:z}=nr[u],b=w-S/2,M=w+S/2,P=u===0?1.26:1.91;u===0?Ja(n("stucco"),Ks,v,P,[[i,0],[g,0],[g,x],[w+Gs,x],[w+Gs,z],[M,z],[M,y],[b,y],[b,z],[w-Gs,z],[w-Gs,x],[i,x]]):Ja(n("stucco"),Ks,v,P,[[i,0],[g,0],[g,x],[i,x]],[[[b,y],[M,y],[M,z],[b,z]]]),c("timberDark",b,M,v+.12,v+.18,y,z),u&&c("painted",i,g,v-.05,v,0,.81)}f(0,11.52,15.42,2.49),f(1,15.42,19.72,6.26),f(2,19.72,25.65,6.26),c("stucco",11.52,11.72,1.26,3.28,0,2.49);const r=new Xt(new Po(.48,1.05,qs.soil,20),e.soilMound);r.name="W1-Musa-bed",r.position.set(qs.x,qs.soil/2,qs.z),r.receiveShadow=!0,t.add(r),K5(t,c,n,nr),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(u=>{var i;u instanceof Xt&&(u.geometry.dispose(),(u.name.startsWith("banana-")||u.name==="W1-sign")&&((i=u.material.map)==null||i.dispose(),u.material.dispose()))})};for(const[u,i]of s)l("W1-"+u,i,e[u]);return t}const Vs=.051;function Q5(e){const o=new Mo;o.name="Eva-steps",o.position.set(Io.ox,0,Io.oz),o.rotation.y=Math.atan2(-Io.az,Io.ax);const t=new Ut,s=new Ut,[n,a]=ne.across;ne.risers.forEach((d,p)=>{const h=ne.risers[p+1]??ne.end,m=.5*(p+1)/ne.risers.length,f=m-Vs;t.box(d,0,n,h,f,a),s.box(d,f,n,d+Vs,m,a),s.quad([d+Vs,f,n],[d+Vs,m,n],[h,m,n],[h,f,n]),s.quad([h,f,a],[h,m,a],[d+Vs,m,a],[d+Vs,f,a]),s.quad([h,f,n],[h,m,n],[h,m,a],[h,f,a])});function c(d,p,h){const m=(i,g)=>t.vertex([i,g,d],[0,0,h],i,g),f=m(0,0),r=m(p,0),u=m(p,.5*p/ne.end);t.tri(f,h>0?r:u,h>0?u:r)}c(-.64,ne.end,-1),c(n,ne.risers[0],1);for(const[d,p]of[[-1.05,-.64],[a,1.05]])t.quad([ne.end,0,d],[ne.end,0,p],[ne.end,.5,p],[ne.end,.5,d]);const l=It({key:"eva-stone",surface:`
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
}`});for(const d of[new Xt(t.build(),e.painted),new Xt(s.build(),l)])d.name=d.material===l?"Eva-stone":"Eva-risers",d.castShadow=d.receiveShadow=!0,o.add(d);return o}const oa=ja.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),t3="elena-south-lawn-west-wall",Us=(e,o)=>Qt(e,[o[0]-e[0],o[1]-e[1]]),j1=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function ks(e){return(o,t,s,n,a,c,l)=>{const[d,p]=n0(e,(t+s)/2,(n+a)/2);o.obox(d,p,e.ax,e.az,Math.abs(s-t),Math.abs(a-n),c,l)}}function Ga(e,o,t,s){for(let n=1;n<o.length;n++){const a=o[n-1],c=o[n];ks(Us(a,c))(e,-.012,j1(a,c)+.012,-t/2,t/2,0,s)}}function Wa(e,o,t,s,n=!1,a=!1,c){const l=t/2,d=Math.min(.02,l*.68),p=o.map(([r,u])=>new _e(r,u)),h=[],m=(r,u,i=0)=>{const g=[];c!==void 0&&(i=Math.max(i,c-s));const x=(w,v,S,y)=>g.push(e.vertex([r.x-u.y*w,v>0?v+i:0,r.y+u.x*w],[-u.y*S,y,u.x*S],w,v));x(-l,0,-1,0);for(const w of[-1,1])for(let v=0;v<=5;v++){const S=(w<0?v:5-v)*Math.PI/10;x(w*(l-d+d*Math.cos(S)),s-d+d*Math.sin(S),w*Math.cos(S),Math.sin(S))}x(l,0,1,0),h.push(g)},f=p.length;p.forEach((r,u)=>{const i=r.clone().sub(p[(u+f-1)%f]).normalize(),g=p[(u+1)%f].clone().sub(r).normalize();if(!n&&(u===0||u===f-1)){if(m(r,u===0?g:i,a&&u===0?Jt:0),a&&u===0){const y=Et(Vt,r.x,r.y)[0],z=g.x*Vt.ax+g.y*Vt.az;m(r.clone().addScaledVector(g,(so-y)/z),g,Jt)}return}const x=Math.atan2(i.cross(g),i.dot(g));if(Math.abs(x)<.001){m(r,g);return}const w=l+.006,v=r.clone().addScaledVector(i,-w*Math.tan(Math.abs(x)/2)),S=v.clone().addScaledVector(new _e(-i.y,i.x),Math.sign(x)*w);for(let y=0;y<=10;y++){const z=x*y/10,b=v.clone().rotateAround(S,z),M=a&&u===1?Jt*Et(Vt,b.x,b.y)[0]/so:0;m(b,new _e(Math.cos(i.angle()+z),Math.sin(i.angle()+z)),M)}}),n&&h.push(h[0]);for(let r=1;r<h.length;r++){const u=h[r-1],i=h[r];for(let g=1;g<u.length;g++)e.tri(u[g-1],u[g],i[g]),e.tri(u[g-1],i[g],i[g-1])}if(!n)for(const r of[h[0].slice().reverse(),h[h.length-1]]){const u=r.map(x=>e.pos.slice(x*3,x*3+3)),i=new l0().subVectors(new l0(...u[1]),new l0(...u[0])).cross(new l0().subVectors(new l0(...u[u.length-1]),new l0(...u[0]))).normalize(),g=u.map(x=>e.vertex(x,[i.x,i.y,i.z],0,x[1]));for(let x=2;x<g.length;x++)e.tri(g[0],g[x-1],g[x])}}function e3(e){const{s:o,o:t}=Ds.lamp,s=(a,c)=>n0(Be,o+a,t+c),n=(a,c,l=16,d=[0,0])=>{const p=c.map(([m,f])=>Array.from({length:l},(r,u)=>{const i=.081+(m-2.802)*.045/.333,g=(u+.5)*2*Math.PI/l,x=l===4?Math.SQRT2:1,[w,v]=s(f*x*Math.cos(g)+d[0]*i,f*x*Math.sin(g)+d[1]*i);return[w,m,v]})),h=(m,f)=>a.horizontal(p[m].map(([r,,u])=>[r,u]),c[m][0],f);h(0,!1);for(let m=1;m<p.length;m++)for(let f=0;f<l;f++){const r=(f+1)%l;a.quad(p[m-1][f],p[m][f],p[m][r],p[m-1][r])}h(p.length-1,!0)};n(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),n(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),n(e.glass,[[2.802,.081],[3.135,.126]],4);for(const a of[-1,1])for(const c of[-1,1])n(e.ironB,[[2.797,.008],[3.14,.009]],4,[a,c]);n(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),n(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function o3(e,o,t,s,n){const a=new Ut;for(const b0 of oa)a.horizontal(b0,.098);const c=new Xt(a.build(),o.lawn);c.name="elena-junction-lawns",c.receiveShadow=!0,t.add(c);const l=new Ut;for(const b0 of ja.borders){const J0=b0.id==="cervantes-elena-lawn-1-curb",nt=J0?[oa[0][3],...b0.points]:b0.points;Wa(l,nt,.106,.145,!1,J0)}const d=ja.regions.find(b0=>b0.id==="cervantes-lawn-door-path");e.terra.horizontal(d.ring,.006);for(const b0 of Ls.planters)Wa(l,b0.ring,b0.wall,b0.height,!0);const p=Qt(Re.origin,Re.along),h=Re.steps[0],[m,f]=Et(Vt,...n0(p,h.width/2+.07,h.back)),r=.235,u=(Re.bed.height-r)*so/Jt;Wa(l,[[5.02,.85],[u,.85],[m,.85],[m,f]].map(([b0,J0])=>n0(Vt,b0,J0)),.14,r,!1,!0,Re.bed.height);const g=new Xt(l.build(),o.lawnLime);g.name="elena-lawn-lime",g.receiveShadow=g.castShadow=!0,t.add(g);const x=(b0,J0,nt,R0,y0)=>{const rt=ks(b0),tt=J0-nt/2,q0=J0+nt/2,j0=Math.sign(y0);for(let K0=0;K0<10;K0++){const V=tt+nt*K0/10;rt(e.timberDark,V,V+nt/10-.004,y0,y0+j0*.033,.07,R0)}for(const K0 of[tt-.09,q0])rt(e.painted,K0,K0+.09,y0,y0+j0*.085,0,R0+.12);rt(e.painted,tt-.1,q0+.1,y0,y0+j0*.12,R0,R0+.12),rt(e.terra,tt-.04,q0+.04,y0,y0+j0*.2,0,.1),rt(e.ironB,q0-.17,q0-.08,y0+j0*.03,y0+j0*.094,1,1.046)};for(const b0 of N1.walls.filter(J0=>J0.id.startsWith("elena-south-")))for(let J0=1;J0<b0.points.length;J0++){const nt=b0.points[J0-1],R0=b0.points[J0],y0=Us(nt,R0),rt=j1(nt,R0),tt=b0.thickness/2,q0=ks(y0),j0=b0.id==="elena-south-mouth-patio-wall"&&J0===1,K0=j0?.765:0,V=j0?.142:0;if(j0&&q0(e.painted,0,rt,-tt,tt,0,V),q0(e.painted,K0,rt,-tt,tt,V,b0.height),q0(e.painted,K0-.025,rt+.025,-tt-.03,tt+.03,b0.height,b0.height+.065),j0){const K=tt+.03;e.painted.horizontal([n0(y0,K0-.025,-K),n0(y0,rt+.025,-K),n0(y0,rt+.025,K),n0(y0,K0-.025,K)],b0.height,!1)}for(const K of b0.doors){const[X]=Et(y0,K.at[0],K.at[1]);X>0&&X<rt&&x(y0,X,K.width,K.height,-tt)}for(const K of Ds.climbers.filter(X=>X.wall===b0.id&&X.segment===J0-1)){const X=K.side==="west"?1:-1;n.push({p:n0(y0,K.from,X*tt),q:n0(y0,K.to,X*tt),n:[X*y0.cx,X*y0.cz],top:K.height+.24,base:K.height*.46})}if(b0.id===t3&&J0===1){const K=Ds.sign;[...K.plaques].reverse().forEach((X,t0)=>{const[u0,Z]=n0(y0,K.from+K.plaqueWidth/2+t0*(K.plaqueWidth+K.gap),-tt);s.push({x:u0,z:Z,y:K.y,nx:-y0.cx,nz:-y0.cz,text:X,w:K.plaqueWidth,h:K.plaqueHeight,darkTiles:!0})})}}for(const b0 of Ds.facade){const J0=ks(Us(b0.face[0],b0.face[1]));for(const nt of b0.boxes)J0(e.painted,nt.along[0],nt.along[1],-nt.out[1],-nt.out[0],nt.y[0],nt.y[1])}const w=Ls.planters.find(b0=>b0.id==="elena-south-east-bed-mouth");e.coir.horizontal(w.ring,.108),e3(e);const{wall:v,pergola:S,steps:y}=Xo,[z,b]=v.points,M=Us(z,b);Ga(e.painted,v.points,v.thickness,v.height),Ga(e.painted,v.points,v.thickness+.05,.14),x(M,v.door.along,v.door.width,v.door.height,v.thickness/2);const[P,I]=S.points,E=Us(P,I),q=j1(P,I),A=ks(E),T=S.depth/2,D=S.width/2;for(const b0 of[0,q])A(e.ironG,b0-D/2,b0+D/2,-.05,.05,0,S.height),A(e.ironG,b0-D,b0+D,-.08,.08,0,.18),A(e.painted,b0-D,b0+D,-T,T,S.height-.1,S.height+.04);const G=new Is;G.moveTo(-.1,0),G.quadraticCurveTo(q/2,.36,q+.1,0),G.lineTo(q+.1,.13),G.quadraticCurveTo(q/2,.49,-.1,.13),G.closePath();const C=new Hs(G,{depth:.094,bevelEnabled:!1,curveSegments:24});C.rotateY(-Math.atan2(E.az,E.ax));for(const b0 of[-T,0,T-.094]){const J0=new Xt(C,o.painted),[nt,R0]=n0(E,0,b0);J0.position.set(nt,S.height,R0),J0.castShadow=J0.receiveShadow=!0,t.add(J0)}for(let b0=0;b0<=12;b0++){const J0=b0/12,nt=S.height+.105+.18*(1-(2*J0-1)**2);A(e.timberDark,J0*q-.022,J0*q+.022,-T-.06,T+.06,nt,nt+.05)}const R=yn.planter,W=oc;Ga(e.painted,[...W,W[0]],R.wall,R.height),e.coir.horizontal(W,R.height-.025);const L=ks(x1);L(e.painted,0,y.risers[0],-.41,.41,-.04,.005),y.risers.forEach((b0,J0)=>{const nt=y.risers[J0+1]??y.end,R0=ps*(J0+1)/y.count;L(e.painted,b0,nt,-.41,.41,0,R0),L(e.terra,b0+.065,nt,-.39,.39,R0,R0+.004)});const _=ks(Io),N=rs.gatewayAlong,H=rs.opening/2,F=.51+rs.height;for(const b0 of[-1,1]){_(e.painted,N-.15,N+.15,b0*H,b0*(H+rs.pierWidth),0,F);for(let J0=0;J0<=9;J0++){const nt=N-.95+J0*.09;_(e.ironG,nt-.01,nt+.01,b0*.816,b0*.842,.54,F-.08)}for(const J0 of[.54,.73,1.52,F-.3,F-.1])_(e.ironG,N-.97,N-.12,b0*.807,b0*.85,J0,J0+.03)}_(e.painted,N-.15,N+.15,-H-rs.pierWidth,H+rs.pierWidth,F,F+rs.headHeight),_(e.painted,N-.2,N+.2,-H-.33,H+.33,F+rs.headHeight,F+rs.headHeight+.07);const U=yn.gateway,[O,o0]=U.points,v0=Us(O,o0),M0=ks(v0),w0=Us(yn.lane.from,yn.lane.to),E0=-Et(w0,...O)[1]/(v0.ax*w0.cx+v0.az*w0.cz),[O0,G0]=U.opening.map(b0=>E0+b0),Y0=U.pier;M0(e.painted,0,O0,-.125,.125,0,U.height),M0(e.painted,G0,j1(O,o0),-.125,.125,0,U.height);for(const b0 of[O0-Y0.width,G0])M0(e.painted,b0,b0+Y0.width,-.37/2,Y0.depth/2,0,Y0.height);M0(e.painted,O0,G0,-.125,.125,U.height,Y0.height),M0(e.painted,O0-.46,G0+.46,-.23,.23,Y0.height,Y0.height+.1);for(let b0=0;b0<14;b0++)M0(e.ironB,G0-.042,G0,.11+b0*.106,.126+b0*.106,.05,1.95);for(const b0 of[.05,.88,1.92])M0(e.ironB,G0-.046,G0,.11,1.51,b0,b0+.04)}const oc=[...yn.planter.ring,...Xo.cap.ring.slice(1,-1).reverse()];function s3(e){const o=Ct+.3,t=Ct+d1+.12,s=rn/2+.04;for(const{side:n,bays:a}of Bn){const c=(l,d,p,h,m,f,r)=>{const[u,i]=n0(wt,(d+p)/2,n*(h+m)/2);l.obox(u,i,wt.ax,wt.az,p-d,m-h,f,r),f>0&&l.horizontal(ye(wt,d,p,n*h,n*m),f,!1)};for(const l of a)c(e.stucco,l-s-.005,l+s+.005,o-.005,t+.005,gs-.005,5.8),c(e.stucco,l-s-.005,l+s+.005,t-.06,t+.005,0,gs);c(e.stucco,.003,1.02,o-.005,Ct+1.005,gs-.005,5.76),c(e.painted,-.32,.035,Ct-.115,o+.018,0,.74),c(e.painted,-.33,.048,Ct-.126,o+.028,.74,.776)}}class qo{constructor(o,t,s=!0){ot(this,"mats",[]);ot(this,"cols",[]);this.geo=o,this.mat=t,this.cast=s}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new hc(this.geo,this.mat,this.mats.length);for(let s=0;s<this.mats.length;s++)t.setMatrixAt(s,this.mats[s]),t.setColorAt(s,this.cols[s]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function q1(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],s=[],n=[];for(const[l,d]of o)t.push(l,d,-Math.abs(l)*.35),s.push(l/e+.5,d),n.push(0,0,1);const a=[];for(let l=1;l<o.length-1;l++)a.push(0,l,l+1);const c=new Vo;return c.setAttribute("position",new Pe(t,3)),c.setAttribute("normal",new Pe(n,3)),c.setAttribute("uv",new Pe(s,2)),c.setIndex(a),c.computeVertexNormals(),c}function _a(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],s=[],n=[];for(const[l,d]of t)s.push(l,d,-Math.abs(l)*o-d*d*.12),n.push(l/e+.5,d);const a=[];for(let l=1;l<t.length-1;l++)a.push(0,l,l+1);const c=new Vo;return c.setAttribute("position",new Pe(s,3)),c.setAttribute("uv",new Pe(n,2)),c.setIndex(a),c.computeVertexNormals(),c}function Ca(e=3){const o=[],t=[],s=[];for(let a=0;a<e;a++){const c=a/e*Math.PI*2,l=o.length/3,d=[[0,0,0]];for(let p=0;p<=6;p++){const h=(p/6-.5)*1.6,m=1-Math.abs(h)*.3,f=c+h*.55;d.push([Math.cos(f)*m,Math.sin(f)*m,.25+Math.abs(h)*.1])}for(const p of d)o.push(p[0],p[2],p[1]),t.push(.5+p[0]*.5,.5+p[1]*.5);for(let p=1;p<d.length-1;p++)s.push(l,l+p,l+p+1)}const n=new Vo;return n.setAttribute("position",new Pe(o,3)),n.setAttribute("uv",new Pe(t,2)),n.setIndex(s),n.computeVertexNormals(),n}function n3(e=22,o=.75){const t=[],s=[],n=[],c=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),s.push(.45,0,.55,0,.55,.3,.45,.3),n.push(c,c+1,c+2,c,c+2,c+3);for(let d=0;d<e;d++){const p=(d/(e-1)-.5)*Math.PI*1.25,h=Math.sin(p),m=Math.cos(p),f=o*(.94+.06*Math.cos(8.4*d)),r=t.length/3,u=g=>-g*g*(.14+.04*Math.sin(4*d))*(.6+Math.abs(p)),i=4;for(let g=0;g<=i;g++){const x=g/i,w=x*f,v=[.003,.021,.018,.014,.004][g],S=h*w,y=.55+m*w,z=u(x)+Math.abs(h)*.05*x;t.push(S-m*v,y+h*v,z,S,y,z+v*.52,S+m*v,y-h*v,z-v*.15),s.push(0,x,.5,x,1,x)}for(let g=0;g<i;g++)for(let x=0;x<2;x++){const w=r+g*3+x;n.push(w,w+1,w+4,w,w+4,w+3)}}const l=new Vo;return l.setAttribute("position",new Pe(t,3)),l.setAttribute("uv",new Pe(s,2)),l.setIndex(n),l.computeVertexNormals(),l}function a3(e=2.6,o=34){const t=[],s=[],n=[],a=p=>new l0(0,e*(.42*Math.sin(p*Math.PI*.62)-.3*p*p),-p*e),c=p=>a(Math.min(1,p+.01)).sub(a(Math.max(0,p-.01))).normalize();{const h=t.length/3;for(let m=0;m<=14;m++){const f=m/14,r=a(f),u=.035*(1-f*.8);t.push(r.x-u,r.y+.01,r.z,r.x+u,r.y+.01,r.z),s.push(.45,f,.55,f)}for(let m=0;m<14;m++){const f=h+m*2;n.push(f,f+1,f+3,f,f+3,f+2)}}const l=new l0(0,1,0);for(let p=0;p<o;p++){const h=.1+p/o*.88,m=a(h),f=c(h);for(const r of[-1,1]){const u=(.7*Math.sin(Math.min(1,h*1.05+.08)*Math.PI)+.14)*(.9+.2*((p*7+(r>0?3:0))%5)/5),i=new l0(r*.78,.3-h*.35,0).addScaledVector(f,.5).normalize(),g=t.length/3,x=3;for(let w=0;w<=x;w++){const v=w/x,S=m.clone().addScaledVector(i,u*v).addScaledVector(l,-.22*u*v*v),y=.042*(1-v*.75);t.push(S.x-f.x*y,S.y-f.y*y,S.z-f.z*y,S.x+f.x*y,S.y+f.y*y+.004,S.z+f.z*y),s.push(0,v,1,v)}for(let w=0;w<x;w++){const v=g+w*2;n.push(v,v+1,v+3,v,v+3,v+2)}}}const d=new Vo;return d.setAttribute("position",new Pe(t,3)),d.setAttribute("uv",new Pe(s,2)),d.setIndex(n),d.computeVertexNormals(),d}const Ys=new $e,An=new Ws,Tn=new qi,c1=new l0,Xs=new l0;function _t(e,o,t,s,n,a,c,l,d){Tn.set(n,a,c,"YXZ"),An.setFromEuler(Tn),c1.set(o,t,s),Xs.set(l,l,l),Ys.compose(c1,An,Xs),e.add(Ys,d)}function Yt(e,o=0){return o===1?new Tt(k(e,.04,.075),k(e,.12,.2),k(e,.03,.055)):o===2?new Tt(k(e,.09,.15),k(e,.18,.27),k(e,.045,.08)):new Tt(k(e,.05,.11),k(e,.15,.27),k(e,.03,.065))}function hs(e){return new Tt(k(e,.55,.78),k(e,.015,.05),k(e,.2,.36))}function c3(e,o,t,s,n=[]){const a=new Mo;a.name="foliage";const c=vt(20261212),l=new qo(q1(),e.leaves),d=new qo(q1(.55),e.leaves),p=new qo(q1(.7),e.leaves),h=new qo(Ca(3),e.bracts),m=new qo(Ca(5),e.bracts,!1),f=new qo(n3(),e.fronds),r=new qo(a3(),e.fronds),u=new qo(_a(.16),e.fronds),i=new qo(_a(.05,.2),e.leaves,!1),g=[],x=[],w=new qo(Ca(3),e.bracts,!1),v=new qo(q1(.5),e.bark,!1),S=new qo(_a(.035,.15),e.leaves,!0),y=vt(4242),z=new Ut,b=[],M=[],P=[],I=[],E=[],q=[],A=Math.max(.3,t),T=(B,j,J,Q,$,i0,s0,a0,k0=b)=>{const h0=Math.hypot(Q-B,$-j,i0-J),D0=new Po(a0,s0,h0,7,1,!0);D0.translate(0,h0/2,0);const Z0=new l0(Q-B,$-j,i0-J).normalize();D0.applyQuaternion(new Ws().setFromUnitVectors(new l0(0,1,0),Z0)),D0.translate(B,j,J),k0.push(D0)},D=(B,j)=>.055*Math.sin(18*B.x+13*B.y+22*B.z+j),G=(B,j,J,Q,$)=>{const i0=new Lo(Q,Q>.3?2:1),s0=i0.getAttribute("position");for(let a0=0;a0<s0.count;a0++){const k0=new l0().fromBufferAttribute(s0,a0),h0=1+D(k0,B);s0.setXYZ(a0,k0.x*h0,k0.y*h0*$,k0.z*h0)}i0.translate(B,j,J),g.push(i0)},C=(B,j,J,Q,$,i0,s0=l,a0=.09,k0,h0=c)=>{G(B,j,J,Q*.94,.85);const D0=Math.round($*A);for(let Z0=0;Z0<D0;Z0++){const V0=h0()*2-1,I0=h0()*Math.PI*2,g0=Q*(.79+.14*Math.cbrt(h0())),A0=Math.sqrt(1-V0*V0)*Math.cos(I0),C0=Math.sqrt(1-V0*V0)*Math.sin(I0),T0=B+A0*g0,P0=j+V0*g0*.85,B0=J+C0*g0;if(!(P0<.02))if(k0&&h0()<k0.frac)_t(k0.sc,T0,P0,B0,h0()*6,h0()*6,h0()*6,k0.size*k(h0,.7,1.3),k0.col());else{const H0=Math.atan2(A0,C0);_t(s0,T0,P0,B0,Math.acos(Math.max(-1,Math.min(1,V0)))+k(h0,-.5,.5),H0+k(h0,-.6,.6),k(h0,-.6,.6),a0*k(h0,.75,1.25),Yt(h0,i0))}}};for(const B of n){const j=B.hall?Oo([l.mats,l.cols,g]):void 0;C(B.x,B.y,B.z,B.r,Math.round(B.n*1.6),1,l,.092,B.flower==="red"?{col:()=>new Tt(.72,k(c,.01,.05),.03),frac:.14,sc:m,size:.032}:void 0),j==null||j()}const R=vt(2520),W=(B,j,J,Q,$,i0,s0,a0)=>{const k0=gt+(Q+J)/2,[h0,D0]=n0(wt,B,j),Z0=gt+J+.04;T(h0,gt+(B===8.25?.43:.28),D0,h0,Z0,D0,.029,.019);for(const T0 of[-1,1]){const[P0,B0]=n0(wt,B+$*T0*.45,j+i0*T0*.4);T(h0,Z0,D0,P0,k0,B0,.017,.007)}const V0=new Lo(1,4),I0=V0.getAttribute("position"),g0=T0=>Math.sign(T0)*Math.pow(Math.abs(T0),B===8.25?.72:.51);for(let T0=0;T0<I0.count;T0++){const P0=I0.getX(T0),B0=I0.getY(T0),H0=I0.getZ(T0),mt=Math.sin(P0*7+B0*6+H0*5+B*j),et=B===8.25?1+.095*mt+.075*Math.cos(10*H0-5*P0+j)+.08*B0:1+.047*mt,[it,U0]=n0(wt,B+g0(P0)*$*et,j+s0*B0+g0(H0)*i0*et*(.94+.1*B0));I0.setXYZ(T0,it,k0+(g0(B0)*et+s0*H0*2)*(Q-J)/2,U0)}V0.computeVertexNormals(),g.push(V0);const A0=new l0,C0=new l0;for(let T0=0;T0<a0*A;T0++){const P0=Math.floor(R()*I0.count/3)*3;A0.fromBufferAttribute(I0,P0).lerp(C0.fromBufferAttribute(I0,P0+1),R()),A0.lerp(C0.fromBufferAttribute(I0,P0+2),R()**2);const B0=Math.atan2(A0.x-h0,A0.z-D0)+k(R,-.85,.85),H0=Math.PI/2-(A0.y-k0)*1.8+k(R,-.7,.7),mt=ee.smoothstep((A0.y-k0)/(Q-J),.11,.46),et=Yt(R,1).multiplyScalar(k(R,.55,1.22)+(A0.y-k0)*.45);B===8.25&&et.multiplyScalar(.57+.23*mt),et.multiply(new Tt(.71+1.85*mt,.77+1.21*mt,.78+.24*mt)),_t(l,A0.x,A0.y,A0.z,H0,B0,R()*6.28,k(R,.055,T0%9===0?.19:.12),et)}};W(8.25,-1,.49,1.36,.41,.42,-.065,1450),W(8.25,1,.47,1.16,.42,.47,.087,1450),W(9.55,-.91,.34,1.22,.72,.31,-.02,1300),W(10.08,.92,.35,1.37,.73,.37,.02,1550),W(11.15,-.93,.35,1.36,.73,.3,.015,1300),W(11.55,.94,.35,1.48,.68,.36,-.03,1500);const L=vt(2202),[_,N]=n0(wt,9.66,-.94),H=gt+1.99,[F,U]=n0(wt,9.636,-.93);T(F,gt+.28,U,_,H,N,.055,.034);const O=new wr(1,1,1,9),o0=O.getAttribute("position");for(let B=0;B<o0.count;B++){const j=Math.floor(B/2)/9;o0.setXYZ(B,o0.getX(B)*.043*(1-j**3),.26*j-1.06*j*j,.45*(1-(1-j)**2))}O.computeVertexNormals();const v0=new qo(O,e.fronds),M0=vt(2519);for(let B=0;B<86;B++){const j=B%5===0,J=j?k(M0,-1.65,-1.16):k(M0,-.41,.18),Q=B*2.4,$=k(M0,-.42,.42),i0=j?k(M0,.39,.69):k(M0,.7,1.14),a0=-(wt.cx*Math.sin(Q)+wt.cz*Math.cos(Q))*(.45*Math.cos(J)-.8*Math.sin(J)),k0=(Ie.hw-.97)/Math.max(.01,a0);_t(v0,_,H,N,J,Q,$,Math.min(i0,k0),Yt(M0,2).multiplyScalar(k(M0,.32,1.02)))}for(let B=0;B<290;B++)L();for(const B of[-1,1]){const[j,J]=n0(wt,B<0?11.15:11.55,B*.94),Q=gt+2.44;T(j,gt+.25,J,j,Q,J,.046,.025);for(let $=0;$<8;$++){const i0=$===0,s0=k(L,10,12.8),a0=B*k(L,.23,1),k0=k(L,3.24,3.61),[h0,D0]=i0?n0(wt,B<0?10.48:11.06,B<0?-.17:.09):n0(wt,s0,a0),Z0=i0?B<0?3.5:3.38:k0;T(j,Q,J,h0,Z0,D0,.021,.006),C(h0,Z0,D0,k(L,.24,.43),240,2,l,.12,{col:()=>hs(L),frac:.027,sc:h,size:.054},L)}}const w0=vt(2521);for(const B of[-1,1]){const[j,J]=n0(wt,B<0?11.15:11.55,B*.94),[Q,$]=n0(wt,B<0?10.35:10.83,B*.17),i0=gt+2.75;T(j,gt+2.44,J,Q,i0,$,.018,.009);for(let s0=0;s0<7;s0++){const a0=.22+.13*s0,k0=[j+(Q-j)*a0,i0-.31*(1-a0),J+($-J)*a0],h0=B<0?10.5:11,[D0,Z0]=n0(wt,h0+k(w0,-.32,.32),B*(.64-.79*a0+k(w0,-.14,.14))),V0=k(w0,2.82,3.13);T(...k0,D0,V0,Z0,.008,.002);for(let I0=0;I0<56*A;I0++){const g0=k(w0,.18,1);_t(l,k0[0]+g0*(D0-k0[0]),k0[1]+g0*(V0-k0[1]),k0[2]+g0*(Z0-k0[2]),k(w0,.3,2.95),I0*2.4,w0()*6.28,k(w0,.068,.145),Yt(w0,2).multiplyScalar(k(w0,.7,1.65)))}}}for(const B of[-1,1]){const j=He.a0+(B<0?1.7:1.1),[J,Q]=n0(wt,j,B*(He.path+.14)),$=gt+.49;T(J,gt,Q,J,$,Q,.032,.019);for(let i0=0;i0<5;i0++){const[s0,a0]=n0(wt,j+k(L,-.35,.35),B*k(L,.5,1.02)),k0=$+k(L,.08,B<0?.86:.49);T(J,$,Q,s0,k0,a0,.014,.005),C(s0,k0,a0,k(L,.18,.32),118,2,l,.115,void 0,L)}}const E0=vt(3164),{from:O0,to:G0}=Je.lane,Y0=Qt(G0,[G0[0]-O0[0],G0[1]-O0[1]]),b0=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],J0=[];for(const[B,[j,J,Q,$]]of b0.entries()){const[i0,s0]=n0(Y0,-j,J),a0=Q+k(E0,-.04,.04);T(i0,0,s0,i0,a0,s0,.078,.055);const k0=B===1||B===3;if(k0){J0.push(new l0(i0,a0,s0));const h0=new Di(.055,7,-Math.PI/2);b.push(h0.rotateX(-Math.PI/2).translate(i0,a0,s0))}for(let h0=0;h0<19;h0++){const D0=(h0<6?.15:.66)+E0()*.61,Z0=$*k(E0,.64,1.04),V0=Yt(E0,2);k0&&V0.multiplyScalar(h0<6?.71:.52),_t(f,i0,a0,s0,-D0,2.4*h0+B,.19*Math.sin(3*B+h0),Z0,V0)}}const nt=vt(28002967);for(const{x:B,y:j,z:J}of J0){const Q=nt()*Math.PI*2;for(let $=0;$<24;$++){const i0=$/23,s0=1.07+1.43*i0+k(nt,-.18,.18),a0=Q+2.4*$+k(nt,-.24,.24),k0=k(nt,-.5,.5),h0=k(nt,.33,.435),D0=Yt(nt,2).multiplyScalar(k(nt,.37,.65));D0.r*=1+.37*i0,_t(f,B,j,J,-s0,a0,k0,h0,D0)}}for(const B of[-1,1])for(const j of[1.3,2.2,4.7,5.6,6.5,7.4]){const[J,Q]=n0(je,j,B*.97);for(const $ of[-.23,0,.23])for(let i0=0;i0<32;i0++)_t(u,J+$*je.ax,.313,Q+$*je.az,-k(E0,.18,1.35),2.4*i0,0,k(E0,.25,.49),Yt(E0,2).multiplyScalar(i0%4?1:2.4))}const R0=zc.trees[0],[y0,rt]=R0.point,tt=Oo([l.mats,l.cols,g]);C(y0,1.65,rt,.65,820,1,l,.08),tt(),E.push({x:y0,z:rt,r:.14});const q0=(B=!1)=>Oo([...[l,d,p,h,m,f,r,u,i,w,v,S].flatMap(j=>[j.mats,j.cols]),...B?[]:[E,q],g,x,b,P,I,z.idx]),j0=Qt(Re.origin,Re.along),K0=o.beds;let V=!1,K=!1;for(let B=0;B<K0.length;B++){const j=K0[B];if(j.width<.3)continue;const[J,Q]=Et(Be,j.x,j.z),$=J>.7&&J<2.2&&Q<0&&Q>-1.55,[i0,s0]=Et(wt,j.x,j.z),a0=j.lane==="elena-north"&&Math.abs(i0+2.86)<.12&&Math.abs(s0)<2.42,[k0,h0]=Et(j0,j.x,j.z),D0=j.lane==="cervantes"&&Math.abs(k0-.72)<.1&&Math.abs(h0+.6)<.1,Z0=j.lane==="cervantes"&&Math.abs(k0+1.08)<.1&&Math.abs(h0+.6)<.1,V0=Math.abs(Q+1.643)<.04,I0=j.lane==="cervantes"&&Math.abs(J-1.44)<.04&&(V0||Math.abs(Q+2.243)<.04),[g0,A0]=Et(Vt,j.x,j.z),C0=j.lane==="cervantes"&&g0>-6.71&&g0<-4.59&&Math.abs(A0-1.397)<.01;C0&&(V=!0);const T0=j.lane==="cervantes"&&g0>-7.31&&g0<-3.98&&Math.abs(A0+1.403)<.01;T0&&(K=!0);const P0=C0||T0?Oo([g,l.mats,l.cols,p.mats,p.cols,m.mats,m.cols,u.mats,u.cols]):I0?Oo([g,l.mats,l.cols,m.mats,m.cols]):D0||Z0?Oo([g,x,l.mats,l.cols,m.mats,m.cols]):a0?q0(!0):j.lane==="cervantes"&&($||Na(j.x,j.z))?q0():void 0,H0=j.lane==="cervantes"&&Math.abs(h0+.6)<.1&&k0>-1.8&&k0<-1.4?Oo([g,x,l.mats,l.cols,m.mats,m.cols]):void 0,mt=K0[B-1];mt&&mt.lane===j.lane&&Math.hypot(mt.x-j.x,mt.z-j.z)<.9;const et=Math.floor(j.s/6.5)+(j.nx>0?100:0),it=vt(et*7919+j.lane.length*31)(),U0=j.width;{const N0=Math.min(.42,U0*.55),ct=[new Tt(.85,.8,.72),new Tt(.75,.22,.42),new Tt(.45,.3,.75),new Tt(.9,.55,.08)][Math.floor(vt(et*31+7)()*4)];U0>.8&&B%3===1&&C(j.x,.45,j.z,Math.min(.5,U0*.4),180,0,l,.08),C(j.x,.18,j.z,N0,150,0,l,.07,{col:()=>ct.clone().multiplyScalar(k(c,.8,1.1)),frac:.16,sc:m,size:.026})}{const N0=j.lane==="garden"?gt:0,ct=-j.nz,St=j.nx;if(B%2===0&&U0>.35){const Bt=new C1(1,12,6,0,Math.PI*2,0,Math.PI/2);Bt.scale(Math.min(.6,U0*.6),.2+.06*y(),.45),Bt.rotateY(Math.atan2(j.nx,j.nz)),Bt.translate(j.x,N0+.08,j.z),x.push(Bt);const Pt=vt(B*977+et)();if(Pt<.5){const Ht=Math.min(.62,U0*.5)*k(y,.85,1.15);if(C(j.x,N0+.14+Ht*.75,j.z,Ht,560,0,l,.095,y()<.35?{col:()=>new Tt(.9,.86,.8),frac:.06,sc:m,size:.02}:void 0,y),j.lane==="elena-north"&&j.nx<0&&Math.abs(j.s-29.25)<.1){const Gt=vt(2461),$t=new l0(0,1,0);for(let te=0;te<Math.round(560*Math.sqrt(A));te++){const Kt=k(Gt,-.63,1),se=Gt()*Math.PI*2,le=Math.sqrt(1-Kt*Kt),pe=new l0(le*Math.cos(se),Kt,le*Math.sin(se)),fe=pe.clone().multiplyScalar(.94*Ht);fe.multiplyScalar(.94+D(fe,j.x));const be=new l0(j.x+fe.x,N0+.14+Ht*.75+.85*fe.y,j.z+fe.z);for(let Qe=0;Qe<4;Qe++){const So=se+2.4*Qe,ts=pe.clone().add(new l0(.71*Math.cos(So),k(Gt,-.28,.68),.71*Math.sin(So))).normalize();An.setFromUnitVectors($t,ts).multiply(new Ws().setFromAxisAngle($t,Gt()*Math.PI)),Xs.setScalar(k(Gt,.082,.132)),d.add(Ys.compose(be,An,Xs),Yt(Gt,1).multiplyScalar(k(Gt,.72,1.62)))}}}}else if(Pt<.72){const Ht=Pt>.56,Gt=Math.round(120*A);for(let $t=0;$t<Gt;$t++){const te=y()*Math.PI*2,Kt=Math.sqrt(y())*Math.min(.32,U0*.4),se=j.x+Math.cos(te)*Kt,le=j.z+Math.sin(te)*Kt,pe=k(y,.5,.9)*(1-Kt*.8),fe=new Tt(k(y,.12,.2),k(y,.2,.28),k(y,.12,.18));_t(S,se,N0+.1,le,k(y,-.35,.35)+(Kt>.2?.2:0),y()*6.3,k(y,-.3,.3),pe,fe),Ht&&y()<.45&&_t(m,se+k(y,-.03,.03),N0+.1+pe*.95,le+k(y,-.03,.03),y()*6,y()*6,y()*6,.022,new Tt(k(y,.32,.42),k(y,.2,.26),k(y,.62,.78)))}}else{for(let Gt=0;Gt<16;Gt++){const $t=Gt/16*Math.PI*2+y()*.3,te=Gt<5?k(y,.15,.4):k(y,.6,1.15),Kt=new Tt(k(y,.17,.22),k(y,.26,.32),k(y,.22,.27));_t(u,j.x,N0+.16,j.z,-te,$t,0,k(y,.75,1),Kt)}E.push({x:j.x,z:j.z,r:.3})}}const Dt=Math.round(k(y,2,6)*A);for(let Bt=0;Bt<Dt;Bt++){const Pt=U0/2+.16+Math.pow(y(),2)*.4,Ht=k(y,-.35,.35),Gt=j.x-j.nx*Pt+ct*Ht,$t=j.z-j.nz*Pt+St*Ht;y()<.7?_t(w,Gt,N0+.004,$t,-Math.PI/2+k(y,-.2,.2),y()*6.3,0,k(y,.025,.04),hs(y)):_t(v,Gt,N0+.006,$t,-Math.PI/2+k(y,-.25,.25),y()*6.3,0,k(y,.05,.08),new Tt(k(y,.45,.6),k(y,.3,.4),k(y,.12,.18)))}}if(it<.2){const N0=.75+.35*vt(et*13)(),ct=new $o(.62,N0,Math.min(U0,.95)*.9);ct.lookAt(new l0(j.nx,0,j.nz)),ct.translate(j.x,N0/2,j.z),g.push(ct);const St=340;for(let Dt=0;Dt<St*A;Dt++){const Bt=c(),Pt=k(c,-.3,.3),Ht=Math.min(U0,.95)*.45,Gt=Bt<.35?k(c,-Ht,Ht):(Bt<.7?-1:1)*(Ht-.002),$t=j.x-j.nz*Pt+j.nx*Gt,te=j.z+j.nx*Pt+j.nz*Gt,Kt=Bt<.35?N0-.002:k(c,.05,N0);_t(d,$t,Kt,te,k(c,-1.5,1.5),c()*6.3,k(c,-1,1),.065*k(c,.8,1.2),Yt(c,1))}}else if(it<.62){if(B%2===0){const N0=Math.min(.55,U0*.55),ct=it<.52;C(j.x,N0*.95,j.z,N0,160,0,l,.07,ct?{col:()=>new Tt(k(c,.3,.4),k(c,.45,.55),k(c,.75,.9)),frac:.22,sc:m,size:.018}:{col:()=>new Tt(.75,k(c,.02,.06),.04),frac:.08,sc:m,size:.025})}}else if(it<.8){if(B%2===0){const N0=Math.round(16*A);for(let ct=0;ct<N0;ct++){const St=c()*Math.PI*2,Dt=k(c,.3,1.1);_t(p,j.x+k(c,-.2,.2),k(c,.05,.3),j.z+k(c,-.2,.2),-Dt,St,0,k(c,.22,.38),Yt(c,0))}}}else if(it<.88&&B%6===0&&U0>.6){for(let N0=0;N0<3;N0++){const ct=N0/3*Math.PI*2+c(),St=k(c,.38,.5);C(j.x+Math.cos(ct)*.22,St*.95+k(c,0,.25),j.z+Math.sin(ct)*.22,St,200,0,l,.075,{col:()=>new Tt(.9,.86,.78),frac:.05,sc:m,size:.02})}E.push({x:j.x,z:j.z,r:.35})}else C(j.x,.18,j.z,.3,90,0,l,.07);if(H0){H0();const N0=vt(25392463),ct=vt(24632539),St=(Kt,se,le)=>{const[pe,fe]=n0(j0,Kt,se);return new l0(pe,le,fe)},Dt=new $o(2,2,2,12,9,6).toNonIndexed(),Bt=Dt.getAttribute("position"),Pt=new l0,Ht=new l0;for(let Kt=0;Kt<Bt.count;Kt++){Pt.fromBufferAttribute(Bt,Kt),Ht.copy(Pt).clampScalar(-.73,.73),Pt.sub(Ht).setLength(.27).add(Ht);const{x:se,y:le,z:pe}=Pt,be=.356+(1.125-.071*se+.029*Math.sin(6*se+2*pe)+.015*Math.sin(13*se-4*pe)-.356)*(.5+.5*le),Qe=ee.smoothstep(be,.51,.67),So=-.872+.153*pe+Qe*(.061*pe-.055+.013*Math.sin(8*se+5*le)),ts=St(-2.074+.49*se+.008*Math.sin(5*le+3*pe),So,be);Bt.setXYZ(Kt,ts.x,ts.y,ts.z)}Dt.computeVertexNormals(),g.push(Dt);const Gt=new es,$t=new l0,te=new l0;for(let Kt=0;Kt<Bt.count;Kt+=3){Gt.setFromAttributeAndIndices(Bt,Kt,Kt+1,Kt+2).getNormal($t);const le=-($t.x*j0.cx+$t.z*j0.cz)<-.65?530:2450,pe=Math.floor(Gt.getArea()*le*Math.sqrt(A)+N0());for(let fe=0;fe<pe;fe++){if(te.lerpVectors(Gt.a,Gt.b,N0()).lerp(Gt.c,1-Math.sqrt(N0())),te.y<.54)continue;const be=Yt(N0,1).multiplyScalar(k(N0,.78,1.52)+.43*$t.y);be.r*=1.45,be.b*=.78;const Qe=k(N0,.038,.067)*ee.smoothstep(te.y,.53,.613);_t(d,te.x,te.y,te.z,k(N0,.25,2.7),N0()*6.28,N0()*6.28,Qe,be)}}for(const Kt of[-1.76,-1.974,-2.21,-2.406]){const se=St(Kt,-.473,.369),le=St(Kt-.03,-.527,.908);T(se.x,se.y,se.z,le.x,le.y,le.z,.014,.008);for(let pe=0;pe<5;pe++){const fe=St(Kt+k(ct,-.114,.106),k(ct,-.639,-.412),k(ct,1.102,1.316));T(le.x,le.y,le.z,fe.x,fe.y,fe.z,.006,.002);for(let be=0;be<40*A;be++)te.lerpVectors(le,fe,Math.sqrt(ct())),_t(l,te.x,te.y,te.z,k(ct,.18,2.4),be*2.4,ct()*6.28,k(ct,.045,.083),Yt(ct,2).multiplyScalar(k(ct,.73,1.37)));if(pe%2===0)for(let be=0;be<5;be++)te.lerpVectors(le,fe,k(ct,.91,1)),_t(m,te.x,te.y,te.z,ct()*3,be*2.4,ct()*6.28,k(ct,.016,.026),new Tt(.39,.51,.92))}}}if(P0==null||P0(),I0){const N0=vt(V0?22652539:25392265),ct=new Lo(1,3),St=ct.getAttribute("position"),Dt=se=>Math.sign(se)*Math.pow(Math.abs(se),.69);for(let se=0;se<St.count;se++){const le=Dt(St.getX(se)),pe=Dt(St.getY(se)),fe=Dt(St.getZ(se)),be=.013*Math.sin(10*fe+4*le)+.009*Math.cos(9*le-3*fe),Qe=(V0?.248-.094*fe:.435-.047*fe)+be,So=V0?-.122+fe*.198:fe*.368,ts=V0?-.012:.096,[ai,ci]=n0(Be,J+le*((V0?.327:.389)+be),Q+So);St.setXYZ(se,ai,ts+(.5+.5*pe)*(Qe-ts),ci)}ct.computeVertexNormals(),g.push(ct);const Bt=new es,Pt=new l0,Ht=new l0,Gt=new l0,$t=new l0,te=new l0,Kt=new $e;for(let se=0;se<St.count;se+=3){Bt.setFromAttributeAndIndices(St,se,se+1,se+2).getNormal(Pt);const le=-Pt.x*Be.ax-Pt.z*Be.az,pe=Math.floor(2350*Math.sqrt(A)*Bt.getArea()*Math.max(.12,le,.88*Pt.y)+N0());for(let fe=0;fe<pe;fe++){if(Ht.lerpVectors(Bt.a,Bt.b,N0()).lerp(Bt.c,1-Math.sqrt(N0())),Ht.y<(V0?.124:.185))continue;Gt.set(0,1,0),Math.abs(Pt.y)>.94&&Gt.set(1,0,0),Gt.cross(Pt).normalize().applyAxisAngle(Pt,N0()*6.28).addScaledVector(Pt,k(N0,.31,1.03)).normalize(),$t.crossVectors(Gt,Pt).normalize().applyAxisAngle(Gt,k(N0,-.68,.68)),Kt.makeBasis($t,Gt,te.crossVectors($t,Gt));const be=Yt(N0,2).multiplyScalar(k(N0,1.05,1.93)+.55*Math.max(0,Pt.y));be.r*=1.38,be.b*=.71;const[,Qe]=Et(Be,Ht.x,Ht.z),So=Math.min(k(N0,.048,.076),.82*(-1.53-Qe));d.add(Kt.scale(te.set(1.18*So,So,So)).setPosition(Ht),be)}}}}if(V){const B=vt(24632539),j=new $o(2,2,2,22,8,6).toNonIndexed(),J=j.getAttribute("position"),Q=new l0,$=new l0;for(let h0=0;h0<J.count;h0++){Q.fromBufferAttribute(J,h0),$.copy(Q).clampScalar(-.73,.73),Q.sub($).setLength(.27).add($);const{x:D0,y:Z0,z:V0}=Q,g0=.36+(1.22-.032*D0+.047*Math.sin(6*D0+1.8*V0)+.026*Math.sin(14*D0-3*V0)-.36)*(.5+.5*Z0),A0=ee.smoothstep(g0,.515,.695),C0=1.172+.202*V0+A0*(.043*V0-.036+.018*Math.sin(9*D0+4*Z0)),[T0,P0]=n0(Vt,-5.55+1.285*D0,C0);J.setXYZ(h0,T0,g0,P0)}j.computeVertexNormals(),g.push(j);const i0=new es,s0=new l0;for(let h0=0;h0<J.count;h0+=3){i0.setFromAttributeAndIndices(J,h0,h0+1,h0+2).getNormal(s0);const Z0=-s0.x*Vt.cx-s0.z*Vt.cz<-.6?320:1900,V0=Math.floor(Z0*i0.getArea()*Math.sqrt(A)+B());for(let I0=0;I0<V0;I0++){if(Q.lerpVectors(i0.a,i0.b,B()).lerp(i0.c,1-Math.sqrt(B())),Q.y<.528)continue;const g0=Yt(B,2).multiplyScalar(k(B,.63,1.31)+.26*s0.y);g0.b*=.76;const A0=k(B,.042,.074)*ee.smoothstep(Q.y,.52,.61);_t(d,Q.x,Q.y,Q.z,k(B,.24,2.58),B()*6.28,B()*6.28,A0,g0)}}const a0=vt(28002463),k0=vt(24552463);for(const h0 of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[D0,Z0]=n0(Vt,h0,1.56),[V0,I0]=n0(Vt,h0+.026,1.48);T(D0,.364,Z0,V0,1.018,I0,.016,.009);for(let g0=0;g0<5;g0++){const[A0,C0]=n0(Vt,h0+k(a0,-.145,.114),k(a0,1.34,1.56)),T0=k(a0,1.23,1.446);T(V0,1.018,I0,A0,T0,C0,.006,.002);for(let P0=0;P0<Math.round(31*A);P0++){const B0=Math.sqrt(k0());_t(l,V0+B0*(A0-V0),1.018+B0*(T0-1.018),I0+B0*(C0-I0),k(k0,.2,2.41),P0*2.4,k0()*6,k(k0,.041,.079),Yt(k0,2))}if(g0===1||g0===4)for(let P0=0;P0<4;P0++)_t(m,A0,T0,C0,a0()*6,P0*2.4,a0()*6,k(a0,.014,.024),new Tt(.37,.49,.85))}}}if(K){const B=vt(24642265),j=vt(25392464),J=new $o(2,2,2,30,7,6).toNonIndexed(),Q=J.getAttribute("position"),$=new l0,i0=new l0,s0=g0=>.438+.43*Math.exp(-(((g0+6.07)/.684)**2))+.391*Math.exp(-(((g0+4.61)/.505)**2))+.078*Math.sin(5*g0-1.58);for(let g0=0;g0<Q.count;g0++){$.fromBufferAttribute(Q,g0),i0.copy($).clampScalar(-.62,.62),$.sub(i0).setLength(.38).add(i0);const{x:A0,y:C0,z:T0}=$,P0=-5.635+1.96*A0,B0=s0(P0)+.041*Math.sin(8*P0+3*T0)+.019*Math.cos(13*P0-7*T0),H0=-.013+(.5+.5*C0)*(B0+.013),mt=-1.363+.294*T0+.048*Math.sin(4*P0+C0)+.023*Math.sin(10*P0+4*C0)-.04*C0*C0,[et,it]=n0(Vt,P0,mt);Q.setXYZ(g0,et,H0,it)}J.computeVertexNormals(),g.push(J);const a0=new es,k0=new l0,h0=new l0,D0=new l0,Z0=new l0,V0=new $e;for(let g0=0;g0<Q.count;g0+=3){a0.setFromAttributeAndIndices(Q,g0,g0+1,g0+2).getNormal(k0);const A0=k0.x*Vt.cx+k0.z*Vt.cz,C0=1730*Math.max(.125,A0,.86*k0.y),T0=Math.floor(a0.getArea()*C0*Math.sqrt(A)+j());for(let P0=0;P0<T0;P0++){if($.lerpVectors(a0.a,a0.b,j()).lerp(a0.c,1-Math.sqrt(j())),$.y<.128)continue;h0.set(0,1,0),Math.abs(k0.y)>.94&&h0.set(1,0,0),h0.cross(k0).normalize().applyAxisAngle(k0,j()*6.28).addScaledVector(k0,k(j,.29,1.19)).normalize(),D0.crossVectors(h0,k0).normalize().applyAxisAngle(h0,k(j,-.68,.68)),V0.makeBasis(D0,h0,Z0.crossVectors(D0,h0));const B0=k(j,.056,.092),H0=Yt(j,2).multiplyScalar(k(j,.85,1.57)+.43*k0.y);H0.b*=.81,d.add(V0.scale(Z0.set(1.18*B0,B0,B0)).setPosition($),H0)}}const I0=vt(22652464);for(const g0 of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[A0,C0]=n0(Vt,g0,-1.402),[T0,P0]=n0(Vt,g0+.023,-1.264),B0=.67*s0(g0);T(A0,-.012,C0,T0,B0,P0,.014,.008);for(let H0=0;H0<5;H0++){const mt=g0+k(B,-.17,.16),[et,it]=n0(Vt,mt,k(B,-1.325,-1.018)),U0=s0(mt)+k(B,.02,.168);T(T0,B0,P0,et,U0,it,.006,.002);for(let N0=0;N0<Math.round(24*A);N0++){const ct=Math.sqrt(I0());_t(l,T0+ct*(et-T0),B0+ct*(U0-B0),P0+ct*(it-P0),k(I0,.18,2.24),N0*2.4,I0()*6,k(I0,.046,.085),Yt(I0,2).multiplyScalar(k(I0,.91,1.57)))}if(H0===1||H0===4)for(let N0=0;N0<5;N0++)_t(m,et,U0,it,B()*6,N0*2.4,B()*6,k(B,.014,.025),new Tt(.75,k(B,.059,.153),.034))}}}const X=(B,j=M)=>{const J=new g1(B.map(([D0,Z0,V0])=>{const[I0,g0]=n0(wt,D0,Z0);return new l0(I0,V0,g0)})),Q=J.getLength(),$=B.length*3,i0=10,s0=new i1(J,$,1,i0),a0=s0.getAttribute("position"),k0=s0.getAttribute("normal"),h0=new l0;for(let D0=0;D0<=$;D0++){const Z0=D0/$;J.getPointAt(Z0,h0);const V0=J.getUtoTmapping(Z0,Z0*Q)*(B.length-1),I0=Math.min(B.length-2,Math.floor(V0)),g0=ee.lerp(B[I0][3],B[I0+1][3],V0-I0);for(let A0=0;A0<=i0;A0++){const C0=D0*(i0+1)+A0,T0=g0*(1+.075*Math.sin(6*Math.PI*A0/i0+3*Z0));a0.setXYZ(C0,h0.x+T0*k0.getX(C0),h0.y+T0*k0.getY(C0),h0.z+T0*k0.getZ(C0))}}return j.push(s0),J},t0=[],u0=B=>X(B.map(([j,J,Q,$])=>{const[i0,s0]=Et(wt,y0+j,rt+J);return[i0,s0,Q,$]}),t0);u0([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const Z=[],f0=(B,j,J,Q)=>{const $=new Lo(1,1),i0=$.getAttribute("position");for(let s0=0;s0<i0.count;s0++){const a0=i0.getX(s0),k0=i0.getZ(s0),h0=i0.getY(s0),D0=Q*(1+.08*Math.sin(5*a0+3*k0+12*B)+.06*Math.cos(6*k0-4*h0));i0.setXYZ(s0,y0+B+a0*D0,J+h0*D0*1.25,rt+j+k0*D0)}Z.push($),g.push($)};f0(.013,.014,1.83,.175);const p0=vt(23422540);for(let B=0;B<7;B++){const j=B*2.4,J=Math.sin(j),Q=Math.cos(j);B<3&&u0([[0,.006,.228,.028],[J*.075,Q*.075,.119,.026],[J*.125,Q*.125,.067,.009]]);const $=k(p0,1.42,1.68);u0([[.014,.01,1.01+B*.018,.033],[J*.148,Q*.148,1.18+B*.024,.021],[J*.32,Q*.32,$,.008]]),f0(J*.302,Q*.302,$+.106,.127+.01*Math.cos(3*j))}const x0=new Lo(1,5).getAttribute("position");for(let B=0;B<x0.count;B++){const j=x0.getX(B),J=x0.getY(B),Q=x0.getZ(B),$=.475+.024*Math.sin(10*j+4*Q)+.017*Math.cos(13*Q-7*J)+.03*J;x0.setXYZ(B,y0+j*$,1.71+J*$*.91,rt+Q*$)}const S0=new es,z0=new l0,F0=new l0,W0=Math.min(1,Math.sqrt(.5/A)),X0=new l0,st=new l0;for(let B=0;B<Math.round(650*A);B++){const j=3*Math.floor(p0()*x0.count/3);X0.fromBufferAttribute(x0,j).lerp(st.fromBufferAttribute(x0,j+1),p0()),X0.lerp(st.fromBufferAttribute(x0,j+2),1-Math.sqrt(p0()));const J=Math.atan2(X0.x-y0,X0.z-rt),Q=Math.acos(ee.clamp((X0.y-1.71)/.48,-1,1)),$=X0.clone().add(new l0(X0.x-y0,X0.y-1.71,X0.z-rt).normalize().multiplyScalar(k(p0,.044,.103)));let i0=1/0;for(const s0 of Z){const a0=s0.getAttribute("position");for(let k0=0;k0<a0.count;k0+=3){S0.setFromAttributeAndIndices(a0,k0,k0+1,k0+2).closestPointToPoint($,z0);const h0=z0.distanceToSquared($);h0<i0&&(i0=h0,F0.copy(z0))}}$.sub(F0).clampLength(0,.142).add(F0),T(F0.x,F0.y,F0.z,$.x,$.y,$.z,.0035,.0016,t0);for(let s0=0;s0<4;s0++){st.lerpVectors(F0,$,(s0+1)/4);const a0=Yt(p0,2).multiplyScalar(k(p0,.61,1.44));a0.r*=1.38,_t(l,st.x,st.y,st.z,Q*.4+k(p0,-1.02,1.02),J+k(p0,-1.1,1.1),p0()*6.28,k(p0,.056,.091)*W0,a0)}}const Y=vt(2538);for(let B=0;B<22;B++){const j=2.45-B*.228,[J,Q]=n0(wt,-2.49+.01*j,j),$=k(Y,.275,.33);T(J,0,Q,J,$,Q,.022,.012,M),C(J,$,Q,.166,91,1,d,.061,void 0,Y);const[i0,s0]=n0(wt,-3.18+.01*j,j);T(i0,0,s0,i0,.145,s0,.014,.007,M),C(i0,k(Y,.135,.235),s0,.17,48,1,l,.081,void 0,Y)}const d0=vt(22032),[L0,Q0]=n0(wt,-2.96,.36);for(let B=0;B<8;B++){const j=k(d0,-3.05,-2.82),J=.045+B*.084,[Q,$]=n0(wt,j,J),i0=k(d0,.68,.85)-.28*Math.abs(J-.38);T(L0,0,Q0,Q,i0,$,.017,.006,M);for(let s0=0;s0<3;s0++){const a0=.33+s0*.23,[k0,h0]=n0(wt,j+k(d0,-.055,.078),J+k(d0,-.045,.045)),D0=i0*a0+.105;T(L0+(Q-L0)*a0,i0*a0,Q0+($-Q0)*a0,k0,D0,h0,.006,.002,M),C(k0,D0,h0,k(d0,.112,.156),52,s0===2?2:1,l,.084,void 0,Y)}}{((Q,$,i0,s0,a0)=>{for(let k0=0;k0<a0*A;k0++){const h0=y()*$,Z0=(y()<.5?-1:1)*(i0-.03-Math.pow(y(),3)*.4),V0=Q.ox+Q.ax*h0+Q.cx*Z0,I0=Q.oz+Q.az*h0+Q.cz*Z0;y()<.62?_t(w,V0,s0+.006,I0,-Math.PI/2+k(y,-.45,.45),y()*6.3,k(y,-.3,.3),k(y,.04,.065),hs(y).multiplyScalar(k(y,.85,1.25))):_t(v,V0,s0+.012,I0,-Math.PI/2+k(y,-.6,.6),y()*6.3,k(y,-.6,.6),k(y,.07,.11),new Tt(k(y,.42,.58),k(y,.28,.38),k(y,.1,.16)))}})(Ge,ro,ve,Jt,64);const j=vt(60613);((Q,$,i0,s0,a0,k0)=>{for(let h0=0;h0<k0;h0++){const D0=k(j,$,i0),V0=(h0%2===0?-1:1)*(s0-k(j,.28,.8)),I0=Math.round(k(j,7,15));for(let g0=0;g0<I0;g0++){const A0=Math.pow(j(),.7)*k(j,.16,.32),C0=j()*Math.PI*2,T0=D0+Math.cos(C0)*A0*1.6,P0=Math.max(-s0+.22,Math.min(s0-.22,V0+Math.sin(C0)*A0)),B0=Q.ox+Q.ax*T0+Q.cx*P0,H0=Q.oz+Q.az*T0+Q.cz*P0;if(j()<.72)_t(w,B0,a0+.006+g0*4e-4,H0,-Math.PI/2+k(j,-.3,.3),j()*6.3,k(j,-.25,.25),k(j,.075,.11),hs(j).multiplyScalar(k(j,1,1.3)));else{const et=j()<.5?new Tt(k(j,.5,.62),k(j,.33,.42),k(j,.1,.15)):new Tt(k(j,.32,.42),k(j,.2,.26),k(j,.08,.12));_t(v,B0,a0+.02,H0,-Math.PI/2+k(j,-.7,.7),j()*6.3,k(j,-.9,.9),k(j,.11,.16),et)}}}})(Ge,1,ro-.3,ve,Jt,3)}for(const B of o.climbers){const j=B.q[0]-B.p[0],J=B.q[1]-B.p[1],Q=Math.hypot(j,J);if(Q<1)continue;const $=j/Q,i0=J/Q,[s0,a0]=Eo(...B.p),k0=s0>29&&s0<29.6&&a0<-1.7&&a0>-2.1,h0=s0>8&&s0<26.1&&Math.abs(a0)<2.3||k0?q0():void 0,[D0,Z0]=Et(wt,...B.p),V0=Math.hypot(D0+3.384,Z0-2.459)<.05&&Math.abs(Q-17.1)<.05&&Math.abs(B.top-1.95)<.01,[I0,g0]=Et(Be,...B.p),A0=Math.abs(I0-1.205)<.02&&Math.abs(g0+1.261)<.02,C0=Math.max(1,Math.floor(Q/3.2));for(let T0=0;T0<C0;T0++){if(c()>.8&&B.base===void 0)continue;const P0=(T0+.5)*(Q/C0)+(B.base===void 0?k(c,-.6,.6):0),B0=B.base===void 0?k(c,1.4,2.6):Q,H0=B.p[0]+$*(B.stemAt??P0)+B.n[0]*.12,mt=B.p[1]+i0*(B.stemAt??P0)+B.n[1]*.12;if(s(H0,mt,.05))continue;const et=V0&&T0===0?q0():void 0,it=0;T(H0-B.n[0]*.06,it,mt-B.n[1]*.06,H0-B.n[0]*.04,B.top*.7,mt-B.n[1]*.04,.045,.028);for(let N0=0;N0<2;N0++){const ct=k(c,-.5,.5);c(),T(H0-B.n[0]*.04,B.top*.45,mt-B.n[1]*.04,H0+$*ct-B.n[0]*.03,B.top-k(c,.3,.6),mt+i0*ct-B.n[1]*.03,.018,.01)}const U0=Math.round(B0*62*A);for(let N0=0;N0<U0;N0++){const ct=k(c,-.5,.5)*B0,St=Math.pow(c(),.7),Dt=B.top+.2-St*(B.base===void 0?Math.min(2.4,B.top*.85):B.top-B.base)*(.55+.45*Math.cos(ct*1.4));if(Dt<.25)continue;const Bt=.08+k(c,0,.3)*(1-St*.6)+(Dt>B.top-.25?k(c,-.35,.05):0),Pt=k(c,.14,.26),Ht=c(),Gt=Math.round(k(c,14,26)),$t=hs(c);Ht<.25&&$t.setRGB(k(c,.42,.55),k(c,.01,.03),k(c,.08,.14));for(let te=0;te<Gt+14;te++){const Kt=k(c,-1,1)*Pt,se=k(c,-1,.6)*Pt,le=k(c,-.4,1)*Pt,pe=B.p[0]+$*(P0+ct+Kt)+B.n[0]*(Bt+le),fe=Dt+se,be=B.p[1]+i0*(P0+ct+Kt)+B.n[1]*(Bt+le);if(fe<.15||s(pe,be,-.05)&&fe<2)continue;const Qe=A0&&Et(Be,pe,be)[0]<1.99?Oo([l.mats,l.cols,h.mats,h.cols]):void 0;if(te<Gt){const So=$t.clone().multiplyScalar(k(c,.8,1.15));_t(h,pe,fe,be,c()*6,c()*6,c()*6,k(c,.045,.07),So)}else _t(l,pe,fe,be,c()*6,c()*6,c()*6,k(c,.08,.12),Yt(c,1));Qe==null||Qe()}}for(const N0 of[1.2,2,2.8]){if(B.base!==void 0||N0>B.top-.15||N0<it+.3)continue;const ct=B.p[0]+$*P0+B.n[0]*.035,St=B.p[1]+i0*P0+B.n[1]*.035;z.obox(ct,St,$,i0,B0+.4,.008,N0-.004,N0+.004)}et==null||et(),q.push({x:H0,z:mt,kind:"cicada"})}if(V0){const T0=vt(2203),P0=vt(22033),B0=(H0,mt,et=!1)=>{const it=X(H0.map(([U0,N0],ct)=>{const[St,Dt]=Et(wt,B.p[0]+$*U0+B.n[0]*.094,B.p[1]+i0*U0+B.n[1]*.094);return[St,Dt,N0,mt*.77**ct]}));for(let U0=1;U0<H0.length;U0++)if(!(H0[U0][1]<.9))for(let N0=0;N0<4;N0++){const ct=it.getPoint((U0-1+(N0+.85)/4)/(H0.length-1)),St=(N0%2?-1:1)*k(P0,.065,.19),Dt=k(P0,.032,.125),Bt=ct.clone().add(new l0($*St+B.n[0]*Dt,k(P0,-.14,.09),i0*St+B.n[1]*Dt));T(ct.x,ct.y,ct.z,Bt.x,Bt.y,Bt.z,.004,.0015,M);for(let Pt=0;Pt<Math.round(17*A);Pt++){const{x:Ht,y:Gt,z:$t}=ct.clone().lerp(Bt,T0());et&&Pt%5===0&&_t(h,Ht,Gt,$t,T0()*6,T0()*6,T0()*6,.063,hs(T0)),_t(l,Ht,Gt,$t,k(T0,.2,2.9),T0()*6.28,T0()*6.28,k(T0,.082,.153),Yt(T0,1).multiplyScalar(k(T0,.4,.95)))}}};B0([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),B0([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),B0([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),B0([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),B0([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),B0([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),B0([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),B0([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),B0([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),B0([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),B0([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}h0==null||h0()}const pt=(B,j,J,Q,$)=>{if(s(B,j,.3))return;const i0=vt(Math.round(B*1009+j*1709)),s0=vt(Math.round(j*1777+B*379)),a0=new l0(B+k(i0,-.14,.14),J*.49,j+k(i0,-.14,.14));T(B,0,j,a0.x,a0.y,a0.z,.16,.11);const k0=$?6:5;for(let h0=0;h0<=k0;h0++){const D0=h0*2*Math.PI/k0+k(i0,-.25,.25),Z0=h0===k0?0:Q*k(i0,.36,.52),V0=new l0(B+Math.cos(D0)*Z0,J*(h0===k0?.87:k(i0,.65,.78)),j+Math.sin(D0)*Z0);T(a0.x,a0.y,a0.z,V0.x,V0.y,V0.z,.084,.043);for(let I0=0;I0<6;I0++){const g0=D0+I0*2.4,A0=Q*k(i0,.11,.27),C0=V0.clone().add(new l0(A0*Math.cos(g0),Q*k(i0,-.025,.21),A0*Math.sin(g0)));T(V0.x,V0.y,V0.z,C0.x,C0.y,C0.z,.034,.012);const T0=Q*k(i0,.14,.21);G(C0.x,C0.y,C0.z,T0*.82,.84);for(let P0=0;P0<18;P0++){const B0=P0*2.4+g0,H0=(P0+.5)/9-1,mt=Math.sqrt(1-H0*H0),et=new l0(Math.cos(B0)*mt,H0*.84,Math.sin(B0)*mt).multiplyScalar(T0),it=C0.clone().addScaledVector(et,.53),U0=C0.clone().add(et);T(C0.x,C0.y,C0.z,U0.x,U0.y,U0.z,.011,.004);for(let N0=0;N0<Math.ceil(6+6*A);N0++){const ct=U0.clone().lerp(it,s0()*.42);_t(l,ct.x,ct.y,ct.z,k(s0,.55,2.25),Math.PI/2-B0+k(s0,-1.35,1.35),k(s0,-.75,.75),k(s0,.1,.18),Yt(s0,I0%3===0?2:0))}}}}E.push({x:B,z:j,r:.3}),q.push({x:B,z:j,kind:"cicada"})},yt=(B,j,J)=>{const Q=B+k(c,-.4,.4),$=j+k(c,-.4,.4);T(B,0,j,Q,J,$,.26,.2,P),T(Q,J-.6,$,Q,J+.15,$,.3,.34,P);const i0=26;for(let s0=0;s0<i0;s0++){const a0=s0%3===0,k0=a0?k(c,.35,.75):k(c,-.45,.1),h0=s0*2.399+c()*.25;_t(r,Q,J+(a0?.12:0),$,k0,h0,k(c,-.15,.15),(a0?.75:1)*k(c,.9,1.15),Yt(c,2))}E.push({x:B,z:j,r:.35})},$0=(B,j,J)=>{T(B,0,j,B,J*.3,j,.12,.1);const Q=new Po(.06,.5,J-.7,10,6),$=Q.getAttribute("position");for(let s0=0;s0<$.count;s0++){const a0=$.getY(s0)/(J-.7)+.5,k0=Math.sin(Math.min(1,(1-a0)*1.25)*Math.PI*.5)*.5+.04,h0=Math.atan2($.getZ(s0),$.getX(s0)),D0=k0*(.9+.15*Math.sin(h0*5+a0*9));$.setXYZ(s0,Math.cos(h0)*D0,$.getY(s0),Math.sin(h0)*D0)}Q.computeVertexNormals(),Q.translate(B,.7+(J-.7)/2,j),g.push(Q);const i0=Math.round(1700*A);for(let s0=0;s0<i0;s0++){const a0=c(),k0=.6+a0*(J-.6),h0=.55*Math.sin(Math.min(1,(1-a0)*1.25)*Math.PI*.5)*(.85+.25*c())+.05,D0=c()*Math.PI*2;_t(d,B+Math.cos(D0)*h0,k0,j+Math.sin(D0)*h0,k(c,-1.2,0),D0+Math.PI/2,k(c,-.5,.5),k(c,.13,.18),Yt(c,1))}},[at,ut]=n0(wt,-2.93,-.24);if(!s(at,ut,.3)){const B=vt(22031);X([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),X([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const j=vt(22034);for(const J of[-1,1]){const Q=J<0?-.88:.36,$=J<0?2.24:2.56;for(let i0=0;i0<5;i0++){const s0=k(B,-3.05,-2.42),a0=J*(.32+i0*.29),k0=k(B,2.71,3.16),h0=X([[-2.86,Q,$,.033],[(s0-2.86)/2,Q*.45+a0*.55,$+(k0-$)*.37,.021],[s0,a0,k0,.008]]),[D0,Z0]=n0(wt,s0,a0);C(D0,k0,Z0,k(B,.26,.41),162,1,l,.155,void 0,j);const V0=h0.getPoint(.64),[I0,g0]=n0(wt,s0+.115,a0+J*.09),A0=Math.max(2.45,k0-.28);T(V0.x,V0.y,V0.z,I0,A0,g0,.014,.003,M),C(I0,A0,g0,k(B,.124,.195),59,1,l,.14,void 0,j)}}}pt(-149.3,37,4.6,2.6,!0),pt(-147.2,42.8,4.2,2.4,!0),pt(-168.46,11.7,6,3.4,!1),pt(-163,15.9,5.2,3,!1),pt(-175.35,7,4.4,3,!0),pt(-158.37,62.56,4,2.2,!0),pt(-139,47,5,3,!1),pt(-166.5,79.7,4.2,2.4,!0);const ht=q0();yt(-188.4,75.6,9),ht();for(const[B,j,J]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])yt(B,j,J);for(const[B,j,J]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])$0(B,j,J);const lt=(B,j,J)=>{for(let $=0;$<34;$++){const i0=$/34,s0=.15+i0*1.15,a0=new Tt(k(c,.1,.14),k(c,.2,.25),k(c,.15,.19));_t(u,B,.04,j,-s0,$*2.399+c()*.2,0,J*(1.05-i0*.45)*k(c,.9,1.1),a0)}E.push({x:B,z:j,r:.35*J+.2})},bt=(B,j,J=1)=>{for(let Q=0;Q<12;Q++){const $=c()*6.3,i0=k(c,.1,.6);T(B,0,j,B+Math.sin($)*Math.sin(i0)*.5*J,Math.cos(i0)*.5*J,j+Math.cos($)*Math.sin(i0)*.5*J,.012*J,.01*J),_t(u,B+Math.sin($)*Math.sin(i0)*.5*J,Math.cos(i0)*.5*J,j+Math.cos($)*Math.sin(i0)*.5*J,-i0-.2,$,k(c,-.3,.3),k(c,.5,.75)*J,Yt(c,0))}for(let Q=0;Q<4;Q++){const $=B+k(c,-.25,.25),i0=k(c,.85,1.1)*J,s0=j+k(c,-.25,.25);T(B,0,j,$,i0,s0,.009*J,.005*J),_t(m,$,i0,s0,0,c()*6,1.4,.06,new Tt(.8,.28,.03))}E.push({x:B,z:j,r:.4})};yt(-169.9,11.6,5.4),yt(-169.7,28.4,4.3),bt(-178.87,26.5,2.4),bt(-178.15,26.19,2.1),bt(-172.2,28.4),lt(-178,28.1,.75),lt(-183.1,12.5,.9),lt(-169.4,12.2,.7);const Mt=(B,j,J,Q,$,i0,s0=0,a0=0)=>{const k0=Math.hypot(J-B,Q-j),h0=(J-B)/k0,D0=(Q-j)/k0,Z0=new $o(k0-s0,$-.08,i0-.1);if(a0>0){const I0=Z0.getAttribute("position");for(let g0=0;g0<I0.count;g0++)I0.getX(g0)<0&&I0.setX(g0,I0.getX(g0)+a0)}Z0.rotateY(-Math.atan2(D0,h0)),Z0.translate((B+J-s0*h0)/2,($-.08)/2,(j+Q-s0*D0)/2),g.push(Z0);const V0=Math.round(k0*i0*260*A);for(let I0=0;I0<V0;I0++){const g0=k(c,0,k0-s0),A0=c();let C0=k(c,-.5,.5)*i0,T0=k(c,.05,$);A0<.4?T0=$+k(c,-.04,.02):C0=(A0<.7?-.5:.5)*i0+k(c,-.03,.03);const P0=g0<a0?Oo([d.mats,d.cols]):void 0;_t(d,B+h0*g0-D0*C0,T0,j+D0*g0+h0*C0,k(c,-1.5,1.5),c()*6.3,k(c,-1,1),.07*k(c,.8,1.2),Yt(c,1)),P0==null||P0()}for(let I0=.3;I0<k0-s0;I0+=.6)E.push({x:B+h0*I0,z:j+D0*I0,r:i0*.5+.05})};for(const[B,j,J]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const Q=B<=.2?q0(!0):void 0,$=B===3.1?4.75-B:0;Mt(...n0(Vt,B,1.23),...n0(Vt,j,1.23),J,.59,0,$);for(let i0=B+.28;i0<j;i0+=.47){const[s0,a0]=n0(Vt,i0,1.11),k0=i0<B+$?q0(!0):void 0;C(s0,J-.1,a0,.24,95,0,l,.072,{col:()=>new Tt(.36,.45,.84),frac:.24,sc:m,size:.043}),k0==null||k0()}Q==null||Q()}{const B=vt(22862540),j=new $o(2,2,2,27,9,6).toNonIndexed(),J=j.getAttribute("position");for(let H0=0;H0<J.count;H0++){const mt=J.getX(H0),et=J.getY(H0),it=J.getZ(H0),U0=ee.smoothstep(et,.35,1),N0=1-ee.smoothstep(mt,-1,-.74),ct=1.63+1.49*mt+N0*(.093*it*it+.06*U0),St=ee.smoothstep(ct,2.02,3.1),Dt=1.29-.15*N0+.044*Math.sin(ct*5+it)+.024*Math.cos(13*ct-it)-.047*it*it,Bt=ee.lerp(Dt,1.46,St),Pt=et===-1?-.01:.24+(Bt-.24)*(.5+.5*et),Ht=ee.clamp(.235+.2*ct,.425,.835),Gt=1-ee.smoothstep(Pt-Ht,.03,.35),$t=1.284+it*(.235-.042*U0-.046*N0)+.013*Math.sin(9*ct+et),te=ee.lerp($t,1.23+.245*it,St),Kt=ee.lerp(te,.984+.009*Math.sin(13*ct),Gt*Math.max(0,-it)),[se,le]=n0(Vt,ct,Kt);J.setXYZ(H0,se,Pt,le)}j.computeVertexNormals(),g.push(j);const Q=new l0,$=new l0,i0=new l0,s0=new l0,a0=new l0,k0=new l0,h0=new l0,D0=new $e,Z0=new l0,V0=new l0,I0=vt(25402286),g0=vt(22862541),A0=new es(Q,$,i0);for(let H0=0;H0<J.count;H0+=3){Q.fromBufferAttribute(J,H0),$.fromBufferAttribute(J,H0+1),i0.fromBufferAttribute(J,H0+2),A0.getNormal(s0);const mt=-s0.x*Vt.cx-s0.z*Vt.cz,et=-s0.x*Vt.ax-s0.z*Vt.az,it=Math.max(.08,mt,et*1.52,s0.y*.55),U0=Math.floor(685*Math.sqrt(A)*A0.getArea()*it+B());for(let N0=0;N0<U0;N0++){h0.lerpVectors(Q,$,B()).lerp(i0,1-Math.sqrt(B()));const[ct,St]=Et(Vt,h0.x,h0.z);if(h0.y<Math.min(.87,Math.max(.45,.26+.2*ct)))continue;k0.set(0,1,0),Math.abs(s0.y)>.94&&k0.set(1,0,0),k0.cross(s0).normalize().applyAxisAngle(s0,I0()*Math.PI);const Dt=ee.smoothstep(h0.y,.58,1.37),Bt=ee.smoothstep(ct,2.16,3.1),Pt=ee.smoothstep(ct,.31,2.95)*(.36+.64*Dt),Ht=Yt(I0,I0()<.26+.55*Pt?2:1).multiplyScalar((k(I0,.86,1.51)+.28*Dt)*(1+.19*Pt));Ht.r*=1+.28*Dt+.21*Pt,Ht.b*=1-.14*Dt-.17*Pt;for(const Gt of[-1,1]){a0.copy(k0).multiplyScalar(Gt).addScaledVector(s0,k(I0,.27,.83)),a0.y+=k(I0,-.21,.16)+.25*Dt,a0.normalize(),Z0.crossVectors(a0,s0).normalize().applyAxisAngle(a0,k(I0,-.62,.62)),D0.makeBasis(Z0,a0,V0.crossVectors(Z0,a0));const $t=.89*(St-.921);D0.scale(V0.setScalar(Math.min($t,k(I0,.049-.01*Bt,.09-.025*Bt)))).setPosition(h0),d.add(D0,Ht.clone().multiplyScalar(k(I0,.79,1.18)))}if(h0.y>1.01&&St<1.26&&g0()<.031){const Gt=new Tt(.35,.48,.91).multiplyScalar(k(g0,.81,1.13));for(let $t=0;$t<4;$t++)_t(m,h0.x,h0.y,h0.z,g0()*6,$t*2.4,g0()*6,k(g0,.024,.043),Gt)}}}const C0=new $o(2,2,2,20,9,5).toNonIndexed(),T0=C0.getAttribute("position");for(let H0=0;H0<T0.count;H0++){const mt=T0.getX(H0),et=T0.getY(H0),it=T0.getZ(H0),U0=4.033+.941*mt,N0=ee.smoothstep(U0,3.1,3.44),ct=ee.smoothstep(U0,3.77,4.38),St=ct*Math.sin(Math.PI*ee.clamp((U0-3.77)/1.31,0,1)),Dt=it*it*ee.smoothstep(et,.48,1),Pt=.588+(1.46+N0*(.029+.019*Math.sin(U0*9+it)-.043*Dt)+St*(.21-.109*Dt+.016*Math.cos(21*U0))-.588)*(.5+.5*et),Ht=ee.smoothstep(Pt,.845,1.22),$t=1.23+(.245+N0*(.009*Math.sin(U0*11+et)-.046*Dt)+St*(.02-.08*et*et))*it+N0*(.042-.018*ct)*(1-Ht),[te,Kt]=n0(Vt,U0,$t);T0.setXYZ(H0,te,Pt,Kt)}C0.computeVertexNormals(),g.push(C0);const P0=vt(22862544),B0=vt(22862555);for(let H0=0;H0<T0.count;H0+=3){A0.setFromAttributeAndIndices(T0,H0,H0+1,H0+2),A0.getNormal(s0);const mt=-s0.x*Vt.cx-s0.z*Vt.cz,et=Math.max(0,mt,s0.y*.36),it=Math.floor(1990*Math.sqrt(A)*A0.getArea()*et+P0());for(let U0=0;U0<it;U0++){h0.lerpVectors(Q,$,P0()).lerp(i0,1-Math.sqrt(P0()));const[N0,ct]=Et(Vt,h0.x,h0.z);if(h0.y<.865)continue;const St=ee.smoothstep(N0,3.82,4.49),Dt=k(P0,.042,.067)+St*k(P0,.009,.032),Bt=Math.min(Dt,.88*(5.02-N0),.88*(ct-.922));if(Bt<.029)continue;k0.set(0,1,0),Math.abs(s0.y)>.94&&k0.set(1,0,0),k0.cross(s0).normalize().applyAxisAngle(s0,P0()*6.28),a0.copy(k0).addScaledVector(s0,k(P0,.36,1.12)),a0.y+=k(P0,-.17,.56),a0.normalize(),Z0.crossVectors(a0,s0).normalize().applyAxisAngle(a0,k(P0,-.58,.58)),D0.makeBasis(Z0,a0,V0.crossVectors(Z0,a0)),D0.scale(V0.setScalar(Bt)).setPosition(h0);const Pt=ee.smoothstep(h0.y,.86,1.45),Ht=ee.smoothstep(N0+.055*Math.sin(18*h0.y),4.13,4.97),Gt=Yt(P0,P0()<.81-.19*St?2:0);Gt.r*=1.31+.19*Pt-.09*St,Gt.b*=.78-.09*Pt+.12*St,Gt.multiplyScalar((k(P0,.94,1.82)+Pt*.42)*(.8+.2*Pt)*(1-.35*Ht)),d.add(D0,Gt),mt>.55&&B0()<St*(.13+.32*Ht)*Pt&&(a0.applyAxisAngle(s0,k(B0,1.45,3.17)),Z0.crossVectors(a0,s0).normalize(),D0.makeBasis(Z0,a0,V0.crossVectors(Z0,a0)),D0.scale(V0.setScalar(Bt*k(B0,.72,.98))).setPosition(h0),d.add(D0,Gt.multiplyScalar(k(B0,1.15,1.45))))}}}for(const B of[-1,1]){const j=n0(je,-.3,B*1.6),J=n0(je,-3.7,B*1.6);Mt(...j,...J,B>0?1.1:.74,.68)}Mt(Zt.x0+.6,Zt.z1-.55,Zt.x1-2.2,Zt.z1-.55,.85,.7),Mt(Zt.x0+.5,Zt.z0+.8,Zt.x0+.5,Zt.z1-2.6,.95,.7),Mt(Zt.x0+1.2,Zt.z0+.5,Zt.x1-3,Zt.z0+.5,.8,.6);{const B=Math.round(9e3*A);for(let j=0;j<B;j++){const J=k(c,Zt.x0+.9,Zt.x1-.3),Q=k(c,Zt.z0+.9,Zt.z1-1);if(Ya(J,Q))continue;const $=new Tt(k(c,.05,.1),k(c,.12,.2),k(c,.025,.045));_t(i,J,0,Q,k(c,-.35,.35),c()*6.3,k(c,-.3,.3),k(c,.06,.11),$)}}for(const B of zc.trees.slice(1)){const[j,J]=B.point;T(j,0,J,j,B.trunk+.54,J,.065,.04),C(j,B.trunk+B.crownHeight/2,J,B.crown/2,960,1,l,.076),E.push({x:j,z:J,r:.15})}for(const B of Ds.cypresses)$0(B.at[0],B.at[1],B.height);for(const B of Ls.planters){const j=B.id===Ds.lamp.bed?q0(!0):void 0,J=(B.o[0]+B.o[1])/2;Mt(...n0(Be,B.s[0],J),...n0(Be,B.s[1],J),B.planting.height,.34);for(let Q=B.s[0]+.2;Q<B.s[1];Q+=.37){const[$,i0]=n0(Be,Q,J),s0=B.id==="elena-south-east-bed-mouth"&&Q<1.8,a0=k(E0,1.14,1.38);C($,s0?a0-.075:a0,i0,s0?.159:.245,126,0,l,.068,{col:()=>new Tt(.85,.15,.025),frac:.12,sc:m,size:.044})}j==null||j()}{const B=vt(23302358),j=vt(23302367),J=new $o(2,2,2,32,10,4).toNonIndexed(),Q=J.getAttribute("position");for(let U0=0;U0<Q.count;U0++){const N0=Q.getX(U0),ct=Q.getY(U0),St=Q.getZ(U0),Dt=1-ee.smoothstep(N0,-1,-.72),Bt=ee.smoothstep(ct,.38,1),Pt=3.51+1.64*N0+Dt*.07*St*St-.035*(1-Dt)*Bt,Gt=.097+(1.28-.94*Dt+.042*Math.cos(6*Pt+St)+.026*Math.sin(15*Pt)-.042*St*St-.097)*(.5+.5*ct),$t=ee.smoothstep(Gt,.16,.39),te=.012*Math.sin(11*Pt+5*ct),Kt=-1.125+.072*St+$t*(.041-.014*Bt+te+St*(.047-.021*Bt-.021*Dt)),[se,le]=n0(Be,Pt,Kt);Q.setXYZ(U0,se,Gt,le)}J.computeVertexNormals(),g.push(J);const $=new es,i0=new l0,s0=new l0;for(let U0=0;U0<Q.count;U0+=3){$.setFromAttributeAndIndices(Q,U0,U0+1,U0+2),$.getNormal(i0);const N0=i0.x*Be.cx+i0.z*Be.cz,ct=Math.max(N0,Math.abs(i0.x*Be.ax+i0.z*Be.az),i0.y,0),St=Math.floor($.getArea()*ct*2130*Math.sqrt(A)+B());for(let Dt=0;Dt<St;Dt++){s0.lerpVectors($.a,$.b,B()).lerp($.c,1-Math.sqrt(B()));const[,Bt]=Et(Be,s0.x,s0.z),Pt=Math.min(k(B,.052,.085),.87*(Bt+1.222),.87*(s0.y-.153));if(Pt<.036)continue;const Ht=Yt(B,B()<.24?2:0).multiplyScalar(k(B,.86,1.53)+.32*s0.y);if(_t(d,s0.x,s0.y,s0.z,k(B,.34,2.57),B()*6.28,B()*6.28,Pt,Ht),s0.y>1.13&&N0>.2&&j()<.012)for(let Gt=0;Gt<4;Gt++)_t(m,s0.x,s0.y,s0.z,j()*6,Gt*2.4,j()*6,.036,new Tt(.87,.081,.018))}}const a0=vt(23302196),k0=Ds.lamp,h0=u.geo.getAttribute("position");for(const[U0,N0,ct]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let St=0;St<46;St++){const[Dt,Bt]=n0(Be,U0+k(a0,-.036,.036),N0+k(a0,-.018,.018)),Pt=k(a0,.54,1.18)*ct;Tn.set(-k(a0,.16,1.08),2.4*St,k(a0,-.3,.3),"YXZ"),Ys.compose(c1.set(Dt,.104,Bt),An.setFromEuler(Tn),Xs.setScalar(Pt));let Ht=!0;for(let Gt=0;Gt<h0.count;Gt++){s0.fromBufferAttribute(h0,Gt).applyMatrix4(Ys);const[$t,te]=Et(Be,s0.x,s0.z),Kt=.094*Pt*Math.abs(h0.getY(Gt));if(te-Kt<-1.239||te+Kt>-.856||Math.hypot($t-k0.s,te-k0.o)<.096+Kt||s0.y-Kt<.168&&($t-Kt<.982||te-Kt<-1.218||te+Kt>-1.032)){Ht=!1;break}}Ht&&u.add(Ys,Yt(a0,2).multiplyScalar(k(a0,.71,1.85)))}const D0=vt(2265067);for(let U0=0;U0<24;U0++){const[N0,ct]=n0(Be,1.143+k(D0,-.012,.012),-1.541+k(D0,-.012,.012)),St=k(D0,.19,1.03);_t(u,N0,-.001,ct,-St,.55+k(D0,-.23,.305),k(D0,-.09,.09),k(D0,.073,.114)+.033*St,Yt(D0,2).multiplyScalar(k(D0,.82,1.68)))}const Z0=(U0,N0,ct)=>{const[St,Dt]=n0(Be,U0,N0);return new l0(St,ct,Dt)},V0=vt(22872330),I0=new l0,g0=(U0,N0,ct,St)=>T(U0.x,U0.y,U0.z,N0.x,N0.y,N0.z,ct,St),A0=[1.848,-1.073,1.288];let C0=Z0(1.88,-1.146,.096);for(const[U0,N0,ct,St]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...A0,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Dt=Z0(U0,N0,ct);g0(C0,Dt,.015,.011),C0=Dt;for(let Bt=0;Bt<4;Bt++){const Pt=U0-St*(1-.45*Bt),Ht=Bt===0?-.963:k(V0,-1.09,-.976),Gt=Z0(Pt,Ht,ct+k(V0,-.075,.156));g0(Dt,Gt,.007,.003);for(let $t=0;$t<Math.round(48*A);$t++)I0.lerpVectors(Dt,Gt,V0()),_t(l,I0.x,I0.y,I0.z,V0()*3,2.4*$t,V0()*6,k(V0,.038,.081),Yt(V0).multiplyScalar(k(V0,.92,1.64)));if(Bt===0&&(ct<.4||ct>1.2))for(let $t=0;$t<9;$t++)I0.lerpVectors(Dt,Gt,k(V0,.7,1)),_t(m,I0.x,I0.y,I0.z,2.4*$t,V0()*6,V0()*6,k(V0,.023,.043),new Tt(.92,k(V0,.035,.14),.012))}}const T0=vt(22872358),P0=(U0,N0,ct,St=1)=>{const Dt=new l0,Bt=new l0,Pt=new l0,Ht=new l0,Gt=new l0,$t=new $e;let te=T0()*Math.PI;for(const[Kt,se,le]of N0){const pe=Z0(Kt,se,le);g0(U0,pe,ct,.76*ct),ct*=.76,Dt.subVectors(pe,U0).normalize();const fe=.011/(A*U0.distanceTo(pe));for(let be=fe*T0();be<1;be+=fe*k(T0,.49,1.69)){I0.lerpVectors(U0,pe,be),te+=k(T0,.88,2.18),Bt.set(0,1,0),Math.abs(Dt.y)>.93&&Bt.set(1,0,0),Bt.cross(Dt).normalize().applyAxisAngle(Dt,te);const Qe=St*k(T0,.039,.067)*(.83+Math.min(.25,55*ct));for(const So of[-1,1]){Pt.copy(Bt).multiplyScalar(So).applyAxisAngle(Dt,k(T0,-.35,.35)),Pt.addScaledVector(Dt,k(T0,.16,.85)),Pt.y+=k(T0,-.24,.42),Pt.normalize(),Ht.crossVectors(Pt,Dt).normalize().applyAxisAngle(Pt,k(T0,-.89,.89)),$t.makeBasis(Ht,Pt,Gt.crossVectors(Ht,Pt)),$t.scale(Gt.setScalar(Qe*k(T0,.72,1.07))).setPosition(I0);const ts=Yt(T0,T0()<.3?2:0).multiplyScalar(k(T0,.79,1.53));l.add($t,ts)}}U0=pe}return U0},B0=P0(Z0(...A0),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),H0=P0(B0,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),mt=P0(B0,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);P0(H0,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),P0(H0,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const et=P0(Z0(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),it=P0(et,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);P0(et,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),P0(et,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),P0(it,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),P0(it,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),P0(it,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),P0(mt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),P0(mt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const B of oa){const[j,J,Q,$]=B;for(let i0=0;i0<3800*A;i0++){const s0=c(),a0=c(),k0=A0=>(1-a0)*(j[A0]+(J[A0]-j[A0])*s0)+a0*($[A0]+(Q[A0]-$[A0])*s0),h0=k0(0),D0=k0(1),Z0=k(c,-.38,.38),V0=c()*6.28,I0=k(c,.035,.076),g0=Yt(c,2);Math.hypot(h0+154.68,D0-61.42)<.445||_t(i,h0,.098,D0,Z0,V0,0,I0,g0)}}{const B=vt(23422539);for(let j=0;j<3;j++){const J=j*2.4;for(let Q=0;Q<5;Q++){const $=J+k(B,-.35,.39),i0=.094+.016*Q+k(B,-.007,.007),s0=new Lo(1,0);s0.scale(k(B,.013,.027),k(B,.007,.014),k(B,.021,.043)),s0.rotateY($+k(B,-.82,.82)),s0.translate(y0+i0*Math.sin($),.095,rt+i0*Math.cos($)),x.push(s0)}}for(let j=0;j<37;j++){const J=B()*Math.PI*2,Q=k(B,.137,.257),$=y0+Q*Math.sin(J),i0=rt+Q*Math.cos(J),s0=B()<.39,a0=Math.floor(k(B,3,8));for(let k0=0;k0<a0;k0++){const h0=s0?new Tt(.29,.19,.058):Yt(B,2),D0=k(B,.022,.047);Tn.set(k(B,.43,1.26),J+k0*2.4,k(B,-.21,.21),"YXZ"),c1.set($+k(B,-.009,.009),.097,i0+k(B,-.009,.009)),Xs.set(D0*k(B,1.55,2.65),D0,D0),i.add(Ys.compose(c1,An.setFromEuler(Tn),Xs),h0.multiplyScalar(k(B,.61,1.32)))}}}for(const B of[-1,1]){const[j,J]=n0(Te,-1.55,B*1.34);for(let i0=0;i0<24;i0++)_t(p,j,Jt+.08,J,-k(E0,.14,.83),i0*2.4,0,k(E0,.65,1.42),Yt(E0,0));const[Q,$]=n0(Te,bo-1.65,B*.83);z.obox(Q,$,1,0,.013,.013,2.82,3.46),C(Q,2.78,$,.36,325,1,l,.075);for(let i0=0;i0<6;i0++){const s0=i0*2.39;for(let a0=0;a0<11;a0++)_t(l,Q+Math.cos(s0)*.22,2.73-a0*.05,$+Math.sin(s0)*.22,2.1,s0+a0,0,.135,Yt(E0,0))}}yt(-122.57,81.95,7.1),pt(-138.07,82.45,4.3,2.2,!0),pt(-142.07,86.45,5.7,3.4,!1),pt(-139.07,98.45,5.5,2.6,!1);for(const[B,j]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])bt(B,j,2.6);Mt(-138.64,90.42,-134.84,98.71,1.44,.8);for(let B=0;B<32;B++){const j=B/32,J=-138.39+j*3.68,Q=90.36+j*8.22;C(J,k(E0,1.27,1.48),Q,k(E0,.21,.32),90,1,l,.085,{col:()=>new Tt(.71,.024,.04),frac:.085,sc:m,size:.057})}Mt(-134.96,98.59,-136.61,99.59,1.42,.66);for(let B=0;B<9;B++)C(-134.95-B*.2,1.37,98.66+B*.12,.235,80,1,l,.08,{col:()=>new Tt(.71,.024,.04),frac:.09,sc:m,size:.055});Mt(-135.95,83.3,-125,82.1,1.15,.65),Mt(-124.9,82.1,-118.3,83.5,1.14,.69),Mt(-118.2,86.22,-117.1,93.57,1.04,.85),Mt(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[B,j]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])bt(B,j,2.38);pt(-112.4,84.9,5.7,3.3,!1),yt(-111.8,89.3,8.7),$0(-115.2,86.8,5.4);const dt=vt(23612202);for(const B of[-1,1]){const j=(s0,a0,k0)=>{const[h0,D0]=n0(wt,He.a0+s0,B*a0);return[h0,gt+k0,D0]},J=j(.58,1.18,0),Q=j(.26,1.09,1.19),$=j(.205,.99,2.28);T(...J,...Q,.031,.019),T(...Q,...$,.019,.013);const i0=B>0?6:3;for(let s0=0;s0<i0;s0++){const a0=.24+.77*s0/(i0-1),k0=B>0&&(s0===2||s0===4||s0===5),h0=j(.095,a0+.08,2.47+dt()*.055),D0=j(-.21,a0,k0?2.74+dt()*.26:2.45+dt()*.12);T(...$,...h0,.01,.007),T(...h0,...D0,.007,.004);const Z0=j(-.25,a0-.08,D0[1]-gt-.16);T(...D0,...Z0,.004,.002);for(const[V0,I0]of[[h0,D0],[D0,Z0]])for(let g0=0;g0<29*A;g0++){const A0=dt(),C0=V0[0]+A0*(I0[0]-V0[0]),T0=V0[1]+A0*(I0[1]-V0[1]),P0=V0[2]+A0*(I0[2]-V0[2]);_t(l,C0,T0,P0,dt()*3,g0*2.4,dt()*6,k(dt,.064,.125),Yt(dt,1).multiplyScalar(k(dt,.78,1.68))),k0&&g0%4===0&&_t(h,C0,T0,P0,dt()*6,dt()*6,dt()*6,.078,hs(dt))}}}const Rt=vt(2361),kt=(B,j,J=.065)=>{const[Q,$]=n0(wt,He.a1-J,B);return[Q,gt+j,$]},qt=kt(-.74,.65),At=kt(-.49,1.06);T(...kt(-1.09,0,.2),...qt,.026,.018),T(...qt,...At,.018,.012);for(const B of[-.96,-.69,-.38,-.16,.31,.72,.94]){const j=kt(B*.78-.13,k(Rt,1.43,1.89)),J=kt(B,k(Rt,1.94,2.24),.1);T(...At,...j,.008,.005),T(...j,...J,.005,.002);for(let Q=0;Q<42*A;Q++){const $=Rt(),i0=j[0]+$*(J[0]-j[0]),s0=j[1]+$*(J[1]-j[1]),a0=j[2]+$*(J[2]-j[2]);_t(l,i0,s0,a0,Rt()*3,Q*2.4,Rt()*6,k(Rt,.055,.098),Yt(Rt,1))}}const Nt=(B,j,J,Q,$,i0,s0)=>{const a0=j<0||B<0,k0=a0?.138:.385,h0=vt(s0),D0=new Lo(1,3),Z0=D0.getAttribute("position"),V0=C0=>Math.sign(C0)*Math.pow(Math.abs(C0),a0?.47:.86),I0=k0+$*.42;for(let C0=0;C0<Z0.count;C0++){const T0=Z0.getX(C0),P0=Z0.getY(C0),B0=Z0.getZ(C0),H0=Math.sin(8*T0+4*P0+12*B0+s0),mt=j+Q*V0(B0),[et,it]=n0(Y0,-B+J*V0(T0)+.0101*mt,mt);Z0.setXYZ(C0,et,I0+$*V0(P0)*(.58+.045*H0),it)}D0.computeVertexNormals(),g.push(D0);const g0=new l0,A0=new l0;for(let C0=0;C0<i0*A;C0++){const T0=3*Math.floor(h0()*Z0.count/3);if(g0.fromBufferAttribute(Z0,T0).lerp(A0.fromBufferAttribute(Z0,T0+1),h0()),g0.lerp(A0.fromBufferAttribute(Z0,T0+2),1-Math.sqrt(h0())),g0.y<(a0?.198:k0+.004))continue;const P0=ee.smoothstep(g0.y,I0,k0+$),B0=Yt(h0,1).multiplyScalar(k(h0,.65,1.28)+.46*P0);a0||B0.multiplyScalar(.68),B0.r*=1.18+.3*P0,_t(d,g0.x,g0.y,g0.z,k(h0,.25,1.82),C0*2.4,h0()*6.28,k(h0,.036,a0?.063:.074),B0)}};Nt(1.128,-1.347,.162,.382,.235,2950,28001),Nt(1.38,-1.128,.205,.161,.224,1820,28002),Nt(1.17,1.27,.16,.22,.13,400,29671),Nt(1.46,1.55,.21,.18,.16,460,29672),Nt(1.23,1.91,.19,.22,.19,510,29673);for(const[B,[j,J,Q,$]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Nt(-1.15,j,Q,J,$,610,21970+B);const ue=vt(2197),we=vt(2799),he=[],Wt=(B,j,J)=>{const[Q,$]=n0(Y0,B+.0101*j,j);return new l0(Q,J,$)},Ot=(B,j,J)=>{T(B.x,B.y,B.z,j.x,j.y,j.z,J?.005:.009,.002,J?b:he);const Q=new l0,$=Math.round((J?16:24)*A);for(let i0=0;i0<$;i0++){Q.lerpVectors(B,j,.09+.91*(i0+1)/$);const s0=J?k(we,.22,1.44):k(we,1.32,2.68),a0=J?k(we,.031,.068):k(we,.075,.148),k0=Yt(we,1).multiplyScalar(k(we,.54,1.26));J?k0.multiply(new Tt(1.74,1.11,1.44)):k0.multiply(new Tt(1.48,1.23,1.06)),_t(J?d:l,Q.x,Q.y,Q.z,s0,2.4*i0,we()*6.28,a0,k0)}};for(let B=0;B<28;B++){const j=-1.53+B*.112,J=Wt(1.15,j,.115),Q=Wt(k(ue,1.1,1.19),j,k(ue,.19,.28));T(J.x,J.y,J.z,Q.x,Q.y,Q.z,.014,.009);for(let $=0;$<6;$++){const i0=Wt(k(ue,1.01,1.3),j+k(ue,-.096,.096),k(ue,.34,.43)+.027*Math.cos(B*.45));Ot(Q,i0,!0)}}const re=B=>X(B.map(([j,J,Q,$])=>{const i0=Wt(j,J,Q),[s0,a0]=Et(wt,i0.x,i0.z);return[s0,a0,Q,$]}),he),Se=[re([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),re([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];re([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),re([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),re([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),re([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const ze=vt(21972799);for(const[B,j]of Se.entries()){const J=B===0?11:31;for(let Q=0;Q<J;Q++){const $=j.getPointAt((B===0?.59:.38)+(B===0?.41:.62)*Q/(J-1)),[i0,s0]=Et(Y0,$.x,$.z),a0=Wt(k(ue,1.38,1.66),s0+k(ue,-.13,.13),$.y+k(ue,-.33,.26));Ot($,a0,!1);const k0=$.clone().lerp(a0,.64);Ot(k0,Wt(i0-.0101*s0-.12,s0+k(ue,-.16,.16),a0.y+.14),!1);const h0=2+Math.floor(4*ze());for(let D0=0;D0<h0;D0++){const Z0=$.clone().lerp(a0,k(ze,.22,.98)),V0=Wt(k(ze,1.26,1.62),s0+k(ze,-.12,.12),Z0.y+k(ze,-.23,.09));Ot(Z0,V0,!1)}}}{const B=N1.walls.find(I0=>I0.id===Ds.sign.wall),[j,J]=B.points,Q=Qt(j,[J[0]-j[0],J[1]-j[1]]),$=(I0,g0,A0)=>{const[C0,T0]=n0(Q,I0,-B.thickness/2-A0);return new l0(C0,g0,T0)},i0=vt(23422286),s0=vt(22862342),a0=(I0,g0,A0,C0,T0)=>{T(I0.x,I0.y,I0.z,g0.x,g0.y,g0.z,A0,C0);const P0=new l0;for(let B0=0;B0<Math.round(T0*A);B0++){P0.lerpVectors(I0,g0,i0());const H0=Yt(i0,1).multiplyScalar(k(i0,.85,1.72));_t(l,P0.x,P0.y,P0.z,k(i0,.44,2.62),B0*2.4,k(i0,-.8,.8),k(i0,.041,.083),H0)}},k0=$(1.76,.064,.29),h0=$(1.65,.52,.139),D0=$(1.71,.93,.115),Z0=$(1.44,1.34,.136);a0(k0,h0,.026,.019,8),a0(h0,D0,.019,.014,16),a0(D0,Z0,.014,.009,25);const V0=[[Z0,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[Z0,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[D0,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[h0,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[I0,g0]of V0){let A0=I0;for(const[C0,[T0,P0]]of g0.entries()){const B0=$(T0,P0,k(i0,.11,.195));a0(A0,B0,.009-.0014*C0,.006-.001*C0,C0===0?19:10);const H0=$(T0+.04,P0+k(i0,-.07,.054),k(i0,.2,.26));a0(B0,H0,.003,.001,12);const mt=P0>1?5:3;for(let et=0;et<mt;et++){const it=A0.clone().lerp(B0,(et+.5)/mt),[U0]=Et(Q,it.x,it.z),N0=$(U0+k(s0,-.035,.075),Math.min(1.51,it.y+k(s0,-.108,.072)),k(s0,.206,.312));a0(it,N0,.003,.001,29)}A0=B0}}for(let I0=0;I0<52;I0++){const g0=$(k(i0,1.42,1.95),.07,k(i0,.255,.36)),A0=$(k(i0,1.16,2.17),k(i0,.24,.56),k(i0,.15,.56));a0(g0,A0,.007,.002,23)}}{const B=vt(228719),j=vt(228759),J=new Lo(1,2),Q=J.getAttribute("position"),$=I0=>Math.sign(I0)*Math.pow(Math.abs(I0),.65);for(let I0=0;I0<Q.count;I0++){const g0=$(Q.getX(I0)),A0=$(Q.getY(I0)),C0=$(Q.getZ(I0)),[T0,P0]=n0(j0,-1.014+.29*g0,-.952+.052*C0),B0=.348-.045*g0+.014*Math.sin(7*g0+3*C0);Q.setXYZ(I0,T0,.052+(.5+.5*A0)*(B0-.052),P0)}J.computeVertexNormals(),g.push(J);for(const[I0,g0]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let A0=0;A0<9;A0++){const[C0,T0]=n0(j0,I0+k(B,-.021,.021),k(B,-.974,-.935)),P0=A0%3-1,[B0,H0]=n0(j0,I0+k(B,-.038,.043),-.948+P0*.047+k(B,-.013,.013)),mt=g0+k(B,-.032,.023)-.022*Math.abs(P0);T(C0,0,T0,B0,mt,H0,.003,.001);for(let et=0;et<3;et++)_t(l,B0,mt,H0,k(B,.46,1.37),A0*1.84+et*2.14,k(B,-.49,.49),k(B,.029,.048),Yt(B,2))}const i0=new es,s0=new l0,a0=new l0,k0=new l0,h0=new l0,D0=new l0,Z0=new $e,V0=vt(228764);for(let I0=0;I0<Q.count;I0+=3){i0.setFromAttributeAndIndices(Q,I0,I0+1,I0+2).getNormal(a0);const g0=-a0.x*j0.cx-a0.z*j0.cz,A0=a0.x*j0.ax+a0.z*j0.az,C0=Math.max(.09,g0,-A0,.87*a0.y),T0=Math.floor(5400*Math.sqrt(A)*i0.getArea()*C0+j());for(let P0=0;P0<T0;P0++){s0.lerpVectors(i0.a,i0.b,j()).lerp(i0.c,1-Math.sqrt(j()));const B0=s0.y<.177;if(B0&&(s0.y<.074||g0<.15))continue;const H0=B0?V0:j;k0.set(0,1,0),Math.abs(a0.y)>.95&&k0.set(1,0,0),k0.cross(a0).normalize().applyAxisAngle(a0,H0()*6.28).addScaledVector(a0,k(H0,.29,.96)).normalize(),h0.crossVectors(k0,a0).normalize().applyAxisAngle(k0,k(H0,-.64,.64)),Z0.makeBasis(h0,k0,D0.crossVectors(h0,k0));const[mt,et]=Et(j0,s0.x,s0.z),it=Math.min(k(H0,.037,.059),.88*(mt+1.356),.88*(-.818-et)),U0=Yt(H0,2).multiplyScalar(k(H0,.65,1.31)+.48*ee.smoothstep(s0.y,.21,.39));U0.r*=1.23,U0.b*=.63,l.add(Z0.scale(D0.setScalar(it)).setPosition(s0),U0)}}}{const B=vt(23582367),j=vt(21962245),J=(g0,A0,C0)=>{const[T0,P0]=n0(j0,g0,A0);return new l0(T0,C0,P0)},Q=g0=>{X(g0.map(([P0,B0,H0,mt])=>{const[et,it]=Et(wt,...n0(j0,P0,B0));return[et,it,H0,mt]}),he);const[A0,C0,T0]=g0[g0.length-1];return J(A0,C0,T0)},$=(g0,A0,C0,T0)=>T(g0.x,g0.y,g0.z,A0.x,A0.y,A0.z,C0,T0,he);Q([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const i0=Q([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),s0=Q([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),a0=Q([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),k0=[[i0,-.862,.51,2.72],[i0,-.96,.73,2.98],[i0,-1.18,.64,3.18],[i0,-1.29,.91,2.92],[i0,-1.33,.37,3.14],[a0,-1.13,1.09,3.22],[a0,-1.39,.82,3.435],[a0,-1.63,.51,3.43],[a0,-1.71,1.1,3.16],[a0,-1.89,.81,3.448],[s0,-1.66,.56,2.81],[s0,-1.93,.42,3.15],[s0,-2.18,.59,3.01],[s0,-2.12,.88,3.31],[s0,-2.02,1.09,2.94],[s0,-1.99,.56,2.76],[i0,-1.21,.65,2.635],[a0,-1.66,.69,3.2],[s0,-1.99,.59,3.3]],h0=new l0;for(const[g0,A0,C0,T0]of k0){const P0=J(A0,C0,T0);$(g0,P0,k(B,.009,.015),.006);for(let B0=0;B0<12;B0++){const H0=B0*2.4+k(B,-.44,.44),mt=k(B,.072,.213),et=g0.clone().lerp(P0,k(B,.26,.98)),it=T0+k(B,-.12,.186),U0=Math.max(Math.min(it,et.y)<2.98?.444:.22,C0+mt*Math.cos(H0)),N0=J(A0+mt*Math.sin(H0),U0,it);$(et,N0,.004,.002);const ct=ee.smoothstep(it,2.68,3.49),St=Math.round(42*A);for(let Dt=0;Dt<St;Dt++){const Bt=Math.sqrt((Dt+j())/St);h0.lerpVectors(et,N0,Bt);const Pt=ct*Bt,Ht=Yt(j,j()<.39+.61*Pt?2:1).multiplyScalar(k(j,.73,1.48)+Pt*1.17);Ht.r*=1.05+.51*Pt,_t(l,h0.x,h0.y,h0.z,k(j,.38,2.65)-.29*Pt,H0+2.4*Dt,j()*6.28,k(j,.05,.091),Ht)}}}const D0=J(-1.64,.36,3.124),Z0=J(-1.48,-.05,3.018),V0=J(-1.454,-.247,2.862);$(a0,D0,.014,.011),$(D0,Z0,.011,.009),$(Z0,V0,.009,.008);const I0=vt(21962248);for(const[g0,A0,C0,T0]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const P0=J(g0,A0,C0);$(V0,P0,.007,.004);for(let B0=0;B0<7;B0++){const H0=2.4*B0,mt=V0.clone().lerp(P0,k(I0,.31,.98)),et=J(g0+T0*Math.cos(H0),A0+.038*Math.sin(H0),C0+k(I0,-.107,.073));$(mt,et,.003,.0015);const it=Math.round(34*A);for(let U0=0;U0<it;U0++){h0.lerpVectors(mt,et,Math.sqrt((U0+I0())/it));const N0=Yt(I0,I0()<.39?2:1).multiplyScalar(k(I0,.73,1.48));_t(l,h0.x,h0.y,h0.z,k(I0,.87,2.73),H0+U0*2.4,I0()*6.28,k(I0,.043,.079),N0)}}}}{const B=vt(21962287),j=vt(22872197),J=(V0,I0,g0)=>{const[A0,C0]=n0(j0,V0,-g0);return new l0(A0,I0,C0)},Q=(V0,I0,g0,A0)=>T(V0.x,V0.y,V0.z,I0.x,I0.y,I0.z,g0,A0),$=J(1.13,.31,.34),i0=J(1.19,1.39,.27),s0=J(1.04,1.67,.236),a0=J(.82,2.08,.268);Q($,i0,.032,.022),Q(i0,s0,.022,.016),Q(s0,a0,.016,.011);const k0=[[a0,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[a0,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[s0,[[.81,1.92],[.69,1.86],[.65,1.61]]],[i0,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[a0,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[a0,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[s0,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[V0,I0]of k0){let g0=V0;for(const[A0,[C0,T0]]of I0.entries()){const P0=J(C0,T0,k(B,.295,.359));Q(g0,P0,.011-.0015*A0,.009-.0014*A0);const B0=T0>2.3?10:4;for(let H0=0;H0<B0;H0++){const mt=g0.clone().lerp(P0,(H0+.5)/B0),et=J(C0+k(B,-.018,.098),T0+k(B,Math.abs(C0)<.46?-.01:-.075,.132),k(B,.326,.459));Q(mt,et,.004,.0018);const it=new l0;for(let N0=0;N0<Math.round(9*A);N0++)it.lerpVectors(mt,et,j()),_t(l,it.x,it.y,it.z,k(j,.42,2.41),N0*2.4,j()*6.28,k(j,.048,.103),Yt(j,1));if(H0%4===0)continue;const U0=hs(j);for(let N0=0;N0<Math.round(13*A);N0++)it.lerpVectors(mt,et,k(j,.42,1)),_t(h,it.x,it.y,it.z,j()*6,j()*6,j()*6,k(j,.027,.059),U0.clone().multiplyScalar(k(j,.65,1.34)))}g0=P0}}const h0=vt(228741),D0=vt(219641),Z0=[[a0,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[a0,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[s0,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[s0,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[a0,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[a0,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[a0,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[V0,I0]of Z0){let g0=V0;for(const[A0,C0]of I0){const T0=J(A0,C0,k(h0,.355,.452));Q(g0,T0,g0===V0?.016:.01,.007);for(let P0=0;P0<8;P0++){const B0=g0.clone().lerp(T0,(P0+.5)/8),[H0]=Et(j0,B0.x,B0.z),mt=k(h0,-.132,.205),et=J(H0+k(h0,-.094,.094),Math.max(Math.abs(H0)<.6?2.56:0,B0.y+mt),k(h0,.367,.592));Q(B0,et,.004,.0015);const it=new l0;for(let U0=0;U0<Math.round(24*A);U0++)it.lerpVectors(B0,et,D0()),_t(l,it.x,it.y,it.z,k(D0,.32,2.7),U0*2.4,D0()*6,k(D0,.046,.091),Yt(D0).multiplyScalar(k(D0,.86,1.72)));if(h0()<.17)for(let U0=0;U0<6;U0++)it.lerpVectors(B0,et,k(D0,.7,1)),_t(h,it.x,it.y,it.z,D0()*6,D0()*6,D0()*6,k(D0,.026,.051),hs(D0))}g0=T0}}}{const B=vt(22872196),j=new Lo(1,7),J=j.getAttribute("position"),Q=g0=>Math.sign(g0)*Math.pow(Math.abs(g0),.58);for(let g0=0;g0<J.count;g0++){const A0=J.getX(g0),C0=J.getY(g0),T0=J.getZ(g0),P0=.014*Math.sin(13*A0+9*T0+8*C0),B0=Q(C0),H0=.068*Math.sin(5*A0+1.7*T0)+.044*Math.cos(8*T0-3*A0),mt=.86+.545*B0+(.5+.5*B0)*H0,et=ee.smoothstep(B0,-.96,-.08),it=ee.smoothstep(mt,.427,.62),U0=it*ee.smoothstep(A0,-.14,.75),N0=1.145+.125*et+Q(A0)*(.47+.111*et+P0-.055*B0*B0)+U0*(.269-.062*B0+.026*Math.cos(8*T0+4*C0)),ct=-.56-.04*et+Q(T0)*(.291+.024*et+P0-.052*B0*B0)-it*(.042+.029*Math.max(0,-T0))-.026*U0,[St,Dt]=n0(j0,N0,ct);J.setXYZ(g0,St,mt,Dt)}j.computeVertexNormals(),g.push(j);const $=new l0,i0=new l0,s0=g0=>{const A0=3*Math.floor(g0()*J.count/3);$.fromBufferAttribute(J,A0).lerp(i0.fromBufferAttribute(J,A0+1),g0()),$.lerp(i0.fromBufferAttribute(J,A0+2),1-Math.sqrt(g0()))};for(let g0=0;g0<Math.round(4900*A);g0++){if(s0(B),$.y<.522)continue;const A0=ee.smoothstep($.y,.34,1.4),C0=Yt(B,2).multiplyScalar(k(B,.75,1.46)+A0*.69);_t(l,$.x,$.y,$.z,k(B,.12,2.36),g0*2.4,B()*6.28,k(B,.052,.082),C0)}const a0=vt(22872143);for(let g0=0;g0<38;g0++){const A0=.783+.835*(g0+a0())/38,C0=.303*ee.smoothstep(A0,1.4,1.61),[T0,P0]=n0(j0,A0,k(a0,-.909,-.849)),[B0,H0]=n0(j0,A0+C0+k(a0,-.07,.117),k(a0,-.995,-.944)),mt=k(a0,.524,.736),et=.471;T(T0,.349,P0,T0,et,P0,.006,.004),T(T0,et,P0,B0,mt,H0,.004,.002);for(let it=0;it<Math.round(37*A);it++){const U0=a0(),N0=Yt(a0,a0()<.44?2:0).multiplyScalar(k(a0,.82,1.51));_t(d,T0+U0*(B0-T0),et+U0*(mt-et),P0+U0*(H0-P0),k(a0,.31,2.24),it*2.4,a0()*6,Math.min(.82*(et+U0*(mt-et)-.425),k(a0,.043,.079)),N0)}}const k0=vt(25402196),h0=vt(21962286);for(let g0=0;g0<340;g0++){s0(h0);const[A0,C0]=Et(j0,$.x,$.z);if($.y<.76||A0>.89||C0>-.51)continue;const[T0,P0]=n0(j0,Math.max(.592,A0-k(h0,.08,.175)),C0-.066),B0=$.y+k(h0,-.018,.131);T($.x,$.y,$.z,T0,B0,P0,.005,.002);for(let H0=0;H0<Math.round(15*A);H0++){const mt=h0();_t(d,$.x+(T0-$.x)*mt,$.y+(B0-$.y)*mt,$.z+(P0-$.z)*mt,k(h0,.27,2.1),H0*2.4,h0()*6,k(h0,.045,.073),Yt(h0,2))}if(g0%2)for(let H0=0;H0<5;H0++)_t(d,T0,B0,P0,h0()*6,H0*2.4,h0()*6,k(h0,.023,.045),Yt(k0,2))}const D0=vt(21962327);for(let g0=0;g0<192;g0++){s0(D0);const[A0,C0]=Et(j0,$.x,$.z);if($.y<.55||C0>-.77&&$.y<1.25)continue;const[T0,P0]=n0(j0,A0+k(D0,-.024,.024),Math.max(-1.023,C0-(C0<-.77?.044:.016))),B0=$.y+k(D0,.012,.061);T($.x,$.y,$.z,T0,B0,P0,.004,.002);const H0=3+Math.floor(D0()*4),mt=C0<-.83&&A0>.89&&B0>.77&&B0<1.24&&(A0>1.58||g0%2===0),et=Math.abs(A0-.85)<.035&&B0>1.3&&B0<1.4&&C0>-.86&&C0<-.68||Math.abs(A0-1.71)<.08&&B0>1.37&&C0>-.8&&C0<-.71;for(let it=0;it<H0;it++){const U0=k(D0,.68,1.25),N0=mt?new Tt(.49*U0,.63*U0,.99*U0):Yt(k0,2).multiplyScalar(U0);et&&N0.setRGB(.42*U0,.56*U0,.95*U0),_t(mt?m:d,T0,B0,P0,k(D0,.15,2.45),it*2.4+g0,D0()*6.28,k(D0,.021,.044),N0)}}const Z0=vt(22872146),V0=new Ri,I0=new es;V0.direction.set(j0.cx,0,j0.cz);for(const[g0,A0]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[C0,T0]=n0(j0,g0+k(Z0,-.036,.051),-1.12);V0.origin.set(C0,A0-.052,T0);let P0=1/0;for(let et=0;et<J.count;et+=3)I0.setFromAttributeAndIndices(J,et,et+1,et+2),V0.intersectTriangle(I0.a,I0.b,I0.c,!1,i0)&&(P0=Math.min(P0,i0.distanceTo(V0.origin)));if(!Number.isFinite(P0))continue;V0.at(P0,$);const[B0,H0]=n0(j0,g0,k(Z0,-1.026,-1.011));T($.x,$.y,$.z,B0,A0,H0,.0038,.002);for(let et=0;et<8;et++){const it=(et+Z0())*.096,U0=Yt(Z0,2).multiplyScalar(k(Z0,.83,1.38));_t(d,$.x+it*(B0-$.x),$.y+it*(A0-$.y),$.z+it*(H0-$.z),k(Z0,.33,2.18),et*2.4,Z0()*6,k(Z0,.029,.046),U0)}const mt=4+Math.floor(4*Z0());for(let et=0;et<mt;et++){const it=2.4*et,U0=.025*Math.sqrt(et/mt),[N0,ct]=n0(j0,g0+U0*Math.cos(it),-1.036),St=A0+U0*Math.sin(it);T(B0,A0,H0,N0,St,ct,.0016,.001);const Dt=k(Z0,.89,1.38);_t(m,N0,St,ct,k(Z0,.69,1.84),k(Z0,-.43,1.44),it,k(Z0,.016,.027),new Tt(.46*Dt,.61*Dt,1.04*Dt))}}}{const B=j0,j=vt(21962287),J=vt(2287591),Q=new Lo(1,4),$=Q.getAttribute("position"),i0=A0=>Math.sign(A0)*Math.pow(Math.abs(A0),.66);for(let A0=0;A0<$.count;A0++){const C0=$.getX(A0),T0=$.getY(A0),P0=$.getZ(A0),B0=.018*Math.sin(7*C0+9*P0+5*T0),H0=1-.24*ee.smoothstep(T0,-.36,.91),[mt,et]=n0(B,-1-.035*T0+i0(C0)*(.251+B0)*H0,-.43+i0(P0)*(.134+B0)*H0);$.setXYZ(A0,mt,.815+i0(T0)*(.462+B0)-.044*C0+.028*P0,et)}Q.computeVertexNormals(),g.push(Q);const s0=Q.getAttribute("normal"),a0=new l0,k0=new l0,h0=new l0,D0=new l0,Z0=new l0,V0=new l0,I0=new $e,g0=new es;for(let A0=0;A0<$.count;A0+=3){g0.setFromAttributeAndIndices($,A0,A0+1,A0+2),h0.fromBufferAttribute(s0,A0);const C0=-h0.x*B.cx-h0.z*B.cz,T0=.18+.82*ee.smoothstep(C0,-.45,.68),P0=Math.floor(g0.getArea()*T0*2950*Math.sqrt(A)+j());for(let B0=0;B0<P0;B0++){if(a0.lerpVectors(g0.a,g0.b,j()).lerp(g0.c,1-Math.sqrt(j())),a0.y<.458)continue;D0.set(0,1,0),Math.abs(h0.y)>.94&&D0.set(1,0,0),D0.cross(h0).normalize().applyAxisAngle(h0,j()*Math.PI);const H0=ee.smoothstep(a0.y+k(j,-.108,.108),.68,1.32),mt=ee.smoothstep(.55*h0.y+.36*C0+k(J,-.42,.42),-.25,.93),et=Yt(j,2).multiplyScalar(k(j,.58,1.12)+.72*mt+.19*H0);et.r*=1.08+.34*mt,et.b*=.61,a0.y>1.17&&j()<.1&&et.setRGB(.37,.13,.036);for(const it of[-1,1]){Z0.copy(D0).multiplyScalar(it).applyAxisAngle(h0,k(J,-.51,.51)).addScaledVector(h0,k(j,.26,1.08)),Z0.y+=k(j,-.27,.31)+.54*H0,Z0.normalize(),V0.crossVectors(Z0,h0).normalize().applyAxisAngle(Z0,k(j,-.78,.78)),I0.makeBasis(V0,Z0,k0.crossVectors(V0,Z0));const U0=k(j,.03,.051+.007*H0)*(.93+.18*mt)*ee.smoothstep(a0.y,.39,.49);I0.scale(k0.set(U0*k(J,.68,1.05),U0,U0)).setPosition(a0),d.add(I0,et.clone().multiplyScalar(k(j,.64,1.26)))}}}}const Ue=[l.build("leaves"),d.build("hedge-leaves"),p.build("big-leaves"),h.build("bougainvillea"),m.build("flowers"),f.build("fan-palms"),r.build("feather-palms"),u.build("blades"),i.build("lawn-tufts"),w.build("fallen-petals"),v.build("dry-leaves"),S.build("herbs"),v0.build("elena-straps")];if(z.vertexCount){const B=new Xt(z.build(),e.ironBlack);B.castShadow=!0,B.receiveShadow=!0,a.add(B)}for(const B of Ue)B&&a.add(B);const xe=(B,j,J)=>{if(!B.length)return;const Q=en(B),$=new Xt(Q,j);$.castShadow=!0,$.receiveShadow=!0,$.name=J,a.add($)};return xe(b,e.bark,"trunks"),M.length&&xe(M,K1(new Tt(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),he.push(...t0),xe(he,K1(new Tt(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),xe(P,e.palmBark,"palm-trunks"),xe(I,e.foliageCore,"hedge-cores"),xe(g,e.foliageCore,"foliage-cores"),xe(x,e.soilMound,"soil-mounds"),{group:a,obstacles:E,emitters:q}}function en(e){const o=[],t=[],s=[],n=[];for(const c of e){const l=(c.index,c),d=o.length/3,p=l.getAttribute("position"),h=l.getAttribute("normal"),m=l.getAttribute("uv");for(let f=0;f<p.count;f++)o.push(p.getX(f),p.getY(f),p.getZ(f)),h?t.push(h.getX(f),h.getY(f),h.getZ(f)):t.push(0,1,0),m?s.push(m.getX(f),m.getY(f)):s.push(0,0);if(l.index)for(let f=0;f<l.index.count;f++)n.push(l.index.getX(f)+d);else for(let f=0;f<p.count;f++)n.push(d+f);c.dispose()}const a=new Vo;return a.setAttribute("position",new Pe(o,3)),a.setAttribute("normal",new Pe(t,3)),a.setAttribute("uv",new Pe(s,2)),a.setIndex(o.length/3>65535?new vr(n,1):new gr(n,1)),a.computeBoundingSphere(),a}let Ze=[],bn=[];function jo(e,o,t,s,n=28){const a=new xr(e.map(([c,l])=>new _e(c,l)),n);return a.translate(o,t,s),a}function sc(e,o,t=0){for(const s of Wo)if(Cs(s,e,o).d<=s.hw+t)return!0;for(const s of co)if(vo(s,e,o,t))return!0;return e>Zt.x0-t&&e<Zt.x1+t&&o>Zt.z0-t&&o<Zt.z1+t}function r3(){const e=[];for(const t of Wo)for(const s of bl(t,t.front))e.push([po(s)]);e.push([po(ye(wt,-2.6,wo+.01,-Ct-.3,Ct+.3))]);for(const{side:t,bays:s}of Bn)for(const n of s)e.push([po(ye(wt,n-rn/2-.04,n+rn/2+.04,t*(Ct+.25),t*(Ct+d1+.12)))]);e.push([po(ye(wt,Ie.a0,Ie.a1,-Ie.hw,Ie.hw))]),e.push([po(ye(wt,He.a0-.01,He.a1+.3,-1.7-.32,He.hw+.32))]),e.push([po(ye(Ge,-1,ro+1.05,-ve-.3,ve+.3))]),e.push([po([[Zt.x0,Zt.z0],[Zt.x1,Zt.z0],[Zt.x1,Zt.z1],[Zt.x0,Zt.z1]])]);for(const t of oa)e.push([po(t)]);e.push([po(Dr)]),e.push([po(ye(x1,-.4,4.55,-.6,.6))]),e.push([po(ye(Te,-1.2,bo+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([po(o)]),e}function po(e){const o=e.map(n=>[n[0],n[1]]),t=o[0],s=o[o.length-1];return(t[0]!==s[0]||t[1]!==s[1])&&o.push([t[0],t[1]]),o}function ar(e,o,t){for(const s of e){if(!We(o,t,s[0]))continue;let n=!1;for(let a=1;a<s.length;a++)We(o,t,s[a])&&(n=!0);if(!n)return!0}return!1}function Qo(e){return(o,t,s,n,a,c,l)=>{const d=(t+s)/2,p=(n+a)/2,h=e.p[0]+e.d[0]*d+e.n[0]*p,m=e.p[1]+e.d[1]*d+e.n[1]*p;o.obox(h,m,e.d[0],e.d[1],Math.abs(s-t),Math.abs(a-n),c,l)}}function i3(e,o,t,s,n,a){const c=(r,u)=>[o.p[0]+o.d[0]*r+o.n[0]*u,o.p[1]+o.d[1]*r+o.n[1]*u],l=c(t,.02),d=c(s,.02),p=c(s,a),h=c(t,a),m=n-a*.38;e.awning.quad([l[0],n,l[1]],[h[0],m,h[1]],[p[0],m,p[1]],[d[0],n,d[1]]),e.awning.quad([h[0],m,h[1]],[h[0],m-.2,h[1]],[p[0],m-.2,p[1]],[p[0],m,p[1]]);const f=Qo(o);for(const r of[t+.05,s-.05])f(e.ironB,r-.01,r+.01,0,a,m-.02,m)}function l3(e,o,t,s,n){const a=Qo(o),c=n/2;ws(e,a,t,.85,s+.1,s+2.15),a(e.timberDark,t-c,t+c,0,.95,s-.12,s);for(const u of[t-c+.1,t,t+c-.1])a(e.timberDark,u-.05,u+.05,0,.85,s-.3,s-.12);a(e.timber,t-c,t+c,.88,.95,s+.95,s+1);for(let u=t-c+.04;u<=t+c-.03;u+=.12)a(e.ironB,u-.009,u+.009,.9,.92,s,s+.95);for(const u of[-1,1]){a(e.timber,t+u*c-.035,t+u*c+.035,0,.95,s+.95,s+1);for(let i=.08;i<.9;i+=.12)a(e.ironB,t+u*c-.009,t+u*c+.009,i-.009,i+.009,s,s+.95)}const l=(u,i)=>[o.p[0]+o.d[0]*u+o.n[0]*i,o.p[1]+o.d[1]*u+o.n[1]*i],d=s+2.55,p=l(t-c-.15,0),h=l(t+c+.15,0),m=l(t+c+.15,1.15),f=l(t-c-.15,1.15),r=Math.hypot(1.15,.42);e.roof.quadUV([f[0],d-.42,f[1]],[m[0],d-.42,m[1]],[h[0],d,h[1]],[p[0],d,p[1]],[0,0],[n+.3,0],[n+.3,r],[0,r]),e.soffit.quad([p[0],d-.05,p[1]],[h[0],d-.05,h[1]],[m[0],d-.46,m[1]],[f[0],d-.46,f[1]]),a(e.terra,t-c-.15,t+c+.15,1.08,1.15,d-.5,d-.42);for(const u of[-1,1])a(e.timberDark,t+u*(c+.05)-.05,t+u*(c+.05)+.05,0,1.05,d-.5,d-.42),a(e.timberDark,t+u*(c+.05)-.04,t+u*(c+.05)+.04,0,.08,d-1.1,d-.42)}function f3(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let s=0;s<4;s++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const t=new v1(e);return t.colorSpace=dc,t.anisotropy=4,It({key:"elena-lion",physical:!0,params:{map:t},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function La(e,o,t,s,n=e.pane){const a=s-.51,[c,l]=n0(o,t,0);for(const d of[-.077,.077])for(const p of[-.077,.077])jt(e.ironB,o,t+d-.006,t+d+.006,p-.006,p+.006,a,a+.245);if(o===wt){Ze.push(jo([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],c,a+.202,l));for(const[m,f]of[[.252,.132],[.28,.084],[.345,.019]])Ze.push(new Zs(f,.004,6,24).rotateX(Math.PI/2).translate(c,a+m,l));const d=ye(o,t-.074,t+.074,-.074,.074);for(let m=0;m<d.length;m++){const[f,r]=d[m],[u,i]=d[(m+1)%d.length];n.quad([f,a,r],[u,a,i],[u,a+.244,i],[f,a+.244,r])}e.ironB.horizontal(ye(o,t-.083,t+.083,-.083,.083),a+.244,!1);let p=ye(o,t-.09,t+.09,-.09,.09),h=a-.012;for(const[m,f]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const r=ye(o,t-m,t+m,-m,m);for(let u=0;u<4;++u){const i=(u+1)%4;e.ironB.quad([p[u][0],h,p[u][1]],[p[i][0],h,p[i][1]],[r[i][0],a-f,r[i][1]],[r[u][0],a-f,r[u][1]])}p=r,h=a-f}e.ironB.horizontal(p,h,!1)}else jt(e.pane,o,t-.074,t+.074,-.074,.074,a,a+.245);jt(e.ironB,o,t-.09,t+.09,-.09,.09,a-.012,a+.01),Ze.push(jo([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],c,a+.245,l)),o===wt?Ze.push(jo([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],c,a-.07,l)):Ze.push(jo([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],c,a-.07,l))}function cr(e,o,t,s,n,a,c,l){const d=[o.d[0]*Math.cos(c)*l+o.n[0]*Math.sin(c),o.d[1]*Math.cos(c)*l+o.n[1]*Math.sin(c)],p=o.p[0]+o.d[0]*t+o.n[0]*.03,h=o.p[1]+o.d[1]*t+o.n[1]*.03,m=p+d[0]*(s/2),f=h+d[1]*(s/2),r=[d[0]*l,d[1]*l];e.timber.obox(m,f,r[0],r[1],s,.035,n,n+.06),e.timber.obox(m,f,r[0],r[1],s,.035,a-.06,a);for(const u of[-1,1])e.timber.obox(m+d[0]*u*(s/2-.025),f+d[1]*u*(s/2-.025),r[0],r[1],.05,.035,n,a);for(let u=n+.08;u<a-.08;u+=.055)e.timber.obox(m,f,r[0],r[1],s-.08,.026,u,u+.035)}function Ao(e,o,t,s,n,a,c,l=e.timber){o(l,t,t+.05,c,c+.035,n,a),o(l,s-.05,s,c,c+.035,n,a),o(l,t,s,c,c+.035,n,n+.06),o(l,t,s,c,c+.035,a-.06,a);for(let p=n+.08;p<a-.08;p+=.055)o(l,t+.04,s-.04,c+.005,c+.035-.004,p,p+.035)}function sa(e,o,t,s,n,a,c,l=!1){const d=s/2+.06,p=.016,h=l?-.005:.01;for(let m=t-d+.05;m<=t+d-.04;m+=.105)o(e.ironG,m-p/2,m+p/2,c-p,c,n-.02,a+.02);for(const m of[n+.05,(n+a)/2,a-.05])o(e.ironG,t-d,t+d,c-p*1.4,c+.004,m-.012,m+.012),o(e.ironG,t-d-.01,t-d+.01,h,c,m-.01,m+.01),o(e.ironG,t+d-.01,t+d+.01,h,c,m-.01,m+.01);if(l)for(const m of[t-d,t+d])o(e.ironG,m-.008,m+.008,c-p,c,n-.02,a+.02);else for(let m=n+.2;m<a-.1;m+=.3)o(e.ironG,t-d-.008,t-d+.008,.02,c,m-.008,m+.008),o(e.ironG,t+d-.008,t+d+.008,.02,c,m-.008,m+.008);o(e.painted,t-d-.08,t+d+.08,0,c+.07,a+.03,a+.1),o(e.painted,t-d-.04,t+d+.04,0,c+.04,a+.1,a+.15),o(e.terra,t-d-.05,t+d+.05,0,c+.05,n-.1,n-.03)}let F1=[];function ei(e,o,t,s){e({obox:(a,c,l,d,p,h,m)=>F1.push([a,c,m,s])},o-.01,o+.01,0,.002,t,t+.01)}function ws(e,o,t,s,n,a){const c=s/2;ei(o,t,n-.11,c+.08);const l=.17;o(e.glass,t-c,t+c,-.02,.006,n,a),o(e.painted,t-c-.12,t-c,0,l,n-.02,a+.12),o(e.painted,t+c,t+c+.12,0,l,n-.02,a+.12),o(e.painted,t-c-.12,t+c+.12,0,l,a,a+.12),o(e.painted,t-c-.17,t+c+.17,0,l-.03,a+.12,a+.17),o(e.timberDark,t-.02,t+.02,0,.02,n,a),o(e.timberDark,t-c,t+c,0,.02,n+(a-n)*.62,n+(a-n)*.62+.04),o(e.terra,t-c-.14,t+c+.14,0,l+.07,n-.06,n),o(e.painted,t-c-.1,t+c+.1,0,l-.02,n-.11,n-.06)}function h3(e,o,t,s,n){const a=s/2,c=2.12,l=n()<.7?e.timber:e.timberDark;o(l,t-a,t+a,-.04,0,0,c);const d=s>1.15?2:1,p=s/d;for(let h=0;h<d;h++){const m=t-a+h*p;for(let f=0;f<3;f++){const r=.18+f*.64;o(l,m+.09,m+p-.09,0,.022,r,r+.52)}o(e.ironB,m+p*(h===0?.85:.15)-.015,m+p*(h===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-a-.09,t-a,-.04,.1,0,c+.09),o(e.timberDark,t+a,t+a+.09,-.04,.1,0,c+.09),o(e.timberDark,t-a-.09,t+a+.09,-.04,.1,c,c+.09),o(e.painted,t-a-.24,t-a-.09,0,.2,0,c+.24),o(e.painted,t+a+.09,t+a+.24,0,.2,0,c+.24),o(e.painted,t-a-.24,t+a+.24,0,.2,c+.09,c+.24),o(e.terra,t-a-.05,t+a+.05,0,.34,0,.11),o(e.ceramic,t+a+.32,t+a+.54,0,.015,1.55,1.72),o(e.coir,t-a+.08,t+a-.08,.36,.86,0,.018),o(e.timberDark,t-a+.06,t+a-.06,.34,.36,0,.02),o(e.painted,t-a-.4,t-a-.32,0,.025,1.18,1.28),o(e.painted,t-a-.385,t-a-.335,0,.012,1.28,2.2),n()<.55&&(o(e.ironG,t+a+.3,t+a+.58,0,.1,1,1.32),ei(o,t+a+.44,1,.13),o(e.ironB,t+a+.34,t+a+.54,.1,.106,1.24,1.26))}function oi(e,o,t,s){o(e.painted,t-.13,t+.13,0,.03,s-.08,s+.08);for(let n=-2;n<=2;n++)o(e.ironB,t-.1,t+.1,0,.035,s+n*.028-.006,s+n*.028+.006)}function nc(e,o,t,s){o(e.painted,t-.045,t+.045,.04,.13,.12,s-.15);for(let n=.6;n<s-.3;n+=1.2)o(e.ironB,t-.06,t+.06,0,.05,n,n+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,s-.22,s-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function si(e,o){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function d3(e,o,t){const s=Qo(o),n=(r,u,i=0)=>[o.p[0]+r*o.d[0]+i*o.n[0],u,o.p[1]+r*o.d[1]+i*o.n[1]],a=t?3.01:3.45,c=t?5.035:4.62,l=.1,d=-.17,p=t?.84:.76,h=t?.11:.98,m=h+p+(t?.3:.18),f=(r,u,i,g=i,x=o.H)=>{e.stucco.quadUV(n(u,g),n(r,i),n(r,x),n(u,x),[o.len-u,g],[o.len-r,i],[o.len-r,x],[o.len-u,x])};f(0,o.len,-.02,-.02,a),f(0,h,a),f(h+p,m,a),f(m+p,o.len,a);for(const r of[h,m]){const u=r+p;e.stucco.quad(n(r,a,d),n(r,a),n(r,c),n(r,c,d)),e.stucco.quad(n(u,a),n(u,a,d),n(u,c,d),n(u,c)),s(e.painted,r,u,d,.018,a-.036,a),e.painted.quad(n(r,a-.036),n(r,a-.036,.018),n(u,a-.036,.018),n(u,a-.036));const i=v=>c+4*l*v*(1-v);for(let v=0;v<12;v++){const S=r+p*v/12,y=r+p*(v+1)/12,z=i(v/12),b=i((v+1)/12);f(S,y,z,b),e.stucco.quad(n(S,z,d),n(S,z),n(y,b),n(y,b,d)),e.timberDark.quad(n(y,c-.04,d),n(S,c-.04,d),n(S,z,d),n(y,b,d))}e.glass.quad(n(u,a,d),n(r,a,d),n(r,c-.04,d),n(u,c-.04,d)),s(e.timberDark,r,u,d,-.08,c-.055,c-.024),e.timberDark.quad(n(r,c-.055,d),n(r,c-.055,-.08),n(u,c-.055,-.08),n(u,c-.055,d));for(const v of[r,u-.032])s(e.timberDark,v,v+.032,d,-.08,a,c-.055);const g=t?.385:.345,x=a+.014,w=c-.059;for(const v of[!1,!0]){const S=!t&&v&&r===h?80*Math.PI/180:0,y=Math.cos(S),z=Math.sin(S),b=v?u-.033-g*y:r+.033,M=-.073+g*z,P=(R,W,L)=>n(b+R*y+L*z,W,M-R*z+L*y),[I,,E]=P(0,0,0),q=Qo({p:[I,E],d:[o.d[0]*y-o.n[0]*z,o.d[1]*y-o.n[1]*z],n:[o.n[0]*y+o.d[0]*z,o.n[1]*y+o.d[1]*z]}),A=v?u-.033:r+.033;for(const R of[x+.12,w-.17])s(e.ironB,A-.011,A+.011,-.092,-.052,R,R+.05);const T=.036,D=(R,W,L,_)=>{q(e.timber,R,W,-.019,.019,L,_),e.timber.quad(P(R,L,-.019),P(R,L,.019),P(W,L,.019),P(W,L,-.019))};D(0,T,x,w),D(g-T,g,x,w);const G=(x+w)/2,C=t?21:11;for(const[R,W]of[[x,x+.05],[G-.03,G+.03],[w-.05,w]])D(T,g-T,R,W);for(const R of[x+.05,G+.03])for(let W=0;W<C;W++){const L=R+.003+W*(t?.0425:.041),_=T,N=g-T;e.timber.quad(P(N,L,.015),P(_,L,.015),P(_,L+.032,-.014),P(N,L+.032,-.014)),e.timberDark.quad(P(_,L,.015),P(N,L,.015),P(N,L+.026,-.014),P(_,L+.026,-.014)),e.timberDark.quad(P(_,L+.026,-.014),P(N,L+.026,-.014),P(N,L+.032,-.014),P(_,L+.032,-.014))}}}}function u3(e,o){const t=Qo(o),s=(w,v,S)=>[o.p[0]+w*o.d[0]+S*o.n[0],v,o.p[1]+w*o.d[1]+S*o.n[1]],n=(w,v,S,y,z,b,M)=>{t(w,v,S,y,z,b,M),w.quad(s(v,b,y),s(v,b,z),s(S,b,z),s(S,b,y))},a=2.96,c=5.16,l=o.len-.095,d=w=>o.len-.126*w,p=(w,v,S)=>{const y=T=>[s(0,T,0),s(o.len,T,0),s(d(.945),T,.945),s(0,T,.945)],[z,b,M,P]=y(v),[I,E,q,A]=y(S);w.quad(z,P,M,b),w.quad(I,E,q,A),w.quad(M,P,A,q),w.quad(P,z,I,A),w.quad(b,M,q,E)};p(e.painted,a-.17,a-.025),p(e.terra,a-.025,a),n(e.timberDark,0,l,.77,.895,c,c+.105),n(e.painted,0,l,.79,.946,c+.105,c+.21),n(e.painted,0,l,.93,.967,c+.116,c+.139);const h=[.19,1.31,2.52,l-.19];for(const w of h){n(e.timber,w-.05,w+.05,.78,.88,a,c-.068);for(const[v,S]of[[-.068,.079],[-.043,.114],[-.018,.15]])n(e.timberDark,w-S,w+S,.763,.895,c+v,c+Math.min(0,v+.025))}const m=(w,v)=>{n(e.timber,w,v,.803,.863,a+.845,a+.89),n(e.timber,w,v,.807,.859,a+.055,a+.09);const S=Math.ceil((v-w)/.115);for(let y=1;y<S;y++){const z=w+(v-w)*y/S;t(e.timberDark,z-.012,z+.012,.818,.848,a+.09,a+.845)}};let f=0;for(const w of h)m(f,w-.05),f=w+.05;m(f,l);const r=.99,u=o.H-.09,i=c+.21,g=w=>s(w*o.len/d(r),u-.085,0),x=w=>s(w,i-.085,r);e.soffit.quad(g(0),x(0),x(d(r)),g(d(r)));for(let w=0;w<17;w++){const v=d(r)/17,S=y=>.038*(1-Math.cos(y*Math.PI/3));for(let y=0;y<6;y++){const z=(w+y/6)*v,b=(w+(y+1)/6)*v,M=S(y),P=S(y+1),I=s(z*o.len/d(r),u+M,0),E=s(b*o.len/d(r),u+P,0),q=s(b,i+P,r),A=s(z,i+M,r);e.eaveClay.quad(I,E,q,A);const T=s(z,i+M-.032,r),D=s(b,i+P-.032,r);e.eaveClay.quad(D,T,A,q),e.painted.quad(x(b),x(z),T,D),!w&&!y&&e.painted.quad(x(z),g(z),I,A),w===16&&y===5&&e.painted.quad(g(b),x(b),q,E)}}}function p3(e,o,t){const s=Qo(o),n=o.len;if(n<2.4)return;const a=Math.max(1,Math.floor((n-.6)/2.7)),c=n/a,l=Tr.some(({facade:p})=>[o.p,o.q].every(([h,m])=>p.some(([f,r])=>Math.hypot(h-f,m-r)<.001))),d=o.H>4.5;for(let p=0;p<a;p++){const h=c*(p+.5),m=t(),f=m<.62&&t()<.55;if(!l&&m<.62?(ws(e,s,h,.8,1,2),f?(Ao(e,s,h-.41,h-.01,1.01,1.99,.03,e.shutterG),Ao(e,s,h+.01,h+.41,1.01,1.99,.03,e.shutterG)):(Ao(e,s,h-.98,h-.56,1.01,1.99,0,e.shutterG),Ao(e,s,h+.56,h+.98,1.01,1.99,0,e.shutterG))):!l&&m<.8&&(ws(e,s,h,.5,1.45,1.95),sa(e,s,h,.5,1.45,1.95,.1)),d&&t()<.85){const r=t()<.5;si(o.p,o.q)||(ws(e,s,h,.8,3.55,4.75),r?(Ao(e,s,h-.98,h-.56,3.56,4.74,0,e.shutterG),Ao(e,s,h+.56,h+.98,3.56,4.74,0,e.shutterG)):(Ao(e,s,h-.41,h-.01,3.56,4.74,.03,e.timber),Ao(e,s,h+.01,h+.41,3.56,4.74,.03,e.timber)))}t()<.3&&oi(e,s,h+.9,.3)}n>3&&t()<.6&&nc(e,s,n-.25,o.H)}function m3(e,o,t,s,n){e.stucco.obox(o,t,1,0,.6,.48,s,s+n),e.painted.obox(o,t,1,0,.7,.58,s+n,s+n+.06);for(const a of[-1,1])e.painted.obox(o+a*.24,t,1,0,.1,.4,s+n+.06,s+n+.3);e.terra.obox(o,t,1,0,.8,.66,s+n+.3,s+n+.36),e.roof.obox(o,t,1,0,.74,.6,s+n+.36,s+n+.44)}function v3(e,o,t,s){ws(e,o,t,.85,s+.1,s+2.15),o(e.painted,t-.85,t+.85,0,.55,s-.1,s),o(e.ironB,t-.85,t+.85,.5,.54,s+.92,s+.96);for(let n=t-.82;n<=t+.83;n+=.11)o(e.ironB,n-.007,n+.007,.515,.53,s,s+.93);o(e.ironB,t-.86,t-.84,0,.54,s+.92,s+.96),o(e.ironB,t+.84,t+.86,0,.54,s+.92,s+.96)}function g3(e,o,t,s,n,a){o(e.ironB,t-.015,t+.015,0,.26,s+.33,s+.36),o(e.ironB,t-.04,t+.04,0,.02,s+.2,s+.42),o(e.lantern,t-.07,t+.07,.17,.31,s,s+.28),o(e.ironB,t-.095,t+.095,.145,.335,s+.28,s+.33),o(e.ironB,t-.05,t+.05,.19,.29,s+.33,s+.38),o(e.ironB,t-.08,t+.08,.16,.32,s-.04,s);const c=a.p[0]+a.d[0]*t+a.n[0]*.24,l=a.p[1]+a.d[1]*t+a.n[1]*.24;n.push({x:c,y:s+.14,z:l,hanging:!1})}function w3(e,o,t,s,n,a){const{at:c,y:l}=L1.lamp,d=l-.12,p=l+.27,h=Qo(o),m=(b,M,P)=>[o.p[0]+o.d[0]*(c+b)+o.n[0]*M,P,o.p[1]+o.d[1]*(c+b)+o.n[1]*M],[f,,r]=m(0,a,d);h(e.ironB,c-.05,c+.05,0,.025,d-.32,d-.035),h(e.ironB,c-.014,c+.014,.022,a+.012,d-.109,d-.085);const u=[[.018,-.29],[a-.16,-.2],[a-.04,-.13],[a,-.16],[a-.025,-.22],[a-.076,-.2],[a-.056,-.17]].map(([b,M])=>new l0(...m(0,b,d+M)));Ze.push(new i1(new g1(u),24,.011,6,!1)),Ze.push(jo([[.016,0],[.025,.015],[.025,.057],[.044,.079]],f,d-.104,r));const i=new Ut,g=(b,M)=>[m(-b,a-b,M),m(b,a-b,M),m(b,a+b,M),m(-b,a+b,M)],x=g(.079,d),w=g(.142,p),v=g(.167,p+.03),S=g(.063,p+.164);for(let b=0;b<4;b++){const M=(b+1)%4;i.quad(x[b],x[M],w[M],w[b]),e.ironB.quad(v[b],v[M],S[M],S[b]);const P=new Gi(new l0(...x[b]),new l0(...w[b]));Ze.push(new i1(P,1,.012,6,!1))}for(const[b,M,P]of[[.092,d-.026,d],[.17,p,p+.03],[.066,p+.164,p+.195]])h(e.ironB,c-b,c+b,a-b,a+b,M,P);Ze.push(jo([[.035,0],[.034,.01],[.013,.026],[0,.04]],f,p+.195,r));const y=new Xt(i.build(),It({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:Co},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));y.name="elena-corner-frost",y.receiveShadow=!0;const z=new Xt(jo([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],f,d,r,12),s.ceramicWhite);z.name="elena-corner-unlit-globe",t.add(y,z),n.push({x:f,y:d+.11,z:r,hanging:!1})}function x3(e,o,t,s){const n=Qo(o),a=o.len;if(a<1.4)return;const c=Math.max(1,Math.floor((a-.6)/2.5)),l=a/c,d=o.H>4.5;for(let p=0;p<c;p++){const h=l*(p+.5),m=t();if(m<.42?(ws(e,n,h,.95,.85,1.95),t()<.6&&(Ao(e,n,h-.46,h-.01,.86,1.94,.008),Ao(e,n,h+.01,h+.46,.86,1.94,.008)),sa(e,n,h,.95,.85,1.95,.26),t()<.5&&oi(e,n,h+.85,.32)):m<.62?h3(e,n,h,t()<.5?1:1.4,t):m<.78&&(ws(e,n,h,.6,1.25,1.85),sa(e,n,h,.6,1.25,1.85,.12)),o.kind==="pool"&&m<.78&&t()<.6&&i3(e,o,h-Math.min(1,l*.42),h+Math.min(1,l*.42),2.45,1.15),d&&o.kind==="pool"&&t()<.5)l3(e,o,h,3.3,Math.min(1.9,l*.8));else if(d){const f=t();if(f<.55){ws(e,n,h,.9,3.55,4.85);const r=rr(t)*1.3+.15,u=rr(t)*1.3+.15;cr(e,o,h-.58,.46,3.55,4.85,Math.PI-r,1),cr(e,o,h+.58,.46,3.55,4.85,u,1)}else f<.75?v3(e,n,h,3.3):f<.85&&(ws(e,n,h,.9,3.55,4.85),Ao(e,n,h-.46,h-.01,3.56,4.84,.06),Ao(e,n,h+.01,h+.46,3.56,4.84,.06))}p%3===1&&t()<.7&&g3(e,n,Math.min(a-.3,h+l*.5),2.25,s,o)}a>3&&t()<.75&&nc(e,n,.25,o.H),a>7&&t()<.5&&nc(e,n,a-.25,o.H)}function rr(e){return e()}function b3(e,o){const t=Qo(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function Vn(e,o,t=1){const n=Math.max(.7,Math.min(2.2,t)),a=(.55+n)*.4,c=o.H-.06,l=(u,i)=>[o.p[0]+o.d[0]*u+o.n[0]*i,o.p[1]+o.d[1]*u+o.n[1]*i],d=l(-.05,.55),p=l(o.len+.05,.55),h=l(o.len+.05,-n),m=l(-.05,-n),f=Math.hypot(.55+n,a);e.roof.quadUV([d[0],c,d[1]],[p[0],c,p[1]],[h[0],c+a,h[1]],[m[0],c+a,m[1]],[0,0],[o.len+.1,0],[o.len+.1,f],[0,f]),e.soffit.quad([p[0],c-.05,p[1]],[d[0],c-.05,d[1]],[m[0],c+a-.05,m[1]],[h[0],c+a-.05,h[1]]),e.soffit.quad([d[0],c-.05,d[1]],[p[0],c-.05,p[1]],[h[0],c+a-.05,h[1]],[m[0],c+a-.05,m[1]]);const r=Qo(o);for(let u=.18;u<o.len-.1;u+=.5)r(e.timberDark,u-.04,u+.04,0,.55-.12,c-.13,c-.05);r(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,c-.12,c-.02),r(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,c-.025,c+.06);{const[u,i]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let g=.1;g<0;g+=.21){const x=new Po(.036,.04,.05,12,1,!1);x.rotateX(Math.PI/2),x.rotateY(Math.atan2(o.n[0],o.n[1])),x.translate(u+o.d[0]*g-o.n[0]*.028,c+.018,i+o.d[1]*g-o.n[1]*.028),bn.push(x)}}r(e.stucco,-.05,o.len+.05,-n-.14,-n+.02,o.H-.1,c+a),r(e.terra,-.06,o.len+.06,-n-.12,-n+.1,c+a-.02,c+a+.07),r(e.terra,-.06,o.len+.06,-n-.08,-n+.06,c+a+.07,c+a+.12);for(const u of[-.05,o.len+.05]){const i=l(u,.55),g=l(u,-n);e.stucco.quad([i[0],c-.05,i[1]],[g[0],c-.05,g[1]],[g[0],c+a-.03,g[1]],[i[0],c-.03,i[1]]),e.stucco.quad([i[0],c-.03,i[1]],[g[0],c+a-.03,g[1]],[g[0],c-.05,g[1]],[i[0],c-.05,i[1]])}}function js(e,o,t,s,n,a,c,l){const d=new Is;d.moveTo(-t,s),d.lineTo(-a,s),d.lineTo(-a,c),d.absarc(0,c,a,Math.PI,0,!0),d.lineTo(a,s),d.lineTo(t,s),d.lineTo(t,n),d.lineTo(-t,n),d.lineTo(-t,s);const p=new Hs(d,{depth:l,bevelEnabled:!1,curveSegments:28}),[h,m]=n0(e,o,0),f=new $e().makeBasis(new l0(e.az,0,-e.ax),new l0(0,1,0),new l0(e.ax,0,e.az));return f.setPosition(h,0,m),p.applyMatrix4(f),p}function jt(e,o,t,s,n,a,c,l){const[d,p]=n0(o,(t+s)/2,(n+a)/2);e.obox(d,p,o.ax,o.az,s-t,a-n,c,l)}function y3(e){const o=new Ut,t=new Mo;t.name="architecture";const s=new Ut,n={stucco:new Ut,painted:new Ut,glass:new Ut,timber:new Ut,timberDark:new Ut,ironG:new Ut,ironB:new Ut,terra:new Ut,eaveClay:new Ut,roof:new Ut,lantern:new Ut,ceramic:new Ut,rubber:new Ut,soffit:new Ut,pane:new Ut,awning:new Ut,shutterG:new Ut,coir:new Ut,hose:new Ut},a=[],c=[],l=[],d=[],p=Qt(Re.origin,Re.along),h=[];Ze=[],bn=[],F1=[];const m=r3();for(const V of m2)m.push([po(V)]);const f=B1.filter(V=>!V.passage||V.passage==="Calle Elena covered walkway").map(V=>[po(V.ring),...V.holes.map(po)]);let r=[];try{r=yc.difference(yc.union(f[0],...f.slice(1)),...m)}catch(V){console.warn("pilot: clipping failed",V),r=f.map(K=>K)}const u=(V,K)=>{for(const X of B1)if(We(V,K,X.ring)){const t0=Fs(X.id)/4294967296;return X.floors>=2?5.75+t0*.5:X.floors===1?3.15+t0*.3:2.6}return 5.9};for(const V of r){const K=V[0];if(Math.abs(fo(K))<1.5)continue;let X=0,t0=0;for(const p0 of K)X+=p0[0],t0+=p0[1];X/=K.length,t0/=K.length;let u0=u(X,t0);if(!We(X,t0,K)){const p0=K[0],x0=K[1];u0=u((p0[0]+x0[0])/2+.01,(p0[1]+x0[1])/2+.01)}n.stucco.seed=Fs(String(X.toFixed(1)))%997/997;const Z=vt(Fs(X.toFixed(1)+"/"+t0.toFixed(1)))()<.62,f0=V.map((p0,x0)=>{const S0=p0.slice(0,-1),z0=fo(S0);return(x0===0?z0>0:z0<0)?S0:S0.slice().reverse()});for(const p0 of f0)for(let x0=0;x0<p0.length;x0++){const S0=p0[x0],z0=p0[(x0+1)%p0.length],F0=z0[0]-S0[0],W0=z0[1]-S0[1],X0=Math.hypot(F0,W0);if(X0<.05)continue;const st=[F0/X0,W0/X0],Y=[st[1],-st[0]],[d0,L0]=Et(Ve,(S0[0]+z0[0])/2,(S0[1]+z0[1])/2),Q0=d0>-2&&d0<32&&Math.abs(L0)<12?s:n.stucco,pt=si(S0,z0);pt?d3(n,{p:S0,d:st,n:Y,len:X0,H:u0},pt==="loggia"):Q0.quad([z0[0],-.02,z0[1]],[S0[0],-.02,S0[1]],[S0[0],u0,S0[1]],[z0[0],u0,z0[1]],0,-.02);const yt=(S0[0]+z0[0])/2+Y[0]*.5,$0=(S0[1]+z0[1])/2+Y[1]*.5;if(v2(yt,$0))continue;let at="back";for(const dt of Wo)Cs(dt,yt,$0).d<dt.front+.6&&(at="lane");yt>Zt.x0&&yt<Zt.x1&&$0>Zt.z0&&$0<Zt.z1&&(at="pool");{const dt=$0>68?Ka:Za,Rt=dt[0]-yt,kt=dt[1]-$0,qt=Math.hypot(Rt,kt);at==="back"&&qt<30&&(Rt*Y[0]+kt*Y[1])/qt>.55&&X0>2.5&&(at="pool")}const ut=vo(co[0],yt,$0,.6)||vo(co[1],yt,$0,.8)||vo(co[3],yt,$0,.8);ut&&(at="back");const lt=Yi(yt,$0)?Oo([...Object.values(n).map(dt=>dt.idx),Ze,bn,c,F1]):void 0,bt={p:S0,q:z0,d:st,n:Y,len:X0,H:u0,kind:at};let Mt=.2;{const dt=(S0[0]+z0[0])/2,Rt=(S0[1]+z0[1])/2;for(;Mt<8&&We(dt-Y[0]*Mt,Rt-Y[1]*Mt,K);)Mt+=.2}if(at==="back"&&!ut&&p0===f0[0]&&X0>2.4){const dt=(S0[0]+z0[0])/2+Y[0]*1.6,Rt=(S0[1]+z0[1])/2+Y[1]*1.6;let qt=dt>Zn.x0-12&&dt<Zn.x1+12&&Rt>Zn.z0-12&&Rt<Zn.z1+12&&!ar(r,dt,Rt);for(const At of co)vo(At,dt,Rt,.6)&&(qt=!1);qt&&p3(n,bt,vt(Fs("b"+S0[0].toFixed(2)+","+S0[1].toFixed(2))))}if(at==="lane"||at==="pool"){const dt=vt(Fs(S0[0].toFixed(2)+","+S0[1].toFixed(2)));x3(n,bt,dt,c),dt()<.35&&X0>2&&l.push({p:S0,q:z0,n:Y,top:Math.min(u0,3.2)})}x0<0||p0!==f0[0]||(Z||at==="lane"||at==="pool"?X0>.8&&Vn(n,bt,Mt/2-.05):pt==="loggia"?u3(n,bt):X0>.3&&b3(n,bt)),lt==null||lt()}if(Z&&Math.abs(fo(K))>28&&We(X,t0,K)){const p0=vt(Fs("ch"+X.toFixed(1))),x0=X+(p0()-.5)*1.5,S0=t0+(p0()-.5)*1.5;We(x0,S0,K)&&m3(n,x0,S0,u0-.1,1.7+p0()*.5)}try{n.painted.horizontal(f0[0],u0,!0,void 0,f0.slice(1))}catch{}}const i=wt,g=6.15,x=wo;n.painted.horizontal(ye(i,0,x,-Ct-.26,Ct+.26),gs,!1),jt(n.stucco,i,0,x,-Ct-.3,Ct+.3,gs,g);const{risers:w,rampLength:v,rampAcross:S}=Ke.level,y=(V,K,X,t0)=>{const u0=ye(i,V,K,X,t0);for(let Z=0;Z<4;Z++){const[f0,p0]=u0[Z],[x0,S0]=u0[(Z+1)%4];n.terra.quad([f0,0,p0],[f0,gt,p0],[x0,gt,S0],[x0,0,S0])}n.terra.horizontal(u0,0,!1)};y(w[2]+.04,x,-Ct,S[0]),y(Ke.level.rampLength,x,S[0],Ct),y(Ie.a0,Ie.a1,-Ie.hw,Ie.hw);const z=gt/w.length;for(let V=0;V<2;V++){const K=w[V];jt(n.painted,i,K,w[V+1],-Ct,S[0],0,(V+1)*z-.03),jt(n.terra,i,K+.04,w[V+1],-Ct,S[0],(V+1)*z-.03,(V+1)*z),jt(n.painted,i,K,K+.04,-Ct,S[0],(V+1)*z-.03,(V+1)*z+.004)}jt(n.painted,i,w[2],w[2]+.04,-Ct,S[0],0,gt+.004);{const V=S[0],K=Ct,X=n0(i,0,V),t0=n0(i,0,K),u0=n0(i,v,V),Z=n0(i,v,K);n.rubber.quad([X[0],.005,X[1]],[t0[0],.005,t0[1]],[Z[0],gt,Z[1]],[u0[0],gt,u0[1]]),n.painted.quad([X[0],0,X[1]],[u0[0],0,u0[1]],[u0[0],gt,u0[1]],[X[0],.005,X[1]])}const b=[];b.push(js(i,-.3,Ct+.3,0,g,Ct-.05,1.72,.3)),b.push(js(i,x-.3,Ct+.3,gt-.01,g,1.15,gt+1.42,.32));for(const[V,K]of[[x-.36,x-.3],[x+.02,x+.08]])for(const X of[-1,1]){const t0=X<0?-Ct:1.15,u0=X<0?-1.15:Ct;jt(n.painted,i,V,K,t0,u0,gt+1.37,gt+1.45),n.painted.horizontal(ye(i,V,K,t0,u0),gt+1.37,!1)}for(const V of[-1,1])jt(n.painted,i,x-.36,x+.08,V*1.15-.04,V*1.15+.04,gt+1.37,gt+1.45);for(const V of[-1,1])jt(n.painted,i,-.36,-.28,V*(Ct-.05),V*(Ct+.3),1.67,1.75);const M=Ie;jt(n.stucco,i,M.a0,M.a1+.3,-M.hw-.3,-M.hw,0,3.4);const P=(V,K,X,t0,u0,Z,f0)=>{const p0=u0>0?Math.min(X,M.a1-.205):X;jt(V,i,K,p0,M.hw-u0,M.hw-t0,Z,f0),Z>0&&V.horizontal(ye(i,K,p0,M.hw-u0,M.hw-t0),Z,!1)},I=.165;P(n.stucco,M.a0,M.a1+.3,-.3,-I,0,3.4);let E=M.a0;for(const[V,K,X,t0]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const u0=V-K,Z=V+K;P(n.stucco,E,u0,-I,0,0,3.4),P(n.terra,u0,Z,-I,0,0,gt+.04);const f0=new Is;f0.moveTo(-K,X),f0.quadraticCurveTo(0,X+2*t0,K,X),f0.lineTo(K,3.4),f0.lineTo(-K,3.4),f0.closePath();const p0=new Hs(f0,{depth:I,bevelEnabled:!1,curveSegments:16}),[x0,S0]=n0(i,V,M.hw);p0.applyMatrix4(new $e().makeBasis(new l0(i.ax,0,i.az),new l0(0,1,0),new l0(i.cx,0,i.cz)).setPosition(x0,0,S0)),b.push(p0);for(let z0=0;z0<8;z0++){const F0=1.38+.084*z0;P(n.ceramic,V-.04,V+.04,-I,-I+.012,F0,F0+.081)}E=Z}P(n.painted,11.4,12.16,0,.07,2.52,2.63),P(n.painted,11.36,12.17,0,.1,2.63,2.68),P(n.stucco,E,12.33,-I,0,0,3.4),P(n.stucco,12.71,M.a1+.3,-I,0,0,3.4),P(n.stucco,12.33,12.71,-I,0,0,.82),P(n.stucco,12.33,12.71,-I,0,2.46,3.4),P(n.timberDark,12.33,12.71,-I,-.12,.82,2.46),sa(n,P,12.52,.38,.85,2.43,.095,!0);const q=On.opening/2+On.pierWidth/2,A=.075,T=q-On.pierWidth/2,D=(T+A)/2,G=gt+2,C=G-gt-.06,R=C/2,W=M.a1;for(const V of[-q,0,q]){const K=V===0?A:On.pierWidth/2;jt(n.painted,i,W-.13,W+.13,V-K,V+K,gt,G),jt(n.painted,i,W-.17,W+.17,V-K-.04,V+K+.04,G-.055,G)}const L=(V,K,X,t0,u0,Z)=>{const f0=p0=>{const x0=Math.abs(p0),S0=x0<t0?x0/t0:1+(x0-t0)/(X-t0);return u0+Z*(.74-.26*Math.cos(S0*Math.PI))};for(const p0 of[!1,!0]){const x0=new Is,S0=p0?.36:.28;x0.moveTo(-X,p0?f0(-X)-.044:u0);for(let X0=1;X0<=24;X0++){const st=X*(X0/12-1);x0.lineTo(st,p0?f0(st)-.044:u0)}for(let X0=24;X0>=0;X0--){const st=X*(X0/12-1);x0.lineTo(st,f0(st)-(p0?0:.044))}x0.closePath();const z0=new Hs(x0,{depth:S0,bevelEnabled:!1}),[F0,W0]=n0(i,V-S0/2,K);z0.applyMatrix4(new $e().makeBasis(new l0(-i.cx,0,-i.cz),new l0(0,1,0),new l0(i.ax,0,i.az)).setPosition(F0,0,W0)),b.push(z0)}};L(W,0,M.hw,D,G,.16);for(const V of[-1,1]){const K=V*D,X=(T-A)/2,t0=K-.0425,u0=K+.0425,Z=G+.014;jt(n.ironB,i,W-.151,W-.138,t0,u0,Z,Z+.08),n.ironB.horizontal(ye(i,W-.151,W-.138,t0,u0),Z,!1);const f0=(S0,z0,F0,W0)=>jt(n.ironB,i,W-z0,W+z0,K+S0-z0,K+S0+z0,gt+F0,gt+W0);for(const S0 of[-1,1]){f0(S0*(X-.02),.019,.05,C);const z0=S0*(X-.02)*.63;f0(z0,.011,.05,R-.042),f0(z0,.011,R+.042,C);const[F0,W0]=n0(i,W,K+z0),X0=new Zs(.045,.01,6,16);X0.rotateY(Math.atan2(-i.cz,i.cx)).translate(F0,gt+R,W0),Ze.push(X0),f0(S0*(X-.02)*.31,.009,.05,C);for(const st of[-1,1]){const Y=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([d0,L0])=>{const[Q0,pt]=n0(i,W,K+S0*d0);return new l0(Q0,gt+R+st*L0,pt)});Ze.push(new i1(new g1(Y),14,.007,5,!1))}}f0(0,.01,.05,C);const p0=K+V*(X-.02),x0=K-V*(X-.055);jt(n.ironB,i,W-.041,W+.029,x0-.05,x0+.05,gt+R-.15,gt+R+.025);for(const S0 of[.17,C-.405]){jt(n.ironB,i,W-.031,W+.031,p0-.049,p0+.049,gt+S0,gt+S0+.045);const[z0,F0]=n0(i,W-.028,p0);Ze.push(jo([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],z0,gt+S0-.02,F0,10))}for(const S0 of[.05,C-.045])jt(n.ironB,i,W-.034,W+.034,K-X,K+X,gt+S0,gt+S0+.045)}const _=He,N=gt+2.25;for(const V of[-1,1]){const K=(u0,Z,f0,p0,x0,S0,z0)=>jt(u0,i,Z,f0,V>0?p0:-x0,V>0?x0:-p0,S0,z0);K(n.stucco,_.a0,_.a1+.3,_.hw,_.hw+.3,0,N),K(n.painted,_.a0,_.a1+.3,_.hw-.04,_.hw+.34,N,N+.07),K(n.painted,_.a0+.3,_.a1-.3,_.path,_.path+.1,gt,gt+.16);const X=n0(i,V>0?_.a0+.4:_.a1-.4,V*_.hw),t0=n0(i,V>0?_.a1-.4:_.a0+.4,V*_.hw);l.push({p:X,q:t0,n:[-i.cx*V,-i.cz*V],top:N+.05});for(let u0=_.a0+.6;u0<_.a1-.4;u0+=.6){const[Z,f0]=n0(i,u0,V*(_.path+_.hw)/2+V*.05);d.push({x:Z,z:f0,nx:i.cx*V,nz:i.cz*V,width:_.hw-_.path-.12,lane:"garden",s:u0})}}for(const V of[-1,1]){const K=(u0,Z,f0,p0,x0,S0,z0)=>jt(u0,i,Z,f0,V>0?p0:-x0,V>0?x0:-p0,S0,z0);K(n.stucco,M.a0,M.a1+.3,M.hw,M.hw+.3,3.4,6.14),K(n.painted,M.a0,M.a1+.32,M.hw-.025,M.hw+.32,6.14,6.22),K(n.stucco,M.a1+.1,M.a1+.3,M.hw+.3,_.hw,0,6.14),K(n.painted,M.a1+.08,M.a1+.32,M.hw+.32,_.hw,6.14,6.22),K(n.stucco,_.a0,_.a1+.3,_.hw,_.hw+.3,N+.07,6.14),K(n.painted,_.a0,_.a1+.3,_.hw-.025,_.hw+.32,6.14,6.22);const X=M.a1-(V>0?.98:1.38),t0=V>0?3.63:3.82;K(n.timberDark,X-.44,X+.44,M.hw-.055,M.hw,t0,5.25);for(let u0=0;u0<2;u0++){const Z=X-.395+.405*u0;K(n.shutterG,Z,Z+.385,M.hw-.071,M.hw-.055,t0+.04,5.21)}K(n.terra,X-.5,X+.5,M.hw-.2,M.hw,t0-.065,t0),n.painted.horizontal(ye(i,X-.5,X+.5,V*M.hw,V*(M.hw-.2)),t0-.065,!1);for(let u0=-4;u0<=4;u0++)K(n.ironB,X+u0*.11-.009,X+u0*.11+.009,M.hw-.168,M.hw-.15,t0,t0+.88);K(n.ironB,X-.46,X+.46,M.hw-.18,M.hw-.14,t0+.88,t0+.915);for(const u0 of[X-.46,X+.44])K(n.ironB,u0,u0+.02,M.hw-.14,M.hw,t0+.88,t0+.915)}{const X=(t0,u0,Z,f0,p0,x0)=>jt(t0,i,27.85-f0,27.85+f0,-.52+u0,-.52+Z,p0,x0);for(const t0 of[-1,1]){const u0=t0*.575;X(n.painted,Math.min(.99*t0,1.54*t0),Math.max(.99*t0,1.54*t0),.14,0,2.56);for(let Z=-3;Z<=3;Z++){const f0=u0+Z*.135;X(n.ironB,f0-.013,f0+.013,.017,.04,2.3)}for(const Z of[.04,2.26])X(n.ironB,u0-.415,u0+.415,.021,Z,Z+.04);if(t0<0)for(let Z=0;Z<6;Z++){const f0=u0-.405+Z*.135;jt(n.timber,i,27.85+.028,27.85+.075,-.52+f0,-.52+f0+.133,0,2.3)}}X(n.painted,-.16,.16,.14,0,2.3),X(n.painted,-.99,.99,.14,2.3,2.56),L(27.85,-.52,1.27,.575,2.56,.16),jt(n.painted,i,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),jt(n.stucco,i,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const H=B1.find(V=>V.id==="6265201UF1366N_part2");if(H){const[V,K]=[...H.ring].sort((st,Y)=>Et(i,...st)[0]-Et(i,...Y)[0]).slice(0,2).sort((st,Y)=>Et(i,...st)[1]-Et(i,...Y)[1]),X=K[0]-V[0],t0=K[1]-V[1],u0=Math.hypot(X,t0),Z=u0/2,f0=Qt([(V[0]+K[0])/2,(V[1]+K[1])/2],[t0,-X]),p0=(st,Y,d0,L0,Q0,pt,yt)=>jt(st,f0,Y,d0,L0,Q0,pt,yt),x0=2.17,S0=1.08,z0=4.22,F0=5.7,W0=6.06,X0=2.2;b.push(js(f0,0,Z,0,z0,S0,x0,.32)),p0(n.stucco,.32,X0,-Z,Z,x0+S0,W0),n.soffit.horizontal(ye(f0,.32,X0,-S0,S0),x0+S0,!1),p0(n.painted,0,.32,-Z,Z,F0,W0),p0(n.painted,-.035,.32,-.083,.083,z0,F0),p0(n.painted,-.055,0,-Z,Z,F0,F0+.07),p0(n.painted,-.052,0,-Z,Z,z0-.1,z0),p0(n.ironB,-.065,0,-.054,.054,3.55,3.92),p0(n.ironB,-.265,-.065,-.02,.02,3.83,3.87),p0(n.pane,-.342,-.158,-.092,.092,3.51,3.83),p0(n.ironB,-.38,-.12,-.13,.13,3.83,3.89),p0(n.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const st of[-.092,.092])p0(n.ironB,-.353,-.329,st-.012,st+.012,3.51,3.83);for(const st of[-1,1]){const Y=(d0,L0,Q0,pt,yt,$0,at)=>p0(d0,L0,Q0,st>0?pt:-yt,st>0?yt:-pt,$0,at);Y(n.stucco,.32,X0,S0,Z,0,x0+S0),Y(n.painted,0,.32,Z-.16,Z,z0,F0),Y(n.timberDark,.12,.32,.083,Z-.16,z0,F0);for(let d0=0;d0<3;d0++){const L0=(Z-.3)/3,Q0=.12+d0*L0;if(d0===2){Y(n.timberDark,.065,.12,Q0,Q0+L0-.035,z0+.06,F0-.065);for(let pt=0;pt<18;pt++){const yt=z0+.092+.074*pt;Y(n.timber,.043,.065,Q0+.023,Q0+L0-.058,yt,yt+.042)}}else Y(n.glass,.1,.12,Q0,Q0+L0-.035,z0+.06,F0-.065);d0<2&&Y(n.timberDark,.085,.1,Q0,Q0+L0-.035,z0+.67,z0+.703)}}for(const st of[-1,1]){const Y=st<0?-Z+.16:.083,d0=st<0?-.083:Z-.16;p0(n.painted,-.075,.12,Y,d0,z0,z0+.045),n.painted.horizontal(ye(f0,-.075,0,Y,d0),z0,!1)}for(let st=0;st<16;st++){const[Y,d0]=n0(f0,-.589,(st-7.5)*u0/16),L0=new Zs(.074,.012,5,9,Math.PI);L0.rotateY(Math.atan2(-f0.cz,f0.cx)).translate(Y,W0-.081,d0),bn.push(L0)}Vn(n,{p:K,d:[-f0.cx,-f0.cz],n:[-f0.ax,-f0.az],len:u0,H:W0},1.7)}jt(n.painted,i,_.a1-.032,_.a1+.232,-1.7,_.hw,N,N+.055),y(_.a0,_.a1+.3,-1.7,_.hw),jt(n.painted,i,_.a1,_.a1+.2,-1.7,_.hw,gt,N),l.push({p:n0(i,M.a0+.2,M.hw),q:n0(i,M.a1-.2,M.hw),n:[-i.cx,-i.cz],top:3.4}),l.push({p:n0(i,M.a1-.2,-M.hw),q:n0(i,M.a0+.2,-M.hw),n:[i.cx,i.cz],top:3.4});const F=[],U=[],O=new Ut,o0=new Ut,v0=(V,K,X,t0)=>{const[u0,Z]=n0(i,V,K),f0=new l0(-Math.sign(K)*i.cx,0,-Math.sign(K)*i.cz),p0=new Ws().setFromUnitVectors(new l0(0,1,0),f0),x0=jo([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);F.push(x0.applyQuaternion(p0).translate(u0,gt+X,Z)),F.push(new C1(t0,14,10).translate(u0+.045*f0.x,gt+X,Z+.045*f0.z))};for(const{side:V,along:K,width:X,height:t0,bays:u0}of Bn){const Z=(W0,X0,st,Y,d0,L0,Q0)=>jt(W0,i,X0,st,V*Ct-Math.max(V*Y,V*d0),V*Ct-Math.min(V*Y,V*d0),gt+L0,gt+Q0),f0=K-X/2,p0=K+X/2,x0=6.55,S0=rn/2,z0=u0[0]-S0,F0=u0[1]+S0;for(const[W0,X0]of[[0,z0],[u0[0]+S0,f0-.1],[p0+.1,u0[1]-S0],[F0,x0-.44],[x0+.44,x]])Z(n.painted,W0,X0,-d1-.06,0,-gt,2.65);Z(O,z0,F0,-.025,.016,-.04,Yo),Z(n.painted,f0-.1,p0+.1,-.3,0,t0+.08,2.65),n.painted.horizontal(ye(i,f0-.1,p0+.1,V*Ct,V*(Ct+.27)),gt+t0+.08,!1),Z(n.terra,f0-.1,p0+.1,-.26,-.025,0,Yo);for(const W0 of u0){const X0=W0-S0,st=W0+S0,Y=d1,d0=Yo;Z(n.terra,X0,st,-Y-.04,-.025,0,d0);const L0=new Is;L0.moveTo(-S0,2.1),L0.quadraticCurveTo(0,2.32,S0,2.1),L0.lineTo(S0,2.65),L0.lineTo(-S0,2.65),L0.closePath();const Q0=new Hs(L0,{depth:Y+.05,bevelEnabled:!1,curveSegments:18}),[pt,yt]=n0(i,W0,V*Ct+Math.min(V,0)*(Y+.05));Q0.applyMatrix4(new $e().makeBasis(new l0(i.ax,0,i.az),new l0(0,1,0),new l0(i.cx,0,i.cz)).setPosition(pt,gt,yt));const $0=new Xt(Q0,e.painted);$0.castShadow=$0.receiveShadow=!0,t.add($0);const at=V>0&&W0===u0[1],ut=at?n.timberDark:n.timber,ht=(lt,bt,Mt,dt,Rt,kt,qt)=>Z(lt,W0+bt,W0+Mt,dt-Y,Rt-Y,d0+kt,d0+qt);ht(n.timberDark,-S0,S0,-.07,-.015,0,2.14),ht(n.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const lt of[-1,1])ht(n.timberDark,lt*.438-.023,lt*.438+.023,-.016,.036,0,2.045),ht(ut,lt*.373-.036,lt*.373+.036,.007,.026,.02,1.98);for(const lt of[.02,.82,1.9])ht(ut,-.34,.34,.007,.026,lt,lt+.08);for(let lt=0;lt<6;lt++){const bt=-.33+lt*.11,Mt=ut.seed;for(const[dt,Rt]of[[.1,.82],[.9,1.9]])at&&(ut.seed=-(Rt-dt)),ht(ut,bt,bt+.106,.008,.017,dt,Rt);ut.seed=Mt}ht(n.glass,-.117,.117,.017,.02,1.23,1.49);for(const lt of[-.11,0,.11]){const[bt,Mt]=n0(i,W0+lt,V*(Ct+Y-.034));U.push(new Po(.011,.011,.36,10).translate(bt,gt+d0+1.36,Mt));for(const qt of[1.19,1.53]){const[At,Nt]=n0(i,W0+lt,V*(Ct+Y-.023));Ze.push(new C1(.017,10,6).translate(At,gt+d0+qt,Nt))}const[dt,Rt]=n0(i,W0,V*(Ct+Y-.051)),kt=new Ws().setFromUnitVectors(new l0(0,1,0),new l0(i.ax,0,i.az));U.push(new Po(.01,.01,.36,10).applyQuaternion(kt).translate(dt,gt+d0+1.36+lt,Rt))}if(v0(W0-.32,V*(Ct+Y-.025),d0+.86,.03),at)Z(n.terra,W0-.307,W0+.307,-.82,-.203,d0,d0+.004);else{Z(n.painted,W0-.37,W0+.37,-.82,-.14,d0,d0+.004);const lt=(bt,Mt)=>{const dt=V*(Ct+Mt);o0.horizontal(ye(i,bt-.035,bt+.035,dt-.035,dt+.035),gt+d0+.006,!0,(Rt,kt)=>{const[qt,At]=Et(i,Rt,kt);return[.5-V*(qt-bt)/.07,.5+V*(At-dt)/.07]})};for(let bt=0;bt<10;bt++)lt(W0+(bt-4.5)*.073,.18);for(const bt of[-1,1])for(let Mt=1;Mt<=8;Mt++)lt(W0+bt*.3285,.18+Mt*.073)}Z(n.coir,W0-.29,W0+.29,-.81,-.22,d0+.004,d0+.019),Z(n.painted,X0,X0+.022,-.46,-.38,1.16,1.25)}Z(n.timberDark,f0-.1,p0+.1,-.25,-.19,Yo,t0+.08);for(const W0 of[f0-.1,p0])Z(n.timberDark,W0,W0+.1,-.19,-.135,Yo,t0),Z(n.timber,W0+.016,W0+.084,-.135,-.128,Yo,t0);Z(n.timberDark,f0-.1,p0+.1,-.19,-.135,t0,t0+.08),Z(n.timber,f0-.084,p0+.084,-.135,-.128,t0,t0+.064);for(const W0 of[f0,K]){const X0=W0+X/2;Z(n.timberDark,W0+.004,X0-.004,-.19,-.16,Yo+.004,t0);for(const[st,Y]of[[.12,.79],[.9,t0-.1]]){const d0=(Q0,pt)=>{const yt=W0+.06+Q0,$0=X0-.06-Q0,at=st+Q0,ut=Y-Q0,ht=(bt,Mt)=>{const[dt,Rt]=n0(i,bt,V*(Ct+pt));return[dt,gt+Mt,Rt]},lt=[ht(yt,at),ht($0,at),ht($0,ut),ht(yt,ut)];return V===1?lt.reverse():lt};let L0=d0(0,.16);for(const[Q0,pt]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const yt=d0(Q0,pt);for(let $0=0;$0<4;++$0){const at=($0+1)%4;(Q0===.028||Q0===.037?n.timber:n.timberDark).quad(L0[$0],L0[at],yt[at],yt[$0])}L0=yt}n.timber.quad(L0[0],L0[1],L0[2],L0[3],W0,st)}}for(const W0 of[-.042,.042])for(const X0 of[.24,.85,1.81]){const[st,Y]=n0(i,K+W0,V*(Ct+.154));F.push(jo([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],st,gt+X0-.03,Y,10))}v0(K+V*(X/2-.042),V*(Ct+.16),.85,.021),Z(n.painted,x0-.44,x0+.44,-.3,0,0,.97),Z(n.painted,x0-.44,x0+.44,-.3,0,2.08,2.65),n.painted.horizontal(ye(i,x0-.44,x0+.44,V*Ct,V*(Ct+.17)),gt+2.08,!1),Z(n.terra,x0-.46,x0+.46,-.25,.065,.96,1),n.terra.horizontal(ye(i,x0-.46,x0+.46,V*Ct,V*(Ct-.065)),gt+.96,!1),Z(n.timberDark,x0-.44,x0+.44,-.25,-.17,1,2.08),Ao(n,Z,x0-.44,x0,1,2.08,-.16,n.timberDark),Ao(n,Z,x0,x0+.44,1,2.08,-.16,n.timberDark),Z(n.ironB,5.6,5.88,.001,.004,.196,.426);for(const W0 of[5.575,5.876])Z(n.painted,W0,W0+.029,0,.019,.17,.45);for(const W0 of[.17,.422])Z(n.painted,5.604,5.876,0,.019,W0,W0+.028);for(let W0=0;W0<10;W0++){const X0=.198+.0224*W0;Z(n.painted,5.604,5.876,.004,.014,X0,X0+.019)}}const M0=new Xt(en(U),e.ironGreen);M0.name="elena-door-grilles",M0.castShadow=M0.receiveShadow=!0,t.add(M0);const w0=new Xt(en(F),e.brass);w0.name="elena-brass-knobs",t.add(w0);const E0=Ke.signs[0],[O0,G0]=n0(i,Math.min(E0.along,v-E0.width/2-.05),Ct);h.push({x:O0,z:G0,y:gt+E0.up,nx:-i.cx,nz:-i.cz,text:E0.text.join(" "),w:E0.width});const Y0=Ke.hatch;jt(n.painted,i,Y0.along-Y0.width/2,Y0.along+Y0.width/2,Ct-.025,Ct,Y0.up-Y0.height/2,Y0.up+Y0.height/2);const b0=new Ut;La(n,i,Ke.lantern.along,gs,b0);const[J0,nt]=n0(i,Ke.lantern.along,0),R0=new Xt(jo([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],J0,gs-.386,nt,16),e.ceramicWhite);R0.name="elena-unlit-globe",t.add(R0);{const V=n0(i,-.3,Ct+.3),K=n0(i,-.3,-Ct-.3),X=K[0]-V[0],t0=K[1]-V[1],u0=Math.hypot(X,t0),Z=[X/u0,t0/u0];Vn(n,{p:V,d:Z,n:[Z[1],-Z[0]],len:u0,H:g})}{const V=Je.gateway,K=V.opening[1],X=V.thickness/2,t0=new Is;t0.moveTo(-K-.16,0),t0.lineTo(-K,0),t0.lineTo(-K,V.archSpring),t0.absellipse(0,V.archSpring,K,V.archCrown-V.archSpring,Math.PI,0,!0,0),t0.lineTo(K,0),t0.lineTo(K+.16,0),t0.lineTo(K+.16,V.top-.13),t0.quadraticCurveTo(0,V.top+.13,-K-.16,V.top-.13);const u0=new Hs(t0,{depth:V.thickness,bevelEnabled:!1,curveSegments:24});u0.rotateY(Math.atan2(je.ax,je.az));const[Z,f0]=n0(je,-X,0);u0.translate(Z,0,f0),b.push(u0);const p0=new Is,x0=V.top-.13;p0.moveTo(-.98,x0-.02),p0.quadraticCurveTo(0,x0+.27,.98,x0-.02),p0.lineTo(.98,x0+.065),p0.quadraticCurveTo(0,x0+.355,-.98,x0+.065);const S0=new Hs(p0,{depth:.42,bevelEnabled:!1,curveSegments:24}),[z0,F0]=n0(je,-.21,0);S0.rotateY(Math.atan2(je.ax,je.az)).translate(z0,0,F0),b.push(S0);for(const[$0,at,ut]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const ht=ut/2;jt(n.ironB,je,$0-ht,$0+ht,at-ht,at+ht,0,.004),jt(n.rubber,je,$0-ht+.011,$0+ht-.011,at-ht+.011,at+ht-.011,.004,.007),jt(n.ironB,je,$0-.016,$0+.016,at-.04,at+.04,.007,.009)}for(const $0 of V.points){const at=Et(je,$0[0],$0[1])[1],ut=Math.sign(at),ht=(At,Nt,ue,we,he,Wt,Ot)=>jt(At,je,Nt,ue,Math.min(we*ut,he*ut),Math.max(we*ut,he*ut),Wt,Ot);ht(n.stucco,-X,X,K+.15,Math.abs(at),0,V.height),ht(n.painted,-X-.025,X+.025,K+.14,Math.abs(at),1.99,2.06);for(let At=0;At<=8;At++){const Nt=-.9+.091*At,ue=At===0||At===8?.018:.009;ht(n.ironG,Nt-ue,Nt+ue,K-.044,K-.016,.045,1.99)}for(const At of[.045,.26,1.01,1.78,1.96])ht(n.ironG,-.92,-.15,K-.05,K,At,At+.032);for(const At of[.23,1.54])ht(n.ironB,-.22,-.1,K-.06,K+.04,At,At+.07);const lt=ut>0?1.36:1.15;ht(n.painted,.13,8.75,lt,lt+.18,0,ut>0?2.78:1.88),ht(n.painted,.13,8.75,lt-.025,lt+.205,1.87,1.94);const bt=ut>0?2.55:1.02,Mt=ut>0?1.62:1.07;ht(n.timberDark,bt,bt+Mt,lt-.03,lt,.62,2.02);for(let At=0;At<28;At++)ht(n.timber,bt,bt+Mt,lt-.045,lt-.03,.63+At*.049,.67+At*.049);ht(n.painted,bt-.065,bt+Mt+.065,lt-.22,lt,.51,.6),ht(n.terra,bt-.08,bt+Mt+.08,lt-.24,lt,.6,.635);for(let At=0;At<=12;At++){const Nt=bt+Mt*At/12;ht(n.ironG,Nt-.011,Nt+.011,lt-.212,lt-.19,.63,2.07)}for(const At of[.7,1.46,2.04]){ht(n.ironG,bt,bt+Mt,lt-.22,lt-.18,At,At+.028);for(const Nt of[bt,bt+Mt])ht(n.ironG,Nt-.012,Nt+.012,lt-.2,lt,At,At+.028)}for(const At of[1.3,2.2,4.7,5.6,6.5,7.4])ht(n.painted,At-.4,At+.4,.79,lt,0,.31),ht(n.coir,At-.36,At+.36,.84,lt-.05,.31,.32);const[dt,Rt]=n0(je,.16,ut*1.01),[kt,qt]=n0(je,.16,ut*2.38);l.push({p:[dt,Rt],q:[kt,qt],n:[-je.ax,-je.az],top:2.42,base:1.65})}const W0=N1.walls.find($0=>$0.id==="elena-north-corner-patio-wall");for(let $0=0;$0<2;$0++){const at=W0.points[$0],ut=W0.points[$0+1],ht=Math.hypot(ut[0]-at[0],ut[1]-at[1]),lt=[(ut[0]-at[0])/ht,(ut[1]-at[1])/ht],bt=[lt[1],-lt[0]],Mt={p:at,d:lt,n:bt,H:W0.height},dt=Qo(Mt);dt(n.stucco,$0===1?.012:-.12,ht,-W0.thickness,0,0,W0.height),dt(n.painted,-.14,ht+.14,-W0.thickness-.03,.04,W0.height,W0.height+.065);const Rt=(kt,qt=0)=>[at[0]+kt*lt[0]+qt*bt[0],at[1]+kt*lt[1]+qt*bt[1]];if($0)w3(n,Mt,t,e,c,L1.lamp.out+W0.thickness/2);else{const{centre:kt,y:qt,tileW:At,words:Nt,gap:ue}=L1.sign,[we,he]=Rt(kt-.04);h.push({x:we,z:he,y:qt,nx:bt[0],nz:bt[1],text:Nt.join(" "),w:Nt.join("").length*At+2*ue});const Wt=W0.doors[0],Ot=Math.hypot(Wt.at[0]-at[0],Wt.at[1]-at[1]);for(let re=0;re<10;re++){const Se=Ot+Wt.width*(re/10-.5);dt(n.timberDark,Se,Se+Wt.width/10-.003,0,.046,0,Wt.height)}dt(n.ironB,Ot-.07,Ot-.035,.04,.1,1.07,1.14)}for(const kt of L1.climbers.filter(qt=>qt.segment===$0))l.push({p:Rt(kt.from),q:Rt(kt.to),n:bt,top:kt.base+kt.height-.17,base:kt.base,stemAt:$0===0?.36:void 0})}const X0=Re.doorWidth/2;jt(n.painted,p,-2.5/2,Re.wallWidth/2,-.09,.09,0,Re.wallHeight+Re.rise);const st=n.painted.seed,Y=n.terra.seed;n.painted.seed=n.terra.seed=-1;for(const $0 of Re.steps){jt(n.painted,p,-$0.width/2,$0.width/2,$0.front,$0.back,0,$0.top-.02),jt(n.painted,p,-$0.width/2+.001,$0.width/2-.001,$0.front+.002,$0.back-.001,$0.top-.02,$0.top-.003);for(let at=0;at<6;at++){const ut=$0.width*(at/6-.5);jt(n.terra,p,ut,ut+$0.width/6-.004,$0.front,$0.back-.004,$0.top-.02,$0.top)}}n.painted.seed=st,n.terra.seed=Y;{const{height:$0,ring:at}=Re.bed,[ut,ht]=Re.steps,[lt,bt]=Et(p,at[0][0],at[0][1]),[Mt,dt]=Et(p,...n0(Vt,0,.92)),Rt=ht.width/2,kt=ut.width/2+.14,qt=-.18/2,At=(Wt,Ot)=>n0(p,Wt,Ot),Nt=[At(Rt,qt),At(Rt,ht.back),At(Rt,ut.back),At(kt-.003,ut.back),At(kt-.003,dt-.003),At(Mt,dt-.003),At(Mt,qt)],ue=(Wt,Ot,re)=>n.painted.quad([Ot[0],re,Ot[1]],[Wt[0],re,Wt[1]],[Wt[0],$0,Wt[1]],[Ot[0],$0,Ot[1]]);ue(Nt[1],Nt[2],ht.top-.02);for(let Wt=2;Wt<Nt.length-1;Wt++)ue(Nt[Wt],Nt[Wt+1],Wt===2?ut.top-.02:-.012);const we=$0-.06,he=[At(kt+.035,bt+.105),At(kt+.035,ut.back+.035),At(lt+.014,ut.back+.035),At(lt+.014,qt-.11),At(Mt-.06,qt-.11),At(Mt-.06,bt+.105)];n.painted.horizontal(Nt,$0,!0,void 0,[he]);for(let Wt=0;Wt<he.length;Wt++)ue(he[Wt],he[(Wt+1)%he.length],we);n.coir.horizontal(he,we)}{const{ring:$0,height:at}=Re.eastPlanter,[,,[ut],[,ht],[lt]]=$0.map(([Wt,Ot])=>Et(p,Wt,Ot)),[bt,Mt,dt]=Re.steps,Rt=-Mt.width/2,kt=-.18/2,qt=(Wt,Ot)=>n0(p,Wt,Ot),At=lt+.12,Nt=[qt(Rt,kt),qt(Rt,dt.front),qt(Rt,Mt.back-.004),qt(Rt,bt.back),qt(-bt.width/2,bt.back),qt(ut,bt.back),qt(ut,ht+.03),qt(ut-.009,ht+.009),qt(ut-.03,ht),qt(At,ht),qt(At,-1.119),qt(lt-.018,-1.119),qt(lt-.018,kt),qt(-2.5/2,kt)],ue=(Wt,Ot,re)=>{for(let Se=0;Se<re;Se++){const[ze,Ue]=Wt[Se],[xe,B]=Wt[(Se+1)%Wt.length],j=Ot[Se]??-.012;j>=at||n.painted.quad([ze,j,Ue],[xe,j,B],[xe,at,B],[ze,at,Ue])}};ue(Nt,[dt.top,Mt.top-.02,Mt.top,bt.top-.02],Nt.length-1);const we=[qt(lt+.1,ht+.12),qt(ut,ht+.12),qt(ut,kt-.09),qt(lt+.1,kt-.09)];n.painted.horizontal(Nt,at,!0,void 0,[we]);const he=at-.065;ue(we,we.map(()=>he),we.length),n.coir.horizontal(we,he)}{const $0=Re.rise,at=$0+Re.doorHeight,ut=X0-.054,ht=ut-.077,lt=n.timberDark,bt=lt.seed,Mt=(Wt,Ot,re)=>{const[Se,ze]=n0(p,Wt,Ot);return[Se,re,ze]},dt=[[$0+.009,$0+.124],[$0+.67,$0+.819],[at-.168,at-.079]];jt(lt,p,-X0,X0,-.098,-.086,$0,at);for(const[Wt,Ot]of[[dt[0][1],dt[1][0]],[dt[1][1],dt[2][0]]]){const re=Ot-Wt,Se=gt+Yo+.1;lt.seed=-re;for(let ze=0;ze<4;ze++){const Ue=ht*(ze*.5-1),xe=Ue+ht*.5,B=(J,Q)=>[ze%2?.106-J:J,Se+(ze<2?Q:re-Q)],j=(J,Q,$,i0,s0,a0)=>lt.quadUV(Mt(J,Q,Wt),Mt(J,Q,Ot),Mt(i0,s0,Ot),Mt(i0,s0,Wt),B($,0),B($,re),B(a0,re),B(a0,0));j(Ue,-.098,0,Ue+.005,-.108,.003),j(Ue+.005,-.108,.003,xe-.005,-.108,.103),j(xe-.005,-.108,.103,xe,-.098,.106)}}lt.seed=bt;for(const Wt of[-1,1]){const Ot=(re,Se,ze,Ue)=>jt(lt,p,Wt>0?re:-Se,Wt>0?Se:-re,ze,-.097,$0,Ue);Ot(ht,ut,-.13,at-.079),Ot(ut+.009,X0,-.125,at-.046),Ot(ut+.017,ut+.032,-.142,at-.061)}jt(lt,p,-X0,X0,-.125,-.097,at-.046,at),jt(lt,p,-ut-.032,ut+.032,-.142,-.097,at-.061,at-.046),lt.horizontal(ye(p,-ut-.032,ut+.032,-.142,-.098),at-.061,!1);for(const[Wt,Ot]of dt){const re=(Se,ze,Ue,xe)=>lt.quadUV(Mt(-ht,ze,Se),Mt(-ht,xe,Ue),Mt(ht,xe,Ue),Mt(ht,ze,Se),[Se,0],[Ue,0],[Ue,2*ht],[Se,2*ht]);re(Wt,-.098,Wt,-.124),re(Wt,-.124,Wt+.007,-.13),re(Wt+.007,-.13,Ot-.007,-.13),re(Ot-.007,-.13,Ot,-.124),re(Ot,-.124,Ot,-.098)}const Rt=-ut+.041,kt=$0+.81;jt(n.ironB,p,Rt-.017,Rt+.017,-.141,-.128,kt-.126,kt+.058),jt(n.ironB,p,Rt-.009,Rt+.009,-.18,-.139,kt-.009,kt+.009),jt(n.ironB,p,Rt-.012,Rt+.079,-.184,-.17,kt-.009,kt+.009);const[qt,At]=n0(p,Rt+.049,-.129),Nt=new l0(-p.cx,0,-p.cz),ue=new Ws().setFromUnitVectors(new l0(0,1,0),Nt),we=jo([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Ze.push(we.applyQuaternion(ue).translate(qt,kt-.091,At));for(const Wt of[-X0-Re.frame.width,X0])jt(n.painted,p,Wt,Wt+Re.frame.width,-.15,.1,0,2.36);jt(n.painted,p,-X0,X0,-.15,.1,at,2.36),n.painted.horizontal(ye(p,-X0,X0,-.15,-.125),at,!1);const he=(Wt,Ot,re,Se,ze)=>{const Ue=B=>{const j=Wt*(B/8-1),J=.0275*(1+Math.cos(Math.PI*j/Wt)),Q=($,i0)=>{const[s0,a0]=n0(p,j,$);return[s0,i0+J,a0]};return[Q(Ot-.06,Se),Q(-Ot,Se),Q(-Ot,re),Q(Ot-.06,re)]};let xe=Ue(0);n.painted.quad(xe[0],xe[1],xe[2],xe[3]);for(let B=1;B<=16;B++){const j=Ue(B);for(let J=ze?0:1;J<4;J++){const Q=(J+1)%4;n.painted.quad(xe[J],j[J],j[Q],xe[Q])}xe=j}n.painted.quad(xe[3],xe[2],xe[1],xe[0])};he(Re.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),he(Re.frame.copingHalfWidth,.205,2.34,2.395,!0)}const d0=N1.walls.find($0=>$0.id==="cervantes-north-garden-wall-west"),[L0,Q0]=d0.points,pt=Qt(Q0,[L0[0]-Q0[0],L0[1]-Q0[1]]),yt=Math.hypot(L0[0]-Q0[0],L0[1]-Q0[1]);jt(n.painted,pt,0,yt,-.11,.11,0,d0.height+Jt),jt(n.painted,pt,0,yt,-.14,.14,d0.height+Jt,d0.height+Jt+.065);for(const $0 of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])l.push({p:n0(pt,$0,-.13),q:n0(pt,$0+2.12,-.13),n:[-pt.cx,-pt.cz],top:2.75,base:1.25});for(const $0 of[-.535,-.175])jt(n.ironB,Vt,-1.015,-.665,$0-.175,$0+.175,0,.004),jt(o,Vt,-1.004,-.676,$0-.164,$0+.164,.004,.006);io.forEach(($0,at)=>{const ut=Jt*(at+1)/io.length,[ht,lt,bt,Mt]=ye(Vt,$0,io[at+1]??so,.02,.78),dt=(Rt,kt,qt=0)=>n.painted.quad([Rt[0],qt,Rt[1]],[kt[0],qt,kt[1]],[kt[0],ut,kt[1]],[Rt[0],ut,Rt[1]],0,qt);dt(lt,ht),dt(Mt,bt),dt(ht,Mt,Jt*at/io.length),at===io.length-1&&dt(bt,lt),jt(o,Vt,$0-.016,$0+.095,.01,.78,ut-.043,ut+.004)})}o3(n,e,t,h,l);const y0=Ge,rt=6.05;jt(n.stucco,y0,Go,ro,-ve-.3,-ve,0,rt),jt(n.stucco,y0,Go,ro,ve,ve+.3,0,rt),jt(n.painted,y0,Go,ro,-ve,ve,Bo,Bo+.25),jt(n.stucco,y0,Go,ro,-ve-.3,ve+.3,rt-.2,rt),n.soffit.horizontal(ye(y0,Go,ro,-ve,ve),Bo,!1),b.push(js(y0,Go-.3,ve+.3,0,rt,ve-.1,Jt+1.48,.3)),b.push(js(y0,ro-.3,ve+.3,0,rt,1.1,Jt+1.73,.3));{const[V,K]=n0(y0,3.4,0);La(n,y0,3.4,Bo),a.push({x:V,y:Bo-.39,z:K}),c.push({x:V,y:Bo-.39,z:K,hanging:!0});const X=n0(y0,Go-.3,-ve-.3),t0=n0(y0,Go-.3,ve+.3),u0=t0[0]-X[0],Z=t0[1]-X[1],f0=Math.hypot(u0,Z),p0=[u0/f0,Z/f0];Vn(n,{p:X,d:p0,n:[-y0.ax,-y0.az],len:f0,H:rt});const x0=n0(y0,1.68,ve-.01);h.push({x:x0[0],y:Jt+1.74,z:x0[1],nx:-y0.cx,nz:-y0.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const S0 of[-1,1]){const z0=(F0,W0,X0,st,Y,d0,L0)=>jt(F0,y0,W0,X0,S0*ve-Math.max(S0*st,S0*Y),S0*ve-Math.min(S0*st,S0*Y),Jt+d0,Jt+L0);z0(n.painted,Go,7.1,0,.045,0,.14),z0(n.timberDark,2.24,3.96,0,.084,0,2.3),z0(n.painted,2.18,4.02,0,.26,0,.095),z0(n.terra,2.23,3.97,.08,.24,.095,.11);for(const F0 of[2.33,3.11]){z0(n.timber,F0,F0+.76,.084,.11,.11,2.22);for(const[W0,X0]of[[.2,.86],[.97,2.13]])z0(n.timberDark,F0+.08,F0+.68,.11,.132,W0,X0),z0(n.timber,F0+.11,F0+.65,.132,.145,W0+.035,X0-.035)}for(const F0 of[3.02,3.16])z0(n.ironB,F0,F0+.034,.11,.19,.92,.98);z0(n.timberDark,5.13,5.91,0,.035,1,2.08);for(let F0=0;F0<18;F0++)z0(n.timber,5.16,5.88,.035,.056,1.04+.055*F0,1.08+.055*F0);z0(n.terra,5.08,5.96,0,.13,.96,1)}}{const V=Wo.find(F0=>F0.id==="miguel-inner"),K=V.pts[V.pts.length-2],X=V.pts[V.pts.length-1],t0=Qt(K,[X[0]-K[0],X[1]-K[1]]),u0=Math.hypot(X[0]-K[0],X[1]-K[1]);b.push(js(t0,u0-.6,2.6,0,3.6,.85,Jt+2,.35));for(const F0 of[-1,1]){const W0=(Y,d0,L0,Q0,pt,yt,$0)=>jt(Y,Te,d0,L0,F0>0?Q0:-pt,F0>0?pt:-Q0,Jt+yt,Jt+$0);W0(n.painted,-.36,bo-.94,1.27,1.55,0,3.4),W0(n.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Y of[1.14,1.85]){for(const[d0,L0]of[[.12,.84],[.95,2.15]])W0(n.timber,Y,Y+.65,1.18,1.2,d0,L0);W0(n.ironB,Y+.53,Y+.58,1.13,1.19,.89,.95)}W0(n.painted,1.03,2.63,1.03,1.265,0,.08);const X0=n0(Te,bo-1,F0*.54),st=n0(Te,bo-1,F0*1.7);l.push({p:X0,q:st,n:[-Te.ax,-Te.az],top:3.28,base:2.48})}n.soffit.horizontal(ye(Te,-.35,bo,-1.27,1.27),Bo,!1),jt(n.painted,Te,-.35,bo,-1.4,1.4,Bo,Bo+.24);for(const F0 of[2.55,7.35])La(n,Te,F0,Bo);for(const F0 of[-1,1]){const W0=1.27*F0,X0=Math.min(W0,W0-F0*.05),st=Math.max(W0,W0-F0*.05);jt(n.timberDark,Te,6.35,7.26,X0,st,Jt,Jt+2.14);for(let Y=0;Y<3;Y++)jt(n.timber,Te,6.43,7.18,X0-.02,st+.02,Jt+.16+Y*.63,Jt+.71+Y*.63)}b.push(js(Te,bo-1.18,1.55,0,4,1.05,Jt+1.68,.24));const Z=n0(t0,u0-.6,2.6),f0=n0(t0,u0-.6,-2.6),p0=f0[0]-Z[0],x0=f0[1]-Z[1],S0=Math.hypot(p0,x0),z0=[p0/S0,x0/S0];Vn(n,{p:Z,d:z0,n:[z0[1],-z0[0]],len:S0,H:3.6})}const tt=(V,K)=>{const[X,t0]=Et(Vt,V,K);return X>-.95&&X<4.3&&t0<0},q0=(V,K)=>ar(r,V,K),j0=(V,K)=>vo(co[1],V,K,.35)||vo(co[2],V,K,.35)||vo(co[3],V,K,.35)||vo(co[0],V,K,.1);for(const V of Wo){let K=0;for(let X=0;X+1<V.pts.length;X++){const t0=V.pts[X],u0=V.pts[X+1],Z=Math.hypot(u0[0]-t0[0],u0[1]-t0[1]),f0=[(u0[0]-t0[0])/Z,(u0[1]-t0[1])/Z];for(const p0 of[-1,1]){const x0=[-f0[1]*p0,f0[0]*p0],S0=.3;let z0=null,F0=null;const W0=st=>{if(z0===null)return;const Y=z0,d0=st,L0=t0[0]+f0[0]*((Y+d0)/2)+x0[0]*(V.hw+.06),Q0=t0[1]+f0[1]*((Y+d0)/2)+x0[1]*(V.hw+.06),pt=jr(L0,Q0);if(V.id==="cervantes"&&p0>0&&(X===2||X===1&&Y>Z-1.3)){z0=null;return}if(V.id==="cervantes"&&X===1&&p0<0&&Math.abs(d0-12.6)<.01&&Y<11.28){const yt=(kt,qt,At)=>[t0[0]+f0[0]*kt+x0[0]*qt,At,t0[1]+f0[1]*kt+x0[1]*qt],$0=[[Y,.75,.87,pt+.2],[11.28,.75,.87,pt+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([kt,qt,At,Nt])=>[yt(kt,qt,0),yt(kt,At,0),yt(kt,qt,Nt),yt(kt,At,Nt)]),[at,ut,ht,lt]=$0[0];n.painted.quad(ut,at,ht,lt);for(let kt=1;kt<$0.length;kt++){const[qt,At,Nt,ue]=$0[kt-1],[we,he,Wt,Ot]=$0[kt];n.painted.quad(qt,we,Wt,Nt),n.painted.quad(he,At,ue,Ot),n.painted.quad(ue,Nt,Wt,Ot)}const[bt,Mt,dt,Rt]=$0[$0.length-1];n.painted.quad(bt,Mt,Rt,dt),z0=null;return}if(V.id==="cervantes"&&X===2){const yt=(at,ut,ht)=>[t0[0]+f0[0]*at+x0[0]*ut,ht,t0[1]+f0[1]*at+x0[1]*ut],$0=[Y,...Y<so&&d0>so?[so]:[],d0];for(let at=1;at<$0.length;at++){const ut=$0[at-1],ht=$0[at],lt=.18+Jt*Math.min(1,ut/so),bt=.18+Jt*Math.min(1,ht/so),Mt=p0>0?.75:.87,dt=1.62-Mt;n.painted.quad(yt(ut,Mt,lt),yt(ut,dt,lt),yt(ht,dt,bt),yt(ht,Mt,bt)),n.painted.quad(yt(ut,Mt,0),yt(ut,Mt,lt),yt(ht,Mt,bt),yt(ht,Mt,0)),n.painted.quad(yt(ht,dt,0),yt(ht,dt,bt),yt(ut,dt,lt),yt(ut,dt,0))}z0=null;return}n.painted.obox(L0,Q0,f0[0],f0[1],d0-Y,.12,0,pt+.2),z0=null},X0=st=>{if(F0===null)return;const Y=F0,d0=st;if(d0-Y>.5){const L0=V.front+.13,Q0=t0[0]+f0[0]*((Y+d0)/2)+x0[0]*L0,pt=t0[1]+f0[1]*((Y+d0)/2)+x0[1]*L0,yt=X===2&&p0<0&&Math.abs(Y-4.2)<.01&&d0===Z,$0=V.id==="cervantes"&&(yt||Na(Q0,pt))?Oo([n.stucco.idx,n.painted.idx]):void 0,at=1.85;n.stucco.obox(Q0,pt,f0[0],f0[1],d0-Y,.26,-.02,at),n.painted.obox(Q0,pt,f0[0],f0[1],d0-Y+.02,.32,at,at+.06),n.painted.obox(Q0,pt,f0[0],f0[1],d0-Y,.2,at+.06,at+.12),$0==null||$0();const ut=[t0[0]+f0[0]*Y+x0[0]*V.front,t0[1]+f0[1]*Y+x0[1]*V.front],ht=[t0[0]+f0[0]*d0+x0[0]*V.front,t0[1]+f0[1]*d0+x0[1]*V.front];l.push({p:ut,q:ht,n:[-x0[0],-x0[1]],top:at+.1})}F0=null};for(let st=0;st<Z;st+=S0){const Y=st+S0/2,d0=t0[0]+f0[0]*Y+x0[0]*(V.hw+.06),L0=t0[1]+f0[1]*Y+x0[1]*(V.hw+.06);let Q0=!q0(d0,L0)&&!j0(d0,L0);for(const Nt of Wo)Nt!==V&&Cs(Nt,d0,L0).d<Nt.hw+.1&&(Q0=!1);for(const Nt of co)vo(Nt,d0,L0,.05)&&(Q0=!1);d0>Zt.x0&&d0<Zt.x1&&L0>Zt.z0&&L0<Zt.z1&&(Q0=!1);const pt=V.id==="pool-link"||V.id==="elena-north"&&Y<_r+8.8,yt=V.id==="cervantes"&&p0>0&&Math.abs(Et(p,d0,L0)[0])<.72,$0=V===Lr||V===wc&&(X>0||Y>29.6||Y<(p0>0?18.6:10)),at=V.id==="cervantes"&&p0<0&&tt(d0,L0);(yt||pt||$0||at)&&(Q0=!1);const ut=V.id==="cervantes"&&Na(d0,L0);Q0&&!ut&&z0===null&&(z0=st),(!Q0||ut)&&W0(st);const ht=t0[0]+f0[0]*Y+x0[0]*(V.front+.15),lt=t0[1]+f0[1]*Y+x0[1]*(V.front+.15);let bt=!q0(ht,lt)&&!j0(ht,lt)&&!sc(ht,lt,.3);for(const Nt of Wo)Nt!==V&&Cs(Nt,ht,lt).d<Nt.front+.05&&(bt=!1);Math.hypot(ht+145.08,lt-52.69)<3.3&&(bt=!1),($0||at||pt||V.id==="elena-north"&&p0>0&&Y>33||V.id==="cervantes"&&p0>0&&K+Y>12.5)&&(bt=!1),bt&&F0===null&&(F0=st),bt||X0(st);const Mt=(V.hw+.15+V.front)/2,dt=t0[0]+f0[0]*Y+x0[0]*Mt,Rt=t0[1]+f0[1]*Y+x0[1]*Mt,[kt,qt]=Et(Vt,dt,Rt);!(kt>-.8&&kt<4.2&&qt<-.7&&qt>-3)&&Q0&&!q0(dt,Rt)&&!sc(dt,Rt,.1)&&Math.round(Y/S0)%2===0&&d.push({x:dt,z:Rt,nx:x0[0],nz:x0[1],width:V.front-V.hw-.2,lane:V.id,s:K+Y})}W0(Z),X0(Z)}K+=Z}}n.painted.obox((Zt.x0+Zt.x1)/2,Zt.z1+.1,1,0,Zt.x1-Zt.x0,.2,0,.5),s3(n),n5(n),c5(t,e);const K0=(V,K,X=!0,t0="")=>{if(!V.vertexCount)return;const u0=new Xt(V.build(),K);u0.castShadow=X,u0.receiveShadow=!0,u0.name=t0,t.add(u0)};K0(O,It({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),K0(b0,It({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:Co},surface:`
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
  vec2 centre = axis*(${Ke.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),K0(s,Or(),!0,"eva-whitewash"),K0(n.stucco,e.stucco,!0,"stucco"),K0(n.painted,e.painted,!0,"painted"),K0(n.glass,e.glass,!1,"glass"),K0(n.timber,e.timber,!0,"timber"),K0(n.timberDark,e.timberDark,!0,"timberDark"),K0(n.ironG,e.ironGreen,!0,"ironG"),K0(n.ironB,e.ironBlack,!0,"ironB"),K0(n.terra,e.terracotta,!0,"terra"),K0(n.eaveClay,e.pot,!0,"eave-course"),K0(n.roof,e.roof,!0,"roof"),K0(n.soffit,e.painted,!1,"soffit"),K0(n.lantern,e.lanternPane,!1,"lantern"),K0(n.pane,e.lanternPane,!1,"lantern-panes");{const V=new C1(.032,12,8);for(const K of a){const X=new Xt(V,e.bulb);X.position.set(K.x,K.y,K.z),X.scale.set(1,1.35,1),t.add(X)}}if(Ze.length){const V=new Xt(en(Ze),e.ironBlack);V.castShadow=!0,V.receiveShadow=!0,V.name="lantern-iron",t.add(V)}if(bn.length){const V=new Xt(en(bn),e.terracotta);V.castShadow=!0,V.receiveShadow=!0,V.name="tile-mouths",t.add(V)}K0(o,e.junctionStone,!0,"elena-inserts"),K0(o0,f3(),!1,"elena-lion-border"),K0(n.ceramic,e.ceramicBlue,!1,"ceramic"),K0(n.awning,e.awning,!0,"awnings"),K0(n.shutterG,e.timberGreen,!0,"shutters-green"),K0(n.coir,e.coir,!1,"doormats"),K0(n.hose,e.hose,!0,"hose"),K0(n.rubber,e.rubber,!1,"rubber");for(const[V,K]of b.entries()){const X=new Xt(K,V<2?e.painted:e.stucco);X.castShadow=!0,X.receiveShadow=!0,t.add(X)}{const[V,K]=n0(wt,wo/2,0),[X,t0]=n0(Ge,ro/2,0),u0=f0=>Math.min(Math.hypot(f0[0]-V,f0[1]-K),Math.hypot(f0[0]-X,f0[1]-t0)),Z=F1.slice().sort((f0,p0)=>u0(f0)-u0(p0)).slice(0,24);Ft.uStains.value.forEach((f0,p0)=>Z[p0]?f0.set(Z[p0][0],Z[p0][1],Z[p0][2],Z[p0][3]):f0.set(0,0,0,0))}return{group:t,masses:r,lanterns:c,climbers:l,beds:d,signs:h,bulbs:a}}function M3(){return{stucco:Vc(),stuccoWarm:Vc(new Tt(1,.97,.92),"stuccoWarm"),painted:Al(),glass:ql(),timber:P1(new Tt(.3,.15,.07),"timber"),timberDark:P1(new Tt(.16,.085,.045),"timberDark"),timberBench:P1(new Tt(.11,.07,.045),"timberBench"),ironGreen:Qa(new Tt(.035,.085,.055),"ironGreen"),ironBlack:Qa(new Tt(.018,.018,.02),"ironBlack"),terracotta:Il(),rubber:El(),roof:Dl(),leaves:Ta("leaves",.72),bracts:Ta("bracts",.6),fronds:Ta("fronds",.5),bark:K1(),palmBark:K1(new Tt(.24,.19,.13),"palmbark"),pot:Gl(),ceramicBlue:J1(null,new Tt(.55,.62,.78),"ceramicBlue"),ceramicWhite:J1(null,new Tt(.8,.8,.76),"ceramicWhite"),coping:Wl(),steel:Ll(),poolTile:jl(),awning:Rl(),lantern:Uc(7),lanternPane:Fl(),bulb:Uc(55),foliageCore:Cl(),brass:_l(),lawnLime:It({key:"elena-rim",surface:`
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
}`}),junctionStone:It({key:"elena-aggregate",surface:Vr+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${Vt.ox},${Vt.oz});
  vec2 axis = vec2(${Vt.ax},${Vt.az});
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
}`}),lawn:It({key:"elena-turf",uniforms:{uPoolPlan:{value:Wr()}},surface:`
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
}`}),cushion:fn(new Tt(.72,.68,.6),"cushion"),lounger:fn(new Tt(.75,.74,.72),"loungerframe"),lifeRing:fn(new Tt(.75,.12,.06),"lifering"),lifeRingWhite:fn(new Tt(.8,.8,.78),"liferingw"),soil:fn(new Tt(.12,.08,.05),"soil"),timberGreen:P1(new Tt(.035,.11,.06),"timberGreen"),coir:Nl(),hose:fn(new Tt(.03,.22,.06),"hose"),soilMound:Vl()}}function S3(e,o,t){const{water:s,id:n}=o,a=new Ut,c=new Ut,l=new Ut;l.horizontal(s,gl);const d=s.map(([h,m],f)=>{const[r,u]=s[(f+s.length-1)%s.length],[i,g]=s[(f+1)%s.length],x=Math.hypot(g-u,i-r);return(w,v)=>[h+(g-u)*w/x,v,m-(i-r)*w/x]});let p=0;for(let h=0;h<s.length;h++){const m=(h+1)%s.length,f=d[h],r=d[m],u=p+Math.hypot(s[h][0]-s[m][0],s[h][1]-s[m][1]);c.quadUV(f(0,-.4),r(0,-.4),r(0,0),f(0,0),[p,-.4],[u,-.4],[u,0],[p,0]);const i=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let g=1;g<i.length;g++){const x=i[g-1],w=i[g];a.quadUV(f(...x),r(...x),r(...w),f(...w),[p,0],[u,0],[u,.03],[p,.03])}p=u}for(const[h,m,f]of[[c,t.poolTile,"mosaic"],[a,t.coping,"coping"],[l,Bl(o),"water"]]){const r=new Xt(h.build(),m);r.name=n+"-"+f,r.receiveShadow=!0,r.castShadow=f==="coping",e.add(r)}}function z3(e,o){const t=new Mo;t.name="pool-gardens";const s=[];for(const f of o)S3(t,f,e);const n=[],a=(f,r=.022)=>{const u=new g1(f.map(i=>new l0(...i)));n.push(new i1(u,f.length*7,r,10,!1))},c=(f,r)=>{n.push(new Po(.055,.07,.028,16).translate(f,.014,r))};function l(f,r,u){const[i,g]=u,x=r[0]-f[0],w=r[1]-f[1],v=Math.hypot(x,w);for(const S of[-1,1]){const[y,z]=S<0?f:r,b=i+x*S/2,M=g+w*S/2;c(y,z),a([[y,0,z],[y,.59,z],[(y+b)/2,.79,(z+M)/2],[b,.56,M],[b,-.96,M]]),s.push({x:y,z,r:.09})}for(const S of[-.12,-.44,-.76])n.push(new $o(v,.028,.1).rotateY(-Math.atan2(w,x)).translate(i,S,g))}for(const f of o)for(const r of f.ladders??[])l(...r);for(const{steps:f}of o){if(!f)continue;const{start:[r,u],forward:[i,g]}=f;for(const x of[-.35,.35]){const w=(S,y)=>[r+S*i-x*g,y,u+S*g+x*i],v=w(-.35,0);c(v[0],v[2]),a([v,w(-.35,.68),w(-.21,.86),w(.12,.8),w(.95,.39),w(1.11,.21),w(1.11,-.74)]),s.push({x:v[0],z:v[2],r:.08})}}for(const[f,r]of o.flatMap(u=>u.showers??[]))c(f,r),a([[f,0,r],[f,1.8,r],[f-.03,1.99,r],[f-.19,2.13,r],[f-.33,2.13,r],[f-.36,2.09,r]],.024),n.push(new Po(.031,.068,.046,20).translate(f-.36,2.07,r)),n.push(new Po(.027,.03,.07,16).rotateZ(Math.PI/2).translate(f-.041,1.04,r)),s.push({x:f,z:r,r:.07});const d=[],p=[];for(const[f,r]of o.flatMap(u=>u.covers??[]))d.push(new Po(.14,.14,.008,48).translate(f,.004,r)),p.push(new Po(.012,.012,.003,12).translate(f+.08,.009,r));for(const[f,r]of o.flatMap(u=>u.drains??[])){const u=new Ut;u.box(f-.19,0,r-.19,f+.19,.006,r+.19),d.push(u.build()),p.push(new Po(.15,.15,.006,48).translate(f,.009,r));for(const i of[.054,.079,.104,.129])n.push(new Zs(i,.004,6,48).rotateX(Math.PI/2).translate(f,.013,r));for(let i=0;i<4;i++)n.push(new $o(.27,.005,.008).rotateY(i*Math.PI/4).translate(f,.014,r));n.push(new Po(.042,.042,.01,24).translate(f,.015,r))}for(const[f,r]of[[d,e.coping],[p,e.ironBlack]]){if(!f.length)continue;const u=new Xt(en(f),r);u.receiveShadow=!0,t.add(u)}const h=[],m=[];for(const{centre:f,rings:r}of o)for(const[u,i]of r??[]){const g=Math.atan2(f[0]-u,f[1]-i);c(u,i),n.push(new Po(.025,.031,1.23,12).translate(u,.615,i));const x=w=>w.translate(0,0,.104).rotateY(g).translate(u,.92,i);n.push(new $o(.042,.04,.21).rotateY(g).translate(u+.08*Math.sin(g),1.135,i+.08*Math.cos(g))),h.push(x(new Zs(.287,.064,14,56)));for(let w=0;w<4;w++)m.push(x(new Zs(.287,.066,14,6,.32).rotateZ(w*Math.PI/2-.16))),m.push(x(new Zs(.351,.006,6,16,Math.PI/2).rotateZ(w*Math.PI/2)));s.push({x:u,z:i,r:.13})}for(const[f,r]of[[n,e.steel],[h,e.lifeRing],[m,e.lifeRingWhite]]){if(!f.length)continue;const u=new Xt(en(f),r);u.castShadow=u.receiveShadow=!0,t.add(u)}return{group:t,obstacles:s}}function k3(e){const{group:o,obstacles:t}=z3(e,[fa,ha]),s=new Ut,n=new Ut;s.box(-.55,0,-.45,.55,.51,.45),s.box(-.575,.51,-.475,.575,.57,.475);for(const a of[-1,1]){const c=a*.265;n.box(c-.235,.048,.45,c+.235,.477,.454);for(let l=0;l<10;l++)s.box(c-.228,.062+.04*l,.454,c+.228,.09+.04*l,.472);n.box(c-.02,.38,.471,c+.02,.42,.485)}for(const[a,c]of[[s,e.painted],[n,e.ironBlack]]){const l=new Xt(a.build(),c);l.position.set(-171.28,0,19.6),l.rotation.y=40.1*Math.PI/180,l.castShadow=l.receiveShadow=!0,o.add(l)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function P3(e,o,t=!1){const n=Math.max(96,Math.round(512/o*.22)),a=document.createElement("canvas");a.width=512,a.height=n;const c=a.getContext("2d");c.fillStyle="#e9e6dc",c.fillRect(0,0,512,n);const l=Math.max(1,Math.round(o/.15));c.strokeStyle="rgba(120,120,110,0.55)",c.lineWidth=2;for(let p=1;p<l;p++)c.beginPath(),c.moveTo(p/l*512,0),c.lineTo(p/l*512,n),c.stroke();if(c.strokeStyle="#1d3f8f",c.lineWidth=n*.06,c.strokeRect(n*.07,n*.07,512-n*.14,n-n*.14),c.fillStyle="#1d3f8f",c.font="600 "+Math.round(n*.5)+"px Georgia, 'Times New Roman', serif",c.textAlign="center",c.textBaseline="middle",c.fillText(e,512/2,n*.54,512*.86),e==="CALLE ELENA 18 36"){c.clearRect(0,0,512,n);let p=0;for(const h of e.split(" ")){const m=h.length*34;c.fillStyle="#14181e",c.fillRect(p,15,m,66),c.fillStyle="#faf9ed",c.font="bold 44px Georgia, serif",c.fillText(h,p+m/2,50,m-6),p+=m+12}}if(t||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const p=512/e.length;c.clearRect(0,0,512,n),c.font="bold "+Math.round(n*.81)+"px Georgia, serif",[...e].forEach((h,m)=>{h!==" "&&(c.fillStyle="#181923",c.fillRect(m*p+1,0,p-2,n),c.fillStyle="#fffced",c.fillText(h,(m+.5)*p,n*.54,p-5))})}const d=new v1(a);return d.colorSpace=dc,d.anisotropy=4,d}function Un(e,o=18){return new xr(e.map(([t,s])=>new _e(t,s)),o)}function A3(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Ut,t=64,s=o.vertex([0,-.008,0],[0,-1,0],0,0),n=o.vertex([0,.009,0],[0,1,0],0,0);let a=[];for(const[d,p,h]of e){const m=h*Math.PI/180,f=Array.from({length:t},(r,u)=>{const i=2*Math.PI*u/t,g=Math.cos(i),x=Math.sin(i),w=g*d/1e3,v=x*d/1e3;return o.vertex([w,p/1e3,v],[g*Math.sin(m),Math.cos(m),x*Math.sin(m)],w,v)});for(let r=0;r<t;r++){const u=(r+1)%t;a.length?(o.tri(a[r],f[r],f[u]),o.tri(a[r],f[u],a[u])):o.tri(s,f[r],f[u])}a=f}for(let d=0;d<t;d++)o.tri(n,a[(d+1)%t],a[d]);const c=It({key:"elena-lawn-cover",surface:`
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
}`}),l=new Xt(o.build(),c);return l.name="elena-lawn-cover",l.position.set(-154.68,.098,61.42),l.receiveShadow=!0,l}function T3(e,o){const t=new Mo;t.name="props";const s=[],n=[];for(const v of o.signs){const S=v.h??(v.text.length<=3?.18:.22),y=new wr(v.w,S),z=J1(P3(v.text,v.w,v.darkTiles),new Tt(.8,.8,.76),"sign-"+v.text.replace(/\s/g,"")),b=new Xt(y,z);b.position.set(v.x+v.nx*.012,v.y,v.z+v.nz*.012),b.lookAt(v.x+v.nx,v.y,v.z+v.nz),t.add(b)}const a=Un([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),c=Un([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),l=Un([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),d=Un([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),p=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],h=Un(p,32),m=h.getIndex().array,f=(p.length-1)*6,r=[],u=[];for(let v=0;v<m.length;v+=f){const S=v+f;r.push(...m.subarray(v,S-6)),u.push(...m.subarray(S-6,S))}h.setIndex(r.concat(u)),h.clearGroups(),h.addGroup(0,r.length,0),h.addGroup(r.length,u.length,1);const i=It({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${gt.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${wt.ox},${wt.oz}), vec2(${wt.cx},${wt.cz})));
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
    }`}),g=(v,S,y,z,b="none",M=!1,P=0)=>{const I=P?new Xt(h,[i,e.soil]):new Xt(M?l:z?a:c,M?e.ceramicBlue:e.pot);P&&!z&&I.scale.set(.66,.64,.66),I.position.set(v,S+(P?.012*(z?1:.7):.03),y);const E=new Xt(d,P?i:e.pot);E.position.set(v,S,y),E.scale.setScalar(z?1:.7),E.receiveShadow=!0,t.add(E),I.rotation.y=v*3.1,I.castShadow=!0,I.receiveShadow=!0,t.add(I);const q=z?.5:M?.55:.31;s.push({x:v,y:S+q+(P&&z?.47-P*.055:z?.45:.26),z:y,r:P&&z?.46:z?.48:.28,n:z?520:180,flower:b,hall:!!P}),n.push({x:v,z:y,r:z?.38:.25})};for(const v of[-1,1]){const[S,y]=n0(wt,8.25,v);g(S,gt,y,!0,"none",!1,v)}const x=new Ut,w=new Ut;for(const[v,S]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[y,z]=n0(wt,v,S),b=(M,P,I,E,q,A,T)=>{const[D,G]=n0(wt,v+P,S+I);M.obox(D,G,wt.ax,wt.az,E,q,gt+A,gt+T)};b(x,0,0,.677,.395,0,.255),b(w,0,0,.636,.357,.255,.292);for(const M of[-1,1])b(x,M*.33,0,.04,.42,.255,.314),b(x,0,M*.19,.62,.04,.255,.314);n.push({x:y,z,r:.25}),s.push({x:y,y:gt+.57,z,r:.28,n:180,flower:"none",hall:!0});for(let M=0;M<3;M++){const[P,I]=n0(wt,v+.24*M,S);s.push({x:P,y:gt+.81+M*.23+(S>0?.12:0),z:I,r:.34+.03*M,n:235,hall:!0})}}for(const v of[new Xt(x.build(),e.painted),new Xt(w.build(),e.soil)])v.castShadow=v.receiveShadow=!0,v.name="elena-hedge-bed",t.add(v);for(const[v,S,y]of[[1.78,-ve+.35,!0],[1.68,ve-.35,!0],[5.6,-ve+.3,!1]]){const[z,b]=n0(Ge,v,S);g(z,Jt,b,y,"none",!y)}for(const v of[-1,1]){const[S,y]=n0(Te,bo-1.72,v*.86);g(S,Jt,y,!1,"red")}for(const[v,S]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])g(v,0,S,!1,"red");{const v=new Ut,[S,y]=n0(Ge,5.75,ve-.28),z=Ge.ax,b=Ge.az;for(let P=-2;P<=2;P++)v.obox(S+Ge.cx*P*.082,y+Ge.cz*P*.082,z,b,1.5,.074,.42,.46);for(const P of[.55,.67,.79])v.obox(S+Ge.cx*.17,y+Ge.cz*.17,z,b,1.5,.045,P,P+.105);for(const P of[-.65,.65])v.obox(S+z*P,y+b*P,z,b,.06,.4,0,.42),v.obox(S+z*P+Ge.cx*.17,y+b*P+Ge.cz*.17,z,b,.05,.05,.42,.9);const M=new Xt(v.build().translate(0,Jt,0),e.timberBench);M.castShadow=!0,M.receiveShadow=!0,t.add(M),n.push({x:S+z*.5,z:y+b*.5,r:.35},{x:S-z*.5,z:y-b*.5,r:.35})}return t.add(A3()),{group:t,balls:s,obstacles:n}}const I3=`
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
}`,E3=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function D3(e){const o=new Mo;o.name="motes";const t=[];for(const n of e){const a=new Float32Array(n.n*3),c=new Float32Array(n.n*4);for(let u=0;u<n.n;u++)c[u*4]=Math.random(),c[u*4+1]=Math.random(),c[u*4+2]=Math.random(),c[u*4+3]=Math.random();const l=new Vo;l.setAttribute("position",new Sc(a,3)),l.setAttribute("aSeed",new Sc(c,4));const d=n.a1-n.a0,p=n.c1-n.c0,h=new fc({vertexShader:I3,fragmentShader:E3,uniforms:{uTime:Ft.uTime,uSunColor:Ft.uSunColor,tShadow:{value:null},uShadowMat:{value:new $e},uBoxMin:{value:new l0(0,n.y0,0)},uBoxSize:{value:new l0(d,n.y1-n.y0,p)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Wi,depthWrite:!1,transparent:!0}),m=new _i(l,h);m.frustumCulled=!1;const[f,r]=n0(n.f,n.a0,n.c0);m.matrixAutoUpdate=!1,m.matrix.makeBasis(new l0(n.f.ax,0,n.f.az),new l0(0,1,0),new l0(n.f.cx,0,n.f.cz)),m.matrix.setPosition(f,0,r),m.renderOrder=20,o.add(m),t.push(h)}return{group:o,bind:(n,a)=>{const c=n.shadow.map;for(const l of t)l.uniforms.tShadow.value=c?c.texture:null,l.uniforms.uShadowMat.value.copy(n.shadow.matrix),l.uniforms.uPx.value=a,l.uniforms.uBias.value=Math.abs(n.shadow.bias)*1.5+3e-4,l.visible=!!c}}}async function q3(e,o,t){const s=new Mo;s.name="world";const n=M3(),a=()=>new Promise(R=>setTimeout(R,0));o(.05,"Laying the terracotta");const c=Tl($l(Xl)),l=new Xt(H5(Zr),c);l.receiveShadow=!0,l.name="ground",s.add(l);{const R=new Vo,W=[[1,wo,-Ct,.12],[Ke.level.rampLength,wo,.12,Ct],[wo,Ie.a1,-Ie.hw,Ie.hw],[He.a0,He.a1+.3,-1.7,He.hw]],L=[],_=[];for(const[F,U,O,o0]of W){const v0=L.length/3;for(const[M0,w0]of[[F,O],[U,O],[U,o0],[F,o0]]){const[E0,O0]=n0(wt,M0,w0);L.push(E0,gt,O0)}_.push(v0,v0+2,v0+1,v0,v0+3,v0+2)}if(R.setAttribute("position",new Pe(L,3)),R.setAttribute("normal",new Pe(L.map((F,U)=>U%3===1?1:0),3)),R.setAttribute("uv",new Pe(new Array(L.length/3*2).fill(0),2)),R.setIndex(_),R.computeVertexNormals(),R.getAttribute("normal").getY(0)<0){for(let F=0;F<_.length;F+=3)[_[F+1],_[F+2]]=[_[F+2],_[F+1]];R.setIndex(_),R.computeVertexNormals()}const H=new Xt(R,c);H.receiveShadow=!0,s.add(H)}await a();const d=new Ut,p=(R,W,L,_,N,H,F=H)=>{const U=(O,o0,v0)=>{const[M0,w0]=n0(R,O,o0);return[M0,v0,w0]};d.quad(U(W,_,H),U(W,N,H),U(L,N,F),U(L,_,F))},h=-1.075;p(Vt,0,so,h,.02,0,Jt);const[m,f]=n0(Vt,0,h),[r,u]=n0(Vt,so,h),i=[-Vt.cx,0,-Vt.cz];d.tri(d.vertex([m,0,f],i,0,0),d.vertex([r,Jt,u],i,so,Jt),d.vertex([r,0,u],i,so,0)),io.forEach((R,W)=>p(Vt,R,io[W+1]??so,.02,.78,Jt*(W+1)/io.length)),s.add(J5(n,c)),s.add(O5(n)),s.add(U5(n,c)),s.add(X5(n,t.foliageDensity)),p(Vt,so,yr,-1.12,1.12,Jt);const g=(R,W=!1)=>{const L=F=>Et(Vt,...n0(Ge,F,R))[1],_=W?ro:(-1.12-L(0))/(L(1)-L(0)),[N,H]=n0(Ge,_,R);return[N,Jt+(W?.001:0),H]};d.quad(g(-ve),g(ve),g(ve,!0),g(-ve,!0)),p(Io,0,ne.end,-.64,ne.across[0],0,.5),ne.risers.forEach((R,W)=>p(Io,R+Vs,ne.risers[W+1]??ne.end,ne.across[0],ne.across[1],.5*(W+1)/ne.risers.length)),s.add(Q5(n));const x=Wo.find(R=>R.id==="miguel-inner");for(let R=1;R<x.pts.length;R++){const[W,L]=x.pts[R-1],[_,N]=x.pts[R],H=Qt([W,L],[_-W,N-L]);p(H,-.07,Math.hypot(_-W,N-L)+.07,-1.15,1.15,Jt+5e-4*R)}const w=(R,W)=>{const[L,_]=n0(Te,-.35,R);if(W)return[L,Jt+.002,_];const H=(-1.5-Et(Ve,L,_)[1])/(Te.ax*Ve.cx+Te.az*Ve.cz);return[L+Te.ax*H,Jt,_+Te.az*H]};d.quad(w(-1.27,!0),w(1.27,!0),w(1.27,!1),w(-1.27,!1)),Cr.draw(d);const v=new Xt(d.build(),c);v.receiveShadow=!0,v.name="cervantes-upper-lane",s.add(v),o(.2,"Raising the walls");const S=y3(n);S.signs.push(...w2),s.add(S.group),s.add(Hl(n,t.foliageDensity,!1)),await a(),o(.45,"Filling the pools");const y=k3(n);s.add(y.group);const z=T3(n,S);s.add(z.group),await a();const b=[...y.obstacles,...z.obstacles],M=(R,W)=>{if(t5(R,W))return!1;const[L,_]=Et(wt,R,W);if(L>=Ie.a1-.34&&L<=He.a1&&Math.abs(_)<He.hw)return!1;const N=L>wo-.55?1.15:Ct;let H=L>=-1.38&&L<Ie.a1-.34&&Math.abs(_)<N-.22;if(Xa(L,_,.22)&&(H=!0),L>=0&&L<Ie.a1&&Math.abs(_)<Ct&&!H)return!1;for(const Y0 of Wo){const b0=Cs(Y0,R,W);b0.d<=Y0.hw-.05&&b0.s>=Y0.walk[0]&&b0.s<=Y0.walk[1]&&(H=!0)}if(!H)for(const Y0 of co)vo(Y0,R,W,-.22)&&(H=!0);!H&&R>Zt.x0+.25&&R<Zt.x1&&W>Zt.z0+.25&&W<Zt.z1-.25&&(H=!0),!H&&R>-137.65&&R<-119.7&&W>85.8&&W<99.3&&(H=Ya(R,W)||R>-137.58+Math.max(0,W-89.43)*.45&&R<-121&&W>86.3&&W<98);const[F,U]=Et(x1,R,W);F>=-.56&&F<Ns-.22&&Math.abs(U)<.31&&(H=!0);const[O,o0]=Et(Io,R,W);if(O>=0&&O<ne.end&&(o0<-.6||o0>ne.across[1])&&Math.abs(o0)<1.4||O>2.4&&O<3.7&&Math.abs(o0)>.61&&Math.abs(o0)<1.4||(H=l2(R,W)||rl(R,W)||Gc(R,W)||(p2(R,W)??H),Xi(R,W)||!H&&!$i(R,W))||W>89&&W<101&&R<-134&&R>-140&&(We(R,W,oc)||Fo(R,W,oc)<.22))return!1;const[v0,M0]=Et(Te,R,W);if(v0>bo-1.39&&v0<bo-.78&&Math.abs(M0)>.8&&Math.abs(M0)<1.8||v0>-.78&&v0<.1&&Math.abs(M0)>.63&&Math.abs(M0)<1.9)return!1;const[w0,E0]=Et(je,R,W);if(w0>-1&&w0<.4&&Math.abs(E0)>.51&&Math.abs(E0)<3.9)return!1;const[O0,G0]=Et(Ge,R,W);if(Math.abs(O0-ro+.15)<.36&&Math.abs(G0)>.9&&Math.abs(G0)<ve+.3||O0>Go-.48&&O0<Go+.15&&Math.abs(G0)>1.14&&Math.abs(G0)<1.94||pl(R,W,.38)||ul(R,W,.38))return!1;for(const Y0 of b)if(Math.hypot(R-Y0.x,W-Y0.z)<Y0.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const P=c3(n,S,t.foliageDensity,(R,W,L)=>sc(R,W,L),z.balls);s.add(P.group);const I=Zl(P.group,n,t.foliageDensity);for(const R of P.obstacles)b.push(R);await a();const E=[];for(const R of S.lanterns.filter(W=>W.hanging)){const W=new Ci(16761993,1.3,6.5,2);W.position.set(R.x,R.y-.9,R.z),W.castShadow=!1,s.add(W),E.push(W)}const q=[];{const[R,W]=n0(wt,wo/2,0);q.push([R,W,wt.ax,wt.az,wo/2,Ct,gs,2.4]);const[L,_]=n0(Ge,(ro+Go)/2,0),[N,H]=n0(Te,bo/2,0);q.push([N,H,Te.ax,Te.az,bo/2,1.27,Bo,1.5]),q.push([L,_,Ge.ax,Ge.az,(ro-Go)/2,ve,Bo,2.2])}Wn("covered passages",q.length,Ft.uCoverA.value.length),q.forEach((R,W)=>{Ft.uCoverA.value[W].set(R[0],R[1],R[2],R[3]),Ft.uCoverB.value[W].set(R[4],R[5],R[6],R[7])});const A=q.map(R=>({cx:R[0],cz:R[1],ax:R[2],az:R[3],halfLen:R[4]+1.2,halfWidth:R[5]+.2,height:R[6]+.2,density:.2}));{const R=Ie.a0,W=He.a1,[L,_]=n0(wt,(R+W)/2,0);A.push({cx:L,cz:_,ax:wt.ax,az:wt.az,halfLen:(W-R)/2,halfWidth:Ie.hw+.2,height:3.6,density:.18})}Wn("shaft air boxes",A.length,De.air);const T=(R,W)=>{for(const L of q){const _=R-L[0],N=W-L[1],H=_*L[2]+N*L[3],F=-_*L[3]+N*L[2];if(Math.abs(H)<L[4]&&Math.abs(F)<L[5]+.1)return Math.min(1,(L[4]-Math.abs(H))/2)}return 0},D=(R,W)=>{for(const N of Yr.mats){const H=R-N.x,F=W-N.z,U=Math.cos(N.angle),O=Math.sin(N.angle);if(Math.abs(U*H+O*F)<N.along&&Math.abs(-O*H+U*F)<N.across)return"pebble"}const[L,_]=Et(wt,R,W);if(Xa(L,_)&&Math.abs(_)>Ct)return"tile";if(L>0&&L<1.65&&_>.12&&_<Ct)return"rubber";for(const N of co)if(vo(N,R,W)&&N.kind===2)return"glaze";if(Gc(R,W)&&Ar(R,W)[0]>=.15)return"tile";if(Ya(R,W)||W>85&&R>-139)return"deck";for(const N of Wo)if(Cs(N,R,W).d<N.hw&&N.kind===2)return"glaze";return"tile"},G=D3([{f:wt,a0:.2,a1:wo,c0:-Ct+.05,c1:Ct-.05,y0:gt+.1,y1:gs-.1,n:1400},{f:wt,a0:wo,a1:He.a1,c0:-1.7,c1:He.hw,y0:gt+.1,y1:3.3,n:1600}]);s.add(G.group),e.add(s),o(1,"Ready");const C=[...P.emitters,{x:Ka[0],z:Ka[1],kind:"pool"},{x:Za[0],z:Za[1],kind:"pool"}];return{group:s,sections:I,mats:n,arch:S,walkable:M,groundY:jr,surfaceAt:D,coverAt:T,airs:A,lights:E,emitters:C,motes:G}}const R3=2.1,ir=3.8,G3=.75;class W3{constructor(o){ot(this,"x",0);ot(this,"z",0);ot(this,"yaw",0);ot(this,"pitch",0);ot(this,"eye",1.62);ot(this,"y",0);ot(this,"vx",0);ot(this,"vz",0);ot(this,"phase",0);ot(this,"crouchT",0);ot(this,"yawVel",0);ot(this,"dip",0);ot(this,"lastGround",0);ot(this,"onStep",null);ot(this,"speed",0);this.env=o}teleport(o,t,s,n,a){this.x=o,this.z=t,this.yaw=s*Math.PI/180,this.pitch=n*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,t,s){var z;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const n=t.crouch?1:0;this.crouchT+=(n-this.crouchT)*Math.min(1,o*8);const a=t.crouch?G3:t.run?ir:R3,c=Math.sin(this.yaw),l=-Math.cos(this.yaw),d=Math.cos(this.yaw),p=Math.sin(this.yaw);let h=c*t.move.y+d*t.move.x,m=l*t.move.y+p*t.move.x;const f=Math.hypot(h,m);f>1&&(h/=f,m/=f);const r=h*a,u=m*a,i=f>.01?7:9;this.vx+=(r-this.vx)*Math.min(1,o*i),this.vz+=(u-this.vz)*Math.min(1,o*i);const g=this.x,x=this.z,w=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let b=0;b<w;b++){const M=this.vx*o/w,P=this.vz*o/w,I=this.x+M,E=this.z+P;this.env.walkable(I,E)?(this.x=I,this.z=E):this.env.walkable(I,this.z)?(this.x=I,this.vz*=.5):this.env.walkable(this.x,E)?(this.z=E,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const v=Math.hypot(this.x-g,this.z-x);this.speed=o>0?v/o:0;const S=this.env.groundY(this.x,this.z);Math.abs(S-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=S,this.y+=(S-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const y=this.phase;this.phase+=v*(t.run?2.15:2.6),Math.floor(y/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((z=this.onStep)==null||z.call(this,this.speed))}apply(o,t,s){const n=this.eye-(this.eye-1.05)*this.crouchT,a=t,c=Math.min(1,this.speed/ir),l=Math.abs(Math.sin(this.phase))*(.022+.03*c)*a*Math.min(1,this.speed/.6),d=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),p=Math.sin(s*1.6)*.004*a,h=Math.cos(this.yaw),m=Math.sin(this.yaw);o.position.set(this.x+h*d,this.y+n+l+p-this.dip*a,this.z+m*d),o.rotation.order="YXZ";const f=ee.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*c;o.rotation.set(this.pitch+Math.sin(s*.9)*.002*a,-this.yaw,f)}}function lr(e,o,t=!1){const s=Math.floor(e.sampleRate*o),n=e.createBuffer(2,s,e.sampleRate);for(let a=0;a<2;a++){const c=n.getChannelData(a);let l=0,d=0,p=0;for(let h=0;h<s;h++){const m=Math.random()*2-1;t?(l=.99765*l+m*.099,d=.963*d+m*.2965,p=.57*p+m*1.0526,c[h]=(l+d+p+m*.1848)*.18):c[h]=m}}return n}function fr(e,o,t){const s=Math.floor(e.sampleRate*o),n=e.createBuffer(2,s,e.sampleRate);for(let a=0;a<2;a++){const c=n.getChannelData(a);for(let l=0;l<s;l++){const d=l/e.sampleRate;c[l]=(Math.random()*2-1)*Math.pow(1-d/o,3)*.5}for(const l of t){const d=Math.floor((l+a*.0031)*e.sampleRate);d<s&&(c[d]+=.6*(1-l/o))}}return n}class _3{constructor(o){ot(this,"ctx",null);ot(this,"master");ot(this,"dry");ot(this,"wetIn");ot(this,"wetOut");ot(this,"passageSend");ot(this,"courtSend");ot(this,"noise");ot(this,"pink");ot(this,"cicadas",[]);ot(this,"pools");ot(this,"poolGain");ot(this,"poolPanner");ot(this,"outside");ot(this,"nextSong",0);ot(this,"nextVoice",0);ot(this,"birds");ot(this,"whistle");ot(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=lr(t,3),this.pink=lr(t,6,!0);const s=t.createBiquadFilter();s.type="highpass",s.frequency.value=36;const n=t.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(s).connect(n).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=t.createConvolver();a.buffer=fr(t,.75,[.009,.018,.027,.041,.055]);const c=t.createConvolver();c.buffer=fr(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(c).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const s=this.ctx.createBufferSource();return s.buffer=o,s.loop=!0,s.playbackRate.value=t,s.loopStart=Math.random()*.5,s.start(0,Math.random()*o.duration),s}panner(o,t,s,n=3,a=1.2){const c=this.ctx.createPanner();return c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=n,c.rolloffFactor=a,c.positionX.value=o,c.positionY.value=t,c.positionZ.value=s,c}beds(){const o=this.ctx;{const n=this.loop(this.pink,1),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=1400,a.Q.value=.4;const c=o.createGain();c.gain.value=.016;const l=o.createOscillator();l.frequency.value=.07;const d=o.createGain();d.gain.value=.009,l.connect(d).connect(c.gain),l.start(),n.connect(a).connect(c).connect(this.outside)}for(const[n,a,c]of[[-214,8.3,.67],[-75,11.8,.84]]){const l=o.createBiquadFilter();l.type="lowpass",l.frequency.value=750,l.Q.value=-3;const d=o.createGain();d.gain.value=.037;const p=o.createOscillator();p.frequency.value=1/a;const h=o.createGain();h.gain.value=.022,p.connect(h).connect(d.gain);const m=o.createGain();m.gain.value=420,p.connect(m).connect(l.frequency),p.start(),this.loop(this.pink,c).connect(l).connect(d).connect(this.panner(n,0,250,85,.35)).connect(this.outside)}const t=this.birds,s=[];for(const n of t)s.every(a=>Math.hypot(a.x-n.x,a.z-n.z)>12)&&s.push(n);for(const n of s.slice(0,7)){const a=this.loop(this.noise,1),c=o.createBiquadFilter();c.type="bandpass",c.frequency.value=4200+Math.random()*2500,c.Q.value=6;const l=o.createGain();l.gain.value=0;const d=o.createOscillator();d.type="square",d.frequency.value=55+Math.random()*60;const p=o.createGain();p.gain.value=.5,d.connect(p).connect(l.gain),d.start();const h=o.createGain();h.gain.value=0;const m=this.panner(n.x,3.5,n.z,2.5,1.4);a.connect(c).connect(l).connect(h).connect(m),m.connect(this.dry),m.connect(this.wetIn),this.cicadas.push({g:h,p:m,x:n.x,z:n.z})}{const n=this.loop(this.noise,.5),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=600,a.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const c=o.createOscillator();c.frequency.value=.6;const l=o.createGain();l.gain.value=300,c.connect(l).connect(a.frequency),c.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),n.connect(a).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,t){const s=this.ctx,n=this.nextVoice;this.nextVoice=1-n;const a=this.birds.filter(m=>{const f=Math.hypot(o-m.x,t-m.z);return f>5&&f<17}),c=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!c){this.nextSong=1/0;return}const l=this.panner(c.x,4.4,c.z,8,.65);l.connect(this.outside);const d=.91+Math.random()*.18;let p=s.currentTime+.04;const h=(m,f,r,u,i)=>{const g=s.createOscillator();g.setPeriodicWave(this.whistle);const x=m*(.9+Math.random()*.2);g.frequency.setValueAtTime(f*d,p),g.frequency.exponentialRampToValueAtTime(r*d,p+x*.32),g.frequency.exponentialRampToValueAtTime(u*d,p+x*.86),g.frequency.exponentialRampToValueAtTime(u*d*.92,p+x);const w=s.createGain();w.gain.setValueAtTime(0,p);const v=i*(2+Math.random()*.5);w.gain.linearRampToValueAtTime(v,p+.012),w.gain.exponentialRampToValueAtTime(v*.65,p+x*.62),w.gain.linearRampToValueAtTime(0,p+x),g.connect(w).connect(l),g.start(p),g.stop(p+x),p+=x+.008+Math.random()*.014};if(!n)h(.19,1740,2310,2100,.021),h(.1,2040,1790,1590,.016),p+=.08+Math.random()*.12,h(.13,1470,1690,2590,.019),Math.random()<.7&&h(.15,2610,2490,1780,.014);else{h(.095,2980,3550,2460,.012),p+=.1;const m=3+Math.floor(Math.random()*4);for(let f=0;f<m;f++){const r=3420-f*95;h(.062,r,r*1.15,r*.75,.012-f*.001)}}this.nextSong=p+2.2+Math.random()*4.8}step(o,t,s){if(!this.ctx||!this.enabled)return;const n=this.ctx,a=n.currentTime,c=n.createBufferSource();c.buffer=this.noise;const l=n.createBiquadFilter(),d=n.createBiquadFilter(),p=n.createGain(),h=(s?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let m=.06;switch(o){case"glaze":l.type="bandpass",l.frequency.value=3200,l.Q.value=1.5,m=.09;break;case"pebble":l.type="bandpass",l.frequency.value=2200,l.Q.value=.6,m=.12;break;case"rubber":l.type="lowpass",l.frequency.value=320,l.Q.value=.7,m=.08;break;case"deck":l.type="bandpass",l.frequency.value=1500,l.Q.value=1,m=.05;break;default:l.type="bandpass",l.frequency.value=2400,l.Q.value=1.1,m=.06}if(d.type="peaking",d.frequency.value=350,d.gain.value=8,p.gain.setValueAtTime(0,a),p.gain.linearRampToValueAtTime(.32*h,a+.004),p.gain.exponentialRampToValueAtTime(.001,a+m),c.playbackRate.value=.94+Math.random()*.12,c.connect(l).connect(d).connect(p),p.connect(this.dry),p.connect(this.wetIn),c.start(a,Math.random()*2,m+.02),o==="pebble")for(let f=1;f<3;f++){const r=n.createBufferSource();r.buffer=this.noise;const u=n.createGain();u.gain.setValueAtTime(0,a+f*.025),u.gain.linearRampToValueAtTime(.12*h,a+f*.025+.003),u.gain.exponentialRampToValueAtTime(.001,a+f*.025+.04),r.connect(l),r.connect(u).connect(this.dry),r.start(a+f*.025,Math.random()*2,.05)}}update(o,t,s,n,a,c){if(!this.ctx)return;const l=this.ctx,d=l.listener,p=l.currentTime;d.positionX&&(d.positionX.setTargetAtTime(o,p,.05),d.positionY.setTargetAtTime(t,p,.05),d.positionZ.setTargetAtTime(s,p,.05),d.forwardX.setTargetAtTime(Math.sin(n),p,.05),d.forwardY.value=0,d.forwardZ.setTargetAtTime(-Math.cos(n),p,.05),d.upX.value=0,d.upY.value=1,d.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,p,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),p,.3),this.cicadas.forEach((f,r)=>{const u=Math.max(0,Math.sin(c*(.09+r*.013)+r*2.1));f.g.gain.setTargetAtTime(.019*u*u*(1-.6*a),p,.5)});let h=1/0,m;for(const f of this.pools){const r=Math.hypot(o-f.x,s-f.z);r<h&&(h=r,m=f)}m&&(this.poolPanner.positionX.value=m.x,this.poolPanner.positionZ.value=m.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-h/14),p,.4),this.outside.gain.setTargetAtTime(1-a*.59,p,.32),this.enabled&&p>=this.nextSong&&this.song(o,s)}}const ni=Qt([-100.46,74.56],[45.08,-26.42]),C3=(e,o)=>n0(ni,e,o),tf=(e,o)=>Et(ni,e,o),L3={x0:-125,x1:-46,z0:38,z1:154};function vn(e,o,t,s,n,a,c){const[l,d]=C3(s,n);return{id:e,label:o,photo:"IMG_"+t,x:l,z:d,yaw:a,pitch:c,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const R1=[vn("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),vn("E2A","Eva · pool gate",2504,.045,0,239.6,-12),vn("E2B","Eva · bench",2727,38.4,0,235,-20),vn("E2C","Teodoro · inland",2493,0,40,329.6,-15),vn("E2D","Eva · paving",2732,18.8,0,218,-45),vn("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[G1,hr]=di.find(e=>e.id==="jorge").points,B3=Qt([G1[0],G1[1]],[hr[0]-G1[0],hr[1]-G1[1]]),j3=(e,o)=>n0(B3,e,o),F3={x0:-140,x1:-15,z0:100,z1:198};function gn(e,o,t,s,n,a,c,l){const[d,p]=j3(s,n);return{id:e,label:o,photo:"IMG_"+t,x:d,z:p,yaw:a,pitch:c,fov:62,note:l}}const W1=[gn("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),gn("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),gn("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),gn("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),gn("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),gn("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],N3=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),V3=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],U3={x0:-130,x1:49,z0:90,z1:245},_1=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...V3,...N3],ac=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:r0(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function H3(e){if(!e)return null;const o=e.toUpperCase();return o==="X3"?ac[0]:ac.find(t=>t.id===o)??null}const me=e=>document.getElementById(e);function Hn(e,o){me("loader-bar").style.width=Math.round(e*100)+"%",me("loader-text").textContent=o}function cc(e){const o=me("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",me("loader").hidden=!0}const O3=()=>new Promise(e=>requestAnimationFrame(()=>e()));function $3(e,o){if(vo(co[1],e,o)||vo(co[2],e,o))return"Calle Elena · covered walkway";if(vo(co[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Zt.x0&&e<Zt.x1&&o>Zt.z0&&o<Zt.z1)return"North pool";if(e>2&&o>68)return"Picasso beach lane · provisional";if(We(e,o,Dn)||We(e,o,qn))return"Main car park · provisional";if(e>-92&&l1(e,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(e>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let t="",s=9;for(const n of Wo){const a=Cs(n,e,o).d;a<s&&(s=a,t=n.name)}return t}async function Y3(){var st;const e=A2(),o=_1.find(Y=>{var d0;return Y.id===((d0=e.cam)==null?void 0:d0.toUpperCase())}),t=R1.find(Y=>{var d0;return Y.id===((d0=e.cam)==null?void 0:d0.toUpperCase())}),s=W1.find(Y=>{var d0;return Y.id===((d0=e.cam)==null?void 0:d0.toUpperCase())}),n=t?R1[0]:s?W1[0]:o?_1[0]:$a[0];!t&&!o&&!s&&Kl();{const Y=new URLSearchParams(location.search);Y.get("el")&&(Pn.el=Number(Y.get("el"))),Y.get("az")&&(Pn.az=Number(Y.get("az")))}Fn&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const a=me("view"),c=new $c(e.time?{time:e.time}:{});e.quality?c.value.quality=e.quality:Fn&&!localStorage.getItem("villacana-pilot-settings-v2")&&(c.value.quality=$c.defaultQuality(!0)),(e.cam||!e.hud)&&(c.value.flashlight=!1);let l;try{l=new Y2(a,()=>c.value)}catch(Y){cc("WebGL 2 is required. "+Y.message);return}if(!l.caps.webgl2||!l.caps.halfFloat){cc("This browser lacks WebGL 2 with half-float render targets.");return}l.debug=e.debug;const d=l.renderer,p=new lc,h=new Li(62,16/9,.05,400);p.add(h),Hn(.05,"Lighting the sky");const m=new el(d);p.add(m.dome);const f=new Bi(16777215,1);f.castShadow=!0,p.add(f,f.target),l.sun=f;const r=new ji(16773596,0,22,.42,.55,1.6);r.position.set(.12,-.18,0),r.target.position.set(0,-.3,-4),h.add(r,r.target);let u=n.shafts??1,i=n.warm??0,g=0;l.viewEV=n.ev??0;let x=_c(c.value.time);const w=()=>t?L3:s?F3:o?U3:g===1?Zi:g===2?Ki:void 0,v=()=>g>0&&c.value.time==="golden"?.85:i,S=()=>{Ft.uSkyWarm.value=v(),x=_c(c.value.time),f.color.copy(x.colour),f.intensity=Ft.uSunIntensity.value,l.sunColor.copy(x.colour).multiplyScalar(Ft.uSunIntensity.value/7),l.shaftGain=(c.value.time==="golden"?3.45:1)*u,l.flare=c.value.time==="midday"?.5:1,Hc(f,x.dir,Es[c.value.quality].shadowSize,w()),d.shadowMap.needsUpdate=!0,m.refreshEnvironment(p);const Y=Math.max(.1,Math.sin(x.sun.elevation*Math.PI/180)),d0=Ft.uSunIntensity.value*Math.pow(Y,.6)*.42*(1+.9*Ft.uSkyWarm.value);Ft.uGroundBounce.value.setRGB(x.colour.r*.4*d0,x.colour.g*.26*d0,x.colour.b*.17*d0)},y=Es[c.value.quality];l.setQuality(y);const z=()=>Math.min(window.devicePixelRatio||1,2),b=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],M=()=>{const[Y,d0]=b();l.fit(Y,d0,e.w?1:z()),h.aspect=Y/d0,h.fov=Y<d0?78:62,h.updateProjectionMatrix()};M(),S(),Hn(.15,t?"Building Eva and Teodoro":s?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await O3();const P=t||s||o?null:Jl().catch(Y=>(console.warn("Miguel banana unavailable",Y),null)),I=t?await(await ma(async()=>{const{buildEva:Y}=await import("./index-t5zGqcKd.js");return{buildEva:Y}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]),import.meta.url)).buildEva(p):s?await(await ma(async()=>{const{buildJorge:Y}=await import("./index-jtYBC4xN.js");return{buildJorge:Y}},__vite__mapDeps([10,1,3,7,4,5,6,8,9]),import.meta.url)).buildJorge(p):o?await(await ma(async()=>{const{buildCoast:Y}=await import("./index-B0FrknoS.js");return{buildCoast:Y}},__vite__mapDeps([11,1,7,4,3,12,13,14,5,6,8,9]),import.meta.url)).buildCoast(p):await q3(p,(Y,d0)=>Hn(.15+.7*Y,d0),y),E=await P;E&&((st=I.group.getObjectByName("W1"))==null||st.add(E)),l.setAirBoxes(I.airs),d.shadowMap.needsUpdate=!0;const q=new W3({walkable:I.walkable,groundY:I.groundY});function A(Y=!1){var Q0;const L0=!t&&!s&&!o&&(g>0?q.x>-103||q.z<-15:q.x>-95||q.z<-25)?g===2?q.z>22&&q.x>-48?2:1:q.z>28&&q.x>-42?2:1:0;if(L0!==g){const pt=g>0;g=L0,pt!==L0>0&&Ft.uSkyWarm.value!==v()?S():(Hc(f,x.dir,Es[c.value.quality].shadowSize,w()),d.shadowMap.needsUpdate=!0)}(Q0=I.sections)!=null&&Q0.update(q.x,q.z,Y)&&(d.shadowMap.needsUpdate=!0)}const T=new _3(I.emitters);T.setEnabled(c.value.sound);const D=t??s??o??P2(e.cam)??H3(e.cam),G=(Y,d0=!0)=>{q.teleport(Y.x,Y.z,Y.yaw,Y.pitch,Y.y),A(!0);const L0=Y.time??"golden";d0&&(l.viewEV=Y.ev??0);const Q0=Y.sunEl??NaN,pt=Y.sunAz??NaN;d0&&(i=Y.warm??0);const yt=d0?v():Ft.uSkyWarm.value,$0=!(Object.is(Rs.el,Q0)&&Object.is(Rs.az,pt))||yt!==Ft.uSkyWarm.value;if(Ft.uSkyWarm.value=yt,d0&&(u=Y.shafts??1,l.shaftGain=(c.value.time==="golden"?3.45:1)*u,Rs.el=Q0,Rs.az=pt),d0&&(!e.time&&c.value.time!==L0||$0)){e.time||(c.value.time=L0),S();const ut=document.getElementById("s-time");ut&&(ut.value=L0)}if(l.glareWorld=null,l.glareAmt=0,d0&&Y.glare){q.apply(h,0,0),h.updateMatrixWorld();const ht=new l0(Y.glare[0]*2-1,Y.glare[1]*2-1,.5).unproject(h).sub(h.position).normalize();l.glareWorld=h.position.clone().addScaledVector(ht,11),l.glareAmt=Y.glare[2]}const at=me("compare");at.src="photos-ref/"+Y.photo+".jpg"};G(D??n,!!D),q.apply(h,0,0),Hn(.92,"Compiling shaders"),await d.compileAsync(p,h),Hn(1,"Ready"),me("loader").hidden=!0;let C=e.autostart||!e.hud?"play":"title",W=!!D&&(!e.hud||e.autostart)&&!e.hud;const L=new Set,_={move:new _e,run:!1,crouch:!1,lookDX:0,lookDY:0};let N=!1,H=!1;const F={id:-1,x:0,y:0,cx:0,cy:0},U={id:-1,x:0,y:0};let O=!1,o0=0,v0=0;const M0=.0022,w0=me("hud"),E0=me("panel"),O0=me("title"),G0=Y=>{const d0=me("toast");d0.textContent=Y,d0.classList.add("show"),clearTimeout(G0.h),G0.h=window.setTimeout(()=>d0.classList.remove("show"),1800)},Y0=Y=>{C=Y,O0.hidden=Y!=="title",w0.hidden=Y==="title"||!e.hud,E0.hidden=Y!=="pause",Y!=="play"&&document.pointerLockElement&&document.exitPointerLock()};Y0(C);const b0=()=>{C==="play"&&c.value.sound&&T.start()};window.addEventListener("click",b0),window.addEventListener("pointerdown",b0),window.addEventListener("touchend",b0,{passive:!0});const J0=()=>{if(!(Fn||!e.hud))try{const Y=a.requestPointerLock();Y&&typeof Y.catch=="function"&&Y.catch(()=>{})}catch{}};me("explore").addEventListener("click",()=>{W=!1,Y0("play"),J0()});const nt=()=>Y0("pause");me("title-gear").addEventListener("click",nt),me("btn-pause").addEventListener("click",nt),me("panel-close").addEventListener("click",()=>Y0(O0.hidden||C!=="title"?"play":"title")),me("btn-resume").addEventListener("click",()=>{Y0("play"),J0()}),me("btn-restart").addEventListener("click",()=>{G(n),Y0("play"),J0(),G0(t?"Back at the Eva lawn":s?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&C==="play"&&!Fn&&Y0("pause")}),a.addEventListener("click",()=>{C==="play"&&!document.pointerLockElement&&J0()}),window.addEventListener("keydown",Y=>{var d0,L0;Y.repeat||b0(),L.add(Y.code),Y.code==="Escape"&&(C==="pause"?(Y0("play"),J0()):C==="play"&&Y0("pause")),C==="play"&&(Y.code==="KeyF"&&!Y.shiftKey&&(c.set("flashlight",!c.value.flashlight),G0(c.value.flashlight?"Torch on":"Torch off")),Y.code==="KeyF"&&Y.shiftKey&&((L0=(d0=document.documentElement).requestFullscreen)==null||L0.call(d0)),Y.code==="KeyG"&&(c.set("bounce",!c.value.bounce),G0(c.value.bounce?"Bounced light on":"Bounced light off")),Y.code==="KeyC"&&(N=!N),Y.code==="KeyP"&&u0())}),window.addEventListener("keyup",Y=>L.delete(Y.code)),window.addEventListener("blur",()=>L.clear()),document.addEventListener("mousemove",Y=>{C==="play"&&(document.pointerLockElement===a?(_.lookDX+=Y.movementX*M0,_.lookDY+=Y.movementY*M0):O&&(_.lookDX+=(Y.clientX-o0)*M0*1.4,_.lookDY+=(Y.clientY-v0)*M0*1.4,o0=Y.clientX,v0=Y.clientY))}),a.addEventListener("mousedown",Y=>{O=!0,o0=Y.clientX,v0=Y.clientY}),window.addEventListener("mouseup",()=>O=!1);const R0=me("stick"),y0=R0.querySelector("i");R0.addEventListener("touchstart",Y=>{const d0=Y.changedTouches[0],L0=R0.getBoundingClientRect();F.id=d0.identifier,F.cx=L0.left+L0.width/2,F.cy=L0.top+L0.height/2,F.x=(d0.clientX-F.cx)/(L0.width/2),F.y=(d0.clientY-F.cy)/(L0.height/2),Y.preventDefault()},{passive:!1});const rt=Y=>{for(const d0 of Array.from(Y.changedTouches))if(d0.identifier===F.id){const L0=R0.getBoundingClientRect();let Q0=(d0.clientX-F.cx)/(L0.width/2),pt=(d0.clientY-F.cy)/(L0.height/2);const yt=Math.hypot(Q0,pt);yt>1&&(Q0/=yt,pt/=yt),F.x=Q0,F.y=pt,y0.style.transform="translate("+Q0*34+"px,"+pt*34+"px)"}else d0.identifier===U.id&&(_.lookDX+=(d0.clientX-U.x)*.0048,_.lookDY+=(d0.clientY-U.y)*.0048,U.x=d0.clientX,U.y=d0.clientY);Y.preventDefault()},tt=Y=>{for(const d0 of Array.from(Y.changedTouches))d0.identifier===F.id&&(F.id=-1,F.x=F.y=0,y0.style.transform=""),d0.identifier===U.id&&(U.id=-1)};a.addEventListener("touchstart",Y=>{if(C!=="play")return;const d0=Y.changedTouches[0];U.id<0&&(U.id=d0.identifier,U.x=d0.clientX,U.y=d0.clientY),Y.preventDefault()},{passive:!1}),window.addEventListener("touchmove",rt,{passive:!1}),window.addEventListener("touchend",tt),window.addEventListener("touchcancel",tt),me("btn-crouch").addEventListener("click",()=>N=!N),me("btn-run").addEventListener("click",()=>{H=!H,me("btn-run").classList.toggle("on",H)}),me("btn-torch").addEventListener("click",()=>c.set("flashlight",!c.value.flashlight));const q0=[["exposure",Y=>(Y>=0?"+":"")+Y.toFixed(1)+" EV"],["bodycam",Y=>Math.round(Y*100)+"%"],["motion",Y=>Math.round(Y*100)+"%"],["sharpness",Y=>Math.round(Y*100)+"%"]];for(const[Y,d0]of q0){const L0=me("s-"+Y),Q0=me("o-"+Y);L0.value=String(c.value[Y]),Q0.textContent=d0(Number(L0.value)),L0.addEventListener("input",()=>{c.set(Y,Number(L0.value)),Q0.textContent=d0(Number(L0.value))})}const j0=me("s-quality"),K0=()=>j0.querySelectorAll("button").forEach(Y=>Y.classList.toggle("on",Y.dataset.q===c.value.quality));K0(),j0.querySelectorAll("button").forEach(Y=>Y.addEventListener("click",()=>{const d0=Y.dataset.q;c.set("quality",d0),l.setQuality(Es[d0]),M(),S(),K0(),G0(Es[d0].label)}));const V=me("s-time");V.value=c.value.time,V.addEventListener("change",()=>{c.set("time",V.value),S()});const K=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[Y,d0]of K){const L0=me(Y);L0.checked=!!c.value[d0],L0.addEventListener("change",()=>c.set(d0,L0.checked))}c.on((Y,d0)=>{for(const[L0,Q0]of K)Q0===d0&&(me(L0).checked=!!Y[Q0]);d0==="sound"&&(T.setEnabled(Y.sound),Y.sound&&T.start())});const X=me("photo-views");for(const Y of[...$a,...ac,..._1,...W1,...R1]){const d0=document.createElement("button");d0.innerHTML="<b>"+Y.id+"</b>"+Y.label,d0.title=Y.note+" ("+Y.photo+")",d0.addEventListener("click",()=>{if(R1.includes(Y)!==!!t||_1.includes(Y)!==!!o||W1.includes(Y)!==!!s){const L0=new URL(location.href);L0.searchParams.set("cam",Y.id),location.assign(L0);return}G(Y),Y0("play"),J0()}),X.appendChild(d0)}const t0=me("t-compare");t0.addEventListener("change",()=>me("compare").hidden=!t0.checked);const u0=()=>{l.render(p,h,{time:performance.now()/1e3,dt:1/60});const Y=a.toDataURL("image/jpeg",.92),d0=document.createElement("a"),L0=new Date,Q0=pt=>String(pt).padStart(2,"0");d0.download="villacana-"+L0.getFullYear()+"-"+Q0(L0.getMonth()+1)+"-"+Q0(L0.getDate())+"T"+Q0(L0.getHours())+"-"+Q0(L0.getMinutes())+"-"+Q0(L0.getSeconds())+".jpg",d0.href=Y,d0.click(),G0("Still saved")};me("btn-save").addEventListener("click",u0),window.addEventListener("resize",M);let Z=performance.now(),f0=0,p0=0,x0=0,S0=0,z0="",F0=0;const W0={camera:h,pipeline:l,scene:p,store:c,world:I,player:q,frames:0,fps:0,openPanel:nt,goHero:G};window.__pilot=W0;const X0=Y=>{const d0=Math.min(.1,(Y-Z)/1e3);Z=Y;const L0=Y/1e3;Ft.uTime.value=L0;const Q0=c.value;if(Ft.uBounce.value+=((Q0.bounce?1:0)-Ft.uBounce.value)*Math.min(1,d0*6),r.intensity=Q0.flashlight?14:0,C==="play"&&!W){const pt=yt=>L.has(yt)?1:0;_.move.set(pt("KeyD")-pt("KeyA")+F.x,pt("KeyW")+pt("ArrowUp")-pt("KeyS")-pt("ArrowDown")-F.y),_.lookDX+=(pt("ArrowRight")-pt("ArrowLeft"))*d0*1.8,_.run=L.has("ShiftLeft")||L.has("ShiftRight")||H||Math.hypot(F.x,F.y)>.95,_.crouch=N,q.update(d0,_,Q0.motion)}else C==="title"&&(_.lookDX=Math.sin(L0*.15)*6e-4,_.lookDY=0,_.move.set(0,0),q.update(d0,_,Q0.motion));if(_.lookDX=0,_.lookDY=0,q.apply(h,W?0:Q0.motion,L0),A(),m.follow(h),T.update(h.position.x,h.position.y,h.position.z,q.yaw,I.coverAt(q.x,q.z),L0),C==="play"&&e.hud){const pt=t?"Eva · Teodoro · provisional":s?"Jorge · provisional":o?"Paseo · provisional":$3(q.x,q.z);pt!==z0&&(z0=pt,F0=L0,me("place").textContent=pt),me("place").style.opacity=L0-F0<3.5?"1":"0"}I.motes.group.visible=Q0.shafts,I.motes.bind(f,l.height/(2*Math.tan(h.fov*Math.PI/360))),l.render(p,h,{time:L0,dt:d0}),f0++,S0++,x0+=d0,x0>1&&(p0=S0/x0,S0=0,x0=0),W0.frames=f0,W0.fps=Math.round(p0),requestAnimationFrame(X0)};q.onStep=Y=>T.step(I.surfaceAt(q.x,q.z),Y,_.crouch),requestAnimationFrame(X0)}Y3().catch(e=>cc(String(e&&e.message?e.message:e)));export{Ut as M,ni as a,D3 as b,B3 as c,j3 as d,qr as e,z3 as f,M3 as g,We as h,Fo as i,tf as l,vt as m,la as p,_0 as r,Et as t,de as x};
