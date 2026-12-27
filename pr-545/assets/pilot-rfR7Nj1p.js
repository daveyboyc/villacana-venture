const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-DpKrm2CV.js","./asset-C8Fw6T6N.js","./RoundedBoxGeometry-CEVXS7b3.js","./middle_pool-B4aRX86G.js","./silvia-paving-73H_Nyys.js","./materials-BBAzixG_.js","./facade-kit-CYWSLryp.js","./junction_lawns-BLEYaCGo.js","./main-pool-lawn-u8JDEbCo.js","./modulepreload-polyfill-B5Qt9EMX.js","./index-DYOPv-fH.js","./index-BDltTu9o.js","./smooth-path-Crw0MbQk.js","./paseo-details-CMoemEjS.js","./catalog-B0prekrB.js"])))=>i.map(i=>d[i]);
var _l=Object.defineProperty;var Gl=(t,o,e)=>o in t?_l(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var j0=(t,o,e)=>Gl(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as d2,a as $e,c as ls,w as x1,d as p2,s as Dl,e as Sn,g as Na,l as Wl,f as Bn,h as Ho,t as Gc,m as Da,i as Ys,j as Mr,n as To,k as wo,o as i1,q as no,G as Ll,r as ks,u as So,v as Hr,x as Hc,y as b1,z as zr,A as mn,B as u2,C as Sr,D as A1,E as hn,F as gi,H as jl,_ as Yc}from"./middle_pool-B4aRX86G.js";import{V as cs,C as P0,b as lt,D as Rl,R as Yr,H as Dc,B as No,F as Ze,O as Cl,S as Xr,M as _e,c as Kr,W as m2,L as E1,d as lo,e as vo,U as kr,A as Fl,f as Nl,g as Bl,N as Vl,h as $l,P as Ul,i as Ol,j as Hl,I as qs,k as Yl,l as Xl,m as Kl,n as Zl,o as L1,p as v2,q as g2,r as Jl,s as w2,t as ts,G as hs,u as j1,v as ie,w as wi,a as Ql,x as Pn,y as Zr,Q as sn,z as Wc,E as Os,J as t3,K as e3,T as Fo,X as Qs,Y as o3,Z as Jr,_ as Pr,$ as Wa,a0 as Xo,a1 as zs,a2 as x2,a3 as s3,a4 as n3,a5 as a3,a6 as xi,a7 as Vn,a8 as yn,a9 as c3,aa as Qr,ab as b2,ac as r3,ad as i3,ae as l3,af as h3,ag as f3,ah as d3}from"./asset-C8Fw6T6N.js";import{c as Do,d as vn,a as ms,b as Lc,e as ha,p as p3,f as Xc,g as xn,l as bi,h as u3,i as fc}from"./junction_lawns-BLEYaCGo.js";function rs(t){let o=0;for(let e=0;e<t.length;e++){const n=t[e],c=t[(e+1)%t.length];o+=n[0]*c[1]-c[0]*n[1]}return o/2}function fo(t,o,e){let n=!1;for(let c=0,s=e.length-1;c<e.length;s=c++){const a=e[c][0],h=e[c][1],u=e[s][0],g=e[s][1];h>o!=g>o&&t<(u-a)*(o-h)/(g-h)+a&&(n=!n)}return n}function ti(t,o,e,n,c,s){const a=c-e,h=s-n,u=a*a+h*h;let g=u>0?((t-e)*a+(o-n)*h)/u:0;return g=Math.max(0,Math.min(1,g)),Math.hypot(t-(e+g*a),o-(n+g*h))}function ys(t,o,e){let n=1/0;for(let c=0;c+1<e.length;c++)n=Math.min(n,ti(t,o,e[c][0],e[c][1],e[c+1][0],e[c+1][1]));return n}function ei(t){let o=1/0,e=1/0,n=-1/0,c=-1/0;for(const s of t)o=Math.min(o,s[0]),e=Math.min(e,s[1]),n=Math.max(n,s[0]),c=Math.max(c,s[1]);return[o,e,n,c]}function ua(t){let o=0,e=0;for(const n of t)o+=n[0],e+=n[1];return[o/t.length,e/t.length]}function We(t,o){const e=Math.hypot(o[0],o[1]),n=o[0]/e,c=o[1]/e;return{ox:t[0],oz:t[1],ax:n,az:c,cx:-c,cz:n}}function O0(t,o,e){const n=o-t.ox,c=e-t.oz;return[n*t.ax+c*t.az,n*t.cx+c*t.cz]}function ft(t,o,e){return[t.ox+t.ax*o+t.cx*e,t.oz+t.az*o+t.cz*e]}const Io=(t,o,e)=>Math.max(o,Math.min(e,t)),gt=(t,o,e)=>t+(o-t)*e,fn=(t,o,e)=>{const n=Io((e-t)/(o-t),0,1);return n*n*(3-2*n)},xs={axis:d2.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},Ke={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:$e.end,stoneFrom:$e.across[0]}},yi={along:8*Ke.ramp.pitch-Ke.gate,across:2*Ke.ramp.pitch-(Ke.ramp.crossPhase+1.5*Ke.ramp.pitch)},p0=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:Mi,apron:Kc,lane:Zc}=xs,y2=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Mi.along.map(p0)}));
  vec2 d = p - vec2(${Mi.origin.map(p0)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${p0(xs.crossing)};
  pitch = apron ? ${p0(Kc.pitch)} : ${p0(Zc.pitch)};
  edge = (apron ? ${p0(Kc.edge)} : ${p0(Zc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${p0(xs.slot)} : ${p0(xs.crossing)}),
              w.y + (apron ? ${p0(Kc.crossPhase)} : ${p0(Zc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${p0(xs.slot)}) < ${p0(xs.slotHalfBand)}
      || abs(w.x-${p0(xs.crossing)}) < ${p0(xs.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:zi,ramp:m3,porch:Si}=Ke,v3=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${p0(zi.phase)},0.);
  vec2 landing = (p + vec2(${p0(yi.along)},${p0(yi.across)}))
                  * (${p0(zi.pitch)}/${p0(m3.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${p0(Si.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${p0(Si.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,M2=`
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

// IMG_3170, 3169. The approach and the raised apron touch in mid-stone.
// Use the same world coordinates on both. The private landing in 2207
// has warmer stone and conspicuous pale bedding under the dining set.
// Individual cuts, joint widths and mineral colours are estimates.
vec3 gateStone(vec2 p, float fw, float patio, out float rough, out float h) {
  float mid = 1.-smoothstep(.014,.044,fw);
  float fine = 1.-smoothstep(.004,.014,fw);
  vec2 grit = (vec2(vnoise2(p*59.),vnoise2(p*67.+1.8))-.5)*mid;
  float sand = (vnoise2(p*146.)-.5)*fine;
  vec2 warp = vec2(vnoise2(p*2.25),vnoise2(p*2.05+7.4))-.5;
  vec2 chip = vec2(vnoise2(p*14.),vnoise2(p*18.+1.8))-.5;
  vec2 q = (p + .183*warp + .024*chip + .008*grit)*vec2(2.04,2.74);

  // Weighted centres give broad slabs and occasional narrow infill.
  // Retain the centre of the nearest piece for a second oblique cut.
  float first=10., second=10.;
  vec2 id=vec2(0.), local=vec2(0.);
  for (int j=-1;j<=1;j++) for (int i=-1;i<=1;i++) {
    vec2 cell=floor(q)+vec2(float(i),float(j));
    vec2 r=q-cell-.12-.76*hash22(cell);
    float d=dot(r,r)-.24*hash21(cell+2.7);
    if (d<first) {
      second=first; first=d; local=r; id=cell;
    } else second=min(second,d);
  }
  vec2 split=hash22(id+25.);
  float angle=split.y*3.14159;
  vec2 axis=vec2(cos(angle),sin(angle));
  float cut=dot(local,axis)+.31*(split.x-.25);
  float edge=.205*(second-first);
  if (split.x<.53) {
    edge=min(edge,.41*abs(cut));
    if (cut>0.) id+=31.7;
  }

  // Grey, gritty repair mortar. A narrow dark separation survives on
  // some edges, with a much paler chalky shoulder on the exposed face.
  vec2 colour=hash22(id+5.3);
  float weather=vnoise2(p*6.7);
  float width=max(.004,.004+.021*weather+.012*chip.x+.009*grit.y);
  float dist=edge-width;
  float aa=.0015+.53*fw;
  float mortar=(1.-smoothstep(-aa,aa,dist))*min(1.,2.*width/aa);
  float gap=(1.-smoothstep(.0005,.003+aa,abs(dist)))*min(1.,.007/aa)
           *smoothstep(.26,.61,colour.x+.42*chip.y+.30*grit.x);
  float rim=1.-smoothstep(.002,.014+aa,abs(dist));
  vec3 binder=mix(vec3(.435,.387,.355),vec3(.72,.64,.53),patio)
             *(.88+.21*weather+.47*grit.x+.67*sand);

  // Discontinuous sediment bands change direction from slab to slab.
  vec2 bed=vec2(dot(p,axis),dot(p,vec2(-axis.y,axis.x)));
  float cloud=fbm2(bed*vec2(3.2,10.)+.29*chip+id)-.47;
  float band=abs(cloud+.065*grit.y+.036*sand-.09);
  float vein=(1.-smoothstep(.006,.026+fw*3.,band))*mid;
  float pore=smoothstep(.28,.46,-grit.x-.48*sand);
  vec3 slab=mix(vec3(.445,.427,.426),vec3(.716,.525,.359),colour.y);
  slab*=mix(.76,1.27,colour.x);
  slab*=1.+.65*cloud+.20*grit.x+.40*sand-.31*pore-.28*vein+.12*rim;
  rough=mix(.74+.13*colour.y+.09*pore,.95,mortar);
  h=(.0027*cloud+.0008*grit.x+.00045*sand-.0009*pore-.0008*vein
    -.0031*mortar-.0015*gap-.0007*rim)*(1.-smoothstep(.023,.062,fw));
  return mix(slab,binder,mortar)*(1.-.53*gap);
}
`,na=We(xs.axis.origin,xs.axis.along),Is=(t,o)=>O0(na,t,o),Xe=(t,o)=>ft(na,t,o),z2=30,g3=We(Do.foot,[Do.toward[0]-Do.foot[0],Do.toward[1]-Do.foot[1]]),oi=t=>ft(g3,z2,-t),jc=Is(...oi(0))[0],Ba=[[2,.85],[6.4,.95],[xs.slot,.57],[xs.crossing,.57],[jc,.6]];function La(t){for(let o=1;o<Ba.length;o++){const[e,n]=Ba[o-1],[c,s]=Ba[o];if(t<=c)return n+(s-n)*Math.max(0,(t-e)/(c-e))}return .6}function w3(t,o){const[e,n]=Is(t,o);return e>=2&&e<jc&&Math.abs(n)<1.15?La(e):void 0}function x3(t,o){const[e,n]=Is(t,o);return e>=2.2&&e<jc+.35&&Math.abs(n)<(e<=11.45?.78:.69)}function Ar(t,o){const[e,n]=Is(t,o);return e<25.6&&Math.abs(n)<2.3}function b3(t,o){const[e,n]=Is(t,o);return e>14&&e<25.7&&n>0&&n<2.25}function y3(t,o){const[e,n]=Is(t,o);return n>0&&n<1.25&&(Math.abs(e-17.48)<.93&&n>.67||Math.abs(e-22.83)<.86&&n>.54)}function Co(t){const o=t.map(e=>e.length);return()=>t.forEach((e,n)=>{e.length=o[n]})}const Ln={x:-170.47,z:63.99,turn:-45,soil:.6},S2=-.54,Ps=t=>t+S2,Ko={x0:-125,x1:36,z0:-86,z1:103},M3={x0:-124,x1:-14,z0:-84,z1:52},z3={x0:-56,x1:36,z0:4,z1:104},[uc,y1]=ls.wall.points,k2=Math.hypot(y1[0]-uc[0],y1[1]-uc[1]),Ms=We(y1,[y1[0]-uc[0],y1[1]-uc[1]]);function bo(t,o){return ft(Ms,t,-o)}function I1(t,o){const[e,n]=O0(Ms,t,o);return[e,-n]}const Jc=x1.frame.origin,ki=x1.frame.toward,$n=We(Jc,[ki[0]-Jc[0],ki[1]-Jc[1]]);function Mn(t,o){return ft($n,t,o)}function S3(t,o){return O0($n,t,o)}const Rc=t=>{const o=p2.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},Va=p2.mainParkingRing,mc=Rc("picasso"),T1=Rc("picasso-beach-lane"),Cn=Rc("picasso-access"),vc=Rc("bolivia"),M1=T1[0],gc=T1[T1.length-1],ja=Math.hypot(gc[0]-M1[0],gc[1]-M1[1]),Ra=We(M1,[gc[0]-M1[0],gc[1]-M1[1]]);function tn(t,o){return ft(Ra,t,-o)}function P2(t,o){const[e,n]=O0(Ra,t,o);return[e,-n]}const $a=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],en=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],wc=ls.island.centre,A2=ls.island.radius,Pi=Math.atan2(-$n.cz,-$n.cx),Ai=Math.atan2(-Ms.az,-Ms.ax),[Qc,Ei]=ls.centreRow.points,Er=We(Qc,[Ei[0]-Qc[0],Ei[1]-Qc[1]]),k3=Math.atan2(Er.az,Er.ax),[tr,Ii]=ls.southRow.points,P3=We(tr,[Ii[0]-tr[0],Ii[1]-tr[1]]),E2=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,n]=Mn(t,.35);return{id:`west-n-${o}`,x:e,z:n,angle:Pi,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,n]=Mn(t,.35);return{id:`west-s-${o}`,x:e,z:n,angle:Pi,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((t,o)=>{const e=o%2===0,[n,c]=ft(Er,t,e?-2.4:2.4);return{id:`centre-${o}`,x:n,z:c,angle:k3+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Ai,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Ai,length:3.9,width:1.72,height:1.46,seed:.78}],q1=vn.centreRowPalms.items.map(t=>t.at),A3=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],E3=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],I3=ms.parterre.corners,Ir=Sn.mouth.bollard;function zt(t,o){let e=Dl(t,o)+S2;const[n,c]=Is(t,o);if(n>=122&&n<=130&&Math.abs(c)<=4){const s=Io((128-n)/5,0,1);e=e+(-.27-e)*s*Io((4-Math.abs(c))/1.5,0,1)}return e}function T3(t,o){const[e,n]=Is(t,o);return!!(e>=123&&e<=143&&Math.abs(n)<=5.5||t>=Ko.x0&&t<=Ko.x1&&o>=Ko.z0&&o<=Ko.z1&&(fo(t,o,Va)||fo(t,o,$a)||fo(t,o,en)||ys(t,o,Cn)<=5.5||ys(t,o,mc)<=7.5||ys(t,o,T1)<=6.5||ys(t,o,vc)<=6))}function q3(t,o){if(!T3(t,o))return;let e=zt(t,o);const[n,c]=I1(t,o);if(n>=-.8&&n<=27){const h=n>=2&&n<=10.2?-2.4:0,u=n>=14?2.6:1.65;c>=h&&c<=u&&(e+=.12*Io((27-n)/2.2,0,1))}const[s,a]=P2(t,o);if(s>=0&&s<=ja&&a>=-2.95&&a<=-1.65&&(e+=.12),fo(t,o,en)){const[,h]=O0(P3,t,o);if(h>=1.95&&h<=3.25)e+=.28*Io((h-1.95)/1.3,0,1);else if(h>3.25){const u=Io((h-3.25)/2.4,0,1);e+=.28*(1-u)+.02*u}}return e}function _3(t,o,e=.28){for(const n of E2){const c=t-n.x,s=o-n.z,a=Math.cos(n.angle),h=Math.sin(n.angle),u=c*a+s*h,g=-c*h+s*a;if(Math.abs(u)<n.length*.5+e&&Math.abs(g)<n.width*.5+e)return!0}return!1}function G3(t,o){if(t<Ko.x0||t>Ko.x1||o<Ko.z0||o>Ko.z1)return!1;let e=!1;const[n,c]=Is(t,o);n>=122.3&&n<=141.5&&Math.abs(c)<(n<134?.68:1.55)&&(e=!0),!e&&ys(t,o,Cn)<=.85&&(e=!0),!e&&(fo(t,o,Va)||fo(t,o,$a))&&(e=!0),!e&&fo(t,o,en)&&(e=!0),!e&&(ys(t,o,vc)<=2.3||ys(t,o,mc)<=2.75)&&(e=!0);const[s,a]=P2(t,o);if(!e&&s>=-1.5&&s<=ja+2.5&&a>=-2.7&&a<=1.65&&(e=!0),!e)return!1;const[h,u]=I1(t,o);if(h>=-k2-.25&&h<=.35&&Math.abs(u)<.45)return!1;const[g,m]=S3(t,o);if(!(g>=74.7&&g<=78.3)&&g>=.5&&g<=105.5&&Math.abs(m-3.2)<.42||Math.hypot(t-wc[0],o-wc[1])<A2+.35)return!1;for(const[l,r]of q1)if(Math.hypot(t-l,o-r)<.85)return!1;if(fo(t,o,A3)||fo(t,o,E3)||fo(t,o,I3)||_3(t,o))return!1;for(const[l,r]of[[-10.1,49.2],[-9.1,50.6]]){const d=t-l,f=o-r,i=d*Ms.ax+f*Ms.az,w=-d*Ms.az+f*Ms.ax;if(Math.abs(i)<.78+.28&&Math.abs(w)<.56+.28)return!1}return!(Math.hypot(t-Ir[0],o-Ir[1])<.48)}const z1=93.6,l1=z1-Lc.end,Be=-.27,h1=-Lc.across[0],oa=Lc.risers.map(t=>z1-t),Ca=71.7,Ua=123;function qa(t,o){return o<h1?Be*oa.filter(e=>t>e).length/oa.length:Be*Io((t-l1)/Lc.end,0,1)}function D3(t,o){const[e,n]=Is(t,o);return e>=Ca&&e<=Ua&&Math.abs(n)<=.95?qa(e,n):e>=94.6&&e<=96.6&&n>=-2&&n<-.95?Be:q3(t,o)}function W3(t,o){const[e,n]=Is(t,o);return e>=64&&e<=Ua+.25&&Math.abs(n)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&n>-1.76&&n<0||G3(t,o)}function er(t,o){const[e,n]=Xe(t,o);return{x:e,z:n}}const L3=[[26,-.45,1.5],[29.7,-.45,1.5]],_n=We(Na.center,Na.forward),zn=(t,o)=>ft(_n,t,o),I2=(t,o)=>O0(_n,t,o),{beds:j3,openings:R3,doorway:or,paving:Tr}=Wl,qr=[...Tr.sections,...L3],Oa=qr.slice(1).flatMap(([t,o,e],n)=>{const[c,s,a]=qr[n];return c<t?[{a:c,b:t,l:s,r:o,t:a,s:e}]:[]});function Ti(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,n]=I2(t,o),c=.23;if(e<-7.6||e>qr.at(-1)[0]-c)return!1;if(e<.35)return Math.abs(n)<Na.opening/2-c;const s=Oa.find(h=>e<=h.b),a=(e-s.a)/(s.b-s.a);return n>s.l+(s.r-s.l)*a+c&&n<s.t+(s.s-s.t)*a-c}const T2=R3.map(t=>{const[o,e]=t.facade,n=e[0]-o[0],c=e[1]-o[1],s=We(o,[n,c]);return{...t,frame:s,mid:Math.hypot(n,c)*t.at}}),qo=We([...Ke.origin],[...Ke.along]),zo=Ke.end,f1=[0,10,18,20.78,22.212226,23.61,29.5,zo],Ss=t=>-.88552083*Math.max(0,(t-29.5)/(zo-29.5)),nn=(t,o=0)=>ft(qo,t,o+Ss(t)),sr=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(Ke.gate-Ke.ramp.end)/13.2];function oo(t){const o=Math.max(1,f1.findIndex(e=>e>=t));return sr[o-1]+(sr[o]-sr[o-1])*(t-f1[o-1])/(f1[o]-f1[o-1])}function Cc(t,o){const[e,n]=O0(qo,t,o);return[e,n-Ss(e)]}function C3(t,o){const[e,n]=Cc(t,o);if(Math.abs(e-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(e>=-1e-7&&e<=zo&&Math.abs(n)<=1)return oo(e)}function F3(t,o){const[e,n]=Cc(t,o);if(!(e<-.5||e>zo||Math.abs(n)>1.5))return Math.abs(e-22.212226)<.77&&n<-.74?!0:e>=-1e-7&&Math.abs(n)<(e>zo-.45?.61:.77)}const N3=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,n])=>[[t,e],[o,e],[o,n],[t,n]].map(([c,s])=>ft(qo,c,s)));function B3(t,o){const[e,n]=O0(qo,t,o);return e>11&&e<34.6&&n>-4.2&&n<5.4}const V3=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,n,c])=>{const[s,a]=nn(Number(o));return{id:"W2-"+t,label:String(c),photo:"IMG_"+t,x:s,z:a,yaw:Number(e),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),$3=[{s:11.45,c:-2.34,y:2.29,nx:-qo.ax,nz:-qo.az},{s:26.68,c:1.04,y:2.03,nx:-qo.cx,nz:-qo.cz}].map(({s:t,c:o,y:e,nx:n,nz:c})=>{const[s,a]=ft(qo,t,o);return{x:s,y:e,z:a,nx:n,nz:c,w:.69,text:"CALLE EVA"}}),d1={x0:-186,x1:-117,z0:10,z1:126},U3={x0:-250,x1:-100,z0:-20,z1:140},O3=36.4552,H3=-5.05,[Y3,X3]=zn(-1.45,0),[K3,Z3]=zn(12,.14),_r=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_2974",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path. IMG_2974 looks down the lane. IMG_3170 shows the ironwork from the lawn."},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...V3,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...er(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...er(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...er(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:Y3,z:X3,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:K3,z:Z3,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"},{id:"NP5",label:"Elena front garden",photo:"IMG_3167",x:-174.6,y:1.62,z:25.8,yaw:133,pitch:5,fov:48,ev:.3,note:"From the pool path towards the raised private terrace beside Calle Elena"},{id:"NP6",label:"Elena patio steps",photo:"IMG_3170",x:-162.35,y:1.62,z:22.56,yaw:170,pitch:-8,fov:55,ev:.3,note:"Looking back to the arched gate, curved bed and flight beside the yucca"},{id:"NP7",label:"Gateway flowers",photo:"IMG_3169",x:-165.09,y:1.62,z:18.7,yaw:165,pitch:-4,fov:60,ev:.3,note:"From the fork towards the yucca, low border and arched entrance to Calle Elena"}];function J3(t){if(!t)return null;const o=t.toUpperCase();return _r.find(e=>e.id===o)??null}const Wn={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},H1={grain:.019,halo:.032,fringe:0,distort:.103},qi={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function Q3(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),n=c=>{const s=t.get(c);return s?Number(s):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in Wn?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:n("w"),h:n("h"),debug:t.get("debug")}}const n1=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function Y1(){const t=new Rl(new Uint16Array(4),1,1,1);return t.format=Yr,t.type=Dc,t.needsUpdate=!0,t}const Ee={uTime:{value:0},uSunDir:{value:new lt(0,1,0)},uSunColor:{value:new P0(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new P0(.8,.6,.4)},uSkyZenith:{value:new P0(.1,.2,.4)},uSkyMid:{value:new P0(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new P0(1,.5,.2)},uSkyGround:{value:new P0(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:Y1()},uProbeB:{value:Y1()},uProbeC:{value:Y1()},uProbeD:{value:Y1()},uProbeOrigin:{value:new lt(0,0,0)},uProbeSize:{value:new lt(1,1,1)},uProbeOn:{value:0},uPcss:{value:new cs(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new cs(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new cs(0,0,-100,1))},uGroundBounce:{value:new P0(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new cs(0,0,0,0))},uSkyWarm:{value:0}},si=new No;si.setAttribute("position",new Ze([-1,-1,0,3,-1,0,-1,3,0],3));si.setAttribute("uv",new Ze([0,0,2,0,0,2],2));const t5="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",R1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,e5=new Cl(-1,1,1,-1,0,1),q2=new Xr,ni=new _e(si,void 0);ni.frustumCulled=!1;q2.add(ni);function Ks(t,o,e={}){return new Kr({vertexShader:t5,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Zs(t,o,e){ni.material=o,t.setRenderTarget(e),t.render(q2,e5)}function cn(t,o,e={}){return new m2(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:Dc,format:Yr,minFilter:E1,magFilter:E1,depthBuffer:!1,generateMipmaps:!1,...e})}const o5=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${R1}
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
}`,s5=`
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
}`;class n5{constructor(o,e){j0(this,"rt");j0(this,"tmp");j0(this,"gtao");j0(this,"blur");j0(this,"frame",0);this.rt=cn(o,e,{type:kr}),this.tmp=cn(o,e,{type:kr}),this.gtao=Ks(o5,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new vo},uProj:{value:new vo},uRes:{value:new lo(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Ks(s5,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new lo(1/o,1/e)},uProjInv:{value:new vo}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,n,c){const s=this.gtao.uniforms;s.tDepth.value=n,s.tG.value=c,s.uProjInv.value.copy(e.projectionMatrixInverse),s.uProj.value.copy(e.projectionMatrix),s.uFrame.value=this.frame++%16,Zs(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(e.projectionMatrixInverse),Zs(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const a5=`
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
}`,c5=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class r5{constructor(o,e){j0(this,"down",[]);j0(this,"up",[]);j0(this,"downMat");j0(this,"upMat");j0(this,"levels",5);this.downMat=Ks(a5,{tSrc:{value:null},uTexel:{value:new lo},uClamp:{value:40}}),this.upMat=Ks(c5,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new lo},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const c=Math.pow(2,n+1);this.down.push(cn(o/c,e/c)),this.up.push(cn(o/c,e/c))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,n,c){let s=e,a=n,h=c;for(let p=0;p<this.levels;p++)this.downMat.uniforms.tSrc.value=s,this.downMat.uniforms.uTexel.value.set(1/a,1/h),Zs(o,this.downMat,this.down[p]),s=this.down[p].texture,a=this.down[p].width,h=this.down[p].height;let u=this.down[this.levels-1].texture,g=this.down[this.levels-1].width,m=this.down[this.levels-1].height;for(let p=this.levels-1;p>=0;p--)this.upMat.uniforms.tLow.value=u,this.upMat.uniforms.tHigh.value=this.down[p].texture,this.upMat.uniforms.uTexel.value.set(1/g,1/m),this.upMat.uniforms.uMix.value=p===this.levels-1?0:.85,Zs(o,this.upMat,this.up[p]),u=this.up[p].texture,g=this.up[p].width,m=this.up[p].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const i5=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform mat4 uClipToCourt; uniform bool uLocalDaylight;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${R1}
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
  float dep = 1.0;
  if (uShaft > 0.0 || uHazeCol.a > 0.0 || uLocalDaylight) dep = texture2D(tDepth, vUv).r;
  if (uShaft > 0.0) {
    // joint-bilateral upsample of the low-res beams: taps at a different depth from this pixel are rejected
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
    float z2 = -perspectiveDepthToViewZ(dep, uNear, uFar);
    float hz = (1.0 - exp(-max(z2 - 10.0, 0.0) * uHazeCol.a)) * 0.6;
    c = mix(c, uHazeCol.rgb, hz);
  }
  // sanitise: a single NaN / Inf / half-float-overflow pixel (degenerate normal, specular blow-up) would otherwise be
  // smeared by the bloom pyramid into a stray white glowing disc
  if (!(dot(c, vec3(1.0)) < 3.0e4) || any(isnan(c))) c = vec3(0.0);
  c = max(c, vec3(0.0));
  // IMG_2196 / 2286 / 2540. Anchor the provisional daylight footprint to
  // actual surfaces. Carry it in spare alpha, leaving metered HDR untouched.
  float weight = 1.0;
  if (uLocalDaylight) {
    weight = 0.0;
    if (isSky < 0.5 && dep > 0.0 && dep < 0.99999) {
      vec4 h = uClipToCourt * vec4(vUv * 2.0 - 1.0, dep * 2.0 - 1.0, 1.0);
      if (h.w > 1e-6) {
        // In the ramp frame the opening reaches the sign wall (+6.8 m)
        // and the recessed garden facade (+8.6 m across). Keep the
        // original shoulder on the approach and round the far corners.
        vec3 site = h.xyz / h.w;
        vec2 ramp = vec2(-0.85866534, 0.51253667);
        vec2 lane = vec2(dot(site.xz, ramp), dot(site.xz, vec2(-ramp.y, ramp.x)));
        // Above the west lawn the sun also reaches the set-back upper
        // storey, while the lane behind the plaques stays shaded at grade.
        float west = smoothstep(0.85, 3.25, site.y) * (1.0 - smoothstep(0.5, 4.5, lane.y));
        vec2 nearest = clamp(lane, vec2(0.0, -2.2), vec2(3.9 + 4.9 * west, 5.65));
        weight = 1.0 - smoothstep(3.1, 7.0, length(lane - nearest));
      }
    }
  }
  gl_FragColor = vec4(c, weight);
}`,l5=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${R1}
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
  vec4 hdr = texture2D(tHdr, uv);
  vec3 raw = hdr.rgb;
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
  float fall = mix(1.0, 1.0 / ((1.0 + vr * 0.55) * (1.0 + vr * 0.55)), 0.15 * uBodycam);
  // In the open court apply lens falloff to light, before the film
  // shoulder. Keep dark timber and contact shadows off the daylight lift.
  // Provisional clear midday sky exposure is constant along the walk.
  // Never infer the sky's brightness from the eye or a far-plane position.
  float court = uCourt * mix(clamp(hdr.a, 0.0, 1.0), 0.82, skyW);
  if (court > 0.0) {
    // Use the meter before the exposure slider, sharpening or bloom.
    // A narrow linear ramp exaggerates wear on clay and stone. Blend
    // over several exposure stops to retain variation within each tile.
    float sunlit = smoothstep(-6.35, -2.6, log2(max(luma(raw) * meter, 1e-5)));
    col *= mix(1.0, fall, court) * exp2(1.55 * court * sunlit);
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
  outc *= mix(fall, 1.0, court);
  // grain, animated; dither
  float gn = ign(gl_FragCoord.xy + floor(uTime * 24.0) * 11.3) - 0.5;
  outc += gn * uGrain * (0.35 + 0.65 * (1.0 - lm / (lm + 0.5)));
  outc += (ign(gl_FragCoord.xy * 1.7 + 3.0) - 0.5) / 255.0;
  gl_FragColor = vec4(outc, 1.0);
}`,h5=`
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
}`;class f5{constructor(o,e){j0(this,"merged");j0(this,"ldr");j0(this,"fxaa");j0(this,"merge");j0(this,"comp");this.merged=cn(o,e,{generateMipmaps:!0,minFilter:Nl}),this.ldr=cn(o,e,{type:kr}),this.fxaa=Ks(h5,{tSrc:{value:null},uRes:{value:new lo(o,e)}}),this.merge=Ks(i5,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new vo},uShaftRes:{value:new lo(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new cs(0,0,0,0)},uGRes:{value:new lo(o,e)}}),this.comp=Ks(l5,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new lo(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:H1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:H1.halo},uFringe:{value:H1.fringe},uDistort:{value:H1.distort},uAutoExp:{value:1},uSunUV:{value:new lt},uSunCol:{value:new P0},uFlare:{value:1},uGlare:{value:new lt},uWarm:Ee.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,n,c){this.merge.uniforms.uHazeCol.value.set(o,e,n,c)}mergeInputs(o,e,n,c,s,a,h,u,g,m=!1){const p=this.merge.uniforms;p.tDepth.value=h??null,p.uLocalDaylight.value=!!(m&&h&&(u!=null&&u.isPerspectiveCamera)&&!(u instanceof Fl)&&!o.xr.isPresenting),u&&p.uLocalDaylight.value&&p.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(u.matrixWorld).multiply(u.projectionMatrixInverse),u&&(p.uNear.value=u.near,p.uFar.value=u.far),g&&p.uShaftRes.value.copy(g),p.tColor.value=e,p.tG.value=n,p.tAO.value=c,p.tShaft.value=s,p.tSSR.value=a,p.uAO.value=c?1:0,p.uShaft.value=s?1:0,p.uSSR.value=a?1:0,Zs(o,this.merge,this.merged)}finish(o,e,n,c,s){const a=this.comp.uniforms;a.uSunUV.value.copy(s.sunUV),a.uSunCol.value.copy(s.sunCol),a.uFlare.value=s.flare,s.glare?a.uGlare.value.copy(s.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=n,a.tExp.value=c,a.tG.value=s.gbuf,a.uCourt.value=s.court&&e===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,a.uEV.value=s.ev,a.uBodycam.value=s.bodycam,a.uSharp.value=s.sharp,a.uGrain.value=s.grain,a.uTime.value=s.time,a.uTone.value=s.tone,a.uAutoExp.value=s.auto?1:0,Zs(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Zs(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const d5=`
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
}`;class p5{constructor(){j0(this,"a",cn(1,1));j0(this,"b",cn(1,1));j0(this,"mat");j0(this,"first",1);this.mat=Ks(d5,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new lo(1,1)}})}get texture(){return this.a.texture}render(o,e,n,c,s,a){const h=this.mat.uniforms;h.tColor.value=e,h.tG.value=a,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(s,.1),h.uFirst.value=this.first,h.uSize.value.set(n,c),this.first=0,Zs(o,this.mat,this.b);const u=this.a;this.a=this.b,this.b=u}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const go={segments:24,rectangles:8,mats:4,air:4};function Ha(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function ba(t){return{value:Array.from({length:t},()=>new cs(0,0,0,0))}}function X1(t,o){const e=new Map;for(const n of t){if(!n.id||e.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);e.set(n.id,n)}return e}function u5(t){const o=X1(t,"section"),e=new Map;let n=0,c=0,s=0;for(const w of o.values()){e.set(w.id,X1(w.lanes,w.id+" lane")),X1(w.rectangles,w.id+" rectangle"),X1(w.mats,w.id+" mat");for(const b of w.lanes){if(b.pts.length<2)throw Error(`Empty lane ${w.id}/${b.id}`);n+=b.pts.length-1}c+=w.rectangles.length,s+=w.mats.length}Ha("lane segments",n,go.segments),Ha("rectangles",c,go.rectangles),Ha("mats",s,go.mats);const a=ba(go.segments),h=ba(go.segments),u=ba(go.rectangles),g=ba(go.rectangles),m=ba(go.rectangles),p=ba(go.mats),l={value:new cs(0,0,0,0)};let r=0,d=0,f=0;for(const w of o.values()){const b=e.get(w.id);for(const x of[...b.keys()].sort()){const z=b.get(x);let y=0;for(let S=1;S<z.pts.length;S++){const[M,k]=z.pts[S-1],[A,I]=z.pts[S],T=Math.hypot(A-M,I-k);if(!(T>0&&Number.isFinite(T)&&z.hw>0))throw Error(`Invalid segment ${w.id}/${x}/${S-1}`);a.value[r].set(M,k,A,I),h.value[r++].set(z.hw,z.front,y,z.kind),y+=T}}for(const x of w.rectangles)u.value[d].set(x.f.ox,x.f.oz,x.f.ax,x.f.az),g.value[d].set(x.a0,x.a1,x.c0,x.c1),m.value[d++].set(x.kind,x.y,0,0);for(const x of w.mats)p.value[f].set(x.x,x.z,x.along,x.angle),l.value.setComponent(f++,x.across)}function i(w,b,x){var y,S;const z=(S=(y=e.get(w))==null?void 0:y.get(b))==null?void 0:S.pts;if(!(z!=null&&z[x])||!z[x+1])throw Error(`Missing paving axis ${w}/${b}/${x}`);return{value:new cs(...z[x],...z[x+1])}}return{segment:i,uniforms:{uLaneA:a,uLaneB:h,uRectA:u,uRectB:g,uRectC:m,uMatA:p,uMatAcross:l}}}const m5=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${go.air}]; uniform vec4 uAirB[${go.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${R1}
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
  for (int i = 0; i < ${go.air}; i++) {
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
  for (int i = 0; i < ${go.air}; i++) {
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
}`;class v5{constructor(o,e,n,c){j0(this,"rt");j0(this,"mat");j0(this,"frame",0);j0(this,"invVP",new vo);Ha("shaft air boxes",c.length,go.air),this.rt=cn(o,e);const s=Array.from({length:go.air},()=>new cs),a=Array.from({length:go.air},()=>new cs);c.forEach((h,u)=>{s[u].set(h.cx,h.cz,h.halfLen,h.halfWidth),a[u].set(h.ax,h.az,h.density,h.height)}),this.mat=Ks(m5,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new vo},uCam:{value:new lt},uSunDir:{value:new lt},uSunColor:{value:new P0},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:s},uAirB:{value:a}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,c,s,a){const h=c.shadow.map;if(!h)return!1;const u=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),u.tDepth.value=n,u.tShadow.value=h.texture,u.uShadowMat.value.copy(c.shadow.matrix),u.uCam.value.copy(e.position),u.uSunDir.value.copy(c.position).sub(c.target.position).normalize(),u.uSunColor.value.copy(s),u.uFrame.value=this.frame++%32,u.uTime.value=performance.now()/1e3,u.uNear.value=e.near,u.uFar.value=e.far,u.uGain.value=a,u.uBias.value=Math.abs(c.shadow.bias)*1.5+2e-4,Zs(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const g5=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${R1}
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
}`;class w5{constructor(o,e,n){j0(this,"rt");j0(this,"mat");j0(this,"frame",0);this.rt=cn(o,e),this.mat=Ks(g5,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new vo},uProjInv:{value:new vo},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,c,s){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=c,a.tG.value=s,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,Zs(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const x5=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class b5{constructor(o,e){j0(this,"renderer");j0(this,"sceneRT");j0(this,"width",2);j0(this,"height",2);j0(this,"preset",Wn.balanced);j0(this,"caps");j0(this,"ao",null);j0(this,"shafts",null);j0(this,"ssr",null);j0(this,"bloom");j0(this,"exposure",new p5);j0(this,"comp");j0(this,"debugMat",Ks(x5,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));j0(this,"airs",[]);j0(this,"sun",null);j0(this,"sunColor",new P0(1,1,1));j0(this,"shaftGain",1);j0(this,"flare",1);j0(this,"glareWorld",null);j0(this,"glareAmt",0);j0(this,"glareV",new lt);j0(this,"hazeDensity",.03);j0(this,"hazeScale",1.1);j0(this,"preRender",[]);j0(this,"debug",null);j0(this,"fixedExposure",null);j0(this,"viewEV",0);j0(this,"sunUV",new lt);j0(this,"sunTmp",new lt);j0(this,"camera",null);j0(this,"shaftResV",new lo(1,1));this.settings=e;const n=new Bl({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=Vl,n.outputColorSpace=$l,n.shadowMap.enabled=!0,n.shadowMap.type=Ul,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const c=n.getContext(),s=typeof WebGL2RenderingContext<"u"&&c instanceof WebGL2RenderingContext;this.caps={webgl2:s,halfFloat:!!c.getExtension("EXT_color_buffer_half_float")||!!c.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:s?c.getParameter(c.MAX_SAMPLES):0}}setMergeHaze(){const o=Ee.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,e,n,c=1){let s=o*n,a=e*n;const h=this.preset.maxPixels,u=Math.min(1,Math.sqrt(h/(s*a)))*c;s=Math.max(2,Math.round(s*u)),a=Math.max(2,Math.round(a*u)),!(s===this.width&&a===this.height&&this.sceneRT)&&(this.width=s,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(s,a,!1),this.build())}build(){var g,m,p,l;const o=this.width,e=this.height,n=this.preset,c=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=c,(g=this.sceneRT)==null||g.dispose();const s=new Ol(o,e);s.type=Hl,this.sceneRT=new m2(o,e,{type:Dc,format:Yr,count:2,samples:c,minFilter:E1,magFilter:E1,depthBuffer:!0,depthTexture:s,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=r=>[Math.max(2,Math.round(o*r)),Math.max(2,Math.round(e*r))];if((m=this.ao)==null||m.dispose(),this.ao=null,n.gtao!=="off"){const[r,d]=a(n.gtao==="half"?.5:1);this.ao=new n5(r,d)}(p=this.shafts)==null||p.dispose();const[h,u]=a(n.rayScale);if(this.shafts=new v5(h,u,n.steps,this.airs),(l=this.ssr)==null||l.dispose(),this.ssr=null,n.ssr!=="off"){const[r,d]=a(n.ssr==="half"?.5:1);this.ssr=new w5(r,d,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new r5(o,e),this.comp?this.comp.resize(o,e):this.comp=new f5(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,n){const c=this.renderer,s=this.settings();for(const l of this.preRender)l(c,o,e);this.camera=e,Ee.uExpTex.value=this.exposure.texture,c.setRenderTarget(this.sceneRT),c.setClearColor(0,1),c.clear(!0,!0,!0),c.render(o,e);const a=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],u=this.sceneRT.textures[1];let g=null;this.ao&&s.ao&&(this.ao.render(c,e,a,u),g=this.ao.rt.texture);let m=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(c,e,a,this.sun,this.sunColor,this.shaftGain)&&(m=this.shafts.rt.texture);let p=null;this.ssr&&s.reflections&&(this.ssr.render(c,e,h,a,u),p=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(c,h,u,g,m,p,a,e,this.shaftRes(),this.courtEnabled(s)),this.finishFrom(this.comp.merged.texture,n,s),c.setRenderTarget(null)}finishFrom(o,e,n){const c=this.renderer;if(this.bloom.render(c,o,this.width,this.height),this.exposure.render(c,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const s=this.debugMat.uniforms;let a=o;s.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,s.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,s.uMode.value=2,s.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],s.uMode.value=2,s.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,s.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,s.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,s.uMode.value=2,s.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],s.uMode.value=2,s.uScale.value=.3),s.tSrc.value=a,Zs(c,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const s=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=s.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new lt(0,0,-1).applyQuaternion(this.camera.quaternion).dot(s)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const s=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),h=new lt(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(h)>0&&Math.abs(s.x)<.95&&Math.abs(s.y)<.95&&this.glareV.set(s.x*.5+.5,s.y*.5+.5,this.glareAmt)}this.comp.finish(c,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(n),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const n=this.renderer,c=this.settings();for(const p of this.preRender)p(n,o,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,e);const s=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let u=null;this.ao&&c.ao&&(this.ao.render(n,e,s,h),u=this.ao.rt.texture);let g=null;this.shafts&&c.shafts&&this.sun&&this.shafts.render(n,e,s,this.sun,this.sunColor,this.shaftGain)&&(g=this.shafts.rt.texture);let m=null;return this.ssr&&c.reflections&&(this.ssr.render(n,e,a,s,h),m=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,h,u,g,m,s,e,this.shaftRes(),this.courtEnabled(c)),this.comp.merged.texture}}const on=Math.PI/180;function y5(t,o,e){const c=t.getTime()/864e5+24405875e-1-2451545,s=(280.46+.9856474*c)%360,a=(357.528+.9856003*c)%360*on,h=(s+1.915*Math.sin(a)+.02*Math.sin(2*a))*on,u=(23.439-4e-7*c)*on,g=Math.asin(Math.sin(u)*Math.sin(h)),m=Math.atan2(Math.cos(u)*Math.sin(h),Math.cos(h)),l=((280.46061837+360.98564736629*c)%360+e)*on-m,r=o*on,d=Math.sin(r)*Math.sin(g)+Math.cos(r)*Math.cos(g)*Math.cos(l),f=Math.asin(d),i=Math.atan2(Math.sin(l),Math.cos(l)*Math.sin(r)-Math.tan(g)*Math.cos(r))+Math.PI;return{elevation:f/on,azimuth:(i/on%360+360)%360}}function M5(t){const o=t.elevation*on,e=t.azimuth*on;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function z5(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*on)+.15*Math.pow(o+3.885,-1.253)),c=[.115,.17,.27].map(a=>Math.exp(-a*e)),s=Math.max(...c);return[c[0]/s,c[1]/s,c[2]/s]}const S5={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Fa={el:NaN,az:NaN},jn={el:NaN,az:NaN};function _i(t){const o=S5[t],e=y5(new Date(o.when),O3,H3);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(jn.el)&&Number.isFinite(jn.az)&&(e.elevation=jn.el,e.azimuth=jn.az),Number.isFinite(Fa.el)&&(e.elevation=Fa.el),Number.isFinite(Fa.az)&&(e.azimuth=Fa.az);const n=M5(e),c=new lt(n[0],n[1],n[2]).normalize(),s=z5(t==="golden"?Math.min(e.elevation,Ee.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new P0(s[0],s[1],s[2]);return Ee.uSunDir.value.copy(c),Ee.uSunColor.value.copy(a),Ee.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),Ee.uSkyHorizon.value.setRGB(...o.horizon),Ee.uSkyMid.value.setRGB(...o.mid),Ee.uSkyZenith.value.setRGB(...o.zenith),Ee.uSkyGlow.value.setRGB(...o.glow),Ee.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:c,colour:a}}const k5=`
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
}`,P5=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Gi=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${k5}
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
}`;function Di(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const n=t?Gi:Gi.replace("layout(location = 1) out highp vec4 gNormal;","");return new Kr({vertexShader:P5,fragmentShader:n,defines:e,uniforms:{uSunDir:Ee.uSunDir,uSunColor:Ee.uSunColor,uSkyHorizon:Ee.uSkyHorizon,uSkyMid:Ee.uSkyMid,uSkyGain:t?Ee.uSkyGain:{value:1},uExpTex:Ee.uExpTex,uSkyZenith:Ee.uSkyZenith,uSkyGlow:Ee.uSkyGlow,uSkyGround:Ee.uSkyGround,uSkyWarm:Ee.uSkyWarm,uDisc:{value:60}},side:Zl,depthWrite:!1,depthTest:!1,toneMapped:!1})}class A5{constructor(o){j0(this,"dome");j0(this,"cubeRT");j0(this,"cubeCam");j0(this,"capScene",new Xr);j0(this,"pmrem");j0(this,"envRT",null);this.renderer=o;const e=new qs(1,3);this.dome=new _e(e,Di(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new _e(e,Di(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new Yl(128,{type:Dc,generateMipmaps:!1}),this.cubeCam=new Xl(.1,10,this.cubeRT),this.pmrem=new Kl(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Ae{constructor(){j0(this,"pos",[]);j0(this,"nor",[]);j0(this,"uv",[]);j0(this,"idx",[]);j0(this,"seeds",[]);j0(this,"seed",0);j0(this,"extra",{});j0(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,n,c,s){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,c),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const u=this.extraSize[h],g=s&&s[h]?s[h]:new Array(u).fill(0);for(let m=0;m<u;m++)this.extra[h].push(g[m])}return a}tri(o,e,n){this.idx.push(o,e,n)}quad(o,e,n,c,s=0,a=0,h){const u=ma(o,e,c),g=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),m=Math.hypot(c[0]-o[0],c[1]-o[1],c[2]-o[2]),p=this.vertex(o,u,s,a,h),l=this.vertex(e,u,s+g,a,h),r=this.vertex(n,u,s+g,a+m,h),d=this.vertex(c,u,s,a+m,h);this.tri(p,l,r),this.tri(p,r,d)}quadUV(o,e,n,c,s,a,h,u){const g=ma(o,e,c),m=this.vertex(o,g,s[0],s[1]),p=this.vertex(e,g,a[0],a[1]),l=this.vertex(n,g,h[0],h[1]),r=this.vertex(c,g,u[0],u[1]);this.tri(m,p,l),this.tri(m,l,r)}box(o,e,n,c,s,a){this.quad([o,e,a],[c,e,a],[c,s,a],[o,s,a],o,e),this.quad([c,e,n],[o,e,n],[o,s,n],[c,s,n],-c,e),this.quad([c,e,a],[c,e,n],[c,s,n],[c,s,a],a,e),this.quad([o,e,n],[o,e,a],[o,s,a],[o,s,n],-n,e),this.quad([o,s,a],[c,s,a],[c,s,n],[o,s,n],o,-a),this.quad([o,e,n],[c,e,n],[c,e,a],[o,e,a],o,n)}obox(o,e,n,c,s,a,h,u){const g=-c,m=n,p=s/2,l=a/2,r=(x,z)=>[o+n*x+g*z,e+c*x+m*z],d=r(-p,-l),f=r(p,-l),i=r(p,l),w=r(-p,l),b=(x,z)=>this.quad([x[0],h,x[1]],[z[0],h,z[1]],[z[0],u,z[1]],[x[0],u,x[1]],0,h);b(f,d),b(i,f),b(w,i),b(d,w),this.quad([d[0],u,d[1]],[w[0],u,w[1]],[i[0],u,i[1]],[f[0],u,f[1]],0,0)}horizontal(o,e,n=!0,c,s=[]){const a=[...o];for(const l of s)a.push(...l);const h=o.map(l=>new lo(l[0],l[1])),u=s.map(l=>l.map(r=>new lo(r[0],r[1]))),g=L1.triangulateShape(h,u),m=n?[0,1,0]:[0,-1,0],p=this.vertexCount;for(const l of a){const r=c?c(l[0],l[1]):[l[0],l[1]];this.vertex([l[0],e,l[1]],m,r[0],r[1])}for(const l of g){const r=a[l[0]],d=a[l[1]],f=a[l[2]];(d[0]-r[0])*(f[1]-r[1])-(d[1]-r[1])*(f[0]-r[0])<0===n?this.tri(p+l[0],p+l[1],p+l[2]):this.tri(p+l[0],p+l[2],p+l[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+e)}build(){const o=new No;o.setAttribute("position",new Ze(this.pos,3)),o.setAttribute("normal",new Ze(this.nor,3)),o.setAttribute("uv",new Ze(this.uv,2)),o.setAttribute("aSeed",new Ze(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new Ze(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new v2(this.idx,1):new g2(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function ma(t,o,e){const n=o[0]-t[0],c=o[1]-t[1],s=o[2]-t[2],a=e[0]-t[0],h=e[1]-t[1],u=e[2]-t[2];let g=c*u-s*h,m=s*a-n*u,p=n*h-c*a;const l=Math.hypot(g,m,p)||1;return g/=l,m/=l,p/=l,[g,m,p]}const E5=`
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
#define PILOT_RECEIVER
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
`,I5=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function _2(t){const o=t?"np-awning-blue-stripes":"np-awning-grey",e=Ho.awnings.find(l=>l.id===o),n=Gc.terraces.find(l=>l.id===(t?"north-pool-west-terrace":"north-pool-north-patios")).rise,[c,s]=t?[...e.wall].reverse():e.wall,a=s[0]-c[0],h=s[1]-c[1],u=Math.hypot(a,h),g=n+e.height+e.drop,m=t?e.depth:Math.min(1.85,e.depth),p=g-e.drop*m/e.depth;return{start:`vec2(${c.map(p0).join(",")})`,along:`vec2(${p0(a/u)},${p0(h/u)})`,width:p0(u),top:p0(g),reach:p0(m),lip:p0(p)}}const ya=_2(!0),Ma=_2(!1),T5=`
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
  vec2 start = west ? ${ya.start} : ${Ma.start};
  vec2 along = west ? ${ya.along} : ${Ma.along};
  vec2 front = vec2(-along.y,along.x);
  vec2 delta = wp.xz-start;
  float x = dot(delta,along), width = west ? ${ya.width} : ${Ma.width};
  float offset = dot(delta,front);
  // Include the raised blue jambs. Clip the sheet to the forward
  // hemisphere of the receiver. Keep the neighbouring returns clear.
  // The dining head and sill stand 118 and 135 mm off the grey wall.
  // Include their painted lips only across the screen and its 80 mm ends.
  bool dining = abs(x-.5*width) <= .30*width+.081;
  float limit = west ? .23 : (dining ? .140 : .015);
  if(offset<-.015 || offset>limit || dot(wn.xz,front)<.999) return 0.;
  float top = west ? ${ya.top} : ${Ma.top};
  float lip = west ? ${ya.lip} : ${Ma.lip};
  float reach = west ? ${ya.reach} : ${Ma.reach};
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
`,q5=`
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
  #ifdef ELENA_BARK
    // IMG_3170. The pale flagstones return light to the trunk on the
    // flower side. The provisional fill falls off at soil and crown.
    if (vPUv.x < -1.5) {
      vec2 fromPath = vec2(northAxis.y,-northAxis.x);
      float openFace = max(0.,.81*dot(nWorld.xz,fromPath)-.58*nWorld.y);
      float reach = smoothstep(.08,.63,vPWorld.y)*(1.-smoothstep(2.3,3.8,vPWorld.y));
      // IMG_2974 and IMG_3170. The trunk and branches face open lawn
      // on one side and the shaded entrance on the other. Keep the
      // low sun response while turning the midday fill toward the path.
      float highSky = smoothstep(.15,.69,uSunDir.y);
      float fromLawn = max(0.,-dot(nWorld.xz,northAxis));
      float reflected = mix(.55+.45*openFace,.37+.71*openFace+.20*fromLawn,highSky);
      iblIrradiance += laneSky*reach*reflected*(1.5+6.8*highSky);
    }
  #endif
  // IMG_2455 and 2966. Return sky up the two-storey plaque frontage
  // without brightening the shaded underside of the projecting eaves.
  float facade = smoothstep(25.,29.,station)*(1.-smoothstep(34.,36.,station))
    *smoothstep(.45,1.2,dot(lanePos,vec2(-northAxis.y,northAxis.x)))
    *(1.-smoothstep(.05,.8,-nWorld.y));
  float lane = smoothstep(6.,10.,station)*(1.-smoothstep(35.,38.,station))
    *(1.-smoothstep(2.1,2.85,lateral))*(1.-smoothstep(3.5+1.5*facade,5.+1.3*facade,vPWorld.y));
  float liftLane = smoothstep(.12,2.65,vPWorld.y);
  #if defined(ELENA_LIME) || defined(ELENA_JAMB)
    // IMG_3169, 3170. The gate hides the lane's white walls from
    // its own outer face. Keep the lane return on the inside only.
    float gardenFace = smoothstep(.35,.90,-dot(vPNormal.xz,northAxis))
      *smoothstep(7.8,9.9,station)*(1.-smoothstep(11.,11.8,station));
    lane *= 1.-.91*gardenFace;
  #endif
  iblIrradiance += laneSky*lane*(1.-inside)*(6.+liftLane*18.)
    *(.68+.32*max(nWorld.y,abs(dot(nWorld.xz,northAxis))));
  #if defined(ELENA_LIME) || defined(ELENA_JAMB) || defined(ELENA_SHUTTER)
    // IMG_2461. Light returned from the opposite white wall reaches
    // the plaster behind the reja and the outer edges of the slats.
    // Keep the underside of the sill and deep shutter gaps in shade.
    if (station>27.1 && station<31. && vPWorld.y<3.75) {
      vec2 westAxis = vec2(-northAxis.y,northAxis.x);
      float bay = (1.-smoothstep(.62,1.92,abs(station-29.04)))
        *(1.-smoothstep(.25,.59,abs(dot(lanePos,westAxis)-1.94)))
        *smoothstep(.32,1.49,vPWorld.y)*(1.-smoothstep(2.46,3.75,vPWorld.y));
      float faceLight = max(0.,.84*dot(nWorld.xz,-westAxis)+.54*nWorld.y);
      #ifdef ELENA_SHUTTER
        // The backing marker interpolates between vertices. Separate it from
        // the tile markers (-2 and -3) and the nonnegative blade seeds.
        faceLight *= abs(vPSeed+1.) < .5 ? .1 : ps.ao;
      #endif
      iblIrradiance += laneSky*bay*faceLight*(6.+38.*smoothstep(.15,.71,uSunDir.y));
    }
  #endif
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
    vec2 footPos = vec2(${Do.foot.join(",")});
    vec2 climb = normalize(vec2(${Do.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${Do.foot.join(",")});
      vec2 up = normalize(vec2(${Do.toward.join(",")}) - foot);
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
    // IMG_2463/2464. Estimate soft return from the white planter lip
    // on the shaded outer leaves. Fade below the crest and before
    // the separate corner by the gate. Keep the opaque centre dark.
    if (ps.trans > 0. && vPWorld.y > .50 && vPWorld.y < 1.08 && uSunDir.y > .32) {
      vec2 foot = vec2(${Do.foot.join(",")});
      vec2 up = normalize(vec2(${Do.toward.join(",")}) - foot);
      vec2 toLane = vec2(up.y,-up.x);
      vec2 offset = vPWorld.xz-foot;
      float along = dot(offset,up);
      float depth = -dot(offset,toLane);
      float face = smoothstep(-6.88,-6.20,along)*(1.-smoothstep(-5.66,-4.56,along))
        *smoothstep(.74,.85,depth)*(1.-smoothstep(.92,1.16,depth))
        *smoothstep(.50,.72,vPWorld.y)*(1.-smoothstep(.82,1.08,vPWorld.y));
      float facing = .8*dot(nWorld.xz,toLane)-.6*nWorld.y;
      float diffuse = .32+.68*max(facing,-ps.trans*facing);
      float shade = (1.-clamp(g_sunVis,0.,1.))*smoothstep(.32,.68,uSunDir.y);
      iblIrradiance += laneSky*face*diffuse*shade*(3.*ps.trans);
    }
    // IMG_2464/2265. Across the walk, the white rims return
    // daylight to exposed tips below the wall climber. Fade back
    // to the shaded bases and before the low cut next to the lamp.
    if (ps.trans > 0. && vPWorld.y > .20 && vPWorld.y < 1.02 && uSunDir.y > .32) {
      vec2 foot = vec2(${Do.foot.join(",")});
      vec2 up = normalize(vec2(${Do.toward.join(",")}) - foot);
      vec2 toLane = vec2(-up.y,up.x);
      vec2 offset = vPWorld.xz-foot;
      float along = dot(offset,up);
      float depth = -dot(offset,toLane);
      float front = smoothstep(-7.47,-6.64,along)*(1.-smoothstep(-4.76,-3.97,along))
        *smoothstep(.88,.99,depth)*(1.-smoothstep(1.12,1.37,depth))
        *smoothstep(.20,.43,vPWorld.y)*(1.-smoothstep(.79,1.02,vPWorld.y));
      float facing = .94*dot(nWorld.xz,toLane)-.34*nWorld.y;
      float diffuse = max(facing,-ps.trans*facing);
      float tip = smoothstep(.12,.87,vPUv.y);
      float shade = (1.-clamp(g_sunVis,0.,1.))*smoothstep(.32,.68,uSunDir.y);
      iblIrradiance += laneSky*front*shade*tip*diffuse*diffuse*(3.6*ps.trans);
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
      vec2 origin = vec2(${Bn.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${Bn.axis.along.join(",")}));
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
  // No cross-wall cuts the path at station 2.8. Let reflected sky
  // fade over the approach at low sun. Widen the penumbra towards
  // the open end, keeping the jambs and photo light unchanged.
  float lowSun = 1.-smoothstep(.14,.48,uSunDir.y);
  // IMG_3170. The reverse view shows a continuous band of open sky
  // along the approach from the grass to the gate.
  // Broaden the lateral fade as the path leaves the two white piers.
  float oldSpread = lowSun*(1.-smoothstep(1.,7.,station));
  float oldLawn = smoothstep(.81,2.8,station)*smoothstep(2.8-8.8*lowSun,7.,station)
    *(1.-smoothstep(9.8,11.2,station))*(1.-smoothstep(1.8,3.7+2.4*oldSpread,lateral))
    *(1.-smoothstep(2.3,4.4,vPWorld.y));
  // Keep the full deck envelope and its westward return unchanged.
  float approachMix = smoothstep(-168.25,-166.95,vPWorld.x);
  // IMG_3170. The left gate pier meets a recessed house corner.
  // Keep the extra courtyard return off the two walls behind that
  // corner. The low plaster in front still faces the sunlit paving.
  float offsetFromGate = dot(lanePos,vec2(-northAxis.y,northAxis.x));
  float outsidePier = 1.-smoothstep(-3.75,-3.43,offsetFromGate);
  float behindPier = smoothstep(10.83,10.97,station);
  #ifdef ELENA_JAMB
    // The recessed house downpipe projects through the wall fade.
    // Shade it with the wall, clear of the gate wing and utility box.
    float pipeBand = 1.-smoothstep(.13,.15,abs(offsetFromGate+4.03));
    behindPier = max(behindPier,pipeBand*smoothstep(10.64,10.78,station));
  #endif
  approachMix *= 1.-outsidePier*behindPier;
  float openEnd = 1.-smoothstep(6.4,12.3,station);
  // IMG_3170. The stone and flush iron covers share the lawn's shade.
  // At grazing sun, spread the estimated floor return across the fork
  // to the start of the open-end taper. Keep the pool link clear to .80 m.
  float gateReach = 3.35;
  #if defined(ELENA_CROSSING) && defined(ELENA_RISE)
    gateReach = mix(3.35,6.4,lowSun);
  #elif defined(ELENA_FITTING)
    // The outer cover and its unpatterned rim sit within 5 mm of grade
    // at station 4.20, offset -1.11. The other cover is past 6.4 m.
    if (abs(vPWorld.y)<.006 && abs(station-4.20)<.35 && abs(offsetFromGate+1.11)<.35)
      gateReach = mix(3.35,6.4,lowSun);
  #endif
  float gateBand = smoothstep(.81,gateReach,station)*(1.-smoothstep(10.15,12.9,station));
  float lawn = gateBand*smoothstep(1.15-6.2*lowSun,7.6,station)
    *(1.-smoothstep(1.56,3.7+2.4*openEnd,lateral))*(1.-smoothstep(2.3,4.4,vPWorld.y));
  // IMG_3170. The outer side of the white bed faces turf, away
  // from the pale stone. At grazing incidence the west lawn returns
  // less light than the open path. Provisional ground cosine and
  // spread of scattered skylight. Preserve the high-sky response.
  #if defined(ELENA_CROSSING) && defined(ELENA_RISE)
    // Ground only. Leave the 1.11 m stone half-width, widened nose,
    // pool link with its stone margin, and gate threshold untouched.
    float stoneEdge = 1.11+.43*smoothstep(5.15,6.5,station);
    float westTurf = smoothstep(stoneEdge,2.85,offsetFromGate)
      *smoothstep(1.17,3.1,station)*(1.-smoothstep(9.25,10.42,station));
    lawn *= 1.-westTurf*lowSun*(1.-max(0.,uSunDir.y));
  #elif defined(ELENA_JAMB)
    // addGateBed spans stations 6.94 to 10.50. Wrap the return
    // around its rounded toe, keeping the path-facing side bright.
    float gateBed = smoothstep(6.84,6.94,station)*(1.-smoothstep(10.50,10.61,station))
      *smoothstep(1.14,1.20,offsetFromGate)*(1.-smoothstep(1.85,1.95,offsetFromGate))
      *(1.-smoothstep(.50,.56,vPWorld.y));
    float outerFace = max(0.,dot(vPNormal.xz,vec2(-.88253,.47025)));
    lawn *= 1.-gateBed*outerFace*lowSun*(1.-max(0.,uSunDir.y));
  #endif
  float facingSun=max(0.,dot(nWorld,uSunDir));
  #ifdef ELENA_BARK
    // IMG_3170. Only the leaning yucca has negative radial UVs. At
    // low sun the light reflected by horizontal lawn and stone is
    // limited by grazing incidence there, even on a sun-facing bole.
    // Provisional transition to the existing high-sky approximation.
    if (vPUv.x < -1.5) facingSun *= mix(1.,max(0.,uSunDir.y),lowSun);
  #endif
  #if defined(ELENA_LIME) || defined(ELENA_JAMB)
    // The outward face sees a strip of stone and the larger opening
    // below. Do not count the full gateway return a second time.
    lawn *= 1.-.68*gardenFace;
  #endif
  iblIrradiance += laneSky*mix(oldLawn*(8.+17.*facingSun),lawn*(7.3+14.*facingSun),approachMix);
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
  #if defined(ELENA_YUCCA) || defined(ELENA_FLOWER)
    // The yucca fan and outer bracts see open sky above the short
    // wall. Weight the estimated fill towards the upward-facing tips.
    float gateLight=smoothstep(-1.,3.,station)*(1.-smoothstep(10.,13.,station))
      *smoothstep(-4.,-1.8,offsetFromGate)*(1.-smoothstep(3.,5.,offsetFromGate));
    float leafSky=.44+.56*max(0.,nWorld.y);
    iblIrradiance += laneSky*gateLight*leafSky*(1.-.8*facingSun)
      *smoothstep(.08,.6,vPWorld.y)*(6.+3.*lowSun);
  #endif
  // IMG_3169 and 3170. The opening to the pool also illuminates the
  // east return. Use the GATE frame here (the approach axis above is
  // slightly oblique). Provisional sky and opposing limewash return,
  // with occlusion at the wall foot, the two caps and recessed door.
  if (station>-.5 && station<13. && offsetFromGate> -9. && offsetFromGate<6.) {
    vec2 axis=vec2(.470254,.882531);
    vec2 pos=vPWorld.xz-vec2(-159.29062,28.30004);
    float d=-dot(pos,axis), c=dot(pos,vec2(-axis.y,axis.x)), y=vPWorld.y;
    float reach=smoothstep(-.45,.14,d)*(1.-smoothstep(7.8,10.7,d))
      *smoothstep(-8.,-5.,c)*(1.-smoothstep(2.,4.8,c))*(1.-smoothstep(3.9,5.6,y));
    float outward=dot(nWorld.xz,-axis);
    float upward=max(0.,nWorld.y);
    float sky=max(0.,.76*outward+.6*nWorld.y);
    float shade=1.-.82*clamp(g_sunVis,0.,1.)*smoothstep(.0,.3,facingSun);
    float east=1.-smoothstep(-3.8,-.85,c);
    float doorWidth=abs(c+3.182);
    float doorCap=2.006+.077*(1.-pow(min(1.,doorWidth/.523),2.));
    float base=1.-smoothstep(.01,.24,y);
    float flux=(.22+.78*sky)*(6.+9.*east);
    #if defined(ELENA_LIME) || defined(ELENA_JAMB) || defined(ELENA_RAIL)
      float lip=(1.-smoothstep(.5,.63,doorWidth))*(1.-smoothstep(.005,.15,doorCap-y))
        *smoothstep(-.025,0.,doorCap-y)*(1.-smoothstep(.24,.33,d));
      float capY=2.486-.151*c*c;
      float arch=(1.-smoothstep(.91,.97,abs(c)))*(1.-smoothstep(.002,.07,capY-y))
        *smoothstep(-.018,.0,capY-y)*(1.-smoothstep(.15,.189,d));
      // Sky occlusion falls off behind the vine and the side bush.
      float branch=length(vec2((c+1.94)*1.14,y-1.68));
      float vine=(1.-smoothstep(.31,1.12,branch))*(1.-smoothstep(.15,.28,d));
      ps.ao *= 1.-.53*vine;
      ps.ao *= 1.-reach*max(.42*base,.42*max(lip,1.48*arch));
      #ifdef ELENA_RAIL
        if (vPSeed>14.5 && vPSeed<15.5) {
          float joint=min(abs(y-.699),min(abs(y-.788),min(abs(y-.149),abs(y-1.826))));
          float recess=1.-smoothstep(.231,.248,d);
          ps.ao *= 1.-recess*(.19+.42*(1.-smoothstep(.0,.027,min(joint,abs(.312-doorWidth)))));
          flux=10.+21.*sky;
        }
      #endif
    #elif defined(ELENA_UNDERPLANT) || defined(ELENA_FLOWER) || defined(ELENA_YUCCA)
      // Light scattered through the upward-facing leaf tips. Preserve
      // the dark interior of the hedge and contact at the soil line.
      flux=(.34+.55*upward+.35*sky)*(.42+.58*smoothstep(.02,.38,y))
        *(5.+11.*east+8.*smoothstep(2.,3.4,y)+6.*smoothstep(5.,7.,d));
    #elif defined(ELENA_CROSSING)
      float wallDist=max(d-.15,1.04-abs(c));
      float bedDist=length(vec2(d-clamp(d,.3,3.60),c-1.775))-.42;
      ps.ao *= 1.-.57*reach*(1.-smoothstep(0.,.32,min(wallDist,bedDist)));
      flux *= .32;
    #else
      flux *= .52;
    #endif
    vec3 openSky=mix(vec3(.89,.97,1.12),vec3(1.12,.84,.63),lowSun);
    #if defined(ELENA_UNDERPLANT) || defined(ELENA_FLOWER) || defined(ELENA_YUCCA) || defined(ELENA_BARK)
      if (lowSun>0.) {
        // IMG_3169/3170. Across the entrance the pale paving and sky
        // form a narrow opening. The gate hedge sees it on its path
        // side and rounded nose, the shrub opposite on the reverse face.
        float pathSide=dot(nWorld.xz,vec2(axis.y,-axis.x));
        #if defined(ELENA_UNDERPLANT) || defined(ELENA_FLOWER)
          float clip=(1.-smoothstep(.39,.57,abs(c-1.775)))
            *smoothstep(.14,.36,d)*(1.-smoothstep(3.76,4.13,d));
          float shrub=(1.-smoothstep(.66,1.14,abs(c+1.94)))
            *smoothstep(.01,.15,d)*(1.-smoothstep(.64,1.23,d));
          float nose=smoothstep(2.94,3.65,d);
          float path=max(0.,mix(c>0. ? pathSide : -pathSide,outward,nose));
          float exposed=smoothstep(.52,1.19,y)*(1.-smoothstep(2.56,3.18,y));
          float tips=smoothstep(1.26,1.77,y)*upward;
          float opening=lowSun*max(clip,shrub)*exposed;
          flux+=opening*ps.trans*(8.*path+11.*tips);
          openSky=mix(openSky,vec3(.94,.98,1.09),opening*.64);
        #else
          // Only the exposed crown and forks of the leaning yucca
          // catch the raking sun. Scale the existing shadowed diffuse
          // term, retaining the real shadow and incidence on each leaf.
          float fan=smoothstep(3.86,4.55,d)*(1.-smoothstep(9.1,9.73,d))
            *(1.-smoothstep(2.65,3.22,abs(c-1.48)))*smoothstep(1.1,3.34,y);
          #ifdef ELENA_BARK
            if (vPUv.x>=-1.5) fan=0.;
          #else
            if (vPUv.x<1.5) fan=0.;
          #endif
          float rim=lowSun*fan;
          reflectedLight.directDiffuse*=1.+.87*rim;
          #ifdef ELENA_YUCCA
            // Open sky reflected on the drooping lower leaves. The
            // thinner blade edges transmit more of the shadowed sun.
            float edge=smoothstep(.29,.485,abs(vPUv.x-2.5));
            float hanging=smoothstep(.34,.89,vPUv.y);
            float towards=max(0.,-dot(nWorld,uSunDir));
            float through=rim*ps.trans*towards*clamp(g_sunVis,0.,1.);
            iblIrradiance+=uSunColor*through*(.15+.85*edge)*10.;
            iblIrradiance+=uBounce*rim*hanging*
              vec3(5.,6.,8.)*(.4+.6*abs(outward));
          #endif
          // A cooler diffuse return from the open side of the lawn
          // keeps the drooping skirts distinct from the lit outer tips.
          flux+=rim*(5.*max(0.,outward)+3.*max(0.,pathSide));
          openSky=mix(openSky,vec3(.84,.98,1.23),.77*rim);
        #endif
      }
    #endif
    iblIrradiance += openSky*uBounce*flux*reach*shade;
  }
  // In the open garden the directional term has to compete with
  // both sky and a white reflected horizon. Keep the real sun vector,
  // shadow map and cosine on each surface. No fill on covered floors.
  float openingLight=smoothstep(-4.,.4,station)*(1.-smoothstep(10.8,12.6,station))
    *smoothstep(-10.,-6.,offsetFromGate)*(1.-smoothstep(13.,19.,offsetFromGate));
  if (openingLight>0.) {
    reflectedLight.directDiffuse *= 1.+openingLight*(1.55+.82*lowSun);
    float hemisphere=.42+.58*nWorld.y;
    vec3 openTint=mix(vec3(.82,.95,1.22),vec3(1.04,.88,.75),lowSun);
    float eastWall=1.-smoothstep(-4.2,-2.,offsetFromGate);
    float above=smoothstep(.04,1.25,vPWorld.y);
    float returnFlux=2.6+above*(3.2+10.*eastWall);
    #if defined(ELENA_UNDERPLANT) || defined(ELENA_YUCCA) || defined(ELENA_FLOWER)
      hemisphere=.5+.5*abs(nWorld.y);
      // Sunlight transmitted through the thick green blades, including
      // the hanging skirts where the visible normal points down.
      float transmission=max(0.,-dot(nWorld,uSunDir))*ps.trans*clamp(g_sunVis,0.,1.);
      iblIrradiance += openingLight*transmission*uSunColor*(12.+10.*lowSun);
    #endif
    iblIrradiance += openTint*uBounce*returnFlux*openingLight*max(.05,hemisphere);
  }
  // IMG_2974/3170. The paving disappears between the houses but sky
  // remains visible over the passage. Include the actual end wall at
  // station 44.4 and the east return above the two small entrances.
  float laneEnd=smoothstep(31.,40.,station)*(1.-smoothstep(45.,49.,station))
    *(1.-smoothstep(1.9,5.,lateral));
  float eastReturn=smoothstep(9.,11.,station)*(1.-smoothstep(18.,22.,station))
    *smoothstep(-6.4,-4.6,offsetFromGate)*(1.-smoothstep(-2.8,-1.35,offsetFromGate))
    *smoothstep(1.8,3.2,vPWorld.y)*(1.-smoothstep(5.7,6.5,vPWorld.y));
  float slot=smoothstep(12.,15.,station)*(1.-smoothstep(21.,26.,station))
    *(1.-smoothstep(1.2,3.6,lateral))*smoothstep(.02,.44,vPWorld.y);
  vec3 passageSky=mix(vec3(.92,.98,1.12),vec3(1.08,.91,.75),lowSun);
  float skyCosine=.65+.35*nWorld.y;
  iblIrradiance += passageSky*uBounce*skyCosine*
    (slot*(8.+7.*lowSun)+eastReturn*16.+laneEnd*(19.+7.*lowSun));
  // The gallery roof interrupts the broad sky return, even when
  // the direct sun is already hidden by the opposite roofline. Use
  // actual registry edge 20 and the depth and posts of galleryTimber.
  #if defined(ELENA_JAMB) || defined(ELENA_LIME) || defined(ELENA_RAIL)
    if (vPWorld.z>28. && vPWorld.x< -161. && vPWorld.x> -174.) {
      vec2 along=normalize(vec2(3.25,-2.09));
      vec2 normalOut=vec2(along.y,-along.x);
      vec2 delta=vPWorld.xz-vec2(-172.04,37.22);
      float u=dot(delta,along), d=dot(delta,normalOut), y=vPWorld.y;
      float within=smoothstep(-.06,.08,u)*(1.-smoothstep(3.8,3.92,u));
      float room=within*smoothstep(-.04,.0,d)*(1.-smoothstep(1.61,2.03,d))
        *smoothstep(3.21,3.26,y)*(1.-smoothstep(5.43,6.23,y));
      float height=max(.04,5.42-y);
      float depth=max(0.,2.06-d);
      float canopy=depth*inversesqrt(depth*depth+height*height);
      // Directional component of the courtyard return. Trace back to
      // the post plane, not to the horizon. The low sun is nearly
      // parallel to the wall and the adjacent houses screen it.
      float throwX=dot(along,uSunDir.xz)*(.21+.15*lowSun);
      float throwY=.53-.24*lowSun;
      float travel=max(0.,1.922-d);
      float projected=u+throwX*travel;
      float post=abs(mod(projected-.14+.598,1.196)-.598);
      float pillar=(1.-smoothstep(.034,.12+.026*travel,post))
        *smoothstep(-.05,.10,projected)*(1.-smoothstep(3.76,3.94,projected));
      float beamShade=smoothstep(5.16,5.38,y+throwY*travel);
      float corners=1.-smoothstep(.0,.54,min(u,3.87-u));
      float roofShade=room*min(.91,.56*canopy+.27*beamShade+.34*pillar+.18*corners);
      #ifdef ELENA_RAIL
        // IMG_3167. The three louvred fronts still face the bright
        // pool through the rail. Let that component of the indirect
        // light through, retaining the blade self-shadow and dark inset.
        bool louvre=abs(vPSeed-12.)<.5 || abs(vPSeed-14.)<.5;
        if (louvre && abs(u-1.934)<1.65 && d>.023 && d<.071 && y>3.24 && y<5.295) {
          float outward=smoothstep(.40,.84,dot(vPNormal.xz,normalOut));
          roofShade*=1.-.74*outward;
          // Estimate light reflected by the pale patio surfaces. The
          // posts screen part of the return even under the tiled eave.
          iblIrradiance+=laneSky*outward*(1.-.36*pillar)*3.8;
        }
      #endif
      ps.ao *= 1.-roofShade;
      // Projecting beam over the lower doors.
      float under=within*(1.-smoothstep(.14,.26,abs(d-2.02)))
        *smoothstep(2.45,3.05,y)*(1.-smoothstep(3.05,3.08,y));
      float brackets=1.-smoothstep(.04,.114,abs(mod(u+.12*throwX-.14+.895,1.79)-.895));
      ps.ao *= 1.-under*min(.87,.66+.22*brackets);
      // Trim and espalier on the adjacent two bays, IMG_3167. Match
      // the relief to the actual inclined wall, clear of the furniture.
      vec2 q=vPWorld.xz-vec2(-165.46,31.77);
      float bay=dot(q,along), outwards=dot(q,normalOut);
      float surface=1.-smoothstep(.31,.54,abs(outwards));
      float relief=abs(bay-2.276);
      float jamb=1.-smoothstep(.005,.085,abs(relief-1.25));
      float vine=1.-smoothstep(.15,1.28,length(vec2(bay-2.65,(y-3.12)*2.7)));
      float seam=min(abs(y-3.5),min(abs(y-3.713),abs(y-4.106)));
      float band=(1.-smoothstep(.0,.078,seam))*(1.-smoothstep(1.28,1.39,relief));
      float hood=abs(bay+2.186);
      float curve=2.91-.134*hood*hood-y;
      float lip=(1.-smoothstep(.92,1.12,hood))*smoothstep(-.02,0.,curve)*(1.-smoothstep(.01,.14,curve));
      // The espalier stands just proud of the return. Offset the
      // mottled shade with the same sky direction as the gallery.
      vec3 canopyPoint=vPWorld+vec3(along.x*throwX,throwY,along.y*throwX)*.19;
      float stem=vine*smoothstep(.19,.77,.63*vnoise(canopyPoint*7.)+.37*vnoise(canopyPoint*21.));
      float edge=jamb*smoothstep(.45,1.,y)*(1.-smoothstep(3.44,3.56,y));
      ps.ao*=1.-surface*max(max(.47*band,.48*lip),max(.65*stem,.41*edge));
    }
  #endif
  // IMG_3167/3169/3170. The south bank is in open shade, facing a
  // bright sky over the pool. The narrow gate return above misses the
  // patio and the hedge. Estimate the wider opening in world space,
  // keeping the passage, enclosed rooms and covered soffits sheltered.
  if (station>1. && station<13. && offsetFromGate>1. && offsetFromGate<18.) {
    float patio = smoothstep(1.,5.,station)*(1.-smoothstep(11.6,13.,station))
      *smoothstep(1.,3.,offsetFromGate)*(1.-smoothstep(15.6,18.,offsetFromGate));
    float aboveBed = smoothstep(.03,.85,vPWorld.y);
    float outward = dot(nWorld.xz,-northAxis);
    float skyView = max(0.,.73*outward+.60*nWorld.y);
    float direct = smoothstep(0.,.36,facingSun)*clamp(g_sunVis,0.,1.);
    vec3 skyTint = mix(vec3(.78,.92,1.23),vec3(1.24,.82,.48),lowSun);
    float fill = (.23+.77*skyView)*(.56+.44*aboveBed);
    // The hedge and table interrupt light from the courtyard. Their
    // bases receive considerably less of the bright sky than the rims.
    float groundShade = 1.-smoothstep(.47,1.24,vPWorld.y);
    fill *= 1.-.23*groundShade;
    #if defined(ELENA_LIME) || defined(ELENA_JAMB)
      // The broad opposite frontage is visible above the clipped hedge.
      float plaster = smoothstep(.05,.8,outward)*smoothstep(.015,.25,vPWorld.y);
      fill *= mix(.74,1.75,plaster)*(1.-patioSkyBlocked(vPWorld,vPNormal));
      // IMG_3167/3169. Restrict the low-sun sky/stone split to the
      // outward limewash of the two open bays on edges 24 and 25.
      // The hedge and dining set screen the lower part of the wall.
      // Higher up, cool sky takes over from warm reflected paving.
      if (lowSun>0. && outward>.78) {
        vec2 wall=normalize(vec2(3.71,-2.31));
        vec2 rel=vPWorld.xz-vec2(-165.46,31.77);
        float span=dot(rel,wall), depth=dot(rel,vec2(wall.y,-wall.x));
        float bays=smoothstep(-4.38,-3.73,span)*(1.-smoothstep(3.92,4.53,span))
          *(1.-smoothstep(.26,.46,abs(depth)))*smoothstep(.78,.95,outward);
        float high=smoothstep(.82,4.74,vPWorld.y);
        float clear=lowSun*bays*(1.-direct);
        skyTint=mix(skyTint,vec3(.85,.99,1.23),clear*(.12+.57*high));
        fill*=1.+clear*mix(-.36,.11,high);
      }
    #elif defined(ELENA_UNDERPLANT) || defined(ELENA_BARK)
      // Each hedge shell represents a volume of differently facing leaves.
      fill = (.39+.49*skyView+.28*nWorld.y)*aboveBed*(1.-.46*groundShade);
    #else
      fill = mix(fill,(.52+.55*abs(skyView))*aboveBed,ps.trans);
    #endif
    iblIrradiance += skyTint*uBounce*patio*fill*(1.-.85*direct)*(15.+3.*lowSun);
  }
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
  if (station > -23. && station < 13. && offsetFromGate > -13. && offsetFromGate < 30.) {
    vec2 westAxis = vec2(-northAxis.y,northAxis.x);
    float strip = clamp(offsetFromGate,1.5,18.);
    vec2 toOpening = northAxis*(-4.-station)+westAxis*(strip-offsetFromGate);
    vec3 toSky = vec3(toOpening.x,10.-vPWorld.y,toOpening.y);
    float d2 = dot(toSky,toSky);
    float skyArea = 169./(169.+d2);
    float facing = dot(nWorld,toSky)*inversesqrt(max(.01,d2));
    float cosine = max(0.,facing);
    float courtMask = smoothstep(-23.,-19.6,station)*(1.-smoothstep(11.25,13.,station))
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
      #if defined(ELENA_UNDERPLANT) || defined(ELENA_BARK)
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
  #if defined(ELENA_LIME) || defined(ELENA_JAMB)
    // Sky on the outer faces beside the gate. Preserve ground contact,
    // the covered passage, the aperture and the undersides of ledges.
    float flank = approachMix*gateBand*smoothstep(1.65,3.10,lateral)
      *(1.-smoothstep(3.60,6.10,lateral))*(1.-inside);
    flank *= smoothstep(.05,.62,vPWorld.y)*(1.-smoothstep(3.55,5.10,vPWorld.y));
    iblIrradiance += laneSky*flank*(1.-abs(nWorld.y))*(7.5-3.1*lowSun);
  #endif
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
    #if defined(ELENA_JAMB) || defined(ELENA_LANDING) || defined(ELENA_RAIL) || defined(ELENA_FITTING)
      float north = dot(rel,vec2(-axis.y,axis.x));
      float highSun = uBounce*smoothstep(.28,.66,uSunDir.y);
    #endif
    #if defined( ELENA_JAMB ) || defined( ELENA_LANDING ) || defined( ELENA_RAIL )
      // IMG_2537. The north-west bay is centred 4.78 m from the east
      // portal. Its white reveal sees the facing wall across the hall.
      // Provisional diffuse return, fading into the arch and door stops.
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
    #ifdef ELENA_JAMB
      // IMG_2537. The north jamb, hatch and shutter surround see the
      // opposite white wall. Return a broad strip of high daylight,
      // tapering into the reveal and leaving the floor and soffit dark.
      float frontage = smoothstep(3.99,4.69,east)*(1.-smoothstep(6.73,7.68,east))
        *smoothstep(1.56,1.63,north)*(1.-smoothstep(1.68,2.35,north))
        *smoothstep(.43,.91,vPWorld.y)*(1.-smoothstep(2.54,3.04,vPWorld.y));
      float inward = max(0.,dot(nWorld.xz,vec2(axis.y,-axis.x)));
      iblIrradiance *= 1.+highSun*frontage*(.56*wallFacing+1.69*inward);
    #elif defined(ELENA_RAIL)
      // Light reaches the shutter fronts more easily than the deep
      // gaps behind them. Keep the shadow on downward-facing edges.
      float shutter = (1.-smoothstep(.439,.47,abs(east-6.55)))
        *smoothstep(1.68,1.76,north)*(1.-smoothstep(1.78,1.84,north))
        *smoothstep(1.38,1.44,vPWorld.y)*(1.-smoothstep(2.44,2.50,vPWorld.y));
      float exposed = smoothstep(-.75,.15,nWorld.y);
      iblIrradiance *= 1.+highSun*shutter*(1.18+2.10*exposed);
    #elif defined(ELENA_FITTING)
      // The small high grille and knob reflect the sides of a deep
      // recess. Bound this provisional sky loss to the rear fittings.
      float fitting = (1.-smoothstep(.39,.47,abs(east-4.78)))
        *smoothstep(2.30,2.48,north)*(1.-smoothstep(2.59,2.62,north))
        *smoothstep(.95,1.12,vPWorld.y)*(1.-smoothstep(2.22,2.45,vPWorld.y));
      pSkyVis *= 1.-.55*highSun*fitting;
    #endif
    float enamel = 1.-smoothstep(.48,.68,material.roughness);
    float hardware = inside * enamel * (lamp + bays);
    #ifdef ELENA_FITTING
      hardware *= 1.-.75*highSun*fitting;
    #endif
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
    #if defined(ELENA_LIME) || defined(ELENA_JAMB)
      // At grazing incidence the canopy lookup stretches into bands on
      // the side returns of the west arch. Blend towards their estimated
      // average sky fraction as the low sun lines up with the passage.
      if (lowSun > 0. && west > -.5 && west < 1.6 && across < 1.38) {
        vec2 crossHall = vec2(-axis.y,axis.x);
        float parallel = 1.-smoothstep(.03,.23,abs(dot(uSunDir.xz,crossHall)));
        float inward = -dot(vPNormal.xz,crossHall)*sign(dot(rel,crossHall));
        float cheek = smoothstep(.34,.72,inward)*smoothstep(.62,.99,across)
          *(1.-smoothstep(1.23,1.38,across))*smoothstep(-.5,-.29,west)
          *(1.-smoothstep(.95,1.6,west))*smoothstep(.98,1.68,vPWorld.y)
          *(1.-smoothstep(3.15,3.4,vPWorld.y));
        gaps = mix(gaps,.38,.86*lowSun*parallel*cheek);
      }
    #endif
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
  #if defined(ELENA_CROSSING) || defined(ELENA_LIME) || defined(ELENA_JAMB)
    // IMG_2520 and 2202. The narrow open court returns more daylight
    // than the recessed sill and the arch facing into the covered hall.
    // Provisional reach from the west opening. Keep the dark iron and
    // the existing canopy variation, contact shadows and tile reflection.
    if (west > -2.15 && west < 9.30 && across < 1.90 && vPWorld.y < 3.55) {
      float highSun = uBounce*smoothstep(.28,.66,uSunDir.y);
      #ifdef ELENA_CROSSING
        // Pale sky cools the fired clay through the opening between
        // the pots. Fade before the garden beyond the private gate.
        float paving = (1.-smoothstep(.006,.035,abs(vPWorld.y-.40)))
          *smoothstep(.74,.96,nWorld.y)*(1.-smoothstep(.30,.99,across));
        float reach = smoothstep(-2.15,.25,west)*(1.-smoothstep(2.55,4.05,west));
        iblIrradiance *= 1.+vec3(.56,.96,1.18)*paving*reach*highSun;
      #else
        float openWall = smoothstep(.51,1.48,vPWorld.y)
          *(1.-smoothstep(2.62,3.55,vPWorld.y))*(1.-smoothstep(1.62,1.90,across));
        float sideLight = smoothstep(.0,1.45,west)*(1.-smoothstep(3.6,4.4,west));
        float rearLight = smoothstep(7.40,8.85,west)*(1.-smoothstep(9.02,9.30,west));
        float frame = (1.-smoothstep(.22,.47,abs(west+.22)))*max(0.,-dot(nWorld.xz,axis));
        float daylight = (.33*sideLight+.69*rearLight)*(1.-abs(nWorld.y));
        iblIrradiance *= 1.+highSun*openWall*(daylight-.24*frame);
      #endif
    }
  #endif
  #ifdef ELENA_JAMB
    // IMG_2456. The south impost projects 60 mm from the painted
    // face. Shade the underside and the joint immediately below it.
    // Keep the narrow relief fixed to the pier as the viewer turns.
    if (east > -.37 && east < -.28 && vPWorld.y < 1.68) {
      float south = dot(rel,vec2(axis.y,-axis.x));
      float pier = smoothstep(1.59,1.61,south)*(1.-smoothstep(1.94,1.96,south));
      float below = 1.67-vPWorld.y;
      float joint = (1.-smoothstep(.0,.074,below))*smoothstep(-.01,.0,below);
      float face = 1.-smoothstep(.003,.018,abs(east+.30));
      float lip = max(-nWorld.y,0.)*(1.-smoothstep(.001,.006,abs(below)));
      iblIrradiance *= 1.-pier*max(.29*joint*face,.39*lip);
    }
  #endif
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
`;function de(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new Jl({...o,clearcoat:1}):new w2(o);return e.shadowSide=ts,e.onBeforeCompile=n=>{if(n.uniforms.uTime=Ee.uTime,n.uniforms.uWind=Ee.uWind,n.uniforms.uSunDir=Ee.uSunDir,n.uniforms.uSunColor=Ee.uSunColor,n.uniforms.uBounce=Ee.uBounce,n.uniforms.uProbeOn=Ee.uProbeOn,n.uniforms.uProbeA=Ee.uProbeA,n.uniforms.uProbeB=Ee.uProbeB,n.uniforms.uProbeC=Ee.uProbeC,n.uniforms.uProbeD=Ee.uProbeD,n.uniforms.uProbeOrigin=Ee.uProbeOrigin,n.uniforms.uProbeSize=Ee.uProbeSize,n.uniforms.uPcss=Ee.uPcss,n.uniforms.uFlash=Ee.uFlash,n.uniforms.uCoverA=Ee.uCoverA,n.uniforms.uCoverB=Ee.uCoverB,n.uniforms.uGroundBounce=Ee.uGroundBounce,n.uniforms.uSkyWarm=Ee.uSkyWarm,t.uniforms)for(const m of Object.keys(t.uniforms))n.uniforms[m]=t.uniforms[m];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${I5}
${t.vertexPars??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vertexBegin??"vPSway = 0.0;"}`).replace("#include <project_vertex>",`#include <project_vertex>
 { vec4 pw = vec4(transformed, 1.0); vec3 pn = objectNormal;
   #ifdef USE_INSTANCING
     pw = instanceMatrix * pw; pn = mat3(instanceMatrix) * pn;
   #endif
   vPWorld = (modelMatrix * pw).xyz; vPNormal = normalize(mat3(modelMatrix) * pn); }
 vPUv = uv; vPSeed = aSeed;
 #ifdef USE_INSTANCING
   ${t.key==="fronds"?"vPSeed = fract((float(gl_InstanceID) + aSeed) * (uv.x>1.5 ? .41421356 : .6180339));":t.key==="leaves"||t.key==="bracts"?"vPSeed = fract((aSeed > 0. ? aSeed - 1. : float(gl_InstanceID)) * 0.6180339);":"vPSeed = fract(float(gl_InstanceID) * 0.6180339 + aSeed);"}
 #endif`),(t.key==="painted"||t.key==="terracotta")&&(n.vertexShader=n.vertexShader.replace("#include <shadowmap_pars_vertex>",`#include <shadowmap_pars_vertex>
uniform vec3 uSunDir;`).replace("#include <shadowmap_vertex>",`#include <shadowmap_vertex>
          if (aSeed == -1.) {
            vPSeed = ${t.key==="terracotta"?"aSeed":"0."};
            #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
              float front = dot(uSunDir.xz,vec2(.51253667,.85866534));
              float amount = smoothstep(.45,.66,min(front,uSunDir.y));
              vec2 xy = (directionalShadowMatrix[0]*worldPosition).xy;
              vDirectionalShadowCoord[0].xy = mix(vDirectionalShadowCoord[0].xy,xy,amount);
            #endif
          }`));const c=t.key==="stucco"||t.key==="stuccoWarm",s=c||t.key==="painted"||t.key==="timberDark"?T5:"";let a=n.fragmentShader;a=a.replace("#include <common>",`#include <common>
${E5}
${s}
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
      #endif`);const h=t.key==="bark"?"ELENA_BARK":t.key==="brass"||t.key==="ironBlack"||t.key==="glass"?"ELENA_FITTING":t.key==="elena-grille-shutter"?"ELENA_SHUTTER":c?"ELENA_LIME":t.key==="painted"?"ELENA_JAMB":t.key==="terracotta"?"ELENA_LANDING":t.key==="timberDark"?"ELENA_RAIL":t.key==="fronds"?"ELENA_YUCCA":t.key==="bracts"?"ELENA_FLOWER":t.key==="leaves"||t.key==="foliagecore"?"ELENA_UNDERPLANT":t.key==="ground"||t.key==="elena-corner-drain"?"ELENA_CROSSING":"",g=(t.key==="painted"||t.key==="ground"||t.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+q5;a=a.replace("#include <lights_fragment_maps>",h?`#define ${h}
`+g:g),a=a.replace("#include <opaque_fragment>",`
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
       ${t.key==="leaves"?`
       if (vPUv.x>1.5) {
         // IMG_3170. A waxy, cupped surface reflects a narrow patch of
         // visible sky even in the shade. Follow its perturbed normal,
         // attenuating the reflection on the sheltered side of the fold.
         vec3 eye=normalize(vViewPosition);
         vec3 ray=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
         float sheen=1.-smoothstep(.28,.62,material.roughness);
         float sky=smoothstep(.68,.98,ray.y);
         float grazing=1.-clamp(dot(eye,normal),0.,1.);
         float coat=(.032+.21*pow(grazing,4.))*sky*sky*sheen;
         reflectedLight.indirectSpecular*=.51;
         reflectedLight.indirectSpecular+=vec3(6.6,7.2,8.1)*coat*ps.ao*uBounce;
         // Low sunlight catches the pale paving along the run. A gloss
         // lobe towards the sky opening stays visible on turned tips.
         float late=1.-smoothstep(.14,.48,uSunDir.y);
         float tip=smoothstep(.29,.92,vPUv.y);
         float flash=smoothstep(.57,.96,ray.y)*sheen*tip;
         // IMG_3170. The gate strip catches only a sliver of the open
         // sky. Break up the broad reflection along the curved margin.
         vec2 delta=vPWorld.xz-vec2(-159.29062,28.30004);
         float across=dot(delta,vec2(-.882531,.470254));
         float gate=1.-smoothstep(.51,.76,abs(across-1.775));
         float fold=abs(vPUv.x-2.5);
         float roll=smoothstep(.22,.47,fold+.076*sin(vPUv.y*8.+vPSeed*9.));
         float aperture=mix(1.,.20+.42*roll+.12*vPSeed,gate);
         reflectedLight.indirectSpecular+=late*uBounce*ps.ao*aperture*
           (vec3(12.,14.,17.)*coat+vec3(1.3,1.08,.78)*flash*flash);
         reflectedLight.directSpecular*=.75;
       } else { reflectedLight.indirectSpecular*=.3; reflectedLight.directSpecular*=.45; }`:t.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${t.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),a=a.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=a},e.customProgramCacheKey=()=>t.key,e}function Xt(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function wn(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function v(t,o,e){return o+(e-o)*t()}function Pe(t,o,e){const[n,c]=Xe(t,o);return new lt(n,e,c)}const Je=t=>[t.x,t.y,t.z];function l0(t,o,e,n,c=n,s=6){const a=e.clone().sub(o).normalize(),h=a.clone().cross(Math.abs(a.y)>.9?new lt(1,0,0):new lt(0,1,0)).normalize(),u=a.clone().cross(h),g=m=>h.clone().multiplyScalar(Math.cos(m*2*Math.PI/s)).addScaledVector(u,Math.sin(m*2*Math.PI/s));for(let m=0;m<s;m++){const p=g(m),l=g(m+1);if(s>=6&&n>=.01)for(const[r,d,f]of[[o,n,-1],[e,c,1]]){const i=Je(a.clone().multiplyScalar(f)),w=t.vertex(Je(r),i,0,0),b=x=>t.vertex(Je(r.clone().addScaledVector(x,d)),i,x.dot(h)*d,x.dot(u)*d);t.tri(w,b(f>0?p:l),b(f>0?l:p))}t.quad(Je(o.clone().addScaledVector(p,n)),Je(o.clone().addScaledVector(l,n)),Je(e.clone().addScaledVector(l,c)),Je(e.clone().addScaledVector(p,c)))}}const En=(t,o,e)=>new lt(o*Math.cos(t),e,o*Math.sin(t));function Fc(t,o,e,n){function c(u,g,m){e(u,g,.005,.0015,3);const p=t()*.5;for(let l=0;l<11;l++){const r=l*2.4+g.x*.9,d=l%2===0||o>=.75,f=.06+t()*.085,i=.023+t()*.025,w=.035+t()*.086,b=.045+t()*.075,x=p+.18*t();d&&n(u.clone().lerp(g,l/10),r,f,i,w,b,x)}if(m&&t()<.34)for(let l=0;l<6;l++)n(g,l*1.047,.044,.03,.055+t()*.029,.025,m)}function s(u,g,m,p,l=0){for(let r=0;r<8;r++){const d=r*2.4+g,f=u.clone().add(En(d,p*.58,m*(.34+t()*.31)));e(u,f,.017,.006,5);for(let i=0;i<5;i++){const w=d+i*.91-1.82,b=f.clone().add(En(w,p*(.34+t()*.45),m*(.08+t()*.35)));c(f,b,l)}}}function a(u,g,m,p){e(u,g,.026,.017),e(g,m,.018,.009);for(let l=0;l<8;l++){const r=m.clone().lerp(g,t()**2),d=r.clone().add(En(2.4*l,.19+t()*.24,t()*.45-.12));e(r,d,.009,.004,4);for(let f=0;f<4;f++)c(d,d.clone().add(En(f*1.57,.12+t()*.15,t()*.43-.22)),p)}}function h(u,g,m){e(u,g,.133,.085,9);for(const p of m)e(g,p,.078,.051,9);for(let p=0;p<13;p++){const l=m[p%m.length],r=l.clone().add(En(p*2.4,.23+t()*.23,.04+t()*.2)),d=r.clone().add(En(p*2.4+.38,.39+t()*.64,.11+t()*.84));e(l,r,.042,.03),e(r,d,.03,.013);for(let f=0;f<12;f++){const i=d.clone().add(En(f*2.4,.52,t()*.83-.31));e(d,i,.014,.004,4);for(let w=0;w<6;w++)c(i,i.clone().add(En(w,.28,t()*.55-.26)),0)}}}return{climber:a,shrub:s,tree:h}}const Wi=new lt(0,1,0),K1=(t,o,e)=>new lt(o*Math.cos(t),e,o*Math.sin(t));function _5(t,o){const e=new hs;e.name="W1-planting";let n=Xt(3090);const c=new Ae,s=new Ae,a=new Ae;function h(i,w,b,x,z,y,S,M=2){const k=K1(w+Math.PI/2,1,0),A=K1(w,b,z);c.seed=S;const I=k.clone().multiplyScalar(8e-4);let T=[i.clone().sub(I),i,i.clone().add(I)];for(let _=1;_<=M;_++){const P=_/M,G=i.clone().addScaledVector(A,P).addScaledVector(Wi,-y*P*P),E=x*(.035+.965*Math.sin(P*Math.PI)**.64),L=G.clone().addScaledVector(Wi,-.24*E),R=[L.clone().addScaledVector(k,-E),G,L.clone().addScaledVector(k,E)];for(let D=0;D<2;D++)c.quadUV(Je(T[D]),Je(R[D]),Je(R[D+1]),Je(T[D+1]),[D/2,(_-1)/M],[D/2,P],[(D+1)/2,P],[(D+1)/2,(_-1)/M]);T=R}}const{climber:u,shrub:g,tree:m}=Fc(()=>n(),o,(i,w,b,x,z)=>{if(l0(s,i,w,Math.max(b,.007),Math.max(x,.0035),z),z===5&&i.y<.69)for(let y=1;y<=6;y++)h(i.clone().lerp(w,y/7),y*2.4+w.z,.118,.052,.095,.064,.29)},(i,w,b,x,z,y,S)=>{const M=S>.7?.93:i.y>1.55?1.57:1.17;h(i,w,b*M,x*M,z,y*M,S)});for(let i=11.82;i<25.6;i+=.245+n()*.1)g(Pe(i,-1.31,.678),i,.59+.19*n(),.22);n=Xt(4094428816);for(const[i,w,b]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const x=Pe(i,-1.76,.67);for(let z=-2;z<=2;z++){const y=x.clone().lerp(Pe(i+z*.38,-1.68,.69+w),.62),S=Pe(i+z*.43,-1.73+n()*.14,.67+w+n()*.37);u(x,y,S,b)}}n=Xt(3092);for(let i=-3;i<=3;i++)u(Pe(28.25,-1.76,.68),Pe(28.25+i*.18,-1.8,1.46),Pe(28.25+i*.41,-1.69,1.87+.17*n()),.91);n=Xt(3685289768);for(const i of[19.13,23.93,24.33]){const w=Pe(i,-1.4,1.43+n()*.35);l0(s,Pe(i+.09,-1.39,.67),w,.038,.023);for(let b=0;b<23;b++)h(w,b*2.4,.3+n()*.25,.078,.26+n()*.48,.14+b*.04,.735,8)}n=Xt(687629809);const p=Pe(7.5,-2.03,2.36);l0(a,Pe(7.26,-1.85,1.37),p,.165,.121,9);for(let i=0;i<17;i++){const w=i*2.4,b=p.clone().add(K1(w,.48,.71-i*.056));l0(s,p,b,.026,.015);for(let x=-8;x<=8;x++)h(b,w+x*.123,.69-.003*x*x,.047,.75-i*.044,.25+n()*.31,.33+n()*.29,4)}n=Xt(2770714907);for(let i=6.57;i<8.82;i+=.31)g(Pe(i,-1.3,1.38),i,.19,.24,.81);n=Xt(724199201);const l=Pe(11.84,-1.65,1.31);l0(a,Pe(11.82,-1.54,.684),l,.14,.109,9);for(let i=0;i<19;i++){const w=i*2.4,b=.63+.15*n(),x=.95-.032*i;let z=l;for(let y=1;y<=20;y++){const S=y/20,M=l.clone().add(K1(w,b*S,x*S-.38*S*S));if(l0(s,z,M,.009,.007,3),y>=3)for(const k of[-1,1])h(M,w+k*1.12,.176*Math.sin(S*2.99),.011,.088,.045,.24);z=M}}n=Xt(1164211280);for(const i of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])g(Pe(i,-1.53,.68),i,(i<14?1.51:.91)+.39*n(),.35,i<13?.81:.91);n=Xt(3090);for(const i of[12.03,12.57,13.07,13.62,14.07])g(Pe(i,-1.43,.68),i,1.39+n()*.38,.29);n=Xt(1925033327);const r=Pe(13.43,2.26,2.57);m(Pe(13.75,2.33,0),r,[Pe(13.04,2.37,3.15),Pe(13.79,2.13,2.96),Pe(13.39,1.76,3.34)]);const d=de({key:"W1-garden",translucency:!0,surface:`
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
}`});d.side=ts;const f=new _e(c.build(),d);f.name="W1-garden",f.castShadow=f.receiveShadow=!0,e.add(f);for(const[i,w,b]of[["W1-bark",s,t.bark],["W1-palmBark",a,t.palmBark]]){const x=new _e(w.build(),b);x.name=i,x.castShadow=x.receiveShadow=!0,e.add(x)}return e.userData.dispose=()=>{e.removeFromParent();for(const i of e.children)i instanceof _e&&i.geometry.dispose();d.dispose()},e}const xc=We(Xe(0,0),[22.77,45.73]),aa=(t,o=0)=>ft(xc,t,-o);function Gn(t,o){const[e,n]=O0(xc,t,o);return[e,-n]}const Dn=t=>.85-.04*Io((t-2)/42,0,1),An=[1.35,2.8],Za=An[0]-.38,bc=t=>{const o=Io((1.56-t)/.56,0,1);return An[0]-(An[0]-Za)*o*o},G2=(t,o)=>oo(t)-.39*Io((o-1)/4.3,0,1);function G5(t,o){const[e,n]=Gn(t,o);if(!(e<-2||e>53||n<-2.4||n>10.5)){if(e>44){const[c,s]=Cc(t,o);if(c>=bc(s)&&c<=An[1]&&s>=1&&s<=5.3)return G2(c,s);if(c<=0&&Math.abs(s)<=1)return Dn(e)}if(n<=1.85||Is(t,o)[0]<=2&&e<2)return Dn(e)}}function D5(t,o){const[e,n]=Gn(t,o);if(e<-1.45||e>53||n<-1.83||n>10.5)return!1;if(e<47.75&&n<1.72)return!0;if(e<2){const[a,h]=Is(t,o);return a<2.35&&Math.abs(h)<.77}if(e<44)return!1;const[c,s]=Cc(t,o);return c<=.05&&Math.abs(s)<.76||c>bc(s)+.2&&c<An[1]-.2&&s>.65&&s<5.05}const gn=.5,Zn=Ys.steps.end+.65;function W5(t,o){const e=[],n=([G,E],L)=>[G,L,E],c=(G,E,L)=>n(ft(t,G,E),L),s=(G,E,L)=>n(ft(o,G,E),L),a=Ys.steps.width/2,h=Ys.steps.risers[0],u=Ys.steps.end,g=Da.planter.ring,m=n(g[5],0),p=n(g[4],0),l=n(g[3],0),r=c(h,-a,0),d=c(u,-a,gn),f=c(Zn,-a,gn),i=c(Zn,a,gn),w=s($e.end,$e.across[1],gn),b=s($e.end,1.05,gn),x=[-139.4,gn,99.8],z=[-141.1,0,99.8],y=c(Zn+1.6,-a,0),S=(G,E,L,R)=>e.push([G,E,L],[G,L,R]);S(r,d,x,m),e.push([m,x,p],[p,x,l]),e.push([l,x,b]),S(d,f,z,x),e.push([f,y,z],[z,b,x]);const M=n(nn(zo,-1),oo(zo)),k=34.18,A=n(nn(k,-1),oo(k)),I=n(nn(k,-1.45),0);e.push([z,M,b],[z,I,M],[M,I,A]),S(l,b,w,s(.62,$e.across[1],0));const T=c(u,a,gn),_=c(Zn,1.6,0);S(d,T,i,f),S(f,i,c(Zn+1.6,a,0),y),S(T,i,_,c(h,a,0)),e.push([i,_,c(Zn+1.6,a,0)]);const P=e.map(([G,E,L])=>{const R=E[0]-G[0],D=E[2]-G[2],j=L[0]-G[0],C=L[2]-G[2],F=R*C-D*j,K=E[1]-G[1],J=L[1]-G[1],at=(D*J-K*C)/F,X=(K*j-R*J)/F,nt=Math.hypot(at,1,X),mt=[at/nt,1/nt,X/nt];return{a:G,b:E,c:L,dx:R,dz:D,ex:j,ez:C,det:F,normal:mt}});return{height(G,E){if(!(G<-146||G>-135||E<87||E>102))for(const{a:L,b:R,c:D,dx:j,dz:C,ex:F,ez:K,det:J}of P){const at=((G-L[0])*K-(E-L[2])*F)/J,X=((E-L[2])*j-(G-L[0])*C)/J;if(at>=-1e-8&&X>=-1e-8&&at+X<=1+1e-8)return(1-at-X)*L[1]+at*R[1]+X*D[1]}},draw(G){for(const{a:E,b:L,c:R,det:D,normal:j}of P){const C=F=>G.vertex(F,j,F[0],F[2]);G.tri(C(E),C(D<0?L:R),C(D<0?R:L))}}}}const Fn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],L5=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],j5=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],R5=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],D2=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],C5=L5;function Li(t){const[o,e,n,c]=ei(t);return(s,a,h=0)=>{if(s<o-h||s>n+h||a<e-h||a>c+h)return!1;if(fo(s,a,t))return!0;if(h>0){for(let u=0,g=t.length-1;u<t.length;g=u++)if(ti(s,a,...t[g],...t[u])<h)return!0}return!1}}function W2(t){const o=t.water,e=L1.area(o.map(([c,s])=>new lo(c,s)));if(!Number.isFinite(e)||!e||o.some(([c,s],a)=>{const[h,u]=o[(a+1)%o.length],[g,m]=o[(a+2)%o.length];return h===c&&u===s||g===c&&m===s}))throw Error("Invalid water outline: "+t.id);const n=e<0?[...o].reverse():o;return{...t,water:n,wet:Li(n),apron:Li(t.deck)}}const C1=W2({id:"north",centre:[-176.66,20.09],water:C5,deck:j5,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Nc=W2({id:"middle",centre:[-128.57,91.95],water:R5,deck:D2,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),F5=C1.wet,N5=Nc.wet;function yc(t,o){return C1.apron(t,o)||Nc.apron(t,o)}function L2(t){function o(n,c){t.beginPath();for(const[s,a]of n)t.lineTo(s,a);t.closePath(),t.fillStyle=c,t.fill()}function e(n,c){t.strokeStyle=c,t.lineWidth=n,t.stroke()}return{draw:o,edge:e}}function B5(t,{deck:o,water:e}){t.save();const{draw:n,edge:c}=L2(t);n(o,"#00ff00"),c(.08,"rgba(0,255,115,0.29)"),n(e,"#ffff00"),c(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let s=0;s<8;s++)c(.72+s*.03,"#00000e");t.restore()}let nr;const j2=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function R2(){if(nr)return nr;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:n,edge:c}=L2(o);for(const[a,h,u,g]of[[0,-189,8,C1],[1024,-141,80,Nc]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,a-h*e,-u*e),o.lineJoin="round",!a){const m=Mr.surfaces.find(p=>p.id==="north-pool-lawn");n(m.outline,"#004000");for(const p of Mr.surfaces)if(p.finish==="crazy-paving"){p.outline&&n(p.outline,"#400000");for(const l of p.lines??[]){o.beginPath();for(const[r,d]of l)o.lineTo(r,d);c(p.width,"#400000")}}}B5(o,g),o.restore()}const s=new j1(t);return s.flipY=!1,s.generateMipmaps=!1,s.minFilter=E1,nr=s,s}const[ar,ji]=To.gateway.points,p1=We(To.lane.from,[To.lane.to[0]-To.lane.from[0],To.lane.to[1]-To.lane.from[1]]),S1=We(ar,[ji[0]-ar[0],ji[1]-ar[1]]),C2=-O0(S1,p1.ox,p1.oz)[1]/(S1.cx*p1.ax+S1.cz*p1.az),W0=We(ft(p1,C2,0),[S1.cx,S1.cz]),we=We(Do.foot,[Do.toward[0]-Do.foot[0],Do.toward[1]-Do.foot[1]]),Ce=.6,Jo=Do.end,as=Do.risers,{foot:cr,toward:Ri}=Ys.steps,F1=We(cr,[Ri[0]-cr[0],Ri[1]-cr[1]]),Po=We(Bn.axis.origin,Bn.axis.along),ai={id:"elena-south",name:"Calle Elena (south)",pts:[Bn.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Es=We($e.foot,[$e.toward[0]-$e.foot[0],$e.toward[1]-$e.foot[1]]),F2=W5(F1,Es),ci=15.8,Ya=[-154.45,99.4],Mc=ft(Es,ci,0),uo=We(Ya,[Mc[0]-Ya[0],Mc[1]-Ya[1]]),bs=Math.hypot(Mc[0]-Ya[0],Mc[1]-Ya[1]),N2={id:"eva-west",name:"Calle Eva",pts:[ai.pts[3],$e.foot,ft(Es,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},B2={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],Ya],hw:.85,front:2.3,walk:[0,99],kind:2},Ds=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[To.lane.from,To.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},ai,B2,N2],E0=We(wo.frame.origin,wo.frame.along),ws=wo.frame.length,se=wo.frame.halfWidth,U0=wo.level.rise,an=U0+2.65,Gs=.087,Xa=.94,va=.94,Ja=wo.doors.map(t=>{const o=Math.max(t.along,wo.level.rampLength+va+.26+t.width/2),e=t.width/2+.26+va/2;return{...t,along:o,bays:[o-e,o+e]}});function Gr(t,o,e=0){return Math.abs(o)<=se+Xa-e&&Ja.some(n=>n.side*o>0&&n.bays.some(c=>Math.abs(c-t)<va/2-e))}const Z1=i1.points.map(([t,o])=>O0(E0,t,o)),ho={a0:ws,a1:(Z1[0][0]+Z1[1][0])/2,hw:Math.abs(Z1[0][1]-Z1[1][1])/2},V5={a0:-1.6},Wo={a0:ho.a1,a1:ho.a1+5,hw:1.7,path:.95},yo=We([-170.75,68.45],[.3,.954]),_s=1.15,ns=7.4,eo=1.45,Rs=Ce+2.85,Dr=[-176.66,20.09],Wr=[-128.57,91.95],$5=-.16,Le={x0:-185,x1:-168.3,z0:10.6,z1:29.4},ss=[{id:"walk-apron",f:E0,a0:V5.a0,a1:.02,c0:-se,c1:se,kind:1,y:0},{id:"walkway",f:E0,a0:0,a1:ws,c0:-se,c1:se,kind:2,y:U0},{id:"walk-court",f:E0,a0:ho.a0,a1:ho.a1,c0:-ho.hw,c1:ho.hw,kind:2,y:U0},{id:"miguel",f:yo,a0:0,a1:ns,c0:-eo,c1:eo,kind:2,y:Ce},{id:"junction",f:We([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:E0,a0:Wo.a0,a1:Wo.a1-.5,c0:-.95,c1:Wo.path,kind:1,y:U0},{id:"miguel-return",f:uo,a0:-.25,a1:bs,c0:-1.27,c1:1.27,kind:2,y:Ce}];function U5(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:n,risers:c}=wo.level;return o>e[0]?Math.min(1,t/n)*U0:U0*c.filter(s=>t>=s).length/c.length}function O5(t,o){return t<0?0:t>=$e.end?.5+(Ce-.5)*Math.min(1,(t-$e.end)/(ci-$e.end)):o>=$e.across[0]&&o<=$e.across[1]?.5*$e.risers.filter(e=>t>=e).length/$e.risers.length:.5*t/$e.end}function V2(t,o){const e=D3(t,o);if(e!==void 0)return e;const n=w3(t,o);if(n!==void 0)return n;const c=C3(t,o);if(c!==void 0)return c;const s=G5(t,o);if(s!==void 0)return s;const[a,h]=O0(E0,t,o);if(a>=0&&a<=ws&&Math.abs(h)<=se)return U5(a,h);if(Gr(a,h))return U0+Gs;if(a>ws&&a<=ho.a1&&Math.abs(h)<=ho.hw||a>ho.a1&&a<=Wo.a1+.3&&Math.abs(h)<=Wo.hw+.3)return U0;const[u,g]=O0(F1,t,o);if(u>=0&&u<=Ys.steps.end&&Math.abs(g)<=Ys.steps.width/2)return gn*Ys.steps.risers.filter(x=>u>=x).length/Ys.steps.count;const m=F2.height(t,o);if(m!==void 0)return m;const[p,l]=O0(we,t,o);if(p>0&&Math.abs(l)<2.2)return p>=Jo?Ce:l>=Do.across[0]?Ce*as.filter(x=>p>=x).length/as.length:Ce*p/Jo;const[r,d]=O0(Es,t,o);if(r>=0&&r<ci+1.1&&Math.abs(d)<1.1)return O5(r,d);const[f,i]=O0(uo,t,o);if(f>-.5&&f<=bs&&Math.abs(i)<1.4)return Ce;const[w,b]=O0(yo,t,o);return w>-1&&w<ns+1&&Math.abs(b)<2||Nn(B2,t,o).d<2?Ce:0}function Nn(t,o,e){let n={d:1/0,s:0,side:0},c=0;for(let s=0;s+1<t.pts.length;s++){const a=t.pts[s],h=t.pts[s+1],u=h[0]-a[0],g=h[1]-a[1],m=Math.hypot(u,g);let p=((o-a[0])*u+(e-a[1])*g)/(m*m);p=Math.max(0,Math.min(1,p));const l=a[0]+u*p,r=a[1]+g*p,d=Math.hypot(o-l,e-r);d<n.d&&(n={d,s:c+p*m,side:Math.sign(u*(e-a[1])-g*(o-a[0]))}),c+=m}return n}function vs(t,o,e,n=0){const[c,s]=O0(t.f,o,e);return c>=t.a0-n&&c<=t.a1+n&&s>=t.c0-n&&s<=t.c1+n}function Ve(t,o,e,n,c){return[ft(t,o,n),ft(t,e,n),ft(t,e,c),ft(t,o,c)]}function H5(t,o){const e=[];for(let n=0;n+1<t.pts.length;n++){const c=t.pts[n],s=t.pts[n+1],a=s[0]-c[0],h=s[1]-c[1],u=Math.hypot(a,h),g=a/u,m=h/u,p=-m*o,l=g*o,r=.02;if(e.push([[c[0]-g*r+p,c[1]-m*r+l],[s[0]+g*r+p,s[1]+m*r+l],[s[0]+g*r-p,s[1]+m*r-l],[c[0]-g*r-p,c[1]-m*r-l]]),n>0){const d=[];for(let f=0;f<16;f++){const i=f/16*Math.PI*2;d.push([c[0]+Math.cos(i)*o,c[1]+Math.sin(i)*o])}e.push(d)}}return e}function Qo(t,o,e,n){const c=o.map(([s,a,h])=>[s,n??a-e,h]);if(c.some((s,a)=>!(s[1]<o[a][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(c[3],c[2],c[1],c[0]);for(let s=0;s<4;s++){const a=(s+1)%4;t.quad(c[s],c[a],o[a],o[s])}}function Qa(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let p=1;p<=e;p++){const l=o[p-1],r=o[p];for(let d=0;d<4;d++){const f=(d+1)%4;t.quad(l[d],l[f],r[f],r[d])}}const[n,c,s,a]=o[0];t.quad(a,s,c,n);const[h,u,g,m]=o[e];t.quad(h,u,g,m)}function _1(t,o){Qa(t,o.map(({left:e,right:n,base:c,top:s})=>{if(!(s>c)||e[0]===n[0]&&e[1]===n[1])throw Error("Wall needs positive height and width");return[[e[0],c,e[1]],[e[0],s,e[1]],[n[0],s,n[1]],[n[0],c,n[1]]]}))}function Lr(t,o,e,n,c,s=[]){if(!(n>e))throw Error("Wall needs positive thickness");const a=[c,...s].map((p,l)=>{const r=p[0],d=p.at(-1);d&&r[0]===d[0]&&r[1]===d[1]&&(p=p.slice(0,-1));const f=rs(p);if(!f)throw Error("Empty wall contour");return f>0==(l===0)?p:[...p].reverse()}),h=([p,l],r)=>{const[d,f]=ft(o,p,r);return[d,l,f]},u=a.map(p=>p.map(([l,r])=>new lo(l,r))),g=L1.triangulateShape(u[0],u.slice(1)),m=a.flat();for(const p of[-1,1]){const l=t.vertexCount,r=[o.cx*p,0,o.cz*p];for(const d of m)t.vertex(h(d,p<0?e:n),r,...d);for(const[d,f,i]of g)p>0?t.tri(l+d,l+f,l+i):t.tri(l+d,l+i,l+f)}for(const p of a)p.forEach((l,r)=>{const d=p[(r+1)%p.length];t.quad(h(l,e),h(d,e),h(d,n),h(l,n))})}const Y5=()=>de({key:"eva-mat",surface:`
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
}`}),X5=()=>de({key:"eva-cover",surface:`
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
}`});function $2(t,o,e){const n=Xt(2708),c=t(de({key:"eva-leaf",params:{side:ts},translucency:!0,surface:`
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
}`})),s=t(o.bark),a=new lt(0,1,0),h=k=>k.toArray();function u(k,A,I,T=I*.65){T=Math.max(T,.0035);const _=A.clone().sub(k).normalize(),P=_.clone().cross(Math.abs(_.y)>.96?new lt(1,0,0):a).normalize(),G=_.clone().cross(P),E=I>.036?8:3;let L=k.clone().addScaledVector(P,I),R=A.clone().addScaledVector(P,T);for(let D=1;D<=E;D++){const j=Math.PI*2*D/E,C=P.clone().multiplyScalar(Math.cos(j)).addScaledVector(G,Math.sin(j)),F=k.clone().addScaledVector(C,I),K=A.clone().addScaledVector(C,T);s.quad(h(L),h(F),h(K),h(R)),I>.024&&(s.quad(h(k),h(F),h(F),h(L)),s.quad(h(A),h(R),h(R),h(K))),L=F,R=K}}function g(k,A,I,T,_,P=0,G=n,E=1){if(I<.001)return;const L=Math.cos(A),R=Math.sin(A),D=k.clone().add(new lt(L*I,T,R*I*E)),j=k.clone().lerp(D,.49);j.y+=I*.21,c.seed=P+G();for(const C of[-1,1]){const F=j.clone().add(new lt(R*_*C,-_*.38,-L*_*C*E)),K=k.clone().lerp(D,.81).add(new lt(R*_*C*.66,I*.08,-L*_*C*E*.66));c.quadUV(h(k),h(F),h(K),h(D),[.5,0],[.5+C*.5,.48],[.5+C*.33,.81],[.5,1])}}function m(k,A,I,T=0,_=1){const P=n()*6;for(let G=0;G<I;G++){const E=A*(.51+.6*n());g(k,P+G*2.4,E,E*(n()*1.9-.96),E*(T?.43:.24),T,n,_)}}function p(k,A,I,T,_=0){const P=s.idx.length,G=c.idx.length;for(let E=0;E<T*(.55+e*.45);E++){const L=E*2.4,R=I*Math.sqrt(n()),D=k.clone().add(new lt(Math.cos(L)*R,A*(.5+n()*.51),Math.sin(L)*R));u(k,D,.009,.003);for(let j=1;j<=3;j++)m(k.clone().lerp(D,j/3),.089+I*.13,6);_&&n()<.23&&m(D,.048,7,_)}k.x>Za-I-.12&&k.x<An[1]+I+.12&&k.z>1&&(s.idx.length=P,c.idx.length=G)}for(const[k,A]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let I=k;I<A;I+=.14)p(new lt(I,oo(I)+.05,1.31),.35+n()*.059,.137,9);for(let I=k+.51;I<A;I+=1.26+n()*.75)p(new lt(I,oo(I)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[k,A]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let I=k;I<A;I+=.26)p(new lt(I,k>32?.66:oo(k)+.26,k>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function l(k,A,I,T,_){const P=k.clone().add(new lt(Math.cos(A)*I,I*(.31+n()),Math.sin(A)*I));if(k.x<22?(T===3&&(P.y+=.76*I),P.z=Math.max(-1.24,Math.min(P.y<2.98?-.99:.72,P.z))):P.z=Math.max(-3.19,Math.min(-2.28,P.z)),_>.035){const G=k.clone().lerp(P,.43);G.y-=.09*I,G.x+=.11*I*Math.sin(A),u(k,G,_,_*.83),u(G,P,_*.83,_*.64)}else u(k,P,_,_*.64);if(T)for(let G=0;G<3;G++)l(P,A+G*2.1+n(),I*.66,T-1,_*.56);else{const G=k.x<22?.315:.263;for(let E=0;E<4;E++)m(k.clone().lerp(P,.25*(E+1)),G,9)}}const r=new lt(31.47,.82,-3.05),d=t(o.pot);for(let k=0;k<20;k++){const A=(I,T,_)=>[r.x+Math.cos(I*Math.PI/10)*T,_,r.z+Math.sin(I*Math.PI/10)*T];d.quad(A(k,.18,.82),A(k,.265,1.24),A(k+1,.265,1.24),A(k+1,.18,.82)),d.quad(A(k,.27,1.19),A(k,.27,1.26),A(k+1,.27,1.26),A(k+1,.27,1.19)),t(o.soil).quad(A(k,0,1.24),A(k+1,.27,1.24),A(k+1,.27,1.24),A(k,.27,1.24))}const f=new lt(31.31,2.14,-2.91);u(r,f,.042);for(let k=0;k<8;k++)l(f,k*2.4,.23+.03*k,1,.018);p(new lt(31.47,1.21,-3.05),.32,.21,14);const i=new lt(17.34,.87,-1.31),w=new lt(17.04,2.73,-1.03),b=new lt(17.37,1.63,-1.26),x=[[i,.135],[i.clone().lerp(b,.68),.111],[b,.11],[b.clone().lerp(w,.22),.099],[w,.078]];for(let k=0;k<12;k++){let A=function(I,T){const[_,P]=x[I],G=T*Math.PI/6;return h(_.clone().add(new lt(Math.cos(G)*P,0,Math.sin(G)*P)))};for(let I=1;I<x.length;I++)s.quad(A(I-1,k),A(I,k),A(I,k+1),A(I-1,k+1));s.quad(h(w),A(4,k+1),A(4,k+1),A(4,k))}for(const k of[-1,1]){const A=b.clone().lerp(w,k<0?.39:.68),I=A.clone().add(new lt(k*.24,.32,.055)),T=I.clone().add(new lt(k*.46,.43,.19));u(A,I,.069,.054),u(I,T,.057,.039),l(T,k<0?2.7:.31,.58,2,.039)}for(let k=0;k<12;k++)l(w,k*2.4,.32+n()*.2,2,.028);for(let k=0;k<6;k++)l(w,k*1.04,.73+n()*.36,3,.081);for(let k=0;k<5;k++){const A=new lt(8.97+n()*.77,.83,-2.98+n()*.5),I=A.clone().add(new lt(n()*.48-.24,1.1+n(),n()*.54-.27));u(A,I,.094,.063);for(let T=0;T<9;T++){const _=.5+k*.82+T*Math.PI+.24*n(),P=I.clone().add(new lt(Math.cos(_)*n()*.83,.32+n()*.76,Math.sin(_)*n()*.87));u(I,P,.03,.015);const G=.29+n()*.73,E=.53+n()*.91,L=.213+n()*.14;c.seed=.18+n()*.77;const R=Math.cos(_),D=Math.sin(_);for(const j of[-1,1]){let C=P,F=P.clone().add(new lt(D*.005*j,0,-R*.005*j));for(let K=1;K<=9;K++){const J=K/9,at=L*Math.pow(Math.sin(Math.PI*J),.56),X=.24*Math.sin(J*Math.PI),nt=P.clone().add(new lt(R*G*J,E*J+X,D*G*J)),mt=nt.clone().add(new lt(D*at*j,-at*(.35+.27*Math.sin(J*11+k)),-R*at*j)),Dt=(K-1)/9;if(K===1||K===9||(T+3*k+K*2+j)%13!==0)c.quadUV(h(C),h(nt),h(mt),h(F),[.5,Dt],[.5,J],[.5+.5*j,J],[.5+.5*j,Dt]);else{const $t=F.clone().lerp(mt,.8);c.quadUV(h(C),h(nt),h($t),h(F),[.5,Dt],[.5,J],[.5+.5*j,J],[.5+.5*j,Dt])}C=nt,F=mt}}}}const z=Xt(2706);function y(k){let A=k;const I=3+Math.floor(z()*5);for(let T=0;T<I;T++){const _=A.clone().add(new lt(z()*.13-.065,-.108,-.027));u(A,_,.008,.006);for(let P=0;P<6;P++){const G=.086+z()*.105;g(_,P*2.4+T,G,G*(z()-.72),G*.32,0,z)}A=_}}function S(k,A,I,T,_=1){const P=(E,L,R,D=0)=>m(E,L,R,D,_),G=k.clone().lerp(A,.68);k.x>33&&G.set(34.25,2.98,-2.12),G.x-=.16,u(k,G,.032),u(G,A,.024);for(let E=0;E<6;E++){const L=.28+.12*E,R=k.clone().lerp(G,L),D=E%2?1:-1,j=R.clone().add(new lt((.09+n()*.21)*D,.21+n()*.19,(k.z>0?-.06:.06)*_));for(let C=1;C<=3;C++){const F=R.clone().lerp(j,C/4),K=F.clone().add(new lt(D*(.06+.17*n()),n()*.29-.095,(k.z>0?-1:1)*.085*_));u(F,K,.005,.002),P(K,.165,6),T&&E>2&&n()<.42&&P(K,.065,6,T)}u(R,j,.009),P(j,.177,9),P(R,.126,6)}for(const E of[-1,1]){let L=A;for(let R=1;R<=12;R++){const D=A.clone().addScaledVector(I,R*E/12);D.y+=.13*Math.sin(R*.75)+.16*Math.sin(R*.49+k.x)-.095*n(),u(L,D,.014),D.z>3&&D.x>7.45&&D.x<14.2&&R%2===0&&y(D);for(let j=0;j<6;j++){const C=D.clone().add(new lt(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*_));u(D,C,.004),P(C,.194,8),P(D.clone().lerp(C,.49),.154,5),T&&n()<.71&&P(C,.099,9,T)}L=D}}}for(const[k,A,I]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])S(new lt(k,oo(k),A),new lt(k,oo(k)+2.06,A-.04),new lt(k===16.63?1.34:k===22?1.02:1.81,0,0),I);S(new lt(27.6,.94,.94),new lt(27.6,2.78,.935),new lt(.78,0,0),1,.165),S(new lt(28.87,.86,-1.22),new lt(28.68,3.68,-1.19),new lt(1.49,0,0),1),S(new lt(33.73,.66,-2.05),new lt(34.33,3.38,-.89),new lt(0,0,1.32),1),S(new lt(11.27,.77,-5.43),new lt(11.24,2.67,-4.58),new lt(0,0,1.68),1),S(new lt(24.05,.63,1.69),new lt(24.09,2.74,2.16),new lt(0,0,.94),1);for(let k=32.2;k<34.1;k+=.13){const A=new lt(k,.68,-2.03);for(let I=0;I<13;I++)g(A,I*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let k=16.58;k<20.63;k+=.3){const A=new lt(k,oo(16.3)+.295,-1.13);for(let I=0;I<9;I++)g(A,I*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const k of[18.52,20.86]){const A=new lt(k,.65,4.1);u(A,A.clone().addScaledVector(a,2.54),.048);for(let I=0;I<10;I++)p(A.clone().addScaledVector(a,.236*I),.36,I>7?.12:.23,13)}const M=new lt(17.86,3.17,3.82);u(new lt(18,.65,3.82),M,.103,.082);for(let k=0;k<14;k++){const A=k*2.4,I=Math.cos(A),T=Math.sin(A);let _=M;for(let P=1;P<=17;P++){const G=P/17,E=M.clone().add(new lt(I*G*1.43,2.37*G-(1.1+k*.128)*G*G,T*G*1.43));u(_,E,.013*(1-G*.8));for(const L of[-1,1])g(E,A+L*1.24,.38*Math.sin(Math.PI*G)+.04,-.215*G,.032);_=E}}for(const k of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])p(new lt(k,oo(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const k of[5.81,7.19,18.76,20.64])for(let A=0;A<5;A++)p(new lt(k,oo(k)+.05,1.47+A*.125),.25+n()*.13,.092,7)}const K5=`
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
`,[Z5,J1]=Oa,J5=`
  vec2 offsetMP=wp.xz-vec2(${p0(_n.ox)},${p0(_n.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${p0(_n.ax)},${p0(_n.az)})),
               dot(offsetMP,vec2(${p0(_n.cx)},${p0(_n.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${p0(Na.paving.along[0])} && mp.x<${p0(Oa[0].a)} &&
       mp.y>=${p0(Na.paving.across[0])} && mp.y<=${p0(Na.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Oa.map(({a:t,b:o,l:e,r:n,t:c,s})=>`
    if(mp.x>=${p0(t)} && mp.x<${p0(o)}) bounds=mix(vec2(${p0(e)},${p0(c)}),vec2(${p0(n)},${p0(s)}),(mp.x-${p0(t)})/${p0(o-t)});`).join("")}
    bool apron=mp.x>=${p0(or.along[0])} && mp.x<${p0(or.along[1])} && mp.y<${p0(or.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${p0(Tr.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${p0(J1.a)} && mp.x<${p0(J1.b)})
        right=mix(${p0(Z5.s)},right,smoothstep(${p0(J1.a)},${p0(J1.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${p0(Tr.columns)}*pitch/(right-bounds.x),mp.x-${p0(Oa[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function rr(t){return t.slice(1).reduce((o,[e,n],c)=>{const[s,a]=t[c];return`(${o} + ${p0(+(e-s).toFixed(4))} * westRamp(${p0(a)},${p0(n)},p.y))`},p0(t[0][0]))}const k1=Gc.terraces.find(t=>t.id==="north-pool-west-terrace").outline.slice(0,10),U2=Mr.surfaces.find(t=>t.id==="north-pool-lawn-path"),Q5=U2.lines[0].slice(7,17),ir=k1.slice(1).map(([t,o],e)=>{const n=t-k1[e][0],c=o-k1[e][1],s=Math.hypot(n,c);return[-c/s,n/s]}),th=k1.map(([t,o],e)=>{const[n,c]=ir[Math.max(0,e-1)],[s,a]=ir[Math.min(e,ir.length-1)],h=U2.width/(1+n*s+c*a);return[t+h*(n+s),o+h*(c+a)]}),eh=new cs(E0.ox,E0.oz,E0.ax,E0.az),O2=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Ci(t=new P0(1,1,1),o="stucco"){return de({key:o,uniforms:{uTint:{value:t},uWalkF:{value:eh},uStains:Ee.uStains},surface:O2+`
uniform vec3 uTint;
uniform vec4 uWalkF;
uniform vec4 uStains[24];
// Three registry faces of 6265401UF1366N_part3 across the lawn.
// Reject returns and the reverse side so the lane keeps its own finish.
bool poolEastFace(vec2 p,vec2 n,vec2 a,vec2 b){
  vec2 d = normalize(b-a), front = vec2(d.y,-d.x);
  float u = dot(p-a,d);
  return dot(n,front)>.999 && abs(dot(p-a,front))<.012 && u>=-.001 && u<=length(b-a)+.001;
}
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
  // IMG_2204/2205. The grey and striped shades anchor the same line
  // of limewashed homes about 18 m from the fork, along the gate axis.
  // Include stepped returns and the western patios. The splash, crevice
  // and measured fixing traces remain independent of generic weathering.
  vec2 poolAxis = normalize(vec2(19.67,33.76));
  vec2 fromFork = wp.xz-vec2(-164.75,18.93);
  float alongPool = dot(fromFork,poolAxis);
  float crossPool = dot(fromFork,vec2(-poolAxis.y,poolAxis.x));
  float poolFront = smoothstep(-24.,-21.,alongPool)*(1.-smoothstep(-13.,-9.,alongPool))
    * smoothstep(-8.,-4.,crossPool)*(1.-smoothstep(22.,26.,crossPool));
  float poolWest = smoothstep(18.,21.,crossPool)*(1.-smoothstep(25.,28.,crossPool))
    * smoothstep(-21.,-17.,alongPool)*(1.-smoothstep(3.,7.,alongPool));
  poolFront = max(poolFront,poolWest);
  foot *= 1.-.73*poolFront;
  tide *= 1.-.79*poolFront;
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
  // Neither generic sill height follows the stepped pool frontage.
  // The gate returns in 3169 lack the repeated generic sill streaks.
  float gateWall=smoothstep(1.,4.,alongPool)*(1.-smoothstep(11.,13.,alongPool))
    *smoothstep(-10.,-7.,crossPool)*(1.-smoothstep(14.,18.,crossPool));
  drip *= (1.-poolFront)*(1.-.94*gateWall);
  // IMG_3169/3170. The opposite white walls have no continuous row
  // of runoff marks at 0.82 or 3.50 m. Retain measured fixing stains.
  if (wp.x> -161. && wp.x< -151. && wp.z>8. && wp.z<24. && wn.x<-.8 &&
      (poolEastFace(wp.xz,wn.xz,vec2(-156.05,16.44),vec2(-160.67,8.75)) ||
       poolEastFace(wp.xz,wn.xz,vec2(-154.74,20.31),vec2(-156.79,16.88)) ||
       poolEastFace(wp.xz,wn.xz,vec2(-151.61,23.59),vec2(-153.87,19.79))))
    drip = 0.;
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
  // North Pool westSouth. The generic two sill levels start bands
  // across blank limewash on 6165501UF1366N_part2 edge 10. Keep the
  // positioned uStains above, the surface grain and the damp at grade.
  if (drip > 0. && poolEastFace(wp.xz,wn.xz,vec2(-194.47,24.95),vec2(-189.97,32.55)))
    drip = 0.;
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
}`})}const H2=`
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
  // IMG_2286/2328. Coarser mineral deposits survive at walking
  // distance. Keep them continuous on the face and the vertical lip.
  float deposit = smoothstep(.47,.8,.72*wash+.28*strokes)
                  *(1.-smoothstep(.025,.085,fw));
  vec3 render = mix(vec3(.75,.635,.50),vec3(.46,.365,.265),deposit);
  s.albedo = mix(render,vec3(.94,.88,.76),crest);
  s.albedo *= max(.18,min(1.07,.84+.32*strokes+.33*grit-scuff));
  s.rough = .87-.09*crest+.06*scuff;
  s.height = .0014*wash+.0011*strokes+.0013*grit-.001*scuff;
  return s;
}
`;function oh(){const{risers:t,stepAcross:o}=wo.level;return de({key:"painted",surface:O2+H2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${p0(we.ax)},${p0(we.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${p0(we.ox)},${p0(we.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${p0(as[0])} : (course < 1.5 ? ${p0(as[1])} : ${p0(as[2])});
    float above = wp.y-.2*course;
    if (abs(dot(delta,uphill)-station) < .001 && crossStep > .019 && crossStep < .781 && above < .157)
      return risePlaster(crossStep,above,course+1.,facePixel);
  }
  PS s = newPS();
  vec2 q = wallUV(wp, wn);
  // IMG_2196/2327. Unwrap the foot of the riser in metres. Projecting
  // world coordinates against a rotating normal stretches the plaster
  // grain hundreds of times over a short curve.
  bool lowerTurn=false;
  if (wp.y >= 0. && wp.y < .13001 && abs(wn.y)<.1 && abs(wp.x+153.675)<1.5) {
    vec2 delta=wp.xz-vec2(-153.675,55.486);
    vec2 alongDoor=vec2(-.85866534,.51253667);
    float along=dot(delta,alongDoor), depth=dot(delta,vec2(-alongDoor.y,alongDoor.x));
    vec2 arc=vec2(abs(along)-.48,-.92-depth);
    lowerTurn=abs(along)<.601 && depth<-.709 && depth> -1.041
      && (abs(depth+1.04)<.001 || (abs(abs(along)-.60)<.001 && along*dot(wn.xz,alongDoor)>.59)
          || (arc.x>=0. && arc.y>=0. && abs(length(arc)-.12)<.001));
    if(lowerTurn){
      float u=abs(along);
      if(arc.x>0.) u=.48+.12*atan(arc.x,max(1e-6,arc.y))+max(0.,-arc.y);
      q=vec2(sign(along)*u,wp.y);
    }
  }
  float n = fbm2(q * 3.0);
  float scuff = smoothstep(0.62, 0.8, fbm2(q * 7.0 + 4.0));
  vec3 c = vec3(0.82, 0.81, 0.78) * (0.95 + 0.07 * n);
  c = mix(c, vec3(0.5, 0.46, 0.42), scuff * 0.35);
  // IMG_3170. Continuous world-space limewash across the short
  // facets of the curved planter, with ochre splash at the foot.
  bool riser=abs(vPSeed-3171.)<.01;
  if (abs(vPSeed-3170.)<.01 || riser) {
    float foot=riser ? mod(wp.y+.006,.15)-.006 : wp.y;
    float wash=vnoise(wp*8.);
    float dash=vnoise(wp*42.)-.5;
    float grit=(vnoise(wp*137.)-.5)*(1.-smoothstep(.004,.015,facePixel));
    float under=riser ? 1.-smoothstep(.028,.058,.15-foot) : 0.;
    float base=1.-smoothstep(.003,.035+.12*wash+.017*dash,foot);
    float pit=smoothstep(.24,.48,dash+.61*grit+.16*base);
    float grime=base*(.36+.58*dash+.44*grit)+.29*pit;
    if(!riser) {
      float rim=smoothstep(.34,.46,foot)*(1.-smoothstep(.462,.47,foot));
      grime+=rim*(.12+.24*wash)*(.56+.88*dash);
    }
    s.albedo=vec3(.86,.835,.79)*(.96+.11*wash+.10*dash+.16*grit)
             *(1.-vec3(.58,.73,.88)*grime);
    s.height=.0012*wash+.0014*dash+.0007*grit-.0014*pit;
    s.ao=(1.-.47*under)*(.65+.35*smoothstep(.003,.046,foot));
    s.rough=.85+.12*pit;
    return s;
  }
  float foot = 1.0 - smoothstep(0.0, 0.08, wp.y);
  c = mix(c, c * vec3(0.7, 0.66, 0.6), foot * 0.6);
  s.albedo = c;
  s.rough = 0.72;
  s.height = vnoise2(q * 30.0) * 0.0008 + n * 0.001;

  // IMG_2800, 2967 and reverse IMG_2197. Both corner rims see the
  // open crossing after the lane's plaster return falls away. Match
  // the actual bed frame and fade back into the narrow shaded arms.
  if (abs(vPSeed-2800.)<.01 || abs(vPSeed-2197.)<.01) {
    bool fan = vPSeed>2500.;
    vec2 axis = normalize(vec2(19.67,33.76));
    vec2 rel = wp.xz-vec2(-145.08,52.69);
    float west = dot(rel,vec2(-axis.y,axis.x));
    float north = -dot(rel,axis)+.0101*west;
    vec2 arm = vec2(north,abs(west))-.742;
    // Roll off as the normal north-lane fill resumes (stations 38–35).
    float lane = smoothstep(.36,3.36,arm.x);
    float open = (1.-lane)/(1.+2.6*lane)*(1.-smoothstep(1.45,5.6,arm.y));
    if (!fan) open = 1.-smoothstep(.10,.90,max(arm.x,arm.y));
    float height = fan ? .50 : .208;
    float top = max(0.,wn.y);
    float outside = 1.-smoothstep(.005,.12,min(arm.x,arm.y));
    float sky = mix(.14+.86*outside,.36,top)*open;
    float midday = smoothstep(.12,.63,uSunDir.y);
    float fill = uBounce*sky*(.21+4.39*midday)*smoothstep(.002,.095,wp.y);
    s.ao += fill;
    // Soft lime arris, irregular splash line and the fine split visible
    // on the Elena face below the palms. Sizes and wear provisional.
    float roll = 1.-smoothstep(0.,.024,top>.5 ? min(arm.x,arm.y) : height-wp.y);
    float grain = (vnoise2(q*59.)-.5)*(1.-smoothstep(.006,.017,facePixel));
    float wash = vnoise2(q*9.);
    float mark = 1.-smoothstep(.007,.044+.042*wash+.015*grain,wp.y);
    float crack = arm.x-.64-.026*wp.y-.018*(wash-.5)-.007*grain;
    float width = max(.002,facePixel);
    float split = clamp(min(.0025,.5*width+.00125-abs(crack))/width,0.,1.);
    split *= fan && arm.y<.004 ? 1.-smoothstep(.45,.5,wp.y) : 0.;
    s.albedo *= (1.+.064*roll+.10*grain+.065*(wash-.5)-.49*split)
      *(1.-vec3(.14,.21,.29)*mark);
    s.height += .0014*grain+.0012*wash-.0012*split;
    s.rough = .83+.08*grain;
  }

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

  vec2 axis = vec2(${p0(E0.ax)},${p0(E0.az)});
  vec2 rel = wp.xz - vec2(${p0(E0.ox)},${p0(E0.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  // IMG_2974, 2456. The north pier shields the backing wall. Return
  // daylight to the narrow street face and leave the reveal in shade.
  // Follow the existing stepped cast and curved lining in elenaRepairs.
  if (along>-.345 && along<.36 && across>1. && across<1.977 && wp.y<2.96) {
    float front = -dot(wn.xz,axis);
    float inner = -dot(wn.xz,vec2(-axis.y,axis.x));
    float fade = 1.-smoothstep(2.34,2.96,wp.y);
    float radius = length(vec2(across,max(0.,wp.y-1.72)));
    if (along>.016 && abs(across-1.65)<.001 && inner>.999) {
      // Provisional occlusion behind the 70 mm return. The higher
      // plinth projects another 45 mm over the existing floor shade.
      float recess = 1.-smoothstep(.02,.36,along);
      s.ao *= 1.-fade*recess*mix(.34,.62,smoothstep(.37,.61,wp.y));
    } else if (along<.044 && radius>1.526
        && (wp.y>.203 || across<1.82 || (abs(along+.321)<.001 && front>.999))) {
      // At grade select the outer face of the foot past the planter
      // joint, leaving the adjoining 201 mm kerb alone.
      float sky = uBounce*(.15+.85*smoothstep(.12,.63,uSunDir.y));
      float street = smoothstep(.66,.98,front);
      float reveal = max(0.,inner);
      float ledge = smoothstep(.60,.98,wn.y);
      // The 53 mm impost and lower plaster bead catch light only
      // along the lip. Feather contact shade down the receiving face.
      float below = 1.681-wp.y;
      float bead = .89-wp.y;
      float shade = (below>0. ? .60*exp(-below/.037) : 0.)
                  + (bead>0. ? .30*exp(-bead/.018) : 0.);
      float lip = smoothstep(1.685,1.699,wp.y)*(1.-smoothstep(1.729,1.735,wp.y))
                + smoothstep(.890,.898,wp.y)*(1.-smoothstep(.919,.935,wp.y));
      float low = smoothstep(.03,.20,wp.y)*(1.-smoothstep(.39,.59,wp.y));
      float light = sky*(1.65*street+.48*ledge+.30*lip+.42*low*reveal);
      float soffit = max(-wn.y,0.);
      float contact = max(shade,.52*soffit);
      s.ao *= mix(1.,(1.+light-.10*reveal)*(1.-contact),fade);
      s.albedo *= 1.-vec3(.07,.045,.008)*reveal*fade;
    }
  }

  // IMG_2459. Provisional wear on the three white lips and riser faces.
  // Unfold the 40 mm lip at its arris so a chip wraps over the corner.
  float pitch = ${p0(t[1]-t[0])};
  float rise = ${p0(U0/t.length)};
  float indexStep = floor((along - ${p0(t[0])}) / pitch + .5);
  float lip = along - (${p0(t[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${p0(t.length)}
      && across > ${p0(o[0])} && across < ${p0(o[1])}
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
      bool riser = lowerTurn || (abs(a) < width+.001 && abs(depth+1.04-.33*course) < .001
        && above <= .131 && dot(wn.xz,vec2(run.y,-run.x)) > .99);
      if(lowerTurn) above=wp.y;
      float seat = 0.;
      bool innerSide = a*dot(wn.xz,run) < -.49;
      if (innerSide && abs(a) < .501) seat = .30;
      else if (abs(a) < .601 && (innerSide || abs(depth+.71) < .001)) seat = .15;
      float base = riser ? above : wp.y-seat;
      float under = riser ? 1.-smoothstep(.002,.038,.13-above) : 0.;
      float corner = riser && !lowerTurn ? 1.-smoothstep(.006,.058,width-abs(a)) : 0.;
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
}`})}const Y2=`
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
                  float lane, vec2 lanePixel, vec2 risePixel, out float rough, out float h) {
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
  float coverage=joint;
  vec3 lime=vec3(.49,.45,.395)*(.75+.37*wear+.58*grain);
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
    // IMG_2265/2540. Redder inserts, dusty cuts and pale lime on
    // the slope. Retain the darker mortar between the raised insets.
    bool slope=course==0.;
    vec3 fired=clay*(1.+tone)*(slope ? vec3(.80,.71,.64) : vec3(.73,.57,.48));
    clay=mix(clay,mix(fired,vec3(.66,.44,.28),.52*scuff),flight);

    // Integrate the existing 19 mm joints separately in each axis.
    // Foreshortening of the rows must not erase the long seams.
    vec2 span=risePixel*vec2(slope ? pitch/.41 : 1.,1.);
    vec2 dist=min(t.uv,1.-t.uv)*pitch;
    float width=.0095+(t.edge-edge)*resolved(.048);
    vec2 stripe=clamp(min(vec2(2.*width),.5*span+width-dist)/span,0.,1.);
    stripe=mix(stripe,vec2(.019/pitch),smoothstep(.25*pitch,.65*pitch,span));
    coverage=mix(joint,1.-(1.-stripe.x)*(1.-stripe.y),flight);
    vec3 binder=slope ? vec3(.66,.60,.49) : vec3(.36,.30,.23);
    lime=mix(lime,binder*(1.+.38*speck+.46*grit+.32*grain),flight);
  }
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
    coverage=joint;
  }
  rough=mix(.73+.15*wear,.95,joint);
  h=(.00032*grain-.0007*pits-.0011*lip-.0016*joint)*resolved(.021);
  return mix(clay*(1.-.23*lip),lime,coverage);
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
// IMG_2457 resolves a striped shield within the cobalt circle, with
// four ornaments. Dimensions are estimates in fractions of a 60 mm tile.
float hallInk(vec2 u, bool assorted, float seed){
  vec2 a = abs(u);
  float r = length(u);
  float big = max(a.x,a.y), small = min(a.x,a.y);
  float d;
  if (!assorted) {
    // Round the foot of the shield. Alternate the line direction by
    // turning whole inserts as seen across the field in IMG_2537/2521.
    float shield = max(u.y-.183,length(vec2(u.x,min(0.,u.y+.055)))-.174);
    float bars = abs(abs((u.x-u.y)*.707)-.085)-.043;
    d = min(abs(shield)-.017,max(shield,bars));
    d = min(d,abs(r-.408)-.026);
    vec2 bud = vec2(small,big-.296);
    d = min(d,min(abs(bud.y)+.52*bud.x-.068,bud.x+.55*abs(bud.y)-.066));
    d = min(d,length(a-.391)-.022);
  } else if (seed < .34) {
    // Vertical grille with a dotted edge, IMG_2690.
    d = max(abs(a.x-.084)-.031,a.y-.234);
    d = min(d,max(abs(a.x-.184)-.018,a.y-.249));
    d = min(d,length(vec2(big-.342,mod(small+.058,.116)-.058))-.039);
  } else if (seed < .7) {
    // Blue trefoil inside a diamond.
    d = abs((a.x+a.y)-.405)*.707-.019;
    d = min(d,abs(a.x-.124)+.76*abs(u.y-.017)-.089);
    d = min(d,a.x+.44*abs(u.y-.152)-.074);
    d = min(d,max(a.x-.034,abs(u.y+.108)-.133));
  } else {
    // The small boat is only a silhouette in IMG_2520.
    d = max(a.x-.27-.7*(u.y+.17),abs(u.y+.166)-.051);
    d = min(d,max(abs(u.x+.015)-.019,abs(u.y-.097)-.235));
    d = min(d,max(max(.046-u.x,-.075-u.y),u.x+.58*u.y-.217));
    d = min(d,max(max(u.x+.064,-.065-u.y),-u.x+.52*u.y-.194));
    d = min(d,max(abs(u.y+.301)-.023,a.x-.358));
  }
  float aa = .009 + .5*g_fw/.06;
  return 1.-smoothstep(-aa,aa,d);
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
  // IMG_2520, 2690 and 2457. A plain course frames the mosaic.
  // Provisional cuts fit the existing pebble footprint, with outer
  // joints on the 60 mm grid so no blue insert is cut in half.
  if (hall) {
    vec2 lo = vec2(${p0(wo.pebbleMat.along[0])},${p0(wo.pebbleMat.across[0])});
    vec2 hi = vec2(${p0(wo.pebbleMat.along[1])},${p0(wo.pebbleMat.across[1])});
    vec2 outerLo = floor(lo/.06-vec2(2.,2.5))*.06;
    vec2 outerHi = ceil(hi/.06+vec2(2.,2.5))*.06;
    vec2 outside = max(lo-p,p-hi);
    if (max(outside.x,outside.y) >= 0. && all(greaterThanEqual(p,outerLo)) && all(lessThanEqual(p,outerHi))) {
      // Three full tiles, one narrow slip, then four along or
      // three across. The clay course turns through solid corners.
      vec2 pitch = (hi-lo)/vec2(7.+1./3.,6.25);
      vec2 start = lo + 3.*pitch;
      vec2 endCut = hi - vec2(4.,3.)*pitch;
      vec2 first = mix(lo,endCut,step(endCut,p));
      vec2 a = first + floor((p-first)/pitch)*pitch;
      vec2 b = a+pitch;
      vec2 slip = step(start,p)*(1.-step(endCut,p));
      a = mix(mix(a,start,slip),outerLo,1.-step(lo,p));
      b = mix(mix(b,endCut,slip),lo,1.-step(lo,p));
      a = mix(a,hi,step(hi,p));
      b = mix(b,outerHi,step(hi,p));
      vec2 edge = min(p-a,b-p);
      joint = min(edge.x,edge.y);
      f = (p-a)/(b-a)-.5;
      seed = hash21(floor((a+b)*50.));
      insertTile = false;
    }
  }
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
      if (cell.x >= floor(${p0(wo.frame.length)}/.06)) {
        // Keep the tile spanning the west threshold entirely in the court pattern.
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
        float detail = resolved(.044);
        col = vec3(.64,.62,.56);
        if (detail > 0.) {
          // IMG_2520 and 2690 show a mix immediately before the mosaic.
          // Provisional extent and orientation. Keep the original repeat,
          // clay course and joint coverage, including beyond the west arch.
          bool mixed = cell.x >= 22. && cell.x < 38. && abs(cell.y) < 19.;
          vec2 u = mixed || seed < .55 ? f.yx : vec2(f.x,-f.y);
          float ink = hallInk(u,mixed,seed);
          float rub = smoothstep(.55,.81,wear + .35*grain);
          vec3 pattern = mix(vec3(.94,.88,.73),vec3(.012,.026,.107),ink*(1.-.29*rub));
          col = mix(col,pattern,detail);
        }
      }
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
// IMG_2457 and 2520: packed dark ovals in warm lime, with lighter rows outlining
// the flower and mitred border. Stone sizes and petal arcs are estimates.
vec3 elenaMosaic(vec2 m, vec2 halfSize, out float rough, out float h){
  // Stagger the stone centres off the tile axes. A small warp in
  // stone space breaks up long rows without distorting the arcs.
  const float pitch = .0195;
  const mat2 turn = mat2(.96,.28,-.28,.96);
  vec2 q = turn * m / pitch;
  q += .39 * sin(q.yx * .67 + q * .18);
  vec2 cell = floor(q);
  vec2 id = cell;
  vec2 delta = vec2(0.);
  float nearest = 4.;
  for (int y=-1; y<=1; ++y) for (int x=-1; x<=1; ++x) {
    vec2 candidate = cell + vec2(float(x),float(y));
    vec2 d = q - candidate - .245 - .51 * hash22(candidate);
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
  // IMG_2457 and 2520. Fold the eight tips onto the tile axes
  // and their diagonals. The pale courses separate slowly at the
  // central stone, then turn back towards each tip at the rim.
  const float sector = .78539816;
  const float rim = .393;
  float theta = radius < .0001 ? 0. : atan(centre.y,centre.x);
  float angle = theta-sector*floor(theta/sector+.5);
  float t = min(radius/rim,1.);
  float bend = sector*t*t;
  float petal = radius*abs(abs(angle)-.5*(sector-bend));
  float ring = abs(radius-rim);
  float edge = min(margin.x,margin.y);
  float frame = abs(edge-.112);
  float line = min(ring,frame);
  // The border stones turn at mitred corners. The inner field
  // follows the changing direction of the petals, even in dark rows.
  vec2 radial = centre/max(.0001,radius);
  vec2 circum = vec2(-radial.y,radial.x);
  vec2 tangent = margin.x < margin.y ? vec2(0.,1.) : vec2(1.,0.);
  if (radius < rim) {
    line = min(line,petal);
    tangent = radial-sign(angle)*bend*circum;
  } else {
    line = min(line,.7071*abs(margin.x-margin.y));
  }
  if (ring < .014) tangent = circum;
  vec2 seed = hash22(id + 31.);
  vec2 axis = normalize(tangent + vec2(.00001));
  axis = normalize(axis + vec2(-axis.y,axis.x)*(seed.x-.5)*.72);
  vec2 uv = vec2(dot(delta,axis),dot(delta,vec2(-axis.y,axis.x)));
  float d = length(uv * mix(vec2(1.58,4.65),vec2(1.96,3.48),seed.x)) + .27*(seed.y-.5);
  float aa = clamp(g_fw * 1.35 / pitch,.09,.92);
  float stone = 1.0 - smoothstep(.95-aa,.95+aa,d);
  // Keep the cream perimeter in the individual stones as well as
  // the distant filtered motif. Use a slightly fuller edge course.
  float band = min(line,abs(edge-.011));
  float pale = 1.0-smoothstep(.002,.011 + .18*g_fw,band);
  stone = mix(stone,1.-smoothstep(1.12-aa,1.12+aa,d),pale);
  vec3 rock = mix(vec3(.021,.018,.016),vec3(.147,.132,.119),seed.y);
  vec3 cream = vec3(.99,.88,.65);
  rock = mix(rock,cream,pale);
  // Rounded dark river stones pick up the bright portal on their
  // polished tops. Keep those glints off the sand-coloured mortar.
  float crown = max(1.-d*d,0.);
  rock += vec3(.24,.245,.25) * pow(crown,7.) * (.3+.7*seed.x);
  rough = mix(.87,.44,stone * crown * detail);
  h = .002 * crown * detail;
  vec3 mortar = vec3(.56,.505,.414) * (.88+.24*seed.x);
  // Filter the petal arcs separately from the provisional stone spacing.
  // From the west return the whole mat is only about 20 pixels deep.
  float blur = clamp(g_fw*.45,.006,.047);
  float motif = 1.-smoothstep(.002,.014+blur,band);
  vec3 filtered = mix(vec3(.315,.285,.232),cream,.59*motif*resolved(.36));
  // Preserve groups of related stone tones as the individual pebbles
  // fall below one pixel. Fade each band before it starts shimmering.
  float grouping = (vnoise2(m*13.)-.5)*(1.-smoothstep(.034,.08,g_fw));
  grouping += (vnoise2(m*6.)-.5)*(1.-smoothstep(.075,.16,g_fw));
  filtered *= 1.+.32*grouping;
  // One larger, smoothly rounded stone at the centre of the flower.
  float boss = 1.-smoothstep(.011,.019+blur,length(m));
  vec3 field = mix(filtered,mix(mortar,rock,stone),detail);
  return mix(field,cream,boss*resolved(.23));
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
`;function sh(t){const o=Ho.hatches.find(s=>s.id==="np-east-deck-hatch"),n=C1.ladders.flatMap(([s,a])=>[s,a]).map(s=>`vec2(${s.map(p0).join(",")})`).join(","),c=ie.degToRad(o.turn);return de({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:R2()}},surface:Y2+y2+M2+`
uniform vec4 uLaneA[${go.segments}]; uniform vec4 uLaneB[${go.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${go.rectangles}]; uniform vec4 uRectB[${go.rectangles}]; uniform vec4 uRectC[${go.rectangles}];
uniform vec4 uMatA[${go.mats}];
${j2}
uniform vec4 uDeck;

float westRamp(float startZ, float endZ, float z){
  return clamp((startZ-z)/(startZ-endZ),0.,1.);
}
// Blend neighbouring world-space scales of short grass. A grazing
// pixel can resolve several times more blades across than along the
// view. Project its footprint into each clump's own pair of axes.
float gateTuft(vec2 p, mat2 blades, vec2 dx, vec2 dy) {
  vec2 span=max(abs(blades*dx),abs(blades*dy));
  // Filter each axis independently. Foreshortening along the path
  // should not blur resolved blades across the width of the lawn.
  vec2 lod=log2(max(vec2(1.),span/.78));
  vec2 q=(blades*p)*exp2(-floor(lod)), blend=fract(lod);
  float row=mix(vnoise2(q),vnoise2(q*vec2(.5,1.)),blend.x);
  float nextRow=mix(vnoise2(q*vec2(1.,.5)),vnoise2(.5*q),blend.x);
  return mix(row,nextRow,blend.y)-.5;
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
  vec2 grassDx=dFdx(northGrid), grassDy=dFdy(northGrid);
  float clayEdge = 10.0;
  float apronEdge = 10.0;
  float best = 9.0;
  for (int i = 0; i < ${go.segments}; i++) {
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
  for (int i = 0; i < ${go.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${p0(E0.ox)},${p0(E0.oz)})) < 0.01;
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
  float westDistance = 10.;
  float westWear = 0.;
  // IMG_2206. Retain the recorded 1.30 m path width perpendicular
  // to the wall. Blend its grass edge back to the atlas at both ends.
  // Only the local finish is estimated, never the navigation surface.
  if (p.x < -179. && p.x > -191. && p.y >= 11.25 && p.y <= 24.6 && abs(wp.y)<.001) {
    float wallX = ${rr(k1)};
    float pathX = ${rr(Q5)};
    float vergeX = ${rr(th)};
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
  // IMG_2974 / 2201 / 2363. The arch and paving axes diverge.
  // Continue the aggregate to the patio wall and opposite troughs
  // instead of showing mulch. Follow the last planter's angled return.
  float gateSide=dot(gDelta,vec2(-uGateway.w,uGateway.z));
  // IMG_3170. Fit the last pieces of stone against the rounded white
  // planter instead of leaving a straight strip of lawn at its foot.
  // This is a finish on the flat gate approach only.
  float planterToe=1.;
  if (garden<-.14 && garden> -4.33 && gateSide>.76 && gateSide<2.5 &&
      abs(wp.y)<.001 && kind>=4. && p.x>uDeck.y) {
    float end=max(0.,-garden-3.60);
    float radial=length(vec2(end,gateSide-1.775))-.419;
    planterToe=max(radial,garden+.30);
    float width=1.53+.09*smoothstep(3.4,3.82,-garden)-.43*smoothstep(3.89,4.24,-garden);
    if (garden> -4.26 && gateSide<width) kind=5.;
  }
  bool gateRun=abs(wp.y)<.001 && garden>=-.14 && garden<8.75 && abs(gateSide)<1.16;
  if (gateRun && kind==0. && gateSide> -1.151 && gateSide<.791
      && northGrid.y<max(.75,1.11-.341*(northGrid.x-18.55))) kind=1.;
  // IMG_2974. The planter ends at station 20.099. Continue the
  // flush pebble strip around its foot to the angled apron, leaving
  // both the bed behind the return and the tiled apron untouched.
  if (kind==0. && abs(wp.y)<.001 && apronEdge>0.
      && northGrid.x>=20.099 && northGrid.x<20.30
      && northGrid.y>=.75 && northGrid.y<1.11) kind=1.;
  // IMG_3173 and 2517. Continue the flush binder to the south
  // kerb end, stopping under the lip and clear of the planted bed.
  if (kind==0. && abs(wp.y)<.001 && apronEdge>0.
      && northGrid.x>23.56 && northGrid.x<23.702
      && northGrid.y>=.75 && northGrid.y<1.108) kind=1.;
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
  // IMG_2196/2327. Wrap the ground around the two rounded step ends,
  // between the east kerb and the west return, into the .71 m setback.
  bool stepToe=abs(wp.y)<.001 && verge.x> -2.35 && verge.x< -1.05
    && verge.y>=1.02 && verge.y<1.30
    // End on the joint just beyond the 120 mm round. The east kerb
    // stops 30 mm short of the riser. Keep soil against its straight side.
    && (verge.y<1.085 || verge.x> -2.315);
  bool entry=stepToe || (verge.x> -2.65 && verge.x<0. && verge.y> -1.08 && verge.y<1.02
    && (verge.x> -2.35 || verge.y<.865 || abs(wp.y)>=.001));
  if(foot || mouth || entry) kind=1.;
  vec2 evaAxis = uEva.zw;
  vec2 eve = p-uEva.xy;
  vec2 eva = vec2(dot(eve,evaAxis),dot(eve,vec2(-evaAxis.y,evaAxis.x)));
  bool upperEva = eva.x>=0.0 && eva.x<=16.8 && abs(eva.y)<1.01;
  if(upperEva && kind!=2.0) {
    kind=eva.x<${p0(Ke.ramp.end)} && eva.y>=${p0(Ke.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${p0(Ke.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${p0(xs.miguelInset)};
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
    float pitch = upperEva ? ${p0(Ke.ramp.pitch)} : 0.42;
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
    } else if(stepToe || (verge.x<0. && verge.x> -5. && verge.y<1.03 && verge.y> -11.1)) {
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
      if (gateRun) {
        // The longitudinal joints remain distinct when the transverse
        // joints recede. Filter each estimated 22 mm stripe separately.
        vec2 dist=min(slab.uv,1.-slab.uv)*pitch;
        float halfJoint=.011+slab.edge-edge;
        vec2 cover=clamp(min(vec2(2.*halfJoint),.5*northPixel+halfJoint-dist)/northPixel,0.,1.);
        cover=mix(cover,vec2(2.*halfJoint/pitch),smoothstep(.25*pitch,.65*pitch,northPixel));
        mortar=mix(mortar,1.-(1.-cover.x)*(1.-cover.y),1.-smoothstep(8.1,8.75,garden));
      }
      float rim=1.-smoothstep(.011,.024,edge);
      float splash=smoothstep(.46,.60,wear+.15*tooth+.27*grain);
      float damp=smoothstep(.17,.74,seed+.19*smoothstep(-.48,.12,-grid.y));
      float stain=damp*(.24+.76*splash)*(1.-.64*rim);
      vec3 fired=mix(vec3(.385,.174,.14),vec3(.54,.272,.194),hash21(slab.id+5.2));
      fired*=.78+.40*wear+.15*grain-.43*pitting;
      vec3 joint=vec3(.61,.568,.493)*(.85+.28*wear+.42*tooth);
      // IMG_2974 and reverse IMG_3172. Provisional drying marks follow
      // the east side across joints. The gate and west edge are drier.
      if (gateRun) {
        float reach=smoothstep(-.14,.20,garden)*(1.-smoothstep(8.05,8.75,garden))
          *(1.-smoothstep(.65,.74,abs(northGrid.y)));
        float drift=vnoise2(northGrid*vec2(1.3,2.6)+3.1)-.5;
        float grit=(vnoise2(northGrid*37.)-.5)*resolved(.052);
        float path=(1.-smoothstep(-.23,.24,northGrid.y+.34*drift))
          *smoothstep(2.15,5.3,garden+1.25*drift);
        float retained=.47+(wear-.47)*(.25+.75*resolved(.10))
          +.16*grit+.13*grain+.16*drift+.12*(seed-.5);
        vec2 poolOffset=slab.uv-.5+vec2(.36*(seed-.5),.44*drift);
        float broken=smoothstep(.39,.59,retained+.045*path-.29*dot(poolOffset,poolOffset));
        float trace=(.13+.87*path)*(.09+.91*broken)*(1.-.71*rim);
        stain=mix(stain,trace,reach);
        joint*=1.+reach*(.34*grit+.17*drift-.13-.16*path);
        fired*=1.+reach*(.12*grit-.23*smoothstep(.32,.49,grit));
      }
      fired*=1.-.56*stain-.19*rim;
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
      vec3 jc=junctionClay(tileP-seedOffset,pitch,gardenApron,flight,course,lane,lanePixel,drainPixel,jr,jh);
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
      // IMG_2539/2540. Provisional pinholes on the approach faces.
      // Subtract neighbouring samples to avoid adding broad colour wash.
      if (wp.y<.05 && verge.x> -5. && verge.x< -1.13 && abs(verge.y)<.84 && g_fw<.0204) {
        float reach=smoothstep(-5.,-4.06,verge.x)*(1.-smoothstep(-1.57,-1.13,verge.x))
          *(1.-smoothstep(.60,.84,abs(verge.y)));
        Tile face=tileLattice(tileP-seedOffset,vec2(pitch),0.);
        // Clear the irregular mortar edge and its filtered fringe.
        float inside=smoothstep(.015+.56*g_fw,.027+g_fw,face.edge);
        float grain=vnoise2(p*84.)-vnoise2(p*84.+vec2(.81,.67));
        float pit=smoothstep(.20,.40,-grain);
        float detail=.17*grain-.145*pit;
        // Close up, break the dark streaks into separate fired-clay pits.
        // Estimate a 4 mm opening, centred near each negative noise peak.
        if (g_fw<.0072) {
          vec2 cell=p*84.+vec2(.31,.17);
          vec2 offset=fract(cell)-.5-.20*(hash22(floor(cell))-.5);
          float blur=clamp(42.*g_fw,.09,.21);
          float hole=1.-smoothstep(.17-blur,.17+blur,length(offset));
          float fine=.055*grain-.235*hole*smoothstep(.10,.33,-grain);
          detail=mix(fine,detail,smoothstep(.0038,.0072,g_fw));
        }
        jc*=1.+reach*inside*resolved(.034)*detail;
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
      bool ramp=w1.x<${p0(xs.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${p0(xs.aggregate)} : 0.115;
    float edge = 1.0 - smoothstep(margin - g_fw, margin + 0.005 + g_fw, edgeD);
    float border = edge * smoothstep(-0.01,0.025,apronEdge);
    // IMG_2196/2287. The last joint is at .725 m across, but cut
    // cotto continues to the .960 m riser and adjoining planters.
    // Stop on the existing cross joints, clear of the drain seating.
    if (abs(wp.y)<.001 && verge.x> -3.20 && verge.x< -.28
        && verge.y>.52 && (verge.y<1.02 || stepToe)) {
      float aa=clamp(.5*drainPixel.x,.007,.017);
      float cut=smoothstep(-3.182-aa,-3.182+aa,verge.x)
               *(1.-smoothstep(-.30-aa,-.30+aa,verge.x));
      border*=1.-cut*smoothstep(.52,.61,verge.y);
    }
    float grit = mix(0.5, vnoise2(p * 165.0),resolved(0.013));
    if (gateRun) {
      // Flush grey pebble strip. Keep its edge on the third full column
      // even at grazing angles. Fine stone fades before the binder.
      float blend=1.-smoothstep(8.1,8.75,garden);
      float strip=clamp(.5+(abs(northGrid.y)-.63)/northPixel.y,0.,1.);
      border=mix(border,strip,max(blend,smoothstep(.70,.75,abs(northGrid.y))));
      float chips=(vnoise2(p*83.)-.5)*resolved(.023);
      float binder=(vnoise2(p*13.)-.5)*resolved(.14);
      grit+=blend*(.94*chips+.35*binder);
    }
    // IMG_3173, 2517 and 2459. The grey stone continues across the
    // apron. Follow the actual stair toe and both projecting plinths
    // rather than widening the strip over the cut clay. Widths estimated.
    if (abs(wp.y)<.001 && northGrid.x>20.099 && northGrid.x<23.702
        && northGrid.y>.56 && northGrid.y<1.44) {
      vec2 hall = p-uRectA[0].xy;
      vec2 hallAxis = uRectA[0].zw;
      float along = dot(hall,hallAxis);
      float lateral = abs(dot(hall,vec2(-hallAxis.y,hallAxis.x)));
      // The binder follows straight cuts at the projecting corners.
      float pier = .17-max(-.32-along,1.535-lateral);
      float tip = min(northGrid.y-.63,lateral-1.65);
      float reach = max(max(pier,tip),along+.22);
      float aa = clamp(.5*max(northPixel.x,northPixel.y),.003,.028);
      // Ease both the edge filter and the grain into the lane margin
      // beyond the cut tiles. Keep the full width against the plinth.
      float fade = smoothstep(20.099,20.23,northGrid.x)*(1.-smoothstep(23.62,23.702,northGrid.x));
      border = mix(border,max(border,smoothstep(-aa,aa,reach)),fade);
      grit += fade*(.76*(vnoise2(p*83.)-.5)*resolved(.023)
                  + .30*(vnoise2(p*13.)-.5)*resolved(.14));
    }
    if(west) {
      float stone=mix(.5,vnoise2(p*96.),resolved(.019));
      grit=.62*stone+.38*grit;
      c=mix(c,vec3(.39,.365,.33)*(.48+1.04*grit),border);
    } else c = mix(c, vec3(0.295,0.282,0.255) * (0.7 + 0.6 * grit),border);
    h = mix(h, (grit - 0.5) * 0.003,border);
    // IMG_2464/2540. Dry, weathered approach tiles. The roughness
    // estimate fades out before the channel and across the margins.
    if (wp.y<.05 && verge.x> -8.8 && verge.x< -2.18 && abs(verge.y)<.95) {
      float clayWear = smoothstep(-8.8,-6.2,verge.x)*(1.-smoothstep(-3.35,-2.18,verge.x))
        *(1.-smoothstep(.74,.95,abs(verge.y)));
      // Let the firing variation converge at joints and in the distance.
      Tile slab = tileLattice(tileP,vec2(pitch),0.);
      float detail = resolved(.32)*smoothstep(.004,.016+g_fw,slab.edge);
      float dry = .75+.105*mix(.5,hash21(slab.id+31.27),detail);
      rough += clayWear*max(0.,dry-rough);
    }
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
      // IMG_2265/2286. Darker aggregate along the planter side.
      // Blend the first few centimetres into the original stone nose.
      float exposed=smoothstep(.0,.06,tileP.x)*smoothstep(.57,.69,verge.y);
      aggregate*=1.-exposed*(.24-.34*weather);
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
    // IMG_3169/3170. Match the overlapping apron exactly where it
    // flares towards the patio. Fade back before the pool path fork.
    float apron = abs(wp.y)<.001 ? smoothstep(.14,.28,-garden)
      *(1.-smoothstep(7.45,8.43,-garden))*(1.-smoothstep(1.95,2.75,abs(gateSide))) : 0.;
    if (apron>0.) {
      c=gateStone(p,g_fw,0.,rough,h);
      if (apron<1.) {
        float r0,h0;
        vec3 original=brokenStone(p,g_fw,r0,h0);
        c=mix(original,c,apron);
        rough=mix(r0,rough,apron);
        h=mix(h0,h,apron);
      }
    } else c=brokenStone(p,g_fw,rough,h);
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
    gardenTurf = max(gardenTurf,westTurf);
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
      vec2 q = p-vec2(${o.at.map(p0).join(",")});
      vec2 cs = vec2(${p0(Math.cos(c))},${p0(Math.sin(c))});
      vec2 d = abs(mat2(cs,vec2(-cs.y,cs.x))*q)-.5*vec2(${o.size.map(p0).join(",")});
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
  for (int i = 0; i < ${go.mats}; i++) {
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
  // IMG_3169/3170. Short, unevenly cut turf reaches across the last
  // few centimetres of limestone. Keep this a surface finish on the
  // gate approach. Leave the path geometry and the pool edge alone.
  float joint=clayEdge-.36;
  bool fringe=kind>4.5 && abs(joint)<.14 && (gateSide<-.7 || garden< -5.55)
    && abs(northGrid.y)>.94 && abs(northGrid.y)<1.26 && northGrid.x>1.3;
  if (abs(wp.y)<.001 && (kind==4. || fringe) && garden<-.14 && garden> -12.1
      && gateSide> -7.4 && gateSide<18. && p.x> -183.) {
    float reach=smoothstep(.14,.65,-garden)*(1.-smoothstep(9.5,12.1,-garden))
      *smoothstep(-7.4,-4.2,gateSide)*(1.-smoothstep(13.,18.,gateSide))*smoothstep(-183.,-179.,p.x);
    vec2 field=northGrid;
    float group=vnoise2(field*vec2(3.4,4.7))-.5;
    float cut=gateTuft(field,mat2(14.,-6.,7.,23.),grassDx,grassDy);
    field+=.012*vec2(group,cut);
    float blade=gateTuft(field,mat2(34.,14.,-29.,112.),grassDx,grassDy);
    float tip=gateTuft(field,mat2(61.,-39.,46.,138.),grassDx,grassDy);
    float fibre=gateTuft(field,mat2(96.,58.,-95.,86.),grassDx,grassDy);
    float stems=.53*blade+.65*tip+.78*fibre;
    // Irregular, dusty roots at the edge. Break the silhouette on
    // two scales while retaining a narrow contact below the tips.
    float overhang=max(.002,.035+.071*group+.059*cut+.040*stems);
    float span=clamp(.52*northPixel.y,.003,.026);
    float d=joint+overhang;
    float cover=fringe ? smoothstep(-span,span,d) : 1.;
    float edge=1.-smoothstep(.006,.071+.055*cut,d);
    float dry=clamp(.16+.18*group+.13*cut+.28*stems+.26*edge,.01,.86);
    vec3 turf=mix(vec3(.088,.148,.045),vec3(.323,.286,.147),dry);
    turf=mix(turf,vec3(.189,.132,.074),.53*edge);
    turf*=clamp(1.+.13*group+.25*cut+.84*stems,.32,2.08);
    float contact=1.-smoothstep(.002,.026+span,abs(d));
    s.ao*=1.-.32*reach*contact;
    c=mix(c,turf,reach*cover);
    h=mix(h,.0022+.0011*cut+.002*stems-.0016*edge,reach*cover);
  }
  // IMG_3169 and 3170. Occlude indirect light beneath the leaning yucca
  // and the two runs of flowers in gateBorder. Estimated contact radii
  // in GATE metres, continuous across the lawn and broken stone.
  if (abs(wp.y)<.001 && kind>3.5 && garden< -4.8 && garden> -9.2 && gateSide>1. && gateSide<3.9) {
    vec2 q=vec2(-garden,gateSide);
    float foot=length(q-vec2(7.55,1.72));
    float row=length(q-vec2(clamp(q.x,5.36,6.94),1.66));
    float rear=length(q-vec2(clamp(q.x,7.89,8.29),1.66));
    float flowers=1.-smoothstep(.10,.49,min(row,rear));
    float bin=1.-smoothstep(.083,.42,length(q-vec2(8.34,1.78)));
    float flank=length(q-vec2(clamp(q.x,7.22,8.33),clamp(q.y,2.20,3.09)));
    float border=1.-smoothstep(.06,.49,flank);
    s.ao*=1.-max(max(.62*flowers,.79*(1.-smoothstep(.20,.58,foot))),max(.8*bin,.68*border));
  }
  if (planterToe<.32) {
    // Match the turn of addGateBed and its continuation on southApron.
    float grit=vnoise2(p*31.);
    float dust=(1.-smoothstep(.008,.04+.052*grit,planterToe))*(.43+.47*grit);
    s.ao*=(.51+.49*smoothstep(.0,.064,planterToe))*(.76+.24*smoothstep(.0,.29,planterToe));
    c*=1.-dust*vec3(.38,.44,.52);
    rough=mix(rough,.98,dust);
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
  ${K5}
  ${J5}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function nh(t="terracotta"){const o=no.steps.map(({front:e,back:n,width:c,top:s})=>`vec4(${[e,n,c,s].map(p0).join(",")})`);return de({key:t,surface:Y2+`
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
  // IMG_2327/2196. Physical quarry tiles and recessed mortar on the
  // private steps. Only these pieces carry the negative clay seed.
  // Keep the choice constant across each primitive. Derivative helpers
  // outside the edge must use the same bump field as covered samples.
  if (vPSeed < 0.) {
    vec2 d = wp.xz-vec2(${no.origin.map(p0).join(",")});
    vec2 along = vec2(${no.along.map(p0).join(",")});
    float a = dot(d,along), c = dot(d,vec2(-along.y,along.x));
    float course = floor(wp.y/${p0(no.steps[0].top)}+.5);
    vec4 run = course<1.5 ? ${o[0]} : (course<2.5 ? ${o[1]} : ${o[2]});
    float depth = run.w-wp.y;
    // Centre the tone changes inside the 4 mm gaps. The scribed
    // corner continues the first tile of the lower back row.
    float count = floor(run.z/${p0(no.tile)}+.5);
    float column = clamp(floor((a+.5*run.z+.002)*count/run.z),0.,count-1.);
    float joint = .5*(run.x+run.y)-.002;
    float row = step(joint,c);
    float kiln = hash21(vec2(column,2.*course+row)+17.32);
    vec3 body = vec3(a,wp.y,c);
    float wear = (vnoise(body*26.)-.5)*resolved(.060);
    float sand = vnoise(body*117.)-.5;
    float grain = sand*resolved(.016);
    float pits = smoothstep(.31,.45,sand)*resolved(.016);
    vec3 red = mix(vec3(.456,.142,.101),vec3(.526,.174,.119),kiln);
    s.albedo = red*(1.+.085*wear+.10*grain-.14*pits-.09*smoothstep(.003,.020,depth));
    // IMG_2327. A millimetre of muted clay either side of the
    // four-millimetre cross joint. Integrate over the pixel footprint
    // to retain a quiet seam as the tread foreshortens.
    float span = max(g_fw,.001);
    float offset = abs(c-joint);
    float area = clamp((.003-offset)/span+.5,0.,1.)-clamp((-.003-offset)/span+.5,0.,1.);
    s.albedo *= 1.-.14*area;
    s.height = .00028*wear+.00018*grain-.00016*pits;
    s.rough = .84+.06*wear+.05*grain;
    return s;
  }
  s.albedo = terracottaTile(q, 0.24, 3.0, r, h);
  if (tread) s.albedo *= vec3(0.78,0.58,0.54);
  s.rough = r; s.height = h;
  return s;
}`})}function ah(){return de({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2459 and 2518. Rows follow the incline, with a slightly
  // burnished crown and a dusty red web between the studs. Estimated
  // pitch and sheet joins. Keep the vertical leading lip solid.
  vec2 rel = wp.xz - vec2(${p0(E0.ox)},${p0(E0.oz)});
  vec2 axis = vec2(${p0(E0.ax)},${p0(E0.az)});
  vec2 p = vec2(dot(rel,axis),dot(rel,vec2(-axis.y,axis.x))-${p0(wo.level.rampAcross[0])});
  vec2 sheet = p/vec2(${p0(wo.level.rampLength)},${p0(se-wo.level.rampAcross[0])});
  vec2 grid = sheet*vec2(60.,54.);
  float fw = max(length(dFdx(grid)),length(dFdy(grid)));
  float fade = (1.-smoothstep(.22,.76,fw))*smoothstep(.4,.9,wn.y);
  float radius = length(fract(grid)-.5);
  float rim = .06+min(.19,.38*fw);
  float stud = 1.-smoothstep(.33-rim,.33+rim,radius);
  vec2 cut = abs(fract(sheet*vec2(4.,3.)+.5)-.5)*vec2(15.,18.);
  float joint = (1.-smoothstep(.04,.105+.4*fw,min(cut.x,cut.y)))*fade;
  float dust = fbm2(p*6.);
  float wear = (dust-.46)*.48+.1*(vnoise2(p*24.)-.5);
  float top = mix(.34,stud,fade);
  s.albedo = mix(vec3(.217,.061,.060),vec3(.32,.094,.098),top)*(1.+wear-.26*joint);
  s.rough = .87-.2*top;
  s.height = (.00185*stud-.00058*radius)*fade-.00065*joint;
  return s;
}`})}function ch(){return de({key:"roof",surface:`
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
}`})}function Q1(t=new P0(.28,.14,.07),o="timber"){return de({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
uniform vec3 uTone;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2692 and 2537. Cut the four grille leaves along the grain.
  // The joints use face UVs, but each length of wood has its own figure.
  float piece = abs(vPSeed);
  if (piece > 1.5 && piece < 9.5) {
    bool panel = piece > 3.5;
    vec2 axis = uCoverA[0].zw;
    vec2 offset = wp.xz - uCoverA[0].xy;
    float side = dot(offset,vec2(-axis.y,axis.x));
    float run = dot(offset,axis);
    vec2 cut = vec2(run,wp.y);
    if (piece > 2.5 && !panel) cut = cut.yx;
    float px = pfwidth(cut);
    cut.x += .32*side;
    cut += vec2(1.23,.47)*piece;
    float curl = vnoise2(cut*vec2(12.,2.8))-.5;
    cut.x += .012*curl;
    float grain = vnoise2(cut*vec2(88.,4.5))-.5;
    float pores = (vnoise2(cut*vec2(420.,28.))-.5)*(1.-smoothstep(.0008,.003,px));
    float figure = .32*curl + .36*grain*(1.-smoothstep(.004,.015,px)) + .43*pores;
    // Provisional chestnut stain, darker in the inset and less polished
    // close to the threshold. Keep the deeper tone on the NW leaf.
    float foot = 1.-smoothstep(.02,.30,wp.y-${p0(U0+Gs)});
    vec3 stain = uTone*vec3(.31,.245,.205) + vec3(.017,.005,.002);
    s.albedo = stain*(1.+figure+.045*foot);
    s.rough = .46-.14*figure+.07*foot;
    s.clear = .21-.08*foot;
    s.ccRough = .34;
    s.height = .00030*figure;
    if (panel) {
      float y = wp.y-${p0(U0+Gs)};
      float end = y < .86 ? min(y-.10,.82-y) : min(y-.90,1.90-y);
      float edge = min(uv.x,.106-uv.x);
      s.ao = mix(.45,1.,smoothstep(.004,.030,end))*mix(.63,1.,smoothstep(.001,.009,edge));
      s.albedo *= .83;
    }
    return s;
  }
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
  // IMG_3167 and 3169. The patio shutters have a cooler, dark brown
  // finish. A separate seed marks the shadow inside each louvre bank.
  if (vPSeed>11.5 && vPSeed<13.5) {
    s.albedo = c*vec3(.37,.56,.94) + .009*grain;
    if (vPSeed>12.5) s.ao=.32;
  }
  // IMG_3169. The recessed top of each tilted blade is shaded by its
  // neighbour. Use the metric slat UV so the shadow follows the leaf.
  if (vPSeed>13.5 && vPSeed<14.5) {
    float edge = smoothstep(.022,.058,uv.y);
    s.albedo = c*vec3(.44,.69,1.12) + .014*grain;
    s.ao = 1.-.76*edge;
  }
  // The small private door is a lighter, weathered chestnut stain.
  if (vPSeed>14.5 && vPSeed<15.5) {
    s.albedo = c*vec3(1.22,1.36,1.64);
  }
  // The garden door still encodes its inset board heights as negative seeds.
  // Vertical UVs start at the absolute base height. The channels between
  // boards catch less light than the surrounding stile and rail edges.
  if (vPSeed < 0.) {
    float bottom = ${p0(U0+Gs)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function jr(t,o){return de({key:o,uniforms:{uIron:{value:t}},surface:`
uniform vec3 uIron;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  ${o==="ironBlack"?`
  // IMG_3170. Only the two covers and grate use these seeds. Filter the
  // raised checker pattern before it falls below a pixel in the lane.
  if (vPSeed < -3169.5) {
    vec2 d = vec2(uv.x+uv.y,uv.x-uv.y)*31.;
    float px = max(fwidth(d.x),fwidth(d.y));
    vec2 cell = abs(fract(d)-.5);
    float rib = (1.-smoothstep(.12,.21,min(cell.x,cell.y))) * (1.-smoothstep(.32,.95,px));
    float patina = vnoise2(uv*83.);
    vec3 casting = vPSeed < -3170.5 ? vec3(.18,.23,.26) : vec3(.082,.091,.097);
    s.albedo = casting*(.78+.46*patina+.17*rib);
    s.height = .00062*rib+.00016*patina;
    s.rough = .76-.15*rib;
    return s;
  }`:""}
  float n = fbm3(wp * 7.0);
  float wear = fbm3(wp * 23.0 + 3.0);
  // IMG_2522, 2537, 2692. Only the small Elena grille rods carry
  // this UV marker. Provisional rubbed green paint and dull bare metal.
  if (uv.x < -511.5) {
    float scuff = smoothstep(.61,.83,wear);
    vec3 paint = mix(uIron,vec3(.026,.056,.045),.46);
    s.albedo = mix(paint*(.76+.51*n),vec3(.062,.065,.054),.52*scuff);
    s.rough = .53+.16*scuff;
    s.height = .00018*n-.00009*scuff;
    return s;
  }
  float chip = smoothstep(0.68, 0.74, wear);
  vec3 c = uIron * (0.8 + 0.4 * n);
  c = mix(c, vec3(0.16, 0.07, 0.035), chip);
  s.albedo = c;
  s.rough = mix(0.42, 0.8, chip);
  s.height = n * 0.0006 - chip * 0.0004;
  return s;
}`})}function rh(){return de({key:"glass",physical:!0,surface:`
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
}`})}function ih(){const t=de({key:"awning",surface:`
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
}`});return t.side=ts,t}function lr(t="leaves",o=.55){const e=de({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
      vPSway = 0.0;
      {
        vec3 ip = vec3(0.0);
        #ifdef USE_INSTANCING
          ip = instanceMatrix[3].xyz;
        #endif
        // The instance transform already scales this local bend. Keep
        // the two detailed gate batches stiffer at the attached base.
        float flex = uv.x>1.5 ? .74*uv.y : 1.;
        float ph = dot(ip, vec3(0.7, 0.3, 0.5));
        float gust = 0.6 + 0.4 * sin(uTime * 0.45 + ip.x * 0.05);
        transformed += vec3(sin(uTime * 1.9 + ph * 3.0), sin(uTime * 2.7 + ph * 5.0) * 0.6, cos(uTime * 1.6 + ph * 2.0)) * 0.03 * uWind * gust * abs(position.y) * 2.0 * flex;
      }`,surface:`
uniform float uLeafRough;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // Only the cupped hedge and yucca use this UV range. Keep their
  // detail attached to each leaf as it moves and fade subpixel veins.
  bool gateBlade=uv.x>1.5;
  if (gateBlade) uv.x-=2.;
  float vein = (1.-smoothstep(0.,.03,abs(uv.x-.5)))*.25;
  s.albedo = vec3(1.0) * (0.86 + 0.22 * vnoise2(uv * 6.0 + vPSeed * 40.0)) * (1.0 + vein);
  s.rough = uLeafRough;
  s.trans = 0.75;
  s.height = vein * 0.0004;
  ${t==="leaves"?`
  // IMG_3170. Gloss along the turned leaf edge, shadow on either
  // side of the fold and mottled tips on the gate and terrace hedges.
  if (!gateBlade && wp.x< -158. && wp.x> -175. && wp.z>15. && wp.z<36. && wp.y<4.) {
    float curl=abs(uv.x-.5);
    float glint=smoothstep(.24,.48,curl)*max(.0,wn.y+.22);
    float dotting=vnoise(wp*vec3(33.,42.,33.));
    float fold=smoothstep(.025,.16,curl)*(1.-smoothstep(.16,.42,curl));
    float tip=smoothstep(.33,.98,uv.y);
    s.albedo*=vec3(1.04,.96,1.07)*max(.36,.72+.57*dotting+.22*tip-.21*fold+.25*glint);
    s.rough=clamp(uLeafRough-.15*glint-.09*tip,.29,.78);
    s.height=.00033*vein+.00016*dotting;
  }`:t==="bracts"?`
  // The pale petals are opaque where several bracts overlap.
  if (wp.x< -158. && wp.x> -175. && wp.z>15. && wp.z<36. && wp.y<4.) {
    s.trans=.31;
    s.albedo*=.86+.19*smoothstep(.08,.9,uv.y);
  }`:""}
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
  ${t==="leaves"?`
  if (gateBlade) {
    // IMG_3170, 3167. The pale veins curve out of the rib, dividing
    // the waxy surface into cushions. Keep every mark in leaf space.
    float x=uv.x-.5, side=abs(x);
    float width=max(.001,fwidth(uv.x));
    float fine=1.-smoothstep(.026,.16,width);
    float y=uv.y, seed=vPSeed;
    float rib=(1.-smoothstep(.004,.019+width,side))*.028/(.028+width);
    vec2 st=uv*vec2(4.,8.)+seed*41.;
    float bloom=vnoise2(st*.54);
    float spots=vnoise2(st*3.4);
    float grain=(vnoise2(st*7.6)-.5)*fine;
    float rank=y*(4.6+2.1*seed)-side*(1.52+.6*y-.75*side)
      +seed+.41*x+.47*bloom+.10*spots;
    float footprint=fwidth(rank);
    float band=abs(fract(rank)-.5);
    float branch=(1.-smoothstep(.004,.055+.38*footprint,band))
      *(1.-smoothstep(.08,.5,footprint))*(1.-smoothstep(.13,.47,side));
    float rim=smoothstep(.445,.5,side)*(1.-smoothstep(.06,.29,width));
    float aged=smoothstep(.71,.94,seed)*smoothstep(.67,1.,y+.19*bloom);
    float stain=smoothstep(.67,.87,spots+.19*grain)*fine;
    float wax=clamp(.38+.38*bloom+.25*y-.56*aged-.21*stain,.0,1.);
    float cell=smoothstep(.03,.45,band)*(1.-smoothstep(.12,.47,footprint));
    // Deep evergreen, cool blue undersides and yellow-green new growth.
    // Younger shoots here share the same clipping line as mature wood.
    vec3 hue=mix(vec3(.62,.77,.73),vec3(.91,1.08,.61),smoothstep(.11,.95,seed));
    hue=mix(hue,vec3(1.29,1.03,.51),aged);
    hue=mix(hue,vec3(.80,.48,.24),stain*.61);
    float flush=.74+.46*smoothstep(.03,.82,y);
    s.albedo=hue*flush*(.48+.79*bloom+.98*rib+.42*branch+.48*rim
      +.26*(spots-.5)+.26*grain+.10*cell);
    float late=1.-smoothstep(.14,.48,uSunDir.y);
    float low=1.-smoothstep(-.38,.77,wn.y);
    float pocket=vnoise(wp*vec3(6.3,8.5,6.3));
    s.albedo*=mix(vec3(1.),vec3(.62,.80,1.08),late*low);
    s.albedo*=.73+.53*pocket;
    s.rough=.62-.42*wax+.08*rib;
    s.trans=clamp(.33+.39*y+.21*rim-.15*aged,.16,.94);
    // The petiole and the inner third sit behind newer leaves.
    s.ao=.46+.54*smoothstep(.0,.64,y+.13*bloom);
    s.height=.00033*rib+.00016*branch+.00058*bloom+.00024*cell
      +.00017*spots+.000042*grain+.00034*rim;
  }`:t==="fronds"?`
  if (gateBlade) {
    // IMG_3169. Fibres run lengthwise along the folded sword leaves.
    // Estimate a narrow, pale margin and an occasional drying tip.
    float width=max(.001,fwidth(uv.x)), u=abs(uv.x-.5);
    float edge=smoothstep(.456-.52*width,.50,u)*.064/(.064+width);
    float rib=(1.-smoothstep(.0,.031+.45*width,u))*.051/(.051+width);
    float grain=uv.x+.012*sin(5.*uv.y+vPSeed*21.);
    float band=(vnoise2(vec2(grain*6.+vPSeed*71.,uv.y*1.4))-.5)
      *(1.-smoothstep(.055,.27,width));
    float fibre=(vnoise2(vec2(grain*23.+vPSeed*39.,uv.y*2.8))-.5)
      *(1.-smoothstep(.018,.078,width));
    float dry=smoothstep(.71,.98,vPSeed)*smoothstep(.72,.99,uv.y+.12*band+.08*fibre);
    float blade=mix(.84,1.19,smoothstep(.09,.89,uv.y));
    vec3 stain=mix(vec3(.91,1.,1.05),vec3(1.16,1.04,.78),vPSeed);
    s.albedo=mix(stain,vec3(1.84,1.04,.64),dry)
      *(blade+.53*band+.58*fibre+.29*rib)+edge*vec3(1.49,1.16,.68);
    s.rough=.49+.21*dry-.16*edge+.12*band;
    s.trans=clamp(.32+.51*uv.y+.32*edge-.11*dry,.0,1.);
    s.height=.00042*rib+.00036*band+.00017*fibre-.00017*edge;
    #ifdef GATE_PLANT_AO
      // Estimate how much sky is visible through the overlapping fan
      // when screen-space occlusion is off. Only indirect light is
      // attenuated. Exposed tips and margins keep their highlights.
      float reach=smoothstep(.11,.98,uv.y+.19*(vPSeed-.5));
      float openBlade=smoothstep(-.53,.81,wn.y);
      s.ao=mix(.21,.69+.21*openBlade,reach)+.09*edge;
    #endif
  }`:""}
  return s;
}`});return e.side=ts,e}function G1(t=new P0(.2,.15,.11),o="bark"){return de({key:o,uniforms:{uBark:{value:t}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  ${o==="bark"?`
  // IMG_3170. Provisional ashy bark split along the stem with short,
  // pale scales. Only the leaning gate yucca has negative radial UVs.
  float pixel = max(length(dFdx(wp)),length(dFdy(wp)));
  if (uv.x < -1.5) {
    vec3 grain = vec3(uv.x+2.,wp.y,uv.y);
    float coarse=1.-smoothstep(.014,.042,pixel);
    float fine=1.-smoothstep(.004,.016,pixel);
    float a=atan(grain.z+.000001,grain.x+.000001), y=wp.y;
    // Match the twelve winding channels carved into the cane. Each
    // rib splits into two irregular rows of scales with staggered ends.
    float channel=12.*a+1.24*sin(4.*a+y*1.61)+.63*cos(7.*a-y*2.4);
    float fibre=vnoise(grain*vec3(88.,12.,88.))-.5;
    float grit=vnoise(grain*vec3(173.,135.,173.))-.5;
    float split=smoothstep(.52,.98,cos(channel+.38*fibre))*coarse;
    float col=channel/3.14159265+.22*fibre+.14*(f-.5);
    float id=mod(floor(col),24.);
    vec2 seed=hash22(vec2(id,6.81));
    float row=y*(12.+8.*seed.x)+seed.y+.31*(f-.5)+.16*fibre;
    float chip=hash21(vec2(id,floor(row)))-.5;
    float side=abs(fract(col)-.5), end=fract(row);
    float d=min(.5-side,min(end,1.-end)-.26*side*side);
    float cut=(1.-smoothstep(.006,.102,d))*fine;
    float lip=smoothstep(.58,.94,end)*(1.-cut)*fine;
    float tone=.91+.39*(n-.5)+.39*coarse*fibre-.49*split
      +fine*(.49*chip+.76*grit)+.35*lip-.38*cut;
    s.albedo=mix(vec3(.181,.124,.091),vec3(.295,.256,.222),n+.22*lip)*max(.19,tone);
    s.ao*=1.-.26*split-.24*cut;
    #ifdef GATE_PLANT_AO
      // The cane ends disappear into the rosettes (IMG_3169).
      float crown=smoothstep(2.71,3.37,wp.y);
      s.ao*=1.-.86*crown;
      s.albedo*=mix(vec3(1.),vec3(.29,.38,.22),crown);
    #endif
    s.height=.0028*coarse*fibre-.002*split+.0016*lip-.0023*cut+.0011*grit*fine;
  }`:""}
  ${o==="elena-east-bark"?`
  // IMG_3170. Thin, tapering green-brown forks between the leaves.
  if(uv.x>1.5) {
    float bud=smoothstep(.04,.98,uv.y);
    float fleck=vnoise(wp*255.);
    s.albedo=mix(vec3(.038,.022,.012),vec3(.066,.055,.017),bud)*(.45+fleck);
    s.ao=.69+.19*fleck;
    s.height=.00022*fleck;
  }
  // IMG_2458. Only the pollard's bole carries negative radial UVs.
  // Fade the estimated pale scales and old pruning scars at the fork.
  float pixel = max(length(dFdx(wp)),length(dFdy(wp)));
  if (uv.x < -1.5 && wp.y < 2.12) {
    float wood = smoothstep(.01,.19,wp.y)*(1.-smoothstep(1.75,2.12,wp.y));
    vec3 grain = vec3(uv.x+2.,wp.y,uv.y);
    float coarse = 1.-smoothstep(.023,.061,pixel);
    float fine = 1.-smoothstep(.006,.024,pixel);
    float scale = vnoise(grain*vec3(28.,17.,28.))-.5;
    float fleck = vnoise(grain*vec3(96.,68.,96.))-.5;
    float y = wp.y+.019*scale+.045*uv.y;
    float collar = length(vec2(uv.y-.038,(y-1.26)*.73));
    float cut = min(abs(y-.46),min(abs(y-.79),abs(collar-.059)));
    float scar = (1.-smoothstep(.004,.019+.45*pixel,cut))*.016/(.016+pixel);
    float grainValue = coarse*(1.24*scale+.72*(f-.5)-1.03*scar) + fine*1.48*fleck;
    s.albedo *= mix(vec3(1.),vec3(1.14,1.17,1.19)*clamp(1.+grainValue,.32,1.96),wood);
    s.height += wood*(coarse*(.0027*scale-.0036*scar)+.002*fine*fleck);
  }`:""}
  ${o==="elena-fork-bark"?`
  // IMG_2461. The grille trunk shares its batch with the short hedge
  // at the gate. Restrict the provisional grey flakes to the trunk.
  float px = max(length(dFdx(wp)),length(dFdy(wp)));
  float mask = smoothstep(38.,40.,wp.z)*(1.-smoothstep(.008,.023,px));
  if (mask > 0.) {
    float scale = vnoise(wp*vec3(48.,19.,48.));
    float split = smoothstep(.56,.79,scale+.33*(f-.5));
    float fleck = smoothstep(.48,.78,vnoise(wp*96.))*(1.-smoothstep(.004,.011,px));
    s.albedo *= 1.+mask*(vec3(.19,.26,.33)+1.25*fleck-.63*split);
    s.height += mask*(.0012*fleck-.0016*split);
  }`:""}
  ${o==="cervantes-trained-bark"?`
  // IMG_2342/2540. The lawn standard shares a batch with the trained
  // pair. Fade the estimated bark grain into the first fork.
  vec3 stem = wp - vec3(-154.30,0.,59.95);
  float pixel = max(length(dFdx(wp)),length(dFdy(wp)));
  float wood = (1.-smoothstep(.112,.161,length(stem.xz)))
    *smoothstep(.04,.155,wp.y)*(1.-smoothstep(.94,1.17,wp.y));
  if (wood > 0. && pixel < .024) {
    float broad = wood*(1.-smoothstep(.009,.024,pixel));
    float fine = wood*(1.-smoothstep(.0035,.012,pixel));
    float fibre = vnoise(stem*vec3(58.,8.5,58.));
    float groove = smoothstep(.56,.78,fibre+.18*(f-.5));
    float fleck = (f-.5)*broad;
    s.albedo *= 1.+vec3(.52,.59,.69)*fleck+vec3(.01,.025,.056)*broad
      -.31*fine*groove;
    s.height += .00069*fleck-.00064*fine*groove;
  }`:""}
  return s;
}`})}function lh(){return de({key:"pot",surface:`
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
}`})}function t1(t=null,o=new P0(.78,.78,.74),e="ceramic"){return de({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function hh(){return de({key:"coping",surface:`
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
}`})}function fh(){return de({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function dh(){return de({key:"foliagecore",surface:`
// IMG_3170. Recessed foliage behind the individual 3D shoots. Four
// overlapping layers of small, angled leaves replace blurry clumps
// at arm's length. A leaf and its shadow fit inside one jittered cell.
vec2 innerSpray(vec2 q,float pixel,float value) {
  float relief=0.;
  for(int i=0;i<4;i++){
    vec2 id=floor(q);
    vec2 seed=hash22(id+float(i)*31.);
    vec2 tilt=seed-.5;
    vec2 p=fract(q)-.5-.16*tilt;
    vec2 dir=vec2(tilt.x,tilt.y+.001);
    dir=dot(dir,dir)>.0001 ? normalize(dir) : vec2(0.,1.);
    float t=dot(p,dir)/(.32+.088*seed.y);
    float side=dot(p,vec2(-dir.y,dir.x))+.038*t*t;
    float w=(.125+.079*seed.x)*(1.-t*t)*(1.-.26*t);
    float sd=abs(side)-w;
    float mask=1.-smoothstep(-pixel,pixel,sd);
    float vein=(1.-smoothstep(.0,.014+pixel,abs(side)))*.033/(.033+pixel);
    float light=.17+.39*seed.x+.24*seed.y+.25*t+.23*clamp(side/pixel,-1.,1.)*dir.x;
    light*=.56+.55*smoothstep(-.9,.34,t)+.24*sin(21.*t-19.*abs(side));
    value*=.99-.32*(1.-smoothstep(0.,.083,sd));
    value=mix(value,light+.17*vein,mask);
    relief=mix(relief,.43+.24*t+.17*vein+max(.0,-sd),mask);
    q=mat2(.8,.6,-.6,.8)*q+vec2(5.37,1.71);
  }
  return vec2(value,relief);
}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float pixel=max(length(dFdx(wp)),length(dFdy(wp)));
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  // IMG_3167/3169/3170. In the three clipped beds the gaps between
  // individual leaves show shaded wood and older olive foliage.
  if (wp.y>.45 && wp.y<1.86) {
    vec2 g=mat2(${W0.ax},${W0.cx},${W0.az},${W0.cz})*
           (wp.xz-vec2(${W0.ox},${W0.oz}));
    bool gateBed=abs(g.y-1.775)<.47 && g.x> -4.08 && g.x<0.;
    bool longBed=abs(g.x+5.60)<.76 && g.y>2.56 && g.y<15.78;
    bool endBed=abs(g.y-15.43)<.39 && g.x> -5.69 && g.x<.10;
    if (gateBed || longBed || endBed) {
      float tips=smoothstep(.8,gateBed ? 1.78 : 1.39,wp.y);
      vec3 interior=mix(vec3(.038,.043,.022),vec3(.069,.091,.041),tips);
      // IMG_3167. The lawn-facing side catches more reflected light
      // from pale paving than the narrow bed beside the gate.
      float lawn=gateBed ? 0. : smoothstep(.48,.93,wp.y);
      s.albedo=mix(vec3(.012,.014,.009),interior,detail);
      s.albedo*=1.+.55*lawn;
      // One diagonal projection across both runs avoids an axis
      // change at the corner. Fade the fine leaves as they recede.
      if (pixel<.029) {
        vec2 q=vec2(g.x+g.y,wp.y+.48*(g.x-g.y));
        float close=1.-smoothstep(.006,.029,pixel);
        vec2 spray=innerSpray(q*16.6,clamp(pixel*11.,.012,.18),.05+.28*detail);
        vec3 colour=mix(vec3(.002,.002,.001),interior*(.79+.18*lawn),spray.x);
        colour*=mix(vec3(.90,.94,1.04),vec3(1.12,1.06,.97),clump);
        s.albedo=mix(s.albedo,colour,close);
        s.height=.0034*close*spray.y;
        detail*=1.-.81*close;
        clump*=1.-.75*close;
      }
    }
  }
  s.height += 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function ph(){return de({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function uh({centre:t,depths:o,steps:e}){return de({key:"water",uniforms:{uBasin:{value:new cs(...t,...o)},uFlight:{value:e?new cs(...e.start,...e.forward):new cs},uBend:{value:new lt(...(e==null?void 0:e.bend)??[0,0],e!=null&&e.bend?2:e?1:0)}},physical:!0,surface:`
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
}`})}function mh(){return de({key:"pooltile",physical:!0,surface:`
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
}`})}function Fi(t=6){return de({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function vh(){const t=de({key:"lanternpane",transparent:!0,surface:`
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
}`});return t.transparent=!0,t.depthWrite=!1,t.side=ts,t}function za(t,o){return de({key:o,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function gh(){return de({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${p0(E0.ox)},${p0(E0.oz)});
  vec2 axis = vec2(${p0(E0.ax)},${p0(E0.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${p0(Ja.find(t=>t.side>0).bays[1])}
                          : ${p0(Ja.find(t=>t.side<0).bays[1])};
  float depth = across > 0. ? ${p0(se+.49)} : ${p0(se+.515)};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-depth);
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${p0(U0+Gs+.019)}) < .002
      && max(abs(matP.x),abs(matP.y)) < .301) {
    vec3 dye = vec3(.22,.027,.021);
    if (across > 0.) {
      // IMG_2537 crop: broken loops and angular marks on alternating
      // diagonals. Suggest the large printed strokes, not fine text.
      vec2 diagonal = vec2(matP.y-matP.x,matP.x+matP.y)*.7071-vec2(.083,.028);
      float row = floor(diagonal.y/.147+.5);
      vec2 mark = mod(diagonal+vec2(.07+.056*row,.0735),vec2(.14,.147)) - vec2(.07,.0735);
      float roundMark = abs(length(mark*vec2(1.19,.87))-.041);
      vec2 a = abs(mark);
      float bars = min(abs(a.x-.038),a.y);
      float angular = max(bars,max(a.x-.042,a.y-.051));
      float comb = max(min(abs(mark.x+.036),min(a.y,abs(a.y-.048))),max(a.x-.038,a.y-.05));
      float indexMark = mod(floor(diagonal.x/.14+.5+.4*row)+row,3.);
      float stroke = indexMark<1. ? roundMark : (indexMark<2. ? angular : comb);
      // aa is the full longest pixel footprint. The half-width
      // keeps a dark printed core at the shallow angle across the hall.
      float ink = 1.-smoothstep(.014-.5*aa,.020+.5*aa,stroke);
      float worn = clamp(.054+.37*fray+.23*trod-.16*f,.005,.58);
      // Filter the individual fibres once several tufts share a pixel.
      // Keep the printed shapes distinct on the shaded threshold.
      float fine = 1.-smoothstep(.004,.019,aa);
      vec3 weave = mix(vec3(.414,.213,.101),vec3(.007,.004,.003),ink*(1.-worn));
      c = weave * (.62 + .64*mix(.25,f,fine) + .36*n);
      s.bump = .22+.78*fine;
    } else {
      float seal = length(matP + vec2(0.,.13))-.063;
      float stem = max(abs(matP.x)-.009,matP.y+.13);
      c = mix(c,dye*(.67+f),1.-smoothstep(-aa,aa,min(seal,stem)));
    }
  }
  // The gate trough and the higher terrace beds use the coir batch
  // for recessed earth. Dark loam beneath the clipped leaves, 3170.
  if (wn.y>.9 && wp.x < -158. && wp.z>12. && wp.z<33.
      && min(abs(wp.y-.465),abs(wp.y-.457))<.001) {
    float chips=smoothstep(.55,.77,vnoise2(q*vec2(41.,63.)));
    c=mix(vec3(.128,.084,.048),vec3(.265,.174,.092),chips)*(.62+.93*f+.51*n);
    s.ao*=.76;
    #ifdef GATE_PLANT_AO
      // The raised terrace soil is screened by the hedge overhead.
      if (abs(wp.y-.457)<.001) {
        s.ao*=.24;
        c*=vec3(.43,.46,.48);
      }
    #endif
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
}`})}function wh(){return de({key:"soilmound",surface:`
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
}`})}function xh(t,o,e){const n=t.painted,c=t.ironBlack,s=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(c,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),Qa(o(n),Array.from({length:25},(m,p)=>{const l=-5.22+p*.052,r=2.98-.4*(l+4.6)**2;return[[11.72,2.69,l],[11.72,r,l],[11.36,r,l],[11.36,2.69,l]]}));for(let m=0;m<12;m++){const p=-5.074+m*.079;e(s,11.51,11.55,p,p+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const m of[-5.66,-3.39]){e(n,11.65,11.78,m-.63,m+.63,4,5.92),e(s,11.63,11.66,m-.5,m+.5,4.1,5.72);for(let p=0;p<24;p++)e(s,11.592,11.633,m-.48,m+.48,4.11+p*.066,4.161+p*.066);e(n,11.55,11.79,m-.66,m+.66,5.73,5.85)}function a(m,p,l,r,d,f,i){const w=m-l/2,b=m+l/2,x=(S,M,k,A,I,T,_)=>e(S,M,k,p+(f>0?A:-I),p+(f>0?I:-A),r+T,r+_),z=i==="gate";z||x(t.glass,w,b,0,.035,0,d);for(const S of[w-.06,b])x(n,S,S+.06,-.012,z?.11:.122,-.04,d+.065);if(x(n,w-.09,b+.09,0,.11,d,d+.085),x(t.terracotta,w-.08,b+.08,0,.14,-.04,0),i==="grille"){for(let S=w;S<=b;S+=.106)x(c,S,S+.016,.118,.134,0,d);for(const S of[0,.19,d*.53,d-.18,d-.025])x(c,w,b,.104,.126,S,S+.024);for(const S of[w,b-.032])x(c,S,S+.032,.035,.14,0,d);x(s,m-.024,m+.024,.034,.06,0,d);return}const y=Math.ceil(l/.088);for(let S=0;S<y;S++){const M=w+S*l/y;x(S%5===1?t.timberBench:s,M,M+l/y-.003,.034,.063,.01,d)}for(const S of[w,m-.024,b-.048])x(s,S,S+.048,.06,.081,0,d);if(z){for(const S of[.01,d-.13])x(s,w,b,.064,.085,S,S+.112);x(t.brass,b-.14,b-.084,.064,.108,.89,1.04),x(t.steel,b-.22,b-.085,.106,.135,.96,.985)}else for(let S=.07;S<d-.06;S+=.06)x(s,w+.04,b-.04,.061,.09,S,S+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[m,p,l]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(m,p,l,1.58,1.55,1,"grille");for(const[m,p,l]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(m,p,l,4.19,1.56,1,"shutter");for(const[m,p]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(m,p,1.38,4.05,1.63,-1,"shutter");for(const[m,p,l]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(n,m,p,l-.22,l+.108,6.18,6.36),e(n,m,p,l-.16,l+.045,6.36,6.47);e(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const m of[11.87,12.91])e(s,m,m+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const m of[29.55,31.97]){const p=m<31;e(n,p?m-.03:32,p?29.68:32.18,-1.9,-1.635,.32,1.15),e(n,p?m:32,p?29.68:m+.17,-1.86,-1.67,1.15,3.2),e(n,m-.03,m+.2,-1.9,-1.64,1.57,1.606)}Qa(o(n),Array.from({length:43},(m,p)=>{const l=Math.cos(Math.PI*(1-p/42)),r=30.845+1.155*l,d=3.12-.63*(1-Math.sqrt(1-l*l));return[[r,d,-2.08],[r,3.15,-2.08],[r,3.15,-1.765],[r,d,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(n,27.19,28,.832,.875,.42,.998);for(const m of[27.19,27.94])e(n,m,m+.06,.875,1.035,.42,.998);for(const[m,p]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(n,m,p,.947,1.08,.41,.91),e(n,m,p,.932,1.08,.91,.938);e(n,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(c,31.95,32.02,-1.88,-1.21,2.95,3.006),e(c,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(c,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const m of[31.86,32.056])for(const p of[-1.44,-1.226])e(c,m,m+.02,p,p+.02,2.58,2.89);const h=jr(new P0(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const u=X5();u.name="cast-lid";const g=o(u);for(let m=0;m<48;m++){let p=function(d,f){const i=29.99+Math.cos(d)*.192;return[i,oo(i)+f,-.63+Math.sin(d)*.192]};const l=m*Math.PI/24,r=(m+1)*Math.PI/24;for(const d of[1,-1]){const f=d>0?.004:-.01,i=[0,d,0],w=g.vertex([29.99,oo(29.99)+f,-.63],i,0,0),b=x=>g.vertex(p(x,f),i,.192*Math.cos(x),.192*Math.sin(x));g.tri(w,b(d>0?r:l),b(d>0?l:r))}g.quad(p(l,-.01),p(l,.004),p(r,.004),p(r,-.01))}for(const[m,p,l]of[[0,9.79,-1.06],[0,Za,1.06],[An[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let r=m;r<p;r+=.54){const d=Math.min(p,r+.54);e(n,r,d,l-.06,l+.06,.21,oo(r)+.114),e(n,r,d,l-.049,l+.049,oo(r)+.112,oo(r)+.124)}for(const m of[.45,26.08]){const p=oo(m);for(let l=0;l<57;l++)e(h,m-.055,m+.055,-1+l*.035,-.982+l*.035,p-.004,p+.007);for(const l of[m-.066,m+.055])e(h,l,l+.011,-1,1,p-.008,p+.008)}for(const[m,p,l]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const r=oo(m)+(m<4?.075:.007);e(h,m-l/2,m+l/2,p-l*.42,p+l*.42,r-.03,r),e(h,m-l*.46,m+l*.46,p-l*.38,p+l*.38,r,r+.004);for(let d=-5;d<=5;d++){const f=m+d*l*.075;e(h,f-.004,f+.004,p-l*.34,p+l*.34,r+.004,r+.006)}}for(const[m,p]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const l=oo(m),r=m===1.8?2.83:.61;if(e(t.ironGreen,m-.065,m+.065,p-.065,p+.065,l,l+r),e(t.lanternPane,m-.11,m+.11,p-.11,p+.11,l+r-.16,l+r+.042),e(c,m-.133,m+.133,p-.133,p+.133,l+r+.04,l+r+.086),r>1){for(let d=0;d<9;d++){const f=.18-.017*d;e(c,m-f,m+f,p-f,p+f,l+r+.086+d*.02,l+r+.106+d*.02)}e(t.steel,m-.16,m+.16,p-.02,p+.086,l+2.28,l+2.39)}}}const X2=()=>de({key:"eva-pressed-clay",surface:v3+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${p0(Ke.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${p0(Ke.face.porch)};
  bool tread=face==${p0(Ke.face.tread)};
  float approach=smoothstep(${p0(Ke.blendStart)},${p0(Ke.end)},uv.x);
  float pitch=(porch||tread)?${p0(Ke.porch.pitch)}:${p0(Ke.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${p0(Ke.porch.halfJoint)}:mix(${p0(Ke.clay.halfJoint)},${p0(Ke.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${p0(Ke.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),K2=()=>de({key:"eva-lime",surface:`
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
}`}),Z2=()=>de({key:"eva-earth",surface:`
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
}`});function bh(t,o=1,e=!0){const n=new hs;n.name="W2",n.position.set(qo.ox,0,qo.oz),n.rotation.y=Math.atan2(-qo.az,qo.ax);const c=X2(),s=K2(),a=Z2(),h=new Map;function u(M){return h.has(M)||h.set(M,new Ae),h.get(M)}function g(M,k,A,I,T,_,P){u(M).box(k,_,I,A,P,T)}function m(M,k,A,I,T,_=0,P=!1){const G=[k,...f1.filter(L=>L>k&&L<A),A];function E(L,R){return[L,oo(L)+_,R+(P?Ss(L):0)]}for(let L=1;L<G.length;L++){const R=G[L-1],D=G[L];u(M).quadUV(E(R,I),E(R,T),E(D,T),E(D,I),[R,I],[R,T],[D,T],[D,I])}}let p=0;for(const M of Ke.drains)m(c,p,M-Ke.drainHalfWidth,-1,1),m(t.ironBlack,M-Ke.drainHalfWidth,M+Ke.drainHalfWidth,-1,1),p=M+Ke.drainHalfWidth;m(c,p,zo,-1,1,0,!0);const l=M=>{const[k,A]=O0(qo,...ft(Es,Ke.ramp.end,-M));return[k,.5,A]};u(c).quadUV([zo,oo(zo),Ss(zo)-1],[zo,oo(zo),Ss(zo)+1],l(1.05),l(-1.05),[zo,-1],[zo,1],[zo+Ke.gate-Ke.ramp.end,1.05],[zo+Ke.gate-Ke.ramp.end,-1.05]),m(t.lawn,0,9.9,-6,-1,.07);for(const[M,k,A]of[[0,Za,3.6],[An[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])m(a,M,k,1,A,.06);for(const[M,k,A]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){m(c,M,k,1,A);for(const I of[M-.11,k])g(s,I,I+.11,1.1,A,.25,oo(I)+.115)}m(c,20.78,23.61,-1.5,-1),m(c,11.45,16.3,-1.82,-1),m(c,9.9,11.45,-5.15,-1),g(s,9.79,9.9,-6,-1,.26,oo(9.9)+.12),m(a,9.9,11.45,-6,-5.15,.06),g(s,9.9,11.45,-5.25,-5.15,.26,.918),m(c,24.24,29.5,1,1.24),g(s,24.32,28.55,1.21,3.24,.3,.67);function r(M,k,A,I,T=2){g(s,M,k,A,I,0,oo((M+k)/2)+T)}r(2.9,3.12,3.6,10.1);for(const M of[6.5,10.84,15.19])r(M,M+.19,3.71,10.4,1.86);r(2.9,6.025,3.49,3.71),r(6.975,15.19,3.49,3.71),r(15.19,15.41,3.6,4.72),r(15.19,18.9,4.51,4.73),r(20.5,24.25,4.51,4.73),g(t.timber,6.025,6.975,3.58,3.67,.73,2.69),g(t.timber,18.9,20.5,4.54,4.65,.6,2.68),r(11.66,11.86,-6.35,-1.801,5.7),r(11.45,11.69,-6.2,-5.075),r(11.45,11.69,-4.125,-1.78),g(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),r(11.69,11.92,-3.52,-1.8,5.68),r(12.94,16.3,-3.52,-1.8,5.68),g(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),g(s,11.92,12.94,-3.52,-1.8,2.91,6.45),g(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),r(16.3,20.78,-3.51,-1.5,5.65),r(23.61,29.54,-3.51,-1.49,5.72),g(s,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[M,k]of[[16.3,20.78],[23.61,29.54]]){g(t.painted,M,k,-1.5,-1,0,oo(M)+.29);const I=oo(M)+.29;g(a,M+.066,k-.066,-1.5+.01,-1.078,I,I+.022),g(s,M,k,-1.078,-.992,I,I+.067);for(const T of[M,k-.066])g(s,T,T+.066,-1.5,-1.078,I,I+.067)}r(29.54,29.68,-3.51,-1.8,5.77),r(32,34.2,-3.51,-2.27,5.77),g(s,29.68,32,-3.51,-1.8,3.13,6.31);function d(M,k,A,I,T,_,P=Ke.face.tread){const G=u(t.terracotta),E=[[M,_,A],[M,_,I],[k,_,I],[k,_,A]],L=E.map(([D,,j])=>[D,T,j]);G.quad(L[3],L[2],L[1],L[0]);for(let D=0;D<4;D++){const j=(D+1)%4;G.quad(L[D],L[j],E[j],E[D])}const R=u(c);R.seed=P,R.quadUV([M,_,A],[M,_,I],[k,_,I],[k,_,A],[M,A],[M,I],[k,I],[k,A]),R.seed=Ke.face.lane}d(29.68,32,-3.51,-1.8,.3,.82,Ke.face.porch),g(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),g(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),d(29.68,30.82,-1.57,-1.235,.68,.696),d(29.68,30.82,-1.8,-1.56,.804,.82);const f=(M,k)=>[M,oo(M)+k,Ss(M)-1],i=(M,k)=>[[30.82,k,-1.8],f(30.82,M),f(32,M),[32,k,-1.8]];Qo(u(t.painted),i(0,.805),0,.32);const w=Y5();w.name="porch-mat",Qo(u(w),i(.015,.82),.015);for(const[M,k,A]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const I=(_,P)=>[_,oo(_),P],T=_=>Ss(_)-1;u(c).quadUV(I(M,A),I(M,T(M)),I(k,T(k)),I(k,A),[M,A-Ss(M)],[M,-1],[k,-1],[k,A-Ss(k)])}function b(M,k,A,I,T,_){const P=(G,E)=>[G,oo(G)+T,E];Qo(u(_),[P(M,I),P(M,Ss(M)-1-A),P(k,Ss(k)-1-A),P(k,I)],0,.25)}const x=34.18,z=(M,k)=>[M,oo(M)+.19,k];b(32.08,x-.08,0,-2.27,.17,s),Qo(u(a),[z(32.08,-2.27),z(32.08,Ss(32.08)-1.081),z(x-.08,Ss(x-.08)-1.081),z(x-.08,-2.27)],.02);for(const M of[32,x-.08])b(M,M+.08,0,-2.27,.24,s);const y=(M,k)=>[M,oo(M)+.24,Ss(M)-1-k];Qo(u(s),[y(32.08,.081),y(32.08,0),y(x-.08,0),y(x-.08,.081)],.07),b(x,zo,0,-1.96,.17,s),r(34.18,zo,-2.32,-1.91,2.27);const S=zo-32.94;u(s).obox(32.94+S/2,.85,.985,-.1724,S*1.024,1,0,2.78),m(c,29.5,zo,1,1.5,0,!0),r(24.24,25.01,1.04,1.23,2.08),r(26.02,28.65,1.04,1.23,2.08),r(24.24,24.44,1.23,3.43,2.08),r(24.24,28.65,3.14,3.43,5.68),g(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Qa(u(t.painted),Array.from({length:31},(M,k)=>{const A=24.82+k*.047,I=2.91-.31*(A-25.5)**2;return[[A,2.66,.98],[A,I,.98],[A,I,1.32],[A,2.66,1.32]]}));for(const M of[24.9,26.02])g(s,M,M+.11,.986,1.31,.32,2.69);for(const[M,k]of[[24.24,24.9],[26.13,28.42]])g(s,M,k,1.006,1.262,2.61,2.716);g(s,24.207,24.47,1.262,3.19,2.61,2.716),r(29.84,32.04,.99,3.43,5.68),g(s,28.65,29.84,1.04,3.42,3.01,6.26),g(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),g(t.painted,28.65,29.84,.93,1.96,.45,.71),g(t.painted,28.65,29.84,1.22,1.96,.71,.87),g(s,28.42,28.65,1.04,3.43,.42,6.26),g(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),g(s,32.04,32.94,.46,3.42,2.7,6.26),g(t.terracotta,32.04,32.94,.43,.66,.4,.57),g(s,31.91,32.04,.46,1.02,.31,6.26),g(s,32.94,33.05,.44,1.03,.31,6.26),d(28.65,29.84,.918,1.23,.71,.725),d(28.65,29.84,1.216,1.96,.87,.885),xh(t,u,g),e&&$2(u,t,o);for(const[M,k]of h){const A=new _e(k.build(),M);A.name=M===c?"W2-clay":M===s?"W2-lime":M===a?"W2-earth":"W2-"+(Object.keys(t).find(I=>t[I]===M)??(M.name||"leaves")),A.castShadow=A.receiveShadow=!0,n.add(A)}return n}function yh(t,o){const e=new hs;e.name="W2-planting",e.position.set(qo.ox,0,qo.oz),e.rotation.y=Math.atan2(-qo.az,qo.ax);const n=new Map;$2(a=>(n.has(a)||n.set(a,new Ae),n.get(a)),t,o);const c=new Set(Object.values(t)),s=Array.from(n,([a,h])=>{const u=new _e(h.build(),a);return u.name="W2-"+(Object.keys(t).find(g=>t[g]===a)??"leaves"),u.castShadow=u.receiveShadow=!0,e.add(u),u});return n.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const a of s)a.geometry.dispose(),c.has(a.material)||a.material.dispose()},e}function hr(t,o,e,n,c,s=c*.86){const[a,h]=ft(o,e,n);return{id:t,x:a,z:h,angle:Math.atan2(o.az,o.ax),along:c,across:s}}const{along:tc,across:ec}=wo.pebbleMat,J2={id:"B0",lanes:Ds,rectangles:ss,mats:[hr("walkway",E0,(tc[0]+tc[1])/2,(ec[0]+ec[1])/2,(tc[1]-tc[0])/2,(ec[1]-ec[0])/2),hr("inner",uo,4.85,0,.76),hr("miguel",yo,4.9,0,.8)]};function fr(t){return{value:new cs(t.ox,t.oz,t.ax,t.az)}}function Mh(t){const o=u5(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:fr(Es),uSouth:fr(Po),uGateway:fr(W0),uDeck:{value:new cs(Le.x0,Le.x1,Le.z0,Le.z1)}}}function sa(t,o){const e=t.map(c=>c[0]),n=t.map(c=>c[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function Q2(t){return sa(t.flatMap(({x0:o,x1:e,z0:n,z1:c})=>[[o,n],[e,c]]),0)}const Tn={cervantes:oi(0),west:Xe(2,0),eva:nn(0),east:nn(zo),south:zn(0,0),alberto:Xe(Ca,0)},ca=[{id:"B0",bounds:d1,joins:["cervantes","east","south","alberto"],surface:J2},{id:"E1",bounds:sa([Tn.alberto,Xe(Ua,0)],6),joins:["alberto"]},{id:"W1",bounds:sa([Tn.west,Tn.cervantes,Xe(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:sa([aa(-2,-2),aa(-2,10.5),aa(53,-2),aa(53,10.5),Tn.west,Tn.eva],3),joins:["west","eva"]},{id:"W2",bounds:sa([Tn.eva,Tn.east],4),joins:["eva","east"]},{id:"MP2",bounds:sa(Oa.flatMap(({a:t,b:o,l:e,r:n,t:c,s})=>[zn(t,e),zn(t,c),zn(o,n),zn(o,s)]),4),joins:["south"]}],u1=Q2(ca.map(t=>t.bounds)),zh={x0:-245,x1:-75,z0:-35,z1:135},tl=Q2([zh,U3,sa([[u1.x0,u1.z0],[u1.x1,u1.z1]],12)]),Sh=ca.flatMap(t=>t.surface?[t.surface]:[]);function kh(t,o,e){const n=[{id:"W1",build:()=>_5(o,e)},{id:"W2",build:()=>yh(o,e)}],c=new Set(ca.map(a=>a.id));if(c.size!==ca.length)throw Error("Duplicate section ID");for(const[a,[h,u]]of Object.entries(Tn)){const g=ca.filter(m=>m.joins.includes(a));if(g.length!==2||g.some(({bounds:m})=>h<m.x0||h>m.x1||u<m.z0||u>m.z1))throw Error("Unpaired or uncovered join "+a)}const s=n.map(({id:a,build:h})=>{if(!c.delete(a))throw Error("Unknown or duplicate garden "+a);const u=ca.find(l=>l.id===a).bounds;let g;function m(){g==null||g.userData.dispose(),g=void 0}function p(l,r,d){const f=Math.hypot(Math.max(0,u.x0-l,l-u.x1),Math.max(0,u.z0-r,r-u.z1));if(!g&&f<=26)g=h(),t.add(g),g.updateWorldMatrix(!0,!0);else if(g&&f>(d?26:32))m();else return!1;return!0}return{update:p,release:m}});return{update(a,h,u=!1){let g=!1;for(const m of s)m.update(a,h,u)&&(g=!0);return g},dispose(){for(const a of s)a.release()}}}function Ph(){const t=wi.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
// PILOT_PCSS
// Only pilotMaterial binds the penumbra parameters and sun visibility.
// Keep the standard Three.js shadow lookup for ordinary props in view.
#ifdef PILOT_RECEIVER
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
#define BASE_SHADOW_LOOKUP getShadowOrig
#else
#define BASE_SHADOW_LOOKUP getShadow
#endif
float BASE_SHADOW_LOOKUP(`;wi.shadowmap_pars_fragment=t.replace("float getShadow(",o)}function Ni(t,o,e,n){const c=n??u1,s=n??tl,a=new lt((c.x0+c.x1)/2,2,(c.z0+c.z1)/2);t.target.position.copy(a),t.target.updateMatrixWorld();const h=a.clone().addScaledVector(o,200);t.position.copy(h),t.updateMatrixWorld();const u=t.shadow.camera;u.position.copy(h),u.lookAt(a),u.updateMatrixWorld(!0);const g=u.matrixWorldInverse.copy(u.matrixWorld).invert(),m=n?[n]:ca.map(A=>A.bounds);let p=1/0,l=-1/0,r=1/0,d=-1/0;const f=new lt;for(const A of m)for(const I of[A.x0-3,A.x1+3])for(const T of[A.z0-3,A.z1+3])for(const _ of[n?-4:-.5,8])f.set(I,_,T).applyMatrix4(g),p=Math.min(p,f.x),l=Math.max(l,f.x),r=Math.min(r,f.y),d=Math.max(d,f.y);let i=1/0,w=-1/0;for(const A of[s.x0,s.x1])for(const I of[s.z0,s.z1])for(const T of[n?-4:-1,14])f.set(A,T,I).applyMatrix4(g),i=Math.min(i,-f.z),w=Math.max(w,-f.z);u.left=p,u.right=l,u.bottom=r,u.top=d,u.near=Math.max(.5,i-5),u.far=w+5,u.updateProjectionMatrix();const b=l-p,x=d-r,z=e/Math.max(b,x),y=Math.min(e,Math.max(256,Math.ceil(b*z/64)*64)),S=Math.min(e,Math.max(256,Math.ceil(x*z/64)*64));t.shadow.mapSize.set(y,S),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const M=u.far-u.near,k=Math.max(b,x)/e;return t.shadow.bias=-.05/M,t.shadow.normalBias=k*2.6,t.shadow.radius=1,Ee.uPcss.value.set(M,k,2*Math.tan(.265*Math.PI/180),14),{range:M,texelM:k}}const Bi="villacana-pilot-settings-v2";class Vi{constructor(o={}){j0(this,"value");j0(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(Bi)??"{}")}catch{}this.value={...qi,...e,...o},this.value.quality in Wn||(this.value.quality=qi.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(Bi,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function Ah(){const{scene:t}=await new Ll().loadAsync(Ql("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(Ln.x,Ln.soil-.012,Ln.z),t.rotation.y=Ln.turn*Math.PI/180,t.traverse(o=>{var c;if(!(o instanceof _e))return;const e=o.material,n=e.name==="banana-leaf";o.material=de({key:e.name,params:{side:ts,map:e.map,alphaTest:e.alphaTest},translucency:n,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(c=e.normalMap)==null||c.dispose(),o.material.addEventListener("dispose",()=>{var s;return(s=e.emissiveMap)==null?void 0:s.dispose()}),e.dispose()}),t}const Bc=Gc.terraces.find(t=>t.id==="north-pool-north-patios"),N1=Gc.terraces.find(t=>t.id==="north-pool-west-terrace"),Oo=N1.rise,$i=N1.outline,oc=N1.planting,e1=Bc.rise,Eh=Bc.planting;function el({outline:t,openings:o,rise:e,edges:n}){return n.map(({kind:c},s)=>{const a=t[s],h=t[(s+1)%t.length],u=Math.hypot(h[0]-a[0],h[1]-a[1]),g=(h[0]-a[0])/u,m=(h[1]-a[1])/u,p=(d,f=0)=>[a[0]+g*d+m*f,a[1]+m*d-g*f],l=o.find(d=>d.edge===s),r=l?[[0,l.at],[l.at+l.width,u]]:[[0,u]];return{kind:c,point:p,dx:g,dz:m,len:u,solid:r,cut:l,rise:e}})}const ol=el(Bc),un=el(N1);function Ih(t,o){const e=[],{thickness:n,coping:c}=N1.face;for(const{point:s,kind:a,dx:h,dz:u,len:g,cut:m,rise:p}of un){const l=(T,_,P,G,E,L,R)=>{const[D,j]=s((_+P)/2,(G+E)/2);T.obox(D,j,h,u,P-_,E-G,L,R)};if(!m){if(e.push(s(0)),a==="house")continue;l(t.stucco,-.04,g+.04,0,n,-.06,p-.005),a==="face"&&l(t.painted,-.04,g+.04,-c.overhang,n,p-.005,p+c.height);continue}const{stair:r,width:d}=m,f=p/r.risers,i=(r.risers-1)*r.tread;e.push(s(0),s(0,i),s(d,i),s(d));for(const T of[-n,d])l(t.stucco,T,T+n,0,i,-.06,p-.005),l(t.painted,T,T+n,0,i,p-.005,p+c.height);const w=(T,_,P)=>{const[G,E]=s(T,_);return[G,P,E]};for(let T=0;T<r.risers;T++){const _=T*r.tread,P=T*f,G=T===r.risers-1;l(t.terra,0,d,_,G?_+.04:i,P,P+f-(G?.004:0));const E=Math.round(d/(f*.8));o.quadUV(w(0,_-.002,P),w(d,_-.002,P),w(d,_-.002,P+f),w(0,_-.002,P+f),[0,0],[E,0],[E,1],[0,1])}const b=d-.08,x=.12,z=i+.35,y=T=>f+.9+(p-f)*(T-x)/(z-x);for(const T of[x,i/2,z]){const _=f*Math.min(r.risers,1+Math.floor(T/r.tread));l(t.ironB,b-.02,b+.02,T-.02,T+.02,_-.004,y(T)),l(t.ironB,b-.049,b+.049,T-.05,T+.05,_-.003,_+.012),l(t.ironB,b-.031,b+.031,T-.031,T+.031,_+.011,_+.037),l(t.ironB,b-.025,b+.025,T-.025,T+.025,y(T)-.067,y(T)-.036)}const S=t.ironB,M=.0225,k=T=>[w(b-M,T,y(T)-M),w(b+M,T,y(T)-M),w(b+M,T,y(T)+M),w(b-M,T,y(T)+M)],A=k(x-M),I=k(z+M);S.quad(...A),S.quad(I[3],I[2],I[1],I[0]);for(let T=0;T<4;T++){const _=(T+1)%4;S.quad(A[T],I[T],I[_],A[_])}}o.horizontal(e,Oo),Ch(t,Oo,o)}const Ws=.45,sl=[[[-5.32,2.98],[-5.53,3.49],[-5.69,4.12],[-5.82,4.94],[-5.79,5.88],[-5.54,9.48]],[[-5.46,10.8],[-5.34,12.17],[-5.93,14.83],[-5.76,15.19],[-5.42,15.41],[-.22,15.43]]],m1={table:[-2.39,5.61],shade:[-4.33,6.45],fire:[-3.97,5.82],grey:[-3,10.95]},ra=([t,o])=>ft(W0,t,o),D1=sl.map(t=>t.map(ra)),[Th,qh]=sl;function nl(t,o,e,n){const c=o[0]-t[0],s=o[1]-t[1],a=Math.hypot(c,s);return{line:(u,g=0)=>Array.from({length:13},(m,p)=>{const l=p/12,r=(2-u)*e+n*4*l*(1-l)-g;return ra([t[0]+c*l-s*r/a,t[1]+s*l+c*r/a])})}}const zc=nl([-3.86,2.6],[-4.78,3.27],.32,.048),Sc=nl([-5.12,9.67],[-5.05,10.52],.3,.013),Jn=[...[[-.12,1.62],[-3.6,1.62],[-3.79,1.83]].map(ra),...zc.line(2),...Th.map(ra),...Sc.line(2),...qh.map(ra),...[[.54,15.43],[.54,11.43],[.22,7.08],[-.12,2.49]].map(ra)];function _h(t,o){return t<-177||t>-160||o<21||o>37?!1:fo(t,o,Jn)||D1.some(e=>ys(t,o,e)<.47)||Gh.some(e=>fo(t,o,e)||ys(t,o,e)<.2)}const Gh=[zc,Sc].map(t=>{const o=[...t.line(0),...t.line(2).reverse()];return[...o,o[0]]});function Dh(t,o){const e=t.slice(1).map(([s,a],h)=>Math.atan2(a-t[h][1],s-t[h][0])),n=[],c=(s,a,h=o)=>{n.push([t[s][0]+h*Math.cos(a),t[s][1]+h*Math.sin(a)])};for(const s of[1,-1]){const a=s===1?0:t.length-1,h=e[s===1?0:e.length-1];for(let u=0;u<=16;u++)c(a,h+s*Math.PI/2+Math.PI*(1-u/16));for(let u=a+s;u>0&&u<t.length-1;u+=s){const g=e[u-1],m=e[u];c(u,(g+m)/2+s*Math.PI/2,o/Math.cos((m-g)/2))}}return n}const Wh=[[-3.1,.52],[-6.42,.58],[-6.46,2.4],[-6.99,3.11],[-7.09,4.36],[-6.87,9.45],[-6.75,10.34],[-6.41,11.62],[-6.05,12.47],[-5,12.19],[-4.88,9.69],[-5.54,5.88],[-5.4,4.04],[-5.06,3.41],[-3.54,2.73]],al=Wh.map(ra);function Lh(t,o){const e=([m,p],l)=>[m,l,p],n=t.painted.seed,c=o.seed;t.painted.seed=o.seed=3170,o.horizontal(Jn,Ws),o.horizontal(al,.009);const s=(m,p)=>{t.painted.quad(e(p,-.02),e(p,Ws),e(m,Ws),e(m,-.02))},a=zc.line(2),h=Sc.line(2),[u,g]=D1;s(Jn[0],Jn[1]),s(Jn[1],Jn[2]),s(Jn[2],a[0]),s(a[a.length-1],u[0]),s(u[u.length-1],h[0]),s(h[h.length-1],g[0]);for(const m of D1){const p=[[.27,-.035],[.27,.457],[.268,.464],[.261,.47],[.22,.47],[.214,.465],[.212,.457]],l=p.map(([r])=>Dh(m,r));for(let r=1;r<l.length;r++){const d=l[r-1],f=l[r],i=p[r-1][1],w=p[r][1];for(let b=0;b<d.length;b++){const x=(b+1)%d.length;t.painted.quad(e(d[b],i),e(d[x],i),e(f[x],w),e(f[b],w))}}t.coir.horizontal(l[l.length-1],.457)}for(const m of[zc,Sc])for(let p=0;p<3;p++){const l=Ws*(p+1)/3,r=m.line(p),d=m.line(p,.014),f=m.line(p+1,.014);p<2&&o.horizontal([...r,...f.slice().reverse()],l),t.painted.seed=3171;for(let i=1;i<r.length;i++){const w=d[i],b=d[i-1],x=r[i],z=r[i-1];t.painted.quad(e(w,l-.157),e(w,l-.028),e(b,l-.028),e(b,l-.157)),o.quad(e(x,l-.028),e(x,l),e(z,l),e(z,l-.028)),o.quad(e(w,l-.028),e(x,l-.028),e(z,l-.028),e(b,l-.028))}if(t.painted.seed=3170,p<2)for(const i of[0,r.length-1]){const[w,b]=i===0?[r[i],f[i]]:[f[i],r[i]];t.painted.quad(e(w,-.025),e(w,l),e(b,l),e(b,-.025))}}t.painted.seed=n,o.seed=c}function jh(t){const o=new Ae,e=[],{thickness:n,coping:c}=Bc.face,s=e1;for(const{kind:a,point:h,dx:u,dz:g,solid:m,cut:p}of ol){const l=(x,z,y,S,M,k,A)=>{const[I,T]=h((z+y)/2,(S+M)/2);x.obox(I,T,u,g,y-z,M-S,k,A)};if(e.push(h(0)),a==="house")continue;for(const[x,z]of m){const y=x===0?x-.02:x,S=p&&x===0?z:z+.02;l(t.stucco,y,S,0,n,-.06,s-.005),a==="face"&&l(t.painted,y,S,-c.overhang,n,s-.005,s+c.height)}if(!p)continue;const{at:r,width:d,stair:f}=p,i=r+d,w=f.tread,b=s/f.risers;e.push(h(r),h(r,w),h(i,w),h(i)),l(t.stucco,r,i,0,w,-.06,b-.004),l(t.stucco,r,i,w,w+.04,b-.006,s-.004),o.horizontal([h(r),h(r,w),h(i,w),h(i)],b);for(const x of[0,w]){const z=x===0?b:s;l(t.painted,r,i,x-.004,x+.052,z-.018,z+.006)}for(const x of[r-n,i])l(t.stucco,x,x+n,n-.002,w,-.06,s-.005),l(t.painted,x,x+n,n,w,s-.005,s+c.height)}return o.horizontal(e,s),Ih(t,o),Lh(t,o),o}const cl=[0,.2,.7,.7],rl=[.86,.2,1,.9],il=[0,0,.7,.7];function dr(t,o,e){const{at:n,turn:c=0}=Ho.furniture.find(r=>r.id===t),s=t==="nw-terrace-bistro"?".2,.205":".205,.2",a=c*Math.PI/180,h=Math.cos(a),u=Math.sin(a),[g,m,p,l]=o;return`{
    vec2 q=mat2(${h},${u},${-u},${h})*(wp.xz-vec2(${n.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${g},${m}),vec2(${p/2-.048},${l/2-.048}),.0205,.755);
      ${e.map(([r,d])=>`contact*=footprint(q-vec2(${r},${d}),vec2(${s}),.015,.455);`).join(`
`)}
    }
  }`}function pr(t,o){const{at:e,turn:n=0}=Ho.furniture.find(h=>h.id===t),c=n*Math.PI/180,s=Math.cos(c),a=Math.sin(c);return`{
    vec2 q=mat2(${s},${a},${-a},${s})*(wp.xz-vec2(${e.join(",")}));
    ${o}
  }`}function Rh(){const{table:t,shade:o,grey:e,fire:n}=m1;return de({key:"north-patio-stone",surface:M2+`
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
  vec2 stone = wp.xz;
  float stonePixel = length(fwidth(stone));
  bool gate = abs(vPSeed-3170.)<.01;
  float facePixel=max(length(dFdx(wp)),length(dFdy(wp)));
  if(gate){
    // Share the apron pattern with the public path. Register each
    // vertical lip to the cut of the stone on the tread directly above.
    float course=floor(wp.y/.15+.5);
    float down=.15*course-wp.y;
    if(course>0.) stone+=vec2(.53,-.78)*(.15*course);
    s.albedo=gateStone(stone,facePixel,step(2.5,course),s.rough,s.height);
    if(wn.y<.5){
      float wash=vnoise(wp*32.);
      float chip=(vnoise(wp*116.)-.5)*(1.-smoothstep(.005,.018,facePixel));
      float lip=1.-smoothstep(.001,.005+.008*wash,down);
      float nick=smoothstep(.56,.83,wash+.62*chip+.17*lip);
      s.albedo*=vec3(.59,.53,.48)*(.76+.49*wash+.65*chip-.29*nick+.48*lip);
      s.height+=.0013*chip-.002*nick-.001*lip;
      s.ao*=.52+.48*smoothstep(.0,.012,.028-down);
    }
    if(course<.5){
      // Continue the ground's IMG_3170 contact around the gate bed
      // where this apron covers the path surface (addGateBed).
      vec2 g=mat2(${W0.ax},${W0.cx},${W0.az},${W0.cz})*
             (wp.xz-vec2(${W0.ox},${W0.oz}));
      float toe=length(vec2(max(0.,-g.x-3.60),g.y-1.775))-.419;
      float grit=vnoise2(wp.xz*31.);
      float dust=(1.-smoothstep(.008,.04+.052*grit,toe))*(.43+.47*grit);
      s.albedo*=1.-dust*vec3(.38,.44,.52);
      s.rough=mix(s.rough,.98,dust);
      // Include both low planters along the stair and pool path.
      ${D1.map(c=>c.slice(1).map((s,a)=>`{
        vec2 a=vec2(${c[a].join(",")}), d=vec2(${s.join(",")})-a;
        vec2 q=wp.xz-a;
        toe=min(toe,length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-.27);
      }`).join(`
`)).join(`
`)}
      s.ao*=(.51+.49*smoothstep(.0,.064,toe))*(.76+.24*smoothstep(.0,.29,toe));
    }
  } else s.albedo = brokenStone(stone, stonePixel, s.rough, s.height);
  // Project the chair feet in the same GATE frame as the furniture.
  if(wn.y>.99 && abs(wp.y-${Ws.toFixed(3)})<.001 && wp.z>20.) {
    vec2 g = mat2(${W0.ax},${W0.cx},${W0.az},${W0.cz})*
             (wp.xz-vec2(${W0.ox},${W0.oz}));
    float contact=footprint(g-vec2(${t.join(",")}),vec2(.375,.84),.023,.755);
    vec2 seat=abs(g-vec2(${t.join(",")}))-vec2(.73,0.);
    contact*=footprint(seat,vec2(.2,.23),.0125,.45);
    contact*=footprint(seat-vec2(0.,.60),vec2(.2,.23),.0125,.45);
    float mast=min(length(max(abs(g-vec2(${o.join(",")}))-.215,vec2(0.))),
                   length(max(abs(g-vec2(${e[0].toFixed(2)},${e[1]}))-.215,vec2(0.))));
    contact*=.40+.60*smoothstep(.0,.084,mast);
    contact*=.46+.54*smoothstep(.13,.30,length(g-vec2(${n.join(",")})));
    // Indirect shadow from the tabletop. At sunset the light comes
    // mainly from the western sky over the hedge. Project a short soft
    // silhouette towards the gate, retaining individual foot contacts.
    float low=1.-smoothstep(.14,.48,uSunDir.y);
    vec2 offset=g-vec2(${t.join(",")})+low*vec2(-.08,.48);
    float covered=length(max(abs(offset)-vec2(.36,.81),vec2(0.)));
    contact*=1.-(.25+.26*low)*(1.-smoothstep(0.,.49,covered));
    s.ao*=contact;
  }
  if(wn.y>.99 && abs(wp.y-${e1.toFixed(3)})<.001) {
    float root=length(wp.xz-vec2(-175.35,7.));
    float contact=.38+.62*smoothstep(.19,.38,root);
    ${pr("np-patio-parasol",`
      float edge=length(max(abs(q)-.21,vec2(0.)));
      contact*=.40+.60*smoothstep(.0,.084,edge);`)}
    ${pr("np-patio-armchair",`
      contact*=footprint(q,vec2(.21),.015,.46);`)}
    ${pr("np-patio-dining-a",`
      if(dot(q,q)<3.24) {
        contact*=footprint(q,vec2(.84,.39),.02,.755);
        // Symmetric rows, three seats per side at 0.55 m centres.
        vec2 seat=abs(q)-vec2(.0,.75);
        contact*=footprint(seat,vec2(.21),.015,.46);
        contact*=footprint(seat-vec2(.55,0.),vec2(.21),.015,.46);
      }`)}
    s.ao*=contact;
  }
  if(wn.y>.99 && abs(wp.y-${Oo.toFixed(3)})<.001) {
    float contact=1.;
    ${dr("nw-terrace-table",cl,[[0,-.42]])}
    ${dr("nw-terrace-dining",rl,[[.61,-.55],[1.11,-.55],[.61,.95],[1.11,.95]])}
    ${dr("nw-terrace-bistro",il,[[-.62,0],[.62,0]])}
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
  } else if(!gate && abs(wn.y)<.5) {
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
}`})}function Ch(t,o,e){const n=t.painted;function c(d){const{at:f,turn:i=0}=Ho.furniture.find(M=>M.id===d),w=i*Math.PI/180,b=Math.cos(w),x=Math.sin(w);function z(M,k,A,I,T,_){const P=f[0]+b*M+x*k,G=f[1]-x*M+b*k;if(n.obox(P,G,b,-x,A,I,o+T,o+_),T>0){const E=(L,R)=>[P+(L*b*A+R*x*I)/2,o+T,G+(R*b*I-L*x*A)/2];n.quad(E(-1,-1),E(1,-1),E(1,1),E(-1,1))}}function y(M,k,A,I){for(const P of[-1,1]){for(const G of[-1,1])z(M+P*(A/2-.048),k+G*(I/2-.048),.041,.041,0,.728);z(M,k+P*(I/2-.048),A-.112,.032,.667,.725),z(M+P*(A/2-.048),k,.032,I-.112,.667,.725)}const T=8,_=(A-.06)/T;for(const P of[-1,1])z(M+P*(A/2-.015),k,.03,I,.725,.755),z(M,k+P*(I/2-.015),A-.06,.03,.725,.755);for(let P=0;P<T;P++)z(M+(P-3.5)*_,k,_-.004,I-.06,.726,.754)}function S(M,k,A,I=!1){const T=(_,P,G,E,L,R)=>I?z(M+P*A,k+_,E,G,L,R):z(M+_,k+P*A,G,E,L,R);for(const _ of[-1,1])T(_*.205,-.2,.03,.03,0,.42),T(_*.205,.2,.03,.03,0,.865);T(0,0,.46,.46,.42,.455);for(let _=0;_<5;_++){const P=.485+_*.08;T(0,.2,.397,.022,P,P+.057)}}return{table:y,chair:S}}const s=c("nw-terrace-table");s.table(...cl),s.chair(0,-.42,-1);const[a,h]=Ho.furniture.find(d=>d.id==="nw-terrace-folded-parasol").at;n.obox(a,h,1,0,.43,.43,o,o+.075),n.obox(a,h,1,0,.042,.042,o+.075,o+2.54),n.obox(a,h,1,0,.076,.076,o+2.51,o+2.56);const u=(d,f,i)=>{const w=d*Math.PI/8;return[a+i*Math.cos(w),o+f,h+i*Math.sin(w)]},g=d=>u(d,d%2?1.17:1.08,d%2?.117:.169),m=d=>u(d,2.2,d%2?.054:.08),p=d=>u(d,2.52,.032);for(let d=0;d<16;d++)e.quad(g(d),g(d+1),u(d+1,1.26,.02),u(d,1.26,.02)),e.quad(g(d),m(d),m(d+1),g(d+1)),e.quad(m(d),p(d),p(d+1),m(d+1));const l=c("nw-terrace-dining");l.table(...rl);for(const d of[-1,1])for(const f of[-.25,.25])l.chair(.86+f,.2+d*.75,d);const r=c("nw-terrace-bistro");r.table(...il);for(const d of[-1,1])r.chair(.62*d,0,d,!0)}const v1=29.04,kc=[1.3,2.2,4.7,5.6,6.5,7.4];function ll(t){const o=(t<0?29:21)*Math.PI/180,e=-.165,n=t*(To.gateway.opening[1]-.022),c=Math.cos(o),s=-t*Math.sin(o);return{a:e-.75*c,c:n-.75*s,da:c,dc:s}}function Fh(t,o){if(t<-3.6&&Math.hypot(t+3.6,o-1.775)<.419+.2)return!0;if(t<-1.116||t>8.96||o<-1.56||o>1.57)return!1;const e=(n,c,s,a)=>{const h=Math.max(n-t,0,t-c),u=Math.max(s-o,0,o-a);return h*h+u*u<.2*.2};if(t<-.1){const{a:n,c,da:s,dc:a}=ll(o<0?-1:1),h=Math.max(0,Math.min(.75,(t-n)*s+(o-c)*a));return Math.hypot(t-n-h*s,o-c-h*a)<.216}if(o<0)return e(.13,8.75,-1.33,-1.125);for(const n of kc)if(e(n-.4,n+.4,.79,1.36))return!0;return!1}function Nh(t,o){const e=Math.abs(o);if(t<-.56||t>.25||e<se-.326||e>se+.53)return!1;const n=(s,a,h,u)=>{const g=Math.max(s-t,0,t-a),m=Math.max(h-e,0,e-u);return g*g+m*m<.2*.2},c=se+.3;return o<0?n(-.33,.048,se-.126,c+.028)||n(-.36,-.28,se-.05,c):n(-.317,.043,se-.123,c+.026)||n(-.329,-.317,1.622,c+.026)||n(-.332,.036,se-.097,c+.022)||n(-.344,-.332,1.622,c+.022)}const fa=We(To.lane.to,[To.lane.to[0]-To.lane.from[0],To.lane.to[1]-To.lane.from[1]]),hl=.0101,Vs=.742,Bh=(t,o)=>ft(fa,-t+hl*o,o);function Vh(t,o){if(Math.abs(t-fa.ox)>2.1||Math.abs(o-fa.oz)>2.1)return!1;const[e,n]=O0(fa,t,o),c=-e+hl*n;return Math.abs(n)>=1.43||Math.abs(c)>=1.43?!1:c<-.705||c>.705&&Math.abs(n)>.705}function $h(t){const c=[[.244,-.012],[.244,.494],[.2424,.5],[.238,.5044],[.232,.506],[.191,.506],[.18534,.50366],[.183,.498],[.183,.465]],s=m=>{const p=m+.175,l=-.544+m,r=[ft(W0,l,1.775-p)];for(let d=0;d<=40;d++){const f=d*Math.PI/40;r.push(ft(W0,-3.6-p*Math.sin(f),1.775-p*Math.cos(f)))}return r.push(ft(W0,l,1.775+p)),r},a=t.painted,h=a.seed;a.seed=3170;const u=c.map(([m])=>s(m));a.horizontal(u[0],c[0][1],!1);const g=(m,p)=>{const[l,r]=u[m][p];return[l,c[m][1],r]};for(let m=0;m<u[0].length;m++){const p=(m+1)%u[0].length;for(let l=1;l<c.length;l++)a.quad(g(l-1,m),g(l-1,p),g(l,p),g(l,m))}a.seed=h,t.coir.horizontal(u[u.length-1],c[c.length-1][1])}function Uh(t){const o=(e,n,c,s)=>{const a=s.map(([h,u])=>Bh(h,n*u));n<0&&a.reverse(),e.horizontal(a,c);for(let h=0;h<a.length;h++){const[u,g]=a[h],[m,p]=a[(h+1)%a.length];e.quad([u,-.012,g],[m,-.012,p],[m,c,p],[u,c,g])}};for(const e of[1,-1]){const n=e>0,c=n?5.91:1.67,s=n?7.34:1.81,a=Vs,h=.886,u=h-.006,g=t.painted.seed;t.painted.seed=n?2800:2197,o(t.painted,e,n?.5:.208,[[a,a],[c,a],[c,h],[h,h],[h,s],[a,s]]),t.painted.seed=g,n?o(t.coir,e,.385,[[u,u],[c,u],[c,2.09],[1.93,2.09],[1.93,s],[u,s]]):o(t.coir,e,.138,[[u,u],[c,u],[c,s],[u,s]])}}function Oh(t){const[,o,e]=Ds.find(h=>h.id==="cervantes").pts,n=We(o,[e[0]-o[0],e[1]-o[1]]),c=(h,u,g,m,p,l,r)=>{const[d,f,i,w]=Ve(n,u,g,-p,-m),b=([x,z],y)=>[x,y,z];h.quad(b(w,l),b(i,l),b(i,r),b(w,r)),h.quad(b(f,l),b(d,l),b(d,r),b(f,r)),h.horizontal([d,f,i,w],r)};c(t.stucco,.9,6,1.9,2.16,-.02,1.85),c(t.painted,.91,5.99,1.87,2.19,1.85,1.91),Ro(t.painted,n,1.85,.91,5.99,-1.9,-1.87),Ro(t.painted,n,1.85,.91,5.99,-2.19,-2.16),c(t.painted,.9,6,1.93,2.13,1.91,1.97),c(t.painted,1.8,5.1,.75,.87,0,.2);const[s,a]=ft(n,3.45,-1.385);t.coir.obox(s,a,n.ax,n.az,4.55,1.045,-.01,.138)}function Hh(t){const o=new Ae,e=(s,a,h,u,g,m)=>{const[p,l]=ft(fa,-(s+a)/2,(h+u)/2);o.obox(p,l,fa.ax,fa.az,a-s,u-h,g,m)};o.seed=-1,e(.768,1.205,-Vs,Vs,-.006,.0015),o.seed=0,e(.9,1.06,-Vs,Vs,.0015,.003),o.seed=1,e(.9,.914,-Vs,Vs,.003,.006),e(1.046,1.06,-Vs,Vs,.003,.006);for(let s=0;s<=49;s++){const a=(s-24.5)*.03;e(.914,1.046,Math.max(-Vs,a-.008),Math.min(Vs,a+.008),.003,.006)}const n=de({key:"elena-corner-drain",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 axis = normalize(vec2(19.67,33.76));
  vec2 rel = wp.xz-vec2(-145.08,52.69);
  float along = dot(rel,vec2(-axis.y,axis.x));
  float across = -dot(rel,axis);
  float span = length(vec2(dFdx(along),dFdy(along)));
  float pixel = max(length(dFdx(wp.xz)),length(dFdy(wp.xz)));
  float grit = (vnoise2(wp.xz*155.)-.5)*(1.-smoothstep(.003,.009,pixel));
  float chip = (vnoise2(wp.xz*62.)-.5)*(1.-smoothstep(.008,.021,pixel));
  if (vPSeed < -.5) {
    // Pale exposed chips and a narrow dirt line against the iron.
    float dirt = 1.-smoothstep(.080,.099,abs(across-.98));
    s.albedo = vec3(.40,.377,.341)*(.97+1.02*grit+.79*chip)*(1.-.28*dirt);
    s.height = grit*.0011+chip*.0015;
    s.rough = .91;
  } else {
    // IMG_2967. Weathered oxide-red ribs over a darker seat. When
    // individual bars are unresolved, blend both towards their 16:14
    // area average. The longitudinal rails remain continuous.
    float rust = vnoise2(wp.xz*16.);
    float ribs = 1.-smoothstep(.009,.022,span);
    float rail = smoothstep(.063,.069,abs(across-.98));
    float cover = mix(16./30.,step(.5,vPSeed),max(ribs,rail));
    vec3 red = vec3(.41,.091,.087)*(.88+.25*rust+.26*grit);
    s.albedo = mix(vec3(.019,.009,.007),red,cover);
    float sky = uBounce*smoothstep(.12,.63,uSunDir.y);
    // Keep the indirect term weighted by the brighter ribs at distance.
    float reflected = cover/(cover+.058*(1.-cover));
    s.ao = mix(.34,1.+1.4*sky,reflected);
    s.rough = mix(.88,.66,cover)+.09*chip;
    s.metal = .07*cover;
  }
  return s;
}`}),c=new _e(o.build(),n);c.name="elena-corner-drain",c.receiveShadow=!0,t.add(c)}function Ro(t,o,e,n,c,s,a){t.horizontal(Ve(o,n,c,s,a),e,!1)}function Yh(t){const{from:o,to:e}=To.lane,n=We(o,[e[0]-o[0],e[1]-o[1]]),c=(z,y,S,M,k,A,I)=>{const[T,_]=ft(n,(y+S)/2,(M+k)/2);z.obox(T,_,n.ax,n.az,S-y,k-M,A,I)},s=(z,y,S,[M,k,A,I],[T,_,P,G])=>{c(z,M,k,A,I,y,S),M<T&&Ro(z,n,y,M,T,A,I),_<k&&Ro(z,n,y,_,k,A,I),A<P&&Ro(z,n,y,T,_,A,P),G<I&&Ro(z,n,y,T,_,G,I)};c(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),s(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:h,width:u}=To.gardenWindow,g=-1.5-u/2,m=-1.5+u/2,p=a+h;c(t.timberDark,19.675,19.715,g,m,a,p);for(let z=0;z<24;z++){const y=a+z*h/24;c(t.timberDark,19.713,19.73,g+.025,m-.025,y,y+h/24-.007),z>0&&Ro(t.timberDark,n,y,19.715,19.73,g+.025,m-.025)}c(t.painted,19.66,19.84,g-.045,m+.045,a-.075,a-.021),Ro(t.painted,n,a-.075,19.68,19.84,g-.045,m+.045),s(t.terra,a-.021,a+.005,[19.66,19.855,g-.053,m+.053],[19.66,19.84,g-.045,m+.045]);for(let z=0;z<=6;z++){const y=g+.02+z*(u-.04)/6;c(t.ironG,19.782,19.802,y-.009,y+.009,a,p)}for(const z of[a+.05,p-.055]){c(t.ironG,19.798,19.822,g,m,z,z+.023);for(const y of[g+.02,m-.02])c(t.ironG,19.672,19.8,y-.012,y+.012,z,z+.023)}const l=ft(n,18.55,1.16),r=ft(n,19.55,.819),d=r[0]-l[0],f=r[1]-l[1],i=Math.hypot(d,f);t.painted.obox((l[0]+r[0])/2,(l[1]+r[1])/2,d/i,f/i,i,.119,0,.202),c(t.painted,19.985,20.099,.826,1.11,0,.201);{const S=t.ironB,M=(E,L,R)=>{const[D,j]=ft(n,19.952+E,L);return[D,R,j]},k=(E,L,R,D,j,C)=>{c(S,19.952+E,19.952+L,R,D,j,C),Ro(S,n,j,19.952+E,19.952+L,R,D)};k(.002,.045,1.253,1.349,1.807,2.035),k(-.014,.014,.913,1.318,1.973,1.993);const A=(E,L,R)=>{for(let D=0;D<L.length;D++){const j=(D+1)%L.length;E.quad(L[D],L[j],R[j],R[D])}},I=new Pn([[.958,1.928],[.961,1.916],[.947,1.912],[.929,1.925],[.933,1.955],[.956,1.974],[.996,1.963],[1.108,1.856],[1.198,1.82],[1.26,1.841],[1.282,1.907],[1.248,1.969],[1.199,1.973],[1.167,1.937],[1.181,1.899],[1.212,1.894],[1.226,1.915],[1.215,1.928],[1.205,1.921]].map(([E,L])=>new lt(0,L,E))),T=E=>{const L=I.getPoint(E),R=I.getTangent(E),D=(j,C)=>M(j,L.z-C*R.y,L.y+C*R.z);return[D(-.006,-.005),D(.006,-.005),D(.006,.005),D(-.006,.005)]};let _=T(0);S.quad(_[3],_[2],_[1],_[0]);for(let E=1;E<=54;E++){const L=T(E/54);A(S,_,L),_=L}S.quad(_[0],_[1],_[2],_[3]);const P=(E,L,R=0,D=.954)=>[M(R+E,D+E,L),M(R+E,D-E,L),M(R-E,D-E,L),M(R-E,D+E,L)];k(-.074,.074,.954-.074,.954+.074,2.054,2.072),A(t.ceramic,P(.063,2.07),P(.107,2.304));for(const E of[-1,1])for(const L of[-1,1])A(S,P(.007,2.069,.062*E,.954+.062*L),P(.007,2.305,.106*E,.954+.106*L));k(-.118,.118,.954-.118,.954+.118,2.302,2.315),k(-.128,.128,.954-.128,.954+.128,2.314,2.329),A(S,P(.114,2.327),P(.077,2.418)),k(-.079,.079,.954-.079,.954+.079,2.416,2.423);const G=E=>{const L=([D,j])=>Array.from({length:10},(C,F)=>{const K=F*Math.PI/5;return M(D*Math.cos(K),.954-D*Math.sin(K),j)});let R=L(E[0]);for(const D of E.slice(1)){const j=L(D);A(S,R,j),R=j}S.horizontal(R.map(([D,,j])=>[D,j]),R[0][1])};G([[.013,1.99],[.022,2.001],[.014,2.008],[.016,2.036],[.03,2.049],[.03,2.057]]),G([[.024,2.42],[.024,2.435],[.034,2.442],[.034,2.451],[.016,2.463],[.009,2.482]])}t.coir.obox((l[0]+r[0])/2+.15*n.cx,(l[1]+r[1])/2+.15*n.cz,d/i,f/i,i,.18,0,.174),c(t.coir,19.51,19.994,.864,1.34,0,.175),c(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),s(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const w=v1,b=(z,y,S,M,k,A,I)=>c(z,w+y,w+S,M,k,A,I);b(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),b(t.painted,-.565,.565,1.925,2.04,.34,1.82),b(t.painted,-.63,.63,1.57,2.02,.055,.37),Ro(t.painted,n,.055,w-.63,w+.63,1.57,2.02),Ro(t.terra,n,.37,w-.657,w-.63,1.546,2.02),Ro(t.terra,n,.37,w+.63,w+.657,1.546,2.02),Ro(t.terra,n,.37,w-.63,w+.63,1.546,1.57),b(t.painted,-.563,.563,1.882,1.925,.404,.832),s(t.stucco,.832,.853,[w-.564,w+.564,1.858,1.925],[w-.563,w+.563,1.882,1.925]);for(const z of[-.474,.438])b(t.painted,z,z+.036,1.822,1.929,1.403,2.486);b(t.painted,-.438,.438,1.823,1.927,2.429,2.487),Ro(t.painted,n,2.429,w-.438,w+.438,1.823,1.925),Ro(t.terra,n,1.365,w-.475,w+.475,1.805,1.925),Ro(t.stucco,n,1.81,w-.565,w+.565,2.04,2.415),s(t.painted,2.485,2.585,[w-.6,w+.6,1.79,2.41],[w-.565,w+.565,1.925,2.41]);for(const z of[.46,1.14,1.98,2.39]){b(t.ironG,-.557,.557,1.606,1.629,z,z+.018),Ro(t.ironG,n,z,w-.557,w+.557,1.606,1.629);for(const y of[-.548,.548])b(t.ironG,y-.01,y+.01,1.615,1.932,z,z+.018),Ro(t.ironG,n,z,w+y-.01,w+y+.01,1.629,1.925)}const x=(z,y,S)=>{const[M,k]=ft(n,w+z,y);return[M,S,k]};for(let z=0;z<11;z++){const y=(z-5)*.109,S=z%2===1,M=(I,T)=>{const _=S?20:1,P=(G,E)=>{const L=Math.PI*(4*G/_+E/2+.25);return x(y+.013*Math.cos(L),1.608+.013*Math.sin(L),I+(T-I)*G/_)};for(let G=0;G<_;G++)for(let E=0;E<4;E++)t.ironG.quad(P(G,E),P(G+1,E),P(G+1,E+1),P(G,E+1))},k=.013*Math.SQRT1_2;if(t.ironG.horizontal(Ve(n,w+y-k,w+y+k,1.608-k,1.608+k),2.409),!S){M(.4,2.409);continue}M(.4,1.526),M(1.654,2.409);const A=(I,T,_)=>{const P=Math.PI*I/8;return x(y+(.045+T)*Math.cos(P),_,1.59+(.069+T)*Math.sin(P))};for(let I=0;I<16;I++){for(const T of[1.598,1.618]){const _=T===1.618?I:I+1,P=2*I+1-_;t.ironG.quad(A(_,.008,T),A(P,.008,T),A(P,-.008,T),A(_,-.008,T))}for(const T of[-.008,.008]){const _=T<0?I:I+1,P=2*I+1-_;t.ironG.quad(A(_,T,1.618),A(P,T,1.618),A(P,T,1.598),A(_,T,1.598))}}}$h(t),Uh(t),Oh(t),c(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),c(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),c(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),c(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),c(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),c(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Xh(t,o){const e=new Ae,n=(a,h,u,g,m,p)=>{const[l,r]=ft(o,v1+a,(u+g)/2);e.obox(l,r,o.ax,o.az,h,g-u,m,p)};e.seed=-3,n(0,1.314,1.546,2.02,.37,.405),e.seed=-2,n(0,.95,1.805,1.95,1.365,1.404),e.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const a of[-.22,.22]){e.seed=0;for(const h of[a-.194,a+.194])n(h,.044,1.853,1.904,1.403,2.43);for(const h of[1.403,1.889,2.377]){n(a,.35,1.852,1.905,h,h+.052);const u=v1+a;h>1.404&&Ro(e,o,h,u-.172,u+.172,1.852,1.896)}for(const h of[0,1])for(let u=0;u<15;u++){e.seed=1+u+15*h+(a>0?30:0);const g=1.4595+.486*h+.0287*u,m=(l,r,d)=>{const[f,i]=ft(o,v1+a+l*.174,1.859+r);return[f,g+d,i]},p=(l,r,d,f)=>e.quad(m(1,l,r),m(-1,l,r),m(-1,d,f),m(1,d,f));p(0,0,0,.005),p(0,.005,.0025,.0075),p(.0025,.0075,.041,.025),p(.041,.0175,0,0)}}const c=de({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${v1};
  float depth = dot(p,vec2(-lane.y,lane.x)) - 1.852;
  float span=max(fwidth(u),.001);
  if (vPSeed < -1.5) {
    // IMG_2461. Estimate seven and five cut clay tiles. Carry the
    // same fine joints down the red edge, filtered at grazing angles.
    bool lower=vPSeed < -2.5;
    float halfWidth=lower?.657:.475;
    float pitch=2.*halfWidth/(lower?7.:5.);
    float tile=(u+halfWidth)/pitch;
    float gap=abs(fract(tile+.5)-.5)*pitch;
    float joint=clamp((.002-gap)/span+.5,0.,1.)-clamp((-.002-gap)/span+.5,0.,1.);
    joint*=1.-smoothstep(halfWidth-.008,halfWidth-.003,abs(u));
    float kiln=hash11(floor(tile)+vPSeed*7.);
    float wear=vnoise(wp*27.)-.5;
    s.albedo=mix(vec3(.254,.062,.039),vec3(.35,.105,.068),kiln)*(.98+.29*wear);
    s.albedo=mix(s.albedo,vec3(.21,.137,.103),joint);
    s.rough=.78+.12*wear;
    s.height=.00023*wear-.00052*joint;
    return s;
  }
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
  s.albedo=mix(s.albedo,vec3(dot(s.albedo,vec3(.2126,.7152,.0722))),.23);
  // IMG_2461. A cooler return from the open lane reaches the timber
  // between the projecting blades. The slat lips already receive a
  // stronger return than the backing. Keep the relief at the stiles.
  float sky = uBounce*smoothstep(.19,.64,uSunDir.y)
    *(.77+.23*smoothstep(1.44,2.28,wp.y));
  bool backing = vPSeed < -.5;
  float recess = backing ? 1. : (slat ? 1.-edge : .18);
  // Provisional faded stain in diffuse daylight. The shared bay
  // lighting also reads ao on the slats, so limit the leading edge.
  s.albedo *= 1.+sky*(vec3(.16,.32,.55)+vec3(.40,.48,.61)*recess);
  s.ao *= 1.+sky*(backing ? .95 : .17+.38*recess);
  s.rough = .57+.16*grain;
  s.height = .00045*grain;
  return s;
}`}),s=new _e(e.build(),c);s.name="elena-grille-shutter",s.castShadow=s.receiveShadow=!0,t.add(s)}function Kh(t,o){const{from:e,to:n}=To.lane,c=We(e,[n[0]-e[0],n[1]-e[1]]);Xh(t,c),Hh(t);const s=(y,S,M)=>{const[k,A]=ft(c,y,S);return new lt(k,M,A)},a=Xt(2461),h=new Ae,u=[],g=[],m=new lt(0,1,0),p=(y,S,M,k)=>{const A=S.clone().sub(y).normalize(),I=new lt(-c.cx,0,-c.cz).cross(A).normalize(),T=A.clone().cross(I),_=(E,L,R)=>{const D=R*Math.PI/3;return E.clone().addScaledVector(I,L*Math.cos(D)).addScaledVector(T,L*Math.sin(D)).toArray()},P=y.clone().addScaledVector(A,-M*.55),G=S.clone().addScaledVector(A,k*.55);for(let E=0;E<6;E++)h.quad(_(P,M,E),_(P,M,E+1),_(G,k,E+1),_(G,k,E))},l=(y,S,M=!1)=>{p(y,S,.007,.002);for(let k=0;k<9;k++){const A=y.clone().lerp(S,.2+.1*k),I=k*2.4+a()*.5,T=new lt(Math.cos(I),a()-(M?.87:.53),Math.sin(I)).normalize(),_=new sn().setFromUnitVectors(m,T);_.multiply(new sn().setFromAxisAngle(m,a()*Math.PI));const P=M?.072+.057*a():.061+.047*a();u.push(new vo().compose(A,_,new lt(P,P,P))),g.push((M?new P0(.046,.064,.031):new P0(.066,.147,.031)).multiplyScalar(.58+a()*.83))}},r=(y,S,M)=>{const k=new Pn(y),A=6*(y.length-1),I=k.getPoints(A),T=new lt(-c.cx,0,-c.cz),_=I.map((P,G)=>{const E=k.getTangent(G/A),L=T.clone().cross(E).normalize(),R=E.clone().cross(L),D=ie.lerp(S,M,G/A)*(1+.06*Math.cos(1.2*G));return Array.from({length:10},(j,C)=>{const F=C*Math.PI/5+.016*G,K=D*(1+.09*Math.cos(3*F+.13*G));return P.clone().addScaledVector(L,K*Math.cos(F)).addScaledVector(R,K*Math.sin(F)).toArray()})});for(let P=1;P<_.length;P++){const G=_[P-1],E=_[P];for(let L=0;L<10;L++)h.quad(G[L],G[(L+1)%10],E[(L+1)%10],E[L])}for(const P of[0,A]){const G=k.getTangent(P/A).multiplyScalar(P?1:-1).toArray(),E=h.vertex(I[P].toArray(),G,0,0),L=_[P].map(R=>h.vertex(R,G,R[0],R[2]));for(let R=0;R<10;R++){const D=(R+1)%10;h.tri(E,L[P?R:D],L[P?D:R])}}return I},d=s(28.264,1.861,.961),f=r([s(28.205,1.83,-.012),s(28.173,1.865,.445),s(28.249,1.84,.755),d,s(28.398,1.84,1.176),s(28.47,1.79,1.36),s(28.46,1.81,1.58),s(28.41,1.84,1.74),s(28.34,1.87,1.88)],.064,.026),i=[r([d,s(28.168,1.86,1.034),s(28.13,1.87,1.163),s(27.96,1.85,1.22),s(27.648,1.82,1.407)],.044,.019),r([f[24],s(28.413,1.78,1.239),s(28.352,1.73,1.368)],.022,.006),r([f[48],s(28.23,1.86,1.93),s(28.028,1.85,2.04),s(27.94,1.82,2.18),s(27.71,1.81,2.42)],.029,.012),r([f[43],s(28.43,1.78,1.96),s(28.39,1.76,2.11),s(28.32,1.79,2.32)],.019,.005),r([f[17],s(28.253,1.78,1.04),s(28.148,1.77,1.181)],.015,.005)],w=(y,S)=>{const M=y.clone().add(S),[k,A]=O0(c,M.x,M.z);l(y,s(Math.min(k,28.31-.035*Math.sin(7*M.y)**2),Math.min(A,1.759),M.y),!0)};for(const y of i)for(let S=0;S<7;S++){const M=y[Math.round((y.length-1)*(.46+.089*S))],k=new lt((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);w(M,k.addScaledVector(new lt(c.cx,0,c.cz),-.105))}for(let y=0;y<13;y++){const S=18.65+.1*y,M=Math.max(1.04,1.32-.341*(S-18.55)),k=s(S,M,.15),A=s(S,M,.35+a()*.09);p(k,A,.016,.011);for(let I=0;I<11;I++){const T=I*2.4+a()*.3,_=s(S+.105*Math.cos(T),M+.15*Math.sin(T),.43+a()*.21);l(k.clone().lerp(A,.35+.065*I),_)}}for(const y of[f[13],f[16],f[36],f[47],i[0][16],i[0][21],i[0][24],i[1][12],i[2][14],i[2][22],i[3][14],i[4][10]])for(const S of[-.085,.093])w(y,new lt(.17*(a()-.5),.24*a()-.113,S));const b=new No;b.setAttribute("position",new Ze([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),b.setAttribute("uv",new Ze([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),b.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),b.computeVertexNormals();const x=new Zr(b,o.leaves,u.length);u.forEach((y,S)=>{x.setMatrixAt(S,y),x.setColorAt(S,g[S])});const z=new _e(h.build(),G1(new P0(.2,.15,.11),"elena-fork-bark"));z.name="elena-grille-cane",x.name="elena-grille-leaves";for(const y of[z,x])y.castShadow=y.receiveShadow=!0,t.add(y)}const Zh=new Set(Fn.map(t=>t.id)),Jh=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),le=(t,o,e)=>[t,o,e],ve=(t,o,e)=>new lt(t,o,e);function Qh(){const t=de({key:"x3-plaster-clean",surface:`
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
}`});return t.name="x3-plaster-clean",t}function Ls(t){const o=[];for(const e of t){const n=o[o.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],n=o[o.length-1];if(Math.hypot(e[0]-n[0],e[1]-n[1])<=.02)o.pop();else break}return o}function Ns(t,o){return rs(t)>0===o?t:[...t].reverse()}function tf(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const n=t[e],c=t[(e+1)%t.length],s=t[(e+2)%t.length],a=(c[0]-n[0])*(s[1]-c[1])-(c[1]-n[1])*(s[0]-c[0]);if(Math.abs(a)<1e-4)continue;const h=a>0?1:-1;if(o===0)o=h;else if(o!==h)return!1}return o!==0}function Xs(t){let o=1/0;for(const[e,n]of t)o=Math.min(o,zt(e,n));return Number.isFinite(o)?o:-1}function Lt(t,o,e,n,c,s,a,h,u,g=h){if(s<=1e-4||a<=1e-4||u<=h)return;const m=-c,p=n,l=s*.5,r=a*.5,d=(y,S)=>[o+n*y+m*S,e+c*y+p*S],f=d(-l,-r),i=d(l,-r),w=d(l,r),b=d(-l,r),x=h-g,z=(y,S)=>t.quad(le(y[0],h,y[1]),le(S[0],h,S[1]),le(S[0],u,S[1]),le(y[0],u,y[1]),0,x);z(i,f),z(w,i),z(b,w),z(f,b),t.quad(le(f[0],u,f[1]),le(b[0],u,b[1]),le(w[0],u,w[1]),le(i[0],u,i[1])),t.quad(le(i[0],h,i[1]),le(w[0],h,w[1]),le(b[0],h,b[1]),le(f[0],h,f[1]))}function Ue(t,o,e,n,c,s,a=c,h=s,u=Math.min(c,a),g=t,m=t){const p=e[0]-o[0],l=e[1]-o[1],r=Math.hypot(p,l);if(r<.01||s<=c||h<=a)return;const d=p/r,i=-(l/r)*n*.5,w=d*n*.5,b=[o[0]-i,o[1]-w],x=[o[0]+i,o[1]+w],z=[e[0]-i,e[1]-w],y=[e[0]+i,e[1]+w],S=c-u,M=a-u;g.quadUV(le(z[0],a,z[1]),le(b[0],c,b[1]),le(b[0],s,b[1]),le(z[0],h,z[1]),[0,M],[r,S],[r,s-u],[0,h-u]),m.quadUV(le(x[0],c,x[1]),le(y[0],a,y[1]),le(y[0],h,y[1]),le(x[0],s,x[1]),[0,S],[r,M],[r,h-u],[0,s-u]),t.quadUV(le(b[0],c,b[1]),le(x[0],c,x[1]),le(x[0],s,x[1]),le(b[0],s,b[1]),[0,S],[n,S],[n,s-u],[0,s-u]),t.quadUV(le(y[0],a,y[1]),le(z[0],a,z[1]),le(z[0],h,z[1]),le(y[0],h,y[1]),[0,M],[n,M],[n,h-u],[0,h-u]),t.quad(le(b[0],s,b[1]),le(x[0],s,x[1]),le(y[0],h,y[1]),le(z[0],h,z[1])),t.quad(le(z[0],a,z[1]),le(y[0],a,y[1]),le(x[0],c,x[1]),le(b[0],c,b[1]))}function ao(t,o,e,n,c,s=c,a=.08){const h=e[0]-o[0],u=e[1]-o[1],g=Math.hypot(h,u);if(g<.01)return;const m=h/g,p=u/g,l=-p,r=m,d=.02,f=[o[0]-m*d,o[1]-p*d],i=[e[0]+m*d,e[1]+p*d],w=n*.5,b=n*.34,x=a*.42;Qa(t,[[le(f[0]-l*w,c,f[1]-r*w),le(f[0]-l*w,c+x,f[1]-r*w),le(f[0]+l*w,c+x,f[1]+r*w),le(f[0]+l*w,c,f[1]+r*w)],[le(i[0]-l*w,s,i[1]-r*w),le(i[0]-l*w,s+x,i[1]-r*w),le(i[0]+l*w,s+x,i[1]+r*w),le(i[0]+l*w,s,i[1]+r*w)]]),Qa(t,[[le(f[0]-l*w,c+x,f[1]-r*w),le(f[0]-l*b,c+a,f[1]-r*b),le(f[0]+l*b,c+a,f[1]+r*b),le(f[0]+l*w,c+x,f[1]+r*w)],[le(i[0]-l*w,s+x,i[1]-r*w),le(i[0]-l*b,s+a,i[1]-r*b),le(i[0]+l*b,s+a,i[1]+r*b),le(i[0]+l*w,s+x,i[1]+r*w)]])}function is(t,o,e,n,c,s=[],a=n){const h=Ls(e),u=rs(h);if(h.length<3||Math.abs(u)<.1||c<=n)return;const g=u>0?h:[...h].reverse(),m=s.map(Ls).filter(r=>r.length>=3&&Math.abs(rs(r))>.05).map(r=>rs(r)<0?r:[...r].reverse());o.horizontal(g,c,!0,void 0,m),t.horizontal(g,n,!1,void 0,m);const p=n-a,l=(r,d)=>{const i=rs(r)>0===d?r:[...r].reverse();for(let w=0;w<i.length;w++){const b=i[w],x=i[(w+1)%i.length];Math.hypot(x[0]-b[0],x[1]-b[1])<1e-4||t.quad(le(x[0],n,x[1]),le(b[0],n,b[1]),le(b[0],c,b[1]),le(x[0],c,x[1]),0,p)}};l(g,!0);for(const r of m)l(r,!1)}function ef(t,o,e,n,c=[]){const s=Ls(e);if(s.length<3||Math.abs(rs(s))<.25)return;const a=Ns(s,!0),h=c.map(Ls).filter(u=>u.length>=3&&Math.abs(rs(u))>.1).map(u=>Ns(u,!1));for(let u=0;u<a.length;u++){const g=a[u],m=a[(u+1)%a.length],p=m[0]-g[0],l=m[1]-g[1],r=Math.hypot(p,l);if(r<.1)continue;const d=l/r,f=-p/r,i=(g[0]+m[0])*.5+d*.06,w=(g[1]+m[1])*.5+f*.06;Lt(o,i,w,p/r,l/r,r+.16,.24,n-.06,n+.14)}if(h.length===0&&tf(a)){const[u,g]=ua(a),m=n+.12,p=n+.72,l=a.map(([d,f])=>[gt(d,u,.34),gt(f,g,.34)]),r=a.map(([d,f])=>{const i=d-u,w=f-g,b=Math.hypot(i,w)||1;return[d+i/b*.14,f+w/b*.14]});for(let d=0;d<a.length;d++){const f=(d+1)%a.length;t.quad(le(r[f][0],m,r[f][1]),le(r[d][0],m,r[d][1]),le(l[d][0],p,l[d][1]),le(l[f][0],p,l[f][1]))}t.horizontal(l,p,!0)}else is(t,t,a,n+.02,n+.24,h)}function Ui(t,o,e,n,c,s,a,h,u,g,m,p=!0){const l=o(t.base.glass),r=o(t.base.timberDark),d=o(t.plaster);Lt(l,e+a*.02,n+h*.02,c,s,g,.04,u+.04,u+m-.04),Lt(r,e+a*.032,n+h*.032,c,s,g+.06,.05,u,u+.05),Lt(r,e+a*.032,n+h*.032,c,s,g+.06,.05,u+m-.05,u+m);for(const f of[-.5,0,.5])Lt(r,e+c*(f*g)+a*.035,n+s*(f*g)+h*.035,c,s,.045,.05,u+.04,u+m-.04);if(Lt(d,e+a*.055,n+h*.055,c,s,g+.14,.11,u-.05,u+.01),p){const f=g*.44;for(const i of[-1,1]){const w=i*(g*.5+f*.5+.03);Lt(r,e+c*w+a*.04,n+s*w+h*.04,c,s,f,.04,u+.02,u+m-.02)}}}function da(t,o,e,n,c,s,a,h,u,g,m,p,l=.035){Lt(e(t),n+h*(l*.5),c+u*(l*.5),s,a,m+.05,l,g-p*.5-.025,g+p*.5+.025),Lt(e(o),n+h*(l+.012),c+u*(l+.012),s,a,m,.024,g-p*.5,g+p*.5)}function Eo(t,o,e,n,c,s,a=c,h=s){const u=e[0]-o[0],g=e[1]-o[1],m=Math.hypot(u,g);if(m<.16)return;const p=s-.08,l=h-.08;if(p<=c+.05||l<=a+.05)return;const r=Math.min(.06,m*.15),d=u/m,f=g/m,i=[o[0]+d*r,o[1]+f*r],w=[e[0]-d*r,e[1]-f*r],b=Math.max(.02,n-.22);Ue(t,i,w,b,c,p,a,l)}function Oi(t,o){const e=Ls(t),n=Math.abs(rs(e));if(e.length<3||n<1)return null;const c=Ns(e,!0),s=c.length,a=[];for(let u=0;u<s;u++){const g=c[(u-1+s)%s],m=c[u],p=c[(u+1)%s],l=m[0]-g[0],r=m[1]-g[1],d=Math.hypot(l,r),f=p[0]-m[0],i=p[1]-m[1],w=Math.hypot(f,i);if(d<1e-4||w<1e-4)return null;const b=-r/d,x=l/d,z=-i/w,y=f/w,S=b+z,M=x+y,k=Math.hypot(S,M);if(k<.001)a.push([m[0]+b*o,m[1]+x*o]);else{const A=S/k,I=M/k,T=A*b+I*x,_=Io(o/Math.max(.35,T),o*.5,o*2.4);a.push([m[0]+A*_,m[1]+I*_])}}if(rs(a)<Math.max(.25,n*.2))return null;for(const u of a)if(!fo(u[0],u[1],c))return null;return a}function pa(t,o,e,n,c=.14){const s=n-.08;if(s<=e+.1)return;const a=Oi(o,c)??Oi(o,c*.65);if(a){is(t,t,a,e,s);return}const h=Ns(Ls(o),!0);for(let u=0;u<h.length;u++){const g=h[u],m=h[(u+1)%h.length],p=m[0]-g[0],l=m[1]-g[1],r=Math.hypot(p,l);if(r<.6)continue;const d=-l/r,f=p/r,i=p/r,w=l/r,b=[g[0]+i*.2+d*c,g[1]+w*.2+f*c],x=[m[0]-i*.2+d*c,m[1]-w*.2+f*c];fo((b[0]+x[0])*.5,(b[1]+x[1])*.5,h)&&Ue(t,b,x,.04,e,s)}}function of(t,o,e,n,c,s,a,h){const u=Math.hypot(n,c)||1,g=n/u,p=c/u,l=-g,r=a*.5,d=h*.5,f=le(o-p*r,s-d,e-l*r),i=le(o+p*r,s-d,e+l*r),w=le(o+p*r,s+d,e+l*r),b=le(o-p*r,s+d,e-l*r);t.quadUV(f,i,w,b,[0,0],[1,0],[1,1],[0,1])}function kn(t,o,e,n,c,s,a,h,u,g,m=.024,p,l=.025){const r=Math.hypot(s,a)||1,d=s/r,f=a/r,i=f,w=-d;if(p){const b=Math.max(.014,m-.004);Lt(o(p),n+d*(b*.5+.002),c+f*(b*.5+.002),i,w,u+l*2,b,h-g*.5-l,h+g*.5+l)}of(o(t.sign(e)),n+d*m,c+f*m,d,f,h,u,g)}function sf(t,o,e,n,c,s,a){const h=Math.hypot(c,s)||1,u=c/h,g=s/h,m=-g,p=u,l=o(t.base.ironBlack),r=o(t.base.timberDark),d=1.65;for(const f of[-.72,.72]){const i=e+m*f,w=n+p*f;Lt(l,i+u*.2,w+g*.2,m,p,.055,.06,a-.06,a+.44),Lt(l,i-u*.22,w-g*.22,m,p,.055,.06,a-.06,a+.44),Lt(l,i-u*.01,w-g*.01,m,p,.05,.48,a+.41,a+.46),Lt(l,i+u*.02,w+g*.02,m,p,.045,.42,a+.61,a+.65),Lt(l,i+u*.2,w+g*.2,m,p,.045,.045,a+.44,a+.63),l0(l,ve(i-u*.22,a+.42,w-g*.22),ve(i-u*.31,a+.86,w-g*.31),.022,.018,6)}Lt(l,e,n,m,p,d-.16,.04,a+.38,a+.42);for(const f of[.18,.06,-.06,-.18])Lt(r,e+u*f,n+g*f,m,p,d,.085,a+.44,a+.475);for(const[f,i]of[[-.24,.56],[-.27,.69],[-.3,.82]])Lt(r,e+u*f,n+g*f,m,p,d,.045,a+i-.04,a+i+.04)}function Hi(t,o,e,n,c,s,a=1.36,h=1.02,u=1.32){const g=o(t.greyBin),m=o(t.base.ironBlack),p=o(t.base.steel),l=zt(e,n),r=-s,d=c,f=.1;for(const b of[-a*.38,a*.38])for(const x of[-h*.36,h*.36]){const z=e+c*b+r*x,y=n+s*b+d*x;Lt(m,z,y,c,s,.18,.08,l-.01,l+f*2)}const i=l+f*1.8,w=l+u-.14;Lt(g,e,n,c,s,a,h,i,w,l),Lt(g,e,n,c,s,a+.08,h+.08,w-.08,w+.02,l);for(const b of[-a*.28,0,a*.28])Lt(g,e+c*b,n+s*b,c,s,.06,h+.05,i+.08,w-.08,l);Lt(m,e,n,c,s,a+.04,h+.04,w+.02,w+.12),Lt(m,e,n,c,s,a-.08,h-.14,w+.12,l+u);for(const b of[-1,1])Lt(p,e+c*(b*(a*.5+.05)),n+s*(b*(a*.5+.05)),c,s,.08,.08,w-.24,w-.16)}function nf(t,o,e,n,c,s,a,h,u,g,m){const p=o(t.plaster),l=o(t.base.glass),r=o(t.base.timberDark),d=o(t.base.ironGreen),f=g*.5,i=u+m-f,w=10;for(let x=0;x<w;x++){const z=-f+g*x/w,y=-f+g*(x+1)/w,S=(z+y)*.5,M=Math.sqrt(Math.max(0,f*f-S*S)),k=y-z+.004;Lt(l,e+c*S+a*.02,n+s*S+h*.02,c,s,k,.04,u+.03,i+M);const A=f+.07,I=Math.sqrt(Math.max(0,A*A-S*S));Lt(p,e+c*S+a*.04,n+s*S+h*.04,c,s,k+.01,.06,i+M,i+I)}Lt(p,e+a*.06,n+h*.06,c,s,g+.2,.12,u-.07,u+.02);for(const x of[-1,1])Lt(r,e+c*(x*(f+.02))+a*.03,n+s*(x*(f+.02))+h*.03,c,s,.05,.05,u,i);const b=.065;for(const x of[-.72,-.36,0,.36,.72]){const z=x*f,y=i+Math.sqrt(Math.max(0,f*f-z*z))-.02;l0(d,ve(e+c*z+a*b,u+.01,n+s*z+h*b),ve(e+c*z+a*b,y,n+s*z+h*b),.012,.012,6)}for(const x of[u+.35,i])l0(d,ve(e-c*f+a*b,x,n-s*f+h*b),ve(e+c*f+a*b,x,n+s*f+h*b),.012,.012,6)}function _a(t,o,e,n,c,s,a,h,u,g,m,p=.22){const l=o(t.plaster),r=o(t.base.glass),d=o(t.base.ironBlack),f=o(t.base.timberDark),i=g*.5,w=Math.min(i,m*p),b=u+m-w,x=10;for(let z=0;z<x;z++){const y=-i+g*z/x,S=-i+g*(z+1)/x,M=(y+S)*.5,k=S-y+.004,A=M/i,I=b+w*Math.sqrt(Math.max(0,1-A*A));Lt(d,e+c*M+a*.018,n+s*M+h*.018,c,s,k,.036,u+.02,I),Lt(r,e+c*M+a*.032,n+s*M+h*.032,c,s,k,.022,u+.05,I-.03);const T=i+.08,_=M/T,P=b+(w+.08)*Math.sqrt(Math.max(0,1-_*_));Lt(l,e+c*M+a*.048,n+s*M+h*.048,c,s,k+.012,.08,I,P)}for(const z of[-1,1])Lt(l,e+c*(z*(i+.045))+a*.042,n+s*(z*(i+.045))+h*.042,c,s,.09,.075,u,b+.02),Lt(f,e+c*(z*(i-.02))+a*.038,n+s*(z*(i-.02))+h*.038,c,s,.036,.035,u+.03,b);Lt(f,e+a*.04,n+h*.04,c,s,.036,.035,u+.03,u+m-.04),Lt(l,e+a*.06,n+h*.06,c,s,g+.2,.12,u-.055,u+.015),Lt(d,e+a*.04,n+h*.04,c,s,g+.14,.04,u-.075,u-.055)}function af(t,o,e){const n=o(t.plaster),c=o(t.base.ironBlack),s=o(t.base.steel),[a,h]=ls.wall.points,u=Ps(ls.wall.top),g=.26,m=Math.max(1,Math.round(k2/12));for(let f=0;f<m;f++){const i=f/m,w=(f+1)/m,b=[gt(a[0],h[0],i),gt(a[1],h[1],i)],x=[gt(a[0],h[0],w),gt(a[1],h[1],w)],z=zt(b[0],b[1]),y=zt(x[0],x[1]),S=Math.min(z,y);Ue(e,b,x,g,z-.3,u,y-.3,u,S),ao(e,b,x,g+.08,u,u,.09),Eo(n,b,x,g,z-.3,u,y-.3,u)}const p=Ms.ax,l=Ms.az,r=-Ms.cx,d=-Ms.cz;for(const f of[-2.5,-3.25,-4,-4.75,-5.5]){const[i,w]=bo(f,g*.5),x=zt(i,w)+.16,z=.24;Lt(e,i+r*.01,w+d*.01,p,l,z+.07,.03,x-.035,x+z+.035),Lt(c,i+r*.022,w+d*.022,p,l,z,.024,x,x+z);for(const y of[.33,.67])Lt(s,i+r*.034,w+d*.034,p,l,z-.02,.014,x+z*y-.01,x+z*y+.01)}}function cf(t,o,e){const n=o(t.plaster),c=o(t.base.terracotta),s=ls.gatehouse.ring,[a,h]=ua(s),u=zt(a,h),g=Xs(s),m=u+ls.gatehouse.height;is(e,e,s,g-.3,m,[],u),pa(n,s,g-.3,m,.14);const p=Ns(Ls(s),!0);for(let l=0;l<p.length;l++){const r=p[l],d=p[(l+1)%p.length],f=d[0]-r[0],i=d[1]-r[1],w=Math.hypot(f,i),b=i/w,x=-f/w;Lt(c,(r[0]+d[0])*.5+b*.05,(r[1]+d[1])*.5+x*.05,f/w,i/w,w+.16,.16,m-.14,m-.03),ao(e,r,d,.3,m,m,.1)}for(const l of ks.windows){const r=s[l.face[0]],d=s[l.face[1]],f=d[0]-r[0],i=d[1]-r[1],w=Math.hypot(f,i),b=f/w,x=i/w;let z=i/w,y=-f/w;const S=gt(r[0],d[0],l.along),M=gt(r[1],d[1],l.along);(S-a)*z+(M-h)*y<0&&(z=-z,y=-y),nf(t,o,S,M,b,x,z,y,u+l.sill,l.width,l.height)}{const l=ks.plaque,r=s[l.face[0]],d=s[l.face[1]],f=d[0]-r[0],i=d[1]-r[1],w=Math.hypot(f,i),b=f/w,x=i/w;let z=i/w,y=-f/w;const S=gt(r[0],d[0],l.along),M=gt(r[1],d[1],l.along);(S-a)*z+(M-h)*y<0&&(z=-z,y=-y),da(t.base.ceramicWhite,t.base.ceramicBlue,o,S,M,b,x,z,y,u+l.y,l.width,l.height)}for(const l of ks.wings){const r=l.from,d=l.to,f=zt(r[0],r[1]),i=zt(d[0],d[1]);Ue(e,r,d,l.thickness,f-.3,f+l.heights[0],i-.3,i+l.heights[1],Math.min(f,i)),ao(e,r,d,l.thickness+.06,f+l.heights[0],i+l.heights[1],.07),Eo(n,r,d,l.thickness,f-.3,f+l.heights[0],i-.3,i+l.heights[1])}{const[l,r]=ks.plinth.at,[d,f]=ks.plinth.face,i=Math.hypot(d,f)||1,w=d/i,b=f/i,x=-b,z=w,y=zt(l,r),S=ks.plinth.width,M=ks.plinth.height,k=ks.plinth.depth;Lt(e,l,r,x,z,S,k,y-.3,y+M,y),Lt(n,l,r,x,z,S-.16,k-.16,y-.3,y+M-.06,y),Lt(e,l,r,x,z,S+.08,k+.08,y+M,y+M+.06,y),kn(t,o,"picasso",l+w*(k*.5),r+b*(k*.5),w,b,y+M-.21,1.14,.24,.02,t.base.ceramicWhite,.012)}{const l=ks.pillar,[r,d]=[-111.8,-64.1],[f,i]=l.face,w=Math.hypot(f,i)||1,b=f/w,x=i/w,z=-x,y=b,S=zt(r,d)+.22,M=.38,k=1.55;Lt(n,r,d,z,y,M,M,S-.5,S+k,S),Lt(n,r,d,z,y,M+.07,M+.07,S+k,S+k+.055,S);const A=r+b*(M*.5),I=d+x*(M*.5);da(t.base.ironBlack,t.base.ceramicWhite,o,A,I,z,y,b,x,S+k*.68,M*.72,.22,.018),da(t.base.ceramicWhite,t.disabledBlue,o,A,I,z,y,b,x,S+k*.48,M*.66,.13,.018)}{const l=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let _=0;_+1<l.length;_++){const P=l[_],G=l[_+1],E=zt(P[0],P[1]),L=zt(G[0],G[1]),R=E+2.05,D=L+2.05;Ue(e,P,G,.26,E-.35,R,L-.35,D,Math.min(E,L)),ao(e,P,G,.32,R,D,.07),Eo(n,P,G,.26,E-.35,R,L-.35,D)}const r=ks.juanGrisMouth,[d,f]=r.plaque.face,i=-f,w=d,[b,x]=r.plaque.at,z=zt(b,x);kn(t,o,"juangris",b+d*.13,x+f*.13,d,f,z+r.plaque.y+.14,r.plaque.width,r.plaque.height,.025,t.base.ceramicWhite,.012);const[y,S]=r.planter.at,M=zt(y,S);Lt(e,y,S,i,w,r.planter.width,r.planter.depth,M-.25,M+r.planter.height,M),Lt(o(t.base.soil),y,S,i,w,r.planter.width-.14,r.planter.depth-.14,M+r.planter.height-.04,M+r.planter.height+.02);const[k,A]=r.cctv.at,I=zt(k,A),T=o(t.base.steel);l0(T,ve(k,I-.2,A),ve(k,I+r.cctv.poleHeight+.6,A),.025,.022,8),Lt(o(t.base.painted),k+d*.1,A+f*.1,i,w,.14,.16,I+r.cctv.poleHeight+.48,I+r.cctv.poleHeight+.6)}{const l=o(t.base.ironBlack),r=o(t.base.glass),d=[-108.34,-73.47],f=.918,i=-.397,w=-.397,b=-.918,x=-w,z=-b,y=(nt,mt)=>[d[0]+f*nt+w*mt,d[1]+i*nt+b*mt],S=y(4,4.4),M=y(30.5,4.4),k=zt(S[0],S[1]),A=zt(M[0],M[1]);Ue(e,S,M,.26,k-.7,k+1.25,A-.7,A+1.25,Math.min(k,A)),ao(e,S,M,.32,k+1.25,A+1.25,.06),Eo(n,S,M,.26,k-.7,k+1.25,A-.7,A+1.25);const I=y(17.5,11.05),T=zt(I[0],I[1]),_=24,P=8.5,G=7.4;Lt(e,I[0],I[1],f,i,_,P,T-1,T+G,T),Lt(n,I[0],I[1],f,i,_-.32,P-.32,T-1,T+G-.1,T);const E=y(17.5-_*.5,6.8),L=y(17.5+_*.5,6.8),R=y(17.5-_*.5,15.3),D=y(17.5+_*.5,15.3),j=T+G+.42;for(const[nt,mt]of[[E,L],[L,D],[D,R],[R,E]])Ue(e,nt,mt,.3,T+G-.05,j),ao(e,nt,mt,.38,j,j,.07);const C=y(25.2,11.4),F=G+1.35;Lt(e,C[0],C[1],f,i,7.2,7.6,T+G-.2,T+F,T),Lt(e,C[0],C[1],f,i,7.46,7.86,T+F,T+F+.08,T);const K=y(22.6,6.8),J=zt(K[0],K[1]);Lt(l,K[0]+x*.03,K[1]+z*.03,f,i,2.35,.08,J-.05,J+2.55),Lt(e,K[0]+x*.08,K[1]+z*.08,f,i,2.65,.14,J+2.55,J+2.75),Lt(l,K[0]+x*.03,K[1]+z*.03,f,i,1.85,.08,J+3.45,J+5.75),Lt(r,K[0]+x*.05,K[1]+z*.05,f,i,1.68,.04,J+3.5,J+5.68),Lt(e,K[0]+x*.34,K[1]+z*.34,f,i,2.25,.68,J+3.28,J+3.45);const at=[K[0]-f*1.05+x*.62,K[1]-i*1.05+z*.62],X=[K[0]+f*1.05+x*.62,K[1]+i*1.05+z*.62];l0(l,ve(at[0],J+4.42,at[1]),ve(X[0],J+4.42,X[1]),.022,.022,6);for(let nt=0;nt<=6;nt++){const mt=nt/6,Dt=gt(at[0],X[0],mt),$t=gt(at[1],X[1],mt);l0(l,ve(Dt,J+3.45,$t),ve(Dt,J+4.42,$t),.012,.012,5)}for(const nt of[10.5,16.5]){const mt=y(nt,6.8);_a(t,o,mt[0],mt[1],f,i,x,z,T+4.15,1.25,1.35,.16)}}}function rf(t,o,e){const n=o(t.plaster),c=o(t.binDado),s=o(t.concrete),a=o(t.base.timberGreen),h=o(t.base.ironGreen),u=o(t.base.ironBlack),g=o(t.base.steel),m=o(t.base.lifeRing),p=o(t.base.glass),l=o(t.base.painted),r=So.binYard,d=r.front[0],f=r.front[1],i=r.northEnd[1],w=r.southEnd[1],b=r.roadFace[0],x=r.roadFace[1],z=zt((d[0]+f[0])*.5,(d[1]+f[1])*.5),y=z+2.65,S=r.thickness;is(s,s,[d,f,i,b,x],z-.3,z+.02,[],z);{const[A,I]=bo(-11,-1.6),[T,_]=bo(-3,-1.6);Ue(u,[A,I],[T,_],.12,z-.02,z+.03)}const k=(A,I,T)=>{const _=Math.hypot(I[0]-A[0],I[1]-A[1])||1;return[A[0]+(I[0]-A[0])*T/_,A[1]+(I[1]-A[1])*T/_]};{const A=Math.hypot(f[0]-d[0],f[1]-d[1]),I=(f[0]-d[0])/A,T=(f[1]-d[1])/A,_=T,P=-I,G=r.doorway.at-r.doorway.width*.5,E=r.doorway.at+r.doorway.width*.5,L=z+r.doorway.height,R=k(d,f,G),D=k(d,f,E);Ue(e,d,R,S,z-.3,y,z-.3,y,z,e,c),Ue(e,D,f,S,z-.3,y,z-.3,y,z,e,c),Ue(e,R,D,S,L,y,L,y,z,e,c),ao(e,d,f,S+.06,y,y,.07),Eo(n,d,R,S,z-.3,y),Eo(n,D,f,S,z-.3,y),Eo(n,R,D,S,L,y);const j=k(d,f,r.doorway.at);Lt(u,j[0],j[1],I,T,r.doorway.width,.08,z-.05,L);for(const F of[-1,1]){const K=F*(r.doorway.width*.25);Lt(a,j[0]+I*K+_*.03,j[1]+T*K+P*.03,I,T,r.doorway.width*.48,.05,z+.02,L-.02),Lt(g,j[0]+I*(F*.08)+_*.065,j[1]+T*(F*.08)+P*.065,I,T,.025,.035,z+.95,z+1.15)}const C=(F,K)=>{const[J,at]=k(d,f,F);return[J+_*(S*.5),at+P*(S*.5),z+K]};{const[F,K,J]=C(5.5,1.93);kn(t,o,"rubbish",F,K,_,P,J,.72,.92,.026,t.base.steel,.018)}{const[F,K,J]=C(7.6,1.69);kn(t,o,"moto-p",F,K,_,P,J,.54,.54,.022,t.base.ceramicWhite,.008)}{const[F,K,J]=C(8.9,1.28);Lt(m,F+_*.09,K+P*.09,I,T,.37,.18,J-.38,J+.38),Lt(p,F+_*.185,K+P*.185,I,T,.16,.02,J+.04,J+.24);const[at,X,nt]=C(8.95,2.06);kn(t,o,"extintor",at,X,_,P,nt,.26,.34,.022,t.base.ceramicWhite,.008)}for(const F of[6.3,7.35,8.4]){const[K,J]=k(d,f,F),at=zt(K,J),X=.76,nt=.16,mt=K+_*(S*.5),Dt=J+P*(S*.5);Lt(u,mt+_*.009,Dt+P*.009,I,T,X,.02,at+.005,at+nt),Lt(e,mt+_*.02,Dt+P*.02,I,T,X+.16,.032,at+nt,at+nt+.04);for(const $t of[-1,1])Lt(e,mt+I*($t*(X*.5+.045))+_*.02,Dt+T*($t*(X*.5+.045))+P*.02,I,T,.09,.032,at-.02,at+nt+.04)}{const[F,K,J]=C(3.24,1.97);Lt(l,F+_*.06,K+P*.06,I,T,.3,.12,J-.23,J+.23),Lt(m,F+_*.115,K+P*.115,I,T,.2,.02,J-.15,J+.15)}{const[F,K]=k(d,f,9.1);Lt(e,F+_*(S*.5+.25),K+P*(S*.5+.25),I,T,1,.5,z-.25,z+.45,z),Lt(o(t.base.soil),F+_*(S*.5+.25),K+P*(S*.5+.25),I,T,.86,.36,z+.41,z+.46)}}{const A=Math.min(zt(f[0],f[1]),zt(i[0],i[1]));Ue(e,f,i,S,A-.3,y,A-.3,y,z,e,c),ao(e,f,i,S+.06,y,y,.07),Eo(n,f,i,S,A-.3,y)}{const A=zt(d[0],d[1]),I=zt(w[0],w[1]);Ue(e,d,w,S,A-.3,y,I-.3,y,z,c,e),ao(e,d,w,S+.06,y,y,.07),Eo(n,d,w,S,A-.3,y,I-.3,y)}{const A=b[0]-i[0],I=b[1]-i[1],T=Math.hypot(A,I),_=A/T,P=I/T,G=-P,E=_,L=[i[0]+G*.16,i[1]+E*.16],R=[b[0]+G*.16,b[1]+E*.16];Ue(c,L,R,.06,z-.05,Math.min(y,Ps(ls.wall.top)),z-.05,Math.min(y,Ps(ls.wall.top)),z,c,c);const[D,j]=bo(-.75,-.2);da(t.base.ironBlack,t.base.ceramicWhite,o,D,j,_,P,G,E,z+1.45,.7,.68)}{const A=Math.hypot(x[0]-b[0],x[1]-b[1]),I=(x[0]-b[0])/A,T=(x[1]-b[1])/A,_=T,P=-I,G=Math.min(zt(b[0],b[1]),zt(x[0],x[1])),E=r.streetDoor,L=Math.max(.02,E.at-E.width*.5),R=Math.min(A-.02,E.at+E.width*.5),D=k(b,x,L),j=k(b,x,R),C=G+E.height;L>.05&&(Ue(e,b,D,S,G-.3,y,G-.3,y,z,e,c),Eo(n,b,D,S,G-.3,y)),A-R>.05&&(Ue(e,j,x,S,G-.3,y,G-.3,y,z,e,c),Eo(n,j,x,S,G-.3,y)),Ue(e,D,j,S,C,y,C,y,z,e,c),ao(e,b,x,S+.06,y,y,.07),Eo(n,D,j,S,C,y);const F=k(b,x,E.at);Lt(u,F[0],F[1],I,T,E.width,.08,G-.05,C),Lt(a,F[0]+_*(S*.5+.04),F[1]+P*(S*.5+.04),I,T,E.width+.1,.06,G+.02,C+.02);for(let X=-3;X<=3;X++){const nt=X*(E.width/7);Lt(h,F[0]+I*nt+_*(S*.5+.075),F[1]+T*nt+P*(S*.5+.075),I,T,.03,.018,G+.04,C)}const K=[b[0]-I*1.65+_*(S*.5+.09),b[1]-T*1.65+P*(S*.5+.09)],J=[x[0]-I*.35+_*(S*.5+.09),x[1]-T*.35+P*(S*.5+.09)];Ue(u,K,J,.14,C+.02,C+.14);for(const X of[-.52,.52])Lt(g,F[0]+I*X+_*(S*.5+.08),F[1]+T*X+P*(S*.5+.08),I,T,.09,.08,C-.04,C+.09);const at=k(b,x,1.9);Lt(l,at[0]+_*(S*.5+.04),at[1]+P*(S*.5+.04),I,T,.14,.08,G+1.15,G+1.38),Lt(u,at[0]+_*(S*.5+.07),at[1]+P*(S*.5+.07),I,T,.16,.14,G+2.38,G+2.52)}{const A=d,I=[-41.6,30.35],T=zt(A[0],A[1]),_=zt(I[0],I[1]),P=2.05,G=1.55;Ue(e,A,I,.24,T-.3,T+P,_-.3,_+G,Math.min(T,_)),ao(e,A,I,.3,T+P,_+G,.07),Eo(n,A,I,.24,T-.3,T+P,_-.3,_+G);const E=I[0]-A[0],L=I[1]-A[1],R=Math.hypot(E,L),D=E/R,j=L/R,C=-j,F=D,K=o(t.base.pot),J=o(t.base.soil),at=o(t.leaf);at.seed=.65;for(let X=0;X<5;X++){const nt=.14+X*.18,mt=gt(A[0],I[0],nt)+C*.2,Dt=gt(A[1],I[1],nt)+F*.2,Ct=zt(mt,Dt)+1.05+X%2*.26;Lt(K,mt,Dt,D,j,.2,.16,Ct-.16,Ct-.04),Lt(K,mt,Dt,D,j,.26,.2,Ct-.04,Ct+.06),Lt(J,mt,Dt,D,j,.21,.15,Ct+.04,Ct+.08),Lt(at,mt+C*.02,Dt+F*.02,D,j,.24,.18,Ct+.07,Ct+.24)}}}function lf(t,o,e){const n=o(t.plaster),c=o(t.base.roof),s=o(t.maroonMetal),a=o(t.base.ironBlack),h=o(t.base.ironGreen),u=o(t.greyBin),g=o(t.base.steel),m=o(t.base.timberDark),p=o(t.base.timberBench),l=o(t.base.painted),r=So.recess.points,d=Ps(So.recess.top);for(let f=0;f+1<r.length;f++){const i=r[f],w=r[f+1],b=zt(i[0],i[1]),x=zt(w[0],w[1]);Ue(e,i,w,So.recess.thickness,b-.3,d,x-.3,d,Math.min(b,x)),ao(e,i,w,So.recess.thickness+.06,d,d,.07),Eo(n,i,w,So.recess.thickness,b-.3,d,x-.3,d)}{const f=r[0],i=r[1],w=i[0]-f[0],b=i[1]-f[1],x=Math.hypot(w,b),z=w/x,y=b/x,S=y,M=-z,k=[f[0]+z*.65+S*.34,f[1]+y*.65+M*.34],A=[i[0]-z*.75+S*.34,i[1]-y*.75+M*.34],I=zt(k[0],k[1])+.12,T=zt(A[0],A[1])+.12,_=.44;Ue(e,k,A,.42,I-.3,I+_,T-.3,T+_,Math.min(I,T)),ao(e,k,A,.5,I+_,T+_,.07),Eo(n,k,A,.42,I-.3,I+_,T-.3,T+_);for(const P of[.16,.22]){const G=f[0]+z*.155+S*P,E=f[1]+y*.155+M*P;l0(l,ve(G,I-.1,E),ve(G,d-.04,E),.02,.02,8)}}{const f=So.buildings[0],i=f.ring,w=Ps(f.top),b=Xs(i),[x,z]=ua(i),y=zt(x,z)+.12;is(n,n,i,b-.3,w,[],y);const S=Ns(Ls(i),!0),M=S.map(([nt,mt])=>{const Dt=nt-x,$t=mt-z,Ct=Math.hypot(Dt,$t)||1;return[nt+Dt/Ct*.18,mt+$t/Ct*.18]}),k=S.map(([nt,mt])=>[gt(nt,x,.32),gt(mt,z,.32)]);is(c,c,M,w-.06,w+.05);for(let nt=0;nt<M.length;nt++){const mt=(nt+1)%M.length;c.quad(le(M[mt][0],w+.05,M[mt][1]),le(M[nt][0],w+.05,M[nt][1]),le(k[nt][0],w+.24,k[nt][1]),le(k[mt][0],w+.24,k[mt][1]))}c.horizontal(k,w+.24,!0);const A=i[3],I=i[2],T=I[0]-A[0],_=I[1]-A[1],P=Math.hypot(T,_),G=T/P,E=_/P,L=E,R=-G,D=Math.min(zt(A[0],A[1]),zt(I[0],I[1]))+.12,j=(nt,mt,Dt,$t)=>{const Ct=A[0]+G*nt,Jt=A[1]+E*nt,f0=Math.min(D+Dt,w-.16);Lt(a,Ct+L*.02,Jt+R*.02,G,E,mt+.08,.05,D,f0+.04,D),Lt(s,Ct+L*.036,Jt+R*.036,G,E,mt,.04,D+.02,f0,D),$t&&Lt(a,Ct+L*.058,Jt+R*.058,G,E,.03,.02,D+.02,f0),da(t.base.ironBlack,t.yellowBin,o,Ct+G*(mt*.26)+L*.055,Jt+E*(mt*.26)+R*.055,G,E,L,R,(D+f0)*.56,.18,.22,.018)};j(1.42,1.78,2.04,!0),j(3.38,.94,1.88,!1);const C=i[0],F=i[1],K=1.15,J=8,at=[.06,.35,.65,.94],X=[];for(const nt of at){const mt=[gt(A[0],I[0],nt),gt(A[1],I[1],nt)],Dt=[gt(C[0],F[0],nt),gt(C[1],F[1],nt)],$t=[];for(let Ct=0;Ct<=J;Ct++){const Jt=Ct/J,f0=w+.1+Math.sin(Jt*Math.PI)*K;$t.push(ve(gt(mt[0],Dt[0],Jt),f0,gt(mt[1],Dt[1],Jt)))}X.push($t);for(let Ct=0;Ct<J;Ct++)l0(h,$t[Ct],$t[Ct+1],.018,.018,6)}for(let nt=1;nt<J;nt++)for(let mt=0;mt+1<X.length;mt++)l0(h,X[mt][nt],X[mt+1][nt],.01,.01,5)}{const[f,i]=So.serviceGate.points,w=Math.min(zt(f[0],f[1]),zt(i[0],i[1]))+.12,b=w+So.serviceGate.height,x=i[0]-f[0],z=i[1]-f[1],y=Math.hypot(x,z),S=x/y,M=z/y,k=M,A=-S,I=(f[0]+i[0])*.5,T=(f[1]+i[1])*.5;Lt(u,I,T,S,M,y,.08,w-.2,b),Lt(a,I+k*.045,T+A*.045,S,M,.035,.025,w,b),Lt(g,I+k*.045,T+A*.045,S,M,y+.06,.03,b-.05,b+.02)}{const f=So.buildings[1],i=f.ring,w=Ps(f.top),b=Xs(i),[x,z]=ua(i),y=zt(x,z)+.12;is(n,n,i,b-.3,w,[],y);const S=Ns(Ls(i),!0);for(let D=0;D<S.length;D++)ao(n,S[D],S[(D+1)%S.length],.24,w,w,.06);const M=i[3],k=i[2],A=k[0]-M[0],I=k[1]-M[1],T=Math.hypot(A,I),_=A/T,P=I/T,G=P,E=-_,L=(M[0]+k[0])*.5,R=(M[1]+k[1])*.5;Lt(a,L+G*.02,R+E*.02,_,P,.86,.04,y+.4,w-.25),Lt(u,L+G*.036,R+E*.036,_,P,.78,.03,y+.44,w-.29)}{const[f,i]=So.slattedGate.points,w=zt(f[0],f[1]),b=zt(i[0],i[1]),x=So.slattedGate.height,z=i[0]-f[0],y=i[1]-f[1],S=Math.hypot(z,y),M=z/S,k=y/S,A=k,I=-M;Ue(m,f,i,.08,w-.3,w+x,b-.3,b+x);const T=4;for(let P=0;P<=T;P++){const G=P/T,E=gt(f[0],i[0],G),L=gt(f[1],i[1],G),R=gt(w,b,G);Lt(a,E,L,M,k,.09,.14,R-.3,R+x+.04)}const _=15;for(let P=0;P<_;P++){const G=.12+P/_*(x-.2),E=[f[0]+A*.055,f[1]+I*.055],L=[i[0]+A*.055,i[1]+I*.055];Ue(p,E,L,.03,w+G,w+G+.09,b+G,b+G+.09)}}}function hf(t,o,e){const n=o(t.plaster),c=o(t.base.roof),s=o(t.base.terracotta),a=o(t.sandstone),h=o(t.concrete),u=o(t.base.ironBlack),g=o(t.base.ironGreen),m=o(t.base.steel),p=o(t.base.glass),l=o(t.base.timberDark),r=o(t.breezeBlock),d=Hr.buildings,f=y=>d.find(S=>S.id===y),i=So.hotelWing.ring,w=Ps(So.hotelWing.top),b=Xs(i);is(e,c,i,b-.35,w,[],b),pa(n,i,b-.35,w,.14);{const y=i[2],S=i[1],M=S[0]-y[0],k=S[1]-y[1],A=Math.hypot(M,k),I=M/A,T=k/A,_=-T,P=I;Lt(s,(y[0]+S[0])*.5+_*.08,(y[1]+S[1])*.5+P*.08,I,T,A+.2,.24,w-.14,w+.08);{const R=[y[0]+I*6+_*.14,y[1]+T*6+P*.14],D=[y[0]+I*27+_*.14,y[1]+T*27+P*.14],j=zt(R[0],R[1]),C=zt(D[0],D[1]);Ue(a,R,D,.26,j-.3,j+.72,C-.3,C+.72,Math.min(j,C)),ao(h,R,D,.32,j+.72,C+.72,.05)}const G=Hc.features.find(R=>R.id==="picasso-stone-plinth");if(G){const[R,D]=G.points,j=zt(R[0],R[1]),C=zt(D[0],D[1]);Ue(a,R,D,.24,j-.3,j+G.height,C-.3,C+G.height,Math.min(j,C)),ao(h,R,D,.3,j+G.height,C+G.height,.05)}{const R=Hc.ramp.ring,D=Xs(R),j=D+Hc.ramp.rise,C=R[0],F=R[1],K=R[3],J=4;for(let nt=0;nt<J;nt++){const mt=nt/J,Dt=(nt+1)/J,$t=gt(D+.16,j,Dt),Ct=[gt(C[0],F[0],mt),gt(C[1],F[1],mt)],Jt=[gt(C[0],F[0],Dt),gt(C[1],F[1],Dt)],f0=[gt(K[0],R[2][0],Dt),gt(K[1],R[2][1],Dt)],r0=[gt(K[0],R[2][0],mt),gt(K[1],R[2][1],mt)];Qo(h,[le(Ct[0],$t,Ct[1]),le(r0[0],$t,r0[1]),le(f0[0],$t,f0[1]),le(Jt[0],$t,Jt[1])],0,D-.25)}const at=ve(C[0],D+.96,C[1]),X=ve(F[0],j+.96,F[1]);l0(u,at,X,.02,.02,8),l0(u,ve(C[0],D+.52,C[1]),ve(F[0],j+.52,F[1]),.014,.014,6);for(let nt=0;nt<=3;nt++){const mt=nt/3,Dt=gt(C[0],F[0],mt),$t=gt(C[1],F[1],mt),Ct=gt(D,j,mt);l0(u,ve(Dt,Ct-.1,$t),ve(Dt,Ct+.96,$t),.018,.018,6)}}const E=P,L=-_;for(const R of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const D=y[0]+I*R,j=y[1]+T*R,C=w-1.06,F=1.65,K=1.1,J=F*.5,at=K*.5;Lt(e,D+_*.032,j+P*.032,I,T,F+.14,.06,C+at,C+at+.055),Lt(e,D+_*.032,j+P*.032,I,T,F+.14,.06,C-at-.055,C-at);for(const mt of[-1,1])Lt(e,D+I*(mt*(J+.035))+_*.032,j+T*(mt*(J+.035))+P*.032,I,T,.07,.06,C-at,C+at);const X=D+_*.024,nt=j+P*.024;r.quadUV(le(X-E*J,C-at,nt-L*J),le(X+E*J,C-at,nt+L*J),le(X+E*J,C+at,nt+L*J),le(X-E*J,C+at,nt-L*J),[0,0],[F,0],[F,K],[0,K])}{const j=zt(-18.6,36.2),C=5.25;Lt(h,-18.6,36.2,I,T,.34,.34,j-.2,j+.18),l0(g,ve(-18.6,j+.14,36.2),ve(-18.6,j+1.4,36.2),.07,.056,8),l0(m,ve(-18.6,j+1.38,36.2),ve(-18.6,j+C,36.2),.054,.038,8);const F=ve(-18.6+_*.85,j+C+.24,36.2+P*.85);l0(m,ve(-18.6,j+C-.06,36.2),F,.024,.018,6),Lt(u,F.x+_*.14,F.z+P*.14,I,T,.22,.36,F.y-.04,F.y+.06),Lt(o(t.base.ceramicWhite),F.x+_*.14,F.z+P*.14,I,T,.16,.26,F.y-.06,F.y-.035)}}const x=f("6465301UF1366N_part2");if(x){const y=x.ring,S=Xs(y),M=Ps(3.15);is(e,e,y,S-.35,M,[],S),pa(n,y,S-.35,M,.14);const k=Ns(Ls(y),!0),[A,I]=ua(k),T=k.map(([G,E])=>{const L=G-A,R=E-I,D=Math.hypot(L,R)||1;return[G+L/D*.34,E+R/D*.34]});is(e,h,T,M-.18,M+.06);const _=y[7],P=y[0];l0(m,ve(_[0],M+.95,_[1]),ve(P[0],M+.95,P[1]),.02,.02,6);for(let G=0;G<=5;G++){const E=G/5,L=gt(_[0],P[0],E),R=gt(_[1],P[1],E);l0(m,ve(L,M,R),ve(L,M+.95,R),.016,.016,6)}if(k.length>=4){const G=k[2],E=k[3],L=E[0]-G[0],R=E[1]-G[1],D=Math.hypot(L,R)||1,j=L/D,C=R/D,F=R/D,K=-L/D;{const J=gt(G[0],E[0],.35),at=gt(G[1],E[1],.35),X=zt(J,at),nt=1.56,mt=2.08;Lt(u,J+F*.018,at+K*.018,j,C,nt+.08,.036,X-.05,X+mt+.04),Lt(m,J+F*.032,at+K*.032,j,C,nt,.032,X+.01,X+mt-.01);const Dt=11;for(let $t=0;$t<Dt;$t++){const Ct=gt(-nt*.46,nt*.46,$t/(Dt-1));Lt($t%2===0?o(t.base.painted):m,J+j*Ct+F*.052,at+C*Ct+K*.052,j,C,.045,.016,X+.03,X+mt-.03)}Lt(u,J+F*.058,at+K*.058,j,C,.024,.016,X+.02,X+mt-.02),Lt(u,J+j*.08+F*.068,at+C*.08+K*.068,j,C,.035,.03,X+.96,X+1.12)}{const J=gt(G[0],E[0],.78),at=gt(G[1],E[1],.78),X=zt(J,at),nt=.72,mt=.86,Dt=X+.52;Lt(u,J+F*.018,at+K*.018,j,C,nt+.05,.034,Dt-.025,Dt+mt+.025);for(let $t=0;$t<9;$t++){const Ct=gt(Dt+.05,Dt+mt-.05,$t/8);Lt(m,J+F*.038,at+K*.038,j,C,nt-.02,.022,Ct-.018,Ct+.018)}}}{const G=Ms.ax,E=Ms.az;Hi(t,o,-10.1,49.2,G,E,1.38,1.04,1.34),Hi(t,o,-9.1,50.6,G,E,1.38,1.04,1.34)}}const z=f("6465301UF1366N_part4");if(z){const y=z.ring,S=Xs(y),M=Ps(12.8);is(e,h,y,S-.4,M,[],S),pa(n,y,S-.4,M,.16);const k=Ns(Ls(y),!0);for(let L=0;L<k.length;L++){const R=k[L],D=k[(L+1)%k.length];Ue(e,R,D,.32,M-.05,M+.55),ao(s,R,D,.4,M+.55,M+.55,.08)}const A=(L,R,D,j,C,F)=>{const K=R[0]-L[0],J=R[1]-L[1],at=Math.hypot(K,J),X=K/at,nt=J/at,mt=[Ps(4.1),Ps(6.95),Ps(9.8)],Dt=(at-1.6)/C;for(const Jt of mt){const f0=(L[0]+R[0])*.5+D*(F*.5),r0=(L[1]+R[1])*.5+j*(F*.5);Lt(e,f0,r0,X,nt,at-.25,F,Jt-.24,Jt),Lt(h,f0,r0,X,nt,at-.4,F-.08,Jt-.27,Jt-.235);const H0=Jt+.09,m0=Jt+1.04,ee=L[0]+X*.3+D*(F-.06),pe=L[1]+nt*.3+j*(F-.06),Et=R[0]-X*.3+D*(F-.06),Vt=R[1]-nt*.3+j*(F-.06);l0(m,ve(ee,m0,pe),ve(Et,m0,Vt),.024,.024,6),l0(m,ve(ee,H0,pe),ve(Et,H0,Vt),.016,.016,6);const T0=Math.floor((at-.6)/.28);for(let _0=0;_0<=T0;_0++){const Ut=_0/T0,y0=gt(ee,Et,Ut),Y0=gt(pe,Vt,Ut),x0=_0%12===0?.02:.01;l0(m,ve(y0,Jt,Y0),ve(y0,m0,Y0),x0,x0,4)}for(let _0=0;_0<=C;_0++){const Ut=.8+_0*Dt,y0=L[0]+X*Ut+D*(F*.48),Y0=L[1]+nt*Ut+j*(F*.48);if(Lt(e,y0,Y0,X,nt,.2,F*.94,Jt,Jt+2.68),Lt(n,y0,Y0,X,nt,.05,F*.75,Jt+.06,Jt+2.55),_0<C){const x0=.8+(_0+.5)*Dt,A0=L[0]+X*x0,d0=L[1]+nt*x0,s0=Dt*.74;Lt(h,A0+D*.018,d0+j*.018,X,nt,Dt-.22,.035,Jt,Jt+2.64),Lt(u,A0+D*.032,d0+j*.032,X,nt,s0+.04,.04,Jt+.01,Jt+2.24),Lt(p,A0+D*.056,d0+j*.056,X,nt,s0-.04,.025,Jt+.04,Jt+2.19),Lt(l,A0+D*.072,d0+j*.072,X,nt,s0+.06,.055,Jt+2.18,Jt+2.25),Lt(l,A0+D*.072,d0+j*.072,X,nt,s0+.06,.055,Jt,Jt+.05);for(const Ot of[-.5,-.16,.16,.5])Lt(l,A0+X*(Ot*s0)+D*.074,d0+nt*(Ot*s0)+j*.074,X,nt,.052,.055,Jt+.04,Jt+2.2)}}}const $t=(L[0]+R[0])*.5+D*(F*.52),Ct=(L[1]+R[1])*.5+j*(F*.52);Lt(e,$t,Ct,X,nt,at-.15,F+.12,M-.26,M),Lt(h,$t,Ct,X,nt,at-.3,F,M-.29,M-.255)},I=[-20.86,10.89],T=[11.55,48.76],_=Math.hypot(T[0]-I[0],T[1]-I[1]);A(I,T,-37.87/_,(T[0]-I[0])/_,11,1.65);const P=[-20,10.16],G=[-9.34,1.2],E=Math.hypot(G[0]-P[0],G[1]-P[1]);A(P,G,(G[1]-P[1])/E,-10.66/E,3,1.35)}}function ff(t,o,e){const n=o(t.plaster),c=o(t.base.terracotta),s=o(t.base.ironBlack),a=o(t.base.steel),h=o(t.base.painted),u=o(t.base.timberDark),g=o(t.base.awning);{const[m,p]=Sn.tower.centre,l=Sn.tower.turn*Math.PI/180,r=Math.cos(l),d=Math.sin(l),f=Ps(Sn.tower.top),i=zt(m,p),w=i-.55,b=2.7*.5,x=2.15*.5,z=(E,L,R)=>[m+E*r-L*d,R,p+E*d+L*r],y=[[-1,-1],[1,-1],[1,1],[-1,1]],S=y.map(([E,L])=>z(E*b,L*b,w)),M=y.map(([E,L])=>z(E*x,L*x,f));for(let E=0;E<4;E++){const L=(E+1)%4;e.quadUV(S[L],S[E],M[E],M[L],[0,w-i],[2.7,w-i],[2.42,f-i],[.28,f-i])}e.quad(M[0],M[3],M[2],M[1]),e.quad(S[0],S[1],S[2],S[3]),Lt(n,m,p,r,d,1.85,1.85,w,f-.12,i),Lt(e,m,p,r,d,2.3,2.3,f-.16,f+.06);const k=f-1.56,A=f-.34,I=((k+A)*.5-w)/(f-w),T=gt(b,x,I),_=[{nx:d,nz:-r,tx:r,tz:d},{nx:r,nz:d,tx:-d,tz:r},{nx:-d,nz:r,tx:-r,tz:-d},{nx:-r,nz:-d,tx:d,tz:-r}];for(const E of _)for(const L of[-.36,0,.36]){const R=m+E.nx*(T+.012)+E.tx*L,D=p+E.nz*(T+.012)+E.tz*L;Lt(s,R+E.nx*.008,D+E.nz*.008,E.tx,E.tz,.13,.036,k,A);for(const j of[-1,1])Lt(e,R+E.tx*(j*.088)+E.nx*.032,D+E.tz*(j*.088)+E.nz*.032,E.tx,E.tz,.048,.075,k-.04,A+.04);Lt(e,R+E.nx*.034,D+E.nz*.034,E.tx,E.tz,.224,.078,A,A+.05),Lt(e,R+E.nx*.034,D+E.nz*.034,E.tx,E.tz,.224,.078,k-.05,k)}const P=f+2.85;Lt(a,m,p,r,d,.24,.24,f+.04,f+.12),l0(a,ve(m,f+.06,p),ve(m,P,p),.032,.018,8);const G=(E,L,R,D,j)=>{const C=-R,F=L;l0(a,ve(m-L*D*.4,E,p-R*D*.4),ve(m+L*D*.6,E,p+R*D*.6),.014,.012,6);for(let K=0;K<j;K++){const J=K/(j-1),at=m+L*gt(-D*.38,D*.56,J),X=p+R*gt(-D*.38,D*.56,J),nt=gt(.44,.19,J);l0(a,ve(at-C*nt,E,X-F*nt),ve(at+C*nt,E,X+F*nt),.009,.009,5)}};G(f+1.88,r,d,1.35,6),G(f+2.58,-d,r,1.05,5)}{const m=b1.ninetyMiles,p=m.ring,l=Ps(m.top),r=Xs(p);is(e,e,p,r-.55,l,[],r),pa(n,p,r-.55,l,.14);const d=Ns(Ls(p),!0);for(let E=0;E<d.length;E++){const L=d[E],R=d[(E+1)%d.length];ao(e,L,R,.28,l,l,.08)}const f=p[0],i=p[1],w=i[0]-f[0],b=i[1]-f[1],x=Math.hypot(w,b),z=w/x,y=b/x,[S,M]=ua(p);let k=b/x,A=-w/x;((f[0]+i[0])*.5-S)*k+((f[1]+i[1])*.5-M)*A<0&&(k=-k,A=-A);const I=b1.sign,T=f[0]+z*I.along,_=f[1]+y*I.along;kn(t,o,"90miles",T,_,k,A,l-I.below-I.height*.5,I.width,I.height,.032,t.base.ironBlack,.02);const P=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],G=[2.45,2.2,2];for(let E=0;E+1<P.length;E++){const L=P[E],R=P[E+1],D=zt(L[0],L[1]),j=zt(R[0],R[1]),C=G[E];Ue(e,L,R,.26,D-.55,D+C,j-.55,j+C,Math.min(D,j)),ao(e,L,R,.32,D+C,j+C,.07),Eo(n,L,R,.26,D-.55,D+C,j-.55,j+C);const F=R[0]-L[0],K=R[1]-L[1],J=Math.hypot(F,K),at=F/J,X=K/J,nt=X,mt=-at,Dt=(L[0]+R[0])*.5,$t=(L[1]+R[1])*.5,Ct=(D+j)*.5;if(E===0){Lt(s,Dt+nt*.132,$t+mt*.132,at,X,1.42,.045,Ct-.08,Ct+2.1);for(const pe of[-1,1])Lt(h,Dt+at*(pe*.33)+nt*.15,$t+X*(pe*.33)+mt*.15,at,X,.62,.036,Ct-.02,Ct+2.04);Lt(e,Dt+nt*.165,$t+mt*.165,at,X,1.56,.075,Ct+2.1,Ct+2.2);const Jt=1.45,f0=.98,r0=[Dt-at*Jt+nt*.14,$t-X*Jt+mt*.14],H0=[Dt+at*Jt+nt*.14,$t+X*Jt+mt*.14],m0=[H0[0]+nt*f0,H0[1]+mt*f0],ee=[r0[0]+nt*f0,r0[1]+mt*f0];Qo(g,[le(r0[0],Ct+2.38,r0[1]),le(H0[0],Ct+2.38,H0[1]),le(m0[0],Ct+2.04,m0[1]),le(ee[0],Ct+2.04,ee[1])],.055),Ue(g,ee,m0,.035,Ct+1.88,Ct+2.04),l0(s,ve(ee[0],Ct+2,ee[1]),ve(m0[0],Ct+2,m0[1]),.018,.018,6);for(const[pe,Et]of[[r0,ee],[H0,m0]])l0(s,ve(pe[0],Ct+2.06,pe[1]),ve(Et[0],Ct+2,Et[1]),.014,.014,6),l0(s,ve(pe[0],Ct+1.72,pe[1]),ve(Et[0],Ct+2,Et[1]),.012,.012,6)}else E===1&&(Lt(s,Dt+nt*.132,$t+mt*.132,at,X,1.08,.05,Ct-.08,Ct+1.92),Lt(u,Dt+nt*.15,$t+mt*.15,at,X,.98,.04,Ct-.02,Ct+1.88))}}{const m=b1.gardenWall,p=m.points;for(let l=0;l+1<p.length;l++){const r=p[l],d=p[l+1],f=zt(r[0],r[1]),i=zt(d[0],d[1]);Ue(e,r,d,m.thickness,f-.45,f+m.height,i-.45,i+m.height,Math.min(f,i)),ao(e,r,d,m.thickness+.06,f+m.height,i+m.height,.07),Eo(n,r,d,m.thickness,f-.45,f+m.height,i-.45,i+m.height)}for(const l of[p[0],p[p.length-1]]){const r=zt(l[0],l[1]);Lt(e,l[0],l[1],1,0,.34,.34,r-.45,r+m.height+.12,r),Lt(c,l[0],l[1],1,0,.4,.4,r+m.height+.12,r+m.height+.18)}}}function df(t,o,e){const n=o(t.plaster),c=o(t.base.terracotta),s=o(t.concrete),a=o(t.sandstone),h=o(t.base.ironGreen),u=o(t.base.ironBlack),g=o(t.base.painted);{const p=Sn.eastTerrace,l=p.ring,r=[l[2],l[1],l[0]];for(let D=0;D+1<r.length;D++){const j=r[D],C=r[D+1],F=Math.hypot(C[0]-j[0],C[1]-j[1]),K=Math.max(1,Math.round(F/5));for(let J=0;J<K;J++){const at=[gt(j[0],C[0],J/K),gt(j[1],C[1],J/K)],X=[gt(j[0],C[0],(J+1)/K),gt(j[1],C[1],(J+1)/K)],nt=zt(at[0],at[1]),mt=zt(X[0],X[1]);Ue(e,at,X,p.wallThickness,nt-.35,nt+p.wallHeight,mt-.35,mt+p.wallHeight,Math.min(nt,mt)),ao(c,at,X,p.wallThickness+.08,nt+p.wallHeight,mt+p.wallHeight,.07),Eo(n,at,X,p.wallThickness,nt-.35,nt+p.wallHeight,mt-.35,mt+p.wallHeight)}}const d=Xs(l);is(s,s,l,d-.3,d+.14);const f=Hr.buildings.find(D=>D.id==="6465801UF1366N_part3"),i=l[3],w=l[4],x=(zt(i[0],i[1])+zt(w[0],w[1]))*.5+3.6;if(f){const D=Xs(f.ring);is(e,e,f.ring,D-.35,x,[],D),pa(n,f.ring,D-.35,x,.14)}const z=w[0]-i[0],y=w[1]-i[1],S=Math.hypot(z,y),M=z/S,k=y/S,A=-k,I=M,T=1.8,_=.2,P=[i[0]-M*.2,i[1]-k*.2],G=[w[0]+M*.2,w[1]+k*.2],E=[G[0]+A*T,G[1]+I*T],L=[P[0]+A*T,P[1]+I*T];Qo(n,[le(P[0],x,P[1]),le(L[0],x,L[1]),le(E[0],x,E[1]),le(G[0],x,G[1])],_);const R=x-_;for(let D=.9;D<=S-.5;D+=2.6){const j=[i[0]+M*D-A*.08,i[1]+k*D-I*.08],C=[i[0]+M*D+A*(T-.14),i[1]+k*D+I*(T-.14)];Ue(n,j,C,.22,R-.34,R+.02,R-.22,R+.02)}}const m=tn(34.65,-2.78);{const p=zr.points,l=[p[0],p[1],m],r=zr.thickness,d=(f,i,w,b,x,z,y)=>{const S=zt(f[0],f[1])+.12,M=f[0]+b*(r*.5),k=f[1]+x*(r*.5);Lt(u,M+b*.012,k+x*.012,i,w,z+.08,.03,S-.04,S+y+.04),Lt(e,M+b*.04,k+x*.04,i,w,z+.22,.075,S+y+.03,S+y+.13);for(const A of[-1,1]){Lt(e,M+i*(A*(z*.5+.065))+b*.038,k+w*(A*(z*.5+.065))+x*.038,i,w,.09,.07,S-.04,S+y+.06);const I=M+i*(A*z*.25)+b*.025,T=k+w*(A*z*.25)+x*.025;Lt(g,I,T,i,w,z*.47,.035,S,S+y);for(const[_,P]of[[.14,y*.44],[y*.52,y-.14]])Lt(u,I+b*.018,T+x*.018,i,w,z*.34,.012,S+_,S+P),Lt(g,I+b*.022,T+x*.022,i,w,z*.3,.014,S+_+.025,S+P-.025)}Lt(u,M+b*.044,k+x*.044,i,w,.018,.012,S,S+y)};for(let f=0;f+1<l.length;f++){const i=l[f],w=l[f+1],b=w[0]-i[0],x=w[1]-i[1],z=Math.hypot(b,x),y=b/z,S=x/z,M=S,k=-y,A=Math.max(2,Math.round(z/4.2));for(let I=0;I<A;I++){const T=[gt(i[0],w[0],I/A),gt(i[1],w[1],I/A)],_=[gt(i[0],w[0],(I+1)/A),gt(i[1],w[1],(I+1)/A)],P=zt((T[0]+_[0])*.5,(T[1]+_[1])*.5),G=f===1&&I===A-1?2.38:f===1?2.22:2.12,E=P+G,L=Math.min(zt(T[0],T[1]),zt(_[0],_[1]));Ue(e,T,_,r,L-.45,E,L-.45,E,L),ao(e,T,_,r+.08,E,E,.08),Eo(n,T,_,r,L-.45,E);const R=zt(T[0],T[1]);Lt(e,T[0]+M*.09,T[1]+k*.09,y,S,.38,r+.2,R-.45,E+.1,R),Lt(e,T[0]+M*.09,T[1]+k*.09,y,S,.44,r+.26,E+.1,E+.16)}if(f===l.length-2){const I=zt(w[0],w[1]),T=2.46;Lt(e,w[0]+M*.08,w[1]+k*.08,y,S,.46,r+.24,I-.45,I+T,I),Lt(e,w[0]+M*.08,w[1]+k*.08,y,S,.52,r+.3,I+T,I+T+.08,I);const _=[w[0]-M*4.2,w[1]-k*4.2],P=zt(_[0],_[1]);Ue(e,w,_,.28,I-.45,I+2.25,P-.45,P+2.25,Math.min(I,P)),ao(e,w,_,.34,I+2.25,P+2.25,.07),Eo(n,w,_,.28,I-.45,I+2.25,P-.45,P+2.25)}f===1&&(d([gt(i[0],w[0],.72),gt(i[1],w[1],.72)],y,S,M,k,1.62,1.98),d([gt(i[0],w[0],.28),gt(i[1],w[1],.28)],y,S,M,k,1.5,1.88))}}{const p=tn(35.65,-2.92),l=[m,p,[23.2,98.8],[18.5,99.6],[11.5,102]],r=.78,d=1.38;for(let f=0;f+1<l.length;f++){const i=l[f],w=l[f+1],b=zt(i[0],i[1]),x=zt(w[0],w[1]),z=Math.min(b,x);Ue(a,i,w,.34,b-.4,b+r,x-.4,x+r,z),ao(s,i,w,.4,b+r,x+r,.06);const y=Math.hypot(w[0]-i[0],w[1]-i[1]),S=b+r+.06+d,M=x+r+.06+d,k=b+r+.14,A=x+r+.14;l0(h,ve(i[0],S,i[1]),ve(w[0],M,w[1]),.022,.022,6),l0(h,ve(i[0],k,i[1]),ve(w[0],A,w[1]),.018,.018,6);const I=Math.max(1,Math.round(y/2.2));for(let _=0;_<=I;_++){const P=_/I,G=gt(i[0],w[0],P),E=gt(i[1],w[1],P),L=gt(b+r+.04,x+r+.04,P),R=gt(S+.04,M+.04,P);Lt(h,G,E,1,0,.055,.055,L,R)}const T=Math.max(2,Math.floor(y/.15));for(let _=1;_<T;_++){const P=_/T,G=gt(i[0],w[0],P),E=gt(i[1],w[1],P),L=gt(k,A,P),R=gt(S,M,P);l0(h,ve(G,L,E),ve(G,R,E),.01,.01,4)}}}}function pf(t,o,e){const n=o(t.plaster),c=o(t.base.roof),s=o(t.base.terracotta),a=o(t.concrete),h=o(t.greyBin),u=o(t.base.glass),g=o(t.base.timberDark),m=o(t.base.timber),p=o(t.azulejo),l=o(t.base.ironBlack),r=o(t.base.ironGreen),d=o(t.base.steel),f=o(t.base.lawn),i=Hr.buildings;for(const w of i){if(!w.floors||w.floors<=0||!w.ring||w.ring.length<3||Zh.has(w.id)||Jh.has(w.id))continue;const b=Ls(w.ring);if(b.length<3||Math.abs(rs(b))<1)continue;const[x,z,y,S]=ei(b),[M,k]=ua(b),A=M>=-118&&y>=-118,I=M>=-136&&k<=-25;if(!A&&!I||x>44||S<-85||z>106)continue;const T=Xs(b),_=zt(M,k),P=w.floors>=5,G=w.id==="6364501UF1366S_part5",E=w.id==="6365201UF1366N_part2",L=w.id==="6265501UF1366N_part4",R=w.id==="6265501UF1366N_part5",D=P?Io(w.floors,5,11)*3.05:L?3.45:w.floors===1?3.25:6.15,j=_+D,C=G||L||R,F=L||R||G||E||P,K=F?e:n;if(is(K,P?a:C?K:c,b,T-.45,j,w.holes??[],T),F&&pa(n,b,T-.45,j,.14),P){const J=Ns(b,!0);for(let at=0;at<J.length;at++){const X=J[at],nt=J[(at+1)%J.length];Ue(e,X,nt,.34,j-.05,j+.7),ao(e,X,nt,.4,j+.7,j+.7,.07);const mt=nt[0]-X[0],Dt=nt[1]-X[1],$t=Math.hypot(mt,Dt);if($t<4.5)continue;const Ct=mt/$t,Jt=Dt/$t,f0=Dt/$t,r0=-mt/$t,H0=Math.min(w.floors,10),m0=1.25,ee=Math.max(2,Math.floor(($t-1.2)/3.8)),pe=($t-1.2)/ee;for(let Et=1;Et<H0;Et++){const Vt=_+Et*3.05;Lt(e,(X[0]+nt[0])*.5+f0*(m0*.5),(X[1]+nt[1])*.5+r0*(m0*.5),Ct,Jt,$t-.5,m0,Vt-.2,Vt+.04),Lt(a,(X[0]+nt[0])*.5+f0*(m0*.5),(X[1]+nt[1])*.5+r0*(m0*.5),Ct,Jt,$t-.65,m0-.08,Vt-.23,Vt-.195);const T0=X[0]+Ct*.45+f0*(m0-.06),_0=X[1]+Jt*.45+r0*(m0-.06),Ut=nt[0]-Ct*.45+f0*(m0-.06),y0=nt[1]-Jt*.45+r0*(m0-.06);l0(d,ve(T0,Vt+1.04,_0),ve(Ut,Vt+1.04,y0),.022,.022,5),l0(d,ve(T0,Vt+.12,_0),ve(Ut,Vt+.12,y0),.015,.015,5);const Y0=Math.max(4,Math.floor(($t-.9)/.55));for(let x0=0;x0<=Y0;x0++){const A0=x0/Y0,d0=gt(T0,Ut,A0),s0=gt(_0,y0,A0);l0(d,ve(d0,Vt+.04,s0),ve(d0,Vt+1.04,s0),.011,.011,4)}for(let x0=0;x0<=ee;x0++){const A0=.6+x0*pe;if(Lt(e,X[0]+Ct*A0+f0*(m0*.48),X[1]+Jt*A0+r0*(m0*.48),Ct,Jt,.18,m0*.92,Vt+.04,Vt+2.86),x0<ee){const d0=.6+(x0+.5)*pe,s0=X[0]+Ct*d0,Ot=X[1]+Jt*d0,Kt=pe*.72;Lt(a,s0+f0*.016,Ot+r0*.016,Ct,Jt,pe-.2,.032,Vt+.04,Vt+2.8),Lt(l,s0+f0*.03,Ot+r0*.03,Ct,Jt,Kt,.036,Vt+.06,Vt+2.26),Lt(u,s0+f0*.052,Ot+r0*.052,Ct,Jt,Kt-.08,.024,Vt+.1,Vt+2.22),Lt(g,s0+f0*.066,Ot+r0*.066,Ct,Jt,Kt+.04,.045,Vt+2.2,Vt+2.27);for(const it of[-.5,0,.5])Lt(g,s0+Ct*(it*Kt)+f0*.066,Ot+Jt*(it*Kt)+r0*.066,Ct,Jt,.05,.045,Vt+.08,Vt+2.22)}}}}}else{const J=Ns(b,!0);if(C)for(let at=0;at<J.length;at++){const X=J[at],nt=J[(at+1)%J.length];Ue(e,X,nt,.28,j-.05,j+.34),ao(e,X,nt,.34,j+.34,j+.34,.07)}else ef(c,s,b,j,w.holes??[]);for(let at=0;at<J.length;at++){if(G&&(at===4||at===8||at===19)||E&&(at===0||at===6)||L||R)continue;const X=J[at],nt=J[(at+1)%J.length],mt=nt[0]-X[0],Dt=nt[1]-X[1],$t=Math.hypot(mt,Dt);if($t<3.6)continue;const Ct=(X[0]+nt[0])*.5,Jt=(X[1]+nt[1])*.5;if(Ct<-122||Ct>34||Jt<-75||Jt>92)continue;const f0=mt/$t,r0=Dt/$t,H0=Dt/$t,m0=-mt/$t,ee=zt(Ct,Jt),pe=Math.min(3,Math.max(1,Math.floor(($t-1.2)/3.4)));for(let Et=0;Et<pe;Et++){const Vt=(Et+.5)/pe,T0=gt(X[0],nt[0],Vt),_0=gt(X[1],nt[1],Vt),Ut=zt(T0,_0);Ui(t,o,T0,_0,f0,r0,H0,m0,Ut+1.05,1.05,1.2,!0),w.floors>=2&&Ui(t,o,T0,_0,f0,r0,H0,m0,Ut+3.95,1.05,1.2,!0)}$t>5&&at===0&&da(t.base.timberDark,t.base.ceramicWhite,o,X[0]+f0*.75,X[1]+r0*.75,f0,r0,H0,m0,ee+1.55,.24,.18,.025)}if(L){const at=J[0],X=J[1],nt=X[0]-at[0],mt=X[1]-at[1],Dt=Math.hypot(nt,mt)||1,$t=nt/Dt,Ct=mt/Dt,Jt=mt/Dt,f0=-nt/Dt;{const r0=gt(at[0],X[0],.84),H0=gt(at[1],X[1],.84),m0=zt(r0,H0),ee=1.02,pe=2.08;Lt(l,r0+Jt*.02,H0+f0*.02,$t,Ct,ee+.08,.04,m0-.05,m0+pe+.04),Lt(m,r0+Jt*.036,H0+f0*.036,$t,Ct,ee,.04,m0,m0+pe);for(const Et of[-.46,0,.46])Lt(g,r0+$t*(Et*ee)+Jt*.056,H0+Ct*(Et*ee)+f0*.056,$t,Ct,.045,.018,m0+.02,m0+pe-.02);Lt(d,r0-$t*.36+Jt*.068,H0-Ct*.36+f0*.068,$t,Ct,.03,.035,m0+.98,m0+1.12),da(t.base.ironBlack,t.base.ceramicWhite,o,r0-$t*.72,H0-Ct*.72,$t,Ct,Jt,f0,m0+1.56,.22,.16,.02),Lt(l,r0-$t*.72+Jt*.08,H0-Ct*.72+f0*.08,$t,Ct,.14,.14,m0+1.78,m0+2.04)}{const r0=gt(at[0],X[0],.48),H0=gt(at[1],X[1],.48);_a(t,o,r0,H0,$t,Ct,Jt,f0,zt(r0,H0)+1.02,1.56,1.16,.16);const m0=gt(at[0],X[0],.16),ee=gt(at[1],X[1],.16);_a(t,o,m0,ee,$t,Ct,Jt,f0,zt(m0,ee)+1.04,.9,1.08,.24)}{const r0=gt(at[0],X[0],.52)-Jt*1.4,H0=gt(at[1],X[1],.52)-f0*1.4,m0=2.45;Lt(e,r0,H0,$t,Ct,3.6,3.2,j-.1,j+m0,_),Lt(n,r0,H0,$t,Ct,3.3,2.9,j-.1,j+m0-.08,_),Lt(e,r0,H0,$t,Ct,3.74,3.34,j+m0,j+m0+.07,_),_a(t,o,r0+Jt*1.6,H0+f0*1.6,$t,Ct,Jt,f0,j+.72,.78,1.02,.32)}if(J.length>=8){const r0=J[7],H0=J[0],m0=H0[0]-r0[0],ee=H0[1]-r0[1],pe=Math.hypot(m0,ee)||1,Et=m0/pe,Vt=ee/pe,T0=ee/pe,_0=-m0/pe,Ut=(r0[0]+H0[0])*.5,y0=(r0[1]+H0[1])*.5;_a(t,o,Ut,y0,Et,Vt,T0,_0,zt(Ut,y0)+1.05,1.15,1.12,.22)}}if(R)for(let at=0;at<J.length;at++){const X=J[at],nt=J[(at+1)%J.length],mt=nt[0]-X[0],Dt=nt[1]-X[1],$t=Math.hypot(mt,Dt);if($t<3)continue;const Ct=mt/$t,Jt=Dt/$t,f0=Dt/$t,r0=-mt/$t;if(f0<.25&&r0>-.25)continue;const H0=(X[0]+nt[0])*.5,m0=(X[1]+nt[1])*.5,ee=zt(H0,m0);_a(t,o,H0,m0,Ct,Jt,f0,r0,ee+3.85,1.05,1.18,.24)}if(E){const at=ha.southGableWall,[X,nt]=at.wallStart,[mt,Dt]=at.wallEnd,$t=mt-X,Ct=Dt-nt,Jt=Math.hypot($t,Ct)||1,f0=$t/Jt,r0=Ct/Jt,H0=Ct/Jt,m0=-$t/Jt,ee=-H0,pe=-m0,Et=o(t.base.painted),Vt=at.window,T0=gt(X,mt,Vt.t),_0=gt(nt,Dt,Vt.t),Ut=zt(T0,_0),y0=Vt.width*.5,Y0=Ut+Vt.sillHeight,x0=Ut+Vt.springHeight,A0=Vt.archTopHeight-Vt.springHeight,d0=10;for(let Kt=0;Kt<d0;Kt++){const it=-y0+Vt.width*Kt/d0,wt=-y0+Vt.width*(Kt+1)/d0,kt=(it+wt)*.5,At=wt-it+.004,Gt=kt/y0,It=x0+A0*Math.sqrt(Math.max(0,1-Gt*Gt));Lt(u,T0+f0*kt+H0*.015,_0+r0*kt+m0*.015,f0,r0,At,.03,Y0+.01,It);const Ft=y0+.07,o0=kt/Ft,h0=x0+(A0+.08)*Math.sqrt(Math.max(0,1-o0*o0));Lt(e,T0+f0*kt+H0*.025,_0+r0*kt+m0*.025,f0,r0,At+.012,.05,It,h0)}Lt(e,T0+H0*.045,_0+m0*.045,f0,r0,Vt.width+.14,.09,Y0-.05,Y0+.01);const s0=Vt.grilleDepth,Ot=x0+.04;for(let Kt=0;Kt<Vt.verticalBars;Kt++){const it=gt(-y0,y0,Kt/(Vt.verticalBars-1)),wt=T0+f0*it+H0*s0,kt=_0+r0*it+m0*s0;l0(l,ve(wt,Y0+.01,kt),ve(wt,Ot,kt),.01,.01,6)}for(let Kt=0;Kt<Vt.horizontalBars;Kt++){const it=gt(Y0+.06,Ot-.06,Kt/(Vt.horizontalBars-1));l0(l,ve(T0-f0*(y0+.015)+H0*s0,it,_0-r0*(y0+.015)+m0*s0),ve(T0+f0*(y0+.015)+H0*s0,it,_0+r0*(y0+.015)+m0*s0),.011,.011,6)}for(const Kt of[-1,1])for(const it of[Y0+.12,Ot-.1]){const wt=T0+f0*(Kt*y0),kt=_0+r0*(Kt*y0);l0(l,ve(wt,it,kt),ve(wt+H0*s0,it,kt+m0*s0),.009,.009,5)}{const Kt=gt(X,mt,.91),it=gt(nt,Dt,.91),wt=zt(Kt,it),kt=wt+.44,At=wt+1.04;Lt(Et,Kt+H0*.011,it+m0*.011,f0,r0,.44,.022,kt-.01,At+.01),Lt(l,Kt+H0*.014,it+m0*.014,f0,r0,.38,.024,kt+.025,At-.025),Lt(Et,Kt+H0*.018,it+m0*.018,f0,r0,.35,.028,kt+.038,At-.038),Lt(d,Kt-f0*.12+H0*.033,it-r0*.12+m0*.033,f0,r0,.03,.01,(kt+At)*.5-.028,(kt+At)*.5+.028)}{const Kt=at.downpipe,it=gt(X,mt,Kt.t)+H0*Kt.offsetFromWall,wt=gt(nt,Dt,Kt.t)+m0*Kt.offsetFromWall,kt=zt(it,wt);l0(Et,ve(it,kt+Kt.bottomHeight,wt),ve(it,kt+Kt.topHeight,wt),Kt.radius,Kt.radius,10),l0(Et,ve(it,kt+Kt.topHeight-.1,wt),ve(it,kt+Kt.topHeight+.02,wt),Kt.radius*1.15,Kt.radius*1.55,10);for(const At of[.14,.52,.88]){const Gt=kt+gt(Kt.bottomHeight,Kt.topHeight,At);l0(Et,ve(it,Gt-.015,wt),ve(it,Gt+.015,wt),Kt.radius*1.18,Kt.radius*1.18,10)}}for(let it=0;it<6;it++){const wt=[gt(X,mt,it/6)+H0*.015,gt(nt,Dt,it/6)+m0*.015],kt=[gt(X,mt,(it+1)/6)+H0*.015,gt(nt,Dt,(it+1)/6)+m0*.015],At=zt(wt[0],wt[1]),Gt=zt(kt[0],kt[1]);Ue(h,wt,kt,.03,At-.06,At+.14,Gt-.06,Gt+.14,Math.min(At,Gt))}{const Kt=[X+ee*.14,nt+pe*.14],it=[mt+ee*.14,Dt+pe*.14];ao(e,Kt,it,.34,j+.06,j+.06,.14);const wt=Math.floor((Jt-.6)/.22);for(let kt=0;kt<=wt;kt++){const At=.04+.92*(kt/Math.max(1,wt)),Gt=gt(X,mt,At),It=gt(nt,Dt,At);l0(s,ve(Gt+ee*.24,j+.14,It+pe*.24),ve(Gt+ee*.95,j+.34,It+pe*.95),.085,.08,6)}}{const Kt=gt(X,mt,.56)+ee*1.15,it=gt(nt,Dt,.56)+pe*1.15,wt=j-.05,kt=j+1.08;Lt(e,Kt,it,f0,r0,1.18,.64,wt,kt,_),Lt(n,Kt,it,f0,r0,.9,.36,wt,kt-.08,_),Lt(e,Kt,it,f0,r0,1.24,.7,kt-.08,kt+.04,_);const At=kt+.04,Gt=At+.36,It=.44,Ft=.52;Lt(l,Kt,it,f0,r0,It*.62,Ft*.78,At,At+.22);const o0=6;for(let h0=0;h0<o0;h0++){const N0=h0/o0,M0=(h0+1)/o0,yt=(N0+M0)*.5,qt=It*(1-yt*.85),Bt=gt(At,Gt,N0),u0=gt(At,Gt,M0)+.015;for(const Nt of[-1,1]){const Qt=Nt*(qt*.5);Lt(s,Kt+f0*Qt,it+r0*Qt,f0,r0,.075,Ft,Bt,u0)}}l0(s,ve(Kt-ee*(Ft*.52),Gt+.02,it-pe*(Ft*.52)),ve(Kt+ee*(Ft*.52),Gt+.02,it+pe*(Ft*.52)),.055,.055,6)}{const Kt=Xe(136.15,-1.9),it=Xe(139.55,-1.9),wt=Xe(136.15,-4.1),kt=Xe(139.55,-4.1),At=.44,Gt=zt(Kt[0],Kt[1]),It=zt(it[0],it[1]),Ft=zt(wt[0],wt[1]);Ue(e,Kt,it,.28,Gt-.35,Gt+At,It-.35,It+At,Math.min(Gt,It)),ao(e,Kt,it,.34,Gt+At,It+At,.055),Eo(n,Kt,it,.28,Gt-.35,Gt+At,It-.35,It+At),Ue(e,Kt,wt,.28,Gt-.35,Gt+At,Ft-.35,Ft+At,Math.min(Gt,Ft)),ao(e,Kt,wt,.34,Gt+At,Ft+At,.055),Eo(n,Kt,wt,.28,Gt-.35,Gt+At,Ft-.35,Ft+At);const o0=Math.min(Gt,It,Ft)+At-.04;is(f,f,[Kt,it,kt,wt],o0-.35,o0);const[h0,N0]=ha.junctionLantern.at,M0=zt(h0,N0);Lt(e,h0,N0,f0,r0,.54,.54,M0-.3,M0+At+.02,M0),Lt(r,h0,N0,f0,r0,.28,.28,M0+At+.01,M0+At+.06);for(const yt of[-.1,.1])for(const qt of[-.1,.1]){const Bt=h0+f0*yt-r0*qt,u0=N0+r0*yt+f0*qt;l0(d,ve(Bt,M0+At+.05,u0),ve(Bt,M0+At+.085,u0),.013,.013,6)}}}}}{const w=[-62.95,53.61],b=[-49.77,45.71],x=b[0]-w[0],z=b[1]-w[1],y=Math.hypot(x,z),S=x/y,M=z/y,k=M,A=-S,I=gt(w[0],b[0],.72),T=gt(w[1],b[1],.72),_=zt(I,T),P=2.6,G=.55,E=_+2.05,L=.98;for(const m0 of[-1,1]){const ee=I+S*(m0*(L+.24))+k*(G*.5),pe=T+M*(m0*(L+.24))+A*(G*.5);Lt(e,ee,pe,S,M,.48,G,_-.3,_+3.2,_)}const R=10;for(let m0=0;m0<R;m0++){const ee=gt(-L,L,m0/R),pe=gt(-L,L,(m0+1)/R),Et=(ee+pe)*.5,Vt=E+Math.sqrt(Math.max(0,L*L-Et*Et));Lt(e,I+S*Et+k*(G*.5),T+M*Et+A*(G*.5),S,M,pe-ee+.02,G,Vt,_+3.2,_)}Lt(e,I+k*(G*.52),T+A*(G*.52),S,M,P+.14,G+.1,_+3.18,_+3.3,_),Lt(u,I+k*.06,T+A*.06,S,M,1.72,.05,_+.04,_+2.38),Lt(g,I+k*.09,T+A*.09,S,M,.07,.06,_+.04,_+2.38),Lt(g,I+k*.09,T+A*.09,S,M,1.8,.06,_+2.36,_+2.44);for(const m0 of[-1,1])Lt(g,I+S*(m0*.88)+k*.09,T+M*(m0*.88)+A*.09,S,M,.07,.06,_+.04,_+2.38);kn(t,o,"comunidad",I+k*G,T+A*G,k,A,_+2.94,2.3,.56,.026,t.base.timberDark,.02);const D=gt(w[0],b[0],.48),j=gt(w[1],b[1],.48),C=zt(D,j);kn(t,o,"oficinas-board",D,j,k,A,C+2.15,1.35,.92,.032,t.base.timberDark,.035);for(const[m0,ee,pe,Et]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const Vt=gt(w[0],b[0],m0),T0=gt(w[1],b[1],m0),_0=zt(Vt,T0);Lt(u,Vt+k*.03,T0+A*.03,S,M,ee-.14,.04,_0+pe+.06,_0+Et-.06),Lt(g,Vt+k*.05,T0+A*.05,S,M,ee,.06,_0+Et-.08,_0+Et),Lt(g,Vt+k*.05,T0+A*.05,S,M,ee,.06,_0+pe,_0+pe+.08);for(const Ut of[-1,1])Lt(g,Vt+S*(Ut*(ee*.5-.04))+k*.05,T0+M*(Ut*(ee*.5-.04))+A*.05,S,M,.08,.06,_0+pe,_0+Et);Lt(e,Vt+k*.16,T0+A*.16,S,M,ee+.36,.26,_0+Et+.04,_0+Et+.16,_0)}const F=[-49.37,46.04],K=[-45.29,43.53],J=K[0]-F[0],at=K[1]-F[1],X=Math.hypot(J,at),nt=J/X,mt=at/X,Dt=mt,$t=-nt,Ct=gt(F[0],K[0],.5),Jt=gt(F[1],K[1],.5),f0=zt(Ct,Jt);Lt(u,Ct+Dt*.04,Jt+$t*.04,nt,mt,1.45,.05,f0+.05,f0+2.25),Lt(g,Ct+Dt*.06,Jt+$t*.06,nt,mt,1.55,.06,f0+2.22,f0+2.3),Lt(g,Ct+Dt*.06,Jt+$t*.06,nt,mt,.07,.06,f0+.05,f0+2.25),kn(t,o,"comunidad",Ct,Jt,Dt,$t,f0+2.86,2.45,.56,.03,t.base.timberDark,.02);const r0=-47.6,H0=35.8;sf(t,o,r0,H0,-.45,-.89,zt(r0,H0)+.04)}{const w=mn.frame.origin,b=mn.frame.toward,x=We(w,[b[0]-w[0],b[1]-w[1]]),z=(P,G)=>ft(x,P,-G),y=x.ax,S=x.az,M=.62,k=1.05,A=mn.wall.thickness,I=mn.wall.pierWidth,T=(P,G)=>{const[E,L]=z(P,G),R=zt(E,L);Lt(n,E,L,y,S,I,I,R-.28,R+k,R),Lt(n,E,L,y,S,I+.06,I+.06,R+k,R+k+.05)},_=(P,G,E,L,R,D)=>{const j=z(P,G),C=z(E,L);if(Math.hypot(C[0]-j[0],C[1]-j[1])<.15)return;const F=zt(j[0],j[1]),K=zt(C[0],C[1]);Ue(n,j,C,D,F-.28,F+R,K-.28,K+R,Math.min(F,K)),ao(n,j,C,D+.05,F+R,K+R,.05)};for(const P of mn.patios){const G=P.kind==="verge",E=G?mn.wall.vergeHeight:M,L=G?mn.wall.vergeThickness:A,R="gate"in P&&Array.isArray(P.gate)?P.gate:null;if(R){const[D,j]=R;D-P.s0>.35&&_(P.s0,P.oFront,D-I*.4,P.oFront,E,L),P.s1-j>.35&&_(j+I*.4,P.oFront,P.s1,P.oFront,E,L),T(D,P.oFront),T(j,P.oFront);const C=z(D+I*.45,P.oFront),F=z(j-I*.45,P.oFront),K=Math.min(zt(C[0],C[1]),zt(F[0],F[1]));if(Math.hypot(F[0]-C[0],F[1]-C[1])>.3){Ue(g,C,F,.045,K+.22,K+.29),Ue(g,C,F,.045,K+.78,K+.85);const at=7;for(let X=0;X<at;X++){const nt=(X+.5)/at,mt=gt(C[0],F[0],nt),Dt=gt(C[1],F[1],nt);Lt(m,mt,Dt,y,S,.065,.032,K+.06,K+.96)}}}else _(P.s0,P.oFront,P.s1,P.oFront,E,L);if(G||(T(P.s0,P.oFront),T(P.s1,P.oFront)),P.northWall&&_(P.s0,P.oFront,P.s0,P.oBack,M+.25,A),P.southWall&&_(P.s1,P.oFront,P.s1,P.oBack,M+.25,A),P.bench&&R){const D=R[0]>(P.s0+P.s1)*.5?P.s0+1.35:P.s1-1.35,[j,C]=z(D,P.oFront-.55),F=zt(j,C);Lt(n,j,C,y,S,1.15,.42,F-.22,F+.46,F),Lt(p,j,C,y,S,1.18,.44,F+.46,F+.5)}}}}function uf(t,o){const e=o(Qh());af(t,o,e),cf(t,o,e),rf(t,o,e),lf(t,o,e),hf(t,o,e),ff(t,o,e),df(t,o,e),pf(t,o,e)}const fl=()=>de({key:"e1-clay",surface:y2+`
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
}`});function In(t,o,e,n,c){(e[2]-o[2])*(c[0]-o[0])-(e[0]-o[0])*(c[2]-o[2])>=0?t.quad(o,e,n,c):t.quad(o,c,n,e)}function Pc(t,o,e,n,c,s,a,h,u){(e[2]-o[2])*(c[0]-o[0])-(e[0]-o[0])*(c[2]-o[2])>=0?t.quadUV(o,e,n,c,s,a,h,u):t.quadUV(o,c,n,e,s,u,h,a)}function ia(t,o,e,n,c,s,a,h,u,g){const m=ma(o,e,c);m[0]*g[0]+m[1]*g[1]+m[2]*g[2]>=0?t.quadUV(o,e,n,c,s,a,h,u):t.quadUV(o,c,n,e,s,u,h,a)}function po(t,o,e,n){const[c,s,a,h]=o,g=(s[2]-c[2])*(h[0]-c[0])-(s[0]-c[0])*(h[2]-c[2])>=0?[c,s,a,h]:[c,h,a,s],m=Math.min(g[0][1],g[1][1],g[2][1],g[3][1]),p=n!==void 0?Math.min(n,m-.02):void 0;Qo(t,g,Math.max(.02,e),p)}function Rr(t,o,e,n,c,s,a){const h=(e[2]-o[2])*(n[0]-o[0])-(e[0]-o[0])*(n[2]-o[2]);if(Math.abs(h)<1e-8)return;const[u,g,m,p,l,r]=h>0?[o,e,n,c,s,a]:[o,n,e,c,a,s],d=ma(u,g,m),f=t.vertex(u,d,p[0],p[1]),i=t.vertex(g,d,l[0],l[1]),w=t.vertex(m,d,r[0],r[1]);t.tri(f,i,w)}function sc(t,o,e,n){if(t.length<3)return[];const c=[],s=a=>n?a[o]>=e-1e-9:a[o]<=e+1e-9;for(let a=0;a<t.length;a++){const h=t[a],u=t[(a+t.length-1)%t.length],g=s(h),m=s(u);if(g!==m){const p=h[o]-u[o],l=Math.abs(p)>1e-12?(e-u[o])/p:0,r=o===0?1:0,d=[0,0];d[o]=e,d[r]=u[r]+l*(h[r]-u[r]),c.push(d)}g&&c.push(h)}return c}function Vo(t,o,e,n,c=[],s=(a,h)=>[a,h]){const a=f=>f.length>1&&f[0][0]===f[f.length-1][0]&&f[0][1]===f[f.length-1][1]?f.slice(0,-1):[...f],h=a(o);if(h.length<3)return;const u=c.map(a).filter(f=>f.length>=3),g=[...h,...u.flat()],m=L1.triangulateShape(h.map(([f,i])=>new lo(f,i)),u.map(f=>f.map(([i,w])=>new lo(i,w)))),[p,l]=ei(h),r=Math.floor(p/e)*e,d=Math.floor(l/e)*e;for(const[f,i,w]of m){const b=[g[f],g[i],g[w]],x=Math.min(b[0][0],b[1][0],b[2][0]),z=Math.max(b[0][0],b[1][0],b[2][0]),y=Math.min(b[0][1],b[1][1],b[2][1]),S=Math.max(b[0][1],b[1][1],b[2][1]),M=Math.floor((x-r)/e),k=Math.floor((z-r)/e),A=Math.floor((y-d)/e),I=Math.floor((S-d)/e);for(let T=M;T<=k;T++){const _=r+T*e,P=_+e;let G=sc(b,0,_,!0);if(G=sc(G,0,P,!1),!(G.length<3))for(let E=A;E<=I;E++){const L=d+E*e,R=L+e;let D=sc(G,1,L,!0);if(D=sc(D,1,R,!1),D.length<3)continue;const j=[D[0][0],n(D[0][0],D[0][1]),D[0][1]],C=s(D[0][0],D[0][1]);for(let F=1;F+1<D.length;F++){const K=D[F],J=D[F+1],at=[K[0],n(K[0],K[1]),K[1]],X=[J[0],n(J[0],J[1]),J[1]];Rr(t,j,at,X,C,s(K[0],K[1]),s(J[0],J[1]))}}}}}function $o(t,o,e,n,c,s,a,h,u,g){const m=Math.max(1,Math.ceil(Math.abs(n-e)/a)),p=Math.max(1,Math.ceil(Math.abs(s-c)/h));for(let l=0;l<m;l++){const r=gt(e,n,l/m),d=gt(e,n,(l+1)/m);for(let f=0;f<p;f++){const i=gt(c,s,f/p),w=gt(c,s,(f+1)/p),[b,x]=ft(o,r,i),[z,y]=ft(o,r,w),[S,M]=ft(o,d,w),[k,A]=ft(o,d,i),I=[b,u(b,x),x],T=[z,u(z,y),y],_=[S,u(S,M),M],P=[k,u(k,A),A],G=g?g(r,i,b,x):[r,i],E=g?g(r,w,z,y):[r,w],L=g?g(d,w,S,M):[d,w],R=g?g(d,i,k,A):[d,i];Pc(t,I,T,_,P,G,E,L,R)}}}function W1(t,o,e=!1){const n=[],c=e?t.length:t.length-1;let s=0;for(let a=0;a<c;a++){const h=t[a],u=t[(a+1)%t.length],g=Math.hypot(u[0]-h[0],u[1]-h[1]);if(g<1e-5)continue;const m=Math.max(1,Math.ceil(g/o));for(let p=0;p<m;p++){const l=p/m;n.push({p:[gt(h[0],u[0],l),gt(h[1],u[1],l)],s:s+g*l})}s+=g}return!e&&t.length>0&&n.push({p:t[t.length-1],s}),n}function Vc(t,o){const e=t.length,n=[];for(let c=0;c<e;c++){const s=t[o?(c-1+e)%e:Math.max(0,c-1)],a=t[c],h=t[o?(c+1)%e:Math.min(e-1,c+1)];let u=a[0]-s[0],g=a[1]-s[1];const m=Math.hypot(u,g);m>1e-6&&(u/=m,g/=m);let p=h[0]-a[0],l=h[1]-a[1];const r=Math.hypot(p,l);r>1e-6&&(p/=r,l/=r);let d=m>1e-6&&r>1e-6?u+p:r>1e-6?p:u,f=m>1e-6&&r>1e-6?g+l:r>1e-6?l:g;const i=Math.hypot(d,f)||1;d/=i,f/=i;const w=-f,b=d;let x=1;if(m>1e-6&&r>1e-6){const z=-g,y=u,S=w*z+b*y;x=S>.35?Io(1/S,1,1.4):1.4}n.push({nx:w,nz:b,scale:x})}return n}function Yi(t,o,e,n,c,s,a,h=0,u){const g=W1(o,c,!1);if(g.length<2)return;const m=Vc(g.map(r=>r.p),!1),p=[];for(let r=0;r<=s;r++)p.push(gt(-e,n,r/s));const l=g.map((r,d)=>{const f=m[d];return p.map(i=>{const w=r.p[0]+f.nx*i*f.scale,b=r.p[1]+f.nz*i*f.scale;return[w,a(w,b),b]})});for(let r=0;r+1<l.length;r++){const d=g[r].s,f=g[r+1].s;for(let i=0;i<s;i++){const w=p[i],b=p[i+1];Pc(t,l[r][i],l[r][i+1],l[r+1][i+1],l[r+1][i],[d,w],[d,b],[f,b],[f,w])}if(h>0){const i=u??t,w=l[r][0],b=l[r+1][0],x=m[r],z=[-x.nx,0,-x.nz];ia(i,[w[0],w[1]-h,w[2]],[b[0],b[1]-h,b[2]],b,w,[d,0],[f,0],[f,h],[d,h],z);const y=l[r][s],S=l[r+1][s],M=[x.nx,0,x.nz];ia(i,[y[0],y[1]-h,y[2]],[S[0],S[1]-h,S[2]],S,y,[d,0],[f,0],[f,h],[d,h],M)}}}function dl(t,o){const e=o.length;if(e<3)return;const n=o.map(({left:c,right:s,base:a,top:h})=>{const u=Math.max(h,a+.04);return[[c[0],a,c[1]],[c[0],u,c[1]],[s[0],u,s[1]],[s[0],a,s[1]]]});for(let c=0;c<e;c++){const s=n[c],a=n[(c+1)%e];for(let h=0;h<4;h++){const u=(h+1)%4;t.quad(s[h],s[u],a[u],a[h])}}}function Ts(t,o,e,n,c,s,a,h=.85){const u=W1(o,h,a);if(u.length<(a?3:2))return;const g=u.map(r=>r.p),m=Vc(g,a),p=e*.5,l=g.map((r,d)=>{const f=m[d],i=f.nx*p*f.scale,w=f.nz*p*f.scale,b=[r[0]-i,r[1]-w],x=[r[0]+i,r[1]+w],z=s(b[0],b[1]),y=s(x[0],x[1]),S=Math.min(z,y)-c,M=Math.max(Math.max(z,y)+n,S+.04);return{left:b,right:x,base:S,top:M}});a?dl(t,l):_1(t,l)}function Xi(t,o,e,n,c,s){for(let a=0;a<s;a++){const h=a/s*Math.PI*2,u=(a+1)/s*Math.PI*2,g=Math.cos(h),m=Math.sin(h),p=Math.cos(u),l=Math.sin(u);for(let r=0;r+1<c.length;r++){const[d,f]=c[r],[i,w]=c[r+1];if(Math.hypot(i-d,w-f)<1e-5)continue;const b=[o+d*g,e+f,n+d*m],x=[o+i*g,e+w,n+i*m],z=[o+i*p,e+w,n+i*l],y=[o+d*p,e+f,n+d*l];if(d<1e-5&&i>1e-5){const S=ma(b,z,x),M=t.vertex(b,S,0,f),k=t.vertex(z,S,u*i,w),A=t.vertex(x,S,h*i,w);t.tri(M,k,A)}else if(i<1e-5&&d>1e-5){const S=ma(b,x,y),M=t.vertex(b,S,h*d,f),k=t.vertex(x,S,0,w),A=t.vertex(y,S,u*d,f);t.tri(M,k,A)}else t.quadUV(b,x,z,y,[h*d,f],[h*i,w],[u*i,w],[u*d,f])}}}function Ki(t,o,e,n,c,s){const a=[0,1,0],h=t.vertex([o,e,n],a,o,n),u=t.vertexCount;for(let g=0;g<s;g++){const m=g/s*Math.PI*2,p=o+Math.cos(m)*c,l=n+Math.sin(m)*c;t.vertex([p,e,l],a,p,l)}for(let g=0;g<s;g++){const m=(g+1)%s;t.tri(h,u+m,u+g)}}function Yo(t){const o=u2.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function ur(t,o){const e=rs(t)<0,n=Vc(t,!0),c=e?-1:1;return t.map((s,a)=>[s[0]+n[a].nx*o*c*n[a].scale,s[1]+n[a].nz*o*c*n[a].scale])}function Bs(t,o,e,n,c){const s=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(s.length<3)return;const a=rs(s)<0,h=W1(s,e,!0),u=h.length;for(let g=0;g<u;g++){const m=h[g].p,p=h[(g+1)%u].p,l=p[0]-m[0],r=p[1]-m[1],d=Math.hypot(l,r);if(d<1e-5)continue;const f=a?1:-1,i=[-r/d*f,0,l/d*f],w=n(m[0],m[1]),b=n(p[0],p[1]),x=h[g].s,z=g+1<u?h[g+1].s:x+d;ia(t,[m[0],w-c,m[1]],[p[0],b-c,p[1]],[p[0],b,p[1]],[m[0],w,m[1]],[x,0],[z,0],[z,c],[x,c],i)}}function mf(t,o,e){if(fo(t,o,e))return 0;let n=1/0;const c=e.length;for(let s=0;s<c;s++){const a=e[s],h=e[(s+1)%c];n=Math.min(n,ti(t,o,a[0],a[1],h[0],h[1]))}return n}function vf(t){const[o,e]=Mn(t,0),n=$n.cx,c=$n.cz;for(let s=0;s+1<Cn.length;s++){const[a,h]=Cn[s],[u,g]=Cn[s+1],m=u-a,p=g-h,l=n*p-c*m;if(Math.abs(l)<1e-9)continue;const r=((a-o)*p-(h-e)*m)/l,d=((a-o)*c-(h-e)*n)/l;if(d>=-1e-4&&d<=1+1e-4)return r}return 8}function gf(t,o,e){const n=fl(),c=q1.every(([s,a])=>Number.isFinite(s)&&Number.isFinite(a))?q1:vn.centreRowPalms.items.map(s=>s.at);{const s=o(n),a=o(t.base.junctionStone),h=o(t.base.ironBlack),u=o(t.concrete),g=o(t.base.lawn),m=x=>x<=134.58?-.95:x<=135.8?gt(-.95,-2.18,fn(134.58,135.8,x)):x<=140.1?-2.18:gt(-2.18,-2.02,fn(140.1,140.5,x)),p=x=>x<=134?.95:x<=135.8?gt(.95,2.02,fn(134,135.8,x)):x<=140.1?2.02:gt(2.02,1.9,fn(140.1,140.5,x)),l=x=>gt(0,.006,fn(123,124.2,x)),r=(x,z,y=0)=>{const[S,M]=Xe(x,z);return[S,zt(S,M)+y,M]},d=[],f=(x,z,y)=>{const S=Math.max(1,Math.ceil((z-x)/y));for(let M=0;M<S;M++)d.push(gt(x,z,M/S))};f(123,134,.5),f(134,134.58,.3),f(134.58,135.8,.3),f(135.8,140.1,.45),f(140.1,140.5,.25),d.push(140.5);for(let x=0;x+1<d.length;x++){const z=d[x],y=d[x+1],S=m(z),M=p(z),k=m(y),A=p(y),I=l(z),T=l(y),_=[S,S*.5,0,M*.5,M],P=[k,k*.5,0,A*.5,A];for(let D=0;D<4;D++)In(s,r(z,_[D],I),r(z,_[D+1],I),r(y,P[D+1],T),r(y,P[D],T));const G=r(z,S,I),E=r(y,k,T),L=r(z,M,I),R=r(y,A,T);s.quad([E[0],E[1]-.45,E[2]],[G[0],G[1]-.45,G[2]],G,E),s.quad([L[0],L[1]-.45,L[2]],[R[0],R[1]-.45,R[2]],R,L)}{const z=l(140.5),y=r(140.5,m(140.5),z),S=r(140.5,p(140.5),z);s.quad([S[0],S[1]-.45,S[2]],[y[0],y[1]-.45,y[2]],y,S)}const i=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const x of i)for(let z=0;z<x.segs;z++){const y=gt(x.o0,x.o1,z/x.segs),S=gt(x.o0,x.o1,(z+1)/x.segs);po(a,[r(x.s0,y,.011),r(x.s0,S,.011),r(x.s1,S,.011),r(x.s1,y,.011)],.04)}const w=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const x of w){const z=x.ls*.5,y=x.lo*.5;po(h,[r(x.s-z,x.o-y,.012),r(x.s-z,x.o+y,.012),r(x.s+z,x.o+y,.012),r(x.s+z,x.o-y,.012)],.03);const S=z-.035,M=y-.035,k=x.kind==="concrete"?u:h,A=x.kind==="concrete"?.015:.014;po(k,[r(x.s-S,x.o-M,A),r(x.s-S,x.o+M,A),r(x.s+S,x.o+M,A),r(x.s+S,x.o-M,A)],.025)}const b=(x,z,y,S,M,k)=>{for(let A=0;A<M;A++){const I=gt(x,z,A/M),T=gt(x,z,(A+1)/M);for(let _=0;_<k;_++){const P=gt(y,S,_/k),G=gt(y,S,(_+1)/k);In(g,r(I,P,.004),r(I,G,.004),r(T,G,.004),r(T,P,.004))}}};b(123,125.95,-4.85,-.95,4,4),b(125.95,134.58,-11.45,-.95,10,10)}{const s=o(n),a=o(t.base.painted),h=o(t.base.junctionStone),u=o(t.base.lawn),g=o(t.plaster);Yi(s,Cn,.95,.95,1,2,(b,x)=>zt(b,x)+.003,.45,g);for(const b of p3.flights){if(b.id==="picasso-path-cervantes-steps")continue;const x=b.foot,z=b.toward,y=We(x,[z[0]-x[0],z[1]-x[1]]),S=0,M=b.risers,[k,A]=ft(y,S,0),[I,T]=ft(y,b.end,0),_=zt(k,A),P=zt(I,T),G=Math.max(.05,P-_),E=Math.min(_,P)-.25,L=-.95,R=b.across[1],D=(at,X,nt)=>{const[mt,Dt]=ft(y,at,X);return[mt,nt,Dt]};if(M[0]>S+.02){const at=_+.006;po(s,[D(S,L,at),D(S,R,at),D(M[0],R,at),D(M[0],L,at)],.032,at-.032),po(a,[D(S,L,at-.032),D(S,R,at-.032),D(M[0],R,at-.032),D(M[0],L,at-.032)],.1,E)}M.forEach((at,X)=>{const nt=X+1<M.length?M[X+1]:b.end,[mt,Dt]=ft(y,nt,(L+R)*.5),$t=_+G*(X+1)/M.length+.008,Ct=X+1===M.length?P+.008:Math.max($t,zt(mt,Dt)+.008),Jt=Ct-.032;po(a,[D(at,L,Jt),D(at,R,Jt),D(nt,R,Jt),D(nt,L,Jt)],.1,E);const f0=Math.min(at+.085,nt);po(h,[D(at,L,Ct),D(at,R,Ct),D(f0,R,Ct),D(f0,L,Ct)],.032,Jt),nt>f0+.005&&po(s,[D(f0,L,Ct),D(f0,R,Ct),D(nt,R,Ct),D(nt,L,Ct)],.032,Jt)});const j=R,C=.95,F=8,K=Math.max(.1,b.end-S),J=at=>{const X=Io((at-S)/K,0,1),[nt,mt]=ft(y,at,(j+C)*.5),Dt=gt(_,P,X);return X<=.001||X>=.999?Dt+.006:Math.max(Dt,zt(nt,mt))+.008};for(let at=0;at<F;at++){const X=gt(S,b.end,at/F),nt=gt(S,b.end,(at+1)/F),mt=J(X),Dt=J(nt);po(s,[D(X,j,mt),D(X,C,mt),D(nt,C,Dt),D(nt,j,Dt)],.038),po(a,[D(X,j,mt-.038),D(X,C,mt-.038),D(nt,C,Dt-.038),D(nt,j,Dt-.038)],.1,E)}}const{offset:m,thickness:p,coping:l,below:r}=x1.wall,d=x1.lawnBelowPath;for(const[b,x]of x1.spans){const z=Math.max(2,Math.ceil((x-b)/1)),y=Array.from({length:z+1},(S,M)=>{const k=gt(b,x,M/z),A=vf(k),I=Mn(k,A),T=Mn(k,m),_=Mn(k,m+p),P=Mn(k,Math.max(m+p+.3,A-.95)),G=zt(I[0],I[1])-d,E=zt(T[0],T[1]),L=Math.min(E,G)-r,R=Math.max(G,E+.08)+l;return{outer:T,inner:_,edge:P,lawnY:G,footY:L,wallTopY:R}});_1(g,y.map(S=>({left:S.outer,right:S.inner,base:S.footY,top:S.wallTopY})));for(let S=0;S+1<y.length;S++){const M=y[S],k=y[S+1],A=[(M.inner[0]+M.edge[0])*.5,(M.inner[1]+M.edge[1])*.5],I=[(k.inner[0]+k.edge[0])*.5,(k.inner[1]+k.edge[1])*.5];In(u,[M.inner[0],M.lawnY,M.inner[1]],[A[0],M.lawnY,A[1]],[I[0],k.lawnY,I[1]],[k.inner[0],k.lawnY,k.inner[1]]),In(u,[A[0],M.lawnY,A[1]],[M.edge[0],M.lawnY,M.edge[1]],[k.edge[0],k.lawnY,k.edge[1]],[I[0],k.lawnY,I[1]])}for(const S of[y[0],y[y.length-1]]){const M=W1([S.inner,S.edge],1,!1).map(A=>A.p),k=Vc(M,!1);_1(g,M.map((A,I)=>{const T=k[I].nx*.09,_=k[I].nz*.09,P=Math.min(zt(A[0],A[1]),S.lawnY)-r;return{left:[A[0]-T,A[1]-_],right:[A[0]+T,A[1]+_],base:P,top:Math.max(S.lawnY+l,P+.08)}}))}}const f=Yo("picasso-west-lawn-strip");Vo(u,f,1.5,(b,x)=>zt(b,x)+.04),Ts(g,f,.12,.06,.45,zt,!0,1);const i=Yo("picasso-west-brick-path"),w=o(t.base.terracotta);Vo(w,i,1.5,(b,x)=>zt(b,x)+.012),Bs(w,i,1.5,(b,x)=>zt(b,x)+.012,.45);{const b=[i[1],i[2],i[3]],x=o(t.concrete),z=o(t.base.pot);Ts(x,b,.18,.018,.22,zt,!1,.8);const y=.09,S=.11,M=.094;for(let k=0;k+1<b.length;k++){const A=b[k],I=b[k+1],T=Math.hypot(I[0]-A[0],I[1]-A[1]);if(T<.05)continue;const _=We(A,[I[0]-A[0],I[1]-A[1]]),P=Math.max(1,Math.floor(T/S));for(let G=0;G<P;G++){const E=(G+.5)*(T/P)-M*.5,L=E+M,R=(D,j)=>{const[C,F]=ft(_,D,j);return[C,zt(C,F)+.03,F]};po(z,[R(E,-y),R(E,y),R(L,y),R(L,-y)],.06)}}}}{const s=o(t.asphalt),a=o(t.asphaltStripe),h=o(t.disabledBlue),u=o(t.concrete),g=o(t.plaster),m=o(t.base.soil),p=o(t.base.lawn),l=o(t.base.terracotta);Vo(s,Va,2,(T,_)=>zt(T,_)),Bs(s,Va,2,(T,_)=>zt(T,_),.45),Vo(s,$a,2,(T,_)=>zt(T,_)-.002),Bs(s,$a,2,(T,_)=>zt(T,_)-.002,.45);const r=(T,_)=>zt(T,_)+.016,d=.11;for(const[T,_]of[[2,74],[79,97.5]]){$o(a,$n,T,_,2.95-d*.5,2.95+d*.5,1.2,.2,r);const P=Math.round((_-T)/2.5);for(let G=0;G<=P;G++){const E=G===P?_:T+G*2.5;$o(a,$n,E-d*.5,E+d*.5,2.95-4.8,2.95,.2,1.2,r)}}const[f,i]=ls.centreRow.points,w=Math.hypot(i[0]-f[0],i[1]-f[1]),b=We(f,[i[0]-f[0],i[1]-f[1]]),x=c.map(([T,_])=>O0(b,T,_)[0]),z=(T,_)=>x.some(P=>Math.abs(T-P)<_),y=Math.ceil(w/1);for(let T=0;T<y;T++){const _=gt(0,w,T/y),P=gt(0,w,(T+1)/y);z((_+P)*.5,.65)||$o(a,b,_,P,-.06,.06,1,.2,r)}const S=Math.floor(w/2.5);for(let T=0;T<=S;T++){const _=Math.min(w,T*2.5);z(_,.85)||($o(a,b,_-d*.5,_+d*.5,-4.8,0,.2,1.2,r),$o(a,b,_-d*.5,_+d*.5,0,4.8,.2,1.2,r))}const[M,k]=ls.southRow.points,A=We(M,[k[0]-M[0],k[1]-M[1]]),I=[0,3.2,6.4,8.9,11.4,14];$o(a,A,0,14,2.2-d*.5,2.2+d*.5,1,.2,r);for(const T of I)$o(a,A,T-d*.5,T+d*.5,-2.5,2.2,.2,1.2,r);for(const[T,_]of[[0,3.2],[3.2,6.4]]){const P=(T+_)*.5,G=-.25,E=.68;$o(h,A,P-E,P+E,G-E,G+E,E,E,r);const L=(C,F)=>zt(C,F)+.02,R=.09;$o(a,A,P-E-R,P+E+R,G-E-R,G-E,E,.1,L),$o(a,A,P-E-R,P+E+R,G+E,G+E+R,E,.1,L),$o(a,A,P-E-R,P-E,G-E,G+E,.1,E,L),$o(a,A,P+E,P+E+R,G-E,G+E,.1,E,L);const D=(C,F)=>{const[K,J]=ft(A,P-C,G+F);return[K,L(K,J),J]},j=(C,F,K,J)=>{In(a,D(C,K),D(F,K),D(F,J),D(C,J))};{const at=D(-.1,.34);for(let X=0;X<8;X++){const nt=X/8*Math.PI*2,mt=(X+1)/8*Math.PI*2,Dt=D(-.1+Math.cos(nt)*.075,.34+Math.sin(nt)*.075),$t=D(-.1+Math.cos(mt)*.075,.34+Math.sin(mt)*.075);Rr(a,at,Dt,$t,[at[0],at[2]],[Dt[0],Dt[2]],[$t[0],$t[2]])}}j(-.14,-.055,-.04,.23),j(-.08,.16,.07,.145),j(-.14,.21,-.06,.02),In(a,D(.14,-.02),D(.22,-.02),D(.34,-.34),D(.26,-.34)),j(.26,.4,-.34,-.265);{const at=115*Math.PI/180,X=348*Math.PI/180,nt=12;for(let mt=0;mt<nt;mt++){const Dt=gt(at,X,mt/nt),$t=gt(at,X,(mt+1)/nt),Ct=Math.cos(Dt),Jt=Math.sin(Dt),f0=Math.cos($t),r0=Math.sin($t);In(a,D(-.1+Ct*.14,-.17+Jt*.14),D(-.1+Ct*.22,-.17+Jt*.22),D(-.1+f0*.22,-.17+r0*.22),D(-.1+f0*.14,-.17+r0*.14))}}}{const E=K=>-.32*Math.sin(Io((K-1.5)/7,0,1)*Math.PI),L=K=>{const[J,at]=ft(A,K,1.95),X=zt(J,at)+.008,nt=2.38+E(K),mt=Math.max(nt+.92,3.28),[Dt,$t]=ft(A,K,nt),[Ct,Jt]=ft(A,K,mt),f0=Math.max(zt(Dt,$t)+.28,zt(Ct,Jt)+.16);return{yFoot:X,yTop:f0}},R=L(2.452),D=L(3.948),j=Math.min(R.yFoot,D.yFoot)-.14,C=(K,J,at,X)=>{const[nt,mt]=ft(A,K,J);return[nt,gt(X.yFoot,X.yTop,at),mt]},F=4;for(let K=0;K<F;K++){const J=K/F,at=(K+1)/F,X=gt(1.95,3.25,J),nt=gt(1.95,3.25,at);po(u,[C(2.452,X,J,R),C(2.452,nt,at,R),C(3.948,nt,at,D),C(3.948,X,J,D)],.14,j)}}{const[T,_]=So.binYard.front,P=We(T,[_[0]-T[0],_[1]-T[1]]);$o(a,P,5.2,7.3,-2.35,-2.25,1,.1,r),$o(a,P,7.25,7.35,-2.75,-1.9,.1,.5,r)}{const _=A2,G=_-.24,[E,L]=wc,R=Array.from({length:36},(F,K)=>{const J=K/36*Math.PI*2,at=Math.cos(J),X=Math.sin(J),nt=[E+at*_,L+X*_],mt=[E+at*G,L+X*G],Dt=zt(nt[0],nt[1]),$t=zt(mt[0],mt[1]);return{left:nt,right:mt,base:Math.min(Dt,$t)-.12,top:Math.max(Dt,$t)+.18}});dl(g,R);const D=3,j=(F,K)=>{const J=K/36*Math.PI*2,at=E+Math.cos(J)*F,X=L+Math.sin(J)*F;return[at,zt(at,X)+.14,X]},C=[E,zt(E,L)+.14,L];for(let F=0;F<36;F++){const K=(F+1)%36,J=(G+.02)/D,at=j(J,F),X=j(J,K);Rr(m,C,X,at,[E,L],[X[0],X[2]],[at[0],at[2]]);for(let nt=1;nt<D;nt++){const mt=(G+.02)*nt/D,Dt=(G+.02)*(nt+1)/D;In(m,j(mt,F),j(Dt,F),j(Dt,K),j(mt,K))}}}for(const[T,_]of c){const P={ox:T,oz:_,ax:b.ax,az:b.az,cx:b.cx,cz:b.cz},G=.44,E=[ft(P,-G,-G),ft(P,G,-G),ft(P,G,G),ft(P,-G,G)];Ts(g,E,.12,.16,.1,zt,!0,.5);const L=.4,R=zt(T,_)+.13,D=(j,C)=>{const[F,K]=ft(P,j,C);return[F,R,K]};po(m,[D(-L,-L),D(-L,L),D(L,L),D(L,-L)],.14)}{const T=Yo("picasso-gatehouse-island"),_=Yo("picasso-gatehouse-lawn");Vo(l,T,1.5,(G,E)=>zt(G,E)+.15),Ts(g,T,.18,.165,.12,zt,!0,.8),Vo(p,_,1.2,(G,E)=>zt(G,E)+.195),Ts(g,_,.14,.215,.08,zt,!0,.8);const P=Yo("picasso-entry-planter");Vo(m,P,1,(G,E)=>zt(G,E)+.22),Ts(g,P,.18,.25,.12,zt,!0,.7)}}{const s=o(t.azulejo),a=o(t.base.terracotta),h=o(t.plaster),u=o(t.base.soil),g=o(t.gravel),m=o(t.base.coping),p=o(t.base.poolTile),[l,r]=ls.southRow.points,d=We(l,[r[0]-l[0],r[1]-l[1]]),f=[-d.cx,0,-d.cz],i=-1.2,w=2.45,b=3.95,x=13.4,z=E=>{const L=Io((E-1.5)/7,0,1);return-.32*Math.sin(L*Math.PI)},y=E=>{const L=2.38+z(E),R=L+.44,D=Math.max(R+.48,3.28),[j,C]=ft(d,E,L),[F,K]=ft(d,E,R),[J,at]=ft(d,E,D),X=zt(j,C),nt=Math.max(X+.28,zt(J,at)+.16),mt=(X+nt)*.5;return{c1:L,c2:R,c3:D,x1:j,z1:C,x2:F,z2:K,x3:J,z3:at,y0:X,y1:mt,y2:nt}},S=[[i,w,8],[b,x,20]];for(const[E,L,R]of S){for(let D=0;D<R;D++){const j=gt(E,L,D/R),C=gt(E,L,(D+1)/R),F=y(j),K=y(C);ia(s,[F.x1,F.y0-.02,F.z1],[K.x1,K.y0-.02,K.z1],[K.x1,K.y1-.025,K.z1],[F.x1,F.y1-.025,F.z1],[j,0],[C,0],[C,.154],[j,.154],f);const[J,at]=ft(d,j,F.c1-.02),[X,nt]=ft(d,C,K.c1-.02);po(a,[[J,F.y1,at],[F.x2,F.y1,F.z2],[K.x2,K.y1,K.z2],[X,K.y1,nt]],.032),ia(s,[F.x2,F.y1,F.z2],[K.x2,K.y1,K.z2],[K.x2,K.y2-.025,K.z2],[F.x2,F.y2-.025,F.z2],[j,0],[C,0],[C,.154],[j,.154],f);const[mt,Dt]=ft(d,j,F.c2-.02),[$t,Ct]=ft(d,C,K.c2-.02);po(a,[[mt,F.y2,Dt],[F.x3,F.y2,F.z3],[K.x3,K.y2,K.z3],[$t,K.y2,Ct]],.035)}for(const[D,j]of[[E,E+.06],[L-.06,L]]){const C=y(D),F=y(j),K=Math.min(C.y0,F.y0)-.14,J=(at,X,nt)=>{const[mt,Dt]=ft(d,at,X);return[mt,nt,Dt]};po(h,[J(D,C.c1+.004,C.y1-.025),J(D,C.c2+.004,C.y1-.025),J(j,F.c2+.004,F.y1-.025),J(j,F.c1+.004,F.y1-.025)],.12,K),po(h,[J(D,C.c2+.004,C.y2-.025),J(D,C.c3,C.y2-.025),J(j,F.c3,F.y2-.025),J(j,F.c2+.004,F.y2-.025)],.14,K)}}const M=ms.parterre.corners,k=Yo("picasso-formal-garden-courtyard"),[A]=O0(d,en[0][0],en[0][1]),[I]=O0(d,en[1][0],en[1][1]),T=[ft(d,A,3.25),ft(d,I,3.25),k[1],k[0],k[10],k[9],en[3],en[4]],_=(E,L)=>{const[R,D]=O0(d,E,L),j=zt(E,L);if(R>=i-.5&&R<=x+.5&&D<5.65){const C=y(Io(R,i,x)),F=Math.max(.02,C.y2-zt(C.x3,C.z3));return j+gt(F,.02,fn(3.25,5.65,D))}return j+.02};Vo(a,T,1.8,_),Bs(a,T,1.8,_,.45),Vo(a,k,1.8,(E,L)=>zt(E,L)+.02,[M]),Bs(a,k,1.8,(E,L)=>zt(E,L)+.02,.45);const P=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Ts(h,P,.2,.24,.12,zt,!0,.7),Vo(u,ur(P,.08),1,(E,L)=>zt(E,L)+.18);const G=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Ts(h,G,.2,.24,.12,zt,!0,.7),Vo(u,ur(G,.08),1,(E,L)=>zt(E,L)+.18),Ts(h,M,ms.parterre.kerb.width,ms.parterre.kerb.height,.14,zt,!0,.9),Vo(g,ur(M,ms.parterre.kerb.width*.45),1.5,(E,L)=>zt(E,L)+.04);{const{centre:E,outerRadius:L,rimHeight:R,tierHeight:D}=ms.parterre.fountain,[j,C]=E,F=zt(j,C)+.04,K=L-.2,J=[[L+.04,-.1],[L,R-.06],[L+.05,R-.05],[L+.05,R],[K-.02,R],[K-.02,R-.06],[K,R-.06],[K,.08]];Xi(m,j,F,C,J,32),Ki(p,j,F+R-.08,C,K-.01,32),Xi(m,j,F,C,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,D],[0,D]],24),Ki(p,j,F+.92,C,.56,24)}}{const s=o(t.asphalt),a=o(t.concrete),h=o(t.laneConcrete),u=o(t.base.junctionStone),g=o(t.base.ironBlack),m=o(t.castIronGrate),p=o(t.base.terracotta),l=[vc[0],...mc];Yi(s,l,3.2,3.2,1.5,4,zt,.45),$o(s,Ms,0,24,-12,-3,2,2.25,(x,z)=>zt(x,z)-.005,(x,z,y,S)=>[y,S]);const r=Yo("picasso-hotel-apron");Vo(s,r,2,(x,z)=>zt(x,z)-.004),Bs(s,r,2,(x,z)=>zt(x,z)-.004,.45);const d=Yo("picasso-beach-road-forecourt");Vo(s,d,2,(x,z)=>zt(x,z)-.004),Bs(s,d,2,(x,z)=>zt(x,z)-.004,.45);{const x=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],z=(y,S)=>{const[M]=I1(y,S),[k,A]=bo(Io(M,24,68),7.2);return Math.min(zt(y,S),zt(k,A)+.08)-.007};Vo(s,x,1.5,z),Bs(s,x,1.5,z,.55)}const f=Yo("picasso-service-pavement");Vo(a,f,1.2,(x,z)=>zt(x,z)+.12),Bs(a,f,1.2,(x,z)=>zt(x,z)+.12,.48);const i=[f[0],f[14],f[13],f[12]];Ts(u,i,.14,.125,.45,zt,!1,.8);{const x=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],z=[];for(let M=0;M+1<x.length;M++){const[k,A,I,T]=x[M],[_,P,G,E]=x[M+1],L=Math.max(2,Math.ceil((_-k)/1.4));for(let R=0;R<L;R++){const D=R/L,j=(R+1)/L,C=gt(k,_,D),F=gt(k,_,j),K=gt(A,P,D),J=gt(A,P,j),at=gt(I,G,D),X=gt(I,G,j),nt=zt(...bo(C,K))+gt(T,E,D),mt=zt(...bo(F,J))+gt(T,E,j),[Dt,$t]=bo(C,K),[Ct,Jt]=bo(F,J),[f0,r0]=bo(C,at),[H0,m0]=bo(F,X);M===0&&R===0&&z.push([Dt,$t]),z.push([Ct,Jt]),po(a,[[f0,nt,r0],[Dt,nt,$t],[Ct,mt,Jt],[H0,mt,m0]],.52)}}Ts(u,z,.14,.09,.48,zt,!1,.8);const y=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],S=[];for(let M=0;M+1<y.length;M++){const k=y[M],A=y[M+1],I=Math.hypot(A[0]-k[0],A[1]-k[1]);if(I<.05)continue;const T=We(k,[A[0]-k[0],A[1]-k[1]]),_=Math.max(2,Math.ceil(I/1.4));for(let P=0;P<_;P++){const G=gt(0,I,P/_),E=gt(0,I,(P+1)/_),[L,R]=ft(T,G,-.78),[D,j]=ft(T,E,-.78),[C,F]=ft(T,G,.3),[K,J]=ft(T,E,.3),at=zt(L,R)+.06,X=zt(D,j)+.06;P===0&&S.push([L,R]),S.push([D,j]),po(a,[[C,at,F],[L,at,R],[D,X,j],[K,X,J]],.52)}}Ts(u,S,.14,.07,.48,zt,!1,.8)}{const x=So.binStoreDetails.street.ramp,z=.13,y=z+x.width,S=4,M=(k,A,I)=>{const[T,_]=bo(k,A);return[T,zt(T,_)+I,_]};for(let k=0;k<S;k++){const A=gt(x.to,x.from,k/S),I=gt(x.to,x.from,(k+1)/S),T=gt(.01,x.rise,k/S),_=gt(.01,x.rise,(k+1)/S);po(a,[M(A,y,T),M(A,z,T),M(I,z,_),M(I,y,_)],.14)}po(a,[M(0,y,x.rise),M(0,z,x.rise),M(1.55,z,x.rise),M(1.55,y,x.rise)],.14)}const w=Yo("picasso-beach-lane-concrete");Vo(a,w,1.6,(x,z)=>zt(x,z)-.008),Bs(a,w,1.6,(x,z)=>zt(x,z)-.008,.45),$o(h,Ra,0,ja,-1.7,1.7,1,.85,(x,z)=>zt(x,z)+.004,(x,z)=>[x,-z]);{const x=ja-.55,z=Math.ceil(x/1),y=(S,M,k)=>{const[A,I]=tn(S,M);return[A,zt(A,I)+k,I]};for(let S=0;S<z;S++){const M=gt(0,x,S/z),k=gt(0,x,(S+1)/z);po(a,[y(M,-1.65,.12),y(M,-2.95,.12),y(k,-2.95,.12),y(k,-1.65,.12)],.48)}Ts(u,[tn(0,-1.65),tn(x,-1.65)],.14,.125,.45,zt,!1,1)}const b=(x,z,y,S)=>{const M=y*.5,k=S*.5,A=z-M,I=z+M,T=x-k,_=x+k,P=(C,F,K)=>{const[J,at]=tn(C,F);return[J,zt(J,at)+K,at]},G=.035,E=Math.max(4,Math.round(y/.5));po(g,[P(T,I,.008),P(T,A,.008),P(_,A,.008),P(_,I,.008)],.045),po(g,[P(T,I,.015),P(T,A,.015),P(T+G,A,.015),P(T+G,I,.015)],.04),po(g,[P(_-G,I,.015),P(_-G,A,.015),P(_,A,.015),P(_,I,.015)],.04),po(g,[P(T,A+G,.015),P(T,A,.015),P(_,A,.015),P(_,A+G,.015)],.04),po(g,[P(T,I,.015),P(T,I-G,.015),P(_,I-G,.015),P(_,I,.015)],.04);const L=A+G,R=I-G,D=T+G,j=_-G;for(let C=0;C<E;C++){const F=gt(L,R,C/E),K=gt(L,R,(C+1)/E),J=C/E*y,at=(C+1)/E*y;Pc(m,P(D,F,.016),P(D,K,.016),P(j,K,.016),P(j,F,.016),[J,0],[at,0],[at,.5],[J,.5])}};b(16,0,3.3,.38);{const[x,z]=Sn.mouth.grate.centre,[y,S]=O0(Ra,x,z);b(y,-S,Sn.mouth.grate.length,Sn.mouth.grate.width)}$o(p,Ra,34.95,ja,-5.5,6.5,.55,.85,(x,z)=>zt(x,z)-.02,(x,z,y,S)=>[y,S]),$o(p,Ra,ja,40,-5.5,6.5,.85,.85,(x,z)=>zt(x,z)+.003,(x,z,y,S)=>[y,S]),Bs(p,[tn(34.95,5.5),tn(34.95,-6.5),tn(40,-6.5),tn(40,5.5)],1.5,(x,z)=>zt(x,z)-.02,.45)}{const s=o(e),a=[vc[0],...mc],h=[Xe(123,0),Xe(140.5,0)],u=Yo("picasso-service-pavement"),g=[Va,$a,en,Yo("picasso-formal-garden-courtyard"),u,Yo("picasso-hotel-apron"),Yo("picasso-beach-road-forecourt"),Yo("picasso-beach-lane-concrete"),Yo("picasso-west-lawn-strip"),Yo("picasso-west-brick-path")],m=(z,y)=>{let S=Math.min(Math.max(0,ys(z,y,a)-3.2),Math.max(0,ys(z,y,Cn)-1),Math.max(0,ys(z,y,T1)-3),Math.max(0,ys(z,y,h)-2.2));if(S>0){for(const L of g)if(S=Math.min(S,mf(z,y,L)),S===0)break}const M=fn(-112,-118,z)*fn(-32,-38,y),k=gt(.1,.12,M);let A=S<=4?.35:gt(.35,k,fn(4,8,S)),I=zt(z,y);const[T,_]=I1(z,y),P=z>=-15&&z<=12&&y>=45&&y<=78,G=T>=20&&T<=78&&_>=-4&&_<=8;if((P||G)&&(A=Math.max(A,.45),G||_<=9.5)){const[L,R]=bo(Io(T,20,74),7.5);I=Math.min(I,zt(L,R))}let E=I-A;return y>=100&&z>=10?E=Math.min(E,-2.65):y>=102.5&&z>=-60&&(E=Math.min(E,-2.05)),E},p=Xe(123,-6),l=Xe(123,3),r=Math.max(-75,Xe(123,0)[0]+18),d=[p,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,Ko.z0],[Ko.x1,Ko.z0],[Ko.x1,Ko.z1],[-84,Ko.z1],[-84,34],l];Vo(s,d,2,m,[u]);const f=(z,y,S)=>{const M=W1(z,y,!1),k=(A,I,T,_,P,G,E,L,R)=>{const D=Math.max(P,E),j=Math.max(G,L),C=Math.min(P,E)-.04,F=Math.min(G,L)-.04,J=P+G>=E+L?R:[-R[0],0,-R[2]];ia(s,[A[0],C,A[1]],[I[0],F,I[1]],[I[0],j,I[1]],[A[0],D,A[1]],[T,C],[_,F],[_,j],[T,D],J)};for(let A=0;A+1<M.length;A++){const I=M[A].p,T=M[A+1].p,_=M[A].s,P=M[A+1].s,G=T[0]-I[0],E=T[1]-I[1],L=Math.hypot(G,E);if(L<1e-5)continue;const R=[-E/L,0,G/L],D=m(I[0],I[1]),j=m(T[0],T[1]),C=S(I[0],I[1]),F=S(T[0],T[1]),K=D-C,J=j-F;if(K*J<-1e-6){const at=-K/(J-K),X=[gt(I[0],T[0],at),gt(I[1],T[1],at)],nt=gt(_,P,at),mt=gt(D,j,at);k(I,X,_,nt,D,mt,C,mt,R),k(X,T,nt,P,mt,j,mt,F,R)}else k(I,T,_,P,D,j,C,F,R)}};f([[-145,-35],[-118,-35],p],1,()=>0),f([l,[-84,34],[-84,Ko.z1],[r,Ko.z1]],1,()=>0);const i=-.27-.014,w=[-6,-5,-4,-3,-2,-1,0,1,2,3],b=w.map(z=>Xe(123,z)),x=z=>z<=-5?gt(0,i,Io(z+6,0,1)):z>=2?gt(i,0,Io(z-2,0,1)):i;for(let z=0;z+1<w.length;z++){const y=w[z],S=w[z+1],M=b[z],k=b[z+1],A=k[0]-M[0],I=k[1]-M[1],T=Math.hypot(A,I);if(T<1e-5)continue;const _=[-I/T,0,A/T],P=m(M[0],M[1]),G=m(k[0],k[1]),E=x(y),L=x(S),R=P-E,D=G-L,j=(C,F,K,J,at,X,nt,mt)=>{const Dt=Math.max(at,nt),$t=Math.max(X,mt),Ct=Math.min(at,nt)-.04,Jt=Math.min(X,mt)-.04,f0=at+X>=nt+mt?_:[-_[0],0,-_[2]];ia(s,[C[0],Ct,C[1]],[F[0],Jt,F[1]],[F[0],$t,F[1]],[C[0],Dt,C[1]],[K,Ct],[J,Jt],[J,$t],[K,Dt],f0)};if(R*D<-1e-6){const C=-R/(D-R),F=[gt(M[0],k[0],C),gt(M[1],k[1],C)],K=gt(y,S,C),J=gt(P,G,C);j(M,F,y,K,P,J,E,J),j(F,k,K,S,J,G,J,L)}else j(M,k,y,S,P,G,E,L)}}{const s=o(t.sea),a=-120,h=220,u=106,g=330,m=-2.6,p=1.2,l=12,r=8;for(let d=0;d<l;d++){const f=gt(a,h,d/l),i=gt(a,h,(d+1)/l);for(let w=0;w<r;w++){const b=gt(u,g,w/r),x=gt(u,g,(w+1)/r),z=gt(m,p,w/r),y=gt(m,p,(w+1)/r);Pc(s,[f,z,b],[i,z,b],[i,y,x],[f,y,x],[f,b],[i,b],[i,x],[f,x])}}}}const Go=`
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
`;function wf(t){if(typeof document>"u")return new w2({color:14540253,roughness:.55});const o=document.createElement("canvas"),e=t==="picasso"||t==="juangris"||t==="comunidad"||t==="90miles";o.width=e?512:256,o.height=e?128:256;const n=o.getContext("2d");if(n)if(t==="picasso"||t==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const s=t==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(s,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let a=64;a<o.width;a+=64)n.beginPath(),n.moveTo(a,8),n.lineTo(a,o.height-8),n.stroke()}else t==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):t==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):t==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):t==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):t==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):t==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):t==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const c=new j1(o);return c.colorSpace=Wc,c.anisotropy=4,de({key:"x3-sign",params:{map:c},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(1.);
  s.rough = .58;
  s.metal = .04;
  return s;
}`})}function xf(t){const o=new Map,e=I=>{let T=o.get(I);return T||(T=wf(I),o.set(I,T)),T},n=de({key:"x3-asphalt",surface:Go+`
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
}`}),c=de({key:"x3-stripe",surface:Go+`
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
}`}),s=de({key:"x3-blue-paint",surface:Go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),a=de({key:"x3-concrete",surface:Go+`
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
}`}),h=de({key:"x3-lane-concrete",surface:Go+`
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
}`}),u=de({key:"x3-azulejo",surface:Go+`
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
}`}),g=de({key:"x3-gravel",surface:Go+`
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
}`}),m=de({key:"x3-bin-dado",surface:Go+`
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
}`}),p=de({key:"x3-plaster",surface:Go+`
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
}`}),l=de({key:"x3-sandstone",surface:Go+`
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
}`}),r=de({key:"x3-red-stripe",surface:Go+`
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
}`}),d=de({key:"x3-blue-bollard",surface:Go+`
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
}`}),f=de({key:"x3-car-paint",surface:Go+`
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
}`}),i=de({key:"x3-car-glass",surface:Go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),w=de({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),b=de({key:"x3-yellow-bin",surface:Go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),x=de({key:"x3-green-igloo",surface:Go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),z=de({key:"x3-grey-bin",surface:Go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),y=de({key:"x3-maroon-metal",surface:Go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),S=de({key:"x3-foliage",params:{side:ts},translucency:!0,surface:Go+`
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
}`}),M=de({key:"x3-sea",surface:`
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
}`}),k=de({key:"x3-breeze-block",surface:Go+`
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
}`}),A=de({key:"x3-cast-grate",surface:Go+`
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
}`});return{base:t,asphalt:n,asphaltStripe:c,disabledBlue:s,concrete:a,laneConcrete:h,azulejo:u,gravel:g,binDado:m,plaster:p,sandstone:l,redStripe:r,blueBollard:d,carPaint:f,carGlass:i,tyre:w,yellowBin:b,greenIgloo:x,greyBin:z,maroonMetal:y,leaf:S,sea:M,breezeBlock:k,castIronGrate:A,sign:e}}const Mt=(t,o,e)=>new lt(t,o,e);function bf(t,o,e){let n=e[0],c=1/0;for(let s=0;s+1<e.length;s++){const[a,h]=e[s],[u,g]=e[s+1],m=u-a,p=g-h,l=m*m+p*p,r=l>1e-9?Math.max(0,Math.min(1,((t-a)*m+(o-h)*p)/l)):0,d=a+m*r,f=h+p*r,i=(t-d)*(t-d)+(o-f)*(o-f);i<c&&(c=i,n=[d,f])}return n}function mr(t,o){const[e,n]=bf(t,o,Cn);return zt(e,n)-.03}function io(t,o,e,n,c,s,a,h,u,g,m){const p=-c,l=n,r=(d,f,i)=>[o+n*d+p*i,f,e+c*d+l*i];t.quad(r(s,g,u),r(a,g,u),r(a,m,u),r(s,m,u)),t.quad(r(a,g,h),r(s,g,h),r(s,m,h),r(a,m,h)),t.quad(r(a,g,u),r(a,g,h),r(a,m,h),r(a,m,u)),t.quad(r(s,g,h),r(s,g,u),r(s,m,u),r(s,m,h)),t.quad(r(s,m,u),r(a,m,u),r(a,m,h),r(s,m,h)),t.quad(r(s,g,h),r(a,g,h),r(a,g,u),r(s,g,u))}function gs(t,o,e){const[n,c,s,a]=o,[h,u,g,m]=e;t.quad(a,s,g,m),t.quad(c,n,h,u),t.quad(s,c,u,g),t.quad(n,a,m,h),t.quad(m,g,u,h),t.quad(n,c,s,a)}function $c(t,o,e,n,c,s,a,h){const u=new lt(-Math.sin(e),0,Math.cos(e)).multiplyScalar(c*.5),g=o.clone().add(new lt(Math.cos(e)*n,s-a,Math.sin(e)*n)),m=o.clone().lerp(g,.48);m.y+=a*.28,t.seed=h,t.quad(Je(o),Je(m.clone().add(u)),Je(g),Je(m.sub(u)))}function mo(t,o,e,n,c,s,a,h){const u=e.clone().normalize(),g=Math.abs(u.y)>.92?Mt(1,0,0):Mt(0,1,0),m=u.clone().cross(g).normalize(),p=m.clone().cross(u).normalize(),l=Math.cos(s),r=Math.sin(s),d=m.clone().multiplyScalar(l).addScaledVector(p,r).multiplyScalar(c*.5),f=p.clone().multiplyScalar(l).addScaledVector(m,-r),i=o.clone().addScaledVector(u,n),w=o.clone().addScaledVector(u,n*.48).addScaledVector(f,a);t.seed=h,t.quad(Je(o),Je(w.clone().add(d)),Je(i),Je(w.clone().sub(d)))}function Ac(t,o,e,n,c,s,a,h,u,g,m){const p=n.clone().addScaledVector(c,s);l0(t,n,p,.011,.004,4);for(let l=0;l<u;l++){const r=.25+.75*l/Math.max(1,u-1),d=n.clone().lerp(p,r),f=l*2.39996+e()*.55,i=a*v(e,.78,1.22),w=h*v(e,.8,1.2),b=i*v(e,.22,.65),x=i*v(e,.16,.44);$c(o,d,f,i,w,b,x,v(e,g,m))}}function dn(t,o,e,n,c,s,a,h=18,u){const g=u??zt(c,s),m=n()*Math.PI*2,p=v(n,.18,.52),l=11;let r=Mt(c,g-.18,s);for(let i=1;i<=l;i++){const w=i/l,b=Math.sin(w*Math.PI*.78)*p,x=Mt(c+Math.cos(m)*b,g-.18+(a+.18)*w,s+Math.sin(m)*b),z=gt(.29,.145,(i-1)/l)*(i===1?1.12:1),y=gt(.29,.145,w)*(1+.05*(i%2*2-1));l0(t,r,x,z,y,7),r=x}const d=r.clone().add(Mt(0,.34,0));l0(t,r.clone().add(Mt(0,-.18,0)),d,.21,.16,7);for(let i=0;i<6;i++){const w=i/6*Math.PI*2+n()*.3,b=r.clone().add(Mt(Math.cos(w)*.14,-.08,Math.sin(w)*.14)),x=r.clone().add(Mt(Math.cos(w)*.44,-.68-n()*.28,Math.sin(w)*.44));l0(t,b,x,.036,.012,4)}const f=r.clone().add(Mt(0,.18,0));for(let i=0;i<h;i++){const w=i<5?0:i<12?1:2,b=i*2.39996+n()*.28,x=Math.cos(b),z=Math.sin(b),y=-z,S=x,M=(w===0?1.85:w===1?2.55:2.35)*v(n,.88,1.14),k=w===0?1.35:w===1?.72:.12,A=w===0?-.15:w===1?-.85:-1.55,I=5;let T=f.clone();for(let _=1;_<=I;_++){const P=_/I,G=Math.sin(P*Math.PI*.85)*k+P*P*A,E=f.clone().add(Mt(x*M*P,G,z*M*P));l0(o,T,E,gt(.028,.008,(_-1)/I),gt(.028,.005,P),4);const L=_===1?1:2;for(let R=0;R<L;R++){const D=(R+.5)/L,j=(_-1+D)/I;if(j<.16)continue;const C=T.clone().lerp(E,D),F=Math.sin(Math.min(1,(j-.12)/.88)*Math.PI),K=(.36+.44*F)*v(n,.88,1.12),J=.055+.03*F,at=v(n,.55,.88);for(const X of[-1,1]){const nt=Mt(y*X*.76+x*.48,.24-.55*j,S*X*.76+z*.48).normalize(),mt=C.clone().addScaledVector(nt,K*.52);mt.y+=.05;const Dt=C.clone().addScaledVector(nt,K);Dt.y-=K*.36;const $t=Mt(x*J*.5,.02,z*J*.5);e.seed=at,e.quad(Je(C),Je(mt.clone().add($t)),Je(Dt),Je(mt.clone().sub($t)))}}T=E}}}function Sa(t,o,e,n,c,s,a,h=0){const u=zt(c,s)+h,g=1.05*a,m=Mt(c,u-.16-h,s),p=Mt(c+v(n,-.06,.06),u+g,s+v(n,-.06,.06));l0(t,m,p,.19*a,.15*a,7);const l=13;for(let r=0;r<l;r++){const d=r*2.39996+n()*.25,f=r<4?.88:r<9?.52:.16,i=(.72+n()*.28)*a,w=Math.cos(d),b=Math.sin(d),x=p.clone().add(Mt(w*i*Math.cos(f),Math.sin(f)*i,b*i*Math.cos(f)));l0(o,p,x,.022*a,.014*a,4);const z=(.62+n()*.16)*a;for(let y=-3;y<=3;y++){const S=d+y*.26,M=z*(1-Math.abs(y)*.07),k=(.24-Math.abs(y)*.04)*a,A=(.28+Math.abs(y)*.05)*a;$c(e,x,S,M,.095*a,k,A,v(n,.42,.78))}}}function yf(t,o,e,n,c,s,a=.16){const h=zt(n,c),u=h+a,g=Mt(n,u+.68,c);l0(t,Mt(n,h-.15,c),g,.19,.135,8);const m=Mt(n,u+s,c);l0(o,g.clone().add(Mt(0,-.06,0)),m,.115,.062,6);for(let p=0;p<18;p++){const l=p*2.39996+v(e,-.18,.18),r=p/18,d=Mt(n+Math.cos(l)*.05,u+.56+r*.55,c+Math.sin(l)*.05),f=.28+v(e,.14,.62),i=n+Math.cos(l)*f,w=c+Math.sin(l)*f,b=Mt(i,d.y+v(e,.16,.34),w),x=u+s*v(e,.62,.98),z=Mt(i+Math.cos(l)*.05,x,w+Math.sin(l)*.05);if(l0(o,d,b,.088,.072,6),l0(o,b,z,.074,.042,6),p%2===0){const y=b.clone().lerp(z,.38),S=y.x+Math.cos(l+.35)*.22,M=y.z+Math.sin(l+.35)*.22,k=Mt(S,y.y+.16,M),A=Mt(S,x-v(e,.12,.36),M);l0(o,y,k,.058,.048,6),l0(o,k,A,.05,.03,6)}}}function vr(t,o,e,n,c,s,a=0){const h=zt(n,c),u=Mt(n,h+a+.42*s,c);l0(t,Mt(n,h-.14,c),u,.085*s,.065*s,6);for(let g=0;g<20;g++){const m=g/20,p=g*2.39996+e()*.2,l=(.58+.26*(1-Math.abs(m-.5)))*s,r=(.58*m-.06)*s,d=.07*s,f=u.clone().add(Mt(0,(m-.5)*.14*s,0));$c(o,f,p,l,.075*s,r,d,v(e,.32,.65))}}function Ec(t,o,e,n,c,s=20,a=1,h=1){const u=c.length;if(u<2)return;const g=[];for(let l=0;l<u;l++){const r=c[Math.max(0,l-1)],d=c[Math.min(u-1,l+1)],f=d[0]-r[0],i=d[1]-r[1],w=Math.hypot(f,i)||1;g.push([i/w,-f/w])}const m=s+1,p=t.vertexCount;for(let l=0;l<u;l++){const[r,d]=c[l],[f,i]=g[l],w=h>1e-6?Math.max(0,Math.min(1,d/h)):0;for(let b=0;b<=s;b++){const x=b/s*Math.PI*2,z=Math.cos(x),y=Math.sin(x),S=b/s*a;t.vertex([o+z*r,e+d,n+y*r],r<1e-5?[0,i>=0?1:-1,0]:[z*f,i,y*f],S,w)}}for(let l=0;l+1<u;l++)for(let r=0;r<s;r++){const d=p+l*m+r,f=p+l*m+r+1,i=p+(l+1)*m+r,w=p+(l+1)*m+r+1;t.tri(f,d,i),t.tri(f,i,w)}}function ka(t,o,e,n,c,s,a,h=10,u=6){const g=h+1,m=t.vertexCount;for(let p=0;p<=u;p++){const l=-Math.PI*.5+p/u*Math.PI,r=Math.cos(l),d=Math.sin(l);for(let f=0;f<=h;f++){const i=f/h*Math.PI*2,w=Math.cos(i),b=Math.sin(i),x=w*r,z=d,y=b*r;t.vertex([o+x*c,e+z*s,n+y*a],[x,z,y],f/h,p/u)}}for(let p=0;p<u;p++)for(let l=0;l<h;l++){const r=m+p*g+l,d=m+p*g+l+1,f=m+(p+1)*g+l,i=m+(p+1)*g+l+1;t.tri(d,r,f),t.tri(d,f,i)}}function Mf(t,o,e=2){let n=t.map(c=>[c[0],c[1]]);for(let c=0;c<e&&!(n.length<3);c++){const s=[];o||s.push(n[0]);const a=o?n.length:n.length-1;for(let h=0;h<a;h++){const u=n[h],g=n[(h+1)%n.length];s.push([u[0]*.75+g[0]*.25,u[1]*.75+g[1]*.25]),s.push([u[0]*.25+g[0]*.75,u[1]*.25+g[1]*.75])}o||s.push(n[n.length-1]),n=s}return n}function Pa(t,o,e,n,c,s,a,h=0,u=.12,g=.38,m=2,p=zt){const l=m>0?Mf(n,a,m):[...n],r=l.length;if(r<(a?3:2))return;const f=c*.82*.5,i=s*.93,w=Math.min(.1,i*.2),b=Math.min(.075,f*.28),x=[];for(let M=0;M<r;M++){const k=l[a?(M-1+r)%r:Math.max(0,M-1)],A=l[M],I=l[a?(M+1)%r:Math.min(r-1,M+1)];let T=A[0]-k[0],_=A[1]-k[1];const P=Math.hypot(T,_);P>1e-6&&(T/=P,_/=P);let G=I[0]-A[0],E=I[1]-A[1];const L=Math.hypot(G,E);L>1e-6&&(G/=L,E/=L);let R=P>1e-6&&L>1e-6?T+G:L>1e-6?G:T,D=P>1e-6&&L>1e-6?_+E:L>1e-6?E:_;const j=Math.hypot(R,D)||1;R/=j,D/=j;const C=-D,F=R;let K=1;if(P>1e-6&&L>1e-6){const J=C*-_+F*T;K=J>.4?Math.min(1.35,1/J):1.35}x.push({rx:C,rz:F,scale:K})}const z=l.map(([M,k])=>p(M,k)),y=(M,k,A)=>[l[M][0]+x[M].rx*k*x[M].scale,A,l[M][1]+x[M].rz*k*x[M].scale],S=a?r:r-1;for(let M=0;M<S;M++){const k=(M+1)%r,A=z[M]-.14,I=z[k]-.14,T=z[M]+h+i,_=z[k]+h+i,P=T-w,G=_-w;t.quad(y(M,f,A),y(k,f,I),y(k,f*.96,G),y(M,f*.96,P)),t.quad(y(M,f*.96,P),y(k,f*.96,G),y(k,f-b,_),y(M,f-b,T)),t.quad(y(k,-f,I),y(M,-f,A),y(M,-f*.96,P),y(k,-f*.96,G)),t.quad(y(k,-f*.96,G),y(M,-f*.96,P),y(M,-(f-b),T),y(k,-(f-b),_)),t.quad(y(M,-(f-b),T),y(M,f-b,T),y(k,f-b,_),y(k,-(f-b),_)),t.quad(y(M,f,A),y(M,-f,A),y(k,-f,I),y(k,f,I))}if(!a){const M=z[0]-.14,k=z[0]+h+i;t.quad(y(0,-f,M),y(0,f,M),y(0,f-b,k),y(0,-(f-b),k));const A=r-1,I=z[A]-.14,T=z[A]+h+i;t.quad(y(A,f,I),y(A,-f,I),y(A,-(f-b),T),y(A,f-b,T))}for(let M=0;M<S;M++){const k=l[M],A=l[(M+1)%r],I=A[0]-k[0],T=A[1]-k[1],_=Math.hypot(I,T);if(_<.04)continue;const P=I/_,G=T/_,E=-G,L=P,R=Math.max(1,Math.round(_/.19));for(let D=0;D<R;D++){const j=(D+.5+v(e,-.22,.22))/R,C=k[0]+I*j,F=k[1]+T*j,K=p(C,F)+h,J=s>.9?4:3;for(const at of[-1,1])for(let X=0;X<J;X++){const nt=(X+.5+v(e,-.2,.2))/J,mt=K+s*(.08+.84*nt),Dt=at*f*(X===J-1?.88:.98),$t=Mt(C+E*Dt,mt,F+L*Dt),Ct=Mt(E*at*v(e,.45,.95)+P*v(e,-.75,.75),v(e,-.22,.62),L*at*v(e,.45,.95)+G*v(e,-.75,.75));mo(o,$t,Ct,v(e,.12,.19),v(e,.08,.13),v(e,-1.1,1.1),.02,v(e,u,g))}for(const at of[-.6,0,.6]){const X=at*f+v(e,-.04,.04),nt=Mt(C+E*X,K+s*v(e,.88,.97),F+L*X),mt=Mt(E*v(e,-.65,.65)+P*v(e,-.75,.75),v(e,.28,.8),L*v(e,-.65,.65)+G*v(e,-.75,.75));mo(o,nt,mt,v(e,.13,.2),v(e,.09,.14),v(e,-1.2,1.2),.022,v(e,u,g))}}}}function Aa(t,o,e,n,c,s,a=0){const h=zt(n,c)+a,u=Mt(n,h-.14,c),g=16;for(let m=0;m<g;m++){const p=m<6?0:m<12?1:2,l=m*2.39996+v(e,-.22,.22),r=(p===0?.22:p===1?.52:.76)*s*v(e,.82,1.18),d=(p===0?1.42:p===1?1.12:.78)*s*v(e,.86,1.14),f=Math.cos(l),i=Math.sin(l),w=Mt(n+f*r,h+d,c+i*r);l0(t,u,w,.026*s,.015*s,5);const b=(p===0?.78:p===1?.88:.74)*s*v(e,.88,1.14),x=(.28+.08*(1-p*.2))*s*v(e,.88,1.14),z=Mt(f*.82,p===0?.72:p===1?.42:.16,i*.82).normalize(),y=w.clone().addScaledVector(z,b*.54),S=Mt(f*.94,p===0?.24:p===1?-.14:-.36,i*.94).normalize(),M=v(e,.44,.82);mo(o,w,z,b*.62,x,v(e,-.35,.35),.045*s,M),mo(o,y,S,b*.58,x*.86,v(e,-.45,.45),.035*s,M+.04)}}function nc(t,o,e,n,c,s,a,h,u=0,g=.14,m=.38,p=zt){const l=h?c.length:c.length-1,r=s*.76,d=a*.9;for(let f=0;f<l;f++){const i=c[f],w=c[(f+1)%c.length],b=w[0]-i[0],x=w[1]-i[1],z=Math.hypot(b,x);if(z<.05)continue;const y=b/z,M=-(x/z),k=y,A=Math.max(1,Math.ceil(z/1.2));for(let _=0;_<A;_++){const P=_/A,G=(_+1)/A,E=i[0]+b*P,L=i[1]+x*P,R=i[0]+b*G,D=i[1]+x*G,j=p(E,L),C=p(R,D),F=r*.5,K=[[E-M*F,j-.12,L-k*F],[R-M*F,C-.12,D-k*F],[R+M*F,C-.12,D+k*F],[E+M*F,j-.12,L+k*F]],J=[[E-M*F*.94,j+u+d,L-k*F*.94],[R-M*F*.94,C+u+d,D-k*F*.94],[R+M*F*.94,C+u+d,D+k*F*.94],[E+M*F*.94,j+u+d,L+k*F*.94]];gs(t,K,J)}const T=Math.max(1,Math.round(z/.42));for(let _=0;_<T;_++){const P=(_+.5)/T,G=i[0]+b*P+(n()-.5)*.06,E=i[1]+x*P+(n()-.5)*.06,L=p(G,E),R=L+u,D=Mt(G,L-.12,E),j=Mt(G,R+a*v(n,.78,.88),E);l0(o,D,j,.018,.008,4),Ac(o,e,n,j.clone(),Mt((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,g,m);for(const C of[-1,1]){const F=R+a*v(n,.36,.72),K=Mt(G,F,E),J=Mt(M*C,v(n,.08,.45),k*C).normalize();Ac(o,e,n,K,J,s*.44,.21,.11,4,g,m)}}}}function Zi(t,o,e,n,c,s,a,h,u=36,g=0,m=.14,p=.4){const r=a*.84*.5,d=h*.94,f=Math.min(.11,d*.18),i=Math.min(.085,r*.24),w=[],b=[],x=[];for(let P=0;P<u;P++){const G=P/u*Math.PI*2,E=Math.cos(G),L=Math.sin(G);w.push(E),b.push(L),x.push(zt(n+E*s,c+L*s))}const z=(P,G,E)=>[n+w[P]*G,E,c+b[P]*G],y=s+r,S=s+r*.98,M=s+r-i,k=Math.max(.2,s-r),A=Math.max(.2,s-r*.98),I=Math.max(.2,s-r+i);for(let P=0;P<u;P++){const G=(P+1)%u,E=x[P]-.12,L=x[G]-.12,R=x[P]+g+d,D=x[G]+g+d,j=R-f,C=D-f;t.quad(z(G,y,L),z(P,y,E),z(P,S,j),z(G,S,C)),t.quad(z(G,S,C),z(P,S,j),z(P,M,R),z(G,M,D)),t.quad(z(P,k,E),z(G,k,L),z(G,A,C),z(P,A,j)),t.quad(z(P,A,j),z(G,A,C),z(G,I,D),z(P,I,R)),t.quad(z(P,I,R),z(G,I,D),z(G,M,D),z(P,M,R)),t.quad(z(G,k,L),z(P,k,E),z(P,y,E),z(G,y,L))}const T=2*Math.PI*s,_=Math.max(u*2,Math.round(T/.21));for(let P=0;P<_;P++){const G=(P+v(e,-.25,.25))/_*Math.PI*2,E=Math.cos(G),L=Math.sin(G),R=-L,D=E,j=zt(n+E*s,c+L*s)+g;for(let C=0;C<3;C++){const F=(C+.5+v(e,-.18,.18))/3,K=j+h*(.14+.78*F),J=s+r*(C===2?.88:.96),at=Mt(n+E*J,K,c+L*J);for(let X=0;X<2;X++){const nt=v(e,-.85,.85),mt=Mt(E*v(e,.45,.95)+R*nt,v(e,-.25,.65),L*v(e,.45,.95)+D*nt);mo(o,at,mt,v(e,.16,.24),v(e,.11,.16),v(e,-1.1,1.1),v(e,.015,.035),v(e,m,p))}}for(let C=0;C<2;C++){const F=j+h*(.34+.42*C+v(e,-.06,.06)),K=Math.max(.2,s-r*.94),J=Mt(n+E*K,F,c+L*K),at=v(e,-.75,.75),X=Mt(-E*v(e,.45,.9)+R*at,v(e,-.15,.55),-L*v(e,.45,.9)+D*at);mo(o,J,X,v(e,.16,.23),v(e,.11,.16),v(e,-1,1),.025,v(e,m,p))}for(const C of[-r*.62,0,r*.62]){const F=s+C+v(e,-.05,.05),K=Mt(n+E*F,j+h*v(e,.88,.96),c+L*F),J=Mt(E*v(e,-.65,.65)+R*v(e,-.75,.75),v(e,.28,.78),L*v(e,-.65,.65)+D*v(e,-.75,.75));mo(o,K,J,v(e,.17,.25),v(e,.12,.17),v(e,-1.2,1.2),.025,v(e,m,p))}}}function pn(t,o,e,n,c,s,a,h,u,g=.24,m=5,p){const l=p??zt(n,c),r=s*v(e,.34,.42),d=Mt(n,l-.18,c),f=Mt(n+v(e,-.14,.14),l+r*.55,c+v(e,-.14,.14)),i=Mt(n+v(e,-.22,.22),l+r,c+v(e,-.22,.22));l0(t,d,f,g*1.15,g*.92,8),l0(t,f,i,g*.92,g*.74,8);for(let w=0;w<m;w++){const b=w/m*Math.PI*2+v(e,-.35,.35),x=a*v(e,.35,.56),z=(s-r)*v(e,.44,.65),y=i.clone().add(Mt(Math.cos(b)*x,z,Math.sin(b)*x));l0(t,i,y,g*.52,g*.32,7);for(let S=0;S<3;S++){const M=b+(S-1)*.65+v(e,-.22,.22),k=a*v(e,.32,.55),A=(s-r)*v(e,.18,.46),I=y.clone().add(Mt(Math.cos(M)*k,A,Math.sin(M)*k));l0(t,y,I,g*.28,g*.11,5);for(let T=0;T<4;T++){const _=M+(T-1.5)*.85+e()*.3,P=Mt(Math.cos(_),v(e,-.15,.58),Math.sin(_)).normalize(),G=y.clone().lerp(I,.55+.45*(T/3));Ac(t,o,e,G,P,v(e,.65,1.15),v(e,.42,.68),v(e,.24,.38),7,h,u)}}}}function zf(t,o,e,n,c,s,a,h=.34){const u=zt(n,c),g=s*v(e,.33,.39),m=Mt(n,u-.22,c),p=Mt(n+v(e,-.12,.12),u+g*.54,c+v(e,-.12,.12)),l=Mt(n+v(e,-.18,.18),u+g,c+v(e,-.18,.18));l0(t,m,p,h*1.18,h*.94,8),l0(t,p,l,h*.94,h*.78,8);const r=(i,w,b)=>{for(let x=0;x<b;x++){const z=x*2.39996+e()*.65,y=v(e,-.45,.72),S=w*v(e,.08,.68),M=Math.cos(y),k=Mt(Math.cos(z)*M,Math.sin(y),Math.sin(z)*M),A=i.clone().addScaledVector(k,S),I=k.clone().add(Mt(v(e,-.35,.35),v(e,-.25,.42),v(e,-.35,.35))),T=v(e,.45,.75),_=T*v(e,.68,.86);mo(o,A,I,T,_,v(e,-1.25,1.25),T*v(e,.08,.18),v(e,1.55,1.98))}},d=7;for(let i=0;i<d;i++){const w=i/d*Math.PI*2+v(e,-.24,.24),b=i%3===0,x=a*v(e,b?.3:.42,b?.5:.64),z=(s-g)*v(e,b?.48:.28,b?.68:.52),y=l.clone().add(Mt(Math.cos(w)*x,z,Math.sin(w)*x));l0(t,l,y,h*.54,h*.32,7);for(let S=0;S<4;S++){const M=w+(S-1.5)*.54+v(e,-.18,.18),k=a*v(e,.32,.56),A=(s-g)*v(e,b?.16:.04,b?.44:.34),I=y.clone().add(Mt(Math.cos(M)*k,A,Math.sin(M)*k));I.y=Math.max(u+4.35,I.y),l0(t,y,I,h*.28,h*.11,5);const T=y.clone().lerp(I,.58);r(T,.95,10);for(let _=0;_<3;_++){const P=M+(_-1)*.72+v(e,-.22,.22),G=v(e,.85,1.45),E=v(e,-.18,.78),L=y.clone().lerp(I,.7+.3*(_/2)),R=L.clone().add(Mt(Math.cos(P)*G,E,Math.sin(P)*G));R.y=Math.max(u+4.15,R.y),l0(t,L,R,.036,.012,4),r(R,1.05,14)}}}const f=u+s*.76;for(let i=0;i<18;i++){const w=i*2.39996+e()*.4,b=a*v(e,.14,.72),x=f+(1-b/(a*.85)*.55)*s*.19+v(e,-.4,.45);r(Mt(n+Math.cos(w)*b,x,c+Math.sin(w)*b),1.15,10)}}function Zo(t,o,e,n,c=3,s=0,a=0){if(o.length<2)return;const h=[],u=[],g=o.length;for(let M=0;M+1<g;M++){const k=o[Math.max(0,M-1)],A=o[M],I=o[M+1],T=o[Math.min(g-1,M+2)],_=e[Math.max(0,M-1)],P=e[M],G=e[M+1],E=e[Math.min(g-1,M+2)],L=M===g-2?c+1:c;for(let R=0;R<L;R++){const D=R/c,j=D*D,C=j*D,F=(K,J,at,X)=>.5*(2*J+(-K+at)*D+(2*K-5*J+4*at-X)*j+(-K+3*J-3*at+X)*C);h.push(Mt(F(k.x,A.x,I.x,T.x),F(k.y,A.y,I.y,T.y),F(k.z,A.z,I.z,T.z))),u.push(Math.max(.004,F(_,P,G,E)))}}const m=h.length,p=n+1,l=[];for(let M=0;M<m;M++){const k=h[Math.max(0,M-1)],A=h[Math.min(m-1,M+1)];l.push(A.clone().sub(k).normalize())}const r=[],d=[],f=l[0],i=Math.abs(f.y)>.92?Mt(1,0,0):Mt(0,1,0);let w=f.clone().cross(i).normalize();for(let M=0;M<m;M++){const k=l[M],A=w.clone().addScaledVector(k,-w.dot(k));w=A.lengthSq()>1e-8?A.normalize():k.clone().cross(Math.abs(k.y)>.9?Mt(1,0,0):Mt(0,1,0)).normalize();const I=k.clone().cross(w).normalize();r.push(w.clone()),d.push(I)}const b=[],x=[],z=[0];for(let M=1;M<m;M++)z.push(z[M-1]+h[M].distanceTo(h[M-1]));for(let M=0;M<m;M++){const k=M/Math.max(1,m-1),A=M===0?u[1]-u[0]:M===m-1?u[m-1]-u[m-2]:(u[M+1]-u[M-1])*.5,I=M===0?Math.max(1e-4,z[1]-z[0]):M===m-1?Math.max(1e-4,z[m-1]-z[m-2]):Math.max(1e-4,(z[M+1]-z[M-1])*.5),T=A/I,_=[],P=[];for(let G=0;G<=n;G++){const E=G/n*Math.PI*2,L=Math.cos(E),R=Math.sin(E),D=r[M].clone().multiplyScalar(L).addScaledVector(d[M],R),j=s>0?1+s*(.62*Math.sin(E*5+a+k*4.2)+.38*Math.cos(E*3-a*1.3+k*6.5)):1,C=u[M]*j,F=h[M].clone().addScaledVector(D,C),K=D.clone().addScaledVector(l[M],-T).normalize();_.push(Je(F)),P.push(Je(K))}b.push(_),x.push(P)}const y=t.vertexCount;for(let M=0;M<m;M++){const k=z[M];for(let A=0;A<=n;A++)t.vertex(b[M][A],x[M][A],A/n*(2*Math.PI*u[M]),k)}for(let M=0;M+1<m;M++)for(let k=0;k<n;k++){const A=y+M*p+k,I=y+M*p+k+1,T=y+(M+1)*p+k,_=y+(M+1)*p+k+1;t.tri(A,I,_),t.tri(A,_,T)}const S=(M,k)=>{const A=k?l[M]:l[M].clone().negate(),I=Je(A),T=h[M].clone().addScaledVector(A,k?u[M]*.25:0),_=t.vertex(Je(T),I,0,0),P=t.vertexCount;for(let G=0;G<n;G++)t.vertex(b[M][G],I,0,0);for(let G=0;G<n;G++){const E=(G+1)%n;k?t.tri(_,P+G,P+E):t.tri(_,P+E,P+G)}};S(0,!1),S(m-1,!0)}function a1(t,o,e,n,c,s,a){const h=n.clone().normalize(),u=e.clone(),g=e.clone().addScaledVector(h,.1),m=e.clone().addScaledVector(h,.23),p=e.clone().addScaledVector(h,.34),l=e.clone().addScaledVector(h,.41);Zo(t,[u,g,m,p,l],[c,s*.96,s*1.12,s*.88,s*.34],14,2,.1,o()*Math.PI*2);for(let r=0;r<5;r++){const d=r/5*Math.PI*2+v(o,-.28,.28),f=m.clone().add(Mt(Math.cos(d)*s*.32,-.03,Math.sin(d)*s*.32)),i=f.clone().add(Mt(Math.cos(d)*s*.56,v(o,.02,.09),Math.sin(d)*s*.56)),w=i.clone().add(Mt(Math.cos(d)*s*.22,.05,Math.sin(d)*s*.22));Zo(t,[f,i,w],[s*.46,s*.4,s*.14],10,2,.08,r)}for(let r=0;r<a;r++){const d=r/a*Math.PI*2+v(o,-.32,.32),f=s*v(o,.22,.68),i=p.clone().add(Mt(Math.cos(d)*f,v(o,-.05,.04),Math.sin(d)*f)),w=v(o,.22,.42),b=v(o,.06,.18),x=i.clone().add(Mt(Math.cos(d)*b*.68,w*.52,Math.sin(d)*b*.68)),z=x.clone().add(Mt(Math.cos(d+v(o,-.3,.3))*b*.36,w*.48,Math.sin(d+v(o,-.3,.3))*b*.36)),y=v(o,.02,.03);if(Zo(t,[i,x,z],[y,y*.58,.007],8,2),r%2===0){const S=d+(r%4===0?.65:-.65),M=v(o,.14,.24),k=x.clone().add(Mt(Math.cos(S)*M*.55,M*.84,Math.sin(S)*M*.55));Zo(t,[x,x.clone().lerp(k,.55),k],[y*.55,y*.35,.006],6,1)}}}function Sf(t,o,e,n){const c=zt(e,n),s=(d,f,i)=>Mt(e+d,c+f,n+i),a=[s(0,-.2,0),s(.014,.16,-.01),s(.044,.66,-.026),s(.056,1.24,-.016),s(.02,1.76,.016),s(-.02,2.18,.028)];Zo(t,a,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let d=0;d<5;d++){const f=d/5*Math.PI*2+v(o,-.22,.22),i=s(Math.cos(f)*.26,-.18,Math.sin(f)*.26),w=s(Math.cos(f)*.18,.12,Math.sin(f)*.18),b=s(Math.cos(f)*.09,.48,Math.sin(f)*.09);Zo(t,[i,w,b],[.105,.078,.032],10,2)}const u=a[a.length-1];Zo(t,[s(-.08,1.84,.05),s(-.22,1.96,.1),s(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const g=[u.clone().add(Mt(.04,-.04,-.02)),s(.24,2.66,-.15),s(.42,3.2,-.27),s(.48,3.68,-.34),s(.46,4.04,-.34)];Zo(t,g,[.158,.136,.122,.114,.124],12,3,.05,.9),a1(t,o,g[4],Mt(.06,1,-.05),.124,.182,8);const m=[g[2].clone(),s(.64,3.38,-.18),s(.79,3.68,-.09)];Zo(t,m,[.106,.092,.1],12,2,.06,2.1),a1(t,o,m[2],Mt(.26,.95,.14),.1,.154,7);const p=[u.clone().add(Mt(-.04,-.04,.02)),s(-.24,2.62,.14),s(-.38,3.16,.25),s(-.44,3.64,.3),s(-.4,3.98,.29)];Zo(t,p,[.152,.132,.118,.11,.12],12,3,.05,1.7),a1(t,o,p[4],Mt(-.08,1,.06),.12,.176,8);const l=[u.clone().add(Mt(-.1,.08,.06)),s(-.46,2.64,.28),s(-.76,3,.45),s(-.84,3.44,.49)];Zo(t,l,[.122,.102,.092,.1],12,3,.06,2.8),a1(t,o,l[3],Mt(-.18,.98,.12),.1,.152,7);const r=[u.clone().add(Mt(-.02,0,-.04)),s(-.08,2.74,-.34),s(-.14,3.28,-.56),s(-.12,3.72,-.62)];Zo(t,r,[.132,.112,.1,.108],12,3,.05,3.6),a1(t,o,r[3],Mt(-.04,.98,-.18),.108,.156,7)}function kf(t,o,e,n,c,s,a){const h=zt(c,s),u=[Mt(c,h-.2,s),Mt(c,h+a*.35,s),Mt(c,h+a*.72,s),Mt(c,h+a,s)];Zo(t,u,[.3,.22,.12,.028],12,3);const g=19;for(let p=0;p<g;p++){const l=p/(g-1),r=h+gt(2.4,a-.18,l),d=gt(3.45,.38,Math.pow(l,.9)),f=p<7?8:p<14?7:6,i=p*.68;for(let w=0;w<6;w++){const b=i+w/6*Math.PI*2+v(n,-.18,.18),x=Mt(c+Math.cos(b)*.14,r-.04,s+Math.sin(b)*.14),z=Mt(Math.cos(b)*.85,.52,Math.sin(b)*.85);mo(e,x,z,gt(.64,.28,l),gt(.24,.13,l),v(n,-.45,.45),.035,v(n,.08,.24))}for(let w=0;w<f;w++){const b=i+w/f*Math.PI*2+v(n,-.07,.07),x=Math.cos(b),z=Math.sin(b),y=-z,S=x,M=Mt(c,r,s),k=Mt(c+x*d*.56,r-d*.06,s+z*d*.56),A=Mt(c+x*d,r+d*.19,s+z*d);l0(t,M,k,gt(.052,.02,l),gt(.032,.012,l),5),l0(o,M.clone().lerp(k,.18),k.clone().add(Mt(0,.03,0)),gt(.14,.06,l),gt(.11,.045,l),6),l0(o,k.clone().add(Mt(0,.03,0)),A.clone().add(Mt(0,.04,0)),gt(.11,.045,l),gt(.042,.018,l),6);const I=Math.max(5,Math.round(d*4.2));for(let T=1;T<=I;T++){const _=T/I,P=_<.56?M.clone().lerp(k,_/.56):k.clone().lerp(A,(_-.56)/.44),G=gt(1,.58,_*.72)*gt(1,.48,l);for(const E of[-1,1]){const L=Mt(x*.64+y*E*.74,v(n,.24,.58),z*.64+S*E*.74);mo(e,P,L,v(n,.34,.48)*G,v(n,.14,.2)*G,v(n,-.55,.55),.03,v(n,.08,.3));const R=Mt(x*.42+y*E*.46,v(n,.72,1.08),z*.42+S*E*.46);mo(e,P.clone().add(Mt(0,.03,0)),R,v(n,.24,.36)*G,v(n,.11,.16)*G,v(n,-.7,.7),.025,v(n,.1,.34))}}for(let T=0;T<4;T++){const _=Mt(x*.78+y*(T-1.5)*.36,v(n,.55,.98),z*.78+S*(T-1.5)*.36);mo(e,A,_,gt(.38,.2,l),gt(.15,.09,l),v(n,-.45,.45),.025,v(n,.1,.32))}}}const m=Mt(c,h+a-.22,s);l0(o,m,m.clone().add(Mt(0,.65,0)),.075,.014,6);for(let p=0;p<10;p++){const l=p*2.39996+n()*.22,r=m.clone().add(Mt(Math.cos(l)*.05,p*.06,Math.sin(l)*.05)),d=Mt(Math.cos(l)*.32,1,Math.sin(l)*.32);mo(e,r,d,v(n,.26,.38),v(n,.1,.15),v(n,-.45,.45),.02,v(n,.08,.28))}}function Pf(t,o,e,n,c,s,a,h,u){const g=zt(n,c),m=v(e,-.07,.07),p=v(e,-.07,.07),l=e()*Math.PI*2,r=10,d=[0,.16,.38,.58,.75,.87,.94],f=[.94,.98,.94,.82,.64,.38,.18],i=[];for(let M=0;M<d.length;M++){const k=d[M],A=M===0?g-.22:g+s*k,I=n+m*k,T=c+p*k,_=a*f[M],P=[];for(let G=0;G<r;G++){const E=G/r*Math.PI*2+l*.25,L=1+.08*Math.sin(E*2+l+k*3.1)+.05*Math.cos(E*3-l*1.4+k*4.5),R=_*L;P.push([I+Math.cos(E)*R,A,T+Math.sin(E)*R])}i.push(P)}for(let M=0;M+1<i.length;M++){const k=i[M],A=i[M+1];for(let I=0;I<r;I++){const T=(I+1)%r;t.quad(k[T],k[I],A[I],A[T])}}const w=[n+m*.97,g+s*.97,c+p*.97],b=i[i.length-1],x=[0,1,0],z=t.vertex(w,x,0,0);for(let M=0;M<r;M++){const k=(M+1)%r,A=t.vertex(b[k],x,0,0),I=t.vertex(b[M],x,0,0);t.tri(z,A,I)}const y=12;for(let M=0;M<y;M++){const k=.06+M/(y-1)*.88,A=g+s*k,I=n+m*k,T=c+p*k,_=k<.36?gt(.95,.98,k/.36):gt(.98,.22,Math.pow((k-.36)/.64,1.25)),P=a*_,G=8;for(let E=0;E<G;E++){const L=l+M*.48+E/G*Math.PI*2+v(e,-.18,.18),R=Math.cos(L),D=Math.sin(L),C=R*h+D*u>-.15?4:1,F=Mt(I+R*P*.9,A,T+D*P*.9),K=-D,J=R;for(let at=0;at<C;at++){const X=F.clone().add(Mt(K*v(e,-.16,.16)+R*v(e,-.04,.05),v(e,-.2,.22),J*v(e,-.16,.16)+D*v(e,-.04,.05))),nt=Mt(R*v(e,.36,.72)+K*v(e,-.34,.34),v(e,.65,1.08),D*v(e,.36,.72)+J*v(e,-.34,.34)),mt=gt(.37,.23,k)*v(e,.84,1.18),Dt=mt*v(e,.44,.58);mo(o,X,nt,mt,Dt,v(e,-.75,.75),mt*.09,v(e,.1,.46))}}}const S=Mt(n+m*.94,g+s*.92,c+p*.94);for(let M=0;M<12;M++){const k=M*2.39996+e()*.35,A=a*v(e,.06,.24),I=S.clone().add(Mt(Math.cos(k)*A,v(e,-.14,.16),Math.sin(k)*A)),T=Mt(Math.cos(k)*v(e,.28,.55),v(e,.75,1.05),Math.sin(k)*v(e,.28,.55)),_=v(e,.23,.33);mo(o,I,T,_,_*v(e,.46,.6),v(e,-.8,.8),_*.09,v(e,.12,.44))}}function Ji(t,o,e,n,c,s=0){const a=o(t.base.ironGreen),h=o(t.base.steel),u=o(t.base.ceramicWhite),g=zt(e,n)+s;l0(a,Mt(e,g-.18-s,n),Mt(e,g+.04,n),.075,.075,8),io(a,e,n,1,0,-.14,.14,-.14,.14,g-.02,g+.035);for(const d of[-.1,.1])for(const f of[-.1,.1])l0(h,Mt(e+d,g+.03,n+f),Mt(e+d,g+.055,n+f),.012,.012,6);const m=g+c-.56;l0(a,Mt(e,g+.035,n),Mt(e,g+.52,n),.095,.068,10),l0(a,Mt(e,g+.52,n),Mt(e,m,n),.056,.038,10),l0(a,Mt(e,g+.49,n),Mt(e,g+.55,n),.088,.078,10);const p=m+.09,l=p+.28,r=l+.19;l0(a,Mt(e,m,n),Mt(e,p,n),.065,.14,6),l0(u,Mt(e,p,n),Mt(e,l,n),.135,.195,6);for(let d=0;d<6;d++){const f=d/6*Math.PI*2;l0(a,Mt(e+Math.cos(f)*.142,p,n+Math.sin(f)*.142),Mt(e+Math.cos(f)*.202,l,n+Math.sin(f)*.202),.011,.011,4)}l0(a,Mt(e,l,n),Mt(e,r,n),.25,.025,6),l0(a,Mt(e,r,n),Mt(e,r+.08,n),.024,.008,6)}function Qi(t,o,e,n,c=.87){const s=o(t.redStripe),a=o(t.base.ironBlack),h=zt(e,n);Ec(a,e,h,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const u=.074;Ec(s,e,h,n,[[u,.01],[u,c*.34],[u,c*.69],[u,c-.042],[u*.94,c-.022],[u*.72,c-.007],[u*.36,c],[0,c+.004]],20,1,c)}function t2(t,o,e,n,c=0){const s=o(t.base.painted),a=o(t.base.lifeRing),h=o(t.redStripe),u=o(t.base.ironBlack),g=o(t.base.steel),m=n[0]-e[0],p=n[1]-e[1],l=Math.hypot(m,p)||1,r=m/l,d=p/l,f=zt(e[0],e[1]),i=zt(n[0],n[1]);io(u,e[0],e[1],r,d,-.21,.21,-.19,.19,f-.12,f+.08),io(s,e[0],e[1],r,d,-.19,.19,-.17,.17,f+.08,f+1.04),io(a,e[0],e[1],r,d,-.2,.2,-.18,.18,f+1.04,f+1.12),l0(g,Mt(e[0]-d*.17,f+.95,e[1]+r*.17),Mt(e[0]-d*.25,f+.95,e[1]+r*.25),.075,.068,12);const w=-d,b=r,x=.21,z=Mt(e[0]+w*x+r*.05,f+.95,e[1]+b*x+d*.05),y=Mt(n[0]+w*x-r*.02,i+.95,n[1]+b*x-d*.02),S=z.distanceTo(y),M=e[0]+w*x,k=f+.95,A=e[1]+b*x,I=c*Math.PI/180,T=Math.cos(I),_=Math.sin(I),P=c>0?0:(i-f)/Math.max(.1,S),G=(Dt,$t,Ct)=>[M+r*(Dt*T-$t*_)+w*Ct,k+Dt*_+$t*T+Dt*P,A+d*(Dt*T-$t*_)+b*Ct],E=2,L=2+S+.04,R=G(-.04,-.045,-.024),D=G(S,-.045,-.024),j=G(S,-.045,.024),C=G(-.04,-.045,.024),F=G(-.04,.045,-.024),K=G(S,.045,-.024),J=G(S,.045,.024),at=G(-.04,.045,.024);h.quadUV(C,j,J,at,[E,0],[L,0],[L,.09],[E,.09]),h.quadUV(D,R,F,K,[L,0],[E,0],[E,.09],[L,.09]),h.quadUV(at,J,K,F,[E,0],[L,0],[L,.05],[E,.05]),h.quadUV(R,D,j,C,[E,0],[L,0],[L,.05],[E,.05]),h.quadUV(j,D,K,J,[L,0],[L+.05,0],[L+.05,.09],[L,.09]),h.quadUV(R,C,at,F,[E,0],[E+.05,0],[E+.05,.09],[E,.09]);const X=n[0]+w*x,nt=n[1]+b*x,mt=zt(X,nt);io(g,X,nt,r,d,-.11,.11,-.11,.11,mt-.1,mt+.025),io(a,X,nt,r,d,-.04,.04,-.04,.04,mt+.025,mt+.91),l0(a,Mt(X,mt+.9,nt),Mt(X+w*.075,mt+1.03,nt+b*.075),.018,.014,6),l0(a,Mt(X,mt+.9,nt),Mt(X-w*.075,mt+1.03,nt-b*.075),.018,.014,6),io(u,X,nt,r,d,-.09,-.04,-.04,.04,mt+.52,mt+.64)}function Af(t,o,e){const n=o(t.carPaint),c=o(t.carGlass),s=o(t.tyre),a=o(t.base.steel),h=o(t.base.ironBlack),u=o(t.base.ceramicWhite),g=o(t.base.lifeRing),m=e.length,p=e.width,l=e.height,r=Math.cos(e.angle),d=Math.sin(e.angle),f=-d,i=r,w=m*.31,b=zt(e.x-r*w,e.z-d*w),x=zt(e.x+r*w,e.z+d*w),z=Et=>gt(b,x,Et/(2*w)+.5),y=(Et,Vt,T0)=>[e.x+r*Et+f*T0,z(Et)+Vt,e.z+d*Et+i*T0],S=(Et,Vt,T0,_0,Ut)=>[y(Et,Ut,T0),y(Vt,Ut,T0),y(Vt,Ut,_0),y(Et,Ut,_0)],M=(Et,Vt,T0=!0)=>{const _0=Vt.length,Ut=Vt[0].length,y0=Array.from({length:_0},()=>Array.from({length:Ut},()=>[0,0,0])),Y0=(d0,s0,Ot)=>{const Kt=Vt[d0+1][s0],it=Vt[d0][s0],wt=Vt[d0+1][Ot],kt=it[0]-Kt[0],At=it[1]-Kt[1],Gt=it[2]-Kt[2],It=wt[0]-Kt[0],Ft=wt[1]-Kt[1],o0=wt[2]-Kt[2],h0=At*o0-Gt*Ft,N0=Gt*It-kt*o0,M0=kt*Ft-At*It;for(const[yt,qt]of[[d0+1,s0],[d0,s0],[d0,Ot],[d0+1,Ot]])y0[yt][qt][0]+=h0,y0[yt][qt][1]+=N0,y0[yt][qt][2]+=M0};for(let d0=0;d0+1<_0;d0++)for(let s0=0;s0+1<Ut;s0++)Y0(d0,s0,s0+1);const x0=Et.vertexCount;for(let d0=0;d0<_0;d0++)for(let s0=0;s0<Ut;s0++){const Ot=y0[d0][s0],Kt=Math.hypot(Ot[0],Ot[1],Ot[2])||1;Et.vertex(Vt[d0][s0],[Ot[0]/Kt,Ot[1]/Kt,Ot[2]/Kt],d0/Math.max(1,_0-1),s0/Math.max(1,Ut-1))}for(let d0=0;d0+1<_0;d0++)for(let s0=0;s0+1<Ut;s0++){const Ot=x0+(d0+1)*Ut+s0,Kt=x0+d0*Ut+s0,it=x0+d0*Ut+(s0+1),wt=x0+(d0+1)*Ut+(s0+1);Et.tri(Ot,Kt,it),Et.tri(Ot,it,wt)}if(T0)for(let d0=0;d0+1<_0;d0++)Et.quad(Vt[d0+1][Ut-1],Vt[d0][Ut-1],Vt[d0][0],Vt[d0+1][0]);const A0=(d0,s0)=>{let Ot=0,Kt=0,it=0;for(const It of d0)Ot+=It[0],Kt+=It[1],it+=It[2];const wt=[Ot/Ut,Kt/Ut,it/Ut],kt=s0?[r,0,d]:[-r,0,-d],At=Et.vertex(wt,kt,0,0),Gt=Et.vertexCount;for(let It=0;It<Ut;It++){const Ft=s0?_0-1:0,o0=y0[Ft][It],h0=Math.hypot(o0[0],o0[1],o0[2])||1;let N0=kt[0]*.65+o0[0]/h0*.35,M0=kt[1]*.65+o0[1]/h0*.35,yt=kt[2]*.65+o0[2]/h0*.35;const qt=Math.hypot(N0,M0,yt)||1;Et.vertex(d0[It],[N0/qt,M0/qt,yt/qt],0,0)}for(let It=0;It<Ut;It++){const Ft=(It+1)%Ut;s0?Et.tri(At,Gt+It,Gt+Ft):Et.tri(At,Gt+Ft,Gt+It)}};A0(Vt[0],!1),A0(Vt[_0-1],!0)},k=(Et,Vt,T0,_0,Ut,y0,Y0,x0,A0,d0,s0,Ot,Kt)=>[y(Et,Vt,-T0),y(Et,_0,-Ut),y(Et,y0,-Y0),y(Et,x0,-A0),y(Et,d0,-s0),y(Et,Ot,-Kt),y(Et,Ot,Kt),y(Et,d0,s0),y(Et,x0,A0),y(Et,y0,Y0),y(Et,_0,Ut),y(Et,Vt,T0)],A=l>1.53,I=l<=1.47,T=A?.325:.295,_=.2,P=p*.5,G=m*.5,E=A?.24:.2,L=A?.92:.83,R=A?.86:.76,D=A?.66:.57,j=A?.92:I?.86:.81;for(const Et of[-1,1]){const Vt=Et*w,T0=z(Vt)+T;for(const _0 of[-1,1]){const Ut=_0*(P-.018),y0=Ut-_0*_,Y0=Mt(e.x+r*Vt+f*y0,T0,e.z+d*Vt+i*y0),x0=Mt(e.x+r*Vt+f*Ut,T0,e.z+d*Vt+i*Ut);l0(s,Y0,x0,T,T,18);const A0=Ut+_0*.016,d0=y0-_0*.035;l0(h,Mt(e.x+r*Vt+f*d0,T0+.022,e.z+d*Vt+i*d0),Mt(e.x+r*Vt+f*A0,T0+.022,e.z+d*Vt+i*A0),T*1.13,T*1.09,16);const s0=Mt(e.x+r*Vt+f*(Ut-_0*.006),T0,e.z+d*Vt+i*(Ut-_0*.006)),Ot=Mt(e.x+r*Vt+f*(Ut+_0*.015),T0,e.z+d*Vt+i*(Ut+_0*.015));l0(a,s0,Ot,T*.68,T*.6,16);const Kt=Mt(e.x+r*Vt+f*(Ut+_0*.022),T0,e.z+d*Vt+i*(Ut+_0*.022));l0(h,Ot,Kt,T*.22,T*.16,10)}}gs(h,S(-G+.14,G-.14,-P+.16,P-.16,E-.04),S(-G+.1,G-.1,-P+.1,P-.1,E+.08)),n.seed=e.seed;const C=G*.43,F=I||A?-G+.28:-G*.64,K=gt(C,G-.22,.38),J=gt(C,G-.16,.74),at=[k(-G,E+.1,P*.64,E+.17,P*.76,.52,P*.81,j-.16,P*.78,j-.06,P*.7,j-.03,P*.48),k(-G+.13,E+.03,P*.82,E+.09,P*.93,.55,P*.97,j-.09,P*.94,j-.01,P*.86,j+.02,P*.66),k(F,E,P*.89,E+.06,P*.97,.56,P,L-.08,P*.98,L,P*.91,L+.03,P*.72),k(gt(F,C,.34),E,P*.9,E+.06,P*.98,.55,P,L-.08,P*.98,L,P*.91,L+.025,P*.74),k(gt(F,C,.72),E,P*.9,E+.06,P*.98,.55,P,L-.08,P*.97,L-.01,P*.9,L+.02,P*.72),k(C,E,P*.89,E+.06,P*.97,.54,P,R-.06,P*.96,R+.01,P*.88,R+.055,P*.62),k(K,E+.01,P*.88,E+.07,P*.96,.51,P*.98,gt(R,D,.3)-.05,P*.93,gt(R,D,.28),P*.84,gt(R,D,.24)+.048,P*.56),k(J,E+.02,P*.84,E+.08,P*.92,.47,P*.94,gt(R,D,.74)-.04,P*.88,gt(R,D,.74)+.01,P*.78,gt(R,D,.72)+.045,P*.5),k(G-.13,E+.04,P*.76,E+.1,P*.86,.44,P*.89,D-.02,P*.82,D+.025,P*.72,D+.04,P*.44),k(G,E+.09,P*.58,E+.15,P*.69,.41,P*.74,D-.07,P*.68,D-.03,P*.58,D-.015,P*.34)];M(n,at,!0);const X=G*.06,nt=A?-G+.34:I?-G+.42:-G*.44,mt=gt(nt,X,.52),Dt=A?-G+.14:I?-G+.16:-G*.64,$t=C-.01,Ct=P*.88,Jt=P*.69,f0=P*.5,r0=l-.06,H0=(Et,Vt,T0,_0,Ut,y0,Y0)=>[y(Et,Vt,-Ut),y(Et,T0,-y0),y(Et,_0,-Y0),y(Et,_0,Y0),y(Et,T0,y0),y(Et,Vt,Ut)],m0=gt(L,r0,.54),ee=gt(Ct,Jt,.46)+.025;M(c,[H0(Dt,L-.02,L+.04,L+.08,Ct*.82,Ct*.78,Ct*.7),H0(gt(Dt,nt,.65),L-.02,gt(L,r0,.48),gt(L,r0,.82),Ct*.94,ee*.94,Jt*.96),H0(nt+.06,L-.02,m0,r0-.008,Ct,ee,Jt),H0(mt,L-.02,m0+.01,r0+.006,Ct,ee+.01,Jt+.008),H0(X-.04,L-.02,m0,r0-.01,Ct*.98,ee*.98,Jt*.98),H0(gt(X,$t,.58),L-.02,gt(L,r0,.36),gt(L,r0,.56),Ct*.94,Ct*.86,Jt*.95),H0($t,L-.02,L+.03,L+.06,Ct*.84,Ct*.78,Ct*.68)],!1);const pe=(Et,Vt,T0,_0,Ut)=>[y(Et,Vt-.018,-_0),y(Et,Vt,-_0*.94),y(Et,gt(Vt,T0,.68),-gt(_0,Ut,.55)),y(Et,T0,-Ut),y(Et,T0,Ut),y(Et,gt(Vt,T0,.68),gt(_0,Ut,.55)),y(Et,Vt,_0*.94),y(Et,Vt-.018,_0)];M(n,[pe(nt-.04,r0-.018,l-.038,Jt*.98,f0*.92),pe(nt+.18,r0+.002,l-.006,Jt+.014,f0+.02),pe(mt,r0+.012,l+.008,Jt+.018,f0+.025),pe(X-.16,r0+.004,l-.008,Jt+.012,f0+.015),pe(X+.04,r0-.02,l-.044,Jt*.97,f0*.9)],!0);for(const Et of[-1,1]){const Vt=Et*(Ct+.008),T0=Et*(Jt+.008);l0(n,Mt(...y($t,L-.01,Vt)),Mt(...y(X,r0,T0)),.036,.028,8);const _0=gt(nt,X,.5);l0(h,Mt(...y(_0,L-.01,Vt)),Mt(...y(_0,r0,T0)),.032,.028,8),l0(n,Mt(...y(Dt+.05,L-.01,Vt)),Mt(...y(nt+.04,r0,T0)),.056,.044,8);const Ut=C-.16,y0=Mt(...y(Ut,L+.01,Et*(P*.91))),Y0=Mt(...y(Ut-.03,L+.048,Et*(P+.1)));l0(h,y0,Y0,.016,.014,6);const x0=Math.min(Et*(P+.03),Et*(P+.14)),A0=Math.max(Et*(P+.03),Et*(P+.14)),d0=Math.min(Et*(P+.045),Et*(P+.125)),s0=Math.max(Et*(P+.045),Et*(P+.125));gs(n,S(Ut-.08,Ut+.02,x0,A0,L+.018),S(Ut-.06,Ut+.01,d0,s0,L+.095))}gs(h,S(G-.09,G-.002,-.44,.44,E+.08),S(G-.1,G+.004,-.4,.4,E+.18)),gs(h,S(G-.09,G+.005,-.33,.33,D-.155),S(G-.11,G-.008,-.3,.3,D-.055));for(const Et of[-1,1]){const Vt=Et*.33,T0=Et*(P*.77),_0=Et*(P*.95),Ut=Math.min(Vt,T0),y0=Math.max(Vt,T0),Y0=D-.135,x0=D-.048;gs(h,S(G-.11,G+.002,Ut,y0,Y0-.014),S(G-.13,G-.012,Ut,y0,x0+.014));const A0=Et>0?[y(G+.008,Y0,Vt),y(G-.045,Y0+.01,T0)]:[y(G-.045,Y0+.01,T0),y(G+.008,Y0,Vt)],d0=Et>0?[y(G-.012,x0,Vt),y(G-.07,x0+.015,T0)]:[y(G-.07,x0+.015,T0),y(G-.012,x0,Vt)];u.quad(A0[1],A0[0],d0[0],d0[1]);const s0=y(G-.045,Y0+.01,T0),Ot=y(G-.23,Y0+.042,_0),Kt=y(G-.07,x0+.015,T0),it=y(G-.26,x0+.048,_0);Et>0?u.quad(Ot,s0,Kt,it):u.quad(s0,Ot,it,Kt);const wt=Et*(P*.81),kt=Et*(P*.965),At=j-.21,Gt=j-.09,It=Math.min(Vt,wt),Ft=Math.max(Vt,wt);gs(h,S(-G-.006,-G+.08,It,Ft,At-.012),S(-G+.006,-G+.095,It,Ft,Gt+.012));const o0=y(-G-.01,At,Vt),h0=y(-G+.042,At+.01,wt),N0=y(-G+.01,Gt,Vt),M0=y(-G+.064,Gt+.01,wt);Et>0?g.quad(o0,h0,M0,N0):g.quad(h0,o0,N0,M0);const yt=y(-G+.23,At+.025,kt),qt=y(-G+.24,Gt+.025,kt);Et>0?g.quad(h0,yt,qt,M0):g.quad(yt,h0,M0,qt)}gs(h,S(-G-.002,-G+.09,-P*.6,P*.6,E+.08),S(-G+.008,-G+.1,-P*.64,P*.64,E+.17)),gs(u,S(G-.025,G+.01,-.23,.23,E+.16),S(G-.03,G+.008,-.23,.23,E+.255)),gs(u,S(-G-.01,-G+.025,-.23,.23,E+.2),S(-G-.008,-G+.03,-.23,.23,E+.295))}function ac(t,o,e,n,c,s,a,h,u,g,m){const p=e(t),l=e(o.base.ironBlack),r=e(o.tyre),d=-a,f=s,i=m??zt(n,c),w=h*.5,b=u*.5;for(const z of[-1,1])for(const y of[-1,1]){const S=n+s*z*(w-.16)+d*y*(b-.16),M=c+a*z*(w-.16)+f*y*(b-.16);l0(r,Mt(S-s*.03,i+.1,M-a*.03),Mt(S+s*.03,i+.1,M+a*.03),.1,.1,8)}const x=(z,y,S)=>[n+s*z+d*S,i+y,c+a*z+f*S];gs(p,[x(-w+.07,.18,-b+.07),x(w-.07,.18,-b+.07),x(w-.07,.18,b-.07),x(-w+.07,.18,b-.07)],[x(-w+.02,g-.16,-b+.02),x(w-.02,g-.16,-b+.02),x(w-.02,g-.16,b-.02),x(-w+.02,g-.16,b-.02)]),io(p,n,c,s,a,-w-.02,w+.02,-b-.02,b+.02,i+g-.16,i+g-.08),gs(p,[x(-w,g-.08,-b),x(w,g-.08,-b),x(w,g-.08,b),x(-w,g-.08,b)],[x(-w+.1,g,-b+.08),x(w-.1,g,-b+.08),x(w-.1,g,b-.08),x(-w+.1,g,b-.08)]);for(const z of[-1,1])l0(l,Mt(n+s*z*(w-.02),i+g*.56,c+a*z*(w-.02)),Mt(n+s*z*(w+.07),i+g*.56,c+a*z*(w+.07)),.032,.028,6);io(l,n,c,s,a,-w*.6,w*.6,b+.01,b+.05,i+g-.14,i+g-.1)}function Ef(t,o,e,n,c,s){const a=o(t.greenIgloo),h=o(t.base.ironBlack),u=o(t.base.steel),g=zt(e,n);l0(h,Mt(e,g-.08,n),Mt(e,g+.1,n),.74,.72,12);const m=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let d=0;d+1<m.length;d++)l0(a,Mt(e,g+m[d][0],n),Mt(e,g+m[d+1][0],n),m[d][1],m[d+1][1],12);l0(u,Mt(e,g+1.63,n),Mt(e,g+1.78,n),.06,.04,8);const p=Math.hypot(c,s)||1,l=c/p,r=s/p;l0(h,Mt(e+l*.56,g+1.16,n+r*.56),Mt(e+l*.69,g+1.2,n+r*.69),.14,.13,10)}function If(t,o,e,n,c,s){const a=o(t.base.timberBench),h=o(t.base.ironBlack),u=zt(e,n),g=Math.hypot(c,s)||1,m=c/g,l=s/g,r=-m,d=1.55;for(let f=0;f<4;f++){const i=-.15+f*.105;io(a,e,n,l,r,-d*.5,d*.5,i-.044,i+.044,u+.425,u+.458)}for(let f=0;f<3;f++){const i=-.22-f*.025,w=u+.54+f*.115;io(a,e,n,l,r,-d*.5,d*.5,i-.016,i+.016,w,w+.088)}for(const f of[-d*.5+.14,d*.5-.14])io(h,e,n,l,r,f-.024,f+.024,.15,.2,u-.08,u+.44),io(h,e,n,l,r,f-.024,f+.024,-.25,-.2,u-.08,u+.86),io(h,e,n,l,r,f-.02,f+.02,-.22,.19,u+.39,u+.43),io(h,e,n,l,r,f-.022,f+.022,-.22,.18,u+.61,u+.645),io(h,e,n,l,r,f-.018,f+.018,.14,.18,u+.43,u+.62)}function Tf(t,o,e,n,c,s){const a=o(t.base.steel),h=o(t.base.ceramicWhite),u=o(t.base.ironBlack),g=o(t.carGlass),m=zt(e,n),p=Math.hypot(c,s)||1,l=c/p,r=s/p,d=r,f=-l,i=3.25;l0(a,Mt(e,m-.15,n),Mt(e,m+i,n),.042,.036,10);const w=m+.84,b=m+2.28;io(a,e,n,d,f,-.37,.37,.04,.072,w-.02,b+.02),io(h,e,n,d,f,-.34,.34,.072,.08,w,b),io(h,e,n,d,f,-.34,.34,.032,.04,w,b),io(u,e,n,d,f,-.055,.055,.02,.14,m+2.7,m+2.79);const x=m+i;l0(u,Mt(e,x-.02,n),Mt(e+l*.42,x+.13,n+r*.42),.034,.028,6);const z=e+l*.44,y=n+r*.44,S=x+.14,M=(k,A,I)=>[z+d*k+l*I,S+A+I*.3,y+f*k+r*I];gs(u,[M(-.14,-.025,-.34),M(.14,-.025,-.34),M(.14,-.025,.34),M(-.14,-.025,.34)],[M(-.14,.025,-.34),M(.14,.025,-.34),M(.14,.025,.34),M(-.14,.025,.34)]),gs(g,[M(-.12,.025,-.31),M(.12,.025,-.31),M(.12,.025,.31),M(-.12,.025,.31)],[M(-.12,.034,-.31),M(.12,.034,-.31),M(.12,.034,.31),M(-.12,.034,.31)]),gs(h,[M(-.1,-.034,.02),M(.1,-.034,.02),M(.1,-.034,.3),M(-.1,-.034,.3)],[M(-.1,-.024,.02),M(.1,-.024,.02),M(.1,-.024,.3),M(-.1,-.024,.3)])}function qf(t,o,e,n,c,s){const a=o(t.base.steel),h=o(t.disabledBlue),u=o(t.sign("wheelchair")),g=zt(e,n),m=Math.hypot(c,s)||1,p=c/m,l=s/m,r=l,d=-p,f=2.15;l0(a,Mt(e,g-.14,n),Mt(e,g+f,n),.032,.03,12);const i=.25,w=g+f-.5,b=g+f;io(a,e,n,r,d,-i,i,.024,.042,w,b),io(h,e,n,r,d,-.242,i-.008,.042,.05,w+.008,b-.008);const x=(y,S,M)=>[e+r*y+p*M,S,n+d*y+l*M],z=i-.008;u.quadUV(x(-z,w+.008,.052),x(z,w+.008,.052),x(z,b-.008,.052),x(-z,b-.008,.052),[0,0],[1,0],[1,1],[0,1])}function _f(t,o){var g;const e=Xt(39601),n=o(t.base.bark),c=o(t.base.palmBark),s=o(t.base.timberGreen),a=o(t.base.foliageCore),h=o(t.leaf),u=Fc(e,.55,(m,p,l,r,d)=>l0(n,m,p,l,r,d),(m,p,l,r,d,f,i)=>$c(h,m,p,l,r,d,f,i));{const[m,p]=wc,l=.16;Zi(a,h,e,m,p,4.45,.85,.78,36,l,.14,.4);const r=vn.island.tallPalm;dn(c,s,h,e,r.x,r.z,r.height,18);const d=vn.island.euphorbia;yf(n,s,e,d.x,d.z,d.height,l);for(const f of vn.island.plants){const[i,w]=f.at;Sa(c,s,h,e,i,w,f.scale,l)}for(const[f,i,w]of[[m+1.55,p-1.25,.95],[m-1.35,p+1.85,.85],[m+2,p+.15,.8]])vr(n,h,e,f,i,w,l)}{const m=vn.centreRowPalms.items,p=[9.6,10.6,9.1,11,8.6,10.1];for(let S=0;S<q1.length;S++){const[M,k]=q1[S],A=(g=m[S])==null?void 0:g.at,I=Number.isFinite(M)?M:A?A[0]:-80,T=Number.isFinite(k)?k:A?A[1]:-30;dn(c,s,h,e,I,T,p[S%p.length],16)}Pa(a,h,e,[Xe(123,-1.35),Xe(126.2,-1.35),Xe(129.3,-1.35)],.76,1.24,!1,.56,.16,.44,0),Pa(a,h,e,[Xe(129,-1.35),Xe(129,-3.1),Xe(129,-4.85)],.72,.94,!1,.56,.1,.34,0);const l=ha.junctionLawn,[r,d]=Xe(l.pollardedTree.s,l.pollardedTree.o);Sf(n,e,r,d);{const[S,M]=Xe(129.6,-6.4),k=zt(S,M),A=(G,E,L)=>Mt(S+G,k+E,M+L);Zo(n,[A(0,-.18,0),A(.05,.55,.04),A(.09,1.25,-.02),A(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const I=A(.02,1.85,-.06),T=[.2,1.85,3.45,5.05];for(const G of T){const E=v(e,.95,1.35),L=I.clone().add(Mt(Math.cos(G)*E*.55,v(e,.45,.72),Math.sin(G)*E*.55)),R=I.clone().add(Mt(Math.cos(G)*E,v(e,.95,1.32),Math.sin(G)*E));Zo(n,[I,L,R],[.095,.062,.028],8,2),ka(a,R.x,R.y+.12,R.z,.55,.36,.55,8,5);for(let D=0;D<18;D++){const j=D*2.39996+e()*.4,C=v(e,-.25,.85),F=Math.cos(C),K=Mt(Math.cos(j)*F,Math.sin(C),Math.sin(j)*F),J=R.clone().addScaledVector(K,v(e,.12,.58)),at=v(e,.24,.36);mo(h,J,K,at,at*.58,v(e,-1,1),.03,v(e,.38,.78))}}ka(a,S,k+3.2,M,.92,.42,.92,10,6);for(let G=0;G<26;G++){const E=G*2.39996+e()*.35,L=v(e,.15,1.45),R=Mt(S+Math.cos(E)*L,k+v(e,2.85,3.68),M+Math.sin(E)*L),D=Mt(Math.cos(E)*.75,v(e,.1,.85),Math.sin(E)*.75),j=v(e,.24,.38);mo(h,R,D,j,j*.56,v(e,-1.1,1.1),.03,v(e,.4,.8))}const[_,P]=Xe(129.1,-7.2);Aa(s,h,e,_,P,.52)}const[f,i]=Xe(l.featheryTree.s,l.featheryTree.o);pn(n,h,e,f,i,4.6,2.1,.34,.74,.18,5);const[w,b]=Xe(l.birdOfParadise.s,l.birdOfParadise.o);Aa(s,h,e,w,b,.8);const[x,z]=ha.junctionLantern.at,y=Math.max(.14,mr(x,z)+.055-zt(x,z));Ji(t,o,x,z,ha.junctionLantern.height,y);for(const S of vn.westStripTrees.items){const[M,k]=S.at,A=mr(M,k);S.kind==="palm"?dn(c,s,h,e,M,k,9.4*S.scale,16,A):pn(n,h,e,M,k,5.8*S.scale,2.5*S.scale,.26,.64,.19,4,A)}for(const[S,M]of[[10,24],[32,46],[54,68],[82,95]])nc(a,n,h,e,[Mn(S,3.65),Mn(M,3.65)],.55,.65,!1,0,.16,.38,mr)}{const m=o(t.plaster),p=o(t.base.timberDark),l=o(t.base.ironBlack),r=-42.75,d=-41.25,f=7.75,[i,w]=bo(0,0),[b,x]=bo(0,-1),z=Math.hypot(b-i,x-w)||1,y=(b-i)/z,S=(x-w)/z,M=(E,L)=>{const R=Math.abs(L-E),D=[],j=Math.max(2,Math.round(R/4));for(let at=0;at<=j;at++)D.push(bo(gt(E,L,at/j),f));Pa(a,h,e,D,1.04,3.65,!1,0,.1,.42,0);const C=E+.4,F=L-.4;if(F<=C)return;const J=Math.max(2,Math.round((F-C)/1.18)+1);for(let at=0;at<J;at++){const X=J>1?at/(J-1):.5,nt=gt(C,F,X),mt=at===0||at===J-1,Dt=mt?.04:v(e,0,.16),[$t,Ct]=bo(nt,f+Dt),Jt=5.1+.55*Math.sin(nt*.14+.5)+.32*Math.cos(nt*.33)+v(e,-.28,.34),f0=Math.max(4.35,Math.min(6.1,Jt)),r0=mt?.6:v(e,.6,.7);Pf(a,h,e,$t,Ct,f0,r0,y,S)}};M(-98,r-.38),M(d+.38,-11.2);{const E=bo(r,f),L=bo(d,f),R=L[0]-E[0],D=L[1]-E[1],j=Math.hypot(R,D)||1,C=R/j,F=D/j,K=bo((r+d)*.5,f),J=zt(K[0],K[1]);for(const X of[r-.18,d+.18]){const[nt,mt]=bo(X,f-.1),Dt=zt(nt,mt);io(m,nt,mt,C,F,-.18,.18,-.2,.2,Dt-.16,Dt+2.28),io(m,nt,mt,C,F,-.22,.22,-.24,.24,Dt+2.28,Dt+2.36)}const at=9;for(let X=0;X<at;X++){const nt=gt(-j*.48,j*.48,X/at),mt=gt(-j*.48,j*.48,(X+.86)/at);io(p,K[0],K[1],C,F,nt,mt,-.028,.028,J+.05,J+2.02)}io(p,K[0],K[1],C,F,-j*.49,j*.49,-.045,.045,J+.35,J+.47),io(p,K[0],K[1],C,F,-j*.49,j*.49,-.045,.045,J+1.56,J+1.68),io(l,K[0],K[1],C,F,j*.34,j*.46,-.06,.06,J+1.02,J+1.12)}const k=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[E,L,R,D]of k)zf(n,h,e,E,L,R,D,.34);for(const E of vn.eastRoadTrees.items.slice(0,4)){const[L,R]=E.at;pn(n,h,e,L,R,9.2*E.scale,3.1*E.scale,.22,.52,.24,5)}const[A,I]=[-100.4,-70.6];dn(c,s,h,e,A,I,11.2,18,zt(A,I)+.195);const[T,_]=bo(2.6,-5.6),[P,G]=bo(8.2,-4.4);dn(c,s,h,e,T,_,11.8,18),dn(c,s,h,e,P,G,10.6,16)}{const m=ms.parterre.corners,[p,l,r,d]=m,f=(p[0]+l[0]+r[0]+d[0])/4,i=(p[1]+l[1]+r[1]+d[1])/4,w=l[0]-p[0],b=l[1]-p[1],x=Math.hypot(w,b)||1,z=w/x,y=b/x,S=d[0]-p[0],M=d[1]-p[1],k=Math.hypot(S,M)||1,A=S/k,I=M/k,T=x*.5,_=k*.5,P=(x0,A0)=>[f+z*x0+A*A0,i+y*x0+I*A0],G=ms.parterre.hedge.inset,E=T-G,L=_-G;nc(a,n,h,e,[P(-E,-L),P(E,-L),P(E,L),P(-E,L)],.55,.65,!0,.04,.14,.36);const[R,D]=ms.parterre.fountain.centre;Zi(a,h,e,R,D,ms.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const x0 of[-1,1])for(const A0 of[-1,1]){const d0=[P(x0*(E-1.15),A0*(L-1.25)),P(x0*.9,A0*(L-1.25)),P(x0*.9,A0*3.8),P(x0*(E-1.15),A0*1.6)];nc(a,n,h,e,d0,.32,.44,!0,.04,.14,.38);const[s0,Ot]=P(x0*(E-2),A0*(L-2.3));u.shrub(Mt(s0,zt(s0,Ot)-.1,Ot),x0*2+A0,.52,.55,1.68)}const[j,C]=ms.parterre.nwCorner.topiaryAt,F=zt(j,C);l0(n,Mt(j,F-.14,C),Mt(j,F+.55,C),.13,.1,8),l0(a,Mt(j,F+.42,C),Mt(j,F+1.38,C),.56,.54,12);for(let x0=0;x0<18;x0++){const A0=x0/18*Math.PI*2,d0=F+.48+x0%3*.32;Ac(n,h,e,Mt(j,d0,C),Mt(Math.cos(A0),.25,Math.sin(A0)).normalize(),.52,.22,.12,4,.12,.34)}const[K,J]=ms.parterre.nwCorner.yuccaAt;vr(n,h,e,K,J,.72);const at=.18;Pa(a,h,e,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,at,.12,.38,2),Pa(a,h,e,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,at,.12,.38,2);for(const x0 of vn.southEnd.plants){const[A0,d0]=x0.at;x0.kind==="norfolk_pine"?kf(n,a,h,e,A0,d0,13.5):x0.kind==="fan_palm"?Sa(c,s,h,e,A0,d0,x0.scale,at):x0.kind==="bird_of_paradise"?Aa(s,h,e,A0,d0,x0.scale*1.12,at):dn(c,s,h,e,A0,d0,9.2*x0.scale,16,zt(A0,d0)+at)}Aa(s,h,e,-47.4,32.2,1.18,at),Aa(s,h,e,-48.6,33.3,1.05,at),Sa(c,s,h,e,-49.7,33.6,.88,at),Sa(c,s,h,e,-55.4,34.6,.86,at),vr(n,h,e,-47,32.5,.78,at);const mt=ms.courtyard;pn(n,h,e,mt.shadeTree.at[0],mt.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),dn(c,s,h,e,mt.officePalm.at[0],mt.officePalm.at[1],10.6,16);for(const x0 of mt.southPalms)Sa(c,s,h,e,x0.at[0],x0.at[1],x0.scale);const[Dt,$t]=So.binYard.front,Ct=$t[0]-Dt[0],Jt=$t[1]-Dt[1],f0=Math.hypot(Ct,Jt)||1,r0=Ct/f0,H0=Jt/f0,m0=-.8547,ee=.5191,pe=(x0,A0)=>[Dt[0]+r0*x0+m0*A0,Dt[1]+H0*x0+ee*A0],Et=zt((Dt[0]+$t[0])*.5,(Dt[1]+$t[1])*.5),Vt=Et+2.72;for(const[x0,A0]of[[3.75,.34],[10.4,-.32]]){const[d0,s0]=pe(x0,A0),[Ot,Kt]=pe(x0+.15,A0*.6),[it,wt]=pe(x0+.3,.02),kt=Mt(d0,zt(d0,s0)-.16,s0),At=Mt(Ot,Et+1.35,Kt),Gt=Mt(it,Vt+.12,wt);Zo(n,[kt,At,Gt],[.09,.068,.05],10,2)}{const[A0,d0]=pe(.25,.04);let s0=Mt(A0,Vt+.12,d0);for(let Ot=1;Ot<=12;Ot++){const Kt=gt(.25,13.85,Ot/12),[it,wt]=pe(Kt,.05+.08*Math.sin(Kt*1.1)),kt=Mt(it,Vt+.12+.07*Math.cos(Kt*1.4),wt);l0(n,s0,kt,.042,.034,6),s0=kt}}const T0=36;for(let x0=0;x0<T0;x0++){const A0=x0/(T0-1),d0=gt(.28,13.82,A0),[s0,Ot]=pe(d0,.1+.07*Math.sin(d0*1.35)),Kt=Math.exp(-Math.pow((d0-4.8)/2.6,2))*.14,it=.8+.15*Math.sin(d0*.85+.3)+.1*Math.cos(d0*1.95-.6)+Kt+v(e,-.05,.05),wt=Math.max(.62,Math.min(1.12,it)),kt=v(e,.44,.62);ka(a,s0+m0*.06,Vt+wt*.36,Ot+ee*.06,.34,wt*.42,.34,8,5);for(let Gt=0;Gt<32;Gt++){const It=Gt*2.39996+e()*.45,Ft=v(e,-.12,.96),o0=Math.cos(Ft),h0=Mt(Math.cos(It)*o0,Math.sin(Ft),Math.sin(It)*o0),N0=v(e,-.34,.34),M0=v(e,-.32,kt*.82),yt=v(e,.02,wt*.92),qt=Mt(s0+r0*N0+m0*M0,Vt+yt,Ot+H0*N0+ee*M0),Bt=Gt%6===0,u0=Bt?v(e,.12,.17):v(e,.14,.2);mo(h,qt,h0,u0,u0*v(e,.62,.78),v(e,-1.3,1.3),u0*.13,Bt?v(e,1.06,1.44):v(e,.22,.62))}const At=.44+.08*Math.sin(d0*1.4+.9)+v(e,-.05,.06);for(let Gt=0;Gt<16;Gt++){const It=(Gt+v(e,.05,.95))/16,Ft=-It*At,o0=gt(.4,.16,It)+v(e,-.05,.07),h0=v(e,-.26,.26),N0=Mt(s0+r0*h0+m0*o0,Vt+.14+Ft,Ot+H0*h0+ee*o0),M0=Mt(m0*v(e,.32,.78)+r0*v(e,-.45,.45),v(e,-.96,-.22),ee*v(e,.32,.78)+H0*v(e,-.45,.45)),yt=Gt%6===1,qt=yt?v(e,.11,.16):v(e,.13,.19);mo(h,N0,M0,qt,qt*v(e,.6,.76),v(e,-1.1,1.1),qt*.13,yt?v(e,1.06,1.44):v(e,.22,.6))}for(let Gt=0;Gt<7;Gt++){const It=(Gt+.5)/7,Ft=Mt(s0-m0*v(e,.18,.36)+r0*v(e,-.22,.22),Vt+.14-It*.36,Ot-ee*v(e,.18,.36)+H0*v(e,-.22,.22)),o0=Mt(-m0*.55+r0*v(e,-.35,.35),v(e,-.75,.15),-ee*.55+H0*v(e,-.35,.35)),h0=Gt===0,N0=v(e,.13,.19);mo(h,Ft,o0,N0,N0*.68,v(e,-1,1),N0*.12,h0?v(e,1.08,1.42):v(e,.24,.56))}}const _0=So.binStoreDetails.front.shrub;nc(a,n,h,e,[pe(_0.from,.48),pe(_0.to,.48)],_0.depth,_0.height,!1,0,.12,.34);const Ut=So.binStoreDetails.front.planter,[y0,Y0]=pe(Ut.t,.375);u.shrub(Mt(y0,Et+.42,Y0),9.1,Ut.plantHeight,.42,1.24)}{const[m,p]=ls.barriers;t2(t,o,m.pivot,m.restPost,0),m.bollard&&Qi(t,o,m.bollard[0],m.bollard[1],.87),t2(t,o,p.pivot,p.restPost,68);const[l,r]=ks.lantern.at;Ji(t,o,l,r,3.55,.05);{const Ut=mn.frame.origin,y0=mn.frame.toward,Y0=We(Ut,[y0[0]-Ut[0],y0[1]-Ut[1]]),x0=(A0,d0)=>ft(Y0,A0,1.25);Pa(a,h,e,[x0(.85),x0(3.55),x0(6.2)],.54,.72,!1,.58,.14,.38,0)}{const Ut=ks.juanGrisMouth.planter,[y0,Y0]=Ut.at,x0=zt(y0,Y0);u.climber(Mt(y0,x0+Ut.height-.12,Y0),Mt(y0-.15,x0+1.05,Y0-.1),Mt(y0-.42,x0+1.78,Y0-.2),1.26);for(let A0=0;A0<26;A0++){const d0=A0/26,s0=Mt(y0-d0*.48+v(e,-.18,.18),x0+Ut.height+.16+d0*1.18,Y0-d0*.22+v(e,-.12,.18)),Ot=Mt(v(e,-.6,.6),v(e,-.35,.75),v(e,.2,.9)),Kt=A0%4===0,it=Kt?v(e,.11,.16):v(e,.12,.18);mo(h,s0,Ot,it,it*.68,v(e,-1.1,1.1),.02,Kt?v(e,1.06,1.44):v(e,.24,.58))}}{pn(n,h,e,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const Ut=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[y0,Y0]=ks.juanGrisMouth.plaque.face;for(let A0=0;A0+1<Ut.length;A0++){const d0=Ut[A0],s0=Ut[A0+1],Ot=4;for(let Kt=0;Kt<Ot;Kt++){const it=(Kt+.5)/Ot,wt=gt(d0[0],s0[0],it)-y0*.14,kt=gt(d0[1],s0[1],it)-Y0*.14,At=zt(wt,kt)+1.96;ka(a,wt,At+.18,kt,.28,.22,.28,7,4);for(let Gt=0;Gt<19;Gt++){const It=Gt%4===0,Ft=Mt(wt+v(e,-.35,.35)+y0*v(e,-.22,.28),At+v(e,-.22,.52),kt+v(e,-.35,.35)+Y0*v(e,-.22,.28)),o0=Mt(y0*v(e,-.2,.85)+v(e,-.4,.4),v(e,-.45,.85),Y0*v(e,-.2,.85)+v(e,-.4,.4)),h0=It?v(e,.12,.17):v(e,.13,.2);mo(h,Ft,o0,h0,h0*.7,v(e,-1.2,1.2),h0*.12,It?v(e,1.06,1.44):v(e,.22,.6))}}}const x0=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[A0,d0,s0]of x0)dn(c,s,h,e,A0,d0,s0,16);pn(n,h,e,-118.2,-66,4.9,2.2,.22,.56,.18,5),pn(n,h,e,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const d=.195,f=.22;for(const Ut of ks.planting){const[y0,Y0]=Ut.at;Ut.kind==="bird_of_paradise"?Aa(s,h,e,y0,Y0,Ut.scale,d):Ut.kind==="cycad"?Sa(c,s,h,e,y0,Y0,Ut.scale*.65,d):Ut.kind==="feathery_tree"?pn(n,h,e,y0,Y0,5.4*Ut.scale,2.3*Ut.scale,.32,.68,.17,4,zt(y0,Y0)+d):Ut.kind==="bougainvillea"&&u.shrub(Mt(y0,zt(y0,Y0)+f-.04,Y0),y0,1.2*Ut.scale,.85*Ut.scale,1.28)}{const Ut=u2.surfaces.find(A0=>A0.id==="picasso-entry-planter"),y0=(Ut==null?void 0:Ut.outline)??[],Y0=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],x0=o(t.base.bark);for(const[A0,d0,s0]of Y0){const Ot=zt(A0,d0)+f;ka(x0,A0,Ot+.02,d0,s0*.92,.075,s0*.92,8,4),ka(a,A0,Ot+s0*.32,d0,s0*.72,s0*.42,s0*.72,8,5);for(let Kt=0;Kt<22;Kt++){const it=Kt*2.39996+e()*.5,wt=s0*v(e,.1,.95),kt=Ot+v(e,.05,s0*.88),At=Mt(A0+Math.cos(it)*wt,kt,d0+Math.sin(it)*wt),Gt=Mt(Math.cos(it)*v(e,.35,.95),v(e,.25,.95),Math.sin(it)*v(e,.35,.95)),It=Kt%5===0,Ft=It?v(e,.09,.14):v(e,.11,.18);mo(h,At,Gt,Ft,Ft*.72,v(e,-1.1,1.1),.02,It?v(e,1.08,1.44):v(e,.16,.56))}}for(const[A0,d0]of y0){const s0=gt(A0,-112,.28),Ot=gt(d0,-64.3,.28);if(Math.hypot(s0- -111.8,Ot- -64.1)<.42)continue;const Kt=zt(s0,Ot)+f;for(let it=0;it<8;it++){const wt=it*2.39996+e()*.4,kt=Mt(s0+Math.cos(wt)*.14,Kt+v(e,.04,.18),Ot+Math.sin(wt)*.14),At=Mt(Math.cos(wt)*.7,v(e,.3,.9),Math.sin(wt)*.7),Gt=v(e,.1,.16);mo(h,kt,At,Gt,Gt*.7,v(e,-1,1),.018,it===0?v(e,1.1,1.42):v(e,.18,.54))}}}for(const Ut of E2)Af(t,o,Ut);const[i,w]=ls.southRow.points,b=We(i,[w[0]-i[0],w[1]-i[1]]),[x,z]=ft(b,6.35,2.05);qf(t,o,x,z,-b.cx,-b.cz);const[y,S]=ft(b,-1.55,1.85);Qi(t,o,y,S,.87);const[M,k]=ms.parterre.nwCorner.benchAt;If(t,o,M,k,-.85,.52);const[A,I]=ms.parterre.nwCorner.signAt;Tf(t,o,A,I,-.52,-.85);const[T,_]=So.binYard.front,P=_[0]-T[0],G=_[1]-T[1],E=Math.hypot(P,G)||1,L=P/E,R=G/E,D=So.frame.east,j=zt((T[0]+_[0])*.5,(T[1]+_[1])*.5)+.02,C=So.binStoreDetails.containers,[F,K,J]=C.size;for(let Ut=0;Ut<C.count;Ut++){const y0=gt(C.from,C.to,Ut/Math.max(1,C.count-1)),Y0=T[0]+L*y0+D[0]*C.inward,x0=T[1]+R*y0+D[1]*C.inward;ac(t.yellowBin,t,o,Y0,x0,L,R,F,K,J,j)}{const Ut=o(t.base.ironBlack),y0=o(t.base.ceramicWhite),Y0=So.binStoreDetails.inside.lantern,x0=-11.5+Y0.fromNorthWall,[A0,d0]=bo(x0,-.14),[s0,Ot]=bo(x0,-.14-Y0.out),Kt=Math.min(j+Y0.y,j+2.35);io(Ut,A0,d0,L,R,-.05,.05,-.02,.02,Kt-.34,Kt+.08),l0(Ut,Mt(A0,Kt,d0),Mt(s0,Kt,Ot),.018,.016,6),l0(Ut,Mt(A0,Kt-.3,d0),Mt(gt(A0,s0,.72),Kt,gt(d0,Ot,.72)),.013,.012,5),l0(Ut,Mt(s0,Kt,Ot),Mt(s0,Kt+.08,Ot),.04,.1,6),l0(y0,Mt(s0,Kt+.08,Ot),Mt(s0,Kt+.32,Ot),.1,.15,6),l0(Ut,Mt(s0,Kt+.32,Ot),Mt(s0,Kt+.48,Ot),.19,.02,6)}const at=[-34.24,9.81],X=[-5.33,43.75],nt=Math.hypot(X[0]-at[0],X[1]-at[1])||1,mt=(X[0]-at[0])/nt,Dt=(X[1]-at[1])/nt,$t=-Dt,Ct=mt,Jt=(Ut,y0)=>[at[0]+mt*Ut+$t*y0,at[1]+Dt*Ut+Ct*y0];for(const Ut of[17.4,19.3]){const[y0,Y0]=Jt(Ut,1.05);Ef(t,o,y0,Y0,$t,Ct)}const[f0,r0]=Jt(21.4,1);ac(t.disabledBlue,t,o,f0,r0,mt,Dt,1.32,1.04,1.44);const[H0,m0]=Jt(23.1,1);ac(t.yellowBin,t,o,H0,m0,mt,Dt,1.32,1.04,1.44);const[ee,pe,Et]=b1.containers.size,Vt=Math.atan2(49.6-48.9,-6.6- -8),T0=Math.cos(Vt),_0=Math.sin(Vt);for(const[Ut,y0]of b1.containers.centres)ac(t.greyBin,t,o,Ut,y0,T0,_0,ee,pe,Et);{const[Ut,y0]=Ir,Y0=zt(Ut,y0),x0=o(t.blueBollard),A0=o(t.base.ironBlack);Ec(A0,Ut,Y0,y0,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const d0=.78,s0=.136;Ec(x0,Ut,Y0,y0,[[s0,.015],[s0,d0*.36],[s0,d0*.52],[s0,d0*.64],[s0,d0*.8],[s0,d0-.048],[s0*.94,d0-.024],[s0*.72,d0-.008],[s0*.36,d0],[0,d0+.004]],20,1,d0);const Ot=Sn.eastTerrace.ring,Kt=Ot[3],it=Ot[4],wt=it[0]-Kt[0],kt=it[1]-Kt[1],At=Math.hypot(wt,kt)||1,Gt=wt/At,It=kt/At,Ft=-It,o0=Gt,h0=(zt(Kt[0],Kt[1])+zt(it[0],it[1]))*.5,N0=h0+3.6,M0=[.81,.84,.87,.9,.93,.955,.98];for(let n0=0;n0<M0.length;n0++){const t0=M0[n0],Zt=Kt[0]+wt*t0+Ft*1.45,v0=Kt[1]+kt*t0+o0*1.45,q0=Mt(Zt,N0+v(e,.05,.28),v0),b0=v(e,.85,1.55),V0=v(e,.25,.82),z0=v(e,-.4,.4),a0=Mt(Zt+Ft*b0*.52+Gt*z0*.5,q0.y-V0*.32,v0+o0*b0*.52+It*z0*.5),C0=Mt(Zt+Ft*b0+Gt*z0,Math.max(h0+2.65,q0.y-V0),v0+o0*b0+It*z0);Zo(n,[q0,a0,C0],[.016,.01,.005],6,2);for(let K0=0;K0<18;K0++){const ue=.16+.84*(K0/17),Se=ue<.5?q0.clone().lerp(a0,ue*2):a0.clone().lerp(C0,(ue-.5)*2),B0=K0%2===0?1:-1,Ht=Mt(Ft*v(e,.45,.9)+Gt*B0*v(e,.25,.72),v(e,-.75,.15),o0*v(e,.45,.9)+It*B0*v(e,.25,.72)),e0=v(e,.12,.19);mo(h,Se,Ht,e0,e0*v(e,.24,.34),v(e,-.9,.9),.014,v(e,.34,.68))}}{const n0=Kt[0]+wt*.68-Ft*2.8,t0=Kt[1]+kt*.68-o0*2.8;pn(n,h,e,n0,t0,7.6,2.5,.1,.34,.24,5)}const yt=zr.points,qt=yt[1],Bt=yt[2],u0=Bt[0]-qt[0],Nt=Bt[1]-qt[1],Qt=Math.hypot(u0,Nt)||1,L0=u0/Qt,ce=Nt/Qt,Me=ce,Wt=-L0,i0=1.95;for(let n0=0;n0<12;n0++){const t0=gt(.42,.94,n0/11),Zt=qt[0]+u0*t0-Me*.48,v0=qt[1]+Nt*t0-Wt*.48,b0=zt(Zt,v0)+i0,V0=v(e,.32,.86),z0=Mt(Zt+Me*.26,b0+V0*.55,v0+Wt*.26);l0(n,Mt(Zt,b0-.5,v0),z0,.022,.01,5);for(let a0=0;a0<14;a0++){const C0=a0*2.39996+e()*.5,K0=Mt(Zt+L0*v(e,-.35,.35)+Me*v(e,-.05,.42),b0+v(e,-.04,V0),v0+ce*v(e,-.35,.35)+Wt*v(e,-.05,.42)),ue=Mt(Me*v(e,.2,.85)+L0*Math.cos(C0)*.55,v(e,.15,.95),Wt*v(e,.2,.85)+ce*Math.cos(C0)*.55),Se=a0===0&&n0%2===0,B0=v(e,.11,.18);mo(h,K0,ue,B0,B0*v(e,.42,.64),v(e,-1,1),.018,Se?v(e,1.08,1.42):v(e,.18,.58))}}}}}function Gf(t,o){const e=new hs;e.name="X3";const n=xf(t),c=new Map;function s(a){let h=c.get(a);return h||(h=new Ae,c.set(a,h)),h}gf(n,s,o),uf(n,s),_f(n,s);for(const[a,h]of c){if(h.vertexCount===0)continue;const u=new _e(h.build(),a);u.receiveShadow=!0,u.castShadow=a!==o&&a!==n.asphalt&&a!==n.asphaltStripe&&a!==n.disabledBlue&&a!==n.laneConcrete&&a!==n.gravel&&a!==n.sea&&a!==n.castIronGrate&&a.name!=="x3-plaster-clean",u.name="X3-"+(a.name||"mesh"),e.add(u)}return e}function Df(t,o){const e=Xt(2446),n=o(t.bark),c=o(de({key:"e1-garden",params:{side:ts},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),s=Fc(e,.65,(l,r,d,f,i)=>l0(n,l,r,d,f,i),(l,r,d,f,i,w,b)=>{const x=new lt(-Math.sin(r),0,Math.cos(r)).multiplyScalar(f*.5),z=l.clone().add(new lt(Math.cos(r)*d,i-w,Math.sin(r)*d)),y=l.clone().lerp(z,.48);y.y+=w*.26,c.seed=b,c.quad(Je(l),Je(y.clone().add(x)),Je(z),Je(y.sub(x)))}),{pollardedTree:a,floweringShrub:h,lantern:u}=ha.furtherNorthLawn,g=Pe(a.s,a.o,Be+1.78);l0(n,Pe(a.s,a.o,Be),g,.21,.16,9);for(let l=0;l<7;l++){const r=Pe(a.s+.48*Math.cos(l*2.4),a.o+.46*Math.sin(l*2.4),Be+2.25+e()*.44);l0(n,g,r,.11,.064,8),s.shrub(r,l,.42,.21)}s.shrub(Pe(h.s,h.o,Be),h.s,h.height,h.radius,1.2);for(const l of[-1,1])s.climber(Pe(104.2+l*.83,-4.35,Be),Pe(104.2+l*.76,-4.38,1.43),Pe(104.2+l*1.63,-4.39,1.83),1.25);const m=o(t.ironGreen);l0(m,Pe(u.s,u.o,Be),Pe(u.s,u.o,u.height+Be),.048,.033,10),l0(m,Pe(u.s,u.o,u.height+Be),Pe(u.s,u.o,u.height+Be+.08),.09,.2,8),l0(o(t.ceramicWhite),Pe(u.s,u.o,u.height+Be+.08),Pe(u.s,u.o,u.height+Be+.35),.15,.21,8),l0(m,Pe(u.s,u.o,u.height+Be+.35),Pe(u.s,u.o,u.height+Be+.55),.26,.017,8);const p=o(t.timberGreen);for(const l of ha.candelabraCacti.items){const r=Pe(l.s,l.o,.88);l0(n,Pe(l.s,l.o,-.36),r,l.trunkRadius,l.trunkRadius*.68,9);for(let d=0;d<22;d++){const f=d*2.4,i=(.12+.32*e())*l.spread,w=l.s+Math.cos(f)*i,b=l.o+Math.sin(f)*i*.68,x=Pe(w,b,1.5+e()*.61),z=Pe(w,b,l.height-.9*e());l0(p,r,x,.105,.086,6),l0(p,x,z,.091,.045,6);const y=Pe(w+.19*Math.cos(f),b+.19*Math.sin(f),x.y+.35);l0(p,x,y,.071,.056,6),l0(p,y,Pe(w+.19*Math.cos(f),b+.19*Math.sin(f),z.y-.26),.055,.027,6)}}return s}function Wf(t,o){const e=new hs;e.name="E1";const n=new Map;function c(d){return n.has(d)||n.set(d,new Ae),n.get(d)}function s(d,f,i){const[w,b]=Xe(d,f);return[w,i,b]}function a(d,f,i,w,b,x,z,y=z){Qo(c(d),[s(f,w,z),s(f,b,z),s(i,b,y),s(i,w,y)],0,x)}const h=c(o),u=[[Ca,0],[Ca+.5,-.012],[90.8,-.012],[93.1,Be-.014],[Ua,Be-.014]];for(let d=1;d<u.length;d++){const[f,i]=u[d-1],[w,b]=u[d];h.quad(s(f,-6,0),s(f,-5,i),s(w,-5,b),s(w,-6,0)),h.quad(s(f,-5,i),s(f,2,i),s(w,2,b),s(w,-5,b)),h.quad(s(f,2,i),s(f,3,0),s(w,3,0),s(w,2,b))}a(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const g=fl();a(g,Ca,l1,-.95,.95,-.4,0),a(g,l1,z1,h1,.95,-.4,0,Be);for(const[d,f]of[l1,oa[1],oa[0]].entries()){const i=[oa[1],oa[0],z1][d],w=qa((f+i)/2,-.4);a(t.stucco,f,i,-.95,h1,-.4,w-.032);const b=d===2?i:i-.085;a(g,f,b,-.95,h1,w-.032,w),b<i&&a(t.junctionStone,b,i,-.95,h1,w-.032,w)}a(g,z1,96.6,-.95,.95,-.4,Be),a(g,94.6,96.6,-2,-.95,-.4,Be),a(g,96.6,Ua,-.95,.95,-.4,Be),a(t.lawn,96.6,110.75,-4.8,-.95,-.4,Be);const m=Xc.gardenWall;a(t.stucco,...Ea(m.s),-4.76,-4.54,-.4,Be+m.heightStart,Be+m.heightEnd),a(t.stucco,...Ea(m.s),-4.23,-4.07,-.4,Be+.15,Be+.38),a(t.stucco,Ca,78.2,1.25,1.45,-.4,1.85),a(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+qa(93,.6));for(const d of[83.5,90]){a(t.timberDark,d-.47,d+.47,1.2,1.26,0,1.89);for(let f=0;f<8;f++)a(t.timber,d-.45+f*.114,d-.344+f*.114,1.18,1.21,.02,1.86)}for(let d=0;d<24;d++){const f=m.door.s-.575+d*.048,i=w=>Math.sqrt(Math.max(0,w*w-(f+.024-m.door.s)**2));a(t.painted,f,f+.048,-4.55,-4.46,Be,Be+1.58+i(.58)),Math.abs(f+.024-m.door.s)<.46&&a(t.timberDark,f,f+.047,-4.47,-4.44,Be,Be+1.49+i(.46))}const p=Df(t,c);for(const d of d2.planters){const[f,i]=d.s;if(f<71||i>Ua)continue;const[w,b]=[...d.o].sort((y,S)=>y-S),x=y=>Math.max(qa(y,w),qa(y,b),qa(y,.5))+d.height,z=[f,l1,...oa.slice().reverse(),i].filter(y=>y>=f&&y<=i);for(let y=1;y<z.length;y++){const S=z[y-1],M=z[y];a(t.painted,S,M,w,b,-.4,x(S),x(M));const k=Math.min(.055,(b-w)*.2);a(t.soil,S+.025,M-.025,w+k,b-k,-.38,x(S)+.006,x(M)+.006);const A=d.height>.3||d.id==="cervantes-alberto-corner-bed";A&&d.coping!=="brick"&&a(t.foliageCore,S+.008,M-.008,w+.074,b-.074,Math.min(x(S),x(M)),x(S)+.89,x(M)+.89);const I=Math.ceil((M-S)/.5);for(let T=0;T<I;T++){const _=(T+.5)/I,P=S+(M-S)*_,G=Pe(P,(w+b)/2,x(S)*(1-_)+x(M)*_);p.shrub(G,P,d.coping==="brick"?.36:A?1.16:.44,Math.min(.315,(b-w)*.4),A?0:1.25)}}d.coping==="brick"&&a(t.terracotta,f,i,w-.015,w+.135,x(f),x(f)+.038)}const l=Xc.seatPillar;a(t.stucco,...Ea(l.s),-1.8,-.95,-.4,Be+l.seatHeight),a(t.stucco,...Ea(l.s),-1.8,-1.37,Be+l.seatHeight,Be+l.pillarHeight),a(t.stucco,118.56,119.29,-1.8,-1.37,Be+l.pillarHeight,Be+l.crestHeight),a(t.painted,119.4,119.426,-1.753,-1.412,Be+.54,Be+1.28),a(t.coping,119.426,119.431,-1.723,-1.442,Be+.57,Be+1.25),a(t.ceramicBlue,118.82,119.03,-1.37,-1.346,Be+1.15,Be+1.36);const r=Xc.brickSteps;for(let d=0;d<r.risers;d++){const f=-.95-d*.28,i=Be+r.totalRise*(d+1)/r.risers;a(t.painted,...Ea(r.s),f-.28,f,-.4,i-.036);for(let w=0;w<6;w++){const b=r.s[0]+w*.126;a(t.terracotta,b,b+.124,f-.28,f+.015,i-.036,i)}}a(t.terracotta,...Ea(r.s),-2.18,-1.79,-.4,Be+r.totalRise);for(const[d,f]of n){const i=new _e(f.build(),d);i.receiveShadow=!0,i.castShadow=d!==o,i.name="E1-"+d.name,e.add(i)}return e.add(Gf(t,o)),e}function Ea(t){return[t[0],t[1]]}function Lf({x0:t,x1:o,z0:e,z1:n}){const[c,s]=Xe(71.7,-6),[a,h]=Xe(123,-6),[u,g]=Xe(123,3),[m,p]=Xe(71.7,3),l=Math.min(n,Ko.z1),r=new Os([[t,-n],[t,-e],[-118,-e],[a,-h],[c,-s],[m,-p],[u,-g],[-84,-34],[-84,-l],[o,-l],[o,-n]].map(([d,f])=>new lo(d,f)));return new t3(r).rotateX(-Math.PI/2)}function jf(t){const o=new hs;o.name="D2";const e=de({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function c(b){return n.has(b)||n.set(b,new Ae),n.get(b)}function s(b,x,z=Dn(b)){const[y,S]=aa(b,x);return[y,z,S]}const a=[[-70,2],[-2,2],[...Gn(...Xe(2,-1.03))],[...Gn(...Xe(2,1.03))],[2,6.49],[44,6.49],[...Gn(...nn(0,-1))],[...Gn(...nn(0,1))],[...Gn(...nn(0,3.6))],[51,2],[105,2]];for(let b=1;b<a.length;b++){const[x,z]=a[b-1],[y,S]=a[b];c(e).quadUV(s(x,-2.4),s(y,-2.4),s(y,S),s(x,z),[x,-2.4],[y,-2.4],[y,S],[x,z]),c(t.stucco).quad(s(x,z),s(y,S),s(y,S,0),s(x,z,0))}function h(b,x,z,y,S,M,k){const[A,I]=aa((x+z)/2,(y+S)/2);c(b).obox(A,I,xc.ax,xc.az,z-x,S-y,M,k)}for(let b=-70;b<105;b++){const x=Dn(b);h(t.painted,b,b+1,-2.46,-2.19,0,x+.12),h(t.stucco,b,b+1,-2.65,-2.4,x+.1,x+.42),h(t.foliageCore,b,b+1,-3.8,-2.36+.035*Math.sin(b*2),x+.4,x+1.96+.05*Math.sin(b))}const u=Xt(2269),g=new Zr(new qs(1,1),t.foliageCore,352),m=new e3;for(let b=0;b<16;b++){const x=-64+b*11+u()*3,z=6+u()*5;h(t.bark,x-.17,x+.17,-5.78,-5.44,0,z);for(let y=0;y<22;y++){const S=y*2.4,[M,k]=aa(x+Math.min(2.4,y*.23)*Math.sin(S),-5.6+Math.min(2.4,y*.23)*Math.cos(S));m.position.set(M,z-1.6+u()*3.6,k),m.scale.set(1.1+u(),1.35+u()*1.7,1.1+u()),m.rotation.set(.22*u(),S,.33*u()),m.updateMatrix(),g.setMatrixAt(b*22+y,m.matrix)}}g.name="D2-west-screen",g.castShadow=g.receiveShadow=!0,o.add(g);for(const[b,x]of[[-160,-24],[50,180]])c(t.lawn).quad(s(b,-35,-.12),s(x,-35,-.12),s(x,48,-.12),s(b,48,-.12));for(const[b,x]of[[-70,-2],[51,105]])c(t.lawn).quad(s(b,2),s(x,2),s(x,6.5),s(b,6.5));for(const b of[-69,103])h(t.lawn,b-1,b+1,2,14,0,.78),h(t.foliageCore,b-1,b+1,2,14,.79,2.55);for(let b=2;b<44;b++){const x=Dn(b);if(h(t.painted,b,b+1,6.46,6.58,0,x+.1),b>=3&&b<40){const z=y=>Dn(y)-.23*Io((35.5-y)/16,0,1);Qo(c(t.lawn),[s(b,6.58,x+.04),s(b+1,6.58,Dn(b+1)+.04),s(b+1,9.1,z(b+1)),s(b,9.1,z(b))],0,0)}}for(const[b,x]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[z]=Gn(b,x),y=6.78,S=Dn(z);h(t.stucco,z-.14,z+.14,y-.14,y+.14,S-.04,S+.052);const M=(k,A,I,T)=>h(k,z-A,z+A,y-A,y+A,S+I,S+T);M(t.ironBlack,.1,0,.29),M(t.ironBlack,.049,.27,2.65),M(t.ironBlack,.17,2.65,2.72),M(t.lanternPane,.135,2.72,3.09);for(const k of[-.14,.14])for(const A of[-.14,.14])h(t.ironBlack,z+k-.013,z+k+.013,y+A-.013,y+A+.013,S+2.72,S+3.09);M(t.ironBlack,.2,3.09,3.15),M(t.ironBlack,.13,3.15,3.2)}for(const b of[-1,1]){const x=(A,I,T)=>{const[_,P]=Xe(A,I*b);return[_,T,P]},z=b<0?-2:2,y=x(2,1.08,.87),S=x(6.4,1.1,.94),M=s(z,6.49,.89),k=s(z,2,.87);if(b>0){const A=x(6.4,2.22,.938);Qo(c(t.lawn),[y,M,A,S],0,0)}else Qo(c(t.lawn),[k,y,S,M],0,0)}const[p,l]=An,r=c(X2());function d(b,x,z=G2(b,x)){const[y,S]=nn(b,x);return[y,z,S]}const f=c(t.painted),i=c(Z2()),w=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let b=1;b<w.length;b++){const x=w[b-1],z=w[b],y=bc(x),S=bc(z);if(r.quadUV(d(y,x),d(S,z),d(l,z),d(l,x),[y,x],[S,z],[l,z],[l,x]),z<=3.6){const M=(k,A)=>d(k,A,.88-.001*k);i.quad(M(Za,x),M(Za,z),M(S,z),b===1?M(S,z):M(y,x))}for(const[M,k]of[[y-.1,S-.1],[l,l]]){const A=(I,T)=>d(I,T,.93);f.quad(A(M,x),A(k,z),A(k+.1,z),A(M+.1,x)),f.quad(d(M,x,0),d(k,z,0),A(k,z),A(M,x)),f.quad(A(M+.1,x),A(k+.1,z),d(k+.1,z,0),d(M+.1,x,0)),b===1&&f.quad(d(M,x,0),A(M,x),A(M+.1,x),d(M+.1,x,0)),b===w.length-1&&f.quad(A(k,z),d(k,z,0),d(k+.1,z,0),A(k+.1,z))}}Qo(c(t.lawn),[d(0,5.3,.41),d(0,10,.41),d(2.9,10,.41),d(2.9,5.3,.41)],0,0),Qo(c(t.lawn),[d(0,3.6,.83),d(0,5.3,.83),d(p-.1,5.3,.83),d(p-.1,3.6,.83)],0,0),c(t.stucco).quad(d(p,5.3),d(p,5.3,0),d(l,5.3,0),d(l,5.3)),i.quad(d(0,3.6,.88),d(0,3.6,0),d(p-.1,3.6,0),d(p-.1,3.6,.88)),i.quad(d(0,1,0),d(0,3.6,0),d(0,3.6,.88),d(0,1,.88));for(const[b,x]of n){const z=new _e(x.build(),b);z.name="D2-"+b.name,z.receiveShadow=!0,z.castShadow=b!==e&&x!==r,o.add(z)}return o}function Rf(t,o,e,n){const c=t.outline,s=c.length;function a(b,x){return c.map(([z,y],S)=>{const M=c[(S+s-1)%s],k=c[(S+1)%s],[A,I]=zn(z-b*Math.sign(k[1]-M[1]),y+b*Math.sign(k[0]-M[0]));return[A,x,I]})}const h=t.height,u=t.wall,g=h-.052,m=a(.012,0),p=a(.012,h-.04),l=a(0,h-.04),r=a(0,h),d=a(u,h),f=a(u,g);function i(b,x,z){for(let y=0;y<s;y++){const S=(y+1)%s;b.quad(x[y],z[y],z[S],x[S])}}i(o,m,p),i(e,p,l),i(e,l,r),i(e,r,d),i(o,d,f);function w(b,x,z){const y=x.map(S=>b.vertex(S,[0,z,0],S[0],S[2]));for(const[S,M,k]of L1.triangulateShape(x.map(([A,,I])=>new lo(A,I)),[]))b.tri(y[S],y[z>0?k:M],y[z>0?M:k])}return w(n,f,1),w(o,m,-1),g}function Cf(t,o,e,n){const{width:c,bottom:s,height:a,projection:h,bars:u,mid:g,frame:m}=t;function p(f,i,w,b,x,z,y){const S=(M,k)=>{const[A,I]=ft(m,g+M,-k);return[A,y,I]};Qo(f,[S(i,x),S(i,b),S(w,b),S(w,x)],y-z)}const l=c/2,r=h,d=s+a;p(n,-l-.07,l+.07,0,r+.035,s-.055,s),p(o,-l,l,0,.038,s,d);for(const f of[-l,0,l])p(o,f-.025,f+.025,.038,.073,s,d);for(let f=s+.045;f<d-.05;f+=.088)for(const i of[-1,1]){const w=i*l/2;p(o,w-l/2+.028,w+l/2-.028,.038,.06,f,f+.078)}for(let f=0;f<u;f++){const i=-l+f*c/(u-1);p(e,i-.012,i+.012,r-.012,r+.012,s,d)}for(const f of[-1,1]){const i=f*l;p(e,i-.012,i+.012,r/2-.012,r/2+.012,s,d);for(const w of[s+.04,s+.48,d-.1])p(e,i-.016,i+.016,.065,r-.012,w,w+.03)}for(const f of[s+.04,s+.48,d-.1])p(e,-l-.025,l+.025,r+.012,r+.04,f,f+.03)}function Ff(t,o){const e=new hs;e.name="MP2";const n=new Map;function c(m){return n.has(m)||n.set(m,new Ae),n.get(m)}const s=new Ae,a=c("bark");function h(m,p,l,r,d,f,i){const w=new lt(Math.cos(p),0,Math.sin(p)),b=new lt(-w.z,0,w.x);s.seed=i;const x=(z,y)=>Je(m.clone().addScaledVector(w,l*z).addScaledVector(b,r*y).add(new lt(0,d*z-f*z*z-.26*r*Math.abs(y),0)));for(const z of[-1,1])s.quad(x(0,0),x(.48,0),x(.48,z),x(0,z*.03)),s.quad(x(.48,0),x(1,0),x(1,z*.035),x(.48,z))}for(const m of j3){const p=Rf(m,c("stucco"),c("coping"),c("soilMound")),l=m.planting;for(let r=0,d=l.along[0];d<=l.along[1]+1e-6;d+=l.spacing,r++){const f=Xt(wn(m.id+"-"+r)),[i,w]=zn(d,l.across),b=new lt(i,p-.009,w);if(l.kind==="mixed"&&r%2)for(let x=0;x<30;x++)h(b,x*2.4,.09+.16*f(),.012+.015*f(),.34+.37*f(),.075+.22*f(),.35+.35*f());else{const x=Fc(f,o,(y,S,M,k,A)=>l0(a,y,S,M,k,A),h),z=l.scale*(m.id==="south-lane-right-far-bed"&&r===0?.42:.68);x.shrub(b,f()*6.28,l.scale*l.heightScale*(.93+.16*f()),z)}}}for(const m of T2)Cf(m,c("timberDark"),c("ironBlack"),c("terracotta"));const u=de({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});u.side=ts;function g(m,p,l){const r=new _e(p.build(),l);r.name="MP2-"+m,r.castShadow=r.receiveShadow=!0,e.add(r)}g("leaves",s,u);for(const[m,p]of n)g(m,p,t[m]);return e.userData.dispose=()=>{e.removeFromParent();for(const m of e.children)m instanceof _e&&m.geometry.dispose();u.dispose()},e}const Cr=.026,pl=46,Rn=pl*Cr/2;function Nf(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const n=e.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const c=new j1(e);c.colorSpace=Wc;const s=t1(c,new P0(.95,.94,.89),"W1-letters"),a=[],h=[],u=[];let g=13.21,m=0;for(const r of"CALLE DE MIGUEL"){if(r===" "){g-=.09;continue}n.fillText(r,(m+.5)*116,149,88),o("ironBlack",g-.04,g+.04,.97,.991,1.976,2.15);for(const[f,i]of[[0,1],[1,1],[0,0],[1,0]])a.push(...Je(Pe(g+(.5-f)*.079,.968,2.063+(i-.5)*.167))),h.push((m+f)*116/1536,i);const d=m*4;u.push(d,d+2,d+1,d+2,d+3,d+1),g-=.085,m++}const p=new No;p.setAttribute("position",new Ze(a,3)),p.setAttribute("uv",new Ze(h,2)),p.setAttribute("aSeed",new Ze(new Array(a.length/3).fill(0),1)),p.setIndex(u),p.computeVertexNormals(),s.side=ts;const l=new _e(p,s);l.name="W1-sign",l.receiveShadow=!0,t.add(l)}function Bf(t,o,e,n){const c=e("ironBlack"),s=e("ironGreen");function a(g,m,p,l){const r=l/2;o("lanternPane",g-r*.82,g+r*.82,m-r*.82,m+r*.82,p,p+l*1.32);for(const f of[-1,1])for(const i of[-1,1]){const w=Pe(g+f*r*.78,m+i*r*.78,p),b=Pe(g+f*r,m+i*r,p+l*1.35);l0(c,w,b,.01),l0(c,b,Pe(g,m,p+l*1.87),.018)}o("ironBlack",g-r*.86,g+r*.86,m-r*.86,m+r*.86,p-.014,p+.014),o("ironBlack",g-r*1.15,g+r*1.15,m-r*1.15,m+r*1.15,p+l*1.31,p+l*1.36);const d=(f,i,w)=>Je(Pe(g+(f===0||f===3?-i:i),m+(f<2?-i:i),p+l*w));for(let f=0;f<4;f++){const i=(f+1)%4;c.quad(d(i,r*1.15,1.36),d(f,r*1.15,1.36),d(f,.018,1.86),d(i,.018,1.86))}l0(c,Pe(g,m,p+l*1.72),Pe(g,m,p+l*2.07),.035,.012)}function h(g,m,p,l,r){const d=g-p/2,f=g+p/2;o("painted",d-.055,f+.055,m-.19,m+.08,l-.19,l),o("terracotta",d-.05,f+.05,m-.205,m+.12,l,l+.032),o("painted",d-.07,f+.07,m-.18,m+.08,r,r+.085),o("painted",d-.105,f+.105,m-.21,m+.04,r+.085,r+.14);const i=Math.round(p/.109);for(let w=0;w<=i;w++){const b=d+w*p/i;o("ironGreen",b-.009,b+.009,m-.169,m-.15,l+.03,r)}for(const w of[l+.08,l+.48,l+.56,r-.55,r-.47,r-.04]){o("ironGreen",d-.012,f+.012,m-.178,m-.153,w,w+.021);for(const b of[d,f])o("ironGreen",b-.011,b+.011,m-.16,m+.06,w,w+.021)}}n.forEach(({s:g,face:m,width:p,sill:l,head:r},d)=>{if(d)for(const i of[-1,1]){const w=g+i*p*.25;o("timberBench",w-p*.245,w+p*.245,m+.077,m+.122,l,r);for(const b of[-1,1]){const x=w+b*(p*.25-.032);o("timberDark",x-.029,x+.029,m+.047,m+.079,l,r)}for(let b=l+.09;b<r-.05;b+=.055)o("timberDark",w-p*.25+.061,w+p*.25-.061,m+.064,m+.08,b,b+.043)}if(!d){o("timberBench",g-.405,g+.405,m+.092,m+.122,l,r),o("timber",g-.322,g+.322,m+.07,m+.092,l+.092,r-.1),o("timberBench",g-.295,g+.295,m+.062,m+.07,l+.123,r-.128);for(const w of[-1,1]){const b=g+w*.37;o("timberDark",b-.036,b+.036,m+.035,m+.1,l,r)}for(let w=0;w<48;w++){const b=g-.48+w*.02;o("painted",b,b+.02,m-.064,m+.014,l-.15-.045*Math.sin(Math.PI*(w%12)/12),l)}o("terracotta",g-.5,g+.5,m-.052,m+.119,l-.044,l+.011);for(const w of[-1,1]){const b=g+w*(p/2+.055);o("painted",b-.055,b+.055,m-.047,m+.02,l-.14,r+.043)}const i=[[g-Rn,r]];for(let w=0;w<pl;w++){const b=w*Cr-Rn,x=g+((w+1)*Cr-Rn),z=2.59+.122*Math.cos(5.1*b);i.push([g+b,z],[x,z]),o("painted",g+b,x,.804,1.32,z-.006,z+.065),o("coping",g+b,x,.846,.99,z-.043,z-.005)}i.push([g+Rn,r]),Lr(e("stucco"),na,.985,1.26,i);return}o("stucco",g-p/2,g+p/2,m,m+.047,l,l+.49),o("stucco",g-p/2,g+p/2,m,m+.047,r-.23,r),o("terracotta",g-p/2,g+p/2,m-.02,m+.06,l+.49,l+.515),o("stucco",g-p/2-.035,g+p/2+.035,m-.148,m+.005,0,l-.19),o("painted",g-p/2-.05,g+p/2+.05,m-.175,m-.14,0,.756),h(g,m,p,l,r),o("timberDark",g-.48,g+.48,m-.011,m+.025,4.18,5.54),h(g,m,.96,4.18,5.54);const f=g+.99;o("ironBlack",f-.05,f+.05,m-.045,m+.02,2.42,2.86),l0(c,Pe(f,m,2.56),Pe(f,m-.45,2.56),.017);for(let i=0;i<22;i++){const w=b=>Pe(f,m-.22+.17*Math.cos(b),2.44+.12*Math.sin(b));l0(c,w(i*.237),w((i+1)*.237),.008)}for(const i of[.093,.303]){const w=b=>Pe(f,m-i+.072*Math.cos(b)*(1-b/10),2.485+.067*Math.sin(b)*(1-b/10));for(let b=0;b<20;b++)l0(c,w(.3*b),w(.3*(b+1)),.006)}a(f,m-.44,2.565,.225)}),Nf(t,o);for(const[g,m,p]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",g,m,p-.032,p,3.52,3.6),o("stucco",g,m,p-.12,1.93,6.23,6.36),o("coping",g,m,p-.19,p-.12,6.29,6.36);const l=Math.ceil((m-g)/.166);for(let r=0;r<l;r++){const d=g+(r+.5)*(m-g)/l;l0(e("roof"),Pe(d,p-.2,6.39),Pe(d,1.95,6.54),.083,.071,10)}}l0(e("painted"),Pe(19.63,1.046,.59),Pe(19.63,1.046,6.28),.044);for(const g of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,g,g+.029),l0(s,Pe(19.63,1.046,g),Pe(19.63,1.046,g+.029),.05,.05,10);for(let g=0;g<30;g++){const m=-1.93+g*.031,p=2.02+.14*Math.sin(g*Math.PI/30);o("stucco",8.84,9.16,m,m+.031,1.97,p),o("painted",8.8,9.2,m,m+.031,p-.01,p+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),l0(s,Pe(9.58,-1.88,1.05),Pe(9.58,-1.88,3.58),.057,.034,10),l0(s,Pe(9.58,-1.88,1.05),Pe(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let g=0;g<=30;g++){const m=-.905+g*.0314;o("steel",10.046,10.152,m,m+.006,.577,.581)}for(let g=0;g<3;g++)for(let m=0;m<2;m++)o("ironBlack",10.11+g*.06,10.14+g*.06,-1.26+.11*m,-1.17+.11*m,.578,.581);function u(g,m,p,l,r,d){const f=(b,x)=>Je(Pe(b,x,La(b)+d)),i=[f(m,l),f(m,r),f(p,r),f(p,l)];e(g).quad(i[0],i[1],i[2],i[3]);const w=d<=.005?d+.001:d-.0049;for(let b=0;b<4;b++){const x=i[b],z=i[(b+1)%4];e(g).quad([x[0],x[1]-w,x[2]],[z[0],z[1]-w,z[2]],z,x)}}u("ironBlack",8.51,8.89,-.514,-.124,.003),u("pot",8.52,8.88,-.503,-.137,.005);for(let g=0;g<19;g++)u("terracotta",8.535+.018*g,8.539+.018*g,-.49,-.15,.006);u("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[g,m,p,l]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const r=m-l/2,d=m+l/2,f=g-p/2,i=g+p/2;if(u("ironBlack",f,i,r,d,.003),u(g<15?"coping":"ironGreen",f+.012,i-.012,r+.012,d-.012,.005),g>15){for(let w=r+.025;w<d-.018;w+=.016)u("ironBlack",f+.018,i-.018,w,w+.005,.0065);if(g<29)for(let w=f+.025;w<i-.018;w+=.022)u("ironBlack",w,w+.004,r+.018,d-.018,.0075);for(const w of[-.019,.019])u("ironBlack",g-.01,g+.01,m+w-.015,m+w+.015,.009)}else u("ironBlack",g-.013,g+.013,m-.011,m+.011,.007)}}const e2=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Vf(t,o){const e=new hs;e.name="W1";const n=new Map;function c(d){return n.has(d)||n.set(d,new Ae),n.get(d)}const s=(d,f,i)=>{const[w,b]=d===jc?oi(f):Xe(d,f);return[w,i,b]},a=(d,f,i,w,b,x,z)=>{if(d==="coping"){Qo(c(d),[s(f,w,z),s(f,b,z),s(i,b,z),s(i,w,z)],z-x);return}const[y,S]=Xe((f+i)/2,(w+b)/2);x>0&&c(d).quad(s(f,w,x),s(i,w,x),s(i,b,x),s(f,b,x)),c(d).obox(y,S,na.ax,na.az,i-f,b-w,x,z)};function h(d,f,i,w=!0){const b=new _e(f.build(),i);b.name=d,b.receiveShadow=!0,b.castShadow=w,e.add(b)}const u=new Ae;for(let d=1;d<Ba.length;d++){const[f,i]=Ba[d-1],[w,b]=Ba[d],x=d===4?1.12:1.03;u.quad(s(f,-x,i),s(f,x,i),s(w,x,b),s(w,-x,b));for(const z of[-1,1]){if(z<0&&f===10.1)continue;const y=x*z,S=[s(f,y,0),s(w,y,0),s(w,y,b),s(f,y,i)];z<0&&S.reverse(),c("stucco").quad(S[0],S[1],S[2],S[3])}}const g=c("stucco");u.quad(s(10.1,-1.5,.57),s(10.1,-1.03,.57),s(11.5,-1.03,.57),s(11.5,-1.5,.57)),g.quad(s(11.5,-1.5,0),s(10.1,-1.5,0),s(10.1,-1.5,.57),s(11.5,-1.5,.57));function m(d,f,i,w){g.quad(s(d,f,0),s(d,i,0),s(d,i,w),s(d,f,w))}m(2,-1.03,1.03,.85),m(11.5,-1.12,-1.5,.57),m(11.5,1.03,1.12,.57),h("W1-paving",u,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const d of[-1,1]){const f=d<0?-1.08:.99,i=f+.09,w=c("painted"),b=La(2)+.023,x=La(6.4)+.023;w.quad(s(2,f,b),s(2,i,b),s(6.4,i,x),s(6.4,f,x));for(const[z,y,S]of[[2,6.4,i],[6.4,2,f]])w.quad(s(z,S,0),s(y,S,0),s(y,S,La(y)+.023),s(z,S,La(z)+.023));w.quad(s(2,f,0),s(2,i,0),s(2,i,b),s(2,f,b)),w.quad(s(6.4,i,0),s(6.4,f,0),s(6.4,f,x),s(6.4,i,x))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const p=(d,f,i,w)=>({left:Xe(d,f),right:Xe(d,i),base:0,top:w});_1(c("painted"),[p(11.5,-.99,-.91,.707),p(24.95,-.99,-.91,.707),p(25.78,-.878,-.758,.8)]),_1(c("soil"),[p(11.5,-1.9,-.94,.69),p(24.95,-1.9,-.94,.69),p(25.78,-1.9,-.82,.69),p(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function l(d,f,i,w){const{s:b,face:x,width:z,sill:y,head:S}=e2[d],M=b-z/2,k=b+z/2,A=d===0?1.26:1.91;d===0?Lr(c("stucco"),na,x,A,[[f,0],[i,0],[i,w],[b+Rn,w],[b+Rn,S],[k,S],[k,y],[M,y],[M,S],[b-Rn,S],[b-Rn,w],[f,w]]):Lr(c("stucco"),na,x,A,[[f,0],[i,0],[i,w],[f,w]],[[[M,y],[k,y],[k,S],[M,S]]]),a("timberDark",M,k,x+.12,x+.18,y,S),d&&a("painted",f,i,x-.05,x,0,.81)}l(0,11.52,15.42,2.49),l(1,15.42,19.72,6.26),l(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const r=new _e(new Fo(.48,1.05,Ln.soil,20),t.soilMound);r.name="W1-Musa-bed",r.position.set(Ln.x,Ln.soil/2,Ln.z),r.receiveShadow=!0,e.add(r),Bf(e,a,c,e2),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(d=>{var f;d instanceof _e&&(d.geometry.dispose(),(d.name.startsWith("banana-")||d.name==="W1-sign")&&((f=d.material.map)==null||f.dispose(),d.material.dispose()))})};for(const[d,f]of n)h("W1-"+d,f,t[d]);return e}const Qn=.051;function $f(t){const o=new hs;o.name="Eva-steps",o.position.set(Es.ox,0,Es.oz),o.rotation.y=Math.atan2(-Es.az,Es.ax);const e=new Ae,n=new Ae,[c,s]=$e.across;$e.risers.forEach((u,g)=>{const m=$e.risers[g+1]??$e.end,p=.5*(g+1)/$e.risers.length,l=p-Qn;e.box(u,0,c,m,l,s),n.box(u,l,c,u+Qn,p,s),n.quad([u+Qn,l,c],[u+Qn,p,c],[m,p,c],[m,l,c]),n.quad([m,l,s],[m,p,s],[u+Qn,p,s],[u+Qn,l,s]),n.quad([m,l,c],[m,p,c],[m,p,s],[m,l,s])});function a(u,g,m){const p=(f,i)=>e.vertex([f,i,u],[0,0,m],f,i),l=p(0,0),r=p(g,0),d=p(g,.5*g/$e.end);e.tri(l,m>0?r:d,m>0?d:r)}a(-.64,$e.end,-1),a(c,$e.risers[0],1);for(const[u,g]of[[-1.05,-.64],[s,1.05]])e.quad([$e.end,0,u],[$e.end,0,g],[$e.end,.5,g],[$e.end,.5,u]);const h=de({key:"eva-stone",surface:`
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
}`});for(const u of[new _e(e.build(),t.painted),new _e(n.build(),h)])u.name=u.material===h?"Eva-stone":"Eva-risers",u.castShadow=u.receiveShadow=!0,o.add(u);return o}const Ic=Sr.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),Uf="elena-south-lawn-west-wall",ta=(t,o)=>We(t,[o[0]-t[0],o[1]-t[1]]),dc=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function qn(t){return(o,e,n,c,s,a,h)=>{const[u,g]=ft(t,(e+n)/2,(c+s)/2);o.obox(u,g,t.ax,t.az,Math.abs(n-e),Math.abs(s-c),a,h)}}function gr(t,o,e,n){for(let c=1;c<o.length;c++){const s=o[c-1],a=o[c];qn(ta(s,a))(t,-.012,dc(s,a)+.012,-e/2,e/2,0,n)}}function wr(t,o,e,n,c=!1,s=!1,a){const h=e/2,u=Math.min(.02,h*.68),g=o.map(([r,d])=>new lo(r,d)),m=[],p=(r,d,f=0)=>{const i=[];a!==void 0&&(f=Math.max(f,a-n));const w=(b,x,z,y)=>i.push(t.vertex([r.x-d.y*b,x>0?x+f:0,r.y+d.x*b],[-d.y*z,y,d.x*z],b,x));w(-h,0,-1,0);for(const b of[-1,1])for(let x=0;x<=5;x++){const z=(b<0?x:5-x)*Math.PI/10;w(b*(h-u+u*Math.cos(z)),n-u+u*Math.sin(z),b*Math.cos(z),Math.sin(z))}w(h,0,1,0),m.push(i)},l=g.length;g.forEach((r,d)=>{const f=r.clone().sub(g[(d+l-1)%l]).normalize(),i=g[(d+1)%l].clone().sub(r).normalize();if(!c&&(d===0||d===l-1)){if(p(r,d===0?i:f,s&&d===0?Ce:0),s&&d===0){const y=O0(we,r.x,r.y)[0],S=i.x*we.ax+i.y*we.az;p(r.clone().addScaledVector(i,(Jo-y)/S),i,Ce)}return}const w=Math.atan2(f.cross(i),f.dot(i));if(Math.abs(w)<.001){p(r,i);return}const b=h+.006,x=r.clone().addScaledVector(f,-b*Math.tan(Math.abs(w)/2)),z=x.clone().addScaledVector(new lo(-f.y,f.x),Math.sign(w)*b);for(let y=0;y<=10;y++){const S=w*y/10,M=x.clone().rotateAround(z,S),k=s&&d===1?Ce*O0(we,M.x,M.y)[0]/Jo:0;p(M,new lo(Math.cos(f.angle()+S),Math.sin(f.angle()+S)),k)}}),c&&m.push(m[0]);for(let r=1;r<m.length;r++){const d=m[r-1],f=m[r];for(let i=1;i<d.length;i++)t.tri(d[i-1],d[i],f[i]),t.tri(d[i-1],f[i],f[i-1])}if(!c)for(const r of[m[0].slice().reverse(),m[m.length-1]]){const d=r.map(w=>t.pos.slice(w*3,w*3+3)),f=new lt().subVectors(new lt(...d[1]),new lt(...d[0])).cross(new lt().subVectors(new lt(...d[d.length-1]),new lt(...d[0]))).normalize(),i=d.map(w=>t.vertex(w,[f.x,f.y,f.z],0,w[1]));for(let w=2;w<i.length;w++)t.tri(i[0],i[w-1],i[w])}}function ul(t){const o=no.steps[0],e=.14,[n,c]=O0(t,...ft(we,0,.85)),s=o.width/2+e/2,a=o.front+e/2;return{width:e,end:n,far:c,near:a,bend:s,shoulder:n-e,start:s+.15}}function Of(t){const{s:o,o:e}=xn.lamp,n=(s,a)=>ft(Po,o+s,e+a),c=(s,a,h=16,u=[0,0])=>{const g=a.map(([p,l])=>Array.from({length:h},(r,d)=>{const f=.081+(p-2.802)*.045/.333,i=(d+.5)*2*Math.PI/h,w=h===4?Math.SQRT2:1,[b,x]=n(l*w*Math.cos(i)+u[0]*f,l*w*Math.sin(i)+u[1]*f);return[b,p,x]})),m=(p,l)=>s.horizontal(g[p].map(([r,,d])=>[r,d]),a[p][0],l);m(0,!1);for(let p=1;p<g.length;p++)for(let l=0;l<h;l++){const r=(l+1)%h;s.quad(g[p-1][l],g[p][l],g[p][r],g[p-1][r])}m(g.length-1,!0)};c(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),c(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),c(t.glass,[[2.802,.081],[3.135,.126]],4);for(const s of[-1,1])for(const a of[-1,1])c(t.ironB,[[2.797,.008],[3.14,.009]],4,[s,a]);c(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),c(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function Hf(t,o,e,n,c){const s=new Ae;for(const Et of Ic)s.horizontal(Et,.098);const a=new _e(s.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);const h=new Ae;for(const Et of Sr.borders){const Vt=Et.id==="cervantes-elena-lawn-1-curb",T0=Vt?[Ic[0][3],...Et.points]:Et.points;wr(h,T0,.106,.145,!1,Vt)}const u=Sr.regions.find(Et=>Et.id==="cervantes-lawn-door-path");t.terra.horizontal(u.ring,.006);for(const Et of Bn.planters)wr(h,Et.ring,Et.wall,Et.height,!0);const g=We(no.origin,no.along),{width:m,far:p,near:l,bend:r,shoulder:d,start:f}=ul(g),i=.235,w=(no.bed.height-i)*Jo/Ce,b=[ft(we,5.02,.85),ft(we,w,.85),ft(g,d,p),ft(g,f,l),ft(g,r,l),ft(g,r,no.steps[0].back)];wr(h,b,m,i,!1,!0,no.bed.height);const x=new _e(h.build(),o.lawnLime);x.name="elena-lawn-lime",x.receiveShadow=x.castShadow=!0,e.add(x);const z=(Et,Vt,T0,_0,Ut)=>{const y0=qn(Et),Y0=Vt-T0/2,x0=Vt+T0/2,A0=Math.sign(Ut);for(let d0=0;d0<10;d0++){const s0=Y0+T0*d0/10;y0(t.timberDark,s0,s0+T0/10-.004,Ut,Ut+A0*.033,.07,_0)}for(const d0 of[Y0-.09,x0])y0(t.painted,d0,d0+.09,Ut,Ut+A0*.085,0,_0+.12);y0(t.painted,Y0-.1,x0+.1,Ut,Ut+A0*.12,_0,_0+.12),y0(t.terra,Y0-.04,x0+.04,Ut,Ut+A0*.2,0,.1),y0(t.ironB,x0-.17,x0-.08,Ut+A0*.03,Ut+A0*.094,1,1.046)};for(const Et of A1.walls.filter(Vt=>Vt.id.startsWith("elena-south-")))for(let Vt=1;Vt<Et.points.length;Vt++){const T0=Et.points[Vt-1],_0=Et.points[Vt],Ut=ta(T0,_0),y0=dc(T0,_0),Y0=Et.thickness/2,x0=qn(Ut),A0=Et.id==="elena-south-mouth-patio-wall"&&Vt===1,d0=A0?.765:0,s0=A0?.142:0;if(A0&&x0(t.painted,0,y0,-Y0,Y0,0,s0),x0(t.painted,d0,y0,-Y0,Y0,s0,Et.height),x0(t.painted,d0-.025,y0+.025,-Y0-.03,Y0+.03,Et.height,Et.height+.065),A0){const Ot=Y0+.03;t.painted.horizontal([ft(Ut,d0-.025,-Ot),ft(Ut,y0+.025,-Ot),ft(Ut,y0+.025,Ot),ft(Ut,d0-.025,Ot)],Et.height,!1)}for(const Ot of Et.doors){const[Kt]=O0(Ut,Ot.at[0],Ot.at[1]);Kt>0&&Kt<y0&&z(Ut,Kt,Ot.width,Ot.height,-Y0)}for(const Ot of xn.climbers.filter(Kt=>Kt.wall===Et.id&&Kt.segment===Vt-1)){const Kt=Ot.side==="west"?1:-1;c.push({p:ft(Ut,Ot.from,Kt*Y0),q:ft(Ut,Ot.to,Kt*Y0),n:[Kt*Ut.cx,Kt*Ut.cz],top:Ot.height+.24,base:Ot.height*.46})}if(Et.id===Uf&&Vt===1){const Ot=xn.sign;[...Ot.plaques].reverse().forEach((Kt,it)=>{const[wt,kt]=ft(Ut,Ot.from+Ot.plaqueWidth/2+it*(Ot.plaqueWidth+Ot.gap),-Y0);n.push({x:wt,z:kt,y:Ot.y,nx:-Ut.cx,nz:-Ut.cz,text:Kt,w:Ot.plaqueWidth,h:Ot.plaqueHeight,darkTiles:!0})})}}for(const Et of xn.facade){const Vt=qn(ta(Et.face[0],Et.face[1]));for(const T0 of Et.boxes)Vt(t.painted,T0.along[0],T0.along[1],-T0.out[1],-T0.out[0],T0.y[0],T0.y[1])}const y=Bn.planters.find(Et=>Et.id==="elena-south-east-bed-mouth");t.coir.horizontal(y.ring,.108),Of(t);const{wall:S,pergola:M,steps:k}=Ys,[A,I]=S.points,T=ta(A,I);gr(t.painted,S.points,S.thickness,S.height),gr(t.painted,S.points,S.thickness+.05,.14),z(T,S.door.along,S.door.width,S.door.height,S.thickness/2);const[_,P]=M.points,G=ta(_,P),E=dc(_,P),L=qn(G),R=M.depth/2,D=M.width/2;for(const Et of[0,E])L(t.ironG,Et-D/2,Et+D/2,-.05,.05,0,M.height),L(t.ironG,Et-D,Et+D,-.08,.08,0,.18),L(t.painted,Et-D,Et+D,-R,R,M.height-.1,M.height+.04);const j=new Os;j.moveTo(-.1,0),j.quadraticCurveTo(E/2,.36,E+.1,0),j.lineTo(E+.1,.13),j.quadraticCurveTo(E/2,.49,-.1,.13),j.closePath();const C=new Qs(j,{depth:.094,bevelEnabled:!1,curveSegments:24});C.rotateY(-Math.atan2(G.az,G.ax));for(const Et of[-R,0,R-.094]){const Vt=new _e(C,o.painted),[T0,_0]=ft(G,0,Et);Vt.position.set(T0,M.height,_0),Vt.castShadow=Vt.receiveShadow=!0,e.add(Vt)}for(let Et=0;Et<=12;Et++){const Vt=Et/12,T0=M.height+.105+.18*(1-(2*Vt-1)**2);L(t.timberDark,Vt*E-.022,Vt*E+.022,-R-.06,R+.06,T0,T0+.05)}const F=Da.planter,K=Fr;gr(t.painted,[...K,K[0]],F.wall,F.height),t.coir.horizontal(K,F.height-.025);const J=qn(F1);J(t.painted,0,k.risers[0],-.41,.41,-.04,.005),k.risers.forEach((Et,Vt)=>{const T0=k.risers[Vt+1]??k.end,_0=gn*(Vt+1)/k.count;J(t.painted,Et,T0,-.41,.41,0,_0),J(t.terra,Et+.065,T0,-.39,.39,_0,_0+.004)});const at=qn(Es),X=hn.gatewayAlong,nt=hn.opening/2,mt=.51+hn.height;for(const Et of[-1,1]){at(t.painted,X-.15,X+.15,Et*nt,Et*(nt+hn.pierWidth),0,mt);for(let Vt=0;Vt<=9;Vt++){const T0=X-.95+Vt*.09;at(t.ironG,T0-.01,T0+.01,Et*.816,Et*.842,.54,mt-.08)}for(const Vt of[.54,.73,1.52,mt-.3,mt-.1])at(t.ironG,X-.97,X-.12,Et*.807,Et*.85,Vt,Vt+.03)}at(t.painted,X-.15,X+.15,-nt-hn.pierWidth,nt+hn.pierWidth,mt,mt+hn.headHeight),at(t.painted,X-.2,X+.2,-nt-.33,nt+.33,mt+hn.headHeight,mt+hn.headHeight+.07);const Dt=Da.gateway,[$t,Ct]=Dt.points,Jt=ta($t,Ct),f0=qn(Jt),r0=ta(Da.lane.from,Da.lane.to),H0=-O0(r0,...$t)[1]/(Jt.ax*r0.cx+Jt.az*r0.cz),[m0,ee]=Dt.opening.map(Et=>H0+Et),pe=Dt.pier;f0(t.painted,0,m0,-.125,.125,0,Dt.height),f0(t.painted,ee,dc($t,Ct),-.125,.125,0,Dt.height);for(const Et of[m0-pe.width,ee])f0(t.painted,Et,Et+pe.width,-.37/2,pe.depth/2,0,pe.height);f0(t.painted,m0,ee,-.125,.125,Dt.height,pe.height),f0(t.painted,m0-.46,ee+.46,-.23,.23,pe.height,pe.height+.1);for(let Et=0;Et<14;Et++)f0(t.ironB,ee-.042,ee,.11+Et*.106,.126+Et*.106,.05,1.95);for(const Et of[.05,.88,1.92])f0(t.ironB,ee-.046,ee,.11,1.51,Et,Et+.04)}const Fr=[...Da.planter.ring,...Ys.cap.ring.slice(1,-1).reverse()],ml=(an-.12-1.72)/(se-.05);function Yf(t){const o=se+.3,e=se+Xa+.12,n=va/2+.04;for(const{side:c,bays:s}of Ja){const a=(h,u,g,m,p,l,r)=>{const[d,f]=ft(E0,(u+g)/2,c*(m+p)/2);h.obox(d,f,E0.ax,E0.az,g-u,p-m,l,r),l>0&&h.horizontal(Ve(E0,u,g,c*m,c*p),l,!1)};for(const h of s)a(t.stucco,h-n-.005,h+n+.005,o-.005,e+.005,an-.005,5.8),a(t.stucco,h-n-.005,h+n+.005,e-.06,e+.005,0,an);if(a(t.stucco,.003,1.02,o-.005,se+1.005,an-.005,5.76),c>0){const h=(p,l,r,d,f)=>{const i=z=>[ft(E0,p-z,r-z),ft(E0,l+z,r-z),ft(E0,l+z,d+z),ft(E0,p-.012-z,d+z),ft(E0,p-.012-z,1.622),ft(E0,p-z,1.622)];let[w,b]=f[0],x=i(b);w>0&&t.painted.horizontal(x,w,!1);for(const[z,y]of f.slice(1)){const S=i(y);for(let M=0;M<x.length;M++){const k=(M+1)%x.length,[A,I]=x[M],[T,_]=x[k],[P,G]=S[k],[E,L]=S[M];t.painted.quad([T,w,_],[A,w,I],[E,z,L],[P,z,G])}w=z,x=S}t.painted.horizontal(x,w)};h(-.309,.035,se-.115,o+.018,[[0,0],[.89,0],[.898,.008],[.918,.008],[.936,-.007]]),h(-.321,.025,se-.086,o+.011,[[1.681,0],[1.689,0],[1.697,.011],[1.728,.011],[1.734,.005]]);const u=p=>{const l=Math.max(0,p)*Math.PI/56,r=Math.max(0,p-6)/10,d=-.308+.033*r,f=.018-.033*r,i=se-.07+.033*r,w=se+.076;return[[d,i],[f,i],[f,w],[d-.019,w],[d-.019,1.648],[d,1.648]].map(([b,x])=>{const[z,y]=ft(E0,b,x*Math.cos(l));return[z,p<0?.91:1.72+x*ml*Math.sin(l),y]})};let g=u(-1);const m=(p,l)=>{const[r,d,f,i,w,b]=p;l?(t.painted.quad(r,d,f,b),t.painted.quad(b,f,i,w)):(t.painted.quad(b,f,d,r),t.painted.quad(w,i,f,b))};m(g,!0);for(let p=0;p<=16;p++){const l=u(p);for(let r=0;r<l.length;r++){const d=(r+1)%l.length;t.painted.quad(g[d],g[r],l[r],l[d])}g=l}m(g,!1);continue}a(t.painted,-.32,.035,se-.115,o+.018,0,.74),a(t.painted,-.33,.048,se-.126,o+.028,.74,.776)}}class Mo{constructor(o,e,n=!0){j0(this,"mats",[]);j0(this,"cols",[]);this.geo=o,this.mat=e,this.cast=n}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new Zr(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}leafBatches(o,e,n){const c=[];if(e){const s=new Map;for(let a=0;a<this.mats.length;a++){const h=this.mats[a].elements,u=Math.floor(h[12]/e)+","+Math.floor(h[14]/e);let g=s.get(u);g||s.set(u,g=[]),g.push(a)}for(const a of s.values()){const h=this.geo.clone();h.setAttribute("aSeed",new n3(Float32Array.from(a,m=>m+1),1));const u=new Mo(h,this.mat,this.cast);for(const m of a)u.mats.push(this.mats[m]),u.cols.push(this.cols[m]);h.computeBoundingSphere(),h.boundingSphere.radius+=.06*Math.hypot(1,.6,1);const g=u.build(o);n&&Xf(g,n),c.push(g)}}else{const s=this.build(o);s&&c.push(s)}return c}}const o2=new vo,s2=new o3;function Xf(t,o){const e=t.geometry,n=e.index.count;e.setIndex([...e.index.array,...o]);const c=()=>e.setDrawRange(0,n);c(),t.onBeforeShadow=c,e.computeBoundingBox(),e.boundingBox.expandByScalar(.06),t.computeBoundingBox();const s=t.boundingBox.expandByScalar(.001),a=t.count;t.onAfterRender=()=>{t.count=a};const h=new lt;t.onBeforeRender=(u,g,m)=>{if(o2.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),s2.setFromProjectionMatrix(o2),!s2.intersectsBox(s)){t.count=0;return}const p=t.boundingSphere;h.setFromMatrixPosition(m.matrixWorld),h.distanceToSquared(p.center)>(p.radius+4.5)**2?e.setDrawRange(n,o.length):c()}}function cc(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],n=[],c=[];for(const[h,u]of o)e.push(h,u,-Math.abs(h)*.35),n.push(h/t+.5,u),c.push(0,0,1);const s=[];for(let h=1;h<o.length-1;h++)s.push(0,h,h+1);const a=new No;return a.setAttribute("position",new Ze(e,3)),a.setAttribute("normal",new Ze(c,3)),a.setAttribute("uv",new Ze(n,2)),a.setIndex(s),a.computeVertexNormals(),a}function xr(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],n=[],c=[];for(const[h,u]of e)n.push(h,u,-Math.abs(h)*o-u*u*.12),c.push(h/t+.5,u);const s=[];for(let h=1;h<e.length-1;h++)s.push(0,h,h+1);const a=new No;return a.setAttribute("position",new Ze(n,3)),a.setAttribute("uv",new Ze(c,2)),a.setIndex(s),a.computeVertexNormals(),a}function Kf(){const t=[],o=[],e=[],n=[[.052,.69,.016],[.252,.79,.155],[.55,.84,.248],[.837,.71,.292],[1,.48,.257]];for(const[s,[a,h,u]]of n.entries())for(let g=0;g<=6;g++){const m=g/3-1,p=h*m+a*.19,l=a*(1-.15*m*m*a+.019*Math.sin(8*m)*a),r=u+a*(.066*m+.085*m*m+.033*Math.cos(9*m)*a);if(t.push(Math.cos(p)*l,r,Math.sin(p)*l),o.push(g/6,a),s&&g){const d=s*7+g;e.push(d-8,d-7,d,d-8,d,d-1)}}const c=new No;return c.setAttribute("position",new Ze(t,3)),c.setAttribute("uv",new Ze(o,2)),c.setIndex(e),c.computeVertexNormals(),c}function br(t=3){const o=[],e=[],n=[];for(let s=0;s<t;s++){const a=s/t*Math.PI*2,h=o.length/3,u=[[0,0,0]];for(let g=0;g<=6;g++){const m=(g/6-.5)*1.6,p=1-Math.abs(m)*.3,l=a+m*.55;u.push([Math.cos(l)*p,Math.sin(l)*p,.25+Math.abs(m)*.1])}for(const g of u)o.push(g[0],g[2],g[1]),e.push(.5+g[0]*.5,.5+g[1]*.5);for(let g=1;g<u.length-1;g++)n.push(h,h+g,h+g+1)}const c=new No;return c.setAttribute("position",new Ze(o,3)),c.setAttribute("uv",new Ze(e,2)),c.setIndex(n),c.computeVertexNormals(),c}function Zf(t=22,o=.75){const e=[],n=[],c=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),c.push(a,a+1,a+2,a,a+2,a+3);for(let u=0;u<t;u++){const g=(u/(t-1)-.5)*Math.PI*.892,m=Math.sin(g),p=Math.cos(g),l=o*(.94+.06*Math.cos(8.4*u)-.08*Math.abs(m)),r=e.length/3,d=i=>-i*i*(.14+.04*Math.sin(4*u))*(.6+Math.abs(g)),f=4;for(let i=0;i<=f;i++){const w=i/f,b=w*l,x=[.002,.011,.025,.026,.002][i],z=m*b,y=.55+p*b,S=d(w)+Math.abs(m)*.05*w;e.push(z-p*x,y+m*x,S,z,y,S+x*.52,z+p*x,y-m*x,S-x*.15),n.push(0,w,.5,w,1,w)}for(let i=0;i<f;i++)for(let w=0;w<2;w++){const b=r+i*3+w;c.push(b,b+1,b+4,b,b+4,b+3)}}const h=new No;return h.setAttribute("position",new Ze(e,3)),h.setAttribute("uv",new Ze(n,2)),h.setIndex(c),h.computeVertexNormals(),h}function Jf(t=2.6,o=34){const e=[],n=[],c=[],s=g=>new lt(0,t*(.42*Math.sin(g*Math.PI*.62)-.3*g*g),-g*t),a=g=>s(Math.min(1,g+.01)).sub(s(Math.max(0,g-.01))).normalize();{const m=e.length/3;for(let p=0;p<=14;p++){const l=p/14,r=s(l),d=.035*(1-l*.8);e.push(r.x-d,r.y+.01,r.z,r.x+d,r.y+.01,r.z),n.push(.45,l,.55,l)}for(let p=0;p<14;p++){const l=m+p*2;c.push(l,l+1,l+3,l,l+3,l+2)}}const h=new lt(0,1,0);for(let g=0;g<o;g++){const m=.1+g/o*.88,p=s(m),l=a(m);for(const r of[-1,1]){const d=(.7*Math.sin(Math.min(1,m*1.05+.08)*Math.PI)+.14)*(.9+.2*((g*7+(r>0?3:0))%5)/5),f=new lt(r*.78,.3-m*.35,0).addScaledVector(l,.5).normalize(),i=e.length/3,w=3;for(let b=0;b<=w;b++){const x=b/w,z=p.clone().addScaledVector(f,d*x).addScaledVector(h,-.22*d*x*x),y=.042*(1-x*.75);e.push(z.x-l.x*y,z.y-l.y*y,z.z-l.z*y,z.x+l.x*y,z.y+l.y*y+.004,z.z+l.z*y),n.push(0,x,1,x)}for(let b=0;b<w;b++){const x=i+b*2;c.push(x,x+1,x+3,x,x+3,x+2)}}}const u=new No;return u.setAttribute("position",new Ze(e,3)),u.setAttribute("uv",new Ze(n,2)),u.setIndex(c),u.computeVertexNormals(),u}const Ao=new vo,$s=new sn,Cs=new x2,ps=new lt,Uo=new lt;function I0(t,o,e,n,c,s,a,h,u){Cs.set(c,s,a,"YXZ"),$s.setFromEuler(Cs),ps.set(o,e,n),Uo.set(h,h,h),Ao.compose(ps,$s,Uo),t.add(Ao,u)}function he(t,o=0){return o===1?new P0(v(t,.04,.075),v(t,.12,.2),v(t,.03,.055)):o===2?new P0(v(t,.09,.15),v(t,.18,.27),v(t,.045,.08)):new P0(v(t,.05,.11),v(t,.15,.27),v(t,.03,.065))}function ds(t){return new P0(v(t,.55,.78),v(t,.015,.05),v(t,.2,.36))}function Qf(t,o,e,n,c=[]){var vi;const s=new hs;s.name="foliage";const a=Xt(20261212),h=new Mo(cc(),t.leaves),u=new Mo(cc(.55),t.leaves),g=new Mo(cc(.7),t.leaves),m=new Mo(br(3),t.bracts),p=new Mo(br(5),t.bracts,!1),l=new Mo(Zf(),t.fronds),r=new Mo(Jf(),t.fronds),d=new Mo(xr(.16),t.fronds),f=new Mo(xr(.05,.2),t.leaves,!1),i=[],w=[],b=new Mo(br(3),t.bracts,!1),x=new Mo(cc(.5),t.bark,!1),z=new Mo(xr(.035,.15),t.leaves,!0),y=Xt(4242),S=new Ae,M=[],k=[],A=[],I=[],T=[],_=[],P=Math.max(.3,e),G=P===.5;if(G)for(const q of[t.fronds,t.bark,t.coir])q.defines={...q.defines,GATE_PLANT_AO:1};const E=(q,W,$,B,N,Q,V,H,Y=M)=>{const U=Math.hypot(B-q,N-W,Q-$),ct=new Fo(H,V,U,7,1,!0);ct.translate(0,U/2,0);const rt=new lt(B-q,N-W,Q-$).normalize();ct.applyQuaternion(new sn().setFromUnitVectors(new lt(0,1,0),rt)),ct.translate(q,W,$),Y.push(ct)},L=(q,W)=>.055*Math.sin(18*q.x+13*q.y+22*q.z+W),R=(q,W,$,B,N)=>{const Q=new qs(B,B>.3?2:1),V=Q.getAttribute("position");for(let H=0;H<V.count;H++){const Y=new lt().fromBufferAttribute(V,H),U=1+L(Y,q);V.setXYZ(H,Y.x*U,Y.y*U*N,Y.z*U)}Q.translate(q,W,$),i.push(Q)},D=(q,W,$,B,N,Q,V=h,H=.09,Y,U=a)=>{R(q,W,$,B*.94,.85);const ct=Math.round(N*P);for(let rt=0;rt<ct;rt++){const et=U()*2-1,Z=U()*Math.PI*2,st=B*(.79+.14*Math.cbrt(U())),O=Math.sqrt(1-et*et)*Math.cos(Z),tt=Math.sqrt(1-et*et)*Math.sin(Z),ot=q+O*st,ht=W+et*st*.85,ut=$+tt*st;if(!(ht<.02))if(Y&&U()<Y.frac)I0(Y.sc,ot,ht,ut,U()*6,U()*6,U()*6,Y.size*v(U,.7,1.3),Y.col());else{const dt=Math.atan2(O,tt);I0(V,ot,ht,ut,Math.acos(Math.max(-1,Math.min(1,et)))+v(U,-.5,.5),dt+v(U,-.6,.6),v(U,-.6,.6),H*v(U,.75,1.25),he(U,Q))}}};for(const q of c){const W=q.hall||q.retired?Co([h.mats,h.cols,p.mats,p.cols,i]):void 0;D(q.x,q.y,q.z,q.r,Math.round(q.n*1.6),1,h,.092,q.flower==="red"?{col:()=>new P0(.72,v(a,.01,.05),.03),frac:.14,sc:p,size:.032}:void 0),W==null||W()}const j=Xt(2520),C=q=>{const W=q<0,$=Xt(W?25202519:26902520),B=(et,Z,st)=>{const[O,tt]=ft(E0,8.25+et,q+Z);return new lt(O,U0+st,tt)},N=(et,Z,st)=>(E(et.x,et.y,et.z,Z.x,Z.y,Z.z,st,st*.58),Z),Q=[],V=W?[[-.105,-.271,1.18],[.13,-.2,.976],[-.126,-.1,1.248],[.15,.006,1.116],[-.093,.186,1.275],[.117,.275,.982],[-.142,.163,.81],[-.103,-.113,.769]]:[[.121,-.234,1.076],[-.125,-.262,.88],[.05,-.098,.822],[-.13,-.095,1.129],[.14,.044,1.165],[-.104,.15,1.198],[-.06,.296,1.187],[.084,.24,.866]];for(const[et,Z,st]of V){const O=B(.31*et,.34*Z,.425),tt=N(O,B(.59*et,.59*Z,.52+(st-.72)*.355),v($,.014,.024)),ot=N(tt,B(et,Z,st),.011);for(let ht=0;ht<7;ht++){const ut=ht*2.4+$(),dt=v($,-.11,.12),bt=tt.clone().lerp(ot,v($,.1,.72)),pt=B(et+.096*Math.cos(ut),Z+.135*Math.sin(ut),Math.max(.709,st+dt));Q.push([bt,N(bt,pt,.0045)])}}const H=new lt,Y=B(0,0,0);let U=Q[0],ct=0,rt=0;for(let et=0;et<1450*P;et++){const Z=Q[Math.floor(j()*Q.length)],st=j(),O=j(),tt=v(j,-1.22,1.22),ot=et%9,ht=ot<4;ot===0&&(U=Z,ct=.48+.48*st,rt=Math.atan2(U[1].x-Y.x,U[1].z-Y.z)+tt);const[ut,dt]=ht?U:Z;H.lerpVectors(ut,dt,ht?ct+.038*(O-.5):.15+.85*(.83*st+.17*O));const bt=ht?rt+ot*1.72+.32*tt:Math.atan2(H.x-Y.x,H.z-Y.z)+tt,pt=ie.smoothstep(H.y-U0,W?.89:.84,W?1.32:1.142),vt=ht?v(j,1.17,1.97)-.67*pt+.092*ot:v(j,.58,2.68)-.32*pt,xt=he(j,1).multiplyScalar(v(j,.34,.69)+pt*.15);ht&&xt.multiplyScalar(.93+.27*pt),xt.r*=1.36+.49*pt,xt.b*=.91;const St=(.575-Math.hypot(H.x-Y.x,H.z-Y.z))/1.094;I0(h,H.x,H.y,H.z,vt,bt,v(j,-1.19,1.19),Math.min(ht?v(j,.117,.179):v(j,.155,.193),St,(H.y-U0-.503)/1.094),xt)}};C(-1),C(1);const F=(q,W,$,B,N,Q,V,H)=>{const Y=U0+(B+$)/2,[U,ct]=ft(E0,q,W),rt=U0+$+.04;E(U,U0+.28,ct,U,rt,ct,.029,.019);for(const ot of[-1,1]){const[ht,ut]=ft(E0,q+N*ot*.45,W+Q*ot*.4);E(U,rt,ct,ht,Y,ut,.017,.007)}const et=new qs(1,4),Z=et.getAttribute("position"),st=ot=>Math.sign(ot)*Math.pow(Math.abs(ot),.51);for(let ot=0;ot<Z.count;ot++){const ht=Z.getX(ot),ut=Z.getY(ot),dt=Z.getZ(ot),pt=1+.047*Math.sin(ht*7+ut*6+dt*5+q*W),[vt,xt]=ft(E0,q+st(ht)*N*pt,W+V*ut+st(dt)*Q*pt*(.94+.1*ut));Z.setXYZ(ot,vt,Y+(st(ut)*pt+V*dt*2)*(B-$)/2,xt)}et.computeVertexNormals(),i.push(et);const O=new lt,tt=new lt;for(let ot=0;ot<H*P;ot++){const ht=Math.floor(j()*Z.count/3)*3;O.fromBufferAttribute(Z,ht).lerp(tt.fromBufferAttribute(Z,ht+1),j()),O.lerp(tt.fromBufferAttribute(Z,ht+2),j()**2);const ut=Math.atan2(O.x-U,O.z-ct)+v(j,-.85,.85),dt=Math.PI/2-(O.y-Y)*1.8+v(j,-.7,.7),bt=ie.smoothstep((O.y-Y)/(B-$),.11,.46),pt=he(j,1).multiplyScalar(v(j,.55,1.22)+(O.y-Y)*.45);pt.multiply(new P0(.71+1.85*bt,.77+1.21*bt,.78+.24*bt)),I0(h,O.x,O.y,O.z,dt,ut,j()*6.28,v(j,.055,ot%9===0?.19:.12),pt)}};F(9.55,-.91,.34,1.22,.72,.31,-.02,1300),F(10.08,.92,.35,1.37,.73,.37,.02,1550),F(11.15,-.93,.35,1.36,.73,.3,.015,1300),F(11.55,.94,.35,1.48,.68,.36,-.03,1500);const K=Xt(2202),[J,at]=ft(E0,9.66,-.94),X=U0+1.99,[nt,mt]=ft(E0,9.636,-.93);E(nt,U0+.28,mt,J,X,at,.055,.034);const Dt=new Jr(1,1,1,9),$t=Dt.getAttribute("position");for(let q=0;q<$t.count;q++){const W=Math.floor(q/2)/9;$t.setXYZ(q,$t.getX(q)*.043*(1-W**3),.26*W-1.06*W*W,.45*(1-(1-W)**2))}Dt.computeVertexNormals();const Ct=new Mo(Dt,t.fronds),Jt=Xt(2519);for(let q=0;q<86;q++){const W=q%5===0,$=W?v(Jt,-1.65,-1.16):v(Jt,-.41,.18),B=q*2.4,N=v(Jt,-.42,.42),Q=W?v(Jt,.39,.69):v(Jt,.7,1.14),H=-(E0.cx*Math.sin(B)+E0.cz*Math.cos(B))*(.45*Math.cos($)-.8*Math.sin($)),Y=(ho.hw-.97)/Math.max(.01,H);I0(Ct,J,X,at,$,B,N,Math.min(Q,Y),he(Jt,2).multiplyScalar(v(Jt,.32,1.02)))}for(let q=0;q<290;q++)K();for(const q of[-1,1]){const[W,$]=ft(E0,q<0?11.15:11.55,q*.94),B=U0+2.44;E(W,U0+.25,$,W,B,$,.046,.025);for(let N=0;N<8;N++){const Q=N===0,V=v(K,10,12.8),H=q*v(K,.23,1),Y=v(K,3.24,3.61),[U,ct]=Q?ft(E0,q<0?10.48:11.06,q<0?-.17:.09):ft(E0,V,H),rt=Q?q<0?3.5:3.38:Y;E(W,B,$,U,rt,ct,.021,.006),D(U,rt,ct,v(K,.24,.43),240,2,h,.12,{col:()=>ds(K),frac:.027,sc:m,size:.054},K)}}const f0=Xt(2521);for(const q of[-1,1]){const[W,$]=ft(E0,q<0?11.15:11.55,q*.94),[B,N]=ft(E0,q<0?10.35:10.83,q*.17),Q=U0+2.75;E(W,U0+2.44,$,B,Q,N,.018,.009);for(let V=0;V<7;V++){const H=.22+.13*V,Y=[W+(B-W)*H,Q-.31*(1-H),$+(N-$)*H],U=q<0?10.5:11,[ct,rt]=ft(E0,U+v(f0,-.32,.32),q*(.64-.79*H+v(f0,-.14,.14))),et=v(f0,2.82,3.13);E(...Y,ct,et,rt,.008,.002);for(let Z=0;Z<56*P;Z++){const st=v(f0,.18,1);I0(h,Y[0]+st*(ct-Y[0]),Y[1]+st*(et-Y[1]),Y[2]+st*(rt-Y[2]),v(f0,.3,2.95),Z*2.4,f0()*6.28,v(f0,.068,.145),he(f0,2).multiplyScalar(v(f0,.7,1.65)))}}}for(const q of[-1,1]){const W=Wo.a0+(q<0?1.7:1.1),[$,B]=ft(E0,W,q*(Wo.path+.14)),N=U0+.49;E($,U0,B,$,N,B,.032,.019);for(let Q=0;Q<5;Q++){const[V,H]=ft(E0,W+v(K,-.35,.35),q*v(K,.5,1.02)),Y=N+v(K,.08,q<0?.86:.49);E($,N,B,V,Y,H,.014,.005),D(V,Y,H,v(K,.18,.32),118,2,h,.115,void 0,K)}}const r0=Xt(3164),{from:H0,to:m0}=To.lane,ee=We(m0,[m0[0]-H0[0],m0[1]-H0[1]]),pe=[[1.98,1.54,.815,.48],[2.43,1.53,1.196,.53],[2.85,1.48,.866,.47],[3.47,1.53,1.157,.56],[4.05,1.47,.782,.46],[4.63,1.52,.916,.49],[5.21,1.49,.765,.45]],Et=(q,W,$)=>{const[B,N]=ft(ee,-q,W);E(B,.359,N,B,$,N,.056,.039);const Q=new a3(.039,7,-Math.PI/2);return M.push(Q.rotateX(-Math.PI/2).translate(B,$,N)),new lt(B,$,N)},Vt=[];for(const[q,[W,$,B,N]]of pe.entries()){const Q=Et(W,$,B+v(r0,-.04,.04)),{x:V,y:H,z:Y}=Q,U=q===1||q===3;U&&Vt.push(Q);for(let ct=0;ct<19;ct++){const rt=.08+.081*ct+v(r0,-.12,.12),et=N*v(r0,.74,1.03)*(U?1-.195*Math.sin(rt)**2:1),Z=he(r0,2).multiplyScalar((U?.535:.445)-ct*.011);Z.r*=1.28,Z.b*=1.21,!(!U&&ct>=13)&&I0(l,V,H,Y,-rt,2.4*ct+q,.53*Math.sin(3*q+ct),et,Z)}}const T0=Xt(28002967),_0=(q,W,$,B,N)=>{const Q=T0()*Math.PI*2;for(let V=0;V<W;V++){const H=V/(W-1),Y=$+B*H+v(T0,-.13,.13),U=Q+2.4*V+v(T0,-.24,.24),ct=v(T0,-.64,.64),rt=N*v(T0,.78,1),et=he(T0,2).multiplyScalar(v(T0,.218,.381));et.r*=1.17+.43*H,et.b*=1.22,I0(l,q.x,q.y,q.z,-Y,U,ct,rt,et)}};for(const q of Vt)_0(q,15,1.53,1.12,.471);_0(Et(1.424,1.454,.836),16,.27,1.93,.442),_0(Et(1.476,1.876,.923),16,.15,2.04,.475),_0(Et(1.421,2.329,.769),16,.2,1.77,.397);const Ut=2*kc.length*3*32;for(let q=0;q<Ut*5;q++)r0();const y0=new Float32Array(d.geo.getAttribute("position").count);d.geo.setAttribute("aSeed",new Pr(y0.fill(Ut),1));const Y0=bi.trees[0],[x0,A0]=Y0.point,d0=Co([h.mats,h.cols,i]);D(x0,1.65,A0,.65,820,1,h,.08),d0(),T.push({x:x0,z:A0,r:.14});const s0=(q=!1)=>Co([...[h,u,g,m,p,l,r,d,f,b,x,z].flatMap(W=>[W.mats,W.cols]),...q?[]:[T,_],i,w,M,A,I,S.idx]),Ot=We(no.origin,no.along),Kt=o.beds;let it,wt=!1,kt=!1,At=!1;for(let q=0;q<Kt.length;q++){const W=Kt[q];if(W.width<.3)continue;const[$,B]=O0(Po,W.x,W.z),N=$>.7&&$<2.2&&B<0&&B>-1.55,[Q,V]=O0(E0,W.x,W.z),H=W.lane==="elena-north"&&Math.abs(Q+2.86)<.12&&Math.abs(V)<2.42,[Y,U]=O0(Ot,W.x,W.z),ct=W.lane==="cervantes"&&Math.abs(Y-.72)<.1&&Math.abs(U+.6)<.1,rt=W.lane==="cervantes"&&Math.abs(Y+1.08)<.1&&Math.abs(U+.6)<.1,et=Math.abs(B+1.643)<.04,Z=W.lane==="cervantes"&&Math.abs($-1.44)<.04&&(et||Math.abs(B+2.243)<.04),[st,O]=O0(we,W.x,W.z),tt=W.lane==="cervantes"&&st>-7.91&&st<-4.59&&Math.abs(O-1.397)<.01;tt&&(wt=!0);const ot=W.lane==="cervantes"&&st>-7.31&&st<-3.98&&Math.abs(O+1.403)<.01;ot&&(kt=!0);const ht=W.lane==="cervantes"&&st>-8.51&&st<-7.85&&Math.abs(O+1.404)<.01;ht&&(At=!0);const ut=tt||ot||ht?Co([i,h.mats,h.cols,g.mats,g.cols,p.mats,p.cols,d.mats,d.cols,z.mats,z.cols]):Z?Co([i,h.mats,h.cols,p.mats,p.cols]):ct||rt?Co([i,w,h.mats,h.cols,p.mats,p.cols]):H?s0(!0):W.lane==="cervantes"&&(N||Ar(W.x,W.z))?s0():void 0,bt=W.lane==="cervantes"&&Math.abs(U+.6)<.1&&Y>-1.8&&Y<-1.4?Co([i,w,h.mats,h.cols,p.mats,p.cols]):void 0,pt=Kt[q-1];pt&&pt.lane===W.lane&&Math.hypot(pt.x-W.x,pt.z-W.z)<.9;const vt=Math.floor(W.s/6.5)+(W.nx>0?100:0),xt=Xt(vt*7919+W.lane.length*31)(),St=W.width,Tt=W.lane==="elena-north"&&W.nx<0&&W.s>28&&W.s<30,jt=h.mats.length,_t=p.mats.length,Pt=d.mats.length,Rt=Tt?Co([i,h.mats,h.cols,p.mats,p.cols,d.mats,d.cols]):void 0,c0=W.lane==="elena-north"&&W.nx<0&&W.s>33.2&&W.s<37.3?Co([i,h.mats,h.cols]):void 0;let Yt=0,S0=0,Q0=0;{const g0=Math.min(.42,St*.55),G0=[new P0(.85,.8,.72),new P0(.75,.22,.42),new P0(.45,.3,.75),new P0(.9,.55,.08)][Math.floor(Xt(vt*31+7)()*4)];St>.8&&q%3===1&&D(W.x,.45,W.z,Math.min(.5,St*.4),180,0,h,.08);const D0=W.lane==="elena-north"&&Math.abs(Q)<.05&&Math.abs(V+1.92)<.025,[R0,k0]=D0?ft(E0,-.12,-2.46):[W.x,W.z];D(R0,.18,k0,g0,150,0,h,.07,{col:()=>G0.clone().multiplyScalar(v(a,.8,1.1)),frac:.16,sc:p,size:.026}),W.lane==="cervantes"&&Math.abs(st+3.399)<.01&&Math.abs(O+1.402)<.01&&(it=i[i.length-1])}{const g0=W.lane==="garden"?U0:0,G0=-W.nz,D0=W.nx;if(q%2===0&&St>.35){const k0=new Wa(1,12,6,0,Math.PI*2,0,Math.PI/2);k0.scale(Math.min(.6,St*.6),.2+.06*y(),.45),k0.rotateY(Math.atan2(W.nx,W.nz)),k0.translate(W.x,g0+.08,W.z),w.push(k0);const X0=Xt(q*977+vt)();if(X0<.5){const xe=Math.min(.62,St*.5)*v(y,.85,1.15);D(W.x,g0+.14+xe*.75,W.z,xe,560,0,h,.095,y()<.35?{col:()=>new P0(.9,.86,.8),frac:.06,sc:p,size:.02}:void 0,y),Tt&&Math.abs(W.s-29.25)<.1&&(Q0=4*Math.round(560*Math.sqrt(P)))}else if(X0<.72){Yt=p.mats.length;const xe=X0>.56,te=Math.round(120*P);for(let J0=0;J0<te;J0++){const F0=y()*Math.PI*2,ae=Math.sqrt(y())*Math.min(.32,St*.4),$0=W.x+Math.cos(F0)*ae,ge=W.z+Math.sin(F0)*ae,be=v(y,.5,.9)*(1-ae*.8),ne=new P0(v(y,.12,.2),v(y,.2,.28),v(y,.12,.18));I0(z,$0,g0+.1,ge,v(y,-.35,.35)+(ae>.2?.2:0),y()*6.3,v(y,-.3,.3),be,ne),xe&&y()<.45&&I0(p,$0+v(y,-.03,.03),g0+.1+be*.95,ge+v(y,-.03,.03),y()*6,y()*6,y()*6,.022,new P0(v(y,.32,.42),v(y,.2,.26),v(y,.62,.78)))}S0=p.mats.length}else{for(let te=0;te<16;te++){const J0=te/16*Math.PI*2+y()*.3,F0=te<5?v(y,.15,.4):v(y,.6,1.15),ae=new P0(v(y,.17,.22),v(y,.26,.32),v(y,.22,.27));I0(d,W.x,g0+.16,W.z,-F0,J0,0,v(y,.75,1),ae)}T.push({x:W.x,z:W.z,r:.3})}}const R0=Math.round(v(y,2,6)*P);for(let k0=0;k0<R0;k0++){const X0=St/2+.16+Math.pow(y(),2)*.4,xe=v(y,-.35,.35),te=W.x-W.nx*X0+G0*xe,J0=W.z-W.nz*X0+D0*xe;y()<.7?I0(b,te,g0+.004,J0,-Math.PI/2+v(y,-.2,.2),y()*6.3,0,v(y,.025,.04),ds(y)):I0(x,te,g0+.006,J0,-Math.PI/2+v(y,-.25,.25),y()*6.3,0,v(y,.05,.08),new P0(v(y,.45,.6),v(y,.3,.4),v(y,.12,.18)))}}if(xt<.2){const g0=.75+.35*Xt(vt*13)(),G0=new Xo(.62,g0,Math.min(St,.95)*.9);G0.lookAt(new lt(W.nx,0,W.nz)),G0.translate(W.x,g0/2,W.z),i.push(G0);const D0=340;for(let R0=0;R0<D0*P;R0++){const k0=a(),X0=v(a,-.3,.3),xe=Math.min(St,.95)*.45,te=k0<.35?v(a,-xe,xe):(k0<.7?-1:1)*(xe-.002),J0=W.x-W.nz*X0+W.nx*te,F0=W.z+W.nx*X0+W.nz*te,ae=k0<.35?g0-.002:v(a,.05,g0);I0(u,J0,ae,F0,v(a,-1.5,1.5),a()*6.3,v(a,-1,1),.065*v(a,.8,1.2),he(a,1))}}else if(xt<.62){if(q%2===0){const g0=Math.min(.55,St*.55),G0=xt<.52;D(W.x,g0*.95,W.z,g0,160,0,h,.07,G0?{col:()=>new P0(v(a,.3,.4),v(a,.45,.55),v(a,.75,.9)),frac:.22,sc:p,size:.018}:{col:()=>new P0(.75,v(a,.02,.06),.04),frac:.08,sc:p,size:.025})}}else if(xt<.8){if(q%2===0){const g0=Math.round(16*P);for(let G0=0;G0<g0;G0++){const D0=a()*Math.PI*2,R0=v(a,.3,1.1);I0(g,W.x+v(a,-.2,.2),v(a,.05,.3),W.z+v(a,-.2,.2),-R0,D0,0,v(a,.22,.38),he(a,0))}}}else if(xt<.88&&q%6===0&&St>.6){for(let g0=0;g0<3;g0++){const G0=g0/3*Math.PI*2+a(),D0=v(a,.38,.5);D(W.x+Math.cos(G0)*.22,D0*.95+v(a,0,.25),W.z+Math.sin(G0)*.22,D0,200,0,h,.075,{col:()=>new P0(.9,.86,.78),frac:.05,sc:p,size:.02})}T.push({x:W.x,z:W.z,r:.35})}else D(W.x,.18,W.z,.3,90,0,h,.07);if(c0){const g0=h.mats.length-jt;c0();const G0=24552800+Math.round(W.s*100),D0=Xt(G0),R0=Xt(G0+1),k0=($0,ge,be)=>new lt(W.x+W.nz*$0+W.nx*(ge-1.45),be,W.z-W.nx*$0+W.nz*(ge-1.45)),X0=($0,ge,be,ne)=>(E($0.x,$0.y,$0.z,ge.x,ge.y,ge.z,be,ne),ge),xe=X0(k0(v(D0,-.13,.13),1.27,.361),k0(-.01,1.25,v(D0,.43,.483)),.013,.009),te=[],J0=W.s>35&&W.s<35.5?.62:.376;for(let $0=0;$0<6;$0++){const ge=J0*(($0+D0())/3-1),be=v(D0,1.072,1.33),ne=X0(xe,k0(.59*ge,be,v(D0,.474,.612)),.008,.005);for(let ye=0;ye<3;ye++){const ke=v(D0,1.071,1.21)+.116*ye,Re=.719+.074*Math.sin(4*(W.s+ge))+.038*ye-($0%3===0&&!ye?.147:0),je=k0(ge+v(D0,-.106,.106),ke,Re+v(D0,-.08,.074));te.push([ne,X0(ne,je,.005,.0018)])}}const F0=new lt,ae=$0=>{const[ge,be]=te[$0%te.length];F0.lerpVectors(ge,be,v(R0,.13,1));const ne=he(R0,F0.y>.715?2:1).multiplyScalar(v(R0,.24,.48));return ne.r*=1.43,ne};for(let $0=0;$0<g0;$0++){const ge=ae($0);I0(h,F0.x,F0.y,F0.z,v(R0,.48,2.48),$0*2.4,v(R0,-.87,.87),v(R0,.093,.159),ge)}for(let $0=_t;$0<p.mats.length;$0++)$0>=Yt&&$0<S0||(p.cols[$0]=ae($0-_t),p.mats[$0].setPosition(F0))}if(Rt){const g0=h.mats.length-jt,G0=p.mats.length-_t,D0=d.mats.length-Pt;Rt();const R0=2461+Math.round(W.s*100),k0=Xt(R0),X0=Xt(R0+3172),xe=(ne,ye,ke)=>new lt(W.x+W.nz*ne+W.nx*(ye-1.45),ke,W.z-W.nx*ne+W.nz*(ye-1.45)),te=(ne,ye,ke,Re)=>(E(ne.x,ne.y,ne.z,ye.x,ye.y,ye.z,ke,Re),ye),J0=Q0?.614:W.s>29?.53:W.s<28.4?.668:.441,F0=xe(0,1.275,0),ae=te(F0,xe(.018,1.275,J0*.46),.023,.015),$0=[],ge=Q0?8:4;for(let ne=0;ne<ge;ne++){const ye=ne*2.4+.5,ke=Q0&&ne===1,Re=Q0?-.196:W.s<28.4?-.137:0,je=te(ae,xe(ke?-.455:Re+.202*Math.cos(ye),1.234+.095*Math.sin(ye),ke?.355:J0*v(k0,.69,.89)),.011,.006);for(let Qe=0;Qe<(Q0?5:4);Qe++){const _o=ye+v(k0,-1.08,1.08),ko=ke?v(k0,.261,.408):Qe===0?v(k0,.26,.345):J0*v(k0,.79,1.04),Bo=ke?-.56-Qe*.114:Re+v(k0,.284,.429)*Math.cos(_o),os=1.221+v(k0,.111,.151)*Math.sin(_o),Yn=ke&&Qe>=3?1.319:os,O1=Q0&&!ke&&!Qe?xe(-.425+.069*ne,1.061+.019*Math.sin(_o),ko-.092):xe(Bo,Yn,ko);$0.push([je,te(je,O1,.004,.0015)])}}const be=new lt;for(const[ne,ye]of[[h,g0],[u,Q0],[p,G0]])for(let ke=0;ke<ye;ke++){const[Re,je]=$0[ke%$0.length],Qe=ne===p;be.lerpVectors(Re,je,v(X0,Qe?.85:.14,1));const ko=(be.y>J0*.82&&X0()<.13?new P0(.249,.259,.069):new P0(.072,.096,.039)).multiplyScalar(v(X0,.57,1.55)),Bo=Qe?.021:Q0?v(X0,.066,.11):v(X0,.082,.136);I0(ne,be.x,be.y,be.z,v(X0,.34,2.22),ke*2.4,v(X0,-.93,.93),Bo,ko)}for(let ne=0;ne<D0;ne++){const ye=new P0(.115,.154,.044).multiplyScalar(v(X0,.78,1.43));I0(d,F0.x,.198,F0.z,-v(X0,.27,.94),ne*2.4,0,v(X0,.165,.238),ye)}}if(bt){bt();const g0=Xt(25392463),G0=Xt(24632539),D0=(ae,$0,ge)=>{const[be,ne]=ft(Ot,ae,$0);return new lt(be,ge,ne)},R0=new Xo(2,2,2,12,9,6).toNonIndexed(),k0=R0.getAttribute("position"),X0=new lt,xe=new lt;for(let ae=0;ae<k0.count;ae++){X0.fromBufferAttribute(k0,ae),xe.copy(X0).clampScalar(-.73,.73),X0.sub(xe).setLength(.27).add(xe);const{x:$0,y:ge,z:be}=X0,ye=.356+(1.125-.071*$0+.029*Math.sin(6*$0+2*be)+.015*Math.sin(13*$0-4*be)-.356)*(.5+.5*ge),ke=ie.smoothstep(ye,.51,.67),Re=-.872+.153*be+ke*(.061*be-.055+.013*Math.sin(8*$0+5*ge)),je=D0(-2.074+.49*$0+.008*Math.sin(5*ge+3*be),Re,ye);k0.setXYZ(ae,je.x,je.y,je.z)}R0.computeVertexNormals(),i.push(R0);const te=new zs,J0=new lt,F0=new lt;for(let ae=0;ae<k0.count;ae+=3){te.setFromAttributeAndIndices(k0,ae,ae+1,ae+2).getNormal(J0);const ge=-(J0.x*Ot.cx+J0.z*Ot.cz)<-.65?530:2450,be=Math.floor(te.getArea()*ge*Math.sqrt(P)+g0());for(let ne=0;ne<be;ne++){if(F0.lerpVectors(te.a,te.b,g0()).lerp(te.c,1-Math.sqrt(g0())),F0.y<.54)continue;const ye=he(g0,1).multiplyScalar(v(g0,.78,1.52)+.43*J0.y);ye.r*=1.45,ye.b*=.78;const ke=v(g0,.038,.067)*ie.smoothstep(F0.y,.53,.613);I0(u,F0.x,F0.y,F0.z,v(g0,.25,2.7),g0()*6.28,g0()*6.28,ke,ye)}}for(const ae of[-1.76,-1.974,-2.21,-2.406]){const $0=D0(ae,-.473,.369),ge=D0(ae-.03,-.527,.908);E($0.x,$0.y,$0.z,ge.x,ge.y,ge.z,.014,.008);for(let be=0;be<5;be++){const ne=D0(ae+v(G0,-.114,.106),v(G0,-.639,-.412),v(G0,1.102,1.316));E(ge.x,ge.y,ge.z,ne.x,ne.y,ne.z,.006,.002);for(let ye=0;ye<40*P;ye++)F0.lerpVectors(ge,ne,Math.sqrt(G0())),I0(h,F0.x,F0.y,F0.z,v(G0,.18,2.4),ye*2.4,G0()*6.28,v(G0,.045,.083),he(G0,2).multiplyScalar(v(G0,.73,1.37)));if(be%2===0)for(let ye=0;ye<5;ye++)F0.lerpVectors(ge,ne,v(G0,.91,1)),I0(p,F0.x,F0.y,F0.z,G0()*3,ye*2.4,G0()*6.28,v(G0,.016,.026),new P0(.39,.51,.92))}}}if(ut==null||ut(),Z){const g0=Xt(et?22652539:25392265),G0=new qs(1,3),D0=G0.getAttribute("position"),R0=$0=>Math.sign($0)*Math.pow(Math.abs($0),.69);for(let $0=0;$0<D0.count;$0++){const ge=R0(D0.getX($0)),be=R0(D0.getY($0)),ne=R0(D0.getZ($0)),ye=.013*Math.sin(10*ne+4*ge)+.009*Math.cos(9*ge-3*ne),ke=(et?.248-.094*ne:.435-.047*ne)+ye,Re=et?-.122+ne*.198:ne*.368,je=et?-.012:.096,[Qe,_o]=ft(Po,$+ge*((et?.327:.389)+ye),B+Re);D0.setXYZ($0,Qe,je+(.5+.5*be)*(ke-je),_o)}G0.computeVertexNormals(),i.push(G0);const k0=new zs,X0=new lt,xe=new lt,te=new lt,J0=new lt,F0=new lt,ae=new vo;for(let $0=0;$0<D0.count;$0+=3){k0.setFromAttributeAndIndices(D0,$0,$0+1,$0+2).getNormal(X0);const ge=-X0.x*Po.ax-X0.z*Po.az,be=Math.floor(2350*Math.sqrt(P)*k0.getArea()*Math.max(.12,ge,.88*X0.y)+g0());for(let ne=0;ne<be;ne++){if(xe.lerpVectors(k0.a,k0.b,g0()).lerp(k0.c,1-Math.sqrt(g0())),xe.y<(et?.124:.185))continue;te.set(0,1,0),Math.abs(X0.y)>.94&&te.set(1,0,0),te.cross(X0).normalize().applyAxisAngle(X0,g0()*6.28).addScaledVector(X0,v(g0,.31,1.03)).normalize(),J0.crossVectors(te,X0).normalize().applyAxisAngle(te,v(g0,-.68,.68)),ae.makeBasis(J0,te,F0.crossVectors(J0,te));const ye=he(g0,2).multiplyScalar(v(g0,1.05,1.93)+.55*Math.max(0,X0.y));ye.r*=1.38,ye.b*=.71;const[,ke]=O0(Po,xe.x,xe.z),Re=Math.min(v(g0,.048,.076),.82*(-1.53-ke));u.add(ae.scale(F0.set(1.18*Re,Re,Re)).setPosition(xe),ye)}}}}if(wt){const q=Xt(24632539),W=new Xo(2,2,2,22,8,6).toNonIndexed(),$=W.getAttribute("position"),B=new lt,N=new lt;for(let U=0;U<$.count;U++){B.fromBufferAttribute($,U),N.copy(B).clampScalar(-.73,.73),B.sub(N).setLength(.27).add(N);const{x:ct,y:rt,z:et}=B,Z=ie.smoothstep(-ct,.53,1),st=Z*(1.075-.148*rt*rt-.079*et*et),tt=.36+(1.22-.032*ct+.047*Math.sin(6*ct+1.8*et)+.026*Math.sin(14*ct-3*et)-Z*(.188+.039*Math.sin(14*ct+2*et))-.36)*(.5+.5*rt),ot=ie.smoothstep(tt,.515,.695),ht=1.172+.202*et+ot*(.043*et-.036+.018*Math.sin(9*ct+4*rt)),[ut,dt]=ft(we,-5.55+1.285*ct-st,ht);$.setXYZ(U,ut,tt,dt)}W.computeVertexNormals(),i.push(W);const Q=new zs,V=new lt;for(let U=0;U<$.count;U+=3){Q.setFromAttributeAndIndices($,U,U+1,U+2).getNormal(V);const rt=-V.x*we.cx-V.z*we.cz<-.6?320:1900,et=Math.floor(rt*Q.getArea()*Math.sqrt(P)+q());for(let Z=0;Z<et;Z++){if(B.lerpVectors(Q.a,Q.b,q()).lerp(Q.c,1-Math.sqrt(q())),B.y<.528)continue;const st=he(q,2).multiplyScalar(v(q,.63,1.31)+.26*V.y);st.b*=.76;const O=v(q,.042,.074)*ie.smoothstep(B.y,.52,.61);I0(u,B.x,B.y,B.z,v(q,.24,2.58),q()*6.28,q()*6.28,O,st)}}const H=Xt(28002463),Y=Xt(24552463);for(const U of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54,-6.97,-7.41,-7.68]){const[ct,rt]=ft(we,U,1.56),[et,Z]=ft(we,U+.026,1.48),st=.18*ie.smoothstep(-U,6.6,7.76),O=1.018-st;E(ct,.364,rt,et,O,Z,.016,.009);for(let tt=0;tt<5;tt++){const[ot,ht]=ft(we,U+v(H,-.145,.114),v(H,1.34,1.56)),ut=v(H,1.23,1.446)-st;E(et,O,Z,ot,ut,ht,.006,.002);for(let dt=0;dt<Math.round(31*P);dt++){const bt=Math.sqrt(Y());I0(h,et+bt*(ot-et),O+bt*(ut-O),Z+bt*(ht-Z),v(Y,.2,2.41),dt*2.4,Y()*6,v(Y,.041,.079),he(Y,2))}if(tt===1||tt===4)for(let dt=0;dt<4;dt++){const bt=U*11+tt+dt*2.0944+v(H,-.22,.22),pt=dt===3?.006:.03,vt=v(H,.022,.038)+(dt===3?.025:0),xt=pt*Math.cos(bt),St=pt*Math.sin(bt)-.014,Tt=xt*we.ax+St*we.cx,jt=xt*we.az+St*we.cz;E(ot,ut,ht,ot+Tt,ut+vt,ht+jt,.0016,.001),I0(p,ot+Tt,ut+vt,ht+jt,Math.atan2(Math.hypot(Tt,jt),vt),Math.atan2(Tt,jt),0,v(H,.014,.019),new P0(.37,.49,.85))}}}}const Gt=q=>{const W=Xt(q?22652455:25392464),$=new Xo(2,2,2,q?14:30,7,6).toNonIndexed(),B=$.getAttribute("position"),N=new lt,Q=new lt,V=O=>q?.387+.475*Math.exp(-(((O+8.49)/.337)**2))+.29*Math.exp(-(((O+7.86)/.265)**2)):.438+.43*Math.exp(-(((O+6.07)/.684)**2))+.391*Math.exp(-(((O+4.61)/.505)**2))+.078*Math.sin(5*O-1.58);for(let O=0;O<B.count;O++){N.fromBufferAttribute(B,O),Q.copy(N).clampScalar(-.62,.62),N.sub(Q).setLength(.38).add(Q);const{x:tt,y:ot,z:ht}=N,ut=q?-8.185+.785*tt:-5.635+1.96*tt,dt=V(ut)+.041*Math.sin(8*ut+3*ht)+.019*Math.cos(13*ut-7*ht),bt=-.013+(.5+.5*ot)*(dt+.013),pt=-1.363+.294*ht+.048*Math.sin(4*ut+ot)+.023*Math.sin(10*ut+4*ot)-.04*ot*ot,[vt,xt]=ft(we,ut,pt);B.setXYZ(O,vt,bt,xt)}$.computeVertexNormals(),i.push($);const H=new zs,Y=new lt,U=new lt,ct=new lt,rt=new lt,et=new vo;for(let O=0;O<B.count;O+=3){H.setFromAttributeAndIndices(B,O,O+1,O+2).getNormal(Y);const tt=Y.x*we.cx+Y.z*we.cz,ot=q?Math.abs(Y.x*we.ax+Y.z*we.az):0,ht=1730*Math.max(.125,tt,.86*Y.y,.84*ot),ut=Math.floor(H.getArea()*ht*Math.sqrt(P)+W());for(let dt=0;dt<ut;dt++){if(N.lerpVectors(H.a,H.b,W()).lerp(H.c,1-Math.sqrt(W())),N.y<.128)continue;U.set(0,1,0),Math.abs(Y.y)>.94&&U.set(1,0,0),U.cross(Y).normalize().applyAxisAngle(Y,W()*6.28).addScaledVector(Y,v(W,.29,1.19)).normalize(),ct.crossVectors(U,Y).normalize().applyAxisAngle(U,v(W,-.68,.68)),et.makeBasis(ct,U,rt.crossVectors(ct,U));const bt=v(W,.056,.092),pt=he(W,2).multiplyScalar(v(W,.85,1.57)+.43*Y.y);pt.b*=.81,u.add(et.scale(rt.set(1.18*bt,bt,bt)).setPosition(N),pt)}}if(q)return;const Z=Xt(24642265),st=Xt(22652464);for(const O of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[tt,ot]=ft(we,O,-1.402),[ht,ut]=ft(we,O+.023,-1.264),dt=.67*V(O);E(tt,-.012,ot,ht,dt,ut,.014,.008);for(let bt=0;bt<5;bt++){const pt=O+v(Z,-.17,.16),[vt,xt]=ft(we,pt,v(Z,-1.325,-1.018)),St=V(pt)+v(Z,.02,.168);E(ht,dt,ut,vt,St,xt,.006,.002);for(let Tt=0;Tt<Math.round(24*P);Tt++){const jt=Math.sqrt(st());I0(h,ht+jt*(vt-ht),dt+jt*(St-dt),ut+jt*(xt-ut),v(st,.18,2.24),Tt*2.4,st()*6,v(st,.046,.085),he(st,2).multiplyScalar(v(st,.91,1.57)))}if(bt===1||bt===4)for(let Tt=0;Tt<5;Tt++)I0(p,vt,St,xt,Z()*6,Tt*2.4,Z()*6,v(Z,.014,.025),new P0(.75,v(Z,.059,.153),.034))}}};kt&&Gt(!1),At&&Gt(!0);const It=(q,W=k)=>{const $=new Pn(q.map(([ct,rt,et])=>{const[Z,st]=ft(E0,ct,rt);return new lt(Z,et,st)})),B=$.getLength(),N=q.length*3,Q=10,V=new Vn($,N,1,Q),H=V.getAttribute("position"),Y=V.getAttribute("normal"),U=new lt;for(let ct=0;ct<=N;ct++){const rt=ct/N;$.getPointAt(rt,U);const et=$.getUtoTmapping(rt,rt*B)*(q.length-1),Z=Math.min(q.length-2,Math.floor(et)),st=ie.lerp(q[Z][3],q[Z+1][3],et-Z);for(let O=0;O<=Q;O++){const tt=ct*(Q+1)+O,ot=st*(1+.075*Math.sin(6*Math.PI*O/Q+3*rt));H.setXYZ(tt,U.x+ot*Y.getX(tt),U.y+ot*Y.getY(tt),U.z+ot*Y.getZ(tt))}}return W.push(V),$},Ft=[],o0=q=>It(q.map(([W,$,B,N])=>{const[Q,V]=O0(E0,x0+W,A0+$);return[Q,V,B,N]}),Ft);o0([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.39,.022],[.013,.014,1.605,.009]]);const h0=[],N0=(q,W,$,B)=>{const N=new qs(1,1),Q=N.getAttribute("position");for(let V=0;V<Q.count;V++){const H=Q.getX(V),Y=Q.getZ(V),U=Q.getY(V),ct=B*(1+.08*Math.sin(5*H+3*Y+12*q)+.06*Math.cos(6*Y-4*U));Q.setXYZ(V,x0+q+H*ct,$+U*ct*1.25,A0+W+Y*ct)}h0.push(N),i.push(N)};N0(.013,.014,1.605,.168);const M0=Xt(23422540);for(let q=0;q<7;q++){const W=q*2.4,$=Math.sin(W),B=Math.cos(W);q<3&&o0([[0,.006,.228,.028],[$*.075,B*.075,.119,.026],[$*.125,B*.125,.067,.009]]);const N=v(M0,1.17,1.39),Q=.321+.029*Math.sin(2*W+.51)-.1*Math.max(0,$*we.cx+B*we.cz-.55),V=$*Q+.042,H=B*Q+.064;o0([[.014,.01,.94+q*.015,.033],[$*.16,B*.16,1.033+q*.016,.021],[V,H,N,.008]]),N0(V,H,N+.086,.143+.012*Math.cos(3*W))}const yt=1.432,qt=new qs(1,5).getAttribute("position");for(let q=0;q<qt.count;q++){const W=qt.getX(q),$=qt.getY(q),B=qt.getZ(q),N=.493+.027*Math.sin(10*W+4*B)+.022*Math.cos(13*B-7*$)-.063*$,Q=Math.max(.459*$,-.28+.067*$);qt.setXYZ(q,x0+.061+W*N,yt+Q,A0+.088+B*N)}const Bt=new zs,u0=new lt,Nt=new lt,Qt=Math.min(1,Math.sqrt(.5/P)),L0=new lt,ce=new lt;for(let q=0;q<Math.round(650*P);q++){const W=3*Math.floor(M0()*qt.count/3);L0.fromBufferAttribute(qt,W).lerp(ce.fromBufferAttribute(qt,W+1),M0()),L0.lerp(ce.fromBufferAttribute(qt,W+2),1-Math.sqrt(M0()));const $=Math.atan2(L0.x-x0,L0.z-A0),B=Math.acos(ie.clamp((L0.y-yt)/.48,-1,1)),N=L0.clone().add(new lt(L0.x-x0,L0.y-yt,L0.z-A0).normalize().multiplyScalar(v(M0,.044,.103))),Q=.6*Math.max(0,(N.x-x0)*we.cx+(N.z-A0)*we.cz-.21);N.x-=Q*we.cx,N.z-=Q*we.cz;let V=1/0;for(const U of h0){const ct=U.getAttribute("position");for(let rt=0;rt<ct.count;rt+=3){Bt.setFromAttributeAndIndices(ct,rt,rt+1,rt+2).closestPointToPoint(N,u0);const et=u0.distanceToSquared(N);et<V&&(V=et,Nt.copy(u0))}}N.sub(Nt).clampLength(0,.196).add(Nt),E(Nt.x,Nt.y,Nt.z,N.x,N.y,N.z,.0035,.0016,Ft);const H=M0()<.16,Y=v(M0,.68,1.25);for(let U=0;U<4;U++){ce.lerpVectors(Nt,N,.37+.21*U);const ct=he(M0,2).multiplyScalar(Y*(.56+U*.105));ct.r*=1.46,ct.b*=1.64,H&&U>=2?ct.setRGB(.225,.063,.037).multiplyScalar(Y):U===3&&M0()<.21&&ct.multiplyScalar(1.64),I0(h,ce.x,ce.y,ce.z,B*.46+v(M0,-.36,.35),$+(U%2?1:-1)*v(M0,.45,1.37),v(M0,-.8,.8),v(M0,.068,.106)*Qt,ct)}}const Me=Xt(2538),Wt=Xt(2456),i0=Xt(24581),n0=Xt(24582),t0=(q,W,$)=>{const B=q+v(i0,-.026,.026),N=W?-2.522+v(Wt,-.01,.01):(Math.abs(B)<.62?-3.207:-3.155)+v(i0,-.009,.011),[Q,V]=ft(E0,N+.009*B,B),H=W?v(Me,.158,.177):v(Me,.135,.235),Y=W?H*$:.053+.086*$;E(Q,0,V,Q,Y,V,.012,.006,k);const U=W?u:h,ct=U.mats.length,rt=W?.58:.4,et=W?.89:.84;D(Q,H,V,W?v(Wt,.146,.162):.17,W?91:48,1,U,.048,void 0,Me);const Z=Math.atan2(E0.az,E0.ax);i[i.length-1].translate(-Q,-H,-V).rotateY(Z).scale(rt,W?$*.87:.34,et).rotateY(-Z).translate(Q,Y,V);const st=[];for(const tt of[-1,1]){const ot=new lt(Q,Y*v(i0,.54,.81),V),ht=Math.min(v(i0,.131,.178),2.48-tt*B),ut=(pt,vt,xt)=>new lt(Q+pt*E0.ax+tt*vt*E0.cx,xt,V+pt*E0.az+tt*vt*E0.cz),dt=ut(W?.058+tt*.015:tt*.023,ht*.53,Y*v(i0,1.02,1.35)),bt=ut(W?.046:tt*.017,ht,Y*v(i0,1.14,1.52));for(const pt of[new xi(ot,dt),new xi(dt,bt)]){const{start:vt,end:xt}=pt;E(vt.x,vt.y,vt.z,xt.x,xt.y,xt.z,vt===ot?.005:.003,vt===ot?.003:.0013,k),st.push(pt)}}const O=new lt;for(let tt=ct;tt<U.mats.length;tt++){const ot=U.mats[tt],ht=tt-ct;ht%9===8?O.set(Q,Y*v(n0,.76,1),V):st[ht%4].at(v(n0,.08,1),O),ot.setPosition(O);const ut=Math.min(W?1.03:1.2,O.y/.066);ot.scale(O.setScalar(ut));const dt=ie.smoothstep(ot.elements[13],Y*.65,Y*1.28);U.cols[tt].multiplyScalar(.57+.82*dt),U.cols[tt].r*=1.21+.55*dt}};for(let q=0;q<22;q++){const W=2.39-q*.226+v(Wt,-.016,.016),$=ie.smoothstep(Math.abs(W),.54,1.64);t0(W,!0,v(Wt,.15,.34)+.42*$),t0(W,!1,v(Wt,.28,.62))}const Zt=Xt(22032),v0=Xt(25381),q0=new lt;for(const[q,W,$]of[[-2.85,.086,.63],[-2.9,.31,.94],[-2.81,.48,.74],[-2.96,.71,.68]]){const[B,N]=ft(E0,v(Zt,-2.955,-2.84),.36+(W-.36)*.36),[Q,V]=ft(E0,q,W);E(B,0,N,Q,$,V,.014,.003,k);for(let H=0;H<6;H++){const Y=.38+H*.101,U=new lt(B+(Q-B)*Y,$*Y,N+(V-N)*Y),ct=v(Zt,-.115,.095),rt=(H%2?-1:1)*v(Zt,.085,.19),et=U.clone().add(new lt(ct*E0.ax+rt*E0.cx,v(Zt,.075,.185),ct*E0.az+rt*E0.cz));E(U.x,U.y,U.z,et.x,et.y,et.z,.004,.0015,k);for(let Z=0;Z<Math.round(52*P);Z++){q0.lerpVectors(U,et,v(v0,.17,1));const st=he(v0,2).multiplyScalar(v(v0,.53,1.14));st.b*=1.29,I0(h,q0.x,q0.y,q0.z,v(v0,.35,2.18),Z*2.4+H,v(v0,-.65,.65),v(v0,.046,.093),st)}}}{((B,N,Q,V,H)=>{for(let Y=0;Y<H*P;Y++){const U=y()*N,rt=(y()<.5?-1:1)*(Q-.03-Math.pow(y(),3)*.4),et=B.ox+B.ax*U+B.cx*rt,Z=B.oz+B.az*U+B.cz*rt;y()<.62?I0(b,et,V+.006,Z,-Math.PI/2+v(y,-.45,.45),y()*6.3,v(y,-.3,.3),v(y,.04,.065),ds(y).multiplyScalar(v(y,.85,1.25))):I0(x,et,V+.012,Z,-Math.PI/2+v(y,-.6,.6),y()*6.3,v(y,-.6,.6),v(y,.07,.11),new P0(v(y,.42,.58),v(y,.28,.38),v(y,.1,.16)))}})(yo,ns,eo,Ce,64);const W=Xt(60613);((B,N,Q,V,H,Y)=>{for(let U=0;U<Y;U++){const ct=v(W,N,Q),et=(U%2===0?-1:1)*(V-v(W,.28,.8)),Z=Math.round(v(W,7,15));for(let st=0;st<Z;st++){const O=Math.pow(W(),.7)*v(W,.16,.32),tt=W()*Math.PI*2,ot=ct+Math.cos(tt)*O*1.6,ht=Math.max(-V+.22,Math.min(V-.22,et+Math.sin(tt)*O)),ut=B.ox+B.ax*ot+B.cx*ht,dt=B.oz+B.az*ot+B.cz*ht;if(W()<.72)I0(b,ut,H+.006+st*4e-4,dt,-Math.PI/2+v(W,-.3,.3),W()*6.3,v(W,-.25,.25),v(W,.075,.11),ds(W).multiplyScalar(v(W,1,1.3)));else{const pt=W()<.5?new P0(v(W,.5,.62),v(W,.33,.42),v(W,.1,.15)):new P0(v(W,.32,.42),v(W,.2,.26),v(W,.08,.12));I0(x,ut,H+.02,dt,-Math.PI/2+v(W,-.7,.7),W()*6.3,v(W,-.9,.9),v(W,.11,.16),pt)}}}})(yo,1,ns-.3,eo,Ce,3)}const b0=[],V0=()=>{if(!b0.length)return;const q=Xt(31702974),W=new lt,$=Math.atan2(-W0.ax,-W0.az);for(let B=0;B<Math.round(1888*P);B++){const[N,Q]=b0[B%b0.length];W.lerpVectors(N,Q,v(q,.06,1));const[V,H]=O0(W0,W.x,W.z),Y=Math.min(.79+V,-.18-V,-H-.97),U=Math.min(v(q,.122,.202),.83*Y),ct=(q()<.21?new P0(.117,.17,.072):new P0(.057,.094,.053)).multiplyScalar(v(q,.72,1.56)),rt=$+v(q,-1.3,1.3);Cs.set(v(q,.92,2.97),rt,v(q,-1.06,1.06),"YXZ"),Uo.set(U*v(q,1.46,1.87),U,U),h.add(Ao.compose(W,$s.setFromEuler(Cs),Uo),ct)}},z0=(q,W,$)=>{const B=q<0,N=Xt(B?2363:2974),Q=Xt(B?29742363:23632974),V=(ct,rt,et)=>{const[Z,st]=ft(W0,ct,q*rt);return new lt(Z,et,st)},H=[],Y=(ct,rt,et,Z=0)=>{E(ct.x,ct.y,ct.z,rt.x,rt.y,rt.z,et,et*.72);for(let st=0;st<Z;st++){const O=ct.clone().lerp(rt,(st+v(N,.27,.99))/Z),[tt,ot]=O0(W0,O.x,O.z),ht=tt>.301,ut=ot*q<1.048,dt=ot*q+v(N,ut?-.185:-.121,.132),bt=!B&&O.y<2.64&&!ut?Math.max(1.159,dt):dt,pt=tt+v(N,-.087,.104),vt=ht?O.y-v(N,.05,.151):ut?Math.max(To.gateway.top+.155-.145*(bt/.98)**2,O.y+v(N,.036,.104)+.065*Math.sin(8*ot)**4):O.y+v(N,-.108,.143),xt=V(ht?v(N,.32,.383):!B&&bt>1.19?Math.min(pt,-.03):pt,bt,vt);E(O.x,O.y,O.z,xt.x,xt.y,xt.z,.0034,.0014),H.push([O,xt,N()<.4&&xt.y>2.25])}return rt};if(B){const ct=Y(V(-.198,1.74,0),V(-.202,1.81,.52),.043),rt=Y(ct,V(-.216,1.762,.937),.031),et=Y(rt,V(-.213,1.32,1.32),.021),Z=Y(et,V(-.223,1.22,1.87),.013),st=Y(Z,V(-.152,1.31,2.285),.011),O=Y(rt,V(-.224,1.914,1.56),.022),tt=Y(O,V(-.205,1.745,2.285),.013),ot=Xt(31702363),ht=(St,Tt,jt)=>{const _t=Y(St,V(v(ot,-.509,-.431),Tt,jt),.011);for(let Pt=0;Pt<8;Pt++){const Rt=Pt*2.4+ot(),c0=V(v(ot,-.611,-.376),Math.max(1.089,Tt+v(ot,.184,.342)*Math.cos(Rt)),jt+v(ot,.174,.331)*Math.sin(Rt)),Yt=St.clone().lerp(_t,v(ot,.71,1));b0.push([Yt,Y(Yt,c0,.005)])}};ht(et,1.41,1.597),ht(Z,1.306,1.911),ht(st,1.772,2.134),ht(tt,2.254,2.112),ht(O,1.858,1.711),ht(O,2.276,1.473),ht(O,2.649,1.884),ht(rt,2.115,1.034);const ut=Y(ct,V(-.291,2.11,.753),.023),dt=Y(ut,V(-.32,2.387,1.052),.015),bt=Y(dt,V(-.244,2.566,1.665),.011);ht(dt,2.37,1.085),ht(bt,2.535,1.637),ht(tt,2.034,1.927),ht(et,1.706,1.551),Y(tt,V(.05,1.376,2.37),.009,8),Y(tt,V(.13,2.153,2.28),.008,7);const pt=Y(st,V(.064,1.128,2.62),.01,6),vt=Y(pt,V(.241,1.462,2.435),.008,6);Y(vt,V(.277,1.124,2.205),.006,7),Y(pt,V(-.021,1.345,2.712),.007,5);let xt=pt;for(const St of[.932,.745,.556,.367,.178,-.011,-.2]){const Tt=To.gateway.top+.08-.145*(St/.98)**2;xt=Y(xt,V(.187+.012*Math.sin(St*6),St,Tt+.009),.009,3),St===.745&&Y(xt,V(.383,.619,2.629),.004,3)}}else{const ct=Y(V(-.191,1.43,0),V(-.192,1.356,.72),.023),rt=Y(ct,V(-.193,1.536,1.53),.018),et=Y(rt,V(-.22,1.295,2.231),.013),Z=Y(et,V(.005,1.16,2.555),.011,8);Y(Z,V(.091,1.167,2.353),.008,5),Y(Z,V(.015,1.576,2.68),.009,6);const st=Y(Z,V(.176,.924,2.516),.007,2),O=Y(st,V(.197,.705,2.567),.006,3);Y(O,V(.337,.34,2.65),.005,2),Y(et,V(-.122,1.77,2.448),.008,6),Y(et,V(.025,1.181,2.289),.007,6)}const U=new lt;for(let ct=0;ct<W;ct++){const[rt,et]=H[ct%H.length];U.lerpVectors(rt,et,v(Q,.195,1));const Z=he(Q,ct%5?1:2).multiplyScalar(v(Q,.62,1.28)),[st,O]=O0(W0,U.x,U.z),tt=Math.abs(O)<1.106&&st<.329,ot=tt?v(Q,.66,1.257):v(Q,.45,2.67);I0(h,U.x,U.y,U.z,ot,ct*2.4,v(Q,-.39,.39),v(Q,.059,tt?.105:.128),Z)}for(let ct=0;ct<$;ct++){const[rt,et,Z]=H[ct%H.length],st=Z&&Q()<(B?.67:.48);U.lerpVectors(rt,et,v(Q,st?.78:.68,1));const O=st?new P0(v(Q,.26,.55),v(Q,.012,.04),v(Q,.17,.38)):he(Q,1).multiplyScalar(v(Q,.44,1));I0(m,U.x,U.y,U.z,Q()*6,Q()*6,Q()*6,v(Q,.021,st?.043:.05),O)}},a0=[],C0=[];for(const q of o.climbers){const W=q.q[0]-q.p[0],$=q.q[1]-q.p[1],B=Math.hypot(W,$);if(B<1)continue;const N=W/B,Q=$/B,[V,H]=Is(...q.p),Y=V>29&&V<29.6&&H<-1.7&&H>-2.1,U=q.p[0]===-184.28&&q.p[1]===9.32&&q.q[0]===-187.71&&q.q[1]===11.38;if(q.shadeHost){const Tt=Ho.climbers.find(D0=>D0.id==="np-bougainvillea-3"),[jt,_t]=Tt.at,Pt=(D0,R0,k0)=>new lt(jt+N*D0+q.n[0]*k0,R0,_t+Q*D0+q.n[1]*k0),Rt=(D0,R0,k0)=>E(D0.x,D0.y,D0.z,R0.x,R0.y,R0.z,k0,.8*k0),c0=Xt(42205),Yt=Xt(42204);let S0=Pt(0,e1-.05,.08);const Q0=Pt(-.04,1.04,.41);Rt(S0,Q0,.039),S0=Q0;const g0=Tt.from,G0=19;for(let D0=0;D0<=G0;D0++){const R0=D0/G0,k0=g0+R0*(Tt.height-g0-.19),X0=Pt(.102*Math.sin(9*R0),k0,.425+.028*Math.sin(19*R0));Rt(S0,X0,.037-.027*R0),S0=X0;for(const xe of[-1,1]){const te=ie.smoothstep(k0,3.69,4.15),J0=xe<0?.52:.58,F0=ie.lerp(J0,Tt.spread*.5-.11,te),ae=v(c0,-.12,.18),$0=Pt(xe*v(c0,.04,F0*.57),k0+ae,.49);Rt(X0,$0,.012);const ge=k0>3.7?.63:.23;for(let be=0;be<7;be++){const ne=Math.min(.14+te*.15,Tt.height-k0-.03),ye=Pt(xe*v(c0,.02,F0),k0+v(c0,-.21,ne),v(c0,.49,.8));Rt($0,ye,.005);const ke=c0()<ge;for(let Re=0;Re<Math.ceil(14*P);Re++){const je=Re%4===0?X0.clone().lerp($0,Yt()):$0.clone().lerp(ye,Yt());I0(h,je.x,je.y,je.z,Yt()*6,Re*2.4,Yt()*6,v(Yt,.082,.152),he(Yt,1)),ke&&Re%2===0&&(je.lerp(ye,v(Yt,.72,.97)),I0(m,je.x,je.y,je.z,Yt()*6,Re*2.4,Yt()*6,v(Yt,.041,.069),ds(Yt)))}}}}}const ct=q.p[0]===-165.46&&q.p[1]===31.77||q.p[0]===-169.17&&q.p[1]===34.08||q.p[0]===-173.11&&q.p[1]===35.51,rt=q.shadeHost||U||ct||V>8&&V<26.1&&Math.abs(H)<2.3||Y?s0():void 0,[et,Z]=O0(E0,...q.p),st=Math.hypot(et+3.384,Z-2.459)<.05&&Math.abs(B-17.1)<.05&&Math.abs(q.top-1.95)<.01,[O,tt]=O0(Po,...q.p),ot=Math.abs(O-1.205)<.02&&Math.abs(tt+1.261)<.02,[ht,ut]=O0(we,...q.p),dt=Math.abs(ht+8.048)<.01&&Math.abs(ut+1.904)<.01&&Math.abs(B-6)<.01,[bt,pt]=O0(ee,...q.p),vt=Math.abs(bt+15.2)<.06&&Math.abs(B-4.664)<.02,xt=(vt||Math.abs(bt+10.57)<.05&&Math.abs(B-4.5)<.01)&&pt>1.8&&pt<2.3&&q.base===void 0,St=Math.max(1,Math.floor(B/3.2));for(let Tt=0;Tt<St;Tt++){const jt=a()>.8&&q.base===void 0;if(jt&&!dt&&!xt)continue;const Pt=jt?xt?vt?2.649977:2.82019:3.48:(Tt+.5)*(B/St)+(q.base===void 0?v(a,-.6,.6):0),Rt=jt?0:q.base===void 0?v(a,1.4,2.6):B,c0=q.p[0]+N*(q.stemAt??Pt)+q.n[0]*.12,Yt=q.p[1]+Q*(q.stemAt??Pt)+q.n[1]*.12;if(n(c0,Yt,.05))continue;const S0=st&&Tt===0?s0():void 0,Q0=q.top===2.42&&q.base===1.65&&Math.abs(O0(W0,...q.p)[0]-.16)<.001,g0=h.mats.length,G0=m.mats.length,D0=Q0?Co([M,h.mats,h.cols,m.mats,m.cols]):void 0,R0=xt?Co([M,h.mats,h.cols,m.mats,m.cols]):void 0,k0=0;E(c0-q.n[0]*.06,k0,Yt-q.n[1]*.06,c0-q.n[0]*.04,q.top*.7,Yt-q.n[1]*.04,.045,.028);const X0=dt?Co([M,h.mats,h.cols,m.mats,m.cols]):void 0;for(let te=0;!jt&&te<2;te++){const J0=v(a,-.5,.5);a(),E(c0-q.n[0]*.04,q.top*.45,Yt-q.n[1]*.04,c0+N*J0-q.n[0]*.03,q.top-v(a,.3,.6),Yt+Q*J0-q.n[1]*.03,.018,.01)}const xe=Math.round(Rt*62*P);for(let te=0;te<xe;te++){const J0=v(a,-.5,.5)*Rt,F0=Math.pow(a(),.7),ae=q.top+.2-F0*(q.base===void 0?Math.min(2.4,q.top*.85):q.top-q.base)*(.55+.45*Math.cos(J0*1.4));if(ae<.25)continue;const $0=.08+v(a,0,.3)*(1-F0*.6)+(ae>q.top-.25?v(a,-.35,.05):0),ge=v(a,.14,.26),be=a(),ne=Math.round(v(a,14,26)),ye=ds(a);be<.25&&ye.setRGB(v(a,.42,.55),v(a,.01,.03),v(a,.08,.14));for(let ke=0;ke<ne+14;ke++){const Re=v(a,-1,1)*ge,je=v(a,-1,.6)*ge,Qe=v(a,-.4,1)*ge,_o=q.p[0]+N*(Pt+J0+Re)+q.n[0]*($0+Qe),ko=ae+je,Bo=q.p[1]+Q*(Pt+J0+Re)+q.n[1]*($0+Qe);if(ko<.15||n(_o,Bo,-.05)&&ko<2)continue;const os=ot&&O0(Po,_o,Bo)[0]<1.99?Co([h.mats,h.cols,m.mats,m.cols]):void 0;if(ke<ne){const Yn=ye.clone().multiplyScalar(v(a,.8,1.15));I0(m,_o,ko,Bo,a()*6,a()*6,a()*6,v(a,.045,.07),Yn)}else I0(h,_o,ko,Bo,a()*6,a()*6,a()*6,v(a,.08,.12),he(a,1));os==null||os()}}if(R0){const te=jt?vt?910:1036:h.mats.length-g0,J0=jt?vt?1329:1464:m.mats.length-G0;R0();const F0=Xt(vt?24612455:24552800),ae=(ke,Re,je)=>new lt(q.p[0]+N*ke+q.n[0]*je,Re,q.p[1]+Q*ke+q.n[1]*je),$0=(ke,Re,je)=>E(ke.x,ke.y,ke.z,Re.x,Re.y,Re.z,je,.56*je),ge=ae(Pt,-.01,.103),be=ae(Pt,.91,.142);$0(ge,be,.033);const ne=[];for(const[ke,Re]of[[-.64,1.86],[-.44,1.52],[-.13,2.08],[.23,1.75],[.39,2.03],[.74,1.74]]){const je=Re+(vt?.93+.42*ke:0),Qe=ae(Pt+ke*.38,je*.79,.175);$0(be,Qe,.014);const _o=ae(Pt+ke,je,v(F0,.19,.27));$0(Qe,_o,.009);for(let ko=0;ko<12;ko++){const Bo=Qe.clone().lerp(_o,.08+ko/12),os=Bo.clone().addScaledVector(new lt(N,0,Q),v(F0,-.18,.18)).addScaledVector(new lt(q.n[0],0,q.n[1]),v(F0,.015,.16));os.y+=v(F0,-.205,.12),$0(Bo,os,.0035),ne.push([Bo,os])}}const ye=()=>{const ke=new lt;for(let Re=0;Re<te+J0;Re++){const je=Re>=te,[Qe,_o]=ne[Re%ne.length];ke.lerpVectors(Qe,_o,v(F0,je?.71:.06,1));const ko=je?ds(F0).multiplyScalar(v(F0,.36,.83)):he(F0,1).multiplyScalar(v(F0,.66,1.04));je&&(ko.g*=.6),I0(je?m:h,ke.x,ke.y,ke.z,F0()*6.28,F0()*6.28,F0()*6.28,je?v(F0,.022,.044):v(F0,.082,.124),ko)}};jt?a0.push(ye):ye()}if(D0){const te=h.mats.length-g0,J0=m.mats.length-G0;D0(),z0(Math.sign(O0(W0,...q.p)[1]),te,J0)}if(X0){X0();const te=Xt(24642265),J0=Xt(25392196),F0=(ne,ye,ke)=>new lt(c0+N*ne+q.n[0]*(ke-.12),ye,Yt+Q*ne+q.n[1]*(ke-.12)),ae=(ne,ye,ke,Re)=>E(ne.x,ne.y,ne.z,ye.x,ye.y,ye.z,ke,Re),$0=F0(0,q.top*.7,.08),ge=[[[-.17,1.59],[-.42,1.81],[-.79,1.84],[-1.12,2.02]],[[-.32,1.37],[-.55,1.43],[-.81,1.27],[-.94,1.04]],[[.09,1.68],[.34,1.89],[.68,1.97],[.97,1.84],[1.12,1.65]],[[.26,1.42],[.52,1.29],[.67,1.04]],[[-.04,1.21],[.14,1.03],[.12,.87]]],be=new lt;for(const ne of ge){let ye=$0;for(const[ke,[Re,je]]of ne.entries()){const Qe=F0(Re,je,v(te,.16,.24));ae(ye,Qe,.015-.002*ke,.013-.002*ke);const _o=ke===0?4:7;for(let ko=0;ko<_o;ko++){const Bo=ye.clone().lerp(Qe,(ko+.5)/_o),os=F0(Re+v(te,-.165,.173),je+v(te,-.155,.128),v(te,.25,.46));ae(Bo,os,.004,.0017);const Yn=te()<(je>1.66?.42:.14),O1=Math.round(28*P);for(let Xn=0;Xn<O1;Xn++){be.lerpVectors(Bo,os,Math.sqrt((Xn+J0())/O1));const ql=he(J0,J0()<.37?2:1).multiplyScalar(v(J0,.72,1.48));I0(h,be.x,be.y,be.z,v(J0,.38,2.62),Xn*2.4,J0()*6.28,v(J0,.058,.11),ql)}if(Yn)for(let Xn=0;Xn<Math.round(8*P);Xn++)be.lerpVectors(Bo,os,v(J0,.72,1)),I0(m,be.x,be.y,be.z,J0()*6,J0()*6,J0()*6,v(J0,.028,.054),new P0(v(J0,.65,.94),v(J0,.045,.137),.027))}ye=Qe}}}if(!jt){for(const te of[1.2,2,2.8]){if(dt||R0||q.base!==void 0||te>q.top-.15||te<k0+.3)continue;const J0=q.p[0]+N*Pt+q.n[0]*.035,F0=q.p[1]+Q*Pt+q.n[1]*.035;S.obox(J0,F0,N,Q,Rt+.4,.008,te-.004,te+.004)}S0==null||S0(),_.push({x:c0,z:Yt,kind:"cicada"})}}if(st){const Tt=Xt(2203),jt=Xt(22033),_t=Math.atan2(q.n[0],q.n[1]),Pt=(Rt,c0,Yt,S0=!1)=>{const Q0=It(Rt.map(([G0,D0],R0)=>{const[k0,X0]=O0(E0,q.p[0]+N*G0+q.n[0]*.094,q.p[1]+Q*G0+q.n[1]*.094);return[k0,X0,D0,c0*.79**R0]})),g0=Rt[0][0]>2.5;for(let G0=Yt;G0<Rt.length;G0++)for(let D0=0;D0<4;D0++){const R0=Q0.getPoint((G0-1+(D0+.85)/4)/(Rt.length-1)),k0=(D0%2?-1:1)*v(jt,.041,.133),X0=v(jt,.014,.06),xe=R0.clone().add(new lt(N*k0+q.n[0]*X0,v(jt,-.17,.08),Q*k0+q.n[1]*X0));E(R0.x,R0.y,R0.z,xe.x,xe.y,xe.z,.005,.0018,k);for(let te=0;te<Math.round(17*P);te++){const{x:J0,y:F0,z:ae}=R0.clone().lerp(xe,Tt());S0&&te%5===0&&I0(m,J0,F0,ae,Tt()*6,Tt()*6,Tt()*6,.051,ds(Tt));const $0=te%3?2.68:.42;I0(h,J0,F0,ae,$0+v(Tt,-.24,.24),_t+v(Tt,-.42,.42),v(Tt,-1.18,1.18),v(Tt,.094,g0?.188:.158),he(Tt,1).multiplyScalar(v(Tt,.21,g0?.57:.76)))}}};Pt([[1.04,-.025],[1.13,.45],[1.27,.9],[1.5,1.12],[1.79,1.16],[2,1.46],[1.96,1.94]],.056,5),Pt([[1.27,.9],[1.12,1.32],[.86,1.69],[.53,1.92]],.035,3),Pt([[1.13,.45],[.86,.69],[.84,1.12],[.89,1.56],[.68,1.91]],.027,4),Pt([[.53,1.92],[.43,2.02],[.31,1.95],[.25,1.72]],.018,1,!0),Pt([[1.79,1.16],[1.58,1.32],[1.46,1.57],[1.32,2.06]],.019,2),Pt([[1.96,1.94],[2.18,2.02],[2.21,1.7],[2.13,1.46]],.015,1),Pt([[3.23,-.025],[3.36,.33],[3.64,.48],[3.71,.84],[3.69,1.37],[3.71,1.78],[3.71,2.05]],.044,3),Pt([[3.64,.48],[3.51,.69],[3.25,.76],[3.18,1.17],[3.2,1.58],[3.14,1.87]],.024,3),Pt([[3.25,.76],[3.49,1.03],[3.67,1.37],[3.71,1.78]],.019,2),Pt([[3.71,1.78],[3.47,1.88],[3.24,1.96],[3.03,1.84]],.022,1),Pt([[3.69,1.37],[3.55,1.58],[3.37,1.4],[3.45,1.12]],.016,1),Pt([[3.71,1.78],[3.6,1.94],[3.71,1.97],[3.69,1.82]],.016,1)}if(rt==null||rt(),U)for(const Tt of[1,-1]){const jt=Tt<0,_t=jt?"np-bougainvillea-1":"np-bougainvillea-2",Pt=Ho.climbers.find(R0=>R0.id===_t),[Rt,c0]=Pt.at,Yt=Xt(wn(_t)),S0=Xt(wn(_t+"-leaves")),Q0=(R0,k0,X0)=>new lt(Rt+N*Tt*R0+q.n[0]*X0,k0,c0+Q*Tt*R0+q.n[1]*X0),g0=(R0,k0,X0)=>E(R0.x,R0.y,R0.z,k0.x,k0.y,k0.z,X0,.78*X0);let G0=Q0(0,Oo-.04,.108);const D0=22;for(let R0=0;R0<D0;R0++){const k0=.58+(Pt.height-.72)*R0/(D0-1);if(k0<Oo+.32)continue;const X0=k0>2.67&&k0<3.98,xe=X0?(jt?.024:-.114)+.018*Math.sin(R0*1.44):.095+.05*Math.sin(R0*.81),te=Q0(xe,k0,.12+.02*Math.cos(R0));if(g0(G0,te,.038-.025*R0/D0),G0=te,X0){C0.push({joint:te,side:Tt,node:Q0});continue}const J0=k0>3.98,F0=J0?jt?.98:.85:.52,ae=Q0(v(Yt,.08,F0*.67),k0+.05,J0?.35:.28);g0(te,ae,.011);const $0=k0>(jt?3.9:3.1)||k0>1.7&&Yt()<.19;for(let ge=0;ge<(J0?28:14);ge++){const be=Q0(v(Yt,.03,F0),k0+v(Yt,-.17,J0?.23:.14),J0?v(Yt,.46,.82):v(Yt,.32,.67));g0(ae,be,.004);for(let ne=0;ne<Math.ceil(10*P);ne++){const ye=ae.clone().lerp(be,S0());if(I0(h,ye.x,ye.y,ye.z,S0()*6,S0()*6,S0()*6,v(S0,.075,.124),he(S0,1)),$0&&ne%2===0){const ke=ae.clone().lerp(be,v(S0,.72,1));I0(m,ke.x,ke.y,ke.z,S0()*6,S0()*6,S0()*6,v(S0,.044,.061),ds(S0))}}}}}}const K0=(q,W,$,B,N,Q=!1)=>{const V=q===-168.46&&W===11.7&&!yc(q,W);if(!V&&n(q,W,.3))return;const H=Xt(Math.round(q*1009+W*1709)),Y=Xt(Math.round(W*1777+q*379)),U=new lt(q+v(H,-.14,.14),$*.49,W+v(H,-.14,.14));Q&&(U.y=2.69);const ct=q===-193.2&&W===20.6?Oo-.04:Q||V?-.02:0;E(q,ct,W,U.x,U.y,U.z,.16,.11);const rt=N?6:5;for(let et=0;et<=rt;et++){const Z=et*2*Math.PI/rt+v(H,-.25,.25),st=et===rt?0:B*v(H,.36,.52),O=new lt(q+Math.cos(Z)*st,$*(et===rt?.87:v(H,.65,.78)),W+Math.sin(Z)*st);if(Q&&et<rt){const[,tt]=O0(we,O.x,O.z),ot=ie.smoothstep(tt,-2.12,-1.34);O.y+=ot*(.285+.033*Math.sin(3.7*Z)),O.x-=.11*ot*we.cx,O.z-=.11*ot*we.cz}E(U.x,U.y,U.z,O.x,O.y,O.z,.084,.043);for(let tt=0;tt<6;tt++){const ot=Z+tt*2.4,ht=B*v(H,.11,.27),ut=O.clone().add(new lt(ht*Math.cos(ot),B*v(H,-.025,.21),ht*Math.sin(ot)));E(O.x,O.y,O.z,ut.x,ut.y,ut.z,.034,.012);const dt=B*v(H,.14,.21),bt=Q&&et<rt?.68+.055*Math.sin(ot*3.7):.82;R(ut.x,ut.y,ut.z,dt*bt,.84);for(let pt=0;pt<18;pt++){const vt=pt*2.4+ot,xt=(pt+.5)/9-1,St=Math.sqrt(1-xt*xt),Tt=new lt(Math.cos(vt)*St,xt*.84,Math.sin(vt)*St).multiplyScalar(dt);Q&&et<rt&&(Tt.multiplyScalar(.93+.1*Math.cos(7*vt)),Tt.y+=dt*.09);const jt=ut.clone().addScaledVector(Tt,.53),_t=ut.clone().add(Tt);E(ut.x,ut.y,ut.z,_t.x,_t.y,_t.z,.011,.004);for(let Pt=0;Pt<Math.ceil(6+6*P);Pt++){const Rt=_t.clone().lerp(jt,Y()*.42);I0(h,Rt.x,Rt.y,Rt.z,v(Y,.55,2.25),Math.PI/2-vt+v(Y,-1.35,1.35),v(Y,-.75,.75),v(Y,.1,.18),he(Y,tt%3===0?2:0))}}}}return T.push({x:q,z:W,r:.3}),_.push({x:q,z:W,kind:"cicada"}),U},ue=(q,W,$)=>{const B=q+v(a,-.4,.4),N=W+v(a,-.4,.4);E(q,0,W,B,$,N,.26,.2,A),E(B,$-.6,N,B,$+.15,N,.3,.34,A);const Q=26;for(let V=0;V<Q;V++){const H=V%3===0,Y=H?v(a,.35,.75):v(a,-.45,.1),U=V*2.399+a()*.25;I0(r,B,$+(H?.12:0),N,Y,U,v(a,-.15,.15),(H?.75:1)*v(a,.9,1.15),he(a,2))}T.push({x:q,z:W,r:.35})},Se=(q,W,$)=>{E(q,0,W,q,$*.3,W,.12,.1);const B=new Fo(.06,.5,$-.7,10,6),N=B.getAttribute("position");for(let V=0;V<N.count;V++){const H=N.getY(V)/($-.7)+.5,Y=Math.sin(Math.min(1,(1-H)*1.25)*Math.PI*.5)*.5+.04,U=Math.atan2(N.getZ(V),N.getX(V)),ct=Y*(.9+.15*Math.sin(U*5+H*9));N.setXYZ(V,Math.cos(U)*ct,N.getY(V),Math.sin(U)*ct)}B.computeVertexNormals(),B.translate(q,.7+($-.7)/2,W),i.push(B);const Q=Math.round(1700*P);for(let V=0;V<Q;V++){const H=a(),Y=.6+H*($-.6),U=.55*Math.sin(Math.min(1,(1-H)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,ct=a()*Math.PI*2;I0(u,q+Math.cos(ct)*U,Y,W+Math.sin(ct)*U,v(a,-1.2,0),ct+Math.PI/2,v(a,-.5,.5),v(a,.13,.18),he(a,1))}},[B0,Ht]=ft(E0,-2.93,-.24);if(!n(B0,Ht,.3)){const q=Xt(22031),W=U=>{const ct=It(U),rt=k[k.length-1],{radialSegments:et,tubularSegments:Z}=rt.parameters,st=rt.getAttribute("position"),O=st.count-et-1,tt=new No,ot=[];for(let ht=1;ht<et-1;ht++)ot.push(0,ht+1,ht);return tt.setFromPoints(Array.from({length:et},(ht,ut)=>new lt().fromBufferAttribute(st,O+ut))),tt.setIndex(ot),tt.computeVertexNormals(),k.push(tt),{limb:ct,steps:Z,tube:rt}},{tube:$}=W([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),B=$.getAttribute("position"),N=$.getAttribute("normal"),Q=$.getAttribute("uv");for(let U=0;U<B.count;U++){const ct=B.getY(U),rt=N.getX(U),et=N.getZ(U),Z=rt*E0.cx+et*E0.cz,st=rt*E0.ax+et*E0.az;if(Q.setXY(U,-2+.112*st,.112*Z),ct<=.01||ct>=1.95)continue;const O=(ht,ut)=>1-ie.smoothstep(Math.abs(ct-ht),0,ut),tt=.025*O(.68,.66)-.017*O(1.42,.49),ot=.021*O(.11,.21)+.009*O(.79,.17)+(.009+.021*Math.max(0,st+.35*Z))*O(1.26,.24)+.012*O(1.8,.15);B.setXYZ(U,B.getX(U)+rt*ot+E0.cx*tt,ct,B.getZ(U)+et*ot+E0.cz*tt)}W([[-2.91,-.14,1.98,.101],[-2.88,-.49,2.21,.09],[-2.86,-.88,2.33,.084],[-2.81,-1.04,2.31,.067]]),W([[-2.86,-.88,2.33,.058],[-2.77,-.86,2.41,.055],[-2.69,-.94,2.42,.044]]),W([[-2.94,-.07,2.25,.086],[-2.92,-.14,2.58,.07],[-2.98,-.11,2.95,.046]]),W([[-2.86,.36,2.56,.063],[-2.86,.65,2.66,.059],[-2.88,.91,2.86,.043]]);const V=Xt(22034),H=new lt,Y=(U,ct,rt)=>{const{limb:et,steps:Z}=W([U,ct,rt]),st=[];for(let tt=0;tt<11;tt++){const ot=et.getPointAt(1-Math.floor((10-tt)/2)/Z),ht=tt*2.4+q(),ut=v(q,.083,.235),dt=ot.clone().add(new lt(ut*Math.sin(ht),v(q,-.08,.2),ut*Math.cos(ht)));E(ot.x,ot.y,ot.z,dt.x,dt.y,dt.z,.009,.003,k),st.push([ot,dt])}const O=Math.round(162*P)+Math.round(59*P);for(let tt=0;tt<O;tt++){const[ot,ht]=st[tt%st.length];H.lerpVectors(ot,ht,v(V,.56,1));const ut=Math.atan2(ht.x-ot.x,ht.z-ot.z)+2.4*Math.floor(tt/st.length),dt=ie.smoothstep(H.y,2.58,3.32),bt=he(V,1).multiplyScalar(v(V,.24,.55)+.19*dt);bt.r*=1.1,bt.b*=1.94,I0(h,H.x,H.y,H.z,v(V,.9,2.67),ut,v(V,-.72,.72),v(V,.13,.222),bt)}};Y([-2.88,-.49,2.21,.053],[-2.91,-.77,2.77,.039],[-2.85,-1.42,2.95,.014]),Y([-2.92,-.14,2.58,.062],[-2.89,-.55,2.95,.05],[-2.94,-.92,3.35,.023]),Y([-2.89,-.55,2.95,.032],[-2.73,-.93,2.87,.024],[-2.52,-1.1,3.17,.012]),Y([-2.92,-.14,2.58,.041],[-2.72,-.41,3.1,.031],[-2.53,-.54,3.28,.009]),Y([-2.98,-.11,2.95,.038],[-3.02,.09,3.17,.022],[-2.87,-.16,3.48,.01]),Y([-2.94,-.07,2.25,.044],[-2.66,.11,2.97,.034],[-2.63,.29,3.25,.011]),Y([-2.86,.36,2.56,.042],[-2.76,.53,3.06,.026],[-2.65,.68,3.35,.01]),Y([-2.86,.65,2.66,.033],[-2.93,.85,3.02,.02],[-2.84,1.08,3.19,.007]),Y([-2.88,.91,2.86,.036],[-2.83,1.18,2.79,.023],[-2.8,1.61,2.78,.009]),Y([-2.88,.91,2.86,.034],[-2.62,1.19,3.12,.019],[-2.45,1.4,3.35,.009])}K0(-149.3,37,4.6,2.6,!0),K0(-147.2,42.8,4.2,2.4,!0),K0(-168.46,11.7,6,3.4,!1),K0(-163,15.9,5.2,3,!1);{const $=25*Math.PI/180,B=(V,H,Y)=>new lt(-175.35+V*Math.cos($)+Y*Math.sin($),e1+H,7-V*Math.sin($)+Y*Math.cos($)),N=(V,H=!1)=>{const Y=V.map(([bt,pt,vt])=>B(bt,pt,vt)),U=Y.length-1,ct=24,rt=[],et=[],Z=new lt,st=new lt(0,1,0),O=(bt,pt,vt,xt,St=!1)=>{const Tt=new lt(1,0,0).cross(pt).normalize(),jt=pt.clone().cross(Tt),_t=rt.length;for(let Pt=0;Pt<ct;Pt++){const Rt=2*Math.PI*Pt/ct,c0=Rt+.24*xt+.09*Math.sin(3*xt);Z.copy(jt).multiplyScalar(Math.cos(Rt)).addScaledVector(Tt,Math.sin(Rt));const Yt=Math.pow(.5+.5*Math.cos(7*c0+Math.sin(3*Rt)),4),S0=Math.hypot(2.65*Math.sin(.5*(Rt-1.25-.42*Math.sin(xt))),4.3*(xt-U*.62)),Q0=.16*(1-ie.smoothstep(S0,.05,.59)),g0=.037*Math.sin(3*c0)+.023*Math.sin(5*c0+.8),G0=St?vt:vt*(.935+g0-.128*Yt-Q0);if(rt.push(bt.clone().addScaledVector(Z,G0)),!_t)continue;const D0=_t+Pt,R0=_t+(Pt+1)%ct;et.push(D0-ct,D0,R0,D0-ct,R0,R0-ct)}};for(let bt=0;bt<=U*6;bt++){const pt=bt/6,vt=Math.min(U-1,Math.floor(pt)),xt=Y[vt].clone().lerp(Y[vt+1],pt-vt),St=Y[vt+1].clone().sub(Y[vt]).normalize();bt===U*6?St.copy(st):vt>0&&bt%6===0&&St.add(Y[vt].clone().sub(Y[vt-1]).normalize()).normalize();const Tt=ie.lerp(V[vt][3],V[vt+1][3],pt-vt);O(xt,St,Tt,pt)}const tt=Y[U],ot=V[U][3],ht=(bt,pt)=>O(tt.clone().addScaledVector(st,bt*ot),st,pt*ot,U+bt,!0);H?(ht(.45,.835),ht(.86,.49)):(ht(.38,.9),ht(.7,.71),ht(.77,.59),ht(.69,.49));const ut=new No().setFromPoints(rt);ut.setIndex(et),ut.computeVertexNormals(),M.push(ut);const dt=(bt,pt)=>{const vt=new No().setFromPoints(bt),xt=[];for(let St=1;St<ct-1;St++)xt.push(0,pt?St:St+1,pt?St+1:St);return vt.setIndex(xt),vt.computeVertexNormals(),vt};M.push(dt(rt.slice(0,ct),!0)),(H?M:Ft).push(dt(rt.slice(-ct),!1))};N([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),N([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),N([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),N([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),N([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const Q=Xt(122205);for(const[V,H,Y,U]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const ct=B(V,H,Y);for(let rt=0;rt<16;rt++){const et=rt*2.4;I0(h,ct.x+U*.68*Math.cos(et),ct.y+U*.68,ct.z+U*.68*Math.sin(et),v(Q,.2,1.4),et,0,v(Q,.07,.14),he(Q,2))}}T.push({x:-175.35,z:7,r:.3}),_.push({x:-175.35,z:7,kind:"cicada"})}const e0=K0(-158.37,62.56,4,2.2,!0,!0);K0(-139,47,5,3,!1),K0(-166.5,79.7,4.2,2.4,!0);const w0=s0();ue(-188.4,75.6,9),w0();for(const[q,W,$]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12]])ue(q,W,$);const me=s0();ue(-190,12,10),Se(-187.5,22,9),Se(-187,18,8.5),me(),K0(-193.2,20.6,5.7,3.6,!1);for(const[q,W,$]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])Se(q,W,$);const Z0=(q,W,$)=>{for(let N=0;N<34;N++){const Q=N/34,V=.15+Q*1.15,H=new P0(v(a,.1,.14),v(a,.2,.25),v(a,.15,.19));I0(d,q,.04,W,-V,N*2.399+a()*.2,0,$*(1.05-Q*.45)*v(a,.9,1.1),H)}T.push({x:q,z:W,r:.35*$+.2})},oe=(q,W,$=1)=>{for(let B=0;B<12;B++){const N=a()*6.3,Q=v(a,.1,.6);E(q,0,W,q+Math.sin(N)*Math.sin(Q)*.5*$,Math.cos(Q)*.5*$,W+Math.cos(N)*Math.sin(Q)*.5*$,.012*$,.01*$),I0(d,q+Math.sin(N)*Math.sin(Q)*.5*$,Math.cos(Q)*.5*$,W+Math.cos(N)*Math.sin(Q)*.5*$,-Q-.2,N,v(a,-.3,.3),v(a,.5,.75)*$,he(a,0))}for(let B=0;B<4;B++){const N=q+v(a,-.25,.25),Q=v(a,.85,1.1)*$,V=W+v(a,-.25,.25);E(q,0,W,N,Q,V,.009*$,.005*$),I0(p,N,Q,V,0,a()*6,1.4,.06,new P0(.8,.28,.03))}T.push({x:q,z:W,r:.4})},re=s0();ue(-169.9,11.6,5.4),re();const Te=s0();ue(-169.7,28.4,4.3),Te(),oe(-178.87,26.5,2.4),oe(-178.15,26.19,2.1);const Ge=s0();oe(-172.2,28.4),Ge(),Z0(-178,28.1,.75);const qe=s0();Z0(-183.1,12.5,.9),qe(),Z0(-169.4,12.2,.7);const fe=(q,W,$,B,N,Q,V=0,H=0)=>{const Y=Math.hypot($-q,B-W),U=($-q)/Y,ct=(B-W)/Y,rt=new Xo(Y-V,N-.08,Q-.1);if(H>0){const Z=rt.getAttribute("position");for(let st=0;st<Z.count;st++)Z.getX(st)<0&&Z.setX(st,Z.getX(st)+H)}rt.rotateY(-Math.atan2(ct,U)),rt.translate((q+$-V*U)/2,(N-.08)/2,(W+B-V*ct)/2),i.push(rt);const et=Math.round(Y*Q*260*P);for(let Z=0;Z<et;Z++){const st=v(a,0,Y-V),O=a();let tt=v(a,-.5,.5)*Q,ot=v(a,.05,N);O<.4?ot=N+v(a,-.04,.02):tt=(O<.7?-.5:.5)*Q+v(a,-.03,.03);const ht=st<H?Co([u.mats,u.cols]):void 0;I0(u,q+U*st-ct*tt,ot,W+ct*st+U*tt,v(a,-1.5,1.5),a()*6.3,v(a,-1,1),.07*v(a,.8,1.2),he(a,1)),ht==null||ht()}for(let Z=.3;Z<Y-V;Z+=.6)T.push({x:q+U*Z,z:W+ct*Z,r:Q*.5+.05})};for(const[q,W,$]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const B=q<=.2?s0(!0):void 0,N=q===3.1?4.75-q:0;fe(...ft(we,q,1.23),...ft(we,W,1.23),$,.59,0,N);for(let Q=q+.28;Q<W;Q+=.47){const[V,H]=ft(we,Q,1.11),Y=Q<q+N?s0(!0):void 0;D(V,$-.1,H,.24,95,0,h,.072,{col:()=>new P0(.36,.45,.84),frac:.24,sc:p,size:.043}),Y==null||Y()}B==null||B()}{const q=Xt(22862540),W=new Xo(2,2,2,27,9,6).toNonIndexed(),$=W.getAttribute("position");for(let dt=0;dt<$.count;dt++){const bt=$.getX(dt),pt=$.getY(dt),vt=$.getZ(dt),xt=ie.smoothstep(pt,.35,1),St=1-ie.smoothstep(bt,-1,-.74),Tt=1.63+1.49*bt+St*(.093*vt*vt+.06*xt),jt=ie.smoothstep(Tt,2.02,3.1),_t=1.29-.15*St+.044*Math.sin(Tt*5+vt)+.024*Math.cos(13*Tt-vt)-.047*vt*vt,Pt=ie.lerp(_t,1.46,jt),Rt=pt===-1?-.01:.24+(Pt-.24)*(.5+.5*pt),c0=ie.clamp(.235+.2*Tt,.425,.835),Yt=1-ie.smoothstep(Rt-c0,.03,.35),S0=1.284+vt*(.235-.042*xt-.046*St)+.013*Math.sin(9*Tt+pt),Q0=ie.lerp(S0,1.23+.245*vt,jt),g0=ie.lerp(Q0,.984+.009*Math.sin(13*Tt),Yt*Math.max(0,-vt)),[G0,D0]=ft(we,Tt,g0);$.setXYZ(dt,G0,Rt,D0)}W.computeVertexNormals(),i.push(W);const B=new lt,N=new lt,Q=new lt,V=new lt,H=new lt,Y=new lt,U=new lt,ct=new vo,rt=new lt,et=new lt,Z=Xt(25402286),st=Xt(22862541),O=new zs(B,N,Q);for(let dt=0;dt<$.count;dt+=3){B.fromBufferAttribute($,dt),N.fromBufferAttribute($,dt+1),Q.fromBufferAttribute($,dt+2),O.getNormal(V);const bt=-V.x*we.cx-V.z*we.cz,pt=-V.x*we.ax-V.z*we.az,vt=Math.max(.08,bt,pt*1.52,V.y*.55),xt=Math.floor(685*Math.sqrt(P)*O.getArea()*vt+q());for(let St=0;St<xt;St++){U.lerpVectors(B,N,q()).lerp(Q,1-Math.sqrt(q()));const[Tt,jt]=O0(we,U.x,U.z);if(U.y<Math.min(.87,Math.max(.45,.26+.2*Tt)))continue;Y.set(0,1,0),Math.abs(V.y)>.94&&Y.set(1,0,0),Y.cross(V).normalize().applyAxisAngle(V,Z()*Math.PI);const _t=ie.smoothstep(U.y,.58,1.37),Pt=ie.smoothstep(Tt,2.16,3.1),Rt=ie.smoothstep(Tt,.31,2.95)*(.36+.64*_t),c0=he(Z,Z()<.26+.55*Rt?2:1).multiplyScalar((v(Z,.86,1.51)+.28*_t)*(1+.19*Rt));c0.r*=1+.28*_t+.21*Rt,c0.b*=1-.14*_t-.17*Rt;for(const Yt of[-1,1]){H.copy(Y).multiplyScalar(Yt).addScaledVector(V,v(Z,.27,.83)),H.y+=v(Z,-.21,.16)+.25*_t,H.normalize(),rt.crossVectors(H,V).normalize().applyAxisAngle(H,v(Z,-.62,.62)),ct.makeBasis(rt,H,et.crossVectors(rt,H));const S0=.89*(jt-.921);ct.scale(et.setScalar(Math.min(S0,v(Z,.049-.01*Pt,.09-.025*Pt)))).setPosition(U),u.add(ct,c0.clone().multiplyScalar(v(Z,.79,1.18)))}if(U.y>1.01&&jt<1.26&&st()<.031){const Yt=new P0(.35,.48,.91).multiplyScalar(v(st,.81,1.13));for(let S0=0;S0<4;S0++)I0(p,U.x,U.y,U.z,st()*6,S0*2.4,st()*6,v(st,.024,.043),Yt)}}}const tt=new Xo(2,2,2,20,9,5).toNonIndexed(),ot=tt.getAttribute("position");for(let dt=0;dt<ot.count;dt++){const bt=ot.getX(dt),pt=ot.getY(dt),vt=ot.getZ(dt),xt=4.033+.941*bt,St=ie.smoothstep(xt,3.1,3.44),Tt=ie.smoothstep(xt,3.77,4.38),jt=Tt*Math.sin(Math.PI*ie.clamp((xt-3.77)/1.31,0,1)),_t=vt*vt*ie.smoothstep(pt,.48,1),Rt=.588+(1.46+St*(.029+.019*Math.sin(xt*9+vt)-.043*_t)+jt*(.21-.109*_t+.016*Math.cos(21*xt))-.588)*(.5+.5*pt),c0=ie.smoothstep(Rt,.845,1.22),S0=1.23+(.245+St*(.009*Math.sin(xt*11+pt)-.046*_t)+jt*(.02-.08*pt*pt))*vt+St*(.042-.018*Tt)*(1-c0),[Q0,g0]=ft(we,xt,S0);ot.setXYZ(dt,Q0,Rt,g0)}tt.computeVertexNormals(),i.push(tt);const ht=Xt(22862544),ut=Xt(22862555);for(let dt=0;dt<ot.count;dt+=3){O.setFromAttributeAndIndices(ot,dt,dt+1,dt+2),O.getNormal(V);const bt=-V.x*we.cx-V.z*we.cz,pt=Math.max(0,bt,V.y*.36),vt=Math.floor(1990*Math.sqrt(P)*O.getArea()*pt+ht());for(let xt=0;xt<vt;xt++){U.lerpVectors(B,N,ht()).lerp(Q,1-Math.sqrt(ht()));const[St,Tt]=O0(we,U.x,U.z);if(U.y<.865)continue;const jt=ie.smoothstep(St,3.82,4.49),_t=v(ht,.042,.067)+jt*v(ht,.009,.032),Pt=Math.min(_t,.88*(5.02-St),.88*(Tt-.922));if(Pt<.029)continue;Y.set(0,1,0),Math.abs(V.y)>.94&&Y.set(1,0,0),Y.cross(V).normalize().applyAxisAngle(V,ht()*6.28),H.copy(Y).addScaledVector(V,v(ht,.36,1.12)),H.y+=v(ht,-.17,.56),H.normalize(),rt.crossVectors(H,V).normalize().applyAxisAngle(H,v(ht,-.58,.58)),ct.makeBasis(rt,H,et.crossVectors(rt,H)),ct.scale(et.setScalar(Pt)).setPosition(U);const Rt=ie.smoothstep(U.y,.86,1.45),c0=ie.smoothstep(St+.055*Math.sin(18*U.y),4.13,4.97),Yt=he(ht,ht()<.81-.19*jt?2:0);Yt.r*=1.31+.19*Rt-.09*jt,Yt.b*=.78-.09*Rt+.12*jt,Yt.multiplyScalar((v(ht,.94,1.82)+Rt*.42)*(.8+.2*Rt)*(1-.35*c0)),u.add(ct,Yt),bt>.55&&ut()<jt*(.13+.32*c0)*Rt&&(H.applyAxisAngle(V,v(ut,1.45,3.17)),rt.crossVectors(H,V).normalize(),ct.makeBasis(rt,H,et.crossVectors(rt,H)),ct.scale(et.setScalar(Pt*v(ut,.72,.98))).setPosition(U),u.add(ct,Yt.multiplyScalar(v(ut,1.15,1.45))))}}}const Fe=Xt(31702363),Oe=[],He=new Mo(new No,t.leaves),Ye=new Mo(He.geo,t.leaves),Ne=(q,W,$,B)=>{const N=Math.sin(17*q.x+11*q.y-6*q.z)*Math.cos(9*q.z+13*q.y),Q=ie.smoothstep(.54*$-.46*N,.31,.91),V=B?new P0(.083,.117,.068):new P0(.068,.093,.045);return W?V.lerp(B?new P0(.222,.272,.108):new P0(.184,.213,.076),.49+.34*$+.15*N):(V.lerp(B?new P0(.135,.147,.071):new P0(.099,.102,.048),Q),$<.17&&V.multiplyScalar(.66)),V.multiplyScalar(.61+.74*$+.15*N)},ze=q=>ie.smoothstep(Math.sin(13*q.x-8*q.z+9*q.y)*Math.cos(12*q.y+7*q.z)+.41*Math.cos(24*q.z-15*q.x-17*q.y)+.24*Math.sin(38*q.y+27*q.x),.24,1.06),De=Xt(317016),so=Xt(316716),xo=Xt(317018),co=new Mo(He.geo,t.leaves),js=(q,W,$,B,N=1)=>{const Q=(rt,et,Z,st)=>{E(rt.x,rt.y,rt.z,et.x,et.y,et.z,Z,st,k);const O=k[k.length-1].getAttribute("uv");for(let tt=0;tt<O.count;tt++)O.setX(tt,O.getX(tt)+2)},V=new lt(0,1,0).projectOnPlane(W).normalize().applyAxisAngle(W,v(B,-1.42,1.42)),H=q.clone().addScaledVector(V,N*v(B,.023,.057)).addScaledVector(W,N*v(B,.026,.043)),Y=N*v(De,.48,1.06),U=q.clone().lerp(H,v(De,.29,.73)).addScaledVector(W,N*v(De,-.007,.012));Q(q,U,.0048*Y,.0037*Y),Q(U,H,.0037*Y,.0029*Y);const ct=B()<.5?-1:1;for(const rt of[ct,-ct]){const et=V.clone().applyAxisAngle(W,rt*v(B,.25,1.2)),Z=H.clone().addScaledVector(et,N*v(B,.022,.052)).addScaledVector(W,N*v(B,.001,.014)),st=rt===ct?H:U.clone().lerp(H,v(De,0,1));Q(st,Z,.00275*Y,.0011*Y);const O=et.applyAxisAngle(W,rt*v(B,-.68,.92)).addScaledVector(W,v(B,.18,.66)).normalize(),tt=new lt().crossVectors(O,W).normalize().applyAxisAngle(O,v(B,-.61,.61)),ot=N*v(B,.032,.064);if(Ao.makeBasis(tt,O,tt.clone().cross(O)).scale(Uo.set(ot*v(B,.78,1.19),ot,ot)).setPosition(Z),Ye.add(Ao,Ne(Z,B()<.31,B(),$)),De()<.74){const ht=st.clone().lerp(Z,v(De,.14,.74)),ut=O.clone().applyAxisAngle(W,rt*v(De,.92,2.46)),dt=ht.clone().addScaledVector(ut,N*v(De,.004,.016));Q(ht,dt,.00155*Y,84e-5*Y),tt.crossVectors(ut,W).normalize().applyAxisAngle(ut,v(De,-1,1));const bt=N*v(De,.026,.056);Ao.makeBasis(tt,ut,tt.clone().cross(ut)).scale(Uo.set(bt*v(De,.79,1.35),bt,bt)).setPosition(dt),Ye.add(Ao,Ne(dt,De()<.23,De(),$).multiplyScalar(.83))}}};{const q=He.geo,W=[0,0,0],$=[-.008,.361,.061],B=[.009,.696,.013],N=[.023,1,-.174],Q=[W,[-.112,.073,-.011],[-.191,.146,-.02],[-.241,.241,-.031],[-.263,.363,-.039],[-.247,.47,-.048],[-.252,.527,-.055],[-.203,.673,-.078],[-.118,.819,-.111],[-.048,.901,-.132],N],V=[W,[.103,.056,-.015],[.192,.13,-.028],[.246,.252,-.038],[.259,.392,-.029],[.238,.51,-.014],[.246,.558,.001],[.202,.704,-.018],[.147,.785,-.042],[.075,.881,-.098],N],H=[],Y=[],U=[];for(const xt of[Q,V]){const St=H.length/3;for(const _t of[...xt,$,B]){const Pt=_t===W||_t===$||_t===B||_t===N;H.push(..._t),Y.push(Pt?2.5:xt===Q?2:3,_t[1])}const Tt=St+xt.length;for(const[_t,Pt,Rt]of[[Tt,St,St+3],[Tt,St+3,St+7],[Tt,St+7,Tt+1],[Tt+1,St+7,St+10]])xt===Q?Oe.push(_t,Rt,Pt):Oe.push(_t,Pt,Rt);const jt=(_t,Pt,Rt)=>{xt===Q?U.push(_t,Rt,Pt):U.push(_t,Pt,Rt)};for(let _t=St;_t<Tt-1;_t++){const Pt=xt[_t-St][1]<.5;jt(Pt?Tt:Tt+1,_t,_t+1),Pt&&xt[_t-St+1][1]>=.5&&jt(Tt,_t+1,Tt+1)}}q.setAttribute("position",new Ze(H,3)),q.setAttribute("uv",new Ze(Y,2)),q.setIndex(U),q.computeVertexNormals();const ct=s0();fe(...ft(W0,-.3,-1.6),...ft(W0,-3.7,-1.6),.74,.68),ct();const[rt,et]=ft(W0,-.44,-1.79);T.push({x:rt,z:et,r:.31});const Z=u.mats.length;fe(...ft(W0,-.3,1.6),...ft(W0,-3.7,1.6),1.1,.68),(vi=i.pop())==null||vi.dispose();const st=new Xo(2,2,2,32,7,8).toNonIndexed(),O=st.getAttribute("position");for(let xt=0;xt<O.count;xt++){const St=O.getX(xt),Tt=O.getY(xt),jt=O.getZ(xt),_t=.5+.5*Tt,Pt=ie.smoothstep(St,.76,1),c0=(.292+.08*ie.smoothstep(_t,.03,.21)+.021*Math.sin(31*St+7*jt-6*Tt)*Math.cos(15*Tt+9*jt))*(1-.19*_t**7),Yt=(.375-.156*ie.smoothstep(_t,.07,.27))*(1-St)/2+1.8*(1+St)+Pt*c0*Math.sqrt(Math.max(0,1-jt*jt)),S0=1.84-.047*Yt-.074*jt*jt+.042*Math.sin(5*Yt+jt)-.038*Pt,Q0=.572+.043*Math.cos(6*Yt+2*jt)+.066*Pt+.02*Math.sin(17*Yt+3*jt),g0=ie.lerp(Q0,S0,_t),[G0,D0]=ft(W0,-Yt,1.775-jt*c0+.008*Math.sin(11*Yt+Tt));O.setXYZ(xt,G0,g0,D0)}st.computeVertexNormals(),i.push(st);const tt=new zs,ot=new lt,ht=new lt,ut=new lt,dt=new lt,bt=new lt(0,1,0),pt=Xt(3170024);let vt=Z;for(let xt=0;xt<O.count;xt+=3){if(tt.a.fromBufferAttribute(O,xt),tt.b.fromBufferAttribute(O,xt+1),tt.c.fromBufferAttribute(O,xt+2),tt.getNormal(ot),ot.y<-.6)continue;const St=-(ot.x*W0.cx+ot.z*W0.cz),Tt=-(ot.x*W0.ax+ot.z*W0.az),jt=Math.max(.28,St,Tt,ot.y*.73),_t=Math.floor(1080*Math.sqrt(P)*jt*tt.getArea()+Fe());for(let Pt=0;Pt<_t;Pt++){if(ht.lerpVectors(tt.a,tt.b,Fe()).lerp(tt.c,1-Math.sqrt(Fe())),ht.y<.542)continue;const[Rt,c0]=O0(W0,ht.x,ht.z);if(Rt>-.32)continue;const Yt=Math.sin(12*Rt+7*c0-9*ht.y)*Math.cos(14*ht.y+7*Rt)+.46*Math.sin(25*Rt+18*c0+13*ht.y),S0=Fe()<.145+.095*Yt;dt.copy(Math.abs(ot.y)>.95?new lt(1,0,0):bt).cross(ot).normalize().applyAxisAngle(ot,Yt*2.1+v(Fe,-1.46,1.46)),ut.copy(dt).addScaledVector(ot,v(Fe,.45,1.35)),ut.y+=S0?.68:v(Fe,-.89,.07),ut.normalize(),dt.crossVectors(ut,ot).normalize().applyAxisAngle(ut,v(Fe,-.58,.58));const Q0=Math.min(.14,c0-1.26,2.32-c0),g0=ze(ht),G0=Math.min((S0?v(Fe,.023,.061):v(Fe,.038,.1))*(1-.48*g0),Math.max(0,Q0)/1.1,(ht.y-.508)/1.1),D0=new vo().makeBasis(dt,ut,dt.clone().cross(ut)).scale(new lt(G0*v(Fe,.71,1.32),G0,G0*v(Fe,.59,1.36))).setPosition(ht),R0=Ne(ht,S0,Fe(),!1),k0=ie.smoothstep(c0,1.66,2.04)*(1-Math.max(0,ot.y));if(R0.multiplyScalar((.86+.27*Yt+.19*(ht.y-1))*(1-.33*k0)*(1-.42*g0)),St>.52&&ht.y>.65&&ht.y<1.58&&xo()<.48+.38*g0){const X0=ut.clone().projectOnPlane(ot).normalize(),xe=Math.min(.068,Q0*.85);for(let te=0;te<2;te++){X0.applyAxisAngle(ot,v(xo,1.76,3.52));const J0=X0.clone().addScaledVector(ot,v(xo,.14,.42)).normalize(),F0=J0.clone().cross(ot).normalize().applyAxisAngle(J0,v(xo,-.66,.66)),ae=xe*v(xo,.54,1);Ao.makeBasis(F0,J0,F0.clone().cross(J0)).scale(Uo.set(ae*v(xo,.56,.97),ae,ae*.65)).setPosition(ht),co.add(Ao,Ne(ht,!1,xo(),!1).multiplyScalar(v(xo,.31,.73)))}}vt<u.mats.length?(Ye.add(D0,R0),u.mats[vt]=D0.scale(Uo.set(.54,.46,.54)).setPosition(ht.clone().addScaledVector(ot,-.013)),u.cols[vt++]=R0.multiplyScalar(.36)):He.add(D0,R0),(St>.66||Tt>.66)&&ht.y>.71&&ht.y<1.48&&Rt<-.54&&c0>1.34&&c0<2.15&&pt()<.027+.16*g0&&js(ht,ot,!1,pt,Math.min(1,(c0-1.26)/.2,(2.32-c0)/.2))}}}const fs=Le.x1-2.2;fe(Le.x0+.6,Le.z1-.55,fs,Le.z1-.55,.85,.7,fs- -175.3);const B1=s0();fe(Le.x0+.5,Le.z0+.8,Le.x0+.5,Le.z1-2.6,.95,.7),B1();const o1=s0();fe(Le.x0+1.2,Le.z0+.5,Le.x1-3,Le.z0+.5,.8,.6),o1();const V1=(q,W,$)=>{const{point:B,rise:N,dx:Q,dz:V}=un[q],{inset:H,depth:Y=.7,height:U=.9}=oc,ct=$-W,rt=2.31*q,et=ut=>{const dt=ut+rt;return U+.047*Math.sin(4.1*dt)+.039*Math.sin(7.6*dt+rt)+.024*Math.sin(15.1*dt)+(q>=4?.047:0)},Z=(ut,dt)=>Y*.41+Math.sin(Math.PI*dt)*(.072+.044*Math.sin(5.1*ut+rt)+.021*Math.cos(12*ut+3*dt))-.072*dt**6,st=new Xo(ct,1,1,Math.ceil(ct/.14),5,4),O=st.getAttribute("position");for(let ut=0;ut<O.count;ut++){const dt=O.getX(ut)+ct/2+W,bt=O.getY(ut)+.5,pt=O.getZ(ut)*2,vt=pt>0?Z(dt,bt):Y*.41-.039*bt**5;O.setY(ut,bt*(et(dt)-.044-.072*pt**4)),O.setZ(ut,pt*vt)}st.computeVertexNormals(),st.rotateY(-Math.atan2(V,Q));const[tt,ot]=B((W+$)/2,H);i.push(st.translate(tt,N,ot));const ht=Xt(2206e3+q);for(let ut=0;ut<ct*650*P;ut++){const dt=v(ht,W,$),bt=ht(),pt=bt<.32,vt=pt?1:v(ht,.14,.98),xt=pt?v(ht,-1,1):bt<.86?1:-1,St=xt*(xt>0?Z(dt,vt):Y*.41-.039*vt**5),[Tt,jt]=B(dt,H-St-v(ht,-.012,.049)),_t=vt*(et(dt)-.072*xt**4)+v(ht,-.032,.021),Pt=.5+.3*Math.sin(3.8*dt+rt)+.2*Math.sin(10.9*dt+rt),Rt=he(ht,ht()<.13+.52*Pt?2:1);Rt.r*=1.23+.32*Pt,Rt.g*=.68+.21*Pt,Rt.multiplyScalar((.54+.68*vt)*(.68+.69*Pt)),I0(u,Tt,N+_t,jt,ht()*6,ut*2.4,ht()*6,v(ht,.064,.11),Rt)}};for(const[q,W]of[[Eh,ol],[oc,un]]){const $=W===un,B=Xt($?22062204:22052204),{inset:N,depth:Q=.7,height:V=.9}=q;for(const H of q.edges){const{solid:Y,len:U,dx:ct,dz:rt,rise:et,point:Z}=W[H];for(const[st,O]of Y){const tt=st+($&&H===4?.48:st>0?.12:H===0?.15:-.08),ot=O-($?H===2?.48:H===8?.84:-.08:O<U||H===1?.12:H===6?.15:-.08);if($){V1(H,tt,ot);continue}const[ht,ut]=Z((tt+ot)/2,N),dt=new Xo(ot-tt,V-.075,Q-.12);dt.rotateY(-Math.atan2(rt,ct)),i.push(dt.translate(ht,et+(V-.075)/2,ut));for(let bt=0;bt<(ot-tt)*650*P;bt++){const pt=v(B,tt,ot),vt=B(),xt=V+.025*Math.sin(pt*6)+.013*Math.sin(pt*11),St=vt<.38?xt+v(B,-.036,.02):v(B,.09,xt),Tt=vt<.38?v(B,-.5,.5):vt<.82?-.46:.46,[jt,_t]=Z(pt,N+Q*Tt+v(B,-.025,.025)),Pt=he(B,B()<.22?2:1).multiplyScalar(.64+.52*St);I0(u,jt,et+St,_t,B()*6,bt*2.4,B()*6,v(B,.052,.092),Pt)}}}}{const q=(St,Tt,jt)=>{const[_t,Pt]=ft(W0,St,Tt);return new lt(_t,jt,Pt)},W=(St,Tt,jt)=>{const _t=new Pn(St),Pt=Math.max(48,3*jt),Rt=[{p:St[0],radius:Tt[0]}];for(let k0=1;k0<St.length;k0++){const X0=Math.max(1,Math.ceil(St[k0].distanceTo(St[k0-1])/.076));for(let xe=1;xe<=X0;xe++)Rt.push({p:_t.getPoint((k0-1+xe/X0)/(St.length-1)),radius:ie.lerp(Tt[k0-1],Tt[k0],xe/X0)})}const c0=Rt.length-1,Yt=[],S0=[],Q0=[],g0=(Tt[0]+Tt[Tt.length-1])*.5;for(let k0=0;k0<=c0;k0++){const{p:X0,radius:xe}=Rt[k0],te=k0===0||k0===c0?0:Math.max(0,Math.min(.008,.22*(X0.y-Rt[k0-1].p.y),.22*(Rt[k0+1].p.y-X0.y)));for(let J0=0;J0<Pt;J0++){const F0=J0*2*Math.PI/Pt,ae=X0.y+te*Math.sin(3*F0+k0*.5),$0=.047*Math.sin(5*F0+ae*1.1)+.034*Math.cos(9*F0-ae*1.2),ge=Math.max(0,Math.sin(16*ae+2*F0))**3,be=12*F0+1.24*Math.sin(4*F0+ae*1.61)+.63*Math.cos(7*F0-ae*2.4),ne=ie.smoothstep(Math.cos(be),-.22,.95),ye=Math.sin(6*F0+31*ae+1.25*Math.sin(9*F0-ae*4.3)),ke=Math.min(.011,.082*xe)*ne*(.8+.2*Math.sin(5*F0+3*ae)),Re=xe*(1+$0+.064*ge-.018)-ke-.0035*Math.max(0,ye)**4;if(Q0.push(-2+g0*Math.cos(F0),g0*Math.sin(F0)),Yt.push(X0.x+Re*Math.cos(F0),ae,X0.z+Re*Math.sin(F0)),k0===c0)continue;const je=k0*Pt+J0,Qe=k0*Pt+(J0+1)%Pt;S0.push(je,je+Pt,Qe,Qe,je+Pt,Qe+Pt)}}const G0=c0*Pt,D0=G0+Pt;Yt.push(...St[0].toArray(),...St[St.length-1].toArray());for(let k0=0;k0<Pt;k0++){const X0=(k0+1)%Pt;S0.push(D0,k0,X0,D0+1,G0+X0,G0+k0)}const R0=new No;R0.setAttribute("position",new Ze(Yt,3)),Q0.push(-2,0,-2,0),R0.setAttribute("uv",new Ze(Q0,2)),R0.setIndex(S0),R0.computeVertexNormals(),M.push(R0)},$=q(-6.022,1.554,2.236),B=q(-5.93,1.078,2.84),N=q(-5.75,.55,3.5),Q=q(-5.88,.046,4.39),V=q(-5.49,1.26,3.946);W([q(-7.567,1.724,-.051),q(-7.28,1.66,.6),q(-6.78,1.619,1.25),q(-6.36,1.58,1.75),$,B,N],[.202,.177,.161,.146,.142,.123,.109],20),W([B,q(-5.993,.71,3.491),Q],[.086,.072,.054],12),W([$,q(-5.711,1.624,2.903),q(-5.638,1.463,3.268),V],[.107,.092,.074,.056],12);const H=q(-7.55,1.96,1.67),Y=q(-7.37,2.73,3.28),U=q(-7.95,2.06,4.07),ct=q(-7.97,1.13,3.37),rt=q(-7.82,1.97,1.56),et=q(-7.88,2.49,2.997);W([q(-7.57,1.84,-.046),q(-7.52,1.89,.71),H,q(-7.53,2.35,2.49),Y],[.156,.126,.109,.093,.074],16),W([H,q(-7.72,2.02,2.72),U],[.088,.074,.053],12),W([q(-7.64,1.72,-.03),q(-7.79,1.61,1.03),q(-7.86,1.53,2.13),ct],[.131,.102,.081,.067],14),W([q(-7.59,1.75,.17),q(-7.77,1.84,.73),rt,q(-7.84,1.994,1.6)],[.18,.127,.096,.093],12),W([q(-7.56,1.83,.36),q(-7.46,1.74,.92),q(-7.42,1.77,1.49)],[.132,.102,.087],10),W([q(-7.13,1.65,.791),q(-6.995,1.74,1.018),q(-6.956,1.799,1.294)],[.125,.097,.082],10),W([H,q(-7.749,2.224,2.215),et],[.097,.085,.057],12);const Z=[],st=[],O=[],tt=[.016,.031,.038,.03,.014,5e-4],ot=tt.length-1,ht=(ot+1)*3;for(let St=0;St<=ot;St++){const Tt=St/ot,jt=Tt*1.06,_t=tt[St],Pt=Math.sin(jt)/1.06,Rt=(1-Math.cos(jt))/1.06,c0=.56*Math.sin(5.65*Tt-.84)-.11*Math.sin(11.8*Tt);for(const g0 of[-1,0,1]){const G0=_t*((.84-.61*Tt)*Math.abs(g0)+g0*c0),D0=_t*(1-.22*Math.max(0,g0*c0)+.085*g0*Math.sin(9.5*Tt));Z.push(g0*D0,Pt+G0*Math.sin(jt),Rt-G0*Math.cos(jt)),st.push(2.5+g0*.5,Tt)}if(St===ot)continue;const Yt=St*3,S0=Yt+2,Q0=ht+St;O.push(Yt,Yt+1,Yt+4,Yt,Yt+4,Yt+3,Q0,S0,S0+3,Q0,S0+3,Q0+1)}for(let St=0;St<=ot;St++){const Tt=St*9+3;Z.push(Z[Tt],Z[Tt+1],Z[Tt+2]),st.push(2.5,St/ot)}const ut=new No;ut.setAttribute("position",new Ze(Z,3)),ut.setAttribute("uv",new Ze(st,2)),ut.setIndex(O),ut.computeVertexNormals();const dt=new Mo(ut,t.fronds),bt=Xt(31702974),pt=Xt(31690317),vt=Math.max(.8,P),xt=(St,Tt,jt,_t)=>{const Pt=bt()*6.28;jt=Math.ceil(jt*(1.22+.26*vt));for(let Rt=0;Rt<jt;Rt++){const c0=Rt/(jt-1),Yt=ie.smoothstep(c0,.45,.83),S0=Pt+Rt*2.39996+v(bt,-.095,.095),Q0=v(bt,-.19,.19)+.079+1.96*c0+.63*Yt,g0=.18+.82*ie.smoothstep(c0,.06,.54)-.43*Yt,G0=Math.min(1,_t*1.18)*v(bt,.74,1.16),D0=ie.smoothstep(c0+v(pt,-.119,.119),.3,.96),k0=c0>.94&&bt()<.17?new P0(.092,.061,.034):new P0(.14,.205,.053).lerp(new P0(.03,.045,.026),D0);k0.multiplyScalar(v(bt,.57,1.55)*(1-.28*c0));const X0=.022*G0;ps.lerpVectors(St,Tt,.18*c0*c0*G0/St.distanceTo(Tt)),ps.x+=Math.sin(S0)*X0,ps.z+=Math.cos(S0)*X0;let xe=_t*v(bt,.83,1.12)*(1-.25*(1-c0)**5+.28*Yt);if(Cs.set(Q0,S0,v(bt,-.28,.28),"YXZ"),$s.setFromEuler(Cs),St!==rt&&ps.y-xe<2.09&&Yt>.35){const te=new lt;for(let J0=0;J0<=ot;J0++){te.fromArray(Z,J0*9+3).multiply(Uo.set(G0,xe,xe*g0)).applyQuaternion($s).add(ps);const[F0,ae]=O0(W0,te.x,te.z);if(F0>-6.64-.75*Math.max(0,ae-2.4)||F0<-8.58||ae<2.05||ae>3.23){xe=ps.y-2.09;break}}}Ao.compose(ps,$s,Uo.set(G0,xe,xe*g0)),dt.add(Ao,k0)}};xt(N,B,159,1.16),xt(Q,q(-5.993,.71,3.491),154,1.19),xt(V,q(-5.638,1.463,3.268),131,1.06),xt(Y,q(-7.53,2.35,2.49),165,1.17),xt(U,q(-7.72,2.02,2.72),148,1.19),xt(ct,q(-7.86,1.53,2.13),146,1.079),xt(et,q(-7.749,2.224,2.215),104,.846),xt(rt,q(-7.77,1.84,.73),30,.46),s.add(dt.build("elena-gate-yucca"))}{const q=20*Math.PI/180,W=Math.cos(q),$=Math.sin(q),B=Math.round(9e3*P);for(let N=0;N<B;N++){const Q=v(a,Le.x0+.9,Le.x1-.3),V=v(a,Le.z0+.9,Le.z1-1);if(yc(Q,V))continue;const H=new P0(v(a,.05,.1),v(a,.12,.2),v(a,.025,.045)),Y=v(a,-.35,.35),U=a()*6.3,ct=v(a,-.3,.3),rt=v(a,.06,.11),et=Q+169.65,Z=V-18.1;if(Math.abs(W*et-$*Z)<.59+.06&&Math.abs($*et+W*Z)<.42+.06)continue;const st=ie.smoothstep(Math.hypot(Q+169,V-20),1.6,3.4),[O,tt]=O0(W0,Q,V),ot=ie.smoothstep(Math.max(O+6.4,-O-10.7,tt-15.9,1.7-tt),0,1.7);I0(f,Q,0,V,Y,U,ct,rt*Math.min(.36+.64*st,.13+.87*ot),H)}}for(const q of bi.trees.slice(1)){const[W,$]=q.point;E(W,0,$,W,q.trunk+.54,$,.065,.04),D(W,q.trunk+q.crownHeight/2,$,q.crown/2,960,1,h,.076),T.push({x:W,z:$,r:.15})}for(const q of xn.cypresses)Se(q.at[0],q.at[1],q.height);for(const q of Bn.planters){const W=q.id===xn.lamp.bed?s0(!0):void 0,$=(q.o[0]+q.o[1])/2;fe(...ft(Po,q.s[0],$),...ft(Po,q.s[1],$),q.planting.height,.34);for(let B=q.s[0]+.2;B<q.s[1];B+=.37){const[N,Q]=ft(Po,B,$),V=q.id==="elena-south-east-bed-mouth"&&B<1.8,H=v(r0,1.14,1.38);D(N,V?H-.075:H,Q,V?.159:.245,126,0,h,.068,{col:()=>new P0(.85,.15,.025),frac:.12,sc:p,size:.044})}W==null||W()}{const q=Xt(23302358),W=Xt(23302367),$=new Xo(2,2,2,32,10,4).toNonIndexed(),B=$.getAttribute("position");for(let xt=0;xt<B.count;xt++){const St=B.getX(xt),Tt=B.getY(xt),jt=B.getZ(xt),_t=1-ie.smoothstep(St,-1,-.72),Pt=ie.smoothstep(Tt,.38,1),Rt=3.51+1.64*St+_t*.07*jt*jt-.035*(1-_t)*Pt,Yt=.097+(1.28-.94*_t+.042*Math.cos(6*Rt+jt)+.026*Math.sin(15*Rt)-.042*jt*jt-.097)*(.5+.5*Tt),S0=ie.smoothstep(Yt,.16,.39),Q0=.012*Math.sin(11*Rt+5*Tt),g0=-1.125+.072*jt+S0*(.041-.014*Pt+Q0+jt*(.047-.021*Pt-.021*_t)),[G0,D0]=ft(Po,Rt,g0);B.setXYZ(xt,G0,Yt,D0)}$.computeVertexNormals(),i.push($);const N=new zs,Q=new lt,V=new lt;for(let xt=0;xt<B.count;xt+=3){N.setFromAttributeAndIndices(B,xt,xt+1,xt+2),N.getNormal(Q);const St=Q.x*Po.cx+Q.z*Po.cz,Tt=Math.max(St,Math.abs(Q.x*Po.ax+Q.z*Po.az),Q.y,0),jt=Math.floor(N.getArea()*Tt*2130*Math.sqrt(P)+q());for(let _t=0;_t<jt;_t++){V.lerpVectors(N.a,N.b,q()).lerp(N.c,1-Math.sqrt(q()));const[,Pt]=O0(Po,V.x,V.z),Rt=Math.min(v(q,.052,.085),.87*(Pt+1.222),.87*(V.y-.153));if(Rt<.036)continue;const c0=he(q,q()<.24?2:0).multiplyScalar(v(q,.86,1.53)+.32*V.y);if(I0(u,V.x,V.y,V.z,v(q,.34,2.57),q()*6.28,q()*6.28,Rt,c0),V.y>1.13&&St>.2&&W()<.012)for(let Yt=0;Yt<4;Yt++)I0(p,V.x,V.y,V.z,W()*6,Yt*2.4,W()*6,.036,new P0(.87,.081,.018))}}const H=Xt(23302196),Y=xn.lamp,U=d.geo.getAttribute("position");for(const[xt,St,Tt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let jt=0;jt<46;jt++){const[_t,Pt]=ft(Po,xt+v(H,-.036,.036),St+v(H,-.018,.018)),Rt=v(H,.54,1.18)*Tt;Cs.set(-v(H,.16,1.08),2.4*jt,v(H,-.3,.3),"YXZ"),Ao.compose(ps.set(_t,.104,Pt),$s.setFromEuler(Cs),Uo.setScalar(Rt));let c0=!0;for(let Yt=0;Yt<U.count;Yt++){V.fromBufferAttribute(U,Yt).applyMatrix4(Ao);const[S0,Q0]=O0(Po,V.x,V.z),g0=.094*Rt*Math.abs(U.getY(Yt));if(Q0-g0<-1.239||Q0+g0>-.856||Math.hypot(S0-Y.s,Q0-Y.o)<.096+g0||V.y-g0<.168&&(S0-g0<.982||Q0-g0<-1.218||Q0+g0>-1.032)){c0=!1;break}}c0&&d.add(Ao,he(H,2).multiplyScalar(v(H,.71,1.85)))}const ct=Xt(2265067);for(let xt=0;xt<24;xt++){const[St,Tt]=ft(Po,1.143+v(ct,-.012,.012),-1.541+v(ct,-.012,.012)),jt=v(ct,.19,1.03);I0(d,St,-.001,Tt,-jt,.55+v(ct,-.23,.305),v(ct,-.09,.09),v(ct,.073,.114)+.033*jt,he(ct,2).multiplyScalar(v(ct,.82,1.68)))}const rt=(xt,St,Tt)=>{const[jt,_t]=ft(Po,xt,St);return new lt(jt,Tt,_t)},et=Xt(22872330),Z=new lt,st=(xt,St,Tt,jt)=>E(xt.x,xt.y,xt.z,St.x,St.y,St.z,Tt,jt),O=[1.848,-1.073,1.288];let tt=rt(1.88,-1.146,.096);for(const[xt,St,Tt,jt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...O,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const _t=rt(xt,St,Tt);st(tt,_t,.015,.011),tt=_t;for(let Pt=0;Pt<4;Pt++){const Rt=xt-jt*(1-.45*Pt),c0=Pt===0?-.963:v(et,-1.09,-.976),Yt=rt(Rt,c0,Tt+v(et,-.075,.156));st(_t,Yt,.007,.003);for(let S0=0;S0<Math.round(48*P);S0++)Z.lerpVectors(_t,Yt,et()),I0(h,Z.x,Z.y,Z.z,et()*3,2.4*S0,et()*6,v(et,.038,.081),he(et).multiplyScalar(v(et,.92,1.64)));if(Pt===0&&(Tt<.4||Tt>1.2))for(let S0=0;S0<9;S0++)Z.lerpVectors(_t,Yt,v(et,.7,1)),I0(p,Z.x,Z.y,Z.z,2.4*S0,et()*6,et()*6,v(et,.023,.043),new P0(.92,v(et,.035,.14),.012))}}const ot=Xt(22872358),ht=(xt,St,Tt,jt=1)=>{const _t=new lt,Pt=new lt,Rt=new lt,c0=new lt,Yt=new lt,S0=new vo;let Q0=ot()*Math.PI;for(const[g0,G0,D0]of St){const R0=rt(g0,G0,D0);st(xt,R0,Tt,.76*Tt),Tt*=.76,_t.subVectors(R0,xt).normalize();const k0=.011/(P*xt.distanceTo(R0));for(let X0=k0*ot();X0<1;X0+=k0*v(ot,.49,1.69)){Z.lerpVectors(xt,R0,X0),Q0+=v(ot,.88,2.18),Pt.set(0,1,0),Math.abs(_t.y)>.93&&Pt.set(1,0,0),Pt.cross(_t).normalize().applyAxisAngle(_t,Q0);const xe=jt*v(ot,.039,.067)*(.83+Math.min(.25,55*Tt));for(const te of[-1,1]){Rt.copy(Pt).multiplyScalar(te).applyAxisAngle(_t,v(ot,-.35,.35)),Rt.addScaledVector(_t,v(ot,.16,.85)),Rt.y+=v(ot,-.24,.42),Rt.normalize(),c0.crossVectors(Rt,_t).normalize().applyAxisAngle(Rt,v(ot,-.89,.89)),S0.makeBasis(c0,Rt,Yt.crossVectors(c0,Rt)),S0.scale(Yt.setScalar(xe*v(ot,.72,1.07))).setPosition(Z);const J0=he(ot,ot()<.3?2:0).multiplyScalar(v(ot,.79,1.53));h.add(S0,J0)}}xt=R0}return xt},ut=ht(rt(...O),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),dt=ht(ut,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),bt=ht(ut,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);ht(dt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),ht(dt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const pt=ht(rt(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),vt=ht(pt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);ht(pt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),ht(pt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),ht(vt,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),ht(vt,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),ht(vt,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),ht(bt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),ht(bt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const q of Ic){const[W,$,B,N]=q;for(let Q=0;Q<3800*P;Q++){const V=a(),H=a(),Y=O=>(1-H)*(W[O]+($[O]-W[O])*V)+H*(N[O]+(B[O]-N[O])*V),U=Y(0),ct=Y(1),rt=v(a,-.38,.38),et=a()*6.28,Z=v(a,.035,.076),st=he(a,2);Math.hypot(U+154.68,ct-61.42)<.445||I0(f,U,.098,ct,rt,et,0,Z,st)}}{const q=Xt(23422539);for(let W=0;W<3;W++){const $=W*2.4;for(let B=0;B<5;B++){const N=$+v(q,-.35,.39),Q=.094+.016*B+v(q,-.007,.007),V=new qs(1,0);V.scale(v(q,.013,.027),v(q,.007,.014),v(q,.021,.043)),V.rotateY(N+v(q,-.82,.82)),V.translate(x0+Q*Math.sin(N),.095,A0+Q*Math.cos(N)),w.push(V)}}for(let W=0;W<37;W++){const $=q()*Math.PI*2,B=v(q,.137,.257),N=x0+B*Math.sin($),Q=A0+B*Math.cos($),V=q()<.39,H=Math.floor(v(q,3,8));for(let Y=0;Y<H;Y++){const U=V?new P0(.29,.19,.058):he(q,2),ct=v(q,.022,.047);Cs.set(v(q,.43,1.26),$+Y*2.4,v(q,-.21,.21),"YXZ"),ps.set(N+v(q,-.009,.009),.097,Q+v(q,-.009,.009)),Uo.set(ct*v(q,1.55,2.65),ct,ct),f.add(Ao.compose(ps,$s.setFromEuler(Cs),Uo),U.multiplyScalar(v(q,.61,1.32)))}}}for(const q of[-1,1]){const[W,$]=ft(uo,-1.55,q*1.34);for(let Q=0;Q<24;Q++)I0(g,W,Ce+.08,$,-v(r0,.14,.83),Q*2.4,0,v(r0,.65,1.42),he(r0,0));const[B,N]=ft(uo,bs-1.65,q*.83);S.obox(B,N,1,0,.013,.013,2.82,3.46),D(B,2.78,N,.36,325,1,h,.075);for(let Q=0;Q<6;Q++){const V=Q*2.39;for(let H=0;H<11;H++)I0(h,B+Math.cos(V)*.22,2.73-H*.05,N+Math.sin(V)*.22,2.1,V+H,0,.135,he(r0,0))}}ue(-122.57,81.95,7.1),K0(-138.07,82.45,4.3,2.2,!0),K0(-142.07,86.45,5.7,3.4,!1),K0(-139.07,98.45,5.5,2.6,!1);for(const[q,W]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])oe(q,W,2.6);fe(-138.64,90.42,-134.84,98.71,1.44,.8);for(let q=0;q<32;q++){const W=q/32,$=-138.39+W*3.68,B=90.36+W*8.22;D($,v(r0,1.27,1.48),B,v(r0,.21,.32),90,1,h,.085,{col:()=>new P0(.71,.024,.04),frac:.085,sc:p,size:.057})}fe(-134.96,98.59,-136.61,99.59,1.42,.66);for(let q=0;q<9;q++)D(-134.95-q*.2,1.37,98.66+q*.12,.235,80,1,h,.08,{col:()=>new P0(.71,.024,.04),frac:.09,sc:p,size:.055});fe(-135.95,83.3,-125,82.1,1.15,.65),fe(-124.9,82.1,-118.3,83.5,1.14,.69),fe(-118.2,86.22,-117.1,93.57,1.04,.85),fe(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[q,W]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])oe(q,W,2.38);K0(-112.4,84.9,5.7,3.3,!1),ue(-111.8,89.3,8.7),Se(-115.2,86.8,5.4);const es=Xt(23612202);for(const q of[-1,1]){const W=(V,H,Y)=>{const[U,ct]=ft(E0,Wo.a0+V,q*H);return[U,U0+Y,ct]},$=W(.58,1.18,0),B=W(.26,1.09,1.19),N=W(.205,.99,2.28);E(...$,...B,.031,.019),E(...B,...N,.019,.013);const Q=q>0?6:3;for(let V=0;V<Q;V++){const H=.24+.77*V/(Q-1),Y=q>0&&(V===2||V===4||V===5),U=W(.095,H+.08,2.47+es()*.055),ct=W(-.21,H,Y?2.74+es()*.26:2.45+es()*.12);E(...N,...U,.01,.007),E(...U,...ct,.007,.004);const rt=W(-.25,H-.08,ct[1]-U0-.16);E(...ct,...rt,.004,.002);for(const[et,Z]of[[U,ct],[ct,rt]])for(let st=0;st<29*P;st++){const O=es(),tt=et[0]+O*(Z[0]-et[0]),ot=et[1]+O*(Z[1]-et[1]),ht=et[2]+O*(Z[2]-et[2]);I0(h,tt,ot,ht,es()*3,st*2.4,es()*6,v(es,.064,.125),he(es,1).multiplyScalar(v(es,.78,1.68))),Y&&st%4===0&&I0(m,tt,ot,ht,es()*6,es()*6,es()*6,.078,ds(es))}}}const Js=Xt(2361),rn=(q,W,$=.065)=>{const[B,N]=ft(E0,Wo.a1-$,q);return[B,U0+W,N]},ri=rn(-.74,.65),ii=rn(-.49,1.06);E(...rn(-1.09,0,.2),...ri,.026,.018),E(...ri,...ii,.018,.012);for(const q of[-.96,-.69,-.38,-.16,.31,.72,.94]){const W=rn(q*.78-.13,v(Js,1.43,1.89)),$=rn(q,v(Js,1.94,2.24),.1);E(...ii,...W,.008,.005),E(...W,...$,.005,.002);for(let B=0;B<42*P;B++){const N=Js(),Q=W[0]+N*($[0]-W[0]),V=W[1]+N*($[1]-W[1]),H=W[2]+N*($[2]-W[2]);I0(h,Q,V,H,Js()*3,B*2.4,Js()*6,v(Js,.055,.098),he(Js,1))}}const ga=(q,W,$,B,N,Q,V)=>{const H=W<0||q<0,Y=H?.138:.385,U=Xt(V),ct=new qs(1,3),rt=ct.getAttribute("position"),et=tt=>Math.sign(tt)*Math.pow(Math.abs(tt),H?.47:.86),Z=Y+N*.42;for(let tt=0;tt<rt.count;tt++){const ot=rt.getX(tt),ht=rt.getY(tt),ut=rt.getZ(tt),dt=Math.sin(8*ot+4*ht+12*ut+V),bt=W+B*et(ut),[pt,vt]=ft(ee,-q+$*et(ot)+.0101*bt,bt);rt.setXYZ(tt,pt,Z+N*et(ht)*(.58+.045*dt),vt)}ct.computeVertexNormals(),i.push(ct);const st=new lt,O=new lt;for(let tt=0;tt<Q*P;tt++){const ot=3*Math.floor(U()*rt.count/3);if(st.fromBufferAttribute(rt,ot).lerp(O.fromBufferAttribute(rt,ot+1),U()),st.lerp(O.fromBufferAttribute(rt,ot+2),1-Math.sqrt(U())),st.y<(H?.198:Y+.004))continue;const ht=ie.smoothstep(st.y,Z,Y+N),ut=he(U,1).multiplyScalar(v(U,.65,1.28)+.46*ht);H||ut.multiplyScalar(.68),ut.r*=1.18+.3*ht,I0(u,st.x,st.y,st.z,v(U,.25,1.82),tt*2.4,U()*6.28,v(U,.036,H?.063:.074),ut)}};ga(1.128,-1.347,.162,.382,.235,2950,28001),ga(1.38,-1.128,.205,.161,.224,1820,28002);const kl=Co([i,u.mats,u.cols]),Pl=u.mats.length;ga(1.17,1.27,.16,.22,.13,400,29671),ga(1.46,1.55,.21,.18,.16,460,29672),ga(1.23,1.91,.19,.22,.19,510,29673);const Al=u.mats.length-Pl;kl();{const q=Xt(29672800),W=[],$=(N,Q,V)=>{const[H,Y]=ft(ee,-N,Q);return new lt(H,V,Y)};for(const[N,Q]of[[1.162,1.22],[1.607,1.162],[1.127,1.64],[1.248,2.117],[1.393,2.57]]){const V=$(N,Q,.369);for(let H=0;H<12;H++){const Y=q()*6.28,U=$(N+.109*Math.cos(Y),Q+.119*Math.sin(Y),v(q,.457,.662));E(V.x,V.y,V.z,U.x,U.y,U.z,.004,.001),W.push([V,U])}}const B=new lt;for(let N=0;N<Al;N++){const[Q,V]=W[N%W.length];B.lerpVectors(Q,V,v(q,.46,1));const H=he(q,1).multiplyScalar(v(q,.32,.74));H.r*=1.36,I0(u,B.x,B.y,B.z,v(q,.39,1.84),N*2.4,q()*6.28,v(q,.046,.091),H)}}for(const[q,[W,$,B,N]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())ga(-1.15,W,B,$,N,610,21970+q);const ln=Xt(2197),Un=Xt(2799),wa=[],On=(q,W,$)=>{const[B,N]=ft(ee,q+.0101*W,W);return new lt(B,$,N)},$1=(q,W,$)=>{E(q.x,q.y,q.z,W.x,W.y,W.z,$?.005:.009,.002,$?M:wa);const B=new lt,N=Math.round(($?16:24)*P);for(let Q=0;Q<N;Q++){B.lerpVectors(q,W,.09+.91*(Q+1)/N);const V=$?v(Un,.22,1.44):v(Un,1.32,2.68),H=$?v(Un,.031,.068):v(Un,.075,.148),Y=he(Un,1).multiplyScalar(v(Un,.54,1.26));$?Y.multiply(new P0(1.74,1.11,1.44)):Y.multiply(new P0(1.48,1.23,1.06)),I0($?u:h,B.x,B.y,B.z,V,2.4*Q,Un()*6.28,H,Y)}};for(let q=0;q<28;q++){const W=-1.53+q*.112,$=On(1.15,W,.115),B=On(v(ln,1.1,1.19),W,v(ln,.19,.28));E($.x,$.y,$.z,B.x,B.y,B.z,.014,.009);for(let N=0;N<6;N++){const Q=On(v(ln,1.01,1.3),W+v(ln,-.096,.096),v(ln,.34,.43)+.027*Math.cos(q*.45));$1(B,Q,!0)}}const xa=q=>It(q.map(([W,$,B,N])=>{const Q=On(W,$,B),[V,H]=O0(E0,Q.x,Q.z);return[V,H,B,N]}),wa),El=[xa([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),xa([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];xa([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),xa([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),xa([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),xa([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const s1=Xt(21972799);for(const[q,W]of El.entries()){const $=q===0?11:31;for(let B=0;B<$;B++){const N=W.getPointAt((q===0?.59:.38)+(q===0?.41:.62)*B/($-1)),[Q,V]=O0(ee,N.x,N.z),H=On(v(ln,1.38,1.66),V+v(ln,-.13,.13),N.y+v(ln,-.33,.26));$1(N,H,!1);const Y=N.clone().lerp(H,.64);$1(Y,On(Q-.0101*V-.12,V+v(ln,-.16,.16),H.y+.14),!1);const U=2+Math.floor(4*s1());for(let ct=0;ct<U;ct++){const rt=N.clone().lerp(H,v(s1,.22,.98)),et=On(v(s1,1.26,1.62),V+v(s1,-.12,.12),rt.y+v(s1,-.23,.09));$1(rt,et,!1)}}}{const q=A1.walls.find(Z=>Z.id===xn.sign.wall),[W,$]=q.points,B=We(W,[$[0]-W[0],$[1]-W[1]]),N=(Z,st,O)=>{const[tt,ot]=ft(B,Z,-q.thickness/2-O);return new lt(tt,st,ot)},Q=Xt(23422286),V=Xt(22862342),H=(Z,st,O,tt,ot)=>{E(Z.x,Z.y,Z.z,st.x,st.y,st.z,O,tt);const ht=new lt;for(let ut=0;ut<Math.round(ot*P);ut++){ht.lerpVectors(Z,st,Q());const dt=he(Q,1).multiplyScalar(v(Q,.85,1.72));I0(h,ht.x,ht.y,ht.z,v(Q,.44,2.62),ut*2.4,v(Q,-.8,.8),v(Q,.041,.083),dt)}},Y=N(1.76,.064,.29),U=N(1.65,.52,.139),ct=N(1.71,.93,.115),rt=N(1.44,1.34,.136);H(Y,U,.026,.019,8),H(U,ct,.019,.014,16),H(ct,rt,.014,.009,25);const et=[[rt,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[rt,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[ct,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[U,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[Z,st]of et){let O=Z;for(const[tt,[ot,ht]]of st.entries()){const ut=N(ot,ht,v(Q,.11,.195));H(O,ut,.009-.0014*tt,.006-.001*tt,tt===0?19:10);const dt=N(ot+.04,ht+v(Q,-.07,.054),v(Q,.2,.26));H(ut,dt,.003,.001,12);const bt=ht>1?5:3;for(let pt=0;pt<bt;pt++){const vt=O.clone().lerp(ut,(pt+.5)/bt),[xt]=O0(B,vt.x,vt.z),St=N(xt+v(V,-.035,.075),Math.min(1.51,vt.y+v(V,-.108,.072)),v(V,.206,.312));H(vt,St,.003,.001,29)}O=ut}}for(let Z=0;Z<52;Z++){const st=N(v(Q,1.42,1.95),.07,v(Q,.255,.36)),O=N(v(Q,1.16,2.17),v(Q,.24,.56),v(Q,.15,.56));H(st,O,.007,.002,23)}}{const q=Xt(228719),W=Xt(228759),$=new qs(1,2),B=$.getAttribute("position"),N=Z=>Math.sign(Z)*Math.pow(Math.abs(Z),.65);for(let Z=0;Z<B.count;Z++){const st=N(B.getX(Z)),O=N(B.getY(Z)),tt=N(B.getZ(Z)),[ot,ht]=ft(Ot,-1.014+.29*st,-.952+.052*tt),ut=.348-.045*st+.014*Math.sin(7*st+3*tt);B.setXYZ(Z,ot,.052+(.5+.5*O)*(ut-.052),ht)}$.computeVertexNormals(),i.push($);for(const[Z,st]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let O=0;O<9;O++){const[tt,ot]=ft(Ot,Z+v(q,-.021,.021),v(q,-.974,-.935)),ht=O%3-1,[ut,dt]=ft(Ot,Z+v(q,-.038,.043),-.948+ht*.047+v(q,-.013,.013)),bt=st+v(q,-.032,.023)-.022*Math.abs(ht);E(tt,0,ot,ut,bt,dt,.003,.001);for(let pt=0;pt<3;pt++)I0(h,ut,bt,dt,v(q,.46,1.37),O*1.84+pt*2.14,v(q,-.49,.49),v(q,.029,.048),he(q,2))}const Q=new zs,V=new lt,H=new lt,Y=new lt,U=new lt,ct=new lt,rt=new vo,et=Xt(228764);for(let Z=0;Z<B.count;Z+=3){Q.setFromAttributeAndIndices(B,Z,Z+1,Z+2).getNormal(H);const st=-H.x*Ot.cx-H.z*Ot.cz,O=H.x*Ot.ax+H.z*Ot.az,tt=Math.max(.09,st,-O,.87*H.y),ot=Math.floor(5400*Math.sqrt(P)*Q.getArea()*tt+W());for(let ht=0;ht<ot;ht++){V.lerpVectors(Q.a,Q.b,W()).lerp(Q.c,1-Math.sqrt(W()));const ut=V.y<.177;if(ut&&(V.y<.074||st<.15))continue;const dt=ut?et:W;Y.set(0,1,0),Math.abs(H.y)>.95&&Y.set(1,0,0),Y.cross(H).normalize().applyAxisAngle(H,dt()*6.28).addScaledVector(H,v(dt,.29,.96)).normalize(),U.crossVectors(Y,H).normalize().applyAxisAngle(Y,v(dt,-.64,.64)),rt.makeBasis(U,Y,ct.crossVectors(U,Y));const[bt,pt]=O0(Ot,V.x,V.z),vt=Math.min(v(dt,.037,.059),.88*(bt+1.356),.88*(-.818-pt)),xt=he(dt,2).multiplyScalar(v(dt,.65,1.31)+.48*ie.smoothstep(V.y,.21,.39));xt.r*=1.23,xt.b*=.63,h.add(rt.scale(ct.setScalar(vt)).setPosition(V),xt)}}}{const q=Xt(23582367),W=Xt(21962245),$=(st,O,tt)=>{const[ot,ht]=ft(Ot,st,O);return new lt(ot,tt,ht)},B=st=>{It(st.map(([ht,ut,dt,bt])=>{const[pt,vt]=O0(E0,...ft(Ot,ht,ut));return[pt,vt,dt,bt]}),wa);const[O,tt,ot]=st[st.length-1];return $(O,tt,ot)},N=(st,O,tt,ot)=>E(st.x,st.y,st.z,O.x,O.y,O.z,tt,ot,wa);B([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const Q=B([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),V=B([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),H=B([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),Y=[[Q,-.862,.51,2.72],[Q,-.96,.73,2.98],[Q,-1.18,.64,3.18],[Q,-1.29,.91,2.92],[Q,-1.33,.37,3.14],[H,-1.13,1.09,3.22],[H,-1.39,.82,3.435],[H,-1.63,.51,3.43],[H,-1.71,1.1,3.16],[H,-1.89,.81,3.448],[V,-1.66,.56,2.81],[V,-1.93,.42,3.15],[V,-2.18,.59,3.01],[V,-2.12,.88,3.31],[V,-2.02,1.09,2.94],[V,-1.99,.56,2.76],[Q,-1.21,.65,2.635],[H,-1.66,.69,3.2],[V,-1.99,.59,3.3]],U=new lt;for(const[st,O,tt,ot]of Y){const ht=$(O,tt,ot);N(st,ht,v(q,.009,.015),.006);for(let ut=0;ut<12;ut++){const dt=ut*2.4+v(q,-.44,.44),bt=v(q,.072,.213),pt=st.clone().lerp(ht,v(q,.26,.98)),vt=ot+v(q,-.12,.186),xt=Math.max(Math.min(vt,pt.y)<2.98?.444:.22,tt+bt*Math.cos(dt)),St=$(O+bt*Math.sin(dt),xt,vt);N(pt,St,.004,.002);const Tt=ie.smoothstep(vt,2.68,3.49),jt=Math.round(42*P);for(let _t=0;_t<jt;_t++){const Pt=Math.sqrt((_t+W())/jt);U.lerpVectors(pt,St,Pt);const Rt=Tt*Pt,c0=he(W,W()<.39+.61*Rt?2:1).multiplyScalar(v(W,.73,1.48)+Rt*1.17);c0.r*=1.05+.51*Rt,I0(h,U.x,U.y,U.z,v(W,.38,2.65)-.29*Rt,dt+2.4*_t,W()*6.28,v(W,.05,.091),c0)}}}const ct=$(-1.64,.36,3.124),rt=$(-1.48,-.05,3.018),et=$(-1.454,-.247,2.862);N(H,ct,.014,.011),N(ct,rt,.011,.009),N(rt,et,.009,.008);const Z=Xt(21962248);for(const[st,O,tt,ot]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const ht=$(st,O,tt);N(et,ht,.007,.004);for(let ut=0;ut<7;ut++){const dt=2.4*ut,bt=et.clone().lerp(ht,v(Z,.31,.98)),pt=$(st+ot*Math.cos(dt),O+.038*Math.sin(dt),tt+v(Z,-.107,.073));N(bt,pt,.003,.0015);const vt=Math.round(34*P);for(let xt=0;xt<vt;xt++){U.lerpVectors(bt,pt,Math.sqrt((xt+Z())/vt));const St=he(Z,Z()<.39?2:1).multiplyScalar(v(Z,.73,1.48));I0(h,U.x,U.y,U.z,v(Z,.87,2.73),dt+xt*2.4,Z()*6.28,v(Z,.043,.079),St)}}}}{const q=Xt(21962287),W=Xt(22872197),$=(et,Z,st)=>{const[O,tt]=ft(Ot,et,-st);return new lt(O,Z,tt)},B=(et,Z,st,O)=>E(et.x,et.y,et.z,Z.x,Z.y,Z.z,st,O),N=$(1.13,.31,.34),Q=$(1.19,1.39,.27),V=$(1.04,1.67,.236),H=$(.82,2.08,.268);B(N,Q,.032,.022),B(Q,V,.022,.016),B(V,H,.016,.011);const Y=[[H,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[H,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[V,[[.81,1.92],[.69,1.86],[.65,1.61]]],[Q,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[H,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[H,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[V,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[et,Z]of Y){let st=et;for(const[O,[tt,ot]]of Z.entries()){const ht=$(tt,ot,v(q,.295,.359));B(st,ht,.011-.0015*O,.009-.0014*O);const ut=ot>2.3?10:4;for(let dt=0;dt<ut;dt++){const bt=st.clone().lerp(ht,(dt+.5)/ut),pt=$(tt+v(q,-.018,.098),ot+v(q,Math.abs(tt)<.46?-.01:-.075,.132),v(q,.326,.459));B(bt,pt,.004,.0018);const vt=new lt;for(let St=0;St<Math.round(9*P);St++)vt.lerpVectors(bt,pt,W()),I0(h,vt.x,vt.y,vt.z,v(W,.42,2.41),St*2.4,W()*6.28,v(W,.048,.103),he(W,1));if(dt%4===0)continue;const xt=ds(W);for(let St=0;St<Math.round(13*P);St++)vt.lerpVectors(bt,pt,v(W,.42,1)),I0(m,vt.x,vt.y,vt.z,W()*6,W()*6,W()*6,v(W,.027,.059),xt.clone().multiplyScalar(v(W,.65,1.34)))}st=ht}}const U=Xt(228741),ct=Xt(219641),rt=[[H,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[H,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[V,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[V,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[H,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[H,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[H,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[et,Z]of rt){let st=et;for(const[O,tt]of Z){const ot=$(O,tt,v(U,.355,.452));B(st,ot,st===et?.016:.01,.007);for(let ht=0;ht<8;ht++){const ut=st.clone().lerp(ot,(ht+.5)/8),[dt]=O0(Ot,ut.x,ut.z),bt=v(U,-.132,.205),pt=$(dt+v(U,-.094,.094),Math.max(Math.abs(dt)<.6?2.56:0,ut.y+bt),v(U,.367,.592));B(ut,pt,.004,.0015);const vt=new lt;for(let xt=0;xt<Math.round(24*P);xt++)vt.lerpVectors(ut,pt,ct()),I0(h,vt.x,vt.y,vt.z,v(ct,.32,2.7),xt*2.4,ct()*6,v(ct,.046,.091),he(ct).multiplyScalar(v(ct,.86,1.72)));if(U()<.17)for(let xt=0;xt<6;xt++)vt.lerpVectors(ut,pt,v(ct,.7,1)),I0(m,vt.x,vt.y,vt.z,ct()*6,ct()*6,ct()*6,v(ct,.026,.051),ds(ct))}st=ot}}}{const q=Xt(22872196),W=new qs(1,7),$=W.getAttribute("position"),B=O=>Math.sign(O)*Math.pow(Math.abs(O),.58);for(let O=0;O<$.count;O++){const tt=$.getX(O),ot=$.getY(O),ht=$.getZ(O),ut=.014*Math.sin(13*tt+9*ht+8*ot),dt=B(ot),bt=.068*Math.sin(5*tt+1.7*ht)+.044*Math.cos(8*ht-3*tt),pt=.86+.545*dt+(.5+.5*dt)*bt,vt=ie.smoothstep(dt,-.96,-.08),xt=ie.smoothstep(pt,.427,.62),St=xt*ie.smoothstep(tt,-.14,.75),Tt=1.145+.125*vt+B(tt)*(.47+.111*vt+ut-.055*dt*dt)+St*(.269-.062*dt+.026*Math.cos(8*ht+4*ot)),jt=-.56-.04*vt+B(ht)*(.291+.024*vt+ut-.052*dt*dt)-xt*(.042+.029*Math.max(0,-ht))-.026*St,[_t,Pt]=ft(Ot,Tt,jt);$.setXYZ(O,_t,pt,Pt)}W.computeVertexNormals(),i.push(W);const N=new lt,Q=new lt,V=O=>{const tt=3*Math.floor(O()*$.count/3);N.fromBufferAttribute($,tt).lerp(Q.fromBufferAttribute($,tt+1),O()),N.lerp(Q.fromBufferAttribute($,tt+2),1-Math.sqrt(O()))};for(let O=0;O<Math.round(4900*P);O++){if(V(q),N.y<.522)continue;const tt=ie.smoothstep(N.y,.34,1.4),ot=he(q,2).multiplyScalar(v(q,.75,1.46)+tt*.69);I0(h,N.x,N.y,N.z,v(q,.12,2.36),O*2.4,q()*6.28,v(q,.052,.082),ot)}const H=Xt(22872143),Y=Xt(21962328);for(let O=0;O<38;O++){const tt=.783+.835*(O+H())/38,ot=.303*ie.smoothstep(tt,1.4,1.61),ht=.815+.0635*Math.floor(O/3),ut=-.81-.079*(ht-.775),[dt,bt]=ft(Ot,ht,ut),[pt,vt]=ft(Ot,ht+.018*Math.sin(31*ht),ut-.019),xt=.453+.012*Math.sin(22*ht);O%3===0&&E(dt,.349,bt,pt,xt,vt,.009,.006);const St=tt+ot+v(H,-.07,.117),[Tt,jt]=ft(Ot,St,v(H,-.968,-.922)),_t=v(H,.524,.736),Pt=-1.04-.18*ie.smoothstep(tt,.82,1.58)+.265*ie.smoothstep(tt+ot,1.4,1.54),[Rt,c0]=ft(Ot,tt+ot+v(Y,-.055,.05),Pt+v(Y,.008,.083)),Yt=v(Y,.465,.505);E(pt,xt,vt,Rt,Yt,c0,.004,.003),E(Rt,Yt,c0,Tt,_t,jt,.003,.002);for(let S0=0;S0<Math.round(37*P);S0++){const Q0=H(),g0=he(H,H()<.44?2:0).multiplyScalar(v(H,.82,1.51)),G0=Q0<.43?Q0/.43:(1-Q0)/.57,D0=Yt+G0*((Q0<.43?xt:_t)-Yt);I0(u,Rt+G0*((Q0<.43?pt:Tt)-Rt),D0,c0+G0*((Q0<.43?vt:jt)-c0),v(H,.31,2.24),S0*2.4,H()*6,Math.min(.82*(D0-.425),v(H,.043,.079)),g0)}}const U=Xt(25402196),ct=Xt(21962286);for(let O=0;O<340;O++){V(ct);const[tt,ot]=O0(Ot,N.x,N.z);if(N.y<.76||tt>.89||ot>-.51)continue;const[ht,ut]=ft(Ot,Math.max(.592,tt-v(ct,.08,.175)),ot-.066),dt=N.y+v(ct,-.018,.131);E(N.x,N.y,N.z,ht,dt,ut,.005,.002);for(let bt=0;bt<Math.round(15*P);bt++){const pt=ct();I0(u,N.x+(ht-N.x)*pt,N.y+(dt-N.y)*pt,N.z+(ut-N.z)*pt,v(ct,.27,2.1),bt*2.4,ct()*6,v(ct,.045,.073),he(ct,2))}if(O%2)for(let bt=0;bt<5;bt++)I0(u,ht,dt,ut,ct()*6,bt*2.4,ct()*6,v(ct,.023,.045),he(U,2))}const rt=Xt(21962327);for(let O=0;O<192;O++){V(rt);const[tt,ot]=O0(Ot,N.x,N.z);if(N.y<.55||ot>-.77&&N.y<1.25)continue;const[ht,ut]=ft(Ot,tt+v(rt,-.024,.024),Math.max(-1.023,ot-(ot<-.77?.044:.016))),dt=N.y+v(rt,.012,.061);E(N.x,N.y,N.z,ht,dt,ut,.004,.002);const bt=3+Math.floor(rt()*4),pt=ot<-.83&&tt>.89&&dt>.77&&dt<1.24&&(tt>1.58||O%2===0),vt=Math.abs(tt-.85)<.035&&dt>1.3&&dt<1.4&&ot>-.86&&ot<-.68||Math.abs(tt-1.71)<.08&&dt>1.37&&ot>-.8&&ot<-.71;for(let xt=0;xt<bt;xt++){const St=v(rt,.68,1.25),Tt=pt?new P0(.49*St,.63*St,.99*St):he(U,2).multiplyScalar(St);vt&&Tt.setRGB(.42*St,.56*St,.95*St),I0(pt?p:u,ht,dt,ut,v(rt,.15,2.45),xt*2.4+O,rt()*6.28,v(rt,.021,.044),Tt)}}const et=Xt(22872146),Z=new s3,st=new zs;Z.direction.set(Ot.cx,0,Ot.cz);for(const[O,tt]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[ot,ht]=ft(Ot,O+v(et,-.036,.051),-1.12);Z.origin.set(ot,tt-.052,ht);let ut=1/0;for(let vt=0;vt<$.count;vt+=3)st.setFromAttributeAndIndices($,vt,vt+1,vt+2),Z.intersectTriangle(st.a,st.b,st.c,!1,Q)&&(ut=Math.min(ut,Q.distanceTo(Z.origin)));if(!Number.isFinite(ut))continue;Z.at(ut,N);const[dt,bt]=ft(Ot,O,v(et,-1.026,-1.011));E(N.x,N.y,N.z,dt,tt,bt,.0038,.002);for(let vt=0;vt<8;vt++){const xt=(vt+et())*.096,St=he(et,2).multiplyScalar(v(et,.83,1.38));I0(u,N.x+xt*(dt-N.x),N.y+xt*(tt-N.y),N.z+xt*(bt-N.z),v(et,.33,2.18),vt*2.4,et()*6,v(et,.029,.046),St)}const pt=4+Math.floor(4*et());for(let vt=0;vt<pt;vt++){const xt=2.4*vt,St=.025*Math.sqrt(vt/pt),[Tt,jt]=ft(Ot,O+St*Math.cos(xt),-1.036),_t=tt+St*Math.sin(xt);E(dt,tt,bt,Tt,_t,jt,.0016,.001);const Pt=v(et,.89,1.38);I0(p,Tt,_t,jt,v(et,.69,1.84),v(et,-.43,1.44),xt,v(et,.016,.027),new P0(.46*Pt,.61*Pt,1.04*Pt))}}}const li=new qs(1,4);{const q=Ot,W=Xt(21962287),$=Xt(2287591),B=li,N=B.getAttribute("position"),Q=O=>Math.sign(O)*Math.pow(Math.abs(O),.66);for(let O=0;O<N.count;O++){const tt=N.getX(O),ot=N.getY(O),ht=N.getZ(O),ut=.018*Math.sin(7*tt+9*ht+5*ot),dt=1-.24*ie.smoothstep(ot,-.36,.91),[bt,pt]=ft(q,-1-.035*ot+Q(tt)*(.251+ut)*dt,-.43+Q(ht)*(.134+ut)*dt);N.setXYZ(O,bt,.815+Q(ot)*(.462+ut)-.044*tt+.028*ht,pt)}B.computeVertexNormals(),i.push(B);const V=B.getAttribute("normal"),H=new lt,Y=new lt,U=new lt,ct=new lt,rt=new lt,et=new lt,Z=new vo,st=new zs;for(let O=0;O<N.count;O+=3){st.setFromAttributeAndIndices(N,O,O+1,O+2),U.fromBufferAttribute(V,O);const tt=-U.x*q.cx-U.z*q.cz,ot=.18+.82*ie.smoothstep(tt,-.45,.68),ht=Math.floor(st.getArea()*ot*2950*Math.sqrt(P)+W());for(let ut=0;ut<ht;ut++){if(H.lerpVectors(st.a,st.b,W()).lerp(st.c,1-Math.sqrt(W())),H.y<.458)continue;ct.set(0,1,0),Math.abs(U.y)>.94&&ct.set(1,0,0),ct.cross(U).normalize().applyAxisAngle(U,W()*Math.PI);const dt=ie.smoothstep(H.y+v(W,-.108,.108),.68,1.32),bt=ie.smoothstep(.55*U.y+.36*tt+v($,-.42,.42),-.25,.93),pt=he(W,2).multiplyScalar(v(W,.58,1.12)+.72*bt+.19*dt);pt.r*=1.08+.34*bt,pt.b*=.61,H.y>1.17&&W()<.1&&pt.setRGB(.37,.13,.036);for(const vt of[-1,1]){rt.copy(ct).multiplyScalar(vt).applyAxisAngle(U,v($,-.51,.51)).addScaledVector(U,v(W,.26,1.08)),rt.y+=v(W,-.27,.31)+.54*dt,rt.normalize(),et.crossVectors(rt,U).normalize().applyAxisAngle(rt,v(W,-.78,.78)),Z.makeBasis(et,rt,Y.crossVectors(et,rt));const xt=v(W,.03,.051+.007*dt)*(.93+.18*bt)*ie.smoothstep(H.y,.39,.49);Z.scale(Y.set(xt*v($,.68,1.05),xt,xt)).setPosition(H),u.add(Z,pt.clone().multiplyScalar(v(W,.64,1.26)))}}}}if(it){const q=it.getAttribute("position"),W=new lt,$=new lt,B=new zs,N=new lt,Q=new lt,V=new lt,H=new vo,Y=Xt(246422651);for(let U=0;U<q.count;U+=3){B.setFromAttributeAndIndices(q,U,U+1,U+2).getNormal($);const ct=$.x*we.cx+$.z*we.cz,rt=$.x*we.ax+$.z*we.az,et=Math.floor(2380*Math.sqrt(P)*B.getArea()*Math.max(rt,ct,$.y,0)+Y());for(let Z=0;Z<et;Z++){W.lerpVectors(B.a,B.b,Y()).lerp(B.c,1-Math.sqrt(Y()));const[st,O]=O0(we,W.x,W.z);if(W.y<.164||O<-1.666||st<-3.627)continue;const tt=he(Y,2).multiplyScalar(v(Y,1.05,1.84)+.39*Math.max(0,$.y));tt.r*=1.23,tt.b*=.78,N.set(0,1,0),Math.abs($.y)>.94&&N.set(1,0,0),N.cross($).normalize().applyAxisAngle($,Y()*6.28).addScaledVector($,v(Y,.25,.98)).normalize(),Q.crossVectors(N,$).normalize().applyAxisAngle(N,v(Y,-.63,.63)),H.makeBasis(Q,N,V.crossVectors(Q,N));const ot=Math.min(v(Y,.059,.094),.88*(-O-.944));u.add(H.scale(V.set(1.18*ot,ot,ot)).setPosition(W),tt)}}}{const q=li.getAttribute("position"),W=Xt(23272287),$=new zs,B=new lt,N=new lt,Q=new lt,V=new lt,H=new lt,Y=new vo;for(let U=0;U<q.count;U+=3){if($.setFromAttributeAndIndices(q,U,U+1,U+2).getNormal(N),Math.min($.a.y,$.b.y,$.c.y)>.52)continue;const ct=Math.floor(5100*Math.sqrt(P)*$.getArea()+W());for(let rt=0;rt<ct;rt++){if(B.lerpVectors($.a,$.b,W()).lerp($.c,1-Math.sqrt(W())),B.y<.405||B.y>.52)continue;const[et,Z]=O0(Ot,B.x,B.z);if(Z>-.35)continue;const st=Math.min(v(W,.049,.086),.78*(B.y-.388),.8*Math.min(et+1.37,-.63-et,Z+.67,-.19-Z));if(st<.015)continue;const O=he(W,2).multiplyScalar(v(W,.95,1.65));O.r*=1.23,O.b*=.65,Q.set(0,1,0).cross(N).normalize().applyAxisAngle(N,W()*6.28).addScaledVector(N,v(W,.33,1.26)),Q.y+=.41,Q.normalize(),V.crossVectors(Q,N).normalize().applyAxisAngle(Q,v(W,-.61,.61)),Y.makeBasis(V,Q,H.crossVectors(V,Q)),u.add(Y.scale(H.set(st*1.12,st,st)).setPosition(B),O)}}}if(e0){const q=A1.walls.find(rt=>rt.id===xn.sign.wall),[W,$]=q.points,B=We(W,[$[0]-W[0],$[1]-W[1]]),N=q.height+.065,Q=(rt,et,Z)=>{const[st,O]=ft(B,rt,et);return new lt(st,N+Z,O)},V=(rt,et,Z,st)=>E(rt.x,rt.y,rt.z,et.x,et.y,et.z,Z,st),H=Q(.74,.34,.166);V(e0,H,.047,.029);const Y=Xt(23282464),U=Xt(24642540),ct=new lt;for(let rt=0;rt<8;rt++){const et=.448+.134*rt,Z=.108+.111*Math.sin(rt*.44)+v(Y,-.043,.041),st=Q(et,v(Y,.043,.147),Z);V(H,st,.016,.007);for(let O=0;O<10;O++){const tt=O*2.4+v(Y,-.52,.52),ot=v(Y,-.11,.191),ht=Q(et+.118*Math.sin(tt),-.066+.137*Math.cos(tt),Math.max(.089,Z+ot));V(st,ht,.004,.0018);const ut=ot>.058&&Y()<.21,dt=Math.round(15*P);for(let bt=0;bt<dt;bt++){const pt=Math.sqrt((bt+U())/dt);ct.lerpVectors(st,ht,pt);const vt=he(U,2).multiplyScalar(v(U,.75,1.49)*(.74+.53*pt));vt.r*=1.48,ut&&pt>.82&&vt.setRGB(.43,.083,.035);const xt=Math.min(.84*(ct.y-N),v(U,.061,.1)*Math.sqrt(.5/P));I0(u,ct.x,ct.y,ct.z,v(U,.29,2.22),tt+2.4*bt,v(U,-.9,.9),xt,vt)}}}}{const q=Xt(29742363),W=Xt(22012972),$=(tt,ot,ht)=>{const[ut,dt]=ft(W0,tt,ot);return new lt(ut,ht,dt)},B=(tt,ot)=>tt+ot>2.45&&tt-ot<4.27||tt+ot>6.31&&tt-ot<8.11,N=new lt,Q=Math.round(6+7*P);for(const tt of kc){const ot=tt>6?.713:tt<3?.69:.644;for(const ht of[-.3,0,.3]){const ut=tt+ht,dt=B(ut,.32)?.968:1.015,bt=$(ut,dt,.316),pt=$(ut,dt,v(q,.363,.384)),vt=$(ut+v(q,-.033,.033),dt,v(q,.495,.527));E(bt.x,bt.y,bt.z,pt.x,pt.y,pt.z,.015,.012),E(pt.x,pt.y,pt.z,vt.x,vt.y,vt.z,.012,.007);const xt=v(q,.83,1.27),St=ot+v(q,-.018,.023)+(ut>7.59?.084:0);for(const[Tt,jt,_t]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[St,.975,2]]){const Pt=Tt<.48?pt:vt;for(const Rt of[-.154,-.052,.052,.154]){const c0=ut+Rt+v(q,-.022,.022),Yt=$(c0,jt+v(q,-.014,.014),Tt+v(q,-1,1)*(_t?.031:.008));E(Pt.x,Pt.y,Pt.z,Yt.x,Yt.y,Yt.z,.0045,.0017);const S0=W()*Math.PI*2;for(let Q0=0;Q0<Q;Q0++){N.lerpVectors(Pt,Yt,v(W,.59,1));const[g0,G0]=O0(W0,N.x,N.z),R0=B(g0,.17)?jt>1.1?.498-N.y:1.111-G0:1.34-G0,k0=.89*Math.min(G0-.797,R0),X0=v(W,.095,.133)*Math.pow(.5/P,.27),xe=he(W,2).multiplyScalar(xt*(.77+.21*_t)*v(W,.78,1.33));xe.r*=1.27;const te=_t?v(W,.61,1.98)-.14*_t:v(W,.62,1.69);I0(u,N.x,N.y,N.z,te,S0+Q0*2.4,v(W,-.44,.44),Math.min(X0,k0,(N.y-.322)*(_t?2.35:4.45)),xe)}}}}}const V=(tt,ot,ht,ut,dt)=>{const bt=$(ot,ht,ut);return E(tt.x,tt.y,tt.z,bt.x,bt.y,bt.z,dt,dt*.72),bt},H=Xt(31722974),Y=Xt(31712363),U=(tt,ot,ht,ut,dt)=>{const bt=V(tt,ot,ht,ut,.014);for(let pt=0;pt<10;pt++){const vt=tt.clone().lerp(bt,v(H,.44,1)),[xt,St]=O0(W0,vt.x,vt.z),Tt=pt*2.4+v(H,-.4,.4),jt=V(vt,xt+Math.cos(Tt)*dt,ie.clamp(St+Math.sin(Tt)*.096,.948,B(xt,.32)?.961:1.159),vt.y+v(H,-.09,.155),.004),_t=jt.y>1.41&&Y()<.33,Pt=v(Y,.109,.151)*(_t?.82:1),Rt=v(Y,.69,1.22),c0=7+Math.round(2*P);for(let Yt=0;Yt<c0;Yt++){const S0=Tt+(Yt+v(Y,-.17,.17))*Math.PI*2/c0,Q0=_t?he(Y,2).multiplyScalar(1.63):new P0(.039,.095,.058);Q0.multiplyScalar(Rt*v(Y,.78,1.25));const g0=v(Y,1.05,2.07)-(_t?.54:0);I0(g,jt.x,jt.y,jt.z,g0,S0,v(Y,-.19,.19),Pt*v(Y,.81,1),Q0)}}},ct=V($(5.773,1.144,.316),5.773,1.144,.64,.047),rt=V(ct,6.045,.942,.918,.037),et=V(rt,5.893,1.104,1.18,.028),Z=V(et,5.985,1.077,1.57,.022),st=V(rt,6.264,.96,1.21,.025),O=V(st,6.372,.951,1.568,.019);U(ct,5.59,1.079,.844,.134),U(rt,5.648,1.04,.939,.121),U(et,5.664,1.096,1.369,.134),U(Z,5.728,1.109,1.765,.134),U(Z,6.111,1.026,1.685,.143),U(O,6.243,.954,1.831,.132),U(O,6.521,.958,1.725,.135),U(st,6.495,.948,1.324,.127),U(st,6.124,1.022,1.323,.141)}V0();for(const q of a0)q();const hi=(q,W)=>Math.hypot(q-8.34,W-1.78)-.28,Oc=(q,W)=>q-6.46-.75*Math.max(0,W-2.4);(()=>{const q=Xt(3170755),W=Xt(3170756),$=(Y,U,ct)=>{const[rt,et]=ft(W0,-Y,U);return new lt(rt,ct,et)},B=(Y,U,ct)=>(E(Y.x,Y.y,Y.z,U.x,U.y,U.z,ct,ct*.43),U),N=[[6.68,1.57,.389],[6.69,1.78,.486],[6.7,1.99,.52],[6.89,1.556,.452],[6.89,1.78,.534],[6.9,1.973,.576],[6.72,2.196,.386],[6.96,2.208,.525],[7.13,2.394,.413],[7.35,2.354,.513],[7.55,2.524,.468],[7.77,2.413,.555],[7.93,2.282,.53],[8.09,2.222,.488],[8.293,2.306,.44],[7.17,2.629,.315],[7.413,2.732,.405],[7.72,2.753,.362],[8.031,2.655,.294],[7.12,2.85,.42],[7.33,3.04,.54],[7.57,3.11,.489],[7.78,3.13,.577],[7.98,3.04,.442],[8.19,3.077,.52],[8.34,2.87,.566],[8.47,2.67,.392],[8.5,2.23,.437],[8.56,2.44,.481],[7.88,2.85,.63],[7.45,2.95,.59]],Q=Xt(3170180),V=Xt(3169075),H=new lt;for(const[Y,U,ct]of N){const rt=U>2.2,et=B($(Y,U,-.009),$(Y,U,ct*.21),.008),Z=q()*Math.PI*2,st=q()>.45,O=(tt,ot)=>Math.min(ot-1.185-.038*tt,Oc(tt,ot)*.8,hi(tt,ot),3.36-ot,8.78-tt,rt?ot-2.09:Math.hypot(7.28-tt,Math.max(0,1.66-ot))-.255);for(let tt=0;tt<12;tt++){const ot=Z+tt*2.4,ht=v(V,.145,.224),ut=Y+Math.cos(ot)*ht,dt=U+Math.sin(ot)*ht;if(O(ut,dt)<.044)continue;const bt=B(et,$(.38*Y+.62*ut,.38*U+.62*dt,ct*v(V,.28,.56)),.005),pt=B(bt,$(ut,dt,v(V,.016,.082)),.003),vt=Math.ceil(12*Math.sqrt(P));for(let xt=0;xt<vt;xt++){H.lerpVectors(bt,pt,(xt+V())/vt);const[St,Tt]=O0(W0,H.x,H.z),jt=Math.min(.85*O(-St,Tt),H.y+.024,v(V,.072,.127));if(jt<.023)continue;const _t=he(V,2).multiplyScalar(v(V,.36,.73));_t.g*=.79,I0(g,H.x,H.y,H.z,v(V,.75,2.61),ot+xt*2.4,V()-.5,jt,_t)}}for(let tt=0;tt<10;tt++){const ot=Z+tt*2.4,ht=Y<7&&U<1.68&&tt%3===1,ut=v(q,.128,.215)+(ht?.058:0),dt=Y+ut*Math.cos(ot),bt=Math.max(6.53,rt?dt:Math.min(ht?7.012:6.964,dt)),pt=Math.max(rt?2.17:1.221+.038*bt,U+ut*Math.sin(ot));if(hi(bt,pt)<.087||Oc(bt,pt)<.095)continue;const vt=tt%3!==0,xt=ct*v(q,vt?.84:.34,vt?1.09:.71)+(vt?.031:0),St=B(et,$(bt,pt,xt),.0036);for(let Tt=0;Tt<13;Tt++){H.lerpVectors(et,St,v(W,.19,vt?.93:.99));const[jt,_t]=O0(W0,H.x,H.z),Pt=Math.min(O(-jt,_t),H.y);if(Pt<=.018)continue;const Rt=he(W,1).multiplyScalar(v(W,.81,1.54));Rt.r*=1.61,Rt.g*=.81,Rt.b*=1.22,I0(g,H.x,H.y,H.z,v(W,.51,2.13),ot+Tt*2.4,v(W,-.65,.65),Math.min(.86*Pt,v(W,.082,.143)),Rt)}if(W()<(vt?st?.97:.82:.45)){const Tt=(st?new P0(1.35,.238,1.34):new P0(.89,.104,.91)).multiplyScalar(v(W,.78,1.04)),jt=v(W,.024,.037);I0(p,St.x,St.y,St.z,v(W,.12,.66),ot,v(W,-.46,.46),jt,Tt.clone().multiplyScalar(.31));for(let _t=0;_t<4;_t++){const Pt=ot+1.57*_t,Rt=jt*.44,c0=ie.smoothstep(Math.cos(Pt+3*bt-2*pt),.12,.92),Yt=Tt.clone().lerp(new P0(1.92,.94,1.72),.86*c0);I0(p,St.x+Rt*Math.sin(Pt),St.y+.011,St.z+Rt*Math.cos(Pt),v(Q,.41,1.19),Pt,.25,jt*.66,Yt.multiplyScalar(v(Q,.76,1.35)))}(ht||tt%4===1)&&Q()>.29&&(H.lerpVectors(et,St,v(Q,.68,.83)),I0(p,H.x,H.y,H.z,v(Q,.21,.73),ot,.35,v(Q,.022,.034),Tt.clone().multiplyScalar(.68)))}}}})();{const q=Xt(31692207);for(const[W,$,B]of[[8.18,2.546,.735],[7.163,2.47,.599],[7.644,2.759,.49]]){const[N,Q]=ft(W0,-W,$);E(N,-.018,Q,N,.11,Q,.083,.062);for(let V=0;V<33;V++){const H=V/32,Y=H*1.42+v(q,.12,.24),U=V*2.4,ct=W0.cx*Math.sin(U)+W0.cz*Math.cos(U),rt=-W0.ax*Math.sin(U)-W0.az*Math.cos(U),et=Math.min(ct<0?($-2.13)/-ct:1,rt<.75*Math.max(ct,0)?Oc(W,$)/(.75*Math.max(ct,0)-rt):1),Z=Math.min(B*v(q,.81,1.06),et*.81);Cs.set(Y,U,v(q,-.24,.24),"YXZ"),Ao.compose(ps.set(N,.104-.06*H,Q),$s.setFromEuler(Cs),Uo.set(Z*1.94,Z,Z));const st=new P0(.126,.227,.181).lerp(new P0(.095,.12,.048),H**3);d.add(Ao,st.multiplyScalar(v(q,.68,1.34)))}}}{const q=Xt(220654),W=Xt(220454),$=(H,Y,U)=>(E(H.x,H.y,H.z,Y.x,Y.y,Y.z,U,U*.5),Y),B=new lt,N=(H,Y,U=!1,ct=1)=>{$(H,Y,.004);const rt=W()*Math.PI*2,et=Math.ceil(5*Math.sqrt(P));for(let Z=0;Z<et;Z++){B.lerpVectors(H,Y,(Z+.55)/et);for(let st=0;st<3;st++){const O=he(W,2).multiplyScalar(ct*v(W,.86,1.48));O.r*=1.18,I0(h,B.x,B.y,B.z,v(W,.51,1.83),rt+2.094*st+1.04*Z,v(W,-.54,.54),v(W,.075,.138),O)}}if(U){const Z=new P0(.85,.046,.068);for(let st=0;st<4;st++)B.lerpVectors(H,Y,1-.053*st),I0(p,B.x,B.y,B.z,v(W,.4,1.6),rt+2.4*st,.18,v(W,.023,.035),Z.clone().multiplyScalar(v(W,.81,1.25)))}},{inset:Q,height:V=.9}=oc;for(const H of oc.edges){const{len:Y,point:U}=un[H],ct=Y-(H===2?.7:H===8?1.06:.18);for(let rt=H===4?.7:.25;rt<ct;rt+=v(q,.12,.28)){const[et,Z]=U(rt,Q+v(q,-.16,.16)),st=new lt(et,Oo+V-.17,Z),O=H===6?Y-rt:H===7?rt:2,tt=.27+.73*ie.smoothstep(O,.17,.98),ot=(H===2&&rt>.52?.26:.15)*q(),ht=$(st,st.clone().add(new lt(.03,(.16+ot)*tt,.01)),.009);for(let ut=0;ut<6;ut++){const dt=ut*2.4+rt,bt=ut%2===0,pt=bt?st.clone().lerp(ht,.26+.1*ut):ht,vt=pt.clone().add(new lt(.13*Math.cos(dt),(v(q,.04,.19)+(bt?.06:0))*tt,.13*Math.sin(dt)));N(pt,vt,!1,bt?.66:.93)}}}for(const H of Ho.shrubs){if(H.kind!=="oleander")continue;const[Y,U]=H.at,ct=H.scale,rt=new lt(Y,Oo-.02,U);for(let et=0;et<11;et++){const Z=et*2.4,st=ct*v(q,.06,.36),O=$(rt,new lt(Y+st*Math.cos(Z),Oo+ct*v(q,.89,1.33),U+st*Math.sin(Z)),.017);R(O.x,O.y,O.z,.16*ct,1.15);for(let tt=0;tt<12;tt++){const ot=Z+tt*2.4,ht=ct*v(q,.09,.27),ut=O.clone().add(new lt(ht*Math.cos(ot),ct*v(q,.05,.3),ht*Math.sin(ot)));N(O,ut,q()<.14)}}}for(const H of[2,4]){const{point:Y,len:U}=un[H],ct=Xt(220600+H),rt=(et,Z,st)=>{const[O,tt]=Y(H===2?U-et:et,Q+Z);return new lt(O,Oo+st,tt)};for(let et=0;et<15;et++){const Z=et*2.4,st=.2+.046*et,O=$(rt(.62,0,st-.09),rt(.5,.14*Math.sin(Z),st+.052),.008);for(let tt=0;tt<6;tt++){const ot=st+v(ct,.08,.23);N(O,rt(v(ct,.43,.55),v(ct,-.21,.21),ot))}}}}{const q=Xt(22060409),W=Xt(22060410),$=(pt,vt,xt,St)=>{const[Tt,jt]=un[pt].point(vt,xt);return new lt(Tt,Oo+St,jt)},B=(pt,vt,xt)=>(E(pt.x,pt.y,pt.z,vt.x,vt.y,vt.z,xt,xt*.65),vt),N=new P0(.75,.031,.038),Q=new P0(.51,.57,.96),V=(pt,vt,xt,St,Tt)=>{B(pt,vt,.0045);const jt=Math.ceil(5*Math.sqrt(P)),_t=new lt,Pt=he(W,W()<.55?2:1).multiplyScalar(v(W,.79,1.46));Pt.r*=1.31,Pt.g*=.77;for(let Rt=0;Rt<jt;Rt++){_t.lerpVectors(pt,vt,(Rt+.7)/jt);for(const c0 of[-1,1])I0(u,_t.x,_t.y,_t.z,St+v(W,-.46,.46),xt+c0*v(W,.31,1.22),v(W,-.55,.55),v(W,.068,.099),Pt.clone().multiplyScalar(v(W,.83,1.32)));Tt&&Rt>=jt-3&&I0(p,_t.x,_t.y,_t.z,v(W,.64,1.66),xt+v(W,-1.3,1.3),Rt*1.4,v(W,.025,.046),Tt)}};for(const[pt,vt,xt]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:St,dz:Tt}=un[pt],jt=Math.atan2(-Tt,St),_t=$(pt,vt,.43,v(q,.27,.51)),Pt=B(_t,$(pt,vt,.075,v(q,.213,.285)),.011),Rt=v(q,-.074,.074),c0=B(Pt,$(pt,vt+Rt,-.104,.182),.008);for(const Yt of[-1,0,1]){const S0=vt+Rt+Yt*v(q,.062,.126),Q0=.06+xt+(Yt===0?0:v(q,.015,.074));V(c0,$(pt,S0,-.15,Q0),jt+Yt*.75,v(q,1.43,2.46)+(.075-xt)*4)}}const H=Ho.shrubs.find(pt=>pt.id==="np-terrace-oleander-1"),[Y,U]=H.at,ct=Xt(22061125),rt=new lt(Y,Oo-.02,U);for(let pt=0;pt<11;pt++){const vt=pt*2.4,xt=v(ct,.1,.355),St=v(ct,1.31,1.87),Tt=(Rt,c0)=>new lt(Y+Rt*Math.cos(vt),Oo+c0,U+Rt*Math.sin(vt)),jt=B(rt,Tt(xt*.45,.79),.023),_t=B(jt,Tt(xt,St-.3),.015),Pt=B(_t,Tt(xt*.91,St),.009);for(let Rt=0;Rt<12;Rt++){const c0=_t.clone().lerp(Pt,Rt/11),Yt=vt+Rt*2.4,S0=v(ct,.1,.207),Q0=c0.clone().add(new lt(S0*Math.cos(Yt),v(ct,.033,.208),S0*Math.sin(Yt)));V(c0,Q0,Math.PI/2-Yt,v(ct,.46,1.53),Rt>5&&ct()<.26?N:void 0)}}const et=un[16],Z=Math.atan2(et.dz,-et.dx),st=(pt,vt,xt=.32)=>$(16,et.len+pt,xt,vt);let O=st(.37,-.02);const tt=Xt(22060438);for(let pt=1;pt<=11;pt++){const vt=1.91*(pt+v(tt,-.23,.16))/11,xt=O;O=B(xt,st(.37+.063*Math.sin(pt*1.6),vt),.026-.0014*pt);for(let St=0;St<5;St++){const Tt=(pt*5+St)*2.4,jt=v(tt,.68,1),_t=xt.clone().lerp(O,v(tt,.08,.97)),Pt=.37+.215*jt*Math.cos(Tt),Rt=.39+.133*jt*Math.sin(Tt),c0=Math.min(1.95,_t.y-Oo+v(tt,.06,.26)),Yt=st(Pt,c0,Rt);V(_t,Yt,Z+Tt,.81);for(const S0 of[-1,1]){const Q0=st(Pt+S0*v(tt,.036,.084),Math.min(2.04,c0+v(tt,-.075,.174)),Rt+v(tt,-.035,.047));V(Yt,Q0,Z+Tt+S0*.83,v(tt,.48,1.88),pt>3&&tt()<.44?Q:void 0)}}}for(let pt=1;pt<=9;pt++){const vt=.37-.16*pt;O=B(O,st(vt,2.025+.024*Math.sin(pt)),.011);for(let xt=0;xt<5;xt++){const St=st(vt+v(q,-.11,.08),v(q,1.78,2.04),v(q,.285,.47));V(O,St,Z+v(q,-1.51,1.51),2.16,q()<.24?Q:void 0)}}const ot=Xt(22060960),ht=Xt(22060961),ut=st(.54,-.025,.59),dt=new P0(.93,.92,.92);for(const[pt,vt,xt,St]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const Tt=B(ut,st(pt,vt,xt),.012+.018*St);R(Tt.x,Tt.y,Tt.z,St*.72,1.23);const jt=v(ot,-.087,.085);for(let _t=0;_t<17;_t++){const Pt=_t*2.4+vt*7,Rt=v(ot,-.6,1),c0=St*Math.sqrt(1-Rt*Rt)*v(ot,1.04,1.38),Yt=st(pt+c0*Math.cos(Pt)+jt*Rt,vt+St*Rt*1.38,xt+c0*Math.sin(Pt)),S0=vt>.36&&ot()<(vt>1?.64:.29);if(V(Tt,Yt,Z+Pt,v(ot,.48,1.54),S0?ot()<.35?dt:Q:void 0),S0&&Rt>-.35){const Q0=Yt.clone().sub(Tt).normalize(),g0=ht()<.42?4:2;for(let G0=0;G0<g0;G0++){const D0=Pt+G0*2.4,R0=Yt.clone().addScaledVector(Q0,v(ht,.024,.041));R0.x+=.021*Math.cos(D0),R0.z+=.021*Math.sin(D0),R0.y+=v(ht,-.012,.012),B(Yt,R0,.0018),I0(p,R0.x,R0.y,R0.z,v(ht,.62,1.63),D0,v(ht,-.55,.55),v(ht,.028,.042),ht()<.49?dt:Q)}}}}const bt=Xt(22040670);for(const{joint:pt,side:vt,node:xt}of C0){const St=pt.y>3.81,Tt=pt.y<2.87,jt=vt<0?.024:-.114,_t=B(pt,xt(jt,pt.y+.063,.28),.013);if(St||Tt){const Pt=B(_t,xt(.16,pt.y+.034,.47),.009),Rt=St?.134:.107;R(Pt.x,Pt.y,Pt.z,Rt,.92);for(let c0=0;c0<19;c0++){const Yt=c0*2.4,S0=xt(.21+.162*Math.cos(Yt),pt.y+v(bt,-.034,.144),.52+.172*Math.sin(Yt));V(Pt,S0,Yt,v(bt,.5,1.79))}}for(let Pt=0;Pt<12;Pt++){const Rt=v(bt,-.052,.207),c0=St||Tt?v(bt,.064,.42):jt+v(bt,-.032,.022),Yt=xt(c0,pt.y+Rt,v(bt,.35,.62));B(_t,Yt,.005);const S0=Math.ceil(8*Math.sqrt(P)),Q0=(St||pt.y>3.46||Tt)&&bt()<(St?.72:.28),g0=Pt*2.4;for(let G0=0;G0<S0;G0++){const D0=_t.clone().lerp(Yt,(G0+.72)/S0);I0(u,D0.x,D0.y,D0.z,v(W,.48,1.91),g0+2.4*G0,v(W,-.63,.63),v(W,.058,.088),he(W,1)),G0%2===0&&I0(u,D0.x,D0.y,D0.z,v(W,.9,2.19),g0+2.4*G0+Math.PI,v(W,-.55,.55),v(W,.059,.087),he(W,2)),Q0&&G0>=S0-3&&I0(m,D0.x,D0.y,D0.z,W()*6,g0+2.4*G0,W()*6,v(W,.04,.059),ds(W))}}}}const fi=new Mo(He.geo,t.leaves),di=new Mo(He.geo,t.leaves),pi=new Mo(Kf(),t.bracts,!1),U1=new Mo(new qs(1),t.bracts,!1),Il=(q,W,$,B)=>{const N=new sn().setFromEuler(new x2(W,$,0,"YXZ")),Q=q.x*11+q.z*7,V=(H,Y,U,ct,rt,et,Z,st,O)=>{ps.set(Y,U,ct).multiplyScalar(B).applyQuaternion(N).add(q),$s.setFromAxisAngle(Uo.set(0,1,0),rt).premultiply(N),H.add(Ao.compose(ps,$s,Uo.set(et,Z,st).multiplyScalar(B)),O)};V(p,0,.11,0,Q,.29,.2,.29,new P0(.187,.004,.018));for(let H=0;H<5;H++){const Y=Q+H*Math.PI*2/5,U=Math.sin(3*Y);V(pi,0,0,0,Y,.953+.047*U,.95+.21*Math.cos(Y),.98+.063*U,new P0(.8,.017,.032).multiplyScalar(.93+.21*U))}V(U1,0,.016,0,0,.143,.097,.143,new P0(.18,.003,.012)),V(U1,0,.397,0,0,.046,.47,.046,new P0(.97,.12,.043));for(let H=0;H<12;H++){const Y=Q+H*2.4;V(U1,.053*Math.sin(Y),.52+H*.021,.053*Math.cos(Y),Y,.042,.049,.055,H>9?new P0(1.26,.13,.034):new P0(1.42,.77,.088))}};for(const[q,W]of D1.entries()){const $=G?.8:P,B=Xt(31692017+q),N=Pt=>.29+.71*ie.smoothstep(Pt,.55,1.13),Q=Xt(31692207+q),V=Xt(22073169+q),H=Xt(31691701+q),Y=Xt(3169123+q),U=new lt,ct=new lt,rt=new lt,et=W.map(([Pt,Rt])=>new lo(Pt,Rt)),Z=et.slice(1).map((Pt,Rt)=>Pt.clone().sub(et[Rt]).normalize()),st=et.map((Pt,Rt)=>{const c0=Z[Math.max(Rt-1,0)],Yt=Z[Math.min(Rt,Z.length-1)],S0=1/(1+c0.dot(Yt));return new lo(-c0.y-Yt.y,c0.x+Yt.x).multiplyScalar(S0)}),O=[{p:et[0],offset:st[0],s:0}];let tt=0;for(let Pt=0;Pt<Z.length;Pt++){const Rt=et[Pt].distanceTo(et[Pt+1]),c0=Math.ceil(Rt/.094);for(let Yt=1;Yt<=c0;Yt++)O.push({p:et[Pt].clone().lerp(et[Pt+1],Yt/c0),offset:st[Pt].clone().lerp(st[Pt+1],Yt/c0),s:tt+Rt*Yt/c0});tt+=Rt}const ot=Xt(31690344+q),ht=Array.from({length:Math.ceil(tt/.54)+2},()=>ot()),ut=O.map(({s:Pt})=>{const Rt=Pt/.54,c0=Math.floor(Rt),Yt=ie.lerp(ht[c0],ht[c0+1],ie.smoothstep(Rt-c0,0,1));return{open:Yt,height:.491+Yt**3*(q?.104:.152)+v(ot,-.014,.024),lean:v(ot,-.025,.025)}}),dt=Xt(31690917+q),bt=Xt(31690918+q),pt=(Pt,Rt,c0,Yt)=>E(Pt.x,Pt.y,Pt.z,Rt.x,Rt.y,Rt.z,c0,Yt,k);for(let Pt=1;Pt<O.length;Pt+=2+Math.floor(3*dt())){const{p:Rt,offset:c0,s:Yt}=O[Pt],S0=c0.clone().normalize(),Q0=(X0,xe,te)=>{const J0=ie.clamp(X0,-Yt-.038,tt-Yt+.038);return new lt(Rt.x+J0*S0.y+xe*S0.x,te,Rt.y-J0*S0.x+xe*S0.y)},g0=Q0(0,v(dt,-.072,.072),.442),G0=Q0(v(dt,-.057,.057),v(dt,-.082,.082),v(dt,.5,.6)),D0=v(dt,.025,.041);pt(g0,G0,D0,D0*.84);const{open:R0,height:k0}=ut[Pt];for(let X0=0;X0<5;X0++){const xe=X0*2.4+Yt+v(dt,-.52,.52),te=Math.sin(xe),J0=Math.cos(xe),F0=Q0(te*.146,J0*.138,v(dt,.558,.711)),ae=Q0(te*.251,J0*.164,v(dt,.946,1.075));pt(G0,F0,D0*.53,.011),pt(F0,ae,.011,.006);const $0=Q0(te*.32-J0*.091,J0*.22+te*.063,Math.max(.539,k0+v(bt,-.04,.226)));pt(F0,$0,.009,.004);for(let ge=0;ge<2;ge++){const be=F0.clone().lerp($0,v(bt,.48,1)),ne=v(bt,.155,.262)*(ge===0||J0>0?1:-1),ye=te*.287+v(bt,-.19,.18),ke=Q0(ye,ne,Math.max(.515,$0.y+v(bt,-.166,.123)));if(pt(be,ke,.005,.002),bt()<R0*.37)continue;const Re=Math.ceil((16-5*R0)*Math.sqrt($));for(let je=0;je<Re;je++){const Qe=be.clone().lerp(ke,v(bt,.29,1)),_o=Math.min(Qe.y-.468,v(bt,.061,.103)),ko=v(bt,.48,2.79),Bo=bt()-.5,os=he(bt,2).multiplyScalar(v(bt,.18,.47)).lerp(new P0(.036,.039,.027),.41);if(G){const Yn=-(S0.x*W0.ax+S0.y*W0.az)*ne;if(B()>(Yn>.02?1:.61))continue;os.multiplyScalar(N(Qe.y))}I0(u,Qe.x,Qe.y,Qe.z,ko,xe+je*2.4,Bo,_o,os)}}}}const vt=new Xo(2,2,2,O.length-1,8,8).toNonIndexed(),xt=vt.getAttribute("position"),St=new Float32Array(xt.count);for(let Pt=0;Pt<xt.count;Pt++){const Rt=Math.round((xt.getX(Pt)+1)*.5*(O.length-1)),{p:c0,offset:Yt,s:S0}=O[Rt],Q0=.5*(xt.getY(Pt)+1),g0=xt.getZ(Pt),G0=Math.min(S0,tt-S0);St[Pt]=G0;const D0=1-ie.smoothstep(G0,0,.32),R0=ie.smoothstep(Q0,0,.28),{height:k0,lean:X0,open:xe}=ut[Rt],te=k0+.042*g0*g0+g0*(X0+.034*xe),J0=.134+X0*(1-Q0)+R0*(.109+.015*Math.sin(8*S0+2*g0)+.012*Math.sin(25*S0+9*Q0)-.029*Q0**7),F0=J0*Math.sqrt(Math.max(0,1-g0*g0))*D0,ae=(q===0&&S0<tt*.5?.098:.153)*(1-ie.smoothstep(G0,0,.68)),$0=S0<tt*.5?ae-F0:F0-ae,ge=S0<tt*.5?Z[0]:Z[Z.length-1],be=1.382+.031*Math.sin(3.42*S0+q)+.022*Math.cos(10*S0+g0)-.054*g0**6-.046*D0;xt.setXYZ(Pt,c0.x+ge.x*$0+Yt.x*g0*J0,te+(be-te)*Q0,c0.y+ge.y*$0+Yt.y*g0*J0)}vt.computeVertexNormals(),i.push(vt);const Tt=new zs,jt=new lt,_t=new lt;for(let Pt=0;Pt<xt.count;Pt+=3){Tt.setFromAttributeAndIndices(xt,Pt,Pt+1,Pt+2),Tt.getNormal(jt);const Rt=-(jt.x*W0.ax+jt.z*W0.az),c0=Rt>.63&&Math.abs(jt.y)<.69&&Math.min(St[Pt],St[Pt+1],St[Pt+2])>.28,Yt=Math.floor(Tt.getArea()*(jt.y<-.6||Rt<-.33?154:694)*$+Q());for(let S0=0;S0<Yt;S0++){_t.lerpVectors(Tt.a,Tt.b,Q()).lerp(Tt.c,1-Math.sqrt(Q()));const Q0=.5+.3*Math.sin(4*_t.x+6*_t.z)+.2*Math.cos(10*_t.z+7*_t.x),g0=Math.sin(14*_t.x+7*_t.z-13*_t.y),G0=Q()<.067+.12*Q0+.163*Math.max(0,jt.y),D0=Ne(_t,G0,Q(),!0),R0=c0?ze(_t):0;D0.multiplyScalar((.27+.47*_t.y)*(.52+.86*Q0)*(.92+.15*g0)*(1-.44*R0));const k0=c0?Math.cos(8*_t.x-10*_t.z+5*_t.y)*Math.sin(14*_t.y+6*_t.z):0,X0=(G0?.84:1.79)+.44*g0+v(Q,-.61,.61)+k0*.45,xe=Math.atan2(jt.x,jt.z)+.78*g0+v(Q,-.89,.89),te=Math.min(_t.y-.47,(G0?v(Q,.028,.066):v(Q,.039,.087))*(1-.39*R0)),J0=v(Q,-.93,.93);if(G&&D0.multiplyScalar(N(_t.y)),(!G||G0||Rt>.43||jt.y>.46||B()<.36)&&I0(Rt>.43||G0?He:u,_t.x,_t.y,_t.z,X0,xe,J0,te,D0),c0&&_t.y>.604&&_t.y<1.34){_t.y>.68&&_t.y<1.23&&Y()<.048+.19*R0&&js(_t,jt,!0,Y);const F0=H()<.5?-1:1,ae=H()<.41?2:1;for(let $0=0;$0<ae;$0++){const ge=F0*($0?-1:1)*v(H,1.08,2.77);U.set(0,1,0).projectOnPlane(jt).normalize().applyAxisAngle(jt,ge).addScaledVector(jt,v(H,.44,.91)).normalize(),ct.crossVectors(U,jt).normalize().applyAxisAngle(U,v(H,-.52,.52)),rt.crossVectors(ct,U);const be=v(H,.044,.093)*(1-.47*R0)*(1+.21*k0);Ao.makeBasis(ct,U,rt).scale(Uo.set(be*v(H,.76,1.34),be,be*(1+.38*g0))).setPosition(_t);const ne=Ne(_t,H()<.11,H(),!0);if(G){if($0&&be<.079)continue;ne.multiplyScalar(N(_t.y))}fi.add(Ao,ne.multiplyScalar((.38+.4*_t.y)*(.61+.67*Q0)*(1-.37*R0)))}}if(c0&&_t.y>.68&&_t.y<.87&&so()<.12+.23*k0){const F0=new lt(jt.x*.47,-1,jt.z*.47).addScaledVector(new lt(jt.z,0,-jt.x),v(so,-.69,.69)).normalize(),ae=_t.clone().addScaledVector(F0,v(so,.068,.139));pt(_t,ae,.0033,.0012);for(let $0=0;$0<6;$0++){const ge=_t.clone().lerp(ae,($0+1)/6),be=F0.clone().applyAxisAngle(jt,($0%2?1:-1)*v(so,.24,1.36)),ne=be.clone().cross(jt).normalize().applyAxisAngle(be,v(so,-.67,.67)),ye=Math.min(v(so,.042,.086),(ge.y-.478)*.88);Ao.makeBasis(ne,be,ne.clone().cross(be)).scale(Uo.set(ye*v(so,.84,1.18),ye,ye)).setPosition(ge),co.add(Ao,Ne(ge,!1,so(),!0).multiplyScalar(G?.78*N(ge.y):.78))}}if(!q&&_t.y>1.09&&jt.y>.26&&V()<.008){const F0=_t.clone().addScaledVector(jt,.065),ae=Math.atan2(jt.x,jt.z),$0=new lt(Math.cos(ae),0,-Math.sin(ae)),ge=_t.clone().lerp(F0,.48).addScaledVector($0,.009);pt(_t,ge,.005,.004),pt(ge,F0,.004,.003);for(const be of[-1,1]){const ne=ge.clone().addScaledVector($0,.023*be).addScaledVector(jt,.011);pt(ge,ne,.0027,.0014),I0(di,ne.x,ne.y,ne.z,1.29,ae+be*1.24,.18*be,.043,new P0(.092,.137,.046))}Il(F0,v(V,.48,1.37),ae,v(V,.044,.062))}}}}{const q=We([-165.46,31.77],[3.83,-2.46]),W=(ct,rt,et,Z)=>[...O0(E0,...ft(q,ct,-et)),rt,Z],$=It([W(3.49,Ws-.01,.289,.052),W(3.63,.91,.291,.045),W(3.71,1.31,.248,.039),W(3.96,1.77,.24,.046),W(3.86,2.11,.225,.037),W(3.73,2.48,.254,.043),W(3.38,2.68,.29,.031),W(3.11,2.77,.291,.027),W(2.86,2.79,.281,.023),W(2.72,2.96,.274,.019),W(2.23,3.04,.28,.015),W(1.9,3.18,.31,.009),W(1.47,2.95,.27,.004)]),B=Xt(31673169),N=Xt(31673170),Q=(ct,rt,et)=>E(ct.x,ct.y,ct.z,rt.x,rt.y,rt.z,et,et*.48,k),V=$.getPoint(.25),H=It([[...O0(E0,V.x,V.z),V.y,.034],W(4.11,1.98,.182,.029),W(4.16,2.26,.192,.026),W(4.01,2.53,.243,.022),W(3.86,2.81,.269,.019),W(3.49,3.01,.291,.016),W(3.16,3.24,.312,.012),W(2.64,3.14,.29,.008),W(2.01,3.28,.32,.005)]),Y=Xt(31672207),U=Xt(3167391);for(const[ct,rt]of[[$.getPoint(.33),[[3.69,2.23,.36],[3.57,2.59,.41],[3.22,2.72,.39],[2.82,3.1,.33],[2.54,3.25,.36]]],[$.getPoint(.39),[[3.68,2.45,.41],[3.92,2.86,.48],[3.72,3.17,.51],[3.44,3.28,.41],[3.25,3.65,.47]]],[H.getPoint(.38),[[4.02,2.94,.36],[3.69,3.06,.41],[3.18,3.02,.51],[2.78,2.95,.54],[2.41,3.26,.36]]],[$.getPoint(.63),[[2.71,2.76,.39],[2.43,2.94,.46],[2.11,2.88,.54],[1.77,3.01,.39],[1.42,2.77,.48]]]]){const et=It([[...O0(E0,ct.x,ct.z),ct.y,.019],...rt.map(([Z,st,O],tt)=>W(Z,st,O,.016-.003*tt))]);for(let Z=0;Z<13;Z++){const st=et.getPoint((Z+.6)/13),[O,tt]=O0(q,st.x,st.z),[ot,ht]=ft(q,Math.max(1.31,O+v(U,-.225,.17)),tt-v(U,.01,.178)),ut=new lt(ot,st.y+v(U,-.1,.236),ht);if(Q(st,ut,.005),!(Z<3||U()<.23))for(let dt=0;dt<Math.ceil(23*P);dt++){const bt=st.clone().lerp(ut,v(U,.23,1));I0(g,bt.x,bt.y,bt.z,v(U,.55,2.6),dt*2.4+Z,U()-.5,v(U,.056,.108),he(U,1).multiplyScalar(v(U,.58,1.16)))}}}It([W(3.57,Ws-.01,.329,.029),W(3.81,.91,.297,.023),W(3.92,1.24,.318,.02),W(3.9,1.58,.295,.026),[...O0(E0,V.x,V.z),V.y,.027]]);for(const[ct,rt]of[[V,[[3.82,1.92],[3.67,2.02],[3.61,2.29]]],[V,[[4.18,1.83],[4.24,2.04],[4.42,2.08]]],[$.getPoint(5/12),[[3.8,2.69],[3.59,3.04],[3.66,3.42],[3.48,3.67],[3.13,3.91]]],[H.getPoint(.375),[[4.19,2.88],[4.11,3.24],[4.18,3.58],[3.91,3.82]]],[$.getPoint(.5),[[3.14,2.97],[3.02,3.39],[2.76,3.56],[2.49,3.91]]],[$.getPoint(.75),[[2.52,3.26],[2.09,3.42],[1.73,3.66]]],[$.getPoint(1),[[1.39,2.89],[1.38,2.72]]]]){const et=ct.y>2.4,Z=It([[...O0(E0,ct.x,ct.z),ct.y,et?.019:.008],...rt.map(([st,O],tt)=>W(st,O,O>3.3?.448:.312,.004+(et?.014:.004)*(1-(tt+1)/rt.length)))]);for(let st=0;st<rt.length*2;st++){const O=Z.getPoint((st+1)/(2*rt.length)),[tt,ot]=O0(q,O.x,O.z),[ht,ut]=ft(q,Math.min(4.47,Math.max(et?1.27:3.58,tt+(st%2?1:-1)*v(Y,.095,.273))),ot-v(Y,.043,.109)),dt=new lt(ht,Math.min(4.02,O.y+v(Y,-.084,.23)),ut);if(Q(O,dt,et?.006:.003),!et)continue;const bt=Math.ceil(14*P);for(let pt=0;pt<bt;pt++){const vt=O.clone().lerp(dt,(pt+.5)/bt);I0(u,vt.x,vt.y,vt.z,v(Y,.43,2.5),st+pt*2.4,Y()*6,v(Y,.054,.104),he(Y,1).multiplyScalar(.73)),tt<1.72&&pt>=bt-4&&I0(m,vt.x,vt.y,vt.z,Y()*6,pt*2.4,Y()*6,v(Y,.039,.064),ds(Y).multiplyScalar(.68))}}}for(const[ct,rt,et]of[[.52,.18,.19],[.67,-.18,.16],[.88,-.21,-.11],[.96,-.23,-.27],[1,-.37,-.12]]){const Z=H.getPoint(ct),[st,O]=O0(q,Z.x,Z.z),tt=(ht,ut,dt)=>{const[bt,pt]=ft(q,st+ht,O-dt);return new lt(bt,Math.min(3.34,Z.y+ut),pt)},ot=tt(.66*rt,.45*et,.044);Q(Z,ot,.005);for(let ht=0;ht<6;ht++){const ut=tt(rt+v(Y,-.11,.11),et+v(Y,-.13,.09),v(Y,.05,.17));Q(ot,ut,.003);for(let dt=0;dt<Math.ceil(9*P);dt++){const bt=ot.clone().lerp(ut,Y());I0(h,bt.x,bt.y,bt.z,v(Y,.78,2.4),dt*2.4+ht,Y()*6.28,v(Y,.067,.106),he(Y,1))}if(ct>.84)for(let dt=0;dt<5;dt++){const bt=ut.clone().lerp(ot,v(Y,0,.29));I0(m,bt.x,bt.y,bt.z,Y()*6,2.4*dt,Y()*6,v(Y,.041,.063),new P0(.58,.038,.171).multiplyScalar(v(Y,.74,1.29)))}}}for(let ct=0;ct<22;ct++){const rt=$.getPoint(.46+.54*ct/22),[et,Z]=O0(q,rt.x,rt.z),st=(ut,dt,bt)=>{const[pt,vt]=ft(q,Math.min(4.24,et+ut),Z-bt);return new lt(pt,Math.min(3.36,rt.y+dt),vt)},O=ct%3===0?1:-1,tt=et>3.72?.21:.45,ot=st(O*v(B,.04,.18),v(B,.055,.27),v(B,.025,.075));Q(rt,ot,.006);const ht=ct>7&&B()<.35;for(let ut=0;ut<4;ut++){const dt=st(O*v(B,.13,tt),v(B,et>3?.15:-.14,.52),v(B,.045,.171));Q(ot,dt,.003);const bt=Math.ceil(10*P);for(let pt=0;pt<bt;pt++){const vt=ot.clone().lerp(dt,(pt+.72)/bt);I0(h,vt.x,vt.y,vt.z,v(N,.45,2.57),pt*2.4+ct,N()*6.28,v(N,.064,.105),he(N,1)),ht&&pt>=bt-2&&I0(m,vt.x,vt.y,vt.z,N()*6,pt*2.4,N()*6,v(N,.033,.054),ds(N))}}}}{const q=Xt(317029740),W=(rt,et,Z)=>{const[st,O]=ft(W0,rt,et);return new lt(st,Z,O)},$=(rt,et,Z)=>(E(rt.x,rt.y,rt.z,et.x,et.y,et.z,Z,Z*.57),et),B=(rt,et,Z)=>{const st=q()*Math.PI*2;for(let O=0;O<5;O++){const tt=Z?new P0(.145,.196,.057):new P0(.04,.086,.041);I0(g,rt.x,rt.y,rt.z,v(q,.68,2.19),st+O*2.4,v(q,-.68,.68),et*v(q,.67,1.19),tt.multiplyScalar(v(q,.68,1.43)))}},N=(rt,et,Z)=>{const st=rt.clone().lerp(et,.58);st.y+=.082,$(rt,st,.009),$(st,et,.006);for(let O=0;O<9;O++){const tt=O<4?rt.clone().lerp(st,.19+.2*O):st.clone().lerp(et,(O-4)*.25),ot=O*2.4+q(),ht=tt.clone().add(new lt(Z*Math.cos(ot),v(q,-.105,.146),Z*Math.sin(ot)));if($(tt,ht,.003),B(ht,.125,O>6),B(ht.clone().lerp(tt,.52),.103,!1),O<3||q()<.2)continue;const ut=new P0(v(q,.42,.78),.021,v(q,.3,.62));for(let dt=0;dt<Math.ceil(6*Math.sqrt(P));dt++){const bt=ht.clone().lerp(tt,v(q,0,.46));bt.x+=v(q,-.033,.033),bt.z+=v(q,-.032,.032),I0(m,bt.x,bt.y,bt.z,v(q,.33,2.66),dt*2.4,q()*6,v(q,.029,.055),ut.clone().multiplyScalar(v(q,.66,1.34)))}}},Q=W(-.152,-1.31,2.285),V=W(.064,-1.128,2.62),H=W(-.205,-1.745,2.285);for(const[rt,et,Z]of[[-.38,-2.86,2.24],[-.24,-2.45,2.45],[-.49,-2.11,2.29],[-.28,-1.86,2.74],[-.45,-1.32,2.36],[.28,-1.49,2.59],[.45,-1.02,2.22]])N(et<-1.69?H:Q,W(rt,et,Z),.139);for(const[rt,et,Z]of[[-.15,-.74,2.78],[.23,-.58,2.83],[-.14,-.21,2.72],[.39,-.87,2.55]])N(V,W(rt,et,Z),.115);N(W(.005,1.16,2.555),W(-.15,1.49,2.83),.15);for(let rt=0;rt<17;rt++){const et=2.4*rt,Z=W(-.38,-1.79,.013),st=$(Z,W(-.44-.173*Math.cos(et),-1.79+.27*Math.sin(et),v(q,.119,.314)),.007);B(st,.112,!0),B(st.clone().lerp(Z,.36),.1,!1)}const Y=(rt,et,Z,st,O)=>{const tt=W(rt,et,Z),ot=$(tt,W(rt+.019,et-.035,Z+.36*O),.023);for(let ht=0;ht<23;ht++){const ut=ht*2.4,dt=st*v(q,.36,1),bt=W(rt+dt*Math.sin(ut),et+dt*Math.cos(ut),Z+O*v(q,.45,1));$(ot,bt,.006);for(let pt=0;pt<4;pt++)B(bt.clone().lerp(ot,.19*pt),.105,ht%4===0)}};Y(-.49,-3.975,0,.276,.397),Y(-.55,-4.53,0,.33,.534),Y(-.43,-1.78,.015,.213,.295),Y(1.255,1.077,.318,.138,.805),Y(1.835,1.073,.318,.127,1.08),Y(2.186,1.081,.318,.13,.916),N(H,W(-.345,-2.351,2.139),.123),N(H,W(-.426,-1.958,2.43),.154),N(V,W(.224,-.465,2.736),.099);const U=Xt(3170175),ct=(rt,et,Z)=>{const st=rt.clone().lerp(et,.61);st.y+=v(U,.024,.079),$(rt,st,.009),$(st,et,.005);const O=Math.ceil(19*Math.sqrt(P));for(let tt=0;tt<O;tt++){const ot=st.clone().lerp(et,U()),ht=Math.min(ot.y-.51,v(U,.043,.082)),ut=new P0(.058,.078,.043).multiplyScalar(v(U,.27,.94));I0(He,ot.x,ot.y,ot.z,v(U,1.37,2.66),Z+v(U,-1.25,1.25),U()-.5,ht,ut)}};for(let rt=0;rt<9;rt++){const et=-.52-.371*rt,Z=1.77+v(q,-.045,.045),st=$(W(et,Z,.455),W(et+.05,Z-.026,.637),v(q,.021,.038));for(let O=0;O<(rt===5?1:4);O++){const tt=W(et+v(U,-.16,.1),v(U,1.368,1.465),v(U,.558,.686));ct(st,tt,Math.atan2(-W0.cx,-W0.cz))}for(let O=0;O<5;O++){const tt=W(et+v(q,-.2,.2),Z+v(q,-.22,.24),v(q,.73,.88));$(st,tt,.014),O%2===0&&B(tt,.078,!1)}}for(let rt=0;rt<5;rt++){const et=1.57+rt*.099,Z=W(-3.55-.107*Math.sin(rt*.79),et,.45),st=$(Z,W(-3.671,et+v(q,-.074,.074),v(q,.53,.608)),.028);for(let O=0;O<4;O++){const tt=$(st,W(v(q,-3.88,-3.61),et+v(q,-.122,.122),v(q,.69,.79)),.016);O%2&&B(tt,.084,!1);const ot=(rt+q())*Math.PI/5,ht=W(-3.6-.318*Math.sin(ot),1.775-.315*Math.cos(ot),v(q,.55,.68));$(st,ht,.007),rt!==2&&O%2&&ct(st,ht,Math.atan2(-W0.ax,-W0.az));const ut=Math.ceil((rt===2?5:16)*Math.sqrt(P));for(let dt=0;dt<ut;dt++){const bt=ht.clone().lerp(st,v(q,0,.56));I0(He,bt.x,bt.y,bt.z,v(q,.32,2.46),dt*2.4,q()-.5,Math.min(v(q,.056,.09),bt.y-.51),he(q,1).multiplyScalar(v(q,.37,.83)))}}}}for(const q of[fi,di,Ye,co])for(let W=0;W<q.mats.length;W++)He.mats.push(q.mats[W]),He.cols.push(q.cols[W]);const ui=[0,2,3,0,3,4,0,4,5,0,5,6],mi=q=>{const W=[];for(let $=0;$<8*q;$+=8)W.push($,$+1,$+3,$,$+3,$+5,$,$+5,$+7);return W};s.add(...He.leafBatches("elena-gate-hedge",G?2:0,Oe));const Tl=[pi.build("patio-hibiscus-petals"),U1.build("patio-hibiscus-stamens"),...h.leafBatches("leaves",G?20:0,ui),...u.leafBatches("hedge-leaves",G?16:0,ui),g.build("big-leaves"),...m.leafBatches("bougainvillea",G?20:0,mi(3)),...p.leafBatches("flowers",G?24:0,mi(5)),l.build("fan-palms"),r.build("feather-palms"),d.build("blades"),f.build("lawn-tufts"),b.build("fallen-petals"),x.build("dry-leaves"),z.build("herbs"),Ct.build("elena-straps")];if(S.vertexCount){const q=new _e(S.build(),t.ironBlack);q.castShadow=!0,q.receiveShadow=!0,s.add(q)}for(const q of Tl)q&&s.add(q);const Hn=(q,W,$)=>{if(!q.length)return;const B=Hs(q),N=new _e(B,W);N.castShadow=!0,N.receiveShadow=!0,N.name=$,s.add(N)};return Hn(M,t.bark,"trunks"),k.length&&Hn(k,G1(new P0(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),wa.push(...Ft),Hn(wa,G1(new P0(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Hn(A,t.palmBark,"palm-trunks"),Hn(I,t.foliageCore,"hedge-cores"),Hn(i,t.foliageCore,"foliage-cores"),Hn(w,t.soilMound,"soil-mounds"),{group:s,obstacles:T,emitters:_}}function Hs(t){const o=[],e=[],n=[],c=[];for(const a of t){const h=(a.index,a),u=o.length/3,g=h.getAttribute("position"),m=h.getAttribute("normal"),p=h.getAttribute("uv");for(let l=0;l<g.count;l++)o.push(g.getX(l),g.getY(l),g.getZ(l)),m?e.push(m.getX(l),m.getY(l),m.getZ(l)):e.push(0,1,0),p?n.push(p.getX(l),p.getY(l)):n.push(0,0);if(h.index)for(let l=0;l<h.index.count;l++)c.push(h.index.getX(l)+u);else for(let l=0;l<g.count;l++)c.push(u+l);a.dispose()}const s=new No;return s.setAttribute("position",new Ze(o,3)),s.setAttribute("normal",new Ze(e,3)),s.setAttribute("uv",new Ze(n,2)),s.setIndex(o.length/3>65535?new v2(c,1):new g2(c,1)),s.computeBoundingSphere(),s}let ro=[],Ga=[];function As(t,o,e,n,c=28){const s=new Qr(t.map(([a,h])=>new lo(a,h)),c);return s.translate(o,e,n),s}function Nr(t,o,e=0){for(const n of Ds)if(Nn(n,t,o).d<=n.hw+e)return!0;for(const n of ss)if(vs(n,t,o,e))return!0;return t>Le.x0-e&&t<Le.x1+e&&o>Le.z0-e&&o<Le.z1+e}function td(){const t=[];for(const e of Ds)for(const n of H5(e,e.front))t.push([us(n)]);t.push([us(Ve(E0,-2.6,ws+.01,-se-.3,se+.3))]);for(const{side:e,bays:n}of Ja)for(const c of n)t.push([us(Ve(E0,c-va/2-.04,c+va/2+.04,e*(se+.25),e*(se+Xa+.12)))]);t.push([us(Ve(E0,ho.a0,ho.a1,-ho.hw,ho.hw))]),t.push([us(Ve(E0,Wo.a0-.01,Wo.a1+.3,-1.7-.32,Wo.hw+.32))]),t.push([us(Ve(yo,-1,ns+1.05,-eo-.3,eo+.3))]),t.push([us([[Le.x0,Le.z0],[Le.x1,Le.z0],[Le.x1,Le.z1],[Le.x0,Le.z1]])]);for(const e of Ic)t.push([us(e)]);t.push([us(D2)]),t.push([us(Ve(F1,-.4,4.55,-.6,.6))]),t.push([us(Ve(uo,-1.2,bs+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([us(o)]),t}function us(t){const o=t.map(c=>[c[0],c[1]]),e=o[0],n=o[o.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&o.push([e[0],e[1]]),o}function n2(t,o,e){for(const n of t){if(!fo(o,e,n[0]))continue;let c=!1;for(let s=1;s<n.length;s++)fo(o,e,n[s])&&(c=!0);if(!c)return!0}return!1}function jo(t){return(o,e,n,c,s,a,h)=>{const u=(e+n)/2,g=(c+s)/2,m=t.p[0]+t.d[0]*u+t.n[0]*g,p=t.p[1]+t.d[1]*u+t.n[1]*g;o.obox(m,p,t.d[0],t.d[1],Math.abs(n-e),Math.abs(s-c),a,h)}}function ed(t){const o=Ho.roofFixtures.find(l=>l.id==="np-nw-roof-water-tanks"),[e,n]=o.at,c=o.turn*Math.PI/180,s=Math.cos(c),a=Math.sin(c),h=o.height+.963-.82;t.painted.obox(e,n,s,-a,1.98,.96,6.19,h+.14);const u=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],g=(l,r)=>new lt(e+s*l+a*r,h+.3,n-a*l+s*r),m=18;for(const l of[-.48,.48]){const r=g(l,0),d=As(u,r.x,h,r.z,m),{position:f,normal:i,uv:w}=d.attributes,b=t.painted.vertexCount;for(let z=0;z<f.count;z++)t.painted.vertex([f.getX(z),f.getY(z),f.getZ(z)],[i.getX(z),i.getY(z),i.getZ(z)],w.getX(z),w.getY(z));const x=d.index;for(let z=0;z<x.count;z+=3)t.painted.tri(b+x.getX(z),b+x.getX(z+1),b+x.getX(z+2));d.dispose();for(const[z,y,S]of[[.41,.14,!1],[.15,1.29,!0]]){const M=Array.from({length:m},(k,A)=>{const I=2*Math.PI*A/m;return[r.x+z*Math.sin(I),r.z+z*Math.cos(I)]});t.painted.horizontal(M,h+y,S)}}const p=[g(-.48,.41),g(-.48,.5),g(.48,.5),g(.48,.41)];for(const l of p.slice(1,3))ro.push(new Wa(.025,8,6).translate(l.x,l.y,l.z));for(let l=1;l<p.length;l++)ro.push(new Vn(new b2(p[l-1],p[l]),1,.022,8,!1))}function od(t,o,e,n,c,s){const a=(r,d)=>[o.p[0]+o.d[0]*r+o.n[0]*d,o.p[1]+o.d[1]*r+o.n[1]*d],h=a(e,.02),u=a(n,.02),g=a(n,s),m=a(e,s),p=c-s*.38;t.awning.quad([h[0],c,h[1]],[m[0],p,m[1]],[g[0],p,g[1]],[u[0],c,u[1]]),t.awning.quad([m[0],p,m[1]],[m[0],p-.2,m[1]],[g[0],p-.2,g[1]],[g[0],p,g[1]]);const l=jo(o);for(const r of[e+.05,n-.05])l(t.ironB,r-.01,r+.01,0,s,p-.02,p)}function sd(t,o,e,n,c){const s=jo(o),a=c/2;Fs(t,s,e,.85,n+.1,n+2.15),s(t.timberDark,e-a,e+a,0,.95,n-.12,n);for(const d of[e-a+.1,e,e+a-.1])s(t.timberDark,d-.05,d+.05,0,.85,n-.3,n-.12);s(t.timber,e-a,e+a,.88,.95,n+.95,n+1);for(let d=e-a+.04;d<=e+a-.03;d+=.12)s(t.ironB,d-.009,d+.009,.9,.92,n,n+.95);for(const d of[-1,1]){s(t.timber,e+d*a-.035,e+d*a+.035,0,.95,n+.95,n+1);for(let f=.08;f<.9;f+=.12)s(t.ironB,e+d*a-.009,e+d*a+.009,f-.009,f+.009,n,n+.95)}if(Uc(o))return;const h=(d,f)=>[o.p[0]+o.d[0]*d+o.n[0]*f,o.p[1]+o.d[1]*d+o.n[1]*f],u=n+2.55,g=h(e-a-.15,0),m=h(e+a+.15,0),p=h(e+a+.15,1.15),l=h(e-a-.15,1.15),r=Math.hypot(1.15,.42);t.roof.quadUV([l[0],u-.42,l[1]],[p[0],u-.42,p[1]],[m[0],u,m[1]],[g[0],u,g[1]],[0,0],[c+.3,0],[c+.3,r],[0,r]),t.soffit.quad([g[0],u-.05,g[1]],[m[0],u-.05,m[1]],[p[0],u-.46,p[1]],[l[0],u-.46,l[1]]),s(t.terra,e-a-.15,e+a+.15,1.08,1.15,u-.5,u-.42);for(const d of[-1,1])s(t.timberDark,e+d*(a+.05)-.05,e+d*(a+.05)+.05,0,1.05,u-.5,u-.42),s(t.timberDark,e+d*(a+.05)-.04,e+d*(a+.05)+.04,0,.08,u-1.1,u-.42)}function nd(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new j1(t);return e.colorSpace=Wc,e.anisotropy=4,de({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function yr(t,o,e,n,c=t.pane){const s=n-.51,[a,h]=ft(o,e,0);for(const u of[-.077,.077])for(const g of[-.077,.077])Ie(t.ironB,o,e+u-.006,e+u+.006,g-.006,g+.006,s,s+.245);if(o===E0){ro.push(As([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,s+.202,h));for(const[p,l]of[[.252,.132],[.28,.084],[.345,.019]])ro.push(new yn(l,.004,6,24).rotateX(Math.PI/2).translate(a,s+p,h));const u=Ve(o,e-.074,e+.074,-.074,.074);for(let p=0;p<u.length;p++){const[l,r]=u[p],[d,f]=u[(p+1)%u.length];c.quad([l,s,r],[d,s,f],[d,s+.244,f],[l,s+.244,r])}t.ironB.horizontal(Ve(o,e-.083,e+.083,-.083,.083),s+.244,!1);let g=Ve(o,e-.09,e+.09,-.09,.09),m=s-.012;for(const[p,l]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const r=Ve(o,e-p,e+p,-p,p);for(let d=0;d<4;++d){const f=(d+1)%4;t.ironB.quad([g[d][0],m,g[d][1]],[g[f][0],m,g[f][1]],[r[f][0],s-l,r[f][1]],[r[d][0],s-l,r[d][1]])}g=r,m=s-l}t.ironB.horizontal(g,m,!1)}else Ie(t.pane,o,e-.074,e+.074,-.074,.074,s,s+.245);Ie(t.ironB,o,e-.09,e+.09,-.09,.09,s-.012,s+.01),ro.push(As([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,s+.245,h)),o===E0?ro.push(As([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,s-.07,h)):ro.push(As([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,s-.07,h))}function a2(t,o,e,n,c,s,a,h){const u=[o.d[0]*Math.cos(a)*h+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*h+o.n[1]*Math.sin(a)],g=o.p[0]+o.d[0]*e+o.n[0]*.03,m=o.p[1]+o.d[1]*e+o.n[1]*.03,p=g+u[0]*(n/2),l=m+u[1]*(n/2),r=[u[0]*h,u[1]*h];t.timber.obox(p,l,r[0],r[1],n,.035,c,c+.06),t.timber.obox(p,l,r[0],r[1],n,.035,s-.06,s);for(const d of[-1,1])t.timber.obox(p+u[0]*d*(n/2-.025),l+u[1]*d*(n/2-.025),r[0],r[1],.05,.035,c,s);for(let d=c+.08;d<s-.08;d+=.055)t.timber.obox(p,l,r[0],r[1],n-.08,.026,d,d+.035)}function Lo(t,o,e,n,c,s,a,h=t.timber){o(h,e,e+.05,a,a+.035,c,s),o(h,n-.05,n,a,a+.035,c,s),o(h,e,n,a,a+.035,c,c+.06),o(h,e,n,a,a+.035,s-.06,s);for(let g=c+.08;g<s-.08;g+=.055)o(h,e+.04,n-.04,a+.005,a+.035-.004,g,g+.035)}function Tc(t,o,e,n,c,s,a,h=!1){const u=n/2+.06,g=.016,m=h?-.005:.01;for(let p=e-u+.05;p<=e+u-.04;p+=.105)o(t.ironG,p-g/2,p+g/2,a-g,a,c-.02,s+.02);for(const p of[c+.05,(c+s)/2,s-.05])o(t.ironG,e-u,e+u,a-g*1.4,a+.004,p-.012,p+.012),o(t.ironG,e-u-.01,e-u+.01,m,a,p-.01,p+.01),o(t.ironG,e+u-.01,e+u+.01,m,a,p-.01,p+.01);if(h)for(const p of[e-u,e+u])o(t.ironG,p-.008,p+.008,a-g,a,c-.02,s+.02);else for(let p=c+.2;p<s-.1;p+=.3)o(t.ironG,e-u-.008,e-u+.008,.02,a,p-.008,p+.008),o(t.ironG,e+u-.008,e+u+.008,.02,a,p-.008,p+.008);o(t.painted,e-u-.08,e+u+.08,0,a+.07,s+.03,s+.1),o(t.painted,e-u-.04,e+u+.04,0,a+.04,s+.1,s+.15),o(t.terra,e-u-.05,e+u+.05,0,a+.05,c-.1,c-.03)}let Ka=[];function vl(t,o,e,n){t({obox:(s,a,h,u,g,m,p)=>Ka.push([s,a,p,n])},o-.01,o+.01,0,.002,e,e+.01)}function Fs(t,o,e,n,c,s){const a=n/2;vl(o,e,c-.11,a+.08);const h=.17;o(t.glass,e-a,e+a,-.02,.006,c,s),o(t.painted,e-a-.12,e-a,0,h,c-.02,s+.12),o(t.painted,e+a,e+a+.12,0,h,c-.02,s+.12),o(t.painted,e-a-.12,e+a+.12,0,h,s,s+.12),o(t.painted,e-a-.17,e+a+.17,0,h-.03,s+.12,s+.17),o(t.timberDark,e-.02,e+.02,0,.02,c,s),o(t.timberDark,e-a,e+a,0,.02,c+(s-c)*.62,c+(s-c)*.62+.04),o(t.terra,e-a-.14,e+a+.14,0,h+.07,c-.06,c),o(t.painted,e-a-.1,e+a+.1,0,h-.02,c-.11,c-.06)}function ad(t,o,e,n,c){const s=n/2,a=2.12,h=c()<.7?t.timber:t.timberDark;o(h,e-s,e+s,-.04,0,0,a);const u=n>1.15?2:1,g=n/u;for(let m=0;m<u;m++){const p=e-s+m*g;for(let l=0;l<3;l++){const r=.18+l*.64;o(h,p+.09,p+g-.09,0,.022,r,r+.52)}o(t.ironB,p+g*(m===0?.85:.15)-.015,p+g*(m===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-s-.09,e-s,-.04,.1,0,a+.09),o(t.timberDark,e+s,e+s+.09,-.04,.1,0,a+.09),o(t.timberDark,e-s-.09,e+s+.09,-.04,.1,a,a+.09),o(t.painted,e-s-.24,e-s-.09,0,.2,0,a+.24),o(t.painted,e+s+.09,e+s+.24,0,.2,0,a+.24),o(t.painted,e-s-.24,e+s+.24,0,.2,a+.09,a+.24),o(t.terra,e-s-.05,e+s+.05,0,.34,0,.11),o(t.ceramic,e+s+.32,e+s+.54,0,.015,1.55,1.72),o(t.coir,e-s+.08,e+s-.08,.36,.86,0,.018),o(t.timberDark,e-s+.06,e+s-.06,.34,.36,0,.02),o(t.painted,e-s-.4,e-s-.32,0,.025,1.18,1.28),o(t.painted,e-s-.385,e-s-.335,0,.012,1.28,2.2),c()<.55&&(o(t.ironG,e+s+.3,e+s+.58,0,.1,1,1.32),vl(o,e+s+.44,1,.13),o(t.ironB,e+s+.34,e+s+.54,.1,.106,1.24,1.26))}function gl(t,o,e,n){o(t.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let c=-2;c<=2;c++)o(t.ironB,e-.1,e+.1,0,.035,n+c*.028-.006,n+c*.028+.006)}function Br(t,o,e,n){o(t.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let c=.6;c<n-.3;c+=1.2)o(t.ironB,e-.06,e+.06,0,.05,c,c+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,n-.22,n-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function wl(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function cd(t,o,e){const n=jo(o),c=(r,d,f=0)=>[o.p[0]+r*o.d[0]+f*o.n[0],d,o.p[1]+r*o.d[1]+f*o.n[1]],s=e?3.01:3.45,a=e?5.035:4.62,h=.1,u=-.17,g=e?.84:.76,m=e?.11:.98,p=m+g+(e?.3:.18),l=(r,d,f,i=f,w=o.H)=>{t.stucco.quadUV(c(d,i),c(r,f),c(r,w),c(d,w),[o.len-d,i],[o.len-r,f],[o.len-r,w],[o.len-d,w])};l(0,o.len,-.02,-.02,s),l(0,m,s),l(m+g,p,s),l(p+g,o.len,s);for(const r of[m,p]){const d=r+g;t.stucco.quad(c(r,s,u),c(r,s),c(r,a),c(r,a,u)),t.stucco.quad(c(d,s),c(d,s,u),c(d,a,u),c(d,a)),n(t.painted,r,d,u,.018,s-.036,s),t.painted.quad(c(r,s-.036),c(r,s-.036,.018),c(d,s-.036,.018),c(d,s-.036));const f=x=>a+4*h*x*(1-x);for(let x=0;x<12;x++){const z=r+g*x/12,y=r+g*(x+1)/12,S=f(x/12),M=f((x+1)/12);l(z,y,S,M),t.stucco.quad(c(z,S,u),c(z,S),c(y,M),c(y,M,u)),t.timberDark.quad(c(y,a-.04,u),c(z,a-.04,u),c(z,S,u),c(y,M,u))}t.glass.quad(c(d,s,u),c(r,s,u),c(r,a-.04,u),c(d,a-.04,u)),n(t.timberDark,r,d,u,-.08,a-.055,a-.024),t.timberDark.quad(c(r,a-.055,u),c(r,a-.055,-.08),c(d,a-.055,-.08),c(d,a-.055,u));for(const x of[r,d-.032])n(t.timberDark,x,x+.032,u,-.08,s,a-.055);const i=e?.385:.345,w=s+.014,b=a-.059;for(const x of[!1,!0]){const z=!e&&x&&r===m?80*Math.PI/180:0,y=Math.cos(z),S=Math.sin(z),M=x?d-.033-i*y:r+.033,k=-.073+i*S,A=(D,j,C)=>c(M+D*y+C*S,j,k-D*S+C*y),[I,,T]=A(0,0,0),_=jo({p:[I,T],d:[o.d[0]*y-o.n[0]*S,o.d[1]*y-o.n[1]*S],n:[o.n[0]*y+o.d[0]*S,o.n[1]*y+o.d[1]*S]}),P=x?d-.033:r+.033;for(const D of[w+.12,b-.17])n(t.ironB,P-.011,P+.011,-.092,-.052,D,D+.05);const G=.036,E=(D,j,C,F)=>{_(t.timber,D,j,-.019,.019,C,F),t.timber.quad(A(D,C,-.019),A(D,C,.019),A(j,C,.019),A(j,C,-.019))};E(0,G,w,b),E(i-G,i,w,b);const L=(w+b)/2,R=e?21:11;for(const[D,j]of[[w,w+.05],[L-.03,L+.03],[b-.05,b]])E(G,i-G,D,j);for(const D of[w+.05,L+.03])for(let j=0;j<R;j++){const C=D+.003+j*(e?.0425:.041),F=G,K=i-G;t.timber.quad(A(K,C,.015),A(F,C,.015),A(F,C+.032,-.014),A(K,C+.032,-.014)),t.timberDark.quad(A(F,C,.015),A(K,C,.015),A(K,C+.026,-.014),A(F,C+.026,-.014)),t.timberDark.quad(A(F,C+.026,-.014),A(K,C+.026,-.014),A(K,C+.032,-.014),A(F,C+.032,-.014))}}}}function rd(t,o){const e=jo(o),n=(b,x,z)=>[o.p[0]+b*o.d[0]+z*o.n[0],x,o.p[1]+b*o.d[1]+z*o.n[1]],c=(b,x,z,y,S,M,k)=>{e(b,x,z,y,S,M,k),b.quad(n(x,M,y),n(x,M,S),n(z,M,S),n(z,M,y))},s=2.96,a=5.16,h=o.len-.095,u=b=>o.len-.126*b,g=(b,x,z)=>{const y=G=>[n(0,G,0),n(o.len,G,0),n(u(.945),G,.945),n(0,G,.945)],[S,M,k,A]=y(x),[I,T,_,P]=y(z);b.quad(S,A,k,M),b.quad(I,T,_,P),b.quad(k,A,P,_),b.quad(A,S,I,P),b.quad(M,k,_,T)};g(t.painted,s-.17,s-.025),g(t.terra,s-.025,s),c(t.timberDark,0,h,.77,.895,a,a+.105),c(t.painted,0,h,.79,.946,a+.105,a+.21),c(t.painted,0,h,.93,.967,a+.116,a+.139);const m=[.19,1.31,2.52,h-.19];for(const b of m){c(t.timber,b-.05,b+.05,.78,.88,s,a-.068);for(const[x,z]of[[-.068,.079],[-.043,.114],[-.018,.15]])c(t.timberDark,b-z,b+z,.763,.895,a+x,a+Math.min(0,x+.025))}const p=(b,x)=>{c(t.timber,b,x,.803,.863,s+.845,s+.89),c(t.timber,b,x,.807,.859,s+.055,s+.09);const z=Math.ceil((x-b)/.115);for(let y=1;y<z;y++){const S=b+(x-b)*y/z;e(t.timberDark,S-.012,S+.012,.818,.848,s+.09,s+.845)}};let l=0;for(const b of m)p(l,b-.05),l=b+.05;p(l,h);const r=.99,d=o.H-.09,f=a+.21,i=b=>n(b*o.len/u(r),d-.085,0),w=b=>n(b,f-.085,r);t.soffit.quad(i(0),w(0),w(u(r)),i(u(r)));for(let b=0;b<17;b++){const x=u(r)/17,z=y=>.038*(1-Math.cos(y*Math.PI/3));for(let y=0;y<6;y++){const S=(b+y/6)*x,M=(b+(y+1)/6)*x,k=z(y),A=z(y+1),I=n(S*o.len/u(r),d+k,0),T=n(M*o.len/u(r),d+A,0),_=n(M,f+A,r),P=n(S,f+k,r);t.eaveClay.quad(I,T,_,P);const G=n(S,f+k-.032,r),E=n(M,f+A-.032,r);t.eaveClay.quad(E,G,P,_),t.painted.quad(w(M),w(S),G,E),!b&&!y&&t.painted.quad(w(S),i(S),I,P),b===16&&y===5&&t.painted.quad(i(M),w(M),_,T)}}}function id(t,o,e){const n=jo(o),c=o.len;if(c<2.4)return;const s=Math.max(1,Math.floor((c-.6)/2.7)),a=c/s,h=T2.some(({facade:g})=>[o.p,o.q].every(([m,p])=>g.some(([l,r])=>Math.hypot(m-l,p-r)<.001))),u=o.H>4.5;for(let g=0;g<s;g++){const m=a*(g+.5),p=e(),l=p<.62&&e()<.55;if(!h&&p<.62?(Fs(t,n,m,.8,1,2),l?(Lo(t,n,m-.41,m-.01,1.01,1.99,.03,t.shutterG),Lo(t,n,m+.01,m+.41,1.01,1.99,.03,t.shutterG)):(Lo(t,n,m-.98,m-.56,1.01,1.99,0,t.shutterG),Lo(t,n,m+.56,m+.98,1.01,1.99,0,t.shutterG))):!h&&p<.8&&(Fs(t,n,m,.5,1.45,1.95),Tc(t,n,m,.5,1.45,1.95,.1)),u&&e()<.85){const r=e()<.5;wl(o.p,o.q)||(Fs(t,n,m,.8,3.55,4.75),r?(Lo(t,n,m-.98,m-.56,3.56,4.74,0,t.shutterG),Lo(t,n,m+.56,m+.98,3.56,4.74,0,t.shutterG)):(Lo(t,n,m-.41,m-.01,3.56,4.74,.03,t.timber),Lo(t,n,m+.01,m+.41,3.56,4.74,.03,t.timber)))}e()<.3&&gl(t,n,m+.9,.3)}c>3&&e()<.6&&Br(t,n,c-.25,o.H)}function ld(t,o,e,n,c){t.stucco.obox(o,e,1,0,.6,.48,n,n+c),t.painted.obox(o,e,1,0,.7,.58,n+c,n+c+.06);for(const s of[-1,1])t.painted.obox(o+s*.24,e,1,0,.1,.4,n+c+.06,n+c+.3);t.terra.obox(o,e,1,0,.8,.66,n+c+.3,n+c+.36),t.roof.obox(o,e,1,0,.74,.6,n+c+.36,n+c+.44)}function hd(t,o,e,n){Fs(t,o,e,.85,n+.1,n+2.15),o(t.painted,e-.85,e+.85,0,.55,n-.1,n),o(t.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let c=e-.82;c<=e+.83;c+=.11)o(t.ironB,c-.007,c+.007,.515,.53,n,n+.93);o(t.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),o(t.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function fd(t,o,e,n,c,s){o(t.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),o(t.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),o(t.lantern,e-.07,e+.07,.17,.31,n,n+.28),o(t.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),o(t.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),o(t.ironB,e-.08,e+.08,.16,.32,n-.04,n);const a=s.p[0]+s.d[0]*e+s.n[0]*.24,h=s.p[1]+s.d[1]*e+s.n[1]*.24;c.push({x:a,y:n+.14,z:h,hanging:!1})}function dd(t,o,e,n,c,s){const{at:a,y:h}=fc.lamp,u=h-.12,g=h+.27,m=jo(o),p=(M,k,A)=>[o.p[0]+o.d[0]*(a+M)+o.n[0]*k,A,o.p[1]+o.d[1]*(a+M)+o.n[1]*k],[l,,r]=p(0,s,u);m(t.ironB,a-.05,a+.05,0,.025,u-.32,u-.035),m(t.ironB,a-.014,a+.014,.022,s+.012,u-.109,u-.085);const d=[[.018,-.29],[s-.16,-.2],[s-.04,-.13],[s,-.16],[s-.025,-.22],[s-.076,-.2],[s-.056,-.17]].map(([M,k])=>new lt(...p(0,M,u+k)));ro.push(new Vn(new Pn(d),24,.011,6,!1)),ro.push(As([[.016,0],[.025,.015],[.025,.057],[.044,.079]],l,u-.104,r));const f=new Ae,i=(M,k)=>[p(-M,s-M,k),p(M,s-M,k),p(M,s+M,k),p(-M,s+M,k)],w=i(.079,u),b=i(.142,g),x=i(.167,g+.03),z=i(.063,g+.164);for(let M=0;M<4;M++){const k=(M+1)%4;f.quad(w[M],w[k],b[k],b[M]),t.ironB.quad(x[M],x[k],z[k],z[M]);const A=new b2(new lt(...w[M]),new lt(...b[M]));ro.push(new Vn(A,1,.012,6,!1))}for(const[M,k,A]of[[.092,u-.026,u],[.17,g,g+.03],[.066,g+.164,g+.195]])m(t.ironB,a-M,a+M,s-M,s+M,k,A);ro.push(As([[.035,0],[.034,.01],[.013,.026],[0,.04]],l,g+.195,r));const y=new _e(f.build(),de({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:ts},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));y.name="elena-corner-frost",y.receiveShadow=!0;const S=new _e(As([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],l,u,r,12),n.ceramicWhite);S.name="elena-corner-unlit-globe",e.add(y,S),c.push({x:l,y:u+.11,z:r,hanging:!1})}const pd=u3.fronts.filter(t=>t.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(t.id));function Vr({p:t,q:o}){return t[0]===-174.06&&t[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function ud(t){return t.p[0]===-184.28&&t.p[1]===9.32&&t.q[0]===-187.71&&t.q[1]===11.38}function xl(t,o,e,n){const c=(s,a)=>new lt(t.p[0]+t.d[0]*(o+s)+t.n[0]*n,e+a,t.p[1]+t.d[1]*(o+s)+t.n[1]*n);for(const s of[-1,1]){const a=c(.049*s,0),h=new Pn([c(0,-.094),a,c(0,.094)]);ro.push(new Vn(h,2,.008,6,!1))}}function md(t){return t.p[0]===-191.19&&t.p[1]===14.76&&t.q[0]===-193.54&&t.q[1]===16.05}function vd(t,o,e){const n=Oo,c=n+2.035,s=.6,a=.495,h=.58,u=(p,l,r)=>[o.p[0]+p*o.d[0]+l*o.n[0],r,o.p[1]+p*o.d[1]+l*o.n[1]],g=(p,l,r,d,f)=>t.painted.quad(u(p,r,f),u(p,d,f),u(l,d,f),u(l,r,f)),m=t.timberDark.seed;for(const p of[.4,2.3]){const l=Math.min(Math.max(p,s),o.len-s);t.timberDark.seed=11,e(t.timberDark,l-a,l+a,-.006,.028,n,c),t.timberDark.seed=10;for(const d of[-1,1]){const f=l+d*a*.5;Lo(t,e,f-a*.5+.004,f+a*.5-.004,n+.024,c-.018,.026,t.timberDark),e(t.timberDark,f-.242,f+.242,.058,.069,n+.87,n+.928);const i=l+d*(a+h)*.5;e(t.painted,i-.0425,i+.0425,-.006,.11,n,c+.075)}e(t.painted,l-h,l+h,-.006,.132,n,n+.025);const r=d=>c-.105*((d-l)/a)**2;for(let d=0;d<16;d++){const f=l-a+d*a/8,i=f+a/8,w=r(f),b=r(i);t.painted.quad(u(i,.11,b),u(f,.11,w),u(f,.11,c+.075),u(i,.11,c+.075)),t.painted.quad(u(i,.11,b),u(i,0,b),u(f,0,w),u(f,.11,w))}e(t.painted,l-h,l+h,-.006,.145,c+.075,c+.115),g(l-h,l+h,.11,.145,c+.075)}t.timberDark.seed=m}const $r=Fn.find(t=>t.id==="6165501UF1366N_part5").ring,pc=$r.slice(38,42),la=Fn.find(t=>t.id==="6165501UF1366N_part1").ring.slice(3),Us=(t,o)=>t[0]===o[0]&&t[1]===o[1];function gd(t){for(let o=32;o<=36;o++)if(Us(t.p,$r[o])&&Us(t.q,$r[o+1]))return!0;return!1}function qc(t,o,e){const n=Math.hypot(o[0]-t[0],o[1]-t[1]),c=[(o[0]-t[0])/n,(o[1]-t[1])/n];return{p:t,q:o,d:c,n:[c[1],-c[0]],len:n,H:e,kind:"pool"}}const bl=3.26;function wd(t,o){const e=bl,n=e+.14,c=(i,w)=>qc(i,w,o),[s,a,h,u]=pc;for(const i of[c(s,a),c(a,h),c(h,u)])t.stucco.quad([i.q[0],e,i.q[1]],[i.p[0],e,i.p[1]],[i.p[0],o,i.p[1]],[i.q[0],o,i.q[1]]),P1(t,i);const g=c(a,h),m=jo(g),p=(i,w)=>[a[0]+i*g.d[0]+w*g.n[0],a[1]+i*g.d[1]+w*g.n[1]],l=(i,w,b)=>{const[x,z]=p(i,w);return[x,b,z]},r=(i,w,b,x,z,y)=>i.quad(l(w,x,y),l(w,z,y),l(b,z,y),l(b,x,y)),d=[s,a,h,u,p(4.18,1.94),p(.045,1.94)];t.painted.horizontal(d,e,!1),t.terra.horizontal(d,n);for(let i=3;i<d.length;i++){const[w,b]=d[i],[x,z]=d[(i+1)%d.length];t.painted.quad([w,e,b],[x,e,z],[x,n,z],[w,n,b])}const f=(i,w,b,x,z)=>{const y=(I,T,_,P)=>[[I-.036,_],[I+.036,_],[I+.036,P],[I-.036,P]].map(([G,E])=>[i.p[0]+G*i.d[0]+E*i.n[0],T,i.p[1]+G*i.d[1]+E*i.n[1]]),S=y(w,e-.72,x+.021,x+.067),M=y(b,e,z-.021,z),k=t.timberDark,A=y(w,e-.774,x,x+.067);jo(i)(k,w-.036,w+.036,x,x+.067,e-.774,e-.72),k.quad(A[0],A[3],A[2],A[1]),k.quad(S[0],S[3],S[2],S[1]),k.quad(M[0],M[1],M[2],M[3]);for(let I=0;I<4;I++){const T=(I+1)%4;k.quad(S[I],S[T],M[T],M[I])}};f(c(la[1],la[2]),.0625,.306,.11,.173),f(c(la[2],la[3]),1.24,1.046,0,.203),m(t.eaveClay,.045,4.18,1.936,1.965,n-.024,n+.021),r(t.eaveClay,.045,4.18,1.936,1.965,n-.024);for(const i of[1,2.8]){const w=n+2.04;m(t.timberDark,i-.47,i+.47,-.003,.027,n,w);for(const b of[-1,1]){const x=i+.235*b;Lo(t,m,x-.231,x+.231,n+.015,w-.012,.026,t.timberDark),m(t.timberDark,x-.23,x+.23,.059,.072,n+.86,n+.919);const z=i+b*.5;m(t.painted,z-.03,z+.03,0,.081,n,w+.06)}m(t.painted,i-.47,i+.47,0,.081,w,w+.06),r(t.painted,i-.47,i+.47,.027,.081,w)}yl(t,g,n,[.3,2,3.81],1.82,.18)}function yl(t,o,e,n,c,s,a){const h=jo(o),u=(S,M,k)=>[o.p[0]+S*o.d[0]+M*o.n[0],k,o.p[1]+S*o.d[1]+M*o.n[1]],g=(S,M,k,A,I,T)=>S.quad(u(M,A,T),u(M,I,T),u(k,I,T),u(k,A,T)),m=n[n.length-1],p=e+2.08,l=e+2.22,r=2.06,d=a?l+a.rise:e+2.7,f=S=>d+(l-d)*S/r,i=e+.055,w=e+.83;for(const S of n)h(t.timberDark,S-.053,S+.053,c-.053,c+.053,e,p);const b=(S,M,k,A)=>{for(const T of[i,w])h(t.timberDark,S,M,k,A,T,T+.053),g(t.timberDark,S,M,k,A,T);const I=M-S<1.25&&M-S>A-k?7:10;for(let T=1;T<I;T++){const _=A-k>M-S?(S+M)/2:S+(M-S)*T/I,P=A-k>M-S?k+(A-k)*T/I:(k+A)/2;h(t.timberDark,_-.019,_+.019,P-.019,P+.019,i+.053,w)}};for(let S=1;S<n.length;S++)b(n[S-1]+.053,n[S]-.053,c-.032,c+.032);for(const S of[n[0],m])b(S-.032,S+.032,0,c-.053);const x=s+3.78,z=S=>f(S)-.08,y=(S,M,k,A,I,T,_)=>{const P=[[M,A],[k,A],[k,I],[M,I]],G=P.map(([R,D])=>u(R,D,T(D))),E=P.map(([R,D])=>u(R,D,_(D)));S===t.roof&&t.roof.quad(G[0],G[1],G[2],G[3]);const L=S===t.roof?t.painted:S;L.quad(E[0],E[3],E[2],E[1]);for(let R=0;R<4;R++){const D=(R+1)%4;L.quad(E[R],E[D],G[D],G[R])}};y(t.roof,s,x,0,r,f,z),y(t.timberDark,s,x,c-.07,c+.07,z,()=>p);for(let S=0;S<7;S++){const M=n[0]+(m-n[0])*S/6,k=A=>z(A)-.082;y(t.timber,M-.043,M+.043,0,c-.07,z,k),y(t.timber,M-.043,M+.043,c+.07,r-.018,z,k)}for(let S=0;S<18;S++){const M=s+(S+.5)*.21,k=r+.096+.008*Math.sin(4.1*S),A=(I,T,_=0)=>{const P=Math.PI*I/8;return u(M-(.098-_)*Math.cos(P),T,f(T)-.012+(.089-_)*Math.sin(P))};if(a){const I=(r-.25)/(a.courses-1);for(let T=0;T<a.courses-1;T++){const _=T*I,P=_+I+.029+.006*Math.sin(S*3.1+T),G=(E,L,R)=>{const D=Math.PI*E/8;return u(M-(.098+.006*R)*Math.cos(D),L,f(L)-.012+(.089+.022*R)*Math.sin(D))};for(let E=0;E<8;E++){const L=G(E,P,1),R=G(E+1,P,1);t.eaveClay.quad(A(E,_),A(E+1,_),R,L),t.eaveClay.quad(L,R,A(E+1,P),A(E,P))}}}for(let I=0;I<8;I++){const T=A(I,k),_=A(I+1,k),P=A(I,k,.021),G=A(I+1,k,.021),E=r-.25;t.eaveClay.quad(A(I,E),A(I+1,E),_,T),t.eaveClay.quad(P,G,A(I+1,E,.021),A(I,E,.021)),t.eaveClay.quad(T,_,G,P),t.eaveClay.quad(A(I,E,.021),A(I+1,E,.021),A(I+1,E),A(I,E))}for(const I of[0,8]){const T=A(I,k),_=A(I,k,.021),P=A(I,r),G=A(I,r,.021);I===0?t.eaveClay.quad(P,T,_,G):t.eaveClay.quad(G,_,T,P)}}}const g1=Fn.find(t=>t.id==="6265201UF1366N_part3").ring,w1=Fn.find(t=>t.id==="6265201UF1366N_part1").ring.slice(0,4),ea=g1.slice(19,24),Ml=3.24;function zl(t,o){const e=jo(o),n=t.painted,c=t.timberDark,s=(p,l,r)=>[o.p[0]+o.d[0]*p+o.n[0]*l,r,o.p[1]+o.d[1]*p+o.n[1]*l];function a(p,l,r,d,f,i,w=0){const b=w?24:1,x=y=>{const S=y*2/b-1,M=p+l*S,k=f-w*S*S;return[s(M,d,k),s(M,d,k+i),s(M,r,k+i),s(M,r,k)]};let z=x(0);n.quad(z[3],z[2],z[1],z[0]);for(let y=1;y<=b;y++){const S=x(y);for(let M=0;M<4;M++){const k=(M+1)%4;n.quad(S[M],z[M],z[k],S[k])}z=S}n.quad(z[0],z[1],z[2],z[3])}function h(p,l,r,d,f,i=.126,w=.071,b=.105){const x=c.seed;c.seed=13,e(c,p-l,p+l,-.008,.023,r,d),c.seed=12;const z=2*l/f;for(let y=0;y<f;y++){const S=p-l+z*y+.004,M=S+z-.008;_c(o,e,S,M,r+.024,d-.004,.022,c);const k=r+(d-r)*.426;e(c,S,M,.056,.069,k,k+.055)}c.seed=x,u(p,l,r,d,i,w,b),e(t.eaveClay,p-l,p+l,-.003,i+.017,r,r+.026)}function u(p,l,r,d,f,i,w){for(const x of[-1,1]){const z=p+x*(l+i/2);e(n,z-i/2,z+i/2,-.01,f,r,d+.055)}const b=x=>d-w*((x-p)/l)**2;for(let x=0;x<20;x++){const z=p-l+x*l/10,y=z+l/10;n.quad(s(y,f,b(y)),s(z,f,b(z)),s(z,f,d+.055),s(y,f,d+.055)),n.quad(s(y,f,b(y)),s(y,0,b(y)),s(z,0,b(z)),s(z,f,b(z)))}a(p,l,-.01,f,d+.055,.006)}function g(p){const l=c.seed;c.seed=12;const r=.875,d=Ws+.15,f=d+1.9,i=f-.28,w=1.25,b=.965;u(p,r,d,f,.218,w-r,.28),a(p,w,-.01,.218,f+.061,3.5-f-.061),e(n,p-b+.01,p+b-.01,0,.34,Ws,d-.03),e(t.terra,p-b,p+b,-.005,.365,d-.03,d),t.terra.quad(s(p-b,.34,d-.03),s(p-b,.365,d-.03),s(p+b,.365,d-.03),s(p+b,.34,d-.03)),e(c,p-r,p+r,-.008,.031,d,f),e(c,p-.027,p+.027,.03,.066,d,f);for(const x of[-1,1]){const z=p+x*r/2,y=p+x*(w+b)/2,S=(w-b)/2;e(n,y-S,y+S,-.01,.218,Ws,d);const M=r/2-.08;e(t.glass,z-M,z+M,.029,.037,d+.21,i-.09);for(const P of[z-M,z+M])e(c,P-.013,P+.013,.031,.052,d+.21,i-.09);for(const P of[d+.21,i-.09])e(c,z-M-.013,z+M+.013,.031,.052,P-.013,P+.013);const k=(P,G)=>{const[E,,L]=s(p+x*P,G,0);return[E,L]},A=k(.842,.084),I=k(.653,.095),T=k(.799,.513),_=k(.747,.513);for(const[P,G]of[[A,T],[_,I]]){const E=qc(P,G,o.H),L=jo(E);_c(E,L,.005,E.len-.005,d+.028,i-.014,-.017,c),L(c,.005,E.len-.005,-.023,.023,d+.719,d+.781)}for(const P of[d+.18,i-.25]){const[G,E]=k(.773,.513);t.ironB.obox(G,E,o.d[0],o.d[1],.075,.036,P,P+.086),t.ironB.obox(A[0],A[1],o.d[0],o.d[1],.074,.034,P,P+.086)}}c.seed=l}function m(p,l){e(n,p-.037,p+.037,l-.008,l+.105,2.12,2.19),e(t.ironB,p-.066,p+.066,l+.083,l+.161,2.036,2.28);for(const r of[-.073,0,.073])e(n,p+r-.012,p+r+.012,l+.076,l+.168,2.03,2.29);for(const r of[1.996,2.29])a(p,.098,l+.053,l+.195,r,.034),a(p,.057,l+.072,l+.176,r+(r<2?-.032:.034),.032)}return{course:a,opening:h,lamp:m,gateEntrance:g}}function xd(t,o,e){const{opening:n,course:c,lamp:s,gateEntrance:a}=zl(t,o),h=o.len/2;if(e===25){a(h);for(const u of[-1,1])s(h+u*1.08,.218);c(h,1.295,-.01,.26,3.5,.054),c(h,1.32,-.01,.3,3.554,.055),c(h,1.294,-.01,.273,3.609,.104),c(h,1.35,-.01,.32,3.713,.066),c(h,1.269,-.01,.247,3.779,.327),c(h,1.34,-.01,.34,4.106,.066),n(h,.454,4.172,5.37,2,.158,.086,.13),c(h,.54,-.01,.158,5.431,.28),c(h,.593,-.01,.201,5.711,.072),c(h,.489,-.01,.155,5.885,.049,.085),c(h,.527,-.01,.181,5.93,.044,.099)}else if(e===24){n(h,.834,Ws,2.6,4,.129,.151,.115);for(const u of[-1,1])s(h+u*1.396,0),n(h+u*.524,.445,4.09,5.39,2,.115,.068,.113);c(h,.985,-.01,.129,2.661,.156),c(h,1.012,-.01,.155,2.917,.047,.139),c(h,1.052,-.01,.186,2.964,.055,.15),c(h,1.096,-.01,.231,3.019,.052,.162),c(h,.085,0,.142,4.09,1.184),c(h,.11,0,.159,5.274,.05)}else{for(const u of[-1,1])n(h+u*.86,.43,Ws,2.62,2);c(h,h+.036,-.016,.182,3.043,.062),c(h,h+.016,-.016,.128,3.105,.098);for(const u of[.126,h,o.len-.126]){const g=jo(o);g(t.timberDark,u-.038,u+.038,0,.058,2.34,3.043),g(t.timberDark,u-.038,u+.038,.058,.189,2.969,3.043)}}}function bd(t,o){const e=Ml,n={rise:1.17,courses:7};for(let a=0;a<ea.length-1;a++){const h=a===1?Math.max(o,e+2.22+n.rise+.105-.55):o,u=qc(ea[a],ea[a+1],h),{p:g,q:m}=u;t.painted.quad([m[0],e,m[1]],[g[0],e,g[1]],[g[0],o,g[1]],[m[0],o,m[1]]),h>o&&jo(u)(t.stucco,-.02,u.len+.02,-.22,0,o,h),P1(t,u)}const c=qc(ea[1],ea[2],o),{opening:s}=zl(t,c);t.terra.horizontal([...w1,...ea.slice(1,-1).reverse()],e);for(const a of[.738,1.934,3.13])s(a,.443,e,e+2.055,2,.099,.052);yl(t,c,e,[.14,1.336,2.532,3.728],1.922,.044,n)}function Uc(t){return t.p[0]===-189.03&&t.p[1]===12.63&&t.q[0]===-191.57&&t.q[1]===14.07}function yd(t,o,e,n){const c=Oo,s=2.91,a=.715,h=.935,u=(l,r,d)=>[o.p[0]+o.d[0]*(n+l)+o.n[0]*r,d,o.p[1]+o.d[1]*(n+l)+o.n[1]*r],g=t.timberDark.seed;t.timberDark.seed=11,e(t.timberDark,n-a,n+a,-.006,.028,c,s),t.timberDark.seed=10;for(let l=0;l<4;l++){const r=n-a+l*a/2;Lo(t,e,r+.004,r+a/2-.004,c+.018,s-.004,.026,t.timberDark),e(t.timberDark,r+.004,r+a/2-.004,.059,.069,c+.86,c+.917)}t.timberDark.seed=g;for(const l of[-1,1]){const r=n+l*a,d=n+l*h;e(t.painted,Math.min(r,d),Math.max(r,d),-.006,.345,c,3)}const m=l=>s-.1*(l/a)**2;for(let l=0;l<16;l++){const r=a*(l/8-1),d=a*((l+1)/8-1),f=m(r),i=m(d);t.painted.quad(u(d,.345,i),u(r,.345,f),u(r,.345,3),u(d,.345,3)),t.painted.quad(u(d,.345,i),u(d,0,i),u(r,0,f),u(r,.345,f))}const p=(l,r,d,f)=>{e(t.painted,n-l,n+l,0,r,d,f),t.painted.quad(u(-l,0,d),u(-l,r,d),u(l,r,d),u(l,0,d))};p(1.04,.915,3,3.105),p(1.165,1.018,3.105,3.18)}function Md(t,o,e,n){if(!Uc(o))return;const c=3.4,s=5.45;e(t.timberDark,n-.424,n+.424,.016,.039,c,s);for(const l of[-1,1]){const r=n+l*.212;Lo(t,e,r-.206,r+.206,c+.008,s-.006,.038,t.timberDark),e(t.timberDark,r-.204,r+.204,.071,.081,c+1.29,c+1.35)}const a=(l,r,d)=>[o.p[0]+o.d[0]*(n+l)+o.n[0]*d,r,o.p[1]+o.d[1]*(n+l)+o.n[1]*d],h=l=>s-.092*(l/.425)**2;for(let l=0;l<13;l++){const r=.85*(l/13-.5),d=.85*((l+1)/13-.5),f=h(r),i=h(d);t.painted.quad(a(d,i,.17),a(r,f,.17),a(r,s,.17),a(d,s,.17)),t.painted.quad(a(d,i,.17),a(d,i,0),a(r,f,0),a(r,f,.17))}const u=(l,r,d,f)=>{e(t.painted,n-l,n+l,0,r,d,f),t.painted.quad(a(-l,d,0),a(-l,d,r),a(l,d,r),a(l,d,0))};u(.61,.25,s+.17,s+.228),u(.533,.182,s+.228,s+.352),u(.688,.32,s+.352,s+.422);const g=(l,r,d)=>[a(-l,d,0),a(l,d,0),a(l,d,r),a(-l,d,r)],m=g(.56,.226,s+.422),p=g(.406,.136,s+.623);for(let l=1;l<4;l++){const r=(l+1)%4;t.painted.quad(m[l],m[r],p[r],p[l])}t.painted.quad(p[0],p[1],p[2],p[3]),e(t.painted,n-.95,n+.95,.938,.982,3.18,3.276);for(let l=1;l<=13;l+=2)xl(o,n-.91+l*.12,3.755,.91)}function zd(t,o){const e=Ho.awnings.find(p=>p.id==="np-awning-blue-stripes"),n=jo(o),c=o.len/2,s=o.len*75/328,a=(p,l,r)=>[o.p[0]+o.d[0]*p+o.n[0]*l,r,o.p[1]+o.d[1]*p+o.n[1]*l],h=Oo,u=h+e.height+e.drop,g=u+.17,m=Math.min(o.H-.35,5.54);for(const[p,l]of[[h,u-.44],[g,m]]){n(t.timberDark,c-s,c+s,-.01,.024,p,l+.105);for(let w=0;w<4;w++){const b=c-s+w*s/2;Lo(t,n,b+.005,b+s/2-.005,p,l,.022)}for(const w of[-1,1]){const b=c+w*(s+.105);n(t.painted,b-.105,b+.105,-.01,.155,p,l+.12)}const r=s+.21,d=w=>l+.095*(1-((w-c)/r)**2),f=p===g?.32:.21,i=p===g?.224:.2;for(let w=0;w<16;w++){const b=c-r+w*r/8,x=b+r/8,z=d(b),y=d(x),S=t.painted;S.quad(a(x,.16,y),a(b,.16,z),a(b,.16,z+.15),a(x,.16,y+.15)),S.quad(a(x,.16,y),a(x,0,y),a(b,0,z),a(b,.16,z)),S.quad(a(x,f,y+.15),a(b,f,z+.15),a(b,f,z+i),a(x,f,y+i)),S.quad(a(x,f,y+i),a(b,f,z+i),a(b,0,z+i),a(x,0,y+i)),S.quad(a(x,f,y+.15),a(x,.16,y+.15),a(b,.16,z+.15),a(b,f,z+.15))}for(const w of[-1,1]){const b=c+w*r;if(p===g){const x=(z,y,S)=>{const[M,k]=w>0?[0,z]:[z,0];t.painted.quad(a(b,M,y),a(b,k,y),a(b,k,S),a(b,M,S))};x(.16,l,l+.15),x(f,l+.15,l+i)}else n(t.painted,b-.006,b+.006,0,.21,l,l+.2)}}n(t.painted,c-s-.26,c+s+.26,-.01,.275,g-.1,g);for(const p of[g+.06,g+.76]){n(t.ironB,c-s-.08,c+s+.08,.215,.242,p,p+.026);for(const l of[-1,1]){const r=c+l*(s+.07);n(t.ironB,r-.012,r+.012,.14,.24,p,p+.026)}}for(let p=-8;p<=8;p++){const l=c+p*s/8;n(t.ironB,l-.009,l+.009,.219,.237,g,g+.78),p%2===0&&Math.abs(p)<8&&xl(o,l,g+.39,.228)}}function Sd(t){const o=Ho.arches.find(z=>z.id==="np-alley-arch"),[e,n]=o.from,[c,s]=o.to,a=Math.hypot(c-e,s-n),h=a/2,u=o.depth/2,g=(c-e)/a,m=(s-n)/a,p=(h*h+o.rise*o.rise)/(2*o.rise),l=z=>o.height+o.rise-p+Math.sqrt(p*p-z*z),r=(g*(-184.11-c)+m*(4.2-s))/(-m*(-184.11-c)+g*(4.2-s)),d=z=>Math.max(-u,(z-h+.002)/r),f=(z,y,S)=>[e+g*(z+h)-m*y,S,n+m*(z+h)+g*y],i=t.painted,w=z=>[f(z,d(z),l(z)),f(z,u,l(z)),f(z,u,l(z)-.04),f(z,d(z),l(z)-.04)],b=Array.from({length:33},(z,y)=>a*y/32-h);b.push(h-.002-u*r),b.sort((z,y)=>z-y);let x=w(-h);i.quad(x[3],x[2],x[1],x[0]);for(const z of b.slice(1)){const y=w(z);for(let S=0;S<4;S++){const M=(S+1)%4;i.quad(x[S],x[M],y[M],y[S])}x=y}i.quad(x[0],x[1],x[2],x[3]);for(const z of[-1,1]){const y=z*(h-.05),S=.037,M=[[-S,-S],[-S,S],[S,S],[S,-S]],k=M.map(([I,T])=>f(y+I,T,-.03)),A=M.map(([I,T])=>f(y+I,T,l(y+I)-.035));for(let I=0;I<4;I++){const T=(I+1)%4;i.quad(k[I],k[T],A[T],A[I])}i.quad(A[0],A[1],A[2],A[3])}}function c2(t,o=!1){const e=o?"np-awning-blue-stripes":"np-awning-grey",n=Ho.awnings.find(w=>w.id===e),[c,s]=n.wall,a=Math.hypot(s[0]-c[0],s[1]-c[1]),h=[(s[0]-c[0])/a,(s[1]-c[1])/a],u=n.out,g=jo({p:c,d:h,n:u}),m=o?n.depth:Math.min(1.85,n.depth),p=(o?Oo:1.22-.82)+n.height+n.drop,l=p-n.drop*m/n.depth,r=new Ae,d=(w,b,x)=>[c[0]+h[0]*w+u[0]*b,x,c[1]+h[1]*w+u[1]*b],f=d(0,m,l),i=d(a,m,l);r.quad(f,i,d(a,0,p),d(0,0,p)),r.quad(d(0,m,l-.22),d(a,m,l-.22),i,f),g(t.painted,0,a,-.018,.065,p-.055,p+.028),g(t.painted,0,a,m-.072,m+.008,l-.04,l+.02);for(const w of[.06,a-.06])g(t.ironB,w-.014,w+.014,-.01,.046,l-.04,p),g(t.ironB,w-.014,w+.014,.045,m-.06,l-.035,l-.008);return r}function _c(t,o,e,n,c,s,a,h){for(const f of[e,n-.05])o(h,f,f+.05,a,a+.035,c,s);for(const f of[c,s-.06])o(h,e+.05,n-.05,a,a+.035,f,f+.06);const u=t.d[0]*t.n[1]-t.d[1]*t.n[0]>0,g=e+.046,m=n-.046,p=(f,i,w)=>[t.p[0]+f*t.d[0]+(a+i)*t.n[0],w,t.p[1]+f*t.d[1]+(a+i)*t.n[1]],l=Math.round((s-c-.12)/.055),r=(s-c-.12)/l,d=h.seed;d===12&&(h.seed=14);for(let f=0;f<l;f++){const i=c+.06+f*r,w=[[.033,i],[.011,i+r],[.002,i+r],[.024,i]];for(let b=0;b<4;b++){const[x,z]=w[b],[y,S]=w[(b+1)%4],M=u?g:m,k=u?m:g;h.quad(p(M,x,z),p(k,x,z),p(k,y,S),p(M,y,S))}}h.seed=d}function kd(t,o,e){const[n,c]=Ho.awnings.find(g=>g.id==="np-awning-grey").wall,s=((n[0]+c[0])*.5-o.p[0])*o.d[0]+((n[1]+c[1])*.5-o.p[1])*o.d[1],a=Math.hypot(n[0]-c[0],n[1]-c[1])*.3,h=e1,u=h+2.21;e(t.glass,s-a,s+a,-.01,.012,h,u),e(t.timberDark,s-.028,s+.028,.008,.052,h,u),e(t.timberDark,s-a,s+a,.008,.05,h,h+.095),e(t.timberDark,s-a,s+a,.008,.05,u-.074,u),e(t.painted,s-a-.08,s+a+.08,-.008,.135,h,h+.031),e(t.painted,s-a-.08,s+a+.08,-.008,.118,u,u+.093);for(const g of[-1,1]){const m=s+g*a;e(t.timberDark,m-.04,m+.04,-.008,.077,h+.03,u);const p=m-g*.05;e(t.timber,p-.012,p+.012,.01,.038,h+.095,u-.074),e(t.timberDark,p-.009,p+.009,.037,.048,h+.095,u-.074);const l=m+g*.23;e(t.timberDark,l-.184,l+.184,-.008,.023,h+.05,u-.02),_c(o,e,l-.184,l+.184,h+.05,u-.02,.022,t.timber);for(const r of[h+.26,u-.26])e(t.ironB,m-.054,m+.054,.036,.086,r,r+.047)}}function Pd(t,o,e,n,c){const s=a=>{const h=a.map(([r,d,f])=>{const i=(w,b)=>[o.p[0]+o.d[0]*(e+w)+o.n[0]*b,r,o.p[1]+o.d[1]*(e+w)+o.n[1]*b];return[i(d,f),i(-d,f),i(-d,-.008),i(d,-.008)]}),u=t.painted,[g,m,p,l]=h[0];u.quad(l,p,m,g);for(let r=1;r<h.length;r++){const d=h[r-1],f=h[r];for(let i=0;i<3;i++)u.quad(d[i],d[i+1],f[i+1],f[i])}u.quad(...h[h.length-1])};s([[n-.45,1.18,.29],[n-.405,1.18,.29],[n-.37,1.105,.18],[n-.27,1.105,.18],[n-.24,1.18,.295],[n-.19,1.18,.295],[n-.16,1.105,.18],[n-.095,1.105,.18],[n-.035,1.21,.335],[n+.009,1.21,.335]]),s([[c+.17,.59,.108],[c+.29,.59,.108],[c+.34,.71,.285],[c+.39,.71,.285],[c+.42,.6,.165],[c+.6,.43,.085]])}function Ad(t,o,e,n){const c=jo(o),s=o.len;if(s<1.4)return;const a=(o.p[0]+o.q[0])/2,h=(o.p[1]+o.q[1])/2,u=pd.some(({box:[l,r,d,f],facing:i})=>a>=l&&a<=d&&h>=r&&h<=f&&i[0]*o.n[0]+i[1]*o.n[1]>.5),g=Math.max(1,Math.floor((s-.6)/2.5)),m=s/g,p=o.H>4.5;for(let l=0;l<g;l++){const r=m*(l+.5),d=Vr(o),f=l===0&&d?3.62:3.4,i=md(o),w=o.kind==="pool"&&Uc(o),b=d&&l===0||i||w?Co([...Object.values(t).map(y=>y.idx),Ka,ro]):void 0,x=e();if(x<.42?(Fs(t,c,r,.95,.85,1.95),e()<.6&&(Lo(t,c,r-.46,r-.01,.86,1.94,.008),Lo(t,c,r+.01,r+.46,.86,1.94,.008)),Tc(t,c,r,.95,.85,1.95,.26),e()<.5&&gl(t,c,r+.85,.32)):x<.62?ad(t,c,r,e()<.5?1:1.4,e):x<.78&&(Fs(t,c,r,.6,1.25,1.85),Tc(t,c,r,.6,1.25,1.85,.12)),o.kind==="pool"&&x<.78&&e()<.6&&!u&&!i){const y=Math.min(1,m*.42);od(t,o,r-y,r+y,2.45,1.15)}b&&(b(),w?yd(t,o,c,r):i?vd(t,o,c):kd(t,o,c));const z=d||i?Co([...Object.values(t).map(y=>y.idx),Ka,ro]):void 0;if(p&&o.kind==="pool"&&e()<.5)u?Fs(t,c,r,.85,f,5.45):sd(t,o,r,3.3,Math.min(1.9,m*.8));else if(p){const y=e();if(y<.55){Fs(t,c,r,.9,3.55,4.85);const S=r2(e)*1.3+.15,M=r2(e)*1.3+.15;a2(t,o,r-.58,.46,3.55,4.85,Math.PI-S,1),a2(t,o,r+.58,.46,3.55,4.85,M,1)}else y<.75?u?Fs(t,c,r,.85,f,5.45):hd(t,c,r,3.3):y<.85&&(Fs(t,c,r,.9,3.55,4.85),Lo(t,c,r-.46,r-.01,3.56,4.84,.06),Lo(t,c,r+.01,r+.46,3.56,4.84,.06))}if(z==null||z(),p&&d&&l!==1){const y=l===0?s*39/355:.75,S=f+1.24;Fs(t,c,r,y*2,f,S);for(const M of[-1,1])if(l===0){for(const A of[0,1]){const I=r+M*(A*y/2+.006),T=r+M*((A+1)*y/2-.006);_c(o,c,Math.min(I,T),Math.max(I,T),f+.012,S-.005,.026,t.timberDark)}const k=r+M*y;c(t.timberDark,Math.min(r,k),Math.max(r,k),.056,.071,f+.58,f+.64)}else{const k=r+M*(y+.12),A=k+M*.32;c(t.timberDark,Math.min(k,A),Math.max(k,A),-.005,.012,f,S),Lo(t,c,Math.min(k,A),Math.max(k,A),f,S,.012,t.timberDark)}l===2&&Pd(t,o,r,f,S)}p&&o.kind==="pool"&&Md(t,o,c,r),l%3===1&&e()<.7&&fd(t,c,Math.min(s-.3,r+m*.5),2.25,n,o)}s>3&&e()<.75&&Br(t,c,.25,o.H),s>7&&e()<.5&&Br(t,c,s-.25,o.H)}function r2(t){return t()}function P1(t,o){const e=jo(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function c1(t,o,e=1){const c=Math.max(.7,Math.min(2.2,e)),s=(.55+c)*.4,a=o.H-.06,h=(d,f)=>[o.p[0]+o.d[0]*d+o.n[0]*f,o.p[1]+o.d[1]*d+o.n[1]*f],u=h(-.05,.55),g=h(o.len+.05,.55),m=h(o.len+.05,-c),p=h(-.05,-c),l=Math.hypot(.55+c,s);t.roof.quadUV([u[0],a,u[1]],[g[0],a,g[1]],[m[0],a+s,m[1]],[p[0],a+s,p[1]],[0,0],[o.len+.1,0],[o.len+.1,l],[0,l]),t.soffit.quad([g[0],a-.05,g[1]],[u[0],a-.05,u[1]],[p[0],a+s-.05,p[1]],[m[0],a+s-.05,m[1]]),t.soffit.quad([u[0],a-.05,u[1]],[g[0],a-.05,g[1]],[m[0],a+s-.05,m[1]],[p[0],a+s-.05,p[1]]);const r=jo(o);for(let d=.18;d<o.len-.1;d+=.5)r(t.timberDark,d-.04,d+.04,0,.55-.12,a-.13,a-.05);r(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),r(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[d,f]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let i=.1;i<0;i+=.21){const w=new Fo(.036,.04,.05,12,1,!1);w.rotateX(Math.PI/2),w.rotateY(Math.atan2(o.n[0],o.n[1])),w.translate(d+o.d[0]*i-o.n[0]*.028,a+.018,f+o.d[1]*i-o.n[1]*.028),Ga.push(w)}}r(t.stucco,-.05,o.len+.05,-c-.14,-c+.02,o.H-.1,a+s),r(t.terra,-.06,o.len+.06,-c-.12,-c+.1,a+s-.02,a+s+.07),r(t.terra,-.06,o.len+.06,-c-.08,-c+.06,a+s+.07,a+s+.12);for(const d of[-.05,o.len+.05]){const f=h(d,.55),i=h(d,-c);t.stucco.quad([f[0],a-.05,f[1]],[i[0],a-.05,i[1]],[i[0],a+s-.03,i[1]],[f[0],a-.03,f[1]]),t.stucco.quad([f[0],a-.03,f[1]],[i[0],a+s-.03,i[1]],[i[0],a-.05,i[1]],[f[0],a-.05,f[1]])}}function Kn(t,o,e,n,c,s,a,h,u=s){const g=new Os;g.moveTo(-e,n),g.lineTo(-s,n),g.lineTo(-s,a),g.absellipse(0,a,s,u,Math.PI,0,!0),g.lineTo(s,n),g.lineTo(e,n),g.lineTo(e,c),g.lineTo(-e,c),g.lineTo(-e,n);const m=new Qs(g,{depth:h,bevelEnabled:!1,curveSegments:28}),[p,l]=ft(t,o,0),r=new vo().makeBasis(new lt(t.az,0,-t.ax),new lt(0,1,0),new lt(t.ax,0,t.az));return r.setPosition(p,0,l),m.applyMatrix4(r),m}function Ie(t,o,e,n,c,s,a,h){const[u,g]=ft(o,(e+n)/2,(c+s)/2);t.obox(u,g,o.ax,o.az,n-e,s-c,a,h)}function Ed(t){const e=new Ae,n=new hs;n.name="architecture";const c=new Ae,s={stucco:new Ae,painted:new Ae,glass:new Ae,timber:new Ae,timberDark:new Ae,ironG:new Ae,ironB:new Ae,terra:new Ae,eaveClay:new Ae,roof:new Ae,lantern:new Ae,ceramic:new Ae,rubber:new Ae,soffit:new Ae,pane:new Ae,awning:new Ae,shutterG:new Ae,coir:new Ae,hose:new Ae},a=[],h=[],u=[],g=[],m=We(no.origin,no.along),p=[];ro=[],Ga=[],Ka=[];const l=td();for(const it of N3)l.push([us(it)]);const r=Fn.filter(it=>!it.passage||it.passage==="Calle Elena covered walkway").map(it=>[us(it.ring),...it.holes.map(us)]);let d=[];try{d=gi.difference(gi.union(r[0],...r.slice(1)),...l)}catch(it){console.warn("pilot: clipping failed",it),d=r.map(wt=>wt)}const f=(it,wt)=>{for(const kt of Fn)if(fo(it,wt,kt.ring)){const At=wn(kt.id)/4294967296;return kt.floors>=2?5.75+At*.5:kt.floors===1?3.15+At*.3:2.6}return 5.9};for(const it of d){const wt=it[0];if(Math.abs(rs(wt))<1.5)continue;let kt=0,At=0;for(const qt of wt)kt+=qt[0],At+=qt[1];kt/=wt.length,At/=wt.length;let Gt=f(kt,At);if(!fo(kt,At,wt)){const qt=wt[0],Bt=wt[1];Gt=f((qt[0]+Bt[0])/2+.01,(qt[1]+Bt[1])/2+.01)}s.stucco.seed=wn(String(kt.toFixed(1)))%997/997;const It=Xt(wn(kt.toFixed(1)+"/"+At.toFixed(1)))()<.62,Ft=it.map((qt,Bt)=>{const u0=qt.slice(0,-1),Nt=rs(u0);return(Bt===0?Nt>0:Nt<0)?u0:u0.slice().reverse()}),o0=Ft[0],h0=o0.findIndex(qt=>Us(qt,pc[0])),N0=h0>=0&&[...la,pc[3]].every((qt,Bt)=>Us(qt,o0[(h0+Bt)%o0.length]));N0&&wd(s,Gt);const M0=o0.findIndex(qt=>Us(qt,w1[0])),yt=M0>=0&&w1.every((qt,Bt)=>Us(qt,o0[(M0+Bt)%o0.length]));yt&&bd(s,Gt);for(const qt of Ft)for(let Bt=0;Bt<qt.length;Bt++){const u0=N0&&qt===o0&&(Bt-h0+qt.length)%qt.length<la.length,Nt=qt[Bt],Qt=qt[(Bt+1)%qt.length],L0=yt&&qt===o0&&(Bt-M0+qt.length)%qt.length<3,ce=L0&&Us(Nt,w1[1])?1:[24,25].find(e0=>Us(Nt,g1[e0])&&Us(Qt,g1[e0+1])),Me=L0?Ml:u0?bl:Gt,Wt=Qt[0]-Nt[0],i0=Qt[1]-Nt[1],n0=Math.hypot(Wt,i0);if(n0<.05)continue;const t0=[Wt/n0,i0/n0],Zt=[t0[1],-t0[0]],[v0,q0]=O0(qo,(Nt[0]+Qt[0])/2,(Nt[1]+Qt[1])/2),b0=L0||ce?s.painted:v0>-2&&v0<32&&Math.abs(q0)<12?c:s.stucco,V0=wl(Nt,Qt);V0?cd(s,{p:Nt,d:t0,n:Zt,len:n0,H:Gt},V0==="loggia"):b0.quad([Qt[0],-.02,Qt[1]],[Nt[0],-.02,Nt[1]],[Nt[0],Me,Nt[1]],[Qt[0],Me,Qt[1]],0,-.02);const z0=(Nt[0]+Qt[0])/2+Zt[0]*.5,a0=(Nt[1]+Qt[1])/2+Zt[1]*.5;if(B3(z0,a0))continue;let C0="back";for(const e0 of Ds)Nn(e0,z0,a0).d<e0.front+.6&&(C0="lane");z0>Le.x0&&z0<Le.x1&&a0>Le.z0&&a0<Le.z1&&(C0="pool");{const e0=a0>68?Wr:Dr,w0=e0[0]-z0,me=e0[1]-a0,Z0=Math.hypot(w0,me);C0==="back"&&Z0<30&&(w0*Zt[0]+me*Zt[1])/Z0>.55&&n0>2.5&&(C0="pool")}const K0=vs(ss[0],z0,a0,.6)||vs(ss[1],z0,a0,.8)||vs(ss[3],z0,a0,.8);K0&&(C0="back");const Se=b3(z0,a0)||ce?Co([...Object.values(s).map(e0=>e0.idx),ro,Ga,h,Ka]):void 0,B0={p:Nt,q:Qt,d:t0,n:Zt,len:n0,H:Gt,kind:C0};let Ht=.2;{const e0=(Nt[0]+Qt[0])/2,w0=(Nt[1]+Qt[1])/2;for(;Ht<8&&fo(e0-Zt[0]*Ht,w0-Zt[1]*Ht,wt);)Ht+=.2}if(C0==="back"&&!K0&&qt===Ft[0]&&n0>2.4){const e0=(Nt[0]+Qt[0])/2+Zt[0]*1.6,w0=(Nt[1]+Qt[1])/2+Zt[1]*1.6;let Z0=e0>d1.x0-12&&e0<d1.x1+12&&w0>d1.z0-12&&w0<d1.z1+12&&!n2(d,e0,w0);for(const oe of ss)vs(oe,e0,w0,.6)&&(Z0=!1);Z0&&id(s,B0,Xt(wn("b"+Nt[0].toFixed(2)+","+Nt[1].toFixed(2))))}if(ud(B0))zd(s,B0),u.push({p:Nt,q:Qt,n:Zt,top:Math.min(Gt,3.2)});else if(C0==="lane"||C0==="pool"){const e0=Xt(wn(Nt[0].toFixed(2)+","+Nt[1].toFixed(2)));Ad(s,B0,e0,h),e0()<.35&&n0>2&&u.push({p:Nt,q:Qt,n:Zt,top:Math.min(Gt,3.2),shadeHost:Vr(B0)})}if(L0||ce){Se==null||Se(),ce&&xd(s,B0,ce),L0||P1(s,B0);continue}u0||qt!==Ft[0]||(Vr(B0)||gd(B0)||Uc(B0)||Us(Nt,g1[26])&&Us(Qt,g1[27])?P1(s,B0):It||C0==="lane"||C0==="pool"?n0>.8&&c1(s,B0,Ht/2-.05):V0==="loggia"?rd(s,B0):n0>.3&&P1(s,B0)),Se==null||Se()}if(It&&Math.abs(rs(wt))>28&&fo(kt,At,wt)){const qt=Xt(wn("ch"+kt.toFixed(1))),Bt=kt+(qt()-.5)*1.5,u0=At+(qt()-.5)*1.5;fo(Bt,u0,wt)&&ld(s,Bt,u0,Gt-.1,1.7+qt()*.5)}try{const qt=N0?pc.slice(0,3).concat([...o0.slice(h0),...o0.slice(0,h0)].slice(la.length)):yt?ea.concat([...o0.slice(M0),...o0.slice(0,M0)].slice(w1.length)):o0;s.painted.horizontal(qt,Gt,!0,void 0,Ft.slice(1))}catch{}}const i=E0,w=6.15,b=ws;s.painted.horizontal(Ve(i,0,b,-se-.26,se+.26),an,!1),Ie(s.stucco,i,0,b,-se-.3,se+.3,an,w);const{risers:x,rampLength:z,rampAcross:y}=wo.level,S=(it,wt,kt,At)=>{const Gt=Ve(i,it,wt,kt,At);for(let It=0;It<4;It++){const[Ft,o0]=Gt[It],[h0,N0]=Gt[(It+1)%4];s.terra.quad([Ft,0,o0],[Ft,U0,o0],[h0,U0,N0],[h0,0,N0])}s.terra.horizontal(Gt,0,!1)};S(x[2]+.04,b,-se,y[0]),S(wo.level.rampLength,b,y[0],se),S(ho.a0,ho.a1,-ho.hw,ho.hw);const M=U0/x.length;for(let it=0;it<2;it++){const wt=x[it];Ie(s.painted,i,wt,x[it+1],-se,y[0],0,(it+1)*M-.03),Ie(s.terra,i,wt+.04,x[it+1],-se,y[0],(it+1)*M-.03,(it+1)*M),Ie(s.painted,i,wt,wt+.04,-se,y[0],(it+1)*M-.03,(it+1)*M+.004)}Ie(s.painted,i,x[2],x[2]+.04,-se,y[0],0,U0+.004);{const it=y[0],wt=se,kt=ft(i,0,it),At=ft(i,0,wt),Gt=ft(i,z,it),It=ft(i,z,wt);s.rubber.quad([kt[0],0,kt[1]],[At[0],0,At[1]],[At[0],.005,At[1]],[kt[0],.005,kt[1]]),s.rubber.quad([kt[0],.005,kt[1]],[At[0],.005,At[1]],[It[0],U0,It[1]],[Gt[0],U0,Gt[1]]),s.painted.quad([kt[0],0,kt[1]],[Gt[0],0,Gt[1]],[Gt[0],U0,Gt[1]],[kt[0],.005,kt[1]])}const k=[],A=se-.05;k.push(Kn(i,-.3,se+.3,0,w,A,1.72,.3,A*ml)),k.push(Kn(i,b-.3,se+.3,U0-.01,w,1.15,U0+1.42,.32));const I=new Set(k),T=(it,wt)=>{const kt=it.map(([At,Gt])=>ft(i,At,Gt));s.painted.horizontal(kt,wt,!1),s.painted.horizontal(kt,wt+.08);for(let At=0;At<kt.length;At++){const[Gt,It]=kt[At],[Ft,o0]=kt[(At+1)%kt.length];s.painted.quad([Ft,wt,o0],[Gt,wt,It],[Gt,wt+.08,It],[Ft,wt+.08,o0])}};for(const it of[-1,1]){const wt=se+.004,kt=ho.hw+.004,At=[[b-.36,1.11],[b+.08,1.11],[b+.08,kt],[b+.016,kt],[b+.016,1.154],[b-.296,1.154],[b-.296,wt],[b-.36,wt]];it<0&&At.reverse(),T(At.map(([Gt,It])=>[Gt,It*it]),U0+1.37)}T([[-.36,-se-.3],[-.28,-se-.296],[-.28,-se+.046],[-.36,-se+.05]],1.67);const _=ho;Ie(s.stucco,i,_.a0,_.a1+.3,-_.hw-.3,-_.hw,0,3.4);const P=(it,wt,kt,At,Gt,It,Ft)=>{const o0=Gt>0?Math.min(kt,_.a1-.205):kt;Ie(it,i,wt,o0,_.hw-Gt,_.hw-At,It,Ft),It>0&&it.horizontal(Ve(i,wt,o0,_.hw-Gt,_.hw-At),It,!1)},G=.165;P(s.stucco,_.a0,_.a1+.3,-.3,-G,0,3.4);let E=_.a0;for(const[it,wt,kt,At]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const Gt=it-wt,It=it+wt;P(s.stucco,E,Gt,-G,0,0,3.4),P(s.terra,Gt,It,-G,0,0,U0+.04);const Ft=new Os;Ft.moveTo(-wt,kt),Ft.quadraticCurveTo(0,kt+2*At,wt,kt),Ft.lineTo(wt,3.4),Ft.lineTo(-wt,3.4),Ft.closePath();const o0=new Qs(Ft,{depth:G,bevelEnabled:!1,curveSegments:16}),[h0,N0]=ft(i,it,_.hw);o0.applyMatrix4(new vo().makeBasis(new lt(i.ax,0,i.az),new lt(0,1,0),new lt(i.cx,0,i.cz)).setPosition(h0,0,N0)),k.push(o0);for(let M0=0;M0<8;M0++){const yt=1.38+.084*M0;P(s.ceramic,it-.04,it+.04,-G,-G+.012,yt,yt+.081)}E=It}P(s.painted,11.4,12.16,0,.07,2.52,2.63),P(s.painted,11.36,12.17,0,.1,2.63,2.68),P(s.stucco,E,12.33,-G,0,0,3.4),P(s.stucco,12.71,_.a1+.3,-G,0,0,3.4),P(s.stucco,12.33,12.71,-G,0,0,.82),P(s.stucco,12.33,12.71,-G,0,2.46,3.4),P(s.timberDark,12.33,12.71,-G,-.12,.82,2.46),Tc(s,P,12.52,.38,.85,2.43,.095,!0);const L=i1.opening/2+i1.pierWidth/2,R=.075,D=L-i1.pierWidth/2,j=(D+R)/2,C=U0+2,F=C-U0-.06,K=F/2,J=_.a1;for(const it of[-L,0,L]){const wt=it===0?R:i1.pierWidth/2;Ie(s.painted,i,J-.13,J+.13,it-wt,it+wt,U0,C),Ie(s.painted,i,J-.17,J+.17,it-wt-.04,it+wt+.04,C-.055,C)}const at=(it,wt,kt,At,Gt,It)=>{const Ft=o0=>{const h0=Math.abs(o0),N0=h0<At?h0/At:1+(h0-At)/(kt-At);return Gt+It*(.74-.26*Math.cos(N0*Math.PI))};for(const o0 of[!1,!0]){const h0=new Os,N0=o0?.36:.28;h0.moveTo(-kt,o0?Ft(-kt)-.044:Gt);for(let Bt=1;Bt<=24;Bt++){const u0=kt*(Bt/12-1);h0.lineTo(u0,o0?Ft(u0)-.044:Gt)}for(let Bt=24;Bt>=0;Bt--){const u0=kt*(Bt/12-1);h0.lineTo(u0,Ft(u0)-(o0?0:.044))}h0.closePath();const M0=new Qs(h0,{depth:N0,bevelEnabled:!1}),[yt,qt]=ft(i,it-N0/2,wt);M0.applyMatrix4(new vo().makeBasis(new lt(-i.cx,0,-i.cz),new lt(0,1,0),new lt(i.ax,0,i.az)).setPosition(yt,0,qt)),k.push(M0)}};at(J,0,_.hw,j,C,.16);for(const it of[-1,1]){const wt=it*j,kt=(D-R)/2,At=wt-.0425,Gt=wt+.0425,It=C+.014;Ie(s.ironB,i,J-.151,J-.138,At,Gt,It,It+.08),s.ironB.horizontal(Ve(i,J-.151,J-.138,At,Gt),It,!1);const Ft=(N0,M0,yt,qt)=>Ie(s.ironB,i,J-M0,J+M0,wt+N0-M0,wt+N0+M0,U0+yt,U0+qt);for(const N0 of[-1,1]){Ft(N0*(kt-.02),.019,.05,F);const M0=N0*(kt-.02)*.63;Ft(M0,.011,.05,K-.042),Ft(M0,.011,K+.042,F);const[yt,qt]=ft(i,J,wt+M0),Bt=new yn(.045,.01,6,16);Bt.rotateY(Math.atan2(-i.cz,i.cx)).translate(yt,U0+K,qt),ro.push(Bt),Ft(N0*(kt-.02)*.31,.009,.05,F);for(const u0 of[-1,1]){const Nt=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Qt,L0])=>{const[ce,Me]=ft(i,J,wt+N0*Qt);return new lt(ce,U0+K+u0*L0,Me)});ro.push(new Vn(new Pn(Nt),14,.007,5,!1))}}Ft(0,.01,.05,F);const o0=wt+it*(kt-.02),h0=wt-it*(kt-.055);Ie(s.ironB,i,J-.041,J+.029,h0-.05,h0+.05,U0+K-.15,U0+K+.025);for(const N0 of[.17,F-.405]){Ie(s.ironB,i,J-.031,J+.031,o0-.049,o0+.049,U0+N0,U0+N0+.045);const[M0,yt]=ft(i,J-.028,o0);ro.push(As([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],M0,U0+N0-.02,yt,10))}for(const N0 of[.05,F-.045])Ie(s.ironB,i,J-.034,J+.034,wt-kt,wt+kt,U0+N0,U0+N0+.045)}const X=Wo,nt=U0+2.25;for(const it of[-1,1]){const wt=(Gt,It,Ft,o0,h0,N0,M0)=>Ie(Gt,i,It,Ft,it>0?o0:-h0,it>0?h0:-o0,N0,M0);wt(s.stucco,X.a0,X.a1+.3,X.hw,X.hw+.3,0,nt),wt(s.painted,X.a0,X.a1+.3,X.hw-.04,X.hw+.34,nt,nt+.07),wt(s.painted,X.a0+.3,X.a1-.3,X.path,X.path+.1,U0,U0+.16);const kt=ft(i,it>0?X.a0+.4:X.a1-.4,it*X.hw),At=ft(i,it>0?X.a1-.4:X.a0+.4,it*X.hw);u.push({p:kt,q:At,n:[-i.cx*it,-i.cz*it],top:nt+.05});for(let Gt=X.a0+.6;Gt<X.a1-.4;Gt+=.6){const[It,Ft]=ft(i,Gt,it*(X.path+X.hw)/2+it*.05);g.push({x:It,z:Ft,nx:i.cx*it,nz:i.cz*it,width:X.hw-X.path-.12,lane:"garden",s:Gt})}}for(const it of[-1,1]){const wt=(Gt,It,Ft,o0,h0,N0,M0)=>Ie(Gt,i,It,Ft,it>0?o0:-h0,it>0?h0:-o0,N0,M0);wt(s.stucco,_.a0,_.a1+.3,_.hw,_.hw+.3,3.4,6.14),wt(s.painted,_.a0,_.a1+.32,_.hw-.025,_.hw+.32,6.14,6.22),wt(s.stucco,_.a1+.1,_.a1+.3,_.hw+.3,X.hw,0,6.14),wt(s.painted,_.a1+.08,_.a1+.32,_.hw+.32,X.hw,6.14,6.22),wt(s.stucco,X.a0,X.a1+.3,X.hw,X.hw+.3,nt+.07,6.14),wt(s.painted,X.a0,X.a1+.3,X.hw-.025,X.hw+.32,6.14,6.22);const kt=_.a1-(it>0?.98:1.38),At=it>0?3.63:3.82;wt(s.timberDark,kt-.44,kt+.44,_.hw-.055,_.hw,At,5.25);for(let Gt=0;Gt<2;Gt++){const It=kt-.395+.405*Gt;wt(s.shutterG,It,It+.385,_.hw-.071,_.hw-.055,At+.04,5.21)}wt(s.terra,kt-.5,kt+.5,_.hw-.2,_.hw,At-.065,At),s.painted.horizontal(Ve(i,kt-.5,kt+.5,it*_.hw,it*(_.hw-.2)),At-.065,!1);for(let Gt=-4;Gt<=4;Gt++)wt(s.ironB,kt+Gt*.11-.009,kt+Gt*.11+.009,_.hw-.168,_.hw-.15,At,At+.88);wt(s.ironB,kt-.46,kt+.46,_.hw-.18,_.hw-.14,At+.88,At+.915);for(const Gt of[kt-.46,kt+.44])wt(s.ironB,Gt,Gt+.02,_.hw-.14,_.hw,At+.88,At+.915)}{const kt=(At,Gt,It,Ft,o0,h0)=>Ie(At,i,27.85-Ft,27.85+Ft,-.52+Gt,-.52+It,o0,h0);for(const At of[-1,1]){const Gt=At*.575;kt(s.painted,Math.min(.99*At,1.54*At),Math.max(.99*At,1.54*At),.14,0,2.56);for(let It=-3;It<=3;It++){const Ft=Gt+It*.135;kt(s.ironB,Ft-.013,Ft+.013,.017,.04,2.3)}for(const It of[.04,2.26])kt(s.ironB,Gt-.415,Gt+.415,.021,It,It+.04);if(At<0)for(let It=0;It<6;It++){const Ft=Gt-.405+It*.135;Ie(s.timber,i,27.85+.028,27.85+.075,-.52+Ft,-.52+Ft+.133,0,2.3)}}kt(s.painted,-.16,.16,.14,0,2.3),kt(s.painted,-.99,.99,.14,2.3,2.56),at(27.85,-.52,1.27,.575,2.56,.16),Ie(s.painted,i,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Ie(s.stucco,i,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const mt=Fn.find(it=>it.id==="6265201UF1366N_part2");if(mt){const[it,wt]=[...mt.ring].sort((u0,Nt)=>O0(i,...u0)[0]-O0(i,...Nt)[0]).slice(0,2).sort((u0,Nt)=>O0(i,...u0)[1]-O0(i,...Nt)[1]),kt=wt[0]-it[0],At=wt[1]-it[1],Gt=Math.hypot(kt,At),It=Gt/2,Ft=We([(it[0]+wt[0])/2,(it[1]+wt[1])/2],[At,-kt]),o0=(u0,Nt,Qt,L0,ce,Me,Wt)=>Ie(u0,Ft,Nt,Qt,L0,ce,Me,Wt),h0=2.17,N0=1.08,M0=4.22,yt=5.7,qt=6.06,Bt=2.2;k.push(Kn(Ft,0,It,0,M0,N0,h0,.32)),o0(s.stucco,.32,Bt,-It,It,h0+N0,qt),s.soffit.horizontal(Ve(Ft,.32,Bt,-N0,N0),h0+N0,!1),o0(s.painted,0,.32,-It,It,yt,qt),o0(s.painted,-.035,.32,-.083,.083,M0,yt),o0(s.painted,-.055,0,-It,It,yt,yt+.07),o0(s.painted,-.052,0,-It,It,M0-.1,M0),o0(s.ironB,-.065,0,-.054,.054,3.55,3.92),o0(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),o0(s.pane,-.342,-.158,-.092,.092,3.51,3.83),o0(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),o0(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const u0 of[-.092,.092])o0(s.ironB,-.353,-.329,u0-.012,u0+.012,3.51,3.83);for(const u0 of[-1,1]){const Nt=(Qt,L0,ce,Me,Wt,i0,n0)=>o0(Qt,L0,ce,u0>0?Me:-Wt,u0>0?Wt:-Me,i0,n0);Nt(s.stucco,.32,Bt,N0,It,0,h0+N0),Nt(s.painted,0,.32,It-.16,It,M0,yt),Nt(s.timberDark,.12,.32,.083,It-.16,M0,yt);for(let Qt=0;Qt<3;Qt++){const L0=(It-.3)/3,ce=.12+Qt*L0;if(Qt===2){Nt(s.timberDark,.065,.12,ce,ce+L0-.035,M0+.06,yt-.065);for(let Me=0;Me<18;Me++){const Wt=M0+.092+.074*Me;Nt(s.timber,.043,.065,ce+.023,ce+L0-.058,Wt,Wt+.042)}}else Nt(s.glass,.1,.12,ce,ce+L0-.035,M0+.06,yt-.065);Qt<2&&Nt(s.timberDark,.085,.1,ce,ce+L0-.035,M0+.67,M0+.703)}}for(const u0 of[-1,1]){const Nt=u0<0?-It+.16:.083,Qt=u0<0?-.083:It-.16;o0(s.painted,-.075,.12,Nt,Qt,M0,M0+.045),s.painted.horizontal(Ve(Ft,-.075,0,Nt,Qt),M0,!1)}for(let u0=0;u0<16;u0++){const[Nt,Qt]=ft(Ft,-.589,(u0-7.5)*Gt/16),L0=new yn(.074,.012,5,9,Math.PI);L0.rotateY(Math.atan2(-Ft.cz,Ft.cx)).translate(Nt,qt-.081,Qt),Ga.push(L0)}c1(s,{p:wt,d:[-Ft.cx,-Ft.cz],n:[-Ft.ax,-Ft.az],len:Gt,H:qt},1.7)}Ie(s.painted,i,X.a1-.032,X.a1+.232,-1.7,X.hw,nt,nt+.055),S(X.a0,X.a1+.3,-1.7,X.hw),Ie(s.painted,i,X.a1,X.a1+.2,-1.7,X.hw,U0,nt),u.push({p:ft(i,_.a0+.2,_.hw),q:ft(i,_.a1-.2,_.hw),n:[-i.cx,-i.cz],top:3.4}),u.push({p:ft(i,_.a1-.2,-_.hw),q:ft(i,_.a0+.2,-_.hw),n:[i.cx,i.cz],top:3.4});const Dt=[],$t=[],Ct=new Ae,Jt=new Ae,f0=(it,wt,kt,At)=>{const[Gt,It]=ft(i,it,wt),Ft=new lt(-Math.sign(wt)*i.cx,0,-Math.sign(wt)*i.cz),o0=new sn().setFromUnitVectors(new lt(0,1,0),Ft),h0=As([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);Dt.push(h0.applyQuaternion(o0).translate(Gt,U0+kt,It)),Dt.push(new Wa(At,14,10).translate(Gt+.045*Ft.x,U0+kt,It+.045*Ft.z))};for(const{side:it,along:wt,width:kt,height:At,bays:Gt}of Ja){const It=(Bt,u0,Nt,Qt,L0,ce,Me)=>Ie(Bt,i,u0,Nt,it*se-Math.max(it*Qt,it*L0),it*se-Math.min(it*Qt,it*L0),U0+ce,U0+Me),Ft=wt-kt/2,o0=wt+kt/2,h0=6.55,N0=va/2,M0=Gt[0]-N0,yt=Gt[1]+N0;for(const[Bt,u0]of[[0,M0],[Gt[0]+N0,Ft-.1],[o0+.1,Gt[1]-N0],[yt,h0-.44],[h0+.44,b]])if(it<0&&Bt===0){const Nt=x[1],Qt=u0-.16,L0=-Xa-.06;It(s.painted,Bt,Nt,L0,0,-U0,2.65),It(s.painted,Nt,Qt,L0,-.18,-U0,2.65),It(s.painted,Qt,u0,L0,0,-U0,2.65),It(s.painted,Nt,Qt,-.18,0,-U0,-.008),It(s.terra,Nt,Qt,-.18,0,-.008,0)}else It(s.painted,Bt,u0,-Xa-.06,0,-U0,2.65);It(Ct,M0,yt,-.025,.016,-.04,Gs),It(s.painted,Ft-.1,o0+.1,-.3,0,At+.08,2.65),s.painted.horizontal(Ve(i,Ft-.1,o0+.1,it*se,it*(se+.27)),U0+At+.08,!1),It(s.terra,Ft-.1,o0+.1,-.26,-.025,0,Gs);for(const Bt of Gt){const u0=Bt-N0,Nt=Bt+N0,Qt=Xa,L0=Gs;It(s.terra,u0,Nt,-Qt-.04,-.025,0,L0);const ce=new Os;ce.moveTo(-N0,2.1),ce.quadraticCurveTo(0,2.32,N0,2.1),ce.lineTo(N0,2.65),ce.lineTo(-N0,2.65),ce.closePath();const Me=new Qs(ce,{depth:Qt+.05,bevelEnabled:!1,curveSegments:18}),[Wt,i0]=ft(i,Bt,it*se+Math.min(it,0)*(Qt+.05));Me.applyMatrix4(new vo().makeBasis(new lt(i.ax,0,i.az),new lt(0,1,0),new lt(i.cx,0,i.cz)).setPosition(Wt,U0,i0));const n0=new _e(Me,t.painted);n0.castShadow=n0.receiveShadow=!0,n.add(n0);const t0=it>0&&Bt===Gt[1],Zt=t0?s.timberDark:s.timber,v0=(Ht,e0,w0,me,Z0,oe,re)=>It(Ht,Bt+e0,Bt+w0,me-Qt,Z0-Qt,L0+oe,L0+re);v0(s.timberDark,-N0,N0,-.07,-.015,0,2.14),v0(s.timberDark,-.415,.415,-.016,.008,.015,1.99);const q0=Zt.seed;for(const Ht of[-1,1])v0(s.timberDark,Ht*.438-.023,Ht*.438+.023,-.016,.036,0,2.045),Zt.seed=2,v0(Zt,Ht*.373-.036,Ht*.373+.036,.007,.026,.02,1.98),Zt.seed=q0;const b0=.337;Zt.seed=3;for(const Ht of[.02,.82,1.9])v0(Zt,-b0,b0,.007,.026,Ht,Ht+.08);for(let Ht=0;Ht<6;Ht++){const e0=-.33+Ht*.11;Zt.seed=(t0?-1:1)*(4+Ht);for(const[w0,me]of[[.1,.82],[.9,1.9]])v0(Zt,e0,e0+.106,.008,.017,w0,me)}Zt.seed=q0;const V0=it<0&&Bt===Gt[1],z0=t0?1.52:1.36,a0=t0?ro:$t,C0=(Ht,e0,w0,me,Z0,oe)=>{const re=it*(se+Qt-Z0),Te=it*(se+Qt-me);Ht.horizontal(Ve(i,Bt+e0,Bt+w0,Math.min(re,Te),Math.max(re,Te)),U0+L0+oe,!1)};C0(s.timberDark,-.415,.415,-.015,.008,.015),Zt.seed=3,C0(Zt,-.409,.409,.008,.026,.02);for(const Ht of[.82,1.9]){C0(Zt,-b0,b0,.017,.026,Ht),C0(Zt,-b0,-.33,.008,.017,Ht),C0(Zt,.326,b0,.008,.017,Ht);for(let e0=1;e0<6;e0++){const w0=-.33+e0*.11;C0(Zt,w0-.004,w0,.008,.017,Ht)}}if(Zt.seed=q0,t0)v0(s.ironB,-.096,.096,.016,.019,z0-.1,z0+.1),v0(s.glass,-.089,.089,.019,.021,z0-.093,z0+.093),C0(s.glass,-.089,.089,.019,.021,z0-.093),C0(s.ironB,-.096,.096,.017,.019,z0-.1),C0(s.ironB,-.004,0,.016,.017,z0-.1);else if(V0){const Ht=(w0,me)=>[[-w0,-w0],[w0,-w0],[w0,w0],[-w0,w0]].map(([Z0,oe])=>{const[re,Te]=ft(i,Bt+Z0,-se-Qt+me);return[re,U0+L0+z0+oe,Te]});let e0=Ht(.095,.008);for(const[w0,me]of[[.095,.027],[.091,.031],[.058,.022],[.056,.019]]){const Z0=Ht(w0,me);for(let oe=0;oe<4;oe++){const re=(oe+1)%4;Zt.quad(e0[oe],e0[re],Z0[re],Z0[oe])}e0=Z0}v0(s.glass,-.057,.057,.008,.02,z0-.057,z0+.057),C0(s.glass,-.057,.057,.017,.02,z0-.057)}else v0(s.glass,-.117,.117,.017,.02,1.23,1.49),C0(s.glass,-.117,.117,.017,.02,1.23);const K0=t0?.008:.011,ue=t0?.276:.36,Se=Ht=>{const e0=Ht.getAttribute("uv");for(let w0=0;w0<e0.count;w0++)e0.setX(w0,-512);a0.push(Ht)};if(V0){const[Ht,e0]=ft(i,Bt,-se-Qt),w0=new vo().makeBasis(new lt(i.ax,0,i.az),new lt(0,1,0),new lt(i.cx,0,i.cz)).setPosition(Ht,U0+L0+z0,e0),me=.045,Z0=me-.0068,oe=me+.0068,re=[];for(let Ge=0;Ge<4;Ge++)for(const[qe,fe]of[[-oe,-oe],[-oe,-.1343],[-Z0,-.1343],[-Z0,-oe],[Z0,-oe],[Z0,-.1343],[oe,-.1343]])re.push(new lo(qe,fe).rotateAround(new lo,Ge*Math.PI/2));const Te=new Os(re);Te.holes.push(new c3().moveTo(-Z0,-Z0).lineTo(-Z0,Z0).lineTo(Z0,Z0).lineTo(Z0,-Z0).closePath()),Se(new Qs(Te,{depth:.0136,bevelSize:7e-4,bevelThickness:7e-4,bevelSegments:1}).translate(0,0,.0357).applyMatrix4(w0));for(const Ge of[-me,me])for(const qe of[-.127,.127])for(const[fe,Fe]of[[Ge,qe],[qe,Ge]])Se(new Xo(.012,.012,.02).translate(fe,Fe,.026).applyMatrix4(w0))}else for(const Ht of t0?[-.044,.044]:[-.11,0,.11]){const[e0,w0]=ft(i,Bt+Ht,it*(se+Qt-(t0?.03:.034)));Se(new Fo(K0,K0,ue,10).translate(e0,U0+L0+z0,w0));for(const Te of t0?[z0-.126,z0+.126]:[1.19,1.53]){const[Ge,qe]=ft(i,Bt+Ht,it*(se+Qt-.023));ro.push(new Wa(.017,10,6).translate(Ge,U0+L0+Te,qe))}const[me,Z0]=ft(i,Bt,it*(se+Qt-(t0?.044:.051))),oe=new sn().setFromUnitVectors(new lt(0,1,0),new lt(i.ax,0,i.az)),re=t0?.008:.01;Se(new Fo(re,re,ue,10).applyQuaternion(oe).translate(me,U0+L0+z0+Ht,Z0))}if(t0){const Ht=new Os;Ht.moveTo(-.065,-.073).lineTo(.065,-.073).lineTo(.065,.073).lineTo(-.065,.073).closePath();const e0=new _e(new Qs(Ht,{depth:.009,bevelThickness:.002,bevelSize:.002,bevelSegments:1}),t1(null,new P0(.012,.019,.038),"elenaBlankTile")),[w0,me]=ft(i,Bt,se-.009);e0.name="elena-blank-tile",e0.position.set(w0,U0+2.325,me),e0.rotation.y=Math.atan2(-i.az,i.ax),e0.receiveShadow=!0,n.add(e0);const Z0=(fe,Fe)=>{const Oe=(Ye,Ne)=>{const[ze,De]=ft(i,Bt+Ye,se+Qt-Fe);return[ze,U0+L0+Ne,De]},He=1.976+(fe-.406);return[Oe(-fe,0),Oe(-fe,He),Oe(fe,He),Oe(fe,0)]};let oe=Z0(.406,.007);for(const[fe,Fe]of[[.41,.044],[.417,.044],[.421,.038],[.439,.038],[.443,.045],[.449,.045],[.452,.035],[.457,-.016]]){const Oe=Z0(fe,Fe);for(let He=0;He<3;He++)Zt.quad(oe[He],Oe[He],Oe[He+1],oe[He+1],fe,0);oe=Oe}v0(s.ironB,-N0,-.431,.034,.078,1.49,1.61),s.ironB.horizontal(Ve(i,u0,Bt-.431,se+Qt-.078,se+Qt-.034),U0+L0+1.49,!1);const[re,Te]=ft(i,Bt-.32,se+Qt-.024),Ge=new sn().setFromUnitVectors(new lt(0,1,0),new lt(-i.cx,0,-i.cz)),qe=fe=>As(fe,0,0,0,14).applyQuaternion(Ge).translate(re,U0+L0+.86,Te);ro.push(qe([[.035,0],[.035,.005],[.031,.01],[.03,.017],[.016,.025],[0,.025]])),Dt.push(qe([[.011,.021],[.012,.032],[.023,.037],[.025,.047],[.022,.054],[.018,.058],[0,.059]]))}else f0(Bt-.32,it*(se+Qt-.025),L0+.86,.03);const B0=(Ht,e0,w0)=>{const me=it*(se+e0),Z0=w0/2,oe=Ve(i,Ht-Z0,Ht+Z0,me-Z0,me+Z0);if(t0)for(let re=0;re<4;re++){const[Te,Ge]=oe[re],[qe,fe]=oe[(re+1)%4],Fe=U0+L0+.004,Oe=Fe+.002;s.terra.quad([Te,Fe,Ge],[Te,Oe,Ge],[qe,Oe,fe],[qe,Fe,fe])}Jt.horizontal(oe,U0+L0+.006,!0,(re,Te)=>{const[Ge,qe]=O0(i,re,Te);return[.5-it*(Ge-Ht)/w0,.5+it*(qe-me)/w0]})};if(t0){It(s.terra,Bt-.36,Bt+.36,-.76,-.16,L0,L0+.004);for(let Ht=0;Ht<12;Ht++)B0(Bt+(Ht-5.5)*.06,.19,.057);for(const Ht of[-1,1])for(let e0=1;e0<=9;e0++)B0(Bt+Ht*.33,.19+e0*.06,.057);It(s.coir,Bt-.3,Bt+.3,-.76,-.22,L0+.004,L0+.019)}else{It(s.painted,Bt-.37,Bt+.37,-.82,-.14,L0,L0+.004);for(let Ht=0;Ht<10;Ht++)B0(Bt+(Ht-4.5)*.073,.18,.07);for(const Ht of[-1,1])for(let e0=1;e0<=8;e0++)B0(Bt+Ht*.3285,.18+e0*.073,.07);It(s.coir,Bt-.29,Bt+.29,-.81,-.22,L0+.004,L0+.019)}It(s.painted,u0,u0+.022,-.46,-.38,1.16,1.25)}It(s.timberDark,Ft-.1,o0+.1,-.25,-.19,Gs,At+.08);for(const Bt of[Ft-.1,o0])It(s.timberDark,Bt,Bt+.1,-.19,-.135,Gs,At),It(s.timber,Bt+.016,Bt+.084,-.135,-.128,Gs,At);It(s.timberDark,Ft-.1,o0+.1,-.19,-.135,At,At+.08),It(s.timber,Ft-.084,o0+.084,-.135,-.128,At,At+.064);for(const Bt of[Ft,wt]){const u0=Bt+kt/2;It(s.timberDark,Bt+.004,u0-.004,-.19,-.16,Gs+.004,At);for(const[Nt,Qt]of[[.12,.79],[.9,At-.1]]){const L0=(Me,Wt)=>{const i0=Bt+.06+Me,n0=u0-.06-Me,t0=Nt+Me,Zt=Qt-Me,v0=(b0,V0)=>{const[z0,a0]=ft(i,b0,it*(se+Wt));return[z0,U0+V0,a0]},q0=[v0(i0,t0),v0(n0,t0),v0(n0,Zt),v0(i0,Zt)];return it===1?q0.reverse():q0};let ce=L0(0,.16);for(const[Me,Wt]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const i0=L0(Me,Wt);for(let n0=0;n0<4;++n0){const t0=(n0+1)%4;(Me===.028||Me===.037?s.timber:s.timberDark).quad(ce[n0],ce[t0],i0[t0],i0[n0])}ce=i0}s.timber.quad(ce[0],ce[1],ce[2],ce[3],Bt,Nt)}}for(const Bt of[-.042,.042])for(const u0 of[.24,.85,1.81]){const[Nt,Qt]=ft(i,wt+Bt,it*(se+.154));Dt.push(As([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],Nt,U0+u0-.03,Qt,10))}f0(wt+it*(kt/2-.042),it*(se+.16),.85,.021),It(s.painted,h0-.44,h0+.44,-.3,0,0,.97),It(s.painted,h0-.44,h0+.44,-.3,0,2.08,2.65),s.painted.horizontal(Ve(i,h0-.44,h0+.44,it*se,it*(se+.17)),U0+2.08,!1);const qt=it>0?.019:.065;if(It(s.terra,h0-.46,h0+.46,-.25,qt,.96,1),s.terra.horizontal(Ve(i,h0-.46,h0+.46,it*se,it*(se-qt)),U0+.96,!1),It(s.timberDark,h0-.44,h0+.44,-.25,-.17,1,2.08),it>0){const Bt=(Qt,L0,ce,Me,Wt,i0,n0)=>{It(Qt,L0,ce,Me,Wt,i0,n0),Qt.horizontal(Ve(i,L0,ce,se-Wt,se-Me),U0+i0,!1)};for(const Qt of[h0-.438,h0+.002]){const L0=Qt+.068,ce=Qt+.368;for(const Wt of[Qt,ce])Bt(s.timberDark,Wt,Wt+.068,-.17,-.11,1,2.08);for(const[Wt,i0]of[[1,1.095],[1.51,1.58],[1.995,2.08]])Bt(s.timberDark,L0,ce,-.17,-.11,Wt,i0);const Me=(Wt,i0,n0)=>{const[t0,Zt]=ft(i,Wt,se+n0);return[t0,U0+i0,Zt]};for(const Wt of[1.095,1.58])for(let i0=0;i0<12;i0++){const n0=Wt+.006+i0*.034,t0=[[n0,.118],[n0+.01,.118],[n0+.029,.154],[n0+.019,.154]];for(let Zt=0;Zt<4;Zt++){const[v0,q0]=t0[Zt],[b0,V0]=t0[(Zt+1)%4];s.timberDark.quad(Me(L0,v0,q0),Me(L0,b0,V0),Me(ce,b0,V0),Me(ce,v0,q0),n0,L0)}}}const u0=6.17,Nt=(Qt,L0,ce,Me,Wt,i0,n0)=>Bt(Qt,u0+L0,u0+ce,Me,Wt,i0,n0);Nt(s.ironB,-.178,.178,0,.003,.13,.39);for(const Qt of[-.178,.166])Nt(s.painted,Qt,Qt+.012,.003,.015,.13,.39);for(const Qt of[.13,.378])Nt(s.painted,-.166,.166,.003,.015,Qt,Qt+.012);Nt(s.painted,-.162,.162,.003,.009,.146,.374),Nt(s.painted,-.111,.111,.009,.016,.151,.369);for(const Qt of[.166,.326])Nt(s.painted,.153,.174,.009,.019,Qt,Qt+.032);Nt(s.ironB,-.147,-.132,.009,.014,.253,.267);continue}Lo(s,It,h0-.44,h0,1,2.08,-.16,s.timberDark),Lo(s,It,h0,h0+.44,1,2.08,-.16,s.timberDark),It(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const Bt of[5.575,5.876])It(s.painted,Bt,Bt+.029,0,.019,.17,.45);for(const Bt of[.17,.422])It(s.painted,5.604,5.876,0,.019,Bt,Bt+.028);for(let Bt=0;Bt<10;Bt++){const u0=.198+.0224*Bt;It(s.painted,5.604,5.876,.004,.014,u0,u0+.019)}}const r0=new _e(Hs($t),t.ironGreen);r0.name="elena-door-grilles",r0.castShadow=r0.receiveShadow=!0,n.add(r0);const H0=new _e(Hs(Dt),t.brass);H0.name="elena-brass-knobs",n.add(H0);const m0=wo.signs[0],[ee,pe]=ft(i,Math.min(m0.along,z-m0.width/2-.05),se);p.push({x:ee,z:pe,y:U0+m0.up,nx:-i.cx,nz:-i.cz,text:m0.text.join(" "),w:m0.width});const Et=wo.hatch;Ie(s.painted,i,Et.along-Et.width/2,Et.along+Et.width/2,se-.025,se,Et.up-Et.height/2,Et.up+Et.height/2);const Vt=new Ae;yr(s,i,wo.lantern.along,an,Vt);const[T0,_0]=ft(i,wo.lantern.along,0),Ut=new _e(As([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],T0,an-.386,_0,16),t.ceramicWhite);Ut.name="elena-unlit-globe",n.add(Ut);{const it=ft(i,-.3,se+.3),wt=ft(i,-.3,-se-.3),kt=wt[0]-it[0],At=wt[1]-it[1],Gt=Math.hypot(kt,At),It=[kt/Gt,At/Gt];c1(s,{p:it,d:It,n:[It[1],-It[0]],len:Gt,H:w})}{const it=To.gateway,wt=it.opening[1],kt=it.thickness/2,At=new Os;At.moveTo(-wt-.16,0),At.lineTo(-wt,0);const Gt=it.archCrown+.033;At.lineTo(-wt,Gt),At.lineTo(wt,Gt),At.lineTo(wt,0),At.lineTo(wt+.16,0),At.lineTo(wt+.16,it.top-.13),At.quadraticCurveTo(0,it.top+.13,-wt-.16,it.top-.13);const It=new Qs(At,{depth:it.thickness,bevelEnabled:!1,curveSegments:24});It.rotateY(Math.atan2(W0.ax,W0.az));const[Ft,o0]=ft(W0,-kt,0);It.translate(Ft,0,o0),I.add(It),k.push(It);const h0=(Wt,i0,n0,t0)=>{const Zt=new Os,v0=.145*(Wt/.98)**2,q0=it.top-.005-v0-n0;Zt.moveTo(-Wt,q0),Zt.quadraticCurveTo(0,q0+2*v0,Wt,q0),Zt.lineTo(Wt,q0+t0),Zt.quadraticCurveTo(0,q0+t0+2*v0,-Wt,q0+t0);const b0=new Qs(Zt,{depth:2*i0,bevelEnabled:!1,curveSegments:24}),[V0,z0]=ft(W0,-i0,0);return b0.rotateY(Math.atan2(W0.ax,W0.az)).translate(V0,0,z0)},N0=Hs([h0(.98,.21,0,.085),h0(.94,.178,.059,.063)]);I.add(N0),k.push(N0),Ie(s.ironB,W0,-.141,.01,-wt,wt,it.archCrown,Gt+.002),s.ironB.horizontal(Ve(W0,-.141,.01,-wt,wt),it.archCrown,!1);const M0=s.ironB.seed;for(const[Wt,i0,n0,t0]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const Zt=t0/2,v0=Zt-n0;Ie(s.ironB,W0,Wt-Zt,Wt+Zt,i0-Zt,i0+Zt,-.004,.002),s.ironB.seed=-3170,Ie(s.ironB,W0,Wt-v0,Wt+v0,i0-v0,i0+v0,.002,.004),s.ironB.seed=M0;for(const q0 of[-1,1]){const b0=Wt+q0*(v0-.045);Ie(s.ironB,W0,b0-.018,b0+.018,i0-.006,i0+.006,.004,.005)}}Ie(s.ironB,W0,-3.45,-3.19,-.39,-.15,-.004,.002),s.ironB.seed=-3171;for(const Wt of[-.39,-.164])Ie(s.ironB,W0,-3.45,-3.19,Wt,Wt+.014,.002,.005);for(let Wt=0;Wt<9;Wt++){const i0=-3.45+.03*Wt;Ie(s.ironB,W0,i0,i0+.02,-.376,-.164,.002,.005)}s.ironB.seed=M0;for(const Wt of it.points){const i0=O0(W0,Wt[0],Wt[1])[1],n0=Math.sign(i0),t0=(B0,Ht,e0,w0,me,Z0,oe)=>Ie(B0,W0,Ht,e0,Math.min(w0*n0,me*n0),Math.max(w0*n0,me*n0),Z0,oe);t0(s.painted,-kt,kt,wt+.16,Math.abs(i0),0,it.height),t0(s.painted,-kt-.025,kt+.025,wt+.14,Math.abs(i0),1.99,2.06);for(const B0 of[-kt-.025,kt])s.painted.horizontal(Ve(W0,B0,B0+.025,n0*(wt+.14),i0),1.99,!1);const Zt=ll(n0),v0=ft(W0,Zt.a,Zt.c),q0=We(v0,[Zt.da*W0.ax+Zt.dc*W0.cx,Zt.da*W0.az+Zt.dc*W0.cz]),b0=(B0,Ht,e0,w0,me)=>{Ie(s.ironB,q0,B0,Ht,-e0,e0,w0,me),s.ironB.horizontal(Ve(q0,B0,Ht,-e0,e0),w0,!1)},V0=.72/6,z0=1.085;b0(0,.75,.014,.045,.076),b0(0,.75,.014,2.094,2.125);for(const B0 of[.015,.735])b0(B0-.014,B0+.014,.015,.073,2.097);for(const B0 of[z0-.335,z0+.335])b0(.026,.724,.009,B0-.006,B0+.006);for(let B0=1;B0<=5;B0++){const Ht=.015+V0*B0;if(B0===1||B0===5){b0(Ht-.007,Ht+.007,.0055,.074,z0-.041),b0(Ht-.007,Ht+.007,.0055,z0+.041,2.096);const[e0,w0]=ft(q0,Ht,0);ro.push(new yn(.041,.007,6,16).rotateY(-Math.atan2(q0.az,q0.ax)).translate(e0,z0,w0))}else b0(Ht-.006,Ht+.006,.005,.074,2.096)}for(const B0 of[-1,1])for(const Ht of[-1,1]){const e0=w0=>{const me=w0.map(([Z0,oe])=>{const[re,Te]=ft(q0,.375+B0*Z0,0);return new lt(re,z0+Ht*oe,Te)});ro.push(new Vn(new Pn(me),20,.0045,5,!1))};e0([[0,.247],[.062,.155],[.114,.071],[.103,.024],[.055,.004],[.012,.034],[.03,.073],[.06,.063],[.05,.045]]),e0([[.032,.253],[.04,.242],[.025,.233],[.008,.249],[.016,.274],[.043,.301],[.03,.325],[.012,.314],[.021,.302]])}for(const B0 of[-1,1])b0(.363,.387,.009,z0+B0*.244-.017,z0+B0*.244+.017);t0(s.ironB,-.14,-.101,wt-.026,wt+.002,0,it.archCrown+.003);for(const B0 of[.23,1.54])t0(s.ironB,-.22,-.112,wt-.037,wt+.04,B0,B0+.07),s.ironB.horizontal(Ve(W0,-.22,-.112,n0*(wt-.037),n0*(wt+.04)),B0,!1);const a0=n0>0?1.36:1.15;t0(s.painted,.13,8.75,a0,a0+.18,0,n0>0?2.78:1.88),t0(s.painted,.13,8.75,a0-.025,a0+.205,1.87,1.94);for(const B0 of[a0-.025,a0+.18])s.painted.horizontal(Ve(W0,.13,8.75,n0*B0,n0*(B0+.025)),1.87,!1);if(n0>0){const B0=(Ht,e0,w0)=>{const Z0=Ht+1.62,oe=(ze,De,so,xo,co,js)=>ze.horizontal(Ve(W0,De,so,xo,co),js,!1);t0(s.timberDark,Ht,Z0,a0-.03,a0,.62,e0);const re=Math.round((e0-.65)/.049),Te=(e0-.65)/re;for(let ze=0;ze<re;ze++){const De=.635+ze*Te;t0(s.timber,Ht,Z0,a0-.045,a0-.03,De,De+Te-.009),oe(s.timber,Ht,Z0,a0-.045,a0-.03,De)}if(w0)for(const ze of[Ht+.027,Ht+.81,Z0-.027])t0(s.timberDark,ze-.026,ze+.026,a0-.052,a0-.045,.635,e0);const Ge=Ht-.065,qe=Z0+.065;t0(s.painted,Ge,qe,a0-.22,a0,.51,.6),t0(s.terra,Ht-.08,Z0+.08,a0-.24,a0,.6,.635),oe(s.painted,Ge,qe,a0-.22,a0,.51),oe(s.terra,Ge,qe,a0-.24,a0-.22,.6);for(const[ze,De]of[[Ht-.08,Ge],[qe,Z0+.08]])oe(s.terra,ze,De,a0-.24,a0,.6);const fe=w0?16:12,Fe=w0?.008:.011,Oe=w0?s.ironB:s.ironG,He=e0+.05;for(let ze=0;ze<=fe;ze++){const De=Ht+1.62*ze/fe;t0(Oe,De-Fe,De+Fe,a0-.212,a0-.19,.63,He)}const Ye=w0?[.68,1.22,1.295,1.96,2.035,He-.035]:[.7,1.46,2.04],Ne=w0?.014:.028;for(const ze of Ye){t0(Oe,Ht,Z0,a0-.22,a0-.185,ze,ze+Ne),oe(Oe,Ht,Z0,a0-.22,a0-.185,ze);for(const De of[Ht,Z0])t0(Oe,De-.01,De+.01,a0-.185,a0,ze,ze+Ne),oe(Oe,De-.01,De+.01,a0-.185,a0,ze)}};B0(2.55,2.02,!1),B0(6.4,2.61,!0);for(const Ht of kc)t0(s.painted,Ht-.4,Ht+.4,.79,a0,0,.31),t0(s.coir,Ht-.36,Ht+.36,.84,a0-.05,.31,.32)}const[C0,K0]=ft(W0,.16,n0*1.01),[ue,Se]=ft(W0,.16,n0*2.38);u.push({p:[C0,K0],q:[ue,Se],n:[-W0.ax,-W0.az],top:2.42,base:1.65})}{const i0=(v0,q0,b0,V0,z0,a0,C0)=>Ie(v0,W0,-z0,-V0,-3.182+q0,-3.182+b0,a0,C0);i0(s.painted,-.503,.503,.146,.204,0,2.035),i0(s.ironB,-.405,.405,.201,.21,.025,1.967);const n0=s.timberDark.seed;s.timberDark.seed=15,i0(s.timberDark,-.381,.381,.208,.231,.05,1.928);for(const v0 of[-1,1]){const q0=v0*.346;i0(s.timberDark,q0-.034,q0+.034,.227,.249,.05,1.93);const b0=v0*.447;i0(s.painted,b0-.043,b0+.043,.202,.276,0,2.012)}for(const[v0,q0]of[[.05,.149],[.699,.788],[1.826,1.93]])i0(s.timberDark,-.313,.313,.228,.249,v0,q0);s.timberDark.seed=n0,i0(s.terra,-.429,.429,.188,.359,.004,.041),i0(s.ironB,-.344,-.309,.244,.257,.883,1.014);const[t0,Zt]=ft(W0,-.278,-3.182-.327);ro.push(new Wa(.031,10,8).translate(t0,.969,Zt));for(const[v0,q0,b0,V0]of[[.523,.309,2.006,.076],[.556,.342,2.081,.047]]){const z0=new Os;z0.moveTo(-v0,b0),z0.quadraticCurveTo(0,b0+.154,v0,b0),z0.lineTo(v0,b0+V0),z0.quadraticCurveTo(0,b0+V0+.154,-v0,b0+V0),z0.closePath();const a0=new Qs(z0,{depth:q0+.164,bevelEnabled:!1,curveSegments:18}),[C0,K0]=ft(W0,-q0,-3.182);a0.rotateY(Math.atan2(W0.ax,W0.az)).translate(C0,0,K0),I.add(a0),k.push(a0)}i0(s.painted,-.452,.452,.152,.24,1.97,2.084)}{let Wt=function(K0,ue,Se,B0,Ht,e0,w0,me=0,Z0=0,oe=0){const re=(qe,fe)=>[V0(ue+fe,B0===0?B0:B0+fe,qe),V0(Se-fe,B0===0?B0:B0+fe,qe),V0(Se-fe,Ht===1.87?Ht:Ht+oe-fe,qe),V0(ue+fe,Ht===1.87?Ht:Ht-fe,qe)],Te=re(e0,0),Ge=re(w0,me);K0.quad(Ge[0],Ge[1],Ge[2],Ge[3],ue+Z0,B0);for(let qe=B0===0?1:0;qe<4;qe++){if(qe===2&&Ht===1.87)continue;const fe=(qe+1)%4;K0.quad(Te[qe],Te[fe],Ge[fe],Ge[qe])}};const i0=To.walls.find(K0=>K0.id==="elena-north-patio-east").doors[0],n0=4.4,t0=.625,Zt=i0.width/2,v0=i0.height,q0=t0+Zt+.1,b0=q0+.035,V0=(K0,ue,Se)=>{const[B0,Ht]=ft(W0,n0+K0,Se-1.15);return[B0,ue,Ht]};Wt(s.painted,-q0,q0,0,1.87,0,.004),Wt(s.painted,-t0+Zt,t0-Zt,0,1.87,.004,.022,.003);const z0=new sn().setFromUnitVectors(new lt(0,1,0),new lt(W0.cx,0,W0.cz));for(const K0 of[-1,1]){const ue=K0*t0,Se=ue-Zt,B0=ue+Zt;Wt(s.ironB,Se,B0,0,v0,.004,.006);const Ht=K0<0,e0=Ht?.018:.031,w0=Se+e0+.007,me=B0-e0-.007,Z0=v0-e0-.007;if(Wt(s.timberDark,Se+.002,Se+e0,.004,v0-.002,.006,.018,.003),Wt(s.timberDark,B0-e0,B0-.002,.004,v0-.002,.006,.018,.003),Wt(s.timberDark,Se+e0+.001,B0-e0-.001,v0-e0,v0-.002,.006,.018,.003),Ht){Wt(s.timberDark,w0,me,.012,Z0,.006,.008);const fe=(me-w0)/10;for(let Fe=0;Fe<10;Fe++){const Oe=w0+Fe*fe;Wt(s.timber,Oe+.001,Oe+fe-.001,.014,Z0-.002,.008,.012,.0025,.317*Fe)}}else{const fe=w0+.081,Fe=me-.081,Oe=(Fe-fe)/7;for(const ze of[w0,Fe+.001])Wt(s.timberDark,ze,ze+.08,.012,Z0,.006,.015,.005);for(const[ze,De]of[[.012,.098],[.669,.782]])Wt(s.timberDark,fe,Fe,ze,De,.006,.016,.005);const He=ze=>v0-.166+.047*(1-(2*ze/7-1)**2),Ye=ze=>{const De=fe+ze*Oe,so=He(ze);return[V0(De,so,.006),V0(De,so+.008,.016),V0(De,Z0,.016),V0(De,Z0,.006)]};let Ne=Ye(0);s.timberDark.quad(Ne[0],Ne[1],Ne[2],Ne[3]);for(let ze=0;ze<7;ze++){const De=fe+ze*Oe,so=De+Oe,xo=Ye(ze+1);for(let co=0;co<3;co++)s.timberDark.quad(Ne[co],xo[co],xo[co+1],Ne[co+1],De,Ne[co][1]);Ne=xo,Wt(s.timberDark,De+.001,so-.001,.1,.667,.006,.01,.002,.23*ze),Wt(s.timberDark,De+.001,so-.001,.784,He(ze)-.002,.006,.01,.002,.23*ze,He(ze+1)-He(ze))}s.timberDark.quad(Ne[3],Ne[2],Ne[1],Ne[0])}const oe=K0<0?Se-.1:B0;if(Wt(s.painted,oe,oe+.1,0,1.87,.004,.019,.003),Ht)Wt(s.ironB,oe+.011,oe+.089,1.35,1.46,.019,.021),Wt(s.painted,oe+.018,oe+.082,1.357,1.453,.021,.024);else{const fe=q0+.15;Wt(s.ironB,fe-.074,fe+.074,1.536,1.684,-.001,.01,.002),Wt(s.ironB,fe-.106,fe+.106,1.304,1.416,-.001,.008,.002),Wt(s.painted,fe-.094,fe+.094,1.316,1.404,.008,.011,.001)}const[re,Te,Ge]=V0(ue+K0*(Zt-.065),.83,.0175),qe=new Fo(.026,.016,.013,12);ro.push(qe.applyQuaternion(z0).translate(re,Te,Ge))}const a0=K0=>{const ue=2.025-.035*Math.cos(2*Math.PI*K0/b0);return[V0(K0,1.94,.022),V0(K0,ue,.022),V0(K0,ue,-.194),V0(K0,1.94,-.194)]};let C0=a0(-b0);s.painted.quad(C0[0],C0[1],C0[2],C0[3]);for(let K0=1;K0<=40;K0++){const ue=a0(b0*(K0/20-1));for(let Se=0;Se<3;Se++)s.painted.quad(C0[Se],ue[Se],ue[Se+1],C0[Se+1]);C0=ue}s.painted.quad(C0[3],C0[2],C0[1],C0[0])}const yt=A1.walls.find(Wt=>Wt.id==="elena-north-corner-patio-wall");for(let Wt=0;Wt<2;Wt++){const i0=yt.points[Wt],n0=yt.points[Wt+1],t0=Math.hypot(n0[0]-i0[0],n0[1]-i0[1]),Zt=[(n0[0]-i0[0])/t0,(n0[1]-i0[1])/t0],v0=[Zt[1],-Zt[0]],q0={p:i0,d:Zt,n:v0,H:yt.height},b0=jo(q0);b0(s.stucco,Wt===1?.012:-.12,t0,-yt.thickness,0,0,yt.height),b0(s.painted,-.14,t0+.14,-yt.thickness-.03,.04,yt.height,yt.height+.065);const V0=(z0,a0=0)=>[i0[0]+z0*Zt[0]+a0*v0[0],i0[1]+z0*Zt[1]+a0*v0[1]];if(Wt)dd(s,q0,n,t,h,fc.lamp.out+yt.thickness/2);else{const{centre:z0,y:a0,tileW:C0,words:K0,gap:ue}=fc.sign,[Se,B0]=V0(z0-.04);p.push({x:Se,z:B0,y:a0,nx:v0[0],nz:v0[1],text:K0.join(" "),w:K0.join("").length*C0+2*ue});const Ht=yt.doors[0],e0=Math.hypot(Ht.at[0]-i0[0],Ht.at[1]-i0[1]);for(let w0=0;w0<10;w0++){const me=e0+Ht.width*(w0/10-.5);b0(s.timberDark,me,me+Ht.width/10-.003,0,.046,0,Ht.height)}b0(s.ironB,e0-.07,e0-.035,.04,.1,1.07,1.14)}for(const z0 of fc.climbers.filter(a0=>a0.segment===Wt))u.push({p:V0(z0.from),q:V0(z0.to),n:v0,top:z0.base+z0.height-.17,base:z0.base,stemAt:Wt===0?.36:void 0})}const qt=no.doorWidth/2;Ie(s.painted,m,-2.5/2,no.wallWidth/2,-.09,.09,0,no.wallHeight+no.rise);const Bt=s.painted.seed,u0=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const Wt of no.steps){const i0=Wt.radius??0,n0=Wt.width/2,t0=(b0,V0,z0,a0,C0,K0,ue)=>{const Se=n0-i0,B0=Wt.front+i0;if(!i0||a0>=B0||V0>=-Se&&z0<=Se){Ie(b0,m,V0,z0,a0,C0,K0,ue);return}const Ht=[ft(m,V0,C0),ft(m,z0,C0)],e0=new Map;for(const w0 of[1,-1]){let me=w0>0?z0:V0;if(w0*me<=Se){Ht.push(ft(m,me,a0));continue}w0>0&&b0===s.painted&&K0>0&&(Ht.push(ft(m,z0,B0)),me-=.004);for(let Z0=0;Z0<=16;Z0++){const oe=(w0>0?Z0:16-Z0)*Math.PI/32,re=w0*Se+(me-w0*Se)*Math.cos(oe),Te=Math.cos(oe)/(me-w0*Se),Ge=Math.sin(oe)/(a0-B0),qe=Math.hypot(Te,Ge);e0.set(Ht.length,[(m.ax*Te+m.cx*Ge)/qe,0,(m.az*Te+m.cz*Ge)/qe]),Ht.push(ft(m,re,B0+(a0-B0)*Math.sin(oe)))}}b0.horizontal(Ht,ue),Ht.forEach(([w0,me],Z0)=>{const oe=(Z0+1)%Ht.length,[re,Te]=Ht[oe],Ge=e0.get(Z0),qe=e0.get(oe);if(!Ge||!qe||Ge[0]*qe[0]+Ge[2]*qe[2]>.999999){b0.quad([w0,K0,me],[re,K0,Te],[re,ue,Te],[w0,ue,me]);return}const fe=Math.hypot(re-w0,Te-me),Fe=b0.vertex([w0,K0,me],Ge,0,0),Oe=b0.vertex([re,K0,Te],qe,fe,0),He=b0.vertex([re,ue,Te],qe,fe,ue-K0),Ye=b0.vertex([w0,ue,me],Ge,0,ue-K0);b0.tri(Fe,Oe,He),b0.tri(Fe,He,Ye)})};t0(s.painted,-Wt.width/2,Wt.width/2,Wt.front,Wt.back,0,Wt.top-.02),t0(s.painted,-Wt.width/2+.001,Wt.width/2-.001,Wt.front+.002,Wt.back-.001,Wt.top-.02,Wt.top-.003);const Zt=Math.round(Wt.width/no.tile),v0=Wt.width/Zt,q0=(Wt.back-Wt.front)/2;for(let b0=0;b0<2;b0++){const V0=Wt.front+b0*q0;for(let z0=0;z0<Zt;z0++){const a0=z0*v0-Wt.width/2;t0(s.terra,a0,a0+v0-.004,V0,V0+q0-.004,Wt.top-.02,Wt.top)}}}s.painted.seed=Bt,s.terra.seed=u0;{const{height:Wt,ring:i0}=no.bed,[n0,t0]=no.steps,[Zt,v0]=O0(m,i0[0][0],i0[0][1]),{width:q0,end:b0,far:V0,near:z0,bend:a0,shoulder:C0,start:K0}=ul(m),ue=t0.width/2,Se=a0+q0/2,B0=-.18/2,Ht=q0/2-.003,e0=(re,Te)=>ft(m,re,Te),w0=[e0(ue,B0),e0(ue,t0.back),e0(ue,n0.back),e0(a0+Ht,n0.back),e0(a0+Ht,z0+Ht),e0(K0,z0+Ht),e0(C0,V0+Ht),e0(b0,V0+Ht),e0(b0,B0)],me=(re,Te,Ge)=>s.painted.quad([Te[0],Ge,Te[1]],[re[0],Ge,re[1]],[re[0],Wt,re[1]],[Te[0],Wt,Te[1]]);me(w0[1],w0[2],t0.top-.02);for(let re=2;re<w0.length-1;re++)me(w0[re],w0[re+1],re===2?n0.top-.02:-.012);const Z0=Wt-.06,oe=[e0(Se+.035,z0+q0/2+.035),e0(Se+.035,n0.back+.035),e0(Zt+.014,n0.back+.035),e0(Zt+.014,B0-.11),e0(b0-.06,B0-.11),e0(b0-.06,v0+.105)];s.painted.horizontal(w0,Wt,!0,void 0,[oe]);for(let re=0;re<oe.length;re++)me(oe[re],oe[(re+1)%oe.length],Z0);s.coir.horizontal(oe,Z0)}{const{ring:Wt,height:i0}=no.eastPlanter,[,,[n0],[,t0],[Zt]]=Wt.map(([Ye,Ne])=>O0(m,Ye,Ne)),[v0,q0,b0]=no.steps,V0=-q0.width/2,z0=-.18/2,a0=(Ye,Ne)=>ft(m,Ye,Ne),C0=Zt+.12,K0=[a0(V0,z0),a0(V0,b0.front),a0(V0,q0.back-.004),a0(V0,v0.back),a0(-v0.width/2,v0.back),a0(n0,v0.back),a0(n0,t0+.03),a0(n0-.009,t0+.009),a0(n0-.03,t0),a0(C0,t0),a0(C0,-1.119),a0(Zt-.018,-1.119),a0(Zt-.018,z0),a0(-2.5/2,z0)],ue=(Ye,Ne,ze)=>{for(let De=0;De<ze;De++){const[so,xo]=Ye[De],[co,js]=Ye[(De+1)%Ye.length],fs=Ne[De]??-.012;fs>=i0||s.painted.quad([so,fs,xo],[co,fs,js],[co,i0,js],[so,i0,xo])}};ue(K0,[b0.top,q0.top-.02,q0.top,v0.top-.02],4),ue(K0.slice(10),[],K0.length-11);const Se=K0.slice(),B0=.022,Ht=s.painted,e0=(Ye,Ne)=>{const[ze,De]=K0[Ye],so=Math.max(0,Math.min(2,Ye-6))*Math.PI/4,xo=m.ax*Math.cos(so)-m.cx*Math.sin(so),co=m.az*Math.cos(so)-m.cz*Math.sin(so),js=[];for(let fs=-1;fs<=5;fs++){const B1=Math.max(fs,0)*Math.PI/10,o1=Math.cos(B1),V1=Math.sin(B1),es=B0*(1-o1),Js=fs<0?-.012:i0-B0*(1-V1),rn=[ze-xo*es,De-co*es];fs===5&&(Se[Ye]=rn),js.push(Ht.vertex([rn[0],Js,rn[1]],Ne?[Ne[0],0,Ne[1]]:[xo*o1,V1,co*o1],Ye,Js))}return js};let w0=e0(5);for(let Ye=6;Ye<=9;Ye++){const Ne=e0(Ye);for(let ze=1;ze<w0.length;ze++)Ht.tri(w0[ze-1],Ne[ze-1],Ne[ze]),Ht.tri(w0[ze-1],Ne[ze],w0[ze]);w0=Ne}const me=(Ye,Ne,ze)=>{const De=([co,js],fs)=>Ht.vertex([co,fs,js],[ze[0],0,ze[1]],Ye,fs),so=[De(K0[Ne],-.012),...e0(Ye,ze)],xo=De(K0[Ne],i0);Ne>Ye&&so.reverse();for(let co=1;co<so.length;co++)Ht.tri(xo,so[co-1],so[co])};me(5,4,[-m.cx,-m.cz]),me(9,10,[m.ax,m.az]);const Z0=-v0.width/2+5e-4,oe=v0.top-5e-4,re=v0.back-.004,Te=a0(Z0,t0),Ge=K0[8],qe=a0(Z0,re),fe=a0(n0,re),Fe=(Ye,[Ne,ze],[De,so],xo,co)=>Ye.quad([Ne,xo,ze],[De,xo,so],[De,co,so],[Ne,co,ze]);s.painted.seed=s.terra.seed=-1,Fe(s.painted,Te,Ge,-.012,v0.top-.02),Fe(s.terra,Te,Ge,v0.top-.02,oe),s.terra.horizontal([Te,Ge,K0[7],K0[6],fe,qe],oe),Fe(s.terra,fe,a0(-v0.width/2,re),oe-.003,oe),s.painted.horizontal([a0(Z0+.001,re),fe,K0[5],a0(Z0+.001,v0.back)],oe-.003),s.painted.seed=Bt,s.terra.seed=u0;const Oe=[a0(Zt+.1,t0+.12),a0(n0,t0+.12),a0(n0,z0-.09),a0(Zt+.1,z0-.09)];s.painted.horizontal(Se,i0,!0,void 0,[Oe]);const He=i0-.065;ue(Oe,Oe.map(()=>He),Oe.length),s.coir.horizontal(Oe,He)}{const Wt=no.rise,i0=Wt+no.doorHeight,n0=qt-.054,t0=n0-.077,Zt=s.timberDark,v0=Zt.seed,q0=(Ht,e0,w0)=>{const[me,Z0]=ft(m,Ht,e0);return[me,w0,Z0]},b0=[[Wt+.009,Wt+.124],[Wt+.67,Wt+.819],[i0-.168,i0-.079]];Ie(Zt,m,-qt,qt,-.098,-.086,Wt,i0);for(const[Ht,e0]of[[b0[0][1],b0[1][0]],[b0[1][1],b0[2][0]]]){const w0=e0-Ht,me=U0+Gs+.1;Zt.seed=-w0;for(let Z0=0;Z0<4;Z0++){const oe=t0*(Z0*.5-1),re=oe+t0*.5,Te=(qe,fe)=>[Z0%2?.106-qe:qe,me+(Z0<2?fe:w0-fe)],Ge=(qe,fe,Fe,Oe,He,Ye)=>Zt.quadUV(q0(qe,fe,Ht),q0(qe,fe,e0),q0(Oe,He,e0),q0(Oe,He,Ht),Te(Fe,0),Te(Fe,w0),Te(Ye,w0),Te(Ye,0));Ge(oe,-.098,0,oe+.005,-.108,.003),Ge(oe+.005,-.108,.003,re-.005,-.108,.103),Ge(re-.005,-.108,.103,re,-.098,.106)}}Zt.seed=v0;for(const Ht of[-1,1]){const e0=(w0,me,Z0,oe)=>Ie(Zt,m,Ht>0?w0:-me,Ht>0?me:-w0,Z0,-.097,Wt,oe);e0(t0,n0,-.13,i0-.079),e0(n0+.009,qt,-.125,i0-.046),e0(n0+.017,n0+.032,-.142,i0-.061)}Ie(Zt,m,-qt,qt,-.125,-.097,i0-.046,i0),Ie(Zt,m,-n0-.032,n0+.032,-.142,-.097,i0-.061,i0-.046),Zt.horizontal(Ve(m,-n0-.032,n0+.032,-.142,-.098),i0-.061,!1);for(const[Ht,e0]of b0){const w0=(me,Z0,oe,re)=>Zt.quadUV(q0(-t0,Z0,me),q0(-t0,re,oe),q0(t0,re,oe),q0(t0,Z0,me),[me,0],[oe,0],[oe,2*t0],[me,2*t0]);w0(Ht,-.098,Ht,-.124),w0(Ht,-.124,Ht+.007,-.13),w0(Ht+.007,-.13,e0-.007,-.13),w0(e0-.007,-.13,e0,-.124),w0(e0,-.124,e0,-.098)}const V0=-n0+.041,z0=Wt+.81;Ie(s.ironB,m,V0-.017,V0+.017,-.141,-.128,z0-.126,z0+.058),Ie(s.ironB,m,V0-.009,V0+.009,-.18,-.139,z0-.009,z0+.009),Ie(s.ironB,m,V0-.012,V0+.079,-.184,-.17,z0-.009,z0+.009);const[a0,C0]=ft(m,V0+.049,-.129),K0=new lt(-m.cx,0,-m.cz),ue=new sn().setFromUnitVectors(new lt(0,1,0),K0),Se=As([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);ro.push(Se.applyQuaternion(ue).translate(a0,z0-.091,C0));for(const Ht of[-qt-no.frame.width,qt])Ie(s.painted,m,Ht,Ht+no.frame.width,-.15,.1,0,2.36);Ie(s.painted,m,-qt,qt,-.15,.1,i0,2.36),s.painted.horizontal(Ve(m,-qt,qt,-.15,-.125),i0,!1);const B0=(Ht,e0,w0,me,Z0)=>{const oe=Te=>{const Ge=Ht*(Te/8-1),qe=.0275*(1+Math.cos(Math.PI*Ge/Ht)),fe=(Fe,Oe)=>{const[He,Ye]=ft(m,Ge,Fe);return[He,Oe+qe,Ye]};return[fe(e0-.06,me),fe(-e0,me),fe(-e0,w0),fe(e0-.06,w0)]};let re=oe(0);s.painted.quad(re[0],re[1],re[2],re[3]);for(let Te=1;Te<=16;Te++){const Ge=oe(Te);for(let qe=Z0?0:1;qe<4;qe++){const fe=(qe+1)%4;s.painted.quad(re[qe],Ge[qe],Ge[fe],re[fe])}re=Ge}s.painted.quad(re[3],re[2],re[1],re[0])};B0(no.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),B0(no.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Nt=A1.walls.find(Wt=>Wt.id==="cervantes-north-garden-wall-west"),[Qt,L0]=Nt.points,ce=We(L0,[Qt[0]-L0[0],Qt[1]-L0[1]]),Me=Math.hypot(Qt[0]-L0[0],Qt[1]-L0[1]);Ie(s.painted,ce,0,Me,-.11,.11,0,Nt.height+Ce),Ie(s.painted,ce,0,Me,-.14,.14,Nt.height+Ce,Nt.height+Ce+.065);for(const Wt of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])u.push({p:ft(ce,Wt,-.13),q:ft(ce,Wt+2.12,-.13),n:[-ce.cx,-ce.cz],top:2.75,base:1.25});for(const Wt of[-.535,-.175])Ie(s.ironB,we,-1.015,-.665,Wt-.175,Wt+.175,0,.004),Ie(e,we,-1.004,-.676,Wt-.164,Wt+.164,.004,.006);as.forEach((Wt,i0)=>{const n0=Ce*(i0+1)/as.length,[t0,Zt,v0,q0]=Ve(we,Wt,as[i0+1]??Jo,.02,.78),b0=(V0,z0,a0=0)=>s.painted.quad([V0[0],a0,V0[1]],[z0[0],a0,z0[1]],[z0[0],n0,z0[1]],[V0[0],n0,V0[1]],0,a0);b0(Zt,t0),b0(q0,v0),b0(t0,q0,Ce*i0/as.length),i0===as.length-1&&b0(v0,Zt),Ie(e,we,Wt-.016,Wt+.095,.01,.78,n0-.043,n0+.004)})}Hf(s,t,n,p,u);const y0=yo,Y0=6.05;Ie(s.stucco,y0,_s,ns,-eo-.3,-eo,0,Y0),Ie(s.stucco,y0,_s,ns,eo,eo+.3,0,Y0),Ie(s.painted,y0,_s,ns,-eo,eo,Rs,Rs+.25),Ie(s.stucco,y0,_s,ns,-eo-.3,eo+.3,Y0-.2,Y0),s.soffit.horizontal(Ve(y0,_s,ns,-eo,eo),Rs,!1),k.push(Kn(y0,_s-.3,eo+.3,0,Y0,eo-.1,Ce+1.48,.3)),k.push(Kn(y0,ns-.3,eo+.3,0,Y0,1.1,Ce+1.73,.3));{const[it,wt]=ft(y0,3.4,0);yr(s,y0,3.4,Rs),a.push({x:it,y:Rs-.39,z:wt}),h.push({x:it,y:Rs-.39,z:wt,hanging:!0});const kt=ft(y0,_s-.3,-eo-.3),At=ft(y0,_s-.3,eo+.3),Gt=At[0]-kt[0],It=At[1]-kt[1],Ft=Math.hypot(Gt,It),o0=[Gt/Ft,It/Ft];c1(s,{p:kt,d:o0,n:[-y0.ax,-y0.az],len:Ft,H:Y0});const h0=ft(y0,1.68,eo-.01);p.push({x:h0[0],y:Ce+1.74,z:h0[1],nx:-y0.cx,nz:-y0.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const N0 of[-1,1]){const M0=(yt,qt,Bt,u0,Nt,Qt,L0)=>Ie(yt,y0,qt,Bt,N0*eo-Math.max(N0*u0,N0*Nt),N0*eo-Math.min(N0*u0,N0*Nt),Ce+Qt,Ce+L0);M0(s.painted,_s,7.1,0,.045,0,.14),M0(s.timberDark,2.24,3.96,0,.084,0,2.3),M0(s.painted,2.18,4.02,0,.26,0,.095),M0(s.terra,2.23,3.97,.08,.24,.095,.11);for(const yt of[2.33,3.11]){M0(s.timber,yt,yt+.76,.084,.11,.11,2.22);for(const[qt,Bt]of[[.2,.86],[.97,2.13]])M0(s.timberDark,yt+.08,yt+.68,.11,.132,qt,Bt),M0(s.timber,yt+.11,yt+.65,.132,.145,qt+.035,Bt-.035)}for(const yt of[3.02,3.16])M0(s.ironB,yt,yt+.034,.11,.19,.92,.98);M0(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let yt=0;yt<18;yt++)M0(s.timber,5.16,5.88,.035,.056,1.04+.055*yt,1.08+.055*yt);M0(s.terra,5.08,5.96,0,.13,.96,1)}}{const it=Ds.find(yt=>yt.id==="miguel-inner"),wt=it.pts[it.pts.length-2],kt=it.pts[it.pts.length-1],At=We(wt,[kt[0]-wt[0],kt[1]-wt[1]]),Gt=Math.hypot(kt[0]-wt[0],kt[1]-wt[1]);k.push(Kn(At,Gt-.6,2.6,0,3.6,.85,Ce+2,.35));for(const yt of[-1,1]){const qt=(Nt,Qt,L0,ce,Me,Wt,i0)=>Ie(Nt,uo,Qt,L0,yt>0?ce:-Me,yt>0?Me:-ce,Ce+Wt,Ce+i0);qt(s.painted,-.36,bs-.94,1.27,1.55,0,3.4),qt(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Nt of[1.14,1.85]){for(const[Qt,L0]of[[.12,.84],[.95,2.15]])qt(s.timber,Nt,Nt+.65,1.18,1.2,Qt,L0);qt(s.ironB,Nt+.53,Nt+.58,1.13,1.19,.89,.95)}qt(s.painted,1.03,2.63,1.03,1.265,0,.08);const Bt=ft(uo,bs-1,yt*.54),u0=ft(uo,bs-1,yt*1.7);u.push({p:Bt,q:u0,n:[-uo.ax,-uo.az],top:3.28,base:2.48})}s.soffit.horizontal(Ve(uo,-.35,bs,-1.27,1.27),Rs,!1),Ie(s.painted,uo,-.35,bs,-1.4,1.4,Rs,Rs+.24);for(const yt of[2.55,7.35])yr(s,uo,yt,Rs);for(const yt of[-1,1]){const qt=1.27*yt,Bt=Math.min(qt,qt-yt*.05),u0=Math.max(qt,qt-yt*.05);Ie(s.timberDark,uo,6.35,7.26,Bt,u0,Ce,Ce+2.14);for(let Nt=0;Nt<3;Nt++)Ie(s.timber,uo,6.43,7.18,Bt-.02,u0+.02,Ce+.16+Nt*.63,Ce+.71+Nt*.63)}k.push(Kn(uo,bs-1.18,1.55,0,4,1.05,Ce+1.68,.24));const It=ft(At,Gt-.6,2.6),Ft=ft(At,Gt-.6,-2.6),o0=Ft[0]-It[0],h0=Ft[1]-It[1],N0=Math.hypot(o0,h0),M0=[o0/N0,h0/N0];c1(s,{p:It,d:M0,n:[M0[1],-M0[0]],len:N0,H:3.6})}const x0=(it,wt)=>{const[kt,At]=O0(we,it,wt);return kt>-.95&&kt<4.3&&At<0},A0=(it,wt)=>n2(d,it,wt),d0=(it,wt)=>vs(ss[1],it,wt,.35)||vs(ss[2],it,wt,.35)||vs(ss[3],it,wt,.35)||vs(ss[0],it,wt,.1);for(const it of Ds){let wt=0;for(let kt=0;kt+1<it.pts.length;kt++){const At=it.pts[kt],Gt=it.pts[kt+1],It=Math.hypot(Gt[0]-At[0],Gt[1]-At[1]),Ft=[(Gt[0]-At[0])/It,(Gt[1]-At[1])/It];for(const o0 of[-1,1]){const h0=[-Ft[1]*o0,Ft[0]*o0],N0=.3;let M0=null,yt=null;const qt=u0=>{if(M0===null)return;const Nt=M0,Qt=u0,L0=At[0]+Ft[0]*((Nt+Qt)/2)+h0[0]*(it.hw+.06),ce=At[1]+Ft[1]*((Nt+Qt)/2)+h0[1]*(it.hw+.06),Me=V2(L0,ce);if(it.id==="cervantes"&&o0>0&&(kt===2||kt===1&&Nt>It-1.3)){M0=null;return}if(it.id==="elena-north"&&o0>0&&Math.abs(Nt-23.7)<.01&&Qt>Nt+1){const Wt=(C0,K0,ue)=>[At[0]+Ft[0]*C0+h0[0]*K0,ue,At[1]+Ft[1]*C0+h0[1]*K0],i0=C0=>[Wt(C0,.75,0),Wt(C0,.75,.055),Wt(C0,.762,.083),Wt(C0,.79,.095),Wt(C0,.87,.095),Wt(C0,.87,0)],n0=C0=>[Wt(C0,.75,0),Wt(C0,.75,.2),Wt(C0,.87,.2),Wt(C0,.87,0)],t0=i0(Nt),Zt=i0(Nt+.12),v0=n0(Nt+.74),q0=n0(Qt);for(let C0=0;C0<4;C0++)s.painted.quad(t0[C0],t0[C0+1],Zt[C0+1],Zt[C0]);s.painted.quad(t0[0],t0[5],t0[4],t0[1]),s.painted.quad(t0[1],t0[4],t0[3],t0[2]),s.painted.quad(Zt[0],Zt[1],v0[1],v0[0]);for(const C0 of[1,2]){const K0=Zt[C0],ue=Zt[C0+1],Se=v0[1],B0=ma(K0,ue,Se),Ht=Math.hypot(ue[0]-K0[0],ue[1]-K0[1],ue[2]-K0[2]);s.painted.tri(s.painted.vertex(K0,B0,0,0),s.painted.vertex(ue,B0,Ht,0),s.painted.vertex(Se,B0,0,.62))}s.painted.quad(Zt[3],Zt[4],v0[2],v0[1]),s.painted.quad(Zt[4],Zt[5],v0[3],v0[2]);for(let C0=0;C0<3;C0++)s.painted.quad(v0[C0],v0[C0+1],q0[C0+1],q0[C0]);s.painted.quad(q0[0],q0[1],q0[2],q0[3]);const b0=Wt(Nt,1.108,0),V0=Wt(Nt,1.108,.095),z0=Wt(Nt+.12,1.108,0),a0=Wt(Nt+.12,1.108,.095);s.painted.quad(t0[5],b0,V0,t0[4]),s.painted.quad(t0[4],V0,a0,Zt[4]),s.painted.quad(Zt[4],a0,z0,Zt[5]),s.painted.quad(V0,b0,z0,a0),M0=null;return}if(it.id==="elena-north"&&o0<0&&Math.abs(Nt-19.5)<.01&&Qt>24.25){const Wt=(q0,b0,V0)=>[At[0]+Ft[0]*q0+h0[0]*b0,V0,At[1]+Ft[1]*q0+h0[1]*b0],i0=[[Nt,.2,0],[19.68,.2,0],[19.88,.043,.011],[24.03,.043,.011],[24.25,.2,0],[Qt,.2,0]].map(([q0,b0,V0])=>[Wt(q0,.75,0),Wt(q0,.75,b0-V0),Wt(q0,.765,b0),Wt(q0,.87,b0),Wt(q0,.87,0)]);for(let q0=1;q0<i0.length;q0++){const b0=i0[q0-1],V0=i0[q0];for(let z0=0;z0<4;z0++)s.painted.quad(b0[z0],V0[z0],V0[z0+1],b0[z0+1])}const n0=i0[0],t0=i0[i0.length-1],Zt=Wt(Nt,.765,0),v0=Wt(Qt,.765,0);s.painted.quad(n0[4],Zt,n0[2],n0[3]),s.painted.quad(Zt,n0[0],n0[1],n0[2]),s.painted.quad(t0[0],v0,t0[2],t0[1]),s.painted.quad(v0,t0[4],t0[3],t0[2]),M0=null;return}if(it.id==="cervantes"&&kt===1&&o0<0&&Math.abs(Qt-12.6)<.01&&Nt<11.28){const Wt=(a0,C0,K0)=>[At[0]+Ft[0]*a0+h0[0]*C0,K0,At[1]+Ft[1]*a0+h0[1]*C0],i0=[[Nt,.75,.87,Me+.2],[11.28,.75,.87,Me+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([a0,C0,K0,ue])=>[Wt(a0,C0,0),Wt(a0,K0,0),Wt(a0,C0,ue),Wt(a0,K0,ue)]),[n0,t0,Zt,v0]=i0[0];s.painted.quad(t0,n0,Zt,v0);for(let a0=1;a0<i0.length;a0++){const[C0,K0,ue,Se]=i0[a0-1],[B0,Ht,e0,w0]=i0[a0];s.painted.quad(C0,B0,e0,ue),s.painted.quad(Ht,K0,Se,w0),s.painted.quad(Se,ue,e0,w0)}const[q0,b0,V0,z0]=i0[i0.length-1];s.painted.quad(q0,b0,z0,V0),M0=null;return}if(it.id==="cervantes"&&kt===2){const Wt=(n0,t0,Zt)=>[At[0]+Ft[0]*n0+h0[0]*t0,Zt,At[1]+Ft[1]*n0+h0[1]*t0],i0=[Nt,...Nt<Jo&&Qt>Jo?[Jo]:[],Qt];for(let n0=1;n0<i0.length;n0++){const t0=i0[n0-1],Zt=i0[n0],v0=.18+Ce*Math.min(1,t0/Jo),q0=.18+Ce*Math.min(1,Zt/Jo),b0=o0>0?.75:.87,V0=1.62-b0;s.painted.quad(Wt(t0,b0,v0),Wt(t0,V0,v0),Wt(Zt,V0,q0),Wt(Zt,b0,q0)),s.painted.quad(Wt(t0,b0,0),Wt(t0,b0,v0),Wt(Zt,b0,q0),Wt(Zt,b0,0)),s.painted.quad(Wt(Zt,V0,0),Wt(Zt,V0,q0),Wt(t0,V0,v0),Wt(t0,V0,0))}M0=null;return}s.painted.obox(L0,ce,Ft[0],Ft[1],Qt-Nt,.12,0,Me+.2),M0=null},Bt=u0=>{if(yt===null)return;const Nt=yt,Qt=u0;if(Qt-Nt>.5){const L0=it.front+.13,ce=At[0]+Ft[0]*((Nt+Qt)/2)+h0[0]*L0,Me=At[1]+Ft[1]*((Nt+Qt)/2)+h0[1]*L0,Wt=kt===2&&o0<0&&Math.abs(Nt-4.2)<.01&&Qt===It,i0=it.id==="cervantes"&&(Wt||Ar(ce,Me))?Co([s.stucco.idx,s.painted.idx]):void 0,n0=1.85;s.stucco.obox(ce,Me,Ft[0],Ft[1],Qt-Nt,.26,-.02,n0),s.painted.obox(ce,Me,Ft[0],Ft[1],Qt-Nt+.02,.32,n0,n0+.06),s.painted.obox(ce,Me,Ft[0],Ft[1],Qt-Nt,.2,n0+.06,n0+.12);const t0=We([ce,Me],Ft),Zt=(Qt-Nt)/2,v0=Ve(t0,-Zt-.01,Zt+.01,-.16,.16),q0=Ve(t0,-Zt,Zt,-.13,.13);s.painted.horizontal(v0,n0,!1,void 0,[q0]),i0==null||i0();const b0=[At[0]+Ft[0]*Nt+h0[0]*it.front,At[1]+Ft[1]*Nt+h0[1]*it.front],V0=[At[0]+Ft[0]*Qt+h0[0]*it.front,At[1]+Ft[1]*Qt+h0[1]*it.front];u.push({p:b0,q:V0,n:[-h0[0],-h0[1]],top:n0+.1})}yt=null};for(let u0=0;u0<It;u0+=N0){const Nt=u0+N0/2,Qt=At[0]+Ft[0]*Nt+h0[0]*(it.hw+.06),L0=At[1]+Ft[1]*Nt+h0[1]*(it.hw+.06);let ce=!A0(Qt,L0)&&!d0(Qt,L0);for(const ue of Ds)ue!==it&&Nn(ue,Qt,L0).d<ue.hw+.1&&(ce=!1);for(const ue of ss)vs(ue,Qt,L0,.05)&&(ce=!1);Qt>Le.x0&&Qt<Le.x1&&L0>Le.z0&&L0<Le.z1&&(ce=!1);const Me=it.id==="pool-link"||it.id==="elena-north"&&Nt<C2+8.8,Wt=it.id==="cervantes"&&o0>0&&Math.abs(O0(m,Qt,L0)[0])<.72,i0=it===N2||it===ai&&(kt>0||Nt>29.6||Nt<(o0>0?18.6:10)),n0=it.id==="cervantes"&&o0<0&&x0(Qt,L0);(Wt||Me||i0||n0)&&(ce=!1);const t0=it.id==="cervantes"&&Ar(Qt,L0);ce&&!t0&&M0===null&&(M0=u0),(!ce||t0)&&qt(u0);const Zt=At[0]+Ft[0]*Nt+h0[0]*(it.front+.15),v0=At[1]+Ft[1]*Nt+h0[1]*(it.front+.15);let q0=!A0(Zt,v0)&&!d0(Zt,v0)&&!Nr(Zt,v0,.3);for(const ue of Ds)ue!==it&&Nn(ue,Zt,v0).d<ue.front+.05&&(q0=!1);Math.hypot(Zt+145.08,v0-52.69)<3.3&&(q0=!1),(i0||n0||Me||it.id==="elena-north"&&o0>0&&Nt>33||it.id==="cervantes"&&o0>0&&wt+Nt>12.5)&&(q0=!1),q0&&yt===null&&(yt=u0),q0||Bt(u0);const b0=(it.hw+.15+it.front)/2,V0=At[0]+Ft[0]*Nt+h0[0]*b0,z0=At[1]+Ft[1]*Nt+h0[1]*b0,[a0,C0]=O0(we,V0,z0);!(a0>-.8&&a0<4.2&&C0<-.7&&C0>-3)&&ce&&!A0(V0,z0)&&!Nr(V0,z0,.1)&&Math.round(Nt/N0)%2===0&&g.push({x:V0,z:z0,nx:h0[0],nz:h0[1],width:it.front-it.hw-.2,lane:it.id,s:wt+Nt})}qt(It),Bt(It)}wt+=It}}const s0=-175.3;s.painted.obox((Le.x0+s0)/2,Le.z1+.1,1,0,s0-Le.x0,.2,0,.5),Yf(s),Yh(s),Kh(n,t);const Ot=(it,wt,kt=!0,At="")=>{if(!it.vertexCount)return;const Gt=new _e(it.build(),wt);Gt.castShadow=kt,Gt.receiveShadow=!0,Gt.name=At,n.add(Gt)};Ot(Ct,de({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Ot(Vt,de({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:ts},surface:`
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
  vec2 centre = axis*(${wo.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),Ot(c,K2(),!0,"eva-whitewash"),ed(s),Sd(s);const Kt=jh(s);Kt.seed=3170;for(const[it,wt,kt]of[[.62,.46,.34],[1.1,.42,.32],[1.59,.45,.33],[2.11,.4,.31]]){const At=[[-.46,-.34],[-.21,-.5],[.39,-.46],[.5,.17],[.28,.47],[-.33,.5],[-.5,.17]];Kt.horizontal(At.map(([Gt,It])=>ft(W0,-it-It*kt,-3.182+Gt*wt)),.005)}Ot(Kt,Rh(),!0,"north-pool-north-patios"),Ot(c2(s,!0),de({key:"np-awning-blue-stripes",params:{side:ts},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float t = uv.x/.30;
  float w = clamp(fwidth(t),.015,.5);
  float stripe = smoothstep(.25-w,.25+w,abs(fract(t)-.5));
  s.albedo = mix(vec3(.014,.076,.262),vec3(.905,.88,.807),stripe)*(.93+.14*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-blue-stripes"),Ot(c2(s),de({key:"np-awning-grey",params:{side:ts},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),Ot(s.stucco,t.stucco,!0,"stucco"),Ot(s.painted,t.painted,!0,"painted"),Ot(s.glass,t.glass,!1,"glass"),Ot(s.timber,t.timber,!0,"timber"),Ot(s.timberDark,t.timberDark,!0,"timberDark"),Ot(s.ironG,t.ironGreen,!0,"ironG"),Ot(s.ironB,t.ironBlack,!0,"ironB"),Ot(s.terra,t.terracotta,!0,"terra"),Ot(s.eaveClay,t.pot,!0,"eave-course"),Ot(s.roof,t.roof,!0,"roof"),Ot(s.soffit,t.painted,!1,"soffit"),Ot(s.lantern,t.lanternPane,!1,"lantern"),Ot(s.pane,t.lanternPane,!1,"lantern-panes");{const it=new Wa(.032,12,8);for(const wt of a){const kt=new _e(it,t.bulb);kt.position.set(wt.x,wt.y,wt.z),kt.scale.set(1,1.35,1),n.add(kt)}}if(ro.length){const it=new _e(Hs(ro),t.ironBlack);it.castShadow=!0,it.receiveShadow=!0,it.name="lantern-iron",n.add(it)}if(Ga.length){const it=new _e(Hs(Ga),t.terracotta);it.castShadow=!0,it.receiveShadow=!0,it.name="tile-mouths",n.add(it)}Ot(e,t.junctionStone,!0,"elena-inserts"),Ot(Jt,nd(),!1,"elena-lion-border"),Ot(s.ceramic,t.ceramicBlue,!1,"ceramic"),Ot(s.awning,t.awning,!0,"awnings"),Ot(s.shutterG,t.timberGreen,!0,"shutters-green"),Ot(s.coir,t.coir,!1,"doormats"),Ot(s.hose,t.hose,!0,"hose"),Ot(s.rubber,t.rubber,!1,"rubber");for(const it of k){const wt=new _e(it,I.has(it)?t.painted:t.stucco);wt.castShadow=!0,wt.receiveShadow=!0,n.add(wt)}{const[it,wt]=ft(E0,ws/2,0),[kt,At]=ft(yo,ns/2,0),Gt=Ft=>Math.min(Math.hypot(Ft[0]-it,Ft[1]-wt),Math.hypot(Ft[0]-kt,Ft[1]-At)),It=Ka.slice().sort((Ft,o0)=>Gt(Ft)-Gt(o0)).slice(0,24);Ee.uStains.value.forEach((Ft,o0)=>It[o0]?Ft.set(It[o0][0],It[o0][1],It[o0][2],It[o0][3]):Ft.set(0,0,0,0))}return{group:n,masses:d,lanterns:h,climbers:u,beds:g,signs:p,bulbs:a}}function Id(){return{stucco:Ci(),stuccoWarm:Ci(new P0(1,.97,.92),"stuccoWarm"),painted:oh(),glass:rh(),timber:Q1(new P0(.3,.15,.07),"timber"),timberDark:Q1(new P0(.16,.085,.045),"timberDark"),timberBench:Q1(new P0(.11,.07,.045),"timberBench"),ironGreen:jr(new P0(.035,.085,.055),"ironGreen"),ironBlack:jr(new P0(.018,.018,.02),"ironBlack"),terracotta:nh(),rubber:ah(),roof:ch(),leaves:lr("leaves",.72),bracts:lr("bracts",.6),fronds:lr("fronds",.5),bark:G1(),palmBark:G1(new P0(.24,.19,.13),"palmbark"),pot:lh(),ceramicBlue:t1(null,new P0(.55,.62,.78),"ceramicBlue"),ceramicWhite:t1(null,new P0(.8,.8,.76),"ceramicWhite"),coping:hh(),steel:ph(),poolTile:mh(),awning:ih(),lantern:Fi(7),lanternPane:vh(),bulb:Fi(55),foliageCore:dh(),brass:fh(),lawnLime:de({key:"elena-rim",surface:`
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
}`}),junctionStone:de({key:"elena-aggregate",surface:H2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${we.ox},${we.oz});
  vec2 axis = vec2(${we.ax},${we.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${as[0]} : (course < 2.5 ? ${as[1]} : ${as[2]});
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
}`}),lawn:de({key:"elena-turf",uniforms:{uPoolPlan:{value:R2()}},surface:`
${j2}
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
}`}),cushion:za(new P0(.72,.68,.6),"cushion"),lounger:za(new P0(.75,.74,.72),"loungerframe"),lifeRing:za(new P0(.75,.12,.06),"lifering"),lifeRingWhite:za(new P0(.8,.8,.78),"liferingw"),soil:za(new P0(.12,.08,.05),"soil"),timberGreen:Q1(new P0(.035,.11,.06),"timberGreen"),coir:gh(),hose:za(new P0(.03,.22,.06),"hose"),soilMound:wh()}}function Td(t,o,e){const{water:n,id:c}=o,s=new Ae,a=new Ae,h=new Ae;h.horizontal(n,$5);const u=n.map(([m,p],l)=>{const[r,d]=n[(l+n.length-1)%n.length],[f,i]=n[(l+1)%n.length],w=Math.hypot(i-d,f-r);return(b,x)=>[m+(i-d)*b/w,x,p-(f-r)*b/w]});let g=0;for(let m=0;m<n.length;m++){const p=(m+1)%n.length,l=u[m],r=u[p],d=g+Math.hypot(n[m][0]-n[p][0],n[m][1]-n[p][1]);a.quadUV(l(0,-.4),r(0,-.4),r(0,0),l(0,0),[g,-.4],[d,-.4],[d,0],[g,0]);const f=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let i=1;i<f.length;i++){const w=f[i-1],b=f[i];s.quadUV(l(...w),r(...w),r(...b),l(...b),[g,0],[d,0],[d,.03],[g,.03])}g=d}for(const[m,p,l]of[[a,e.poolTile,"mosaic"],[s,e.coping,"coping"],[h,uh(o),"water"]]){const r=new _e(m.build(),p);r.name=c+"-"+l,r.receiveShadow=!0,r.castShadow=l==="coping",t.add(r)}}function qd(){const t=de({key:"north-pool-steel",uniforms:{uCourtSkyGain:Ee.uSkyGain,uCourtSun:Ee.uSunIntensity},surface:`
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
#include <lights_fragment_end>`)},t}function _d(t,o,e=t.steel){const n=new hs;n.name="pool-gardens";const c=[];for(const f of o)Td(n,f,t);const s=[],a=[],h=f=>f.id==="north"?a:s,u=(f,i,w=.022)=>{const b=new Pn(i.map(z=>new lt(...z))),x=new Vn(b,i.length*7,w,10,!1);return f.push(x),x},g=(f,i,w)=>{if(f===a){const b=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];f.push(new Qr(b.map(([x,z])=>new lo(x,z)),24).translate(i,0,w));return}f.push(new Fo(.055,.07,.028,16).translate(i,.014,w))};function m(f,i,w,b){const[x,z]=b,y=w[0]-i[0],S=w[1]-i[1],M=Math.hypot(y,S);let k=[];for(const I of[-1,1]){const[T,_]=I<0?i:w,P=x+y*I/2,G=z+S*I/2;g(f,T,_);const E=u(f,[[T,0,_],[T,.59,_],[(T+P)/2,.79,(_+G)/2],[P,.56,G],[P,-.96,G]]);f===a&&I<0&&(k=E.parameters.path.getSpacedPoints(E.parameters.tubularSegments)),c.push({x:T,z:_,r:.09})}const A=f===a?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const I of A){let T=x,_=z;if(f===a){const P=k.findIndex(R=>R.y<=I),G=k[P-1],E=k[P],L=G.clone().lerp(E,(I-G.y)/(E.y-G.y));T=L.x+y/2,_=L.z+S/2}f.push(new Xo(M,.028,.1).rotateY(-Math.atan2(S,y)).translate(T,I,_))}}for(const f of o)for(const i of f.ladders??[])m(h(f),...i);for(const f of o){const{steps:i}=f;if(!i)continue;const{start:[w,b],forward:[x,z]}=i;for(const y of[-.35,.35]){const S=(k,A)=>[w+k*x-y*z,A,b+k*z+y*x],M=S(-.35,0);g(h(f),M[0],M[2]),u(h(f),[M,S(-.35,.68),S(-.21,.86),S(.12,.8),S(.95,.39),S(1.11,.21),S(1.11,-.74)]),c.push({x:M[0],z:M[2],r:.08})}}for(const[f,i]of o.flatMap(w=>w.showers??[]))g(s,f,i),u(s,[[f,0,i],[f,1.8,i],[f-.03,1.99,i],[f-.19,2.13,i],[f-.33,2.13,i],[f-.36,2.09,i]],.024),s.push(new Fo(.031,.068,.046,20).translate(f-.36,2.07,i)),s.push(new Fo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(f-.041,1.04,i)),c.push({x:f,z:i,r:.07});const p=[],l=[];for(const[f,i]of o.flatMap(w=>w.covers??[]))p.push(new Fo(.14,.14,.008,48).translate(f,.004,i)),l.push(new Fo(.012,.012,.003,12).translate(f+.08,.009,i));for(const[f,i]of o.flatMap(w=>w.drains??[])){const w=new Ae;w.box(f-.19,0,i-.19,f+.19,.006,i+.19),p.push(w.build()),l.push(new Fo(.15,.15,.006,48).translate(f,.009,i));for(const b of[.054,.079,.104,.129])s.push(new yn(b,.004,6,48).rotateX(Math.PI/2).translate(f,.013,i));for(let b=0;b<4;b++)s.push(new Xo(.27,.005,.008).rotateY(b*Math.PI/4).translate(f,.014,i));s.push(new Fo(.042,.042,.01,24).translate(f,.015,i))}for(const[f,i]of[[p,t.coping],[l,t.ironBlack]]){if(!f.length)continue;const w=new _e(Hs(f),i);w.receiveShadow=!0,n.add(w)}const r=[],d=[];for(const f of o)for(const[i,w]of f.rings??[]){const{centre:b}=f,x=h(f),z=Math.atan2(b[0]-i,b[1]-w);g(x,i,w),x.push(new Fo(.025,.031,1.23,12).translate(i,.615,w));const y=S=>S.translate(0,0,.104).rotateY(z).translate(i,.92,w);x.push(new Xo(.042,.04,.21).rotateY(z).translate(i+.08*Math.sin(z),1.135,w+.08*Math.cos(z))),r.push(y(new yn(.287,.064,14,56)));for(let S=0;S<4;S++)d.push(y(new yn(.287,.066,14,6,.32).rotateZ(S*Math.PI/2-.16))),d.push(y(new yn(.351,.006,6,16,Math.PI/2).rotateZ(S*Math.PI/2)));c.push({x:i,z:w,r:.13})}for(const[f,i]of[[s,t.steel],[a,e],[r,t.lifeRing],[d,t.lifeRingWhite]]){if(!f.length)continue;const w=new _e(Hs(f),i);w.castShadow=w.receiveShadow=!0,n.add(w)}return{group:n,obstacles:c}}function Gd(t){const o=qd(),{group:e,obstacles:n}=_d(t,[C1,Nc],o);Dd({group:e,obstacles:n},t,o);const c=new Ae;c.box(-.535,0,-.435,.535,.046,.435),c.box(-.55,.046,-.45,.55,.51,.402),c.box(-.55,.046,.402,.55,.14,.45),c.box(-.55,.482,.402,.55,.51,.45);for(const m of[-.55,.48])c.box(m,.14,.402,m+.07,.482,.45);c.box(-.575,.51,-.475,.575,.555,.475),c.box(-.56,.555,-.46,.56,.57,.46);const s=Math.cos(.42),a=Math.sin(.42);for(let m=0;m<9;m++){const p=.159+.038*m,l=f=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([i,w])=>[f,p+s*i-a*w,.4275+a*i+s*w]),r=l(-.481),d=l(.481);for(let f=0;f<4;f++){const i=(f+1)%4;c.quad(r[f],d[f],d[i],r[i])}}const h=de({key:"north-pump",uniforms:{uApronSun:Ee.uSunIntensity},surface:`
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
}`}),u=h.onBeforeCompile;h.onBeforeCompile=function(m,p){u.call(this,m,p),m.fragmentShader=m.fragmentShader.replace("#include <lights_fragment_end>",`
    {
      vec3 n = inverseTransformDirection(geometryNormal,viewMatrix);
      float coverage = mix(.73,.45,smoothstep(.04,.57,vPWorld.y));
      float lower = .5*(1.-n.y)*coverage;
      vec3 incident = vec3(2.45,2.55,2.75)+.64*uSunColor*uApronSun*max(0.,uSunDir.y);
      vec3 stone = vec3(.81,.73,.60)*incident;
      iblIrradiance += uBounce*lower*max(vec3(0.),stone-.6*uGroundBounce);
    }
    #include <lights_fragment_end>`)};const g=new _e(c.build(),h);return g.position.set(-171.28,0,19.6),g.rotation.y=ie.degToRad(40.1),g.castShadow=g.receiveShadow=!0,e.add(g),n.push({x:-171.28,z:19.6,r:.72}),{group:e,obstacles:n}}function Dd(t,o,e){const n=[],c=[],s=(r,d,f,i=0)=>new Fo(r,r,f-d,16).translate(0,(d+f)/2,i);n.push(s(.085,0,.018),s(.024,.015,2.02),s(.032,1.04,1.12),s(.024,1.97,2.02,.38));const a=new yn(.19,.024,10,28,Math.PI);n.push(a.rotateY(Math.PI/2).translate(0,2.02,.19),new Fo(.026,.058,.08,20).translate(0,1.94,.38),new Fo(.018,.018,.07,12).rotateX(Math.PI/2).translate(0,1.08,.05),new Fo(.012,.012,.12,10).rotateX(Math.PI/2).translate(0,.36,.07),s(.011,.31,.36,.13)),c.push(s(.052,1.895,1.901,.38));const h=new hs;for(const[r,d]of[[n,e],[c,o.ironBlack]]){const f=new _e(Hs(r),d);f.castShadow=f.receiveShadow=!0,h.add(f)}for(const r of Ho.showers.filter(d=>d.id.startsWith("np-shower-north-"))){const[d,f]=r.at,i=h.clone();i.name=r.id,i.position.set(d,0,f),i.rotation.y=ie.degToRad(r.turn),t.group.add(i),t.obstacles.push({x:d,z:f,r:.085})}const u=Ho.hatches.find(r=>r.id==="np-east-deck-hatch"),[g,m]=u.size,p=de({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = (uv-.5)*vec2(${g},${m});
  vec2 edge = vec2(${g},${m})*.5-abs(q);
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
}`}),l=new _e(new Jr(g,m).rotateX(-Math.PI/2),p);l.name=u.id,l.rotation.y=ie.degToRad(u.turn),l.position.set(u.at[0],0,u.at[1]),l.receiveShadow=!0,t.group.add(l)}function Wd(t,o,e=!1){const c=Math.max(96,Math.round(512/o*.22)),s=document.createElement("canvas");s.width=512,s.height=c;const a=s.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,c);const h=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let g=1;g<h;g++)a.beginPath(),a.moveTo(g/h*512,0),a.lineTo(g/h*512,c),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=c*.06,a.strokeRect(c*.07,c*.07,512-c*.14,c-c*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(c*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,512/2,c*.54,512*.86),t==="CALLE ELENA 18 36"){a.clearRect(0,0,512,c);let g=0;for(const m of t.split(" ")){const p=m.length*34;a.fillStyle="#14181e",a.fillRect(g,15,p,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(m,g+p/2,50,p-6),g+=p+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const g=512/t.length;a.clearRect(0,0,512,c),a.font="bold "+Math.round(c*.81)+"px Georgia, serif",[...t].forEach((m,p)=>{m!==" "&&(a.fillStyle="#181923",a.fillRect(p*g+1,0,g-2,c),a.fillStyle="#fffced",a.fillText(m,(p+.5)*g,c*.54,g-5))})}const u=new j1(s);return u.colorSpace=Wc,u.anisotropy=4,u}function bn(t,o=18){return new Qr(t.map(([e,n])=>new lo(e,n)),o)}function Ld(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Ae,e=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),c=o.vertex([0,.009,0],[0,1,0],0,0);let s=[];for(const[u,g,m]of t){const p=m*Math.PI/180,l=Array.from({length:e},(r,d)=>{const f=2*Math.PI*d/e,i=Math.cos(f),w=Math.sin(f),b=i*u/1e3,x=w*u/1e3;return o.vertex([b,g/1e3,x],[i*Math.sin(p),Math.cos(p),w*Math.sin(p)],b,x)});for(let r=0;r<e;r++){const d=(r+1)%e;s.length?(o.tri(s[r],l[r],l[d]),o.tri(s[r],l[d],s[d])):o.tri(n,l[r],l[d])}s=l}for(let u=0;u<e;u++)o.tri(c,s[(u+1)%e],s[u]);const a=de({key:"elena-lawn-cover",surface:`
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
}`}),h=new _e(o.build(),a);return h.name="elena-lawn-cover",h.position.set(-154.68,.098,61.42),h.receiveShadow=!0,h}function jd(t,o){const e=(m,p,l=t.painted)=>{const r=Ho.furniture.find(f=>f.id===m),d=new _e(p.build(),l);d.name=m+(l===t.painted?"":"-canopy"),d.rotation.y=(r.turn??0)*Math.PI/180,d.position.set(r.at[0],e1,r.at[1]),d.castShadow=d.receiveShadow=!0,o.add(d)};function n(m,p,l,r,d=!1){const f=l+r*.21;for(const i of[p-.21,p+.21]){for(const w of[f,l-r*.21])m.box(i-.015,0,w-.015,i+.015,w===f?.85:d?.62:.42,w+.015);d&&m.box(i-.02,.62,l-.23,i+.02,.66,l+.23)}m.box(p-.23,.42,l-.23,p+.23,.46,l+.23);for(let i=0;i<4;i++){const w=.515+.097*i;m.box(p-.225,w,f-.016,p+.225,w+.072,f+.016)}}const c=new Ae,s=new Ae;c.box(-.9,.725,-.45,.9,.755,.45);for(const m of[-1,1]){for(const p of[-.84,.84])c.box(p-.02,0,m*.39-.02,p+.02,.725,m*.39+.02);for(const p of[-.55,0,.55])n(c,p,m*.75,m)}n(s,0,0,1,!0),e("np-patio-dining-a",c),e("np-patio-armchair",s);const a=new Ae,h=new Ae;a.box(-.21,0,-.21,.21,.08,.21),a.box(-.023,.08,-.023,.023,2.76,.023),a.box(-.045,2.76,-.045,.045,2.81,.045);const u=.79;for(let m=0;m<4;m++){const p=m*Math.PI/2,l=Math.cos(p),r=Math.sin(p),d=(f,i,w)=>[f*l-w*r,i,f*r+w*l];h.quad(d(-u,2.33,u),d(u,2.33,u),d(.03,2.77,.03),d(-.03,2.77,.03)),h.quad(d(-u,2.24,u),d(u,2.24,u),d(u,2.33,u),d(-u,2.33,u))}e("np-patio-parasol",a);const g=de({key:"np-patio-canvas",params:{side:ts},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});e("np-patio-parasol",h,g)}function Rd(t,o){const e=new Ae,n=new Ae,c=new Ae,[s,a]=m1.table;for(const f of[-1,1]){const i=s+f*.375,w=a+f*.84;for(const b of[-1,1]){const x=a+b*.84;e.box(i-.023,0,x-.023,i+.023,.725,x+.023)}e.box(i-.016,.667,a-.817,i+.016,.725,a+.817),e.box(s-.352,.667,w-.016,s+.352,.725,w+.016)}e.seed=1;for(let f=0;f<8;f++){const i=s-.43+f*.108;e.box(i,.725,a-.9,i+.104,.755,a+.9)}for(const f of[-1,1])for(const i of[-.6,0,.6]){const w=s-.73*f,b=a+i;e.seed=0;for(const z of[-1,1]){const y=b+z*.23;for(const M of[-1,1]){const k=w+M*.2;e.box(k-.0125,0,y-.0125,k+.0125,.62,y+.0125)}e.box(w-.245,.62,y-.017,w+.24,.647,y+.017);const S=(M,k,A)=>[w-f*(.2+.19*(k-.43))+M,k,y+A];for(const M of[-1,1]){const k=M*.012;e.quad(S(k,.45,-k),S(k,.91,-k),S(k,.91,k),S(k,.45,k)),e.quad(S(k,.45,k),S(k,.91,k),S(-k,.91,k),S(-k,.45,k))}e.quad(S(-.012,.91,-.012),S(-.012,.91,.012),S(.012,.91,.012),S(.012,.91,-.012))}e.seed=2,e.box(w-.22,.425,b-.23,w+.22,.45,b+.23);const x=(z,y)=>[w-f*(.2+.19*(y-.43)+.028*(1-z*z)*Math.min(1,(y-.45)/.08)),y,b+.22*z*f];for(let z=0;z<6;z++){const y=z/3-1,S=(z+1)/3-1;e.quad(x(y,.45),x(S,.45),x(S,.53),x(y,.53)),e.quad(x(y,.53),x(S,.53),x(S,.905),x(y,.905))}}function h(f,i,w){e.seed=1,e.box(f-.215,0,i-.215,f+.215,.087,i+.215),e.box(f-.201,.087,i-.201,f+.201,.103,i+.201),n.box(f-.021,.103,i-.021,f+.021,2.12,i+.021),e.seed=w?3:2;const b=w?[[.79,.17],[1.25,.143],[1.51,.083],[1.56,.083],[1.59,.091],[2.15,.052],[2.24,.025],[2.26,.004]]:[[.122,.158],[.28,.152],[1.12,.131],[1.9,.11],[1.93,.103],[1.95,.103],[1.97,.111],[2.43,.096],[2.48,.072],[2.5,.004]],x=(S,M)=>{const[k,A]=b[M],I=S*Math.PI/12,T=I+.13*k,_=A*(1-.068*Math.cos(8*I)+.035*Math.sin(3*I+2*k));return[f+_*Math.cos(T),k+(M===0?.016*Math.cos(8*I):0),i+_*Math.sin(T)]},z=S=>[f+.015*Math.cos(S*Math.PI/12),.17+b[0][0],i+.015*Math.sin(S*Math.PI/12)];for(let S=0;S<24;S++){for(let M=1;M<b.length;M++)e.quad(x(S,M-1),x(S,M),x(S+1,M),x(S+1,M-1));e.quad(x(S,0),x(S+1,0),z(S+1),z(S))}const y=Array.from({length:24},(S,M)=>x(M,b.length-1));e.horizontal(y.map(([S,,M])=>[S,M]),y[0][1])}h(...m1.shade,!1),h(...m1.grey,!0);const[u,g]=m1.fire,m=[[.127,.165],[.194,.233],[.215,.309],[.217,.413],[.194,.495],[.127,.578],[.098,.693],[.096,.816],[.112,.828],[.112,.853],[.078,.853],[.078,.781]],p=(f,i,w)=>[u+i*Math.cos(f*Math.PI/16),w,g+i*Math.sin(f*Math.PI/16)];for(let f=-16;f<16;f++){for(let i=1;i<m.length;i++){const[w,b]=m[i-1],[x,z]=m[i],y=f>=-3&&f<3&&i>=3&&i<=4,S=y?n:c,M=y?.134:w,k=y?.134:x;S.quad(p(f,M,b),p(f,k,z),p(f+1,k,z),p(f+1,M,b)),y&&(i===3&&c.quad(p(f,M,b),p(f+1,M,b),p(f+1,w,b),p(f,w,b)),i===4&&c.quad(p(f,x,z),p(f+1,x,z),p(f+1,k,z),p(f,k,z)),f===-3&&c.quad(p(f,w,b),p(f,x,z),p(f,k,z),p(f,M,b)),f===2&&c.quad(p(f+1,M,b),p(f+1,k,z),p(f+1,x,z),p(f+1,w,b)))}n.quad(p(f,.191,.216),p(f,.191,.229),p(f+1,.191,.229),p(f+1,.191,.216))}const l=f=>Array.from({length:32},(i,w)=>{const[b,,x]=p(w,f,0);return[b,x]});n.horizontal(l(.078),.781),c.horizontal(l(.127),.165,!1);for(const f of[0,11,-11]){const[i,,w]=p(f,.17,0);n.box(i-.014,0,w-.014,i+.014,.222,w+.014)}const r=de({key:"station-patio-furniture",params:{side:ts},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  float fibres=(vnoise(wp*240.)-.5)*(1.-smoothstep(.003,.015,pfwidth(uv)));
  vec3 tint = vPSeed<.5 ? vec3(.78,.755,.69) : vPSeed<1.5 ? vec3(.50,.447,.376)
              : vPSeed<2.5 ? vec3(.77,.728,.63) : vec3(.174,.188,.19);
  s.albedo=tint*(.89+.18*fbm3(wp*18.)+.08*fibres);
  s.rough=vPSeed<.5 ? .44 : .86;
  s.height=fibres*.00029;
  return s;
}`}),d=(f,i,w)=>{const b=new _e(i.build(),w);b.name=f,b.rotation.y=-Math.atan2(W0.az,W0.ax),b.position.set(W0.ox,Ws,W0.oz),b.castShadow=b.receiveShadow=!0,o.add(b)};d("station-patio-dining",e,r),d("station-chiminea",c,t.pot),d("station-iron",n,t.ironBlack)}function Cd(t,o,e){const[n,c]=ft(W0,-8.34,1.78),[s,a]=ft(W0,-5.98,-1.43);e.push({x:n,z:c,r:.265},{x:s,z:a,r:.12});const h=(p,l,r)=>{const d=new _e(l,r);d.name=p,d.castShadow=d.receiveShadow=!0,o.add(d)},u=[];for(let p=0;p<24;p++){const l=p%12<2,r=l?-.016:.155,d=(p-1.5)*Math.PI/12;u.push(new Xo(l?.051:.03,.737-r,.047).translate(l?.234:.224,(.737+r)/2,0).rotateY(-Math.atan2(W0.az,W0.ax)-d))}h("elena-bin-staves",Hs(u).translate(n,0,c),t.timberBench);const g=bn([[0,.16],[.207,.16],[.212,.165],[.212,.736],[.202,.736],[.202,.185],[0,.185]],32).translate(n,0,c);h("elena-bin-rim",bn([[.202,.727],[.222,.727],[.222,.736],[.243,.736],[.245,.75],[.241,.759],[.195,.759],[.19,.754],[.19,.73],[.202,.727]],32).translate(n,0,c),t.steel);const m=bn([[0,-.015],[.12,-.015],[.12,.028],[.116,.036],[.102,.036],[.102,.056],[.093,.062],[.087,.072],[.087,.291],[.09,.294],[.09,.308],[0,.308]],24).translate(s,0,a);h("elena-bin-liner-and-light-base",Hs([g,m]),t.ironBlack),h("elena-lawn-light",bn([[.083,.307],[.083,.375],[.081,.38],[.081,.47],[.079,.49],[.07,.505],[.052,.517],[.027,.525],[0,.527]],24).translate(s,0,a),t1(null,new P0(.86,.735,.49),"elena-lawn-diffuser"))}function Fd(t,o){const e=new hs;e.name="props";const n=[],c=[];for(const x of o.signs){const z=x.h??(x.text.length<=3?.18:.22),y=new Jr(x.w,z),S=t1(Wd(x.text,x.w,x.darkTiles),new P0(.8,.8,.76),"sign-"+x.text.replace(/\s/g,"")),M=new _e(y,S);M.position.set(x.x+x.nx*.012,x.y,x.z+x.nz*.012),M.lookAt(x.x+x.nx,x.y,x.z+x.nz),e.add(M)}const s=bn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=bn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=bn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),u=bn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),g=[[0,0],[.17,0],[.18,.023],[.185,.07],[.236,.36],[.237,.368],[.25,.372],[.257,.448],[.258,.453],[.27,.456],[.272,.475],[.268,.486],[.249,.486],[.232,.436],[0,.436]],m=bn(g,32),p=m.getIndex().array,l=(g.length-1)*6,r=[],d=[];for(let x=0;x<p.length;x+=l){const z=x+l;r.push(...p.subarray(x,z-6)),d.push(...p.subarray(z-6,z))}m.setIndex(r.concat(d)),m.clearGroups(),m.addGroup(0,r.length,0),m.addGroup(r.length,d.length,1);const f=de({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${U0.toFixed(4)};
      vec2 delta = wp.xz - vec2(${E0.ox},${E0.oz});
      float across = dot(delta, vec2(${E0.cx},${E0.cz}));
      float grain = vnoise(wp * 135.);
      float patchiness = fbm3(wp * vec3(16.,23.,16.)) + .17*(grain-.5);
      // IMG_2520/2690 show the same broken curl of pale deposits and a
      // detached fleck. Provisional extents in metres on the south pot.
      float lime = 0.;
      if(across < 0.){
        float front = 8.25 - dot(delta, vec2(${E0.ax},${E0.az}));
        vec2 p = vec2(across + 1., height);
        float ring = abs(length((p - vec2(.008,.217)) * vec2(.71,1.)) - .058);
        float crust = .19*(1. - smoothstep(.012,.059,ring));
        crust += .18*(1. - smoothstep(.015,.092,length(p - vec2(.106,.277))));
        crust += .35*(1. - smoothstep(.009,.028,length(p - vec2(.12,.412))));
        crust += .17*(1. - smoothstep(.083,.139,height));
        lime = smoothstep(.56,.72,patchiness + crust*smoothstep(.015,.15,front))
             * smoothstep(.041,.066,height) * (1. - smoothstep(.43,.47,height));
      }
      vec3 clay = vec3(.142,.038,.017) * (.64 + .52*patchiness + .19*grain);
      float collar = smoothstep(.361,.38,height) - smoothstep(.383,.396,height);
      float bead = smoothstep(.448,.466,height) - smoothstep(.47,.482,height);
      float shade = .61 + .39*smoothstep(.022,.11,height);
      shade *= (1. - .32*collar) * (1. - .41*bead) * (1. - .22*smoothstep(.39,.49,height));
      s.albedo = mix(clay * (across < 0. ? .60 : .79), vec3(.31,.237,.166), lime) * shade;
      s.rough = .87;
      s.height = grain*.0007 + lime*.0013;
      return s;
    }`}),i=(x,z,y,S,M="none",k=!1,A=0)=>{const I=A?new _e(m,[f,t.soil]):new _e(k?h:S?s:a,k?t.ceramicBlue:t.pot);A&&!S&&I.scale.set(.66,.64,.66),I.position.set(x,z+(A?.012*(S?1:.7):.03),y);const T=new _e(u,A?f:t.pot);T.position.set(x,z,y),T.scale.setScalar(S?1:.7),T.receiveShadow=!0,e.add(T),I.rotation.y=x*3.1,I.castShadow=!0,I.receiveShadow=!0,e.add(I);const _=S?.5:k?.55:.31;n.push({x,y:z+_+(A&&S?.47-A*.055:S?.45:.26),z:y,r:A&&S?.46:S?.48:.28,n:S?520:180,flower:M,hall:!!A}),c.push({x,z:y,r:S?.38:.25})};for(const x of[-1,1]){const[z,y]=ft(E0,8.25,x);i(z,U0,y,!0,"none",!1,x)}const w=new Ae,b=new Ae;for(const[x,z]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[y,S]=ft(E0,x,z),M=(k,A,I,T,_,P,G)=>{const[E,L]=ft(E0,x+A,z+I);k.obox(E,L,E0.ax,E0.az,T,_,U0+P,U0+G)};M(w,0,0,.677,.395,0,.255),M(b,0,0,.636,.357,.255,.292);for(const k of[-1,1])M(w,k*.33,0,.04,.42,.255,.314),M(w,0,k*.19,.62,.04,.255,.314);c.push({x:y,z:S,r:.25}),n.push({x:y,y:U0+.57,z:S,r:.28,n:180,flower:"none",hall:!0});for(let k=0;k<3;k++){const[A,I]=ft(E0,x+.24*k,z);n.push({x:A,y:U0+.81+k*.23+(z>0?.12:0),z:I,r:.34+.03*k,n:235,hall:!0})}}for(const x of[new _e(w.build(),t.painted),new _e(b.build(),t.soil)])x.castShadow=x.receiveShadow=!0,x.name="elena-hedge-bed",e.add(x);for(const[x,z,y]of[[1.78,-eo+.35,!0],[1.68,eo-.35,!0],[5.6,-eo+.3,!1]]){const[S,M]=ft(yo,x,z);i(S,Ce,M,y,"none",!y)}for(const x of[-1,1]){const[z,y]=ft(uo,bs-1.72,x*.86);i(z,Ce,y,!1,"red")}i(-150.6,0,46.7,!1,"red"),n.push({x:-158.6,y:.57,z:26.6,n:180,r:.28,flower:"red",retired:!0}),i(-146,0,47.6,!1,"red");{const x=new Ae,[z,y]=ft(yo,5.75,eo-.28),S=yo.ax,M=yo.az;for(let A=-2;A<=2;A++)x.obox(z+yo.cx*A*.082,y+yo.cz*A*.082,S,M,1.5,.074,.42,.46);for(const A of[.55,.67,.79])x.obox(z+yo.cx*.17,y+yo.cz*.17,S,M,1.5,.045,A,A+.105);for(const A of[-.65,.65])x.obox(z+S*A,y+M*A,S,M,.06,.4,0,.42),x.obox(z+S*A+yo.cx*.17,y+M*A+yo.cz*.17,S,M,.05,.05,.42,.9);const k=new _e(x.build().translate(0,Ce,0),t.timberBench);k.castShadow=!0,k.receiveShadow=!0,e.add(k),c.push({x:z+S*.5,z:y+M*.5,r:.35},{x:z-S*.5,z:y-M*.5,r:.35})}return jd(t,e),Rd(t,e),Cd(t,e,c),e.add(Ld()),{group:e,balls:n,obstacles:c}}const Nd=`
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
}`,Bd=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Vd(t){const o=new hs;o.name="motes";const e=[];for(const c of t){const s=new Float32Array(c.n*3),a=new Float32Array(c.n*4);for(let d=0;d<c.n;d++)a[d*4]=Math.random(),a[d*4+1]=Math.random(),a[d*4+2]=Math.random(),a[d*4+3]=Math.random();const h=new No;h.setAttribute("position",new Pr(s,3)),h.setAttribute("aSeed",new Pr(a,4));const u=c.a1-c.a0,g=c.c1-c.c0,m=new Kr({vertexShader:Nd,fragmentShader:Bd,uniforms:{uTime:Ee.uTime,uSunColor:Ee.uSunColor,tShadow:{value:null},uShadowMat:{value:new vo},uBoxMin:{value:new lt(0,c.y0,0)},uBoxSize:{value:new lt(u,c.y1-c.y0,g)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:r3,depthWrite:!1,transparent:!0}),p=new i3(h,m);p.frustumCulled=!1;const[l,r]=ft(c.f,c.a0,c.c0);p.matrixAutoUpdate=!1,p.matrix.makeBasis(new lt(c.f.ax,0,c.f.az),new lt(0,1,0),new lt(c.f.cx,0,c.f.cz)),p.matrix.setPosition(l,0,r),p.renderOrder=20,o.add(p),e.push(m)}return{group:o,bind:(c,s)=>{const a=c.shadow.map;for(const h of e)h.uniforms.tShadow.value=a?a.texture:null,h.uniforms.uShadowMat.value.copy(c.shadow.matrix),h.uniforms.uPx.value=s,h.uniforms.uBias.value=Math.abs(c.shadow.bias)*1.5+3e-4,h.visible=!!a}}}async function $d(t,o,e){const n=new hs;n.name="world";const c=Id(),s=()=>new Promise(D=>setTimeout(D,0));o(.05,"Laying the terracotta");const a=sh(Mh(Sh)),h=new _e(Lf(tl),a);h.receiveShadow=!0,h.name="ground",n.add(h);{const D=new No,j=[[1,ws,-se,.12],[wo.level.rampLength,ws,.12,se],[ws,ho.a1,-ho.hw,ho.hw],[Wo.a0,Wo.a1+.3,-1.7,Wo.hw]],C=[],F=[];for(const[at,X,nt,mt]of j){const Dt=C.length/3;for(const[$t,Ct]of[[at,nt],[X,nt],[X,mt],[at,mt]]){const[Jt,f0]=ft(E0,$t,Ct);C.push(Jt,U0,f0)}F.push(Dt,Dt+2,Dt+1,Dt,Dt+3,Dt+2)}if(D.setAttribute("position",new Ze(C,3)),D.setAttribute("normal",new Ze(C.map((at,X)=>X%3===1?1:0),3)),D.setAttribute("uv",new Ze(new Array(C.length/3*2).fill(0),2)),D.setIndex(F),D.computeVertexNormals(),D.getAttribute("normal").getY(0)<0){for(let at=0;at<F.length;at+=3)[F[at+1],F[at+2]]=[F[at+2],F[at+1]];D.setIndex(F),D.computeVertexNormals()}const J=new _e(D,a);J.receiveShadow=!0,n.add(J)}await s();const u=new Ae,g=(D,j,C,F,K,J,at=J)=>{const X=(nt,mt,Dt)=>{const[$t,Ct]=ft(D,nt,mt);return[$t,Dt,Ct]};u.quad(X(j,F,J),X(j,K,J),X(C,K,at),X(C,F,at))},m=-1.075;g(we,0,Jo,m,.02,0,Ce);const[p,l]=ft(we,0,m),[r,d]=ft(we,Jo,m),f=[-we.cx,0,-we.cz];u.tri(u.vertex([p,0,l],f,0,0),u.vertex([r,Ce,d],f,Jo,Ce),u.vertex([r,0,d],f,Jo,0)),as.forEach((D,j)=>g(we,D,as[j+1]??Jo,.02,.78,Ce*(j+1)/as.length)),n.add(Vf(c,a)),n.add(jf(c)),n.add(Wf(c,a)),n.add(Ff(c,e.foliageDensity)),g(we,Jo,z2,-1.12,1.12,Ce);const i=(D,j=!1)=>{const C=at=>O0(we,...ft(yo,at,D))[1],F=j?ns:(-1.12-C(0))/(C(1)-C(0)),[K,J]=ft(yo,F,D);return[K,Ce+(j?.001:0),J]};u.quad(i(-eo),i(eo),i(eo,!0),i(-eo,!0)),g(Es,0,$e.end,-.64,$e.across[0],0,.5),$e.risers.forEach((D,j)=>g(Es,D+Qn,$e.risers[j+1]??$e.end,$e.across[0],$e.across[1],.5*(j+1)/$e.risers.length)),n.add($f(c));const w=Ds.find(D=>D.id==="miguel-inner");for(let D=1;D<w.pts.length;D++){const[j,C]=w.pts[D-1],[F,K]=w.pts[D],J=We([j,C],[F-j,K-C]);g(J,-.07,Math.hypot(F-j,K-C)+.07,-1.15,1.15,Ce+5e-4*D)}const b=(D,j)=>{const[C,F]=ft(uo,-.35,D);if(j)return[C,Ce+.002,F];const J=(-1.5-O0(qo,C,F)[1])/(uo.ax*qo.cx+uo.az*qo.cz);return[C+uo.ax*J,Ce,F+uo.az*J]};u.quad(b(-1.27,!0),b(1.27,!0),b(1.27,!1),b(-1.27,!1)),F2.draw(u);const x=new _e(u.build(),a);x.receiveShadow=!0,x.name="cervantes-upper-lane",n.add(x),o(.2,"Raising the walls");const z=Ed(c);z.signs.push(...$3),n.add(z.group),n.add(bh(c,e.foliageDensity,!1)),await s(),o(.45,"Filling the pools");const y=Gd(c);n.add(y.group);const S=Fd(c,z);n.add(S.group),await s();const M=[...y.obstacles,...S.obstacles],k=(D,j)=>{if(Vh(D,j))return!1;const[C,F]=O0(E0,D,j);if(Nh(C,F)||C>=ho.a1-.34&&C<=Wo.a1&&Math.abs(F)<Wo.hw)return!1;const K=C>ws-.55?1.15:se;let J=C>=-1.38&&C<ho.a1-.34&&Math.abs(F)<K-.22;if(Gr(C,F,.22)&&(J=!0),C>=0&&C<ho.a1&&Math.abs(F)<se&&!J)return!1;for(const H0 of Ds){const m0=Nn(H0,D,j);m0.d<=H0.hw-.05&&m0.s>=H0.walk[0]&&m0.s<=H0.walk[1]&&(J=!0)}if(!J)for(const H0 of ss)vs(H0,D,j,-.22)&&(J=!0);!J&&D<-161&&j<30&&fo(D,j,al)&&(J=!0),!J&&D>Le.x0+.25&&D<Le.x1&&j>Le.z0+.25&&j<Le.z1-.25&&(J=!0),!J&&D>-137.65&&D<-119.7&&j>85.8&&j<99.3&&(J=yc(D,j)||D>-137.58+Math.max(0,j-89.43)*.45&&D<-121&&j>86.3&&j<98);const[at,X]=O0(F1,D,j);at>=-.56&&at<Zn-.22&&Math.abs(X)<.31&&(J=!0);const[nt,mt]=O0(Es,D,j);if(nt>=0&&nt<$e.end&&(mt<-.6||mt>$e.across[1])&&Math.abs(mt)<1.4||nt>2.4&&nt<3.7&&Math.abs(mt)>.61&&Math.abs(mt)<1.4||(J=W3(D,j)||D5(D,j)||Ti(D,j)||(F3(D,j)??J),y3(D,j)||!J&&!x3(D,j))||D<-181&&j>9&&j<25.3&&(fo(D,j,$i)||ys(D,j,$i)<.25)||j>89&&j<101&&D<-134&&D>-140&&(fo(D,j,Fr)||ys(D,j,Fr)<.22))return!1;const[Dt,$t]=O0(uo,D,j);if(Dt>bs-1.39&&Dt<bs-.78&&Math.abs($t)>.8&&Math.abs($t)<1.8||Dt>-.78&&Dt<.1&&Math.abs($t)>.63&&Math.abs($t)<1.9)return!1;const[Ct,Jt]=O0(W0,D,j);if(_h(D,j)||Fh(Ct,Jt)||Ct>-1&&Ct<.4&&Math.abs(Jt)>.51&&Math.abs(Jt)<3.9)return!1;const[f0,r0]=O0(yo,D,j);if(Math.abs(f0-ns+.15)<.36&&Math.abs(r0)>.9&&Math.abs(r0)<eo+.3||f0>_s-.48&&f0<_s+.15&&Math.abs(r0)>1.14&&Math.abs(r0)<1.94||N5(D,j,.38)||F5(D,j,.38))return!1;for(const H0 of M)if(Math.hypot(D-H0.x,j-H0.z)<H0.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const A=Qf(c,z,e.foliageDensity,(D,j,C)=>Nr(D,j,C),S.balls);n.add(A.group);const I=kh(A.group,c,e.foliageDensity);for(const D of A.obstacles)M.push(D);await s();const T=[];for(const D of z.lanterns.filter(j=>j.hanging)){const j=new l3(16761993,1.3,6.5,2);j.position.set(D.x,D.y-.9,D.z),j.castShadow=!1,n.add(j),T.push(j)}const _=[];{const[D,j]=ft(E0,ws/2,0);_.push([D,j,E0.ax,E0.az,ws/2,se,an,2.4]);const[C,F]=ft(yo,(ns+_s)/2,0),[K,J]=ft(uo,bs/2,0);_.push([K,J,uo.ax,uo.az,bs/2,1.27,Rs,1.5]),_.push([C,F,yo.ax,yo.az,(ns-_s)/2,eo,Rs,2.2])}Ha("covered passages",_.length,Ee.uCoverA.value.length),_.forEach((D,j)=>{Ee.uCoverA.value[j].set(D[0],D[1],D[2],D[3]),Ee.uCoverB.value[j].set(D[4],D[5],D[6],D[7])});const P=_.map(D=>({cx:D[0],cz:D[1],ax:D[2],az:D[3],halfLen:D[4]+1.2,halfWidth:D[5]+.2,height:D[6]+.2,density:.2}));{const D=ho.a0,j=Wo.a1,[C,F]=ft(E0,(D+j)/2,0);P.push({cx:C,cz:F,ax:E0.ax,az:E0.az,halfLen:(j-D)/2,halfWidth:ho.hw+.2,height:3.6,density:.18})}Ha("shaft air boxes",P.length,go.air);const G=(D,j)=>{for(const C of _){const F=D-C[0],K=j-C[1],J=F*C[2]+K*C[3],at=-F*C[3]+K*C[2];if(Math.abs(J)<C[4]&&Math.abs(at)<C[5]+.1)return Math.min(1,(C[4]-Math.abs(J))/2)}return 0},E=(D,j)=>{for(const K of J2.mats){const J=D-K.x,at=j-K.z,X=Math.cos(K.angle),nt=Math.sin(K.angle);if(Math.abs(X*J+nt*at)<K.along&&Math.abs(-nt*J+X*at)<K.across)return"pebble"}const[C,F]=O0(E0,D,j);if(Gr(C,F)&&Math.abs(F)>se)return"tile";if(C>0&&C<1.65&&F>.12&&F<se)return"rubber";for(const K of ss)if(vs(K,D,j)&&K.kind===2)return"glaze";if(Ti(D,j)&&I2(D,j)[0]>=.15)return"tile";if(yc(D,j)||j>85&&D>-139)return"deck";for(const K of Ds)if(Nn(K,D,j).d<K.hw&&K.kind===2)return"glaze";return"tile"},L=Vd([{f:E0,a0:.2,a1:ws,c0:-se+.05,c1:se-.05,y0:U0+.1,y1:an-.1,n:1400},{f:E0,a0:ws,a1:Wo.a1,c0:-1.7,c1:Wo.hw,y0:U0+.1,y1:3.3,n:1600}]);n.add(L.group),t.add(n),o(1,"Ready");const R=[...A.emitters,{x:Wr[0],z:Wr[1],kind:"pool"},{x:Dr[0],z:Dr[1],kind:"pool"}];return{group:n,sections:I,mats:c,arch:z,walkable:k,groundY:V2,surfaceAt:E,coverAt:G,airs:P,lights:T,emitters:R,motes:L}}const Ud=2.1,i2=3.8,Od=.75;class Hd{constructor(o){j0(this,"x",0);j0(this,"z",0);j0(this,"yaw",0);j0(this,"pitch",0);j0(this,"eye",1.62);j0(this,"y",0);j0(this,"vx",0);j0(this,"vz",0);j0(this,"phase",0);j0(this,"crouchT",0);j0(this,"yawVel",0);j0(this,"dip",0);j0(this,"lastGround",0);j0(this,"onStep",null);j0(this,"speed",0);this.env=o}teleport(o,e,n,c,s){this.x=o,this.z=e,this.yaw=n*Math.PI/180,this.pitch=c*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=s!==void 0?s-this.eye:this.lastGround}update(o,e,n){var S;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const c=e.crouch?1:0;this.crouchT+=(c-this.crouchT)*Math.min(1,o*8);const s=e.crouch?Od:e.run?i2:Ud,a=Math.sin(this.yaw),h=-Math.cos(this.yaw),u=Math.cos(this.yaw),g=Math.sin(this.yaw);let m=a*e.move.y+u*e.move.x,p=h*e.move.y+g*e.move.x;const l=Math.hypot(m,p);l>1&&(m/=l,p/=l);const r=m*s,d=p*s,f=l>.01?7:9;this.vx+=(r-this.vx)*Math.min(1,o*f),this.vz+=(d-this.vz)*Math.min(1,o*f);const i=this.x,w=this.z,b=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let M=0;M<b;M++){const k=this.vx*o/b,A=this.vz*o/b,I=this.x+k,T=this.z+A;this.env.walkable(I,T)?(this.x=I,this.z=T):this.env.walkable(I,this.z)?(this.x=I,this.vz*=.5):this.env.walkable(this.x,T)?(this.z=T,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const x=Math.hypot(this.x-i,this.z-w);this.speed=o>0?x/o:0;const z=this.env.groundY(this.x,this.z);Math.abs(z-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=z,this.y+=(z-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const y=this.phase;this.phase+=x*(e.run?2.15:2.6),Math.floor(y/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((S=this.onStep)==null||S.call(this,this.speed))}apply(o,e,n){const c=this.eye-(this.eye-1.05)*this.crouchT,s=e,a=Math.min(1,this.speed/i2),h=Math.abs(Math.sin(this.phase))*(.022+.03*a)*s*Math.min(1,this.speed/.6),u=Math.sin(this.phase)*.012*s*Math.min(1,this.speed/.6),g=Math.sin(n*1.6)*.004*s,m=Math.cos(this.yaw),p=Math.sin(this.yaw);o.position.set(this.x+m*u,this.y+c+h+g-this.dip*s,this.z+p*u),o.rotation.order="YXZ";const l=ie.clamp(-this.yawVel*.012,-.05,.05)*s+Math.sin(this.phase*.5)*.004*s*a;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*s,-this.yaw,l)}}function l2(t,o,e=!1){const n=Math.floor(t.sampleRate*o),c=t.createBuffer(2,n,t.sampleRate);for(let s=0;s<2;s++){const a=c.getChannelData(s);let h=0,u=0,g=0;for(let m=0;m<n;m++){const p=Math.random()*2-1;e?(h=.99765*h+p*.099,u=.963*u+p*.2965,g=.57*g+p*1.0526,a[m]=(h+u+g+p*.1848)*.18):a[m]=p}}return c}function h2(t,o,e){const n=Math.floor(t.sampleRate*o),c=t.createBuffer(2,n,t.sampleRate);for(let s=0;s<2;s++){const a=c.getChannelData(s);for(let h=0;h<n;h++){const u=h/t.sampleRate;a[h]=(Math.random()*2-1)*Math.pow(1-u/o,3)*.5}for(const h of e){const u=Math.floor((h+s*.0031)*t.sampleRate);u<n&&(a[u]+=.6*(1-h/o))}}return c}class Yd{constructor(o){j0(this,"ctx",null);j0(this,"master");j0(this,"dry");j0(this,"wetIn");j0(this,"wetOut");j0(this,"passageSend");j0(this,"courtSend");j0(this,"noise");j0(this,"pink");j0(this,"cicadas",[]);j0(this,"pools");j0(this,"poolGain");j0(this,"poolPanner");j0(this,"outside");j0(this,"nextSong",0);j0(this,"nextVoice",0);j0(this,"birds");j0(this,"whistle");j0(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=l2(e,3),this.pink=l2(e,6,!0);const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const c=e.createDynamicsCompressor();c.threshold.value=-18,c.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(n).connect(c).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const s=e.createConvolver();s.buffer=h2(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=h2(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(s).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,e,n,c=3,s=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=c,a.rolloffFactor=s,a.positionX.value=o,a.positionY.value=e,a.positionZ.value=n,a}beds(){const o=this.ctx;{const c=this.loop(this.pink,1),s=o.createBiquadFilter();s.type="bandpass",s.frequency.value=1400,s.Q.value=.4;const a=o.createGain();a.gain.value=.016;const h=o.createOscillator();h.frequency.value=.07;const u=o.createGain();u.gain.value=.009,h.connect(u).connect(a.gain),h.start(),c.connect(s).connect(a).connect(this.outside)}for(const[c,s,a]of[[-214,8.3,.67],[-75,11.8,.84]]){const h=o.createBiquadFilter();h.type="lowpass",h.frequency.value=750,h.Q.value=-3;const u=o.createGain();u.gain.value=.037;const g=o.createOscillator();g.frequency.value=1/s;const m=o.createGain();m.gain.value=.022,g.connect(m).connect(u.gain);const p=o.createGain();p.gain.value=420,g.connect(p).connect(h.frequency),g.start(),this.loop(this.pink,a).connect(h).connect(u).connect(this.panner(c,0,250,85,.35)).connect(this.outside)}const e=this.birds,n=[];for(const c of e)n.every(s=>Math.hypot(s.x-c.x,s.z-c.z)>12)&&n.push(c);for(const c of n.slice(0,7)){const s=this.loop(this.noise,1),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const h=o.createGain();h.gain.value=0;const u=o.createOscillator();u.type="square",u.frequency.value=55+Math.random()*60;const g=o.createGain();g.gain.value=.5,u.connect(g).connect(h.gain),u.start();const m=o.createGain();m.gain.value=0;const p=this.panner(c.x,3.5,c.z,2.5,1.4);s.connect(a).connect(h).connect(m).connect(p),p.connect(this.dry),p.connect(this.wetIn),this.cicadas.push({g:m,p,x:c.x,z:c.z})}{const c=this.loop(this.noise,.5),s=o.createBiquadFilter();s.type="bandpass",s.frequency.value=600,s.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const a=o.createOscillator();a.frequency.value=.6;const h=o.createGain();h.gain.value=300,a.connect(h).connect(s.frequency),a.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),c.connect(s).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,e){const n=this.ctx,c=this.nextVoice;this.nextVoice=1-c;const s=this.birds.filter(p=>{const l=Math.hypot(o-p.x,e-p.z);return l>5&&l<17}),a=s[Math.floor(Math.random()*s.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const h=this.panner(a.x,4.4,a.z,8,.65);h.connect(this.outside);const u=.91+Math.random()*.18;let g=n.currentTime+.04;const m=(p,l,r,d,f)=>{const i=n.createOscillator();i.setPeriodicWave(this.whistle);const w=p*(.9+Math.random()*.2);i.frequency.setValueAtTime(l*u,g),i.frequency.exponentialRampToValueAtTime(r*u,g+w*.32),i.frequency.exponentialRampToValueAtTime(d*u,g+w*.86),i.frequency.exponentialRampToValueAtTime(d*u*.92,g+w);const b=n.createGain();b.gain.setValueAtTime(0,g);const x=f*(2+Math.random()*.5);b.gain.linearRampToValueAtTime(x,g+.012),b.gain.exponentialRampToValueAtTime(x*.65,g+w*.62),b.gain.linearRampToValueAtTime(0,g+w),i.connect(b).connect(h),i.start(g),i.stop(g+w),g+=w+.008+Math.random()*.014};if(!c)m(.19,1740,2310,2100,.021),m(.1,2040,1790,1590,.016),g+=.08+Math.random()*.12,m(.13,1470,1690,2590,.019),Math.random()<.7&&m(.15,2610,2490,1780,.014);else{m(.095,2980,3550,2460,.012),g+=.1;const p=3+Math.floor(Math.random()*4);for(let l=0;l<p;l++){const r=3420-l*95;m(.062,r,r*1.15,r*.75,.012-l*.001)}}this.nextSong=g+2.2+Math.random()*4.8}step(o,e,n){if(!this.ctx||!this.enabled)return;const c=this.ctx,s=c.currentTime,a=c.createBufferSource();a.buffer=this.noise;const h=c.createBiquadFilter(),u=c.createBiquadFilter(),g=c.createGain(),m=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let p=.06;switch(o){case"glaze":h.type="bandpass",h.frequency.value=3200,h.Q.value=1.5,p=.09;break;case"pebble":h.type="bandpass",h.frequency.value=2200,h.Q.value=.6,p=.12;break;case"rubber":h.type="lowpass",h.frequency.value=320,h.Q.value=.7,p=.08;break;case"deck":h.type="bandpass",h.frequency.value=1500,h.Q.value=1,p=.05;break;default:h.type="bandpass",h.frequency.value=2400,h.Q.value=1.1,p=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,g.gain.setValueAtTime(0,s),g.gain.linearRampToValueAtTime(.32*m,s+.004),g.gain.exponentialRampToValueAtTime(.001,s+p),a.playbackRate.value=.94+Math.random()*.12,a.connect(h).connect(u).connect(g),g.connect(this.dry),g.connect(this.wetIn),a.start(s,Math.random()*2,p+.02),o==="pebble")for(let l=1;l<3;l++){const r=c.createBufferSource();r.buffer=this.noise;const d=c.createGain();d.gain.setValueAtTime(0,s+l*.025),d.gain.linearRampToValueAtTime(.12*m,s+l*.025+.003),d.gain.exponentialRampToValueAtTime(.001,s+l*.025+.04),r.connect(h),r.connect(d).connect(this.dry),r.start(s+l*.025,Math.random()*2,.05)}}update(o,e,n,c,s,a){if(!this.ctx)return;const h=this.ctx,u=h.listener,g=h.currentTime;u.positionX&&(u.positionX.setTargetAtTime(o,g,.05),u.positionY.setTargetAtTime(e,g,.05),u.positionZ.setTargetAtTime(n,g,.05),u.forwardX.setTargetAtTime(Math.sin(c),g,.05),u.forwardY.value=0,u.forwardZ.setTargetAtTime(-Math.cos(c),g,.05),u.upX.value=0,u.upY.value=1,u.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*s,g,.3),this.courtSend.gain.setTargetAtTime(.25*(1-s),g,.3),this.cicadas.forEach((l,r)=>{const d=Math.max(0,Math.sin(a*(.09+r*.013)+r*2.1));l.g.gain.setTargetAtTime(.019*d*d*(1-.6*s),g,.5)});let m=1/0,p;for(const l of this.pools){const r=Math.hypot(o-l.x,n-l.z);r<m&&(m=r,p=l)}p&&(this.poolPanner.positionX.value=p.x,this.poolPanner.positionZ.value=p.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-m/14),g,.4),this.outside.gain.setTargetAtTime(1-s*.59,g,.32),this.enabled&&g>=this.nextSong&&this.song(o,n)}}const Sl=We([-100.46,74.56],[45.08,-26.42]),Xd=(t,o)=>ft(Sl,t,o),p4=(t,o)=>O0(Sl,t,o),Kd={x0:-125,x1:-46,z0:38,z1:154};function Ia(t,o,e,n,c,s,a){const[h,u]=Xd(n,c);return{id:t,label:o,photo:"IMG_"+e,x:h,z:u,yaw:s,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const rc=[Ia("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Ia("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Ia("E2B","Eva · bench",2727,38.4,0,235,-20),Ia("E2C","Teodoro · inland",2493,0,40,329.6,-15),Ia("E2D","Eva · paving",2732,18.8,0,218,-45),Ia("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[ic,f2]=jl.find(t=>t.id==="jorge").points,Zd=We([ic[0],ic[1]],[f2[0]-ic[0],f2[1]-ic[1]]),Jd=(t,o)=>ft(Zd,t,o),Qd={x0:-140,x1:-15,z0:100,z1:198};function Ta(t,o,e,n,c,s,a,h){const[u,g]=Jd(n,c);return{id:t,label:o,photo:"IMG_"+e,x:u,z:g,yaw:s,pitch:a,fov:62,note:h}}const lc=[Ta("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Ta("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Ta("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Ta("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Ta("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Ta("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],t4=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),e4=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],o4={x0:-130,x1:49,z0:90,z1:245},hc=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...e4,...t4],Ur=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.5,z:97.8,yaw:321,pitch:-8,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:zt(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function s4(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?Ur[0]:Ur.find(e=>e.id===o)??null}const to=t=>document.getElementById(t);function r1(t,o){to("loader-bar").style.width=Math.round(t*100)+"%",to("loader-text").textContent=o}function Or(t){const o=to("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",to("loader").hidden=!0}const n4=()=>new Promise(t=>requestAnimationFrame(()=>t()));function a4(t,o){if(vs(ss[1],t,o)||vs(ss[2],t,o))return"Calle Elena · covered walkway";if(vs(ss[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>Le.x0&&t<Le.x1&&o>Le.z0&&o<Le.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if(fo(t,o,Va)||fo(t,o,$a))return"Main car park · provisional";if(t>-92&&I1(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",n=9;for(const c of Ds){const s=Nn(c,t,o).d;s<n&&(n=s,e=c.name)}return e}async function c4(){var M0;const t=Q3(),o=hc.find(yt=>{var qt;return yt.id===((qt=t.cam)==null?void 0:qt.toUpperCase())}),e=rc.find(yt=>{var qt;return yt.id===((qt=t.cam)==null?void 0:qt.toUpperCase())}),n=lc.find(yt=>{var qt;return yt.id===((qt=t.cam)==null?void 0:qt.toUpperCase())}),c=e?rc[0]:n?lc[0]:o?hc[0]:_r[0];!e&&!o&&!n&&Ph();{const yt=new URLSearchParams(location.search);yt.get("el")&&(Fa.el=Number(yt.get("el"))),yt.get("az")&&(Fa.az=Number(yt.get("az")))}n1&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const s=to("view"),a=new Vi(t.time?{time:t.time}:{});t.quality?a.value.quality=t.quality:n1&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=Vi.defaultQuality(!0)),(t.cam||!t.hud)&&(a.value.flashlight=!1);let h;try{h=new b5(s,()=>a.value)}catch(yt){Or("WebGL 2 is required. "+yt.message);return}if(!h.caps.webgl2||!h.caps.halfFloat){Or("This browser lacks WebGL 2 with half-float render targets.");return}h.debug=t.debug;const u=h.renderer,g=new Xr,m=new h3(62,16/9,.05,400);g.add(m),r1(.05,"Lighting the sky");const p=new A5(u);g.add(p.dome);const l=new f3(16777215,1);l.castShadow=!0,g.add(l,l.target),h.sun=l;const r=new d3(16773596,0,22,.42,.55,1.6);r.position.set(.12,-.18,0),r.target.position.set(0,-.3,-4),m.add(r,r.target);let d=c.shafts??1,f=c.warm??0;const i={x0:-203,x1:-137,z0:-4,z1:47};let w=!1,b=0;h.viewEV=c.ev??0;let x=_i(a.value.time);const z=()=>e?Kd:n?Qd:o?o4:w?i:b===1?M3:b===2?z3:void 0,y=()=>b>0&&a.value.time==="golden"?.85:f,S=()=>{Ee.uSkyWarm.value=y(),x=_i(a.value.time),l.color.copy(x.colour),l.intensity=Ee.uSunIntensity.value,h.sunColor.copy(x.colour).multiplyScalar(Ee.uSunIntensity.value/7),h.shaftGain=(a.value.time==="golden"?3.45:1)*d,h.flare=a.value.time==="midday"?.5:1,Ni(l,x.dir,Wn[a.value.quality].shadowSize,z()),u.shadowMap.needsUpdate=!0,p.refreshEnvironment(g);const yt=Math.max(.1,Math.sin(x.sun.elevation*Math.PI/180)),qt=Ee.uSunIntensity.value*Math.pow(yt,.6)*.42*(1+.9*Ee.uSkyWarm.value);Ee.uGroundBounce.value.setRGB(x.colour.r*.4*qt,x.colour.g*.26*qt,x.colour.b*.17*qt)},M=Wn[a.value.quality];h.setQuality(M);const k=()=>Math.min(window.devicePixelRatio||1,2),A=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],I=()=>{const[yt,qt]=A();h.fit(yt,qt,t.w?1:k()),m.aspect=yt/qt,m.fov=yt<qt?78:62,m.updateProjectionMatrix()};I(),S(),r1(.15,e?"Building Eva and Teodoro":n?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await n4();const T=e||n||o?null:Ah().catch(yt=>(console.warn("Miguel banana unavailable",yt),null)),_=e?await(await Yc(async()=>{const{buildEva:yt}=await import("./index-DpKrm2CV.js");return{buildEva:yt}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]),import.meta.url)).buildEva(g):n?await(await Yc(async()=>{const{buildJorge:yt}=await import("./index-DYOPv-fH.js");return{buildJorge:yt}},__vite__mapDeps([10,1,3,8,4,5,6,7,9]),import.meta.url)).buildJorge(g):o?await(await Yc(async()=>{const{buildCoast:yt}=await import("./index-BDltTu9o.js");return{buildCoast:yt}},__vite__mapDeps([11,1,8,3,4,12,13,14,5,6,7,9]),import.meta.url)).buildCoast(g):await $d(g,(yt,qt)=>r1(.15+.7*yt,qt),M),P=await T;P&&((M0=_.group.getObjectByName("W1"))==null||M0.add(P)),h.setAirBoxes(_.airs),u.shadowMap.needsUpdate=!0;const G=new Hd({walkable:_.walkable,groundY:_.groundY});function E(yt=!1){var Qt;const qt=!e&&!n&&!o&&(b>0?G.x>-103||G.z<-15:G.x>-95||G.z<-25),Bt=qt?b===2?G.z>22&&G.x>-48?2:1:G.z>28&&G.x>-42?2:1:0,u0=w?3:0,Nt=!e&&!n&&!o&&!qt&&G.x>-195-u0&&G.x<-143+u0&&G.z>1-u0&&G.z<37+u0;if(Bt!==b||Nt!==w){w=Nt;const L0=b>0;b=Bt,L0!==Bt>0&&Ee.uSkyWarm.value!==y()?S():(Ni(l,x.dir,Wn[a.value.quality].shadowSize,z()),u.shadowMap.needsUpdate=!0)}(Qt=_.sections)!=null&&Qt.update(G.x,G.z,yt)&&(u.shadowMap.needsUpdate=!0)}const L=new Yd(_.emitters);L.setEnabled(a.value.sound);const R=e??n??o??J3(t.cam)??s4(t.cam),D=(yt,qt=!0)=>{G.teleport(yt.x,yt.z,yt.yaw,yt.pitch,yt.y),E(!0);const Bt=yt.time??"golden";qt&&(h.viewEV=yt.ev??0);const u0=yt.sunEl??NaN,Nt=yt.sunAz??NaN;qt&&(f=yt.warm??0);const Qt=qt?y():Ee.uSkyWarm.value,L0=!(Object.is(jn.el,u0)&&Object.is(jn.az,Nt))||Qt!==Ee.uSkyWarm.value;if(Ee.uSkyWarm.value=Qt,qt&&(d=yt.shafts??1,h.shaftGain=(a.value.time==="golden"?3.45:1)*d,jn.el=u0,jn.az=Nt),qt&&(!t.time&&a.value.time!==Bt||L0)){t.time||(a.value.time=Bt),S();const Me=document.getElementById("s-time");Me&&(Me.value=Bt)}if(h.glareWorld=null,h.glareAmt=0,qt&&yt.glare){G.apply(m,0,0),m.updateMatrixWorld();const Wt=new lt(yt.glare[0]*2-1,yt.glare[1]*2-1,.5).unproject(m).sub(m.position).normalize();h.glareWorld=m.position.clone().addScaledVector(Wt,11),h.glareAmt=yt.glare[2]}const ce=to("compare");ce.src="photos-ref/"+yt.photo+".jpg"};D(R??c,!!R),G.apply(m,0,0),r1(.92,"Compiling shaders"),await u.compileAsync(g,m),r1(1,"Ready"),to("loader").hidden=!0;let j=t.autostart||!t.hud?"play":"title",F=!!R&&(!t.hud||t.autostart)&&!t.hud;const K=new Set,J={move:new lo,run:!1,crouch:!1,lookDX:0,lookDY:0};let at=!1,X=!1;const nt={id:-1,x:0,y:0,cx:0,cy:0},mt={id:-1,x:0,y:0};let Dt=!1,$t=0,Ct=0;const Jt=.0022,f0=to("hud"),r0=to("panel"),H0=to("title"),m0=yt=>{const qt=to("toast");qt.textContent=yt,qt.classList.add("show"),clearTimeout(m0.h),m0.h=window.setTimeout(()=>qt.classList.remove("show"),1800)},ee=yt=>{j=yt,H0.hidden=yt!=="title",f0.hidden=yt==="title"||!t.hud,r0.hidden=yt!=="pause",yt!=="play"&&document.pointerLockElement&&document.exitPointerLock()};ee(j);const pe=()=>{j==="play"&&a.value.sound&&L.start()};window.addEventListener("click",pe),window.addEventListener("pointerdown",pe),window.addEventListener("touchend",pe,{passive:!0});const Et=()=>{if(!(n1||!t.hud))try{const yt=s.requestPointerLock();yt&&typeof yt.catch=="function"&&yt.catch(()=>{})}catch{}};to("explore").addEventListener("click",()=>{F=!1,ee("play"),Et()});const Vt=()=>ee("pause");to("title-gear").addEventListener("click",Vt),to("btn-pause").addEventListener("click",Vt),to("panel-close").addEventListener("click",()=>ee(H0.hidden||j!=="title"?"play":"title")),to("btn-resume").addEventListener("click",()=>{ee("play"),Et()}),to("btn-restart").addEventListener("click",()=>{D(c),ee("play"),Et(),m0(e?"Back at the Eva lawn":n?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&j==="play"&&!n1&&ee("pause")}),s.addEventListener("click",()=>{j==="play"&&!document.pointerLockElement&&Et()}),window.addEventListener("keydown",yt=>{var qt,Bt;yt.repeat||pe(),K.add(yt.code),yt.code==="Escape"&&(j==="pause"?(ee("play"),Et()):j==="play"&&ee("pause")),j==="play"&&(yt.code==="KeyF"&&!yt.shiftKey&&(a.set("flashlight",!a.value.flashlight),m0(a.value.flashlight?"Torch on":"Torch off")),yt.code==="KeyF"&&yt.shiftKey&&((Bt=(qt=document.documentElement).requestFullscreen)==null||Bt.call(qt)),yt.code==="KeyG"&&(a.set("bounce",!a.value.bounce),m0(a.value.bounce?"Bounced light on":"Bounced light off")),yt.code==="KeyC"&&(at=!at),yt.code==="KeyP"&&it())}),window.addEventListener("keyup",yt=>K.delete(yt.code)),window.addEventListener("blur",()=>K.clear()),document.addEventListener("mousemove",yt=>{j==="play"&&(document.pointerLockElement===s?(J.lookDX+=yt.movementX*Jt,J.lookDY+=yt.movementY*Jt):Dt&&(J.lookDX+=(yt.clientX-$t)*Jt*1.4,J.lookDY+=(yt.clientY-Ct)*Jt*1.4,$t=yt.clientX,Ct=yt.clientY))}),s.addEventListener("mousedown",yt=>{Dt=!0,$t=yt.clientX,Ct=yt.clientY}),window.addEventListener("mouseup",()=>Dt=!1);const T0=to("stick"),_0=T0.querySelector("i");T0.addEventListener("touchstart",yt=>{const qt=yt.changedTouches[0],Bt=T0.getBoundingClientRect();nt.id=qt.identifier,nt.cx=Bt.left+Bt.width/2,nt.cy=Bt.top+Bt.height/2,nt.x=(qt.clientX-nt.cx)/(Bt.width/2),nt.y=(qt.clientY-nt.cy)/(Bt.height/2),yt.preventDefault()},{passive:!1});const Ut=yt=>{for(const qt of Array.from(yt.changedTouches))if(qt.identifier===nt.id){const Bt=T0.getBoundingClientRect();let u0=(qt.clientX-nt.cx)/(Bt.width/2),Nt=(qt.clientY-nt.cy)/(Bt.height/2);const Qt=Math.hypot(u0,Nt);Qt>1&&(u0/=Qt,Nt/=Qt),nt.x=u0,nt.y=Nt,_0.style.transform="translate("+u0*34+"px,"+Nt*34+"px)"}else qt.identifier===mt.id&&(J.lookDX+=(qt.clientX-mt.x)*.0048,J.lookDY+=(qt.clientY-mt.y)*.0048,mt.x=qt.clientX,mt.y=qt.clientY);yt.preventDefault()},y0=yt=>{for(const qt of Array.from(yt.changedTouches))qt.identifier===nt.id&&(nt.id=-1,nt.x=nt.y=0,_0.style.transform=""),qt.identifier===mt.id&&(mt.id=-1)};s.addEventListener("touchstart",yt=>{if(j!=="play")return;const qt=yt.changedTouches[0];mt.id<0&&(mt.id=qt.identifier,mt.x=qt.clientX,mt.y=qt.clientY),yt.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Ut,{passive:!1}),window.addEventListener("touchend",y0),window.addEventListener("touchcancel",y0),to("btn-crouch").addEventListener("click",()=>at=!at),to("btn-run").addEventListener("click",()=>{X=!X,to("btn-run").classList.toggle("on",X)}),to("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const Y0=[["exposure",yt=>(yt>=0?"+":"")+yt.toFixed(1)+" EV"],["bodycam",yt=>Math.round(yt*100)+"%"],["motion",yt=>Math.round(yt*100)+"%"],["sharpness",yt=>Math.round(yt*100)+"%"]];for(const[yt,qt]of Y0){const Bt=to("s-"+yt),u0=to("o-"+yt);Bt.value=String(a.value[yt]),u0.textContent=qt(Number(Bt.value)),Bt.addEventListener("input",()=>{a.set(yt,Number(Bt.value)),u0.textContent=qt(Number(Bt.value))})}const x0=to("s-quality"),A0=()=>x0.querySelectorAll("button").forEach(yt=>yt.classList.toggle("on",yt.dataset.q===a.value.quality));A0(),x0.querySelectorAll("button").forEach(yt=>yt.addEventListener("click",()=>{const qt=yt.dataset.q;a.set("quality",qt),h.setQuality(Wn[qt]),I(),S(),A0(),m0(Wn[qt].label)}));const d0=to("s-time");d0.value=a.value.time,d0.addEventListener("change",()=>{a.set("time",d0.value),S()});const s0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[yt,qt]of s0){const Bt=to(yt);Bt.checked=!!a.value[qt],Bt.addEventListener("change",()=>a.set(qt,Bt.checked))}a.on((yt,qt)=>{for(const[Bt,u0]of s0)u0===qt&&(to(Bt).checked=!!yt[u0]);qt==="sound"&&(L.setEnabled(yt.sound),yt.sound&&L.start())});const Ot=to("photo-views");for(const yt of[..._r,...Ur,...hc,...lc,...rc]){const qt=document.createElement("button");qt.innerHTML="<b>"+yt.id+"</b>"+yt.label,qt.title=yt.note+" ("+yt.photo+")",qt.addEventListener("click",()=>{if(rc.includes(yt)!==!!e||hc.includes(yt)!==!!o||lc.includes(yt)!==!!n){const Bt=new URL(location.href);Bt.searchParams.set("cam",yt.id),location.assign(Bt);return}D(yt),ee("play"),Et()}),Ot.appendChild(qt)}const Kt=to("t-compare");Kt.addEventListener("change",()=>to("compare").hidden=!Kt.checked);const it=()=>{h.render(g,m,{time:performance.now()/1e3,dt:1/60});const yt=s.toDataURL("image/jpeg",.92),qt=document.createElement("a"),Bt=new Date,u0=Nt=>String(Nt).padStart(2,"0");qt.download="villacana-"+Bt.getFullYear()+"-"+u0(Bt.getMonth()+1)+"-"+u0(Bt.getDate())+"T"+u0(Bt.getHours())+"-"+u0(Bt.getMinutes())+"-"+u0(Bt.getSeconds())+".jpg",qt.href=yt,qt.click(),m0("Still saved")};to("btn-save").addEventListener("click",it),window.addEventListener("resize",I);let wt=performance.now(),kt=0,At=0,Gt=0,It=0,Ft="",o0=0;const h0={camera:m,pipeline:h,scene:g,store:a,world:_,player:G,frames:0,fps:0,openPanel:Vt,goHero:D,updateSections:E};window.__pilot=h0;const N0=yt=>{const qt=Math.min(.1,(yt-wt)/1e3);wt=yt;const Bt=yt/1e3;Ee.uTime.value=Bt;const u0=a.value;if(Ee.uBounce.value+=((u0.bounce?1:0)-Ee.uBounce.value)*Math.min(1,qt*6),r.intensity=u0.flashlight?14:0,j==="play"&&!F){const Nt=Qt=>K.has(Qt)?1:0;J.move.set(Nt("KeyD")-Nt("KeyA")+nt.x,Nt("KeyW")+Nt("ArrowUp")-Nt("KeyS")-Nt("ArrowDown")-nt.y),J.lookDX+=(Nt("ArrowRight")-Nt("ArrowLeft"))*qt*1.8,J.run=K.has("ShiftLeft")||K.has("ShiftRight")||X||Math.hypot(nt.x,nt.y)>.95,J.crouch=at,G.update(qt,J,u0.motion)}else j==="title"&&(J.lookDX=Math.sin(Bt*.15)*6e-4,J.lookDY=0,J.move.set(0,0),G.update(qt,J,u0.motion));if(J.lookDX=0,J.lookDY=0,G.apply(m,F?0:u0.motion,Bt),E(),p.follow(m),L.update(m.position.x,m.position.y,m.position.z,G.yaw,_.coverAt(G.x,G.z),Bt),j==="play"&&t.hud){const Nt=e?"Eva · Teodoro · provisional":n?"Jorge · provisional":o?"Paseo · provisional":a4(G.x,G.z);Nt!==Ft&&(Ft=Nt,o0=Bt,to("place").textContent=Nt),to("place").style.opacity=Bt-o0<3.5?"1":"0"}_.motes.group.visible=u0.shafts,_.motes.bind(l,h.height/(2*Math.tan(m.fov*Math.PI/360))),h.render(g,m,{time:Bt,dt:qt}),kt++,It++,Gt+=qt,Gt>1&&(At=It/Gt,It=0,Gt=0),h0.frames=kt,h0.fps=Math.round(At),requestAnimationFrame(N0)};G.onStep=yt=>L.step(_.surfaceAt(G.x,G.z),yt,J.crouch),requestAnimationFrame(N0)}c4().catch(t=>Or(String(t&&t.message?t.message:t)));export{Ae as M,Sl as a,Vd as b,Zd as c,Jd as d,W2 as e,_d as f,Id as g,fo as h,ys as i,p4 as l,Xt as m,Fc as p,l0 as r,O0 as t,Je as x};
